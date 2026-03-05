import { PrismaClient, PaymentMethod, ReturnReason, ReturnStatus, RefundMethod, RefundStatus } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Starting seed...');

  await prisma.user.create({
    data: {
      id: 'user_001',
      email: 'juan.perez@example.com',
      pointsBalance: 5000,
      orders: {
        create: [
          {
            id: 'order_001',
            ticketNumber: 'TKT-2024-001',
            totalAmount: 2500.00,
            paymentMethod: PaymentMethod.CARD,
            cardLast4: '4242',
            items: {
              create: [
                {
                  id: 'item_001',
                  productName: 'Laptop Dell XPS 15',
                  price: 1500.00,
                  quantity: 1,
                },
                {
                  id: 'item_002',
                  productName: 'Mouse Logitech MX Master 3',
                  price: 100.00,
                  quantity: 2,
                },
                {
                  id: 'item_003',
                  productName: 'Teclado Mecánico Keychron K2',
                  price: 800.00,
                  quantity: 1,
                },
              ],
            },
          },
          {
            id: 'order_002',
            ticketNumber: 'TKT-2024-002',
            totalAmount: 3200.00,
            paymentMethod: PaymentMethod.POINTS,
            items: {
              create: [
                {
                  id: 'item_004',
                  productName: 'Monitor LG UltraWide 34"',
                  price: 3200.00,
                  quantity: 1,
                },
              ],
            },
          },
          {
            id: 'order_003',
            ticketNumber: 'TKT-2024-003',
            totalAmount: 450.00,
            paymentMethod: PaymentMethod.CASH,
            items: {
              create: [
                {
                  id: 'item_005',
                  productName: 'Webcam Logitech C920',
                  price: 150.00,
                  quantity: 3,
                },
              ],
            },
          },
        ],
      },
    },
  });

  await prisma.user.create({
    data: {
      id: 'user_002',
      email: 'maria.garcia@example.com',
      pointsBalance: 1200,
      orders: {
        create: [
          {
            id: 'order_004',
            ticketNumber: 'TKT-2024-004',
            totalAmount: 1800.00,
            paymentMethod: PaymentMethod.CARD,
            cardLast4: '5555',
            items: {
              create: [
                {
                  id: 'item_006',
                  productName: 'iPhone 15 Pro',
                  price: 1200.00,
                  quantity: 1,
                },
                {
                  id: 'item_007',
                  productName: 'AirPods Pro',
                  price: 300.00,
                  quantity: 2,
                },
              ],
            },
          },
        ],
      },
    },
  });

  await prisma.returnRequest.create({
    data: {
      id: 'return_001',
      orderId: 'order_004',
      refundMethod: RefundMethod.ORIGINAL_PAYMENT,
      refundTotal: 300.00,
      status: ReturnStatus.COMPLETED,
      items: {
        create: [
          {
            id: 'return_item_001',
            orderItemId: 'item_007',
            reason: ReturnReason.DEFECTIVE,
            refundAmount: 300.00,
          },
        ],
      },
      transaction: {
        create: {
          id: 'refund_txn_001',
          type: 'CARD_REFUND',
          amount: 300.00,
          status: RefundStatus.COMPLETED,
          reference: 'REF-2024-001',
        },
      },
    },
  });

  console.log('✅ Seed completed successfully!');
  console.log('\n📊 Summary:');
  console.log('  - 2 users created');
  console.log('  - 4 orders created');
  console.log('  - 7 order items created');
  console.log('  - 1 return request created (as example)');
  console.log('\n🔍 Test data:');
  console.log('  Email: juan.perez@example.com');
  console.log('  Tickets: TKT-2024-001, TKT-2024-002, TKT-2024-003');
  console.log('  Email: maria.garcia@example.com');
  console.log('  Tickets: TKT-2024-004 (has a completed return)');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
