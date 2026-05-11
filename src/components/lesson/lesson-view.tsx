"use client";

import { useEffect, useMemo, useState, useCallback, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";
import type { Lesson, QuizQuestion } from "@/lib/curriculum";
import { ChevronLeft, ChevronRight, Sparkles, Star, Trophy } from "lucide-react";

type LessonTab = "learn" | "activities" | "quiz" | "project" | "ai";

const TABS: LessonTab[] = ["learn", "activities", "quiz", "project", "ai"];

function parseTab(raw: string | null): LessonTab | null {
  if (!raw) return null;
  return TABS.includes(raw as LessonTab) ? (raw as LessonTab) : null;
}

function LessonHeroBanner({ lesson }: { lesson: Lesson }) {
  if (!lesson.heroImageUrl) return null;
  return (
    <div className="relative mb-6 aspect-video w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-black/5 shadow-lg dark:bg-white/5">
      <Image
        src={lesson.heroImageUrl}
        alt={lesson.heroImageAlt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 896px"
      />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent px-4 py-3 text-xs font-medium text-white">
        Lesson photo · royalty-free (Unsplash)
      </div>
    </div>
  );
}

/**
 * Deck markdown starts with `# Title` then `## Lesson Information…`.
 * Splitting on `\n(?=## )` leaves the first chunk as **only the H1**, so the slide body was empty.
 * Merge that orphan title into the next chunk so slide 1 shows title + lesson information.
 */
function mergeOrphanTitleChunk(chunks: string[]): string[] {
  if (chunks.length < 2) return chunks;
  const first = chunks[0]!;
  const lines = first
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length !== 1) return chunks;
  const line = lines[0]!;
  if (!/^#\s/.test(line) || line.startsWith("##")) return chunks;
  return [`${line}\n\n${chunks[1]!}`, ...chunks.slice(2)];
}

function splitTeacherMarkdown(md: string): string[] {
  if (!md.trim()) return [];
  const raw = md
    .split(/\n(?=## )/)
    .map((c) => c.trim())
    .filter(Boolean);
  return mergeOrphanTitleChunk(raw);
}

function feedbackForQuestion(q: QuizQuestion, isStudentView: boolean): string {
  if (isStudentView || !q.explanation) return q.studentFeedback;
  return `${q.studentFeedback}\n\n**Teacher rationale:** ${q.explanation}`;
}

/** Bold **segments** only (deck body is trusted curriculum markdown). */
function formatInline(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`${keyPrefix}-${i}`} className="font-semibold text-[var(--foreground)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={`${keyPrefix}-${i}`}>{part}</span>;
  });
}

function SlideFormattedBody({ text }: { text: string }) {
  const blocks = text.split(/\n(?=### )/);
  return (
    <div className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1 text-left text-sm leading-snug md:text-base max-h-[min(36vh,400px)]">
      {blocks.map((block, bi) => {
        const trimmed = block.trim();
        if (!trimmed) return null;
        if (trimmed.startsWith("###")) {
          const nl = trimmed.indexOf("\n");
          const head = nl === -1 ? trimmed.replace(/^###\s*/, "") : trimmed.slice(0, nl).replace(/^###\s*/, "");
          const rest = nl === -1 ? "" : trimmed.slice(nl + 1).trim();
          return (
            <section key={bi}>
              <h3 className="border-b border-[var(--border)] pb-2 text-base font-semibold text-[var(--accent)] md:text-lg">{formatInline(head, `h-${bi}`)}</h3>
              <SlideParagraphs content={rest} pKey={`s-${bi}`} />
            </section>
          );
        }
        return <SlideParagraphs key={bi} content={trimmed} pKey={`p-${bi}`} />;
      })}
    </div>
  );
}

function renderProseBlocks(text: string, base: string): ReactNode[] {
  const paras = text.split(/\n\n+/).filter(Boolean);
  return paras.map((para, pi) => {
    const lines = para
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 1) {
      const sub = lines[0]!.match(/^##\s+(.+)$/);
      if (sub) {
        return (
          <h3 key={`${base}-h2-${pi}`} className="text-base font-semibold text-[var(--accent)]/90 md:text-lg">
            {formatInline(sub[1]!, `${base}-sub-${pi}`)}
          </h3>
        );
      }
    }
    if (lines.length && lines.every((l) => l.startsWith("- "))) {
      return (
        <ul key={`${base}-ul-${pi}`} className="list-disc space-y-2.5 pl-5 text-[var(--foreground)]/90">
          {lines.map((line, li) => (
            <li key={li}>{formatInline(line.replace(/^-\s*/, ""), `${base}-li-${pi}-${li}`)}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={`${base}-p-${pi}`} className="text-[var(--foreground)]/90">
        {formatInline(lines.join(" "), `${base}-pr-${pi}`)}
      </p>
    );
  });
}

function SlideParagraphs({ content, pKey }: { content: string; pKey: string }) {
  if (!content.trim()) return null;
  const nodes: ReactNode[] = [];
  const re = /```(?:\w*)?\n([\s\S]*?)```/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(content)) !== null) {
    const before = content.slice(last, m.index).trim();
    if (before) nodes.push(...renderProseBlocks(before, `${pKey}-pre-${k}`));
    nodes.push(
      <pre
        key={`${pKey}-code-${k}`}
        className="overflow-x-auto rounded-xl border border-[var(--border)] bg-black/[0.04] p-4 font-mono text-xs leading-relaxed dark:bg-white/[0.06] md:text-sm"
      >
        {m[1].trim()}
      </pre>,
    );
    last = re.lastIndex;
    k += 1;
  }
  const tail = content.slice(last).trim();
  if (tail) nodes.push(...renderProseBlocks(tail, `${pKey}-tail-${k}`));
  return <div className="space-y-4">{nodes}</div>;
}

function TeacherSlideDeck({ slides, lessonTitle }: { slides: string[]; lessonTitle: string }) {
  const [idx, setIdx] = useState(0);
  const total = slides.length;
  const safeIdx = total ? Math.min(idx, total - 1) : 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, select, [contenteditable=true]")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        setIdx((i) => Math.min(total - 1, i + 1));
      }
      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setIdx((i) => Math.max(0, i - 1));
      }
      if (e.key === "Home") setIdx(0);
      if (e.key === "End") setIdx(Math.max(0, total - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  if (!total) {
    return <GlassCard className="p-8 text-center text-sm text-[var(--muted)]">No slide deck in this view.</GlassCard>;
  }

  const raw = slides[safeIdx] ?? "";
  const lines = raw.split("\n");
  const headline = (lines[0] ?? "Slide").replace(/^#+\s*/, "").trim();
  const body = lines.slice(1).join("\n").trim();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-semibold text-[var(--muted)]">
          Presenter deck · <span className="text-[var(--foreground)]">{lessonTitle}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safeIdx <= 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm font-semibold disabled:opacity-40 dark:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>
          <span className="min-w-[5.5rem] text-center text-sm font-semibold tabular-nums">
            {safeIdx + 1} / {total}
          </span>
          <button
            type="button"
            disabled={safeIdx >= total - 1}
            onClick={() => setIdx((i) => Math.min(total - 1, i + 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-white/70 px-3 py-2 text-sm font-semibold disabled:opacity-40 dark:bg-white/10"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative aspect-video overflow-hidden rounded-2xl border-2 border-[var(--border)] bg-gradient-to-br from-white via-slate-50 to-slate-100 shadow-2xl dark:border-white/10 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] dark:opacity-[0.12]" aria-hidden>
          <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,var(--accent)_0%,transparent_45%),radial-gradient(circle_at_80%_80%,var(--accent-2)_0%,transparent_40%)]" />
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={safeIdx}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
            className="relative flex h-full min-h-0 flex-col px-6 py-6 md:px-12 md:py-10 dark:bg-gradient-to-br dark:from-slate-950/90 dark:to-slate-900/95"
          >
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
              <h2 className="max-w-[90%] text-xl font-bold tracking-tight text-[var(--foreground)] md:text-2xl lg:text-3xl">
                {formatInline(headline, "slide-title")}
              </h2>
              <span className="shrink-0 rounded-full bg-[var(--accent)]/15 px-3 py-1 text-xs font-bold text-[var(--accent)]">Slide {safeIdx + 1}</span>
            </div>
            <SlideFormattedBody text={body} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === safeIdx}
            onClick={() => setIdx(i)}
            className={`h-2.5 rounded-full transition-all ${i === safeIdx ? "w-8 bg-[var(--accent)]" : "w-2.5 bg-[var(--muted)]/40 hover:bg-[var(--muted)]/70"}`}
          />
        ))}
      </div>
      <p className="text-center text-xs text-[var(--muted)]">Tip: use arrow keys or Page Up / Page Down to move between slides.</p>
    </div>
  );
}

export function LessonView({ lesson }: { lesson: Lesson }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isStudentView = searchParams.get("view") === "student";
  const hasTeacherDeck = Boolean(lesson.teacherContent?.trim());
  const [tab, setTab] = useState<LessonTab>("learn");

  const teacherSections = useMemo(() => splitTeacherMarkdown(lesson.teacherContent), [lesson.teacherContent]);

  const syncTabToUrl = useCallback(
    (next: LessonTab) => {
      setTab(next);
      const p = new URLSearchParams(searchParams.toString());
      p.set("tab", next);
      if (isStudentView) p.set("view", "student");
      else p.delete("view");
      const qs = p.toString();
      const current = searchParams.toString();
      if (qs !== current) {
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      }
    },
    [router, pathname, searchParams, isStudentView],
  );

  useEffect(() => {
    const fromUrl = parseTab(searchParams.get("tab"));
    if (fromUrl) {
      setTab(fromUrl);
      return;
    }
    if (isStudentView) setTab("activities");
    else setTab("learn");
  }, [searchParams, isStudentView]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [xpPop, setXpPop] = useState<number | null>(null);

  const scoredQuiz = useMemo(() => lesson.quiz.filter((q) => q.format !== "short-text"), [lesson.quiz]);

  const score = useMemo(() => {
    let correct = 0;
    for (const q of scoredQuiz) {
      if (answers[q.id] === q.correctIndex) correct += 1;
    }
    if (!scoredQuiz.length) return 0;
    return Math.round((correct / scoredQuiz.length) * 100);
  }, [answers, scoredQuiz]);

  function submitQuiz() {
    const gained = Math.round(lesson.rewards.xp * (score / 100));
    setXpPop(gained);
    setTimeout(() => setXpPop(null), 1600);
  }

  const tabLabel = (k: LessonTab) => {
    if (k === "learn") return isStudentView ? "Summary" : "Lesson";
    if (k === "activities") return "Activities";
    if (k === "quiz") return "Mini quiz";
    if (k === "project") return "Project";
    return "AI help";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {isStudentView && (
        <div className="mb-6 rounded-2xl border border-[var(--border)] bg-emerald-500/10 px-4 py-3 text-sm text-[var(--foreground)]/90 dark:bg-emerald-500/15">
          <strong>Pupil view:</strong> you see summaries, activities, quizzes, and projects here. Full teaching decks, scripts, and image prompts stay in the{" "}
          <Link href="/dashboard/teacher" className="font-semibold text-[var(--accent)] underline-offset-2 hover:underline">
            teacher dashboard
          </Link>{" "}
          lesson workspace (educator view).
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-[var(--muted)]">
            <Link href={`/year/${lesson.year}`} className="hover:underline">
              Year {lesson.year}
            </Link>{" "}
            / Lesson {lesson.lessonNumber}
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{lesson.title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">{lesson.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="rounded-2xl border border-[var(--border)] bg-white/60 px-3 py-2 text-xs font-semibold dark:bg-white/5">
            +{lesson.rewards.xp} XP potential
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-white/60 px-3 py-2 text-xs font-semibold dark:bg-white/5">
            {lesson.rewards.badges.join(" • ")}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {TABS.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => syncTabToUrl(k)}
            className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
              tab === k
                ? "bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] text-white"
                : "border border-[var(--border)] bg-white/60 dark:bg-white/5"
            }`}
          >
            {tabLabel(k)}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {tab === "learn" && (
            <>
              {isStudentView ? (
                <GlassCard className="p-6">
                  <LessonHeroBanner lesson={lesson} />
                  <h2 className="text-lg font-semibold">Your lesson summary</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/95">{lesson.studentSummary}</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[var(--border)] bg-white/50 p-4 dark:bg-white/5">
                      <div className="text-xs font-semibold text-[var(--accent)]">What you learned</div>
                      <p className="mt-2 text-sm text-[var(--muted)]">{lesson.studentSummarySections.whatYouLearned}</p>
                    </div>
                    <div className="rounded-2xl border border-[var(--border)] bg-white/50 p-4 dark:bg-white/5">
                      <div className="text-xs font-semibold text-[var(--accent)]">Why it matters</div>
                      <p className="mt-2 text-sm text-[var(--muted)]">{lesson.studentSummarySections.whyItMatters}</p>
                    </div>
                    <div className="rounded-2xl border border-[var(--border)] bg-white/50 p-4 sm:col-span-2 dark:bg-white/5">
                      <div className="text-xs font-semibold text-[var(--accent)]">Real-world examples</div>
                      <p className="mt-2 text-sm text-[var(--muted)]">{lesson.studentSummarySections.realWorldExamples}</p>
                    </div>
                    <div className="rounded-2xl border border-[var(--border)] bg-white/50 p-4 sm:col-span-2 dark:bg-white/5">
                      <div className="text-xs font-semibold text-[var(--accent)]">Simple explanation</div>
                      <p className="mt-2 text-sm text-[var(--muted)]">{lesson.studentSummarySections.simplifiedExplanation}</p>
                    </div>
                  </div>
                </GlassCard>
              ) : (
                <div className="space-y-4">
                  <LessonHeroBanner lesson={lesson} />
                  <GlassCard className="p-6">
                    <h2 className="text-lg font-semibold">Lesson information</h2>
                    <dl className="mt-4 space-y-3 text-sm">
                      <div>
                        <dt className="font-semibold text-[var(--muted)]">Duration</dt>
                        <dd>{lesson.lessonInformation.durationBand}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[var(--muted)]">XP reward</dt>
                        <dd>{lesson.lessonInformation.xpReward} XP</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[var(--muted)]">Learning objectives</dt>
                        <dd>
                          <ul className="mt-1 list-disc space-y-1 pl-5">
                            {lesson.lessonInformation.learningObjectives.map((o) => (
                              <li key={o}>{o}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[var(--muted)]">Curriculum objectives</dt>
                        <dd>
                          <ul className="mt-1 list-disc space-y-1 pl-5 text-[var(--muted)]">
                            {lesson.lessonInformation.curriculumObjectives.map((o) => (
                              <li key={o}>{o}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[var(--muted)]">Key vocabulary</dt>
                        <dd className="mt-1 flex flex-wrap gap-2">
                          {lesson.lessonInformation.keyVocabulary.map((v) => (
                            <span key={v} className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold dark:bg-white/10">
                              {v}
                            </span>
                          ))}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[var(--muted)]">Lesson outcomes</dt>
                        <dd>
                          <ul className="mt-1 list-disc space-y-1 pl-5 text-[var(--muted)]">
                            {lesson.lessonInformation.lessonOutcomes.map((o) => (
                              <li key={o}>{o}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    </dl>
                  </GlassCard>

                  <div>
                    <h2 className="mb-2 text-lg font-semibold">Teaching deck</h2>
                    <p className="mb-4 text-xs text-[var(--muted)]">
                      One slide at a time—like a projected lesson deck. Use Next / Previous or keyboard arrows.
                    </p>
                    {hasTeacherDeck ? (
                      <TeacherSlideDeck key={lesson.slug} slides={teacherSections} lessonTitle={lesson.title} />
                    ) : (
                      <GlassCard className="p-6 text-sm text-[var(--muted)]">Teaching deck loads in educator view.</GlassCard>
                    )}
                  </div>

                  <GlassCard className="p-6">
                    <h3 className="text-sm font-semibold">Homework</h3>
                    <p className="mt-2 text-sm text-[var(--muted)]">{lesson.homework}</p>
                    <h3 className="mt-6 text-sm font-semibold">Revision</h3>
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
                      {lesson.revision.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </GlassCard>
                </div>
              )}
            </>
          )}

          {tab === "activities" && (
            <div className="grid gap-4">
              {lesson.activities.map((a, idx) => (
                <GlassCard key={a.id} className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-[var(--muted)]">
                        Activity {idx + 1} • {a.type.replaceAll("-", " ")} • {a.minutes} min
                      </div>
                      <div className="mt-1 text-lg font-semibold">{a.title}</div>
                    </div>
                    <Star className="h-5 w-5 text-amber-400" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{a.instructions}</p>
                  {a.materials && (
                    <p className="mt-3 text-sm">
                      <span className="font-semibold">Materials: </span>
                      <span className="text-[var(--muted)]">{a.materials}</span>
                    </p>
                  )}
                  <p className="mt-3 text-sm">
                    <span className="font-semibold">Success criteria: </span>
                    <span className="text-[var(--muted)]">{a.successCriteria}</span>
                  </p>
                  {!isStudentView && (a.teacherSetup || a.assessmentOpportunities) && (
                    <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm dark:bg-amber-500/10">
                      {a.teacherSetup && (
                        <p>
                          <span className="font-semibold text-amber-800 dark:text-amber-200">Teacher setup: </span>
                          <span className="text-[var(--muted)]">{a.teacherSetup}</span>
                        </p>
                      )}
                      {a.assessmentOpportunities && (
                        <p className={a.teacherSetup ? "mt-2" : ""}>
                          <span className="font-semibold text-amber-800 dark:text-amber-200">Assessment: </span>
                          <span className="text-[var(--muted)]">{a.assessmentOpportunities}</span>
                        </p>
                      )}
                    </div>
                  )}
                </GlassCard>
              ))}
            </div>
          )}

          {tab === "quiz" && (
            <GlassCard className="p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">Knowledge check</h2>
                <div className="text-sm font-semibold text-[var(--muted)]">Score: {score}%</div>
              </div>
              <div className="mt-6 space-y-6">
                {lesson.quiz.map((q, i) => (
                  <div key={q.id} className="rounded-2xl border border-[var(--border)] bg-white/50 p-4 dark:bg-white/5">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                      <span>
                        Q{i + 1}. {q.question}
                      </span>
                      <span className="rounded-full bg-black/5 px-2 py-0.5 text-[10px] font-semibold uppercase text-[var(--muted)] dark:bg-white/10">
                        {q.format.replace("-", " ")}
                      </span>
                    </div>
                    {q.format === "short-text" ? (
                      <div className="mt-3 text-sm text-[var(--muted)]">
                        <p>Write your two sentences on paper or in your book, then self-check honestly.</p>
                        <ul className="mt-3 list-disc space-y-1 pl-5">
                          {q.options.map((opt) => (
                            <li key={opt}>{opt}</li>
                          ))}
                        </ul>
                        <div className="mt-4 grid gap-2">
                          {q.options.map((opt, idx) => (
                            <label key={opt} className="flex cursor-pointer items-start gap-2 rounded-xl border border-transparent px-2 py-2 hover:bg-white/60 dark:hover:bg-white/10">
                              <input
                                type="radio"
                                name={q.id}
                                checked={answers[q.id] === idx}
                                onChange={() => setAnswers((s) => ({ ...s, [q.id]: idx }))}
                              />
                              <span className="text-sm">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-3 grid gap-2">
                        {q.options.map((opt, idx) => (
                          <label key={opt} className="flex cursor-pointer items-start gap-2 rounded-xl border border-transparent px-2 py-2 hover:bg-white/60 dark:hover:bg-white/10">
                            <input
                              type="radio"
                              name={q.id}
                              checked={answers[q.id] === idx}
                              onChange={() => setAnswers((s) => ({ ...s, [q.id]: idx }))}
                            />
                            <span className="text-sm">{opt}</span>
                          </label>
                        ))}
                      </div>
                    )}
                    {answers[q.id] !== undefined && (
                      <p className="mt-3 whitespace-pre-wrap text-xs text-[var(--muted)]">
                        <span className="font-semibold text-[var(--foreground)]">Feedback: </span>
                        {feedbackForQuestion(q, isStudentView)}
                      </p>
                    )}
                    {!isStudentView && q.format === "short-text" && q.exemplarAnswer && (
                      <p className="mt-3 rounded-xl border border-[var(--border)] bg-white/60 p-3 text-xs text-[var(--muted)] dark:bg-white/5">
                        <span className="font-semibold text-[var(--foreground)]">Teacher exemplar: </span>
                        {q.exemplarAnswer}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={submitQuiz}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-5 py-3 text-sm font-semibold text-white"
              >
                <Trophy className="h-4 w-4" />
                Bank XP (practice)
              </button>
            </GlassCard>
          )}

          {tab === "project" && (
            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold">{lesson.project.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{lesson.project.brief}</p>
              <h3 className="mt-6 text-sm font-semibold">Deliverables</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm">
                {lesson.project.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <h3 className="mt-6 text-sm font-semibold">Rubric hints</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
                {lesson.project.rubricHints.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              {!isStudentView && lesson.project.presentationGuidance && (
                <h3 className="mt-6 text-sm font-semibold">Presentation guidance</h3>
              )}
              {!isStudentView && lesson.project.presentationGuidance && (
                <p className="mt-2 text-sm text-[var(--muted)]">{lesson.project.presentationGuidance}</p>
              )}
              {!isStudentView && lesson.project.differentiation && (
                <h3 className="mt-6 text-sm font-semibold">Differentiation</h3>
              )}
              {!isStudentView && lesson.project.differentiation && (
                <p className="mt-2 text-sm text-[var(--muted)]">{lesson.project.differentiation}</p>
              )}
              <h3 className="mt-6 text-sm font-semibold">Extension tasks</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
                {lesson.extensionTasks.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </GlassCard>
          )}

          {tab === "ai" && (
            <GlassCard className="p-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[var(--accent)]" />
                <h2 className="text-lg font-semibold">AI helper prompts (use with a teacher)</h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-[var(--muted)]">
                {lesson.aiHelperPrompts.map((p) => (
                  <li key={p} className="rounded-2xl border border-[var(--border)] bg-white/50 p-3 dark:bg-white/5">
                    {p}
                  </li>
                ))}
              </ul>
              <Link href="/ai-tutor" className="mt-6 inline-flex text-sm font-semibold text-[var(--accent)] hover:underline">
                Open the full AI Tutor workspace →
              </Link>
            </GlassCard>
          )}
        </div>

        <div className="space-y-4">
          {!isStudentView && lesson.imagePrompt && (
            <GlassCard className="p-5">
              <div className="text-sm font-semibold">Lesson image prompt (educators)</div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">{lesson.imagePrompt}</p>
            </GlassCard>
          )}
          <GlassCard className="p-5">
            <div className="text-sm font-semibold">Rewards</div>
            <div className="mt-2 text-sm text-[var(--muted)]">
              XP: {lesson.rewards.xp} • Coins: {lesson.rewards.coins}
            </div>
            <div className="mt-2 text-xs text-[var(--muted)]">{lesson.rewards.badges.join(", ")}</div>
          </GlassCard>
        </div>
      </div>

      <AnimatePresence>
        {xpPop !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-6 right-6 z-50 rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm font-semibold shadow-xl backdrop-blur-xl"
          >
            +{xpPop} XP banked (demo)
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
