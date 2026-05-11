import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import { getLessonsForYear, getStudentLessonBySlug, getTeacherLessonBySlug, type YearGroup } from "@/lib/curriculum";
import { unwrapMaybePromise } from "@/lib/next-request";
import { LessonView } from "@/components/lesson/lesson-view";

function LessonLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[var(--muted)] sm:px-6">
      Loading lesson…
    </div>
  );
}

export function generateStaticParams() {
  const params: { year: string; slug: string }[] = [];
  for (const y of [1, 2, 3, 4, 5, 6] as const) {
    for (const l of getLessonsForYear(y)) {
      params.push({ year: String(y), slug: l.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string; slug: string }> | { year: string; slug: string };
}): Promise<Metadata> {
  const { year: ys, slug } = await unwrapMaybePromise(params);
  const yearNum = Number(ys);
  if (!Number.isInteger(yearNum) || yearNum < 1 || yearNum > 6) return { title: "Lesson" };
  const year = yearNum as YearGroup;
  const lesson = getTeacherLessonBySlug(year, slug);
  if (!lesson) return { title: "Lesson" };
  return { title: lesson.title, description: lesson.description };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ year: string; slug: string }> | { year: string; slug: string };
}) {
  const { year: ys, slug } = await unwrapMaybePromise(params);
  const yearNum = Number(ys);
  if (!Number.isInteger(yearNum) || yearNum < 1 || yearNum > 6) notFound();
  const year = yearNum as YearGroup;
  const lesson = getStudentLessonBySlug(year, slug);
  if (!lesson) notFound();

  return (
    <Suspense fallback={<LessonLoading />}>
      <LessonView lesson={lesson} />
    </Suspense>
  );
}
