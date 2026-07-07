import React from "react";
import { db } from "@/lib/db";
import WikiSearchIndex from "@/components/WikiSearchIndex";

export const revalidate = 0; // ensure dynamic rendering

interface PageProps {
  searchParams: Promise<{ search?: string }>;
}

export default async function WikiPage({ searchParams }: PageProps) {
  // Await search parameters safely for Next.js 15+ App Router
  const resolvedParams = await searchParams;
  const initialSearch = resolvedParams.search || "";

  // Query all Wikipedia entries from the database client
  const wikiEntries = await db.wikiEntry.findMany();

  return (
    <div className="bg-cream-100 min-h-screen">
      <WikiSearchIndex wikiEntries={wikiEntries} initialSearch={initialSearch} />
    </div>
  );
}
