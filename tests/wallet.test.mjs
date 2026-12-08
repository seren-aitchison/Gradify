// Wallet v0 (kit/wallet/): evidence from what the learner already has, the Living Competency Profile, Proof of
// Growth, Proof snapshots that hold only the picked fields, Seasons and Fallows, the Compass, and the QR encoder.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { evidenceFrom, livingProfile, proofOfGrowth, proofSnapshot, weekReview, growthSpark } from "../kit/wallet/evidence.js";
import { seasonNow, newSeason, endSeason, endFallow, examSuggestion, seasonCalendar, bounds } from "../kit/wallet/seasons.js";
import { compass, direction, compassTime } from "../kit/wallet/compass.js";
import { qrMatrix, qrSvg } from "../kit/wallet/qr.js";
import { decideNudges } from "../kit/intel/nudges.js";

const now = new Date(2026, 11, 8, 10, 0).getTime();
const ago = (d, h = 10) => { const x = new Date(now - d * 864e5); x.setHours(h, 0, 0, 0); return x.toISOString(); };
const d = (n) => { const x = new Date(now + n * 864e5); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const docs = [{ id: "d1", title: "Cell biology", created_at: ago(40) }, { id: "d2", title: "Ecology", created_at: ago(3) }];
const cards = [...Array.from({ length: 10 }, (_, i) => ({ document_id: "d1", grounded: i < 9 ? "yes" : "no" })), ...Array.from({ length: 4 }, () => ({ document_id: "d2", grounded: "partly" }))];
const activity = [{ id: 7, kind: "session", at: ago(2), detail: { cards: 10, again: 1, topic: "Cells" } }, { id: 8, kind: "session", at: ago(1), detail: { cards: 5, again: 0, practice: true } }, { id: 9, kind: "review", at: ago(1), detail: {} }];
const reviews = [...Array.from({ length: 20 }, (_, i) => ({ reviewed_at: ago(88 + (i % 5)), rating: i % 2 ? "again" : "good" })), ...Array.from({ length: 30 }, (_, i) => ({ reviewed_at: ago(i % 5), rating: i % 10 ? "good" : "again" }))];

test("evidence: packs (self-made) and real review sessions (self-rated recall), newest first, one per source", () => {
  const ev = evidenceFrom({ docs, cards, activity, events: [{ event: "drill_completed", ref: "act:7", metrics: {} }, { event: "pack_completed", ref: "doc:zz", grade: "self", detail: { title: "From the phone" }, at: ago(0) }] });
  assert.deepEqual(ev.map((e) => [e.ref, e.grade]), [["doc:zz", "self"], ["act:7", "self"], ["doc:d2", "self"], ["doc:d1", "self"]]);
  assert.equal(ev.find((e) => e.ref === "doc:d1").metrics.checked, true, "9 of 10 matched");
  assert.equal(ev.find((e) => e.ref === "doc:d2").metrics.checked, false);
  assert.equal(ev.find((e) => e.ref === "act:7").metrics.accuracy, 0.9);
});

test("the Living Competency Profile and Proof of Growth, never a decline", () => {
  const ev = evidenceFrom({ docs, cards, activity });
  assert.equal(livingProfile({ ev, reviews, subject: "Biology", now }), "1 checked pack in Biology (2 in all). 74% accuracy across 50 answers since September.");
  assert.equal(livingProfile({ ev: [], reviews: [], now }), null);
  const g = proofOfGrowth(reviews, { now });
  assert.equal(g.line, "50% in September → 90% now");
  const worse = reviews.map((r) => ({ ...r, rating: Date.parse(r.reviewed_at) > now - 10 * 864e5 ? "again" : "good" }));
  assert.equal(proofOfGrowth(worse, { now }), null);
  assert.equal(growthSpark(reviews, { now }).length, 12);
});

test("a Proof snapshot holds only the fields picked, and no ids", () => {
  const ev = evidenceFrom({ docs, cards, activity });
  const snap = proofSnapshot({ ev, reviews, now }, ["packs"]);
  assert.deepEqual(Object.keys(snap).sort(), ["made", "packs"]);
  assert.deepEqual(snap.packs[0], { title: "Ecology", items: 4, checked: false, grade: "self" });
  assert.doesNotMatch(JSON.stringify(proofSnapshot({ ev, reviews, now }, ["profile", "growth", "packs", "sessions", "latest"])), /d1|d2|act:|doc:|user/);
});

test("Seasons, then a Fallow that pauses the daily loop, then normal", () => {
  const s = newSeason({ name: "Exam season", weeks: 8, start: d(-10) });
  assert.deepEqual(seasonNow([s], now).kind, "season");
  assert.equal(seasonNow([s], now).week, 2);
  const ended = endSeason(s, now);
  const f = seasonNow([ended], now + 864e5);
  assert.deepEqual([f.kind, f.daysLeft], ["fallow", 13]);
  assert.equal(seasonNow([endFallow(ended, now + 2 * 864e5)], now + 2 * 864e5).kind, "none", "I'm ready again");
  assert.equal(seasonNow([ended], now + 20 * 864e5).kind, "none", "two weeks, then back to normal");
  const next = newSeason({ name: "Job hunt", weeks: 13, start: d(3) });
  assert.equal(seasonNow([ended, next], now + 4 * 864e5).kind, "season", "a new Season ends the Fallow");
  assert.equal(bounds(s).end, d(46));
  // notifications rest too
  const prefs = { on: true, fallowUntil: "2026-12-20" };
  const sum = { dueCards: 9, top: { title: "Cells", mins: 10 }, todayBlocks: [] };
  assert.deepEqual(decideNudges(sum, { now: Date.UTC(2026, 11, 10, 8, 30), prefs }), []);
  assert.equal(decideNudges(sum, { now: Date.UTC(2026, 11, 21, 8, 30), prefs }).length, 1);
});

test("the exam Season offer and the Season Calendar", () => {
  assert.equal(examSuggestion({ examDate: d(42), now }).line, "Your exam is in 6 weeks. Want to make Learn your primary card?");
  assert.equal(examSuggestion({ examDate: d(42), primary: "learn", now }).line, "Your exam is in 6 weeks. Want to make the run-up an exam Season?");
  assert.equal(examSuggestion({ examDate: d(5), now }), null);
  assert.equal(examSuggestion({ examDate: d(42), seasons: [newSeason({ name: "x", weeks: 4, start: d(-1) })], now }), null);
  const cal = seasonCalendar([{ id: "a", name: "Exam prep", start: "2026-01-05", weeks: 10 }, { id: "b", name: "Job hunt", start: "2026-05-01", weeks: 13 }], 2026);
  assert.deepEqual(cal.map((b) => b.kind), ["season", "fallow", "season", "fallow"]);
  assert.ok(cal.every((b) => b.widthPct > 0 && b.startPct >= 0 && b.startPct < 100));
});

test("the Compass: one sentence, about the learner's own week, never comparative or judgemental", () => {
  const w = weekReview({ ev: evidenceFrom({ docs, cards, activity }), reviews, now });
  const lines = [compass(w, { now }), compass({ ...w, days: 0, answers: 0, packs: 0, morning: { n: 0 }, later: { n: 0 } }, { now }),
    compass({ ...w, days: 7, answers: 0, packs: 0, morning: { n: 0 }, later: { n: 0 }, month: { ...w.month, answers: 0 } }, { now }),
    compass({ ...w, morning: { n: 20, accuracy: 0.95 }, later: { n: 20, accuracy: 0.7 } }, { now })];
  assert.match(lines[3].line, /^This week your best sessions were before midday \(95% against 70%\)\. Want to protect that window next week\?$/);
  assert.equal(lines[1].line, "A quiet week. Nothing is waiting for you: pick up whenever you like.");
  for (const l of lines) { assert.ok(l?.line); assert.doesNotMatch(l.line, /others|everyone|average student|behind|should have|only \d|streak|failed|lazy/i); assert.ok(l.line.split(/[.?!]\s/).length <= 3); }
  assert.equal(direction(w, { weeksActive: 3 }), "You've been consistent for 3 weeks. Is this still the right goal, or has something shifted?");
  assert.ok(compassTime(new Date(2026, 11, 13, 18).getTime()) && !compassTime(new Date(2026, 11, 13, 9).getTime()) && compassTime(new Date(2026, 11, 14, 9).getTime()));
  const mem = compass({ ...w, answers: 30, accuracy: 0.9, month: { ...w.month, accuracy: 0.8 } }, { memory: [{ a: "I'm losing interest", at: now - 14 * 864e5 }], now });
  assert.match(mem.line, /^A couple of weeks ago you said: “I'm losing interest”\. Since then your accuracy is up 10 points\./);
});

test("the QR encoder: right size, finder patterns, deterministic, and refuses what it can't hold", () => {
  const m = qrMatrix("https://getgradify.com/proof.html#t=0123456789abcdef0123456789abcdef");
  assert.equal(m.length, 37, "version 5 for a Proof link");
  const finder = (x0, y0) => [0, 6].every((k) => m[y0][x0 + k] && m[y0 + k][x0]) && m[y0 + 3][x0 + 3] && !m[y0 + 1][x0 + 1];
  assert.ok(finder(0, 0) && finder(m.length - 7, 0) && finder(0, m.length - 7));
  assert.ok(m[m.length - 8][8], "the dark module");
  assert.deepEqual(qrMatrix("hi"), qrMatrix("hi"));
  assert.equal(qrMatrix("x".repeat(200)).length, 57, "version 10");
  assert.throws(() => qrMatrix("x".repeat(300)));
  assert.match(qrSvg("hi", { label: "Code" }), /^<svg[^>]+aria-label="Code"/);
});

test("the vent box stays private and the Proof page never shows who it belongs to", async () => {
  const page = await readFile(new URL("../proof.html", import.meta.url), "utf8");
  assert.match(page, /<meta name="robots" content="noindex">/);
  assert.match(page, /isn't a signed credential/);
  assert.doesNotMatch(page, /user_id|email/);
});
