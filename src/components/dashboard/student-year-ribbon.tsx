import Link from "next/link";
import { cn } from "@/lib/utils";

export function StudentYearRibbon({ current }: { current: number }) {
  const years = [1, 2, 3, 4, 5, 6] as const;
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/50 p-2 dark:bg-white/5">
      <span className="px-2 text-xs font-semibold text-[var(--muted)]">Year</span>
      {years.map((y) => (
        <Link
          key={y}
          href={`/dashboard/student?year=${y}`}
          className={cn(
            "rounded-xl px-3 py-1.5 text-xs font-semibold",
            y === current ? "bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white" : "hover:bg-white/70 dark:hover:bg-white/10",
          )}
        >
          {y}
        </Link>
      ))}
    </div>
  );
}
