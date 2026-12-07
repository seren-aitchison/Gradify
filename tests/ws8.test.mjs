import { test } from "node:test";
import assert from "node:assert/strict";
import { ws8Pages, WS8 } from "../scripts/seo/ws8.mjs";
import { AR } from "../assets/tools-plan.js";
import { exact, Phi as browserPhi, invPhi } from "../assets/reference.js";

const { ELEMENTS, ANGLES, Phi } = WS8;

test("118 elements in order with unique symbols and CIAAW 2024 weights", () => {
  assert.equal(ELEMENTS.length, 118);
  ELEMENTS.forEach((e, i) => assert.equal(e.z, i + 1));
  assert.equal(new Set(ELEMENTS.map((e) => e.sym)).size, 118);
  const by = Object.fromEntries(ELEMENTS.map((e) => [e.sym, e]));
  assert.equal(by.H.ar, "1.0080"); assert.equal(by.C.ar, "12.011"); assert.equal(by.Cl.ar, "35.45"); assert.equal(by.Fe.ar, "55.845"); assert.equal(by.Tc.ar, null); assert.equal(by.Og.name, "Oganesson");
});

test("the rounded data-sheet values the calculators use agree with the full weights", () => {
  const by = Object.fromEntries(ELEMENTS.map((e) => [e.sym, Number(e.ar)]));
  for (const [sym, v] of Object.entries(AR)) assert.ok(Math.abs(by[sym] - v) <= 0.55, `${sym}: ${v} vs ${by[sym]}`);
});

test("every element has its own cell in the 18-column grid", () => {
  const page = ws8Pages().find((p) => p.path === "reference/periodic-table/index.html");
  const cells = [...page.body.matchAll(/grid-row:(\d+);grid-column:(\d+)" data-z/g)].map((m) => `${m[1]},${m[2]}`);
  assert.equal(cells.length, 118); assert.equal(new Set(cells).size, 118);
  for (const c of cells) { const [r, col] = c.split(",").map(Number); assert.ok(r >= 1 && r <= 10 && r !== 8 && col >= 1 && col <= 18, c); }
});

test("unit circle exact values match the decimals, in the table and in the explorer", () => {
  const val = (s) => (s === "undefined" ? NaN : Function(`return ${s.replace(/−/g, "-").replace(/√(\d)/g, "Math.sqrt($1)").replace(/π/g, "Math.PI").replace(/(\d)Math/g, "$1*Math")}`)());
  for (const [d, rad, c, s, t] of ANGLES) {
    const r = (d * Math.PI) / 180;
    assert.ok(Math.abs(val(rad) - r) < 1e-12, `${d} rad`);
    assert.ok(Math.abs(val(c) - Math.cos(r)) < 1e-12, `${d} cos`);
    assert.ok(Math.abs(val(s) - Math.sin(r)) < 1e-12, `${d} sin`);
    if (t === "undefined") assert.ok(Math.abs(Math.cos(r)) < 1e-12); else assert.ok(Math.abs(val(t) - Math.tan(r)) < 1e-9, `${d} tan`);
    if (d < 360) assert.deepEqual(exact(d), [c, s, t], `explorer ${d}`);
  }
});

test("z table values match published tables", () => {
  const known = { 0: 0.5, 1: 0.8413, 1.645: 0.95, 1.96: 0.975, 2: 0.9772, 2.326: 0.99, 2.576: 0.995, 3: 0.9987, 3.49: 0.9998, "-1.96": 0.025 };
  for (const [z, p] of Object.entries(known)) { assert.equal(Phi(Number(z)).toFixed(4), p.toFixed(4), `z=${z}`); assert.equal(browserPhi(Number(z)).toFixed(4), p.toFixed(4)); }
  assert.equal(invPhi(0.975).toFixed(3), "1.960");
});

test("titles and descriptions fit", () => {
  for (const p of ws8Pages()) { assert.ok(p.title.length <= 60, `${p.path} ${p.title.length}`); assert.ok(p.description.length <= 155, `${p.path} ${p.description.length}`); }
});
