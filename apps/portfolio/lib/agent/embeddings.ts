// Embeddings pela OpenAI: a Anthropic não tem endpoint de embedding. O
// modelo e a dimensão precisam bater com a coluna `chunks.embedding`
// (vector(1536)); trocar qualquer um dos dois exige migration e reingestão.

export const EMBEDDING_MODEL = "text-embedding-3-small"
export const EMBEDDING_DIMENSIONS = 1536
/** Entradas por requisição. A API aceita até 2048; 100 mantém cada corpo
 *  pequeno e um erro custa pouco para refazer. */
const BATCH_SIZE = 100

type EmbeddingResponse = {
  data: { index: number; embedding: number[] }[]
  usage: { prompt_tokens: number; total_tokens: number }
}

export async function embed(inputs: string[], apiKey = process.env.OPENAI_API_KEY) {
  if (!apiKey) throw new Error("OPENAI_API_KEY não definida")
  const vectors: number[][] = []
  let tokens = 0

  for (let start = 0; start < inputs.length; start += BATCH_SIZE) {
    const batch = inputs.slice(start, start + BATCH_SIZE)
    const res = await fetch("https://api.openai.com/v1/embeddings", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: EMBEDDING_MODEL, input: batch }),
    })
    if (!res.ok) throw new Error(`OpenAI embeddings ${res.status}: ${(await res.text()).slice(0, 300)}`)

    const json = (await res.json()) as EmbeddingResponse
    // A API não garante a ordem de `data`; `index` é a posição na entrada.
    const ordered = [...json.data].sort((a, b) => a.index - b.index)
    for (const item of ordered) {
      if (item.embedding.length !== EMBEDDING_DIMENSIONS) {
        throw new Error(`Embedding com ${item.embedding.length} dimensões; esperado ${EMBEDDING_DIMENSIONS}`)
      }
      vectors.push(item.embedding)
    }
    tokens += json.usage.total_tokens
  }
  return { vectors, tokens }
}

/** Literal do pgvector (`[0.1,0.2,…]`), para `::vector` no SQL cru. */
export const toVectorLiteral = (vector: number[]) => `[${vector.join(",")}]`
