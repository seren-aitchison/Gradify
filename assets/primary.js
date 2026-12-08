// Primary and K-8 tools (scripts/seo/ws11.mjs), mounted by [data-primary]. Pure generators are exported for tests.
//   tt     times tables game: practice (untimed, chosen tables) or check mode (25 questions, 6 seconds each, up to 12 × 12)
//   arith  KS2-style arithmetic practice: original questions, generated here, with answers
//   ws     US math worksheet generator: printable, with an answer key
//   spell  spelling practice sheet from the child's own word list
import { esc } from "../kit/core/text.js";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/** a seeded random number generator, so a sheet can be reprinted with the same questions */
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (n, d) => { const g = gcd(n, d); n /= g; d /= g; if (d === 1) return String(n); const w = Math.floor(n / d); return w ? `${w} ${n - w * d}/${d}` : `${n}/${d}`; };
const fmt = (n) => (Number.isInteger(n) ? n.toLocaleString("en-GB") : String(Math.round(n * 1000) / 1000));

/** times tables questions: [a, b] pairs from the chosen tables, 1–12 */
export function ttQuestions(tables, count, r) {
  const out = []; for (let i = 0; i < count; i++) { const t = tables[int(r, 0, tables.length - 1)], n = int(r, 1, 12); out.push(r() < 0.5 ? [t, n] : [n, t]); } return out;
}

/** KS2-style arithmetic: [question, answer] pairs, original, in the range of the paper 1 content domain */
export const ARITH_TYPES = {
  add: (r) => { const a = int(r, 1000, 99999), b = int(r, 100, 9999); return [`${fmt(a)} + ${fmt(b)}`, fmt(a + b)]; },
  sub: (r) => { const a = int(r, 10000, 99999), b = int(r, 1000, a - 1); return [`${fmt(a)} − ${fmt(b)}`, fmt(a - b)]; },
  mul: (r) => { const a = int(r, 100, 9999), b = int(r, 12, 99); return [`${fmt(a)} × ${b}`, fmt(a * b)]; },
  div: (r) => { const b = int(r, 11, 49), q = int(r, 21, 299); return [`${fmt(b * q)} ÷ ${b}`, fmt(q)]; },
  pow10: (r) => { const a = int(r, 11, 999) / 10, p = [10, 100, 1000][int(r, 0, 2)], m = r() < 0.5; return m ? [`${a} × ${fmt(p)}`, fmt(Math.round(a * p * 1000) / 1000)] : [`${a} ÷ ${fmt(p)}`, String(Math.round((a / p) * 100000) / 100000)]; },
  order: (r) => { const a = int(r, 2, 20), b = int(r, 2, 12), c = int(r, 2, 12); return [`${a} + ${b} × ${c}`, fmt(a + b * c)]; },
  square: (r) => { const a = int(r, 2, 12), cube = r() < 0.3 && a <= 6; return cube ? [`${a}³`, fmt(a ** 3)] : [`${a}²`, fmt(a * a)]; },
  pct: (r) => { const p = [10, 20, 25, 50, 75, 5, 30, 60][int(r, 0, 7)], n = int(r, 4, 60) * 20; return [`${p}% of ${fmt(n)}`, fmt((p * n) / 100)]; },
  fadd: (r) => { const d = [4, 6, 8, 10, 12][int(r, 0, 4)], d2 = [2, 3, 4][int(r, 0, 2)]; const D = d % d2 === 0 ? d : d * d2; const a = int(r, 1, d - 1), b = int(r, 1, d2 - 1); return [`${a}/${d} + ${b}/${d2}`, frac(a * (D / d) + b * (D / d2), D)]; },
  fsub: (r) => { const d = [6, 8, 10, 12][int(r, 0, 3)], a = int(r, Math.ceil(d / 2), d - 1), b = int(r, 1, a - 1); return [`${a}/${d} − ${b}/${d}`, frac(a - b, d)]; },
  fmul: (r) => { const a = int(r, 1, 5), b = int(r, a + 1, 9), c = int(r, 2, 8); return [`${a}/${b} × ${c}`, frac(a * c, b)]; },
  fof: (r) => { const d = [3, 4, 5, 6, 8][int(r, 0, 4)], n = int(r, 1, d - 1), x = d * int(r, 3, 40); return [`${n}/${d} of ${fmt(x)}`, fmt((n * x) / d)]; },
  dec: (r) => { const a = int(r, 101, 9999) / 100, b = int(r, 11, 999) / 100, add = r() < 0.5; const v = add ? a + b : Math.max(a, b) - Math.min(a, b); return [add ? `${a} + ${b}` : `${Math.max(a, b)} − ${Math.min(a, b)}`, String(Math.round(v * 100) / 100)]; },
};
export function arithmetic(n, r) { const keys = Object.keys(ARITH_TYPES), out = []; for (let i = 0; i < n; i++) out.push(ARITH_TYPES[keys[i % keys.length]](r)); return out; }

/** US worksheet problems by operation and digits: [question, answer] */
export function worksheet(op, digits, count, r) {
  const lo = digits === 1 ? 0 : 10 ** (digits - 1), hi = 10 ** digits - 1, out = [];
  for (let i = 0; i < count; i++) {
    let a = int(r, lo, hi), b = int(r, lo, hi);
    if (op === "+") out.push([`${a} + ${b}`, a + b]);
    else if (op === "−") { if (b > a) [a, b] = [b, a]; out.push([`${a} − ${b}`, a - b]); }
    else if (op === "×") { b = int(r, 0, 12); out.push([`${a} × ${b}`, a * b]); }
    else { b = int(r, 2, 12); const q = int(r, lo, hi); out.push([`${q * b} ÷ ${b}`, q]); }
  }
  return out;
}

/** spelling sheet rows from a word list: trims, de-duplicates, keeps letters, apostrophes and hyphens */
export function spellingWords(text) { return [...new Set(String(text).split(/[\n,;]+/).map((w) => w.trim().replace(/[^A-Za-z'’ -]/g, "")).filter(Boolean))].slice(0, 30); }
export function scramble(word, r) { const a = [...word]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const s = a.join(""); return s === word && word.length > 1 ? [...word].reverse().join("") : s; }

const seedNow = () => (Date.now() % 1e9) + 1;

function tt(root) {
  const start = $("[data-start]", root), area = $("[data-play]", root), q = $("[data-q]", root), ans = $("[data-ans]", root), msg = $("[data-msg]", root), form = $("form", area);
  let list = [], i = 0, right = 0, timer = null, misses = [];
  const check = root.dataset.mode === "check";
  const next = () => {
    clearTimeout(timer);
    if (i >= list.length) { area.hidden = true; msg.innerHTML = `<p><b>${right} out of ${list.length}</b>.${misses.length ? ` Practise these: ${misses.map(([a, b]) => `${a} × ${b} = ${a * b}`).join(", ")}.` : " Every one right!"}</p>`; start.textContent = "Play again"; start.focus(); return; }
    const [a, b] = list[i]; q.textContent = `${a} × ${b} =`; ans.value = ""; ans.focus();
    if (check) timer = setTimeout(() => { misses.push(list[i]); i++; next(); }, 6000);
  };
  start.addEventListener("click", () => {
    const tables = check ? [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : $$("[data-t]:checked", root).map((c) => +c.value);
    if (!tables.length) { msg.textContent = "Pick at least one times table."; return; }
    list = ttQuestions(tables, check ? 25 : 20, rng(seedNow())); i = 0; right = 0; misses = []; msg.textContent = ""; area.hidden = false; next();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault(); if (i >= list.length) return;
    const [a, b] = list[i], ok = Number(ans.value) === a * b; if (ok) right++; else misses.push([a, b]);
    msg.textContent = ok ? "Correct" : `${a} × ${b} = ${a * b}`; i++; next();
  });
}

function sheet(root, make) {
  const out = $("[data-sheet-out]", root), go = $("[data-make]", root), key = $("[data-key-toggle]", root);
  const render = () => { out.innerHTML = make(); };
  go.addEventListener("click", render); $("[data-print]", root)?.addEventListener("click", () => window.print()); key?.addEventListener("change", () => out.classList.toggle("show-key", key.checked)); render();
}
const arith = (root) => sheet(root, () => `<ol class="ws-list">${arithmetic(20, rng(seedNow())).map(([qq, a]) => `<li><span>${esc(qq)} =</span> <span class="ws-line"></span><span class="ws-key">${esc(a)}</span></li>`).join("")}</ol>`);
const ws = (root) => sheet(root, () => { const op = $("[data-op]", root).value, d = +$("[data-digits]", root).value; return `<ol class="ws-list">${worksheet(op, d, 20, rng(seedNow())).map(([qq, a]) => `<li><span>${esc(qq)} =</span> <span class="ws-line"></span><span class="ws-key">${a.toLocaleString("en-US")}</span></li>`).join("")}</ol>`; });
const spell = (root) => sheet(root, () => {
  const words = spellingWords($("[data-words]", root).value), r = rng(seedNow());
  if (!words.length) return "<p>Type or paste your spelling words above, one per line.</p>";
  return `<table class="spell-table"><caption>Look, say, cover, write, check</caption><thead><tr><th scope="col">Word</th><th scope="col">Try 1</th><th scope="col">Try 2</th><th scope="col">Unscramble</th></tr></thead><tbody>${words.map((w) => `<tr><th scope="row">${esc(w)}</th><td></td><td></td><td>${esc(scramble(w, r))}</td></tr>`).join("")}</tbody></table>`;
});

const MODS = { tt, arith, ws, spell };
export function mount() { for (const el of $$("[data-primary]")) MODS[el.dataset.primary]?.(el); }
if (typeof document !== "undefined") mount();
