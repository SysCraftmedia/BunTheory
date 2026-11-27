import { NextResponse } from "next/server";
import dbConnect from "@/src/library/dbConnect";
import OrderModel from "@/src/model/OrdersModel";
import UserModel from "@/src/model/userModel";
import MenuItemModel from "@/src/model/MenuItemModel";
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

    
    const totalOrders = await OrderModel.countDocuments();

    
    const pendingOrders = await OrderModel.countDocuments({ status: "pending" });

   
    const deliveredOrders = await OrderModel.countDocuments({ status: "delivered" });

    
    const revenueResult = await OrderModel.aggregate([
      { $match: { status: "delivered" } },
      { $group: { _id: null, total: { $sum: "$TotalAmount" } } },
    ]);
    const totalRevenue = revenueResult[0]?.total || 0;

    
    const totalUsers = await UserModel.countDocuments({ role: "customer" });

  
    const totalMenuItems = await MenuItemModel.countDocuments();


    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayOrders = await OrderModel.countDocuments({
      createdAt: { $gte: today },
    });

    return NextResponse.json({
      success: true,
      stats: {
        totalOrders,
        pendingOrders,
        deliveredOrders,
        totalRevenue,
        totalUsers,
        totalMenuItems,
        todayOrders,
      },
    });
  } catch (error) {
    console.error("Stats error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}