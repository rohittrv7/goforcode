"use client";

import React from "react";

const LOCAL_COMPANIES = [
  "Talentrise Technokrate",
  "Satya Sattelite",
  "RT Tech Solutions",
  "Dzone India",
  "GoForCode Labs",
  "Patna Tech Hub",
  "IndiStack Studio",
  "Noida Web Works",
];

const STATS = [
  { value: "1,200+", label: "Students Trained", accent: "text-primary" },
  { value: "100%", label: "Project-Based Learning", accent: "text-accent" },
  { value: "4.9/5", label: "Learner Rating", accent: "text-emerald-400" },
  { value: "25+", label: "Hiring Partners", accent: "text-sky-400" },
];

export function PlacementMarquee() {
  return (
    <section className="border-y border-border/60 bg-secondary/20 py-14 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Our Hiring &amp; Placement Partner Companies
        </p>

        <div className="relative overflow-hidden py-2">
          <div className="animate-marquee flex items-center gap-6">
            {[...LOCAL_COMPANIES, ...LOCAL_COMPANIES].map((company, idx) => (
              <div
                key={`${company}-${idx}`}
                className="flex h-12 min-w-[190px] items-center justify-center rounded-xl border border-border/70 bg-card/70 px-6 text-sm font-bold tracking-wide text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
              >
                {company}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="codehelp-card p-5 text-center hover:border-primary/40"
            >
              <div className={`text-2xl sm:text-3xl font-extrabold font-heading ${stat.accent}`}>
                {stat.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
