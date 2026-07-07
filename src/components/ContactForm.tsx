"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    setError(null);

    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 1000);
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-300/60 shadow-sm">
      {submitted ? (
        <div className="text-center py-10 space-y-4 animate-fade-in">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 size={32} />
          </div>
          <h3 className="font-serif text-2xl font-extrabold text-stone-900">Message Sent!</h3>
          <p className="text-xs sm:text-sm text-stone-500 max-w-xs mx-auto leading-relaxed">
            Thank you for reaching out to Tweakbooks. Magan Lal has received your message and will respond via email shortly.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="text-xs bg-maroon-500 hover:bg-maroon-600 text-white font-bold px-6 py-2.5 rounded-lg transition-colors mt-2 shadow"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <h3 className="font-serif text-xl font-bold text-stone-900">Send us a Message</h3>
          <p className="text-xs text-stone-500">Have questions about a specific book, rental rate, or sellback? Write to us.</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 p-3.5 rounded-xl flex items-center gap-2 text-xs">
              <AlertCircle size={16} className="text-red-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Full Name */}
          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="text-[10px] font-bold text-stone-400 uppercase">
              Your Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="e.g. Aravind Patel"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
            />
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label htmlFor="contact-email" className="text-[10px] font-bold text-stone-400 uppercase">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="e.g. aravind@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
            />
          </div>

          {/* Message */}
          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="text-[10px] font-bold text-stone-400 uppercase">
              Message Content
            </label>
            <textarea
              id="contact-message"
              rows={4}
              placeholder="Enter your message details here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-maroon-500 hover:bg-maroon-600 text-white font-bold py-3.5 rounded-xl transition-all shadow disabled:opacity-70 flex items-center justify-center gap-2 text-sm"
          >
            {loading ? (
              <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <span>Send Message</span>
                <Send size={14} />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
