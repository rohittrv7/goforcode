import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Course } from "@/models/Course";
import { ensureCoursesSeeded, SEED_COURSES } from "@/lib/seedData";

export async function GET(req: NextRequest) {
  const kind = req.nextUrl.searchParams.get("kind");

  try {
    await connectDB();
    await ensureCoursesSeeded();

    const query = kind ? { kind } : {};
    const courses = await Course.find(query).sort({ order: 1 }).lean();
    return NextResponse.json({ courses, source: "mongodb" });
  } catch {
    const filtered = kind
      ? SEED_COURSES.filter((c) => c.kind === kind)
      : SEED_COURSES;
    return NextResponse.json({ courses: filtered, source: "fallback" });
  }
}
