// A small drawing of what each tool does, for the sheet that pokes out of its card (Studio and Your Gradify).
const INK = "#1f2338", V = "#4f46e5", T = "#0f766e", A = "#b45309", R = "#be123c", B = "#1d4ed8", G = "#94a3b8";
const p = (d, c = INK, w = 2, extra = "") => `<path d="${d}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
const box = (x, y, w, h, c, o = .14, rx = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="1.5"/>`;
const dot = (x, y, r, c, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="1.5"/>`;
const lines = (x, ys, w, c = G) => ys.map((y, i) => p(`M${x} ${y}h${w - (i % 2) * 10}`, c, 2)).join("");
const bars = [[14, 16, T], [28, 26, B], [42, 20, A], [56, 34, R]].map(([x, h, c]) => box(x, 46 - h, 9, h, c, .35, 2)).join("");

const ART = {
  notes: box(22, 6, 36, 40, INK, .04) + lines(29, [16, 23, 30, 37], 22),
  upload: box(16, 24, 48, 22, B, .12) + p("M40 34V8M30 17l10-10 10 10", B, 3),
  handwriting: box(10, 8, 34, 36, G, .12) + p("M16 22c4-8 7 6 11-1s6 5 11-2M16 33c6-5 9 4 16-1", INK) + p("M50 40l18-30 6 4-18 30-8 4Z", A, 2, 'fill="#b45309" fill-opacity=".25"'),
  video: box(14, 8, 52, 36, R, .12, 6) + `<path d="M34 17l18 9-18 9Z" fill="${R}"/>`,
  summary: box(8, 8, 28, 38, G, .1) + lines(14, [17, 23, 29, 35], 17) + p("M40 27h10M46 23l4 4-4 4", V, 2.4) + [17, 27, 37].map((y) => dot(56, y, 2, V) + p(`M61 ${y}h11`, INK)).join(""),
  predict: p("M10 46h62", INK) + bars + p("M14 24 30 14l13 6 20-14", V, 2.4),
  exam: box(20, 5, 40, 43, INK, .04) + [15, 27, 39].map((y) => p(`M26 ${y}l3 3 5-6`, T, 2.4) + p(`M39 ${y}h15`, G)).join(""),
  podcast: [[12, 8], [19, 18], [26, 30], [33, 14], [40, 36], [47, 22], [54, 32], [61, 12], [68, 6]].map(([x, h], i) => p(`M${x} ${26 - h / 2}v${h}`, [V, B, T][i % 3], 4)).join(""),
  assistant: box(8, 6, 42, 24, V, .14, 8) + box(32, 26, 40, 20, T, .14, 8) + lines(15, [15, 22], 28, V) + lines(39, [34, 40], 26, T),
  gaps: box(10, 8, 28, 16, T, .25) + box(42, 8, 28, 16, B, .25) + box(10, 28, 28, 16, A, .25) + p("M42 28h28v16H42Z", R, 2, 'stroke-dasharray="4 3"') + p("M56 32v8M52 36h8", R, 2.2),
  voice: box(32, 6, 16, 28, B, .2, 8) + p("M24 24c0 22 32 22 32 0M40 40v8M32 48h16", INK) + p("M14 16q-6 10 0 20M66 16q6 10 0 20", V),
  live: box(12, 28, 17, 18, B, .25) + box(31.5, 14, 17, 32, A, .3) + box(51, 34, 17, 12, T, .25) + dot(40, 6, 4, A),
  cards: box(14, 14, 36, 28, V, .14) + box(22, 8, 36, 28, T, .9) + box(30, 16, 36, 28, "#ffffff", 1) + lines(36, [26, 33], 24, INK),
  calendar: box(14, 9, 52, 38, B, .08) + p("M14 19h52M26 5v8M54 5v8", B, 2.4) + [22, 34, 46, 58].map((x, i) => box(x - 3, 25, 8, 7, [T, A, R, V][i], .4, 1.5) + box(x - 3, 36, 8, 7, G, .2, 1.5)).join(""),
  papers: box(20, 10, 34, 38, G, .15) + box(28, 4, 34, 40, "#ffffff", 1) + p("M34 13h16", INK, 2.6) + lines(34, [21, 27, 33], 22),
  library: [[14, 30, V], [24, 36, T], [34, 26, A], [44, 34, R]].map(([x, h, c]) => box(x, 46 - h, 9, h, c, .35, 1.5)).join("") + p("M57 45 67 14", B, 7) + p("M10 47h62", INK),
  folders: p("M10 14h18l5 5h35v27H10Z", B, 2, 'fill="#1d4ed8" fill-opacity=".18"') + p("M10 25h58", B),
  people: dot(40, 16, 8, V, .25) + dot(18, 22, 6, T, .25) + dot(62, 22, 6, A, .25) + p("M26 45c0-20 28-20 28 0M8 45c0-13 15-16 20-9M72 45c0-13-15-16-20-9", INK),
  progress: p("M10 46h62M10 46V6", INK) + p("M14 40 28 30l12 5 14-18 14-8", T, 3) + [[28, 30], [54, 17], [68, 9]].map(([x, y]) => dot(x, y, 2.6, T)).join(""),
  bulb: p("M40 6a15 15 0 0 1 8 28v5H32v-5A15 15 0 0 1 40 6ZM33 44h14", A, 2.2, 'fill="#b45309" fill-opacity=".18"') + p("M14 20h8M58 20h8M20 6l5 5M60 6l-5 5", INK),
  clock: dot(40, 26, 20, B, .1) + p("M40 13v13l10 7", INK, 3),
  share: dot(20, 26, 8, V, .3) + dot(60, 11, 7, T, .3) + dot(60, 41, 7, A, .3) + p("M27 22l26-9M27 30l26 9", INK),
  cap: p("M8 20 40 8l32 12-32 12Z", INK, 2, 'fill="#1f2338" fill-opacity=".85"') + p("M22 27v12c10 8 26 8 36 0V27", V, 2.4) + p("M70 21v18", A, 2.4) + dot(70, 41, 2.6, A),
  globe: dot(40, 26, 21, T, .12) + p("M19 26h42M40 5c-14 12-14 30 0 42M40 5c14 12 14 30 0 42", T),
  brain: [[40, 10], [20, 24], [60, 24], [30, 42], [52, 42]].map(([x, y], i) => dot(x, y, 5, [V, T, A, R, B][i], .35)).join("") + p("M40 10 20 24l10 18h22l8-18-20-14M20 24h40M40 10l-10 32M40 10l12 32", G, 1.4),
  moon: p("M46 6a21 21 0 1 0 14 33 17 17 0 0 1-14-33Z", B, 2, 'fill="#1d4ed8" fill-opacity=".22"') + dot(62, 14, 2, A) + dot(68, 28, 1.5, A),
  route: p("M14 44c30 0 4-22 30-22s2-14 22-14", V, 3, 'stroke-dasharray="6 5"') + dot(14, 44, 5, T, .5) + dot(66, 8, 5, R, .5),
  checklist: box(16, 5, 48, 43, INK, .04) + [15, 27, 39].map((y, i) => box(23, y - 4, 8, 8, T, i < 2 ? .8 : .1, 2) + p(`M37 ${y}h19`, G)).join(""),
};
export const toolArt = (kind) => `<svg class="ta" viewBox="0 0 80 52" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ART[kind] || ART.notes}</svg>`;
export const TOOL_KINDS = Object.keys(ART);
/** The colours tool cards take in turn. */
export const TOOL_HUES = ["#2c3454", "#2e4841", "#5c4033", "#5d2e3a", "#2d4358", "#47364f", "#4a4a36", "#383c45"];
