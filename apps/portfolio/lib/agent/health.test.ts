import { describe, expect, it } from "vitest"
import { alertText, redact, runCheck } from "./health"

describe("agent health", () => {
  it("runCheck captura erro e timeout sem lançar", async () => {
    const fail = await runCheck("anthropic", async () => {
      throw new Error("Your credit balance is too low")
    })
    expect(fail).toMatchObject({ name: "anthropic", ok: false, error: "Your credit balance is too low" })

    const slow = await runCheck("openai", () => new Promise((r) => setTimeout(r, 50)), 10)
    expect(slow.ok).toBe(false)
    expect(slow.error).toMatch(/timeout/)

    expect((await runCheck("database", async () => 1)).ok).toBe(true)
  })

  it("redact tira chaves antes de mandar para fora", () => {
    expect(redact("401 for sk-ant-api03-abcdefghijkl")).toBe("401 for [redacted]")
    expect(redact("Authorization: Bearer abc.def-123")).toBe("Authorization: [redacted]")
    expect(redact("sb_secret_XYZ123 inválida")).toBe("[redacted] inválida")
  })

  it("alertText só existe quando algo falha e lista cada falha", () => {
    const ok = { name: "database" as const, ok: true, ms: 5 }
    expect(alertText([ok], "https://x.dev")).toBeNull()
    const text = alertText([ok, { name: "anthropic", ok: false, ms: 300, error: "sem crédito" }], "https://x.dev")
    expect(text).toContain("https://x.dev/pt/agente")
    expect(text).toContain("anthropic: sem crédito")
    expect(text).not.toContain("database")
  })
})
