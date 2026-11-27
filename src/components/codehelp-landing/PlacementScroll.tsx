"use client";

import React from "react";
import { Award, Briefcase, Sparkles } from "lucide-react";

const STUDENTS = [
  {
    id: 1,
    img: "/image/vinay.jpeg",
    name: "Vinay Kumar",
    company: "Talentrise Technokrate",
    position: "Web Development",
    CTC: "3 LPA",
  },
  {
    id: 2,
    img: "/image/gulshan.jpeg",
    name: "Gulshan Kumar",
    company: "Talentrise Technokrate",
    position: "React Developer",
    CTC: "2.8 LPA",
  },
  {
    id: 3,
    img: "/image/kishan.jpeg",
    name: "Kishan Kumar",
    company: "Satya Sattelite",
    position: "Frontend Developer",
    CTC: "2 LPA",
  },
  {
    id: 4,
    img: "/image/deepa.jpeg",
    name: "Deepa Kour",
    company: "Talentrise Technokrate",
    position: "React Developer",
    CTC: "2.5 LPA",
  },
  {
    id: 5,
    img: "/image/bablu.jpeg",
    name: "Bablu Kumar",
    company: "RT Tech Solutions",
    position: "React Developer",
    CTC: "3 LPA",
  },
  {
    id: 6,
    img: "https://i.pravatar.cc/150?u=6",
    name: "Neha Gupta",
    company: "Dzone India",
    position: "Full Stack Developer",
    CTC: "4 LPA",
  },
  {
    id: 7,
    img: "/image/sonu.jpeg",
    name: "Sonu Kumar",
    company: "Talentrise Technokrate",
    position: "React Developer",
    CTC: "3 LPA",
  },
  {
    id: 8,
    img: "/image/akash.jpeg",
    name: "Akash Kumar",
    company: "Talentrise Technokrate",
    position: "React Developer",
    CTC: "3 LPA",
  },
  {
    id: 9,
    img: "/image/navin.jpeg",
    name: "Navin Kumar",
    company: "Satya Sattelite",
    position: "React Developer",
    CTC: "3 LPA",
  },
];

export function PlacementScroll() {
  return (
    <section
      id="placements"
      className="relative py-20 overflow-hidden bg-gradient-to-b from-background via-secondary/25 to-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          Real Placements • Real Results
        </span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold font-heading">
          Our <span className="codehelp-text-gradient">Placed Students</span>
        </h2>
        <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
          From zero experience to full-time developers at fast-growing tech
          companies.
        </p>
      </div>

      {/* Infinite Smooth Marquee */}
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-background to-transparent" />

        <div className="animate-marquee flex items-stretch gap-6 px-4 py-2">
          {[...STUDENTS, ...STUDENTS].map((student, index) => (
            <div
              key={`${student.id}-${index}`}
              className="group relative w-[240px] sm:w-[260px] shrink-0 rounded-2xl border border-border/80 bg-card/90 p-5 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-xl"
            >
              <div className="mx-auto mb-4 h-24 w-24 rounded-full p-1 codehelp-gradient shadow-lg">
                <div className="h-full w-full overflow-hidden rounded-full bg-background">
                  <img
                    src={student.img}
                    alt={student.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              <h3 className="text-base font-bold font-heading text-foreground">
                {student.name}
              </h3>

              <div className="mt-1 flex items-center justify-center gap-1 text-xs font-bold uppercase tracking-wider text-primary">
                <Briefcase className="h-3 w-3 shrink-0" />
                <span className="truncate">{student.company}</span>
              </div>

              <p className="mt-1 text-xs text-muted-foreground">
                {student.position}
              </p>

              <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400">
                <Award className="h-3.5 w-3.5" />
                CTC: {student.CTC}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
