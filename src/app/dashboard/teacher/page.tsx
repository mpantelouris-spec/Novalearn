import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { TeacherCurriculumBrowser } from "@/components/dashboard/teacher-curriculum-browser";
import { homeworkAssignments } from "@/lib/sample-data";
import { getAllLessons } from "@/lib/curriculum";

export const metadata = { title: "Teacher dashboard" };

export default function TeacherDashboardPage() {
  const rows = getAllLessons().map((l) => ({
    year: l.year,
    lessonNumber: l.lessonNumber,
    title: l.title,
    slug: l.slug,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Where to teach</p>
          <h1 className="text-3xl font-semibold tracking-tight">Teacher dashboard</h1>
          <p className="mt-2 max-w-3xl text-sm text-[var(--muted)]">
            Use the <strong>full curriculum table</strong> below to open any of the 180 lessons. Each link opens the interactive lesson viewer with teacher delivery notes, image prompts, class activities, quizzes, and projects. Pupils use the same lessons in a simplified view from their dashboard.
          </p>
        </div>
        <Link
          href="/year/1"
          className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-sm font-semibold dark:bg-white/5"
        >
          Public year pages →
        </Link>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">Class 4B • comprehension risk</div>
          <p className="mt-2 text-xs text-[var(--muted)]">
            6 pupils struggled on “evidence vs opinion” in the deepfakes lesson quiz. Suggested re-teach: 12-minute micro-lesson + pair talk.
          </p>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">AI lesson generator</div>
          <p className="mt-2 text-xs text-[var(--muted)]">
            Prompt template: “Create a 40-minute Year 5 lesson on federated learning with 3 activities and a printable worksheet.” Outputs align to your school policy pack.
          </p>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">Attendance</div>
          <p className="mt-2 text-3xl font-semibold">96.2%</p>
          <p className="mt-1 text-xs text-[var(--muted)]">Rolling 4 weeks</p>
        </GlassCard>
      </div>

      <TeacherCurriculumBrowser rows={rows} />

      <h2 className="mt-12 text-lg font-semibold">Assignments in flight</h2>
      <div className="mt-4 grid gap-3">
        {homeworkAssignments.map((h) => (
          <GlassCard key={h.id} className="p-4">
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <div className="font-semibold">{h.title}</div>
              <div className="text-xs text-[var(--muted)]">Due {h.due}</div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
