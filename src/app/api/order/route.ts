import { NextResponse } from "next/server";
import dbConnect from "@/src/library/dbConnect";
import OrderModel from "@/src/model/OrdersModel";
import { auth } from "../auth/[...nextauth]/option";

export async function POST(request: Request) {
  try {
    await dbConnect();

    const session = await auth();
    const body = await request.json();

    const {
      MenuItem,
      TotalAmount,
      deliveryAddress,
      paymentMethod,
      PhoneNumber,
      ExternalPhoneNumber,
      NearestLandmark,
      deliveryFee = 0,
      tax = 0,
      discount = 0,
    } = body;

    if (!MenuItem || MenuItem.length === 0) {
      return NextResponse.json(
        { success: false, message: "No items in order" },
        { status: 400 }
      );
    }

    if (!deliveryAddress || !PhoneNumber || !paymentMethod) {
      return NextResponse.json(
        { success: false, message: "Address, Phone and Payment method are required" },
        { status: 400 }
      );
    }

    const newOrder = await OrderModel.create({
      MenuItem,
      TotalAmount,
      deliveryAddress,
      paymentMethod,
      PhoneNumber,
      ExternalPhoneNumber,
      NearestLandmark,
      deliveryFee,
      tax,
      discount,
      status: "pending",
      isGuest: !session,
      User: session?.user?._id || null,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Order placed successfully",
        order: newOrder,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Order error:", error);

    
    if (error.name === "ValidationError" || error.name === "CastError") {
      return NextResponse.json(
        {
          success: false,
          message: "Order validation failed",
          error: error.message,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Failed to place order" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await dbConnect();
    const session = await auth();

    if (!session || !session.user?._id) {
      return NextResponse.json(
        { success: false, message: "Please login to see your orders" },
        { status: 401 }
      );
    }

    const orders = await OrderModel.find({ User: session.user._id })
      .populate("MenuItem.menuItem", "title price image")
      .sort({ createdAt: -1 });

    return NextResponse.json(
      {
        success: true,
        orders,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get orders error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}