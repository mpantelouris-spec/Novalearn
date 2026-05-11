"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { getAllLessons, type Lesson } from "@/lib/curriculum";
import { Flame, Timer, Trophy } from "lucide-react";

function pickLesson(seed: number): Lesson {
  const all = getAllLessons();
  return all[seed % all.length]!;
}

export default function QuizArenaPage() {
  const [seed, setSeed] = useState(11);
  const lesson = useMemo(() => pickLesson(seed), [seed]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [seconds, setSeconds] = useState(60);
  const playableQuiz = useMemo(() => {
    const p = lesson.quiz.filter((q) => q.format !== "short-text");
    return p.length ? p : lesson.quiz;
  }, [lesson.quiz]);
  const q = playableQuiz[idx] ?? playableQuiz[0];

  useEffect(() => {
    setIdx(0);
    setChoice(null);
  }, [seed, lesson.slug]);

  useEffect(() => {
    const t = window.setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 60));
    }, 1000);
    return () => window.clearInterval(t);
  }, []);

  function resetRound() {
    setIdx(0);
    setScore(0);
    setChoice(null);
    setStreak(0);
    setSeconds(60);
  }

  function next() {
    if (!q || choice === null) return;
    if (choice === q.correctIndex) {
      setScore((s) => s + 100 + streak * 10);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
    setChoice(null);
    if (idx + 1 < playableQuiz.length) setIdx((i) => i + 1);
    else setSeed((s) => s + 17);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Quiz Arena</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Timed practice pulls real questions from the live curriculum engine. Boss battles use multi-step reasoning streaks.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-3 py-2 text-xs font-semibold dark:bg-white/5">
            <Timer className="h-4 w-4" /> {seconds}s
          </div>
          <div className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-3 py-2 text-xs font-semibold dark:bg-white/5">
            <Flame className="h-4 w-4 text-orange-500" /> {streak} streak
          </div>
        </div>
      </div>

      <GlassCard className="mt-8 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-[var(--muted)]">
            Source lesson: Year {lesson.year} • {lesson.title}
          </div>
          <div className="text-sm font-semibold">Score: {score}</div>
        </div>
        {q && (
          <div className="mt-6">
            <div className="text-lg font-semibold">{q.question}</div>
            <div className="mt-4 grid gap-2">
              {q.options.map((opt, i) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setChoice(i)}
                  className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold ${
                    choice === i ? "border-[var(--accent)] bg-white/80 dark:bg-white/10" : "border-[var(--border)] bg-white/50 dark:bg-white/5"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {choice !== null && <p className="mt-4 text-xs text-[var(--muted)]">{q.studentFeedback || q.explanation}</p>}
            <div className="mt-6 flex flex-wrap gap-2">
              <button type="button" disabled={choice === null} onClick={next} className="rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40">
                {idx + 1 < playableQuiz.length ? "Next" : "New boss set"}
              </button>
              <button type="button" onClick={resetRound} className="rounded-2xl border border-[var(--border)] px-4 py-2 text-sm font-semibold">
                Reset
              </button>
              <Link href={`/learn/year/${lesson.year}/${lesson.slug}`} className="rounded-2xl border border-[var(--border)] px-4 py-2 text-sm font-semibold">
                Open full lesson
              </Link>
            </div>
          </div>
        )}
      </GlassCard>

      <AnimatePresence>
        {streak >= 3 && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 flex items-center gap-2 text-sm font-semibold text-amber-500">
            <Trophy className="h-4 w-4" /> Streak bonus unlocked (+10 per correct)
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
