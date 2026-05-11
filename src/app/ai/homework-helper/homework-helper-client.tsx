"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";

export default function HomeworkHelperClient() {
  const [task, setTask] = useState("Explain why ‘accuracy’ alone is not enough for fairness.");
  const steps = [
    "Rewrite the question in your own words (one sentence).",
    "List two stakeholders who might experience different errors.",
    "Find one metric besides accuracy (e.g., false positive rate) and define it simply.",
    "Write a conclusion that includes a precaution: what you would still check in real life.",
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">AI Homework Helper</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        This helper never replaces your sentences—it scaffolds planning, checks structure, and asks for evidence before you draft.
      </p>
      <GlassCard className="mt-8 p-6">
        <label className="text-xs font-semibold text-[var(--muted)]">Homework prompt</label>
        <textarea className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 p-3 text-sm dark:bg-white/5" rows={4} value={task} onChange={(e) => setTask(e.target.value)} />
        <div className="mt-6 text-sm font-semibold">Step scaffold (edit as you go)</div>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[var(--muted)]">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </GlassCard>
    </div>
  );
}
