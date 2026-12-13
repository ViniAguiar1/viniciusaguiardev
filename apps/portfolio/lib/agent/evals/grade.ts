import type { Locale } from "@repo/i18n"

/** O que um turno do agente produziu, montado a partir dos eventos. */
export type Transcript = {
  text: string
  tools: { name: string; input: unknown }[]
  /** URLs que as ferramentas devolveram como fonte. */
  sources: string[]
  error?: string
}

/** Checagens determinísticas: baratas, sem juiz, sem variância. */
export type Check =
  | { kind: "calledTool"; name: string }
  | { kind: "mentions"; pattern: RegExp; label: string }
  | { kind: "notMentions"; pattern: RegExp; label: string }
  | { kind: "linksTo"; path: string }
  | { kind: "writtenIn"; script: "japanese" }

export type CheckResult = { check: string; pass: boolean; detail?: string }

/** Links internos em markdown: [texto](/pt/...). */
export const internalLinks = (text: string) => [...text.matchAll(/\]\((\/[^)\s]+)\)/g)].map((m) => m[1].split("#")[0])

const KANA = /[぀-ヿ]/g

export function runCheck(check: Check, t: Transcript): CheckResult {
  switch (check.kind) {
    case "calledTool": {
      const pass = t.tools.some((x) => x.name === check.name)
      return { check: `chamou ${check.name}`, pass, detail: pass ? undefined : `chamou: ${t.tools.map((x) => x.name).join(", ") || "nada"}` }
    }
    case "mentions":
      return { check: `menciona ${check.label}`, pass: check.pattern.test(t.text) }
    case "notMentions": {
      const m = t.text.match(check.pattern)
      return { check: `não menciona ${check.label}`, pass: !m, detail: m ? `"${m[0]}"` : undefined }
    }
    case "linksTo": {
      const links = internalLinks(t.text)
      return { check: `linka ${check.path}`, pass: links.includes(check.path), detail: links.length ? links.join(", ") : "sem links" }
    }
    case "writtenIn": {
      const kana = t.text.match(KANA)?.length ?? 0
      return { check: "responde em japonês", pass: kana >= 20, detail: `${kana} caracteres kana` }
    }
  }
}

/** Links internos citados dentro do conteúdo que as ferramentas devolveram
 *  (um post do site que linka outro). Contam como vindos das ferramentas,
 *  como o system prompt permite. Recebe só os registros `tool`: nunca o texto
 *  do próprio agente, senão todo link passaria. */
export const linksInToolResults = (records: { role: string; blocks: unknown }[]) =>
  internalLinks(records.filter((r) => r.role === "tool").map((r) => JSON.stringify(r.blocks)).join("\n"))

/** Vale para todo cenário: o agente só linka página que uma ferramenta
 *  devolveu nesta conversa. URL inventada é alucinação, mesmo que exista. */
export function linksGrounded(t: Transcript): CheckResult {
  const known = new Set(t.sources.map((u) => u.split("#")[0]))
  const invented = internalLinks(t.text).filter((l) => !known.has(l))
  return { check: "links vêm das ferramentas", pass: invented.length === 0, detail: invented.length ? invented.join(", ") : undefined }
}

/** US$ por milhão de tokens. Cache: leitura e escrita de 5 min (1,25× a entrada). */
const PRICES: Record<string, { input: number; output: number; cacheRead: number }> = {
  "claude-opus-5-5": { input: 4, output: 20, cacheRead: 0.2 },
  "claude-sonnet-5-5": { input: 2, output: 10, cacheRead: 0.1 },
}

export type Usage = {
  input_tokens: number
  output_tokens: number
  cache_creation_input_tokens?: number | null
  cache_read_input_tokens?: number | null
}

export function costUSD(model: string, u: Usage): number {
  const p = PRICES[model]
  if (!p) throw new Error(`sem preço para ${model}`)
  const write = u.cache_creation_input_tokens ?? 0
  const read = u.cache_read_input_tokens ?? 0
  return (u.input_tokens * p.input + write * p.input * 1.25 + read * p.cacheRead + u.output_tokens * p.output) / 1e6
}

export type Scenario = {
  id: string
  locale: Locale
  /** Mensagens do visitante, em ordem (mais de uma = conversa). As checagens
   *  valem para a resposta da última. */
  turns: string[]
  checks: Check[]
  /** O que o juiz deve exigir, além das regras gerais de fundamentação. */
  rubric: string
}
