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
      pt: "ERP vertical para clínicas veterinárias que construí sozinho como CTO, com uma secretária de IA no WhatsApp que agenda, cadastra e consulta preço de verdade.",
      en: "A vertical ERP for veterinary clinics I built alone as CTO, with a WhatsApp AI receptionist that actually books, registers and quotes prices.",
      es: "ERP vertical para clínicas veterinarias que construí solo como CTO, con una secretaria de IA en WhatsApp que agenda, registra y cotiza de verdad.",
      jp: "CTOとして1人で構築した動物病院向けバーティカルERP。WhatsAppのAI受付が実際に予約・登録・料金案内を行う。",
      fr: "Un ERP vertical pour cliniques vétérinaires que j'ai construit seul en tant que CTO, avec une secrétaire IA sur WhatsApp qui réserve, inscrit et donne les prix pour de vrai.",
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
    href: "/posts/inbox-cursor-pagination-virtualization",
    pillar: { pt: "Performance & escala", en: "Performance & Scale", es: "Performance y escala", jp: "パフォーマンスとスケール", fr: "Performance et échelle" },
    summary: {
      pt: "Reconstruí o inbox de uma plataforma de outreach com IA usada por 165+ empresas: de 20 mil conversas carregadas de uma vez para paginação por cursor e lista virtualizada.",
      en: "Rebuilt the inbox of an AI outreach platform used by 165+ companies: from 20k conversations loaded at once to cursor pagination and a virtualized list.",
      es: "Reconstruí el inbox de una plataforma de outreach con IA usada por 165+ empresas: de 20 mil conversaciones cargadas de una vez a paginación por cursor y lista virtualizada.",
      jp: "165社以上が使うAIアウトリーチプラットフォームのインボックスを再構築。2万件の会話を一括読み込みしていた方式を、カーソルページネーションと仮想化リストに置き換えた。",
      fr: "Reconstruction de l'inbox d'une plateforme d'outreach IA utilisée par 165+ entreprises : de 20 000 conversations chargées d'un coup à une pagination par curseur et une liste virtualisée.",
    },
    metrics: [
      { value: same("6,7 MB → 19 KB"), label: { pt: "por requisição", en: "per request", es: "por solicitud", jp: "リクエストあたり", fr: "par requête" } },
      { value: same("~400x"), label: { pt: "menos payload", en: "smaller payload", es: "menos payload", jp: "ペイロード削減", fr: "de payload en moins" } },
    ],
    tags: ["React", "TanStack Virtual", "Cursor pagination"],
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
