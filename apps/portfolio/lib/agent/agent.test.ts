import type Anthropic from "@anthropic-ai/sdk"
import { describe, expect, it } from "vitest"
import { LOCALES } from "@repo/i18n"
import { projects } from "@/data/projects"
import type { PrismaClient } from "@/lib/generated/prisma/client"
import { systemPrompt } from "./prompt"
import { diversify } from "./retrieval"
import { toParam } from "./run"
import { AGENT_TOOLS, executeTool } from "./tools"

// As ferramentas abaixo não tocam o banco; search_portfolio, que toca, fica
// para os evals.
const ctx = { db: {} as PrismaClient, locale: "pt" as const }
const call = (name: string, input: unknown): Anthropic.Beta.BetaToolUseBlock =>
  ({ type: "tool_use", id: "toolu_test", name, input }) as Anthropic.Beta.BetaToolUseBlock

describe("diversify", () => {
  const hits = ["a", "a", "a", "b", "a", "c", "b", "b", "d"].map((url, i) => ({ url, i }))

  it("respeita o teto por documento e o total", () => {
    const out = diversify(hits, 4, 2)
    expect(out.map((h) => h.url)).toEqual(["a", "a", "b", "c"])
  })

  it("preserva a ordem de score", () => {
    const out = diversify(hits, 10, 2)
    expect(out.map((h) => h.i)).toEqual([...out.map((h) => h.i)].sort((x, y) => x - y))
  })
})

describe("AGENT_TOOLS", () => {
  it("todo schema cumpre o modo strict: additionalProperties false e tudo obrigatório", () => {
    for (const tool of AGENT_TOOLS) {
      const schema = tool.input_schema as unknown as { properties: Record<string, unknown>; required: string[]; additionalProperties: boolean }
      expect(schema.additionalProperties, tool.name).toBe(false)
      expect([...schema.required].sort(), tool.name).toEqual(Object.keys(schema.properties).sort())
      expect(tool.strict, tool.name).toBe(true)
    }
  })

  it("nenhuma ferramenta escreve: só nomes de leitura", () => {
    for (const tool of AGENT_TOOLS) expect(tool.name).toMatch(/^(search|list|get)_/)
  })
})

describe("executeTool", () => {
  it("ferramenta desconhecida volta como erro ao modelo, não como exceção", async () => {
    const { result, count } = await executeTool(call("delete_everything", {}), ctx)
    expect(result.is_error).toBe(true)
    expect(count).toBe(0)
  })

  it("input inválido volta como erro ao modelo", async () => {
    const { result } = await executeTool(call("get_project", { slug: 42 }), ctx)
    expect(result.is_error).toBe(true)
  })

  it("list_projects lista todo projeto", async () => {
    const { result, sources, count } = await executeTool(call("list_projects", {}), ctx)
    for (const p of projects) expect(result.content).toContain(p.slug)
    expect(sources[0].url).toBe("/pt/projetos")
    // A linha do tempo da página do agente mostra "9 projetos" a partir daqui.
    expect(count).toBe(projects.length)
  })

  it("get_project devolve a página no locale da conversa", async () => {
    const { result, sources } = await executeTool(call("get_project", { slug: "x-drop" }), { ...ctx, locale: "en" })
    expect(result.is_error).toBeFalsy()
    expect(sources[0].url).toBe("/en/projetos/x-drop")
  })

  it("get_project com slug inexistente orienta a listar", async () => {
    const { result } = await executeTool(call("get_project", { slug: "nao-existe" }), ctx)
    expect(result.content).toContain("list_projects")
  })
})

describe("systemPrompt", () => {
  it("é determinístico por locale (prefixo da conversa não pode mudar entre requisições)", () => {
    for (const locale of LOCALES) expect(systemPrompt(locale)).toBe(systemPrompt(locale))
  })

  it("não carrega data nem hora", () => {
    expect(systemPrompt("pt")).not.toMatch(/\d{4}-\d{2}-\d{2}|\d{1,2}:\d{2}/)
  })
})

describe("toParam", () => {
  it("mensagem de ferramenta vira user e os blocos voltam intactos", () => {
    const blocks = [{ type: "tool_result", tool_use_id: "x", content: "ok" }]
    const param = toParam({ role: "tool", blocks })
    expect(param.role).toBe("user")
    expect(param.content).toBe(blocks)
  })

  it("assistant preserva thinking com assinatura", () => {
    const blocks = [{ type: "thinking", thinking: "", signature: "sig" }, { type: "text", text: "oi" }]
    expect(toParam({ role: "assistant", blocks }).content).toEqual(blocks)
  })
})
