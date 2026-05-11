import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { CURRICULUM_TOTAL_LESSONS } from "@/lib/curriculum";

export const metadata = { title: "Admin dashboard" };

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Admin & trust centre</h1>
      <p className="mt-2 max-w-3xl text-sm text-[var(--muted)]">
        Multi-tenant school controls: user roles, AI moderation rules, curriculum versioning, subscription tiers, security alerts, and notification templates.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/school" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5">
          School management
        </Link>
        <Link href="/dashboard/teacher" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5">
          Curriculum ({CURRICULUM_TOTAL_LESSONS} lessons)
        </Link>
        <Link href="/messages" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5">
          Messages
        </Link>
        <Link href="/notifications" className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5">
          Notifications
        </Link>
        <a
          href="https://firebase.google.com/docs/firestore/security/get-started"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-[var(--border)] bg-white/60 px-4 py-2 text-xs font-semibold dark:bg-white/5"
        >
          Firestore rules docs
        </a>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {[
          { label: "Active schools", value: "128" },
          { label: "Pupils", value: "41,902" },
          { label: "AI flags (7d)", value: "312" },
          { label: "Resolved", value: "301" },
        ].map((s) => (
          <GlassCard key={s.label} className="p-5">
            <div className="text-xs text-[var(--muted)]">{s.label}</div>
            <div className="mt-2 text-2xl font-semibold">{s.value}</div>
          </GlassCard>
        ))}
      </div>
      <GlassCard className="mt-6 p-6">
        <div className="text-sm font-semibold">Moderation policy pack</div>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Keyword lists, image safety classifiers, teacher escalation queues, and audit logs for every AI tutor session—exportable for DSL and governance teams. Repository includes <code className="rounded bg-black/10 px-1 text-xs dark:bg-white/10">firestore.rules</code> for user profile isolation.
        </p>
      </GlassCard>
    </div>
  );
}
