import { NextRequest, NextResponse } from "next/server";
import { MOCK_TESTS } from "@/lib/seedData";
import { getSessionUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { MockTestResult } from "@/models/MockTestResult";

export async function GET() {
  const session = await getSessionUser();
  let results: unknown[] = [];

  if (session) {
    try {
      await connectDB();
      results = await MockTestResult.find({ userId: session.userId })
        .sort({ createdAt: -1 })
        .limit(10)
        .lean();
    } catch {
      results = [];
    }
  }

  return NextResponse.json({ tests: MOCK_TESTS, results });
}

export async function POST(req: NextRequest) {
  const session = await getSessionUser();
  const body = await req.json();
  const { testId, answers } = body as {
    testId: string;
    answers: Record<string, number>;
  };

  const test = MOCK_TESTS.find((t) => t.id === testId);
  if (!test) {
    return NextResponse.json({ error: "Mock test not found." }, { status: 404 });
  }

  let score = 0;
  for (const q of test.questions) {
    if (answers?.[q.id] === q.correctIndex) {
      score++;
    }
  }
  const total = test.questions.length;
  const percentage = Math.round((score / total) * 100);

  if (session) {
    try {
      await connectDB();
      await MockTestResult.create({
        userId: session.userId,
        testId: test.id,
        testTitle: test.title,
        score,
        total,
        percentage,
      });
    } catch (error) {
      console.error("Failed to save mock test result:", error);
    }
  }

  return NextResponse.json({
    testId: test.id,
    testTitle: test.title,
    score,
    total,
    percentage,
    saved: Boolean(session),
  });
}
