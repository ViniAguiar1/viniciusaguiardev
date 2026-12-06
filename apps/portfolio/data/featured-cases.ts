import type { Locale } from "@repo/i18n"

// Os três cases que abrem a home e /projetos, cada um provando uma dimensão
// diferente: construir com IA (Vox), performance em escala (Chattie) e
// arquitetura com a operação rodando (Hora Útil). Os números vêm das páginas
// para onde cada card leva — editar lá e aqui juntos.

type L = Record<Locale, string>

export type FeaturedCase = {
  slug: string
  name: string
  logo?: string
  /** Caminho sem locale. */
  href: string
  pillar: L
  summary: L
  metrics: { value: L; label: L }[]
  tags: string[]
}

const same = (v: string): L => ({ pt: v, en: v, es: v, jp: v, fr: v })

export const featuredCases: FeaturedCase[] = [
  {
    slug: "vox-pet-digital",
    name: "Vox Pet Digital",
    logo: "/images/vox-pet-digital.webp",
    href: "/projetos/vox-pet-digital",
    pillar: { pt: "Product Engineering & Applied AI", en: "Product Engineering & Applied AI", es: "Product Engineering & Applied AI", jp: "Product Engineering & Applied AI", fr: "Product Engineering & Applied AI" },
    summary: {
      pt: "ERP vertical para clínicas veterinárias que construí como cofundador e CTO, com uma secretária de IA no WhatsApp que agenda, cadastra e consulta preço de verdade.",
      en: "A vertical ERP for veterinary clinics I built as co-founder and CTO, with a WhatsApp AI receptionist that actually books, registers and quotes prices.",
      es: "ERP vertical para clínicas veterinarias que construí como cofundador y CTO, con una secretaria de IA en WhatsApp que agenda, registra y cotiza de verdad.",
      jp: "共同創業者兼CTOとして構築した動物病院向けバーティカルERP。WhatsAppのAI受付が実際に予約・登録・料金案内を行う。",
      fr: "Un ERP vertical pour cliniques vétérinaires que j'ai construit en tant que cofondateur et CTO, avec une secrétaire IA sur WhatsApp qui réserve, inscrit et donne les prix pour de vrai.",
    },
    metrics: [
      { value: { pt: "97–100%", en: "97–100%", es: "97–100%", jp: "97〜100%", fr: "97–100 %" }, label: { pt: "evals do agente", en: "agent evals", es: "evals del agente", jp: "エージェント評価", fr: "evals de l'agent" } },
      { value: same("−50%"), label: { pt: "custo por resposta", en: "cost per response", es: "costo por respuesta", jp: "応答あたりコスト", fr: "coût par réponse" } },
      { value: same("20"), label: { pt: "ferramentas do agente", en: "agent tools", es: "herramientas del agente", jp: "エージェントのツール", fr: "outils de l'agent" } },
    ],
    tags: ["LLM agents", "Evals", "RAG", "Multi-tenant"],
  },
  {
    slug: "chattie",
    name: "Chattie",
    logo: "/images/chattie-logo.png",
    href: "/projetos/chattie",
    pillar: { pt: "Applied AI em escala", en: "Applied AI at scale", es: "Applied AI a escala", jp: "スケールするApplied AI", fr: "Applied AI à l'échelle" },
    summary: {
      pt: "AI SDR que prospecta no LinkedIn em nome de 200+ empresas. Custo de IA por cliente, revisão humana, prompt injection mitigada e integrações de agenda e CRM, de ponta a ponta.",
      en: "An AI SDR that prospects on LinkedIn for 200+ companies. Per-customer AI cost, human review, prompt-injection mitigation, and calendar and CRM integrations, end to end.",
      es: "AI SDR que prospecta en LinkedIn por 200+ empresas. Costo de IA por cliente, revisión humana, prompt injection mitigada e integraciones de agenda y CRM, de punta a punta.",
      jp: "200社以上に代わってLinkedInで営業するAI SDR。顧客別のAIコスト、人によるレビュー、プロンプトインジェクション対策、カレンダー・CRM連携をエンドツーエンドで担当。",
      fr: "Un AI SDR qui prospecte sur LinkedIn pour 200+ entreprises. Coût IA par client, relecture humaine, prompt injection mitigé, intégrations agenda et CRM, de bout en bout.",
    },
    metrics: [
      { value: { pt: "85 mil", en: "85k", es: "85 mil", jp: "8.5万", fr: "85 k" }, label: { pt: "mensagens/mês, 91% pela IA", en: "messages/month, 91% by AI", es: "mensajes/mes, 91% por IA", jp: "月間メッセージ（91%がAI）", fr: "messages/mois, 91 % par l'IA" } },
      { value: same("42"), label: { pt: "PRs em 30 dias", en: "PRs in 30 days", es: "PRs en 30 días", jp: "30日間のPR", fr: "PR en 30 jours" } },
      { value: same("~400x"), label: { pt: "menos payload no inbox", en: "smaller inbox payload", es: "menos payload en el inbox", jp: "インボックスのペイロード削減", fr: "de payload en moins sur l'inbox" } },
    ],
    tags: ["AI SDR", "Prompt injection", "Cost attribution", "Integrations"],
  },
  {
    slug: "hora-util",
    name: "Hora Útil 360",
    href: "/projetos#hora-util",
    pillar: { pt: "Arquitetura & ownership", en: "Architecture & Ownership", es: "Arquitectura y ownership", jp: "アーキテクチャとオーナーシップ", fr: "Architecture et ownership" },
    summary: {
      pt: "ERP de gestão de frotas reconstruído com a operação rodando: core migrado de Firestore para PostgreSQL módulo a módulo e seis produtos consolidados num deploy multi-tenant.",
      en: "A fleet-management ERP rebuilt while operations kept running: the core moved from Firestore to PostgreSQL module by module, and six products merged into one multi-tenant deploy.",
      es: "ERP de gestión de flotas reconstruido con la operación andando: core migrado de Firestore a PostgreSQL módulo a módulo y seis productos consolidados en un deploy multi-tenant.",
      jp: "稼働を止めずに再構築したフリート管理ERP。コアをモジュールごとにFirestoreからPostgreSQLへ移行し、6つのプロダクトを1つのマルチテナント環境に統合した。",
      fr: "Un ERP de gestion de flotte reconstruit sans arrêter l'activité : le cœur migré de Firestore vers PostgreSQL module par module, et six produits réunis dans un déploiement multi-tenant.",
    },
    metrics: [
      { value: same("Firestore → Postgres"), label: { pt: "sem parar a operação", en: "with zero downtime", es: "sin parar la operación", jp: "無停止で移行", fr: "sans interruption" } },
      { value: same("6 → 1"), label: { pt: "produtos num deploy", en: "products in one deploy", es: "productos en un deploy", jp: "プロダクトを1環境に統合", fr: "produits en un déploiement" } },
    ],
    tags: ["System design", "PostgreSQL", "Migration"],
  },
]
