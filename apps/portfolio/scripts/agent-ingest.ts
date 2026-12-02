/**
 * Sincroniza o corpus do site (posts, projetos, experiências, 5 locales) com
 * as tabelas `documents`/`chunks` do Supabase.
 *
 *   pnpm agent:ingest            só o que mudou (hash do documento)
 *   pnpm agent:ingest --force    reembeda tudo
 *   pnpm agent:ingest --dry-run  mostra o plano sem tocar banco nem OpenAI
 *
 * Idempotente: rodar duas vezes seguidas não faz nada na segunda. Documento
 * que saiu do repo sai do banco (os chunks vão junto, por cascade).
 */
import { PrismaPg } from "@prisma/adapter-pg"
import { buildCorpus } from "../lib/agent/corpus"
import { embed, EMBEDDING_MODEL, toVectorLiteral } from "../lib/agent/embeddings"
import { PrismaClient } from "../lib/generated/prisma/client"

try {
  process.loadEnvFile()
} catch {}

const force = process.argv.includes("--force")
const dryRun = process.argv.includes("--dry-run")
const key = (d: { sourceType: string; slug: string; locale: string }) => `${d.sourceType}:${d.slug}:${d.locale}`

async function main() {
  const corpus = buildCorpus()
  const totalChunks = corpus.reduce((n, d) => n + d.chunks.length, 0)
  console.log(`corpus: ${corpus.length} documentos, ${totalChunks} trechos`)

  if (dryRun) {
    const byType = Object.groupBy(corpus, (d) => `${d.sourceType}/${d.locale}`)
    for (const [group, docs] of Object.entries(byType)) {
      console.log(`  ${group}: ${docs!.length} docs, ${docs!.reduce((n, d) => n + d.chunks.length, 0)} trechos`)
    }
    const biggest = corpus.flatMap((d) => d.chunks).reduce((a, b) => (a.tokenCount > b.tokenCount ? a : b))
    console.log(`  maior trecho: ~${biggest.tokenCount} tokens`)
    return
  }

  // Session pooler: a ingestão abre transações longas, que o transaction
  // pooler (DATABASE_URL) não segura bem.
  const connectionString = process.env.DIRECT_URL
  if (!connectionString) throw new Error("DIRECT_URL não definida")
  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) })

  try {
    const existing = await db.document.findMany({
      select: { id: true, sourceType: true, slug: true, locale: true, contentHash: true },
    })
    const existingByKey = new Map(existing.map((d) => [key(d), d]))

    const changed = corpus.filter((d) => force || existingByKey.get(key(d))?.contentHash !== d.contentHash)
    const currentKeys = new Set(corpus.map(key))
    const stale = existing.filter((d) => !currentKeys.has(key(d)))

    console.log(`a atualizar: ${changed.length} · inalterados: ${corpus.length - changed.length} · a remover: ${stale.length}`)

    if (changed.length) {
      const inputs = changed.flatMap((d) => d.chunks.map((c) => c.content))
      const { vectors, tokens } = await embed(inputs)
      console.log(`embeddings: ${vectors.length} vetores, ${tokens} tokens (${EMBEDDING_MODEL})`)

      let cursor = 0
      for (const doc of changed) {
        const docVectors = vectors.slice(cursor, cursor + doc.chunks.length)
        cursor += doc.chunks.length

        // Documento e trechos trocam juntos: uma falha no meio não deixa o
        // hash novo apontando para os trechos velhos.
        await db.$transaction(async (tx) => {
          const { id } = await tx.document.upsert({
            where: { sourceType_slug_locale: { sourceType: doc.sourceType, slug: doc.slug, locale: doc.locale } },
            create: { sourceType: doc.sourceType, slug: doc.slug, locale: doc.locale, title: doc.title, url: doc.url, contentHash: doc.contentHash },
            update: { title: doc.title, url: doc.url, contentHash: doc.contentHash },
            select: { id: true },
          })
          await tx.chunk.deleteMany({ where: { documentId: id } })
          // Um INSERT por documento (arrays + unnest), não um por trecho: o
          // pooler fica nos EUA e cada ida e volta custa ~250 ms.
          await tx.$executeRaw`
            INSERT INTO chunks (document_id, ordinal, heading, content, token_count, embedding)
            SELECT ${id}::uuid, t.ordinal, t.heading, t.content, t.token_count, t.embedding::vector
            FROM unnest(
              ${doc.chunks.map((_, i) => i)}::int[],
              ${doc.chunks.map((c) => c.heading)}::text[],
              ${doc.chunks.map((c) => c.content)}::text[],
              ${doc.chunks.map((c) => c.tokenCount)}::int[],
              ${docVectors.map(toVectorLiteral)}::text[]
            ) AS t(ordinal, heading, content, token_count, embedding)`
        })
      }
    }

    if (stale.length) {
      await db.document.deleteMany({ where: { id: { in: stale.map((d) => d.id) } } })
    }

    const [docs, chunks] = await Promise.all([db.document.count(), db.chunk.count()])
    console.log(`banco: ${docs} documentos, ${chunks} trechos`)
  } finally {
    await db.$disconnect()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
