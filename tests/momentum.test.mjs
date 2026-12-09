// P18: streaks retired as a user-facing mechanic. Momentum (a trend, not a chain) and mastery progress replace them.
// Stored fields (streak, best, restBank, kinds.streak, streak-30 ids) stay so saved data keeps working; the tests here
// hold that nothing shows or nudges on them (strategy minutes §17, §19, §35).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { momentumOf, habits, dayKey } from "../kit/game/engine.js";
import { decideNudges, KINDS, DEFAULT_PREFS, summaryFromRows } from "../kit/intel/nudges.js";
import { liveItems, visible, KIND } from "../kit/intel/inbox.js";
import { briefOf } from "../kit/game/rhythm.js";
import { dayPulse } from "../kit/game/lifeos.js";
import { checkInMomentum, checkIn, TRACKERS } from "../kit/game/dots.js";
import { coach, habitStats } from "../kit/game/habits.js";
import { ACHIEVEMENTS } from "../kit/game/achievements.js";
import { drawWidget, WIDGETS } from "../kit/app/widgets.js";

const NOW = new Date(2026, 10, 13, 12).getTime(), DAY = 864e5;
const keys = (ds) => new Set(ds.map((d) => dayKey(NOW - d * DAY)));
const noStreak = (x, what) => assert.doesNotMatch(typeof x === "string" ? x : JSON.stringify(x), /streak|don'?t break|you'?ll lose|keep it going/i, what);

test("Momentum is a trend: a miss adjusts the line, it never resets it to zero", () => {
  const m = momentumOf((k) => keys([0, 1, 2, 4, 5, 6, 8, 9, 10, 11, 13]).has(k), { now: NOW });
  assert.deepEqual([m.days, m.of], [11, 14]);
  assert.equal(m.line, "11 of the last 14 days");
  // the same learner after a missed yesterday keeps most of it
  const miss = momentumOf((k) => keys([0, 2, 3, 4, 5, 6, 8, 9, 10, 11, 13]).has(k), { now: NOW });
  assert.equal(miss.days, 11);
  // a long break lowers the count; it is never a "0 day streak" message
  assert.equal(momentumOf((k) => keys([20, 21]).has(k), { now: NOW }).line, "");
  // up from the fortnight before is said plainly
  const up = momentumOf((k) => keys([0, 1, 2, 3, 4, 5, 16, 20]).has(k), { now: NOW });
  assert.equal(up.line, "6 of the last 14 days, up from 2");
  assert.equal(up.trend, "up");
});

test("the engine reports Momentum next to the stored run", () => {
  const ev = [9, 8, 7, 6, 5, 4, 3, 1, 0].map((d) => ({ t: NOW - d * DAY, xp: 10, k: "lesson" }));
  const h = habits(ev, { now: NOW });
  assert.equal(h.momentum.n, 9);
  assert.equal(h.momentum.of, 14);
  assert.equal(h.streak, 9, "the stored run still works, so old badges keep their meaning");
});

test("there is no streak nudge: not a kind, not a default, and a saved preference is ignored", () => {
  assert.equal("streak" in KINDS, false);
  assert.equal("streak" in DEFAULT_PREFS.kinds, false);
  const s = { dueCards: 12, todayBlocks: [], fading: [], deadlinesTomorrow: [], studiedToday: false, streak: 40 };
  const at = (h) => Date.UTC(2026, 10, 13, h);
  for (const h of [9, 12, 19, 20]) {
    const out = decideNudges(s, { now: at(h), prefs: { on: true, cap: 5, kinds: { streak: true } } });
    assert.equal(out.some((n) => n.kind === "streak" || n.tag === "streak"), false, `no streak nudge at ${h}:00`);
    noStreak(out, "nudge copy");
  }
  const sum = summaryFromRows({ activity: [{ at: new Date(NOW - DAY).toISOString() }], now: NOW, tz: "Europe/London" });
  assert.equal("streak" in sum, false, "the server summary no longer carries a streak");
});

test("there is no streak inbox item, and an old saved one is never shown", () => {
  const S = { today: "2026-11-13", nowMin: 20 * 60, deadlines: [], missed: [], dueCards: 5, fading: [], streak: 30, studiedToday: false };
  const items = liveItems(S, NOW);
  assert.equal(items.some((x) => x.kind === "streak"), false);
  noStreak(items, "inbox copy");
  assert.equal("streak" in KIND, false);
  const old = { items: { "streak:2026-11-01": { key: "streak:2026-11-01", kind: "streak", title: "Keep your 4-day streak", event: true, at: NOW } } };
  assert.equal(visible(old, [], null, NOW).length, 0);
});

test("the Momentum widget, in place of Streak (its id is kept so saved boards still load)", () => {
  const w = WIDGETS.find((x) => x.id === "s-streak");
  assert.ok(w, "saved boards that include it still resolve");
  assert.equal(w.name, "Momentum");
  assert.match(w.what, /last 14 days/);
  const d = { w, m: { today: dayKey(NOW) }, s: { byDay: { [dayKey(NOW)]: 3 } }, mo: { ...momentumOf((k) => keys([0, 1, 2]).has(k), { now: NOW }), spark: [] } };
  const html = drawWidget(w, d);
  assert.match(html, /Momentum/);
  assert.match(html, /3<small> of 14 days/);
  noStreak(html.replace(/<[^>]*>/g, " "), "widget text");   // the data-w id keeps its old name
});

test("daily brief, day pulse and habit coaching show Momentum and never warn about a run ending", () => {
  const mo = momentumOf((k) => keys([0, 1, 2, 3, 5, 6, 7]).has(k), { now: NOW });
  const b = briefOf({ yesterday: { done: 3, total: 3 }, momentum: mo });
  assert.equal(b.lines[0], "Yesterday: 3 of 3, a perfect day · 7 of the last 14 days.");
  noStreak(b, "brief");
  for (const hour of [9, 14, 20]) noStreak(dayPulse({ hour, done: 1, total: 3, left: ["Study"], streak: 12, todayIn: false }), `pulse ${hour}`);
  const h = (id, stats) => ({ id, name: id, stats, pattern: null, need: "one lesson", act: { label: "Do it", href: "#" } });
  assert.equal(coach([h("learn", { perWeek: 7, todayMet: false, streak: 6, checkins: 20 })], { now: NOW }), null, "no 'streak ends tonight' warning");
  const back = coach([h("learn", { perWeek: 7, todayMet: true, streak: 1, checkins: 20 })], { now: NOW });
  noStreak(back, "comeback line");
  const st = habitStats(new Map([[dayKey(NOW), 1], [dayKey(NOW - DAY), 1], [dayKey(NOW - 3 * DAY), 1]]), { now: NOW });
  assert.equal(st.momentum, 3);
});

test("the dots check-in Momentum counts days set aside as on, never as a miss", () => {
  const t = TRACKERS.workout, v = new Map([[dayKey(NOW), 1], [dayKey(NOW - 2 * DAY), 1]]);
  const list = [{ tracker: t, values: v }];
  assert.equal(checkInMomentum(list, { now: NOW }).days, 2);
  assert.equal(checkInMomentum(list, { now: NOW, frozen: [dayKey(NOW - DAY)] }).days, 3);
  assert.equal(checkIn(list, dayKey(NOW)).done, 1);
});

test("achievement names and descriptions don't talk about streaks (their ids stay for earned badges)", () => {
  assert.ok(ACHIEVEMENTS.some((a) => a.id === "streak-30"), "ids are stored, so they stay");
  for (const a of ACHIEVEMENTS) noStreak(`${a.name} ${a.d}`, a.id);
});

// ---- the source: no user-facing "streak" in the screens, widgets, notifications and share cards ----
const FILES = [
  "kit/app/main.js", "kit/app/widgets.js", "kit/app/notify-views.js", "kit/app/inbox-feed.js",
  "kit/game/dots-view.js", "kit/game/share-card.js", "kit/game/journey.js", "kit/game/habits-view.js", "kit/game/habits.js",
  "kit/game/rhythm.js", "kit/game/lifeos.js", "kit/game/kind.js", "kit/game/achievements.js", "kit/game/app-icons.js",
  "kit/intel/nudges.js", "kit/intel/inbox.js", "kit/ui/inbox.js", "kit/ui/global-nav.js", "kit/lifeos/mine.js", "kit/lifeos/lifeos.js",
  "kit/notes/kb/view-study.js", "kit/course/course.js", "kit/core/access-panel.js", "kit/core/install.js", "kit/core/site-content.js",
  "kit/core/site-pages.js", "supabase/functions/_shared/nudges.js",
];
// what is left once identifiers are ignored: code names (.streak, streak:, streak(, "streak" keys, dt-streak classes,
// streak-30 ids), comments, and the stored badge ids. Anything else is a string a learner could read.
function userFacing(src) {
  const out = [];
  src.split("\n").forEach((raw, i) => {
    if (/^\s*(\*|\/\*)/.test(raw)) return;
    const line = raw.replace(/(^|\s)\/\/.*$/, "").replace(/\/\*.*?\*\//g, "");
    for (const m of line.matchAll(/streaks?/gi)) {
      const before = line.slice(Math.max(0, m.index - 1), m.index), after = line.slice(m.index + m[0].length, m.index + m[0].length + 4);
      if (/[.\-_$A-Za-z]/.test(before) && !/\s/.test(before)) continue;      // .streak, dt-streak, checkInStreak
      if (/^[\s]*[:=,)(;\]}?!+]/.test(after) || /^\s+[<>]=?\s/.test(after) || /^["'`]/.test(after) || /^[0-9]/.test(after) || /^-\d/.test(after)) continue;   // streak: / streak, / "streak" / streak7 / streak-30
      if (/^\s*$/.test(after)) continue;
      out.push(`${i + 1}: ${raw.trim().slice(0, 140)}`);
    }
  });
  return out;
}
test("no user-facing string in the UI source says streak", async () => {
  const bad = [];
  for (const f of FILES) {
    const src = await readFile(new URL(`../${f}`, import.meta.url), "utf8");
    for (const l of userFacing(src)) bad.push(`${f}:${l}`);
  }
  assert.deepEqual(bad, []);
});

test("the server's nudge copy has no streak and matches the browser's", async () => {
  const a = await readFile(new URL("../kit/intel/nudges.js", import.meta.url), "utf8");
  const b = await readFile(new URL("../supabase/functions/_shared/nudges.js", import.meta.url), "utf8");
  assert.equal(a, b, "run npm run sync");
  assert.doesNotMatch(b.replace(/\/\/.*$/gm, ""), /streak/i);
});
