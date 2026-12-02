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
  /** Uma linha para a listagem em /skills. */
  tagline: LocalizedString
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
    tagline: { pt: "Evals para qualquer app com LLM: cenários, checagens, juiz e custo por resposta", en: "Evals for any LLM app: scenarios, checks, a judge and cost per response", es: "Evals para cualquier app con LLM: escenarios, chequeos, juez y costo por respuesta", jp: "あらゆるLLMアプリの評価：シナリオ、チェック、ジャッジ、1回答あたりのコスト", fr: "Des evals pour toute app LLM : scénarios, contrôles, juge et coût par réponse" },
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
  {
    slug: "ai-unit-economics",
    name: "ai-unit-economics",
    repo: "https://github.com/ViniAguiar1/ai-unit-economics",
    zip: "https://github.com/ViniAguiar1/ai-unit-economics/releases/latest/download/ai-unit-economics.zip",
    tagline: { pt: "Quanto cada feature de IA custa por cliente, e se o preço do plano cobre", en: "What each AI feature costs per customer, and whether the plan price covers it", es: "Cuánto cuesta cada feature de IA por cliente, y si el precio del plan lo cubre", jp: "AI機能ごとの顧客あたりコストと、プラン料金で賄えているか", fr: "Ce que coûte chaque fonctionnalité IA par client, et si le prix du plan le couvre" },
    summary: {
      pt: "Descobre quanto cada feature de IA custa por cliente e se o preço cobre. Acha toda chamada paga no código (texto, imagem, áudio, embeddings, HTTP direto), mede o uso real só com leitura, precifica com tabela datada e compara com o preço do plano de cada cliente. No fim, ordena o que cortar, e cada corte passa por um eval antes.",
      en: "Finds what each AI feature costs per customer and whether the price covers it. It locates every paid call in the code (text, images, audio, embeddings, raw HTTP), measures real usage read-only, prices it with a dated table and compares it with each customer's plan price. Then it ranks what to cut, each cut gated by an eval.",
      es: "Descubre cuánto cuesta cada feature de IA por cliente y si el precio lo cubre. Encuentra cada llamada paga en el código (texto, imagen, audio, embeddings, HTTP directo), mide el uso real solo con lectura, lo precifica con una tabla fechada y lo compara con el precio del plan de cada cliente. Al final, ordena qué recortar, y cada recorte pasa por un eval antes.",
      jp: "AI機能ごとの顧客あたりコストと、料金でそれを賄えているかを明らかにする。コード内の有料呼び出し（テキスト、画像、音声、埋め込み、直接HTTP）をすべて洗い出し、実際の使用量を読み取り専用で測り、日付つきの価格表で金額にし、各顧客のプラン料金と比べる。最後に削減策を優先順位づけし、どれも事前に評価を通す。",
      fr: "Découvre ce que coûte chaque fonctionnalité IA par client et si le prix le couvre. Elle repère chaque appel payant dans le code (texte, image, audio, embeddings, HTTP direct), mesure l'usage réel en lecture seule, le chiffre avec une grille datée et le compare au prix du plan de chaque client. Puis elle classe quoi réduire, chaque réduction validée par une eval.",
    },
    does: [
      { pt: "Inventário de toda chamada de IA, com arquivo e linha: se registra uso, se tem preço, quem paga", en: "Inventory of every AI call with file and line: usage captured, priced, who pays", es: "Inventario de cada llamada de IA, con archivo y línea: si registra uso, si tiene precio, quién paga", jp: "すべてのAI呼び出しをファイルと行つきで棚卸し：使用量の記録、価格の有無、誰が払うか", fr: "Inventaire de chaque appel IA, avec fichier et ligne : usage enregistré, prix connu, qui paie" },
      { pt: "Uso real medido só com leitura no banco, com clientes anonimizados", en: "Real usage measured with read-only queries, customers anonymized", es: "Uso real medido solo con lectura en la base, con clientes anonimizados", jp: "実際の使用量を読み取り専用クエリで測定し、顧客は匿名化", fr: "Usage réel mesuré en lecture seule, clients anonymisés" },
      { pt: "Custo de IA ÷ preço do plano por cliente, trial à parte, ritmo do mês e franquias conferidas", en: "AI cost ÷ plan price per customer, trials apart, monthly run-rate and quotas checked", es: "Costo de IA ÷ precio del plan por cliente, trials aparte, ritmo del mes y franquicias revisadas", jp: "顧客ごとのAIコスト÷プラン料金、トライアルは別集計、月の消費ペースと上限も確認", fr: "Coût IA ÷ prix du plan par client, essais à part, rythme du mois et quotas vérifiés" },
      { pt: "Teste que quebra o CI quando uma chamada nova não diz quem paga", en: "A test that fails CI when a new call doesn't say who pays", es: "Test que rompe el CI cuando una llamada nueva no dice quién paga", jp: "新しい呼び出しが支払者を示さないとCIを失敗させるテスト", fr: "Un test qui fait échouer la CI quand un nouvel appel ne dit pas qui paie" },
    ],
    proof: [
      { value: "3", label: { pt: "custos de IA que não eram contados", en: "AI costs nobody was counting", es: "costos de IA que no se contaban", jp: "計上されていなかったAIコスト", fr: "coûts IA que personne ne comptait" } },
      { value: "16k → 69", label: { pt: "tokens de entrada por resposta → tokens de saída", en: "input tokens per reply → output tokens", es: "tokens de entrada por respuesta → tokens de salida", jp: "1回答あたりの入力トークン → 出力トークン", fr: "tokens d'entrée par réponse → tokens de sortie" } },
      { value: "~45%", label: { pt: "do preço do plano no maior cliente", en: "of the plan price for the top customer", es: "del precio del plan en el mayor cliente", jp: "最大顧客のプラン料金に占める割合", fr: "du prix du plan pour le plus gros client" } },
    ],
    proofNote: {
      pt: "Auditoria real na Vox Pet Digital, onde sou CTO: código e banco de produção só com leitura, 30 dias até 2 de dezembro de 2026, clientes anonimizados. Custos estimados a preço de lista; o maior cliente a R$ 5,40 por dólar (câmbio assumido).",
      en: "Real audit at Vox Pet Digital, where I'm CTO: code and production database read-only, 30 days to December 2, 2026, customers anonymized. Costs estimated at list prices; top customer at R$ 5.40 per dollar (assumed rate).",
      es: "Auditoría real en Vox Pet Digital, donde soy CTO: código y base de producción solo con lectura, 30 días hasta el 2 de diciembre de 2026, clientes anonimizados. Costos estimados a precio de lista; el mayor cliente a R$ 5,40 por dólar (cambio asumido).",
      jp: "私がCTOを務めるVox Pet Digitalでの実際の監査：コードと本番DBは読み取り専用、2026年12月2日までの30日間、顧客は匿名化。コストは定価での推定値。最大顧客は1ドル=5.40レアル（想定レート）で換算。",
      fr: "Audit réel chez Vox Pet Digital, dont je suis CTO : code et base de production en lecture seule, 30 jours jusqu'au 2 décembre 2026, clients anonymisés. Coûts estimés au prix catalogue ; le plus gros client à 5,40 R$ par dollar (taux supposé).",
    },
    related: { href: "/projetos/vox-pet-digital", label: { pt: "O case da Vox", en: "The Vox case", es: "El caso de Vox", jp: "Voxの事例", fr: "Le cas Vox" } },
    stack: ["Agent Skills", "Claude", "TypeScript", "Python", "Postgres"],
  },
]

export function getSkill(slug: string): Skill | undefined {
  return skills.find((s) => s.slug === slug)
}
