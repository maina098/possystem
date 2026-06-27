import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

// A generic utility for generating invoices
const generateInvoice = () => `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

export async function createSaleWithRetry(saleData: any, maxRetries = 3) {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      return await createSaleTransaction(saleData);
    } catch (error: any) {
      // 40P01 is PostgreSQL code for deadlock detected
      if (error.code === 'P2034' || error.message.includes('40P01') || error.message.includes('deadlock')) {
        attempt++;
        console.warn(`Deadlock detected. Retrying transaction (Attempt ${attempt}/${maxRetries})...`);
        // Wait a random amount of time between 50ms and 150ms before retrying (exponential backoff jitter)
        await new Promise(res => setTimeout(res, 50 + Math.random() * 100));
      } else {
        throw error;
      }
    }
  }
  throw new Error("Transaction failed after maximum retries due to concurrency conflicts.");
}

async function createSaleTransaction(saleData: { locationId: string, customerId?: string, items: Array<{productId: string, quantity: number, sellingPrice: number}> }) {
  return await prisma.$transaction(async (tx) => {
    let totalProfit = 0;
    let totalAmount = 0;

    const saleId = `SALE-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const saleItemsToCreate = [];

    for (const item of saleData.items) {
      let remainingToSell = item.quantity;
      let totalCostForThisItem = 0;

      // 1. Fetch oldest batches (FIFO) for this product & location
      // Using queryRaw to apply pessimistic locking (FOR UPDATE)
      const batches: any[] = await tx.$queryRaw`
        SELECT * FROM "InventoryBatch"
        WHERE "productId" = ${item.productId}
          AND "locationId" = ${saleData.locationId}
          AND "remainingQty" > 0
        ORDER BY "receivedAt" ASC
        FOR UPDATE
      `;

      if (batches.length === 0) {
        throw new Error(`Out of stock for product ${item.productId}`);
      }

      for (const batch of batches) {
        if (remainingToSell <= 0) break;

        const qtyFromThisBatch = Math.min(batch.remainingQty, remainingToSell);
        
        // 2. Deduct from batch
        await tx.inventoryBatch.update({
          where: { id: batch.id },
          data: { remainingQty: { decrement: qtyFromThisBatch } }
        });

        // 3. Accumulate cost
        totalCostForThisItem += qtyFromThisBatch * batch.purchaseCost;
        remainingToSell -= qtyFromThisBatch;

        // Prepare the SaleItem specifically linked to this batch's cost
        saleItemsToCreate.push({
          saleId: saleId,
          productId: item.productId,
          quantity: qtyFromThisBatch,
          sellingPrice: item.sellingPrice,
          costOfGoodsSold: qtyFromThisBatch * batch.purchaseCost,
          batchId: batch.id
        });
      }

      if (remainingToSell > 0) {
        throw new Error(`Insufficient stock for product ${item.productId}. Missing ${remainingToSell} units.`);
      }

      // 4. Calculate profit for this line
      const revenue = item.quantity * item.sellingPrice;
      const profit = revenue - totalCostForThisItem;
      totalProfit += profit;
      totalAmount += revenue;
    }

    // 5. Create SaleItems (Prisma createMany is good here, but we need relations)
    await tx.saleItem.createMany({
      data: saleItemsToCreate
    });

    // 6. Create master Sale record
    const sale = await tx.sale.create({
      data: {
        id: saleId,
        invoiceNo: generateInvoice(),
        locationId: saleData.locationId,
        customerId: saleData.customerId,
        totalAmount,
        totalProfit
      }
    });

    return sale;
  }, {
    // We can tune isolation level if needed, but Prisma default is fine when we use FOR UPDATE
    isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted
  });
}
