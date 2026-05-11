/** Count words in prose (whitespace-separated tokens). */
export function countWords(text: string): number {
  const t = text.replace(/[#*_`>|]/g, " ").trim();
  if (!t) return 0;
  return t.split(/\s+/).filter(Boolean).length;
}

const VOICE_SECTION =
  "\n\n---\n\n## Voice support lines (optional weave-ins)\n\nThese lines extend your live script if you need slightly more teacher talk while staying on-topic. Drop them into any slide where pupils need another concrete example.\n\n";

/** Append optional paragraphs until `min` words; trim extras only from the voice section if over `max`. If still over, drop trailing paragraphs from the main deck. */
export function fitTeacherDocumentWords(
  baseMarkdown: string,
  min: number,
  max: number,
  expansionLines: readonly string[],
): string {
  const extras: string[] = [];
  let combined = baseMarkdown;
  let guard = 0;
  while (countWords(combined) < min && guard < 2000) {
    extras.push(expansionLines[guard % expansionLines.length]!);
    combined = baseMarkdown + VOICE_SECTION + extras.join("\n\n");
    guard += 1;
  }
  while (countWords(combined) > max && extras.length > 0) {
    extras.pop();
    combined = extras.length ? baseMarkdown + VOICE_SECTION + extras.join("\n\n") : baseMarkdown;
  }
  if (countWords(combined) <= max) return combined;

  const paras = combined.split(/\n\n+/);
  while (countWords(paras.join("\n\n")) > max && paras.length > 8) {
    paras.pop();
  }
  let trimmed = paras.join("\n\n");
  if (countWords(trimmed) > max) {
    const words = trimmed.split(/\s+/).filter(Boolean);
    trimmed = words.slice(0, max).join(" ");
    trimmed += "\n\n_(Deck auto-trimmed to pacing band—restore favourite paragraphs from your saved master copy if needed.)_";
  }
  return trimmed;
}

export function fitStudentSummaryWords(
  base: string,
  min: number,
  max: number,
  fillers: readonly string[],
): string {
  let out = base.trim();
  let i = 0;
  while (countWords(out) < min && i < 400) {
    out += " " + fillers[i % fillers.length]!;
    i += 1;
  }
  const words = out.split(/\s+/).filter(Boolean);
  if (words.length > max) {
    return words.slice(0, max).join(" ");
  }
  return out;
}
