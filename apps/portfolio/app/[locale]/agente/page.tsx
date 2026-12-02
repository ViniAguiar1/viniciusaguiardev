import { getDictionary, getLocale, t } from "@repo/i18n/server"
import { buildAlternates, localePath } from "@repo/i18n"
import { evalPassRate, scenarioLabels } from "@/data/agent-evals"
import { AgentChat } from "@/components/agent/agent-chat"

export async function generateMetadata() {
  const locale = await getLocale()
  const dict = getDictionary(locale)
  return {
    title: dict.agent.title,
    description: t(locale, {
      pt: "Converse com um agente de IA que responde sobre os projetos, a experiência e o jeito de trabalhar do Vinicius Aguiar, citando as páginas do site.",
      en: "Chat with an AI agent that answers questions about Vinicius Aguiar's projects, experience and way of working, citing pages on this site.",
      es: "Conversa con un agente de IA que responde sobre los proyectos, la experiencia y la forma de trabajar de Vinicius Aguiar, citando las páginas del sitio.",
      jp: "Vinicius Aguiar のプロジェクト、経歴、仕事の進め方について、サイトのページを引用しながら答える AI エージェントと会話できます。",
      fr: "Discutez avec un agent IA qui répond sur les projets, le parcours et la façon de travailler de Vinicius Aguiar, en citant les pages du site.",
    }),
    alternates: buildAlternates("/agente", locale),
  }
}

export default async function AgentPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const locale = await getLocale()
  const { q } = await searchParams
  const initialQuery = typeof q === "string" ? q.trim().slice(0, 2000) : undefined
  const pct = Math.round(evalPassRate * 100)
  const n = Object.keys(scenarioLabels).length
  const evalsLabel = t(locale, { pt: `${pct}% nos evals (${n} cenários)`, en: `${pct}% on evals (${n} scenarios)`, es: `${pct}% en los evals (${n} escenarios)`, jp: `評価合格率${pct}%（${n}シナリオ）`, fr: `${pct} % aux evals (${n} scénarios)` })
  return (
    // Ocupa a altura do painel menos o cabeçalho (h-14) e as margens do inset.
    <div className="flex min-h-[calc(100svh-3.5rem-1rem)] flex-col">
      <AgentChat
        locale={locale}
        labels={getDictionary(locale).agent}
        initialQuery={initialQuery || undefined}
        evalsLink={{ href: localePath(locale, "/agente/evals"), label: evalsLabel }}
      />
    </div>
  )
}
