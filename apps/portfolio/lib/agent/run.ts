import Anthropic from "@anthropic-ai/sdk"
import type { Locale } from "@repo/i18n"
import type { Prisma, PrismaClient } from "@/lib/generated/prisma/client"
import { systemPrompt } from "./prompt"
import { AGENT_TOOLS, executeTool, type Source } from "./tools"

export const AGENT_MODEL = "claude-opus-5-5"
/** Rodadas modelo → ferramentas por mensagem do visitante. */
const MAX_TOOL_ROUNDS = 6
/** Falhas seguidas de stream (conexão caída, input de ferramenta ilegível)
 *  antes de desistir da rodada. Erro da API não entra: é relançado. */
const MAX_STREAM_RETRIES = 2

export type AgentEvent =
  | { type: "conversation"; id: string }
  | { type: "text"; delta: string }
  /** Descarta o texto parcial da rodada atual: o stream caiu e vai recomeçar. */
  | { type: "retry" }
  /** Um passo começou: a ferramenta e o input (a busca feita, o slug). */
  | { type: "tool"; id: string; name: string; input: unknown }
  /** O passo terminou: quantos itens voltaram, ou erro. */
  | { type: "tool_result"; id: string; count: number; error: boolean }
  | { type: "sources"; sources: Source[] }
  | { type: "done" }
  | { type: "error"; code: "refusal" | "busy" | "failed" }

export type StoredMessage = { role: "user" | "assistant" | "tool"; blocks: Prisma.JsonValue }

// Criado no primeiro uso: importar o módulo (testes, build) não exige chave.
let client: Anthropic | undefined
const anthropic = () => (client ??= new Anthropic())

/** Linha do banco → mensagem da API. `blocks` volta exatamente como foi
 *  gravado: qualquer edição invalida os blocos de raciocínio seguintes. */
export const toParam = (m: StoredMessage): Anthropic.Beta.BetaMessageParam => ({
  role: m.role === "assistant" ? "assistant" : "user",
  content: m.blocks as unknown as Anthropic.Beta.BetaContentBlockParam[],
})

const textOf = (content: Anthropic.Beta.BetaContentBlock[]) =>
  content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("")

/** Uma linha do histórico, como a tabela `messages` a recebe. */
export type TurnRecord = Omit<Prisma.MessageUncheckedCreateInput, "conversationId" | "seq">

/** Onde o turno grava o histórico. A rota usa o Postgres (prismaStore); os
 *  evals usam memória, para não poluir as conversas reais. */
export type TurnStore = {
  append(record: TurnRecord): Promise<unknown>
  finish(): Promise<unknown>
}

export function prismaStore(db: PrismaClient, conversationId: string, nextSeq: number): TurnStore {
  let seq = nextSeq
  return {
    append: (data) => db.message.create({ data: { ...data, conversationId, seq: seq++ } }),
    finish: () => db.conversation.update({ where: { id: conversationId }, data: { updatedAt: new Date() } }),
  }
}

type TurnInput = {
  /** Só leitura, para as ferramentas. Gravação passa por `store`. */
  db: PrismaClient
  store: TurnStore
  locale: Locale
  history: StoredMessage[]
  userText: string
  emit: (event: AgentEvent) => void
  signal?: AbortSignal
  /** Uso de tokens de cada chamada ao modelo (custo nos evals). */
  onUsage?: (usage: Anthropic.Beta.BetaUsage) => void
}

/** Uma mensagem do visitante até a resposta final, passando pelas
 *  ferramentas. Cada item do histórico é gravado assim que existe, então uma
 *  queda no meio deixa o banco consistente com o que a API já viu. */
export async function runTurn({ db, store, locale, history, userText, emit, signal, onUsage }: TurnInput) {
  const append = (data: TurnRecord) => store.append(data)

  const userBlocks: Anthropic.Beta.BetaContentBlockParam[] = [{ type: "text", text: userText }]
  await append({ role: "user", content: userText, blocks: userBlocks as unknown as Prisma.InputJsonValue })
  const messages = [...history.map(toParam), { role: "user" as const, content: userBlocks }]

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    let message: Anthropic.Beta.BetaMessage | undefined
    const startedAt = Date.now()

    for (let attempt = 0; !message; attempt++) {
      const stream = anthropic().beta.messages.stream(
        {
          model: AGENT_MODEL,
          max_tokens: 8000,
          // fallbacks: uma recusa dos classificadores de segurança é refeita
          // no servidor por outro modelo, na mesma chamada.
          // thinking-binding: se o histórico divergir (ex.: prompt mudou
          // entre deploys), descarta o raciocínio antigo em vez de dar 400.
          betas: ["server-side-fallback-2026-07-01", "thinking-binding-controls-2026-08-01"],
          fallbacks: "default",
          thinking: { type: "adaptive", block_binding: { prefix_mismatch_behavior: "drop_block" } },
          // Conversa, não tarefa longa: `low` responde mais rápido e gasta
          // menos; subir só com eval mostrando ganho.
          output_config: { effort: "low" },
          cache_control: { type: "ephemeral" },
          system: systemPrompt(locale),
          tools: AGENT_TOOLS,
          messages,
        },
        { signal },
      )
      stream.on("text", (delta) => emit({ type: "text", delta }))
      try {
        message = await stream.finalMessage()
      } catch (err) {
        if (err instanceof Anthropic.APIError || signal?.aborted || attempt >= MAX_STREAM_RETRIES) throw err
        console.warn("[agent] stream interrompido, refazendo a rodada", err)
        emit({ type: "retry" })
      }
    }

    const toolUses = message.content.filter((b): b is Anthropic.Beta.BetaToolUseBlock => b.type === "tool_use")
    // Turno cortado no meio de um tool_use: o input pode estar truncado e
    // ainda passar no schema. Não grava nem executa.
    if (message.stop_reason === "max_tokens" && toolUses.length) throw new Error("tool input truncado em max_tokens")

    const { usage } = message
    onUsage?.(usage)
    await append({
      role: "assistant",
      content: textOf(message.content),
      blocks: message.content as unknown as Prisma.InputJsonValue,
      toolCalls: toolUses.length ? (toolUses.map((t) => ({ name: t.name, input: t.input })) as Prisma.InputJsonValue) : undefined,
      model: message.model,
      inputTokens: usage.input_tokens + (usage.cache_creation_input_tokens ?? 0) + (usage.cache_read_input_tokens ?? 0),
      outputTokens: usage.output_tokens,
      latencyMs: Date.now() - startedAt,
    })
    messages.push({ role: "assistant", content: message.content as unknown as Anthropic.Beta.BetaContentBlockParam[] })

    if (message.stop_reason === "refusal") {
      emit({ type: "error", code: "refusal" })
      return
    }
    if (toolUses.length === 0) break

    for (const t of toolUses) emit({ type: "tool", id: t.id, name: t.name, input: t.input })
    const outputs = await Promise.all(
      toolUses.map(async (t) => {
        const out = await executeTool(t, { db, locale })
        emit({ type: "tool_result", id: t.id, count: out.count, error: Boolean(out.result.is_error) })
        return out
      }),
    )
    const results = outputs.map((o) => o.result)
    // Todos os tool_results numa mensagem só: separá-los ensina o modelo a
    // parar de chamar ferramentas em paralelo.
    await append({
      role: "tool",
      content: toolUses.map((t) => t.name).join(", "),
      blocks: results as unknown as Prisma.InputJsonValue,
    })
    messages.push({ role: "user", content: results })

    const sources = outputs.flatMap((o) => o.sources)
    if (sources.length) emit({ type: "sources", sources })
  }

  await store.finish()
  emit({ type: "done" })
}
