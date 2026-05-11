import { GlassCard } from "@/components/ui/glass-card";

export const metadata = { title: "Messages" };

const threads = [
  { from: "Ms. Patel (Teacher)", preview: "Could we schedule a quick call about Alex’s capstone?", time: "09:12" },
  { from: "NovaLearn Safety", preview: "Weekly moderation digest is ready for review.", time: "Yesterday" },
];

export default function MessagesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Messaging</h1>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
        Moderated threads, keyword alerts, guardian visibility rules, and escalation to designated safeguarding leads.
      </p>
      <div className="mt-8 grid gap-3">
        {threads.map((t) => (
          <GlassCard key={t.from} className="p-5">
            <div className="flex justify-between gap-2 text-sm">
              <div className="font-semibold">{t.from}</div>
              <div className="text-xs text-[var(--muted)]">{t.time}</div>
            </div>
            <p className="mt-2 text-sm text-[var(--muted)]">{t.preview}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
