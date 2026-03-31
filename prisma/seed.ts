import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function run() {
  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: { name: 'admin', description: 'System administrator' }
  });
  const cashierRole = await prisma.role.upsert({
    where: { name: 'cashier' },
    update: {},
    create: { name: 'cashier', description: 'Handles school treasury cash' }
  });

  const adminHash = await bcrypt.hash('Admin@123', 10);
  const cashierHash = await bcrypt.hash('Cashier@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@ndakola.local' },
    update: { roleId: adminRole.id, passwordHash: adminHash },
    create: {
      email: 'admin@ndakola.local',
      fullName: 'System Admin',
      passwordHash: adminHash,
      roleId: adminRole.id
    }
  });

  const cashier = await prisma.user.upsert({
    where: { email: 'cashier@ndakola.local' },
    update: { roleId: cashierRole.id, passwordHash: cashierHash },
    create: {
      email: 'cashier@ndakola.local',
      fullName: 'Main Cashier',
      passwordHash: cashierHash,
      roleId: cashierRole.id
    }
  });

  const student1 = await prisma.student.upsert({
    where: { code: 'STU-001' },
    update: {},
    create: { code: 'STU-001', firstName: 'Amina', lastName: 'Diallo' }
  });

  const student2 = await prisma.student.upsert({
    where: { code: 'STU-002' },
    update: {},
    create: { code: 'STU-002', firstName: 'Moussa', lastName: 'Traore' }
  });

  await prisma.enrollment.upsert({
    where: { id: 'enroll-seed-1' },
    update: {},
    create: {
      id: 'enroll-seed-1',
      studentId: student1.id,
      schoolYear: '2025-2026',
      className: 'CM2',
      status: 'ACTIVE',
      feeCents: 15000000
    }
  });

  await prisma.enrollment.upsert({
    where: { id: 'enroll-seed-2' },
    update: {},
    create: {
      id: 'enroll-seed-2',
      studentId: student2.id,
      schoolYear: '2025-2026',
      className: '6EME',
      status: 'ACTIVE',
      feeCents: 12000000
    }
  });

  const payment = await prisma.payment.create({
    data: {
      studentId: student1.id,
      recordedByUserId: cashier.id,
      amountCents: 500000,
      method: 'CASH',
      status: 'CONFIRMED'
    }
  });

  await prisma.treasuryEntry.create({
    data: {
      paymentId: payment.id,
      direction: 'INFLOW',
      category: 'TUITION',
      amountCents: 500000,
      description: 'Seed payment inflow',
      occurredAt: new Date()
    }
  });

  await prisma.treasuryEntry.create({
    data: {
      direction: 'OUTFLOW',
      category: 'OFFICE_SUPPLIES',
      amountCents: 120000,
      description: 'Seed office purchase',
      occurredAt: new Date()
    }
  });

  console.log('Seed completed');
  console.log('Admin login: admin@ndakola.local / Admin@123');
  console.log('Cashier login: cashier@ndakola.local / Cashier@123');
  console.log(`Admin ID: ${admin.id}`);
}

run()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

