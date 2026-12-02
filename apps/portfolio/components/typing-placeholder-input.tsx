"use client"

import { useEffect, useRef, useState } from "react"

/** O campo do hero, com o placeholder se digitando entre as perguntas de
 *  exemplo. Começa depois da entrada da home (mais tarde se a abertura estiver tocando) e para de vez quando a pessoa
 *  foca o campo; com prefers-reduced-motion fica no placeholder fixo. */
export function TypingPlaceholderInput({
  placeholder,
  examples,
  className,
}: {
  placeholder: string
  examples: string[]
  className?: string
}) {
  const [text, setText] = useState(placeholder)
  const stopped = useRef(false)

  useEffect(() => {
    if (!examples.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let timer: ReturnType<typeof setTimeout>
    let example = 0
    let chars = 0
    let deleting = false

    const tick = () => {
      if (stopped.current) return
      const target = examples[example]
      if (!deleting) {
        chars++
        setText(target.slice(0, chars))
        if (chars === target.length) {
          deleting = true
          timer = setTimeout(tick, 2200)
          return
        }
        timer = setTimeout(tick, 32 + Math.random() * 40)
      } else {
        chars--
        setText(target.slice(0, chars))
        if (chars === 0) {
          deleting = false
          example = (example + 1) % examples.length
          timer = setTimeout(tick, 400)
          return
        }
        timer = setTimeout(tick, 14)
      }
    }

    timer = setTimeout(() => {
      chars = 0
      tick()
    }, document.documentElement.dataset.intro === "play" ? 3400 : 1200)
    return () => clearTimeout(timer)
  }, [examples])

  return (
    <input
      name="q"
      required
      maxLength={2000}
      autoComplete="off"
      aria-label={placeholder}
      placeholder={text || "​"}
      onFocus={() => {
        stopped.current = true
        setText(placeholder)
      }}
      style={{ outline: "none" }}
      className={className}
    />
  )
}
