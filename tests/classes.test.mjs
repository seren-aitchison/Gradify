// Teacher classes on the client: the teacher's CSV, per-task stats, and the screens escaping everything a student can type.
import { test } from "node:test";
import assert from "node:assert/strict";
import { dashboardCsv, taskStats, shuffle, teacher, student, taskState, needsAttention, sees } from "../kit/data/classes.js";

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
  assert.deepEqual(calls[1], ["class_submit_v2", { p_token: "tok", p_task: "t1", p_score: 3, p_total: 5, p_missed: [1] }]);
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
