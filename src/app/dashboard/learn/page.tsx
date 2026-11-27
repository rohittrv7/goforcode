"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Cpu, Database, Globe } from "lucide-react";

const TRACKS = [
  {
    title: "Month 1: Web Foundations & React 19",
    desc: "Internet, HTTP, Semantic HTML5, Tailwind CSS v4, TypeScript & Anime.js animations.",
    href: "/dashboard/core-subjects?subject=3-months-ai-web-development",
    icon: Globe,
    badge: "Month 1",
  },
  {
    title: "Month 2: Next.js 15 Full-Stack & MongoDB",
    desc: "App Router, Server Components, REST APIs, httpOnly Cookie Auth & Mongoose.",
    href: "/dashboard/core-subjects?subject=3-months-ai-web-development",
    icon: Database,
    badge: "Month 2",
  },
  {
    title: "Month 3: AI Web Engineering & RAG",
    desc: "LLM Streaming APIs, MongoDB Vector Search, AI Agents & Production Deployment.",
    href: "/dashboard/core-subjects?subject=3-months-ai-web-development",
    icon: Cpu,
    badge: "Month 3",
  },
  {
    title: "AI Web Development Mock Tests",
    desc: "Verify your Next.js, MongoDB & AI Engineering readiness with timed quizzes.",
    href: "/dashboard/mock-test",
    icon: Code2,
    badge: "Practice",
  },
];

export default function LearnPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading">
          Guided Learning Paths
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Follow step-by-step roadmaps designed to get you placement-ready.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {TRACKS.map((track) => (
          <div
            key={track.title}
            className="codehelp-card p-6 flex flex-col justify-between hover:border-primary/50"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <track.icon className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
                  {track.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold font-heading">{track.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{track.desc}</p>
            </div>

            <div className="mt-6">
              <Link
                href={track.href}
                className="inline-flex items-center gap-2 rounded-xl codehelp-gradient px-4 py-2.5 text-xs font-semibold text-white"
              >
                Start Roadmap
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
