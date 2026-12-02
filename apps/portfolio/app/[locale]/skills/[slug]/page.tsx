import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, Check, ChevronLeft, Download } from "lucide-react"
import { getLocale, t } from "@repo/i18n/server"
import { LOCALES, buildAlternates, isLocale, localePath, type Locale } from "@repo/i18n"
import { FadeIn } from "@/components/fade-in"
import { CopyCommand } from "@/components/copy-command"
import { SKILLS_MARKETPLACE, getSkill, skills } from "@/data/skills"

type PageProps = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => skills.map((s) => ({ locale, slug: s.slug })))
}

async function resolve(params: PageProps["params"]) {
  const { slug, locale: raw } = await params
  const locale: Locale = isLocale(raw) ? raw : await getLocale()
  return { locale, skill: getSkill(slug) }
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, skill } = await resolve(params)
  if (!skill) return { title: "Skills" }
  return {
    title: `${skill.name} · Skills`,
    description: skill.tagline[locale],
    alternates: buildAlternates(`/skills/${skill.slug}`, locale),
  }
}

export default async function SkillPage({ params }: PageProps) {
  const { locale, skill: s } = await resolve(params)
  if (!s) return notFound()
  const label = (pt: string, en: string, es: string, jp: string, fr: string) => t(locale, { pt, en, es, jp, fr })
  const eyebrow = "mb-3 text-[11px] font-medium uppercase tracking-wider text-mu"

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <Link href={localePath(locale, "/skills")} className="mb-8 inline-flex items-center gap-1.5 text-sm text-mu transition hover:text-fg">
        <ChevronLeft className="size-4" />
        {label("Todas as skills", "All skills", "Todas las skills", "すべてのスキル", "Toutes les skills")}
      </Link>

      <FadeIn>
        <header className="mb-10">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h1 className="font-mono text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{s.name}</h1>
            <a href={s.repo} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-mu transition hover:text-fg">
              GitHub <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <p className="mt-4 max-w-3xl leading-relaxed text-fg">{s.summary[locale]}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {s.stack.map((tech) => (
              <span key={tech} className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-mu">{tech}</span>
            ))}
          </div>
        </header>
      </FadeIn>

      <FadeIn delay={60}>
        <section className="mb-12">
          <h2 className={eyebrow}>{label("Instalar", "Install", "Instalar", "インストール", "Installer")}</h2>
          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl border border-line bg-card p-5">
              <p className="mb-2 text-sm font-medium text-fg">Claude Code</p>
              <CopyCommand
                command={`/plugin marketplace add ${SKILLS_MARKETPLACE.repo}\n/plugin install ${s.slug}@${SKILLS_MARKETPLACE.name}`}
                copyLabel={label("Copiar", "Copy", "Copiar", "コピー", "Copier")}
                copiedLabel={label("Copiado", "Copied", "Copiado", "コピーしました", "Copié")}
              />
              <p className="mt-2 text-xs leading-relaxed text-mu">
                {label(
                  "Dentro de uma conversa. O marketplace é adicionado uma vez e as próximas skills aparecem em /plugin. Para atualizar: /plugin marketplace update.",
                  "Inside a session. Add the marketplace once and new skills show up in /plugin. To update: /plugin marketplace update.",
                  "Dentro de una conversación. El marketplace se agrega una vez y las próximas skills aparecen en /plugin. Para actualizar: /plugin marketplace update.",
                  "セッション内で実行。マーケットプレイスは一度追加すれば、新しいスキルが/pluginに表示される。更新は /plugin marketplace update。",
                  "Dans une session. Le marketplace s'ajoute une fois et les nouvelles skills apparaissent dans /plugin. Pour mettre à jour : /plugin marketplace update.",
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-card p-5">
              <p className="mb-2 text-sm font-medium text-fg">claude.ai · Claude Desktop</p>
              <a href={s.zip} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-fg transition hover:bg-canvas">
                <Download className="size-3.5" />
                {`${s.slug}.zip`}
              </a>
              <p className="mt-2 text-xs leading-relaxed text-mu">
                {label(
                  `Envie o zip nas configurações de skills, ou adicione o marketplace ${SKILLS_MARKETPLACE.repo} em Customize › Plugins.`,
                  `Upload the zip in your skills settings, or add the marketplace ${SKILLS_MARKETPLACE.repo} under Customize › Plugins.`,
                  `Sube el zip en la configuración de skills, o agrega el marketplace ${SKILLS_MARKETPLACE.repo} en Customize › Plugins.`,
                  `スキル設定でzipをアップロードするか、Customize › Plugins でマーケットプレイス ${SKILLS_MARKETPLACE.repo} を追加する。`,
                  `Importez le zip dans les réglages des skills, ou ajoutez le marketplace ${SKILLS_MARKETPLACE.repo} dans Customize › Plugins.`,
                )}
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={90}>
        <section className="mb-12">
          <h2 className={eyebrow}>{label("O que ela faz", "What it does", "Qué hace", "できること", "Ce qu'elle fait")}</h2>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
            {s.does.map((d) => (
              <li key={d.pt} className="flex gap-3 p-4 text-sm leading-relaxed text-fg">
                <Check className="mt-0.5 size-4 shrink-0 text-mu" />
                {d[locale]}
              </li>
            ))}
          </ul>
        </section>
      </FadeIn>

      <FadeIn delay={120}>
        <section className="mb-12">
          <h2 className={eyebrow}>{label("Prova", "Proof", "Prueba", "実証", "Preuve")}</h2>
          <dl className="grid gap-3 sm:grid-cols-3">
            {s.proof.map((p) => (
              <div key={p.label.pt} className="rounded-2xl border border-line bg-card p-4">
                <dt className="sr-only">{p.label[locale]}</dt>
                <dd className="text-2xl font-semibold tracking-tight tabular-nums text-fg">{p.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-mu">{p.label[locale]}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-mu">{s.proofNote[locale]}</p>
        </section>
      </FadeIn>

      {(s.post || s.related) && (
        <FadeIn delay={150}>
          <section className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {s.post && (
              <Link href={localePath(locale, s.post)} className="font-medium text-fg underline-offset-4 hover:underline">
                {label("Post: como funciona", "Post: how it works", "Post: cómo funciona", "記事：仕組み", "Article : comment ça marche")}
              </Link>
            )}
            {s.related && (
              <Link href={localePath(locale, s.related.href)} className="text-mu underline-offset-4 hover:text-fg hover:underline">
                {s.related.label[locale]}
              </Link>
            )}
          </section>
        </FadeIn>
      )}
    </div>
  )
}
