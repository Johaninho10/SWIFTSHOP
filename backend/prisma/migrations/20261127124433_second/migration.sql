/*
  Warnings:

  - A unique constraint covering the columns `[orderId,productId,color]` on the table `OrderItem` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "OrderItem_orderId_productId_color_key" ON "OrderItem"("orderId", "productId", "color");
