import type { Locale } from "@repo/i18n"

type L = Record<Locale, string>

// Recomendações públicas do LinkedIn do Vinicius (visíveis para "All LinkedIn
// members"), copiadas em 2026-12-13. O texto em PT é o original, palavra por
// palavra (a do Paulo, só os dois primeiros parágrafos; a do Samuel, os quatro
// parágrafos juntos num só); os outros idiomas são
// tradução livre, sinalizada na página.
// Fotos em public/recomendations/, salvas pelo Vinicius.

export const RECOMMENDATIONS_URL = "https://www.linkedin.com/in/viniciusaguiar-araujo/details/recommendations/"

export type Recommendation = {
  name: string
  /** Foto em public/recomendations/ (quadrada). */
  photo: string
  role: L
  /** Relação de trabalho, como o LinkedIn registra. */
  relation: L
  /** Data da recomendação no LinkedIn (ISO). */
  date: string
  quote: L
  /** Trecho mais forte, copiado de `quote` em cada locale: é o que aparece nos
   *  cards do /sobre e sozinho na home (só a primeira). Teste garante que é
   *  trecho literal da citação. */
  highlight?: L
  /** Fica no arquivo, mas fora do site. */
  hidden?: boolean
}

const allRecommendations: Recommendation[] = [
  {
    name: "Maicon Silva",
    photo: "/recomendations/maicon.jpeg",
    role: { pt: "Senior Software Engineer · Mercado Livre", en: "Senior Software Engineer · Mercado Livre", es: "Senior Software Engineer · Mercado Livre", jp: "シニアソフトウェアエンジニア · Mercado Livre", fr: "Senior Software Engineer · Mercado Livre" },
    relation: { pt: "Foi mentor do Vinicius", en: "Was Vinicius's mentor", es: "Fue mentor de Vinicius", jp: "Viniciusのメンター", fr: "A été le mentor de Vinicius" },
    date: "2026-12-07",
    quote: {
      pt: "O Vinicius é um engenheiro de IA aplicada que entrega de verdade e com qualidade. Acompanho o trabalho dele e o que mais admiro é a combinação de profundidade técnica com responsabilidade de produto: ele não só constrói agentes e features de LLM, mas mede custo, roda evals e garante que aquilo funciona em produção. É parceiro, confiável e resolve problema real. Recomendo fortemente o seu trabalho como engenheiro de software e de IA aplicada.",
      en: "Vinicius is an applied AI engineer who truly delivers, and with quality. I follow his work, and what I admire most is the mix of technical depth and product ownership: he doesn't just build agents and LLM features, he measures cost, runs evals and makes sure it works in production. He's a great partner, reliable, and solves real problems. I strongly recommend his work as a software and applied AI engineer.",
      es: "Vinicius es un ingeniero de IA aplicada que entrega de verdad y con calidad. Sigo su trabajo y lo que más admiro es la combinación de profundidad técnica con responsabilidad de producto: no solo construye agentes y features de LLM, sino que mide el costo, corre evals y garantiza que funcione en producción. Es buen compañero, confiable y resuelve problemas reales. Recomiendo ampliamente su trabajo como ingeniero de software y de IA aplicada.",
      jp: "Viniciusは、品質を伴って確実に成果を出す応用AIエンジニアです。彼の仕事を見てきて最も評価しているのは、技術的な深さとプロダクトへの責任感の両立です。エージェントやLLM機能を作るだけでなく、コストを計測し、評価を回し、本番で動くことを保証します。頼れるパートナーで、信頼でき、現実の問題を解決します。ソフトウェアエンジニア、応用AIエンジニアとして強く推薦します。",
      fr: "Vinicius est un ingénieur en IA appliquée qui livre vraiment, et avec qualité. Je suis son travail et ce que j'admire le plus, c'est l'alliance entre profondeur technique et sens du produit : il ne se contente pas de construire des agents et des features LLM, il mesure les coûts, lance des evals et s'assure que tout fonctionne en production. C'est un partenaire fiable qui résout de vrais problèmes. Je recommande vivement son travail d'ingénieur logiciel et en IA appliquée.",
    },
    highlight: {
      pt: "Ele não só constrói agentes e features de LLM, mas mede custo, roda evals e garante que aquilo funciona em produção.",
      en: "He doesn't just build agents and LLM features, he measures cost, runs evals and makes sure it works in production.",
      es: "No solo construye agentes y features de LLM, sino que mide el costo, corre evals y garantiza que funcione en producción.",
      jp: "エージェントやLLM機能を作るだけでなく、コストを計測し、評価を回し、本番で動くことを保証します。",
      fr: "Il ne se contente pas de construire des agents et des features LLM, il mesure les coûts, lance des evals et s'assure que tout fonctionne en production.",
    },
  },
  {
    name: "Thiago Avelino",
    photo: "/recomendations/thiago-avelino.png",
    role: { pt: "Cofundador e CRO · Chattie", en: "Co-founder & CRO · Chattie", es: "Cofundador y CRO · Chattie", jp: "共同創業者兼CRO · Chattie", fr: "Cofondateur et CRO · Chattie" },
    relation: { pt: "Foi gestor direto do Vinicius", en: "Managed Vinicius directly", es: "Fue gestor directo de Vinicius", jp: "Viniciusの直属の上司", fr: "A été le manager direct de Vinicius" },
    date: "2026-10-20",
    quote: {
      pt: "Vinicius tem demonstrado seu talento no nosso time tech e produto. Um cara diferenciado e que gosto muito de trabalhar junto.",
      en: "Vinicius has been showing his talent on our tech and product team. A standout guy I really enjoy working with.",
      es: "Vinicius ha demostrado su talento en nuestro equipo de tecnología y producto. Un tipo diferente con quien me gusta mucho trabajar.",
      jp: "Viniciusは私たちの技術・プロダクトチームでその才能を発揮しています。際立った存在で、一緒に働くのがとても楽しい人です。",
      fr: "Vinicius a démontré son talent dans notre équipe tech et produit. Un gars hors du commun avec qui j'aime beaucoup travailler.",
    },
    highlight: {
      pt: "Vinicius tem demonstrado seu talento no nosso time tech e produto. Um cara diferenciado e que gosto muito de trabalhar junto.",
      en: "Vinicius has been showing his talent on our tech and product team. A standout guy I really enjoy working with.",
      es: "Vinicius ha demostrado su talento en nuestro equipo de tecnología y producto. Un tipo diferente con quien me gusta mucho trabajar.",
      jp: "Viniciusは私たちの技術・プロダクトチームでその才能を発揮しています。際立った存在で、一緒に働くのがとても楽しい人です。",
      fr: "Vinicius a démontré son talent dans notre équipe tech et produit. Un gars hors du commun avec qui j'aime beaucoup travailler.",
    },
  },
  {
    name: "Samuel Rocha",
    photo: "/recomendations/samuel-ikropp.png",
    role: { pt: "Gerente de Tecnologia · CEO da iKropp", en: "Technology Manager · CEO of iKropp", es: "Gerente de Tecnología · CEO de iKropp", jp: "テクノロジーマネージャー · iKropp CEO", fr: "Responsable technologie · CEO d'iKropp" },
    relation: { pt: "Foi gestor direto do Vinicius (iKropp e TeAchei)", en: "Managed Vinicius directly (iKropp and TeAchei)", es: "Fue gestor directo de Vinicius (iKropp y TeAchei)", jp: "Viniciusの直属の上司（iKropp、TeAchei）", fr: "A été le manager direct de Vinicius (iKropp et TeAchei)" },
    date: "2026-07-02",
    quote: {
      pt: "Tive a oportunidade de trabalhar com Vinicius durante o desenvolvimento do iKropp e do TeAchei, onde ele atuou principalmente na área de desenvolvimento mobile e frontend. Ao longo desse período, demonstrou comprometimento, responsabilidade e uma ótima capacidade de transformar requisitos em funcionalidades intuitivas e bem executadas. Sempre buscou entender as necessidades do produto antes de implementar as soluções, contribuindo para uma experiência melhor para os usuários. Além da parte técnica, destacou-se pelo trabalho em equipe, facilidade de comunicação e disposição para colaborar na resolução de problemas e na evolução contínua do sistema. É um profissional que aprende rapidamente, aceita desafios e mantém a qualidade das entregas mesmo em projetos com constantes mudanças de prioridade. Recomendo o Vini para qualquer equipe que busque um desenvolvedor dedicado, comprometido e com boa experiência em desenvolvimento mobile e frontend. Tenho certeza de que continuará agregando muito valor aos projetos dos quais fizer parte.",
      en: "I had the opportunity to work with Vinicius during the development of iKropp and TeAchei, where he worked mainly on mobile and frontend development. Throughout that period, he showed commitment, responsibility and a great ability to turn requirements into intuitive, well-executed features. He always sought to understand the product's needs before implementing solutions, contributing to a better experience for users. Beyond the technical side, he stood out for teamwork, ease of communication and willingness to collaborate on solving problems and on the continuous evolution of the system. He is a professional who learns quickly, takes on challenges and keeps the quality of his deliveries even in projects with constantly shifting priorities. I recommend Vini to any team looking for a dedicated, committed developer with solid experience in mobile and frontend development. I'm sure he will keep adding a lot of value to the projects he is part of.",
      es: "Tuve la oportunidad de trabajar con Vinicius durante el desarrollo de iKropp y TeAchei, donde trabajó principalmente en desarrollo mobile y frontend. A lo largo de ese período, demostró compromiso, responsabilidad y una gran capacidad de transformar requisitos en funcionalidades intuitivas y bien ejecutadas. Siempre buscó entender las necesidades del producto antes de implementar las soluciones, contribuyendo a una mejor experiencia para los usuarios. Además de la parte técnica, se destacó por el trabajo en equipo, la facilidad de comunicación y la disposición a colaborar en la resolución de problemas y en la evolución continua del sistema. Es un profesional que aprende rápido, acepta desafíos y mantiene la calidad de las entregas incluso en proyectos con constantes cambios de prioridad. Recomiendo a Vini para cualquier equipo que busque un desarrollador dedicado, comprometido y con buena experiencia en desarrollo mobile y frontend. Estoy seguro de que seguirá aportando mucho valor a los proyectos de los que forme parte.",
      jp: "iKroppとTeAcheiの開発でViniciusと一緒に働く機会があり、彼は主にモバイルとフロントエンドの開発を担当しました。その期間を通じて、責任感と誠実さ、そして要件を直感的でよくできた機能に落とし込む優れた力を示しました。ソリューションを実装する前に常にプロダクトのニーズを理解しようとし、ユーザー体験の向上に貢献しました。技術面に加え、チームワーク、コミュニケーションのしやすさ、問題解決とシステムの継続的な改善に協力する姿勢でも際立っていました。素早く学び、挑戦を引き受け、優先順位が頻繁に変わるプロジェクトでも成果の品質を保てるプロフェッショナルです。献身的で責任感があり、モバイルとフロントエンド開発の経験が豊富な開発者を求めるどのチームにもViniを推薦します。これからも参加するプロジェクトに大きな価値をもたらし続けると確信しています。",
      fr: "J'ai eu l'occasion de travailler avec Vinicius pendant le développement d'iKropp et de TeAchei, où il a surtout travaillé sur le développement mobile et frontend. Tout au long de cette période, il a fait preuve d'engagement, de responsabilité et d'une excellente capacité à transformer des exigences en fonctionnalités intuitives et bien exécutées. Il a toujours cherché à comprendre les besoins du produit avant d'implémenter les solutions, contribuant à une meilleure expérience pour les utilisateurs. Au-delà de la technique, il s'est distingué par son esprit d'équipe, sa facilité de communication et sa volonté de collaborer à la résolution des problèmes et à l'évolution continue du système. C'est un professionnel qui apprend vite, relève les défis et maintient la qualité de ses livrables même dans des projets aux priorités qui changent sans cesse. Je recommande Vini à toute équipe qui cherche un développeur dévoué, engagé et avec une bonne expérience en développement mobile et frontend. Je suis certain qu'il continuera à apporter beaucoup de valeur aux projets dont il fera partie.",
    },
    highlight: {
      pt: "Sempre buscou entender as necessidades do produto antes de implementar as soluções, contribuindo para uma experiência melhor para os usuários.",
      en: "He always sought to understand the product's needs before implementing solutions, contributing to a better experience for users.",
      es: "Siempre buscó entender las necesidades del producto antes de implementar las soluciones, contribuyendo a una mejor experiencia para los usuarios.",
      jp: "ソリューションを実装する前に常にプロダクトのニーズを理解しようとし、ユーザー体験の向上に貢献しました。",
      fr: "Il a toujours cherché à comprendre les besoins du produit avant d'implémenter les solutions, contribuant à une meilleure expérience pour les utilisateurs.",
    },
  },
  {
    name: "Paulo Junior",
    photo: "/recomendations/paulo-ikropp.jpeg",
    role: { pt: "Gerente de Tecnologia · Faculdade Famart", en: "Technology Manager · Faculdade Famart", es: "Gerente de Tecnología · Faculdade Famart", jp: "テクノロジーマネージャー · Faculdade Famart", fr: "Responsable technologie · Faculdade Famart" },
    relation: { pt: "Foi gestor direto do Vinicius (iKropp e TeAchei)", en: "Managed Vinicius directly (iKropp and TeAchei)", es: "Fue gestor directo de Vinicius (iKropp y TeAchei)", jp: "Viniciusの直属の上司（iKropp、TeAchei）", fr: "A été le manager direct de Vinicius (iKropp et TeAchei)" },
    date: "2026-07-16",
    quote: {
      pt: "Tive a oportunidade de trabalhar com o Vinicius em projetos como o iKropp e o TeAchei, e pude acompanhar de perto sua evolução e dedicação em cada desafio. O Vinicius é um profissional comprometido, com grande capacidade de aprender rapidamente e transformar conhecimento em entregas de qualidade. Sempre demonstrou responsabilidade, curiosidade técnica e disposição para buscar as melhores soluções, contribuindo de forma consistente para o sucesso dos projetos.",
      en: "I had the opportunity to work with Vinicius on projects like iKropp and TeAchei, and closely followed his growth and dedication in every challenge. Vinicius is a committed professional, with a great ability to learn quickly and turn knowledge into quality deliveries. He always showed responsibility, technical curiosity and willingness to seek the best solutions, contributing consistently to the projects' success.",
      es: "Tuve la oportunidad de trabajar con Vinicius en proyectos como iKropp y TeAchei, y pude seguir de cerca su evolución y dedicación en cada desafío. Vinicius es un profesional comprometido, con gran capacidad de aprender rápido y transformar conocimiento en entregas de calidad. Siempre demostró responsabilidad, curiosidad técnica y disposición para buscar las mejores soluciones, contribuyendo de forma constante al éxito de los proyectos.",
      jp: "iKroppやTeAcheiなどのプロジェクトでViniciusと働く機会があり、あらゆる課題での成長と献身を間近で見てきました。Viniciusは責任感のあるプロフェッショナルで、素早く学び、知識を質の高い成果に変える力に優れています。常に責任感、技術的好奇心、最善の解決策を探る姿勢を示し、プロジェクトの成功に一貫して貢献してきました。",
      fr: "J'ai eu l'occasion de travailler avec Vinicius sur des projets comme iKropp et TeAchei, et de suivre de près son évolution et son engagement face à chaque défi. Vinicius est un professionnel investi, avec une grande capacité à apprendre vite et à transformer ses connaissances en livrables de qualité. Il a toujours fait preuve de responsabilité, de curiosité technique et de volonté de chercher les meilleures solutions, contribuant de façon constante au succès des projets.",
    },
    highlight: {
      pt: "O Vinicius é um profissional comprometido, com grande capacidade de aprender rapidamente e transformar conhecimento em entregas de qualidade.",
      en: "Vinicius is a committed professional, with a great ability to learn quickly and turn knowledge into quality deliveries.",
      es: "Vinicius es un profesional comprometido, con gran capacidad de aprender rápido y transformar conocimiento en entregas de calidad.",
      jp: "Viniciusは責任感のあるプロフェッショナルで、素早く学び、知識を質の高い成果に変える力に優れています。",
      fr: "Vinicius est un professionnel investi, avec une grande capacité à apprendre vite et à transformer ses connaissances en livrables de qualité.",
    },
  },
  {
    name: "Luciano Santos",
    photo: "/recomendations/luciano.png",
    role: { pt: "Senior AI FullStack Developer · HubXP", en: "Senior AI FullStack Developer · HubXP", es: "Senior AI FullStack Developer · HubXP", jp: "シニアAIフルスタック開発者 · HubXP", fr: "Senior AI FullStack Developer · HubXP" },
    relation: { pt: "Trabalhou com o Vinicius como sênior, sem gestão direta", en: "Was senior to Vinicius, without managing him directly", es: "Trabajó con Vinicius como senior, sin gestión directa", jp: "Viniciusの先輩（直接の管理はなし）", fr: "Était senior par rapport à Vinicius, sans le manager directement" },
    date: "2026-12-06",
    quote: {
      pt: "O Vinicius é um profissional esforçado e com muita curiosidade. Isso o leva a se aprofundar e pesquisar a solução de qualquer problema com muito empenho e dedicação. Quando se trata de ajudar, está sempre disposto e disponível. Não tem tempo ruim com ele. Recomendo de olhos fechados.",
      en: "Vinicius is a hard-working professional with a lot of curiosity. That leads him to dig deep and research the solution to any problem with great effort and dedication. When it comes to helping, he's always willing and available. Nothing fazes him. I recommend him without hesitation.",
      es: "Vinicius es un profesional esforzado y con mucha curiosidad. Eso lo lleva a profundizar e investigar la solución de cualquier problema con mucho empeño y dedicación. Cuando se trata de ayudar, siempre está dispuesto y disponible. Con él no hay mal momento. Lo recomiendo con los ojos cerrados.",
      jp: "Viniciusは努力家で、好奇心旺盛なプロフェッショナルです。そのため、どんな問題でも熱意と献身をもって深く掘り下げ、解決策を調べ抜きます。人を助けることにはいつも前向きで、快く応じてくれます。どんなときも頼りになります。迷わず推薦します。",
      fr: "Vinicius est un professionnel travailleur et très curieux. Cela le pousse à approfondir et à chercher la solution à n'importe quel problème avec beaucoup d'engagement. Quand il s'agit d'aider, il est toujours prêt et disponible. Rien ne le décourage. Je le recommande les yeux fermés.",
    },
    highlight: {
      pt: "O Vinicius é um profissional esforçado e com muita curiosidade. Isso o leva a se aprofundar e pesquisar a solução de qualquer problema com muito empenho e dedicação.",
      en: "Vinicius is a hard-working professional with a lot of curiosity. That leads him to dig deep and research the solution to any problem with great effort and dedication.",
      es: "Vinicius es un profesional esforzado y con mucha curiosidad. Eso lo lleva a profundizar e investigar la solución de cualquier problema con mucho empeño y dedicación.",
      jp: "Viniciusは努力家で、好奇心旺盛なプロフェッショナルです。そのため、どんな問題でも熱意と献身をもって深く掘り下げ、解決策を調べ抜きます。",
      fr: "Vinicius est un professionnel travailleur et très curieux. Cela le pousse à approfondir et à chercher la solution à n'importe quel problème avec beaucoup d'engagement.",
    },
  },
]

/** As que aparecem no site (sem as marcadas como `hidden`). */
export const recommendations = allRecommendations.filter((r) => !r.hidden)

/** Outras recomendações públicas no LinkedIn que o site não cita: só nome e
 *  foto, no card que leva ao LinkedIn (/sobre). Fotos salvas pelo Vinicius. */
export const moreOnLinkedIn: { name: string; photo: string }[] = [
  { name: "Adriano F.", photo: "/recomendations/adriano-chattie.png" },
  { name: "Jefferson Da Silva Lima", photo: "/recomendations/jefferson-gestiva.png" },
  { name: "Deyvidy Alves", photo: "/recomendations/deyvidy.jpeg" },
  { name: "Duan Dornelles", photo: "/recomendations/duan.png" },
]
