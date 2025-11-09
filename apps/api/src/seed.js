const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function main() {
  try {
    // Load JSON data
    const dataPath = path.join(__dirname, '../../data/Analytics_Test_Data.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    const data = JSON.parse(rawData);

    for (const item of data) {
      // Upsert vendor
      const vendor = await prisma.vendor.upsert({
        where: { name: item.vendor.name },
        update: {},
        create: {
          name: item.vendor.name,
          category: item.vendor.category || null,
        },
      });

      // Create invoice
      await prisma.invoice.create({
        data: {
          invoiceNo: item.invoice_no,
          date: new Date(item.date),
          amount: item.amount,
          status: item.status,
          vendorId: vendor.id,
        },
      });
    }

    console.log('✅ Seed completed successfully!');
  } catch (err) {
    console.error('❌ Seed failed:', err);
  } finally {
    await prisma.$disconnect();
  }
}

main();
