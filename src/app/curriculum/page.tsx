import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { CURRICULUM_TOTAL_LESSONS, LESSON_TITLES } from "@/lib/curriculum";

export const metadata = {
  title: "Curriculum overview",
};

export default function CurriculumPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Curriculum overview</h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--muted)]">
        NovaLearn AI delivers <strong>{CURRICULUM_TOTAL_LESSONS}</strong> fully structured lessons across Years 1–6. Each lesson includes a detailed image prompt, teacher guidance, pupil-friendly summary, multiple activities, quizzes, a project, rewards, extension tasks, and AI helper prompts.
      </p>
      <p className="mt-3 text-sm text-[var(--muted)]">
        Teachers: open the{" "}
        <Link href="/dashboard/teacher" className="font-semibold text-[var(--accent)] hover:underline">
          teacher dashboard
        </Link>{" "}
        for a searchable table of every lesson with direct links to the interactive viewer.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {([1, 2, 3, 4, 5, 6] as const).map((y) => (
          <GlassCard key={y} className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-[var(--muted)]">Year {y}</div>
                <div className="mt-1 text-xl font-semibold">30 lessons</div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  First lesson: <span className="text-[var(--foreground)]">{LESSON_TITLES[y][0]}</span>
                  <br />
                  Final lesson: <span className="text-[var(--foreground)]">{LESSON_TITLES[y][29]}</span>
                </p>
              </div>
              <Link
                href={`/year/${y}`}
                className="rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-2 text-sm font-semibold text-white"
              >
                Open
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
