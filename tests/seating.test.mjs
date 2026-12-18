import { test } from "node:test";
import assert from "node:assert/strict";
import { slots, isDesk, tidy, randomise, groupsOf, seatingCsv } from "../kit/data/seating.js";

const rng = (seed = 3) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const room = (o = {}) => ({ cols: 6, rows: 3, layout: "rows", table_size: 4, blocked: [], seats: [], ...o });

test("desks follow the layout: every cell, pairs with an aisle, tables with gaps, and switched-off cells", () => {
  assert.equal(slots(room()).length, 18);
  assert.equal(slots(room({ layout: "pairs", cols: 6 })).length, 12, "pairs: columns 3 and 6 are aisles");
  assert.deepEqual(slots(room({ layout: "pairs", cols: 3, rows: 1 })).map((s) => [s.x, s.table]), [[0, "0:0"], [1, "0:0"]]);
  const t4 = slots(room({ layout: "tables", table_size: 4, cols: 5, rows: 5 }));
  assert.equal(t4.length, 16, "four 2 by 2 tables"); assert.equal(new Set(t4.map((s) => s.table)).size, 4); assert.ok(!isDesk(room({ layout: "tables", cols: 5, rows: 5 }), 2, 0), "a gap between tables");
  assert.equal(slots(room({ layout: "tables", table_size: 3, cols: 4, rows: 1 })).length, 3); assert.equal(slots(room({ layout: "tables", table_size: 6, cols: 3, rows: 2 })).length, 6);
  assert.equal(slots(room({ blocked: [[0, 0], [5, 2]] })).length, 16, "a pillar and a corner");
});

test("changing the room drops seats that no longer exist, and nobody sits twice", () => {
  const p = room({ seats: [{ id: "a", x: 0, y: 0 }, { id: "b", x: 9, y: 0 }, { id: "c", x: 0, y: 0 }, { id: "a", x: 1, y: 1 }, { id: "d", x: 2, y: 0 }], layout: "pairs" });
  assert.deepEqual(tidy(p).map((s) => s.id), ["a"], "off the grid, a taken desk, a second seat for the same student, and an aisle are all dropped");
});

test("random seating keeps pinned students where they are and fills the rest, counting those who don't fit", () => {
  const students = Array.from({ length: 10 }, (_, i) => ({ id: `s${i}`, nick: `N${i}` }));
  const p = room({ cols: 4, rows: 3, seats: [{ id: "s0", x: 0, y: 0, pin: true }, { id: "s1", x: 1, y: 0 }] });
  const r = randomise(p, students, rng(5)); assert.equal(r.left, 0); assert.equal(r.seats.length, 10);
  assert.deepEqual(r.seats.find((s) => s.id === "s0"), { id: "s0", x: 0, y: 0, pin: true });
  assert.equal(new Set(r.seats.map((s) => `${s.x},${s.y}`)).size, 10, "no two on one desk"); assert.ok(r.seats.every((s) => isDesk(p, s.x, s.y)));
  const small = randomise(room({ cols: 2, rows: 2 }), students, rng(5)); assert.equal(small.seats.length, 4); assert.equal(small.left, 6);
  assert.notDeepEqual(randomise(p, students, rng(1)).seats, randomise(p, students, rng(2)).seats, "a different shuffle each time");
});

test("pairs and tables are listed for printing; the CSV has the seat, pin and note and is formula-safe", () => {
  const p = room({ layout: "pairs", cols: 3, rows: 2, seats: [{ id: "a", x: 0, y: 0 }, { id: "b", x: 1, y: 0, pin: true }, { id: "c", x: 0, y: 1 }] });
  const nicks = new Map([["a", "Ada"], ["b", "Bo"], ["c", "Cy"]]);
  assert.deepEqual(groupsOf(p, nicks), [{ name: "Pair 1", members: ["Ada", "Bo"] }, { name: "Pair 2", members: ["Cy"] }]);
  const csv = seatingCsv(p, [{ id: "a", nick: "Ada" }, { id: "b", nick: "=Bo", note: "front, glasses" }, { id: "z", nick: "Zed" }]).split("\r\n");
  assert.equal(csv[1], "Ada,1,1,,"); assert.equal(csv[2], `'=Bo,1,2,pinned,"front, glasses"`); assert.equal(csv[3], "Zed,,,,");
});
