/**
 * Topic-aware lesson enrichment for UK primary AI / digital intelligence.
 * Draws on widely taught concepts (patterns from data, limits of automation, privacy, fairness,
 * human oversight) aligned with computing & citizenship aims — not medical/legal advice.
 */
import type { YearGroup } from "./types";

export type LessonTheme =
  | "intro_ai_world"
  | "robots_helpers"
  | "patterns_ml"
  | "data_privacy"
  | "fairness_bias"
  | "ethics_society"
  | "safety_online"
  | "creativity_tools"
  | "future_work"
  | "school_ai"
  | "health_env"
  | "general";

function rng(year: number, lessonNumber: number, salt: number) {
  let s = year * 7919 + lessonNumber * 104729 + salt;
  return () => {
    s = (s * 1103515245 + 12345) >>> 0;
    return s / 4294967296;
  };
}

/** Map free-text title to a theme bucket for research + activity pools. */
export function classifyLessonTheme(title: string): LessonTheme {
  const t = title.toLowerCase();
  if (/safe|online|privacy|password|stop|think|ask|security/i.test(t)) return "safety_online";
  if (/creative|draw|music|game character|story|art/i.test(t)) return "creativity_tools";
  if (/robot|nova|helper|move|talk|smart toy|voice|home|house/i.test(t)) return "robots_helpers";
  if (/pattern|train|learn|algorithm|data|dataset|label|model|accuracy|overfit|metric/i.test(t)) return "patterns_ml";
  if (/fair|bias|balance|loan|hire|language|gap|divide|stereo/i.test(t)) return "fairness_bias";
  if (/ethic|right|surveillance|deepfake|police|consent|who owns|power|democracy|justice|culture/i.test(t)) return "ethics_society";
  if (/job|work|automation|future of work|econom/i.test(t)) return "future_work";
  if (/school|education|homework|classroom|pupil|teacher/i.test(t)) return "school_ai";
  if (/health|care|nhs|pandemic|climate|environment|energy/i.test(t)) return "health_env";
  if (/what is ai|meet nova|year 2 level|machine learning basics|first/i.test(t)) return "intro_ai_world";
  return "general";
}

const RESEARCH: Record<LessonTheme, readonly string[]> = {
  intro_ai_world: [
    "Educators often define **artificial intelligence (AI)** as computer systems that can perform tasks—like sorting, recommending, or recognising patterns—that usually need human-like judgement.",
    "Most classroom-friendly AI today is **machine learning**: the system improves from **examples** (data) rather than only following fixed hand-written rules.",
    "A useful classroom distinction is between **automation** (the same rule every time) and **learning** (the rule updates when new examples arrive).",
    "UNESCO and many national frameworks stress **human oversight**: people remain responsible for fairness, safety, and how technology is used in schools.",
    "Pupils should learn that AI outputs can be **confident but wrong**—so checking with trusted adults and sources is part of digital intelligence.",
  ],
  robots_helpers: [
    "Robots and smart assistants are **physical or voice interfaces** to software that often uses machine learning—for example, mapping speech sounds to text.",
    "Engineers design robots with **sensors** (inputs) and **actions** (outputs); AI decides how to map sensor readings to actions using training data.",
    "In homes and schools, helpful robots might support **accessibility** (e.g. reminders, captions) but still need privacy safeguards for recordings.",
    "A common misconception is that “robot = AI”; many AI systems are **invisible software** (filters, recommendations, translation) with no metal body.",
    "UK online-safety education encourages pupils to treat voice devices like **public spaces**: avoid sharing secrets, addresses, or passwords aloud.",
  ],
  patterns_ml: [
    "Machine learning finds **statistical patterns** in data; it does not “understand” like a human—it **generalises** from past examples to new cases.",
    "**Training data** shapes what the model learns; if examples are narrow or unfair, the model can repeat those limits in predictions.",
    "**Testing** (held-out examples) helps estimate performance—but real-world fairness also needs thinking about **who is affected** when mistakes happen.",
    "Primary pupils can grasp **classification** (sorting into categories) and **prediction** (guessing the next value) as two common ML tasks.",
    "Simple analogies—**recipe vs tasting while cooking**—can explain the difference between fixed rules and learning-from-feedback systems.",
  ],
  data_privacy: [
    "**Personal data** can identify someone or their household; schools teach pupils to treat names, locations, photos, and passwords as sensitive.",
    "Many apps collect **usage data** (what you tap, how long you watch) to tune recommendations; that is not always obvious to children.",
    "The **UK GDPR** age of consent for information society services is 13, but schools still guide younger pupils with parental oversight and policies.",
    "A strong classroom habit is **minimisation**: share only what is needed for a learning task, and ask why an app wants permission.",
    "Pupils can practise **threat modelling** in a child-safe way: “What could go wrong if this data were seen by the wrong person?”",
  ],
  fairness_bias: [
    "**Bias** in AI often means the system performs differently for different groups—sometimes because training data under-represents some people.",
    "Fairness is not only accuracy; a model can be “accurate overall” yet **harmful** for a subgroup—so we discuss **who pays the cost** of errors.",
    "Older pupils can learn terms like **false positive** and **false negative** using playground-friendly examples (e.g. mistaken identity in a game).",
    "Ethical discussions should stay **evidence-based**: use teacher-provided scenarios rather than rumour about real people.",
    "Design thinking prompts help: “What would a fair **appeal** or **second check** look like for this decision?”",
  ],
  ethics_society: [
    "Society uses AI in **high-stakes** areas (health screening, hiring support, policing analytics); that raises questions about **transparency** and **appeals**.",
    "**Stakeholders** include users, owners, communities, and regulators—each may experience benefits and risks differently.",
    "Media literacy matters: **deepfakes** and synthetic voices show why verification habits (multiple sources, trusted adults) still matter.",
    "Democratic values connect to AI when systems influence **what people see** or **who gets opportunities**—pupils can debate trade-offs respectfully.",
    "Responsible innovation includes **listening** to people who will be affected before deploying a new tool widely.",
  ],
  safety_online: [
    "STOP–THINK–ASK maps well to AI chat tools: pause before sharing, think about prompts that include personal data, ask an adult if unsure.",
    "Phishing and scams can use **AI-written messages** that sound personal—so habits like checking sender details remain essential.",
    "Schools often teach the **“digital footprint”** idea: posts, photos, and prompts can be stored, copied, or misused beyond the original app.",
    "Age-appropriate framing: AI is not a friend who keeps secrets; treat it like a **public tool** with rules and boundaries.",
    "If content upsets a pupil, follow your school’s **safeguarding** process immediately; AI ethics lessons should never pressure disclosures.",
  ],
  creativity_tools: [
    "Generative tools can **speed up drafting** art or text, but they also raise questions about **originality**, **copyright**, and **truthfulness**.",
    "Classrooms can set norms: AI may **brainstorm**, but pupils must **own** final facts, citations, and safety checks for published work.",
    "Creative AI still relies on training data; it can **echo stereotypes** present in examples—critique is part of the creative process.",
    "Music and image tools can support SEND pupils—balance **access** with teaching how outputs are produced and where mistakes appear.",
    "A practical rule: label AI-assisted work when presenting, so audiences know how ideas were produced.",
  ],
  future_work: [
    "Historically, technology changes **tasks** more than eliminating all work; many roles shift toward **supervising**, **repairing**, and **communicating about** systems.",
    "AI literacy includes **career curiosity**: which human skills (teamwork, ethics, craft) become more valuable when routine steps are automated?",
    "Discuss responsibly: avoid frightening pupils with “robots will replace you”; focus on **agency**, learning, and adapting safely.",
    "Local examples (shops, libraries, transport apps) help pupils see automation as **already present**, not only futuristic.",
    "Upper key stage pupils can compare **optimistic** and **cautious** forecasts and notice how evidence is used in each.",
  ],
  school_ai: [
    "School AI tools might include **adaptive practice**, **feedback suggestions**, or **moderation**—each needs clarity on **what data** is stored and why.",
    "Pupils should know **school policies** on AI use for homework: many schools require transparency when tools assist writing or research.",
    "Equity matters: not every home has the same devices; **digital divide** discussions belong in AI-and-society lessons.",
    "Teachers remain responsible for **assessment integrity** and for supporting pupils who struggle with new interfaces.",
    "Co-design with pupils (“what would a fair classroom AI rule look like?”) builds ownership and critical thinking.",
  ],
  health_env: [
    "AI supports environmental science (e.g. satellite analysis, weather models) but models depend on **data quality** and **assumptions**.",
    "Health examples must stay **non-clinical** in primary: focus on scheduling, accessibility aids, or research patterns—not diagnosing illness.",
    "Pupils can discuss **trade-offs**: faster predictions vs needing expert human review for safety-critical contexts.",
    "Climate lessons can highlight **energy use** of large models as a systems-thinking topic appropriate for Year 6 debate.",
    "Encourage hope with responsibility: technology can help, but **collective rules** and **behaviour change** still matter.",
  ],
  general: [
    "Across topics, a stable definition is that AI systems **learn from data** to make useful predictions—and those predictions should be tested and governed.",
    "Digital intelligence combines **technical understanding** with **values**: privacy, fairness, kindness, and critical thinking about sources.",
    "UK classrooms often connect computing to **citizenship** by asking who benefits, who might be harmed, and what safeguards exist.",
    "Pupils learn best when examples are **concrete**, **local**, and **age-appropriate**, then gradually more abstract across years.",
    "Reflection closes the loop: what will pupils **do differently** next week because of this lesson?",
  ],
};

const MICRO: Record<LessonTheme, readonly string[]> = {
  intro_ai_world: [
    "**30-second show-me:** pupils point to one object in the room that might use “smart” behaviour.",
    "**Partner turn:** A explains “input”, B explains “output” using one example from the lesson title.",
    "**Choral chant:** read vocabulary words once silly, once serious to anchor memory.",
    "**Stand/sit vote:** “Is this an example of AI?”—use three teacher-prepared cards only.",
    "**Draw a dot-diagram:** three circles labelled data → model → prediction.",
  ],
  robots_helpers: [
    "**Roleplay:** robot engineer interviews a “home sensor” about what data it collects (stay fictional).",
    "**Sort:** three baskets labelled Helpful / Unsure / Needs an adult—sort picture cards.",
    "**Simon says:** follow only instructions that sound safe for personal information.",
    "**Pair sketch:** draw a friendly robot helper for one classroom job—label one sensor.",
    "**Whisper loop:** each pupil adds one word to a chain sentence about helpers.",
  ],
  patterns_ml: [
    "**Beanbag toss:** toss into hoops labelled Train / Test / Unknown while you explain each.",
    "**Two truths and a lie:** three statements about patterns—pupils find the lie with reasons.",
    "**Human vs machine:** race to sort 10 cards—humans discuss ties when the model would be unsure.",
    "**Sticky-note wall:** each group posts one example of “data you can share” vs “keep private”.",
    "**Number line:** place scenarios from “very fair” to “needs fixing” after discussion.",
  ],
  data_privacy: [
    "**Redact game:** give a fake message; pupils underline what should be removed before posting.",
    "**Traffic lights:** green = safe to share in class, amber = ask teacher, red = never online.",
    "**Freeze frame:** tableaux of “STOP–THINK–ASK” moments.",
    "**Pair rewrite:** turn an unsafe prompt into a safe learning prompt.",
    "**Class contract:** add one new rule to your AI-use agreement poster.",
  ],
  fairness_bias: [
    "**Perspective chairs:** three pupils speak as different stakeholders in a scenario.",
    "**Evidence hunt:** highlight only facts on a scenario sheet—circle opinions in another colour.",
    "**Rewrite the headline:** make a scary headline calmer while staying truthful.",
    "**Scoreboard:** two teams propose safeguards; class votes for the strongest with reasons.",
    "**Exit sticky:** one fairness question you still wonder about.",
  ],
  ethics_society: [
    "**Fishbowl:** inner circle debates, outer circle notes questions—swap halfway.",
    "**Continuum line:** stand along a line from “ban it” to “allow with rules”.",
    "**Case cards:** pick a card, list two benefits and two risks before a class vote.",
    "**Letter to a leader:** three bullet recommendations pupils would send (teacher reads aloud anonymised).",
    "**Silent read:** short scenario, then discuss only after everyone has read twice.",
  ],
  safety_online: [
    "**STOP–THINK–ASK relay:** each table completes one step aloud.",
    "**Spot the trick:** compare two messages—one phishing-style (fictional), one genuine.",
    "**Password poetry:** create a memorable passphrase without sharing real passwords.",
    "**Role card drama:** scammer vs sceptic vs helper—debrief kind behaviour.",
    "**Poster sprint:** in 4 minutes sketch one safety rule with an icon.",
  ],
  creativity_tools: [
    "**Before/after:** show a draft improved by ideas (not by copying AI blindly).",
    "**Credit line:** pairs write how they would credit AI help on a project.",
    "**Myth bust:** “AI imagination is unlimited” — discuss limits and stereotypes.",
    "**Gallery walk:** silent comments on posters using two stars and one wish.",
    "**Speed critique:** 20 seconds of warm feedback only, then one improvement.",
  ],
  future_work: [
    "**Job family sort:** group jobs into “more likely to change tasks” vs “stable human skills”.",
    "**Interview prep:** pairs draft two questions they would ask a visiting adult about their tools at work.",
    "**Timeline:** place three fictional milestones for AI helpers on a class timeline.",
    "**Skills bingo:** cross off teamwork, communication, ethics when examples appear in discussion.",
    "**Hope vs caution:** two-column sticky notes—balance at the end.",
  ],
  school_ai: [
    "**Policy decode:** rewrite one jargon sentence from a (teacher-made) policy into child-friendly language.",
    "**Design a permission screen:** what should an app ask before using schoolwork?",
    "**Equity check:** list two ways to help classmates who have fewer devices at home.",
    "**Role rotation:** researcher, notetaker, speaker—swap each task.",
    "**Plus/delta:** what went well in group work, what would we change next time?",
  ],
  health_env: [
    "**Systems map:** draw arrows from data → model → decision → community effect.",
    "**Two-minute research:** two facts from a teacher-trusted fact sheet only.",
    "**Stakeholder hats:** wear labels (child, parent, scientist) for one round each.",
    "**Evidence line:** rank sources from strongest evidence to weakest for this topic.",
    "**Commitment card:** one personal action that is realistic this month.",
  ],
  general: [
    "**Think–pair–share:** one example, one risk, one question about the lesson title.",
    "**Vocabulary relay:** pass a mini-whiteboard; each pupil adds one new word used correctly.",
    "**Human calculator:** class votes whether a prediction is reasonable before you reveal.",
    "**Quiet write:** 90 seconds—then one sentence from five pupils.",
    "**Snowball questions:** crumple questions, toss, answer kindly in pairs.",
  ],
};

export function pickResearchLines(theme: LessonTheme, title: string, year: YearGroup, lessonNumber: number, count: number): string[] {
  const rand = rng(year, lessonNumber, 501);
  const pool = [...RESEARCH[theme], ...RESEARCH.general];
  const out: string[] = [];
  for (let n = 0; n < count; n++) {
    const line = pool[Math.floor(rand() * pool.length)]!;
    out.push(rand() > 0.72 && !line.includes(title) ? `Linked to **“${title}”**: ${line}` : line);
  }
  return out;
}

export function pickMicroActivities(theme: LessonTheme, year: YearGroup, lessonNumber: number, count: number): string[] {
  const rand = rng(year, lessonNumber, 502);
  const pool = [...MICRO[theme], ...MICRO.general];
  const out: string[] = [];
  for (let n = 0; n < count; n++) {
    out.push(pool[Math.floor(rand() * pool.length)]!);
  }
  return out;
}

/** One screen of content: short factual bite, script, class activity — no ### headings (slide deck splits on ## only). */
export function formatSlideBlock(parts: {
  research?: string;
  say: string;
  activity: string;
}): string {
  const bits: string[] = [];
  if (parts.research) bits.push(`**Research / context**\n\n${parts.research}`);
  bits.push(`**What to say (script)**\n\n${parts.say}`);
  bits.push(`**Class do now (micro-activity)**\n\n${parts.activity}`);
  return bits.join("\n\n");
}
