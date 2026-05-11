import { slugify } from "@/lib/utils";
import type { Activity, Lesson, QuizQuestion, YearGroup } from "./types";
import { EXPANSION_BANK } from "./teacherDeckConstants";
import { buildLessonInformationBlock, buildTeacherDeckMarkdown } from "./teacherDeck";
import { fitTeacherDocumentWords } from "./wordFit";
import { buildStudentSummarySections, buildStudentSummaryString } from "./studentSummary";
import { heroImageAltForLesson, heroImageUrlForLesson } from "./lessonHeroImage";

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

const TEACHER_WORD_RANGE: Record<YearGroup, [number, number]> = {
  1: [500, 700],
  2: [700, 1000],
  3: [1000, 1400],
  4: [1400, 1800],
  5: [1800, 2300],
  6: [2200, 3000],
};

function activityCount(year: YearGroup): number {
  if (year === 1) return 5;
  if (year === 2) return 5;
  if (year === 3) return 6;
  if (year === 4) return 6;
  if (year === 5) return 7;
  return 8;
}

const VOCAB_Y1 = ["robot", "computer", "helpful", "pattern", "safe", "listen", "screen", "smart"];
const VOCAB_Y2 = ["data", "pattern", "prediction", "sensor", "algorithm", "training", "privacy", "choice"];
const VOCAB_Y3 = ["dataset", "label", "model", "accuracy", "bias", "fairness", "testing", "training", "features"];
const VOCAB_Y4 = [
  "surveillance",
  "consent",
  "stakeholder",
  "trade-off",
  "misinformation",
  "moderation",
  "accountability",
  "rights",
];
const VOCAB_Y5 = [
  "overfitting",
  "regularisation",
  "precision",
  "recall",
  "embedding",
  "transformer",
  "federated learning",
  "interpretability",
];
const VOCAB_Y6 = [
  "alignment",
  "governance",
  "externalities",
  "robustness",
  "distribution shift",
  "multi-stakeholder",
  "verification",
  "systems map",
];

function vocabForYear(year: YearGroup): string[] {
  const pools = [VOCAB_Y1, VOCAB_Y2, VOCAB_Y3, VOCAB_Y4, VOCAB_Y5, VOCAB_Y6];
  return pools[year - 1]!;
}

function learningObjectives(year: YearGroup, title: string, lessonNumber: number): string[] {
  const base = [
    `Explain the core idea of “${title}” using age-appropriate AI and digital intelligence vocabulary.`,
    "Describe how data, patterns, and predictions connect to machine learning in everyday contexts.",
    "Apply safety and ethics habits when discussing smart technologies at school and home.",
  ];
  if (year >= 3) base.push("Compare benefits and risks using evidence from scenarios, not rumours.");
  if (year >= 5) base.push("Evaluate a simple AI design or policy suggestion using fairness and robustness thinking.");
  if (lessonNumber % 6 === 0) base.push("Collaborate to present a justified recommendation with respectful disagreement.");
  return base.slice(0, year <= 2 ? 3 : year <= 4 ? 4 : 5);
}

function curriculumObjectives(year: YearGroup, title: string): string[] {
  return [
    `Pupils develop digital intelligence through “${title}”, linking computing concepts to citizenship, online safety, and critical literacy.`,
    "Pupils recognise artificial intelligence as pattern-based automation that can help or harm depending on data, design, deployment, and rules.",
    year >= 4
      ? "Pupils analyse stakeholders, consent, rights, and accountability in realistic UK-informed scenarios."
      : "Pupils use simple models of inputs, outputs, and mistakes to explain how ‘smart’ tools behave.",
    year >= 5
      ? "Pupils connect evaluation metrics, limitations, and governance ideas to responsible innovation projects."
      : "Pupils practise teamwork, oracy, and written explanations suitable for cross-curricular display work.",
  ];
}

function lessonOutcomes(year: YearGroup, title: string): string[] {
  return [
    `Pupils can name what “${title}” means in their own words with at least one concrete example.`,
    "Pupils can identify one benefit and one risk, and name a safety habit that protects people online.",
    year >= 3
      ? "Pupils can use lesson vocabulary correctly in a short paired explanation or diagram."
      : "Pupils can respond to simple retrieval questions about patterns, help, and safety.",
    year >= 5
      ? "Pupils can propose an improvement, test, or safeguard for a scenario linked to the lesson topic."
      : "Pupils can complete collaborative activities with clear success criteria met.",
  ];
}

function buildImagePrompt(year: YearGroup, lessonNumber: number, title: string): string {
  const styles: Record<YearGroup, string> = {
    1: "Cartoon storybook illustration, rounded friendly shapes, bright primary colours, soft lighting, playful smiling robot mascots (Nova: round head, big eyes, small antenna), warm UK primary classroom with tactile stations, gentle sparkles, no text in image, child-safe, joyful mood.",
    2: "Animated educational world style, futuristic classroom with holographic displays and plants, diverse children collaborating, vivid gradients (teal, violet, amber), bright AI motifs as abstract icons, no readable text, optimistic energetic mood.",
    3: "Semi-realistic illustration, modern investigation lab tables with tablets, holographic charts and magnifying-glass metaphor for data, cool cyan and deep purple palette, curious focused mood, crisp technology details, no logos.",
    4: "Realistic futuristic civic technology, smart-city plaza or school hall with diverse pupils discussing ethics, glass architecture, balanced cool and warm lighting, serious-but-hopeful mood, cinematic composition, no readable text.",
    5: "Advanced AI laboratory interior, workstations with large monitors, holographic model diagrams, research posters as abstract shapes, diverse young innovators, dramatic rim light, deep blues and electric magenta accents, intense innovation mood.",
    6: "Cinematic futuristic global innovation hub, panoramic windows over a sustainable city, advanced non-threatening robotics in background, diverse Year 6 pupils presenting a holographic research board, volumetric light beams, inspirational epic mood, no readable text.",
  };

  return [
    styles[year],
    `Environment: inclusive UK primary setting for the lesson “${title}” (lesson ${lessonNumber} of 30).`,
    "Lighting: bright key light with soft fill; subtle animated sparkles only if it stays premium and not cluttered.",
    "AI technology: friendly interfaces, abstract node motifs, transparent holograms—avoid medical gore, weapons, horror robots.",
    "Colours: cohesive palette with high contrast for classroom projection readability.",
    "Mood: teamwork, curiosity, responsibility, and hope about learning to shape technology wisely.",
    "Visual style: polished 2026 educational publishing quality suitable for a Twinkl-style slide deck hero image.",
  ].join(" ");
}

function buildActivities(year: YearGroup, lessonNumber: number, title: string): Activity[] {
  const rand = rng(year, lessonNumber, 2);
  const count = activityCount(year);
  const activities: Activity[] = [];

  const y12Types: Activity["type"][] = ["drag-drop", "matching", "sorting", "hands-on", "movement"];
  const y34Types: Activity["type"][] = ["investigation", "think-pair-share", "simulation", "research", "debate", "roleplay"];
  const y56Types: Activity["type"][] = ["debate", "research", "design-challenge", "simulation", "peer-teach", "investigation", "coding-blocks"];

  for (let i = 0; i < count; i++) {
    const type =
      year <= 2
        ? y12Types[(lessonNumber + i) % y12Types.length]!
        : year <= 4
          ? y34Types[(lessonNumber + i) % y34Types.length]!
          : y56Types[(lessonNumber + i) % y56Types.length]!;

    const id = `y${year}-l${lessonNumber}-a${i + 1}`;
    const baseTitle =
      type === "drag-drop"
        ? `Drag-and-drop: sort smart examples for “${title}”`
        : type === "matching"
          ? `Matching pairs: vocabulary + pictures for “${title}”`
          : type === "movement"
            ? `Movement game: helpful vs needs-care signals for “${title}”`
            : type === "investigation"
              ? `Investigation: evidence hunt about “${title}”`
              : type === "design-challenge"
                ? `Design challenge: invent a safer feature for “${title}”`
                : `Collaborative task: “${title}” team challenge`;

    activities.push({
      id,
      title: baseTitle,
      type,
      minutes: type === "debate" || type === "research" ? 14 : type === "design-challenge" ? 16 : 10,
      instructions: [
        `Work in pairs or trios. Every idea must connect to “${title}” and use at least one vocabulary word from the lesson wall.`,
        year <= 2
          ? "Use big visuals, sentence stems, and teacher modelling before independent time."
          : year <= 4
            ? "Use scenario cards; write three facts before you argue for a recommendation."
            : "Assign roles: researcher, ethicist, presenter, sceptic. End with one open question for the class.",
        type === "drag-drop"
          ? "On screen or with printed cards, drag items into Helpful / Not sure / Needs adult help—then justify one borderline item."
          : type === "simulation"
            ? "Change one input in the scenario; predict the output; test against the teacher reveal."
            : type === "coding-blocks"
              ? "Use the Coding Playground to represent a simple decision rule; screenshot your final chain."
              : "Finish with a one-sentence headline you would put on your poster.",
      ].join(" "),
      materials: pick(rand, [
        "Colour cards, tape, vocabulary strips",
        "Tablets + teacher dashboard slide",
        "A3 paper, thick markers, sticky notes",
      ]),
      successCriteria:
        "Teams justify choices with lesson vocabulary and at least one concrete example; misconceptions are corrected kindly.",
      teacherSetup:
        "Pre-brief adults and helpers: circulate with hinge questions, capture two photos of strong work (permissions compliant), reset materials between rotations.",
      assessmentOpportunities:
        "Listen for causal explanations; note three pupils for praise and two for precision teaching next lesson.",
    });
  }
  return activities;
}

function buildQuiz(year: YearGroup, lessonNumber: number, title: string): QuizQuestion[] {
  const idBase = `y${year}-l${lessonNumber}`;
  const mcq: QuizQuestion = {
    id: `${idBase}-q1`,
    format: "multiple-choice",
    question: `Which statement best matches “${title}” for Year ${year}?`,
    options: [
      "AI is only a metal robot arm in a factory.",
      "AI often learns patterns from data to make predictions—and can be wrong or unfair without careful design.",
      "AI means a person pretending to be a computer.",
      "AI is exactly the same as the internet.",
    ],
    correctIndex: 1,
    explanation:
      "Teacher key: B. AI is broader than robots; many systems are software that learn statistical patterns and need safety, privacy, and fairness safeguards.",
    studentFeedback:
      "Think about patterns and predictions: many AI tools are software, not only physical robots, and they can make mistakes.",
  };

  const tf: QuizQuestion = {
    id: `${idBase}-q2`,
    format: "true-false",
    question: "True or false: If an AI sounds very confident, it must always be correct.",
    options: ["True", "False"],
    correctIndex: 1,
    explanation: "Teacher key: False. Confident errors are common; verification with trusted sources is essential.",
    studentFeedback: "Confidence is not proof—check important facts with a trusted adult or reliable sources.",
  };

  const scenario: QuizQuestion = {
    id: `${idBase}-q3`,
    format: "scenario",
    question: `Scenario: A new app offers rewards for sharing your school name and photos publicly to “train ${title} features”. What is the best first action?`,
    options: [
      "Share everything quickly to win rewards.",
      "STOP–THINK–ASK a trusted adult; do not share identifiers or photos publicly.",
      "Share only your friend’s details instead.",
      "Turn off the Wi-Fi for the whole school without asking.",
    ],
    correctIndex: 1,
    explanation:
      "Teacher key: B. Protect personal data; reward schemes can be unsafe; escalate to trusted adults and school policy.",
    studentFeedback: "Personal details and photos need care—ask a trusted adult before you share anything online.",
  };

  const mcq2: QuizQuestion = {
    id: `${idBase}-q4`,
    format: "multiple-choice",
    question:
      year >= 4
        ? `Which habit best strengthens ethical reasoning about “${title}”?`
        : "Which habit best shows you are using AI fairly in school?",
    options:
      year >= 4
        ? [
            "Name stakeholders, benefits, harms, and uncertainties before choosing.",
            "Choose the loudest opinion in the room.",
            "Assume all datasets are neutral.",
            "Avoid discussing uncomfortable topics.",
          ]
        : [
            "Use AI to help you think, but show your own ideas and effort too.",
            "Copy answers without reading them.",
            "Hide mistakes from your teacher.",
            "Share passwords with friends to be kind.",
          ],
    correctIndex: 0,
    explanation:
      year >= 4
        ? "Teacher key: A. Structured ethical reasoning beats vibes; datasets embed values."
        : "Teacher key: A. Responsible use means learning with support, not bypassing thinking.",
    studentFeedback: year >= 4 ? "Strong ethics starts with naming who is affected and what we still do not know." : "Fair use means your learning still belongs to you—show your thinking.",
  };

  const shortText: QuizQuestion = {
    id: `${idBase}-q5`,
    format: "short-text",
    question: `In two sentences, describe one benefit and one risk of “${title}” for people in the UK.`,
    options: [
      "I wrote two sentences with a benefit and a risk.",
      "I wrote only one sentence.",
      "I wrote unrelated ideas.",
      "I am not sure yet.",
    ],
    correctIndex: 0,
    explanation:
      "Teacher key: look for a concrete benefit (access, speed, support) and a concrete risk (privacy, bias, mistakes, dependency) with responsible mitigation language.",
    studentFeedback: "If you named both a benefit and a risk with examples, you are on track—ask your teacher for a quick check.",
    exemplarAnswer:
      "Benefit: it can help people learn faster with personalised hints. Risk: it might use personal data unfairly, so we need privacy rules and human oversight.",
  };

  const pool = [mcq, tf, scenario, mcq2, shortText];

  const extraMcq: QuizQuestion = {
    id: `${idBase}-q6`,
    format: "multiple-choice",
    question: "Which item is most likely to be sensitive personal data?",
    options: ["A public bus timetable", "Your full name, address, and passwords", "A dictionary definition", "A classroom poster about shapes"],
    correctIndex: 1,
    explanation: "Teacher key: B. Identifiers and credentials must be protected.",
    studentFeedback: "Think about information that could identify you or unlock your accounts.",
  };

  const extraScenario: QuizQuestion = {
    id: `${idBase}-q7`,
    format: "scenario",
    question: `You see a viral video claiming “${title} will replace all teachers tomorrow.” What should you do?`,
    options: [
      "Share it everywhere immediately.",
      "Pause, check a trusted source, and discuss with an adult because sensational claims can be false or misleading.",
      "Believe it because it has many likes.",
      "Send rude messages to the poster.",
    ],
    correctIndex: 1,
    explanation: "Teacher key: B. Misinformation spreads fast; verification and respectful habits matter.",
    studentFeedback: "Sensational claims need checking—use trusted sources and talk with adults.",
  };

  const count = year <= 2 ? 5 : year <= 4 ? 6 : 7;
  const ordered = [...pool, extraMcq, extraScenario];
  return ordered.slice(0, count).map((q, idx) => ({
    ...q,
    id: `${idBase}-quiz-${idx + 1}`,
  }));
}

function buildProject(year: YearGroup, lessonNumber: number, title: string): Lesson["project"] {
  return {
    title: `Project studio: “${title}” evidence showcase`,
    brief: `Create a one-page poster or slide explaining “${title}” to a family audience. Include a simple diagram (inputs → model → outputs), three vocabulary definitions, one benefit, one risk, two online-safety actions, and one question you still wonder about.`,
    deliverables: [
      "Poster image or PDF export",
      "90-second voice note walking through your diagram",
      "Peer feedback sticky note (two stars and one wish)",
    ],
    rubricHints: ["Clarity", "Vocabulary precision", "Balanced benefits/risks", "Safety awareness", "Team roles visible", "Presentation polish"],
    presentationGuidance:
      "Rehearse twice: once whispering, once performing. Time each section. Choose one prop maximum so the message stays clear.",
    differentiation:
      "Support: partially completed diagram template. Challenge: add a second stakeholder panel and a measurable safeguard.",
  };
}

function buildRewards(year: YearGroup, lessonNumber: number): Lesson["rewards"] {
  return {
    xp: 60 + year * 10 + (lessonNumber % 7) * 3,
    coins: 10 + year + (lessonNumber % 5),
    badges:
      lessonNumber === 30
        ? [`Year ${year} completion badge`, "Nova Scholar"]
        : lessonNumber % 10 === 0
          ? ["Streak Star", "Ethics Thinker"]
          : ["Lesson Master"],
  };
}

export function expandLesson(year: YearGroup, lessonNumber: number, title: string): Lesson {
  const slug = `y${year}-lesson-${lessonNumber}-${slugify(title)}`;
  const description =
    year <= 2
      ? `A playful, visual introduction to “${title}” with movement breaks, simple AI ideas, and strong online-safety routines.`
      : year <= 4
        ? `A structured digital intelligence lesson on “${title}” linking machine learning concepts, ethics, and real-world UK contexts.`
        : `An advanced lesson on “${title}” with research habits, evaluation, governance, and innovation studio tasks.`;

  const rewards = buildRewards(year, lessonNumber);
  const objectives = learningObjectives(year, title, lessonNumber);
  const curObj = curriculumObjectives(year, title);
  const outcomes = lessonOutcomes(year, title);
  const vocab = vocabForYear(year);

  const lessonInformation = buildLessonInformationBlock(
    year,
    lessonNumber,
    title,
    objectives,
    curObj,
    vocab,
    outcomes,
    rewards.xp,
  );

  const imagePrompt = buildImagePrompt(year, lessonNumber, title);
  const coreDeck = buildTeacherDeckMarkdown(year, lessonNumber, title, lessonInformation, imagePrompt);
  const [wMin, wMax] = TEACHER_WORD_RANGE[year];
  const teacherContent = fitTeacherDocumentWords(coreDeck, wMin, wMax, EXPANSION_BANK[year]);

  const heroImageUrl = heroImageUrlForLesson(year, lessonNumber, slug);
  const heroImageAlt = heroImageAltForLesson(title);

  const studentSummarySections = buildStudentSummarySections(year, lessonNumber, title);
  const studentSummary = buildStudentSummaryString(studentSummarySections, year);

  return {
    year,
    lessonNumber,
    slug,
    title,
    description,
    imagePrompt,
    heroImageUrl,
    heroImageAlt,
    lessonInformation,
    teacherContent,
    studentSummary,
    studentSummarySections,
    learningObjectives: objectives,
    keyVocabulary: vocab,
    activities: buildActivities(year, lessonNumber, title),
    quiz: buildQuiz(year, lessonNumber, title),
    project: buildProject(year, lessonNumber, title),
    rewards,
    extensionTasks: [
      "Interview a trusted adult about how digital tools changed their work; capture five bullet facts versus one opinion.",
      "Find a teacher-approved news item linked to the lesson; highlight claims versus evidence in three colours.",
      "Draft three high-quality questions for the AI Tutor and review answers with an adult in the room.",
    ],
    aiHelperPrompts: [
      `Explain “${title}” like I am Year ${year}. Use one analogy and one UK example, then give me three practice questions without revealing answers.`,
      "Give me hints only: what is a common misconception for this lesson topic?",
      "Help me improve my project poster outline: ask me questions instead of rewriting everything for me.",
    ],
    homework: [
      `Complete the lesson quiz thoughtfully, then finish your “${title}” poster project section on risks and safeguards.`,
      "Family conversation: teach someone at home one new vocabulary word and one safety habit from class.",
    ].join(" "),
    revision: [
      "Read vocabulary definitions aloud with actions or pictures.",
      "Redo one activity and upgrade your explanation with a second example.",
      "Teach a toy or sibling the lesson in 60 seconds using your diagram.",
    ],
  };
}
