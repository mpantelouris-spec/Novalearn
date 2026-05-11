"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";

export default function StudyPlannerClient() {
  const [topics, setTopics] = useState("Fairness, privacy, coding review");
  const [minutes, setMinutes] = useState(30);
  const plan = [
    `Warm-up retrieval (${Math.max(5, Math.floor(minutes * 0.15))} min): vocabulary charades.`,
    `Main block (${Math.floor(minutes * 0.55)} min): ${topics.split(",")[0]?.trim() ?? "core topic"} with pair reasoning.`,
    `Low-stakes check (${Math.floor(minutes * 0.2)} min): 5 MCQs from Quiz Arena bank.`,
    `Plenary (${Math.max(5, Math.floor(minutes * 0.1))} min): one improvement goal for tomorrow.`,
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">AI Study Planner</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        Generates a realistic revision timetable from your inputs. Teachers can lock templates per class from the teacher dashboard.
      </p>
      <GlassCard className="mt-8 p-6">
        <label className="text-xs font-semibold text-[var(--muted)]">Focus topics (comma separated)</label>
        <textarea className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 p-3 text-sm dark:bg-white/5" rows={3} value={topics} onChange={(e) => setTopics(e.target.value)} />
        <label className="mt-4 block text-xs font-semibold text-[var(--muted)]">Minutes available</label>
        <input type="number" className="mt-2 w-40 rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5" value={minutes} min={15} max={120} onChange={(e) => setMinutes(Number(e.target.value))} />
        <div className="mt-6 text-sm font-semibold">Suggested plan</div>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[var(--muted)]">
          {plan.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      </GlassCard>
    </div>
  );
}
