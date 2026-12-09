// The thinking side of the dots board (kit/game/rhythm.js): the rhythm finder, spaced check-ins, the runway, the
// Sunday reset and the morning brief.
import test from "node:test";
import assert from "node:assert/strict";
import { rhythmOf, rhythmLine, rhythmSvg, newSkill, dueSkills, checkSkill, SKILL_STEPS, runwayOf, dailyMin, resetDue, weekOf, topThree, briefOf } from "../kit/game/rhythm.js";

const T = (d, h, m = 0) => new Date(`${d}T${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`).getTime();
const now = T("2026-12-07", 20);

test("the rhythm finder: peaks are the busiest two-hour windows, recent days count more", () => {
  const pts = [];
  for (let i = 1; i <= 20; i++) { const d = new Date(now - i * 864e5).toLocaleDateString("en-CA"); pts.push({ t: T(d, 9, 15) }, { t: T(d, 10, 30) }); if (i % 2) pts.push({ t: T(d, 19, 40) }); }
  const r = rhythmOf(pts, { now });
  assert.ok(r.ok); assert.equal(r.peaks[0].from, 9); assert.ok([18, 19].includes(r.peaks[1].from));
  assert.equal(r.hist.length, 24); assert.equal(Math.max(...r.hist), 1);
  assert.match(rhythmLine(r), /9am to 11am/);
  assert.match(rhythmSvg(r), /^<svg class="dt-rhythm"/);
  // too little to say
  const few = rhythmOf(pts.slice(0, 5), { now }); assert.equal(few.ok, false); assert.match(rhythmLine(few), /5 so far/);
  // old points are ignored
  assert.equal(rhythmOf([{ t: now - 200 * 864e5 }], { now }).n, 0);
});

test("keep it fresh: 3, 7, 14, 30 days out, shaky starts again", () => {
  let s = newSkill("Spanish verbs", { now: T("2026-12-01", 12) });
  assert.equal(s.next, "2026-12-04"); assert.equal(dueSkills([s], T("2026-12-03", 12)).length, 0); assert.equal(dueSkills([s], T("2026-12-04", 9)).length, 1);
  s = checkSkill(s, true, { now: T("2026-12-04", 12) }); assert.equal(s.step, 1); assert.equal(s.next, "2026-12-11");
  s = checkSkill(s, true, { now: T("2026-12-11", 12) }); assert.equal(s.next, "2026-12-25");
  s = checkSkill(s, false, { now: T("2026-12-25", 12) }); assert.equal(s.step, 0); assert.equal(s.next, "2026-12-28");
  assert.deepEqual(SKILL_STEPS.slice(0, 4), [3, 7, 14, 30]);
  assert.throws(() => newSkill("  "));
  assert.equal(dueSkills([{ ...s, retired: "2026-12-26" }], T("2027-01-01", 12)).length, 0);
});

test("the runway: days left, a daily minimum in steps the habit can log, and pace", () => {
  const dl = { name: "Finals", day: "2027-01-04", set: "2026-12-07", goal: 56 };
  const r = runwayOf(dl, 0, { now });
  assert.equal(r.left, 28); assert.equal(r.perDay, 2); assert.equal(dailyMin(r.perDay), 2); assert.equal(dailyMin(1.2), 2); assert.equal(dailyMin(0.3), 0.5);
  assert.equal(runwayOf({ ...dl, set: "2026-11-23" }, 2, { now }).pace, "behind");
  assert.equal(runwayOf({ ...dl, set: "2026-11-23" }, 30, { now }).pace, "ahead");
  assert.equal(runwayOf({ name: "x", day: "2026-12-01" }, 0, { now }).passed, true);
  assert.equal(runwayOf({ name: "x", day: "2026-12-20" }, 0, { now }).pace, null);
});

test("the Sunday reset is due on Sunday and on Monday morning for a week not reset", () => {
  const sun = T("2026-12-06", 18), monAm = T("2026-12-07", 9), monPm = T("2026-12-07", 15), wed = T("2026-12-09", 12);
  assert.equal(weekOf(sun), "2026-11-30"); assert.equal(resetDue(null, sun), "2026-11-30"); assert.equal(resetDue(null, monAm), "2026-11-30");
  assert.equal(resetDue("2026-11-30", sun), null); assert.equal(resetDue(null, monPm), null); assert.equal(resetDue(null, wed), null);
});

test("the morning brief: yesterday, the top three not yet done, slipstreams", () => {
  const rows = [{ id: "a", name: "A", c: 0.2 }, { id: "b", name: "B", c: 0.9 }, { id: "c", name: "C", c: 0.5, done: true }, { id: "d", name: "D", c: 0.1 }, { id: "e", name: "E", c: 0.4 }];
  assert.deepEqual(topThree(rows, { first: ["d"] }).map((x) => x.id), ["d", "b", "e"]);
  const b = briefOf({ yesterday: { done: 3, total: 3 }, momentum: { days: 12, of: 14, line: "12 of the last 14 days" }, top: topThree(rows), slips: [{ name: "Sam", habit: "Reading" }], runway: { left: 9 }, deadline: { name: "Finals" } });
  assert.equal(b.lines[0], "Yesterday: 3 of 3, a perfect day · 12 of the last 14 days."); assert.equal(b.lines[1], "9 days to Finals.");
  assert.match(b.lines.join(" "), /Today: B, E, A\./); assert.match(b.lines.join(" "), /Sam is on Reading/);
});
