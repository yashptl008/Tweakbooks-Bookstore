import { PrismaClient } from "@prisma/client";
import * as fs from "fs";
import * as path from "path";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seeding...");
  
  // Read seed data from JSON
  const dataPath = path.join(process.cwd(), "prisma", "seed-data.json");
  const rawData = fs.readFileSync(dataPath, "utf-8");
  const seedData = JSON.parse(rawData);

  // Clean existing tables (in order of dependencies)
  console.log("Cleaning existing database records...");
  await prisma.rental.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.sellRequest.deleteMany();
  await prisma.book.deleteMany();
  await prisma.user.deleteMany();
  await prisma.wikiEntry.deleteMany();
  await prisma.discount.deleteMany();
  await prisma.testimonial.deleteMany();

  // Seed Users
  console.log(`Seeding ${seedData.users.length} users...`);
  for (const u of seedData.users) {
    await prisma.user.create({
      data: {
        id: u.id,
        name: u.name,
        email: u.email,
        phone: u.phone,
        password: u.password, // In a real production app, we would hash this. For local simulation, we can match plain or hashed.
        role: u.role,
      },
    });
  }

  // Seed Books
  console.log(`Seeding ${seedData.books.length} books...`);
  for (const b of seedData.books) {
    await prisma.book.create({
      data: {
        id: b.id,
        title: b.title,
        author: b.author,
        category: b.category,
        animeSeries: b.animeSeries,
        condition: b.condition,
        price: b.price,
        rentalPricePerDay: b.rentalPricePerDay,
        isRentable: b.isRentable,
        isAvailable: b.isAvailable,
        coverImageUrl: b.coverImageUrl,
        description: b.description,
        stock: b.stock,
      },
    });
  }

  // Seed Wiki Entries
  console.log(`Seeding ${seedData.wikiEntries.length} wiki entries...`);
  for (const w of seedData.wikiEntries) {
    await prisma.wikiEntry.create({
      data: {
        id: w.id,
        title: w.title,
        type: w.type,
        slug: w.slug,
        synopsis: w.synopsis,
        authorBio: w.authorBio,
        relatedBookIds: w.relatedBookIds,
        coverImageUrl: w.coverImageUrl,
      },
    });
  }

  // Seed Testimonials
  console.log(`Seeding ${seedData.testimonials.length} testimonials...`);
  for (const t of seedData.testimonials) {
    await prisma.testimonial.create({
      data: {
        id: t.id,
        customerName: t.customerName,
        rating: t.rating,
        message: t.message,
        isFeatured: t.isFeatured,
      },
    });
  }

  // Seed Discounts
  console.log(`Seeding ${seedData.discounts.length} discounts...`);
  for (const d of seedData.discounts) {
    await prisma.discount.create({
      data: {
        id: d.id,
        title: d.title,
        description: d.description,
        percentOff: d.percentOff,
        startDate: new Date(d.startDate),
        endDate: new Date(d.endDate),
        isActive: d.isActive,
        bannerImageUrl: d.bannerImageUrl,
      },
    });
  }

  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
