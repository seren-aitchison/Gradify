// Gradify's own figures for each subject, drawn like the lesson diagrams (kit/core/glass-diagrams.js): hairline
// strokes, pale fills of a colour with a crisp edge of it, and small labels. A folder holds a ruled page and the
// figure; a book cover carries the figure on a plate. All drawn on 80 x 60.
const INK = "#2b2e42", V = "#6366f1", P = "#db2777", O = "#ea580c", T = "#0d9488", A = "#b45309", R = "#e11d48", B = "#2563eb";
const fill = (col, o = .16) => `fill="${col}" fill-opacity="${o}" stroke="${col}"`;
const path = (d, col = INK, extra = "") => `<path d="${d}" stroke="${col}" ${extra}/>`;
const area = (d, col, o) => `<path d="${d}" ${fill(col, o)}/>`;
const dot = (x, y, col = INK, r = 1.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="none"/>`;
const ring = (x, y, r, col, o) => `<circle cx="${x}" cy="${y}" r="${r}" ${fill(col, o)}/>`;
const oval = (x, y, rx, ry, col, o, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${fill(col, o)} transform="rotate(${turn} ${x} ${y})"/>`;
const box = (x, y, w, h, col, o, rx = 2.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${fill(col, o)}/>`;
const say = (x, y, s, size = 5.5, anchor = "middle", col = INK) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="600" text-anchor="${anchor}" fill="${col}" stroke="none" font-family="Inter,system-ui,sans-serif">${s}</text>`;
const axes = (x = "", y = "") => path("M10 6V50H74", INK) + path("M8 9l2-3 2 3M71 48l3 2-3 2") + say(73, 58, x, 5, "end") + say(13, 9, y, 5, "start");
const faint = (d) => path(d, INK, 'stroke-opacity=".22" stroke-dasharray="2 2"');

const FIGURE = {
  art: oval(30, 22, 15, 15, A, .18) + oval(50, 22, 15, 15, P, .18) + oval(40, 38, 15, 15, B, .18) + say(22, 19, "Y") + say(58, 19, "M") + say(40, 47, "C") + dot(40, 27),
  biology: oval(40, 30, 33, 24, T, .1) + oval(40, 30, 31, 22, T, 0) + ring(32, 28, 10, V, .2) + dot(33, 29, V, 3) + oval(56, 20, 7, 3.5, O, .2, 28) + path("M51 19l2 2 2-3 2 4 2-2 2 2", O) + oval(52, 41, 7, 3.5, O, .2, -20) + dot(18, 34, P, 1.8) + dot(24, 43, P) + dot(42, 47, P) + path("M22 21 13 9", INK) + say(12, 7, "nucleus", 5),
  chemistry: ring(34, 30, 9, "#64748b", .12) + ring(34, 30, 18, "#64748b", 0) + ring(34, 30, 26, "#64748b", 0) + say(34, 32.5, "Na", 7) + dot(34, 21, B) + dot(34, 39, B) + [[34, 12], [52, 30], [34, 48], [16, 30], [46.7, 17.3], [46.7, 42.7], [21.3, 42.7], [21.3, 17.3]].map(([x, y]) => dot(x, y, B)).join("") + dot(60, 30, P, 2) + say(70, 32, "2,8,1", 5),
  physics: axes("t", "v") + area("M10 50 30 22H52L66 50Z", V, .14) + path("M10 50 30 22H52L66 50", V, 'stroke-width="1.6"') + faint("M30 22V50M52 22V50M10 22H30") + dot(30, 22, V) + dot(52, 22, V),
  ecology: area("M8 54h64l-6-12H14Z", T, .2) + area("M18 42h44l-6-12H24Z", A, .2) + area("M28 30h24l-6-12H34Z", O, .2) + area("M37 18h6l-3-10Z", R, .25) + say(40, 50.5, "producers", 5) + say(40, 38.5, "primary", 5),
  maths: axes("x", "y") + path("M16 10C26 52 52 52 66 10", V, 'stroke-width="1.6"') + faint("M41 41V50M10 41H41") + dot(41, 41.3, P, 2) + path("M22 50 66 24", O) + say(58, 46, "y = x² − 4x", 5),
  law: box(27, 4, 26, 11, V, .14) + say(40, 11.5, "Supreme Court", 3.8) + box(18, 24, 44, 11, P, .14) + say(40, 31.5, "Court of Appeal", 4.6) + box(8, 44, 28, 11, O, .14) + say(22, 51.5, "High Court", 4.4) + box(44, 44, 28, 11, T, .14) + say(58, 51.5, "Crown", 4.4) + path("M40 24v-9M22 44v-9M58 44v-9M37 19l3-4 3 4"),
  business: axes("output", "£") + path("M10 36H70", "#64748b") + path("M10 36 70 10", R, 'stroke-width="1.5"') + path("M10 50 70 4", T, 'stroke-width="1.5"') + faint("M40 23V50") + dot(40, 27, INK, 2) + say(66, 33, "fixed", 4.6) + say(42, 19, "break-even", 4.6, "end"),
  finance: box(6, 8, 68, 44, "#64748b", .05) + path("M6 18H74M40 18V52", INK) + say(23, 15, "Debit", 5.5) + say(57, 15, "Credit", 5.5) + [26, 34, 42].map((y) => path(`M11 ${y}h16M32 ${y}h4M45 ${y}h16M66 ${y}h4`, "#64748b")).join("") + box(28, 46, 10, 4, T, .3, 1) + box(62, 46, 10, 4, T, .3, 1),
  engineering: path("M8 24H72") + area("M10 24l-5 10h10Z", V, .2) + area("M70 24l-5 10h10Z", V, .2) + path("M40 6v16M37 18l3 5 3-5", R, 'stroke-width="1.5"') + say(48, 12, "F", 6.5) + path("M10 52V39M7 43l3-5 3 5M70 52V39M67 43l3-5 3 5", T) + faint("M10 24Q40 40 70 24") + box(8, 20, 64, 4, "#64748b", .25, 1),
  literature: say(8, 14, "“", 16, "start", V) + [13, 22, 31, 40, 49].map((y, i) => path(`M20 ${y}h${[48, 52, 40, 50, 30][i]}`, "#64748b")).join("") + box(31, 18.5, 26, 7, A, .3, 1) + path("M30 43h24", P, 'stroke-width="1.5"') + path("M60 22c10 0 10 18-2 18M61 36l-4 4 5 3", P),
  health: axes() + path("M10 30h14l3-6 4 6h3l3 8 4-28 4 34 3-14h5l5-6 5 6h13", R, 'stroke-width="1.5"') + say(27, 20, "P", 5) + say(41, 8, "R", 5) + say(62, 20, "T", 5),
  history: path("M6 32H74", INK) + [[14, "1066", -1], [32, "1215", 1], [50, "1649", -1], [66, "1918", 1]].map(([x, y, up], i) => path(`M${x} 32v${up * 10}`) + ring(x, 32, 3, [V, P, O, T][i], .5) + box(x - 9, up < 0 ? 12 : 42, 18, 10, [V, P, O, T][i], .14) + say(x, up < 0 ? 19 : 49, y, 5)).join(""),
  music: [14, 22, 30, 38, 46].map((y) => path(`M6 ${y}H74`, "#64748b", 'stroke-width=".7"')).join("") + [[24, 38], [38, 30], [52, 26], [64, 34]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.4" ry="3.3" fill="${INK}" transform="rotate(-20 ${x} ${y})"/>` + path(`M${x + 3.8} ${y - 1}v-20`)).join("") + path("M42 9l14-4", INK, 'stroke-width="2.4"') + path("M13 46c-7-2-5-13 2-12s5 10-3 8c-8-4 6-18 5-28s-7-4-4 8l5 28c1 6-6 6-7 2", INK),
  sport: box(6, 8, 68, 44, T, .1, 1.5) + path("M40 8v44", T) + ring(40, 30, 9, T, 0) + box(6, 19, 11, 22, T, 0, 0) + box(63, 19, 11, 22, T, 0, 0) + dot(24, 18, V, 2.4) + dot(31, 40, V, 2.4) + dot(53, 26, R, 2.4) + path("M24 18q12 4 7 22M31 40q14 0 22-14M49 26l4 0-1 4", INK, 'stroke-dasharray="2.5 2"'),
  psychology: axes("IQ") + area("M10 50C28 50 28 10 41 10s13 40 31 40Z", V, .14) + faint("M41 10V50M30 30V50M52 30V50") + say(41, 57, "100", 4.6) + say(30, 57, "85", 4.6) + say(52, 57, "115", 4.6),
  sociology: path("M40 12 18 32M40 12 62 32M18 32 29 51M62 32 51 51M18 32H62M29 51H51", "#64748b") + [[40, 12, V, 7], [18, 32, P, 6], [62, 32, O, 6], [29, 51, T, 5], [51, 51, A, 5]].map(([x, y, col, r]) => ring(x, y, r, col, .25) + dot(x, y, col, 1.8)).join(""),
  computing: box(28, 3, 24, 10, T, .16, 5) + say(40, 10, "start", 4.8) + area("M40 18l20 11-20 11-20-11Z", A, .16) + say(40, 31, "x > 0?", 4.8) + box(4, 45, 26, 11, V, .14) + say(17, 52.5, "output x", 4.6) + box(50, 45, 26, 11, P, .14) + say(63, 52.5, "x = −x", 4.6) + path("M40 13v5M20 29h-3v16M60 29h3v16M14 41l3 4 3-4M60 41l3 4 3-4"),
  design: box(16, 14, 34, 34, B, .1, 0) + area("M16 14l14-8h34l-14 8Z", B, .18) + area("M50 14l14-8v34l-14 8Z", B, .26) + faint("M30 6v34H64M30 40 16 48") + path("M16 55h34M16 52v6M50 52v6", INK) + say(33, 60, "40 mm", 4.6),
  spanish: box(6, 6, 30, 48, A, .08) + box(44, 6, 30, 48, R, .08) + say(21, 15, "yo", 5.5) + say(59, 15, "hablar", 5.5) + ["yo|hablo", "tú|hablas", "él|habla", "ellos|hablan"].map((pair, i) => { const [a, b] = pair.split("|"); return say(21, 26 + i * 8, a, 5) + say(59, 26 + i * 8, b, 5); }).join("") + path("M10 19h22M48 19h22", "#64748b"),
  french: box(4, 6, 34, 48, B, .08) + box(42, 6, 34, 48, R, .08) + say(21, 15, "être", 6) + say(59, 15, "avoir", 6) + [["je suis", "j’ai"], ["tu es", "tu as"], ["il est", "il a"], ["ils sont", "ils ont"]].map(([a, b], i) => say(21, 26 + i * 8, a, 5) + say(59, 26 + i * 8, b, 5)).join("") + path("M8 19h26M46 19h26", "#64748b"),
  german: [["Nom.", "der", "die", "das"], ["Akk.", "den", "die", "das"], ["Dat.", "dem", "der", "dem"]].map((row, i) => row.map((s, j) => box(4 + j * 18, 16 + i * 13, 18, 13, j ? [V, P, O][j - 1] : "#64748b", .12, 0) + say(13 + j * 18, 24.5 + i * 13, s, j ? 6 : 4.8)).join("")).join("") + say(31, 11, "m.", 5) + say(49, 11, "f.", 5) + say(67, 11, "n.", 5),
  geography: oval(42, 31, 32, 22, T, .1) + oval(44, 30, 23, 15, T, .12, -8) + oval(47, 29, 14, 9, A, .18, -8) + oval(50, 28, 6, 4, O, .3) + say(50, 30, "90", 4.2) + say(62, 22, "70", 4.2) + say(22, 45, "50", 4.2) + path("M6 12c14 8 10 22 22 26s14 14 28 18", B, 'stroke-width="1.6"'),
  economics: axes("Q", "P") + path("M16 12 66 46", R, 'stroke-width="1.6"') + path("M16 46 66 12", T, 'stroke-width="1.6"') + faint("M41 29V50M10 29H41") + dot(41, 29, INK, 2.2) + say(70, 46, "D", 6) + say(70, 14, "S", 6),
};

const svg = (inner, cls) => `<svg class="${cls}" viewBox="0 0 80 60" fill="none" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
/** A subject's figure. */
export const diagram = (course) => svg(FIGURE[course] || FIGURE.literature, "mo-figure");
/** A ruled page with its margin, a heading and a few lines written on. */
export const lined = () => svg([14, 22, 30, 38, 46, 54].map((y) => path(`M0 ${y}H80`, "#93b4dc", 'stroke-width=".8"')).join("") + path("M14 0V60", "#f0849c", 'stroke-width=".9"') +
  path("M19 11h30", INK, 'stroke-width="2.2"') + path("M19 19.5h44M19 27.5h52M19 35.5h36M19 43.5h48", "#9398ab", 'stroke-width="1.3" stroke-dasharray="7 2.5 11 2.5 5 2.5"'), "mo-page");
