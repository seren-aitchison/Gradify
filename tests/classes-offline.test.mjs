// Classes without a connection (kit/data/classes-offline.js and the student/teacher wrappers in kit/data/classes.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { offlineStore, offlineNote } from "../kit/data/classes-offline.js";
import { student, teacher, netFail } from "../kit/data/classes.js";

const mem = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) }; };
const MINE = { ok: true, class: "9A", tasks: [{ id: "t1", title: "Cells", result: null }, { id: "t2", title: "Enzymes", result: null }] };

test("tasks are kept after a load and shown from the device when offline; finished work is queued and shown as done", () => {
  let now = 1_000_000; const off = offlineStore(mem(), () => now);
  assert.equal(off.load("tok"), null);
  off.save("tok", MINE); now += 5 * 60000;
  const c = off.load("tok"); assert.equal(c.offline, true); assert.equal(c.tasks.length, 2);
  assert.equal(off.queue({ kind: "submit", token: "tok", task: "t1", score: 4, total: 5, missed: [1], seconds: 30 }), true);
  assert.deepEqual(off.load("tok").tasks[0].result, { score: 4, total: 5 }); assert.equal(off.pending("tok"), 1);
  off.queue({ kind: "submit", token: "tok", task: "t1", score: 2, total: 5, missed: [], seconds: 9 }); assert.deepEqual(off.load("tok").tasks[0].result, { score: 4, total: 5 }, "a worse retry doesn't lower the shown score");
  assert.match(offlineNote({ ...off.load("tok"), pending: 2 }, now), /You're offline, so this is your list from 5 minutes ago\. 2 finished tasks are saved on this device/);
  assert.equal(offlineNote({ ok: true }), "");
});

test("the queue sends oldest first, stops at a network failure, drops refused items, and expires", async () => {
  let now = 0; const off = offlineStore(mem(), () => now);
  for (const t of ["a", "b", "c"]) off.queue({ kind: "submit", token: "tok", task: t, score: 1, total: 1, missed: [], seconds: 1 });
  off.queue({ kind: "submit", token: "other", task: "z", score: 1, total: 1, missed: [], seconds: 1 });
  const seen = []; let fail = true;
  assert.equal(await off.flush("tok", async (it) => { seen.push(it.task); if (it.task === "b" && fail) return { ok: false, reason: "error" }; if (it.task === "c") return { ok: false, reason: "marked" }; return { ok: true }; }), 1);
  assert.deepEqual(seen, ["a", "b"]); assert.equal(off.pending("tok"), 2, "b and c wait; a was sent");
  fail = false; assert.equal(await off.flush("tok", async (it) => { seen.push(it.task); return it.task === "c" ? { ok: false, reason: "marked" } : { ok: true }; }), 1);
  assert.equal(off.pending("tok"), 0, "a refused item is dropped, not retried forever"); assert.equal(off.pending("other"), 1, "another student's work is untouched");
  off.queue({ kind: "written", token: "tok", task: "w", text: "x" }); now += 15 * 864e5; assert.equal(off.pending("tok"), 0, "two weeks later it has expired");
});

test("the queue is capped and survives full storage", () => {
  const off = offlineStore(mem(), () => 1); for (let i = 0; i < 50; i++) assert.equal(off.queue({ kind: "submit", token: "t", task: `x${i}`, score: 1, total: 1, missed: [], seconds: 1 }), true);
  assert.equal(off.queue({ kind: "submit", token: "t", task: "extra", score: 1, total: 1, missed: [], seconds: 1 }), false);
  const full = offlineStore({ getItem: () => null, setItem: () => { throw new Error("quota"); }, removeItem() {} }, () => 1);
  assert.equal(full.queue({ kind: "submit", token: "t", task: "x", score: 1, total: 1 }), false); full.save("t", MINE);
});

test("the student wrapper: online passes through, a network failure queues, a real refusal does not", async () => {
  const calls = []; let mode = "online";
  const client = { rpc: async (name, args) => { calls.push(name); if (mode === "offline") return { data: null, error: { message: "Failed to fetch" } }; if (mode === "refuse") return { data: { ok: false, reason: "marked" }, error: null }; return { data: name === "class_mine" ? MINE : { ok: true }, error: null }; } };
  const st = mem(), api = student(client, offlineStore(st));
  assert.equal((await api.mine("tok")).ok, true);
  mode = "offline"; const m = await api.mine("tok"); assert.equal(m.offline, true); assert.equal(m.tasks.length, 2);
  const r = await api.submit("tok", "t1", 3, 4, [0], 20); assert.deepEqual(r, { ok: true, queued: true }); assert.equal((await api.mine("tok")).pending, 1);
  assert.equal((await api.submitWritten("tok", "t2", "my answer")).queued, true);
  mode = "online"; calls.length = 0; const back = await api.mine("tok"); assert.equal(back.offline, undefined); assert.deepEqual(calls.slice(0, 2), ["class_submit_v3", "class_submit_written"], "saved work is sent first, in order");
  assert.equal((await api.mine("tok")).pending, undefined);
  mode = "refuse"; assert.deepEqual(await api.submit("tok", "t1", 1, 1), { ok: false, reason: "marked" }, "a refusal is shown, not queued");
  assert.equal(netFail({ reason: "error", error: "TypeError: Failed to fetch" }), true); assert.equal(netFail({ reason: "error", error: "permission denied" }), false);
  mode = "offline"; assert.equal((await student(client, offlineStore(mem())).mine("nobody")).ok, false, "no saved copy: the failure is reported");
});

test("the teacher's last view of a class can be read offline", async () => {
  let up = true; const store = { mode: "cloud", db: { rpc: async () => (up ? { data: { ok: true, name: "9A", role: "owner" }, error: null } : { data: null, error: { message: "Failed to fetch" } }) } };
  const api = teacher(store, offlineStore(mem())); assert.equal((await api.dashboard("c1")).name, "9A"); up = false;
  const d = await api.dashboard("c1"); assert.equal(d.offline, true); assert.equal(d.name, "9A"); assert.equal((await api.dashboard("never-seen")).ok, false);
});

test("the service worker keeps the class screens so they open offline", () => {
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8"), shell = sw.match(/const SHELL = \[([\s\S]*?)\n\];/)[1];
  for (const f of ["kit/app/class-views.js", "kit/data/classes.js", "kit/data/classes-offline.js", "kit/app/seating-view.js", "kit/live/game.js"]) assert.ok(shell.includes(`"${f}"`), `${f} is in the offline list`);
});
