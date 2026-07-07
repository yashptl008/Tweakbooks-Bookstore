"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import {
  CreditCard,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

export default function CheckoutPage() {
  const { items, getTotals, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);

  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("PICKUP"); // "PICKUP" or "DELIVERY"

  // Simulator controls
  const [simulatingRazorpay, setSimulatingRazorpay] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setTimeout(() => {
      if (!isMounted) return;
      setMounted(true);
      // Load pre-filled info if available
      const savedUser = localStorage.getItem("tweakbooks-user");
      if (savedUser) {
        const userObj = JSON.parse(savedUser);
        setName(userObj.name || "");
        setEmail(userObj.email || "");
        setPhone(userObj.phone || "");
      }
    }, 0);
    return () => {
      isMounted = false;
    };
  }, []);

  if (!mounted) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <span className="h-8 w-8 border-4 border-maroon-500 border-t-transparent rounded-full animate-spin inline-block"></span>
        <p className="text-xs text-stone-400 mt-2">Loading checkout details...</p>
      </div>
    );
  }

  const totals = getTotals();

  if (items.length === 0 && !paymentSuccess) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-stone-850">No Items to Checkout</h2>
        <Link href="/shop" className="text-xs bg-maroon-500 hover:bg-maroon-600 text-white font-bold px-6 py-2.5 rounded-lg">
          Browse Books
        </Link>
      </div>
    );
  }

  // Trigger Razorpay Simulation Modal
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || (deliveryMethod === "DELIVERY" && !address)) {
      setError("Please complete all shipping and contact details.");
      return;
    }
    setError(null);
    setSimulatingRazorpay(true);
  };

  // Process Simulated Payment Success
  const handleSimulatePaymentSuccess = async () => {
    setLoading(true);
    setSimulatingRazorpay(false);

    const orderType =
      items.some((i) => i.type === "BUY") && items.some((i) => i.type === "RENT")
        ? "MIXED"
        : items.some((i) => i.type === "RENT")
        ? "RENT"
        : "BUY";

    const orderItems = items.map((i) => ({
      bookId: i.book.id,
      quantity: i.quantity,
      type: i.type,
      rentalDays: i.type === "RENT" ? i.rentalDays || 7 : undefined,
      price: i.type === "BUY" ? i.book.price : i.book.rentalPricePerDay,
    }));

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "user-customer",
          items: orderItems,
          totalAmount: totals.total,
          orderType,
          paymentId: `pay_razorpay_${Math.random().toString(36).substring(5)}`,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Payment verification failed");
      }

      setOrderId(data.orderId);
      setPaymentSuccess(true);
      clearCart();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to process payment.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-5 animate-fade-in">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 size={32} />
        </div>
        <h2 className="font-serif text-3xl font-extrabold text-stone-900">Payment Successful!</h2>
        <div className="bg-white border border-cream-300 p-5 rounded-2xl text-left space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-stone-400">Order Reference:</span>
            <span className="font-bold font-mono text-stone-700">{orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-400">Total Paid:</span>
            <span className="font-bold text-maroon-600 font-mono">₹{totals.total}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-400">Fulfillment:</span>
            <span className="font-bold text-stone-700">
              {deliveryMethod === "PICKUP"
                ? "Self-Pickup (Bardoli Station Road)"
                : "Home Delivery (Bardoli local area)"}
            </span>
          </div>
        </div>
        <p className="text-xs text-stone-500 leading-relaxed max-w-xs mx-auto">
          Your order has been recorded. An SMS invoice has been queued for your number: <strong>{phone}</strong>.
        </p>
        <Link
          href="/shop"
          className="inline-block bg-maroon-500 hover:bg-maroon-600 text-white font-bold text-xs px-6 py-3 rounded-xl shadow transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/cart" className="p-2 text-stone-500 hover:text-stone-700 bg-white border border-stone-200 rounded-xl transition-colors">
          <ArrowLeft size={16} />
        </Link>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">Secure Checkout</h1>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex items-center gap-2 text-xs">
          <AlertCircle size={18} className="text-red-500 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Shipping & Contact details Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-cream-300/60 shadow-sm space-y-6">
          <h2 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-100 pb-2">
            Fulfillment & Contact
          </h2>

          <div className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-stone-400 uppercase">Recipient Name</label>
              <input
                type="text"
                placeholder="e.g. Rajesh Patel"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
              />
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-400 uppercase">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. rajesh@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-400 uppercase">WhatsApp Phone</label>
                <input
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  pattern="[0-9]{10}"
                  className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
                />
              </div>
            </div>

            {/* Delivery Method Toggle */}
            <div className="space-y-2 pt-2">
              <label className="text-[10px] font-bold text-stone-400 uppercase block">Fulfillment Method</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("PICKUP")}
                  className={`p-4 rounded-xl border text-left flex flex-col justify-between h-24 transition-all ${
                    deliveryMethod === "PICKUP"
                      ? "bg-maroon-50/20 border-maroon-350 text-maroon-850"
                      : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                  }`}
                >
                  <Clock size={18} className="text-maroon-500" />
                  <div>
                    <h4 className="font-bold text-xs">Local Store Pickup</h4>
                    <p className="text-[10px] text-stone-400">Ready in 2 hours (Station Rd)</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod("DELIVERY")}
                  className={`p-4 rounded-xl border text-left flex flex-col justify-between h-24 transition-all ${
                    deliveryMethod === "DELIVERY"
                      ? "bg-maroon-50/20 border-maroon-350 text-maroon-850"
                      : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                  }`}
                >
                  <MapPin size={18} className="text-maroon-500" />
                  <div>
                    <h4 className="font-bold text-xs">Home Delivery</h4>
                    <p className="text-[10px] text-stone-400">Same-day delivery inside Bardoli</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Address (Conditional on Delivery) */}
            {deliveryMethod === "DELIVERY" && (
              <div className="space-y-1.5 pt-2 animate-fade-in">
                <label className="text-[10px] font-bold text-stone-400 uppercase">Bardoli Delivery Address</label>
                <textarea
                  rows={3}
                  placeholder="Street details, Landmark, Society name, Bardoli, Gujarat"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required={deliveryMethod === "DELIVERY"}
                  className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* Cart items summary & pay CTA */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-cream-300/60 shadow-sm space-y-6 sticky top-24">
          <h2 className="font-serif text-lg font-bold text-stone-900 border-b border-stone-100 pb-2">
            Items Summary ({items.length})
          </h2>

          {/* List items briefly */}
          <div className="divide-y divide-stone-100/50 max-h-48 overflow-y-auto">
            {items.map((i) => (
              <div key={`${i.book.id}-${i.type}`} className="py-2.5 flex justify-between text-xs items-center">
                <div className="max-w-[70%]">
                  <span className="font-bold text-stone-800 line-clamp-1">{i.book.title}</span>
                  <span className="text-[9px] text-stone-450 uppercase block font-semibold">
                    {i.type} {i.type === "RENT" ? `(${i.rentalDays}d)` : ""} × {i.quantity}
                  </span>
                </div>
                <span className="font-bold text-stone-800 font-mono">
                  ₹{i.type === "RENT" ? i.book.rentalPricePerDay * (i.rentalDays || 7) * i.quantity : i.book.price * i.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-stone-150 pt-4 space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-500 font-semibold">Overall Total Payable:</span>
              <span className="text-base font-extrabold text-maroon-600 font-mono">₹{totals.total}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-maroon-500 hover:bg-maroon-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm"
          >
            <CreditCard size={16} />
            <span>Pay with Razorpay (Simulated)</span>
          </button>
        </div>
      </form>

      {/* RAZORPAY SIMULATED MODAL DIALOG */}
      {simulatingRazorpay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-stone-950/60 backdrop-blur-sm" />
          <div className="relative bg-white w-full max-w-sm rounded-3xl shadow-2xl p-6 space-y-6 border border-cream-300 animate-scale-in">
            {/* Razorpay banner header */}
            <div className="bg-blue-600 text-white px-5 py-3 -mx-6 -mt-6 rounded-t-3xl flex justify-between items-center">
              <span className="text-sm font-bold tracking-wider uppercase font-sans">Razorpay Checkout</span>
              <span className="text-[10px] bg-blue-700/80 px-2 py-0.5 rounded font-bold uppercase">Test Mode</span>
            </div>

            {/* Merchant Details */}
            <div className="text-center space-y-1">
              <h3 className="font-serif text-lg font-bold text-stone-900">Tweakbooks Bookstore</h3>
              <p className="text-[10px] text-stone-450">Bardoli, Gujarat | Est. 1996</p>
              <div className="text-2xl font-black text-blue-600 font-mono mt-2">₹{totals.total}</div>
            </div>

            {/* Billing details review */}
            <div className="bg-stone-50 p-4 rounded-xl space-y-1.5 text-[11px] text-stone-600 border border-stone-150">
              <p><strong>Customer:</strong> {name}</p>
              <p><strong>Phone:</strong> {phone}</p>
              <p><strong>Fulfillment:</strong> {deliveryMethod}</p>
            </div>

            {/* Payment simulation options */}
            <div className="space-y-3">
              <button
                onClick={handleSimulatePaymentSuccess}
                disabled={loading}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 size={16} />
                <span>Simulate Success Payment</span>
              </button>
              <button
                onClick={() => setSimulatingRazorpay(false)}
                className="w-full text-center text-xs py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl transition-colors font-semibold"
              >
                Cancel / Decline Transaction
              </button>
            </div>

            <div className="text-[9px] text-center text-stone-400">
              This is a client-side transaction simulation for Tweakbooks web review.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
