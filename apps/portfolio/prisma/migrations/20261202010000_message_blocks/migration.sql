-- Histórico só-acréscimo: blocos crus da API + ordem explícita. A tabela
-- está vazia, então NOT NULL sem default é seguro. A ordem por created_at
-- não serve: now() é o mesmo para tudo que entra na mesma transação.


DROP INDEX "messages_conversation_id_created_at_idx";

-- AlterTable
ALTER TABLE "messages" ADD COLUMN     "blocks" JSONB NOT NULL,
ADD COLUMN     "seq" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "messages_conversation_id_seq_key" ON "messages"("conversation_id", "seq");

