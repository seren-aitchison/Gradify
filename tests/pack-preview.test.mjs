import { test } from "node:test";
import assert from "node:assert/strict";
import { packPreview, daysToExam } from "../kit/data/pack-preview.js";
import { FEATURES } from "../kit/data/features.js";

const today = new Date(2026, 11, 8); // 8 December 2026

test("days to the exam: future dates only", () => {
  assert.equal(daysToExam("2026-12-20", today), 12);
  assert.equal(daysToExam("2026-12-08", today), null);
  assert.equal(daysToExam("2026-12-01", today), null);
  assert.equal(daysToExam(null, today), null);
  assert.equal(daysToExam("next week", today), null);
});

test("with an exam date, the plan is paced from this pack's cards to that date", () => {
  const p = packPreview({ cards: 40, title: "Cardiac cycle", examDate: "2026-12-20", today });
  assert.equal(p.title, "What Gradify Pro does with these 40 cards");
  const plan = p.points.find((x) => x.k === "plan").text;
  // 12 days left, a 2-day buffer: 40 cards over 10 days is 4 a day
  assert.match(plan, /over 10 days, about 4 new cards a day/);
  assert.match(plan, /exam on 20 December/);
  assert.match(p.points.find((x) => x.k === "ready").text, /“Cardiac cycle”/);
  assert.match(p.points.find((x) => x.k === "timed").text, /same 40 cards/);
});

test("never more than 20 new cards a day; few cards finish early", () => {
  const big = packPreview({ cards: 300, examDate: "2026-12-30", today }).points[0].text;
  assert.match(big, /over 19 days, about 16 new cards a day/);
  // more cards than the days left allow: no schedule that runs past the exam
  const tight = packPreview({ cards: 300, examDate: "2026-12-12", today }).points[0].text;
  assert.match(tight, /^With 4 days to your exam on 12 December, Smart Plan starts with the 60 cards that matter most, 20 a day/);
  const small = packPreview({ cards: 3, examDate: "2027-03-01", today }).points[0].text;
  assert.match(small, /over 3 days, about 1 new card a day/);
});

test("no exam date: asks for one instead of inventing a schedule", () => {
  const p = packPreview({ cards: 12, title: "Mixtures", today });
  assert.match(p.points[0].text, /^Add your exam date/);
  assert.doesNotMatch(p.points[0].text, /a day,.*before your exam on/);
});

test("long titles are cut and every point names only live Pro features", () => {
  const p = packPreview({ cards: 5, title: "x".repeat(200), today });
  assert.ok(p.points[1].text.includes("x".repeat(60)) && !p.points[1].text.includes("x".repeat(61)));
  const timed = FEATURES.find((f) => f.n === "Timed quiz mode");
  assert.ok(timed?.live && timed.plan === "plus", "the timed quiz is a live Pro feature");
});
