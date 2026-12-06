import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { faker } from '@faker-js/faker';
import { PrismaClient } from '../generated/prisma/client.js';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not configured');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const programsData = [
  { name: 'BS Information Technology' },
  { name: 'BS Computer Science' },
  { name: 'BS Information Systems' },
];

const subjectsData = [
  'Programming 1',
  'Data Structures',
  'Database Management',
  'Web Development',
  'Networking',
];

const remarkCategories = ['academic', 'attendance', 'behavior', 'uncategorized'];

async function main() {
  // Clear old data first (child tables before parent tables)
  // para dili mag-duplicate kung i-run nimo kaduha ang seed
  console.log('Clearing old data...');
  await prisma.remark.deleteMany();
  await prisma.student.deleteMany();
  await prisma.adviser.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.program.deleteMany();

  console.log('Seeding programs, advisers, and subjects...');
  const programs = [];
  for (const data of programsData) {
    const program = await prisma.program.create({
      data: {
        name: data.name,
        adviser: { create: { name: faker.person.fullName() } },
        subject: {
          create: faker.helpers
            .arrayElements(subjectsData, 3)
            .map((description) => ({ description })),
        },
      },
    });
    programs.push(program);
  }

  console.log('Seeding students and remarks...');
  for (let i = 0; i < 20; i++) {
    const program = faker.helpers.arrayElement(programs);
    await prisma.student.create({
      data: {
        name: faker.person.fullName(),
        programId: program.id,
        remarks: {
          create: Array.from(
            { length: faker.number.int({ min: 0, max: 3 }) },
            () => ({
              content: faker.lorem.sentence(),
              category: faker.helpers.arrayElement(remarkCategories),
            }),
          ),
        },
      },
    });
  }

  console.log('Seeding done.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });