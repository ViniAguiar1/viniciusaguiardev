"use client"

import { ChevronRight, PanelLeft } from "lucide-react"
import { usePathname } from "next/navigation"
import { useSidebar } from "@repo/ui/components/sidebar"
import { LanguageToggle } from "./language-toggle"
import { ModeToggle } from "./theme-toggle"
import { SearchButton } from "./search-button"
import { ZoneLink } from "./zone-link"

/**
 * Cabeçalho do painel de conteúdo: breadcrumb à esquerda, controles à
 * direita. Abaixo de 1024px a sidebar vira drawer e o gatilho aparece aqui.
 * `sections` mapeia o primeiro segmento depois do locale ao rótulo do menu.
 */
export function PanelHeader({
  homeHref,
  homeLabel,
  sections,
  menuLabel,
}: {
  homeHref: string
  homeLabel: string
  sections: Record<string, { href: string; label: string }>
  menuLabel: string
}) {
  const { toggleSidebar } = useSidebar()
  const pathname = usePathname() ?? "/"
  const segment = pathname.split("/").filter(Boolean)[1]
  const section = segment ? sections[segment] : undefined

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-line bg-canvas/85 px-4 backdrop-blur lg:rounded-t-2xl lg:px-6">
      <button
        type="button"
        onClick={toggleSidebar}
        aria-label={menuLabel}
        className="-ml-1 flex size-8 items-center justify-center rounded-lg text-mu hover:bg-card hover:text-fg lg:hidden"
      >
        <PanelLeft className="size-4" />
      </button>
      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
        <ZoneLink href={homeHref} className={section ? "text-mu hover:text-fg transition-colors" : "font-medium text-fg"}>
          {homeLabel}
        </ZoneLink>
        {section && (
          <>
            <ChevronRight className="size-3.5 shrink-0 text-mu" />
            <ZoneLink href={section.href} className="truncate font-medium text-fg">
              {section.label}
            </ZoneLink>
          </>
        )}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <span className="lg:hidden">
          <SearchButton />
        </span>
        <LanguageToggle />
        <ModeToggle />
      </div>
    </header>
  )
}
