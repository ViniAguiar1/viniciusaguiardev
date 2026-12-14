import Anthropic from "@anthropic-ai/sdk"
import { getDb } from "@/lib/db"
import { embed } from "@/lib/agent/embeddings"
import { alertText, runCheck, sendAlert } from "@/lib/agent/health"
import { AGENT_MODEL } from "@/lib/agent/run"

// Checagem diária das dependências do agente (crons em vercel.json, com
// `Authorization: Bearer $CRON_SECRET`). Uma chamada mínima a cada uma, pelo
// mesmo caminho que o /agente usa: banco (Prisma), Anthropic (o modelo do
// agente, 1 token de saída) e OpenAI (embedding da busca). Custo desprezível.
// Se algo falha, responde 503 e avisa em ALERT_WEBHOOK_URL (Slack ou Discord);
// sem a variável, a falha fica só nos logs do cron na Vercel.

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const maxDuration = 60

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "unauthorized" }, { status: 401 })
  }

  const results = await Promise.all([
    runCheck("database", () => getDb().document.count()),
    runCheck("anthropic", () =>
      new Anthropic().messages.create({ model: AGENT_MODEL, max_tokens: 1, messages: [{ role: "user", content: "ping" }] }),
    ),
    runCheck("openai", () => embed(["ping"])),
  ])

  const text = alertText(results, new URL(request.url).origin)
  if (!text) return Response.json({ ok: true, results })

  console.error(text)
  const alerted = await sendAlert(text).catch(() => false)
  return Response.json({ ok: false, alerted, results }, { status: 503 })
}
