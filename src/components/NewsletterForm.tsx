"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, MessageSquare } from "lucide-react";

export default function NewsletterForm() {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;

    setLoading(true);
    // Simulate API registration
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setPhone("");
    }, 1000);
  };

  return (
    <div className="max-w-xl mx-auto w-full">
      {submitted ? (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl flex items-center gap-3 justify-center animate-fade-in shadow-sm">
          <CheckCircle2 className="text-emerald-500 shrink-0" size={24} />
          <div className="text-left">
            <h4 className="font-serif font-bold text-base">You&apos;re Subscribed!</h4>
            <p className="text-xs text-emerald-700">We will send festive discount alerts straight to your WhatsApp.</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full">
          <div className="relative flex-grow">
            <input
              type="tel"
              placeholder="Enter your WhatsApp number (e.g. 9876543210)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              pattern="[0-9]{10}"
              title="Please enter a valid 10-digit phone number"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-cream-300 bg-white text-stone-850 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500 text-sm shadow-inner transition-all duration-200"
            />
            <MessageSquare className="absolute left-4 top-4 text-stone-400" size={16} />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-maroon-500 hover:bg-maroon-600 text-white font-medium px-6 py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-sm shadow-md hover:shadow-lg disabled:opacity-75 shrink-0"
          >
            {loading ? (
              <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <span>Get Alerts</span>
                <Send size={14} />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
