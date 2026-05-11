import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { StudentYearRibbon } from "@/components/dashboard/student-year-ribbon";
import { getLessonsForYear } from "@/lib/curriculum";
import { unwrapMaybePromise } from "@/lib/next-request";
import { DEFAULT_STUDENT_YEAR, parseYearGroupParam } from "@/lib/year-utils";
import { ClipboardList, Flame, Gamepad2, Layers, Map, Puzzle, Sparkles, Star, Trophy, Wrench } from "lucide-react";

export const metadata = { title: "Student dashboard" };

type PageProps = {
  searchParams?: Promise<{ year?: string }> | { year?: string };
};

export default async function StudentDashboardPage({ searchParams }: PageProps) {
  const sp = await unwrapMaybePromise(searchParams);
  const yearRaw = sp.year;
  const yearString = Array.isArray(yearRaw) ? yearRaw[0] : yearRaw;
  const classYear = parseYearGroupParam(yearString) ?? DEFAULT_STUDENT_YEAR;
  const track = getLessonsForYear(classYear);
  const weekSlice = track.slice(0, 4);
  const activityLessons = track.slice(0, 8);
  const activityCards = activityLessons.flatMap((lesson) =>
    lesson.activities.map((a) => ({
      key: `${lesson.slug}-${a.id}`,
      lessonTitle: lesson.title,
      activityTitle: a.title,
      type: a.type,
      minutes: a.minutes,
      href: `/learn/year/${lesson.year}/${lesson.slug}?view=student&tab=activities`,
    })),
  );
  const projectCards = track.slice(0, 8).map((lesson) => ({
    key: lesson.slug,
    title: lesson.project.title,
    brief: lesson.project.brief,
    xp: lesson.rewards.xp,
    href: `/learn/year/${lesson.year}/${lesson.slug}?view=student&tab=project`,
  }));

  const nextLesson = track[4] ?? track[0]!;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="text-sm text-[var(--muted)]">Welcome back • Year {classYear}</div>
          <h1 className="text-3xl font-semibold tracking-tight">Your learning hub</h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
            This page is built for <strong>pupils</strong>: short lesson summaries, then lots of <strong>activities</strong> and <strong>projects</strong> you can jump into. Your teacher sees every lesson in full on the{" "}
            <Link href="/dashboard/teacher" className="font-semibold text-[var(--accent)] hover:underline">
              teacher dashboard
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <StudentYearRibbon current={classYear} />
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-3 py-2 text-xs font-semibold dark:bg-white/5">
              <Sparkles className="h-4 w-4 text-[var(--accent)]" /> Level 18
            </span>
            <span className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-3 py-2 text-xs font-semibold dark:bg-white/5">
              <Flame className="h-4 w-4 text-orange-500" /> 9-day streak
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/coding/playground"
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5"
        >
          <Wrench className="h-3.5 w-3.5" /> Coding playground
        </Link>
        <Link
          href="/games"
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5"
        >
          <Gamepad2 className="h-3.5 w-3.5" /> Game world
        </Link>
        <Link
          href="/quiz-arena"
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5"
        >
          <Trophy className="h-3.5 w-3.5" /> Quiz arena
        </Link>
        <Link
          href="/homework"
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5"
        >
          Homework
        </Link>
        <Link
          href="/ai-tutor"
          className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5"
        >
          <Sparkles className="h-3.5 w-3.5" /> AI tutor
        </Link>
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-center gap-2">
          <Map className="h-5 w-5 text-[var(--accent)]" />
          <h2 className="text-xl font-semibold tracking-tight">This week — lesson summaries</h2>
        </div>
        <p className="mb-4 max-w-3xl text-sm text-[var(--muted)]">
          Quick bites: what you are learning and why it matters. Tap <strong>Activities</strong> or <strong>Project</strong> on each card to go straight to that part of the lesson.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {weekSlice.map((lesson) => (
            <GlassCard key={lesson.slug} className="flex flex-col p-6">
              <div className="text-xs font-semibold text-[var(--muted)]">
                Lesson {lesson.lessonNumber} • +{lesson.rewards.xp} XP
              </div>
              <div className="mt-1 text-lg font-semibold leading-snug">{lesson.title}</div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">{lesson.studentSummary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/learn/year/${lesson.year}/${lesson.slug}?view=student&tab=activities`}
                  className="inline-flex items-center gap-1 rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-xs font-semibold dark:bg-white/10"
                >
                  <Puzzle className="h-3.5 w-3.5" /> Activities ({lesson.activities.length})
                </Link>
                <Link
                  href={`/learn/year/${lesson.year}/${lesson.slug}?view=student&tab=project`}
                  className="inline-flex items-center gap-1 rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-xs font-semibold dark:bg-white/10"
                >
                  <Layers className="h-3.5 w-3.5" /> Project
                </Link>
                <Link
                  href={`/learn/year/${lesson.year}/${lesson.slug}?view=student&tab=learn`}
                  className="inline-flex rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-3 py-2 text-xs font-semibold text-white"
                >
                  Summary & quiz
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-4 flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-[var(--accent)]" />
          <h2 className="text-xl font-semibold tracking-tight">Activity lab</h2>
        </div>
        <p className="mb-4 max-w-3xl text-sm text-[var(--muted)]">
          Hands-on tasks from Year {classYear} lessons—pair work, sorting, debates, coding blocks, and more. Each card opens the lesson on the <strong>Activities</strong> tab.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {activityCards.slice(0, 15).map((c) => (
            <Link key={c.key} href={c.href}>
              <GlassCard className="h-full p-4 transition hover:shadow-[var(--glow)]">
                <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                  {c.type.replaceAll("-", " ")} • {c.minutes} min
                </div>
                <div className="mt-1 line-clamp-2 text-sm font-semibold leading-snug">{c.activityTitle}</div>
                <div className="mt-2 line-clamp-1 text-xs text-[var(--muted)]">From: {c.lessonTitle}</div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-4 flex items-center gap-2">
          <Layers className="h-5 w-5 text-[var(--accent)]" />
          <h2 className="text-xl font-semibold tracking-tight">Project studio</h2>
        </div>
        <p className="mb-4 max-w-3xl text-sm text-[var(--muted)]">
          Bigger pieces of work with deliverables and rubric hints. Opens on the <strong>Project</strong> tab so you can get started quickly.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {projectCards.map((p) => (
            <Link key={p.key} href={p.href}>
              <GlassCard className="h-full p-6 transition hover:shadow-[var(--glow)]">
                <div className="text-xs font-semibold text-[var(--accent)]">+{p.xp} XP</div>
                <div className="mt-1 text-lg font-semibold leading-snug">{p.title}</div>
                <p className="mt-2 line-clamp-3 text-sm text-[var(--muted)]">{p.brief}</p>
                <span className="mt-4 inline-block text-xs font-semibold text-[var(--accent)]">Open project →</span>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        <GlassCard className="p-6 lg:col-span-2">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Star className="h-4 w-4 text-amber-400" /> Continue where you left off
          </div>
          <div className="mt-3 text-xl font-semibold">{nextLesson.title}</div>
          <p className="mt-2 text-sm text-[var(--muted)]">{nextLesson.description}</p>
          <div className="mt-4 h-3 rounded-full bg-slate-200 dark:bg-slate-800">
            <div className="h-3 w-[58%] rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]" />
          </div>
          <Link
            href={`/learn/year/${nextLesson.year}/${nextLesson.slug}?view=student&tab=quiz`}
            className="mt-4 inline-flex rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-2 text-sm font-semibold text-white"
          >
            Mini quiz
          </Link>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">Daily goals</div>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            <li className="flex justify-between">
              <span>Quiz score 80%+</span>
              <Star className="h-4 w-4 text-amber-400" />
            </li>
            <li className="flex justify-between">
              <span>2 activities</span>
              <span className="text-xs font-semibold text-emerald-600">in progress</span>
            </li>
            <li className="flex justify-between">
              <span>Project draft</span>
              <span className="text-xs font-semibold">1/3</span>
            </li>
          </ul>
        </GlassCard>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <GlassCard className="p-5">
          <div className="text-xs text-[var(--muted)]">Coins</div>
          <div className="text-2xl font-semibold">1,240</div>
        </GlassCard>
        <GlassCard className="p-5">
          <div className="text-xs text-[var(--muted)]">Achievements</div>
          <div className="mt-1 flex items-center gap-2 text-2xl font-semibold">
            <Trophy className="h-6 w-6 text-amber-400" /> 14
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <div className="text-xs text-[var(--muted)]">Class placement</div>
          <div className="text-2xl font-semibold">3rd</div>
          <Link href="/leaderboards" className="mt-2 inline-block text-xs font-semibold text-[var(--accent)] hover:underline">
            View leaderboards
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}
