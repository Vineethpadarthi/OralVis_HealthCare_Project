import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function seed() {
  // Create Technician
  const tech = await prisma.user.upsert({
    where: { email: 'tech@oralvis.com' },
    update: {},
    create: {
      email: 'tech@oralvis.com',
      password: await bcrypt.hash('tech123', 10),
      role: 'technician',
    },
  });
  // Create Dentist
  const dentist = await prisma.user.upsert({
    where: { email: 'dentist@oralvis.com' },
    update: {},
    create: {
      email: 'dentist@oralvis.com',
      password: await bcrypt.hash('dentist123', 10),
      role: 'dentist',
    },
  });
  console.log('Seeded users:', { tech, dentist });
}

seed().finally(() => prisma.$disconnect());
