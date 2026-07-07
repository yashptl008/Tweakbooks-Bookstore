import React from "react";
import { db } from "@/lib/db";
import ShopCatalog from "@/components/ShopCatalog";

export const revalidate = 0; // ensure dynamic rendering

interface PageProps {
  searchParams: Promise<{ search?: string; category?: string; condition?: string }>;
}

export default async function ShopPage({ searchParams }: PageProps) {
  // Await search parameters safely to support Next.js 15+ App Router
  const resolvedParams = await searchParams;
  const initialSearch = resolvedParams.search || "";
  const initialCategory = resolvedParams.category || "";
  const initialCondition = resolvedParams.condition || "";

  // Fetch all books from the database client
  const books = await db.book.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="bg-cream-100 min-h-screen">
      <ShopCatalog
        key={`${initialSearch}-${initialCategory}-${initialCondition}`}
        books={books}
        initialSearch={initialSearch}
        initialCategory={initialCategory}
        initialCondition={initialCondition}
      />
    </div>
  );
}
