// Mark Scheme Voice: a practice paper's mark scheme read aloud, question by question, so you can mark your own work with your
// eyes on your answer instead of on the screen. It reads exactly what the mark scheme says (the paper's own `answer` and
// `mark_scheme` lines): nothing is added or reworded. Pure script-building here; the phone's own voice reads it (Podcast in
// kit/ai/voice.js). Tested in tests/mark-voice.test.mjs.
const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const marks = (n) => `${n} mark${n === 1 ? "" : "s"}`;

/** [{ speaker: "A", text }] one turn per question: its number, marks, the question, the answer, then each mark point */
export function markSchemeScript(exam) {
  const qs = exam?.questions ?? [], turns = [];
  if (!qs.length) return turns;
  turns.push({ speaker: "A", text: `Mark scheme for ${clean(exam.title) || "this practice test"}. ${qs.length} questions, ${exam.totalMarks ?? 0} marks. Pause whenever you need to.` });
  qs.forEach((q, i) => {
    const pts = (q.mark_scheme ?? []).map(clean).filter(Boolean);
    const parts = [`Question ${i + 1}, ${marks(q.marks ?? 1)}. ${clean(q.question)}`, `Answer: ${clean(q.answer)}.`];
    if (pts.length) parts.push(`Award a mark for: ${pts.map((p, k) => `${k + 1}, ${p.replace(/[.]+$/, "")}`).join(". ")}.`);
    turns.push({ speaker: "A", text: parts.join(" ") });
  });
  turns.push({ speaker: "A", text: "That's the end of the mark scheme. Add up your marks, then look at what you missed." });
  return turns;
}
