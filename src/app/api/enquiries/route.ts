import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Enquiry } from "@/models/Enquiry";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const course = String(body.course || "Supreme DSA + Web Dev").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      course,
      message,
    });

    return NextResponse.json(
      { success: true, id: enquiry._id.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry POST error:", error);
    return NextResponse.json(
      { error: "Could not save enquiry. Please try again." },
      { status: 500 }
    );
  }
}
