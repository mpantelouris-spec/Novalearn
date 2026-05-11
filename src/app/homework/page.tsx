import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { homeworkAssignments } from "@/lib/sample-data";
import { getLessonsForYear } from "@/lib/curriculum";
import { BookOpen } from "lucide-react";

export const metadata = { title: "Homework Portal" };

export default function HomeworkPage() {
  const y4 = getLessonsForYear(4)[9]!;
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Homework Portal</h1>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
        Assignments below are realistic exemplars tied to the live curriculum. Teachers can clone, adapt dates, and attach rubrics from the teacher dashboard.
      </p>
      <div className="mt-8 grid gap-4">
        {homeworkAssignments.map((h) => (
          <GlassCard key={h.id} className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[var(--muted)]">
                  {h.subject} • Due {h.due}
                </div>
                <div className="mt-1 text-lg font-semibold">{h.title}</div>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-white/60 px-3 py-2 text-xs font-semibold dark:bg-white/5">
                +{h.xp} XP
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/ai/homework-helper" className="rounded-2xl border border-[var(--border)] px-3 py-2 text-xs font-semibold">
                AI homework helper
              </Link>
              <Link href="/dashboard/teacher" className="rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-3 py-2 text-xs font-semibold text-white">
                Teacher view
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
      <GlassCard className="mt-8 p-6">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <BookOpen className="h-4 w-4" />
          Linked exemplar lesson
        </div>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Deepfakes lesson: <span className="font-semibold text-[var(--foreground)]">{y4.title}</span>
        </p>
        <Link className="mt-3 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline" href={`/learn/year/4/${y4.slug}`}>
          Open interactive lesson →
        </Link>
      </GlassCard>
    </div>
  );
}
