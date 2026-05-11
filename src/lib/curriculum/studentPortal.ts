import type { Activity, Lesson, QuizQuestion } from "./types";

/** Strip educator-only fields so pupil routes do not ship scripts, keys, or exemplars. */
export function toStudentLesson(lesson: Lesson): Lesson {
  return {
    ...lesson,
    teacherContent: "",
    imagePrompt: "",
    quiz: lesson.quiz.map(stripQuizForStudent),
    activities: lesson.activities.map(stripActivityForStudent),
  };
}

function stripQuizForStudent(q: QuizQuestion): QuizQuestion {
  return {
    ...q,
    explanation: "",
    exemplarAnswer: undefined,
  };
}

function stripActivityForStudent(a: Activity): Activity {
  return {
    ...a,
    teacherSetup: undefined,
    assessmentOpportunities: undefined,
  };
}
