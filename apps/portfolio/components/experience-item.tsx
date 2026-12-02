"use client"

import { useState } from "react"
import { t, type Locale } from "@repo/i18n"
import { cn, MONO_CHIP } from "@repo/ui/utils"
import type { Experience } from "@/data/experiences"

interface ExperienceItemProps {
  experience: Experience
  locale: Locale
}

export function ExperienceItem({ experience, locale }: ExperienceItemProps) {
  const [open, setOpen] = useState(false)
  const { company, role, period, current, stack, summary, highlight, details } = experience

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-xs text-mu">
        <span>{t(locale, period)}</span>
        {current ? (
          <span className={cn(MONO_CHIP, "border-field text-fg")}>
            {t(locale, { pt: "Atual", en: "Current", es: "Actual", jp: "現職", fr: "Actuel" })}
          </span>
        ) : null}
      </div>

      <h3 className="text-lg font-medium">
        {t(locale, role)} · {company}
      </h3>

      <div className="flex flex-wrap gap-1.5">
        {stack.map((tech) => (
          <span key={tech} className="rounded-md border border-line bg-surface px-2 py-0.5 text-xs">
            {tech}
          </span>
        ))}
      </div>

      <p className="text-sm text-mu">{t(locale, summary)}</p>

      {highlight ? (
        <p className="text-xs font-mono text-fg">{t(locale, highlight)}</p>
      ) : null}

      {open && (
        <ul className="list-disc pl-5 space-y-1 text-sm">
          {details.map((item, index) => (
            <li key={index}>{t(locale, item)}</li>
          ))}
        </ul>
      )}

      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="text-sm text-fg underline decoration-mu underline-offset-4 hover:decoration-fg"
      >
        {open
          ? t(locale, { pt: "Ler menos", en: "Read less", es: "Leer menos", jp: "閉じる", fr: "Lire moins" })
          : t(locale, { pt: "Ler mais", en: "Read more", es: "Leer más", jp: "もっと見る", fr: "Lire plus" })}
      </button>
    </div>
  )
}
