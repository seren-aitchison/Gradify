// Pathways (kit/learning/workflow.js): steps complete from what's done in any tool, the outcome compares the first
// check with the re-test, and a pathway can be reordered, skipped, paused, left, duplicated and scheduled.
import { test } from "node:test";
import assert from "node:assert/strict";
import { startFlow, current, progress, hrefOf, signal, markDone, skip, move, removeStep, addStep, pause, resume, leave, duplicate, outcome, schedulePlan, suggest, listFlows, trimFlows, TEMPLATES } from "../kit/learning/workflow.js";

const ctx = { coursePath: "/scigradify/biology/", lesson: "u02-02", lessonTitle: "Prokaryotic cells", tests: "abc", app: "/app.html", rid: "lesson:/scigradify/biology/u02-02" };

test("a pathway starts at its first step and links each step to where it happens", () => {
  const f = startFlow("master", ctx, { now: 1 });
  assert.equal(f.title, "Master this lesson: Prokaryotic cells");
  assert.deepEqual(f.steps.map((s) => s.k), ["learn", "check", "gaps", "revise", "retest"]);
  assert.equal(current(f), 0); assert.deepEqual(progress(f), { done: 0, total: 5, pct: 0, finished: false });
  assert.equal(hrefOf("check", ctx), "/scigradify/biology/#/lesson/u02-02/co-check");
  assert.equal(hrefOf("retest", ctx), "/scigradify/biology/#/target/abc");
  assert.equal(hrefOf("cards", ctx), "/scigradify/biology/#/lesson/u02-02?create=cards");
  assert.equal(hrefOf("map", { app: "/app.html" }), "/app.html#/tools/map/new");
  assert.match(hrefOf("notes", ctx), /#\/notes\/from\/lesson%3A/);
  assert.equal(TEMPLATES.length, 4);
});

test("steps complete from events in any tool, only for their own course and lesson, and the outcome is before → after", () => {
  let f = startFlow("master", ctx, { now: 1 });
  f = signal(f, { k: "learn", coursePath: "/scigradify/chemistry/", lesson: "u02-02" }, 2);
  assert.equal(current(f), 0, "another course's lesson doesn't count");
  f = signal(f, { k: "learn", coursePath: ctx.coursePath, lesson: "u02-02" }, 3);
  f = signal(f, { k: "check", coursePath: ctx.coursePath, lesson: "u02-02", score: 0.5 }, 4);
  assert.equal(current(f), 2);
  f = skip(f); f = signal(f, { k: "revise", coursePath: ctx.coursePath }, 5);
  assert.equal(f.status, "active");
  f = signal(f, { k: "retest", coursePath: ctx.coursePath, lessons: ["u02-02", "u02-03"], score: 0.8 }, 6);
  assert.equal(f.status, "done"); assert.deepEqual(outcome(f), { before: 0.5, after: 0.8, change: 0.3 });
  // a test on other lessons doesn't count; a course-wide activity does
  const h = startFlow("quick", ctx);
  assert.equal(current(signal(h, { k: "retest", coursePath: ctx.coursePath, lessons: ["u09-01"], score: 1 })), 0);
  assert.equal(current(signal(h, { k: "revise", coursePath: ctx.coursePath })), 1);
  // a step marked done by hand carries no score
  let g = markDone(startFlow("quick", ctx), 0); assert.equal(g.steps[0].score, null);
  // exam practice: the first test is "before", the last "after"
  let e = startFlow("exam", ctx);
  e = signal(e, { k: "retest", score: 0.4 }); e = signal(e, { k: "gaps" }); e = signal(e, { k: "revise" }); e = signal(e, { k: "retest", score: 0.9 });
  assert.deepEqual(outcome(e), { before: 0.4, after: 0.9, change: 0.5 });
});

test("customising, leaving and reusing a pathway", () => {
  let f = startFlow("master", ctx);
  f = move(f, 0, 1); assert.deepEqual(f.steps.map((s) => s.k).slice(0, 2), ["check", "learn"]);
  assert.equal(move(f, 0, -1), f, "can't move past the start");
  f = removeStep(f, 4); f = addStep(f, "map"); assert.deepEqual(f.steps.map((s) => s.k), ["check", "learn", "gaps", "revise", "map"]);
  f = signal(f, { k: "check", score: 0.6 });
  const p = pause(f); assert.equal(p.status, "paused"); assert.equal(resume(p).status, "active"); assert.equal(current(resume(p)), 1);
  const l = leave(f); assert.equal(signal(l, { k: "learn" }), l, "a pathway that was left takes no more events");
  const d = duplicate(f); assert.notEqual(d.id, f.id); assert.deepEqual(d.steps.map((s) => s.k), f.steps.map((s) => s.k)); assert.equal(progress(d).done, 0);
  const other = duplicate(f, { ...ctx, lesson: "u02-03", lessonTitle: "Eukaryotic cells" }); assert.match(other.title, /Eukaryotic cells/);
});

test("scheduling spaces the steps left; one suggestion, not twenty; the list stays small", () => {
  let f = signal(startFlow("master", ctx), { k: "learn" });
  assert.deepEqual(schedulePlan(f, "2026-12-01").map((b) => [b.day, b.k]), [["2026-12-01", "check"], ["2026-12-02", "gaps"], ["2026-12-02", "revise"], ["2026-12-04", "retest"]]);
  assert.equal(suggest({}), "learn"); assert.equal(suggest({ read: true }), "check");
  assert.equal(suggest({ done: true, checked: true, mistakes: 2 }), "gaps"); assert.equal(suggest({ done: true, checked: true, due: 3 }), "revise"); assert.equal(suggest({ done: true, checked: true }), "retest");
  const a = { ...startFlow("quick", ctx), t: 5 }, b = { ...startFlow("quick", ctx), t: 9, status: "paused" }, c = { ...startFlow("quick", ctx), status: "done", doneAt: 3 }, z = { ...startFlow("quick", ctx), status: "left" };
  const L = listFlows([a, b, c, z]); assert.deepEqual(L.live.map((x) => x.id), [b.id, a.id]); assert.deepEqual(L.finished.map((x) => x.id), [c.id]);
  assert.equal(trimFlows([a, ...Array.from({ length: 30 }, (_, i) => ({ ...c, id: `x${i}`, t: i }))]).length, 21);
});

test("a skipped step isn't completed by a later result, and before/after follow when things were done, not the order", () => {
  const ctx = { coursePath: "/c/", lesson: "l1" };
  let f = startFlow("exam", ctx, { now: 1 });
  f = skip(f, 0, 2);
  f = signal(f, { k: "gaps", coursePath: "/c/", lesson: "l1" }, 3);
  f = signal(f, { k: "revise", coursePath: "/c/" }, 4);
  f = signal(f, { k: "retest", coursePath: "/c/", lessons: ["l1"], score: 0.7 }, 5);
  assert.equal(f.steps[0].skipped, true); assert.equal(f.steps[0].done, false);
  assert.equal(f.steps[3].done, true); assert.equal(f.status, "done");
  let g = startFlow("master", ctx, { now: 1 });
  g = signal(g, { k: "check", coursePath: "/c/", lesson: "l1", score: 0.5 }, 10);
  g = signal(g, { k: "retest", coursePath: "/c/", lessons: ["l1"], score: 0.8 }, 20);
  const moved = move(g, 4, -1); const again = move(moved, 3, -1); const first = move(move(again, 2, -1), 1, -1);
  assert.equal(first.steps[0].k, "retest");
  assert.deepEqual(outcome(first), { before: 0.5, after: 0.8, change: 0.3 });
});

test("every step has its own id, kept through reordering, and older pathways get ids once", async () => {
  const { withIds } = await import("../kit/learning/workflow.js");
  const f = startFlow("master", { lesson: "l1" });
  const ids = f.steps.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  const moved = move(f, 0, 1);
  assert.deepEqual(moved.steps.map((s) => s.id), [ids[1], ids[0], ...ids.slice(2)]);
  assert.ok(addStep(f, "map").steps.at(-1).id);
  const old = { id: "w1", steps: [{ k: "learn" }, { k: "check" }] };
  assert.deepEqual(withIds(old).steps.map((s) => s.id), ["w1-0", "w1-1"]);
  assert.equal(withIds(withIds(old)).steps[0].id, "w1-0");
});

test("bookings saved as step positions become step ids", async () => {
  const { withIds } = await import("../kit/learning/workflow.js");
  const old = { id: "w2", steps: [{ k: "learn" }, { k: "check" }, { k: "gaps" }], booked: [0, 2] };
  assert.deepEqual(withIds(old).booked, ["w2-0", "w2-2"]);
  const half = { id: "w3", steps: [{ id: "a", k: "learn" }, { id: "b", k: "check" }], booked: [1] };
  assert.deepEqual(withIds(half).booked, ["b"], "even when the steps already have ids");
  const now = { id: "w4", steps: [{ id: "a", k: "learn" }], booked: ["a"] };
  assert.equal(withIds(now), now);
});
