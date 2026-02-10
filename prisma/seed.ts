import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@attari.ir";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin123!";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: "مدیر عطاری",
      passwordHash,
      role: "admin",
    },
    create: {
      name: "مدیر عطاری",
      email: adminEmail,
      passwordHash,
      role: "admin",
    },
  });

  const categories = [
    { name: "دمنوش", slug: "herbal-tea" },
    { name: "گیاه خشک", slug: "dry-herb" },
    { name: "عرقیات", slug: "distillates" },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  const tea = await prisma.category.findUnique({
    where: { slug: "herbal-tea" },
  });

  if (tea) {
    const existing = await prisma.product.findFirst({
      where: { slug: "chai-aramesh" },
    });

    if (existing) {
      await prisma.product.update({
        where: { id: existing.id },
        data: {
          name: "چای آرامش",
          slug: "chai-aramesh",
          price: 240000,
          stock: 18,
        },
      });
    } else {
      await prisma.product.create({
        data: {
          name: "چای آرامش",
          slug: "chai-aramesh",
          description: "بابونه، به لیمو، اسطوخودوس برای خواب عمیق.",
          price: 240000,
          sizes: ["کوچک", "متوسط", "بزرگ"],
          stock: 18,
          categoryId: tea.id,
        },
      });
    }
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
