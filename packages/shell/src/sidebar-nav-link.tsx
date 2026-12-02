"use client"

import { ZoneLink } from "./zone-link"
import { usePathname } from "next/navigation"
import { SidebarMenuButton, useSidebar } from "@repo/ui/components/sidebar"

interface SidebarNavLinkProps {
  href: string
  icon: React.ReactNode
  children: React.ReactNode
}

/**
 * A home é `/pt`, então prefixo puro marcaria ela como ativa em toda rota do
 * locale. Por isso ela exige igualdade e as outras aceitam o prefixo — que é o
 * que mantém `/pt/projetos/x-drop` acendendo "Projetos".
 */
function estaAtiva(pathname: string, href: string): boolean {
  const atual = pathname.replace(/\/$/, "") || "/"
  const alvo = href.replace(/\/$/, "") || "/"
  const segmentos = alvo.split("/").filter(Boolean)
  const ehHome = segmentos.length <= 1
  return ehHome ? atual === alvo : atual === alvo || atual.startsWith(`${alvo}/`)
}

export function SidebarNavLink({ href, icon, children }: SidebarNavLinkProps) {
  const { isMobile, setOpenMobile } = useSidebar()
  const pathname = usePathname() ?? "/"
  const ativa = estaAtiva(pathname, href)

  return (
    <SidebarMenuButton asChild isActive={ativa} className="h-9 text-[14px] text-mu data-[active=true]:text-fg hover:text-fg">
      <ZoneLink href={href} aria-current={ativa ? "page" : undefined} onClick={() => isMobile && setOpenMobile(false)}>
        {icon}
        <span>{children}</span>
      </ZoneLink>
    </SidebarMenuButton>
  )
}
