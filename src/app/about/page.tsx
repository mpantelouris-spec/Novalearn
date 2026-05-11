import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight">About NovaLearn AI</h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
          NovaLearn AI is a primary-focused Artificial Intelligence & Digital Intelligence platform for pupils aged 5–11. It is designed for UK schools and families who want rigorous learning, modern interactivity, and child-safe systems—not gimmicks.
        </p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <GlassCard className="p-6">
          <h2 className="text-lg font-semibold">Pedagogy first</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            Lessons include objectives, teacher notes, activities, quizzes, projects, homework, revision, and AI helper prompts—so teaching teams can run a full academic year with confidence.
          </p>
        </GlassCard>
        <GlassCard className="p-6">
          <h2 className="text-lg font-semibold">Safety by design</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            The product patterns emphasise moderation, least-privilege sharing, adult oversight for AI chat, STOP–THINK–ASK routines, and privacy education across every year group.
          </p>
        </GlassCard>
        <GlassCard className="p-6">
          <h2 className="text-lg font-semibold">Inclusive classrooms</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            Accessibility settings support dyslexia-friendly typography, contrast, sizing, keyboard navigation, and read-aloud workflows—because great AI education must be usable AI education.
          </p>
        </GlassCard>
      </div>

      <div className="mt-10">
        <Link href="/curriculum" className="text-sm font-semibold text-[var(--accent)] hover:underline">
          Explore the full curriculum →
        </Link>
      </div>
    </div>
  );
}
