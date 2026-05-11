import type { YearGroup } from "@/lib/curriculum";

export function parseYearGroupParam(raw: string | undefined | null): YearGroup | null {
  if (raw == null || raw === "") return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1 || n > 6) return null;
  return n as YearGroup;
}

export const DEFAULT_STUDENT_YEAR: YearGroup = 4;
