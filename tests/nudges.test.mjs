import { test } from "node:test";
import assert from "node:assert/strict";
import { decideNudges, summaryFromRows, inQuiet, prefsOf, localClock, morningDoor, doorMinute } from "../kit/intel/nudges.js";
import { readFile } from "node:fs/promises";

const at = (h, m = 0) => Date.UTC(2026, 10, 13, h, m);   // London is UTC in November
const prefs = { on: true };
const s = { dueCards: 12, top: { title: "Fix the root: Preload", mins: 10 }, todayBlocks: [{ title: "Review", start_min: 18 * 60 }], fading: [{ name: "Systole", key: "d1|Systole" }], deadlinesTomorrow: [], studiedToday: false, days14: 4, awayDays: 1 };

test("nothing is sent unless notifications are on, or in quiet hours", () => {
  assert.deepEqual(decideNudges(s, { now: at(8, 30), prefs: { on: false } }), []);
  assert.deepEqual(decideNudges(s, { now: at(23), prefs }), []);
  assert.deepEqual(decideNudges(s, { now: at(6), prefs }), []);
  assert.ok(inQuiet(22 * 60, prefsOf({})) && !inQuiet(12 * 60, prefsOf({})));
});

test("the Morning Door leads with the one thing worth doing, and is the only message that morning", () => {
  const n = decideNudges(s, { now: at(8, 30), prefs });
  assert.equal(n.length, 1, "one a day");
  assert.equal(n[0].kind, "digest");
  assert.equal(n[0].title, "Your 10-minute Fix the root: Preload review is ready.");
  assert.equal(n[0].body, "12 cards due · 1 planned session");
  assert.match(n[0].url, /#\/today\?n=door&state=ready/);
});

test("the Morning Door's four states, never loss-framed", () => {
  assert.equal(morningDoor({ ...s, awayDays: 5 }).title, "Welcome back. Your progress is still here.");
  assert.equal(morningDoor({ ...s, awayDays: 5 }).body, "Want a 5-minute warm-up?");
  const near = morningDoor({ ...s, examIn: 9 });
  assert.deepEqual([near.state, near.title, near.body], ["near", "Exam in 9 days.", "Here's today's 10-minute focus: Fix the root: Preload."]);
  assert.equal(morningDoor(s).state, "ready");
  const calm = morningDoor({ dueCards: 0 });
  assert.deepEqual([calm.state, calm.title, calm.body], ["stable", "Nothing urgent today.", "Want to explore something new, or take the day off?"]);
  for (const d of [morningDoor({ ...s, awayDays: 9 }), near, morningDoor(s), calm]) assert.doesNotMatch(`${d.title} ${d.body}`, /streak|lose|miss|behind|friends|others/i);
});

test("the Morning Door comes just before the learner usually starts, unless they chose a time", () => {
  assert.equal(doorMinute(prefsOf({ doorMinute: 7 * 60 }), 9 * 60), 7 * 60, "their choice wins");
  assert.equal(doorMinute(prefsOf({}), 16 * 60 + 33), 16 * 60 + 25, "five minutes before, on the five");
  assert.equal(doorMinute(prefsOf({}), 5 * 60), 6 * 60, "never before 6am");
  assert.equal(doorMinute(prefsOf({ digestHour: 9 }), null), 9 * 60, "until Gradify has seen a few days");
  assert.equal(prefsOf({ cap: 3 }).cap, 1, "one a day, whatever was saved before");
});

test("a rest day or a quiet day sends nothing", () => {
  assert.deepEqual(decideNudges(s, { now: at(8, 30), prefs: { on: true, restDay: "2026-11-13" } }), []);
  assert.deepEqual(decideNudges(s, { now: at(8, 30), prefs: { on: true, quietDay: "2026-11-13" } }), []);
  assert.equal(decideNudges(s, { now: at(8, 30), prefs: { on: true, quietDay: "2026-11-12" } }).length, 1, "back to normal the next day");
});

test("a daily cap, and never the same kind twice in a day", () => {
  const evening = decideNudges(s, { now: at(19, 30), prefs });
  assert.deepEqual(evening.map((n) => n.kind), ["fading"], "never a keep-your-streak nudge");
  const after = decideNudges(s, { now: at(20), prefs, sent: { day: "2026-11-13", kinds: ["fading"] } });
  assert.deepEqual(after.map((n) => n.kind), []);
  assert.deepEqual(decideNudges(s, { now: at(20), prefs, sent: { day: "2026-11-13", kinds: ["fading"] } }), []);
  assert.equal(decideNudges(s, { now: at(20), prefs: { on: true, kinds: { fading: false } } }).length, 0, "kinds can be turned off");
});

test("a session starting in the next ten minutes, and tomorrow's deadline", () => {
  const n = decideNudges({ ...s, nextSession: { title: "Focus block", start_min: 10 * 60 + 5 }, deadlinesTomorrow: [{ title: "Lab report" }] }, { now: at(10), prefs });
  assert.deepEqual(n.map((x) => x.kind), ["session"], "the most timely one, and only one");
  assert.equal(n[0].title, "Focus block at 10:05");
});

test("the server's summary comes straight from database rows, in the learner's time zone", () => {
  const now = at(8, 30);
  const sum = summaryFromRows({
    cards: [{ document_id: "d", topic: "T", reps: 3, last_rating: "good", due_at: new Date(now + 36e5).toISOString() }, { document_id: "d", topic: "U", reps: 0, due_at: new Date(now - 36e5).toISOString() }],
    blocks: [{ day: "2026-11-13", start_min: 600, end_min: 620, title: "Review", cal: "study" }, { day: "2026-11-14", start_min: 0, end_min: 30, title: "Essay", cal: "deadline" }],
    activity: [{ at: new Date(now - 864e5).toISOString() }, { at: new Date(now - 2 * 864e5).toISOString() }],
    now, tz: "Europe/London" });
  assert.equal(sum.dueCards, 1);
  assert.equal(sum.fading[0].name, "T");
  assert.equal(sum.nextSession.title, "Review");
  assert.equal(sum.deadlinesTomorrow[0].title, "Essay");
  assert.deepEqual([sum.days14, sum.awayDays, sum.studiedToday], [2, 1, false]);
  assert.equal(sum.streak, undefined, "no streak in anything sent");
  assert.equal(localClock(at(23, 30), "Asia/Tokyo").day, "2026-11-14");
});

test("the server copy matches the browser's rules", async () => {
  const a = await readFile(new URL("../kit/intel/nudges.js", import.meta.url), "utf8");
  const b = await readFile(new URL("../supabase/functions/_shared/nudges.js", import.meta.url), "utf8");
  assert.equal(a, b, "run npm run sync");
});

test("an Alter Ego day softens the Morning Door to the learner's own line, and only on that day", () => {
  const alter = { day: "2026-11-13", line: "Tired Tina, the drill is 5 minutes today. That's it." };
  const n = decideNudges(s, { now: at(8, 30), prefs: { on: true, alter } });
  assert.equal(n.length, 1);
  assert.equal(n[0].title, alter.line);
  assert.equal(n[0].body, "You don't have to be your best self today. Just be here.");
  assert.match(n[0].url, /state=alter/);
  const next = decideNudges(s, { now: at(8, 30) + 864e5, prefs: { on: true, alter } });
  assert.notEqual(next[0]?.title, alter.line, "tomorrow is a normal day");
});
