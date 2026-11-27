"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import {
  Award,
  CalendarDays,
  CheckCircle2,
  Code2,
  Cpu,
  Laptop,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import {
  PurchaseModal,
  type PurchaseItem,
} from "@/components/checkout/PurchaseModal";

const INSTALLMENTS = [
  {
    name: "1st Installment (Part 1)",
    timeline: "At Admission",
    amount: 499,
    highlight: true,
    status: "Active",
  },
  {
    name: "1st Installment (Part 2)",
    timeline: "At Admission",
    amount: 500,
    highlight: false,
    status: "Active",
  },
  {
    name: "2nd Installment",
    timeline: "Month 2",
    amount: 1000,
    highlight: false,
    status: "Active",
  },
  {
    name: "3rd Installment",
    timeline: "Month 3",
    amount: 1000,
    highlight: false,
    status: "Active",
  },
];

export function FeeStructureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [purchaseItem, setPurchaseItem] = useState<PurchaseItem | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    animate(root.querySelectorAll(".fee-row"), {
      translateX: [-16, 0],
      opacity: [0, 1],
      duration: 600,
      delay: stagger(90),
      ease: "outExpo",
    });

    animate(root.querySelectorAll(".float-badge"), {
      translateY: [-5, 5],
      duration: 2200,
      direction: "alternate",
      loop: true,
      delay: stagger(200),
      ease: "inOutSine",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="fee-structure"
      className="py-16 sm:py-24 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Brand Pill */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-2xl border border-primary/30 bg-card/90 px-4 py-2 shadow-lg">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg codehelp-gradient text-white">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="text-lg font-extrabold font-heading tracking-tight">
              GoFor<span className="text-primary">Code</span>
            </span>
          </div>
        </div>

        {/* Hero Header Card with Coded Laptop + Floating Badges */}
        <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-[#0b132b] via-[#101c3d] to-[#0b132b] p-6 sm:p-8 text-white shadow-2xl overflow-hidden relative">
          <div className="grid gap-6 sm:grid-cols-12 items-center">
            <div className="sm:col-span-7 space-y-2 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-1 text-[11px] font-semibold text-sky-300">
                <Sparkles className="h-3 w-3" />
                Transparent Fee Breakdown
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-heading leading-tight text-sky-300">
                AI-Driven Web
                <span className="block text-white">Development</span>
              </h2>
              <p className="text-base sm:text-lg font-medium text-slate-300">
                Fee Structure
              </p>
            </div>

            {/* Pure Coded Visual (Laptop + Floating AI / React / {...} Badges) */}
            <div className="sm:col-span-5 flex flex-col items-center justify-center relative py-3">
              <div className="flex items-center gap-3 mb-3">
                <div className="float-badge flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/40 bg-sky-500/20 text-xs font-bold text-sky-200 shadow-lg">
                  <Cpu className="h-4 w-4 mr-0.5" />
                  AI
                </div>
                <div className="float-badge flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/20 text-xs font-bold text-cyan-200 shadow-lg">
                  ⚛
                </div>
                <div className="float-badge flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/40 bg-indigo-500/20 text-xs font-mono font-bold text-indigo-200 shadow-lg">
                  {"{...}"}
                </div>
              </div>

              <div className="relative flex h-24 w-40 flex-col items-center justify-center rounded-xl border border-sky-400/40 bg-[#091024] p-2.5 shadow-[0_0_35px_rgba(56,189,248,0.25)]">
                <Laptop className="h-10 w-10 text-sky-400" />
                <span className="mt-1 font-mono text-[10px] text-sky-300">
                  &lt;/GoForCode&gt;
                </span>
              </div>
              <div className="h-1.5 w-48 rounded-b-xl bg-gradient-to-r from-sky-500/20 via-sky-400/60 to-sky-500/20" />
            </div>
          </div>
        </div>

        {/* Mission Statement Box */}
        <div className="rounded-2xl border border-border bg-card/85 px-6 py-4 text-center shadow-sm">
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Our mission is not just to teach you coding, but to transform you
            into a{" "}
            <span className="font-semibold text-sky-400">
              professional Software Engineer
            </span>
            . Our fee model is directly linked to your success.
          </p>
        </div>

        {/* Total Program Fee Pill */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 text-base sm:text-xl font-extrabold text-white shadow-lg">
            Total Program Fee: ₹2,999
          </div>
        </div>

        {/* Phase 1 Installment Table */}
        <div className="rounded-2xl border border-blue-500/40 bg-card/95 overflow-hidden shadow-xl">
          <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 px-5 py-3.5 text-center">
            <h3 className="text-sm sm:text-lg font-bold text-white font-heading">
              Phase 1: Skill Building (Months 1-3)
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border/70 bg-secondary/40 text-muted-foreground">
                  <th className="px-4 sm:px-6 py-3 font-semibold">Installment</th>
                  <th className="px-4 sm:px-6 py-3 font-semibold">Timeline</th>
                  <th className="px-4 sm:px-6 py-3 font-semibold">Amount</th>
                  <th className="px-4 sm:px-6 py-3 font-semibold text-right">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {INSTALLMENTS.map((row) => (
                  <tr
                    key={row.name}
                    className="fee-row hover:bg-secondary/25 transition-colors"
                  >
                    <td className="px-4 sm:px-6 py-3.5 font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 text-muted-foreground">
                      {row.timeline}
                    </td>
                    <td
                      className={`px-4 sm:px-6 py-3.5 font-bold ${
                        row.highlight ? "text-sky-400" : "text-foreground"
                      }`}
                    >
                      ₹{row.amount.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 px-3 py-0.5 text-[11px] font-bold text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" />
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-border bg-secondary/30 font-bold">
                  <td colSpan={2} className="px-4 sm:px-6 py-4 text-center sm:text-left">
                    Total Paid:
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-base text-sky-400">
                    ₹2,999
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-right">
                    <button
                      onClick={() =>
                        setPurchaseItem({
                          slug: "3-months-ai-web-development",
                          title: "3 Months AI Web Development (1st Installment)",
                          price: 499,
                          originalPrice: 2999,
                        })
                      }
                      className="rounded-xl codehelp-gradient px-3.5 py-2 text-xs font-semibold text-white shadow hover:opacity-95 transition-opacity"
                    >
                      Start at ₹499
                    </button>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Key Highlights Card */}
        <div className="rounded-2xl border border-border bg-card/90 p-6 sm:p-7 space-y-4 shadow-lg">
          <div className="flex items-center gap-2.5 text-base sm:text-lg font-bold font-heading">
            <Lightbulb className="h-5 w-5 text-amber-400" />
            <span>Key Highlights of Our Course:</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-sky-500/30 bg-sky-500/10 p-4">
              <CalendarDays className="h-5 w-5 shrink-0 text-sky-400 mt-0.5" />
              <div className="text-xs sm:text-sm space-y-1">
                <div className="font-bold text-foreground">
                  4 Days / Week Class Schedule (3 + 1 Format)
                </div>
                <p className="text-muted-foreground">
                  <strong className="text-sky-300">3 Days Coding Class</strong>{" "}
                  (Intensive Hands-On Dev) +{" "}
                  <strong className="text-emerald-300">
                    1 Day Communication Class
                  </strong>{" "}
                  (Professional English &amp; Interview Prep).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-border/70 bg-background/60 p-4">
              <Award className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
              <div className="text-xs sm:text-sm">
                <span className="font-bold text-foreground">
                  Certification:
                </span>{" "}
                <span className="text-muted-foreground">
                  Get a 3-month Course Completion Certificate &amp; Placement
                  Support.
                </span>
              </div>
            </div>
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
