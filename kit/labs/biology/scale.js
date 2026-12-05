// Cell sizes and units: a log-scale ruler from 10 nm to 1 mm with six real structures on it. Explore one to see its size in
// m, mm, µm and nm (standard form) and which instrument can show it; compare two to find how many times bigger one is and
// how many orders of magnitude apart they are; or practise converting between mm, µm, nm and m. Typical sizes, rounded:
// real cells of one type vary (OpenStax Biology 2e, 4.1 and 4.2). The light-microscope limit is taken as about 200 nm.
import { shell, select, seg, button, panel, challenges, seeded, esc, C } from "../lab.js";

export const THINGS = [
  { id: "virus", name: "Flu virus", m: 1e-7 },
  { id: "bacterium", name: "Bacterium", m: 1e-6 },
  { id: "rbc", name: "Red blood cell", short: "Red blood cell", m: 8e-6 },
  { id: "animal", name: "Animal cell", m: 2e-5 },
  { id: "plant", name: "Plant cell", m: 5e-5 },
  { id: "egg", name: "Human egg cell", short: "Egg cell", m: 1e-4 },
];
export const UNITS = { m: 1, mm: 1e-3, "µm": 1e-6, nm: 1e-9 };
const LIGHT_LIMIT = 2e-7, EYE_LIMIT = 1e-4;

// a number in standard form, as HTML: 8 × 10<sup>-6</sup>
export function standard(v) {
  if (!v) return "0";
  let e = Math.floor(Math.log10(Math.abs(v))), a = Number((v / 10 ** e).toPrecision(3));
  if (Math.abs(a) >= 10) { a /= 10; e += 1; }
  return e === 0 ? String(a) : `${a} × 10<sup>${e < 0 ? "−" : ""}${Math.abs(e)}</sup>`;
}
// a size in one unit: plain between 0.001 and 999 999, otherwise standard form
export function inUnit(m, u) { const v = Number((m / UNITS[u]).toPrecision(3)); return v >= 1e-3 && v < 1e6 ? v.toLocaleString("en-GB", { maximumSignificantDigits: 3 }) : standard(v); }
export const ordersApart = (a, b) => Math.round(Math.log10(Math.max(a, b) / Math.min(a, b)));
export const seenWith = (m) => (m >= EYE_LIMIT ? "the naked eye (just)" : m >= LIGHT_LIMIT ? "a light microscope" : "an electron microscope only");

// what a learner types: 0.025, 2.5e-2, 2.5 x 10^-2, 2.5×10-2, 10^-5, 25,000
export function parseNumber(s) {
  const t = String(s).trim().replace(/,(?=\d{3}\b)/g, "").replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/[×xX*]/g, "*");
  if (/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t)) return Number(t);
  const m = t.match(/^(?:([+-]?(?:\d+\.?\d*|\.\d+))\*)?10\^?\(?([+-]?\d+)\)?$/);
  return m ? Number(m[1] ?? 1) * 10 ** Number(m[2]) : NaN;
}

// conversion questions: a value in one unit to give in another (a fixed sequence, so every learner meets the same mix)
const STEPS = [["µm", "mm"], ["mm", "µm"], ["µm", "nm"], ["nm", "µm"], ["µm", "m"], ["nm", "m"], ["mm", "m"]];
const VALUES = [0.5, 2, 8, 25, 40, 150, 3.5, 0.2, 60, 12];
export function question(i) {
  const r = seeded(31 + i * 7), [from, to] = STEPS[i % STEPS.length], v = VALUES[Math.floor(r() * VALUES.length)];
  return { v, from, to, answer: (v * UNITS[from]) / UNITS[to] };
}
export const isRight = (typed, answer) => Number.isFinite(typed) && Math.abs(typed - answer) <= Math.abs(answer) * 0.005;
const HOW = { "µm>mm": "1 mm = 1000 µm, so divide by 1000.", "mm>µm": "1 mm = 1000 µm, so multiply by 1000.", "µm>nm": "1 µm = 1000 nm, so multiply by 1000.", "nm>µm": "1 µm = 1000 nm, so divide by 1000.", "µm>m": "1 µm = 1 × 10⁻⁶ m, so multiply by 10⁻⁶.", "nm>m": "1 nm = 1 × 10⁻⁹ m, so multiply by 10⁻⁹.", "mm>m": "1 mm = 1 × 10⁻³ m, so multiply by 10⁻³." };

const W = 460, H = 214, L = 24, R = 24, LO = -8.3, HI = -3;
const x = (m) => L + ((Math.log10(m) - LO) / (HI - LO)) * (W - L - R);
const TICKS = [[1e-8, "10 nm"], [1e-7, "100 nm"], [1e-6, "1 µm"], [1e-5, "10 µm"], [1e-4, "100 µm"], [1e-3, "1 mm"]];

export function mount(el, ctx = {}) {
  const $ = shell(el, `<div class="lab-row lab-top"></div><div class="lab-row lab-pick"></div><div class="lab-stage"></div><div class="lab-cols"><div class="lab-out"></div><div class="lab-ctrl"><div class="lab-side"></div></div></div>`);
  const st = { mode: "explore", a: "rbc", b: "virus", q: 0, right: 0, em: false, two: false };
  const out = panel($(".lab-out"));
  const ch = challenges($(".lab-side"), ctx, [
    { id: "em", text: "Find a structure that only an electron microscope can show", test: (s) => s.em },
    { id: "two", text: "Compare two structures that are two orders of magnitude apart", test: (s) => s.two },
    { id: "conv", text: "Get three unit conversions right", test: (s) => s.right >= 3 },
  ]);
  const thing = (id) => THINGS.find((t) => t.id === id);
  seg($(".lab-top"), [["explore", "Explore sizes"], ["compare", "Compare two"], ["convert", "Convert units"]], st.mode, (v) => { st.mode = v; render(); });

  function ruler() {
    const on = st.mode === "convert" ? [] : st.mode === "compare" ? [st.a, st.b] : [st.a];
    const band = (a, b, label, fill) => `<rect x="${x(a)}" y="18" width="${x(b) - x(a)}" height="22" fill="${fill}" rx="3"/><text x="${(x(a) + x(b)) / 2}" y="33" fill="${C.text}" font-size="12" text-anchor="middle">${label}</text>`;
    // labels on three rows, so neighbours a factor of 2 or 3 apart never overlap
    const marks = THINGS.map((t, i) => { const sel = on.includes(t.id), row = i % 3, cx = x(t.m), ly = 100 + row * 22, anchor = cx > W - 60 ? "end" : cx < 60 ? "start" : "middle";
      return `<g class="lab-hit" data-id="${t.id}" style="cursor:pointer"><line x1="${cx}" y1="72" x2="${cx}" y2="${ly - 13}" stroke="${sel ? "#f06595" : C.mute}" stroke-width="${sel ? 2 : 1}"/><circle cx="${cx}" cy="72" r="${sel ? 8 : 6}" fill="${sel ? "#f06595" : "#748ffc"}"/><text x="${cx}" y="${ly}" fill="${sel ? "#f06595" : C.text}" font-size="14" font-weight="${sel ? 700 : 400}" text-anchor="${anchor}">${esc(t.short || t.name)}</text></g>`; }).join("");
    const ticks = TICKS.map(([m, s]) => `<line x1="${x(m)}" y1="64" x2="${x(m)}" y2="80" stroke="${C.axis}"/><text x="${x(m)}" y="${H - 10}" fill="${C.mute}" font-size="13" text-anchor="${m === 1e-3 ? "end" : "middle"}">${s}</text>`).join("");
    $(".lab-stage").innerHTML = `<svg class="lab-svg" style="max-width:600px;margin:0 auto;display:block" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sizes of a virus, a bacterium and four cells on a scale where each step is ten times bigger">
      ${band(10 ** LO, LIGHT_LIMIT, "electron microscope", "rgba(116,143,252,.25)")}${band(LIGHT_LIMIT, EYE_LIMIT, "light microscope", "rgba(105,219,124,.22)")}${band(EYE_LIMIT, 1e-3, "eye", "rgba(255,169,77,.25)")}
      <line x1="${L}" y1="72" x2="${W - R}" y2="72" stroke="${C.axis}" stroke-width="2"/>${ticks}${marks}
      <text x="${W / 2}" y="${H - 30}" fill="${C.mute}" font-size="12" text-anchor="middle">each step is 10 times bigger</text></svg>`;
    $(".lab-stage").querySelectorAll(".lab-hit").forEach((g) => g.addEventListener("click", () => {
      if (st.mode === "convert") return;
      if (st.mode === "compare") { st.b = st.a; st.a = g.dataset.id; } else st.a = g.dataset.id;
      render();
    }));
  }

  function render() {
    const pick = $(".lab-pick"); pick.innerHTML = "";
    const opts = THINGS.map((t) => [t.id, t.name]);
    if (st.mode === "explore") select(pick, { label: "Structure", options: opts, value: st.a, onChange: (v) => { st.a = v; render(); } });
    if (st.mode === "compare") {
      select(pick, { label: "This", options: opts, value: st.a, onChange: (v) => { st.a = v; render(); } });
      select(pick, { label: "compared with", options: opts, value: st.b, onChange: (v) => { st.b = v; render(); } });
    }
    ruler();
    if (st.mode === "explore") {
      const t = thing(st.a); if (t.m < LIGHT_LIMIT) st.em = true;
      out(`<h4>${esc(t.name)}: about ${inUnit(t.m, "µm")} µm</h4><table class="lab-tbl"><tr><td>metres</td><td><b>${standard(t.m)} m</b></td></tr><tr><td>millimetres</td><td>${inUnit(t.m, "mm")} mm</td></tr><tr><td>micrometres</td><td>${inUnit(t.m, "µm")} µm</td></tr><tr><td>nanometres</td><td>${inUnit(t.m, "nm")} nm</td></tr></table><p class="lab-msg">Seen with ${seenWith(t.m)}. Typical size, rounded: real ones vary.</p>`);
    } else if (st.mode === "compare") {
      const a = thing(st.a), b = thing(st.b);
      if (a.id === b.id) out(`<p class="lab-msg">Pick two different structures to compare.</p>`);
      else {
        const big = a.m >= b.m ? a : b, small = big === a ? b : a, ratio = big.m / small.m, n = ordersApart(a.m, b.m);
        if (n === 2) st.two = true;
        out(`<h4>${esc(big.name)} ≈ ${Number(ratio.toPrecision(3))} × ${esc(small.name.toLowerCase())}</h4><p>${standard(big.m)} m ÷ ${standard(small.m)} m = ${Number(ratio.toPrecision(3))}</p><p>The nearest power of ten is 10<sup>${n}</sup>, so they are <b>${n === 0 ? "the same order of magnitude" : `${n} order${n === 1 ? "" : "s"} of magnitude apart`}</b>.</p><p class="lab-msg">To find orders of magnitude, divide the bigger size by the smaller (in the same unit), then see which power of ten the answer is closest to.</p>`);
      }
    } else convert();
    ch.check(st);
  }

  function convert(msg = "") {
    const q = question(st.q);
    out(`<h4>Question ${st.q + 1}: convert ${q.v} ${q.from} to ${q.to}</h4><p>Type a number; standard form is fine (for example 2.5 x 10^-5).</p><div class="lab-row lab-ans"><label class="lab-sel"><span>Answer in ${q.to}</span><input type="text" inputmode="decimal" autocomplete="off" aria-label="Answer in ${q.to}"></label></div><p class="lab-msg">${msg}</p><p class="lab-msg">Right so far: ${st.right}</p>`);
    const box = $(".lab-out"), inp = box.querySelector("input"), row = box.querySelector(".lab-ans"), note = box.querySelectorAll(".lab-msg")[0];
    const check = () => {
      const typed = parseNumber(inp.value);
      if (!Number.isFinite(typed)) { note.className = "lab-msg no"; note.textContent = "That isn't a number I can read: try 0.025 or 2.5 x 10^-2."; return; }
      if (isRight(typed, q.answer)) { st.right += 1; st.q += 1; ch.check(st); convert(`<span class="ok">Right: ${q.v} ${q.from} = ${standard(q.answer)} ${q.to}. ${esc(HOW[`${q.from}>${q.to}`])}</span>`); }
      else { note.className = "lab-msg no"; note.textContent = `Not quite. ${HOW[`${q.from}>${q.to}`]}`; if (!ch.done("conv")) ctx?.fail?.("conv", "Get three unit conversions right"); }
    };
    button(row, "Check", check);
    button(row, "Show answer", () => { st.q += 1; convert(`Answer: ${q.v} ${q.from} = ${standard(q.answer)} ${q.to}. ${esc(HOW[`${q.from}>${q.to}`])} That one doesn't count: try the next.`); });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
  }
  render();
}
