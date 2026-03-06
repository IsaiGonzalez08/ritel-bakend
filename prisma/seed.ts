import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Starting seed...');

  // Usuario 1: juan.perez@example.com
  await prisma.user.create({
    data: {
      id: 'user_001',
      email: 'juan.perez@example.com',
      tickets: {
        create: [
          {
            id: 'ticket_001',
            ticketKey: 'TKT-2024-001',
            items: {
              create: [
                {
                  productName: 'Crochet Cardigan',
                  imageUrl: 'item1',
                  size: 'M',
                  price: 148.00,
                  quantity: 1,
                },
                {
                  productName: 'Blue Cardigan',
                  imageUrl: 'item2',
                  size: 'L',
                  price: 199.00,
                  quantity: 1,
                },
                {
                  productName: 'Pleated shorts',
                  imageUrl: 'item4',
                  size: 'M',
                  price: 160.00,
                  quantity: 2,
                },
              ],
            },
          },
          {
            id: 'ticket_002',
            ticketKey: 'TKT-2024-002',
            items: {
              create: [
                {
                  productName: 'Mohair Cardigan',
                  imageUrl: 'item3',
                  size: 'S',
                  price: 148.00,
                  quantity: 1,
                },
                {
                  productName: 'Crochet Cardigan',
                  imageUrl: 'item1',
                  size: 'XL',
                  price: 148.00,
                  quantity: 2,
                },
              ],
            },
          },
        ],
      },
    },
  });

  // Usuario 2: maria.garcia@example.com
  await prisma.user.create({
    data: {
      id: 'user_002',
      email: 'maria.garcia@example.com',
      tickets: {
        create: [
          {
            id: 'ticket_003',
            ticketKey: 'TKT-2024-003',
            items: {
              create: [
                {
                  productName: 'Blue Cardigan',
                  imageUrl: 'item2',
                  size: 'S',
                  price: 199.00,
                  quantity: 1,
                },
                {
                  productName: 'Pleated shorts',
                  imageUrl: 'item4',
                  size: 'L',
                  price: 160.00,
                  quantity: 1,
                },
                {
                  productName: 'Mohair Cardigan',
                  imageUrl: 'item3',
                  size: 'M',
                  price: 148.00,
                  quantity: 1,
                },
              ],
            },
          },
          {
            id: 'ticket_004',
            ticketKey: 'TKT-2024-004',
            items: {
              create: [
                {
                  productName: 'Crochet Cardigan',
                  imageUrl: 'item1',
                  size: 'L',
                  price: 148.00,
                  quantity: 1,
                },
                {
                  productName: 'Blue Cardigan',
                  imageUrl: 'item2',
                  size: 'M',
                  price: 199.00,
                  quantity: 2,
                },
              ],
            },
          },
        ],
      },
    },
  });

  console.log('✅ Seed completed successfully!');
  console.log('\n📊 Summary:');
  console.log('  - 2 users created');
  console.log('  - 4 tickets created (2 per user)');
  console.log('  - Multiple clothing items per ticket');
  console.log('\n👕 Products used:');
  console.log('  - Crochet Cardigan ($148.00) - imageUrl: item1');
  console.log('  - Blue Cardigan ($199.00) - imageUrl: item2');
  console.log('  - Mohair Cardigan ($148.00) - imageUrl: item3');
  console.log('  - Pleated shorts ($160.00) - imageUrl: item4');
  console.log('  Sizes: S, M, L, XL');
  console.log('\n🔍 Test credentials:');
  console.log('\n  Usuario 1:');
  console.log('    Email: juan.perez@example.com');
  console.log('    Tickets: TKT-2024-001, TKT-2024-002');
  console.log('\n  Usuario 2:');
  console.log('    Email: maria.garcia@example.com');
  console.log('    Tickets: TKT-2024-003, TKT-2024-004');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
