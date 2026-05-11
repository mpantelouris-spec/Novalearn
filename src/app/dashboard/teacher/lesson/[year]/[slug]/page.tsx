import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import { getTeacherLessonBySlug, type YearGroup } from "@/lib/curriculum";
import { unwrapMaybePromise } from "@/lib/next-request";
import { LessonView } from "@/components/lesson/lesson-view";

function LessonLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[var(--muted)] sm:px-6">
      Loading lesson...
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string; slug: string }> | { year: string; slug: string };
}): Promise<Metadata> {
  const { year: ys, slug } = await unwrapMaybePromise(params);
  const yearNum = Number(ys);
  if (!Number.isInteger(yearNum) || yearNum < 1 || yearNum > 6) return { title: "Teacher lesson" };
  const year = yearNum as YearGroup;
  const lesson = getTeacherLessonBySlug(year, slug);
  if (!lesson) return { title: "Teacher lesson" };
  return { title: `${lesson.title} (Teacher)` };
}

export default async function TeacherLessonPage({
  params,
}: {
  params: Promise<{ year: string; slug: string }> | { year: string; slug: string };
}) {
  const { year: ys, slug } = await unwrapMaybePromise(params);
  const yearNum = Number(ys);
  if (!Number.isInteger(yearNum) || yearNum < 1 || yearNum > 6) notFound();
  const year = yearNum as YearGroup;
  const lesson = getTeacherLessonBySlug(year, slug);
  if (!lesson) notFound();

  return (
    <Suspense fallback={<LessonLoading />}>
      <LessonView lesson={lesson} />
    </Suspense>
  );
}
