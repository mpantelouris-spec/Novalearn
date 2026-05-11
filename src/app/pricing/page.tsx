import { GlassCard } from "@/components/ui/glass-card";
import Link from "next/link";

export const metadata = { title: "Pricing" };

const tiers = [
  {
    name: "Classroom",
    price: "£149",
    period: "/ month / 30 pupils",
    bullets: ["180-lesson AI curriculum", "Quiz Arena + Game World", "Teacher dashboards", "Email support"],
  },
  {
    name: "School",
    price: "£899",
    period: "/ month / up to 300 pupils",
    bullets: ["SSO + MIS exports", "DSL moderation console", "Custom branding", "Priority onboarding"],
    highlight: true,
  },
  {
    name: "Trust / MAT",
    price: "Custom",
    period: "annual agreements",
    bullets: ["Trust-wide analytics", "Dedicated success lead", "Bespoke AI policy packs", "PD days included"],
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Pricing for schools & families</h1>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
        Transparent tiers for pilot classrooms through trust-wide rollouts. Family subscriptions mirror classroom content with guardian controls.
      </p>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {tiers.map((t) => (
          <GlassCard key={t.name} className={`p-8 ${t.highlight ? "ring-2 ring-[var(--accent)]" : ""}`}>
            <div className="text-sm font-semibold text-[var(--muted)]">{t.name}</div>
            <div className="mt-3 flex items-end gap-1">
              <div className="text-4xl font-semibold">{t.price}</div>
              <div className="pb-1 text-xs text-[var(--muted)]">{t.period}</div>
            </div>
            <ul className="mt-6 space-y-2 text-sm text-[var(--muted)]">
              {t.bullets.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
            <Link href="/register" className="mt-8 inline-flex w-full justify-center rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] py-3 text-sm font-semibold text-white">
              Talk to sales / start trial
            </Link>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
