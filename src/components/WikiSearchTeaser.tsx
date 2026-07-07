"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function WikiSearchTeaser() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/wiki?search=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/wiki");
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto w-full">
      <input
        type="text"
        placeholder="Try searching 'One Piece', 'Eiichiro Oda', or 'Abdul Kalam'..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full pl-6 pr-16 py-4 rounded-full border border-cream-300 bg-white text-stone-800 placeholder-stone-400 text-base shadow-lg focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500 transition-all duration-300"
      />
      <button
        type="submit"
        className="absolute right-2 top-2 bg-maroon-500 hover:bg-maroon-600 text-white p-2.5 rounded-full transition-colors duration-200"
        aria-label="Search Book Wiki"
      >
        <Search size={20} />
      </button>
    </form>
  );
}
