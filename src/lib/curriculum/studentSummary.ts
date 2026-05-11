import { fitStudentSummaryWords, countWords } from "./wordFit";
import type { StudentSummarySections, YearGroup } from "./types";

function rng(year: number, lessonNumber: number, salt: number) {
  let s = year * 7919 + lessonNumber * 104729 + salt;
  return () => {
    s = (s * 1103515245 + 12345) >>> 0;
    return s / 4294967296;
  };
}

function pick<T>(rand: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rand() * arr.length)]!;
}

const SUMMARY_RANGE: Record<YearGroup, [number, number]> = {
  1: [40, 80],
  2: [60, 100],
  3: [80, 120],
  4: [100, 150],
  5: [120, 180],
  6: [150, 220],
};

const SUMMARY_FILLERS: Record<YearGroup, string[]> = {
  1: [
    "We keep our details private.",
    "Nova helps us learn safely.",
    "We use kind words online.",
    "Patterns can be fun puzzles.",
  ],
  2: [
    "We practise stop, think, ask.",
    "Data is like clues in a game.",
    "We check ideas with adults.",
    "Teamwork makes thinking stronger.",
  ],
  3: [
    "Evidence helps us decide what is fair.",
    "We learn what training data means.",
    "We ask who might be left out.",
    "Investigations are like science class.",
  ],
  4: [
    "We name stakeholders and trade-offs.",
    "Rights and consent matter in digital life.",
    "We compare benefits with possible harms.",
    "We use respectful debate language.",
  ],
  5: [
    "Innovation needs testing and honest metrics.",
    "We design safer guardrails together.",
    "We connect models to real communities.",
    "We improve ideas through feedback loops.",
  ],
  6: [
    "Systems thinking links technology and society.",
    "We question assumptions and demand sources.",
    "We practise research-quality questions.",
    "Responsible leadership includes digital ethics.",
  ],
};

export function buildStudentSummarySections(
  year: YearGroup,
  lessonNumber: number,
  title: string,
): StudentSummarySections {
  const rand = rng(year, lessonNumber, 44);
  const [min, max] = SUMMARY_RANGE[year];

  const core = `Today we explored “${title}” as part of our artificial intelligence curriculum. We learned how smart tools learn patterns, why machine learning needs careful data, and how people stay safe, fair, and creative when technology helps us. We practised talking like digital citizens: curious, respectful, and honest about what we know and do not know yet.`;

  const summary = fitStudentSummaryWords(core, min, max, SUMMARY_FILLERS[year]);

  const whatYouLearned = pick(rand, [
    `You learned how “${title}” connects to real AI ideas like patterns, predictions, and helpful automation.`,
    `You learned new vocabulary and practised explaining “${title}” with examples from school and home.`,
    `You learned to spot how “${title}” can help people—and where adults must set rules and checks.`,
  ]);

  const whyItMatters = pick(rand, [
    "It matters because technology shapes what you see, hear, and get to do online—and you deserve to understand it.",
    "It matters because good decisions online protect you, your friends, and your community.",
    "It matters because the future needs people who can invent responsibly, not only quickly.",
  ]);

  const realWorldExamples = pick(rand, [
    "Examples include smart assistants, translation tools, accessibility aids, maps, and school devices that suggest next steps.",
    "Examples include recommendations in games, safety filters, traffic tools, and creative apps that generate images or music.",
    "Examples include healthcare tools, climate monitoring, and classroom helpers—always with humans in the loop.",
  ]);

  const simplifiedExplanation = pick(rand, [
    "Simple version: AI learns from examples, guesses what comes next, can be wrong, and needs kind human rules.",
    "Simple version: computers find patterns in data to help us—so we ask who benefits, who is safe, and what is fair.",
    "Simple version: machine learning is practice for the brain—only it is maths and data, and we still choose values.",
  ]);

  const sections: StudentSummarySections = {
    summary: countWords(summary) > max ? summary.split(/\s+/).filter(Boolean).slice(0, max).join(" ") : summary,
    whatYouLearned,
    whyItMatters,
    realWorldExamples,
    simplifiedExplanation,
  };

  return sections;
}

export function buildStudentSummaryString(sections: StudentSummarySections, year: YearGroup): string {
  const [min, max] = SUMMARY_RANGE[year];
  return fitStudentSummaryWords(sections.summary, min, max, SUMMARY_FILLERS[year]);
}
