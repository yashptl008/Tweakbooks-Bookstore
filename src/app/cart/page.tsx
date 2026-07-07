"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import {
  ShoppingBag,
  Trash2,
  Calendar,
  ArrowRight,
  Minus,
  Plus,
  ArrowLeft,
} from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, updateRentalDays, removeItem, clearCart, getTotals } = useCartStore();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by waiting for client-side mounting
  useEffect(() => {
    let isMounted = true;
    setTimeout(() => {
      if (isMounted) setMounted(true);
    }, 0);
    return () => {
      isMounted = false;
    };
  }, []);

  if (!mounted) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <span className="h-8 w-8 border-4 border-maroon-500 border-t-transparent rounded-full animate-spin inline-block"></span>
        <p className="text-xs text-stone-400 mt-2">Loading your shopping cart...</p>
      </div>
    );
  }

  const totals = getTotals();

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-cream-200 text-stone-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <ShoppingBag size={28} />
        </div>
        <h2 className="font-serif text-2xl font-bold text-stone-850">Your Cart is Empty</h2>
        <p className="text-xs text-stone-500 max-w-xs mx-auto leading-relaxed">
          Looks like you haven&apos;t added any books to your cart yet. Visit our catalog to start reading.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1 bg-maroon-500 hover:bg-maroon-600 text-white font-bold text-xs px-6 py-3 rounded-xl shadow transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Browse the Catalog</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Items List Column */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-stone-200/50">
            <span className="text-xs font-bold text-stone-400 uppercase">Book Details</span>
            <button onClick={clearCart} className="text-xs text-stone-400 hover:text-red-500 underline font-medium">
              Clear All Items
            </button>
          </div>

          <div className="space-y-4">
            {items.map((item) => {
              const isRent = item.type === "RENT";
              const itemSubtotal = isRent
                ? item.book.rentalPricePerDay * (item.rentalDays || 7) * item.quantity
                : item.book.price * item.quantity;

              return (
                <div
                  key={`${item.book.id}-${item.type}`}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-cream-300/40 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center"
                >
                  {/* Book cover & meta */}
                  <div className="flex gap-4 items-center">
                    <div className="w-16 h-24 bg-stone-50 rounded overflow-hidden shrink-0 border border-stone-100 flex items-center justify-center shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.book.coverImageUrl} alt={item.book.title} className="h-full object-cover" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">{item.book.category}</span>
                      <h3 className="font-serif font-bold text-sm sm:text-base text-stone-900 leading-tight">
                        <Link href={`/shop/${item.book.id}`} className="hover:text-maroon-500 transition-colors">
                          {item.book.title}
                        </Link>
                      </h3>
                      <p className="text-[11px] text-stone-500">by {item.book.author}</p>
                      
                      {/* Condition badge & purchase model indicator */}
                      <div className="flex gap-1.5 pt-1 items-center">
                        <span className="text-[8px] font-extrabold bg-stone-100 text-stone-700 px-1.5 py-0.5 rounded uppercase tracking-wider">
                          {item.book.condition}
                        </span>
                        <span
                          className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider shadow-sm ${
                            isRent ? "bg-blue-100 text-blue-800" : "bg-maroon-100 text-maroon-800"
                          }`}
                        >
                          {item.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity & Rental Days Selector */}
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6 w-full sm:w-auto justify-between sm:justify-end">
                    {/* If RENT, show rental days selector */}
                    {isRent && (
                      <div className="space-y-1">
                        <label className="text-[8px] font-bold text-stone-400 uppercase block">Duration:</label>
                        <select
                          value={item.rentalDays || 7}
                          onChange={(e) => updateRentalDays(item.book.id, parseInt(e.target.value))}
                          className="bg-stone-50 text-xs px-2.5 py-1.5 rounded-lg border border-stone-200 focus:outline-none"
                        >
                          <option value="7">7 Days</option>
                          <option value="14">14 Days</option>
                          <option value="30">30 Days</option>
                        </select>
                      </div>
                    )}

                    {/* Quantity Controls */}
                    <div className="space-y-1">
                      <label className="text-[8px] font-bold text-stone-400 uppercase block">Quantity:</label>
                      <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                        <button
                          onClick={() => updateQuantity(item.book.id, item.type, item.quantity - 1)}
                          className="p-1 px-2 hover:bg-stone-150 rounded-l-lg text-stone-500 transition-colors"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-xs font-bold text-stone-800 px-2 font-mono">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.book.id, item.type, item.quantity + 1)}
                          className="p-1 px-2 hover:bg-stone-150 rounded-r-lg text-stone-500 transition-colors"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                    </div>

                    {/* Pricing */}
                    <div className="text-right min-w-[70px]">
                      <span className="text-[8px] font-bold text-stone-400 uppercase block">Subtotal</span>
                      <span className="text-sm font-extrabold text-stone-900 font-mono">₹{itemSubtotal}</span>
                    </div>

                    {/* Delete Item Button */}
                    <button
                      onClick={() => removeItem(item.book.id, item.type)}
                      className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pricing Summary Column */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-cream-300/60 shadow-sm space-y-6 sticky top-24">
          <h2 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-100 pb-3">
            Summary
          </h2>

          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-500">Buy Items Subtotal:</span>
              <span className="font-bold font-mono">₹{totals.buyTotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Rental Items Subtotal:</span>
              <span className="font-bold font-mono">₹{totals.rentTotal}</span>
            </div>
            <div className="flex justify-between text-[11px] text-stone-450 border-t border-stone-100 pt-3">
              <span>Estimated Delivery/Pickup:</span>
              <span className="text-emerald-600 font-bold">FREE</span>
            </div>
            <div className="border-t border-stone-150 pt-4 flex justify-between font-bold text-sm text-stone-900">
              <span>Overall Total:</span>
              <span className="text-maroon-600 font-mono text-base">₹{totals.total}</span>
            </div>
          </div>

          <Link
            href="/checkout"
            className="w-full bg-maroon-500 hover:bg-maroon-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm group"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {/* Refund policy warning */}
          <div className="bg-stone-50 p-4 rounded-xl text-[10px] text-stone-450 border border-stone-100 flex gap-2">
            <Calendar size={18} className="text-stone-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Rental totals include security deposits. Deposits are refunded fully within 24 hours of returning books to our Station Road branch.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
