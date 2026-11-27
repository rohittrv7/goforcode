"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lock,
  Sparkles,
} from "lucide-react";
import { INTERNSHIPS, SEED_COURSES, type SeedCourse } from "@/lib/catalogData";
import { useAuth } from "@/components/providers/AuthProvider";
import {
  PurchaseModal,
  type PurchaseItem,
} from "@/components/checkout/PurchaseModal";

export default function CoursesPage() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<SeedCourse[]>(SEED_COURSES);
  const [purchaseItem, setPurchaseItem] = useState<PurchaseItem | null>(null);

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.courses) && d.courses.length > 0) {
          setCourses(d.courses);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading">
          Courses &amp; AI Internships
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Purchase a program to unlock full video lectures, code snippets, and
          MongoDB-synced progress.
        </p>
      </div>

      {/* Main Course */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          const totalLessons = course.modules.reduce(
            (sum, m) => sum + m.items.length,
            0
          );
          const isUnlocked =
            course.isFree ||
            Boolean(user?.enrolledCourses?.includes(course.slug));

          return (
            <div
              key={course.slug}
              className="codehelp-card flex flex-col justify-between p-6 hover:border-primary/50"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
                    {course.category}
                  </span>
                  {isUnlocked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      PURCHASED
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-400">
                      <Lock className="h-3 w-3" />
                      LOCKED
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold font-heading">{course.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {course.subtitle}
                </p>

                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5 text-primary" />
                    {course.modules.length} Modules
                  </span>
                  <span className="flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                    {totalLessons} Items
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-extrabold">₹{course.price}</span>
                  {course.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">
                      ₹{course.originalPrice}
                    </span>
                  )}
                </div>

                {isUnlocked ? (
                  <Link
                    href={`/dashboard/core-subjects?subject=${course.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl codehelp-gradient px-4 py-2 text-xs font-semibold text-white"
                  >
                    Open Content
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <button
                    onClick={() =>
                      setPurchaseItem({
                        slug: course.slug,
                        title: course.title,
                        price: course.price,
                        originalPrice: course.originalPrice,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/30 transition-colors"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Buy to Unlock
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Internship Programs */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold font-heading">
          AI Web Development Internships
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {INTERNSHIPS.map((intern) => {
            const isUnlocked = Boolean(
              user?.enrolledCourses?.includes(intern.id)
            );
            return (
              <div
                key={intern.id}
                className="codehelp-card flex flex-col justify-between p-6"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-lg bg-accent/15 px-2.5 py-1 text-xs font-semibold text-accent">
                      {intern.duration}
                    </span>
                    {isUnlocked ? (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                        ENROLLED ✓
                      </span>
                    ) : (
                      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-bold text-muted-foreground">
                        {intern.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold font-heading">
                    {intern.title}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                    {intern.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-extrabold">₹{intern.price}</span>
                    <span className="text-xs text-muted-foreground line-through">
                      ₹{intern.originalPrice}
                    </span>
                  </div>
                  {isUnlocked ? (
                    <span className="text-xs font-semibold text-emerald-400">
                      Active Track ✓
                    </span>
                  ) : (
                    <button
                      onClick={() =>
                        setPurchaseItem({
                          slug: intern.id,
                          title: intern.title,
                          price: intern.price,
                          originalPrice: intern.originalPrice,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl codehelp-gradient px-4 py-2 text-xs font-semibold text-white"
                    >
                      Enroll ₹{intern.price}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <PurchaseModal
        open={Boolean(purchaseItem)}
        onClose={() => setPurchaseItem(null)}
        item={purchaseItem}
      />
    </div>
  );
}
