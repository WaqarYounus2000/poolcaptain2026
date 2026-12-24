
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import jwt from "jsonwebtoken";
import { s3 } from "@/lib/aws";

export async function POST(req) {
  try {
    // AUTHENTICATION
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized access" },
        { status: 401 }
      );
    }

    if (!process.env.JWT_SECRET) {
      return NextResponse.json(
        { success: false, message: "Server configuration error" },
        { status: 500 }
      );
    }

    try {
      jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid or expired session" },
        { status: 401 }
      );
    }

    // FILE INFORMATION
    const { fileName, fileType, folder } = await req.json();

    if (!fileName || !fileType) {
      return NextResponse.json(
        { success: false, message: "File information missing" },
        { status: 400 }
      );
    }

    // ALLOWED FILE TYPES
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "video/mp4",
      "video/webm",
      "video/quicktime",
    ];

    if (!allowedTypes.includes(fileType)) {
      return NextResponse.json(
        { success: false, message: "File type not allowed" },
        { status: 400 }
      );
    }

    // ONLY ALLOW THE THUMBNAILS FOLDER
    if (folder && folder !== "thumbnails") {
      return NextResponse.json(
        { success: false, message: "Invalid upload folder" },
        { status: 400 }
      );
    }

    if (folder === "thumbnails" && fileType !== "image/webp") {
      return NextResponse.json(
        { success: false, message: "Only WebP thumbnails are allowed" },
        { status: 400 }
      );
    }

    // SAFE FILE NAME
    const safeName = fileName
      .replace(/\\/g, "-")
      .replace(/\//g, "-")
      .replace(/[^a-zA-Z0-9._-]/g, "-");

    // GENERATE S3 KEY
    const key = folder === "thumbnails"
      ? `thumbnails/${safeName}`
      : `${Date.now()}-${safeName}`;

    // GENERATE PRESIGNED URL
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: key,
      ContentType: fileType,
    });

    const uploadUrl = await getSignedUrl(s3, command, {
      expiresIn: 300,
    });

    const fileUrl =
      `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key
        .split("/")
        .map(encodeURIComponent)
        .join("/")}`;

    return NextResponse.json({
      success: true,
      uploadUrl,
      url: fileUrl,
      key,
    });

  } catch (error) {
    console.error("PRESIGNED URL ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to prepare file upload",
      },
      { status: 500 }
    );
  }
}
