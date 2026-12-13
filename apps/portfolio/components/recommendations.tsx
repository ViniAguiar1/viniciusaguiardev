import Image from "next/image"
import { t, type Locale } from "@repo/i18n"
import { RecommendationCarousel, type CarouselItem } from "@/components/recommendation-carousel"
import { RECOMMENDATIONS_URL, moreOnLinkedIn, recommendations, type Recommendation } from "@/data/recommendations"

function Avatar({ r, size }: { r: Recommendation; size: 40 | 48 }) {
  const cls = size === 48 ? "size-12" : "size-10"
  return (
    <Image src={r.photo} alt={r.name} width={size} height={size} className={`${cls} shrink-0 rounded-full border border-line object-cover`} />
  )
}

function Author({ r, locale, size = 40, align = "center" }: { r: Recommendation; locale: Locale; size?: 40 | 48; align?: "center" | "start" }) {
  return (
    <span className={`flex gap-3 ${align === "start" ? "items-start" : "items-center"}`}>
      <Avatar r={r} size={size} />
      <span className="min-w-0 leading-tight">
        <span className="block text-sm font-medium text-fg">{r.name}</span>
        <span className="mt-0.5 block text-xs text-mu">{r.role[locale]}</span>
        <span className="mt-0.5 block text-xs text-mu">{r.relation[locale]}</span>
      </span>
    </span>
  )
}

const excerptNote = (locale: Locale) =>
  t(locale, {
    pt: "Trechos das recomendações; o texto completo está no LinkedIn.",
    en: "Excerpts, in free translation; the full texts are in Portuguese on LinkedIn.",
    es: "Fragmentos, en traducción libre; los textos completos están en portugués en LinkedIn.",
    jp: "抜粋・意訳です。全文はLinkedIn上のポルトガル語です。",
    fr: "Extraits, en traduction libre ; les textes complets sont en portugais sur LinkedIn.",
  })

/** Todas as recomendações, para o /sobre. Só o trecho mais forte de cada uma
 *  (`highlight`, trecho literal da citação): cards do mesmo tamanho, sem
 *  parede de texto. O último card leva ao texto completo no LinkedIn, mostra
 *  as fotos de quem recomendou lá e não é citado aqui (`moreOnLinkedIn`), e
 *  fecha a grade de 3 colunas (5 recomendações + 1 = 2 linhas cheias). */
export function RecommendationList({ locale }: { locale: Locale }) {
  const items = recommendations.filter((r) => r.highlight)
  const total = recommendations.length + moreOnLinkedIn.length
  return (
    <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
      {items.map((r) => (
        <figure key={r.name} className="flex flex-col justify-between gap-6 rounded-xl border border-line bg-card p-5">
          <blockquote className="font-serif text-xl leading-snug text-fg">“{r.highlight![locale]}”</blockquote>
          {/* Altura mínima igual em todos: cargos quebram em números diferentes
              de linhas, e sem isso as fotos desalinham entre os cards. */}
          <figcaption className="min-h-24">
            <Author r={r} locale={locale} align="start" />
          </figcaption>
        </figure>
      ))}
      <a
        href={RECOMMENDATIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col justify-between gap-6 rounded-xl border border-dashed border-field p-5 transition hover:border-fg"
      >
        <span className="font-serif text-xl leading-snug text-fg">
          {t(locale, { pt: `Ler as ${total} recomendações completas`, en: `Read all ${total} recommendations`, es: `Leer las ${total} recomendaciones completas`, jp: `推薦${total}件の全文を読む`, fr: `Lire les ${total} recommandations complètes` })}
          <span aria-hidden className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
        {moreOnLinkedIn.length > 0 ? (
          <span className="flex items-center gap-3">
            <span className="flex -space-x-2">
              {moreOnLinkedIn.map((m) => (
                <Image key={m.name} src={m.photo} alt={m.name} title={m.name} width={36} height={36} className="size-9 rounded-full object-cover ring-2 ring-canvas" />
              ))}
            </span>
            <span className="text-sm text-mu">
              {t(locale, { pt: `+${moreOnLinkedIn.length} no LinkedIn`, en: `+${moreOnLinkedIn.length} more on LinkedIn`, es: `+${moreOnLinkedIn.length} en LinkedIn`, jp: `LinkedInにさらに${moreOnLinkedIn.length}件`, fr: `+${moreOnLinkedIn.length} sur LinkedIn` })}
            </span>
          </span>
        ) : null}
        <span className="text-xs leading-relaxed text-mu">
          {excerptNote(locale)}
        </span>
      </a>
    </div>
  )
}

/** Carrossel da home com o trecho de cada recomendação (`highlight`). */
export function RecommendationHighlight({ locale }: { locale: Locale }) {
  const items: CarouselItem[] = recommendations
    .filter((r) => r.highlight)
    .map((r) => ({ name: r.name, photo: r.photo, role: r.role[locale], relation: r.relation[locale], quote: r.highlight![locale] }))
  if (items.length === 0) return null
  return (
    <RecommendationCarousel
      items={items}
      label={t(locale, { pt: "Recomendações", en: "Recommendations", es: "Recomendaciones", jp: "推薦", fr: "Recommandations" })}
    />
  )
}
