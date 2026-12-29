// Questions from a quiz game's export (Kahoot, Quizizz, Blooket, Gimkit and teachers' own copies of them) as flashcards.
// Those files hold a question, up to five answers and which is correct. A flashcard wants the question and its correct
// answer, so: front = the question, back = the correct answer (or answers). The wrong options are left out: they'd only clutter the card. Pure (tests/importers.test.mjs).
//
//   const q = quizRows(rows)    null when the rows aren't a quiz export, else { label, rows: [["Question", "Answer"], [question, answer], …], skipped: [why, …] }
//
// What is recognised is a header row (in the first 15 rows, because Kahoot's template starts with instructions) with a
// "question" column, two or more "answer" or "option" columns and a "correct" column. The correct column may hold a
// number (1-based; "1,3" or "1;3" for several) or the answer's own text.
const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const low = (s) => clean(s).toLowerCase();

export function quizRows(rows = []) {
  const at = rows.slice(0, 15).findIndex((r) => {
    const cells = r.map(low);
    return cells.some((c) => /^question(\s*(text|#|\d|-|\())?/.test(c) && !/^question\s*#$|^question\s*number/.test(c)) && cells.filter((c) => /^(answer|option|choice)\s*\d/.test(c)).length >= 2 && cells.some((c) => c.startsWith("correct"));
  });
  if (at < 0) return null;
  const head = rows[at].map(low);
  const q = head.findIndex((c) => /^question(\s*(text|-|\())?/.test(c) && !/#|number/.test(c));
  const opts = head.map((c, i) => (/^(answer|option|choice)\s*\d/.test(c) ? i : -1)).filter((i) => i >= 0);
  const ok = head.findIndex((c) => c.startsWith("correct"));
  const typeCol = head.findIndex((c) => /question type|^type$/.test(c));
  const label = head.some((c) => /^option\s*\d/.test(c)) && typeCol >= 0 ? "Quizizz quiz" : head.some((c) => /question\s*#/.test(c)) ? "Blooket set" : head.some((c) => /max \d+ characters/.test(c)) ? "Kahoot quiz" : "Quiz export";
  const out = [];
  for (const r of rows.slice(at + 1)) {
    const question = clean(r[q]);
    if (!question || r.every((c) => clean(c) === "")) continue;
    const options = opts.map((i) => clean(r[i])).filter(Boolean);
    const mark = clean(r[ok]);
    // correct answers: numbers pick options by position (columns, so an empty option still counts its place); anything else is the answer itself
    const picks = mark.split(/[,;&]|\band\b/i).map(clean).filter(Boolean);
    const correct = picks.map((p) => (/^\d+$/.test(p) ? clean(r[opts[Number(p) - 1]]) : (options.find((o) => low(o) === low(p)) ?? p))).filter(Boolean);
    if (!correct.length) { out.push({ skip: `no correct answer marked for “${question.slice(0, 60)}”` }); continue; }
    out.push({ row: [question, correct.join("; ")] });
  }
  const good = out.filter((x) => x.row);
  if (!good.length) return null;
  return { label, rows: [["Question", "Answer"], ...good.map((x) => x.row)], skipped: out.filter((x) => x.skip).map((x) => x.skip) };
}
