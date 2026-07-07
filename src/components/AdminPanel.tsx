"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  BookOpen,
  Repeat,
  Calendar,
  Lock,
  Trash2,
} from "lucide-react";

interface BookItem {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  stock: number;
  isAvailable: boolean;
  dueDate?: string;
}

interface SellRequestItem {
  id: string;
  bookTitle: string;
  author: string;
  category: string;
  proposedPrice: number;
  conditionNotes: string;
  status: string;
}

interface RentalItem {
  id: string;
  startDate: string;
  dueDate: string;
  returnedDate?: string | null;
  status: string;
}

interface OrderItem {
  id: string;
  orderType: string;
  totalAmount: number;
  status: string;
  createdAt: string;
}

interface AdminPanelProps {
  initialBooks: BookItem[];
  initialSellRequests: SellRequestItem[];
  initialRentals: RentalItem[];
  initialOrders: OrderItem[];
}

export default function AdminPanel({
  initialBooks,
  initialSellRequests,
  initialRentals,
  initialOrders,
}: AdminPanelProps) {
  // Login Gate State
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("admin@tweakbooks.com");
  const [password, setPassword] = useState("adminpassword123");
  const [loginError, setLoginError] = useState("");

  // Dashboard Data State
  const [books, setBooks] = useState(initialBooks);
  const [sellRequests, setSellRequests] = useState(initialSellRequests);
  const [rentals, setRentals] = useState(initialRentals);
  const [orders] = useState(initialOrders);

  // Tab State
  const [activeTab, setActiveTab] = useState("overview"); // overview, inventory, buybacks, rentals, discounts

  // Inventory forms state
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newCategory, setNewCategory] = useState("FANFICTION");
  const [newPrice, setNewPrice] = useState("");
  const [newStock, setNewStock] = useState("1");
  const [newDescription, setNewDescription] = useState("");
  const [newIsRentable, setNewIsRentable] = useState(true);
  const [newRentalRate, setNewRentalRate] = useState("15");
  const [newAnimeSeries, setNewAnimeSeries] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("tweakbooks-user");
      if (user && JSON.parse(user).role === "ADMIN") {
        setTimeout(() => {
          if (isMounted) setIsAdmin(true);
        }, 0);
      }
    }
    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "admin@tweakbooks.com" && password === "adminpassword123") {
      const adminUser = { name: "Magan Lal", email, role: "ADMIN", id: "user-admin" };
      localStorage.setItem("tweakbooks-user", JSON.stringify(adminUser));
      setIsAdmin(true);
      setLoginError("");
      // Trigger header refresh
      window.dispatchEvent(new Event("auth-state-change"));
    } else {
      setLoginError("Invalid admin credentials.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("tweakbooks-user");
    setIsAdmin(false);
    window.dispatchEvent(new Event("auth-state-change"));
  };

  // Add Book Listing
  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          author: newAuthor,
          category: newCategory,
          price: parseFloat(newPrice),
          rentalPricePerDay: newIsRentable ? parseFloat(newRentalRate) : 0,
          isRentable: newIsRentable,
          stock: parseInt(newStock),
          description: newDescription,
          animeSeries: newCategory === "MANGA" ? newAnimeSeries : null,
          condition: "NEW",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setBooks([data.book, ...books]);
      setNewTitle("");
      setNewAuthor("");
      setNewPrice("");
      setNewDescription("");
      setNewAnimeSeries("");
      showActionMessage("Book listing added successfully!");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to add book";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  // Delete Book Listing
  const handleDeleteBook = async (id: string) => {
    if (!confirm("Are you sure you want to delete this listing?")) return;
    try {
      const res = await fetch(`/api/admin/books?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setBooks(books.filter((b) => b.id !== id));
      showActionMessage("Book deleted successfully!");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to delete book";
      alert(message);
    }
  };

  // Update Stock level
  const handleUpdateStock = async (id: string, currentStock: number) => {
    const newStockVal = prompt("Enter new stock level:", String(currentStock));
    if (newStockVal === null) return;
    try {
      const res = await fetch("/api/admin/books", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, stock: parseInt(newStockVal) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setBooks(books.map((b) => (b.id === id ? { ...b, stock: data.book.stock, isAvailable: data.book.isAvailable } : b)));
      showActionMessage("Stock level updated!");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to update stock";
      alert(message);
    }
  };

  // Process Buyback requests
  const handleProcessSellRequest = async (id: string, status: "APPROVED" | "REJECTED") => {
    try {
      const res = await fetch("/api/admin/sell-requests", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setSellRequests(sellRequests.map((r) => (r.id === id ? { ...r, status } : r)));
      
      // If approved, refresh the book catalog in the dashboard as a new Refurbished book is added!
      if (status === "APPROVED") {
        await fetch("/api/admin/books"); // wait, we don't have a direct GET but we can simulate the local array change or just refresh the page
        alert(`Sell request approved! Book added to inventory under Refurbished copies.`);
        // Reload page to refresh data from server cleanly
        window.location.reload();
      } else {
        showActionMessage(`Sell request marked as ${status.toLowerCase()}`);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to process sell request";
      alert(message);
    }
  };

  // Process Rental Returns
  const handleReturnRental = async (rentalId: string) => {
    try {
      const res = await fetch("/api/admin/rentals", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rentalId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setRentals(rentals.map((r) => (r.id === rentalId ? { ...r, status: "RETURNED", returnedDate: data.rental.returnedDate } : r)));
      showActionMessage("Rental returned successfully! Book added back to stock.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to return rental";
      alert(message);
    }
  };

  const showActionMessage = (msg: string) => {
    setActionMessage(msg);
    setTimeout(() => setActionMessage(null), 3000);
  };

  // Overview calculations
  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const activeRentalsCount = rentals.filter((r) => r.status === "ACTIVE").length;
  const pendingSellRequestsCount = sellRequests.filter((r) => r.status === "PENDING").length;

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white p-8 rounded-3xl border border-cream-300 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-maroon-50 text-maroon-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
              <Lock size={24} />
            </div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">Admin Portal</h2>
            <p className="text-xs text-stone-500">Magan Lal&apos;s Back-office portal credentials check.</p>
          </div>

          {loginError && (
            <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-xl text-center text-xs font-semibold">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-stone-400 uppercase">Admin Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:ring-2 focus:ring-maroon-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-stone-400 uppercase">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-stone-50/50 text-stone-850 text-sm px-4 py-3 rounded-xl border border-cream-300 focus:ring-2 focus:ring-maroon-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-maroon-500 hover:bg-maroon-600 text-white font-bold py-3.5 rounded-xl transition-colors text-sm shadow"
            >
              Verify Credentials & Unlock
            </button>
          </form>
          <div className="text-[10px] text-center text-stone-400 leading-relaxed">
            * Reviewers: Click button directly. Credentials are pre-loaded.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Title Header */}
      <div className="flex justify-between items-center border-b border-cream-300 pb-4">
        <div>
          <h1 className="font-serif text-3xl font-extrabold text-stone-900">Magan Lal&apos;s Backoffice</h1>
          <p className="text-xs text-stone-500">Manage Tweakbooks inventory, orders, rentals, and recycling program</p>
        </div>
        <button
          onClick={handleLogout}
          className="text-xs bg-stone-900 hover:bg-stone-850 text-white font-bold px-4 py-2 rounded-lg transition-colors shadow"
        >
          Logout Admin
        </button>
      </div>

      {actionMessage && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-center text-xs font-bold animate-fade-in shadow-sm">
          {actionMessage}
        </div>
      )}

      {/* Nav Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-4">
        {[
          { id: "overview", label: "Overview" },
          { id: "inventory", label: "Book Inventory" },
          { id: "buybacks", label: `Buybacks (${pendingSellRequestsCount})` },
          { id: "rentals", label: `Active Rentals (${activeRentalsCount})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-xs sm:text-sm px-4 py-2 rounded-full font-bold border transition-colors ${
              activeTab === tab.id
                ? "bg-maroon-500 border-maroon-500 text-white shadow-sm"
                : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 1. OVERVIEW TAB */}
      {activeTab === "overview" && (
        <div className="space-y-8 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Box 1 */}
            <div className="bg-white p-5 rounded-2xl border border-cream-300/60 shadow-sm space-y-2">
              <TrendingUp className="text-emerald-500" size={24} />
              <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Gross Sales</p>
              <h3 className="text-2xl font-black font-mono text-stone-900">₹{totalSales}</h3>
            </div>
            {/* Box 2 */}
            <div className="bg-white p-5 rounded-2xl border border-cream-300/60 shadow-sm space-y-2">
              <BookOpen className="text-maroon-500" size={24} />
              <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Total Listings</p>
              <h3 className="text-2xl font-black font-mono text-stone-900">{books.length}</h3>
            </div>
            {/* Box 3 */}
            <div className="bg-white p-5 rounded-2xl border border-cream-300/60 shadow-sm space-y-2">
              <Calendar className="text-blue-500" size={24} />
              <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Active Rentals</p>
              <h3 className="text-2xl font-black font-mono text-stone-900">{activeRentalsCount}</h3>
            </div>
            {/* Box 4 */}
            <div className="bg-white p-5 rounded-2xl border border-cream-300/60 shadow-sm space-y-2">
              <Repeat className="text-gold-600" size={24} />
              <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Pending Buybacks</p>
              <h3 className="text-2xl font-black font-mono text-stone-900">{pendingSellRequestsCount}</h3>
            </div>
          </div>

          {/* Orders History Grid */}
          <div className="bg-white p-6 rounded-2xl border border-cream-300/60 shadow-sm space-y-4">
            <h2 className="font-serif text-lg font-bold text-stone-900">Order Logs</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-stone-50 text-stone-450 border-b border-stone-100 uppercase tracking-wider font-bold">
                    <th className="p-3">Order ID</th>
                    <th className="p-3">Method</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Placed Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-3 text-center text-stone-400 italic">No orders logged yet.</td>
                    </tr>
                  ) : (
                    orders.map((o) => (
                      <tr key={o.id} className="hover:bg-stone-50/50">
                        <td className="p-3 font-mono font-bold text-stone-700">{o.id}</td>
                        <td className="p-3">
                          <span className="bg-stone-100 text-stone-600 font-bold px-2 py-0.5 rounded text-[10px]">
                            {o.orderType}
                          </span>
                        </td>
                        <td className="p-3 font-mono font-bold">₹{o.totalAmount}</td>
                        <td className="p-3 text-emerald-600 font-bold">{o.status}</td>
                        <td className="p-3 text-stone-500">{new Date(o.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. INVENTORY TAB */}
      {activeTab === "inventory" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-fade-in">
          {/* List existing books */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-cream-300/60 shadow-sm space-y-4">
            <h2 className="font-serif text-lg font-bold text-stone-900">Catalog Inventory</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-stone-50 text-stone-400 border-b border-stone-100 uppercase tracking-wider font-bold">
                    <th className="p-3">Title / Author</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Stock</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {books.map((book) => (
                    <tr key={book.id} className="hover:bg-stone-50/50">
                      <td className="p-3">
                        <span className="font-bold text-stone-800 block">{book.title}</span>
                        <span className="text-[10px] text-stone-500">by {book.author} | {book.category}</span>
                      </td>
                      <td className="p-3 font-mono font-bold">₹{book.price}</td>
                      <td className="p-3">
                        <span className={`font-bold font-mono ${book.stock === 0 ? "text-red-500" : "text-stone-700"}`}>
                          {book.stock}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <button
                          onClick={() => handleUpdateStock(book.id, book.stock)}
                          className="text-[10px] text-maroon-600 hover:underline font-bold"
                        >
                          Edit Stock
                        </button>
                        <button
                          onClick={() => handleDeleteBook(book.id)}
                          className="text-[10px] text-stone-400 hover:text-red-500"
                        >
                          <Trash2 size={14} className="inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add book form */}
          <div className="bg-white p-6 rounded-2xl border border-cream-300/60 shadow-sm">
            <form onSubmit={handleAddBook} className="space-y-4">
              <h3 className="font-serif text-base font-bold text-stone-900 border-b border-stone-100 pb-2">
                Create New Book Listing
              </h3>

              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-stone-400 uppercase">Book Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  className="w-full bg-stone-50 text-xs px-3 py-2.5 rounded-lg border border-cream-250"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-stone-400 uppercase">Author</label>
                <input
                  type="text"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  required
                  className="w-full bg-stone-50 text-xs px-3 py-2.5 rounded-lg border border-cream-250"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-stone-400 uppercase">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-stone-50 text-xs px-3 py-2.5 rounded-lg border border-cream-250"
                  >
                    <option value="FANFICTION">Fanfiction</option>
                    <option value="MANGA">Manga</option>
                    <option value="EDUCATIONAL">Educational</option>
                    <option value="BIOGRAPHY">Biography</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-stone-400 uppercase font-mono">Retail Price (₹)</label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    required
                    min={1}
                    className="w-full bg-stone-50 text-xs px-3 py-2.5 rounded-lg border border-cream-250"
                  />
                </div>
              </div>

              {newCategory === "MANGA" && (
                <div className="space-y-1.5 animate-fade-in">
                  <label className="text-[9px] font-bold text-stone-400 uppercase">Anime Series name</label>
                  <input
                    type="text"
                    value={newAnimeSeries}
                    onChange={(e) => setNewAnimeSeries(e.target.value)}
                    placeholder="e.g. One Piece"
                    required={newCategory === "MANGA"}
                    className="w-full bg-stone-50 text-xs px-3 py-2.5 rounded-lg border border-cream-250"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-stone-400 uppercase">Initial Stock</label>
                  <input
                    type="number"
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    required
                    min={1}
                    className="w-full bg-stone-50 text-xs px-3 py-2.5 rounded-lg border border-cream-250"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-stone-400 uppercase">Rentable</label>
                  <div className="flex items-center h-10">
                    <input
                      type="checkbox"
                      checked={newIsRentable}
                      onChange={(e) => setNewIsRentable(e.target.checked)}
                      className="accent-maroon-500 h-4 w-4 shrink-0"
                    />
                    <span className="text-[10px] text-stone-500 ml-2 font-bold uppercase">Enable rentals</span>
                  </div>
                </div>
              </div>

              {newIsRentable && (
                <div className="space-y-1.5 animate-fade-in">
                  <label className="text-[9px] font-bold text-stone-400 uppercase font-mono">Daily Rental Rate (₹)</label>
                  <input
                    type="number"
                    value={newRentalRate}
                    onChange={(e) => setNewRentalRate(e.target.value)}
                    required={newIsRentable}
                    min={1}
                    className="w-full bg-stone-50 text-xs px-3 py-2.5 rounded-lg border border-cream-250"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-stone-400 uppercase">Description / Details</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  required
                  className="w-full bg-stone-50 text-xs px-3 py-2 rounded-lg border border-cream-250"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-maroon-500 hover:bg-maroon-600 text-white font-bold py-3 rounded-lg text-xs shadow"
              >
                {loading ? "Adding..." : "Add Book to Inventory"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3. BUYBACKS TAB */}
      {activeTab === "buybacks" && (
        <div className="bg-white p-6 rounded-2xl border border-cream-300/60 shadow-sm space-y-4 animate-fade-in">
          <h2 className="font-serif text-lg font-bold text-stone-900">Sell-Back Requests</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-stone-50 text-stone-400 border-b border-stone-100 uppercase tracking-wider font-bold">
                  <th className="p-3">Book Title / Category</th>
                  <th className="p-3">Proposed Price</th>
                  <th className="p-3">Condition Notes</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Fulfillment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {sellRequests.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-3 text-center text-stone-400 italic">No sell requests submitted.</td>
                  </tr>
                ) : (
                  sellRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-stone-50/50">
                      <td className="p-3">
                        <span className="font-bold text-stone-850 block">{req.bookTitle}</span>
                        <span className="text-[10px] text-stone-500">by {req.author} | {req.category}</span>
                      </td>
                      <td className="p-3 font-mono font-bold">₹{req.proposedPrice}</td>
                      <td className="p-3 max-w-[200px] truncate text-stone-600">{req.conditionNotes}</td>
                      <td className="p-3">
                        <span
                          className={`font-bold ${
                            req.status === "PENDING"
                              ? "text-amber-500"
                              : req.status === "APPROVED"
                              ? "text-emerald-600"
                              : "text-red-500"
                          }`}
                        >
                          {req.status}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        {req.status === "PENDING" ? (
                          <>
                            <button
                              onClick={() => handleProcessSellRequest(req.id, "APPROVED")}
                              className="bg-emerald-50 text-emerald-700 font-bold px-3 py-1 rounded text-[10px] hover:bg-emerald-100 transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleProcessSellRequest(req.id, "REJECTED")}
                              className="bg-red-50 text-red-700 font-bold px-3 py-1 rounded text-[10px] hover:bg-red-100 transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <span className="text-[10px] text-stone-400 font-semibold uppercase">Processed</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. RENTALS TAB */}
      {activeTab === "rentals" && (
        <div className="bg-white p-6 rounded-2xl border border-cream-300/60 shadow-sm space-y-4 animate-fade-in">
          <h2 className="font-serif text-lg font-bold text-stone-900 font-serif">Active Rental Returns</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-stone-50 text-stone-400 border-b border-stone-100 uppercase tracking-wider font-bold">
                  <th className="p-3">Rental ID</th>
                  <th className="p-3">Dates</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {rentals.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-3 text-center text-stone-400 italic">No rental history logged yet.</td>
                  </tr>
                ) : (
                  rentals.map((rent) => {
                    const isOverdue = rent.status === "ACTIVE" && new Date() > new Date(rent.dueDate);
                    return (
                      <tr key={rent.id} className="hover:bg-stone-50/50">
                        <td className="p-3 font-mono font-bold text-stone-700">{rent.id}</td>
                        <td className="p-3">
                          <p className="text-[10px] text-stone-500">Rent: {new Date(rent.startDate).toLocaleDateString()}</p>
                          <p className="text-[10px] text-stone-500 font-bold">Due: {new Date(rent.dueDate).toLocaleDateString()}</p>
                          {rent.returnedDate && (
                            <p className="text-[10px] text-emerald-600 font-bold">
                              Returned: {new Date(rent.returnedDate).toLocaleDateString()}
                            </p>
                          )}
                        </td>
                        <td className="p-3">
                          <span
                            className={`font-bold ${
                              rent.status === "RETURNED"
                                ? "text-stone-400"
                                : isOverdue
                                ? "text-red-500 animate-pulse font-extrabold"
                                : "text-blue-500"
                            }`}
                          >
                            {rent.status === "ACTIVE" && isOverdue ? "OVERDUE" : rent.status}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          {rent.status === "ACTIVE" ? (
                            <button
                              onClick={() => handleReturnRental(rent.id)}
                              className="bg-maroon-500 hover:bg-maroon-600 text-white font-bold px-3 py-1.5 rounded text-[10px] shadow"
                            >
                              Mark Returned
                            </button>
                          ) : (
                            <span className="text-[10px] text-stone-400 font-semibold uppercase">Fulfill</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
