import { NextResponse } from "next/server";
import dbConnect from "@/src/library/dbConnect";
import UserModel from "@/src/model/userModel";

export async function POST(request: Request) {
    try {
        await dbConnect();

        const { email, code } = await request.json();

        if (!email || !code) {
            return NextResponse.json(
                { success: false, message: "Email and verification code are required" },
                { status: 400 }
            );
        }

        const user = await UserModel.findOne({ email });

        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        if (user.isVerified) {
            return NextResponse.json(
                { success: false, message: "User is already verified" },
                { status: 400 }
            );
        }


        const isCodeValid = user.verifyCode === code;
        const isCodeNotExpired = user.verifyCodeExpiry
            ? new Date(user.verifyCodeExpiry) > new Date()
            : false;

        if (!isCodeValid) {
            return NextResponse.json(
                { success: false, message: "Invalid verification code" },
                { status: 400 }
            );
        }

        if (!isCodeNotExpired) {
            return NextResponse.json(
                { success: false, message: "Verification code has expired" },
                { status: 400 }
            );
        }


        user.isVerified = true;
        user.verifyCode = undefined;
        user.verifyCodeExpiry = undefined;

        await user.save();

        return NextResponse.json(
            {
                success: true,
                message: "Account verified successfully",
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Verify code error:", error);
        return NextResponse.json(
            { success: false, message: "Error verifying account" },
            { status: 500 }
        );
    }
}