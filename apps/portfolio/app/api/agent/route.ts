import Anthropic from "@anthropic-ai/sdk"
import { z } from "zod"
import { LOCALES } from "@repo/i18n"
import { getDb } from "@/lib/db"
import { PROMPT_VERSION } from "@/lib/agent/prompt"
import { AGENT_MODEL, prismaStore, runTurn, type AgentEvent, type StoredMessage } from "@/lib/agent/run"
import { visitorId } from "@/lib/agent/visitor"

export const runtime = "nodejs"
// Uma mensagem pode render algumas rodadas de busca + resposta.
export const maxDuration = 60

/** Mensagens do visitante por hora, somando todas as conversas. */
const HOURLY_LIMIT = 20
/** Mensagens do visitante por conversa. Também limita o tamanho do
 *  histórico reenviado a cada requisição. */
const CONVERSATION_LIMIT = 20

const Body = z.object({
  conversationId: z.uuid().nullish(),
  locale: z.enum(LOCALES),
  message: z.string().trim().min(1).max(2000),
})

const json = (status: number, error: string) => Response.json({ error }, { status })

export async function POST(request: Request) {
  const parsed = Body.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return json(400, "invalid_request")
  const { conversationId, locale, message } = parsed.data
  const db = getDb()

  const visitor = visitorId(request.headers)

  const recent = await db.message.count({
    where: { role: "user", createdAt: { gte: new Date(Date.now() - 3_600_000) }, conversation: { visitorId: visitor } },
  })
  if (recent >= HOURLY_LIMIT) return json(429, "rate_limited")

  // Conversa de outro visitante (ou inexistente) vira conversa nova: o id
  // sozinho não dá acesso ao histórico.
  const existing = conversationId
    ? await db.conversation.findFirst({ where: { id: conversationId, visitorId: visitor }, select: { id: true, locale: true } })
    : null
  const conversation =
    existing ??
    (await db.conversation.create({
      data: { visitorId: visitor, locale, metadata: { promptVersion: PROMPT_VERSION, model: AGENT_MODEL } },
      select: { id: true, locale: true },
    }))

  const rows = await db.message.findMany({
    where: { conversationId: conversation.id },
    orderBy: { seq: "asc" },
    select: { role: true, blocks: true, seq: true },
  })
  if (rows.filter((r) => r.role === "user").length >= CONVERSATION_LIMIT) return json(409, "conversation_limit")

  const encoder = new TextEncoder()
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      // NDJSON: um evento por linha, simples de ler no cliente com um reader.
      const emit = (event: AgentEvent) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`))
      emit({ type: "conversation", id: conversation.id })
      try {
        await runTurn({
          db,
          store: prismaStore(db, conversation.id, (rows.at(-1)?.seq ?? -1) + 1),
          locale: conversation.locale as (typeof LOCALES)[number],
          history: rows as StoredMessage[],
          userText: message,
          emit,
          signal: request.signal,
        })
      } catch (err) {
        if (!request.signal.aborted) {
          console.error("[agent] turno falhou", err)
          const busy = err instanceof Anthropic.RateLimitError || err instanceof Anthropic.InternalServerError
          emit({ type: "error", code: busy ? "busy" : "failed" })
        }
      } finally {
        controller.close()
      }
    },
  })

  return new Response(body, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" },
  })
}
