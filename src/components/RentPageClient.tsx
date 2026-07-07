"use client";

import React, { useState, useMemo } from "react";
import { useCartStore } from "@/lib/store";
import Link from "next/link";
import {
  Calendar,
  Calculator,
  ShieldCheck,
  RotateCcw,
  BadgeAlert,
  ShoppingBag,
  Check,
} from "lucide-react";

interface Book {
  id: string;
  title: string;
  author: string;
  rentalPricePerDay: number;
  price: number;
  coverImageUrl: string;
  condition: "NEW" | "REFURBISHED";
  category: string;
  stock: number;
}

export default function RentPageClient({ books }: { books: Book[] }) {
  const { addItem } = useCartStore();

  // Calculator states
  const [selectedBookId, setSelectedBookId] = useState(books[0]?.id || "");
  const [rentalDays, setRentalDays] = useState(14);
  const [addedItems, setAddedItems] = useState<{ [key: string]: boolean }>({});

  const selectedBook = useMemo(() => {
    return books.find((b) => b.id === selectedBookId) || null;
  }, [books, selectedBookId]);

  const calculation = useMemo(() => {
    if (!selectedBook) return { subtotal: 0, deposit: 0, total: 0 };
    const subtotal = selectedBook.rentalPricePerDay * rentalDays;
    // Security deposit is generally 50% of the book price, refunded upon return
    const deposit = Math.round(selectedBook.price * 0.5);
    return {
      subtotal,
      deposit,
      total: subtotal + deposit,
    };
  }, [selectedBook, rentalDays]);

  const handleAddToCart = (book: Book) => {
    addItem(
      {
        id: book.id,
        title: book.title,
        author: book.author,
        price: book.price,
        rentalPricePerDay: book.rentalPricePerDay,
        coverImageUrl: book.coverImageUrl,
        condition: book.condition,
        category: book.category,
        stock: book.stock,
      },
      "RENT",
      rentalDays
    );

    const key = book.id;
    setAddedItems((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [key]: false }));
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* 1. Explainer Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-50 text-maroon-700 text-xs font-semibold uppercase tracking-wider">
          <Calendar size={14} />
          <span>Affordable Reading model</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
          Flexible Daily Book Rentals
        </h1>
        <p className="text-sm sm:text-base text-stone-550 leading-relaxed">
          Why buy when you can rent? Tweakbooks provides flexible rental packages on educational guides, manga series, and biographies starting at just ₹8/day.
        </p>
      </section>

      {/* 2. Interactive Calculator Section */}
      {books.length > 0 && (
        <section className="bg-white rounded-3xl border border-cream-300/60 p-6 sm:p-10 shadow-sm space-y-8">
          <h2 className="font-serif text-2xl font-bold text-stone-900 flex items-center gap-2 border-b border-stone-100 pb-4">
            <Calculator className="text-maroon-500" size={24} />
            <span>Rental Price Estimator</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* Select Book */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-stone-400 uppercase">Select Book to Rent:</label>
                <select
                  value={selectedBookId}
                  onChange={(e) => setSelectedBookId(e.target.value)}
                  className="w-full bg-stone-50/60 text-stone-850 text-sm px-4 py-3.5 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500 cursor-pointer"
                >
                  {books.map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.title} (₹{book.rentalPricePerDay}/day)
                    </option>
                  ))}
                </select>
              </div>

              {/* Slider for days */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-stone-400 uppercase">
                  <span>Rental Period</span>
                  <span className="text-maroon-600 font-bold font-mono text-sm">{rentalDays} Days</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={90}
                  value={rentalDays}
                  onChange={(e) => setRentalDays(Number(e.target.value))}
                  className="w-full accent-maroon-500"
                />
                <div className="flex justify-between text-[10px] text-stone-400 font-mono">
                  <span>Min: 3 Days</span>
                  <span>Max: 90 Days</span>
                </div>
              </div>

              {/* Quick duration presets */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[7, 14, 30].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setRentalDays(preset)}
                    className={`text-xs py-2 rounded-lg font-bold border transition-all ${
                      rentalDays === preset
                        ? "bg-maroon-500 border-maroon-500 text-white shadow-sm"
                        : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                    }`}
                  >
                    {preset} Days Package
                  </button>
                ))}
              </div>
            </div>

            {/* Calculations display */}
            <div className="lg:col-span-5 bg-cream-50 p-6 rounded-2xl border border-cream-300/40 space-y-4">
              <h3 className="font-serif font-bold text-stone-900 text-lg border-b border-cream-300 pb-2">
                Cost Breakdown
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-stone-500">
                    Rental Rate (₹{selectedBook?.rentalPricePerDay}/day × {rentalDays} days):
                  </span>
                  <span className="font-bold font-mono">₹{calculation.subtotal}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-500 flex items-center gap-1">
                    Refundable Security Deposit:
                    <span
                      title="50% of the book retail price. Fully refunded when returned in acceptable condition."
                      className="cursor-help text-stone-400 hover:text-stone-600 bg-stone-100 px-1 rounded-full text-[9px]"
                    >
                      ?
                    </span>
                  </span>
                  <span className="font-bold font-mono">₹{calculation.deposit}</span>
                </div>
                <div className="border-t border-cream-300/60 pt-3 flex justify-between font-bold text-sm text-stone-900">
                  <span>Payable Now:</span>
                  <span className="text-maroon-600 font-mono text-base">₹{calculation.total}</span>
                </div>
              </div>

              {selectedBook && (
                <button
                  onClick={() => handleAddToCart(selectedBook)}
                  className={`w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all text-sm shadow-sm mt-4 ${
                    addedItems[selectedBook.id]
                      ? "bg-stone-900 text-white"
                      : "bg-maroon-500 hover:bg-maroon-600 text-white"
                  }`}
                >
                  {addedItems[selectedBook.id] ? (
                    <>
                      <Check size={16} className="text-emerald-400" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} />
                      <span>Rent This Book</span>
                    </>
                  )}
                </button>
              )}
              <div className="text-[10px] text-center text-stone-400 mt-2">
                Deposit of ₹{calculation.deposit} will be refunded within 24 hours of return.
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Rental Terms Accordion */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-cream-300/50 shadow-sm text-center space-y-3">
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mx-auto">
            <ShieldCheck size={22} />
          </div>
          <h3 className="font-serif font-bold text-stone-900 text-base">Acceptable Condition</h3>
          <p className="text-xs text-stone-550 leading-relaxed">
            Books must be returned without major new writing, water stains, or torn pages. Standard read wear is completely acceptable.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-cream-300/50 shadow-sm text-center space-y-3">
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mx-auto">
            <BadgeAlert size={22} />
          </div>
          <h3 className="font-serif font-bold text-stone-900 text-base">Late Returns</h3>
          <p className="text-xs text-stone-550 leading-relaxed">
            A grace period of 2 days is provided. Thereafter, a standard late fee equal to 1.5× the daily rental rate is charged.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-cream-300/50 shadow-sm text-center space-y-3">
          <div className="w-10 h-10 bg-maroon-50 text-maroon-600 rounded-xl flex items-center justify-center mx-auto">
            <RotateCcw size={22} />
          </div>
          <h3 className="font-serif font-bold text-stone-900 text-base">Easy Extensions</h3>
          <p className="text-xs text-stone-550 leading-relaxed">
            Need more time? You can easily extend your rental duration from the active orders page or by texting us on WhatsApp.
          </p>
        </div>
      </section>

      {/* 4. Filterable list of rentable books */}
      <section className="space-y-6">
        <div className="flex justify-between items-end border-b border-cream-300 pb-4">
          <h2 className="font-serif text-2xl font-bold text-stone-900">Rentable Catalog</h2>
          <Link href="/shop?availability=RENT" className="text-xs font-bold text-maroon-500 hover:underline">
            View in Catalog
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {books.map((book) => {
            const isAdded = addedItems[book.id];
            return (
              <div
                key={book.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-cream-300/50 flex flex-col justify-between"
              >
                <div className="p-4">
                  <div className="aspect-w-3 aspect-h-4 h-44 w-full bg-stone-50 rounded-lg overflow-hidden border border-stone-100 flex items-center justify-center relative mb-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={book.coverImageUrl}
                      alt={book.title}
                      className="h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 text-[8px] bg-blue-600 text-white font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                      ₹{book.rentalPricePerDay}/Day
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-stone-400 uppercase block">{book.category}</span>
                    <h3 className="font-serif font-bold text-sm text-stone-900 line-clamp-1">
                      {book.title}
                    </h3>
                    <p className="text-[10px] text-stone-500">by {book.author}</p>
                  </div>
                </div>

                <div className="p-4 bg-stone-50 border-t border-stone-100 flex gap-2">
                  <button
                    onClick={() => setSelectedBookId(book.id)}
                    className="flex-1 text-[10px] border border-stone-200 text-stone-600 py-2 rounded-lg font-bold hover:bg-white transition-colors"
                  >
                    Estimate
                  </button>
                  <button
                    onClick={() => handleAddToCart(book)}
                    className={`flex-1 text-[10px] py-2 rounded-lg font-bold text-white transition-colors ${
                      isAdded ? "bg-stone-900 text-white" : "bg-maroon-500 hover:bg-maroon-600"
                    }`}
                  >
                    {isAdded ? "Added!" : "Rent Now"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
