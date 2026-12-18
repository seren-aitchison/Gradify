// Teacher classes on the client: the teacher's CSV, per-task stats, and the screens escaping everything a student can type.
import { test } from "node:test";
import assert from "node:assert/strict";
import { dashboardCsv, taskStats, shuffle, teacher, student, taskState, needsAttention, sees, tagStats, trend, isExcused, parseRoster, summaryHtml } from "../kit/data/classes.js";

const d = { students: [{ id: "s1", nick: "Ada" }, { id: "s2", nick: "=HYPERLINK(\"x\")" }, { id: "s3", nick: "Bo, Jr" }], tasks: [{ id: "t1", title: "Cells" }, { id: "t2", title: "DNA" }],
  results: [{ task: "t1", student: "s1", score: 4, total: 5 }, { task: "t1", student: "s3", score: 2, total: 5 }, { task: "t2", student: "s1", score: 5, total: 5 }] };

test("the CSV: a row per student, a column per task, blanks when not done, nothing that runs as a formula", () => {
  const lines = dashboardCsv(d).split("\r\n");
  assert.equal(lines[0], "Student,Group,Cells,DNA"); assert.equal(lines[1], "Ada,,4/5,5/5");
  assert.ok(lines[2].startsWith(`"'=HYPERLINK(""x"")"`) || lines[2].startsWith("'=HYPERLINK"), "a formula-looking nickname is defused"); assert.ok(lines[2].endsWith(",,,"));
  assert.equal(lines[3], `"Bo, Jr",,2/5,`);
});

test("task stats: how many have done it and the average score of those who have", () => {
  assert.deepEqual(taskStats(d), [{ id: "t1", done: 2, of: 3, avg: 60 }, { id: "t2", done: 1, of: 3, avg: 100 }]);
  assert.deepEqual(taskStats({ tasks: [{ id: "x" }], students: [], results: [] }), [{ id: "x", done: 0, of: 0, avg: null }]);
});

test("shuffling keeps every card and doesn't change the original", () => {
  const cards = [1, 2, 3, 4, 5, 6].map((n) => ({ front: `f${n}`, back: `b${n}` })), s = shuffle(cards);
  assert.equal(s.length, 6); assert.deepEqual([...s].sort((a, b) => a.front.localeCompare(b.front)), cards); assert.equal(cards[0].front, "f1");
});

test("the calls go to the named functions, and say 'offline' without an online store", async () => {
  const calls = []; const store = { mode: "cloud", db: { rpc: async (name, args) => { calls.push([name, args]); return { data: { ok: true }, error: null }; } } };
  await teacher(store).assign("c1", "Cells", [{ front: "a", back: "b", id: "x" }], ""); await student(store.db).submit("tok", "t1", 3, 5, [1]);
  assert.deepEqual(calls[0], ["class_assign", { p_class: "c1", p_title: "Cells", p_cards: [{ front: "a", back: "b" }], p_due: null }]);
  assert.deepEqual(calls[1], ["class_submit_v3", { p_token: "tok", p_task: "t1", p_score: 3, p_total: 5, p_missed: [1], p_seconds: null }]);
  assert.equal((await teacher({ mode: "local" }).create("x")).reason, "offline");
});

test("the student screens show typed text as text", async () => {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM("<!doctype html><div id='v'></div>", { url: "https://getgradify.com/app.html" });
  Object.assign(globalThis, { window: dom.window, document: dom.window.document, location: dom.window.location, localStorage: dom.window.localStorage });
  const { drawTasks } = await import("../kit/app/class-views.js"), evil = `<img src=x onerror="alert(1)">`, v = document.getElementById("v");
  drawTasks(v, {}, "tok", { ok: true, nick: evil, class: evil, tasks: [{ id: "t1", title: evil, due: "2027-01-01", cards: [{ front: evil, back: evil }, {}, {}], result: { score: 1, total: 3 } }] });
  assert.equal(v.querySelectorAll("img, [onerror]").length, 0); assert.ok(v.textContent.includes(evil)); assert.equal(v.querySelectorAll("[data-task]").length, 1);
});

test("task states and who needs a word", () => {
  const today = "2027-01-10";
  assert.equal(taskState({ result: { score: 1, total: 2 } }, today), "done"); assert.equal(taskState({}, today), "open"); assert.equal(taskState({ due: "2027-01-09" }, today), "overdue");
  assert.equal(taskState({ due: "2027-01-12" }, today), "soon"); assert.equal(taskState({ due: "2027-02-01" }, today), "open"); assert.equal(taskState({ due: "2027-01-10" }, today), "soon", "due today is due soon, not overdue");
  const d = { students: [{ id: "a", nick: "Ada" }, { id: "b", nick: "Bo" }, { id: "c", nick: "Cy" }], tasks: [{ id: "t", due: "2027-01-05" }, { id: "u", due: null }],
    results: [{ task: "t", student: "a", score: 5, total: 5 }, { task: "u", student: "a", score: 5, total: 5 }, { task: "t", student: "c", score: 1, total: 5 }, { task: "u", student: "c", score: 2, total: 5 }] };
  assert.deepEqual(needsAttention(d, today), [{ id: "b", nick: "Bo", why: "1 task overdue" }, { id: "c", nick: "Cy", why: "averaging 30%" }]);
});

test("a task for one group is only counted for that group", () => {
  const g = { students: [{ id: "a", nick: "A", group: "Set 2" }, { id: "b", nick: "B" }], tasks: [{ id: "t", group: "Set 2", due: "2020-01-01" }], results: [] };
  assert.deepEqual(taskStats(g), [{ id: "t", done: 0, of: 1, avg: null }]);
  assert.deepEqual(needsAttention(g, "2027-01-10").map((x) => x.nick), ["A"], "B was never set it, so is not overdue");
});

test("one-student tasks and extensions are respected when finding who needs a word", () => {
  const g = { students: [{ id: "a", nick: "A" }, { id: "b", nick: "B" }], tasks: [{ id: "t", only: "a", due: "2020-01-01" }, { id: "u", due: "2020-01-01" }], results: [], extensions: [{ task: "u", student: "b", due: "2099-01-01" }] };
  assert.equal(sees(g.students[0], g.tasks[0]), true); assert.equal(sees(g.students[1], g.tasks[0]), false);
  assert.deepEqual(needsAttention(g, "2027-01-10"), [{ id: "a", nick: "A", why: "2 tasks overdue" }], "B has more time on u and was never set t");
});

test("tag averages, weakest first", () => {
  const d = { tasks: [{ id: "a", tags: ["Cells", "AQA 4.1"] }, { id: "b", tags: ["Cells"] }, { id: "c", tags: ["Forces"] }], results: [{ task: "a", score: 1, total: 2 }, { task: "b", score: 2, total: 2 }] };
  assert.deepEqual(tagStats(d), [{ tag: "AQA 4.1", tasks: 1, done: 1, avg: 50 }, { tag: "Cells", tasks: 2, done: 2, avg: 75 }, { tag: "Forces", tasks: 1, done: 0, avg: null }]);
});
test("trend: direction, and minutes only from attempts that were timed", () => {
  const at = (n, score, seconds) => ({ score, total: 10, seconds, at: `2027-01-0${n}` });
  const up = trend([{ attempts: [at(1, 3, 60), at(2, 4, 60), at(3, 7, 120), at(4, 9, null)] }]);
  assert.deepEqual(up.pcts, [30, 40, 70, 90]); assert.equal(up.dir, "up"); assert.equal(up.minutes, 4); assert.equal(up.timed, 3);
  assert.equal(trend([{ attempts: [at(1, 9, 1), at(2, 8, 1), at(3, 4, 1), at(4, 3, 1)] }]).dir, "down");
  assert.equal(trend([{ attempts: [at(1, 5, 1), at(2, 6, 1)] }]).dir, "steady", "too few attempts to call it");
  assert.equal(trend([]).attempts, 0);
});
test("excused students are left out of counts and of who needs a word", () => {
  const d = { students: [{ id: "a", nick: "A" }, { id: "b", nick: "B" }], tasks: [{ id: "t", due: "2020-01-01" }], results: [], excused: [{ task: "t", student: "a" }] };
  assert.equal(isExcused(d, d.tasks[0], d.students[0]), true); assert.deepEqual(taskStats(d), [{ id: "t", done: 0, of: 1, avg: null }]);
  assert.deepEqual(needsAttention(d, "2027-01-10").map((x) => x.nick), ["B"]);
});

test("a register: first column, no header, no repeats, no quotes", () => {
  assert.deepEqual(parseRoster("Name\nAda Lovelace\n\"Smith, Bo\",Y10\nCy\tSet 2\nada lovelace\n  \nDee"), ["Ada Lovelace", "Smith, Bo", "Cy", "Dee"]);
  assert.deepEqual(parseRoster(""), []); assert.equal(parseRoster(Array.from({ length: 200 }, (_, i) => `P${i}`).join("\n")).length, 80);
});
test("the parents' summary carries scores and comments, escaped, and never a token", () => {
  const r = { nick: "<b>Ada</b>", class: "Bio", tasks: [{ title: "Cells", due: "2020-01-01", tags: ["AQA 4.1"], result: { score: 4, total: 5 }, mark: "B", comment: "Good <script>", missed: [{ front: "Mitosis" }], attempts: [] }, { title: "DNA", due: "2020-01-02", result: null, attempts: [] }, { title: "Ex", excused: true, attempts: [] }], token: "secret" };
  const h = summaryHtml(r, { today: "2027-01-01" });
  assert.match(h, /&lt;b&gt;Ada/); assert.ok(!h.includes("<script>")); assert.match(h, /4\/5 \(B\)/); assert.match(h, /Not done \(late\)/); assert.match(h, /Excused/); assert.match(h, /average <b>80%<\/b>/); assert.match(h, /Mitosis/); assert.ok(!h.includes("secret"));
});

test("a finish too quick to have read the questions is flagged for a look", async () => {
  const { fastFinish } = await import("../kit/data/classes.js");
  assert.equal(fastFinish({ mode: "cards", cards: 20 }, { seconds: 15 }), true);
  assert.equal(fastFinish({ mode: "cards", cards: 20 }, { seconds: 90 }), false);
  assert.equal(fastFinish({ mode: "cards", cards: 20 }, { seconds: null }), false, "no timing, no flag");
  assert.equal(fastFinish({ mode: "link", cards: 0 }, { seconds: 1 }), false);
});

test("days of work: a plain count of the last seven days, with no chain to break", async () => {
  const { activeDays } = await import("../kit/data/classes.js");
  assert.equal(activeDays([], "2027-01-10"), 0);
  assert.equal(activeDays(["2027-01-10", "2027-01-08", "2027-01-04"], "2027-01-10"), 3);
  assert.equal(activeDays(["2027-01-03", "2026-12-01"], "2027-01-10"), 0, "older than a week doesn't count");
  assert.equal(activeDays(["2027-01-04", "2027-01-04"], "2027-01-10"), 1);
});

test("pasted paper answers are matched to nicknames; the marking summary counts marks, bands and weakest criteria", async () => {
  const { parseAnswers, markingSummary } = await import("../kit/data/classes.js");
  const roster = [{ id: "a", nick: "Ada" }, { id: "b", nick: "Bo Z" }];
  const r = parseAnswers("Ada: Water moves\nacross.\n\nbo z: Through a membrane\n\nZed: who?\n\nno colon here", roster);
  assert.deepEqual(r.matched, [{ student: "a", text: "Water moves\nacross." }, { student: "b", text: "Through a membrane" }]); assert.deepEqual(r.unmatched, ["Zed"]);
  const w = { marks: 4, answers: [{ mark: 4, ai_criteria: [{ criterion: "A", marks_earned: 2, marks_available: 2 }, { criterion: "B", marks_earned: 0, marks_available: 2 }] }, { mark: 1, ai_criteria: [{ criterion: "A", marks_earned: 1, marks_available: 2 }, { criterion: "B", marks_earned: 0, marks_available: 2 }] }, { mark: null }, { mark: 0 }] };
  const s = markingSummary(w);
  assert.equal(s.answered, 4); assert.equal(s.marked, 3); assert.equal(s.avg, 42); assert.deepEqual(s.bands, [2, 0, 0, 1]);
  assert.deepEqual(s.criteria.map((c) => [c.criterion, c.pct]), [["B", 0], ["A", 75]], "weakest first");
});

test("reminders: plain sentences, working hours, and a calendar file with a day-before alert", async () => {
  const { reminderLines, reminderHour, tasksIcs } = await import("../kit/data/classes.js");
  const l = reminderLines([{ kind: "marking", classId: "c", class: "9A", task: "Osmosis", count: 1 }, { kind: "questions", classId: "c", class: "9A", count: 3 }, { kind: "due", classId: "c", class: "9A", task: "Cells", due: new Date(Date.now() + 864e5).toISOString().slice(0, 10), done: 1, of: 4 }]);
  assert.equal(l[0].text, "1 written answer to mark in 9A: Osmosis"); assert.equal(l[1].text, "3 questions from students in 9A"); assert.match(l[2].text, /Cells \(9A\) is due (tomorrow|today): 1 of 4 have done it/);
  assert.equal(reminderHour(new Date(2027, 0, 6, 9)), true); assert.equal(reminderHour(new Date(2027, 0, 6, 20)), false); assert.equal(reminderHour(new Date(2027, 0, 9, 9)), false, "not at weekends");
  const ics = tasksIcs([{ id: "a-1", title: "Cells, part 1", due: "2027-02-03" }, { id: "b", title: "Done", due: "2027-02-04", result: { score: 1 } }, { id: "c", title: "No date" }], { name: "9A" });
  assert.match(ics, /^BEGIN:VCALENDAR/); assert.match(ics, /DTSTART;VALUE=DATE:20270203/); assert.match(ics, /DTEND;VALUE=DATE:20270204/); assert.match(ics, /SUMMARY:Due: Cells\\, part 1/); assert.match(ics, /TRIGGER:-PT15H/);
  assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 1, "finished and undated tasks are left out");
});
