import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
import { getLocale, t } from "@repo/i18n/server"
import { buildAlternates, localePath } from "@repo/i18n"
import { FadeIn } from "@/components/fade-in"
import { skills } from "@/data/skills"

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
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <FadeIn>
        <header className="mb-12">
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

      <div className="space-y-6">
        {skills.map((s, i) => (
          <FadeIn key={s.slug} delay={60 + i * 40}>
            <article className="rounded-2xl border border-line bg-card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="font-mono text-lg font-semibold tracking-tight text-fg">{s.name}</h2>
                <a href={s.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-mu transition hover:text-fg">
                  GitHub <ArrowUpRight className="size-3.5" />
                </a>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-fg">{s.summary[locale]}</p>

              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {s.does.map((d) => (
                  <li key={d.pt} className="flex gap-2 text-sm leading-snug text-mu">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-fg" />
                    {d[locale]}
                  </li>
                ))}
              </ul>

              <dl className="mt-6 grid grid-cols-3 gap-3">
                {s.proof.map((p) => (
                  <div key={p.label.pt} className="rounded-xl border border-line bg-canvas p-3">
                    <dt className="sr-only">{p.label[locale]}</dt>
                    <dd className="text-xl font-semibold tracking-tight tabular-nums text-fg">{p.value}</dd>
                    <dd className="mt-0.5 text-xs leading-snug text-mu">{p.label[locale]}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-mu">{s.proofNote[locale]}</p>

              <p className="mt-6 mb-2 text-[11px] font-medium uppercase tracking-wider text-mu">
                {t(locale, { pt: "Instalar no Claude Code", en: "Install in Claude Code", es: "Instalar en Claude Code", jp: "Claude Codeにインストール", fr: "Installer dans Claude Code" })}
              </p>
              <pre className="overflow-x-auto rounded-xl border border-line bg-canvas p-3 text-xs text-fg">
                <code>{`git clone ${s.repo} ~/.claude/skills/${s.slug}`}</code>
              </pre>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                {s.post && (
                  <Link href={localePath(locale, s.post)} className="font-medium text-fg underline-offset-4 hover:underline">
                    {t(locale, { pt: "Post: como funciona", en: "Post: how it works", es: "Post: cómo funciona", jp: "記事：仕組み", fr: "Article : comment ça marche" })}
                  </Link>
                )}
                {s.related && (
                  <Link href={localePath(locale, s.related.href)} className="text-mu underline-offset-4 hover:text-fg hover:underline">
                    {s.related.label[locale]}
                  </Link>
                )}
                <span className="ml-auto flex flex-wrap gap-1.5">
                  {s.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-mu">{tech}</span>
                  ))}
                </span>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </div>
  )
}
