import { NextResponse } from "next/server";
import dbConnect from "@/src/library/dbConnect";
import MenuItemModel from "@/src/model/MenuItemModel";
import { auth } from "../../auth/[...nextauth]/option";

export async function POST(request: Request) {
  try {
    await dbConnect();
    const session = await auth();

    
    if (!session || session.user?.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { title, description, price, image, category } = await request.json();


    if (!title || !description || !price || !image || !category) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    const newItem = await MenuItemModel.create({
      title,
      description,
      price,
      image,
      category,
      isAvailable: true,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Menu item created successfully",
        menuItem: newItem,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create menu item error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create menu item" },
      { status: 500 }
    );
  }
}