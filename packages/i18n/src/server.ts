import { headers } from "next/headers"
import { DEFAULT_LOCALE, isLocale, type Locale } from "./index"

export { LOCALES, DEFAULT_LOCALE, isLocale, localePath, stripLocale, localeToHtmlLang, t } from "./index"
export type { Locale } from "./index"

export async function getLocale(): Promise<Locale> {
  try {
    const h = await headers()
    const fromHeader = h.get("x-locale")
    if (isLocale(fromHeader)) return fromHeader
    return DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

export type Dictionary = {
  nav: {
    home: string
    about: string
    projects: string
    engineering: string
    uses: string
    roadmap: string
    search: string
    curriculum: string
    agent: string
  }
  home: {
    title: string
    subtitle: string
    description: string
    ctaAbout: string
    ctaResume: string
    ctaContact: string
  }
  about: {
    title: string
    subtitle: string
  }
  projects: {
    title: string
    subtitle: string
  }
  ui: {
    search: string
  }
  agent: {
    title: string
    subtitle: string
    /** Título (serif) do estado vazio da página do agente. */
    heading: string
    placeholder: string
    send: string
    newChat: string
    sources: string
    suggestions: string[]
    disclaimer: string
    /** Enquanto o agente trabalha. */
    working: string
    /** Resumo depois de pronto; {s} = segundos. */
    workedFor: string
    /** Passos, um por chamada de ferramenta. {query}, {name} interpolados. */
    steps: { search: string; listProjects: string; getProject: string; listExperience: string }
    /** Resultado de cada passo; {n} = quantidade. */
    counts: { chunks: string; projects: string; experiences: string }
    errors: {
      refusal: string
      busy: string
      failed: string
      rate_limited: string
      conversation_limit: string
    }
  }
}

const pt: Dictionary = {
  nav: {
    home: "Home",
    about: "Sobre",
    projects: "Projetos",
    engineering: "Engenharia",
    uses: "Ferramentas",
    roadmap: "Roadmap",
    search: "Busca",
    curriculum: "Curriculum",
    agent: "Agente",
  },

  home: {
    title: "Vinicius Aguiar",

    subtitle:
      "Applied AI Engineer e Product Engineer: construo SaaS do zero até produção e agentes de IA que executam ações reais.",

    description:
      "TypeScript de ponta a ponta. Agentes com ferramentas, evals, RAG e custo de LLM sob controle, dentro de produtos que mexem com dinheiro, estoque e nota fiscal.",

    ctaAbout: "Sobre mim",
    ctaResume: "Download CV",
    ctaContact: "Fale comigo",
  },

  about: {
    title: "Sobre mim",
    subtitle: "Quem eu sou, o que levo para um time e o que dizem do meu trabalho.",
  },

  projects: {
    title: "Projetos",
    subtitle:
      "Empresas e produtos onde atuei — SaaS, marketplaces, ERPs e plataformas digitais.",
  },

  ui: {
    search: "Buscar",
  },
  agent: {
    title: "Agente",
    subtitle: "Respostas a partir de tudo que está publicado neste site.",
    heading: "Pergunte sobre o trabalho do Vinicius",
    placeholder: "Pergunte sobre projetos, experiência ou como ele trabalha…",
    send: "Enviar",
    newChat: "Nova conversa",
    sources: "Fontes",
    suggestions: ["Que produtos com IA ele já colocou em produção?", "Ele tem experiência com pagamentos?", "Qual o resultado mais forte em performance?"],
    disclaimer: "Respostas geradas por IA a partir do conteúdo deste site. Podem conter erros.",
    working: "Trabalhando",
    workedFor: "Trabalhou por {s}s",
    steps: {
      search: "Buscou “{query}”",
      listProjects: "Listou os projetos",
      getProject: "Abriu o projeto {name}",
      listExperience: "Leu a trajetória profissional",
    },
    counts: {
      chunks: "{n} trechos",
      projects: "{n} projetos",
      experiences: "{n} experiências",
    },
    errors: {
      refusal: "Não posso ajudar com isso. Que tal perguntar sobre os projetos dele?",
      busy: "O agente está sobrecarregado agora. Tente de novo em instantes.",
      failed: "O agente não conseguiu responder agora. Tente de novo em instantes, ou vá direto ao que interessa:",
      rate_limited: "Você atingiu o limite de mensagens por hora. Volte daqui a pouco.",
      conversation_limit: "Esta conversa chegou ao limite. Comece uma nova.",
    },
  },
}

const en: Dictionary = {
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    engineering: "Engineering",
    uses: "Uses",
    roadmap: "Roadmap",
    search: "Search",
    curriculum: "Resume",
    agent: "Agent",
  },

  home: {
    title: "Vinicius Aguiar",

    subtitle:
      "Applied AI Engineer and Product Engineer: I build SaaS from zero to production and AI agents that take real actions.",

    description:
      "TypeScript end to end. Tool-using agents, evals, RAG and LLM cost under control, inside products that handle money, inventory and invoices.",

    ctaAbout: "About me",
    ctaResume: "Download Resume",
    ctaContact: "Get in touch",
  },

  about: {
    title: "About me",
    subtitle: "Who I am, what I bring to a team and what people say about my work.",
  },

  projects: {
    title: "Projects",
    subtitle:
      "Companies and products I've worked on — SaaS, marketplaces, ERPs and digital platforms.",
  },

  ui: {
    search: "Search",
  },
  agent: {
    title: "Agent",
    subtitle: "Answers drawn from everything published on this site.",
    heading: "Ask about Vinicius's work",
    placeholder: "Ask about his projects, experience or how he works…",
    send: "Send",
    newChat: "New chat",
    sources: "Sources",
    suggestions: ["Which AI products has he shipped to production?", "Does he have experience with payments?", "What's his strongest performance result?"],
    disclaimer: "AI-generated answers based on this site's content. They may contain mistakes.",
    working: "Working",
    workedFor: "Worked for {s}s",
    steps: {
      search: "Searched “{query}”",
      listProjects: "Listed the projects",
      getProject: "Opened the {name} project",
      listExperience: "Read the work history",
    },
    counts: {
      chunks: "{n} passages",
      projects: "{n} projects",
      experiences: "{n} roles",
    },
    errors: {
      refusal: "I can't help with that. Want to ask about his projects instead?",
      busy: "The agent is busy right now. Try again in a moment.",
      failed: "The agent couldn't answer right now. Try again in a moment, or go straight to what matters:",
      rate_limited: "You've reached the hourly message limit. Come back in a bit.",
      conversation_limit: "This conversation has reached its limit. Start a new one.",
    },
  },
}

const es: Dictionary = {
  nav: {
    home: "Inicio",
    about: "Acerca",
    projects: "Proyectos",
    engineering: "Ingeniería",
    uses: "Herramientas",
    roadmap: "Roadmap",
    search: "Búsqueda",
    curriculum: "Currículum",
    agent: "Agente",
  },

  home: {
    title: "Vinicius Aguiar",

    subtitle:
      "Applied AI Engineer y Product Engineer: construyo SaaS de cero a producción y agentes de IA que ejecutan acciones reales.",

    description:
      "TypeScript de punta a punta. Agentes con herramientas, evals, RAG y costo de LLM bajo control, dentro de productos que manejan dinero, inventario y facturas.",

    ctaAbout: "Sobre mí",
    ctaResume: "Descargar CV",
    ctaContact: "Contáctame",
  },

  about: {
    title: "Sobre mí",
    subtitle: "Quién soy, lo que aporto a un equipo y lo que dicen de mi trabajo.",
  },

  projects: {
    title: "Proyectos",
    subtitle:
      "Empresas y productos donde trabajé — SaaS, marketplaces, ERPs y plataformas digitales.",
  },

  ui: {
    search: "Buscar",
  },
  agent: {
    title: "Agente",
    subtitle: "Respuestas basadas en todo lo publicado en este sitio.",
    heading: "Pregunta sobre el trabajo de Vinicius",
    placeholder: "Pregunta sobre sus proyectos, su experiencia o cómo trabaja…",
    send: "Enviar",
    newChat: "Nueva conversación",
    sources: "Fuentes",
    suggestions: ["¿Qué productos con IA ha llevado a producción?", "¿Tiene experiencia con pagos?", "¿Cuál es su mejor resultado en performance?"],
    disclaimer: "Respuestas generadas por IA a partir del contenido de este sitio. Pueden contener errores.",
    working: "Trabajando",
    workedFor: "Trabajó durante {s}s",
    steps: {
      search: "Buscó “{query}”",
      listProjects: "Listó los proyectos",
      getProject: "Abrió el proyecto {name}",
      listExperience: "Leyó la trayectoria profesional",
    },
    counts: {
      chunks: "{n} fragmentos",
      projects: "{n} proyectos",
      experiences: "{n} experiencias",
    },
    errors: {
      refusal: "No puedo ayudar con eso. ¿Quieres preguntar sobre sus proyectos?",
      busy: "El agente está saturado ahora. Inténtalo de nuevo en un momento.",
      failed: "El agente no pudo responder ahora. Inténtalo de nuevo en un momento, o ve directo a lo que importa:",
      rate_limited: "Alcanzaste el límite de mensajes por hora. Vuelve en un rato.",
      conversation_limit: "Esta conversación llegó a su límite. Empieza una nueva.",
    },
  },
}

const jp: Dictionary = {
  nav: {
    home: "ホーム",
    about: "プロフィール",
    projects: "プロジェクト",
    engineering: "エンジニアリング",
    uses: "ツール",
    roadmap: "ロードマップ",
    search: "検索",
    curriculum: "履歴書",
    agent: "エージェント",
  },

  home: {
    title: "Vinicius Aguiar",

    subtitle:
      "Applied AIエンジニア兼プロダクトエンジニア。SaaSをゼロから本番まで構築し、実際に操作を実行するAIエージェントを作る。",

    description:
      "エンドツーエンドでTypeScript。お金・在庫・インボイスを扱うプロダクトの中で、ツールを使うエージェント、評価、RAG、LLMコストの管理まで担う。",

    ctaAbout: "プロフィール",
    ctaResume: "CVをダウンロード",
    ctaContact: "お問い合わせ",
  },

  about: {
    title: "プロフィール",
    subtitle: "自己紹介、チームにもたらすもの、そして仕事への推薦の言葉。",
  },

  projects: {
    title: "プロジェクト",
    subtitle:
      "携わった企業とプロダクト — SaaS、マーケットプレイス、ERP、デジタルプラットフォーム。",
  },

  ui: {
    search: "検索",
  },
  agent: {
    title: "エージェント",
    subtitle: "このサイトで公開されているすべての内容をもとに回答します。",
    heading: "Viniciusの仕事について質問する",
    placeholder: "プロジェクト、経歴、仕事の進め方について質問してください…",
    send: "送信",
    newChat: "新しい会話",
    sources: "出典",
    suggestions: ["本番環境に出したAIプロダクトは？", "決済システムの経験はありますか？", "パフォーマンス面で最も大きな成果は？"],
    disclaimer: "このサイトの内容をもとにAIが生成した回答です。誤りを含む場合があります。",
    working: "作業中",
    workedFor: "{s}秒で完了",
    steps: {
      search: "「{query}」を検索",
      listProjects: "プロジェクト一覧を取得",
      getProject: "{name} の詳細を確認",
      listExperience: "職歴を確認",
    },
    counts: {
      chunks: "{n}件",
      projects: "{n}件のプロジェクト",
      experiences: "{n}件の職歴",
    },
    errors: {
      refusal: "その質問にはお答えできません。彼のプロジェクトについて聞いてみませんか？",
      busy: "現在エージェントが混み合っています。少し待ってから再度お試しください。",
      failed: "エージェントが今は応答できません。少し待ってもう一度お試しいただくか、こちらから直接ご覧ください：",
      rate_limited: "1時間あたりのメッセージ上限に達しました。しばらくしてからお試しください。",
      conversation_limit: "この会話は上限に達しました。新しい会話を始めてください。",
    },
  },
}

const fr: Dictionary = {
  nav: {
    home: "Accueil",
    about: "À propos",
    projects: "Projets",
    engineering: "Ingénierie",
    uses: "Outils",
    roadmap: "Roadmap",
    search: "Recherche",
    curriculum: "CV",
    agent: "Agent",
  },

  home: {
    title: "Vinicius Aguiar",

    subtitle:
      "Applied AI Engineer et Product Engineer : je construis des SaaS de zéro jusqu'à la production et des agents IA qui exécutent de vraies actions.",

    description:
      "TypeScript de bout en bout. Des agents avec outils, des evals, du RAG et un coût LLM maîtrisé, dans des produits qui manipulent argent, stock et factures.",

    ctaAbout: "À propos",
    ctaResume: "Télécharger le CV",
    ctaContact: "Me contacter",
  },

  about: {
    title: "À propos",
    subtitle: "Qui je suis, ce que j'apporte à une équipe et ce qu'on dit de mon travail.",
  },

  projects: {
    title: "Projets",
    subtitle:
      "Entreprises et produits sur lesquels j'ai travaillé — SaaS, marketplaces, ERP et plateformes digitales.",
  },

  ui: {
    search: "Rechercher",
  },
  agent: {
    title: "Agent",
    subtitle: "Des réponses tirées de tout ce qui est publié sur ce site.",
    heading: "Posez vos questions sur le travail de Vinicius",
    placeholder: "Posez une question sur ses projets, son parcours ou sa façon de travailler…",
    send: "Envoyer",
    newChat: "Nouvelle conversation",
    sources: "Sources",
    suggestions: ["Quels produits IA a-t-il mis en production ?", "A-t-il de l'expérience avec les paiements ?", "Quel est son meilleur résultat en performance ?"],
    disclaimer: "Réponses générées par IA à partir du contenu de ce site. Elles peuvent contenir des erreurs.",
    working: "En cours",
    workedFor: "Terminé en {s} s",
    steps: {
      search: "A cherché « {query} »",
      listProjects: "A listé les projets",
      getProject: "A ouvert le projet {name}",
      listExperience: "A lu le parcours professionnel",
    },
    counts: {
      chunks: "{n} passages",
      projects: "{n} projets",
      experiences: "{n} postes",
    },
    errors: {
      refusal: "Je ne peux pas vous aider avec ça. Voulez-vous plutôt poser une question sur ses projets ?",
      busy: "L'agent est très sollicité en ce moment. Réessayez dans un instant.",
      failed: "L'agent n'a pas pu répondre pour l'instant. Réessayez dans un moment, ou allez directement à l'essentiel :",
      rate_limited: "Vous avez atteint la limite de messages par heure. Revenez un peu plus tard.",
      conversation_limit: "Cette conversation a atteint sa limite. Commencez-en une nouvelle.",
    },
  },
}

export function getDictionary(locale: Locale): Dictionary {
  if (locale === "en") return en
  if (locale === "es") return es
  if (locale === "jp") return jp
  if (locale === "fr") return fr
  return pt
}
