"use client";

import React from "react";
import Link from "next/link";
import { Code2, Github, Linkedin, Youtube, Instagram, Heart } from "lucide-react";

export function CodeHelpFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70 bg-card/50 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 mb-10">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl codehelp-gradient text-white">
                <Code2 className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold font-heading">
                GoFor<span className="text-primary">Code</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm text-muted-foreground">
              Master AI Web Development with Next.js, MongoDB, and production
              internships — with real-time progress tracking.
            </p>
            <div className="flex gap-2.5">
              {[
                { icon: Github, href: "https://github.com/rohittrv7", label: "GitHub rohittrv7" },
                { icon: Linkedin, href: "https://www.linkedin.com/company/goforcode-tech", label: "LinkedIn" },
                { icon: Youtube, href: "#", label: "YouTube" },
                { icon: Instagram, href: "#", label: "Instagram" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold font-heading">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/dashboard" className="hover:text-primary transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/dashboard/core-subjects" className="hover:text-primary transition-colors">
                  Core Subjects
                </Link>
              </li>
              <li>
                <Link href="/dashboard/sheets" className="hover:text-primary transition-colors">
                  DSA Sheets
                </Link>
              </li>
              <li>
                <Link href="/dashboard/mock-test" className="hover:text-primary transition-colors">
                  Mock Tests
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold font-heading">Platform</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/dashboard/courses" className="hover:text-primary transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link href="/dashboard/problems" className="hover:text-primary transition-colors">
                  Practice Problems
                </Link>
              </li>
              <li>
                <Link href="/dashboard/contests" className="hover:text-primary transition-colors">
                  Contests
                </Link>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Enquire Now
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground">
          <p>© {year} GoForCode. All rights reserved.</p>
          <p className="flex items-center gap-1.5 font-medium text-foreground">
            Developed with <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" /> by{" "}
            <a
              href="https://github.com/rohittrv7"
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              Rohit (github: rohittrv7)
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
