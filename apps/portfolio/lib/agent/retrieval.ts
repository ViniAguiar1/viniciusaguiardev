import type { Locale } from "@repo/i18n"
import type { PrismaClient } from "@/lib/generated/prisma/client"
import { embed, toVectorLiteral } from "./embeddings"
import type { SourceType } from "./corpus"

export type SearchHit = {
  title: string
  heading: string | null
  url: string
  sourceType: SourceType
  content: string
  score: number
}

/** Trechos que entram no contexto por busca. */
const RESULTS = 6
/** Teto por documento: sem ele, um post longo e muito parecido com a
 *  pergunta ocupa todas as vagas (medido: os 4 primeiros vinham do mesmo
 *  post) e o agente não vê o resto do portfólio. */
const PER_DOCUMENT = 2
/** Candidatos lidos do índice antes do teto por documento. */
const CANDIDATES = 30

/** Escolhe os melhores trechos respeitando o teto por documento. Recebe os
 *  candidatos já em ordem de score. */
export function diversify<T extends { url: string }>(candidates: T[], limit = RESULTS, perDocument = PER_DOCUMENT): T[] {
  const perUrl = new Map<string, number>()
  const out: T[] = []
  for (const hit of candidates) {
    const seen = perUrl.get(hit.url) ?? 0
    if (seen >= perDocument) continue
    perUrl.set(hit.url, seen + 1)
    out.push(hit)
    if (out.length === limit) break
  }
  return out
}

export async function searchPortfolio(
  db: PrismaClient,
  { query, locale, sourceType }: { query: string; locale: Locale; sourceType?: SourceType },
): Promise<SearchHit[]> {
  const { vectors } = await embed([query])
  const vector = toVectorLiteral(vectors[0])
  // `<=>` é distância de cosseno, o operador do índice HNSW. Filtrar por
  // locale e tipo depois do índice é aceitável num corpus deste tamanho
  // (~175 trechos por locale); com corpus grande, `hnsw.iterative_scan`.
  const rows = await db.$queryRaw<SearchHit[]>`
    SELECT d.title, c.heading, d.url, d.source_type::text AS "sourceType", c.content,
           1 - (c.embedding <=> ${vector}::vector) AS score
    FROM chunks c
    JOIN documents d ON d.id = c.document_id
    WHERE d.locale = ${locale}
      AND (${sourceType ?? null}::text IS NULL OR d.source_type::text = ${sourceType ?? null}::text)
    ORDER BY c.embedding <=> ${vector}::vector
    LIMIT ${CANDIDATES}`
  return diversify(rows)
}
