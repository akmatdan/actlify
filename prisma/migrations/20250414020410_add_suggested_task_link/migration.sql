/*
  Warnings:

  - A unique constraint covering the columns `[convertedTaskId]` on the table `SuggestedTask` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "SuggestedTask" ADD COLUMN     "convertedTaskId" UUID;

-- CreateIndex
CREATE UNIQUE INDEX "SuggestedTask_convertedTaskId_key" ON "SuggestedTask"("convertedTaskId");

-- AddForeignKey
ALTER TABLE "SuggestedTask" ADD CONSTRAINT "SuggestedTask_convertedTaskId_fkey" FOREIGN KEY ("convertedTaskId") REFERENCES "Task"("id") ON DELETE SET NULL ON UPDATE CASCADE;
