// More ways to see the Dot Story (kit/game/story-more.js): letters to a future dot, orbit, stacked days, tree rings and
// the pocket zine.
import test from "node:test";
import assert from "node:assert/strict";
import { sealCapsule, capsuleState, capsuleDays, opensIn, orbitOf, orbitSvg, stackLift, stackLine, ringsSvg, zinePeriods, zineSvg, ZINE_LAYOUT } from "../kit/game/story-more.js";

const now = new Date("2026-12-07T12:00:00").getTime(), DAY = 864e5;
const key = (t) => new Date(t).toLocaleDateString("en-CA");

test("a letter stays sealed until its day, then waits to be read", () => {
  const c = sealCapsule("Did you keep going?", "2027-01-04", { now });
  assert.equal(capsuleState(c, now), "sealed"); assert.equal(capsuleState(c, new Date("2027-01-04T08:00:00").getTime()), "ready");
  assert.equal(capsuleState({ ...c, opened: "2027-01-04" }, new Date("2027-01-05T08:00:00").getTime()), "open");
  assert.throws(() => sealCapsule("x", "2026-12-07", { now }), /after today/); assert.throws(() => sealCapsule("", "2027-01-01", { now }));
  assert.equal(capsuleDays([c]).get("2027-01-04").length, 1); assert.equal(opensIn("2026-12-08", now), "tomorrow"); assert.equal(opensIn("2027-01-06", now), "in 30 days");
});

test("orbit: the steadiest at the centre, momentum from this week against last", () => {
  const v = (n, recent = 0) => new Map(Array.from({ length: 30 }, (_, i) => [key(now - i * DAY), i < 7 ? (i < recent ? 1 : 0) : i < n ? 1 : 0]));
  const rows = orbitOf([{ id: "s", name: "Study", hex: "#5b5bd6", values: new Map(Array.from({ length: 30 }, (_, i) => [key(now - i * DAY), 1])) }, { id: "r", name: "Read", hex: "#e5484d", values: v(10, 6) }, { id: "z", name: "New", hex: "#30a46c", values: new Map() }], { now });
  assert.equal(rows[0].id, "s"); assert.equal(rows[0].star, true); assert.equal(rows[0].ring, 0);
  const r = rows.find((x) => x.id === "r"); assert.equal(r.star, false); assert.ok(r.m > 0); assert.equal(rows.find((x) => x.id === "z").ring, 3);
  assert.match(orbitSvg(rows), /<svg class="dt-orbit"/);
});

test("stacked days: the lift of one habit on the other's days", () => {
  const days = Array.from({ length: 40 }, (_, i) => key(now - i * DAY));
  const a = new Set(days.filter((_, i) => i % 2 === 0)), b = new Set(days.filter((_, i) => i % 2 === 0 && i % 4 === 0).concat(days.filter((_, i) => i % 10 === 1)));
  const s = stackLift(days, (d) => a.has(d), (d) => b.has(d));
  assert.equal(s.a, 20); assert.equal(s.both, 10); assert.ok(s.lift > 1.2); assert.match(stackLine(s, "Study", "Sleep"), /they stack/);
  assert.match(stackLine(stackLift(days.slice(0, 5), () => true, () => true), "A", "B"), /few more weeks/);
});

test("tree rings: a ring a year", () => {
  const svg = ringsSvg([{ year: 2025, cells: [{ d: "2025-01-01", lvl: 2 }] }, { year: 2026, cells: [{ d: "2026-01-01", lvl: 4 }, { d: "2026-12-31", future: true }] }]);
  assert.equal((svg.match(/<text /g) || []).length, 2); assert.match(svg, />2025</); assert.equal((svg.match(/<circle cx/g) || []).length, 3);
});

test("the zine: eight pages imposed for one sheet, the top row upside down", () => {
  assert.deepEqual(ZINE_LAYOUT, [[5, 4, 3, 2], [6, 7, 8, 1]]);
  const months = Array.from({ length: 12 }, (_, m) => Array.from({ length: 28 }, (_, i) => ({ d: `2026-${String(m + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`, lvl: m === 3 ? 4 : m === 11 && i < 6 ? 1 : 0, future: m === 11 && i >= 7 })));
  const ps = zinePeriods({ months }, { now });
  assert.equal(ps[0].key, "best"); assert.equal(ps[0].title, "April 2026"); assert.equal(ps[1].key, "month");
  const svg = zineSvg(ps[0], { habits: [{ name: "Study", hex: "#5b5bd6", on: new Set(["2026-04-02"]) }], notes: [["2026-04-02", "A <good> day"]], trophies: ["First dot"], stats: [["days", 28]] });
  assert.equal((svg.match(/rotate\(180\)/g) || []).length, 4); assert.match(svg, /cut along here/); assert.match(svg, /A &lt;good&gt; day/);
});
