"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

/** Bloco de comando com botão de copiar (texto puro, sem realce de sintaxe). */
export function CopyCommand({ command, copyLabel, copiedLabel }: { command: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="relative rounded-xl border border-line bg-canvas">
      <pre className="overflow-x-auto p-3 pr-12 text-xs leading-relaxed text-fg">
        <code>{command}</code>
      </pre>
      <button
        type="button"
        aria-label={copied ? copiedLabel : copyLabel}
        title={copied ? copiedLabel : copyLabel}
        onClick={async () => {
          await navigator.clipboard.writeText(command)
          setCopied(true)
          setTimeout(() => setCopied(false), 1600)
        }}
        className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-md text-mu transition hover:bg-card hover:text-fg"
      >
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      </button>
    </div>
  )
}
