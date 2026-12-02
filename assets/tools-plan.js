// Planners, timers and calculators for getgradify.com/tools/ (pages written by scripts/seo/tools.mjs). Pure functions
// first (tested in tests/seo-tools.test.mjs), then the code that runs each tool on its page. Everything stays in the
// browser.
import { fmt, esc, longDay, download, save, load, formTool, setNext, NOTES, ics, rowsTool, val } from "./study-tools.js";
import { studied } from "./memory.js";

const DAY = 864e5;
const at0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const daysBetween = (a, b) => Math.round((at0(b) - at0(a)) / DAY);
const addDays = (d, n) => new Date(at0(d).getTime() + n * DAY);
const hm = (mins) => (mins >= 60 ? `${Math.floor(mins / 60)} h${mins % 60 ? ` ${Math.round(mins % 60)} min` : ""}` : `${Math.round(mins)} min`);

// ---------- cram planner: hours left and topics → a triage plan ----------
export function cramPlan(hoursLeft, topicNames, sleepHours = 8) {
  const days = Math.max(1, Math.ceil(hoursLeft / 24));
  const awake = Math.max(0, hoursLeft - days * sleepHours), study = Math.max(1, Math.round(awake * 0.6 * 10) / 10);
  const n = Math.max(1, topicNames.length);
  const blocks = [["High-yield core concepts", 0.4, "the topics that come up most: definitions, key processes, the formulas you must know"], ["Past-paper gaps", 0.3, "timed questions from past papers, then fix every mark you dropped"], ["Rapid active recall", 0.2, "flashcards and blank-page recall of every topic, weakest first"], ["Final light review", 0.1, "only cards you got wrong, then stop and sleep"]];
  return { study, perTopic: (study * 60 * 0.4) / n, blocks: blocks.map(([name, share, what]) => ({ name, hours: Math.round(study * share * 10) / 10, what })), sleep: days * sleepHours };
}

// ---------- deadline planner: work back from a submission date with a 48-hour buffer ----------
export function deadlinePlan(deadline, hours, daysPerWeek = 5, from = new Date()) {
  const end = addDays(deadline, -2), span = Math.max(1, daysBetween(from, end));
  const workDays = Math.max(1, Math.round(span * Math.min(7, Math.max(1, daysPerWeek)) / 7));
  const stages = [["Research and plan", 0.2], ["First draft", 0.45], ["Revise and strengthen", 0.25], ["Final read-through", 0.1]];
  let cursor = 0;
  const milestones = stages.map(([name, share]) => { cursor += share; return { name, hours: Math.round(hours * share * 10) / 10, by: addDays(from, Math.max(1, Math.round(span * cursor))) }; });
  milestones.push({ name: "Buffer: formatting, proof-reading, references and submission", hours: 0, by: at0(deadline) });
  return { span, workDays, perDay: Math.round((hours / workDays) * 10) / 10, milestones, tight: span < 3 };
}

// ---------- exam timetable: several exams → a day-by-day revision order ----------
/** exams: [{ name, date: Date, weight 1–5, difficulty 1–5 }]. Each day goes to the exam with the most need per day left. */
export function timetable(exams, from = new Date(), maxDays = 42) {
  const list = exams.filter((e) => e.name && e.date && daysBetween(from, e.date) > 0).map((e) => ({ ...e, need: (e.weight || 3) * (e.difficulty || 3), got: 0 }));
  if (!list.length) return { days: [], order: [] };
  const last = Math.min(maxDays, Math.max(...list.map((e) => daysBetween(from, e.date))));
  const days = [];
  for (let i = 0; i < last; i++) {
    const day = addDays(from, i), open = list.filter((e) => daysBetween(day, e.date) > 0);
    if (!open.length) break;
    const pick = open.reduce((a, b) => ((b.need - b.got) / daysBetween(day, b.date) > (a.need - a.got) / daysBetween(day, a.date) ? b : a));
    pick.got += 1; days.push({ day, exam: pick.name });
  }
  const order = [...new Map(days.map((d) => [d.exam, d.day])).entries()].map(([name, first]) => ({ name, first, days: days.filter((d) => d.exam === name).length }));
  return { days, order };
}

// ---------- study hours ----------
export const CONF_FACTOR = { 1: 2.2, 2: 1.8, 3: 1.4, 4: 1.1, 5: 0.8 };
export function studyHours(lectureHours, weeks, confidence = 3) {
  const total = Math.round(lectureHours * (CONF_FACTOR[confidence] || 1.4));
  return { total, weekly: Math.round((total / Math.max(1, weeks)) * 10) / 10 };
}

// ---------- reading time ----------
export const DENSITY = { light: { words: 300, wpm: 250, label: "light reading or a novel" }, textbook: { words: 450, wpm: 200, label: "a textbook" }, paper: { words: 550, wpm: 130, label: "a dense academic paper" } };
export function readingTime({ pages = 0, words = 0, density = "textbook" }) {
  const d = DENSITY[density] || DENSITY.textbook, w = words || pages * d.words;
  const read = w / d.wpm, notes = read * 0.5;
  return { words: w, read, notes, reviews: 3 * 10, total: read + notes + 30 };
}

// ---------- topic prioritiser ----------
export function prioritise(rows) {
  const t = rows.filter((r) => r.topic).map((r) => ({ topic: r.topic, weight: Number(r.weight) || 3, conf: Number(r.conf) || 3 })).map((r) => ({ ...r, score: r.weight * (6 - r.conf) }));
  t.sort((a, b) => b.score - a.score);
  return {
    first: t.filter((r) => r.weight >= 4 && r.conf <= 3),
    next: t.filter((r) => !(r.weight >= 4 && r.conf <= 3) && r.conf <= 3),
    later: t.filter((r) => r.conf >= 4),
  };
}

// ---------- module grade: coursework done, what the exam needs ----------
export function moduleNeed(parts, target) {
  const done = parts.filter((p) => p.mark !== "" && Number(p.weight) > 0).map((p) => ({ mark: Number(p.mark), weight: Number(p.weight) }));
  const w = done.reduce((s, p) => s + p.weight, 0), banked = done.reduce((s, p) => s + (p.mark * p.weight) / 100, 0);
  const left = 100 - w;
  if (left <= 0) return { banked, left: 0, need: null, final: banked };
  return { banked, left, need: ((target - banked) / left) * 100, safe: ((target + 3 - banked) / left) * 100 };
}

// ---------- grade boundaries ----------
/** boundaries: [{ grade, mark }] in any order → the grade for a raw mark, and the marks to the next one */
export function gradeFor(raw, boundaries) {
  const b = boundaries.filter((x) => x.grade && x.mark !== "" && !isNaN(x.mark)).map((x) => ({ grade: x.grade, mark: Number(x.mark) })).sort((a, z) => z.mark - a.mark);
  const i = b.findIndex((x) => raw >= x.mark);
  const got = i === -1 ? null : b[i], next = i === -1 ? b[b.length - 1] : i > 0 ? b[i - 1] : null;
  return { grade: got?.grade || "below the lowest boundary", next: next?.grade || null, toNext: next ? next.mark - raw : 0 };
}

// ---------- units ----------
export const UNITS = {
  mass: { kg: 1e3, g: 1, mg: 1e-3, "µg": 1e-6, ng: 1e-9 },
  volume: { "m³": 1e3, "dm³ (L)": 1, "cm³ (mL)": 1e-3, "µL": 1e-6 },
  amount: { mol: 1, mmol: 1e-3, "µmol": 1e-6, nmol: 1e-9 },
  concentration: { "mol dm⁻³ (M)": 1, "mmol dm⁻³ (mM)": 1e-3, "µmol dm⁻³ (µM)": 1e-6, "nmol dm⁻³ (nM)": 1e-9 },
  energy: { MJ: 1e6, kJ: 1e3, J: 1, kcal: 4184, cal: 4.184 },
  pressure: { atm: 101325, bar: 1e5, kPa: 1e3, Pa: 1, mmHg: 133.322 },
  length: { km: 1e3, m: 1, cm: 1e-2, mm: 1e-3, "µm": 1e-6, nm: 1e-9 },
  time: { day: 86400, h: 3600, min: 60, s: 1, ms: 1e-3 },
};
export function convert(value, kind, from, to) { const u = UNITS[kind]; if (!u || !(from in u) || !(to in u)) return null; const factor = u[from] / u[to]; return { value: value * factor, factor }; }

// ---------- dissertation word splitter ----------
export const SPLITS = {
  empirical: [["Abstract", 0.03], ["Introduction", 0.1], ["Literature review", 0.25], ["Methodology", 0.15], ["Results", 0.2], ["Discussion", 0.2], ["Conclusion", 0.07]],
  humanities: [["Abstract", 0.02], ["Introduction", 0.1], ["Chapter 1", 0.25], ["Chapter 2", 0.25], ["Chapter 3", 0.25], ["Conclusion", 0.13]],
  review: [["Abstract", 0.03], ["Introduction", 0.12], ["Methods of the review", 0.15], ["Themes and findings", 0.45], ["Discussion", 0.17], ["Conclusion", 0.08]],
};
export function splitWords(total, type = "empirical", deadline = null, daysPerWeek = 5, from = new Date()) {
  const parts = (SPLITS[type] || SPLITS.empirical).map(([name, share]) => ({ name, words: Math.round((total * share) / 50) * 50 }));
  const days = deadline ? Math.max(1, Math.round(daysBetween(from, addDays(deadline, -7)) * daysPerWeek / 7)) : null;
  return { parts, days, perDay: days ? Math.ceil(total / days / 50) * 50 : null };
}

// ---------- compound interest and fund fees ----------
export function growth({ start = 0, monthly = 0, years = 10, rate = 5, fee = 0 }) {
  const run = (r) => { let v = start; for (let m = 0; m < years * 12; m++) v = v * (1 + r / 1200) + monthly; return v; };
  const gross = run(rate), net = run(rate - fee), paid = start + monthly * years * 12;
  return { paid, gross, net, drag: gross - net };
}

// ---------- winter break ----------
/** a day-by-day plan from the end of term to the exam: rest days first, light reviews, then focused blocks */
export function winterPlan(start, exam, restDays = 4) {
  const n = daysBetween(start, exam); if (n <= 0) return [];
  return Array.from({ length: n }, (_, i) => {
    const day = addDays(start, i), left = n - i;
    const kind = i < Math.min(restDays, Math.floor(n / 3)) ? "rest" : left <= Math.max(3, Math.round(n * 0.4)) ? "focus" : "light";
    return { day, kind };
  });
}

// ---------- mistake log ----------
export const REASONS = { misread: "Misread the question", forgot: "Forgot a fact or formula", concept: "Didn't understand the idea", rushed: "Rushed or ran out of time", guessed: "Guessed" };
export function mistakeBreakdown(entries) {
  const n = entries.length, by = {};
  for (const e of entries) by[e.reason] = (by[e.reason] || 0) + 1;
  return Object.entries(by).map(([reason, c]) => ({ reason, count: c, share: Math.round((c / n) * 100) })).sort((a, b) => b.count - a.count);
}

// ---------- timers: the shared clock of a focus room ----------
/** pure: where a room is in its cycle (focus then break, aligned to UTC midnight), so everyone sees the same timer */
export function roomPhase(now = Date.now(), focus = 50, rest = 10) {
  const cycle = (focus + rest) * 60e3, into = now % cycle;
  return into < focus * 60e3 ? { phase: "focus", left: focus * 60e3 - into } : { phase: "break", left: cycle - into };
}
const clock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

// ---------- noise for the study timer (Web Audio, nothing downloaded) ----------
let audio = null;
function noise(kind) {
  if (audio) { audio.ctx.close(); audio = null; }
  if (kind === "off") return;
  const ctx = new (window.AudioContext || window.webkitAudioContext)(), len = 2 * ctx.sampleRate, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; if (kind === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w * (kind === "rain" ? 0.35 : 0.2); }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const gain = ctx.createGain(); gain.gain.value = kind === "white" ? 0.08 : 0.5;
  let out = src;
  if (kind === "rain") { const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1200; f.Q.value = 0.6; src.connect(f); out = f; }
  out.connect(gain).connect(ctx.destination); src.start();
  audio = { ctx };
}
function chime() { try { const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 660; g.gain.setValueAtTime(0.2, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 1.2); o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + 1.2); } catch { /* no audio */ } }
export const BREAK_IDEAS = ["Stand up and stretch", "Refill your water", "Step outside for fresh air", "Look at something far away for 20 seconds", "Review 3 flashcards", "Tidy your desk"];

// ---------- on the page ----------
// ---------- science calculators: concentration, dilution, standard deviation, magnification ----------
const num = (v) => (v === "" || v === null || v === undefined || !Number.isFinite(Number(v)) ? null : Number(v));
/** moles = mass ÷ Mr; concentration = moles ÷ volume in dm³ (mol/dm³), and in g/dm³ */
export function concentration({ mass, mr, volume }) {
  const m = num(mass), M = num(mr), v = num(volume);
  if (!(m > 0) || !(M > 0) || !(v > 0)) return null;
  const moles = m / M, dm3 = v / 1000;
  return { moles, dm3, molar: moles / dm3, gPerDm3: m / dm3 };
}
/** C1V1 = C2V2: give three of the four (same units on both sides) and the blank one is found */
export function dilution({ c1, v1, c2, v2 }) {
  const x = { c1: num(c1), v1: num(v1), c2: num(c2), v2: num(v2) };
  const blank = Object.keys(x).filter((k) => x[k] === null);
  if (blank.length !== 1 || Object.values(x).some((v) => v !== null && !(v > 0))) return null;
  const k = blank[0];
  const value = k === "c1" ? (x.c2 * x.v2) / x.v1 : k === "v1" ? (x.c2 * x.v2) / x.c1 : k === "c2" ? (x.c1 * x.v1) / x.v2 : (x.c1 * x.v1) / x.c2;
  return { solved: k, value, ...x, [k]: value };
}
/** mean, sample and population standard deviation, variance and standard error of a list of numbers */
export function describe(values) {
  const xs = (Array.isArray(values) ? values : String(values).split(/[\s,;]+/)).map(num).filter((v) => v !== null);
  const n = xs.length; if (n < 2) return null;
  const mean = xs.reduce((a, b) => a + b, 0) / n, ss = xs.reduce((a, b) => a + (b - mean) ** 2, 0);
  const sorted = [...xs].sort((a, b) => a - b), mid = Math.floor(n / 2);
  const sd = Math.sqrt(ss / (n - 1));
  return { n, mean, median: n % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2, min: sorted[0], max: sorted[n - 1], sd, sdPop: Math.sqrt(ss / n), variance: ss / (n - 1), se: sd / Math.sqrt(n) };
}
const MICRO = { mm: 1000, "µm": 1, nm: 0.001 };
/** magnification = image size ÷ actual size: give two of the three (sizes in mm, µm or nm) */
export function magnification({ image, imageUnit = "mm", actual, actualUnit = "µm", mag }) {
  const I = num(image), A = num(actual), M = num(mag);
  const known = [I, A, M].filter((v) => v !== null).length;
  if (known !== 2 || [I, A, M].some((v) => v !== null && !(v > 0))) return null;
  const iu = I !== null ? I * MICRO[imageUnit] : null, au = A !== null ? A * MICRO[actualUnit] : null;
  if (M === null) return { solved: "mag", mag: iu / au, imageUm: iu, actualUm: au };
  if (A === null) return { solved: "actual", actualUm: iu / M, actual: iu / M / MICRO[actualUnit], mag: M };
  return { solved: "image", imageUm: au * M, image: (au * M) / MICRO[imageUnit], mag: M };
}
// ---------- more science and maths calculators ----------
/** pH at 25 °C from [H+], [OH−] or pH itself (Kw = 1.0 × 10⁻¹⁴) */
export function phCalc({ kind = "h", value }) {
  const v = num(value); if (v === null) return null;
  let h;
  if (kind === "h") { if (!(v > 0)) return null; h = v; }
  else if (kind === "oh") { if (!(v > 0)) return null; h = 1e-14 / v; }
  else { if (v < -2 || v > 16) return null; h = 10 ** -v; }
  const ph = -Math.log10(h);
  return { ph, poh: 14 - ph, h, oh: 1e-14 / h, nature: ph < 7 ? "acidic" : ph > 7 ? "alkaline" : "neutral" };
}
/** percentage yield = actual ÷ theoretical × 100 (same units) */
export function percentYield({ actual, theoretical }) {
  const a = num(actual), t = num(theoretical);
  if (!(a >= 0) || !(t > 0)) return null;
  return { pct: (a / t) * 100 };
}
/** atom economy = Mr of the desired product ÷ total Mr of all reactants × 100 (use the balanced equation's amounts) */
export function atomEconomy({ desired, total }) {
  const d = num(desired), t = num(total);
  if (!(d > 0) || !(t > 0) || d > t) return null;
  return { pct: (d / t) * 100, waste: t - d };
}
/** percentage change from an original value to a new one */
export function percentChange({ from, to }) {
  const a = num(from), b = num(to);
  if (a === null || b === null || a === 0) return null;
  return { pct: ((b - a) / Math.abs(a)) * 100, diff: b - a };
}
/** Hardy–Weinberg from the percentage showing the recessive phenotype (q²) */
export function hardyWeinberg({ recessivePct }) {
  const r = num(recessivePct); if (r === null || r < 0 || r > 100) return null;
  const q2 = r / 100, q = Math.sqrt(q2), p = 1 - q;
  return { q2, q, p, p2: p * p, pq2: 2 * p * q };
}
// chi-squared critical values at p = 0.05 for 1–30 degrees of freedom
export const CHI_05 = [3.841, 5.991, 7.815, 9.488, 11.070, 12.592, 14.067, 15.507, 16.919, 18.307, 19.675, 21.026, 22.362, 23.685, 24.996, 26.296, 27.587, 28.869, 30.144, 31.410, 32.671, 33.924, 35.172, 36.415, 37.652, 38.885, 40.113, 41.337, 42.557, 43.773];
const list = (v) => String(v || "").split(/[\s,;]+/).map(num).filter((x) => x !== null);
/** chi-squared goodness of fit: observed counts against expected ones (blank expected = equal split) */
export function chiSquared({ observed, expected }) {
  const o = list(observed); let e = list(expected);
  if (o.length < 2 || o.some((x) => x < 0)) return null;
  const total = o.reduce((a, b) => a + b, 0);
  if (!e.length) e = o.map(() => total / o.length);
  if (e.length !== o.length || e.some((x) => !(x > 0))) return null;
  const parts = o.map((x, i) => ((x - e[i]) ** 2) / e[i]);
  const chi = parts.reduce((a, b) => a + b, 0), df = o.length - 1, crit = CHI_05[df - 1] ?? null;
  return { chi, df, crit, significant: crit === null ? null : chi > crit, parts, expected: e, smallExpected: e.some((x) => x < 5) };
}
/** Q = m c ΔT: give three, find the fourth (Q in J, m in kg, c in J/kg °C, ΔT in °C) */
export function heatEnergy({ q, m, c, dt }) {
  const x = { q: num(q), m: num(m), c: num(c), dt: num(dt) };
  const blank = Object.keys(x).filter((k) => x[k] === null);
  if (blank.length !== 1) return null;
  const k = blank[0];
  if (Object.entries(x).some(([kk, v]) => v !== null && kk !== "q" && kk !== "dt" && !(v > 0))) return null;
  const v = k === "q" ? x.m * x.c * x.dt : k === "m" ? x.q / (x.c * x.dt) : k === "c" ? x.q / (x.m * x.dt) : x.q / (x.m * x.c);
  if (!Number.isFinite(v)) return null;
  return { solved: k, value: v, ...x, [k]: v };
}
/** round to n significant figures, with standard form */
export function sigFigs({ value, sf }) {
  const v = num(value), n = Math.round(num(sf) ?? 0);
  if (v === null || !(n >= 1 && n <= 15)) return null;
  if (v === 0) return { rounded: "0", standard: "0", n };
  const [mant, exp] = v.toExponential(n - 1).split("e");
  return { rounded: Number(v.toPrecision(n)).toLocaleString("en-GB", { maximumSignificantDigits: n, minimumSignificantDigits: n, useGrouping: false }), standard: `${mant} × 10^${Number(exp)}`, n };
}
// ---------- UCAS Tariff points (UCAS Tariff tables, for qualifications taken from 2017) ----------
export const UCAS = {
  "A level": { "A*": 56, A: 48, B: 40, C: 32, D: 24, E: 16 },
  "AS level": { A: 20, B: 16, C: 12, D: 10, E: 6 },
  "EPQ": { "A*": 28, A: 24, B: 20, C: 16, D: 12, E: 8 },
  "Scottish Higher": { A: 33, B: 27, C: 21, D: 15 },
  "Scottish Advanced Higher": { A: 56, B: 48, C: 40, D: 32 },
  "BTEC Extended Diploma": { "D*D*D*": 168, "D*D*D": 160, "D*DD": 152, DDD: 144, DDM: 128, DMM: 112, MMM: 96, MMP: 80, MPP: 64, PPP: 48 },
};
/** total UCAS points for a list of "Qualification|Grade" picks (blank picks ignored) */
export function ucasPoints(picks) {
  const rows = (picks || []).filter(Boolean).map((p) => { const [q, g] = String(p).split("|"); const pts = UCAS[q]?.[g]; return pts === undefined ? null : { q, g, pts }; }).filter(Boolean);
  return { rows, total: rows.reduce((a, r) => a + r.pts, 0) };
}

// ---------- formulae: relative formula mass, empirical formula, balancing equations ----------
// relative atomic masses as rounded on GCSE and A level data sheets (Cl 35.5, Cu 63.5)
export const AR = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40,
  Ti: 48, V: 51, Cr: 52, Mn: 55, Fe: 56, Co: 59, Ni: 59, Cu: 63.5, Zn: 65, Ga: 70, Ge: 73, As: 75, Se: 79, Br: 80, Kr: 84, Rb: 85, Sr: 88, Ag: 108, Sn: 119, I: 127, Xe: 131, Cs: 133, Ba: 137, Pt: 195, Au: 197, Hg: 201, Pb: 207 };
const SUBS = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
/** element counts in a formula: brackets, and water of crystallisation after · or . (CuSO4·5H2O). null if it can't be read */
export function parseFormula(text) {
  const src = String(text || "").replace(/[₀-₉]/g, (c) => SUBS[c]).replace(/\s+/g, "");
  if (!src || !/^[A-Za-z0-9()[\]·.*]+$/.test(src)) return null;
  const parts = src.split(/[·.*]/), total = {};
  for (const part of parts) {
    const m = part.match(/^(\d*)(.+)$/); if (!m || !m[2]) return null;
    const mult = Number(m[1] || 1), stack = [{}]; let i = 0; const f = m[2];
    while (i < f.length) {
      const ch = f[i];
      if (ch === "(" || ch === "[") { stack.push({}); i++; continue; }
      if (ch === ")" || ch === "]") {
        if (stack.length < 2) return null; i++; let d = ""; while (/\d/.test(f[i] || "")) d += f[i++];
        const inner = stack.pop(), k = Number(d || 1); for (const [e, c] of Object.entries(inner)) stack.at(-1)[e] = (stack.at(-1)[e] || 0) + c * k; continue;
      }
      const em = f.slice(i).match(/^([A-Z][a-z]?)(\d*)/); if (!em) return null;
      stack.at(-1)[em[1]] = (stack.at(-1)[em[1]] || 0) + Number(em[2] || 1); i += em[0].length;
    }
    if (stack.length !== 1) return null;
    for (const [e, c] of Object.entries(stack[0])) total[e] = (total[e] || 0) + c * mult;
  }
  return Object.keys(total).length ? total : null;
}
/** Mr of a formula, with each element's share; unknown elements are named */
export function formulaMass({ formula }) {
  const counts = parseFormula(formula); if (!counts) return null;
  const unknown = Object.keys(counts).filter((e) => !(e in AR)); if (unknown.length) return { unknown };
  const parts = Object.entries(counts).map(([el, n]) => ({ el, n, ar: AR[el], sub: AR[el] * n }));
  const mr = parts.reduce((a, p) => a + p.sub, 0);
  return { mr: Math.round(mr * 100) / 100, parts: parts.map((p) => ({ ...p, pct: (p.sub / mr) * 100 })) };
}
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const SUB_OUT = (s) => s.replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
/** empirical formula from masses or percentages of each element; molecular formula too when the Mr is given */
export function empiricalFormula({ elements, mr }) {
  const rows = (elements || []).map(({ el, value }) => ({ el: String(el || "").trim(), v: num(value) })).filter((r) => r.el && r.v !== null);
  if (rows.length < 2 || rows.some((r) => !(r.el in AR) || !(r.v > 0))) return null;
  const moles = rows.map((r) => ({ ...r, mol: r.v / AR[r.el] })), min = Math.min(...moles.map((r) => r.mol));
  const ratio = moles.map((r) => ({ ...r, ratio: r.mol / min }));
  let k = 1; for (; k <= 8; k++) if (ratio.every((r) => Math.abs(r.ratio * k - Math.round(r.ratio * k)) < 0.1)) break;
  if (k > 8) return null;
  const whole = ratio.map((r) => ({ ...r, n: Math.round(r.ratio * k) }));
  const text = whole.map((r) => r.el + (r.n > 1 ? r.n : "")).join(""), emr = whole.reduce((a, r) => a + AR[r.el] * r.n, 0);
  const res = { rows: whole, k, formula: SUB_OUT(text), empiricalMr: emr };
  const M = num(mr);
  if (M > 0) { const f = Math.round(M / emr); if (f >= 1 && Math.abs(M / emr - f) < 0.05) res.molecular = SUB_OUT(whole.map((r) => r.el + (r.n * f > 1 ? r.n * f : "")).join("")), res.factor = f; else res.mismatch = true; }
  return res;
}
/** balance a chemical equation ("Fe + O2 -> Fe2O3"): the smallest whole-number coefficients, or why it can't */
export function balanceEquation({ equation }) {
  const sides = String(equation || "").replace(/→|⟶|=|-->/g, "->").split("->");
  if (sides.length !== 2) return { error: "Write it with an arrow, e.g. Fe + O2 -> Fe2O3." };
  const species = sides.map((s) => s.split(/\s*\+\s*/).map((x) => x.trim().replace(/^\d+(?=[A-Z(])/, "")).filter(Boolean));
  if (!species[0].length || !species[1].length) return { error: "Put at least one substance on each side." };
  const all = [...species[0], ...species[1]], counts = all.map(parseFormula);
  if (counts.some((c) => !c)) return { error: `Couldn't read ${all[counts.findIndex((c) => !c)]}. Use symbols like H2O, Ca(OH)2 or CuSO4.5H2O.` };
  const els = [...new Set(counts.flatMap((c) => Object.keys(c)))];
  const left = new Set(counts.slice(0, species[0].length).flatMap((c) => Object.keys(c))), right = new Set(counts.slice(species[0].length).flatMap((c) => Object.keys(c)));
  const missing = els.filter((e) => !left.has(e) || !right.has(e));
  if (missing.length) return { error: `${missing.join(", ")} appear${missing.length === 1 ? "s" : ""} on only one side, so it can't balance. Check the formulas.` };
  // rows: elements; columns: species (products negative). Find the null space by exact fraction elimination.
  const F = (n, d = 1n) => { const g = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; }; if (d < 0n) { n = -n; d = -d; } const k = g(n, d) || 1n; return [n / k, d / k]; };
  const sub = (a, b) => F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]), mul = (a, b) => F(a[0] * b[0], a[1] * b[1]), div = (a, b) => F(a[0] * b[1], a[1] * b[0]);
  const cols = all.length, m = els.map((e) => counts.map((c, j) => F(BigInt((c[e] || 0) * (j < species[0].length ? 1 : -1)))));
  const pivots = []; let r = 0;
  for (let c = 0; c < cols && r < m.length; c++) {
    const p = m.findIndex((row, i) => i >= r && row[c][0] !== 0n); if (p < 0) continue;
    [m[r], m[p]] = [m[p], m[r]]; const pv = m[r][c]; m[r] = m[r].map((x) => div(x, pv));
    for (let i = 0; i < m.length; i++) if (i !== r && m[i][c][0] !== 0n) { const f = m[i][c]; m[i] = m[i].map((x, j) => sub(x, mul(f, m[r][j]))); }
    pivots.push(c); r++;
  }
  const free = [...Array(cols).keys()].filter((c) => !pivots.includes(c));
  if (free.length !== 1) return { error: free.length ? "This equation can be balanced in more than one way (it's really two reactions). Split it up, or check the formulas." : "This equation can't be balanced. Check the formulas." };
  const fc = free[0], x = Array(cols).fill(null); x[fc] = F(1n);
  pivots.forEach((c, i) => { x[c] = F(-m[i][fc][0], m[i][fc][1]); });
  const lcm = x.reduce((a, v) => (a * v[1]) / (() => { let p = a, q = v[1]; while (q) [p, q] = [q, p % q]; return p; })(), 1n);
  let ints = x.map((v) => Number((v[0] * lcm) / v[1]));
  if (ints.every((v) => v < 0)) ints = ints.map((v) => -v);
  if (ints.some((v) => v <= 0)) return { error: "This equation can't be balanced with these substances on these sides. Check the formulas." };
  const g = ints.reduce((a, b) => gcd(a, b)); ints = ints.map((v) => v / g);
  const nL = species[0].length, show = (list, off) => list.map((sp, i) => `${ints[off + i] > 1 ? ints[off + i] : ""}${SUB_OUT(sp)}`).join(" + ");
  return { coefficients: ints, balanced: `${show(species[0], 0)} → ${show(species[1], nL)}`, elements: els.map((e) => ({ el: e, n: counts.slice(0, nL).reduce((a, c, i) => a + (c[e] || 0) * ints[i], 0) })) };
}

// ---------- physics: speed, distance and time; Ohm's law ----------
const DIST = { m: 1, km: 1000 }, TIME = { s: 1, min: 60, h: 3600 }, SPEED = { "m/s": 1, "km/h": 1000 / 3600 };
/** give two of speed, distance and time (any units listed) and get the third, in SI and everyday units */
export function speedDistanceTime({ speed, speedUnit = "m/s", distance, distanceUnit = "m", time, timeUnit = "s" }) {
  const v = num(speed), d = num(distance), t = num(time), known = [v, d, t].filter((x) => x !== null).length;
  if (known !== 2 || [v, d, t].some((x) => x !== null && !(x > 0))) return null;
  const vs = v !== null ? v * SPEED[speedUnit] : null, ds = d !== null ? d * DIST[distanceUnit] : null, ts = t !== null ? t * TIME[timeUnit] : null;
  if (vs === null) return { find: "speed", ms: ds / ts, kmh: (ds / ts) * 3.6, ds, ts };
  if (ds === null) return { find: "distance", m: vs * ts, km: (vs * ts) / 1000, vs, ts };
  return { find: "time", s: ds / vs, ds, vs };
}
/** Ohm's law: give two of voltage, current and resistance; power too */
export function ohmsLaw({ voltage, current, resistance }) {
  const V = num(voltage), I = num(current), R = num(resistance), known = [V, I, R].filter((x) => x !== null).length;
  if (known !== 2 || [V, I, R].some((x) => x !== null && !(x > 0))) return null;
  if (V === null) return { find: "voltage", V: I * R, I, R, P: I * I * R };
  if (I === null) return { find: "current", V, I: V / R, R, P: (V * V) / R };
  return { find: "resistance", V, I, R: V / I, P: V * I };
}
const out = (root) => root.querySelector(".result");
// "turn this working into flashcards": the calculator's result, as notes, opens in the app ready to make a study pack
if (typeof document !== "undefined") document.addEventListener("click", (e) => {
  const a = e.target.closest?.("a[data-save-result]"); if (!a) return;
  const text = a.closest(".tool, form, section, main")?.querySelector(".result")?.innerText?.trim();
  if (text) a.href = `/app.html#/new?title=${encodeURIComponent(a.dataset.saveResult)}&text=${encodeURIComponent(text.slice(0, 3000))}`;
});
const fx = (v, d = 3) => Number(v).toLocaleString("en-GB", { maximumSignificantDigits: d });
const saveLink = (t) => ` Or <a href="/app.html#/new" data-save-result="${t}">turn this working into flashcards</a>.`;
const TOOLS = {
  ucas(root) {
    formTool(root, "ucas", (f) => {
      const r = ucasPoints([1, 2, 3, 4, 5].map((k) => f[`g${k}`]));
      if (!r.rows.length) { out(root).textContent = "Choose a qualification and grade in at least one box."; return; }
      out(root).innerHTML = `<span class="big">${r.total} UCAS points</span>${r.rows.map((x) => `${esc(x.q)} ${esc(x.g)}: ${x.pts}`).join(" · ")}. Universities may ask for grades (such as AAB) rather than points, so check each course's entry requirements on its page or on UCAS.`;
      setNext(root, `plan the months before your exams with the <a href="/tools/a-level-exam-countdown/">A level exam countdown</a>.${saveLink("UCAS points")}`);
    });
  },
  mr(root) {
    formTool(root, "mr", (f) => {
      const r = formulaMass(f);
      if (!r) { out(root).textContent = "Type a formula using element symbols, e.g. H2O, Ca(OH)2 or CuSO4.5H2O."; return; }
      if (r.unknown) { out(root).textContent = `Gradify doesn't have a relative atomic mass for ${r.unknown.join(", ")}. Check the capital letters (Co is cobalt, CO is carbon monoxide).`; return; }
      out(root).innerHTML = `<span class="big">Mr = ${fx(r.mr, 6)}</span>${r.parts.map((p) => `${p.el}: ${p.n} × ${p.ar} = ${fx(p.sub, 6)} (${p.pct.toFixed(1)}%)`).join("<br>")}<br>Add them up: ${r.parts.map((p) => fx(p.sub, 6)).join(" + ")} = ${fx(r.mr, 6)}. Mr has no units; the molar mass is ${fx(r.mr, 6)} g/mol.`;
      setNext(root, `use it to find the concentration with the <a href="/tools/molarity-calculator/">molarity calculator</a>.${saveLink("Relative formula mass")}`);
    });
  },
  empirical(root) {
    formTool(root, "empirical", (f) => {
      const elements = [1, 2, 3, 4].map((k) => ({ el: f[`el${k}`], value: f[`v${k}`] }));
      const r = empiricalFormula({ elements, mr: f.mr });
      if (!r) { out(root).textContent = "Enter at least two elements (symbols like C, H, O) and their masses or percentages, above zero."; return; }
      out(root).innerHTML = `<span class="big">Empirical formula: ${r.formula}</span><ol>${r.rows.map((x) => `<li>${esc(x.el)}: ${x.v} ÷ ${AR[x.el]} = ${fx(x.mol, 4)} mol, ÷ smallest = ${fx(x.ratio, 3)}${r.k > 1 ? `, × ${r.k} = ${fx(x.ratio * r.k, 3)}` : ""} → ${x.n}</li>`).join("")}</ol>${r.molecular ? `Empirical formula mass = ${fx(r.empiricalMr, 5)}; ${f.mr} ÷ ${fx(r.empiricalMr, 5)} = ${r.factor}, so the molecular formula is <b>${r.molecular}</b>.` : r.mismatch ? `The Mr you gave isn't a whole-number multiple of ${fx(r.empiricalMr, 5)}: check it.` : "Add the Mr to get the molecular formula."}`;
      setNext(root, `check the Mr with the <a href="/tools/relative-formula-mass-calculator/">relative formula mass calculator</a>.${saveLink("Empirical formula")}`);
    });
  },
  balance(root) {
    formTool(root, "balance", (f) => {
      const r = balanceEquation(f);
      if (r.error) { out(root).textContent = r.error; return; }
      out(root).innerHTML = `<span class="big">${esc(r.balanced)}</span>Atoms on each side: ${r.elements.map((x) => `${x.el} ${x.n}`).join(" · ")}. The numbers in front (coefficients) change; the formulas never do.`;
      setNext(root, `find the masses involved with the <a href="/tools/relative-formula-mass-calculator/">relative formula mass calculator</a>.${saveLink("Balanced equation")}`);
    });
  },
  sdt(root) {
    formTool(root, "sdt", (f) => {
      const r = speedDistanceTime(f);
      if (!r) { out(root).textContent = "Fill in exactly two of speed, distance and time (above zero), and leave the one you want blank."; return; }
      out(root).innerHTML = r.find === "speed" ? `<span class="big">${fx(r.ms)} m/s</span>(${fx(r.kmh)} km/h). Speed = distance ÷ time = ${fx(r.ds, 6)} m ÷ ${fx(r.ts, 6)} s.`
        : r.find === "distance" ? `<span class="big">${fx(r.m)} m</span>(${fx(r.km)} km). Distance = speed × time = ${fx(r.vs, 4)} m/s × ${fx(r.ts, 6)} s.`
        : `<span class="big">${fx(r.s)} s</span>(${fx(r.s / 60)} minutes, ${fx(r.s / 3600)} hours). Time = distance ÷ speed = ${fx(r.ds, 6)} m ÷ ${fx(r.vs, 4)} m/s.`;
      setNext(root, `convert other units with the <a href="/tools/unit-converter/">unit converter</a>.${saveLink("Speed, distance and time")}`);
    });
  },
  ohm(root) {
    formTool(root, "ohm", (f) => {
      const r = ohmsLaw(f);
      if (!r) { out(root).textContent = "Fill in exactly two of voltage, current and resistance (above zero), and leave the one you want blank."; return; }
      const big = r.find === "voltage" ? `${fx(r.V)} V` : r.find === "current" ? `${fx(r.I)} A` : `${fx(r.R)} Ω`;
      const how = r.find === "voltage" ? `V = I × R = ${fx(r.I, 6)} × ${fx(r.R, 6)}` : r.find === "current" ? `I = V ÷ R = ${fx(r.V, 6)} ÷ ${fx(r.R, 6)}` : `R = V ÷ I = ${fx(r.V, 6)} ÷ ${fx(r.I, 6)}`;
      out(root).innerHTML = `<span class="big">${big}</span>${how}. Power = V × I = ${fx(r.P)} W.`;
      setNext(root, `practise rearranging with the <a href="/tools/speed-distance-time-calculator/">speed, distance and time calculator</a>.${saveLink("Ohm's law")}`);
    });
  },
  cram(root) {
    formTool(root, "cram", (f) => {
      const topics = String(f.topics || "").split(/\n|,/).map((t) => t.trim()).filter(Boolean);
      const p = cramPlan(Number(f.hours) || 48, topics.length ? topics : Array(Number(f.count) || 6).fill(""), Number(f.sleep) || 8);
      out(root).innerHTML = `<span class="big">${fmt(p.study)} study hours</span>after ${p.sleep} hours of sleep and breaks. Spend them like this:<ol>${p.blocks.map((b) => `<li><b>${b.name}: ${fmt(b.hours)} h.</b> ${b.what}.</li>`).join("")}</ol>${topics.length ? `About ${hm(p.perTopic)} of core time per topic, in this order: ${topics.map(esc).join(" → ")}.` : `About ${hm(p.perTopic)} of core time per topic.`} Sleep is not optional: memories are consolidated overnight.`;
      setNext(root, `${NOTES}, then <a href="/guides/how-to-revise-in-two-weeks/">read the triage method</a>.`);
    });
  },
  deadline(root) {
    let plan = null;
    if (!root.querySelector("[name=due]").value) root.querySelector("[name=due]").value = addDays(new Date(), 21).toISOString().slice(0, 10);
    formTool(root, "deadline", (f) => {
      plan = deadlinePlan(new Date(`${f.due}T00:00`), Number(f.hours) || 20, Number(f.days) || 5);
      out(root).innerHTML = `<span class="big">${fmt(plan.perDay)} h a working day</span>over ${plan.workDays} working days, finishing two days early.${plan.tight ? " <b>That's tight:</b> cut the research stage and draft today." : ""}<ol>${plan.milestones.map((m) => `<li><b>${esc(m.name)}</b>${m.hours ? ` (${fmt(m.hours)} h)` : ""}: done by ${longDay(m.by)}</li>`).join("")}</ol>`;
      setNext(root, `<a href="/checklists/proofreading/">use the proofreading checklist</a> in your buffer, and <a href="/tools/citation-helper/">format your references</a>.`);
    });
    root.querySelector("[data-ics]").addEventListener("click", () => download("gradify-deadline.ics", icsEvents(plan.milestones.map((m) => ({ date: m.by, title: m.name }))), "text/calendar"));
  },
  timetable(root) {
    const row = () => `<div class="row"><div><label>Exam</label><input name="name" maxlength="40"></div><div><label>Date</label><input name="date" type="date"></div><div><label>Weight 1–5</label><input name="weight" type="number" min="1" max="5" value="3"></div><div><label>Difficulty 1–5</label><input name="difficulty" type="number" min="1" max="5" value="3"></div><button type="button" class="icon" data-del aria-label="Remove this exam">✕</button></div>`;
    rowsTool(root, "timetable", row, val, (rows) => {
      const t = timetable(rows.map((r) => ({ ...r, date: r.date ? new Date(`${r.date}T00:00`) : null, weight: Number(r.weight), difficulty: Number(r.difficulty) })));
      if (!t.days.length) { out(root).textContent = "Add at least one exam with a future date."; return; }
      out(root).innerHTML = `<b>Start with:</b> ${t.order.map((o) => `${esc(o.name)} (${o.days} day${o.days === 1 ? "" : "s"})`).join(" → ")}<ol class="days">${t.days.map((d) => `<li>${longDay(d.day)}: <b>${esc(d.exam)}</b></li>`).join("")}</ol>Each day goes to the exam with the most revision still needed per day left, so a heavy, close exam gets time first. Keep 15 minutes of flashcards for the others every day.`;
      setNext(root, `<a href="/study-plan/">match each exam to a week-by-week study plan</a>.`);
    });
  },
  hours(root) {
    formTool(root, "hours", (f) => {
      const h = studyHours(Number(f.lectures) || 0, Number(f.weeks) || 1, Number(f.conf) || 3);
      out(root).innerHTML = `<span class="big">${h.total} hours</span>of revision, about <b>${fmt(h.weekly)} hours a week</b> for ${f.weeks} weeks. That's roughly ${fmt(CONF_FACTOR[f.conf] || 1.4)} hours of revision per lecture hour at your confidence level. Start with your lowest-confidence unit.`;
      setNext(root, `<a href="/tools/topic-prioritiser/">rank your topics</a>, then ${NOTES}.`);
    });
  },
  reading(root) {
    formTool(root, "reading", (f) => {
      const words = String(f.text || "").trim() ? f.text.trim().split(/\s+/).length : 0;
      const r = readingTime({ pages: Number(f.pages) || 0, words, density: f.density });
      out(root).innerHTML = `<span class="big">${hm(r.read)}</span>to read ${r.words.toLocaleString("en-GB")} words of ${DENSITY[f.density].label}. Add ${hm(r.notes)} for active notes and three 10-minute reviews: <b>${hm(r.total)} in all</b>.`;
      setNext(root, r.total > 120 ? `<a href="/pdf-to-flashcards/">compress the PDF into a study pack</a> once you've read it.` : `<a href="/notes-to-cheat-sheet/">condense it into a one-page sheet</a>.`);
    });
  },
  prioritise(root) {
    const row = () => `<div class="row"><div><label>Topic</label><input name="topic" maxlength="60"></div><div><label>Exam weight 1–5</label><input name="weight" type="number" min="1" max="5" value="3"></div><div><label>Confidence 1–5</label><input name="conf" type="number" min="1" max="5" value="3"></div><button type="button" class="icon" data-del aria-label="Remove this topic">✕</button></div>`;
    rowsTool(root, "prioritise", row, val, (rows) => {
      const p = prioritise(rows), li = (l) => (l.length ? `<ul>${l.map((r) => `<li>${esc(r.topic)}</li>`).join("")}</ul>` : "<p>None.</p>");
      out(root).innerHTML = `<h2 class="h3">1. Urgent, high-yield: start here</h2>${li(p.first)}<h2 class="h3">2. Build confidence next</h2>${li(p.next)}<h2 class="h3">3. Quick polish later</h2>${li(p.later)}`;
      setNext(root, p.first.length ? `<a href="/tools/cram-planner/">plan the hours for "${esc(p.first[0].topic)}" and the rest</a>.` : "");
    });
  },
  module(root) {
    const row = () => `<div class="row two"><div><label>Mark %</label><input name="mark" type="number" min="0" max="100" step="0.1"></div><div><label>Weight %</label><input name="weight" type="number" min="0" max="100"></div><button type="button" class="icon" data-del aria-label="Remove this assessment">✕</button></div>`;
    {
      const go = (rows) => {
        const t = Number(root.querySelector("[name=target]").value), m = moduleNeed(rows, t);
        if (m.need === null) { out(root).innerHTML = `<span class="big">${fmt(m.final)}%</span>is your module mark: every assessment is in.`; return; }
        out(root).innerHTML = m.need <= 0 ? `<span class="big">0%</span>You've already banked ${fmt(m.banked)} marks: ${t}% is safe.` : `<span class="big">${fmt(m.need)}%</span>on the remaining ${fmt(m.left, 0)}% (your exam) gets you ${t}%. Aim for <b>${fmt(Math.min(100, m.safe))}%</b> to be safe.${m.need > 100 ? " That's over 100%, so this target isn't reachable." : ""}`;
        setNext(root, m.need > 75 ? `<a href="/tools/cram-planner/">plan the hours</a> and ${NOTES}.` : `<a href="/tools/exam-countdown/">count down to the exam</a>.`);
      };
      rowsTool(root, "module", row, val, go);
      root.querySelector("[name=target]").addEventListener("change", () => root.dispatchEvent(new Event("input")));
    }
  },
  boundaries(root) {
    formTool(root, "boundaries", (f) => {
      const b = String(f.table || "").split("\n").map((l) => l.split(/[:=,\t]/)).filter((p) => p.length >= 2).map(([grade, mark]) => ({ grade: grade.trim(), mark: mark.trim() }));
      const raw = Number(f.raw), max = Number(f.max) || 0, g = gradeFor(raw, b);
      out(root).innerHTML = `<span class="big">${esc(g.grade)}</span>${max ? `${raw} out of ${max} is ${fmt((raw / max) * 100)}%. ` : ""}${g.next ? `You're <b>${g.toNext} mark${g.toNext === 1 ? "" : "s"}</b> off ${esc(g.next)}.` : "That's the top grade."}`;
      setNext(root, g.next ? `${g.toNext} marks is one or two questions: <a href="/tools/mistake-log/">log the ones you dropped</a> and ${NOTES}.` : "");
    });
  },
  ph(root) {
    formTool(root, "ph", (f) => {
      const r = phCalc(f);
      if (!r) { out(root).textContent = "Enter a concentration above zero (mol/dm³), or a pH."; return; }
      const sf = (v) => v.toLocaleString("en-GB", { minimumSignificantDigits: 3, maximumSignificantDigits: 3 }), e = (v) => v.toExponential(2).replace(/e([+-]?\d+)/, " × 10^$1");
      out(root).innerHTML = `<span class="big">pH ${r.ph.toFixed(2)}</span>${r.nature.replace(/^./, (c) => c.toUpperCase())}. [H⁺] = ${e(r.h)} mol/dm³; [OH⁻] = ${e(r.oh)} mol/dm³; pOH = ${r.poh.toFixed(2)}. pH = −log₁₀[H⁺]; at 25 °C, pH + pOH = 14 (Kw = 1.0 × 10⁻¹⁴). For a strong acid, [H⁺] is the acid's concentration (× 2 for H₂SO₄ if fully dissociated).`;
      setNext(root, `revise it in <a href="/topics/chemistry/">Chemistry topics</a>, or ${NOTES}. Or <a href="/app.html#/new" data-save-result="pH calculation">turn this working into flashcards</a>.`);
    });
  },
  yield(root) {
    formTool(root, "yield", (f) => {
      const r = percentYield(f);
      if (!r) { out(root).textContent = "Enter the actual yield and the theoretical yield (above zero), in the same units."; return; }
      out(root).innerHTML = `<span class="big">${r.pct.toLocaleString("en-GB", { maximumFractionDigits: 1 })}%</span>Percentage yield = actual ÷ theoretical × 100 = ${f.actual} ÷ ${f.theoretical} × 100.${r.pct > 100 ? " Over 100% usually means the product is still wet or impure." : ""}`;
      setNext(root, `compare it with the <a href="/tools/atom-economy-calculator/">atom economy</a> of the reaction. Or <a href="/app.html#/new" data-save-result="Percentage yield">turn this working into flashcards</a>.`);
    });
  },
  atom(root) {
    formTool(root, "atom", (f) => {
      const r = atomEconomy(f);
      if (!r) { out(root).textContent = "Enter the Mr of the desired product and the total Mr of the reactants (the product can't be more than the total)."; return; }
      out(root).innerHTML = `<span class="big">${r.pct.toLocaleString("en-GB", { maximumFractionDigits: 1 })}%</span>Atom economy = Mr of desired product ÷ total Mr of reactants × 100 = ${f.desired} ÷ ${f.total} × 100. ${r.waste.toLocaleString("en-GB", { maximumFractionDigits: 2 })} of the ${f.total} ends up in by-products. Multiply each Mr by its number in the balanced equation first.`;
      setNext(root, `work out how much you actually made with the <a href="/tools/percentage-yield-calculator/">percentage yield calculator</a>. Or <a href="/app.html#/new" data-save-result="Atom economy">turn this working into flashcards</a>.`);
    });
  },
  pchange(root) {
    formTool(root, "pchange", (f) => {
      const r = percentChange(f);
      if (!r) { out(root).textContent = "Enter the original value (not zero) and the new value."; return; }
      const p = r.pct.toLocaleString("en-GB", { maximumFractionDigits: 2 });
      out(root).innerHTML = `<span class="big">${r.pct > 0 ? "+" : ""}${p}%</span>${r.pct >= 0 ? "An increase" : "A decrease"} of ${Math.abs(r.diff).toLocaleString("en-GB", { maximumFractionDigits: 4 })}. Percentage change = (new − original) ÷ original × 100. Always divide by the original value, not the new one.`;
      setNext(root, `check your spread of results with the <a href="/tools/standard-deviation-calculator/">standard deviation calculator</a>. Or <a href="/app.html#/new" data-save-result="Percentage change">turn this working into flashcards</a>.`);
    });
  },
  hw(root) {
    formTool(root, "hw", (f) => {
      const r = hardyWeinberg(f);
      if (!r) { out(root).textContent = "Enter the percentage of the population showing the recessive trait (0 to 100)."; return; }
      const s = (v) => v.toLocaleString("en-GB", { minimumSignificantDigits: 3, maximumSignificantDigits: 3 }), pc = (v) => (v * 100).toLocaleString("en-GB", { maximumFractionDigits: 1 });
      out(root).innerHTML = `<span class="big">${pc(r.pq2)}% carriers</span><table><tbody><tr><th>q² (homozygous recessive)</th><td>${s(r.q2)} (${pc(r.q2)}%)</td></tr><tr><th>q (recessive allele)</th><td>${s(r.q)}</td></tr><tr><th>p = 1 − q (dominant allele)</th><td>${s(r.p)}</td></tr><tr><th>p² (homozygous dominant)</th><td>${s(r.p2)} (${pc(r.p2)}%)</td></tr><tr><th>2pq (heterozygous carriers)</th><td>${s(r.pq2)} (${pc(r.pq2)}%)</td></tr></tbody></table>Assumes Hardy–Weinberg equilibrium: a large population, random mating, and no selection, mutation or migration.`;
      setNext(root, `test whether results fit a prediction with the <a href="/tools/chi-squared-calculator/">chi-squared calculator</a>. Or <a href="/app.html#/new" data-save-result="Hardy-Weinberg">turn this working into flashcards</a>.`);
    });
  },
  chi(root) {
    formTool(root, "chi", (f) => {
      const r = chiSquared(f);
      if (!r) { out(root).textContent = "Enter at least two observed counts, and either the same number of expected counts or leave expected blank for an equal split."; return; }
      const s = (v) => v.toLocaleString("en-GB", { maximumFractionDigits: 3 });
      out(root).innerHTML = `<span class="big">χ² = ${s(r.chi)}</span>Degrees of freedom = ${r.df} (categories − 1). ${r.crit === null ? "For more than 30 degrees of freedom, look up the critical value in a full table." : `Critical value at p = 0.05: ${r.crit}. ${r.significant ? `${s(r.chi)} is bigger, so the difference is <b>significant</b>: reject the null hypothesis (the observed results don't fit the expected ones).` : `${s(r.chi)} is smaller, so the difference is <b>not significant</b>: accept the null hypothesis (any difference is likely to be chance).`}`}${r.smallExpected ? " Careful: some expected counts are below 5, which makes the test unreliable." : ""} χ² = Σ (O − E)² ÷ E.`;
      setNext(root, `read about <a href="/terms/p-value/">p-values</a> and <a href="/terms/null-hypothesis/">the null hypothesis</a>. Or <a href="/app.html#/new" data-save-result="Chi-squared test">turn this working into flashcards</a>.`);
    });
  },
  shc(root) {
    formTool(root, "shc", (f) => {
      const r = heatEnergy(f);
      if (!r) { out(root).textContent = "Fill in three of the four boxes (mass and c above zero), leaving the one you want blank."; return; }
      const names = { q: "Energy, Q", m: "Mass, m", c: "Specific heat capacity, c", dt: "Temperature change, ΔT" }, units = { q: "J", m: "kg", c: "J/kg °C", dt: "°C" };
      const s = (v) => v.toLocaleString("en-GB", { minimumSignificantDigits: 3, maximumSignificantDigits: 3 });
      out(root).innerHTML = `<span class="big">${names[r.solved]} = ${s(r.value)} ${units[r.solved]}</span>Q = m × c × ΔT: ${s(r.q)} J = ${s(r.m)} kg × ${s(r.c)} J/kg °C × ${s(r.dt)} °C. Mass must be in kg (grams ÷ 1,000).`;
      setNext(root, `revise it in <a href="/terms/specific-heat-capacity/">specific heat capacity explained</a>. Or <a href="/app.html#/new" data-save-result="Specific heat capacity (Q = mcΔT)">turn this working into flashcards</a>.`);
    });
  },
  sigfig(root) {
    formTool(root, "sigfig", (f) => {
      const r = sigFigs(f);
      if (!r) { out(root).textContent = "Enter a number and how many significant figures (1 to 15)."; return; }
      out(root).innerHTML = `<span class="big">${esc(r.rounded)}</span>${esc(String(f.value))} to ${r.n} significant figure${r.n === 1 ? "" : "s"}. In standard form: ${esc(r.standard)}. Leading zeros never count; zeros between digits, and trailing zeros after a decimal point, do.`;
      setNext(root, `see the rules in <a href="/terms/significant-figures/">significant figures explained</a>. Or <a href="/app.html#/new" data-save-result="Significant figures">turn this working into flashcards</a>.`);
    });
  },
  conc(root) {
    formTool(root, "conc", (f) => {
      const r = concentration(f);
      if (!r) { out(root).textContent = "Enter the mass, Mr and volume (all above zero)."; return; }
      const sig = (v) => v.toLocaleString("en-GB", { minimumSignificantDigits: 3, maximumSignificantDigits: 3 });
      out(root).innerHTML = `<span class="big">${sig(r.molar)} mol/dm³</span>Moles = mass ÷ Mr = ${sig(Number(f.mass))} ÷ ${sig(Number(f.mr))} = <b>${sig(r.moles)} mol</b>. Volume = ${sig(Number(f.volume))} cm³ = ${sig(r.dm3)} dm³. Concentration = moles ÷ volume = ${sig(r.molar)} mol/dm³ (${sig(r.gPerDm3)} g/dm³). Given to 3 significant figures.`;
      setNext(root, `check the units with the <a href="/tools/unit-converter/">unit converter</a>, or ${NOTES}. Or <a href="/app.html#/new" data-save-result="Molarity calculation">turn this working into flashcards</a>.`);
    });
  },
  dilute(root) {
    formTool(root, "dilute", (f) => {
      const r = dilution(f);
      if (!r) { out(root).textContent = "Fill in three of the four boxes, leaving the one you want blank."; return; }
      const names = { c1: "starting concentration (C₁)", v1: "volume of stock (V₁)", c2: "final concentration (C₂)", v2: "final volume (V₂)" };
      const sig = (v) => v.toLocaleString("en-GB", { minimumSignificantDigits: 3, maximumSignificantDigits: 3 });
      out(root).innerHTML = `<span class="big">${names[r.solved].replace(/^./, (c) => c.toUpperCase())} = ${sig(r.value)}</span>C₁V₁ = C₂V₂: ${sig(r.c1)} × ${sig(r.v1)} = ${sig(r.c2)} × ${sig(r.v2)}.${r.solved === "v1" ? ` Take ${sig(r.v1)} of the stock and make it up to ${sig(r.v2)} with solvent (add ${sig(r.v2 - r.v1)}).` : ""} Use the same units on both sides.`;
      setNext(root, `work out a stock concentration with the <a href="/tools/molarity-calculator/">molarity calculator</a>. Or <a href="/app.html#/new" data-save-result="Dilution calculation (C1V1 = C2V2)">turn this working into flashcards</a>.`);
    });
  },
  sd(root) {
    formTool(root, "sd", (f) => {
      const r = describe(f.values || "");
      if (!r) { out(root).textContent = "Enter at least two numbers, separated by commas, spaces or new lines."; return; }
      const s = (v) => Number(v.toPrecision(4)).toLocaleString("en-GB", { maximumSignificantDigits: 4 });
      out(root).innerHTML = `<span class="big">s = ${s(r.sd)}</span><table><tbody><tr><th>Values (n)</th><td>${r.n}</td></tr><tr><th>Mean</th><td>${s(r.mean)}</td></tr><tr><th>Median</th><td>${s(r.median)}</td></tr><tr><th>Sample standard deviation (n − 1)</th><td>${s(r.sd)}</td></tr><tr><th>Population standard deviation (n)</th><td>${s(r.sdPop)}</td></tr><tr><th>Variance (sample)</th><td>${s(r.variance)}</td></tr><tr><th>Standard error of the mean</th><td>${s(r.se)}</td></tr><tr><th>Range</th><td>${s(r.min)} to ${s(r.max)}</td></tr></tbody></table>Use the sample standard deviation for data from an experiment or survey; the population one only when you have every member of the group.`;
      setNext(root, `read what it means in <a href="/terms/standard-deviation/">standard deviation explained</a> and <a href="/terms/standard-error/">standard error</a>. Or <a href="/app.html#/new" data-save-result="Standard deviation">turn this working into flashcards</a>.`);
    });
  },
  mag(root) {
    formTool(root, "mag", (f) => {
      const r = magnification(f);
      if (!r) { out(root).textContent = "Fill in two of the three: image size, actual size, magnification."; return; }
      const s = (v) => v.toLocaleString("en-GB", { minimumSignificantDigits: 3, maximumSignificantDigits: 3 });
      out(root).innerHTML = r.solved === "mag" ? `<span class="big">×${s(r.mag)}</span>Magnification = image size ÷ actual size = ${s(r.imageUm)} µm ÷ ${s(r.actualUm)} µm. Both sizes converted to µm first.`
        : r.solved === "actual" ? `<span class="big">${s(r.actual)} ${esc(f.actualUnit)}</span>Actual size = image size ÷ magnification = ${s(r.actualUm)} µm${f.actualUnit !== "µm" ? ` (${s(r.actual)} ${esc(f.actualUnit)})` : ""}.`
        : `<span class="big">${s(r.image)} ${esc(f.imageUnit)}</span>Image size = actual size × magnification = ${s(r.imageUm)} µm${f.imageUnit !== "µm" ? ` (${s(r.image)} ${esc(f.imageUnit)})` : ""}.`;
      setNext(root, `convert other units with the <a href="/tools/unit-converter/">unit converter</a>, or ${NOTES}. Or <a href="/app.html#/new" data-save-result="Magnification calculation">turn this working into flashcards</a>.`);
    });
  },
  units(root) {
    const kind = root.querySelector("[name=kind]"), from = root.querySelector("[name=from]"), to = root.querySelector("[name=to]");
    const fill = () => { const u = Object.keys(UNITS[kind.value]); const opt = u.map((x) => `<option>${x}</option>`).join(""); const f = from.value, t = to.value; from.innerHTML = opt; to.innerHTML = opt; from.value = u.includes(f) ? f : u[0]; to.value = u.includes(t) ? t : u[1]; };
    kind.addEventListener("change", fill); fill();
    formTool(root, "units", (f) => {
      const c = convert(Number(f.value), f.kind, f.from, f.to);
      if (!c) { out(root).textContent = "Choose two units."; return; }
      out(root).innerHTML = `<span class="big">${Number(c.value.toPrecision(6)).toLocaleString("en-GB", { maximumSignificantDigits: 6 })} ${esc(f.to)}</span>Multiply by ${c.factor >= 1e-3 && c.factor < 1e6 ? Number(c.factor.toPrecision(6)).toLocaleString("en-GB", { maximumSignificantDigits: 6 }) : c.factor.toExponential(3)} to go from ${esc(f.from)} to ${esc(f.to)}. Sanity check: converting to a <b>smaller</b> unit gives a <b>bigger</b> number.`;
    });
  },
  split(root) {
    formTool(root, "split", (f) => {
      const s = splitWords(Number(f.words) || 10000, f.type, f.due ? new Date(`${f.due}T00:00`) : null, Number(f.days) || 5);
      out(root).innerHTML = `<table><tbody>${s.parts.map((p) => `<tr><th>${esc(p.name)}</th><td>${p.words.toLocaleString("en-GB")} words</td></tr>`).join("")}</tbody></table>${s.perDay ? `Write about <b>${s.perDay.toLocaleString("en-GB")} words a writing day</b> to finish a week early for editing.` : ""} Check your handbook: some departments set their own split.`;
      setNext(root, `<a href="/tools/lit-review-helper/">structure the literature review</a> and <a href="/tools/citation-helper/">format references</a>.`);
    });
  },
  growth(root) {
    formTool(root, "growth", (f) => {
      const g = growth({ start: Number(f.start), monthly: Number(f.monthly), years: Number(f.years), rate: Number(f.rate), fee: Number(f.fee) });
      const gbp = (v) => v.toLocaleString("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
      out(root).innerHTML = `<span class="big">${gbp(g.net)}</span>after ${f.years} years, from ${gbp(g.paid)} paid in. Without the ${f.fee}% yearly fee it would be ${gbp(g.gross)}: <b>fees cost ${gbp(g.drag)}</b>. Returns aren't guaranteed; this assumes a steady ${f.rate}% a year, which real markets never give.`;
      setNext(root, `learn what drives those numbers in <a href="/investorgradify/">InvestorGradify's free lessons on funds, ETFs and valuation</a>.`);
    });
  },
  winter(root) {
    const q = (n) => root.querySelector(`[name=${n}]`);
    if (!q("start").value) q("start").value = new Date().toISOString().slice(0, 10);
    if (!q("exam").value) q("exam").value = addDays(new Date(), 35).toISOString().slice(0, 10);
    formTool(root, "winter", (f) => {
      const p = winterPlan(new Date(`${f.start}T00:00`), new Date(`${f.exam}T00:00`), Number(f.rest) || 4);
      if (!p.length) { out(root).textContent = "Choose an exam date after the start date."; return; }
      const label = { rest: "Rest and reset (no revision)", light: "Light: 20 minutes of flashcards", focus: "Focus: two 50-minute blocks + past questions" };
      out(root).innerHTML = `<p>${p.filter((d) => d.kind === "rest").length} rest days, ${p.filter((d) => d.kind === "light").length} light days, ${p.filter((d) => d.kind === "focus").length} focus days.</p><ol class="days">${p.map((d) => `<li>${longDay(d.day)}: <b>${label[d.kind]}</b></li>`).join("")}</ol>`;
      setNext(root, `<a href="/tools/exam-timetable-planner/">split the focus days between several exams</a>.`);
    });
  },
  timer(root) {
    const show = root.querySelector(".timer-face"), phaseEl = root.querySelector(".timer-phase"), q = (n) => root.querySelector(`[name=${n}]`);
    let end = 0, phase = "focus", tick = null, paused = 0, blocks = 0;
    const mins = () => (phase === "focus" ? Number(q("focus").value) : Number(q("rest").value)) || 25;
    const render = () => { const left = paused || Math.max(0, end - Date.now()); show.textContent = clock(left); document.title = `${clock(left)} · ${phase === "focus" ? "Focus" : "Break"} · Study timer`; phaseEl.textContent = phase === "focus" ? `Focus block ${blocks + 1}` : "Break"; root.querySelector(".break-ideas").hidden = phase !== "break"; };
    const next = () => {
      chime();
      if (phase === "focus") { blocks++; studied(); root.querySelector(".reflect").hidden = false; phase = "break"; } else phase = "focus";
      end = Date.now() + mins() * 60e3; render();
    };
    const loop = () => { if (!paused && Date.now() >= end) next(); render(); };
    root.querySelector("[data-start]").addEventListener("click", (e) => {
      if (!tick) { end = Date.now() + mins() * 60e3; tick = setInterval(loop, 250); e.target.textContent = "Pause"; }
      else if (paused) { end = Date.now() + paused; paused = 0; e.target.textContent = "Pause"; }
      else { paused = Math.max(0, end - Date.now()); e.target.textContent = "Resume"; }
      render();
    });
    root.querySelector("[data-reset-timer]").addEventListener("click", () => { clearInterval(tick); tick = null; paused = 0; phase = "focus"; end = Date.now() + mins() * 60e3; paused = mins() * 60e3; root.querySelector("[data-start]").textContent = "Start"; render(); });
    root.querySelector("[name=sound]").addEventListener("change", (e) => noise(e.target.value));
    root.querySelector("[name=preset]").addEventListener("change", (e) => { const [f, r] = e.target.value.split("/"); if (f) { q("focus").value = f; q("rest").value = r; } });
    root.querySelector(".break-ideas").innerHTML = `<b>Break ideas (stay off your phone):</b> ${BREAK_IDEAS.map((b) => `<span class="chip">${b}</span>`).join(" ")} <a href="/topics/">or review a topic's flashcards</a>.`;
    const log = load("timer-log") || [];
    const renderLog = () => { root.querySelector(".reflect-log").innerHTML = log.slice(-5).reverse().map((l) => `<li><b>${esc(l.day)}:</b> clicked: ${esc(l.clicked)} · revisit: ${esc(l.revisit)}</li>`).join(""); };
    root.querySelector("[data-save-reflect]").addEventListener("click", () => {
      log.push({ day: new Date().toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" }), clicked: q("clicked").value, revisit: q("revisit").value });
      save("timer-log", log.slice(-50)); q("clicked").value = ""; q("revisit").value = ""; root.querySelector(".reflect").hidden = true; renderLog();
    });
    root.querySelector("[data-copy-log]").addEventListener("click", (e) => navigator.clipboard?.writeText(log.map((l) => `${l.day}: clicked: ${l.clicked}; revisit: ${l.revisit}`).join("\n") + "\n(Study timer: getgradify.com/tools/study-timer/)").then(() => { e.target.textContent = "Copied"; }));
    const goal = new URLSearchParams(location.search).get("goal"); if (goal) root.querySelector(".goal-banner").innerHTML = `Your study partner's goal: <b>${esc(goal.slice(0, 120))}</b>. Start a block and match it.`;
    root.querySelector("[data-goal-link]").addEventListener("click", (e) => { const g = q("goal").value.trim(); if (!g) return; navigator.clipboard?.writeText(`${location.origin}${location.pathname}?goal=${encodeURIComponent(g)}`).then(() => { e.target.textContent = "Goal link copied"; }); });
    paused = mins() * 60e3; render(); renderLog();
    out(root).textContent = "Press Start. The tab title shows the time left, so you can switch tabs.";
  },
  room(root) {
    const p = new URLSearchParams(location.search), name = (p.get("room") || "gradify").slice(0, 40).replace(/[^\w-]/g, "");
    const q = (n) => root.querySelector(`[name=${n}]`);
    q("room").value = name;
    const goal = load(`room-goal-${name}`); if (goal) q("goal").value = goal;
    q("goal").addEventListener("input", () => save(`room-goal-${name}`, q("goal").value));
    let last = null;
    const loop = () => {
      const r = roomPhase(Date.now());
      if (last && last !== r.phase) { chime(); if (r.phase === "break") studied(); }
      last = r.phase;
      root.querySelector(".timer-face").textContent = clock(r.left);
      root.querySelector(".timer-phase").textContent = r.phase === "focus" ? "Focus block (50 min)" : "Break (10 min)";
      document.title = `${clock(r.left)} · ${r.phase === "focus" ? "Focus" : "Break"} · Focus room ${name}`;
      out(root).innerHTML = `${r.phase === "focus" ? "Heads down" : "Break: stand up, stretch, drink water"}. ${q("goal").value ? `Today's goal: <b>${esc(q("goal").value)}</b>.` : ""}`;
    };
    setInterval(loop, 500); loop();
    root.querySelector("[data-room-link]").addEventListener("click", (e) => { const r = q("room").value.replace(/[^\w-]/g, "") || "gradify"; navigator.clipboard?.writeText(`${location.origin}${location.pathname}?room=${r}`).then(() => { e.target.textContent = "Room link copied"; }); });
  },
  calm(root) {
    const ring = root.querySelector(".breath"), say = root.querySelector(".breath-say");
    let t = null;
    root.querySelector("[data-breathe]").addEventListener("click", (e) => {
      if (t) { clearInterval(t); t = null; ring.className = "breath"; say.textContent = "Ready"; e.target.textContent = "Start 60 seconds"; return; }
      const steps = [["in", "Breathe in", 4], ["hold", "Hold", 4], ["out", "Breathe out", 6]], start = Date.now(); e.target.textContent = "Stop";
      const run = () => {
        const s = (Date.now() - start) / 1000; if (s >= 60) { clearInterval(t); t = null; say.textContent = "Done. Now pick one small task below."; ring.className = "breath"; e.target.textContent = "Start 60 seconds"; return; }
        let k = s % 14, i = 0; while (k >= steps[i][2]) { k -= steps[i][2]; i++; }
        ring.className = `breath ${steps[i][0]}`; say.textContent = `${steps[i][1]} · ${Math.ceil(steps[i][2] - k)}`;
      };
      t = setInterval(run, 200); run();
    });
    out(root).textContent = "One slow minute lowers your heart rate. Then do just one 10-minute task.";
  },
  mistakes(root) {
    const list = load("mistakes") || [], q = (n) => root.querySelector(`[name=${n}]`);
    const render = () => {
      const b = mistakeBreakdown(list);
      out(root).innerHTML = list.length ? `<p><b>${list.length} mistakes logged.</b> ${b.map((x) => `${x.share}% ${REASONS[x.reason].toLowerCase()}`).join(" · ")}</p><ul>${list.slice(-12).reverse().map((m) => `<li><b>${esc(m.topic)}</b> (${REASONS[m.reason]}): ${esc(m.rule)}</li>`).join("")}</ul>` : "Log the first question you got wrong.";
      const top = b[0]?.reason;
      setNext(root, !top ? "" : top === "misread" ? `<a href="/guides/command-words/">learn the command words</a> and <a href="/tools/question-deconstructor/">break questions down</a>.` : top === "concept" ? `<a href="/topics/">revisit the topic</a> and ${NOTES}.` : top === "rushed" ? `<a href="/guides/exam-technique/">use the exam technique timing rule</a>.` : `${NOTES}: spaced reviews fix forgetting.`);
    };
    root.querySelector("[data-log]").addEventListener("click", () => {
      if (!q("topic").value.trim()) return;
      list.push({ topic: q("topic").value.trim().slice(0, 80), reason: q("reason").value, rule: q("rule").value.trim().slice(0, 240), at: Date.now() });
      save("mistakes", list); q("topic").value = ""; q("rule").value = ""; studied(); render();
    });
    root.querySelector("[data-export]").addEventListener("click", () => download("mistake-log.csv", ["topic,reason,right rule", ...list.map((m) => [m.topic, REASONS[m.reason], m.rule].map((x) => `"${String(x).replace(/"/g, '""')}"`).join(","))].join("\n") + "\n\"Made with the free mistake log at getgradify.com\",,", "text/csv"));
    render();
  },
};

/** an iCalendar file of all-day events (deadline milestones and the like) */
export function icsEvents(events, stamp = new Date()) {
  const ymd = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const clean = (s) => String(s).replace(/[\r\n,;\\]/g, " ").slice(0, 90);
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gradify//Planner//EN", ...events.map((e, i) => ["BEGIN:VEVENT", `UID:gradify-${ymd(e.date)}-${i}@getgradify.com`, `DTSTAMP:${stamp.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "")}`, `DTSTART;VALUE=DATE:${ymd(e.date)}`, `SUMMARY:${clean(e.title)}`, `DESCRIPTION:${clean(e.note || "Planned with GetGradify (getgradify.com)")}`, "END:VEVENT"].join("\r\n")), "END:VCALENDAR", ""].join("\r\n");
}
export { ics };

export function mount(root) { TOOLS[root.dataset.tool]?.(root); }
