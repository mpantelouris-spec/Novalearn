"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Brain,
  Gamepad2,
  LineChart,
  Shield,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CURRICULUM_TOTAL_LESSONS } from "@/lib/curriculum";

const stats = [
  { label: "Structured lessons", value: `${CURRICULUM_TOTAL_LESSONS}+`, hint: "AI & digital intelligence" },
  { label: "Year groups", value: "6", hint: "Year 1 → Year 6" },
  { label: "Guided tutor modes", value: "12+", hint: "Hints, steps, quizzes" },
  { label: "Coding missions", value: "40+", hint: "Blockly + challenges" },
];

const testimonials = [
  {
    quote:
      "Finally, an AI curriculum that is not hype—pupils can explain fairness, data, and safety with real vocabulary.",
    name: "Ms. A. Patel",
    role: "Computing Lead, Midlands primary",
  },
  {
    quote: "The dashboards make parents feel included. My daughter actually talks about ‘training data’ at dinner—in a good way.",
    name: "Jordan M.",
    role: "Parent, Year 4",
  },
  {
    quote: "The game world + quiz arena gives me quick classroom wins without sacrificing rigour.",
    name: "Mr. C. Hughes",
    role: "Year 5 class teacher",
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-[var(--accent)]/20 blur-3xl animate-float" />
          <div className="absolute right-[-40px] top-10 h-80 w-80 rounded-full bg-[var(--accent-2)]/20 blur-3xl animate-float [animation-delay:1.2s]" />
          <div className="absolute bottom-[-60px] left-1/3 h-72 w-72 rounded-full bg-[var(--accent-3)]/15 blur-3xl animate-twinkle" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/50 px-3 py-1 text-xs font-semibold text-[var(--muted)] dark:bg-white/5">
                <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                UK primary • AI & digital intelligence • Ages 5–11
              </div>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                The future of learning starts{" "}
                <span className="bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent-3)] bg-clip-text text-transparent">
                  here
                </span>
                .
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                NovaLearn AI combines structured curriculum, playful progression, creative computing, and a guided tutor—so pupils learn how AI works, when to trust it, and how to stay safe.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-5 py-3 text-sm font-semibold text-white shadow-[var(--glow)] transition hover:brightness-110"
                >
                  Start learning <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/coding/playground"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-5 py-3 text-sm font-semibold hover:shadow-lg dark:bg-white/5"
                >
                  Try coding <Bot className="h-4 w-4" />
                </Link>
                <Link
                  href="/ai-tutor"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-5 py-3 text-sm font-semibold hover:shadow-lg dark:bg-white/5"
                >
                  Meet the AI tutor <Brain className="h-4 w-4" />
                </Link>
                <Link
                  href="/curriculum"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/60 px-5 py-3 text-sm font-semibold hover:shadow-lg dark:bg-white/5"
                >
                  Explore lessons <LineChart className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
                <span className="rounded-full border border-[var(--border)] bg-white/50 px-3 py-1 dark:bg-white/5">COPPA-aware patterns</span>
                <span className="rounded-full border border-[var(--border)] bg-white/50 px-3 py-1 dark:bg-white/5">Teacher approvals</span>
                <span className="rounded-full border border-[var(--border)] bg-white/50 px-3 py-1 dark:bg-white/5">Accessibility profiles</span>
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.5 }} className="relative">
            <GlassCard className="relative overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-60" />
              <div className="relative grid gap-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">Live classroom preview</div>
                  <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Safe mode on
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--border)] bg-white/60 p-4 dark:bg-white/5">
                    <div className="text-xs text-[var(--muted)]">Today’s mission</div>
                    <div className="mt-1 text-sm font-semibold">Ethics lab: fair or biased?</div>
                    <div className="mt-3 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                      <div className="h-2 w-[72%] rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]" />
                    </div>
                    <div className="mt-2 text-xs text-[var(--muted)]">72% complete • +120 XP available</div>
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-white/60 p-4 dark:bg-white/5">
                    <div className="text-xs text-[var(--muted)]">Nova tutor</div>
                    <div className="mt-2 space-y-2 text-sm">
                      <div className="rounded-xl bg-slate-900/5 p-2 text-xs dark:bg-white/10">“What evidence would change your mind?”</div>
                      <div className="rounded-xl bg-gradient-to-r from-[var(--accent)]/15 to-[var(--accent-2)]/15 p-2 text-xs">
                        Guided hint • step-by-step • quiz me
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold dark:bg-white/10">
                    <Gamepad2 className="mr-1 inline h-3 w-3" />
                    Game world
                  </span>
                  <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold dark:bg-white/10">
                    <Trophy className="mr-1 inline h-3 w-3" />
                    Quiz arena
                  </span>
                  <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold dark:bg-white/10">
                    <Shield className="mr-1 inline h-3 w-3" />
                    Moderation
                  </span>
                </div>
              </div>
            </GlassCard>
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-transparent opacity-40 blur-2xl" />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <GlassCard key={s.label} className="p-5">
              <div className="text-3xl font-semibold tracking-tight">{s.value}</div>
              <div className="mt-1 text-sm font-semibold">{s.label}</div>
              <div className="mt-1 text-xs text-[var(--muted)]">{s.hint}</div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <GlassCard className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold">Teachers & pupils</div>
            <p className="mt-1 max-w-xl text-sm text-[var(--muted)]">
              <Link href="/dashboard/teacher" className="font-semibold text-[var(--accent)] hover:underline">
                Teacher dashboard
              </Link>{" "}
              lists all 180 lessons. The{" "}
              <Link href="/dashboard/student" className="font-semibold text-[var(--accent)] hover:underline">
                student hub
              </Link>{" "}
              focuses on summaries, activities, and projects.
            </p>
          </div>
          <div className="flex flex-shrink-0 flex-wrap gap-2">
            <Link
              href="/dashboard/teacher"
              className="inline-flex rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-2 text-sm font-semibold text-white"
            >
              All lessons
            </Link>
            <Link href="/dashboard/student" className="inline-flex rounded-2xl border border-[var(--border)] px-4 py-2 text-sm font-semibold">
              Pupil hub
            </Link>
          </div>
        </GlassCard>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Built like a real edtech product</h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
              Curriculum depth meets playful progression: streaks, XP, achievements, leaderboards, portfolios, and classroom-ready workflows.
            </p>
          </div>
          <Link href="/pricing" className="text-sm font-semibold text-[var(--accent)] hover:underline">
            View pricing →
          </Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            {
              title: "Khan-style structure",
              body: "Units, lessons, checks for understanding, revision loops, and teacher notes aligned to classroom delivery.",
              icon: LineChart,
            },
            {
              title: "Duolingo-style motivation",
              body: "Streaks, coins, levels, daily goals, boss quizzes, and seasonal challenges—without losing pedagogical intent.",
              icon: Trophy,
            },
            {
              title: "Scratch-style creation",
              body: "Blockly missions, sprite movement, collisions, sounds, and shareable projects with portfolio evidence.",
              icon: Bot,
            },
          ].map((f) => (
            <GlassCard key={f.title} className="p-6">
              <f.icon className="h-6 w-6 text-[var(--accent)]" />
              <div className="mt-3 text-lg font-semibold">{f.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{f.body}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">Voices from the school community</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {testimonials.map((t) => (
            <GlassCard key={t.name} className="p-6">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/90">“{t.quote}”</p>
              <div className="mt-4 text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-[var(--muted)]">{t.role}</div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
