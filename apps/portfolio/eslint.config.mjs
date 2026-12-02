import { createConfig } from "@repo/config/eslint"

// lib/generated: client do Prisma, gerado no install.
export default createConfig(["lib/generated/**"])
