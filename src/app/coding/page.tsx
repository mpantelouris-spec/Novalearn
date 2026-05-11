import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { Bot, Sparkles } from "lucide-react";

export const metadata = { title: "Coding Hub" };

const blockCategories = [
  { name: "Motion", desc: "Move, turn, jump, coordinates on the grid." },
  { name: "Looks", desc: "Messages, colours, simple character states." },
  { name: "Events", desc: "Run on start, on tap, sequencing." },
  { name: "Controls", desc: "Wait, repeat, condition-style ordering." },
  { name: "Variables", desc: "Store scores and counters (coming in extended missions)." },
  { name: "Loops", desc: "Repeat stacks for patterns and dance-offs." },
  { name: "Sound", desc: "Play tones and success cues (playground-ready)." },
  { name: "Physics", desc: "Gravity and collisions in extended projects." },
  { name: "AI", desc: "Hint blocks that log to the debug console." },
];

export default function CodingHubPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Coding Hub</h1>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
        Blockly-style missions teach sequencing, events, loops, and debugging. The playground includes drag-and-drop blocks, a live grid preview, and a debug console—mirroring classroom expectations from visual coding through to early text-code pathways in upper years.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <GlassCard className="p-6">
          <div className="text-lg font-semibold">Year 1–2</div>
          <p className="mt-2 text-sm text-[var(--muted)]">Movement, click events, colours, and simple animations.</p>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-lg font-semibold">Year 3–4</div>
          <p className="mt-2 text-sm text-[var(--muted)]">Variables, timers, maze logic, collisions, and storytelling.</p>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="text-lg font-semibold">Year 5–6</div>
          <p className="mt-2 text-sm text-[var(--muted)]">JavaScript/Python bridges, AI logic helpers, and portfolio exports.</p>
        </GlassCard>
      </div>

      <div className="mt-12">
        <div className="mb-4 flex items-center gap-2">
          <Bot className="h-5 w-5 text-[var(--accent)]" />
          <h2 className="text-xl font-semibold tracking-tight">Playground block families</h2>
        </div>
        <p className="mb-4 max-w-3xl text-sm text-[var(--muted)]">
          The live playground implements core motion, events, and timing blocks today; the grid below maps the full Code.org–style palette you can extend in your fork.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {blockCategories.map((b) => (
            <GlassCard key={b.name} className="p-4">
              <div className="text-sm font-semibold">{b.name}</div>
              <p className="mt-1 text-xs text-[var(--muted)]">{b.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/coding/playground"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-5 py-3 text-sm font-semibold text-white"
        >
          <Sparkles className="h-4 w-4" />
          Open Coding Playground
        </Link>
        <Link
          href="/dashboard/teacher"
          className="inline-flex items-center justify-center rounded-2xl border border-[var(--border)] bg-white/60 px-5 py-3 text-sm font-semibold dark:bg-white/5"
        >
          Teacher lesson index
        </Link>
      </div>
    </div>
  );
}
