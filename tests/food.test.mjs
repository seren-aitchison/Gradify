import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanGoal, ringShare, entryFrom, addEntry, removeEntry, entriesOn, dayTotals, daysLogged, mealAt, MAX_ENTRIES } from "../kit/sport/food.js";

const at = new Date(2026, 11, 22, 13, 0).getTime();
test("an entry needs a name or a photo; numbers are optional and bounded", () => {
  assert.equal(entryFrom({}), null);
  const e = entryFrom({ name: "  Chicken   wrap ", kcal: "480", protein: "32", at }); assert.equal(e.name, "Chicken wrap"); assert.equal(e.kcal, 480); assert.equal(e.meal, "lunch");
  assert.equal(entryFrom({ name: "x", kcal: "99999", at }).kcal, null); assert.equal(entryFrom({ name: "x", kcal: "abc", at }).kcal, null);
  assert.equal(entryFrom({ photo: "data:image/jpeg;base64,AAAA", at }).name, "Photo"); assert.equal(entryFrom({ name: "x", photo: "http://evil/x.jpg", at }).photo, null);
});
test("a day's totals come only from the numbers you typed", () => {
  let log = []; for (const e of [entryFrom({ name: "Porridge", kcal: 300, at }), entryFrom({ name: "Apple", at: at + 1 }), entryFrom({ name: "Rice", kcal: 400, protein: 10, at: at + 2 })]) log = addEntry(log, e);
  assert.deepEqual(dayTotals(log, at), { meals: 3, kcal: 700, protein: 10, carbs: null, fat: null, kcalLogged: 2 });
  assert.deepEqual(dayTotals([], at), { meals: 0, kcal: null, protein: null, carbs: null, fat: null, kcalLogged: 0 });
});
test("removing, other days, the cap and a plain day count", () => {
  let log = addEntry([], entryFrom({ name: "a", at })); const id = log[0].id;
  assert.equal(removeEntry(log, id).length, 0); assert.equal(entriesOn(log, at + 864e5).length, 0);
  for (let i = 0; i < MAX_ENTRIES + 5; i++) log = addEntry(log, entryFrom({ name: `m${i}`, at: at + i }));
  assert.equal(log.length, MAX_ENTRIES); assert.equal(daysLogged(log, { now: at + 1e4 }), 1); assert.equal(mealAt(8), "breakfast"); assert.equal(mealAt(19), "dinner");
});
test("the goal is optional and set by you; the ring fills and stops at full", () => {
  assert.equal(cleanGoal("2000"), 2000); assert.equal(cleanGoal("5"), 0); assert.equal(cleanGoal(""), 0);
  assert.equal(ringShare(500, 2000), 0.25); assert.equal(ringShare(3000, 2000), 1); assert.equal(ringShare(500, 0), 0); assert.equal(ringShare(null, 2000), 0);
});
