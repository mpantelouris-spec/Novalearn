import { GlassCard } from "@/components/ui/glass-card";

export const metadata = { title: "Leaderboards" };

const rows = [
  { name: "4B • Team Nova", xp: 18200, streak: 12 },
  { name: "5A • Circuit Owls", xp: 17640, streak: 9 },
  { name: "6C • Policy Pups", xp: 17110, streak: 15 },
  { name: "3A • Pattern Pals", xp: 16205, streak: 7 },
];

export default function LeaderboardsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Leaderboards</h1>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
        Class-safe leaderboards emphasise collaboration and improvement velocity, not shaming. Teachers can toggle teams-only mode and hide individual names for younger years.
      </p>
      <GlassCard className="mt-8 overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead className="bg-white/60 text-left text-xs font-semibold text-[var(--muted)] dark:bg-white/5">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Team</th>
              <th className="px-4 py-3">XP</th>
              <th className="px-4 py-3">Streak</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.name} className="border-t border-[var(--border)]">
                <td className="px-4 py-3 font-semibold">{i + 1}</td>
                <td className="px-4 py-3">{r.name}</td>
                <td className="px-4 py-3">{r.xp.toLocaleString()}</td>
                <td className="px-4 py-3">{r.streak} days</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
}
