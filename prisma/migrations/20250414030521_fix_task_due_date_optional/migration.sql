/*
  Warnings:

  - You are about to drop the column `convertedTaskId` on the `SuggestedTask` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "SuggestedTask" DROP CONSTRAINT "SuggestedTask_convertedTaskId_fkey";

-- DropIndex
DROP INDEX "SuggestedTask_convertedTaskId_key";

-- AlterTable
ALTER TABLE "SuggestedTask" DROP COLUMN "convertedTaskId";
