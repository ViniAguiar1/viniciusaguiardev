import type { LocalizedString } from "@/data/projects"

/** Marketplace de plugins do Claude Code que lista todas as skills
 *  (github.com/ViniAguiar1/skills). Adicionado uma vez, mostra as próximas. */
export const SKILLS_MARKETPLACE = { repo: "ViniAguiar1/skills", name: "viniaguiar-skills" }

/** Agent Skills open source do Vinicius, listadas em /skills. Cada uma é um
 *  repositório público; os números são de uma rodada datada, nunca estimados. */
export type Skill = {
  slug: string
  name: string
  repo: string
  /** Zip para upload no claude.ai / Desktop, anexado a cada release. */
  zip: string
  summary: LocalizedString
  /** O que a skill faz o agente fazer, em passos curtos. */
  does: LocalizedString[]
  /** Prova: resultado medido, com data. */
  proof: { value: string; label: LocalizedString }[]
  proofNote: LocalizedString
  /** Caminhos do site (sem locale). */
  post?: string
  related?: { href: string; label: LocalizedString }
  stack: string[]
}

export const skills: Skill[] = [
  {
    slug: "agent-evals",
    name: "agent-evals",
    repo: "https://github.com/ViniAguiar1/agent-evals",
    zip: "https://github.com/ViniAguiar1/agent-evals/releases/latest/download/agent-evals.zip",
    summary: {
      pt: "Monta evals para qualquer app com LLM (chat, agente com ferramentas, RAG, classificador, extração, geração) ligados ao código real do app. Checagens determinísticas primeiro, juiz LLM calibrado só onde precisa de leitura, e todo relatório traz aprovação, latência e custo por resposta.",
      en: "Builds evals for any LLM app (chat, tool-using agent, RAG, classifier, extraction, generation) wired to the app's real code path. Deterministic checks first, a calibrated LLM judge only where reading is needed, and every report states pass rate, latency and cost per response.",
      es: "Arma evals para cualquier app con LLM (chat, agente con herramientas, RAG, clasificador, extracción, generación) conectados al código real de la app. Chequeos deterministas primero, juez LLM calibrado solo donde hace falta leer, y cada reporte trae aprobación, latencia y costo por respuesta.",
      jp: "あらゆるLLMアプリ（チャット、ツールを使うエージェント、RAG、分類器、抽出、生成）の評価を、アプリの実際のコードにつないで組み立てる。まず決定的チェック、読解が必要な部分だけ較正済みのLLMジャッジ。どのレポートにも合格率、レイテンシ、1回答あたりのコストが載る。",
      fr: "Construit des evals pour toute app LLM (chat, agent avec outils, RAG, classifieur, extraction, génération) branchées sur le vrai code de l'app. Contrôles déterministes d'abord, juge LLM calibré seulement là où il faut lire, et chaque rapport donne taux de réussite, latence et coût par réponse.",
    },
    does: [
      { pt: "Lê o código antes de perguntar: modelo, prompt, ferramentas, retrieval, efeitos colaterais", en: "Reads the code before asking: model, prompt, tools, retrieval, side effects", es: "Lee el código antes de preguntar: modelo, prompt, herramientas, retrieval, efectos colaterales", jp: "質問する前にコードを読む：モデル、プロンプト、ツール、検索、副作用", fr: "Lit le code avant de poser des questions : modèle, prompt, outils, retrieval, effets de bord" },
      { pt: "Cenários a partir de falhas reais, depois tráfego real, depois as bordas", en: "Scenarios from real failures, then real traffic, then the edges", es: "Escenarios a partir de fallas reales, luego tráfico real, luego los bordes", jp: "シナリオは実際の失敗から、次に実トラフィック、最後に境界ケース", fr: "Scénarios issus de vrais échecs, puis du trafic réel, puis des cas limites" },
      { pt: "Separa cada falha em app, checagem, juiz ou cenário, e avisa quando corrige o avaliador", en: "Triages each failure into app, check, judge or scenario, and discloses grader fixes", es: "Clasifica cada falla en app, chequeo, juez o escenario, y avisa cuando corrige el evaluador", jp: "各失敗をアプリ・チェック・ジャッジ・シナリオに振り分け、評価器の修正は必ず明示する", fr: "Range chaque échec en app, contrôle, juge ou scénario, et signale toute correction d'évaluateur" },
      { pt: "Runner em TypeScript ou Python: várias execuções, comparação entre rodadas e modo sem juiz para o CI", en: "TypeScript or Python runner: repeated runs, run-to-run comparison and a judge-free mode for CI", es: "Runner en TypeScript o Python: varias ejecuciones, comparación entre rondas y modo sin juez para el CI", jp: "TypeScriptまたはPythonのランナー：複数回実行、実行間の比較、CI向けのジャッジなしモード", fr: "Runner TypeScript ou Python : passages répétés, comparaison entre passages et mode sans juge pour la CI" },
    ],
    proof: [
      { value: "100%", label: { pt: "com o prompt de produção", en: "with the production prompt", es: "con el prompt de producción", jp: "本番プロンプト", fr: "avec le prompt de production" } },
      { value: "69%", label: { pt: "no controle negativo, sem as regras", en: "negative control, without the rules", es: "en el control negativo, sin las reglas", jp: "ネガティブコントロール（ルールなし）", fr: "contrôle négatif, sans les règles" } },
      { value: "US$ 0.05", label: { pt: "por rodada completa, com juiz", en: "per full run, with judge", es: "por ronda completa, con juez", jp: "ジャッジ込みの1回の全実行", fr: "par passage complet, juge inclus" } },
    ],
    proofNote: {
      pt: "Exemplo do repositório: triagem de mensagens de WhatsApp de uma clínica fictícia com Claude Haiku 5.5, 13 cenários × 2 execuções, juiz Claude Sonnet 5.5. Rodada de 2 de dezembro de 2026.",
      en: "Repository example: WhatsApp message triage for a fictional clinic with Claude Haiku 5.5, 13 scenarios × 2 runs, judge Claude Sonnet 5.5. Run of December 2, 2026.",
      es: "Ejemplo del repositorio: triaje de mensajes de WhatsApp de una clínica ficticia con Claude Haiku 5.5, 13 escenarios × 2 ejecuciones, juez Claude Sonnet 5.5. Ronda del 2 de diciembre de 2026.",
      jp: "リポジトリの例：架空のクリニックのWhatsAppメッセージのトリアージ（Claude Haiku 5.5）、13シナリオ × 2回実行、ジャッジはClaude Sonnet 5.5。2026年12月2日の実行。",
      fr: "Exemple du dépôt : tri de messages WhatsApp d'une clinique fictive avec Claude Haiku 5.5, 13 scénarios × 2 passages, juge Claude Sonnet 5.5. Passage du 2 décembre 2026.",
    },
    post: "/posts/evals-for-any-llm-app",
    related: { href: "/agente/evals", label: { pt: "Os evals do agente deste site", en: "This site's agent evals", es: "Los evals del agente de este sitio", jp: "このサイトのエージェントの評価", fr: "Les evals de l'agent de ce site" } },
    stack: ["Agent Skills", "Claude", "TypeScript", "Python", "LLM-as-judge"],
  },
]
