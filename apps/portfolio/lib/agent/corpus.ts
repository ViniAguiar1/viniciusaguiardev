import { createHash } from "node:crypto"
import { LOCALES, localePath, t, type Locale } from "@repo/i18n"
import { experiences, type Experience } from "@/data/experiences"
import { agentEvals, agentEvalsText } from "@/data/agent-evals"
import { CHATTIE_SNAPSHOT_DATE, chattieCase, chattieCaseSections } from "@/data/chattie-case"
import { VOX_SNAPSHOT_DATE, voxCase, voxCaseSections } from "@/data/vox-case"
import { projects, type Project } from "@/data/projects"
import { getAllPosts, type ContentBlock, type Post } from "@/lib/posts"
import { OPEN_TO_WORK, openToWork } from "@repo/shell/availability"
import { RECOMMENDATIONS_URL, moreOnLinkedIn, recommendations } from "@/data/recommendations"

// O corpus do agente: todo conteúdo do site, por locale, já em trechos
// prontos para embedding. Funções puras sobre os dados do repo — a ingestão
// (scripts/agent-ingest.ts) só compara hashes e grava.

export type SourceType = "post" | "project" | "experience" | "page"

export type CorpusChunk = {
  heading: string | null
  /** Texto embedado e devolvido ao modelo. Começa pelo título do documento
   *  e pela seção: um trecho solto ("o p95 caiu para 120 ms") não diz de
   *  qual post ou projeto veio, e sem isso a busca e o modelo erram a origem. */
  content: string
  /** Estimativa (caracteres / 4), para orçamento de contexto. Não é a
   *  contagem do tokenizer. */
  tokenCount: number
}

export type CorpusDocument = {
  sourceType: SourceType
  slug: string
  locale: Locale
  title: string
  /** Caminho com locale (`/pt/posts/x`); o agente monta o link a partir dele. */
  url: string
  chunks: CorpusChunk[]
  contentHash: string
}

/** Teto de um trecho, em caracteres (~1000 tokens). Seções maiores se
 *  dividem em fronteira de bloco, nunca no meio de um parágrafo. */
export const MAX_CHUNK_CHARS = 4000
/** Teto absoluto: o text-embedding-3-small aceita 8191 tokens por entrada.
 *  Só um bloco de código gigante chega perto; ele é cortado. */
const HARD_LIMIT_CHARS = 24000

const estimateTokens = (text: string) => Math.ceil(text.length / 4)

function renderBlock(block: ContentBlock): string | null {
  switch (block.type) {
    case "paragraph":
      return block.text
    case "heading":
      return `${"#".repeat(block.level ?? 2)} ${block.text}`
    case "list":
      return block.items.map((item, i) => (block.ordered ? `${i + 1}. ${item}` : `- ${item}`)).join("\n")
    case "code":
      return `\`\`\`${block.language ?? ""}\n${block.code}\n\`\`\``
    case "image":
      return block.alt ? `[${block.alt}]` : null
    case "mfe":
      return null
  }
}

function makeChunk(docTitle: string, heading: string | null, body: string): CorpusChunk {
  let content = [docTitle, heading, "", body].filter((part) => part !== null).join("\n")
  if (content.length > HARD_LIMIT_CHARS) content = `${content.slice(0, HARD_LIMIT_CHARS)}\n…`
  return { heading, content, tokenCount: estimateTokens(content) }
}

/** Agrupa os blocos por seção (h2) e divide seções longas em fronteira de
 *  bloco. O que vem antes do primeiro h2 vira a seção de abertura, junto com
 *  a descrição do post. */
export function chunkPost(post: Post): CorpusChunk[] {
  // A data vai em todo trecho: sem ela o agente não sabe qual de duas fontes
  // é a mais nova (o case de abril da Vox × a página de dezembro) e inventa
  // um motivo para a divergência.
  const title = post.publishedAt ? `${post.title} (${post.publishedAt.slice(0, 10)})` : post.title
  type Section = { heading: string | null; parts: string[] }
  const sections: Section[] = [{ heading: null, parts: post.description ? [post.description] : [] }]

  for (const block of post.blocks ?? []) {
    if (block.type === "heading" && (block.level ?? 2) === 2) {
      sections.push({ heading: block.text, parts: [] })
      continue
    }
    const text = renderBlock(block)
    if (text) sections[sections.length - 1].parts.push(text)
  }

  const chunks: CorpusChunk[] = []
  for (const { heading, parts } of sections) {
    let buffer: string[] = []
    let size = 0
    for (const part of parts) {
      if (size > 0 && size + part.length > MAX_CHUNK_CHARS) {
        chunks.push(makeChunk(title, heading, buffer.join("\n\n")))
        buffer = []
        size = 0
      }
      buffer.push(part)
      size += part.length + 2
    }
    if (buffer.length) chunks.push(makeChunk(title, heading, buffer.join("\n\n")))
  }
  return chunks
}

const LABELS: Record<Locale, Record<"role" | "period" | "result" | "stack" | "category" | "site", string>> = {
  pt: { role: "Papel", period: "Período", result: "Resultado", stack: "Stack", category: "Categoria", site: "Site" },
  en: { role: "Role", period: "Period", result: "Result", stack: "Stack", category: "Category", site: "Website" },
  es: { role: "Rol", period: "Período", result: "Resultado", stack: "Stack", category: "Categoría", site: "Sitio" },
  jp: { role: "役割", period: "期間", result: "成果", stack: "技術スタック", category: "カテゴリー", site: "サイト" },
  fr: { role: "Rôle", period: "Période", result: "Résultat", stack: "Stack", category: "Catégorie", site: "Site" },
}

const pick = (value: Partial<Record<Locale, string>> & { pt: string }, locale: Locale) => value[locale] ?? value.pt

function projectText(project: Project, locale: Locale): string {
  const l = LABELS[locale]
  return [
    pick(project.tagline, locale),
    pick(project.description, locale),
    project.role && `${l.role}: ${pick(project.role, locale)}`,
    project.period && `${l.period}: ${project.period}`,
    project.highlight && `${l.result}: ${pick(project.highlight, locale)}`,
    `${l.category}: ${project.category}`,
    project.stack?.length && `${l.stack}: ${project.stack.join(", ")}`,
    project.url && `${l.site}: ${project.url}`,
  ]
    .filter(Boolean)
    .join("\n")
}

function experienceText(exp: Experience, locale: Locale): string {
  const l = LABELS[locale]
  return [
    `${l.role}: ${exp.role[locale]}`,
    `${l.period}: ${exp.period[locale]}`,
    exp.summary[locale],
    exp.highlight && `${l.result}: ${exp.highlight[locale]}`,
    exp.details.map((d) => `- ${d[locale]}`).join("\n"),
    `${l.stack}: ${exp.stack.join(", ")}`,
  ]
    .filter(Boolean)
    .join("\n")
}

/** Empresa + cargo em PT: a mesma empresa aparece mais de uma vez com cargos
 *  diferentes (Easytogo), e o slug precisa ser igual em todos os locales. */
export const experienceSlug = (company: string, rolePt = "") =>
  `${company} ${rolePt}`
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

function finalize(doc: Omit<CorpusDocument, "contentHash">): CorpusDocument {
  const contentHash = createHash("sha256")
    .update(JSON.stringify({ title: doc.title, url: doc.url, chunks: doc.chunks.map((c) => c.content) }))
    .digest("hex")
  return { ...doc, contentHash }
}

/** Texto da disponibilidade para vagas, da mesma fonte do selo do site. Diz
 *  também o que o site não cobre (salário, data de início), para o agente
 *  encaminhar ao contato em vez de prometer algo em nome dele. */
export function availabilityText(locale: Locale): string {
  const o = openToWork(locale)
  return t(locale, {
    pt: `${o.status}: Vinicius Aguiar está aberto a vagas de ${o.role} (engenheiro de software com foco em IA aplicada, Applied AI / GenAI, Product Engineer). Regime e formato: ${o.terms}. Foco no mercado brasileiro, em big techs e fintechs. Contato: e-mail vinicius.aguiar1@icloud.com ou LinkedIn https://www.linkedin.com/in/viniciusaguiar-araujo/. O site não informa pretensão salarial, data de início nem aviso prévio: isso se combina direto com ele.`,
    en: `${o.status}: Vinicius Aguiar is open to ${o.role} roles (software engineer focused on applied AI, Applied AI / GenAI, Product Engineer). Terms and format: ${o.terms}. Focused on the Brazilian market, at big tech companies and fintechs. Contact: email vinicius.aguiar1@icloud.com or LinkedIn https://www.linkedin.com/in/viniciusaguiar-araujo/. The site does not state salary expectations, start date or notice period: those are agreed with him directly.`,
    es: `${o.status}: Vinicius Aguiar está abierto a vacantes de ${o.role} (ingeniero de software enfocado en IA aplicada, Applied AI / GenAI, Product Engineer). Modalidad y formato: ${o.terms}. Enfocado en el mercado brasileño, en big techs y fintechs. Contacto: e-mail vinicius.aguiar1@icloud.com o LinkedIn https://www.linkedin.com/in/viniciusaguiar-araujo/. El sitio no informa pretensión salarial, fecha de inicio ni preaviso: eso se acuerda directamente con él.`,
    jp: `${o.status}：Vinicius Aguiarは${o.role}（応用AIに注力するソフトウェアエンジニア、Applied AI / GenAI、プロダクトエンジニア）の求人を受け付けています。雇用形態と勤務形態：${o.terms}。ブラジル市場のビッグテックとフィンテックが中心。連絡先：メール vinicius.aguiar1@icloud.com または LinkedIn https://www.linkedin.com/in/viniciusaguiar-araujo/。希望年収、入社可能日、退職予告期間はサイトに記載がなく、本人と直接相談します。`,
    fr: `${o.status} : Vinicius Aguiar est ouvert aux postes de ${o.role} (ingénieur logiciel spécialisé en IA appliquée, Applied AI / GenAI, Product Engineer). Contrat et format : ${o.terms}. Axé sur le marché brésilien, dans les big tech et les fintechs. Contact : e-mail vinicius.aguiar1@icloud.com ou LinkedIn https://www.linkedin.com/in/viniciusaguiar-araujo/. Le site n'indique ni prétentions salariales, ni date de début, ni préavis : cela se convient directement avec lui.`,
  })
}

/** Um trecho por recomendação: quem, cargo, relação, data e a citação inteira
 *  (em PT, o original do LinkedIn; nos outros idiomas, tradução livre). O
 *  primeiro trecho diz quantas há e que as demais estão só no LinkedIn, para o
 *  agente não inventar o texto delas. */
export function recommendationChunks(locale: Locale, docTitle: string): CorpusChunk[] {
  const others = moreOnLinkedIn.map((m) => m.name).join(", ")
  const total = recommendations.length + moreOnLinkedIn.length
  const intro = t(locale, {
    pt: `Vinicius Aguiar tem ${total} recomendações públicas no LinkedIn (${RECOMMENDATIONS_URL}). O site cita ${recommendations.length}: ${recommendations.map((r) => r.name).join(", ")}. As de ${others} estão só no LinkedIn, e o site não reproduz o texto delas.`,
    en: `Vinicius Aguiar has ${total} public recommendations on LinkedIn (${RECOMMENDATIONS_URL}). The site quotes ${recommendations.length}: ${recommendations.map((r) => r.name).join(", ")}. Those from ${others} are only on LinkedIn, and the site does not reproduce their text. Quotes below are free translations of Portuguese originals.`,
    es: `Vinicius Aguiar tiene ${total} recomendaciones públicas en LinkedIn (${RECOMMENDATIONS_URL}). El sitio cita ${recommendations.length}: ${recommendations.map((r) => r.name).join(", ")}. Las de ${others} están solo en LinkedIn y el sitio no reproduce su texto. Las citas son traducción libre de originales en portugués.`,
    jp: `Vinicius AguiarにはLinkedInで公開されている推薦が${total}件あります（${RECOMMENDATIONS_URL}）。サイトで引用しているのは${recommendations.length}件：${recommendations.map((r) => r.name).join("、")}。${others}の推薦はLinkedInのみで、サイトには本文を載せていません。引用はポルトガル語の原文の意訳です。`,
    fr: `Vinicius Aguiar a ${total} recommandations publiques sur LinkedIn (${RECOMMENDATIONS_URL}). Le site en cite ${recommendations.length} : ${recommendations.map((r) => r.name).join(", ")}. Celles de ${others} sont uniquement sur LinkedIn, et le site n'en reproduit pas le texte. Les citations sont des traductions libres d'originaux en portugais.`,
  })
  return [
    makeChunk(docTitle, null, intro),
    ...recommendations.map((r) =>
      makeChunk(docTitle, r.name, `${r.name} — ${r.role[locale]}. ${r.relation[locale]}. ${r.date}.\n"${r.quote[locale]}"`),
    ),
  ]
}

export function buildCorpus(locales: readonly Locale[] = LOCALES): CorpusDocument[] {
  const docs: CorpusDocument[] = []
  for (const locale of locales) {
    for (const post of getAllPosts(locale)) {
      docs.push(
        finalize({
          sourceType: "post",
          slug: post.slug,
          locale,
          title: post.title,
          url: localePath(locale, `/posts/${post.slug}`),
          chunks: chunkPost(post),
        }),
      )
    }
    for (const project of projects) {
      const title = project.name
      docs.push(
        finalize({
          sourceType: "project",
          slug: project.slug,
          locale,
          title,
          url: localePath(locale, project.detailPage ?? "/projetos"),
          chunks: [makeChunk(title, null, projectText(project, locale))],
        }),
      )
    }
    // Cases de engenharia com página própria e conteúdo estruturado em data/.
    {
      // Com data, como os posts: é a fonte mais nova sobre a Vox.
      const title = `${voxCase.metaTitle[locale]} (${VOX_SNAPSHOT_DATE})`
      docs.push(
        finalize({
          sourceType: "page",
          slug: "case-vox-pet-digital",
          locale,
          title,
          url: localePath(locale, "/projetos/vox-pet-digital"),
          chunks: voxCaseSections(locale).map((s) => makeChunk(title, s.heading, s.body)),
        }),
      )
    }
    {
      const title = `${chattieCase.metaTitle[locale]} (${CHATTIE_SNAPSHOT_DATE})`
      docs.push(
        finalize({
          sourceType: "page",
          slug: "case-chattie",
          locale,
          title,
          url: localePath(locale, "/projetos/chattie"),
          chunks: chattieCaseSections(locale).map((s) => makeChunk(title, s.heading, s.body)),
        }),
      )
    }
    {
      const title = `${t(locale, { pt: "Como o agente do site é avaliado", en: "How the site's agent is evaluated", es: "Cómo se evalúa el agente del sitio", jp: "サイトのエージェントの評価方法", fr: "Comment l'agent du site est évalué" })} (${agentEvals.date})`
      docs.push(
        finalize({
          sourceType: "page",
          slug: "agent-evals",
          locale,
          title,
          url: localePath(locale, "/agente/evals"),
          chunks: [makeChunk(title, null, agentEvalsText(locale))],
        }),
      )
    }
    {
      const title = t(locale, { pt: "Recomendações do LinkedIn", en: "LinkedIn recommendations", es: "Recomendaciones de LinkedIn", jp: "LinkedInの推薦", fr: "Recommandations LinkedIn" })
      docs.push(
        finalize({
          sourceType: "page",
          slug: "recomendacoes",
          locale,
          title,
          url: localePath(locale, "/sobre"),
          chunks: recommendationChunks(locale, title),
        }),
      )
    }
    // Disponibilidade para vagas: o mesmo texto do selo (@repo/shell/availability).
    // Some do índice quando OPEN_TO_WORK = false (a ingestão remove o que saiu).
    if (OPEN_TO_WORK) {
      const title = t(locale, { pt: "Disponibilidade para vagas", en: "Availability for roles", es: "Disponibilidad para vacantes", jp: "求人への対応状況", fr: "Disponibilité pour des postes" })
      docs.push(
        finalize({
          sourceType: "page",
          slug: "disponibilidade",
          locale,
          title,
          url: localePath(locale, "/sobre"),
          chunks: [makeChunk(title, null, availabilityText(locale))],
        }),
      )
    }
    for (const exp of experiences) {
      const title = `${exp.company} — ${exp.role[locale]}`
      docs.push(
        finalize({
          sourceType: "experience",
          slug: experienceSlug(exp.company, exp.role.pt),
          locale,
          title,
          url: localePath(locale, "/experiencia"),
          chunks: [makeChunk(title, null, experienceText(exp, locale))],
        }),
      )
    }
  }
  return docs
}
