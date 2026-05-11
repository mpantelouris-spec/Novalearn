import { GlassCard } from "@/components/ui/glass-card";
import Link from "next/link";

export const metadata = { title: "School Management" };

export default function SchoolPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">School management panel</h1>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
        Rostering, class groups, SSO/SAML placeholders, policy packs, WebSocket channels for live quiz battles, and export pipelines to MIS-friendly CSV.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">Live sessions</div>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Teachers start a “room code” session; pupils join on tablets; events stream over WebSockets with server-side moderation hooks.
          </p>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">Roles & permissions</div>
          <p className="mt-2 text-sm text-[var(--muted)]">
            DSL, headteacher, class teacher, teaching assistant, parent/guardian—each with scoped actions and audit trails.
          </p>
        </GlassCard>
      </div>
      <Link href="/dashboard/admin" className="mt-8 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline">
        Open admin trust centre →
      </Link>
    </div>
  );
}
