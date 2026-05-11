import type { LessonInformation, YearGroup } from "./types";
import {
  classifyLessonTheme,
  formatSlideBlock,
  pickMicroActivities,
  pickResearchLines,
} from "./lessonEnrichment";

function lessonDurationLine(year: YearGroup): string {
  const lines: Record<YearGroup, string> = {
    1: "20–30 minutes (Key Stage 1 AI foundations)",
    2: "30–40 minutes (Key Stage 1 deepening)",
    3: "40–50 minutes (Lower Key Stage 2 investigations)",
    4: "45–60 minutes (Lower Key Stage 2 ethics and systems)",
    5: "60 minutes (Upper Key Stage 2 innovation lab)",
    6: "60–75 minutes (Upper Key Stage 2 research and debate)",
  };
  return lines[year];
}

function complexityLine(year: YearGroup, title: string): string {
  if (year <= 2)
    return `This session keeps “${title}” concrete, playful, and teacher-led while planting precise vocabulary for AI literacy.`;
  if (year <= 4)
    return `This session explores “${title}” through investigations, ethical discussion, and collaborative reasoning about real-world impacts.`;
  return `This session treats “${title}” as an innovation challenge: research habits, evaluation, governance, and systems thinking are foregrounded.`;
}

export function buildLessonInformationBlock(
  year: YearGroup,
  _lessonNumber: number,
  title: string,
  learningObjectives: string[],
  curriculumObjectives: string[],
  keyVocabulary: string[],
  lessonOutcomes: string[],
  xpReward: number,
): LessonInformation {
  return {
    lessonTitle: title,
    yearGroup: year,
    durationBand: lessonDurationLine(year),
    xpReward,
    learningObjectives,
    curriculumObjectives,
    keyVocabulary,
    lessonOutcomes,
  };
}

type Slide = { title: string; minutes: number; body: string };

function pushSlide(slides: Slide[], title: string, minutes: number, body: string) {
  slides.push({ title, minutes, body });
}

/**
 * Many short `##` slides (one section per slide) so teachers rarely scroll inside a slide.
 * Each slide includes research/context, a tight script, and a micro-activity.
 */
export function buildTeacherDeckMarkdown(
  year: YearGroup,
  lessonNumber: number,
  title: string,
  info: LessonInformation,
  imagePrompt: string,
): string {
  const theme = classifyLessonTheme(title);
  const research = pickResearchLines(theme, title, year, lessonNumber, 14);
  const micro = pickMicroActivities(theme, year, lessonNumber, 18);
  let ri = 0;
  let mi = 0;
  const nextR = () => research[Math.min(ri++, research.length - 1)]!;
  const nextM = () => micro[Math.min(mi++, micro.length - 1)]!;

  const slides: Slide[] = [];

  pushSlide(
    slides,
    `Today: ${title}`,
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Welcome pupils to our digital intelligence lesson. Today’s focus is **${title}**. ${complexityLine(year, title)} Keep answers kind, curious, and safe for school.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Lesson information · Time & rewards",
    2,
    formatSlideBlock({
      research: `This lesson sits in **Year ${year}** of the Nova sequence. Duration band: **${lessonDurationLine(year)}**.`,
      say: `Explain that pupils can earn **${info.xpReward} XP** for thoughtful participation, not speed. Remind them of classroom routines for devices and discussions.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Learning objectives (read together)",
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Read objectives slowly. After each, ask: **“What would it look like if you could already do this?”** Paraphrase in child-friendly language where needed:\n\n${info.learningObjectives.map((o) => `• ${o}`).join("\n")}`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Curriculum objectives (digital intelligence strand)",
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Connect to UK primary computing and citizenship aims—online safety, critical thinking, and understanding technology in society:\n\n${info.curriculumObjectives.map((o) => `• ${o}`).join("\n")}`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Key vocabulary wall",
    3,
    formatSlideBlock({
      research: `Vocabulary for **${title}** anchors discussion: ${info.keyVocabulary.join(", ")}.`,
      say: `Say each word, model a sentence, then ask pairs to invent a second example sentence using **${pickWord(info.keyVocabulary, lessonNumber)}** correctly.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Lesson outcomes (success looks like…)",
    2,
    formatSlideBlock({
      research: nextR(),
      say: `Share outcomes as a checklist pupils can self-scan at the end:\n\n${info.lessonOutcomes.map((o) => `• ${o}`).join("\n")}`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Hook — why this topic matters now",
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Use a concrete hook tied to **${title}** (object, short clip, or story). Name one place pupils might meet this idea outside school—streaming, maps, school laptops, or accessibility tools—without naming unsafe sites.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Starter question",
    2,
    formatSlideBlock({
      research: nextR(),
      say: `Ask: “When you hear **${title}**, what is the first example you think of—and is it mostly **helpful**, **risky**, or **both**?” Collect three examples on the board.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Prior learning bridge",
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Remind pupils that AI learns **patterns from examples**, not magic. Ask how today’s title connects to a previous lesson word (e.g. data, prediction, fairness).`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Main teaching · Inputs → model → outputs",
    4,
    formatSlideBlock({
      research: nextR(),
      say: `Draw three boxes: **inputs**, **model**, **outputs**. Walk through **${title}** as a story: what information goes in, what guess comes out, who uses the result.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Misconception check",
    3,
    formatSlideBlock({
      research: nextR(),
      say:
        year <= 2
          ? `Challenge the myth “AI knows everything.” Model a wrong-but-confident answer and show how to check with a trusted adult or book.`
          : `Challenge “the computer is neutral.” Explain that choices in data, design, and deployment embed values—especially for **${title}**.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Real-world UK examples (age-appropriate)",
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Offer two teacher-curated examples (school laptop suggestions, captions, traffic lights, translation, library search). Ask: “Where is the **human** still responsible?”`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Guided discussion — who benefits?",
    4,
    formatSlideBlock({
      research: nextR(),
      say: `Facilitate: Who benefits from this system? Who might be overlooked? What evidence would you need before trusting it for **${title}**?`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Guided discussion — risks & safeguards",
    4,
    formatSlideBlock({
      research: nextR(),
      say: `Keep tone hopeful but honest. Link to STOP–THINK–ASK, consent, and telling an adult if something feels off online.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Interactive block A — set-up",
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Introduce materials and roles (scribe, speaker, checker). Clarify success: everyone contributes one idea linked to **${title}**.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Interactive block A — go",
    4,
    formatSlideBlock({
      research: nextR(),
      say: `Run the task with a visible timer. Circulate with two hinge questions written on a card. Listen for vocabulary use.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Interactive block B — challenge",
    4,
    formatSlideBlock({
      research: nextR(),
      say: `Increase challenge slightly: add a constraint (only two colours of sticky notes, or “include one counterexample”). Keep it playful for Years 1–2.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Interactive block B — share-out",
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Gallery walk or two spokespeople. Praise reasoning, not volume. Capture one strong phrase for the working wall.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Project launch — brief & non-negotiables",
    4,
    formatSlideBlock({
      research: nextR(),
      say: `Launch the poster or mini-presentation for **${title}**: no personal data in examples, show one benefit, one risk, one safety habit.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Project studio — planning time",
    4,
    formatSlideBlock({
      research: nextR(),
      say: `Model a tiny exemplar diagram on the board. Give a checklist: title, diagram, vocabulary, safety strip.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Ethics & values — case snapshot",
    4,
    formatSlideBlock({
      research: nextR(),
      say: `Use a short **teacher-written** scenario linked to **${title}**. Ask pupils for two respectful improvements to the system or rules.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Ethics & values — reflection",
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Private write: one hope, one worry, one responsibility. Normalise uncertainty—good ethics includes “we don’t know yet.”`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Assessment — quiz & exit ticket preview",
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Explain that the platform quiz checks understanding, not speed. Afterward, pupils complete a one-line exit ticket: **concept · word · question** about **${title}**.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Plenary — consolidate language",
    3,
    formatSlideBlock({
      research: nextR(),
      say: `Choral recap of two vocabulary words. Invite three pupils to improve a class summary sentence about **${title}**.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Plenary — preview next lesson",
    2,
    formatSlideBlock({
      research: nextR(),
      say: `Tease how the next lesson extends today’s idea with a bigger question—same habits: evidence, kindness, and safety.`,
      activity: nextM(),
    }),
  );

  pushSlide(
    slides,
    "Lesson image prompt (copy to your art tool)",
    2,
    `**What to say (script)**\n\nThis is the single **hero image prompt** for bespoke artwork. Paste into your trusted image generator; review outputs for age-appropriateness before showing class.\n\n\`\`\`text\n${imagePrompt}\n\`\`\`\n\n**Class do now (micro-activity)**\n\n${nextM()}`,
  );

  const out: string[] = [];
  slides.forEach((s, i) => {
    out.push(`## Slide ${i + 1} — ${s.title}`);
    out.push(`**Timing:** about **${s.minutes} minutes** (adjust for your class).`);
    out.push(s.body);
  });

  return out.join("\n\n");
}

function pickWord(words: string[], lessonNumber: number): string {
  return words[(lessonNumber - 1) % words.length] ?? words[0]!;
}
