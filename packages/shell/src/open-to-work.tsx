import { cn } from "@repo/ui/utils"
import { getLocale } from "@repo/i18n/server"
import { OPEN_TO_WORK, openToWork } from "./availability"

export { OPEN_TO_WORK, openToWork }

/** Ponto pulsante do selo. Monocromático: o design system não tem cor de status. */
export function StatusDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative flex size-2 shrink-0", className)}>
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-fg opacity-40 motion-reduce:hidden" />
      <span className="relative inline-flex size-2 rounded-full bg-fg" />
    </span>
  )
}

/**
 * Selo "Aberto a vagas". `compact` é a versão da sidebar (duas linhas curtas);
 * o padrão é a pílula de uma linha, que quebra no mobile.
 */
export async function OpenToWork({ compact = false, className }: { compact?: boolean; className?: string }) {
  if (!OPEN_TO_WORK) return null
  const locale = await getLocale()
  const o = openToWork(locale)

  if (compact) {
    return (
      <div className={cn("rounded-lg border border-line bg-card px-3 py-2.5", className)}>
        <p className="flex items-center gap-2 text-xs font-medium text-fg">
          <StatusDot />
          {o.status}
        </p>
        <p className="mt-1 text-xs leading-snug text-mu">{o.role}</p>
        <p className="text-xs leading-snug text-mu">{o.terms}</p>
      </div>
    )
  }

  return (
    <p className={cn("inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-line bg-card px-3.5 py-1.5 text-sm", className)}>
      <StatusDot />
      <span className="font-medium text-fg">{o.status}</span>
      <span className="text-mu">· {o.role} · {o.terms}</span>
    </p>
  )
}
