import { GlassCard } from "@/components/ui/glass-card";

export const metadata = {
  title: "Subjects",
};

const strands = [
  {
    title: "Foundations of AI",
    body: "What AI is, where it appears, patterns, simple predictions, and how machines use data responsibly at age-appropriate depth.",
  },
  {
    title: "Digital safety & citizenship",
    body: "STOP–THINK–ASK, personal data, consent, scams, healthy screen habits, respectful communication, and school-home alignment.",
  },
  {
    title: "Machine learning & data",
    body: "Training vs testing, labels, quality, fairness, errors, and how evaluation connects to real-world outcomes.",
  },
  {
    title: "Ethics, society, and governance",
    body: "Bias, surveillance, accountability, regulation, human rights, future of work, and designing technology for people.",
  },
  {
    title: "Creative computing & coding",
    body: "Blockly missions, sequencing, loops, events, variables, simulations, and portfolio-ready projects with debugging habits.",
  },
  {
    title: "Applied AI & research habits",
    body: "Source literacy, structured reasoning, capstones, and older-primary pathways into STEM identities and teamwork.",
  },
];

export default function SubjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">AI & digital intelligence strands</h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--muted)]">
        NovaLearn AI is intentionally focused: every screen reinforces digital intelligence—understanding, evaluating, and shaping AI systems—rather than scattering attention across unrelated subjects.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {strands.map((s) => (
          <GlassCard key={s.title} className="p-6">
            <div className="text-lg font-semibold">{s.title}</div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.body}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
