import React from "react";
import { db } from "@/lib/db";
import AdminPanel from "@/components/AdminPanel";

export const revalidate = 0; // ensure dynamic rendering

export default async function AdminPage() {
  // Query all initial records from the database client for admin overview
  const books = await db.book.findMany({
    orderBy: { createdAt: "desc" },
  });

  const sellRequests = await db.sellRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  const rentals = await db.rental.findMany({
    orderBy: { startDate: "desc" },
  });

  const orders = await db.order.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="bg-cream-100 min-h-screen">
      <AdminPanel
        initialBooks={books}
        initialSellRequests={sellRequests}
        initialRentals={rentals}
        initialOrders={orders}
      />
    </div>
  );
}
