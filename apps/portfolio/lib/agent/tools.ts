import type Anthropic from "@anthropic-ai/sdk"
import { z } from "zod"
import { localePath, type Locale } from "@repo/i18n"
import { experiences } from "@/data/experiences"
import { projects } from "@/data/projects"
import type { PrismaClient } from "@/lib/generated/prisma/client"
import { searchPortfolio, type SearchHit } from "./retrieval"

// Ferramentas do agente. Todas só leem: nada que o visitante escreva leva a
// uma escrita ou a uma chamada externa além do embedding da busca. A ordem
// e o texto deste array fazem parte do prefixo da conversa (cache e blocos
// de raciocínio): mudar aqui vale para conversas novas; as em andamento
// perdem o raciocínio anterior (drop_block), não quebram.

export type ToolContext = { db: PrismaClient; locale: Locale }
/** `count`: quantos itens a ferramenta devolveu (trechos, projetos…), para
 *  a interface mostrar o resultado de cada passo. */
export type ToolOutput = { content: string; sources: Source[]; count: number }
export type Source = { title: string; url: string }

const pick = (value: Partial<Record<Locale, string>> & { pt: string }, locale: Locale) => value[locale] ?? value.pt

const schemas = {
  search_portfolio: z.object({
    query: z.string().min(2).max(300),
    type: z.enum(["post", "project", "experience"]).nullable(),
  }),
  list_projects: z.object({}),
  get_project: z.object({ slug: z.string().max(80) }),
  list_experience: z.object({}),
}

type ToolName = keyof typeof schemas

export const AGENT_TOOLS: Anthropic.Beta.BetaTool[] = [
  {
    name: "search_portfolio",
    description:
      "Semantic search over everything published on Vinicius's site: technical articles and case studies, projects, work experience and recommendations from people who worked with him. Returns the most relevant passages with their page URL. Use it for any question about what he has built, how he works, technologies, results or opinions. Search again with different wording when results are thin — one question often needs two or three searches.",
    input_schema: {
      type: "object",
      properties: {
        query: { type: "string", description: "What to look for, phrased as the content would say it (e.g. 'webhook idempotency payment provider')." },
        // anyOf, não `type: ["string","null"]` + enum: o modo strict recusa
        // enum com tipo em array.
        type: {
          anyOf: [{ type: "string", enum: ["post", "project", "experience"] }, { type: "null" }],
          description: "Restrict to one kind of content, or null for all.",
        },
      },
      required: ["query", "type"],
      additionalProperties: false,
    },
    strict: true,
    eager_input_streaming: true,
  },
  {
    name: "list_projects",
    description: "List every project in the portfolio with slug, category, one-line description and headline result. Use it for overviews ('what has he built?') before going deeper.",
    input_schema: { type: "object", properties: {}, required: [], additionalProperties: false },
    strict: true,
    eager_input_streaming: true,
  },
  {
    name: "get_project",
    description: "Full details of one project by slug (from list_projects): description, his role, period, result, stack, links.",
    input_schema: {
      type: "object",
      properties: { slug: { type: "string", description: "Project slug, e.g. 'x-drop'." } },
      required: ["slug"],
      additionalProperties: false,
    },
    strict: true,
    eager_input_streaming: true,
  },
  {
    name: "list_experience",
    description: "His work history, most recent first: company, role, period, summary, highlights and stack.",
    input_schema: { type: "object", properties: {}, required: [], additionalProperties: false },
    strict: true,
    eager_input_streaming: true,
  },
]

const formatHits = (hits: SearchHit[]) =>
  hits.length === 0
    ? "No matching content on the site."
    : hits.map((h, i) => `[${i + 1}] ${h.title}${h.heading ? ` › ${h.heading}` : ""}\nURL: ${h.url}\n${h.content}`).join("\n\n---\n\n")

async function run(name: ToolName, input: unknown, { db, locale }: ToolContext): Promise<ToolOutput> {
  switch (name) {
    case "search_portfolio": {
      const { query, type } = schemas.search_portfolio.parse(input)
      const hits = await searchPortfolio(db, { query, locale, sourceType: type ?? undefined })
      return { content: formatHits(hits), sources: hits.map((h) => ({ title: h.title, url: h.url })), count: hits.length }
    }
    case "list_projects": {
      const lines = projects.map((p) =>
        [`- ${p.name} (slug: ${p.slug}, ${p.category})`, `  ${pick(p.tagline, locale)}`, p.highlight && `  Result: ${pick(p.highlight, locale)}`]
          .filter(Boolean)
          .join("\n"),
      )
      return { content: lines.join("\n"), sources: [{ title: "Projetos", url: localePath(locale, "/projetos") }], count: projects.length }
    }
    case "get_project": {
      const { slug } = schemas.get_project.parse(input)
      const p = projects.find((x) => x.slug === slug)
      if (!p) return { content: `No project with slug "${slug}". Call list_projects for valid slugs.`, sources: [], count: 0 }
      const url = localePath(locale, p.detailPage ?? "/projetos")
      const content = [
        `${p.name} — ${pick(p.tagline, locale)}`,
        pick(p.description, locale),
        p.role && `Role: ${pick(p.role, locale)}`,
        p.period && `Period: ${p.period}`,
        p.highlight && `Result: ${pick(p.highlight, locale)}`,
        p.stack?.length && `Stack: ${p.stack.join(", ")}`,
        `Category: ${p.category}`,
        p.url && `Website: ${p.url}`,
        `Page on the site: ${url}`,
      ]
        .filter(Boolean)
        .join("\n")
      return { content, sources: [{ title: p.name, url }], count: 1 }
    }
    case "list_experience": {
      const content = experiences
        .map((e) =>
          [
            `## ${e.company} — ${e.role[locale]} (${e.period[locale]})`,
            e.summary[locale],
            e.highlight && `Highlight: ${e.highlight[locale]}`,
            ...e.details.map((d) => `- ${d[locale]}`),
            `Stack: ${e.stack.join(", ")}`,
          ]
            .filter(Boolean)
            .join("\n"),
        )
        .join("\n\n")
      return { content, sources: [{ title: "Experiência", url: localePath(locale, "/experiencia") }], count: experiences.length }
    }
  }
}

const isToolName = (name: string): name is ToolName => name in schemas

/** Executa um tool_use e devolve o tool_result. Entrada inválida (o parser
 *  tolerante do streaming pode entregar JSON truncado) e erro da ferramenta
 *  voltam ao modelo como `is_error`, para ele corrigir ou seguir sem. */
export async function executeTool(
  block: Anthropic.Beta.BetaToolUseBlock,
  ctx: ToolContext,
): Promise<{ result: Anthropic.Beta.BetaToolResultBlockParam; sources: Source[]; count: number }> {
  if (!isToolName(block.name)) {
    return { result: { type: "tool_result", tool_use_id: block.id, is_error: true, content: `Unknown tool ${block.name}` }, sources: [], count: 0 }
  }
  const parsed = schemas[block.name].safeParse(block.input)
  if (!parsed.success) {
    return {
      result: { type: "tool_result", tool_use_id: block.id, is_error: true, content: JSON.stringify({ INVALID_INPUT: z.prettifyError(parsed.error) }) },
      sources: [],
      count: 0,
    }
  }
  try {
    const { content, sources, count } = await run(block.name, parsed.data, ctx)
    return { result: { type: "tool_result", tool_use_id: block.id, content }, sources, count }
  } catch (err) {
    console.error(`[agent] tool ${block.name} failed`, err)
    return { result: { type: "tool_result", tool_use_id: block.id, is_error: true, content: "The tool failed. Answer without it or try again." }, sources: [], count: 0 }
  }
}
