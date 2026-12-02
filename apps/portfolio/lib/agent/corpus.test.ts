import { describe, expect, it } from "vitest"
import { LOCALES } from "@repo/i18n"
import { experiences } from "@/data/experiences"
import { projects } from "@/data/projects"
import { getAllPosts, type Post } from "@/lib/posts"
import { buildCorpus, chunkPost, experienceSlug, MAX_CHUNK_CHARS } from "./corpus"

const corpus = buildCorpus()

describe("buildCorpus", () => {
  it("cobre todo post, projeto e experiência em todo locale", () => {
    for (const locale of LOCALES) {
      const docs = corpus.filter((d) => d.locale === locale)
      expect(docs.filter((d) => d.sourceType === "post")).toHaveLength(getAllPosts(locale).length)
      expect(docs.filter((d) => d.sourceType === "project")).toHaveLength(projects.length)
      expect(docs.filter((d) => d.sourceType === "experience")).toHaveLength(experiences.length)
    }
  })

  it("chave (tipo, slug, locale) é única — é a unique do banco", () => {
    const keys = corpus.map((d) => `${d.sourceType}:${d.slug}:${d.locale}`)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it("todo documento tem trecho, e nenhum trecho é vazio", () => {
    for (const doc of corpus) {
      expect(doc.chunks.length, doc.url).toBeGreaterThan(0)
      for (const chunk of doc.chunks) expect(chunk.content.trim().length).toBeGreaterThan(doc.title.length)
    }
  })

  it("todo trecho começa pelo título do documento", () => {
    for (const doc of corpus) for (const chunk of doc.chunks) expect(chunk.content.startsWith(doc.title)).toBe(true)
  })

  it("a URL leva o locale do documento", () => {
    for (const doc of corpus) expect(doc.url.startsWith(`/${doc.locale}/`)).toBe(true)
  })

  it("é determinístico: mesmo conteúdo, mesmo hash", () => {
    const again = buildCorpus()
    expect(again.map((d) => d.contentHash)).toEqual(corpus.map((d) => d.contentHash))
  })
})

describe("case da Vox", () => {
  it("entra no corpus em todo locale, uma seção por trecho, apontando para a página", () => {
    for (const locale of LOCALES) {
      const doc = corpus.find((d) => d.sourceType === "page" && d.slug === "case-vox-pet-digital" && d.locale === locale)
      expect(doc, locale).toBeDefined()
      expect(doc!.url).toBe(`/${locale}/projetos/vox-pet-digital`)
      expect(doc!.chunks.length).toBeGreaterThanOrEqual(8)
      for (const chunk of doc!.chunks) {
        expect(chunk.content.startsWith(doc!.title)).toBe(true)
        expect(chunk.content.length).toBeLessThanOrEqual(MAX_CHUNK_CHARS)
      }
    }
  })
})

describe("chunkPost", () => {
  const base: Post = { slug: "x", title: "Título", description: "Resumo", date: "", publishedAt: "", cover: false }

  it("abre com a descrição e separa por h2", () => {
    const chunks = chunkPost({
      ...base,
      blocks: [
        { type: "paragraph", text: "intro" },
        { type: "heading", text: "Seção A", level: 2 },
        { type: "paragraph", text: "a" },
        { type: "heading", text: "Sub", level: 3 },
        { type: "paragraph", text: "a2" },
        { type: "heading", text: "Seção B", level: 2 },
        { type: "paragraph", text: "b" },
      ],
    })
    expect(chunks.map((c) => c.heading)).toEqual([null, "Seção A", "Seção B"])
    expect(chunks[0].content).toContain("Resumo")
    expect(chunks[1].content).toContain("### Sub")
  })

  it("divide seção longa em fronteira de parágrafo", () => {
    const para = "x".repeat(1500)
    const chunks = chunkPost({ ...base, description: "", blocks: Array.from({ length: 6 }, () => ({ type: "paragraph" as const, text: para })) })
    expect(chunks.length).toBeGreaterThan(1)
    for (const c of chunks) expect(c.content.length).toBeLessThan(MAX_CHUNK_CHARS + base.title.length + 10)
  })
})

it("experienceSlug normaliza acento e espaço e distingue cargos", () => {
  expect(experienceSlug("Holy Solutions", "Full Stack Developer")).toBe("holy-solutions-full-stack-developer")
  expect(experienceSlug("Easytogo", "Software Engineer")).not.toBe(experienceSlug("Easytogo", "Web Developer / Mobile Developer"))
  expect(experienceSlug("Ação & Cia")).toBe("acao-cia")
})
