import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Settings</h1>
      <div className="mt-8 grid gap-4">
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">Profile & school</div>
          <p className="mt-2 text-sm text-[var(--muted)]">Name, avatar frames, class enrolment, guardian contacts, and data processing notices.</p>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">Privacy</div>
          <p className="mt-2 text-sm text-[var(--muted)]">Control portfolio visibility, AI transcript retention windows, and downloadable GDPR exports.</p>
        </GlassCard>
        <Link href="/settings/accessibility" className="rounded-2xl border border-[var(--border)] bg-white/60 p-6 text-sm font-semibold hover:shadow-md dark:bg-white/5">
          Accessibility settings →
        </Link>
      </div>
    </div>
  );
}
