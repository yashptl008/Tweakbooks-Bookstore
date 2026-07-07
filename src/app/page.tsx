import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import WikiSearchTeaser from "@/components/WikiSearchTeaser";
import NewsletterForm from "@/components/NewsletterForm";
import {
  ArrowRight,
  BookOpen,
  RefreshCw,
  Repeat,
  BadgePercent,
  Star,
  Award,
  Calendar,
  BookMarked,
} from "lucide-react";

interface RefurbishedBook {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  coverImageUrl: string;
  description: string;
}

interface TestimonialType {
  id: string;
  customerName: string;
  rating: number;
  message: string;
}

export const revalidate = 0; // ensure dynamic rendering

export default async function Homepage() {
  // Fetch data from database client
  const refurbishedBooks = await db.book.findMany({
    where: { condition: "REFURBISHED" },
    take: 3,
  });

  const discounts = await db.discount.findMany({
    where: { isActive: true },
    take: 2,
  });

  const testimonials = await db.testimonial.findMany({
    where: { isFeatured: true },
    take: 3,
  });

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 sm:pt-16 lg:pt-20 bg-gradient-to-b from-cream-200/50 via-cream-100 to-transparent">
        {/* Subtle background graphics */}
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-maroon-50 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 -z-10 w-80 h-80 bg-gold-100/50 rounded-full blur-3xl opacity-40 -translate-x-1/3" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6 sm:space-y-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-50 text-maroon-700 text-xs font-semibold uppercase tracking-wider">
                <Award size={14} />
                <span>30+ Years of Literary Legacy</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.1]">
                Bardoli&apos;s Beloved Bookstore{" "}
                <span className="text-maroon-500 block sm:inline">Since 1996</span> — Now Online.
              </h1>

              <p className="text-base sm:text-lg text-stone-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Welcome to Magan Lal&apos;s digital extension of **Tweakbooks**. Dive into our curated worlds of{" "}
                <span className="font-semibold text-stone-800">Manga</span>,{" "}
                <span className="font-semibold text-stone-800">Fanfiction</span>,{" "}
                <span className="font-semibold text-stone-800">Educational Guides</span>, and{" "}
                <span className="font-semibold text-stone-800">Biographies</span>. Read, rent, sell, or discover refurbished classics today.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/shop"
                  className="bg-maroon-500 hover:bg-maroon-600 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-center flex items-center justify-center gap-2 group"
                >
                  <span>Browse Books</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/sell"
                  className="bg-white border border-stone-200 text-stone-800 hover:text-maroon-500 hover:bg-stone-50 font-semibold px-8 py-4 rounded-xl shadow-sm hover:shadow transition-all duration-200 text-center"
                >
                  Sell Your Books
                </Link>
              </div>
            </div>

            {/* Hero Right Visual Column */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-72 sm:w-80 h-96 lg:h-[400px] flex items-center justify-center">
                {/* Simulated Stack of Premium Books */}
                <div className="absolute w-56 h-72 bg-gradient-to-br from-maroon-700 to-maroon-900 rounded-lg shadow-2xl rotate-6 transform translate-x-4 border-l-4 border-gold-500/70 flex items-center justify-center p-4">
                  <div className="border border-gold-500/30 w-full h-full rounded flex flex-col justify-between p-4 text-gold-200">
                    <span className="font-serif text-sm tracking-widest uppercase">Tweakbooks</span>
                    <span className="font-serif text-2xl font-bold tracking-tight leading-none text-right">THE ART OF READING</span>
                  </div>
                </div>

                <div className="absolute w-56 h-72 bg-gradient-to-br from-gold-600 to-gold-800 rounded-lg shadow-2xl -rotate-3 transform -translate-x-4 translate-y-4 border-l-4 border-stone-800/40 flex items-center justify-center p-4">
                  <div className="border border-white/20 w-full h-full rounded flex flex-col justify-between p-4 text-white">
                    <span className="font-serif text-[10px] tracking-wider uppercase">Magan Lal</span>
                    <span className="font-serif text-lg font-bold leading-tight">Est. 1996</span>
                  </div>
                </div>

                <div className="absolute w-56 h-72 bg-stone-900 rounded-lg shadow-2xl rotate-12 transform translate-x-2 -translate-y-4 border-l-4 border-red-600 flex items-end justify-start p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-stone-800 via-stone-950 to-black">
                  <div className="text-white">
                    <span className="bg-red-600 text-[8px] font-bold px-2 py-0.5 rounded tracking-widest uppercase block w-max mb-1">MANGA</span>
                    <h3 className="font-serif text-base font-extrabold tracking-tight">ONE PIECE</h3>
                    <p className="text-[10px] text-stone-400">Eiichiro Oda</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Badge Strip */}
          <div className="mt-16 sm:mt-24 border-y border-cream-300 py-6 sm:py-8 bg-cream-50/50 rounded-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="font-serif text-3xl font-extrabold text-maroon-500">1996</p>
                <p className="text-xs text-stone-500 uppercase tracking-wider font-semibold mt-1">Established</p>
              </div>
              <div className="border-l border-cream-300">
                <p className="font-serif text-3xl font-extrabold text-maroon-500">45+</p>
                <p className="text-xs text-stone-500 uppercase tracking-wider font-semibold mt-1">Daily Customers</p>
              </div>
              <div className="border-l border-cream-300">
                <p className="font-serif text-3xl font-extrabold text-maroon-500">4</p>
                <p className="text-xs text-stone-500 uppercase tracking-wider font-semibold mt-1">Genres Offered</p>
              </div>
              <div className="border-l border-cream-300">
                <p className="font-serif text-3xl font-extrabold text-maroon-500">Buy/Rent/Sell</p>
                <p className="text-xs text-stone-500 uppercase tracking-wider font-semibold mt-1">Unique Model</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10 sm:mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">Explore Our Categories</h2>
          <p className="text-sm sm:text-base text-stone-500 max-w-xl mx-auto">
            From spellbinding fanfiction to detailed textbooks, find exactly what you need in our curated shelves.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Fanfiction */}
          <Link
            href="/shop?category=FANFICTION"
            className="group block relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-maroon-100 hover:-translate-y-1 bg-maroon-50 p-6 flex flex-col justify-between h-64"
          >
            <div>
              <span className="text-xs font-bold text-maroon-600 bg-maroon-100/50 px-2.5 py-1 rounded-full uppercase tracking-widest">
                Fan Work
              </span>
              <h3 className="font-serif text-2xl font-extrabold text-maroon-800 mt-4 group-hover:text-maroon-600 transition-colors">
                Fanfiction
              </h3>
              <p className="text-xs text-maroon-700/80 mt-2 line-clamp-3">
                Discover physically bound fan works. Explore community favorites like Harry Potter Marauder-era stories and classic alternate universes.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-maroon-800 group-hover:translate-x-1 transition-transform">
              <span>Browse Fanfiction</span>
              <ArrowRight size={14} />
            </div>
          </Link>

          {/* Card 2: Manga (Dark Theme Accent) */}
          <Link
            href="/shop?category=MANGA"
            className="group block relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-stone-800 hover:-translate-y-1 bg-stone-950 p-6 flex flex-col justify-between h-64"
          >
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-white bg-red-600 px-2.5 py-1 rounded-full uppercase tracking-widest">
                  Manga
                </span>
              </div>
              <h3 className="font-serif text-2xl font-extrabold text-white mt-4 group-hover:text-red-500 transition-colors">
                Manga Catalog
              </h3>
              {/* Anime sub-tags */}
              <div className="flex flex-wrap gap-1 mt-2.5">
                <span className="text-[9px] font-semibold bg-stone-800 text-stone-300 px-2 py-0.5 rounded">One Piece</span>
                <span className="text-[9px] font-semibold bg-stone-800 text-stone-300 px-2 py-0.5 rounded">Demon Slayer</span>
                <span className="text-[9px] font-semibold bg-stone-800 text-stone-300 px-2 py-0.5 rounded">Jujutsu Kaisen</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-white group-hover:translate-x-1 transition-transform">
              <span>Browse Manga</span>
              <ArrowRight size={14} className="text-red-500" />
            </div>
          </Link>

          {/* Card 3: Educational */}
          <Link
            href="/shop?category=EDUCATIONAL"
            className="group block relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-cream-300 hover:-translate-y-1 bg-cream-200 p-6 flex flex-col justify-between h-64"
          >
            <div>
              <span className="text-xs font-bold text-stone-600 bg-white px-2.5 py-1 rounded-full uppercase tracking-widest">
                Academic
              </span>
              <h3 className="font-serif text-2xl font-extrabold text-stone-800 mt-4 group-hover:text-maroon-500 transition-colors">
                Educational
              </h3>
              <p className="text-xs text-stone-600 mt-2 line-clamp-3">
                School/college textbooks, preparation material, JEE/NEET reference guides, and engineering reference volumes from top authors.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-stone-800 group-hover:translate-x-1 transition-transform">
              <span>Browse Textbooks</span>
              <ArrowRight size={14} />
            </div>
          </Link>

          {/* Card 4: Biography */}
          <Link
            href="/shop?category=BIOGRAPHY"
            className="group block relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gold-200 hover:-translate-y-1 bg-gold-50 p-6 flex flex-col justify-between h-64"
          >
            <div>
              <span className="text-xs font-bold text-gold-800 bg-gold-100 px-2.5 py-1 rounded-full uppercase tracking-widest">
                Inspirational
              </span>
              <h3 className="font-serif text-2xl font-extrabold text-gold-900 mt-4 group-hover:text-gold-700 transition-colors">
                Biography
              </h3>
              <p className="text-xs text-gold-850 mt-2 line-clamp-3">
                Read the lives of leaders, innovators, and thinkers. Inspiring stories like Abdul Kalam&apos;s autobiography and Jobs&apos; memoir.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-gold-900 group-hover:translate-x-1 transition-transform">
              <span>Browse Biographies</span>
              <ArrowRight size={14} />
            </div>
          </Link>
        </div>
      </section>

      {/* 4. "BUY • SELL • RENT • REFURBISH" FEATURE GRID */}
      <section className="bg-cream-200/50 py-16 sm:py-20 border-y border-cream-300/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">Our Bookstore Ecosystem</h2>
            <p className="text-sm sm:text-base text-stone-500 max-w-xl mx-auto">
              How Tweakbooks helps the readers of Bardoli buy, exchange, and rental books efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-cream-300/40 space-y-4">
              <div className="w-12 h-12 bg-maroon-50 text-maroon-600 rounded-xl flex items-center justify-center">
                <BookOpen size={24} />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-900">Buy Books (Retail)</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Purchase brand-new, carefully curated volumes across multiple genres. Direct delivery or instant store pickup.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-cream-300/40 space-y-4">
              <div className="w-12 h-12 bg-gold-50 text-gold-600 rounded-xl flex items-center justify-center">
                <Repeat size={24} />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-900">Sell-Back Program</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Bring in your read books and sell them back for cash or store credits. Help extend the lifecycle of literature.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-cream-300/40 space-y-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <RefreshCw size={24} />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-900">Refurbished Books</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                We repair and bind pre-owned books, offering them at massive discounts (save up to 60%). High quality, eco-friendly.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-cream-300/40 space-y-4">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <Repeat size={24} className="rotate-90" />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-900">Daily Book Rentals</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Don&apos;t want to buy? Rent textbooks, biography picks, or manga starting at just ₹8/day with flexible return cycles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. REFURBISHED BOOKS SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10 sm:mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider">
              <RefreshCw size={12} className="animate-spin-slow" />
              <span>Sustainably Rebounded</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">Refurbished Books Spotlight</h2>
            <p className="text-sm sm:text-base text-stone-500 max-w-xl">
              Clean, bound pre-loved books saved by Magan Lal and offered at major discounts.
            </p>
          </div>
          <Link
            href="/shop?condition=REFURBISHED"
            className="text-sm font-bold text-maroon-500 hover:text-maroon-600 flex items-center gap-1 group"
          >
            <span>View All Refurbished</span>
            <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {refurbishedBooks.map((book: RefurbishedBook) => {
            const savingsPercent = Math.round(((book.price * 2 - book.price) / (book.price * 2)) * 100) || 50; // simulated original price
            return (
              <div
                key={book.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-cream-300/50 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Book Card Content */}
                <div className="p-6">
                  {/* Badge Row */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Refurbished
                    </span>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded uppercase">
                      Save {savingsPercent}%
                    </span>
                  </div>

                  <div className="flex gap-4">
                    {/* Cover image mockup */}
                    <div className="w-24 h-36 bg-stone-100 rounded-md overflow-hidden relative shadow shrink-0 border border-stone-200/50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={book.coverImageUrl}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Book Metadata */}
                    <div className="space-y-1">
                      <h3 className="font-serif font-bold text-lg text-stone-900 line-clamp-2 leading-tight">
                        {book.title}
                      </h3>
                      <p className="text-xs text-stone-500">by {book.author}</p>
                      <p className="text-xs font-semibold text-stone-700 bg-stone-100 w-max px-2 py-0.5 rounded mt-1">
                        {book.category}
                      </p>
                      {/* Pricing info */}
                      <div className="pt-2">
                        <span className="text-sm text-stone-400 line-through mr-2">
                          ₹{book.price * 2}
                        </span>
                        <span className="text-base font-extrabold text-maroon-500">
                          ₹{book.price}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-stone-500 mt-4 line-clamp-2 leading-relaxed">
                    {book.description}
                  </p>
                </div>

                {/* Bottom Action bar */}
                <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 flex justify-between items-center gap-3">
                  <div className="text-[10px] text-stone-500 font-medium">
                    Condition: <span className="text-emerald-700 font-bold">Excellent</span>
                  </div>
                  <Link
                    href={`/shop/${book.id}`}
                    className="text-xs bg-maroon-500 hover:bg-maroon-600 text-white font-bold px-4 py-2 rounded-lg transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. BOOK WIKI TEASER */}
      <section className="bg-stone-950 text-white py-16 sm:py-20 border-y border-stone-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-maroon-500 via-stone-950 to-stone-950 -z-10" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900 text-gold-400 text-xs font-semibold uppercase tracking-wider border border-stone-850">
            <BookMarked size={14} />
            <span>Tweakbooks Book Wiki</span>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              The Encyclopedia of Books
            </h2>
            <p className="text-sm sm:text-base text-stone-400 max-w-xl mx-auto leading-relaxed">
              Explore summaries, author histories, character profiles, and manga volumes. Research before you buy or rent.
            </p>
          </div>

          {/* Interactive Search Bar Client Component */}
          <WikiSearchTeaser />

          {/* Hot Links */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-stone-400">
            <span>Popular entries:</span>
            <Link href="/wiki/one-piece" className="text-gold-400 hover:underline">
              One Piece
            </Link>
            <span className="opacity-30">•</span>
            <Link href="/wiki/eiichiro-oda" className="text-gold-400 hover:underline">
              Eiichiro Oda
            </Link>
            <span className="opacity-30">•</span>
            <Link href="/wiki/apj-abdul-kalam" className="text-gold-400 hover:underline">
              A.P.J. Abdul Kalam
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FESTIVE DISCOUNT BANNER */}
      {discounts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-maroon-700 to-maroon-900 rounded-3xl overflow-hidden shadow-xl text-white relative">
            <div className="absolute right-0 top-0 w-1/3 h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gold-500/20 via-transparent to-transparent pointer-events-none" />
            <div className="p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row justify-between items-center gap-8">
              <div className="space-y-4 text-center lg:text-left">
                <div className="inline-flex items-center gap-1 bg-gold-500/20 text-gold-300 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider border border-gold-500/20">
                  <Calendar size={12} />
                  <span>Limited Time Campaign</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  {discounts[0].title}
                </h2>
                <p className="text-stone-300 max-w-xl text-sm sm:text-base leading-relaxed">
                  {discounts[0].description}
                </p>
                <div className="text-xs text-stone-400">
                  Valid till: {new Date(discounts[0].endDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                </div>
              </div>

              <div className="flex flex-col items-center gap-3 shrink-0">
                <div className="bg-gold-500 text-maroon-950 font-black text-3xl sm:text-4xl p-6 rounded-2xl flex flex-col items-center justify-center shadow-lg border border-gold-400/20">
                  <span>{discounts[0].percentOff}%</span>
                  <span className="text-[10px] tracking-widest uppercase font-bold text-maroon-900">Discount</span>
                </div>
                <Link
                  href="/shop"
                  className="bg-white text-maroon-700 hover:bg-stone-50 font-bold px-6 py-3 rounded-xl text-sm shadow-md transition-all duration-200"
                >
                  Shop the Sale
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 8. RENTAL SERVICE EXPLAINER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">How Book Rental Works</h2>
          <p className="text-sm sm:text-base text-stone-500 max-w-xl mx-auto">
            Read more, spend less. Rent your next favorite volume in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-cream-300 -z-10" />

          {/* Step 1 */}
          <div className="bg-cream-50 p-8 rounded-2xl text-center border border-cream-300/40 relative space-y-4 shadow-sm">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-maroon-500 text-white font-bold text-sm flex items-center justify-center shadow">
              1
            </div>
            <div className="w-16 h-16 bg-white text-maroon-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <BookOpen size={28} />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-900">Pick Your Book</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Explore rentable books in our catalog marked with a Rental badge. Choose your preferred copy.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-cream-50 p-8 rounded-2xl text-center border border-cream-300/40 relative space-y-4 shadow-sm">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-maroon-500 text-white font-bold text-sm flex items-center justify-center shadow">
              2
            </div>
            <div className="w-16 h-16 bg-white text-maroon-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <BadgePercent size={28} />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-900">Pay Daily Rental Rate</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Check out using our Razorpay payment simulation. Rental fees start as low as ₹8 to ₹25 per day.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-cream-50 p-8 rounded-2xl text-center border border-cream-300/40 relative space-y-4 shadow-sm">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-maroon-500 text-white font-bold text-sm flex items-center justify-center shadow">
              3
            </div>
            <div className="w-16 h-16 bg-white text-maroon-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <Repeat size={28} />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-900">Read & Return</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Read at your pace. Return the book to the physical store or request a shipping return. Extend if you need more time.
            </p>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="bg-cream-200/40 py-16 sm:py-20 border-y border-cream-300/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12 sm:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">Words From Our Readers</h2>
            <p className="text-sm sm:text-base text-stone-500 max-w-xl mx-auto">
              Our bookstore has been serving the Bardoli community for 30+ years. Here is what they have to say.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test: TestimonialType) => (
              <div
                key={test.id}
                className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-cream-300/40 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex text-amber-500">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-stone-600 text-xs sm:text-sm italic leading-relaxed">
                    &ldquo;{test.message}&rdquo;
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-stone-100 pt-4">
                  <div className="w-8 h-8 rounded-full bg-maroon-100 text-maroon-800 font-bold text-xs flex items-center justify-center shrink-0">
                    {test.customerName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-xs sm:text-sm">{test.customerName}</h4>
                    <p className="text-[10px] text-stone-400 uppercase tracking-wider font-semibold">Verified Patron</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. STATS BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-stone-900 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 w-full h-full opacity-5 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-gold-500 via-transparent to-transparent pointer-events-none" />

          <div>
            <p className="font-serif text-3xl sm:text-4xl font-extrabold text-gold-400">1996</p>
            <p className="text-[10px] sm:text-xs text-stone-400 uppercase tracking-wider font-semibold mt-1">Established</p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-extrabold text-gold-400">45+</p>
            <p className="text-[10px] sm:text-xs text-stone-400 uppercase tracking-wider font-semibold mt-1">Daily Customers</p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-extrabold text-gold-400">4 Genres</p>
            <p className="text-[10px] sm:text-xs text-stone-400 uppercase tracking-wider font-semibold mt-1">Curated Catalog</p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-extrabold text-gold-400">1,000+</p>
            <p className="text-[10px] sm:text-xs text-stone-400 uppercase tracking-wider font-semibold mt-1">Books Refurbished</p>
          </div>
        </div>
      </section>

      {/* 11. NEWSLETTER/WHATSAPP SIGNUP */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-cream-300/60 p-8 sm:p-12 text-center shadow-sm space-y-6 sm:space-y-8">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <Calendar size={24} />
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">Festive Discount Alerts</h2>
            <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
              Don&apos;t miss out on Magan Lal&apos;s custom festive discount offers (Diwali, New Year, Back-to-school). Sign up below with your WhatsApp number.
            </p>
          </div>

          {/* Interactive Form Component */}
          <NewsletterForm />

          <p className="text-[10px] text-stone-400">
            We promise zero spam. We only send alerts for store-wide discount campaigns and special catalog additions.
          </p>
        </div>
      </section>
    </div>
  );
}
