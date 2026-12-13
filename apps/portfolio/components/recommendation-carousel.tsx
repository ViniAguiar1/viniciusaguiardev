"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

export type CarouselItem = {
  name: string
  photo: string
  role: string
  relation: string
  quote: string
}

const INTERVAL_MS = 8000

/** Recomendações da home, uma por vez. Gira sozinho a cada 8 s, mas pausa com
 *  o mouse em cima, com foco de teclado dentro, com a aba em segundo plano e
 *  com "reduzir movimento" ligado no sistema. As fotos são os controles.
 *  Os slides ficam sobrepostos na mesma célula do grid: o card tem a altura do
 *  maior e não pula quando troca, e todos os textos ficam no HTML. */
export function RecommendationCarousel({ items, label }: { items: CarouselItem[]; label: string }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || items.length < 2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setActive((i) => (i + 1) % items.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [paused, items.length])

  return (
    <figure
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="rounded-2xl border border-line bg-card p-6 sm:p-8"
    >
      <div className="grid">
        {items.map((r, i) => (
          <div
            key={r.name}
            aria-hidden={i !== active}
            className={`[grid-area:1/1] transition-opacity duration-500 ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <blockquote className="font-serif text-2xl leading-snug text-fg sm:text-[1.75rem]">“{r.quote}”</blockquote>
            <figcaption className="mt-5 leading-tight">
              <span className="block text-sm font-medium text-fg">{r.name}</span>
              <span className="mt-0.5 block text-xs text-mu">{r.role}</span>
              <span className="mt-0.5 block text-xs text-mu">{r.relation}</span>
            </figcaption>
          </div>
        ))}
      </div>

      {items.length > 1 ? (
        <div className="mt-6 flex items-center gap-2">
          {items.map((r, i) => (
            <button
              key={r.name}
              type="button"
              onClick={() => setActive(i)}
              aria-label={r.name}
              aria-current={i === active}
              className={`rounded-full ring-2 ring-offset-2 ring-offset-card transition ${i === active ? "ring-fg" : "opacity-50 ring-transparent hover:opacity-100"}`}
            >
              <Image src={r.photo} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </figure>
  )
}
