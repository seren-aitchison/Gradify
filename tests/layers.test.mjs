// The figures on the edges of the layer cards, and the spring they move on (kit/app/layers.js).
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { metricOf, springEasing, shorter, metal, contrast, featured, PREVIEWS } from "../kit/app/layers.js";
import { CARDS } from "../kit/cards/registry.js";

const x = (o = {}) => ({ s: { due: [], cards: [] }, ev: [], learner: {}, ...o });

test("each card shows a figure from the learner's record, or none", () => {
  assert.equal(metricOf("learn", x({ s: { due: [1, 2], cards: [1, 2] } })), "2 due");
  assert.equal(metricOf("learn", x({ s: { due: [], cards: [1] } })), "All clear");
  assert.equal(metricOf("wallet", x({ ev: [{}] })), "1 proof");
  assert.equal(metricOf("life_admin", x({ learner: { admin: { tasks: [{}, { done: true }] } } })), "1 to do");
  for (const id of ["learn", "wallet", "life_admin", "qualifications", "fitness", "career"]) assert.equal(metricOf(id, x()), null, id);
});

test("the spring starts at rest, overshoots and settles", () => {
  const points = springEasing().slice(7, -1).split(", ").map(Number);
  assert.equal(points[0], 0);
  assert.equal(points.at(-1), 1);
  assert.ok(Math.max(...points) > 1 && Math.max(...points) < 1.1);
});

test("a long shortcut is shortened at whole words, never mid-word", () => {
  assert.deepEqual(shorter("Resume · Membrane transport"), ["Resume · Membrane transport", "Resume · Membrane", "Resume"]);
  assert.deepEqual(shorter("Resume · Enzymes and metabolic pathways"), ["Resume · Enzymes and metabolic pathways", "Resume · Enzymes and metabolic", "Resume · Enzymes", "Resume"]);
});

test("every card's writing reads on every tone of its metal", () => {
  for (const colour of [...Object.values(CARDS).map((c) => c.colour), "#e5307a", "#ffffff", "#000000", "#ffff00", "nonsense"]) {
    const m = metal(colour);
    assert.equal(m.ink, "#000000", colour);
    for (const tone of [m.hi, m.base, m.lo]) assert.ok(contrast(tone, m.ink) >= 4.5, `${colour}: ${m.ink} on ${tone} is ${contrast(tone, m.ink).toFixed(2)}`);
  }
});

test("the pinned card comes out on top, else the last used, else the main one", () => {
  const ids = ["learn", "wallet", "habits"];
  assert.equal(featured(ids, { pin: "wallet", last: "habits" }), "wallet");
  assert.equal(featured(ids, { last: "habits", primary: "learn" }), "habits");
  assert.equal(featured(ids, { pin: "fitness", primary: "wallet" }), "wallet");
  assert.equal(featured(ids), "learn");
});

test("every preview a welcome shows is a file that ships", () => {
  for (const id of PREVIEWS) assert.ok(existsSync(new URL(`../kit/app/previews/${id}.webp`, import.meta.url)), id);
});
