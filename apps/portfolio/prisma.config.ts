import { defineConfig } from "prisma/config"

// O Prisma 7 não carrega .env sozinho. Sem arquivo (CI, Vercel) as variáveis
// já vêm do ambiente, então a ausência não é erro.
try {
  process.loadEnvFile()
} catch {}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // A CLI (migrate) usa o session pooler: o transaction pooler (6543) não
  // aguenta o advisory lock nem os prepared statements das migrations.
  // `process.env` em vez de `env()`: `prisma generate` roda no install do CI
  // sem banco, e `env()` lança quando a variável falta.
  datasource: { url: process.env.DIRECT_URL ?? "" },
})
