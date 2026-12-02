import "server-only"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "./generated/prisma/client"

// Runtime no transaction pooler (6543): cada invocação serverless pega uma
// conexão emprestada e devolve no fim da transação, sem esgotar o Postgres.
// Migrations usam DIRECT_URL (prisma.config.ts).
function createClient() {
  const connectionString = process.env.DATABASE_URL
  if (!connectionString) throw new Error("DATABASE_URL não definida")
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) })
}

// Uma instância por processo, criada no primeiro uso. Lazy porque o build
// importa as rotas para coletar dados de página, e o build do CI não tem
// DATABASE_URL. O cache em globalThis evita um pool novo a cada HMR no dev.
const globalForDb = globalThis as unknown as { db?: PrismaClient }

export function getDb(): PrismaClient {
  return (globalForDb.db ??= createClient())
}
