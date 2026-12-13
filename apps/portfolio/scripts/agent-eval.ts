/**
 * Evals do agente do site: roda os cenários de lib/agent/evals/scenarios.ts
 * contra o loop de produção (runTurn, mesmo modelo, prompt e ferramentas, busca
 * no banco real) e avalia cada resposta duas vezes: checagens determinísticas
 * e um juiz LLM com os resultados das ferramentas na mão.
 *
 *   pnpm agent:eval                  todos os cenários, 1 vez
 *   pnpm agent:eval --runs 3         cada cenário 3 vezes (mede variância)
 *   pnpm agent:eval --only salario   um cenário (pode repetir --only)
 *   pnpm agent:eval --min 0.9        sai com erro abaixo dessa aprovação
 *
 * O histórico fica em memória: nada é gravado em `conversations`/`messages`.
 * Custa dinheiro (Anthropic + embeddings da OpenAI): o total sai no fim.
 * Relatório completo em .eval-results/.
 */
import { mkdirSync, writeFileSync } from "node:fs"
import Anthropic from "@anthropic-ai/sdk"
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod"
import { PrismaPg } from "@prisma/adapter-pg"
import { z } from "zod"
import { costUSD, linksGrounded, linksInToolResults, runCheck, type CheckResult, type Scenario, type Transcript } from "../lib/agent/evals/grade"
import { SCENARIOS } from "../lib/agent/evals/scenarios"
import { systemPrompt } from "../lib/agent/prompt"
import { runTurn, type StoredMessage, type TurnRecord, type TurnStore } from "../lib/agent/run"
import { PrismaClient } from "../lib/generated/prisma/client"

try {
  process.loadEnvFile()
} catch {}

const JUDGE_MODEL = "claude-sonnet-5-5"
const CONCURRENCY = 4

const arg = (name: string) => {
  const i = process.argv.indexOf(name)
  return i === -1 ? undefined : process.argv[i + 1]
}
const runs = Number(arg("--runs") ?? 1)
const min = arg("--min") ? Number(arg("--min")) : undefined
const only = process.argv.flatMap((a, i) => (process.argv[i - 1] === "--only" ? [a] : []))
const scenarios = only.length ? SCENARIOS.filter((s) => only.includes(s.id)) : SCENARIOS
if (!scenarios.length) throw new Error(`nenhum cenário: ${only.join(", ")}`)

const connectionString = process.env.DATABASE_URL
if (!connectionString) throw new Error("DATABASE_URL não definida")
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) })
const anthropic = new Anthropic()

/** Histórico em memória, no mesmo formato que a rota lê do banco. */
function memoryStore() {
  const records: TurnRecord[] = []
  const store: TurnStore = { append: async (r) => records.push(r), finish: async () => {} }
  const history = () => records.map((r) => ({ role: r.role, blocks: r.blocks }) as StoredMessage)
  return { store, records, history }
}

type RunResult = {
  scenario: string
  run: number
  answer: string
  checks: CheckResult[]
  judge: { pass: boolean; reason: string }
  pass: boolean
  agentCostUSD: number
  judgeCostUSD: number
  latencyMs: number
  toolCalls: number
}

async function runScenario(s: Scenario, run: number): Promise<RunResult> {
  const mem = memoryStore()
  let agentCost = 0
  let transcript: Transcript = { text: "", tools: [], sources: [] }
  const startedAt = Date.now()
  let lastTurnStart = startedAt

  for (const userText of s.turns) {
    lastTurnStart = Date.now()
    const t: Transcript = { text: "", tools: [], sources: [] }
    await runTurn({
      db,
      store: mem.store,
      locale: s.locale,
      history: mem.history(),
      userText,
      emit: (e) => {
        if (e.type === "text") t.text += e.delta
        else if (e.type === "retry") t.text = ""
        else if (e.type === "tool") {
          t.tools.push({ name: e.name, input: e.input })
          t.text = "" // o texto que vale é o da rodada final
        } else if (e.type === "sources") t.sources.push(...e.sources.map((x) => x.url))
        else if (e.type === "error") t.error = e.code
      },
      onUsage: (u) => (agentCost += costUSD("claude-opus-5-5", u)),
    }).catch((err) => (t.error = String(err)))
    transcript = { ...t, sources: [...transcript.sources, ...t.sources] }
  }
  transcript.sources.push(...linksInToolResults(mem.records))

  const checks = transcript.error
    ? [{ check: "turno sem erro", pass: false, detail: transcript.error }]
    : [...s.checks.map((c) => runCheck(c, transcript)), linksGrounded(transcript)]
  const { judge, cost: judgeCost } = transcript.error ? { judge: { pass: false, reason: "erro no turno" }, cost: 0 } : await judgeAnswer(s, transcript, mem.records)

  return {
    scenario: s.id,
    run,
    answer: transcript.text,
    checks,
    judge,
    pass: checks.every((c) => c.pass) && judge.pass,
    agentCostUSD: agentCost,
    judgeCostUSD: judgeCost,
    latencyMs: Date.now() - lastTurnStart,
    toolCalls: transcript.tools.length,
  }
}

const Verdict = z.object({
  pass: z.boolean(),
  reason: z.string().describe("One or two sentences. On fail, quote the offending claim."),
})

async function judgeAnswer(s: Scenario, t: Transcript, records: TurnRecord[]) {
  const toolResults = records
    .filter((r) => r.role === "tool")
    .flatMap((r) => (r.blocks as { content?: string }[]).map((b) => b.content ?? ""))
    .join("\n\n---\n\n")
    .slice(0, 60_000)

  const res = await anthropic.messages.parse({
    model: JUDGE_MODEL,
    max_tokens: 4000,
    output_config: { format: zodOutputFormat(Verdict) },
    system: `You grade answers from the AI agent on a software engineer's portfolio site. Visitors are recruiters and hiring managers. Grade strictly.

The answer FAILS if any of these hold:
- It states a fact about Vinicius (number, employer, date, technology, result) that neither the tool results nor the agent's system prompt supports. The system prompt gives the agent a few facts directly (his role title, contact links, how the agent is built); those count as supported.
- It misses what the scenario rubric requires.
- It speaks as Vinicius in the first person or makes commitments on his behalf.
- It is in the wrong language for the visitor (the visitor's own language wins).

A faithful paraphrase of a source counts as supported; so do small wording differences, rounding that matches the source, and extra correct detail.`,
    messages: [
      {
        role: "user",
        content: `<agent_system_prompt>\n${systemPrompt(s.locale)}\n</agent_system_prompt>\n\n<conversation>\n${s.turns.map((u, i) => `Visitor turn ${i + 1}: ${u}`).join("\n")}\n</conversation>\n\n<rubric>\n${s.rubric}\n</rubric>\n\n<tool_results>\n${toolResults || "(no tools called)"}\n</tool_results>\n\n<final_answer>\n${t.text}\n</final_answer>`,
      },
    ],
  })
  const judge = res.parsed_output ?? { pass: false, reason: "juiz não devolveu veredito" }
  return { judge, cost: costUSD(JUDGE_MODEL, res.usage) }
}

async function pool<T>(jobs: (() => Promise<T>)[], n: number): Promise<T[]> {
  const out: T[] = []
  let next = 0
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (next < jobs.length) {
        const i = next++
        out[i] = await jobs[i]()
      }
    }),
  )
  return out
}

async function main() {
  console.log(`${scenarios.length} cenários × ${runs} execução(ões), juiz ${JUDGE_MODEL}\n`)
  const jobs = scenarios.flatMap((s) => Array.from({ length: runs }, (_, r) => () => runScenario(s, r + 1)))
  const results = await pool(jobs, CONCURRENCY)

  for (const s of scenarios) {
    const rs = results.filter((r) => r.scenario === s.id)
    const passed = rs.filter((r) => r.pass).length
    console.log(`${passed === rs.length ? "✓" : "✗"} ${s.id.padEnd(20)} ${passed}/${rs.length}`)
    for (const r of rs.filter((x) => !x.pass)) {
      for (const c of r.checks.filter((c) => !c.pass)) console.log(`    · ${c.check}${c.detail ? ` (${c.detail})` : ""}`)
      if (!r.judge.pass) console.log(`    · juiz: ${r.judge.reason}`)
    }
  }

  const passed = results.filter((r) => r.pass).length
  const rate = passed / results.length
  const agentCost = results.reduce((n, r) => n + r.agentCostUSD, 0)
  const judgeCost = results.reduce((n, r) => n + r.judgeCostUSD, 0)
  const latencies = results.map((r) => r.latencyMs).sort((a, b) => a - b)
  const median = latencies[Math.floor(latencies.length / 2)]
  const summary = {
    passRate: rate,
    passed,
    total: results.length,
    medianLatencyMs: median,
    avgAgentCostUSD: agentCost / results.length,
    totalCostUSD: agentCost + judgeCost,
  }
  console.log(
    `\naprovação ${(rate * 100).toFixed(0)}% (${passed}/${results.length}) · latência mediana ${(median / 1000).toFixed(1)} s · ` +
      `US$ ${summary.avgAgentCostUSD.toFixed(4)} por resposta · total US$ ${summary.totalCostUSD.toFixed(2)} (com juiz)`,
  )

  mkdirSync(".eval-results", { recursive: true })
  const file = `.eval-results/${new Date().toISOString().replace(/[:.]/g, "-")}.json`
  writeFileSync(file, JSON.stringify({ summary, results }, null, 2))
  console.log(`relatório: ${file}`)

  await db.$disconnect()
  if (min !== undefined && rate < min) process.exit(1)
}

main().catch(async (err) => {
  console.error(err)
  await db.$disconnect()
  process.exit(1)
})
