import { test } from "node:test";
import assert from "node:assert/strict";
import { ws11Pages } from "../scripts/seo/ws11.mjs";
import { rng, ttQuestions, arithmetic, ARITH_TYPES, worksheet, spellingWords, scramble } from "../assets/primary.js";

// independent evaluation: fractions as exact rationals [n, d]
const g = (a, b) => (b ? g(b, a % b) : Math.abs(a));
const norm = ([n, d]) => { const k = g(n, d); return [n / k, d / k]; };
const parseNum = (s) => { s = s.replace(/,/g, "").trim(); const m = /^(\d+) (\d+)\/(\d+)$/.exec(s); if (m) return norm([+m[1] * +m[3] + +m[2], +m[3]]); const f = /^(\d+)\/(\d+)$/.exec(s); if (f) return norm([+f[1], +f[2]]); return null; };
function evaluate(q) {
  q = q.replace(/,/g, "").replace(/−/g, "-").replace(/×/g, "*").replace(/÷/g, "/");
  let m;
  if ((m = /^(\d+)% of (\d+)$/.exec(q))) return (+m[1] * +m[2]) / 100;
  if ((m = /^(\d+)\/(\d+) of (\d+)$/.exec(q))) return (+m[1] * +m[3]) / +m[2];
  if ((m = /^(\d+)²$/.exec(q))) return (+m[1]) ** 2;
  if ((m = /^(\d+)³$/.exec(q))) return (+m[1]) ** 3;
  if ((m = /^(\d+)\/(\d+) ([+-]) (\d+)\/(\d+)$/.exec(q))) { const s = m[3] === "+" ? 1 : -1; return norm([+m[1] * +m[5] + s * +m[4] * +m[2], +m[2] * +m[5]]); }
  if ((m = /^(\d+)\/(\d+) \* (\d+)$/.exec(q))) return norm([+m[1] * +m[3], +m[2]]);
  return Function(`return (${q})`)();
}
const same = (q, a) => {
  const v = evaluate(q);
  if (Array.isArray(v)) { const p = parseNum(a) || [Number(a.replace(/,/g, "")), 1]; const pn = norm(p); return v[1] === 1 ? Number(a.replace(/,/g, "")) === v[0] : pn[0] === v[0] && pn[1] === v[1]; }
  return Math.abs(Number(a.replace(/,/g, "")) - v) < 1e-9;
};

test("every arithmetic question type gives the right answer (200 seeds)", () => {
  for (let s = 1; s <= 200; s++) for (const [k, fn] of Object.entries(ARITH_TYPES)) { const [q, a] = fn(rng(s * 7 + k.length)); assert.ok(same(q, a), `${k}: ${q} = ${a}`); }
  assert.equal(arithmetic(20, rng(3)).length, 20);
});

test("fraction answers are in simplest form and division is exact", () => {
  for (let s = 1; s <= 200; s++) for (const k of ["fadd", "fsub", "fmul"]) { const [, a] = ARITH_TYPES[k](rng(s)); const p = /(\d+)\/(\d+)$/.exec(a); if (p) assert.equal(g(+p[1], +p[2]), 1, a); }
  for (let s = 1; s <= 200; s++) { const [q, a] = ARITH_TYPES.div(rng(s)); assert.ok(Number.isInteger(Number(a.replace(/,/g, ""))), q); }
});

test("worksheets: answers right, no negative subtraction, exact division", () => {
  for (const op of ["+", "−", "×", "÷"]) for (const d of [1, 2, 3]) for (const [q, a] of worksheet(op, d, 40, rng(d * 13 + op.charCodeAt(0)))) {
    assert.ok(Math.abs(evaluate(q) - a) < 1e-9, q); assert.ok(a >= 0 && Number.isInteger(a), q);
  }
});

test("times tables stay within 12 × 12 and the chosen tables", () => {
  for (const [a, b] of ttQuestions([7, 8], 200, rng(5))) { assert.ok([a, b].some((x) => x === 7 || x === 8)); assert.ok(a >= 1 && a <= 12 && b >= 1 && b <= 12); }
});

test("spelling list is cleaned and scrambles differ from the word", () => {
  assert.deepEqual(spellingWords("because\n friend ,friend;<b>x</b>\n\n"), ["because", "friend", "bxb"]);
  for (const w of ["because", "friend", "ab"]) assert.notEqual(scramble(w, rng(1)), w);
});

test("titles and descriptions fit; no inline handlers", () => {
  for (const p of ws11Pages()) { assert.ok(p.title.length <= 60, `${p.path} ${p.title.length}`); assert.ok(p.description.length <= 155, `${p.path} ${p.description.length}`); assert.doesNotMatch(p.body, /\son[a-z]+=/, p.path); }
});
