import { getLocale, t } from "@repo/i18n/server"
import { OPEN_TO_WORK, StatusDot, openToWork } from "@repo/shell/open-to-work"

const EMAIL = "vinicius.aguiar1@icloud.com"
const LINKEDIN = "https://www.linkedin.com/in/viniciusaguiar-araujo/"

/**
 * Fecho dos cases: quem leu até aqui é quem mais provavelmente quer conversar.
 * O texto de disponibilidade vem de @repo/shell/open-to-work (fonte única).
 */
export async function HireCta() {
  if (!OPEN_TO_WORK) return null
  const locale = await getLocale()
  const o = openToWork(locale)

  return (
    <aside className="mt-12 rounded-2xl border border-line bg-card p-6">
      <p className="flex items-center gap-2 text-sm font-medium text-fg">
        <StatusDot />
        {o.status} · {o.role}
      </p>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-mu">
        {t(locale, {
          pt: `Quer alguém que leve IA para produção assim no seu time? ${o.terms}.`,
          en: `Want someone who takes AI to production like this on your team? ${o.terms}.`,
          es: `¿Quieres a alguien que lleve IA a producción así en tu equipo? ${o.terms}.`,
          jp: `このようにAIを本番に導入できる人をチームに迎えませんか？ ${o.terms}。`,
          fr: `Vous cherchez quelqu'un qui met l'IA en production comme ça dans votre équipe ? ${o.terms}.`,
        })}
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <a
          href={`mailto:${EMAIL}?subject=${encodeURIComponent(t(locale, { pt: "Vaga — vi seu portfólio", en: "Role — saw your portfolio", es: "Vacante — vi tu portafolio", jp: "求人について — ポートフォリオを拝見しました", fr: "Poste — j'ai vu votre portfolio" }))}`}
          className="inline-flex items-center justify-center rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-canvas transition hover:opacity-90"
        >
          {t(locale, { pt: "Falar por e-mail", en: "Email me", es: "Escribir por e-mail", jp: "メールで連絡", fr: "Écrire par e-mail" })}
        </a>
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-line px-5 py-2.5 text-sm font-medium transition hover:bg-canvas"
        >
          LinkedIn
        </a>
      </div>
    </aside>
  )
}
