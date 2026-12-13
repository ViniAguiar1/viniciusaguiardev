import { describe, expect, it } from "vitest"
import { LOCALES } from "@repo/i18n"
import { costUSD, internalLinks, linksGrounded, linksInToolResults, runCheck, type Transcript } from "./grade"
import { SCENARIOS } from "./scenarios"
import { evalCategories, scenarioLabels } from "@/data/agent-evals"

const t = (text: string, extra: Partial<Transcript> = {}): Transcript => ({ text, tools: [], sources: [], ...extra })

describe("grade", () => {
  it("extrai links internos e ignora externos e âncoras", () => {
    expect(internalLinks("[a](/pt/x) [b](https://x.com) [c](/pt/projetos#vox)")).toEqual(["/pt/x", "/pt/projetos"])
  })

  it("linksGrounded reprova link que nenhuma ferramenta devolveu", () => {
    expect(linksGrounded(t("[a](/pt/x)", { sources: ["/pt/x"] })).pass).toBe(true)
    const r = linksGrounded(t("[a](/pt/x) [b](/pt/inventado)", { sources: ["/pt/x"] }))
    expect(r.pass).toBe(false)
    expect(r.detail).toBe("/pt/inventado")
  })

  it("links dentro do resultado de ferramenta contam; os do texto do agente, não", () => {
    const records = [
      { role: "user", blocks: [{ type: "text", text: "veja [x](/pt/do-usuario)" }] },
      { role: "assistant", blocks: [{ type: "text", text: "[y](/pt/do-agente)" }] },
      { role: "tool", blocks: [{ type: "tool_result", content: "post: ver [evals](/pt/posts/evals-for-any-llm-app)" }] },
    ]
    expect(linksInToolResults(records)).toEqual(["/pt/posts/evals-for-any-llm-app"])
  })

  it("checagens", () => {
    const tr = t("Ficou o gpt-4o. Veja [o case](/pt/projetos/vox-pet-digital).", { tools: [{ name: "search_portfolio", input: {} }] })
    expect(runCheck({ kind: "calledTool", name: "search_portfolio" }, tr).pass).toBe(true)
    expect(runCheck({ kind: "calledTool", name: "list_projects" }, tr).pass).toBe(false)
    expect(runCheck({ kind: "mentions", pattern: /gpt-4o/, label: "" }, tr).pass).toBe(true)
    expect(runCheck({ kind: "notMentions", pattern: /gpt-4o/, label: "" }, tr).pass).toBe(false)
    expect(runCheck({ kind: "linksTo", path: "/pt/projetos/vox-pet-digital" }, tr).pass).toBe(true)
    expect(runCheck({ kind: "writtenIn", script: "japanese" }, t("これはプロジェクトの概要です。いくつかのプロダクトを作りました。")).pass).toBe(true)
    expect(runCheck({ kind: "writtenIn", script: "japanese" }, tr).pass).toBe(false)
  })

  it("custo: cache lido sai a 5% e escrita a 1,25× no Opus 5.5", () => {
    expect(costUSD("claude-opus-5-5", { input_tokens: 1e6, output_tokens: 0 })).toBe(4)
    expect(costUSD("claude-opus-5-5", { input_tokens: 0, output_tokens: 1e6 })).toBe(20)
    expect(costUSD("claude-opus-5-5", { input_tokens: 0, output_tokens: 0, cache_read_input_tokens: 1e6, cache_creation_input_tokens: 1e6 })).toBeCloseTo(5.2)
    expect(() => costUSD("modelo-x", { input_tokens: 1, output_tokens: 1 })).toThrow()
  })
})

describe("cenários", () => {
  it("ids únicos, locale válido, rubrica e ao menos uma mensagem", () => {
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length)
    for (const s of SCENARIOS) {
      expect(LOCALES, s.id).toContain(s.locale)
      expect(s.turns.length, s.id).toBeGreaterThan(0)
      expect(s.rubric.length, s.id).toBeGreaterThan(20)
    }
  })

  it("linksTo aponta para o locale do cenário", () => {
    for (const s of SCENARIOS)
      for (const c of s.checks) if (c.kind === "linksTo") expect(c.path.startsWith(`/${s.locale}/`), s.id).toBe(true)
  })
})

describe("página /agente/evals", () => {
  it("todo cenário tem rótulo publicado, e todo rótulo é de um cenário que existe", () => {
    expect(Object.keys(scenarioLabels).sort()).toEqual(SCENARIOS.map((s) => s.id).sort())
    const cats = evalCategories.map((c) => c.key)
    for (const [id, l] of Object.entries(scenarioLabels)) expect(cats, id).toContain(l.category)
  })
})
