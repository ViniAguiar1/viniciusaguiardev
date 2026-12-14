"use client"

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ArrowUp, Check, ChevronRight, Loader2, RotateCcw, Sparkle, X } from "lucide-react"
import type { Dictionary, Locale } from "@repo/i18n/server"
import { cn } from "@repo/ui/utils"
import { localePath, t } from "@repo/i18n"
import { AgentMarkdown } from "./agent-markdown"
import { readAgentStream, type AgentErrorCode, type AgentSource } from "./agent-stream"

type Labels = Dictionary["agent"]

type Step = { id: string; name: string; input: unknown; done: boolean; count?: number; error?: boolean }

type AssistantMessage = {
  role: "assistant"
  text: string
  steps: Step[]
  sources: AgentSource[]
  pending: boolean
  startedAt: number
  durationS?: number
  error?: AgentErrorCode
}
type ChatMessage = { role: "user"; text: string } | AssistantMessage

type Stored = { conversationId: string | null; messages: ChatMessage[] }

// sessionStorage: a conversa vive enquanto a aba vive. O histórico de
// verdade está no servidor; aqui é só para a página voltar com o que estava
// na tela depois de navegar.
const storageKey = (locale: Locale) => `agent-chat:${locale}`
const EMPTY: Stored = { conversationId: null, messages: [] }

function load(locale: Locale): Stored {
  try {
    const raw = sessionStorage.getItem(storageKey(locale))
    if (raw) return JSON.parse(raw) as Stored
  } catch {}
  return EMPTY
}

const dedupe = (sources: AgentSource[]) => [...new Map(sources.map((s) => [s.url, s])).values()]
const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""))

function stepLabel(step: Step, labels: Labels): string {
  const input = (step.input ?? {}) as { query?: string; slug?: string }
  switch (step.name) {
    case "search_portfolio":
      return fill(labels.steps.search, { query: input.query ?? "" })
    case "list_projects":
      return labels.steps.listProjects
    case "get_project":
      return fill(labels.steps.getProject, { name: input.slug ?? "" })
    case "list_experience":
      return labels.steps.listExperience
    default:
      return step.name
  }
}

function stepCount(step: Step, labels: Labels): string | null {
  if (step.count === undefined || step.error) return null
  if (step.name === "search_portfolio") return fill(labels.counts.chunks, { n: step.count })
  if (step.name === "list_projects") return fill(labels.counts.projects, { n: step.count })
  if (step.name === "list_experience") return fill(labels.counts.experiences, { n: step.count })
  return null
}

/** Linha do tempo dos passos: aberta enquanto trabalha, recolhida num
 *  "Trabalhou por Ns ›" quando termina. */
function Steps({ message, labels }: { message: AssistantMessage; labels: Labels }) {
  const [expanded, setExpanded] = useState(false)
  const open = message.pending || expanded
  if (!message.pending && message.steps.length === 0) return null

  return (
    <div className="space-y-2.5">
      {message.pending ? (
        <p className="flex items-center gap-2 text-sm text-mu">
          <Sparkle className="size-3.5 fill-current text-fg" />
          {labels.working}
          <Loader2 className="size-3.5 animate-spin" />
        </p>
      ) : (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="flex items-center gap-2 text-sm text-mu hover:text-fg transition-colors"
        >
          <Sparkle className="size-3.5 fill-current text-fg" />
          {fill(labels.workedFor, { s: message.durationS ?? 0 })}
          <ChevronRight className={cn("size-3.5 transition-transform", expanded && "rotate-90")} />
        </button>
      )}
      {open && message.steps.length > 0 && (
        <ol className="ml-[6px] border-l border-line pl-5 space-y-2.5">
          {message.steps.map((step) => {
            const count = stepCount(step, labels)
            return (
              <li key={step.id} className="relative flex items-start gap-3 text-sm">
                <span className="absolute -left-[27px] top-0.5 flex size-3.5 items-center justify-center bg-canvas">
                  {!step.done ? (
                    <Loader2 className="size-3.5 animate-spin text-mu" />
                  ) : step.error ? (
                    <X className="size-3.5 text-mu" />
                  ) : (
                    <Check className="size-3.5 text-fg" />
                  )}
                </span>
                <span className={cn("flex-1 min-w-0", step.done ? "text-mu" : "text-fg")}>{stepLabel(step, labels)}</span>
                {count && <span className="shrink-0 font-medium tabular-nums text-fg">{count}</span>}
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

/** Quando o agente falha (API fora, sem crédito, banco pausado), o visitante
 *  ainda acha o caminho: cases, trajetória e contato direto. Em 2026-12-13 o
 *  agente ficou fora por falta de crédito na Anthropic e quem perguntava só
 *  via "Algo deu errado". */
function FailedFallback({ locale }: { locale: Locale }) {
  const links = [
    { href: localePath(locale, "/projetos"), label: t(locale, { pt: "Cases e projetos", en: "Case studies and projects", es: "Casos y proyectos", jp: "ケーススタディとプロジェクト", fr: "Études de cas et projets" }) },
    { href: localePath(locale, "/experiencia"), label: t(locale, { pt: "Experiência", en: "Experience", es: "Experiencia", jp: "経歴", fr: "Expérience" }) },
    { href: "mailto:vinicius.aguiar1@icloud.com", label: "E-mail" },
    { href: "https://www.linkedin.com/in/viniciusaguiar-araujo/", label: "LinkedIn", external: true },
  ]
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {links.map((l) =>
        l.href.startsWith("/") ? (
          <Link key={l.href} href={l.href} className="rounded-full border border-line px-3 py-1 text-xs text-fg transition-colors hover:border-field">
            {l.label}
          </Link>
        ) : (
          <a key={l.href} href={l.href} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="rounded-full border border-line px-3 py-1 text-xs text-fg transition-colors hover:border-field">
            {l.label}
          </a>
        ),
      )}
    </div>
  )
}

export function AgentChat({
  locale,
  labels,
  initialQuery,
  evalsLink,
}: {
  locale: Locale
  labels: Labels
  initialQuery?: string
  /** Link para /agente/evals no rodapé ("96% em 13 cenários"). */
  evalsLink?: { href: string; label: string }
}) {
  const [state, setState] = useState<Stored>(EMPTY)
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const abortRef = useRef<AbortController | null>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const router = useRouter()
  const pathname = usePathname()
  const [loaded, setLoaded] = useState(false)
  const sentInitial = useRef(false)

  useEffect(() => {
    setState(load(locale))
    setLoaded(true)
  }, [locale])
  useEffect(() => {
    // Só grava conversa estável: no meio do stream o texto está pela metade.
    if (!busy) sessionStorage.setItem(storageKey(locale), JSON.stringify(state))
  }, [state, busy, locale])
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" })
  }, [state.messages])
  useEffect(() => () => abortRef.current?.abort(), [])

  const updateLast = useCallback((fn: (m: AssistantMessage) => Partial<AssistantMessage>) => {
    setState((s) => {
      const messages = [...s.messages]
      const last = messages.at(-1)
      if (last?.role === "assistant") messages[messages.length - 1] = { ...last, ...fn(last) }
      return { ...s, messages }
    })
  }, [])

  async function send(text: string) {
    const message = text.trim()
    if (!message || busy) return
    setInput("")
    setBusy(true)
    const startedAt = Date.now()
    setState((s) => ({
      ...s,
      messages: [
        ...s.messages,
        { role: "user", text: message },
        { role: "assistant", text: "", steps: [], sources: [], pending: true, startedAt },
      ],
    }))

    const controller = new AbortController()
    abortRef.current = controller
    // Texto já confirmado antes da rodada atual; um `retry` volta para cá.
    let committed = 0
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId: state.conversationId, locale, message }),
        signal: controller.signal,
      })
      if (!res.ok || !res.body) {
        const { error } = (await res.json().catch(() => ({}))) as { error?: AgentErrorCode }
        updateLast(() => ({ error: error && error in labels.errors ? error : "failed" }))
        return
      }
      await readAgentStream(res.body, (event) => {
        switch (event.type) {
          case "conversation":
            setState((s) => ({ ...s, conversationId: event.id }))
            break
          case "text":
            updateLast((m) => ({ text: m.text + event.delta }))
            break
          case "tool":
            updateLast((m) => {
              committed = m.text.length
              return { steps: [...m.steps, { id: event.id, name: event.name, input: event.input, done: false }] }
            })
            break
          case "tool_result":
            updateLast((m) => ({
              steps: m.steps.map((s) => (s.id === event.id ? { ...s, done: true, count: event.count, error: event.error } : s)),
            }))
            break
          case "retry":
            updateLast((m) => ({ text: m.text.slice(0, committed) }))
            break
          case "sources":
            updateLast((m) => ({ sources: dedupe([...m.sources, ...event.sources]) }))
            break
          case "error":
            updateLast(() => ({ error: event.code }))
            break
        }
      })
    } catch {
      if (controller.signal.aborted) return
      updateLast(() => ({ error: "failed" }))
    } finally {
      if (abortRef.current === controller) abortRef.current = null
      updateLast((m) => ({ pending: false, durationS: Math.max(1, Math.round((Date.now() - m.startedAt) / 1000)) }))
      setBusy(false)
      inputRef.current?.focus()
    }
  }

  // Pergunta vinda do hero da home (?q=): envia uma vez, depois de restaurar
  // a conversa salva, e limpa a URL para um F5 não reenviar.
  useEffect(() => {
    if (!loaded || !initialQuery || sentInitial.current) return
    sentInitial.current = true
    router.replace(pathname, { scroll: false })
    void send(initialQuery)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- dispara uma vez
  }, [loaded, initialQuery])

  function reset() {
    abortRef.current?.abort()
    setBusy(false)
    setState(EMPTY)
    inputRef.current?.focus()
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    void send(input)
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter envia, Shift+Enter quebra linha. Durante composição (IME,
    // japonês), Enter confirma o caractere.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      void send(input)
    }
  }

  const last = state.messages.at(-1)
  const hitLimit = last?.role === "assistant" && last.error === "conversation_limit"
  const empty = state.messages.length === 0

  const composer = (
    <form onSubmit={onSubmit} className="space-y-2">
      <div className="flex items-end gap-2 rounded-2xl border border-line bg-card p-2 pl-4 shadow-sm focus-within:border-field transition-colors">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={labels.placeholder}
          rows={1}
          maxLength={2000}
          disabled={hitLimit}
          autoFocus
          // O foco aparece na borda do contêiner (focus-within); o outline
          // global (*:focus-visible, fora das layers do Tailwind) vence
          // outline-none, daí o estilo inline.
          style={{ outline: "none" }}
          className="flex-1 resize-none bg-transparent py-2 text-[15px] placeholder:text-mu max-h-48 field-sizing-content"
        />
        <button
          type="submit"
          disabled={busy || !input.trim() || hitLimit}
          aria-label={labels.send}
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full bg-fg text-canvas transition-opacity",
            (busy || !input.trim()) && "opacity-30",
          )}
        >
          {busy ? <Loader2 className="size-4 animate-spin" /> : <ArrowUp className="size-4" />}
        </button>
      </div>
      <p className="px-1 text-center text-[11px] text-mu">
        {labels.disclaimer}
        {evalsLink && (
          <>
            {" · "}
            <Link href={evalsLink.href} className="underline underline-offset-2 transition-colors hover:text-fg">
              {evalsLink.label}
            </Link>
          </>
        )}
      </p>
    </form>
  )

  if (empty) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-5 py-16">
        <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-fg sm:text-5xl">{labels.heading}</h1>
        <p className="mt-3 text-mu">{labels.subtitle}</p>
        <div className="mt-8">{composer}</div>
        <div className="mt-5 flex flex-wrap gap-2">
          {labels.suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => void send(s)}
              className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm text-mu hover:text-fg hover:border-field transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5">
      <div className="flex justify-end pt-5">
        <button
          type="button"
          onClick={reset}
          className="flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs text-mu hover:text-fg transition-colors"
        >
          <RotateCcw className="size-3.5" />
          {labels.newChat}
        </button>
      </div>

      <div className="flex-1 space-y-7 py-6 text-[15px] leading-relaxed" aria-live="polite">
        {state.messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl bg-fg px-4 py-3 text-canvas">{m.text}</p>
            </div>
          ) : (
            <div key={i} className="space-y-4">
              <Steps message={m} labels={labels} />
              {m.text && <AgentMarkdown text={m.text} />}
              {m.error && (
                <div className="rounded-xl border border-line bg-card px-4 py-3 text-sm text-mu">
                  <p>{labels.errors[m.error]}</p>
                  {m.error === "failed" && <FailedFallback locale={locale} />}
                </div>
              )}
              {!m.pending && m.sources.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-xs text-mu">{labels.sources}</span>
                  {m.sources.slice(0, 6).map((s) => (
                    <a
                      key={s.url}
                      href={s.url}
                      className="max-w-[240px] truncate rounded-full border border-line bg-card px-2.5 py-1 text-xs text-mu hover:text-fg hover:border-field transition-colors"
                    >
                      {s.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ),
        )}
        <div ref={endRef} />
      </div>

      {/* Fixo no rodapé do painel enquanto a conversa rola por trás. */}
      <div className="sticky bottom-0 bg-gradient-to-t from-canvas from-70% to-transparent pb-5 pt-6">{composer}</div>
    </div>
  )
}
