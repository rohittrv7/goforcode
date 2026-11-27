"use client";

import React from "react";
import {
  BookCheck,
  Code2,
  Cpu,
  Database,
  Flame,
  Trophy,
  Github,
  ExternalLink,
} from "lucide-react";

const FEATURES = [
  {
    icon: Code2,
    title: "3 Months AI Web Curriculum",
    desc: "Step-by-step modules from React 19 & Tailwind v4 to Next.js 15, MongoDB, and AI Agents.",
  },
  {
    icon: Cpu,
    title: "Hands-On AI Internships",
    desc: "1, 2, and 3-month internship tracks where you ship real production apps with code reviews.",
  },
  {
    icon: BookCheck,
    title: "Interactive Sheet Progress",
    desc: "Check off lessons, watch lectures, copy code snippets, and track completion percentage live.",
  },
  {
    icon: Trophy,
    title: "Timed Mock Tests & Contests",
    desc: "Validate your Next.js, MongoDB, and AI engineering skills with instant MCQ grading.",
  },
  {
    icon: Database,
    title: "MongoDB Cloud Persistence",
    desc: "Every completed lesson, enquiry, and mock test result is securely stored in MongoDB.",
  },
  {
    icon: Flame,
    title: "Persistent Cookie Sessions",
    desc: "Log in once and stay signed in across refreshes via secure httpOnly JWT cookies.",
  },
];

export function WhyCodeHelp() {
  return (
    <section
      id="why-goforcode"
      className="py-16 sm:py-20 bg-secondary/15 border-t border-border/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12 sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Why GoForCode
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold font-heading">
            Built For{" "}
            <span className="codehelp-text-gradient">Modern Developers</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Learn by building real full-stack AI applications instead of
            watching endless theory.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="codehelp-card p-6 hover:border-primary/40"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold font-heading">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/10 via-card to-accent/10 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl codehelp-gradient text-xl font-extrabold text-white shadow-lg">
              R
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                Developed By
              </div>
              <h3 className="text-xl font-bold font-heading">
                Rohit (@rohittrv7)
              </h3>
              <p className="text-sm text-muted-foreground">
                Full-Stack Next.js, MongoDB &amp; Anime.js Platform — GoForCode
              </p>
            </div>
          </div>

          <a
            href="https://github.com/rohittrv7"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold hover:border-primary hover:text-primary transition-colors shrink-0"
          >
            <Github className="h-4 w-4" />
            github.com/rohittrv7
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
