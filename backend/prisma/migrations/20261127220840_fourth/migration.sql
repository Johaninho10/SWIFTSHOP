/*
  Warnings:

  - You are about to drop the column `reference` on the `Payment` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Payment_reference_key";

-- AlterTable
ALTER TABLE "Payment" DROP COLUMN "reference",
ADD COLUMN     "externalReference" TEXT NOT NULL DEFAULT '';
