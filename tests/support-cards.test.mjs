// The support cards (docs/STRATEGY-BUILD-PLAN.md batch 6): Habits (Starter Board), Wellbeing, Fitness, Life Admin.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { STARTER, BARE, board, tick, toggle, addOwn, boardLine, suggestions, acceptSuggestion, dismissSuggestion, habitWeek } from "../kit/cards/habits/starter.js";
import { habitsFace } from "../kit/cards/habits/index.js";
import { WEATHER, report, todayWord, weatherPattern, alterToday, setAlter, companion, wellbeingEarned, wellbeingFace } from "../kit/cards/wellbeing/index.js";
import { loadToday, recovery, fitnessEarned, recoveryEvidence, hoursByDay, fitnessFace } from "../kit/cards/fitness/index.js";
import { inferTask, newTask, complete, edit, addTasks, adminView, householdSnapshot, checklistFor, checklistTasks, adminFace, HORIZON } from "../kit/cards/life_admin/index.js";
import { compass } from "../kit/wallet/compass.js";

const D = (y, m, d, h = 12, mi = 0) => new Date(y, m - 1, d, h, mi).getTime();
const now = D(2026, 12, 8, 12);   // a Tuesday
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const day = (n) => key(now + n * 864e5);
const GUILT = /streak|failed|lazy|behind|should have|you missed|don't break/i;

test("Starter Board: pre-loaded and on, XP once a day per habit, unticking costs nothing", () => {
  const b = board({}, { day: day(0) });
  assert.equal(b.length, STARTER.length);
  assert.ok(b.every((h) => h.on && !h.done));
  let r = tick({}, "bed", { day: day(0) });
  assert.equal(r.xp, 5); assert.match(r.line, /^\+5 XP\./);
  assert.ok(board(r.state, { day: day(0) }).find((h) => h.id === "bed").done);
  const un = tick(r.state, "bed", { day: day(0) });
  assert.equal(un.xp, 0); assert.equal(un.line, null);
  const again = tick(un.state, "bed", { day: day(0), awarded: [`${day(0)}:bed`] });
  assert.equal(again.xp, 0, "re-ticking the same day gives no more XP");
  assert.equal(tick({}, "nope").xp, 0);
  const off = toggle({}, "breath");
  assert.equal(board(off).find((h) => h.id === "breath").on, false);
  assert.deepEqual(board({}, { alter: true }).map((h) => h.id).sort(), [...BARE].sort(), "an Alter Ego day shows the barest minimum");
  for (const h of STARTER) assert.doesNotMatch(h.line, GUILT);
});

test("Starter Board: own habits (two a week), the opening line, suggestions after a week", () => {
  let st = {};
  for (const l of ["Opened the window", "Stretched"]) st = addOwn(st, l, { now }).state;
  const third = addOwn(st, "Journal", { now });
  assert.equal(third.added, false); assert.match(third.line, /^Okay, ambitious\. Let's start with two\./);
  assert.equal(addOwn(st, "<b>", { now }).added, false);
  const week = { started: day(-10), done: Object.fromEntries(Array.from({ length: 7 }, (_, i) => [day(-(i + 1)), ["water"]])) };
  assert.equal(boardLine(week, { now }).id, "week");
  assert.match(boardLine({ started: day(-5), done: { [day(-2)]: ["bed"] } }, { now }).line, /The bed doesn't have feelings/);
  assert.equal(boardLine({ started: day(-5), off: ["bed"] }, { now }), null, "no word about a habit that's off");
  const late = [1, 2, 3].map((i) => D(2026, 12, 8 - i, 23, 30));
  assert.deepEqual(suggestions({ started: day(-3) }, { activity: late, now }), [], "not in the first week");
  const sug = suggestions({ started: day(-10) }, { activity: late, now });
  assert.equal(sug.length, 1); assert.equal(sug[0].id, "screens"); assert.match(sug[0].line, /until 11pm 3 times this week/);
  assert.deepEqual(suggestions(dismissSuggestion({ started: day(-10) }, "screens"), { activity: late, now }), []);
  const acc = acceptSuggestion({ started: day(-10) }, sug[0], now);
  assert.ok(board(acc).some((h) => h.id === "screens" && h.own));
  assert.deepEqual(suggestions(acc, { activity: late, now }), []);
  const w = habitWeek({ done: { [day(0)]: ["bed", "water"], [day(-1)]: ["bed"] } }, { now });
  assert.deepEqual(w, { xp: 13, ticks: 3, days: 2 });
  assert.equal(habitsFace({ due: 3 }).href, "#/habits");
});

test("Wellbeing: one word a day, a soft pattern for the Compass, a one-day Alter Ego, a companion that never guilt-trips", () => {
  let st = {};
  assert.equal(report(st, "nonsense", now).reply, null);
  st = report(st, "foggy", now).state; st = report(st, "calm", now).state;
  assert.equal(todayWord(st, now), "calm"); assert.equal(st.weather.length, 1, "a second answer replaces the first");
  const fog = { weather: [0, 1, 2].map((i) => ({ day: day(-i), word: "foggy" })) };
  const p = weatherPattern(fog, { late: new Set([day(-1), day(-2), day(-3)]), now });
  assert.equal(p.line, "You've said 'foggy' 3 times this week, always after studying past 10pm. Want to try an earlier session tomorrow?");
  assert.match(weatherPattern(fog, { now }).line, /Want tomorrow's plan to be lighter\?$/);
  assert.equal(weatherPattern({ weather: [{ day: day(0), word: "sunny" }] }, { now }), null);
  assert.equal(compass({}, { weather: p, now }).line, p.line, "the Compass leads with the weather pattern");
  const a = setAlter({}, "tired", now);
  assert.equal(alterToday(a, now).name, "Tired Tina"); assert.equal(alterToday(a, now + 864e5), null, "today only");
  assert.equal(setAlter(a, null, now).alter, null);
  for (const s of [{ quiet: true }, { away: 5 }, { longDay: true }, { streakDays: 6 }, { days14: 8 }, {}]) assert.doesNotMatch(companion(s).line, GUILT);
  assert.equal(companion({ away: 10 }).mood, "waking", "it never dies");
  assert.ok(wellbeingEarned({ lateNights: 3 }) && wellbeingEarned({ longDay: true }) && !wellbeingEarned({ lateNights: 1 }));
  assert.equal(wellbeingFace({}).href, "#/wellbeing");
  for (const w of WEATHER) assert.ok(report({}, w, now).reply);
});

test("Fitness: recovery when load is high, sleep before a mock, a warm-up after time away; never a target", () => {
  const start = D(2026, 12, 8, 7), answers = [];
  for (let i = 0; i < 5 * 4; i++) for (let k = 0; k < 4; k++) answers.push({ at: start + i * 15 * 6e4 + k * 6e4, right: i < 16 ? true : k === 0 });
  const t = loadToday(answers, { now: D(2026, 12, 8, 13) });
  assert.equal(t.hours, 5); assert.ok(t.drop >= 15);
  const r = recovery({ today: t, now });
  assert.equal(r.kind, "stop"); assert.match(r.title, /^You've studied 5 hours today\. Your accuracy dropped \d+% after hour 4\.$/);
  assert.equal(recovery({ today: { hours: 4.5, drop: null }, now }).kind, "walk");
  assert.equal(recovery({ today: { hours: 1 }, mockAt: D(2026, 12, 9, 9), now: D(2026, 12, 8, 19) }).kind, "sleep");
  assert.equal(recovery({ today: { hours: 0 }, examIn: 14, daysSince: 8, now }).href, "#/study/min:5");
  assert.equal(recovery({ today: { hours: 1 }, examIn: 60, daysSince: 8, now }), null);
  assert.ok(fitnessEarned({ longestDayH: 3, examIn: 30 }) && !fitnessEarned({ longestDayH: 3, examIn: 90 }) && !fitnessEarned({ longestDayH: 2, examIn: 10 }));
  const e = recoveryEvidence(r, now);
  assert.equal(e.event, "habit_done"); assert.equal(e.card, "fitness"); assert.equal(e.grade, "self"); assert.equal(e.ref, `recovery:${day(0)}:stop`);
  assert.equal(hoursByDay(answers, { now: D(2026, 12, 8, 13) })[day(0)], 5);
  assert.equal(fitnessFace({ rec: r }).href, "#/recovery");
});

test("Life Admin: the title is the form", () => {
  const a = inferTask("Dentist appointment tomorrow at 2pm", { now });
  assert.equal(a.title, "Dentist appointment"); assert.equal(a.type, "appointment"); assert.equal(a.due, day(1)); assert.equal(a.time, 14 * 60); assert.equal(a.dated, true);
  assert.equal(inferTask("call landlord about the boiler", { now }).type, "communication");
  const b = inferTask("Pay council tax £65 by Friday", { now });
  assert.equal(b.title, "Pay council tax"); assert.equal(b.type, "bill"); assert.equal(b.cost, 65);
  assert.equal(inferTask("revise for the biology exam", { now }).card, "learn", "study goes to the plan, not life admin");
  const own = inferTask("Pay water bill", { now, history: [{ type: "bill", mins: 7 }, { type: "bill", mins: 9 }, { type: "bill", mins: 8 }] });
  assert.equal(own.mins, 8); assert.equal(own.estimated, false, "the learner's own durations beat the default");
  assert.equal(inferTask("   ", { now }), null);
});

test("Life Admin: 90-day horizon, done tasks disappear, nudges, overload, household snapshot, checklists", () => {
  const mk = (title, due, extra = {}) => ({ ...newTask({ ...inferTask(title, { now }), due }, { now }), ...extra });
  let admin = addTasks({}, [mk("Renew passport", day(120)), mk("Book boiler service", day(3), { created: day(-21), share: true, cost: 80 }), mk("Pay rent", day(-1))]);
  const v = adminView(admin, { now });
  assert.deepEqual(v.tasks.map((t) => t.title), ["Pay rent", "Book boiler service"], `beyond ${HORIZON} days waits`);
  assert.equal(v.tasks[0].when, "1 day late");
  assert.match(v.tasks[1].nudge, /You've been putting it off for 3 weeks\.$/);
  const id = v.tasks[0].id;
  admin = complete(admin, id, now);
  assert.ok(!admin.tasks.some((t) => t.id === id)); assert.equal(admin.cleared.length, 1);
  assert.equal(adminView(admin, { now }).clearedThisWeek, 1);
  admin = edit(admin, v.tasks[1].id, { mins: 45 });
  assert.equal(admin.tasks.find((t) => t.id === v.tasks[1].id).estimated, false);
  const busy = addTasks({}, ["Call bank", "Post parcel", "Renew TV licence", "Book GP"].map((t) => mk(t, day(2))));
  assert.match(adminView(busy, { now }).overload, /^You have 4 tasks due this week\. That's more than usual\./);
  const claimed = adminView(busy, { now, claims: { [busy.tasks[0].id]: { name: "Sam" } } });
  assert.equal(claimed.tasks.find((t) => t.claimedBy).claimedBy, "Sam"); assert.equal(claimed.overload, null, "a claimed task comes off the load");
  const snap = householdSnapshot(admin, { now });
  assert.equal(snap.tasks.length, 1); assert.equal(snap.tasks[0].cost, undefined, "no amounts unless chosen");
  assert.equal(householdSnapshot(admin, { now, showCost: true }).tasks[0].cost, 80);
  assert.ok(!JSON.stringify(snap).includes("user"));
  assert.equal(checklistFor("we're moving house in March"), "moving");
  const list = checklistTasks("moving", day(30), { now });
  assert.ok(list.length >= 8 && list.every((t) => t.due >= day(0)));
  assert.ok(list.some((t) => t.link?.startsWith("https://www.gov.uk/")));
  assert.equal(adminFace({ view: { empty: true } }).href, "#/admin");
});

test("support views: routes registered, the household page is noindex and never asks who it belongs to", async () => {
  const main = await readFile(new URL("../kit/app/main.js", import.meta.url), "utf8");
  for (const r of ["habits", "wellbeing", "recovery", "admin"]) assert.match(main, new RegExp(`\\b${r}: \\(\\) => renderSupport`));
  assert.match(main, /\bfitness: \(a\) => renderSupport/);
  const page = await readFile(new URL("../household.html", import.meta.url), "utf8");
  assert.match(page, /<meta name="robots" content="noindex">/);
  assert.match(page, /household_view/); assert.doesNotMatch(page, /user_id|email/);
  // what the learner reads (comments stripped)
  const views = (await readFile(new URL("../kit/app/support-views.js", import.meta.url), "utf8")).split("\n").filter((l) => !/^\s*\/\//.test(l)).join("\n");
  assert.doesNotMatch(views, /["`]Saved!/, "silent capture: no saved pop-up");
  assert.doesNotMatch(views, /\bdiagnos/i);
});
