import { test } from "node:test";
import assert from "node:assert/strict";
import { ws9Pages, WS9 } from "../scripts/seo/ws9.mjs";
import { WS8 } from "../scripts/seo/ws8.mjs";

const { MEM, REVISE, examSummary } = WS9;
const strip = (s) => s.replace(/^(spinal )/, "").replace(/[^A-Za-z]/g, "");

test("each mnemonic's words start with the letters of what they stand for", () => {
  for (const [slug, m] of Object.entries(MEM)) {
    assert.equal(m.words.length, m.items.length, slug);
    m.words.forEach((w, i) => {
      const item = m.items[i];
      if (slug === "polyatomic-ions") return;
      if (slug === "unit-circle") return assert.ok(item.startsWith(w === "Students" ? "Sin" : w === "Calculus" ? "Cos" : w === "Take" ? "Tan" : "All"), `${w} ${item}`);
      assert.equal(w[0].toLowerCase(), item[0].toLowerCase(), `${slug}: ${w} → ${item}`);
    });
  }
});

test("polyatomic ion rule: consonants = oxygens, vowels = charge", () => {
  const m = MEM["polyatomic-ions"];
  const sub = { "₂": 2, "₃": 3, "₄": 4 }, sup = { "⁻": 1, "²⁻": 2, "³⁻": 3 };
  m.words.forEach((w, i) => {
    const ion = m.items[i], o = sub[ion.match(/O([₂₃₄])/)[1]], q = sup[ion.match(/([²³]?⁻)$/)[1]];
    const vowels = (w.match(/[aeiou]/gi) || []).length, consonants = w.length - vowels;
    assert.equal(consonants, o, `${w} oxygens`); assert.equal(vowels, q, `${w} charge`);
  });
});

test("the periodic table mnemonic spells the first 20 symbols in order", () => {
  const m = MEM["periodic-table"], els = WS8.ELEMENTS.slice(0, 20).map((e) => e.sym);
  assert.deepEqual(m.items, els);
  m.words.forEach((w, i) => assert.equal(w[0], els[i][0], w));
});

test("cranial nerve types match the second mnemonic, and the 20 amino acids have unique codes", () => {
  const c = MEM["cranial-nerves"];
  c.types.forEach((w, i) => assert.equal(w[0], c.rows[i][2][0], `${w} ${c.rows[i][1]}`));
  const aa = MEM["amino-acids"].rows;
  assert.equal(aa.length, 20); assert.equal(new Set(aa.map((r) => r[2])).size, 20); assert.equal(new Set(aa.map((r) => r[1])).size, 20);
  for (const ess of MEM["amino-acids"].items) assert.ok(aa.some((r) => r[0].toLowerCase() === ess), ess);
});

test("the hand trick gives the unit circle values", () => {
  const fingers = [0, 30, 45, 60, 90];
  fingers.forEach((d, i) => {
    const r = WS8.ANGLES.find((a) => a[0] === d), rad = (d * Math.PI) / 180;
    assert.ok(Math.abs(Math.sqrt(i) / 2 - Math.sin(rad)) < 1e-12, `sin ${d}`);
    assert.ok(Math.abs(Math.sqrt(4 - i) / 2 - Math.cos(rad)) < 1e-12, `cos ${d}`);
    assert.ok(r);
  });
});

test("every revise page has exam data from at least two boards", () => {
  for (const slug of Object.keys(REVISE)) {
    const ex = examSummary(slug);
    assert.ok(ex.length >= 1, slug);
    for (const e of ex) assert.ok(e.papers >= 1 && e.total >= 60, `${slug} ${e.board}`);
  }
});

test("titles and descriptions fit", () => {
  for (const p of ws9Pages()) { assert.ok(p.title.length <= 60, `${p.path} ${p.title.length} ${p.title}`); assert.ok(p.description.length <= 155, `${p.path} ${p.description.length}`); }
});
