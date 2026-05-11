import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

export const metadata = { title: "Game World" };

const worlds = [
  {
    name: "Nova City: Pattern Plaza",
    level: 1,
    focus: "Pattern recognition, sorting, and safe choices",
    missions: ["Fix the mixed-up traffic lights", "Train a toy classifier with stickers", "Boss: Pattern duel"],
  },
  {
    name: "Ethics Isles",
    level: 4,
    focus: "Stakeholders, fairness, and explainability",
    missions: ["Hiring hologram dilemma", "Facial recognition town hall", "Boss: Policy pitch"],
  },
  {
    name: "Deep Lab",
    level: 6,
    focus: "Evaluation, robustness, and research communication",
    missions: ["Metric maze", "Adversarial artefact hunt", "Boss: Capstone defence"],
  },
];

const miniGames = [
  { title: "AI Decision Tree Adventure", body: "Branching story where each choice updates a visible ‘values + evidence’ scoreboard." },
  { title: "Moderation Mission", body: "Pupils triage examples into safe/unsafe/unclear with reasons—teacher dashboard shows class heatmap." },
  { title: "Collaborative Class Battle", body: "Teams earn points for correct reasoning streaks, not speed—reduces anxiety, rewards thinking." },
];

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Game World</h1>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
        Unlockable worlds pair narrative missions with curriculum outcomes: digital safety, ethics, coding puzzles, and classroom competitions. Progress syncs to streaks, XP, and the Achievement Center.
      </p>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {worlds.map((w) => (
          <GlassCard key={w.name} className="p-6">
            <div className="text-xs font-semibold text-[var(--muted)]">Unlock band • Level {w.level}+</div>
            <div className="mt-2 text-xl font-semibold">{w.name}</div>
            <p className="mt-2 text-sm text-[var(--muted)]">{w.focus}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
              {w.missions.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <Link href={`/year/${w.level}`} className="mt-4 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline">
              Linked curriculum (Year {w.level}) →
            </Link>
          </GlassCard>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold">AI mini-games & simulations</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {miniGames.map((g) => (
          <GlassCard key={g.title} className="p-6">
            <div className="text-lg font-semibold">{g.title}</div>
            <p className="mt-2 text-sm text-[var(--muted)]">{g.body}</p>
          </GlassCard>
        ))}
      </div>

      <div className="mt-10">
        <Link href="/quiz-arena" className="rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-5 py-3 text-sm font-semibold text-white">
          Enter Quiz Arena
        </Link>
      </div>
    </div>
  );
}
