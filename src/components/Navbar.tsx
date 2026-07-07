"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store";
import {
  Search,
  ShoppingBag,
  BookOpen,
  User,
  Menu,
  X,
  Phone,
  Bookmark,
  Home,
  ChevronDown,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { getTotals } = useCartStore();
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Mock active user state (checks local storage or nextauth)
  const [loggedInUser, setLoggedInUser] = useState<{ name: string; role: string } | null>(null);

  const totals = getTotals();

  useEffect(() => {
    let isMounted = true;
    setTimeout(() => {
      if (isMounted) {
        setCartCount(totals.count);
      }
    }, 0);
    return () => {
      isMounted = false;
    };
  }, [totals.count]);

  useEffect(() => {
    // Check if user is logged in locally for quick prototype review
    const checkUser = () => {
      const savedUser = localStorage.getItem("tweakbooks-user");
      if (savedUser) {
        setLoggedInUser(JSON.parse(savedUser));
      } else {
        setLoggedInUser(null);
      }
    };
    checkUser();
    // Listen for custom login events
    window.addEventListener("auth-state-change", checkUser);
    return () => window.removeEventListener("auth-state-change", checkUser);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("tweakbooks-user");
    setLoggedInUser(null);
    window.dispatchEvent(new Event("auth-state-change"));
    router.push("/");
  };

  const navLinks = [
    { name: "Shop", href: "/shop" },
    { name: "Rent", href: "/rent" },
    { name: "Sell Your Books", href: "/sell" },
    { name: "Book Wiki", href: "/wiki" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* DESKTOP & TABLET HEADER */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-cream-100/90 shadow-md border-b border-cream-300/50 backdrop-blur-md"
            : "bg-cream-100/40 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center gap-2">
                <span className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-maroon-500">
                  Tweak<span className="text-gold-600">books</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] bg-maroon-100 text-maroon-700 px-2 py-0.5 rounded-full font-sans font-medium uppercase tracking-wider">
                  Est. 1996
                </span>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex space-x-1 xl:space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                    pathname === link.href
                      ? "text-maroon-500 bg-maroon-50"
                      : "text-stone-700 hover:text-maroon-500 hover:bg-stone-100/50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-xs mx-4 lg:mx-8">
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <input
                  type="text"
                  placeholder="Search books, authors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-cream-50 text-stone-800 placeholder-stone-400 text-sm pl-4 pr-10 py-2 rounded-full border border-cream-300 focus:outline-none focus:ring-1 focus:ring-maroon-500 focus:border-maroon-500 transition-all duration-200"
                />
                <button type="submit" className="absolute right-3 top-2.5 text-stone-400 hover:text-maroon-500">
                  <Search size={16} />
                </button>
              </form>
            </div>

            {/* Action Icons */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Cart Button */}
              <Link
                href="/cart"
                className="relative p-2 text-stone-700 hover:text-maroon-500 transition-colors duration-200"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-maroon-500 text-[10px] font-bold text-white ring-2 ring-cream-100 animate-pulse">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User Dropdown */}
              <div className="relative">
                {loggedInUser ? (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="flex items-center gap-1 p-2 text-stone-700 hover:text-maroon-500 font-medium text-sm transition-colors duration-200"
                    >
                      <User className="h-5 w-5" />
                      <span className="hidden sm:inline max-w-[80px] truncate">{loggedInUser.name}</span>
                      <ChevronDown size={14} className="opacity-60" />
                    </button>

                    {userDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 focus:outline-none z-50">
                        <div className="px-4 py-2 border-b border-stone-100">
                          <p className="text-xs text-stone-500">Signed in as</p>
                          <p className="text-sm font-bold truncate text-stone-800">{loggedInUser.name}</p>
                        </div>
                        {loggedInUser.role === "ADMIN" && (
                          <Link
                            href="/admin"
                            onClick={() => setUserDropdownOpen(false)}
                            className="block px-4 py-2 text-sm text-stone-700 hover:bg-stone-50"
                          >
                            Admin Dashboard
                          </Link>
                        )}
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            handleLogout();
                          }}
                          className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href="/admin" // Quick redirection to simulated login
                    className="p-2 text-stone-700 hover:text-maroon-500 transition-colors duration-200 flex items-center gap-1 text-sm font-medium"
                  >
                    <User className="h-5 w-5" />
                    <span className="hidden sm:inline">Admin Login</span>
                  </Link>
                )}
              </div>

              {/* Mobile hamburger menu (hidden on desktop) */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-stone-700 hover:text-maroon-500 transition-colors duration-200"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Transitions below header) */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-cream-100 border-t border-cream-200 px-4 pt-2 pb-6 space-y-3 shadow-inner">
            <form onSubmit={handleSearchSubmit} className="relative w-full my-3">
              <input
                type="text"
                placeholder="Search books, authors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-stone-800 text-sm pl-4 pr-10 py-3 rounded-md border border-cream-300 focus:outline-none focus:ring-1 focus:ring-maroon-500"
              />
              <button type="submit" className="absolute right-3 top-3.5 text-stone-400">
                <Search size={16} />
              </button>
            </form>

            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    pathname === link.href
                      ? "text-maroon-500 bg-maroon-50 font-bold"
                      : "text-stone-700 hover:text-maroon-500 hover:bg-stone-50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-cream-300/50 flex flex-col gap-3">
              <a
                href="tel:+919328291864"
                className="flex items-center justify-center gap-2 py-3 bg-maroon-500 text-white rounded-md font-medium text-sm hover:bg-maroon-600 transition-colors"
              >
                <Phone size={16} />
                Call Magan Lal: +91 9328291864
              </a>
            </div>
          </div>
        )}
      </header>

      {/* MOBILE STICKY BOTTOM NAVIGATION BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-cream-100 border-t border-cream-300/70 shadow-lg lg:hidden glassmorphism">
        <div className="grid grid-cols-5 h-16 items-center">
          <Link
            href="/"
            className={`flex flex-col items-center justify-center text-xs gap-0.5 ${
              pathname === "/" ? "text-maroon-500 font-semibold" : "text-stone-600"
            }`}
          >
            <Home size={18} />
            <span>Home</span>
          </Link>

          <Link
            href="/shop"
            className={`flex flex-col items-center justify-center text-xs gap-0.5 ${
              pathname === "/shop" ? "text-maroon-500 font-semibold" : "text-stone-600"
            }`}
          >
            <BookOpen size={18} />
            <span>Shop</span>
          </Link>

          <Link
            href="/wiki"
            className={`flex flex-col items-center justify-center text-xs gap-0.5 ${
              pathname === "/wiki" ? "text-maroon-500 font-semibold" : "text-stone-600"
            }`}
          >
            <Bookmark size={18} />
            <span>Wiki</span>
          </Link>

          <Link
            href="/cart"
            className={`flex flex-col items-center justify-center text-xs gap-0.5 relative ${
              pathname === "/cart" ? "text-maroon-500 font-semibold" : "text-stone-600"
            }`}
          >
            <ShoppingBag size={18} />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="absolute top-1 right-3 flex h-4 w-4 items-center justify-center rounded-full bg-maroon-500 text-[8px] font-bold text-white ring-1 ring-cream-100">
                {cartCount}
              </span>
            )}
          </Link>

          <a
            href="tel:+919328291864"
            className="flex flex-col items-center justify-center text-xs gap-0.5 text-maroon-600 font-medium"
          >
            <div className="bg-maroon-100 p-1.5 rounded-full text-maroon-600 hover:bg-maroon-200 transition-colors">
              <Phone size={16} />
            </div>
            <span>Call Now</span>
          </a>
        </div>
      </div>
    </>
  );
}
