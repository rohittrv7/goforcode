"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Check, Code2, Search, X } from "lucide-react";
import { toast } from "sonner";
import { SEED_COURSES } from "@/lib/catalogData";
import { useAuth } from "@/components/providers/AuthProvider";

interface ProblemRow {
  id: string;
  title: string;
  courseSlug: string;
  courseTitle: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  codeSnippet?: string;
  notes?: string;
}

export default function ProblemsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [diffFilter, setDiffFilter] = useState<"All" | "Easy" | "Medium" | "Hard">("All");
  const [progressMap, setProgressMap] = useState<Record<string, string[]>>({});
  const [activeProblem, setActiveProblem] = useState<ProblemRow | null>(null);

  useEffect(() => {
    fetch("/api/progress", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.progress) setProgressMap(d.progress);
      })
      .catch(() => {});
  }, [user]);

  const allProblems = useMemo<ProblemRow[]>(() => {
    const rows: ProblemRow[] = [];
    for (const course of SEED_COURSES) {
      for (const mod of course.modules) {
        for (const item of mod.items) {
          rows.push({
            id: item.id,
            title: item.title,
            courseSlug: course.slug,
            courseTitle: course.title,
            topic: mod.title,
            difficulty: item.difficulty || "Medium",
            codeSnippet: item.codeSnippet,
            notes: item.notes,
          });
        }
      }
    }
    return rows;
  }, []);

  const filtered = allProblems.filter((p) => {
    const matchesDiff = diffFilter === "All" || p.difficulty === diffFilter;
    const matchesSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.topic.toLowerCase().includes(search.toLowerCase());
    return matchesDiff && matchesSearch;
  });

  const toggleSolved = async (row: ProblemRow) => {
    const prev = progressMap[row.courseSlug] || [];
    const exists = prev.includes(row.id);
    setProgressMap((m) => ({
      ...m,
      [row.courseSlug]: exists
        ? prev.filter((id) => id !== row.id)
        : [...prev, row.id],
    }));

    if (!user) {
      toast.info("Marked locally. Sign in to save in MongoDB.");
      return;
    }

    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseSlug: row.courseSlug, itemId: row.id }),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-heading">
            Practice Problems
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Filter by difficulty and track your solved status in MongoDB.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["All", "Easy", "Medium", "Hard"] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDiffFilter(d)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                diffFilter === d
                  ? "codehelp-gradient text-white"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search problems or topics..."
          className="w-full rounded-xl border border-border bg-card py-2.5 pl-9 pr-4 text-sm outline-none focus:border-primary"
        />
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-secondary/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3 w-12">Status</th>
                <th className="px-4 py-3">Problem / Topic</th>
                <th className="px-4 py-3 hidden sm:table-cell">Module</th>
                <th className="px-4 py-3">Difficulty</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filtered.map((row) => {
                const solved = (progressMap[row.courseSlug] || []).includes(row.id);
                const diffColor =
                  row.difficulty === "Easy"
                    ? "text-emerald-400 bg-emerald-500/15"
                    : row.difficulty === "Medium"
                    ? "text-amber-400 bg-amber-500/15"
                    : "text-rose-400 bg-rose-500/15";

                return (
                  <tr key={row.id} className="hover:bg-secondary/20">
                    <td className="px-4 py-3.5">
                      <button
                        onClick={() => toggleSolved(row)}
                        className={`flex h-5 w-5 items-center justify-center rounded border ${
                          solved
                            ? "border-primary bg-primary text-white"
                            : "border-zinc-600"
                        }`}
                      >
                        {solved && <Check className="h-3.5 w-3.5" />}
                      </button>
                    </td>
                    <td className="px-4 py-3.5 font-medium">{row.title}</td>
                    <td className="px-4 py-3.5 text-xs text-muted-foreground hidden sm:table-cell">
                      {row.topic}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${diffColor}`}
                      >
                        {row.difficulty}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        onClick={() => setActiveProblem(row)}
                        className="inline-flex items-center gap-1 rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold hover:bg-primary hover:text-white transition-colors"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Solve
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {activeProblem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setActiveProblem(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs text-primary font-semibold">
                  {activeProblem.topic}
                </span>
                <h3 className="text-lg font-bold font-heading">
                  {activeProblem.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProblem(null)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-secondary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeProblem.notes && (
              <p className="text-sm text-muted-foreground">{activeProblem.notes}</p>
            )}

            {activeProblem.codeSnippet ? (
              <pre className="rounded-xl bg-zinc-950 p-4 text-xs font-mono text-emerald-300 overflow-x-auto">
                <code>{activeProblem.codeSnippet}</code>
              </pre>
            ) : (
              <div className="rounded-xl border border-border bg-background/60 p-4 text-xs text-muted-foreground">
                Practice implementing this solution in your preferred language (C++ / Java / TypeScript) and mark it completed once solved!
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={() => {
                  toggleSolved(activeProblem);
                  setActiveProblem(null);
                }}
                className="rounded-xl codehelp-gradient px-4 py-2 text-xs font-semibold text-white"
              >
                Toggle Solved Status
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
