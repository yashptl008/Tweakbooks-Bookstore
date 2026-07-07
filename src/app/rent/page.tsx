import React from "react";
import { db } from "@/lib/db";
import RentPageClient from "@/components/RentPageClient";

export const revalidate = 0; // ensure dynamic rendering

export default async function RentPage() {
  // Query all books that are flagged as rentable
  const rentableBooks = await db.book.findMany({
    where: { isRentable: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="bg-cream-100 min-h-screen">
      <RentPageClient books={rentableBooks} />
    </div>
  );
}
