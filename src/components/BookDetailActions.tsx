"use client";

import React, { useState } from "react";
import { useCartStore } from "@/lib/store";
import { ShoppingBag, Calendar, Check, Info } from "lucide-react";

interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  rentalPricePerDay: number;
  isRentable: boolean;
  coverImageUrl: string;
  condition: "NEW" | "REFURBISHED";
  category: string;
  stock: number;
}

export default function BookDetailActions({ book }: { book: Book }) {
  const { addItem } = useCartStore();
  const [rentalDays, setRentalDays] = useState(7);
  const [addedBuy, setAddedBuy] = useState(false);
  const [addedRent, setAddedRent] = useState(false);

  const handleBuy = () => {
    addItem(book, "BUY");
    setAddedBuy(true);
    setTimeout(() => setAddedBuy(false), 2000);
  };

  const handleRent = () => {
    addItem(book, "RENT", rentalDays);
    setAddedRent(true);
    setTimeout(() => setAddedRent(false), 2000);
  };

  const totalRentalCost = book.rentalPricePerDay * rentalDays;

  return (
    <div className="space-y-6 pt-4 border-t border-stone-200">
      {/* Options columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* OPTION 1: BUY */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200/70 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Purchase Copy</span>
              <span className="text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded font-bold">Ownership</span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-black text-stone-900 font-mono">₹{book.price}</span>
              {book.condition === "REFURBISHED" && (
                <span className="text-xs font-semibold text-emerald-600">Save 50%+ vs New</span>
              )}
            </div>
            <p className="text-[11px] text-stone-500 mt-2">
              Keep this copy forever in your library. Eligible for sell-back in the future.
            </p>
          </div>

          <button
            onClick={handleBuy}
            className={`w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all text-sm shadow-sm ${
              addedBuy
                ? "bg-stone-900 text-white"
                : "bg-white hover:bg-stone-50 text-stone-850 border border-stone-200"
            }`}
          >
            {addedBuy ? (
              <>
                <Check size={16} className="text-emerald-400" />
                <span>Added to Cart!</span>
              </>
            ) : (
              <>
                <ShoppingBag size={16} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>

        {/* OPTION 2: RENT (If Rentable) */}
        {book.isRentable ? (
          <div className="bg-maroon-50/20 p-5 rounded-2xl border border-maroon-100 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-maroon-700 uppercase tracking-wider">Rent Book</span>
                <span className="text-[10px] bg-maroon-100 text-maroon-700 px-2 py-0.5 rounded font-bold">Flexible</span>
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-2xl font-black text-maroon-600 font-mono">₹{book.rentalPricePerDay}</span>
                <span className="text-xs text-stone-500">/day</span>
              </div>

              {/* Rental Duration Select */}
              <div className="mt-4 space-y-2">
                <label className="text-[10px] font-bold text-stone-400 uppercase block">Rental Duration:</label>
                <div className="grid grid-cols-3 gap-2">
                  {[7, 14, 30].map((days) => (
                    <button
                      key={days}
                      type="button"
                      onClick={() => setRentalDays(days)}
                      className={`text-xs py-1.5 rounded-lg font-bold border transition-all ${
                        rentalDays === days
                          ? "bg-maroon-500 border-maroon-500 text-white shadow-sm"
                          : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                      }`}
                    >
                      {days} Days
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex justify-between items-center text-xs border-t border-stone-200/50 pt-2 font-medium">
                <span className="text-stone-500">Est. Rental Total ({rentalDays} days):</span>
                <span className="text-maroon-600 font-bold font-mono text-sm">₹{totalRentalCost}</span>
              </div>
            </div>

            <button
              onClick={handleRent}
              className={`w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all text-sm shadow-md hover:shadow-lg ${
                addedRent
                  ? "bg-stone-900 text-white"
                  : "bg-maroon-500 hover:bg-maroon-600 text-white"
              }`}
            >
              {addedRent ? (
                <>
                  <Check size={16} className="text-emerald-400" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <Calendar size={16} />
                  <span>Rent Now</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200/40 flex flex-col justify-center items-center text-center">
            <Info size={24} className="text-stone-400 mb-2" />
            <h4 className="text-sm font-bold text-stone-700">Not Available for Rent</h4>
            <p className="text-[11px] text-stone-450 mt-1 max-w-[200px]">
              This book is currently only available for purchase. Contact Magan Lal for custom rentals.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
