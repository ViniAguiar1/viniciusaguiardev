import { describe, expect, it } from "vitest"
import { LOCALES } from "@repo/i18n"
import { recommendations } from "./recommendations"

// O /sobre e a home mostram só `highlight`, apresentado como trecho de `quote`.
// Se não for trecho literal, o site estaria citando algo que a pessoa não
// escreveu: uma tradução ajustada de um lado só passaria sem nenhum erro.
describe("recommendations", () => {
  for (const r of recommendations) {
    if (!r.highlight) continue
    for (const locale of LOCALES) {
      it(`${r.name} · ${locale}: highlight é trecho literal da citação`, () => {
        expect(r.quote[locale].toLowerCase()).toContain(r.highlight![locale].toLowerCase())
      })
    }
  }
})
