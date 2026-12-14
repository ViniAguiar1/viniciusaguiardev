// Saúde do agente: as três dependências sem as quais o /agente cai para todo
// visitante. Em 2026-12-13 ele ficou fora por falta de crédito na Anthropic e
// ninguém percebeu; o cron /api/cron/agent-health roda isto uma vez por dia e
// avisa em ALERT_WEBHOOK_URL quando algo falha.

export type CheckName = "database" | "anthropic" | "openai"
export type CheckResult = { name: CheckName; ok: boolean; ms: number; error?: string }

/** Roda uma checagem com tempo máximo, sem deixar a exceção escapar. A
 *  mensagem de erro é cortada: vai para o webhook e para o log, e nunca deve
 *  carregar chave nem corpo grande de resposta. */
export async function runCheck(name: CheckName, fn: () => Promise<unknown>, timeoutMs = 20_000): Promise<CheckResult> {
  const start = Date.now()
  try {
    await Promise.race([
      fn(),
      new Promise((_, reject) => setTimeout(() => reject(new Error(`timeout após ${timeoutMs} ms`)), timeoutMs)),
    ])
    return { name, ok: true, ms: Date.now() - start }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return { name, ok: false, ms: Date.now() - start, error: redact(message).slice(0, 300) }
  }
}

/** Remove qualquer coisa com cara de chave de API antes de mandar para fora. */
export function redact(text: string): string {
  return text.replace(/\b(sk-[A-Za-z0-9_-]{8,}|sb_secret_[A-Za-z0-9_-]+|Bearer\s+[A-Za-z0-9._-]+)/g, "[redacted]")
}

/** Texto do alerta. `null` quando está tudo certo. */
export function alertText(results: CheckResult[], site: string): string | null {
  const failed = results.filter((r) => !r.ok)
  if (failed.length === 0) return null
  const lines = failed.map((r) => `• ${r.name}: ${r.error ?? "falhou"}`)
  return [`⚠️ Agente do portfólio fora do ar (${site}/pt/agente)`, ...lines].join("\n")
}

/** Manda o alerta para um webhook de entrada do Slack (`text`) ou do Discord
 *  (`content`): o mesmo corpo serve para os dois. */
export async function sendAlert(text: string, url = process.env.ALERT_WEBHOOK_URL): Promise<boolean> {
  if (!url) return false
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, content: text }),
  })
  return res.ok
}
