import type { ReactNode } from "react"
import { getDictionary, getLocale, t } from "@repo/i18n/server"
import { localePath } from "@repo/i18n"
import { SidebarInset, SidebarProvider } from "@repo/ui/components/sidebar"
import { AppSidebar } from "./app-sidebar"
import { PanelHeader } from "./panel-header"
import { Footer } from "./footer"
import { ThemeProvider } from "./theme-provider"
import { ZoneProvider } from "./zone-link"
import type { Zone } from "./zones"

// Moldura de dentro do <body>, igual em toda zona. <html>, fontes, Umami e o
// JSON-LD Organization ficam no layout de cada app (o check de AEO lê o
// layout.tsx do app). Layout de app: sidebar `inset` do shadcn na cor da
// moldura e o conteúdo num painel flutuante (SidebarInset).
export async function SiteShell({ zone, children }: { zone: Zone; children: ReactNode }) {
  const locale = await getLocale()
  const dict = getDictionary(locale)
  const section = (path: string, label: string) => ({ href: localePath(locale, `/${path}`), label })
  const sections = {
    agente: section("agente", dict.nav.agent),
    sobre: section("sobre", dict.nav.about),
    experiencia: section("experiencia", t(locale, { pt: "Experiência", en: "Experience", es: "Experiencia", jp: "経歴", fr: "Expérience" })),
    projetos: section("projetos", dict.nav.projects),
    engenharia: section("engenharia", dict.nav.engineering),
    posts: section("engenharia", dict.nav.engineering),
    skills: section("skills", t(locale, { pt: "Skills", en: "Skills", es: "Skills", jp: "スキル", fr: "Skills" })),
    uses: section("uses", dict.nav.uses),
    roadmap: section("roadmap", dict.nav.roadmap),
    busca: section("busca", t(locale, { pt: "Busca", en: "Search", es: "Búsqueda", jp: "検索", fr: "Recherche" })),
  }

  return (
    <ZoneProvider zone={zone}>
      <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
        <SidebarProvider>
          <AppSidebar />
          {/* overflow-x-clip, não hidden: hidden faz o painel virar scroll
              container sem nunca rolar — quem rola é a janela — e o sticky do
              cabeçalho deixaria de grudar. */}
          <SidebarInset className="min-w-0 overflow-x-clip">
            <PanelHeader
              homeHref={localePath(locale, "/")}
              homeLabel="Vinicius Aguiar"
              sections={sections}
              menuLabel={t(locale, { pt: "Abrir menu", en: "Open menu", es: "Abrir menú", jp: "メニューを開く", fr: "Ouvrir le menu" })}
            />
            <div className="flex flex-1 flex-col">{children}</div>
            <Footer />
          </SidebarInset>
        </SidebarProvider>
      </ThemeProvider>
    </ZoneProvider>
  )
}
