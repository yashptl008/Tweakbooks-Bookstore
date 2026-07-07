import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// PUT: Mark a rented item as returned, returning it to inventory stock
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { rentalId } = body;

    if (!rentalId) {
      return NextResponse.json({ error: "Missing rental ID" }, { status: 400 });
    }

    const now = new Date();

    // 1. Update the Rental record
    const rental = await db.rental.update({
      where: { id: rentalId },
      data: {
        status: "RETURNED",
        returnedDate: now.toISOString(),
      },
    });

    // 2. Fetch the corresponding OrderItem to identify the Book
    const orderItem = await db.orderItem.findFirst({
      where: { id: rental.orderItemId },
    });

    if (orderItem) {
      // 3. Increment the Book stock by the quantity returned
      const currentBook = await db.book.findFirst({
        where: { id: orderItem.bookId },
      });

      if (currentBook) {
        const newStock = currentBook.stock + orderItem.quantity;
        await db.book.update({
          where: { id: orderItem.bookId },
          data: {
            stock: newStock,
            isAvailable: true,
          },
        });
      }
    }

    return NextResponse.json({ success: true, rental });
  } catch (error) {
    console.error("Error processing rental return:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
