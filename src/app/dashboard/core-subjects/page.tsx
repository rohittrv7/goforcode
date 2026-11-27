"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { SheetWorkspace } from "@/components/dashboard/SheetWorkspace";
import { SEED_COURSES, type SeedCourse } from "@/lib/catalogData";

function CoreSubjectsContent() {
  const searchParams = useSearchParams();
  const initialSubject =
    searchParams?.get("subject") || "3-months-ai-web-development";

  const [courses, setCourses] = useState<SeedCourse[]>(SEED_COURSES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.courses) && data.courses.length > 0) {
          setCourses(data.courses);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading && courses.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <SheetWorkspace
      courses={courses}
      initialSlug={initialSubject}
      panelTitle="Active Course"
      panelSubtitle="3 Months AI Web Development curriculum."
    />
  );
}

export default function CoreSubjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      }
    >
      <CoreSubjectsContent />
    </Suspense>
  );
}
