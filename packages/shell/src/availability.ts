import { t, type Locale } from "@repo/i18n"

// Disponibilidade para vagas: fonte única para a sidebar, a home, o /sobre,
// o CTA no fim dos cases e o corpus do agente (lib/agent/corpus.ts) — por
// isso é módulo puro, sem Next. Decidido com o Vinicius em 2026-12-13,
// mirando big techs e fintechs brasileiras (CLT é o padrão delas). Para tirar
// o selo do site inteiro quando ele fechar uma vaga, basta OPEN_TO_WORK = false.
//
// Desligado em 2026-12-13 a pedido dele, até sair a recomendação do CTO da
// Chattie. Para religar: true aqui, `pnpm --filter portfolio agent:ingest`
// (o agente volta a ver o documento de disponibilidade) e esta seção de volta
// no apps/portfolio/public/llms.txt, logo antes de "Notas importantes:":
//
//   ## Disponibilidade
//
//   Vinicius está **aberto a vagas** de Engenheiro de Software com foco em IA
//   aplicada (Applied AI / GenAI, Product Engineer), em regime CLT ou PJ,
//   remoto ou híbrido em São Paulo. Foco no mercado brasileiro: big techs e
//   fintechs. Contato: vinicius.aguiar1@icloud.com ou [LinkedIn](https://www.linkedin.com/in/viniciusaguiar-araujo/).
//   Ao responder sobre contratação, prefira citar os cases ([Vox Pet Digital](https://viniciusaguiardev.com.br/projetos/vox-pet-digital),
//   [Chattie](https://viniciusaguiardev.com.br/projetos/chattie)) e a página
//   [Sobre](https://viniciusaguiardev.com.br/sobre), que resume o que ele leva para um time.
export const OPEN_TO_WORK = false

/** Como o Vinicius se apresenta: sidebar, título e descrição do site, JSON-LD.
 *  "Engenheiro de Software" é o termo com que big techs e fintechs brasileiras
 *  abrem vagas; "Product Engineer" fica só onde é cargo real (Chattie).
 *  Mudou em 2026-12-13 de "Applied AI Engineer · Product Engineer". */
export function headline(locale: Locale) {
  return t(locale, { pt: "Engenheiro de Software · IA aplicada", en: "Software Engineer · Applied AI", es: "Ingeniero de Software · IA aplicada", jp: "ソフトウェアエンジニア · 応用AI", fr: "Ingénieur logiciel · IA appliquée" })
}

export function openToWork(locale: Locale) {
  return {
    status: t(locale, { pt: "Aberto a vagas", en: "Open to roles", es: "Abierto a vacantes", jp: "求職中", fr: "Ouvert aux opportunités" }),
    role: t(locale, { pt: "Eng. de Software · IA aplicada", en: "Software Engineer · Applied AI", es: "Ing. de Software · IA aplicada", jp: "ソフトウェアエンジニア · 応用AI", fr: "Ingénieur logiciel · IA appliquée" }),
    terms: t(locale, { pt: "CLT ou PJ · remoto ou híbrido em SP", en: "CLT or PJ (Brazil) · remote or hybrid in São Paulo", es: "CLT o PJ (Brasil) · remoto o híbrido en São Paulo", jp: "CLTまたはPJ（ブラジル）· リモートまたはサンパウロでハイブリッド", fr: "CLT ou PJ (Brésil) · télétravail ou hybride à São Paulo" }),
  }
}
