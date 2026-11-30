// Scheduling a pathway into the plan (kit/ui/workflow.js schedulePathway): every step gets one block, however the
// saves go: a failed save is retried without duplicating the steps already saved, a block already in the plan (a save
// whose answer was lost, or another tab) is recorded rather than added again, and two runs at once add nothing twice.
// Also: a different account on this device doesn't see the last one's pathways.
import { test } from "node:test";
import assert from "node:assert/strict";

const mem = new Map();
globalThis.localStorage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
globalThis.sessionStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
const bus = new EventTarget();
globalThis.addEventListener = bus.addEventListener.bind(bus);
globalThis.removeEventListener = bus.removeEventListener.bind(bus);
globalThis.dispatchEvent = bus.dispatchEvent.bind(bus);

const { startPathway, schedulePathway, flows, bindPathways, clearPathways } = await import("../kit/ui/workflow.js");

/** a plan store; `fail` is how many saves throw before they start working, `delay` how long each save takes */
function fakeStore({ fail = 0, delay = 0 } = {}) {
  const blocks = [];
  return {
    blocks,
    async listBlocks(from, to) { return blocks.filter((b) => b.day >= from && b.day <= to); },
    async saveBlock(b) {
      if (delay) await new Promise((r) => setTimeout(r, delay));
      if (fail > 0) { fail--; throw new Error("offline"); }
      const saved = { id: `b${blocks.length + 1}`, done: false, ...b }; blocks.push(saved); return saved;
    },
  };
}
const ctx = { lesson: "l1", lessonTitle: "Cells", coursePath: "/c/", app: "/app.html" };
const fresh = () => { clearPathways(); return startPathway("master", ctx, { open: false }); };

test("a failed save is retried without duplicating the steps already in the plan", async () => {
  const f = fresh(), s = fakeStore();
  let calls = 0; const real = s.saveBlock;
  s.saveBlock = async (b) => { calls++; if (calls === 3) throw new Error("offline"); return real(b); };
  await schedulePathway(f, async () => s);
  assert.equal(s.blocks.length, 2, "two saved before the failure");
  assert.equal(flows()[0].scheduled, undefined, "not marked scheduled");
  assert.deepEqual(flows()[0].holding, {}, "the failed step's reservation is released");
  await schedulePathway(flows()[0], async () => s);
  assert.equal(s.blocks.length, 5, "one block for each of the five steps");
  assert.equal(new Set(s.blocks.map((b) => b.title)).size, 5);
  assert.ok(flows()[0].scheduled);
  assert.equal(flows()[0].booked.length, 5);
});

test("a block already in the plan is recorded, not added again", async () => {
  const f = fresh(), s = fakeStore();
  await schedulePathway(f, async () => s);
  // the bookings are lost (say, the tab closed before they were written): scheduling again adds no copies
  const all = flows(); all[0] = { ...all[0], booked: [], scheduled: undefined }; localStorage.setItem("gradify.flows", JSON.stringify(all));
  await schedulePathway(flows()[0], async () => s);
  assert.equal(s.blocks.length, 5);
  assert.equal(flows()[0].booked.length, 5);
});

test("two runs at once add each step once", async () => {
  const f = fresh(), s = fakeStore({ delay: 5 });
  await Promise.all([schedulePathway(f, async () => s), schedulePathway({ ...f }, async () => s)]);
  assert.equal(s.blocks.length, 5);
});

test("a different account on this device doesn't see the last one's pathways", () => {
  fresh();
  bindPathways("user-a");
  assert.equal(flows().length, 1, "the same account keeps them");
  bindPathways("user-a");
  assert.equal(flows().length, 1);
  bindPathways("user-b");
  assert.equal(flows().length, 0, "another account starts clean");
  startPathway("quick", ctx, { open: false });
  bindPathways(null);
  assert.equal(flows().length, 0, "signed out (an expired session) starts clean too");
});
