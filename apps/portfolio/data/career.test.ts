import { describe, expect, it } from "vitest"
import { yearsOfExperience } from "./experiences"

// O site mostra "N+ anos de experiência" a partir de CAREER_START (fev/2022).
describe("yearsOfExperience", () => {
  it("conta só anos completos", () => {
    expect(yearsOfExperience(new Date(2026, 11, 13))).toBe(4)
    expect(yearsOfExperience(new Date(2027, 0, 31))).toBe(4)
  })
  it("vira no mês de início", () => {
    expect(yearsOfExperience(new Date(2027, 1, 1))).toBe(5)
  })
})
