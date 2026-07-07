import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import {
  ArrowLeft,
  BookOpen,
  User,
  Layers,
  Sparkles,
} from "lucide-react";

interface WikiBook {
  id: string;
  title: string;
  condition: string;
  price: number;
}

export const revalidate = 0; // ensure dynamic rendering

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function WikiDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  // Query matching Wikipedia entry
  const wikiEntry = await db.wikiEntry.findFirst({
    where: { slug },
  });

  if (!wikiEntry) {
    notFound();
  }

  // Query books associated with this article in-store
  const relatedBookIds = wikiEntry.relatedBookIds || [];
  const availableBooks = await db.book.findMany({
    where: { id: { in: relatedBookIds } },
  });

  const typeDetails = {
    BOOK: { label: "Book Profile", color: "bg-blue-50 text-blue-700 border-blue-200", icon: <BookOpen size={14} /> },
    AUTHOR: { label: "Author Biography", color: "bg-amber-50 text-amber-700 border-amber-200", icon: <User size={14} /> },
    SERIES: { label: "Manga/Book Series", color: "bg-red-50 text-red-700 border-red-200", icon: <Layers size={14} /> },
  };

  const config = typeDetails[wikiEntry.type as keyof typeof typeDetails];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Back to wiki directory */}
      <div className="flex justify-between items-center">
        <Link
          href="/wiki"
          className="inline-flex items-center gap-1 text-sm font-semibold text-stone-600 hover:text-maroon-500 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Wiki Directory</span>
        </Link>
        <div className="text-xs text-stone-400">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-1.5">/</span>
          <Link href="/wiki" className="hover:underline">Wiki</Link>
          <span className="mx-1.5">/</span>
          <span className="text-stone-600 capitalize">{wikiEntry.title}</span>
        </div>
      </div>

      {/* Main article content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: ARTICLE BODY */}
        <article className="lg:col-span-8 space-y-8 bg-white p-6 sm:p-10 rounded-3xl border border-cream-300/50 shadow-sm">
          {/* Article Header */}
          <div className="border-b border-stone-100 pb-5 space-y-3">
            <span
              className={`inline-flex items-center gap-1.5 text-[10px] font-extrabold px-2.5 py-0.5 rounded border uppercase tracking-wider ${config.color}`}
            >
              {config.icon}
              <span>{config.label}</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 leading-tight">
              {wikiEntry.title}
            </h1>
          </div>

          {/* Section 1: Synopsis / Core Summary */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 border-b border-stone-100 pb-2">
              Synopsis
            </h2>
            <p className="text-stone-655 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {wikiEntry.synopsis}
            </p>
          </section>

          {/* Section 2: Biography details (if Author or Series) */}
          {wikiEntry.authorBio && (
            <section className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 border-b border-stone-100 pb-2">
                {wikiEntry.type === "AUTHOR" ? "Biography & Achievements" : "Author / Creator Details"}
              </h2>
              <p className="text-stone-655 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {wikiEntry.authorBio}
              </p>
            </section>
          )}

          {/* Section 3: Volumes details (if Manga Series) */}
          {wikiEntry.type === "SERIES" && (
            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 border-b border-stone-100 pb-2">
                Series Volume Guide
              </h2>
              <p className="text-xs sm:text-sm text-stone-500">
                Below are the volumes associated with this series currently cataloged or available at Tweakbooks Bookstore.
              </p>
              {availableBooks.length > 0 ? (
                <div className="divide-y divide-stone-100">
                  {availableBooks.map((b: WikiBook) => (
                    <div key={b.id} className="py-3 flex justify-between items-center text-xs">
                      <div className="font-semibold text-stone-850 hover:text-maroon-500 transition-colors">
                        <Link href={`/shop/${b.id}`}>{b.title}</Link>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-[10px] bg-stone-150 text-stone-600 px-2 py-0.5 rounded font-bold capitalize">
                          {b.condition.toLowerCase()}
                        </span>
                        <span className="font-bold text-maroon-600 font-mono">₹{b.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-stone-400 italic">No volumes are currently cataloged. Ask Magan Lal to order them.</p>
              )}
            </section>
          )}
        </article>

        {/* RIGHT COLUMN: WIKIPEDIA INFOBOX */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Infobox card */}
          <div className="bg-white border border-cream-300 rounded-2xl shadow-sm overflow-hidden text-xs">
            <div className="bg-stone-950 text-white font-serif text-sm font-bold text-center py-3.5 px-4">
              {wikiEntry.title}
            </div>

            {/* Cover Image in infobox */}
            {wikiEntry.coverImageUrl && (
              <div className="p-4 bg-stone-50 flex items-center justify-center border-b border-stone-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={wikiEntry.coverImageUrl}
                  alt={wikiEntry.title}
                  className="max-h-48 rounded shadow object-contain"
                />
              </div>
            )}

            {/* Quick Fact sheet */}
            <div className="p-4 space-y-2 divide-y divide-stone-100">
              <div className="grid grid-cols-5 pt-1.5">
                <span className="col-span-2 text-stone-450 font-bold uppercase tracking-wider text-[9px]">Entry Type</span>
                <span className="col-span-3 text-stone-800 font-semibold text-right sm:text-left">{config.label}</span>
              </div>
              <div className="grid grid-cols-5 pt-1.5">
                <span className="col-span-2 text-stone-450 font-bold uppercase tracking-wider text-[9px]">Location</span>
                <span className="col-span-3 text-stone-800 font-semibold text-right sm:text-left">Tweakbooks, Bardoli</span>
              </div>
              <div className="grid grid-cols-5 pt-1.5">
                <span className="col-span-2 text-stone-450 font-bold uppercase tracking-wider text-[9px]">Refurbished</span>
                <span className="col-span-3 text-stone-800 font-semibold text-right sm:text-left">Yes (Rebound copies available)</span>
              </div>
              <div className="grid grid-cols-5 pt-1.5">
                <span className="col-span-2 text-stone-450 font-bold uppercase tracking-wider text-[9px]">Cataloged</span>
                <span className="col-span-3 text-stone-850 font-bold font-mono text-right sm:text-left">
                  {availableBooks.length} Books Available
                </span>
              </div>
            </div>
          </div>

          {/* AVAILABLE AT TWEAKBOOKS SHOP CONNECTION CARD */}
          {availableBooks.length > 0 && (
            <div className="bg-gradient-to-br from-maroon-700 to-maroon-900 text-white p-5 rounded-2xl shadow-md space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-gold-500 text-maroon-950 p-1.5 rounded-lg">
                  <Sparkles size={16} />
                </div>
                <h3 className="font-serif font-bold text-sm">Available at Tweakbooks</h3>
              </div>
              <p className="text-[11px] text-stone-300 leading-relaxed">
                We have {availableBooks.length} matching copies in stock at our Bardoli shop! Purchase or rent them immediately.
              </p>
              <div className="space-y-2">
                {availableBooks.slice(0, 2).map((book: WikiBook) => (
                  <Link
                    key={book.id}
                    href={`/shop/${book.id}`}
                    className="bg-stone-900/60 hover:bg-stone-950/80 border border-stone-800 px-3 py-2 rounded-xl text-xs flex justify-between items-center font-bold text-stone-100 transition-colors"
                  >
                    <span className="truncate max-w-[130px]">{book.title}</span>
                    <span className="text-gold-400 font-mono">₹{book.price} →</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
