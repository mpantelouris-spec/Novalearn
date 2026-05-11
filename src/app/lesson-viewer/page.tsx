import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { getLessonsForYear } from "@/lib/curriculum";

export const metadata = { title: "Interactive Lesson Viewer" };

export default function LessonViewerPage() {
  const demo = getLessonsForYear(1)[0]!;
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Interactive lesson viewer</h1>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
        Every lesson opens in a full workspace with tabs for teaching notes, activities, quizzes, projects, and AI helper prompts. Pupils can use{" "}
        <code className="rounded bg-black/10 px-1 text-xs dark:bg-white/10">?view=student</code> for a streamlined summary-first layout.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/dashboard/teacher"
          className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-sm font-semibold dark:bg-white/5"
        >
          Teacher: all 180 lessons
        </Link>
        <Link href="/dashboard/student" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-sm font-semibold dark:bg-white/5">
          Student hub
        </Link>
      </div>
      <GlassCard className="mt-8 p-6">
        <div className="text-sm font-semibold">Featured lesson</div>
        <div className="mt-2 text-xl font-semibold">{demo.title}</div>
        <p className="mt-2 text-sm text-[var(--muted)]">{demo.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            className="inline-flex rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-5 py-3 text-sm font-semibold text-white"
            href={`/dashboard/teacher/lesson/1/${demo.slug}`}
          >
            Launch (teacher view)
          </Link>
          <Link
            className="inline-flex rounded-2xl border border-[var(--border)] px-5 py-3 text-sm font-semibold"
            href={`/learn/year/1/${demo.slug}?view=student&tab=activities`}
          >
            Launch (pupil view)
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
