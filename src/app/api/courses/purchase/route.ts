import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Purchase } from "@/models/Purchase";
import { User } from "@/models/User";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ purchasedSlugs: [], purchases: [] });
  }

  try {
    await connectDB();
    const purchases = await Purchase.find({
      userId: session.userId,
      status: "paid",
    })
      .sort({ createdAt: -1 })
      .lean();

    const purchasedSlugs = purchases.map((p) => p.courseSlug);
    return NextResponse.json({ purchasedSlugs, purchases });
  } catch (error) {
    console.error("Purchase GET error:", error);
    return NextResponse.json({ purchasedSlugs: [], purchases: [] });
  }
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json(
      { error: "Please login first to purchase this program." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const courseSlug = String(body.courseSlug || "").trim();
    const itemTitle = String(body.itemTitle || "").trim();
    const amount = Number(body.amount || 0);
    const paymentMethod = String(body.paymentMethod || "UPI").trim();

    if (!courseSlug || !itemTitle || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid course or payment details." },
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await Purchase.findOne({
      userId: session.userId,
      courseSlug,
    });

    if (!existing) {
      await Purchase.create({
        userId: session.userId,
        courseSlug,
        itemTitle,
        amount,
        paymentMethod,
        transactionId: `GFC-${Date.now().toString(36).toUpperCase()}`,
        status: "paid",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      session.userId,
      { $addToSet: { enrolledCourses: courseSlug } },
      { new: true }
    )
      .select("-passwordHash")
      .lean();

    return NextResponse.json({
      success: true,
      courseSlug,
      enrolledCourses: updatedUser?.enrolledCourses || [courseSlug],
    });
  } catch (error) {
    console.error("Purchase POST error:", error);
    return NextResponse.json(
      { error: "Purchase failed. Please ensure MongoDB is running." },
      { status: 500 }
    );
  }
}
