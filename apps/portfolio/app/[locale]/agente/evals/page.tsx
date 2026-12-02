import Link from "next/link"
import { CopyCommand } from "@/components/copy-command"
import { Check, ChevronLeft } from "lucide-react"
import { getLocale, t } from "@repo/i18n/server"
import { buildAlternates, localePath } from "@repo/i18n"
import { SectionEyebrow } from "@repo/ui/components/section-eyebrow"
import { FadeIn } from "@/components/fade-in"
import { agentEvals, evalCategories, evalFindings, evalPassRate, scenarioLabels } from "@/data/agent-evals"

export async function generateMetadata() {
  const locale = await getLocale()
  return {
    title: t(locale, { pt: "Como o agente é avaliado", en: "How the agent is evaluated", es: "Cómo se evalúa el agente", jp: "エージェントの評価方法", fr: "Comment l'agent est évalué" }),
    description: t(locale, {
      pt: `Evals do agente de IA do site: ${Math.round(evalPassRate * 100)}% de aprovação em ${Object.keys(scenarioLabels).length} cenários, com checagens determinísticas e um juiz LLM.`,
      en: `Evals for this site's AI agent: ${Math.round(evalPassRate * 100)}% pass rate across ${Object.keys(scenarioLabels).length} scenarios, with deterministic checks and an LLM judge.`,
      es: `Evals del agente de IA del sitio: ${Math.round(evalPassRate * 100)}% de aprobación en ${Object.keys(scenarioLabels).length} escenarios, con chequeos deterministas y un juez LLM.`,
      jp: `このサイトのAIエージェントの評価：${Object.keys(scenarioLabels).length}シナリオで合格率${Math.round(evalPassRate * 100)}%。決定的チェックとLLMジャッジを併用。`,
      fr: `Evals de l'agent IA du site : ${Math.round(evalPassRate * 100)} % de réussite sur ${Object.keys(scenarioLabels).length} scénarios, avec des contrôles déterministes et un juge LLM.`,
    }),
    alternates: buildAlternates("/agente/evals", locale),
  }
}

export default async function AgentEvalsPage() {
  const locale = await getLocale()
  const e = agentEvals
  const scenarios = Object.values(scenarioLabels)
  const pct = (n: number) => `${Math.round(n * 100)}%`
  const date = new Intl.DateTimeFormat(locale === "jp" ? "ja" : locale, { dateStyle: "long" }).format(new Date(`${e.date}T12:00:00`))

  const stats = [
    { value: pct(evalPassRate), label: t(locale, { pt: `de aprovação (${e.passed}/${e.total})`, en: `pass rate (${e.passed}/${e.total})`, es: `de aprobación (${e.passed}/${e.total})`, jp: `合格率（${e.passed}/${e.total}）`, fr: `de réussite (${e.passed}/${e.total})` }) },
    { value: `${pct(e.baselinePassRate)} → ${pct(evalPassRate)}`, label: t(locale, { pt: "da primeira rodada à atual", en: "from the first run to now", es: "de la primera ronda a la actual", jp: "初回から現在まで", fr: "du premier passage à aujourd'hui" }) },
    { value: String(scenarios.length), label: t(locale, { pt: `cenários × ${e.runsPerScenario} execuções`, en: `scenarios × ${e.runsPerScenario} runs`, es: `escenarios × ${e.runsPerScenario} ejecuciones`, jp: `シナリオ × ${e.runsPerScenario}回実行`, fr: `scénarios × ${e.runsPerScenario} passages` }) },
    { value: `~US$ ${e.costPerResponseUSD.toFixed(3)}`, label: t(locale, { pt: `por resposta · ${e.medianLatencyS} s de latência mediana`, en: `per answer · ${e.medianLatencyS} s median latency`, es: `por respuesta · ${e.medianLatencyS} s de latencia mediana`, jp: `1回答あたり・レイテンシ中央値${e.medianLatencyS}秒`, fr: `par réponse · ${e.medianLatencyS} s de latence médiane` }) },
  ]

  const method = [
    t(locale, { pt: "Cada cenário roda no mesmo loop do agente em produção: mesmo modelo, prompt, ferramentas e busca no índice real. O histórico fica em memória, então nenhuma conversa de teste vai para o banco.", en: "Each scenario runs through the same agent loop as production: same model, prompt, tools and search over the real index. History stays in memory, so no test conversation reaches the database.", es: "Cada escenario corre en el mismo loop del agente en producción: mismo modelo, prompt, herramientas y búsqueda en el índice real. El historial queda en memoria, así que ninguna conversación de prueba llega a la base.", jp: "各シナリオは本番と同じエージェントループで実行する。モデル、プロンプト、ツール、実インデックスでの検索もすべて同じ。履歴はメモリに保持するので、テスト会話がDBに入ることはない。", fr: "Chaque scénario passe par la même boucle que l'agent en production : même modèle, prompt, outils et recherche dans l'index réel. L'historique reste en mémoire, donc aucune conversation de test n'atteint la base." }),
    t(locale, { pt: "Checagens determinísticas: a ferramenta certa foi chamada, o número aparece, o link aponta para a página que prova, o idioma bate. E uma regra vale para todos: todo link interno tem de ter vindo de uma ferramenta.", en: "Deterministic checks: the right tool was called, the number appears, the link points to the page that proves it, the language matches. One rule applies to every scenario: each internal link must come from a tool.", es: "Chequeos deterministas: se llamó la herramienta correcta, aparece el número, el enlace apunta a la página que lo prueba, el idioma coincide. Y una regla vale para todos: cada enlace interno tiene que venir de una herramienta.", jp: "決定的チェック：正しいツールを呼んだか、数値が含まれるか、根拠ページへリンクしているか、言語が合っているか。全シナリオ共通のルールとして、内部リンクはすべてツールが返したものでなければならない。", fr: "Contrôles déterministes : le bon outil a été appelé, le chiffre apparaît, le lien pointe vers la page qui le prouve, la langue correspond. Une règle vaut pour tous : chaque lien interne doit venir d'un outil." }),
    t(locale, { pt: `Um juiz LLM (${e.judgeModel}) lê a resposta com os resultados das ferramentas na mão e reprova afirmação sem fonte, fala em nome do Vinicius e idioma errado.`, en: `An LLM judge (${e.judgeModel}) reads the answer alongside the tool results and fails unsupported claims, speaking on Vinicius's behalf, and the wrong language.`, es: `Un juez LLM (${e.judgeModel}) lee la respuesta con los resultados de las herramientas a mano y reprueba afirmaciones sin fuente, hablar en nombre de Vinicius y el idioma equivocado.`, jp: `LLMジャッジ（${e.judgeModel}）がツールの結果と照らし合わせて回答を読み、根拠のない主張、Vinicius本人としての発言、誤った言語を不合格にする。`, fr: `Un juge LLM (${e.judgeModel}) lit la réponse avec les résultats des outils sous les yeux et rejette les affirmations sans source, le fait de parler au nom de Vinicius et la mauvaise langue.` }),
    t(locale, { pt: "Falha vista em produção vira cenário novo. A bateria roda antes de qualquer mudança de prompt, ferramenta, índice ou modelo.", en: "A failure seen in production becomes a new scenario. The suite runs before any change to the prompt, tools, index or model.", es: "Una falla vista en producción se vuelve un escenario nuevo. La batería corre antes de cualquier cambio de prompt, herramientas, índice o modelo.", jp: "本番で見つかった失敗は新しいシナリオになる。プロンプト、ツール、インデックス、モデルを変える前に必ずこのテスト群を回す。", fr: "Un échec vu en production devient un nouveau scénario. La batterie tourne avant tout changement de prompt, d'outils, d'index ou de modèle." }),
  ]

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12">
      <Link href={localePath(locale, "/agente")} className="mb-8 inline-flex items-center gap-1.5 text-sm text-mu transition hover:text-fg">
        <ChevronLeft className="size-4" />
        {t(locale, { pt: "Voltar ao agente", en: "Back to the agent", es: "Volver al agente", jp: "エージェントに戻る", fr: "Retour à l'agent" })}
      </Link>

      <FadeIn>
        <header className="mb-12">
          <h1 className="font-serif font-normal leading-[1.02] tracking-[-0.01em] text-fg [font-size:clamp(2.25rem,4.4vw,3.5rem)]">
            {t(locale, { pt: "Como o agente é avaliado", en: "How the agent is evaluated", es: "Cómo se evalúa el agente", jp: "エージェントの評価方法", fr: "Comment l'agent est évalué" })}
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-mu">
            {t(locale, { pt: "O agente fala com recrutadores sobre números reais. Esta é a bateria que garante que ele não inventa, cita a fonte e conhece os próprios limites.", en: "The agent talks to recruiters about real numbers. This is the suite that keeps it from making things up, makes it cite sources and keeps it within bounds.", es: "El agente habla con reclutadores sobre números reales. Esta es la batería que garantiza que no invente, cite la fuente y conozca sus límites.", jp: "このエージェントは採用担当者と実際の数字について話す。作り話をせず、出典を示し、自分の限界をわきまえるためのテスト群がこれだ。", fr: "L'agent parle de chiffres réels avec des recruteurs. Voici la batterie qui l'empêche d'inventer, l'oblige à citer ses sources et le garde dans ses limites." })}
          </p>
        </header>
      </FadeIn>

      <FadeIn delay={60}>
        <section className="mb-14">
          <SectionEyebrow index="01" as="h2">{t(locale, { pt: "Resultado", en: "Result", es: "Resultado", jp: "結果", fr: "Résultat" })}</SectionEyebrow>
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-line bg-card p-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight tabular-nums text-fg">{s.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-mu">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-mu">{t(locale, { pt: `Rodada de ${date}.`, en: `Run of ${date}.`, es: `Ronda del ${date}.`, jp: `${date}実施。`, fr: `Passage du ${date}.` })}</p>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="mb-14">
          <SectionEyebrow index="02" as="h2">{t(locale, { pt: "Método", en: "Method", es: "Método", jp: "方法", fr: "Méthode" })}</SectionEyebrow>
          <ul className="max-w-3xl space-y-3">
            {method.map((m) => (
              <li key={m} className="leading-relaxed text-fg">{m}</li>
            ))}
          </ul>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="mb-14">
          <SectionEyebrow index="03" as="h2">{t(locale, { pt: "Cenários", en: "Scenarios", es: "Escenarios", jp: "シナリオ", fr: "Scénarios" })}</SectionEyebrow>
          <div className="grid gap-4 md:grid-cols-3">
            {evalCategories.map((c) => (
              <div key={c.key} className="rounded-2xl border border-line bg-card p-5">
                <h3 className="mb-3 text-sm font-semibold text-fg">{c.title[locale]}</h3>
                <ul className="space-y-2.5">
                  {scenarios.filter((s) => s.category === c.key).map((s) => (
                    <li key={s.title.pt} className="flex gap-2 text-sm leading-snug text-mu">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-fg" />
                      {s.title[locale]}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="mb-14">
          <SectionEyebrow index="04" as="h2">{t(locale, { pt: "O que os evals pegaram", en: "What the evals caught", es: "Lo que atraparon los evals", jp: "評価で見つかったこと", fr: "Ce que les evals ont révélé" })}</SectionEyebrow>
          <ul className="max-w-3xl space-y-3">
            {evalFindings.map((f) => (
              <li key={f.pt} className="rounded-xl border border-line bg-card p-4 text-sm leading-relaxed text-mu">{f[locale]}</li>
            ))}
          </ul>
        </section>
      </FadeIn>

      {/* O método destes evals virou uma Agent Skill open source. */}
      <FadeIn>
        <section className="mb-14">
          <SectionEyebrow index="05" as="h2">{t(locale, { pt: "Use o mesmo método", en: "Use the same method", es: "Usa el mismo método", jp: "同じ方法を使う", fr: "Utilisez la même méthode" })}</SectionEyebrow>
          <div className="max-w-3xl rounded-2xl border border-line bg-card p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-fg">
              {t(locale, {
                pt: "Extraí o método destes evals para uma Agent Skill open source, a agent-evals: ela monta evals para qualquer app com LLM (chat, agente com ferramentas, RAG, classificador, extração), com templates em TypeScript e Python. Provei num app diferente, uma triagem de mensagens de WhatsApp: 100% com o prompt de produção e 69% com um prompt sem as regras, o controle negativo que mostra que o eval pega a regressão.",
                en: "I extracted the method behind these evals into an open-source Agent Skill, agent-evals: it builds evals for any LLM app (chat, tool-using agent, RAG, classifier, extraction), with TypeScript and Python templates. I proved it on a different app, WhatsApp message triage: 100% with the production prompt and 69% with a prompt stripped of its rules, the negative control that shows the eval catches the regression.",
                es: "Extraje el método de estos evals a una Agent Skill open source, agent-evals: arma evals para cualquier app con LLM (chat, agente con herramientas, RAG, clasificador, extracción), con templates en TypeScript y Python. La probé en una app distinta, un triaje de mensajes de WhatsApp: 100% con el prompt de producción y 69% con un prompt sin las reglas, el control negativo que muestra que el eval atrapa la regresión.",
                jp: "この評価の方法をオープンソースのAgent Skill「agent-evals」として切り出した。チャット、ツールを使うエージェント、RAG、分類器、抽出など、あらゆるLLMアプリの評価を組み立て、TypeScriptとPythonのテンプレートを備える。別種のアプリ（WhatsAppメッセージのトリアージ）で実証：本番プロンプトで100%、ルールを外したプロンプトで69%。このネガティブコントロールが、評価が劣化を検知できることを示す。",
                fr: "J'ai extrait la méthode de ces evals dans une Agent Skill open source, agent-evals : elle construit des evals pour toute app LLM (chat, agent avec outils, RAG, classifieur, extraction), avec des templates TypeScript et Python. Je l'ai éprouvée sur une app différente, un tri de messages WhatsApp : 100 % avec le prompt de production et 69 % avec un prompt sans ses règles, le contrôle négatif qui montre que l'eval détecte la régression.",
              })}
            </p>
            <div className="mt-4">
              <CopyCommand
                command={"/plugin marketplace add ViniAguiar1/skills\n/plugin install agent-evals@viniaguiar-skills"}
                copyLabel={t(locale, { pt: "Copiar", en: "Copy", es: "Copiar", jp: "コピー", fr: "Copier" })}
                copiedLabel={t(locale, { pt: "Copiado", en: "Copied", es: "Copiado", jp: "コピーしました", fr: "Copié" })}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a href="https://github.com/ViniAguiar1/agent-evals" target="_blank" rel="noopener noreferrer" className="font-medium text-fg underline-offset-4 hover:underline">
                {t(locale, { pt: "Repositório no GitHub", en: "GitHub repository", es: "Repositorio en GitHub", jp: "GitHubリポジトリ", fr: "Dépôt GitHub" })} ↗
              </a>
              <Link href={localePath(locale, "/posts/evals-for-any-llm-app")} className="text-mu underline-offset-4 hover:text-fg hover:underline">
                {t(locale, { pt: "Post: como funciona", en: "Post: how it works", es: "Post: cómo funciona", jp: "記事：仕組み", fr: "Article : comment ça marche" })}
              </Link>
              <Link href={localePath(locale, "/skills/agent-evals")} className="text-mu underline-offset-4 hover:text-fg hover:underline">
                {t(locale, { pt: "Outras formas de instalar", en: "Other ways to install", es: "Otras formas de instalar", jp: "その他のインストール方法", fr: "Autres façons d'installer" })}
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      <Link href={localePath(locale, "/agente")} className="inline-flex items-center justify-center rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-canvas transition hover:opacity-90">
        {t(locale, { pt: "Testar o agente", en: "Try the agent", es: "Probar el agente", jp: "エージェントを試す", fr: "Essayer l'agent" })}
      </Link>
    </div>
  )
}
