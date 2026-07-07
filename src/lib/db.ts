/* eslint-disable @typescript-eslint/no-explicit-any */
import { PrismaClient } from "@prisma/client";
import * as fs from "fs";
import * as path from "path";

// Initialize a standard global Prisma client helper
const globalForPrisma = global as unknown as { prisma: PrismaClient };
export const prismaClient =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prismaClient;

// Helper to determine if we should fall back to JSON database
const isRealDatabaseAvailable = () => {
  const url = process.env.DATABASE_URL;
  return url && url.startsWith("postgresql://") && !url.includes("placeholder");
};

// -------------------------------------------------------------
// JSON DATABASE FALLBACK ENGINE
// -------------------------------------------------------------
const DB_STATE_PATH = path.join(process.cwd(), "prisma", "db-state.json");
const SEED_DATA_PATH = path.join(process.cwd(), "prisma", "seed-data.json");

interface DbState {
  users: any[];
  books: any[];
  wikiEntries: any[];
  testimonials: any[];
  discounts: any[];
  sellRequests: any[];
  orders: any[];
  orderItems: any[];
  rentals: any[];
}

function loadState(): DbState {
  try {
    if (fs.existsSync(DB_STATE_PATH)) {
      return JSON.parse(fs.readFileSync(DB_STATE_PATH, "utf-8"));
    }
  } catch (error) {
    console.error("Error reading db-state.json, falling back to seed", error);
  }

  try {
    if (fs.existsSync(SEED_DATA_PATH)) {
      const data = JSON.parse(fs.readFileSync(SEED_DATA_PATH, "utf-8"));
      const state = {
        users: data.users || [],
        books: data.books || [],
        wikiEntries: data.wikiEntries || [],
        testimonials: data.testimonials || [],
        discounts: data.discounts || [],
        sellRequests: [],
        orders: [],
        orderItems: [],
        rentals: [],
      };
      fs.writeFileSync(DB_STATE_PATH, JSON.stringify(state, null, 2), "utf-8");
      return state;
    }
  } catch (error) {
    console.error("Error reading seed-data.json", error);
  }

  return {
    users: [],
    books: [],
    wikiEntries: [],
    testimonials: [],
    discounts: [],
    sellRequests: [],
    orders: [],
    orderItems: [],
    rentals: [],
  };
}

function saveState(state: DbState) {
  try {
    const dir = path.dirname(DB_STATE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_STATE_PATH, JSON.stringify(state, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing db-state.json", error);
  }
}

// Generates a mock uuid
const uuid = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

class MockModel<T extends { id?: string; createdAt?: any }> {
  private key: keyof DbState;

  constructor(key: keyof DbState) {
    this.key = key;
  }

  private getItems(): T[] {
    const state = loadState();
    return (state[this.key] || []) as T[];
  }

  private setItems(items: T[]) {
    const state = loadState();
    (state[this.key] as any) = items;
    saveState(state);
  }

  async findMany(args?: { where?: any; orderBy?: any; take?: number; select?: any }): Promise<T[]> {
    let items = this.getItems();

    if (args?.where) {
      items = items.filter((item) => {
        for (const [key, filterVal] of Object.entries(args.where)) {
          if (filterVal === undefined) continue;

          // Handle simple equal filter
          const itemVal = (item as any)[key];

          if (filterVal && typeof filterVal === "object") {
            const fVal = filterVal as any;
            // Contains (Search simulation)
            if ("contains" in fVal) {
              const term = (fVal.contains as string).toLowerCase();
              const valStr = String(itemVal || "").toLowerCase();
              if (!valStr.includes(term)) return false;
            }
            // in operator
            if ("in" in fVal) {
              const arrayVal = fVal.in as any[];
              if (!arrayVal.includes(itemVal)) return false;
            }
            // not operator
            if ("not" in fVal) {
              if (itemVal === fVal.not) return false;
            }
            // gte, lte, gt, lt
            if ("gte" in fVal && !(itemVal >= fVal.gte)) return false;
            if ("lte" in fVal && !(itemVal <= fVal.lte)) return false;
          } else {
            // Standard direct match
            if (itemVal !== filterVal) return false;
          }
        }
        return true;
      });
    }

    if (args?.orderBy) {
      const orderKeys = Object.keys(args.orderBy);
      if (orderKeys.length > 0) {
        const orderKey = orderKeys[0];
        const direction = args.orderBy[orderKey] === "desc" ? -1 : 1;
        items.sort((a, b) => {
          const aVal = (a as any)[orderKey];
          const bVal = (b as any)[orderKey];
          if (aVal < bVal) return -1 * direction;
          if (aVal > bVal) return 1 * direction;
          return 0;
        });
      }
    }

    if (args?.take !== undefined) {
      items = items.slice(0, args.take);
    }

    return items;
  }

  async findFirst(args?: { where?: any }): Promise<T | null> {
    const items = await this.findMany(args);
    return items[0] || null;
  }

  async findUnique(args: { where: any }): Promise<T | null> {
    const items = await this.findMany({ where: args.where });
    return items[0] || null;
  }

  async create(args: { data: any }): Promise<T> {
    const items = this.getItems();
    const newItem = {
      id: args.data.id || uuid(),
      createdAt: new Date().toISOString(),
      ...args.data,
    } as T;

    items.push(newItem);
    this.setItems(items);
    return newItem;
  }

  async update(args: { where: { id?: string; email?: string }; data: any }): Promise<T> {
    const items = this.getItems();
    const index = items.findIndex((item) => {
      if (args.where.id) return item.id === args.where.id;
      if (args.where.email) return (item as any).email === args.where.email;
      return false;
    });

    if (index === -1) {
      throw new Error(`Record to update not found for filter: ${JSON.stringify(args.where)}`);
    }

    const currentItem = items[index];
    const updatedItem = {
      ...currentItem,
      ...args.data,
    };

    items[index] = updatedItem;
    this.setItems(items);
    return updatedItem;
  }

  async delete(args: { where: { id?: string } }): Promise<T> {
    const items = this.getItems();
    const index = items.findIndex((item) => item.id === args.where.id);

    if (index === -1) {
      throw new Error(`Record to delete not found for ID: ${args.where.id}`);
    }

    const deletedItem = items[index];
    items.splice(index, 1);
    this.setItems(items);
    return deletedItem;
  }

  async count(args?: { where?: any }): Promise<number> {
    const items = await this.findMany(args);
    return items.length;
  }
}

// -------------------------------------------------------------
// UNIFIED DATABASE INTERFACE EXPORT
// -------------------------------------------------------------
export const db = isRealDatabaseAvailable()
  ? (prismaClient as any)
  : {
      user: new MockModel<any>("users"),
      book: new MockModel<any>("books"),
      wikiEntry: new MockModel<any>("wikiEntries"),
      testimonial: new MockModel<any>("testimonials"),
      discount: new MockModel<any>("discounts"),
      sellRequest: new MockModel<any>("sellRequests"),
      order: new MockModel<any>("orders"),
      orderItem: new MockModel<any>("orderItems"),
      rental: new MockModel<any>("rentals"),
      // Simulated transactions
      $transaction: async (callback: (tx: any) => Promise<any>) => {
        return callback(db);
      },
    };
