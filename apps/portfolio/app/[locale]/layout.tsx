import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"
import Script from "next/script"
import { SiteShell } from "@repo/shell/site-shell"
import { JsonLd } from "@/components/json-ld"
import {
  LOCALES,
  isLocale,
  localeToHtmlLang,
  localeToOgLocale,
  buildAlternates,
  SITE_URL,
  t,
  type Locale,
} from "@repo/i18n"
import "../globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

// Títulos display (font-serif em @repo/ui/styles/globals.css).
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

type LayoutProps = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) return {}
  const locale: Locale = rawLocale

  const title = t(locale, { pt: "Vinicius Aguiar — Senior Product Engineer | Applied AI, agentes de LLM e Next.js", en: "Vinicius Aguiar — Senior Product Engineer | Applied AI, LLM agents & Next.js", es: "Vinicius Aguiar — Senior Product Engineer | Applied AI, agentes de LLM y Next.js", jp: "Vinicius Aguiar — シニアプロダクトエンジニア | Applied AI・LLMエージェント・Next.js", fr: "Vinicius Aguiar — Senior Product Engineer | Applied AI, agents LLM et Next.js" })

  const description = t(locale, { pt: "Senior Product Engineer e Applied AI Engineer. Construo SaaS do zero até produção e agentes de IA que executam ações reais, com evals, RAG e custo sob controle. TypeScript, Next.js e Postgres.", en: "Senior Product Engineer and Applied AI Engineer. I build SaaS from zero to production and AI agents that take real actions, with evals, RAG and cost under control. TypeScript, Next.js and Postgres.", es: "Senior Product Engineer y Applied AI Engineer. Construyo SaaS de cero a producción y agentes de IA que ejecutan acciones reales, con evals, RAG y costo bajo control. TypeScript, Next.js y Postgres.", jp: "シニアプロダクトエンジニア兼Applied AIエンジニア。SaaSをゼロから本番まで構築し、評価・RAG・コスト管理を備えた、実際に操作を実行するAIエージェントを作る。TypeScript、Next.js、Postgres。", fr: "Senior Product Engineer et Applied AI Engineer. Je construis des SaaS de zéro jusqu'à la production et des agents IA qui exécutent de vraies actions, avec evals, RAG et coûts maîtrisés. TypeScript, Next.js et Postgres." })

  const ogLocale = localeToOgLocale(locale)

  return {
    title: {
      default: title,
      template: "%s | Vinicius Aguiar",
    },
    description,
    metadataBase: new URL(SITE_URL),
    alternates: buildAlternates("/", locale),
    openGraph: {
      type: "website",
      locale: ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale).map(localeToOgLocale),
      siteName: "Vinicius Aguiar",
      title,
      description,
      url: `${SITE_URL}/${locale}`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Vinicius Aguiar — Senior Product Engineer | Applied AI",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  }
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) notFound()
  const locale: Locale = rawLocale

  return (
    <html
      lang={localeToHtmlLang(locale)}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="793f27db-931a-4f7b-b7bb-402caabc6f1c"
          strategy="afterInteractive"
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Vinicius Aguiar",
            url: SITE_URL,
            logo: `${SITE_URL}/og-image.png`,
            sameAs: [
              "https://github.com/ViniAguiar1",
              "https://www.linkedin.com/in/viniciusaguiar-araujo/",
            ],
          }}
        />
        <SiteShell zone="portfolio">{children}</SiteShell>
      </body>
    </html>
  )
}
