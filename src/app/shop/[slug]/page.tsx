import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import BookDetailActions from "@/components/BookDetailActions";
import {
  ArrowLeft,
  BookOpen,
  Sparkles,
  ShieldCheck,
  Globe,
} from "lucide-react";

interface LocalWikiEntry {
  id: string;
  title: string;
  slug: string;
  relatedBookIds?: string[] | null;
}

interface LocalRelatedBook {
  id: string;
  title: string;
  author: string;
  coverImageUrl: string;
  condition: string;
  price: number;
}

export const revalidate = 0; // ensure dynamic rendering

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BookDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const bookId = resolvedParams.slug;

  // Fetch current book
  const book = await db.book.findFirst({
    where: { id: bookId },
  });

  if (!book) {
    notFound();
  }

  // Fetch related books
  const relatedBooks = await db.book.findMany({
    where: {
      category: book.category,
      id: { not: book.id },
    },
    take: 4,
  });

  // Fetch all wiki entries to find a match (related by ID or title slug or anime series)
  const wikiEntries = await db.wikiEntry.findMany();
  const wikiEntry =
    wikiEntries.find((w: LocalWikiEntry) => {
      const matchId = w.relatedBookIds && w.relatedBookIds.includes(book.id);
      const matchTitleSlug = w.slug === book.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const matchAnimeSlug =
        book.animeSeries && w.slug === book.animeSeries.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return matchId || matchTitleSlug || matchAnimeSlug;
    }) || null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Book Schema structured SEO data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Book",
            "name": book.title,
            "author": {
              "@type": "Person",
              "name": book.author
            },
            "image": book.coverImageUrl,
            "description": book.description,
            "isbn": book.id,
            "offers": {
              "@type": "Offer",
              "price": book.price,
              "priceCurrency": "INR",
              "availability": book.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
              "itemCondition": book.condition === "NEW" ? "https://schema.org/NewCondition" : "https://schema.org/RefurbishedCondition"
            }
          })
        }}
      />

      {/* Back button & Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1 text-sm font-semibold text-stone-600 hover:text-maroon-500 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Catalog</span>
        </Link>
        <div className="text-xs text-stone-400">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-1.5">/</span>
          <Link href="/shop" className="hover:underline">Shop</Link>
          <span className="mx-1.5">/</span>
          <Link href={`/shop?category=${book.category}`} className="hover:underline capitalize">
            {book.category.toLowerCase()}
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-stone-600 truncate max-w-[150px] inline-block align-bottom">
            {book.title}
          </span>
        </div>
      </div>

      {/* Main product breakdown */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Image Mockup & Quick Badges */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-cream-300/60 shadow-sm flex items-center justify-center aspect-w-4 aspect-h-5 relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={book.coverImageUrl}
              alt={book.title}
              className="w-full max-w-[260px] object-contain rounded-lg shadow-lg"
            />
          </div>

          {/* Quick trust metrics */}
          <div className="bg-cream-50 p-5 rounded-2xl border border-cream-300/40 grid grid-cols-2 gap-4 text-center">
            <div className="space-y-1">
              <span className="text-[10px] text-stone-450 block font-bold uppercase tracking-wider">Condition</span>
              <span
                className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full inline-block ${
                  book.condition === "NEW"
                    ? "bg-maroon-100 text-maroon-800"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {book.condition}
              </span>
            </div>
            <div className="border-l border-cream-300 space-y-1">
              <span className="text-[10px] text-stone-450 block font-bold uppercase tracking-wider">Stock Status</span>
              <span className="text-xs font-bold text-stone-700">
                {book.stock > 0 ? `${book.stock} Copies Left` : "Out of Stock"}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Title, Author, Description, Pricing Selector */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs font-bold text-maroon-600 bg-maroon-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {book.category}
              </span>
              {book.animeSeries && (
                <span className="text-xs font-bold text-stone-600 bg-stone-100 px-2.5 py-0.5 rounded-full">
                  Series: {book.animeSeries}
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 leading-tight">
              {book.title}
            </h1>
            <p className="text-sm text-stone-500">
              Written by <span className="font-semibold text-stone-700">{book.author}</span>
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Synopsis</h3>
            <p className="text-sm text-stone-655 leading-relaxed bg-cream-50/30 p-4 rounded-xl border border-cream-200/50">
              {book.description}
            </p>
          </div>

          {/* Interactive Buy/Rent Buttons client component */}
          <BookDetailActions book={book} />

          {/* Guarantee / Safe flags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-4">
            <div className="flex items-center gap-2 text-stone-600">
              <ShieldCheck className="text-maroon-500 shrink-0" size={16} />
              <span>100% Quality Checked by Magan Lal</span>
            </div>
            <div className="flex items-center gap-2 text-stone-600">
              <Globe className="text-maroon-500 shrink-0" size={16} />
              <span>Pickup locally in Bardoli, Gujarat</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REFURBISHED NOTES (Conditional) */}
      {book.condition === "REFURBISHED" && (
        <section className="bg-emerald-50/50 p-6 sm:p-8 rounded-3xl border border-emerald-100 space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-800">
            <div className="bg-emerald-500 p-1.5 rounded-lg text-white">
              <Sparkles size={18} />
            </div>
            <h2 className="font-serif text-xl font-bold">Magan Lal&apos;s Refurbishment Notes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-emerald-850">
            <div className="space-y-1.5">
              <h4 className="font-bold text-emerald-900">What was Refurbished:</h4>
              <p className="text-xs text-emerald-700/90 leading-relaxed">
                This copy has been professionally rebound with high-quality library stitch binding. Minor dog-eared pages flattened and sanitised.
              </p>
            </div>
            <div className="space-y-1.5 border-t md:border-t-0 md:border-l border-emerald-200/60 pt-4 md:pt-0 md:pl-6">
              <h4 className="font-bold text-emerald-900">Financial Savings:</h4>
              <p className="text-xs text-emerald-700/90 leading-relaxed">
                Offered at ₹{book.price} instead of original retail price ₹{book.price * 2}. You save over 50% while getting a highly readable, sturdy copy.
              </p>
            </div>
            <div className="space-y-1.5 border-t md:border-t-0 md:border-l border-emerald-200/60 pt-4 md:pt-0 md:pl-6">
              <h4 className="font-bold text-emerald-900">Environmental Impact:</h4>
              <p className="text-xs text-emerald-700/90 leading-relaxed">
                By purchasing this copy, you prevented this volume from being discarded, helping save resources and lowering the carbon footprint in South Gujarat.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 5. BOOK WIKI CONNECTION (Conditional) */}
      {wikiEntry && (
        <section className="bg-stone-950 text-white rounded-3xl p-6 sm:p-8 border border-stone-900 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
          <div className="space-y-3">
            <span className="text-[9px] font-bold bg-gold-500 text-stone-950 px-2 py-0.5 rounded-full uppercase tracking-wider">
              Wiki Connection Available
            </span>
            <h3 className="font-serif text-xl font-bold">Explore &apos;{wikiEntry.title}&apos; in depth</h3>
            <p className="text-xs text-stone-400 max-w-xl leading-relaxed">
              Read character breakdowns, full storylines, series volume guides, and the historical background of this work in our searchable database.
            </p>
          </div>
          <Link
            href={`/wiki/${wikiEntry.slug}`}
            className="bg-stone-900 hover:bg-stone-850 text-gold-400 font-bold text-xs px-6 py-3 rounded-xl border border-stone-850 transition-colors shrink-0 flex items-center gap-1.5"
          >
            <BookOpen size={14} />
            <span>Open Wiki Article</span>
          </Link>
        </section>
      )}

      {/* 6. RELATED BOOKS */}
      {relatedBooks.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-bold text-stone-900">Related Volumes</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedBooks.map((relBook: LocalRelatedBook) => (
              <Link
                key={relBook.id}
                href={`/shop/${relBook.id}`}
                className="group bg-white rounded-xl overflow-hidden border border-cream-300/40 p-4 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-full h-36 bg-stone-100 rounded-md overflow-hidden relative border border-stone-200/50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={relBook.coverImageUrl}
                      alt={relBook.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-sm text-stone-900 line-clamp-1 group-hover:text-maroon-500 transition-colors">
                      {relBook.title}
                    </h3>
                    <p className="text-[10px] text-stone-500">by {relBook.author}</p>
                  </div>
                </div>
                <div className="mt-3 flex justify-between items-center text-xs border-t border-stone-50 pt-2 font-bold">
                  <span className="text-[10px] bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded capitalize">
                    {relBook.condition.toLowerCase()}
                  </span>
                  <span className="text-maroon-600 font-mono">₹{relBook.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
