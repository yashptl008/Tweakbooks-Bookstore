import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// PUT: Approve or reject a sell request
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: "Missing required request fields" }, { status: 400 });
    }

    // 1. Update the sell request status
    const sellRequest = await db.sellRequest.update({
      where: { id },
      data: { status },
    });

    // 2. If status is APPROVED, automatically create the book in the inventory!
    if (status === "APPROVED") {
      // Calculate a standard resale price: 1.5x of what we bought it for
      const resalePrice = Math.round(sellRequest.proposedPrice * 1.5);
      
      await db.book.create({
        data: {
          title: sellRequest.bookTitle,
          author: sellRequest.author,
          category: sellRequest.category,
          condition: "REFURBISHED",
          price: resalePrice,
          rentalPricePerDay: Math.max(8, Math.round(resalePrice * 0.04)), // dynamic rate ~4% of resale
          isRentable: true,
          isAvailable: true,
          coverImageUrl: sellRequest.imageUrls && sellRequest.imageUrls[0] 
            ? sellRequest.imageUrls[0] 
            : "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
          description: `Refurbished copy of ${sellRequest.bookTitle} by ${sellRequest.author}. This book has been acquired through our buyback program, checked for binding strength, sanitised, and is ready for its next reader.`,
          stock: 1,
        },
      });
    }

    return NextResponse.json({ success: true, sellRequest });
  } catch (error) {
    console.error("Error updating sell request:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
