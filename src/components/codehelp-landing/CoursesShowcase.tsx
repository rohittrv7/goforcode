"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, stagger } from "animejs";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Lock,
  Sparkles,
} from "lucide-react";
import { INTERNSHIPS, SEED_COURSES } from "@/lib/catalogData";
import { useAuth } from "@/components/providers/AuthProvider";
import {
  PurchaseModal,
  type PurchaseItem,
} from "@/components/checkout/PurchaseModal";

export function CoursesShowcase() {
  const { user } = useAuth();
  const sectionRef = useRef<HTMLElement>(null);
  const [purchaseItem, setPurchaseItem] = useState<PurchaseItem | null>(null);

  const flagship = SEED_COURSES[0];
  const isFlagshipUnlocked = Boolean(
    user?.enrolledCourses?.includes(flagship.slug)
  );

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    animate(root.querySelectorAll(".showcase-card"), {
      translateY: [24, 0],
      opacity: [0, 1],
      duration: 700,
      delay: stagger(100),
      ease: "outExpo",
    });
  }, []);

  const totalLessons = flagship.modules.reduce(
    (acc, m) => acc + m.items.length,
    0
  );

  return (
    <section ref={sectionRef} id="courses" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Flagship Banner Showcase */}
        <div>
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Flagship Cohort
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold font-heading">
                3 Months{" "}
                <span className="codehelp-text-gradient">
                  AI Web Development
                </span>
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 self-start sm:self-auto">
              Live + Recorded • MongoDB Synced
            </span>
          </div>

          <div className="showcase-card relative overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-br from-card via-card to-primary/15 p-6 sm:p-10 shadow-2xl codehelp-glow">
            <div className="grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-lg bg-primary/20 px-3 py-1 text-xs font-bold text-primary">
                    {flagship.category}
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400">
                    {flagship.badge}
                  </span>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                    {flagship.level}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-extrabold font-heading">
                  {flagship.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
                  {flagship.subtitle}
                </p>

                <div className="grid gap-3 sm:grid-cols-3 pt-1">
                  {flagship.modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="rounded-xl border border-border/80 bg-background/70 p-3.5 text-xs"
                    >
                      <div className="font-semibold text-foreground line-clamp-1">
                        {mod.title}
                      </div>
                      <div className="mt-1 text-muted-foreground">
                        {mod.items.length} Interactive Lessons
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-primary" />
                    3 Months Complete Roadmap
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    4 Days/Week (3 Days Coding + 1 Day Communication)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-sky-400" />
                    {totalLessons} Lessons &amp; Progress Sheet
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-border bg-background/85 p-6 space-y-4 text-center lg:text-left backdrop-blur-md">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Complete 3-Month Access
                </div>
                <div className="flex items-baseline justify-center lg:justify-start gap-2.5">
                  <span className="text-4xl font-extrabold font-heading text-foreground">
                    ₹{flagship.price}
                  </span>
                  {flagship.originalPrice && (
                    <span className="text-base text-muted-foreground line-through">
                      ₹{flagship.originalPrice}
                    </span>
                  )}
                </div>

                {isFlagshipUnlocked ? (
                  <Link
                    href="/dashboard/core-subjects"
                    className="flex w-full items-center justify-center gap-2 rounded-xl codehelp-gradient py-3.5 text-sm font-semibold text-white shadow-lg"
                  >
                    Open Unlocked Course
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <button
                    onClick={() =>
                      setPurchaseItem({
                        slug: flagship.slug,
                        title: flagship.title,
                        price: flagship.price,
                        originalPrice: flagship.originalPrice,
                      })
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-xl codehelp-gradient py-3.5 text-sm font-semibold text-white shadow-lg hover:opacity-95 transition-opacity"
                  >
                    <Lock className="h-4 w-4" />
                    Buy &amp; Unlock Now — ₹{flagship.price}
                  </button>
                )}

                <Link
                  href="/dashboard/core-subjects"
                  className="block w-full rounded-xl border border-border py-2.5 text-center text-xs font-semibold hover:bg-secondary transition-colors"
                >
                  Preview Syllabus
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* AI Web Development Internships */}
        <div id="internships">
          <div className="mb-10 text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
              <Briefcase className="h-3.5 w-3.5" />
              Industry-Ready Internship Tracks
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold font-heading">
              AI Web Development{" "}
              <span className="codehelp-text-gradient">Internships</span>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
              Pick 1, 2, or 3 months of real-world AI Web Development internship
              experience with verified certification.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {INTERNSHIPS.map((intern) => {
              const isUnlocked = Boolean(
                user?.enrolledCourses?.includes(intern.id)
              );

              return (
                <div
                  key={intern.id}
                  className="showcase-card codehelp-card flex flex-col justify-between p-6 hover:border-primary/50 hover:-translate-y-1.5"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="rounded-lg bg-primary/15 px-3 py-1 text-xs font-bold text-primary">
                        {intern.duration}
                      </span>
                      {intern.badge && (
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                          {intern.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold font-heading leading-snug">
                      {intern.title}
                    </h3>

                    <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-muted-foreground">
                      {intern.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold">
                        ₹{intern.price}
                      </span>
                      <span className="text-xs text-muted-foreground line-through">
                        ₹{intern.originalPrice}
                      </span>
                    </div>

                    {isUnlocked ? (
                      <span className="rounded-xl bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-400">
                        Enrolled ✓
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
                        className="inline-flex items-center gap-1.5 rounded-xl codehelp-gradient px-4 py-2.5 text-xs font-semibold text-white hover:opacity-95 transition-opacity"
                      >
                        Enroll ₹{intern.price}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <PurchaseModal
        open={Boolean(purchaseItem)}
        onClose={() => setPurchaseItem(null)}
        item={purchaseItem}
      />
    </section>
  );
}
