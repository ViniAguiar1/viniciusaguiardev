"use client"

import * as React from "react"
import { Check, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { usePathname } from "next/navigation"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/ui/components/dropdown-menu"
import { DEFAULT_LOCALE, isLocale, t, type Locale } from "@repo/i18n"

function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0]
  return isLocale(first) ? first : DEFAULT_LOCALE
}

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const pathname = usePathname() ?? "/"
  const locale = localeFromPath(pathname)

  return (
    <DropdownMenu>
      {/* Mesmo gatilho do LanguageToggle: a variante outline do shadcn troca a
          borda por --input no escuro e o botão parecia selecionado. */}
      <DropdownMenuTrigger
        suppressHydrationWarning
        className="relative inline-flex size-9 items-center justify-center rounded-full border border-line bg-card text-fg transition-colors hover:border-field"
      >
          <Sun className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">
            {t(locale, { pt: "Alternar tema", en: "Toggle theme", es: "Cambiar tema", jp: "テーマを切り替える", fr: "Changer de thème" })}
          </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="min-w-36">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          <Sun />
          <span className="flex-1">{t(locale, { pt: "Claro", en: "Light", es: "Claro", jp: "ライト", fr: "Clair" })}</span>
          {theme === "light" && <Check className="text-fg" />}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          <Moon />
          <span className="flex-1">{t(locale, { pt: "Escuro", en: "Dark", es: "Oscuro", jp: "ダーク", fr: "Sombre" })}</span>
          {theme === "dark" && <Check className="text-fg" />}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
