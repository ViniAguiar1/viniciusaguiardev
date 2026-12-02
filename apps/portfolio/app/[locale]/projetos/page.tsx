import { getDictionary, getLocale, t } from "@repo/i18n/server"
import { buildAlternates } from "@repo/i18n"
import { projects } from "@/data/projects"
import { ProjectsGrid } from "@/components/projects-grid"
import { FeaturedCases } from "@/components/featured-cases"
import { FadeIn } from "@/components/fade-in"
import { SectionEyebrow } from "@repo/ui/components/section-eyebrow"

export async function generateMetadata() {
  const locale = await getLocale()
  return {
    title: t(locale, { pt: "Projetos", en: "Projects", es: "Proyectos", jp: "プロジェクト", fr: "Projets" }),
    description: t(locale, { pt: "Empresas e produtos onde atuei — SaaS, marketplaces, ERPs e plataformas digitais.", en: "Companies and products I've worked on — SaaS, marketplaces, ERPs and digital platforms.", es: "Empresas y productos donde trabajé — SaaS, marketplaces, ERPs y plataformas digitales.", jp: "携わった企業とプロダクト — SaaS、マーケットプレイス、ERP、デジタルプラットフォーム。", fr: "Entreprises et produits sur lesquels j'ai travaillé — SaaS, marketplaces, ERP et plateformes digitales." }),
    alternates: buildAlternates("/projetos", locale),
  }
}

export default async function ProjectsPage() {
  const locale = await getLocale()
  const dict = getDictionary(locale)

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <FadeIn>
        <header className="mb-10">
          <SectionEyebrow index="01">
            {t(locale, { pt: "Projetos", en: "Projects", es: "Proyectos", jp: "プロジェクト", fr: "Projets" })}
          </SectionEyebrow>
          <h1 className="font-serif font-normal leading-[1.02] tracking-[-0.01em] text-fg [font-size:clamp(2.25rem,4.4vw,3.5rem)]">
            {dict.projects.title}
          </h1>
          <p className="text-mu mt-3 max-w-2xl leading-relaxed">
            {dict.projects.subtitle}
          </p>
        </header>
      </FadeIn>

      <FadeIn delay={60}>
        <section className="mb-14">
          <h2 className="mb-4 text-sm font-medium text-fg">
            {t(locale, { pt: "Em destaque", en: "Featured", es: "Destacados", jp: "注目", fr: "À la une" })}
          </h2>
          <FeaturedCases locale={locale} cta={t(locale, { pt: "Ver case", en: "View case", es: "Ver caso", jp: "ケースを見る", fr: "Voir le projet" })} />
        </section>
      </FadeIn>

      {/* Projects grid + modal */}
      <FadeIn delay={100}>
        <section>
          <h2 className="mb-4 text-sm font-medium text-fg">
            {t(locale, { pt: "Todos os projetos", en: "All projects", es: "Todos los proyectos", jp: "すべてのプロジェクト", fr: "Tous les projets" })}
          </h2>
          <ProjectsGrid projects={projects} locale={locale} />
        </section>
      </FadeIn>

    </div>
  )
}
