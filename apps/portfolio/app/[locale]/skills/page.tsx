import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { getLocale, t } from "@repo/i18n/server"
import { buildAlternates, localePath } from "@repo/i18n"
import { SectionEyebrow } from "@repo/ui/components/section-eyebrow"
import { FadeIn } from "@/components/fade-in"
import { CopyCommand } from "@/components/copy-command"
import { SKILLS_MARKETPLACE, skills } from "@/data/skills"

export async function generateMetadata() {
  const locale = await getLocale()
  return {
    title: "Skills",
    description: t(locale, {
      pt: "Agent Skills open source do Vinicius Aguiar: o que ele aprendeu construindo com IA, empacotado para o seu agente de código usar.",
      en: "Vinicius Aguiar's open-source Agent Skills: what he learned building with AI, packaged for your coding agent to use.",
      es: "Agent Skills open source de Vinicius Aguiar: lo que aprendió construyendo con IA, empaquetado para que tu agente de código lo use.",
      jp: "Vinicius AguiarのオープンソースAgent Skills。AIで開発して得た知見を、あなたのコーディングエージェントが使える形にまとめたもの。",
      fr: "Les Agent Skills open source de Vinicius Aguiar : ce qu'il a appris en construisant avec l'IA, packagé pour votre agent de code.",
    }),
    alternates: buildAlternates("/skills", locale),
  }
}

export default async function SkillsPage() {
  const locale = await getLocale()

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12">
      <FadeIn>
        <header className="mb-10">
          <SectionEyebrow index="01">Skills</SectionEyebrow>
          <h1 className="font-serif font-normal leading-[1.02] tracking-[-0.01em] text-fg [font-size:clamp(2.25rem,4.4vw,3.5rem)]">Skills</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-mu">
            {t(locale, {
              pt: "Agent Skills open source: o que aprendi construindo com IA em produção, empacotado para o seu agente de código (Claude Code ou qualquer agente que leia Agent Skills) seguir. Cada uma foi testada num app real, com o resultado publicado.",
              en: "Open-source Agent Skills: what I learned building with AI in production, packaged for your coding agent (Claude Code or any agent that reads Agent Skills) to follow. Each one was tested on a real app, with the result published.",
              es: "Agent Skills open source: lo que aprendí construyendo con IA en producción, empaquetado para que tu agente de código (Claude Code o cualquier agente que lea Agent Skills) lo siga. Cada una se probó en una app real, con el resultado publicado.",
              jp: "オープンソースのAgent Skills。本番環境でAIを使って開発してきた知見を、あなたのコーディングエージェント（Claude CodeやAgent Skillsを読むあらゆるエージェント）が従える形にまとめた。どれも実際のアプリで試し、結果を公開している。",
              fr: "Des Agent Skills open source : ce que j'ai appris en construisant avec l'IA en production, packagé pour que votre agent de code (Claude Code ou tout agent qui lit les Agent Skills) le suive. Chacune a été testée sur une vraie app, résultat publié.",
            })}
          </p>
        </header>
      </FadeIn>

      <FadeIn delay={60}>
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
          {skills.map((s) => {
            const lead = s.proof[0]
            return (
              <li key={s.slug}>
                <Link
                  href={localePath(locale, `/skills/${s.slug}`)}
                  className="group grid items-center gap-2 p-4 transition-colors hover:bg-canvas sm:grid-cols-[14rem_1fr_11rem_1rem] sm:gap-6 sm:p-5"
                >
                  <span className="font-mono text-sm font-semibold text-fg">{s.name}</span>
                  <span className="text-sm leading-relaxed text-mu">{s.tagline[locale]}</span>
                  <span className="text-xs leading-snug text-mu sm:text-right">
                    <span className="block text-base font-semibold tabular-nums text-fg">{lead.value}</span>
                    {lead.label[locale]}
                  </span>
                  <ChevronRight className="hidden size-4 text-mu transition group-hover:translate-x-0.5 group-hover:text-fg sm:block" />
                </Link>
              </li>
            )
          })}
        </ul>
      </FadeIn>

      <FadeIn delay={120}>
        <section className="mt-12 max-w-2xl">
          <h2 className="mb-2 text-sm font-medium text-fg">
            {t(locale, { pt: "Instalar todas no Claude Code", en: "Install them all in Claude Code", es: "Instalar todas en Claude Code", jp: "Claude Codeにまとめてインストール", fr: "Tout installer dans Claude Code" })}
          </h2>
          <p className="mb-3 text-sm leading-relaxed text-mu">
            {t(locale, {
              pt: "Adicione o marketplace uma vez e instale cada skill pelo /plugin. As próximas aparecem lá sozinhas.",
              en: "Add the marketplace once and install each skill from /plugin. New ones show up there on their own.",
              es: "Agrega el marketplace una vez e instala cada skill desde /plugin. Las próximas aparecen ahí solas.",
              jp: "マーケットプレイスを一度追加すれば、/pluginから各スキルをインストールできる。新しいスキルも自動で表示される。",
              fr: "Ajoutez le marketplace une fois et installez chaque skill depuis /plugin. Les nouvelles y apparaissent d'elles-mêmes.",
            })}
          </p>
          <CopyCommand
            command={`/plugin marketplace add ${SKILLS_MARKETPLACE.repo}`}
            copyLabel={t(locale, { pt: "Copiar", en: "Copy", es: "Copiar", jp: "コピー", fr: "Copier" })}
            copiedLabel={t(locale, { pt: "Copiado", en: "Copied", es: "Copiado", jp: "コピーしました", fr: "Copié" })}
          />
        </section>
      </FadeIn>
    </div>
  )
}
