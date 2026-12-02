import type { ElementType, ReactNode } from "react"

// Rótulo de seção: número + nome em sans discreto, como os rótulos de grupo
// da sidebar. Abre cada seção.
//
// `as` existe para as páginas em que o eyebrow é o único título da seção e
// precisa contar como heading — sem ele, os h3 internos ficam pendurados
// direto no h1. O `font-normal` neutraliza o peso padrão de heading para que
// h2 e div rendam idênticos.
export function SectionEyebrow({
  index,
  as: Tag = "div",
  children,
}: {
  index: string
  as?: ElementType
  children: ReactNode
}) {
  return (
    <Tag className="mb-4 flex items-center gap-2 text-[13px] font-medium text-mu">
      <span className="tabular-nums text-field">{index}</span>
      <span>{children}</span>
    </Tag>
  )
}
