"use client";

import { useEffect, useRef, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Bot, MessageCircle, Sparkles, Wand2 } from "lucide-react";

const personas = [
  { id: "robot", label: "Robot Tutor", emoji: "🤖" },
  { id: "space", label: "Space Scientist", emoji: "🚀" },
  { id: "wizard", label: "Wizard Teacher", emoji: "🧙" },
  { id: "dragon", label: "Friendly Dragon", emoji: "🐉" },
  { id: "owl", label: "Cyber Owl", emoji: "🦉" },
  { id: "pixel", label: "Pixel Bot", emoji: "👾" },
];

const suggested = [
  "Explain this lesson like I am Year 2.",
  "Give me a hint for my project—do not do it for me.",
  "Quiz me with 3 questions about fairness in AI.",
  "What is a misconception people believe about AI?",
];

export default function AiTutorPage() {
  const [year, setYear] = useState(4);
  const [lessonTitle, setLessonTitle] = useState("Fairness in AI");
  const [persona, setPersona] = useState(personas[0]!.id);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "tutor"; text: string }[]>([
    { role: "tutor", text: "Hi, I am Nova. Tell me what you are learning and what feels tricky—I will guide you with questions." },
  ]);
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function send(extra?: string) {
    const text = (extra ?? input).trim();
    if (!text) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text }]);
    setLoading(true);
    const res = await fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text, year, lessonTitle, persona }),
    });
    const data = (await res.json()) as { reply?: string };
    setMessages((m) => [...m, { role: "tutor", text: data.reply ?? "Hmm—try asking again in your own words." }]);
    setLoading(false);
  }

  function speakLast() {
    const last = [...messages].reverse().find((m) => m.role === "tutor");
    if (!last) return;
    const u = new SpeechSynthesisUtterance(last.text);
    u.rate = year <= 2 ? 0.9 : 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard className="p-6 lg:col-span-1">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[var(--accent)]" />
            <div className="text-lg font-semibold">Tutor controls</div>
          </div>
          <label className="mt-4 block text-xs font-semibold text-[var(--muted)]">Year group</label>
          <select
            className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6].map((y) => (
              <option key={y} value={y}>
                Year {y}
              </option>
            ))}
          </select>
          <label className="mt-4 block text-xs font-semibold text-[var(--muted)]">Lesson anchor (optional)</label>
          <input
            className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
            value={lessonTitle}
            onChange={(e) => setLessonTitle(e.target.value)}
          />
          <div className="mt-4 text-xs font-semibold text-[var(--muted)]">Avatar theme</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {personas.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPersona(p.id)}
                className={`rounded-2xl border px-2 py-2 text-left text-xs font-semibold ${
                  persona === p.id ? "border-[var(--accent)] bg-white/80 dark:bg-white/10" : "border-[var(--border)] bg-white/50 dark:bg-white/5"
                }`}
              >
                <span className="mr-1">{p.emoji}</span>
                {p.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={speakLast}
            className="mt-4 w-full rounded-2xl border border-[var(--border)] px-3 py-2 text-sm font-semibold"
          >
            Read last tutor message aloud
          </button>
          <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
            If <code className="font-mono">OPENAI_API_KEY</code> is configured, responses can route through your model with a strict child-safety system prompt. Otherwise Nova uses guided on-device fallbacks.
          </p>
        </GlassCard>

        <GlassCard className="p-0 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-[var(--accent)]" />
              <div>
                <div className="text-sm font-semibold">Nova Tutor</div>
                <div className="text-xs text-[var(--muted)]">Hints • steps • quizzes • debugging mindset</div>
              </div>
            </div>
            <MessageCircle className="h-5 w-5 text-[var(--muted)]" />
          </div>
          <div className="h-[480px] space-y-3 overflow-auto px-5 py-4">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === "user" ? "bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white" : "border border-[var(--border)] bg-white/70 dark:bg-white/5"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-xs text-[var(--muted)]">Nova is thinking…</div>}
            <div ref={endRef} />
          </div>
          <div className="border-t border-[var(--border)] px-5 py-4">
            <div className="flex flex-wrap gap-2">
              {suggested.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-[var(--border)] bg-white/60 px-3 py-1 text-xs font-semibold dark:bg-white/5">
                  <Wand2 className="mr-1 inline h-3 w-3" />
                  {s}
                </button>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input
                className="flex-1 rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm dark:bg-white/5"
                placeholder="Ask Nova…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
              />
              <button type="button" onClick={() => send()} className="rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-2 text-sm font-semibold text-white">
                Send
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
