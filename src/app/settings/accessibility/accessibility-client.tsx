"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";

export function AccessibilityClient() {
  const [dyslexia, setDyslexia] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [fontPct, setFontPct] = useState(100);

  useEffect(() => {
    document.documentElement.classList.toggle("dyslexia-font", dyslexia);
    document.documentElement.classList.toggle("high-contrast", highContrast);
    document.documentElement.style.fontSize = `${fontPct}%`;
  }, [dyslexia, highContrast, fontPct]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Accessibility</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        Profiles can be saved per device or synced per account. Read-aloud is available in the AI Tutor via browser speech synthesis.
      </p>
      <GlassCard className="mt-8 space-y-5 p-6">
        <label className="flex items-center justify-between gap-3 text-sm font-semibold">
          Dyslexia-friendly typography
          <input type="checkbox" checked={dyslexia} onChange={(e) => setDyslexia(e.target.checked)} />
        </label>
        <label className="flex items-center justify-between gap-3 text-sm font-semibold">
          High contrast (experimental)
          <input type="checkbox" checked={highContrast} onChange={(e) => setHighContrast(e.target.checked)} />
        </label>
        <div>
          <div className="text-sm font-semibold">Base font size ({fontPct}%)</div>
          <input type="range" min={90} max={130} value={fontPct} onChange={(e) => setFontPct(Number(e.target.value))} className="mt-2 w-full" />
        </div>
      </GlassCard>
    </div>
  );
}
