// One way to show a six-dimension mastery profile (kit/learning/mastery.js sixProfile), used by the
// app's topic pages and every course's My progress. Styles: .mx-six in kit/styles/components.css.
import { esc } from "../core/text.js";
import { SIX, ENOUGH } from "./mastery.js";
const pct = (v) => `${Math.round(v * 100)}%`;
const CERTAINTY = { low: "low certainty", medium: "medium certainty", high: "high certainty" };

export const HOW = {
  recognition: "Comes from multiple-choice, true-or-false, matching and ordering questions.",
  recall: "Comes from flashcards and typed answers.",
  explain: "Comes from short written answers and Explain cards.",
  apply: "Comes from calculations, hard case questions, Apply cards and lab challenges (which count at half weight).",
  transfer: "Comes from first tries at medium or hard questions in mixed exams and reviews, away from the lesson.",
  retention: "Comes from answering a question again a day or more after you last saw it.",
};

export function sixHtml(p, { how = HOW } = {}) {
  // short on the row, the rest behind one disclosure: a measured kind says how much it rests on, an unmeasured one just
  // says so, and how to measure each of those is read only when wanted
  const answers = (n) => `${n} ${n === 1 ? "answer" : "answers"}`;
  const rows = SIX.map((d) => {
    const v = p.dims[d.key], thin = v.certainty === "insufficient", none = v.certainty === "none";
    const note = none ? "" : thin ? `${answers(v.n)} so far: ${ENOUGH} needed for a score` : `${answers(v.n)}${v.assisted ? `, ${v.assisted} after feedback` : ""} · ${CERTAINTY[v.certainty]}`;
    return `<li class="${none ? "none" : thin ? "thin" : ""}"><div class="mx-top"><b>${d.label}</b><em>${none ? `Needs ${ENOUGH} answers` : thin ? `~${pct(v.value)}` : pct(v.value)}</em></div>
      ${none ? "" : `<span class="mx-bar"><i style="width:${Math.round(v.value * 100)}%" class="${!thin && v.value >= 0.7 ? "ok" : ""}"></i></span><small>${esc(note)}</small>`}</li>`;
  }).join("");
  const missing = SIX.filter((d) => ["none", "insufficient"].includes(p.dims[d.key].certainty));
  return `<ul class="mx-six">${rows}</ul>${missing.length ? `<details class="mx-how"><summary>How to fill in the gaps</summary><dl>${missing.map((d) => `<dt>${d.label}</dt><dd>${esc(how[d.key])}</dd>`).join("")}</dl></details>` : ""}`;
}

export function calibrationHtml(p) {
  const c = p.calibration; if (!c) return "";
  const acc = c.accuracyWhenSure;
  return `<p class="mx-cal">${c.sure ? `When you said you were sure, you were right ${pct(acc)} of the time (${c.sure} ${c.sure === 1 ? "answer" : "answers"}).` : "You haven't marked any answers as sure yet."}${c.sureWrong ? ` ${c.sureWrong} confident ${c.sureWrong === 1 ? "mistake is" : "mistakes are"} worth checking: they're the ones that turn into misconceptions.` : ""}${c.guessRight >= 3 ? ` ${c.guessRight} guesses were right, so you know more than you think.` : ""}</p>`;
}
