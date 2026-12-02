"use client"

import { Fragment, type ReactNode } from "react"
import { ZoneLink } from "@repo/shell/zone-link"

// Markdown mínimo das respostas do agente: parágrafos, listas, **negrito**,
// *itálico*, `código` e [links](url). Gera elementos React, nunca HTML cru:
// o texto vem de um modelo que lê conteúdo de visitante, então nada aqui
// pode virar markup executável. Link só sai para caminho interno ("/...")
// ou http(s); qualquer outro esquema (javascript:, data:) vira texto.

// Negrito e itálico são processados por dentro: o modelo escreve
// **[Projeto](/pt/projetos)** e o link precisa sobreviver.
const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|`[^`]+`|\*[^*\s][^*]*\*)/g
const LIST_ITEM = /^\s*(?:[-*]|\d+\.)\s+(.*)$/

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={i}>{inline(part.slice(2, -2))}</strong>
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2)
      return (
        <code key={i} className="bg-line px-1 py-0.5 text-[0.85em]">
          {part.slice(1, -1)}
        </code>
      )
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part)
    if (link) {
      const [, label, href] = link
      const cls = "underline underline-offset-2 decoration-mu hover:decoration-fg"
      if (href.startsWith("/") && !href.startsWith("//"))
        return (
          <ZoneLink key={i} href={href} className={cls}>
            {label}
          </ZoneLink>
        )
      if (/^https?:\/\//.test(href))
        return (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
            {label}
          </a>
        )
      return <Fragment key={i}>{label}</Fragment>
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{inline(part.slice(1, -1))}</em>
    return <Fragment key={i}>{part}</Fragment>
  })
}

export function AgentMarkdown({ text }: { text: string }) {
  const nodes: ReactNode[] = []
  for (const [b, block] of text.split(/\n{2,}/).entries()) {
    // Um bloco pode misturar uma linha de texto e itens de lista logo abaixo.
    let list: { ordered: boolean; items: string[] } | null = null
    let para: string[] = []
    const flushPara = () => {
      if (para.length) nodes.push(<p key={`${b}-p${nodes.length}`}>{inline(para.join(" "))}</p>)
      para = []
    }
    const flushList = () => {
      if (!list) return
      const Tag = list.ordered ? "ol" : "ul"
      nodes.push(
        <Tag key={`${b}-l${nodes.length}`} className={list.ordered ? "list-decimal pl-5 space-y-1" : "list-disc pl-5 space-y-1"}>
          {list.items.map((item, i) => (
            <li key={i}>{inline(item)}</li>
          ))}
        </Tag>,
      )
      list = null
    }
    for (const line of block.split("\n")) {
      const item = LIST_ITEM.exec(line)
      if (item) {
        flushPara()
        const ordered = /^\s*\d+\./.test(line)
        if (!list || list.ordered !== ordered) {
          flushList()
          list = { ordered, items: [] }
        }
        list.items.push(item[1])
      } else if (line.trim()) {
        flushList()
        para.push(line.trim())
      }
    }
    flushPara()
    flushList()
  }
  return <div className="space-y-3">{nodes}</div>
}
