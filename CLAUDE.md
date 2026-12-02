# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
nvm use 24        # Always run first — pnpm is only available under Node 24
pnpm dev          # Dev servers (turbo run dev)
pnpm build        # Production builds (turbo run build)
pnpm lint         # ESLint em apps e pacotes
pnpm typecheck    # tsc --noEmit em apps e pacotes
pnpm test         # Vitest em apps e pacotes
pnpm aeo          # AEO readiness check do portfolio (threshold 90/100, fails CI if below)
pnpm --filter portfolio <script>   # rodar um script de um app só
USES_ZONE_URL=http://localhost:3001 ROADMAP_ZONE_URL=http://localhost:3002 pnpm build   # o build de produção do portfolio exige a URL de cada zona
```

Uses **pnpm** (not npm/yarn). Node 24 locally (via nvm), Node 20 in CI. Turbopack is the bundler for both dev and build.

The pnpm version is pinned in `package.json#packageManager` and is the single source for all three environments — CI's `pnpm/action-setup` reads it (don't add a `version:` input back, the action errors on both) and Vercel resolves it from there. Never run `npm install` here: npm ignores `pnpm-lock.yaml` and resolves the tree from scratch.

## CI Pipeline

Runs on every PR to `main`: lint → typecheck → test → build → AEO check (all via turbo). Deploy is automatic via Vercel (preview on PRs, production on merge).

`apps/portfolio/vercel.json` sets the install command to `pnpm install --frozen-lockfile`. It exists because the Vercel project was configured to run `npm install`, which ignored the committed lockfile — deploys resolved dependencies fresh every time, and broke outright once `sharp` entered the tree (npm's `edgesOut` bug on `linux-x64`). Settings in `vercel.json` override the dashboard.

## Monorepo

pnpm workspaces + Turborepo. The Vercel project's Root Directory is `apps/portfolio`, with "Include files outside the Root Directory in the Build Step" enabled (the build needs `packages/`). `pnpm blog:cover` reads `apps/portfolio/.env` (the script runs with the app as cwd).

Turbo: every task depends on a `transit` node (`dependsOn: ["^transit"]`), so a change in any `packages/*` invalidates the cache of the apps that use it — without it, CI would replay a stale `portfolio#test` after a change only in the shell.

```
apps/portfolio/     o site (páginas, data/, posts, scripts, public/)
packages/i18n/      @repo/i18n (LOCALES, t, buildAlternates…) e @repo/i18n/server (getLocale, getDictionary)
packages/ui/        @repo/ui — shadcn, cn(), use-mobile, section-eyebrow, globals.css (tokens + Tailwind)
packages/shell/     @repo/shell — a moldura (sidebars, header mobile, footer, busca, idioma, tema), SiteShell, zonas
packages/config/    @repo/config — tsconfig base e ESLint compartilhados
```

- Dentro de pacotes, **nunca** `@/` — só relativo ou `@repo/*`. Dentro de um app, `@/` aponta para a raiz do app.
- Pacotes são fonte TypeScript: cada app lista-os em `transpilePackages` e o `turbopack.root` aponta para a raiz do repo.
- **Tailwind só gera classes que encontra.** O `app/globals.css` de cada app declara `@source` para `packages/ui/src` e `packages/shell/src`; sem isso a moldura sai sem estilo e nenhum check acusa.
- Navegação da moldura passa por `ZoneLink` / `useZoneNavigate` (`@repo/shell/zone-link`), que decidem entre navegação client-side e de documento pelo mapa de zonas (`@repo/shell/zones`).
- Fontes `next/font`, script Umami e JSON-LD `Organization` ficam no `layout.tsx` de cada app (o AEO lê o layout do app).

### Zonas (micro frontend por rota)

`/:locale/uses` é servida por `apps/uses` (porta 3001 em dev/start), atrás do domínio do portfólio via `rewrites` em `apps/portfolio/next.config.ts` (`usesRewrites`, `USES_ZONE_URL`). A zona usa `assetPrefix: "/uses-static"`, responde `x-zone: uses` e o `robots.txt` do domínio dela bloqueia tudo. Rodar as duas: `pnpm dev` (turbo sobe portfolio na 3000 e uses na 3001) e abrir `localhost:3000/pt/uses`. Cada app precisa do próprio `app/icon.png` (convenção de arquivo do Next). Na Vercel, cada zona é um projeto com Root Directory próprio e "Skip deployments when there are no changes to the root directory or its dependencies" ligado.

`/:locale/roadmap` é uma zona de **outro repositório**, [`ViniAguiar1/roadmap`](https://github.com/ViniAguiar1/roadmap) (open source, clonado em `~/Development/roadmap`, porta 3002), via `roadmapRewrites` / `ROADMAP_ZONE_URL`. Mesmo contrato da `uses` (`assetPrefix: "/roadmap-static"`, `x-zone: roadmap`, robots bloqueado), mas não usa `@repo/*`: tem layout próprio com os tokens copiados. O `pnpm dev` daqui não sobe o roadmap — rode `pnpm dev` no repo dele para `localhost:3000/pt/roadmap` funcionar. Conteúdo do roadmap (tópicos, materiais) se edita lá, não aqui.

## Database (Supabase + Prisma)

Base do agente do portfólio, em `apps/portfolio`. Postgres no Supabase com pgvector (schema `extensions`); Prisma 7 para schema e migrations.

- `prisma/schema.prisma` → client gerado em `lib/generated/prisma` (gitignored, gerado pelo `postinstall` — CI e Vercel não precisam de passo extra). Runtime usa `getDb()` de `lib/db.ts` (`server-only`, adapter-pg), chamado dentro do handler — nunca no topo do módulo: o build importa as rotas e o CI não tem `DATABASE_URL`.
- Duas URLs: `DATABASE_URL` (transaction pooler 6543, runtime serverless) e `DIRECT_URL` (session pooler 5432, só para a CLI — `prisma.config.ts`). Migration pelo 6543 trava.
- Migrations: **não** usar `prisma migrate dev` (precisa de shadow DB, que o pooler do Supabase não dá). Fluxo: editar o schema → `pnpm exec prisma migrate diff --from-config-datasource --to-schema prisma/schema.prisma --script > prisma/migrations/<timestamp>_<nome>/migration.sql` → revisar/completar o SQL → `pnpm db:migrate` (deploy). O diff sempre propõe `DROP INDEX "chunks_embedding_hnsw_idx"` (o Prisma não sabe declarar índice em coluna `Unsupported`): **apague essa linha** antes de aplicar.
- `chunks.embedding` é `vector(1536)` (`Unsupported` no Prisma): ler e escrever só via `$queryRaw`/`$executeRaw`. Índice HNSW `vector_cosine_ops` — consultar com `<=>`.
- **Toda tabela nova precisa de `ENABLE ROW LEVEL SECURITY` na migration.** A publishable key vai pro browser e o Supabase expõe `public` via REST; RLS sem policy bloqueia anon. O app acessa como `postgres` (Prisma) ou com a secret key, que ignoram RLS.
- Corpus do agente: `lib/agent/corpus.ts` (funções puras: posts por seção h2, projetos e experiências, 5 locales; todo trecho começa pelo título do documento) → `pnpm --filter portfolio agent:ingest` (`--dry-run`, `--force`). Só reembeda documento cujo hash mudou e remove o que saiu do repo; rodar de novo após mudar conteúdo em `data/`. Embeddings: OpenAI `text-embedding-3-small` (`lib/agent/embeddings.ts`) — a Anthropic não tem endpoint de embedding; o LLM do agente é Claude (`ANTHROPIC_API_KEY`).
- Evals do agente: `pnpm --filter portfolio agent:eval` (`--runs N`, `--only <id>`, `--min 0.9`). Roda os cenários de `lib/agent/evals/scenarios.ts` no `runTurn` de produção, com histórico em memória (`TurnStore`, nada vai para `messages`), e avalia com checagens determinísticas (`grade.ts`, testado no CI) mais um juiz Claude Sonnet que recebe os resultados das ferramentas e o system prompt. Custa ~US$ 0,45 por execução completa; relatório em `.eval-results/` (gitignored). Rodar antes de mexer em prompt, ferramentas, corpus ou modelo; falha vista em produção vira cenário. Não está no CI (precisa de chaves e custa).
- Variáveis em `apps/portfolio/.env.example`. Na Vercel: públicas como Config (3 ambientes), `SUPABASE_SECRET_KEY`/`DATABASE_URL`/`DIRECT_URL` como Secret (Production + Preview).

## Architecture

Next.js 16 App Router portfolio with five locales (PT-BR / EN / ES / JA / FR).

### i18n System

- `Locale` type: `"pt" | "en" | "es" | "jp" | "fr"` — resolved from the `x-locale` request header (set by `proxy.ts` from the URL's locale prefix) via `getLocale()` in `packages/i18n/src/server.ts` (`@repo/i18n/server`)
- `getDictionary(locale)` returns typed UI translations (nav, home, about, projects, etc.)
- `t(locale, { pt: "...", en: "...", es: "...", jp: "...", fr: "..." })` helper for inline strings in server components — takes an object keyed by locale, not positional args; only `pt` is required
- Blog posts use suffix pattern: base fields are PT, other locales use `_${locale}` suffix (e.g., `title_en`, `blocks_jp`, `description_fr`) — derived uniformly in `lib/posts.ts`, not a hardcoded list per locale
- Project taglines/descriptions use `LocalizedString` (`apps/portfolio/data/projects.ts`): `Partial<Record<Locale, string>> & { pt: string }` — only `pt` is required, so a missing locale is not a compile error, it silently falls back to Portuguese (this is what `apps/portfolio/lib/i18n-coverage.test.ts` guards against — it also scans `packages/shell/src`)
- Adding a locale — the routing layer (proxy, sitemap, hreflang, `generateStaticParams`) derives from `LOCALES`, so it needs no edit. Four code sites do:
  1. `packages/i18n/src/index.ts` — append to `LOCALES` and to the `HTML_LANGS`/`OG_LOCALES` maps
  2. `packages/i18n/src/server.ts` — write the new `Dictionary` and add its branch to `getDictionary()` (an if-chain, not a map: a missing branch silently returns the PT dictionary)
  3. `packages/shell/src/language-toggle.tsx` — add the entry to `flags` and `labels`
  4. `apps/portfolio/data/experiences.test.ts` — add the locale to the `contractWord` map

  Also update the locale list in `README.md` and `apps/portfolio/public/llms.txt` — prose, unguarded. Sites 1 and 3 are `Record<Locale, …>`, so `pnpm typecheck` fails until they are filled; site 4 is a bare object literal, caught by `strict: true` in tsconfig (TS7053); site 2's fallback is caught by `lib/i18n-coverage.test.ts`, which also fails until every translation object and post covers the new locale. Verified empirically by adding a sixth locale with only step 1 applied: `tsc` flagged sites 3 and 4 (plus every `Localized` in `data/experiences.ts`), and the guard flagged the dictionary fallback, 294 incomplete objects and 66 missing post fields.

### Blog Posts

JSON files in `apps/portfolio/data/posts/`. Each has `blocks` (array of paragraph/code/heading/list/image) for PT, plus `blocks_${locale}` for every other locale. Post loader in `lib/posts.ts` applies the locale suffix automatically via `applyLocaleToData()`.

### Projects

Typed array in `apps/portfolio/data/projects.ts`. Each project has slug, name, logo path, tagline/description, category, and optional URL. Displayed via `ProjectsGrid` client component with floating modal (Radix Dialog).

### Layout Structure

`SiteShell` (`packages/shell/src/site-shell.tsx`) is an app layout (reference: usenock.com) built on the shadcn sidebar's `inset` variant:
- **Left:** `AppSidebar` — Aguiar Labs mark, search pill (⌘K), nav with icons (Início, **Agente**, then grouped Trabalho / Mais), socials and profile at the bottom. Below 1024px it opens as a drawer.
- **Center:** `SidebarInset` — the floating rounded content panel. `PanelHeader` (sticky) holds the breadcrumb (first path segment after the locale → nav label, via the `sections` map in `SiteShell`), the drawer trigger on mobile, and the language/theme toggles.

The agent lives at `/[locale]/agente` (`apps/portfolio/components/agent/`), not in the shell: the home hero submits `GET /agente?q=…` and the page sends it once. Two themes (`data-theme` light/dark), both from the tokens in `packages/ui/src/styles/globals.css`.

Mobile breakpoint is **1024px** (set in `packages/ui/src/hooks/use-mobile.ts`), not the default 768px. This covers tablets and iPads. The shadcn `SidebarInset` was patched from `md:` to `lg:` to match.

### SEO / AEO

The `apps/portfolio/scripts/aeo-check.ts` validates (paths below are relative to `apps/portfolio`) 17 signals across 5 categories (AI Access, Schema Presence, Meta Quality, Content Structure, Citability). Key files it checks for: `app/robots.ts`, `app/sitemap.ts`, `public/llms.txt`, `components/json-ld.tsx`, FAQPage schema in engineering page, Article schema in post pages, Organization schema in layout, canonical URL, OG image. Score must stay ≥ 90/100.

### Key Patterns

- Shadcn UI components in `packages/ui/src/components/` (`@repo/ui/components/*`) — don't modify directly unless fixing Shadcn bugs
- `cn()` utility from `@repo/ui/utils` (`packages/ui/src/utils.ts`) (clsx + tailwind-merge) for conditional classes
- `FadeIn` component wraps sections for scroll-triggered animations (Intersection Observer)
- `EngineeringTopic` opens content in a right-side Sheet (50% desktop, 100% mobile)
- `SidebarNavLink` wraps shadcn's `SidebarMenuButton` (active pill via `isActive`) and closes the mobile drawer on navigation
- Corners come from the radius scale (`rounded-md|lg|xl|2xl|full`, derived from `--radius`); `lib/design-system.test.ts` rejects bare `rounded`, `sm`, `3xl` and arbitrary values. Page titles use `font-serif` (Instrument Serif, loaded in each app's layout)
- Pages use `generateMetadata()` (async, reads locale) instead of static `metadata` export

### ESLint

Shared config in `packages/config/eslint.config.mjs` (`createConfig()`), used by every app and package. `react-hooks/purity` is disabled for Shadcn generated code. Direct import from `eslint-config-next` (no FlatCompat wrapper).
