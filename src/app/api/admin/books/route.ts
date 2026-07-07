import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// POST: Create a new book listing
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, author, category, price, rentalPricePerDay, isRentable, coverImageUrl, description, stock, condition, animeSeries } = body;

    if (!title || !author || !category || !price || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newBook = await db.book.create({
      data: {
        title,
        author,
        category,
        animeSeries: animeSeries || null,
        condition: condition || "NEW",
        price: parseFloat(price),
        rentalPricePerDay: parseFloat(rentalPricePerDay || 0),
        isRentable: !!isRentable,
        isAvailable: parseInt(stock) > 0,
        coverImageUrl: coverImageUrl || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
        description,
        stock: parseInt(stock || 1),
      },
    });

    return NextResponse.json({ success: true, book: newBook }, { status: 201 });
  } catch (error) {
    console.error("Error creating book listing:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// PUT: Update a book listing
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, price, rentalPricePerDay, isRentable, stock, condition } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing book ID" }, { status: 400 });
    }

    const updatedBook = await db.book.update({
      where: { id },
      data: {
        price: price ? parseFloat(price) : undefined,
        rentalPricePerDay: rentalPricePerDay ? parseFloat(rentalPricePerDay) : undefined,
        isRentable: isRentable !== undefined ? !!isRentable : undefined,
        stock: stock ? parseInt(stock) : undefined,
        isAvailable: stock ? parseInt(stock) > 0 : undefined,
        condition: condition || undefined,
      },
    });

    return NextResponse.json({ success: true, book: updatedBook });
  } catch (error) {
    console.error("Error updating book listing:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// DELETE: Delete a book listing
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing book ID" }, { status: 400 });
    }

    await db.book.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: "Book deleted successfully" });
  } catch (error) {
    console.error("Error deleting book listing:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
