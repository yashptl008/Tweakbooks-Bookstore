import { create } from "zustand";

export interface CartItem {
  book: {
    id: string;
    title: string;
    author: string;
    price: number;
    rentalPricePerDay: number;
    coverImageUrl: string;
    condition: "NEW" | "REFURBISHED";
    category: string;
    stock: number;
  };
  quantity: number;
  type: "BUY" | "RENT";
  rentalDays?: number; // only applicable for type === "RENT"
}

interface CartStore {
  items: CartItem[];
  addItem: (book: CartItem["book"], type: "BUY" | "RENT", rentalDays?: number) => void;
  removeItem: (bookId: string, type: "BUY" | "RENT") => void;
  updateQuantity: (bookId: string, type: "BUY" | "RENT", quantity: number) => void;
  updateRentalDays: (bookId: string, rentalDays: number) => void;
  clearCart: () => void;
  getTotals: () => {
    buyTotal: number;
    rentTotal: number;
    total: number;
    count: number;
  };
}

export const useCartStore = create<CartStore>((set, get) => {
  // Helper to load cart from localStorage safely in browser
  const getInitialItems = (): CartItem[] => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("tweakbooks-cart");
        return saved ? JSON.parse(saved) : [];
      } catch (e) {
        console.error("Error reading cart from localStorage", e);
        return [];
      }
    }
    return [];
  };

  const saveItems = (items: CartItem[]) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("tweakbooks-cart", JSON.stringify(items));
      } catch (e) {
        console.error("Error saving cart to localStorage", e);
      }
    }
  };

  return {
    items: getInitialItems(),

    addItem: (book, type, rentalDays = 7) => {
      const currentItems = get().items;
      const existingItemIndex = currentItems.findIndex(
        (item) => item.book.id === book.id && item.type === type && (type === "BUY" || item.rentalDays === rentalDays)
      );

      let newItems: CartItem[] = [];

      if (existingItemIndex > -1) {
        // Increment quantity
        newItems = currentItems.map((item, idx) =>
          idx === existingItemIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Add new item
        newItems = [...currentItems, { book, quantity: 1, type, rentalDays: type === "RENT" ? rentalDays : undefined }];
      }

      set({ items: newItems });
      saveItems(newItems);
    },

    removeItem: (bookId, type) => {
      const currentItems = get().items;
      const newItems = currentItems.filter((item) => !(item.book.id === bookId && item.type === type));
      set({ items: newItems });
      saveItems(newItems);
    },

    updateQuantity: (bookId, type, quantity) => {
      if (quantity <= 0) {
        get().removeItem(bookId, type);
        return;
      }
      const currentItems = get().items;
      const newItems = currentItems.map((item) =>
        item.book.id === bookId && item.type === type ? { ...item, quantity } : item
      );
      set({ items: newItems });
      saveItems(newItems);
    },

    updateRentalDays: (bookId, rentalDays) => {
      if (rentalDays <= 0) return;
      const currentItems = get().items;
      const newItems = currentItems.map((item) =>
        item.book.id === bookId && item.type === "RENT" ? { ...item, rentalDays } : item
      );
      set({ items: newItems });
      saveItems(newItems);
    },

    clearCart: () => {
      set({ items: [] });
      saveItems([]);
    },

    getTotals: () => {
      const currentItems = get().items;
      let buyTotal = 0;
      let rentTotal = 0;
      let count = 0;

      currentItems.forEach((item) => {
        count += item.quantity;
        if (item.type === "BUY") {
          buyTotal += item.book.price * item.quantity;
        } else if (item.type === "RENT") {
          const days = item.rentalDays || 7;
          rentTotal += item.book.rentalPricePerDay * days * item.quantity;
        }
      });

      return {
        buyTotal,
        rentTotal,
        total: buyTotal + rentTotal,
        count,
      };
    },
  };
});
