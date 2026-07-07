"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import {
  SlidersHorizontal,
  Search,
  ShoppingBag,
  Calendar,
  X,
  Check,
} from "lucide-react";

interface Book {
  id: string;
  title: string;
  author: string;
  category: "FANFICTION" | "MANGA" | "EDUCATIONAL" | "BIOGRAPHY";
  animeSeries?: string | null;
  condition: "NEW" | "REFURBISHED";
  price: number;
  rentalPricePerDay: number;
  isRentable: boolean;
  isAvailable: boolean;
  coverImageUrl: string;
  description: string;
  stock: number;
}

interface ShopCatalogProps {
  books: Book[];
  initialSearch?: string;
  initialCategory?: string;
  initialCondition?: string;
}

export default function ShopCatalog({
  books,
  initialSearch = "",
  initialCategory = "",
  initialCondition = "",
}: ShopCatalogProps) {
  const { addItem } = useCartStore();

  // Max price limit based on books
  const maxAvailablePrice = useMemo(() => {
    if (books.length === 0) return 1000;
    return Math.max(...books.map((b) => b.price));
  }, [books]);

  // Search and filter states
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedCondition, setSelectedCondition] = useState(initialCondition);
  const [availability, setAvailability] = useState(""); // "", "BUY", "RENT"
  const [maxPrice, setMaxPrice] = useState(maxAvailablePrice);
  const [selectedAnimeSeries, setSelectedAnimeSeries] = useState("");
  const [sortBy, setSortBy] = useState("popular"); // "popular", "price-asc", "price-desc", "title-asc"
  
  // Mobile drawer state
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Success indicator states per book
  const [addedItems, setAddedItems] = useState<{ [key: string]: boolean }>({});

  // Unique anime series list for filter
  const animeSeriesList = useMemo(() => {
    const series = books
      .map((b) => b.animeSeries)
      .filter((s): s is string => !!s);
    return Array.from(new Set(series));
  }, [books]);

  // Real-time filtered books
  const filteredBooks = useMemo(() => {
    return books
      .filter((book) => {
        // Search term check
        const matchSearch =
          book.title.toLowerCase().includes(search.toLowerCase()) ||
          book.author.toLowerCase().includes(search.toLowerCase()) ||
          (book.animeSeries && book.animeSeries.toLowerCase().includes(search.toLowerCase()));

        // Category filter
        const matchCategory = selectedCategory ? book.category === selectedCategory : true;

        // Condition filter
        const matchCondition = selectedCondition ? book.condition === selectedCondition : true;

        // Availability filter
        const matchAvailability =
          availability === "RENT"
            ? book.isRentable
            : availability === "BUY"
            ? true // all can be bought
            : true;

        // Price filter
        const matchPrice = book.price <= maxPrice;

        // Anime series filter
        const matchAnime = selectedAnimeSeries ? book.animeSeries === selectedAnimeSeries : true;

        return matchSearch && matchCategory && matchCondition && matchAvailability && matchPrice && matchAnime;
      })
      .sort((a, b) => {
        // Sorting logic
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "title-asc") return a.title.localeCompare(b.title);
        // "popular" (default seed order)
        return 0;
      });
  }, [books, search, selectedCategory, selectedCondition, availability, maxPrice, selectedAnimeSeries, sortBy]);

  const handleAddToCart = (book: Book, type: "BUY" | "RENT") => {
    const cartBook = {
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      rentalPricePerDay: book.rentalPricePerDay,
      coverImageUrl: book.coverImageUrl,
      condition: book.condition,
      category: book.category,
      stock: book.stock,
    };
    addItem(cartBook, type, type === "RENT" ? 7 : undefined);
    
    // Trigger visual feedback
    const key = `${book.id}-${type}`;
    setAddedItems((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [key]: false }));
    }, 1500);
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("");
    setSelectedCondition("");
    setAvailability("");
    setMaxPrice(maxAvailablePrice);
    setSelectedAnimeSeries("");
    setSortBy("popular");
  };

  const categories = ["FANFICTION", "MANGA", "EDUCATIONAL", "BIOGRAPHY"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Top Title & Search bar row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900">Book Catalog</h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Showing {filteredBooks.length} of {books.length} available books in Bardoli
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:max-w-xs flex items-center">
          <input
            type="text"
            placeholder="Search within catalog..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white text-stone-850 text-sm pl-4 pr-10 py-2.5 rounded-xl border border-cream-300 focus:outline-none focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500 shadow-sm"
          />
          {search ? (
            <button onClick={() => setSearch("")} className="absolute right-9 text-stone-400 hover:text-stone-600">
              <X size={16} />
            </button>
          ) : null}
          <Search size={16} className="absolute right-3 text-stone-400 pointer-events-none" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* DESKTOP FILTER SIDEBAR */}
        <aside className="hidden lg:block bg-white p-6 rounded-2xl border border-cream-300/60 shadow-sm space-y-6 sticky top-24">
          <div className="flex justify-between items-center pb-4 border-b border-stone-100">
            <h2 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
              <SlidersHorizontal size={18} className="text-maroon-500" />
              <span>Filters</span>
            </h2>
            <button onClick={resetFilters} className="text-xs text-stone-400 hover:text-maroon-500 underline font-medium">
              Reset All
            </button>
          </div>

          {/* Categories */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Category</h3>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => setSelectedCategory("")}
                className={`text-left text-sm px-2.5 py-1.5 rounded-lg transition-colors ${
                  !selectedCategory ? "bg-maroon-50 text-maroon-700 font-bold" : "text-stone-600 hover:bg-stone-50"
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left text-sm px-2.5 py-1.5 rounded-lg transition-colors capitalize ${
                    selectedCategory === cat ? "bg-maroon-50 text-maroon-700 font-bold" : "text-stone-600 hover:bg-stone-50"
                  }`}
                >
                  {cat.toLowerCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Condition Filter */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Condition</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedCondition("")}
                className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                  !selectedCondition
                    ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                    : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedCondition("NEW")}
                className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                  selectedCondition === "NEW"
                    ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                    : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                }`}
              >
                New
              </button>
              <button
                onClick={() => setSelectedCondition("REFURBISHED")}
                className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                  selectedCondition === "REFURBISHED"
                    ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                    : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                }`}
              >
                Refurbished
              </button>
            </div>
          </div>

          {/* Availability (Buy / Rent) */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Availability</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setAvailability("")}
                className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                  !availability
                    ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                    : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setAvailability("BUY")}
                className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                  availability === "BUY"
                    ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                    : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => setAvailability("RENT")}
                className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                  availability === "RENT"
                    ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                    : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                }`}
              >
                Rent
              </button>
            </div>
          </div>

          {/* Anime Tag Filter (Conditional on Manga selected) */}
          {selectedCategory === "MANGA" && animeSeriesList.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Anime Series</h3>
              <select
                value={selectedAnimeSeries}
                onChange={(e) => setSelectedAnimeSeries(e.target.value)}
                className="w-full bg-white text-stone-800 text-sm px-2.5 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-1 focus:ring-maroon-500"
              >
                <option value="">All Series</option>
                {animeSeriesList.map((series) => (
                  <option key={series} value={series}>
                    {series}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Price Range Filter */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs font-bold text-stone-400 uppercase tracking-wider">
              <span>Max Price</span>
              <span className="text-maroon-500 font-bold font-mono">₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min={100}
              max={maxAvailablePrice}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-maroon-500"
            />
            <div className="flex justify-between text-[10px] text-stone-450 font-mono">
              <span>₹100</span>
              <span>₹{maxAvailablePrice}</span>
            </div>
          </div>
        </aside>

        {/* CATALOG RESULTS & SORT BAR */}
        <div className="lg:col-span-3 space-y-6">
          {/* Sort bar & Mobile Filter toggle */}
          <div className="flex justify-between items-center bg-white px-4 py-3 rounded-xl border border-cream-300/50 shadow-sm">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-1.5 text-sm text-stone-700 hover:text-maroon-500 font-semibold"
            >
              <SlidersHorizontal size={16} />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <label htmlFor="sort-by" className="text-xs text-stone-400 font-bold uppercase tracking-wider">
                Sort By:
              </label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-sm text-stone-700 font-semibold focus:outline-none cursor-pointer py-1"
              >
                <option value="popular">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="title-asc">Title: A to Z</option>
              </select>
            </div>
          </div>

          {/* Book Cards Grid */}
          {filteredBooks.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-cream-300/60 p-8 space-y-4">
              <div className="w-12 h-12 bg-stone-100 text-stone-400 rounded-full flex items-center justify-center mx-auto">
                <Search size={24} />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-800">No books found</h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto leading-relaxed">
                We couldn&apos;t find any matches. Try adjusting your filter parameters or resetting the filters.
              </p>
              <button
                onClick={resetFilters}
                className="bg-maroon-500 hover:bg-maroon-600 text-white font-bold text-xs px-6 py-2.5 rounded-lg transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBooks.map((book) => {
                const isBuyAdded = addedItems[`${book.id}-BUY`];
                const isRentAdded = addedItems[`${book.id}-RENT`];

                return (
                  <div
                    key={book.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-cream-300/50 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Cover image & detail link */}
                    <Link href={`/shop/${book.id}`} className="block relative group">
                      <div className="aspect-w-3 aspect-h-4 bg-stone-100 w-full h-56 relative overflow-hidden flex items-center justify-center border-b border-stone-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={book.coverImageUrl}
                          alt={book.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {/* Condition Badge */}
                        <span
                          className={`absolute top-3 left-3 text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm z-10 ${
                            book.condition === "NEW"
                              ? "bg-maroon-500 text-white"
                              : "bg-emerald-600 text-white"
                          }`}
                        >
                          {book.condition}
                        </span>

                        {/* Rentable indicator */}
                        {book.isRentable && (
                          <span className="absolute top-3 right-3 text-[9px] font-extrabold bg-blue-600 text-white px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm z-10 flex items-center gap-0.5">
                            <Calendar size={8} />
                            Rentable
                          </span>
                        )}
                      </div>
                    </Link>

                    {/* Metadata Details */}
                    <div className="p-4 sm:p-5 flex-grow space-y-2">
                      <div className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                        {book.category}
                        {book.animeSeries && <span className="text-stone-500 font-semibold lowercase font-sans block truncate">({book.animeSeries})</span>}
                      </div>

                      <Link href={`/shop/${book.id}`} className="block group">
                        <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 group-hover:text-maroon-500 transition-colors line-clamp-2 leading-tight">
                          {book.title}
                        </h3>
                      </Link>

                      <p className="text-xs text-stone-550 truncate">by {book.author}</p>
                    </div>

                    {/* Actions Panel */}
                    <div className="p-4 bg-stone-50/60 border-t border-stone-100/50 space-y-3">
                      {/* Price Rows */}
                      <div className="flex justify-between items-center text-xs">
                        <div>
                          <span className="text-[10px] text-stone-450 block font-bold uppercase tracking-wider">Buy Price</span>
                          <span className="text-base font-extrabold text-stone-900 font-mono">₹{book.price}</span>
                        </div>
                        {book.isRentable && (
                          <div className="text-right">
                            <span className="text-[10px] text-stone-450 block font-bold uppercase tracking-wider">Rent Price</span>
                            <span className="text-sm font-extrabold text-maroon-600 font-mono">₹{book.rentalPricePerDay}</span>
                            <span className="text-[8px] text-stone-400">/day</span>
                          </div>
                        )}
                      </div>

                      {/* Buy & Rent Add Buttons */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAddToCart(book, "BUY")}
                          className={`flex-1 text-xs py-2 px-1 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm ${
                            isBuyAdded
                              ? "bg-stone-900 text-white"
                              : "bg-white hover:bg-stone-50 text-stone-850 border border-stone-200"
                          }`}
                        >
                          {isBuyAdded ? (
                            <>
                              <Check size={12} className="text-emerald-400" />
                              <span>Added!</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag size={12} />
                              <span>Buy Copy</span>
                            </>
                          )}
                        </button>

                        {book.isRentable && (
                          <button
                            onClick={() => handleAddToCart(book, "RENT")}
                            className={`flex-1 text-xs py-2 px-1 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm ${
                              isRentAdded
                                ? "bg-stone-900 text-white"
                                : "bg-maroon-500 hover:bg-maroon-600 text-white"
                            }`}
                          >
                            {isRentAdded ? (
                              <>
                               <Check size={12} className="text-emerald-400" />
                                <span>Rented!</span>
                              </>
                            ) : (
                              <>
                                <Calendar size={12} />
                                <span>Rent</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE COLLAPSIBLE DRAWER FOR FILTERS */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          {/* Backdrop overlay */}
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm"
          />

          {/* Drawer sheet content */}
          <div className="relative w-80 bg-white h-full flex flex-col justify-between shadow-2xl p-6 overflow-y-auto animate-slide-in-right z-10">
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-stone-100">
                <h2 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
                  <SlidersHorizontal size={18} className="text-maroon-500" />
                  <span>Filters</span>
                </h2>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="text-stone-400 hover:text-stone-600"
                  aria-label="Close filters"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Categories */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Category</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory("")}
                    className={`text-xs px-3 py-2 rounded-lg border transition-all ${
                      !selectedCategory
                        ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                        : "bg-white border-stone-200 text-stone-600"
                    }`}
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-xs px-3 py-2 rounded-lg border transition-all capitalize ${
                        selectedCategory === cat
                          ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                          : "bg-white border-stone-200 text-stone-600"
                      }`}
                    >
                      {cat.toLowerCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Condition</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCondition("")}
                    className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                      !selectedCondition
                        ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                        : "bg-white border-stone-200 text-stone-600"
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setSelectedCondition("NEW")}
                    className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                      selectedCondition === "NEW"
                        ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                        : "bg-white border-stone-200 text-stone-600"
                    }`}
                  >
                    New
                  </button>
                  <button
                    onClick={() => setSelectedCondition("REFURBISHED")}
                    className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                      selectedCondition === "REFURBISHED"
                        ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                        : "bg-white border-stone-200 text-stone-600"
                    }`}
                  >
                    Refurbished
                  </button>
                </div>
              </div>

              {/* Availability */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Availability</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setAvailability("")}
                    className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                      !availability
                        ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                        : "bg-white border-stone-200 text-stone-600"
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setAvailability("BUY")}
                    className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                      availability === "BUY"
                        ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                        : "bg-white border-stone-200 text-stone-600"
                    }`}
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => setAvailability("RENT")}
                    className={`flex-1 text-center text-xs py-2 rounded-lg border transition-all ${
                      availability === "RENT"
                        ? "bg-maroon-50 border-maroon-350 text-maroon-700 font-bold"
                        : "bg-white border-stone-200 text-stone-600"
                    }`}
                  >
                    Rent
                  </button>
                </div>
              </div>

              {/* Anime Tag Filter */}
              {selectedCategory === "MANGA" && animeSeriesList.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Anime Series</h3>
                  <select
                    value={selectedAnimeSeries}
                    onChange={(e) => setSelectedAnimeSeries(e.target.value)}
                    className="w-full bg-stone-50 text-stone-800 text-sm px-2.5 py-2.5 rounded-lg border border-stone-250 focus:outline-none"
                  >
                    <option value="">All Series</option>
                    {animeSeriesList.map((series) => (
                      <option key={series} value={series}>
                        {series}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Price Range */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-xs font-bold text-stone-400 uppercase tracking-wider">
                  <span>Max Price</span>
                  <span className="text-maroon-500 font-bold font-mono">₹{maxPrice}</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={maxAvailablePrice}
                  step={10}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-maroon-500"
                />
                <div className="flex justify-between text-[10px] text-stone-400 font-mono">
                  <span>₹100</span>
                  <span>₹{maxAvailablePrice}</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-stone-100 flex gap-3">
              <button
                onClick={resetFilters}
                className="flex-1 text-xs py-3 border border-stone-200 text-stone-600 rounded-xl hover:bg-stone-50 transition-colors font-bold"
              >
                Clear
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 text-xs py-3 bg-maroon-500 text-white rounded-xl hover:bg-maroon-600 transition-colors font-bold"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
