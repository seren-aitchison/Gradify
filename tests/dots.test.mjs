import { test } from "node:test";
import assert from "node:assert/strict";
import { TRACKERS, THEMES, PALETTE, SURFACES, mix, rampFor, themeFor, hueOf, customTracker, headline, caption, milestone, weeksGrid, summaryLine, monthStats, topCourse, dayValues, levelOf, colourOf, legend, yearGrid, yearStats, yearsWith, setLog, weekReceipt, gradeNeeded, topicTiles, courseMastery } from "../kit/game/dots.js";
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

test("other sections' dots: checked, kept per source, added up, and a day logged by hand wins", async () => {
  const { normaliseEntry, applyEntry, sourceOf } = await import("../kit/game/dots.js");
  assert.equal(normaliseEntry({ date: "2026-02-30", trackerId: "workout", source: "gradify-fit" }), null);       // not a real date
  assert.equal(normaliseEntry({ date: "2026-12-05", trackerId: "workout", source: "somewhere" }), null);          // unknown source
  assert.equal(normaliseEntry({ date: "2026-12-05", trackerId: "__proto__", source: "gradify" }), null);
  assert.equal(normaliseEntry({ date: "2026-12-05", trackerId: "water", source: "gradify", value: -1 }), null);
  assert.deepEqual(normaliseEntry({ t: NOW, trackerId: "workout", source: "gradify-fit" }), { date: "2026-12-05", trackerId: "workout", value: 1, source: "gradify-fit", mode: "set" });
  let feed = applyEntry({}, { date: "2026-12-05", trackerId: "hours", source: "gradify", value: 0.5, mode: "add" });
  feed = applyEntry(feed, { date: "2026-12-05", trackerId: "hours", source: "gradify", value: 1, mode: "add" });
  feed = applyEntry(feed, { date: "2026-12-05", trackerId: "hours", source: "mobile", value: 2 });
  feed = applyEntry(feed, { date: "2026-12-04", trackerId: "workout", source: "gradify-fit" });
  assert.deepEqual(feed.hours["2026-12-05"], { gradify: 1.5, mobile: 2 });
  assert.equal(applyEntry(feed, { bad: true }), feed);
  assert.equal(dayValues(TRACKERS.hours, [], {}, feed).get("2026-12-05"), 3.5);                 // sources add up
  const logs = { hours: { "2026-12-05": 1 } };
  assert.equal(dayValues(TRACKERS.hours, [], logs, feed).get("2026-12-05"), 1);                  // the learner's own value wins
  assert.equal(sourceOf("hours", "2026-12-05", logs, feed), "manual");
  assert.equal(sourceOf("workout", "2026-12-04", logs, feed), "gradify-fit");
  assert.equal(dayValues(TRACKERS.workout, [], {}, feed).get("2026-12-04"), 1);
  const cleared = applyEntry(feed, { date: "2026-12-04", trackerId: "workout", source: "gradify-fit", value: 0 });
  assert.equal(cleared.workout["2026-12-04"], undefined);
  assert.equal(dayValues(TRACKERS.learning, [], {}, feed).size, 0);                               // auto trackers come from events only
});

test("the month calendar: Sunday first, padded weeks, and which weekday a tracker happens on", async () => {
  const { monthGrid, weekdayPattern } = await import("../kit/game/dots.js");
  const values = new Map([["2026-12-01", 2], ["2026-12-05", 6], ["2026-12-06", 3]]);
  const g = monthGrid(values, TRACKERS.hours, { year: 2026, month: 11, now: NOW });
  assert.equal(g.name, "December 2026");
  assert.equal(g.weeks[0][0], null); assert.equal(g.weeks[0][1], null);                         // 1 Dec 2026 is a Tuesday
  assert.equal(g.weeks[0][2].d, "2026-12-01");
  assert.ok(g.weeks.every((w) => w.length === 7));
  assert.equal(g.weeks.flat().filter(Boolean).length, 31);
  assert.equal(g.weeks[0][6].today, true);
  assert.equal(g.dots, 2);                                                                      // the 6th is still to come
  // a learner who studies every Sunday and rarely on Wednesdays
  const v = new Map(); for (let t = new Date(2026, 0, 1, 12).getTime(); t < NOW; t += 864e5) { const d = new Date(t); if (d.getDay() === 0 || (d.getDay() !== 3 && d.getDate() % 2)) v.set(dayKey(t), 2); }
  const p = weekdayPattern(yearGrid(v, TRACKERS.hours, { year: 2026, now: NOW }));
  assert.equal(p.best, "Sundays"); assert.equal(p.worst, "Wednesdays"); assert.equal(p.worstRate, 0);
  assert.equal(weekdayPattern(yearGrid(new Map([["2026-01-01", 1]]), TRACKERS.hours, { year: 2026, now: NOW })), null);
});

test("today's check-in counts the trackers done that day", async () => {
  const { checkIn } = await import("../kit/game/dots.js");
  const c = checkIn([{ tracker: TRACKERS.workout, values: new Map([["2026-12-05", 1]]) }, { tracker: TRACKERS.water, values: new Map() }, { tracker: TRACKERS.hours, values: new Map([["2026-12-05", 3]]) }], "2026-12-05");
  assert.equal(c.done, 2); assert.equal(c.total, 3); assert.equal(Math.round(c.pct * 100), 67);
  assert.deepEqual(c.items.map((x) => x.done), [true, false, true]);
  assert.equal(checkIn([], "2026-12-05").pct, 0);
});

test("subject mastery: per topic, per subject, and all of them together with XP and the current run", async () => {
  const { courseMastery } = await import("../kit/game/dots.js");
  const courses = [
    { slug: "chem", name: "Chemistry", units: [{ title: "Atoms", lessons: [{ id: "a1" }, { id: "a2" }] }, { title: "Bonding", lessons: [{ id: "b1" }, { id: "b2" }] }], S: { done: { a1: 1, a2: 1, b1: 1 }, time: { b2: 30 } } },
    { slug: "bio", name: "Biology", units: [{ title: "Cells", lessons: [{ id: "c1" }, { id: "c2" }] }], S: { done: {}, time: {} } },
  ];
  const ev = [{ t: NOW, xp: 20, k: "lesson", course: "chem" }, { t: NOW - 864e5, xp: 10, k: "lesson", course: "chem" }, { t: NOW - 3 * 864e5, xp: 5, k: "lesson", course: "bio" }, { t: NOW, xp: 99, k: "game", course: "chem" }];
  const [all, chem, bio] = courseMastery(courses, ev, { now: NOW });
  assert.equal(all.slug, "all"); assert.equal(all.done, 3); assert.equal(all.total, 6); assert.equal(all.pct, .5);
  assert.deepEqual(all.units.map((u) => [u.title, u.done, u.total]), [["Chemistry", 3, 4], ["Biology", 0, 2]]);
  assert.equal(all.xp, 35); assert.equal(all.run, 2);
  assert.deepEqual(chem.units.map((u) => [u.title, u.done, u.started, u.total]), [["Atoms", 2, 0, 2], ["Bonding", 1, 1, 2]]);
  assert.equal(chem.xp, 30); assert.equal(chem.run, 2); assert.equal(bio.run, 0);
  assert.equal(courseMastery([courses[0]], ev, { now: NOW }).length, 1);                          // one subject: no "All"
  assert.deepEqual(courseMastery([], ev), []);
});

test("the learner can untick a day another section filled in", async () => {
  const { applyEntry, NOT_DONE, sourceOf } = await import("../kit/game/dots.js");
  const feed = applyEntry({}, { date: "2026-12-05", trackerId: "cry", source: "mobile" });
  const logs = setLog({}, "cry", "2026-12-05", NOT_DONE);
  assert.equal(dayValues(TRACKERS.cry, [], logs, feed).has("2026-12-05"), false);
  assert.equal(sourceOf("cry", "2026-12-05", logs, feed), "manual");
  assert.equal(weekReceipt([], logs, { now: NOW }).lines.some(([k]) => k === "Cries"), false);
  assert.equal(setLog(logs, "cry", "2026-12-05", 0).cry["2026-12-05"], undefined);
});

test("an entry with an eventId counts once, however often it's sent", async () => {
  const { ingest, normaliseEntry, pruneSeen, SEEN_DAYS } = await import("../kit/game/dots.js");
  const e = { date: "2026-12-05", trackerId: "hours", source: "gradify", value: 0.5, mode: "add", eventId: "focus:abc-123" };
  let st = { feed: {}, seen: {} };
  for (let i = 0; i < 4; i++) st = ingest(st, e);                                                // a retry, a second tab, a replay
  assert.equal(st.feed.hours["2026-12-05"].gradify, 0.5);
  assert.deepEqual(st.seen, { "focus:abc-123": "2026-12-05" });
  const again = ingest(st, e);
  assert.equal(again.applied, false); assert.equal(again.feed, st.feed); assert.equal(again.seen, st.seen);
  st = ingest(st, { ...e, eventId: "focus:abc-124" });                                           // a different session adds
  assert.equal(st.feed.hours["2026-12-05"].gradify, 1);
  const plain = ingest(ingest(st, { ...e, eventId: undefined }), { ...e, eventId: undefined });  // no id: the sender's call
  assert.equal(plain.feed.hours["2026-12-05"].gradify, 2);
  assert.equal(normaliseEntry({ ...e, eventId: "has spaces" }), null);
  assert.equal(normaliseEntry({ ...e, eventId: "x".repeat(81) }), null);
  assert.equal(ingest(st, { ...e, source: "nope" }).applied, false);
  // the ledger lets go of ids for days long gone
  const old = { a: "2026-01-01", b: "2026-11-30", c: "2026-12-05" }, kept = pruneSeen(old);
  assert.deepEqual(Object.keys(kept).sort(), ["b", "c"]); assert.ok(SEEN_DAYS >= 90);
  assert.equal(pruneSeen({ c: "2026-12-05" }).c, "2026-12-05");
});

test("Undo puts a day back exactly as it was", async () => {
  const { restoreLog, NOT_DONE } = await import("../kit/game/dots.js");
  let logs = setLog({}, "hours", "2026-12-05", 3);
  logs = setLog(logs, "hours", "2026-12-05", 5);
  assert.equal(restoreLog(logs, "hours", "2026-12-05", 3).hours["2026-12-05"], 3);
  assert.equal("2026-12-05" in restoreLog(logs, "hours", "2026-12-05", undefined).hours, false);
  assert.equal(restoreLog(logs, "workout", "2026-12-05", NOT_DONE).workout["2026-12-05"], NOT_DONE);
  assert.equal(logs.hours["2026-12-05"], 5, "the original is left alone");
});

test("the sample year: the same every time, nothing after today, and believable", async () => {
  const { sampleYear } = await import("../kit/game/dots.js");
  const a = sampleYear({ now: NOW }), b = sampleYear({ now: NOW });
  assert.deepEqual(a, b, "the same day gives the same sample");
  const days = Object.values(a.logs).flatMap((x) => Object.keys(x));
  assert.ok(days.every((d) => d >= "2026-01-01" && d <= "2026-12-05"));
  const slugs = new Set(a.courses.map((c) => c.slug));
  assert.ok(a.events.every((e) => e.t <= NOW && e.k !== "game" && (e.course === null || slugs.has(e.course))));
  assert.ok([...slugs].every((x) => x.startsWith("sample-")), "sample courses can't be mistaken for real ones");
  const [all, ...each] = courseMastery(a.courses, a.events, { now: NOW });
  assert.equal(all.name, "All subjects"); assert.equal(each.length, 3);
  assert.ok(each.every((c, i) => c.pct > 0 && c.pct < 1 && (i === 0 || each[i - 1].pct > c.pct)), "each further along than the next, none finished");
  const hours = yearStats(yearGrid(dayValues(TRACKERS.hours, [], a.logs), TRACKERS.hours, { year: 2026, now: NOW }));
  assert.ok(hours.share > .5 && hours.share < .95, `studies on most days, not all (${hours.share})`);
  const may = Object.keys(a.logs.hours).filter((d) => d.slice(5, 7) === "05").length, aug = Object.keys(a.logs.hours).filter((d) => d.slice(5, 7) === "08").length;
  assert.ok(may > aug, "exam season is busier than August");
  const period = Object.keys(a.logs.period).sort(), starts = period.filter((d, i) => i === 0 || Date.parse(d) - Date.parse(period[i - 1]) > 864e5);
  assert.ok(starts.length >= 11 && starts.length <= 13, "about every four weeks");
  assert.ok(Object.values(a.logs).every((x) => Object.values(x).every((v) => v > 0)));
  assert.ok(dayValues(TRACKERS.lessons, a.events).size > 150);
});

test("this week against the week before: a week still going is compared with the same days", async () => {
  const { weekPair, compareWeeks } = await import("../kit/game/dots.js");
  const at = (d, h = 10) => new Date(2026, 11, d, h).getTime(), ago = (d) => new Date(2026, 10, d, 10).getTime();
  const ev = (t) => ({ type: "lesson", t, xp: 10, course: "bio" });
  // this week (Sun 29 Nov – Sat 5 Dec... weeks start on the receipt's own day); last week had a lesson on its 7th day too
  const events = [ev(at(1)), ev(at(2)), ev(ago(24)), ev(ago(28))];
  const logs = { hours: { "2026-12-01": 2, "2026-11-24": 3 } };
  const p = weekPair(events, logs, { now: NOW });
  assert.equal(p.sofar, true);
  assert.ok(p.through >= 1 && p.through <= 7);
  assert.equal(p.prev.n.days <= p.through, true, "the week before is cut at the same point");
  const rows = compareWeeks(p.cur, p.prev), hours = rows.find((r) => r.key === "hours");
  assert.equal(hours.text, "1h less");
  assert.equal(weekPair(events, logs, { now: NOW, weekOffset: 1 }).sofar, false, "a finished week is compared whole");
  assert.deepEqual(compareWeeks({ n: { days: 0, hours: 0, xp: 0, lessons: 0, reviews: 0, questions: 0, papers: 0 } }, { n: { days: 0, hours: 0, xp: 0, lessons: 0, reviews: 0, questions: 0, papers: 0 } }), [], "nothing either week, nothing to say");
});

test("month in review: the finished month for the first week, then this one so far", async () => {
  const { reviewMonth, monthReview, sampleYear } = await import("../kit/game/dots.js");
  assert.deepEqual(reviewMonth(NOW), { year: 2026, month: 10, done: true, key: "2026-11" });
  assert.deepEqual(reviewMonth(new Date(2026, 11, 9).getTime()), { year: 2026, month: 11, done: false, key: "2026-12" });
  assert.equal(reviewMonth(new Date(2027, 0, 3).getTime()).key, "2026-12", "January looks back at December");
  const s = sampleYear({ now: NOW }), list = Object.values(TRACKERS).filter((t) => t.kind !== "habit").map((t) => ({ tracker: t, values: dayValues(t, s.events, s.logs) }));
  const r = monthReview(list, s.events, { ...reviewMonth(NOW), now: NOW });
  assert.equal(r.name, "November"); assert.equal(r.of, 30);
  assert.ok(r.studied > 0 && r.studied <= 30 && r.studiedDays.length === r.studied);
  assert.ok(r.bestRun >= 1 && r.bestRun <= r.studied);
  assert.ok(r.rows.every((x, i, a) => i === 0 || a[i - 1].dots >= x.dots), "busiest trackers first");
  assert.ok(!r.standout || !r.standout.tracker.sensitive, "a private tracker is never the headline");
  assert.equal(monthReview([], [], { year: 2026, month: 10, now: NOW }).studied, 0);
});

test("the game: a perfect day leaves private trackers out, Momentum is shown while the stored run survives an open today, levels climb", async () => {
  const { checkIn, checkInStreak, checkInMomentum, trackerLevel, LEVELS } = await import("../kit/game/dots.js");
  const day = "2026-12-05", list = [
    { tracker: TRACKERS.water, values: new Map([[day, 6]]) },
    { tracker: TRACKERS.period, values: new Map() },
    { tracker: TRACKERS.mood, values: new Map() }];
  const c = checkIn(list, day);
  assert.equal(c.total, 1, "period and mood are listed but don't count"); assert.equal(c.items.length, 3);
  assert.equal(c.perfect, true); assert.deepEqual(c.left, []);
  assert.equal(checkIn([{ tracker: TRACKERS.period, values: new Map() }], day).perfect, false, "nothing counted, nothing to be perfect about");
  // logged the 1st to the 4th; on the 5th, not yet: the run still stands at 4 until the day's out
  const m = new Map(["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-11-20", "2026-11-21"].map((d) => [d, 1]));
  const s = checkInStreak([{ tracker: TRACKERS.workout, values: m }], { now: NOW });
  assert.deepEqual(s, { run: 4, best: 4, today: false });
  m.set(day, 1); assert.deepEqual(checkInStreak([{ tracker: TRACKERS.workout, values: m }], { now: NOW }), { run: 5, best: 5, today: true });
  m.delete(day); m.delete("2026-12-04");
  assert.equal(checkInStreak([{ tracker: TRACKERS.workout, values: m }], { now: NOW }).run, 0, "a missed yesterday ends the stored run");
  // what's shown is Momentum: the same missed yesterday only nudges it, and it never reads as a broken chain
  const mo = checkInMomentum([{ tracker: TRACKERS.workout, values: m }], { now: NOW });
  assert.deepEqual([mo.days, mo.of], [3, 14]); assert.equal(mo.line, "3 of the last 14 days, up from 2"); assert.doesNotMatch(JSON.stringify(mo), /streak/i);
  assert.deepEqual(trackerLevel(0), { level: 1, days: 0, from: 0, to: 3, need: 3, pct: 0 });
  assert.equal(trackerLevel(3).level, 2); assert.equal(trackerLevel(29).level, 4); assert.equal(trackerLevel(29).need, 1);
  assert.equal(trackerLevel(365).level, LEVELS.length); assert.equal(trackerLevel(400).to, null); assert.equal(trackerLevel(400).pct, 1);
});

test("weekly quests: the same three all week, a check-in quest first, never a private tracker", async () => {
  const { weekQuests, weekDays } = await import("../kit/game/dots.js");
  assert.deepEqual(weekDays(NOW), ["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"], "Monday to Sunday");
  const water = new Map(["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"].map((d) => [d, 6]));
  const list = [{ tracker: TRACKERS.water, values: water }, { tracker: TRACKERS.workout, values: new Map() }, { tracker: TRACKERS.period, values: new Map([["2026-12-01", 2]]) }, { tracker: TRACKERS.hours, values: new Map([["2026-12-01", 3]]) }];
  const a = weekQuests(list, [], { now: NOW }), b = weekQuests(list, [], { now: NOW - 3 * 864e5 });
  assert.equal(a.quests.length, 3); assert.equal(a.quests[0].id, "checkin");
  assert.deepEqual(a.quests.map((q) => q.id), b.quests.map((q) => q.id), "the same quests all week");
  assert.ok(a.quests.every((q) => !q.id.includes("period")));
  assert.equal(a.quests[0].have, 5); assert.equal(a.quests[0].done, true);
  assert.equal(a.left, 1, "Sunday still to come");
  const other = weekQuests(list, [], { now: NOW + 7 * 864e5 * 3 });
  assert.notEqual(other.key, a.key);
});

test("trophies: won from this year's days, with how close the rest are", async () => {
  const { trophies } = await import("../kit/game/dots.js");
  const days = Array.from({ length: 8 }, (_, i) => new Date(2026, 10, 20 + i, 12).toLocaleDateString("en-CA"));
  const list = [{ tracker: TRACKERS.workout, values: new Map(days.map((d) => [d, 1])) }, { tracker: TRACKERS.period, values: new Map(days.map((d) => [d, 2])) }];
  const t = Object.fromEntries(trophies(list, [], { now: NOW, levels: { workout: 3 } }).map((x) => [x.id, x]));
  assert.equal(t.first.got, true); assert.equal(t.streak7.got, true); assert.equal(t.streak30.have, 8);
  assert.equal(t.perfect7.got, true, "every counted tracker done eight days running");
  assert.equal(t.level5.got, false); assert.equal(t.level5.have, 3);
  assert.equal(t.allround.have, 1, "the period is never counted");
  assert.equal("hours100" in t, false, "no hours trophy without the hours tracker");
  assert.ok(trophies([], [], { now: NOW }).every((x) => !x.got));
});

test("streak shields: cover missed days only when there's a streak to save, and never count as a day", async () => {
  const { useFreezes, checkInStreak } = await import("../kit/game/dots.js");
  const m = new Map(["2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03"].map((d) => [d, 1])), list = [{ tracker: TRACKERS.workout, values: m }];
  // missed the 4th; today (the 5th) still open
  const r = useFreezes(list, { now: NOW, freeze: { n: 1, used: [] } });
  assert.deepEqual(r.saved, ["2026-12-04"]); assert.equal(r.freeze.n, 0); assert.equal(r.run, 5);
  assert.equal(checkInStreak(list, { now: NOW, frozen: r.freeze.used }).run, 5, "the covered day keeps the run but isn't in it");
  assert.equal(checkInStreak(list, { now: NOW }).run, 0, "without it, the run is over");
  assert.deepEqual(useFreezes(list, { now: NOW + 864e5, freeze: { n: 1, used: [] } }).saved, [], "two missed days, one shield: nothing to do");
  assert.deepEqual(useFreezes(list, { now: NOW + 864e5, freeze: { n: 2, used: [] } }).saved, ["2026-12-04", "2026-12-05"]);
  assert.deepEqual(useFreezes([{ tracker: TRACKERS.workout, values: new Map() }], { now: NOW, freeze: { n: 2, used: [] } }).saved, [], "no streak, no shield spent");
  m.set("2026-12-04", 1);
  assert.deepEqual(useFreezes(list, { now: NOW, freeze: { n: 1, used: [] } }).saved, [], "nothing missed");
});

test("Dot XP and the player's level", async () => {
  const { dotXP, playerLevel } = await import("../kit/game/dots.js");
  assert.deepEqual(playerLevel(0), { level: 1, into: 0, need: 100, pct: 0 });
  assert.equal(playerLevel(100).level, 2); assert.equal(playerLevel(299).level, 2); assert.equal(playerLevel(300).level, 3); assert.equal(playerLevel(600).level, 4);
  const list = [{ tracker: TRACKERS.workout, values: new Map([["2026-12-05", 1]]) }, { tracker: TRACKERS.period, values: new Map([["2026-12-05", 2]]) }];
  const x = dotXP(list, [], { now: NOW });
  assert.equal(x.parts.checkins, 1, "the period isn't a check-in"); assert.equal(x.parts.perfect, 1);
  assert.equal(x.xp, 10 + 50 + x.parts.quests * 100 + x.parts.trophies * 250);
  assert.equal(dotXP([], [], { now: NOW }).xp, 0);
});

test("comebacks: checking in again after two or more days away, shields aside", async () => {
  const { comebacks, trophies, dotXP } = await import("../kit/game/dots.js");
  const m = new Map(["2026-11-01", "2026-11-02", "2026-11-05", "2026-11-06", "2026-11-07", "2026-11-20"].map((d) => [d, 1])), list = [{ tracker: TRACKERS.workout, values: m }];
  assert.deepEqual(comebacks(list, { now: NOW }), ["2026-11-05", "2026-11-20"]);
  assert.deepEqual(comebacks(list, { now: NOW, frozen: ["2026-11-03", "2026-11-04"] }), ["2026-11-20"], "a shielded gap isn't time away");
  assert.deepEqual(comebacks([{ tracker: TRACKERS.workout, values: new Map([["2026-11-01", 1]]) }], { now: NOW }), [], "the very first day isn't a comeback");
  assert.deepEqual(comebacks([{ tracker: TRACKERS.period, values: m }], { now: NOW }), [], "private trackers don't count");
  assert.equal(trophies(list, [], { now: NOW }).find((x) => x.id === "comeback").got, true);
  assert.equal(dotXP(list, [], { now: NOW }).parts.comebacks, 2);
});

test("yearInDots: one dot a day for the year, shaded by how much was checked in", async () => {
  const { yearInDots } = await import("../kit/game/dots.js");
  const w = new Map(["2026-12-01", "2026-12-02", "2026-12-04"].map((d) => [d, 1])), s = new Map([["2026-12-01", 8]]);
  const list = [{ tracker: TRACKERS.workout, values: w }, { tracker: TRACKERS.sleep, values: s }, { tracker: TRACKERS.period, values: new Map([["2026-12-03", 2]]) }];
  const y = yearInDots(list, { now: NOW, frozen: ["2026-12-03"] }), dec = y.months[11];
  assert.equal(y.months.length, 12); assert.equal(y.months[1].length, 28); assert.equal(dec.length, 31);
  assert.equal(dec[0].lvl, 4); assert.equal(dec[0].perfect, true, "both open trackers done");
  assert.equal(dec[1].lvl, 2, "half of it");
  assert.equal(dec[2].done, 0, "the period alone isn't a check-in"); assert.equal(dec[2].shield, true);
  assert.equal(dec[4].today, true); assert.equal(dec[5].future, true);
  assert.deepEqual(y.stats, { days: 3, perfect: 1, best: 3, shields: 1 }, "a shield keeps the run without adding to it");
  assert.equal(yearInDots(list, { now: NOW }).stats.best, 2);
});
