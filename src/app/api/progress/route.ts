import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Progress } from "@/models/Progress";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ progress: {} });
  }

  try {
    await connectDB();
    const docs = await Progress.find({ userId: session.userId }).lean();
    const progressMap: Record<string, string[]> = {};
    for (const doc of docs) {
      progressMap[doc.courseSlug] = doc.completedItemIds;
    }
    return NextResponse.json({ progress: progressMap });
  } catch (error) {
    console.error("Progress GET error:", error);
    return NextResponse.json({ progress: {} });
  }
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json(
      { error: "Please sign in to save your progress." },
      { status: 401 }
    );
  }

  try {
    const { courseSlug, itemId } = await req.json();
    if (!courseSlug || !itemId) {
      return NextResponse.json(
        { error: "courseSlug and itemId are required." },
        { status: 400 }
      );
    }

    await connectDB();

    let doc = await Progress.findOne({
      userId: session.userId,
      courseSlug,
    });

    if (!doc) {
      doc = await Progress.create({
        userId: session.userId,
        courseSlug,
        completedItemIds: [itemId],
      });
    } else {
      const exists = doc.completedItemIds.includes(itemId);
      if (exists) {
        doc.completedItemIds = doc.completedItemIds.filter((id) => id !== itemId);
      } else {
        doc.completedItemIds.push(itemId);
      }
      await doc.save();
    }

    return NextResponse.json({
      courseSlug,
      completedItemIds: doc.completedItemIds,
    });
  } catch (error) {
    console.error("Progress POST error:", error);
    return NextResponse.json(
      { error: "Failed to update progress in MongoDB." },
      { status: 500 }
    );
  }
}
