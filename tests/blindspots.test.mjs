import test from "node:test";
import assert from "node:assert/strict";
import { REASONS, trapFor, missCard, missCards, reasonPattern, blindWords, blindSpots } from "../kit/learning/blindspots.js";
import { mergeProgress } from "../kit/course/progress.js";

const pits = [
  "Students often forget to square the **velocity** when working out kinetic energy.",
  "Don't confuse mass with weight: weight is a force measured in newtons.",
];

test("trapFor picks the lesson's common mistake that shares the most words", () => {
  assert.match(trapFor("What is the kinetic energy of a 2 kg ball moving with velocity 3 m/s?", pits), /square the velocity/);
  assert.match(trapFor("Which unit is weight measured in?", pits), /newtons/);
  assert.equal(trapFor("Name a noble gas", pits), null);
  assert.equal(trapFor("", pits), null);
});

test("missCard: question on the front, answer alone on the back, trap beside it", () => {
  const c = missCard({ q: "What is the kinetic energy of a 2 kg ball at velocity 3 m/s?", answer: "9 J", pits });
  assert.equal(c.b, "9 J");
  assert.match(c.t, /square the velocity/);
  assert.ok(!c.f.includes("**"));
  // no trap line in the lesson: the question's own explanation, never something invented
  const d = missCard({ q: "Name a noble gas", answer: "Neon", why: "Group 0 elements are the noble gases.", pits });
  assert.equal(d.t, "Group 0 elements are the noble gases.");
  assert.equal(missCard({ q: "Name a noble gas", answer: "Neon", pits }).t, null);
  // long prompts are clipped on a word
  const long = missCard({ q: "word ".repeat(80), answer: "x" });
  assert.ok(long.f.length <= 180 && long.f.endsWith("…"));
});

test("missCards: only saved cards, as review cards", () => {
  const cards = missCards({ a: { l: "p1", card: { f: "Q", b: "A", t: "T" } }, b: { l: "p2", card: null }, c: { l: "p3" } });
  assert.deepEqual(cards, [{ id: "miss:a", lesson: "p1", front: "Q", back: "A", trap: "T", mine: true }]);
});

test("reasonPattern names a reason only once it repeats and leads", () => {
  assert.equal(REASONS.length, 4);
  assert.equal(reasonPattern({}), null);
  assert.equal(reasonPattern({ a: { why: "misread" } }), null);
  assert.equal(reasonPattern({ a: { why: "misread" }, b: { why: "slip" } }), null);
  assert.equal(reasonPattern({ a: { why: "misread" }, b: { why: "misread" }, c: { why: "slip" }, d: { why: "slip" } }), null);
  const p = reasonPattern({ a: { why: "misread" }, b: { why: "misread" }, c: { why: "slip" }, d: { why: "bogus" } });
  assert.equal(p.id, "misread");
  assert.match(p.line, /^Misread prompt keeps coming up \(2 of 3\)\./);
  assert.ok(p.line.length < 120 && !/fail|missed/i.test(p.line));
});

test("blindSpots tints the ideas the missed words point at, never groups, capped", () => {
  const map = { root: { id: "r", kind: "root", topic: "Energy", children: [
    { id: "g", kind: "group", topic: "Kinetic energy and velocity", children: [
      { id: "a", kind: "equation", topic: "Kinetic energy = ½ m v²", detail: "velocity squared", children: [] },
      { id: "b", kind: "term", topic: "Weight", detail: "a force, in newtons", children: [] },
      { id: "c", kind: "point", topic: "Power is the rate of transfer", children: [] },
    ] },
  ] } };
  const words = blindWords({ misses: [{ q: "Kinetic energy of a ball with velocity 3 m/s", answer: "9 J" }] });
  const ids = blindSpots(map, words);
  assert.deepEqual(ids, ["a"]);
  assert.deepEqual(blindSpots(map, new Set()), []);
  assert.deepEqual(blindSpots(null, words), []);
  // overdue cards count too
  assert.ok(blindSpots(map, blindWords({ cards: [["Weight", "A force measured in newtons"]] })).includes("b"));
  assert.ok(blindSpots(map, words, { max: 0 }).length === 0);
});

test("miss records merge across devices: the more recently changed copy wins", () => {
  const m = mergeProgress({ miss: { k1: { l: "p", at: 1, t: 5, why: "slip" }, k2: { l: "p", at: 2 } } }, { miss: { k1: { l: "p", at: 1, t: 9, why: "trap", card: { f: "Q", b: "A" } }, k3: { l: "q", at: 3 } } });
  assert.equal(m.miss.k1.why, "trap");
  assert.ok(m.miss.k1.card);
  assert.deepEqual(Object.keys(m.miss).sort(), ["k1", "k2", "k3"]);
});

test("drillKeys: unfixed misses, by tag, newest first, five at most", async () => {
  const { drillKeys, reasonLabel } = await import("../kit/learning/blindspots.js");
  const miss = { a: { at: 1, why: "slip" }, b: { at: 5, why: "slip" }, c: { at: 3, why: "trap" }, d: { at: 9, why: "slip", fixed: 10 }, e: { at: 7 } };
  assert.deepEqual(drillKeys(miss, "slip"), ["b", "a"]);
  assert.deepEqual(drillKeys(miss), ["e", "b", "c", "a"]);
  assert.deepEqual(drillKeys(miss, null, { limit: 2 }), ["e", "b"]);
  const many = Object.fromEntries([...Array(9)].map((_, i) => [`k${i}`, { at: i, why: "trap" }]));
  assert.equal(drillKeys(many, "trap").length, 5);
  assert.deepEqual(drillKeys({}, "slip"), []);
  assert.equal(reasonLabel("trap"), "Trap option");
  assert.equal(reasonLabel("nope"), null);
});
