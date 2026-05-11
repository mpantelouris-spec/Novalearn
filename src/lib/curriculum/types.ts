export type YearGroup = 1 | 2 | 3 | 4 | 5 | 6;

export type QuizFormat = "multiple-choice" | "true-false" | "scenario" | "short-text";

export type ActivityType =
  | "think-pair-share"
  | "sorting"
  | "roleplay"
  | "journal"
  | "hands-on"
  | "debate"
  | "research"
  | "coding-blocks"
  | "simulation"
  | "peer-teach"
  | "drag-drop"
  | "matching"
  | "movement"
  | "investigation"
  | "design-challenge";

export type Activity = {
  id: string;
  title: string;
  type: ActivityType;
  minutes: number;
  instructions: string;
  materials?: string;
  successCriteria: string;
  /** Teacher-only delivery notes (not shown in pupil view). */
  teacherSetup?: string;
  assessmentOpportunities?: string;
};

export type QuizQuestion = {
  id: string;
  format: QuizFormat;
  question: string;
  options: string[];
  correctIndex: number;
  /** Full rationale and answer key for educators and the teacher deck. */
  explanation: string;
  /** Safe feedback after a pupil attempts the question (no answer-letter reveal). */
  studentFeedback: string;
  /** Teacher-only model wording for short-text prompts. */
  exemplarAnswer?: string;
};

export type LessonInformation = {
  lessonTitle: string;
  yearGroup: YearGroup;
  durationBand: string;
  xpReward: number;
  learningObjectives: string[];
  curriculumObjectives: string[];
  keyVocabulary: string[];
  lessonOutcomes: string[];
};

export type StudentSummarySections = {
  /** Child-friendly overview. */
  summary: string;
  whatYouLearned: string;
  whyItMatters: string;
  realWorldExamples: string;
  simplifiedExplanation: string;
};

export type Lesson = {
  year: YearGroup;
  lessonNumber: number;
  slug: string;
  title: string;
  description: string;
  /** Exactly one detailed image prompt (teacher + asset pipeline). */
  imagePrompt: string;
  /** One royalty-free hero photo (Unsplash) for the lesson. */
  heroImageUrl: string;
  heroImageAlt: string;
  lessonInformation: LessonInformation;
  /** Full Twinkl-style deck: 10 slides + lesson information (Markdown). */
  teacherContent: string;
  studentSummary: string;
  studentSummarySections: StudentSummarySections;
  learningObjectives: string[];
  keyVocabulary: string[];
  activities: Activity[];
  quiz: QuizQuestion[];
  project: {
    title: string;
    brief: string;
    deliverables: string[];
    rubricHints: string[];
    presentationGuidance?: string;
    differentiation?: string;
  };
  rewards: { xp: number; badges: string[]; coins: number };
  extensionTasks: string[];
  aiHelperPrompts: string[];
  homework: string;
  revision: string[];
};
