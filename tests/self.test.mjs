import { test } from "node:test";
import assert from "node:assert/strict";
import { momentum, pastSelf, pastSelfLine, rhythmShift, personalBests, newBest, weekRecords } from "../kit/game/self.js";

const DAY = 864e5;
const NOW = new Date("2027-01-20T18:00:00").getTime();
const k = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const ago = (n) => k(NOW - n * DAY);

test("momentum: a trend out of 14, and a miss nudges it instead of resetting it", () => {
  const all = Array.from({ length: 14 }, (_, i) => ago(i));
  const m = momentum(all, { now: NOW });
  assert.equal(m.n, 14); assert.equal(m.of, 14);
  const missed = all.filter((d) => d !== ago(3));
  const m2 = momentum(missed, { now: NOW });
  assert.equal(m2.n, 13, "one miss takes one day off the count, never back to zero");
  assert.doesNotMatch(m2.line, /streak|keep it|don't break/i);
});

test("momentum: today only counts once it's happened, so an empty morning is never a miss", () => {
  const days = Array.from({ length: 14 }, (_, i) => ago(i + 1));
  const m = momentum(days, { now: NOW });
  assert.equal(m.n, 14); assert.equal(m.today, false);
});

test("momentum: best run yet only when it's true; welcome back after a gap; first day for a new learner", () => {
  const old = Array.from({ length: 5 }, (_, i) => ago(60 + i));
  const now = Array.from({ length: 9 }, (_, i) => ago(i));
  assert.match(momentum([...old, ...now], { now: NOW }).line, /best run yet/);
  assert.match(momentum(old, { now: NOW }).line, /Welcome back/);
  assert.match(momentum([], { now: NOW }).line, /first day/);
});

test("momentum: compared with your own 3-month average", () => {
  const hist = []; for (let i = 14; i < 104; i += 3) hist.push(ago(i));   // about 4–5 days per 14
  const recent = Array.from({ length: 8 }, (_, i) => ago(i * 1));
  const m = momentum([...hist, ...recent, ago(20), ago(21), ago(22), ago(23), ago(24), ago(25), ago(26), ago(27), ago(28)], { now: NOW });
  assert.ok(m.avg > 0);
  assert.ok(["up", "steady", "down"].includes(m.direction));
});

test("past self: the biggest honest gain, and never a decline", () => {
  const pts = [];
  for (let i = 0; i < 5; i++) pts.push({ t: NOW - (90 + i) * DAY, v: 0.61 });
  for (let i = 0; i < 5; i++) pts.push({ t: NOW - i * DAY, v: 0.89 });
  const c = pastSelf(pts, { now: NOW });
  assert.equal(c.horizon, 90);
  assert.match(pastSelfLine(c, { what: "biology accuracy" }), /your biology accuracy was 61%\. Today it's 89%\./);
  const worse = pts.map((p) => ({ ...p, v: p.t > NOW - 10 * DAY ? 0.5 : 0.9 }));
  assert.equal(pastSelf(worse, { now: NOW }), null);
  assert.equal(pastSelf([{ t: NOW, v: 1 }], { now: NOW }), null, "not enough evidence");
});

test("rhythm shift: only when it went up", () => {
  const prev = [30, 37, 44, 51].map(ago);                       // 1 a week
  const cur = []; for (let i = 1; i <= 28; i++) if (i % 7 < 5) cur.push(ago(i));   // 5 a week
  const r = rhythmShift([...prev, ...cur], { now: NOW });
  assert.ok(r && r.now > r.then);
  assert.match(r.line, /days a week/);
  assert.equal(rhythmShift(cur.slice(0, 4), { now: NOW }), null);
});

test("personal bests: against yourself, with the previous best, and lower-is-better kinds", () => {
  const recs = [
    { kind: "quiz", label: "Cell Transport", value: 0.89, t: 1 },
    { kind: "quiz", label: "Cell Transport", value: 0.94, t: 2 },
    { kind: "pack", value: 14, t: 1 }, { kind: "pack", value: 11, t: 2 },
  ];
  const pb = personalBests(recs);
  assert.equal(pb.find((r) => r.kind === "quiz").value, 0.94);
  assert.equal(pb.find((r) => r.kind === "quiz").prev, 0.89);
  assert.equal(pb.find((r) => r.kind === "pack").value, 11);
  assert.equal(newBest(recs, recs[1]).line, "New personal best: 94% on Cell Transport. Your previous best was 89%.");
  assert.equal(newBest(recs, recs[0]), null, "the first one is a start, not a best");
  assert.equal(newBest(recs, { kind: "quiz", label: "Cell Transport", value: 0.9, t: 3 }), null);
  assert.equal(weekRecords([ago(0), ago(1)]).reduce((a, r) => a + r.value, 0), 2);
});
