// The exam-practice question banks (kit/exam-bank/<id>.js). Original questions written by Gradify, one a line:
//   marks | question | model answer | point ; point ; … | step ; step ; … | = check
// One marking point per mark. "steps" are the worked help, shown one at a time. "= check" (optional) is arithmetic
// that reproduces a numerical answer, "expression ~ value": tests/exam-bank.test.mjs runs every one.
// "## ref Title" starts a topic. "fig: …" puts a diagram or table (figures.js) with the question on the next line.

const list = (s) => String(s || "").split(" ; ").map((x) => x.trim()).filter(Boolean);
// a permanent id from the question's own words, so editing the order never moves a learner's marks
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };

export function parseBank(text) {
  const topics = [];
  let figure = "";
  for (const raw of String(text).split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("## ")) { const [ref, ...t] = line.slice(3).split(" "); topics.push({ ref, title: t.join(" "), questions: [] }); continue; }
    if (line.startsWith("fig: ")) { figure = line.slice(5); continue; }
    if (line.startsWith("spec: ")) { topics.at(-1).questions.at(-1).spec = line.slice(6).split(" "); continue; } // the specification references it covers
    if (line.startsWith("why: ")) { topics.at(-1).questions.at(-1).why = line.slice(5); continue; } // explains the question above
    const [marks, q, model, points, steps, check = ""] = line.split(" | ").map((x) => x.trim());
    const word = q.split(/\s+/)[0].replace(/[^A-Za-z]/g, "");
    topics.at(-1).questions.push({
      id: hash(figure ? `${q} ${figure}` : q), figure, type: "exam", d: 2, objectives: [], q, marks: Number(marks), command: COMMAND.test(word) ? word : "", model,
      points: list(points), links: [], lost: [], checked: "ai", why: "", steps: list(steps), check: check.replace(/^=\s*/, ""),
    });
    figure = "";
  }
  return topics;
}
const COMMAND = /^(state|name|give|identify|define|outline|describe|explain|suggest|compare|evaluate|discuss|calculate|predict|justify)$/i;
