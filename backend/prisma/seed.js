import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding...");

  // users
  const demoUser = await prisma.user.upsert({
    where: { email: "demo@crypto.com" },
    update: {},
    create: {
      email: "demo@crypto.com",
    },
  });

  const guestUser = await prisma.user.upsert({
    where: { email: "guest@crypto.com" },
    update: {},
    create: {
      email: "guest@crypto.com",
    },
  });

  // watchlist
  await prisma.watchlist.createMany({
    data: [
      {
        userId: demoUser.id,
        symbol: "bitcoin",
      },
      {
        userId: demoUser.id,
        symbol: "ethereum",
      },
      {
        userId: guestUser.id,
        symbol: "solana",
      },
    ],
    skipDuplicates: true,
  });

  // alerts
  await prisma.alert.createMany({
    data: [
      {
        userId: demoUser.id,
        symbol: "bitcoin",
        targetPrice: 80000,
        condition: "above",
      },
      {
        userId: demoUser.id,
        symbol: "ethereum",
        targetPrice: 2000,
        condition: "below",
      },
    ],
    skipDuplicates: true,
  });

  console.log("Seed complete");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
