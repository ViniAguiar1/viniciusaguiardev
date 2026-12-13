import { getAllPosts } from "@/lib/posts"
import { cn, MONO_CHIP } from "@repo/ui/utils"
import Link from "next/link"
import Image from "next/image"
import { ArrowUp } from "lucide-react"
import { getDictionary, getLocale, t } from "@repo/i18n/server"
import { localePath } from "@repo/i18n"
import { JsonLd } from "@/components/json-ld"
import { FadeIn } from "@/components/fade-in"
import { SectionEyebrow } from "@repo/ui/components/section-eyebrow"
import { FeaturedCases } from "@/components/featured-cases"
import { TypingPlaceholderInput } from "@/components/typing-placeholder-input"
import { IntroSplash } from "@/components/intro-splash"
import { OpenToWork } from "@repo/shell/open-to-work"
import { RecommendationHighlight } from "@/components/recommendations"
import { RECOMMENDATIONS_URL } from "@/data/recommendations"

// Roda antes do hero pintar (script inline no HTML). Na primeira visita da
// sessão marca a entrada para tocar; depois que ela acaba, vira "seen" para
// não repetir ao voltar para a home por navegação client-side.
// Clique ou tecla durante a abertura pulam tudo: "seen" tira as animações e
// o site aparece pronto.
const INTRO_SCRIPT = `try{var h=document.documentElement;if(sessionStorage.getItem("intro-seen")){h.dataset.intro="seen"}else{sessionStorage.setItem("intro-seen","1");h.dataset.intro="play";var done=function(){h.dataset.intro="seen";removeEventListener("pointerdown",done);removeEventListener("keydown",done)};addEventListener("pointerdown",done);addEventListener("keydown",done);setTimeout(done,4400)}}catch(e){}`

const rise = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties

export default async function Home() {
  const locale = await getLocale()
  // Curadoria: a home mostra só os posts com showOnHome (todos seguem na busca e no sitemap)
  const articles = getAllPosts(locale).filter((article) => article.showOnHome)
  const dict = getDictionary(locale)

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-10">
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <IntroSplash />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Vinicius Aguiar",
          url: "https://viniciusaguiardev.com.br",
          description: dict.home.description,
          author: {
            "@type": "Person",
            name: "Vinicius Aguiar",
            jobTitle: "Software Engineer · Applied AI",
            url: "https://viniciusaguiardev.com.br",
            sameAs: [
              "https://github.com/ViniAguiar1",
              "https://www.linkedin.com/in/viniciusaguiar-araujo/",
            ],
          },
        }}
      />

      {/* O hero antigo (nome e cargo) saiu em 2026-09-20 por repetir a
          sidebar. Este é outro: a porta de entrada do agente. Um GET simples
          para /agente?q=…, sem JS — a página do agente envia a pergunta. O h1
          continua único na página. */}
      <section className="mb-20 pt-6 sm:pt-12">
        <h1 className="sr-only">{dict.home.title}</h1>
        {/* Selo de vagas e posicionamento: o recrutador entende em 5 segundos
            quem é, o que faz e se está disponível, antes de interagir com o
            agente. No mobile a sidebar vira drawer, então isto é o que ele vê. */}
        <div className="intro-rise mb-6" style={rise(200)}>
          <OpenToWork />
        </div>
        <p aria-hidden className="max-w-2xl font-serif text-fg leading-[1.02] tracking-[-0.01em] [font-size:clamp(2.5rem,5.5vw,4.25rem)]">
          {dict.agent.heading.split(" ").map((word, i, words) => (
            <span key={i}>
              <span className="intro-word" style={{ "--i": i } as React.CSSProperties}>{word}</span>
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </p>
        <p className="intro-rise mt-5 max-w-2xl text-[17px] leading-relaxed text-fg" style={rise(420)}>
          {t(locale, {
            pt: "Vinicius Aguiar, engenheiro de software focado em IA aplicada. Coloca agentes de IA em produção com evals e custo por cliente medidos: num AI SDR com 200+ empresas pagantes e num ERP que processou R$ 372 mil em 30 dias, com Pix Automático.",
            en: "Vinicius Aguiar, software engineer focused on applied AI. He ships AI agents to production with evals and per-customer cost measured: in an AI SDR with 200+ paying companies and in an ERP that processed R$ 372k in 30 days, with Pix Automático.",
            es: "Vinicius Aguiar, ingeniero de software enfocado en IA aplicada. Lleva agentes de IA a producción con evals y costo por cliente medidos: en un AI SDR con 200+ empresas que pagan y en un ERP que procesó R$ 372 mil en 30 días, con Pix Automático.",
            jp: "Vinicius Aguiar、応用AIに注力するソフトウェアエンジニア。評価と顧客ごとのコストを計測しながらAIエージェントを本番に投入：有料企業200社以上のAI SDRと、30日間でR$ 37.2万を処理したERP（Pix Automático対応）。",
            fr: "Vinicius Aguiar, ingénieur logiciel spécialisé en IA appliquée. Il met des agents IA en production avec evals et coût par client mesurés : dans un AI SDR avec 200+ entreprises payantes et dans un ERP qui a traité 372 000 R$ en 30 jours, avec Pix Automático.",
          })}
        </p>
        <p className="intro-rise mt-2 max-w-xl text-sm text-mu" style={rise(480)}>{dict.agent.subtitle}</p>
        <form action={localePath(locale, "/agente")} method="get" className="intro-rise mt-8 max-w-2xl" style={rise(520)}>
          <div className="flex items-center gap-2 rounded-2xl border border-line bg-card p-2 pl-4 shadow-sm focus-within:border-field transition-colors">
            <TypingPlaceholderInput
              placeholder={dict.agent.placeholder}
              examples={dict.agent.suggestions}
              className="min-w-0 flex-1 bg-transparent py-2 text-[15px] placeholder:text-mu"
            />
            <button type="submit" aria-label={dict.agent.send} className="flex size-9 shrink-0 items-center justify-center rounded-full bg-fg text-canvas">
              <ArrowUp className="size-4" />
            </button>
          </div>
        </form>
        <div className="intro-rise mt-4 flex max-w-2xl flex-wrap gap-2" style={rise(620)}>
          {dict.agent.suggestions.map((q) => (
            <Link
              key={q}
              href={`${localePath(locale, "/agente")}?q=${encodeURIComponent(q)}`}
              className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm text-mu transition-colors hover:border-field hover:text-fg"
            >
              {q}
            </Link>
          ))}
        </div>
      </section>

      {/* Cases em destaque (data/featured-cases.ts). Substituem a faixa de
          resultados: os números agora vivem dentro de cada case. */}
      <section className="intro-rise mb-20" style={rise(740)}>
        <SectionEyebrow index="01">
          {t(locale, { pt: "Cases em destaque", en: "Featured work", es: "Casos destacados", jp: "注目のケース", fr: "Projets phares" })}
        </SectionEyebrow>
        <h2 className="mb-5 text-2xl font-medium tracking-[-0.02em] text-fg">
          {t(locale, { pt: "Três formas de provar o trabalho", en: "Three kinds of proof", es: "Tres formas de probar el trabajo", jp: "仕事を示す3つのケース", fr: "Trois façons de le prouver" })}
        </h2>
        <FeaturedCases locale={locale} cta={t(locale, { pt: "Ver case", en: "View case", es: "Ver caso", jp: "ケースを見る", fr: "Voir le projet" })} />
      </section>

      {/* Prova social logo depois dos cases, em carrossel que começa pela do
          engenheiro sênior do Mercado Livre: fala direto com o público que o
          site mira. O carrossel já mostra todos os trechos (os mesmos do
          /sobre), então o link leva ao texto completo no LinkedIn. */}
      <FadeIn>
        <section className="mb-20">
          <RecommendationHighlight locale={locale} />
          <a href={RECOMMENDATIONS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-mu underline-offset-4 transition hover:text-fg hover:underline">
            {t(locale, { pt: "Ler as recomendações completas no LinkedIn", en: "Read the full recommendations on LinkedIn", es: "Leer las recomendaciones completas en LinkedIn", jp: "推薦の全文をLinkedInで読む", fr: "Lire les recommandations complètes sur LinkedIn" })} →
          </a>
        </section>
      </FadeIn>

      {/* ENGINEERING PREVIEW */}
      <FadeIn delay={100}>
        <section className="mb-16">
          <SectionEyebrow index="02">
            {t(locale, { pt: "Engenharia", en: "Engineering", es: "Ingeniería", jp: "エンジニアリング", fr: "Ingénierie" })}
          </SectionEyebrow>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-fg">
              {t(locale, { pt: "Como eu penso sobre sistemas", en: "How I think about systems", es: "Cómo pienso sobre sistemas", jp: "システムをどう設計するか", fr: "Comment je pense les systèmes" })}
            </h2>
            <Link
              href={localePath(locale, "/engenharia")}
              className="text-sm text-mu hover:text-fg transition inline-flex items-center gap-1"
            >
              {t(locale, { pt: "Ver tudo", en: "See all", es: "Ver todo", jp: "すべて見る", fr: "Voir tout" })}
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                topicId: "frontend-performance",
                title: t(locale, { pt: "Performance de Frontend", en: "Frontend Performance", es: "Performance de Frontend", jp: "フロントエンドパフォーマンス", fr: "Performance Frontend" }),
                desc: t(locale, { pt: "Reconstrução de inbox com paginação cursor-based e virtualização de lista — payload de 6,7 MB para 19 KB (~400x), sem travamentos com milhares de registros.", en: "Inbox rebuild with cursor-based pagination and list virtualization — payload from 6.7 MB down to 19 KB (~400x), no UI freezes with thousands of records.", es: "Reconstrucción de inbox con paginación cursor-based y virtualización de lista — payload de 6,7 MB a 19 KB (~400x), sin bloqueos con miles de registros.", jp: "カーソルベースのページネーションとリスト仮想化によるインボックス再構築 — ペイロードを6.7MBから19KBへ（約1/400）、数千件でもUIフリーズなし。", fr: "Reconstruction de l'inbox avec pagination cursor-based et virtualisation de liste — payload de 6,7 MB à 19 KB (~400x), sans blocages avec des milliers d'enregistrements." }),
                icon: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
              },
              {
                topicId: "multi-tenant",
                title: t(locale, { pt: "Multi-tenant + RLS", en: "Multi-tenant + RLS", es: "Multi-tenant + RLS", jp: "マルチテナント + RLS", fr: "Multi-tenant + RLS" }),
                desc: t(locale, { pt: "Banco compartilhado com tenant_id, Row Level Security e índices compostos para isolamento real.", en: "Shared database with tenant_id, Row Level Security and composite indexes for real isolation.", es: "Base compartida con tenant_id, Row Level Security e índices compuestos para aislamiento real.", jp: "tenant_idを使った共有データベース、Row Level Security、複合インデックスによる実質的な分離。", fr: "Base de données partagée avec tenant_id, Row Level Security et index composites pour une isolation réelle." }),
                icon: "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125",
              },
              {
                topicId: "payments",
                title: t(locale, { pt: "Pagamentos & Webhooks", en: "Payments & Webhooks", es: "Pagos & Webhooks", jp: "決済 & Webhook", fr: "Paiements & Webhooks" }),
                desc: t(locale, { pt: "Idempotência, validação de assinatura, dead letter queue e reconciliação com Asaas e Mercado Pago.", en: "Idempotency, signature validation, dead letter queue and reconciliation with Asaas and Mercado Pago.", es: "Idempotencia, validación de firma, dead letter queue y reconciliación con Asaas y Mercado Pago.", jp: "冪等性、署名検証、デッドレターキュー、AsaasおよびMercado Pagoとの照合。", fr: "Idempotence, validation de signature, dead letter queue et réconciliation avec Asaas et Mercado Pago." }),
                icon: "M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z",
              },
            ].map((topic) => (
              <Link
                key={topic.title}
                href={localePath(locale, `/engenharia?topic=${topic.topicId}`)}
                className="rounded-xl group border border-line bg-card p-4 transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5 text-mu mb-2" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d={topic.icon} />
                </svg>
                <h3 className="text-sm font-semibold mb-1">{topic.title}</h3>
                <p className="text-xs text-mu leading-relaxed">{topic.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* POSTS */}
      <section className="border-t border-line pt-12 mb-16">

        <SectionEyebrow index="03">
          {t(locale, { pt: "Escrita", en: "Writing", es: "Escritura", jp: "執筆", fr: "Écrits" })}
        </SectionEyebrow>

        {/* A seção não tem título visível — sem um h2, os títulos dos posts
            ficam pendurados no heading da seção anterior. */}
        <h2 className="sr-only">
          {t(locale, { pt: "Escrita", en: "Writing", es: "Escritura", jp: "執筆", fr: "Écrits" })}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {articles.map((article, index) => (
            <FadeIn key={article.slug} delay={Math.min(index * 50, 200)}>
            <article className="rounded-xl border border-line bg-card flex flex-col min-h-45 transition-[transform,border-color] hover:-translate-y-1 hover:border-field relative cursor-pointer">
              <Link
                href={localePath(locale, `/posts/${article.slug}`)}
                aria-label={`Ir para ${article.title}`}
                className="absolute inset-0 z-10"
              />

              {/* A capa é decorativa: o título do post está logo abaixo, em
                  texto, então um alt descrevendo o render seria redundância
                  que o leitor de tela anuncia duas vezes. */}
              {article.cover ? (
                <div className="relative aspect-video border-b border-line overflow-hidden">
                  <Image
                    src={`/blog/${article.slug}/cover.webp`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  {article.tag ? (
                    <span className={cn(MONO_CHIP, "absolute left-4 top-4 z-20 bg-canvas/80 backdrop-blur-sm")}>
                      {article.tag}
                    </span>
                  ) : null}
                </div>
              ) : null}

              <div className="p-6 flex flex-col flex-1">

                {/* Sem capa o chip não tem onde se apoiar: entra no fluxo. */}
                {!article.cover && article.tag ? (
                  <span className={cn(MONO_CHIP, "self-start mb-4")}>
                    {article.tag}
                  </span>
                ) : null}

                <span className="text-xs text-mu block mb-1">
                  {article.date}
                  {article.readTime ? ` · ${article.readTime}` : null}
                </span>

                <h3 className="text-lg md:text-xl font-semibold mb-1 leading-snug">
                  {article.title}
                </h3>

                {article.description ? (
                  <p className="text-sm text-mu">
                    {article.description}
                  </p>
                ) : null}

              </div>

            </article>
            </FadeIn>
          ))}

        </div>

      </section>

    </div>
  )
}
