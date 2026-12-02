import { createHmac } from "node:crypto"

/** Identificador do visitante: HMAC de IP + user agent. Serve para limite
 *  de uso e para ligar conversas do mesmo visitante, sem guardar IP cru — o
 *  HMAC com segredo não se reverte por força bruta sobre o espaço de IPs. */
export function visitorId(headers: Headers, salt = process.env.VISITOR_HASH_SALT): string {
  if (!salt) throw new Error("VISITOR_HASH_SALT não definida")
  // Na Vercel o primeiro IP de x-forwarded-for é o do cliente.
  const ip = headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown"
  const ua = headers.get("user-agent") ?? ""
  return createHmac("sha256", salt).update(`${ip}\n${ua}`).digest("hex")
}
