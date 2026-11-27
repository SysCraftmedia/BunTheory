import { SendVerificationEmail } from "@/src/helpers/sendVerficationEmail";
import dbConnect from "@/src/library/dbConnect";
import UserModel from "@/src/model/userModel";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  await dbConnect();

  try {
    const { username, email, password, Fullname } = await request.json();

  
    if (!username || !email || !password || !Fullname) {
      return Response.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    
    if (password.length < 8) {
      return Response.json(
        { success: false, message: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }
    if (!/[A-Z]/.test(password)) {
      return Response.json(
        { success: false, message: "Password must contain at least one uppercase letter" },
        { status: 400 }
      );
    }
    if (!/[\d\W_]/.test(password)) {
      return Response.json(
        { success: false, message: "Password must contain at least one number or symbol" },
        { status: 400 }
      );
    }

  
    const existingVerifiedUsername = await UserModel.findOne({
      username,
      isVerified: true,
    });

    if (existingVerifiedUsername) {
      return Response.json(
        { success: false, message: "Username already exists" },
        { status: 400 }
      );
    }

    const existingUserByEmail = await UserModel.findOne({ email });
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    if (existingUserByEmail) {
      if (existingUserByEmail.isVerified) {
        return Response.json(
          { success: false, message: "Email already exists" },
          { status: 400 }
        );
      } else {
     
        const hashedPassword = await bcrypt.hash(password, 10);
        existingUserByEmail.password = hashedPassword;
        existingUserByEmail.verifyCode = verifyCode;
        existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000);
        existingUserByEmail.Fullname = Fullname; // update name too
        await existingUserByEmail.save();
      }
    } else {
      
      const hashedPassword = await bcrypt.hash(password, 10);
      const expiryDate = new Date();
      expiryDate.setHours(expiryDate.getHours() + 1);

      const newUser = new UserModel({
        username,
        email,
        Fullname,
        password: hashedPassword,
        verifyCode,
        verifyCodeExpiry: expiryDate,
        isVerified: false,
        role: "customer",
      });

      await newUser.save();
    }

    
    const emailResponse = await SendVerificationEmail(email, username, verifyCode);

    if (!emailResponse.success) {
      return Response.json(
        { success: false, message: emailResponse.message },
        { status: 500 }
      );
    }

    return Response.json(
      {
        success: true,
        message: "User registered successfully. Please verify your account.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error registering user:", error);
    return Response.json(
      { success: false, message: "Error registering user" },
      { status: 500 }
    );
  }
}