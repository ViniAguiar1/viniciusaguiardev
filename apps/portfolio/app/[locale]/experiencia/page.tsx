import Link from "next/link"
import { cn, MONO_CHIP } from "@repo/ui/utils"
import { getLocale, t } from "@repo/i18n/server"
import { buildAlternates, localePath } from "@repo/i18n"
import { ExperienceItem } from "@/components/experience-item"
import { experiences, yearsOfExperience } from "@/data/experiences"
import { FadeIn } from "@/components/fade-in"
import { SectionEyebrow } from "@repo/ui/components/section-eyebrow"

// Trajetória: o que o recrutador confere (onde, quando, com que stack, que
// formação). Saiu do /sobre em 2026-12-13, que ficou com quem ele é, o que
// leva para um time e as recomendações.

export async function generateMetadata() {
  const locale = await getLocale()
  return {
    title: t(locale, { pt: "Experiência", en: "Experience", es: "Experiencia", jp: "経歴", fr: "Expérience" }),
    description: t(locale, { pt: "Experiência profissional, tech stack e formação de Vinicius Aguiar, engenheiro de software focado em IA aplicada.", en: "Professional experience, tech stack and education of Vinicius Aguiar, software engineer focused on applied AI.", es: "Experiencia profesional, tech stack y formación de Vinicius Aguiar, ingeniero de software enfocado en IA aplicada.", jp: "応用AIに注力するソフトウェアエンジニア、Vinicius Aguiarの職歴、技術スタック、学歴。", fr: "Expérience professionnelle, tech stack et formation de Vinicius Aguiar, ingénieur logiciel spécialisé en IA appliquée." }),
    alternates: buildAlternates("/experiencia", locale),
  }
}

export default async function ExperienciaPage() {
  const locale = await getLocale()
  const years = yearsOfExperience()

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
      <header className="mb-8">
        <SectionEyebrow index="01">
          {t(locale, { pt: "Experiência", en: "Experience", es: "Experiencia", jp: "経歴", fr: "Expérience" })}
        </SectionEyebrow>
        <h1 className="font-serif font-normal leading-[1.02] tracking-[-0.01em] text-fg [font-size:clamp(2.25rem,4.4vw,3.5rem)]">
          {t(locale, { pt: "Trajetória", en: "Track record", es: "Trayectoria", jp: "キャリア", fr: "Parcours" })}
        </h1>
        <p className="text-mu mt-2">
          {t(locale, { pt: `${years}+ anos de experiência: onde trabalhei, com que stack e onde estudei.`, en: `${years}+ years of experience: where I worked, with which stack, and where I studied.`, es: `${years}+ años de experiencia: dónde trabajé, con qué stack y dónde estudié.`, jp: `経験${years}年以上。これまでの職歴、技術スタック、学歴。`, fr: `${years}+ ans d'expérience : où j'ai travaillé, avec quelle stack, et où j'ai étudié.` })}
        </p>
      </header>

      <FadeIn>
        <section>
          <SectionEyebrow index="02">
            {t(locale, { pt: "Onde trabalhei", en: "Where I worked", es: "Dónde trabajé", jp: "職歴", fr: "Où j'ai travaillé" })}
          </SectionEyebrow>

        <ol className="mt-6 relative border-l border-line pl-6 space-y-10">
          {experiences.map((experience) => (
            <li key={`${experience.company}-${experience.period.pt}`} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[29px] top-1 h-2.5 w-2.5 rounded-full",
                  experience.current ? "bg-fg" : "bg-line"
                )}
              />
              <ExperienceItem experience={experience} locale={locale} />
            </li>
          ))}
        </ol>
        </section>
      </FadeIn>

      <div className="my-10 h-px bg-line" />

      <FadeIn>
        <section>
          <SectionEyebrow index="03">
            {t(locale, { pt: "Tech Stack", en: "Tech Stack", es: "Tech Stack", jp: "技術スタック", fr: "Tech Stack" })}
          </SectionEyebrow>

        
        {/* Em duas camadas: a vaga é de IA aplicada, então o principal vem
            primeiro e o resto não dilui o posicionamento. Nada foi removido. */}
        <h3 className="mt-4 mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-mu">
          {t(locale, { pt: "Principal", en: "Core", es: "Principal", jp: "主要", fr: "Principal" })}
        </h3>
        <div className="flex flex-wrap gap-2">
          {[
            "TypeScript", "Node.js", "NestJS", "React", "Next.js",
            "PostgreSQL", "Supabase", "Prisma", "Anthropic Claude", "OpenAI",
            "RAG / pgvector", "Evals (LLM-as-judge)", "Stripe / Pix", "AWS", "Docker",
            "CI/CD (GitHub Actions)",
          ].map((tag) => (
            <span key={tag} className={cn(MONO_CHIP, "border-field text-fg")}>
              {tag}
            </span>
          ))}
        </div>
        <h3 className="mt-6 mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-mu">
          {t(locale, { pt: "Também já usei", en: "Also used", es: "También he usado", jp: "その他の経験", fr: "Également utilisé" })}
        </h3>
        <div className="flex flex-wrap gap-2">
          {[
            "React Native", "Flutter", "Swift (iOS)", "Go", "Java",
            "MongoDB", "Firebase", "Kubernetes", "Tailwind", "Design System",
            "Testing", "Accessibility", "Linux/macOS",
          ].map((tag) => (
            <span key={tag} className={MONO_CHIP}>
              {tag}
            </span>
          ))}
        </div>
        </section>
      </FadeIn>

      <div className="my-10 h-px bg-line" />

      <FadeIn>
        <section>
          <SectionEyebrow index="04">
            {t(locale, { pt: "Formação", en: "Education", es: "Formación", jp: "学歴", fr: "Formation" })}
          </SectionEyebrow>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { school: "FC Tech", course: t(locale, { pt: "MBA em Engenharia de Software com IA", en: "MBA in Software Engineering with AI", es: "MBA en Ingeniería de Software con IA", jp: "AIを活用したソフトウェアエンジニアリングMBA", fr: "MBA en génie logiciel avec IA" }), period: t(locale, { pt: "jul 2025 — atual", en: "Jul 2025 — present", es: "jul 2025 — actual", jp: "2025年7月 — 現在", fr: "juil. 2025 — aujourd'hui" }) },
              { school: "Full Cycle 3.0", course: t(locale, { pt: "Engenharia de software: DevOps, SRE, arquitetura e banco de dados", en: "Software engineering: DevOps, SRE, architecture and databases", es: "Ingeniería de software: DevOps, SRE, arquitectura y bases de datos", jp: "ソフトウェアエンジニアリング：DevOps、SRE、アーキテクチャ、データベース", fr: "Génie logiciel : DevOps, SRE, architecture et bases de données" }), period: t(locale, { pt: "dez 2024 — atual", en: "Dec 2024 — present", es: "dic 2024 — actual", jp: "2024年12月 — 現在", fr: "déc. 2024 — aujourd'hui" }) },
              { school: "Uninove", course: t(locale, { pt: "Tecnólogo em Análise e Desenvolvimento de Sistemas", en: "Associate degree in Systems Analysis and Development", es: "Tecnólogo en Análisis y Desarrollo de Sistemas", jp: "システム分析・開発 技術学位", fr: "Diplôme technologique en analyse et développement de systèmes" }), period: "2021 — 2023" },
            ].map((e) => (
              <li key={e.school} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span><span className="font-medium text-fg">{e.school}</span> <span className="text-mu">— {e.course}</span></span>
                <span className="shrink-0 font-mono text-xs text-mu">{e.period}</span>
              </li>
            ))}
          </ul>
        </section>
      </FadeIn>

      <div className="my-10 h-px bg-line" />

      <FadeIn>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Link
            href={localePath(locale, "/projetos")}
            className="group inline-flex items-center gap-3 text-sm text-fg transition-colors hover:text-mu"
          >
            {t(locale, { pt: "Ver todos os projetos", en: "See all projects", es: "Ver todos los proyectos", jp: "すべてのプロジェクトを見る", fr: "Voir tous les projets" })}
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href={localePath(locale, "/sobre")}
            className="group inline-flex items-center gap-3 text-sm text-mu transition-colors hover:text-fg"
          >
            {t(locale, { pt: "Quem eu sou e o que dizem", en: "Who I am and what people say", es: "Quién soy y lo que dicen", jp: "自己紹介と推薦の言葉", fr: "Qui je suis et ce qu'on en dit" })}
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </FadeIn>
    </div>
  )
}
