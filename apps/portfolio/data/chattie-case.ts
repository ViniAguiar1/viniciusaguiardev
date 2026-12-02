import type { Locale } from "@repo/i18n"

// Case da Chattie: 30 dias de entregas (03/11 a 02/12/2026), levantados do
// histórico de PRs e commits. Números da plataforma somam produção e stage
// (que também atende clientes). Nomes de clientes omitidos. Não enquadrar
// nada como "hotfix": as correções aparecem como investigação de causa raiz.

type L = Record<Locale, string>
const same = (v: string): L => ({ pt: v, en: v, es: v, jp: v, fr: v })

export const CHATTIE_SNAPSHOT_DATE = "2026-12-02"

export const chattieCase = {
  metaTitle: {
    pt: "Chattie — IA que prospecta no LinkedIn em nome de 200+ empresas",
    en: "Chattie — AI that prospects on LinkedIn for 200+ companies",
    es: "Chattie — IA que prospecta en LinkedIn por 200+ empresas",
    jp: "Chattie — 200社以上に代わってLinkedInで営業するAI",
    fr: "Chattie — une IA qui prospecte sur LinkedIn pour 200+ entreprises",
  },
  metaDescription: {
    pt: "30 dias de entregas no Chattie, um AI SDR: custo de IA por cliente, revisão humana, mitigação de prompt injection, integrações de agenda e CRM, e investigação de causa raiz com dados de produção.",
    en: "30 days of delivery at Chattie, an AI SDR: per-customer AI cost, human review, prompt-injection mitigation, calendar and CRM integrations, and root-cause investigation with production data.",
    es: "30 días de entregas en Chattie, un AI SDR: costo de IA por cliente, revisión humana, mitigación de prompt injection, integraciones de agenda y CRM, e investigación de causa raíz con datos de producción.",
    jp: "AI SDRであるChattieでの30日間の成果：顧客別のAIコスト、人によるレビュー、プロンプトインジェクション対策、カレンダー・CRM連携、本番データによる根本原因調査。",
    fr: "30 jours de livraisons chez Chattie, un AI SDR : coût IA par client, relecture humaine, mitigation du prompt injection, intégrations agenda et CRM, et recherche de cause racine sur données de production.",
  },
  badge: { pt: "Em produção", en: "In production", es: "En producción", jp: "本番稼働中", fr: "En production" },
  subtitle: {
    pt: "SaaS B2B de prospecção no LinkedIn com IA: um \"AI SDR\" que escreve e envia mensagens em nome do cliente.",
    en: "A B2B SaaS for LinkedIn prospecting with AI: an \"AI SDR\" that writes and sends messages on the customer's behalf.",
    es: "SaaS B2B de prospección en LinkedIn con IA: un \"AI SDR\" que escribe y envía mensajes en nombre del cliente.",
    jp: "AIでLinkedIn営業を行うB2B SaaS。顧客に代わってメッセージを書き、送信する「AI SDR」。",
    fr: "Un SaaS B2B de prospection LinkedIn avec IA : un « AI SDR » qui rédige et envoie des messages au nom du client.",
  },
  role: {
    pt: "Product Engineer · Applied AI. De ponta a ponta: investigar com dados de produção, desenhar, implementar no Next.js e no Postgres, cuidar do prompt e do custo de IA, testar e acompanhar até o cliente usar. Período: 03/11 a 02/12/2026.",
    en: "Product Engineer · Applied AI. End to end: investigate with production data, design, build in Next.js and Postgres, own the prompt and the AI cost, test, and follow through until customers use it. Period: Nov 3 – Dec 2, 2026.",
    es: "Product Engineer · Applied AI. De punta a punta: investigar con datos de producción, diseñar, implementar en Next.js y Postgres, cuidar el prompt y el costo de IA, probar y acompañar hasta que el cliente lo use. Período: 03/11 al 02/12/2026.",
    jp: "Product Engineer・Applied AI。本番データでの調査、設計、Next.jsとPostgresでの実装、プロンプトとAIコストの管理、テスト、顧客が使い始めるまでの見届けまで一貫して担当。期間：2026年11月3日〜12月2日。",
    fr: "Product Engineer · Applied AI. De bout en bout : enquêter sur les données de production, concevoir, implémenter en Next.js et Postgres, gérer le prompt et le coût IA, tester et suivre jusqu'à l'usage client. Période : du 3/11 au 2/12/2026.",
  },
  snapshot: {
    pt: "Números de 02/12/2026, somando produção e stage (que também atende clientes), últimos 30 dias quando não indicado. Levantados do histórico de PRs e commits; nomes de clientes omitidos.",
    en: "Figures as of Dec 2, 2026, combining production and stage (which also serves customers), last 30 days unless noted. Taken from the PR and commit history; customer names omitted.",
    es: "Números del 02/12/2026, sumando producción y stage (que también atiende clientes), últimos 30 días salvo indicación. Tomados del historial de PRs y commits; nombres de clientes omitidos.",
    jp: "2026年12月2日時点。本番とステージ（こちらも顧客が利用）の合計で、特記がない限り直近30日。PRとコミット履歴から集計し、顧客名は伏せている。",
    fr: "Chiffres au 2/12/2026, production et stage cumulés (le stage sert aussi des clients), 30 derniers jours sauf mention contraire. Issus de l'historique des PR et commits ; noms de clients omis.",
  },
  statGroups: [
    {
      title: { pt: "A plataforma", en: "The platform", es: "La plataforma", jp: "プラットフォーム", fr: "La plateforme" },
      stats: [
        { value: same("200+"), label: { pt: "empresas pagantes · 2,5 mil workspaces ativos", en: "paying companies · 2.5k active workspaces", es: "empresas que pagan · 2,5 mil workspaces activos", jp: "有料企業・アクティブなワークスペース2,500", fr: "entreprises payantes · 2 500 workspaces actifs" } },
        { value: { pt: "85 mil", en: "85k", es: "85 mil", jp: "8.5万", fr: "85 k" }, label: { pt: "mensagens enviadas em 30 dias (pico de 5,5 mil num dia)", en: "messages sent in 30 days (peak of 5.5k in a day)", es: "mensajes enviados en 30 días (pico de 5,5 mil en un día)", jp: "30日間の送信メッセージ数（1日の最大5,500）", fr: "messages envoyés en 30 jours (pic de 5 500 en un jour)" } },
        { value: { pt: "91%", en: "91%", es: "91%", jp: "91%", fr: "91 %" }, label: { pt: "dessas mensagens escritas pela IA", en: "of those messages written by the AI", es: "de esos mensajes escritos por la IA", jp: "そのうちAIが書いたメッセージの割合", fr: "de ces messages rédigés par l'IA" } },
        { value: { pt: "52,8 mil", en: "52.8k", es: "52,8 mil", jp: "5.28万", fr: "52,8 k" }, label: { pt: "convites de conexão em 30 dias, 63% aceitos", en: "connection invites in 30 days, 63% accepted", es: "invitaciones de conexión en 30 días, 63% aceptadas", jp: "30日間の接続リクエスト（承諾率63%）", fr: "invitations de connexion en 30 jours, 63 % acceptées" } },
        { value: { pt: "4,3 mil", en: "4.3k", es: "4,3 mil", jp: "4,300", fr: "4 300" }, label: { pt: "conversas em que a IA levou o lead até o agendamento (desde o início)", en: "conversations where the AI took the lead to booking (all time)", es: "conversaciones en que la IA llevó al lead hasta el agendamiento (desde el inicio)", jp: "AIがリードを予約まで導いた会話（累計）", fr: "conversations où l'IA a mené le lead jusqu'à la prise de rendez-vous (depuis le début)" } },
        { value: same("130+"), label: { pt: "reuniões marcadas direto na agenda pelas integrações que entreguei", en: "meetings booked straight into calendars via the integrations I shipped", es: "reuniones agendadas directo en el calendario con las integraciones que entregué", jp: "私が実装した連携経由でカレンダーに直接入った商談", fr: "réunions inscrites directement à l'agenda via les intégrations que j'ai livrées" } },
      ],
    },
    {
      title: { pt: "Minhas entregas em 30 dias", en: "My delivery in 30 days", es: "Mis entregas en 30 días", jp: "30日間の私の成果", fr: "Mes livraisons en 30 jours" },
      stats: [
        { value: same("42"), label: { pt: "PRs de entrega mergeados · 76 commits autorais", en: "delivery PRs merged · 76 authored commits", es: "PRs de entrega mergeados · 76 commits propios", jp: "マージした成果PR・自分のコミット76件", fr: "PR de livraison mergées · 76 commits signés" } },
        { value: same("13"), label: { pt: "features novas de ponta a ponta", en: "new end-to-end features", es: "features nuevas de punta a punta", jp: "エンドツーエンドの新機能", fr: "nouvelles fonctionnalités de bout en bout" } },
        { value: same("213"), label: { pt: "arquivos de teste tocados", en: "test files touched", es: "archivos de test tocados", jp: "変更したテストファイル", fr: "fichiers de test modifiés" } },
        { value: same("38"), label: { pt: "regras de negócio documentadas no mesmo PR do código", en: "business rules documented in the same PR as the code", es: "reglas de negocio documentadas en el mismo PR del código", jp: "コードと同じPRで文書化した業務ルール", fr: "règles métier documentées dans la même PR que le code" } },
        { value: same("15"), label: { pt: "migrations, todas expand/contract", en: "migrations, all expand/contract", es: "migrations, todas expand/contract", jp: "マイグレーション（すべてexpand/contract）", fr: "migrations, toutes en expand/contract" } },
        { value: { pt: "0,9 s → 60 ms", en: "0.9 s → 60 ms", es: "0,9 s → 60 ms", jp: "0.9秒 → 60ms", fr: "0,9 s → 60 ms" }, label: { pt: "por clique na aba de conexões", en: "per click on the connections tab", es: "por clic en la pestaña de conexiones", jp: "接続タブのクリックあたり", fr: "par clic sur l'onglet connexions" } },
      ],
    },
  ],
  ai: {
    title: { pt: "IA em produção", en: "AI in production", es: "IA en producción", jp: "本番環境のAI", fr: "L'IA en production" },
    intro: {
      pt: "A IA do Chattie escreve e envia mensagens em nome do cliente. O que mais pesou: ela receber o contexto certo, o humano poder revisar antes do envio, a entrada externa ser tratada como dado e o custo ser medido por cliente.",
      en: "Chattie's AI writes and sends messages on the customer's behalf. What mattered most: giving it the right context, letting a human review before sending, treating external input as data, and measuring cost per customer.",
      es: "La IA de Chattie escribe y envía mensajes en nombre del cliente. Lo que más pesó: que reciba el contexto correcto, que el humano pueda revisar antes del envío, tratar la entrada externa como dato y medir el costo por cliente.",
      jp: "ChattieのAIは顧客に代わってメッセージを書き、送信する。重要だったのは、適切なコンテキストを渡すこと、送信前に人がレビューできること、外部入力をデータとして扱うこと、そして顧客ごとにコストを測ることだった。",
      fr: "L'IA de Chattie rédige et envoie des messages au nom du client. Ce qui a le plus compté : lui donner le bon contexte, permettre une relecture humaine avant l'envoi, traiter l'entrée externe comme une donnée et mesurer le coût par client.",
    },
    cards: [
      {
        title: { pt: "Custo de IA por cliente e por feature", en: "AI cost per customer and per feature", es: "Costo de IA por cliente y por feature", jp: "顧客別・機能別のAIコスト", fr: "Coût IA par client et par fonctionnalité" },
        text: {
          pt: "A maioria das chamadas ao modelo gravava consumo sem identificar a conta. A atribuição virou obrigatória, e um teste estrutural reprova o PR se surgir chamada sem feature ou conta. Os cabeçalhos internos saem antes do provedor, e um relatório lista as contas de maior custo em USD e tokens para o time de negócio.",
          en: "Most model calls recorded usage without identifying the account. Attribution became mandatory, and a structural test fails the PR if a call shows up without a feature or account. Internal headers are stripped before the provider, and a report lists the costliest accounts in USD and tokens for the business team.",
          es: "La mayoría de las llamadas al modelo registraba consumo sin identificar la cuenta. La atribución pasó a ser obligatoria, y un test estructural reprueba el PR si aparece una llamada sin feature o cuenta. Los headers internos se quitan antes del proveedor, y un reporte lista las cuentas de mayor costo en USD y tokens para el equipo de negocio.",
          jp: "モデル呼び出しの大半が、アカウントを特定せずに使用量を記録していた。帰属情報を必須にし、機能やアカウントのない呼び出しが現れたらPRを落とす構造テストを追加。内部ヘッダーはプロバイダーに届く前に除去し、コストの大きいアカウントをUSDとトークンで一覧するレポートをビジネスチームに用意した。",
          fr: "La plupart des appels au modèle enregistraient la consommation sans identifier le compte. L'attribution est devenue obligatoire, et un test structurel fait échouer la PR si un appel apparaît sans fonctionnalité ni compte. Les en-têtes internes sont retirés avant le fournisseur, et un rapport liste les comptes les plus coûteux en USD et en tokens pour l'équipe business.",
        },
      },
      {
        title: { pt: "Revisão humana antes do envio", en: "Human review before sending", es: "Revisión humana antes del envío", jp: "送信前の人によるレビュー", fr: "Relecture humaine avant l'envoi" },
        text: {
          pt: "No modo copilot, a nota do convite escrita pela IA saía sem revisão. Agora vira rascunho no Inbox: aprovar, rejeitar, regenerar e editar mudam o estado do lead e devolvem o convite à fila do sequenciador, sem deixar rascunho órfão.",
          en: "In copilot mode, the AI-written invite note went out unreviewed. It now becomes a draft in the Inbox: approve, reject, regenerate and edit change the lead's state and return the invite to the sequencer queue, with no orphan drafts.",
          es: "En modo copilot, la nota de la invitación escrita por la IA salía sin revisión. Ahora se vuelve borrador en el Inbox: aprobar, rechazar, regenerar y editar cambian el estado del lead y devuelven la invitación a la cola del secuenciador, sin borradores huérfanos.",
          jp: "コパイロットモードでは、AIが書いた招待メモがレビューなしで送られていた。今はInboxの下書きになり、承認・却下・再生成・編集でリードの状態が変わって招待がシーケンサーのキューに戻る。孤立した下書きは残らない。",
          fr: "En mode copilot, la note d'invitation rédigée par l'IA partait sans relecture. Elle devient désormais un brouillon dans l'Inbox : approuver, rejeter, régénérer et modifier changent l'état du lead et remettent l'invitation dans la file du séquenceur, sans brouillon orphelin.",
        },
      },
      {
        title: { pt: "Prompt injection: conversa anterior como dado", en: "Prompt injection: past conversation as data", es: "Prompt injection: conversación anterior como dato", jp: "プロンプトインジェクション：過去の会話をデータとして扱う", fr: "Prompt injection : la conversation passée comme donnée" },
        text: {
          pt: "No recontato, a primeira mensagem recebe a conversa anterior como bloco cercado e saneado: uma linha, marcadores removidos, limite de tamanho, sem links. O opt-out continua valendo se o lead pediu para sair, foi ofensivo ou está com atendimento humano.",
          en: "On re-contact, the first message gets the previous conversation as a fenced, sanitized block: one line, markers removed, length-capped, no links. Opt-out still holds if the lead asked to leave, was abusive, or is with a human agent.",
          es: "En el recontacto, el primer mensaje recibe la conversación anterior como bloque cercado y saneado: una línea, marcadores quitados, límite de tamaño, sin links. El opt-out sigue valiendo si el lead pidió salir, fue ofensivo o está con atención humana.",
          jp: "再アプローチ時、最初のメッセージには過去の会話を囲い込み・サニタイズしたブロックとして渡す。1行にまとめ、マーカーを除去し、長さを制限し、リンクは含めない。リードが配信停止を求めた場合、攻撃的だった場合、人が対応中の場合はロックが維持される。",
          fr: "Lors d'une relance, le premier message reçoit la conversation précédente comme bloc délimité et assaini : une ligne, marqueurs retirés, longueur limitée, sans liens. L'opt-out reste valable si le lead a demandé à partir, a été insultant ou est pris en charge par un humain.",
        },
      },
      {
        title: { pt: "Semântica no prompt: status de carreira", en: "Semantics in the prompt: career status", es: "Semántica en el prompt: estado de carrera", jp: "プロンプトの意味づけ：キャリアステータス", fr: "Sémantique dans le prompt : statut de carrière" },
        text: {
          pt: "O LinkedIn grava \"Career Break\" e \"Open to Work\" no campo de empresa, e a IA tratava isso como nome de empresa. Um catálogo puro de status, com detecção pelo rótulo inteiro, dá a todos os prompts a mesma frase descritiva. Status novo é uma linha no catálogo.",
          en: "LinkedIn stores \"Career Break\" and \"Open to Work\" in the company field, and the AI treated them as company names. A pure status catalog, matching the whole label, gives every prompt the same descriptive phrase. A new status is one line in the catalog.",
          es: "LinkedIn guarda \"Career Break\" y \"Open to Work\" en el campo de empresa, y la IA lo trataba como nombre de empresa. Un catálogo puro de estados, con detección por la etiqueta completa, da a todos los prompts la misma frase descriptiva. Un estado nuevo es una línea en el catálogo.",
          jp: "LinkedInは「Career Break」や「Open to Work」を会社名の欄に保存し、AIはそれを会社名として扱っていた。ラベル全体で照合する純粋なステータスカタログを作り、すべてのプロンプトに同じ説明文を渡すようにした。新しいステータスはカタログに1行足すだけ。",
          fr: "LinkedIn stocke « Career Break » et « Open to Work » dans le champ entreprise, et l'IA les prenait pour des noms d'entreprise. Un catalogue pur de statuts, détectés sur le libellé entier, donne à tous les prompts la même phrase descriptive. Un nouveau statut tient en une ligne.",
        },
      },
    ],
    smallCards: [
      {
        title: { pt: "Agenda conversacional", en: "Conversational scheduling", es: "Agenda conversacional", jp: "会話型の日程調整", fr: "Prise de rendez-vous conversationnelle" },
        text: { pt: "Horários livres reais; e-mail só quando precisa do convite. Um classificador leve (Haiku) detecta remarcação e só age com confiança alta.", en: "Real free slots; email only when the invite needs it. A light classifier (Haiku) detects reschedules and acts only with high confidence.", es: "Horarios libres reales; e-mail solo cuando hace falta para la invitación. Un clasificador liviano (Haiku) detecta reprogramaciones y solo actúa con confianza alta.", jp: "実際の空き時間を提示し、メールアドレスは招待に必要なときだけ尋ねる。軽量な分類器（Haiku）がリスケ依頼を検出し、確信度が高いときだけ動く。", fr: "Vrais créneaux libres ; e-mail demandé seulement pour l'invitation. Un classifieur léger (Haiku) détecte les reprogrammations et n'agit qu'avec une confiance élevée." },
      },
      {
        title: { pt: "IA sob demanda, com custo explícito", en: "AI on demand, with explicit cost", es: "IA bajo demanda, con costo explícito", jp: "コストを明示したオンデマンドAI", fr: "IA à la demande, coût affiché" },
        text: { pt: "A prévia vem do índice, sem IA. A reordenação por IA (\"5 créditos\") roda só quando o usuário pede.", en: "The preview comes from the index, with no AI. AI re-ranking (\"5 credits\") runs only when the user asks.", es: "La vista previa viene del índice, sin IA. El reordenamiento por IA (\"5 créditos\") corre solo cuando el usuario lo pide.", jp: "プレビューはAIを使わずインデックスから出す。AIによる並べ替え（「5クレジット」）はユーザーが求めたときだけ実行する。", fr: "L'aperçu vient de l'index, sans IA. Le reclassement par IA (« 5 crédits ») ne tourne qu'à la demande." },
      },
      {
        title: { pt: "Prompts multilíngues", en: "Multilingual prompts", es: "Prompts multilingües", jp: "多言語プロンプト", fr: "Prompts multilingues" },
        text: { pt: "O extrator de estilo e o gerador de ICP tinham \"português\" fixo; agora recebem o idioma do usuário.", en: "The style extractor and ICP generator had \"Portuguese\" hard-coded; they now get the user's language.", es: "El extractor de estilo y el generador de ICP tenían \"portugués\" fijo; ahora reciben el idioma del usuario.", jp: "文体抽出とICP生成は「ポルトガル語」が固定だったが、今はユーザーの言語を受け取る。", fr: "L'extracteur de style et le générateur d'ICP avaient « portugais » en dur ; ils reçoivent désormais la langue de l'utilisateur." },
      },
      {
        title: { pt: "Busca de leads em linguagem natural", en: "Natural-language lead search", es: "Búsqueda de leads en lenguaje natural", jp: "自然言語でのリード検索", fr: "Recherche de leads en langage naturel" },
        text: { pt: "Lead Finder unificado, com ponte para o assistente e catálogo de 436 setores traduzido.", en: "A unified Lead Finder, bridged to the assistant, with a translated catalog of 436 industries.", es: "Lead Finder unificado, con puente al asistente y catálogo de 436 sectores traducido.", jp: "アシスタントと連携した統合Lead Finder。436業種のカタログを翻訳済み。", fr: "Un Lead Finder unifié, relié à l'assistant, avec un catalogue traduit de 436 secteurs." },
      },
    ],
  },
  product: {
    title: { pt: "Features de ponta a ponta", en: "End-to-end features", es: "Features de punta a punta", jp: "エンドツーエンドの機能", fr: "Fonctionnalités de bout en bout" },
    intro: {
      pt: "Cada feature saiu com migration expand-only, serviço, rota, tela, i18n em 4 idiomas, testes, feature flag quando fazia sentido e a regra de negócio documentada no mesmo PR.",
      en: "Each feature shipped with an expand-only migration, service, route, UI, i18n in 4 languages, tests, a feature flag where it made sense, and the business rule documented in the same PR.",
      es: "Cada feature salió con migration expand-only, servicio, ruta, pantalla, i18n en 4 idiomas, tests, feature flag cuando tenía sentido y la regla de negocio documentada en el mismo PR.",
      jp: "各機能はexpand-onlyのマイグレーション、サービス、ルート、画面、4言語のi18n、テスト、必要に応じたフィーチャーフラグ、そして同じPR内での業務ルールの文書化までそろえて出した。",
      fr: "Chaque fonctionnalité est sortie avec une migration expand-only, un service, une route, un écran, l'i18n en 4 langues, des tests, un feature flag quand c'était pertinent et la règle métier documentée dans la même PR.",
    },
    items: [
      { name: "Google Agenda", text: { pt: "A agenda estava ligada ao Calendly pelo nome em ~15 arquivos. Extraí um contrato de provedor e fiz o Google em cima: OAuth, events.watch com token HMAC e sync incremental por cursor, evento com Meet, resposta ao convite, lembretes. Depois, agenda por vendedor.", en: "Scheduling was tied to Calendly by name in ~15 files. I extracted a provider contract and built Google on it: OAuth, events.watch with an HMAC token and cursor-based incremental sync, events with Meet, invite responses, reminders. Then per-seller calendars.", es: "La agenda estaba atada a Calendly por nombre en ~15 archivos. Extraje un contrato de proveedor y armé Google encima: OAuth, events.watch con token HMAC y sync incremental por cursor, evento con Meet, respuesta a la invitación, recordatorios. Después, agenda por vendedor.", jp: "日程調整は約15ファイルでCalendlyに名前で結びついていた。プロバイダー契約を切り出し、その上にGoogleを実装：OAuth、HMACトークン付きevents.watchとカーソルによる差分同期、Meet付きイベント、招待への応答、リマインダー。その後、営業担当ごとのカレンダーに発展させた。", fr: "L'agenda était lié à Calendly par son nom dans ~15 fichiers. J'ai extrait un contrat de fournisseur et construit Google dessus : OAuth, events.watch avec jeton HMAC et synchro incrémentale par curseur, événements avec Meet, réponse à l'invitation, rappels. Puis un agenda par commercial." } },
      { name: "Cal.com", text: { pt: "Chave de API, webhook por conexão com HMAC conferido antes de qualquer efeito, reserva pela IA e páginas de time. O vínculo com o lead só vale com prova.", en: "API key, per-connection webhook with HMAC verified before any side effect, booking by the AI, and team pages. The link to a lead only counts with proof.", es: "Clave de API, webhook por conexión con HMAC verificado antes de cualquier efecto, reserva por la IA y páginas de equipo. El vínculo con el lead solo vale con prueba.", jp: "APIキー、副作用の前にHMACを検証する接続ごとのWebhook、AIによる予約、チームページ。リードとの紐づけは証拠がある場合だけ有効。", fr: "Clé d'API, webhook par connexion avec HMAC vérifié avant tout effet, réservation par l'IA et pages d'équipe. Le lien avec un lead n'est valable qu'avec une preuve." } },
      { name: "RD Station CRM", text: { pt: "Provider novo no contrato de CRM: OAuth com refresh rotativo, cron de renovação de token ocioso, tradução dos erros da API e flag de runtime.", en: "A new provider on the CRM contract: OAuth with rotating refresh, a cron renewing idle tokens, translated API errors and a runtime flag.", es: "Provider nuevo en el contrato de CRM: OAuth con refresh rotativo, cron de renovación de token ocioso, traducción de errores de la API y flag de runtime.", jp: "CRM契約に新しいプロバイダーを追加：ローテーションするリフレッシュ付きOAuth、未使用トークンを更新するcron、APIエラーの翻訳、ランタイムフラグ。", fr: "Un nouveau fournisseur sur le contrat CRM : OAuth avec refresh rotatif, cron de renouvellement des jetons inactifs, traduction des erreurs d'API et flag d'exécution." } },
      { name: { pt: "Sinais de intenção", en: "Intent signals", es: "Señales de intención", jp: "インテントシグナル", fr: "Signaux d'intention" }, text: { pt: "Novos seguidores e visitantes do perfil no núcleo de sinais, com leitura diária, pausas tipadas e exclusão por LGPD como lápide.", en: "New followers and profile visitors in the signals core, with daily reads, typed pauses, and LGPD deletions kept as tombstones.", es: "Nuevos seguidores y visitantes del perfil en el núcleo de señales, con lectura diaria, pausas tipadas y exclusión por LGPD como lápida.", jp: "新規フォロワーとプロフィール訪問者をシグナル基盤に追加。日次の取得、型付きの一時停止、LGPDによる削除はトゥームストーンで扱う。", fr: "Nouveaux abonnés et visiteurs du profil dans le cœur des signaux, avec lecture quotidienne, pauses typées et suppressions LGPD conservées en pierres tombales." } },
      { name: { pt: "Enriquecimento automático", en: "Automatic enrichment", es: "Enriquecimiento automático", jp: "自動エンリッチメント", fr: "Enrichissement automatique" }, text: { pt: "Leads chegam completos sem clique, com cobrança por vínculo novo e um job com escopo que enriquece só a importação atual.", en: "Leads arrive complete with no click, billed per new link, with a scoped job that enriches only the current import.", es: "Los leads llegan completos sin clic, con cobro por vínculo nuevo y un job con alcance que enriquece solo la importación actual.", jp: "リードはクリックなしで完全な状態で届く。新規の紐づけごとに課金し、現在のインポートだけを処理するスコープ付きジョブで実行する。", fr: "Les leads arrivent complets sans clic, facturés par nouveau lien, avec un job ciblé qui n'enrichit que l'import en cours." } },
      { name: { pt: "Pix Automático e moeda certa", en: "Pix Automático and the right currency", es: "Pix Automático y la moneda correcta", jp: "Pix Automáticoと正しい通貨", fr: "Pix Automático et la bonne devise" }, text: { pt: "Pix no checkout da Stripe só para conta BR, com mandato calculado por preview de invoice em BRL. E o preço exibido passou a vir do país fiscal: o brasileiro via US$ e pagava R$.", en: "Pix in Stripe checkout for Brazilian accounts only, with the mandate computed from a BRL invoice preview. And displayed prices now follow the billing country: Brazilians saw US$ and paid R$.", es: "Pix en el checkout de Stripe solo para cuentas BR, con mandato calculado por preview de invoice en BRL. Y el precio mostrado pasó a venir del país fiscal: el brasileño veía US$ y pagaba R$.", jp: "StripeのチェックアウトでPixをブラジルのアカウントだけに提供し、マンデート額はBRLの請求書プレビューから算出。表示価格も課税国から取るように変更した（ブラジルの顧客はUS$表示でR$を支払っていた）。", fr: "Pix dans le checkout Stripe pour les comptes brésiliens uniquement, avec un mandat calculé à partir d'un aperçu de facture en BRL. Et le prix affiché suit désormais le pays de facturation : les Brésiliens voyaient des US$ et payaient en R$." } },
    ] as { name: string | L; text: L }[],
  },
  rootCause: {
    title: { pt: "Causa raiz com dados de produção", en: "Root cause with production data", es: "Causa raíz con datos de producción", jp: "本番データでの根本原因調査", fr: "Cause racine sur données de production" },
    intro: {
      pt: "Quase tudo começou com um relato de cliente. O método foi sempre o mesmo: reproduzir com dados reais (só leitura), achar a causa raiz, corrigir com teste de regressão e registrar a armadilha na regra do domínio.",
      en: "Almost all of it started with a customer report. The method never changed: reproduce with real data (read-only), find the root cause, fix it with a regression test, and record the trap in the domain rule.",
      es: "Casi todo empezó con un reporte de cliente. El método fue siempre el mismo: reproducir con datos reales (solo lectura), encontrar la causa raíz, corregir con test de regresión y registrar la trampa en la regla del dominio.",
      jp: "ほぼすべてが顧客からの報告から始まった。手順は毎回同じ：実データで再現し（読み取りのみ）、根本原因を見つけ、回帰テスト付きで直し、その落とし穴をドメインルールに記録する。",
      fr: "Presque tout est parti d'un retour client. La méthode n'a pas varié : reproduire avec des données réelles (lecture seule), trouver la cause racine, corriger avec un test de régression et consigner le piège dans la règle du domaine.",
    },
    labels: { problem: { pt: "Relato", en: "Report", es: "Reporte", jp: "報告", fr: "Signalement" }, fix: { pt: "Causa e correção", en: "Cause and fix", es: "Causa y corrección", jp: "原因と修正", fr: "Cause et correctif" }, impact: { pt: "Impacto", en: "Impact", es: "Impacto", jp: "効果", fr: "Impact" } },
    rows: [
      {
        problem: { pt: "Aba de conexões travava ~0,9 s por clique", en: "Connections tab froze ~0.9 s per click", es: "La pestaña de conexiones se trababa ~0,9 s por clic", jp: "接続タブがクリックごとに約0.9秒固まる", fr: "L'onglet connexions figeait ~0,9 s par clic" },
        fix: { pt: "Medi com Long Animation Frames. Lista desktop/mobile unificada com container queries, fotos sob demanda, requisições em paralelo.", en: "Measured with Long Animation Frames. Unified desktop/mobile list with container queries, lazy photos, parallel requests.", es: "Medí con Long Animation Frames. Lista desktop/mobile unificada con container queries, fotos bajo demanda, requests en paralelo.", jp: "Long Animation Framesで計測。container queriesでデスクトップとモバイルのリストを統合し、写真は遅延読み込み、リクエストは並列化。", fr: "Mesuré avec Long Animation Frames. Liste desktop/mobile unifiée par container queries, photos à la demande, requêtes en parallèle." },
        impact: { pt: "0,9 s → ~60 ms; metade do DOM", en: "0.9 s → ~60 ms; half the DOM", es: "0,9 s → ~60 ms; mitad del DOM", jp: "0.9秒 → 約60ms、DOMは半分", fr: "0,9 s → ~60 ms ; DOM divisé par deux" },
      },
      {
        problem: { pt: "Convites \"retirados\" seguiam abertos no LinkedIn", en: "\"Withdrawn\" invites stayed open on LinkedIn", es: "Invitaciones \"retiradas\" seguían abiertas en LinkedIn", jp: "「取り消した」招待がLinkedIn上で残ったまま", fr: "Des invitations « retirées » restaient ouvertes sur LinkedIn" },
        fix: { pt: "A listagem casava por um id instável. Passou a casar pelo slug público, e o lead só muda de estado com prova.", en: "The listing matched on an unstable id. It now matches on the public slug, and the lead only changes state with proof.", es: "El listado emparejaba por un id inestable. Pasó a emparejar por el slug público, y el lead solo cambia de estado con prueba.", jp: "一覧が不安定なIDで照合していた。公開スラッグで照合するよう変え、証拠があるときだけリードの状態を変える。", fr: "La liste rapprochait sur un id instable. Elle rapproche désormais sur le slug public, et le lead ne change d'état qu'avec une preuve." },
        impact: { pt: "~300 convites liberados do teto semanal de um cliente", en: "~300 invites freed from one customer's weekly cap", es: "~300 invitaciones liberadas del tope semanal de un cliente", jp: "ある顧客の週次上限から約300件の招待枠を解放", fr: "~300 invitations libérées du plafond hebdomadaire d'un client" },
      },
      {
        problem: { pt: "Importações com cada vez menos leads novos (68 → 1)", en: "Imports bringing fewer and fewer new leads (68 → 1)", es: "Importaciones con cada vez menos leads nuevos (68 → 1)", jp: "インポートの新規リードが減り続ける（68 → 1）", fr: "Des imports avec de moins en moins de nouveaux leads (68 → 1)" },
        fix: { pt: "A busca lia os grupos em sequência. Passou a alternar entre eles e contar só leads novos, com limite de leitura para proteger a conta.", en: "The search read groups sequentially. It now alternates between them and counts only new leads, with a read cap to protect the account.", es: "La búsqueda leía los grupos en secuencia. Pasó a alternar entre ellos y contar solo leads nuevos, con límite de lectura para proteger la cuenta.", jp: "検索がグループを順番に読んでいた。グループを交互に読んで新規リードだけを数えるようにし、アカウント保護のため読み取り上限を設けた。", fr: "La recherche lisait les groupes en séquence. Elle alterne désormais entre eux et ne compte que les nouveaux leads, avec un plafond de lecture pour protéger le compte." },
        impact: { pt: "Importações voltaram a trazer leads novos", en: "Imports bring new leads again", es: "Las importaciones volvieron a traer leads nuevos", jp: "インポートで再び新規リードが入るようになった", fr: "Les imports ramènent de nouveau des leads" },
      },
      {
        problem: { pt: "Busca lenta mostrava erro e depois o resultado", en: "Slow searches showed an error, then the result", es: "Una búsqueda lenta mostraba error y después el resultado", jp: "遅い検索でエラーが出たあとに結果が出る", fr: "Une recherche lente affichait une erreur puis le résultat" },
        fix: { pt: "Retomar o mesmo run pendente em vez de abrir outro; o run pendente deixou de consumir cota.", en: "Resume the same pending run instead of opening another; the pending run no longer consumes quota.", es: "Retomar el mismo run pendiente en vez de abrir otro; el run pendiente dejó de consumir cuota.", jp: "新しい実行を開かず、保留中の同じ実行を再開するようにした。保留中の実行はクォータを消費しなくなった。", fr: "Reprendre le même run en attente au lieu d'en ouvrir un autre ; le run en attente ne consomme plus de quota." },
        impact: { pt: "Uma busca lenta não gasta mais 4 a 5 da cota", en: "A slow search no longer burns 4–5 quota units", es: "Una búsqueda lenta ya no gasta 4 a 5 de la cuota", jp: "遅い検索でクォータを4〜5回分消費しなくなった", fr: "Une recherche lente ne consomme plus 4 à 5 unités de quota" },
      },
      {
        problem: { pt: "Aprovar mensagem sempre falhava", en: "Approving a message always failed", es: "Aprobar un mensaje siempre fallaba", jp: "メッセージの承認が常に失敗する", fr: "Approuver un message échouait toujours" },
        fix: { pt: "Sessão expirada no provedor não era reconhecida, e o aceite ia para a conta errada. Um predicado único de falha, com o código do erro nos logs.", en: "An expired provider session wasn't recognized, and the acceptance went to the wrong account. A single failure predicate, with the error code in the logs.", es: "La sesión vencida en el proveedor no se reconocía, y la aceptación iba a la cuenta equivocada. Un predicado único de falla, con el código de error en los logs.", jp: "プロバイダー側のセッション切れを検知できず、承諾が別のアカウントに送られていた。失敗判定を1つの述語にまとめ、エラーコードをログに出すようにした。", fr: "Une session expirée chez le fournisseur n'était pas reconnue, et l'acceptation partait sur le mauvais compte. Un prédicat d'échec unique, avec le code d'erreur dans les logs." },
        impact: { pt: "Mensagens voltaram a sair", en: "Messages go out again", es: "Los mensajes volvieron a salir", jp: "メッセージが再び送信されるようになった", fr: "Les messages repartent" },
      },
      {
        problem: { pt: "Convidado caía no paywall da conta pessoal", en: "Invited users hit their personal account's paywall", es: "El invitado caía en el paywall de su cuenta personal", jp: "招待されたユーザーが個人アカウントのペイウォールに当たる", fr: "L'invité tombait sur le paywall de son compte personnel" },
        fix: { pt: "Middleware ativa o workspace que convidou, cookie regravado na request e na resposta, aceite idempotente.", en: "Middleware activates the inviting workspace, the cookie is rewritten on request and response, and acceptance is idempotent.", es: "Middleware activa el workspace que invitó, cookie reescrita en la request y en la respuesta, aceptación idempotente.", jp: "ミドルウェアが招待元のワークスペースを有効化し、クッキーをリクエストとレスポンスの両方で書き直し、承諾を冪等にした。", fr: "Un middleware active le workspace qui invite, le cookie est réécrit sur la requête et la réponse, et l'acceptation est idempotente." },
        impact: { pt: "Onboarding de times destravado", en: "Team onboarding unblocked", es: "Onboarding de equipos destrabado", jp: "チームのオンボーディングが進むようになった", fr: "Onboarding des équipes débloqué" },
      },
    ],
  },
  howIWork: {
    title: { pt: "Como eu entrego", en: "How I deliver", es: "Cómo entrego", jp: "仕事の進め方", fr: "Comment je livre" },
    bullets: [
      { title: { pt: "Capacidade, não identidade", en: "Capability, not identity", es: "Capacidad, no identidad", jp: "名前ではなく能力で分岐する", fr: "Capacité, pas identité" }, text: { pt: "Antes de codar, respondo por escrito: \"se amanhã existir um segundo caso, o que muda?\". Daí saem o contrato de provedor de agenda, o catálogo de status e a escolha de pagamento por moeda e país, em vez de testar nome de plano ou de provedor.", en: "Before coding, I answer in writing: \"if a second case shows up tomorrow, what changes?\". That's where the calendar provider contract, the status catalog and payment choice by currency and country came from, instead of checking plan or provider names.", es: "Antes de codear, respondo por escrito: \"si mañana aparece un segundo caso, ¿qué cambia?\". De ahí salieron el contrato de proveedor de agenda, el catálogo de estados y la elección de pago por moneda y país, en vez de chequear nombre de plan o proveedor.", jp: "コードを書く前に「明日2つ目のケースが出たら何が変わるか」を文章で答える。カレンダーのプロバイダー契約、ステータスカタログ、通貨と国による決済手段の選択はここから生まれた。プラン名やプロバイダー名で分岐はしない。", fr: "Avant de coder, je réponds par écrit : « si un deuxième cas apparaît demain, qu'est-ce qui change ? ». C'est de là que viennent le contrat de fournisseur d'agenda, le catalogue de statuts et le choix du paiement par devise et pays, plutôt que de tester des noms d'offre ou de fournisseur." } },
      { title: { pt: "Decisão pura e testável", en: "Pure, testable decisions", es: "Decisión pura y testeable", jp: "純粋でテスト可能な判断", fr: "Décisions pures et testables" }, text: { pt: "Regra de negócio em funções puras, sem I/O. Teste unitário na decisão, integração com Postgres real (PGlite) no fluxo e teste estrutural para políticas que valem para o código inteiro.", en: "Business rules in pure functions with no I/O. Unit tests on the decision, integration with a real Postgres (PGlite) on the flow, and structural tests for policies that apply to the whole codebase.", es: "Reglas de negocio en funciones puras, sin I/O. Test unitario en la decisión, integración con Postgres real (PGlite) en el flujo y test estructural para políticas que valen para todo el código.", jp: "業務ルールはI/Oのない純粋関数に置く。判断にはユニットテスト、フローには実際のPostgres（PGlite）での結合テスト、コード全体に効くポリシーには構造テスト。", fr: "Les règles métier dans des fonctions pures, sans I/O. Tests unitaires sur la décision, intégration avec un vrai Postgres (PGlite) sur le flux, et tests structurels pour les politiques valables dans tout le code." } },
      { title: { pt: "Segurança multi-tenant", en: "Multi-tenant safety", es: "Seguridad multi-tenant", jp: "マルチテナントの安全性", fr: "Sécurité multi-tenant" }, text: { pt: "Filtro por conta em toda query. Webhooks validam HMAC antes de qualquer efeito. Créditos debitados antes do envio. Os limites diários do LinkedIn nunca foram aumentados: correção de volume trabalha dentro do teto.", en: "Account filter on every query. Webhooks verify HMAC before any side effect. Credits are debited before sending. LinkedIn's daily limits were never raised: volume fixes work within the cap.", es: "Filtro por cuenta en toda query. Los webhooks validan HMAC antes de cualquier efecto. Créditos debitados antes del envío. Los límites diarios de LinkedIn nunca se aumentaron: las correcciones de volumen trabajan dentro del tope.", jp: "すべてのクエリでアカウントを絞り込む。WebhookはどんなHMACの検証も副作用の前に行う。クレジットは送信前に引き落とす。LinkedInの1日あたりの上限は一度も引き上げておらず、送信量の改善は上限の範囲内で行う。", fr: "Filtre par compte sur chaque requête. Les webhooks vérifient le HMAC avant tout effet. Les crédits sont débités avant l'envoi. Les limites quotidiennes de LinkedIn n'ont jamais été relevées : les corrections de volume travaillent sous le plafond." } },
      { title: { pt: "Documentação viva", en: "Living documentation", es: "Documentación viva", jp: "生きたドキュメント", fr: "Documentation vivante" }, text: { pt: "38 regras de negócio atualizadas no mesmo PR do código. Algumas alimentam a base do assistente que atende o cliente: regra desatualizada viraria resposta errada.", en: "38 business rules updated in the same PR as the code. Some feed the knowledge base of the customer-support assistant: a stale rule would become a wrong answer.", es: "38 reglas de negocio actualizadas en el mismo PR del código. Algunas alimentan la base del asistente que atiende al cliente: una regla desactualizada sería una respuesta equivocada.", jp: "38の業務ルールをコードと同じPRで更新。一部は顧客対応アシスタントのナレッジベースになるので、古いルールはそのまま誤った回答になる。", fr: "38 règles métier mises à jour dans la même PR que le code. Certaines alimentent la base de l'assistant du support client : une règle périmée deviendrait une mauvaise réponse." } },
      { title: { pt: "Engenharia assistida por IA", en: "AI-assisted engineering", es: "Ingeniería asistida por IA", jp: "AIを活用したエンジニアリング", fr: "Ingénierie assistée par IA" }, text: { pt: "Agentes de código (Claude Code) com gates humanos: worktree isolado por card, gate de arquitetura, review multiagente, commit e PR só com aprovação.", en: "Coding agents (Claude Code) with human gates: an isolated worktree per card, an architecture gate, multi-agent review, commits and PRs only with approval.", es: "Agentes de código (Claude Code) con gates humanos: worktree aislado por card, gate de arquitectura, review multiagente, commit y PR solo con aprobación.", jp: "コーディングエージェント（Claude Code）に人のゲートを組み合わせる：カードごとの独立したworktree、アーキテクチャのゲート、マルチエージェントレビュー、承認後にだけコミットとPR。", fr: "Agents de code (Claude Code) avec des validations humaines : un worktree isolé par carte, une validation d'architecture, une revue multi-agents, commit et PR seulement après approbation." } },
    ],
  },
  stack: ["Next.js 16", "React 19", "TypeScript", "Postgres / Supabase", "Drizzle", "Vercel AI SDK", "Claude", "Stripe", "Vitest", "PGlite", "Vercel Cron", "OAuth", "Webhooks HMAC"],
  labels: {
    back: { pt: "Voltar aos projetos", en: "Back to projects", es: "Volver a los proyectos", jp: "プロジェクトに戻る", fr: "Retour aux projets" },
    numbers: { pt: "Em números", en: "By the numbers", es: "En números", jp: "数字で見る", fr: "En chiffres" },
    stack: { pt: "Stack", en: "Stack", es: "Stack", jp: "技術スタック", fr: "Stack" },
    ask: { pt: "Perguntar ao agente", en: "Ask the agent", es: "Preguntar al agente", jp: "エージェントに聞く", fr: "Demander à l'agent" },
    askQuestion: { pt: "Como o Vinicius mede o custo de IA por cliente na Chattie?", en: "How does Vinicius measure AI cost per customer at Chattie?", es: "¿Cómo mide Vinicius el costo de IA por cliente en Chattie?", jp: "ViniciusはChattieで顧客ごとのAIコストをどう測っている？", fr: "Comment Vinicius mesure-t-il le coût IA par client chez Chattie ?" },
    visit: { pt: "Visitar o site", en: "Visit the site", es: "Visitar el sitio", jp: "サイトを見る", fr: "Visiter le site" },
    inbox: { pt: "Também na Chattie: a reconstrução do inbox (6,7 MB → 19 KB por requisição)", en: "Also at Chattie: rebuilding the inbox (6.7 MB → 19 KB per request)", es: "También en Chattie: la reconstrucción del inbox (6,7 MB → 19 KB por solicitud)", jp: "Chattieではほかに、インボックスの再構築も（リクエストあたり6.7MB → 19KB）", fr: "Aussi chez Chattie : la reconstruction de l'inbox (6,7 MB → 19 KB par requête)" },
  },
}

const nameOf = (n: string | L, locale: Locale) => (typeof n === "string" ? n : n[locale])

/** Seções para o corpus do agente, na mesma ordem da página. */
export function chattieCaseSections(locale: Locale): { heading: string; body: string }[] {
  const c = chattieCase
  return [
    { heading: c.subtitle[locale], body: `${c.role[locale]}\n\n${c.snapshot[locale]}` },
    {
      heading: c.labels.numbers[locale],
      body: c.statGroups.map((g) => `${g.title[locale]}:\n${g.stats.map((s) => `- ${s.value[locale]} ${s.label[locale]}`).join("\n")}`).join("\n\n"),
    },
    { heading: c.ai.title[locale], body: [c.ai.intro[locale], ...c.ai.cards.map((x) => `${x.title[locale]}: ${x.text[locale]}`)].join("\n\n") },
    { heading: c.ai.title[locale], body: c.ai.smallCards.map((x) => `${x.title[locale]}: ${x.text[locale]}`).join("\n\n") },
    { heading: c.product.title[locale], body: [c.product.intro[locale], ...c.product.items.map((x) => `${nameOf(x.name, locale)}: ${x.text[locale]}`)].join("\n\n") },
    {
      heading: c.rootCause.title[locale],
      body: [c.rootCause.intro[locale], ...c.rootCause.rows.map((r) => `${r.problem[locale]} — ${r.fix[locale]} → ${r.impact[locale]}`)].join("\n\n"),
    },
    { heading: c.howIWork.title[locale], body: c.howIWork.bullets.map((b) => `${b.title[locale]}: ${b.text[locale]}`).join("\n\n") },
    { heading: c.labels.stack[locale], body: c.stack.join(", ") },
  ]
}
export { nameOf as chattieItemName }
