import { GlassCard } from "@/components/ui/glass-card";

export const metadata = { title: "Notifications" };

const items = [
  { title: "Homework due tomorrow", body: "Year 4 ethics brief + citations check.", type: "Homework" },
  { title: "New badge earned", body: "Quiz Champion — streak 10 achieved in Quiz Arena.", type: "Achievement" },
  { title: "Teacher feedback", body: "Capstone draft v2: strengthen stakeholder paragraph.", type: "Feedback" },
];

export default function NotificationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Notifications centre</h1>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
        Granular controls: quiet hours, school-day only, guardian mirrors, and digest mode for teachers managing multiple classes.
      </p>
      <div className="mt-8 grid gap-3">
        {items.map((n) => (
          <GlassCard key={n.title} className="p-5">
            <div className="text-xs font-semibold text-[var(--accent)]">{n.type}</div>
            <div className="mt-1 text-sm font-semibold">{n.title}</div>
            <p className="mt-2 text-sm text-[var(--muted)]">{n.body}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
