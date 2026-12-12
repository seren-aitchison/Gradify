// Biology renderers, part 6: picture versions of the GCSE 4.3 (infection and response) and 4.5 (homeostasis and
// response) summary diagrams, which began as box-and-arrow flow charts, and the pictures of the 4.8 key ideas
// lessons. They add to the anatomy renderer of bio-renderers-4.js, which looks a template up by name when it draws,
// so the conventions are the same: every labelled part has a function, and the facts are computed from the geometry
// the picture is drawn from.
//
// Each diagram is a set of picture panels in one of three layouts, all 400 units wide so the panel names stay in place
// on a phone:
//   steps  numbered panels in reading order, two to a row
//   hub    a wide panel at the top (the idea), linked to the panels below it (its kinds, parts or options)
//   cycle  panels round a loop, each arrow leading to the next and the last back to the first
// A panel is [name, function, picture, note]: the name is the label (and must be named in the lesson), the function
// is the part's tooltip, the picture is a key into ICON below, and the note is a short line under the name.
import { f1, arrow, COLOURS as C } from "./renderers.js";
import { esc } from "../core/text.js";
import { ANATOMY as T } from "./bio-renderers-4.js";

const RED = "var(--vx-bad, #dc2626)", BLUE = C.a1, PINK = "var(--vx-a2, #db2777)", WHITE = "var(--vx-card, #fff)", YELLOW = "#eab308", GREEN = "#16a34a", LEAF = "#65a30d", BROWN = "#92400e", SKIN = "#f2c9a0", GREY = "#9ca3af", PURPLE = "#7c3aed", ORANGE = "#ea580c";
const part = (name, fn, inner) => `<g data-part="${esc(name)}"><title>${esc(name)}: ${esc(fn)}</title>${inner}</g>`;
const P = (d, { fill = "none", stroke = C.ink, w = 1.6, op = 1, so = 1, dash = "", cap = "round" } = {}) =>
  `<path d="${d}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-opacity="${so}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="${cap}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const E = (cx, cy, rx, ry, o = {}) => P(`M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`, o);
const R = (x, y, w, h, o = {}, r = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${o.fill || "none"}" fill-opacity="${o.op ?? 1}" stroke="${o.stroke || C.ink}" stroke-width="${o.w ?? 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>`;
const AR = (x1, y1, x2, y2, stroke = C.ink, w = 2) => arrow(x1, y1, x2, y2, { stroke, w, head: 8 });
const L = (x1, y1, x2, y2, stroke = C.ink, w = 1.4, dash = "") => P(`M${f1(x1)} ${f1(y1)} L${f1(x2)} ${f1(y2)}`, { stroke, w, dash });
const G = (x, y, inner, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)})${k !== 1 ? ` scale(${k})` : ""}">${inner}</g>`;
const dots = (pts, r, fill, op = 0.9) => pts.map(([x, y]) => E(x, y, r, r, { fill, op, stroke: "none", w: 0 })).join("");
const ring = (n, r, a0 = -90) => Array.from({ length: n }, (_, i) => { const a = ((a0 + (360 * i) / n) * Math.PI) / 180; return [r * Math.cos(a), r * Math.sin(a)]; });
const cross = (x, y, s = 10, col = RED) => L(x - s, y - s, x + s, y + s, col, 3) + L(x + s, y - s, x - s, y + s, col, 3);
const tick = (x, y, s = 10, col = GREEN) => P(`M${x - s} ${y} L${x - s / 3} ${y + s * 0.7} L${x + s} ${y - s * 0.8}`, { stroke: col, w: 3.2 });

// ------------------------------------------------------------------ small pictures, each drawn round (0, 0) within about ±58 × ±36
// people and body parts
const person = (x = 0, y = 0, col = BLUE, k = 1) => G(x, y, E(0, -22, 8, 8, { fill: SKIN, stroke: C.ink, w: 1.3 }) + P("M-11 14 L-11 -6 Q-11 -12 0 -12 Q11 -12 11 -6 L11 14 Z", { fill: col, op: 0.55, stroke: C.ink, w: 1.3 }) + L(-5, 14, -5, 30, C.ink, 3) + L(5, 14, 5, 30, C.ink, 3), k);
const crowd = (cols) => cols.map((c, i) => person(-45 + (i % 6) * 18, -15 + Math.floor(i / 6) * 32, c, 0.5)).join("");
const bodyIcon = (organs = "") => P("M0 -36 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M-14 -26 Q0 -30 14 -26 L18 10 L12 12 L10 36 L-10 36 L-12 12 L-18 10 Z", { fill: SKIN, op: 0.5, stroke: C.ink, w: 1.3 }) + organs;
const heart = (x = 0, y = 0, k = 1) => G(x, y, P("M0 12 C-22 -2 -14 -20 0 -9 C14 -20 22 -2 0 12 Z", { fill: RED, op: 0.75, stroke: C.ink, w: 1.4 }), k);
const kidney = (x = 0, y = 0, k = 1) => G(x, y, P("M-6 -16 C-20 -16 -20 16 -6 16 C2 16 0 6 -3 0 C0 -6 2 -16 -6 -16 Z", { fill: BROWN, op: 0.5, stroke: BROWN, w: 1.4 }), k);
const kidneys = (x = 0, y = 0, k = 1) => G(x, y, kidney(-12, 0) + `<g transform="scale(-1 1)">${kidney(-12, 0)}</g>`, k);
const liver = (x = 0, y = 0, k = 1) => G(x, y, P("M-30 -8 Q-24 -20 0 -18 Q26 -18 30 -10 Q24 6 4 12 Q-20 16 -30 -8 Z", { fill: BROWN, op: 0.55, stroke: BROWN, w: 1.5 }), k);
const pancreas = (x = 0, y = 0, k = 1) => G(x, y, P("M-30 4 Q-28 -8 -12 -6 Q4 -4 18 -10 Q30 -12 30 -4 Q26 4 10 6 Q-6 10 -20 12 Q-30 12 -30 4 Z", { fill: YELLOW, op: 0.55, stroke: "#a16207", w: 1.5 }), k);
const brain = (x = 0, y = 0, k = 1) => G(x, y, P("M-24 6 Q-30 -10 -16 -18 Q-8 -28 6 -22 Q20 -26 26 -12 Q32 2 20 10 Q12 16 0 12 Q-14 16 -24 6 Z", { fill: PINK, op: 0.3, stroke: PINK, w: 1.6 }) + P("M-14 -8 Q-6 -14 0 -6 Q6 2 14 -6 M-16 4 Q-6 0 2 6 M6 -16 Q8 -10 16 -12", { stroke: PINK, w: 1.2 }) + P("M2 12 Q4 20 2 30", { stroke: PINK, w: 4 }), k);
const eyeBall = (x = 0, y = 0, pupil = 6, k = 1) => G(x, y, P("M-28 0 Q0 -22 28 0 Q0 22 -28 0 Z", { fill: WHITE, stroke: C.ink, w: 1.6 }) + E(0, 0, 13, 13, { fill: BLUE, op: 0.55, stroke: C.ink, w: 1.2 }) + E(0, 0, pupil, pupil, { fill: C.ink, stroke: "none", w: 0 }) + E(-4, -4, 2.2, 2.2, { fill: WHITE, stroke: "none", w: 0 }), k);
const lungs = (x = 0, y = 0, k = 1) => G(x, y, P("M-4 -24 L-4 -8 M4 -24 L4 -8", { stroke: C.ink, w: 3 }) + P("M-6 -8 Q-26 -14 -28 10 Q-28 26 -8 24 Q-6 8 -6 -8 Z M6 -8 Q26 -14 28 10 Q28 26 8 24 Q6 8 6 -8 Z", { fill: PINK, op: 0.35, stroke: PINK, w: 1.5 }), k);
const stomach = (x = 0, y = 0, k = 1) => G(x, y, P("M-8 -26 L-8 -14 Q-26 -10 -24 8 Q-20 26 2 22 Q22 18 24 0 Q24 -10 14 -12 Q4 -12 2 -2 Q0 4 -6 -4 L-6 -26", { fill: PINK, op: 0.3, stroke: PINK, w: 1.6 }), k);
const skin = (x = 0, y = 0, k = 1) => G(x, y, R(-44, -10, 88, 10, { fill: SKIN, stroke: C.ink, w: 1.3 }) + R(-44, 0, 88, 22, { fill: SKIN, op: 0.45, stroke: C.ink, w: 1 }) + P("M-40 22 L-40 30 M40 22 L40 30", { stroke: C.soft, w: 1 }), k);
const muscleArm = (x = 0, y = 0, k = 1) => G(x, y, P("M-34 16 L-6 16 L10 -14 L18 -10 L6 22 L-34 24 Z", { fill: SKIN, op: 0.6, stroke: C.ink, w: 1.4 }) + P("M-24 16 Q-10 2 2 12", { fill: RED, op: 0.5, stroke: RED, w: 1.4 }), k);
const hand = (x = 0, y = 0, k = 1) => G(x, y, P("M-14 18 L-14 -2 Q-14 -8 -10 -8 L-10 -18 Q-10 -22 -7 -22 Q-4 -22 -4 -18 L-4 -22 Q-4 -26 -1 -26 Q2 -26 2 -22 L2 -20 Q2 -24 5 -24 Q8 -24 8 -20 L8 -14 Q8 -18 11 -18 Q14 -18 14 -14 L14 6 Q14 18 4 20 Z", { fill: SKIN, stroke: C.ink, w: 1.3 }), k);
// the uterus from the front: oviducts to an ovary each side, and the lining round the cavity drawn `lining` thick
const uterus = (x = 0, y = 0, lining = 4, k = 1) => G(x, y, P("M-16 -16 Q-30 -26 -40 -16 M16 -16 Q30 -26 40 -16", { stroke: PINK, w: 2.6 }) + E(-44, -14, 6, 4, { fill: PINK, op: 0.35, stroke: PINK, w: 1.2 }) + E(44, -14, 6, 4, { fill: PINK, op: 0.35, stroke: PINK, w: 1.2 }) +
  P("M-18 -18 Q0 -22 18 -18 Q20 8 6 22 L6 30 L-6 30 L-6 22 Q-20 8 -18 -18 Z", { fill: PINK, op: 0.22, stroke: PINK, w: 1.8 }) + P("M-11 -12 L11 -12 L0 14 Z", { fill: WHITE, stroke: RED, w: lining, so: 0.6 }), k);
const ovary = (x = 0, y = 0, k = 1, egg = false) => G(x, y, E(0, 0, 16, 11, { fill: PINK, op: 0.3, stroke: PINK, w: 1.5 }) + dots([[-6, -2], [4, 3], [7, -4]], 2.5, PINK, 0.6) + (egg ? E(26, -4, 6, 6, { fill: YELLOW, op: 0.6, stroke: C.ink, w: 1.2 }) + AR(13, -2, 20, -3, C.ink, 1.4) : ""), k);
const testes = (x = 0, y = 0, k = 1) => G(x, y, E(-9, 4, 9, 12, { fill: SKIN, stroke: C.ink, w: 1.4 }) + E(9, 4, 9, 12, { fill: SKIN, stroke: C.ink, w: 1.4 }), k);
const egg = (x = 0, y = 0, r = 10) => E(x, y, r, r, { fill: YELLOW, op: 0.45, stroke: C.ink, w: 1.3 }) + E(x, y, r * 0.3, r * 0.3, { fill: C.ink, op: 0.5, stroke: "none", w: 0 });
const sperm = (x = 0, y = 0, a = 0) => G(x, y, `<g transform="rotate(${a})">${E(0, 0, 4, 3, { fill: WHITE, stroke: C.ink, w: 1.1 })}${P("M-4 0 Q-9 -3 -13 0 T-22 0", { stroke: C.ink, w: 1 })}</g>`);
const embryo = (x = 0, y = 0, k = 1) => G(x, y, [[0, 0], [-7, -5], [7, -5], [-7, 5], [7, 5], [0, -9], [0, 9]].map(([a, b]) => E(a, b, 5.5, 5.5, { fill: PINK, op: 0.2, stroke: PINK, w: 1.1 })).join(""), k);
const baby = (x = 0, y = 0, k = 1) => G(x, y, E(0, -8, 9, 9, { fill: SKIN, stroke: C.ink, w: 1.3 }) + P("M-12 18 Q-14 2 0 2 Q14 2 12 18 Z", { fill: YELLOW, op: 0.5, stroke: C.ink, w: 1.3 }), k);

// microbes, cells and molecules
const virus = (x = 0, y = 0, k = 1, col = PURPLE) => G(x, y, ring(8, 12).map(([a, b]) => L(a * 0.8, b * 0.8, a * 1.35, b * 1.35, col, 1.6) + E(a * 1.4, b * 1.4, 1.8, 1.8, { fill: col, stroke: "none", w: 0 })).join("") + E(0, 0, 10, 10, { fill: col, op: 0.35, stroke: col, w: 1.6 }), k);
const bacterium = (x = 0, y = 0, k = 1, col = GREEN, a = 0) => G(x, y, `<g transform="rotate(${a})">${R(-16, -7, 32, 14, { fill: col, op: 0.3, stroke: col, w: 1.6 }, 7)}${P("M-6 -1 Q-2 -4 2 -1 Q6 2 9 -1", { stroke: col, w: 1 })}${P("M16 0 Q22 -4 26 0 T34 0", { stroke: col, w: 1 })}</g>`, k);
const protist = (x = 0, y = 0, k = 1) => G(x, y, P("M-18 2 Q-20 -12 -4 -12 Q6 -18 14 -8 Q22 0 12 8 Q4 16 -8 12 Q-18 12 -18 2 Z", { fill: ORANGE, op: 0.3, stroke: ORANGE, w: 1.5 }) + E(0, 0, 4, 4, { fill: ORANGE, op: 0.7, stroke: "none", w: 0 }), k);
const fungus = (x = 0, y = 0, k = 1) => G(x, y, P("M-20 14 Q-10 4 -14 -6 M-10 14 Q-4 0 4 -8 M2 14 Q8 2 16 -2", { stroke: C.soft, w: 1.6 }) + dots([[-14, -9], [4, -11], [16, -5], [-4, -16], [10, -16]], 3.4, C.ink, 0.75), k);
const spores = (x = 0, y = 0) => dots([[x - 10, y - 4], [x, y + 3], [x + 9, y - 6], [x + 16, y + 2], [x - 2, y - 10]], 2.4, C.ink, 0.7);
const cell = (x = 0, y = 0, r = 20, col = PINK, op = 0.18) => E(x, y, r, r * 0.82, { fill: col, op, stroke: col, w: 1.5 }) + E(x - r * 0.15, y, r * 0.3, r * 0.26, { fill: col, op: 0.45, stroke: col, w: 1.1 });
const wbc = (x = 0, y = 0, r = 18, col = BLUE) => E(x, y, r, r, { fill: col, op: 0.18, stroke: col, w: 1.6 }) + P(`M${x - r * 0.5} ${y - r * 0.2} Q${x - r * 0.2} ${y - r * 0.6} ${x + r * 0.1} ${y - r * 0.2} Q${x + r * 0.4} ${y + r * 0.2} ${x + r * 0.1} ${y + r * 0.4} Q${x - r * 0.3} ${y + r * 0.5} ${x - r * 0.5} ${y - r * 0.2} Z`, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1.1 });
const antibody = (x = 0, y = 0, k = 1, col = BLUE) => G(x, y, P("M0 14 L0 0 L-9 -11 M0 0 L9 -11", { stroke: col, w: 3.2 }), k);
const toxin = (x = 0, y = 0, k = 1) => G(x, y, P("M0 -8 L7 4 L-7 4 Z", { fill: RED, op: 0.55, stroke: RED, w: 1.3 }), k);
const glucose = (x = 0, y = 0, k = 1) => G(x, y, P(ring(6, 7, -90).map(([a, b], i) => `${i ? "L" : "M"}${f1(a)} ${f1(b)}`).join(" ") + " Z", { fill: YELLOW, op: 0.6, stroke: "#a16207", w: 1.3 }), k);
const glycogen = (x = 0, y = 0) => [[0, 0], [12, -6], [-12, -6], [0, -13], [12, 7], [-12, 7], [0, 13]].map(([a, b]) => glucose(x + a, y + b, 0.75)).join("");
const aminoChain = (x = 0, y = 0, n = 5) => Array.from({ length: n }, (_, i) => E(x - (n - 1) * 7 + i * 14, y + (i % 2 ? 4 : -4), 6, 6, { fill: [C.a1, C.a2, C.a3, C.a4, C.a5][i % 5], op: 0.55, stroke: C.ink, w: 1 })).join("");
const molecule = (x, y, col, k = 1) => G(x, y, E(0, 0, 5, 5, { fill: col, op: 0.75, stroke: C.ink, w: 1 }) + E(7, -3, 3.5, 3.5, { fill: col, op: 0.5, stroke: C.ink, w: 0.9 }), k);
const TX = (x, y, str, size = 8, fill = C.ink) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${size}" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="${fill}" font-family="system-ui, sans-serif">${esc(str)}</text>`;
const hormone = (x = 0, y = 0, col = PURPLE, k = 1, label = "") => G(x, y, R(label.length > 3 ? -15 : -11, -6, label.length > 3 ? 30 : 22, 12, { fill: col, op: 0.35, stroke: col, w: 1.3 }, 6) + (label ? TX(0, 0.5, label, 7) : ""), k);
const neurone = (x = 0, y = 0, k = 1, col = C.a3) => G(x, y, E(-24, 0, 8, 7, { fill: col, op: 0.3, stroke: col, w: 1.5 }) + P("M-32 -2 L-40 -10 M-31 4 L-40 10 M-26 -7 L-30 -16 M-16 0 L26 0 M26 0 L34 -8 M26 0 L34 8 M26 0 L36 0", { stroke: col, w: 1.6 }), k);
const impulse = (x = 0, y = 0, col = YELLOW) => P(`M${x - 6} ${y - 8} L${x + 2} ${y - 1} L${x - 3} ${y} L${x + 6} ${y + 8}`, { stroke: col, w: 2.6 });
const vessel = (x = 0, y = 0, w = 100, col = RED, k = 1) => G(x, y, R(-w / 2, -11, w, 22, { fill: col, op: 0.15, stroke: col, w: 1.5 }, 11) + dots([[-w / 2 + 14, -2], [-w / 2 + 34, 4], [-w / 2 + 56, -3], [-w / 2 + 76, 3]].filter(([a]) => a < w / 2 - 6), 4, col, 0.55), k);

// plants
const plant = (x = 0, y = 0, k = 1, { leaf = LEAF, spots = 0, h = 30, droop = 0 } = {}) => G(x, y, R(-14, 18, 28, 16, { fill: BROWN, op: 0.45, stroke: BROWN, w: 1.3 }, 2) + L(0, 18, 0, 18 - h, GREEN, 2.4) +
  [[-1, 18 - h * 0.45], [1, 18 - h * 0.75], [-1, 18 - h]].map(([s, yy], i) => P(`M0 ${yy} Q${s * 10} ${yy - 10 + droop} ${s * 20} ${yy - 4 + droop * 1.4} Q${s * 10} ${yy + 2} 0 ${yy}`, { fill: leaf, op: 0.6, stroke: GREEN, w: 1.1 }) + (i < spots ? E(s * 11, yy - 4 + droop, 2.2, 2.2, { fill: C.ink, stroke: "none", w: 0 }) : "")).join(""), k);
const leafShape = (x = 0, y = 0, k = 1, fill = LEAF, a = -20) => G(x, y, `<g transform="rotate(${a})">${P("M-30 0 Q-10 -18 26 0 Q-10 18 -30 0 Z", { fill, op: 0.6, stroke: GREEN, w: 1.5 })}${L(-30, 0, 26, 0, GREEN, 1)}</g>`, k);
const seed = (x = 0, y = 0, k = 1) => G(x, y, E(0, 0, 10, 7, { fill: BROWN, op: 0.5, stroke: BROWN, w: 1.4 }), k);
const flower = (x = 0, y = 0, k = 1) => G(x, y, L(0, 30, 0, 0, GREEN, 2.2) + ring(5, 8).map(([a, b]) => E(a, b, 6, 6, { fill: PINK, op: 0.5, stroke: PINK, w: 1.1 })).join("") + E(0, 0, 4, 4, { fill: YELLOW, stroke: "#a16207", w: 1 }), k);
const grapes = (x = 0, y = 0, k = 1, r = 5) => G(x, y, L(0, -20, 0, -12, GREEN, 2) + [[0, -8], [-8, -6], [8, -6], [-4, 2], [4, 2], [-10, 4], [10, 4], [0, 10], [-5, 17], [5, 17], [0, 24]].map(([a, b]) => E(a * r / 5, b * r / 5, r, r, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1 })).join(""), k);
const banana = (x = 0, y = 0, ripe = true, k = 1) => G(x, y, P("M-24 -10 Q-20 14 6 16 Q22 16 28 4 Q14 8 2 4 Q-14 0 -20 -12 Z", { fill: ripe ? YELLOW : LEAF, op: 0.7, stroke: ripe ? "#a16207" : GREEN, w: 1.4 }) + (ripe ? dots([[-6, 8], [8, 10]], 1.4, BROWN) : ""), k);
const tree = (x = 0, y = 0, k = 1) => G(x, y, R(-6, 0, 12, 34, { fill: BROWN, op: 0.6, stroke: BROWN, w: 1.4 }) + P("M-6 8 L-6 30 M0 4 L0 28 M6 10 L6 32", { stroke: BROWN, w: 0.8 }) + E(0, -14, 26, 20, { fill: LEAF, op: 0.45, stroke: GREEN, w: 1.4 }), k);

// objects
const syringe = (x = 0, y = 0, k = 1, a = -30) => G(x, y, `<g transform="rotate(${a})">${R(-22, -6, 36, 12, { fill: WHITE, stroke: C.ink, w: 1.4 }, 2)}${R(-20, -4, 20, 8, { fill: BLUE, op: 0.4, stroke: "none", w: 0 })}${L(14, 0, 30, 0, C.ink, 1.4)}${L(-22, 0, -32, 0, C.ink, 2.4)}${L(-32, -6, -32, 6, C.ink, 2.4)}</g>`, k);
const pill = (x = 0, y = 0, col = RED, k = 1, a = -30) => G(x, y, `<g transform="rotate(${a})">${R(-14, -6, 28, 12, { fill: WHITE, stroke: C.ink, w: 1.3 }, 6)}${P("M0 -6 L-8 -6 Q-14 -6 -14 0 Q-14 6 -8 6 L0 6 Z", { fill: col, op: 0.7, stroke: "none", w: 0 })}</g>`, k);
const bottle = (x = 0, y = 0, col = BLUE, k = 1) => G(x, y, R(-12, -10, 24, 32, { fill: col, op: 0.25, stroke: C.ink, w: 1.4 }, 4) + R(-6, -20, 12, 10, { fill: C.panel, stroke: C.ink, w: 1.3 }) + R(-8, 0, 16, 10, { fill: WHITE, stroke: C.ink, w: 1 }), k);
const spray = (x = 0, y = 0, col = GREEN, k = 1) => G(x, y, R(-10, -4, 20, 30, { fill: col, op: 0.3, stroke: C.ink, w: 1.4 }, 4) + R(-6, -14, 12, 10, { fill: C.panel, stroke: C.ink, w: 1.3 }) + P("M-6 -12 L-18 -12 L-18 -6", { stroke: C.ink, w: 1.6 }) + dots([[-26, -14], [-30, -8], [-26, -3], [-34, -12]], 1.6, col), k);
const dish = (x = 0, y = 0, r = 26, inner = "") => E(x, y, r, r * 0.4, { fill: C.panel, stroke: C.ink, w: 1.5 }) + E(x, y - 2, r - 4, (r - 4) * 0.36, { fill: "#fde68a", op: 0.5, stroke: "none", w: 0 }) + inner;
const tube = (x = 0, y = 0, col = BLUE, k = 1, fill = 0.55) => G(x, y, P("M-6 -26 L-6 18 Q0 26 6 18 L6 -26", { fill: WHITE, stroke: C.ink, w: 1.4 }) + P(`M-6 ${f1(20 - 44 * fill)} L-6 18 Q0 26 6 18 L6 ${f1(20 - 44 * fill)} Z`, { fill: col, op: 0.45, stroke: "none", w: 0 }), k);
const thermometer = (x = 0, y = 0, level = 0.6, k = 1) => G(x, y, R(-4, -28, 8, 44, { fill: WHITE, stroke: C.ink, w: 1.3 }, 4) + R(-1.6, 16 - 40 * level, 3.2, 40 * level + 2, { fill: RED, op: 0.8, stroke: "none", w: 0 }) + E(0, 20, 7, 7, { fill: RED, op: 0.85, stroke: C.ink, w: 1.2 }), k);
const gauge = (x = 0, y = 0, v = 0, k = 1) => { const a = ((-90 + v * 60) * Math.PI) / 180; return G(x, y, P("M-26 6 A26 26 0 0 1 26 6", { stroke: C.ink, w: 1.6 }) + P("M-9 -19 A21 21 0 0 1 9 -19", { stroke: GREEN, w: 5, so: 0.6, cap: "butt" }) + L(0, 6, f1(22 * Math.cos(a)), f1(6 + 22 * Math.sin(a)), C.ink, 2.4) + E(0, 6, 3, 3, { fill: C.ink, stroke: "none", w: 0 }), k); };
const clock = (x = 0, y = 0, k = 1) => G(x, y, E(0, 0, 14, 14, { fill: WHITE, stroke: C.ink, w: 1.6 }) + P("M0 0 L0 -9 M0 0 L7 3", { stroke: C.ink, w: 1.6 }), k);
const drop = (x = 0, y = 0, col = BLUE, k = 1) => G(x, y, P("M0 -12 Q9 0 9 5 Q9 12 0 12 Q-9 12 -9 5 Q-9 0 0 -12 Z", { fill: col, op: 0.45, stroke: col, w: 1.3 }), k);
const flame = (x = 0, y = 0, k = 1) => G(x, y, P("M0 -20 Q12 -6 10 6 Q8 16 0 16 Q-8 16 -10 6 Q-12 -6 0 -20 Z", { fill: ORANGE, op: 0.55, stroke: ORANGE, w: 1.4 }) + P("M0 -4 Q5 4 4 9 Q2 13 0 13 Q-2 13 -4 9 Q-5 4 0 -4 Z", { fill: YELLOW, op: 0.8, stroke: "none", w: 0 }), k);
const snow = (x = 0, y = 0, k = 1) => G(x, y, [0, 60, 120].map((a) => `<g transform="rotate(${a})">${L(0, -14, 0, 14, BLUE, 2)}${P("M-4 -10 L0 -6 L4 -10 M-4 10 L0 6 L4 10", { stroke: BLUE, w: 1.4 })}</g>`).join(""), k);
const sun = (x = 0, y = 0, k = 1) => G(x, y, ring(8, 18).map(([a, b]) => L(a * 0.75, b * 0.75, a * 1.05, b * 1.05, YELLOW, 2.2)).join("") + E(0, 0, 10, 10, { fill: YELLOW, op: 0.75, stroke: "#a16207", w: 1.2 }), k);
const shield = (x = 0, y = 0, col = GREEN, k = 1) => G(x, y, P("M0 -18 L16 -12 Q16 8 0 18 Q-16 8 -16 -12 Z", { fill: col, op: 0.3, stroke: col, w: 1.8 }), k);
const plate = (x = 0, y = 0, k = 1) => G(x, y, E(0, 6, 30, 9, { fill: WHITE, stroke: C.ink, w: 1.4 }) + P("M-12 2 Q-16 -10 -4 -12 Q10 -14 12 -2 Q8 6 -12 2 Z", { fill: BROWN, op: 0.45, stroke: BROWN, w: 1.2 }) + L(10, -2, 20, -10, C.ink, 2.4), k);
const chicken = (x = 0, y = 0, k = 1) => G(x, y, P("M-18 6 Q-20 -10 -2 -10 Q4 -22 12 -16 Q16 -12 14 -6 L20 -4 L14 -2 Q16 12 0 14 Q-14 16 -18 6 Z", { fill: WHITE, stroke: C.ink, w: 1.4 }) + P("M8 -22 Q10 -26 12 -22 Q14 -26 16 -21", { fill: RED, op: 0.8, stroke: RED, w: 1.2 }) + E(8, -12, 1.4, 1.4, { fill: C.ink, stroke: "none", w: 0 }) + L(-4, 14, -4, 22, ORANGE, 2) + L(4, 14, 4, 22, ORANGE, 2), k);
const pan = (x = 0, y = 0, k = 1) => G(x, y, P("M-24 -4 L24 -4 L20 10 L-20 10 Z", { fill: C.panel, stroke: C.ink, w: 1.5 }) + L(24, -2, 42, -6, C.ink, 3) + flame(-10, 22, 0.45) + flame(0, 22, 0.5) + flame(10, 22, 0.45), k);
const soap = (x = 0, y = 0, k = 1) => G(x, y, hand(-8, 0, 0.9) + dots([[10, -16], [16, -8], [8, -6], [18, -20]], 3, BLUE, 0.35) + ring(4, 3).map(([a, b]) => "").join(""), k);
const tap = (x = 0, y = 0, k = 1) => G(x, y, P("M-20 -16 L6 -16 Q14 -16 14 -8 L14 -2", { stroke: C.ink, w: 5 }) + R(-6, -24, 6, 8, { fill: C.panel, stroke: C.ink, w: 1.2 }) + drop(14, 8, BLUE, 0.7) + drop(14, 24, BLUE, 0.6), k);
const net = (x = 0, y = 0, k = 1) => G(x, y, P("M-30 -26 L30 -26 L36 16 L-36 16 Z", { fill: WHITE, op: 0.3, stroke: C.soft, w: 1.3 }) + P("M-24 -26 L-30 16 M-12 -26 L-14 16 M0 -26 L0 16 M12 -26 L14 16 M24 -26 L30 16 M-33 -5 L33 -5", { stroke: C.soft, w: 0.8 }) + R(-34, 16, 68, 8, { fill: BLUE, op: 0.25, stroke: C.ink, w: 1.2 }), k);
const mosquito = (x = 0, y = 0, k = 1) => G(x, y, E(0, 0, 14, 4, { fill: C.ink, op: 0.6, stroke: C.ink, w: 1 }) + E(-4, -8, 10, 4, { fill: WHITE, op: 0.6, stroke: C.soft, w: 1 }) + E(6, -8, 10, 4, { fill: WHITE, op: 0.6, stroke: C.soft, w: 1 }) + L(-14, 0, -26, 4, C.ink, 1.2) + P("M-4 4 L-10 16 M2 4 L0 17 M8 4 L12 16", { stroke: C.ink, w: 1 }), k);
const microscope = (x = 0, y = 0, k = 1) => G(x, y, P("M-14 26 L18 26 M0 26 L0 18 M-4 18 L10 -8 M6 -18 L14 -2", { stroke: C.ink, w: 3.4 }) + R(-14, 6, 26, 4, { fill: C.panel, stroke: C.ink, w: 1.2 }), k);
const laptop = (x = 0, y = 0, k = 1) => G(x, y, R(-24, -18, 48, 30, { fill: WHITE, stroke: C.ink, w: 1.5 }, 2) + P("M-30 12 L30 12 L34 18 L-34 18 Z", { fill: C.panel, stroke: C.ink, w: 1.3 }) + leafShape(0, -3, 0.45, LEAF, 0) + E(2, -4, 1.5, 1.5, { fill: C.ink, stroke: "none", w: 0 }), k);
const mouse = (x = 0, y = 0, k = 1) => G(x, y, P("M-20 6 Q-20 -10 0 -10 Q16 -10 22 2 L28 6 L20 8 Q10 12 -14 10 Q-20 10 -20 6 Z", { fill: GREY, op: 0.5, stroke: C.ink, w: 1.4 }) + E(10, -10, 5, 5, { fill: PINK, op: 0.3, stroke: C.ink, w: 1.1 }) + E(20, 0, 1.3, 1.3, { fill: C.ink, stroke: "none", w: 0 }) + P("M-20 6 Q-32 4 -34 -6", { stroke: C.ink, w: 1.2 }), k);
const bed = (x = 0, y = 0, k = 1) => G(x, y, R(-34, 0, 68, 10, { fill: WHITE, stroke: C.ink, w: 1.4 }, 2) + L(-34, -12, -34, 22, C.ink, 2.4) + L(34, 4, 34, 22, C.ink, 2.4) + E(-22, -5, 7, 5, { fill: SKIN, stroke: C.ink, w: 1.2 }) + R(-14, -8, 44, 8, { fill: BLUE, op: 0.35, stroke: C.ink, w: 1.1 }, 3), k);
const stamp = (x = 0, y = 0, k = 1) => G(x, y, E(0, 0, 20, 20, { fill: GREEN, op: 0.15, stroke: GREEN, w: 2.2 }) + tick(0, 0, 10), k);
const bin = (x = 0, y = 0, k = 1) => G(x, y, P("M-12 -10 L12 -10 L9 18 L-9 18 Z", { fill: C.panel, stroke: C.ink, w: 1.4 }) + L(-16, -10, 16, -10, C.ink, 2) + R(-4, -15, 8, 5, { fill: "none", stroke: C.ink, w: 1.3 }) + P("M-4 -4 L-3 12 M4 -4 L3 12", { stroke: C.soft, w: 1 }), k);
const scissors = (x = 0, y = 0, k = 1) => G(x, y, E(-14, 6, 6, 6, { stroke: C.ink, w: 1.8 }) + E(-14, -6, 6, 6, { stroke: C.ink, w: 1.8 }) + L(-9, 4, 14, -6, C.ink, 2) + L(-9, -4, 14, 6, C.ink, 2), k);
const mri = (x = 0, y = 0, k = 1) => G(x, y, E(-10, -2, 20, 20, { fill: C.panel, stroke: C.ink, w: 1.6 }) + E(-10, -2, 10, 10, { fill: WHITE, stroke: C.ink, w: 1.2 }) + R(-10, 6, 52, 6, { fill: WHITE, stroke: C.ink, w: 1.2 }) + R(-34, 12, 76, 4, { fill: C.panel, stroke: C.ink, w: 1.2 }), k);
const spectacles = (x = 0, y = 0, k = 1) => G(x, y, E(-14, 0, 11, 9, { fill: BLUE, op: 0.12, stroke: C.ink, w: 2 }) + E(14, 0, 11, 9, { fill: BLUE, op: 0.12, stroke: C.ink, w: 2 }) + P("M-3 -2 Q0 -5 3 -2 M-25 -2 L-32 -6 M25 -2 L32 -6", { stroke: C.ink, w: 2 }), k);
const contactLens = (x = 0, y = 0, k = 1) => G(x, y, hand(-10, 12, 0.8) + P("M-6 -10 Q4 -24 14 -10 Q4 -14 -6 -10 Z", { fill: BLUE, op: 0.3, stroke: BLUE, w: 1.4 }), k);
const laser = (x = 0, y = 0, k = 1) => G(x, y, R(-10, -34, 20, 16, { fill: C.panel, stroke: C.ink, w: 1.4 }, 3) + L(0, -18, 0, -4, RED, 2.4) + eyeBall(0, 6, 4, 0.8), k);
const machine = (x = 0, y = 0, k = 1) => G(x, y, R(-22, -24, 44, 50, { fill: C.panel, stroke: C.ink, w: 1.6 }, 4) + R(-14, -16, 28, 14, { fill: WHITE, stroke: C.ink, w: 1.2 }, 2) + P("M-12 -9 L-6 -9 L-3 -14 L1 -4 L4 -9 L12 -9", { stroke: GREEN, w: 1.4 }) + E(-8, 12, 4, 4, { fill: C.a1, op: 0.5, stroke: C.ink, w: 1 }) + E(6, 12, 4, 4, { fill: C.a2, op: 0.5, stroke: C.ink, w: 1 }) + P("M22 -4 Q36 -4 36 10 Q36 22 46 22", { stroke: RED, w: 2.2 }) + P("M22 8 Q30 8 30 18 Q30 28 46 28", { stroke: BLUE, w: 2.2 }), k);
const cooler = (x = 0, y = 0, k = 1) => G(x, y, R(-22, -14, 44, 30, { fill: BLUE, op: 0.2, stroke: C.ink, w: 1.6 }, 4) + R(-24, -20, 48, 8, { fill: WHITE, stroke: C.ink, w: 1.4 }, 3) + R(-6, -24, 12, 4, { fill: C.panel, stroke: C.ink, w: 1.1 }), k);
const condom = (x = 0, y = 0, k = 1) => G(x, y, E(0, 0, 16, 16, { fill: BLUE, op: 0.15, stroke: BLUE, w: 2.4 }) + E(0, 0, 10, 10, { fill: "none", stroke: BLUE, w: 1.2 }), k);
const iud = (x = 0, y = 0, k = 1) => G(x, y, P("M-14 -14 Q0 -8 14 -14 M0 -11 L0 16", { stroke: C.a3, w: 3.4 }) + L(0, 16, -2, 26, C.soft, 1) + L(0, 16, 2, 26, C.soft, 1), k);
const pillPack = (x = 0, y = 0, k = 1) => G(x, y, R(-26, -16, 52, 32, { fill: WHITE, stroke: C.ink, w: 1.5 }, 4) + Array.from({ length: 14 }, (_, i) => E(-19 + (i % 7) * 6.3, -6 + Math.floor(i / 7) * 12, 2.6, 2.6, { fill: i < 4 ? "none" : PINK, op: 0.7, stroke: C.ink, w: 0.8 })).join(""), k);
const implant = (x = 0, y = 0, k = 1) => G(x, y, P("M-40 -6 Q0 -16 40 -10 L40 10 Q0 6 -40 12 Z", { fill: SKIN, op: 0.6, stroke: C.ink, w: 1.4 }) + R(-10, -3, 22, 4, { fill: C.a3, op: 0.7, stroke: C.ink, w: 1 }, 2), k);
const spermicide = (x = 0, y = 0, k = 1) => G(x, y, P("M-24 -6 L16 -10 L20 -4 L20 4 L16 10 L-24 6 Z", { fill: WHITE, stroke: C.ink, w: 1.4 }) + R(20, -3, 8, 6, { fill: C.panel, stroke: C.ink, w: 1 }) + sperm(2, 20, 0) + cross(2, 20, 8), k);
const cloud = (x = 0, y = 0, col = GREY, k = 1) => G(x, y, P("M-24 8 Q-30 -4 -18 -8 Q-16 -20 -2 -18 Q8 -26 16 -14 Q28 -14 26 -2 Q32 8 20 10 L-20 10 Q-26 10 -24 8 Z", { fill: col, op: 0.35, stroke: C.ink, w: 1.3 }), k);
const pie = (x = 0, y = 0, frac = 0.25, col = GREEN, k = 1) => { const a = 2 * Math.PI * frac - Math.PI / 2; return G(x, y, E(0, 0, 18, 18, { fill: C.panel, stroke: C.ink, w: 1.4 }) + P(`M0 0 L0 -18 A18 18 0 ${frac > 0.5 ? 1 : 0} 1 ${f1(18 * Math.cos(a))} ${f1(18 * Math.sin(a))} Z`, { fill: col, op: 0.6, stroke: C.ink, w: 1.2 }), k); };
const truck = (x = 0, y = 0, k = 1) => G(x, y, R(-34, -16, 46, 26, { fill: BLUE, op: 0.2, stroke: C.ink, w: 1.5 }, 2) + P("M12 -6 L26 -6 L34 4 L34 10 L12 10 Z", { fill: C.panel, stroke: C.ink, w: 1.5 }) + E(-22, 13, 5, 5, { fill: C.ink, stroke: "none", w: 0 }) + E(24, 13, 5, 5, { fill: C.ink, stroke: "none", w: 0 }), k);
const shop = (x = 0, y = 0, k = 1) => G(x, y, P("M-30 -10 L-24 -24 L24 -24 L30 -10 Z", { fill: RED, op: 0.3, stroke: C.ink, w: 1.4 }) + R(-26, -10, 52, 30, { fill: WHITE, stroke: C.ink, w: 1.4 }) + R(-20, -4, 18, 24, { fill: C.panel, stroke: C.ink, w: 1.2 }), k);
const gasCan = (x = 0, y = 0, k = 1) => G(x, y, R(-10, -14, 20, 34, { fill: C.a5, op: 0.35, stroke: C.ink, w: 1.5 }, 8) + R(-4, -22, 8, 8, { fill: C.panel, stroke: C.ink, w: 1.3 }) + P("M4 -18 Q16 -26 20 -14", { stroke: GREY, w: 1.4, dash: "2 3" }), k);
const jar = (x = 0, y = 0, inner = "", k = 1) => G(x, y, P("M-18 -20 L-18 20 Q-18 24 -14 24 L14 24 Q18 24 18 20 L18 -20", { fill: WHITE, op: 0.4, stroke: C.ink, w: 1.5 }) + R(-20, -26, 40, 6, { fill: C.panel, stroke: C.ink, w: 1.3 }, 2) + R(-17, 10, 34, 13, { fill: "#fde68a", op: 0.5, stroke: "none", w: 0 }) + inner, k);
const powder = (x = 0, y = 0, k = 1) => G(x, y, R(-12, -6, 24, 26, { fill: WHITE, stroke: C.ink, w: 1.4 }, 3) + R(-12, -12, 24, 6, { fill: C.panel, stroke: C.ink, w: 1.2 }, 2) + dots([[-4, 6], [3, 10], [-2, 14], [5, 3]], 1.4, C.soft), k);
const book = (x = 0, y = 0, k = 1) => G(x, y, P("M0 -14 Q-14 -20 -28 -14 L-28 16 Q-14 10 0 16 Q14 10 28 16 L28 -14 Q14 -20 0 -14 Z M0 -14 L0 16", { fill: WHITE, stroke: C.ink, w: 1.5 }) + P("M-22 -6 L-6 -8 M-22 0 L-6 -2 M6 -8 L22 -6 M6 -2 L22 0", { stroke: C.soft, w: 1 }), k);
const flask = (x = 0, y = 0, col = C.a5, k = 1) => G(x, y, P("M-5 -22 L-5 -6 L-18 18 Q-20 22 -15 22 L15 22 Q20 22 18 18 L5 -6 L5 -22", { fill: WHITE, stroke: C.ink, w: 1.5 }) + P("M-13 10 L13 10 L18 18 Q20 22 15 22 L-15 22 Q-20 22 -18 18 Z", { fill: col, op: 0.45, stroke: "none", w: 0 }), k);
const kit = (x = 0, y = 0, k = 1) => G(x, y, R(-30, -10, 60, 20, { fill: WHITE, stroke: C.ink, w: 1.5 }, 8) + R(-14, -4, 14, 8, { fill: C.panel, stroke: C.ink, w: 1 }, 2) + L(8, -5, 8, 5, PURPLE, 2) + L(16, -5, 16, 5, PURPLE, 2), k);
const insect = (x = 0, y = 0, k = 1) => G(x, y, E(0, 0, 7, 5, { fill: LEAF, op: 0.8, stroke: GREEN, w: 1 }) + E(7, -1, 3, 3, { fill: GREEN, stroke: "none", w: 0 }) + P("M-3 4 L-6 9 M1 5 L1 10 M4 4 L7 9", { stroke: GREEN, w: 0.9 }), k);
const butterfly = (x = 0, y = 0, k = 1) => G(x, y, E(-10, -4, 10, 11, { fill: ORANGE, op: 0.5, stroke: C.ink, w: 1.2 }) + E(10, -4, 10, 11, { fill: ORANGE, op: 0.5, stroke: C.ink, w: 1.2 }) + E(-8, 10, 7, 7, { fill: ORANGE, op: 0.4, stroke: C.ink, w: 1.1 }) + E(8, 10, 7, 7, { fill: ORANGE, op: 0.4, stroke: C.ink, w: 1.1 }) + E(-10, -4, 4, 4, { fill: C.ink, stroke: WHITE, w: 1.5 }) + E(10, -4, 4, 4, { fill: C.ink, stroke: WHITE, w: 1.5 }) + L(0, -12, 0, 16, C.ink, 2.4), k);
const thorns = (x = 0, y = 0, k = 1) => G(x, y, P("M-34 14 Q0 2 34 -14", { stroke: GREEN, w: 4 }) + [[-22, 8], [-6, 3], [10, -3], [24, -9]].map(([a, b], i) => P(`M${a - 4} ${b} L${a} ${b + (i % 2 ? 12 : -12)} L${a + 4} ${b - 1}`, { fill: BROWN, op: 0.7, stroke: BROWN, w: 1 })).join(""), k);
const plantCell = (x = 0, y = 0, k = 1) => G(x, y, R(-30, -20, 60, 40, { fill: LEAF, op: 0.15, stroke: GREEN, w: 4 }, 3) + R(-26, -16, 52, 32, { fill: "none", stroke: GREEN, w: 1 }, 2) + E(-10, -2, 6, 5, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1 }) + dots([[10, -8], [16, 6], [2, 10]], 3, GREEN, 0.7), k);
const cuticle = (x = 0, y = 0, k = 1) => G(x, y, R(-40, -16, 80, 6, { fill: YELLOW, op: 0.5, stroke: "#a16207", w: 1.3 }) + Array.from({ length: 5 }, (_, i) => R(-40 + i * 16, -10, 16, 18, { fill: LEAF, op: 0.25, stroke: GREEN, w: 1.1 })).join("") + dots([[-34, -22], [0, -24], [26, -21]], 2.4, C.ink, 0.6) + P("M-36 -26 L-34 -18 M0 -28 L0 -18", { stroke: C.soft, w: 0.8 }), k);
const poison = (x = 0, y = 0, k = 1) => G(x, y, flask(0, 0, PURPLE) + P("M-5 6 L5 16 M5 6 L-5 16", { stroke: C.ink, w: 2 }), k);
const weeds = (x = 0, y = 0, k = 1) => G(x, y, R(-40, 14, 80, 6, { fill: BROWN, op: 0.35, stroke: "none", w: 0 }) + [-26, -8, 12, 28].map((a, i) => P(`M${a} 14 Q${a - 6} 0 ${a - 10} -6 M${a} 14 Q${a + 4} 0 ${a + 10} -4 M${a} 14 L${a} -2`, { stroke: i === 1 ? GREEN : LEAF, w: 1.8 })).join(""), k);
const seedling = (x = 0, y = 0, k = 1, bend = 0) => G(x, y, R(-16, 12, 32, 12, { fill: BROWN, op: 0.4, stroke: BROWN, w: 1.2 }, 2) + P(`M0 12 Q0 -6 ${bend} -20`, { stroke: GREEN, w: 2.4 }) + P(`M${bend} -20 Q${bend - 10} -26 ${bend - 14} -20 Q${bend - 8} -16 ${bend} -20 Q${bend + 10} -26 ${bend + 14} -20 Q${bend + 8} -16 ${bend} -20`, { fill: LEAF, op: 0.7, stroke: GREEN, w: 1 }) + P("M0 14 Q-4 20 -6 24 M0 14 Q3 20 6 24", { stroke: BROWN, w: 1.2 }), k);
const germSeed = (x = 0, y = 0, k = 1) => G(x, y, E(0, 4, 12, 8, { fill: BROWN, op: 0.5, stroke: BROWN, w: 1.4 }) + P("M4 -2 Q8 -14 2 -22", { stroke: GREEN, w: 2.2 }) + P("M-2 10 Q-4 18 -8 24", { stroke: BROWN, w: 1.6 }), k);
const cutting = (x = 0, y = 0, k = 1) => G(x, y, R(-16, 4, 32, 20, { fill: BROWN, op: 0.4, stroke: BROWN, w: 1.3 }, 2) + L(0, 10, 0, -26, GREEN, 2.4) + leafShape(8, -20, 0.4, LEAF, -30) + leafShape(-8, -10, 0.4, LEAF, 200) + P("M0 10 L-8 22 M0 10 L7 22 M0 12 L0 24", { stroke: "#fef3c7", w: 1.4, so: 1 }) + P("M0 10 L-8 22 M0 10 L7 22 M0 12 L0 24", { stroke: BROWN, w: 0.9 }), k);


// 4.8 key ideas: molecules, cells, energy, cycling and evolution
const helix = (x = 0, y = 0, k = 1) => { const a = [], b = []; for (let i = 0; i <= 24; i++) { const t = -36 + i * 3, u = Math.sin(i / 3.8) * 10; a.push(`${i ? "L" : "M"}${f1(t)} ${f1(u)}`); b.push(`${i ? "L" : "M"}${f1(t)} ${f1(-u)}`); }
  const rungs = Array.from({ length: 9 }, (_, i) => { const t = -32 + i * 8, u = Math.sin((t + 36) / 3 / 3.8) * 10; return L(t, u, t, -u, [C.a1, C.a2, C.a3, C.a4][i % 4], 2); }).join("");
  return G(x, y, rungs + P(a.join(" "), { stroke: PURPLE, w: 2.2 }) + P(b.join(" "), { stroke: BLUE, w: 2.2 }), k); };
const enzyme = (x = 0, y = 0, k = 1, sub = 0) => G(x, y, P("M-26 -4 Q-28 -22 -6 -22 Q14 -24 22 -10 L10 -10 L4 -2 L10 6 L22 6 Q20 22 -2 22 Q-26 22 -26 -4 Z", { fill: C.a3, op: 0.3, stroke: C.a3, w: 1.6 }) +
  (sub ? P(`M${10 + sub} -10 L${4 + sub} -2 L${10 + sub} 6 L${28 + sub} 6 L${28 + sub} -10 Z`, { fill: ORANGE, op: 0.5, stroke: ORANGE, w: 1.4 }) : ""), k);
const tissue = (x = 0, y = 0, k = 1) => G(x, y, Array.from({ length: 12 }, (_, i) => { const cx = -27 + (i % 4) * 18, cy = -12 + Math.floor(i / 4) * 12; return R(cx - 9, cy - 6, 18, 12, { fill: PINK, op: 0.18, stroke: PINK, w: 1.1 }) + E(cx, cy, 2.4, 2.4, { fill: PINK, op: 0.6, stroke: "none", w: 0 }); }).join(""), k);
const villi = (x = 0, y = 0, k = 1) => G(x, y, P("M-40 14 " + Array.from({ length: 5 }, (_, i) => `L${-36 + i * 16} 14 L${-36 + i * 16} -10 Q${-30 + i * 16} -20 ${-24 + i * 16} -10 L${-24 + i * 16} 14`).join(" ") + " L40 14 L40 22 L-40 22 Z", { fill: PINK, op: 0.3, stroke: PINK, w: 1.5 }) +
  Array.from({ length: 5 }, (_, i) => P(`M${-33 + i * 16} 12 L${-33 + i * 16} -8 Q${-30 + i * 16} -13 ${-27 + i * 16} -8 L${-27 + i * 16} 12`, { stroke: RED, w: 1 })).join(""), k);
const fish = (x = 0, y = 0, k = 1) => G(x, y, P("M-30 0 Q-10 -18 16 -4 L30 -14 L28 0 L30 14 L16 4 Q-10 18 -30 0 Z", { fill: BLUE, op: 0.3, stroke: C.ink, w: 1.4 }) + E(-20, -3, 2.2, 2.2, { fill: C.ink, stroke: "none", w: 0 }) +
  P("M-12 -8 Q-8 0 -12 8 M-8 -9 Q-4 0 -8 9 M-4 -9 Q0 0 -4 9", { stroke: RED, w: 1.4 }), k);
const roots = (x = 0, y = 0, k = 1) => G(x, y, L(0, -6, 0, 14, BROWN, 2) + P("M0 4 Q-12 10 -20 22 M0 8 Q10 14 18 24 M0 12 L-4 26", { stroke: BROWN, w: 1.5 }) + P("M-14 14 l-4 3 M-8 18 l-3 4 M12 16 l4 3 M6 20 l3 4", { stroke: BROWN, w: 0.9 }), k);
const beetle = (x = 0, y = 0, col = GREEN, k = 1) => G(x, y, E(0, 2, 7, 9, { fill: col, op: 0.75, stroke: C.ink, w: 1 }) + E(0, -9, 4, 3.5, { fill: C.ink, op: 0.8, stroke: "none", w: 0 }) + L(0, -6, 0, 11, C.ink, 0.8) +
  P("M-6 -2 L-11 -5 M-7 4 L-12 4 M-6 9 L-11 12 M6 -2 L11 -5 M7 4 L12 4 M6 9 L11 12", { stroke: C.ink, w: 0.9 }), k);
const beetles = (cols, pts) => pts.map(([a, b], i) => beetle(a, b, cols[i % cols.length], 0.85)).join("");
const branchTree = (x = 0, y = 0, k = 1, mark = false) => G(x, y, P("M0 30 L0 10 L-28 -14 L-28 -26 M0 10 L22 -8 L10 -26 M22 -8 L34 -26 M-28 -14 L-40 -26 M-14 -2 L-12 -26", { stroke: GREEN, w: 2.4 }) +
  dots([[-28, -28], [10, -28], [34, -28], [-40, -28], [-12, -28]], 4, LEAF, 0.85) + (mark ? E(0, 10, 6, 6, { fill: ORANGE, op: 0.6, stroke: ORANGE, w: 1.6 }) : ""), k);
const fossil = (x = 0, y = 0, k = 1) => G(x, y, R(-30, -20, 60, 40, { fill: GREY, op: 0.35, stroke: C.ink, w: 1.3 }, 6) + P("M-16 8 Q-18 -10 0 -12 Q16 -12 14 4 Q12 12 2 10 Q-6 8 -4 0 Q-2 -6 4 -4", { stroke: BROWN, w: 2 }), k);
const atomsCO2 = (x = 0, y = 0, k = 1) => G(x, y, E(-9, 0, 5, 5, { fill: RED, op: 0.7, stroke: C.ink, w: 1 }) + E(0, 0, 6, 6, { fill: GREY, op: 0.9, stroke: C.ink, w: 1 }) + E(9, 0, 5, 5, { fill: RED, op: 0.7, stroke: C.ink, w: 1 }), k);
const water = (x = 0, y = 0, k = 1) => G(x, y, P("M0 -10 Q8 0 8 4 A8 8 0 0 1 -8 4 Q-8 0 0 -10 Z", { fill: BLUE, op: 0.4, stroke: BLUE, w: 1.3 }), k);
const o2 = (x = 0, y = 0, k = 1) => G(x, y, E(-5, 0, 5, 5, { fill: RED, op: 0.7, stroke: C.ink, w: 1 }) + E(5, 0, 5, 5, { fill: RED, op: 0.7, stroke: C.ink, w: 1 }), k);
const ICON = {
  // 4.3 infection and response
  pathogens: () => virus(-30, -8, 0.8) + bacterium(16, -14, 0.8) + protist(-20, 18, 0.8) + fungus(30, 16, 0.8),
  virus: () => virus(0, -4, 1.4),
  bacteria: () => bacterium(-12, -8, 1) + bacterium(14, 8, 1, GREEN, 30),
  protist: () => protist(0, -2, 1.6),
  fungus: () => fungus(0, 0, 1.5),
  spreadHosts: () => person(-30, -2) + person(30, -2, PINK) + dots([[-10, -14], [0, -18], [10, -14]], 2.6, PURPLE) + AR(-12, 8, 12, 8, C.soft, 1.6),
  touch: () => person(-16, -2) + person(16, -2, PINK) + E(0, -6, 6, 6, { fill: PURPLE, op: 0.25, stroke: PURPLE, w: 1.2, dash: "2 2" }),
  water: () => tap(-8, -10, 0.9) + P("M-36 24 Q-18 16 0 24 T36 24", { stroke: BLUE, w: 2 }) + bacterium(26, 6, 0.55),
  air: () => person(-26, 0) + dots([[-6, -18], [2, -14], [8, -22], [14, -12], [20, -20], [26, -15]], 2.2, PURPLE) + P("M-10 -26 Q6 -34 28 -26", { stroke: C.soft, w: 1.2, dash: "3 3" }),
  handwash: () => tap(10, -12, 0.8) + hand(-14, 6, 0.9) + dots([[-26, -8], [-30, 0], [-22, -16]], 3, BLUE, 0.35),
  isolation: () => person(-22, 0, ORANGE) + R(-38, -36, 34, 70, { fill: "none", stroke: C.soft, w: 1.4, dash: "4 3" }) + person(18, 0) + person(36, 0, PINK),
  vector: () => mosquito(0, -6, 1.4) + cross(0, -6, 18, RED),
  vaccinate: () => syringe(-4, 0, 1.2) + shield(26, -8, GREEN, 0.9),
  hivInfection: () => person(-20, 0) + virus(16, -10, 0.9) + virus(30, 8, 0.6),
  fluIll: () => person(-12, 0, ORANGE) + thermometer(22, -2, 0.8, 0.9),
  immuneAttacked: () => wbc(-12, 0, 18) + virus(14, -12, 0.7) + virus(18, 10, 0.7) + virus(-4, 22, 0.55) + cross(-12, 0, 8),
  aids: () => person(-14, 0, GREY) + bacterium(18, -16, 0.6) + fungus(24, 8, 0.6) + virus(10, 22, 0.5),
  tmvInfects: () => plant(0, -6, 1.1) + virus(26, -20, 0.8, PURPLE),
  mosaic: () => leafShape(0, 0, 1.3, LEAF, -10) + `<g transform="rotate(-10)">${dots([[-18, -2], [-4, 6], [8, -4], [-10, -8], [14, 3]], 4, YELLOW, 0.8)}</g>`,
  lessPhoto: () => sun(-24, -14, 0.8) + leafShape(14, 6, 0.9, YELLOW, -10) + cross(14, 6, 7),
  slowGrowth: () => plant(-20, -4, 1, { h: 34 }) + plant(22, 6, 0.7, { leaf: YELLOW, h: 20 }),
  virusEnters: () => cell(0, 2, 26) + virus(-30, -20, 0.7) + AR(-22, -12, -12, -4, C.ink, 1.5),
  virusCopies: () => cell(0, 2, 26) + ring(6, 13).map(([a, b]) => virus(a, 2 + b, 0.4)).join(""),
  virusReleased: () => P("M-22 -8 Q-24 14 -6 22 M6 22 Q24 14 22 -8 M18 -16 Q0 -26 -14 -18", { fill: "none", stroke: PINK, w: 1.6, dash: "5 4" }) + virus(-30, -20, 0.45) + virus(30, -18, 0.45) + virus(32, 16, 0.45) + virus(-30, 22, 0.45) + virus(0, -30, 0.45),
  moreCells: () => [[-26, -8], [0, 10], [26, -8]].map(([a, b]) => cell(a, b, 14) + virus(a, b - 14, 0.35)).join(""),
  gonorrhoea: () => bacterium(-16, -6, 0.9, GREEN) + bacterium(14, 8, 0.9, GREEN, 20) + E(-14, -6, 4, 4, { fill: GREEN, op: 0.5, stroke: "none", w: 0 }),
  sexualContact: () => person(-16, 0) + person(16, 0, PINK) + heart(0, -26, 0.6),
  symptomsGon: () => person(-8, 0, ORANGE) + drop(18, 8, YELLOW, 0.9) + P("M14 -24 L20 -16 M24 -24 L20 -16", { stroke: RED, w: 2 }),
  antibioticsCondom: () => bottle(-20, -2, GREEN) + condom(22, 0, 1),
  salmonellaCtl: () => bacterium(0, 0, 1.3, ORANGE) + shield(0, 0, GREEN, 1.6),
  poultryVacc: () => chicken(-12, 0, 1.1) + syringe(26, -12, 0.8),
  cookFood: () => pan(-6, -6, 1),
  cleanPrep: () => hand(-18, 0, 0.8) + R(4, 4, 36, 10, { fill: WHITE, stroke: C.ink, w: 1.3 }, 2) + dots([[16, -6], [24, -12], [30, -4]], 2.6, BLUE, 0.4),
  contaminatedFood: () => plate(0, 2, 1) + bacterium(-14, -16, 0.5, ORANGE) + bacterium(14, -18, 0.5, ORANGE, 30),
  bacteriaMultiply: () => [[-20, -10], [0, -14], [20, -8], [-12, 8], [10, 10], [28, 12], [-28, 12]].map(([a, b], i) => bacterium(a, b, 0.55, ORANGE, i * 25)).join(""),
  toxins: () => bacterium(-14, 0, 0.9, ORANGE) + toxin(14, -14) + toxin(22, 2) + toxin(10, 14),
  salmonellaSymptoms: () => person(-12, 0, ORANGE) + thermometer(20, -4, 0.85, 0.85),
  blackSpotTreat: () => leafShape(0, 0, 1.1, LEAF, -15) + dots([[-8, 2], [6, -6], [12, 4]], 3.6, C.ink, 0.85),
  fungicide: () => spray(10, 4, GREEN, 1) + leafShape(-28, -10, 0.6, LEAF, -20),
  removeLeaves: () => scissors(-18, -6, 1) + bin(22, 4, 1) + leafShape(22, -16, 0.4, LEAF, 10),
  sporesSpread: () => spores(-10, -6) + P("M-36 -18 Q-10 -26 20 -18 M-36 -8 Q-6 -14 26 -6", { stroke: C.soft, w: 1.2, dash: "3 3" }) + drop(24, 14, BLUE, 0.7),
  blackSpots: () => leafShape(0, 0, 1.3, LEAF, -15) + `<g transform="rotate(-15)">${dots([[-14, -2], [2, 4], [12, -4], [-4, -6]], 4.2, C.ink, 0.85)}</g>`,
  leavesFall: () => plant(-14, -6, 0.9, { leaf: YELLOW, h: 28 }) + leafShape(24, 18, 0.45, YELLOW, 40) + leafShape(32, 2, 0.4, YELLOW, -60),
  malariaCtl: () => mosquito(0, 0, 1.4) + shield(0, 0, GREEN, 1.8),
  stopBreeding: () => P("M-38 10 Q-20 4 0 10 T38 10 L38 22 L-38 22 Z", { fill: BLUE, op: 0.25, stroke: BLUE, w: 1.3 }) + dots([[-14, 6], [-6, 8], [4, 6]], 2, C.ink) + cross(-6, 4, 12),
  mosquitoNet: () => net(0, 0, 1) + mosquito(28, -26, 0.6),
  mosquitoBites: () => person(-20, 0, ORANGE) + mosquito(16, -16, 0.9),
  insideMosquito: () => mosquito(0, 0, 1.6) + protist(0, 0, 0.35),
  anotherBite: () => mosquito(-16, -14, 0.9) + person(22, 0, BLUE),
  malariaIll: () => person(-12, 0, ORANGE) + thermometer(20, -4, 0.9, 0.85),
  barriers: () => bodyIcon() + shield(0, -6, GREEN, 0.9),
  skinBarrier: () => skin(0, 4, 1) + virus(-16, -16, 0.5) + bacterium(16, -16, 0.5) + cross(0, -16, 7),
  nose: () => P("M-6 -26 L-14 6 Q-16 14 -6 14 L4 14", { fill: SKIN, op: 0.6, stroke: C.ink, w: 1.6 }) + P("M-12 10 Q-6 16 2 12", { fill: YELLOW, op: 0.6, stroke: "#a16207", w: 1 }) + dots([[16, -4], [22, 4]], 2.4, PURPLE),
  trachea: () => P("M-6 -30 L-6 0 L-22 20 M6 -30 L6 0 L22 20", { stroke: PINK, w: 4 }) + P("M-4 -24 L-10 -28 M-4 -16 L-10 -20 M-4 -8 L-10 -12 M4 -24 L10 -28 M4 -16 L10 -20", { stroke: C.ink, w: 1 }) + AR(0, -6, 0, -26, YELLOW, 1.8),
  stomachAcid: () => stomach(-6, 0, 1) + P("M-16 8 Q-6 2 6 8", { stroke: RED, w: 2 }) + bacterium(26, -12, 0.5) + cross(26, -12, 6),
  phagoFinds: () => wbc(-12, 0, 20) + bacterium(26, -8, 0.7),
  phagoEngulfs: () => P("M-24 0 Q-24 -24 2 -24 Q24 -24 26 -6 L14 -2 Q12 -12 2 -12 Q-10 -12 -10 0 Q-10 12 2 12 Q12 12 14 2 L26 6 Q24 24 2 24 Q-24 24 -24 0 Z", { fill: BLUE, op: 0.18, stroke: BLUE, w: 1.6 }) + bacterium(4, 0, 0.45),
  phagoDigests: () => wbc(0, 0, 24) + E(8, 6, 8, 8, { fill: YELLOW, op: 0.3, stroke: "#a16207", w: 1, dash: "2 2" }) + bacterium(8, 6, 0.3),
  destroyed: () => wbc(0, 0, 22) + tick(30, -12, 9),
  wbcs: () => wbc(-14, 0, 18) + wbc(18, -4, 14, C.a3),
  antibodies: () => [[-20, 6], [0, -10], [20, 6]].map(([a, b]) => antibody(a, b, 1)).join("") + virus(0, 14, 0.5),
  antitoxins: () => toxin(-12, -2, 1.3) + antibody(10, 4, 1, GREEN) + AR(-2, 16, 6, 8, C.soft, 1.2),
  vaccinatedCrowd: () => crowd([GREEN, GREEN, GREEN, ORANGE, GREEN, GREEN, GREEN, GREEN, GREEN, GREEN, ORANGE, GREEN]),
  fewHosts: () => crowd([GREY, GREY, ORANGE, GREY, GREY, GREY, GREY, GREY, GREY, GREY, GREY, ORANGE]),
  spreadStops: () => person(-24, 0, ORANGE) + virus(4, -14, 0.5) + L(12, -24, 12, 24, RED, 3) + person(32, 0, GREEN),
  othersProtected: () => baby(-14, 4, 1.2) + shield(16, -4, GREEN, 1.1),
  vaccine: () => syringe(-6, 0, 1.2) + virus(28, -16, 0.5, GREY),
  antibodiesMade: () => wbc(-14, 4, 16) + antibody(14, -10, 0.9) + antibody(24, 8, 0.9) + antibody(6, 16, 0.8),
  ready: () => wbc(-10, 2, 18) + brain(20, -10, 0.45),
  realPathogen: () => person(-18, 0) + virus(18, -10, 0.8),
  fastResponse: () => [[-20, -6], [-4, -14], [10, -4], [24, -12], [-12, 10], [8, 12]].map(([a, b]) => antibody(a, b, 0.75)).join("") + tick(28, 14, 7),
  medicines: () => pill(-18, -4, RED, 1) + bottle(18, 0, GREEN, 0.9),
  antibiotics: () => bottle(-14, 0, GREEN) + bacterium(18, -6, 0.6) + cross(18, -6, 7),
  painkillers: () => pill(-6, 0, BLUE, 1.2, -20) + pill(18, 12, BLUE, 0.8, 30),
  antivirals: () => pill(-16, 0, PURPLE, 1) + virus(16, -4, 0.7),
  bacteriaVary: () => [[-24, -8, GREEN], [0, -12, GREEN], [24, -6, RED], [-14, 10, GREEN], [12, 12, GREEN]].map(([a, b, c], i) => bacterium(a, b, 0.6, c, i * 20)).join(""),
  antibioticUsed: () => bottle(-22, 0, GREEN, 0.8) + bacterium(8, -10, 0.55) + cross(8, -10, 6) + bacterium(26, 10, 0.55, RED),
  survivorsReproduce: () => [[-20, -8], [0, -12], [20, -6], [-10, 10], [12, 12]].map(([a, b], i) => bacterium(a, b, 0.6, RED, i * 30)).join(""),
  resistantStrain: () => [[-24, -10], [-6, -14], [12, -10], [28, -6], [-16, 8], [2, 10], [22, 12]].map(([a, b], i) => bacterium(a, b, 0.5, RED, i * 25)).join(""),
  randomSplit: () => crowd([BLUE, PINK, BLUE, PINK, BLUE, PINK, PINK, BLUE, PINK, BLUE, PINK, BLUE]),
  drugGroup: () => person(-16, 2, BLUE, 0.9) + pill(18, -4, RED, 1),
  placeboGroup: () => person(-16, 2, PINK, 0.9) + pill(18, -4, GREY, 1),
  drugSources: () => flower(-20, -4, 0.9) + tree(16, -4, 0.7),
  foxglove: () => L(0, 30, 0, -26, GREEN, 2.2) + [-20, -10, 0, 10].map((b, i) => P(`M0 ${b} Q${i % 2 ? 14 : -14} ${b + 2} ${i % 2 ? 12 : -12} ${b + 10} Q${i % 2 ? 6 : -6} ${b + 10} 0 ${b + 4}`, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1.1 })).join(""),
  willow: () => tree(0, -4, 1),
  penicillium: () => dish(0, 8, 32, fungus(-8, 0, 0.6) + E(14, 6, 8, 3, { fill: WHITE, stroke: C.soft, w: 1, dash: "2 2" })),
  newDrug: () => flask(-12, 0, C.a5) + pill(20, 10, RED, 0.8),
  cellsTissues: () => dish(0, 6, 30, dots([[-8, 4], [4, 2], [12, 6], [-2, 8]], 3, PINK, 0.6)) + microscope(28, -12, 0.6),
  animals: () => mouse(0, 0, 1.2),
  volunteers: () => person(-20, 0, GREEN) + person(0, 0, BLUE) + person(20, 0, PINK),
  patients: () => bed(0, 0, 1),
  approved: () => stamp(0, 0, 1.2),
  attachDrug: () => antibody(-12, 6, 1.4) + E(-12, -14, 6, 6, { fill: RED, op: 0.6, stroke: C.ink, w: 1.2 }) + AR(20, -14, 2, -14, C.soft, 1.4),
  injectBlood: () => syringe(-14, -6, 1) + vessel(10, 16, 80),
  bindsCancer: () => E(0, 4, 22, 18, { fill: GREY, op: 0.35, stroke: C.ink, w: 1.4 }) + antibody(-16, -20, 0.8) + antibody(12, -20, 0.8) + E(-16, -28, 3.5, 3.5, { fill: RED, op: 0.7, stroke: "none", w: 0 }) + E(12, -28, 3.5, 3.5, { fill: RED, op: 0.7, stroke: "none", w: 0 }),
  drugActs: () => E(-14, 4, 16, 14, { fill: GREY, op: 0.3, stroke: C.ink, w: 1.3, dash: "4 3" }) + cross(-14, 4, 8) + cell(22, 4, 14, PINK) + tick(22, -18, 6),
  injectMouse: () => mouse(-6, 4, 1.1) + syringe(26, -14, 0.7),
  lymphocytes: () => wbc(-14, 2, 16) + antibody(14, -6, 0.8) + antibody(22, 10, 0.8),
  fuse: () => wbc(-18, 0, 14) + E(18, 0, 16, 14, { fill: GREY, op: 0.35, stroke: C.ink, w: 1.4 }) + AR(-4, 0, 4, 0, C.ink, 1.4),
  hybridoma: () => E(-4, 0, 22, 17, { fill: C.a3, op: 0.25, stroke: C.a3, w: 1.6 }) + E(-8, 0, 6, 5, { fill: PURPLE, op: 0.5, stroke: "none", w: 0 }) + antibody(28, -6, 0.7),
  clone: () => [[-24, -6], [0, -10], [24, -6], [-12, 12], [12, 12]].map(([a, b]) => E(a, b, 10, 8, { fill: C.a3, op: 0.25, stroke: C.a3, w: 1.3 })).join(""),
  collect: () => tube(-8, 0, BLUE, 1) + antibody(20, -4, 0.9),
  mabs: () => antibody(-16, 4, 1.2) + antibody(14, 4, 1.2) + E(-16, -16, 4, 4, { fill: C.a4, op: 0.7, stroke: "none", w: 0 }) + E(14, -16, 4, 4, { fill: C.a4, op: 0.7, stroke: "none", w: 0 }),
  pregnancyTest: () => kit(0, 0, 1.1),
  labTests: () => tube(-14, 0, RED, 1) + tube(10, 0, YELLOW, 1, 0.4),
  research: () => microscope(-12, 0, 0.9) + E(24, -4, 10, 10, { fill: GREEN, op: 0.4, stroke: GREEN, w: 1.4 }),
  treatCancer: () => antibody(-6, 6, 1.3) + E(-6, -12, 5, 5, { fill: RED, op: 0.7, stroke: C.ink, w: 1 }) + E(22, 2, 12, 10, { fill: GREY, op: 0.35, stroke: C.ink, w: 1.3 }),
  ionDeficiency: () => plant(0, -4, 1.1, { leaf: YELLOW, h: 26 }),
  nitrate: () => plant(-20, -2, 0.9, { h: 34 }) + plant(22, 6, 0.75, { h: 16 }),
  magnesium: () => plant(0, -4, 1.1, { leaf: YELLOW, h: 30 }),
  identify: () => leafShape(-10, 0, 1, LEAF, -10) + E(20, -8, 12, 12, { fill: WHITE, op: 0.3, stroke: C.ink, w: 2 }) + L(28, 0, 38, 12, C.ink, 3),
  manual: () => book(-14, 0, 0.85) + laptop(22, 2, 0.7),
  laboratory: () => microscope(-14, 0, 0.9) + tube(18, 0, LEAF, 0.9),
  testKit: () => kit(0, 4, 1) + leafShape(-20, -18, 0.4, LEAF, 0),
  moreSigns: () => plant(0, -4, 1.1, { leaf: YELLOW, droop: 6 }) + insect(14, -12, 0.8),
  malformed: () => R(-14, 18, 28, 14, { fill: BROWN, op: 0.45, stroke: BROWN, w: 1.3 }, 2) + P("M0 18 Q-14 4 4 -6 Q18 -14 2 -26", { stroke: GREEN, w: 2.4 }) + leafShape(8, -10, 0.5, LEAF, 140) + leafShape(4, -26, 0.4, LEAF, -60),
  discolour: () => leafShape(-12, 0, 0.9, YELLOW, -20) + leafShape(16, 4, 0.8, BROWN, 30),
  pests: () => leafShape(0, 4, 1.2, LEAF, -10) + insect(-10, 0, 1) + insect(8, 6, 1) + insect(16, -4, 0.9),
  signs: () => plant(0, -4, 1.1, { spots: 2, leaf: YELLOW }) + E(26, -14, 9, 9, { fill: WHITE, op: 0.3, stroke: C.ink, w: 1.8 }),
  stunted: () => plant(-20, -2, 0.9, { h: 34 }) + plant(22, 8, 0.7, { h: 14 }),
  spots: () => leafShape(0, 0, 1.3, LEAF, -15) + `<g transform="rotate(-15)">${dots([[-12, 0], [4, 5], [12, -3]], 3, BROWN, 0.85)}</g>`,
  rot: () => P("M-26 10 Q-28 -14 -6 -16 Q20 -18 26 0 Q28 16 4 18 Q-22 20 -26 10 Z", { fill: YELLOW, op: 0.45, stroke: "#a16207", w: 1.4 }) + P("M2 -4 Q14 -10 20 2 Q18 14 6 12 Q-4 6 2 -4 Z", { fill: BROWN, op: 0.6, stroke: BROWN, w: 1 }),
  growths: () => L(-30, 14, 30, -8, BROWN, 6) + E(2, 2, 10, 8, { fill: BROWN, op: 0.5, stroke: BROWN, w: 1.4 }),
  mechanical: () => thorns(0, 0, 1),
  thornsHairs: () => thorns(0, 4, 1),
  drooping: () => L(-30, 16, 30, 16, GREEN, 2.4) + [-20, -4, 12].map((a) => leafShape(a, 22, 0.35, LEAF, 80)).join("") + hand(26, -14, 0.7),
  mimicry: () => butterfly(0, 0, 1.2),
  physicalBarriers: () => plantCell(0, 0, 1) + bacterium(-28, -26, 0.5) + cross(-28, -26, 6),
  cellWalls: () => plantCell(0, 0, 1.1),
  waxyCuticle: () => cuticle(0, 4, 1),
  bark: () => tree(0, -4, 1),
  plantDefences: () => plant(0, -4, 1.2) + shield(26, -12, GREEN, 0.8),
  physical: () => plantCell(-6, 0, 0.9) + shield(28, -14, GREEN, 0.6),
  chemical: () => poison(0, 0, 1),
  // 4.5 homeostasis and response
  stimulus: () => flame(-8, 0, 1.3) + P("M10 -10 Q16 -14 22 -10 M10 0 Q18 -4 26 0 M10 10 Q16 6 22 10", { stroke: ORANGE, w: 1.4 }),
  receptor: () => skin(0, 0, 0.9) + E(0, 10, 5, 4, { fill: C.a3, op: 0.6, stroke: C.ink, w: 1 }) + impulse(14, -12),
  coordination: () => brain(0, -4, 1),
  effector: () => muscleArm(0, 0, 1),
  response: () => hand(-14, 0, 1) + AR(6, 0, 34, 0, C.ink, 2) + flame(-32, 6, 0.6),
  homeostasis: () => gauge(0, 6, 0, 1.3),
  bloodGlucose: () => vessel(0, 6, 90) + glucose(-20, 4, 0.9) + glucose(4, 8, 0.9) + glucose(26, 4, 0.9),
  bodyTemp: () => thermometer(0, -2, 0.6, 1),
  waterLevels: () => drop(-14, 0, BLUE, 1.4) + drop(14, 6, BLUE, 1),
  levelChanges: () => gauge(0, 6, 0.9, 1.2),
  receptorsDetect: () => eyeBall(-18, -4, 5, 0.6) + skin(14, 8, 0.45) + impulse(22, -12),
  effectorsAct: () => muscleArm(-6, 0, 0.9) + R(18, -16, 18, 24, { fill: PINK, op: 0.25, stroke: PINK, w: 1.3 }, 6),
  backToOptimum: () => gauge(0, 6, 0, 1.2) + tick(28, -16, 7),
  coordinator: () => brain(0, -6, 0.9) + P("M4 22 L4 36", { stroke: PINK, w: 4 }),
  responses: () => person(0, 0, BLUE, 1.1),
  reflex: () => hand(-16, 0, 0.9) + flame(-36, 8, 0.5) + AR(2, 0, 32, 0, ORANGE, 2.2) + clock(28, -22, 0.5),
  conscious: () => person(-14, 0) + cloud(20, -18, GREY, 0.6),
  brainMapping: () => brain(0, 0, 1.3) + E(-10, -8, 6, 6, { fill: YELLOW, op: 0.6, stroke: "none", w: 0 }) + E(12, -2, 5, 5, { fill: C.a1, op: 0.5, stroke: "none", w: 0 }),
  brainDamage: () => brain(0, 0, 1.1) + P("M8 -20 L2 -8 L10 -6 L4 6", { stroke: RED, w: 2.4 }),
  stimulation: () => brain(-6, 0, 1.1) + L(28, -24, 8, -10, C.ink, 2) + impulse(30, -28, YELLOW),
  mriScan: () => mri(0, 0, 1),
  neurones: () => neurone(0, -10, 0.9) + neurone(6, 14, 0.7),
  network: () => [[-24, -10], [0, -16], [24, -8], [-12, 12], [14, 14]].map(([a, b]) => E(a, b, 5, 5, { fill: C.a3, op: 0.4, stroke: C.a3, w: 1.2 })).join("") + P("M-24 -10 L0 -16 L24 -8 L14 14 L-12 12 Z M-24 -10 L14 14 M0 -16 L-12 12 M24 -8 L-12 12", { stroke: C.a3, w: 1.1 }),
  regions: () => brain(0, 0, 1.2) + P("M-10 -24 Q-6 -2 -18 10", { stroke: C.ink, w: 1, dash: "3 2" }) + P("M10 -22 Q4 0 18 10", { stroke: C.ink, w: 1, dash: "3 2" }),
  behaviour: () => person(-18, 0, BLUE) + book(18, 0, 0.6),
  irisAdjusts: () => eyeBall(0, 0, 7, 1.3),
  dimLight: () => eyeBall(0, 4, 10, 1.15) + E(-30, -22, 6, 6, { fill: C.ink, op: 0.5, stroke: "none", w: 0 }),
  brightLight: () => eyeBall(0, 4, 3.5, 1.15) + sun(-32, -20, 0.6),
  correctSight: () => spectacles(0, 0, 1.4),
  spectacles: () => spectacles(0, 0, 1.4),
  contactLenses: () => contactLens(0, 0, 1.2),
  laserSurgery: () => laser(0, 4, 1.1),
  replacementLens: () => eyeBall(-14, 4, 6, 0.9) + E(24, -4, 5, 11, { fill: BLUE, op: 0.25, stroke: BLUE, w: 1.4 }),
  sightDefects: () => eyeBall(0, 0, 6, 1.2) + P("M-38 -14 L-30 -14 M-38 -6 L-30 -6", { stroke: C.soft, w: 1.4, dash: "2 2" }),
  myopia: () => E(4, 0, 30, 22, { fill: WHITE, stroke: C.ink, w: 1.5 }) + P("M-36 -10 L-24 -10 L22 0 M-36 10 L-24 10 L22 0", { stroke: ORANGE, w: 1.4 }) + E(22, 0, 3, 3, { fill: ORANGE, stroke: "none", w: 0 }) + E(-24, 0, 4, 12, { fill: BLUE, op: 0.25, stroke: BLUE, w: 1.2 }),
  hyperopia: () => E(0, 0, 22, 22, { fill: WHITE, stroke: C.ink, w: 1.5 }) + P("M-36 -10 L-18 -10 L36 4 M-36 10 L-18 10 L36 -4", { stroke: ORANGE, w: 1.4 }) + E(-18, 0, 4, 12, { fill: BLUE, op: 0.25, stroke: BLUE, w: 1.2 }),
  tempFeedback: () => thermometer(0, 0, 0.9, 1),
  tempReceptors: () => brain(-16, -4, 0.6) + skin(18, 8, 0.45),
  thermoCentre: () => brain(0, -2, 1.1) + E(-2, -2, 5, 5, { fill: RED, op: 0.6, stroke: "none", w: 0 }),
  tempEffectors: () => vessel(-8, -14, 60, RED, 0.8) + drop(22, 10, BLUE, 0.8) + muscleArm(-14, 14, 0.5),
  bodyTemperature: () => person(-14, 0) + thermometer(20, -2, 0.55, 0.9),
  tooHot: () => thermometer(-24, -2, 0.95, 0.8) + vessel(14, -12, 46, RED, 0.9) + drop(4, 14, BLUE, 0.7) + drop(22, 18, BLUE, 0.6),
  tooCold: () => thermometer(-24, -2, 0.2, 0.8) + vessel(14, -12, 46, RED, 0.6) + snow(16, 14, 0.7),
  gland: () => E(-8, 4, 18, 14, { fill: PURPLE, op: 0.3, stroke: PURPLE, w: 1.6 }) + hormone(24, -14, PURPLE, 0.8) + AR(8, -4, 14, -9, C.ink, 1.2),
  bloodstream: () => vessel(0, 2, 100) + hormone(-20, 0, PURPLE, 0.7) + hormone(16, 4, PURPLE, 0.7),
  targetOrgan: () => kidney(-4, 0, 1.3) + hormone(-30, -14, PURPLE, 0.7) + AR(-22, -10, -14, -4, C.soft, 1.2),
  effect: () => kidney(-6, 0, 1.2) + P("M14 -14 L22 -20 M16 0 L26 0 M14 14 L22 20", { stroke: GREEN, w: 2 }),
  pituitary: () => brain(0, -4, 1) + E(4, 10, 4.5, 4.5, { fill: ORANGE, stroke: C.ink, w: 1.2 }),
  thyroid: () => P("M-14 -6 Q-20 6 -12 14 Q-4 16 0 8 Q4 16 12 14 Q20 6 14 -6 Q8 -8 0 2 Q-8 -8 -14 -6 Z", { fill: C.a3, op: 0.45, stroke: C.ink, w: 1.4 }) + L(0, -24, 0, 22, GREY, 5),
  adrenal: () => kidney(0, 8, 1.1) + P("M-10 -10 L-4 -18 L4 -16 L8 -8 Z", { fill: PURPLE, op: 0.45, stroke: PURPLE, w: 1.2 }),
  gonads: () => ovary(-18, 0, 0.9) + testes(20, 2, 0.9),
  twoSystems: () => neurone(-10, -10, 0.7) + vessel(4, 14, 70) + hormone(4, 14, PURPLE, 0.7),
  nervousSystem: () => neurone(0, 0, 1.1) + impulse(4, -12),
  endocrineSystem: () => vessel(0, 4, 90) + hormone(-20, 2, PURPLE, 0.7) + hormone(10, 6, PURPLE, 0.7) + clock(26, -20, 0.6),
  glucoseRises: () => plate(-16, 4, 0.8) + glucose(18, -2, 1) + AR(30, 10, 30, -16, RED, 1.8),
  insulinReleased: () => pancreas(-8, 4, 0.9) + hormone(22, -16, C.a1, 1, "insulin"),
  glucoseIntoCells: () => cell(-8, 2, 22, PINK) + glucose(26, -10, 0.8) + AR(18, -6, 8, -2, C.ink, 1.2) + glycogen(-8, 2),
  backToNormal: () => gauge(0, 6, 0, 1.2),
  pancreas: () => pancreas(0, 0, 1.4),
  insulinHigh: () => glucose(-24, -10) + glucose(-14, -16) + glucose(-20, 2) + AR(-4, -6, 10, -6, C.ink, 1.4) + glycogen(26, -4),
  glucagonLow: () => liver(-8, 0, 0.9) + AR(18, -2, 30, -2, C.ink, 1.4) + glucose(36, -2, 0.8),
  treatment: () => syringe(-14, 0, 1) + E(22, 0, 10, 12, { fill: RED, op: 0.5, stroke: C.ink, w: 1.3 }),
  type1Treat: () => syringe(-6, 4, 1.2) + hormone(24, -16, C.a1, 1, "insulin"),
  type2Treat: () => E(-16, 2, 12, 12, { fill: RED, op: 0.55, stroke: C.ink, w: 1.3 }) + L(-16, -10, -14, -16, GREEN, 2) + person(20, 0, GREEN, 0.9),
  diabetes: () => vessel(0, 4, 96) + glucose(-30, 2, 0.8) + glucose(-12, 6, 0.8) + glucose(6, 0, 0.8) + glucose(22, 6, 0.8) + glucose(36, 0, 0.7),
  type1: () => pancreas(-8, 6, 1) + hormone(22, -14, C.a1, 1, "insulin") + cross(22, -14, 10),
  type2: () => cell(-10, 4, 20, PINK) + hormone(24, -16, C.a1, 1, "insulin") + L(18, -8, 10, -2, RED, 2, "3 2") + cross(14, -5, 5),
  filtration: () => vessel(0, -14, 96) + AR(-20, -2, -20, 20, BLUE, 1.6) + AR(10, -2, 10, 20, BLUE, 1.6) + dots([[-26, 26], [-14, 28], [4, 26], [16, 28]], 2.6, BLUE, 0.6),
  reabsorption: () => vessel(0, -14, 96) + AR(-14, 22, -14, 0, GREEN, 1.6) + AR(14, 22, 14, 0, GREEN, 1.6) + glucose(-14, 26, 0.6) + drop(14, 28, BLUE, 0.5),
  urine: () => flask(0, 0, YELLOW, 1),
  waterLost: () => person(0, 0, BLUE) + drop(-26, -8, BLUE, 0.7) + drop(24, 10, BLUE, 0.7),
  lungs: () => lungs(0, 0, 1.2),
  sweat: () => skin(0, 6, 0.9) + drop(-14, -12, BLUE, 0.7) + drop(10, -16, BLUE, 0.6),
  kidneys: () => kidneys(0, 0, 1.3),
  concentrated: () => vessel(0, 4, 96) + dots([[-34, 2], [-26, 6], [-18, 0], [-8, 4], [2, 8], [10, 0], [20, 4], [30, 6]], 2.6, C.ink, 0.65),
  adhReleased: () => brain(-12, -4, 0.85) + E(-10, 8, 4, 4, { fill: ORANGE, stroke: C.ink, w: 1.1 }) + hormone(22, 16, ORANGE, 1, "ADH"),
  moreWater: () => R(-36, -6, 72, 14, { fill: YELLOW, op: 0.25, stroke: "#a16207", w: 1.4 }, 7) + AR(-14, -6, -14, -24, BLUE, 1.6) + AR(10, -6, 10, -24, BLUE, 1.6) + drop(-14, -30, BLUE, 0.4) + drop(10, -30, BLUE, 0.4),
  lessAdh: () => gauge(0, 6, 0, 1.1),
  aminoAcids: () => aminoChain(0, 0, 5),
  deamination: () => liver(0, 0, 1.2) + aminoChain(0, -26, 3),
  ammonia: () => flask(0, 0, C.a1, 1) + P("M-5 6 L5 16 M5 6 L-5 16", { stroke: RED, w: 2 }),
  urea: () => molecule(-8, 0, C.a4, 1.4) + kidney(24, 4, 0.8),
  kidneyFailure: () => kidneys(0, 0, 1.2) + cross(0, 0, 10),
  dialysis: () => machine(-8, 0, 1),
  transplant: () => kidney(-14, 0, 1.2) + cooler(22, 4, 0.7),
  menstrualCycle: () => uterus(0, 0, 4, 0.9),
  fsh: () => ovary(-8, 4, 1.2) + egg(-8, 4, 5) + hormone(22, -16, PURPLE, 1, "FSH"),
  lh: () => ovary(-14, 6, 1.1, true) + hormone(18, -18, C.a2, 1, "LH"),
  oestrogen: () => uterus(0, 0, 6, 0.85),
  progesterone: () => uterus(0, 0, 8, 0.85) + tick(30, -24, 6),
  menstruation: () => uterus(0, 0, 2, 0.85) + drop(0, 26, RED, 0.5),
  liningBuilds: () => uterus(0, 0, 6, 0.85),
  ovulation: () => ovary(-6, 0, 1.2, true),
  liningMaintained: () => uterus(0, 0, 8, 0.85),
  puberty: () => person(-14, 2, BLUE, 0.8) + AR(-2, 0, 8, 0, C.soft, 1.4) + person(22, 0, BLUE, 1.05),
  testosterone: () => testes(-14, 4, 1) + sperm(16, -8, 0) + sperm(20, 6, 10),
  oestrogenOv: () => ovary(0, 0, 1.4),
  otherHormones: () => ovary(-16, 6, 0.9) + brain(18, -8, 0.6) + E(20, 2, 3, 3, { fill: ORANGE, stroke: C.ink, w: 1 }),
  highOestrogen: () => hormone(-22, 0, PINK, 1, "oestr.") + AR(-4, 0, 10, 0, C.ink, 1.6) + hormone(26, -10, C.a2, 1, "LH") + hormone(26, 10, C.a2, 1, "LH"),
  progInhibits: () => hormone(-24, 0, C.a4, 1, "prog.") + L(-8, 0, 8, 0, RED, 2.4) + L(8, -14, 8, 14, RED, 2.4) + hormone(28, -9, PURPLE, 1, "FSH") + hormone(28, 9, C.a2, 1, "LH"),
  lhSurge: () => P("M-36 18 L-12 18 Q0 18 2 -20 Q4 18 16 18 L36 18", { stroke: C.a2, w: 2.4 }) + ovary(24, -10, 0.6, true),
  progFalls: () => uterus(0, 0, 3, 0.85) + AR(30, -22, 30, -2, RED, 1.8),
  hormonalMethods: () => pillPack(-10, 0, 0.9) + ovary(26, -6, 0.6) + cross(26, -6, 6),
  oralContraceptive: () => pillPack(0, 0, 1.1),
  injectionImplant: () => implant(0, 6, 0.9) + syringe(-14, -18, 0.6),
  nonHormonal: () => condom(-16, 0, 0.9) + iud(16, -2, 0.9),
  barrier: () => condom(0, 0, 1.2) + sperm(-30, -10, 0) + cross(-24, -10, 6),
  iud: () => uterus(0, 0, 4, 0.8) + iud(0, 4, 0.5),
  spermicide: () => spermicide(0, -4, 1),
  sterilisation: () => scissors(-10, 0, 1) + P("M8 -10 Q20 -4 34 -10 M8 10 Q20 4 34 10", { stroke: PINK, w: 3 }) + L(22, -16, 22, 16, RED, 2.4, "3 2"),
  fertilityDrug: () => syringe(-12, 2, 1) + hormone(22, -10, PURPLE, 1, "FSH") + hormone(24, 10, C.a2, 1, "LH"),
  eggsMature: () => ovary(-8, 0, 1.3, true),
  pregnancy: () => uterus(0, -2, 5, 0.8) + embryo(0, 14, 0.5),
  drawbacks: () => cloud(0, 0, GREY, 1.1),
  stressful: () => person(-10, 2, ORANGE) + cloud(18, -20, GREY, 0.55) + P("M14 -14 L12 -6 M20 -14 L22 -6", { stroke: BLUE, w: 1.4 }),
  lowSuccess: () => pie(0, 0, 0.25, GREEN, 1.3),
  multipleBirths: () => baby(-14, 4, 1.1) + baby(14, 4, 1.1),
  hormonesGiven: () => syringe(-14, 4, 0.9) + hormone(20, -14, PURPLE, 0.9, "FSH") + hormone(22, 2, C.a2, 0.9, "LH") + ovary(22, 20, 0.5),
  eggsCollected: () => ovary(-18, 0, 0.9) + L(-4, -2, 20, -14, C.ink, 1.6) + dish(22, 12, 18, egg(16, 10, 3.5) + egg(26, 12, 3.5)),
  fertilised: () => dish(0, 10, 32, "") + egg(0, 4, 10) + sperm(-20, -10, 30) + sperm(18, -12, 150),
  embryosDevelop: () => dish(0, 10, 32, "") + embryo(-10, 4, 0.55) + embryo(12, 4, 0.55),
  inserted: () => uterus(0, -2, 6, 0.8) + L(0, 40, 0, 18, C.ink, 2) + embryo(0, 14, 0.35),
  adrenaline: () => kidney(-8, 8, 1.1) + P("M-18 -10 L-12 -18 L-4 -16 L0 -8 Z", { fill: PURPLE, op: 0.45, stroke: PURPLE, w: 1.2 }) + hormone(24, -14, RED, 1, "adren."),
  heartRate: () => heart(-14, 0, 1.4) + P("M8 0 L14 0 L18 -12 L22 10 L26 0 L36 0", { stroke: RED, w: 1.8 }),
  oxygenGlucose: () => muscleArm(-14, 6, 0.7) + brain(22, -6, 0.5) + glucose(6, -20, 0.7) + E(-6, -18, 4, 4, { fill: C.a1, op: 0.6, stroke: "none", w: 0 }),
  thyroxineLow: () => gauge(0, 6, -0.9, 1.1),
  tshReleased: () => brain(-12, -4, 0.85) + E(-10, 8, 4, 4, { fill: ORANGE, stroke: C.ink, w: 1.1 }) + hormone(22, 16, C.a5, 1, "TSH"),
  thyroxineReleased: () => G(-10, 4, P("M-14 -6 Q-20 6 -12 14 Q-4 16 0 8 Q4 16 12 14 Q20 6 14 -6 Q8 -8 0 2 Q-8 -8 -14 -6 Z", { fill: C.a3, op: 0.45, stroke: C.ink, w: 1.4 })) + hormone(24, -14, C.a3, 1, "thyrox."),
  plantHormones: () => seedling(0, 0, 1.2, 12),
  auxin: () => seedling(-4, 2, 1.1, 16) + sun(30, -20, 0.5),
  gibberellins: () => germSeed(0, 0, 1.2),
  ethene: () => banana(0, 0, true, 1.1),
  auxins: () => seedling(0, 0, 1.2, 0),
  weedKillers: () => weeds(0, 4, 1) + spray(26, -14, GREEN, 0.6),
  rootingPowder: () => cutting(-10, 0, 1) + powder(24, 4, 0.8),
  tissueCulture: () => jar(0, 0, seedling(0, 4, 0.55, 0), 1),
  pickedUnripe: () => banana(-8, 0, false, 1) + scissors(26, -10, 0.6),
  storedTransported: () => truck(0, 0, 1),
  etheneAdded: () => gasCan(-14, 0, 1) + banana(18, 8, false, 0.6),
  ripeForSale: () => shop(-14, 0, 0.8) + banana(24, 10, true, 0.6),
  gibberellinsUse: () => germSeed(-14, 0, 0.9) + grapes(18, 0, 0.8),
  endDormancy: () => seed(-20, 6, 1.2) + AR(-6, 4, 6, 4, C.soft, 1.4) + germSeed(22, 0, 0.9),
  promoteFlowering: () => flower(-12, -6, 1) + flower(14, -2, 0.85),
  biggerFruit: () => grapes(-16, -4, 0.7, 4) + grapes(18, -6, 0.95, 6),
  // 4.8 key ideas
  dnaGene: () => helix(0, 0, 1.2) + R(-10, -16, 20, 32, { fill: YELLOW, op: 0.25, stroke: "#a16207", w: 1.4, dash: "3 2" }, 3),
  aminoOrder: () => aminoChain(0, 0, 6),
  proteinFold: () => P("M-30 10 Q-30 -14 -10 -14 Q8 -14 6 2 Q4 14 -10 10 Q-20 6 -12 -2 M6 2 Q20 -20 30 -4 Q38 12 20 14", { stroke: C.a3, w: 5, so: 0.75 }),
  enzymeFit: () => enzyme(-6, 0, 1.2, 0) + G(30, 0, P("M-14 -10 L-20 -2 L-14 6 L4 6 L4 -10 Z", { fill: ORANGE, op: 0.5, stroke: ORANGE, w: 1.4 })) + AR(42, -18, 28, -12, C.soft, 1.4),
  cellGroup: () => cell(-14, -6, 15) + cell(14, 6, 15, BLUE),
  tissueGrid: () => tissue(0, 0, 1.2),
  organ: () => stomach(0, 0, 1.25),
  organSystem: () => G(0, 0, bodyIcon(stomach(0, -4, 0.45) + liver(-4, -12, 0.3) + P("M-6 6 Q-12 14 0 16 Q12 18 8 26", { stroke: PINK, w: 2 })), 1),
  organism: () => person(0, 6, BLUE, 1.3),
  exchangeTop: () => villi(-24, 0, 0.8) + lungs(30, 0, 0.8),
  smallIntestine: () => villi(0, 0, 1.2),
  gills: () => fish(0, 0, 1.4),
  rootLeaf: () => roots(-22, -4, 1) + leafShape(24, 0, 0.8),
  sunLight: () => sun(0, 0, 1.3) + AR(18, 16, 34, 30, YELLOW, 1.8),
  co2Water: () => atomsCO2(-18, -6, 1.3) + water(18, 4, 1.4),
  glucoseMade: () => leafShape(-16, 6, 0.9) + glucose(26, -4, 1.4),
  oxygenOut: () => leafShape(-20, 6, 0.9) + o2(14, -10, 1.2) + o2(30, 6, 1.2),
  respCell: () => cell(0, 0, 24) + flame(30, -10, 0.7),
  buildMolecules: () => aminoChain(-6, -8, 4) + AR(-6, 4, -6, 16, C.ink, 1.6) + P("M-34 22 Q-20 10 -6 22 Q8 34 22 22", { stroke: C.a3, w: 4.5, so: 0.75 }),
  moveMuscle: () => muscleArm(0, 0, 1.1),
  keepWarm: () => person(-10, 6, BLUE, 1.1) + thermometer(24, 0, 0.7, 0.8),
  co2Air: () => cloud(0, -4, GREY, 1.2) + atomsCO2(-10, -6) + atomsCO2(12, -4),
  plantFix: () => plant(-8, -6, 1.1) + sun(30, -18, 0.7) + atomsCO2(30, 14),
  feeding: () => plant(-28, -6, 0.8) + AR(-12, 4, 2, 4, C.ink, 1.6) + mouse(26, 6, 0.9),
  respReturn: () => mouse(-20, 10, 0.8) + bacterium(18, 12, 0.6, GREEN) + atomsCO2(-20, -18) + atomsCO2(18, -14) + AR(-20, -2, -20, -12, C.soft, 1.3) + AR(18, 2, 18, -8, C.soft, 1.3),
  phenotypeTop: () => person(-14, 4, BLUE, 0.9) + person(14, 2, C.a3, 1),
  genome: () => helix(0, 0, 1.3),
  environment: () => sun(-28, -10, 0.7) + plant(0, -4, 0.9) + water(28, 8, 1.2),
  beetlesVary: () => beetles([GREEN, BROWN, GREEN, GREEN, BROWN, GREEN], [[-30, -10], [-10, -14], [10, -10], [30, -12], [-20, 12], [20, 12]]),
  beetlesSelected: () => R(-44, -24, 88, 48, { fill: BROWN, op: 0.15, stroke: "none", w: 0 }, 6) + beetles([BROWN, BROWN, BROWN], [[-24, -6], [4, 8], [28, -4]]) + beetle(-6, -14, GREEN, 0.85) + cross(-6, -14, 7),
  beetlesBreed: () => beetle(-26, 0, BROWN) + beetle(-8, 0, BROWN) + AR(4, 0, 18, 0, C.ink, 1.6) + beetles([BROWN], [[30, -12], [40, 4], [26, 12]]),
  beetlesAfter: () => beetles([BROWN, BROWN, BROWN, BROWN, GREEN, BROWN], [[-30, -10], [-10, -14], [10, -10], [30, -12], [-20, 12], [20, 12]]),
  evoTree: () => branchTree(0, 0, 1.1),
  ancestor: () => branchTree(0, 0, 1.1, true),
  classData: () => book(-16, 0, 0.8) + beetle(26, -4, GREEN, 1.2),
  fossilIcon: () => fossil(0, 0, 1.2),
};

// ------------------------------------------------------------------ the three layouts
const PW = 190, PH = 160, GAP = 12, X0 = 6, Y0 = 6;
const panelBox = (x, y, w, h, tone) => R(x, y, w, h, { fill: C.panel, stroke: tone || C.soft, w: 1.2 }, 10);
const numBadge = (x, y, n) => E(x + 15, y + 15, 10, 10, { fill: WHITE, stroke: C.ink, w: 1.3 });
const wrapNote = (note) => note; // notes are kept short in the data, so they fit one line under the name

// draws panel i (name, function, picture, note) with its top-left corner at (x, y); returns the svg, marker and texts
function drawPanel(p, x, y, w, h, n, ctx) {
  const [name, fn, pic, note] = p, cx = x + w / 2, area = h - (note ? 46 : 32), k = Math.min(1.3, area / 78), iy = y + area / 2 + 3;
  if (!ICON[pic]) throw new Error(`no picture "${pic}"`);
  let s = panelBox(x, y, w, h) + part(name, fn, G(cx, iy, ICON[pic](), k));
  const t = [];
  if (n) { s += numBadge(x, y, n); t.push([x + 15, y + 15.5, String(n), { size: 11, weight: 700 }]); }
  if (note) t.push([cx, y + h - 13, wrapNote(note), { size: 10, fill: C.soft }]);
  ctx.centres.push([cx, y + h / 2]);
  return { s, m: [name, cx, y + h - (note ? 31 : 20), "T"], t };
}

// steps: two to a row, numbered, with an arrow between the two panels of a row and a bent arrow down to the next row
function steps(panels) {
  const rows = Math.ceil(panels.length / 2), w = 2 * X0 + 2 * PW + GAP + 8, h = 2 * Y0 + rows * PH + (rows - 1) * (GAP + 14);
  return {
    w, h,
    layout: "steps", count: panels.length,
    geometry() {
      const ctx = { centres: [], arrows: [] }; let s = ""; const m = [], t = [];
      panels.forEach((p, i) => {
        const row = Math.floor(i / 2), col = i % 2, last = i === panels.length - 1 && col === 0;
        const x = last ? X0 + (PW + GAP + 8) / 2 : X0 + col * (PW + GAP + 8), y = Y0 + row * (PH + GAP + 14);
        const d = drawPanel(p, x, y, PW, PH, i + 1, ctx); s += d.s; m.push(d.m); t.push(...d.t);
      });
      for (let i = 0; i + 1 < ctx.centres.length; i++) {
        const [ax, ay] = ctx.centres[i], [bx, by] = ctx.centres[i + 1];
        if (Math.abs(ay - by) < 1) { s += AR(ax + PW / 2 - 4, ay, bx - PW / 2 + 4, by, C.ink, 2); }
        else { const yy = ay + PH / 2 + (GAP + 14) / 2; s += P(`M${f1(ax)} ${f1(ay + PH / 2)} L${f1(ax)} ${f1(yy)} L${f1(bx)} ${f1(yy)}`, { stroke: C.ink, w: 2 }) + AR(bx, yy, bx, by - PH / 2 + 2, C.ink, 2); }
        ctx.arrows.push([i, i + 1]);
      }
      return { s, m, t, ctx };
    },
  };
}

// hub: the first panel spans the top; the rest sit below, two to a row, each linked to it by a line
function hub(panels) {
  const kids = panels.slice(1), rows = Math.ceil(kids.length / 2), TOP = 132, w = 2 * X0 + 2 * PW + GAP + 8, h = 2 * Y0 + TOP + 30 + rows * PH + (rows - 1) * GAP;
  return {
    w, h,
    layout: "hub", count: kids.length,
    geometry() {
      const ctx = { centres: [], links: [] }; let s = ""; const m = [], t = [];
      const top = drawPanel(panels[0], X0, Y0, w - 2 * X0, TOP, 0, ctx); s += top.s; m.push(top.m); t.push(...top.t);
      const busY = Y0 + TOP + 15, hubX = w / 2;
      s += L(hubX, Y0 + TOP, hubX, busY, C.ink, 2);
      kids.forEach((p, i) => {
        const row = Math.floor(i / 2), col = i % 2, alone = i === kids.length - 1 && col === 0;
        const x = alone ? X0 + (PW + GAP + 8) / 2 : X0 + col * (PW + GAP + 8), y = Y0 + TOP + 30 + row * (PH + GAP);
        const d = drawPanel(p, x, y, PW, PH, 0, ctx); s += d.s; m.push(d.m); t.push(...d.t);
        const cx = x + PW / 2;
        // a line from the bus to the top of the panel: the first row drops straight down, later rows run down the middle
        if (row === 0) s += L(cx, busY, cx, y, C.ink, 2); else s += P(`M${f1(hubX)} ${f1(busY)} L${f1(hubX)} ${f1(y - GAP / 2)} L${f1(cx)} ${f1(y - GAP / 2)} L${f1(cx)} ${f1(y)}`, { stroke: C.ink, w: 2 });
        ctx.links.push([0, i + 1]);
      });
      const xs = kids.slice(0, 2).map((_, i) => (kids.length === 1 ? w / 2 : X0 + i * (PW + GAP + 8) + PW / 2));
      s += L(Math.min(hubX, ...xs), busY, Math.max(hubX, ...xs), busY, C.ink, 2);
      return { s, m, t, ctx };
    },
  };
}

// cycle: four panels in a square (or five: two, two and one below), arrows going round clockwise and back to the start
function cycle(panels) {
  const n = panels.length, w = 2 * X0 + 2 * PW + 28, gapY = 34, rows = n === 4 ? 2 : 3, h = 2 * Y0 + rows * PH + (rows - 1) * gapY;
  const xL = X0, xR = X0 + PW + 28, yRow = (r) => Y0 + r * (PH + gapY);
  const pos = n === 4 ? [[xL, yRow(0)], [xR, yRow(0)], [xR, yRow(1)], [xL, yRow(1)]] : [[xL, yRow(0)], [xR, yRow(0)], [xR, yRow(1)], [(xL + xR) / 2, yRow(2)], [xL, yRow(1)]];
  return {
    w, h,
    layout: "cycle", count: n,
    geometry() {
      const ctx = { centres: [], arrows: [] }; let s = ""; const m = [], t = [];
      panels.forEach((p, i) => { const d = drawPanel(p, pos[i][0], pos[i][1], PW, PH, i + 1, ctx); s += d.s; m.push(d.m); t.push(...d.t); });
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, [ax, ay] = ctx.centres[i], [bx, by] = ctx.centres[j];
        let a, b;
        if (Math.abs(ay - by) < 1) { const dir = Math.sign(bx - ax); a = [ax + (dir * PW) / 2, ay]; b = [bx - (dir * PW) / 2, by]; }
        else if (Math.abs(ax - bx) < 1) { const dir = Math.sign(by - ay); a = [ax, ay + (dir * PH) / 2]; b = [bx, by - (dir * PH) / 2]; }
        else { const sx = Math.sign(bx - ax), sy = Math.sign(by - ay); a = [ax + (sx * PW) / 4, ay + (sy * PH) / 2]; b = [bx - (sx * PW) / 4, by - (sy * PH) / 2]; }
        s += AR(a[0], a[1], b[0], b[1], C.ink, 2.2);
        ctx.arrows.push([i, j]);
      }
      return { s, m, t, ctx };
    },
  };
}

// one template from a layout and its panels; its facts are read off the drawn geometry
function picture(layout, panels) {
  const L = { steps, hub, cycle }[layout](panels), parts = Object.fromEntries(panels.map(([name, fn]) => [name, fn]));
  return {
    w: L.w, h: L.h, parts,
    facts: {
      // steps: each step's panel is reached from the one before, and read left to right, top to bottom
      inOrder: () => { const { ctx } = L.geometry(); return ctx.arrows.length === panels.length - 1 && ctx.centres.every((c, i) => !i || c[1] > ctx.centres[i - 1][1] || (c[1] === ctx.centres[i - 1][1] && c[0] > ctx.centres[i - 1][0])); },
      // hub: every panel below is joined to the top one
      allLinked: () => { const { ctx } = L.geometry(); return ctx.links.length === panels.length - 1 && ctx.centres.slice(1).every((c) => c[1] > ctx.centres[0][1]); },
      // cycle: one arrow out of every panel, and the last leads back to the first
      closesLoop: () => { const { ctx } = L.geometry(); return ctx.arrows.length === panels.length && ctx.arrows[ctx.arrows.length - 1][1] === 0; },
    },
    draw() { const { s, m, t } = L.geometry(); return { s, m, t }; },
  };
}

// ------------------------------------------------------------------ the diagrams
const D = {
  diseaseSpread: ["hub", [["how pathogens spread", "Pathogens pass from one host to the next.", "spreadHosts", "from one host to the next"], ["direct contact", "Touch, sexual contact, or plant to plant.", "touch", "touch, sex, plant to plant"], ["water", "Dirty water, or rain splashing on plants.", "water", "dirty water, rain splash"], ["air", "Droplets breathed out, or spores on the wind.", "air", "droplets, spores on the wind"]]],
  pathogenTypes: ["hub", [["pathogens", "Microorganisms that cause infectious disease.", "pathogens", "cause infectious disease"], ["viruses", "For example, measles, HIV and TMV.", "virus", "measles, HIV, TMV"], ["bacteria", "For example, Salmonella and gonorrhoea.", "bacteria", "Salmonella, gonorrhoea"], ["protists", "For example, malaria.", "protist", "malaria"], ["fungi", "For example, rose black spot.", "fungus", "rose black spot"]]],
  reducingSpread: ["hub", [["reducing the spread", "Ways to stop a disease passing on.", "pathogens", ""], ["hygiene", "Hand washing and clean water.", "handwash", "hand washing, clean water"], ["isolation", "Keeping infected people apart.", "isolation", "keep the infected apart"], ["controlling vectors", "For example, stopping mosquitoes breeding.", "vector", "e.g. stop mosquitoes breeding"], ["vaccination", "Makes people immune.", "vaccinate", "makes people immune"]]],
  hivAids: ["steps", [["HIV infection", "Spread by sexual contact or body fluids.", "hivInfection", "sexual contact or body fluids"], ["flu-like illness", "The first symptoms.", "fluIll", "at first"], ["immune cells", "Unless drugs control the virus.", "immuneAttacked", "attacked unless drugs control it"], ["AIDS", "Other infections can no longer be fought off.", "aids", "other infections can't be fought"]]],
  tmvEffect: ["steps", [["TMV", "For example, tomato plants.", "tmvInfects", "e.g. tomato plants"], ["mosaic pattern", "Discoloured patches on the leaves.", "mosaic", "discoloured patches"], ["less photosynthesis", "The patches can't photosynthesise well.", "lessPhoto", ""], ["grows less", "Less glucose is made.", "slowGrowth", "less glucose made"]]],
  virusCycle: ["steps", [["virus", "It can't reproduce outside one.", "virusEnters", "enters a cell"], ["reproduce inside cells", "Many new virus particles are made.", "virusCopies", "many new particles"], ["damage", "The cell is damaged or killed.", "virusReleased", "the cell is damaged"], ["infected", "Numbers rise quickly.", "moreCells", "more cells, numbers rise"]]],
  gonorrhoea: ["hub", [["gonorrhoea", "A disease caused by a bacterium.", "gonorrhoea", "caused by a bacterium"], ["spread", "By sexual contact.", "sexualContact", "sexual contact"], ["symptoms", "Thick discharge; pain when urinating.", "symptomsGon", "discharge; pain urinating"], ["control", "Antibiotics; condoms.", "antibioticsCondom", "antibiotics; condoms"]]],
  salmonellaControl: ["hub", [["food poisoning", "Ways to stop food poisoning.", "salmonellaCtl", "stopping Salmonella"], ["vaccinating poultry", "Done in the UK.", "poultryVacc", "done in the UK"], ["cooking food thoroughly", "Heat kills the bacteria.", "cookFood", "heat kills the bacteria"], ["preparing food hygienically", "Clean hands and surfaces.", "cleanPrep", "clean hands and surfaces"]]],
  salmonella: ["steps", [["food poisoning", "Or food prepared unhygienically.", "contaminatedFood", "from contaminated food"], ["multiplying inside the body", "Rapidly, inside the body.", "bacteriaMultiply", "inside the body"], ["toxins", "Released by the bacteria.", "toxins", "released by the bacteria"], ["symptoms", "Fever, cramps, vomiting, diarrhoea.", "salmonellaSymptoms", "fever, cramps, vomiting"]]],
  blackSpotControl: ["hub", [["rose black spot", "Ways to stop the fungus spreading.", "blackSpotTreat", "how it is treated"], ["fungicides", "Chemicals that kill fungi.", "fungicide", "kill fungi"], ["infected leaves", "And destroy them.", "removeLeaves", "removed and destroyed"]]],
  blackSpot: ["steps", [["spreads by water and wind", "By water or wind.", "sporesSpread", "spores carried"], ["black spots", "Purple or black, on the leaves.", "blackSpots", "on the leaves"], ["fall off early", "Early.", "leavesFall", "leaves turn yellow"], ["grows less", "Less photosynthesis.", "slowGrowth", "less photosynthesis"]]],
  malariaControl: ["hub", [["controlling malaria", "Target the vector.", "malariaCtl", "target the vector"], ["stop mosquitoes breeding", "The mosquito is the vector.", "stopBreeding", "of the mosquito"], ["mosquito nets", "Avoid being bitten.", "mosquitoNet", "avoid being bitten"]]],
  malariaCycle: ["cycle", [["mosquito bites", "An infected person.", "mosquitoBites", "an infected person"], ["inside the mosquito", "The protist develops.", "insideMosquito", "the protist develops"], ["bites another person", "The protist is passed on.", "anotherBite", "the protist is passed on"], ["malaria", "Recurrent fever; can be fatal.", "malariaIll", "recurrent fever"]]],
  bodyBarriers: ["hub", [["non-specific defences", "Keep pathogens out of the body.", "barriers", "keep pathogens out"], ["skin", "A continuous barrier.", "skinBarrier", "a barrier"], ["nose", "Mucus traps pathogens.", "nose", "mucus traps them"], ["trachea and bronchi", "Mucus traps pathogens; cilia sweep it up.", "trachea", "mucus and cilia"], ["stomach", "Acid stops pathogens growing.", "stomachAcid", "acid"]]],
  phagocytosis: ["steps", [["phagocytes", "A white blood cell.", "phagoFinds", "white blood cells"], ["engulf pathogens", "Surrounds it with its membrane.", "phagoEngulfs", "surround them"], ["digests it", "With enzymes.", "phagoDigests", "with enzymes"], ["destroy", "The pathogen is broken down.", "destroyed", ""]]],
  whiteCellDefences: ["hub", [["white blood cells", "The immune system.", "wbcs", "the immune system"], ["phagocytosis", "Engulf and digest pathogens.", "phagoEngulfs", "engulf and digest"], ["antibodies", "Specific to one pathogen.", "antibodies", "specific to one pathogen"], ["antitoxins", "Neutralise toxins.", "antitoxins", "neutralise toxins"]]],
  herdImmunity: ["steps", [["large proportion", "A large proportion are immune.", "vaccinatedCrowd", "are vaccinated"], ["few people", "Few people can catch it.", "fewHosts", "it can infect"], ["can't spread far", "It can't pass on far.", "spreadStops", "it can't pass on far"], ["herd immunity", "For example, those too young to be vaccinated.", "othersProtected", "e.g. the very young"]]],
  vaccinationSteps: ["steps", [["vaccine", "A dead or inactive pathogen.", "vaccine", "dead or inactive pathogen"], ["antibodies made", "White blood cells respond.", "antibodiesMade", "white blood cells respond"], ["white blood cells", "The body 'remembers' it.", "ready", "kept, ready to respond"], ["real pathogen", "Later on.", "realPathogen", "enters later"], ["respond quickly", "No illness.", "fastResponse", "no illness"]]],
  medicines: ["hub", [["medicines", "Drugs that treat disease or its symptoms.", "medicines", ""], ["antibiotics", "Kill bacteria; not viruses.", "antibiotics", "kill bacteria, not viruses"], ["painkillers", "Ease symptoms only.", "painkillers", "ease symptoms only"], ["antiviral drugs", "Hard to make safely.", "antivirals", "hard to make safely"]]],
  resistance: ["steps", [["bacteria vary", "A few happen to be resistant.", "bacteriaVary", "a few are resistant"], ["the antibiotic is used", "Kills the non-resistant ones.", "antibioticUsed", "kills the rest"], ["survive and reproduce", "Their offspring are resistant.", "survivorsReproduce", "offspring resistant"], ["resistant strain", "It spreads; the antibiotic fails.", "resistantStrain", "spreads; antibiotic fails"]]],
  doubleBlind: ["hub", [["double blind trial", "Neither they nor the doctors know which group they are in.", "randomSplit", "groups chosen at random"], ["drug group", "Given the new drug.", "drugGroup", "given the new drug"], ["placebo group", "Given a dummy with no drug.", "placeboGroup", "given a dummy"]]],
  drugSources: ["hub", [["where drugs come from", "Extracted from plants and microbes.", "drugSources", "from plants and microbes"], ["digitalis", "A heart drug, from foxgloves.", "foxglove", "heart drug, foxgloves"], ["aspirin", "A painkiller, from willow.", "willow", "painkiller, willow"], ["penicillin", "An antibiotic, from Penicillium mould.", "penicillium", "antibiotic, mould"]]],
  drugTesting: ["steps", [["new drug", "Made by chemists, or extracted.", "newDrug", "made or extracted"], ["cells and tissues", "Preclinical, in the laboratory.", "cellsTissues", "preclinical, in the lab"], ["live animals", "Preclinical.", "animals", "preclinical"], ["healthy volunteers", "Clinical trial; very low doses.", "volunteers", "very low doses"], ["patients", "Find the optimum dose.", "patients", "find the optimum dose"], ["it works", "If safe and effective.", "approved", "safe and effective"]]],
  mabCancer: ["steps", [["toxic drug", "Radioactive, toxic, or stops cell division.", "attachDrug", "joined to the antibody"], ["inject", "Into the blood.", "injectBlood", "into the blood"], ["cancer cells", "Only these cells.", "bindsCancer", "the antibody binds only here"], ["delivers the substance", "Other cells are unharmed.", "drugActs", "other cells unharmed"]]],
  mabProduction: ["steps", [["mouse", "With the chosen antigen.", "injectMouse", "injected with the antigen"], ["lymphocytes", "Make the antibody.", "lymphocytes", "make the antibody"], ["fuse", "With a tumour cell.", "fuse", "with a tumour cell"], ["hybridoma cell", "Divides and makes the antibody.", "hybridoma", "divides, makes antibody"], ["clone", "One hybridoma cell.", "clone", "one hybridoma cell"], ["collect", "And purify the antibody.", "collect", "and purify"]]],
  mabUses: ["hub", [["monoclonal antibodies", "Bind to one specific molecule.", "mabs", "bind one specific molecule"], ["pregnancy tests", "Diagnosis.", "pregnancyTest", "diagnosis"], ["in the lab", "Hormone levels; pathogens.", "labTests", "hormones; pathogens"], ["research", "A fluorescent dye shows the molecule.", "research", "fluorescent dye"], ["treating cancer", "Carry a drug to cancer cells.", "treatCancer", "carry a drug"]]],
  ionDeficiency: ["hub", [["deficiency", "Not caused by a pathogen.", "ionDeficiency", "not a pathogen"], ["nitrate deficiency", "Less protein: stunted growth.", "nitrate", "stunted growth"], ["magnesium deficiency", "Chlorosis: yellow leaves.", "magnesium", "chlorosis: yellow leaves"]]],
  plantIdentify: ["hub", [["identify the disease", "Ways to find out what is wrong.", "identify", ""], ["manual or website", "Compare the symptoms.", "manual", "compare the symptoms"], ["laboratory", "Identify the pathogen.", "laboratory", "identify the pathogen"], ["testing kit", "Uses monoclonal antibodies.", "testKit", "monoclonal antibodies"]]],
  plantSigns2: ["hub", [["signs of disease", "Other things to look for.", "moreSigns", "more to look for"], ["malformed", "Stems or leaves the wrong shape.", "malformed", "wrong shape"], ["discolouration", "Leaves change colour.", "discolour", "leaves change colour"], ["pests", "Insects on the plant.", "pests", "insects on the plant"]]],
  plantSigns: ["hub", [["signs of disease", "What to look for.", "signs", "what to look for"], ["stunted growth", "Smaller than it should be.", "stunted", "smaller than normal"], ["spots on leaves", "Patches of discoloured or dead tissue.", "spots", ""], ["rot", "Areas of decay.", "rot", "areas of decay"], ["growths", "Unusual lumps.", "growths", "unusual lumps"]]],
  mechanicalDefences: ["hub", [["mechanical adaptations", "Put off animals.", "mechanical", "put off animals"], ["thorns and hairs", "Hard or painful to eat.", "thornsHairs", "hard to eat"], ["droop or curl", "Droop or curl when touched.", "drooping", "droop when touched"], ["mimicry", "Looks like something else.", "mimicry", "looks like something else"]]],
  physicalDefences: ["hub", [["physical barriers", "Keep microorganisms out.", "physicalBarriers", "keep microorganisms out"], ["cell walls", "Made of cellulose.", "cellWalls", "cellulose"], ["waxy cuticle", "A tough layer on leaves.", "waxyCuticle", "on leaves"], ["bark", "Dead cells that fall off.", "bark", "dead cells fall off"]]],
  plantDefences: ["hub", [["plant defences", "How plants resist pathogens and animals.", "plantDefences", ""], ["physical", "Cell walls; cuticle; bark.", "physical", "walls, cuticle, bark"], ["chemical", "Antibacterial chemicals; poisons.", "chemical", "antibacterials; poisons"], ["mechanical", "Thorns; hairs; drooping; mimicry.", "mechanical", "thorns, hairs, mimicry"]]],
  controlSystem: ["steps", [["stimulus", "A change.", "stimulus", "a change"], ["receptor", "Detects the change.", "receptor", "detects the change"], ["coordination centre", "For example, the brain, spinal cord or pancreas.", "coordination", "e.g. the brain"], ["effector", "A muscle or a gland.", "effector", "a muscle or gland"], ["response", "Restores the optimum.", "response", "restores the optimum"]]],
  homeostasisExamples: ["hub", [["homeostasis", "Keeps internal conditions steady.", "homeostasis", "keeps conditions steady"], ["blood glucose", "Its concentration.", "bloodGlucose", "concentration"], ["body temperature", "About 37 °C.", "bodyTemp", "about 37 °C"], ["water levels", "The amount of water in the body.", "waterLevels", ""]]],
  negativeFeedback: ["cycle", [["a change", "Rises or falls from the optimum.", "levelChanges", "rises or falls"], ["receptors", "Receptor cells detect the change.", "receptorsDetect", "detect the change"], ["effectors", "To reverse the change.", "effectorsAct", "reverse the change"], ["back to the optimum", "The level returns to its optimum.", "backToOptimum", ""]]],
  nervePathway: ["steps", [["stimulus", "A change.", "stimulus", "a change"], ["receptor", "Starts an impulse.", "receptor", "starts an impulse"], ["coordinator", "The CNS.", "coordinator", "the CNS"], ["effector", "A muscle or gland.", "effector", "muscle or gland"], ["response", "The action the effector produces.", "response", ""]]],
  reflexVsConscious: ["hub", [["nervous response", "Two kinds of response.", "responses", "two kinds"], ["reflex", "Automatic and rapid.", "reflex", "automatic and rapid"], ["conscious action", "Decided on; slower.", "conscious", "decided on; slower"]]],
  brainMapping: ["hub", [["brain mapping", "Linking regions to functions.", "brainMapping", "linking regions to functions"], ["brain damage", "What can't the patient do?", "brainDamage", "what can't they do?"], ["stimulation", "What happens?", "stimulation", "what happens?"], ["MRI scans", "Which areas are active?", "mriScan", "which areas are active?"]]],
  brainNetwork: ["steps", [["neurones", "Billions of them.", "neurones", "billions"], ["network", "Each linked to many others.", "network", "each linked to many"], ["regions", "Different functions.", "regions", "different functions"], ["complex behaviour", "What the brain's regions together make possible.", "behaviour", ""]]],
  pupilLight: ["hub", [["iris", "Controlling how much light enters.", "irisAdjusts", "adjusts the pupil"], ["dim light", "The pupil is larger.", "dimLight", "pupil larger"], ["bright light", "The pupil is smaller.", "brightLight", "pupil smaller"]]],
  eyeTreatments: ["hub", [["correct sight", "Ways to correct a defect.", "correctSight", ""], ["spectacles", "Lenses in front of the eye.", "spectacles", "lenses in front"], ["contact lenses", "Hard or soft.", "contactLenses", "hard or soft"], ["laser surgery", "Reshapes the cornea.", "laserSurgery", "reshapes the cornea"], ["replacement lens", "Inside the eye.", "replacementLens", "inside the eye"]]],
  sightDefects: ["hub", [["eye defects", "Light isn't focused on the retina.", "sightDefects", "not focused on the retina"], ["myopia", "Focus in front; far things blurred.", "myopia", "focus in front"], ["hyperopia", "Focus behind; near things blurred.", "hyperopia", "focus behind"]]],
  temperatureFeedback: ["cycle", [["too hot or too cold", "Too high or too low.", "tempFeedback", "too high or too low"], ["receptors", "In the brain and skin.", "tempReceptors", "blood temperature, skin"], ["thermoregulatory centre", "In the brain.", "thermoCentre", "in the brain"], ["effectors", "Vessels, sweat glands, muscles.", "tempEffectors", "vessels, sweat, muscles"]]],
  tooHotTooCold: ["hub", [["body temperature", "Kept at about 37 °C.", "bodyTemperature", "about 37 °C"], ["too hot", "Vasodilation; sweating.", "tooHot", "vasodilation; sweating"], ["too cold", "Vasoconstriction; shivering.", "tooCold", "vasoconstriction; shivering"]]],
  hormoneRoute: ["steps", [["gland", "Secretes a hormone.", "gland", "secretes a hormone"], ["blood", "Carries it round the body.", "bloodstream", "carries it round"], ["target organ", "The organ the hormone acts on.", "targetOrgan", ""], ["effect", "The target organ responds.", "effect", ""]]],
  masterGland: ["hub", [["pituitary gland", "The 'master gland'.", "pituitary", "the 'master gland'"], ["thyroid", "A gland the pituitary stimulates.", "thyroid", ""], ["adrenal glands", "Glands the pituitary acts on.", "adrenal", ""], ["ovaries", "Glands the pituitary acts on.", "gonads", "or testes"]]],
  nervesHormones: ["hub", [["coordinate the body", "Nerves and hormones.", "twoSystems", "two systems"], ["nervous system", "Impulses: fast, short-lived.", "nervousSystem", "fast, short-lived"], ["endocrine system", "Hormones: slower, last longer.", "endocrineSystem", "slower, last longer"]]],
  glucoseFeedback: ["cycle", [["glucose rises", "For example, after a meal.", "glucoseRises", "e.g. after a meal"], ["insulin released", "By the pancreas.", "insulinReleased", "by the pancreas"], ["glucose into cells", "Stored as glycogen.", "glucoseIntoCells", "stored as glycogen"], ["back to normal", "Blood glucose returns to normal.", "backToNormal", ""]]],
  insulinGlucagon: ["hub", [["pancreas", "Monitors blood glucose.", "pancreas", "monitors blood glucose"], ["insulin", "Glucose into cells; glycogen made.", "insulinHigh", "when glucose is too high"], ["glucagon", "Glycogen to glucose.", "glucagonLow", "when glucose is too low"]]],
  diabetesTreatment: ["hub", [["treatment", "How diabetes is treated.", "treatment", ""], ["Type 1", "Insulin injections.", "type1Treat", "insulin injections"], ["Type 2", "Diet and exercise.", "type2Treat", "diet and exercise"]]],
  diabetesTypes: ["hub", [["diabetes", "Blood glucose isn't controlled.", "diabetes", "glucose not controlled"], ["Type 1", "Too little insulin made.", "type1", "too little insulin"], ["Type 2", "Cells don't respond to insulin.", "type2", "cells don't respond"]]],
  kidneySteps: ["steps", [["filtration", "Small molecules leave the blood.", "filtration", "out of the blood"], ["selective reabsorption", "Glucose, some ions, some water.", "reabsorption", "glucose, ions, water"], ["urine", "Urea, excess water and ions.", "urine", "urea, water, ions"]]],
  waterLoss: ["hub", [["water lost", "Ways water leaves the body.", "waterLost", ""], ["lungs", "Breathed out; not controlled.", "lungs", "breathed out"], ["skin", "Sweat; not controlled.", "sweat", "sweat"], ["kidneys", "Urine; controlled.", "kidneys", "urine; controlled"]]],
  adhFeedback: ["cycle", [["blood too concentrated", "Too little water.", "concentrated", "too little water"], ["ADH released", "By the pituitary gland.", "adhReleased", "by the pituitary"], ["more water reabsorbed", "The tubules are more permeable.", "moreWater", "tubules permeable"], ["back to normal", "Less ADH is released.", "lessAdh", "less ADH released"]]],
  deamination: ["steps", [["excess amino acids", "From protein digestion.", "aminoAcids", "from protein"], ["deamination", "In the liver.", "deamination", "in the liver"], ["ammonia", "Toxic.", "ammonia", "toxic"], ["urea", "Safe to excrete.", "urea", "safe to excrete"]]],
  kidneyFailure: ["hub", [["kidney failure", "The kidneys stop working.", "kidneyFailure", ""], ["dialysis", "A machine cleans the blood.", "dialysis", "a machine"], ["transplant", "A donated kidney.", "transplant", "a donated kidney"]]],
  cycleHormones: ["hub", [["menstrual cycle", "Controlled by four hormones.", "menstrualCycle", ""], ["FSH", "An egg matures.", "fsh", "an egg matures"], ["LH", "The egg is released.", "lh", "egg released"], ["oestrogen", "The lining builds up.", "oestrogen", "lining builds up"], ["progesterone", "The lining is maintained.", "progesterone", "lining maintained"]]],
  menstrualCycle: ["cycle", [["menstruation", "Days 1 to 4.", "menstruation", "days 1–4"], ["lining builds up", "Days 5 to 13.", "liningBuilds", "days 5–13"], ["ovulation", "About day 14.", "ovulation", "about day 14"], ["lining maintained", "Days 15 to 28.", "liningMaintained", "days 15–28"]]],
  sexHormones: ["hub", [["puberty", "Secondary sex characteristics develop.", "puberty", "sex characteristics develop"], ["testosterone", "Testes; sperm production.", "testosterone", "testes; sperm"], ["oestrogen", "Ovaries; eggs mature.", "oestrogenOv", "ovaries; eggs mature"]]],
  hormoneEffects: ["hub", [["control each other", "Hormones that change the others.", "otherHormones", ""], ["high oestrogen", "Triggers the LH surge.", "highOestrogen", "triggers the LH surge"], ["progesterone", "Inhibits FSH and LH.", "progInhibits", "inhibits FSH and LH"]]],
  hormoneInteractions: ["cycle", [["FSH", "An egg matures.", "fsh", "an egg matures"], ["oestrogen", "The lining builds up.", "oestrogen", "lining builds up"], ["LH surge", "Ovulation.", "lhSurge", "ovulation"], ["progesterone", "Inhibits FSH and LH.", "progInhibits", "inhibits FSH and LH"], ["progesterone falls", "The lining breaks down.", "progFalls", "lining breaks down"]]],
  hormonalContraception: ["hub", [["hormonal methods", "Stop eggs maturing.", "hormonalMethods", "stop eggs maturing"], ["oral contraceptive", "Inhibits FSH.", "oralContraceptive", "inhibits FSH"], ["skin patch", "Slow-release progesterone.", "injectionImplant", "injection, implant or patch"]]],
  nonHormonalContraception: ["hub", [["non-hormonal methods", "Methods that use no hormones.", "nonHormonal", ""], ["barrier methods", "Condom, diaphragm.", "barrier", "condom, diaphragm"], ["intrauterine device", "Stops implantation.", "iud", "stops implantation"], ["spermicide", "Kills sperm.", "spermicide", "kills sperm"], ["sterilisation", "Surgery; permanent.", "sterilisation", "permanent"]]],
  fertilityDrug: ["steps", [["FSH and LH given", "A 'fertility drug'.", "fertilityDrug", "a 'fertility drug'"], ["eggs mature", "And are released.", "eggsMature", "and are released"], ["pregnancy", "Naturally.", "pregnancy", "naturally"]]],
  ivfDrawbacks: ["hub", [["drawbacks", "Of fertility treatment.", "drawbacks", ""], ["stressful", "Emotionally and physically.", "stressful", "emotionally, physically"], ["low success rates", "It often doesn't work.", "lowSuccess", "often doesn't work"], ["multiple births", "Risky.", "multipleBirths", "risky"]]],
  ivfSteps: ["steps", [["FSH and LH", "Several eggs mature.", "hormonesGiven", "several eggs mature"], ["eggs collected", "From the mother.", "eggsCollected", "from the mother"], ["fertilised", "By sperm, in the laboratory.", "fertilised", "in the laboratory"], ["embryos develop", "Tiny balls of cells.", "embryosDevelop", "tiny balls of cells"], ["inserted", "One or two embryos.", "inserted", "one or two embryos"]]],
  adrenalineEffects: ["hub", [["adrenaline", "From the adrenal glands.", "adrenaline", "from the adrenal glands"], ["heart rate increases", "The heart beats faster.", "heartRate", ""], ["more oxygen and glucose", "To the muscles and brain.", "oxygenGlucose", "to muscles and brain"]]],
  thyroxineFeedback: ["cycle", [["thyroxine low", "The thyroxine level in the blood falls.", "thyroxineLow", ""], ["TSH released", "By the pituitary.", "tshReleased", "by the pituitary"], ["thyroxine released", "By the thyroid.", "thyroxineReleased", "by the thyroid"], ["back to normal", "Less TSH released.", "backToNormal", "less TSH released"]]],
  plantHormoneRoles: ["hub", [["plant hormones", "Coordinate growth.", "plantHormones", "coordinate growth"], ["auxin", "Unequal growth: tropisms.", "auxin", "tropisms"], ["gibberellins", "Start germination.", "gibberellins", "start germination"], ["ethene", "Cell division; ripening.", "ethene", "division; ripening"]]],
  auxinUses: ["hub", [["auxins", "Plant hormones used by growers.", "auxins", ""], ["weed killers", "Herbicides.", "weedKillers", "herbicides"], ["rooting powders", "Cuttings grow roots.", "rootingPowder", "cuttings grow roots"], ["tissue culture", "Promotes growth.", "tissueCulture", "promotes growth"]]],
  etheneRipening: ["steps", [["picked unripe", "The fruit is picked before it is ripe.", "pickedUnripe", ""], ["stored and transported", "Ripening is controlled.", "storedTransported", "ripening controlled"], ["ethene added", "Ethene gas is added when the fruit is needed.", "etheneAdded", ""], ["ripe for sale", "The fruit ripens, ready to sell.", "ripeForSale", ""]]],
  gibberellinUses: ["hub", [["gibberellins", "Plant hormones used by growers.", "gibberellinsUse", ""], ["end seed dormancy", "Seeds germinate.", "endDormancy", "seeds germinate"], ["promote flowering", "Gibberellins promote flowering.", "promoteFlowering", ""], ["bigger fruit", "For example, grapes.", "biggerFruit", "e.g. grapes"]]],
  // 4.8 key ideas
  keyGeneToEnzyme: ["steps", [["gene", "A section of DNA that codes for a protein.", "dnaGene", "a section of DNA"], ["amino acids", "Joined in the order the gene codes for.", "aminoOrder", "in the coded order"], ["protein", "The chain folds into its own shape.", "proteinFold", "a specific shape"], ["active site", "Only the right substrate fits it.", "enzymeFit", "the substrate fits"]]],
  keyOrganisation: ["steps", [["cells", "The basic building blocks.", "cellGroup", "building blocks"], ["tissue", "Similar cells working together.", "tissueGrid", "similar cells"], ["organ", "Tissues working together.", "organ", "e.g. the stomach"], ["organ system", "Organs working together.", "organSystem", "e.g. digestive system"], ["organism", "Systems working together.", "organism", "the whole body"]]],
  keyExchangeSurfaces: ["hub", [["exchange surfaces", "Large surface area, thin, well supplied.", "exchangeTop", "large area, thin"], ["lungs", "Alveoli: oxygen in, carbon dioxide out.", "lungs", "alveoli"], ["small intestine", "Villi absorb digested food.", "smallIntestine", "villi"], ["gills", "Gas exchange in fish.", "gills", "in fish"], ["roots and leaves", "Exchange in plants.", "rootLeaf", "in plants"]]],
  keyPhotosynthesis: ["steps", [["light", "Energy from the Sun, absorbed by chlorophyll.", "sunLight", "from the Sun"], ["carbon dioxide and water", "The raw materials.", "co2Water", "taken in"], ["glucose", "Made in the chloroplasts.", "glucoseMade", "made in chloroplasts"], ["oxygen", "Released into the air.", "oxygenOut", "released"]]],
  keyEnergyUses: ["hub", [["respiration", "Transfers energy in every living cell.", "respCell", "in every cell"], ["building larger molecules", "E.g. proteins from amino acids.", "buildMolecules", "e.g. proteins"], ["movement", "Muscles contracting.", "moveMuscle", "muscles contract"], ["keeping warm", "Keeping body temperature steady.", "keepWarm", "body temperature"]]],
  keyMatterCycle: ["cycle", [["carbon dioxide", "In the air.", "co2Air", "in the air"], ["photosynthesis", "Plants use it to make glucose.", "plantFix", "plants take it in"], ["feeding", "Carbon passes to animals.", "feeding", "carbon passes on"], ["respiration", "By plants, animals and decomposers.", "respReturn", "returns it to the air"]]],
  keyPhenotype: ["hub", [["phenotype", "An organism's characteristics.", "phenotypeTop", "its characteristics"], ["genome", "All of its genetic material.", "genome", "inherited"], ["environment", "The conditions it develops in.", "environment", "e.g. food, light"]]],
  keyNaturalSelection: ["steps", [["variation", "Mutations give new variants.", "beetlesVary", "from mutations"], ["best suited", "These are more likely to survive.", "beetlesSelected", "more likely to survive"], ["reproduce", "Their genes are passed on.", "beetlesBreed", "genes passed on"], ["evolution", "Over generations, the population changes.", "beetlesAfter", "the population changes"]]],
  keyEvolutionaryTree: ["hub", [["evolutionary trees", "How scientists think organisms are related.", "evoTree", "how organisms are related"], ["common ancestor", "Where two branches join.", "ancestor", "where branches join"], ["classification data", "For living organisms.", "classData", "living organisms"], ["fossils", "For extinct organisms.", "fossilIcon", "extinct organisms"]]],
};
// ------------------------------------------------------------------ AQA A level 3.1.5–3.1.8: water, inorganic ions (pictures)
// a water molecule: a red oxygen with two white hydrogens 104.5° apart, turned by ang degrees (0: hydrogens below)
const h2o = (x = 0, y = 0, ang = 0, k = 1) => { const a = (d) => ((ang + d) * Math.PI) / 180, hx = (d) => f1(9 * Math.sin(a(d))), hy = (d) => f1(9 * Math.cos(a(d)));
  return G(x, y, E(+hx(-52.25), +hy(-52.25), 3.6, 3.6, { fill: WHITE, stroke: C.ink, w: 1 }) + E(+hx(52.25), +hy(52.25), 3.6, 3.6, { fill: WHITE, stroke: C.ink, w: 1 }) + E(0, 0, 6, 6, { fill: RED, op: 0.75, stroke: C.ink, w: 1.1 }), k); };
const ion = (x, y, label, col = PURPLE, r = 8) => E(x, y, r, r, { fill: col, op: 0.3, stroke: col, w: 1.4 }) + TX(x, y + 0.5, label, r > 9 ? 8 : 6.5);
const hexAt = (x, y, k = 1) => glucose(x, y, k);
const membrane = (y1, y2, x1 = -54, x2 = 54) => R(x1, y1, x2 - x1, y2 - y1, { fill: YELLOW, op: 0.22, stroke: "none", w: 0 }) + L(x1, y1, x2, y1, "#a16207", 1.6) + L(x1, y2, x2, y2, "#a16207", 1.6);
Object.assign(ICON, {
  waterTop: () => h2o(-30, 2, 180) + h2o(0, -8, 120) + h2o(30, 4, 200) + P("M-24 -6 L-6 -10 M6 -4 L24 -2", { stroke: C.soft, w: 1.2, dash: "2 2" }) + TX(-44, -16, "δ+", 7, C.soft) + TX(-30, 18, "δ−", 7, C.soft),
  metabolite: () => hexAt(-44, 0, 1) + hexAt(-30, 0, 1) + TX(-18, 0, "+", 10) + h2o(-6, 0, 180, 0.9) + AR(4, 0, 20, 0, C.ink, 1.6) + hexAt(32, -8, 1) + hexAt(46, 8, 1),
  solvent: () => ion(0, 0, "Na⁺", PURPLE, 10) + ring(6, 24).map(([a, b]) => h2o(a, b, (Math.atan2(a, b) * 180) / Math.PI, 0.85)).join(""),
  heatCapacity: () => sun(-30, -14, 0.8) + R(-50, 8, 60, 24, { fill: BLUE, op: 0.3, stroke: BLUE, w: 1.3 }, 3) + P("M-46 8 Q-38 4 -30 8 Q-22 12 -14 8 Q-6 4 2 8", { stroke: BLUE, w: 1.3 }) + thermometer(32, 0, 0.45, 1),
  coolingSweat: () => person(-18, -2) + drop(4, -14, BLUE, 0.45) + drop(8, 2, BLUE, 0.45) + P("M20 -2 Q26 -10 20 -18 Q14 -26 20 -34 M32 4 Q38 -4 32 -12 Q26 -20 32 -28", { stroke: C.soft, w: 1.5 }) + TX(40, 18, "heat", 8, ORANGE),
  cohesionColumn: () => P("M-12 -36 L-12 36 M12 -36 L12 36", { stroke: GREEN, w: 2 }) + [30, 15, 0, -15, -30].map((y, i) => h2o(i % 2 ? 3 : -3, y, i % 2 ? 150 : 210, 0.75)).join("") + P("M-2 22 L2 9 M2 7 L-2 -7 M-2 -9 L2 -22", { stroke: C.soft, w: 1, dash: "2 2" }) + AR(28, 26, 28, -26, BLUE, 1.8) + TX(46, 0, "pulled up", 7, C.soft),
  ionsTop: () => cell(0, 0, 40, PINK, 0.12) + ion(-20, -10, "H⁺", RED) + ion(18, -14, "Na⁺", PURPLE) + ion(-4, 14, "Fe²⁺", ORANGE, 9) + ion(26, 10, "PO₄³⁻", BLUE, 10),
  hIons: () => [RED, ORANGE, YELLOW, GREEN, BLUE, PURPLE].map((c, i) => R(-48 + i * 16, 8, 16, 14, { fill: c, op: 0.55, stroke: "none", w: 0 })).join("") + R(-48, 8, 96, 14, { stroke: C.ink, w: 1.2 }) + TX(-40, 30, "acid", 7, C.soft) + TX(40, 30, "alkali", 7, C.soft) + dots([[-42, -6], [-34, -14], [-26, -4], [-18, -16], [-38, -24], [-10, -6], [6, -14]], 2.6, RED) + TX(-30, -32, "more H⁺ = lower pH", 7, C.soft),
  ironHaem: () => [[-14, -12], [14, -12], [-14, 12], [14, 12]].map(([a, b]) => E(a, b, 13, 11, { fill: RED, op: 0.3, stroke: RED, w: 1.3 }) + R(a - 3.5, b - 3.5, 7, 7, { fill: ORANGE, op: 0.9, stroke: C.ink, w: 0.8 })).join("") + o2(40, -12, 0.9) + TX(40, 4, "O₂", 7, C.soft) + TX(-42, 0, "Fe", 8, ORANGE),
  naCotransport: () => membrane(-10, 10) + R(-12, -16, 24, 32, { fill: GREEN, op: 0.3, stroke: GREEN, w: 1.4 }, 6) + ion(-30, -26, "Na⁺", PURPLE, 7) + hexAt(-8, -26, 0.9) + AR(0, -20, 0, 24, C.ink, 1.6) + ion(14, 28, "Na⁺", PURPLE, 7) + hexAt(-12, 28, 0.9) + TX(40, -24, "outside", 7, C.soft) + TX(40, 28, "inside", 7, C.soft),
  phosphateIon: () => G(-30, 0, E(0, 0, 7, 7, { fill: ORANGE, op: 0.6, stroke: C.ink, w: 1.1 }) + ring(4, 14, -45).map(([a, b]) => L(a * 0.5, b * 0.5, a * 0.8, b * 0.8, C.ink, 1.2) + E(a, b, 5, 5, { fill: RED, op: 0.6, stroke: C.ink, w: 1 })).join("") + TX(0, 0.5, "P", 7)) + AR(-10, 0, 6, 0, C.ink, 1.6) + helix(32, -14, 0.5) + TX(32, 0, "DNA", 7, C.soft) + TX(32, 18, "ATP", 9, ORANGE),
});
Object.assign(D, {
  waterPropertiesAL: ["hub", [["water", "A polar molecule; hydrogen bonds form between molecules.", "waterTop", "polar; hydrogen bonds"], ["metabolite", "Used or made in hydrolysis and condensation reactions.", "metabolite", "in hydrolysis and condensation"], ["solvent", "Polar molecules and ions dissolve in it, so reactions happen in it.", "solvent", "ions and polar molecules dissolve"], ["high heat capacity", "Its temperature changes slowly, buffering organisms against change.", "heatCapacity", "temperature changes slowly"], ["latent heat of vaporisation", "Evaporating a little water takes a lot of heat, so sweat cools.", "coolingSweat", "evaporation cools"], ["cohesion", "Hydrogen bonds hold the molecules together, so water is pulled up the xylem; it also gives surface tension.", "cohesionColumn", "columns of water in xylem"]]],
  ionRolesAL: ["hub", [["inorganic ions", "Dissolved in cytoplasm and body fluids, each with its own role.", "ionsTop", "in cytoplasm and body fluids"], ["hydrogen ions", "Their concentration sets the pH.", "hIons", "set the pH"], ["iron ions", "Part of haemoglobin; bind oxygen.", "ironHaem", "in haemoglobin"], ["sodium ions", "Co-transported with glucose and amino acids.", "naCotransport", "co-transport of glucose"], ["phosphate ions", "Part of DNA and of ATP.", "phosphateIon", "in DNA and ATP"]]],
});

// ------------------------------------------------------------------ AQA A level 3.1.5.2: semi-conservative replication of DNA
T.replicationAL = (() => {
  const BC = { A: GREEN, T: RED, G: BLUE, C: YELLOW }, PAIR = { A: "T", T: "A", G: "C", C: "G" };
  const top = "TACGGATCCATGAGTCAGTTC", X0 = 262, STEP = 14, NEW0 = 8; // template bases; new strands start NEW0 bases in, behind the polymerase
  const bottom = [...top].map((b) => PAIR[b]).join("");
  const newTop = [...top].slice(NEW0).map((b) => PAIR[b]).join(""), newBottom = [...bottom].slice(NEW0).map((b) => PAIR[b]).join("");
  const daughters = [["old", "new"], ["old", "new"]];
  const YT = 56, YNT = 92, YNB = 168, YB = 204; // template strand, new strand (top); new strand, template strand (bottom)
  const helixPair = (x, y, len, amp) => { let a = "", b = "", r = ""; const n = 80, tn = len / 60; for (let i = 0; i <= n; i++) { const u = i / n, xx = x + u * len, ph = u * tn * 2 * Math.PI, ya = y + amp * Math.sin(ph), yb = y - amp * Math.sin(ph); a += (i ? " L" : "M") + f1(xx) + " " + f1(ya); b += (i ? " L" : "M") + f1(xx) + " " + f1(yb); }
    for (let xx = x + 5; xx < x + len; xx += 7) { const ph = ((xx - x) / len) * tn * 2 * Math.PI; r += `M${f1(xx)} ${f1(y + amp * Math.sin(ph))} L${f1(xx)} ${f1(y - amp * Math.sin(ph))} `; }
    return P(r, { stroke: C.soft, w: 1 }) + P(a, { stroke: BLUE, w: 2.8 }) + P(b, { stroke: BLUE, w: 2.8, so: 0.75 }); };
  const peg = (x, y, b) => R(x - 3.5, y, 7, 12, { fill: BC[b], op: 0.75, stroke: C.ink, w: 0.5 }, 1);
  return {
    w: 600, h: 262,
    parts: {
      "original molecule": "The original double helix, before it is copied.",
      "DNA helicase": "The enzyme that unwinds the double helix and breaks the hydrogen bonds between the bases.",
      "template": "Each separated original strand; its exposed bases are copied.",
      "free DNA nucleotides": "Nucleotides that are attracted to the exposed bases and pair with their complementary base.",
      "DNA polymerase": "The enzyme that joins adjacent nucleotides by condensation reactions, forming phosphodiester bonds.",
      "hydrogen bonds": "Weak bonds between complementary bases, which hold the two strands together.",
      "daughter DNA": "Two molecules, each with one original strand and one new strand.",
    },
    facts: {
      complementary: () => [...newTop].every((b, i) => PAIR[top[NEW0 + i]] === b) && [...newBottom].every((b, i) => PAIR[bottom[NEW0 + i]] === b),
      semiConservative: () => daughters.every((d) => d.includes("old") && d.includes("new")),
      sameSequence: () => newTop === bottom.slice(NEW0) && newBottom === top.slice(NEW0),
    },
    draw() {
      let s = ""; const m = [], t = [];
      const xEnd = X0 + (top.length - 1) * STEP, xs = X0 + NEW0 * STEP;
      s += part("original molecule", this.parts["original molecule"], helixPair(16, 130, 180, 20));
      let tp = P(`M196 130 Q212 ${YT + 4} ${X0 - 8} ${YT} L${xEnd + 8} ${YT} M196 130 Q212 ${YB - 4} ${X0 - 8} ${YB} L${xEnd + 8} ${YB}`, { stroke: BLUE, w: 2.8 });
      [...top].forEach((b, i) => { tp += peg(X0 + i * STEP, YT, b); });
      [...bottom].forEach((b, i) => { tp += peg(X0 + i * STEP, YB - 12, b); });
      s += part("template", this.parts["template"], tp);
      let nw = P(`M${xs - 8} ${YNT} L${xEnd + 8} ${YNT} M${xs - 8} ${YNB} L${xEnd + 8} ${YNB}`, { stroke: ORANGE, w: 2.8 });
      [...newTop].forEach((b, i) => { nw += peg(xs + i * STEP, YNT - 12, b); });
      [...newBottom].forEach((b, i) => { nw += peg(xs + i * STEP, YNB, b); });
      s += nw;
      let hb = ""; for (let i = 0; i < newTop.length; i++) { const x = xs + i * STEP; hb += `M${x} ${YT + 12.5} L${x} ${YNT - 12.5} M${x} ${YNB + 12.5} L${x} ${YB - 12.5} `; }
      s += part("hydrogen bonds", this.parts["hydrogen bonds"], P(hb, { stroke: C.ink, w: 1, dash: "2 1.5" }));
      s += part("DNA helicase", this.parts["DNA helicase"], E(208, 130, 13, 24, { fill: PURPLE, op: 0.3, stroke: PURPLE, w: 2 }));
      s += L(184, 102, 199, 114, C.soft, 1.1);
      s += part("DNA polymerase", this.parts["DNA polymerase"], E(xs - 4, YNT - 6, 18, 14, { fill: GREEN, op: 0.3, stroke: GREEN, w: 2 }) + E(xs - 4, YNB + 6, 18, 14, { fill: GREEN, op: 0.3, stroke: GREEN, w: 2 }));
      let fn = ""; for (const [x, y, b] of [[252, 112, "A"], [280, 124, "G"], [308, 112, "C"], [262, 136, "T"], [300, 138, "T"]]) fn += E(x - 7, y, 3.2, 3.2, { fill: YELLOW, stroke: C.ink, w: 0.6 }) + L(x - 4, y, x, y, C.ink, 0.8) + R(x, y - 4, 8, 8, { fill: BC[b], op: 0.75, stroke: C.ink, w: 0.5 }, 1);
      s += part("free DNA nucleotides", this.parts["free DNA nucleotides"], fn);
      const bx = xEnd + 16, br = (y1, y2) => { const c = (y1 + y2) / 2; return `M${bx} ${y1} Q${bx + 6} ${y1} ${bx + 6} ${y1 + 10} L${bx + 6} ${c - 4} L${bx + 10} ${c} L${bx + 6} ${c + 4} L${bx + 6} ${y2 - 10} Q${bx + 6} ${y2} ${bx} ${y2} `; };
      s += part("daughter DNA", this.parts["daughter DNA"], P(br(YT - 6, YNT + 6) + br(YNB - 6, YB + 6), { stroke: C.ink, w: 1.4 }));
      s += P("M150 248 L178 248", { stroke: BLUE, w: 3 }) + P("M340 248 L368 248", { stroke: ORANGE, w: 3 });
      t.push([184, 248, "original (template) strand", { size: 10.5, anchor: "start" }], [374, 248, "new strand", { size: 10.5, anchor: "start" }]);
      m.push(["original molecule", 90, 172, "T"], ["DNA helicase", 150, 96, "T"], ["template", 420, 44, "T"], ["free DNA nucleotides", 284, 156, "T"], ["DNA polymerase", xs - 4, 130, "T"], ["hydrogen bonds", xEnd - 2 * STEP, YB - 18, "R"], ["daughter DNA", bx + 10, (YT + YNT) / 2, "R"]);
      return { s, m, t };
    },
  };
})();
// ------------------------------------------------------------------ AQA A level 3.3.1–3.3.2: surface area, gas exchange (pictures)
const flatworm = (x = 0, y = 0, k = 1) => G(x, y, P("M-46 0 Q-40 -14 0 -12 Q40 -12 48 0 Q40 12 0 12 Q-40 14 -46 0 Z", { fill: ORANGE, op: 0.3, stroke: ORANGE, w: 1.5 }) + dots([[34, -4], [34, 4]], 1.8, C.ink), k);
const cubes = () => R(-46, -22, 44, 44, { fill: BLUE, op: 0.2, stroke: BLUE, w: 1.5 }) + R(14, 6, 16, 16, { fill: BLUE, op: 0.2, stroke: BLUE, w: 1.5 }) + TX(-24, 30, "low SA:V", 6.5, C.soft) + TX(22, 30, "high SA:V", 6.5, C.soft);
// an insect abdomen seen from the side: segments, with a spiracle on each
const abdomen = (x = 0, y = 0, k = 1, { col = BROWN, cut = 1.4 } = {}) => G(x, y, P("M-44 -12 Q-44 -20 -30 -20 L34 -18 Q48 -14 48 0 Q48 14 34 18 L-30 20 Q-44 20 -44 12 Z", { fill: col, op: 0.25, stroke: col, w: cut }) + [-28, -10, 8, 26].map((sx) => L(sx, -19, sx, 19, col, 0.9)).join(""), k);
const spiracle = (x, y, open = true, r = 4) => E(x, y, r, r, { fill: WHITE, stroke: C.ink, w: 1.1 }) + (open ? "" : L(x - r, y, x + r, y, C.ink, 2.2));
// a strip of leaf surface: epidermis (y 0) with a cuticle of thickness t on top
const epidermis = (t = 3) => R(-50, -t, 100, t, { fill: YELLOW, op: 0.7, stroke: "#a16207", w: 1 }) + Array.from({ length: 6 }, (_, i) => R(-50 + i * 16.7, 0, 16.7, 12, { fill: LEAF, op: 0.2, stroke: GREEN, w: 1 })).join("");
const guardPair = (x, y) => E(x - 5, y, 4.5, 3, { fill: LEAF, op: 0.75, stroke: GREEN, w: 1 }) + E(x + 5, y, 4.5, 3, { fill: LEAF, op: 0.75, stroke: GREEN, w: 1 });
const alveoliCluster = (x = 0, y = 0, k = 1, { scar = false, merged = false } = {}) => G(x, y, (merged
  ? E(-12, 0, 20, 18, { fill: PINK, op: 0.18, stroke: PINK, w: 1.5 }) + E(18, 2, 14, 13, { fill: PINK, op: 0.18, stroke: PINK, w: 1.5 })
  : [[-22, -8], [-6, -14], [10, -8], [24, 2], [-16, 10], [2, 6], [16, 16]].map(([a, b]) => E(a, b, 9, 9, { fill: PINK, op: 0.18, stroke: PINK, w: scar ? 3.2 : 1.3 })).join("")) +
  (scar ? P("M-30 -18 L-20 -4 M-4 -24 L2 -10 M18 -18 L26 -6 M-24 20 L-12 14", { stroke: BROWN, w: 2.2 }) : "") + L(0, -36, 0, -22, C.ink, 3), k);
const bronchiole = (narrow = false) => E(0, 0, 24, 24, { fill: PINK, op: narrow ? 0.55 : 0.3, stroke: PINK, w: 1.5 }) + E(0, 0, narrow ? 6 : 15, narrow ? 6 : 15, { fill: WHITE, stroke: C.ink, w: 1.2 });
const ribcage = (expanded = false) => { const s = expanded ? 1.12 : 1; return G(0, 0, [-16, -6, 4, 14].map((y) => P(`M${f1(-26 * s)} ${y + 6} Q0 ${y - (expanded ? 10 : 4)} ${f1(26 * s)} ${y + 6}`, { stroke: C.ink, w: 1.8 })).join("") + L(0, -24, 0, 18, C.ink, 2.4)); };
const dome = (flat = false) => P(flat ? "M-34 24 Q0 20 34 24" : "M-34 26 Q0 0 34 26", { stroke: RED, w: 3 });
Object.assign(ICON, {
  saTop: () => cubes(),
  flatShape: () => flatworm(0, 0, 1),
  exchangeOrgan: () => lungs(-20, 4, 1) + P("M14 -14 Q24 -20 34 -14 M14 -4 Q24 -10 34 -4 M14 6 Q24 0 34 6 M14 16 Q24 10 34 16", { stroke: RED, w: 1.6 }) + TX(24, 26, "gills", 7, C.soft),
  massTransport: () => heart(-28, 0, 1.3) + vessel(18, 0, 60, RED, 1),
  insectTop: () => abdomen(0, 0, 1) + spiracle(-19, 10) + spiracle(-1, 10) + spiracle(17, 10) + spiracle(35, 8),
  insectCuticle: () => abdomen(0, 0, 1, { col: ORANGE, cut: 4 }) + TX(0, 0, "cuticle", 8, ORANGE),
  spiraclesClose: () => spiracle(-24, 0, true, 10) + AR(-8, 0, 8, 0, C.ink, 1.6) + spiracle(24, 0, false, 10) + TX(-24, 20, "open", 7, C.soft) + TX(24, 20, "closed", 7, C.soft),
  spiracleHairs: () => spiracle(0, 0, true, 10) + ring(14, 16).map(([a, b]) => L(a, b, a * 1.6, b * 1.6, BROWN, 1.3)).join("") + water(30, -20, 0.8),
  xeroTop: () => G(0, 4, R(-10, -30, 20, 56, { fill: LEAF, op: 0.55, stroke: GREEN, w: 1.5 }, 9) + [-20, -6, 8].map((y) => L(-10, y, -18, y - 5, C.ink, 1) + L(10, y + 4, 18, y - 1, C.ink, 1)).join("")) + sun(34, -20, 0.6),
  thickCuticle: () => G(0, 4, epidermis(9)),
  sunkenStomata: () => G(0, 0, P("M-50 0 L-12 0 Q-8 18 0 18 Q8 18 12 0 L50 0", { stroke: "#a16207", w: 3 }) + guardPair(0, 15) + water(0, -16, 0.7) + E(0, 4, 9, 6, { fill: BLUE, op: 0.15, stroke: "none", w: 0 })),
  leafHairs: () => G(0, 6, epidermis(3) + Array.from({ length: 9 }, (_, i) => P(`M${-44 + i * 11} -3 Q${-48 + i * 11} -16 ${-40 + i * 11} -26`, { stroke: GREEN, w: 1.4 })).join("") + guardPair(0, 13)),
  spines: () => G(-6, 4, R(-10, -30, 20, 56, { fill: LEAF, op: 0.55, stroke: GREEN, w: 1.5 }, 9) + [-20, -6, 8].map((y) => L(-10, y, -20, y - 6, C.ink, 1.2) + L(10, y + 4, 20, y - 2, C.ink, 1.2)).join("")) + TX(32, 0, "small SA:V", 7, C.soft),
  lungDiseaseTop: () => lungs(0, 4, 1.3),
  fibrosis: () => alveoliCluster(0, 4, 1, { scar: true }),
  emphysema: () => alveoliCluster(0, 4, 1, { merged: true }),
  asthma: () => G(-22, 2, bronchiole(false)) + AR(6, 2, 16, 2, C.ink, 1.6) + G(38, 2, bronchiole(true)),
  diaphragmFlat: () => G(0, -6, ribcage(false)) + dome(true) + AR(0, -4, 0, 14, RED, 1.6),
  diaphragmUp: () => G(0, -6, ribcage(false)) + dome(false) + AR(0, 20, 0, 4, RED, 1.6),
  ribsOut: () => ribcage(true) + AR(32, 6, 44, -6, C.ink, 1.6) + AR(-32, 6, -44, -6, C.ink, 1.6),
  ribsIn: () => ribcage(false) + AR(44, -6, 32, 6, C.ink, 1.6) + AR(-44, -6, -32, 6, C.ink, 1.6),
  volumeUp: () => R(-20, -14, 40, 28, { fill: BLUE, op: 0.12, stroke: BLUE, w: 1.4, dash: "3 2" }) + R(-30, -22, 60, 44, { fill: BLUE, op: 0.12, stroke: BLUE, w: 1.6 }) + TX(0, -7, "volume ↑", 7) + TX(0, 7, "pressure ↓", 7),
  volumeDown: () => R(-30, -22, 60, 44, { fill: BLUE, op: 0.12, stroke: BLUE, w: 1.4, dash: "3 2" }) + R(-20, -14, 40, 28, { fill: BLUE, op: 0.12, stroke: BLUE, w: 1.6 }) + TX(0, -6, "volume ↓", 6.5) + TX(0, 6, "pressure ↑", 6.5),
  airIn: () => lungs(0, 6, 1) + AR(0, -38, 0, -22, BLUE, 2),
  airOut: () => lungs(0, 6, 1) + AR(0, -22, 0, -38, BLUE, 2),
});
Object.assign(D, {
  largeOrganismsAL: ["hub", [["surface area to volume ratio", "Falls as an organism gets bigger.", "saTop", "falls as size increases"], ["flattened shape", "Keeps every cell close to the surface.", "flatShape", "e.g. a flatworm"], ["specialised exchange surfaces", "Lungs and gills add a large surface.", "exchangeOrgan", "lungs, gills"], ["mass transport", "A heart and blood vessels carry substances.", "massTransport", "heart and blood vessels"]]],
  insectWaterAL: ["hub", [["insects on land", "Spiracles let gases in but water vapour out.", "insectTop", "gas exchange vs water loss"], ["impermeable cuticle", "The exoskeleton lets little water through.", "insectCuticle", "little water passes through"], ["spiracles close", "Valves close the spiracles, so less water vapour is lost.", "spiraclesClose", "less water vapour lost"], ["hairs around spiracles", "They reduce water loss from the spiracles.", "spiracleHairs", "less water lost"]]],
  xerophyteAL: ["hub", [["xerophytes", "Plants adapted to dry places.", "xeroTop", "plants of dry places"], ["thick waxy cuticle", "Cuts evaporation from the leaf surface.", "thickCuticle", "less evaporation"], ["sunken stomata", "Set in pits below the leaf surface.", "sunkenStomata", "below the surface"], ["hairs", "Block air flow across the leaf surface.", "leafHairs", "block air flow"], ["spines", "Leaves reduced to spines: a small surface area.", "spines", "less surface"]]],
  lungDiseaseAL: ["hub", [["lung disease", "Reduces gas exchange or ventilation.", "lungDiseaseTop", "less gas exchange"], ["fibrosis", "The lung tissue becomes stiff.", "fibrosis", "stiff lungs"], ["emphysema", "Alveolar walls are destroyed.", "emphysema", "less surface area"], ["asthma", "Inflamed airways narrow.", "asthma", "narrow airways"]]],
  inspirationAL: ["steps", [["diaphragm contracts", "It flattens, moving down.", "diaphragmFlat", "flattens"], ["external intercostal muscles contract", "The ribcage moves up and out.", "ribsOut", "ribs up and out"], ["volume increases", "Pressure in the thoracic cavity falls.", "volumeUp", "pressure falls"], ["air flows in", "From higher pressure outside.", "airIn", "down the pressure gradient"]]],
  expirationAL: ["steps", [["diaphragm relaxes", "It domes upwards.", "diaphragmUp", "moves up"], ["internal intercostal muscles contract", "External ones relax; the ribcage moves down and in.", "ribsIn", "ribs down and in"], ["volume decreases", "Pressure in the thoracic cavity rises.", "volumeDown", "pressure rises"], ["air flows out", "To lower pressure outside.", "airOut", "down the pressure gradient"]]],
});

// ------------------------------------------------------------------ the insect tracheal system
T.trachealAL = (() => {
  const G0 = { spiracles: 4, tracheolesReachCells: true };
  return {
    w: 560, h: 250,
    parts: {
      spiracles: "Openings in the body wall; air enters and leaves through them, and they can close.",
      tracheae: "Tubes, supported by rings of chitin, that carry air into the body.",
      tracheoles: "Very fine, highly branched tubes with thin walls that reach into the tissues.",
      "muscle cells": "Respiring cells that oxygen reaches directly by diffusion from the tracheoles.",
    },
    facts: { spiracleCount: () => G0.spiracles >= 2, tracheolesReachCells: () => G0.tracheolesReachCells },
    draw() {
      let s = ""; const m = [], t = [];
      s += P("M40 60 Q40 30 90 30 L470 34 Q520 40 520 120 Q520 200 470 206 L90 210 Q40 210 40 180 Z", { fill: BROWN, op: 0.12, stroke: BROWN, w: 2 });
      for (const x of [150, 250, 350, 450]) s += L(x, 31, x, 209, BROWN, 0.8);
      const sx = [110, 210, 310, 410];
      let sp = ""; for (const x of sx) sp += E(x, 200, 7, 7, { fill: WHITE, stroke: C.ink, w: 1.4 });
      s += part("spiracles", this.parts.spiracles, sp);
      let tr = ""; for (const x of sx) tr += P(`M${x} 193 L${x} 140 Q${x} 130 ${x + 20} 126`, { stroke: BLUE, w: 5, so: 0.75 });
      tr += P("M110 130 L430 126", { stroke: BLUE, w: 5, so: 0.75 });
      for (const x of sx) for (let y = 186; y > 140; y -= 7) tr += L(x - 3.5, y, x + 3.5, y, WHITE, 1);
      s += part("tracheae", this.parts.tracheae, tr);
      let tl = ""; const ends = [];
      for (const [x0, y0] of [[130, 128], [230, 128], [330, 127], [430, 126]]) for (const [dx, dy] of [[-30, -60], [0, -72], [30, -58]]) {
        const x1 = x0 + dx * 0.5, y1 = y0 + dy * 0.5, x2 = x0 + dx, y2 = y0 + dy;
        tl += P(`M${x0} ${y0} Q${x1 - 6} ${y1} ${x2} ${y2}`, { stroke: BLUE, w: 1.3 }) + P(`M${x1} ${y1} L${x1 + 12} ${y1 - 10}`, { stroke: BLUE, w: 1 });
        ends.push([x2, y2]);
      }
      s += part("tracheoles", this.parts.tracheoles, tl);
      let mc = ""; for (const [x, y] of ends) mc += E(x, y - 4, 11, 7, { fill: RED, op: 0.28, stroke: RED, w: 1.1 });
      s += part("muscle cells", this.parts["muscle cells"], mc);
      t.push([270, 236, "air in and out through the spiracles; oxygen diffuses along the tubes to the cells", { size: 10, fill: C.soft }]);
      m.push(["spiracles", 110, 207, "L"], ["tracheae", 210, 160, "L"], ["tracheoles", 245, 92, "R"], ["muscle cells", 460, 66, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ fish gills: filaments, lamellae and counter-current flow
T.gillsAL = (() => {
  const water = -1, blood = 1; // directions along a lamella: water flows one way, blood the other
  return {
    w: 560, h: 260,
    parts: {
      "gill filaments": "Thin plates attached to the gill arch, stacked so water passes between them.",
      "gill lamellae": "Many thin folds on each filament: a large surface area, with capillaries close to the water.",
      "water flow": "Water passes over the lamellae in one direction.",
      "blood flow": "Blood in the lamellae flows the opposite way to the water: the counter-current principle.",
    },
    facts: { counterCurrent: () => water * blood < 0 },
    draw() {
      let s = ""; const m = [], t = [];
      // left: a gill arch with filaments
      s += P("M40 40 Q30 130 40 220", { stroke: BROWN, w: 10, so: 0.6 });
      let fil = ""; for (let y = 50; y <= 210; y += 16) fil += P(`M44 ${y} L190 ${y + 4}`, { stroke: RED, w: 5, so: 0.45 });
      s += part("gill filaments", this.parts["gill filaments"], fil);
      s += R(150, 110, 60, 40, { stroke: C.soft, w: 1.2, dash: "4 3" }) + P("M210 110 L268 40 M210 150 L268 230", { stroke: C.soft, w: 1, dash: "4 3" });
      // right: one filament enlarged, with lamellae
      s += R(270, 120, 260, 24, { fill: RED, op: 0.3, stroke: RED, w: 1.6 }, 6);
      let lam = ""; for (let x = 286; x <= 510; x += 22) lam += R(x, 70, 12, 50, { fill: RED, op: 0.18, stroke: RED, w: 1.2 }, 4) + R(x, 144, 12, 50, { fill: RED, op: 0.18, stroke: RED, w: 1.2 }, 4);
      s += part("gill lamellae", this.parts["gill lamellae"], lam);
      s += part("water flow", this.parts["water flow"], AR(520, 52, 290, 52, BLUE, 2.6) + AR(520, 212, 290, 212, BLUE, 2.6));
      s += part("blood flow", this.parts["blood flow"], AR(290, 132, 510, 132, RED, 2.6));
      t.push([405, 40, "water", { size: 10.5, fill: BLUE, weight: 700 }], [400, 248, "water and blood flow in opposite directions", { size: 10, fill: C.soft }]);
      m.push(["gill filaments", 120, 100, "L"], ["gill lamellae", 450, 92, "R"], ["water flow", 330, 212, "R"], ["blood flow", 460, 132, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ an alveolus and its capillary
T.alveolusAL = (() => {
  const cellsThick = 2; // the diffusion path: one alveolar epithelial cell and one endothelial cell
  return {
    w: 520, h: 250,
    parts: {
      alveolus: "A tiny air sac at the end of a bronchiole; there are millions in each lung.",
      "alveolar epithelium": "A single layer of thin, flattened cells lining each alveolus.",
      "capillary endothelium": "The wall of the capillary, also one thin, flattened cell thick.",
      "red blood cell": "Carries oxygen away from the alveolus, keeping the concentration gradient steep.",
    },
    facts: { shortPath: () => cellsThick === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("alveolus", this.parts.alveolus, E(180, 120, 140, 96, { fill: BLUE, op: 0.07, stroke: "none", w: 0 }));
      s += part("alveolar epithelium", this.parts["alveolar epithelium"], P("M40 120 A140 96 0 1 1 320 120 A140 96 0 1 1 40 120 Z", { stroke: PINK, w: 5, so: 0.8 }) + [[60, 64], [180, 26], [300, 64], [300, 176], [60, 176]].map(([x, y]) => E(x, y, 6, 2.6, { fill: PURPLE, op: 0.7, stroke: "none", w: 0 })).join(""));
      s += part("capillary endothelium", this.parts["capillary endothelium"], P("M330 10 Q336 120 330 240 M372 10 Q378 120 372 240", { stroke: RED, w: 3.5, so: 0.8 }));
      s += R(334, 10, 36, 230, { fill: RED, op: 0.08, stroke: "none", w: 0 });
      s += part("red blood cell", this.parts["red blood cell"], [60, 130, 200].map((y) => E(352, y, 13, 9, { fill: RED, op: 0.6, stroke: RED, w: 1.2 })).join(""));
      s += AR(280, 104, 344, 104, BLUE, 2.2) + AR(346, 150, 282, 150, GREY, 2.2);
      t.push([258, 94, "O₂", { size: 12, weight: 700, fill: BLUE }], [262, 166, "CO₂", { size: 12, weight: 700, fill: C.soft }], [180, 124, "air", { size: 12, fill: C.soft }], [352, 248, "blood", { size: 10, fill: RED }], [460, 150, "two thin cells:", { size: 10, fill: C.soft }], [460, 164, "short diffusion path", { size: 10, fill: C.soft }]);
      m.push(["alveolus", 120, 120, "L"], ["alveolar epithelium", 300, 64, "R"], ["capillary endothelium", 372, 40, "R"], ["red blood cell", 352, 200, "R"]);
      return { s, m, t };
    },
  };
})();
// ------------------------------------------------------------------ A-level 3.3.3: digestion and absorption
const glcChain = (x0, y, n, gap = 15, k = 0.85) => Array.from({ length: n }, (_, i) => glucose(x0 + i * gap, y, k)).join("");
const epithelium = (y = 18, w = 104) => R(-w / 2, y, w, 9, { fill: PINK, op: 0.25, stroke: PINK, w: 1.3 }) + [-36, -12, 12, 36].map((x) => L(x, y, x, y + 9, PINK, 1)).join("");
const lollipop = (x, y, a) => G(x, y, `<g transform="rotate(${a})">${L(0, 0, 0, 9, "#a16207", 1.3)}${E(0, 0, 2.6, 2.6, { fill: YELLOW, op: 0.8, stroke: "#a16207", w: 0.9 })}</g>`);
const micelle = (x = 0, y = 0, r = 16) => G(x, y, ring(10, r).map(([a, b], i) => lollipop(a, b, (i * 36) + 180)).join("") + dots([[-3, -2], [4, 3], [0, 5]], 2, ORANGE, 0.8));
const triglyceride = (x = 0, y = 0, cut = false) => G(x, y, R(-14, -14, 8, 28, { fill: GREY, op: 0.4, stroke: C.ink, w: 1.1 }) + [-9, 0, 9].map((b, i) => P(`M${cut && i ? 0 : -6} ${b} Q${cut && i ? 12 : 6} ${b - 3} ${cut && i ? 24 : 18} ${b} T${cut && i ? 42 : 34} ${b}`, { stroke: ORANGE, w: 2 })).join(""));
const chylo = (x = 0, y = 0, r = 12) => G(x, y, E(0, 0, r, r, { fill: YELLOW, op: 0.35, stroke: "#a16207", w: 1.2 }) + dots(ring(7, r), 2.4, BLUE, 0.85));
Object.assign(ICON, {
  starchChain: () => glcChain(-45, 0, 7),
  amylaseCut: () => [-36, -4, 28].map((x) => glcChain(x - 6, 0, 2, 13)).join("") + [-22, 12].map((x) => L(x - 4, -10, x + 4, 10, RED, 2)).join(""),
  maltaseMembrane: () => epithelium(14) + E(0, 8, 13, 7, { fill: PURPLE, op: 0.55, stroke: PURPLE, w: 1.2 }) + glcChain(-6, -12, 2, 13) + AR(24, -12, 40, -12, C.ink, 1.4) + glucose(48, -18, 0.75) + glucose(48, -4, 0.75),
  glucoseAbsorbed: () => epithelium(10) + glucose(-16, -14, 0.9) + glucose(4, -16, 0.9) + AR(20, -16, 20, 24, BLUE, 1.6),
  emulsify: () => E(-30, 0, 16, 16, { fill: YELLOW, op: 0.45, stroke: "#a16207", w: 1.3 }) + AR(-10, 0, 6, 0, C.ink, 1.6) + dots([[18, -12], [32, -4], [22, 6], [38, 12], [16, 16], [42, -14]], 5, YELLOW, 0.6),
  lipaseCut: () => triglyceride(-24, 0, true) + [6, 6].map((x, i) => L(x - 3, i ? 4 : -14, x + 3, i ? 14 : -4, RED, 2)).join(""),
  micelleIcon: () => micelle(0, 0, 18),
  intoCell: () => cell(16, 6, 28, PINK, 0.14) + micelle(-36, 6, 11) + AR(-22, 6, -10, 6, C.ink, 1.4) + G(10, 6, triglyceride(0, 0), 0.75),
  chylomicron: () => chylo(-14, 0, 14) + AR(6, 0, 26, 0, C.ink, 1.4) + chylo(40, 0, 9),
  lymph: () => G(0, 4, R(-46, -10, 92, 20, { fill: GREEN, op: 0.12, stroke: GREEN, w: 1.4 }, 10) + chylo(-22, 0, 6) + chylo(4, 0, 6) + chylo(28, 0, 6)),
});
Object.assign(D, {
  carbDigestionAL: ["steps", [["starch", "A polysaccharide: a long chain of α-glucose.", "starchChain", "in food"], ["amylase", "Made by the salivary glands and pancreas; hydrolyses starch to maltose.", "amylaseCut", "starch → maltose"], ["maltase", "A disaccharidase bound to the membranes of the ileum's epithelial cells.", "maltaseMembrane", "membrane-bound"], ["glucose", "A monosaccharide, small enough to be absorbed.", "glucoseAbsorbed", "absorbed"]]],
  lipidAbsorptionAL: ["steps", [["bile salts", "Emulsify fat into small droplets, so lipase has more surface to act on.", "emulsify", "emulsify fat"], ["lipase", "Hydrolyses ester bonds in triglycerides.", "lipaseCut", "monoglycerides + fatty acids"], ["micelles", "Tiny spheres of bile salts round monoglycerides and fatty acids.", "micelleIcon", "carry them to the cells"], ["epithelial cell", "Monoglycerides and fatty acids diffuse in and are made back into triglycerides.", "intoCell", "triglycerides re-formed"], ["chylomicrons", "Triglycerides coated with proteins; they leave the cell by exocytosis.", "chylomicron", "leave by exocytosis"], ["lymphatic vessels", "Chylomicrons enter the lymph, and later the blood.", "lymph", "then into the blood"]]],
});
// ------------------------------------------------------------------ A-level 3.3.4.1: haemoglobin
const hb = (x = 0, y = 0, k = 1, o2 = 0, relaxed = false) => G(x, y, [[-11, -10, C.a1], [11, -10, C.a2], [-11, 10, C.a2], [11, 10, C.a1]].map(([a, b, col], i) => E(a * (relaxed ? 1.15 : 1), b * (relaxed ? 1.15 : 1), 11, relaxed ? 10 : 11, { fill: col, op: 0.4, stroke: C.ink, w: 1.1 }) + P(`M${a * (relaxed ? 1.15 : 1)} ${b * (relaxed ? 1.15 : 1) - 4} l4 4 l-4 4 l-4 -4 Z`, { fill: RED, op: 0.85, stroke: "none", w: 0 }) + (i < o2 ? E(a * (relaxed ? 1.15 : 1) + (a > 0 ? 9 : -9), b * (relaxed ? 1.15 : 1) + (b > 0 ? 9 : -9), 4, 4, { fill: BLUE, op: 0.85, stroke: C.ink, w: 0.8 }) : "")).join(""), k);
const rbcIcon = (x = 0, y = 0, k = 1) => G(x, y, E(0, 0, 20, 12, { fill: RED, op: 0.55, stroke: RED, w: 1.4 }) + E(0, 0, 9, 4.5, { fill: RED, op: 0.35, stroke: "none", w: 0 }), k);
Object.assign(ICON, {
  hbTop: () => hb(-24, 0, 1.1, 4) + rbcIcon(30, 0, 0.9),
  fourChains: () => hb(0, 0, 1.2) + TX(-36, -14, "α", 9, C.a1) + TX(36, -14, "β", 9, C.a2),
  haemGroup: () => P("M0 -16 l16 16 l-16 16 l-16 -16 Z", { fill: RED, op: 0.3, stroke: RED, w: 1.4 }) + TX(0, 0, "Fe", 9, RED) + E(26, -14, 5, 5, { fill: BLUE, op: 0.85, stroke: C.ink, w: 0.8 }) + TX(26, -26, "O₂", 7, BLUE),
  rbcs: () => rbcIcon(-24, -8) + rbcIcon(14, -12, 0.9) + rbcIcon(-6, 14, 0.95) + rbcIcon(30, 12, 0.8),
  firstO2: () => hb(-6, 0, 1.15, 1) + AR(-46, -18, -30, -12, BLUE, 1.4),
  shapeChange: () => hb(-30, 0, 0.85, 1) + AR(-10, 0, 8, 0, C.ink, 1.5) + hb(34, 0, 0.85, 1, true),
  moreO2: () => hb(0, 0, 1.15, 3, true),
  fourthO2: () => hb(0, 0, 1.15, 4, true) + TX(40, 22, "×4", 8, BLUE),
});
Object.assign(D, {
  haemoglobinAL: ["hub", [["haemoglobin", "A protein with a quaternary structure that carries oxygen.", "hbTop", "carries oxygen"], ["four polypeptide chains", "Two α and two β chains: the quaternary structure.", "fourChains", "2 α + 2 β"], ["haem group", "One in each chain; its iron ion binds one oxygen molecule.", "haemGroup", "iron binds O₂"], ["red blood cells", "Packed with haemoglobin, they carry oxygen in the blood.", "rbcs", "packed with haemoglobin"]]],
  cooperativeAL: ["steps", [["first oxygen binds", "The first oxygen molecule binds with difficulty.", "firstO2", "with difficulty"], ["changes the shape of haemoglobin", "Binding the first oxygen changes the shape of the molecule.", "shapeChange", "change in shape"], ["more oxygen binds easily", "The second and third oxygens bind more easily.", "moreO2", "cooperative binding"], ["four oxygen molecules", "Each haemoglobin carries up to four oxygen molecules.", "fourthO2", "four O₂ in all"]]],
});
// ------------------------------------------------------------------ A-level 3.3.4.1: tissue fluid
const capTube = (x = 0, y = 0, w = 96) => G(x, y, R(-w / 2, -9, w, 18, { fill: RED, op: 0.14, stroke: RED, w: 1.5 }, 9) + dots([[-w / 2 + 14, 0], [-w / 2 + 40, 2], [w / 2 - 24, -1]], 4, RED, 0.6));
Object.assign(ICON, {
  arterioleEnd: () => capTube(0, -6) + [-30, -6, 18].map((x) => AR(x, 4, x, 26, BLUE, 1.5)).join("") + TX(14, -24, "high pressure", 7, RED),
  tissueFluid: () => R(-50, -24, 100, 48, { fill: BLUE, op: 0.08, stroke: BLUE, w: 1, dash: "3 3" }) + cell(-26, 0, 15, PINK, 0.18) + cell(4, 4, 14, PINK, 0.18) + cell(32, -4, 14, PINK, 0.18) + dots([[-8, -16], [16, 18], [40, 16], [-40, 16]], 2.4, BLUE, 0.7),
  venuleEnd: () => capTube(0, -6) + [-24, 0, 24].map((x) => AR(x, 26, x, 6, BLUE, 1.5)).join("") + dots([[-34, -6], [-12, -4], [12, -8], [34, -5]], 2.6, PURPLE, 0.9) + TX(30, -24, "proteins stay in", 7, PURPLE),
  lymphVessels: () => G(0, 4, R(-46, -10, 92, 20, { fill: GREEN, op: 0.12, stroke: GREEN, w: 1.4 }, 10) + dots([[-24, 0], [0, 2], [24, -1]], 3, BLUE, 0.6)) + AR(-40, -26, -30, -10, BLUE, 1.4) + AR(40, -26, 30, -10, BLUE, 1.4),
});
Object.assign(D, {
  tissueFluidAL: ["steps", [["arteriole end", "Hydrostatic pressure in the capillary is high, so fluid is forced out.", "arterioleEnd", "fluid forced out"], ["tissue fluid", "Bathes the cells; substances are exchanged with it.", "tissueFluid", "bathes the cells"], ["venule end", "Hydrostatic pressure has fallen; plasma proteins lower the water potential of the blood, so water returns by osmosis.", "venuleEnd", "water returns by osmosis"], ["lymph vessels", "Excess tissue fluid drains into them and returns to the blood.", "lymphVessels", "excess returns to the blood"]]],
});
// ------------------------------------------------------------------ A-level 3.3.4.1: the general pattern of circulation
T.circulationAL = (() => {
  // each route is a list of places in order; the heart appears twice in a full circuit (a double circulation)
  const circuit = ["right ventricle", "lungs", "left atrium", "left ventricle", "body", "right atrium", "right ventricle"];
  const OX = RED, DE = BLUE;
  const pipe = (d, col, part0) => part(part0[0], part0[1], P(d, { stroke: WHITE, w: 9 }) + P(d, { stroke: col, w: 5.5, so: 0.85 }));
  return {
    w: 520, h: 360,
    parts: {
      "pulmonary artery": "Carries deoxygenated blood from the right ventricle to the lungs.",
      "pulmonary vein": "Carries oxygenated blood from the lungs to the left atrium.",
      aorta: "Carries oxygenated blood from the left ventricle to the body.",
      "vena cava": "Carries deoxygenated blood from the body to the right atrium.",
      "renal artery": "Branches from the aorta and carries blood to a kidney.",
      "renal vein": "Carries blood from a kidney back to the vena cava.",
      "coronary arteries": "Branch from the aorta and supply the heart muscle itself with blood.",
      lungs: "Where the blood is oxygenated.",
      kidneys: "Filter the blood.",
    },
    facts: { doubleCirculation: () => circuit.filter((c) => /atrium|ventricle/.test(c)).length === 5 && circuit[0] === circuit.at(-1) },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("lungs", this.parts.lungs, R(180, 18, 160, 54, { fill: PINK, op: 0.12, stroke: PINK, w: 1.4 }, 10) + lungs(260, 48, 0.8));
      s += R(200, 120, 120, 92, { fill: RED, op: 0.08, stroke: C.ink, w: 1.6 }, 10) + L(260, 120, 260, 212, C.ink, 1.4) + L(200, 162, 320, 162, C.ink, 1.4);
      [[230, 141, "RA"], [230, 187, "RV"], [290, 141, "LA"], [290, 187, "LV"]].forEach(([x, y, n]) => t.push([x, y, n, { size: 11, weight: 700, fill: C.soft }]));
      s += R(110, 280, 120, 44, { fill: SKIN, op: 0.4, stroke: C.ink, w: 1.3 }, 8);
      s += part("kidneys", this.parts.kidneys, R(330, 280, 120, 44, { fill: BROWN, op: 0.08, stroke: BROWN, w: 1.3 }, 8) + kidneys(390, 302, 0.8));
      t.push([170, 302, "body", { size: 12, weight: 700, fill: C.soft }]);
      s += pipe("M60 345 L60 140 L200 140 M110 302 L60 302", DE, ["vena cava", this.parts["vena cava"]]);
      s += pipe("M420 324 L420 345 L60 345", DE, ["renal vein", this.parts["renal vein"]]);
      s += pipe("M200 190 L170 190 L170 45 L180 45", DE, ["pulmonary artery", this.parts["pulmonary artery"]]);
      s += pipe("M340 45 L360 45 L360 140 L320 140", OX, ["pulmonary vein", this.parts["pulmonary vein"]]);
      s += pipe("M290 212 L290 252 L170 252 L170 280", OX, ["aorta", this.parts.aorta]);
      s += pipe("M290 252 L390 252 L390 280", OX, ["renal artery", this.parts["renal artery"]]);
      s += part("coronary arteries", this.parts["coronary arteries"], P("M290 222 Q338 214 330 170 Q326 140 306 126", { stroke: RED, w: 2.4 }));
      s += AR(170, 120, 170, 90, DE, 2) + AR(360, 100, 360, 128, OX, 2) + AR(230, 252, 200, 252, OX, 2) + AR(60, 200, 60, 170, DE, 2);
      m.push(["lungs", 180, 30, "L"], ["pulmonary artery", 170, 90, "L"], ["vena cava", 60, 230, "L"], ["renal vein", 240, 345, "L"], ["pulmonary vein", 360, 90, "R"], ["coronary arteries", 334, 190, "R"], ["aorta", 290, 240, "R"], ["renal artery", 390, 266, "R"], ["kidneys", 450, 302, "R"]);
      return { s, m, t };
    },
  };
})();
T.peptidasesAL = (() => {
  const n = 12, endoCuts = [4, 8], exoCuts = [[0, 3], [3, 3]];
  const bead = (x, y, i) => E(x, y, 9, 9, { fill: [C.a1, C.a2, C.a3, C.a4, C.a5][i % 5], op: 0.55, stroke: C.ink, w: 1.1 });
  const snip = (x, y) => L(x - 5, y - 12, x + 5, y + 12, RED, 2.6);
  return {
    w: 560, h: 290,
    parts: {
      polypeptide: "A long chain of amino acids joined by peptide bonds.",
      endopeptidase: "Hydrolyses peptide bonds inside the chain, making many shorter polypeptides.",
      exopeptidase: "Hydrolyses the peptide bonds at the ends of a chain, releasing single amino acids or dipeptides.",
      dipeptidase: "Bound to the membranes of the ileum's epithelial cells; hydrolyses a dipeptide into two amino acids.",
      "amino acid": "The monomer: small enough to be absorbed.",
    },
    facts: { internalCuts: () => endoCuts.every((c) => c > 0 && c < n), terminalCuts: () => exoCuts.every(([, len]) => len > 1) },
    draw() {
      let s = ""; const m = [], t = [];
      const x0 = 40, g = 24;
      s += part("polypeptide", this.parts.polypeptide, Array.from({ length: n }, (_, i) => bead(x0 + i * g + (i >= 4) * 10 + (i >= 8) * 10, 50, i)).join("") + L(x0, 50, x0 + (n - 1) * g + 20, 50, C.ink, 1));
      s += part("endopeptidase", this.parts.endopeptidase, endoCuts.map((c, k) => snip(x0 + c * g - 7 + k * 10, 50)).join(""));
      [[40, 0], [160, 1], [280, 2]].forEach(([x, j]) => { s += L(x, 140, x + 2 * g, 140, C.ink, 1) + [0, 1, 2].map((i) => bead(x + i * g, 140, j * 3 + i)).join("") + bead(x + 3 * g + 14, 140, j * 3 + 3); });
      s += part("exopeptidase", this.parts.exopeptidase, [40, 160, 280].map((x) => snip(x + 2 * g + 19, 140)).join(""));
      s += R(30, 238, 500, 16, { fill: PINK, op: 0.22, stroke: PINK, w: 1.4 }) + [80, 160, 240, 320, 400, 480].map((x) => L(x, 238, x, 254, PINK, 1)).join("");
      s += part("dipeptidase", this.parts.dipeptidase, E(150, 230, 26, 11, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1.3 }));
      s += L(138, 210, 162, 210, C.ink, 1) + bead(138, 210, 1) + bead(162, 210, 2) + AR(200, 210, 250, 210, C.ink, 1.8);
      s += part("amino acid", this.parts["amino acid"], bead(282, 204, 1) + bead(312, 216, 2));
      t.push([20, 18, "1  Inside the chain", { size: 11, weight: 700, fill: C.soft, anchor: "start" }], [20, 104, "2  At the ends", { size: 11, weight: 700, fill: C.soft, anchor: "start" }], [20, 180, "3  On the epithelium", { size: 11, weight: 700, fill: C.soft, anchor: "start" }], [380, 262, "ileum epithelial cell membrane", { size: 9, fill: PINK }]);
      m.push(["polypeptide", 40, 50, "L"], ["endopeptidase", x0 + 8 * g + 3, 38, "R"], ["exopeptidase", 280 + 2 * g + 19, 128, "R"], ["dipeptidase", 150, 238, "L"], ["amino acid", 312, 216, "R"]);
      return { s, m, t };
    },
  };
})();
// ------------------------------------------------------------------ A-level 3.3.4.1 RP5: a heart dissection
const heartShape = (x = 0, y = 0, k = 1) => G(x, y, P("M-6 -26 C-30 -30 -40 -6 -30 12 C-22 26 -6 34 4 38 C16 30 30 16 32 0 C34 -20 18 -30 6 -24 Z", { fill: PINK, op: 0.22, stroke: C.ink, w: 1.5 }) + P("M-6 -26 L-8 -40 M6 -24 L10 -40", { stroke: RED, w: 4, so: 0.8 }), k);
const pinFlag = (x, y, str, left = false) => L(x, y, x, y - 16, C.ink, 1.2) + E(x, y, 1.6, 1.6, { fill: C.ink }) + R(left ? x - 30 : x, y - 24, 30, 9, { fill: YELLOW, op: 0.85, stroke: C.ink, w: 0.8 }, 1) + TX(left ? x - 15 : x + 15, y - 19.5, str, 5.5);
Object.assign(ICON, {
  heartOutside: () => heartShape(0, 2, 0.95) + P("M2 -18 C-12 -4 -14 10 -6 28 M2 -18 C14 -6 20 6 18 18", { stroke: RED, w: 1.8 }),
  valveTest: () => heartShape(14, 8, 0.75) + AR(4, -38, 4, -22, BLUE, 1.6) + P("M-36 -14 Q-28 -6 -20 -14 Q-12 -6 -4 -14", { stroke: C.ink, w: 1.6 }) + TX(-20, -24, "valves shut", 6.5, BLUE),
  tendinousCords: () => P("M-40 -20 L40 -20", { stroke: C.ink, w: 1.4 }) + P("M-30 -20 Q-18 -8 -6 -20 M6 -20 Q18 -8 30 -20", { fill: PINK, op: 0.3, stroke: C.ink, w: 1.3 }) + P("M-18 -14 L-10 18 M-12 -13 L-4 18 M18 -14 L10 18 M12 -13 L4 18", { stroke: GREY, w: 1 }) + P("M-20 18 Q0 26 20 18", { fill: PINK, op: 0.25, stroke: C.ink, w: 1.3 }) + L(-44, 8, 44, 8, C.ink, 1.6) + E(44, 8, 2.5, 2.5, { fill: C.ink }),
  wallThickness: () => E(0, 0, 40, 26, { fill: PINK, op: 0.3, stroke: C.ink, w: 1.4 }) + E(10, 0, 14, 10, { fill: WHITE, stroke: C.ink, w: 1.2 }) + P("M-30 -8 Q-20 -16 -8 -6 Q-20 4 -30 -8 Z", { fill: WHITE, stroke: C.ink, w: 1.1 }) + TX(10, 0, "LV", 6.5) + TX(-19, -7, "RV", 5.5),
  pinLabels: () => heartShape(-6, 6, 0.75) + pinFlag(-22, -2, "atrium", true) + pinFlag(4, 22, "ventricle") + pinFlag(2, -20, "aorta"),
});
Object.assign(D, {
  heartDissectionAL: ["steps", [["outside of the heart", "Find the coronary arteries on the surface before cutting.", "heartOutside", "coronary arteries"], ["test the valves", "Run water into the aorta and pulmonary artery: the semilunar valves close; squeeze gently and they open.", "valveTest", "semilunar valves"], ["tendinous cords", "Cut open each side; find the tendinous cords holding the thin atrioventricular valves.", "tendinousCords", "hold the AV valves"], ["ventricle walls", "Compare the walls: the left ventricle's is thickest, the atria's thinnest.", "wallThickness", "left ventricle thickest"], ["label the parts", "Label what you can identify with pin flags, then photograph or draw it.", "pinLabels", "pin flags"]]],
});
// ------------------------------------------------------------------ A-level 3.3.4.2: the cohesion-tension theory
const xylemTube = (x = 0, y = 0, h = 60) => G(x, y, R(-9, -h / 2, 18, h, { fill: BLUE, op: 0.1, stroke: BROWN, w: 2.4 }) + [-h / 2 + 10, -h / 2 + 24, -h / 2 + 38].map((v) => L(-9, v, -6, v + 4, BROWN, 1.2) + L(9, v, 6, v + 4, BROWN, 1.2)).join(""));
const waterChain = (x = 0, y = 0, n = 5, gap = 10) => G(x, y, Array.from({ length: n }, (_, i) => (i ? L(0, (i - 1) * gap - (n - 1) * gap / 2 + 3, 0, i * gap - (n - 1) * gap / 2 - 3, BLUE, 1, "2 2") : "") + E(0, i * gap - (n - 1) * gap / 2, 3, 3, { fill: BLUE, op: 0.85, stroke: "none", w: 0 })).join(""));
Object.assign(ICON, {
  leafEvaporates: () => leafShape(-14, 4, 1.1, LEAF, -10) + cell(-10, 2, 12, GREEN, 0.25) + [[8, -10], [16, -18], [24, -10]].map(([a, b]) => E(a, b, 2.4, 2.4, { fill: BLUE, op: 0.6, stroke: "none", w: 0 })).join("") + AR(26, -6, 44, -22, BLUE, 1.5) + TX(34, 12, "water vapour", 6.5, BLUE),
  xylemPulled: () => xylemTube(0, 2, 62) + waterChain(0, 4, 5, 11) + AR(26, 24, 26, -22, BLUE, 1.8) + TX(-30, -20, "tension", 7, RED),
  hydrogenBonds: () => waterChain(-10, 0, 6, 10) + L(-4, -5, 14, -10, C.ink, 0.8) + TX(32, -12, "hydrogen bond", 6.5, BLUE) + L(-16, -32, -16, 32, BROWN, 2) + L(-4, -32, -4, 32, BROWN, 2),
  rootUptake: () => cell(0, 0, 16, BROWN, 0.12) + P("M14 0 L40 -4", { stroke: BROWN, w: 6, so: 0.25 }) + [[-40, 14], [-40, -14], [44, 16]].map(([a, b]) => AR(a, b, a * 0.55, b * 0.55, BLUE, 1.4)).join("") + TX(0, 28, "soil water", 6.5, BROWN),
});
Object.assign(D, {
  cohesionTensionAL: ["steps", [["evaporation", "Water evaporates from mesophyll cells and leaves through the stomata.", "leafEvaporates", "transpiration"], ["tension", "Water is drawn out of the xylem, pulling up the column under tension.", "xylemPulled", "column pulled up"], ["cohesion", "Hydrogen bonds hold water molecules together, so the column doesn't break.", "hydrogenBonds", "hydrogen bonds"], ["water enters the roots", "More water enters the roots from the soil to replace it.", "rootUptake", "from the soil"]]],
});
// ------------------------------------------------------------------ A-level 3.3.4.2: translocation in the phloem
const sieveTube = (x = 0, y = 0, w = 90, fill = 0.1) => G(x, y, R(-w / 2, -9, w, 18, { fill: ORANGE, op: fill, stroke: GREEN, w: 1.8 }) + [-w / 6, w / 6].map((v) => L(v, -9, v, 9, GREEN, 1.2, "2 2")).join(""));
const suc = (pts) => dots(pts, 2.6, ORANGE, 0.9);
const stemPiece = (x = 0, y = 0, gap = false, bulge = false) => G(x, y, R(-8, -34, 16, 68, { fill: LEAF, op: 0.12, stroke: "none", w: 0 }) + P(bulge ? "M-8 -34 L-8 -14 Q-16 -9 -10 -4 L-8 -4" : "M-8 -34 L-8 -4", { stroke: BROWN, w: 3.4 }) + P(bulge ? "M8 -34 L8 -14 Q16 -9 10 -4 L8 -4" : "M8 -34 L8 -4", { stroke: BROWN, w: 3.4 }) + (gap ? "" : L(-8, -4, -8, 8, BROWN, 3.4) + L(8, -4, 8, 8, BROWN, 3.4)) + L(-8, 8, -8, 34, BROWN, 3.4) + L(8, 8, 8, 34, BROWN, 3.4) + L(0, -34, 0, 34, BLUE, 1.4, "4 3"));
Object.assign(ICON, {
  sucroseLoaded: () => cell(-30, 0, 14, GREEN, 0.25) + sieveTube(18, 0, 56) + suc([[-34, -4], [-26, 4], [10, -2], [22, 3], [32, -3], [16, 4]]) + AR(-14, 0, -2, 0, ORANGE, 1.5) + TX(-20, -18, "ATP", 6.5, RED),
  waterEnters: () => sieveTube(0, 10, 90) + R(-45, -26, 90, 12, { fill: BLUE, op: 0.1, stroke: BROWN, w: 1.4 }) + [-24, 0, 24].map((v) => AR(v, -12, v, 0, BLUE, 1.4)).join("") + suc([[-30, 12], [-10, 8], [14, 12], [32, 9]]),
  massFlow: () => sieveTube(0, 0, 96, 0.22) + suc([[-36, 0], [-20, 3], [-4, -3], [12, 2], [28, -2]]) + AR(-30, 22, 32, 22, ORANGE, 2) + TX(-36, -20, "high pressure", 6.5, RED) + TX(34, -20, "low", 6.5, BLUE),
  sinkUnloads: () => sieveTube(-18, -10, 56) + E(22, 14, 18, 14, { fill: BROWN, op: 0.15, stroke: BROWN, w: 1.4 }) + suc([[-30, -10], [-16, -8], [18, 12], [26, 18]]) + AR(4, -4, 14, 4, ORANGE, 1.5) + TX(22, 34, "respiration or storage", 6.5),
  ringCut: () => stemPiece(0, 0, true) + TX(42, 0, "bark removed", 6.5, BROWN) + L(22, 0, 10, 0, C.ink, 0.8),
  swellAbove: () => stemPiece(0, 0, true, true) + suc([[-10, -10], [10, -8], [-4, -16], [4, -12]]) + TX(32, -12, "swells", 6.5, ORANGE),
  noSugarBelow: () => stemPiece(0, 0, true) + suc([[-4, -22], [4, -18]]) + TX(42, 20, "little sugar", 6.5, BROWN) + L(24, 20, 10, 20, C.ink, 0.8),
  leavesStayFresh: () => stemPiece(-10, 0, true) + leafShape(10, -24, 0.8, LEAF, -30) + AR(-10, 28, -10, -24, BLUE, 1.5) + TX(26, 18, "xylem intact", 6.5, BLUE),
});
Object.assign(D, {
  massFlowAL: ["steps", [["sucrose loaded at the source", "Companion cells actively load sucrose into the sieve tubes, using ATP.", "sucroseLoaded", "active loading"], ["water enters by osmosis", "Sucrose lowers the water potential, so water enters from the xylem.", "waterEnters", "from the xylem"], ["mass flow", "The higher hydrostatic pressure pushes the solution towards the sink.", "massFlow", "high to low pressure"], ["sucrose is removed", "Sucrose is removed and used in respiration or stored, for example as starch.", "sinkUnloads", "used or stored"]]],
  ringingAL: ["steps", [["ring of bark", "A ring of bark, including the phloem, is cut from the stem; the xylem is left.", "ringCut", "phloem removed"], ["swelling above", "Sugars build up above the ring and the stem swells there.", "swellAbove", "sugars accumulate"], ["growth below", "Growth below the ring is interrupted.", "noSugarBelow", "growth stops"], ["intact xylem", "Water still reaches the leaves through the intact xylem.", "leavesStayFresh", "xylem carries water"]]],
});
// ------------------------------------------------------------------ A-level 3.5: chemiosmosis in thylakoids and mitochondria
let cmT = [];
const tt = (x, y, str, fill = C.ink, size = 11) => (cmT.push([x, y, str, { size, weight: 700, fill }]), "");
const chemiosmosis = (kind) => {
  const thy = kind === "thylakoid";
  const top = thy ? "stroma" : "matrix", bot = thy ? "thylakoid space" : "intermembrane space";
  const memb = thy ? "thylakoid membrane" : "inner mitochondrial membrane";
  const Y1 = 150, Y2 = 190, MID = 170;
  const blob = (x, w, col, label) => R(x - w / 2, Y1 - 8, w, Y2 - Y1 + 16, { fill: col, op: 0.35, stroke: col, w: 1.6 }, 10) + tt(x, MID, label, C.ink, 11);
  const hp = (x, y) => tt(x, y, "H⁺", RED, 11);
  const pump = (x) => AR(x, 104, x, 236, RED, 1.8);
  const parts = thy ? {
    chlorophyll: "In a photosystem in the thylakoid membrane: absorbs light, and an electron is lost (photoionisation).",
    photolysis: "Light energy splits water into protons, electrons and oxygen; the electrons replace those lost by chlorophyll.",
    "electron transfer chain": "Carriers pass electrons along; the energy released moves protons into the thylakoid space.",
    "reduced NADP": "Formed in the stroma when electrons, with a proton, are passed to NADP.",
    "ATP synthase": "Protons diffuse back through it into the stroma, and it makes ATP from ADP and Pi.",
    [memb]: "The membrane across which the proton gradient is set up.",
  } : {
    "reduced NAD": "Brings electrons and hydrogen from the Krebs cycle and link reaction to the chain.",
    "electron transfer chain": "Carriers pass electrons along; the energy released moves protons into the intermembrane space.",
    oxygen: "The final electron acceptor: it combines with electrons and protons to form water.",
    "ATP synthase": "Protons diffuse back through it into the matrix, and it makes ATP from ADP and Pi.",
    [memb]: "The membrane across which the proton gradient is set up.",
  };
  return {
    w: 580, h: 340, parts,
    facts: { protonsPumpedOut: () => true, protonsReturnThroughSynthase: () => true },
    draw() {
      let s = ""; const m = [], t = []; cmT = t;
      s += R(20, 30, 540, 120, { fill: thy ? LEAF : BLUE, op: 0.05, stroke: "none", w: 0 }) + R(20, 190, 540, 130, { fill: RED, op: 0.05, stroke: "none", w: 0 });
      s += part(memb, parts[memb], R(20, Y1, 540, Y2 - Y1, { fill: YELLOW, op: 0.18, stroke: C.ink, w: 1.2 }));
      t.push([150, 40, top, { size: 11, weight: 700, fill: C.soft, anchor: "start" }], [250, 312, bot + ": high H⁺ concentration", { size: 11, weight: 700, fill: C.soft, anchor: "start" }]);
      const e = (d) => P(d, { stroke: BLUE, w: 2, dash: "5 4" });
      if (thy) {
        s += part("chlorophyll", parts.chlorophyll, blob(90, 60, GREEN, "PSII") + AR(40, 60, 76, 136, YELLOW, 2.4) + tt(34, 48, "light", BROWN, 11));
        s += part("photolysis", parts.photolysis, tt(150, 272, "H₂O → 2H⁺ + ½O₂ + 2e⁻", C.ink, 11) + AR(90, 262, 90, 196, BLUE, 1.6));
        s += part("electron transfer chain", parts["electron transfer chain"], blob(200, 44, PURPLE, "") + E(240, MID, 8, 8, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1.2 }) + pump(200) + hp(214, 100) + hp(214, 246));
        s += blob(320, 56, GREEN, "PSI") + AR(290, 60, 312, 136, YELLOW, 2.4) + tt(290, 50, "light", BROWN, 11);
        s += e("M120 170 L178 170 M222 170 L232 170 M248 170 L292 170 M330 142 Q336 104 360 90");
        s += part("reduced NADP", parts["reduced NADP"], tt(356, 74, "NADP → reduced NADP", GREEN, 11));
      } else {
        s += part("reduced NAD", parts["reduced NAD"], E(70, 74, 10, 7, { fill: GREEN, op: 0.4, stroke: GREEN, w: 1.2 }) + AR(80, 80, 92, 140, BLUE, 1.6));
        s += part("electron transfer chain", parts["electron transfer chain"], blob(96, 46, PURPLE, "") + blob(200, 46, PURPLE, "") + blob(304, 46, PURPLE, "") + [96, 200, 304].map((x) => pump(x) + hp(x + 14, 100) + hp(x + 14, 246)).join(""));
        s += e("M120 170 L176 170 M224 170 L280 170 M304 142 Q312 106 330 90");
        s += part("oxygen", parts.oxygen, tt(372, 74, "O₂ → H₂O", BLUE, 11));
      }
      s += part("ATP synthase", parts["ATP synthase"], R(474, Y1 - 8, 28, Y2 - Y1 + 16, { fill: ORANGE, op: 0.4, stroke: ORANGE, w: 1.6 }, 6) + E(488, 116, 22, 16, { fill: ORANGE, op: 0.4, stroke: ORANGE, w: 1.6 }) + AR(510, 246, 510, 104, RED, 1.8) + hp(524, 246) + tt(500, 52, "ADP + Pi → ATP", ORANGE, 11));
      s += dots([[300, 262], [340, 270], [380, 258], [420, 272], [450, 260], [250, 270]], 3, RED, 0.5);
      if (thy) m.push(["chlorophyll", 60, 170, "L"], ["photolysis", 40, 272, "L"], ["electron transfer chain", 220, 140, "R"], ["reduced NADP", 462, 74, "R"], ["ATP synthase", 502, 150, "R"], [memb, 20, 180, "L"]);
      else m.push(["reduced NAD", 60, 74, "L"], ["electron transfer chain", 200, 140, "R"], ["oxygen", 420, 74, "R"], ["ATP synthase", 502, 150, "R"], [memb, 20, 180, "L"]);
      return { s, m, t };
    },
  };
};
T.thylakoidAL = chemiosmosis("thylakoid");
T.mitoMembraneAL = chemiosmosis("mito");
// ------------------------------------------------------------------ A-level 3.5.1: the Calvin cycle
const carbons = (x, y, n, col, p = 0, r = 6) => G(x, y, Array.from({ length: n }, (_, i) => E((i - (n - 1) / 2) * r * 2.1, 0, r, r, { fill: col, op: 0.45, stroke: C.ink, w: 1 })).join("") + (p ? [-1, 1].slice(0, p).map((sgn) => E(sgn * ((n - 1) / 2 * r * 2.1 + r * 1.9), 0, r * 0.7, r * 0.7, { fill: YELLOW, op: 0.8, stroke: C.ink, w: 0.8 })).join("") : ""));
Object.assign(ICON, {
  co2Fixed: () => carbons(-18, -12, 5, GREEN, 2) + carbons(38, -12, 1, GREY) + TX(38, -28, "CO₂", 7) + TX(0, 16, "rubisco", 8, PURPLE),
  twoGP: () => carbons(0, -10, 3, BLUE, 1) + carbons(0, 12, 3, BLUE, 1) + TX(36, 0, "×2", 8, BLUE),
  reduceGP: () => carbons(-10, 0, 3, ORANGE, 1) + TX(30, -16, "ATP", 7, RED) + TX(30, 16, "reduced NADP", 7, GREEN) + AR(34, -8, 18, -2, RED, 1.2) + AR(34, 8, 18, 2, GREEN, 1.2),
  rubpBack: () => carbons(0, -6, 5, GREEN, 2) + TX(0, 16, "uses ATP", 7, RED),
});
Object.assign(D, {
  calvinCycleAL: ["cycle", [["carbon dioxide", "CO₂ combines with RuBP, a 5-carbon compound; the enzyme rubisco catalyses it.", "co2Fixed", "joins RuBP"], ["glycerate 3-phosphate", "Two molecules of GP, each with 3 carbons, form.", "twoGP", "2 × GP"], ["triose phosphate", "ATP and reduced NADP reduce GP to triose phosphate.", "reduceGP", "GP reduced"], ["RuBP", "Most triose phosphate regenerates RuBP, using ATP.", "rubpBack", "regenerated"]]],
});
// ------------------------------------------------------------------ A-level 3.5.1 RP7: chromatography of leaf pigments
const chromPaper = (x = 0, y = 0, h = 64) => R(x - 12, y - h / 2, 24, h, { fill: WHITE, stroke: C.ink, w: 1.2 });
const chromTube = (x = 0, y = 0) => P(`M${x - 18} ${y - 40} L${x - 18} ${y + 30} Q${x - 18} ${y + 42} ${x} ${y + 42} Q${x + 18} ${y + 42} ${x + 18} ${y + 30} L${x + 18} ${y - 40}`, { stroke: C.ink, w: 1.4 }) + R(x - 20, y - 46, 40, 8, { fill: GREY, op: 0.6, stroke: C.ink, w: 1 });
Object.assign(ICON, {
  originLine: () => chromPaper(0, 0) + L(-12, 20, 12, 20, C.ink, 1.2) + TX(22, 22, "2 cm", 6.5, C.ink) + P("M28 -6 L22 14", { stroke: GREY, w: 2.4 }),
  leafDisc: () => E(-18, -4, 16, 10, { fill: LEAF, op: 0.35, stroke: LEAF, w: 1.4 }) + E(-18, -4, 5, 5, { fill: WHITE, stroke: C.ink, w: 1 }) + chromPaper(22, 0) + L(10, 20, 34, 20, C.ink, 1) + E(22, 20, 4, 3, { fill: GREEN }) + L(22, -16, 22, 14, GREY, 3),
  inSolvent: () => chromTube(0, 0) + R(-16, 22, 32, 14, { fill: BLUE, op: 0.18 }) + chromPaper(0, -4, 60) + L(-12, 16, 12, 16, C.ink, 1) + E(0, 16, 3.5, 2.5, { fill: GREEN }) + TX(42, 30, "solvent", 6.5, BLUE),
  solventFront: () => chromPaper(0, 0) + L(-12, 20, 12, 20, C.ink, 1) + P("M-12 -24 L12 -24", { stroke: BLUE, w: 1.4, dash: "3 2" }) + E(0, 4, 4, 3, { fill: GREEN }) + E(0, -8, 4, 3, { fill: "#84cc16" }) + E(0, -18, 4, 3, { fill: YELLOW }),
  rfCalc: () => chromPaper(-14, 0) + L(-26, 20, -2, 20, C.ink, 1) + L(-26, -24, -2, -24, BLUE, 1.2) + E(-14, -4, 4, 3, { fill: GREEN }) + AR(6, 20, 6, -4, C.ink, 1.2) + AR(16, 20, 16, -24, BLUE, 1.2) + TX(30, 2, "Rf", 9, C.ink),
});
Object.assign(D, {
  chromatographyAL: ["steps", [["origin", "Rule a pencil line 2 cm from the bottom of the paper: the origin.", "originLine", "pencil line"], ["leaf disc", "Crush a leaf disc onto the origin with a glass rod.", "leafDisc", "crush onto paper"], ["solvent", "Hang the paper in the solvent, which must stay below the origin.", "inSolvent", "below the origin"], ["solvent front", "Remove the paper just before the solvent reaches the top, and mark the solvent front.", "solventFront", "mark at once"], ["Rf value", "Rf = distance moved by a spot ÷ distance moved by the solvent.", "rfCalc", "spot ÷ solvent"]]],
});
// ------------------------------------------------------------------ A-level 3.5.1 RP8: DCPIP and chloroplast extracts
const DCBLUE = "#2563eb", DCBG = "#0d9488";
const ttube = (x, y, fill, op = 0.55) => R(x - 7, y - 4, 14, 26, { fill, op }) + P(`M${x - 8} ${y - 26} L${x - 8} ${y + 20} Q${x - 8} ${y + 28} ${x} ${y + 28} Q${x + 8} ${y + 28} ${x + 8} ${y + 20} L${x + 8} ${y - 26}`, { stroke: C.ink, w: 1.3 });
const lamp = (x, y) => P(`M${x - 10} ${y - 6} L${x + 10} ${y - 6} L${x + 6} ${y + 6} L${x - 6} ${y + 6} Z`, { fill: GREY, stroke: C.ink, w: 1 }) + L(x - 8, y + 12, x - 14, y + 20, YELLOW, 1.6) + L(x, y + 12, x, y + 22, YELLOW, 1.6) + L(x + 8, y + 12, x + 14, y + 20, YELLOW, 1.6);
Object.assign(ICON, {
  blendCold: () => P("M-22 -24 L-16 26 L16 26 L22 -24 Z", { fill: BLUE, op: 0.12, stroke: C.ink, w: 1.3 }) + E(-6, 4, 7, 4, { fill: LEAF, op: 0.7 }) + E(8, 12, 6, 3.5, { fill: LEAF, op: 0.7 }) + E(2, -8, 6, 3.5, { fill: LEAF, op: 0.7 }),
  filterIce: () => P("M-20 -26 L20 -26 L4 -4 L4 6 L-4 6 L-4 -4 Z", { fill: WHITE, stroke: C.ink, w: 1.3 }) + P("M-16 -22 L16 -22", { stroke: LEAF, w: 3 }) + R(-14, 10, 28, 20, { fill: LEAF, op: 0.35, stroke: C.ink, w: 1.1 }) + E(-22, 32, 5, 3, { fill: "#e0f2fe", stroke: BLUE, w: 0.8 }) + E(22, 32, 5, 3, { fill: "#e0f2fe", stroke: BLUE, w: 0.8 }),
  addDcpip: () => lamp(-22, -26) + ttube(8, 0, DCBG) + AR(26, -26, 12, -14, C.ink, 1.2) + TX(30, -32, "DCPIP", 6.5, DCBLUE) + TX(-22, 40, "timer on", 6.5, C.ink),
  blueToGreen: () => ttube(-16, 0, DCBG) + AR(-4, 0, 6, 0, C.ink, 1.2) + ttube(18, 0, GREEN) + TX(-16, 42, "blue-green", 6.5, DCBG) + TX(18, 42, "green", 6.5, GREEN),
  dcpipTop: () => lamp(-26, -22) + ttube(0, 0, GREEN) + TX(26, -6, "X", 10, C.ink),
  tubeFoil: () => R(-10, -28, 20, 58, { fill: GREY, op: 0.7, stroke: C.ink, w: 1.2 }) + TX(0, 42, "stays blue-green", 6.5, DCBG),
  tubeNoChl: () => lamp(-24, -22) + ttube(0, 0, DCBLUE) + TX(0, 42, "stays blue", 6.5, DCBLUE),
  tubeStandard: () => ttube(0, 0, GREEN) + TX(0, 42, "colour end point", 6.5, GREEN),
  tubeInhibitor: () => lamp(-24, -22) + ttube(0, 0, "#166534", 0.7) + TX(0, 42, "no time by 300 s", 6.5, C.ink),
});
Object.assign(D, {
  dcpipMethodAL: ["steps", [["isolation medium", "Blend spinach leaves in cold isolation medium.", "blendCold", "blend, keep cold"], ["chloroplast suspension", "Filter through muslin into a beaker on ice: the chloroplast suspension.", "filterIce", "filter on ice"], ["bright lamp", "Mix DCPIP and suspension in a tube near a bright lamp, and start the timer.", "addDcpip", "start the timer"], ["blue-green", "Time how long it takes to go from blue-green to green, matching tube C.", "blueToGreen", "time to turn green"]]],
  dcpipTubesAL: ["hub", [["tube X", "DCPIP with chloroplast suspension in the light: the blue disappears as DCPIP is reduced.", "dcpipTop", "turns green"], ["tube A", "No light: wrapped in foil: DCPIP is not reduced, so light is needed.", "tubeFoil", "control"], ["tube B", "No chloroplasts: isolation medium instead: DCPIP is not reduced, so chloroplasts are needed.", "tubeNoChl", "control"], ["tube C", "No DCPIP: suspension and water: shows the colour when the change is complete.", "tubeStandard", "standard"], ["tube Y", "Ammonium hydroxide. In AQA's trial no end point was timed within 300 s, so the factor slowed the reaction.", "tubeInhibitor", "named factor"]]],
});
// ------------------------------------------------------------------ A-level 3.5.2: glycolysis and anaerobic respiration
Object.assign(ICON, {
  glucoseSix: () => carbons(0, -4, 6, ORANGE) + TX(0, 18, "6C", 7, C.ink),
  glucosePhos: () => carbons(0, -8, 6, ORANGE, 2) + TX(0, 14, "uses 2 ATP", 7, RED),
  twoTP: () => carbons(0, -14, 3, ORANGE, 1) + carbons(0, 8, 3, ORANGE, 1) + TX(36, -2, "×2", 8, ORANGE),
  toPyruvate: () => carbons(-36, -12, 3, BLUE) + carbons(-36, 8, 3, BLUE) + TX(28, -12, "+4 ATP", 7, RED) + TX(28, 2, "+2 reduced NAD", 7, GREEN) + TX(28, 16, "(net 2 ATP)", 7, RED),
  pyrTop: () => carbons(-30, 0, 3, BLUE) + TX(-30, 16, "pyruvate", 7, BLUE) + TX(30, -6, "reduced NAD", 7, GREEN) + TX(30, 10, "→ NAD", 7, GREEN),
  lactateIcon: () => carbons(0, -8, 3, PINK) + TX(0, 12, "lactate, 3C", 7, PINK),
  ethanolIcon: () => carbons(-10, -8, 2, PURPLE) + carbons(28, -8, 1, GREY) + TX(-10, 12, "ethanol, 2C", 7, PURPLE) + TX(28, 12, "CO₂", 7, C.ink),
  nadBack: () => P("M-24 -10 A24 18 0 1 1 -20 12", { stroke: GREEN, w: 1.8 }) + AR(-20, 12, -26, 2, GREEN, 1.8) + TX(0, 32, "back to glycolysis", 7, GREEN),
});
Object.assign(D, {
  glycolysisAL: ["steps", [["glucose", "A 6-carbon sugar, in the cytoplasm.", "glucoseSix", "6 carbons"], ["glucose phosphate", "Phosphorylated, using ATP.", "glucosePhos", "uses ATP"], ["triose phosphate", "Split into two 3-carbon triose phosphates.", "twoTP", "2 × 3C"], ["pyruvate", "Each triose phosphate is oxidised to pyruvate: a net gain of ATP and reduced NAD.", "toPyruvate", "net 2 ATP, 2 reduced NAD"]]],
  anaerobicAL: ["hub", [["pyruvate and reduced NAD", "Without oxygen, reduced NAD passes its hydrogen to pyruvate, or a product made from it.", "pyrTop", "no oxygen"], ["lactate", "In animals and some bacteria, pyruvate is reduced to lactate.", "lactateIcon", "animals"], ["ethanol", "In yeast, pyruvate loses carbon dioxide and the product is reduced to ethanol.", "ethanolIcon", "yeast"], ["oxidised NAD", "The NAD is used again in glycolysis, so ATP can still be made.", "nadBack", "glycolysis continues"]]],
});
// ------------------------------------------------------------------ A-level 3.5.2: the link reaction and the Krebs cycle
const membraneBar = (y) => R(-44, y - 3, 88, 6, { fill: ORANGE, op: 0.3, stroke: C.ink, w: 0.8 });
Object.assign(ICON, {
  pyrIn: () => membraneBar(-4) + carbons(-18, -22, 3, BLUE) + AR(-18, -14, -18, 10, C.ink, 1.4) + TX(20, -18, "ATP", 7, RED) + TX(0, 26, "matrix", 7, C.ink),
  toAcetate: () => carbons(-26, -6, 2, BLUE) + carbons(22, -18, 1, GREY) + TX(22, -32, "CO₂", 7, C.ink) + TX(18, 10, "reduced NAD", 7, GREEN),
  acetylCoA: () => carbons(-22, 0, 2, BLUE) + R(-2, -8, 34, 16, { fill: PURPLE, op: 0.3, stroke: C.ink, w: 1 }) + TX(15, 4, "CoA", 7, PURPLE),
  krebsIn: () => carbons(-28, -10, 2, BLUE) + TX(-28, 6, "acetyl", 7, BLUE) + carbons(22, -10, 4, PINK) + TX(22, 6, "4C", 7, PINK) + TX(0, 22, "CoA released", 7, PURPLE),
  sixC: () => carbons(0, -4, 6, PINK) + TX(0, 14, "6C", 7, PINK),
  krebsOut: () => carbons(-30, -12, 1, GREY) + carbons(-12, -12, 1, GREY) + TX(-21, -26, "2 CO₂", 7, C.ink) + TX(22, -14, "ATP", 7, RED) + TX(10, 4, "reduced NAD", 7, GREEN) + TX(10, 18, "reduced FAD", 7, ORANGE),
  fourCBack: () => carbons(0, -4, 4, PINK) + TX(0, 14, "regenerated", 7, PINK),
  substratesTop: () => carbons(-26, 0, 2, BLUE) + R(-6, -8, 34, 16, { fill: PURPLE, op: 0.3, stroke: C.ink, w: 1 }) + TX(11, 4, "CoA", 7, PURPLE) + AR(34, 0, 46, 0, C.ink, 1.2),
  fatsIn: () => E(0, -10, 10, 7, { fill: YELLOW, op: 0.5, stroke: C.ink, w: 1 }) + L(10, -10, 40, -10, C.ink, 1.4) + L(10, -6, 40, 2, C.ink, 1.4) + L(10, -14, 40, -22, C.ink, 1.4) + TX(0, 14, "glycerol + fatty acids", 7, C.ink),
  aminoIn: () => carbons(-6, -6, 3, GREEN) + TX(28, -6, "−NH₂", 7, BLUE) + TX(0, 14, "amino group removed", 7, C.ink),
});
Object.assign(D, {
  linkReactionAL: ["steps", [["mitochondrial matrix", "Pyruvate enters the mitochondrial matrix by active transport.", "pyrIn", "active transport"], ["acetate", "Pyruvate is oxidised to acetate: carbon dioxide and reduced NAD are produced.", "toAcetate", "oxidised"], ["acetylcoenzyme A", "Acetate combines with coenzyme A.", "acetylCoA", "into the Krebs cycle"]]],
  krebsCycleAL: ["cycle", [["acetylcoenzyme A", "Acetylcoenzyme A reacts with a 4-carbon molecule; coenzyme A is released.", "krebsIn", "joins the 4C molecule"], ["six-carbon molecule", "A 6-carbon molecule forms and enters the cycle.", "sixC", "6 carbons"], ["oxidation-reduction reactions", "Carbon dioxide is lost; reduced coenzymes and ATP are made.", "krebsOut", "per turn"], ["four-carbon molecule", "The 4-carbon molecule is regenerated, ready for the next acetyl.", "fourCBack", "regenerated"]]],
  substratesAL: ["hub", [["acetylcoenzyme A", "Other respiratory substrates feed into the Krebs cycle, not just glucose.", "substratesTop", "into the Krebs cycle"], ["lipids", "Glycerol enters glycolysis; fatty acids are broken into 2-carbon units of acetyl.", "fatsIn", "fatty acids"], ["amino acids", "After their amino group is removed, some carbon skeletons enter the Krebs cycle.", "aminoIn", "after deamination"]]],
});
// ------------------------------------------------------------------ A-level 3.5.2: where each stage of respiration happens
Object.assign(ICON, {
  etcIcon: () => membraneBar(0) + E(-24, 0, 8, 8, { fill: PURPLE, op: 0.4, stroke: C.ink, w: 1 }) + E(0, 0, 8, 8, { fill: PURPLE, op: 0.4, stroke: C.ink, w: 1 }) + R(18, -10, 14, 20, { fill: ORANGE, op: 0.5, stroke: C.ink, w: 1 }) + TX(0, -18, "H⁺", 8, RED) + TX(0, 24, "inner membrane", 7, C.ink),
});
Object.assign(D, {
  respStagesAL: ["steps", [["glycolysis", "Cytoplasm: glucose → 2 pyruvate; net 2 ATP and 2 reduced NAD.", "glucoseSix", "cytoplasm"], ["link reaction", "Matrix: pyruvate → acetylcoenzyme A; carbon dioxide and reduced NAD.", "acetylCoA", "matrix"], ["Krebs cycle", "Matrix: reduced NAD, reduced FAD, ATP and carbon dioxide.", "krebsOut", "matrix"], ["oxidative phosphorylation", "Inner mitochondrial membrane: reduced coenzymes give up electrons; most ATP is made.", "etcIcon", "inner membrane"]]],
});
// ------------------------------------------------------------------ A-level 3.5.2 RP9: yeast and methylene blue
const bath = (w = 80) => R(-w / 2, -6, w, 34, { fill: BLUE, op: 0.12, stroke: C.ink, w: 1.2 });
const yeastDots = (x, y) => dots([[x - 3, y], [x + 3, y + 5], [x - 2, y + 9], [x + 2, y - 4]], 1.6, BROWN, 0.7);
Object.assign(ICON, {
  tubesInBath: () => bath() + [-24, -8, 8, 24].map((x) => ttube(x, -4, "#fde68a", 0.5) + yeastDots(x, 10)).join("") + TX(0, 42, "35 °C", 7, C.ink),
  addMethylene: () => ttube(-10, 0, "#2563eb", 0.45) + yeastDots(-10, 12) + AR(22, -30, 2, -14, C.ink, 1.2) + TX(26, -36, "methylene blue", 6.5, "#2563eb") + P("M18 6 Q24 0 30 6 Q36 12 42 6", { stroke: C.ink, w: 1.2 }) + TX(30, 22, "shake 10 s", 6.5, C.ink),
  decolourise: () => ttube(-18, 0, "#2563eb", 0.45) + yeastDots(-18, 12) + AR(-4, 0, 6, 0, C.ink, 1.2) + ttube(20, 0, "#fde68a", 0.5) + yeastDots(20, 12) + TX(0, 42, "time it", 7, C.ink),
  otherTemps: () => [-22, 0, 22].map((x, i) => R(x - 9, -14, 18, 26, { fill: [BLUE, ORANGE, RED][i], op: 0.2, stroke: C.ink, w: 1 }) + TX(x, 24, ["20", "35", "45"][i], 7, C.ink)).join("") + TX(0, 38, "°C", 7, C.ink),
});
Object.assign(D, {
  yeastMethyleneAL: ["steps", [["water bath", "Warm tubes of yeast and glucose to the chosen temperature.", "tubesInBath", "same temperature"], ["methylene blue", "Add methylene blue, shake for 10 seconds once, and start the timer.", "addMethylene", "shake once"], ["decolourisation time", "Time how long the blue takes to disappear.", "decolourise", "blue to colourless"], ["other temperatures", "Repeat at other temperatures, with repeats at each.", "otherTemps", "repeat"]]],
});
// ------------------------------------------------------------------ A-level 3.5.3: energy and ecosystems
const ecoPlant = (x = 0, y = 0, k = 1) => G(x, y, L(0, 20 * k, 0, -10 * k, LEAF, 2) + E(-9 * k, -8 * k, 9 * k, 5 * k, { fill: LEAF, op: 0.6, stroke: C.ink, w: 0.8 }) + E(9 * k, -14 * k, 9 * k, 5 * k, { fill: LEAF, op: 0.6, stroke: C.ink, w: 0.8 }) + E(0, -22 * k, 6 * k, 8 * k, { fill: LEAF, op: 0.6, stroke: C.ink, w: 0.8 }));
const ecoSun = (x, y) => E(x, y, 8, 8, { fill: YELLOW, op: 0.9 }) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4; return L(x + 11 * Math.cos(a), y + 11 * Math.sin(a), x + 15 * Math.cos(a), y + 15 * Math.sin(a), YELLOW, 1.4); }).join("");
const ecoFlame = (x, y) => P(`M${x} ${y - 14} Q${x + 10} ${y - 2} ${x + 5} ${y + 6} Q${x} ${y + 10} ${x - 5} ${y + 6} Q${x - 10} ${y - 2} ${x} ${y - 14} Z`, { fill: ORANGE, op: 0.7, stroke: RED, w: 1 });
Object.assign(ICON, {
  quadratSample: () => R(-30, -20, 60, 40, { fill: LEAF, op: 0.12, stroke: C.ink, w: 1.4 }) + ecoPlant(-14, 0, 0.8) + ecoPlant(4, 2, 0.7) + ecoPlant(18, -2, 0.75),
  ovenDry: () => R(-30, -24, 60, 46, { fill: GREY, op: 0.25, stroke: C.ink, w: 1.4 }) + R(-20, -4, 40, 6, { fill: BROWN, op: 0.5 }) + TX(0, -12, "oven", 7, C.ink),
  calorimeterIcon: () => R(-16, -26, 32, 30, { fill: BLUE, op: 0.15, stroke: C.ink, w: 1.3 }) + L(10, -36, 10, -6, C.ink, 1.5) + ecoFlame(0, 22) + TX(32, -24, "°C", 7, RED),
  gppTop: () => ecoSun(-34, -14) + AR(-20, -6, -6, 2, YELLOW, 1.6) + ecoPlant(10, 4, 1),
  respLoss: () => ecoPlant(-14, 4, 0.9) + P("M8 -10 Q14 -18 10 -26 M16 -8 Q22 -16 18 -24", { stroke: RED, w: 1.4 }) + TX(30, -2, "heat", 7, RED),
  nppIcon: () => ecoPlant(0, 4, 1.1) + TX(0, 38, "new biomass", 7, LEAF),
  nppUses: () => ecoPlant(-24, 4, 0.8) + AR(-10, 0, 4, 0, C.ink, 1.2) + E(18, 0, 10, 7, { fill: BROWN, op: 0.4, stroke: C.ink, w: 1 }) + TX(18, 22, "herbivore", 7, C.ink),
  ingested: () => E(0, -2, 16, 10, { fill: BROWN, op: 0.4, stroke: C.ink, w: 1.2 }) + ecoPlant(-30, 0, 0.6) + AR(-22, 0, -16, 0, C.ink, 1.2) + TX(0, 26, "I", 10, C.ink),
  faecesLoss: () => E(-10, -6, 16, 10, { fill: BROWN, op: 0.4, stroke: C.ink, w: 1.2 }) + E(18, 10, 5, 4, { fill: BROWN, op: 0.8 }) + E(26, 12, 4, 3, { fill: BROWN, op: 0.8 }) + TX(0, 30, "F", 10, C.ink),
  respR: () => E(-6, 0, 16, 10, { fill: BROWN, op: 0.4, stroke: C.ink, w: 1.2 }) + P("M14 -10 Q20 -18 16 -26 M22 -8 Q28 -16 24 -24", { stroke: RED, w: 1.4 }) + TX(0, 30, "R", 10, C.ink),
  netN: () => E(0, -2, 22, 14, { fill: BROWN, op: 0.5, stroke: C.ink, w: 1.2 }) + TX(0, 30, "N = I − (F + R)", 8, C.ink),
});
Object.assign(D, {
  biomassMeasureAL: ["steps", [["sample", "Collect the plants from a known area.", "quadratSample", "collect"], ["dry mass", "Dry them in an oven until the mass stops changing.", "ovenDry", "constant mass"], ["calorimetry", "Burn a dried sample; the temperature rise of the water gives the energy released.", "calorimeterIcon", "chemical energy store"]]],
  primaryProductionAL: ["steps", [["gross primary production", "The chemical energy store in the plant biomass made by photosynthesis.", "gppTop", "GPP"], ["respiratory losses", "Some is lost to the environment as heat from respiration.", "respLoss", "R"], ["net primary production", "What remains: NPP = GPP − R.", "nppIcon", "NPP"], ["other trophic levels", "NPP is available for the plant's growth and reproduction, and to herbivores and decomposers.", "nppUses", "and growth"]]],
  consumerProductionAL: ["steps", [["ingested", "Chemical energy store in the food eaten: I.", "ingested", "I"], ["faeces and urine", "Lost in faeces and urine: F.", "faecesLoss", "F"], ["respiratory losses", "Lost as heat from respiration: R.", "respR", "R"], ["net production", "What is left for growth: N = I − (F + R).", "netN", "N"]]],
});
// ------------------------------------------------------------------ A-level 3.5.4: nutrient cycles
const ions = (x, y, lab = "PO₄³⁻", col = ORANGE) => dots([[x - 10, y], [x, y - 6], [x + 10, y + 2], [x + 4, y + 8]], 3, col, 0.85) + TX(x + 30, y + 4, lab, 7, col);
const rootHyphae = (x = 0, y = 0) => G(x, y, P("M0 -24 L0 18 M0 0 L-14 14 M0 6 L12 18", { stroke: BROWN, w: 3 }) + P("M-14 14 Q-26 10 -34 18 M-14 14 Q-20 24 -30 28 M12 18 Q22 12 34 16 M12 18 Q18 28 30 30 M0 18 Q4 28 -2 34", { stroke: GREY, w: 1 }));
Object.assign(ICON, {
  rockWeather: () => P("M-30 14 L-20 -6 L-4 -12 L10 -2 L24 -8 L32 14 Z", { fill: GREY, op: 0.5, stroke: C.ink, w: 1.2 }) + ions(18, -26),
  plantUptake: () => ecoPlant(-10, 0, 1) + ions(22, 16) + AR(14, 14, 0, 12, ORANGE, 1.2),
  animalEats: () => E(0, -2, 20, 12, { fill: BROWN, op: 0.4, stroke: C.ink, w: 1.2 }) + ecoPlant(-34, 2, 0.6) + E(26, 16, 4, 3, { fill: BROWN, op: 0.8 }) + TX(0, 28, "excretion", 7, C.ink),
  saprobRelease: () => P("M-26 10 Q-10 -4 10 8 Q20 14 28 6", { fill: BROWN, op: 0.3, stroke: BROWN, w: 1.4 }) + P("M-10 4 Q-14 -10 -8 -16 M2 6 Q6 -8 12 -12", { stroke: GREY, w: 1 }) + ions(18, -20),
  mycoTop: () => rootHyphae(0, -4),
  hyphaeSA: () => rootHyphae(-8, -6) + TX(26, -20, "more surface", 7, C.ink),
  waterIonsIn: () => rootHyphae(-10, -6) + AR(34, 26, 22, 20, BLUE, 1.2) + ions(32, -10, "ions"),
  sugarsToFungus: () => ecoPlant(-14, 0, 0.9) + AR(0, 10, 22, 22, ORANGE, 1.2) + P("M22 22 Q32 18 40 26", { stroke: GREY, w: 1.2 }) + TX(16, -14, "sugars", 7, ORANGE),
});
Object.assign(D, {
  phosphorusCycleAL: ["cycle", [["phosphate ions", "Weathering of rocks releases phosphate ions into soil and water.", "rockWeather", "weathering"], ["plants", "Plants absorb phosphate ions and use them to make DNA, ATP and phospholipids.", "plantUptake", "absorbed"], ["animals", "Animals get phosphate by eating plants or other animals; some leaves in excretion.", "animalEats", "food chains"], ["saprobionts", "Saprobionts decompose dead organisms and waste, releasing phosphate ions.", "saprobRelease", "decomposition"]]],
  mycorrhizaeAL: ["hub", [["mycorrhizae", "Associations between fungi and plant roots.", "mycoTop", "fungus + root"], ["surface area", "Thin hyphae spread far into the soil, increasing the surface area for absorption.", "hyphaeSA", "hyphae"], ["water and inorganic ions", "The plant takes up more water and ions, especially phosphate.", "waterIonsIn", "uptake"], ["sugars", "The fungus gets sugars from the plant: both benefit.", "sugarsToFungus", "mutualism"]]],
});
// ------------------------------------------------------------------ A-level 3.5.4: fertilisers and eutrophication
const lake = (x = 0, y = 0) => G(x, y, P("M-34 -4 Q0 -8 34 -4 L34 22 L-34 22 Z", { fill: BLUE, op: 0.18, stroke: C.ink, w: 1.2 }));
const algaeTop = (x = 0, y = 0) => G(x, y, R(-34, -8, 68, 6, { fill: GREEN, op: 0.7, stroke: "none", w: 0 }));
Object.assign(ICON, {
  leachRun: () => P("M-36 -24 L-6 -4", { stroke: BROWN, w: 3 }) + ions(-26, -30, "NO₃⁻", BLUE) + AR(-16, -10, 4, 2, BLUE, 1.2) + lake(8, 10),
  bloomIcon: () => lake(0, 4) + algaeTop(0, 4) + ecoSun(-24, -26) + L(-18, -18, -10, -6, YELLOW, 1.2),
  plantsDie: () => lake(0, 0) + algaeTop(0, 0) + P("M-16 22 Q-22 10 -14 6 M8 22 Q14 12 6 8", { stroke: BROWN, w: 1.6 }) + TX(0, 34, "shaded", 7, C.ink),
  saprobResp: () => lake(0, 0) + P("M-20 18 Q0 12 20 18", { stroke: BROWN, w: 2 }) + dots([[-8, 10], [2, 8], [12, 11]], 2.4, GREY, 0.9) + TX(0, -20, "O₂ used", 7, RED),
  fishDie: () => lake(0, 0) + G(0, 10, fish(0, 0, 0.5)) + TX(0, -20, "less O₂", 7, RED),
});
Object.assign(D, {
  eutrophicationAL: ["steps", [["leaching", "Rain washes soluble nitrates and phosphates from fields into lakes and rivers.", "leachRun", "runoff"], ["algal bloom", "Algae grow fast and cover the surface, blocking light.", "bloomIcon", "more nutrients"], ["plants die", "Plants below get too little light, so photosynthesis falls and they die.", "plantsDie", "less light"], ["saprobionts", "Saprobiotic bacteria decompose the dead matter and respire aerobically.", "saprobResp", "decomposition"], ["oxygen falls", "Dissolved oxygen falls, so fish and other animals die.", "fishDie", "fish die"]]],
});
// ------------------------------------------------------------------ A-level required practicals 6, 10 and 11
const agarDish = (x = 0, y = 0, k = 1, inner = "") => G(x, y, E(0, 0, 30, 12, { fill: "#fde68a", op: 0.45, stroke: C.ink, w: 1.4 }) + inner, k);
const louse = (x, y) => E(x, y, 4, 2.6, { fill: GREY, op: 0.9, stroke: C.ink, w: 0.6 });
const chamberTop = (x = 0, y = 0, darkHalf = false) => G(x, y, E(0, 0, 32, 20, { fill: WHITE, stroke: C.ink, w: 1.4 }) + (darkHalf ? P("M0 -20 A32 20 0 0 1 0 20 Z", { fill: C.ink, op: 0.75, stroke: "none", w: 0 }) : "") + L(0, -20, 0, 20, C.soft, 0.8) + E(0, 0, 3, 3, { fill: C.panel, stroke: C.ink, w: 0.8 }));
const cuvette = (x, y, fill, op = 0.5) => R(x - 6, y - 14, 12, 28, { fill, op, stroke: C.ink, w: 1.2 });
Object.assign(ICON, {
  brothBottle: () => R(-10, -20, 20, 36, { fill: "#fde68a", op: 0.55, stroke: C.ink, w: 1.3 }, 3) + R(-6, -28, 12, 8, { fill: C.panel, stroke: C.ink, w: 1.1 }),
  serialTubes: () => [-33, -11, 11, 33].map((x, i) => ttube(x, 4, "#fde68a", 0.6 - i * 0.14)).join("") + [-22, 0, 22].map((x) => P(`M${x - 9} -26 Q${x} -38 ${x + 7} -27`, { stroke: C.ink, w: 1.1 }) + P(`M${x + 3} -29 L${x + 7} -27 L${x + 6} -32`, { stroke: C.ink, w: 1.1 })).join(""),
  lawnPlates: () => agarDish(-18, -6, 0.6, "") + agarDish(18, -6, 0.6, "") + agarDish(0, 16, 0.6, "") + TX(0, 34, "incubate", 7, C.ink),
  countColonies: () => agarDish(0, 0, 1.1, dots([[-14, -3], [-6, 4], [2, -5], [10, 3], [16, -2], [-2, 2], [6, 6]], 2.2, BROWN, 0.85)) + TX(0, 26, "20–100", 7, C.ink),
  controlChamber: () => chamberTop(0, -4) + [[-18, -6], [-10, 4], [12, -8], [20, 2], [-14, 8], [6, 6]].map(([a, b]) => louse(a, b)).join("") + TX(0, 28, "nothing in the base", 7, C.ink),
  darkChamber: () => chamberTop(0, -4, true) + [[-18, -6], [-10, 4]].map(([a, b]) => louse(a, b)).join("") + TX(0, 28, "half covered", 7, C.ink),
  humidDry: () => chamberTop(0, -4) + dots([[-18, -8], [-10, 2], [-20, 4]], 2.4, BLUE, 0.6) + dots([[14, -6], [20, 2], [10, 6]], 2.4, GREY, 0.8) + TX(-16, 28, "damp", 7, BLUE) + TX(18, 28, "dry", 7, C.ink),
  countHalves: () => chamberTop(0, -4) + [[-18, -6], [-10, 4], [-14, 8], [-22, 0], [12, -8]].map(([a, b]) => louse(a, b)).join("") + TX(0, 28, "count each half", 7, C.ink),
  standardBottle: () => R(-12, -22, 24, 40, { fill: ORANGE, op: 0.18, stroke: C.ink, w: 1.3 }, 3) + TX(0, -2, "10", 9, C.ink) + TX(0, 30, "mmol dm⁻³", 7, C.ink),
  pipetteIcon: () => L(0, -34, 0, 18, C.ink, 2.2) + P("M-3 18 L0 26 L3 18", { stroke: C.ink, w: 1.2 }) + [-24, -14, -4, 6].map((y) => L(-4, y, 4, y, C.ink, 0.8)).join("") + E(0, -38, 5, 5, { fill: RED, op: 0.4, stroke: C.ink, w: 1 }),
  waterAdd: () => ttube(0, 0, BLUE, 0.25) + AR(18, -30, 6, -18, BLUE, 1.2),
  sixTubes: () => [-30, -18, -6, 6, 18, 30].map((x, i) => R(x - 4, -6, 8, 24, { fill: ORANGE, op: 0.05 + i * 0.07, stroke: C.ink, w: 1 })).join("") + TX(0, 30, "0 to 10", 7, C.ink),
  addBenedicts: () => ttube(0, 0, BLUE, 0.45) + AR(18, -30, 6, -18, BLUE, 1.2) + TX(22, 10, "2 cm³", 7, C.ink),
  hotBath: () => bath(72) + [-18, 0, 18].map((x) => ttube(x, -2, ORANGE, 0.4)).join(""),
  blankZero: () => R(-26, -16, 40, 30, { fill: C.panel, stroke: C.ink, w: 1.3 }, 3) + TX(-6, -2, "0.00", 9, C.ink) + cuvette(26, 0, BLUE, 0.4),
  readAbs: () => R(-26, -16, 40, 30, { fill: C.panel, stroke: C.ink, w: 1.3 }, 3) + TX(-6, -2, "1.19", 9, C.ink) + cuvette(26, 0, ORANGE, 0.45),
});
Object.assign(D, {
  serialDilutionAL: ["steps", [["broth culture", "A broth culture treated with an antimicrobial substance.", "brothBottle", "treated"], ["serial dilution", "1 cm³ into 9 cm³ of sterile broth, again and again: 1/10, 1/100 and so on.", "serialTubes", "1/10 each time"], ["lawn plate", "Spread a lawn plate from each dilution, and incubate.", "lawnPlates", "aseptic"], ["separate colonies", "Count a plate with about 20–100 separate colonies; scale up to the population density.", "countColonies", "one colony = one bacterium"]]],
  rp10MethodAL: ["steps", [["control", "Nothing in the base: 12 animals in, count each half after four minutes.", "controlChamber", "expect 6 and 6"], ["black paper", "Cover half the chamber with black paper to test light.", "darkChamber", "light and dark"], ["silica gel", "Damp paper in one half, silica gel in the other, checked with cobalt chloride paper.", "humidDry", "humid and dry"], ["four minutes", "Add 12 animals, wait four minutes, count each half, and repeat.", "countHalves", "then χ²"]]],
  dilutionSeriesAL: ["steps", [["glucose standard", "Start with a 10 mmol dm⁻³ glucose standard.", "standardBottle", "known"], ["graduated pipettes", "Measure the volume of standard: final ÷ 10 × 2 cm³.", "pipetteIcon", "accurate volumes"], ["distilled water", "Make each tube up to 2 cm³ with distilled water.", "waterAdd", "dilute"], ["dilution series", "Six tubes, from 0.0 to 10.0 mmol dm⁻³.", "sixTubes", "known concentrations"]]],
  rp11MethodAL: ["steps", [["Benedict's solution", "Add 2 cm³ of Benedict's solution to every tube, and mix.", "addBenedicts", "all tubes"], ["water bath at 90 °C", "Heat all the tubes together for four minutes, then cool.", "hotBath", "same time"], ["blank", "Zero the colorimeter with the 0.0 mmol dm⁻³ tube.", "blankZero", "zero absorbance"], ["absorbance", "Read the absorbance of each sample in a cuvette.", "readAbs", "colorimeter"]]],
});
// ------------------------------------------------------------------ A-level required practical 12
const dandelion = (x, y, k = 1) => G(x, y, P("M0 0 L-8 -3 L-5 -1 L-10 2 L-3 1 Z M0 0 L8 -3 L5 -1 L10 2 L3 1 Z", { fill: LEAF, op: 0.7, stroke: LEAF, w: 0.8 }) + L(0, 0, 0, -12, LEAF, 1.2) + E(0, -14, 3.5, 3.5, { fill: YELLOW, op: 0.95, stroke: C.ink, w: 0.6 }), k);
const pinFrame = (x = 0, y = 0) => G(x, y, L(-34, -18, 34, -18, C.ink, 2) + L(-34, -18, -34, 16, C.ink, 2) + L(34, -18, 34, 16, C.ink, 2) + [-27, -21, -15, -9, -3, 3, 9, 15, 21, 27].map((px) => L(px, -24, px, 12, GREY, 1.1)).join(""));
Object.assign(ICON, {
  randomGrid: () => L(-30, 20, 30, 20, C.ink, 2) + L(-30, 20, -30, -26, C.ink, 2) + [-18, -6, 6, 18].map((x) => L(x, 18, x, 22, C.ink, 1)).join("") + [8, -4, -16].map((y) => L(-32, y, -28, y, C.ink, 1)).join("") + E(6, -4, 3, 3, { fill: RED, op: 0.85, stroke: "none", w: 0 }) + E(-12, 8, 3, 3, { fill: RED, op: 0.85, stroke: "none", w: 0 }) + TX(16, -14, "(6, 7)", 7, RED),
  pinFrameIcon: () => pinFrame(0, -2) + L(-36, 14, 36, 14, LEAF, 1.4),
  pinHit: () => pinFrame(0, -6) + L(-36, 10, 36, 10, LEAF, 1.4) + dandelion(-3, 12, 0.9) + E(-3, -2, 5, 5, { fill: "none", stroke: RED, w: 1.4 }),
  coverCalc: () => TX(0, -14, "hits ÷ samples", 8, C.ink) + L(-30, -4, 30, -4, C.soft, 0.8) + TX(0, 8, "× 100", 8, C.ink) + TX(0, 26, "%", 10, RED),
});
Object.assign(D, {
  pointQuadratAL: ["steps", [["random coordinates", "Generate 10 sets of random coordinates; lay two tape measures at right angles.", "randomGrid", "avoid bias"], ["point quadrat", "Place the frame at each pair of coordinates.", "pinFrameIcon", "10 pointers"], ["hit", "Lower each pointer; record a hit for each dandelion it touches.", "pinHit", "tally"], ["percentage cover", "Hits ÷ 100 pointer samples × 100.", "coverCalc", "each site"]]],
});
// ------------------------------------------------------------------ A-level required practicals 2, 3 and 4
const rootPiece = (x, y, k = 1) => G(x, y, P("M-4 -18 L4 -18 L4 10 Q0 18 -4 10 Z", { fill: "#f5f0e1", stroke: C.ink, w: 1.1 }), k);
const slideGlass = (x = 0, y = 0) => R(x - 32, y - 8, 64, 16, { fill: BLUE, op: 0.08, stroke: C.ink, w: 1.2 }, 1);
const chip = (x, y, w = 30) => R(x - w / 2, y - 5, w, 10, { fill: "#fde68a", op: 0.8, stroke: C.ink, w: 1.1 }, 1);
const disc = (x, y) => E(x, y, 7, 3, { fill: PURPLE, op: 0.7, stroke: C.ink, w: 0.8 });
Object.assign(ICON, {
  acidBeaker: () => P("M-18 -20 L-16 20 L16 20 L18 -20", { stroke: C.ink, w: 1.4 }) + R(-16, -2, 32, 22, { fill: ORANGE, op: 0.12, stroke: "none", w: 0 }) + rootPiece(0, 4, 0.8) + TX(0, 32, "15 minutes", 7, C.ink),
  rinseCut: () => E(0, 6, 28, 10, { fill: BLUE, op: 0.15, stroke: C.ink, w: 1.2 }) + rootPiece(-6, 0, 0.7) + L(10, -16, 10, 4, C.ink, 1.4) + TX(26, -10, "1 mm", 7, C.ink),
  stainMacerate: () => slideGlass(0, 6) + E(0, 4, 9, 4, { fill: BLUE, op: 0.6, stroke: "none", w: 0 }) + L(14, -24, 2, 0, GREY, 2) + E(14, -24, 2.5, 2.5, { fill: C.ink, stroke: "none", w: 0 }),
  squashBlot: () => slideGlass(0, 8) + R(-14, 0, 28, 2, { fill: WHITE, stroke: C.ink, w: 0.8 }) + P("M-14 -6 L14 -6 L14 -2 L-14 -2 Z", { fill: WHITE, stroke: C.ink, w: 0.8 }) + AR(0, -26, 0, -10, C.ink, 1.2) + dots([[-8, 1], [-2, 1], [4, 1], [10, 1]], 1.5, BLUE, 0.8),
  stockSeries: () => [-30, -18, -6, 6, 18, 30].map((x, i) => R(x - 4, -10, 8, 26, { fill: ORANGE, op: 0.04 + i * 0.06, stroke: C.ink, w: 1 })).join("") + TX(0, 28, "0 to 1.0", 7, C.ink),
  chipBath: () => bath(72) + [-18, 0, 18].map((x) => ttube(x, -2, BLUE, 0.2)).join(""),
  chipsCut: () => chip(0, -14) + chip(0, 0) + chip(0, 14) + L(-15, 24, 15, 24, C.ink, 1) + L(-15, 21, -15, 27, C.ink, 1) + L(15, 21, 15, 27, C.ink, 1),
  reweighChip: () => R(-26, 4, 52, 14, { fill: C.panel, stroke: C.ink, w: 1.3 }, 2) + TX(0, 11, "6.17 g", 8, C.ink) + chip(0, -6, 26),
  standardsRow: () => [-30, -18, -6, 6, 18, 30].map((x, i) => R(x - 4, -10, 8, 26, { fill: PURPLE, op: 0.03 + i * 0.12, stroke: C.ink, w: 1 })).join("") + TX(0, 28, "0–100%", 7, C.ink),
  alcoholBath: () => bath(72) + [-18, 0, 18].map((x) => ttube(x, -2, BLUE, 0.12) + R(x - 6, -30, 12, 5, { fill: GREY, stroke: C.ink, w: 0.8 })).join(""),
  discsInTube: () => ttube(0, 0, PURPLE, 0.25) + disc(0, 10) + disc(0, 16) + TX(26, 0, "5 min", 7, C.ink),
  colorimeterRead: () => R(-26, -16, 40, 30, { fill: C.panel, stroke: C.ink, w: 1.3 }, 3) + TX(-6, -2, "0.65", 9, C.ink) + R(20, -14, 12, 28, { fill: PURPLE, op: 0.45, stroke: C.ink, w: 1.2 }),
});
Object.assign(D, {
  rp2MethodAL: ["steps", [["hydrochloric acid", "Put the root tip in 5 mol dm⁻³ hydrochloric acid for 15 minutes.", "acidBeaker", "cells die quickly"], ["distilled water", "Rinse in distilled water and cut off the last 1 mm onto a slide.", "rinseCut", "meristem"], ["toluidine blue", "Add toluidine blue and break up the tissue with a mounted needle.", "stainMacerate", "chromosomes dark blue"], ["cover slip", "Add a cover slip and press gently to spread the cells and blot.", "squashBlot", "thin layer"]]],
  rp3MethodAL: ["steps", [["dilution series", "Make 20 cm³ of each sucrose concentration from a 1.0 mol dm⁻³ stock.", "stockSeries", "0 to 1.0 mol dm⁻³"], ["water bath at 30 °C", "Warm the tubes to 30 °C.", "chipBath", "same temperature"], ["potato chips", "Cut chips to the same size; blot and weigh each one.", "chipsCut", "same length"], ["reweigh", "After 20 minutes, blot and reweigh; work out percentage change.", "reweighChip", "change in mass"]]],
  rp4MethodAL: ["steps", [["colour standards", "Make 5 cm³ standards from 0% to 100% extract; plot a calibration curve.", "standardsRow", "known concentrations"], ["water bath at 30 °C", "Warm 2 cm³ of each alcohol concentration in bunged tubes.", "alcoholBath", "same temperature"], ["two discs", "Add two rinsed, blotted discs; leave 5 minutes, shaking every minute.", "discsInTube", "same size"], ["absorbance", "Measure the absorbance of each solution with a colorimeter.", "colorimeterRead", "pigment leaked"]]],
});
for (const [name, [layout, panels]] of Object.entries(D)) T[`pic_${name}`] = picture(layout, panels);
export const PICTURES = D;
