import { assertLessonCounts, LESSON_TITLES } from "./titles";
import type { Lesson, YearGroup } from "./types";
import { expandLesson } from "./expandLesson";
import { toStudentLesson } from "./studentPortal";

assertLessonCounts();

export * from "./types";
export { LESSON_TITLES } from "./titles";
export { toStudentLesson } from "./studentPortal";

export function getLessonsForYear(year: YearGroup): Lesson[] {
  return LESSON_TITLES[year].map((title, index) => expandLesson(year, index + 1, title));
}

export function getLessonBySlug(year: YearGroup, slug: string): Lesson | undefined {
  return getLessonsForYear(year).find((l) => l.slug === slug);
}

/** Full educator payload (scripts, image prompt, quiz keys in explanations). */
export function getTeacherLessonBySlug(year: YearGroup, slug: string): Lesson | undefined {
  return getLessonBySlug(year, slug);
}

/** Pupil-safe payload for `?view=student` routes. */
export function getStudentLessonBySlug(year: YearGroup, slug: string): Lesson | undefined {
  const full = getLessonBySlug(year, slug);
  return full ? toStudentLesson(full) : undefined;
}

export function getAllLessons(): Lesson[] {
  return ([1, 2, 3, 4, 5, 6] as const).flatMap((y) => getLessonsForYear(y));
}

export const CURRICULUM_TOTAL_LESSONS = 180;
