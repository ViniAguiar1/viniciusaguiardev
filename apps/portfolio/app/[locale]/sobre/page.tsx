import Link from "next/link"
import { getDictionary, getLocale, t } from "@repo/i18n/server"
import { buildAlternates, localePath } from "@repo/i18n"
import { FadeIn } from "@/components/fade-in"
import { SectionEyebrow } from "@repo/ui/components/section-eyebrow"
import { OpenToWork } from "@repo/shell/open-to-work"
import { RecommendationList } from "@/components/recommendations"
import { yearsOfExperience } from "@/data/experiences"

export async function generateMetadata() {
  const locale = await getLocale()
  return {
    title: t(locale, { pt: "Sobre", en: "About", es: "Acerca", jp: "プロフィール", fr: "À propos" }),
    description: t(locale, { pt: "Quem é Vinicius Aguiar, engenheiro de software focado em IA aplicada: o que ele leva para um time e o que dizem do trabalho dele.", en: "Who Vinicius Aguiar is, a software engineer focused on applied AI: what he brings to a team and what people say about his work.", es: "Quién es Vinicius Aguiar, ingeniero de software enfocado en IA aplicada: lo que aporta a un equipo y lo que dicen de su trabajo.", jp: "応用AIに注力するソフトウェアエンジニア、Vinicius Aguiarの紹介。チームにもたらすものと、仕事への推薦の言葉。", fr: "Qui est Vinicius Aguiar, ingénieur logiciel spécialisé en IA appliquée : ce qu'il apporte à une équipe et ce qu'on dit de son travail." }),
    alternates: buildAlternates("/sobre", locale),
  }
}

export default async function SobrePage() {
  const locale = await getLocale()
  const dict = getDictionary(locale)
  const years = yearsOfExperience()

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
      <header className="mb-8">
        <SectionEyebrow index="01">
            {t(locale, { pt: "Sobre", en: "About", es: "Acerca", jp: "プロフィール", fr: "À propos" })}
          </SectionEyebrow>
          <h1 className="font-serif font-normal leading-[1.02] tracking-[-0.01em] text-fg [font-size:clamp(2.25rem,4.4vw,3.5rem)]">{dict.about.title}</h1>
        <p className="text-mu mt-2">{dict.about.subtitle}</p>
        <OpenToWork className="mt-5" />
      </header>

      {/* Bio sem caixa: envolver prosa numa borda nao acrescenta nada, e as
          seis caixas identicas empilhadas davam o mesmo peso visual para bio,
          skills, experiencia e contato. Agora sao secoes separadas por filete,
          com eyebrow numerado — o mesmo idioma da home e da /projetos. */}
      <FadeIn>
        <section className="max-w-2xl">

        
          
            <p className="mt-4 leading-relaxed">
              {t(locale, { pt: `Engenheiro de software focado em IA aplicada, com ${years}+ anos de experiência: construo SaaS do zero até produção e agentes de IA que executam ações reais, com evals, RAG e custo sob controle — em TypeScript, Next.js e Postgres.`, en: `Software engineer focused on applied AI, with ${years}+ years of experience: I build SaaS from zero to production and AI agents that take real actions, with evals, RAG and cost under control — in TypeScript, Next.js and Postgres.`, es: `Ingeniero de software enfocado en IA aplicada, con ${years}+ años de experiencia: construyo SaaS de cero a producción y agentes de IA que ejecutan acciones reales, con evals, RAG y costo bajo control — en TypeScript, Next.js y Postgres.`, jp: `応用AIに注力する、経験${years}年以上のソフトウェアエンジニア。SaaSをゼロから本番まで構築し、評価・RAG・コスト管理を備えた、実際に操作を実行するAIエージェントを作る。TypeScript、Next.js、Postgres。`, fr: `Ingénieur logiciel spécialisé en IA appliquée, avec ${years}+ ans d'expérience : je construis des SaaS de zéro jusqu'à la production et des agents IA qui exécutent de vraies actions, avec evals, RAG et coûts maîtrisés — en TypeScript, Next.js et Postgres.` })}
            </p>

            <p className="mt-3 leading-relaxed text-sm text-mu">
              {t(locale, { pt: "Na Chattie, atuo de ponta a ponta num AI SDR (prospecção no LinkedIn com IA) usado por 200+ empresas pagantes: da investigação com dados de produção ao prompt, ao custo de IA e à feature em produção. Reconstruí o inbox principal (~20.000 registros por workspace) com paginação cursor-based e virtualização de lista — reduzindo o payload inicial de ~6,7 MB para ~19 KB (~400x) e eliminando travamentos de interface.", en: "At Chattie, I work end to end on an AI SDR (AI-driven LinkedIn prospecting) used by 200+ paying companies: from investigating with production data to the prompt, the AI cost and the feature in production. I rebuilt the main inbox (~20,000 records per workspace) with cursor-based pagination and list virtualization — cutting the initial payload from ~6.7 MB to ~19 KB (~400x) and eliminating UI freezes.", es: "En Chattie, trabajo de punta a punta en un AI SDR (prospección en LinkedIn con IA) usado por 200+ empresas que pagan: de la investigación con datos de producción al prompt, al costo de IA y a la feature en producción. Reconstruí el inbox principal (~20.000 registros por workspace) con paginación cursor-based y virtualización de lista — reduciendo el payload inicial de ~6,7 MB a ~19 KB (~400x) y eliminando bloqueos de interfaz.", jp: "Chattieでは、200社以上の有料企業が使うAI SDR（AIによるLinkedIn営業）をエンドツーエンドで担当しています。本番データでの調査からプロンプト、AIコスト、本番の機能まで。メインインボックス（ワークスペースあたり約20,000件）をカーソルベースのページネーションとリスト仮想化で再構築し、初期ペイロードを約6.7MBから約19KBへ（約1/400）削減、UIのフリーズを解消しました。", fr: "Chez Chattie, je travaille de bout en bout sur un AI SDR (prospection LinkedIn par IA) utilisé par 200+ entreprises payantes : de l'enquête sur les données de production au prompt, au coût IA et à la fonctionnalité en production. J'ai reconstruit l'inbox principale (~20 000 enregistrements par workspace) avec une pagination cursor-based et une virtualisation de liste — réduisant le payload initial de ~6,7 MB à ~19 KB (~400x) et éliminant les blocages de l'interface." })}
            </p>

            <p className="mt-3 leading-relaxed text-sm text-mu">
              {t(locale, { pt: "Capacidade full-stack como diferencial: integrações de pagamento, arquitetura multi-tenant, sistemas de IA (Anthropic Claude, Vercel AI SDK) e entrega em cloud (AWS, CI/CD) — sempre operando produtos SaaS reais em produção.", en: "Full-stack range as a differentiator: payment integrations, multi-tenant architecture, AI systems (Anthropic Claude, Vercel AI SDK) and cloud delivery (AWS, CI/CD) — always operating real SaaS products in production.", es: "Capacidad full-stack como diferencial: integraciones de pago, arquitectura multi-tenant, sistemas de IA (Anthropic Claude, Vercel AI SDK) y entrega en cloud (AWS, CI/CD) — siempre operando productos SaaS reales en producción.", jp: "フルスタック対応力が強み：決済連携、マルチテナントアーキテクチャ、AIシステム（Anthropic Claude、Vercel AI SDK）、クラウドデリバリー（AWS、CI/CD） — 常に実際のSaaSプロダクトを本番環境で運用。", fr: "Une capacité full-stack comme atout : intégrations de paiement, architecture multi-tenant, systèmes d'IA (Anthropic Claude, Vercel AI SDK) et déploiement cloud (AWS, CI/CD) — toujours sur des produits SaaS réels en production." })}
            </p>
        </section>
      </FadeIn>

      <div className="my-10 h-px bg-line" />

      {/* O que um time de produto em escala (big tech, fintech) avalia: IA
          medida, dinheiro de verdade, escala e qualidade. Só números que já
          estão publicados nos cases (vox-case.ts, chattie-case.ts). */}
      <FadeIn>
        <section>
          <SectionEyebrow index="02">
            {t(locale, { pt: "O que eu levo para um time", en: "What I bring to a team", es: "Lo que llevo a un equipo", jp: "チームにもたらすもの", fr: "Ce que j'apporte à une équipe" })}
          </SectionEyebrow>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {[
              {
                title: t(locale, { pt: "IA em produção, medida", en: "AI in production, measured", es: "IA en producción, medida", jp: "計測された本番のAI", fr: "IA en production, mesurée" }),
                desc: t(locale, { pt: "Evals com checagens determinísticas e LLM-as-judge (97–100% na Vox; 62% → 96% no agente deste site), comparação de 5 modelos, prompt caching que cortou 50% do custo por resposta e custo de IA atribuído por cliente e feature.", en: "Evals with deterministic checks and LLM-as-judge (97–100% at Vox; 62% → 96% on this site's agent), a 5-model comparison, prompt caching that cut cost per response by 50%, and AI cost attributed per customer and feature.", es: "Evals con verificaciones determinísticas y LLM-as-judge (97–100% en Vox; 62% → 96% en el agente de este sitio), comparación de 5 modelos, prompt caching que redujo 50% el costo por respuesta y costo de IA atribuido por cliente y feature.", jp: "決定的チェックとLLM-as-judgeによる評価（Voxで97〜100%、このサイトのエージェントで62%→96%）、5モデルの比較、応答あたりのコストを50%削減したプロンプトキャッシュ、顧客・機能ごとのAIコスト計上。", fr: "Evals avec vérifications déterministes et LLM-as-judge (97–100 % chez Vox ; 62 % → 96 % pour l'agent de ce site), comparaison de 5 modèles, prompt caching qui a réduit de 50 % le coût par réponse et coût IA attribué par client et par feature." }),
              },
              {
                title: t(locale, { pt: "Pagamentos e dinheiro de verdade", en: "Payments and real money", es: "Pagos y dinero real", jp: "決済と実際のお金", fr: "Paiements et argent réel" }),
                desc: t(locale, { pt: "Pix Automático na Stripe, emissão de NFC-e, NFS-e e NF-e, webhooks com validação de assinatura, idempotência e reconciliação. R$ 372 mil processados em 30 dias num ERP que construí.", en: "Pix Automático on Stripe, NFC-e, NFS-e and NF-e invoicing, webhooks with signature validation, idempotency and reconciliation. R$ 372k processed in 30 days in an ERP I built.", es: "Pix Automático en Stripe, emisión de NFC-e, NFS-e y NF-e, webhooks con validación de firma, idempotencia y conciliación. R$ 372 mil procesados en 30 días en un ERP que construí.", jp: "StripeでのPix Automático、NFC-e・NFS-e・NF-eの発行、署名検証・冪等性・照合を備えたWebhook。自ら構築したERPで30日間にR$ 37.2万を処理。", fr: "Pix Automático sur Stripe, émission de NFC-e, NFS-e et NF-e, webhooks avec validation de signature, idempotence et réconciliation. 372 000 R$ traités en 30 jours dans un ERP que j'ai construit." }),
              },
              {
                title: t(locale, { pt: "Escala e causa raiz", en: "Scale and root cause", es: "Escala y causa raíz", jp: "スケールと根本原因", fr: "Échelle et cause racine" }),
                desc: t(locale, { pt: "85 mil mensagens por mês num AI SDR com 200+ empresas pagantes. Inbox de ~6,7 MB → ~19 KB por requisição; clique de 0,9 s → ~60 ms, investigado com dados de produção.", en: "85k messages a month in an AI SDR with 200+ paying companies. Inbox from ~6.7 MB → ~19 KB per request; a click from 0.9 s → ~60 ms, investigated with production data.", es: "85 mil mensajes al mes en un AI SDR con 200+ empresas que pagan. Inbox de ~6,7 MB → ~19 KB por solicitud; clic de 0,9 s → ~60 ms, investigado con datos de producción.", jp: "有料企業200社以上のAI SDRで月8.5万メッセージ。インボックスを1リクエストあたり約6.7MB→約19KBに、クリックを0.9秒→約60msに。本番データで調査。", fr: "85 000 messages par mois dans un AI SDR avec 200+ entreprises payantes. Inbox de ~6,7 MB → ~19 KB par requête ; un clic de 0,9 s → ~60 ms, analysé avec les données de production." }),
              },
              {
                title: t(locale, { pt: "Qualidade e segurança", en: "Quality and security", es: "Calidad y seguridad", jp: "品質とセキュリティ", fr: "Qualité et sécurité" }),
                desc: t(locale, { pt: "Multi-tenant com 175 políticas de RLS e 2.396 testes. Humano no circuito antes de a IA agir em nome do cliente e mitigação de prompt injection.", en: "Multi-tenant with 175 RLS policies and 2,396 tests. Human in the loop before the AI acts on the customer's behalf, and prompt-injection mitigation.", es: "Multi-tenant con 175 políticas de RLS y 2.396 tests. Humano en el circuito antes de que la IA actúe en nombre del cliente y mitigación de prompt injection.", jp: "175のRLSポリシーと2,396のテストを備えたマルチテナント。AIが顧客に代わって動く前の人間による確認と、プロンプトインジェクション対策。", fr: "Multi-tenant avec 175 politiques RLS et 2 396 tests. Humain dans la boucle avant que l'IA n'agisse au nom du client, et atténuation du prompt injection." }),
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-line bg-card p-5">
                <h3 className="text-sm font-medium text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mu">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      <div className="my-10 h-px bg-line" />

      <FadeIn>
        <section id="recomendacoes" className="scroll-mt-20">
          <SectionEyebrow index="03">
            {t(locale, { pt: "O que dizem", en: "What people say", es: "Lo que dicen", jp: "推薦の言葉", fr: "Ce qu'on en dit" })}
          </SectionEyebrow>
          <RecommendationList locale={locale} />
        </section>
      </FadeIn>

      <div className="my-10 h-px bg-line" />

      <FadeIn>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Link
            href={localePath(locale, "/experiencia")}
            className="group inline-flex items-center gap-3 text-sm text-fg transition-colors hover:text-mu"
          >
            {t(locale, { pt: "Ver trajetória completa", en: "See full track record", es: "Ver trayectoria completa", jp: "経歴をすべて見る", fr: "Voir le parcours complet" })}
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href={localePath(locale, "/projetos")}
            className="group inline-flex items-center gap-3 text-sm text-mu transition-colors hover:text-fg"
          >
            {t(locale, { pt: "Ver todos os projetos", en: "See all projects", es: "Ver todos los proyectos", jp: "すべてのプロジェクトを見る", fr: "Voir tous les projets" })}
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </FadeIn>
    </div>
  )
}
