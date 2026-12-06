import { test } from "node:test";
import assert from "node:assert/strict";
import { TRACKERS, THEMES, PALETTE, SURFACES, mix, rampFor, themeFor, hueOf, customTracker, headline, caption, milestone, weeksGrid, summaryLine, monthStats, topCourse, dayValues, levelOf, colourOf, legend, yearGrid, yearStats, yearsWith, setLog, weekReceipt, gradeNeeded, topicTiles } from "../kit/game/dots.js";
import { dayKey } from "../kit/game/engine.js";

const NOW = new Date(2026, 11, 5, 15).getTime();   // Saturday 5 Dec 2026, 3pm local
const at = (m, d, h = 12) => new Date(2026, m, d, h).getTime();

test("auto trackers fill themselves in from events; game rewards don't count as learning", () => {
  const ev = [{ t: at(0, 3), k: "lesson", xp: 10 }, { t: at(0, 3), k: "review", xp: 2 }, { t: at(0, 3, 18), k: "life", id: "session", xp: 30 }, { t: at(0, 4), k: "game", xp: 100 }, { t: at(0, 4), k: "check", xp: 5 }];
  assert.equal(dayValues(TRACKERS.learning, ev).get("2026-01-03"), 42);
  assert.equal(dayValues(TRACKERS.learning, ev).get("2026-01-04"), 5, "the 100 XP game reward is left out");
  assert.equal(dayValues(TRACKERS.flashcards, ev).get("2026-01-03"), 2, "a course review and an app session");
  assert.equal(dayValues(TRACKERS.lessons, ev).get("2026-01-03"), 1);
  assert.equal(dayValues(TRACKERS.questions, ev).get("2026-01-04"), 1);
});

test("logged trackers read the learner's logs, and setLog toggles", () => {
  let logs = setLog({}, "hours", "2026-03-01", 6);
  assert.equal(dayValues(TRACKERS.hours, [], logs).get("2026-03-01"), 6);
  logs = setLog(logs, "hours", "2026-03-01", 6);
  assert.equal(dayValues(TRACKERS.hours, [], logs).size, 0, "tapping the same value again clears it");
  logs = setLog(setLog(logs, "hours", "2026-03-01", 2), "hours", "2026-03-01", 0);
  assert.equal(logs.hours["2026-03-01"], undefined);
});

test("levels and colours: each tracker's own colour, five tones worked out from it", () => {
  const h = TRACKERS.hours, th = themeFor("paper", "rose");
  assert.deepEqual([0, 1, 2, 4, 5, 7, 8].map((v) => levelOf(h, v)), [0, 1, 2, 2, 3, 3, 4]);
  assert.equal(th.ramp.length, 5); assert.equal(th.ramp[3], PALETTE.rose.hex);
  assert.equal(colourOf(h, 4, th), th.ramp[4], "the top level is the strongest tone");
  assert.equal(colourOf(h, 1, th), th.ramp[1], "four levels use the top four tones");
  assert.equal(colourOf(TRACKERS.mood, 1, th), th.ramp[0], "five levels use all five");
  assert.equal(colourOf(TRACKERS.cry, 1, th), th.accent, "a yes/no tracker takes the accent");
  assert.equal(colourOf(h, 0, th), null);
  assert.equal(legend(h, th)[0].label, "8+ hours", "legend shows the top level first");
  assert.equal(mix("#000000", "#ffffff", .5), "#808080");
  assert.equal(rampFor("#5b55f0", true)[0], mix("#111117", "#5b55f0", .3), "on a dark surface the faint tones sink into the card");
  assert.ok(themeFor("obsidian", "teal").dark); assert.notEqual(themeFor("tinted", "teal").bg, SURFACES.tinted.bg, "Tinted washes the page in the colour");
  for (const t of Object.values(TRACKERS)) for (const k of Object.keys(SURFACES)) for (let l = 1; l <= t.levels.length; l++) assert.match(colourOf(t, l, themeFor(k, hueOf(t))), /^#[0-9a-f]{6}$/, `${t.id} level ${l}`);
  assert.ok(THEMES.paper && THEMES.obsidian);
});

test("colours: the learner's choice, else the tracker's own, else its default", () => {
  assert.equal(hueOf(TRACKERS.sleep), "teal");
  assert.equal(hueOf(TRACKERS.sleep, { sleep: "coral" }), "coral");
  assert.equal(hueOf(TRACKERS.sleep, { sleep: "neon" }), "teal", "an unknown colour is ignored");
  assert.equal(hueOf(customTracker({ id: "c:1", name: "Guitar", hue: "amber" })), "amber");
});

test("custom trackers: yes/no or a 1–4 scale; private trackers are marked", () => {
  const y = customTracker({ id: "c:1", name: "Guitar" }), sc = customTracker({ id: "c:2", name: "Reading", mode: "scale" });
  assert.equal(y.levels.length, 1); assert.equal(sc.levels.length, 4); assert.equal(levelOf(sc, 3), 3);
  assert.equal(customTracker({ id: "c:3", name: "x".repeat(60) }).name.length, 32);
  assert.ok(TRACKERS.period.sensitive && TRACKERS.mood.sensitive && TRACKERS.cry.sensitive);
  assert.ok(!TRACKERS.hours.sensitive);
});

test("the year grid has every real date and nothing else, and counts dots up to today", () => {
  const vals = new Map([["2026-02-28", 3], ["2026-12-05", 1], ["2026-12-06", 5]]);
  const g = yearGrid(vals, TRACKERS.hours, { year: 2026, now: NOW });
  assert.equal(g.length, 12); assert.equal(g[1].length, 28); assert.equal(g[11].length, 31);
  assert.equal(g.flat().length, 365);
  assert.ok(g[11][4].today); assert.ok(g[11][5].future);
  const s = yearStats(g);
  assert.equal(s.dots, 2, "a future value isn't a dot yet");
  assert.equal(s.days, 339);
  assert.equal(s.current, 1);
  assert.equal(yearGrid(new Map(), TRACKERS.hours, { year: 2028, now: NOW })[1].length, 29, "leap year");
});

test("streaks in the year: best run, and the current run counts while today isn't logged yet", () => {
  const vals = new Map(["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-06-01", "2026-06-02"].map((d) => [d, 1]));
  const s = yearStats(yearGrid(vals, TRACKERS.cry, { year: 2026, now: NOW }));
  assert.equal(s.best, 4); assert.equal(s.current, 4);
});

test("years with data, newest first, always including this one", () => {
  assert.deepEqual(yearsWith([new Map([["2025-04-01", 1]]), new Map([["2024-01-01", 1]])], NOW), [2026, 2025, 2024]);
});

test("the weekly receipt adds up this week only", () => {
  const ev = [{ t: at(11, 1), k: "lesson", xp: 10, course: "biology" }, { t: at(11, 2), k: "review", xp: 2, course: "biology" }, { t: at(11, 2), k: "check", xp: 5, course: "maths" },
    { t: at(10, 29), k: "lesson", xp: 10, course: "maths" }, { t: at(11, 3), k: "game", xp: 50 }];
  const logs = { hours: { "2026-11-30": 2, "2026-12-01": 3.5, "2026-11-20": 8 }, mood: { "2026-12-01": 4, "2026-12-02": 2 }, cry: { "2026-12-02": 1 } };
  const r = weekReceipt(ev, logs, { now: NOW, courseNames: { biology: "GCSE Biology" } });
  assert.equal(dayKey(r.start), "2026-11-30"); assert.equal(dayKey(r.end), "2026-12-07");
  assert.equal(r.xp, 17); assert.equal(r.days, 3, "two days of learning, and Monday with logged hours"); assert.equal(r.top, "GCSE Biology"); assert.equal(r.hours, 5.5);
  const L = Object.fromEntries(r.lines);
  assert.equal(L["Lessons"], 1); assert.equal(L["Flashcard reviews"], 1); assert.equal(L["Questions answered"], 1);
  assert.equal(L["Average day"], "3.0 / 5"); assert.equal(L["Cries"], 1); assert.equal(L["Study hours (logged)"], "5.5h");
  assert.equal(weekReceipt(ev, logs, { now: NOW, weekOffset: -1 }).xp, 10, "last week");
});

test("grade needed on the final", () => {
  assert.deepEqual(gradeNeeded({ current: 62, weight: 40, target: 70 }), { needed: 82, possible: true, already: false, best: 77.2 });
  assert.equal(gradeNeeded({ current: 90, weight: 20, target: 70 }).already, true);
  assert.equal(gradeNeeded({ current: 40, weight: 25, target: 70 }).possible, false);
  assert.equal(gradeNeeded({ current: 0, weight: 100, target: 55 }).needed, 55);
  assert.equal(gradeNeeded({ current: "", weight: 0, target: 70 }), null);
  assert.equal(gradeNeeded({ current: 120, weight: 30, target: 70 }), null);
});

test("topic tiles: done, started, not yet", () => {
  const c = [{ slug: "bio", name: "Biology", units: [{ title: "Cells", lessons: [{ id: "a" }, { id: "b" }, { id: "c" }] }], S: { done: { a: true }, time: { b: { s: 30 } } } }, { slug: "x", units: [] }];
  const [t] = topicTiles(c);
  assert.deepEqual(t.tiles.map((x) => x.s), [2, 1, 0]);
  assert.equal(t.done, 1); assert.equal(t.started, 1); assert.equal(topicTiles(c).length, 1, "a course with no lessons is left out");
});

test("month counts, the year's top subject, and the rows under the main tracker", () => {
  const vals = new Map([["2026-01-02", 1], ["2026-01-09", 2], ["2026-03-01", 4], ["2026-12-20", 3]]);
  const m = monthStats(yearGrid(vals, TRACKERS.hours, { year: 2026, now: NOW }));
  assert.deepEqual(m.map((x) => x.dots), [2, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], "a future day isn't counted");
  assert.equal(m[0].total, 3);
  const ev = [{ t: at(1, 1), course: "bio", xp: 30 }, { t: at(2, 1), course: "maths", xp: 20 }, { t: at(2, 2), course: "maths", xp: 20 }, { t: at(2, 3), course: "bio", k: "game", xp: 500 }];
  assert.deepEqual(topCourse(ev, { names: { maths: "GCSE Maths" } }), { slug: "maths", name: "GCSE Maths", xp: 40 });
  assert.equal(topCourse([], {}), null);
  assert.deepEqual(summaryLine(TRACKERS.mood, { dots: 4, total: 14 }), ["4 days", "3.5 avg"]);
  assert.deepEqual(summaryLine(TRACKERS.sleep, { dots: 2, total: 15 }), ["2 nights", "7.5h avg"]);
  assert.deepEqual(summaryLine(TRACKERS.learning, { dots: 3, total: 1250 }), ["3 days", "1,250 XP"]);
  assert.deepEqual(summaryLine(TRACKERS.cry, { dots: 1, total: 1 }), ["1 day"]);
  for (const t of Object.values(TRACKERS)) assert.ok(t.icon && !("emoji" in t), `${t.id} has a line icon, not an emoji`);
});

test("headlines, captions and milestones come from the learner's own numbers", () => {
  const st = { dots: 263, total: 1228, best: 12, days: 339, share: 263 / 339 };
  assert.deepEqual(headline(TRACKERS.hours, st), { value: "1,228", unit: "h" });
  assert.deepEqual(headline(TRACKERS.sleep, { dots: 2, total: 15 }), { value: "7.5", unit: "h avg" });
  assert.deepEqual(headline(TRACKERS.mood, { dots: 0, total: 0 }), { value: "–", unit: "avg" });
  assert.deepEqual(headline(TRACKERS.workout, { dots: 1, total: 1 }), { value: "1", unit: "day" });
  assert.equal(caption(TRACKERS.hours, st), "12-day best run · 4.7h a day");
  assert.equal(caption(TRACKERS.workout, { ...st, total: 263 }), "12-day best run · 78% of days so far");
  assert.equal(caption(TRACKERS.workout, { dots: 1, best: 1, days: 3, share: .3, total: 1 }), "");
  const m = milestone([{ tracker: TRACKERS.hours, stats: { best: 12, dots: 263, total: 1228 } }, { tracker: TRACKERS.period, stats: { best: 400, dots: 365, total: 900 } }]);
  assert.equal(m.tracker.id, "hours", "private trackers never make a poster");
  assert.deepEqual([m.kind, m.n, m.label], ["days", 250, "days of study"]);
  assert.equal(milestone([{ tracker: TRACKERS.workout, stats: { best: 3, dots: 5, total: 5 } }]), null);
});

test("the widget matrix: twelve weeks, Monday first, ending this week", () => {
  const g = weeksGrid(new Map([["2026-12-05", 1], ["2026-09-14", 1]]), TRACKERS.workout, { now: NOW });
  assert.equal(g.length, 12); assert.equal(g[0].length, 7);
  assert.equal(g[11][0].d, "2026-11-30"); assert.equal(g[0][0].d, "2026-09-14");
  assert.equal(g[11][5].lvl, 1); assert.ok(g[11][5].today); assert.ok(g[11][6].future); assert.equal(g[0][0].lvl, 1);
});
