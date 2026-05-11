import { GlassCard } from "@/components/ui/glass-card";
import Link from "next/link";

export const metadata = { title: "Student portfolio" };

const items = [
  { title: "Ethics poster: hiring AI", type: "PDF", date: "3 May 2026", xp: 160 },
  { title: "Blockly maze v3", type: "Screenshots", date: "28 Apr 2026", xp: 140 },
  { title: "Family interview notes", type: "Doc", date: "21 Apr 2026", xp: 90 },
];

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Student portfolio</h1>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
        Evidence-backed showcase of projects, reflections, and coding exports—ready for moderation, teacher feedback, and moderation-aware sharing links.
      </p>
      <div className="mt-8 grid gap-4">
        {items.map((i) => (
          <GlassCard key={i.title} className="p-6">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <div className="text-lg font-semibold">{i.title}</div>
                <div className="mt-1 text-xs text-[var(--muted)]">
                  {i.type} • {i.date}
                </div>
              </div>
              <div className="text-sm font-semibold text-[var(--accent)]">+{i.xp} XP</div>
            </div>
            <Link href="/dashboard/teacher" className="mt-4 inline-block text-xs font-semibold text-[var(--accent)] hover:underline">
              Teacher review queue →
            </Link>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
