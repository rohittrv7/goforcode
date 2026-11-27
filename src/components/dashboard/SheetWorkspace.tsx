"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  FileText,
  Layers,
  Lock,
  PlaySquare,
  Search,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { toast } from "sonner";
import type { ILessonItem, SeedCourse } from "@/lib/catalogData";
import { useAuth } from "@/components/providers/AuthProvider";
import { PurchaseModal } from "@/components/checkout/PurchaseModal";

interface SheetWorkspaceProps {
  courses: SeedCourse[];
  initialSlug?: string;
  panelTitle?: string;
  panelSubtitle?: string;
}

export function SheetWorkspace({
  courses,
  initialSlug,
  panelTitle = "Active Course",
  panelSubtitle = "Select a course to view its content.",
}: SheetWorkspaceProps) {
  const { user } = useAuth();
  const [selectedSlug, setSelectedSlug] = useState(
    initialSlug || courses[0]?.slug || ""
  );
  const [subjectSearch, setSubjectSearch] = useState("");
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(
    {}
  );
  const [courseView, setCourseView] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, string[]>>({});
  const [activeLesson, setActiveLesson] = useState<ILessonItem | null>(null);
  const [purchaseOpen, setPurchaseOpen] = useState(false);

  useEffect(() => {
    if (initialSlug && courses.some((c) => c.slug === initialSlug)) {
      setSelectedSlug(initialSlug);
    }
  }, [initialSlug, courses]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/progress", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && data.progress) {
          setProgressMap(data.progress);
        }
      })
      .catch(() => { });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const activeCourse = useMemo(
    () => courses.find((c) => c.slug === selectedSlug) || courses[0],
    [courses, selectedSlug]
  );

  useEffect(() => {
    if (activeCourse?.modules?.[0]) {
      setExpandedModules({ [activeCourse.modules[0].id]: true });
    }
  }, [activeCourse]);

  if (!activeCourse) return null;

  const isUnlocked =
    activeCourse.isFree ||
    Boolean(user?.enrolledCourses?.includes(activeCourse.slug));

  const completedIds = progressMap[activeCourse.slug] || [];
  const totalItems = activeCourse.modules.reduce(
    (sum, m) => sum + m.items.length,
    0
  );
  const completedCount = activeCourse.modules.reduce(
    (sum, m) =>
      sum + m.items.filter((it) => completedIds.includes(it.id)).length,
    0
  );
  const percentage =
    totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;

  const allExpanded =
    activeCourse.modules.length > 0 &&
    activeCourse.modules.every((m) => expandedModules[m.id]);

  const toggleExpandAll = () => {
    const next: Record<string, boolean> = {};
    for (const m of activeCourse.modules) {
      next[m.id] = !allExpanded;
    }
    setExpandedModules(next);
  };

  const handleOpenLesson = (item: ILessonItem) => {
    if (!isUnlocked) {
      toast.info(`Purchase "${activeCourse.title}" to unlock this lesson.`);
      setPurchaseOpen(true);
      return;
    }
    setActiveLesson(item);
  };

  const toggleItem = async (itemId: string) => {
    if (!isUnlocked) {
      toast.info(`Purchase "${activeCourse.title}" to track progress.`);
      setPurchaseOpen(true);
      return;
    }

    const prevList = progressMap[activeCourse.slug] || [];
    const exists = prevList.includes(itemId);
    const optimistic = exists
      ? prevList.filter((id) => id !== itemId)
      : [...prevList, itemId];

    setProgressMap((prev) => ({
      ...prev,
      [activeCourse.slug]: optimistic,
    }));

    if (!user) {
      toast.info("Progress updated locally. Sign in to save in MongoDB.");
      return;
    }

    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug: activeCourse.slug, itemId }),
      });
      if (!res.ok) throw new Error("Save failed");
      const data = await res.json();
      setProgressMap((prev) => ({
        ...prev,
        [activeCourse.slug]: data.completedItemIds,
      }));
    } catch {
      toast.error("Could not sync progress to MongoDB.");
    }
  };

  const filteredSubjects = courses.filter((c) =>
    c.title.toLowerCase().includes(subjectSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Header + Progress Card */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
              {activeCourse.title}
            </h1>
            {!isUnlocked ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-400">
                <Lock className="h-3.5 w-3.5" />
                Locked • ₹{activeCourse.price}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" />
                Unlocked
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {activeCourse.subtitle}
          </p>
        </div>

        <div className="w-full lg:w-80 rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center justify-between text-sm font-semibold mb-2">
            <span>Sheet Progress</span>
            <span className="text-primary">{percentage}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full codehelp-gradient transition-all duration-300"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Purchase Lock Banner when not purchased */}
      {!isUnlocked && (
        <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-500/10 via-card to-primary/10 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold font-heading">
                Paid Content Locked — Purchase to Unlock All Lessons
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                You can preview the 3-month syllabus below. Buy{" "}
                <strong>{activeCourse.title}</strong> for{" "}
                <strong>₹{activeCourse.price}</strong> to watch videos, view code
                snippets, and sync progress.
              </p>
            </div>
          </div>
          <button
            onClick={() => setPurchaseOpen(true)}
            className="shrink-0 rounded-xl codehelp-gradient px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg hover:opacity-95 transition-opacity"
          >
            Unlock for ₹{activeCourse.price}
          </button>
        </div>
      )}

      {/* Main 2-column grid */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 space-y-4">
          {courseView ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {activeCourse.modules.map((mod) => {
                const modDone = mod.items.filter((i) =>
                  completedIds.includes(i.id)
                ).length;
                return (
                  <div key={mod.id} className="codehelp-card p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold font-heading text-sm sm:text-base">
                        {mod.title}
                      </h3>
                      <span className="text-xs text-muted-foreground">
                        {modDone}/{mod.items.length}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {mod.items.map((item) => (
                        <li
                          key={item.id}
                          onClick={() => handleOpenLesson(item)}
                          className="flex cursor-pointer items-center justify-between rounded-lg bg-secondary/50 px-3 py-2 text-xs hover:bg-secondary transition-colors"
                        >
                          <span className="truncate pr-2">{item.title}</span>
                          {isUnlocked ? (
                            <PlaySquare className="h-3.5 w-3.5 shrink-0 text-primary" />
                          ) : (
                            <Lock className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ) : (
            activeCourse.modules.map((mod) => {
              const isOpen = !!expandedModules[mod.id];
              return (
                <div
                  key={mod.id}
                  className="rounded-2xl border border-border bg-card/90 overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setExpandedModules((prev) => ({
                        ...prev,
                        [mod.id]: !prev[mod.id],
                      }))
                    }
                    className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-secondary/30 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold font-heading">
                      {mod.title}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-border/60 divide-y divide-border/40">
                      {mod.items.map((item) => {
                        const checked = completedIds.includes(item.id);
                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 hover:bg-secondary/20 transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <button
                                onClick={() => toggleItem(item.id)}
                                aria-label={`Mark ${item.title} complete`}
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                                  !isUnlocked
                                    ? "border-amber-500/50 bg-amber-500/10 text-amber-400"
                                    : checked
                                    ? "border-primary bg-primary text-white"
                                    : "border-zinc-600 hover:border-primary"
                                }`}
                              >
                                {!isUnlocked ? (
                                  <Lock className="h-2.5 w-2.5" />
                                ) : (
                                  checked && <Check className="h-3 w-3" />
                                )}
                              </button>

                              <Video className="h-4 w-4 shrink-0 text-muted-foreground hidden sm:block" />

                              <button
                                onClick={() => handleOpenLesson(item)}
                                className={`text-left text-xs sm:text-sm truncate hover:text-primary transition-colors ${
                                  checked && isUnlocked
                                    ? "line-through text-muted-foreground"
                                    : "text-foreground"
                                }`}
                              >
                                {item.title}
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 text-muted-foreground">
                              {isUnlocked ? (
                                <>
                                  <button
                                    onClick={() => handleOpenLesson(item)}
                                    title="Watch Lesson"
                                    className="rounded-lg p-1.5 hover:bg-secondary hover:text-primary transition-colors"
                                  >
                                    <PlaySquare className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => handleOpenLesson(item)}
                                    title="View Code"
                                    className="rounded-lg p-1.5 hover:bg-secondary hover:text-primary transition-colors"
                                  >
                                    <Code2 className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => handleOpenLesson(item)}
                                    title="Read Notes"
                                    className="rounded-lg p-1.5 hover:bg-secondary hover:text-primary transition-colors"
                                  >
                                    <FileText className="h-4 w-4" />
                                  </button>
                                </>
                              ) : (
                                <button
                                  onClick={() => setPurchaseOpen(true)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-400 hover:bg-amber-500/25"
                                >
                                  <Lock className="h-3 w-3" />
                                  Locked
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-4 space-y-3">
          <button
            onClick={() => setCourseView(!courseView)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card py-3 text-sm font-semibold hover:bg-secondary transition-colors"
          >
            <Layers className="h-4 w-4 text-primary" />
            {courseView ? "Switch to Sheet View" : "Switch to Course View"}
          </button>

          <button
            onClick={toggleExpandAll}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card py-3 text-sm font-semibold hover:bg-secondary transition-colors"
          >
            {allExpanded ? "Collapse All" : "Expand All"}
          </button>

          <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
            <div>
              <h3 className="text-base font-bold font-heading">{panelTitle}</h3>
              <p className="text-xs text-muted-foreground">{panelSubtitle}</p>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={subjectSearch}
                onChange={(e) => setSubjectSearch(e.target.value)}
                placeholder="Search"
                className="w-full rounded-xl border border-border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="space-y-2 pt-1">
              {filteredSubjects.map((subj) => {
                const active = subj.slug === activeCourse.slug;
                return (
                  <button
                    key={subj.slug}
                    onClick={() => setSelectedSlug(subj.slug)}
                    className={`w-full rounded-xl px-4 py-3 text-center text-sm font-semibold transition-all ${active
                      ? "codehelp-gradient text-white shadow-lg"
                      : "bg-secondary/70 text-foreground hover:bg-secondary"
                      }`}
                  >
                    {subj.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lesson Viewer Modal */}
      {activeLesson && isUnlocked && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setActiveLesson(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary uppercase">
                  {activeLesson.type}
                </span>
                <h3 className="mt-1.5 text-xl font-bold font-heading">
                  {activeLesson.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveLesson(null)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeLesson.videoUrl && (
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
                <iframe
                  src={activeLesson.videoUrl}
                  title={activeLesson.title}
                  className="h-full w-full"
                  allowFullScreen
                />
              </div>
            )}

            {activeLesson.notes && (
              <div className="rounded-xl border border-border bg-background/70 p-4">
                <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  Key Notes
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {activeLesson.notes}
                </p>
              </div>
            )}

            {activeLesson.codeSnippet && (
              <div className="rounded-xl border border-border bg-zinc-950 p-4">
                <div className="mb-2 flex items-center justify-between text-xs text-zinc-400">
                  <span>Code Example</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(activeLesson.codeSnippet || "");
                      toast.success("Code copied!");
                    }}
                    className="rounded bg-zinc-800 px-2 py-0.5 text-zinc-200 hover:bg-zinc-700"
                  >
                    Copy
                  </button>
                </div>
                <pre className="overflow-x-auto text-xs font-mono text-emerald-300 leading-relaxed">
                  <code>{activeLesson.codeSnippet}</code>
                </pre>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  toggleItem(activeLesson.id);
                  setActiveLesson(null);
                }}
                className="rounded-xl codehelp-gradient px-4 py-2 text-xs font-semibold text-white"
              >
                {completedIds.includes(activeLesson.id)
                  ? "Mark Incomplete"
                  : "Mark as Completed"}
              </button>
            </div>
          </div>
        </div>
      )}

      <PurchaseModal
        open={purchaseOpen}
        onClose={() => setPurchaseOpen(false)}
        item={{
          slug: activeCourse.slug,
          title: activeCourse.title,
          price: activeCourse.price,
          originalPrice: activeCourse.originalPrice,
          subtitle: activeCourse.subtitle,
        }}
      />
    </div>
  );
}
