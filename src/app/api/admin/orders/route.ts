import { NextResponse } from "next/server";
import dbConnect from "@/src/library/dbConnect";
import OrderModel from "@/src/model/OrdersModel";
import { auth } from "../../auth/[...nextauth]/option";

export async function GET() {
  try {
    await dbConnect();
    const session = await auth();


    if (!session || session.user?.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const orders = await OrderModel.find()
      .populate("User", "Fullname email phone")
      .populate("MenuItem.menuItem", "title price image")
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      orders,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}