// Every course's published unit (kit/courses/<course>/published.js) against rules 7 and 14
// (knowledge-engine/CORE/RULES.md):
//   - an "Expert-reviewed" lesson names its reviewer and date, and its text is still exactly what they approved
//     (approvedHash); the label learners see (the TIER: line) matches the record;
//   - a lesson for a required practical is expert-reviewed before it goes live. The lessons listed in
//     AWAITING_EXPERT went live before this test existed: they're waiting for a named reviewer, and the list may
//     only shrink.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { fp } from "../scripts/content/lib.mjs";
import { splitUnit } from "../scripts/content/shorthand.mjs";

const ROOT = new URL("../kit/courses/", import.meta.url);
const units = readdirSync(ROOT).flatMap((course) => {
  const f = new URL(`${course}/published.js`, ROOT); if (!existsSync(f)) return [];
  const m = readFileSync(f, "utf8").match(/PUBLISHED = (\{[\s\S]*\});/); if (!m) return [];
  const P = JSON.parse(m[1]); return P.id && Object.keys(P.lessons || {}).length ? [{ course, P }] : [];
});
const practical = (P, id) => (P.lessons[id].reqs || []).some((r) => /\.RP\d+[a-z]?$/i.test(r)) || /required practical/i.test(P.ids?.[id] || "");

// High-risk lessons live without a current expert review, each waiting for one. The list may only shrink: a lesson
// comes off when its review is recorded (gradify approve-live), and nothing new may be added without the owner.
// Empty from 12 Dec 2026, when Seren Aitchison reviewed the last 31 biology lessons as edited that day.
// biology: 4 AQA A level lessons approved on 12 Dec 2026, then edited on 13 Dec 2026 with the owner's go-ahead
// (AQA mark-scheme evidence lines), so the approval no longer covers their text (rule 14).
// u15-01 was approved on 12 Dec 2026, then corrected on 2 Jan 2027 at the owner's request (AQA 4.1.1.1: centi prefix,
// extra material labelled, diagrams), so it waits for review again.
const AWAITING_EXPERT = {
  biology: ["u15-01", "u15-106", "u15-115", "u15-116", "u15-149"],
};

test("expert-reviewed lessons name their reviewer, and their text is what was approved", async () => {
  let n = 0;
  for (const { course, P } of units) {
    const text = new Map(splitUnit((await import(pathToFileURL(new URL(`${course}/notes/${P.id}.js`, ROOT).pathname).href)).default).map((l) => [l.title, l.text]));
    for (const [id, l] of Object.entries(P.lessons)) {
      const t = text.get(P.ids[id]); if (!t) continue;
      const label = t.match(/^TIER:\s*(.+)$/m)?.[1]?.trim();
      assert.equal(label, l.tier, `${course} ${id} "${P.ids[id]}": learners see "${label}", the record says "${l.tier}"`);
      if (l.tier !== "Expert-reviewed") continue;
      n++;
      assert.ok(String(l.approvedBy || "").trim().length >= 3 && /^\d{4}-\d{2}-\d{2}$/.test(l.approvedOn || ""), `${course} ${id}: expert-reviewed needs approvedBy and approvedOn`);
      assert.equal(fp(t), l.approvedHash, `${course} ${id} "${P.ids[id]}" changed after ${l.approvedBy} approved it on ${l.approvedOn}: have it reviewed again, or set its tier back to AI-checked`);
    }
  }
  assert.ok(n > 0, "some lessons are expert-reviewed");
});

test("required practicals go live only once an expert has reviewed them (rule 7)", () => {
  for (const { course, P } of units) {
    const waiting = new Set(AWAITING_EXPERT[course] || []);
    for (const id of Object.keys(P.lessons)) {
      if (!practical(P, id) || P.lessons[id].tier === "Expert-reviewed") continue;
      assert.ok(waiting.has(id), `${course} ${id} "${P.ids[id]}" is a required practical published as ${P.lessons[id].tier}: it needs a named expert's review first`);
    }
    // the waiting list only shrinks: a lesson that has since been reviewed comes off it
    for (const id of waiting) assert.ok(P.lessons[id] && P.lessons[id].tier !== "Expert-reviewed", `${course} ${id} is reviewed now: remove it from AWAITING_EXPERT`);
  }
});

test("every live high-risk lesson has a recorded expert review (rule 7): the review queue is empty", async () => {
  const { reviewQueue } = await import("../scripts/content/report.mjs");
  const q = (await reviewQueue()).filter((x) => !(AWAITING_EXPERT[x.course] || []).includes(x.id));
  assert.deepEqual(q.map((x) => `${x.course} ${x.id} ${x.title} (${x.why.join(", ")})`), [], "these went live without a named expert's review: run `gradify review-queue`, then record the review with `gradify approve-live`, or take them down");
});
