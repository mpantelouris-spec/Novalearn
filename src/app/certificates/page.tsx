import { GlassCard } from "@/components/ui/glass-card";

export const metadata = { title: "Certificates" };

export default function CertificatesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Certificates</h1>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
        Auto-generated certificates include pupil name, school logo slot, teacher signature line, and QR verification stub for showcase evenings.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <GlassCard className="p-8">
          <div className="text-center text-xs font-semibold tracking-[0.3em] text-[var(--muted)]">CERTIFICATE OF EXCELLENCE</div>
          <div className="mt-6 text-center text-2xl font-semibold">Year 3 AI & Digital Intelligence</div>
          <div className="mt-4 text-center text-sm text-[var(--muted)]">Presented to Alex Chen</div>
          <div className="mt-8 flex justify-between text-xs text-[var(--muted)]">
            <span>Teacher: Ms. Patel</span>
            <span>Date: 11 May 2026</span>
          </div>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-sm font-semibold">Download packs</div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            <li>End-of-year completion (per year group)</li>
            <li>Coding capstone merit</li>
            <li>Ethics debate finalist</li>
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
