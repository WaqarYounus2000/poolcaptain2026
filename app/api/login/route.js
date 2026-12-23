import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    // =====================================
    // VALIDATION
    // =====================================

    if (!email?.trim() || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter your email and password.",
        },
        { status: 400 }
      );
    }

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing.");

      return NextResponse.json(
        {
          success: false,
          message: "Authentication configuration error.",
        },
        { status: 500 }
      );
    }

    // =====================================
    // DATABASE CONNECTION
    // =====================================

    await connectDB();

    const user = await User.findOne({
      email: email.trim(),
    });

    // =====================================
    // USER VALIDATION
    // =====================================

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email address or password.",
        },
        { status: 401 }
      );
    }

    // =====================================
    // PASSWORD VALIDATION
    // =====================================

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email address or password.",
        },
        { status: 401 }
      );
    }

    // =====================================
    // JWT TOKEN - 5 MINUTES
    // =====================================

    const token = jwt.sign(
      {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "5m",
      }
    );

    // =====================================
    // SUCCESS RESPONSE
    // =====================================

    const response = NextResponse.json(
      {
        success: true,
        message: `Welcome ${user.email}`,
        user: {
          id: user._id.toString(),
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 }
    );

    // =====================================
    // HTTP-ONLY COOKIE - 5 MINUTES
    // =====================================

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 5,
    });

    return response;

  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process login. Please try again.",
      },
      { status: 500 }
    );
  }
}