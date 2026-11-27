"use client";

import React, { useState } from "react";
import { Calendar, Trophy, Users } from "lucide-react";
import { toast } from "sonner";
import { CONTESTS } from "@/lib/catalogData";

export default function ContestsPage() {
  const [registered, setRegistered] = useState<Record<string, boolean>>({});

  const toggleRegister = (id: string, title: string) => {
    setRegistered((prev) => {
      const next = !prev[id];
      toast.success(
        next ? `Registered for ${title}!` : `Unregistered from ${title}`
      );
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading">
          Coding Contests
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Compete weekly in GoForCode AI &amp; Full-Stack rated rounds.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CONTESTS.map((c) => {
          const isReg = !!registered[c.id];
          const statusStyle =
            c.status === "Live"
              ? "bg-emerald-500/15 text-emerald-400"
              : c.status === "Upcoming"
              ? "bg-primary/15 text-primary"
              : "bg-zinc-500/15 text-zinc-400";

          return (
            <div
              key={c.id}
              className="codehelp-card p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${statusStyle}`}
                  >
                    {c.status}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {c.duration}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-heading">{c.title}</h3>

                <div className="space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    <span>{c.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 text-accent" />
                    <span>{c.participants.toLocaleString()} Participants</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Trophy className="h-3.5 w-3.5 text-amber-400" />
                    <span>{c.prizes}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => toggleRegister(c.id, c.title)}
                className={`w-full rounded-xl py-2.5 text-xs font-semibold transition-all ${
                  isReg
                    ? "border border-emerald-500/50 bg-emerald-500/15 text-emerald-400"
                    : "codehelp-gradient text-white"
                }`}
              >
                {c.status === "Ended"
                  ? "View Editorial"
                  : isReg
                  ? "Registered ✓"
                  : "Register Now"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
