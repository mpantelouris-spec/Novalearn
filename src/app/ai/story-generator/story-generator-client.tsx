"use client";

import { useMemo, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";

const characters = ["Nova the rover", "Sky the cyber owl", "Pixel the bot", "River the scientist"];

export default function StoryGeneratorClient() {
  const [setting, setSetting] = useState("A smart city library that recommends books");
  const [problem, setProblem] = useState("The recommendations feel unfair to some pupils");
  const [hero, setHero] = useState(characters[0]!);

  const story = useMemo(() => {
    return [
      `Once, in ${setting}, ${hero} noticed something odd: ${problem.toLowerCase()}.`,
      `${hero} asked three questions: Who collected the data? What was missing? Who might feel left out?`,
      "Instead of rushing to blame the computer, the class built a better list of favourite genres—together.",
      "They tested a new rule: recommendations must show why they match, in one kid-friendly sentence.",
      "Ending: the library felt fairer—not perfect, but kinder, because humans and AI worked as a team.",
    ].join(" ");
  }, [setting, problem, hero]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">AI Story Generator</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        Pupils choose inputs; the generator weaves a class-safe narrative you can read aloud, dramatise, or extend into a comic strip project.
      </p>
      <GlassCard className="mt-8 space-y-4 p-6">
        <div>
          <label className="text-xs font-semibold text-[var(--muted)]">Setting</label>
          <input className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5" value={setting} onChange={(e) => setSetting(e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-semibold text-[var(--muted)]">Problem</label>
          <input className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5" value={problem} onChange={(e) => setProblem(e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-semibold text-[var(--muted)]">Hero</label>
          <select className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5" value={hero} onChange={(e) => setHero(e.target.value)}>
            {characters.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-white/60 p-4 text-sm leading-relaxed dark:bg-white/5">{story}</div>
      </GlassCard>
    </div>
  );
}
