"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { Search } from "lucide-react"
import { DEFAULT_LOCALE, isLocale, localePath, type Locale } from "@repo/i18n"
import { useZoneNavigate } from "./zone-link"

function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0]
  return isLocale(first) ? first : DEFAULT_LOCALE
}

export function SearchButton({ label }: { label?: string }) {
  const navigate = useZoneNavigate()
  const pathname = usePathname() ?? "/"
  const locale = localeFromPath(pathname)
  const searchPath = localePath(locale, "/busca")

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        navigate(searchPath)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [navigate, searchPath])

  if (label) {
    return (
      <button
        type="button"
        onClick={() => navigate(searchPath)}
        className="flex h-9 w-full items-center gap-2 rounded-lg border border-line bg-card px-2.5 text-sm text-mu shadow-sm transition-colors hover:text-fg"
      >
        <Search className="size-4" />
        <span className="flex-1 text-left">{label}</span>
        <kbd className="rounded-md border border-line px-1.5 font-sans text-[11px]">⌘K</kbd>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => navigate(searchPath)}
      aria-label="Search (⌘K)"
      className="flex size-9 items-center justify-center rounded-full border border-line bg-card text-mu transition-colors hover:text-fg"
    >
      <Search className="size-4" />
    </button>
  )
}
