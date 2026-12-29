// NEWS2 scoring (Royal College of Physicians, 2017): every band edge on the chart, the scale 2 rules and the response bands.
import { test } from "node:test";
import assert from "node:assert/strict";
import { news2 } from "../assets/tools-plan.js";

const normal = { rr: 16, spo2: 97, scale: "1", oxygen: "air", sbp: 120, hr: 70, acvpu: "A", temp: 37 };
const score = (o, part) => { const r = news2({ ...normal, ...o }); return part === undefined ? r : r.parts[part][2]; };

test("normal observations score 0, low risk, 12-hourly", () => {
  const r = score({}); assert.equal(r.total, 0); assert.equal(r.risk, "low"); assert.match(r.response, /12 hours/);
});
test("respiration rate bands", () => {
  for (const [v, p] of [[8, 3], [9, 1], [11, 1], [12, 0], [20, 0], [21, 2], [24, 2], [25, 3]]) assert.equal(score({ rr: v }, 0), p, `rr ${v}`);
});
test("SpO2 scale 1 bands", () => {
  for (const [v, p] of [[91, 3], [92, 2], [93, 2], [94, 1], [95, 1], [96, 0], [100, 0]]) assert.equal(score({ spo2: v }, 1), p, `spo2 ${v}`);
});
test("SpO2 scale 2: 88-92 scores 0, and 93+ scores only on oxygen", () => {
  for (const [v, p] of [[83, 3], [84, 2], [85, 2], [86, 1], [87, 1], [88, 0], [92, 0], [97, 0]]) assert.equal(score({ spo2: v, scale: "2" }, 1), p, `air ${v}`);
  for (const [v, p] of [[92, 0], [93, 1], [94, 1], [95, 2], [96, 2], [97, 3]]) assert.equal(score({ spo2: v, scale: "2", oxygen: "oxygen" }, 1), p, `oxygen ${v}`);
});
test("oxygen scores 2", () => { assert.equal(score({ oxygen: "oxygen", spo2: 98 }, 2), 2); });
test("systolic blood pressure bands", () => {
  for (const [v, p] of [[90, 3], [91, 2], [100, 2], [101, 1], [110, 1], [111, 0], [219, 0], [220, 3]]) assert.equal(score({ sbp: v }, 3), p, `sbp ${v}`);
});
test("pulse bands", () => {
  for (const [v, p] of [[40, 3], [41, 1], [50, 1], [51, 0], [90, 0], [91, 1], [110, 1], [111, 2], [130, 2], [131, 3]]) assert.equal(score({ hr: v }, 4), p, `hr ${v}`);
});
test("consciousness: anything but alert scores 3", () => {
  assert.equal(score({}, 5), 0); for (const c of "CVPU") assert.equal(score({ acvpu: c }, 5), 3, c);
});
test("temperature bands", () => {
  for (const [v, p] of [[35, 3], [35.1, 1], [36, 1], [36.1, 0], [38, 0], [38.1, 1], [39, 1], [39.1, 2]]) assert.equal(score({ temp: v }, 6), p, `temp ${v}`);
});
test("risk bands: single red score, 5-6 medium, 7+ high", () => {
  assert.equal(score({ acvpu: "C" }).risk, "low–medium");
  assert.equal(score({ rr: 22, hr: 112, temp: 38.5 }).total, 5); assert.equal(score({ rr: 22, hr: 112, temp: 38.5 }).risk, "medium");
  const hi = score({ rr: 22, spo2: 94, sbp: 105, hr: 112, temp: 38.6 }); assert.equal(hi.total, 7); assert.equal(hi.risk, "high"); assert.match(hi.response, /emergency/);
  assert.equal(score({ rr: 21 }).risk, "low");
});
test("a missing or impossible reading gives an error, not a score", () => {
  assert.match(news2({ ...normal, rr: "" }).error, /respiration rate/);
  assert.match(news2({ ...normal, spo2: 140 }).error, /SpO/);
});
