import Image from "next/image"
import { Blocks, Bot, Code2, FolderKanban, Home, Laptop, UserRound, Briefcase } from "lucide-react"
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa"
import { getDictionary, getLocale, t } from "@repo/i18n/server"
import { localePath } from "@repo/i18n"
import { headline } from "./availability"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@repo/ui/components/sidebar"
import { SearchButton } from "./search-button"
import { SidebarNavLink } from "./sidebar-nav-link"
import { ZoneLink } from "./zone-link"
import { OpenToWork } from "./open-to-work"

const icon = "size-4"

export async function AppSidebar() {
  const locale = await getLocale()
  const dict = getDictionary(locale)

  // O agente fica logo abaixo do início: é a porta de entrada do site.
  const primary = [
    { href: localePath(locale, "/"), label: dict.nav.home, icon: <Home className={icon} /> },
    { href: localePath(locale, "/agente"), label: dict.nav.agent, icon: <Bot className={icon} /> },
  ]
  const groups = [
    {
      label: t(locale, { pt: "Trabalho", en: "Work", es: "Trabajo", jp: "仕事", fr: "Travail" }),
      links: [
        { href: localePath(locale, "/projetos"), label: dict.nav.projects, icon: <FolderKanban className={icon} /> },
        { href: localePath(locale, "/experiencia"), label: t(locale, { pt: "Experiência", en: "Experience", es: "Experiencia", jp: "経歴", fr: "Expérience" }), icon: <Briefcase className={icon} /> },
        { href: localePath(locale, "/engenharia"), label: dict.nav.engineering, icon: <Code2 className={icon} /> },
        { href: localePath(locale, "/skills"), label: t(locale, { pt: "Skills", en: "Skills", es: "Skills", jp: "スキル", fr: "Skills" }), icon: <Blocks className={icon} /> },
        { href: localePath(locale, "/sobre"), label: dict.nav.about, icon: <UserRound className={icon} /> },
      ],
    },
    {
      label: t(locale, { pt: "Mais", en: "More", es: "Más", jp: "その他", fr: "Plus" }),
      links: [
        // Roadmap fora do menu por enquanto; a zona e o rewrite continuam ativos.
        // { href: localePath(locale, "/roadmap"), label: dict.nav.roadmap, icon: <Map className={icon} /> },
        { href: localePath(locale, "/uses"), label: dict.nav.uses, icon: <Laptop className={icon} /> },
      ],
    },
  ]

  return (
    <Sidebar side="left" variant="inset">
      <SidebarHeader className="gap-3 px-2 pt-3">
        <ZoneLink href={localePath(locale, "/")} className="flex items-center gap-2.5 rounded-lg px-1.5 py-1">
          {/* Marca da Aguiar Labs. O PNG tem fundo branco opaco, então mora
              numa ficha clara (bg-plate), igual aos logos de projeto. */}
          <Image src="/aguiarlabs.png" alt="Aguiar Labs" width={28} height={28} className="intro-logo size-7 rounded-lg border border-line bg-plate object-cover" />
          <span className="text-[15px] font-semibold tracking-tight text-fg">Vinicius Aguiar</span>
        </ZoneLink>
        <SearchButton label={t(locale, { pt: "Buscar", en: "Search", es: "Buscar", jp: "検索", fr: "Rechercher" })} />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className="gap-0.5">
            {primary.map((l) => (
              <SidebarMenuItem key={l.href}>
                <SidebarNavLink href={l.href} icon={l.icon}>{l.label}</SidebarNavLink>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        {groups.map((g) => (
          <SidebarGroup key={g.label} className="pt-1">
            <SidebarGroupLabel className="text-mu">{g.label}</SidebarGroupLabel>
            <SidebarMenu className="gap-0.5">
              {g.links.map((l) => (
                <SidebarMenuItem key={l.href}>
                  <SidebarNavLink href={l.href} icon={l.icon}>{l.label}</SidebarNavLink>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
        {/* Currículo comentado a pedido do Vinicius (2026-09-20). O PDF segue
            em public/ e dict.nav.curriculum segue traduzida nos 5 locales. */}
      </SidebarContent>

      <SidebarFooter className="gap-3 px-2 pb-3">
        <OpenToWork compact />
        <div className="flex items-center gap-4 px-2 text-mu">
          <a href="https://github.com/ViniAguiar1" target="_blank" aria-label="GitHub" rel="noopener" className="hover:text-fg transition-colors">
            <FaGithub className="size-4" />
          </a>
          <a href="https://www.linkedin.com/in/viniciusaguiar-araujo/" target="_blank" aria-label="LinkedIn" rel="noopener" className="hover:text-fg transition-colors">
            <FaLinkedin className="size-4" />
          </a>
          <a href="https://wa.me/5511915369113?text=Olá!%20Vim%20pelo%20seu%20site." target="_blank" aria-label="WhatsApp" rel="noopener" className="hover:text-fg transition-colors">
            <FaWhatsapp className="size-4" />
          </a>
        </div>
        <div className="flex items-center gap-2.5 border-t border-line px-1.5 pt-3">
          <Image src="/vinicius.webp" alt="Vinicius Aguiar" width={32} height={32} className="size-8 rounded-full object-cover" priority />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-medium text-fg">Vinicius Aguiar</p>
            <p className="truncate text-xs text-mu">{headline(locale)}</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
