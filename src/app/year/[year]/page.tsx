import Link from "next/link";
import { notFound } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { getLessonsForYear, LESSON_TITLES, type YearGroup } from "@/lib/curriculum";
import { unwrapMaybePromise } from "@/lib/next-request";

export function generateStaticParams() {
  return [1, 2, 3, 4, 5, 6].map((year) => ({ year: String(year) }));
}

export default async function YearPage({ params }: { params: Promise<{ year: string }> | { year: string } }) {
  const { year: y } = await unwrapMaybePromise(params);
  const year = Number(y);
  if (!Number.isInteger(year) || year < 1 || year > 6) notFound();
  const yg = year as YearGroup;

  const lessons = getLessonsForYear(yg);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-sm font-semibold text-[var(--muted)]">Year group</div>
          <h1 className="text-4xl font-semibold tracking-tight">Year {yg}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
            {yg <= 2 && "Story-led foundations: friendly robots, patterns, safety, and playful creativity."}
            {yg > 2 && yg <= 4 && "Rising complexity: data concepts, fairness, computer vision, and structured ethics discussions."}
            {yg > 4 && "Advanced digital intelligence: evaluation, governance, alignment, research habits, and capstones."}
          </p>
        </div>
        <Link href="/quiz-arena" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-sm font-semibold dark:bg-white/5">
          Jump to Quiz Arena
        </Link>
      </div>

      <div className="mt-10 grid gap-3">
        {lessons.map((lesson) => (
          <Link key={lesson.slug} href={`/learn/year/${yg}/${lesson.slug}`}>
            <GlassCard className="p-4 transition hover:shadow-[var(--glow)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[var(--muted)]">Lesson {lesson.lessonNumber}</div>
                  <div className="text-base font-semibold">{lesson.title}</div>
                  <div className="mt-1 text-sm text-[var(--muted)]">{lesson.description}</div>
                </div>
                <div className="text-sm font-semibold text-[var(--accent)]">Open lesson →</div>
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-xs text-[var(--muted)]">
        Canonical title list length check: {LESSON_TITLES[yg].length} / 30
      </div>
    </div>
  );
}
