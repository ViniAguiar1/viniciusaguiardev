import type { Locale } from "@repo/i18n"

// Case de engenharia da Vox Pet Digital. Fonte: "Vox — Case de Engenharia"
// (repositório e banco de produção consultados em 02/12/2026). Vinicius
// autorizou publicar todos os números do documento. As ressalvas do documento
// vão junto com os números, não numa nota de rodapé: 117 são contas com trial
// (18 pagantes); nem toda mensagem de WhatsApp é resposta da IA; os R$ 11,2 mi
// incluem histórico migrado.
//
// Lido pela página /projetos/vox-pet-digital e pelo corpus do agente
// (lib/agent/corpus.ts), então editar aqui atualiza os dois — depois rode
// `pnpm --filter portfolio agent:ingest`.

type L = Record<Locale, string>

export type Stat = { value: L; label: L }
export type StatGroup = { title: L; stats: Stat[] }
export type CaseSection = { title: L; intro?: L; bullets: { title?: L; text: L }[] }

export const VOX_SNAPSHOT_DATE = "2026-12-02"

export const voxCase = {
  metaTitle: {
    pt: "Vox Pet Digital — SaaS vertical com agentes de IA em produção",
    en: "Vox Pet Digital — A vertical SaaS with AI agents in production",
    es: "Vox Pet Digital — SaaS vertical con agentes de IA en producción",
    jp: "Vox Pet Digital — 本番稼働中のAIエージェント搭載バーティカルSaaS",
    fr: "Vox Pet Digital — Un SaaS vertical avec des agents IA en production",
  },
  metaDescription: {
    pt: "Case de engenharia: ERP para clínicas veterinárias construído por um engenheiro só, com agente de IA no WhatsApp (20 ferramentas), evals com 97–100% de aprovação e custo por resposta 50% menor com prompt caching.",
    en: "Engineering case: an ERP for veterinary clinics built by a single engineer, with a WhatsApp AI agent (20 tools), evals at 97–100% pass rate and 50% lower cost per response through prompt caching.",
    es: "Case de ingeniería: ERP para clínicas veterinarias construido por un solo ingeniero, con agente de IA en WhatsApp (20 herramientas), evals con 97–100% de aprobación y costo por respuesta 50% menor con prompt caching.",
    jp: "エンジニアリングケース：エンジニア1人で構築した動物病院向けERP。WhatsApp AIエージェント（20ツール）、合格率97〜100%の評価、プロンプトキャッシュで応答あたりコスト50%削減。",
    fr: "Étude de cas : un ERP pour cliniques vétérinaires construit par un seul ingénieur, avec un agent IA sur WhatsApp (20 outils), des evals à 97–100 % de réussite et un coût par réponse réduit de 50 % grâce au prompt caching.",
  },
  badge: {
    pt: "Em produção",
    en: "In production",
    es: "En producción",
    jp: "本番稼働中",
    fr: "En production",
  },
  subtitle: {
    pt: "SaaS vertical com agentes de IA para clínicas veterinárias e pet shops.",
    en: "A vertical SaaS with AI agents for veterinary clinics and pet stores.",
    es: "SaaS vertical con agentes de IA para clínicas veterinarias y pet shops.",
    jp: "動物病院とペットショップ向けの、AIエージェントを搭載したバーティカルSaaS。",
    fr: "Un SaaS vertical avec des agents IA pour cliniques vétérinaires et animaleries.",
  },
  role: {
    pt: "CTO e cofundador · engenheiro único: produto, backend, frontend, dados, IA, infraestrutura e implantação de clientes · mai–dez 2026 (~6,5 meses)",
    en: "CTO & co-founder · sole engineer: product, backend, frontend, data, AI, infrastructure and customer onboarding · May–Dec 2026 (~6.5 months)",
    es: "CTO y cofundador · único ingeniero: producto, backend, frontend, datos, IA, infraestructura e implementación de clientes · may–dic 2026 (~6,5 meses)",
    jp: "CTO・共同創業者 · 唯一のエンジニアとしてプロダクト、バックエンド、フロントエンド、データ、AI、インフラ、顧客導入を担当 · 2026年5月〜12月（約6.5か月）",
    fr: "CTO et cofondateur · seul ingénieur : produit, backend, frontend, données, IA, infrastructure et déploiement client · mai–déc. 2026 (~6,5 mois)",
  },
  snapshot: {
    pt: "Números do repositório e do banco de produção em 02/12/2026.",
    en: "Figures from the repository and the production database as of Dec 2, 2026.",
    es: "Números del repositorio y de la base de producción al 02/12/2026.",
    jp: "数値は2026年12月2日時点のリポジトリと本番データベースから取得。",
    fr: "Chiffres issus du dépôt et de la base de production au 02/12/2026.",
  },

  statGroups: [
    {
      title: { pt: "IA em produção", en: "AI in production", es: "IA en producción", jp: "本番環境のAI", fr: "IA en production" },
      stats: [
        {
          value: { pt: "97–100%", en: "97–100%", es: "97–100%", jp: "97〜100%", fr: "97–100 %" },
          label: { pt: "de aprovação na bateria de evals do agente", en: "pass rate on the agent's eval suite", es: "de aprobación en la batería de evals del agente", jp: "エージェント評価スイートの合格率", fr: "de réussite sur la batterie d'evals de l'agent" },
        },
        {
          value: { pt: "−50%", en: "−50%", es: "−50%", jp: "−50%", fr: "−50 %" },
          label: { pt: "custo por resposta com prompt caching (US$ 0,073 → 0,036)", en: "cost per response with prompt caching (US$0.073 → 0.036)", es: "costo por respuesta con prompt caching (US$ 0,073 → 0,036)", jp: "プロンプトキャッシュによる応答あたりコスト（0.073 → 0.036米ドル）", fr: "coût par réponse avec le prompt caching (0,073 → 0,036 US$)" },
        },
        {
          value: { pt: "~3 s", en: "~3 s", es: "~3 s", jp: "約3秒", fr: "~3 s" },
          label: { pt: "por resposta do agente, com ferramentas", en: "per agent response, tool calls included", es: "por respuesta del agente, con herramientas", jp: "ツール実行込みのエージェント応答時間", fr: "par réponse de l'agent, outils compris" },
        },
        {
          value: { pt: "2.174", en: "2,174", es: "2.174", jp: "2,174", fr: "2 174" },
          label: { pt: "execuções de agentes de IA, em 23 clínicas", en: "AI agent runs across 23 clinics", es: "ejecuciones de agentes de IA en 23 clínicas", jp: "23院でのAIエージェント実行回数", fr: "exécutions d'agents IA dans 23 cliniques" },
        },
        {
          value: { pt: "32 mi", en: "32M", es: "32 M", jp: "3,200万", fr: "32 M" },
          label: { pt: "tokens processados · US$ 80 de custo total", en: "tokens processed · US$80 total cost", es: "tokens procesados · US$ 80 de costo total", jp: "処理トークン数 · 総コスト80米ドル", fr: "tokens traités · 80 US$ de coût total" },
        },
        {
          value: { pt: "40,4 mil", en: "40.4k", es: "40,4 mil", jp: "4.04万", fr: "40,4 k" },
          label: { pt: "mensagens de WhatsApp na plataforma (23,6 mil nos últimos 30 dias, entre IA e equipe)", en: "WhatsApp messages on the platform (23.6k in the last 30 days, AI and staff combined)", es: "mensajes de WhatsApp en la plataforma (23,6 mil en los últimos 30 días, entre IA y equipo)", jp: "プラットフォーム上のWhatsAppメッセージ（直近30日で2.36万件、AIとスタッフの合計）", fr: "messages WhatsApp sur la plateforme (23,6 k sur les 30 derniers jours, IA et équipe confondues)" },
        },
      ],
    },
    {
      title: { pt: "Produto em produção", en: "Product in production", es: "Producto en producción", jp: "本番稼働中のプロダクト", fr: "Produit en production" },
      stats: [
        {
          value: { pt: "R$ 372 mil", en: "R$372k", es: "R$ 372 mil", jp: "37.2万レアル", fr: "372 k R$" },
          label: { pt: "processados pelas clínicas nos últimos 30 dias", en: "processed by clinics in the last 30 days (~US$70k)", es: "procesados por las clínicas en los últimos 30 días", jp: "直近30日間に各院が処理した金額（約7万米ドル）", fr: "traités par les cliniques sur les 30 derniers jours (~70 k US$)" },
        },
        {
          value: { pt: "117", en: "117", es: "117", jp: "117", fr: "117" },
          label: { pt: "contas de clínicas criadas (18 pagantes, 13 no plano com IA)", en: "clinic accounts created (18 paying, 13 on the AI plan)", es: "cuentas de clínicas creadas (18 pagando, 13 en el plan con IA)", jp: "作成された医院アカウント（有料18、うちAIプラン13）", fr: "comptes de cliniques créés (18 payants, 13 sur l'offre IA)" },
        },
        {
          value: { pt: "191", en: "191", es: "191", jp: "191", fr: "191" },
          label: { pt: "usuários · 58 ativos por mês · 33 por semana", en: "users · 58 monthly active · 33 weekly", es: "usuarios · 58 activos al mes · 33 por semana", jp: "ユーザー · 月間アクティブ58 · 週間33", fr: "utilisateurs · 58 actifs par mois · 33 par semaine" },
        },
        {
          value: { pt: "59 mil", en: "59k", es: "59 mil", jp: "5.9万", fr: "59 k" },
          label: { pt: "atendimentos · ~4 mil nos últimos 30 dias", en: "appointments · ~4k in the last 30 days", es: "atenciones · ~4 mil en los últimos 30 días", jp: "診療・来店対応 · 直近30日で約4,000件", fr: "rendez-vous · ~4 k sur les 30 derniers jours" },
        },
        {
          value: { pt: "R$ 11,2 mi", en: "R$11.2M", es: "R$ 11,2 M", jp: "1,120万レアル", fr: "11,2 M R$" },
          label: { pt: "em vendas no sistema (inclui histórico migrado)", en: "in sales on the system (includes migrated history)", es: "en ventas en el sistema (incluye historial migrado)", jp: "システム上の売上（移行した過去データを含む）", fr: "de ventes dans le système (historique migré inclus)" },
        },
        {
          value: { pt: "29,7 mil", en: "29.7k", es: "29,7 mil", jp: "2.97万", fr: "29,7 k" },
          label: { pt: "prontuários · 17,3 mil prescrições · 214 notas fiscais emitidas", en: "medical records · 17.3k prescriptions · 214 tax invoices issued", es: "historias clínicas · 17,3 mil recetas · 214 facturas emitidas", jp: "カルテ · 処方箋1.73万件 · 発行済み電子インボイス214件", fr: "dossiers médicaux · 17,3 k prescriptions · 214 factures émises" },
        },
      ],
    },
    {
      title: { pt: "Engenharia", en: "Engineering", es: "Ingeniería", jp: "エンジニアリング", fr: "Ingénierie" },
      stats: [
        {
          value: { pt: "2.396", en: "2,396", es: "2.396", jp: "2,396", fr: "2 396" },
          label: { pt: "testes automatizados (Vitest)", en: "automated tests (Vitest)", es: "tests automatizados (Vitest)", jp: "自動テスト（Vitest）", fr: "tests automatisés (Vitest)" },
        },
        {
          value: { pt: "175", en: "175", es: "175", jp: "175", fr: "175" },
          label: { pt: "políticas de RLS no Postgres (multi-tenant)", en: "Postgres RLS policies (multi-tenant)", es: "políticas de RLS en Postgres (multi-tenant)", jp: "PostgresのRLSポリシー（マルチテナント）", fr: "politiques RLS dans Postgres (multi-tenant)" },
        },
        {
          value: { pt: "434", en: "434", es: "434", jp: "434", fr: "434" },
          label: { pt: "pull requests mergeados · 1.934 commits", en: "merged pull requests · 1,934 commits", es: "pull requests mergeados · 1.934 commits", jp: "マージ済みプルリクエスト · 1,934コミット", fr: "pull requests mergées · 1 934 commits" },
        },
        {
          value: { pt: "116", en: "116", es: "116", jp: "116", fr: "116" },
          label: { pt: "modelos Prisma · 204 migrations · 149 telas", en: "Prisma models · 204 migrations · 149 screens", es: "modelos Prisma · 204 migrations · 149 pantallas", jp: "Prismaモデル · 204マイグレーション · 149画面", fr: "modèles Prisma · 204 migrations · 149 écrans" },
        },
        {
          value: { pt: "7", en: "7", es: "7", jp: "7", fr: "7" },
          label: { pt: "sistemas concorrentes migrados (39,6 mil IDs legados mapeados)", en: "competing systems migrated from (39.6k legacy IDs mapped)", es: "sistemas competidores migrados (39,6 mil IDs legados mapeados)", jp: "移行元の競合システム（レガシーID 3.96万件をマッピング）", fr: "systèmes concurrents migrés (39,6 k IDs historiques mappés)" },
        },
        {
          value: { pt: "1", en: "1", es: "1", jp: "1", fr: "1" },
          label: { pt: "engenheiro, com agentes de código em paralelo", en: "engineer, running coding agents in parallel", es: "ingeniero, con agentes de código en paralelo", jp: "人のエンジニア（コーディングエージェントを並列活用）", fr: "ingénieur, avec des agents de code en parallèle" },
        },
      ],
    },
  ] satisfies StatGroup[],

  problem: {
    title: { pt: "O problema", en: "The problem", es: "El problema", jp: "課題", fr: "Le problème" },
    paragraphs: [
      {
        pt: "Clínicas veterinárias e pet shops tocam agenda, prontuário, vendas, estoque, financeiro, nota fiscal e atendimento ao mesmo tempo, quase sempre espalhados entre planilhas, sistemas genéricos e o WhatsApp da recepção.",
        en: "Veterinary clinics and pet stores run scheduling, medical records, sales, inventory, accounting, tax invoicing and customer service at once — usually spread across spreadsheets, generic software and the front desk's WhatsApp.",
        es: "Las clínicas veterinarias y pet shops manejan agenda, historias clínicas, ventas, inventario, finanzas, facturación y atención al mismo tiempo, casi siempre repartidos entre planillas, sistemas genéricos y el WhatsApp de la recepción.",
        jp: "動物病院やペットショップは、予約、カルテ、販売、在庫、会計、インボイス発行、顧客対応を同時にこなしている。その多くはスプレッドシートや汎用システム、受付のWhatsAppに分散している。",
        fr: "Les cliniques vétérinaires et les animaleries gèrent en même temps l'agenda, les dossiers médicaux, les ventes, le stock, la comptabilité, la facturation et le service client — le plus souvent éparpillés entre tableurs, logiciels génériques et le WhatsApp de l'accueil.",
      },
      {
        pt: "A Vox junta tudo isso num ERP vertical e coloca agentes de IA para atender os tutores no WhatsApp 24h. O desafio de engenharia foi deixar esses agentes executarem ações reais (agendar, cadastrar, consultar preço) com segurança, previsibilidade e custo controlado, dentro de um sistema que mexe com dinheiro, estoque e documento fiscal.",
        en: "Vox brings all of it into one vertical ERP and puts AI agents on WhatsApp to serve pet owners 24/7. The engineering challenge was letting those agents take real actions (book, register, quote prices) safely, predictably and at a controlled cost, inside a system that handles money, inventory and tax documents.",
        es: "Vox junta todo eso en un ERP vertical y pone agentes de IA a atender a los tutores en WhatsApp 24h. El desafío de ingeniería fue que esos agentes ejecutaran acciones reales (agendar, registrar, cotizar) con seguridad, previsibilidad y costo controlado, dentro de un sistema que maneja dinero, inventario y documentos fiscales.",
        jp: "Voxはそれらを1つのバーティカルERPにまとめ、WhatsAppでAIエージェントが飼い主に24時間対応する。エンジニアリング上の課題は、お金・在庫・税務書類を扱うシステムの中で、エージェントに実際の操作（予約、登録、料金案内）を安全かつ予測可能に、コストを抑えて実行させることだった。",
        fr: "Vox réunit tout cela dans un ERP vertical et place des agents IA sur WhatsApp pour répondre aux propriétaires 24 h/24. Le défi d'ingénierie : laisser ces agents exécuter de vraies actions (prendre rendez-vous, inscrire, donner un prix) de façon sûre, prévisible et à coût maîtrisé, dans un système qui manipule de l'argent, du stock et des documents fiscaux.",
      },
    ],
  },

  architecture: {
    title: { pt: "Arquitetura", en: "Architecture", es: "Arquitectura", jp: "アーキテクチャ", fr: "Architecture" },
    intro: {
      pt: "Visão de alto nível. Um app Next.js na Vercel concentra produto, agentes e jobs; o Postgres do Supabase guarda tudo com isolamento por clínica.",
      en: "High-level view. One Next.js app on Vercel holds the product, the agents and the jobs; Supabase Postgres stores everything with per-clinic isolation.",
      es: "Vista de alto nivel. Una app Next.js en Vercel concentra producto, agentes y jobs; el Postgres de Supabase guarda todo con aislamiento por clínica.",
      jp: "全体像。Vercel上の1つのNext.jsアプリにプロダクト、エージェント、ジョブを集約し、SupabaseのPostgresが医院ごとに分離してすべてを保存する。",
      fr: "Vue d'ensemble. Une app Next.js sur Vercel réunit le produit, les agents et les jobs ; le Postgres de Supabase stocke tout avec une isolation par clinique.",
    },
    channels: { pt: "Canais", en: "Channels", es: "Canales", jp: "チャネル", fr: "Canaux" },
    core: { pt: "Aplicação", en: "Application", es: "Aplicación", jp: "アプリケーション", fr: "Application" },
    data: { pt: "Dados", en: "Data", es: "Datos", jp: "データ", fr: "Données" },
    integrations: { pt: "Integrações", en: "Integrations", es: "Integraciones", jp: "外部連携", fr: "Intégrations" },
    nodes: {
      channels: [
        { name: "Web app", detail: { pt: "equipe da clínica", en: "clinic staff", es: "equipo de la clínica", jp: "医院スタッフ", fr: "équipe de la clinique" } },
        { name: "WhatsApp", detail: { pt: "tutores · Baileys (Render) e Meta Cloud API", en: "pet owners · Baileys (Render) and Meta Cloud API", es: "tutores · Baileys (Render) y Meta Cloud API", jp: "飼い主 · Baileys（Render）とMeta Cloud API", fr: "propriétaires · Baileys (Render) et Meta Cloud API" } },
      ],
      core: [
        { name: "Next.js 16 · Vercel", detail: { pt: "App Router, Server Actions, 24 rotas de API, 9 crons", en: "App Router, Server Actions, 24 API routes, 9 crons", es: "App Router, Server Actions, 24 rutas de API, 9 crons", jp: "App Router、Server Actions、APIルート24本、cron 9本", fr: "App Router, Server Actions, 24 routes d'API, 9 crons" } },
        { name: "AI SDK 7", detail: { pt: "secretária no WhatsApp (20 ferramentas) e copiloto interno (13)", en: "WhatsApp receptionist (20 tools) and internal copilot (13)", es: "secretaria en WhatsApp (20 herramientas) y copiloto interno (13)", jp: "WhatsApp受付（20ツール）と社内コパイロット（13ツール）", fr: "secrétaire WhatsApp (20 outils) et copilote interne (13)" } },
      ],
      data: [
        { name: "Supabase Postgres", detail: { pt: "120 tabelas, 175 políticas de RLS, Prisma 7", en: "120 tables, 175 RLS policies, Prisma 7", es: "120 tablas, 175 políticas de RLS, Prisma 7", jp: "120テーブル、RLSポリシー175、Prisma 7", fr: "120 tables, 175 politiques RLS, Prisma 7" } },
        { name: "pgvector", detail: { pt: "conhecimento de cada clínica (RAG)", en: "each clinic's knowledge base (RAG)", es: "conocimiento de cada clínica (RAG)", jp: "医院ごとのナレッジ（RAG）", fr: "connaissances de chaque clinique (RAG)" } },
      ],
      integrations: ["OpenAI", "Stripe · Pix Automático", "Spedy / Focus · SEFAZ", "ZapSign", "Resend"],
    },
  },

  ai: {
    title: { pt: "Applied AI Engineering", en: "Applied AI Engineering", es: "Applied AI Engineering", jp: "Applied AI Engineering", fr: "Applied AI Engineering" },
    sections: [
      {
        title: { pt: "Agente de atendimento no WhatsApp", en: "WhatsApp customer-service agent", es: "Agente de atención en WhatsApp", jp: "WhatsApp対応エージェント", fr: "Agent de service client sur WhatsApp" },
        intro: {
          pt: "Uma \"secretária de IA\" que atende tutores 24h no WhatsApp da clínica: tira dúvidas, consulta catálogo e preços, cadastra tutor e pet, encontra horários livres, agenda e passa para a equipe quando precisa.",
          en: "An \"AI receptionist\" that serves pet owners 24/7 on the clinic's WhatsApp: answers questions, checks catalog and prices, registers owners and pets, finds free slots, books, and hands off to staff when needed.",
          es: "Una \"secretaria de IA\" que atiende a los tutores 24h en el WhatsApp de la clínica: responde dudas, consulta catálogo y precios, registra tutor y mascota, encuentra horarios libres, agenda y pasa al equipo cuando hace falta.",
          jp: "医院のWhatsAppで飼い主に24時間対応する「AI受付」。質問への回答、カタログと料金の確認、飼い主とペットの登録、空き枠の検索、予約、必要に応じたスタッフへの引き継ぎを行う。",
          fr: "Une « secrétaire IA » qui répond 24 h/24 aux propriétaires sur le WhatsApp de la clinique : questions, catalogue et prix, inscription du propriétaire et de l'animal, créneaux libres, prise de rendez-vous, et passage à l'équipe si besoin.",
        },
        bullets: [
          {
            title: { pt: "20 ferramentas tipadas", en: "20 typed tools", es: "20 herramientas tipadas", jp: "型付きツール20個", fr: "20 outils typés" },
            text: {
              pt: "AI SDK 7 com gpt-4o: agenda, horários, cadastro, catálogo, histórico, handoff e consulta à veterinária. As ferramentas validam no servidor e recusam ID inventado, horário ocupado e serviço trocado.",
              en: "AI SDK 7 with gpt-4o: scheduling, slots, registration, catalog, history, handoff and asking the vet. Tools validate on the server and reject invented IDs, taken slots and swapped services.",
              es: "AI SDK 7 con gpt-4o: agenda, horarios, registro, catálogo, historial, handoff y consulta a la veterinaria. Las herramientas validan en el servidor y rechazan IDs inventados, horarios ocupados y servicios cambiados.",
              jp: "AI SDK 7とgpt-4o：予約、空き枠、登録、カタログ、履歴、引き継ぎ、獣医への確認。ツールはサーバー側で検証し、存在しないID、埋まった枠、取り違えたサービスを拒否する。",
              fr: "AI SDK 7 avec gpt-4o : agenda, créneaux, inscription, catalogue, historique, passage à l'équipe et question au vétérinaire. Les outils valident côté serveur et refusent les IDs inventés, les créneaux pris et les services intervertis.",
            },
          },
          {
            title: { pt: "Prompt em duas camadas", en: "Two-layer prompt", es: "Prompt en dos capas", jp: "2層構造のプロンプト", fr: "Prompt en deux couches" },
            text: {
              pt: "System prompt estável e cacheável (regras e persona da clínica) e contexto dinâmico por turno (data, contato, pets e lembretes críticos), com regras de negócio por serviço cadastradas pela própria clínica.",
              en: "A stable, cacheable system prompt (rules and the clinic's persona) plus dynamic per-turn context (date, contact, pets, critical reminders), with per-service business rules configured by the clinic itself.",
              es: "System prompt estable y cacheable (reglas y persona de la clínica) y contexto dinámico por turno (fecha, contacto, mascotas y recordatorios críticos), con reglas de negocio por servicio cargadas por la propia clínica.",
              jp: "安定してキャッシュ可能なシステムプロンプト（ルールと医院のペルソナ）と、ターンごとの動的コンテキスト（日付、連絡先、ペット、重要なリマインダー）。サービスごとの業務ルールは医院自身が設定する。",
              fr: "Un system prompt stable et cacheable (règles et persona de la clinique) et un contexte dynamique à chaque tour (date, contact, animaux, rappels critiques), avec des règles métier par service définies par la clinique elle-même.",
            },
          },
          {
            title: { pt: "Humano no circuito", en: "Human in the loop", es: "Humano en el circuito", jp: "ヒューマン・イン・ザ・ループ", fr: "Humain dans la boucle" },
            text: {
              pt: "Quando não sabe, o agente pergunta à veterinária pelo WhatsApp dela. Ela responde com /orientar, /copiarcolar ou /responderdepois, e a orientação vira conhecimento da clínica (RAG com pgvector), reaproveitado em casos parecidos.",
              en: "When it doesn't know, the agent asks the vet on her own WhatsApp. She replies with /orientar, /copiarcolar or /responderdepois, and the guidance becomes clinic knowledge (RAG on pgvector), reused in similar cases.",
              es: "Cuando no sabe, el agente le pregunta a la veterinaria por su WhatsApp. Ella responde con /orientar, /copiarcolar o /responderdepois, y la orientación se vuelve conocimiento de la clínica (RAG con pgvector), reutilizado en casos parecidos.",
              jp: "わからないときは、エージェントが獣医本人のWhatsAppに質問する。獣医は /orientar、/copiarcolar、/responderdepois で返答し、その指示は医院のナレッジ（pgvectorによるRAG）として類似ケースで再利用される。",
              fr: "Quand il ne sait pas, l'agent demande à la vétérinaire sur son WhatsApp. Elle répond par /orientar, /copiarcolar ou /responderdepois, et la consigne devient une connaissance de la clinique (RAG sur pgvector), réutilisée dans les cas similaires.",
            },
          },
          {
            title: { pt: "Guardrails", en: "Guardrails", es: "Guardrails", jp: "ガードレール", fr: "Garde-fous" },
            text: {
              pt: "Nunca diagnostica nem indica remédio, encaminha emergências e sai da conversa quando a equipe assume: o \"time ativo\" pausa a IA para não atropelar o humano.",
              en: "Never diagnoses or recommends medication, escalates emergencies, and steps back when staff take over: \"active team\" mode pauses the AI so it doesn't talk over a human.",
              es: "Nunca diagnostica ni indica remedios, deriva emergencias y sale de la conversación cuando el equipo toma el control: el \"equipo activo\" pausa la IA para no pisar al humano.",
              jp: "診断や投薬の提案は一切行わず、緊急時は引き継ぎ、スタッフが対応を始めたら退く。「アクティブチーム」モードでAIを一時停止し、人の対応と重ならないようにする。",
              fr: "Ne pose jamais de diagnostic ni ne recommande de médicament, oriente les urgences et se retire quand l'équipe prend la main : le mode « équipe active » met l'IA en pause pour ne pas couper la parole à un humain.",
            },
          },
        ],
      },
      {
        title: { pt: "Evals e escolha de modelo com dados", en: "Evals and data-driven model choice", es: "Evals y elección de modelo con datos", jp: "評価とデータに基づくモデル選定", fr: "Evals et choix du modèle par les données" },
        bullets: [
          {
            title: { pt: "Harness próprio", en: "In-house harness", es: "Harness propio", jp: "自作の評価ハーネス", fr: "Harness maison" },
            text: {
              pt: "Um \"mundo\" simulado em memória imita o banco (clientes, pets, agenda) e recusa o que o banco recusaria. Os 13 cenários vêm de conversas reais que deram errado, e cada falha em produção vira um cenário novo.",
              en: "A simulated in-memory \"world\" mimics the database (customers, pets, schedule) and rejects whatever the database would reject. The 13 scenarios come from real conversations that went wrong, and every production failure becomes a new one.",
              es: "Un \"mundo\" simulado en memoria imita la base (clientes, mascotas, agenda) y rechaza lo que la base rechazaría. Los 13 escenarios salen de conversaciones reales que salieron mal, y cada falla en producción se vuelve un escenario nuevo.",
              jp: "メモリ上の模擬「ワールド」がデータベース（顧客、ペット、予約）を再現し、データベースが拒否する操作を同様に拒否する。13のシナリオは実際に失敗した会話から作り、本番での失敗はすべて新しいシナリオになる。",
              fr: "Un « monde » simulé en mémoire imite la base (clients, animaux, agenda) et refuse ce que la base refuserait. Les 13 scénarios viennent de vraies conversations qui ont mal tourné, et chaque échec en production devient un nouveau scénario.",
            },
          },
          {
            title: { pt: "Juiz + asserções", en: "Judge + assertions", es: "Juez + aserciones", jp: "LLM審査＋アサーション", fr: "Juge + assertions" },
            text: {
              pt: "LLM-as-judge combinado com asserções determinísticas sobre as ações executadas. Mede aprovação, latência, tokens, passos e custo, com N execuções por cenário.",
              en: "LLM-as-judge combined with deterministic assertions on the actions taken. It measures pass rate, latency, tokens, steps and cost, with N runs per scenario.",
              es: "LLM-as-judge combinado con aserciones deterministas sobre las acciones ejecutadas. Mide aprobación, latencia, tokens, pasos y costo, con N ejecuciones por escenario.",
              jp: "LLM-as-judgeと、実行された操作に対する決定的なアサーションを組み合わせる。合格率、レイテンシ、トークン、ステップ数、コストを、シナリオごとにN回実行して測定する。",
              fr: "LLM-as-judge combiné à des assertions déterministes sur les actions exécutées. Mesure le taux de réussite, la latence, les tokens, les étapes et le coût, avec N exécutions par scénario.",
            },
          },
          {
            title: { pt: "5 modelos comparados", en: "5 models compared", es: "5 modelos comparados", jp: "5モデルを比較", fr: "5 modèles comparés" },
            text: {
              pt: "gpt-4o, gpt-5.5, gpt-5-mini, gpt-4.1 e gpt-5.4-mini. Ficou o gpt-4o: 100% de aprovação com 2,9 s, contra 5,2 s do gpt-5.5 e 13,7 s do gpt-5-mini. Os modelos menores falhavam justamente em \"confirmar e agendar\".",
              en: "gpt-4o, gpt-5.5, gpt-5-mini, gpt-4.1 and gpt-5.4-mini. gpt-4o won: 100% pass rate at 2.9 s, versus 5.2 s for gpt-5.5 and 13.7 s for gpt-5-mini. The smaller models failed exactly at \"confirm and book\".",
              es: "gpt-4o, gpt-5.5, gpt-5-mini, gpt-4.1 y gpt-5.4-mini. Quedó gpt-4o: 100% de aprobación con 2,9 s, contra 5,2 s de gpt-5.5 y 13,7 s de gpt-5-mini. Los modelos más chicos fallaban justo en \"confirmar y agendar\".",
              jp: "gpt-4o、gpt-5.5、gpt-5-mini、gpt-4.1、gpt-5.4-miniを比較。採用はgpt-4o：合格率100%で2.9秒。gpt-5.5は5.2秒、gpt-5-miniは13.7秒だった。小さいモデルはまさに「確認して予約する」で失敗していた。",
              fr: "gpt-4o, gpt-5.5, gpt-5-mini, gpt-4.1 et gpt-5.4-mini. gpt-4o l'a emporté : 100 % de réussite en 2,9 s, contre 5,2 s pour gpt-5.5 et 13,7 s pour gpt-5-mini. Les petits modèles échouaient justement sur « confirmer et réserver ».",
            },
          },
          {
            title: { pt: "Portão antes do deploy", en: "A gate before deploy", es: "Compuerta antes del deploy", jp: "デプロイ前のゲート", fr: "Un portail avant le déploiement" },
            text: {
              pt: "Toda mudança de prompt ou de ferramenta passa pela bateria antes de ir para produção. Uma refatoração derrubou a aprovação para 87%, foi diagnosticada e voltou a 97%.",
              en: "Every prompt or tool change runs the suite before reaching production. One refactor dropped the pass rate to 87%; it was diagnosed and brought back to 97%.",
              es: "Todo cambio de prompt o de herramienta pasa por la batería antes de ir a producción. Una refactorización bajó la aprobación a 87%, se diagnosticó y volvió a 97%.",
              jp: "プロンプトやツールの変更はすべて、本番前に評価スイートを通す。あるリファクタリングで合格率が87%に落ちたが、原因を特定して97%に戻した。",
              fr: "Tout changement de prompt ou d'outil passe par la batterie avant la production. Un refactoring a fait chuter la réussite à 87 % ; il a été diagnostiqué et ramené à 97 %.",
            },
          },
        ],
      },
      {
        title: { pt: "Custo e performance de LLM", en: "LLM cost and performance", es: "Costo y performance de LLM", jp: "LLMのコストとパフォーマンス", fr: "Coût et performance des LLM" },
        bullets: [
          {
            title: { pt: "Telemetria por chamada", en: "Per-call telemetry", es: "Telemetría por llamada", jp: "呼び出し単位のテレメトリ", fr: "Télémétrie par appel" },
            text: {
              pt: "Tokens de entrada, saída e cache e custo em dólar de cada chamada, com dashboard interno por clínica e por origem.",
              en: "Input, output and cached tokens plus USD cost for every call, with an internal dashboard by clinic and by source.",
              es: "Tokens de entrada, salida y caché y costo en dólares de cada llamada, con dashboard interno por clínica y por origen.",
              jp: "呼び出しごとに入力・出力・キャッシュのトークン数と米ドル建てコストを記録し、医院別・発生元別の社内ダッシュボードで可視化。",
              fr: "Tokens d'entrée, de sortie et en cache, et coût en dollars de chaque appel, avec un tableau de bord interne par clinique et par origine.",
            },
          },
          {
            title: { pt: "Prompt caching", en: "Prompt caching", es: "Prompt caching", jp: "プロンプトキャッシュ", fr: "Prompt caching" },
            text: {
              pt: "Prefixo estável separado do contexto variável, com chave de cache por clínica. A entrada em cache subiu de ~5% para 80–96%, e o custo médio por resposta caiu de US$ 0,073 para US$ 0,036 na bateria.",
              en: "A stable prefix kept apart from variable context, with a per-clinic cache key. Cached input went from ~5% to 80–96%, and average cost per response fell from US$0.073 to US$0.036 on the suite.",
              es: "Prefijo estable separado del contexto variable, con clave de caché por clínica. La entrada en caché subió de ~5% a 80–96%, y el costo medio por respuesta bajó de US$ 0,073 a US$ 0,036 en la batería.",
              jp: "安定したプレフィックスを可変コンテキストから分離し、医院ごとのキャッシュキーを設定。キャッシュ済み入力は約5%から80〜96%に上がり、評価スイートでの応答あたり平均コストは0.073米ドルから0.036米ドルに下がった。",
              fr: "Un préfixe stable séparé du contexte variable, avec une clé de cache par clinique. L'entrée en cache est passée de ~5 % à 80–96 %, et le coût moyen par réponse de 0,073 à 0,036 US$ sur la batterie.",
            },
          },
          {
            title: { pt: "Menos passos por resposta", en: "Fewer steps per response", es: "Menos pasos por respuesta", jp: "応答あたりのステップ削減", fr: "Moins d'étapes par réponse" },
            text: {
              pt: "O contexto do contato e dos pets já vai na mensagem, então o agente não gasta chamadas de ferramenta para descobrir quem é o tutor.",
              en: "The contact's and pets' context ships with the message, so the agent doesn't spend tool calls figuring out who the owner is.",
              es: "El contexto del contacto y de las mascotas ya va en el mensaje, así el agente no gasta llamadas de herramienta para averiguar quién es el tutor.",
              jp: "連絡先とペットの情報をメッセージに含めて渡すため、エージェントは飼い主を特定するためにツールを呼ぶ必要がない。",
              fr: "Le contexte du contact et des animaux est joint au message : l'agent ne dépense pas d'appels d'outil pour savoir qui est le propriétaire.",
            },
          },
        ],
      },
      {
        title: { pt: "Copiloto interno e outras capacidades", en: "Internal copilot and more", es: "Copiloto interno y otras capacidades", jp: "社内コパイロットとその他の機能", fr: "Copilote interne et autres capacités" },
        bullets: [
          {
            title: { pt: "Assistente Vox", en: "Vox Assistant", es: "Asistente Vox", jp: "Voxアシスタント", fr: "Assistant Vox" },
            text: {
              pt: "Copiloto da equipe com 13 ferramentas de leitura e escrita (relatórios, agenda, cadastro). Escrita exige confirmação em duas etapas com código, o que evita cadastro duplicado e dado alucinado.",
              en: "A staff copilot with 13 read and write tools (reports, schedule, registration). Writes require two-step confirmation with a code, which prevents duplicate records and hallucinated data.",
              es: "Copiloto del equipo con 13 herramientas de lectura y escritura (reportes, agenda, registro). La escritura exige confirmación en dos pasos con código, lo que evita registros duplicados y datos alucinados.",
              jp: "スタッフ向けコパイロット。読み書き可能なツール13個（レポート、予約、登録）。書き込みにはコード付きの2段階確認が必要で、重複登録や幻覚データを防ぐ。",
              fr: "Un copilote pour l'équipe avec 13 outils de lecture et d'écriture (rapports, agenda, inscriptions). L'écriture exige une confirmation en deux étapes avec code, ce qui évite les doublons et les données hallucinées.",
            },
          },
          {
            text: {
              pt: "Transcrição de áudio do WhatsApp (Whisper) no worker de mensageria, geração de imagens de marketing com a marca da clínica e uma base de conhecimento gerada a partir do catálogo, classificando mais de 500 serviços por clínica.",
              en: "WhatsApp audio transcription (Whisper) in the messaging worker, marketing image generation with the clinic's branding, and a knowledge base generated from the catalog, classifying 500+ services per clinic.",
              es: "Transcripción de audio de WhatsApp (Whisper) en el worker de mensajería, generación de imágenes de marketing con la marca de la clínica y una base de conocimiento generada desde el catálogo, clasificando más de 500 servicios por clínica.",
              jp: "メッセージングワーカーでのWhatsApp音声の文字起こし（Whisper）、医院ブランドを入れたマーケティング画像の生成、カタログから自動生成するナレッジベース（医院あたり500以上のサービスを分類）。",
              fr: "Transcription des audios WhatsApp (Whisper) dans le worker de messagerie, génération d'images marketing aux couleurs de la clinique et base de connaissances générée à partir du catalogue, avec plus de 500 services classés par clinique.",
            },
          },
        ],
      },
    ] satisfies CaseSection[],
  },

  product: {
    title: { pt: "Product Engineering", en: "Product Engineering", es: "Product Engineering", jp: "Product Engineering", fr: "Product Engineering" },
    intro: {
      pt: "Um ERP vertical completo, construído e operado por uma pessoa, do discovery com o cliente até o deploy e a migração de dados.",
      en: "A complete vertical ERP, built and run by one person, from customer discovery to deploy and data migration.",
      es: "Un ERP vertical completo, construido y operado por una persona, del discovery con el cliente al deploy y la migración de datos.",
      jp: "顧客ヒアリングからデプロイ、データ移行まで、1人で構築・運用するフル機能のバーティカルERP。",
      fr: "Un ERP vertical complet, construit et opéré par une seule personne, de la découverte client au déploiement et à la migration des données.",
    },
    areas: [
      {
        area: { pt: "Clínico", en: "Clinical", es: "Clínico", jp: "診療", fr: "Clinique" },
        built: { pt: "Prontuário, prescrição com assinatura digital (ZapSign) e hash de integridade, receituário controlado (Portaria 344), vacinas, exames, retornos e internação.", en: "Medical records, prescriptions with digital signature (ZapSign) and integrity hash, controlled-drug prescriptions (Brazil's Ordinance 344), vaccines, exams, follow-ups and inpatient care.", es: "Historia clínica, receta con firma digital (ZapSign) y hash de integridad, receta controlada (Portaria 344), vacunas, exámenes, controles e internación.", jp: "カルテ、電子署名（ZapSign）と整合性ハッシュ付き処方箋、規制薬物の処方（Portaria 344）、ワクチン、検査、再診、入院管理。", fr: "Dossier médical, ordonnance avec signature électronique (ZapSign) et hash d'intégrité, ordonnances de produits contrôlés (Portaria 344), vaccins, examens, suivis et hospitalisation." },
      },
      {
        area: { pt: "Agenda e vendas", en: "Scheduling and sales", es: "Agenda y ventas", jp: "予約と販売", fr: "Agenda et ventes" },
        built: { pt: "Agenda multiprofissional, comanda, PDV com leitor de código de barras e balança, orçamentos, pacotes, recorrência e comissões.", en: "Multi-provider schedule, tabs, POS with barcode scanner and scale, quotes, packages, recurrence and commissions.", es: "Agenda multiprofesional, comanda, PDV con lector de código de barras y balanza, presupuestos, paquetes, recurrencia y comisiones.", jp: "複数スタッフの予約管理、伝票、バーコードリーダーと計量器対応のPOS、見積、パッケージ、定期利用、歩合。", fr: "Agenda multi-praticiens, notes, caisse avec lecteur de code-barres et balance, devis, forfaits, récurrence et commissions." },
      },
      {
        area: { pt: "Financeiro", en: "Finance", es: "Finanzas", jp: "会計", fr: "Finance" },
        built: { pt: "Livro-caixa com alocação de pagamentos, contas a pagar e a receber, controle de caixa, DRE e 11 relatórios gerenciais.", en: "A ledger with payment allocation, payables and receivables, cash control, P&L and 11 management reports.", es: "Libro de caja con asignación de pagos, cuentas por pagar y cobrar, control de caja, estado de resultados y 11 reportes de gestión.", jp: "入金配分付きの台帳、買掛金・売掛金、レジ管理、損益計算書、11種類の管理レポート。", fr: "Grand livre avec affectation des paiements, comptes fournisseurs et clients, contrôle de caisse, compte de résultat et 11 rapports de gestion." },
      },
      {
        area: { pt: "Estoque e fiscal", en: "Inventory and tax", es: "Inventario y fiscal", jp: "在庫と税務", fr: "Stock et fiscalité" },
        built: { pt: "Lotes com validade (FEFO), granel e fracionado, entrada por XML de NF-e, NFC-e/NFS-e/NF-e e captura de notas de fornecedores na SEFAZ.", en: "Lots with expiry dates (FEFO), bulk and fractional products, NF-e XML intake, Brazilian e-invoicing (NFC-e/NFS-e/NF-e) and supplier invoice capture from SEFAZ.", es: "Lotes con vencimiento (FEFO), granel y fraccionado, ingreso por XML de NF-e, NFC-e/NFS-e/NF-e y captura de facturas de proveedores en la SEFAZ.", jp: "使用期限付きロット（FEFO）、量り売り・分割販売、NF-e XMLによる入荷、ブラジルの電子インボイス（NFC-e/NFS-e/NF-e）、SEFAZからの仕入先インボイス取得。", fr: "Lots avec date de péremption (FEFO), vrac et fractionné, entrée par XML de NF-e, facturation électronique brésilienne (NFC-e/NFS-e/NF-e) et récupération des factures fournisseurs auprès de la SEFAZ." },
      },
      {
        area: { pt: "WhatsApp e billing", en: "WhatsApp and billing", es: "WhatsApp y billing", jp: "WhatsAppと課金", fr: "WhatsApp et facturation" },
        built: { pt: "Dois provedores de WhatsApp (worker Baileys e Meta Cloud API, Tech Provider aprovado), inbox da equipe e lembretes por fila. Assinatura na Stripe com cartão e Pix Automático e webhooks idempotentes.", en: "Two WhatsApp providers (Baileys worker and Meta Cloud API, approved Tech Provider), a team inbox and queued reminders. Stripe subscriptions with card and Pix Automático, with idempotent webhooks.", es: "Dos proveedores de WhatsApp (worker Baileys y Meta Cloud API, Tech Provider aprobado), inbox del equipo y recordatorios por cola. Suscripción en Stripe con tarjeta y Pix Automático y webhooks idempotentes.", jp: "2つのWhatsAppプロバイダー（Baileysワーカーと、Tech Provider承認済みのMeta Cloud API）、チーム用インボックス、キューによるリマインダー。カードとPix Automáticoに対応したStripeのサブスクリプションと冪等なWebhook。", fr: "Deux fournisseurs WhatsApp (worker Baileys et Meta Cloud API, Tech Provider approuvé), une inbox d'équipe et des rappels en file. Abonnement Stripe par carte et Pix Automático, avec des webhooks idempotents." },
      },
      {
        area: { pt: "Plataforma", en: "Platform", es: "Plataforma", jp: "プラットフォーム", fr: "Plateforme" },
        built: { pt: "Multi-tenant com RLS, matriz e filiais (catálogo clonado, relatórios consolidados, transferência de estoque), cargos por capacidade, notificações com push e LGPD.", en: "Multi-tenant with RLS, headquarters and branches (cloned catalog, consolidated reports, stock transfers), capability-based roles, push notifications and LGPD compliance.", es: "Multi-tenant con RLS, casa matriz y sucursales (catálogo clonado, reportes consolidados, transferencia de inventario), roles por capacidad, notificaciones push y LGPD.", jp: "RLSによるマルチテナント、本店と支店（カタログ複製、統合レポート、在庫移動）、権限ベースのロール、プッシュ通知、LGPD対応。", fr: "Multi-tenant avec RLS, siège et succursales (catalogue cloné, rapports consolidés, transferts de stock), rôles par capacité, notifications push et conformité LGPD." },
      },
    ],
  },

  migration: {
    title: { pt: "Migração de dados de 7 concorrentes", en: "Migrating data from 7 competitors", es: "Migración de datos de 7 competidores", jp: "競合7社からのデータ移行", fr: "Migrer les données de 7 concurrents" },
    text: {
      pt: "Clientes vieram de SimplesVet, Vetsmart, NuvemVet, Peti9, OnePet, Vetus e PDVX, a partir de dumps MySQL, CSV, APIs e scraping autenticado. São 39,6 mil IDs legados mapeados, com scripts idempotentes (dry-run, amostra, apply e revert) e conciliação de saldos contra o sistema de origem. Uma loja inteira, com 6.064 vendas, 593 produtos e saldo de estoque, foi importada em um dia.",
      en: "Customers came from SimplesVet, Vetsmart, NuvemVet, Peti9, OnePet, Vetus and PDVX, via MySQL dumps, CSV, APIs and authenticated scraping. 39.6k legacy IDs mapped, with idempotent scripts (dry-run, sample, apply and revert) and balance reconciliation against the source system. A whole store — 6,064 sales, 593 products and its stock balance — was imported in one day.",
      es: "Los clientes vinieron de SimplesVet, Vetsmart, NuvemVet, Peti9, OnePet, Vetus y PDVX, a partir de dumps MySQL, CSV, APIs y scraping autenticado. Son 39,6 mil IDs legados mapeados, con scripts idempotentes (dry-run, muestra, apply y revert) y conciliación de saldos contra el sistema de origen. Una tienda entera, con 6.064 ventas, 593 productos y saldo de inventario, se importó en un día.",
      jp: "SimplesVet、Vetsmart、NuvemVet、Peti9、OnePet、Vetus、PDVXから、MySQLダンプ、CSV、API、認証付きスクレイピングで顧客データを移行。レガシーID 3.96万件をマッピングし、冪等なスクリプト（dry-run、サンプル、apply、revert）と移行元との残高照合を行った。販売6,064件、商品593点、在庫残高を含む1店舗分を1日で取り込んだ例もある。",
      fr: "Les clients venaient de SimplesVet, Vetsmart, NuvemVet, Peti9, OnePet, Vetus et PDVX, via des dumps MySQL, du CSV, des APIs et du scraping authentifié. 39,6 k IDs historiques mappés, avec des scripts idempotents (dry-run, échantillon, apply et revert) et un rapprochement des soldes avec le système d'origine. Un magasin entier — 6 064 ventes, 593 produits et son stock — a été importé en une journée.",
    },
  },

  howIWork: {
    title: { pt: "Como eu trabalho", en: "How I work", es: "Cómo trabajo", jp: "仕事の進め方", fr: "Ma façon de travailler" },
    bullets: [
      {
        title: { pt: "Do pedido ao deploy no mesmo dia", en: "Request to deploy the same day", es: "Del pedido al deploy el mismo día", jp: "依頼からデプロイまで同日中に", fr: "De la demande au déploiement le jour même" },
        text: {
          pt: "Recebo o feedback por WhatsApp e áudio, reproduzo com dados reais e entrego um PR com teste e migration aplicada antes do deploy. Um relatório que \"não batia\" foi rastreado até um filtro de data com fim exclusivo e corrigido nos 17 relatórios.",
          en: "I get feedback over WhatsApp and voice notes, reproduce it with real data and ship a PR with a test and the migration applied before deploy. A report that \"didn't add up\" was traced to a date filter with an exclusive end and fixed across all 17 reports.",
          es: "Recibo el feedback por WhatsApp y audio, lo reproduzco con datos reales y entrego un PR con test y migration aplicada antes del deploy. Un reporte que \"no cuadraba\" se rastreó hasta un filtro de fecha con fin exclusivo y se corrigió en los 17 reportes.",
          jp: "WhatsAppのメッセージや音声でフィードバックを受け、実データで再現し、テストと適用済みマイグレーション付きのPRをデプロイ前に出す。「数字が合わない」レポートは終端を含まない日付フィルタが原因と突き止め、17本すべてのレポートで修正した。",
          fr: "Je reçois les retours par WhatsApp et messages vocaux, je reproduis avec des données réelles et je livre une PR avec test et migration appliquée avant le déploiement. Un rapport qui « ne tombait pas juste » a été remonté jusqu'à un filtre de date à borne exclusive, corrigé dans les 17 rapports.",
        },
      },
      {
        title: { pt: "Qualidade como rotina", en: "Quality as routine", es: "Calidad como rutina", jp: "品質を日常に", fr: "La qualité comme routine" },
        text: {
          pt: "2.396 testes, testes de drift entre schema e código, typecheck e lint no CI, Dependabot e regra de negócio em módulos puros e testáveis.",
          en: "2,396 tests, drift tests between schema and code, typecheck and lint in CI, Dependabot, and business logic in pure, testable modules.",
          es: "2.396 tests, tests de drift entre schema y código, typecheck y lint en CI, Dependabot y lógica de negocio en módulos puros y testeables.",
          jp: "2,396件のテスト、スキーマとコードのドリフトテスト、CIでの型チェックとlint、Dependabot、純粋でテスト可能なモジュールに分離した業務ロジック。",
          fr: "2 396 tests, des tests de dérive entre schéma et code, typecheck et lint en CI, Dependabot, et la logique métier dans des modules purs et testables.",
        },
      },
      {
        title: { pt: "Um time de uma pessoa, com agentes", en: "A one-person team, with agents", es: "Un equipo de una persona, con agentes", jp: "エージェントと組む1人チーム", fr: "Une équipe d'une personne, avec des agents" },
        text: {
          pt: "Uso agentes de código (Claude Code) em paralelo, em worktrees isoladas, com revisão e integração minhas. Foi isso que permitiu o volume de um time sendo uma pessoa só.",
          en: "I run coding agents (Claude Code) in parallel in isolated worktrees, reviewing and integrating their work myself. That's what made a team's output possible as one person.",
          es: "Uso agentes de código (Claude Code) en paralelo, en worktrees aislados, con revisión e integración mías. Eso es lo que permitió el volumen de un equipo siendo una sola persona.",
          jp: "コーディングエージェント（Claude Code）を独立したworktreeで並列に動かし、レビューと統合は自分で行う。それが1人でチーム並みのアウトプットを出せた理由だ。",
          fr: "J'utilise des agents de code (Claude Code) en parallèle dans des worktrees isolés, avec relecture et intégration de ma part. C'est ce qui a permis le volume d'une équipe en étant seul.",
        },
      },
    ],
  },

  stack: [
    "TypeScript",
    "Next.js 16",
    "React",
    "Tailwind + shadcn/ui",
    "Supabase Postgres",
    "RLS",
    "pgvector",
    "Prisma 7",
    "Vercel (Fluid Compute)",
    "Vercel AI SDK 7",
    "OpenAI (gpt-4o, embeddings, Whisper)",
    "Baileys (Render)",
    "Meta WhatsApp Cloud API",
    "Stripe + Pix Automático",
    "Resend + React Email",
    "Vitest",
    "GitHub Actions",
  ],

  labels: {
    back: { pt: "Voltar aos projetos", en: "Back to projects", es: "Volver a proyectos", jp: "プロジェクト一覧へ戻る", fr: "Retour aux projets" },
    numbers: { pt: "Em números", en: "By the numbers", es: "En números", jp: "数字で見る", fr: "En chiffres" },
    screenshots: { pt: "A plataforma", en: "The platform", es: "La plataforma", jp: "プラットフォーム", fr: "La plateforme" },
    stack: { pt: "Stack", en: "Stack", es: "Stack", jp: "技術スタック", fr: "Stack" },
    ask: { pt: "Perguntar ao agente sobre a Vox", en: "Ask the agent about Vox", es: "Preguntar al agente sobre Vox", jp: "Voxについてエージェントに聞く", fr: "Interroger l'agent sur Vox" },
    askQuestion: { pt: "Como funcionam os evals do agente da Vox?", en: "How do the Vox agent's evals work?", es: "¿Cómo funcionan los evals del agente de Vox?", jp: "Voxエージェントの評価はどのように行われていますか？", fr: "Comment fonctionnent les evals de l'agent de Vox ?" },
    visit: { pt: "Acessar a Vox", en: "Visit Vox", es: "Visitar Vox", jp: "Voxを見る", fr: "Visiter Vox" },
    earlier: { pt: "Case anterior (abr/2026): migração Express → NestJS", en: "Earlier case (Apr 2026): Express → NestJS migration", es: "Case anterior (abr/2026): migración Express → NestJS", jp: "以前のケース（2026年4月）：Express → NestJS移行", fr: "Étude précédente (avr. 2026) : migration Express → NestJS" },
  },
}

/** Texto corrido do case num locale, seção por seção, para o corpus do agente. */
export function voxCaseSections(locale: Locale): { heading: string; body: string }[] {
  const c = voxCase
  const bullets = (items: { title?: L; text: L }[]) =>
    items.map((b) => `- ${b.title ? `${b.title[locale]}: ` : ""}${b.text[locale]}`).join("\n")
  return [
    {
      heading: c.labels.numbers[locale],
      body: [
        c.subtitle[locale],
        c.role[locale],
        c.snapshot[locale],
        ...c.statGroups.map((g) => `${g.title[locale]}:\n${g.stats.map((s) => `- ${s.value[locale]} ${s.label[locale]}`).join("\n")}`),
      ].join("\n\n"),
    },
    { heading: c.problem.title[locale], body: c.problem.paragraphs.map((p) => p[locale]).join("\n\n") },
    {
      heading: c.architecture.title[locale],
      body: [
        c.architecture.intro[locale],
        ...(["channels", "core", "data"] as const).map(
          (k) => `${c.architecture[k][locale]}: ${c.architecture.nodes[k].map((n) => `${n.name} (${n.detail[locale]})`).join("; ")}`,
        ),
        `${c.architecture.integrations[locale]}: ${c.architecture.nodes.integrations.join(", ")}`,
      ].join("\n"),
    },
    ...c.ai.sections.map((s) => ({
      heading: `${c.ai.title[locale]} — ${s.title[locale]}`,
      body: [s.intro?.[locale], bullets(s.bullets)].filter(Boolean).join("\n\n"),
    })),
    {
      heading: c.product.title[locale],
      body: [c.product.intro[locale], ...c.product.areas.map((a) => `- ${a.area[locale]}: ${a.built[locale]}`)].join("\n"),
    },
    { heading: c.migration.title[locale], body: c.migration.text[locale] },
    { heading: c.howIWork.title[locale], body: bullets(c.howIWork.bullets) },
    { heading: c.labels.stack[locale], body: c.stack.join(", ") },
  ]
}
