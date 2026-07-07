"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Upload, AlertCircle, Sparkles } from "lucide-react";

export default function SellBookForm() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("FANFICTION");
  const [conditionNotes, setConditionNotes] = useState("");
  const [price, setPrice] = useState("");
  
  // Simulated upload state
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("tweakbooks-user");
      if (user) {
        const parsed = JSON.parse(user);
        setTimeout(() => {
          setUserId(parsed.id);
        }, 0);
      }
    }
  }, []);

  const handleSimulateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploading(true);
      setError(null);

      // Simulate network delay for upload
      setTimeout(() => {
        setUploading(false);
        // Set a random nice placeholder book cover from unsplash
        const coverUrls = [
          "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
          "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400",
        ];
        const randomUrl = coverUrls[Math.floor(Math.random() * coverUrls.length)];
        setUploadedUrl(randomUrl);
      }, 1200);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author || !conditionNotes || !price) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/sell", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userId || "user-customer",
          bookTitle: title,
          author,
          category,
          conditionNotes,
          proposedPrice: parseFloat(price),
          imageUrls: uploadedUrl ? [uploadedUrl] : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setSubmitted(true);
      setTitle("");
      setAuthor("");
      setConditionNotes("");
      setPrice("");
      setUploadedUrl(null);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "Failed to submit request.";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-300/60 shadow-sm">
      {submitted ? (
        <div className="text-center py-8 space-y-4 animate-fade-in">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 size={32} />
          </div>
          <h3 className="font-serif text-2xl font-extrabold text-stone-900">Request Submitted!</h3>
          <p className="text-xs sm:text-sm text-stone-500 max-w-sm mx-auto leading-relaxed">
            {"Magan Lal will review your book's details and condition notes. We will contact you at your registered email/phone within 24-48 hours."}
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="text-xs bg-maroon-500 hover:bg-maroon-600 text-white font-bold px-6 py-2.5 rounded-lg transition-colors mt-2"
          >
            Submit Another Book
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
            <Sparkles size={20} className="text-maroon-500" />
            <span>Book Sell-Back Form</span>
          </h3>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 p-3.5 rounded-xl flex items-center gap-2 text-xs">
              <AlertCircle size={16} className="text-red-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Book Title */}
          <div className="space-y-1.5">
            <label htmlFor="book-title" className="text-[10px] font-bold text-stone-400 uppercase">
              Book Title
            </label>
            <input
              id="book-title"
              type="text"
              placeholder="e.g. Harry Potter and the Philosopher's Stone"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
            />
          </div>

          {/* Author */}
          <div className="space-y-1.5">
            <label htmlFor="book-author" className="text-[10px] font-bold text-stone-400 uppercase">
              Author
            </label>
            <input
              id="book-author"
              type="text"
              placeholder="e.g. J.K. Rowling"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
              className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
            />
          </div>

          {/* Category & Expected Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="book-category" className="text-[10px] font-bold text-stone-400 uppercase">
                Category
              </label>
              <select
                id="book-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500 cursor-pointer"
              >
                <option value="FANFICTION">Fanfiction</option>
                <option value="MANGA">Manga</option>
                <option value="EDUCATIONAL">Educational</option>
                <option value="BIOGRAPHY">Biography</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="book-price" className="text-[10px] font-bold text-stone-400 uppercase">
                Expected Price (₹)
              </label>
              <input
                id="book-price"
                type="number"
                placeholder="e.g. 150"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                min={1}
                className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
              />
            </div>
          </div>

          {/* Condition Notes */}
          <div className="space-y-1.5">
            <label htmlFor="condition-notes" className="text-[10px] font-bold text-stone-400 uppercase">
              Condition Details & Notes
            </label>
            <textarea
              id="condition-notes"
              rows={3}
              placeholder="Describe binding, writing on pages, cover tears, etc."
              value={conditionNotes}
              onChange={(e) => setConditionNotes(e.target.value)}
              required
              className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500"
            />
          </div>

          {/* Simulated Image Upload */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-stone-400 uppercase block">
              Upload Front Cover Photo
            </label>
            <div className="border-2 border-dashed border-cream-300 rounded-xl p-4 text-center hover:bg-stone-50/50 transition-colors cursor-pointer relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleSimulateUpload}
                disabled={uploading}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {uploading ? (
                <div className="space-y-1.5 py-2">
                  <span className="h-5 w-5 border-2 border-maroon-500 border-t-transparent rounded-full animate-spin inline-block"></span>
                  <p className="text-[10px] text-stone-450 font-bold">Uploading Cover Photo...</p>
                </div>
              ) : uploadedUrl ? (
                <div className="flex items-center justify-center gap-2 text-emerald-600 py-2">
                  <CheckCircle2 size={20} />
                  <span className="text-[11px] font-bold">Cover Photo Uploaded Successfully!</span>
                </div>
              ) : (
                <div className="space-y-1.5 py-2 text-stone-450">
                  <Upload size={24} className="mx-auto text-stone-400" />
                  <p className="text-[11px] font-semibold">Click to select file or drag & drop</p>
                  <p className="text-[9px]">PNG, JPG up to 5MB (Simulated)</p>
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-maroon-500 hover:bg-maroon-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-md disabled:opacity-70 flex items-center justify-center gap-2 text-sm"
          >
            {loading ? (
              <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <span>Submit Sell Request</span>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
