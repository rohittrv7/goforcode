"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { SheetWorkspace } from "@/components/dashboard/SheetWorkspace";
import { SEED_COURSES, type SeedCourse } from "@/lib/catalogData";

function SheetsContent() {
  const searchParams = useSearchParams();
  const initialSubject =
    searchParams?.get("subject") || "3-months-ai-web-development";

  const [sheets, setSheets] = useState<SeedCourse[]>(SEED_COURSES);

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.courses) && data.courses.length > 0) {
          setSheets(data.courses);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <SheetWorkspace
      courses={sheets}
      initialSlug={initialSubject}
      panelTitle="Curriculum Sheet"
      panelSubtitle="Track your 3 Months AI Web Development progress."
    />
  );
}

export default function SheetsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      }
    >
      <SheetsContent />
    </Suspense>
  );
}
