import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, items, totalAmount, orderType, paymentId } = body;

    if (!items || items.length === 0 || !totalAmount || !orderType) {
      return NextResponse.json({ error: "Missing required order fields" }, { status: 400 });
    }

    const finalUserId = userId || "user-customer";

    // 1. Create the primary Order record
    const order = await db.order.create({
      data: {
        userId: finalUserId,
        totalAmount: parseFloat(totalAmount),
        orderType,
        status: "PAID", // Placed orders are marked paid after Razorpay simulation
        paymentId: paymentId || `pay_sim_${Math.random().toString(36).substring(7)}`,
      },
    });

    // 2. Map and create OrderItem and Rental records
    for (const item of items) {
      const orderItem = await db.orderItem.create({
        data: {
          orderId: order.id,
          bookId: item.bookId,
          quantity: parseInt(item.quantity),
          type: item.type,
          rentalDays: item.type === "RENT" ? parseInt(item.rentalDays) : null,
          priceAtPurchase: parseFloat(item.price),
        },
      });

      // If it's a rental item, create an active Rental record
      if (item.type === "RENT") {
        const startDate = new Date();
        const dueDate = new Date();
        dueDate.setDate(startDate.getDate() + parseInt(item.rentalDays));

        await db.rental.create({
          data: {
            orderItemId: orderItem.id,
            startDate: startDate.toISOString(),
            dueDate: dueDate.toISOString(),
            status: "ACTIVE",
            lateFee: 0.0,
          },
        });
      }

      // 3. Decrement Book inventory stock level
      const currentBook = await db.book.findFirst({ where: { id: item.bookId } });
      if (currentBook) {
        const newStock = Math.max(0, currentBook.stock - parseInt(item.quantity));
        await db.book.update({
          where: { id: item.bookId },
          data: {
            stock: newStock,
            isAvailable: newStock > 0,
          },
        });
      }
    }

    return NextResponse.json({ success: true, orderId: order.id }, { status: 201 });
  } catch (error) {
    console.error("Error processing order checkout:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
