import { getDb } from "@/lib/db"

// Mantém o projeto do Supabase acordado. No plano gratuito ele pausa depois
// de ~1 semana sem atividade, e com ele pausado o /agente cai para todo
// visitante (aconteceu em 2026-12-13). A Vercel chama esta rota uma vez por
// dia (crons em vercel.json) com `Authorization: Bearer $CRON_SECRET`.
// Uma consulta real numa tabela, não só `SELECT 1`, para contar como uso.
// Se o banco já estiver fora, a rota responde 500 e a falha aparece nos logs
// do cron na Vercel.

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "unauthorized" }, { status: 401 })
  }
  const documents = await getDb().document.count()
  return Response.json({ ok: true, documents })
}
