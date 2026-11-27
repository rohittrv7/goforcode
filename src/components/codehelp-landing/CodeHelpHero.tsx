"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, stagger } from "animejs";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Github,
  Play,
  Sparkles,
  Terminal,
} from "lucide-react";
import { AuthModal } from "@/components/auth/AuthModal";
import { useAuth } from "@/components/providers/AuthProvider";

export function CodeHelpHero() {
  const { user } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    // Staggered developer hero entrance
    animate(root.querySelectorAll(".hero-stagger"), {
      translateY: [22, 0],
      opacity: [0, 1],
      duration: 700,
      delay: stagger(90),
      ease: "outExpo",
    });

    // Developer terminal code lines reveal
    animate(root.querySelectorAll(".code-line"), {
      translateX: [-16, 0],
      opacity: [0, 1],
      duration: 600,
      delay: stagger(120, { start: 300 }),
      ease: "outQuad",
    });

    // Matrix grid pulse animation (developer aesthetic)
    animate(root.querySelectorAll(".matrix-dot"), {
      scale: [
        { to: 1.4, duration: 600, ease: "inOutSine" },
        { to: 0.85, duration: 800, ease: "inOutSine" },
      ],
      opacity: [
        { to: 0.9, duration: 600 },
        { to: 0.2, duration: 800 },
      ],
      delay: stagger(70, { grid: [8, 4], from: "center" }),
      loop: true,
    });

    // Floating tech stack pills
    animate(root.querySelectorAll(".tech-pill"), {
      translateY: [-4, 4],
      duration: 2000,
      direction: "alternate",
      loop: true,
      delay: stagger(180),
      ease: "inOutSine",
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[740px] -translate-x-1/2 rounded-full bg-primary/15 blur-[130px]" />
      <div className="pointer-events-none absolute top-40 right-0 h-72 w-72 rounded-full bg-accent/15 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>GoForCode • Developed by Rohit (rohittrv7)</span>
            </div>

            <h1 className="hero-stagger text-3xl font-extrabold tracking-tight font-heading sm:text-5xl lg:text-6xl leading-[1.12]">
              Master{" "}
              <span className="codehelp-text-gradient">
                AI Web Development
              </span>{" "}
              &amp; Ship Production Apps
            </h1>

            <p className="hero-stagger max-w-2xl text-sm sm:text-lg text-muted-foreground leading-relaxed">
              Join our flagship <strong>3 Months AI Web Development</strong>{" "}
              cohort or hands-on <strong>AI Web Internships</strong> (1, 2, or 3
              months). Build real Next.js 15, MongoDB, and AI Agent projects with
              live sheet progress tracking.
            </p>

            {/* Floating Tech Stack Pills */}
            <div className="hero-stagger flex flex-wrap gap-2 pt-1">
              {["Next.js 15", "TypeScript", "MongoDB", "AI Agents & RAG", "Anime.js"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="tech-pill inline-flex items-center gap-1.5 rounded-lg border border-border bg-card/80 px-3 py-1 text-xs font-mono text-muted-foreground"
                  >
                    <Cpu className="h-3 w-3 text-primary" />
                    {tech}
                  </span>
                )
              )}
            </div>

            <div className="hero-stagger flex flex-wrap items-center gap-3 pt-2">
              {user ? (
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl codehelp-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-lg codehelp-glow hover:opacity-95 transition-opacity"
                >
                  Open Learning Portal
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button
                  onClick={() => setAuthOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl codehelp-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-lg codehelp-glow hover:opacity-95 transition-opacity"
                >
                  Start 3-Month Cohort
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              <Link
                href="/dashboard/core-subjects"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3.5 text-sm font-semibold hover:bg-secondary transition-colors"
              >
                <Play className="h-4 w-4 text-primary" />
                View Curriculum
              </Link>

              <a
                href="https://github.com/rohittrv7"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border/70 bg-secondary/50 px-4 py-3.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-4 w-4" />
                rohittrv7
              </a>
            </div>

            <div className="hero-stagger flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Persistent Cookie Auth
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                MongoDB Progress Sync
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Internship Certificates
              </span>
            </div>
          </div>

          {/* Right Developer Terminal + Anime.js Matrix */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-card/95 p-4 sm:p-5 shadow-2xl codehelp-glow space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-muted-foreground flex items-center gap-1">
                    <Terminal className="h-3.5 w-3.5 text-primary" />
                    goforcode-ai.ts
                  </span>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                  Anime.js + Next.js
                </span>
              </div>

              {/* Animated Code Snippet */}
              <div className="rounded-xl bg-zinc-950 p-4 font-mono text-xs space-y-1.5 overflow-x-auto border border-zinc-800/80">
                <div className="code-line text-zinc-500">
                  {"// GoForCode — 3 Months AI Web Development"}
                </div>
                <div className="code-line text-sky-400">
                  const <span className="text-white">stack</span> = [
                  <span className="text-emerald-300">&quot;Next.js 15&quot;</span>,{" "}
                  <span className="text-emerald-300">&quot;MongoDB&quot;</span>,{" "}
                  <span className="text-emerald-300">&quot;AI&quot;</span>];
                </div>
                <div className="code-line text-purple-400">
                  await <span className="text-amber-300">connectDB</span>();
                </div>
                <div className="code-line text-emerald-400">
                  console.<span className="text-sky-300">log</span>(
                  <span className="text-amber-200">&quot;Ready to Ship 🚀&quot;</span>);
                </div>
              </div>

              {/* Anime.js 8x4 Developer Matrix Pulse */}
              <div className="rounded-xl border border-border bg-background/70 p-3.5">
                <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                  <span>neural_grid.pulse()</span>
                  <span className="text-primary">active</span>
                </div>
                <div className="grid grid-cols-8 gap-2 justify-items-center py-1">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <span
                      key={i}
                      className="matrix-dot h-2 w-2 rounded-full bg-primary/80"
                    />
                  ))}
                </div>
              </div>

              {/* Progress Preview */}
              <div className="rounded-xl border border-border bg-background/70 p-3.5">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                  <span className="font-medium text-foreground">
                    3 Months AI Web Development
                  </span>
                  <span className="font-semibold text-primary">₹2,999</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-[72%] rounded-full codehelp-gradient" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultTab="register"
      />
    </section>
  );
}
