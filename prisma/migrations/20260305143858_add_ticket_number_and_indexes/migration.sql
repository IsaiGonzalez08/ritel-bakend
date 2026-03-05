/*
  Warnings:

  - A unique constraint covering the columns `[ticketNumber]` on the table `Order` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `ticketNumber` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "ticketNumber" TEXT NOT NULL,
ALTER COLUMN "cardLast4" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Order_ticketNumber_key" ON "Order"("ticketNumber");

-- CreateIndex
CREATE INDEX "Order_ticketNumber_idx" ON "Order"("ticketNumber");

-- CreateIndex
CREATE INDEX "Order_userId_idx" ON "Order"("userId");
