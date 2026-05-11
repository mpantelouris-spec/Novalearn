"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { BookOpen, ExternalLink, Search } from "lucide-react";

export type CurriculumRow = {
  year: number;
  lessonNumber: number;
  title: string;
  slug: string;
};

export function TeacherCurriculumBrowser({ rows }: { rows: CurriculumRow[] }) {
  const [q, setQ] = useState("");
  const [year, setYear] = useState<number | "all">("all");

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (year !== "all" && r.year !== year) return false;
      if (!q.trim()) return true;
      const s = `${r.title} ${r.year} ${r.lessonNumber}`.toLowerCase();
      return s.includes(q.trim().toLowerCase());
    });
  }, [rows, q, year]);

  return (
    <GlassCard className="mt-8 overflow-hidden p-0">
      <div className="border-b border-[var(--border)] bg-white/50 p-4 dark:bg-white/5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold">
              <BookOpen className="h-4 w-4 text-[var(--accent)]" />
              Full curriculum library
            </div>
            <p className="mt-1 max-w-2xl text-xs text-[var(--muted)]">
              All {rows.length} lessons open in the interactive viewer: educators get the full slide deck, scripts, pacing, image prompt, quiz keys, and setup notes; pupils should use{" "}
              <code className="rounded bg-black/10 px-1 text-[10px] dark:bg-white/10">?view=student</code> links from the student hub.
            </p>
          </div>
          <Link
            href="/curriculum"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            Year overview <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              placeholder="Search by title, year, or lesson number…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full rounded-2xl border border-[var(--border)] bg-white/80 py-2 pl-10 pr-3 text-sm dark:bg-white/10"
            />
          </div>
          <select
            value={year === "all" ? "all" : String(year)}
            onChange={(e) => setYear(e.target.value === "all" ? "all" : Number(e.target.value))}
            className="rounded-2xl border border-[var(--border)] bg-white/80 px-3 py-2 text-sm font-semibold dark:bg-white/10"
          >
            <option value="all">All years</option>
            {[1, 2, 3, 4, 5, 6].map((y) => (
              <option key={y} value={y}>
                Year {y} only
              </option>
            ))}
          </select>
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">
          Showing {filtered.length} lesson{filtered.length === 1 ? "" : "s"}
        </p>
      </div>
      <div className="max-h-[min(70vh,720px)] overflow-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--card)] text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3">Year</th>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Lesson</th>
              <th className="px-4 py-3">Open</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={`${r.year}-${r.slug}`} className="border-b border-[var(--border)]/60 hover:bg-white/40 dark:hover:bg-white/5">
                <td className="whitespace-nowrap px-4 py-2.5 font-semibold">Y{r.year}</td>
                <td className="whitespace-nowrap px-4 py-2.5 text-[var(--muted)]">{r.lessonNumber}</td>
                <td className="px-4 py-2.5 font-medium">{r.title}</td>
                <td className="whitespace-nowrap px-4 py-2.5">
                  <Link
                    href={`/dashboard/teacher/lesson/${r.year}/${r.slug}`}
                    className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Teach <ExternalLink className="h-3 w-3 opacity-90" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
