// Interactivity for the reference pages (scripts/seo/ws8.mjs). Each page works without this; it adds:
//   pt  periodic table: tap an element for details, tap a category to highlight it
//   uc  unit circle: angle slider moves the point and shows sin, cos and tan
//   z   z table: z → probabilities, probability → z
//   mt  multiplication chart: pick two numbers or tap an answer to highlight its row and column
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

function pt(root) {
  const detail = $(".pt-detail", root), grid = $(".pt", root);
  const rowOf = (z) => document.getElementById(`el-${z}`);
  for (const a of $$(".pt-el", root)) a.addEventListener("click", (e) => {
    const tr = rowOf(a.dataset.z); if (!tr) return;
    e.preventDefault();
    const c = [...tr.children].map((td) => td.textContent);
    $$(".pt-el.on", root).forEach((x) => x.classList.remove("on")); a.classList.add("on");
    detail.innerHTML = `<p><b>${c[1]} (${c[2]})</b>, atomic number ${c[0]}. Relative atomic mass ${c[3]}. Group ${c[4]}, period ${c[5]}. ${c[6]}, ${c[7].toLowerCase()} at 20 °C. Electron configuration ${c[8]}. <a href="#el-${c[0]}">Row in the table</a></p>`;
  });
  for (const b of $$(".pt-key", root)) b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    $$(".pt-key", root).forEach((x) => x.setAttribute("aria-pressed", "false"));
    $$(".pt-el", root).forEach((x) => x.classList.toggle("hit", on && x.classList.contains(`c-${b.dataset.cat}`)));
    grid.classList.toggle("filtering", on); if (on) b.setAttribute("aria-pressed", "true");
  });
}

const EXACT = { 0: ["1", "0", "0"], 30: ["√3/2", "1/2", "1/√3"], 45: ["√2/2", "√2/2", "1"], 60: ["1/2", "√3/2", "√3"], 90: ["0", "1", "undefined"] };
export function exact(d) {
  d = ((d % 360) + 360) % 360;
  const ref = d <= 90 ? d : d <= 180 ? 180 - d : d <= 270 ? d - 180 : 360 - d, e = EXACT[ref]; if (!e) return null;
  const q = d < 90 ? 1 : d < 180 ? 2 : d < 270 ? 3 : 4, sc = q === 2 || q === 3 ? -1 : 1, ss = q >= 3 ? -1 : 1;
  const sg = (v, s) => (v === "0" || v === "undefined" || s > 0 ? v : `−${v}`);
  const cos = d === 90 || d === 270 ? "0" : sg(e[0], sc), sin = d === 0 || d === 180 ? "0" : sg(e[1], ss), tan = d === 90 || d === 270 ? "undefined" : d % 180 === 0 ? "0" : sg(e[2], sc * ss);
  return [cos, sin, tan];
}
function uc(root) {
  const input = $("#uc-a", root), out = $(".uc-out", root), C = 160, R = 120;
  const update = () => {
    const d = Number(input.value), t = (d * Math.PI) / 180, x = C + R * Math.cos(t), y = C - R * Math.sin(t);
    $(".uc-p", root).setAttribute("cx", x); $(".uc-p", root).setAttribute("cy", y);
    const r = $(".uc-r", root); r.setAttribute("x2", x); r.setAttribute("y2", y);
    const co = $(".uc-cos", root); co.setAttribute("x2", x);
    const si = $(".uc-sin", root); si.setAttribute("x1", x); si.setAttribute("x2", x); si.setAttribute("y2", y);
    const f = (v) => (Math.abs(v) < 1e-12 ? "0" : v.toFixed(4).replace("-", "−")), ex = exact(d);
    const tan = Math.abs(Math.cos(t)) < 1e-12 ? "undefined" : f(Math.tan(t));
    out.textContent = `${d}° = ${f(t)} rad · cos ${f(Math.cos(t))}${ex ? ` (${ex[0]})` : ""} · sin ${f(Math.sin(t))}${ex ? ` (${ex[1]})` : ""} · tan ${tan}${ex && tan !== "undefined" ? ` (${ex[2]})` : ""}`;
  };
  input.addEventListener("input", update); update();
}

const dens = (x) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
export function Phi(z) { const n = 2000, h = Math.abs(z) / n; let s = dens(0) + dens(Math.abs(z)); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * dens(i * h); const a = (h / 3) * s; return z >= 0 ? 0.5 + a : 0.5 - a; }
export function invPhi(p) { let lo = -10, hi = 10; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
function z(root) {
  const zi = $("[data-z]", root), pi = $("[data-p]", root), out = $("[data-zout]", root), f = (v) => v.toFixed(4);
  const fromZ = () => { const v = Number(zi.value); if (zi.value === "" || !Number.isFinite(v)) { out.textContent = ""; return; } const p = Phi(v), a = Math.abs(v);
    out.innerHTML = `<p>P(Z &lt; ${v}) = <b>${f(p)}</b> · P(Z &gt; ${v}) = <b>${f(1 - p)}</b> · P(−${a} &lt; Z &lt; ${a}) = <b>${f(Phi(a) - Phi(-a))}</b></p>`; };
  const fromP = () => { const p = Number(pi.value); if (!(p > 0 && p < 1)) { out.textContent = pi.value ? "Enter a probability between 0 and 1." : ""; return; } const v = invPhi(p);
    out.innerHTML = `<p>z = <b>${v.toFixed(3)}</b> gives P(Z &lt; z) = ${p}. For a two-tailed interval holding ${p}, z = ±${invPhi((1 + p) / 2).toFixed(3)}.</p>`; };
  zi.addEventListener("input", () => { pi.value = ""; fromZ(); }); pi.addEventListener("input", () => { zi.value = ""; fromP(); }); fromZ();
}

function mt(root) {
  const a = $("[data-a]", root), b = $("[data-b]", root), out = $("[data-mtout]", root), cells = $$("td[data-r]", root);
  const show = (r, c) => { cells.forEach((td) => { const tr = +td.dataset.r, tc = +td.dataset.c; td.classList.toggle("hit", tr === r && tc === c); td.classList.toggle("hl", (tr === r && tc <= c) || (tc === c && tr <= r)); }); };
  const fromInputs = () => { const x = Number(a.value), y = Number(b.value); if (a.value === "" || b.value === "" || !Number.isFinite(x) || !Number.isFinite(y)) { out.textContent = ""; show(0, 0); return; } out.textContent = `= ${x * y}`; show(y, x); };
  a.addEventListener("input", fromInputs); b.addEventListener("input", fromInputs);
  for (const td of cells) td.addEventListener("click", () => { a.value = td.dataset.c; b.value = td.dataset.r; fromInputs(); });
  fromInputs();
}


// AP composite estimate: published section weights only; no 1–5 cut points (College Board doesn't publish them)
export function apComposite(mcqCorrect, mcqTotal, frqPct, w) {
  const m = Math.min(Math.max(mcqCorrect, 0), mcqTotal) / mcqTotal, f = Math.min(Math.max(frqPct, 0), 100) / 100;
  return 100 * (m * w[0] + f * w[1]);
}
function ap(root) {
  const c = $("[data-c]", root), m = $("[data-m]", root), f = $("[data-f]", root), out = $("[data-out]", root);
  const run = () => {
    const o = c.selectedOptions[0], total = Number(o.dataset.mcq), w = o.dataset.w.split(",").map(Number);
    m.max = total; const mv = Number(m.value), fv = Number(f.value);
    if (m.value === "" || f.value === "" || !Number.isFinite(mv) || !Number.isFinite(fv)) { out.textContent = ""; return; }
    const v = apComposite(mv, total, fv, w);
    out.innerHTML = `<p>Estimated composite: <b>${v.toFixed(1)}%</b> (multiple choice ${Math.min(mv, total)}/${total} × ${Math.round(w[0] * 100)}% + free response ${Math.min(fv, 100)}% × ${Math.round(w[1] * 100)}%).</p><p class="small">An estimate from published weights. College Board doesn't publish the composite needed for each score, and it varies by year.</p>`;
  };
  for (const el of [c, m, f]) el.addEventListener("input", run); c.addEventListener("change", run); run();
}

const MODS = { pt, uc, z, mt, ap };
export function mount() { for (const el of $$("[data-ref]")) MODS[el.dataset.ref]?.(el); }
if (typeof document !== "undefined") mount();
