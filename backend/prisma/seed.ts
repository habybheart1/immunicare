import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Admin123!", 10);

  await prisma.user.upsert({
    where: { email: "admin@immunicare.com" },
    update: {},
    create: {
      fullName: "ImmuniCare Admin",
      email: "admin@immunicare.com",
      whatsappNumber: "+2348000000000",
      passwordHash,
      role: "ADMIN",
    },
  });

  console.log("Seeded default admin: admin@immunicare.com / Admin123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
