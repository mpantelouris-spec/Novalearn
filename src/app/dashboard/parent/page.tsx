import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

export const metadata = { title: "Parent dashboard" };

export default function ParentDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Parent dashboard</h1>
      <p className="mt-2 max-w-3xl text-sm text-[var(--muted)]">
        Weekly digest, strengths/weaknesses, homework status, screen-time targets, and teacher messages—aligned to the same XP and evidence portfolio pupils build in class.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/dashboard/student?year=4" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5">
          View pupil hub (demo Year 4)
        </Link>
        <Link href="/homework" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5">
          Homework portal
        </Link>
        <Link href="/messages" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5">
          Teacher messages
        </Link>
        <Link href="/certificates" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5">
          Certificates
        </Link>
        <Link href="/curriculum" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5">
          Curriculum overview
        </Link>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">This week’s strengths</div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            <li>Explaining fairness trade-offs with examples</li>
            <li>Consistent homework completion</li>
            <li>Blockly debugging persistence</li>
          </ul>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">Growth area</div>
          <p className="mt-3 text-sm text-[var(--muted)]">
            Evidence citations in written tasks—Nova’s homework helper is prompting for “source + quote + your sentence” scaffolding.
          </p>
          <Link href="/ai/homework-helper" className="mt-4 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline">
            Open helper →
          </Link>
        </GlassCard>
      </div>

      <GlassCard className="mt-8 p-6">
        <div className="text-sm font-semibold">What your child sees</div>
        <p className="mt-2 text-sm text-[var(--muted)]">
          The student dashboard emphasises short lesson summaries, a large activity lab, and a project studio—while teachers retain the full lesson script and prompts on their dashboard. You can preview the pupil experience anytime.
        </p>
        <Link href="/dashboard/student" className="mt-4 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline">
          Open student dashboard →
        </Link>
      </GlassCard>
    </div>
  );
}
