import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { localePath, type Locale } from "@repo/i18n"
import { featuredCases } from "@/data/featured-cases"
import { ProjectLogo } from "@/components/project-logo"

/** Os três cases em destaque (data/featured-cases.ts): o primeiro ocupa a
 *  largura toda, os outros dois dividem a linha de baixo. */
export function FeaturedCases({ locale, cta }: { locale: Locale; cta: string }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {featuredCases.map((c, i) => (
        <Link
          key={c.slug}
          href={localePath(locale, c.href)}
          className={`group flex flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-field sm:p-6 ${i === 0 ? "md:col-span-2" : ""}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <ProjectLogo src={c.logo} name={c.name} size={40} />
              <div>
                <p className="text-xs text-mu">
                  <span className="tabular-nums text-field">{String(i + 1).padStart(2, "0")}</span> · {c.pillar[locale]}
                </p>
                <h3 className="text-lg font-semibold tracking-tight text-fg">{c.name}</h3>
              </div>
            </div>
            <ArrowUpRight className="size-4 shrink-0 text-mu transition-colors group-hover:text-fg" />
          </div>

          <p className={`mt-4 text-sm leading-relaxed text-mu ${i === 0 ? "max-w-3xl" : ""}`}>{c.summary[locale]}</p>

          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {c.metrics.map((m) => (
              <div key={m.label.pt}>
                <dt className="sr-only">{m.label[locale]}</dt>
                <dd className="text-xl font-semibold tracking-tight tabular-nums text-fg">{m.value[locale]}</dd>
                <dd className="text-xs text-mu">{m.label[locale]}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
            {c.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-mu">{tag}</span>
            ))}
            <span className="ml-auto text-xs font-medium text-fg opacity-0 transition-opacity group-hover:opacity-100">{cta}</span>
          </div>
        </Link>
      ))}
    </div>
  )
}
