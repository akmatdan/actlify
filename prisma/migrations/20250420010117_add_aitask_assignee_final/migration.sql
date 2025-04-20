-- AlterTable
ALTER TABLE "AITask" ADD COLUMN     "assigneeId" UUID,
ALTER COLUMN "status" SET DEFAULT 'suggested';

-- CreateIndex
CREATE INDEX "AITask_assigneeId_idx" ON "AITask"("assigneeId");

-- AddForeignKey
ALTER TABLE "AITask" ADD CONSTRAINT "AITask_assigneeId_fkey" FOREIGN KEY ("assigneeId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
