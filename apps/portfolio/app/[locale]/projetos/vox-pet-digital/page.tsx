import Link from "next/link"
import { HireCta } from "@/components/hire-cta"
import { ArrowRight, ArrowUpRight, ChevronLeft, Sparkle } from "lucide-react"
import { getLocale } from "@repo/i18n/server"
import { localePath, buildAlternates } from "@repo/i18n"
import { SectionEyebrow } from "@repo/ui/components/section-eyebrow"
import { SlideInPage } from "@/components/slide-in-page"
import { FadeIn } from "@/components/fade-in"
import { ImageGallery } from "@/components/image-gallery"
import { ProjectLogo } from "@/components/project-logo"
import { voxCase } from "@/data/vox-case"

export async function generateMetadata() {
  const locale = await getLocale()
  return {
    title: voxCase.metaTitle[locale],
    description: voxCase.metaDescription[locale],
    alternates: buildAlternates("/projetos/vox-pet-digital", locale),
  }
}

export default async function VoxPetPage() {
  const locale = await getLocale()
  const c = voxCase
  const l = c.labels
  const a = c.architecture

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
              <ProjectLogo src="/images/vox-pet-digital.webp" name="Vox Pet Digital" size={56} />
              <h1 className="font-serif font-normal leading-[1.02] tracking-[-0.01em] text-fg [font-size:clamp(2.25rem,4.4vw,3.5rem)]">
                Vox Pet Digital
              </h1>
            </div>
            <p className="max-w-2xl text-lg text-fg">{c.subtitle[locale]}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mu">{c.role[locale]}</p>
          </header>
        </FadeIn>

        {/* Números: o que um recrutador lê em 30 segundos. */}
        <FadeIn delay={80}>
          <section className="mb-16" aria-labelledby="vox-numbers">
            <SectionEyebrow index="01" as="h2">
              <span id="vox-numbers">{l.numbers[locale]}</span>
            </SectionEyebrow>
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
            <SectionEyebrow index="02" as="h2">{c.problem.title[locale]}</SectionEyebrow>
            <div className="max-w-3xl space-y-4 leading-relaxed text-fg">
              {c.problem.paragraphs.map((p) => (
                <p key={p.pt}>{p[locale]}</p>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* Diagrama em CSS, não imagem: segue os tokens nos dois temas e
            quebra em coluna no mobile. */}
        <FadeIn>
          <section className="mb-16">
            <SectionEyebrow index="03" as="h2">{a.title[locale]}</SectionEyebrow>
            <p className="mb-5 max-w-3xl text-sm leading-relaxed text-mu">{a.intro[locale]}</p>
            <div className="rounded-2xl border border-line bg-card p-4 sm:p-6">
              <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1.3fr_auto_1fr]">
                {(["channels", "core", "data"] as const).map((key, i) => (
                  <div key={key} className="contents">
                    {i > 0 && (
                      <div aria-hidden className="flex items-center justify-center text-mu">
                        <ArrowRight className="size-4 rotate-90 md:rotate-0" />
                      </div>
                    )}
                    <div className="flex flex-col gap-2">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-mu">{a[key][locale]}</p>
                      {a.nodes[key].map((n) => (
                        <div key={n.name} className="flex-1 rounded-xl border border-line bg-canvas p-3">
                          <p className="text-sm font-medium text-fg">{n.name}</p>
                          <p className="mt-0.5 text-xs leading-snug text-mu">{n.detail[locale]}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-line pt-4">
                <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-mu">{a.integrations[locale]}</p>
                <div className="flex flex-wrap gap-2">
                  {a.nodes.integrations.map((name) => (
                    <span key={name} className="rounded-full border border-line bg-canvas px-3 py-1 text-xs text-fg">{name}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-16">
            <SectionEyebrow index="04" as="h2">{c.ai.title[locale]}</SectionEyebrow>
            <div className="space-y-4">
              {c.ai.sections.map((s) => (
                <article key={s.title.pt} className="rounded-2xl border border-line bg-card p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 text-base font-semibold text-fg">
                    <Sparkle className="size-3.5 fill-current" />
                    {s.title[locale]}
                  </h3>
                  {s.intro && <p className="mt-2 text-sm leading-relaxed text-fg">{s.intro[locale]}</p>}
                  <ul className="mt-4 space-y-3">
                    {s.bullets.map((b) => (
                      <li key={b.text.pt} className="text-sm leading-relaxed text-mu">
                        {b.title && <span className="font-medium text-fg">{b.title[locale]}. </span>}
                        {b.text[locale]}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-16">
            <SectionEyebrow index="05" as="h2">{c.product.title[locale]}</SectionEyebrow>
            <p className="mb-5 max-w-3xl leading-relaxed text-fg">{c.product.intro[locale]}</p>
            <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
              {c.product.areas.map((area) => (
                <div key={area.area.pt} className="grid gap-1 p-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="text-sm font-medium text-fg">{area.area[locale]}</dt>
                  <dd className="text-sm leading-relaxed text-mu">{area.built[locale]}</dd>
                </div>
              ))}
            </dl>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-16 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
              <SectionEyebrow index="06" as="h2">{c.migration.title[locale]}</SectionEyebrow>
              <p className="text-sm leading-relaxed text-mu">{c.migration.text[locale]}</p>
            </div>
            <div className="rounded-2xl border border-line bg-card p-5 sm:p-6">
              <SectionEyebrow index="07" as="h2">{c.howIWork.title[locale]}</SectionEyebrow>
              <ul className="space-y-3">
                {c.howIWork.bullets.map((b) => (
                  <li key={b.text.pt} className="text-sm leading-relaxed text-mu">
                    <span className="font-medium text-fg">{b.title[locale]}. </span>
                    {b.text[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-16">
            <SectionEyebrow index="08" as="h2">{l.screenshots[locale]}</SectionEyebrow>
            <ImageGallery
              images={[
                { src: "/vox/dashboard-vox.jpeg", alt: "Vox Pet Digital — dashboard" },
                { src: "/vox/agenda-vox.png.jpeg", alt: "Vox Pet Digital — agenda" },
                { src: "/vox/vendas-vox.png.jpeg", alt: "Vox Pet Digital — PDV" },
                { src: "/vox/whatsapp-vox.png.jpeg", alt: "Vox Pet Digital — WhatsApp" },
              ]}
            />
          </section>
        </FadeIn>

        <FadeIn>
          <section className="mb-14">
            <SectionEyebrow index="09" as="h2">{l.stack[locale]}</SectionEyebrow>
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
            <a
              href="https://voxpetdigital.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition hover:bg-card"
            >
              {l.visit[locale]}
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <Link href={localePath(locale, "/posts/case-study-vox-pet")} className="mt-5 inline-block text-sm text-mu underline-offset-4 transition hover:text-fg hover:underline">
            {l.earlier[locale]}
          </Link>
        </FadeIn>
        <HireCta />
      </div>
    </SlideInPage>
  )
}
