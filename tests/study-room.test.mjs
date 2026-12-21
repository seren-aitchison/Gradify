import { test } from "node:test";
import assert from "node:assert/strict";
import { Room, symbolFor, MAX_MEMBERS, STALE_MS } from "../kit/live/room.js";
import { memoryHub } from "../kit/live/net.js";

const settle = () => new Promise((r) => setTimeout(r, 5));
const make = (hub, id, clock) => new Room({ transport: hub.transport(), id, now: () => clock.t, timers: { setInterval: () => 0, clearInterval() {} } });

test("people in a room see each other as symbols, with focus or break, and nothing else", async () => {
  const hub = memoryHub(), clock = { t: 1000 }, a = make(hub, "aaa", clock), b = make(hub, "bbb", clock);
  a.join(); b.join(); await settle(); b.beat(); a.beat(); await settle();
  assert.equal(a.members().length, 2); assert.equal(a.members()[0].you, true);
  b.setPhase("break"); await settle();
  assert.equal(a.members().find((m) => m.id === "bbb").phase, "break");
  for (const m of a.members()) assert.deepEqual(Object.keys(m).sort(), ["id", "joinedAt", "phase", "since", "symbol", "you", "at"].filter((k) => k in m).sort());
});
test("a symbol is stable; someone who goes quiet drops off; leaving removes you at once", async () => {
  assert.deepEqual(symbolFor("x1"), symbolFor("x1"));
  const hub = memoryHub(), clock = { t: 0 }, a = make(hub, "aaa", clock), b = make(hub, "bbb", clock);
  a.join(); b.join(); await settle(); b.beat(); await settle(); assert.equal(a.members().length, 2);
  clock.t += STALE_MS + 1; assert.equal(a.members().length, 1, "stale after 45 s without a heartbeat");
  b.beat(); await settle(); assert.equal(a.members().length, 2);
  b.leave(); await settle(); assert.equal(a.members().length, 1);
});
test("a room holds twelve; later arrivals are told it is full, and junk messages are ignored", async () => {
  const hub = memoryHub(), clock = { t: 0 }, rooms = [];
  for (let i = 0; i < MAX_MEMBERS + 1; i++) { clock.t += 10; const r = make(hub, `m${String(i).padStart(2, "0")}`, clock); rooms.push(r); r.join(); await settle(); }
  for (const r of rooms) r.beat(); await settle();
  assert.equal(rooms[0].full(), false); assert.equal(rooms[MAX_MEMBERS].full(), true);
  rooms[0].hear({ k: "hb", id: "x".repeat(99), phase: "focus" }); rooms[0].hear({ k: "hb", id: "ok", phase: "dancing" }); rooms[0].hear(null);
  assert.equal(rooms[0].members().length, MAX_MEMBERS + 1);
});
