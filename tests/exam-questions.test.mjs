// Every exam question in every course is a mark scheme that agrees with itself (kit/assess/types.js "exam"): enough
// points for its marks, a linking point wherever "how marks are lost" says marks go for not linking, a model answer
// that earns full marks against its own scheme, and nothing lost for leaving out a point it doesn't need.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, existsSync } from "node:fs";
import { parseNotes } from "../kit/course/notes.js";
import { examScore, usesKeyWords, COMMANDS } from "../kit/assess/types.js";

const root = new URL("../kit/courses/", import.meta.url);
function* examQuestions() {
  for (const c of readdirSync(root)) {
    const dir = new URL(`${c}/notes/`, root); if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).filter((x) => /^u\d+\.js$/.test(x))) yield { c, f, dir };
  }
}

test("every exam question's mark scheme agrees with itself", async () => {
  let n = 0;
  for (const { c, f, dir } of examQuestions()) {
    const src = (await import(new URL(f, dir))).default;
    if (!/^EXAM/m.test(src)) continue;
    for (const L of parseNotes(src)) for (const Q of L.tasks.filter((q) => q.type === "exam")) {
      n++;
      const at = `${c}/${f} ${L.title}: "${Q.q}"`;
      assert.ok(Q.command, `${at} starts with an exam command word (${Object.keys(COMMANDS).join(", ")})`);
      assert.ok(Q.points.length >= Q.marks, `${at} has a marking point for every mark`);
      if (Q.lost.some((x) => /\blink/i.test(x))) assert.ok(Q.links.length, `${at} says marks are lost for not linking, so it needs a linking point (→)`);
      // a "leaving out X" in how marks are lost must cost a mark: without that point, full marks must be out of reach
      for (const lost of Q.lost.filter((x) => /^leaving out\b/i.test(x))) {
        const missing = Q.points.map((p, i) => [p, i]).filter(([p]) => usesKeyWords(lost, p)).map(([, i]) => i);
        if (!missing.length) continue;
        const rest = Q.points.map((_, i) => i).filter((i) => !missing.includes(i));
        assert.ok(examScore(Q, rest) < Q.marks, `${at}: "${lost}" costs a mark, so leaving it out mustn't still reach ${Q.marks}`);
      }
      // the model answer earns full marks against its own scheme
      const earned = Q.points.map((p, i) => (usesKeyWords(Q.model, p) ? i : -1)).filter((i) => i >= 0);
      assert.equal(examScore(Q, earned), Q.marks, `${at}: its model answer earns full marks against its own mark scheme (earned points ${earned.join(", ")})`);
    }
  }
  assert.ok(n > 0, "exam questions are found");
});

test("a self-marked exam answer short of full marks comes back for review; it never counts as mastery", async () => {
  const { revisionQueue } = await import("../kit/learning/mastery.js");
  const day = 864e5, now = Date.parse("2026-12-03T12:00:00Z");
  const at = (d) => new Date(now - d * day).toISOString();
  const attempt = (id, type, score, d) => ({ schema: 1, question: { id, type, objectives: [] }, lesson: "u02-15", unit: "u02", score, attempt: 1, at: at(d), marking: { method: "self", status: "provisional" } });
  const q = revisionQueue([attempt("e-half", "exam", 0.5, 1), attempt("e-full", "exam", 1, 0.5), attempt("m-prov", "choice", 0, 1)], { now });
  assert.deepEqual(q.map((x) => x.id), ["e-half"], "1 of 2 marks a day ago is due; full marks half a day ago isn't yet; other provisional attempts stay out");
  assert.equal(q[0].reason, "wrong");
  const { analyse } = await import("../kit/assess/attempts.js");
  assert.equal(analyse([attempt("e-half", "exam", 0.5, 1)]).total, 0, "self-marks don't count towards mastery");
  assert.equal(analyse([{ ...attempt("e-half", "exam", 0.5, 1), marking: { method: "auto", status: "final" } }]).total, 1, "(the same attempt, marked final, would count)");
});

test("exam practice is counted before AI marking is paid for, and an AI-marked answer stays provisional", async () => {
  const { readFile } = await import("node:fs/promises");
  const { EXAM_EVENTS } = await import("../kit/core/analytics.js");
  const mig = await readFile(new URL("../supabase/migrations/20261203150000_page_events_exam.sql", import.meta.url), "utf8");
  for (const e of EXAM_EVENTS) assert.ok(mig.includes(`'${e}'`), `${e} is allowed by the database`);
  // the widened check keeps every event the database already accepted
  const plus = await readFile(new URL("../supabase/migrations/20261124190000_plus_funnel.sql", import.meta.url), "utf8");
  for (const e of plus.match(/check \(event in \(([^)]*)\)/)[1].match(/'[a-z_]+'/g)) assert.ok(mig.includes(e), `${e} is still allowed`);
  const { TYPES } = await import("../kit/assess/types.js");
  const Q = TYPES.exam.parse("Explain why lysosomes don't digest the cell. | 2 | model | acid pH inside ; → so leaked enzymes do little | ");
  const self = TYPES.exam.mark(Q, { points: [0, 1] }), ai = TYPES.exam.mark(Q, { points: [0, 1], ai: true });
  assert.equal(self.method, "self");
  assert.equal(ai.method, "ai-assisted");
  assert.equal(ai.status, "provisional", "AI marking never makes a mark final");
});
