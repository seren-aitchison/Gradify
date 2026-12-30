// The exam plan (kit/exam-bank/plan.js) and its saved marks (kit/data/examq-store.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { examPlan, nextPaper, addDays } from "../kit/exam-bank/plan.js";
import { loadMarks, saveMark, loadPicks, savePicks } from "../kit/data/examq-store.js";

const topic = (ref) => ({ ref, title: ref, questions: [{ id: `${ref}1`, marks: 2 }, { id: `${ref}2`, marks: 2 }] });
const bank = (id, date, refs) => ({ id, level: "GCSE", subject: id, papers: date ? [["Paper 1", date]] : [], topics: refs.map(topic) });
const banks = [bank("maths", "2027-01-20", ["a", "b"]), bank("physics", "2027-06-20", ["c", "d"])];

test("the next paper counts whole days, and passed or missing dates give none", () => {
  assert.equal(nextPaper(banks[0], "2027-01-10").days, 10);
  assert.equal(nextPaper(banks[0], "2027-01-21"), null);
  assert.equal(nextPaper(bank("x", null, []), "2027-01-10"), null);
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
});

test("the plan starts with the sooner paper, skips mastered work, and mixes subjects", () => {
  const plan = examPlan({ banks, today: "2027-01-10", days: 4 });
  assert.equal(plan.length, 4); assert.equal(plan[0].bankId, "maths"); assert.equal(plan[0].why, "Not tried yet");
  assert.deepEqual(new Set(plan.map((p) => p.ref)), new Set(["a", "b", "c", "d"]), "every topic before any repeats");
  assert.deepEqual(plan.map((p) => p.date), ["2027-01-10", "2027-01-11", "2027-01-12", "2027-01-13"]);
  const done = examPlan({ banks, today: "2027-01-10", days: 1, marks: { maths: { a1: 2, a2: 2 } } });
  assert.equal(done[0].ref, "b");
  assert.deepEqual(examPlan({ banks: [], today: "2027-01-10" }), []);
});

test("marks: the better one wins, device marks move into the account, and accounts don't mix on a shared device", async () => {
  const mem = new Map();
  globalThis.localStorage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v), removeItem: (k) => mem.delete(k) };
  const rows = {};
  const cloud = (id) => ({ user: async () => ({ id }), getCourseProgress: async (s) => rows[`${id}/${s}`] || null, saveCourseProgress: async (s, site, state) => { rows[`${id}/${s}`] = state; } });
  const guest = { user: async () => null };
  await saveMark(guest, "maths", "q1", 2); await saveMark(guest, "maths", "q1", 1);
  assert.deepEqual(await loadMarks(guest, "maths"), { q1: 2 });
  rows["ann/examq-maths"] = { marks: { q1: 1, q2: 3 } };
  assert.deepEqual(await loadMarks(cloud("ann"), "maths"), { q1: 2, q2: 3 });
  assert.deepEqual(rows["ann/examq-maths"].marks, { q1: 2, q2: 3 });
  assert.deepEqual(await loadMarks(cloud("bob"), "maths"), {}, "Ann's marks never reach Bob");
  await savePicks(cloud("ann"), ["gcse-maths"]);
  assert.deepEqual(await loadPicks(cloud("ann")), ["gcse-maths"]);
  delete globalThis.localStorage;
});
