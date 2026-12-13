import Link from "next/link"
import { HireCta } from "@/components/hire-cta"
import { ArrowUpRight, ChevronLeft, Sparkle } from "lucide-react"
import { getLocale, t } from "@repo/i18n/server"
import { localePath, buildAlternates } from "@repo/i18n"
import { SectionEyebrow } from "@repo/ui/components/section-eyebrow"
import { SlideInPage } from "@/components/slide-in-page"
import { FadeIn } from "@/components/fade-in"
import { ProjectLogo } from "@/components/project-logo"
import { chattieCase, chattieItemName } from "@/data/chattie-case"

export async function generateMetadata() {
  const locale = await getLocale()
  return {
    title: chattieCase.metaTitle[locale],
    description: chattieCase.metaDescription[locale],
    alternates: buildAlternates("/projetos/chattie", locale),
  }
}

export default async function ChattiePage() {
  const locale = await getLocale()
  const c = chattieCase
  const l = c.labels
  const rc = c.rootCause

  return (
    <SlideInPage>
      <div className="mx-auto w-full max-w-4xl px-4 py-12">
        <Link href={localePath(locale, "/projetos")} className="mb-8 inline-flex items-center gap-1.5 text-sm text-mu transition hover:text-fg">
          <ChevronLeft className="size-4" />
          {l.back[locale]}
        </Link>

        <FadeIn>
          <header className="mb-14">
            <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1 text-xs font-medium text-fg">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fg opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-fg" />
              </span>
              {c.badge[locale]}
            </span>
            <div className="mb-4 flex items-center gap-4">
              <ProjectLogo src="/images/chattie-logo.png" name="Chattie" size={56} />
              <h1 className="font-serif font-normal leading-[1.02] tracking-[-0.01em] text-fg [font-size:clamp(2.25rem,4.4vw,3.5rem)]">Chattie</h1>
            </div>
            <p className="max-w-2xl text-lg text-fg">{c.subtitle[locale]}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mu">{c.role[locale]}</p>
          </header>
        </FadeIn>

        <FadeIn delay={80}>
          <section className="mb-16">
            <SectionEyebrow index="01" as="h2">{l.numbers[locale]}</SectionEyebrow>
            <div className="space-y-8">
              {c.statGroups.map((group) => (
                <div key={group.title.pt}>
                  <h3 className="mb-3 text-sm font-medium text-fg">{group.title[locale]}</h3>
                  <dl className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {group.stats.map((s) => (
                      <div key={s.label.pt} className="rounded-xl border border-line bg-card p-4">
                        <dt className="sr-only">{s.label[locale]}</dt>
                        <dd className="text-2xl font-semibold tracking-tight tabular-nums text-fg">{s.value[locale]}</dd>
                        <dd className="mt-1 text-xs leading-snug text-mu">{s.label[locale]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-mu">{c.snapshot[locale]}</p>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-16">
            <SectionEyebrow index="02" as="h2">{c.ai.title[locale]}</SectionEyebrow>
            <p className="mb-5 max-w-3xl leading-relaxed text-fg">{c.ai.intro[locale]}</p>
            <div className="space-y-4">
              {c.ai.cards.map((card) => (
                <article key={card.title.pt} className="rounded-2xl border border-line bg-card p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 text-base font-semibold text-fg">
                    <Sparkle className="size-3.5 fill-current" />
                    {card.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mu">{card.text[locale]}</p>
                </article>
              ))}
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {c.ai.smallCards.map((card) => (
                <article key={card.title.pt} className="rounded-2xl border border-line bg-card p-5">
                  <h3 className="text-sm font-semibold text-fg">{card.title[locale]}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mu">{card.text[locale]}</p>
                </article>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-16">
            <SectionEyebrow index="03" as="h2">{c.product.title[locale]}</SectionEyebrow>
            <p className="mb-5 max-w-3xl leading-relaxed text-fg">{c.product.intro[locale]}</p>
            <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
              {c.product.items.map((item) => (
                <div key={item.text.pt} className="grid gap-1 p-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="text-sm font-medium text-fg">{chattieItemName(item.name, locale)}</dt>
                  <dd className="text-sm leading-relaxed text-mu">{item.text[locale]}</dd>
                </div>
              ))}
            </dl>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-16">
            <SectionEyebrow index="04" as="h2">{rc.title[locale]}</SectionEyebrow>
            <p className="mb-5 max-w-3xl leading-relaxed text-fg">{rc.intro[locale]}</p>
            <div className="space-y-3">
              {rc.rows.map((r) => (
                <article key={r.problem.pt} className="grid gap-3 rounded-2xl border border-line bg-card p-5 md:grid-cols-[1fr_1.4fr_0.9fr]">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-mu">{rc.labels.problem[locale]}</p>
                    <p className="mt-1 text-sm font-medium text-fg">{r.problem[locale]}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-mu">{rc.labels.fix[locale]}</p>
                    <p className="mt-1 text-sm leading-relaxed text-mu">{r.fix[locale]}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-mu">{rc.labels.impact[locale]}</p>
                    <p className="mt-1 text-sm font-medium text-fg">{r.impact[locale]}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-16">
            <SectionEyebrow index="05" as="h2">{c.howIWork.title[locale]}</SectionEyebrow>
            <div className="grid gap-4 md:grid-cols-2">
              {c.howIWork.bullets.map((b) => (
                <div key={b.title.pt} className="rounded-2xl border border-line bg-card p-5">
                  <h3 className="text-sm font-semibold text-fg">{b.title[locale]}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mu">{b.text[locale]}</p>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-14">
            <SectionEyebrow index="06" as="h2">{l.stack[locale]}</SectionEyebrow>
            <div className="flex flex-wrap gap-2">
              {c.stack.map((tech) => (
                <span key={tech} className="rounded-md border border-line bg-card px-3 py-1.5 text-xs font-medium">{tech}</span>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={`${localePath(locale, "/agente")}?q=${encodeURIComponent(l.askQuestion[locale])}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-canvas transition hover:opacity-90"
            >
              <Sparkle className="size-3.5 fill-current" />
              {l.ask[locale]}
            </Link>
            <a href="https://trychattie.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition hover:bg-card">
              {l.visit[locale]}
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <div className="mt-5 flex flex-col gap-2 text-sm">
            <Link href={localePath(locale, "/posts/ai-that-writes-on-behalf-of-customers")} className="text-fg underline-offset-4 transition hover:underline">
              {t(locale, { pt: "Artigo: IA que escreve em nome do cliente", en: "Article: AI that writes on the customer's behalf", es: "Artículo: IA que escribe en nombre del cliente", jp: "記事：顧客に代わって書くAI", fr: "Article : une IA qui écrit au nom du client" })}
            </Link>
            <Link href={localePath(locale, "/posts/inbox-cursor-pagination-virtualization")} className="text-mu underline-offset-4 transition hover:text-fg hover:underline">
              {l.inbox[locale]}
            </Link>
          </div>
        </FadeIn>
        <HireCta />
      </div>
    </SlideInPage>
  )
}
