"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, BookMarked, User, BookOpen, Layers, X, FileText } from "lucide-react";

interface WikiEntry {
  id: string;
  title: string;
  type: "BOOK" | "AUTHOR" | "SERIES";
  slug: string;
  synopsis: string;
  authorBio?: string | null;
  coverImageUrl?: string | null;
}

interface WikiProps {
  wikiEntries: WikiEntry[];
  initialSearch?: string;
}

export default function WikiSearchIndex({ wikiEntries, initialSearch = "" }: WikiProps) {
  const [search, setSearch] = useState(initialSearch);
  const [prevInitialSearch, setPrevInitialSearch] = useState(initialSearch);
  const [selectedType, setSelectedType] = useState<string>(""); // "", "BOOK", "AUTHOR", "SERIES"

  if (initialSearch !== prevInitialSearch) {
    setPrevInitialSearch(initialSearch);
    setSearch(initialSearch);
  }

  const filteredEntries = useMemo(() => {
    return wikiEntries.filter((entry) => {
      const matchSearch =
        entry.title.toLowerCase().includes(search.toLowerCase()) ||
        entry.synopsis.toLowerCase().includes(search.toLowerCase()) ||
        (entry.authorBio && entry.authorBio.toLowerCase().includes(search.toLowerCase()));

      const matchType = selectedType ? entry.type === selectedType : true;

      return matchSearch && matchType;
    });
  }, [wikiEntries, search, selectedType]);

  const typeDetails = {
    BOOK: { label: "Book Profile", color: "bg-blue-50 text-blue-700 border-blue-200", icon: <BookOpen size={12} /> },
    AUTHOR: { label: "Author Biography", color: "bg-amber-50 text-amber-700 border-amber-200", icon: <User size={12} /> },
    SERIES: { label: "Manga/Book Series", color: "bg-red-50 text-red-700 border-red-200", icon: <Layers size={12} /> },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* 1. Search-First Header Banner */}
      <section className="text-center space-y-6 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900 text-gold-400 text-xs font-semibold uppercase tracking-wider">
          <BookMarked size={14} />
          <span>Searchable Book Knowledge Base</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
          Tweakbooks Wikipedia
        </h1>
        <p className="text-sm sm:text-base text-stone-550 leading-relaxed">
          Look up character lists, authors, synopsis notes, or series orders before buying or renting. Explore our community encyclopedia.
        </p>

        {/* Large search input */}
        <div className="relative w-full max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="Type anything (e.g. 'One Piece', 'Oda', 'Kalam')..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white text-stone-850 pl-14 pr-10 py-4 rounded-full border border-cream-300 shadow-md focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500 text-base"
          />
          <Search size={20} className="absolute left-5 top-4.5 text-stone-400" />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-4.5 text-stone-400 hover:text-stone-600"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </section>

      {/* 2. Type Selector Tabs */}
      <section className="flex flex-wrap justify-center gap-2 border-b border-cream-300 pb-6">
        <button
          onClick={() => setSelectedType("")}
          className={`text-xs sm:text-sm px-4 py-2 rounded-full font-bold border transition-colors ${
            !selectedType
              ? "bg-maroon-500 border-maroon-500 text-white shadow-sm"
              : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
          }`}
        >
          All Articles
        </button>
        {["BOOK", "AUTHOR", "SERIES"].map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`text-xs sm:text-sm px-4 py-2 rounded-full font-bold border transition-all flex items-center gap-1.5 ${
              selectedType === type
                ? "bg-maroon-500 border-maroon-500 text-white shadow-sm"
                : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
            }`}
          >
            {type === "BOOK" && <BookOpen size={14} />}
            {type === "AUTHOR" && <User size={14} />}
            {type === "SERIES" && <Layers size={14} />}
            <span className="capitalize">{type.toLowerCase()}s</span>
          </button>
        ))}
      </section>

      {/* 3. Grid of Wiki Articles */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEntries.length === 0 ? (
          <div className="md:col-span-2 text-center py-16 bg-white rounded-2xl border border-cream-300/60 p-8 space-y-3">
            <HelpCircle size={32} className="mx-auto text-stone-300" />
            <h3 className="font-serif text-lg font-bold text-stone-800">No wiki entries found</h3>
            <p className="text-xs text-stone-500 max-w-xs mx-auto leading-relaxed">
              We couldn&apos;t find a wiki entry for &apos;{search}&apos;. You can search for Manga series, Author bios, or specific book summaries.
            </p>
          </div>
        ) : (
          filteredEntries.map((entry) => {
            const config = typeDetails[entry.type];
            return (
              <Link
                key={entry.id}
                href={`/wiki/${entry.slug}`}
                className="group bg-white rounded-2xl p-6 border border-cream-300/40 shadow-sm hover:shadow-md hover:border-cream-300 transition-all duration-200 flex gap-5"
              >
                {/* Visual Cover Thumbnail if exists */}
                <div className="w-20 h-28 bg-stone-50 rounded-lg overflow-hidden shrink-0 border border-stone-100 flex items-center justify-center relative shadow-sm">
                  {entry.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={entry.coverImageUrl}
                      alt={entry.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FileText className="text-stone-300" size={24} />
                  )}
                </div>

                {/* Text Summary */}
                <div className="space-y-2 flex-grow">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-maroon-500 transition-colors leading-tight">
                      {entry.title}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 text-[9px] font-extrabold px-2 py-0.5 rounded border uppercase tracking-wider ${config.color}`}
                  >
                    {config.icon}
                    <span>{config.label}</span>
                  </span>

                  <p className="text-xs text-stone-500 leading-relaxed line-clamp-3 pt-1">
                    {entry.synopsis}
                  </p>
                </div>
              </Link>
            );
          })
        )}
      </section>
    </div>
  );
}

// Simple placeholder icon
function HelpCircle({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
