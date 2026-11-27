"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  GraduationCap,
  Timer,
  Trophy,
} from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { SEED_COURSES } from "@/lib/catalogData";

export default function DashboardOverviewPage() {
  const { user } = useAuth();
  const [progressMap, setProgressMap] = useState<Record<string, string[]>>({});

  useEffect(() => {
    fetch("/api/progress", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.progress) setProgressMap(d.progress);
      })
      .catch(() => {});
  }, [user]);

  const totalCompleted = Object.values(progressMap).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/15 via-card to-accent/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading">
            Welcome{user ? `, ${user.name}` : " to GoForCode"}!
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {user
              ? "Your 3 Months AI Web Development progress is synced live with MongoDB."
              : "Explore the 3 Months AI Web Development curriculum, sheet progress, and mock tests."}
          </p>
        </div>
        <Link
          href="/dashboard/core-subjects"
          className="inline-flex items-center gap-2 rounded-xl codehelp-gradient px-5 py-3 text-sm font-semibold text-white shadow-lg shrink-0"
        >
          Continue Learning
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="codehelp-card p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold">{totalCompleted}</div>
            <div className="text-xs text-muted-foreground">Lessons Completed</div>
          </div>
        </div>

        <div className="codehelp-card p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold">{user?.streak ?? 1} Day</div>
            <div className="text-xs text-muted-foreground">Current Streak</div>
          </div>
        </div>

        <div className="codehelp-card p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold">{SEED_COURSES.length}</div>
            <div className="text-xs text-muted-foreground">Available Tracks</div>
          </div>
        </div>

        <div className="codehelp-card p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold">Buildathon #1</div>
            <div className="text-xs text-muted-foreground">Live Contest</div>
          </div>
        </div>
      </div>

      {/* Quick Access */}
      <div>
        <h2 className="mb-4 text-lg font-bold font-heading">Quick Access</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Link
            href="/dashboard/core-subjects"
            className="codehelp-card p-5 hover:border-primary/50 group"
          >
            <BookOpen className="h-6 w-6 text-primary mb-3" />
            <h3 className="font-bold font-heading group-hover:text-primary transition-colors">
              3 Months AI Web Development
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Interactive 12-week curriculum &amp; MongoDB-synced sheet progress.
            </p>
          </Link>

          <Link
            href="/dashboard/courses"
            className="codehelp-card p-5 hover:border-primary/50 group"
          >
            <GraduationCap className="h-6 w-6 text-accent mb-3" />
            <h3 className="font-bold font-heading group-hover:text-primary transition-colors">
              Courses &amp; AI Internships
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Flagship 3 Months AI Web Dev (₹2,999) + 1/2/3 Month Internships.
            </p>
          </Link>

          <Link
            href="/dashboard/mock-test"
            className="codehelp-card p-5 hover:border-primary/50 group"
          >
            <Timer className="h-6 w-6 text-emerald-400 mb-3" />
            <h3 className="font-bold font-heading group-hover:text-primary transition-colors">
              AI Web Mock Tests
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Timed MCQ sprints for Next.js 15, MongoDB &amp; AI Engineering.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
