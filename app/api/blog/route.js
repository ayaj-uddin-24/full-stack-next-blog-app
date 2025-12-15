import connectDB from "@/lib/config/db";
import { NextResponse } from "next/server";
import blogModel from "@/lib/models/blogModel.js";
import dotenv from "dotenv";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();

// Cloudinary Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Database connection
async function loadDB() {
  await connectDB();
}

// Helper function to upload image to Cloudinary
async function uploadToCloudinary(file) {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "blog-images",
        resource_type: "auto",
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    uploadStream.end(buffer);
  });
}

// Helper function to delete image from Cloudinary
async function deleteFromCloudinary(imageUrl) {
  try {
    const urlParts = imageUrl.split("/");
    const fileWithExt = urlParts[urlParts.length - 1];
    const publicId = `blog-images/${fileWithExt.split(".")[0]}`;

    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error("Error deleting from Cloudinary:", error);
  }
}

// GET Method
export async function GET() {
  try {
    await loadDB();
    const blogData = await blogModel.find({});
    return NextResponse.json({ success: true, blogData }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// POST Method
export async function POST(request) {
  try {
    await loadDB();
    const formData = await request.formData();
    const image = formData.get("image");

    if (!image) {
      return NextResponse.json(
        { success: false, message: "Image is required" },
        { status: 400 }
      );
    }

    // Upload image to Cloudinary
    const uploadResult = await uploadToCloudinary(image);

    const blogData = {
      title: formData.get("title"),
      description: formData.get("description"),
      category: formData.get("category"),
      author: formData.get("author"),
      image: uploadResult.secure_url,
      authorImage: formData.get("authorImage"),
    };

    await blogModel.create(blogData);

    return NextResponse.json(
      { success: true, message: "Blog Added" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// DELETE Method
export async function DELETE(request) {
  try {
    await loadDB();
    const id = await request.nextUrl.searchParams.get("id");
    const blog = await blogModel.findById(id);

    if (!blog) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    // Delete image from Cloudinary
    if (blog.image) {
      await deleteFromCloudinary(blog.image);
    }

    await blogModel.findByIdAndDelete(id);

    return NextResponse.json(
      { success: true, message: "Blog Deleted" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
