"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Clock, Loader2, Play, Trophy } from "lucide-react";
import { toast } from "sonner";
import type { MockTest } from "@/lib/catalogData";

interface SavedResult {
  _id: string;
  testTitle: string;
  score: number;
  total: number;
  percentage: number;
  createdAt: string;
}

export default function MockTestPage() {
  const [tests, setTests] = useState<MockTest[]>([]);
  const [results, setResults] = useState<SavedResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTest, setActiveTest] = useState<MockTest | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedScore, setSubmittedScore] = useState<{
    score: number;
    total: number;
    percentage: number;
  } | null>(null);

  const loadData = () => {
    fetch("/api/mock-tests", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        setTests(d.tests || []);
        setResults(d.results || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const submitTest = async () => {
    if (!activeTest) return;
    const res = await fetch("/api/mock-tests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ testId: activeTest.id, answers }),
    });
    const data = await res.json();
    if (res.ok) {
      setSubmittedScore({
        score: data.score,
        total: data.total,
        percentage: data.percentage,
      });
      toast.success(`Scored ${data.score}/${data.total} (${data.percentage}%)`);
      loadData();
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (activeTest) {
    return (
      <div className="max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold font-heading">
              {activeTest.title}
            </h1>
            <p className="text-xs text-muted-foreground">
              {activeTest.questions.length} Questions • {activeTest.durationMinutes} mins
            </p>
          </div>
          <button
            onClick={() => {
              setActiveTest(null);
              setAnswers({});
              setSubmittedScore(null);
            }}
            className="rounded-xl border border-border px-3.5 py-2 text-xs font-semibold hover:bg-secondary"
          >
            Back to Tests
          </button>
        </div>

        {submittedScore && (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trophy className="h-7 w-7 text-emerald-400" />
              <div>
                <div className="text-lg font-bold">
                  Score: {submittedScore.score} / {submittedScore.total} (
                  {submittedScore.percentage}%)
                </div>
                <div className="text-xs text-muted-foreground">
                  Review explanations below.
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {activeTest.questions.map((q, idx) => (
            <div key={q.id} className="codehelp-card p-5 space-y-3">
              <div className="font-semibold text-sm sm:text-base">
                {idx + 1}. {q.question}
              </div>
              <div className="grid gap-2">
                {q.options.map((opt, optIdx) => {
                  const selected = answers[q.id] === optIdx;
                  const isCorrect = q.correctIndex === optIdx;
                  let style =
                    "border-border bg-background/60 hover:border-primary/50";
                  if (submittedScore) {
                    if (isCorrect) {
                      style = "border-emerald-500 bg-emerald-500/15 text-emerald-300";
                    } else if (selected && !isCorrect) {
                      style = "border-rose-500 bg-rose-500/15 text-rose-300";
                    }
                  } else if (selected) {
                    style = "border-primary bg-primary/15 text-primary";
                  }

                  return (
                    <button
                      key={opt}
                      disabled={Boolean(submittedScore)}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`rounded-xl border px-4 py-2.5 text-left text-sm transition-colors ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submittedScore && (
                <p className="text-xs text-muted-foreground pt-1">
                  <strong className="text-foreground">Explanation:</strong>{" "}
                  {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        {!submittedScore && (
          <button
            onClick={submitTest}
            className="rounded-xl codehelp-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg"
          >
            Submit Mock Test
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading">
          Placement Mock Tests
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Test your Core CS, DSA, and Full-Stack knowledge with instant scoring.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {tests.map((test) => (
          <div
            key={test.id}
            className="codehelp-card p-6 flex flex-col justify-between"
          >
            <div>
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="rounded-lg bg-primary/15 px-2.5 py-1 font-semibold text-primary">
                  {test.category}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {test.durationMinutes} mins
                </span>
              </div>
              <h3 className="text-lg font-bold font-heading">{test.title}</h3>
              <p className="mt-2 text-xs text-muted-foreground">
                {test.questions.length} MCQs • Difficulty: {test.difficulty}
              </p>
            </div>

            <button
              onClick={() => setActiveTest(test)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl codehelp-gradient py-2.5 text-xs font-semibold text-white"
            >
              <Play className="h-3.5 w-3.5" />
              Start Test
            </button>
          </div>
        ))}
      </div>

      {results.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-bold font-heading">Your Recent Attempts</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => (
              <div
                key={r._id}
                className="codehelp-card p-4 flex items-center justify-between"
              >
                <div>
                  <div className="text-sm font-semibold">{r.testTitle}</div>
                  <div className="text-xs text-muted-foreground">
                    Score: {r.score}/{r.total}
                  </div>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {r.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
