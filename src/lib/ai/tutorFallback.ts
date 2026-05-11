export type TutorContext = {
  year?: number;
  lessonTitle?: string;
  persona?: string;
};

function lower(s: string) {
  return s.toLowerCase();
}

export function tutorFallback(message: string, ctx: TutorContext = {}) {
  const m = lower(message);
  const age = ctx.year && ctx.year <= 2 ? "younger" : ctx.year && ctx.year >= 5 ? "older" : "middle";

  if (m.includes("answer") || m.includes("give me the solution")) {
    return "I will not give final answers right away—that would skip your thinking. Tell me what you have tried so far, and I will ask a smaller question to unblock you.";
  }
  if (m.includes("hint")) {
    return "Hint: write what you know in three bullet points, then circle the part you are least sure about. Tell me which circle feels hardest.";
  }
  if (m.includes("bias") || m.includes("fair")) {
    return "Fairness questions usually have more than one stakeholder. Name two groups affected, then list one benefit and one risk for each before deciding.";
  }
  if (m.includes("safe") || m.includes("password") || m.includes("privacy")) {
    return "Safety first: never share passwords or private details. If something feels ‘too personal’, STOP–THINK–ASK a trusted adult. What situation are you worried about?";
  }
  if (m.includes("train") || m.includes("data") || m.includes("learn")) {
    return age === "younger"
      ? "Many AIs learn patterns from examples—like sorting socks by colour after seeing lots of socks. What examples would you collect for your lesson topic?"
      : "Models learn from datasets; if the dataset is biased or incomplete, outputs can be wrong or unfair. What label might be missing in your scenario?";
  }
  if (m.includes("quiz")) {
    return "Pick one question you want to practise. I will give you a similar question—but you attempt it first, then we compare reasoning.";
  }
  if (ctx.lessonTitle) {
    return `Let’s stay anchored to “${ctx.lessonTitle}”. In one sentence, what is the main idea you think the lesson wants you to understand? I will help you refine it—without rewriting it for you.`;
  }
  return "I am Nova, your guided tutor. Tell me your year group and what you are stuck on. I will respond with questions, micro-explanations, and practice prompts—not instant answers.";
}
