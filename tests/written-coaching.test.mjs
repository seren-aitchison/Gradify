// Written-answer coaching (Ultra): the request, the reply check, the Ultra-only database row, and it ships off.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildRequest, checkReply, DAILY } from "../kit/assess/tutor.js";
import { FEATURE_OF } from "../supabase/functions/_shared/ai.js";
import { coachingHtml } from "../kit/assess/tutor-view.js";
import { WRITTEN_COACH_LIVE } from "../kit/ai/written-flag.js";

const task = { title: "Cells", brief: "A 2-mark question.", prompt: "Explain why the enzyme stops working.", rubric: ["The active site changes shape", "The substrate no longer fits"], model: "m" };
const answer = "Heating changes the shape of the active site, so it denatures and the reaction slows down.";
const body = { mode: "written", subject: "biology", task, answer };

test("the request carries Gradify's marking points and never claims a board's mark scheme", () => {
  const r = buildRequest(body);
  assert.ok(DAILY.written > 0); assert.equal(FEATURE_OF.written, "written");
  assert.match(r.system, /not an exam board's mark scheme/);
  assert.match(r.messages[0].content, /2\. The substrate no longer fits/);
  assert.throws(() => buildRequest({ ...body, answer: "too short" }), (e) => e.status === 400);
});

test("a point is credited only on words the learner wrote, one row per marking point", () => {
  const out = checkReply("written", { nextStep: "n", points: [
    { verdict: "met", evidence: "changes the shape of the active site", coaching: "Keep it." },
    { verdict: "met", evidence: "the substrate cannot bind to the enzyme", coaching: "c" },
    { verdict: "met", evidence: "an extra row", coaching: "c" },
  ] }, body);
  assert.deepEqual(out.points.map((p) => p.verdict), ["met", "missed"]);
  assert.equal(out.points[1].evidence, "");
  assert.match(coachingHtml(out), /not an exam board's mark scheme/);
  assert.ok(!coachingHtml(checkReply("written", { points: [{ verdict: "missed", coaching: "<img src=x>" }] }, body)).includes("<img"));
});

test("Ultra only in the database, and off in the client", async () => {
  const sql = await readFile(new URL("../supabase/migrations/20270103090000_written_coaching.sql", import.meta.url), "utf8");
  assert.match(sql, /\('written', 'Written answer coaching', true\)/);
  assert.match(sql, /\('written', 'pro', 40\)/);
  assert.ok(!/'plus', *\d/.test(sql));
  assert.equal(WRITTEN_COACH_LIVE, false);
});
