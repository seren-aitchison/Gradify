// The kind mechanics (kit/game/kind.js): pauses, floors, chains, the burnout guard and rescue prompts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { pausedDays, pauseFor, examWeek, pauseOn, floorOf, chainOrder, chainLoops, combos, burnout, rescueLine, PAUSE_MAX } from "../kit/game/kind.js";

const NOW = new Date(2026, 11, 7, 12).getTime(), DAY = 864e5;
const key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const ago = (i) => key(NOW - i * DAY);

test("pauses: inclusive ranges, capped, the last one set wins, an exam week is the seven days to the exam", () => {
  const p = pauseFor("travel", ago(2), 3);
  assert.deepEqual(p, { kind: "travel", from: ago(2), to: ago(0) });
  assert.deepEqual([...pausedDays([p]).keys()], [ago(2), ago(1), ago(0)]);
  assert.equal(pausedDays([{ kind: "ill", from: ago(60), to: ago(0) }]).size, PAUSE_MAX, "capped");
  assert.equal(pausedDays([{ kind: "nope", from: ago(1) }]).size, 0);
  assert.equal(pauseOn([pauseFor("ill", ago(1), 2), pauseFor("rest", ago(0))], ago(0)).kind, "rest");
  assert.deepEqual(examWeek("2026-12-20"), { kind: "exam", from: "2026-12-14", to: "2026-12-20" });
});

test("floors: trimmed, short, empty when unset", () => {
  assert.equal(floorOf({ read: "  Read 1 page " }, "read"), "Read 1 page");
  assert.equal(floorOf({}, "read"), ""); assert.equal(floorOf({ x: "a".repeat(90) }, "x").length, 40);
});

test("chains: the follower sits under its anchor, chains of chains follow on, loops can't hide a row", () => {
  const T = (id) => ({ tracker: { id } }), rows = [T("a"), T("b"), T("c"), T("d")];
  assert.deepEqual(chainOrder(rows, { a: "c" }).map((x) => [x.tracker.id, x.after]), [["b", null], ["c", null], ["a", "c"], ["d", null]]);
  assert.deepEqual(chainOrder(rows, { b: "a", d: "b" }).map((x) => x.tracker.id), ["a", "b", "d", "c"]);
  assert.deepEqual(chainOrder(rows, { a: "zzz" }).map((x) => x.tracker.id), ["a", "b", "c", "d"], "an anchor that's not on Today");
  assert.equal(chainOrder(rows, { a: "b", b: "a" }).length, 4, "a loop still shows every row");
  assert.equal(chainLoops({ b: "a" }, "a", "b"), true); assert.equal(chainLoops({ b: "a" }, "c", "b"), false);
});

test("combos: days a chain was done whole, this year", () => {
  const v = { a: new Map([[ago(0), 1], [ago(1), 1], [ago(2), 1]]), b: new Map([[ago(0), 2], [ago(2), 0], [ago(3), 1]]) };
  assert.equal(combos((id) => v[id], { b: "a" }, { now: NOW }), 1);
});

test("burnout: two effort habits at their top for fourteen days in a row; sleep, yes/no and private ones don't count", () => {
  const scale = (id, extra = {}) => ({ id, kind: "logged", options: [[1, "a"], [2, "b"], [3, "c"]], ...extra });
  const run = (n, v = 3) => new Map(Array.from({ length: n }, (_, i) => [ago(i + 1), v]));
  const L = (n) => [{ tracker: scale("s"), values: run(n) }, { tracker: scale("w"), values: run(n) }, { tracker: scale("idle"), values: new Map() }, { tracker: { id: "y", kind: "logged", options: [[1, "Done"]] }, values: new Map() }];
  assert.deepEqual(burnout(L(14), { now: NOW }), { on: true, days: 14 }, "an effort habit not logged doesn't stop it");
  assert.equal(burnout(L(13), { now: NOW }).on, false);
  assert.equal(burnout([{ tracker: scale("s"), values: run(20) }, { tracker: scale("m", { sensitive: true }), values: run(20) }], { now: NOW }).on, false, "one effort habit isn't going all out");
  assert.equal(burnout([{ tracker: scale("s"), values: run(20) }, { tracker: scale("sleep"), values: run(20) }], { now: NOW }).on, false, "sleep isn't effort");
  assert.equal(burnout([{ tracker: scale("s"), values: run(20) }, { tracker: scale("w"), values: run(20, 2) }], { now: NOW }).on, false, "not at the top");
});

test("rescue: a quest one step away, today not yet counted; the last one clears the week and earns a shield", () => {
  const q = [{ id: "checkin", title: "Check in on 5 days", goal: 5, have: 5, done: true }, { id: "t:workout", title: "Workout on 4 days", goal: 4, have: 3, done: false }];
  assert.equal(rescueLine({ quests: q, nameOf: () => "workout" }).line, "One workout today clears the week and earns a streak shield.");
  assert.equal(rescueLine({ quests: q, shieldRoom: false, nameOf: () => "workout" }).line, "One workout today clears the week.");
  assert.equal(rescueLine({ quests: q, todayDone: new Set(["t:workout"]) }), null, "today's already in");
  const two = [{ id: "hours", title: "Log 8 study hours", goal: 8, have: 7, done: false }, { id: "perfect", title: "Have 2 perfect days", goal: 2, have: 0, done: false }];
  assert.equal(rescueLine({ quests: two }).line, 'One more hour today finishes "Log 8 study hours".');
  assert.equal(rescueLine({ quests: [{ id: "perfect", goal: 2, have: 0, done: false }] }), null);
});
