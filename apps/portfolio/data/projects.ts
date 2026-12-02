import type { Locale } from "@repo/i18n"

export type ProjectCategory =
  | "AI SaaS"
  | "SaaS"
  | "E-commerce"
  | "Health"
  | "Open Source"
  | "Revenue Ops"

/** Translated string with PT as the required fallback. */
export type LocalizedString = Partial<Record<Locale, string>> & { pt: string }

export type Project = {
  slug: string
  name: string
  /** Opcional: nem todo cliente tem asset quadrado disponivel, e um wordmark
   *  largo espremido numa ficha de 44px fica ilegivel. O card degrada sem ele. */
  logo?: string
  tagline: LocalizedString
  description: LocalizedString
  category: ProjectCategory
  url?: string
  detailPage?: string

  // Os quatro campos abaixo são opcionais de propósito: nem todo projeto do
  // portfólio registra papel, período, métrica ou stack, e o card foi desenhado
  // para encolher quando faltam em vez de exibir espaço vazio. Preenchê-los é
  // trabalho editorial do Vinicius — nada aqui é inferido.

  /** Papel dele no projeto, não o que o produto faz. */
  role?: LocalizedString
  /** Período. Invariante entre locales: só anos, sem a palavra "atual". */
  period?: string
  /** O número que prova o resultado: uma transformação que ele executou
   *  (6,7 MB → 19 KB) ou o resultado de negócio do produto que construiu
   *  (GMV, volume transacionado). Sempre um fato publicado, nunca estimado. */
  highlight?: LocalizedString
  /** Nome de tecnologia não se traduz, então é array invariante e fica fora do
   *  guard de cobertura de locale. */
  stack?: string[]
}

export const projects: Project[] = [
  {
    slug: "keep",
    name: "Keep",
    logo: "/images/keep-logo.jpeg",
    tagline: {
      pt: "Detecção de churn cruzando Stripe com o uso real do produto",
      en: "Churn detection crossing Stripe with real product usage",
      es: "Detección de churn cruzando Stripe con el uso real del producto",
      jp: "Stripeと実際のプロダクト利用を突き合わせるチャーン検知",
      fr: "Détection de churn croisant Stripe et l'usage réel du produit",
    },
    description: {
      pt: "Produto da Aguiar Labs que cruza os dados de pagamento do Stripe com o uso real do produto para mostrar quem está prestes a cancelar enquanto ainda dá tempo de ligar. Prioriza os alertas pela receita em risco, não pela severidade da queda de uso, e entrega no Slack em vez de exigir que alguém abra um dashboard. Acompanha três sinais de churn: contas silenciosas, queda de uso e contas que nunca usaram o produto. Integra Stripe, PostHog, Slack, HubSpot e Intercom, com acesso somente leitura via OAuth.",
      en: "An Aguiar Labs product that crosses Stripe payment data with real product usage to show who is about to churn while there is still time to call. It ranks alerts by revenue at stake rather than by how sharply usage dropped, and delivers them in Slack instead of expecting anyone to open a dashboard. It tracks three churn signals: silent accounts, usage drops and accounts that never used the product. Integrates Stripe, PostHog, Slack, HubSpot and Intercom, with read-only OAuth access.",
      es: "Producto de Aguiar Labs que cruza los datos de pago de Stripe con el uso real del producto para mostrar quién está a punto de cancelar mientras todavía da tiempo de llamar. Prioriza las alertas por los ingresos en riesgo, no por la severidad de la caída de uso, y las entrega en Slack en vez de exigir que alguien abra un dashboard. Sigue tres señales de churn: cuentas silenciosas, caída de uso y cuentas que nunca usaron el producto. Integra Stripe, PostHog, Slack, HubSpot e Intercom, con acceso de solo lectura vía OAuth.",
      jp: "Aguiar Labsのプロダクト。Stripeの決済データと実際のプロダクト利用状況を突き合わせ、まだ電話が間に合ううちに解約しそうな顧客を可視化する。アラートは利用減少の大きさではなく失うリスクのある収益で優先順位づけし、ダッシュボードを開かせる代わりにSlackへ届ける。解約の兆候を3つ追跡：無音のアカウント、利用の低下、一度も使われていないアカウント。Stripe、PostHog、Slack、HubSpot、Intercomと連携し、OAuthによる読み取り専用アクセスで動作する。",
      fr: "Produit d'Aguiar Labs qui croise les données de paiement Stripe avec l'usage réel du produit pour montrer qui est sur le point de résilier pendant qu'il est encore temps d'appeler. Il priorise les alertes selon le revenu en jeu plutôt que selon la brutalité de la baisse d'usage, et les livre dans Slack au lieu d'exiger que quelqu'un ouvre un dashboard. Il suit trois signaux de churn : comptes silencieux, baisse d'usage et comptes jamais utilisés. Intègre Stripe, PostHog, Slack, HubSpot et Intercom, avec un accès en lecture seule via OAuth.",
    },
    category: "Revenue Ops",
    role: {
      pt: "Projeto próprio",
      en: "Own product",
      es: "Proyecto propio",
      jp: "自社プロダクト",
      fr: "Produit interne",
    },
    stack: ["Stripe", "PostHog", "Slack", "HubSpot", "Intercom"],
    url: "https://usekeep.dev",
  },
  {
    slug: "chattie",
    name: "Chattie",
    logo: "/images/chattie-logo.png",
    tagline: {
      pt: "AI SDR: IA que prospecta no LinkedIn em nome de 200+ empresas",
      en: "AI SDR: AI that prospects on LinkedIn for 200+ companies",
      es: "AI SDR: IA que prospecta en LinkedIn por 200+ empresas",
      jp: "AI SDR：200社以上に代わってLinkedInで営業するAI",
      fr: "AI SDR : une IA qui prospecte sur LinkedIn pour 200+ entreprises",
    },
    description: {
      pt: "SaaS B2B de prospecção no LinkedIn com IA, com 200+ empresas pagantes e 85 mil mensagens por mês, 91% escritas pela IA. Atuo como Product Engineer de ponta a ponta: custo de IA atribuído por cliente com teste estrutural, revisão humana do que a IA escreve, mitigação de prompt injection, integrações Google Agenda, Cal.com e RD Station, Pix Automático na Stripe e investigação de causa raiz com dados de produção. Antes, reconstruí o inbox com paginação por cursor e virtualização (6,7 MB → 19 KB por requisição).",
      en: "A B2B SaaS for LinkedIn prospecting with AI, with 200+ paying companies and 85k messages a month, 91% written by the AI. I work as an end-to-end Product Engineer: per-customer AI cost attribution enforced by a structural test, human review of what the AI writes, prompt-injection mitigation, Google Calendar, Cal.com and RD Station integrations, Pix Automático on Stripe, and root-cause investigation with production data. Earlier, I rebuilt the inbox with cursor pagination and virtualization (6.7 MB → 19 KB per request).",
      es: "SaaS B2B de prospección en LinkedIn con IA, con 200+ empresas que pagan y 85 mil mensajes por mes, 91% escritos por la IA. Trabajo como Product Engineer de punta a punta: costo de IA atribuido por cliente con test estructural, revisión humana de lo que escribe la IA, mitigación de prompt injection, integraciones con Google Calendar, Cal.com y RD Station, Pix Automático en Stripe e investigación de causa raíz con datos de producción. Antes, reconstruí el inbox con paginación por cursor y virtualización (6,7 MB → 19 KB por solicitud).",
      jp: "AIでLinkedIn営業を行うB2B SaaS。有料企業は200社以上、月8.5万件のメッセージのうち91%をAIが書いている。エンドツーエンドのProduct Engineerとして、構造テストで強制する顧客別AIコストの帰属、AIが書いた文面の人によるレビュー、プロンプトインジェクション対策、Googleカレンダー・Cal.com・RD Station連携、StripeでのPix Automático、本番データによる根本原因調査を担当。以前はカーソルページネーションと仮想化でインボックスを再構築した（リクエストあたり6.7MB → 19KB）。",
      fr: "Un SaaS B2B de prospection LinkedIn avec IA : 200+ entreprises payantes et 85 000 messages par mois, dont 91 % rédigés par l'IA. Je travaille comme Product Engineer de bout en bout : attribution du coût IA par client imposée par un test structurel, relecture humaine de ce que l'IA écrit, mitigation du prompt injection, intégrations Google Agenda, Cal.com et RD Station, Pix Automático sur Stripe et recherche de cause racine sur données de production. Avant cela, j'ai reconstruit l'inbox avec pagination par curseur et virtualisation (6,7 MB → 19 KB par requête).",
    },
    category: "AI SaaS",
    role: {
      pt: "Product Engineer · Applied AI",
      en: "Product Engineer · Applied AI",
      es: "Product Engineer · Applied AI",
      jp: "Product Engineer・Applied AI",
      fr: "Product Engineer · Applied AI",
    },
    period: "2026 —",
    highlight: {
      pt: "85 mil mensagens/mês, 91% escritas pela IA",
      en: "85k messages/month, 91% written by the AI",
      es: "85 mil mensajes/mes, 91% escritos por la IA",
      jp: "月8.5万メッセージ、91%をAIが作成",
      fr: "85 k messages/mois, 91 % rédigés par l'IA",
    },
    stack: ["Next.js", "React", "TypeScript", "Postgres / Supabase", "Drizzle", "Vercel AI SDK", "Claude", "Stripe", "TanStack Virtual"],
    url: "https://trychattie.com",
    detailPage: "/projetos/chattie",
  },
  {
    slug: "hora-util",
    name: "Hora Útil 360",
    tagline: {
      pt: "Gestão de frota que conecta campo e escritório em tempo real",
      en: "Fleet management connecting field and back office in real time",
      es: "Gestión de flota que conecta campo y oficina en tiempo real",
      jp: "現場とバックオフィスをリアルタイムでつなぐ車両管理",
      fr: "Gestion de flotte reliant le terrain et le bureau en temps réel",
    },
    description: {
      pt: "ERP de gestão de frotas reconstruído sem interromper a operação: o core migrou de Firestore para PostgreSQL módulo a módulo, com migrações auditáveis, e seis produtos separados foram consolidados num único deploy multi-tenant. Inclui módulo de RH conforme CLT — escala, ponto com recibo NSR, banco de horas, férias e folha com IRRF progressivo — com auditoria append-only garantida por triggers no banco e expurgo automatizado. O app de operador é nativo em Expo/React Native, com base local criptografada e sincronização offline. Um assistente de IA opera sobre read-models, com ferramentas de escopo restrito, redação de PII e limite de tokens por tenant.",
      en: "Fleet management ERP rebuilt without interrupting operations: the core migrated from Firestore to PostgreSQL module by module with auditable migrations, and six separate products were consolidated into a single multi-tenant deployment. It includes a labour-law-compliant HR module — scheduling, time tracking with NSR receipts, overtime banking, vacation and payroll with progressive tax withholding — with append-only auditing enforced by database triggers and automated data purging. The operator app is native Expo/React Native, with an encrypted local database and an offline sync strategy. An AI assistant runs over read-models, with scope-enforced tools, PII redaction and per-tenant token limits.",
      es: "ERP de gestión de flotas reconstruido sin interrumpir la operación: el core migró de Firestore a PostgreSQL módulo a módulo, con migraciones auditables, y seis productos separados se consolidaron en un único deploy multi-tenant. Incluye módulo de RR.HH. conforme a la legislación laboral — turnos, control de jornada con recibo NSR, banco de horas, vacaciones y nómina con retención progresiva — con auditoría append-only garantizada por triggers en la base y purga automatizada. La app de operador es nativa en Expo/React Native, con base local cifrada y sincronización offline. Un asistente de IA opera sobre read-models, con herramientas de alcance restringido, redacción de PII y límite de tokens por tenant.",
      jp: "稼働を止めずに再構築した車両管理ERP。コアをFirestoreからPostgreSQLへモジュール単位で移行し、監査可能なマイグレーションを用意。分かれていた6つのプロダクトを単一のマルチテナント環境に統合した。労働法に準拠した人事モジュール（シフト、NSR受領書付きの勤怠、時間貯蓄、休暇、累進課税の給与計算）を含み、DBトリガーによる追記専用の監査と自動データ削除を備える。オペレーター向けアプリはExpo/React Nativeのネイティブ実装で、暗号化されたローカルDBとオフライン同期に対応。AIアシスタントはread-model上で動作し、スコープを制限したツール、PIIの秘匿、テナントごとのトークン上限を持つ。",
      fr: "ERP de gestion de flotte reconstruit sans interrompre l'exploitation : le core a migré de Firestore vers PostgreSQL module par module, avec des migrations auditables, et six produits distincts ont été consolidés en un seul déploiement multi-tenant. Il comprend un module RH conforme au droit du travail — planning, pointage avec reçu NSR, compte épargne-temps, congés et paie avec retenue progressive — avec un audit append-only garanti par des triggers en base et une purge automatisée. L'application opérateur est native en Expo/React Native, avec une base locale chiffrée et une synchronisation hors ligne. Un assistant IA opère sur des read-models, avec des outils à portée restreinte, une rédaction des données personnelles et une limite de tokens par tenant.",
    },
    category: "SaaS",
    role: {
      pt: "Senior Software Engineer — pela Aguiar Labs",
      en: "Senior Software Engineer — through Aguiar Labs",
      es: "Senior Software Engineer — por Aguiar Labs",
      jp: "シニアソフトウェアエンジニア — Aguiar Labs を通じて",
      fr: "Senior Software Engineer — via Aguiar Labs",
    },
    highlight: {
      pt: "Firestore → PostgreSQL, sem parar a operação",
      en: "Firestore → PostgreSQL, with zero downtime",
      es: "Firestore → PostgreSQL, sin parar la operación",
      jp: "Firestore → PostgreSQL、稼働を止めずに",
      fr: "Firestore → PostgreSQL, sans interruption",
    },
    stack: ["React", "Next.js", "React Native", "Expo", "NestJS", "PostgreSQL", "Prisma"],
    url: "https://horautil360.com",
  },
  {
    slug: "termai",
    name: "termAI",
    logo: "/images/termai.svg",
    tagline: {
      pt: "Emulador de terminal com IA integrada — Rust + Go",
      en: "GPU-accelerated terminal with built-in AI — Rust + Go",
      es: "Emulador de terminal con IA integrada — Rust + Go",
      jp: "AI統合のターミナルエミュレーター — Rust + Go",
      fr: "Émulateur de terminal avec IA intégrée — Rust + Go",
    },
    description: {
      pt: "Projeto open source de emulador de terminal com renderização via GPU (wgpu) e engine de IA que detecta erros automaticamente e sugere correções via Claude ou OpenAI, com fallback offline por pattern matching. Rust pra core do emulador (PTY, vt100/xterm, split panes, scrollback) e Go pro daemon de IA. Distribuído como .app/.dmg assinado e notarizado para macOS.",
      en: "Open-source terminal emulator with GPU rendering (wgpu) and an AI engine that automatically detects errors and suggests fixes via Claude or OpenAI, with offline pattern-matching fallback. Rust for the emulator core (PTY, vt100/xterm, split panes, scrollback) and Go for the AI daemon. Shipped as a signed and notarized .app/.dmg for macOS.",
      es: "Proyecto open source de emulador de terminal con renderizado por GPU (wgpu) y motor de IA que detecta errores automáticamente y sugiere correcciones vía Claude u OpenAI, con fallback offline por pattern matching. Rust para el core del emulador (PTY, vt100/xterm, split panes, scrollback) y Go para el daemon de IA. Distribuido como .app/.dmg firmado y notarizado para macOS.",
      jp: "GPUレンダリング（wgpu）とAIエンジンを備えたオープンソースのターミナルエミュレーター。ClaudeまたはOpenAIによってエラーを自動検出し修正を提案、APIキーなしでもパターンマッチングによるオフラインフォールバックで動作。Rustでエミュレーターのコア（PTY、vt100/xterm、分割ペイン、スクロールバック）を、GoでAIデーモンを実装。macOS向けに署名済み・公証済みの.app/.dmgとして配布。",
      fr: "Projet open source d'émulateur de terminal avec rendu via GPU (wgpu) et moteur d'IA qui détecte automatiquement les erreurs et suggère des corrections via Claude ou OpenAI, avec un fallback offline par pattern matching. Rust pour le core de l'émulateur (PTY, vt100/xterm, split panes, scrollback) et Go pour le daemon d'IA. Distribué sous forme de .app/.dmg signé et notarisé pour macOS.",
    },
    category: "Open Source",
    stack: ["Rust", "Go", "wgpu", "Claude", "OpenAI"],
    url: "https://github.com/ViniAguiar1/termai",
  },
  {
    slug: "agent-evals",
    name: "agent-evals",
    tagline: {
      pt: "Agent Skill open source que monta evals para qualquer app com LLM",
      en: "Open-source Agent Skill that builds evals for any LLM app",
      es: "Agent Skill open source que arma evals para cualquier app con LLM",
      jp: "あらゆるLLMアプリの評価を組み立てるオープンソースのAgent Skill",
      fr: "Agent Skill open source qui construit des evals pour toute app LLM",
    },
    description: {
      pt: "Skill para agentes de código (Claude Code e qualquer agente que leia Agent Skills) que transforma \"parece funcionar\" em número: lê o código do app, define o que é uma resposta boa, monta cenários a partir de falhas reais, avalia com checagens determinísticas primeiro e um juiz LLM calibrado só onde precisa de leitura, e todo relatório traz aprovação, latência e custo por resposta. Templates em TypeScript e Python. Nasceu dos evals do agente deste site e foi provada num app diferente: uma triagem de mensagens de WhatsApp, com controle negativo (100% com o prompt de produção, 69% sem as regras de resposta).",
      en: "A skill for coding agents (Claude Code and any agent that reads Agent Skills) that turns \"it seems to work\" into a number: it reads the app's code, defines what a good answer is, builds scenarios from real failures, grades with deterministic checks first and a calibrated LLM judge only where reading is needed, and every report states pass rate, latency and cost per response. TypeScript and Python templates. Extracted from the evals of this site's agent and proven on a different app: WhatsApp message triage, with a negative control (100% with the production prompt, 69% without the reply rules).",
      es: "Skill para agentes de código (Claude Code y cualquier agente que lea Agent Skills) que convierte \"parece funcionar\" en un número: lee el código de la app, define qué es una buena respuesta, arma escenarios a partir de fallas reales, evalúa primero con chequeos deterministas y con un juez LLM calibrado solo donde hace falta leer, y cada reporte trae aprobación, latencia y costo por respuesta. Templates en TypeScript y Python. Nació de los evals del agente de este sitio y se probó en una app distinta: un triaje de mensajes de WhatsApp, con control negativo (100% con el prompt de producción, 69% sin las reglas de respuesta).",
      jp: "コーディングエージェント（Claude CodeやAgent Skillsを読むあらゆるエージェント）向けのスキル。「動いているように見える」を数値に変える。アプリのコードを読み、良い回答の条件を定義し、実際の失敗からシナリオを作り、まず決定的チェックで、読解が必要な部分だけ較正済みのLLMジャッジで評価する。どのレポートにも合格率、レイテンシ、1回答あたりのコストが載る。TypeScriptとPythonのテンプレート付き。このサイトのエージェントの評価から抽出し、別種のアプリ（WhatsAppメッセージのトリアージ）でネガティブコントロール付きで実証（本番プロンプトで100%、返信ルールなしで69%）。",
      fr: "Skill pour agents de code (Claude Code et tout agent qui lit les Agent Skills) qui transforme « ça a l'air de marcher » en chiffre : elle lit le code de l'app, définit ce qu'est une bonne réponse, construit des scénarios à partir de vrais échecs, évalue d'abord par des contrôles déterministes et par un juge LLM calibré seulement là où il faut lire, et chaque rapport donne le taux de réussite, la latence et le coût par réponse. Templates TypeScript et Python. Issue des evals de l'agent de ce site et éprouvée sur une app différente : un tri de messages WhatsApp, avec contrôle négatif (100 % avec le prompt de production, 69 % sans les règles de réponse).",
    },
    category: "Open Source",
    role: {
      pt: "Autor",
      en: "Author",
      es: "Autor",
      jp: "作者",
      fr: "Auteur",
    },
    period: "2026",
    highlight: {
      pt: "Controle negativo: 100% → 69% sem as regras",
      en: "Negative control: 100% → 69% without the rules",
      es: "Control negativo: 100% → 69% sin las reglas",
      jp: "ネガティブコントロール：ルールなしで100%→69%",
      fr: "Contrôle négatif : 100 % → 69 % sans les règles",
    },
    stack: ["Agent Skills", "Claude", "TypeScript", "Python", "LLM-as-judge"],
    url: "https://github.com/ViniAguiar1/agent-evals",
  },
  {
    slug: "fastseller",
    name: "FastSeller",
    logo: "/images/fastseller-logo.png",
    tagline: {
      pt: "Plataforma de automação para vendedores em marketplaces",
      en: "Automation platform for marketplace sellers",
      es: "Plataforma de automatización para vendedores en marketplaces",
      jp: "マーケットプレイス販売者向けの自動化プラットフォーム",
      fr: "Plateforme d'automatisation pour vendeurs sur marketplaces",
    },
    description: {
      pt: "Plataforma que centraliza a operação de vendedores em múltiplos marketplaces, automatizando gestão de pedidos, estoque e precificação para escalar vendas online.",
      en: "Platform that centralizes seller operations across multiple marketplaces, automating order management, inventory, and pricing to scale online sales.",
      es: "Plataforma que centraliza la operación de vendedores en múltiples marketplaces, automatizando gestión de pedidos, inventario y precios para escalar ventas online.",
      jp: "複数のマーケットプレイスにわたる販売者の業務を一元化するプラットフォーム。注文管理、在庫、価格設定を自動化してオンライン販売をスケール。",
      fr: "Plateforme qui centralise les opérations des vendeurs sur plusieurs marketplaces, en automatisant la gestion des commandes, des stocks et de la tarification pour faire passer les ventes en ligne à l'échelle.",
    },
    category: "E-commerce",
    // Os 4 primeiros sao os unicos visiveis no card (o resto vira "+N"), entao
    // Go e Kubernetes vem na frente: React/Next/Node aparecem em todo projeto,
    // esses dois so aqui.
    stack: ["Next.js", "Go", "Kubernetes", "NestJS", "React", "Node.js", "AWS", "Firebase", "PostgreSQL", "MongoDB"],
    role: {
      pt: "Senior Software Engineer",
      en: "Senior Software Engineer",
      es: "Senior Software Engineer",
      jp: "シニアソフトウェアエンジニア",
      fr: "Senior Software Engineer",
    },
  },
  {
    slug: "x-drop",
    name: "X-Drop",
    logo: "/images/x-droplogo.png",
    tagline: {
      pt: "Plataforma de gestão para operações de dropshipping",
      en: "Management platform for dropshipping operations",
      es: "Plataforma de gestión para operaciones de dropshipping",
      jp: "ドロップシッピング運用向けの管理プラットフォーム",
      fr: "Plateforme de gestion pour les opérations de dropshipping",
    },
    description: {
      pt: "Sistema que integra catálogo, pedidos, expedição e pagamentos em um único painel, permitindo que vendedores gerenciem operações e finanças com governança por perfis de acesso e relatórios em tempo real.",
      en: "Unified system connecting product catalogs, orders, shipping, and payments to help sellers scale their dropshipping business with role-based access controls and real-time financial reporting.",
      es: "Sistema unificado que conecta catálogos, pedidos, envíos y pagos para ayudar a vendedores a escalar su negocio de dropshipping con controles de acceso por roles y reportes financieros en tiempo real.",
      jp: "カタログ、注文、配送、決済を単一のダッシュボードに統合するシステム。権限プロファイルによるガバナンスとリアルタイム財務レポートで、販売者が業務と財務を管理できます。",
      fr: "Système qui intègre catalogue, commandes, expédition et paiements dans un seul tableau de bord, permettant aux vendeurs de gérer leurs opérations et leurs finances avec une gouvernance par profils d'accès et des rapports en temps réel.",
    },
    category: "SaaS",
    stack: ["Swift", "Next.js", "NestJS", "Firebase", "React", "Node.js", "Resend"],
    role: {
      pt: "Senior Software Engineer",
      en: "Senior Software Engineer",
      es: "Senior Software Engineer",
      jp: "シニアソフトウェアエンジニア",
      fr: "Senior Software Engineer",
    },
    highlight: {
      pt: "+R$ 600 mil em GMV nos 6 primeiros meses",
      en: "R$600k+ in GMV in the first 6 months",
      es: "+R$ 600 mil en GMV en los primeros 6 meses",
      jp: "ローンチ後6か月でGMV 60万レアル超",
      fr: "+600 000 R$ de GMV sur les 6 premiers mois",
    },
    url: "https://xdrop.com.br/",
    detailPage: "/projetos/x-drop",
  },
  {
    slug: "vox-pet-digital",
    name: "Vox Pet Digital",
    logo: "/images/vox-pet-digital.webp",
    tagline: {
      pt: "ERP vertical com agente de IA no WhatsApp para clínicas veterinárias",
      en: "Vertical ERP with a WhatsApp AI agent for veterinary clinics",
      es: "ERP vertical con agente de IA en WhatsApp para clínicas veterinarias",
      jp: "WhatsApp AIエージェントを搭載した動物病院向けバーティカルERP",
      fr: "ERP vertical avec agent IA sur WhatsApp pour cliniques vétérinaires",
    },
    description: {
      pt: "SaaS vertical para clínicas veterinárias e pet shops que construí sozinho como CTO: ERP completo (clínico, agenda, PDV, estoque, financeiro, fiscal) e uma secretária de IA no WhatsApp com 20 ferramentas, evals com 97–100% de aprovação e custo por resposta 50% menor com prompt caching. 18 clínicas pagantes e R$ 372 mil processados em 30 dias.",
      en: "A vertical SaaS for veterinary clinics and pet stores that I built alone as CTO: a full ERP (clinical, scheduling, POS, inventory, finance, tax) and a WhatsApp AI receptionist with 20 tools, evals at a 97–100% pass rate and 50% lower cost per response through prompt caching. 18 paying clinics and R$372k (~US$70k) processed in 30 days.",
      es: "SaaS vertical para clínicas veterinarias y pet shops que construí solo como CTO: ERP completo (clínico, agenda, PDV, inventario, finanzas, fiscal) y una secretaria de IA en WhatsApp con 20 herramientas, evals con 97–100% de aprobación y costo por respuesta 50% menor con prompt caching. 18 clínicas pagando y R$ 372 mil procesados en 30 días.",
      jp: "CTOとして1人で構築した動物病院・ペットショップ向けバーティカルSaaS。診療、予約、POS、在庫、会計、税務を備えたERPと、20ツールを持つWhatsApp AI受付。評価の合格率97〜100%、プロンプトキャッシュで応答あたりコスト50%削減。有料18院、直近30日の処理額37.2万レアル。",
      fr: "Un SaaS vertical pour cliniques vétérinaires et animaleries que j'ai construit seul en tant que CTO : un ERP complet (clinique, agenda, caisse, stock, finance, fiscalité) et une secrétaire IA sur WhatsApp avec 20 outils, des evals à 97–100 % de réussite et un coût par réponse réduit de 50 % grâce au prompt caching. 18 cliniques payantes et 372 k R$ traités en 30 jours.",
    },
    category: "AI SaaS",
    period: "2026 —",
    stack: ["Next.js", "TypeScript", "Supabase Postgres", "pgvector", "Prisma", "Vercel AI SDK", "OpenAI"],
    role: {
      pt: "CTO & Co-Founder",
      en: "CTO & Co-Founder",
      es: "CTO & Co-Founder",
      jp: "CTO 兼 共同創業者",
      fr: "CTO & Co-Fondateur",
    },
    highlight: {
      pt: "Agente de IA: evals 97–100% · −50% de custo por resposta",
      en: "AI agent: 97–100% evals · −50% cost per response",
      es: "Agente de IA: evals 97–100% · −50% de costo por respuesta",
      jp: "AIエージェント：評価97〜100% · 応答コスト−50%",
      fr: "Agent IA : evals 97–100 % · −50 % de coût par réponse",
    },
    url: "https://voxpetdigital.com.br/",
    detailPage: "/projetos/vox-pet-digital",
  },
  {
    slug: "ikropp",
    name: "iKropp",
    logo: "/images/ikropp.png",
    tagline: {
      pt: "SaaS de gestão para clínicas de estética — 50k+ usuários",
      en: "Management SaaS for aesthetics clinics — 50k+ users",
      es: "SaaS de gestión para clínicas de estética — 50k+ usuarios",
      jp: "エステクリニック向け管理SaaS — 5万人以上のユーザー",
      fr: "SaaS de gestion pour cliniques d'esthétique — 50k+ utilisateurs",
    },
    description: {
      pt: "Plataforma SaaS para o setor de estética e saúde com 50.000+ usuários. Centraliza agenda, clientes, anamneses, profissionais, serviços e fluxos operacionais. Atuei como Software Engineer full stack, evoluindo módulos críticos em produção, modernizando sistema legado (PHP 5.3 → React/Next.js) e implementando Design System.",
      en: "SaaS platform for the aesthetics and health sector with 50,000+ users. Centralizes scheduling, clients, anamnesis, professionals, services and operational workflows. I worked as a full stack Software Engineer, evolving critical production modules, modernizing legacy system (PHP 5.3 → React/Next.js) and implementing Design System.",
      es: "Plataforma SaaS para el sector de estética y salud con 50.000+ usuarios. Centraliza agenda, clientes, anamnesis, profesionales, servicios y flujos operacionales. Actué como Software Engineer full stack, evolucionando módulos críticos en producción, modernizando sistema legado (PHP 5.3 → React/Next.js) e implementando Design System.",
      jp: "5万人以上のユーザーを抱えるエステ・ヘルスケア向けSaaSプラットフォーム。予約、顧客、問診、スタッフ、サービス、業務フローを一元化。フルスタックソフトウェアエンジニアとして本番環境の重要モジュールの改善、レガシーシステムのモダナイゼーション（PHP 5.3 → React/Next.js）、デザインシステムの実装を担当。",
      fr: "Plateforme SaaS pour le secteur de l'esthétique et de la santé avec 50 000+ utilisateurs. Centralise planning, clients, anamnèses, professionnels, services et flux opérationnels. J'ai travaillé comme Software Engineer full stack, en faisant évoluer des modules critiques en production, en modernisant le système legacy (PHP 5.3 → React/Next.js) et en implémentant un Design System.",
    },
    category: "Health",
    role: {
      pt: "Software Engineer full stack",
      en: "Full stack Software Engineer",
      es: "Software Engineer full stack",
      jp: "ソフトウェアエンジニア（フルスタック）",
      fr: "Software Engineer full stack",
    },
    highlight: {
      pt: "Legado PHP 5.3 → React/Next.js",
      en: "PHP 5.3 legacy → React/Next.js",
      es: "Legado PHP 5.3 → React/Next.js",
      jp: "レガシー PHP 5.3 → React/Next.js",
      fr: "Legacy PHP 5.3 → React/Next.js",
    },
    stack: ["React", "Next.js", "PHP", "Design System"],
    url: "https://ikropp.com/",
    detailPage: "/projetos/ikropp",
  },
  {
    slug: "movepro",
    name: "MovePro",
    logo: "/images/movepro-logo.png",
    tagline: {
      pt: "Plataforma para nutricionistas e personal trainers",
      en: "Platform for nutritionists and personal trainers",
      es: "Plataforma para nutricionistas y entrenadores personales",
      jp: "栄養士・パーソナルトレーナー向けプラットフォーム",
      fr: "Plateforme pour nutritionnistes et coachs sportifs",
    },
    description: {
      pt: "Software para nutricionistas e personal trainers prescreverem planos alimentares e treinos personalizados, monitorarem o progresso de clientes e gerenciarem consultas em um único aplicativo web e mobile.",
      en: "Software for nutritionists and personal trainers to prescribe customized meal plans and workouts, monitor client progress, and manage appointments in a single web and mobile application.",
      es: "Software para nutricionistas y entrenadores personales para prescribir planes alimentarios y entrenamientos personalizados, monitorear el progreso de clientes y gestionar consultas en una sola aplicación web y móvil.",
      jp: "栄養士とパーソナルトレーナーが、カスタマイズされた食事プランとトレーニングメニューを処方し、クライアントの進捗を追跡、予約を管理するための単一のWeb・モバイルアプリケーション。",
      fr: "Logiciel permettant aux nutritionnistes et aux coachs sportifs de prescrire des plans alimentaires et des entraînements personnalisés, de suivre la progression de leurs clients et de gérer les consultations dans une seule application web et mobile.",
    },
    category: "SaaS",
    stack: ["React Native", "Expo", "Next.js", "Stripe", "Firebase", "FatSecret"],
    role: {
      pt: "Projeto próprio",
      en: "Own project",
      es: "Proyecto propio",
      jp: "個人プロジェクト",
      fr: "Projet personnel",
    },
    url: "https://movepro-ruddy.vercel.app/",
  },
]
