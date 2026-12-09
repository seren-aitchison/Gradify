// Life OS on the dots board (kit/game/lifeos.js): goals and velocity, tasks, buckets, pages and refs, cues, context
// insights, blueprints, projects, reviews, the vault and the command bar.
import test from "node:test";
import assert from "node:assert/strict";
import * as L from "../kit/game/lifeos.js";

const T = (d, h = 12) => new Date(`${d}T${String(h).padStart(2, "0")}:00:00`).getTime();
const now = T("2026-12-07", 18), DAY = 864e5;
const k = (n) => L.dayKey(now - n * DAY);

test("a goal rolls up its habits, and the velocity says when it lands", () => {
  const g = L.newGoal({ name: "100 revision hours", metric: "sum", target: 100, habits: ["hours", "mood"], unit: "hours", due: "2027-01-31", now: now - 20 * DAY });
  assert.deepEqual(g.habits, ["hours"]);   // private trackers never roll up
  const hours = new Map(Array.from({ length: 20 }, (_, i) => [k(i), 2]));
  const p = L.goalProgress(g, (id) => (id === "hours" ? hours : null), [], { now });
  assert.equal(p.done, 40); assert.equal(p.share, 0.4);
  const v = L.goalVelocity(g, p.done, 40, { now });
  assert.equal(Math.round(v.perWeek), 13);
  assert.ok(v.early > 0); assert.match(v.line, /you'll hit 100 hours \d+ days before 31 Jan/);
  assert.match(L.goalVelocity(g, 0, 0, { now }).line, /a week from now gets there/);
  assert.match(L.goalVelocity(g, 100, 10, { now }).line, /Done/);
  assert.throws(() => L.newGoal({ name: "x", due: "2026-12-01", now }));
  assert.match(L.goalRing(0.5), /stroke-dasharray/);
});

test("three tasks a day at most; carrying moves what's unfinished onto Monday", () => {
  let tasks = [L.newTask("Submit lab report", k(2)), L.newTask("Book dentist", k(1)), L.newTask("Email tutor", k(1))];
  tasks = L.toggleTask(tasks, tasks[2].id, now);
  assert.equal(tasks[2].done, true); assert.equal(tasks[2].doneDay, k(0));
  const to = L.dayKey(now + DAY), c = L.carryTasks(tasks, to);
  assert.equal(c.moved, 2); assert.equal(L.tasksOn(c.tasks, to).length, 2);
  assert.equal(L.canAddTask([...c.tasks, L.newTask("x", to)], to), false);
  assert.throws(() => L.newTask("   ", k(0)));
});

test("buckets fold up once everything in them is done", () => {
  const b = L.bucketed([{ id: "a", done: true }, { id: "b", done: false }, { id: "c", done: false }], (id) => ({ a: "morning", b: "evening" })[id]);
  assert.deepEqual(b.map((x) => [x.k, x.folded]), [["morning", true], ["evening", false], ["anytime", false]]);
  assert.equal(L.bucketed([{ id: "a", done: true }], () => "morning")[0].folded, false);
  assert.equal(L.bucketNow(T("2026-12-07", 9)), "morning"); assert.equal(L.bucketNow(T("2026-12-07", 19)), "evening");
});

test("#tags and @habits link every page, note and pin that mentions them", () => {
  assert.deepEqual(L.refsOf("Mock on #Organic-Chem with @reading, not#this"), { tags: ["organic-chem"], mentions: ["reading"] });
  const idx = L.refIndex({ pages: { [k(1)]: { bullets: ["Did #organic-chem chapter 4"], win: "Finished #organic-chem", first: "" } }, notes: { [k(3)]: "Tired. #organic-chem anyway" }, pins: { [`hours|${k(2)}`]: "In the library #exam" } });
  assert.equal(idx.get("#organic-chem").length, 3); assert.equal(idx.get("#organic-chem")[0].day, k(1)); assert.equal(idx.get("#exam")[0].where, "pin");
  assert.match(L.linkRefs("see #exam"), /data-ref="#exam"/);
  assert.equal(L.mentionMatches("Read 10 pages", "read-10-pages"), true); assert.equal(L.mentionMatches("Reading", "reading"), true);
  assert.deepEqual(L.cleanPage({ bullets: [" a ", "", "b"], win: "w".repeat(200) }).bullets, ["a", "b"]);
});

test("cue cards read as an implementation intention and an identity vote", () => {
  const c = L.cleanCue({ after: "morning coffee", where: "the armchair", identity: "a reader" });
  assert.equal(L.cueLine(c, "Read 10 pages"), "After morning coffee, I will read 10 pages in the armchair.");
  assert.equal(L.voteLine(c, 12), "12 votes for becoming a reader");
  assert.equal(L.cueLine({}, "x"), "");
});

test("context leads: what a tag (or 8h sleep) does to the next day, only with enough days", () => {
  const ctx = {}, study = new Map(), sleep = new Map();
  for (let i = 1; i <= 60; i++) { const d = k(i), next = k(i - 1); if (i % 3 === 0) { ctx[d] = ["poorsleep"]; } else study.set(next, 1); if (i % 2) sleep.set(d, 8); }
  const out = L.leadInsights(ctx, [{ id: "hours", name: "Study", values: study }], { now, days: 60, sleep });
  const ps = out.find((x) => x.lead === "poorsleep");
  assert.ok(ps); assert.equal(ps.with, 0); assert.match(ps.line, /Days after poor sleep, your Study completion drops from \d+% to 0%/);
  assert.equal(L.leadInsights({ [k(2)]: ["travel"] }, [{ id: "hours", name: "Study", values: study }], { now }).filter((x) => x.lead === "travel").length, 0);
});

test("a blueprint pins habits, adds a linked 90-day goal and a quest, and keeps what was there", () => {
  const bp = L.BLUEPRINTS.find((b) => b.id === "creator");
  const r = L.applyBlueprint({ pinned: ["mood"], custom: [] }, bp, { now });
  assert.ok(r.D.pinned.includes("mood")); assert.equal(r.D.custom.length, 2);
  assert.equal(r.D.goals.length, 1); assert.deepEqual(r.D.goals[0].habits, [r.D.custom[0].id]);
  assert.equal(r.D.quest.text, "Ship one thing this week"); assert.equal(r.D.surface, "lavender");
  assert.equal(L.applyBlueprint(r.D, bp, { now }).D.goals.length, 1);   // twice doesn't double the goal
  for (const b of L.BLUEPRINTS) assert.ok(b.habits.length >= 4 && b.habits.length <= 5);
});

test("projects: milestones and the days the work moved", () => {
  let p = L.newProject("Dissertation", { now });
  p = L.addMilestone(p, "Lit review"); p = L.addMilestone(p, "Methods");
  p = L.toggleMilestone(p, p.milestones[0].id, now); p = L.markMoved(p, k(3));
  const s = L.projectStrip(p, { now });
  assert.equal(s.done, 1); assert.equal(s.total, 2); assert.equal(s.moved, 2); assert.equal(s.days.at(-1).on, true);
});

test("a review writes up the week: share, bottleneck day, best run, wins and open tasks", () => {
  const mon = L.weekStart(now - 7 * DAY), days = Array.from({ length: 7 }, (_, i) => L.dayKey(T(mon) + i * DAY));
  const a = new Map(days.map((d) => [d, 1])), b = new Map(days.filter((_, i) => i !== 3).map((d) => [d, 1]));
  const r = L.reviewOf("week", mon, { habits: [{ id: "a", name: "Read", values: a }, { id: "b", name: "Gym", values: b }], pages: { [days[1]]: { win: "PB on deadlift" } }, tasks: [{ day: days[2], done: false }], now });
  assert.equal(r.days, 7); assert.equal(r.bottleneck.day, days[3]); assert.equal(r.top.name, "Read"); assert.equal(r.top.best, 7);
  assert.equal(r.wins[0].text, "PB on deadlift"); assert.equal(r.tasks.open, 1);
  assert.match(L.reviewTitle(r), /^Week of/);
  const due = L.reviewsDue([], now); assert.deepEqual(due.map((x) => x.kind), ["week", "month"]);
  assert.equal(L.reviewsDue([{ kind: "week", key: due[0].key }, { kind: "month", key: due[1].key }], now).length, 0);
});

test("the vault: Markdown keeps private trackers out unless asked; .ics goes both ways", () => {
  const md = L.vaultMarkdown({ year: 2026, trackers: [{ name: "Study", values: new Map([["2026-12-01", 1]]) }, { name: "Period", sensitive: true, values: new Map([["2026-12-01", 1]]) }], pages: { "2026-12-01": { bullets: ["#exam prep"], win: "Done", first: "" } }, tasks: [{ id: "k:1", day: "2026-12-01", text: "Lab", done: true }] });
  assert.match(md, /### 2026-12-01\nHabits: Study/); assert.doesNotMatch(md, /Period/); assert.match(md, /- \[x\] Lab/);
  const ics = L.icsOf({ blocks: [{ day: "2026-12-08", start: 540, end: 600, title: "Focus, chem" }], tasks: [{ id: "k:1", day: "2026-12-08", text: "Lab; report", done: false }], deadline: { day: "2027-01-10", name: "Finals" } });
  assert.match(ics, /DTSTART:20261208T090000/); assert.ok(ics.includes("SUMMARY:Lab\\; report")); assert.match(ics, /DTSTART;VALUE=DATE:20270110/);
  const back = L.icsBlocks(ics, { from: "2026-12-08", to: "2026-12-08" });
  assert.deepEqual(back, [{ day: "2026-12-08", start: 540, end: 600, title: "Focus, chem" }]);
  assert.equal(L.clockOf(570), "9:30am"); assert.equal(L.clockOf(780), "1pm");
});

test("the command bar: fuzzy matching and dates in plain words", () => {
  assert.ok(L.fuzzy("wo", "Log Workout") > 0); assert.ok(L.fuzzy("lw", "Log Workout") > 0); assert.equal(L.fuzzy("zz", "Log Workout"), 0);
  assert.ok(L.fuzzy("log", "Log Workout") > L.fuzzy("log", "Open the blog"));
  assert.equal(L.parseDay("yesterday", now), k(1)); assert.equal(L.parseDay("3 dec", now), "2026-12-03"); assert.equal(L.parseDay("dec 3", now), "2026-12-03");
  assert.equal(L.parseDay("3/12", now), "2026-12-03"); assert.equal(L.parseDay("2026-02-30", now), null); assert.equal(L.parseDay("mon", now), k(7));
});

test("carrying from a review leaves today's own tasks where they are", () => {
  const today = L.dayKey(now), tasks = [L.newTask("Old", L.dayKey(now - 2 * DAY)), L.newTask("Today's", today)], to = L.dayKey(now + 6 * DAY);
  const c = L.carryTasks(tasks, to, { before: today });
  assert.equal(c.moved, 1); assert.equal(c.tasks[1].day, today); assert.equal(c.tasks[0].day, to);
});

test("projects keep one physical next action and a line on what moved", () => {
  assert.match(L.nextActionHint("Methods chapter"), /verb/);
  assert.match(L.nextActionHint("Draft intro"), /size/);
  assert.equal(L.nextActionHint("Draft 250 words on enzyme kinetics"), "");
  let p = L.newProject("Dissertation", { now });
  p = L.setNext(p, "  Draft 250 words  ");
  assert.equal(p.next, "Draft 250 words");
  p = L.markMovedNote(p, k(3), "Wrote the abstract"); p = L.markMovedNote(p, k(1), "");
  assert.equal(L.movedNote(p, k(3)), "Wrote the abstract"); assert.equal(p.days[k(1)], 1);
  assert.deepEqual(L.lastMoved(p, k(0)), { day: k(3), text: "Wrote the abstract" });
  assert.equal(L.projectStrip(p, { now }).moved, 2);
});

test("the bottleneck weekday is found, and its rescue plans say the right day", () => {
  const a = new Map(), b = new Map();
  for (let i = 1; i <= 56; i++) { const t = now - i * DAY, d = L.dayKey(t); if (new Date(t).getDay() !== 4) { a.set(d, 1); b.set(d, 1); } else if (i % 2) b.set(d, 1); }
  const hs = [{ id: "hours", name: "Study hours", values: a }, { id: "water", name: "Water", values: b }];
  const w = L.weakDay(hs, { now });
  assert.equal(w.dow, 4); assert.equal(w.name, "Thursday"); assert.equal(w.worst.id, "hours");
  const plans = L.rescuePlans(w, hs);
  assert.deepEqual(plans.map((p) => p.kind), ["minimum", "lighter", "prep"]);
  const thu = T("2026-12-10", 9), wedEve = T("2026-12-09", 19);
  assert.match(L.rescueToday(plans[0], { now: thu, names: { hours: "Study hours" } }).line, /15 minutes of Study hours/);
  assert.equal(L.rescueToday(plans[0], { now: wedEve }), null);
  assert.match(L.rescueToday(plans[2], { now: wedEve }).line, /Tomorrow's Thursday/);
  assert.equal(L.weakDay([{ id: "x", name: "x", values: new Map() }], { now }), null);
});

test("a topic hub gathers notes, tasks, milestones and a strip", () => {
  const entries = [{ day: k(2), text: "#exam prep", where: "note" }];
  const tasks = [{ id: "t", text: "Book #exam room", day: k(5), done: false }, { id: "u", text: "Other", day: k(1) }];
  let p = L.addMilestone(L.newProject("Revision", { now }), "Past paper for #exam"); p = L.setNext(p, "Print the #exam timetable");
  const h = L.topicHub("#exam", { entries, tasks, projects: [p], now });
  assert.equal(h.tasks.length, 1); assert.equal(h.milestones.length, 2); assert.equal(h.projects.length, 1); assert.equal(h.touched, 2);
  const hv = L.topicHub("@workout", { entries: [], values: new Map([[k(0), 1], [k(1), 1]]), now });
  assert.equal(hv.touched, 2);
});

test("a blueprint of your own: private trackers never travel, and a shared link round-trips", () => {
  const D = { pinned: ["hours", "mood", "period", "c:1", "c:2", "learning"], custom: [{ id: "c:1", name: "Guitar", icon: "music", hue: "rose" }, { id: "c:2", name: "Secret", sensitive: true }],
    goals: [{ id: "g", name: "Grade 5", metric: "days", target: 60, habits: ["c:1", "mood"], unit: "days" }], surface: "midnight" };
  const bp = L.blueprintFrom(D, "My term", { now });
  assert.deepEqual(bp.habits, ["hours", { name: "Guitar", icon: "music", hue: "rose" }]);
  assert.deepEqual(bp.goal.habits, ["Guitar"]);
  const back = L.decodeBlueprint(L.encodeBlueprint(bp));
  assert.equal(back.name, "My term"); assert.deepEqual(back.habits, bp.habits); assert.equal(back.theme, "midnight");
  assert.equal(L.decodeBlueprint("not-a-blueprint"), null);
  const evil = L.encodeBlueprint({ name: "x", habits: ["mood", "cry", "<b>", { name: "ok", icon: "<script>" }] });
  assert.deepEqual(L.decodeBlueprint(evil).habits, [{ name: "ok", icon: "check", hue: "indigo" }]);
  const r = L.applyAnyBlueprint({ pinned: [], custom: [] }, back, { now });
  assert.equal(r.D.pinned.length, 2); assert.equal(r.goal.habits.length, 1); assert.equal(r.goal.habits[0], r.D.custom[0].id);
  assert.throws(() => L.blueprintFrom({ pinned: ["mood"] }, "x"), /Pin a habit/);
});

test("heavy days: busy minutes, and the gaps habits fit into", () => {
  const ev = [{ start: 9 * 60, end: 11 * 60 }, { start: 10 * 60, end: 12 * 60 }, { start: 14 * 60, end: 16 * 60 + 30 }];
  const l = L.dayLoad(ev, 5);
  assert.equal(l.busy, 330); assert.equal(l.heavy, true);
  assert.deepEqual(l.gaps.map((g) => [g.start, g.end, g.bucket]), [[480, 540, "morning"], [720, 840, "afternoon"], [990, 1320, "afternoon"]]);
  assert.equal(L.dayLoad(ev, 3).heavy, false);
});

test("cue cards carry a pre-decided fallback", () => {
  const c = L.cleanCue({ after: "coffee", fallback: "I'll just open the book for two minutes." });
  assert.equal(L.skipLine(c), "If I'm tempted to skip, I'll just open the book for two minutes.");
  assert.equal(L.skipLine({}), "");
});

test("a flashback needs a year of history and skips empty days", () => {
  const v = new Map([["2025-12-07", 1]]);
  const f = L.flashback("2026-12-07", { habits: [{ name: "Workout", values: v }], pages: { "2025-12-07": { win: "First 5k" } }, first: "2025-11-01" });
  assert.deepEqual(f, { day: "2025-12-07", done: ["Workout"], win: "First 5k", note: "" });
  assert.equal(L.flashback("2026-12-07", { habits: [{ name: "W", values: v }], first: "2026-01-01" }), null);
  assert.equal(L.flashback("2026-12-08", { habits: [{ name: "W", values: v }], first: "2025-01-01" }), null);
});

test("quick syntax logs, wins and context in one line", () => {
  const habits = [{ id: "hours", name: "Study hours", options: [[0.5], [1], [2], [3]] }, { id: "workout", name: "Workout", options: [[1]] }];
  const a = L.quickParse("+2h study; win: finished draft; ctx: poor sleep, travel; +workout; +30m study; first: open the report", { habits });
  assert.deepEqual(a.map((x) => x.kind), ["log", "win", "ctx", "ctx", "log", "log", "first"]);
  assert.equal(a[0].amount, 2); assert.equal(a[0].id, "hours"); assert.equal(a[4].id, "workout"); assert.equal(a[5].amount, 0.5);
  assert.equal(a[2].tag, "poorsleep"); assert.equal(a[3].tag, "travel");
  assert.equal(L.snapValue([[0.5], [1], [2], [3]], 2.4), 2); assert.equal(L.snapValue([[2], [4]], 1), 2);
  assert.deepEqual(L.quickParse("hello"), []);
});

test("flexible weekly habits rest on pace and miss only when the week runs out", async () => {
  const { checkIn, weeklyRest, weeklyPace, weekOfDay } = await import("../kit/game/dots.js");
  const wk = weekOfDay("2026-12-09");   // Wed → Mon 7 … Sun 13
  assert.equal(wk[0], "2026-12-07"); assert.equal(wk[6], "2026-12-13");
  const v = new Map([["2026-12-07", 1]]);
  // 3× a week, one done by Monday; Tuesday with five days left is a rest
  assert.equal(weeklyRest(v, "2026-12-08", 3, "2026-12-08"), true);
  // looking back from the next week: the week ended with 1 of 3, so its gaps are misses
  assert.equal(weeklyRest(v, "2026-12-12", 3, "2026-12-15"), false);
  assert.equal(weeklyRest(new Map([["2026-12-07", 1], ["2026-12-08", 1], ["2026-12-09", 1]]), "2026-12-12", 3, "2026-12-15"), true);
  assert.deepEqual(weeklyPace(v, "2026-12-08", 3, "2026-12-08"), { done: 1, n: 3, met: false, left: 6 });
  const t = { id: "workout", name: "Workout", options: [[1]], levels: [{ min: 1 }], weekly: { n: 3, today: "2026-12-08" } };
  const c = checkIn([{ tracker: t, values: v }, { tracker: { id: "water", name: "Water", options: [[1]], levels: [{ min: 1 }] }, values: new Map([["2026-12-08", 1]]) }], "2026-12-08");
  assert.equal(c.total, 1); assert.equal(c.perfect, true); assert.equal(c.items[0].rest, true);
});

test("proof-of-work: focus, a lesson or a line verifies a dot; plain dots stay plain", () => {
  const d = k(1), t = now - DAY;
  assert.deepEqual(L.proofOf({ id: "hours", day: d, sessions: [{ t, m: 25, h: "hours" }, { t, m: 20, h: "hours" }] }), { kind: "focus", line: "45 min focus" });
  assert.equal(L.proofOf({ id: "hours", day: d, sessions: [{ t, m: 3, h: "hours" }] }), null);
  assert.equal(L.proofOf({ id: "hours", day: d, events: [{ t, k: "lesson" }] }).kind, "lesson");
  assert.equal(L.proofOf({ id: "workout", name: "Workout", day: d, events: [{ t, k: "lesson" }] }), null);
  assert.equal(L.proofOf({ id: "c:1", name: "Read 10 pages", day: d, events: [{ t, k: "review" }] }).kind, "lesson");
  assert.equal(L.proofOf({ id: "workout", day: d, pin: "5k in the rain" }).kind, "line");
});

test("energy, handoffs and bookmarks", () => {
  assert.equal(L.energyToday({ day: k(0), mode: "low" }, k(0)), "low"); assert.equal(L.energyToday({ day: k(1), mode: "low" }, k(0)), "");
  const rows = [{ id: "a", done: false }, { id: "b", done: false }, { id: "c", done: true }];
  assert.deepEqual(L.energyOrder(rows, "low", (r) => r.id === "b").map((r) => r.id), ["b", "a", "c"]);
  assert.deepEqual(L.energyOrder(rows, "high", () => true).map((r) => r.id), ["a", "b", "c"]);
  const h = L.cleanHandoff("  open the methods doc  ", "Dissertation", now);
  assert.equal(h.text, "open the methods doc"); assert.equal(L.handoffDue(h, now + 3600e3), false); assert.equal(L.handoffDue(h, now + 3 * 3600e3), true);
  assert.equal(L.cleanHandoff(" "), null);
  assert.deepEqual(L.cleanMark("exam"), { kind: "exam", label: "Exam" }); assert.equal(L.cleanMark("other"), null); assert.equal(L.cleanMark("nope"), null);
});

test("flow: energy suggestions, stale tasks, closing time, capsules, postcards", () => {
  assert.equal(L.suggestEnergy({ tags: ["poorsleep"] }).mode, "low"); assert.match(L.suggestEnergy({ busy: 330 }).why, /5h 30m/);
  assert.equal(L.suggestEnergy({ tags: ["travel"], busy: 120 }), null);
  const today = k(0), tasks = [{ id: "a", text: "Old", day: k(4), done: false }, { id: "b", text: "New", day: k(1), done: false }, { id: "c", text: "Done", day: k(3), done: true }, { id: "d", text: "Ancient", day: k(30), done: false }];
  const st = L.staleTasks(tasks, today); assert.deepEqual(st.map((t) => [t.id, t.age]), [["a", 4], ["b", 1]]);
  const br = L.bringTask(tasks, "a", today, "Open the doc"); const a = br.find((t) => t.id === "a"); assert.equal(a.day, today); assert.equal(a.from, k(4)); assert.equal(a.text, "Open the doc");
  assert.equal(L.staleTasks(br, today).length, 1); assert.equal(L.staleTasks(L.bringTask(br, "a", k(-1)), k(-1)).length, 1);
  const pr = [{ id: "p1", name: "Diss", milestones: [], days: {} }], mv = L.taskToMilestone(pr, tasks, "a", "p1");
  assert.equal(mv.projects[0].milestones[0].text, "Old"); assert.equal(mv.tasks.some((t) => t.id === "a"), false); assert.equal(L.taskToMilestone(pr, tasks, "zz", "p1"), null);
  assert.equal(L.closingTime({ perfect: true }), true); assert.equal(L.closingTime({ energy: "low", done: 1 }), true); assert.equal(L.closingTime({ energy: "steady", done: 2 }), false);
  const cap = L.capsuleOf({ project: { id: "p1", days: { [k(1)]: "Wrote the abstract" }, milestones: [{ text: "Lit review", doneDay: k(1) }] }, day: k(1), tasks: [{ text: "Email tutor", done: true, doneDay: k(1), project: "p1" }, { text: "Other", done: true, doneDay: k(1), project: "p2" }], sessions: [{ t: T(k(1), 10), m: 25 }], proofs: ["Study hours: 25 min focus"] });
  assert.deepEqual(cap.items.map((x) => x[0]), ["pencil", "flag", "checklist", "clock", "check"]); assert.equal(L.capsuleOf({ day: k(2) }).empty, true);
  const pc = L.postcardDays(k(3), k(0), (d) => (d === k(1) ? 3 : 0), { mark: k(2) }); assert.equal(pc.length, 4); assert.equal(pc[2].lvl, 3); assert.equal(pc[1].mark, true);
});

test("overview: focus volume, area paths, insight days, the day's pulse", () => {
  const ss = [{ t: T(k(0), 10), m: 30 }, { t: T(k(1), 10), m: 60 }, { t: T(k(8), 10), m: 45 }];
  const f = L.focusSeries(ss, { days: 7, now }); assert.equal(f.pts.length, 7); assert.equal(f.total, 90); assert.equal(f.prev, 45); assert.equal(f.delta, 100);
  assert.equal(L.focusSeries([], { now }).delta, null);
  const a = L.areaPath([0, 30, 60], 300, 80); assert.match(a.line, /^M0\.0,76\.0 C/); assert.match(a.fill, /Z$/); assert.equal(L.areaPath([]).line, "");
  const ctx = { [k(3)]: ["poorsleep"], [k(5)]: ["poorsleep"] }, vals = new Map([[k(2), 1]]);
  const d = L.insightDays({ lead: "poorsleep", ctx, values: vals, now }); assert.deepEqual([...d.after].sort(), [k(4), k(2)].sort()); assert.deepEqual([...d.hit], [k(2)]);
  const sl = new Map([[k(1), 8.5], [k(2), 6]]); assert.deepEqual([...L.insightDays({ lead: "sleep8", sleep: sl, values: new Map([[k(1), 1]]), now }).hit], [k(1)]);
  assert.equal(L.dayPulse({ hour: 8, done: 0, total: 3, left: ["Study hours"], streak: 12 }), "Morning: 3 to go, start with study hours.", "a long run is never held over the morning");
  assert.doesNotMatch(L.dayPulse({ hour: 20, done: 1, total: 3, streak: 12 }), /streak|keep/i);
  assert.match(L.dayPulse({ hour: 20, done: 1, total: 3, todayIn: true }), /2 left/); assert.match(L.dayPulse({ perfect: true, total: 3, done: 3 }), /All 3 in/); assert.equal(L.dayPulse({ total: 0 }), "");
});

test("ease round: rolling consistency, calendar finds, focus friction", () => {
  const share = (d) => (d >= k(30) ? 0.8 : d >= k(60) ? 0.5 : null);
  assert.deepEqual(L.rollingConsistency(share, { now }), { pct: 80, prev: 50, delta: 30 });
  assert.equal(L.rollingConsistency(() => null, { now }), null);
  assert.deepEqual(L.rollingConsistency((d) => (d >= k(30) ? 1 : null), { now }), { pct: 100, prev: null, delta: null });
  const at = (h) => now - 10 * 3600e3 + h * 3600e3;
  const ev = [{ title: "Gym with Sam", start: at(0), end: at(1) }, { title: "Revision: maths", start: at(2), end: at(4.2) }, { title: "Gymnastics later", start: now + 3600e3, end: now + 7200e3 }];
  const hs = [{ id: "workout", name: "Workout", options: [[1, "Done"]] }, { id: "hours", name: "Study hours", unit: "hour", options: [[1, "1h"], [2, "2h"], [3, "3h"]] }, { id: "cry", name: "Cry", sensitive: true, options: [[1, "y"]] }, { id: "water", name: "Water", options: [[1, "1"]] }];
  const f = L.calendarFinds(hs, ev, { now });
  assert.deepEqual(f.map((x) => [x.id, x.value]), [["workout", 1], ["hours", 2]]);
  assert.equal(L.calendarFinds([{ ...hs[0], done: true }], ev, { now }).length, 0);
  const ss = [...Array(4)].map((_, i) => ({ t: now - i * DAY, m: 25, pl: 25, ok: true })).concat([...Array(4)].map((_, i) => ({ t: now - i * DAY, m: i ? 20 : 50, pl: 50 })));
  const fr = L.focusFriction(ss, { now });
  assert.deepEqual(fr.rows.map((r) => [r.pl, r.rate]), [[25, 100], [50, 25]]); assert.match(fr.line, /Try two 25s/);
  assert.equal(L.focusFriction([{ t: now, m: 25 }], { now }), null);
});
