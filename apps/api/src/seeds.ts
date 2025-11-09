import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Example vendor data (you can add more)
  const vendorData = [
    {
      name: 'ABC Traders',
      category: 'Electronics',
    },
    {
      name: 'Fresh Foods Co.',
      category: 'Groceries',
    },
    {
      name: 'Smart Furniture',
      category: 'Home & Living',
    },
  ];

  // Seed Vendors
  for (const vendor of vendorData) {
    await prisma.vendor.upsert({
      where: { name: vendor.name },
      update: {},
      create: {
        name: vendor.name,
        category: vendor.category,
      },
    });
  }

  console.log('✅ Vendors seeded successfully.');

  // Fetch a vendor to use its ID
  const vendor = await prisma.vendor.findFirst();

  // Seed Invoice
  if (vendor) {
    await prisma.invoice.create({
      data: {
        invoiceNo: `INV-${Math.floor(Math.random() * 1000)}`, // ✅ required field
        date: new Date('2025-01-01T00:00:00.000Z'),
        amount: 5000,
        status: 'Paid',
        vendorId: vendor.id,
      },
    });

    console.log('✅ Invoice seeded successfully.');
  } else {
    console.log('⚠️ No vendor found. Invoice not created.');
  }

  console.log('🌾 Seeding completed!');
}

main()
  .then(() => prisma.$disconnect())
  .catch((error) => {
    console.error('❌ Seeding error:', error);
    prisma.$disconnect();
    process.exit(1);
  });
