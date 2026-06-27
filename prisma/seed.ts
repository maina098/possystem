import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Create a Location
  const location = await prisma.location.create({
    data: { name: 'Main Store' },
  });

  // 2. Create a User (Cashier)
  const user = await prisma.user.create({
    data: {
      username: 'cashier1',
      role: 'CASHIER',
      locationId: location.id,
    },
  });

  // 3. Create a Product
  const product = await prisma.product.create({
    data: {
      sku: 'PROD-001',
      name: 'Premium Wireless Headphones',
      retailPrice: 150.0,
      wholesalePrice: 80.0,
      category: 'Electronics',
    },
  });

  // 4. Create Inventory Batches for FIFO testing
  // We'll create three batches received at different times with different costs.
  const batch1 = await prisma.inventoryBatch.create({
    data: {
      productId: product.id,
      locationId: location.id,
      purchaseCost: 80.0,
      remainingQty: 50,
      // Default receivedAt is now()
    },
  });

  // Wait a second to ensure different receivedAt timestamps just in case
  await new Promise(res => setTimeout(res, 1000));

  const batch2 = await prisma.inventoryBatch.create({
    data: {
      productId: product.id,
      locationId: location.id,
      purchaseCost: 85.0, // Cost went up
      remainingQty: 50,
    },
  });

  console.log("Database seeded!");
  console.log(`Location ID: ${location.id}`);
  console.log(`Product ID: ${product.id}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
