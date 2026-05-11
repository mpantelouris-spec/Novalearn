import { GlassCard } from "@/components/ui/glass-card";

export const metadata = { title: "Achievement Center" };

const badges = [
  { name: "Coding Beginner", desc: "Completed first Blockly mission with a screenshot export." },
  { name: "Pattern Champion", desc: "Solved eight pattern-recognition missions in Game World with teacher-verified reasoning notes." },
  { name: "Vocabulary Champion", desc: "Mastered 10 AI literacy word lists with read-aloud checks and classroom use in sentences." },
  { name: "Research Ranger", desc: "Completed the AI in Science extension with two verified sources and a citation line." },
  { name: "AI Master", desc: "Capstone approved at Year 6 with teacher rubric marked exceeding expectations." },
  { name: "Homework Hero", desc: "4 consecutive weeks of on-time submissions." },
  { name: "Quiz Champion", desc: "Quiz Arena streak of 10+ with evidence-based reasoning." },
  { name: "7-Day Streak", desc: "Daily goal completion across any mix of lessons and games." },
  { name: "30-Day Streak", desc: "Sustained learning habit with guardian notifications enabled." },
];

export default function AchievementsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Achievement Center</h1>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
        Badges unlock cosmetic themes, profile frames, and classroom shout-outs—always paired to learning evidence, never pay-to-win mechanics.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {badges.map((b) => (
          <GlassCard key={b.name} className="p-6">
            <div className="text-lg font-semibold">{b.name}</div>
            <p className="mt-2 text-sm text-[var(--muted)]">{b.desc}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
