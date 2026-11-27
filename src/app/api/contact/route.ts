import { NextResponse } from "next/server";
import dbConnect from "@/src/library/dbConnect";
import ContactModel from "@/src/model/ContactModel"; 

export async function POST(request: Request) {
  try {
    await dbConnect();

    const body = await request.json();
    const { fullName, email, phone, message } = body;

    
    if (!fullName || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    const newContact = await ContactModel.create({
      fullName,
      email,
      phone,
      message,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully",
        contact: newContact,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to send message" },
      { status: 500 }
    );
  }
}