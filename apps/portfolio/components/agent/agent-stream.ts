// Contrato do stream de /api/agent (app/api/agent/route.ts): NDJSON, um
// evento por linha. Espelha AgentEvent de lib/agent/run.ts, que é
// server-only (importa Prisma e o SDK) e não pode entrar no bundle do browser.

export type AgentSource = { title: string; url: string }

export type AgentEvent =
  | { type: "conversation"; id: string }
  | { type: "text"; delta: string }
  | { type: "retry" }
  | { type: "tool"; id: string; name: string; input: unknown }
  | { type: "tool_result"; id: string; count: number; error: boolean }
  | { type: "sources"; sources: AgentSource[] }
  | { type: "done" }
  | { type: "error"; code: AgentErrorCode }

export type AgentErrorCode = "refusal" | "busy" | "failed" | "rate_limited" | "conversation_limit"

/** Lê o corpo NDJSON e entrega cada evento. Linha quebrada entre dois
 *  chunks fica no buffer até chegar o resto. */
export async function readAgentStream(body: ReadableStream<Uint8Array>, onEvent: (event: AgentEvent) => void) {
  const reader = body.getReader()
  // stream: true guarda bytes de um caractere multibyte cortado entre chunks.
  const decoder = new TextDecoder()
  let buffer = ""
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    let newline: number
    while ((newline = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, newline).trim()
      buffer = buffer.slice(newline + 1)
      if (line) onEvent(JSON.parse(line) as AgentEvent)
    }
  }
  if (buffer.trim()) onEvent(JSON.parse(buffer) as AgentEvent)
}
