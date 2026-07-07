import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, bookTitle, author, category, conditionNotes, proposedPrice, imageUrls } = body;

    if (!bookTitle || !author || !category || !conditionNotes || !proposedPrice) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Default to the customer seed user if not provided
    const finalUserId = userId || "user-customer";

    const sellRequest = await db.sellRequest.create({
      data: {
        userId: finalUserId,
        bookTitle,
        author,
        category,
        conditionNotes,
        imageUrls: imageUrls || ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400"],
        proposedPrice: parseFloat(proposedPrice),
        status: "PENDING",
      },
    });

    return NextResponse.json({ success: true, sellRequest }, { status: 201 });
  } catch (error) {
    console.error("Error creating sell request:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
