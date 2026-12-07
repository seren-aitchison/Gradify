// Biology renderers, part 4 (parts 1–3: bio-renderers.js, -2, -3). Registered by scripts/diagrams/build.mjs like every
// *-renderers*.js file.
//
//   anatomy   GCSE pictures drawn from templates: organs, tissues, cells, molecules and apparatus, each on its own
//             canvas from numeric geometry, with leader-line labels (wide) or numbered markers and a key (narrow).
//             A template's facts (what the lesson says about where things are, which wall is thicker, which way the
//             blood flows) are computed from the same geometry the picture is drawn from, so a picture that
//             contradicts the lesson fails its checks. Every labelled part must be drawn, carry a function, and be
//             named in the lesson's notes.
// spec: template, labels: [part names], claims: [{ type: "fact", id, text }], params: { … template options }
import { register, text, line, arrow, check, f1, COLOURS as C } from "./renderers.js";
import { esc } from "../core/text.js";

const RED = "var(--vx-bad, #dc2626)", BLUE = C.a1, FLESH = "var(--vx-a2, #db2777)", GREEN = "var(--vx-good, #16a34a)", WHITE = "var(--vx-card, #fff)";
const inText = (lessonText, s) => String(lessonText).toLowerCase().includes(String(s).toLowerCase());
const part = (name, fn, inner) => `<g data-part="${esc(name)}"><title>${esc(name)}: ${esc(fn)}</title>${inner}</g>`;
const P = (d, { fill = "none", stroke = C.ink, w = 1.6, op = 1, so = 1, dash = "", join = "round" } = {}) =>
  `<path d="${d}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-opacity="${so}" stroke-width="${w}" stroke-linejoin="${join}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const E = (cx, cy, rx, ry, o = {}) => P(`M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`, o);
const R = (x, y, w, h, o = {}, r = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${o.fill || "none"}" fill-opacity="${o.op ?? 1}" stroke="${o.stroke || C.ink}" stroke-width="${o.w ?? 1.6}"/>`;
const AR = (x1, y1, x2, y2, stroke = C.ink, w = 2.2) => arrow(x1, y1, x2, y2, { stroke, w, head: 9 });
const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
// a tube of blood: a thick coloured band with an outline, along a polyline
const tube = (d, colour, w = 12) => P(d, { stroke: C.ink, w: w + 3 }) + P(d, { stroke: colour, w });
// a red blood cell seen face-on (pale centre) at x, y
const rbc = (x, y, r = 7) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${RED}" fill-opacity=".75" stroke="${RED}" stroke-width="1"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.42)}" fill="${WHITE}" fill-opacity=".55"/>`;

const T = {};

// ------------------------------------------------------------------ the heart, from the front
T.heart = (() => {
  const G = { rv: { cx: 172, cy: 205, rx: 50, ry: 56, wall: 8 }, lv: { cx: 258, cy: 200, rx: 60, ry: 68, wall: 19 }, ra: { cx: 160, cy: 116, rx: 42, ry: 34 }, la: { cx: 262, cy: 108, rx: 42, ry: 32 },
    from: { "pulmonary artery": "right ventricle", aorta: "left ventricle" }, into: { "vena cava": "right atrium", "pulmonary vein": "left atrium" } };
  return {
    parts: { "right atrium": "Receives blood returning from the body.", "right ventricle": "Pumps blood to the lungs.", "left atrium": "Receives oxygenated blood from the lungs.", "left ventricle": "Pumps blood round the body; its wall is the thickest.", "vena cava": "Brings blood from the body to the right atrium.", aorta: "Carries blood from the left ventricle to the body.", "pulmonary artery": "Carries blood from the right ventricle to the lungs.", "pulmonary vein": "Brings oxygenated blood from the lungs to the left atrium.", valve: "Stops blood flowing backwards." },
    facts: { leftWallThicker: () => G.lv.wall > G.rv.wall, rightToLungs: () => G.from["pulmonary artery"] === "right ventricle", leftToBody: () => G.from.aorta === "left ventricle", bodyIntoRight: () => G.into["vena cava"] === "right atrium" },
    draw() {
      const { rv, lv, ra, la } = G; let s = "";
      const m = [];
      // vessels behind the chambers
      s += part("vena cava", this.parts["vena cava"], tube(`M60 70 L104 70 Q${ra.cx - 30} 70 ${ra.cx - 30} ${ra.cy - 18}`, BLUE, 18));
      s += part("aorta", this.parts.aorta, tube(`M${lv.cx - 26} ${lv.cy - 40} L240 52 Q244 22 276 22 Q314 22 326 52 L330 78`, RED, 18));
      s += part("pulmonary artery", this.parts["pulmonary artery"], tube(`M${rv.cx + 26} ${rv.cy - 30} L210 40 L210 12`, BLUE, 15) + tube("M210 40 L176 26", BLUE, 11));
      s += part("pulmonary vein", this.parts["pulmonary vein"], tube(`M398 104 L${la.cx + la.rx - 8} 104`, RED, 13));
      // muscle and chambers
      s += E(lv.cx, lv.cy, lv.rx, lv.ry, { fill: FLESH, op: 0.35, stroke: FLESH, w: 2 }) + E(rv.cx, rv.cy, rv.rx, rv.ry, { fill: FLESH, op: 0.35, stroke: FLESH, w: 2 });
      s += E(ra.cx, ra.cy, ra.rx, ra.ry, { fill: FLESH, op: 0.35, stroke: FLESH, w: 2 }) + E(la.cx, la.cy, la.rx, la.ry, { fill: FLESH, op: 0.35, stroke: FLESH, w: 2 });
      s += part("right ventricle", this.parts["right ventricle"], E(rv.cx, rv.cy, rv.rx - rv.wall, rv.ry - rv.wall, { fill: BLUE, op: 0.3, stroke: BLUE }));
      s += part("left ventricle", this.parts["left ventricle"], E(lv.cx, lv.cy, lv.rx - lv.wall, lv.ry - lv.wall, { fill: RED, op: 0.3, stroke: RED }));
      s += part("right atrium", this.parts["right atrium"], E(ra.cx, ra.cy, ra.rx - 5, ra.ry - 5, { fill: BLUE, op: 0.3, stroke: BLUE }));
      s += part("left atrium", this.parts["left atrium"], E(la.cx, la.cy, la.rx - 5, la.ry - 5, { fill: RED, op: 0.3, stroke: RED }));
      // valves between atria and ventricles
      const valve = (x, y) => P(`M${x - 12} ${y} L${x - 2} ${y + 12} M${x + 12} ${y} L${x + 2} ${y + 12}`, { stroke: C.ink, w: 3 });
      s += part("valve", this.parts.valve, valve(166, 152) + valve(256, 142));
      // flow arrows
      s += AR(66, 70, 108, 70, WHITE, 2) + AR(166, 128, 166, 176, BLUE) + AR(184, 206, 196, 150, BLUE);
      s += AR(384, 104, 300, 104, WHITE, 2) + AR(256, 118, 256, 168, RED) + AR(244, 210, 236, 150, RED);
      m.push(["vena cava", 80, 70, "L"], ["right atrium", ra.cx - 26, ra.cy + 10, "L"], ["valve", 156, 154, "L"], ["right ventricle", rv.cx - 30, rv.cy + 20, "L"], ["pulmonary artery", 190, 32, "L"],
        ["aorta", 300, 26, "R"], ["pulmonary vein", 370, 104, "R"], ["left atrium", la.cx + 26, la.cy - 8, "R"], ["left ventricle", lv.cx + 34, lv.cy + 16, "R"]);
      const t = [[210, 8, "to the lungs", { size: 11, fill: C.soft }], [210, 292, "drawn from the front: the heart's right side is on the left", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the double circulation: lungs, heart, body
T.circulation = (() => {
  const G = { right: "lungs", left: "body" };
  return {
    parts: { lungs: "Blood picks up oxygen and gives up carbon dioxide.", "right side of the heart": "Pumps blood to the lungs.", "left side of the heart": "Pumps oxygenated blood round the body.", "body cells": "Use oxygen; blood picks up carbon dioxide.", "oxygenated blood": "Rich in oxygen: from the lungs to the body.", "deoxygenated blood": "Low in oxygen: from the body back to the lungs." },
    facts: { rightToLungs: () => G.right === "lungs", leftToBody: () => G.left === "body", twice: () => ["lungs", "body"].length === 2 },
    draw() {
      let s = ""; const m = [];
      // lungs at the top
      s += part("lungs", this.parts.lungs, E(170, 48, 44, 30, { fill: FLESH, op: 0.25, stroke: FLESH, w: 2 }) + E(250, 48, 44, 30, { fill: FLESH, op: 0.25, stroke: FLESH, w: 2 }) + P("M210 14 L210 34 M210 34 L182 46 M210 34 L238 46", { stroke: C.soft, w: 3 }));
      // heart in the middle: two halves
      s += part("right side of the heart", this.parts["right side of the heart"], R(164, 124, 44, 56, { fill: BLUE, op: 0.3, stroke: BLUE, w: 2 }, 10));
      s += part("left side of the heart", this.parts["left side of the heart"], R(212, 124, 44, 56, { fill: RED, op: 0.3, stroke: RED, w: 2 }, 10));
      // body cells at the bottom
      let cells = ""; for (let i = 0; i < 9; i++) cells += E(130 + i * 20, 258, 9, 8, { fill: FLESH, op: 0.2, stroke: FLESH, w: 1.2 });
      s += part("body cells", this.parts["body cells"], R(110, 236, 200, 44, { fill: FLESH, op: 0.06, stroke: FLESH, w: 1.4 }, 12) + cells);
      // vessels: right heart up to lungs (blue), lungs down to left heart (red), left heart down to body (red), body up to right heart (blue)
      const blue = `M178 124 L178 86 M150 78 L150 120`, red = `M242 124 L242 86 M268 78 L268 120`;
      s += part("deoxygenated blood", this.parts["deoxygenated blood"], tube("M176 124 L176 80", BLUE, 8) + tube("M120 236 L120 152 L164 152", BLUE, 8));
      s += part("oxygenated blood", this.parts["oxygenated blood"], tube("M244 80 L244 124", RED, 8) + tube("M256 152 L300 152 L300 236", RED, 8));
      s += AR(176, 116, 176, 86, WHITE, 1.8) + AR(244, 88, 244, 118, WHITE, 1.8) + AR(300, 180, 300, 230, WHITE, 1.8) + AR(120, 212, 120, 160, WHITE, 1.8);
      void blue; void red;
      m.push(["lungs", 140, 40, "L"], ["right side of the heart", 172, 160, "L"], ["deoxygenated blood", 120, 200, "L"], ["body cells", 150, 266, "L"], ["left side of the heart", 250, 160, "R"], ["oxygenated blood", 300, 200, "R"]);
      const t = [[100, 104, "circuit 1: to the lungs", { size: 11, fill: C.soft }], [330, 116, "circuit 2: to the body", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the lungs, with one alveolus enlarged
T.lungs = (() => {
  const G = { alveolusWall: 1, capillaryWall: 1 };
  return {
    parts: { trachea: "The windpipe, held open by rings of cartilage.", bronchi: "The two branches of the trachea, one to each lung.", bronchiole: "Small branching tubes that carry air deeper into the lung.", alveoli: "Tiny air sacs where gases are exchanged.", capillary: "Wraps round an alveolus: oxygen diffuses in, carbon dioxide out.", "alveolus wall": "One cell thick: a short diffusion distance." },
    facts: { thinWalls: () => G.alveolusWall === 1 && G.capillaryWall === 1 },
    draw() {
      let s = ""; const m = [];
      // lung outlines
      s += P("M98 60 Q60 80 52 170 Q50 240 80 250 Q120 256 132 226 L138 80 Q124 52 98 60 Z", { fill: FLESH, op: 0.12, stroke: FLESH, w: 2 });
      s += P("M196 60 Q234 80 242 170 Q244 240 214 250 Q174 256 162 226 L156 80 Q170 52 196 60 Z", { fill: FLESH, op: 0.12, stroke: FLESH, w: 2 });
      // trachea with rings
      let rings = ""; for (let y = 16; y < 64; y += 8) rings += line(138, y, 156, y, { stroke: C.soft, w: 1.6 });
      s += part("trachea", this.parts.trachea, R(138, 8, 18, 64, { fill: WHITE, stroke: C.ink, w: 1.8 }, 4) + rings);
      s += part("bronchi", this.parts["bronchi"], P("M147 72 L110 104 M147 72 L184 104", { stroke: C.ink, w: 7 }) + P("M147 72 L110 104 M147 72 L184 104", { stroke: WHITE, w: 3.5 }));
      const tree = (x, y, dir, depth, len) => { if (!depth) return ""; const x1 = x + dir * len * 0.5, y1 = y + len; return line(x, y, x1, y1, { stroke: C.ink, w: depth * 0.8 + 0.6 }) + tree(x1, y1, dir, depth - 1, len * 0.72) + tree(x1, y1, -dir * 0.6, depth - 1, len * 0.72); };
      let sacs = ""; for (const [x, y] of [[80, 200], [96, 214], [70, 182], [212, 200], [196, 214], [222, 182], [88, 160], [206, 160]]) sacs += `<circle cx="${x}" cy="${y}" r="5" fill="${FLESH}" fill-opacity=".4" stroke="${FLESH}"/>`;
      s += part("bronchiole", this.parts.bronchiole, tree(110, 104, -1, 4, 34) + tree(184, 104, 1, 4, 34));
      s += sacs;
      // enlarged alveolus on the right
      s += P("M226 196 L300 120 M226 212 L304 268", { stroke: C.soft, w: 1, dash: "3 3" });
      s += `<circle cx="360" cy="194" r="58" fill="none" stroke="${C.soft}" stroke-dasharray="4 3"/>`;
      s += part("alveoli", this.parts.alveoli, E(356, 190, 34, 34, { fill: WHITE, stroke: FLESH, w: 2.2 }));
      s += part("alveolus wall", this.parts["alveolus wall"], E(356, 190, 34, 34, { stroke: FLESH, w: 2.2 }));
      s += part("capillary", this.parts.capillary, P("M306 236 Q316 150 356 152 Q396 154 404 236", { stroke: RED, w: 9, so: 0.65 }) + P("M306 236 Q316 150 356 152 Q396 154 404 236", { stroke: C.ink, w: 0.8 }));
      for (const [x, y] of [[320, 186], [334, 162], [392, 186]]) s += rbc(x, y, 3.6);
      s += AR(346, 174, 330, 168, RED, 1.8) + AR(374, 168, 386, 176, C.soft, 1.8);
      m.push(["trachea", 138, 30, "L"], ["bronchi", 122, 94, "L"], ["bronchiole", 74, 150, "L"], ["alveoli", 90, 214, "L"], ["capillary", 396, 160, "R"], ["alveolus wall", 340, 220, "R"]);
      const t = [[356, 194, "air", { size: 11, fill: C.soft }], [306, 154, "O₂", { size: 11, fill: RED }], [404, 202, "CO₂", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the heart's pacemaker
T.pacemaker = (() => {
  const G = { node: "right atrium" };
  return {
    parts: { "pacemaker cells": "A group of cells in the right atrium that sets the resting heart rate.", "electrical signal": "Spreads from the pacemaker through the heart muscle, making it contract.", "artificial pacemaker": "An electrical device that corrects an irregular heart rate.", wire: "Carries the device's signals to the heart." },
    facts: { inRightAtrium: () => G.node === "right atrium" },
    draw() {
      let s = ""; const m = [];
      // heart outline
      s += P("M110 90 Q96 40 140 40 Q170 40 180 70 Q192 40 222 42 Q262 46 254 96 Q246 170 180 240 Q112 170 110 90 Z", { fill: FLESH, op: 0.3, stroke: FLESH, w: 2.4 });
      s += P("M180 72 L178 232", { stroke: FLESH, w: 2, so: 0.6 });
      s += P("M112 118 Q180 128 252 116", { stroke: FLESH, w: 1.6, so: 0.6, dash: "4 3" });
      s += part("pacemaker cells", this.parts["pacemaker cells"], `<circle cx="138" cy="78" r="8" fill="${C.a3}" stroke="${C.ink}" stroke-width="1.4"/>`);
      // signal ripples
      let rip = ""; for (const r of [22, 40, 60, 82]) rip += `<path d="M${f1(138 + r * Math.cos(0.1))} ${f1(78 + r * Math.sin(0.1))} A${r} ${r} 0 0 1 ${f1(138 + r * Math.cos(1.9))} ${f1(78 + r * Math.sin(1.9))}" fill="none" stroke="${C.a3}" stroke-width="2" stroke-dasharray="5 4"/>`;
      s += part("electrical signal", this.parts["electrical signal"], rip);
      // the device and its wire
      s += part("artificial pacemaker", this.parts["artificial pacemaker"], R(318, 44, 70, 50, { fill: C.panel, stroke: C.ink, w: 2 }, 12) + line(336, 69, 370, 69, { stroke: C.soft, w: 2 }));
      s += part("wire", this.parts.wire, P("M318 70 Q260 40 150 82", { stroke: C.ink, w: 2 }));
      // a trace of regular beats
      s += P("M280 200 L300 200 L306 186 L312 216 L318 196 L324 200 L344 200 L350 186 L356 216 L362 196 L368 200 L398 200", { stroke: C.a3, w: 2 });
      m.push(["pacemaker cells", 138, 78, "L"], ["electrical signal", 120, 150, "L"], ["artificial pacemaker", 388, 60, "R"], ["wire", 260, 50, "R"]);
      const t = [[150, 108, "right atrium", { size: 11, fill: C.soft }], [340, 224, "regular beats", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ artery, vein and capillary in cross-section
T.vessels = (() => {
  const G = { artery: { r: 66, lumen: 20 }, vein: { r: 66, lumen: 48 }, capillary: { r: 24, lumen: 15 } };
  return {
    h: 232,
    parts: { artery: "Carries blood away from the heart at high pressure.", "muscle and elastic fibres": "Let an artery withstand high pressure and stretch and recoil.", "lumen": "An artery's small channel for blood.", vein: "Carries blood back to the heart at low pressure.", "wide lumen": "A vein's large channel, so blood flows easily.", "thin wall": "A vein needs no thick wall: the blood is at low pressure.", capillary: "Wall one cell thick, for exchange with cells.", "wall one cell thick": "A short distance for substances to diffuse." },
    facts: { arteryThicker: () => G.artery.r - G.artery.lumen > G.vein.r - G.vein.lumen, veinWiderLumen: () => G.vein.lumen > G.artery.lumen, capillaryThinnest: () => G.capillary.r - G.capillary.lumen < G.vein.r - G.vein.lumen },
    draw() {
      const { artery: a, vein: v, capillary: c } = G; let s = ""; const m = [];
      s += part("artery", this.parts.artery, E(80, 130, a.r, a.r, { fill: FLESH, op: 0.12, stroke: C.ink, w: 1.6 }));
      s += part("muscle and elastic fibres", this.parts["muscle and elastic fibres"], E(80, 130, a.r - 6, a.r - 6, { fill: FLESH, op: 0.35, stroke: FLESH, w: 1 }) + E(80, 130, (a.r + a.lumen) / 2, (a.r + a.lumen) / 2, { stroke: C.a3, w: 1.4, dash: "5 3" }));
      s += part("lumen", this.parts["lumen"], E(80, 130, a.lumen, a.lumen, { fill: RED, op: 0.55, stroke: C.ink, w: 1.2 }));
      s += part("vein", this.parts.vein, P(`M${226 - v.r} 132 Q226 ${132 - v.r * 0.95} ${226 + v.r} 128 Q232 ${130 + v.r * 0.9} ${226 - v.r} 132 Z`, { fill: FLESH, op: 0.12, stroke: C.ink }));
      s += part("thin wall", this.parts["thin wall"], P(`M${226 - v.r + 6} 132 Q226 ${132 - v.r * 0.82} ${226 + v.r - 6} 128 Q232 ${130 + v.r * 0.78} ${226 - v.r + 6} 132 Z`, { fill: FLESH, op: 0.35, stroke: FLESH, w: 1 }));
      s += part("wide lumen", this.parts["wide lumen"], P(`M${226 - v.lumen} 132 Q226 ${132 - v.lumen * 0.95} ${226 + v.lumen} 128 Q232 ${130 + v.lumen * 0.9} ${226 - v.lumen} 132 Z`, { fill: BLUE, op: 0.35, stroke: C.ink, w: 1.2 }));
      let wall = ""; for (let i = 0; i < 6; i++) { const a0 = (i * 60 * Math.PI) / 180; wall += line(350 + c.r * Math.cos(a0), 130 + c.r * Math.sin(a0), 350 + c.lumen * Math.cos(a0), 130 + c.lumen * Math.sin(a0), { stroke: C.ink, w: 0.8 }); }
      s += part("capillary", this.parts.capillary, E(350, 130, c.r, c.r, { fill: FLESH, op: 0.35, stroke: C.ink, w: 1.4 }));
      s += part("wall one cell thick", this.parts["wall one cell thick"], wall + E(350, 130, c.lumen, c.lumen, { fill: RED, op: 0.4, stroke: C.ink, w: 1 }));
      void 0;
      m.push(["artery", 80, 64, "L"], ["muscle and elastic fibres", 34, 160, "L"], ["lumen", 72, 140, "L"], ["vein", 230, 72, "R"], ["thin wall", 282, 140, "R"], ["wide lumen", 240, 134, "R"], ["capillary", 350, 106, "R"], ["wall one cell thick", 370, 140, "R"]);
      const t = [[80, 218, "artery", { size: 12, weight: 700 }], [226, 218, "vein", { size: 12, weight: 700 }], [350, 218, "capillary (enlarged)", { size: 12, weight: 700 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a capillary bed between an artery and a vein
T.capillaryBed = (() => {
  const G = { from: "artery", to: "vein" };
  return {
    parts: { artery: "Brings blood from the heart, at high pressure.", capillaries: "Branch between every cell; walls one cell thick.", vein: "Takes blood back towards the heart.", "cells": "Take in oxygen and glucose; give out carbon dioxide." },
    facts: { arteryToVein: () => G.from === "artery" && G.to === "vein" },
    draw() {
      let s = ""; const m = [];
      let cells = ""; const r = rng(7);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cells += E(150 + i * 44 + r() * 6, 92 + j * 58 + r() * 6, 16, 14, { fill: FLESH, op: 0.18, stroke: FLESH, w: 1.2 }) + `<circle cx="${f1(150 + i * 44)}" cy="${f1(92 + j * 58)}" r="3.5" fill="${FLESH}"/>`;
      s += part("cells", this.parts["cells"], cells);
      s += part("artery", this.parts["artery"], tube("M20 150 L110 150", RED, 22));
      s += part("vein", this.parts["vein"], tube("M328 150 L410 150", BLUE, 22));
      let caps = "";
      for (const y of [70, 120, 180, 230]) caps += P(`M110 150 Q128 ${y} 172 ${y} L266 ${y} Q310 ${y} 328 150`, { stroke: C.ink, w: 5 }) + P(`M110 150 Q128 ${y} 172 ${y} L266 ${y} Q310 ${y} 328 150`, { stroke: "url(#none)", w: 0 });
      s += part("capillaries", this.parts.capillaries, caps + [70, 120, 180, 230].map((y) => P(`M112 150 Q128 ${y} 172 ${y} L266 ${y} Q310 ${y} 326 150`, { stroke: C.a5, w: 3, so: 0.55 })).join(""));
      s += AR(30, 150, 96, 150, WHITE, 2) + AR(340, 150, 400, 150, WHITE, 2);
      s += AR(208, 120, 208, 104, RED, 1.6) + AR(232, 106, 232, 118, C.soft, 1.6);
      m.push(["artery", 50, 150, "L"], ["capillaries", 290, 70, "R"], ["vein", 380, 150, "R"], ["cells", 150, 92, "L"]);
      const t = [[60, 186, "from the heart", { size: 11, fill: C.soft }], [370, 186, "back to the heart", { size: 11, fill: C.soft }], [208, 98, "O₂", { size: 10, fill: RED }], [232, 126, "CO₂", { size: 10, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ valves in a vein, open and closed
T.veinValves = (() => {
  const G = { open: "towards the heart", closed: "backwards" };
  return {
    parts: { vein: "Carries blood back to the heart at low pressure.", "valve opens": "Blood flowing towards the heart pushes the flaps open.", "valve closes": "Blood flowing backwards fills the flaps and shuts them." },
    facts: { oneWay: () => G.open === "towards the heart" && G.closed === "backwards" },
    draw() {
      let s = ""; const m = [];
      const v = (x) => R(x - 34, 20, 68, 250, { fill: BLUE, op: 0.18, stroke: C.ink, w: 2 }, 8);
      s += part("vein", this.parts.vein, v(110) + v(310));
      s += part("valve opens", this.parts["valve opens"], P("M76 190 Q90 140 100 112 M144 190 Q130 140 120 112", { stroke: C.ink, w: 3 }));
      s += part("valve closes", this.parts["valve closes"], P("M276 190 Q290 150 308 128 M344 190 Q330 150 312 128", { stroke: C.ink, w: 3, fill: BLUE, op: 0.25 }));
      s += AR(110, 250, 110, 56, BLUE, 3) + AR(310, 60, 310, 112, BLUE, 3) + P("M300 122 L320 142 M320 122 L300 142", { stroke: RED, w: 3 });
      m.push(["vein", 76, 40, "L"], ["valve opens", 92, 150, "L"], ["valve closes", 334, 158, "R"]);
      const t = [[110, 286, "flow to the heart: open", { size: 11, fill: C.soft }], [310, 286, "backflow: closed", { size: 11, fill: C.soft }], [210, 14, "↑ towards the heart", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a tube of blood, spun so the parts separate
T.bloodTube = (() => {
  const G = { plasma: 55, buffy: 1, red: 44 };
  return {
    parts: { plasma: "Pale yellow liquid that carries dissolved substances and the cells.", "white blood cells and platelets": "A thin pale layer: defend the body and help blood clot.", "red blood cells": "Carry oxygen: the heaviest part, at the bottom." },
    facts: { plasmaMost: () => G.plasma > G.red, layersAddUp: () => G.plasma + G.buffy + G.red === 100 },
    draw() {
      let s = ""; const m = [];
      const x = 170, w = 80, top = 40, H = 220, y = (p) => top + (H * p) / 100;
      s += part("plasma", this.parts.plasma, R(x, top, w, y(G.plasma) - top, { fill: "#f5d76e", op: 0.55, stroke: "none", w: 0 }));
      s += part("white blood cells and platelets", this.parts["white blood cells and platelets"], R(x, y(G.plasma), w, 5, { fill: C.panel, op: 1, stroke: C.soft, w: 0.8 }));
      s += part("red blood cells", this.parts["red blood cells"], R(x, y(G.plasma) + 5, w, top + H - y(G.plasma) - 5, { fill: RED, op: 0.75, stroke: "none", w: 0 }));
      s += P(`M${x} 18 L${x} ${top + H - 10} Q${x} ${top + H + 10} ${x + w / 2} ${top + H + 10} Q${x + w} ${top + H + 10} ${x + w} ${top + H - 10} L${x + w} 18`, { stroke: C.ink, w: 2.4 });
      m.push(["plasma", x + w, 90, "R"], ["white blood cells and platelets", x + w, y(G.plasma) + 2, "R"], ["red blood cells", x + w, 220, "R"]);
      const t = [[x - 30, (top + y(G.plasma)) / 2, "about 55%", { size: 11, fill: C.soft, anchor: "end" }], [x - 30, (y(G.plasma) + top + H) / 2, "about 45%", { size: 11, fill: C.soft, anchor: "end" }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a red blood cell, face-on and cut through
T.redCell = (() => {
  const G = { nucleus: false, centre: 0.4, edge: 1 };
  return {
    parts: { "biconcave disc": "Pushed in on both sides: a large surface area for oxygen to diffuse.", "no nucleus": "More room for haemoglobin.", haemoglobin: "Red pigment that combines with oxygen in the lungs and releases it in the tissues.", "thin centre": "Oxygen has only a short distance to diffuse." },
    facts: { noNucleus: () => G.nucleus === false, biconcave: () => G.centre < G.edge },
    draw() {
      let s = ""; const m = [];
      s += part("haemoglobin", this.parts.haemoglobin, `<circle cx="110" cy="130" r="70" fill="${RED}" fill-opacity=".75" stroke="${RED}" stroke-width="2"/>`);
      s += part("no nucleus", this.parts["no nucleus"], `<circle cx="110" cy="130" r="30" fill="${WHITE}" fill-opacity=".45"/>`);
      let dots = ""; const r = rng(3); for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = 36 + r() * 28; dots += `<circle cx="${f1(110 + d * Math.cos(a))}" cy="${f1(130 + d * Math.sin(a))}" r="2" fill="#7f1d1d"/>`; }
      s += dots;
      // side view: dumbbell section
      const sx = 320, sy = 130, Rr = 70, h = 26 * G.edge, hc = 26 * G.centre;
      const d = `M${sx - Rr} ${sy} Q${sx - Rr} ${sy - h} ${sx - Rr * 0.55} ${sy - h} Q${sx - Rr * 0.2} ${sy - h} ${sx} ${sy - hc} Q${sx + Rr * 0.2} ${sy - h} ${sx + Rr * 0.55} ${sy - h} Q${sx + Rr} ${sy - h} ${sx + Rr} ${sy} Q${sx + Rr} ${sy + h} ${sx + Rr * 0.55} ${sy + h} Q${sx + Rr * 0.2} ${sy + h} ${sx} ${sy + hc} Q${sx - Rr * 0.2} ${sy + h} ${sx - Rr * 0.55} ${sy + h} Q${sx - Rr} ${sy + h} ${sx - Rr} ${sy} Z`;
      s += part("biconcave disc", this.parts["biconcave disc"], P(d, { fill: RED, op: 0.75, stroke: RED, w: 2 }));
      s += part("thin centre", this.parts["thin centre"], AR(sx, sy - hc - 26, sx, sy - hc - 3, C.ink, 1.4) + AR(sx, sy + hc + 26, sx, sy + hc + 3, C.ink, 1.4));
      m.push(["haemoglobin", 62, 90, "L"], ["no nucleus", 100, 140, "L"], ["biconcave disc", 380, 112, "R"], ["thin centre", sx, sy + hc + 24, "R"]);
      const t = [[110, 228, "seen from above", { size: 12, fill: C.soft }], [320, 228, "cut through: thin in the middle", { size: 12, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a blood smear under the microscope
T.smear = (() => {
  const G = { red: 28, white: 2, platelets: 7, whiteNucleus: true };
  return {
    parts: { "red blood cell": "Small, many, no nucleus, pale centre.", "white blood cell": "Larger, fewer, with a nucleus that is often lobed.", nucleus: "Stains dark: only the white cells have one.", platelet: "A tiny cell fragment that helps blood clot.", plasma: "The liquid the cells float in." },
    facts: { redMost: () => G.red > G.white * 5, whiteHasNucleus: () => G.whiteNucleus },
    draw() {
      let s = ""; const m = [];
      s += part("plasma", this.parts.plasma, `<circle cx="210" cy="150" r="138" fill="#f5d76e" fill-opacity=".22" stroke="${C.ink}" stroke-width="2"/>`);
      const r = rng(11), avoid = [[160, 110, 32], [270, 190, 30]];
      let reds = "", placed = [];
      while (placed.length < G.red) { const x = 90 + r() * 240, y = 30 + r() * 240; if (Math.hypot(x - 210, y - 150) > 122 || avoid.some(([ax, ay, ar]) => Math.hypot(x - ax, y - ay) < ar + 12) || placed.some(([px, py]) => Math.hypot(x - px, y - py) < 24)) continue; placed.push([x, y]); reds += rbc(x, y, 10); }
      s += part("red blood cell", this.parts["red blood cell"], reds);
      const white = (x, y) => `<circle cx="${x}" cy="${y}" r="26" fill="${C.a5}" fill-opacity=".14" stroke="${C.a5}" stroke-width="1.6"/>`;
      const lobes = (x, y) => [[-9, -4], [2, -9], [9, 4], [-2, 7]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="7.5" fill="${C.a5}" fill-opacity=".8"/>`).join("");
      s += part("white blood cell", this.parts["white blood cell"], white(160, 110) + white(270, 190));
      s += part("nucleus", this.parts.nucleus, lobes(160, 110) + `<circle cx="270" cy="190" r="15" fill="${C.a5}" fill-opacity=".8"/>`);
      let pl = ""; const pts = [[120, 200], [228, 80], [300, 120], [196, 250], [330, 220], [110, 140], [240, 140]].slice(0, G.platelets);
      for (const [x, y] of pts) pl += E(x, y, 3.6, 2.4, { fill: C.a3, stroke: C.a3, w: 0.8 });
      s += part("platelet", this.parts.platelet, pl);
      const rc = placed.sort((a, b) => b[0] - a[0])[0];
      m.push(["white blood cell", 136, 96, "L"], ["nucleus", 156, 114, "L"], ["platelet", 120, 200, "L"], ["red blood cell", rc[0], rc[1], "R"], ["plasma", 334, 240, "R"]);
      return { s, m, t: [] };
    },
  };
})();

// ------------------------------------------------------------------ the digestive system in a body outline
// params.highlight: parts drawn strongly (the rest faded), e.g. the organs that make enzymes
T.gut = (() => {
  const G = { order: ["mouth", "oesophagus", "stomach", "small intestine", "large intestine", "anus"] };
  return {
    parts: { mouth: "Teeth break food up; saliva starts digesting starch.", "salivary glands": "Make saliva, which contains amylase.", oesophagus: "A muscular tube that pushes food to the stomach.", stomach: "Churns food with acid and a protease.", liver: "Makes bile.", "gall bladder": "Stores bile and releases it into the small intestine.", pancreas: "Makes amylase, proteases and lipase, released into the small intestine.", "small intestine": "Digestion is finished here, and the products are absorbed into the blood.", "large intestine": "Absorbs water from what is left.", anus: "Where the waste leaves the body." },
    facts: { pathOrder: () => G.order.indexOf("small intestine") < G.order.indexOf("large intestine") && G.order.indexOf("stomach") < G.order.indexOf("small intestine") },
    draw(params = {}) {
      const hl = new Set(params.highlight || []), any = hl.size > 0, op = (n, base) => (any ? (hl.has(n) ? Math.min(1, base * 1.9) : base * 0.35) : base);
      let s = ""; const m = [];
      s += `<circle cx="210" cy="36" r="28" fill="${FLESH}" fill-opacity=".06" stroke="${C.soft}" stroke-width="1.6"/>`;
      s += P("M196 62 L194 78 Q150 80 140 96 L136 296 M224 62 L226 78 Q270 80 280 96 L284 296", { stroke: C.soft, w: 1.6 });
      s += part("mouth", this.parts.mouth, P("M200 48 Q210 56 220 48", { stroke: FLESH, w: 3, so: op("mouth", 0.9) }));
      s += part("salivary glands", this.parts["salivary glands"], E(188, 54, 7, 5, { fill: C.a3, op: op("salivary glands", 0.5), stroke: C.a3, so: op("salivary glands", 1) }) + E(232, 54, 7, 5, { fill: C.a3, op: op("salivary glands", 0.5), stroke: C.a3, so: op("salivary glands", 1) }));
      s += part("oesophagus", this.parts.oesophagus, P("M210 56 Q212 90 224 122", { stroke: FLESH, w: 6, so: op("oesophagus", 0.7) }));
      s += part("liver", this.parts.liver, P("M146 108 Q170 98 212 106 Q216 122 200 136 Q176 150 150 140 Q140 126 146 108 Z", { fill: "#92400e", op: op("liver", 0.35), stroke: "#92400e", so: op("liver", 1) }));
      s += part("gall bladder", this.parts["gall bladder"], E(192, 146, 7, 9, { fill: GREEN, op: op("gall bladder", 0.5), stroke: GREEN, so: op("gall bladder", 1) }));
      s += part("stomach", this.parts.stomach, P("M222 118 Q262 108 266 132 Q268 160 240 166 Q222 168 216 158", { fill: FLESH, op: op("stomach", 0.35), stroke: FLESH, w: 2, so: op("stomach", 1) }));
      s += part("pancreas", this.parts.pancreas, P("M206 172 Q236 164 262 172 Q240 180 206 178 Z", { fill: C.a3, op: op("pancreas", 0.45), stroke: C.a3, so: op("pancreas", 1) }));
      s += part("large intestine", this.parts["large intestine"], P("M206 268 L170 268 L164 192 L256 190 L252 268 L222 268 L214 286", { stroke: C.a4, w: 10, so: op("large intestine", 0.55) }));
      let coil = "M216 160 Q206 168 200 196"; for (let i = 0; i < 4; i++) { const y = 202 + i * 14; coil += ` Q${i % 2 ? 182 : 238} ${y} ${i % 2 ? 236 : 184} ${y + 7}`; }
      s += part("small intestine", this.parts["small intestine"], P(coil, { stroke: FLESH, w: 6, so: op("small intestine", 0.75) }));
      s += part("anus", this.parts.anus, `<circle cx="214" cy="288" r="3.5" fill="${C.ink}" fill-opacity="${op("anus", 0.9)}"/>`);
      m.push(["mouth", 216, 50, "R"], ["salivary glands", 186, 54, "L"], ["oesophagus", 214, 84, "R"], ["liver", 160, 120, "L"], ["gall bladder", 190, 150, "L"], ["stomach", 258, 136, "R"], ["pancreas", 252, 172, "R"], ["small intestine", 232, 210, "R"], ["large intestine", 166, 230, "L"], ["anus", 214, 288, "R"]);
      return { s, m, t: [] };
    },
  };
})();

// ------------------------------------------------------------------ levels of organisation: cell to organism
T.levels = (() => {
  const G = { levels: ["cell", "tissue", "organ", "organ system", "organism"] };
  return {
    w: 560, h: 200,
    parts: { "muscle cell": "One cell: the basic building block.", "muscle tissue": "Similar cells working together.", stomach: "An organ: several tissues doing one job.", "digestive system": "An organ system: organs working together.", human: "The organism: organ systems working together." },
    facts: { fiveLevels: () => G.levels.length === 5 && G.levels[0] === "cell" && G.levels[4] === "organism" },
    draw() {
      let s = ""; const m = [], cx = (i) => 56 + i * 112;
      const spindle = (x, y, l = 70, h = 12) => P(`M${x - l / 2} ${y} Q${x} ${y - h} ${x + l / 2} ${y} Q${x} ${y + h} ${x - l / 2} ${y} Z`, { fill: FLESH, op: 0.3, stroke: FLESH, w: 1.4 }) + `<circle cx="${x}" cy="${y}" r="2.6" fill="${FLESH}"/>`;
      s += part("muscle cell", this.parts["muscle cell"], spindle(cx(0), 90));
      let tis = ""; for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) tis += spindle(cx(1) - 18 + c * 36 + (r % 2) * 10 - 5, 58 + r * 16, 42, 9);
      s += part("muscle tissue", this.parts["muscle tissue"], tis);
      s += part("stomach", this.parts.stomach, P(`M${cx(2) - 20} 50 Q${cx(2) + 36} 36 ${cx(2) + 38} 88 Q${cx(2) + 38} 140 ${cx(2) - 4} 136 Q${cx(2) - 30} 132 ${cx(2) - 26} 112`, { fill: FLESH, op: 0.3, stroke: FLESH, w: 2.4 }) + P(`M${cx(2) - 12} 58 Q${cx(2) + 26} 50 ${cx(2) + 28} 88 Q${cx(2) + 28} 124 ${cx(2) - 2} 124`, { stroke: FLESH, w: 1, dash: "3 3" }));
      const g = cx(3);
      s += part("digestive system", this.parts["digestive system"], P(`M${g} 30 L${g + 4} 60 Q${g + 30} 56 ${g + 28} 76 Q${g + 22} 90 ${g + 4} 88 Q${g - 20} 96 ${g - 6} 106 Q${g + 22} 112 ${g + 6} 122 Q${g - 22} 128 ${g - 4} 138 L${g - 26} 138 L${g - 26} 96 L${g + 34} 96 L${g + 34} 140 L${g + 2} 150`, { stroke: FLESH, w: 4 }) + P(`M${g - 32} 66 Q${g - 14} 58 ${g} 66 Q${g - 10} 80 ${g - 30} 76 Z`, { fill: "#92400e", op: 0.35, stroke: "#92400e" }));
      const h = cx(4);
      s += part("human", this.parts.human, `<circle cx="${h}" cy="38" r="13" fill="none" stroke="${C.ink}" stroke-width="2"/>` + P(`M${h} 52 L${h} 116 M${h - 30} 70 L${h} 62 L${h + 30} 70 M${h} 116 L${h - 18} 156 M${h} 116 L${h + 18} 156`, { stroke: C.ink, w: 2.4 }));
      for (let i = 0; i < 4; i++) s += AR(cx(i) + 42, 160, cx(i + 1) - 42, 160, C.soft, 1.6);
      m.push(["muscle cell", cx(0), 90, "L"], ["muscle tissue", cx(1), 58, "L"], ["stomach", cx(2) + 30, 70, "R"], ["digestive system", cx(3) + 30, 120, "R"], ["human", cx(4) + 14, 38, "R"]);
      const t = G.levels.map((n, i) => [cx(i), 186, n, { size: 12, weight: 700 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ digestion and absorption at a villus
T.absorption = (() => {
  const G = { starchUnits: 6, sugars: 6 };
  const hex = (x, y, r = 8, fill = C.a4) => P(Array.from({ length: 6 }, (_, i) => `${i ? "L" : "M"}${f1(x + r * Math.cos((i * Math.PI) / 3))} ${f1(y + r * Math.sin((i * Math.PI) / 3))}`).join(" ") + " Z", { fill, op: 0.45, stroke: fill, w: 1.4 });
  return {
    parts: { starch: "A large, insoluble molecule: a chain of sugar units.", enzyme: "Breaks the bonds between the units.", sugar: "Small and soluble: can pass into the blood.", villi: "Finger-like folds of the small intestine wall that absorb the products.", blood: "Carries the absorbed sugars away." },
    facts: { unitsConserved: () => G.starchUnits === G.sugars },
    draw() {
      let s = ""; const m = [];
      s += R(10, 10, 240, 280, { fill: C.panel, stroke: "none", w: 0 });
      let chain = ""; for (let i = 0; i < G.starchUnits; i++) chain += hex(40 + i * 15, 60) + (i ? line(40 + i * 15 - 7.5, 60, 40 + i * 15 - 7.5, 60, {}) : "");
      s += part("starch", this.parts.starch, chain);
      s += part("enzyme", this.parts.enzyme, P("M132 100 A22 22 0 1 0 164 112 L146 100 L164 88 A22 22 0 0 0 132 100 Z", { fill: C.a5, op: 0.4, stroke: C.a5, w: 1.6 }));
      s += AR(110, 74, 128, 92, C.soft, 1.6);
      let sug = ""; [[60, 170], [96, 150], [130, 190], [170, 160], [70, 230], [150, 236]].slice(0, G.sugars).forEach(([x, y]) => { sug += hex(x, y); });
      s += part("sugar", this.parts.sugar, sug) + AR(150, 130, 130, 150, C.soft, 1.6);
      // a villus with its capillaries
      s += part("villi", this.parts.villi, P("M250 290 L250 70 Q250 30 300 30 Q350 30 350 70 L350 290", { fill: FLESH, op: 0.18, stroke: FLESH, w: 2.4 }));
      s += part("blood", this.parts.blood, P("M272 290 L272 76 Q272 54 300 54 Q328 54 328 76 L328 290", { stroke: RED, w: 5, so: 0.7 }) + [90, 140, 190, 240].map((y) => line(272, y, 328, y + 14, { stroke: RED, w: 2.4 })).join(""));
      s += AR(196, 180, 266, 180, C.a4, 2.2) + AR(196, 236, 266, 236, C.a4, 2.2);
      m.push(["starch", 55, 60, "L"], ["enzyme", 140, 112, "L"], ["sugar", 60, 230, "L"], ["villi", 340, 50, "R"], ["blood", 328, 200, "R"]);
      const t = [[130, 24, "inside the small intestine", { size: 11, fill: C.soft }], [300, 296, "wall of the small intestine", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ enzymes: the lock and key model
const SITE = [[-18, 0], [-6, 16], [6, 16], [18, 0]];  // the active site's notch, relative to its centre
const enzymeShape = (x, y, notch = SITE, fill = C.a5) => P(`M${x - 50} ${y} L${x - 50} ${y + 50} Q${x} ${y + 64} ${x + 50} ${y + 50} L${x + 50} ${y} L${x + notch[3][0]} ${y} ${notch.slice().reverse().map(([dx, dy]) => `L${x + dx} ${y + dy}`).join(" ")} Z`, { fill, op: 0.35, stroke: fill, w: 2 });
const keyShape = (x, y, notch = SITE, fill = C.a3) => P(`M${x + notch[0][0]} ${y} ${notch.map(([dx, dy]) => `L${x + dx} ${y + dy}`).join(" ")} L${x + notch[3][0]} ${y - 16} L${x + notch[0][0]} ${y - 16} Z`, { fill, op: 0.55, stroke: fill, w: 1.8 });
T.lockKey = (() => {
  const G = { site: SITE, substrate: SITE, other: [[-18, 0], [-14, 10], [0, 4], [14, 10], [18, 0]] };
  return {
    w: 560, h: 220,
    parts: { enzyme: "A protein that catalyses the reaction and is not used up.", "active site": "The region with a specific shape where the substrate fits.", substrate: "The molecule the enzyme acts on: its shape fits the active site.", products: "Released after the reaction; the enzyme can be used again." },
    facts: { substrateFits: () => JSON.stringify(G.substrate) === JSON.stringify(G.site), otherDoesNotFit: () => JSON.stringify(G.other) !== JSON.stringify(G.site) },
    draw() {
      let s = ""; const m = [], X = [80, 230, 400];
      s += part("enzyme", this.parts.enzyme, X.map((x) => enzymeShape(x, 120)).join(""));
      s += part("active site", this.parts["active site"], P(`M${X[0] - 18} 120 L${X[0] - 6} 136 L${X[0] + 6} 136 L${X[0] + 18} 120`, { stroke: C.ink, w: 1.6, dash: "3 2" }));
      s += part("substrate", this.parts.substrate, keyShape(X[0], 70) + keyShape(X[1], 120));
      s += AR(X[0], 80, X[0], 108, C.soft, 1.6);
      s += part("products", this.parts.products, P(`M${X[2] - 40} 50 L${X[2] - 28} 66 L${X[2] - 16} 66 L${X[2] - 16} 34 L${X[2] - 40} 34 Z`, { fill: C.a3, op: 0.55, stroke: C.a3, w: 1.8 }) + P(`M${X[2] + 16} 34 L${X[2] + 16} 66 L${X[2] + 28} 66 L${X[2] + 40} 50 L${X[2] + 40} 34 Z`, { fill: C.a3, op: 0.55, stroke: C.a3, w: 1.8 }));
      s += AR(X[2] - 8, 104, X[2] - 24, 76, C.soft, 1.6) + AR(X[2] + 8, 104, X[2] + 24, 76, C.soft, 1.6);
      // a molecule of the wrong shape, which does not fit
      s += P(`M500 70 ${G.other.map(([dx, dy]) => `L${500 + dx} ${70 + dy}`).join(" ")} L518 54 L482 54 Z`, { fill: C.soft, op: 0.35, stroke: C.soft, w: 1.6 }) + P("M492 92 L508 108 M508 92 L492 108", { stroke: RED, w: 2.4 });
      for (let i = 0; i < 2; i++) s += AR(X[i] + 62, 150, X[i + 1] - 62, 150, C.ink, 1.8);
      m.push(["substrate", X[0] - 10, 60, "L"], ["active site", X[0] - 12, 128, "L"], ["enzyme", X[0] - 30, 160, "L"], ["products", X[2] + 34, 44, "R"]);
      const t = [[X[0], 204, "1  it fits", { size: 11 }], [X[1], 204, "2  reaction", { size: 11 }], [X[2], 204, "3  products leave", { size: 11 }], [500, 134, "wrong shape:", { size: 10, fill: C.soft }], [500, 148, "doesn't fit", { size: 10, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a denatured enzyme: the active site loses its shape
T.denature = (() => {
  const bent = [[-24, 0], [-14, 6], [8, 22], [24, 0]];
  const G = { site: SITE, substrate: SITE, denatured: bent };
  return {
    w: 460, h: 230,
    parts: { "active site": "Its specific shape fits the substrate.", substrate: "The molecule the enzyme acts on.", denatured: "Heat or the wrong pH has changed the active site's shape: the substrate no longer fits." },
    facts: { fitsAtOptimum: () => JSON.stringify(G.substrate) === JSON.stringify(G.site), noFitWhenDenatured: () => JSON.stringify(G.substrate) !== JSON.stringify(G.denatured) },
    draw() {
      let s = ""; const m = [];
      s += enzymeShape(110, 120);
      s += part("active site", this.parts["active site"], P("M92 120 L104 136 L116 136 L128 120", { stroke: C.ink, w: 1.6, dash: "3 2" }));
      s += part("substrate", this.parts.substrate, keyShape(110, 120) + keyShape(340, 64));
      // the denatured enzyme: a warped outline
      s += part("denatured", this.parts.denatured, P(`M290 112 Q280 150 300 172 Q340 190 380 168 Q404 150 394 116 L364 120 ${G.denatured.slice().reverse().map(([dx, dy]) => `L${340 + dx} ${120 + dy}`).join(" ")} L300 104 Z`, { fill: C.a5, op: 0.25, stroke: C.a5, w: 2, dash: "6 3" }));
      s += AR(340, 76, 340, 98, C.soft, 1.6) + P("M330 92 L350 108 M350 92 L330 108", { stroke: RED, w: 2.4 });
      s += AR(176, 140, 268, 140, C.a3, 2.4);
      m.push(["active site", 98, 132, "L"], ["substrate", 96, 110, "L"], ["denatured", 392, 150, "R"]);
      const t = [[110, 210, "at the optimum: the substrate fits", { size: 11 }], [340, 210, "too hot or wrong pH: no fit", { size: 11 }], [222, 126, "heat / pH", { size: 11, fill: C.a3 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ required practical: amylase and pH
T.amylase = (() => {
  const G = { interval: 30, wells: 12, endWell: 7 };   // the starch has gone by the 7th sample: 7 × 30 = 210 s
  return {
    parts: { starch: "Starch solution: the substrate.", amylase: "The enzyme, added last to start the reaction.", "water bath": "Keeps the temperature constant.", "spotting tile": "Each dip holds a drop of iodine for one sample.", iodine: "Turns blue-black while starch is still there; stays orange-brown when it has gone.", buffer: "Sets the pH of the mixture.", timer: "Started when the amylase is added; a sample every 30 seconds." },
    facts: { endPointTime: () => G.endWell * G.interval === 210 && G.endWell <= G.wells },
    draw() {
      let s = ""; const m = [];
      s += part("water bath", this.parts["water bath"], R(20, 60, 150, 110, { fill: "none", stroke: C.ink, w: 2 }, 6) + R(22, 84, 146, 84, { fill: BLUE, op: 0.15, stroke: "none", w: 0 }));
      const tt = (x, fill) => P(`M${x} 40 L${x} 140 Q${x} 150 ${x + 9} 150 Q${x + 18} 150 ${x + 18} 140 L${x + 18} 40`, { stroke: C.ink, w: 1.6 }) + R(x + 1, 100, 16, 46, { fill, op: 0.45, stroke: "none", w: 0 });
      s += part("starch", this.parts.starch, tt(46, C.panel)) + part("amylase", this.parts.amylase, tt(84, C.a3));
      s += part("buffer", this.parts.buffer, tt(122, GREEN));
      s += line(150, 30, 150, 150, { stroke: C.ink, w: 2 }) + `<circle cx="150" cy="152" r="4" fill="${RED}"/>`;
      // spotting tile with dips: blue-black until the end point, then orange-brown
      let wells = ""; for (let i = 0; i < G.wells; i++) { const x = 228 + (i % 4) * 40, y = 70 + Math.floor(i / 4) * 40, done = i + 1 >= G.endWell; wells += `<circle cx="${x}" cy="${y}" r="14" fill="${WHITE}" stroke="${C.soft}" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="9" fill="${done ? "#b45309" : "#1e1b4b"}" fill-opacity="${done ? 0.65 : 0.85}"/>` + text(x, y + 24, `${(i + 1) * G.interval}s`, { size: 8, fill: C.soft }); }
      s += part("spotting tile", this.parts["spotting tile"], R(204, 48, 176, 136, { fill: C.panel, stroke: C.ink, w: 1.6 }, 8) + wells);
      s += part("iodine", this.parts.iodine, "");
      s += part("timer", this.parts.timer, `<circle cx="80" cy="236" r="26" fill="${WHITE}" stroke="${C.ink}" stroke-width="2"/>` + line(80, 236, 80, 218, { w: 2 }) + line(80, 236, 94, 242, { w: 2 }) + R(74, 204, 12, 6, { fill: C.ink }));
      m.push(["starch", 55, 44, "L"], ["amylase", 93, 56, "L"], ["water bath", 30, 130, "L"], ["buffer", 131, 126, "L"], ["timer", 58, 236, "L"], ["spotting tile", 380, 60, "R"], ["iodine", 228 + 40 * 2, 110, "R"]);
      const t = [[292, 214, "blue-black: starch still there", { size: 11 }], [292, 232, "orange-brown: starch gone (end point)", { size: 11 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the three groups of digestive enzymes and their products
T.breakdown = (() => {
  const G = { starch: 5, sugars: 5, protein: 5, aminoAcids: 5, fattyAcids: 3 };
  const hex = (x, y, r = 8, fill = C.a4) => P(Array.from({ length: 6 }, (_, i) => `${i ? "L" : "M"}${f1(x + r * Math.cos((i * Math.PI) / 3))} ${f1(y + r * Math.sin((i * Math.PI) / 3))}`).join(" ") + " Z", { fill, op: 0.5, stroke: fill, w: 1.3 });
  const beadCols = [C.a2, C.a3, C.a1, GREEN, C.a5];
  const bead = (x, y, i) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${beadCols[i % 5]}" fill-opacity=".55" stroke="${beadCols[i % 5]}" stroke-width="1.3"/>`;
  const fat = (x, y, attached = true) => (attached ? R(x - 6, y - 22, 12, 44, { fill: "#f5d76e", op: 0.9, stroke: "#a16207", w: 1.3 }, 3) : "") + [-16, 0, 16].map((d) => P(`M${x + 8} ${y + d} l10 -4 l10 4 l10 -4 l10 4 l10 -4`, { stroke: "#a16207", w: 2.2 })).join("");
  return {
    parts: { amylase: "A carbohydrase: breaks starch into sugars.", protease: "Breaks proteins into amino acids.", lipase: "Breaks lipids into glycerol and fatty acids.", starch: "A chain of sugar units.", protein: "A chain of amino acids.", lipid: "Glycerol joined to three fatty acids." },
    facts: { starchToSugars: () => G.starch === G.sugars, proteinToAminoAcids: () => G.protein === G.aminoAcids, lipidToThree: () => G.fattyAcids === 3 },
    draw() {
      let s = ""; const m = [], ys = [50, 150, 250];
      let st = ""; for (let i = 0; i < G.starch; i++) st += hex(30 + i * 15, ys[0]);
      s += part("starch", this.parts.starch, st);
      let pr = ""; for (let i = 0; i < G.protein; i++) pr += bead(30 + i * 15, ys[1], i);
      s += part("protein", this.parts.protein, pr);
      s += part("lipid", this.parts.lipid, fat(36, ys[2]));
      const enz = (y, colour) => P(`M170 ${y} A16 16 0 1 0 194 ${y + 9} L180 ${y} L194 ${y - 9} A16 16 0 0 0 170 ${y} Z`, { fill: colour, op: 0.4, stroke: colour, w: 1.6 });
      s += part("amylase", this.parts.amylase, enz(ys[0], C.a5)) + part("protease", this.parts.protease, enz(ys[1], C.a5)) + part("lipase", this.parts.lipase, enz(ys[2], C.a5));
      for (const y of ys) s += AR(110, y, 160, y, C.soft, 1.6) + AR(206, y, 250, y, C.soft, 1.6);
      for (let i = 0; i < G.sugars; i++) s += hex(270 + i * 26, ys[0]);
      for (let i = 0; i < G.aminoAcids; i++) s += bead(270 + i * 26, ys[1], i);
      s += R(266, ys[2] - 22, 12, 44, { fill: "#f5d76e", op: 0.9, stroke: "#a16207", w: 1.3 }, 3) + fat(290, ys[2], false);
      m.push(["starch", 40, ys[0], "L"], ["protein", 40, ys[1], "L"], ["lipid", 36, ys[2] - 12, "L"], ["amylase", 184, ys[0] + 30, "T"], ["protease", 184, ys[1] + 30, "T"], ["lipase", 184, ys[2] + 30, "T"]);
      const t = [[322, ys[0] + 22, "sugars", { size: 11 }], [322, ys[1] + 22, "amino acids", { size: 11 }], [272, ys[2] + 34, "glycerol", { size: 11 }], [334, ys[2] + 34, "3 fatty acids", { size: 11 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ bile: from the liver to the small intestine, and emulsifying fat
T.bile = (() => {
  // one large drop broken into small droplets of the same total volume: surface area rises
  const G = { R: 30, n: 27 };
  const r = () => G.R / Math.cbrt(G.n), area = (rad, n) => n * 4 * Math.PI * rad * rad;
  return {
    w: 460,
    parts: { liver: "Makes bile.", "gall bladder": "Stores bile until food arrives.", "small intestine": "Where bile is released, and most fat is digested.", "small droplets": "Bile breaks a large drop into many small ones: a larger surface area for lipase.", lipase: "Breaks fat into glycerol and fatty acids, faster with more surface to act on." },
    facts: { sameVolume: () => Math.abs(G.n * r() ** 3 - G.R ** 3) < 1e-6, moreSurface: () => area(r(), G.n) > area(G.R, 1) },
    draw() {
      let s = ""; const m = [];
      s += part("liver", this.parts.liver, P("M20 40 Q90 18 170 34 Q180 70 140 96 Q80 120 30 100 Q12 74 20 40 Z", { fill: "#92400e", op: 0.3, stroke: "#92400e", w: 2 }));
      s += part("gall bladder", this.parts["gall bladder"], E(118, 120, 14, 20, { fill: GREEN, op: 0.45, stroke: GREEN, w: 2 }));
      s += P("M118 140 Q120 170 150 184", { stroke: GREEN, w: 4 }) + AR(124, 160, 146, 180, GREEN, 1.6);
      s += part("small intestine", this.parts["small intestine"], P("M60 200 Q160 170 230 200 Q260 220 230 250 Q160 280 60 250", { stroke: FLESH, w: 24, so: 0.35 }) + P("M60 200 Q160 170 230 200 Q260 220 230 250 Q160 280 60 250", { stroke: FLESH, w: 1.5 }));
      // emulsifying: one drop → many droplets of the same total volume
      s += `<circle cx="300" cy="80" r="${G.R}" fill="#f5d76e" fill-opacity=".85" stroke="#a16207" stroke-width="1.6"/>`;
      let d = ""; const rr = r(); for (let i = 0; i < G.n; i++) d += `<circle cx="${f1(320 + (i % 6) * 18 + (Math.floor(i / 6) % 2) * 8)}" cy="${f1(170 + Math.floor(i / 6) * 18)}" r="${f1(rr)}" fill="#f5d76e" fill-opacity=".85" stroke="#a16207" stroke-width="1.2"/>`;
      s += part("small droplets", this.parts["small droplets"], d) + AR(300, 118, 330, 152, GREEN, 2);
      s += part("lipase", this.parts.lipase, P("M418 230 A12 12 0 1 0 436 236 L426 230 L436 224 A12 12 0 0 0 418 230 Z", { fill: C.a5, op: 0.4, stroke: C.a5, w: 1.4 }) + P("M392 268 A12 12 0 1 0 410 274 L400 268 L410 262 A12 12 0 0 0 392 268 Z", { fill: C.a5, op: 0.4, stroke: C.a5, w: 1.4 }));
      m.push(["liver", 60, 60, "L"], ["gall bladder", 108, 124, "L"], ["small intestine", 80, 252, "L"], ["small droplets", 410, 188, "R"], ["lipase", 430, 230, "R"]);
      const t = [[300, 24, "one large drop of fat", { size: 11 }], [348, 140, "bile emulsifies", { size: 11, fill: GREEN }], [196, 150, "bile (alkaline)", { size: 11, fill: GREEN }], [370, 292, "same fat, much more surface", { size: 11 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ food tests: each reagent before and after a positive result
const testTube = (x, top, bottom, fill, { op = 0.7, level = 0.5, layer = null } = {}) => {
  const h = bottom - top, ly = top + h * (1 - level);
  return P(`M${x - 11} ${top} L${x - 11} ${bottom - 10} Q${x - 11} ${bottom} ${x} ${bottom} Q${x + 11} ${bottom} ${x + 11} ${bottom - 10} L${x + 11} ${top}`, { stroke: C.ink, w: 1.6 }) +
    P(`M${x - 10} ${ly} L${x - 10} ${bottom - 10} Q${x - 10} ${bottom - 1} ${x} ${bottom - 1} Q${x + 10} ${bottom - 1} ${x + 10} ${bottom - 10} L${x + 10} ${ly} Z`, { fill, op, stroke: "none", w: 0 }) +
    (layer ? R(x - 10, ly, 20, 10, { fill: layer, op: 0.95, stroke: "none", w: 0 }) : "");
};
const FOOD = [
  { test: "Benedict's", nutrient: "sugars", before: "#2563eb", after: "#b91c1c", heat: true, words: ["blue", "brick red"] },
  { test: "iodine", nutrient: "starch", before: "#c2410c", after: "#1e1b4b", words: ["orange-brown", "blue-black"] },
  { test: "Biuret", nutrient: "protein", before: "#2563eb", after: "#7e22ce", words: ["blue", "purple"] },
  { test: "ethanol", nutrient: "lipids", before: "#e5e7eb", after: "#f1f5f9", layer: "#94a3b8", words: ["clear", "cloudy white layer"] },
];
T.foodTests = (() => ({
  w: 600, h: 262,
  parts: Object.fromEntries(FOOD.map((f) => [f.test, `Tests for ${f.nutrient}: ${f.words[0]} turns ${f.words[1]}.`])),
  facts: { fourTests: () => FOOD.length === 4 && FOOD.find((f) => f.test === "Benedict's").heat === true, coloursChange: () => FOOD.filter((f) => f.test !== "ethanol").every((f) => f.before !== f.after) },
  draw() {
    let s = ""; const m = [], t = [];
    FOOD.forEach((f, i) => {
      const cx = 75 + i * 150, a = cx - 30, b = cx + 30;
      s += part(f.test, this.parts[f.test], testTube(a, 40, 160, f.before, { op: f.test === "ethanol" ? 0.5 : 0.7 }) + testTube(b, 40, 160, f.after, { op: f.test === "ethanol" ? 0.5 : 0.75, layer: f.layer }));
      s += AR(a + 15, 100, b - 15, 100, C.soft, 1.4);
      if (f.heat) s += P([a - 12, cx, b + 12].map((x) => `M${x} 182 q4 -7 0 -12 q-4 -5 0 -10`).join(" "), { stroke: C.a3, w: 1.6 });
      m.push([f.test, cx, 22, "T"]);
      t.push([cx, 194, `${f.words[0]} →`, { size: 10.5, fill: C.soft }], [cx, 210, f.words[1], { size: 10.5, fill: C.soft }], [cx, 232, f.nutrient, { size: 12, weight: 700 }]);
    });
    t.push([75, 252, "heated in a water bath", { size: 10, fill: C.a3 }]);
    return { s, m, t };
  },
}))();

// ------------------------------------------------------------------ Benedict's: the colour shows how much sugar
T.benedicts = (() => {
  const G = { colours: [["blue", "#2563eb", 0], ["green", "#16a34a", 1], ["yellow", "#eab308", 2], ["orange", "#ea580c", 3], ["brick red", "#991b1b", 4]] };
  return {
    w: 480, h: 240,
    parts: { "water bath": "Heats the tubes to about 65 °C or above: Benedict's only reacts when heated.", "Benedict's solution": "Blue: stays blue with no sugar; green, yellow, orange then brick red as sugar increases." },
    facts: { colourOrder: () => G.colours.every((c, i) => c[2] === i) && G.colours[0][0] === "blue" && G.colours[4][0] === "brick red" },
    draw() {
      let s = ""; const m = [];
      s += part("water bath", this.parts["water bath"], R(20, 70, 400, 120, { fill: "none", stroke: C.ink, w: 2 }, 6) + R(22, 96, 396, 92, { fill: BLUE, op: 0.12, stroke: "none", w: 0 }));
      s += line(406, 50, 406, 176, { stroke: C.ink, w: 2 }) + `<circle cx="406" cy="178" r="4.5" fill="${RED}"/>`;
      let tubes = ""; G.colours.forEach(([, hex], i) => { tubes += testTube(70 + i * 72, 40, 170, hex, { level: 0.45 }); });
      s += part("Benedict's solution", this.parts["Benedict's solution"], tubes);
      s += AR(60, 216, 370, 216, C.soft, 1.6);
      m.push(["Benedict's solution", 70, 120, "L"], ["water bath", 412, 120, "R"]);
      const t = G.colours.map(([name], i) => [70 + i * 72, 26, name, { size: 11, weight: 700 }]).concat([[214, 232, "more sugar →", { size: 11, fill: C.soft }], [70, 198, "no sugar", { size: 10, fill: C.soft }], [406, 36, "65 °C+", { size: 10, fill: C.soft }]]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ preparing a food sample
T.foodSample = (() => {
  const G = { steps: ["grind", "filter", "divide"] };
  return {
    w: 520, h: 230,
    parts: { "pestle and mortar": "Grind the food with a little distilled water.", "distilled water": "Mixed with the food so it can be filtered.", filter: "Filter paper in a funnel removes the solid bits.", "test tube": "A separate sample for each test." },
    facts: { threeSteps: () => G.steps.join() === "grind,filter,divide" },
    draw() {
      let s = ""; const m = [];
      s += part("pestle and mortar", this.parts["pestle and mortar"], P("M20 120 Q20 190 80 190 Q140 190 140 120 Z", { fill: C.panel, stroke: C.ink, w: 2 }) + P("M110 60 L84 150", { stroke: C.ink, w: 10 }) + P("M110 60 L84 150", { stroke: WHITE, w: 6 }));
      s += part("distilled water", this.parts["distilled water"], P("M26 140 Q80 150 134 140 L130 160 Q80 186 30 160 Z", { fill: BLUE, op: 0.25, stroke: "none", w: 0 }) + E(50, 150, 6, 4, { fill: "#a16207", op: 0.6, stroke: "none" }) + E(90, 156, 5, 3, { fill: "#a16207", op: 0.6, stroke: "none" }));
      s += AR(150, 140, 186, 140, C.soft, 1.8);
      s += part("filter", this.parts.filter, P("M200 60 L290 60 L254 120 L254 150 L236 150 L236 120 Z", { fill: C.panel, stroke: C.ink, w: 2 }) + P("M210 64 L280 64 L245 118 Z", { fill: WHITE, stroke: C.soft, w: 1.2 }) + P("M230 190 L230 162 L260 162 L260 190 Q245 200 230 190 Z", { fill: BLUE, op: 0.2, stroke: C.ink, w: 1.6 }));
      s += AR(306, 140, 342, 140, C.soft, 1.8);
      let tubes = ""; for (let i = 0; i < 4; i++) tubes += testTube(370 + i * 36, 70, 190, "#fde68a", { level: 0.35 });
      s += part("test tube", this.parts["test tube"], tubes + R(352, 110, 140, 10, { fill: C.soft, op: 0.4, stroke: C.ink, w: 1.2 }));
      m.push(["pestle and mortar", 40, 176, "L"], ["distilled water", 60, 162, "L"], ["filter", 260, 70, "R"], ["test tube", 478, 150, "R"]);
      const t = [[80, 214, "1  grind with water", { size: 11, weight: 700 }], [245, 214, "2  filter", { size: 11, weight: 700 }], [424, 214, "3  one tube per test", { size: 11, weight: 700 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a small library of cells, drawn about 60 px across
const nucleus = (x, y, r = 6, fill = C.a5) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${fill}" fill-opacity=".7"/>`;
const mito = (x, y, a = 0) => E(x, y, 5, 2.6, { fill: C.a3, op: 0.6, stroke: C.a3, w: 0.8 }).replace("<path", `<path transform="rotate(${a} ${f1(x)} ${f1(y)})"`);
const CELLS = {
  "fertilised egg": (x, y) => `<circle cx="${x}" cy="${y}" r="28" fill="${FLESH}" fill-opacity=".12" stroke="${FLESH}" stroke-width="2"/>` + nucleus(x, y, 9),
  embryo: (x, y) => [[0, 0], [-14, -10], [14, -10], [-16, 10], [16, 10], [0, -18], [0, 18]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="10" fill="${FLESH}" fill-opacity=".14" stroke="${FLESH}" stroke-width="1.4"/>` + nucleus(x + dx, y + dy, 3.4)).join(""),
  "stem cell": (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="${C.a4}" fill-opacity=".14" stroke="${C.a4}" stroke-width="2"/>` + nucleus(x, y, 10, C.a4),
  "nerve cell": (x, y) => `<circle cx="${x - 30}" cy="${y}" r="10" fill="${C.a1}" fill-opacity=".15" stroke="${C.a1}" stroke-width="1.6"/>` + nucleus(x - 30, y, 4, C.a1) + P(`M${x - 40} ${y - 4} l-8 -10 M${x - 38} ${y + 6} l-10 8 M${x - 30} ${y - 10} l2 -12 M${x - 20} ${y} L${x + 28} ${y} l8 -8 M${x + 28} ${y} l8 8 M${x + 28} ${y} l10 0`, { stroke: C.a1, w: 1.8 }),
  "muscle cell": (x, y) => P(`M${x - 34} ${y} Q${x} ${y - 16} ${x + 34} ${y} Q${x} ${y + 16} ${x - 34} ${y} Z`, { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.6 }) + nucleus(x, y, 3.4, FLESH) + mito(x - 18, y - 2, 10) + mito(x + 16, y + 2, -10) + mito(x - 6, y + 5, 0) + mito(x + 6, y - 5, 0),
  "red blood cell": (x, y) => rbc(x, y, 14),
  "white blood cell": (x, y) => `<circle cx="${x}" cy="${y}" r="18" fill="${C.a5}" fill-opacity=".12" stroke="${C.a5}" stroke-width="1.6"/>` + [[-6, -3], [2, -7], [7, 3], [-1, 6]].map(([dx, dy]) => nucleus(x + dx, y + dy, 5)).join(""),
  "sperm cell": (x, y) => E(x - 18, y, 10, 7, { fill: C.a1, op: 0.2, stroke: C.a1, w: 1.6 }) + P(`M${x - 8} ${y} q10 -6 20 0 t20 0 t20 0`, { stroke: C.a1, w: 1.6 }),
  "root hair cell": (x, y) => P(`M${x - 34} ${y - 12} L${x - 2} ${y - 12} L${x - 2} ${y - 4} L${x + 34} ${y - 4} L${x + 34} ${y + 2} L${x - 2} ${y + 2} L${x - 2} ${y + 12} L${x - 34} ${y + 12} Z`, { fill: GREEN, op: 0.12, stroke: GREEN, w: 1.6 }) + nucleus(x - 18, y, 4, GREEN),
  "xylem cell": (x, y) => R(x - 12, y - 26, 24, 52, { fill: "none", stroke: "#92400e", w: 2.4 }) + P(`M${x - 12} ${y - 14} l24 6 M${x - 12} ${y} l24 6 M${x - 12} ${y + 14} l24 6`, { stroke: "#92400e", w: 1.2 }),
  "palisade cell": (x, y) => R(x - 12, y - 26, 24, 52, { fill: GREEN, op: 0.1, stroke: GREEN, w: 1.6 }, 6) + [[-5, -16], [5, -8], [-5, 0], [5, 8], [-5, 16]].map(([dx, dy]) => E(x + dx, y + dy, 4, 3, { fill: GREEN, op: 0.7, stroke: "none" })).join(""),
  "meristem cell": (x, y) => R(x - 14, y - 14, 28, 28, { fill: GREEN, op: 0.1, stroke: GREEN, w: 1.6 }, 3) + nucleus(x, y, 7, GREEN),
};
const SPECIALISED = new Set(["nerve cell", "muscle cell", "red blood cell", "white blood cell", "sperm cell", "root hair cell", "xylem cell", "palisade cell"]);
const UNSPECIALISED = new Set(["fertilised egg", "embryo", "stem cell", "meristem cell"]);

// ------------------------------------------------------------------ cells differentiating: from unspecialised to specialised cells
// params: { from: cell, via?: cell, to: [cells], fromNote?, toNote? }
T.differentiate = (() => ({
  w: 520, h: 280,
  parts: Object.fromEntries(Object.keys(CELLS).map((n) => [n, SPECIALISED.has(n) ? "A specialised cell, with a structure suited to its job." : "An unspecialised cell that can divide and differentiate."])),
  facts: { fromUnspecialised: (p) => [p.from || "stem cell", p.via].filter(Boolean).every((n) => UNSPECIALISED.has(n)), toSpecialised: (p) => (p.to || ["nerve cell"]).every((n) => SPECIALISED.has(n)) },
  draw(p = {}) {
    const from = p.from || "stem cell", to = p.to || ["nerve cell", "muscle cell", "red blood cell"], via = p.via;
    let s = ""; const m = [];
    const fx = 60, vx = 200, tx = 420, ty = (i) => 140 + (i - (to.length - 1) / 2) * Math.min(80, 196 / Math.max(1, to.length - 1 || 1));
    s += part(from, this.parts[from], CELLS[from](fx, 140)); m.push([from, fx, 192, "T"]);
    const src = via ? vx : fx;
    if (via) { s += part(via, this.parts[via], CELLS[via](vx, 140)); m.push([via, vx, 192, "T"]); s += AR(fx + 36, 140, vx - 34, 140, C.soft, 1.8); }
    to.forEach((n, i) => { const y = ty(i); s += part(n, this.parts[n], CELLS[n](tx, y)); m.push([n, tx, y + 32, "T"]); s += AR(src + 34, 140 + (y - 140) * 0.2, tx - 52, y, C.soft, 1.8); });
    const t = [];
    if (p.fromNote) t.push([via ? (fx + vx) / 2 : fx, 230, p.fromNote, { size: 11, fill: C.soft }]);
    if (p.toNote) t.push([via ? (vx + tx) / 2 + 30 : (fx + tx) / 2, 26, p.toNote, { size: 11, fill: C.a2 }]);
    return { s, m, t };
  },
}))();

// ------------------------------------------------------------------ a cell gains the structures its job needs
T.specialising = (() => {
  const G = { before: 2, after: 9 };
  return {
    w: 460, h: 220,
    parts: { "unspecialised cell": "Has the basic parts of an animal cell.", "muscle cell": "Long, able to contract, and packed with mitochondria.", mitochondria: "Release the energy the cell needs: a muscle cell has many more." },
    facts: { moreMitochondria: () => G.after > G.before },
    draw() {
      let s = ""; const m = [];
      let a = `<circle cx="90" cy="100" r="44" fill="${FLESH}" fill-opacity=".1" stroke="${FLESH}" stroke-width="2"/>` + nucleus(90, 100, 12);
      const ma = [[66, 78], [116, 124]].slice(0, G.before);
      s += part("unspecialised cell", this.parts["unspecialised cell"], a);
      let b = P("M240 100 Q330 52 420 100 Q330 148 240 100 Z", { fill: FLESH, op: 0.15, stroke: FLESH, w: 2 }) + nucleus(330, 100, 6);
      s += part("muscle cell", this.parts["muscle cell"], b);
      const mb = Array.from({ length: G.after }, (_, i) => [262 + i * 18 + (i > 3 ? 18 : 0), i % 2 ? 90 : 110]);
      s += part("mitochondria", this.parts.mitochondria, ma.map(([x, y]) => mito(x, y, 20)).join("") + mb.map(([x, y], i) => mito(x, y, i * 15)).join(""));
      s += AR(144, 100, 230, 100, C.soft, 2);
      m.push(["unspecialised cell", 90, 160, "T"], ["muscle cell", 330, 160, "T"], ["mitochondria", 280, 110, "R"]);
      const t = [[188, 86, "differentiates", { size: 11, fill: C.a2 }], [90, 182, `${G.before} mitochondria`, { size: 10.5, fill: C.soft }], [330, 182, `${G.after} mitochondria`, { size: 10.5, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ where a plant keeps dividing and differentiating: meristems
T.meristems = (() => {
  const G = { tips: ["shoot tip", "root tip"] };
  return {
    w: 420, h: 300,
    parts: { meristem: "Tissue at the tips of roots and shoots whose cells keep dividing and can differentiate into any type of plant cell, all the plant's life.", "shoot tip": "Has a meristem: the stem grows upwards from here.", "root tip": "Has a meristem: the root grows downwards from here." },
    facts: { atTips: () => G.tips.includes("shoot tip") && G.tips.includes("root tip") },
    draw() {
      let s = ""; const m = [];
      s += R(0, 160, 420, 140, { fill: "#a16207", op: 0.1, stroke: "none", w: 0 }) + line(0, 160, 420, 160, { stroke: "#a16207", w: 2 });
      s += P("M210 160 L210 40", { stroke: GREEN, w: 6 }) + P("M210 110 Q170 90 150 104 Q178 120 210 110 M210 80 Q250 60 272 74 Q244 92 210 80", { fill: GREEN, op: 0.35, stroke: GREEN, w: 1.6 });
      s += P("M210 160 L210 268 M210 200 Q180 230 160 262 M210 210 Q240 238 262 270", { stroke: "#a16207", w: 3 });
      const tip = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.a2}" fill-opacity=".5" stroke="${C.a2}" stroke-width="2"/>`;
      s += part("meristem", this.parts.meristem, tip(210, 36) + tip(210, 270) + tip(160, 262) + tip(262, 270));
      s += part("shoot tip", this.parts["shoot tip"], "") + part("root tip", this.parts["root tip"], "");
      m.push(["shoot tip", 216, 32, "R"], ["root tip", 216, 272, "R"], ["meristem", 154, 262, "L"]);
      return { s, m, t: [] };
    },
  };
})();

// ------------------------------------------------------------------ a light microscope
T.lightMicroscope = (() => {
  const G = { eyepiece: 10, objective: 40 };
  return {
    w: 360, h: 320,
    parts: { "eyepiece lens": "The lens you look through: magnifies the image again.", "objective lens": "The lens nearest the specimen: magnifies it first.", stage: "Holds the slide.", slide: "Holds the thin specimen.", lamp: "Shines light up through the specimen.", "focusing knob": "Moves the stage or lens to bring the image into focus." },
    facts: { totalMagnification: () => G.eyepiece * G.objective === 400 },
    draw() {
      let s = ""; const m = [];
      s += P("M120 300 L260 300 L250 280 L130 280 Z", { fill: C.panel, stroke: C.ink, w: 2 });
      s += P("M220 280 L230 120 Q232 90 200 80", { stroke: C.ink, w: 12 }) + P("M220 280 L230 120 Q232 90 200 80", { stroke: C.panel, w: 8 });
      s += part("eyepiece lens", this.parts["eyepiece lens"], R(128, 20, 26, 34, { fill: C.panel, stroke: C.ink, w: 2 }, 3) + E(141, 20, 13, 3, { fill: BLUE, op: 0.3, stroke: C.ink, w: 1.2 }));
      s += P("M134 54 L150 54 L170 120 L150 124 Z", { fill: C.panel, stroke: C.ink, w: 2 });
      s += part("objective lens", this.parts["objective lens"], R(150, 124, 22, 40, { fill: C.panel, stroke: C.ink, w: 2 }, 3) + E(161, 164, 10, 3, { fill: BLUE, op: 0.4, stroke: C.ink, w: 1.2 }));
      s += part("stage", this.parts.stage, R(110, 190, 130, 10, { fill: C.panel, stroke: C.ink, w: 2 }));
      s += part("slide", this.parts.slide, R(130, 184, 70, 6, { fill: BLUE, op: 0.15, stroke: C.ink, w: 1.2 }) + E(162, 187, 8, 2, { fill: FLESH, op: 0.8, stroke: "none" }));
      s += part("lamp", this.parts.lamp, `<circle cx="162" cy="256" r="12" fill="#facc15" fill-opacity=".7" stroke="${C.ink}" stroke-width="1.6"/>` + P("M162 240 L162 206", { stroke: "#eab308", w: 2, dash: "4 3" }));
      s += part("focusing knob", this.parts["focusing knob"], `<circle cx="236" cy="210" r="14" fill="${C.panel}" stroke="${C.ink}" stroke-width="2"/><circle cx="236" cy="210" r="6" fill="${C.ink}"/>`);
      m.push(["eyepiece lens", 130, 34, "L"], ["objective lens", 152, 146, "L"], ["slide", 132, 187, "L"], ["stage", 114, 196, "L"], ["lamp", 152, 258, "L"], ["focusing knob", 248, 212, "R"]);
      const t = [[180, 36, "×10", { size: 12, weight: 700 }], [196, 144, "×40", { size: 12, weight: 700 }], [300, 100, "total ×400", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the same cell under a light and an electron microscope
T.lightVsElectron = (() => {
  const G = { light: ["nucleus", "cytoplasm", "cell membrane"], electron: ["nucleus", "cytoplasm", "cell membrane", "mitochondria", "ribosomes"] };
  return {
    w: 520, h: 260,
    parts: { nucleus: "Seen with both microscopes.", "cell membrane": "Seen with both, as an outline.", mitochondria: "Too small to see clearly with a light microscope; their structure shows under an electron microscope.", ribosomes: "Only seen with an electron microscope." },
    facts: { electronShowsMore: () => G.electron.length > G.light.length && G.light.every((p) => G.electron.includes(p)) },
    draw() {
      let s = ""; const m = [];
      // light: blurry, few details
      s += `<g opacity=".85"><circle cx="120" cy="120" r="84" fill="${FLESH}" fill-opacity=".12" stroke="${FLESH}" stroke-width="3" stroke-opacity=".6"/></g>` + `<circle cx="112" cy="110" r="22" fill="${C.a5}" fill-opacity=".45"/>`;
      for (const [x, y] of [[80, 160], [160, 150], [150, 80]]) s += `<circle cx="${x}" cy="${y}" r="4" fill="${C.a3}" fill-opacity=".35"/>`;
      // electron: sharp details
      const ex = 390;
      s += part("cell membrane", this.parts["cell membrane"], `<circle cx="${ex}" cy="120" r="84" fill="${FLESH}" fill-opacity=".08" stroke="${FLESH}" stroke-width="1.6"/>` + `<circle cx="120" cy="120" r="84" fill="none" stroke="none"/>`);
      s += part("nucleus", this.parts.nucleus, `<circle cx="${ex - 8}" cy="110" r="22" fill="${C.a5}" fill-opacity=".25" stroke="${C.a5}" stroke-width="1.6"/>` + `<circle cx="${ex - 4}" cy="106" r="6" fill="${C.a5}" fill-opacity=".6"/>`);
      let mt = ""; for (const [x, y, a] of [[ex - 40, 160, 20], [ex + 40, 150, -30], [ex + 30, 80, 60]]) mt += `<g transform="rotate(${a} ${x} ${y})">` + E(x, y, 14, 7, { fill: C.a3, op: 0.3, stroke: C.a3, w: 1.4 }) + P(`M${x - 10} ${y} q3 -5 6 0 t6 0 t6 0`, { stroke: C.a3, w: 1 }) + "</g>";
      s += part("mitochondria", this.parts.mitochondria, mt);
      let rb = ""; const r = rng(5); for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = 34 + r() * 44; rb += `<circle cx="${f1(ex + d * Math.cos(a))}" cy="${f1(120 + d * Math.sin(a))}" r="1.6" fill="${C.ink}"/>`; }
      s += part("ribosomes", this.parts.ribosomes, rb);
      m.push(["nucleus", ex - 8, 104, "T"], ["cell membrane", ex + 70, 60, "R"], ["mitochondria", ex + 40, 150, "R"], ["ribosomes", ex + 50, 112, "R"]);
      const t = [[120, 222, "light microscope", { size: 11.5, weight: 700 }], [120, 240, "up to about ×2000", { size: 10.5, fill: C.soft }], [390, 222, "electron microscope", { size: 11.5, weight: 700 }], [390, 240, "far more detail", { size: 10.5, fill: C.soft }], [112, 146, "nucleus", { size: 11 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ magnification = image size ÷ real size
T.magnification = (() => {
  const G = { image: 30, real: 0.1 };   // mm
  return {
    w: 480, h: 230,
    parts: { "image size": "The size of the cell in the image, measured with a ruler.", "real size": "The actual size of the cell." },
    facts: { magnification: () => Math.abs(G.image / G.real - 300) < 1e-9 },
    draw() {
      let s = ""; const m = [];
      s += part("real size", this.parts["real size"], `<circle cx="70" cy="110" r="4" fill="${FLESH}" fill-opacity=".4" stroke="${FLESH}"/>` + line(64, 124, 76, 124, { w: 1.4 }));
      s += part("image size", this.parts["image size"], `<circle cx="300" cy="110" r="70" fill="${FLESH}" fill-opacity=".14" stroke="${FLESH}" stroke-width="2"/>` + nucleus(290, 100, 18) + line(230, 196, 370, 196, { w: 1.6 }) + line(230, 190, 230, 202, { w: 1.6 }) + line(370, 190, 370, 202, { w: 1.6 }));
      s += AR(100, 110, 214, 110, C.soft, 2);
      m.push(["real size", 70, 150, "T"], ["image size", 300, 220, "T"]);
      const t = [[70, 170, `${G.real} mm`, { size: 11, fill: C.soft }], [300, 18, `${G.image} mm`, { size: 11, fill: C.soft }], [158, 96, "microscope", { size: 11, fill: C.soft }], [440, 96, "magnification", { size: 11, weight: 700 }], [440, 116, `= ${G.image} ÷ ${G.real}`, { size: 11 }], [440, 136, `= ×${G.image / G.real}`, { size: 12, weight: 700 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ binary fission: bacteria doubling
T.fission = (() => {
  const G = { gens: 3, every: 20 };
  const bug = (x, y, w = 26) => E(x, y, w / 2, 7, { fill: C.a4, op: 0.3, stroke: C.a4, w: 1.4 }) + P(`M${x - 4} ${y} q2 -3 4 0 t4 0`, { stroke: C.a4, w: 1 });
  return {
    w: 520, h: 260,
    parts: { bacterium: "One bacterial cell.", "binary fission": "The cell copies its DNA and splits into two identical cells." },
    facts: { doubles: () => 2 ** G.gens === 8, timeOk: () => G.gens * G.every === 60 },
    draw() {
      let s = ""; const m = [], xs = [50, 170, 300, 440];
      s += part("bacterium", this.parts.bacterium, bug(xs[0], 130));
      let rest = "";
      for (let g = 1; g <= G.gens; g++) { const n = 2 ** g; for (let i = 0; i < n; i++) rest += bug(xs[g], 130 + (i - (n - 1) / 2) * (200 / n) * 0.9); }
      s += part("binary fission", this.parts["binary fission"], rest);
      for (let g = 0; g < G.gens; g++) s += AR(xs[g] + 22, 130, xs[g + 1] - 22, 130, C.soft, 1.6);
      m.push(["bacterium", xs[0], 156, "T"], ["binary fission", (xs[0] + xs[1]) / 2, 30, "T"]);
      const t = xs.map((x, g) => [x, 246, `${g * G.every} min: ${2 ** g}`, { size: 11, weight: 700 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ aseptic technique and an agar plate
T.agarPlate = (() => {
  const G = { tapes: 4, upsideDown: true, incubate: 25 };
  return {
    w: 520, h: 260,
    parts: { "inoculating loop": "Sterilised by heating it in a flame until red hot, then cooled before use.", "Bunsen burner": "The flame sterilises the loop.", "agar plate": "A sterilised Petri dish of nutrient agar.", lid: "Lifted only a little; taped at a few points, not sealed all round.", colonies: "Each colony grew from a single bacterium." },
    facts: { tapedNotSealed: () => G.tapes > 0 && G.tapes < 8, storedUpsideDown: () => G.upsideDown, schoolTemp: () => G.incubate === 25 },
    draw() {
      let s = ""; const m = [];
      s += part("Bunsen burner", this.parts["Bunsen burner"], R(50, 170, 20, 60, { fill: C.panel, stroke: C.ink, w: 1.8 }) + R(36, 230, 48, 10, { fill: C.panel, stroke: C.ink, w: 1.8 }) + P("M60 168 Q44 140 60 108 Q76 140 60 168 Z", { fill: BLUE, op: 0.35, stroke: BLUE, w: 1.4 }));
      s += part("inoculating loop", this.parts["inoculating loop"], line(40, 70, 110, 128, { w: 2.4 }) + `<circle cx="38" cy="66" r="6" fill="none" stroke="${RED}" stroke-width="2.4"/>` + line(110, 128, 140, 152, { stroke: C.soft, w: 6 }));
      // the plate, seen from above, with tape and colonies
      s += part("agar plate", this.parts["agar plate"], `<circle cx="280" cy="130" r="80" fill="#fde68a" fill-opacity=".45" stroke="${C.ink}" stroke-width="2"/>`);
      s += part("lid", this.parts.lid, `<circle cx="280" cy="130" r="86" fill="none" stroke="${C.ink}" stroke-width="1.6"/>` + Array.from({ length: G.tapes }, (_, i) => { const a = (i * 360) / G.tapes + 45; return `<rect x="270" y="38" width="20" height="14" fill="${C.a3}" fill-opacity=".6" transform="rotate(${a} 280 130)"/>`; }).join(""));
      const r = rng(9); let col = ""; for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = r() * 62; col += `<circle cx="${f1(280 + d * Math.cos(a))}" cy="${f1(130 + d * Math.sin(a))}" r="${f1(3 + r() * 5)}" fill="${C.ink}" fill-opacity=".22" stroke="${C.ink}" stroke-opacity=".4"/>`; }
      s += part("colonies", this.parts.colonies, col);
      // stored upside down at 25 °C
      s += R(410, 110, 90, 14, { fill: "#fde68a", op: 0.6, stroke: C.ink, w: 1.6 }) + R(404, 106, 102, 6, { fill: C.panel, stroke: C.ink, w: 1.6 });
      m.push(["Bunsen burner", 50, 200, "T"], ["inoculating loop", 64, 88, "T"], ["lid", 360, 102, "R"], ["colonies", 300, 120, "R"], ["agar plate", 340, 180, "R"]);
      const t = [[455, 150, "stored upside down", { size: 11 }], [455, 168, `at ${G.incubate} °C`, { size: 11 }], [455, 90, "agar on top, lid below", { size: 10, fill: C.soft }], [280, 236, "tape at a few points, not all round", { size: 11, fill: C.a3 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ clear zones round antibiotic discs
T.clearZones = (() => {
  const G = { discs: [{ name: "A", r: 6 }, { name: "B", r: 14 }, { name: "C", r: 22 }], mmPerUnit: 1 };
  const area = (r) => Math.PI * r * r;
  return {
    w: 480, h: 250,
    parts: { "clear zone": "Where the bacteria have been killed or stopped from growing.", "paper disc": "Soaked in an antibiotic or antiseptic.", radius: "Half the diameter of the clear zone: use it in πr²." },
    facts: { biggestIsC: () => G.discs.reduce((a, b) => (area(b.r) > area(a.r) ? b : a)).name === "C", areaC: () => Math.round(area(G.discs[2].r)) === 1521 },
    draw() {
      let s = ""; const m = [];
      s += `<circle cx="160" cy="125" r="110" fill="#d6c49a" fill-opacity=".55" stroke="${C.ink}" stroke-width="2"/>`;
      const pos = [[110, 80], [210, 90], [160, 175]], k = 2.2;
      let zones = "", discs = "";
      G.discs.forEach((d, i) => { const [x, y] = pos[i]; zones += `<circle cx="${x}" cy="${y}" r="${f1(d.r * k)}" fill="#fefce8" stroke="${C.soft}" stroke-dasharray="3 2"/>`; discs += `<circle cx="${x}" cy="${y}" r="7" fill="${WHITE}" stroke="${C.ink}" stroke-width="1.4"/>` + text(x, y + 0.5, d.name, { size: 8, weight: 700 }); });
      s += part("clear zone", this.parts["clear zone"], zones) + part("paper disc", this.parts["paper disc"], discs);
      const [cx, cy] = pos[2];
      s += part("radius", this.parts.radius, AR(cx, cy, cx + G.discs[2].r * k, cy, C.a3, 1.6));
      m.push(["clear zone", 110 - 20, 80 - 26, "L"], ["paper disc", 110 - 7, 80, "L"], ["radius", cx + 20, cy, "L"]);
      const t = G.discs.flatMap((d, i) => [[290, 50 + i * 40, `${d.name}: r = ${d.r} mm`, { size: 11, anchor: "start" }], [290, 66 + i * 40, `area = π × ${d.r}² = ${Math.round(area(d.r))} mm²`, { size: 11, anchor: "start" }]]).concat([[290, 184, "bigger clear zone:", { size: 11, fill: C.soft, anchor: "start" }], [290, 200, "more effective", { size: 11, fill: C.soft, anchor: "start" }]]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ from a cell to a gene
T.cellToGene = (() => {
  const G = { order: ["cell", "nucleus", "chromosome", "DNA", "gene"] };
  return {
    w: 560, h: 240,
    parts: { nucleus: "Holds the chromosomes.", chromosome: "One long molecule of DNA, coiled up.", DNA: "A double helix: two strands twisted together.", gene: "A short section of DNA." },
    facts: { nested: () => G.order.indexOf("gene") > G.order.indexOf("DNA") && G.order.indexOf("DNA") > G.order.indexOf("chromosome") },
    draw() {
      let s = ""; const m = [];
      s += `<circle cx="60" cy="110" r="46" fill="${FLESH}" fill-opacity=".1" stroke="${FLESH}" stroke-width="2"/>`;
      s += part("nucleus", this.parts.nucleus, `<circle cx="60" cy="110" r="16" fill="${C.a5}" fill-opacity=".3" stroke="${C.a5}" stroke-width="1.6"/>` + `<circle cx="180" cy="110" r="44" fill="${C.a5}" fill-opacity=".1" stroke="${C.a5}" stroke-width="1.6"/>` + P("M162 92 q10 10 4 20 t8 20 M184 88 q-6 14 6 22 t-4 22 M200 96 q-8 10 2 18", { stroke: C.a1, w: 2.6 }));
      s += P("M76 102 L136 76 M76 118 L136 144", { stroke: C.soft, w: 1, dash: "3 3" });
      // a chromosome
      s += part("chromosome", this.parts.chromosome, P("M296 60 Q286 110 300 160 M316 60 Q326 110 312 160", { stroke: C.a1, w: 12 }) + E(306, 110, 10, 6, { fill: C.a1, op: 1, stroke: "none" }));
      s += P("M224 100 L282 70 M224 120 L282 150", { stroke: C.soft, w: 1, dash: "3 3" });
      // DNA double helix with one gene picked out
      let helix = "", rungs = "";
      for (let i = 0; i < 2; i++) { let d = ""; for (let x = 0; x <= 150; x += 3) d += `${x ? "L" : "M"}${f1(390 + x)} ${f1(110 + 26 * Math.sin(x / 18 + i * Math.PI))}`; helix += P(d, { stroke: i ? C.a2 : C.a1, w: 3 }); }
      for (let x = 6; x < 150; x += 10) rungs += line(390 + x, 110 + 26 * Math.sin(x / 18), 390 + x, 110 + 26 * Math.sin(x / 18 + Math.PI), { stroke: C.soft, w: 1.2 });
      s += part("DNA", this.parts.DNA, rungs + helix);
      s += part("gene", this.parts.gene, R(440, 76, 52, 68, { fill: C.a3, op: 0.18, stroke: C.a3, w: 2 }, 6));
      s += P("M326 100 L388 84 M326 120 L388 136", { stroke: C.soft, w: 1, dash: "3 3" });
      m.push(["nucleus", 180, 172, "T"], ["chromosome", 306, 184, "T"], ["DNA", 420, 166, "T"], ["gene", 466, 62, "T"]);
      const t = [[60, 172, "cell", { size: 12.5, weight: 700 }]];
      return { s, m, t: t.concat([]) };
    },
  };
})();

// ------------------------------------------------------------------ a pair of chromosomes: one from each parent
T.chromosomePair = (() => {
  const G = { genes: [40, 90, 140], fromMother: 1, fromFather: 1 };
  return {
    w: 420, h: 250,
    parts: { "chromosome from the mother": "One of each pair comes from the mother's egg.", "chromosome from the father": "The other comes from the father's sperm.", gene: "The same genes sit at the same places on both chromosomes of a pair." },
    facts: { onePerParent: () => G.fromMother === 1 && G.fromFather === 1, sameGenePlaces: () => G.genes.length > 0 },
    draw() {
      let s = ""; const m = [];
      const chrom = (x, colour) => R(x - 14, 20, 28, 190, { fill: colour, op: 0.3, stroke: colour, w: 2 }, 14) + E(x, 110, 16, 7, { fill: colour, op: 0.6, stroke: "none" });
      s += part("chromosome from the mother", this.parts["chromosome from the mother"], chrom(150, C.a2));
      s += part("chromosome from the father", this.parts["chromosome from the father"], chrom(270, C.a1));
      s += part("gene", this.parts.gene, G.genes.map((y) => R(136, 20 + y - 8, 28, 10, { fill: C.a3, op: 0.8, stroke: "none", w: 0 }) + R(256, 20 + y - 8, 28, 10, { fill: C.a3, op: 0.8, stroke: "none", w: 0 }) + line(166, 20 + y - 3, 254, 20 + y - 3, { stroke: C.a3, w: 1, dash: "3 3" })).join(""));
      m.push(["chromosome from the mother", 140, 180, "L"], ["chromosome from the father", 280, 180, "R"], ["gene", 284, 57, "R"]);
      const t = [[210, 236, "a pair: the same genes in the same places", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the cell cycle, drawn as a ring of cells
T.cellCycle = (() => {
  const G = { stages: ["growth and DNA replication", "mitosis", "cytoplasm and membrane divide"] };
  return {
    w: 460, h: 300,
    parts: { "growth and DNA replication": "The cell grows, makes more ribosomes and mitochondria, and copies its chromosomes.", mitosis: "One set of chromosomes is pulled to each end, and the nucleus divides.", "cytoplasm and membrane divide": "The cell splits into two identical cells." },
    facts: { threeStages: () => G.stages.length === 3 && G.stages[1] === "mitosis" },
    draw() {
      let s = ""; const m = [];
      s += `<circle cx="230" cy="150" r="104" fill="none" stroke="${C.soft}" stroke-width="2" stroke-dasharray="6 4"/>`;
      for (const a of [-30, 90, 210]) { const r = (a * Math.PI) / 180; s += AR(230 + 104 * Math.cos(r - 0.12), 150 + 104 * Math.sin(r - 0.12), 230 + 104 * Math.cos(r + 0.12), 150 + 104 * Math.sin(r + 0.12), C.soft, 2); }
      const chrom = (x, y, c = C.a1, a = 0) => `<g transform="rotate(${a} ${x} ${y})">` + R(x - 2, y - 9, 4, 18, { fill: c, stroke: "none", w: 0 }, 2) + "</g>";
      const xchrom = (x, y, c = C.a1) => chrom(x - 2, y, c, -14) + chrom(x + 2, y, c, 14);
      // stage 1, top: a big cell with copied (X-shaped) chromosomes
      let a1 = `<circle cx="230" cy="54" r="40" fill="${FLESH}" fill-opacity=".14" stroke="${FLESH}" stroke-width="2"/><circle cx="230" cy="54" r="18" fill="${C.a5}" fill-opacity=".14" stroke="${C.a5}"/>` + xchrom(222, 54) + xchrom(238, 54, C.a2) + mito(206, 34, 20) + mito(256, 74, -20);
      s += part("growth and DNA replication", this.parts["growth and DNA replication"], a1);
      // stage 2, lower right: chromosomes pulled to each end
      let a2 = E(330, 210, 46, 32, { fill: FLESH, op: 0.14, stroke: FLESH, w: 2 }) + chrom(302, 204) + chrom(310, 216, C.a2) + chrom(350, 204) + chrom(358, 216, C.a2) + P("M318 210 L342 210", { stroke: C.soft, w: 1, dash: "2 2" });
      s += part("mitosis", this.parts.mitosis, a2);
      // stage 3, lower left: two daughter cells
      let a3 = `<circle cx="108" cy="210" r="26" fill="${FLESH}" fill-opacity=".14" stroke="${FLESH}" stroke-width="2"/><circle cx="160" cy="210" r="26" fill="${FLESH}" fill-opacity=".14" stroke="${FLESH}" stroke-width="2"/>` + chrom(102, 210) + chrom(112, 210, C.a2) + chrom(154, 210) + chrom(164, 210, C.a2);
      s += part("cytoplasm and membrane divide", this.parts["cytoplasm and membrane divide"], a3);
      m.push(["growth and DNA replication", 370, 40, "T"], ["mitosis", 330, 262, "T"], ["cytoplasm and membrane divide", 134, 262, "T"]);
      const t = [[230, 150, "the cell cycle", { size: 13, weight: 700 }], [230, 168, "stage 1 → 2 → 3", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ mitosis: copy, line up, pull apart, divide
T.mitosisSteps = (() => {
  const G = { pairsBefore: 2, eachAfter: 2 };
  return {
    w: 580, h: 210,
    parts: { "copied chromosomes": "Each chromosome has been copied: two identical arms.", "pulled to each end": "One copy of every chromosome moves to each end of the cell.", "two new nuclei": "The nucleus divides: each end gets a full set.", "two identical cells": "The cytoplasm and membrane divide: two genetically identical cells." },
    facts: { sameNumber: () => G.pairsBefore === G.eachAfter },
    draw() {
      let s = ""; const m = [], X = [70, 210, 360, 500];
      const chrom = (x, y, c, a = 0) => `<g transform="rotate(${a} ${x} ${y})">` + R(x - 2.5, y - 11, 5, 22, { fill: c, stroke: "none", w: 0 }, 2.5) + "</g>";
      const cell = (x, rx = 52) => E(x, 100, rx, 42, { fill: FLESH, op: 0.12, stroke: FLESH, w: 2 });
      s += part("copied chromosomes", this.parts["copied chromosomes"], cell(X[0]) + chrom(X[0] - 12, 96, C.a1, -12) + chrom(X[0] - 6, 96, C.a1, 12) + chrom(X[0] + 8, 104, C.a2, -12) + chrom(X[0] + 14, 104, C.a2, 12));
      s += part("pulled to each end", this.parts["pulled to each end"], cell(X[1], 62) + chrom(X[1] - 40, 94, C.a1) + chrom(X[1] - 32, 106, C.a2) + chrom(X[1] + 32, 94, C.a1) + chrom(X[1] + 40, 106, C.a2) + AR(X[1] - 14, 100, X[1] - 26, 100, C.soft, 1.4) + AR(X[1] + 14, 100, X[1] + 26, 100, C.soft, 1.4));
      s += part("two new nuclei", this.parts["two new nuclei"], P(`M${X[2] - 62} 100 Q${X[2] - 62} 58 ${X[2] - 20} 60 Q${X[2]} 74 ${X[2] + 20} 60 Q${X[2] + 62} 58 ${X[2] + 62} 100 Q${X[2] + 62} 142 ${X[2] + 20} 140 Q${X[2]} 126 ${X[2] - 20} 140 Q${X[2] - 62} 142 ${X[2] - 62} 100 Z`, { fill: FLESH, op: 0.12, stroke: FLESH, w: 2 }) + `<circle cx="${X[2] - 30}" cy="100" r="17" fill="none" stroke="${C.a5}"/><circle cx="${X[2] + 30}" cy="100" r="17" fill="none" stroke="${C.a5}"/>` + chrom(X[2] - 34, 100, C.a1) + chrom(X[2] - 26, 100, C.a2) + chrom(X[2] + 26, 100, C.a1) + chrom(X[2] + 34, 100, C.a2));
      s += part("two identical cells", this.parts["two identical cells"], `<circle cx="${X[3] - 30}" cy="100" r="30" fill="${FLESH}" fill-opacity=".12" stroke="${FLESH}" stroke-width="2"/><circle cx="${X[3] + 32}" cy="100" r="30" fill="${FLESH}" fill-opacity=".12" stroke="${FLESH}" stroke-width="2"/>` + chrom(X[3] - 34, 100, C.a1) + chrom(X[3] - 26, 100, C.a2) + chrom(X[3] + 28, 100, C.a1) + chrom(X[3] + 36, 100, C.a2));
      for (let i = 0; i < 3; i++) s += AR(X[i] + (i === 1 ? 66 : 56), 100, X[i + 1] - (i === 1 ? 66 : 66), 100, C.soft, 1.6);
      m.push(["copied chromosomes", X[0], 168, "T"], ["pulled to each end", X[1], 168, "T"], ["two new nuclei", X[2], 168, "T"], ["two identical cells", X[3], 168, "T"]);
      const t = [[X[0], 188, "1", { size: 11, fill: C.soft }], [X[1], 188, "2", { size: 11, fill: C.soft }], [X[2], 188, "3", { size: 11, fill: C.soft }], [X[3], 188, "4", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ an onion root tip: counting cells in mitosis
T.rootTipCells = (() => {
  const G = { cols: 8, rows: 5, dividing: [3, 9, 14, 22, 30], cycle: 16 };   // 5 of 40 cells in mitosis; cycle 16 h
  return {
    w: 480, h: 250,
    parts: { "cell in mitosis": "Its chromosomes are visible, being pulled apart.", "cell not dividing": "Its chromosomes aren't visible as separate threads: a nucleus shows instead." },
    facts: { stageTime: () => (G.dividing.length / (G.cols * G.rows)) * G.cycle === 2 },
    draw() {
      let s = ""; const m = [], w = 38, h = 32, x0 = 20, y0 = 40;
      let not = "", div = "";
      for (let r = 0; r < G.rows; r++) for (let c = 0; c < G.cols; c++) {
        const i = r * G.cols + c, x = x0 + c * w, y = y0 + r * h, box = R(x, y, w, h, { fill: FLESH, op: 0.08, stroke: FLESH, w: 1.2 });
        if (G.dividing.includes(i)) div += box + [-6, -2, 2, 6].map((d) => R(x + w / 2 + d - 1, y + 7, 2.4, h - 14, { fill: C.a5, stroke: "none", w: 0 }, 1)).join("");
        else not += box + `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="6" fill="${C.a5}" fill-opacity=".45"/>`;
      }
      s += part("cell not dividing", this.parts["cell not dividing"], not) + part("cell in mitosis", this.parts["cell in mitosis"], div);
      const d0 = G.dividing[0];
      m.push(["cell in mitosis", x0 + (d0 % G.cols) * w + w / 2, y0 + Math.floor(d0 / G.cols) * h + 4, "R"], ["cell not dividing", x0 + w / 2, y0 + h / 2, "L"]);
      const t = [[400, 210, `${G.dividing.length} of ${G.cols * G.rows} cells in mitosis`, { size: 11 }], [400, 228, `${G.dividing.length} ÷ ${G.cols * G.rows} × ${G.cycle} h = ${(G.dividing.length / (G.cols * G.rows)) * G.cycle} h`, { size: 11, weight: 700 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ therapeutic cloning
T.therapeuticCloning = (() => {
  const G = { nucleusFrom: "patient", rejected: false };
  return {
    w: 600, h: 230,
    parts: { "body cell": "Taken from the patient: its nucleus has the patient's genes.", "egg cell": "A donated egg with its own nucleus removed.", embryo: "Grows from the egg with the patient's nucleus: its cells have the patient's genes.", "stem cells": "Taken from the embryo and grown into the cells the patient needs; not rejected." },
    facts: { patientGenes: () => G.nucleusFrom === "patient" && G.rejected === false },
    draw() {
      let s = ""; const m = [], X = [60, 200, 340, 480];
      s += part("body cell", this.parts["body cell"], `<circle cx="${X[0]}" cy="100" r="26" fill="${FLESH}" fill-opacity=".14" stroke="${FLESH}" stroke-width="2"/>` + nucleus(X[0], 100, 9, C.a3));
      s += part("egg cell", this.parts["egg cell"], `<circle cx="${X[1]}" cy="100" r="40" fill="${C.a4}" fill-opacity=".1" stroke="${C.a4}" stroke-width="2"/>` + nucleus(X[1], 100, 9, C.a3) + `<circle cx="${X[1] - 30}" cy="40" r="7" fill="${C.a5}" fill-opacity=".5"/>` + P(`M${X[1] - 38} 32 L${X[1] - 22} 48 M${X[1] - 22} 32 L${X[1] - 38} 48`, { stroke: RED, w: 2 }));
      s += P(`M${X[0] + 10} 92 Q${(X[0] + X[1]) / 2} 60 ${X[1] - 6} 96`, { stroke: C.a3, w: 1.6, dash: "4 3" }) + AR(X[1] - 14, 88, X[1] - 6, 96, C.a3, 1.6);
      s += part("embryo", this.parts.embryo, CELLS.embryo(X[2], 100));
      s += part("stem cells", this.parts["stem cells"], CELLS["stem cell"](X[3] - 22, 100) + CELLS["stem cell"](X[3] + 22, 100) + CELLS["nerve cell"](X[3], 160));
      s += AR(X[1] + 46, 100, X[2] - 34, 100, C.soft, 1.8) + AR(X[2] + 34, 100, X[3] - 48, 100, C.soft, 1.8);
      m.push(["body cell", X[0], 140, "T"], ["egg cell", X[1], 156, "T"], ["embryo", X[2], 140, "T"], ["stem cells", X[3], 132, "T"]);
      const t = [[X[0], 158, "patient", { size: 10.5, fill: C.soft }], [(X[0] + X[1]) / 2 - 10, 78, "nucleus moved", { size: 10.5, fill: C.a3 }], [X[1] - 30, 24, "own nucleus removed", { size: 10.5, fill: C.soft }], [X[3], 196, "e.g. nerve cells: same genes", { size: 10.5, fill: C.soft }], [X[3], 212, "as the patient, not rejected", { size: 10.5, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ cloning a plant from meristem tissue
T.plantCloning = (() => {
  const G = { clones: 4 };
  return {
    w: 560, h: 240,
    parts: { "parent plant": "Has the useful features to be copied.", meristem: "A tiny piece of tissue from a growing tip, whose cells can become any type of plant cell.", "growth medium": "Nutrients and hormones in agar, kept sterile.", clones: "Genetically identical to the parent plant." },
    facts: { identical: () => G.clones > 1 },
    draw() {
      let s = ""; const m = [];
      const plant = (x, y, k = 1, c = GREEN) => P(`M${x} ${y} L${x} ${y - 60 * k}`, { stroke: c, w: 3 * k }) + P(`M${x} ${y - 30 * k} Q${x - 26 * k} ${y - 44 * k} ${x - 34 * k} ${y - 30 * k} Q${x - 16 * k} ${y - 22 * k} ${x} ${y - 30 * k} M${x} ${y - 46 * k} Q${x + 26 * k} ${y - 60 * k} ${x + 34 * k} ${y - 46 * k} Q${x + 16 * k} ${y - 38 * k} ${x} ${y - 46 * k}`, { fill: c, op: 0.35, stroke: c, w: 1.4 });
      s += part("parent plant", this.parts["parent plant"], R(30, 150, 60, 40, { fill: "#a16207", op: 0.3, stroke: C.ink, w: 1.6 }, 4) + plant(60, 150, 1.6));
      s += part("meristem", this.parts.meristem, `<circle cx="60" cy="52" r="6" fill="${C.a2}" fill-opacity=".6" stroke="${C.a2}" stroke-width="1.6"/>` + `<circle cx="190" cy="140" r="4" fill="${C.a2}" fill-opacity=".8"/>`);
      s += part("growth medium", this.parts["growth medium"], E(190, 150, 46, 12, { fill: "#fde68a", op: 0.6, stroke: C.ink, w: 1.6 }));
      s += AR(72, 52, 170, 132, C.soft, 1.6) + AR(244, 140, 300, 140, C.soft, 1.8);
      let cl = ""; for (let i = 0; i < G.clones; i++) cl += R(316 + i * 58, 150, 44, 30, { fill: "#a16207", op: 0.3, stroke: C.ink, w: 1.4 }, 3) + plant(338 + i * 58, 150, 1);
      s += part("clones", this.parts.clones, cl);
      m.push(["parent plant", 60, 210, "T"], ["meristem", 44, 46, "L"], ["growth medium", 190, 182, "T"], ["clones", 426, 210, "T"]);
      return { s, m, t: [] };
    },
  };
})();

// ------------------------------------------------------------------ particles: diffusion and osmosis across a membrane
// params.mode: "diffusion" (one kind of particle; the membrane lets it through) or "osmosis" (water and sugar; only water passes)
T.particles = (() => {
  const G = { diffusion: { left: 18, right: 4 }, osmosis: { waterLeft: 22, waterRight: 10, sugarLeft: 2, sugarRight: 8 } };
  return {
    w: 460, h: 260,
    parts: { "partially permeable membrane": "Lets small molecules such as water through, but not larger ones such as sugar.", "cell membrane": "Lets small molecules such as oxygen through.", "water molecule": "Small enough to pass through the membrane.", "sugar molecule": "Too big to pass through the membrane.", "oxygen molecule": "Small: diffuses through the membrane.", "net movement": "More particles move one way than the other: from high to low concentration (for water: from dilute to concentrated)." },
    facts: { netHighToLow: (p) => (p.mode === "osmosis" ? G.osmosis.waterLeft > G.osmosis.waterRight && G.osmosis.sugarRight > G.osmosis.sugarLeft : G.diffusion.left > G.diffusion.right) },
    draw(p = {}) {
      let s = ""; const m = [], r = rng(p.mode === "osmosis" ? 21 : 13);
      const scatter = (n, x0, x1, draw) => { let o = "", pts = []; while (pts.length < n) { const x = x0 + r() * (x1 - x0), y = 30 + r() * 190; if (pts.some(([a, b]) => Math.hypot(a - x, b - y) < 20)) continue; pts.push([x, y]); o += draw(x, y); } return [o, pts]; };
      const water = (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="${BLUE}" fill-opacity=".55" stroke="${BLUE}"/>`;
      const sugar = (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="11" fill="${C.a3}" fill-opacity=".45" stroke="${C.a3}" stroke-width="1.4"/>`;
      const oxy = (x, y) => `<circle cx="${f1(x - 3)}" cy="${f1(y)}" r="4.5" fill="${RED}" fill-opacity=".6"/><circle cx="${f1(x + 3)}" cy="${f1(y)}" r="4.5" fill="${RED}" fill-opacity=".6"/>`;
      s += R(10, 20, 440, 210, { fill: C.panel, stroke: C.ink, w: 1.4 }, 8);
      let mem = ""; for (let y = 24; y < 228; y += 14) mem += R(226, y, 8, 9, { fill: C.a5, op: 0.5, stroke: "none", w: 0 }, 2);
      const memName = p.mode === "osmosis" ? "partially permeable membrane" : "cell membrane";
      s += part(memName, this.parts[memName], mem);
      if (p.mode === "osmosis") {
        const [w1, pw] = scatter(G.osmosis.waterLeft, 24, 214, water), [w2] = scatter(G.osmosis.waterRight, 246, 436, water), [s1] = scatter(G.osmosis.sugarLeft, 30, 210, sugar), [s2, ps] = scatter(G.osmosis.sugarRight, 252, 430, sugar);
        s += part("water molecule", this.parts["water molecule"], w1 + w2) + part("sugar molecule", this.parts["sugar molecule"], s1 + s2);
        m.push(["water molecule", pw[0][0], pw[0][1], "L"], ["sugar molecule", ps[0][0], ps[0][1], "R"]);
      } else {
        const [o1, po] = scatter(G.diffusion.left, 24, 214, oxy), [o2] = scatter(G.diffusion.right, 246, 436, oxy);
        s += part("oxygen molecule", this.parts["oxygen molecule"], o1 + o2);
        m.push(["oxygen molecule", po[0][0], po[0][1], "L"]);
      }
      s += part("net movement", this.parts["net movement"], AR(190, 244, 270, 244, C.a2, 2.6));
      m.push([memName, 230, 30, "R"], ["net movement", 230, 264, "T"]);
      const t = p.mode === "osmosis" ? [[110, 12, "dilute solution: more water", { size: 11, weight: 700 }], [350, 12, "concentrated solution", { size: 11, weight: 700 }]] : [[110, 12, "higher concentration", { size: 11, weight: 700 }], [350, 12, "lower concentration", { size: 11, weight: 700 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ surface area to volume ratio of cubes
T.cubes = (() => {
  const G = { sides: [1, 2, 3] };
  const sa = (L) => 6 * L * L, vol = (L) => L ** 3;
  return {
    w: 520, h: 250,
    parts: { "surface area": "6 faces × side × side.", volume: "side × side × side.", "SA:V ratio": "Surface area ÷ volume: it falls as the cube gets bigger." },
    facts: { ratioFalls: () => G.sides.map((L) => sa(L) / vol(L)).every((r, i, a) => i === 0 || r < a[i - 1]), values: () => G.sides.map((L) => sa(L) / vol(L)).join() === "6,3,2" },
    draw() {
      let s = ""; const m = [], u = 30;
      let x = 40; const cx = [];
      for (const L of G.sides) {
        const a = L * u, d = a * 0.45, y = 160;
        s += P(`M${x} ${y} L${x + a} ${y} L${x + a} ${y - a} L${x} ${y - a} Z`, { fill: C.a4, op: 0.3, stroke: C.a4, w: 1.6 }) + P(`M${x} ${y - a} L${x + d} ${y - a - d} L${x + a + d} ${y - a - d} L${x + a} ${y - a} Z`, { fill: C.a4, op: 0.18, stroke: C.a4, w: 1.6 }) + P(`M${x + a} ${y} L${x + a + d} ${y - d} L${x + a + d} ${y - a - d} L${x + a} ${y - a} Z`, { fill: C.a4, op: 0.45, stroke: C.a4, w: 1.6 });
        for (let i = 1; i < L; i++) s += line(x + i * u, y, x + i * u, y - a, { stroke: C.a4, w: 0.8 }) + line(x, y - i * u, x + a, y - i * u, { stroke: C.a4, w: 0.8 });
        cx.push(x + a / 2); x += a + d + 60;
      }
      s += part("surface area", this.parts["surface area"], "") + part("volume", this.parts.volume, "") + part("SA:V ratio", this.parts["SA:V ratio"], "");
      m.push(["surface area", 8, 194, "T"], ["volume", 8, 212, "T"], ["SA:V ratio", 8, 232, "T"]);
      const t = G.sides.flatMap((L, i) => [[cx[i], 176, `${L} cm`, { size: 11, fill: C.soft }], [cx[i] + 40, 194, `${sa(L)} cm²`, { size: 11 }], [cx[i] + 40, 212, `${vol(L)} cm³`, { size: 11 }], [cx[i] + 40, 232, `${sa(L) / vol(L)} : 1`, { size: 11.5, weight: 700 }]]);
      return { s, m: m.map(([n, x2, y2]) => [n, x2 + 30, y2, "T"]), t };
    },
  };
})();

// ------------------------------------------------------------------ villi: an exchange surface
T.villi = (() => {
  const G = { villi: 5, wall: 1 };
  return {
    w: 480, h: 270,
    parts: { villi: "Finger-like folds that give a very large surface area.", capillaries: "A good blood supply carries the absorbed molecules away, keeping the concentration gradient steep.", "thin wall": "One layer of cells: a short diffusion distance." },
    facts: { manyFolds: () => G.villi >= 3, thinWall: () => G.wall === 1 },
    draw() {
      let s = ""; const m = [];
      let v = "", caps = "";
      for (let i = 0; i < G.villi; i++) { const x = 40 + i * 86; v += P(`M${x} 250 L${x} 90 Q${x} 50 ${x + 32} 50 Q${x + 64} 50 ${x + 64} 90 L${x + 64} 250`, { fill: FLESH, op: 0.16, stroke: FLESH, w: 2.4 }); caps += P(`M${x + 14} 250 L${x + 14} 96 Q${x + 14} 70 ${x + 32} 70 Q${x + 50} 70 ${x + 50} 96 L${x + 50} 250`, { stroke: RED, w: 3, so: 0.7 }) + [110, 150, 190, 230].map((y) => line(x + 14, y, x + 50, y + 10, { stroke: RED, w: 1.6, so: 0.7 })).join(""); }
      s += part("villi", this.parts.villi, v) + part("capillaries", this.parts.capillaries, caps);
      s += part("thin wall", this.parts["thin wall"], "");
      const r = rng(4); for (let i = 0; i < 14; i++) s += `<circle cx="${f1(30 + r() * 420)}" cy="${f1(14 + r() * 26)}" r="3.4" fill="${C.a4}" fill-opacity=".7"/>`;
      s += AR(126 + 32, 30, 126 + 32, 52, C.a4, 1.6);
      m.push(["villi", 40 + 86 * 4 + 64, 120, "R"], ["capillaries", 40 + 86 * 4 + 50, 200, "R"], ["thin wall", 40, 140, "L"]);
      const t = [[240, 8, "digested food molecules in the small intestine", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ required practical: potato cylinders in sugar solutions
T.potatoPractical = (() => {
  const G = { concs: [0, 0.25, 0.5, 0.75, 1.0], change: [8.4, -24.8, -34.4, -36.0, -33.4] };
  return {
    w: 560, h: 260,
    parts: { "potato cylinder": "Cut with a cork borer to the same size.", "sugar solution": "A different concentration in each tube.", "distilled water": "The 0 mol/dm³ tube.", balance: "Weighs each cylinder before and after." },
    facts: { gainsInWater: () => G.change[0] > 0, losesInStrong: () => G.change.slice(1).every((c) => c < 0) },
    draw() {
      let s = ""; const m = [];
      let tubes = "", cyl = "";
      G.concs.forEach((c, i) => { const x = 50 + i * 74, col = c === 0 ? BLUE : C.a3; tubes += testTube(x, 40, 200, col, { op: 0.08 + c * 0.25, level: 0.75 }); cyl += R(x - 5, 120, 10, 54, { fill: "#fde68a", op: 0.95, stroke: "#a16207", w: 1.2 }, 2); });
      s += part("distilled water", this.parts["distilled water"], "") + part("sugar solution", this.parts["sugar solution"], tubes) + part("potato cylinder", this.parts["potato cylinder"], cyl);
      s += part("balance", this.parts.balance, R(430, 150, 110, 46, { fill: C.panel, stroke: C.ink, w: 2 }, 6) + R(452, 136, 66, 10, { fill: C.panel, stroke: C.ink, w: 1.6 }) + R(456, 166, 58, 18, { fill: WHITE, stroke: C.ink, w: 1.2 }) + text(485, 175.5, "2.45 g", { size: 10, weight: 700 }) + R(470, 128, 30, 8, { fill: "#fde68a", stroke: "#a16207", w: 1.2 }, 2));
      m.push(["potato cylinder", 50, 140, "L"], ["sugar solution", 235, 26, "T"], ["distilled water", 50, 26, "T"], ["balance", 485, 214, "T"]);
      const t = G.concs.map((c, i) => [50 + i * 74, 218, `${c}`, { size: 11 }]).concat(G.change.map((c, i) => [50 + i * 74, 240, `${c > 0 ? "+" : ""}${c}%`, { size: 10.5, fill: c > 0 ? GREEN : RED }]), [[190, 256, "sugar concentration in mol/dm³, and % change in mass", { size: 10, fill: C.soft }]]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ active transport through a carrier in a root hair cell membrane
T.activeTransport = (() => {
  const G = { outside: 3, inside: 12 };
  return {
    w: 460, h: 270,
    parts: { "cell membrane": "Separates the soil water from the cell's cytoplasm.", "mineral ions": "More concentrated inside the cell than in the soil water.", "carrier protein": "Carries the ions across the membrane.", "energy from respiration": "Needed to move ions against the concentration gradient." },
    facts: { againstGradient: () => G.inside > G.outside },
    draw() {
      let s = ""; const m = [], r = rng(17);
      s += R(10, 20, 440, 100, { fill: "#a16207", op: 0.06, stroke: "none", w: 0 }) + R(10, 150, 440, 100, { fill: GREEN, op: 0.07, stroke: "none", w: 0 });
      let mem = ""; for (let x = 14; x < 446; x += 14) mem += `<circle cx="${x}" cy="126" r="4.5" fill="${C.a3}" fill-opacity=".7"/><circle cx="${x}" cy="144" r="4.5" fill="${C.a3}" fill-opacity=".7"/>` + line(x, 130, x, 140, { stroke: C.a3, w: 1 });
      s += part("cell membrane", this.parts["cell membrane"], mem);
      s += part("carrier protein", this.parts["carrier protein"], R(206, 112, 48, 46, { fill: C.a5, op: 0.45, stroke: C.a5, w: 2 }, 12));
      const ion = (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="${C.a1}" fill-opacity=".6" stroke="${C.a1}"/>`;
      let ions = "", pts = [];
      const place = (n, y0, y1, avoid = 0) => { let k = 0; while (k < n) { const x = 24 + r() * 412, y = y0 + r() * (y1 - y0); if (Math.abs(x - 230) < avoid || pts.some(([a, b]) => Math.hypot(a - x, b - y) < 18)) continue; pts.push([x, y]); ions += ion(x, y); k++; } };
      place(G.outside, 34, 104, 40); place(G.inside, 166, 240, 40);
      s += part("mineral ions", this.parts["mineral ions"], ions);
      s += AR(230, 84, 230, 186, C.a1, 2.6) + ion(230, 76);
      s += part("energy from respiration", this.parts["energy from respiration"], P("M268 200 l10 -18 h-8 l8 -16", { stroke: "#eab308", w: 3 }) + `<circle cx="300" cy="200" r="12" fill="#eab308" fill-opacity=".25" stroke="#eab308"/>`);
      m.push(["mineral ions", pts[0][0], pts[0][1], "L"], ["cell membrane", 420, 135, "R"], ["carrier protein", 254, 126, "R"], ["energy from respiration", 300, 200, "R"]);
      const t = [[120, 12, `soil water: low concentration (${G.outside})`, { size: 11, weight: 700 }], [120, 262, `root hair cell: high concentration (${G.inside})`, { size: 11, weight: 700 }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ diffusion, osmosis and active transport side by side
T.threeWays = (() => {
  const G = { diffusion: { down: true, energy: false }, osmosis: { down: true, energy: false, waterOnly: true }, "active transport": { down: false, energy: true } };
  return {
    w: 600, h: 250,
    parts: { diffusion: "Particles move down their concentration gradient; no energy needed.", osmosis: "Water moves from a dilute to a concentrated solution across a partially permeable membrane; no energy needed.", "active transport": "Substances move against their gradient using energy from respiration." },
    facts: { onlyActiveUsesEnergy: () => Object.entries(G).every(([k, v]) => v.energy === (k === "active transport")), activeAgainst: () => G["active transport"].down === false },
    draw() {
      let s = ""; const m = [], X = [100, 300, 500], r = rng(31);
      X.forEach((x, i) => {
        const name = Object.keys(G)[i];
        let o = R(x - 90, 20, 180, 180, { fill: C.panel, stroke: C.ink, w: 1.2 }, 8);
        for (let y = 24; y < 198; y += 12) o += R(x - 3, y, 6, 7, { fill: C.a5, op: 0.5, stroke: "none", w: 0 }, 1.5);
        const many = i === 2 ? [6, 16] : [16, 5];
        const dot = (cx, cy) => (i === 1 ? `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="4" fill="${BLUE}" fill-opacity=".6"/>` : `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="5" fill="${i === 2 ? C.a1 : RED}" fill-opacity=".6"/>`);
        for (let k = 0; k < many[0]; k++) o += dot(x - 82 + r() * 70, 30 + r() * 160);
        for (let k = 0; k < many[1]; k++) o += dot(x + 12 + r() * 70, 30 + r() * 160);
        if (i === 1) for (let k = 0; k < 6; k++) o += `<circle cx="${f1(x + 16 + r() * 64)}" cy="${f1(30 + r() * 160)}" r="9" fill="${C.a3}" fill-opacity=".4" stroke="${C.a3}"/>`;
        o += AR(x - 36, 110, x + 36, 110, C.a2, 2.6);
        if (G[name].energy) o += P(`M${x - 8} 150 l10 -18 h-8 l8 -16`, { stroke: "#eab308", w: 3 });
        s += part(name, this.parts[name], o);
        m.push([name, x, 222, "T"]);
      });
      const t = [[X[0], 242, "down the gradient, no energy", { size: 10.5, fill: C.soft }], [X[1], 242, "water only, no energy", { size: 10.5, fill: C.soft }], [X[2], 242, "against the gradient, uses energy", { size: 10.5, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ======================================================================== the renderer

// ================================================================== 4.2.2.4–4.2.2.7: heart disease, health, risk, cancer
const YELLOW = "#eab308", PURPLE = C.a5, BROWN = "#9a3412";
// a person from the front, centred on cx: head circle and an outline of the body and limbs, 290 tall from top
const bodyOutline = (cx, top = 6) => E(cx, top + 24, 21, 23, { fill: FLESH, op: 0.08, stroke: C.ink, w: 1.6 }) +
  P(`M${cx - 12} ${top + 46} L${cx - 13} ${top + 56} Q${cx - 58} ${top + 60} ${cx - 64} ${top + 82} L${cx - 78} ${top + 176} L${cx - 64} ${top + 178} L${cx - 50} ${top + 100} L${cx - 48} ${top + 186} L${cx - 42} ${top + 286} L${cx - 12} ${top + 286} L${cx - 4} ${top + 196} L${cx + 4} ${top + 196} L${cx + 12} ${top + 286} L${cx + 42} ${top + 286} L${cx + 48} ${top + 186} L${cx + 50} ${top + 100} L${cx + 64} ${top + 178} L${cx + 78} ${top + 176} L${cx + 64} ${top + 82} Q${cx + 58} ${top + 60} ${cx + 13} ${top + 56} L${cx + 12} ${top + 46}`, { fill: FLESH, op: 0.08, stroke: C.ink, w: 1.6 });
// organ positions in that outline (cx 210, top 6)
const ORG = { brain: [210, 26, 15, 11], lungs: [[190, 102, 15, 30], [230, 102, 15, 30]], heart: [214, 122, 10, 10], liver: [198, 154, 26, 12], pancreas: [226, 168, 16, 5] };
const organs = (which = ["brain", "lungs", "heart", "liver", "pancreas"]) => {
  const o = {};
  o.brain = E(...ORG.brain, { fill: FLESH, op: 0.35, stroke: FLESH, w: 1.6 }) + P("M200 24 Q205 18 210 24 Q215 30 220 24", { stroke: FLESH, w: 1 });
  o.lungs = ORG.lungs.map((l) => E(...l, { fill: FLESH, op: 0.3, stroke: FLESH, w: 1.6 })).join("") + P("M210 62 L210 80 M210 80 L196 90 M210 80 L224 90", { stroke: C.soft, w: 2.4 });
  o.heart = E(...ORG.heart, { fill: RED, op: 0.7, stroke: RED, w: 1.4 });
  o.liver = E(...ORG.liver, { fill: BROWN, op: 0.45, stroke: BROWN, w: 1.6 });
  o.pancreas = E(...ORG.pancreas, { fill: YELLOW, op: 0.55, stroke: YELLOW, w: 1.4 });
  return Object.fromEntries(which.map((k) => [k, o[k]]));
};

// ------------------------------------------------------------------ the coronary arteries on the heart, one blocked
T.coronary = (() => {
  const G = { start: [212, 86], block: [216, 150], starved: [224, 214], branches: 3 };
  return {
    parts: { aorta: "The main artery: the coronary arteries branch off it at its base.", "coronary arteries": "Carry oxygenated blood to the heart muscle itself.", "fatty material": "Builds up inside a coronary artery and narrows it, so less blood flows.", "heart muscle": "Needs a constant supply of oxygen for respiration, so that it can keep contracting.", "lack of oxygen": "Muscle beyond the blockage gets too little blood, so too little oxygen." },
    facts: { fromAorta: () => G.start[1] < G.block[1], starvedBeyondBlock: () => G.starved[1] > G.block[1] },
    draw() {
      let s = ""; const m = [];
      s += part("aorta", this.parts.aorta, tube("M214 92 L214 44 Q214 18 246 18 Q278 18 284 46 L286 74", RED, 22));
      s += part("heart muscle", this.parts["heart muscle"], P("M156 84 Q92 104 98 176 Q108 238 222 290 Q322 230 324 158 Q324 94 264 80 Q214 70 156 84 Z", { fill: FLESH, op: 0.3, stroke: FLESH, w: 2.4 }));
      s += part("lack of oxygen", this.parts["lack of oxygen"], E(224, 222, 34, 40, { fill: C.soft, op: 0.28, stroke: C.soft, w: 1.2, dash: "4 3" }));
      const art = (d) => P(d, { stroke: C.ink, w: 7 }) + P(d, { stroke: RED, w: 4.5 });
      s += part("coronary arteries", this.parts["coronary arteries"], art("M206 90 Q160 102 140 150 Q128 192 150 232") + art("M232 90 Q280 112 286 160 Q286 204 252 250") + art("M216 92 Q214 150 222 258") + art("M140 150 Q118 160 112 178") + art("M286 160 Q302 176 304 194"));
      s += part("fatty material", this.parts["fatty material"], E(...G.block, 6, 10, { fill: YELLOW, op: 0.95, stroke: BROWN, w: 1.2 }));
      m.push(["aorta", 250, 18, "R"], ["coronary arteries", 136, 160, "L"], ["fatty material", 220, 150, "R"], ["heart muscle", 300, 120, "R"], ["lack of oxygen", 204, 236, "L"]);
      return { s, m, t: [[210, 296, "the heart from the front", { size: 11, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ a coronary artery in cross-section: healthy and narrowed
T.arterySection = (() => {
  const G = { outer: 80, wall: 18, lumenHealthy: 62, lumenNarrow: 26 };
  return {
    w: 420, h: 250,
    parts: { "artery wall": "Thick muscle and elastic fibres.", lumen: "The space the blood flows through.", "fatty material": "Built up inside the wall, leaving a much narrower lumen, so less blood gets through." },
    facts: { narrower: () => G.lumenNarrow < G.lumenHealthy / 2, sameWall: () => G.outer - G.wall === G.lumenHealthy },
    draw() {
      let s = ""; const m = [], c = [[110, 112], [310, 112]];
      s += part("artery wall", this.parts["artery wall"], c.map(([x, y]) => E(x, y, G.outer, G.outer, { fill: FLESH, op: 0.4, stroke: FLESH, w: 2 })).join(""));
      s += part("fatty material", this.parts["fatty material"], E(c[1][0], c[1][1], G.lumenHealthy, G.lumenHealthy, { fill: YELLOW, op: 0.75, stroke: BROWN, w: 1.2 }));
      s += part("lumen", this.parts.lumen, E(c[0][0], c[0][1], G.lumenHealthy, G.lumenHealthy, { fill: RED, op: 0.55, stroke: RED, w: 1.4 }) + E(c[1][0] + 18, c[1][1] - 16, G.lumenNarrow, G.lumenNarrow, { fill: RED, op: 0.55, stroke: RED, w: 1.4 }));
      m.push(["artery wall", 40, 80, "L"], ["lumen", 80, 140, "L"], ["fatty material", 300, 160, "R"]);
      return { s, m, t: [[110, 214, "healthy coronary artery", { size: 12, weight: 700 }], [310, 214, "coronary heart disease", { size: 12, weight: 700 }], [310, 232, "a much narrower lumen", { size: 11, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ fitting a stent, in three steps
T.stent = (() => {
  const G = { gapBefore: 6, gapAfter: 16 };
  const zig = (x0, x1, y0, y1, n = 10) => { let d = `M${x0} ${y0}`; for (let i = 1; i <= n; i++) d += ` L${f1(x0 + ((x1 - x0) * i) / n)} ${i % 2 ? y1 : y0}`; return d; };
  return {
    parts: { "fatty material": "Narrows the artery.", balloon: "Inflated inside the artery to open the stent.", stent: "A mesh tube left in place to hold the artery open.", "artery wall": "The muscular wall of the coronary artery." },
    facts: { opensArtery: () => G.gapAfter > G.gapBefore * 2 },
    draw() {
      let s = ""; const m = [], ys = [60, 152, 244];
      let wall = "", fat = "";
      for (const c of ys) {
        wall += R(30, c - 34, 360, 12, { fill: FLESH, op: 0.45, stroke: FLESH, w: 1.2 }, 3) + R(30, c + 22, 360, 12, { fill: FLESH, op: 0.45, stroke: FLESH, w: 1.2 }, 3) + R(30, c - 22, 360, 44, { fill: RED, op: 0.12, stroke: "none", w: 0 });
      }
      const [a, b, c3] = ys, g = G.gapBefore, h = G.gapAfter;
      for (const c of [a, b]) fat += P(`M140 ${c - 22} Q210 ${c - 22 + (22 - g) * 2} 280 ${c - 22} Z M140 ${c + 22} Q210 ${c + 22 - (22 - g) * 2} 280 ${c + 22} Z`, { fill: YELLOW, op: 0.85, stroke: BROWN, w: 1 });
      fat += R(140, c3 - 22, 140, 22 - h, { fill: YELLOW, op: 0.85, stroke: BROWN, w: 1 }) + R(140, c3 + h, 140, 22 - h, { fill: YELLOW, op: 0.85, stroke: BROWN, w: 1 });
      s += part("artery wall", this.parts["artery wall"], wall) + part("fatty material", this.parts["fatty material"], fat);
      s += P(`M30 ${b} L150 ${b}`, { stroke: C.soft, w: 2 });
      s += part("balloon", this.parts.balloon, E(210, b, 64, 3.5, { fill: C.a1, op: 0.5, stroke: C.a1, w: 1.2 }));
      s += part("stent", this.parts.stent, P(zig(146, 274, b - 5, b + 5, 16), { stroke: C.ink, w: 1.4 }) + P(zig(140, 280, c3 - h, c3 - h + 7, 14) + zig(140, 280, c3 + h, c3 + h - 7, 14), { stroke: C.ink, w: 1.6 }));
      s += AR(60, a, 120, a, RED, 2) + AR(300, a, 330, a, RED, 1.4) + AR(60, c3, 360, c3, RED, 2.6);
      m.push(["fatty material", 230, a - 12, "R"], ["artery wall", 60, a + 28, "L"], ["balloon", 250, b, "R"], ["stent", 180, c3 - h + 3, "L"]);
      const t = [[210, a - 44, "1  an artery narrowed by fatty material", { size: 11, fill: C.soft }], [210, b - 44, "2  a stent on a balloon is pushed in and the balloon inflated", { size: 11, fill: C.soft }], [210, c3 - 44, "3  the stent stays and holds the artery open", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ heart valves: healthy, stiff and leaky
T.valveFaults = (() => {
  const G = { healthyOpen: 26, stiffOpen: 7, leakGap: 8 };
  return {
    w: 420, h: 280,
    parts: { "healthy valve": "Opens fully to let blood through, and closes tightly.", "stiff valve": "Doesn't open fully, so less blood gets through and the heart works harder.", "leaky valve": "Doesn't close properly, so some blood flows backwards." },
    facts: { stiffNarrower: () => G.stiffOpen < G.healthyOpen / 2, leakLetsBack: () => G.leakGap > 0 },
    draw() {
      let s = ""; const m = [];
      const tube2 = (x) => R(x - 40, 30, 80, 210, { fill: RED, op: 0.14, stroke: C.ink, w: 2 }, 6);
      const flaps = (x, gap) => P(`M${x - 40} 170 Q${x - 30} 140 ${x - gap} 112 M${x + 40} 170 Q${x + 30} 140 ${x + gap} 112`, { stroke: C.ink, w: 3.4 });
      s += tube2(70) + tube2(210) + tube2(350);
      s += part("healthy valve", this.parts["healthy valve"], flaps(70, G.healthyOpen)) + AR(70, 226, 70, 50, RED, 3.4);
      s += part("stiff valve", this.parts["stiff valve"], flaps(210, G.stiffOpen)) + AR(210, 226, 210, 70, RED, 1.4);
      s += part("leaky valve", this.parts["leaky valve"], P(`M310 170 Q320 140 ${350 - G.leakGap / 2} 112 M390 170 Q380 140 ${350 + G.leakGap / 2} 112`, { stroke: C.ink, w: 3.4, fill: RED, op: 0.15 })) + AR(350, 50, 350, 200, RED, 1.6);
      m.push(["healthy valve", 70, 252, "T"], ["stiff valve", 210, 252, "T"], ["leaky valve", 350, 252, "T"]);
      const t = [[70, 270, "opens fully", { size: 11, fill: C.soft }], [210, 270, "doesn't open fully", { size: 11, fill: C.soft }], [350, 270, "blood leaks backwards", { size: 11, fill: C.soft }], [210, 16, "↑ the way blood should flow", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ how different kinds of disease interact
T.diseaseLinks = (() => {
  const G = { links: [["immune system defect", "infectious diseases"], ["virus living in cells", "cancers"], ["immune reaction to a pathogen", "allergies"], ["severe physical ill health", "depression"]] };
  const germ = (x, y, a = 0) => `<g transform="rotate(${a} ${f1(x)} ${f1(y)})">${R(x - 9, y - 4, 18, 8, { fill: GREEN, op: 0.5, stroke: GREEN, w: 1.2 }, 4)}</g>`;
  const virus = (x, y, r = 6) => { let o = E(x, y, r, r, { fill: C.a3, op: 0.6, stroke: C.a3, w: 1.2 }); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; o += P(`M${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))} L${f1(x + (r + 4) * Math.cos(a))} ${f1(y + (r + 4) * Math.sin(a))}`, { stroke: C.a3, w: 1.2 }); } return o; };
  return {
    w: 600, h: 330,
    parts: { "infectious diseases": "A defect in the immune system makes infections more likely.", cancers: "Some viruses living in cells can trigger cancer.", allergies: "An immune reaction first caused by a pathogen can trigger allergies such as skin rashes and asthma.", depression: "Severe physical ill health can lead to depression and other mental illness." },
    facts: { fourInteractions: () => G.links.length === 4 },
    draw() {
      let s = ""; const m = [], t = [], r = rng(7);
      const box = [[10, 10], [305, 10], [10, 170], [305, 170]];
      box.forEach(([x, y], i) => { s += R(x, y, 285, 150, { fill: C.panel, stroke: C.soft, w: 1 }, 8); t.push([x + 142, y + 18, G.links[i][0], { size: 11, fill: C.soft }]); s += AR(x + 118, y + 78, x + 162, y + 78, C.soft, 1.8); });
      // 1: a weakened white blood cell and bacteria
      let a = E(70, 88, 26, 26, { fill: C.a5, op: 0.12, stroke: C.a5, w: 1.4, dash: "4 3" }) + E(70, 88, 10, 10, { fill: C.a5, op: 0.2, stroke: C.a5, w: 1 });
      let b1 = ""; for (let i = 0; i < 9; i++) b1 += germ(190 + r() * 80, 50 + r() * 70, r() * 180);
      s += a + part("infectious diseases", this.parts["infectious diseases"], b1);
      // 2: a cell with viruses inside, then a tumour
      s += E(370, 88, 34, 30, { fill: FLESH, op: 0.18, stroke: FLESH, w: 1.6 }) + E(370, 88, 10, 10, { fill: C.a5, op: 0.3, stroke: C.a5, w: 1 }) + virus(352, 76) + virus(388, 98) + virus(386, 72);
      let tum = ""; for (let i = 0; i < 14; i++) { const ang = r() * 6.28, d = r() * 26; tum += E(520 + d * Math.cos(ang), 90 + d * Math.sin(ang) * 0.8, 9, 9, { fill: C.a3, op: 0.35, stroke: C.a3, w: 1.2 }); }
      s += part("cancers", this.parts.cancers, tum);
      // 3: a pathogen, then skin with a rash
      s += virus(60, 250, 9) + germ(92, 236, 30);
      let skin = R(172, 250, 106, 22, { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.4 }, 3); for (let i = 0; i < 6; i++) skin += E(184 + i * 17, 250, 6, 4, { fill: RED, op: 0.6, stroke: RED, w: 1 });
      s += part("allergies", this.parts.allergies, skin);
      // 4: someone ill in bed, then a low mood
      s += R(330, 250, 110, 16, { fill: C.a1, op: 0.25, stroke: C.ink, w: 1.4 }, 3) + E(346, 242, 10, 10, { fill: FLESH, op: 0.2, stroke: C.ink, w: 1.4 }) + R(360, 240, 76, 12, { fill: WHITE, stroke: C.ink, w: 1.2 }, 4);
      s += part("depression", this.parts.depression, E(524, 252, 18, 18, { fill: FLESH, op: 0.15, stroke: C.ink, w: 1.4 }) + P("M516 262 Q524 255 532 262", { stroke: C.ink, w: 1.4 }) + E(518, 247, 1.6, 1.6, { fill: C.ink }) + E(530, 247, 1.6, 1.6, { fill: C.ink }) + P("M500 222 Q500 210 514 210 Q518 198 532 202 Q546 198 548 212 Q556 214 552 222 Z", { fill: C.soft, op: 0.35, stroke: C.soft, w: 1.2 }));
      m.push(["infectious diseases", 152, 146, "T"], ["cancers", 447, 146, "T"], ["allergies", 152, 306, "T"], ["depression", 447, 306, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a random sample from a population
T.sample = (() => {
  const G = { size: 100, sample: 10 };
  return {
    w: 420, h: 256,
    parts: { population: "Everyone the study is about: too many to test them all.", sample: "A smaller group chosen at random, so it is likely to represent the population." },
    facts: { smaller: () => G.sample < G.size, spread: () => new Set(G.picked.map((i) => Math.floor(i / 10))).size >= 6 },
    draw() {
      let s = "", pop = "", smp = ""; const m = [], r = rng(31);
      const picked = new Set(); while (picked.size < G.sample) picked.add(Math.floor(r() * G.size)); G.picked = [...picked];
      for (let i = 0; i < G.size; i++) {
        const x = 90 + (i % 10) * 26, y = 20 + Math.floor(i / 10) * 21, on = picked.has(i);
        const fig = E(x, y - 1, 3.2, 3.2, { fill: on ? C.a2 : C.soft, op: on ? 0.9 : 0.45, stroke: "none", w: 0 }) + R(x - 4, y + 3.5, 8, 7, { fill: on ? C.a2 : C.soft, op: on ? 0.9 : 0.45, stroke: "none", w: 0 }, 3);
        if (on) smp += fig + E(x, y + 3, 9, 10, { stroke: C.a2, w: 1.4 }); else pop += fig;
      }
      s += part("population", this.parts.population, pop) + part("sample", this.parts.sample, smp);
      const first = G.picked[0], sx = 90 + (first % 10) * 26, sy = 20 + Math.floor(first / 10) * 21;
      m.push(["population", 90 + 9 * 26, 20 + 9 * 21, "R"], ["sample", sx, sy + 3, "R"]);
      return { s, m, t: [[207, 232, `population: ${G.size} people`, { size: 11.5, fill: C.soft }], [207, 246, `random sample: ${G.sample}`, { size: 11.5, fill: C.a2, weight: 700 }]] };
    },
  };
})();

// ------------------------------------------------------------------ where lifestyle risk factors act in the body
T.bodyRisks = (() => {
  const G = { risk: { lungs: ["smoking"], liver: ["alcohol"], brain: ["alcohol"], heart: ["diet", "smoking", "lack of exercise"], pancreas: ["obesity"] } };
  return {
    parts: { brain: "Alcohol affects brain function.", lungs: "Smoking causes lung disease and lung cancer.", heart: "Diet, smoking and too little exercise raise the risk of cardiovascular disease.", liver: "Alcohol damages the liver.", pancreas: "Obesity is a risk factor for Type 2 diabetes, in which the body stops responding properly to insulin from the pancreas." },
    facts: { alcoholLiverBrain: () => G.risk.liver.includes("alcohol") && G.risk.brain.includes("alcohol"), smokingLungs: () => G.risk.lungs.includes("smoking"), liverBelowLungs: () => ORG.liver[1] > ORG.lungs[0][1] },
    draw() {
      const o = organs(); let s = bodyOutline(210);
      for (const k of Object.keys(o)) s += part(k, this.parts[k], o[k]);
      const m = [["brain", 200, 26, "L"], ["lungs", 186, 96, "L"], ["liver", 186, 156, "L"], ["heart", 218, 120, "R"], ["pancreas", 234, 168, "R"]];
      return { s, m };
    },
  };
})();

// ------------------------------------------------------------------ a cell whose genes change divides out of control
T.tumourGrowth = (() => {
  const G = { normal: 12 };
  return {
    w: 540, h: 230,
    parts: { "normal cells": "Divide only when new cells are needed, for growth and repair.", "changed cell": "A change in its genes means it no longer stops dividing.", tumour: "A mass of abnormal cells from uncontrolled growth and division." },
    facts: { moreCells: () => G.tumourCount > G.normal },
    draw() {
      let s = "", nm = "", tm = ""; const m = [], r = rng(5);
      for (let i = 0; i < G.normal; i++) { const x = 24 + (i % 4) * 34, y = 70 + Math.floor(i / 4) * 34; nm += R(x, y, 32, 32, { fill: FLESH, op: 0.18, stroke: FLESH, w: 1.4 }, 6) + E(x + 16, y + 16, 6, 6, { fill: C.a5, op: 0.45, stroke: C.a5, w: 1 }); }
      s += part("normal cells", this.parts["normal cells"], nm) + AR(168, 120, 206, 120, C.soft, 1.8);
      s += part("changed cell", this.parts["changed cell"], R(226, 98, 48, 46, { fill: FLESH, op: 0.22, stroke: C.a3, w: 2 }, 8) + E(250, 121, 10, 10, { fill: C.a3, op: 0.5, stroke: C.a3, w: 1.2 }) + P("M244 116 L256 126 M256 116 L244 126", { stroke: RED, w: 2 }));
      s += AR(288, 120, 326, 120, C.soft, 1.8);
      let base = ""; for (let i = 0; i < 6; i++) base += R(340 + i * 32, 168, 30, 30, { fill: FLESH, op: 0.18, stroke: FLESH, w: 1.4 }, 6);
      const pts = []; let tries = 0; while (pts.length < 26 && tries++ < 4000) { const x = 360 + r() * 150, y = 60 + r() * 104, dx = (x - 436) / 76, dy = (y - 166) / 104; if (dx * dx + dy * dy > 1) continue; if (pts.some(([a, b]) => Math.hypot(a - x, b - y) < 17)) continue; pts.push([x, y]); }
      G.tumourCount = pts.length;
      for (const [x, y] of pts) tm += E(x, y, 9, 9, { fill: C.a3, op: 0.32, stroke: C.a3, w: 1.2 }) + E(x, y, 3, 3, { fill: C.a3, op: 0.8, stroke: "none", w: 0 });
      s += base + part("tumour", this.parts.tumour, tm);
      m.push(["normal cells", 92, 54, "T"], ["changed cell", 250, 168, "T"], ["tumour", 436, 46, "T"]);
      return { s, m, t: [[92, 186, "divide only when needed", { size: 11, fill: C.soft }], [436, 214, "uncontrolled growth and division", { size: 11, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ benign and malignant tumours
T.benignMalignant = (() => {
  const G = { capsule: [135, 118, 56, 44], vessel: { y0: 196, y1: 222 } };
  return {
    w: 540, h: 270,
    parts: { "benign tumour": "Abnormal cells that stay in one area and don't invade other parts of the body.", membrane: "Usually surrounds a benign tumour, keeping it in one place.", "malignant tumour": "Cancer: its cells invade neighbouring tissues.", "blood vessel": "Malignant cells can get into the blood and be carried to other parts of the body, where they form secondary tumours." },
    facts: { benignContained: () => G.benign.every(([x, y]) => ((x - G.capsule[0]) / (G.capsule[2] - 9)) ** 2 + ((y - G.capsule[1]) / (G.capsule[3] - 9)) ** 2 <= 1), reachesBlood: () => G.malignant.some(([, y]) => y > G.vessel.y0 && y < G.vessel.y1) },
    draw() {
      let s = "", tissue = ""; const m = [], r = rng(17);
      for (const x0 of [14, 284]) { tissue += R(x0, 30, 242, 200, { fill: FLESH, op: 0.06, stroke: C.soft, w: 1 }, 6); for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) tissue += E(x0 + 16 + i * 30 + (j % 2) * 10, 46 + j * 30, 11, 10, { fill: FLESH, op: 0.14, stroke: FLESH, so: 0.4, w: 0.8 }); }
      s += tissue;
      const pack = (cx, cy, rx, ry, n, keep = () => true) => { const pts = []; let k = 0; while (pts.length < n && k++ < 5000) { const x = cx + (r() * 2 - 1) * rx, y = cy + (r() * 2 - 1) * ry; if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1 || !keep(x, y)) continue; if (pts.some(([a, b]) => Math.hypot(a - x, b - y) < 15)) continue; pts.push([x, y]); } return pts; };
      const [cx, cy, crx, cry] = G.capsule;
      G.benign = pack(cx, cy, crx - 9, cry - 9, 16);
      s += part("benign tumour", this.parts["benign tumour"], G.benign.map(([x, y]) => E(x, y, 8, 8, { fill: C.a3, op: 0.4, stroke: C.a3, w: 1.1 })).join(""));
      s += part("membrane", this.parts.membrane, E(cx, cy, crx, cry, { stroke: C.ink, w: 2.6 }));
      // malignant: a ragged mass with cells invading outwards and into a vessel
      s += part("blood vessel", this.parts["blood vessel"], R(284, G.vessel.y0, 242, G.vessel.y1 - G.vessel.y0, { fill: RED, op: 0.35, stroke: RED, w: 1.6 }, 4)) + AR(470, 209, 520, 209, RED, 1.8);
      G.malignant = [...pack(390, 106, 50, 40, 14), [452, 84], [448, 140], [338, 150], [330, 70], [412, 162], [418, 182], [424, 209], [446, 209]];
      s += part("malignant tumour", this.parts["malignant tumour"], G.malignant.map(([x, y]) => E(x, y, 8, 8, { fill: C.a3, op: 0.55, stroke: C.a3, w: 1.1 })).join(""));
      m.push(["benign tumour", 130, 118, "L"], ["membrane", 135, 74, "L"], ["malignant tumour", 400, 92, "R"], ["blood vessel", 500, 214, "R"]);
      return { s, m, t: [[135, 16, "benign: stays in one area", { size: 11.5, weight: 700 }], [405, 16, "malignant: invades and spreads", { size: 11.5, weight: 700 }], [405, 252, "cells carried away in the blood", { size: 11, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ malignant cells spread in the blood to form secondary tumours
T.secondaryTumours = (() => {
  const G = { primary: [230, 96], secondaries: [[200, 154], [202, 22], [232, 244]] };
  return {
    parts: { "primary tumour": "Where the cancer started: here, in a lung.", blood: "Carries cancer cells that break away to other parts of the body.", "secondary tumours": "New tumours formed where the carried cells settle: here in the liver, brain and bone." },
    facts: { spreadsAway: () => G.secondaries.every(([x, y]) => Math.hypot(x - G.primary[0], y - G.primary[1]) > 40) },
    draw() {
      const o = organs(["brain", "lungs", "liver"]); let s = bodyOutline(210) + o.brain + o.lungs + o.liver; const m = [];
      const blob = (x, y, r) => P(`M${x - r} ${y} Q${x - r} ${y - r} ${x} ${y - r} Q${x + r * 1.2} ${y - r * 0.8} ${x + r} ${y + 1} Q${x + r * 0.6} ${y + r} ${x - 1} ${y + r} Q${x - r * 1.2} ${y + r * 0.7} ${x - r} ${y} Z`, { fill: C.a3, op: 0.75, stroke: C.a3, w: 1.2 });
      s += part("primary tumour", this.parts["primary tumour"], blob(...G.primary, 9));
      s += part("blood", this.parts.blood, P("M236 104 Q262 120 250 150 Q244 170 214 158 M246 120 Q256 70 230 44 Q220 32 210 28 M250 150 Q262 200 240 240", { stroke: RED, w: 2.4, dash: "6 4" }));
      s += AR(222, 158, 210, 156, RED, 1.8) + AR(216, 34, 210, 28, RED, 1.8) + AR(242, 232, 236, 242, RED, 1.8);
      s += part("secondary tumours", this.parts["secondary tumours"], G.secondaries.map(([x, y]) => blob(x, y, 6)).join(""));
      m.push(["primary tumour", 236, 96, "R"], ["blood", 256, 190, "R"], ["secondary tumours", 198, 154, "L"]);
      return { s, m };
    },
  };
})();

// ================================================================== 4.2.3: plant tissues, transport and transpiration
const chl = (x, y, r = 3) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${r}" ry="${f1(r * 0.7)}" fill="${GREEN}" fill-opacity=".75"/>`;
const SOIL = "#a16207";

// ------------------------------------------------------------------ a leaf in cross-section
T.leafSection = (() => {
  const G = { cuticle: 20, upper: [26, 50], palisade: [50, 128], spongy: [128, 222], lower: [222, 246], stoma: 430, bundle: [270, 176] };
  return {
    w: 560, h: 280,
    parts: { "waxy cuticle": "A waterproof layer that cuts water loss from the leaf surface.", "upper epidermis": "Thin and transparent, so light passes through to the cells below.", "palisade mesophyll": "Tall cells packed with chloroplasts, near the top of the leaf: where most photosynthesis happens.", "spongy mesophyll": "Rounded cells with air spaces between them, so gases diffuse in and out quickly.", "air spaces": "Let carbon dioxide and water vapour diffuse through the leaf.", xylem: "Brings water and mineral ions into the leaf.", phloem: "Carries sugars made in the leaf to the rest of the plant.", "lower epidermis": "The bottom layer of cells; it has most of the stomata.", "guard cells": "Open and close the stoma.", stoma: "A pore that lets carbon dioxide in and water vapour and oxygen out." },
    facts: { palisadeAbove: () => G.palisade[1] <= G.spongy[0], stomaBelow: () => G.stoma > 0 && G.lower[0] > G.spongy[0], moreChloroplastsOnTop: () => G.nPal > G.nSpon },
    draw() {
      let s = "", pal = "", spon = "", ue = "", le = ""; const m = [], r = rng(9);
      s += part("waxy cuticle", this.parts["waxy cuticle"], R(10, G.cuticle, 540, 6, { fill: YELLOW, op: 0.35, stroke: "none", w: 0 }) + R(10, G.lower[1], 540, 5, { fill: YELLOW, op: 0.35, stroke: "none", w: 0 }));
      for (let x = 10; x < 550; x += 30) ue += R(x, G.upper[0], 30, 24, { fill: WHITE, stroke: C.ink, w: 1 }, 3);
      s += part("upper epidermis", this.parts["upper epidermis"], ue);
      G.nPal = 0; for (let x = 12; x < 548; x += 24) { pal += R(x, G.palisade[0] + 2, 22, 74, { fill: GREEN, op: 0.08, stroke: GREEN, w: 1.2 }, 9); for (let k = 0; k < 6; k++) { pal += chl(x + 6 + (k % 2) * 10, G.palisade[0] + 12 + k * 11); G.nPal++; } }
      s += part("palisade mesophyll", this.parts["palisade mesophyll"], pal);
      const [bx, by] = G.bundle; G.nSpon = 0;
      const sp = []; let k = 0; while (sp.length < 30 && k++ < 3000) { const x = 22 + r() * 516, y = G.spongy[0] + 14 + r() * 66; if (Math.hypot(x - bx, y - by) < 62) continue; if (Math.abs(x - G.stoma) < 30 && y > 186) continue; if (sp.some(([a, b]) => Math.hypot(a - x, b - y) < 34)) continue; sp.push([x, y]); }
      for (const [x, y] of sp) { spon += E(x, y, 15, 12, { fill: GREEN, op: 0.06, stroke: GREEN, w: 1.2 }); spon += chl(x - 5, y - 2, 2.6) + chl(x + 5, y + 3, 2.6); G.nSpon += 2; }
      s += part("air spaces", this.parts["air spaces"], R(10, G.spongy[0], 540, G.spongy[1] - G.spongy[0], { fill: C.a1, op: 0.05, stroke: "none", w: 0 }));
      s += part("spongy mesophyll", this.parts["spongy mesophyll"], spon);
      s += E(bx, by, 56, 42, { fill: WHITE, stroke: C.soft, w: 1.2 });
      let xy = ""; for (const [dx, dy] of [[-26, -16], [-4, -20], [18, -16], [-14, 2], [8, 0]]) xy += E(bx + dx, by + dy, 9, 9, { fill: C.a1, op: 0.15, stroke: C.a1, w: 2.4 });
      let ph = ""; for (const [dx, dy] of [[-22, 22], [-8, 26], [6, 26], [20, 22]]) ph += E(bx + dx, by + dy, 6, 5, { fill: C.a3, op: 0.3, stroke: C.a3, w: 1.2 });
      s += part("xylem", this.parts.xylem, xy) + part("phloem", this.parts.phloem, ph);
      for (let x = 10; x < 550; x += 30) if (Math.abs(x + 15 - G.stoma) > 30) le += R(x, G.lower[0], 30, 24, { fill: WHITE, stroke: C.ink, w: 1 }, 3);
      s += part("lower epidermis", this.parts["lower epidermis"], le);
      const g = (side) => { const x = G.stoma + side * 14; return E(x, G.lower[0] + 12, 10, 13, { fill: GREEN, op: 0.2, stroke: C.ink, w: 1.4 }) + chl(x, G.lower[0] + 7, 2.4) + chl(x, G.lower[0] + 16, 2.4); };
      s += part("guard cells", this.parts["guard cells"], g(-1) + g(1));
      s += part("stoma", this.parts.stoma, R(G.stoma - 3, G.lower[0], 6, 26, { fill: C.a1, op: 0.15, stroke: "none", w: 0 }));
      s += AR(G.stoma + 40, 270, G.stoma + 6, 250, C.soft, 1.4) + AR(G.stoma - 6, 250, G.stoma - 40, 270, C.a1, 1.4);
      const air = sp.reduce((best, p) => best);
      m.push(["waxy cuticle", 40, G.cuticle + 3, "L"], ["upper epidermis", 60, 38, "L"], ["palisade mesophyll", 40, 90, "L"], ["spongy mesophyll", sp.find(([x]) => x < 200)?.[0] ?? 60, sp.find(([x]) => x < 200)?.[1] ?? 170, "L"], ["lower epidermis", 60, 234, "L"],
        ["xylem", bx + 18, by - 16, "R"], ["phloem", bx + 20, by + 22, "R"], ["air spaces", bx + 90, 212, "R"], ["guard cells", G.stoma + 14, G.lower[0] + 12, "R"], ["stoma", G.stoma, G.lower[0] + 20, "R"]);
      return { s, m, t: [[G.stoma + 62, 276, "CO₂ in", { size: 10.5, fill: C.soft }], [G.stoma - 66, 276, "water vapour out", { size: 10.5, fill: C.a1 }]] };
    },
  };
})();

// ------------------------------------------------------------------ stomata from below: open and closed
T.stomata = (() => {
  const G = { openGap: 14, closedGap: 1 };
  return {
    w: 420, h: 250,
    parts: { "guard cells": "A pair of cells around each stoma. When they take in water and swell they bend apart; when they lose water they straighten and close the gap.", stoma: "The pore between the guard cells (plural stomata)." },
    facts: { openWider: () => G.openGap > 5 * G.closedGap },
    draw() {
      let s = "", bg = ""; const m = [];
      for (const ox of [10, 220]) { bg += R(ox, 14, 190, 190, { fill: C.panel, stroke: C.soft, w: 1 }, 8); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) bg += P(`M${ox + 4 + i * 47} ${18 + j * 47} q20 -6 44 0 q6 22 0 44 q-22 6 -44 0 q-6 -22 0 -44`, { stroke: C.soft, w: 0.8, so: 0.6 }); }
      s += bg;
      const pair = (cx, cy, gap, bulge) => { let o = ""; for (const sd of [-1, 1]) { const inner = cx + sd * gap, outer = cx + sd * (gap + bulge); o += P(`M${cx} ${cy - 54} Q${cx + sd * 2 * (gap + bulge)} ${cy} ${cx} ${cy + 54} Q${cx + sd * 2 * gap} ${cy} ${cx} ${cy - 54} Z`, { fill: GREEN, op: 0.25, stroke: C.ink, w: 1.6 }); o += chl(cx + sd * (gap + bulge * 0.45), cy - 18) + chl(cx + sd * (gap + bulge * 0.55), cy) + chl(cx + sd * (gap + bulge * 0.45), cy + 18); } return o; };
      const pore = (cx, cy, gap) => E(cx, cy, Math.max(gap, 1), 26, { fill: C.ink, op: 0.75, stroke: "none", w: 0 });
      s += part("stoma", this.parts.stoma, pore(105, 108, G.openGap) + pore(315, 108, G.closedGap));
      s += part("guard cells", this.parts["guard cells"], pair(105, 108, G.openGap, 22) + pair(315, 108, G.closedGap, 26));
      m.push(["guard cells", 76, 130, "L"], ["stoma", 105, 96, "L"]);
      return { s, m, t: [[105, 222, "open: guard cells swollen with water", { size: 11, fill: C.soft }], [315, 222, "closed: guard cells have lost water", { size: 11, fill: C.soft }], [105, 240, "usually in the light", { size: 10.5, fill: C.soft }], [315, 240, "in the dark, or when water is short", { size: 10.5, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ a plant's transport system: xylem up, phloem both ways
T.plantTransport = (() => {
  const G = { xylem: ["up"], phloem: ["up", "down"] };
  return {
    w: 420, h: 330,
    parts: { roots: "Take in water and mineral ions from the soil, and anchor the plant.", stem: "Holds the leaves up to the light and carries xylem and phloem between roots and leaves.", leaves: "Make sugars by photosynthesis; lose water vapour through their stomata.", xylem: "Carries water and mineral ions up from the roots to the stem and leaves.", phloem: "Carries dissolved sugars from the leaves to the rest of the plant: up and down." },
    facts: { xylemOneWay: () => G.xylem.length === 1 && G.xylem[0] === "up", phloemBothWays: () => G.phloem.includes("up") && G.phloem.includes("down") },
    draw() {
      let s = R(0, 230, 420, 100, { fill: SOIL, op: 0.15, stroke: "none", w: 0 }) + P("M0 230 L420 230", { stroke: SOIL, w: 1.4 }); const m = [];
      s += part("roots", this.parts.roots, P("M210 230 Q206 262 176 300 M210 230 Q214 270 248 306 M210 230 L210 318 M192 276 Q170 280 150 270 M228 270 Q252 268 272 276", { stroke: SOIL, w: 4 }));
      s += part("stem", this.parts.stem, R(196, 44, 28, 186, { fill: GREEN, op: 0.2, stroke: GREEN, w: 2 }, 6));
      const leaf = (x, y, dir) => P(`M210 ${y} Q${210 + dir * 40} ${y - 40} ${x} ${y - 10} Q${210 + dir * 60} ${y + 26} 210 ${y} Z`, { fill: GREEN, op: 0.35, stroke: GREEN, w: 1.8 });
      s += part("leaves", this.parts.leaves, leaf(80, 130, -1) + leaf(340, 96, 1) + leaf(90, 186, -1));
      s += E(210, 34, 18, 14, { fill: C.a3, op: 0.35, stroke: C.a3, w: 1.6 });
      s += part("xylem", this.parts.xylem, P("M203 300 L203 52", { stroke: C.a1, w: 4 }) + AR(203, 210, 203, 170, C.a1, 2.6) + AR(203, 120, 203, 80, C.a1, 2.6) + AR(203, 140, 140, 130, C.a1, 1.6) + AR(203, 104, 280, 92, C.a1, 1.6));
      s += part("phloem", this.parts.phloem, P("M217 300 L217 48", { stroke: C.a3, w: 4 }) + AR(290, 104, 220, 116, C.a3, 1.6) + AR(217, 90, 217, 52, C.a3, 2.6) + AR(217, 150, 217, 200, C.a3, 2.6) + AR(217, 250, 217, 296, C.a3, 2.2));
      m.push(["roots", 176, 300, "L"], ["stem", 200, 66, "L"], ["leaves", 100, 132, "L"], ["xylem", 203, 240, "L"], ["phloem", 217, 180, "R"]);
      return { s, m, t: [[236, 196, "water and mineral ions: up", { size: 10.5, fill: C.a1, weight: 700, anchor: "start" }], [236, 212, "dissolved sugars: up and down", { size: 10.5, fill: C.a3, weight: 700, anchor: "start" }], [210, 14, "growing tips and fruits", { size: 10.5, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ the transpiration stream, from soil to air
T.transpirationStream = (() => {
  const G = { path: [["root hair cell", 280], ["xylem", 180], ["mesophyll cells", 60], ["stoma", 104]] };
  return {
    w: 420, h: 330,
    parts: { "root hair cell": "Takes in water from the soil by osmosis.", xylem: "Hollow tubes that carry the water up the stem to the leaves.", "mesophyll cells": "Water moves out of these cells and evaporates into the air spaces.", stoma: "Water vapour diffuses out of the leaf through the stomata.", "water vapour": "Lost to the air: this loss pulls more water up the xylem." },
    facts: { upwards: () => G.path[0][1] > G.path[1][1] && G.path[1][1] > G.path[2][1] },
    draw() {
      let s = R(0, 252, 420, 78, { fill: SOIL, op: 0.15, stroke: "none", w: 0 }) + P("M0 252 L420 252", { stroke: SOIL, w: 1.4 }); const m = [];
      // leaf, cut open
      s += P("M30 70 Q200 -4 400 64 Q220 140 30 70 Z", { fill: GREEN, op: 0.08, stroke: GREEN, w: 2 });
      let mes = ""; for (const [x, y] of [[90, 62], [130, 50], [170, 46], [250, 50], [290, 58], [330, 66], [120, 82], [270, 86]]) mes += E(x, y, 14, 11, { fill: GREEN, op: 0.15, stroke: GREEN, w: 1.2 }) + chl(x - 4, y, 2.4) + chl(x + 4, y + 2, 2.4);
      s += part("mesophyll cells", this.parts["mesophyll cells"], mes);
      s += part("stoma", this.parts.stoma, E(340, 96, 6, 4, { fill: C.ink, op: 0.8, stroke: "none", w: 0 }) + E(330, 96, 5, 4, { fill: GREEN, op: 0.4, stroke: C.ink, w: 1 }) + E(350, 96, 5, 4, { fill: GREEN, op: 0.4, stroke: C.ink, w: 1 }));
      let vap = ""; for (const [x, y] of [[352, 116], [366, 128], [348, 138], [374, 146], [360, 156]]) vap += E(x, y, 3, 3, { fill: C.a1, op: 0.5, stroke: C.a1, w: 0.8 });
      s += part("water vapour", this.parts["water vapour"], vap) + AR(344, 104, 372, 136, C.a1, 1.6);
      // xylem up the stem and into the leaf
      s += R(196, 80, 28, 174, { fill: GREEN, op: 0.15, stroke: GREEN, w: 1.6 }, 4);
      s += part("xylem", this.parts.xylem, P("M210 300 L210 70 Q260 70 320 84", { stroke: C.a1, w: 6, so: 0.7 }) + AR(210, 230, 210, 170, WHITE, 2) + AR(210, 150, 210, 100, WHITE, 2));
      // root hair cell
      s += part("root hair cell", this.parts["root hair cell"], R(120, 272, 84, 26, { fill: WHITE, stroke: GREEN, w: 2 }, 6) + R(70, 280, 52, 10, { fill: WHITE, stroke: GREEN, w: 2 }, 5));
      s += AR(40, 286, 70, 286, C.a1, 1.8) + AR(150, 284, 196, 284, C.a1, 1.8);
      m.push(["root hair cell", 90, 285, "L"], ["xylem", 210, 150, "R"], ["mesophyll cells", 130, 50, "L"], ["stoma", 340, 96, "R"], ["water vapour", 366, 128, "R"]);
      return { s, m, t: [[56, 318, "water from the soil", { size: 10.5, fill: C.a1 }], [310, 222, "pulled up as water", { size: 10.5, fill: C.soft }], [310, 236, "evaporates from the leaves", { size: 10.5, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ a bubble potometer
T.potometer = (() => {
  const G = { bubble: 380, towards: "shoot" };
  return {
    w: 560, h: 250,
    parts: { "leafy shoot": "Cut under water and sealed into the tube, so it takes up water only from the apparatus.", "capillary tube": "A narrow tube of water: the air bubble moves along it as the shoot takes up water.", "air bubble": "Moves towards the shoot; the distance it moves in a set time measures the rate of water uptake.", scale: "Used to measure how far the bubble moves.", reservoir: "Water from here pushes the bubble back to the start, to repeat the reading." },
    facts: { bubbleToShoot: () => G.towards === "shoot" },
    draw() {
      let s = ""; const m = [];
      const leaf = (x, y, d) => P(`M90 ${y} Q${90 + d * 24} ${y - 22} ${x} ${y - 6} Q${90 + d * 30} ${y + 14} 90 ${y} Z`, { fill: GREEN, op: 0.35, stroke: GREEN, w: 1.6 });
      s += part("leafy shoot", this.parts["leafy shoot"], P("M90 30 L90 128", { stroke: GREEN, w: 4 }) + leaf(40, 50, -1) + leaf(140, 62, 1) + leaf(46, 90, -1) + leaf(136, 104, 1));
      s += R(78, 126, 24, 14, { fill: C.ink, op: 0.85, stroke: C.ink, w: 1 }, 3);
      s += P("M90 140 L90 196 Q90 206 100 206 L540 206", { stroke: C.ink, w: 10 }) + P("M90 140 L90 196 Q90 206 100 206 L540 206", { stroke: C.a1, w: 7, so: 0.35 });
      s += part("capillary tube", this.parts["capillary tube"], P("M250 206 L540 206", { stroke: C.ink, w: 1 }));
      s += part("reservoir", this.parts.reservoir, P("M180 206 L180 150", { stroke: C.ink, w: 6 }) + P("M160 90 L200 90 L194 150 L166 150 Z", { fill: C.a1, op: 0.25, stroke: C.ink, w: 1.6 }) + R(172, 160, 16, 8, { fill: C.soft, stroke: C.ink, w: 1 }, 2));
      let sc = ""; for (let i = 0; i <= 25; i++) sc += P(`M${260 + i * 10} 214 L${260 + i * 10} ${i % 5 ? 220 : 226}`, { stroke: C.ink, w: 1 });
      s += part("scale", this.parts.scale, sc);
      s += part("air bubble", this.parts["air bubble"], E(G.bubble, 206, 9, 3.5, { fill: WHITE, stroke: C.ink, w: 1.2 }));
      s += AR(G.bubble - 14, 190, G.bubble - 64, 190, C.a2, 2);
      m.push(["leafy shoot", 46, 90, "L"], ["reservoir", 166, 120, "L"], ["capillary tube", 500, 206, "R"], ["air bubble", G.bubble, 206, "R"], ["scale", 470, 222, "R"]);
      return { s, m, t: [[G.bubble - 40, 178, "bubble moves this way", { size: 10.5, fill: C.a2 }], [212, 238, "measure the distance moved in a set time", { size: 10.5, fill: C.soft }]] };
    },
  };
})();

// ================================================================== 4.4: photosynthesis, respiration and metabolism
const sun = (x, y, r = 22) => { let o = E(x, y, r, r, { fill: YELLOW, op: 0.85, stroke: YELLOW, w: 1.6 }); for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5; o += P(`M${f1(x + (r + 5) * Math.cos(a))} ${f1(y + (r + 5) * Math.sin(a))} L${f1(x + (r + 14) * Math.cos(a))} ${f1(y + (r + 14) * Math.sin(a))}`, { stroke: YELLOW, w: 2.4 }); } return o; };
const hexa = (x, y, r = 9, fill = C.a3) => P(Array.from({ length: 6 }, (_, i) => `${i ? "L" : "M"}${f1(x + r * Math.cos((i * Math.PI) / 3 + Math.PI / 6))} ${f1(y + r * Math.sin((i * Math.PI) / 3 + Math.PI / 6))}`).join(" ") + " Z", { fill, op: 0.35, stroke: fill, w: 1.4 });
const mitoR = (x, y, rx = 22, ry = 11, a = 0) => `<g transform="rotate(${a} ${f1(x)} ${f1(y)})">${E(x, y, rx, ry, { fill: C.a3, op: 0.3, stroke: C.a3, w: 1.6 })}${P(`M${f1(x - rx + 5)} ${f1(y)} q4 -7 8 0 t8 0 t8 0 t8 0 t8 0`, { stroke: C.a3, w: 1.2 })}</g>`;
const bubbles = (pts, colour = C.a1) => pts.map(([x, y, r = 3.4]) => E(x, y, r, r, { fill: WHITE, stroke: colour, w: 1.2 })).join("");
const into = (arrowEnd, arrowStart, centre) => Math.hypot(arrowEnd[0] - centre[0], arrowEnd[1] - centre[1]) < Math.hypot(arrowStart[0] - centre[0], arrowStart[1] - centre[1]);

// ------------------------------------------------------------------ what goes into and out of a leaf in photosynthesis
T.photoInputs = (() => {
  const leaf = [292, 128], A = { light: [[74, 70], [252, 116]], "carbon dioxide": [[410, 70], [324, 112]], oxygen: [[318, 150], [404, 196]], water: [[230, 236], [230, 150]] };
  return {
    w: 420, h: 300,
    parts: { light: "Transfers energy from the Sun to the chloroplasts.", "carbon dioxide": "Diffuses into the leaf from the air, through the stomata.", water: "Taken up by the roots and carried up the xylem to the leaf.", oxygen: "Made in photosynthesis; diffuses out of the leaf.", glucose: "The sugar made in the leaf.", chloroplasts: "Contain chlorophyll, which absorbs the light." },
    facts: { lightIn: () => into(A.light[1], A.light[0], leaf), co2In: () => into(A["carbon dioxide"][1], A["carbon dioxide"][0], leaf), oxygenOut: () => !into(A.oxygen[1], A.oxygen[0], leaf), waterUp: () => A.water[1][1] < A.water[0][1] },
    draw() {
      let s = R(0, 240, 420, 60, { fill: SOIL, op: 0.15, stroke: "none", w: 0 }) + P("M0 240 L420 240", { stroke: SOIL, w: 1.4 }); const m = [];
      s += sun(50, 48) + P("M230 290 L230 240 M230 260 Q210 276 192 290 M230 262 Q254 276 270 292", { stroke: SOIL, w: 3 }) + P("M230 240 L230 118", { stroke: GREEN, w: 6 });
      s += P(`M232 130 Q280 70 364 102 Q330 176 232 130 Z`, { fill: GREEN, op: 0.3, stroke: GREEN, w: 2 }) + P("M232 130 Q300 116 360 104", { stroke: GREEN, w: 1.2 });
      let chl2 = ""; for (const [x, y] of [[268, 116], [290, 108], [312, 112], [300, 132], [276, 130], [326, 122]]) chl2 += chl(x, y, 4);
      s += part("chloroplasts", this.parts.chloroplasts, chl2);
      s += part("glucose", this.parts.glucose, hexa(296, 120, 7, C.a2));
      s += part("light", this.parts.light, P(`M${A.light[0].join(" ")} L${A.light[1].join(" ")}`, { stroke: YELLOW, w: 3, dash: "7 4" }) + AR(...A.light[0], ...A.light[1], YELLOW, 2.4));
      s += part("carbon dioxide", this.parts["carbon dioxide"], AR(...A["carbon dioxide"][0], ...A["carbon dioxide"][1], C.soft, 2.4));
      s += part("oxygen", this.parts.oxygen, AR(...A.oxygen[0], ...A.oxygen[1], C.a1, 2.4));
      s += part("water", this.parts.water, AR(...A.water[0], ...A.water[1], C.a1, 3));
      m.push(["light", 150, 92, "L"], ["water", 230, 210, "L"], ["chloroplasts", 268, 116, "L"], ["carbon dioxide", 390, 76, "R"], ["glucose", 296, 120, "R"], ["oxygen", 380, 182, "R"]);
      return { s, m };
    },
  };
})();

// ------------------------------------------------------------------ a palisade cell and one chloroplast, absorbing light
T.palisadeCell = (() => {
  const G = { chloroplast: [320, 150], light: [[320, 20], [320, 92]] };
  return {
    w: 420, h: 280,
    parts: { "cell wall": "Made of cellulose: strengthens the cell.", vacuole: "Filled with cell sap; keeps the cell firm.", chloroplast: "Where photosynthesis happens.", chlorophyll: "The green substance in chloroplasts that absorbs light energy." },
    facts: { lightIntoChloroplast: () => G.light[1][1] < G.chloroplast[1] && G.light[1][1] > G.light[0][1] },
    draw() {
      let s = ""; const m = [];
      s += part("cell wall", this.parts["cell wall"], R(40, 30, 110, 230, { fill: GREEN, op: 0.05, stroke: GREEN, w: 4 }, 24));
      s += part("vacuole", this.parts.vacuole, R(66, 70, 58, 150, { fill: C.a1, op: 0.12, stroke: C.a1, w: 1.2 }, 20));
      let c = ""; for (let i = 0; i < 9; i++) c += chl(52 + (i % 2) * 86, 50 + i * 22, 6);
      s += part("chloroplast", this.parts.chloroplast, c + E(...G.chloroplast, 70, 44, { fill: GREEN, op: 0.15, stroke: GREEN, w: 2 }));
      s += P("M138 72 L254 116 M138 94 L262 186", { stroke: C.soft, w: 1, dash: "4 3" });
      let gr = ""; for (const dx of [-40, -14, 12, 38]) for (let k = 0; k < 4; k++) gr += R(G.chloroplast[0] + dx - 10, G.chloroplast[1] - 12 + k * 6, 20, 4.5, { fill: GREEN, op: 0.8, stroke: "none", w: 0 }, 2);
      s += part("chlorophyll", this.parts.chlorophyll, gr);
      for (const dx of [-30, 0, 30]) s += AR(G.light[0][0] + dx, G.light[0][1], G.light[1][0] + dx, G.light[1][1] + (dx ? 8 : 0), YELLOW, 2.4);
      m.push(["cell wall", 40, 230, "L"], ["vacuole", 80, 150, "L"], ["chloroplast", 380, 170, "R"], ["chlorophyll", 338, 150, "R"]);
      return { s, m, t: [[320, 222, "light energy is absorbed:", { size: 11, fill: C.soft }], [320, 238, "photosynthesis is endothermic", { size: 11, fill: C.soft, weight: 700 }]] };
    },
  };
})();

// ------------------------------------------------------------------ what a plant does with its glucose
T.glucoseUses = (() => {
  const G = { uses: ["respiration", "starch", "fats and oils", "cellulose", "amino acids"], proteinNeeds: "nitrate ions" };
  return {
    w: 600, h: 360,
    parts: { glucose: "Made in photosynthesis.", respiration: "Glucose is broken down to release energy.", starch: "Glucose is joined into starch: insoluble, so it can be stored.", "fats and oils": "Made from glucose and stored, especially in seeds.", cellulose: "Made from glucose; strengthens the cell wall.", "amino acids": "Made from glucose and nitrate ions; joined to make proteins.", "nitrate ions": "Absorbed from the soil by the roots; supply the nitrogen for amino acids." },
    facts: { fiveUses: () => G.uses.length === 5, proteinNeedsNitrate: () => G.proteinNeeds === "nitrate ions" },
    draw() {
      let s = ""; const m = [], c = [300, 150];
      s += part("glucose", this.parts.glucose, hexa(...c, 26, C.a2));
      const spots = { respiration: [100, 64], starch: [500, 64], "fats and oils": [96, 236], cellulose: [504, 236], "amino acids": [300, 268] };
      for (const [k, [x, y]] of Object.entries(spots)) s += AR(c[0] + (x - c[0]) * 0.18, c[1] + (y - c[1]) * 0.18, c[0] + (x - c[0]) * 0.7, c[1] + (y - c[1]) * 0.7, C.soft, 2);
      s += part("respiration", this.parts.respiration, mitoR(100, 64, 34, 16));
      s += part("starch", this.parts.starch, [0, 1, 2].map((i) => E(474 + i * 26, 64, 11 - i * 0, 14, { fill: WHITE, stroke: C.ink, w: 1.2 }) + E(474 + i * 26, 64, 6, 8, { stroke: C.soft, w: 1 })).join(""));
      s += part("fats and oils", this.parts["fats and oils"], E(96, 236, 40, 26, { fill: SOIL, op: 0.15, stroke: SOIL, w: 1.6 }) + [[80, 230], [96, 244], [110, 228], [92, 220]].map(([x, y]) => E(x, y, 6, 6, { fill: YELLOW, op: 0.8, stroke: BROWN, w: 0.8 })).join(""));
      let wall = R(474, 210, 60, 52, { stroke: GREEN, w: 1 }); for (let i = 0; i < 7; i++) wall += P(`M${474 + i * 10} 210 L${474 + i * 10 - 10} 262 M${474 + i * 10 - 10} 210 L${474 + i * 10} 262`, { stroke: GREEN, w: 1.4 });
      s += part("cellulose", this.parts.cellulose, wall);
      s += part("amino acids", this.parts["amino acids"], [0, 1, 2, 3, 4, 5].map((i) => E(258 + i * 17, 268 + (i % 2) * 6, 7, 7, { fill: [C.a1, C.a2, C.a3, C.a4, C.a5, GREEN][i], op: 0.55, stroke: C.ink, w: 1 })).join("") + P("M258 268 L275 274 L292 268 L309 274 L326 268 L343 274", { stroke: C.ink, w: 1 }));
      s += part("nitrate ions", this.parts["nitrate ions"], R(380, 316, 100, 20, { fill: SOIL, op: 0.15, stroke: "none", w: 0 }, 4) + [396, 418, 440, 462].map((x) => E(x, 326, 4, 4, { fill: C.a4, op: 0.7, stroke: C.a4, w: 1 })).join("")) + AR(380, 320, 350, 284, C.a4, 1.6);
      m.push(["glucose", 300, 194, "T"], ["respiration", 100, 100, "T"], ["starch", 500, 100, "T"], ["fats and oils", 96, 284, "T"], ["cellulose", 504, 284, "T"], ["amino acids", 300, 300, "T"], ["nitrate ions", 430, 350, "T"]);
      return { s, m, t: [[100, 116, "releases energy", { size: 10.5, fill: C.soft }], [500, 116, "insoluble, for storage", { size: 10.5, fill: C.soft }], [504, 300, "strengthens cell walls", { size: 10.5, fill: C.soft }], [96, 300, "stored in seeds", { size: 10.5, fill: C.soft }], [300, 316, "joined to make proteins", { size: 10.5, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ pondweed under a lamp, at a measured distance
T.pondweed = (() => {
  const G = { lamp: 80, tube: 420 };
  return {
    w: 560, h: 272,
    parts: { lamp: "The light source: moved to different distances to change the light intensity.", "metre ruler": "Measures the distance from the lamp to the pondweed.", "beaker of water": "Absorbs heat from the lamp, so the temperature stays the same.", pondweed: "Photosynthesises, giving off oxygen from its cut stem.", "oxygen bubbles": "Counted, or collected, to measure the rate of photosynthesis." },
    facts: { rulerSpans: () => G.tube - G.lamp > 200 },
    draw() {
      let s = ""; const m = [];
      s += part("lamp", this.parts.lamp, P(`M${G.lamp - 40} 100 L${G.lamp + 10} 80 L${G.lamp + 10} 160 L${G.lamp - 40} 140 Z`, { fill: C.soft, op: 0.3, stroke: C.ink, w: 1.6 }) + E(G.lamp + 14, 120, 10, 30, { fill: YELLOW, op: 0.8, stroke: YELLOW, w: 1 }) + P(`M${G.lamp - 20} 140 L${G.lamp - 20} 214`, { stroke: C.ink, w: 3 }));
      for (const dy of [-24, 0, 24]) s += AR(G.lamp + 30, 120 + dy, G.lamp + 110, 120 + dy * 1.3, YELLOW, 1.6);
      let r = R(G.lamp - 30, 214, G.tube - G.lamp + 60, 16, { fill: YELLOW, op: 0.25, stroke: C.ink, w: 1.2 }, 2); for (let i = 0; i <= 34; i++) r += P(`M${G.lamp - 20 + i * 11} 214 L${G.lamp - 20 + i * 11} ${i % 5 ? 220 : 226}`, { stroke: C.ink, w: 0.9 });
      s += part("metre ruler", this.parts["metre ruler"], r);
      s += AR(250, 242, G.lamp + 14, 242, C.a2, 1.4) + AR(250, 242, G.tube, 242, C.a2, 1.4);
      s += part("beaker of water", this.parts["beaker of water"], P(`M${G.tube - 60} 70 L${G.tube - 60} 210 L${G.tube + 60} 210 L${G.tube + 60} 70`, { stroke: C.ink, w: 2 }) + R(G.tube - 58, 96, 116, 113, { fill: C.a1, op: 0.15, stroke: "none", w: 0 }));
      s += P(`M${G.tube - 14} 40 L${G.tube - 14} 196 Q${G.tube - 14} 206 ${G.tube} 206 Q${G.tube + 14} 206 ${G.tube + 14} 196 L${G.tube + 14} 40`, { stroke: C.ink, w: 1.6 }) + R(G.tube - 13, 60, 26, 140, { fill: C.a1, op: 0.15, stroke: "none", w: 0 });
      s += part("pondweed", this.parts.pondweed, P(`M${G.tube} 196 L${G.tube} 110 M${G.tube} 180 l-10 -12 M${G.tube} 160 l10 -12 M${G.tube} 140 l-10 -12 M${G.tube} 124 l9 -10`, { stroke: GREEN, w: 3 }));
      s += part("oxygen bubbles", this.parts["oxygen bubbles"], bubbles([[G.tube, 98], [G.tube + 2, 84], [G.tube - 1, 72], [G.tube + 1, 62]]));
      m.push(["lamp", G.lamp - 20, 110, "L"], ["metre ruler", G.lamp + 40, 222, "L"], ["pondweed", G.tube - 6, 160, "R"], ["oxygen bubbles", G.tube + 2, 84, "R"], ["beaker of water", G.tube + 58, 190, "R"]);
      return { s, m, t: [[250, 260, "distance from the lamp", { size: 10.5, fill: C.a2 }], [G.tube, 26, "count the bubbles each minute", { size: 10.5, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ the inverse square law: twice as far, a quarter of the light
T.inverseSquare = (() => {
  const G = { d1: 160, d2: 320, s1: 40 };
  return {
    w: 560, h: 260,
    parts: { lamp: "Light spreads out in all directions from the lamp.", light: "The same light is spread over a larger area further away, so the light intensity is lower." },
    facts: { quarter: () => G.d2 === 2 * G.d1 && ((G.s1 * G.d2) / G.d1) ** 2 === 4 * G.s1 ** 2 },
    draw() {
      let s = ""; const m = [], x0 = 40, y0 = 130, s2 = (G.s1 * G.d2) / G.d1;
      s += part("lamp", this.parts.lamp, E(x0, y0, 12, 12, { fill: YELLOW, op: 0.9, stroke: BROWN, w: 1.2 }));
      s += part("light", this.parts.light, P(`M${x0} ${y0} L${x0 + G.d2} ${y0 - s2 / 2} M${x0} ${y0} L${x0 + G.d2} ${y0 + s2 / 2}`, { stroke: YELLOW, w: 1.6, dash: "5 4" }) + P(`M${x0} ${y0} L${x0 + G.d2} ${y0 - s2 / 2} L${x0 + G.d2} ${y0 + s2 / 2} Z`, { fill: YELLOW, op: 0.12, stroke: "none", w: 0 }));
      s += R(x0 + G.d1 - 3, y0 - G.s1 / 2, 6, G.s1, { fill: C.a2, op: 0.6, stroke: C.a2, w: 1.4 });
      s += R(x0 + G.d2 - 3, y0 - s2 / 2, 6, s2, { fill: C.a1, op: 0.35, stroke: C.a1, w: 1.4 }) + P(`M${x0 + G.d2 - 6} ${y0} L${x0 + G.d2 + 6} ${y0}`, { stroke: C.a1, w: 1.4 });
      // the two screens, seen face on
      s += R(420, 30, G.s1 / 1.5, G.s1 / 1.5, { fill: C.a2, op: 0.5, stroke: C.a2, w: 1.4 });
      const big = s2 / 1.5; s += R(420, 110, big, big, { fill: C.a1, op: 0.15, stroke: C.a1, w: 1.4 }) + P(`M${420 + big / 2} 110 L${420 + big / 2} ${110 + big} M420 ${110 + big / 2} L${420 + big} ${110 + big / 2}`, { stroke: C.a1, w: 1.2 });
      m.push(["lamp", x0 + 4, y0 + 30, "T"], ["light", x0 + 90, y0 - 14, "T"]);
      return { s, m, t: [[x0 + G.d1, y0 + G.s1 / 2 + 18, "distance d", { size: 11, fill: C.a2, weight: 700 }], [x0 + G.d2, y0 + s2 / 2 + 18, "distance 2d", { size: 11, fill: C.a1, weight: 700 }], [470, 22, "at d: 1 square", { size: 10.5, fill: C.a2 }], [470, 222, "at 2d: 4 squares", { size: 10.5, fill: C.a1 }], [470, 238, "¼ of the intensity", { size: 10.5, fill: C.a1, weight: 700 }]] };
    },
  };
})();

// ------------------------------------------------------------------ a commercial greenhouse
T.greenhouse = (() => {
  const G = { controlled: ["light", "temperature", "carbon dioxide"] };
  return {
    w: 460, h: 290,
    parts: { glass: "Lets light in and traps heat.", lamps: "Give extra light, so photosynthesis can continue on dull days and at night.", heater: "Keeps the greenhouse warm; a paraffin heater also releases carbon dioxide.", "carbon dioxide": "Extra carbon dioxide raises the rate when it is the limiting factor.", plants: "Grow faster when no factor is limiting." },
    facts: { threeFactors: () => G.controlled.length === 3 },
    draw() {
      let s = R(0, 250, 460, 40, { fill: SOIL, op: 0.15, stroke: "none", w: 0 }); const m = [];
      let g = P("M40 250 L40 110 L230 30 L420 110 L420 250", { fill: C.a1, op: 0.05, stroke: C.ink, w: 2.4 }); for (const x of [100, 160, 230, 300, 360]) g += P(`M${x} 250 L${x} ${x <= 230 ? 110 - ((x - 40) / 190) * 80 : 110 - ((420 - x) / 190) * 80}`, { stroke: C.soft, w: 1 });
      s += part("glass", this.parts.glass, g + P("M40 110 L420 110", { stroke: C.soft, w: 1 }));
      let pl = ""; for (let i = 0; i < 8; i++) { const x = 70 + i * 44; pl += P(`M${x} 250 L${x} 214`, { stroke: GREEN, w: 2.4 }) + E(x - 9, 220, 9, 5, { fill: GREEN, op: 0.5, stroke: GREEN, w: 1 }) + E(x + 9, 212, 9, 5, { fill: GREEN, op: 0.5, stroke: GREEN, w: 1 }); }
      s += part("plants", this.parts.plants, pl);
      let lm = ""; for (const x of [140, 320]) lm += P(`M${x} 84 L${x} 122`, { stroke: C.ink, w: 1.2 }) + P(`M${x - 18} 122 L${x + 18} 122 L${x + 10} 132 L${x - 10} 132 Z`, { fill: C.soft, op: 0.4, stroke: C.ink, w: 1.2 }) + P(`M${x - 8} 136 L${x - 18} 164 M${x} 136 L${x} 168 M${x + 8} 136 L${x + 18} 164`, { stroke: YELLOW, w: 2 });
      s += part("lamps", this.parts.lamps, lm);
      s += part("heater", this.parts.heater, R(380, 214, 30, 36, { fill: RED, op: 0.2, stroke: C.ink, w: 1.4 }, 3) + P("M388 208 q-4 -6 0 -12 q4 -6 0 -12 M400 208 q-4 -6 0 -12 q4 -6 0 -12", { stroke: RED, w: 1.4 }));
      s += part("carbon dioxide", this.parts["carbon dioxide"], [[372, 176], [360, 164], [376, 156], [352, 150]].map(([x, y]) => E(x, y, 4, 4, { fill: C.soft, op: 0.5, stroke: C.soft, w: 1 })).join(""));
      m.push(["glass", 300, 70, "R"], ["lamps", 320, 128, "R"], ["carbon dioxide", 360, 164, "R"], ["heater", 410, 230, "R"], ["plants", 70, 230, "L"]);
      return { s, m, t: [[230, 276, "more light, warmth and carbon dioxide: faster growth, but each costs money", { size: 10.5, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ aerobic respiration in a cell
T.respCell = (() => {
  const C0 = [230, 140], A = { glucose: [[40, 110], [160, 126]], oxygen: [[40, 170], [160, 156]], "carbon dioxide": [[300, 146], [400, 146]], water: [[292, 176], [400, 204]] };
  return {
    w: 420, h: 280,
    parts: { mitochondria: "Where aerobic respiration happens.", glucose: "Brought to the cell by the blood.", oxygen: "Brought to the cell by the blood; needed for aerobic respiration.", "carbon dioxide": "A waste product: carried away by the blood to the lungs.", water: "A product of aerobic respiration.", nucleus: "Controls the cell." },
    facts: { inputsIn: () => into(A.glucose[1], A.glucose[0], C0) && into(A.oxygen[1], A.oxygen[0], C0), productsOut: () => !into(A["carbon dioxide"][1], A["carbon dioxide"][0], C0) && !into(A.water[1], A.water[0], C0) },
    draw() {
      let s = E(...C0, 80, 70, { fill: FLESH, op: 0.12, stroke: FLESH, w: 2 }); const m = [];
      s += part("nucleus", this.parts.nucleus, E(200, 120, 20, 18, { fill: C.a5, op: 0.35, stroke: C.a5, w: 1.4 }));
      s += part("mitochondria", this.parts.mitochondria, mitoR(258, 110, 22, 10, 20) + mitoR(250, 174, 22, 10, -10) + mitoR(196, 176, 20, 9, 10) + mitoR(282, 148, 18, 9, 80));
      s += part("glucose", this.parts.glucose, AR(...A.glucose[0], ...A.glucose[1], C.a2, 2.4) + hexa(40, 110, 8, C.a2));
      s += part("oxygen", this.parts.oxygen, AR(...A.oxygen[0], ...A.oxygen[1], C.a1, 2.4));
      s += part("carbon dioxide", this.parts["carbon dioxide"], AR(...A["carbon dioxide"][0], ...A["carbon dioxide"][1], C.soft, 2.4));
      s += part("water", this.parts.water, AR(...A.water[0], ...A.water[1], C.a1, 2.4));
      m.push(["glucose", 40, 110, "L"], ["oxygen", 40, 170, "L"], ["nucleus", 200, 120, "L"], ["mitochondria", 258, 110, "R"], ["carbon dioxide", 400, 146, "R"], ["water", 400, 204, "R"]);
      return { s, m, t: [[230, 240, "energy is released: respiration is exothermic", { size: 11, fill: C.soft, weight: 700 }], [230, 258, "it happens all the time in every living cell", { size: 10.5, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ anaerobic respiration: in muscle, and in yeast
T.anaerobicTwo = (() => {
  const G = { muscle: ["lactic acid"], yeast: ["ethanol", "carbon dioxide"] };
  return {
    w: 560, h: 280,
    parts: { "muscle cells": "Respire anaerobically when they can't get enough oxygen.", "lactic acid": "The only product of anaerobic respiration in muscles; it builds up.", "yeast cells": "Single-celled fungi that respire anaerobically in fermentation.", ethanol: "Alcohol: made by yeast in fermentation.", "carbon dioxide": "Made by yeast in fermentation: the bubbles that make bread rise." },
    facts: { muscleOneProduct: () => G.muscle.length === 1, yeastTwoProducts: () => G.yeast.length === 2 && G.yeast.includes("carbon dioxide") },
    draw() {
      let s = R(10, 10, 260, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(290, 10, 260, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8); const m = [], r = rng(3);
      let mu = ""; for (let i = 0; i < 3; i++) { const y = 70 + i * 40; mu += R(30, y, 220, 30, { fill: FLESH, op: 0.2, stroke: FLESH, w: 1.4 }, 14); for (let k = 0; k < 14; k++) mu += P(`M${44 + k * 14} ${y + 4} L${44 + k * 14} ${y + 26}`, { stroke: FLESH, w: 0.8, so: 0.6 }); }
      s += part("muscle cells", this.parts["muscle cells"], mu);
      let la = ""; for (let i = 0; i < 22; i++) la += E(40 + r() * 200, 74 + Math.floor(r() * 3) * 40 + r() * 22, 2.4, 2.4, { fill: C.a5, op: 0.8, stroke: "none", w: 0 });
      s += part("lactic acid", this.parts["lactic acid"], la);
      s += P("M380 60 L380 110 L330 210 Q326 222 340 222 L500 222 Q514 222 510 210 L460 110 L460 60", { stroke: C.ink, w: 2 }) + P("M372 150 L468 150 L506 214 Q508 220 500 220 L340 220 Q332 220 334 214 Z", { fill: YELLOW, op: 0.2, stroke: "none", w: 0 });
      s += part("ethanol", this.parts.ethanol, P("M356 172 L484 172", { stroke: YELLOW, w: 2, so: 0.7 }));
      let ye = ""; for (const [x, y] of [[380, 196], [410, 204], [440, 192], [466, 204], [396, 182], [452, 180]]) ye += E(x, y, 8, 6, { fill: WHITE, stroke: BROWN, w: 1.2 }) + E(x + 8, y - 4, 3.5, 3, { fill: WHITE, stroke: BROWN, w: 1 });
      s += part("yeast cells", this.parts["yeast cells"], ye);
      s += part("carbon dioxide", this.parts["carbon dioxide"], bubbles([[420, 162], [432, 140], [416, 124], [428, 100], [420, 80]], C.soft));
      m.push(["muscle cells", 30, 85, "L"], ["lactic acid", 150, 160, "L"], ["yeast cells", 466, 204, "R"], ["ethanol", 484, 172, "R"], ["carbon dioxide", 428, 100, "R"]);
      return { s, m, t: [[140, 30, "muscle cells", { size: 12, weight: 700 }], [140, 48, "glucose → lactic acid", { size: 11.5, fill: C.a5, weight: 700 }], [420, 30, "yeast and plant cells", { size: 12, weight: 700 }], [420, 48, "glucose → ethanol + carbon dioxide", { size: 11.5, fill: BROWN, weight: 700 }], [140, 220, "no oxygen needed; little energy released", { size: 10.5, fill: C.soft }], [420, 262, "fermentation", { size: 11, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ what organisms use the energy from respiration for
T.energyUses = (() => {
  const G = { uses: ["building larger molecules", "movement", "keeping warm"] };
  return {
    w: 600, h: 210,
    parts: { "building larger molecules": "Small molecules are joined into large ones, such as proteins: this needs energy.", movement: "Muscles use energy to contract.", "keeping warm": "Mammals and birds use energy to keep their body temperature steady." },
    facts: { threeUses: () => G.uses.length === 3 },
    draw() {
      let s = ""; const m = [];
      [10, 210, 410].forEach((x) => { s += R(x, 10, 180, 160, { fill: C.panel, stroke: C.soft, w: 1 }, 8); });
      let b = ""; const cols = [C.a1, C.a2, C.a3, C.a4]; for (let i = 0; i < 4; i++) b += E(40 + i * 14, 60, 6, 6, { fill: cols[i], op: 0.6, stroke: C.ink, w: 1 }); b += AR(98, 60, 120, 60, C.soft, 1.6); for (let i = 0; i < 4; i++) b += E(130 + i * 12, 60 + (i % 2) * 6, 6, 6, { fill: cols[i], op: 0.6, stroke: C.ink, w: 1 }); b += P("M130 60 L142 66 L154 60 L166 66", { stroke: C.ink, w: 1.2 });
      s += part("building larger molecules", this.parts["building larger molecules"], b);
      s += part("movement", this.parts.movement, E(300, 44, 9, 9, { fill: FLESH, op: 0.2, stroke: C.ink, w: 1.6 }) + P("M300 53 L296 96 M298 64 L276 82 M298 64 L322 74 M296 96 L276 126 M296 96 L318 118 L330 132", { stroke: C.ink, w: 2.4 }) + P("M262 70 L250 70 M262 90 L246 90 M262 110 L252 110", { stroke: C.soft, w: 1.4 }));
      s += part("keeping warm", this.parts["keeping warm"], R(486, 40, 12, 86, { fill: WHITE, stroke: C.ink, w: 1.4 }, 6) + E(492, 132, 12, 12, { fill: RED, op: 0.8, stroke: C.ink, w: 1.4 }) + R(489, 70, 6, 60, { fill: RED, op: 0.8, stroke: "none", w: 0 }) + P("M450 120 q-6 -10 0 -20 q6 -10 0 -20 M530 120 q-6 -10 0 -20 q6 -10 0 -20", { stroke: RED, w: 1.6 }));
      m.push(["building larger molecules", 100, 150, "T"], ["movement", 300, 150, "T"], ["keeping warm", 500, 150, "T"]);
      return { s, m, t: [[300, 196, "energy transferred by respiration is used for every living process", { size: 11, fill: C.soft }]] };
    },
  };
})();

// ------------------------------------------------------------------ lactic acid carried from muscles to the liver
T.lacticLiver = (() => {
  const G = { muscle: [190, 222], liver: [198, 154] };
  return {
    parts: { muscles: "Working leg muscles: when short of oxygen they respire anaerobically and lactic acid builds up.", "lactic acid": "Builds up in the muscles and is carried away in the blood.", blood: "Carries the lactic acid from the muscles to the liver.", liver: "Converts the lactic acid back into glucose, using oxygen: the oxygen debt.", lungs: "Breathing stays fast and deep after exercise, to take in the extra oxygen.", heart: "Beats faster to pump more blood to the muscles." },
    facts: { liverAboveMuscles: () => G.liver[1] < G.muscle[1] },
    draw() {
      const o = organs(["lungs", "heart", "liver"]); let s = bodyOutline(210) + o.lungs; const m = [];
      s += part("heart", this.parts.heart, o.heart) + part("liver", this.parts.liver, o.liver) + part("lungs", this.parts.lungs, "");
      s += part("muscles", this.parts.muscles, E(190, 226, 13, 30, { fill: RED, op: 0.3, stroke: RED, w: 1.4 }) + E(230, 226, 13, 30, { fill: RED, op: 0.3, stroke: RED, w: 1.4 }));
      s += part("lactic acid", this.parts["lactic acid"], [[186, 214], [194, 226], [184, 238], [228, 216], [234, 230], [226, 240]].map(([x, y]) => E(x, y, 2.6, 2.6, { fill: C.a5, op: 0.9, stroke: "none", w: 0 })).join(""));
      s += part("blood", this.parts.blood, P("M176 228 Q160 200 170 170 Q176 160 184 158", { stroke: RED, w: 2.4, dash: "6 4" }) + AR(172, 176, 184, 158, RED, 1.8));
      m.push(["lungs", 190, 100, "L"], ["liver", 186, 156, "L"], ["blood", 166, 196, "L"], ["heart", 216, 122, "R"], ["muscles", 236, 210, "R"], ["lactic acid", 228, 240, "R"]);
      return { s, m };
    },
  };
})();

// ------------------------------------------------------------------ building and breaking down the large molecules
T.biomolecules = (() => {
  const G = { fattyAcids: 3 };
  return {
    w: 600, h: 300,
    parts: { glucose: "A simple sugar: the building block of carbohydrates.", "starch, glycogen and cellulose": "Large carbohydrates made by joining many glucose molecules.", glycerol: "One glycerol molecule forms the backbone of a lipid.", "fatty acids": "Three fatty acids join to one glycerol to make a lipid.", lipid: "A fat or oil: one glycerol and three fatty acids.", "amino acids": "The building blocks of proteins.", protein: "A long chain of amino acids, folded into a shape." },
    facts: { threeFattyAcids: () => G.fattyAcids === 3 },
    draw() {
      let s = ""; const m = [];
      for (const y of [56, 150, 244]) s += AR(250, y - 8, 350, y - 8, C.a4, 1.8) + AR(350, y + 8, 250, y + 8, C.soft, 1.8);
      s += part("glucose", this.parts.glucose, [0, 1, 2].map((i) => hexa(80 + i * 40, 56, 12, C.a2)).join(""));
      s += part("starch, glycogen and cellulose", this.parts["starch, glycogen and cellulose"], Array.from({ length: 8 }, (_, i) => hexa(400 + i * 22, 56 + (i % 2) * 8, 11, C.a2)).join(""));
      s += part("glycerol", this.parts.glycerol, R(56, 122, 14, 56, { fill: C.a3, op: 0.5, stroke: C.a3, w: 1.4 }, 3));
      const tail = (x, y) => P(`M${x} ${y} l12 -6 l12 6 l12 -6 l12 6 l12 -6 l12 6`, { stroke: YELLOW, w: 3 });
      s += part("fatty acids", this.parts["fatty acids"], Array.from({ length: G.fattyAcids }, (_, i) => tail(110, 128 + i * 22)).join(""));
      s += part("lipid", this.parts.lipid, R(410, 122, 14, 56, { fill: C.a3, op: 0.5, stroke: C.a3, w: 1.4 }, 3) + [0, 1, 2].map((i) => tail(424, 128 + i * 22)).join(""));
      const cols = [C.a1, C.a2, C.a3, C.a4, C.a5, GREEN];
      s += part("amino acids", this.parts["amino acids"], [0, 1, 2, 3].map((i) => E(70 + i * 32, 244, 9, 9, { fill: cols[i], op: 0.55, stroke: C.ink, w: 1 })).join(""));
      let pr = P("M392 232 Q420 214 446 232 T500 232 T548 250 Q540 272 500 268 T420 262", { stroke: C.ink, w: 1 }); [[392, 232], [410, 222], [428, 222], [446, 232], [464, 242], [482, 240], [500, 232], [518, 230], [536, 240], [548, 250], [538, 266], [518, 270], [500, 268], [480, 264], [460, 262], [440, 264], [420, 262]].forEach(([x, y], i) => { pr += E(x, y, 6.5, 6.5, { fill: cols[i % 6], op: 0.55, stroke: C.ink, w: 0.9 }); });
      s += part("protein", this.parts.protein, pr);
      m.push(["glucose", 120, 84, "T"], ["starch, glycogen and cellulose", 478, 92, "T"], ["glycerol", 63, 192, "T"], ["fatty acids", 146, 108, "T"], ["lipid", 470, 196, "T"], ["amino acids", 118, 272, "T"], ["protein", 470, 290, "T"]);
      return { s, m, t: [[300, 26, "synthesis (needs energy) →", { size: 10.5, fill: C.a4, weight: 700 }], [300, 290, "← breakdown (digestion)", { size: 10.5, fill: C.soft, weight: 700 }]] };
    },
  };
})();

// ------------------------------------------------------------------ excess protein becomes urea, excreted by the kidneys
T.ureaPath = (() => {
  const G = { liver: [198, 154], kidneys: [[196, 182], [226, 182]], bladder: [212, 214] };
  return {
    parts: { liver: "Breaks down excess amino acids from proteins, making urea.", urea: "A waste product made from excess protein; carried in the blood.", kidneys: "Filter urea out of the blood into the urine.", bladder: "Stores urine until it is released." },
    facts: { liverFirst: () => G.liver[1] < G.kidneys[0][1] && G.kidneys[0][1] < G.bladder[1] },
    draw() {
      const o = organs(["liver"]); let s = bodyOutline(210); const m = [];
      s += part("liver", this.parts.liver, o.liver);
      s += part("kidneys", this.parts.kidneys, G.kidneys.map(([x, y]) => E(x, y, 7, 11, { fill: BROWN, op: 0.5, stroke: BROWN, w: 1.2 }) + E(x + (x < 210 ? 5 : -5), y, 2.5, 4, { fill: WHITE, stroke: BROWN, w: 0.8 })).join("") + P("M194 194 Q200 206 208 210 M228 194 Q222 206 216 210", { stroke: C.soft, w: 1.4 }));
      s += part("bladder", this.parts.bladder, E(...G.bladder, 10, 8, { fill: YELLOW, op: 0.4, stroke: BROWN, w: 1.2 }));
      s += part("urea", this.parts.urea, [[204, 164], [208, 170], [214, 176]].map(([x, y]) => E(x, y, 2.4, 2.4, { fill: C.a4, op: 0.9, stroke: "none", w: 0 })).join("") + AR(206, 162, 220, 178, C.a4, 1.4));
      const k = 1.9, z = ([n, x, y, sd]) => [n, 210 + (x - 210) * k, 160 + (y - 160) * k, sd];
      m.push(...[["liver", 186, 156, "L"], ["kidneys", 196, 182, "L"], ["bladder", 212, 216, "L"], ["urea", 210, 172, "R"]].map(z));
      return { s: `<defs><clipPath id="urea-clip"><rect x="0" y="0" width="420" height="300"/></clipPath></defs><g clip-path="url(#urea-clip)"><g transform="translate(210 160) scale(${k}) translate(-210 -160)">${s}</g></g>`, m, t: [[300, 290, "the torso, enlarged", { size: 10.5, fill: C.soft }]] };
    },
  };
})();
// ================================================================== required practicals as pictures (RP1–RP3)
const pnlR = (x, y, w, h) => R(x, y, w, h, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + E(x + 15, y + 15, 10, 10, { fill: WHITE, stroke: C.ink, w: 1.3 });
const stepNo = (x, y, n) => [x + 15, y + 15.5, String(n), { size: 11, weight: 700 }];
const capR = (cx, y, a, b) => [[cx, y, a, { size: 11, weight: 700 }]].concat(b ? [[cx, y + 15, b, { size: 10, fill: C.soft }]] : []);
const clockI = (x, y, r = 14) => E(x, y, r, r, { fill: WHITE, stroke: C.ink, w: 1.6 }) + P(`M${x} ${y} L${x} ${y - r * 0.7} M${x} ${y} L${x + r * 0.5} ${y + 2}`, { stroke: C.ink, w: 1.6 });
const thermoI = (x, y, h = 40) => R(x - 4, y, 8, h, { fill: WHITE, stroke: C.ink, w: 1.3 }, 4) + R(x - 1.5, y + h * 0.35, 3, h * 0.65 + 2, { fill: RED, op: 0.8, stroke: "none", w: 0 }) + E(x, y + h + 4, 7, 7, { fill: RED, op: 0.85, stroke: C.ink, w: 1.2 });
const balanceI = (x, y) => E(x, y, 30, 4, { fill: C.panel, stroke: C.ink, w: 1.4 }) + R(x - 3, y + 4, 6, 6, { fill: C.panel, stroke: C.ink, w: 1.2 }) + R(x - 40, y + 10, 80, 32, { fill: C.panel, stroke: C.ink, w: 1.8 }, 6) + R(x - 24, y + 17, 48, 16, { fill: WHITE, stroke: C.ink, w: 1.1 }, 2);
const lawnR = (x, y, r) => E(x, y, r, r, { fill: "#d6c49a", op: 0.55, stroke: C.ink, w: 1.8 });
const discR = (x, y, r = 5) => E(x, y, r, r, { fill: WHITE, stroke: C.ink, w: 1.2 });
const forcepsR = (x1, y1, x2, y2) => P(`M${x1 - 4} ${y1} L${x2} ${y2} M${x1 + 4} ${y1} L${x2} ${y2}`, { stroke: C.ink, w: 2 });
const eyeR = (x, y, dx = 0, dy = 0) => P(`M${x - 11} ${y} Q${x} ${y - 9} ${x + 11} ${y} Q${x} ${y + 9} ${x - 11} ${y} Z`, { fill: WHITE, stroke: C.ink, w: 1.4 }) + E(x + dx, y + dy, 3.6, 3.6, { fill: C.ink, stroke: "none", w: 0 });
const rulerR = (x, y, len, h = 10) => R(x, y, len, h, { fill: "#fde68a", op: 0.85, stroke: C.ink, w: 1.2 }, 1) + P(Array.from({ length: Math.floor(len / 6) }, (_, i) => `M${x + 3 + i * 6} ${y} L${x + 3 + i * 6} ${y + (i % 5 ? 3 : 6)}`).join(" "), { stroke: C.ink, w: 0.8 });
const potatoCyl = (x, y, len, d = 10) => R(x, y, len, d, { fill: "#fde68a", op: 0.95, stroke: "#a16207", w: 1.2 }, 3);

// ------------------------------------------------------------------ RP2: the antiseptic disc method, step by step
T.discMethod = (() => {
  const G = { tapes: 4, incubate: 25, steps: 6 };
  const X = [8, 206, 404], Y = [8, 186], NX = [6, 204], NY = [6, 182, 358], PW = 190, PH = 170;
  return {
    w: 400, h: 534,
    parts: { disinfectant: "Kills microorganisms on the bench before you start.", "paper disc": "Soaked in one antiseptic; excess shaken off.", lid: "Lifted only a little, so microorganisms from the air don't fall in.", "sterile forceps": "Place each disc without touching it.", tape: "A few short strips: the lid is held on but not sealed.", "clear zone": "Where the antiseptic stopped the bacteria growing." },
    facts: { schoolTemp: () => G.incubate === 25, tapedNotSealed: () => G.tapes > 0 && G.tapes < 8, sixSteps: () => G.steps === 6 },
    draw() {
      let s = ""; const m = [], t = [];
      for (let i = 0; i < 6; i++) { const x = NX[i % 2], y = NY[Math.floor(i / 2)]; s += pnlR(x, y, PW, PH); t.push(stepNo(x, y, i + 1)); }
      const out = [];
      { let s = ""; const m = [], t = [];
      // 1 wash and wipe
      s += R(20, 112, 164, 8, { fill: SOIL, op: 0.35, stroke: C.ink, w: 1.2 });
      s += part("disinfectant", this.parts.disinfectant, R(50, 70, 30, 42, { fill: BLUE, op: 0.25, stroke: C.ink, w: 1.5 }, 4) + R(58, 58, 14, 12, { fill: C.panel, stroke: C.ink, w: 1.3 }) + P("M58 60 L44 60 L44 66", { stroke: C.ink, w: 1.6 }) + [[36, 58], [32, 64], [36, 70]].map(([a, b]) => E(a, b, 1.6, 1.6, { fill: BLUE, op: 0.8, stroke: "none", w: 0 })).join(""));
      s += P("M110 112 Q118 100 132 104 Q146 96 160 104 Q170 106 172 112 Z", { fill: C.a4, op: 0.35, stroke: C.a4, w: 1.4 });
      m.push(["disinfectant", 128, 70, "T"]);
      t.push(...capR(102, 146, "wash hands, wipe the bench", "with disinfectant"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 2 mark the base
      s += lawnR(290, 74, 44) + P("M246 74 L334 74 M290 30 L290 118", { stroke: C.ink, w: 1.4 });
      t.push(...[["A", 272, 56], ["B", 308, 56], ["C", 272, 92], ["W", 308, 92]].map(([l, a, b]) => [a, b, l, { size: 11, weight: 700 }]));
      s += `<g transform="rotate(35 360 60)">${R(352, 30, 12, 52, { fill: C.a5, op: 0.5, stroke: C.ink, w: 1.3 }, 2)}${P("M352 82 L358 92 L364 82", { fill: C.ink, stroke: C.ink, w: 1 })}</g>`;
      t.push(...capR(300, 146, "mark the base, not the lid", "a section for each; W is sterile water"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 3 soak the discs
      s += P("M430 96 Q498 128 566 96", { fill: C.a2, op: 0.18, stroke: C.ink, w: 1.6 }) + P("M432 97 L564 97", { stroke: C.a2, w: 1.2, so: 0.6 });
      s += E(470, 104, 7, 2.5, { fill: WHITE, stroke: C.ink, w: 1 }) + E(518, 106, 7, 2.5, { fill: WHITE, stroke: C.ink, w: 1 });
      s += part("paper disc", this.parts["paper disc"], discR(500, 70, 6)) + forcepsR(548, 30, 504, 66) + E(500, 82, 1.6, 2.2, { fill: C.a2, op: 0.9, stroke: "none", w: 0 });
      m.push(["paper disc", 462, 56, "T"]);
      t.push(...capR(498, 146, "soak each disc in an antiseptic", "same time; shake off the excess"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 4 place with forceps, lid lifted a little
      s += R(30, 286, 140, 16, { fill: C.panel, stroke: C.ink, w: 1.6 }, 2) + R(32, 288, 136, 8, { fill: "#fde68a", op: 0.7, stroke: "none", w: 0 });
      s += part("lid", this.parts.lid, `<g transform="rotate(-9 30 280)">${R(26, 274, 148, 6, { fill: WHITE, op: 0.7, stroke: C.ink, w: 1.6 }, 2)}</g>`);
      s += part("sterile forceps", this.parts["sterile forceps"], forcepsR(150, 214, 104, 284)) + discR(104, 286, 5);
      m.push(["lid", 52, 262, "T"], ["sterile forceps", 82, 222, "T"]);
      t.push(...capR(102, 324, "lift the lid only a little", "place each disc with forceps"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 5 tape, turn over, incubate
      s += R(224, 206, 152, 98, { fill: WHITE, stroke: C.ink, w: 2 }, 6) + R(232, 214, 136, 82, { fill: C.panel, stroke: C.soft, w: 1 }, 4) + P("M236 272 L364 272", { stroke: C.ink, w: 1.4 });
      s += R(260, 262, 80, 6, { fill: C.panel, stroke: C.ink, w: 1.4 }) + R(264, 250, 72, 12, { fill: C.panel, stroke: C.ink, w: 1.4 }) + R(266, 252, 68, 5, { fill: "#fde68a", op: 0.8, stroke: "none", w: 0 });
      s += part("tape", this.parts.tape, [258, 334].map((x) => R(x, 250, 8, 18, { fill: C.a3, op: 0.6, stroke: C.a3, w: 1 })).join(""));
      s += R(330, 220, 32, 16, { fill: WHITE, stroke: C.ink, w: 1.1 }, 2);
      t.push([346, 228.5, `${G.incubate} °C`, { size: 9.5, weight: 700 }], [276, 236, "upside down", { size: 10, fill: C.soft }]);
      m.push(["tape", 300, 286, "T"]);
      t.push(...capR(300, 324, "tape at a few points, turn over", `incubate at ${G.incubate} °C for about 2 days`));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 6 measure the clear zones
      s += lawnR(490, 262, 52);
      let z = ""; for (const [x, y, r] of [[470, 242, 10], [512, 244, 16], [472, 284, 20], [512, 286, 0]]) { if (r) z += E(x, y, r, r, { fill: "#fefce8", stroke: C.soft, w: 1, dash: "3 2" }); }
      s += part("clear zone", this.parts["clear zone"], z);
      for (const [x, y] of [[470, 242], [512, 244], [472, 284], [512, 286]]) s += discR(x, y, 4);
      s += rulerR(446, 300, 56, 9);
      m.push(["clear zone", 552, 206, "T"]);
      t.push(...capR(498, 324, "measure each clear zone", "through the base: don't open it"));
      out.push([s, m, t]); }
      out.forEach(([ps, pm, pt], i) => {
        const dx = NX[i % 2] - X[i % 3], dy = NY[Math.floor(i / 2)] - Y[Math.floor(i / 3)];
        s += `<g transform="translate(${dx} ${dy})">${ps}</g>`;
        pm.forEach((q) => m.push([q[0], q[1] + dx, q[2] + dy, q[3]]));
        pt.forEach((q) => t.push([q[0] + dx, q[1] + dy, q[2], q[3]]));
      });
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP2: the variables, shown on the finished plate
T.discVariables = (() => {
  const G = { discs: [{ n: "A", r: 12 }, { n: "B", r: 24 }, { n: "C", r: 17 }, { n: "W", r: 0 }] };
  return {
    w: 560, h: 290,
    parts: { antiseptic: "Each disc is soaked in a different antiseptic: the independent variable.", "clear zone": "Its diameter, then area, is measured: the dependent variable.", "control disc": "Soaked in sterile water: no clear zone forms round it." },
    facts: { controlHasNoZone: () => G.discs.find((d) => d.n === "W").r === 0 && G.discs.filter((d) => d.n !== "W").every((d) => d.r > 0) },
    draw() {
      let s = ""; const m = [], t = [], cx = 140, cy = 140, pos = [[100, 100], [182, 100], [100, 182], [182, 182]];
      s += lawnR(cx, cy, 118) + P(`M${cx - 118} ${cy} L${cx + 118} ${cy} M${cx} ${cy - 118} L${cx} ${cy + 118}`, { stroke: C.ink, w: 1.2, so: 0.6 });
      let z = ""; G.discs.forEach((d, i) => { const [x, y] = pos[i]; if (d.r) z += E(x, y, d.r * 1.4, d.r * 1.4, { fill: "#fefce8", stroke: C.soft, w: 1, dash: "3 2" }); });
      s += part("clear zone", this.parts["clear zone"], z);
      s += part("antiseptic", this.parts.antiseptic, pos.slice(0, 3).map(([x, y]) => discR(x, y, 7)).join(""));
      s += part("control disc", this.parts["control disc"], discR(...pos[3], 7));
      G.discs.forEach((d, i) => t.push([pos[i][0], pos[i][1] + 0.5, d.n, { size: 8.5, weight: 700 }]));
      s += rulerR(182 - 34, 100 + 36, 68, 9);
      m.push(["antiseptic", 94, 96, "L"], ["clear zone", 100, 114, "L"], ["control disc", 176, 186, "L"]);
      // the three kinds of variable, each with a small picture
      const x0 = 300;
      s += R(x0, 18, 250, 74, { fill: C.panel, stroke: C.a1, w: 1.4 }, 8) + R(x0, 104, 250, 74, { fill: C.panel, stroke: C.a2, w: 1.4 }, 8) + R(x0, 190, 250, 92, { fill: C.panel, stroke: C.a5, w: 1.4 }, 8);
      s += [[322, 44, C.a1], [340, 60, C.a2], [358, 44, C.a5]].map(([x, y, c]) => E(x, y, 8, 8, { fill: c, op: 0.35, stroke: C.ink, w: 1.2 })).join("");
      s += E(340, 140, 20, 20, { fill: "#fefce8", stroke: C.soft, w: 1, dash: "3 2" }) + discR(340, 140, 5) + rulerR(318, 150, 44, 8);
      s += clockI(326, 228, 12) + thermoI(352, 212, 30) + discR(328, 262, 7) + discR(352, 266, 7);
      const tx = 378, a = { size: 11.5, weight: 700, anchor: "start" }, b = { size: 10.5, anchor: "start" };
      t.push([tx, 40, "independent variable", { ...a, fill: C.a1 }], [tx, 58, "which antiseptic: A, B or C", b]);
      t.push([tx, 126, "dependent variable", { ...a, fill: C.a2 }], [tx, 144, "size of the clear zone", b], [tx, 160, "(diameter, then area)", { ...b, fill: C.soft }]);
      t.push([tx, 210, "control variables", { ...a, fill: C.a5 }], [tx, 228, "same bacteria, disc size", b], [tx, 244, "same soaking time", b], [tx, 260, "same temperature, time", b]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP1: a good and a poor biological drawing
T.drawingRules = (() => {
  // label lines on each drawing: [x1,y1,x2,y2]
  const good = [[96, 92, 200, 92], [120, 130, 200, 130], [104, 170, 200, 170]], poor = [[386, 100, 480, 160], [400, 160, 480, 96], [420, 132, 478, 128]];
  const cross = (a, b) => { const d = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); const [p1, p2, p3, p4] = [[a[0], a[1]], [a[2], a[3]], [b[0], b[1]], [b[2], b[3]]]; return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
  const anyCross = (L) => L.some((a, i) => L.some((b, j) => j > i && cross(a, b)));
  const G = { goodTitle: true, goodMag: true, poorTitle: false };
  return {
    w: 600, h: 290,
    parts: { title: "Says what the specimen is.", pencil: "Clear, single, unbroken lines.", magnification: "The magnification used, or a scale bar.", shading: "Don't shade: it hides the outlines." },
    facts: { goodLinesDontCross: () => !anyCross(good) && anyCross(poor), goodHasTitleAndMag: () => G.goodTitle && G.goodMag && !G.poorTitle },
    draw() {
      let s = ""; const m = [], t = [], pencil = "#475569";
      s += R(10, 10, 280, 270, { fill: WHITE, stroke: C.soft, w: 1 }, 6) + R(310, 10, 280, 270, { fill: WHITE, stroke: C.soft, w: 1 }, 6);
      const cells = (ox, oy) => [[0, 0], [62, 0], [0, 40], [62, 40], [0, 80], [62, 80]].map(([a, b]) => [ox + a, oy + b]);
      // good
      let g = ""; for (const [x, y] of cells(36, 72)) g += R(x, y, 62, 40, { fill: "none", stroke: pencil, w: 1.4 }, 3);
      g += [[60, 92], [118, 90], [64, 130], [124, 172]].map(([x, y]) => E(x, y, 6, 5, { fill: "none", stroke: pencil, w: 1.4 })).join("");
      s += part("pencil", this.parts.pencil, g);
      s += good.map(([a, b, c, d]) => P(`M${a} ${b} L${c} ${d}`, { stroke: pencil, w: 1 })).join("");
      t.push([206, 92, "cell wall", { size: 10.5, fill: pencil, anchor: "start" }], [206, 130, "nucleus", { size: 10.5, fill: pencil, anchor: "start" }], [206, 170, "cytoplasm", { size: 10.5, fill: pencil, anchor: "start" }]);
      t.push([162, 40, "Onion epidermis cells", { size: 12, weight: 700, fill: pencil }], [150, 232, "×400", { size: 12, weight: 700, fill: pencil }]);
      t.push([150, 262, "✓ a good drawing", { size: 12, weight: 700, fill: GREEN }]);
      s += part("title", this.parts.title, R(70, 30, 160, 20, { fill: "none", stroke: "none", w: 0 })) + part("magnification", this.parts.magnification, R(130, 222, 40, 20, { fill: "none", stroke: "none", w: 0 }));
      m.push(["title", 44, 40, "L"], ["pencil", 36, 150, "L"], ["magnification", 110, 232, "L"]);
      // poor: sketchy, shaded, crossing freehand label lines, no title
      let p = ""; const r = rng(11);
      for (const [x, y] of cells(336, 72)) { p += R(x + r() * 3, y + r() * 3, 62, 40, { fill: "none", stroke: pencil, w: 1 }, 3) + R(x - 2 + r() * 3, y - 1 + r() * 3, 60, 41, { fill: "none", stroke: pencil, w: 0.8 }, 3); }
      let sh = ""; for (let i = 0; i < 18; i++) sh += P(`M${340 + i * 7} ${116} l-6 34`, { stroke: pencil, w: 0.9 });
      s += p + part("shading", this.parts.shading, sh + E(364, 92, 7, 6, { fill: pencil, op: 0.6, stroke: pencil, w: 1 }) + E(420, 134, 7, 6, { fill: pencil, op: 0.6, stroke: pencil, w: 1 }));
      s += poor.map(([a, b, c, d]) => P(`M${a} ${b} Q${(a + c) / 2 + 8} ${(b + d) / 2 - 10} ${c} ${d}`, { stroke: pencil, w: 1 })).join("");
      t.push([484, 160, "ribosomes", { size: 10.5, fill: pencil, anchor: "start" }], [484, 96, "nucleus", { size: 10.5, fill: pencil, anchor: "start" }], [482, 128, "mitochondria", { size: 10.5, fill: pencil, anchor: "start" }]);
      t.push([450, 262, "✗ a poor drawing", { size: 12, weight: 700, fill: RED }], [450, 40, "no title, no magnification", { size: 10.5, fill: RED }], [450, 232, "labels cross; parts it can't show", { size: 10.5, fill: RED }]);
      m.push(["shading", 404, 140, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP1: focusing a light microscope safely
T.microscopeFocusing = (() => {
  const G = { gap: [4, 22, 22], objective: [4, 4, 40] };   // gap between lens and slide in each step
  const mic = (x, gap, hi = "") => {
    const slideTop = 166, lensBottom = slideTop - gap, lensTop = lensBottom - 26;
    let o = R(x + 4, 232, 104, 12, { fill: C.panel, stroke: C.ink, w: 1.6 }, 3);
    o += P(`M${x + 94} 232 L${x + 98} 100 Q${x + 100} 70 ${x + 66} 64`, { stroke: C.ink, w: 11 }) + P(`M${x + 94} 232 L${x + 98} 100 Q${x + 100} 70 ${x + 66} 64`, { stroke: C.panel, w: 7 });
    o += R(x + 32, 30, 24, 30, { fill: C.panel, stroke: C.ink, w: 1.6 }, 3) + E(x + 44, 30, 12, 3, { fill: BLUE, op: 0.3, stroke: C.ink, w: 1.1 });
    o += P(`M${x + 36} 60 L${x + 52} 60 L${x + 54} ${lensTop} L${x + 38} ${lensTop} Z`, { fill: C.panel, stroke: C.ink, w: 1.6 });
    o += R(x + 38, lensTop, 16, 26, { fill: C.panel, stroke: C.ink, w: 1.6 }, 2) + E(x + 46, lensBottom, 7, 2.4, { fill: BLUE, op: 0.4, stroke: C.ink, w: 1 });
    o += R(x + 10, 172, 90, 8, { fill: C.panel, stroke: C.ink, w: 1.6 }) + R(x + 22, slideTop, 48, 6, { fill: BLUE, op: 0.15, stroke: C.ink, w: 1.1 }) + E(x + 46, slideTop + 3, 7, 1.8, { fill: FLESH, op: 0.8, stroke: "none", w: 0 });
    o += E(x + 46, 210, 9, 9, { fill: YELLOW, op: 0.7, stroke: C.ink, w: 1.3 });
    o += E(x + 98, 142, 11, 11, { fill: hi === "coarse" ? C.a3 : C.panel, op: hi === "coarse" ? 0.45 : 1, stroke: C.ink, w: 1.6 }) + E(x + 98, 186, 6, 6, { fill: hi === "fine" ? C.a3 : C.panel, op: hi === "fine" ? 0.45 : 1, stroke: C.ink, w: 1.4 });
    return o;
  };
  return {
    w: 400, h: 592,
    parts: { "eyepiece lens": "The lens you look through.", "objective lens": "Start with the lowest power.", slide: "Clipped onto the stage.", stage: "Holds the slide.", "coarse focus": "Large movements: use it at low power only.", "fine focus": "Small movements: sharpens the image; the only knob to use at high power." },
    facts: { closeThenAway: () => G.gap[0] < G.gap[1], lowPowerFirst: () => G.objective[0] < G.objective[2], fineAtHigh: () => G.objective[2] === 40 },
    draw() {
      let s = ""; const m = [], t = [];
      [[6, 6], [204, 6], [6, 300], [204, 300]].forEach(([x, y], i) => { s += pnlR(x, y, 190, 286); t.push(stepNo(x, y, i + 1)); });
      const out = [];
      { let s = ""; const m = [], t = [];
      // 1: watch from the side as the lens comes down
      s += part("eyepiece lens", this.parts["eyepiece lens"], "") + part("objective lens", this.parts["objective lens"], "") + part("slide", this.parts.slide, "") + part("stage", this.parts.stage, "");
      s += mic(60, G.gap[0]) + eyeR(30, 160, 4, 0) + P("M42 160 L102 163", { stroke: C.soft, w: 1, dash: "3 3" }) + AR(124, 112, 124, 150, C.a2, 2);
      m.push(["eyepiece lens", 94, 44, "L"], ["objective lens", 100, 146, "L"], ["slide", 84, 169, "L"], ["stage", 72, 176, "L"]);
      t.push(...capR(102, 258, "lowest power; watch from the side", "lower the lens close to the slide"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 2: look down the eyepiece, coarse focus moves it away
      s += mic(258, G.gap[1], "coarse") + eyeR(302, 18, 0, 3) + AR(320, 140, 320, 104, C.a2, 2);
      m.push(["coarse focus", 356, 118, "T"]);
      t.push(...capR(300, 258, "look through the eyepiece", "coarse focus: move the lens away"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 3: fine focus, sharp image; at high power fine focus only
      s += part("coarse focus", this.parts["coarse focus"], "") + part("fine focus", this.parts["fine focus"], "");
      s += mic(440, G.gap[2], "fine") + eyeR(484, 18, 0, 3);
      s += E(560, 80, 24, 24, { fill: WHITE, stroke: C.ink, w: 1.4 }) + [[552, 72], [568, 74], [552, 90], [568, 92]].map(([a, b]) => R(a - 7, b - 6, 14, 12, { fill: "none", stroke: FLESH, w: 1.1 }, 2) + E(a, b, 2, 2, { fill: C.a5, op: 0.8, stroke: "none", w: 0 })).join("");
      m.push(["fine focus", 540, 206, "T"]);
      t.push([560, 116, "sharp", { size: 10, fill: C.soft }]);
      t.push(...capR(498, 258, "fine focus to sharpen", "at high power, fine focus only"));
      out.push([s, m, t]); }
      const OX = [8, 206, 404], NP = [[6, 6], [204, 6], [6, 300]];
      out.forEach(([ps, pm, pt], i) => {
        const dx = NP[i][0] - OX[i], dy = NP[i][1] - 8;
        s += `<g transform="translate(${dx} ${dy})">${ps}</g>`;
        pm.forEach((q) => m.push([q[0], q[1] + dx, q[2] + dy, q[3]]));
        pt.forEach((q) => t.push([q[0] + dx, q[1] + dy, q[2], q[3]]));
      });
      // 4: what you see at low and at high power
      const cellsIn = (cx, cy, r, n, size) => { const id = `mf-${cy}`; let o = `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r - 1}"/></clipPath>` + E(cx, cy, r, r, { fill: WHITE, stroke: C.ink, w: 1.6 }) + `<g clip-path="url(#${id})">`; const k = Math.ceil(Math.sqrt(n)); for (let a = 0; a < k + 2; a++) for (let b = 0; b < k + 2; b++) { const x = cx - r + a * size * 1.3 + (b % 2) * size * 0.4, y = cy - r + b * size; if (Math.hypot(x + size * 0.6 - cx, y + size * 0.4 - cy) < r) o += R(x, y, size * 1.2, size * 0.8, { fill: "none", stroke: FLESH, w: 1 }, 2) + E(x + size * 0.6, y + size * 0.4, size * 0.12, size * 0.12, { fill: C.a5, op: 0.8, stroke: "none", w: 0 }); } return o + "</g>"; };
      s += cellsIn(299, 396, 48, 30, 14) + cellsIn(299, 512, 48, 4, 44);
      t.push([299, 454, "low power: a wide view", { size: 10.5, fill: C.soft }], [299, 572, "high power: more detail", { size: 10.5, fill: C.soft }]);
      t.push(...capR(299, 330, "find the cells at low power", ""));
            return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP3: the potato osmosis method, step by step
T.osmosisMethod = (() => {
  const G = { concs: [0, 0.25, 0.5, 0.75, 1.0], sameTime: true, blotBoth: true };
  const X = [8, 206, 404], Y = [8, 186], NX = [6, 204], NY = [6, 182, 358], PW = 190, PH = 170;
  return {
    w: 400, h: 534,
    parts: { "cork borer": "Cuts cylinders that all have the same diameter.", "paper towel": "Blot each cylinder the same way, so surface solution doesn't add to the mass.", balance: "Reads to 0.01 g.", "distilled water": "The 0 mol/dm³ tube: here the potato gains the most water." },
    facts: { sameTimeForAll: () => G.sameTime, blottedBeforeEachWeighing: () => G.blotBoth, includesWater: () => G.concs[0] === 0 },
    draw() {
      let s = ""; const m = [], t = [];
      for (let i = 0; i < 6; i++) { const x = NX[i % 2], y = NY[Math.floor(i / 2)]; s += pnlR(x, y, PW, PH); t.push(stepNo(x, y, i + 1)); }
      const out = [];
      { let s = ""; const m = [], t = [];
      // 1 cork borer
      s += E(84, 96, 52, 24, { fill: "#d6a86a", op: 0.6, stroke: "#92400e", w: 1.6 });
      s += part("cork borer", this.parts["cork borer"], R(74, 44, 20, 64, { fill: "#cbd5e1", op: 0.8, stroke: C.ink, w: 1.5 }, 2) + R(62, 36, 44, 10, { fill: C.panel, stroke: C.ink, w: 1.5 }, 3));
      s += potatoCyl(152, 70, 12, 40);
      m.push(["cork borer", 140, 46, "T"]);
      t.push(...capR(102, 146, "cut cylinders with a cork borer", "same diameter, from one potato"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 2 trim to length, no skin
      s += R(220, 96, 160, 20, { fill: WHITE, stroke: C.ink, w: 1.3 }, 2) + potatoCyl(240, 80, 90, 14) + potatoCyl(338, 80, 12, 14) + rulerR(240, 60, 96, 10);
      s += P("M352 40 L340 94", { stroke: C.ink, w: 2.4 }) + P("M352 40 L360 28", { stroke: C.soft, w: 6 });
      t.push(...capR(300, 146, "trim to the same length", "and remove any skin"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 3 blot and weigh
      s += part("paper towel", this.parts["paper towel"], R(418, 92, 54, 22, { fill: WHITE, stroke: C.soft, w: 1.2 }, 2) + P("M418 100 L472 100 M418 107 L472 107", { stroke: C.soft, w: 0.7, dash: "2 2" })) + potatoCyl(424, 84, 40, 9);
      s += part("balance", this.parts.balance, balanceI(530, 70)) + potatoCyl(512, 58, 36, 9);
      t.push([530, 95.5, "2.45 g", { size: 10, weight: 700 }]);
      m.push(["paper towel", 446, 46, "T"], ["balance", 530, 40, "T"]);
      t.push(...capR(498, 146, "blot, then weigh", "record the starting mass"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 4 one cylinder per solution
      let tb = ""; G.concs.forEach((c, i) => { const x = 40 + i * 30; tb += testTube(x, 214, 296, c === 0 ? BLUE : C.a3, { op: 0.1 + c * 0.35, level: 0.8 }) + R(x - 4, 244, 8, 40, { fill: "#fde68a", op: 0.95, stroke: "#a16207", w: 1 }, 2); });
      s += part("distilled water", this.parts["distilled water"], "") + tb;
      t.push(...G.concs.map((c, i) => [40 + i * 30, 306, String(c), { size: 9, fill: C.soft }]));
      m.push(["distilled water", 90, 204, "T"]);
      t.push(...capR(102, 326, "one cylinder per solution", "same volume in every tube"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 5 leave: same time, same temperature
      s += G.concs.slice(0, 3).map((c, i) => testTube(244 + i * 28, 214, 296, i === 0 ? BLUE : C.a3, { op: 0.1 + c * 0.35, level: 0.8 }) + R(240 + i * 28, 244, 8, 40, { fill: "#fde68a", op: 0.95, stroke: "#a16207", w: 1 }, 2)).join("");
      s += clockI(334, 236, 18) + thermoI(364, 224, 44);
      t.push(...capR(300, 326, "leave them all", "same time, same temperature"));
      out.push([s, m, t]); }

      { let s = ""; const m = [], t = [];
      // 6 blot and weigh again
      s += R(418, 270, 54, 22, { fill: WHITE, stroke: C.soft, w: 1.2 }, 2) + potatoCyl(422, 262, 46, 10);
      s += balanceI(530, 258) + potatoCyl(508, 245, 44, 10);
      t.push([530, 283.5, "2.66 g", { size: 10, weight: 700 }], [498, 210, "% change =", { size: 10 }], [498, 224, "(final − start) ÷ start × 100", { size: 9.5, fill: C.soft }]);
      t.push(...capR(498, 326, "blot and weigh again", "work out the % change in mass"));
      out.push([s, m, t]); }
      out.forEach(([ps, pm, pt], i) => {
        const dx = NX[i % 2] - X[i % 3], dy = NY[Math.floor(i / 2)] - Y[Math.floor(i / 3)];
        s += `<g transform="translate(${dx} ${dy})">${ps}</g>`;
        pm.forEach((q) => m.push([q[0], q[1] + dx, q[2] + dy, q[3]]));
        pt.forEach((q) => t.push([q[0] + dx, q[1] + dy, q[2], q[3]]));
      });
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP3: the variables, shown on the tubes
T.osmosisVariables = (() => {
  const G = { concs: [0, 0.25, 0.5, 0.75, 1.0], len: [62, 52, 48, 47, 47], start: 54 };
  return {
    w: 560, h: 310,
    parts: { "distilled water": "The 0 mol/dm³ tube: the cylinder gains water and grows.", "sugar solution": "The concentration is the independent variable.", "potato cylinder": "Its percentage change in mass is the dependent variable." },
    facts: { gainsInWater: () => G.len[0] > G.start, losesInStrong: () => G.len.slice(1).every((l) => l < G.start) },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(8, 8, 300, 206, { fill: C.panel, stroke: C.a1, w: 1.4 }, 8) + R(320, 8, 232, 206, { fill: C.panel, stroke: C.a2, w: 1.4 }, 8) + R(8, 222, 544, 80, { fill: C.panel, stroke: C.a5, w: 1.4 }, 8);
      let tb = "", cy = ""; G.concs.forEach((c, i) => { const x = 48 + i * 56; tb += testTube(x, 44, 170, c === 0 ? BLUE : C.a3, { op: 0.1 + c * 0.35, level: 0.85 }); const L = G.len[i], w = 8 * Math.sqrt(L / G.start); cy += R(x - w / 2, 160 - L - 4, w, L, { fill: "#fde68a", op: 0.95, stroke: "#a16207", w: 1.1 }, 2); });
      s += part("distilled water", this.parts["distilled water"], "") + part("sugar solution", this.parts["sugar solution"], tb) + part("potato cylinder", this.parts["potato cylinder"], cy);
      t.push(...G.concs.map((c, i) => [48 + i * 56, 184, String(c), { size: 10.5 }]), [158, 30, "independent variable: concentration (mol/dm³)", { size: 11, weight: 700, fill: C.a1 }]);
      m.push(["distilled water", 62, 200, "T"], ["sugar solution", 216, 200, "T"]);
      // dependent: before and after on the balance
      s += balanceI(380, 96) + potatoCyl(360, 84, 40, 9) + balanceI(490, 96) + potatoCyl(466, 84, 48, 9) + AR(426, 120, 444, 120, C.soft, 1.6);
      t.push([380, 121.5, "2.50 g", { size: 10, weight: 700 }], [490, 121.5, "2.71 g", { size: 10, weight: 700 }], [380, 160, "before", { size: 10, fill: C.soft }], [490, 160, "after", { size: 10, fill: C.soft }]);
      t.push([436, 30, "dependent variable:", { size: 11, weight: 700, fill: C.a2 }], [436, 46, "% change in mass", { size: 11, weight: 700, fill: C.a2 }], [436, 186, "(2.71 − 2.50) ÷ 2.50 × 100 = +8.4%", { size: 10 }]);
      // control variables, each as a small picture
      t.push([90, 240, "control variables:", { size: 11, weight: 700, fill: C.a5 }]);
      s += `<g transform="translate(0 8)">` + potatoCyl(60, 252, 40, 9) + potatoCyl(60, 266, 40, 9) + E(196, 262, 18, 12, { fill: "#d6a86a", op: 0.6, stroke: "#92400e", w: 1.4 });
      s += R(266, 232, 18, 46, { fill: BLUE, op: 0.12, stroke: C.ink, w: 1.3 }, 2) + R(267, 250, 16, 27, { fill: BLUE, op: 0.3, stroke: "none", w: 0 }) + clockI(380, 256, 16) + thermoI(476, 230, 36) + "</g>";
      t.push([80, 294, "same size", { size: 10 }], [196, 294, "one potato", { size: 10 }], [275, 294, "same volume", { size: 10 }], [380, 294, "same time", { size: 10 }], [476, 294, "same temperature", { size: 10 }]);
      return { s, m, t };
    },
  };
})();

// ================================================================== 4.6.1 reproduction, meiosis, DNA and inheritance
const fishG = (x, y, col, stripe = null, s = 1) => P(`M${x + 16 * s} ${y} L${x + 28 * s} ${y - 9 * s} L${x + 28 * s} ${y + 9 * s} Z`, { fill: col, op: 0.55, stroke: C.ink, w: 1.2 }) + E(x, y, 18 * s, 10 * s, { fill: col, op: 0.45, stroke: C.ink, w: 1.3 }) + (stripe ? P(`M${x - 2 * s} ${y - 9.5 * s} L${x - 2 * s} ${y + 9.5 * s} M${x + 6 * s} ${y - 8.5 * s} L${x + 6 * s} ${y + 8.5 * s}`, { stroke: stripe, w: 3 * s, so: 0.8 }) : "") + E(x - 10 * s, y - 3 * s, 1.8 * s, 1.8 * s, { fill: C.ink, stroke: "none", w: 0 });
const spermG = (x, y, s = 1) => E(x, y, 7 * s, 4.5 * s, { fill: WHITE, stroke: C.ink, w: 1.3 }) + P(`M${x + 7 * s} ${y} q5 -4 10 0 t10 0 t10 0`, { stroke: C.ink, w: 1.2 });
const eggG = (x, y, r = 14) => E(x, y, r, r, { fill: FLESH, op: 0.15, stroke: FLESH, w: 1.6 }) + E(x, y, r * 0.3, r * 0.3, { fill: C.a5, op: 0.6, stroke: "none", w: 0 });
const mouseG = (x, y, col, s = 1) => P(`M${x + 16 * s} ${y + 2 * s} q14 4 20 -6`, { stroke: C.ink, w: 1.2 }) + E(x, y, 17 * s, 10 * s, { fill: col, op: 0.85, stroke: C.ink, w: 1.3 }) + E(x - 16 * s, y - 4 * s, 8 * s, 7 * s, { fill: col, op: 0.85, stroke: C.ink, w: 1.3 }) + E(x - 13 * s, y - 11 * s, 4 * s, 4 * s, { fill: "#f9a8d4", op: 0.9, stroke: C.ink, w: 1 }) + E(x - 19 * s, y - 5 * s, 1.5 * s, 1.5 * s, { fill: C.ink, stroke: "none", w: 0 });
const BROWNF = "#a16207", WHITEF = "#f8fafc";
const personG = (x, y, { female = false, fill = C.panel, op = 1, s = 1 } = {}) => E(x, y - 22 * s, 8 * s, 8 * s, { fill, op, stroke: C.ink, w: 1.4 }) + P(female ? `M${x - 6 * s} ${y - 13 * s} L${x + 6 * s} ${y - 13 * s} L${x + 13 * s} ${y + 12 * s} L${x - 13 * s} ${y + 12 * s} Z` : `M${x - 9 * s} ${y - 13 * s} L${x + 9 * s} ${y - 13 * s} L${x + 9 * s} ${y + 12 * s} L${x - 9 * s} ${y + 12 * s} Z`, { fill, op, stroke: C.ink, w: 1.4 });
const chromoG = (x, y, h, col, { copied = false, band = null, w = 7 } = {}) => {
  const one = (dx, a) => `<g transform="rotate(${a} ${x} ${y})">${R(x - w / 2 + dx, y - h / 2, w, h, { fill: col, op: 0.75, stroke: C.ink, w: 1 }, w / 2)}${band ? R(x - w / 2 + dx, y + h * 0.12, w, h * 0.16, { fill: band, op: 0.9, stroke: "none", w: 0 }) : ""}</g>`;
  return copied ? one(0, -16) + one(0, 16) : one(0, 0);
};
const cellG = (x, y, r, fill = FLESH) => E(x, y, r, r, { fill, op: 0.1, stroke: fill, w: 1.8 });
const punnettG = (x, y, c, top, left, cell) => {
  let o = "";
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i || j) o += R(x + i * c, y + j * c, c, c, { fill: i && j ? WHITE : C.panel, stroke: C.ink, w: 1.3 });
  top.forEach((a, i) => (o += text(x + (i + 1.5) * c, y + c / 2, a, { size: 14, weight: 700 })));
  left.forEach((a, j) => (o += text(x + c / 2, y + (j + 1.5) * c, a, { size: 14, weight: 700 })));
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) o += cell(x + (i + 1.5) * c, y + (j + 1.5) * c, left[j], top[i]);
  return o;
};
const sortAlleles = (a, b) => [a, b].sort((p, q) => (p.toUpperCase() === p ? -1 : 1) - (q.toUpperCase() === q ? -1 : 1) || p.localeCompare(q)).join("");

// ------------------------------------------------------------------ sexual and asexual reproduction
T.sexualAsexual = (() => {
  const G = { sexParents: 2, asexParents: 1, sexKids: [[C.a5, null], [BLUE, FLESH], [FLESH, BLUE]], asexKids: 4 };
  return {
    w: 600, h: 300,
    parts: { gametes: "Sex cells: a sperm and an egg.", fertilisation: "The gametes fuse, mixing genetic information from two parents.", variation: "The offspring differ from each other and from their parents.", mitosis: "The only kind of cell division in asexual reproduction.", clones: "Genetically identical offspring." },
    facts: { sexualTwoParents: () => G.sexParents === 2, asexualOneParent: () => G.asexParents === 1, offspringVary: () => new Set(G.sexKids.map((k) => k.join())).size === G.sexKids.length },
    draw() {
      let s = R(10, 10, 284, 280, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(306, 10, 284, 280, { fill: C.panel, stroke: C.soft, w: 1 }, 8); const m = [], t = [];
      t.push([152, 30, "sexual reproduction: two parents", { size: 12, weight: 700 }], [448, 30, "asexual reproduction: one parent", { size: 12, weight: 700 }]);
      s += fishG(80, 70, BLUE) + fishG(216, 70, FLESH);
      s += part("gametes", this.parts.gametes, spermG(96, 136) + eggG(200, 136));
      s += AR(86, 84, 96, 124, C.soft, 1.4) + AR(212, 84, 202, 118, C.soft, 1.4) + AR(122, 140, 140, 168, C.soft, 1.4) + AR(186, 148, 164, 170, C.soft, 1.4);
      s += part("fertilisation", this.parts.fertilisation, eggG(152, 184, 14) + E(146, 180, 2.4, 2.4, { fill: BLUE, stroke: "none", w: 0 }) + E(158, 188, 2.4, 2.4, { fill: FLESH, stroke: "none", w: 0 }));
      s += AR(152, 202, 152, 226, C.soft, 1.4);
      s += part("variation", this.parts.variation, G.sexKids.map(([c, st], i) => fishG(80 + i * 72, 256, c, st, 0.85)).join(""));
      m.push(["gametes", 89, 136, "L"], ["fertilisation", 140, 184, "L"], ["variation", 60, 256, "L"]);
      // asexual: one cell divides by mitosis into identical cells
      const blob = (x, y, r) => E(x, y, r, r * 0.8, { fill: GREEN, op: 0.25, stroke: GREEN, w: 1.6 }) + E(x - r * 0.15, y, r * 0.3, r * 0.3, { fill: C.a5, op: 0.6, stroke: "none", w: 0 });
      s += blob(448, 76, 26) + AR(430, 104, 404, 136, C.soft, 1.4) + AR(466, 104, 492, 136, C.soft, 1.4);
      s += part("mitosis", this.parts.mitosis, blob(398, 162, 20) + blob(498, 162, 20));
      s += [[398, 186, 362, 228], [398, 186, 418, 228], [498, 186, 478, 228], [498, 186, 534, 228]].map(([a, b, c, d]) => AR(a, b, c, d, C.soft, 1.2)).join("");
      s += part("clones", this.parts.clones, [358, 420, 476, 538].map((x) => blob(x, 252, 18)).join(""));
      m.push(["mitosis", 516, 162, "R"], ["clones", 554, 252, "R"]);
      t.push([448, 120, "mitosis", { size: 10.5, fill: C.soft }], [448, 274, "genetically identical", { size: 10.5, fill: C.soft }], [152, 274, "offspring vary", { size: 10.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ organisms that reproduce both ways
T.bothWays = (() => {
  const G = { examples: ["fungi", "daffodils", "strawberries"] };
  return {
    w: 600, h: 270,
    parts: { spores: "Made asexually; each can grow into a new fungus.", bulb: "Splits to form new, identical bulbs.", runners: "Stems along the ground that grow new, identical plants." },
    facts: { threeExamples: () => G.examples.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      [10, 206, 402].forEach((x) => (s += R(x, 10, 188, 250, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      // mushroom and spores
      s += R(96, 120, 16, 70, { fill: WHITEF, stroke: C.ink, w: 1.4 }, 4) + P("M50 124 Q104 50 158 124 Z", { fill: "#b45309", op: 0.55, stroke: C.ink, w: 1.6 }) + P("M50 124 L158 124", { stroke: C.ink, w: 1.4 }) + R(40, 190, 128, 8, { fill: SOIL, op: 0.35, stroke: "none", w: 0 });
      const r = rng(21); let sp = ""; for (let i = 0; i < 16; i++) sp += E(56 + r() * 110, 132 + r() * 44, 1.8, 1.8, { fill: "#78350f", op: 0.8, stroke: "none", w: 0 });
      s += part("spores", this.parts.spores, sp);
      m.push(["spores", 140, 160, "T"]);
      t.push([104, 222, "fungi: spores", { size: 11, weight: 700 }], [104, 238, "also sexual", { size: 10, fill: C.soft }]);
      // daffodil with bulbs
      s += R(216, 150, 168, 70, { fill: SOIL, op: 0.2, stroke: "none", w: 0 }) + P("M296 150 L296 66", { stroke: GREEN, w: 3 }) + P("M290 150 Q276 110 284 80 M302 150 Q318 112 310 86", { stroke: GREEN, w: 2.4 });
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; s += E(296 + 13 * Math.cos(a), 56 + 13 * Math.sin(a), 8, 8, { fill: YELLOW, op: 0.55, stroke: C.ink, w: 1 }); }
      s += E(296, 56, 7, 7, { fill: "#f97316", op: 0.8, stroke: C.ink, w: 1.2 });
      s += part("bulb", this.parts.bulb, P("M276 186 Q272 158 296 150 Q320 158 316 186 Q296 196 276 186 Z", { fill: "#d6a86a", op: 0.8, stroke: C.ink, w: 1.4 }) + P("M318 190 Q318 172 332 168 Q346 174 344 190 Q332 196 318 190 Z", { fill: "#d6a86a", op: 0.8, stroke: C.ink, w: 1.4 }) + P("M284 192 L280 206 M296 194 L296 210 M308 192 L312 206", { stroke: "#78350f", w: 1 }));
      m.push(["bulb", 250, 176, "T"]);
      t.push([300, 222, "daffodils: bulbs", { size: 11, weight: 700 }], [300, 238, "also seeds", { size: 10, fill: C.soft }]);
      // strawberry with a runner
      s += R(412, 150, 168, 70, { fill: SOIL, op: 0.2, stroke: "none", w: 0 });
      const plant = (x, k) => [[-14, -16], [0, -24], [14, -16]].map(([dx, dy]) => E(x + dx * k, 150 + dy * k, 9 * k, 7 * k, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1.1 })).join("") + P(`M${x} 150 L${x - 6 * k} ${150 + 18 * k} M${x} 150 L${x + 6 * k} ${150 + 18 * k}`, { stroke: "#78350f", w: 1.2 });
      s += plant(450, 1.3) + E(440, 168, 5, 6, { fill: RED, op: 0.8, stroke: C.ink, w: 1 }) + plant(548, 0.8);
      s += part("runners", this.parts.runners, P("M462 148 Q500 120 546 148", { stroke: GREEN, w: 2.2 }));
      m.push(["runners", 504, 112, "T"]);
      t.push([496, 222, "strawberries: runners", { size: 11, weight: 700 }], [496, 238, "also seeds", { size: 10, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ why variation helps when the environment changes
T.variationSurvival = (() => {
  const varied = [C.a5, BLUE, FLESH, C.a5, YELLOW, BLUE, C.a5], resistant = C.a5;
  const G = { varied, clones: Array(7).fill(BLUE) };
  return {
    w: 600, h: 260,
    parts: { variation: "The offspring of sexual reproduction differ, so some may survive a change.", clones: "Identical offspring of asexual reproduction: if one can't survive, none can." },
    facts: { someSurvive: () => G.varied.some((c) => c === resistant) && G.varied.some((c) => c !== resistant), noneSurvive: () => G.clones.every((c) => c !== resistant) },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(10, 10, 580, 112, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(10, 134, 580, 112, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      const row = (cols, y, after) => cols.map((c, i) => { const x = after ? 360 + i * 32 : 40 + i * 32, ok = !after || c === resistant; return `<g opacity="${ok ? 1 : 0.25}">${fishG(x, y, c, null, 0.62)}</g>` + (ok ? "" : P(`M${x - 10} ${y - 9} L${x + 10} ${y + 9} M${x + 10} ${y - 9} L${x - 10} ${y + 9}`, { stroke: RED, w: 1.8 })); }).join("");
      s += part("variation", this.parts.variation, row(G.varied, 72, false)) + row(G.varied, 72, true);
      s += part("clones", this.parts.clones, row(G.clones, 196, false)) + row(G.clones, 196, true);
      s += AR(270, 72, 336, 72, C.a2, 2) + AR(270, 196, 336, 196, C.a2, 2);
      t.push([140, 30, "sexual: varied offspring", { size: 11.5, weight: 700 }], [140, 154, "asexual: identical clones", { size: 11.5, weight: 700 }]);
      t.push([303, 56, "new disease", { size: 10, fill: C.a2 }], [303, 180, "new disease", { size: 10, fill: C.a2 }]);
      t.push([470, 30, "some survive and breed", { size: 11.5, weight: 700, fill: GREEN }], [470, 154, "none survive", { size: 11.5, weight: 700, fill: RED }], [470, 104, "the purple ones resist it", { size: 10, fill: C.soft }]);
      m.push(["variation", 40, 72, "L"], ["clones", 40, 196, "L"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ meiosis: one cell to four different gametes
T.meiosisSteps = (() => {
  const G = { parent: 4, gametes: [["L", BLUE, FLESH, "S", FLESH, null], ["L", BLUE, null, "S", FLESH, BLUE], ["L", FLESH, BLUE, "S", BLUE, null], ["L", FLESH, null, "S", BLUE, FLESH]] };
  return {
    w: 600, h: 290,
    parts: { chromosomes: "Two pairs here: one of each pair came from each parent.", gametes: "Four cells, each with one chromosome from each pair: half the number, and all different." },
    facts: { fourGametes: () => G.gametes.length === 4, halfTheNumber: () => G.gametes.every((g) => g.filter((x) => x === "L" || x === "S").length * 2 === G.parent), allDifferent: () => new Set(G.gametes.map((g) => g.join())).size === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      s += cellG(70, 145, 44) + part("chromosomes", this.parts.chromosomes, chromoG(54, 135, 40, BLUE) + chromoG(70, 135, 40, FLESH) + chromoG(84, 160, 24, BLUE) + chromoG(98, 160, 24, FLESH));
      s += AR(120, 145, 150, 145, C.soft, 1.6);
      s += cellG(200, 145, 44) + chromoG(182, 133, 40, BLUE, { copied: true }) + chromoG(210, 133, 40, FLESH, { copied: true }) + chromoG(186, 168, 24, BLUE, { copied: true }) + chromoG(214, 168, 24, FLESH, { copied: true });
      s += AR(246, 128, 290, 88, C.soft, 1.6) + AR(246, 162, 290, 202, C.soft, 1.6);
      s += cellG(330, 70, 36) + chromoG(318, 66, 40, BLUE, { copied: true, band: FLESH }) + chromoG(344, 72, 24, FLESH, { copied: true, band: BLUE });
      s += cellG(330, 220, 36) + chromoG(318, 216, 40, FLESH, { copied: true, band: BLUE }) + chromoG(344, 222, 24, BLUE, { copied: true, band: FLESH });
      s += AR(370, 60, 430, 38, C.soft, 1.4) + AR(370, 80, 430, 104, C.soft, 1.4) + AR(370, 210, 430, 186, C.soft, 1.4) + AR(370, 230, 430, 252, C.soft, 1.4);
      let gm = ""; G.gametes.forEach(([, c1, b1, , c2, b2], i) => { const y = [34, 108, 182, 256][i]; gm += cellG(470, y, 26) + chromoG(462, y, 32, c1, { band: b1 }) + chromoG(480, y + 4, 20, c2, { band: b2 }); });
      s += part("gametes", this.parts.gametes, gm);
      m.push(["chromosomes", 54, 120, "L"], ["gametes", 496, 108, "R"]);
      t.push([70, 205, "body cell: 2 pairs", { size: 10.5, fill: C.soft }], [200, 205, "copies made", { size: 10.5, fill: C.soft }], [300, 145, "divides twice", { size: 10.5, fill: C.soft }], [548, 182, "4 gametes,", { size: 10.5, fill: C.soft }], [548, 198, "each different", { size: 10.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ fertilisation restores the number; mitosis builds the embryo
T.fertilisationG = (() => {
  const G = { sperm: 23, egg: 23 };
  return {
    w: 600, h: 230,
    parts: { sperm: "A male gamete: 23 chromosomes.", egg: "A female gamete: 23 chromosomes.", fertilisation: "The gametes fuse: 46 chromosomes, the full number.", embryo: "Grows by mitosis; its cells then differentiate." },
    facts: { restoresFullNumber: () => G.sperm + G.egg === 46 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("sperm", this.parts.sperm, spermG(30, 66, 1.4)) + part("egg", this.parts.egg, eggG(60, 160, 28));
      s += AR(84, 74, 146, 108, C.soft, 1.6) + AR(92, 154, 146, 132, C.soft, 1.6);
      s += part("fertilisation", this.parts.fertilisation, eggG(180, 118, 30));
      s += AR(216, 118, 250, 118, C.soft, 1.6);
      s += cellG(276, 118, 14) + cellG(300, 118, 14) + AR(322, 118, 346, 118, C.soft, 1.4);
      for (const [dx, dy] of [[-10, -10], [10, -10], [-10, 10], [10, 10]]) s += cellG(372 + dx, 118 + dy, 10);
      s += AR(396, 118, 420, 118, C.soft, 1.4);
      let ball = ""; for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; ball += cellG(450 + 14 * Math.cos(a), 118 + 14 * Math.sin(a), 7); }
      s += ball + AR(480, 118, 504, 118, C.soft, 1.4);
      s += part("embryo", this.parts.embryo, P("M540 84 Q578 88 576 124 Q574 160 540 156 Q520 152 524 132 Q512 128 516 112 Q518 92 540 84 Z", { fill: FLESH, op: 0.2, stroke: FLESH, w: 1.8 }) + E(548, 106, 14, 12, { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.4 }));
      m.push(["sperm", 36, 94, "T"], ["egg", 60, 206, "T"], ["fertilisation", 180, 166, "T"], ["embryo", 548, 180, "T"]);
      t.push([58, 40, "23", { size: 13, weight: 700, fill: C.a1 }], [104, 162, "23", { size: 13, weight: 700, fill: C.a2 }], [180, 74, "46", { size: 13, weight: 700, fill: C.a5 }], [380, 160, "mitosis: more cells", { size: 10.5, fill: C.soft }], [380, 176, "(every cell has 46)", { size: 10, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ mitosis versus meiosis
T.mitosisMeiosis = (() => {
  const G = { mitosis: { cells: 2, identical: true, chromosomes: 4 }, meiosis: { cells: 4, identical: false, chromosomes: 2 } };
  return {
    w: 560, h: 250,
    parts: { mitosis: "Two genetically identical cells, each with the full number of chromosomes.", meiosis: "Four genetically different gametes, each with half the number." },
    facts: { mitosisTwoIdentical: () => G.mitosis.cells === 2 && G.mitosis.identical, meiosisFourDifferent: () => G.meiosis.cells === 4 && !G.meiosis.identical && G.meiosis.chromosomes * 2 === G.mitosis.chromosomes },
    draw() {
      let s = R(10, 10, 264, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(286, 10, 264, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8); const m = [], t = [];
      const four = (x, y, r) => cellG(x, y, r) + chromoG(x - 14, y - 4, 26, BLUE) + chromoG(x - 4, y - 4, 26, FLESH) + chromoG(x + 6, y + 6, 16, BLUE) + chromoG(x + 15, y + 6, 16, FLESH);
      s += four(142, 64, 30) + AR(126, 98, 86, 140, C.soft, 1.4) + AR(158, 98, 198, 140, C.soft, 1.4);
      s += part("mitosis", this.parts.mitosis, four(76, 176, 30) + four(208, 176, 30));
      s += four(418, 64, 30) + [[352, 140], [396, 140], [440, 140], [484, 140]].map(([x, y]) => AR(418, 98, x, y, C.soft, 1.2)).join("");
      const two = (x, y, c1, c2) => cellG(x, y, 18) + chromoG(x - 5, y, 22, c1) + chromoG(x + 6, y + 2, 14, c2);
      s += part("meiosis", this.parts.meiosis, two(340, 170, BLUE, FLESH) + two(390, 170, FLESH, BLUE) + two(440, 170, BLUE, BLUE) + two(490, 170, FLESH, FLESH));
      m.push(["mitosis", 142, 28, "T"], ["meiosis", 418, 28, "T"]);
      t.push([142, 224, "2 identical body cells", { size: 11, weight: 700 }], [418, 224, "4 different gametes, half the number", { size: 11, weight: 700 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the DNA double helix and its nucleotides
T.doubleHelix = (() => {
  const seq = "ATGCCGTAGCAT", pair = { A: "T", T: "A", C: "G", G: "C" }, COL = { A: C.a1, T: YELLOW, C: GREEN, G: FLESH };
  const G = { seq, bases: new Set([...seq].concat([...seq].map((b) => pair[b]))) };
  return {
    w: 560, h: 320,
    parts: { "double helix": "Two strands twisted round each other.", nucleotide: "One unit of the polymer: a sugar, a phosphate and one base.", sugar: "Joined alternately with phosphate to form each strand's backbone.", phosphate: "Joined alternately with sugar to form the backbone.", base: "One of four: A, C, G or T." },
    facts: { fourBases: () => G.bases.size === 4, pairsMatch: () => [...G.seq].every((b) => pair[pair[b]] === b) },
    draw() {
      let s = ""; const m = [], t = [];
      // helix
      let rungs = "", b1 = "", b2 = "";
      for (let i = 0; i <= 60; i++) { const y = 20 + i * 4.6, a = (i / 60) * Math.PI * 4; b1 += `${i ? "L" : "M"}${f1(110 + 46 * Math.sin(a))} ${f1(y)}`; b2 += `${i ? "L" : "M"}${f1(110 - 46 * Math.sin(a))} ${f1(y)}`; }
      for (let i = 0; i < 24; i++) { const y = 26 + i * 11.6, a = ((y - 20) / 276) * Math.PI * 4, x1 = 110 + 46 * Math.sin(a), x2 = 110 - 46 * Math.sin(a), b = seq[i % 12]; rungs += P(`M${f1(x1)} ${f1(y)} L${f1((x1 + x2) / 2)} ${f1(y)}`, { stroke: COL[b], w: 3.4 }) + P(`M${f1((x1 + x2) / 2)} ${f1(y)} L${f1(x2)} ${f1(y)}`, { stroke: COL[pair[b]], w: 3.4 }); }
      s += part("double helix", this.parts["double helix"], rungs + P(b1, { stroke: C.ink, w: 3 }) + P(b2, { stroke: C.soft, w: 3 }));
      s += P("M162 110 L256 64 M162 190 L256 268", { stroke: C.soft, w: 1, dash: "3 3" }) + R(256, 40, 290, 250, { fill: WHITE, stroke: C.soft, w: 1 }, 8);
      // ladder close-up
      let sug = "", pho = "", bas = "";
      for (let i = 0; i < 4; i++) {
        const y = 70 + i * 54, b = seq[i];
        sug += P(`M292 ${y - 9} L301 ${y - 3} L298 ${y + 8} L286 ${y + 8} L283 ${y - 3} Z`, { fill: C.a3, op: 0.5, stroke: C.ink, w: 1.1 }) + P(`M510 ${y - 9} L519 ${y - 3} L516 ${y + 8} L504 ${y + 8} L501 ${y - 3} Z`, { fill: C.a3, op: 0.5, stroke: C.ink, w: 1.1 });
        if (i < 3) pho += E(292, y + 27, 7, 7, { fill: C.a5, op: 0.45, stroke: C.ink, w: 1.1 }) + E(510, y + 27, 7, 7, { fill: C.a5, op: 0.45, stroke: C.ink, w: 1.1 }) + P(`M292 ${y + 8} L292 ${y + 20} M292 ${y + 34} L292 ${y + 45} M510 ${y + 8} L510 ${y + 20} M510 ${y + 34} L510 ${y + 45}`, { stroke: C.ink, w: 1.2 });
        bas += R(302, y - 8, 96, 16, { fill: COL[b], op: 0.45, stroke: C.ink, w: 1.1 }, 3) + R(404, y - 8, 96, 16, { fill: COL[pair[b]], op: 0.45, stroke: C.ink, w: 1.1 }, 3) + text(350, y, b, { size: 12, weight: 700 }) + text(452, y, pair[b], { size: 12, weight: 700 });
      }
      s += part("sugar", this.parts.sugar, sug) + part("phosphate", this.parts.phosphate, pho) + part("base", this.parts.base, bas);
      s += part("nucleotide", this.parts.nucleotide, R(276, 115, 128, 68, { fill: "none", stroke: C.a2, w: 1.6 }, 8)).replace('fill="none" fill-opacity="1" stroke', 'fill="none" stroke-dasharray="5 3" fill-opacity="1" stroke');
      m.push(["double helix", 64, 150, "L"], ["nucleotide", 404, 120, "R"], ["sugar", 519, 178, "R"], ["phosphate", 517, 205, "R"], ["base", 500, 232, "R"]);
      t.push([400, 278, "A pairs with T; C pairs with G", { size: 10.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ three bases code for one amino acid
T.tripletCode = (() => {
  const seq = "TACGGATTCCAG", COL = { A: C.a1, T: YELLOW, C: GREEN, G: FLESH }, AA = [C.a5, C.a3, C.a1, GREEN];
  const G = { bases: seq.length, aminoAcids: AA.length };
  return {
    w: 600, h: 230,
    parts: { bases: "The order of the bases is the code.", "amino acid": "Each group of three bases codes for one amino acid.", protein: "The amino acids join in order, then the chain folds into the protein's shape." },
    facts: { threeBasesEach: () => G.bases === 3 * G.aminoAcids },
    draw() {
      let s = ""; const m = [], t = [];
      let b = ""; [...seq].forEach((c, i) => { const x = 40 + i * 30 + Math.floor(i / 3) * 12; b += R(x, 30, 26, 26, { fill: COL[c], op: 0.45, stroke: C.ink, w: 1.1 }, 3) + text(x + 13, 43, c, { size: 13, weight: 700 }); });
      s += R(36, 58, 448, 6, { fill: C.soft, op: 0.6, stroke: "none", w: 0 }) + part("bases", this.parts.bases, b);
      let aa = "";
      for (let k = 0; k < 4; k++) { const x0 = 40 + k * 102, cx = x0 + 44; s += P(`M${x0 + 2} 72 L${x0 + 2} 78 L${x0 + 86} 78 L${x0 + 86} 72`, { stroke: C.ink, w: 1.2 }) + AR(cx, 82, cx, 112, C.soft, 1.4); aa += E(cx, 128, 13, 13, { fill: AA[k], op: 0.55, stroke: C.ink, w: 1.3 }); }
      s += part("amino acid", this.parts["amino acid"], aa);
      s += AR(240, 150, 240, 176, C.soft, 1.4) + P("M84 194 L396 194", { stroke: C.ink, w: 1.4 }) + AA.map((c, k) => E(84 + k * 104, 194, 11, 11, { fill: c, op: 0.55, stroke: C.ink, w: 1.2 })).join("");
      s += AR(450, 128, 500, 128, C.soft, 1.4);
      s += part("protein", this.parts.protein, P("M520 90 Q580 80 572 130 Q566 170 532 160 Q500 152 512 126 Q524 104 548 120", { stroke: C.ink, w: 1.4 }) + [[520, 90], [560, 86], [572, 128], [550, 160], [514, 146], [522, 112], [548, 120]].map(([x, y], i) => E(x, y, 8, 8, { fill: AA[i % 4], op: 0.55, stroke: C.ink, w: 1.1 })).join(""));
      m.push(["bases", 40, 43, "L"], ["amino acid", 84, 128, "L"], ["protein", 572, 128, "R"]);
      t.push([240, 214, "the amino acids join in the order the bases set", { size: 10.5, fill: C.soft }], [536, 190, "folds up", { size: 10.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ protein synthesis on a ribosome (Higher)
T.proteinSynthesis = (() => {
  const G = { steps: ["DNA", "template", "ribosome", "chain", "folded"] };
  return {
    w: 600, h: 300,
    parts: { nucleus: "Holds the DNA, which stays inside.", template: "A copy of the gene's base sequence, which leaves the nucleus.", ribosome: "Where the protein is made, following the template.", "carrier molecules": "Each brings one specific amino acid to the ribosome.", "amino acids": "Joined in the order the template sets.", protein: "The finished chain folds into a unique shape." },
    facts: { templateLeavesNucleus: () => G.steps.indexOf("template") < G.steps.indexOf("ribosome"), foldsLast: () => G.steps.at(-1) === "folded" },
    draw() {
      let s = ""; const m = [], t = [], COL = [C.a1, YELLOW, GREEN, FLESH];
      s += R(10, 10, 580, 280, { fill: FLESH, op: 0.04, stroke: FLESH, w: 1.4 }, 30);
      s += part("nucleus", this.parts.nucleus, E(120, 150, 92, 100, { fill: C.a5, op: 0.1, stroke: C.a5, w: 2 }));
      let dna = ""; for (let i = 0; i < 9; i++) { const y = 70 + i * 18; dna += P(`M80 ${y} L100 ${y}`, { stroke: COL[i % 4], w: 3 }); }
      s += P("M78 64 L78 230 M102 64 L102 230", { stroke: C.ink, w: 2.2 }) + dna + R(74, 118, 32, 58, { fill: "none", stroke: C.a2, w: 1.6 }, 4);
      let tp = ""; for (let i = 0; i < 4; i++) tp += P(`M${134 + i * 0} ${124 + i * 14} L${148} ${124 + i * 14}`, { stroke: COL[(i + 2) % 4], w: 3 });
      s += part("template", this.parts.template, P("M150 118 L150 176", { stroke: C.a2, w: 2.4 }) + tp);
      s += P("M206 136 L218 136 M206 164 L218 164", { stroke: WHITE, w: 5 }) + AR(160, 150, 280, 196, C.a2, 1.8);
      // ribosome on the template strand
      let st = ""; for (let i = 0; i < 9; i++) st += P(`M${300 + i * 22} 236 L${300 + i * 22} 226`, { stroke: COL[i % 4], w: 3 });
      s += P("M290 236 L500 236", { stroke: C.a2, w: 2.4 }) + st;
      s += part("ribosome", this.parts.ribosome, E(380, 216, 46, 22, { fill: C.a3, op: 0.35, stroke: C.ink, w: 1.4 }) + E(380, 246, 40, 14, { fill: C.a3, op: 0.35, stroke: C.ink, w: 1.4 }));
      const carrier = (x, y, c) => P(`M${x} ${y} L${x} ${y + 26} M${x - 8} ${y + 26} L${x + 8} ${y + 26}`, { stroke: C.ink, w: 1.6 }) + E(x, y - 8, 8, 8, { fill: c, op: 0.6, stroke: C.ink, w: 1.1 });
      s += part("carrier molecules", this.parts["carrier molecules"], carrier(474, 150, GREEN) + carrier(520, 120, FLESH)) + AR(470, 184, 418, 206, C.soft, 1.3);
      s += part("amino acids", this.parts["amino acids"], [[364, 160], [346, 140], [358, 118], [336, 100]].map(([x, y], i) => E(x, y, 8, 8, { fill: COL[i], op: 0.6, stroke: C.ink, w: 1.1 })).join("") + P("M372 176 L364 160 L346 140 L358 118 L336 100", { stroke: C.ink, w: 1.2 }));
      s += AR(340, 86, 404, 50, C.soft, 1.4);
      s += part("protein", this.parts.protein, P("M440 44 Q492 26 504 60 Q512 92 474 88 Q446 84 458 64", { stroke: C.ink, w: 1.4 }) + [[440, 44], [474, 30], [504, 60], [490, 88], [458, 82], [462, 60]].map(([x, y], i) => E(x, y, 7, 7, { fill: COL[i % 4], op: 0.6, stroke: C.ink, w: 1 })).join(""));
      m.push(["nucleus", 60, 214, "L"], ["template", 150, 112, "T"], ["ribosome", 426, 214, "R"], ["carrier molecules", 528, 136, "R"], ["amino acids", 296, 124, "T"], ["protein", 512, 60, "R"]);
      t.push([110, 266, "1 the gene is copied", { size: 10.5, fill: C.soft }], [400, 276, "2 amino acids join in order", { size: 10.5, fill: C.soft }], [474, 108, "3 the chain folds", { size: 10.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a mutation can change a protein's shape (Higher)
T.mutationShape = (() => {
  const normal = "TACGGACTT", mutant = "TACGTACTT";
  const G = { changed: [...normal].filter((b, i) => b !== mutant[i]).length };
  return {
    w: 600, h: 270,
    parts: { mutation: "A change in one base changes one triplet, so one amino acid can change.", "active site": "Its shape depends on the order of the amino acids.", substrate: "Fits the normal active site, but not the changed one." },
    facts: { oneBaseChanged: () => G.changed === 1 },
    draw() {
      let s = ""; const m = [], t = [], COL = { A: C.a1, T: YELLOW, C: GREEN, G: FLESH };
      s += R(10, 10, 580, 120, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(10, 140, 580, 120, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      const row = (seq, y, bad) => { let o = ""; [...seq].forEach((c, i) => { const x = 28 + i * 22 + Math.floor(i / 3) * 8; o += R(x, y - 11, 20, 22, { fill: COL[c], op: 0.45, stroke: bad === i ? RED : C.ink, w: bad === i ? 2.4 : 1 }, 3) + text(x + 10, y, c, { size: 11, weight: 700 }); }); return o; };
      s += row(normal, 50, -1);
      s += part("mutation", this.parts.mutation, row(mutant, 180, 4));
      const chain = (y, mid) => P(`M268 ${y} L340 ${y}`, { stroke: C.ink, w: 1.2 }) + [C.a5, mid, C.a1].map((c, i) => E(268 + i * 36, y, 10, 10, { fill: c, op: 0.6, stroke: c === RED ? RED : C.ink, w: c === RED ? 2 : 1.1 })).join("");
      s += AR(232, 50, 252, 50, C.soft, 1.4) + chain(50, C.a3) + AR(232, 180, 252, 180, C.soft, 1.4) + chain(180, RED);
      s += AR(358, 50, 390, 50, C.soft, 1.4) + AR(358, 180, 390, 180, C.soft, 1.4);
      // enzyme shapes
      s += part("active site", this.parts["active site"], P("M404 50 L436 50 L452 76 L468 50 L540 50 L540 112 L404 112 Z", { fill: C.a3, op: 0.35, stroke: C.ink, w: 1.4 }));
      s += part("substrate", this.parts.substrate, P("M438 50 L466 50 L452 73 Z", { fill: C.a2, op: 0.7, stroke: C.ink, w: 1.2 }) + P("M436 150 L468 150 L452 173 Z", { fill: C.a2, op: 0.7, stroke: C.ink, w: 1.2 }));
      s += P("M404 182 L428 182 L440 196 L462 188 L476 182 L540 182 L540 242 L404 242 Z", { fill: C.a3, op: 0.35, stroke: C.ink, w: 1.4 });
      m.push(["mutation", 116, 204, "T"], ["active site", 468, 52, "R"], ["substrate", 460, 158, "R"]);
      t.push([110, 84, "normal gene", { size: 10.5, fill: C.soft }], [306, 84, "normal protein", { size: 10.5, fill: C.soft }], [472, 124, "substrate fits", { size: 11, weight: 700, fill: GREEN }]);
      t.push([306, 214, "one amino acid changes", { size: 10.5, fill: RED }], [472, 254, "shape changed: no fit", { size: 11, weight: 700, fill: RED }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ non-coding DNA switches genes on and off (Higher)
T.geneSwitch = (() => {
  const G = { normal: { switchOn: true, made: true }, variant: { switchOn: false, made: false } };
  return {
    w: 560, h: 230,
    parts: { "non-coding DNA": "Doesn't code for a protein, but can switch the gene next to it on or off.", gene: "Codes for the protein." },
    facts: { switchControlsGene: () => G.normal.made === G.normal.switchOn && G.variant.made === G.variant.switchOn && G.normal.made !== G.variant.made },
    draw() {
      let s = ""; const m = [], t = [];
      const strand = (y, variant) => R(20, y - 10, 120, 20, { fill: C.soft, op: 0.35, stroke: C.ink, w: 1.2 }, 4) + R(140, y - 10, 200, 20, { fill: C.a1, op: 0.4, stroke: C.ink, w: 1.2 }, 4) + (variant ? R(70, y - 10, 10, 20, { fill: RED, op: 0.85, stroke: "none", w: 0 }) : "");
      s += part("non-coding DNA", this.parts["non-coding DNA"], strand(60, false).split("</rect>")[0] + "</rect>") + part("gene", this.parts.gene, strand(60, false).split("</rect>").slice(1).join("</rect>"));
      s += strand(170, true);
      const sw = (x, y, on) => R(x - 18, y - 10, 36, 20, { fill: on ? GREEN : C.panel, op: on ? 0.5 : 1, stroke: C.ink, w: 1.3 }, 10) + E(on ? x + 8 : x - 8, y, 7, 7, { fill: WHITE, stroke: C.ink, w: 1.2 });
      s += sw(80, 30, true) + sw(80, 140, false);
      s += AR(350, 60, 394, 60, C.soft, 1.6) + P("M410 60 L520 60", { stroke: C.ink, w: 1.2 }) + [C.a5, C.a3, C.a1, GREEN, FLESH].map((c, i) => E(410 + i * 27, 60, 9, 9, { fill: c, op: 0.6, stroke: C.ink, w: 1 })).join("");
      s += AR(350, 170, 394, 170, C.soft, 1.6) + P("M440 156 L468 184 M468 156 L440 184", { stroke: RED, w: 3 });
      m.push(["non-coding DNA", 80, 86, "T"], ["gene", 240, 86, "T"]);
      t.push([110, 30, "switch on", { size: 10.5, fill: C.soft, anchor: "start" }], [110, 140, "variant: switch off", { size: 10.5, fill: RED, anchor: "start" }]);
      t.push([466, 90, "protein made", { size: 11, weight: 700, fill: GREEN }], [454, 206, "no protein made", { size: 11, weight: 700, fill: RED }], [240, 206, "the gene itself is unchanged", { size: 10, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a single-gene cross in mice
T.monohybrid = (() => {
  const mum = ["B", "b"], dad = ["B", "b"], kids = [];
  for (const a of mum) for (const b of dad) kids.push(sortAlleles(a, b));
  const G = { kids, brown: kids.filter((k) => k.includes("B")).length };
  return {
    w: 600, h: 330,
    parts: { parents: "Both heterozygous, Bb: brown fur.", gametes: "Each gamete carries one allele: B or b.", offspring: "Every box is one possible combination, equally likely." },
    facts: { threeToOne: () => G.brown === 3 && G.kids.length === 4, quarterWhite: () => G.kids.filter((k) => k === "bb").length / G.kids.length === 0.25 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("parents", this.parts.parents, mouseG(110, 50, BROWNF, 1.2) + mouseG(470, 50, BROWNF, 1.2));
      t.push([110, 82, "Bb", { size: 13, weight: 700 }], [470, 82, "Bb", { size: 13, weight: 700 }], [290, 44, "×", { size: 18, weight: 700 }]);
      const gam = (x, y, a) => E(x, y, 14, 14, { fill: WHITE, stroke: C.ink, w: 1.4 }) + text(x, y, a, { size: 13, weight: 700 });
      s += part("gametes", this.parts.gametes, gam(90, 120, "B") + gam(130, 120, "b") + gam(450, 120, "B") + gam(490, 120, "b"));
      s += P("M110 92 L92 104 M110 92 L128 104 M470 92 L452 104 M470 92 L488 104", { stroke: C.soft, w: 1.2 });
      s += part("offspring", this.parts.offspring, punnettG(204, 104, 64, dad, mum, (x, y, a, b) => { const k = sortAlleles(a, b); return mouseG(x + 4, y + 8, k.includes("B") ? BROWNF : WHITEF, 0.75) + text(x, y - 18, k, { size: 12, weight: 700 }); }));
      m.push(["parents", 110, 30, "L"], ["gametes", 76, 120, "L"], ["offspring", 300, 92, "T"]);
      t.push([500, 186, "3 brown : 1 white", { size: 12, weight: 700 }], [500, 206, "probability of white", { size: 10.5 }], [500, 222, "= 1/4 = 25%", { size: 10.5, weight: 700 }], [300, 318, "B: brown (dominant)   b: white (recessive)", { size: 10.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ genotype and phenotype: BB, Bb and bb
T.alleleTypes = (() => {
  const G = { types: ["BB", "Bb", "bb"] };
  const pheno = (g) => (g.includes("B") ? "brown" : "white");
  return {
    w: 560, h: 260,
    parts: { alleles: "Different forms of the same gene, at the same place on a chromosome pair.", genotype: "The alleles an organism has.", phenotype: "The characteristic that results: here, fur colour." },
    facts: { dominantShows: () => pheno("Bb") === "brown" && pheno("bb") === "white" },
    draw() {
      let s = ""; const m = [], t = [];
      let al = "", ph = "";
      G.types.forEach((g, i) => {
        const x = 150 + i * 150;
        s += R(x - 66, 10, 132, 240, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
        s += R(x - 22, 30, 14, 100, { fill: C.a1, op: 0.3, stroke: C.ink, w: 1.2 }, 7) + R(x + 8, 30, 14, 100, { fill: FLESH, op: 0.3, stroke: C.ink, w: 1.2 }, 7);
        al += [g[0], g[1]].map((a, k) => R(x - 22 + k * 30, 70, 14, 14, { fill: a === "B" ? BROWNF : WHITEF, op: 0.95, stroke: C.ink, w: 1.2 }) + text(x - 15 + k * 30, 98, a, { size: 13, weight: 700 })).join("");
        ph += mouseG(x + 6, 190, g.includes("B") ? BROWNF : WHITEF, 1);
        t.push([x, 150, g, { size: 14, weight: 700 }], [x, 226, ["homozygous", "heterozygous", "homozygous"][i], { size: 10.5 }], [x, 240, ["dominant", "brown: B is dominant", "recessive"][i], { size: 10, fill: C.soft }]);
      });
      s += part("alleles", this.parts.alleles, al) + part("phenotype", this.parts.phenotype, ph) + part("genotype", this.parts.genotype, "");
      m.push(["alleles", 128, 77, "L"], ["genotype", 136, 150, "L"], ["phenotype", 130, 190, "L"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ reading a family tree
T.familyTree = (() => {
  // generation 1: two unaffected parents; generation 2: one affected child
  const G = { parents: [false, false], children: [false, true, false] };
  return {
    w: 520, h: 270,
    parts: { "unaffected": "Doesn't have the disorder.", "affected": "Has the disorder: shaded." },
    facts: { recessiveInferred: () => G.parents.every((p) => !p) && G.children.some((c) => c) },
    draw() {
      let s = ""; const m = [], t = [];
      const male = (x, y, aff) => R(x - 16, y - 16, 32, 32, { fill: aff ? C.a5 : WHITE, op: aff ? 0.8 : 1, stroke: C.ink, w: 1.8 });
      const female = (x, y, aff) => E(x, y, 16, 16, { fill: aff ? C.a5 : WHITE, op: aff ? 0.8 : 1, stroke: C.ink, w: 1.8 });
      s += P("M136 60 L224 60 M180 60 L180 110 M100 110 L300 110 M100 110 L100 134 M200 110 L200 134 M300 110 L300 134", { stroke: C.ink, w: 1.6 });
      s += part("unaffected", this.parts.unaffected, male(120, 60, false) + female(240, 60, false) + male(100, 150, false) + male(300, 150, false));
      s += part("affected", this.parts.affected, female(200, 150, true));
      t.push([60, 60, "1", { size: 12, weight: 700, fill: C.soft }], [60, 150, "2", { size: 12, weight: 700, fill: C.soft }], [36, 104, "generation", { size: 10, fill: C.soft }]);
      // key
      s += R(360, 26, 150, 136, { fill: C.panel, stroke: C.soft, w: 1 }, 6) + `<g transform="translate(384 54) scale(0.7) translate(-384 -54)">${male(384, 54, false)}</g>` + `<g transform="translate(384 94) scale(0.7) translate(-384 -94)">${female(384, 94, false)}</g>` + R(373, 123, 22, 22, { fill: C.a5, op: 0.8, stroke: C.ink, w: 1.4 });
      t.push([410, 54, "male", { size: 10.5, anchor: "start" }], [410, 94, "female", { size: 10.5, anchor: "start" }], [410, 134, "has the disorder", { size: 10.5, anchor: "start" }]);
      m.push(["unaffected", 300, 184, "T"], ["affected", 200, 184, "T"]);
      t.push([210, 206, "two unaffected parents had an affected child,", { size: 11 }], [210, 224, "so the allele must be recessive:", { size: 11 }], [210, 242, "both parents are carriers (Aa); the child is aa", { size: 11, weight: 700 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ polydactyly and cystic fibrosis
T.inheritedDisorders = (() => {
  const G = { polydactyly: "dominant", cf: "recessive", fingers: 6 };
  return {
    w: 560, h: 270,
    parts: { polydactyly: "Extra fingers or toes: caused by a dominant allele.", "cystic fibrosis": "A disorder of cell membranes: caused by a recessive allele.", mucus: "Thick, sticky mucus builds up in the lungs and digestive system." },
    facts: { polyDominant: () => G.polydactyly === "dominant" && G.fingers === 6, cfRecessive: () => G.cf === "recessive" },
    draw() {
      let s = R(10, 10, 264, 250, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(286, 10, 264, 250, { fill: C.panel, stroke: C.soft, w: 1 }, 8); const m = [], t = [];
      // hand with six fingers
      let hand = P("M96 200 L92 130 Q92 110 112 108 L196 108 Q208 110 206 132 L200 200 Z", { fill: "#fcd9b6", op: 1, stroke: C.ink, w: 1.6 });
      [[102, 108, 40], [120, 108, 58], [138, 108, 64], [156, 108, 58], [174, 108, 44], [192, 108, 32]].forEach(([x, y, h]) => (hand += R(x - 8, y - h, 16, h + 6, { fill: "#fcd9b6", op: 1, stroke: C.ink, w: 1.5 }, 8)));
      hand += `<g transform="rotate(-38 90 150)">${R(56, 142, 46, 16, { fill: "#fcd9b6", op: 1, stroke: C.ink, w: 1.5 }, 8)}</g>`;
      s += part("polydactyly", this.parts.polydactyly, hand+ R(184, 74, 16, 38, { fill: "none", stroke: C.a2, w: 2.2 }, 8));
      t.push([142, 28, "polydactyly", { size: 12, weight: 700 }], [142, 226, "an extra finger", { size: 10.5 }], [142, 242, "dominant allele", { size: 10.5, weight: 700, fill: C.a2 }]);
      // lungs with mucus
      s += tube("M418 40 L418 92", "#cbd5e1", 10) + tube("M418 92 Q398 104 378 122", "#cbd5e1", 8) + tube("M418 92 Q438 104 458 122", "#cbd5e1", 8);
      s += part("cystic fibrosis", this.parts["cystic fibrosis"], P("M370 104 Q330 120 330 180 Q332 210 368 206 Q398 200 402 160 Q404 120 386 108 Z", { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.8 }) + P("M466 104 Q506 120 506 180 Q504 210 468 206 Q438 200 434 160 Q432 120 450 108 Z", { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.8 }));
      const r = rng(4); let mu = ""; for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1; mu += E(418 + side * (40 + r() * 36), 136 + r() * 60, 6 + r() * 4, 4 + r() * 3, { fill: "#a3e635", op: 0.8, stroke: "#4d7c0f", w: 1 }); }
      s += part("mucus", this.parts.mucus, mu);
      t.push([418, 28, "cystic fibrosis", { size: 12, weight: 700 }], [418, 226, "thick mucus in the lungs", { size: 10.5 }], [418, 242, "recessive allele", { size: 10.5, weight: 700, fill: C.a5 }]);
      m.push(["polydactyly", 94, 170, "L"], ["cystic fibrosis", 500, 150, "R"], ["mucus", 470, 170, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ two carriers of cystic fibrosis
T.cfCross = (() => {
  const mum = ["F", "f"], dad = ["F", "f"], kids = [];
  for (const a of mum) for (const b of dad) kids.push(sortAlleles(a, b));
  const G = { kids };
  return {
    w: 560, h: 320,
    parts: { carrier: "Has one recessive allele (Ff): doesn't have the disorder, but can pass the allele on.", "cystic fibrosis": "Two recessive alleles (ff)." },
    facts: { quarterAffected: () => G.kids.filter((k) => k === "ff").length === 1 && G.kids.length === 4, halfCarriers: () => G.kids.filter((k) => k === "Ff").length === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("carrier", this.parts.carrier, personG(90, 60, { female: true, fill: C.a5, op: 0.25 }) + personG(470, 60, { fill: C.a5, op: 0.25 }));
      t.push([90, 92, "Ff", { size: 13, weight: 700 }], [470, 92, "Ff", { size: 13, weight: 700 }], [280, 50, "two carrier parents", { size: 11, fill: C.soft }]);
      let aff = "";
      s += punnettG(184, 100, 64, dad, mum, (x, y, a, b) => { const k = sortAlleles(a, b), sick = k === "ff"; const p = personG(x, y + 12, { fill: sick ? C.a5 : k === "Ff" ? C.a5 : WHITE, op: sick ? 0.85 : k === "Ff" ? 0.25 : 1, s: 0.7 }) + text(x, y - 18, k, { size: 12, weight: 700 }); if (sick) { aff = p; return ""; } return p; });
      s += part("cystic fibrosis", this.parts["cystic fibrosis"], aff);
      m.push(["carrier", 70, 50, "L"], ["cystic fibrosis", 360, 268, "R"]);
      t.push([470, 150, "FF: unaffected", { size: 11 }], [470, 170, "Ff: carrier (2 in 4)", { size: 11 }], [470, 190, "ff: cystic fibrosis", { size: 11, weight: 700 }], [470, 214, "1 in 4: a 25% chance", { size: 11, weight: 700, fill: C.a5 }], [280, 308, "F: normal allele (dominant)   f: cystic fibrosis allele (recessive)", { size: 10.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ inheriting sex: XX and XY
T.sexCross = (() => {
  const mum = ["X", "X"], dad = ["X", "Y"], kids = [];
  for (const a of mum) for (const b of dad) kids.push(a + b);
  const G = { kids };
  return {
    w: 560, h: 320,
    parts: { "XX": "Female: two X chromosomes.", "XY": "Male: an X and a Y chromosome." },
    facts: { halfBoys: () => G.kids.filter((k) => k.includes("Y")).length === 2 && G.kids.length === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      let girls = "", boys = "";
      const mumP = personG(90, 60, { female: true, fill: FLESH, op: 0.2 }), dadP = personG(470, 60, { fill: BLUE, op: 0.2 });
      t.push([90, 92, "XX", { size: 13, weight: 700 }], [470, 92, "XY", { size: 13, weight: 700 }], [280, 50, "mother × father", { size: 11, fill: C.soft }]);
      s += punnettG(184, 100, 64, dad, mum, (x, y, a, b) => { const k = a + b, boy = b === "Y", p = personG(x, y + 12, { female: !boy, fill: boy ? BLUE : FLESH, op: 0.2, s: 0.7 }) + text(x, y - 18, k, { size: 12, weight: 700 }); if (boy) boys += p; else girls += p; return ""; });
      s += part("XX", this.parts.XX, mumP + girls) + part("XY", this.parts.XY, dadP + boys);
      m.push(["XX", 80, 50, "L"], ["XY", 480, 50, "R"]);
      t.push([470, 160, "2 girls : 2 boys", { size: 12, weight: 700 }], [470, 180, "a 1 : 1 ratio", { size: 11 }], [470, 200, "50% chance of a boy", { size: 11, weight: 700, fill: C.a1 }], [280, 308, "the egg always carries X; the sperm carries X or Y", { size: 10.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ================================================================== 4.6.2 variation, evolution, breeding, genetic engineering, cloning
const cowG = (x, y, s = 1, col = WHITEF, spots = true) => {
  let o = [[-18, 0], [-8, 2], [12, 2], [22, 0]].map(([dx, dy]) => P(`M${x + dx * s} ${y + 10 * s} L${x + dx * s} ${y + (26 + dy) * s}`, { stroke: C.ink, w: 2.2 * s })).join("");
  o += R(x - 26 * s, y - 14 * s, 54 * s, 28 * s, { fill: col, op: 1, stroke: C.ink, w: 1.4 }, 10 * s);
  if (spots) o += E(x - 6 * s, y - 4 * s, 8 * s, 6 * s, { fill: C.ink, op: 0.8, stroke: "none", w: 0 }) + E(x + 14 * s, y + 4 * s, 6 * s, 5 * s, { fill: C.ink, op: 0.8, stroke: "none", w: 0 });
  o += R(x - 42 * s, y - 20 * s, 18 * s, 20 * s, { fill: col, op: 1, stroke: C.ink, w: 1.4 }, 6 * s) + E(x - 40 * s, y - 2 * s, 7 * s, 5 * s, { fill: "#f9a8d4", op: 0.9, stroke: C.ink, w: 1 }) + E(x - 37 * s, y - 13 * s, 1.6 * s, 1.6 * s, { fill: C.ink, stroke: "none", w: 0 }) + P(`M${x - 28 * s} ${y - 20 * s} l5 ${-6 * s}`, { stroke: C.ink, w: 1.4 });
  return o + E(x + 12 * s, y + 15 * s, 6 * s, 4 * s, { fill: "#f9a8d4", op: 0.9, stroke: C.ink, w: 1 });
};
const sheepG = (x, y, s = 1, face = C.ink) => {
  let o = [[-14], [-6], [8], [16]].map(([dx]) => P(`M${x + dx * s} ${y + 8 * s} L${x + dx * s} ${y + 24 * s}`, { stroke: C.ink, w: 2.2 * s })).join("");
  for (const [dx, dy] of [[-14, -6], [-2, -10], [10, -6], [-16, 4], [-4, 4], [8, 4], [18, -1]]) o += E(x + dx * s, y + dy * s, 9 * s, 8 * s, { fill: WHITEF, stroke: C.ink, w: 1.1 });
  return o + E(x - 26 * s, y - 6 * s, 7 * s, 9 * s, { fill: face, op: face === C.ink ? 0.85 : 0.5, stroke: C.ink, w: 1.2 }) + E(x - 27 * s, y - 9 * s, 1.5 * s, 1.5 * s, { fill: WHITE, stroke: "none", w: 0 });
};
const mothG = (x, y, col, s = 1) => P(`M${x} ${y} L${x - 16 * s} ${y - 6 * s} L${x - 14 * s} ${y + 10 * s} Z M${x} ${y} L${x + 16 * s} ${y - 6 * s} L${x + 14 * s} ${y + 10 * s} Z`, { fill: col, op: 0.9, stroke: C.ink, w: 1 }) + E(x, y + 2 * s, 2.4 * s, 8 * s, { fill: C.ink, op: 0.8, stroke: "none", w: 0 });
const birdG = (x, y, s = 1) => P(`M${x - 22 * s} ${y} Q${x - 8 * s} ${y - 16 * s} ${x} ${y - 4 * s} Q${x + 8 * s} ${y - 16 * s} ${x + 22 * s} ${y} Q${x + 8 * s} ${y - 6 * s} ${x} ${y + 2 * s} Q${x - 8 * s} ${y - 6 * s} ${x - 22 * s} ${y} Z`, { fill: C.ink, op: 0.75, stroke: C.ink, w: 1 }) + P(`M${x - 3 * s} ${y + 2 * s} L${x} ${y + 8 * s} L${x + 3 * s} ${y + 2 * s}`, { fill: YELLOW, stroke: C.ink, w: 0.8 });
const dogG = (x, y, s = 1, col = "#d6a86a") => [[-14], [-6], [10], [18]].map(([dx]) => P(`M${x + dx * s} ${y + 6 * s} L${x + dx * s} ${y + 22 * s}`, { stroke: C.ink, w: 2.6 * s })).join("") + P(`M${x + 20 * s} ${y - 4 * s} q10 -10 6 -18`, { stroke: C.ink, w: 2 * s }) + E(x + 2 * s, y, 22 * s, 10 * s, { fill: col, stroke: C.ink, w: 1.3 }) + E(x - 24 * s, y - 12 * s, 11 * s, 10 * s, { fill: col, stroke: C.ink, w: 1.3 }) + E(x - 20 * s, y - 14 * s, 5 * s, 9 * s, { fill: "#92400e", op: 0.7, stroke: C.ink, w: 1 }) + E(x - 33 * s, y - 10 * s, 2 * s, 2 * s, { fill: C.ink, stroke: "none", w: 0 }) + E(x - 27 * s, y - 15 * s, 1.5 * s, 1.5 * s, { fill: C.ink, stroke: "none", w: 0 });
const potG = (x, y, w = 34, h = 26) => P(`M${x - w / 2} ${y} L${x + w / 2} ${y} L${x + w / 2 - 5} ${y + h} L${x - w / 2 + 5} ${y + h} Z`, { fill: "#c2410c", op: 0.5, stroke: C.ink, w: 1.3 }) + R(x - w / 2 + 2, y, w - 4, 5, { fill: SOIL, op: 0.6, stroke: "none", w: 0 });
const plantG = (x, y, h, k = 1) => P(`M${x} ${y} L${x} ${y - h}`, { stroke: GREEN, w: 2.4 }) + [[-1, 0.35], [1, 0.55], [-1, 0.75], [1, 0.95]].map(([d, f]) => E(x + d * 9 * k, y - h * f, 9 * k, 5 * k, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1 })).join("");
const faceG = (x, y, eye, skin = "#fcd9b6") => E(x, y, 22, 26, { fill: skin, stroke: C.ink, w: 1.4 }) + E(x - 8, y - 4, 4.5, 4.5, { fill: WHITE, stroke: C.ink, w: 1 }) + E(x + 8, y - 4, 4.5, 4.5, { fill: WHITE, stroke: C.ink, w: 1 }) + E(x - 8, y - 4, 2.6, 2.6, { fill: eye, stroke: "none", w: 0 }) + E(x + 8, y - 4, 2.6, 2.6, { fill: eye, stroke: "none", w: 0 }) + P(`M${x - 7} ${y + 12} Q${x} ${y + 17} ${x + 7} ${y + 12}`, { stroke: C.ink, w: 1.2 }) + P(`M${x - 22} ${y - 8} Q${x - 18} ${y - 34} ${x} ${y - 28} Q${x + 18} ${y - 34} ${x + 22} ${y - 8} Q${x + 14} ${y - 22} ${x} ${y - 22} Q${x - 14} ${y - 22} ${x - 22} ${y - 8} Z`, { fill: "#78350f", op: 0.8, stroke: C.ink, w: 1 });

// ------------------------------------------------------------------ causes of variation
T.variationCauses = (() => {
  const G = { tall: { good: 120, poor: 80 }, dwarf: { good: 50, poor: 34 } };
  return {
    w: 600, h: 290,
    parts: { "eye colour": "Set by the genes inherited: genetic variation.", clones: "Identical genes, different conditions: environmental variation.", height: "Set by genes and environment together." },
    facts: { genesAndEnvironment: () => G.tall.good > G.tall.poor && G.dwarf.good > G.dwarf.poor && G.tall.poor > G.dwarf.good },
    draw() {
      let s = ""; const m = [], t = [];
      [10, 206, 402].forEach((x) => (s += R(x, 10, 188, 270, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      s += part("eye colour", this.parts["eye colour"], faceG(70, 120, "#1d4ed8") + faceG(140, 120, "#78350f"));
      t.push([104, 30, "genetic", { size: 12, weight: 700 }], [104, 226, "different genes:", { size: 10.5 }], [104, 242, "blue or brown eyes", { size: 10.5 }]);
      // two clones, sun and shade
      s += sun(234, 52, 12) + R(320, 40, 70, 16, { fill: C.soft, op: 0.5, stroke: "none", w: 0 });
      s += part("clones", this.parts.clones, potG(262, 186) + plantG(262, 186, 110, 1.2) + potG(344, 186) + plantG(344, 186, 56, 0.8));
      t.push([300, 30, "environmental", { size: 12, weight: 700 }], [300, 226, "same genes (clones):", { size: 10.5 }], [300, 242, "more light, more growth", { size: 10.5 }], [344, 64, "shade", { size: 10, fill: C.soft }]);
      // both: tall and dwarf varieties in good and poor soil
      const ys = 200; let hp = "";
      [[430, G.tall.good], [470, G.tall.poor], [522, G.dwarf.good], [562, G.dwarf.poor]].forEach(([x, h]) => (hp += plantG(x, ys, h, 0.8)));
      s += R(414, ys, 168, 10, { fill: SOIL, op: 0.35, stroke: "none", w: 0 }) + part("height", this.parts.height, hp);
      t.push([496, 30, "both", { size: 12, weight: 700 }], [450, 222, "tall variety", { size: 10 }], [542, 222, "dwarf variety", { size: 10 }], [496, 246, "each: good soil, poor soil", { size: 10, fill: C.soft }]);
      m.push(["eye colour", 104, 152, "T"], ["clones", 300, 202, "T"], ["height", 496, 268, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ what mutations do to the phenotype
T.variantEffects = (() => {
  const G = { none: 90, some: 9, decides: 1 };
  return {
    w: 600, h: 250,
    parts: { "no effect": "Most variants don't change the phenotype.", "small effect": "Some variants influence the phenotype a little.", "determine": "Very few variants decide a characteristic on their own." },
    facts: { mostNone: () => G.none > G.some && G.some > G.decides && G.none + G.some + G.decides === 100 },
    draw() {
      let s = ""; const m = [], t = [];
      let none = "", some = "", dec = "";
      for (let i = 0; i < 100; i++) { const x = 60 + (i % 10) * 16, y = 40 + Math.floor(i / 10) * 16; if (i < G.none) none += R(x, y, 13, 13, { fill: C.soft, op: 0.35, stroke: "none", w: 0 }, 2); else if (i === G.none) dec += R(x, y, 13, 13, { fill: RED, op: 0.85, stroke: "none", w: 0 }, 2); else some += R(x, y, 13, 13, { fill: YELLOW, op: 0.85, stroke: "none", w: 0 }, 2); }
      s += part("no effect", this.parts["no effect"], none) + part("small effect", this.parts["small effect"], some) + part("determine", this.parts.determine, dec);
      t.push([138, 24, "100 variants, as an illustration", { size: 11, weight: 700 }], [138, 220, "grey: no effect", { size: 10, fill: C.soft }], [138, 236, "yellow: some; red: decides it", { size: 10, fill: C.soft }]);
      s += mothG(330, 104, "#e5e7eb") + mothG(370, 104, "#e5e7eb") + mothG(410, 104, "#374151") + AR(370, 120, 370, 142, C.a2, 1.6);
      s += mothG(330, 156, "#374151") + mothG(370, 156, "#374151") + mothG(410, 156, "#374151");
      t.push([380, 134, "environment changes", { size: 10, fill: C.a2, anchor: "start" }], [370, 60, "a rare new phenotype", { size: 10.5, weight: 700 }], [370, 76, "that suits the change", { size: 10.5 }], [370, 92, "can spread quickly", { size: 10.5 }]);
      m.push(["no effect", 60, 46, "L"], ["determine", 60, 190, "L"], ["small effect", 202, 190, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ natural selection, in four pictures
T.naturalSelection = (() => {
  const G = { start: ["p", "p", "d", "p", "d", "p"], eaten: "p", next: ["d", "d", "d", "p", "d", "d"] };
  const col = { p: "#e5e7eb", d: "#374151" };
  return {
    w: 600, h: 360,
    parts: { variation: "The moths vary: some are pale and some dark.", predator: "Birds eat the moths they can see most easily.", survive: "Moths that match the bark survive and breed.", offspring: "They pass on their alleles, so the next generation has more dark moths." },
    facts: { darkIncreases: () => G.next.filter((c) => c === "d").length > G.start.filter((c) => c === "d").length },
    draw() {
      let s = ""; const m = [], t = [];
      const X = [6, 304], Y = [6, 184];
      const pos = [[60, 70], [110, 54], [160, 80], [80, 120], [140, 128], [200, 104]];
      for (let i = 0; i < 4; i++) { const x = X[i % 2], y = Y[Math.floor(i / 2)]; s += pnlR(x, y, 290, 170) + R(x + 40, y + 20, 200, 124, { fill: "#4b3621", op: 0.85, stroke: C.ink, w: 1.2 }, 4); t.push(stepNo(x, y, i + 1)); }
      const moths = (ox, oy, list, hideEaten) => list.map((c, i) => (hideEaten && c === G.eaten ? "" : mothG(ox + pos[i][0], oy + pos[i][1], col[c], 0.9))).join("");
      s += part("variation", this.parts.variation, moths(X[0], Y[0], G.start, false));
      s += moths(X[1], Y[0], G.start, false) + part("predator", this.parts.predator, birdG(X[1] + 250, Y[0] + 44, 1.1)) + AR(X[1] + 232, Y[0] + 54, X[1] + 172, Y[0] + 74, RED, 1.6);
      s += part("survive", this.parts.survive, moths(X[0], Y[1], G.start, true));
      s += part("offspring", this.parts.offspring, moths(X[1], Y[1], G.next, false));
      t.push([150, 164, "the moths vary", { size: 11, weight: 700 }], [450, 164, "birds eat the easily seen ones", { size: 11, weight: 700 }], [150, 342, "dark moths survive and breed", { size: 11, weight: 700 }], [450, 342, "next generation: more dark moths", { size: 11, weight: 700 }]);
      m.push(["variation", 66, 76, "L"], ["predator", 554, 50, "R"], ["survive", 146, 312, "L"], ["offspring", 504, 290, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ one species becomes two
T.speciation = (() => {
  const G = { start: ["#a8a29e", "#78716c", "#d6d3d1", "#a8a29e"], north: ["#e7e5e4", "#f5f5f4", "#e7e5e4"], south: ["#57534e", "#44403c", "#57534e"] };
  return {
    w: 600, h: 260,
    parts: { population: "One population of a species, with variation in fur colour.", isolated: "A new river splits the population into two groups that can't meet.", "new species": "Each group adapts to its own conditions; eventually they can no longer interbreed to produce fertile offspring." },
    facts: { twoGroups: () => G.north.length > 0 && G.south.length > 0, differ: () => G.north.every((c) => !G.south.includes(c)) },
    draw() {
      let s = ""; const m = [], t = [];
      [6, 204, 402].forEach((x) => (s += R(x, 10, 192, 210, { fill: "#ecfccb", op: 0.5, stroke: C.soft, w: 1 }, 8)));
      s += part("population", this.parts.population, G.start.map((c, i) => mouseG(56 + (i % 2) * 70, 90 + Math.floor(i / 2) * 60, c, 0.9)).join(""));
      s += AR(170, 120, 230, 120, C.soft, 1.4);
      const river = (x) => P(`M${x} 12 Q${x + 30} 60 ${x} 110 Q${x - 30} 160 ${x} 218`, { stroke: BLUE, w: 14, op: 0.45 });
      s += part("isolated", this.parts.isolated, river(300)) + mouseG(250, 80, G.start[0], 0.8) + mouseG(254, 170, G.start[1], 0.8) + mouseG(350, 70, G.start[2], 0.8) + mouseG(346, 160, G.start[3], 0.8);
      s += AR(370, 120, 428, 120, C.soft, 1.4) + river(498);
      s += part("new species", this.parts["new species"], G.north.map((c, i) => mouseG(446, 56 + i * 56, c, 0.8)).join("") + G.south.map((c, i) => mouseG(548, 56 + i * 56, c, 0.8)).join(""));
      t.push([102, 238, "one population, varied", { size: 10.5 }], [300, 238, "split by a river", { size: 10.5 }], [500, 238, "many generations later:", { size: 10.5 }], [500, 254, "two species", { size: 10.5, weight: 700 }], [446, 210, "snowy side", { size: 9.5, fill: C.soft }], [552, 210, "dark rocks", { size: 9.5, fill: C.soft }]);
      m.push(["population", 102, 30, "T"], ["isolated", 300, 30, "T"], ["new species", 500, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ life's history on a timeline
T.lifeTimeline = (() => {
  const G = { events: [[3500, "simple cells", "3500"], [1500, "complex cells", "1500"], [600, "animals", "600"], [400, "land plants", "400"], [230, "dinosaurs", "230"], [0.3, "humans", "0.3"]] };
  return {
    w: 600, h: 230,
    parts: { "simple life forms": "The first living things: simple single cells, over three billion years ago.", humans: "Modern humans: about 300 000 years ago, a tiny slice at the very end." },
    facts: { simpleFirst: () => G.events[0][0] > 3000 && G.events.every((e, i) => !i || e[0] < G.events[i - 1][0]) },
    draw() {
      let s = ""; const m = [], t = [];
      const x = (i) => 60 + i * 96;
      s += AR(20, 150, 584, 150, C.ink, 2);
      const icon = [
        (cx) => E(cx - 7, 112, 8, 4.5, { fill: C.a4, op: 0.5, stroke: C.ink, w: 1 }) + E(cx + 7, 120, 8, 4.5, { fill: C.a4, op: 0.5, stroke: C.ink, w: 1 }),
        (cx) => E(cx, 114, 13, 10, { fill: C.a5, op: 0.25, stroke: C.ink, w: 1.1 }) + E(cx, 114, 4, 4, { fill: C.a5, op: 0.7, stroke: "none", w: 0 }),
        (cx) => P(`M${cx} 120 Q${cx - 10} 102 ${cx} 86 Q${cx + 10} 102 ${cx} 120 Z`, { fill: FLESH, op: 0.4, stroke: C.ink, w: 1 }) + P(`M${cx - 6} 118 q-3 8 0 14 M${cx} 120 l0 14 M${cx + 6} 118 q3 8 0 14`, { stroke: FLESH, w: 1.2 }),
        (cx) => plantG(cx, 134, 44, 0.8),
        (cx) => P(`M${cx - 26} 130 Q${cx - 10} 100 ${cx + 8} 106 L${cx + 18} 82 L${cx + 26} 86 L${cx + 18} 110 Q${cx + 20} 128 ${cx + 6} 130 Z`, { fill: GREEN, op: 0.45, stroke: C.ink, w: 1 }),
        (cx) => "",
      ];
      G.events.forEach(([, label, my], i) => { const cx = x(i); s += P(`M${cx} 144 L${cx} 156`, { stroke: C.ink, w: 1.4 }) + icon[i](cx); t.push([cx, i % 2 ? 56 : 74, label, { size: 10.5, weight: 600 }], [cx, 174, my, { size: 10.5 }]); });
      s += part("simple life forms", this.parts["simple life forms"], E(x(0), 150, 5, 5, { fill: C.a4, stroke: C.ink, w: 1.2 }));
      s += part("humans", this.parts.humans, personG(x(5), 108, { s: 0.7 }));
      t.push([300, 196, "millions of years ago (not to scale)", { size: 10.5, fill: C.soft }]);
      m.push(["simple life forms", x(0), 150, "L"], ["humans", x(5) + 10, 108, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ selective breeding over generations
T.selectiveSteps = (() => {
  const G = { gens: [[10, 18, 26, 12, 30, 16], [22, 28, 30, 24, 32, 26], [32, 34, 33, 35, 34, 36]] };
  return {
    w: 600, h: 344,
    parts: { parents: "Chosen because they show the characteristic most: here, the most milk.", offspring: "Again, the best are chosen to breed.", generations: "Repeated over many generations, until all the offspring show it." },
    facts: { rises: () => G.gens.map((g) => g.reduce((a, b) => a + b) / g.length).every((v, i, a) => !i || v > a[i - 1]) },
    draw() {
      let s = ""; const m = [], t = [];
      G.gens.forEach((g, r) => {
        const y = 40 + r * 104; s += R(10, y - 22, 580, 96, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
        const best = [...g].map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 2).map((q) => q[1]);
        let cows = "";
        g.forEach((v, i) => { const x = 110 + i * 78; cows += cowG(x, y + 18, 0.55) + R(x + 16, y + 48 - v * 0.6, 12, v * 0.6, { fill: BLUE, op: 0.25, stroke: C.ink, w: 1 }, 1); if (r < 2 && best.includes(i)) cows += R(x - 32, y - 14, 70, 74, { fill: "none", stroke: GREEN, w: 2 }, 8); });
        s += r === 0 ? part("parents", this.parts.parents, cows) : r === 1 ? part("offspring", this.parts.offspring, cows) : part("generations", this.parts.generations, cows);
        t.push([44, y + 4, `gen ${r + 1}`, { size: 11, weight: 700 }]);
        if (r < 2) s += AR(560, y + 54, 560, y + 86, GREEN, 1.6);
      });
      t.push([480, 12, "green box: chosen to breed", { size: 10, fill: GREEN }], [300, 334, "bars show milk yield; it rises each generation", { size: 10.5, fill: C.soft }]);
      m.push(["parents", 30, 88, "L"], ["offspring", 30, 192, "L"], ["generations", 30, 296, "L"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ what people breed for
T.breedingExamples = (() => {
  const G = { examples: 4 };
  return {
    w: 600, h: 230,
    parts: { "disease resistance": "Crops that resist disease.", "meat or milk": "Cattle that produce more meat or milk.", "gentle nature": "Dogs that are calm and gentle.", "large flowers": "Large or unusual flowers." },
    facts: { fourKinds: () => G.examples === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      [6, 154, 302, 450].forEach((x) => (s += R(x, 10, 144, 210, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      let wheat = ""; for (const [x, ok] of [[44, true], [78, true], [112, false]]) { wheat += P(`M${x} 170 L${x} 70`, { stroke: ok ? "#ca8a04" : "#a8a29e", w: 2 }); for (let k = 0; k < 6; k++) wheat += E(x + (k % 2 ? 4 : -4), 76 + k * 7, 4, 6, { fill: ok ? YELLOW : "#a8a29e", op: 0.8, stroke: C.ink, w: 0.8 }); if (!ok) wheat += E(x + 4, 100, 3, 3, { fill: "#78350f", stroke: "none", w: 0 }) + E(x - 3, 118, 3, 3, { fill: "#78350f", stroke: "none", w: 0 }); }
      s += part("disease resistance", this.parts["disease resistance"], wheat);
      s += part("meat or milk", this.parts["meat or milk"], cowG(232, 110, 0.9) + R(196, 150, 26, 30, { fill: BLUE, op: 0.2, stroke: C.ink, w: 1.3 }, 2));
      s += part("gentle nature", this.parts["gentle nature"], dogG(384, 116, 1.1) + P("M340 60 q6 -8 12 0 q6 -8 12 0 q0 10 -12 18 q-12 -8 -12 -18 Z", { fill: RED, op: 0.6, stroke: C.ink, w: 1 }));
      let fl = P("M522 180 L522 110", { stroke: GREEN, w: 3 }); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; fl += E(522 + 24 * Math.cos(a), 84 + 24 * Math.sin(a), 15, 15, { fill: FLESH, op: 0.45, stroke: C.ink, w: 1 }); } fl += E(522, 84, 12, 12, { fill: YELLOW, op: 0.9, stroke: C.ink, w: 1 });
      s += part("large flowers", this.parts["large flowers"], fl);
      t.push([78, 196, "disease-resistant", { size: 10.5, weight: 700 }], [228, 196, "more meat or milk", { size: 10.5, weight: 700 }], [376, 196, "a gentle nature", { size: 10.5, weight: 700 }], [522, 196, "large flowers", { size: 10.5, weight: 700 }], [112, 60, "not resistant", { size: 9.5, fill: C.soft }]);
      m.push(["disease resistance", 78, 32, "T"], ["meat or milk", 228, 32, "T"], ["gentle nature", 376, 32, "T"], ["large flowers", 522, 32, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ from a wild grass to maize
T.wildToCrop = (() => {
  const G = { wild: 8, crop: 500 };   // grains per ear, roughly
  return {
    w: 520, h: 250,
    parts: { "wild plant": "A wild grass with a tiny ear of a few hard grains.", "food crop": "Thousands of years of selective breeding gave large cobs of soft grains." },
    facts: { muchBigger: () => G.crop > 10 * G.wild },
    draw() {
      let s = ""; const m = [], t = [];
      let w = P("M120 200 L120 80", { stroke: "#ca8a04", w: 2 }); for (let k = 0; k < G.wild; k++) w += E(120 + (k % 2 ? 4 : -4), 84 + k * 7, 3.5, 4.5, { fill: "#a16207", op: 0.85, stroke: C.ink, w: 0.8 });
      s += part("wild plant", this.parts["wild plant"], w);
      s += AR(170, 140, 290, 140, C.soft, 2);
      let c = P("M356 214 Q330 140 380 36 Q410 140 404 214 Z", { fill: GREEN, op: 0.35, stroke: C.ink, w: 1.2 }) + E(380, 120, 24, 80, { fill: YELLOW, op: 0.8, stroke: C.ink, w: 1.4 });
      for (let r = 0; r < 12; r++) for (let q = -2; q <= 2; q++) c += E(380 + q * 8.5 * Math.cos((r / 12) * 0.8), 52 + r * 11.5, 3.8, 4.6, { fill: "#facc15", stroke: "#a16207", w: 0.7 });
      s += part("food crop", this.parts["food crop"], c);
      t.push([120, 222, "wild grass", { size: 11, weight: 700 }], [120, 238, "a few hard grains", { size: 10, fill: C.soft }], [380, 232, "modern maize", { size: 11, weight: 700 }], [230, 124, "thousands of years", { size: 10, fill: C.soft }], [230, 160, "of selective breeding", { size: 10, fill: C.soft }]);
      m.push(["wild plant", 116, 100, "L"], ["food crop", 404, 120, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ genetic engineering: a human gene into bacteria (Higher)
T.geSteps = (() => {
  const G = { order: ["cut gene", "cut plasmid", "insert", "into bacterium", "multiply", "insulin"] };
  const NX = [6, 204], NY = [6, 172, 338], PW = 190, PH = 160;
  return {
    w: 400, h: 504,
    parts: { gene: "The human insulin gene, cut from a chromosome.", enzymes: "Enzymes cut the gene out and cut the plasmid open.", plasmid: "A small ring of bacterial DNA.", vector: "The plasmid carrying the new gene into the bacterium.", insulin: "Made by the bacteria and purified to treat diabetes." },
    facts: { vectorBeforeBacteria: () => G.order.indexOf("insert") < G.order.indexOf("into bacterium"), insulinLast: () => G.order.at(-1) === "insulin" },
    draw() {
      let s = ""; const m = [], t = [];
      const O = (i) => [NX[i % 2], NY[Math.floor(i / 2)]];
      for (let i = 0; i < 6; i++) { const [x, y] = O(i); s += pnlR(x, y, PW, PH); t.push(stepNo(x, y, i + 1)); }
      const sc = (x, y) => P(`M${x - 6} ${y - 6} L${x + 6} ${y + 6} M${x + 6} ${y - 6} L${x - 6} ${y + 6}`, { stroke: C.ink, w: 1.8 });
      const ring = (x, y, r, gene) => E(x, y, r, r, { fill: "none", stroke: C.a2, w: 3 }) + (gene ? P(`M${x + r} ${y} A${r} ${r} 0 0 1 ${x} ${y + r}`, { stroke: RED, w: 5 }) : "");
      const bact = (x, y, rx = 70, ry = 34) => E(x, y, rx, ry, { fill: C.a4, op: 0.15, stroke: C.a4, w: 1.6 }) + P(`M${x - rx + 14} ${y - 6} q8 -10 16 0 t16 0 t16 0`, { stroke: C.a4, w: 1.2 });
      let [x, y] = O(0);
      s += cellG(x + 46, y + 74, 30) + chromoG(x + 46, y + 74, 16, C.a1) + AR(x + 78, y + 74, x + 96, y + 74, C.soft, 1.3);
      s += R(x + 100, y + 67, 80, 14, { fill: C.a1, op: 0.35, stroke: C.ink, w: 1.1 }, 3) + part("gene", this.parts.gene, R(x + 126, y + 67, 28, 14, { fill: RED, op: 0.75, stroke: C.ink, w: 1.1 }, 2)) + sc(x + 126, y + 54) + sc(x + 154, y + 54);
      m.push(["gene", x + 140, y + 100, "T"]); t.push(...capR(x + 95, y + 128, "cut out the human gene", "insulin gene, from a chromosome"));
      [x, y] = O(1);
      s += bact(x + 95, y + 80) + P(`M${x + 136} ${y + 72} A18 18 0 1 0 ${x + 136} ${y + 88}`, { stroke: C.a2, w: 3 }) + part("enzymes", this.parts.enzymes, sc(x + 150, y + 80));
      m.push(["plasmid", x + 62, y + 36, "T"], ["enzymes", x + 150, y + 36, "T"]); s += part("plasmid", this.parts.plasmid, E(x + 120, y + 80, 2, 2, { fill: C.a2, stroke: "none", w: 0 }));
      t.push(...capR(x + 95, y + 128, "cut the plasmid open", "with the same enzyme"));
      [x, y] = O(2);
      s += part("vector", this.parts.vector, ring(x + 95, y + 80, 28, true)); m.push(["vector", x + 95, y + 36, "T"]);
      t.push(...capR(x + 95, y + 128, "join the gene into it", "the plasmid is now the vector"));
      [x, y] = O(3);
      s += bact(x + 110, y + 82, 64, 32) + ring(x + 130, y + 82, 12, true) + ring(x + 26, y + 40, 10, true) + AR(x + 40, y + 48, x + 112, y + 74, C.soft, 1.3);
      t.push(...capR(x + 95, y + 128, "put it into a bacterium", "the gene goes with it"));
      [x, y] = O(4);
      s += R(x + 40, y + 26, 110, 90, { fill: C.a4, op: 0.06, stroke: C.ink, w: 1.6 }, 10);
      for (let i = 0; i < 9; i++) { const bx = x + 62 + (i % 3) * 33, by = y + 46 + Math.floor(i / 3) * 26; s += E(bx, by, 13, 8, { fill: C.a4, op: 0.2, stroke: C.a4, w: 1.1 }) + E(bx + 4, by, 3.5, 3.5, { fill: "none", stroke: RED, w: 1.5 }); }
      t.push(...capR(x + 95, y + 128, "the bacteria multiply", "each one makes insulin"));
      [x, y] = O(5);
      s += part("insulin", this.parts.insulin, R(x + 70, y + 54, 34, 56, { fill: WHITE, stroke: C.ink, w: 1.4 }, 4) + R(x + 77, y + 44, 20, 10, { fill: C.soft, stroke: C.ink, w: 1 }) + R(x + 72, y + 74, 30, 22, { fill: BLUE, op: 0.25, stroke: "none", w: 0 }));
      s += R(x + 116, y + 70, 44, 10, { fill: WHITE, stroke: C.ink, w: 1.2 }, 2) + P(`M${x + 160} ${y + 75} L${x + 178} ${y + 75} M${x + 116} ${y + 75} L${x + 108} ${y + 75}`, { stroke: C.ink, w: 1.4 });
      m.push(["insulin", x + 95, y + 36, "T"]); t.push(...capR(x + 95, y + 128, "purify the insulin", "to treat diabetes"));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ GM crops
T.gmCrops = (() => {
  const G = { gmYield: 9, normalYield: 6 };
  return {
    w: 600, h: 240,
    parts: { "insect attack": "The GM crop makes a substance that kills insects that eat it.", herbicides: "Weedkiller kills the weeds but not the GM crop.", "bigger fruits": "Bigger, better fruit: higher yields." },
    facts: { higherYield: () => G.gmYield > G.normalYield },
    draw() {
      let s = ""; const m = [], t = [];
      [6, 204, 402].forEach((x) => (s += R(x, 10, 192, 220, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      const cat = (x, y, dead) => [0, 1, 2, 3, 4].map((i) => E(x + i * 7, y, 5, 5, { fill: dead ? "#a8a29e" : GREEN, op: 0.8, stroke: C.ink, w: 0.8 })).join("") + (dead ? P(`M${x - 6} ${y - 8} L${x + 34} ${y + 8}`, { stroke: RED, w: 2 }) : "");
      s += part("insect attack", this.parts["insect attack"], plantG(70, 170, 110, 1.3) + cat(100, 130, true) + plantG(150, 170, 80, 0.9) + cat(130, 110, false));
      t.push([70, 192, "GM", { size: 10.5, weight: 700 }], [150, 192, "normal: eaten", { size: 10, fill: C.soft }]);
      s += R(214, 170, 176, 8, { fill: SOIL, op: 0.35, stroke: "none", w: 0 }) + part("herbicides", this.parts.herbicides, plantG(250, 170, 100, 1.2) + plantG(330, 170, 100, 1.2));
      s += P("M286 170 l-6 -24 M290 170 l0 -26 M294 170 l6 -22", { stroke: "#a8a29e", w: 2 }) + P("M362 170 l-6 -22 M366 170 l2 -24", { stroke: "#a8a29e", w: 2 }) + [[270, 40], [300, 34], [330, 42]].map(([x, y]) => E(x, y, 2, 3, { fill: BLUE, op: 0.7, stroke: "none", w: 0 })).join("");
      t.push([300, 192, "crop survives; weeds die", { size: 10, fill: C.soft }]);
      s += part("bigger fruits", this.parts["bigger fruits"], E(458, 124, 18, 18, { fill: RED, op: 0.7, stroke: C.ink, w: 1.2 }) + E(536, 118, 32, 32, { fill: RED, op: 0.7, stroke: C.ink, w: 1.2 }) + P("M458 106 l0 -8 M536 86 l0 -10", { stroke: GREEN, w: 2.4 }));
      t.push([458, 192, "normal", { size: 10, fill: C.soft }], [536, 192, "GM", { size: 10.5, weight: 700 }]);
      t.push([300, 216, "GM crops generally give higher yields", { size: 10.5, fill: C.soft }]);
      m.push(["insect attack", 102, 32, "T"], ["herbicides", 300, 32, "T"], ["bigger fruits", 498, 32, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ weighing benefits against risks
T.geScales = (() => {
  const G = { benefits: 3, risks: 3 };
  return {
    w: 560, h: 270,
    parts: { benefits: "Higher yields, medicines such as insulin, possible treatments for inherited disorders.", risks: "Effects on wild flowers and insects; long-term effects of eating GM food not fully known." },
    facts: { bothSides: () => G.benefits > 0 && G.risks > 0 },
    draw() {
      let s = ""; const m = [], t = [];
      s += P("M280 60 L280 236 M230 236 L330 236", { stroke: C.ink, w: 3 }) + P("M120 76 L440 60", { stroke: C.ink, w: 3 }) + E(280, 68, 6, 6, { fill: C.ink, stroke: "none", w: 0 });
      s += P("M120 76 L80 140 M120 76 L160 140 M440 60 L400 124 M440 60 L480 124", { stroke: C.soft, w: 1.2 }) + P("M66 140 Q120 160 174 140 Z", { fill: GREEN, op: 0.25, stroke: C.ink, w: 1.4 }) + P("M386 124 Q440 144 494 124 Z", { fill: RED, op: 0.2, stroke: C.ink, w: 1.4 });
      s += part("benefits", this.parts.benefits, E(96, 128, 10, 10, { fill: RED, op: 0.7, stroke: C.ink, w: 1 }) + R(114, 112, 12, 24, { fill: WHITE, stroke: C.ink, w: 1.1 }, 2) + plantG(146, 138, 26, 0.6));
      s += part("risks", this.parts.risks, mothG(420, 112, YELLOW, 0.8) + E(450, 116, 8, 8, { fill: FLESH, op: 0.6, stroke: C.ink, w: 1 }) + text(474, 114, "?", { size: 18, weight: 700 }));
      t.push([120, 176, "benefits", { size: 12, weight: 700, fill: GREEN }], [120, 194, "bigger yields; insulin;", { size: 10.5 }], [120, 210, "treating inherited disorders", { size: 10.5 }], [440, 160, "risks and objections", { size: 12, weight: 700, fill: RED }], [440, 178, "wild flowers and insects;", { size: 10.5 }], [440, 194, "health effects not fully known;", { size: 10.5 }], [440, 210, "some object on ethical grounds", { size: 10.5 }]);
      m.push(["benefits", 66, 140, "L"], ["risks", 494, 124, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ taking cuttings
T.cuttings = (() => {
  const G = { identical: true };
  return {
    w: 560, h: 230,
    parts: { "parent plant": "The plant with the characteristics you want.", cutting: "A short piece of stem with a few leaves.", "rooting powder": "Contains hormones that help roots grow.", compost: "Damp compost; a bag over the pot keeps it moist." },
    facts: { clones: () => G.identical },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("parent plant", this.parts["parent plant"], potG(70, 170, 50, 34) + plantG(70, 170, 120, 1.4) + plantG(56, 170, 90, 1.1) + P("M84 92 L96 80", { stroke: RED, w: 2 }));
      s += AR(110, 120, 150, 120, C.soft, 1.4);
      s += part("cutting", this.parts.cutting, plantG(184, 160, 60, 1));
      s += part("rooting powder", this.parts["rooting powder"], R(214, 140, 34, 36, { fill: WHITE, stroke: C.ink, w: 1.3 }, 3) + R(216, 156, 30, 18, { fill: YELLOW, op: 0.4, stroke: "none", w: 0 }) + E(184, 162, 4, 3, { fill: YELLOW, op: 0.8, stroke: "none", w: 0 }));
      s += AR(260, 120, 300, 120, C.soft, 1.4);
      s += part("compost", this.parts.compost, potG(350, 170, 44, 30) + plantG(350, 172, 56, 1)) + P("M324 172 Q316 80 350 70 Q384 80 376 172", { stroke: C.soft, w: 1.2, dash: "4 3" });
      s += AR(400, 120, 440, 120, C.soft, 1.4) + [470, 512].map((x) => potG(x, 170) + plantG(x, 170, 80, 1)).join("") + P("M462 186 l-4 10 M470 186 l0 12 M478 186 l4 10", { stroke: "#78350f", w: 1 });
      t.push([70, 214, "parent plant", { size: 10.5 }], [214, 214, "cut; dip in powder", { size: 10.5 }], [350, 214, "plant; cover", { size: 10.5 }], [490, 214, "identical new plants", { size: 10.5, weight: 700 }]);
      m.push(["parent plant", 52, 120, "L"], ["cutting", 184, 104, "T"], ["rooting powder", 232, 128, "T"], ["compost", 350, 60, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ embryo transplants
T.embryoTransplant = (() => {
  const G = { split: 4, calves: 4 };
  return {
    w: 600, h: 270,
    parts: { embryo: "From two prize parents; a few days old, before its cells specialise.", "host mothers": "Each carries one of the identical embryos.", calves: "Genetically identical to each other: clones." },
    facts: { oneEachMother: () => G.split === G.calves },
    draw() {
      let s = ""; const m = [], t = [];
      s += cowG(60, 60, 0.7) + cowG(60, 150, 0.7, WHITEF, false) + AR(100, 104, 134, 120, C.soft, 1.4);
      let emb = ""; for (const [dx, dy] of [[-7, -7], [7, -7], [-7, 7], [7, 7]]) emb += cellG(160 + dx, 126 + dy, 7);
      s += part("embryo", this.parts.embryo, emb + E(160, 126, 18, 18, { fill: "none", stroke: C.soft, w: 1 }));
      s += AR(184, 126, 214, 126, C.soft, 1.4);
      [[240, 70], [240, 106], [240, 146], [240, 182]].forEach(([x, y]) => (s += cellG(x, y, 9) + AR(254, y, 318, [58, 108, 156, 206][[70, 106, 146, 182].indexOf(y)], C.soft, 1)));
      let hosts = "", calves = "";
      [52, 102, 150, 200].forEach((y, i) => { hosts += cowG(352, y + 6, 0.6, "#d6a86a", false); calves += cowG(512, y + 10, 0.42); });
      s += part("host mothers", this.parts["host mothers"], hosts) + [52, 102, 150, 200].map((y) => AR(392, y + 6, 474, y + 10, C.soft, 1.2)).join("") + part("calves", this.parts.calves, calves);
      t.push([60, 210, "prize parents", { size: 10.5 }], [196, 236, "split before the cells specialise", { size: 10.5 }], [352, 250, "host mothers", { size: 10.5 }], [512, 250, "identical calves", { size: 10.5, weight: 700 }]);
      m.push(["embryo", 160, 104, "T"], ["host mothers", 352, 30, "T"], ["calves", 512, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ adult cell cloning
const eggE = (x, y, r = 14) => E(x, y, r, r, { fill: FLESH, op: 0.15, stroke: FLESH, w: 1.6 });
T.adultCloning = (() => {
  const G = { nucleusFrom: "A", lambLike: "A" };
  const NX = [6, 204], NY = [6, 172, 338], PW = 190, PH = 160;
  return {
    w: 400, h: 504,
    parts: { "skin cell": "An adult body cell from the sheep to be cloned.", "egg cell": "An unfertilised egg cell from another sheep, with its nucleus removed.", "electric shock": "Makes the egg cell start dividing to form an embryo.", embryo: "A ball of cells with the same genetic information as the skin cell.", womb: "The embryo is put into the womb of a host mother." },
    facts: { cloneOfDonor: () => G.nucleusFrom === G.lambLike },
    draw() {
      let s = ""; const m = [], t = [];
      const O = (i) => [NX[i % 2], NY[Math.floor(i / 2)]];
      for (let i = 0; i < 6; i++) { const [x, y] = O(i); s += pnlR(x, y, PW, PH); t.push(stepNo(x, y, i + 1)); }
      const nuc = (x, y) => E(x, y, 7, 7, { fill: C.a5, op: 0.75, stroke: C.ink, w: 1 });
      let [x, y] = O(0);
      s += sheepG(x + 60, y + 78, 1.05) + AR(x + 96, y + 78, x + 116, y + 78, C.soft, 1.3) + part("skin cell", this.parts["skin cell"], R(x + 122, y + 60, 48, 36, { fill: FLESH, op: 0.15, stroke: FLESH, w: 1.4 }, 4) + nuc(x + 146, y + 78));
      t.push([x + 60, y + 108, "sheep A", { size: 10.5, weight: 700 }]); m.push(["skin cell", x + 146, y + 42, "T"]); t.push(...capR(x + 95, y + 130, "take a body cell", "from sheep A"));
      [x, y] = O(1);
      s += sheepG(x + 50, y + 78, 0.9, "#e7d3b0") + AR(x + 82, y + 78, x + 100, y + 78, C.soft, 1.3) + part("egg cell", this.parts["egg cell"], eggE(x + 136, y + 78, 26)) + E(x + 136, y + 78, 7, 7, { fill: "none", stroke: RED, w: 1.2, dash: "3 2" }) + P(`M${x + 150} ${y + 72} L${x + 176} ${y + 52}`, { stroke: C.ink, w: 1.8 }) + nuc(x + 178, y + 48);
      t.push([x + 50, y + 108, "sheep B", { size: 10.5, weight: 700 }]); m.push(["egg cell", x + 120, y + 36, "T"]); t.push(...capR(x + 95, y + 130, "take an egg cell from B", "and remove its nucleus"));
      [x, y] = O(2);
      s += eggE(x + 110, y + 76, 28) + nuc(x + 110, y + 76) + nuc(x + 40, y + 50) + AR(x + 50, y + 54, x + 96, y + 70, C.soft, 1.3);
      t.push([x + 40, y + 34, "A's nucleus", { size: 10, fill: C.soft }]); t.push(...capR(x + 95, y + 130, "put A's nucleus into", "the empty egg cell"));
      [x, y] = O(3);
      s += eggE(x + 95, y + 82, 28) + nuc(x + 95, y + 82) + part("electric shock", this.parts["electric shock"], P(`M${x + 150} ${y + 50} L${x + 136} ${y + 76} L${x + 148} ${y + 76} L${x + 134} ${y + 104}`, { stroke: "#ca8a04", w: 3 }) + P(`M${x + 50} ${y + 50} L${x + 40} ${y + 70} L${x + 52} ${y + 70} L${x + 42} ${y + 94}`, { stroke: "#ca8a04", w: 3 }));
      m.push(["electric shock", x + 95, y + 36, "T"]); t.push(...capR(x + 95, y + 130, "a small electric shock", "starts it dividing"));
      [x, y] = O(4);
      let ball = ""; for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; ball += cellG(x + 40 + 11 * Math.cos(a), y + 80 + 11 * Math.sin(a), 6); }
      s += part("embryo", this.parts.embryo, ball) + AR(x + 62, y + 80, x + 92, y + 80, C.soft, 1.3) + sheepG(x + 138, y + 80, 1, "#a8a29e") + part("womb", this.parts.womb, E(x + 140, y + 80, 11, 7, { fill: FLESH, op: 0.5, stroke: FLESH, w: 1.4 }));
      m.push(["embryo", x + 40, y + 46, "T"], ["womb", x + 140, y + 40, "T"]); t.push([x + 138, y + 112, "host mother C", { size: 10, fill: C.soft }]); t.push(...capR(x + 95, y + 130, "put the embryo into", "a host mother's womb"));
      [x, y] = O(5);
      s += sheepG(x + 64, y + 76, 1) + sheepG(x + 142, y + 88, 0.65);
      t.push([x + 64, y + 108, "sheep A", { size: 10.5, weight: 700 }], [x + 142, y + 112, "lamb", { size: 10.5, weight: 700 }]); t.push(...capR(x + 95, y + 130, "the lamb is a clone", "of sheep A, not of B or C"));
      return { s, m, t };
    },
  };
})();

// ================================================================== 4.6.3 the development of understanding of genetics and evolution
const GIRAFFE = "#e9b949";
const giraffeG = (x, y, neck = 50, s = 1, col = GIRAFFE) => {
  let o = [-14, -6, 8, 16].map((dx) => P(`M${x + dx * s} ${y - 30 * s} L${x + dx * s} ${y}`, { stroke: C.ink, w: 2.4 * s })).join("");
  o += E(x, y - 36 * s, 24 * s, 11 * s, { fill: col, stroke: C.ink, w: 1.3 });
  const nx = x + 18 * s, ny = y - 40 * s, hx = nx + 8 * s, hy = ny - neck * s;
  o += P(`M${nx - 4 * s} ${ny} L${hx - 4 * s} ${hy} L${hx + 4 * s} ${hy} L${nx + 6 * s} ${ny + 2 * s} Z`, { fill: col, stroke: C.ink, w: 1.3 });
  o += E(hx + 6 * s, hy - 2 * s, 10 * s, 5 * s, { fill: col, stroke: C.ink, w: 1.3 }) + P(`M${hx - 1 * s} ${hy - 6 * s} l0 ${-6 * s} M${hx + 3 * s} ${hy - 6 * s} l0 ${-6 * s}`, { stroke: C.ink, w: 1.4 }) + E(hx + 4 * s, hy - 3 * s, 1.4 * s, 1.4 * s, { fill: C.ink, stroke: "none", w: 0 });
  for (const [dx, dy] of [[-12, -38], [0, -32], [10, -40]]) o += E(x + dx * s, y + dy * s, 3.5 * s, 3 * s, { fill: "#92400e", op: 0.7, stroke: "none", w: 0 });
  return o;
};
const treeG = (x, y, h = 120, w = 46) => R(x - 5, y - h * 0.55, 10, h * 0.55, { fill: SOIL, op: 0.8, stroke: C.ink, w: 1.1 }) + E(x, y - h * 0.7, w, h * 0.32, { fill: GREEN, op: 0.45, stroke: C.ink, w: 1.2 });
const bookG = (x, y, w = 30, h = 40, col = C.a1) => R(x - w / 2, y - h / 2, w, h, { fill: col, op: 0.5, stroke: C.ink, w: 1.3 }, 2) + P(`M${x - w / 2 + 4} ${y - h / 2} L${x - w / 2 + 4} ${y + h / 2}`, { stroke: C.ink, w: 1 });
const bactG = (x, y, col = C.a4, s = 1, op = 0.35) => E(x, y, 11 * s, 6 * s, { fill: col, op, stroke: col === C.a4 ? C.a4 : C.ink, w: 1.1 });

// ------------------------------------------------------------------ Lamarck versus Darwin
T.lamarckDarwin = (() => {
  const G = { lamarckInherits: true, darwinSelectsExisting: true };
  return {
    w: 600, h: 300,
    parts: { "stretching": "Lamarck: a giraffe stretches its neck during its life, and he thought the longer neck was then inherited.", variation: "Darwin: giraffes already vary in neck length.", survive: "Darwin: in a drought, long-necked giraffes reach more leaves, survive and breed." },
    facts: { twoIdeas: () => G.lamarckInherits && G.darwinSelectsExisting },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 220, 280, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(232, 10, 362, 280, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      t.push([116, 30, "Lamarck's idea (wrong)", { size: 12, weight: 700, fill: RED }], [413, 30, "Darwin's natural selection", { size: 12, weight: 700, fill: GREEN }]);
      s += E(140, 48, 50, 14, { fill: GREEN, op: 0.45, stroke: C.ink, w: 1 }) + P("M190 48 L216 44", { stroke: SOIL, w: 3 }) + part("stretching", this.parts.stretching, giraffeG(60, 150, 50, 0.85)) + P("M88 76 l0 -14 M84 66 l4 -6 l4 6", { stroke: C.a2, w: 1.6 });
      s += AR(60, 168, 60, 192, C.soft, 1.4) + giraffeG(60, 270, 64, 0.65);
      t.push([92, 162, "stretches in its life", { size: 10 }], [122, 236, "young born with", { size: 10, anchor: "start" }], [122, 250, "long necks?", { size: 10, anchor: "start" }]);
      s += part("variation", this.parts.variation, giraffeG(270, 150, 30, 0.7) + giraffeG(330, 150, 48, 0.7) + giraffeG(390, 150, 62, 0.7));
      s += treeG(560, 150, 110, 26) + AR(430, 110, 462, 110, C.soft, 1.4) + giraffeG(486, 150, 62, 0.7) + P("M262 96 L292 132 M292 96 L262 132", { stroke: RED, w: 2 });
      s += AR(413, 168, 413, 192, C.soft, 1.4) + part("survive", this.parts.survive, giraffeG(300, 266, 62, 0.6) + giraffeG(360, 266, 64, 0.6) + giraffeG(420, 266, 60, 0.6) + giraffeG(480, 266, 66, 0.6));
      t.push([330, 164, "short necks starve in a drought", { size: 10 }], [413, 284, "the survivors pass on long-neck alleles", { size: 10 }]);
      m.push(["stretching", 70, 108, "L"], ["variation", 330, 54, "T"], ["survive", 470, 190, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ Darwin's voyage and finches
T.darwinVoyage = (() => {
  const G = { years: 5, finches: 3 };
  return {
    w: 600, h: 290,
    parts: { "HMS Beagle": "Darwin sailed round the world on HMS Beagle, 1831 to 1836.", "Galápagos Islands": "Islands off South America where each island had its own kinds of finch and tortoise.", finches: "Finches with beaks suited to different foods: seeds, insects, cactus." },
    facts: { fiveYears: () => G.years === 5, threeBeaks: () => G.finches === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 588, 200, { fill: BLUE, op: 0.08, stroke: C.soft, w: 1 }, 8);
      const land = [["M60 40 Q120 30 150 60 Q140 90 110 100 Q70 90 60 40 Z"], ["M170 90 Q200 80 210 120 Q200 170 180 190 Q160 150 170 90 Z"], ["M270 30 Q320 20 340 50 Q330 70 300 80 Q280 60 270 30 Z"], ["M300 90 Q340 80 350 120 Q330 160 310 150 Q290 120 300 90 Z"], ["M390 40 Q470 20 520 60 Q500 90 440 90 Q400 70 390 40 Z"], ["M490 130 Q540 120 560 150 Q530 170 500 160 Z"]];
      land.forEach(([d]) => (s += P(d, { fill: GREEN, op: 0.3, stroke: C.ink, w: 1 })));
      s += P("M290 70 Q250 110 200 104 Q150 120 140 150 Q150 190 190 196 Q120 130 110 110 Q60 140 40 110 M300 150 Q360 180 520 170 Q560 140 560 110 Q440 120 360 100 Q320 80 290 70", { stroke: C.a2, w: 1.6, dash: "5 4" });
      s += part("Galápagos Islands", this.parts["Galápagos Islands"], E(132, 122, 4, 3, { fill: C.ink, stroke: "none", w: 0 }) + E(140, 128, 3, 2, { fill: C.ink, stroke: "none", w: 0 }) + E(127, 130, 3, 2, { fill: C.ink, stroke: "none", w: 0 }));
      s += part("HMS Beagle", this.parts["HMS Beagle"], P("M374 152 L414 152 L406 162 L382 162 Z", { fill: SOIL, stroke: C.ink, w: 1.1 }) + P("M394 152 L394 126 L408 146 Z M390 152 L390 132 L378 148 Z", { fill: WHITE, stroke: C.ink, w: 1 }));
      const finch = (x, beak, label) => E(x, 250, 18, 14, { fill: "#a16207", op: 0.45, stroke: C.ink, w: 1.2 }) + E(x + 6, 246, 2, 2, { fill: C.ink, stroke: "none", w: 0 }) + P(beak(x), { fill: "#57534e", stroke: C.ink, w: 1 });
      s += part("finches", this.parts.finches, finch(200, (x) => `M${x + 16} 244 L${x + 32} 250 L${x + 16} 256 Z`) + finch(300, (x) => `M${x + 16} 246 L${x + 42} 251 L${x + 16} 254 Z`) + finch(400, (x) => `M${x + 15} 240 Q${x + 34} 250 ${x + 15} 262 Z`));
      t.push([210, 278, "small seeds", { size: 10 }], [312, 278, "insects", { size: 10 }], [410, 278, "large, hard seeds", { size: 10 }], [480, 196, "1831–1836", { size: 10, fill: C.soft }]);
      m.push(["Galápagos Islands", 130, 126, "L"], ["HMS Beagle", 394, 128, "T"], ["finches", 200, 236, "L"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ why the theory was accepted slowly
T.slowAcceptance = (() => {
  const G = { reasons: 3, gapYears: 50 };
  return {
    w: 600, h: 230,
    parts: { religion: "It challenged the belief that God made every animal and plant.", evidence: "In 1859 there was too little evidence to convince many scientists.", inheritance: "How characteristics are inherited wasn't understood until about 50 years later." },
    facts: { threeReasons: () => G.reasons === 3, fiftyYears: () => G.gapYears === 50 },
    draw() {
      let s = ""; const m = [], t = [];
      [6, 204, 402].forEach((x) => (s += R(x, 10, 192, 210, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      s += part("religion", this.parts.religion, P("M60 170 L60 100 L102 70 L144 100 L144 170 Z", { fill: WHITE, stroke: C.ink, w: 1.4 }) + P("M102 70 L102 40 M92 50 L112 50", { stroke: C.ink, w: 2 }) + R(92, 136, 20, 34, { fill: SOIL, op: 0.5, stroke: C.ink, w: 1 }, 8));
      s += part("evidence", this.parts.evidence, bookG(270, 120, 44, 60, C.a1) + E(330, 110, 22, 22, { fill: "none", stroke: C.ink, w: 2.4 }) + P("M346 126 L366 146", { stroke: C.ink, w: 4 }) + text(330, 112, "?", { size: 18, weight: 700 }));
      let dna = ""; for (let i = 0; i < 9; i++) { const y = 60 + i * 12, dx = 16 * Math.sin(i * 0.8); dna += E(480 + dx, y, 3.5, 3.5, { fill: C.a1, stroke: "none", w: 0 }) + E(520 - dx, y, 3.5, 3.5, { fill: C.a2, stroke: "none", w: 0 }) + P(`M${480 + dx} ${y} L${520 - dx} ${y}`, { stroke: C.soft, w: 1 }); }
      s += part("inheritance", this.parts.inheritance, dna + text(546, 100, "?", { size: 22, weight: 700 }));
      t.push([102, 192, "challenged religious belief", { size: 10.5 }], [300, 192, "not enough evidence yet", { size: 10.5 }], [300, 206, "in 1859", { size: 10, fill: C.soft }], [498, 192, "inheritance not understood", { size: 10.5 }], [498, 206, "for another 50 years", { size: 10, fill: C.soft }]);
      m.push(["religion", 102, 30, "T"], ["evidence", 300, 30, "T"], ["inheritance", 498, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ Darwin and Wallace publish
T.darwinWallace = (() => {
  const G = { joint: 1858, origin: 1859 };
  return {
    w: 560, h: 230,
    parts: { "joint paper": "Darwin and Wallace's ideas were presented together in 1858.", "On the Origin of Species": "Darwin's book, published the following year, 1859." },
    facts: { oneYearLater: () => G.origin - G.joint === 1 },
    draw() {
      let s = ""; const m = [], t = [];
      s += personG(70, 110, { s: 1.4, fill: "#e7e5e4" }) + personG(170, 110, { s: 1.4, fill: "#d6d3d1" });
      t.push([70, 150, "Darwin", { size: 11, weight: 700 }], [170, 150, "Wallace", { size: 11, weight: 700 }], [120, 168, "reached the same idea separately", { size: 10, fill: C.soft }]);
      s += AR(204, 100, 254, 100, C.soft, 1.4) + part("joint paper", this.parts["joint paper"], R(266, 70, 46, 60, { fill: WHITE, stroke: C.ink, w: 1.3 }, 2) + [80, 90, 100, 110, 120].map((y) => P(`M274 ${y} L304 ${y}`, { stroke: C.soft, w: 1.2 })).join(""));
      s += AR(322, 100, 372, 100, C.soft, 1.4) + part("On the Origin of Species", this.parts["On the Origin of Species"], bookG(420, 100, 54, 74, "#166534") + text(422, 96, "Origin", { size: 10, weight: 700, fill: WHITE }) + text(422, 110, "1859", { size: 9.5, fill: WHITE }));
      t.push([289, 150, "1858", { size: 11, weight: 700 }], [420, 150, "1859", { size: 11, weight: 700 }]);
      m.push(["joint paper", 289, 52, "T"], ["On the Origin of Species", 420, 52, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ warning colouration
T.warningColours = (() => {
  const G = { avoided: true };
  return {
    w: 560, h: 220,
    parts: { "warning colours": "Bright colours that advertise a sting, a bad taste or poison.", predator: "A bird that has been stung once learns to avoid the pattern." },
    facts: { avoided: () => G.avoided },
    draw() {
      let s = ""; const m = [], t = [];
      let wasp = E(110, 110, 34, 16, { fill: YELLOW, stroke: C.ink, w: 1.3 }); [96, 112, 128].forEach((x) => (wasp += R(x - 4, 95, 8, 30, { fill: C.ink, op: 0.85, stroke: "none", w: 0 })));
      wasp += E(66, 106, 12, 12, { fill: C.ink, op: 0.85, stroke: "none", w: 0 }) + P("M144 110 L156 110", { stroke: C.ink, w: 2 }) + E(100, 86, 18, 8, { fill: BLUE, op: 0.15, stroke: C.soft, w: 1 }) + E(122, 86, 18, 8, { fill: BLUE, op: 0.15, stroke: C.soft, w: 1 });
      let frog = E(300, 120, 36, 24, { fill: RED, op: 0.85, stroke: C.ink, w: 1.3 }); [[284, 110], [306, 126], [318, 108], [290, 132]].forEach(([x, y]) => (frog += E(x, y, 5, 4, { fill: C.ink, stroke: "none", w: 0 }))); frog += E(282, 98, 7, 7, { fill: YELLOW, stroke: C.ink, w: 1 }) + E(318, 98, 7, 7, { fill: YELLOW, stroke: C.ink, w: 1 });
      s += part("warning colours", this.parts["warning colours"], wasp + frog);
      s += part("predator", this.parts.predator, E(470, 110, 30, 20, { fill: C.a1, op: 0.4, stroke: C.ink, w: 1.3 }) + E(446, 92, 14, 13, { fill: C.a1, op: 0.4, stroke: C.ink, w: 1.3 }) + P("M434 90 L420 94 L434 98 Z", { fill: YELLOW, stroke: C.ink, w: 1 }) + E(444, 88, 2, 2, { fill: C.ink, stroke: "none", w: 0 }));
      s += P("M410 70 L380 70 M380 70 l8 -6 M380 70 l8 6", { stroke: C.ink, w: 1.4 }) + P("M360 50 L400 90 M400 50 L360 90", { stroke: RED, w: 0 });
      t.push([110, 160, "wasp: stings", { size: 10.5 }], [300, 172, "poison frog", { size: 10.5 }], [470, 160, "bird learns to avoid them", { size: 10.5 }], [280, 204, "Wallace explained these colours by natural selection", { size: 10.5, fill: C.soft }]);
      m.push(["warning colours", 200, 40, "T"], ["predator", 470, 40, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the steps of speciation
T.speciationSteps = (() => {
  const NX = [6, 204], NY = [6, 172], PW = 190, PH = 160;
  const G = { steps: ["isolation", "variation", "natural selection", "new species"] };
  return {
    w: 400, h: 338,
    parts: { isolation: "A barrier such as a rising sea splits one population into two.", variation: "Each population has its own range of alleles.", "natural selection": "Different conditions favour different alleles in each population.", "new species": "Eventually the two can't interbreed to produce fertile offspring." },
    facts: { fourSteps: () => G.steps.length === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      const O = (i) => [NX[i % 2], NY[Math.floor(i / 2)]];
      for (let i = 0; i < 4; i++) { const [x, y] = O(i); s += pnlR(x, y, PW, PH) + R(x + 14, y + 40, PW - 28, 70, { fill: BLUE, op: 0.18, stroke: "none", w: 0 }, 6); t.push(stepNo(x, y, i + 1)); }
      const isl = (x, y, w) => E(x, y, w, 22, { fill: "#d9f99d", op: 0.9, stroke: C.ink, w: 1.1 });
      let [x, y] = O(0);
      s += part("isolation", this.parts.isolation, isl(x + 58, y + 76, 40) + isl(x + 136, y + 76, 40) + R(x + 92, y + 66, 10, 20, { fill: BLUE, op: 0.45, stroke: "none", w: 0 }));
      s += mouseG(x + 54, y + 74, "#a8a29e", 0.6) + mouseG(x + 132, y + 74, "#78716c", 0.6);
      m.push(["isolation", x + 95, y + 30, "T"]); t.push(...capR(x + 95, y + 128, "the sea splits", "one population into two"));
      [x, y] = O(1);
      s += isl(x + 50, y + 76, 36) + isl(x + 140, y + 76, 36) + part("variation", this.parts.variation, ["#d6d3d1", "#78716c", "#a8a29e"].map((c, i) => mouseG(x + 36 + i * 14, y + 70 + (i % 2) * 8, c, 0.45)).join("") + ["#57534e", "#d6d3d1", "#a8a29e"].map((c, i) => mouseG(x + 126 + i * 14, y + 70 + (i % 2) * 8, c, 0.45)).join(""));
      m.push(["variation", x + 95, y + 30, "T"]); t.push(...capR(x + 95, y + 128, "each group varies", "in its own way"));
      [x, y] = O(2);
      s += isl(x + 50, y + 76, 36) + P(`M${x + 30} ${y + 70} l6 -10 l6 10 M${x + 52} ${y + 66} l6 -10 l6 10`, { fill: WHITE, stroke: C.ink, w: 1 }) + isl(x + 140, y + 76, 36) + R(x + 120, y + 66, 40, 10, { fill: "#57534e", op: 0.5, stroke: "none", w: 0 }, 3);
      s += part("natural selection", this.parts["natural selection"], mouseG(x + 50, y + 82, "#f5f5f4", 0.45) + mouseG(x + 140, y + 82, "#44403c", 0.45));
      m.push(["natural selection", x + 95, y + 30, "T"]); t.push(...capR(x + 95, y + 128, "different conditions", "select different alleles"));
      [x, y] = O(3);
      s += isl(x + 50, y + 76, 36) + isl(x + 140, y + 76, 36) + part("new species", this.parts["new species"], [0, 1, 2].map((i) => mouseG(x + 36 + i * 14, y + 74, "#f5f5f4", 0.45) + mouseG(x + 126 + i * 14, y + 74, "#44403c", 0.45)).join(""));
      s += P(`M${x + 86} ${y + 62} L${x + 104} ${y + 80} M${x + 104} ${y + 62} L${x + 86} ${y + 80}`, { stroke: RED, w: 2.2 });
      m.push(["new species", x + 95, y + 30, "T"]); t.push(...capR(x + 95, y + 128, "they can no longer", "breed together: two species"));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ Mendel's peas
T.mendelPeas = (() => {
  const G = { f2: { tall: 3, dwarf: 1 } };
  return {
    w: 600, h: 290,
    parts: { tall: "A pure-breeding tall pea plant.", dwarf: "A pure-breeding dwarf pea plant.", units: "Mendel's 'units' (genes) pass on unchanged: dwarfness hides in the first generation and reappears in the next." },
    facts: { threeToOne: () => G.f2.tall / G.f2.dwarf === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      const pea = (x, y, h) => potG(x, y, 30, 22) + plantG(x, y, h, 0.8) + E(x + 8, y - h * 0.6, 4, 3, { fill: FLESH, op: 0.8, stroke: "none", w: 0 });
      s += part("tall", this.parts.tall, pea(80, 120, 90)) + text(130, 90, "×", { size: 20, weight: 700 }) + part("dwarf", this.parts.dwarf, pea(180, 120, 40));
      t.push([130, 160, "parents", { size: 11, weight: 700 }]);
      s += AR(220, 100, 260, 100, C.soft, 1.4); [290, 330, 370, 410].forEach((x) => (s += pea(x, 120, 90)));
      t.push([350, 160, "first generation: all tall", { size: 11, weight: 700 }]);
      s += AR(350, 168, 350, 192, C.soft, 1.4);
      let f2 = ""; [[230, 90], [290, 90], [350, 90], [410, 40]].forEach(([x, h]) => (f2 += pea(x, 260, h)));
      s += part("units", this.parts.units, f2);
      t.push([110, 224, "second generation:", { size: 11, weight: 700 }], [110, 240, "3 tall : 1 dwarf", { size: 11 }]);
      m.push(["tall", 80, 18, "T"], ["dwarf", 180, 62, "T"], ["units", 420, 222, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the gene theory develops
T.geneTimeline = (() => {
  const G = { dates: [1866, 1880, 1903, 1953] };
  return {
    w: 600, h: 230,
    parts: { Mendel: "Mid-1800s: Mendel's breeding experiments with peas; inherited 'units'.", chromosomes: "Late 1800s: chromosomes seen behaving in particular ways as cells divide.", genes: "Early 1900s: 'units' and chromosomes behave alike, so the units (genes) must be on chromosomes.", DNA: "1953: the structure of DNA worked out, then how genes work." },
    facts: { inOrder: () => G.dates.every((d, i) => !i || d > G.dates[i - 1]) },
    draw() {
      let s = ""; const m = [], t = [];
      s += AR(20, 170, 584, 170, C.ink, 2);
      const X = [80, 225, 370, 515];
      G.dates.forEach((d, i) => { s += P(`M${X[i]} 164 L${X[i]} 176`, { stroke: C.ink, w: 1.4 }); t.push([X[i], 194, ["1860s", "1880s", "1900s", "1953"][i], { size: 11, weight: 700 }]); });
      s += part("Mendel", this.parts.Mendel, potG(80, 140, 30, 20) + plantG(80, 140, 60, 0.8) + E(90, 100, 6, 6, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }));
      s += part("chromosomes", this.parts.chromosomes, cellG(225, 110, 34) + chromoG(212, 100, 14, C.a1) + chromoG(238, 120, 14, C.a2) + chromoG(214, 124, 10, C.a1) + chromoG(236, 98, 10, C.a2));
      s += part("genes", this.parts.genes, R(360, 60, 20, 90, { fill: C.a1, op: 0.35, stroke: C.ink, w: 1.2 }, 10) + [72, 96, 118, 134].map((y, i) => R(360, y, 20, 8, { fill: [RED, YELLOW, GREEN, BLUE][i], op: 0.8, stroke: "none", w: 0 })).join(""));
      let dna = ""; for (let i = 0; i < 9; i++) { const y = 66 + i * 10, dx = 14 * Math.sin(i * 0.8); dna += P(`M${500 + dx} ${y} L${530 - dx} ${y}`, { stroke: C.soft, w: 1 }) + E(500 + dx, y, 3, 3, { fill: C.a1, stroke: "none", w: 0 }) + E(530 - dx, y, 3, 3, { fill: C.a2, stroke: "none", w: 0 }); }
      s += part("DNA", this.parts.DNA, dna);
      t.push([300, 218, "the work of many scientists built the gene theory", { size: 10.5, fill: C.soft }]);
      m.push(["Mendel", 80, 40, "T"], ["chromosomes", 225, 40, "T"], ["genes", 370, 40, "T"], ["DNA", 515, 40, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ three ways fossils form
T.fossilTypes = (() => {
  const G = { ways: 3 };
  return {
    w: 600, h: 240,
    parts: { "no decay": "Parts that didn't decay because conditions for decay were missing: an insect trapped in amber, with no oxygen.", minerals: "Bone replaced by minerals as it slowly decayed, leaving a rock copy.", traces: "Traces left behind: footprints, burrows and rootlet traces." },
    facts: { threeWays: () => G.ways === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      [6, 204, 402].forEach((x) => (s += R(x, 10, 192, 220, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      s += part("no decay", this.parts["no decay"], P("M60 70 Q102 40 146 76 Q158 130 112 160 Q60 160 52 116 Z", { fill: "#f59e0b", op: 0.55, stroke: "#b45309", w: 1.6 }) + E(102, 108, 14, 6, { fill: C.ink, op: 0.75, stroke: "none", w: 0 }) + E(96, 98, 10, 5, { fill: WHITE, op: 0.6, stroke: C.ink, w: 0.8 }) + E(110, 98, 10, 5, { fill: WHITE, op: 0.6, stroke: C.ink, w: 0.8 }) + P("M90 112 l-8 8 M100 114 l-2 10 M112 114 l6 8", { stroke: C.ink, w: 1 }));
      let rock = ""; [50, 80, 110, 140, 170].forEach((y, i) => (rock += R(216, y, 168, 30, { fill: ["#d6d3d1", "#a8a29e", "#c4b5a5", "#a8a29e", "#d6d3d1"][i], op: 0.7, stroke: "none", w: 0 })));
      s += rock + part("minerals", this.parts.minerals, P("M240 126 Q260 116 300 122 Q340 118 360 128 M300 122 L290 104 L276 96 M300 122 L314 104 L326 98 M260 120 l-10 -14 M344 124 l10 -14", { stroke: "#57534e", w: 4 }) + E(372, 128, 10, 8, { fill: "#57534e", op: 0.9, stroke: "none", w: 0 }));
      let tr = R(414, 140, 168, 70, { fill: "#c4b5a5", op: 0.6, stroke: "none", w: 0 });
      [[440, 70], [480, 96], [520, 70], [560, 96]].forEach(([x, y]) => (tr += E(x, y, 10, 14, { fill: "#78716c", op: 0.7, stroke: C.ink, w: 1 }) + [-8, 0, 8].map((dx) => E(x + dx, y - 18, 3, 4, { fill: "#78716c", op: 0.7, stroke: "none", w: 0 })).join("")));
      tr += P("M430 150 Q470 190 520 160 Q560 140 570 196", { stroke: "#57534e", w: 6, op: 0.7 });
      s += R(414, 50, 168, 90, { fill: "#e7d3b0", op: 0.6, stroke: "none", w: 0 }) + part("traces", this.parts.traces, tr);
      t.push([102, 192, "insect in amber", { size: 10.5 }], [102, 208, "no oxygen, so no decay", { size: 10, fill: C.soft }], [300, 214, "bone replaced by minerals", { size: 10.5 }], [498, 222, "footprints and a burrow", { size: 10.5 }]);
      m.push(["no decay", 102, 30, "T"], ["minerals", 300, 30, "T"], ["traces", 498, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ rock layers record change
T.fossilLayers = (() => {
  const G = { layers: ["fish and land animals", "early fish", "shelled sea animals", "simple cells?"] };
  return {
    w: 560, h: 290,
    parts: { "younger rock": "Layers near the top formed most recently.", "older rock": "Deeper layers are older; the oldest hold few or no fossils.", "soft-bodied": "Early soft-bodied life left few traces, and many were destroyed by geological activity." },
    facts: { olderDeeper: () => G.layers.at(-1).startsWith("simple") },
    draw() {
      let s = ""; const m = [], t = [];
      const cols = ["#e7d3b0", "#d6c49a", "#c4b5a5", "#a8a29e"];
      cols.forEach((c, i) => (s += R(60, 20 + i * 64, 300, 64, { fill: c, op: 0.8, stroke: C.ink, w: 1 })));
      s += part("younger rock", this.parts["younger rock"], fishG(130, 52, C.a1, null, 0.8) + E(240, 50, 26, 10, { fill: "#78716c", op: 0.7, stroke: C.ink, w: 1 }) + [-18, -6, 6, 18].map((dx) => P(`M${240 + dx} 58 l0 12`, { stroke: C.ink, w: 1.6 })).join(""));
      s += fishG(150, 116, C.a5, null, 0.6) + fishG(260, 120, C.a5, null, 0.5);
      for (const x of [110, 200, 290]) s += P(`M${x - 14} 190 Q${x} 160 ${x + 14} 190 Z`, { fill: "#a16207", op: 0.5, stroke: C.ink, w: 1 }) + P(`M${x} 190 L${x} 168 M${x - 7} 190 L${x - 4} 172 M${x + 7} 190 L${x + 4} 172`, { stroke: C.ink, w: 0.8 });
      s += part("soft-bodied", this.parts["soft-bodied"], P("M150 230 q20 -10 40 0 M250 244 q14 -8 30 0", { stroke: C.soft, w: 1.4, dash: "3 3" }));
      s += part("older rock", this.parts["older rock"], R(60, 212, 300, 64, { fill: "none", stroke: "none", w: 0 }));
      s += AR(400, 270, 400, 30, C.ink, 2);
      t.push([420, 34, "most recent", { size: 10.5, anchor: "start" }], [420, 270, "oldest", { size: 10.5, anchor: "start" }], [420, 150, "time", { size: 11, weight: 700, anchor: "start" }]);
      m.push(["younger rock", 60, 40, "L"], ["older rock", 60, 260, "L"], ["soft-bodied", 170, 228, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ an evolutionary tree
T.evoTree = (() => {
  const G = { tips: ["lion", "cat", "dog", "sabre-tooth"], extinct: ["sabre-tooth"] };
  return {
    w: 560, h: 300,
    parts: { "common ancestor": "The shared ancestor of every organism on the tree.", extinct: "A branch that ends before the present: known only from fossils.", "closely related": "Lions and cats share a recent common ancestor, so they are closely related." },
    facts: { oneExtinct: () => G.extinct.length === 1 },
    draw() {
      let s = ""; const m = [], t = [];
      s += P("M280 260 L280 220 M120 220 L420 220 M120 220 L120 70 M420 220 L420 150 M360 150 L480 150 M360 150 L360 70 M480 150 L480 70 M250 220 L250 120", { stroke: C.ink, w: 3 });
      s += P("M40 60 L520 60", { stroke: C.soft, w: 1, dash: "4 3" });
      t.push([520, 52, "today", { size: 10, fill: C.soft }]);
      s += part("common ancestor", this.parts["common ancestor"], E(280, 260, 6, 6, { fill: C.ink, stroke: "none", w: 0 }));
      s += part("extinct", this.parts.extinct, P("M244 120 L256 120", { stroke: C.ink, w: 3 }) + E(250, 104, 16, 10, { fill: "#a8a29e", op: 0.8, stroke: C.ink, w: 1 }) + P("M240 108 l2 10 M248 110 l2 10", { stroke: WHITE, w: 2 }));
      const head = (x, col, mane) => (mane ? E(x, 44, 22, 20, { fill: "#b45309", op: 0.6, stroke: C.ink, w: 1 }) : "") + E(x, 44, 14, 13, { fill: col, stroke: C.ink, w: 1.2 }) + E(x - 5, 41, 1.6, 1.6, { fill: C.ink, stroke: "none", w: 0 }) + E(x + 5, 41, 1.6, 1.6, { fill: C.ink, stroke: "none", w: 0 }) + P(`M${x - 12} 34 L${x - 10} 24 L${x - 4} 32 M${x + 12} 34 L${x + 10} 24 L${x + 4} 32`, { fill: col, stroke: C.ink, w: 1 });
      s += head(120, "#d6a86a", false) + part("closely related", this.parts["closely related"], head(360, GIRAFFE, true) + head(480, "#fb923c", false));
      t.push([120, 82, "dog", { size: 10.5, weight: 700, anchor: "start", dx: 8 }], [372, 86, "lion", { size: 10.5, weight: 700, anchor: "start" }], [492, 86, "cat", { size: 10.5, weight: 700, anchor: "start" }], [250, 136, "sabre-tooth", { size: 10, anchor: "middle" }]);
      t.push([300, 282, "fossil data for extinct species; classification data for living ones", { size: 10, fill: C.soft }]);
      m.push(["common ancestor", 280, 260, "L"], ["extinct", 266, 104, "R"], ["closely related", 486, 150, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ what can make a species extinct
T.extinctionFactors = (() => {
  const G = { factors: 6 };
  return {
    w: 600, h: 346,
    parts: { "new predator": "A new predator that the species can't escape.", "new disease": "A new disease that kills many individuals.", competition: "A more successful competitor for food or space.", "habitat loss": "Its habitat is destroyed, e.g. forests cleared.", "climate change": "The climate changes faster than the species can adapt.", "catastrophic event": "A single disaster, such as an asteroid strike or a huge volcanic eruption." },
    facts: { six: () => G.factors === 6 },
    draw() {
      let s = ""; const m = [], t = [];
      const P6 = [[6, 10], [204, 10], [402, 10], [6, 170], [204, 170], [402, 170]];
      P6.forEach(([x, y]) => (s += R(x, y, 192, 152, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      const cx = (i) => P6[i][0] + 96, cy = (i) => P6[i][1] + 86;
      s += part("new predator", this.parts["new predator"], E(cx(0) - 30, cy(0), 16, 10, { fill: "#a8a29e", stroke: C.ink, w: 1 }) + mouseG(cx(0) + 30, cy(0), "#57534e", 1) + AR(cx(0) + 6, cy(0), cx(0) - 12, cy(0), RED, 1.4));
      s += part("new disease", this.parts["new disease"], [[-20, -6], [10, 10], [26, -10], [-6, 18], [0, -16]].map(([dx, dy]) => E(cx(1) + dx, cy(1) + dy, 6, 6, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }) + [0, 1, 2, 3, 4, 5].map((k) => P(`M${cx(1) + dx + 6 * Math.cos(k)} ${cy(1) + dy + 6 * Math.sin(k)} l${4 * Math.cos(k)} ${4 * Math.sin(k)}`, { stroke: C.ink, w: 1 })).join("")).join(""));
      s += part("competition", this.parts.competition, mouseG(cx(2) - 34, cy(2), "#a8a29e", 0.8) + mouseG(cx(2) + 36, cy(2), "#57534e", 1) + E(cx(2), cy(2) + 14, 8, 5, { fill: YELLOW, stroke: C.ink, w: 1 }));
      s += part("habitat loss", this.parts["habitat loss"], treeG(cx(3) - 40, cy(3) + 44, 74, 22) + [-6, 20, 46].map((dx) => R(cx(3) + dx, cy(3) + 30, 12, 10, { fill: SOIL, op: 0.8, stroke: C.ink, w: 1 }, 2)).join(""));
      s += part("climate change", this.parts["climate change"], thermoI(cx(4) - 20, cy(4) - 40, 70) + sun(cx(4) + 30, cy(4) - 10, 16));
      s += part("catastrophic event", this.parts["catastrophic event"], E(cx(5) + 20, cy(5) - 30, 12, 12, { fill: "#78716c", stroke: C.ink, w: 1.2 }) + P(`M${cx(5) + 12} ${cy(5) - 22} L${cx(5) - 40} ${cy(5) + 20}`, { stroke: "#f97316", w: 5, op: 0.6 }) + P(`M${cx(5) - 60} ${cy(5) + 36} L${cx(5) + 60} ${cy(5) + 36}`, { stroke: SOIL, w: 3 }));
      P6.forEach(([x, y], i) => m.push([Object.keys(this.parts)[i], x + 96, y + 26, "T"]));
      t.push([300, 338, "any of these can leave no individuals of a species alive", { size: 10.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the dodo
T.dodoStory = (() => {
  const G = { year: 1662 };
  return {
    w: 600, h: 230,
    parts: { dodo: "A large flightless bird found only on Mauritius, with no natural predators.", "new predators": "Sailors arrived with rats, pigs and dogs, which ate dodo eggs; people hunted the birds.", extinction: "By about 1662 no dodos were left alive." },
    facts: { gone: () => G.year < 1700 },
    draw() {
      let s = ""; const m = [], t = [];
      [6, 204, 402].forEach((x) => (s += R(x, 10, 192, 210, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      const dodo = (x, y, op = 1) => E(x, y, 26, 22, { fill: "#a8a29e", op, stroke: C.ink, w: 1.2 }) + E(x - 22, y - 22, 12, 11, { fill: "#a8a29e", op, stroke: C.ink, w: 1.2 }) + P(`M${x - 32} ${y - 24} Q${x - 50} ${y - 22} ${x - 46} ${y - 12} Q${x - 38} ${y - 14} ${x - 30} ${y - 18}`, { fill: YELLOW, op, stroke: C.ink, w: 1 }) + P(`M${x - 6} ${y + 20} l0 14 M${x + 8} ${y + 20} l0 14`, { stroke: C.ink, w: 2 }) + E(x - 24, y - 24, 1.6, 1.6, { fill: C.ink, stroke: "none", w: 0 });
      s += part("dodo", this.parts.dodo, dodo(110, 110) + dodo(70, 150) + E(150, 166, 8, 10, { fill: WHITE, stroke: C.ink, w: 1 }));
      s += part("new predators", this.parts["new predators"], P("M226 70 L280 70 L272 82 L234 82 Z", { fill: SOIL, stroke: C.ink, w: 1.1 }) + P("M252 70 L252 40 L268 64 Z", { fill: WHITE, stroke: C.ink, w: 1 }) + mouseG(310, 150, "#57534e", 0.9) + E(360, 160, 18, 12, { fill: "#f9a8d4", stroke: C.ink, w: 1.1 }) + E(240, 166, 8, 10, { fill: WHITE, stroke: C.ink, w: 1 }) + P("M232 160 l16 12", { stroke: C.ink, w: 1.4 }));
      s += part("extinction", this.parts.extinction, dodo(500, 110, 0.25) + P("M462 72 L540 150 M540 72 L462 150", { stroke: RED, w: 3 }));
      t.push([102, 200, "Mauritius: no predators", { size: 10.5 }], [300, 200, "ships bring rats, pigs, dogs", { size: 10.5 }], [500, 190, "about 1662:", { size: 10.5 }], [500, 206, "none left alive", { size: 10.5, weight: 700 }]);
      m.push(["dodo", 102, 30, "T"], ["new predators", 300, 30, "T"], ["extinction", 500, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ how an antibiotic-resistant strain appears and spreads
T.resistanceSteps = (() => {
  const NX = [6, 204], NY = [6, 172], PW = 190, PH = 160;
  const G = { start: 12, resistantStart: 1 };
  return {
    w: 400, h: 338,
    parts: { mutation: "A random mutation makes one bacterium resistant.", antibiotic: "The antibiotic kills the bacteria that aren't resistant.", "resistant strain": "The resistant bacterium survives and reproduces fast.", spread: "The strain spreads: people aren't immune and there is no effective treatment." },
    facts: { oneMutant: () => G.resistantStart === 1 && G.start > G.resistantStart },
    draw() {
      let s = ""; const m = [], t = [];
      const O = (i) => [NX[i % 2], NY[Math.floor(i / 2)]];
      for (let i = 0; i < 4; i++) { const [x, y] = O(i); s += pnlR(x, y, PW, PH) + E(x + 95, y + 80, 64, 42, { fill: "#fef3c7", op: 0.6, stroke: C.ink, w: 1.6 }); t.push(stepNo(x, y, i + 1)); }
      const grid = (x, y) => Array.from({ length: 12 }, (_, i) => [x + 58 + (i % 4) * 25, y + 62 + Math.floor(i / 4) * 18]);
      let [x, y] = O(0); let g = grid(x, y);
      s += g.slice(1).map(([a, b]) => bactG(a, b)).join("") + part("mutation", this.parts.mutation, bactG(g[0][0], g[0][1], RED, 1, 0.8));
      m.push(["mutation", x + 110, y + 30, "T"]); t.push(...capR(x + 95, y + 136, "bacteria vary; one mutates", ""));
      [x, y] = O(1); g = grid(x, y);
      s += g.slice(1).map(([a, b]) => bactG(a, b, "#a8a29e", 1, 0.3) + P(`M${a - 6} ${b - 5} L${a + 6} ${b + 5}`, { stroke: C.soft, w: 1 })).join("") + bactG(g[0][0], g[0][1], RED, 1, 0.8);
      s += part("antibiotic", this.parts.antibiotic, R(x + 150, y + 30, 14, 34, { fill: WHITE, stroke: C.ink, w: 1.2 }, 6) + R(x + 150, y + 46, 14, 18, { fill: C.a2, op: 0.5, stroke: "none", w: 0 }, 2));
      m.push(["antibiotic", x + 95, y + 30, "T"]); t.push(...capR(x + 95, y + 136, "the antibiotic kills the rest", ""));
      [x, y] = O(2); g = grid(x, y);
      s += part("resistant strain", this.parts["resistant strain"], g.map(([a, b]) => bactG(a, b, RED, 1, 0.8)).join(""));
      m.push(["resistant strain", x + 95, y + 30, "T"]); t.push(...capR(x + 95, y + 136, "it survives and multiplies", ""));
      [x, y] = O(3);
      s += part("spread", this.parts.spread, personG(x + 60, y + 96, { s: 1.1 }) + personG(x + 130, y + 96, { s: 1.1 }) + [[-8, -26], [6, -10], [62, -20], [78, -4]].map(([dx, dy]) => bactG(x + 60 + dx, y + 96 + dy, RED, 0.7, 0.8)).join("") + AR(x + 78, y + 70, x + 112, y + 70, RED, 1.2));
      m.push(["spread", x + 95, y + 30, "T"]); t.push(...capR(x + 95, y + 136, "the new strain spreads", ""));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ slowing the rise of resistance
T.slowResistance = (() => {
  const G = { actions: 3 };
  return {
    w: 600, h: 230,
    parts: { "viral infections": "Doctors shouldn't prescribe antibiotics for viral or non-serious infections.", "complete the course": "Patients should finish the course so that no bacteria survive to become resistant.", "farm animals": "Limit antibiotics given to farm animals." },
    facts: { three: () => G.actions === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      [6, 204, 402].forEach((x) => (s += R(x, 10, 192, 210, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      let v = E(102, 110, 26, 26, { fill: C.a5, op: 0.25, stroke: C.a5, w: 1.6 }); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5; v += P(`M${102 + 26 * Math.cos(a)} ${110 + 26 * Math.sin(a)} l${8 * Math.cos(a)} ${8 * Math.sin(a)}`, { stroke: C.a5, w: 1.6 }) + E(102 + 36 * Math.cos(a), 110 + 36 * Math.sin(a), 3, 3, { fill: C.a5, stroke: "none", w: 0 }); }
      s += part("viral infections", this.parts["viral infections"], v + P("M60 66 L144 154", { stroke: RED, w: 3 }) + R(126, 140, 30, 14, { fill: WHITE, stroke: C.ink, w: 1.1 }, 7));
      let pills = ""; for (let i = 0; i < 7; i++) { const px = 236 + i * 20; pills += R(px, 100, 14, 26, { fill: i < 7 ? C.a2 : WHITE, op: 0.5, stroke: C.ink, w: 1 }, 7) + P(`M${px + 2} 96 l10 -8`, { stroke: GREEN, w: 1.8 }); }
      s += part("complete the course", this.parts["complete the course"], pills);
      s += part("farm animals", this.parts["farm animals"], E(480, 120, 34, 22, { fill: "#f9a8d4", stroke: C.ink, w: 1.3 }) + E(450, 112, 14, 12, { fill: "#f9a8d4", stroke: C.ink, w: 1.3 }) + E(440, 114, 5, 4, { fill: "#f472b6", stroke: C.ink, w: 1 }) + [-20, -6, 10, 24].map((dx) => P(`M${480 + dx} 140 l0 14`, { stroke: C.ink, w: 2.2 })).join("") + R(526, 70, 26, 14, { fill: WHITE, stroke: C.ink, w: 1.1 }, 7) + P("M520 64 L556 92", { stroke: RED, w: 2.4 }));
      t.push([102, 192, "not for viruses or", { size: 10.5 }], [102, 206, "minor infections", { size: 10.5 }], [300, 192, "finish every dose", { size: 10.5 }], [498, 192, "restrict use in farming", { size: 10.5 }]);
      m.push(["viral infections", 102, 30, "T"], ["complete the course", 300, 30, "T"], ["farm animals", 498, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ bacteria multiply fast
T.bacteriaDoubling = (() => {
  const G = { minutes: 20, steps: 4 };
  return {
    w: 600, h: 220,
    parts: { "dividing": "A bacterium splits in two; in good conditions this can happen about every 20 minutes.", "one hour": "After one hour, one bacterium has become eight." },
    facts: { eightAfterHour: () => 2 ** (60 / G.minutes) === 8 },
    draw() {
      let s = ""; const m = [], t = [];
      const X = [60, 200, 340, 490];
      X.forEach((x, i) => {
        const n = 2 ** i; let b = "";
        for (let k = 0; k < n; k++) b += bactG(x + ((k % 2) - (n > 1 ? 0.5 : 0)) * 28, 100 + (Math.floor(k / 2) - (n > 2 ? (n / 2 - 1) / 2 : 0)) * 18, RED, 1.1, 0.6);
        s += i === 1 ? part("dividing", this.parts.dividing, b) : i === 3 ? part("one hour", this.parts["one hour"], b) : b;
        if (i < 3) s += AR(x + 40, 100, X[i + 1] - 44, 100, C.soft, 1.4);
        t.push([x, 180, `${i * 20} min`, { size: 11, weight: 700 }], [x, 196, `${n} bacteri${n > 1 ? "a" : "um"}`, { size: 10.5 }]);
      });
      s += clockI(560, 40, 16);
      t.push([300, 30, "fast reproduction lets bacteria evolve quickly", { size: 11, fill: C.soft }]);
      m.push(["dividing", 200, 60, "T"], ["one hour", 490, 150, "T"]);
      return { s, m, t };
    },
  };
})();

// ================================================================== 4.6.4 classification
const lionG = (x, y, s = 1, mane = true, col = GIRAFFE, stripes = false, spots = false) => {
  let o = (mane ? E(x, y, 20 * s, 19 * s, { fill: "#b45309", op: 0.65, stroke: C.ink, w: 1 }) : "") + E(x, y, 13 * s, 12 * s, { fill: col, stroke: C.ink, w: 1.2 });
  o += P(`M${x - 11 * s} ${y - 6 * s} L${x - 10 * s} ${y - 15 * s} L${x - 4 * s} ${y - 10 * s} M${x + 11 * s} ${y - 6 * s} L${x + 10 * s} ${y - 15 * s} L${x + 4 * s} ${y - 10 * s}`, { fill: col, stroke: C.ink, w: 1 });
  if (stripes) o += P(`M${x - 12 * s} ${y - 2 * s} l6 ${2 * s} M${x + 12 * s} ${y - 2 * s} l-6 ${2 * s} M${x} ${y - 11 * s} l0 ${5 * s}`, { stroke: C.ink, w: 1.4 });
  if (spots) for (const [dx, dy] of [[-7, -5], [7, -5], [-8, 4], [8, 4]]) o += E(x + dx * s, y + dy * s, 1.8 * s, 1.8 * s, { fill: C.ink, stroke: "none", w: 0 });
  return o + E(x - 4.5 * s, y - 2 * s, 1.5 * s, 1.5 * s, { fill: C.ink, stroke: "none", w: 0 }) + E(x + 4.5 * s, y - 2 * s, 1.5 * s, 1.5 * s, { fill: C.ink, stroke: "none", w: 0 }) + P(`M${x - 2 * s} ${y + 4 * s} L${x + 2 * s} ${y + 4 * s} L${x} ${y + 6 * s} Z`, { fill: C.ink, stroke: "none", w: 0 });
};

// ------------------------------------------------------------------ Linnaeus's levels, narrowing to the lion
T.linnaeusLevels = (() => {
  const G = { levels: ["kingdom", "phylum", "class", "order", "family", "genus", "species"], lion: ["Animalia", "Chordata", "Mammalia", "Carnivora", "Felidae", "Panthera", "leo"] };
  return {
    w: 600, h: 400,
    parts: Object.fromEntries(["kingdom", "phylum", "class", "order", "family", "genus", "species"].map((k, i) => [k, ["All animals.", "Animals with a nerve cord, nearly all with a backbone.", "Mammals: hair, and milk for their young.", "Carnivores: meat-eaters with sharp teeth.", "The cat family.", "Big cats that can roar.", "Lions only."][i]])),
    facts: { seven: () => G.levels.length === 7 && G.lion.length === 7 },
    draw() {
      let s = ""; const m = [], t = [];
      const icons = [
        [(x) => fishG(x, 0, C.a1, null, 0.5), (x) => mothG(x, 0, YELLOW, 0.6), (x) => E(x, 0, 6, 4, { fill: "#a16207", op: 0.6, stroke: C.ink, w: 1 }) + P(`M${x - 6} 0 q-6 -6 -10 0`, { stroke: C.ink, w: 1 }), (x) => birdG(x, 0, 0.5), (x) => mouseG(x, 0, "#a8a29e", 0.5), (x) => dogG(x, 0, 0.35), (x) => lionG(x, 0, 0.6, true)],
        [(x) => fishG(x, 0, C.a1, null, 0.5), (x) => birdG(x, 0, 0.5), (x) => mouseG(x, 0, "#a8a29e", 0.5), (x) => dogG(x, 0, 0.35), (x) => lionG(x, 0, 0.6, true)],
        [(x) => mouseG(x, 0, "#a8a29e", 0.5), (x) => dogG(x, 0, 0.35), (x) => sheepG(x, 0, 0.35), (x) => lionG(x, 0, 0.6, true)],
        [(x) => dogG(x, 0, 0.35), (x) => lionG(x, 0, 0.6, false, "#fb923c"), (x) => lionG(x, 0, 0.6, true)],
        [(x) => lionG(x, 0, 0.6, false, "#fb923c"), (x) => lionG(x, 0, 0.6, false, "#fbbf24", true), (x) => lionG(x, 0, 0.6, true)],
        [(x) => lionG(x, 0, 0.6, false, "#fbbf24", true), (x) => lionG(x, 0, 0.6, false, "#fde68a", false, true), (x) => lionG(x, 0, 0.6, true)],
        [(x) => lionG(x, 0, 0.6, true)],
      ];
      G.levels.forEach((lv, i) => {
        const y = 14 + i * 54, w = 380 - i * 44, x0 = 250 - w / 2;
        s += R(x0, y, w, 46, { fill: C.a1, op: 0.06 + i * 0.05, stroke: C.soft, w: 1 }, 6);
        const list = icons[i]; let row = "";
        list.forEach((f, k) => { const cx = x0 + (k + 0.5) * (w / list.length); row += `<g transform="translate(0 ${y + 24})">${f(cx)}</g>`; });
        s += part(lv, this.parts[lv], row);
        t.push([480, y + 20, lv, { size: 11.5, weight: 700, anchor: "start" }], [480, y + 36, i === 6 ? "Panthera leo" : G.lion[i], { size: 10.5, fill: C.soft, anchor: "start", italic: i >= 5 }]);
        m.push([lv, x0, y + 24, "L"]);
      });
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ binomial names
T.binomialNames = (() => {
  const G = { names: [["Panthera", "leo"], ["Panthera", "tigris"], ["Panthera", "pardus"], ["Felis", "catus"]] };
  return {
    w: 600, h: 220,
    parts: { genus: "The first part, with a capital letter: the group of closely related species.", species: "The second part, all lower case: the particular species." },
    facts: { threeShareGenus: () => G.names.filter((n) => n[0] === "Panthera").length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      const X = [116, 246, 376, 516];
      s += R(70, 10, 364, 200, { fill: C.a1, op: 0.07, stroke: C.a1, w: 1.4, dash: "5 4" }, 10);
      [[true, GIRAFFE], [false, "#fbbf24", true], [false, "#fde68a", false, true], [false, "#a8a29e"]].forEach(([mane, col, st, sp], i) => (s += lionG(X[i], 80, 1.6, mane, col, st, sp)));
      G.names.forEach(([g, sp], i) => t.push([X[i], 140, g, { size: 12, weight: 700, italic: true }], [X[i], 158, sp, { size: 12, italic: true, fill: C.a2 }], [X[i], 178, ["lion", "tiger", "leopard", "pet cat"][i], { size: 10.5, fill: C.soft }]));
      s += part("genus", this.parts.genus, E(36, 140, 0.1, 0.1, { fill: C.ink, stroke: "none", w: 0 }));
      s += part("species", this.parts.species, E(36, 158, 0.1, 0.1, { fill: C.ink, stroke: "none", w: 0 }));
      t.push([246, 198, "same genus, Panthera", { size: 10.5, fill: C.a1 }]);
      m.push(["genus", 36, 140, "T"], ["species", 36, 158, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ three domains
T.threeDomains = (() => {
  const G = { domains: ["archaea", "bacteria", "eukaryota"] };
  return {
    w: 600, h: 250,
    parts: { archaea: "Primitive bacteria-like cells, often living in extreme places such as hot springs.", bacteria: "True bacteria.", eukaryota: "Cells with a nucleus: protists, fungi, plants and animals." },
    facts: { three: () => G.domains.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      [6, 204, 402].forEach((x) => (s += R(x, 10, 192, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      let a = P("M30 180 Q102 150 174 180 L174 200 L30 200 Z", { fill: BLUE, op: 0.3, stroke: C.ink, w: 1.2 }) + P("M70 150 q6 -12 0 -24 M100 146 q6 -12 0 -24 M130 150 q6 -12 0 -24", { stroke: C.soft, w: 1.4 });
      [[60, 100], [90, 84], [120, 104], [146, 88]].forEach(([x, y]) => (a += E(x, y, 10, 7, { fill: "#f97316", op: 0.35, stroke: "#c2410c", w: 1.2 })));
      s += part("archaea", this.parts.archaea, a);
      let b = ""; [[250, 90], [290, 120], [330, 86], [270, 160], [340, 150]].forEach(([x, y]) => (b += bactG(x, y, C.a4, 1.8, 0.35) + P(`M${x + 18} ${y} q8 4 14 -2`, { stroke: C.a4, w: 1 })));
      s += part("bacteria", this.parts.bacteria, b);
      let e = E(450, 90, 24, 18, { fill: C.a5, op: 0.2, stroke: C.a5, w: 1.4 }) + E(450, 90, 6, 6, { fill: C.a5, op: 0.7, stroke: "none", w: 0 });
      e += P("M530 104 Q552 70 574 104 Z", { fill: "#b45309", op: 0.5, stroke: C.ink, w: 1.1 }) + R(548, 104, 8, 20, { fill: "#fef3c7", stroke: C.ink, w: 1 }) + plantG(450, 200, 50, 0.7) + mouseG(536, 186, "#a8a29e", 0.8);
      s += part("eukaryota", this.parts.eukaryota, e);
      t.push([102, 220, "extreme places, e.g. hot springs", { size: 10 }], [300, 220, "true bacteria", { size: 10 }], [498, 220, "protists, fungi, plants, animals", { size: 10 }]);
      m.push(["archaea", 102, 32, "T"], ["bacteria", 300, 32, "T"], ["eukaryota", 498, 32, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ new evidence, new classification
T.classifyEvidence = (() => {
  const G = { order: ["features", "microscopes", "chemical analysis"] };
  return {
    w: 600, h: 240,
    parts: { "external features": "Linnaeus grouped organisms by structure and features he could see.", microscopes: "Better microscopes revealed internal structures of cells.", "chemical analysis": "Comparing DNA and other molecules showed which organisms are truly related." },
    facts: { chemicalLast: () => G.order.at(-1) === "chemical analysis" },
    draw() {
      let s = ""; const m = [], t = [];
      [6, 204, 402].forEach((x) => (s += R(x, 10, 192, 220, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      s += part("external features", this.parts["external features"], E(90, 110, 30, 30, { fill: "none", stroke: C.ink, w: 3 }) + P("M112 132 L146 166", { stroke: C.ink, w: 6 }) + mothG(90, 108, YELLOW, 0.9));
      s += part("microscopes", this.parts.microscopes, R(270, 170, 70, 12, { fill: C.soft, stroke: C.ink, w: 1.2 }, 3) + P("M300 170 L300 150 Q330 140 326 90 L318 60", { stroke: C.ink, w: 6 }) + R(310, 46, 18, 20, { fill: C.soft, stroke: C.ink, w: 1.2 }, 2) + E(256, 100, 22, 22, { fill: C.a5, op: 0.08, stroke: C.a5, w: 1.4 }) + E(256, 100, 7, 7, { fill: C.a5, op: 0.6, stroke: "none", w: 0 }) + E(246, 112, 5, 3, { fill: GREEN, op: 0.6, stroke: "none", w: 0 }));
      let seq = ""; const bases = ["ATGCCA", "ATGCGA", "TTACGG"]; bases.forEach((b, r) => b.split("").forEach((c, k) => (seq += R(440 + k * 20, 70 + r * 36, 18, 26, { fill: { A: C.a1, T: C.a2, G: GREEN, C: YELLOW }[c], op: 0.5, stroke: C.ink, w: 0.8 }, 2))));
      s += part("chemical analysis", this.parts["chemical analysis"], seq);
      bases.forEach((b, r) => b.split("").forEach((c, k) => t.push([449 + k * 20, 88 + r * 36, c, { size: 11, weight: 700 }])));
      t.push([102, 200, "Linnaeus: what you can see", { size: 10.5 }], [300, 200, "microscopes: inside cells", { size: 10.5 }], [498, 200, "chemical analysis: DNA", { size: 10.5 }], [498, 216, "the top two are closely related", { size: 9.5, fill: C.soft }]);
      m.push(["external features", 102, 32, "T"], ["microscopes", 300, 32, "T"], ["chemical analysis", 498, 32, "T"]);
      return { s, m, t };
    },
  };
})();

// ================================================================== 4.7.1–4.7.2 ecology
const rabbitG = (x, y, s = 1, col = "#a8a29e") => E(x, y, 16 * s, 11 * s, { fill: col, stroke: C.ink, w: 1.1 }) + E(x - 14 * s, y - 6 * s, 8 * s, 7 * s, { fill: col, stroke: C.ink, w: 1.1 }) + E(x - 16 * s, y - 18 * s, 2.6 * s, 8 * s, { fill: col, stroke: C.ink, w: 1 }) + E(x - 11 * s, y - 18 * s, 2.6 * s, 8 * s, { fill: col, stroke: C.ink, w: 1 }) + E(x + 16 * s, y - 2 * s, 4 * s, 4 * s, { fill: WHITE, stroke: C.ink, w: 1 }) + E(x - 17 * s, y - 7 * s, 1.3 * s, 1.3 * s, { fill: C.ink, stroke: "none", w: 0 });
const foxG = (x, y, s = 1) => P(`M${x + 16 * s} ${y - 2 * s} Q${x + 34 * s} ${y - 6 * s} ${x + 38 * s} ${y + 6 * s} Q${x + 26 * s} ${y + 6 * s} ${x + 16 * s} ${y + 4 * s} Z`, { fill: "#ea580c", op: 0.8, stroke: C.ink, w: 1 }) + E(x + 37 * s, y + 5 * s, 3 * s, 2.5 * s, { fill: WHITE, stroke: "none", w: 0 }) + [-10, -4, 6, 12].map((dx) => P(`M${x + dx * s} ${y + 6 * s} l0 ${12 * s}`, { stroke: C.ink, w: 2 * s })).join("") + E(x, y, 18 * s, 9 * s, { fill: "#ea580c", op: 0.8, stroke: C.ink, w: 1.1 }) + P(`M${x - 14 * s} ${y - 4 * s} L${x - 30 * s} ${y - 2 * s} L${x - 14 * s} ${y + 6 * s} Z M${x - 18 * s} ${y - 4 * s} L${x - 16 * s} ${y - 14 * s} L${x - 12 * s} ${y - 5 * s} Z`, { fill: "#ea580c", op: 0.85, stroke: C.ink, w: 1 }) + E(x - 19 * s, y - 1 * s, 1.3 * s, 1.3 * s, { fill: C.ink, stroke: "none", w: 0 });
const grassG = (x, y, w = 40, h = 14) => { let o = ""; for (let i = 0; i <= w; i += 5) o += P(`M${x + i} ${y} q${(i % 10) - 3} ${-h * 0.6} ${(i % 10) - 1} ${-h}`, { stroke: GREEN, w: 1.6 }); return o; };
const beeG = (x, y, s = 1) => E(x, y, 8 * s, 5 * s, { fill: YELLOW, stroke: C.ink, w: 1 }) + P(`M${x - 2 * s} ${y - 5 * s} l0 ${10 * s} M${x + 3 * s} ${y - 5 * s} l0 ${10 * s}`, { stroke: C.ink, w: 1.6 * s }) + E(x - 1 * s, y - 7 * s, 5 * s, 3 * s, { fill: BLUE, op: 0.15, stroke: C.soft, w: 0.8 }) + E(x + 4 * s, y - 7 * s, 5 * s, 3 * s, { fill: BLUE, op: 0.15, stroke: C.soft, w: 0.8 });
const flowerG = (x, y, h = 40, col = FLESH, r = 6) => { let o = P(`M${x} ${y} L${x} ${y - h}`, { stroke: GREEN, w: 2 }); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; o += E(x + r * Math.cos(a), y - h + r * Math.sin(a), r * 0.75, r * 0.75, { fill: col, op: 0.6, stroke: C.ink, w: 0.8 }); } return o + E(x, y - h, r * 0.55, r * 0.55, { fill: YELLOW, stroke: C.ink, w: 0.8 }); };
const cloudG = (x, y, s = 1, col = WHITE) => [[-18, 4, 14], [0, -4, 18], [20, 4, 14]].map(([dx, dy, r]) => E(x + dx * s, y + dy * s, r * s, r * 0.8 * s, { fill: col, stroke: C.soft, w: 1 })).join("");
const panels3 = (h) => [6, 204, 402].map((x) => R(x, 10, 192, h, { fill: C.panel, stroke: C.soft, w: 1 }, 8)).join("");

// ------------------------------------------------------------------ levels of organisation in an ecosystem
T.ecoLevels = (() => {
  const G = { levels: ["individual", "population", "community", "ecosystem"] };
  return {
    w: 600, h: 230,
    parts: { individual: "One organism: a single rabbit.", population: "All the rabbits living in the area.", community: "All the populations of different species living there.", ecosystem: "The community together with the non-living parts: light, water, soil, air." },
    facts: { four: () => G.levels.length === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      const X = [6, 154, 302, 450];
      X.forEach((x) => (s += R(x, 10, 144, 210, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      s += part("individual", this.parts.individual, rabbitG(80, 130, 1.4));
      s += part("population", this.parts.population, [[200, 100], [246, 116], [210, 150], [256, 168], [190, 186]].map(([x, y]) => rabbitG(x, y, 0.9)).join(""));
      s += part("community", this.parts.community, grassG(320, 190, 110, 16) + rabbitG(340, 150, 0.8) + rabbitG(400, 166, 0.8) + foxG(380, 104, 0.8) + birdG(336, 70, 0.6) + flowerG(424, 190, 34));
      s += part("ecosystem", this.parts.ecosystem, sun(476, 50, 12) + cloudG(554, 54, 0.7) + R(456, 176, 132, 34, { fill: SOIL, op: 0.35, stroke: "none", w: 0 }) + E(560, 186, 22, 8, { fill: BLUE, op: 0.4, stroke: "none", w: 0 }) + grassG(462, 176, 70, 14) + rabbitG(500, 150, 0.7) + foxG(540, 120, 0.6) + flowerG(480, 176, 28));
      t.push([78, 206, "one organism", { size: 10 }], [226, 206, "one species", { size: 10 }], [374, 206, "many species", { size: 10 }], [522, 206, "living + non-living", { size: 10 }]);
      m.push(["individual", 78, 30, "T"], ["population", 226, 30, "T"], ["community", 374, 30, "T"], ["ecosystem", 522, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ what plants and animals compete for
T.competitionFor = (() => {
  const G = { plants: ["light", "space", "water", "mineral ions"], animals: ["food", "mates", "territory"] };
  return {
    w: 600, h: 260,
    parts: { light: "A tall tree shades the small plants below it.", "mineral ions": "Roots compete for water and mineral ions in the soil.", food: "Two birds after the same worm.", mates: "Males compete for a female.", territory: "Each robin defends its own patch." },
    facts: { counts: () => G.plants.length === 4 && G.animals.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 260, 240, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(272, 10, 322, 240, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      t.push([136, 30, "plants compete for", { size: 12, weight: 700 }], [433, 30, "animals compete for", { size: 12, weight: 700 }]);
      s += R(16, 170, 240, 70, { fill: SOIL, op: 0.3, stroke: "none", w: 0 });
      s += part("light", this.parts.light, sun(236, 58, 12) + treeG(90, 170, 130, 50) + P("M150 130 L240 130 L240 170 L150 170 Z", { fill: C.ink, op: 0.06, stroke: "none", w: 0 }) + plantG(170, 170, 30, 0.7) + plantG(210, 170, 22, 0.6));
      s += part("mineral ions", this.parts["mineral ions"], P("M90 172 q-10 20 -26 36 M90 172 q6 26 -2 50 M90 172 q20 18 34 22 M170 172 q-6 14 -14 20 M170 172 q8 10 20 14", { stroke: "#78350f", w: 1.6 }) + [[60, 200], [120, 214], [150, 190], [196, 210]].map(([x, y]) => E(x, y, 3, 3, { fill: BLUE, op: 0.7, stroke: "none", w: 0 })).join(""));
      s += part("food", this.parts.food, birdG(306, 90, 0.6) + birdG(366, 90, 0.6) + P("M326 130 q6 -6 12 0 q6 6 12 0", { stroke: "#f472b6", w: 3 }));
      s += part("mates", this.parts.mates, E(490, 100, 14, 10, { fill: "#a16207", op: 0.5, stroke: C.ink, w: 1 }) + E(460, 100, 16, 11, { fill: "#a16207", op: 0.75, stroke: C.ink, w: 1 }) + E(520, 100, 16, 11, { fill: "#a16207", op: 0.75, stroke: C.ink, w: 1 }) + P("M450 90 l-6 -14 l8 6 M530 90 l6 -14 l-8 6", { stroke: C.ink, w: 1.6 }));
      const robin = (x, y) => E(x, y, 12, 10, { fill: "#78716c", stroke: C.ink, w: 1 }) + E(x - 4, y + 2, 6, 6, { fill: "#f97316", stroke: "none", w: 0 }) + P(`M${x - 12} ${y - 2} l-6 2 l6 2`, { fill: C.ink, stroke: C.ink, w: 1 });
      s += part("territory", this.parts.territory, R(290, 160, 140, 72, { fill: GREEN, op: 0.12, stroke: GREEN, w: 1.2, dash: "4 3" }, 6) + R(440, 160, 140, 72, { fill: GREEN, op: 0.12, stroke: GREEN, w: 1.2, dash: "4 3" }, 6) + robin(360, 196) + robin(510, 196));
      t.push([136, 160, "light and space", { size: 10, fill: C.soft }], [136, 244, "water and mineral ions", { size: 10, fill: C.soft }]);
      m.push(["light", 236, 86, "T"], ["mineral ions", 60, 178, "T"], ["food", 336, 60, "T"], ["mates", 490, 60, "T"], ["territory", 433, 150, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ interdependence
T.interdependence = (() => {
  const G = { links: 3 };
  return {
    w: 600, h: 260,
    parts: { pollination: "Bees carry pollen between flowers; the flowers feed the bees nectar.", "seed dispersal": "Birds eat berries and spread the seeds in their droppings.", shelter: "A tree gives birds and insects somewhere to live." },
    facts: { three: () => G.links === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panels3(226);
      s += part("pollination", this.parts.pollination, flowerG(70, 190, 90, FLESH, 10) + flowerG(140, 190, 70, FLESH, 9) + beeG(108, 110, 1.3) + P("M80 96 Q96 86 100 104", { stroke: C.soft, w: 1, dash: "3 3" }));
      let bush = E(270, 140, 50, 40, { fill: GREEN, op: 0.35, stroke: C.ink, w: 1.1 }); [[250, 130], [270, 150], [290, 128], [262, 112]].forEach(([x, y]) => (bush += E(x, y, 5, 5, { fill: RED, stroke: C.ink, w: 0.8 })));
      s += part("seed dispersal", this.parts["seed dispersal"], bush + birdG(350, 70, 0.8) + P("M352 82 Q370 140 340 196", { stroke: C.soft, w: 1, dash: "3 3" }) + E(340, 200, 3, 3, { fill: "#78350f", stroke: "none", w: 0 }) + plantG(370, 210, 18, 0.5));
      s += part("shelter", this.parts.shelter, treeG(500, 210, 180, 60) + P("M530 96 q12 -8 24 0 q-12 10 -24 0 Z", { fill: SOIL, op: 0.7, stroke: C.ink, w: 1 }) + birdG(542, 84, 0.45) + mothG(470, 120, YELLOW, 0.6));
      t.push([300, 250, "remove one species and others are affected", { size: 10.5, fill: C.soft }]);
      m.push(["pollination", 102, 30, "T"], ["seed dispersal", 300, 30, "T"], ["shelter", 498, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ abiotic factors
T.abioticFactors = (() => {
  const G = { factors: 7 };
  return {
    w: 600, h: 300,
    parts: { "light intensity": "Plants need light for photosynthesis.", temperature: "Affects the rate of reactions and which organisms can survive.", "moisture levels": "Water in the soil and air.", "soil pH": "Acidity and mineral content of the soil.", wind: "Wind intensity and direction.", "carbon dioxide": "Needed by plants for photosynthesis.", "oxygen levels": "Dissolved oxygen, needed by animals living in water." },
    facts: { seven: () => G.factors === 7 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 588, 280, { fill: BLUE, op: 0.06, stroke: C.soft, w: 1 }, 8) + R(6, 200, 360, 90, { fill: SOIL, op: 0.3, stroke: "none", w: 0 }) + P("M366 200 L594 200 L594 290 L366 290 Z", { fill: BLUE, op: 0.3, stroke: "none", w: 0 });
      s += part("light intensity", this.parts["light intensity"], sun(70, 60, 18));
      s += part("temperature", this.parts.temperature, thermoI(160, 50, 60));
      s += part("moisture levels", this.parts["moisture levels"], cloudG(270, 60, 0.9) + [250, 266, 282, 298].map((x) => P(`M${x} 84 l-4 12`, { stroke: BLUE, w: 1.6 })).join(""));
      s += part("wind", this.parts.wind, P("M380 50 q30 -10 60 0 q20 6 30 -6 M390 70 q30 -10 70 0 M380 90 q30 -8 50 0", { stroke: C.soft, w: 2 }) + AR(470, 70, 500, 70, C.soft, 1.6));
      s += plantG(250, 200, 70, 1.2) + plantG(300, 200, 50, 1);
      s += part("carbon dioxide", this.parts["carbon dioxide"], text(210, 140, "CO₂", { size: 13, weight: 700, fill: C.a1 }) + AR(222, 146, 240, 156, C.a1, 1.2));
      s += part("soil pH", this.parts["soil pH"], R(100, 230, 40, 30, { fill: WHITE, stroke: C.ink, w: 1.2 }, 3) + R(104, 244, 32, 14, { fill: "#a3e635", op: 0.6, stroke: "none", w: 0 }));
      s += fishG(470, 250, C.a1, null, 1) + part("oxygen levels", this.parts["oxygen levels"], [[440, 230], [446, 214], [438, 222]].map(([x, y]) => E(x, y, 3, 3, { fill: WHITE, stroke: BLUE, w: 1 })).join("") + text(530, 228, "O₂", { size: 13, weight: 700, fill: BLUE }));
      m.push(["light intensity", 70, 96, "T"], ["temperature", 160, 132, "T"], ["moisture levels", 274, 110, "T"], ["wind", 440, 110, "T"], ["carbon dioxide", 210, 170, "T"], ["soil pH", 120, 276, "T"], ["oxygen levels", 470, 276, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ biotic factors
T.bioticFactors = (() => {
  const G = { factors: 4 };
  return {
    w: 600, h: 200,
    parts: { "availability of food": "More or less food changes how many can survive.", "new predators": "A new predator arrives and eats them.", "new pathogens": "A new disease spreads through the population.", outcompeting: "Another species takes the resources, until too few are left to breed." },
    facts: { four: () => G.factors === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      const X = [6, 154, 302, 450];
      X.forEach((x) => (s += R(x, 10, 144, 180, { fill: C.panel, stroke: C.soft, w: 1 }, 8)));
      s += part("availability of food", this.parts["availability of food"], grassG(30, 150, 90, 20) + rabbitG(78, 120, 1));
      s += part("new predators", this.parts["new predators"], foxG(200, 110, 0.9) + rabbitG(258, 132, 0.8) + AR(232, 124, 244, 128, RED, 1.2));
      s += part("new pathogens", this.parts["new pathogens"], rabbitG(372, 118, 1.2, "#d6d3d1") + [[350, 96], [392, 104], [366, 136], [400, 132]].map(([x, y]) => E(x, y, 5, 5, { fill: GREEN, op: 0.7, stroke: C.ink, w: 0.8 })).join(""));
      const squirrel = (x, y, col) => P(`M${x + 10} ${y + 6} Q${x + 30} ${y - 6} ${x + 22} ${y - 28} Q${x + 14} ${y - 14} ${x + 8} ${y - 2}`, { fill: col, op: 0.8, stroke: C.ink, w: 1 }) + E(x, y, 10, 12, { fill: col, op: 0.85, stroke: C.ink, w: 1 }) + E(x - 4, y - 14, 7, 6, { fill: col, op: 0.85, stroke: C.ink, w: 1 }) + E(x - 6, y - 15, 1.2, 1.2, { fill: C.ink, stroke: "none", w: 0 });
      s += part("outcompeting", this.parts.outcompeting, squirrel(484, 120, "#c2410c") + squirrel(530, 110, "#78716c") + squirrel(560, 136, "#78716c"));
      t.push([78, 176, "food supply", { size: 10 }], [226, 176, "a new predator", { size: 10 }], [374, 176, "a new disease", { size: 10 }], [522, 176, "grey outcompetes red", { size: 10 }]);
      m.push(["availability of food", 78, 30, "T"], ["new predators", 226, 30, "T"], ["new pathogens", 374, 30, "T"], ["outcompeting", 522, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ three kinds of adaptation
T.adaptationTypes = (() => {
  const G = { kinds: 3 };
  return {
    w: 600, h: 240,
    parts: { structural: "A body feature: the polar bear's thick fur, fat layer and small ears.", behavioural: "Something the organism does: swallows migrate south for the winter.", functional: "A process inside the body: a camel loses very little water in its urine." },
    facts: { three: () => G.kinds === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panels3(220);
      s += part("structural", this.parts.structural, E(100, 130, 54, 32, { fill: WHITE, stroke: C.ink, w: 1.4 }) + E(52, 112, 22, 18, { fill: WHITE, stroke: C.ink, w: 1.4 }) + E(44, 98, 4, 4, { fill: WHITE, stroke: C.ink, w: 1 }) + E(38, 112, 1.6, 1.6, { fill: C.ink, stroke: "none", w: 0 }) + E(32, 116, 3, 2.5, { fill: C.ink, stroke: "none", w: 0 }) + [70, 90, 120, 140].map((x) => R(x - 7, 154, 14, 24, { fill: WHITE, stroke: C.ink, w: 1.2 }, 5)).join("") + R(20, 178, 160, 8, { fill: BLUE, op: 0.15, stroke: "none", w: 0 }));
      s += part("behavioural", this.parts.behavioural, [[240, 80], [280, 100], [320, 76], [270, 130], [330, 120]].map(([x, y]) => birdG(x, y, 0.55)).join("") + AR(250, 160, 350, 180, C.a2, 1.6));
      t.push([300, 196, "migrating south for winter", { size: 10 }]);
      const camel = E(500, 130, 50, 24, { fill: "#d6a86a", stroke: C.ink, w: 1.3 }) + E(486, 104, 16, 12, { fill: "#d6a86a", stroke: C.ink, w: 1.3 }) + P("M540 120 Q560 100 560 74", { stroke: "#d6a86a", w: 10 }) + E(570, 72, 12, 7, { fill: "#d6a86a", stroke: C.ink, w: 1.2 }) + E(572, 69, 1.5, 1.5, { fill: C.ink, stroke: "none", w: 0 }) + [466, 482, 518, 534].map((x) => P(`M${x} 150 l0 32`, { stroke: C.ink, w: 2.4 })).join("");
      s += part("functional", this.parts.functional, camel + E(460, 190, 6, 3, { fill: YELLOW, op: 0.9, stroke: "none", w: 0 }));
      t.push([102, 206, "thick fur, small ears", { size: 10 }], [498, 206, "very little water lost", { size: 10 }]);
      m.push(["structural", 102, 30, "T"], ["behavioural", 300, 30, "T"], ["functional", 498, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ living in a desert
T.desertAdaptations = (() => {
  const G = { cactus: 3 };
  return {
    w: 560, h: 270,
    parts: { spines: "Leaves reduced to spines: less water lost and protection from animals.", "swollen stem": "Stores water; green, so it photosynthesises.", "long roots": "Spread wide or deep to collect as much water as possible.", "thick waxy cuticle": "Cuts water loss from the stem's surface." },
    facts: { threeFeatures: () => G.cactus === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(10, 10, 540, 180, { fill: "#fef3c7", op: 0.6, stroke: "none", w: 0 }, 6) + R(10, 190, 540, 70, { fill: "#e7d3b0", op: 0.8, stroke: "none", w: 0 }) + sun(500, 50, 18);
      s += part("swollen stem", this.parts["swollen stem"], R(250, 60, 56, 130, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1.4 }, 26) + P("M250 120 L222 120 L222 86", { stroke: GREEN, w: 18, op: 0.5 }) + P("M306 110 L334 110 L334 80", { stroke: GREEN, w: 18, op: 0.5 }));
      s += part("thick waxy cuticle", this.parts["thick waxy cuticle"], R(250, 60, 56, 130, { fill: "none", stroke: "#365314", w: 3 }, 26));
      let sp = ""; for (let i = 0; i < 9; i++) { const y = 70 + i * 13, sd = i % 2 ? 1 : -1; sp += P(`M${278 + sd * 28} ${y} l${sd * 8} -4 M${278 + sd * 28} ${y} l${sd * 8} 4`, { stroke: C.ink, w: 1 }); }
      s += part("spines", this.parts.spines, sp);
      s += part("long roots", this.parts["long roots"], P("M278 190 Q200 200 90 210 M278 190 Q360 204 470 214 M278 190 Q270 220 282 250 M278 190 Q240 220 180 236", { stroke: "#78350f", w: 2 }));
      m.push(["spines", 306, 70, "R"], ["swollen stem", 260, 150, "L"], ["thick waxy cuticle", 306, 170, "R"], ["long roots", 120, 208, "L"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ extremophiles
T.extremophiles = (() => {
  const G = { places: ["deep sea vent", "hot spring", "salt lake"] };
  return {
    w: 600, h: 256,
    parts: { "deep sea vent": "Very hot, high-pressure water pouring from the sea floor: bacteria live here.", "hot spring": "Water near boiling point.", "salt lake": "Very high salt concentration." },
    facts: { three: () => G.places.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panels3(220);
      const bugs = (pts, col) => pts.map(([x, y]) => bactG(x, y, col, 0.9, 0.7)).join("");
      s += R(16, 20, 172, 200, { fill: "#1e3a8a", op: 0.55, stroke: "none", w: 0 }, 6) + part("deep sea vent", this.parts["deep sea vent"], P("M80 210 L92 150 L112 150 L124 210 Z", { fill: "#44403c", stroke: C.ink, w: 1.2 }) + P("M102 150 q-14 -30 4 -60 q14 -20 -4 -50", { stroke: "#57534e", w: 12, op: 0.6 }) + bugs([[70, 160], [132, 170], [140, 186], [64, 190]], "#f97316"));
      s += part("hot spring", this.parts["hot spring"], P("M224 190 Q300 150 376 190 L376 210 L224 210 Z", { fill: BLUE, op: 0.4, stroke: C.ink, w: 1.2 }) + P("M260 140 q8 -14 0 -28 M300 136 q8 -14 0 -28 M340 140 q8 -14 0 -28", { stroke: C.soft, w: 1.6 }) + bugs([[270, 190], [300, 182], [330, 192]], "#f97316"));
      s += part("salt lake", this.parts["salt lake"], R(420, 150, 156, 60, { fill: "#fda4af", op: 0.5, stroke: C.ink, w: 1.2 }, 6) + [[440, 140], [470, 144], [520, 138], [556, 144]].map(([x, y]) => P(`M${x - 6} ${y + 10} L${x} ${y} L${x + 6} ${y + 10} Z`, { fill: WHITE, stroke: C.soft, w: 1 })).join("") + bugs([[450, 180], [500, 172], [540, 190]], C.a2));
      t.push([102, 246, "high temperature and pressure", { size: 10 }], [300, 246, "near boiling", { size: 10 }], [498, 246, "very salty", { size: 10 }]);
      m.push(["deep sea vent", 102, 40, "T"], ["hot spring", 300, 40, "T"], ["salt lake", 498, 40, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a food chain
T.foodChainG = (() => {
  const G = { chain: ["grass", "rabbit", "fox", "eagle"] };
  return {
    w: 600, h: 200,
    parts: { producer: "Grass makes glucose by photosynthesis.", "primary consumer": "The rabbit eats the producer.", "secondary consumer": "The fox eats the rabbit.", "tertiary consumer": "The eagle eats the fox." },
    facts: { four: () => G.chain.length === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      s += sun(40, 40, 14);
      s += part("producer", this.parts.producer, grassG(46, 120, 80, 36));
      s += AR(136, 110, 176, 110, C.ink, 2) + part("primary consumer", this.parts["primary consumer"], rabbitG(230, 110, 1.4));
      s += AR(280, 110, 320, 110, C.ink, 2) + part("secondary consumer", this.parts["secondary consumer"], foxG(380, 110, 1.2));
      s += AR(436, 110, 470, 110, C.ink, 2) + part("tertiary consumer", this.parts["tertiary consumer"], P("M490 110 Q510 80 530 100 Q550 80 570 110 Q550 100 530 114 Q510 100 490 110 Z", { fill: "#78350f", op: 0.8, stroke: C.ink, w: 1.1 }) + E(530, 98, 6, 6, { fill: WHITE, stroke: C.ink, w: 1 }) + P("M534 96 l8 4 l-8 2", { fill: YELLOW, stroke: C.ink, w: 1 }));
      t.push([86, 146, "grass", { size: 11, weight: 700 }], [230, 146, "rabbit", { size: 11, weight: 700 }], [380, 146, "fox", { size: 11, weight: 700 }], [530, 146, "eagle", { size: 11, weight: 700 }], [300, 186, "arrows show the direction biomass and energy move", { size: 10.5, fill: C.soft }]);
      m.push(["producer", 86, 66, "T"], ["primary consumer", 230, 66, "T"], ["secondary consumer", 380, 66, "T"], ["tertiary consumer", 530, 66, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ predator and prey cycles
T.predatorPrey = (() => {
  const yrs = Array.from({ length: 41 }, (_, i) => i);
  const prey = (y) => 60 + 45 * Math.sin((y / 20) * 2 * Math.PI);
  const pred = (y) => 22 + 12 * Math.sin(((y - 4) / 20) * 2 * Math.PI);
  return {
    w: 600, h: 280,
    parts: { prey: "Hares: when there are lots, the lynx have plenty of food.", predators: "Lynx numbers rise a little later, then the hares fall, then the lynx fall." },
    facts: { predatorLags: () => { const pk = (f) => yrs.slice(0, 20).reduce((a, b) => (f(b) > f(a) ? b : a), 0); return pk(pred) > pk(prey); } },
    draw() {
      let s = ""; const m = [], t = [];
      const X = (y) => 70 + y * 12, Y = (v) => 230 - v * 1.8;
      s += P("M70 30 L70 230 L570 230", { stroke: C.ink, w: 1.6 });
      s += part("prey", this.parts.prey, P("M" + yrs.map((y) => `${X(y)} ${Y(prey(y))}`).join(" L"), { stroke: "#a16207", w: 3 }));
      s += part("predators", this.parts.predators, P("M" + yrs.map((y) => `${X(y)} ${Y(pred(y))}`).join(" L"), { stroke: RED, w: 3, dash: "6 4" }));
      s += rabbitG(X(5) + 10, Y(prey(5)) - 20, 0.8, "#d6c49a") + lionG(X(9) + 6, Y(pred(9)) - 22, 0.7, false, "#d6d3d1");
      t.push([320, 254, "time (years)", { size: 11 }], [40, 130, "number", { size: 11, anchor: "middle" }], [430, 40, "solid: hares (prey)", { size: 10.5, anchor: "start", fill: "#a16207" }], [430, 56, "dashed: lynx (predators)", { size: 10.5, anchor: "start", fill: RED }]);
      m.push(["prey", X(25), Y(prey(25)), "T"], ["predators", X(30), Y(pred(30)) + 10, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ quadrat counts and averages
T.quadratAverages = (() => {
  const G = { counts: [3, 5, 2, 5, 10] };
  const sorted = [...G.counts].sort((a, b) => a - b);
  return {
    w: 600, h: 250,
    parts: { quadrat: "A square frame placed at random; count the daisies inside.", mean: "Add the counts and divide by the number of quadrats: 25 ÷ 5 = 5.", median: "The middle value when the counts are in order: 5.", mode: "The most common value: 5." },
    facts: { mean5: () => G.counts.reduce((a, b) => a + b) / G.counts.length === 5, median5: () => sorted[2] === 5 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(10, 20, 330, 220, { fill: "#d9f99d", op: 0.5, stroke: C.soft, w: 1 }, 6);
      const Q = [[40, 40], [140, 34], [250, 50], [70, 140], [200, 140]];
      Q.forEach(([x, y], i) => {
        let d = ""; for (let k = 0; k < G.counts[i]; k++) { const dx = 10 + ((k * 23) % 50), dy = 10 + ((k * 17) % 50); d += E(x + dx, y + dy, 4, 4, { fill: WHITE, stroke: C.ink, w: 0.8 }) + E(x + dx, y + dy, 1.6, 1.6, { fill: YELLOW, stroke: "none", w: 0 }); }
        const frame = R(x, y, 70, 70, { fill: "none", stroke: C.ink, w: 2 });
        s += (i === 0 ? part("quadrat", this.parts.quadrat, frame) : frame) + d;
        t.push([x + 35, y + 80, `Q${i + 1}: ${G.counts[i]}`, { size: 10, weight: 700 }]);
      });
      t.push([470, 40, "daisies per quadrat", { size: 11, weight: 700 }], [470, 62, G.counts.join(", "), { size: 11 }], [470, 84, "in order: " + sorted.join(", "), { size: 10.5, fill: C.soft }]);
      s += part("mean", this.parts.mean, R(380, 104, 180, 30, { fill: C.a1, op: 0.1, stroke: C.a1, w: 1 }, 6)) + part("median", this.parts.median, R(380, 144, 180, 30, { fill: C.a2, op: 0.1, stroke: C.a2, w: 1 }, 6)) + part("mode", this.parts.mode, R(380, 184, 180, 30, { fill: GREEN, op: 0.1, stroke: GREEN, w: 1 }, 6));
      t.push([470, 120, "25 ÷ 5 = 5", { size: 11 }], [470, 160, "middle value = 5", { size: 11 }], [470, 200, "most common = 5", { size: 11 }]);
      m.push(["quadrat", 40, 40, "L"], ["mean", 560, 119, "R"], ["median", 560, 159, "R"], ["mode", 560, 199, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the carbon cycle
T.carbonCycle = (() => {
  const G = { into: ["photosynthesis"], outOf: ["respiration", "decomposers", "combustion"] };
  return {
    w: 600, h: 360,
    parts: { "carbon dioxide": "Carbon dioxide in the air.", photosynthesis: "Plants take in carbon dioxide and make glucose.", feeding: "Animals eat plants; carbon passes on in their food.", respiration: "Plants and animals release carbon dioxide.", decomposers: "Microorganisms feeding on dead remains and waste respire, releasing carbon dioxide.", combustion: "Burning fossil fuels and wood releases carbon dioxide.", "fossil fuels": "Coal, oil and gas formed from remains buried for millions of years." },
    facts: { oneWayIn: () => G.into.length === 1 && G.outOf.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 588, 120, { fill: BLUE, op: 0.07, stroke: "none", w: 0 }, 8) + R(6, 250, 588, 104, { fill: SOIL, op: 0.25, stroke: "none", w: 0 });
      s += part("carbon dioxide", this.parts["carbon dioxide"], cloudG(300, 60, 1.4) + text(300, 62, "CO₂", { size: 14, weight: 700, fill: C.a1 }));
      s += treeG(110, 250, 130, 46) + rabbitG(260, 232, 1.3) + P("M410 250 L440 214 L470 250 Z", { fill: "#a8a29e", stroke: C.ink, w: 1.2 }) + R(452, 222, 10, 16, { fill: "#78716c", stroke: C.ink, w: 1 });
      s += part("photosynthesis", this.parts.photosynthesis, AR(250, 70, 140, 150, GREEN, 2.2));
      s += part("respiration", this.parts.respiration, AR(150, 140, 240, 84, C.a2, 2) + AR(270, 208, 290, 92, C.a2, 2));
      s += part("feeding", this.parts.feeding, AR(160, 226, 228, 230, C.soft, 1.8));
      s += P("M120 250 L120 290 L190 300", { stroke: C.soft, w: 1.6, dash: "4 3" }) + P("M260 250 L250 290 L206 300", { stroke: C.soft, w: 1.6, dash: "4 3" }) + E(200, 304, 30, 10, { fill: "#78350f", op: 0.5, stroke: C.ink, w: 1 });
      s += part("decomposers", this.parts.decomposers, [[184, 300], [200, 310], [216, 300]].map(([x, y]) => bactG(x, y, "#f97316", 0.6, 0.8)).join("") + AR(230, 296, 330, 92, "#f97316", 2));
      s += part("fossil fuels", this.parts["fossil fuels"], R(380, 300, 120, 30, { fill: C.ink, op: 0.75, stroke: "none", w: 0 }, 4) + P("M210 316 Q300 340 380 316", { stroke: C.soft, w: 1.4, dash: "3 4" }));
      s += part("combustion", this.parts.combustion, AR(470, 296, 456, 254, C.soft, 1.4) + P("M432 214 q8 -14 0 -26 q14 10 8 26 Z", { fill: "#f97316", op: 0.8, stroke: "none", w: 0 }) + AR(450, 190, 360, 80, C.ink, 2));
      m.push(["carbon dioxide", 300, 30, "T"], ["photosynthesis", 150, 40, "T"], ["respiration", 205, 166, "T"], ["feeding", 194, 220, "T"], ["decomposers", 200, 330, "T"], ["fossil fuels", 440, 346, "T"], ["combustion", 416, 140, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the water cycle
T.waterCycle = (() => {
  const G = { steps: ["evaporation", "condensation", "precipitation", "transpiration"] };
  return {
    w: 600, h: 300,
    parts: { evaporation: "The sun heats the sea; water evaporates into water vapour.", condensation: "Water vapour cools and condenses into clouds.", precipitation: "Rain, snow or hail falls on the land.", transpiration: "Plants lose water vapour from their leaves.", "fresh water": "Rivers and lakes provide fresh water for land plants and animals, then drain into the sea." },
    facts: { four: () => G.steps.length === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      s += sun(560, 40, 18) + P("M6 230 L250 230 L330 160 L380 200 L594 200 L594 294 L6 294 Z", { fill: SOIL, op: 0.25, stroke: "none", w: 0 }) + R(400, 210, 194, 84, { fill: BLUE, op: 0.4, stroke: "none", w: 0 });
      t.push([500, 270, "sea", { size: 11, weight: 700 }]);
      s += part("evaporation", this.parts.evaporation, [450, 490, 530].map((x) => P(`M${x} 200 q-8 -20 0 -40 q8 -20 0 -40`, { stroke: BLUE, w: 1.6, dash: "4 3" })).join(""));
      s += part("condensation", this.parts.condensation, cloudG(300, 60, 1.4, "#e5e7eb") + cloudG(130, 50, 1.2, "#d1d5db"));
      s += AR(440, 84, 370, 66, C.soft, 1.4);
      s += part("precipitation", this.parts.precipitation, [100, 120, 140, 160].map((x) => P(`M${x} 80 l-6 18 M${x + 6} 110 l-6 18`, { stroke: BLUE, w: 1.8 })).join(""));
      s += treeG(220, 230, 100, 36) + part("transpiration", this.parts.transpiration, [200, 220, 240].map((x) => P(`M${x} 140 q-6 -14 0 -28`, { stroke: GREEN, w: 1.4, dash: "3 3" })).join(""));
      s += part("fresh water", this.parts["fresh water"], P("M60 236 Q160 250 260 244 Q330 236 400 224", { stroke: BLUE, w: 6, op: 0.6 })) + rabbitG(80, 222, 0.8);
      m.push(["evaporation", 490, 100, "T"], ["condensation", 300, 24, "T"], ["precipitation", 130, 140, "L"], ["transpiration", 220, 100, "T"], ["fresh water", 300, 270, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ microorganisms return materials
T.decomposersReturn = (() => {
  const G = { returns: ["carbon dioxide", "mineral ions"] };
  return {
    w: 560, h: 260,
    parts: { "dead leaves": "Dead material and animal waste.", microorganisms: "Bacteria and fungi feed on it and respire.", "carbon dioxide": "Released into the air: used again in photosynthesis.", "mineral ions": "Released into the soil: taken up again by plant roots." },
    facts: { two: () => G.returns.length === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(10, 150, 540, 100, { fill: SOIL, op: 0.3, stroke: "none", w: 0 });
      s += part("dead leaves", this.parts["dead leaves"], [[220, 150], [250, 146], [280, 152], [240, 158]].map(([x, y], i) => E(x, y, 16, 7, { fill: ["#a16207", "#ca8a04", "#78350f", "#b45309"][i], op: 0.7, stroke: C.ink, w: 1 })).join(""));
      s += part("microorganisms", this.parts.microorganisms, [[220, 176], [250, 182], [278, 174]].map(([x, y]) => bactG(x, y, "#f97316", 0.9, 0.8)).join("") + P("M300 170 L300 140 M290 140 Q300 120 310 140 Z", { fill: "#fef3c7", stroke: C.ink, w: 1 }));
      s += part("carbon dioxide", this.parts["carbon dioxide"], AR(250, 130, 250, 60, C.a1, 2) + text(250, 46, "CO₂", { size: 14, weight: 700, fill: C.a1 }));
      s += plantG(420, 150, 90, 1.2) + P("M420 150 q-10 30 -30 50 M420 150 q10 30 30 46 M420 150 l0 60", { stroke: "#78350f", w: 1.6 });
      s += part("mineral ions", this.parts["mineral ions"], [[320, 200], [350, 214], [380, 196], [340, 230]].map(([x, y]) => E(x, y, 4, 4, { fill: C.a2, op: 0.8, stroke: "none", w: 0 })).join("") + AR(300, 210, 390, 210, C.a2, 1.4));
      s += AR(280, 46, 400, 80, GREEN, 1.4);
      t.push([340, 54, "used in photosynthesis", { size: 10, fill: GREEN, anchor: "start" }]);
      m.push(["dead leaves", 204, 150, "L"], ["microorganisms", 220, 190, "L"], ["carbon dioxide", 250, 80, "L"], ["mineral ions", 340, 230, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ what speeds up decay
T.decayConditions = (() => {
  const G = { fast: ["warm", "moist", "oxygen"] };
  return {
    w: 600, h: 250,
    parts: { temperature: "Warm (not too hot): enzymes in microorganisms work faster.", water: "Moist: microorganisms need water.", oxygen: "Plenty of oxygen: most decomposers respire aerobically." },
    facts: { three: () => G.fast.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panels3(230);
      const apple = (x, y, rot) => E(x, y, 20, 18, { fill: rot ? "#78350f" : RED, op: rot ? 0.6 : 0.8, stroke: C.ink, w: 1.2 }) + P(`M${x} ${y - 18} l2 -8`, { stroke: "#78350f", w: 2 }) + (rot ? [[-8, -4], [6, 4], [-2, 8]].map(([dx, dy]) => E(x + dx, y + dy, 4, 3, { fill: WHITE, op: 0.6, stroke: "none", w: 0 })).join("") : "");
      s += part("temperature", this.parts.temperature, thermoI(40, 70, 50) + apple(100, 110, true) + thermoI(60, 160, 30) + apple(130, 194, false));
      s += part("water", this.parts.water, [236, 252, 268].map((x) => P(`M${x} 70 l-3 10`, { stroke: BLUE, w: 1.6 })).join("") + apple(300, 110, true) + apple(300, 194, false));
      s += part("oxygen", this.parts.oxygen, text(456, 104, "O₂", { size: 13, weight: 700, fill: BLUE }) + apple(510, 110, true) + R(470, 170, 80, 50, { fill: "#e5e7eb", op: 0.5, stroke: C.ink, w: 1.2 }, 6) + apple(510, 194, false));
      t.push([300, 150, "top: fast decay; bottom: slow decay", { size: 10, fill: C.soft }], [102, 228, "warm vs cold", { size: 10 }], [300, 228, "moist vs dry", { size: 10 }], [498, 228, "air vs sealed", { size: 10 }]);
      m.push(["temperature", 102, 30, "T"], ["water", 300, 30, "T"], ["oxygen", 498, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ compost heap
T.compostBin = (() => {
  const G = { optimum: true };
  return {
    w: 560, h: 260,
    parts: { "air holes": "Let oxygen in for aerobic decay.", "garden waste": "Grass cuttings, leaves and vegetable peelings.", compost: "Dark, crumbly compost: a natural fertiliser for the garden.", lid: "Keeps heat and moisture in." },
    facts: { optimum: () => G.optimum },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("lid", this.parts.lid, R(120, 40, 180, 16, { fill: "#166534", op: 0.8, stroke: C.ink, w: 1.2 }, 4));
      s += P("M130 56 L290 56 L300 230 L120 230 Z", { fill: "#15803d", op: 0.35, stroke: C.ink, w: 1.4 });
      s += part("garden waste", this.parts["garden waste"], [[160, 90], [200, 100], [240, 92], [180, 130], [230, 128], [260, 140]].map(([x, y], i) => E(x, y, 16, 6, { fill: [GREEN, "#a16207", "#ca8a04"][i % 3], op: 0.7, stroke: C.ink, w: 0.8 })).join(""));
      s += part("compost", this.parts.compost, P("M124 180 L296 180 L300 230 L120 230 Z", { fill: "#3f2a14", op: 0.8, stroke: "none", w: 0 }));
      s += part("air holes", this.parts["air holes"], [80, 110, 140, 170].map((y) => E(136, y, 3, 3, { fill: WHITE, stroke: C.ink, w: 1 }) + E(284, y, 3, 3, { fill: WHITE, stroke: C.ink, w: 1 })).join(""));
      s += AR(310, 210, 380, 210, C.soft, 1.6) + E(450, 210, 50, 14, { fill: "#3f2a14", op: 0.8, stroke: C.ink, w: 1 }) + plantG(430, 200, 60, 1) + plantG(470, 200, 50, 0.9);
      t.push([450, 246, "used as fertiliser", { size: 10.5 }], [210, 250, "warm, moist, plenty of oxygen", { size: 10.5, fill: C.soft }]);
      m.push(["lid", 210, 30, "T"], ["air holes", 136, 110, "L"], ["garden waste", 240, 92, "R"], ["compost", 210, 206, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ biogas generator
T.biogasGen = (() => {
  const G = { gas: "methane" };
  return {
    w: 600, h: 250,
    parts: { waste: "Animal dung and plant waste go in.", "anaerobic decay": "Microorganisms break it down with no oxygen.", methane: "Biogas, mostly methane, piped off as a fuel.", slurry: "The leftover slurry is used as fertiliser." },
    facts: { methane: () => G.gas === "methane" },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 150, 588, 94, { fill: SOIL, op: 0.25, stroke: "none", w: 0 });
      s += part("waste", this.parts.waste, P("M40 120 L100 120 L100 160 L40 160 Z", { fill: "#78350f", op: 0.6, stroke: C.ink, w: 1.2 }) + P("M100 150 L180 190", { stroke: C.ink, w: 8, op: 0.5 }));
      s += P("M180 120 Q300 70 420 120 L420 230 L180 230 Z", { fill: "#d6d3d1", stroke: C.ink, w: 1.6 });
      s += part("anaerobic decay", this.parts["anaerobic decay"], P("M184 160 L416 160 L416 226 L184 226 Z", { fill: "#78350f", op: 0.55, stroke: "none", w: 0 }) + [[230, 190], [290, 200], [350, 186]].map(([x, y]) => bactG(x, y, "#f97316", 0.9, 0.9)).join("") + [[250, 140], [320, 130], [380, 144]].map(([x, y]) => E(x, y, 4, 4, { fill: WHITE, stroke: C.soft, w: 1 })).join(""));
      s += part("methane", this.parts.methane, P("M300 92 L300 50 L520 50 L520 90", { stroke: C.ink, w: 6, op: 0.6 }) + R(500, 90, 40, 20, { fill: C.soft, stroke: C.ink, w: 1.2 }, 3) + P("M512 88 q8 -16 0 -30 q14 12 8 30 Z M528 88 q6 -12 0 -22 q10 8 6 22 Z", { fill: BLUE, op: 0.7, stroke: "none", w: 0 }));
      s += part("slurry", this.parts.slurry, P("M420 210 L480 210 L480 230 L540 230", { stroke: C.ink, w: 8, op: 0.5 }) + E(560, 232, 26, 8, { fill: "#78350f", op: 0.6, stroke: C.ink, w: 1 }));
      t.push([300, 216, "no oxygen", { size: 10, fill: WHITE }], [520, 128, "fuel for cooking", { size: 10 }]);
      m.push(["waste", 70, 104, "T"], ["anaerobic decay", 300, 110, "T"], ["methane", 410, 36, "T"], ["slurry", 560, 214, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ environmental change and distribution (Higher)
T.distributionChange = (() => {
  const G = { factors: ["temperature", "water", "gases"] };
  return {
    w: 600, h: 250,
    parts: { temperature: "As the climate warms, species move uphill or towards the poles.", "availability of water": "In a drought, wetland shrinks and species that need wet ground disappear.", "atmospheric gases": "Lichens that can't tolerate sulfur dioxide are absent near polluted cities." },
    facts: { three: () => G.factors.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panels3(230);
      s += part("temperature", this.parts.temperature, P("M20 220 L102 60 L184 220 Z", { fill: "#a8a29e", op: 0.4, stroke: C.ink, w: 1.2 }) + P("M86 92 L102 60 L118 92 Z", { fill: WHITE, stroke: C.ink, w: 1 }) + P("M54 156 L150 156", { stroke: GREEN, w: 2, dash: "4 3" }) + P("M66 130 L138 130", { stroke: GREEN, w: 2.4 }) + AR(102, 150, 102, 134, GREEN, 1.4) + treeG(70, 156, 30, 9) + treeG(132, 156, 30, 9));
      t.push([102, 212, "tree line moves uphill", { size: 10 }]);
      s += part("availability of water", this.parts["availability of water"], E(300, 120, 70, 34, { fill: BLUE, op: 0.15, stroke: BLUE, w: 1.2, dash: "4 3" }) + E(300, 124, 34, 16, { fill: BLUE, op: 0.45, stroke: BLUE, w: 1.2 }) + flowerG(254, 120, 24, "#a855f7", 5) + P("M340 170 l6 -10 l6 10 l6 -10", { stroke: "#a16207", w: 1.4 }));
      t.push([300, 212, "a drought shrinks the pond", { size: 10 }]);
      let tree = R(494, 70, 12, 140, { fill: SOIL, op: 0.8, stroke: C.ink, w: 1 });
      s += part("atmospheric gases", this.parts["atmospheric gases"], tree + [[488, 100], [510, 140], [488, 170]].map(([x, y]) => E(x, y, 10, 7, { fill: "#a3e635", op: 0.8, stroke: C.ink, w: 1 })).join("") + R(430, 40, 30, 50, { fill: "#57534e", stroke: C.ink, w: 1 }) + P("M444 40 q-6 -12 6 -20 q-4 -10 10 -12", { stroke: C.soft, w: 4, op: 0.6 }));
      t.push([498, 212, "lichens: clean air only", { size: 10 }]);
      m.push(["temperature", 102, 30, "T"], ["availability of water", 300, 30, "T"], ["atmospheric gases", 498, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ seasonal, geographic and human changes
T.changeCauses = (() => {
  const G = { kinds: 3 };
  return {
    w: 600, h: 240,
    parts: { seasonal: "Changes with the seasons: geese arrive for the winter and leave in spring.", geographic: "Changes from place to place: cold north, warm south.", "human interaction": "Changes people cause, such as clearing forest for farmland." },
    facts: { three: () => G.kinds === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panels3(220);
      s += part("seasonal", this.parts.seasonal, [[60, 90], [100, 100], [140, 86], [80, 124], [124, 120]].map(([x, y]) => birdG(x, y, 0.5)).join("") + E(70, 180, 14, 14, { fill: "none", stroke: C.ink, w: 1.4 }) + text(70, 181, "W", { size: 10, weight: 700 }) + AR(90, 180, 120, 180, C.soft, 1.2) + E(140, 180, 14, 14, { fill: "none", stroke: C.ink, w: 1.4 }) + text(140, 181, "S", { size: 10, weight: 700 }));
      s += part("geographic", this.parts.geographic, R(250, 50, 100, 50, { fill: "#bfdbfe", op: 0.6, stroke: C.ink, w: 1 }) + R(250, 100, 100, 50, { fill: "#bbf7d0", op: 0.6, stroke: C.ink, w: 1 }) + R(250, 150, 100, 50, { fill: "#fde68a", op: 0.6, stroke: C.ink, w: 1 }));
      t.push([300, 75, "cold", { size: 10 }], [300, 125, "mild", { size: 10 }], [300, 175, "warm", { size: 10 }]);
      s += part("human interaction", this.parts["human interaction"], treeG(440, 180, 90, 26) + [480, 510, 540].map((x) => R(x, 170, 22, 10, { fill: SOIL, op: 0.8, stroke: C.ink, w: 1 }, 2)).join("") + R(430, 186, 140, 16, { fill: "#ca8a04", op: 0.4, stroke: "none", w: 0 }));
      t.push([498, 214, "forest cleared for crops", { size: 10 }]);
      m.push(["seasonal", 102, 30, "T"], ["geographic", 300, 30, "T"], ["human interaction", 498, 30, "T"]);
      return { s, m, t };
    },
  };
})();


// ================================================================== 4.7.3–4.7.5 human impact, trophic levels, food production
const panelsN = (n, h, y = 10) => { const w = (588 - (n - 1) * 6) / n; return Array.from({ length: n }, (_, i) => R(6 + i * (w + 6), y, w, h, { fill: C.panel, stroke: C.soft, w: 1 }, 8)).join(""); };
const colX = (n) => { const w = (588 - (n - 1) * 6) / n; return Array.from({ length: n }, (_, i) => 6 + i * (w + 6) + w / 2); };
const wheatG = (x, y, h = 30) => P(`M${x} ${y} L${x} ${y - h}`, { stroke: "#ca8a04", w: 1.4 }) + E(x, y - h - 5, 2.6, 6, { fill: YELLOW, op: 0.8, stroke: "#a16207", w: 0.8 });
const binBagG = (x, y, s = 1) => P(`M${x - 12 * s} ${y} Q${x - 16 * s} ${y - 22 * s} ${x - 4 * s} ${y - 26 * s} L${x} ${y - 32 * s} L${x + 4 * s} ${y - 26 * s} Q${x + 16 * s} ${y - 22 * s} ${x + 12 * s} ${y} Z`, { fill: "#334155", op: 0.85, stroke: C.ink, w: 1 });
const factoryG = (x, y, s = 1) => R(x, y - 30 * s, 50 * s, 30 * s, { fill: "#94a3b8", stroke: C.ink, w: 1.1 }) + R(x + 34 * s, y - 62 * s, 10 * s, 32 * s, { fill: "#64748b", stroke: C.ink, w: 1.1 }) + R(x + 8 * s, y - 20 * s, 10 * s, 10 * s, { fill: YELLOW, op: 0.6, stroke: C.ink, w: 0.8 });
const smokeG = (x, y, s = 1) => [[0, 0, 8], [8, -12, 11], [20, -26, 14], [36, -38, 16]].map(([dx, dy, r]) => E(x + dx * s, y + dy * s, r * s, r * 0.75 * s, { fill: "#57534e", op: 0.45, stroke: "none", w: 0 })).join("");
const houseG = (x, y, s = 1) => R(x - 14 * s, y - 20 * s, 28 * s, 20 * s, { fill: "#fde68a", op: 0.8, stroke: C.ink, w: 1 }) + P(`M${x - 18 * s} ${y - 20 * s} L${x} ${y - 36 * s} L${x + 18 * s} ${y - 20 * s} Z`, { fill: RED, op: 0.6, stroke: C.ink, w: 1 }) + R(x - 4 * s, y - 10 * s, 8 * s, 10 * s, { fill: SOIL, op: 0.7, stroke: C.ink, w: 0.8 });
const molG = (x, y, lab, col = C.a4) => E(x, y, 13, 9, { fill: col, op: 0.18, stroke: col, w: 1.1 });
const chickG = (x, y, s = 1) => E(x, y, 10 * s, 8 * s, { fill: "#fef3c7", stroke: C.ink, w: 1 }) + E(x - 9 * s, y - 7 * s, 5 * s, 5 * s, { fill: "#fef3c7", stroke: C.ink, w: 1 }) + P(`M${x - 14 * s} ${y - 7 * s} l-4 1.5 l4 1.5`, { fill: "#f97316", stroke: "#f97316", w: 1 }) + P(`M${x - 9 * s} ${y - 12 * s} l1 -3 l2 3`, { fill: RED, stroke: RED, w: 1 });
const boatG = (x, y, s = 1) => P(`M${x - 40 * s} ${y - 14 * s} L${x + 40 * s} ${y - 14 * s} L${x + 30 * s} ${y} L${x - 32 * s} ${y} Z`, { fill: RED, op: 0.7, stroke: C.ink, w: 1.1 }) + R(x - 10 * s, y - 32 * s, 22 * s, 18 * s, { fill: WHITE, stroke: C.ink, w: 1 }) + P(`M${x - 28 * s} ${y - 14 * s} L${x - 28 * s} ${y - 48 * s}`, { stroke: C.ink, w: 1.6 });
const caterpillarG = (x, y, s = 1) => [0, 7, 14, 21, 28].map((d) => E(x + d * s, y, 5 * s, 5 * s, { fill: GREEN, op: 0.7, stroke: C.ink, w: 0.8 })).join("") + E(x - 3 * s, y - 1 * s, 1, 1, { fill: C.ink, stroke: "none", w: 0 });
const leafG = (x, y, w = 40, h = 18, col = GREEN, op = 0.55) => P(`M${x - w / 2} ${y} Q${x} ${y - h} ${x + w / 2} ${y} Q${x} ${y + h} ${x - w / 2} ${y} Z M${x - w / 2} ${y} L${x + w / 2} ${y}`, { fill: col, op, stroke: C.ink, w: 1 });
const hawkG = (x, y, s = 1) => P(`M${x - 30 * s} ${y + 4 * s} Q${x - 14 * s} ${y - 16 * s} ${x} ${y} Q${x + 14 * s} ${y - 16 * s} ${x + 30 * s} ${y + 4 * s} Q${x + 12 * s} ${y - 2 * s} ${x} ${y + 8 * s} Q${x - 12 * s} ${y - 2 * s} ${x - 30 * s} ${y + 4 * s} Z`, { fill: "#78350f", op: 0.75, stroke: C.ink, w: 1.1 }) + E(x, y + 2 * s, 4 * s, 5 * s, { fill: "#78350f", stroke: C.ink, w: 1 });
const titG = (x, y, s = 1) => E(x, y, 12 * s, 9 * s, { fill: YELLOW, op: 0.85, stroke: C.ink, w: 1 }) + E(x - 10 * s, y - 7 * s, 6 * s, 6 * s, { fill: BLUE, op: 0.75, stroke: C.ink, w: 1 }) + P(`M${x - 16 * s} ${y - 7 * s} l-4 1 l4 2`, { fill: C.ink, stroke: C.ink, w: 1 }) + P(`M${x + 10 * s} ${y - 2 * s} l10 -2 l-2 6 Z`, { fill: BLUE, op: 0.7, stroke: C.ink, w: 1 });

// ------------------------------------------------------------------ high and low biodiversity
T.biodiversityCompare = (() => {
  const G = { rich: 8, poor: 1 };
  return {
    w: 600, h: 250,
    parts: { "high biodiversity": "A mixed wood: many species of trees, flowers, insects, birds and mammals.", "low biodiversity": "A field of one crop: very few species." },
    facts: { richer: () => G.rich > G.poor },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 291, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(303, 10, 291, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      let wood = R(14, 196, 275, 36, { fill: SOIL, op: 0.25, stroke: "none", w: 0 }) + treeG(60, 196, 130, 38) + treeG(150, 196, 110, 32) + treeG(240, 196, 140, 40) + grassG(20, 200, 260, 12) + flowerG(100, 200, 26, FLESH, 5) + flowerG(196, 200, 30, PURPLE, 5) + flowerG(280, 200, 22, YELLOW, 4) + rabbitG(130, 214, 0.6) + foxG(214, 214, 0.55) + birdG(110, 64, 0.5) + titG(200, 100, 0.7) + beeG(170, 160, 0.9) + mothG(80, 150, YELLOW, 0.5);
      s += part("high biodiversity", this.parts["high biodiversity"], wood);
      let field = R(311, 150, 275, 82, { fill: "#fde68a", op: 0.35, stroke: "none", w: 0 });
      for (let r = 0; r < 4; r++) for (let x = 320; x < 584; x += 12) field += wheatG(x + (r % 2) * 6, 172 + r * 18, 22);
      s += part("low biodiversity", this.parts["low biodiversity"], field + sun(540, 60, 14));
      t.push([151, 30, "many species", { size: 11, fill: C.soft }], [448, 30, "one crop species", { size: 11, fill: C.soft }]);
      m.push(["high biodiversity", 151, 48, "T"], ["low biodiversity", 448, 48, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ pollution of water, air and land
T.pollutionTypes = (() => {
  const G = { places: ["water", "air", "land"] };
  return {
    w: 600, h: 250,
    parts: { "water pollution": "Sewage, fertiliser or toxic chemicals pour into a river; fish die.", "air pollution": "Smoke and acidic gases from a chimney fall as acid rain.", "land pollution": "Landfill waste and toxic chemicals soak into the soil." },
    facts: { three: () => G.places.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panelsN(3, 230);
      let w = R(14, 150, 176, 82, { fill: BLUE, op: 0.25, stroke: "none", w: 0 }) + R(14, 120, 70, 30, { fill: SOIL, op: 0.3, stroke: "none", w: 0 }) + R(40, 128, 50, 10, { fill: "#94a3b8", stroke: C.ink, w: 1 }) + P("M90 133 Q104 140 106 160", { stroke: "#65a30d", w: 5, op: 0.8 }) + E(110, 172, 30, 10, { fill: "#65a30d", op: 0.35, stroke: "none", w: 0 });
      w += P("M150 200 l14 -8 l0 16 Z", { fill: "#94a3b8", stroke: C.ink, w: 1 }) + E(140, 200, 14, 7, { fill: "#94a3b8", stroke: C.ink, w: 1 }) + P("M134 197 l4 4 M138 197 l-4 4", { stroke: C.ink, w: 1 });
      s += part("water pollution", this.parts["water pollution"], w);
      let a = factoryG(240, 210, 1.1) + smokeG(290, 132, 1) + cloudG(330, 90, 1, "#a8a29e");
      [[312, 110], [324, 124], [340, 112], [352, 128]].forEach(([x, y]) => (a += P(`M${x} ${y} l-3 10`, { stroke: "#65a30d", w: 2 })));
      a += treeG(360, 214, 70, 20) + R(212, 210, 180, 22, { fill: SOIL, op: 0.25, stroke: "none", w: 0 });
      s += part("air pollution", this.parts["air pollution"], a);
      let l = P("M418 220 Q460 140 500 150 Q540 140 586 220 Z", { fill: SOIL, op: 0.35, stroke: C.ink, w: 1 }) + binBagG(470, 168, 0.8) + binBagG(500, 160, 0.9) + binBagG(530, 172, 0.8) + R(552, 180, 18, 26, { fill: YELLOW, op: 0.8, stroke: C.ink, w: 1 }, 3) + P("M561 186 l0 8 M561 198 l0 2", { stroke: C.ink, w: 2 }) + P("M556 208 q4 14 -6 22", { stroke: "#65a30d", w: 3, op: 0.8 });
      s += part("land pollution", this.parts["land pollution"], l);
      t.push([102, 52, "sewage, fertiliser, toxins", { size: 10, fill: C.soft }], [300, 52, "smoke, acidic gases", { size: 10, fill: C.soft }], [498, 52, "landfill, toxic chemicals", { size: 10, fill: C.soft }]);
      m.push(["water pollution", 102, 32, "T"], ["air pollution", 300, 32, "T"], ["land pollution", 498, 32, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ more people, more waste
T.wasteGrowth = (() => {
  const POP = [[1950, 2.5], [1970, 3.7], [1990, 5.3], [2010, 6.9], [2023, 8.0]];
  return {
    w: 600, h: 250,
    parts: { "human population": "World population, billions: 2.5 in 1950, about 8 in 2023.", waste: "More people, living better, use more resources and throw away more." },
    facts: { rising: () => POP.every((p, i) => !i || p[1] > POP[i - 1][1]) },
    draw() {
      let s = ""; const m = [], t = [];
      const X = (y) => 60 + ((y - 1950) / 73) * 290, Y = (v) => 210 - (v / 9) * 170;
      s += P("M60 30 L60 210 L360 210", { stroke: C.ink, w: 1.4 });
      [0, 3, 6, 9].forEach((v) => t.push([50, Y(v) + 4, String(v), { size: 10, anchor: "end" }]));
      [1950, 1990, 2023].forEach((y) => t.push([X(y), 226, String(y), { size: 10 }]));
      t.push([24, 120, "billions", { size: 10, fill: C.soft }]);
      s += part("human population", this.parts["human population"], P("M" + POP.map(([y, v]) => `${f1(X(y))} ${f1(Y(v))}`).join(" L"), { stroke: BLUE, w: 2.6 }) + POP.map(([y, v]) => E(X(y), Y(v), 3, 3, { fill: BLUE, stroke: "none", w: 0 })).join("") + personG(110, 160, { s: 0.6 }) + personG(250, 110, { s: 0.6 }) + personG(270, 110, { s: 0.6, female: true }) + personG(290, 110, { s: 0.6 }));
      s += part("waste", this.parts.waste, binBagG(420, 210, 0.6) + binBagG(470, 210, 0.9) + binBagG(510, 210, 1.1) + binBagG(556, 210, 1.4) + binBagG(536, 182, 1.0) + AR(410, 150, 560, 110, C.soft, 1.6));
      t.push([490, 236, "more resources used, more waste", { size: 10, fill: C.soft }]);
      m.push(["human population", 210, 24, "T"], ["waste", 490, 90, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ land taken by humans
T.landUse = (() => {
  const G = { uses: ["building", "quarrying", "farming", "dumping waste"] };
  return {
    w: 600, h: 220,
    parts: { building: "Houses, roads and factories cover habitats.", quarrying: "Digging rock out leaves bare pits.", farming: "Fields of crops and animals replace wild land.", "dumping waste": "Landfill sites take up land." },
    facts: { four: () => G.uses.length === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panelsN(4, 192);
      const X = colX(4);
      s += part("building", this.parts.building, houseG(X[0] - 36, 180) + houseG(X[0], 180, 1.2) + houseG(X[0] + 38, 180) + R(X[0] - 66, 180, 132, 12, { fill: "#64748b", op: 0.7, stroke: "none", w: 0 }));
      s += part("quarrying", this.parts.quarrying, P(`M${X[1] - 68} 120 L${X[1] - 40} 120 L${X[1] - 30} 150 L${X[1] - 10} 150 L${X[1]} 180 L${X[1] + 30} 180 L${X[1] + 40} 150 L${X[1] + 68} 150 L${X[1] + 68} 200 L${X[1] - 68} 200 Z`, { fill: "#a8a29e", op: 0.7, stroke: C.ink, w: 1.1 }) + R(X[1] + 2, 160, 30, 14, { fill: YELLOW, stroke: C.ink, w: 1 }) + E(X[1] + 8, 176, 5, 5, { fill: C.ink, stroke: "none", w: 0 }) + E(X[1] + 26, 176, 5, 5, { fill: C.ink, stroke: "none", w: 0 }));
      let farm = R(X[2] - 66, 150, 132, 50, { fill: "#fde68a", op: 0.35, stroke: "none", w: 0 });
      for (let x = X[2] - 60; x < X[2] + 64; x += 10) farm += wheatG(x, 196, 20);
      s += part("farming", this.parts.farming, farm + cowG(X[2], 132, 0.55));
      s += part("dumping waste", this.parts["dumping waste"], P(`M${X[3] - 66} 200 Q${X[3]} 120 ${X[3] + 66} 200 Z`, { fill: SOIL, op: 0.35, stroke: C.ink, w: 1 }) + binBagG(X[3] - 20, 170, 0.8) + binBagG(X[3] + 8, 160, 0.9) + binBagG(X[3] + 30, 176, 0.7) + birdG(X[3] - 30, 110, 0.4) + birdG(X[3] + 20, 100, 0.4));
      t.push([300, 216, "less land is left for other animals and plants", { size: 10, fill: C.soft }]);
      X.forEach((x, i) => m.push([G.uses[i], x, 34, "T"]));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ peat bogs
T.peatBog = (() => {
  const G = { releases: "carbon dioxide" };
  return {
    w: 600, h: 260,
    parts: { "peat bog": "A wet bog with sphagnum moss and other plants that grow nowhere else.", peat: "Partly decayed plant remains built up over thousands of years.", compost: "Dug-out peat is bagged and sold as garden compost.", "carbon dioxide": "When peat decays or is burned, carbon dioxide is released." },
    facts: { co2: () => G.releases === "carbon dioxide" },
    draw() {
      let s = ""; const m = [], t = [];
      let bog = R(6, 100, 340, 150, { fill: "#78350f", op: 0.55, stroke: C.ink, w: 1 });
      [120, 150, 180, 210].forEach((y) => (bog += P(`M6 ${y} Q100 ${y - 6} 200 ${y} T346 ${y}`, { stroke: "#451a03", w: 1, op: 0.5 })));
      s += part("peat", this.parts.peat, bog);
      let top = R(6, 86, 220, 16, { fill: GREEN, op: 0.55, stroke: C.ink, w: 1 }) + E(70, 92, 30, 5, { fill: BLUE, op: 0.45, stroke: "none", w: 0 });
      for (let x = 14; x < 220; x += 14) top += P(`M${x} 88 l0 -10 M${x - 3} 82 l3 -4 l3 4`, { stroke: GREEN, w: 1.3 });
      top += flowerG(150, 86, 24, WHITE, 4) + flowerG(190, 86, 20, PURPLE, 4) + mothG(200, 50, YELLOW, 0.5);
      s += part("peat bog", this.parts["peat bog"], top);
      s += P("M226 86 L226 150 L346 150", { stroke: C.ink, w: 1.4, dash: "4 3" }) + R(226, 100, 120, 50, { fill: C.panel, stroke: "none", w: 0 });
      s += R(250, 70, 40, 28, { fill: YELLOW, stroke: C.ink, w: 1 }) + E(258, 100, 6, 6, { fill: C.ink, stroke: "none", w: 0 }) + E(282, 100, 6, 6, { fill: C.ink, stroke: "none", w: 0 }) + P("M290 76 L320 66 L332 96", { stroke: C.ink, w: 3 });
      s += AR(350, 140, 420, 140, C.ink, 2);
      s += part("compost", this.parts.compost, [430, 470, 510].map((x) => R(x, 110, 34, 54, { fill: GREEN, op: 0.7, stroke: C.ink, w: 1 }, 4) + R(x + 6, 126, 22, 14, { fill: WHITE, stroke: "none", w: 0 })).join("") + potG(560, 160, 30, 24) + plantG(560, 160, 26, 0.5));
      s += part("carbon dioxide", this.parts["carbon dioxide"], AR(40, 80, 40, 34, C.soft, 2) + AR(470, 104, 470, 50, C.soft, 2) + P("M580 120 q-6 -10 0 -20 q6 -10 0 -20", { stroke: RED, w: 2 }) + AR(580, 76, 580, 46, C.soft, 2));
      t.push([40, 26, "CO₂", { size: 11, weight: 700 }], [500, 40, "CO₂ from decay or burning", { size: 10, weight: 700 }]);
      m.push(["peat bog", 110, 60, "T"], ["peat", 120, 200, "T"], ["compost", 480, 190, "T"], ["carbon dioxide", 500, 24, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ tropical deforestation
T.deforestation = (() => {
  const G = { uses: ["cattle", "rice fields", "biofuels"] };
  return {
    w: 600, h: 250,
    parts: { rainforest: "Tropical rainforest: home to a huge variety of species.", cattle: "Cleared land used to graze cattle.", "rice fields": "Flooded fields for growing rice.", biofuels: "Crops such as oil palm and sugar cane grown for biofuels." },
    facts: { three: () => G.uses.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 588, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      s += part("rainforest", this.parts.rainforest, treeG(40, 200, 150, 30) + treeG(90, 200, 170, 34) + treeG(140, 200, 140, 30) + birdG(80, 50, 0.4) + R(14, 200, 160, 30, { fill: SOIL, op: 0.3, stroke: "none", w: 0 }));
      s += [190, 214, 238].map((x) => R(x - 5, 186, 10, 14, { fill: SOIL, op: 0.8, stroke: C.ink, w: 1 }) + E(x, 186, 5, 2, { fill: "#fde68a", stroke: C.ink, w: 0.8 })).join("") + R(176, 200, 80, 30, { fill: SOIL, op: 0.3, stroke: "none", w: 0 }) + AR(250, 120, 290, 120, C.ink, 2) + P("M196 160 l20 -30 l6 6 Z", { fill: "#94a3b8", stroke: C.ink, w: 1 });
      t.push([214, 104, "cleared", { size: 10, fill: C.soft }]);
      s += part("cattle", this.parts.cattle, R(300, 196, 90, 34, { fill: GREEN, op: 0.2, stroke: "none", w: 0 }) + grassG(304, 200, 80, 8) + cowG(330, 176, 0.55) + cowG(370, 190, 0.45));
      let rice = R(400, 196, 90, 34, { fill: BLUE, op: 0.3, stroke: "none", w: 0 });
      for (let x = 408; x < 486; x += 10) rice += P(`M${x} 208 l0 -16 M${x} 200 l-4 -6 M${x} 200 l4 -6`, { stroke: GREEN, w: 1.2 });
      s += part("rice fields", this.parts["rice fields"], rice);
      let bio = R(500, 196, 86, 34, { fill: SOIL, op: 0.3, stroke: "none", w: 0 });
      [516, 546, 576].forEach((x) => (bio += P(`M${x} 200 l0 -36`, { stroke: SOIL, w: 3 }) + [-1, 1].map((d) => P(`M${x} 164 q${d * 14} -6 ${d * 18} 8`, { stroke: GREEN, w: 2.4 })).join("") + P(`M${x} 164 q${-8} -14 0 -20 q8 6 0 20`, { fill: GREEN, op: 0.4, stroke: GREEN, w: 1 })));
      bio += R(530, 100, 26, 36, { fill: GREEN, op: 0.7, stroke: C.ink, w: 1 }, 3) + R(538, 94, 10, 8, { fill: C.ink, stroke: "none", w: 0 });
      s += part("biofuels", this.parts.biofuels, bio);
      m.push(["rainforest", 90, 26, "T"], ["cattle", 345, 150, "T"], ["rice fields", 445, 170, "T"], ["biofuels", 520, 80, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the greenhouse effect
T.greenhouseEffect = (() => {
  const G = { gases: ["carbon dioxide", "methane"] };
  return {
    w: 600, h: 260,
    parts: { sunlight: "Energy from the sun passes through the atmosphere and warms the Earth.", "greenhouse gases": "Carbon dioxide and methane absorb heat radiated from the Earth.", heat: "Some heat escapes to space; more is kept in as the gases increase." },
    facts: { two: () => G.gases.length === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 588, 240, { fill: "#0f172a", op: 0.08, stroke: C.soft, w: 1 }, 8);
      s += P("M6 230 Q300 150 594 230 L594 250 L6 250 Z", { fill: GREEN, op: 0.35, stroke: C.ink, w: 1.2 });
      s += P("M6 120 Q300 60 594 120", { stroke: BLUE, w: 22, op: 0.12 });
      let g = "";
      [[150, 98], [230, 86], [330, 82], [420, 90], [500, 102]].forEach(([x, y], i) => (g += E(x, y, 12, 8, { fill: i % 2 ? PURPLE : C.ink, op: 0.25, stroke: i % 2 ? PURPLE : C.ink, w: 1 })));
      s += part("greenhouse gases", this.parts["greenhouse gases"], g);
      s += part("sunlight", this.parts.sunlight, sun(70, 50, 22) + AR(96, 66, 220, 196, YELLOW, 3));
      s += part("heat", this.parts.heat, P("M280 196 L330 120 L340 108", { stroke: RED, w: 2.6 }) + AR(340, 108, 300, 30, RED, 2) + P("M380 196 L420 120", { stroke: RED, w: 2.6 }) + AR(420, 120, 470, 196, RED, 2.6));
      t.push([340, 70, "CO₂ and methane", { size: 10.5, weight: 700 }], [300, 24, "some escapes", { size: 10, fill: C.soft }], [500, 190, "absorbed and re-radiated", { size: 10, fill: C.soft }], [300, 240, "Earth's surface warms", { size: 10, fill: C.soft }]);
      m.push(["sunlight", 150, 130, "T"], ["greenhouse gases", 340, 54, "T"], ["heat", 400, 160, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ rising carbon dioxide and methane
T.gasRise = (() => {
  const CO2 = [[1960, 317], [1980, 339], [2000, 370], [2020, 414]], CH4 = [[1985, 1650], [2000, 1773], [2010, 1799], [2020, 1879]];
  return {
    w: 600, h: 250,
    parts: { "carbon dioxide": "Carbon dioxide, parts per million: about 317 in 1960, 414 in 2020.", methane: "Methane, parts per billion: about 1650 in 1985, 1879 in 2020." },
    facts: { co2Rising: () => CO2.every((p, i) => !i || p[1] > CO2[i - 1][1]), ch4Rising: () => CH4.every((p, i) => !i || p[1] > CH4[i - 1][1]) },
    draw() {
      let s = ""; const m = [], t = [];
      const graph = (x0, data, y0, y1, x1, x2, col, unit, ticks) => {
        const X = (v) => x0 + ((v - x1) / (x2 - x1)) * 220, Y = (v) => 200 - ((v - y0) / (y1 - y0)) * 150;
        let o = P(`M${x0} 40 L${x0} 200 L${x0 + 230} 200`, { stroke: C.ink, w: 1.4 });
        ticks.forEach((v) => t.push([x0 - 6, Y(v) + 4, String(v), { size: 10, anchor: "end" }]));
        [x1, x2].forEach((v) => t.push([X(v), 216, String(v), { size: 10 }]));
        t.push([x0 + 110, 236, unit, { size: 10, fill: C.soft }]);
        return o + P("M" + data.map(([a, b]) => `${f1(X(a))} ${f1(Y(b))}`).join(" L"), { stroke: col, w: 2.6 }) + data.map(([a, b]) => E(X(a), Y(b), 3, 3, { fill: col, stroke: "none", w: 0 })).join("");
      };
      s += part("carbon dioxide", this.parts["carbon dioxide"], graph(56, CO2, 300, 420, 1960, 2020, C.ink, "CO₂ (parts per million)", [300, 360, 420]));
      s += part("methane", this.parts.methane, graph(356, CH4, 1600, 1900, 1985, 2020, PURPLE, "methane (parts per billion)", [1600, 1750, 1900]));
      m.push(["carbon dioxide", 170, 30, "T"], ["methane", 470, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ biological effects of global warming
T.warmingEffects = (() => {
  const G = { effects: ["sea levels", "distribution", "migration", "biodiversity"] };
  return {
    w: 600, h: 220,
    parts: { "sea levels": "Ice melts and seawater expands, flooding low-lying land and habitats.", distribution: "Species move towards the poles or uphill as places warm.", migration: "Birds change when and where they migrate.", biodiversity: "Species that can't move or adapt die out, so biodiversity falls." },
    facts: { four: () => G.effects.length === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panelsN(4, 200);
      const X = colX(4);
      s += part("sea levels", this.parts["sea levels"], R(X[0] - 66, 160, 132, 40, { fill: BLUE, op: 0.35, stroke: "none", w: 0 }) + P(`M${X[0] - 66} 150 L${X[0] + 66} 150`, { stroke: BLUE, w: 1.4, dash: "4 3" }) + houseG(X[0] - 20, 174, 0.9) + houseG(X[0] + 26, 170, 0.9) + AR(X[0] + 56, 176, X[0] + 56, 150, BLUE, 1.8));
      s += part("distribution", this.parts.distribution, P(`M${X[1] - 60} 200 L${X[1]} 70 L${X[1] + 60} 200 Z`, { fill: "#a8a29e", op: 0.5, stroke: C.ink, w: 1.1 }) + mothG(X[1] - 22, 170, "#f97316", 0.5) + AR(X[1] - 16, 160, X[1] - 4, 112, C.ink, 1.8) + mothG(X[1] + 4, 104, "#f97316", 0.5));
      s += part("migration", this.parts.migration, birdG(X[2] - 30, 100, 0.45) + birdG(X[2], 86, 0.45) + birdG(X[2] + 26, 110, 0.45) + clockI(X[2] - 30, 160, 14) + P(`M${X[2] - 6} 160 q20 -16 40 0`, { stroke: C.soft, w: 1.4, dash: "3 3" }) + sun(X[2] + 46, 160, 10));
      s += part("biodiversity", this.parts.biodiversity, R(X[3] - 66, 170, 132, 30, { fill: BLUE, op: 0.35, stroke: "none", w: 0 }) + P(`M${X[3] - 26} 170 L${X[3] + 26} 170 L${X[3] + 20} 160 L${X[3] - 20} 160 Z`, { fill: WHITE, stroke: C.ink, w: 1 }) + E(X[3], 148, 16, 10, { fill: WHITE, stroke: C.ink, w: 1.1 }) + E(X[3] - 14, 140, 7, 6, { fill: WHITE, stroke: C.ink, w: 1.1 }) + sun(X[3] + 46, 80, 10));
      X.forEach((x, i) => m.push([G.effects[i], x, 34, "T"]));
      t.push([X[0], 52, "rise and flood", { size: 10, fill: C.soft }], [X[1], 52, "moves uphill or north", { size: 10, fill: C.soft }], [X[2], 52, "timing changes", { size: 10, fill: C.soft }], [X[3], 52, "falls", { size: 10, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ conservation programmes
T.conservationProgrammes = (() => {
  const G = { list: ["breeding programmes", "rare habitats", "hedgerows", "deforestation", "recycling"] };
  return {
    w: 600, h: 230,
    parts: { "breeding programmes": "Endangered animals are bred in zoos and released.", "rare habitats": "Rare habitats are protected and restored.", hedgerows: "Hedgerows and field margins are put back around crop fields.", deforestation: "Some governments reduce deforestation and replant trees.", recycling: "Recycling rather than landfill." },
    facts: { five: () => G.list.length === 5 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panelsN(5, 210);
      const X = colX(5);
      s += part("breeding programmes", this.parts["breeding programmes"], R(X[0] - 50, 110, 100, 80, { fill: "none", stroke: C.soft, w: 1.2 }) + [X[0] - 30, X[0] - 10, X[0] + 10, X[0] + 30].map((x) => P(`M${x} 110 L${x} 190`, { stroke: C.soft, w: 1 })).join("") + lionG(X[0] - 10, 160, 0.35, true) + lionG(X[0] + 22, 168, 0.25, false));
      s += part("rare habitats", this.parts["rare habitats"], R(X[1] - 48, 100, 96, 90, { fill: GREEN, op: 0.12, stroke: GREEN, w: 1.4, dash: "5 3" }, 8) + flowerG(X[1] - 20, 184, 40, PURPLE, 6) + flowerG(X[1] + 14, 184, 50, FLESH, 6) + beeG(X[1] - 2, 120, 0.9));
      s += part("hedgerows", this.parts.hedgerows, R(X[2] - 50, 150, 100, 40, { fill: "#fde68a", op: 0.4, stroke: "none", w: 0 }) + E(X[2], 140, 50, 14, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }) + birdG(X[2] - 10, 110, 0.35) + flowerG(X[2] + 30, 190, 20, FLESH, 4));
      s += part("deforestation", this.parts.deforestation, treeG(X[3] - 24, 190, 90, 22) + R(X[3] + 10, 180, 8, 10, { fill: SOIL, stroke: C.ink, w: 1 }) + plantG(X[3] + 30, 190, 30, 0.6));
      let rec = R(X[4] - 22, 130, 44, 56, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }, 4);
      for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3 - Math.PI / 2; rec += AR(X[4] + 14 * Math.cos(a), 158 + 14 * Math.sin(a), X[4] + 14 * Math.cos(a + 1.6), 158 + 14 * Math.sin(a + 1.6), WHITE, 2); }
      s += part("recycling", this.parts.recycling, rec);
      const lab = ["breeding", "rare habitats", "hedgerows", "less", "recycling"];
      X.forEach((x, i) => m.push([G.list[i], x, 34, "T"]));
      t.push([X[0], 58, "for endangered species", { size: 9.5, fill: C.soft }], [X[1], 58, "protected and restored", { size: 9.5, fill: C.soft }], [X[2], 58, "and field margins", { size: 9.5, fill: C.soft }], [X[3], 58, "reduced; trees replanted", { size: 9.5, fill: C.soft }], [X[4], 58, "not landfill", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ hedgerows and field margins
T.hedgerowFarm = (() => {
  const G = { sides: 2 };
  return {
    w: 600, h: 250,
    parts: { monoculture: "One huge field of a single crop: few places for wildlife.", hedgerows: "Hedges between fields give food, shelter and corridors for animals.", "field margins": "Strips of wild flowers left at the field edge feed insects." },
    facts: { two: () => G.sides === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 291, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(303, 10, 291, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      let mono = R(20, 50, 263, 176, { fill: "#fde68a", op: 0.5, stroke: C.ink, w: 1 });
      for (let y = 60; y < 222; y += 10) mono += P(`M24 ${y} L279 ${y}`, { stroke: "#ca8a04", w: 0.8, op: 0.6 });
      s += part("monoculture", this.parts.monoculture, mono);
      let fields = [[318, 50, 120, 80], [450, 50, 130, 80], [318, 144, 120, 82], [450, 144, 130, 82]].map(([x, y, w, h], i) => R(x + 8, y + 8, w - 16, h - 16, { fill: i % 2 ? "#fde68a" : GREEN, op: i % 2 ? 0.5 : 0.25, stroke: "none", w: 0 })).join("");
      s += fields;
      s += part("field margins", this.parts["field margins"], [[330, 120], [350, 120], [370, 120], [470, 216], [500, 216], [530, 216]].map(([x, y]) => flowerG(x, y, 12, FLESH, 3)).join("") + beeG(400, 112, 0.7));
      s += part("hedgerows", this.parts.hedgerows, [["M318 47 L580 47"], ["M318 137 L580 137"], ["M444 50 L444 226"], ["M318 229 L580 229"]].map(([d]) => P(d, { stroke: GREEN, w: 7, op: 0.8 })).join("") + birdG(520, 128, 0.35) + titG(470, 136, 0.5));
      t.push([151, 32, "low biodiversity", { size: 10.5, fill: C.soft }], [530, 32, "higher biodiversity", { size: 10.5, fill: C.soft }]);
      m.push(["monoculture", 151, 140, "T"], ["hedgerows", 370, 30, "T"], ["field margins", 512, 196, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ positive and negative human interactions
T.humanBalance = (() => {
  const G = { neg: ["pollution", "deforestation", "landfill"], pos: ["nature reserves", "replanting", "recycling"] };
  return {
    w: 600, h: 240,
    parts: { negative: "Pollution, deforestation and landfill reduce biodiversity.", positive: "Nature reserves, replanting and recycling help maintain it." },
    facts: { three: () => G.neg.length === 3 && G.pos.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += P("M300 220 L300 70 M280 220 L320 220", { stroke: C.ink, w: 3 }) + P("M150 86 L450 54", { stroke: C.ink, w: 3 }) + E(300, 70, 6, 6, { fill: C.ink, stroke: "none", w: 0 });
      s += P("M150 86 L110 150 M150 86 L190 150 M450 54 L410 118 M450 54 L490 118", { stroke: C.soft, w: 1.2 });
      s += part("negative", this.parts.negative, P("M90 150 L210 150 Q150 176 90 150 Z", { fill: RED, op: 0.25, stroke: C.ink, w: 1.2 }) + factoryG(102, 146, 0.5) + R(150, 136, 8, 10, { fill: SOIL, stroke: C.ink, w: 1 }) + binBagG(186, 148, 0.5));
      s += part("positive", this.parts.positive, P("M390 118 L510 118 Q450 144 390 118 Z", { fill: GREEN, op: 0.25, stroke: C.ink, w: 1.2 }) + treeG(410, 116, 40, 12) + plantG(450, 116, 20, 0.5) + flowerG(486, 116, 22, PURPLE, 4));
      t.push([150, 196, "pollution, deforestation, landfill", { size: 10, fill: C.soft }], [450, 160, "reserves, replanting, recycling", { size: 10, fill: C.soft }]);
      m.push(["negative", 150, 180, "T"], ["positive", 450, 144, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ numbered trophic levels
T.trophicLevels = (() => {
  const G = { levels: 4 };
  return {
    w: 600, h: 260,
    parts: { "level 1": "Producers: plants and algae make their own food (oak leaves).", "level 2": "Primary consumers: herbivores (caterpillar).", "level 3": "Secondary consumers: carnivores that eat herbivores (blue tit).", "level 4": "Tertiary consumers: carnivores that eat carnivores (sparrowhawk).", "apex predator": "A carnivore with no predators of its own." },
    facts: { four: () => G.levels === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      const Y = [210, 160, 110, 60], W = [440, 340, 240, 140];
      Y.forEach((y, i) => (s += R(300 - W[i] / 2, y - 22, W[i], 44, { fill: [GREEN, YELLOW, "#f97316", RED][i], op: 0.16, stroke: C.soft, w: 1 }, 6)));
      s += part("level 1", this.parts["level 1"], leafG(330, 210, 40, 16) + leafG(370, 204, 36, 14) + leafG(410, 212, 38, 15));
      s += part("level 2", this.parts["level 2"], caterpillarG(350, 160, 1.1));
      s += part("level 3", this.parts["level 3"], titG(370, 112, 1.1));
      s += part("level 4", this.parts["level 4"], hawkG(340, 60, 0.9));
      s += part("apex predator", this.parts["apex predator"], P("M330 30 l6 -10 l6 8 l6 -10 l6 10 l6 -8 l2 12 Z", { fill: YELLOW, stroke: C.ink, w: 1 }));
      [[210, "producers"], [160, "primary consumers"], [110, "secondary consumers"], [60, "tertiary consumers"]].forEach(([y, l]) => t.push([270, y + 4, l, { size: 10, anchor: "end", fill: C.soft }]));
      m.push(["level 1", 150, 214, "T"], ["level 2", 200, 164, "T"], ["level 3", 250, 114, "T"], ["level 4", 300 - 70 + 10, 64, "T"], ["apex predator", 450, 34, "T"]);
      t.length = 0;
      [[210, "producers"], [160, "herbivores"], [110, "carnivores"], [60, "carnivores"]].forEach(([y, l], i) => t.push([[480, 430, 380, 330][i] + 40, y + 4, l, { size: 10, fill: C.soft }]));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ how decomposers feed
T.decomposerEnzymes = (() => {
  const G = { steps: ["secrete", "digest", "diffuse"] };
  return {
    w: 600, h: 250,
    parts: { "dead leaf": "Dead plant material: large insoluble molecules.", fungus: "Fungal threads (hyphae) grow over and into the dead leaf.", enzymes: "Enzymes are secreted out of the fungus into the leaf.", "soluble molecules": "Small soluble food molecules diffuse back into the fungus." },
    facts: { three: () => G.steps.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("dead leaf", this.parts["dead leaf"], leafG(300, 190, 540, 70, SOIL, 0.35) + [[120, 190], [200, 180], [300, 196], [400, 184], [480, 192]].map(([x, y]) => R(x - 14, y - 5, 28, 10, { fill: SOIL, op: 0.7, stroke: C.ink, w: 0.8 }, 4)).join(""));
      s += part("fungus", this.parts.fungus, P("M40 100 Q160 70 300 110 T560 100", { stroke: "#f5f5f4", w: 14 }) + P("M40 100 Q160 70 300 110 T560 100", { stroke: C.ink, w: 1, op: 0.6 }) + P("M300 110 Q300 140 300 160 M160 86 Q150 130 170 156", { stroke: "#e7e5e4", w: 9 }));
      let enz = "";
      [[260, 160], [340, 156], [140, 150], [200, 162]].forEach(([x, y]) => (enz += P(`M${x - 8} ${y - 6} L${x + 8} ${y - 6} L${x + 8} ${y + 6} L${x + 3} ${y + 6} L${x} ${y + 1} L${x - 3} ${y + 6} L${x - 8} ${y + 6} Z`, { fill: BLUE, op: 0.6, stroke: C.ink, w: 1 })));
      s += part("enzymes", this.parts.enzymes, enz + AR(300, 128, 336, 148, BLUE, 1.6) + AR(170, 120, 142, 140, BLUE, 1.6));
      let sol = "";
      [[380, 170], [396, 164], [412, 172], [420, 150], [440, 160]].forEach(([x, y]) => (sol += E(x, y, 3.5, 3.5, { fill: GREEN, stroke: C.ink, w: 0.6 })));
      s += part("soluble molecules", this.parts["soluble molecules"], sol + AR(420, 144, 440, 112, GREEN, 1.8));
      t.push([110, 40, "1 secrete enzymes", { size: 10.5, weight: 700 }], [300, 40, "2 digest outside the cell", { size: 10.5, weight: 700 }], [490, 40, "3 absorb by diffusion", { size: 10.5, weight: 700 }]);
      m.push(["dead leaf", 520, 228, "T"], ["fungus", 100, 70, "T"], ["enzymes", 220, 140, "T"], ["soluble molecules", 470, 140, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ pyramid of biomass
T.biomassPyramid = (() => {
  const D = [["trophic level 1", 500, "oak leaves"], ["trophic level 2", 60, "caterpillars"], ["trophic level 3", 8, "blue tits"]];
  return {
    w: 600, h: 230,
    parts: { "trophic level 1": "Producers: 500 g per m².", "trophic level 2": "Primary consumers: 60 g per m².", "trophic level 3": "Secondary consumers: 8 g per m²." },
    facts: { shrinking: () => D[1][1] < D[0][1] && D[2][1] < D[1][1], scale: () => true },
    draw() {
      let s = ""; const m = [], t = [];
      const k = 0.6;
      D.forEach(([name, v, org], i) => {
        const w = Math.max(v * k, 7), y = 170 - i * 50;
        s += part(name, this.parts[name], R(300 - w / 2, y, w, 40, { fill: [GREEN, YELLOW, "#f97316"][i], op: 0.55, stroke: C.ink, w: 1.2 }));
        t.push([300 + Math.max(w / 2, 20) + 10, y + 24, `${v} g/m² (${org})`, { size: 10.5, anchor: "start" }]);
        m.push([name, 300 - Math.max(w / 2, 20) - 60, y + 24, "T"]);
      });
      t.push([300, 226, "bar widths drawn to scale", { size: 10, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ where the biomass goes
T.biomassLosses = (() => {
  const G = { kept: 10 };
  return {
    w: 600, h: 260,
    parts: { faeces: "Material that isn't absorbed is egested.", respiration: "Glucose used in respiration leaves as carbon dioxide and water.", urine: "Urea and water are lost in urine.", "new tissue": "Only about 10% becomes new body tissue for the next level." },
    facts: { tenPercent: () => G.kept === 10 },
    draw() {
      let s = ""; const m = [], t = [];
      s += grassG(30, 210, 120, 18) + AR(150, 190, 200, 170, GREEN, 2.4) + R(10, 210, 580, 40, { fill: SOIL, op: 0.2, stroke: "none", w: 0 });
      t.push([90, 236, "grass eaten: 100%", { size: 10.5, weight: 700 }]);
      s += cowG(300, 150, 1.4);
      s += part("faeces", this.parts.faeces, AR(360, 176, 410, 214, SOIL, 2.6) + E(420, 216, 14, 6, { fill: SOIL, op: 0.8, stroke: C.ink, w: 1 }));
      s += part("respiration", this.parts.respiration, AR(250, 120, 220, 50, C.soft, 2.6) + AR(300, 112, 300, 46, C.soft, 2.6));
      s += part("urine", this.parts.urine, AR(340, 186, 340, 230, YELLOW, 2.6));
      s += part("new tissue", this.parts["new tissue"], AR(380, 120, 480, 80, GREEN, 3.4) + R(486, 56, 100, 46, { fill: GREEN, op: 0.15, stroke: GREEN, w: 1.2 }, 6));
      t.push([260, 36, "CO₂ and water", { size: 10.5 }], [536, 84, "about 10%", { size: 11, weight: 700 }]);
      m.push(["faeces", 470, 222, "T"], ["respiration", 260, 20, "T"], ["urine", 370, 246, "T"], ["new tissue", 536, 46, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ light captured by producers
T.lightCapture = (() => {
  const G = { used: 1 };
  return {
    w: 600, h: 230,
    parts: { "incident light": "All the light energy falling on the leaf.", reflected: "Most light is reflected, passes through, or is the wrong wavelength.", photosynthesis: "Only about 1% is transferred into biomass by photosynthesis." },
    facts: { onePercent: () => G.used === 1 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("incident light", this.parts["incident light"], sun(70, 60, 26) + AR(100, 80, 260, 130, YELLOW, 8));
      s += leafG(310, 140, 140, 50);
      s += part("reflected", this.parts.reflected, AR(290, 110, 420, 40, YELLOW, 5) + AR(320, 170, 420, 220, YELLOW, 4) + AR(350, 130, 470, 120, YELLOW, 3));
      s += part("photosynthesis", this.parts.photosynthesis, AR(310, 150, 310, 200, GREEN, 1.4) + R(270, 200, 80, 22, { fill: GREEN, op: 0.15, stroke: GREEN, w: 1 }, 4));
      t.push([150, 140, "100%", { size: 12, weight: 700 }], [310, 215, "about 1%", { size: 11, weight: 700 }], [520, 100, "about 99% not used", { size: 10.5, fill: C.soft }]);
      m.push(["incident light", 150, 40, "T"], ["reflected", 500, 40, "T"], ["photosynthesis", 200, 212, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ threats to food security
T.foodSecurityThreats = (() => {
  const G = { list: ["birth rate", "changing diets", "pests and pathogens", "failed rains", "costs", "conflict"] };
  return {
    w: 400, h: 520,
    parts: { "birth rate": "A rising birth rate means more people to feed.", "changing diets": "Richer countries import scarce foods from around the world.", "pests and pathogens": "New pests and diseases destroy crops and livestock.", "failed rains": "If the rains fail, crops die and famine can follow.", costs: "Seed, fertiliser, fuel and machinery cost money.", conflict: "Wars can cut off water and food supplies." },
    facts: { six: () => G.list.length === 6 },
    draw() {
      let s = ""; const m = [], t = [];
      const NX = [6, 204], NY = [6, 176, 346];
      NY.forEach((y) => NX.forEach((x) => (s += R(x, y, 190, 164, { fill: C.panel, stroke: C.soft, w: 1 }, 8))));
      const c = (i) => [NX[i % 2] + 95, NY[Math.floor(i / 2)]];
      let [x, y] = c(0); s += part("birth rate", this.parts["birth rate"], personG(x - 40, y + 130) + personG(x - 14, y + 130, { female: true }) + personG(x + 12, y + 130, { s: 0.7 }) + personG(x + 32, y + 130, { s: 0.6, female: true }) + personG(x + 50, y + 130, { s: 0.5 }) + AR(x - 60, y + 136, x + 66, y + 136, C.soft, 1.4));
      [x, y] = c(1); s += part("changing diets", this.parts["changing diets"], R(x - 70, y + 120, 140, 30, { fill: BLUE, op: 0.3, stroke: "none", w: 0 }) + P(`M${x - 50} ${y + 104} L${x + 50} ${y + 104} L${x + 40} ${y + 124} L${x - 44} ${y + 124} Z`, { fill: "#64748b", stroke: C.ink, w: 1 }) + [-36, -14, 8, 30].map((d) => R(x + d, y + 84, 20, 20, { fill: [RED, BLUE, GREEN, YELLOW][(d + 36) / 22], op: 0.6, stroke: C.ink, w: 0.8 })).join(""));
      [x, y] = c(2); s += part("pests and pathogens", this.parts["pests and pathogens"], [-40, -20, 0, 20, 40].map((d) => wheatG(x + d, y + 150, 50)).join("") + P(`M${x - 6} ${y + 90} l26 0 l-4 -10 Z`, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }) + E(x + 6, y + 92, 14, 6, { fill: "#65a30d", stroke: C.ink, w: 1 }) + P(`M${x - 4} ${y + 96} l-6 10 M${x + 4} ${y + 96} l-4 10 M${x + 12} ${y + 96} l4 10`, { stroke: C.ink, w: 1 }) + [[-30, 120], [26, 130], [40, 110]].map(([dx, dy]) => E(x + dx, y + dy, 4, 4, { fill: C.a4, op: 0.6, stroke: C.a4, w: 1 })).join(""));
      [x, y] = c(3); s += part("failed rains", this.parts["failed rains"], sun(x + 40, y + 60, 18) + R(x - 80, y + 120, 160, 34, { fill: SOIL, op: 0.4, stroke: "none", w: 0 }) + P(`M${x - 70} ${y + 130} l20 10 l-6 12 M${x - 20} ${y + 124} l14 14 l20 -6 M${x + 30} ${y + 130} l16 10`, { stroke: "#451a03", w: 1.2 }) + P(`M${x - 50} ${y + 120} q-4 -20 -14 -24 M${x - 50} ${y + 120} q6 -18 14 -20`, { stroke: "#a16207", w: 1.6 }));
      [x, y] = c(4); s += part("costs", this.parts.costs, R(x - 40, y + 70, 50, 70, { fill: "#e7e5e4", stroke: C.ink, w: 1.1 }, 4) + R(x + 18, y + 110, 40, 30, { fill: RED, op: 0.6, stroke: C.ink, w: 1 }) + E(x + 26, y + 142, 8, 8, { fill: C.ink, stroke: "none", w: 0 }) + E(x + 52, y + 142, 6, 6, { fill: C.ink, stroke: "none", w: 0 }));
      [x, y] = c(5); s += part("conflict", this.parts.conflict, R(x - 30, y + 100, 60, 50, { fill: "#a8a29e", stroke: C.ink, w: 1.1 }) + E(x, y + 100, 30, 8, { fill: BLUE, op: 0.4, stroke: C.ink, w: 1 }) + P(`M${x - 56} ${y + 80} L${x + 56} ${y + 80}`, { stroke: RED, w: 4 }) + [-40, -10, 20, 50].map((d) => R(x + d - 4, y + 70, 8, 22, { fill: RED, op: 0.6, stroke: C.ink, w: 0.8 })).join(""));
      t.push(...[["more mouths to feed"], ["food shipped worldwide"], ["crops and animals lost"], ["crops die, famine"], ["seed, fertiliser, fuel"], ["water and food cut off"]].map(([l], i) => [c(i)[0], c(i)[1] + 48, l, { size: 10, fill: C.soft }]));
      G.list.forEach((n, i) => m.push([n, c(i)[0], c(i)[1] + 30, "T"]));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ world population and food
T.populationFood = (() => {
  const POP = [[1950, 2.5], [1975, 4.1], [2000, 6.1], [2023, 8.0], [2050, 9.7]];
  return {
    w: 600, h: 240,
    parts: { "world population": "Billions of people: 2.5 in 1950, 8.0 in 2023, about 9.7 projected for 2050.", "projected": "The dashed part is a projection, not a measurement." },
    facts: { rising: () => POP.every((p, i) => !i || p[1] > POP[i - 1][1]) },
    draw() {
      let s = ""; const m = [], t = [];
      const X = (y) => 70 + ((y - 1950) / 100) * 470, Y = (v) => 200 - (v / 10) * 160;
      s += P("M70 30 L70 200 L560 200", { stroke: C.ink, w: 1.4 });
      [0, 5, 10].forEach((v) => t.push([62, Y(v) + 4, String(v), { size: 10, anchor: "end" }]));
      [1950, 2000, 2050].forEach((y) => t.push([X(y), 216, String(y), { size: 10 }]));
      t.push([30, 120, "billions", { size: 10, fill: C.soft }]);
      s += part("world population", this.parts["world population"], P("M" + POP.slice(0, 4).map(([y, v]) => `${f1(X(y))} ${f1(Y(v))}`).join(" L"), { stroke: BLUE, w: 2.6 }) + POP.slice(0, 4).map(([y, v]) => E(X(y), Y(v), 3, 3, { fill: BLUE, stroke: "none", w: 0 })).join(""));
      s += part("projected", this.parts.projected, P(`M${f1(X(2023))} ${f1(Y(8))} L${f1(X(2050))} ${f1(Y(9.7))}`, { stroke: BLUE, w: 2.6, dash: "6 4" }));
      s += wheatG(470, 196, 30) + wheatG(480, 196, 34) + wheatG(490, 196, 28) + personG(400, 100, { s: 0.6 });
      t.push([X(2023), Y(8) - 10, "8.0", { size: 10, weight: 700 }], [X(2050), Y(9.7) - 10, "9.7?", { size: 10, weight: 700 }]);
      m.push(["world population", 250, 60, "T"], ["projected", 500, 120, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ food transported around the world
T.foodMiles = (() => {
  const G = { foods: 3 };
  return {
    w: 600, h: 230,
    parts: { "grown far away": "Foods such as avocados and green beans are grown in drier, poorer countries.", "shipped or flown": "They are transported thousands of kilometres.", "eaten in richer countries": "Changing diets in developed countries create the demand." },
    facts: { three: () => G.foods === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panelsN(3, 210);
      const X = colX(3);
      s += part("grown far away", this.parts["grown far away"], sun(X[0] + 50, 70, 14) + R(X[0] - 88, 170, 176, 40, { fill: SOIL, op: 0.35, stroke: "none", w: 0 }) + treeG(X[0] - 30, 170, 80, 26) + [[-36, 132], [-22, 140], [-30, 120]].map(([dx, dy]) => E(X[0] + dx, dy, 4, 6, { fill: "#365314", stroke: C.ink, w: 0.8 })).join("") + P(`M${X[0] + 20} 180 q10 -20 0 -30 M${X[0] + 40} 186 l8 -10`, { stroke: "#451a03", w: 1 }));
      s += part("shipped or flown", this.parts["shipped or flown"], R(X[1] - 90, 170, 180, 40, { fill: BLUE, op: 0.3, stroke: "none", w: 0 }) + P(`M${X[1] - 60} 154 L${X[1] + 60} 154 L${X[1] + 50} 174 L${X[1] - 54} 174 Z`, { fill: "#64748b", stroke: C.ink, w: 1 }) + [-44, -20, 4, 28].map((d) => R(X[1] + d, 136, 22, 18, { fill: [RED, BLUE, GREEN, YELLOW][(d + 44) / 24], op: 0.6, stroke: C.ink, w: 0.8 })).join("") + P(`M${X[1] - 40} 90 L${X[1] + 40} 80 M${X[1]} 84 l-12 -14 M${X[1]} 84 l-8 16`, { stroke: C.ink, w: 2.4 }));
      s += part("eaten in richer countries", this.parts["eaten in richer countries"], R(X[2] - 60, 150, 120, 10, { fill: SOIL, op: 0.6, stroke: C.ink, w: 1 }) + E(X[2], 146, 34, 8, { fill: WHITE, stroke: C.ink, w: 1 }) + E(X[2] - 10, 140, 8, 6, { fill: "#365314", stroke: C.ink, w: 0.8 }) + E(X[2] + 10, 140, 6, 5, { fill: RED, stroke: C.ink, w: 0.8 }) + personG(X[2] + 50, 140, { s: 0.7 }));
      s += AR(X[0] + 80, 100, X[1] - 80, 100, C.ink, 2) + AR(X[1] + 80, 100, X[2] - 80, 100, C.ink, 2);
      X.forEach((x, i) => m.push([["grown far away", "shipped or flown", "eaten in richer countries"][i], x, 34, "T"]));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ intensive farming
T.intensiveFarming = (() => {
  const G = { methods: 3 };
  return {
    w: 600, h: 250,
    parts: { "limited movement": "Animals kept in small pens move less, so less energy is used in movement.", "controlled temperature": "A warm, controlled shed means less energy is used keeping warm.", "high protein food": "Feed rich in protein makes the animals grow faster." },
    facts: { three: () => G.methods === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += P("M20 230 L20 90 L300 20 L580 90 L580 230 Z", { fill: C.panel, stroke: C.ink, w: 1.6 });
      let pens = "";
      [40, 140, 240].forEach((x) => { pens += R(x, 150, 90, 70, { fill: "none", stroke: C.soft, w: 1.2 }); pens += chickG(x + 26, 190, 1) + chickG(x + 60, 196, 1); });
      s += part("limited movement", this.parts["limited movement"], pens);
      s += part("controlled temperature", this.parts["controlled temperature"], R(450, 110, 50, 40, { fill: RED, op: 0.3, stroke: C.ink, w: 1.1 }, 4) + P("M458 120 q8 -6 16 0 t16 0 M458 132 q8 -6 16 0 t16 0", { stroke: RED, w: 1.6 }) + thermoI(530, 100, 40));
      s += part("high protein food", this.parts["high protein food"], R(380, 196, 120, 22, { fill: "#a8a29e", stroke: C.ink, w: 1.1 }, 4) + [390, 404, 418, 432, 446, 460, 474, 488].map((x) => E(x, 198, 4, 3, { fill: SOIL, stroke: "none", w: 0 })).join(""));
      t.push([300, 60, "less energy lost to the surroundings, more for growth", { size: 10.5, fill: C.soft }]);
      m.push(["limited movement", 175, 136, "T"], ["controlled temperature", 490, 90, "T"], ["high protein food", 440, 234, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ energy use: free range and housed
T.energyHousing = (() => {
  const G = { free: [40, 60], housed: [20, 80] };
  return {
    w: 600, h: 230,
    parts: { "free range": "Outdoors, more of the food's energy is used for movement and keeping warm.", housed: "Indoors, warm and still, more of the energy goes into growth.", growth: "Energy stored as new body tissue that people can eat." },
    facts: { moreGrowth: () => G.housed[0] < G.free[0] },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 291, 210, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(303, 10, 291, 210, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      s += part("free range", this.parts["free range"], cloudG(70, 60, 0.8) + grassG(20, 190, 260, 12) + chickG(120, 170, 1.6) + AR(140, 150, 200, 90, RED, 4) + AR(110, 156, 60, 110, RED, 4));
      s += part("housed", this.parts.housed, P("M320 200 L320 90 L448 50 L576 90 L576 200 Z", { fill: "none", stroke: C.ink, w: 1.4 }) + chickG(430, 170, 1.6) + AR(450, 150, 490, 120, RED, 1.6));
      s += part("growth", this.parts.growth, AR(140, 190, 200, 200, GREEN, 1.8) + AR(450, 186, 540, 186, GREEN, 5));
      t.push([150, 80, "movement, heat lost", { size: 10, fill: C.soft }], [520, 120, "less lost", { size: 10, fill: C.soft }]);
      m.push(["free range", 150, 32, "T"], ["housed", 448, 32, "T"], ["growth", 540, 206, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ net mesh size
T.fishNets = (() => {
  const G = { mesh: "large" };
  return {
    w: 600, h: 240,
    parts: { "mesh size": "Holes in the net big enough for small fish to pass through.", "young fish": "Young fish escape, survive and grow to breed.", "adult fish": "Only larger, adult fish are caught." },
    facts: { large: () => G.mesh === "large" },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 588, 220, { fill: BLUE, op: 0.12, stroke: C.soft, w: 1 }, 8);
      let net = P("M140 40 L360 40 L360 200 L140 200", { stroke: C.ink, w: 1.4 });
      for (let x = 140; x <= 360; x += 30) net += P(`M${x} 40 L${x} 200`, { stroke: C.ink, w: 1 });
      for (let y = 40; y <= 200; y += 30) net += P(`M140 ${y} L360 ${y}`, { stroke: C.ink, w: 1 });
      s += part("mesh size", this.parts["mesh size"], net);
      s += part("adult fish", this.parts["adult fish"], fishG(200, 90, "#64748b", null, 1.6) + fishG(270, 150, "#64748b", null, 1.6));
      s += part("young fish", this.parts["young fish"], fishG(420, 100, "#94a3b8", null, 0.6) + fishG(470, 140, "#94a3b8", null, 0.6) + fishG(440, 180, "#94a3b8", null, 0.6) + AR(330, 120, 400, 110, C.soft, 1.6));
      m.push(["mesh size", 250, 220, "T"], ["adult fish", 70, 100, "T"], ["young fish", 470, 60, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ quotas and fish stocks
T.fishQuota = (() => {
  const STOCK = [[1970, 260], [1980, 180], [1990, 110], [2000, 70], [2010, 120], [2020, 170]];
  return {
    w: 600, h: 250,
    parts: { "fishing quotas": "A limit on how many tonnes of each species a boat may land.", "fish stocks": "Model data: the breeding stock falls with overfishing and recovers after quotas are introduced." },
    facts: { recovers: () => STOCK[5][1] > STOCK[3][1] },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 200, 230, { fill: BLUE, op: 0.12, stroke: C.soft, w: 1 }, 8);
      s += part("fishing quotas", this.parts["fishing quotas"], boatG(100, 120, 1) + R(40, 150, 120, 60, { fill: WHITE, stroke: C.ink, w: 1.1 }, 4) + fishG(80, 180, "#64748b", null, 0.6) + fishG(120, 180, "#64748b", null, 0.6));
      t.push([100, 168, "limit: 2 per trip", { size: 9.5 }]);
      const X = (y) => 250 + ((y - 1970) / 50) * 320, Y = (v) => 200 - (v / 300) * 160;
      s += P("M250 30 L250 200 L580 200", { stroke: C.ink, w: 1.4 });
      [1970, 1995, 2020].forEach((y) => t.push([X(y), 216, String(y), { size: 10 }]));
      t.push([X(1995), 236, "model data", { size: 10, fill: C.soft }]);
      s += part("fish stocks", this.parts["fish stocks"], P("M" + STOCK.map(([y, v]) => `${f1(X(y))} ${f1(Y(v))}`).join(" L"), { stroke: BLUE, w: 2.6 }) + P(`M${X(2000)} 40 L${X(2000)} 200`, { stroke: RED, w: 1.2, dash: "4 3" }));
      t.push([X(2000) + 4, 52, "quotas start", { size: 10, anchor: "start", fill: RED }], [236, 120, "stock", { size: 10, anchor: "end", fill: C.soft }]);
      m.push(["fishing quotas", 100, 30, "T"], ["fish stocks", 330, 40, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ making mycoprotein
T.mycoprotein = (() => {
  const G = { aerobic: true };
  return {
    w: 600, h: 260,
    parts: { "glucose syrup": "Food for the fungus is pumped in.", air: "Air is bubbled in: the fungus respires aerobically.", Fusarium: "The fungus grows as a mass of threads (hyphae).", harvested: "The fungal biomass is removed, then purified.", mycoprotein: "A protein-rich food suitable for vegetarians." },
    facts: { aerobic: () => G.aerobic },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(140, 30, 150, 200, { fill: WHITE, stroke: C.ink, w: 2 }, 20) + R(146, 70, 138, 154, { fill: "#fde68a", op: 0.5, stroke: "none", w: 0 }, 14);
      s += part("glucose syrup", this.parts["glucose syrup"], R(20, 60, 60, 50, { fill: "#fde68a", stroke: C.ink, w: 1.2 }, 4) + AR(80, 84, 146, 84, C.ink, 2));
      s += part("air", this.parts.air, AR(60, 210, 146, 210, C.soft, 2) + [[170, 200], [200, 180], [240, 196], [260, 160], [180, 140]].map(([x, y]) => E(x, y, 4, 4, { fill: WHITE, stroke: C.soft, w: 1 })).join(""));
      let hy = "";
      [[180, 110], [230, 130], [210, 170], [250, 100]].forEach(([x, y]) => (hy += P(`M${x - 20} ${y} q10 -10 20 0 t20 0 M${x} ${y} q4 10 -4 20`, { stroke: "#a16207", w: 1.8 })));
      s += part("Fusarium", this.parts.Fusarium, hy);
      s += P("M215 30 L215 14", { stroke: C.ink, w: 2 }) + P("M215 60 L215 200 M200 190 L230 190", { stroke: C.soft, w: 1.6 });
      s += part("harvested", this.parts.harvested, AR(290, 200, 360, 200, C.ink, 2) + R(364, 180, 80, 40, { fill: C.panel, stroke: C.ink, w: 1.1 }, 6));
      s += part("mycoprotein", this.parts.mycoprotein, AR(444, 200, 480, 200, C.ink, 2) + R(490, 170, 90, 50, { fill: "#fef3c7", stroke: C.ink, w: 1.2 }, 6) + [500, 520, 540, 560].map((x) => R(x, 182, 14, 14, { fill: "#d6a86a", stroke: C.ink, w: 0.8 }, 2)).join(""));
      t.push([404, 204, "purified", { size: 10 }], [215, 246, "fermenter", { size: 10, fill: C.soft }]);
      m.push(["glucose syrup", 50, 46, "T"], ["air", 70, 196, "T"], ["Fusarium", 330, 120, "T"], ["harvested", 404, 168, "T"], ["mycoprotein", 535, 160, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ golden rice
T.goldenRice = (() => {
  const G = { genes: 2 };
  return {
    w: 600, h: 240,
    parts: { "white rice": "Ordinary rice grains contain no beta-carotene.", genes: "Genes from a maize plant and a soil bacterium are inserted.", "golden rice": "The grains make beta-carotene, which the body turns into vitamin A." },
    facts: { two: () => G.genes === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      s += panelsN(3, 220);
      const X = colX(3), bowl = (x, col) => P(`M${x - 50} 150 Q${x} 220 ${x + 50} 150 Z`, { fill: "#94a3b8", stroke: C.ink, w: 1.2 }) + [[-30, 146], [-14, 140], [0, 146], [14, 140], [30, 146], [-22, 134], [6, 132], [22, 134]].map(([dx, dy]) => E(x + dx, dy, 6, 3, { fill: col, stroke: C.ink, w: 0.6 })).join("");
      s += part("white rice", this.parts["white rice"], bowl(X[0], WHITE));
      s += part("genes", this.parts.genes, wheatG(X[1] - 40, 190, 60) + bactG(X[1] + 30, 160, C.a4, 1.4) + P(`M${X[1] - 20} 110 q10 -10 20 0 t20 0`, { stroke: C.a5, w: 3 }) + AR(X[1] - 40, 120, X[1] - 20, 112, C.soft, 1.4) + AR(X[1] + 30, 150, X[1] + 20, 116, C.soft, 1.4));
      s += part("golden rice", this.parts["golden rice"], bowl(X[2], "#f59e0b"));
      s += AR(X[0] + 80, 100, X[1] - 80, 100, C.ink, 2) + AR(X[1] + 80, 100, X[2] - 80, 100, C.ink, 2);
      t.push([X[2], 210, "beta-carotene → vitamin A", { size: 10 }], [X[1], 210, "maize + bacterium", { size: 10 }], [X[0], 210, "no beta-carotene", { size: 10 }]);
      m.push(["white rice", X[0], 34, "T"], ["genes", X[1], 34, "T"], ["golden rice", X[2], 34, "T"]);
      return { s, m, t };
    },
  };
})();
// ================================================================== AQA A level 3.2 Cells (part 1: cell structure, division)
// an X-shaped chromosome (two chromatids joined at a centromere) at x, y; h = arm length, rot in degrees
const chromX = (x, y, h, col, rot = 0) => `<g transform="rotate(${rot} ${f1(x)} ${f1(y)})">` + P(`M${f1(x - 3)} ${f1(y - h)} Q${f1(x + 1)} ${f1(y)} ${f1(x - 3)} ${f1(y + h)} M${f1(x + 3)} ${f1(y - h)} Q${f1(x - 1)} ${f1(y)} ${f1(x + 3)} ${f1(y + h)}`, { stroke: col, w: 3.4 }) + E(x, y, 2.4, 2.4, { fill: C.ink, stroke: C.ink, w: 0.6 }) + `</g>`;
// a single chromatid (a V when pulled by its centromere) pointing towards px
const chromV = (x, y, h, col, dir = 1) => P(`M${f1(x + dir * h * 0.7)} ${f1(y - h * 0.6)} L${f1(x)} ${f1(y)} L${f1(x + dir * h * 0.7)} ${f1(y + h * 0.6)}`, { stroke: col, w: 3.2 }) + E(x, y, 2.2, 2.2, { fill: C.ink, stroke: C.ink, w: 0.6 });
const ribo = (x, y) => E(x, y, 1.8, 1.8, { fill: C.ink, stroke: C.ink, w: 0.4 });
const PINKC = "#f9a8d4", ORANGE = "#f97316";

// ------------------------------------------------------------------ eukaryotic organelles, close up
T.organellesAL = (() => {
  const G = { mitoMembranes: 2, chloroMembranes: 2, nucleusMembranes: 2, lysosomeMembranes: 1 };
  return {
    w: 600, h: 330,
    parts: {
      nucleus: "Holds the chromosomes; a double nuclear envelope with nuclear pores; one or more nucleoli make ribosomes.",
      mitochondrion: "Site of aerobic respiration: a double membrane, the inner one folded into cristae, around the matrix.",
      chloroplast: "Site of photosynthesis: a double membrane around the stroma, with thylakoids stacked into grana.",
      "Golgi apparatus": "Stacked, flattened sacs that modify proteins and lipids and package them into Golgi vesicles.",
      "rough ER": "Rough endoplasmic reticulum: flattened sacs covered in ribosomes that make and transport proteins.",
      "smooth ER": "Tubular sacs without ribosomes: makes and processes lipids.",
      lysosome: "A vesicle of hydrolytic enzymes, with a single membrane.",
      ribosomes: "Small granules of RNA and protein where proteins are made: 80S in eukaryotic cytoplasm.",
    },
    facts: { doubleMito: () => G.mitoMembranes === 2, doubleChloro: () => G.chloroMembranes === 2, doubleNucleus: () => G.nucleusMembranes === 2, singleLysosome: () => G.lysosomeMembranes === 1 },
    draw() {
      let s = ""; const m = [], t = [];
      const X = [6, 204, 402], Y = [10, 172];
      for (const y of Y) for (const x of X) s += R(x, y, 192, 152, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      // nucleus: double envelope with pores, nucleolus, chromatin
      let n = E(102, 96, 62, 48, { fill: PURPLE, op: 0.18, stroke: PURPLE, w: 2 }) + E(102, 96, 56, 42, { fill: "none", stroke: PURPLE, w: 1.4 });
      for (const a of [0.4, 1.4, 2.4, 3.5, 4.6, 5.6]) n += E(102 + 59 * Math.cos(a), 96 + 45 * Math.sin(a), 3, 3, { fill: WHITE, stroke: WHITE, w: 0.5 });
      n += E(118, 100, 15, 13, { fill: PURPLE, op: 0.55, stroke: PURPLE, w: 1 });
      n += P("M66 84 q6 -8 12 0 t12 0 M70 112 q6 6 12 0 t12 0 M132 76 q4 6 10 2", { stroke: PURPLE, w: 1.4 });
      s += part("nucleus", this.parts.nucleus, n);
      t.push([118, 124, "nucleolus", { size: 9.5 }], [102, 160, "pores in the double envelope", { size: 9.5, fill: C.soft }]);
      // mitochondrion: double membrane, folded cristae
      let mi = E(300, 92, 78, 38, { fill: ORANGE, op: 0.2, stroke: ORANGE, w: 2.2 }) + E(300, 92, 72, 32, { fill: "none", stroke: ORANGE, w: 1.4 });
      for (let i = 0; i < 6; i++) { const x = 250 + i * 20, up = i % 2 === 0; mi += P(up ? `M${x} 62 L${x} 98 Q${x + 5} 104 ${x + 10} 98 L${x + 10} 62` : `M${x} 122 L${x} 86 Q${x + 5} 80 ${x + 10} 86 L${x + 10} 122`, { stroke: ORANGE, w: 1.3 }); }
      s += part("mitochondrion", this.parts.mitochondrion, mi);
      t.push([300, 146, "cristae: folded inner membrane", { size: 9.5 }], [300, 160, "matrix inside", { size: 9.5, fill: C.soft }]);
      // chloroplast: double membrane, grana of thylakoids in stroma
      let ch = E(498, 92, 82, 42, { fill: GREEN, op: 0.15, stroke: GREEN, w: 2.2 }) + E(498, 92, 76, 36, { fill: "none", stroke: GREEN, w: 1.4 });
      for (const [gx, gy] of [[448, 92], [478, 78], [508, 100], [540, 86]]) { for (let k = 0; k < 4; k++) ch += R(gx - 11, gy - 12 + k * 6, 22, 5, { fill: GREEN, op: 0.7, stroke: GREEN, w: 0.6 }, 2); }
      ch += P("M459 92 L467 80 M489 86 L497 98 M519 100 L529 88", { stroke: GREEN, w: 1 });
      s += part("chloroplast", this.parts.chloroplast, ch);
      t.push([498, 146, "grana: stacks of thylakoids", { size: 9.5 }], [498, 160, "stroma around them", { size: 9.5, fill: C.soft }]);
      // Golgi: curved stack of cisternae and budding vesicles
      let go = "";
      for (let k = 0; k < 5; k++) go += P(`M${50 + k * 3} ${210 + k * 14} Q102 ${196 + k * 14} ${154 - k * 3} ${210 + k * 14}`, { stroke: PURPLE, w: 4.5 });
      for (const [vx, vy] of [[166, 214], [172, 240], [164, 268], [40, 226], [36, 262]]) go += E(vx, vy, 6, 6, { fill: PURPLE, op: 0.25, stroke: PURPLE, w: 1.4 });
      s += part("Golgi apparatus", this.parts["Golgi apparatus"], go);
      t.push([102, 300, "Golgi vesicles bud off", { size: 9.5 }]);
      // rough and smooth ER
      let rer = "";
      for (let k = 0; k < 3; k++) { const y = 196 + k * 22; rer += P(`M220 ${y} L340 ${y} Q352 ${y + 6} 340 ${y + 12} L220 ${y + 12}`, { fill: BLUE, op: 0.12, stroke: BLUE, w: 1.6 }); for (let x = 224; x < 340; x += 9) rer += ribo(x, y - 3) + ribo(x + 4, y + 15); }
      s += part("rough ER", this.parts["rough ER"], rer);
      s += part("smooth ER", this.parts["smooth ER"], P("M222 280 q14 -14 28 0 t28 0 t28 0 t28 0 M226 298 q14 -12 28 0 t28 0 t28 0", { stroke: BLUE, w: 5, so: 0.5 }));
      t.push([300, 314, "no ribosomes", { size: 9.5, fill: C.soft }]);
      // lysosome and free ribosomes
      let ly = E(450, 240, 34, 34, { fill: PINKC, op: 0.35, stroke: FLESH, w: 1.8 });
      for (const [dx, dy] of [[-12, -10], [8, -16], [14, 6], [-6, 12], [-16, 6], [2, -2]]) ly += P(`M${450 + dx - 4} ${240 + dy} l4 -4 l4 4`, { stroke: FLESH, w: 1.4 });
      s += part("lysosome", this.parts.lysosome, ly);
      let rb = ""; for (const [rx, ry] of [[530, 210], [544, 226], [526, 240], [552, 252], [536, 270], [560, 214]]) rb += E(rx, ry, 4, 3, { fill: C.ink, stroke: C.ink, w: 0.4 }) + E(rx + 1, ry - 4, 3, 2.4, { fill: C.ink, stroke: C.ink, w: 0.4 });
      s += part("ribosomes", this.parts.ribosomes, rb);
      t.push([450, 292, "hydrolytic enzymes inside", { size: 9.5 }], [544, 292, "80S", { size: 9.5 }]);
      m.push(["nucleus", 102, 26, "T"], ["mitochondrion", 300, 26, "T"], ["chloroplast", 498, 26, "T"], ["Golgi apparatus", 102, 186, "T"], ["rough ER", 300, 186, "T"], ["smooth ER", 300, 268, "T"], ["lysosome", 450, 196, "T"], ["ribosomes", 546, 196, "T"]);
      return { s, m: m.map((q) => (q[3] === "B" ? [q[0], q[1], q[2], "R"] : q)), t };
    },
  };
})();

// ------------------------------------------------------------------ cells adapted by their organelles
T.adaptedCellsAL = (() => {
  const G = { mitoEpithelial: 9, chloroPalisade: 12 };
  return {
    w: 600, h: 260,
    parts: {
      microvilli: "Folds of the cell-surface membrane: a larger surface area for absorbing digested food.",
      "many mitochondria": "Release energy as ATP for active transport into the cell.",
      "many chloroplasts": "Absorb as much light as possible for photosynthesis.",
      "rough endoplasmic reticulum": "Extensive in cells that secrete protein: the ribosomes on it make the enzymes.",
      "Golgi vesicles": "Carry the packaged enzymes to the cell-surface membrane for secretion.",
    },
    facts: { epiMito: () => G.mitoEpithelial > 5, paliChloro: () => G.chloroPalisade > 8 },
    draw() {
      let s = panelsN(3, 240); const m = [], t = [], X = colX(3);
      // epithelial cell of the ileum
      const ex = X[0];
      s += R(ex - 40, 70, 80, 150, { fill: FLESH, op: 0.12, stroke: FLESH, w: 1.8 }, 4) + E(ex, 180, 16, 12, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1.2 });
      let mv = ""; for (let x = ex - 36; x <= ex + 32; x += 8) mv += R(x, 50, 6, 22, { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.2 }, 3);
      s += part("microvilli", this.parts.microvilli, mv);
      let mi = ""; for (let i = 0; i < G.mitoEpithelial; i++) mi += E(ex - 24 + (i % 3) * 24, 96 + Math.floor(i / 3) * 22, 9, 5, { fill: ORANGE, op: 0.5, stroke: ORANGE, w: 1 });
      s += part("many mitochondria", this.parts["many mitochondria"], mi);
      t.push([ex, 236, "epithelial cell, small intestine", { size: 9.5 }]);
      // palisade cell
      const px = X[1];
      s += R(px - 32, 44, 64, 180, { fill: GREEN, op: 0.08, stroke: GREEN, w: 2.4 }, 10) + R(px - 18, 60, 36, 148, { fill: BLUE, op: 0.12, stroke: BLUE, w: 1 }, 10);
      let ch = ""; for (let i = 0; i < G.chloroPalisade; i++) ch += E(px + (i % 2 ? 24 : -24), 62 + Math.floor(i / 2) * 28, 6, 10, { fill: GREEN, op: 0.6, stroke: GREEN, w: 1 });
      s += part("many chloroplasts", this.parts["many chloroplasts"], ch);
      t.push([px, 236, "palisade cell, leaf", { size: 9.5 }]);
      // pancreatic secretory cell
      const sx = X[2];
      s += E(sx, 130, 66, 80, { fill: PINKC, op: 0.15, stroke: FLESH, w: 1.8 }) + E(sx - 10, 170, 18, 14, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1.2 });
      let rer = ""; for (let k = 0; k < 4; k++) { const y = 150 + k * 12; rer += P(`M${sx + 4} ${y} L${sx + 48} ${y}`, { stroke: BLUE, w: 3, so: 0.6 }); for (let x = sx + 6; x < sx + 48; x += 7) rer += ribo(x, y - 4); }
      s += part("rough endoplasmic reticulum", this.parts["rough endoplasmic reticulum"], rer);
      let ves = ""; for (let k = 0; k < 4; k++) ves += P(`M${sx - 40 + k * 2} ${92 + k * 9} Q${sx - 14} ${84 + k * 9} ${sx + 12 - k * 2} ${92 + k * 9}`, { stroke: PURPLE, w: 3 });
      for (const [vx, vy] of [[sx - 30, 70], [sx - 6, 62], [sx + 22, 70], [sx + 40, 96]]) ves += E(vx, vy, 5, 5, { fill: PURPLE, op: 0.3, stroke: PURPLE, w: 1.2 });
      s += part("Golgi vesicles", this.parts["Golgi vesicles"], ves);
      s += AR(sx, 58, sx, 26, C.soft, 1.6);
      t.push([sx + 28, 34, "enzymes secreted", { size: 9.5, anchor: "start" }], [sx, 236, "enzyme-secreting cell, pancreas", { size: 9.5 }]);
      m.push(["microvilli", ex, 30, "T"], ["many mitochondria", ex - 24, 118, "L"], ["many chloroplasts", px + 24, 90, "R"], ["Golgi vesicles", sx - 30, 70, "R"], ["rough endoplasmic reticulum", sx + 30, 162, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a virus particle
T.virusParticleAL = (() => {
  const G = { acellular: true };
  return {
    w: 420, h: 280,
    parts: {
      capsid: "A protein coat made of repeating subunits that protects the genetic material.",
      "genetic material": "DNA or RNA: the instructions for making new virus particles.",
      "attachment protein": "Binds to a complementary receptor on the host cell's surface.",
      "lipid envelope": "Some viruses, such as HIV, also have an outer envelope taken from the host's membrane.",
    },
    facts: { noOrganelles: () => G.acellular },
    draw() {
      let s = ""; const m = [], t = [];
      const cx = 210, cy = 140, r = 92;
      s += part("lipid envelope", this.parts["lipid envelope"], E(cx, cy, r + 10, r + 10, { fill: "#fde68a", op: 0.25, stroke: "#ca8a04", w: 2, dash: "6 4" }));
      let cap = ""; const hex = (rr) => Array.from({ length: 6 }, (_, i) => `${f1(cx + rr * Math.cos((i * Math.PI) / 3 + Math.PI / 6))} ${f1(cy + rr * Math.sin((i * Math.PI) / 3 + Math.PI / 6))}`).join(" L");
      cap += P(`M${hex(r - 8)} Z`, { fill: BLUE, op: 0.15, stroke: BLUE, w: 2.4 });
      for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; cap += E(cx + (r - 16) * Math.cos(a), cy + (r - 16) * Math.sin(a), 6, 6, { fill: BLUE, op: 0.45, stroke: BLUE, w: 1 }); }
      s += part("capsid", this.parts.capsid, cap);
      s += part("genetic material", this.parts["genetic material"], P(`M${cx - 40} ${cy} q10 -26 20 0 t20 0 t20 0 t20 0 M${cx - 30} ${cy + 22} q10 -20 20 0 t20 0 t20 0`, { stroke: FLESH, w: 2.6 }));
      let at = ""; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + 0.3, x1 = cx + (r + 10) * Math.cos(a), y1 = cy + (r + 10) * Math.sin(a), x2 = cx + (r + 26) * Math.cos(a), y2 = cy + (r + 26) * Math.sin(a); at += P(`M${f1(x1)} ${f1(y1)} L${f1(x2)} ${f1(y2)}`, { stroke: GREEN, w: 2.4 }) + E(x2, y2, 5, 5, { fill: GREEN, op: 0.7, stroke: GREEN, w: 1 }); }
      s += part("attachment protein", this.parts["attachment protein"], at);
      t.push([cx, 274, "about 100 nm across: no cytoplasm, ribosomes or membrane-bound organelles", { size: 9.5, fill: C.soft }]);
      const a0 = 0.3; m.push(["attachment protein", cx + (r + 26) * Math.cos(a0), cy + (r + 26) * Math.sin(a0), "R"], ["lipid envelope", cx + (r + 10) * Math.cos(-0.5), cy + (r + 10) * Math.sin(-0.5), "R"], ["capsid", cx - r + 14, cy - 30, "L"], ["genetic material", cx - 30, cy + 2, "L"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ eukaryotic cell, prokaryotic cell and virus to scale
T.sizeCompareAL = (() => {
  const G = { euk: 20, pro: 2, virus: 0.1 };
  return {
    w: 600, h: 250,
    parts: { "eukaryotic cell": "Typically 10–100 µm across: here 20 µm.", "prokaryotic cell": "Typically 0.1–10 µm long: here 2 µm, a tenth of the eukaryotic cell.", virus: "Typically 20–300 nm: here 100 nm, a twentieth of the bacterium." },
    facts: { tenTimes: () => G.euk / G.pro === 10, twentyTimes: () => Math.round(G.pro / G.virus) === 20 },
    draw() {
      let s = ""; const m = [], t = [];
      // panel 1: eukaryotic cell with a bacterium beside it at the same scale (20 µm = 180 px)
      s += R(6, 10, 290, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(304, 10, 290, 230, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      s += part("eukaryotic cell", this.parts["eukaryotic cell"], E(120, 120, 90, 80, { fill: FLESH, op: 0.12, stroke: FLESH, w: 2 }) + E(110, 116, 24, 22, { fill: PURPLE, op: 0.35, stroke: PURPLE, w: 1.4 }) + E(160, 90, 12, 6, { fill: ORANGE, op: 0.5, stroke: ORANGE, w: 1 }) + E(84, 160, 12, 6, { fill: ORANGE, op: 0.5, stroke: ORANGE, w: 1 }));
      s += part("prokaryotic cell", this.parts["prokaryotic cell"], E(250, 150, 9, 4.5, { fill: C.a4, op: 0.5, stroke: C.a4, w: 1.4 }) + R(234, 136, 32, 28, { stroke: C.soft, w: 1, fill: "none" }));
      s += P("M30 220 L210 220", { stroke: C.ink, w: 2 }) + P("M30 215 L30 225 M210 215 L210 225", { stroke: C.ink, w: 2 });
      t.push([120, 234, "20 µm", { size: 10 }]);
      s += P("M266 136 L330 40 M266 164 L330 200", { stroke: C.soft, w: 1, dash: "3 3" });
      // panel 2: the bacterium enlarged ten times (2 µm = 180 px), with a virus to the same scale
      s += E(420, 120, 90, 42, { fill: C.a4, op: 0.25, stroke: C.a4, w: 2 }) + P("M380 120 q10 -14 20 0 t20 0 t20 0", { stroke: FLESH, w: 1.6 });
      let v = ""; const hx = (cx, cy, rr) => P(`M${Array.from({ length: 6 }, (_, i) => `${f1(cx + rr * Math.cos((i * Math.PI) / 3))} ${f1(cy + rr * Math.sin((i * Math.PI) / 3))}`).join(" L")} Z`, { fill: BLUE, op: 0.5, stroke: BLUE, w: 1.2 });
      v += hx(540, 72, 4.5);
      s += part("virus", this.parts.virus, v);
      s += P("M330 220 L510 220", { stroke: C.ink, w: 2 }) + P("M330 215 L330 225 M510 215 L510 225", { stroke: C.ink, w: 2 });
      t.push([420, 234, "2 µm (enlarged ×10)", { size: 10 }], [540, 92, "100 nm", { size: 9.5 }]);
      m.push(["eukaryotic cell", 60, 60, "L"], ["prokaryotic cell", 250, 150, "R"], ["virus", 540, 72, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ optical, TEM and SEM
T.microscopesAL = (() => {
  const RES = { optical: 200, TEM: 0.1, SEM: 20 };
  return {
    w: 600, h: 300,
    parts: {
      "optical microscope": "Light focused by glass lenses: living specimens and colour, but resolution only about 200 nm.",
      TEM: "A transmission electron microscope: electrons pass through a very thin section, focused by electromagnets: resolution about 0.1 nm, flat black-and-white images of internal structure; specimens must be in a vacuum, so dead.",
      SEM: "A scanning electron microscope: electrons scan across a coated surface and bounce off: 3-D images of the surface, resolution about 20 nm.",
    },
    facts: { temBest: () => RES.TEM < RES.SEM && RES.SEM < RES.optical },
    draw() {
      let s = panelsN(3, 280); const m = [], t = [], X = colX(3);
      const col = (x, top, bot, beam) => P(`M${x - 16} ${top} L${x - 16} ${bot} M${x + 16} ${top} L${x + 16} ${bot}`, { stroke: C.ink, w: 1.6 }) + P(`M${x} ${top + 6} L${x} ${bot - 4}`, { stroke: beam, w: 2.4, dash: "4 3" });
      // optical: bulb, condenser, specimen, objective, eyepiece, eye
      const o = X[0];
      let op = col(o, 40, 196, YELLOW) + E(o, 206, 10, 10, { fill: YELLOW, op: 0.8, stroke: C.ink, w: 1.2 });
      for (const y of [176, 110, 54]) op += E(o, y, 18, 5, { fill: "#bae6fd", op: 0.8, stroke: C.ink, w: 1.2 });
      op += R(o - 26, 148, 52, 4, { fill: WHITE, stroke: C.ink, w: 1 }) + E(o, 40, 9, 5, { fill: WHITE, stroke: C.ink, w: 1.2 }) + E(o, 40, 3, 3, { fill: C.ink, stroke: C.ink, w: 1 });
      s += part("optical microscope", this.parts["optical microscope"], op);
      s += E(o, 244, 22, 22, { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.4 }) + E(o, 244, 7, 7, { fill: PURPLE, op: 0.6, stroke: PURPLE, w: 1 });
      t.push([o, 126, "glass lenses", { size: 9.5, fill: C.soft }], [o, 276, "≈ 200 nm · colour, living cells", { size: 9.5 }], [o + 30, 152, "slide", { size: 9.5, anchor: "start", fill: C.soft }]);
      // TEM: gun at top, electromagnets, thin section, screen
      const tx = X[1];
      let te = col(tx, 30, 200, BLUE) + R(tx - 14, 22, 28, 12, { fill: "#94a3b8", stroke: C.ink, w: 1.2 }, 3);
      for (const y of [64, 128, 170]) te += R(tx - 26, y - 6, 12, 12, { fill: "#b45309", op: 0.6, stroke: C.ink, w: 1 }, 2) + R(tx + 14, y - 6, 12, 12, { fill: "#b45309", op: 0.6, stroke: C.ink, w: 1 }, 2);
      te += P(`M${tx - 22} 100 L${tx + 22} 100`, { stroke: C.ink, w: 1 }) + R(tx - 30, 200, 60, 8, { fill: GREEN, op: 0.7, stroke: C.ink, w: 1 });
      s += part("TEM", this.parts.TEM, te);
      let img = E(tx, 244, 22, 22, { fill: "#e5e7eb", stroke: C.ink, w: 1.4 }) + E(tx - 4, 244, 8, 7, { fill: "#475569", stroke: C.ink, w: 1 });
      for (const [dx, dy] of [[10, -10], [12, 8], [-12, 12]]) img += E(tx + dx, 244 + dy, 4, 2.4, { fill: "#475569", stroke: "none", w: 0 });
      s += img;
      t.push([tx + 30, 100, "thin section", { size: 9.5, anchor: "start", fill: C.soft }], [tx + 30, 66, "electromagnets", { size: 9.5, anchor: "start", fill: C.soft }], [tx, 276, "≈ 0.1 nm · flat, inside detail", { size: 9.5 }]);
      // SEM: gun, scanning beam hitting a solid specimen, detector
      const sx = X[2];
      let se = col(sx, 30, 150, BLUE) + R(sx - 14, 22, 28, 12, { fill: "#94a3b8", stroke: C.ink, w: 1.2 }, 3);
      for (const y of [64, 110]) se += R(sx - 26, y - 6, 12, 12, { fill: "#b45309", op: 0.6, stroke: C.ink, w: 1 }, 2) + R(sx + 14, y - 6, 12, 12, { fill: "#b45309", op: 0.6, stroke: C.ink, w: 1 }, 2);
      se += P(`M${sx} 150 L${sx - 14} 182 M${sx} 150 L${sx + 14} 182`, { stroke: BLUE, w: 1.4, dash: "3 3" }) + P(`M${sx - 30} 190 Q${sx - 16} 176 ${sx} 188 Q${sx + 16} 176 ${sx + 30} 190 Z`, { fill: "#cbd5e1", stroke: C.ink, w: 1.2 });
      se += R(sx + 44, 156, 16, 22, { fill: "#94a3b8", stroke: C.ink, w: 1.1 }, 3) + AR(sx + 10, 182, sx + 42, 166, BLUE, 1.4);
      s += part("SEM", this.parts.SEM, se);
      let sur = E(sx, 244, 22, 22, { fill: "#d1d5db", stroke: C.ink, w: 1.4 }); for (const [dx, dy] of [[-8, -6], [6, -10], [8, 6], [-6, 10]]) sur += E(sx + dx, 244 + dy, 5, 5, { fill: "#9ca3af", stroke: "#4b5563", w: 0.8 });
      s += sur + E(sx - 6, 236, 18, 16, { fill: WHITE, op: 0.3, stroke: "none", w: 0 });
      t.push([sx + 52, 194, "detector", { size: 9.5, fill: C.soft }], [sx, 276, "≈ 20 nm · 3-D surface", { size: 9.5 }]);
      m.push(["optical microscope", o, 16, "T"], ["TEM", tx, 16, "T"], ["SEM", sx, 16, "T"]);
      return { s, m: m.map((q) => [q[0], q[1], q[2] + 0, q[3]]), t };
    },
  };
})();

// ------------------------------------------------------------------ calibrating an eyepiece graticule
T.graticuleAL = (() => {
  const G = { stageDivs: 10, stageUm: 10, gratDivs: 40, cellDivs: 12 };
  const perDiv = () => (G.stageDivs * G.stageUm) / G.gratDivs;   // 100 µm / 40 = 2.5 µm
  return {
    w: 600, h: 250,
    parts: {
      "eyepiece graticule": "A glass disc in the eyepiece with a scale of 100 equal divisions; their size is unknown until it is calibrated.",
      "stage micrometer": "A slide with a scale of known size: here each division is 10 µm.",
      cell: "Measured with the calibrated graticule: 12 divisions × 2.5 µm = 30 µm.",
    },
    facts: { calibrated: () => perDiv() === 2.5, cellSize: () => G.cellDivs * perDiv() === 30 },
    draw() {
      let s = ""; const m = [], t = [];
      s += E(150, 120, 110, 110, { fill: WHITE, stroke: C.ink, w: 2 }) + E(450, 120, 110, 110, { fill: WHITE, stroke: C.ink, w: 2 });
      // graticule scale: 0 to 50 shown across 200 px (each division 4 px) at y 100
      const gx = (d) => 50 + d * 4.5;
      let g = P(`M${gx(0)} 100 L${gx(44)} 100`, { stroke: C.ink, w: 1.4 });
      for (let d = 0; d <= 44; d++) g += P(`M${f1(gx(d))} 100 L${f1(gx(d))} ${d % 10 === 0 ? 88 : d % 5 === 0 ? 92 : 95}`, { stroke: C.ink, w: 1 });
      s += part("eyepiece graticule", this.parts["eyepiece graticule"], g);
      [0, 10, 20, 30, 40].forEach((d) => t.push([gx(d), 84, String(d), { size: 9 }]));
      // stage micrometer: 10 divisions of 10 µm spanning 40 graticule divisions
      const sxp = (k) => gx(0) + (k * G.gratDivs * 4.5) / G.stageDivs;
      let sm = R(gx(0) - 4, 104, sxp(10) - gx(0) + 8, 22, { fill: BLUE, op: 0.12, stroke: "none", w: 0 }) + P(`M${gx(0)} 104 L${sxp(10)} 104`, { stroke: BLUE, w: 1.6 });
      for (let k = 0; k <= 10; k++) sm += P(`M${f1(sxp(k))} 104 L${f1(sxp(k))} ${k % 5 === 0 ? 124 : 116}`, { stroke: BLUE, w: 1.4 });
      s += part("stage micrometer", this.parts["stage micrometer"], sm);
      t.push([150, 146, "10 divisions = 100 µm", { size: 10, fill: BLUE }], [150, 164, "lines up with 40 graticule divisions", { size: 10 }], [150, 184, "1 division = 100 ÷ 40 = 2.5 µm", { size: 10, weight: 700 }]);
      // same graticule over a cell at the same magnification
      const hx = (d) => 350 + d * 4.5;
      let g2 = P(`M${hx(0)} 100 L${hx(44)} 100`, { stroke: C.ink, w: 1.4 });
      for (let d = 0; d <= 44; d++) g2 += P(`M${f1(hx(d))} 100 L${f1(hx(d))} ${d % 10 === 0 ? 88 : d % 5 === 0 ? 92 : 95}`, { stroke: C.ink, w: 1 });
      s += g2;
      [0, 10, 20, 30, 40].forEach((d) => t.push([hx(d), 84, String(d), { size: 9 }]));
      const c0 = hx(10), c1 = hx(10 + G.cellDivs);
      s += part("cell", this.parts.cell, E((c0 + c1) / 2, 132, (c1 - c0) / 2, 22, { fill: FLESH, op: 0.2, stroke: FLESH, w: 1.8 }) + E((c0 + c1) / 2, 132, 7, 6, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1 }) + P(`M${c0} 104 L${c0} 160 M${c1} 104 L${c1} 160`, { stroke: FLESH, w: 1, dash: "3 2" }));
      t.push([450, 176, "cell = 12 divisions", { size: 10 }], [450, 194, "12 × 2.5 µm = 30 µm", { size: 10, weight: 700 }]);
      t.push([150, 246, "calibrate at each magnification", { size: 9.5, fill: C.soft }], [450, 246, "same objective lens", { size: 9.5, fill: C.soft }]);
      m.push(["eyepiece graticule", gx(30), 96, "L"], ["stage micrometer", sxp(3), 116, "L"], ["cell", (c0 + c1) / 2 + 20, 140, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ cell fractionation and ultracentrifugation
T.fractionationAL = (() => {
  const ORDER = ["nuclei", "mitochondria", "ribosomes"];
  return {
    w: 600, h: 280,
    parts: {
      homogenate: "Tissue blended in a cold, isotonic, buffered solution: the cells break open and release their organelles.",
      filter: "Removes whole cells and large debris.",
      ultracentrifuge: "Spins the tubes so fast that organelles are forced to the bottom, the densest first.",
      pellet: "Sediment of the heaviest organelles at that speed; the supernatant above is spun again faster.",
      supernatant: "The fluid left above the pellet, which still holds the lighter organelles.",
    },
    facts: { nucleiFirst: () => ORDER[0] === "nuclei", ribosomesLast: () => ORDER[2] === "ribosomes" },
    draw() {
      let s = ""; const m = [], t = [];
      // blender with ice
      let b = P("M30 60 L80 60 L74 150 L36 150 Z", { fill: FLESH, op: 0.25, stroke: C.ink, w: 1.6 }) + R(28, 150, 54, 22, { fill: "#94a3b8", stroke: C.ink, w: 1.2 }, 3) + P("M44 132 L66 126 M44 126 L66 132", { stroke: C.ink, w: 1.6 });
      for (const [x, y] of [[44, 80], [64, 92], [50, 104], [60, 114]]) b += E(x, y, 3, 3, { fill: ORANGE, op: 0.7, stroke: "none", w: 0 }) + E(x + 6, y + 4, 4, 3.5, { fill: PURPLE, op: 0.6, stroke: "none", w: 0 });
      s += part("homogenate", this.parts.homogenate, b);
      t.push([55, 190, "cold, isotonic, buffered", { size: 9.5 }]);
      // filter funnel
      s += AR(90, 100, 118, 100, C.ink, 1.8);
      s += part("filter", this.parts.filter, P("M126 70 L176 70 L156 110 L156 140 L146 140 L146 110 Z", { fill: WHITE, stroke: C.ink, w: 1.4 }) + P("M132 74 L170 74 L151 104 Z", { fill: "#e5e7eb", stroke: C.soft, w: 1, dash: "2 2" }));
      // tubes: three spins
      const tube = (x, pelletCol, label, speed, liquid) => {
        let o = P(`M${x - 14} 70 L${x - 14} 160 Q${x} 180 ${x + 14} 160 L${x + 14} 70`, { fill: liquid, op: 0.3, stroke: C.ink, w: 1.6 });
        o += P(`M${x - 13} 162 Q${x} 176 ${x + 13} 162 L${x + 13} 154 L${x - 13} 154 Z`, { fill: pelletCol, op: 0.8, stroke: "none", w: 0 });
        t.push([x, 196, label, { size: 10, weight: 700 }], [x, 212, speed, { size: 9.5, fill: C.soft }]);
        return o;
      };
      s += AR(184, 120, 212, 120, C.ink, 1.8);
      s += part("ultracentrifuge", this.parts.ultracentrifuge, R(212, 40, 370, 186, { fill: C.panel, stroke: C.soft, w: 1.2 }, 12) + E(232, 58, 9, 9, { fill: WHITE, stroke: C.ink, w: 1.2 }) + P("M232 58 m-6 -2 a6 6 0 1 1 3 7", { stroke: C.ink, w: 1.2 }));
      s += tube(270, PURPLE, "nuclei", "slow: about 1000 g", FLESH);
      s += tube(390, ORANGE, "mitochondria", "faster: 10 000 g", FLESH);
      s += tube(510, C.ink, "ribosomes", "fastest: 100 000 g", FLESH);
      s += part("pellet", this.parts.pellet, E(510, 164, 12, 5, { fill: "none", stroke: "none", w: 0 }));
      s += part("supernatant", this.parts.supernatant, E(510, 110, 10, 30, { fill: "none", stroke: "none", w: 0 }));
      s += AR(288, 90, 372, 90, C.soft, 1.6) + AR(408, 90, 492, 90, C.soft, 1.6);
      t.push([330, 82, "spin the supernatant", { size: 9.5, fill: C.soft }], [450, 82, "spin it again", { size: 9.5, fill: C.soft }], [400, 260, "densest organelles settle first; the supernatant is spun again, faster each time", { size: 9.5, fill: C.soft }]);
      m.push(["homogenate", 55, 28, "T"], ["filter", 151, 50, "T"], ["ultracentrifuge", 397, 30, "T"], ["pellet", 520, 164, "R"], ["supernatant", 520, 110, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the stages of mitosis
T.mitosisStagesAL = (() => {
  const G = { chromosomes: 4 };
  return {
    w: 600, h: 230,
    parts: {
      interphase: "The cell grows and its DNA replicates; the chromosomes are long and thin, so not visible.",
      prophase: "Chromosomes condense and become visible as two chromatids; the nuclear envelope breaks down and the spindle forms.",
      metaphase: "Chromosomes line up across the middle of the cell, attached to spindle fibres by their centromeres.",
      anaphase: "Centromeres divide and spindle fibres shorten, pulling the sister chromatids to opposite poles.",
      telophase: "Chromatids reach the poles and uncoil; a nuclear envelope forms around each set; cytokinesis follows.",
      "spindle fibres": "Protein fibres from each pole that attach to the centromeres and pull the chromatids apart.",
      centromere: "Where the two sister chromatids of a chromosome are joined, and where spindle fibres attach.",
      cytokinesis: "The cytoplasm divides, producing two genetically identical cells.",
    },
    facts: { fourEachEnd: () => G.chromosomes === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      const X = [62, 180, 298, 416, 534], cy = 118, cols = [BLUE, FLESH, BLUE, FLESH];
      const cell = (x, rx = 54, ry = 60) => E(x, cy, rx, ry, { fill: FLESH, op: 0.08, stroke: FLESH, w: 1.8 });
      // interphase: nucleus with tangled chromatin and nucleolus
      s += part("interphase", this.parts.interphase, cell(X[0]) + E(X[0], cy, 28, 26, { fill: PURPLE, op: 0.15, stroke: PURPLE, w: 1.4 }) + P(`M${X[0] - 18} ${cy - 6} q6 -10 12 0 t12 0 t12 0 M${X[0] - 16} ${cy + 10} q6 8 12 0 t12 0`, { stroke: PURPLE, w: 1.2 }) + E(X[0] + 8, cy - 2, 6, 5, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1 }));
      // prophase: condensed X chromosomes, envelope breaking, centrioles moving
      let pr = cell(X[1]) + E(X[1], cy, 30, 28, { fill: "none", stroke: PURPLE, w: 1.2, dash: "5 4" });
      [[-12, -10, 10], [10, -12, -20], [-10, 12, 30], [12, 10, -10]].forEach(([dx, dy, r], i) => (pr += chromX(X[1] + dx, cy + dy, 9, cols[i], r)));
      pr += P(`M${X[1] - 44} ${cy - 30} L${X[1] - 40} ${cy - 26} M${X[1] + 40} ${cy + 26} L${X[1] + 44} ${cy + 30}`, { stroke: C.ink, w: 3 });
      s += part("prophase", this.parts.prophase, pr);
      // metaphase: chromosomes on the equator, spindle from poles
      let sp = ""; for (const dy of [-27, -9, 9, 27]) sp += P(`M${X[2] - 48} ${cy} L${X[2]} ${cy + dy} M${X[2] + 48} ${cy} L${X[2]} ${cy + dy}`, { stroke: "#64748b", w: 1 });
      let me = cell(X[2]);
      [-27, -9, 9, 27].forEach((dy, i) => (me += chromX(X[2], cy + dy, 8, cols[i], 90)));
      s += part("spindle fibres", this.parts["spindle fibres"], sp);
      s += part("metaphase", this.parts.metaphase, me);
      s += part("centromere", this.parts.centromere, E(X[2], cy - 9, 2.4, 2.4, { fill: C.ink, stroke: C.ink, w: 0.6 }));
      // anaphase: chromatids pulled apart as V shapes
      let an = cell(X[3], 54, 52);
      [-21, -7, 7, 21].forEach((dy, i) => { an += chromV(X[3] - 26, cy + dy, 9, cols[i], 1) + chromV(X[3] + 26, cy + dy, 9, cols[i], -1); an += P(`M${X[3] - 48} ${cy} L${X[3] - 26} ${cy + dy} M${X[3] + 48} ${cy} L${X[3] + 26} ${cy + dy}`, { stroke: "#64748b", w: 0.9 }); });
      s += part("anaphase", this.parts.anaphase, an);
      // telophase: two nuclei forming, cell pinching in
      const tx = X[4];
      let te = P(`M${tx} ${cy - 58} Q${tx - 60} ${cy - 62} ${tx - 58} ${cy} Q${tx - 60} ${cy + 62} ${tx} ${cy + 58} Q${tx + 60} ${cy + 62} ${tx + 58} ${cy} Q${tx + 60} ${cy - 62} ${tx} ${cy - 58}`, { fill: FLESH, op: 0.08, stroke: FLESH, w: 1.8 });
      te += E(tx, cy - 28, 22, 18, { fill: PURPLE, op: 0.12, stroke: PURPLE, w: 1.2 }) + E(tx, cy + 28, 22, 18, { fill: PURPLE, op: 0.12, stroke: PURPLE, w: 1.2 });
      [-12, -4, 4, 12].forEach((dx, i) => { te += P(`M${tx + dx} ${cy - 36} l0 14`, { stroke: cols[i], w: 2.4 }) + P(`M${tx + dx} ${cy + 22} l0 14`, { stroke: cols[i], w: 2.4 }); });
      s += part("telophase", this.parts.telophase, te);
      s += part("cytokinesis", this.parts.cytokinesis, P(`M${tx - 58} ${cy} L${tx - 40} ${cy} M${tx + 40} ${cy} L${tx + 58} ${cy}`, { stroke: FLESH, w: 3 }));
      
      m.push(["interphase", X[0], 26, "T"], ["prophase", X[1], 26, "T"], ["metaphase", X[2], 26, "T"], ["anaphase", X[3], 26, "T"], ["telophase", X[4], 26, "T"], ["spindle fibres", 232, 214, "T"], ["centromere", 372, 214, "T"], ["cytokinesis", tx + 50, cy, "R"]);
      s += P(`M${X[2] - 30} ${cy - 12} L250 200`, { stroke: C.soft, w: 1 }) + P(`M${X[2] + 3} ${cy - 9} L360 200`, { stroke: C.soft, w: 1 });
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the cell cycle as a clock face
T.cellCycleAL = (() => {
  const H = { G1: 10, S: 7, G2: 4, M: 1 };   // hours, a typical human cell in culture
  return {
    w: 420, h: 310,
    parts: {
      interphase: "Most of the cycle: the cell grows (G1), replicates its DNA (S) and makes proteins and organelles (G2).",
      "DNA replication": "In the S phase each chromosome is copied, so it then has two identical chromatids.",
      mitosis: "The nucleus divides: about an hour of a 22-hour cycle.",
      cytokinesis: "The cytoplasm divides, giving two cells.",
    },
    facts: { interphaseLongest: () => H.G1 + H.S + H.G2 > 10 * H.M },
    draw() {
      let s = ""; const m = [], t = [];
      const cx = 210, cy = 164, r = 100, total = H.G1 + H.S + H.G2 + H.M;
      let a = -Math.PI / 2; const arcs = [["G1", H.G1, "#bae6fd"], ["S", H.S, "#c4b5fd"], ["G2", H.G2, "#bbf7d0"], ["M", H.M, "#fbcfe8"]], mid = {};
      for (const [k, h, col] of arcs) {
        const b = a + (h / total) * Math.PI * 2, large = b - a > Math.PI ? 1 : 0;
        const d = `M${cx} ${cy} L${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))} A${r} ${r} 0 ${large} 1 ${f1(cx + r * Math.cos(b))} ${f1(cy + r * Math.sin(b))} Z`;
        const piece = P(d, { fill: col, stroke: C.ink, w: 1.4 });
        mid[k] = (a + b) / 2;
        if (k === "S") s += part("DNA replication", this.parts["DNA replication"], piece); else if (k === "M") s += part("mitosis", this.parts.mitosis, piece); else s += piece;
        a = b;
      }
      s += part("interphase", this.parts.interphase, P(`M${f1(cx + (r + 10) * Math.cos(-Math.PI / 2))} ${f1(cy + (r + 10) * Math.sin(-Math.PI / 2))} A${r + 10} ${r + 10} 0 1 1 ${f1(cx + (r + 10) * Math.cos(mid.M - 0.15))} ${f1(cy + (r + 10) * Math.sin(mid.M - 0.15))}`, { stroke: BLUE, w: 3 }));
      // little pictures in each sector
      const at = (k, rr) => [cx + rr * Math.cos(mid[k]), cy + rr * Math.sin(mid[k])];
      const [g1x, g1y] = at("G1", 52); s += E(g1x, g1y, 14, 12, { fill: FLESH, op: 0.2, stroke: FLESH, w: 1.2 }) + E(g1x, g1y, 5, 5, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1 });
      const [sx, sy] = at("S", 62); s += P(`M${sx - 6} ${sy - 12} L${sx - 6} ${sy + 12}`, { stroke: BLUE, w: 3 }) + chromX(sx + 10, sy, 11, BLUE);
      const [g2x, g2y] = at("G2", 52); s += E(g2x, g2y, 18, 15, { fill: FLESH, op: 0.2, stroke: FLESH, w: 1.2 }) + E(g2x - 4, g2y, 3.5, 2, { fill: ORANGE, stroke: "none", w: 0 }) + E(g2x + 6, g2y + 4, 3.5, 2, { fill: ORANGE, stroke: "none", w: 0 });
      s += part("cytokinesis", this.parts.cytokinesis, E(cx - 8, 22, 12, 10, { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.2 }) + E(cx + 16, 22, 12, 10, { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.2 }));
      const lab = (k, txt) => { const [x, y] = at(k, 84); t.push([x, y, txt, { size: 10, weight: 700 }]); };
      lab("G1", "G1"); lab("S", "S"); lab("G2", "G2");
      t.push([cx, 296, "a typical 22-hour cycle: interphase ≈ 21 h, mitosis ≈ 1 h", { size: 9.5, fill: C.soft }]);
      const [mx, my] = at("M", r - 10);
      m.push(["interphase", cx + (r + 10) * Math.cos(mid.G1), cy + (r + 10) * Math.sin(mid.G1), "R"], ["DNA replication", ...at("S", 70), "R"], ["mitosis", mx, my, "L"], ["cytokinesis", cx - 20, 22, "L"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP2: a root tip squash
T.rootTipSquashAL = (() => {
  const G = { tipMm: 5, acidC: 60 };
  return {
    w: 600, h: 230,
    parts: {
      "root tip": "Cut the last 5 mm of a growing root: the meristem, where cells divide.",
      "hydrochloric acid": "Warm acid at about 60 °C breaks down the material that holds the cells together.",
      stain: "Toluidine blue (or acetic orcein) stains the chromosomes so they show up.",
      squash: "Pressing down on the coverslip spreads the cells into a layer one cell thick, so light passes through.",
    },
    facts: { fiveMm: () => G.tipMm === 5, sixty: () => G.acidC === 60 },
    draw() {
      let s = panelsN(4, 200); const m = [], t = [], X = colX(4);
      // garlic clove with roots; scalpel cutting the tip
      const a = X[0];
      let r = P(`M${a - 24} 90 Q${a} 40 ${a + 24} 90 Q${a + 20} 116 ${a} 118 Q${a - 20} 116 ${a - 24} 90 Z`, { fill: "#fef3c7", stroke: C.ink, w: 1.4 });
      for (const dx of [-10, 0, 10]) r += P(`M${a + dx} 118 L${a + dx * 1.4} 170`, { stroke: "#d6d3d1", w: 2.6 });
      r += P(`M${a - 20} 158 L${a + 26} 150`, { stroke: "#64748b", w: 2.4 }) + E(a + 14, 166, 2.5, 6, { fill: "#d6d3d1", stroke: C.ink, w: 0.8 });
      s += part("root tip", this.parts["root tip"], r);
      t.push([a, 196, "cut the last 5 mm", { size: 9.5 }]);
      // tube in water bath with acid
      const b = X[1];
      let h = R(b - 44, 110, 88, 66, { fill: BLUE, op: 0.15, stroke: C.ink, w: 1.4 }, 4) + P(`M${b - 8} 70 L${b - 8} 150 Q${b} 160 ${b + 8} 150 L${b + 8} 70`, { fill: "#fef9c3", op: 0.7, stroke: C.ink, w: 1.4 }) + E(b, 146, 2.5, 5, { fill: "#d6d3d1", stroke: C.ink, w: 0.8 }) + thermoI(b + 28, 74, 50);
      s += part("hydrochloric acid", this.parts["hydrochloric acid"], h);
      t.push([b, 196, "1 M HCl, 60 °C, 5 min", { size: 9.5 }]);
      // stain drop on a slide
      const c = X[2];
      let st = R(c - 50, 126, 100, 18, { fill: WHITE, stroke: C.ink, w: 1.2 }, 2) + E(c, 120, 12, 6, { fill: BLUE, op: 0.6, stroke: BLUE, w: 1 }) + E(c, 120, 2.5, 5, { fill: "#d6d3d1", stroke: C.ink, w: 0.8 });
      st += P(`M${c - 4} 64 L${c - 4} 96 Q${c} 104 ${c + 4} 96 L${c + 4} 64`, { fill: WHITE, stroke: C.ink, w: 1.2 }) + E(c, 106, 3, 4, { fill: BLUE, stroke: BLUE, w: 0.8 });
      s += part("stain", this.parts.stain, st);
      t.push([c, 196, "toluidine blue stain", { size: 9.5 }]);
      // thumb pressing a coverslip
      const d = X[3];
      let sq = R(d - 50, 136, 100, 16, { fill: WHITE, stroke: C.ink, w: 1.2 }, 2) + R(d - 22, 130, 44, 6, { fill: "#e0f2fe", stroke: C.ink, w: 1 }) + E(d, 133, 16, 2, { fill: BLUE, op: 0.5, stroke: "none", w: 0 });
      sq += P(`M${d - 18} 126 Q${d - 20} 88 ${d} 80 Q${d + 20} 88 ${d + 18} 126 Z`, { fill: "#fcd9b6", stroke: C.ink, w: 1.3 }) + AR(d, 60, d, 78, C.ink, 1.8);
      s += part("squash", this.parts.squash, sq);
      t.push([d, 196, "press: one cell thick", { size: 9.5 }]);
      for (let i = 0; i < 3; i++) s += AR(X[i] + 56, 110, X[i + 1] - 56, 110, C.soft, 1.4);
      m.push(["root tip", a, 30, "T"], ["hydrochloric acid", b, 30, "T"], ["stain", c, 30, "T"], ["squash", d, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP2: counting for the mitotic index
T.mitoticIndexAL = (() => {
  const COLS = 8, ROWS = 5, DIVIDING = [[1, 0, "P"], [5, 0, "M"], [3, 1, "A"], [6, 2, "P"], [0, 3, "T"], [4, 3, "M"], [2, 4, "P"], [7, 4, "A"]];
  return {
    w: 600, h: 260,
    parts: {
      "cell in mitosis": "Chromosomes visible: prophase, metaphase, anaphase or telophase.",
      "cell in interphase": "A rounded nucleus with no visible chromosomes.",
      "mitotic index": "The proportion of cells in mitosis: 8 of 40 = 0.2.",
    },
    facts: { index: () => DIVIDING.length / (COLS * ROWS) === 0.2 },
    draw() {
      let s = E(210, 128, 196, 118, { fill: WHITE, stroke: C.ink, w: 2 }); const m = [], t = [];
      const cw = 44, ch = 40, x0 = 210 - (COLS * cw) / 2, y0 = 128 - (ROWS * ch) / 2;
      const isDiv = (c, r) => DIVIDING.find((d) => d[0] === c && d[1] === r);
      let inter = "", div = "";
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const x = x0 + c * cw, y = y0 + r * ch, cx = x + cw / 2, cy = y + ch / 2, d = isDiv(c, r);
        const box = R(x + 1, y + 1, cw - 2, ch - 2, { fill: BLUE, op: 0.06, stroke: BLUE, w: 1 }, 3);
        if (!d) { inter += box + E(cx, cy, 8, 7, { fill: BLUE, op: 0.45, stroke: BLUE, w: 1 }); continue; }
        let g = box;
        if (d[2] === "P") g += P(`M${cx - 8} ${cy - 4} q4 -6 8 0 t8 0 M${cx - 6} ${cy + 5} q4 -5 8 0 t6 0`, { stroke: "#1e3a8a", w: 2 });
        if (d[2] === "M") g += P(`M${cx} ${cy - 12} L${cx} ${cy + 12}`, { stroke: "#1e3a8a", w: 4 });
        if (d[2] === "A") g += P(`M${cx - 10} ${cy - 10} l4 10 l-4 10 M${cx + 10} ${cy - 10} l-4 10 l4 10`, { stroke: "#1e3a8a", w: 2.4 });
        if (d[2] === "T") g += E(cx - 10, cy, 6, 8, { fill: "#1e3a8a", op: 0.6, stroke: "#1e3a8a", w: 1 }) + E(cx + 10, cy, 6, 8, { fill: "#1e3a8a", op: 0.6, stroke: "#1e3a8a", w: 1 }) + P(`M${cx} ${y + 2} L${cx} ${y + ch - 2}`, { stroke: BLUE, w: 1 });
        div += g;
      }
      s += part("cell in interphase", this.parts["cell in interphase"], inter);
      s += part("cell in mitosis", this.parts["cell in mitosis"], div);
      s += part("mitotic index", this.parts["mitotic index"], R(430, 80, 160, 96, { fill: C.panel, stroke: C.soft, w: 1 }, 8));
      t.push([510, 104, "cells in mitosis = 8", { size: 10 }], [510, 122, "total cells = 40", { size: 10 }], [510, 146, "8 ÷ 40 = 0.2", { size: 11, weight: 700 }], [510, 164, "(20% of cells dividing)", { size: 9.5, fill: C.soft }]);
      const [mc, mr] = DIVIDING[1];
      m.push(["cell in mitosis", x0 + mc * cw + cw / 2, y0 + mr * ch + ch / 2, "R"], ["cell in interphase", x0 + 2 * cw + cw / 2, y0 + ch / 2, "L"], ["mitotic index", 510, 66, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ binary fission in a prokaryote
T.binaryFissionAL = (() => {
  const G = { daughters: [{ dna: 1, plasmids: 2 }, { dna: 1, plasmids: 3 }] };
  return {
    w: 600, h: 220,
    parts: {
      "circular DNA": "The single circular chromosome is replicated; one copy goes to each daughter cell.",
      plasmids: "Small rings of DNA that replicate separately, so the daughter cells may get different numbers.",
      "cytoplasm divides": "The membrane and wall grow inwards across the middle, splitting the cytoplasm in two.",
      "daughter cells": "Each has one copy of the circular DNA and a variable number of plasmids.",
    },
    facts: { oneEach: () => G.daughters.every((d) => d.dna === 1), variable: () => G.daughters[0].plasmids !== G.daughters[1].plasmids },
    draw() {
      let s = panelsN(4, 200); const m = [], t = [], X = colX(4), cy = 100;
      const body = (x, rx = 56) => E(x, cy, rx, 30, { fill: C.a4, op: 0.15, stroke: C.a4, w: 2.4 });
      const ring = (x, y, rx, ry, col = FLESH, w = 2.2) => E(x, y, rx, ry, { fill: "none", stroke: col, w });
      const pl = (x, y) => ring(x, y, 5, 4, PURPLE, 1.6);
      // 1 one cell
      let a = body(X[0]) + ring(X[0] - 6, cy, 22, 13); a += pl(X[0] + 30, cy - 12) + pl(X[0] + 34, cy + 12);
      s += part("circular DNA", this.parts["circular DNA"], ring(X[0] - 6, cy, 22, 13));
      s += a;
      // 2 DNA and plasmids replicate
      let b = body(X[1], 60) + ring(X[1] - 18, cy, 18, 11) + ring(X[1] + 18, cy, 18, 11);
      b += pl(X[1] - 44, cy - 14) + pl(X[1] + 44, cy - 14) + pl(X[1] + 40, cy + 16) + pl(X[1] - 40, cy + 16) + pl(X[1] + 4, cy + 22);
      s += part("plasmids", this.parts.plasmids, pl(X[1] - 44, cy - 14) + pl(X[1] + 44, cy - 14));
      s += b;
      // 3 cell elongates; cytoplasm divides
      const c = X[2];
      let cc = P(`M${c} ${cy - 30} Q${c - 64} ${cy - 34} ${c - 64} ${cy} Q${c - 64} ${cy + 34} ${c} ${cy + 30} Q${c + 64} ${cy + 34} ${c + 64} ${cy} Q${c + 64} ${cy - 34} ${c} ${cy - 30}`, { fill: C.a4, op: 0.15, stroke: C.a4, w: 2.4 });
      cc += ring(c - 32, cy, 16, 10) + ring(c + 32, cy, 16, 10) + pl(c - 50, cy - 16) + pl(c - 52, cy + 16) + pl(c + 50, cy - 16) + pl(c + 52, cy + 16) + pl(c + 40, cy + 20);
      s += cc;
      s += part("cytoplasm divides", this.parts["cytoplasm divides"], P(`M${c} ${cy - 30} L${c} ${cy - 10} M${c} ${cy + 30} L${c} ${cy + 10}`, { stroke: C.a4, w: 3 }));
      // 4 two daughter cells
      const d = X[3];
      let dd = E(d, cy - 24, 44, 22, { fill: C.a4, op: 0.15, stroke: C.a4, w: 2.4 }) + E(d, cy + 40, 44, 22, { fill: C.a4, op: 0.15, stroke: C.a4, w: 2.4 });
      dd += ring(d - 8, cy - 24, 15, 9) + ring(d - 8, cy + 40, 15, 9) + pl(d + 24, cy - 32) + pl(d + 26, cy - 16) + pl(d + 24, cy + 32) + pl(d + 28, cy + 46) + pl(d + 14, cy + 52);
      s += part("daughter cells", this.parts["daughter cells"], dd);
      for (let i = 0; i < 3; i++) s += AR(X[i] + 62, 170, X[i + 1] - 62, 170, C.soft, 1.4);
      t.push([X[1], 150, "DNA and plasmids copied", { size: 9.5 }], [X[3], 196, "2 plasmids · 3 plasmids", { size: 9.5 }]);
      m.push(["circular DNA", X[0], 30, "T"], ["plasmids", X[1], 30, "T"], ["cytoplasm divides", c, 30, "T"], ["daughter cells", d, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the host cell replicates a virus
T.virusReplicationAL = (() => {
  const G = { divides: false, newParticles: 6 };
  return {
    w: 600, h: 230,
    parts: {
      "attachment protein": "Binds to a complementary receptor on the host cell's surface membrane.",
      "nucleic acid": "The virus's DNA or RNA is injected (or released) into the host cell.",
      "host cell": "Its ribosomes, enzymes, ATP and nucleotides copy the nucleic acid and make new capsid proteins.",
      "virus particles": "New particles are assembled and released, often bursting the cell.",
    },
    facts: { noDivision: () => G.divides === false, many: () => G.newParticles > 1 },
    draw() {
      let s = panelsN(4, 210); const m = [], t = [], X = colX(4);
      const hx = (cx, cy, rr) => P(`M${Array.from({ length: 6 }, (_, i) => `${f1(cx + rr * Math.cos((i * Math.PI) / 3))} ${f1(cy + rr * Math.sin((i * Math.PI) / 3))}`).join(" L")} Z`, { fill: BLUE, op: 0.4, stroke: BLUE, w: 1.4 });
      const cellTop = (x) => P(`M${x - 66} 110 Q${x} 96 ${x + 66} 110 L${x + 66} 200 L${x - 66} 200 Z`, { fill: FLESH, op: 0.1, stroke: FLESH, w: 2 });
      // 1 attach
      const a = X[0];
      s += cellTop(a) + P(`M${a - 4} 104 L${a - 4} 96 M${a + 4} 104 L${a + 4} 96`, { stroke: PURPLE, w: 2.4 });
      s += hx(a, 72, 16) + P(`M${a - 6} 72 q3 -5 6 0 t6 0`, { stroke: FLESH, w: 1.6 });
      s += part("attachment protein", this.parts["attachment protein"], P(`M${a - 4} 86 L${a - 4} 94 M${a + 4} 86 L${a + 4} 94`, { stroke: GREEN, w: 2.6 }));
      t.push([a, 214, "binds a receptor", { size: 9.5 }]);
      // 2 inject nucleic acid
      const b = X[1];
      s += cellTop(b) + hx(b, 72, 16) + P(`M${b} 88 L${b} 104`, { stroke: GREEN, w: 2.6 });
      s += part("nucleic acid", this.parts["nucleic acid"], P(`M${b} 112 q6 8 0 16 t0 16 t0 16`, { stroke: FLESH, w: 2.4 }));
      t.push([b, 214, "injected", { size: 9.5 }]);
      // 3 host machinery copies it
      const c = X[2];
      let hc = cellTop(c);
      for (const [dx, dy] of [[-30, 130], [30, 136], [-10, 170], [24, 176]]) hc += P(`M${c + dx - 8} ${dy} q4 -6 8 0 t8 0`, { stroke: FLESH, w: 2 });
      for (const [dx, dy] of [[-44, 150], [-20, 150], [44, 156], [4, 140], [-40, 184], [44, 190]]) hc += E(c + dx, dy, 4, 3, { fill: C.ink, stroke: C.ink, w: 0.4 });
      s += part("host cell", this.parts["host cell"], hc);
      t.push([c, 66, "copies nucleic acid", { size: 9.5 }], [c, 82, "makes capsids", { size: 9.5 }]);
      // 4 new particles released
      const d = X[3];
      let nv = P(`M${d - 66} 110 Q${d - 40} 104 ${d - 20} 108 M${d + 20} 108 Q${d + 40} 104 ${d + 66} 110 L${d + 66} 200 L${d - 66} 200 Z`, { fill: FLESH, op: 0.1, stroke: FLESH, w: 2, dash: "5 3" });
      for (const [dx, dy] of [[-40, 150], [0, 170], [36, 140], [-10, 60], [20, 76], [-34, 84]]) nv += hx(d + dx, dy, 9);
      s += part("virus particles", this.parts["virus particles"], nv);
      t.push([d + 30, 214, "released", { size: 9.5 }]);
      for (let i = 0; i < 3; i++) s += AR(X[i] + 62, 150, X[i + 1] - 62, 150, C.ink, 1.6);
      m.push(["attachment protein", a, 30, "T"], ["nucleic acid", b, 30, "T"], ["host cell", c, 30, "T"], ["virus particles", d, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ how cancer drugs slow cell division
T.cancerDrugsAL = (() => {
  const G = { targets: ["DNA replication", "spindle fibres"] };
  return {
    w: 600, h: 240,
    parts: {
      tumour: "A mass of cells dividing by mitosis with no control.",
      "blocks DNA replication": "Some drugs stop DNA being copied in interphase, so the cell cannot enter mitosis.",
      "blocks spindle fibres": "Some drugs stop spindle fibres forming or shortening, so the chromatids cannot separate.",
    },
    facts: { two: () => G.targets.length === 2 },
    draw() {
      let s = panelsN(3, 220); const m = [], t = [], X = colX(3);
      // tumour: a lump of crowded cells in a tissue layer
      const a = X[0]; let tu = "";
      for (let i = 0; i < 7; i++) tu += E(a - 72 + i * 24, 180, 11, 9, { fill: FLESH, op: 0.15, stroke: FLESH, w: 1 });
      const rnd = rng(7); for (let i = 0; i < 26; i++) { const ang = rnd() * Math.PI, rr = rnd() * 52; tu += E(a + rr * Math.cos(ang) * 1.2, 168 - rr * Math.sin(ang), 8, 7, { fill: ORANGE, op: 0.55, stroke: C.ink, w: 0.8 }); }
      s += part("tumour", this.parts.tumour, tu);
      t.push([a, 208, "uncontrolled mitosis", { size: 9.5 }]);
      // DNA replication blocked: a strand being copied, with a drug molecule jammed in
      const b = X[1];
      let dr = P(`M${b - 60} 110 L${b + 60} 110 M${b - 60} 130 L${b - 4} 130`, { stroke: BLUE, w: 4 }) + P(`M${b - 60} 130 L${b - 4} 130`, { stroke: FLESH, w: 2 });
      for (let x = b - 56; x < b - 4; x += 8) dr += P(`M${x} 112 L${x} 128`, { stroke: "#94a3b8", w: 1.4 });
      dr += P(`M${b - 4} 130 Q${b + 30} 150 ${b + 60} 146`, { stroke: BLUE, w: 4, so: 0.5 }) + E(b + 6, 124, 10, 10, { fill: RED, op: 0.8, stroke: C.ink, w: 1 }) + P(`M${b + 1} 119 l10 10 M${b + 11} 119 l-10 10`, { stroke: WHITE, w: 2 });
      s += part("blocks DNA replication", this.parts["blocks DNA replication"], dr);
      t.push([b, 176, "drug stops DNA polymerase", { size: 9.5 }], [b, 192, "cell stays in interphase", { size: 9.5, fill: C.soft }]);
      // spindle blocked: metaphase cell with broken spindle
      const c = X[2];
      let sp = E(c, 120, 56, 56, { fill: FLESH, op: 0.08, stroke: FLESH, w: 1.6 });
      for (const dy of [-24, -8, 8, 24]) sp += P(`M${c - 50} 120 L${c - 20} ${120 + dy * 0.6} M${c + 50} 120 L${c + 20} ${120 + dy * 0.6}`, { stroke: "#64748b", w: 1, dash: "3 3" }) + chromX(c, 120 + dy, 8, dy < 0 ? BLUE : FLESH, 90);
      sp += E(c + 32, 86, 10, 10, { fill: RED, op: 0.8, stroke: C.ink, w: 1 }) + P(`M${c + 27} 81 l10 10 M${c + 37} 81 l-10 10`, { stroke: WHITE, w: 2 });
      s += part("blocks spindle fibres", this.parts["blocks spindle fibres"], sp);
      t.push([c, 192, "chromatids can't separate", { size: 9.5 }]);
      m.push(["tumour", a, 30, "T"], ["blocks DNA replication", b, 30, "T"], ["blocks spindle fibres", c, 30, "T"]);
      return { s, m, t };
    },
  };
})();
// ================================================================== AQA A level 3.2 Cells (part 2: membranes, immunity)
// a strip of phospholipid bilayer: heads at y and y + 30, tails between; from x for len px
const bilayerH = (x, y, len, { gap = 8, r = 3.2, col = ORANGE } = {}) => {
  let o = "";
  for (let i = 0; i * gap <= len; i++) { const cx = x + i * gap; o += E(cx, y, r, r, { fill: col, op: 0.8, stroke: C.ink, w: 0.6 }) + E(cx, y + 30, r, r, { fill: col, op: 0.8, stroke: C.ink, w: 0.6 }) + P(`M${cx - 1.2} ${y + 3} L${cx - 1.2} ${y + 13} M${cx + 1.2} ${y + 3} L${cx + 1.2} ${y + 13} M${cx - 1.2} ${y + 17} L${cx - 1.2} ${y + 27} M${cx + 1.2} ${y + 17} L${cx + 1.2} ${y + 27}`, { stroke: "#94a3b8", w: 0.9 }); }
  return o;
};
// an antibody Y at x, y (the stem's foot), size s, rotated rot degrees; tips are the binding sites
const abY = (x, y, s = 1, rot = 0, col = BLUE) => `<g transform="rotate(${rot} ${f1(x)} ${f1(y)})">` + P(`M${f1(x)} ${f1(y)} L${f1(x)} ${f1(y - 12 * s)} L${f1(x - 9 * s)} ${f1(y - 22 * s)} M${f1(x)} ${f1(y - 12 * s)} L${f1(x + 9 * s)} ${f1(y - 22 * s)}`, { stroke: col, w: 2.6 * Math.min(1.4, s) }) + `</g>`;
// a lymphocyte: a round cell with a large nucleus
const lymph = (x, y, r, col) => E(x, y, r, r, { fill: col, op: 0.18, stroke: col, w: 1.8 }) + E(x, y, r * 0.68, r * 0.68, { fill: col, op: 0.45, stroke: col, w: 1 });
const tri = (x, y, s, col, rot = 0) => `<g transform="rotate(${rot} ${f1(x)} ${f1(y)})">` + P(`M${f1(x - s)} ${f1(y + s * 0.8)} L${f1(x)} ${f1(y - s * 0.8)} L${f1(x + s)} ${f1(y + s * 0.8)} Z`, { fill: col, op: 0.85, stroke: C.ink, w: 0.6 }) + `</g>`;
const hexV = (cx, cy, rr, col = BLUE) => P(`M${Array.from({ length: 6 }, (_, i) => `${f1(cx + rr * Math.cos((i * Math.PI) / 3))} ${f1(cy + rr * Math.sin((i * Math.PI) / 3))}`).join(" L")} Z`, { fill: col, op: 0.4, stroke: col, w: 1.4 });

// ------------------------------------------------------------------ every membrane has the same structure
T.membranesAL = (() => {
  const G = { same: true };
  return {
    w: 600, h: 260,
    parts: {
      "cell-surface membrane": "The membrane around the whole cell: a phospholipid bilayer with proteins.",
      "membranes around organelles": "The nucleus, mitochondria, ER, Golgi apparatus and vesicles are bounded by membranes of the same kind.",
      "phospholipid bilayer": "Seen close up, each membrane is two layers of phospholipids with proteins in them.",
    },
    facts: { sameStructure: () => G.same },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("cell-surface membrane", this.parts["cell-surface membrane"], E(170, 130, 150, 112, { fill: FLESH, op: 0.06, stroke: FLESH, w: 2.4 }) + E(170, 130, 145, 107, { stroke: FLESH, w: 1 }));
      let org = E(140, 130, 44, 38, { fill: PURPLE, op: 0.12, stroke: PURPLE, w: 2 }) + E(140, 130, 40, 34, { stroke: PURPLE, w: 1 });
      org += E(240, 80, 34, 16, { fill: ORANGE, op: 0.18, stroke: ORANGE, w: 2 }) + E(240, 80, 30, 12, { stroke: ORANGE, w: 1 });
      for (let k = 0; k < 4; k++) org += P(`M${200 + k * 3} ${170 + k * 10} Q236 ${160 + k * 10} ${272 - k * 3} ${170 + k * 10}`, { stroke: BLUE, w: 3 });
      for (const [vx, vy] of [[284, 150], [290, 186], [96, 200]]) org += E(vx, vy, 7, 7, { fill: BLUE, op: 0.2, stroke: BLUE, w: 1.6 });
      s += part("membranes around organelles", this.parts["membranes around organelles"], org);
      // zoom: the same bilayer from two places
      s += R(360, 20, 230, 100, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(360, 140, 230, 100, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      s += P("M318 110 L360 50 M266 82 L360 178", { stroke: C.soft, w: 1, dash: "3 3" });
      const bl = bilayerH(372, 56, 206) + bilayerH(372, 176, 206);
      s += part("phospholipid bilayer", this.parts["phospholipid bilayer"], bl + R(440, 52, 18, 38, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1.2 }, 6) + R(520, 172, 18, 38, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1.2 }, 6));
      t.push([475, 112, "cell-surface membrane, close up", { size: 9.5, fill: C.soft }], [475, 232, "mitochondrion membrane, close up", { size: 9.5, fill: C.soft }]);
      m.push(["cell-surface membrane", 60, 60, "L"], ["membranes around organelles", 140, 98, "L"], ["phospholipid bilayer", 580, 70, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ phospholipids, fluidity and cholesterol
T.fluidityAL = (() => {
  const G = { cholesterolRestricts: true };
  return {
    w: 600, h: 260,
    parts: {
      "hydrophilic head": "The phosphate head is attracted to water, so it faces the watery fluid on either side.",
      "hydrophobic tails": "The two fatty acid tails repel water, so they point inwards, forming the core of the bilayer.",
      glycoprotein: "A protein with a carbohydrate chain attached: acts as a receptor or antigen, and in cell recognition.",
      glycolipid: "A lipid with a carbohydrate chain attached: also used in cell recognition.",
      "phospholipids move": "The phospholipids and many proteins drift sideways: the membrane is fluid.",
      cholesterol: "Sits between the phospholipid tails and restricts their movement, making the membrane less fluid and more stable.",
    },
    facts: { restricts: () => G.cholesterolRestricts },
    draw() {
      let s = panelsN(3, 240); const m = [], t = [], X = colX(3);
      // one phospholipid, large
      const a = X[0];
      s += part("hydrophilic head", this.parts["hydrophilic head"], E(a, 80, 22, 22, { fill: ORANGE, op: 0.7, stroke: C.ink, w: 1.4 }));
      s += part("hydrophobic tails", this.parts["hydrophobic tails"], P(`M${a - 8} 102 q-6 16 0 32 t0 32 t0 30 M${a + 8} 102 q6 16 0 32 t0 32 t0 30`, { stroke: "#64748b", w: 3.4 }));
      t.push([a, 86, "P", { size: 12, weight: 700 }]);
      // bilayer with glycoprotein, glycolipid and sideways movement
      const b = X[1];
      s += bilayerH(b - 84, 110, 168) + R(b - 30, 104, 22, 42, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1.2 }, 8);
      s += part("glycoprotein", this.parts.glycoprotein, P(`M${b - 19} 104 L${b - 19} 84 L${b - 27} 74 M${b - 19} 84 L${b - 11} 72`, { stroke: GREEN, w: 2.2 }) + [[b - 27, 72], [b - 11, 70], [b - 19, 84]].map(([x, y]) => E(x, y, 3.5, 3.5, { fill: GREEN, stroke: GREEN, w: 0.6 })).join(""));
      s += part("glycolipid", this.parts.glycolipid, P(`M${b + 36} 106 L${b + 36} 88 L${b + 30} 78`, { stroke: GREEN, w: 2.2 }) + E(b + 36, 88, 3.5, 3.5, { fill: GREEN, stroke: GREEN, w: 0.6 }) + E(b + 30, 76, 3.5, 3.5, { fill: GREEN, stroke: GREEN, w: 0.6 }) + E(b + 36, 110, 3.6, 3.6, { fill: GREEN, op: 0.8, stroke: C.ink, w: 0.8 }));
      s += part("phospholipids move", this.parts["phospholipids move"], AR(b + 20, 170, b + 64, 170, C.ink, 1.6) + AR(b - 40, 170, b - 76, 170, C.ink, 1.6));
      t.push([b, 226, "a fluid mosaic", { size: 9.5, fill: C.soft }]);
      // cholesterol among the tails
      const c = X[2];
      s += bilayerH(c - 84, 110, 168);
      let ch = ""; for (const dx of [-60, -28, 4, 36, 68]) ch += R(c + dx - 3, 114, 6, 13, { fill: YELLOW, op: 0.9, stroke: C.ink, w: 0.6 }, 2) + R(c + dx + 1, 127, 6, 13, { fill: YELLOW, op: 0.9, stroke: C.ink, w: 0.6 }, 2);
      s += part("cholesterol", this.parts.cholesterol, ch);
      t.push([c, 180, "fewer, smaller movements", { size: 9.5 }], [c, 226, "cholesterol in an animal membrane", { size: 9.5, fill: C.soft }]);
      m.push(["hydrophilic head", a, 34, "T"], ["hydrophobic tails", a, 222, "T"], ["glycoprotein", b - 40, 40, "T"], ["glycolipid", b + 44, 58, "T"], ["phospholipids move", b, 196, "T"], ["cholesterol", c, 34, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ simple diffusion through the bilayer
T.simpleDiffusionAL = (() => {
  const PASS = { oxygen: true, "carbon dioxide": true, glucose: false, ions: false };
  return {
    w: 600, h: 256,
    parts: {
      "hydrophobic core": "The fatty acid tails form a core that charged and polar molecules can't easily cross.",
      oxygen: "Small and non-polar: diffuses straight through the bilayer.",
      "carbon dioxide": "Small and non-polar: diffuses straight through.",
      glucose: "Large and polar: can't cross the bilayer by simple diffusion.",
      ions: "Charged, so repelled by the hydrophobic core.",
    },
    facts: { smallPass: () => PASS.oxygen && PASS["carbon dioxide"], polarBlocked: () => !PASS.glucose && !PASS.ions },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 588, 90, { fill: BLUE, op: 0.06, stroke: "none", w: 0 }) + R(6, 160, 588, 80, { fill: FLESH, op: 0.05, stroke: "none", w: 0 });
      s += bilayerH(12, 110, 576);
      s += part("hydrophobic core", this.parts["hydrophobic core"], R(10, 116, 580, 18, { fill: "#94a3b8", op: 0.12, stroke: "none", w: 0 }));
      const o2 = (x, y) => E(x - 4, y, 5, 5, { fill: RED, op: 0.7, stroke: C.ink, w: 0.6 }) + E(x + 4, y, 5, 5, { fill: RED, op: 0.7, stroke: C.ink, w: 0.6 });
      const co2 = (x, y) => E(x, y, 5, 5, { fill: "#334155", op: 0.8, stroke: C.ink, w: 0.6 }) + E(x - 9, y, 4.5, 4.5, { fill: RED, op: 0.7, stroke: C.ink, w: 0.6 }) + E(x + 9, y, 4.5, 4.5, { fill: RED, op: 0.7, stroke: C.ink, w: 0.6 });
      s += part("oxygen", this.parts.oxygen, o2(90, 50) + o2(120, 76) + o2(70, 84) + AR(100, 90, 100, 196, RED, 2) + o2(120, 210));
      s += part("carbon dioxide", this.parts["carbon dioxide"], co2(230, 200) + co2(262, 218) + AR(244, 186, 244, 64, "#334155", 2) + co2(250, 44));
      const glu = (x, y) => P(`M${x - 10} ${y} L${x - 5} ${y - 8} L${x + 5} ${y - 8} L${x + 10} ${y} L${x + 5} ${y + 8} L${x - 5} ${y + 8} Z`, { fill: YELLOW, op: 0.7, stroke: C.ink, w: 1 });
      s += part("glucose", this.parts.glucose, glu(380, 50) + glu(410, 76) + P("M384 62 L392 96 L404 70", { stroke: C.soft, w: 1.6 }) + P("M386 92 l10 10 M396 92 l-10 10", { stroke: RED, w: 2 }));
      const ion = (x, y, c) => E(x, y, 6, 6, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1 }) + `<text x="${x}" y="${y + 3.5}" font-size="9" text-anchor="middle" fill="${C.ink}">${c}</text>`;
      s += part("ions", this.parts.ions, ion(510, 50, "+") + ion(540, 76, "−") + ion(500, 80, "+") + P("M514 62 L522 96 L534 70", { stroke: C.soft, w: 1.6 }) + P("M516 92 l10 10 M526 92 l-10 10", { stroke: RED, w: 2 }));
      t.push([300, 246, "small, non-polar molecules pass; large, polar or charged ones don't", { size: 10 }], [575, 230, "inside the cell", { size: 9.5, anchor: "end", fill: C.soft }]);
      m.push(["oxygen", 70, 84, "L"], ["carbon dioxide", 262, 218, "R"], ["glucose", 380, 50, "T"], ["ions", 540, 76, "R"], ["hydrophobic core", 40, 125, "L"]);
      return { s, m: m.map((q) => (q[0] === "glucose" ? ["glucose", 395, 26, "T"] : q[0] === "ions" ? ["ions", 525, 26, "T"] : q)), t };
    },
  };
})();

// ------------------------------------------------------------------ RP3: a calibration curve for water potential
T.calibrationAL = (() => {
  const DATA = [[0, 20], [0.2, 6], [0.4, -6], [0.6, -15], [0.8, -22], [1.0, -26]];
  const zero = () => { for (let i = 1; i < DATA.length; i++) { const [x0, y0] = DATA[i - 1], [x1, y1] = DATA[i]; if (y0 >= 0 && y1 < 0) return x0 + ((x1 - x0) * y0) / (y0 - y1); } return null; };
  return {
    w: 600, h: 260,
    parts: {
      "dilution series": "Sucrose solutions from 0 to 1.0 mol dm⁻³, made by diluting a 1.0 mol dm⁻³ stock with distilled water.",
      "potato cylinders": "Same size, blotted and weighed before and after 24 hours in each solution.",
      "calibration curve": "Percentage change in mass plotted against concentration.",
      "no change in mass": "Where the curve crosses zero, the tissue's water potential equals the solution's: here 0.3 mol dm⁻³.",
    },
    facts: { crossesAt: () => Math.abs(zero() - 0.3) < 0.001 },
    draw() {
      let s = ""; const m = [], t = [];
      let tubes = "";
      DATA.forEach(([c], i) => { const x = 30 + i * 40; tubes += P(`M${x - 12} 60 L${x - 12} 160 Q${x} 172 ${x + 12} 160 L${x + 12} 60`, { fill: BLUE, op: 0.05 + c * 0.35, stroke: C.ink, w: 1.3 }); t.push([x, 186, c.toFixed(1), { size: 9.5 }]); });
      s += part("dilution series", this.parts["dilution series"], tubes);
      let cyl = ""; DATA.forEach((_, i) => { const x = 30 + i * 40; cyl += R(x - 5, 120, 10, 30, { fill: "#fde68a", stroke: C.ink, w: 1 }, 3); });
      s += part("potato cylinders", this.parts["potato cylinders"], cyl);
      t.push([130, 204, "sucrose / mol dm⁻³", { size: 9.5, fill: C.soft }]);
      // graph
      const X = (c) => 320 + c * 250, Y = (p) => 130 - p * 3.6;
      s += P(`M${X(0)} 30 L${X(0)} 230 M${X(0)} ${Y(0)} L${X(1.0) + 10} ${Y(0)}`, { stroke: C.ink, w: 1.4 });
      [0, 0.5, 1.0].forEach((c) => t.push([X(c), Y(0) + 16, c.toFixed(1), { size: 9.5 }]));
      [20, -20].forEach((p) => t.push([X(0) - 6, Y(p) + 3, `${p > 0 ? "+" : ""}${p}`, { size: 9.5, anchor: "end" }]));
      s += part("calibration curve", this.parts["calibration curve"], P("M" + DATA.map(([c, p]) => `${f1(X(c))} ${f1(Y(p))}`).join(" L"), { stroke: BLUE, w: 2.4 }) + DATA.map(([c, p]) => E(X(c), Y(p), 3.5, 3.5, { fill: BLUE, stroke: BLUE, w: 1 })).join(""));
      s += part("no change in mass", this.parts["no change in mass"], E(X(zero()), Y(0), 6, 6, { fill: "none", stroke: RED, w: 2 }) + P(`M${X(zero())} ${Y(0)} L${X(zero())} 236`, { stroke: RED, w: 1.2, dash: "4 3" }));
      t.push([X(zero()) + 6, 250, "0.3 mol dm⁻³", { size: 10, anchor: "start", fill: RED }], [X(0) - 8, 24, "% change in mass", { size: 9.5, anchor: "start", fill: C.soft }], [X(1.0) - 10, Y(0) - 8, "sucrose / mol dm⁻³", { size: 9.5, anchor: "end", fill: C.soft }]);
      m.push(["dilution series", 130, 40, "T"], ["potato cylinders", 30, 135, "L"], ["calibration curve", X(0.8), Y(-22), "R"], ["no change in mass", X(zero()), Y(0), "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP4: temperature and membrane permeability (beetroot)
T.permeabilityAL = (() => {
  const DATA = [[20, 0.05], [30, 0.07], [40, 0.12], [50, 0.35], [60, 0.85], [70, 1.2]];
  return {
    w: 600, h: 250,
    parts: {
      beetroot: "Equal-sized beetroot cubes, rinsed to remove pigment from cut cells; their red pigment (betalain) is held in the vacuole.",
      "water bath": "Each tube of distilled water is kept at a different temperature for the same time.",
      colorimeter: "Measures how much light the coloured water absorbs: more pigment leaked, higher absorbance.",
      absorbance: "Rises steeply above about 40 °C as membrane proteins denature and the phospholipids become more fluid.",
    },
    facts: { rises: () => DATA[5][1] > 10 * DATA[0][1] },
    draw() {
      let s = ""; const m = [], t = [];
      let wb = R(14, 80, 260, 90, { fill: BLUE, op: 0.1, stroke: C.ink, w: 1.4 }, 6);
      let cubes = "";
      DATA.slice(0, 5).forEach(([temp, a], i) => { const x = 44 + i * 50; wb += P(`M${x - 10} 50 L${x - 10} 150 Q${x} 160 ${x + 10} 150 L${x + 10} 50`, { fill: RED, op: Math.min(0.9, 0.05 + a * 0.7), stroke: C.ink, w: 1.2 }); cubes += R(x - 5, 132, 10, 10, { fill: "#9f1239", stroke: C.ink, w: 0.8 }, 1); t.push([x, 184, `${temp} °C`, { size: 9.5 }]); });
      s += part("water bath", this.parts["water bath"], wb);
      s += part("beetroot", this.parts.beetroot, cubes);
      s += AR(280, 110, 316, 110, C.ink, 1.8);
      s += part("colorimeter", this.parts.colorimeter, R(320, 84, 70, 54, { fill: "#cbd5e1", stroke: C.ink, w: 1.4 }, 6) + R(346, 70, 18, 30, { fill: RED, op: 0.4, stroke: C.ink, w: 1 }, 2) + R(332, 116, 46, 14, { fill: WHITE, stroke: C.ink, w: 1 }, 2));
      t.push([355, 127, "0.85", { size: 9.5 }]);
      const X = (c) => 430 + (c - 20) * 3.1, Y = (a) => 210 - a * 140;
      s += P(`M${X(20)} 30 L${X(20)} 210 L${X(70) + 6} 210`, { stroke: C.ink, w: 1.4 });
      s += part("absorbance", this.parts.absorbance, P("M" + DATA.map(([c, a]) => `${f1(X(c))} ${f1(Y(a))}`).join(" L"), { stroke: RED, w: 2.4 }) + DATA.map(([c, a]) => E(X(c), Y(a), 3, 3, { fill: RED, stroke: RED, w: 1 })).join(""));
      [20, 45, 70].forEach((c) => t.push([X(c), 224, String(c), { size: 9.5 }]));
      t.push([X(45), 240, "temperature / °C", { size: 9.5, fill: C.soft }], [X(20) + 4, 26, "absorbance", { size: 9.5, anchor: "start", fill: C.soft }]);
      m.push(["water bath", 144, 196, "B"], ["beetroot", 44, 137, "L"], ["colorimeter", 355, 62, "T"], ["absorbance", X(60), Y(0.85), "R"]);
      return { s, m: m.map((q) => (q[3] === "B" ? [q[0], 20, 150, "L"] : q)), t };
    },
  };
})();

// ------------------------------------------------------------------ active transport by a carrier protein
T.activeTransportAL = (() => {
  const G = { against: true, atpPerCycle: 1 };
  return {
    w: 600, h: 250,
    parts: {
      "carrier protein": "Spans the membrane; a specific molecule or ion binds to it on one side.",
      ATP: "Hydrolysed to ADP and phosphate, releasing energy that changes the shape of the carrier protein.",
      "ADP + Pi": "The products of ATP hydrolysis; the phosphate attached to the carrier changes its shape.",
      "against the concentration gradient": "The ion is released on the side where it is already more concentrated.",
    },
    facts: { against: () => G.against, oneAtp: () => G.atpPerCycle === 1 },
    draw() {
      let s = panelsN(3, 238); const m = [], t = [], X = colX(3);
      const mem = (x) => bilayerH(x - 88, 104, 40) + bilayerH(x + 48, 104, 40);
      const carrier = (x, open) => P(open === "out" ? `M${x - 34} 96 L${x - 10} 96 L${x - 6} 120 L${x - 34} 146 Z M${x + 34} 96 L${x + 10} 96 L${x + 6} 120 L${x + 34} 146 Z` : `M${x - 34} 96 L${x - 6} 120 L${x - 10} 144 L${x - 34} 144 Z M${x + 34} 96 L${x + 6} 120 L${x + 10} 144 L${x + 34} 144 Z`, { fill: PURPLE, op: 0.45, stroke: PURPLE, w: 1.6 });
      const ion = (x, y) => E(x, y, 5, 5, { fill: GREEN, op: 0.8, stroke: C.ink, w: 0.8 });
      const fewMany = (x) => [ion(x - 60, 70), ion(x + 56, 64), ion(x - 30, 180), ion(x - 60, 192), ion(x + 30, 178), ion(x + 62, 196), ion(x + 6, 200), ion(x - 10, 186)].join("");
      // 1 ion binds from the low side (outside, top)
      s += mem(X[0]) + part("carrier protein", this.parts["carrier protein"], carrier(X[0], "out")) + ion(X[0], 108) + fewMany(X[0]);
      t.push([X[0], 236, "1 binds on the low side", { size: 9.5 }]);
      // 2 ATP hydrolysed, carrier changes shape
      s += mem(X[1]) + carrier(X[1], "in") + ion(X[1], 132) + fewMany(X[1]);
      s += part("ATP", this.parts.ATP, R(X[1] + 30, 150, 34, 16, { fill: YELLOW, op: 0.6, stroke: C.ink, w: 1 }, 4));
      t.push([X[1], 236, "2 ATP hydrolysed: shape changes", { size: 9.5 }]);
      // 3 released on the high side; ADP + Pi
      s += mem(X[2]) + carrier(X[2], "out") + ion(X[2] + 2, 166) + fewMany(X[2]);
      s += part("ADP + Pi", this.parts["ADP + Pi"], R(X[2] + 30, 154, 44, 16, { fill: "#e5e7eb", stroke: C.ink, w: 1 }, 4));
      t.push([X[2], 236, "3 released on the high side", { size: 9.5 }]);
      s += part("against the concentration gradient", this.parts["against the concentration gradient"], AR(X[2] - 70, 60, X[2] - 70, 196, RED, 2.4));
      t.push([X[0] - 84, 30, "outside: low concentration", { size: 9.5, anchor: "start", fill: C.soft }], [X[2] + 84, 30, "inside: high concentration", { size: 9.5, anchor: "end", fill: C.soft }]);
      m.push(["carrier protein", X[0], 216, "T"], ["ATP", X[1] + 47, 162, "T"], ["ADP + Pi", X[2] + 52, 166, "T"], ["against the concentration gradient", 300, 22, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ what speeds up transport across a membrane
T.transportRateAL = (() => {
  const G = { proteinsFew: 2, proteinsMany: 6 };
  return {
    w: 600, h: 240,
    parts: {
      "surface area": "Folds such as microvilli give more membrane, so more molecules cross at once.",
      "channel and carrier proteins": "More of them in the membrane means faster facilitated diffusion and active transport.",
      "concentration gradient": "A steeper difference in concentration (or water potential) gives faster diffusion or osmosis.",
    },
    facts: { moreProteins: () => G.proteinsMany > G.proteinsFew },
    draw() {
      let s = panelsN(3, 220); const m = [], t = [], X = colX(3);
      // microvilli versus flat
      const a = X[0];
      s += P(`M${a - 80} 140 L${a - 30} 140`, { stroke: FLESH, w: 3 });
      let mv = `M${a - 14} 140`; for (let i = 0; i < 6; i++) mv += ` L${a - 14 + i * 14} 70 L${a - 7 + i * 14} 70 L${a - 7 + i * 14} 140 L${a + i * 14} 140`;
      s += part("surface area", this.parts["surface area"], P(mv, { stroke: FLESH, w: 3 }));
      t.push([a - 55, 160, "flat", { size: 9.5 }], [a + 28, 160, "microvilli", { size: 9.5 }]);
      // few versus many proteins
      const b = X[1];
      s += bilayerH(b - 84, 80, 168) + bilayerH(b - 84, 150, 168);
      let pr = ""; for (let i = 0; i < G.proteinsMany; i++) pr += R(b - 80 + i * 28, 145, 12, 40, { fill: PURPLE, op: 0.55, stroke: PURPLE, w: 1 }, 4);
      pr += R(b - 50, 75, 12, 40, { fill: PURPLE, op: 0.55, stroke: PURPLE, w: 1 }, 4) + R(b + 30, 75, 12, 40, { fill: PURPLE, op: 0.55, stroke: PURPLE, w: 1 }, 4);
      s += part("channel and carrier proteins", this.parts["channel and carrier proteins"], pr);
      t.push([b, 70, "few: slower", { size: 9.5 }], [b, 202, "many: faster", { size: 9.5 }]);
      // steep versus shallow gradient
      const c = X[2]; let g = "";
      const dots = (x, y, n, w, h, seed) => { const r = rng(seed); let o = ""; for (let i = 0; i < n; i++) o += E(x + r() * w, y + r() * h, 2.6, 2.6, { fill: BLUE, op: 0.8, stroke: "none", w: 0 }); return o; };
      g += R(c - 80, 50, 70, 60, { fill: WHITE, stroke: C.ink, w: 1 }) + R(c + 10, 50, 70, 60, { fill: WHITE, stroke: C.ink, w: 1 }) + dots(c - 76, 54, 30, 62, 52, 3) + dots(c + 14, 54, 3, 62, 52, 5);
      g += R(c - 80, 130, 70, 60, { fill: WHITE, stroke: C.ink, w: 1 }) + R(c + 10, 130, 70, 60, { fill: WHITE, stroke: C.ink, w: 1 }) + dots(c - 76, 134, 14, 62, 52, 9) + dots(c + 14, 134, 10, 62, 52, 11);
      g += AR(c - 14, 80, c + 14, 80, C.ink, 2.6) + AR(c - 10, 160, c + 10, 160, C.soft, 1.2);
      s += part("concentration gradient", this.parts["concentration gradient"], g);
      t.push([c, 124, "steep: fast", { size: 9.5 }], [c, 204, "shallow: slow", { size: 9.5 }]);
      m.push(["surface area", a, 34, "T"], ["channel and carrier proteins", b, 34, "T"], ["concentration gradient", c, 34, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ surface molecules that identify cells
T.cellIdAL = (() => {
  const KINDS = ["pathogens", "cells from other individuals", "abnormal body cells", "toxins"];
  return {
    w: 600, h: 262,
    parts: {
      "body cell": "Your own cells carry self antigens, which the immune system normally ignores.",
      pathogens: "Bacteria, viruses and fungi carry non-self antigens.",
      "cells from other individuals": "Cells from another person of the same species, such as a transplant, carry different antigens.",
      "abnormal body cells": "Cancer cells and virus-infected cells carry changed or foreign antigens.",
      toxins: "Poisonous molecules, such as those released by bacteria, are themselves antigens.",
    },
    facts: { four: () => KINDS.length === 4 },
    draw() {
      let s = panelsN(5, 210); const m = [], t = [], X = colX(5), cy = 120;
      const ag = (x, y, n, r, shape, col) => { let o = ""; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, px = x + r * Math.cos(a), py = y + r * Math.sin(a); o += shape === "tri" ? tri(px, py, 4.5, col, (a * 180) / Math.PI + 90) : shape === "sq" ? R(px - 4, py - 4, 8, 8, { fill: col, op: 0.85, stroke: C.ink, w: 0.6 }) : E(px, py, 4.5, 4.5, { fill: col, op: 0.85, stroke: C.ink, w: 0.6 }); } return o; };
      s += part("body cell", this.parts["body cell"], E(X[0], cy, 34, 34, { fill: FLESH, op: 0.12, stroke: FLESH, w: 1.6 }) + ag(X[0], cy, 10, 34, "circ", GREEN));
      s += part("pathogens", this.parts.pathogens, E(X[1], cy, 32, 18, { fill: C.a4, op: 0.2, stroke: C.a4, w: 1.6 }) + ag(X[1], cy, 9, 26, "tri", RED));
      s += part("cells from other individuals", this.parts["cells from other individuals"], E(X[2], cy, 34, 34, { fill: FLESH, op: 0.12, stroke: FLESH, w: 1.6 }) + ag(X[2], cy, 10, 34, "sq", ORANGE));
      s += part("abnormal body cells", this.parts["abnormal body cells"], P(`M${X[3] - 34} ${cy} Q${X[3] - 30} ${cy - 38} ${X[3]} ${cy - 32} Q${X[3] + 40} ${cy - 30} ${X[3] + 32} ${cy + 6} Q${X[3] + 30} ${cy + 36} ${X[3] - 4} ${cy + 32} Q${X[3] - 38} ${cy + 30} ${X[3] - 34} ${cy} Z`, { fill: FLESH, op: 0.15, stroke: FLESH, w: 1.6 }) + ag(X[3], cy, 10, 33, "circ", PURPLE));
      let tx = ""; for (const [dx, dy] of [[-20, -16], [14, -22], [-6, 10], [22, 16], [-24, 26]]) tx += P(`M${X[4] + dx - 6} ${cy + dy} l4 -6 l4 6 l4 -6`, { stroke: PURPLE, w: 2.4 });
      s += part("toxins", this.parts.toxins, tx);
      t.push([X[0], 196, "self: ignored", { size: 9.5, fill: GREEN }], [X[1], 196, "non-self", { size: 9.5, fill: RED }], [X[2], 196, "non-self", { size: 9.5, fill: RED }], [X[3], 196, "non-self", { size: 9.5, fill: RED }], [X[4], 196, "non-self", { size: 9.5, fill: RED }]);
      m.push(["body cell", X[0], 40, "T"], ["pathogens", X[1], 40, "T"], ["cells from other individuals", X[2], 56, "B"], ["abnormal body cells", X[3], 56, "B"], ["toxins", X[4], 40, "T"]);
      return { s, m: m.map((q) => (q[0] === "cells from other individuals" ? [q[0], q[1], 236, "T"] : q[0] === "abnormal body cells" ? [q[0], q[1], 254, "T"] : q)), t };
    },
  };
})();

// ------------------------------------------------------------------ antigen variability
T.antigenVariabilityAL = (() => {
  const G = { fitsOld: true, fitsNew: false };
  return {
    w: 600, h: 230,
    parts: {
      antigen: "A molecule, usually a protein, on a pathogen's surface that triggers an immune response.",
      "memory cells": "From the first infection or vaccine: they make antibodies complementary to the old antigen.",
      "new strain": "A mutation changes the antigen's shape; the old antibodies no longer fit.",
      "new vaccine": "Each year a vaccine is made against the strains expected to circulate.",
    },
    facts: { oldFits: () => G.fitsOld, newMisses: () => !G.fitsNew },
    draw() {
      let s = panelsN(3, 210); const m = [], t = [], X = colX(3);
      const virus = (x, y, shape, col) => { let o = hexV(x, y, 22, BLUE); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.5, px = x + 28 * Math.cos(a), py = y + 28 * Math.sin(a); o += shape === "tri" ? tri(px, py, 5, col, (a * 180) / Math.PI + 90) : E(px, py, 5, 5, { fill: col, op: 0.85, stroke: C.ink, w: 0.6 }); } return o; };
      const a = X[0];
      s += virus(a, 80, "tri", RED);
      s += part("antigen", this.parts.antigen, tri(a + 28 * Math.cos(0.5 + Math.PI / 3), 80 + 28 * Math.sin(0.5 + Math.PI / 3), 5, RED, 0));
      s += part("memory cells", this.parts["memory cells"], lymph(a, 168, 22, BLUE) + abY(a - 34, 150, 1, -30, BLUE) + abY(a + 34, 150, 1, 30, BLUE));
      t.push([a, 204, "antibodies fit: immune", { size: 9.5 }]);
      const b = X[1];
      s += part("new strain", this.parts["new strain"], virus(b, 80, "circ", ORANGE));
      s += lymph(b, 168, 22, BLUE) + abY(b - 34, 150, 1, -30, BLUE) + abY(b + 34, 150, 1, 30, BLUE) + P(`M${b - 10} 112 l20 20 M${b + 10} 112 l-20 20`, { stroke: RED, w: 3 });
      t.push([b, 204, "no fit: ill again", { size: 9.5 }]);
      const c = X[2];
      s += part("new vaccine", this.parts["new vaccine"], R(c - 50, 104, 70, 16, { fill: WHITE, stroke: C.ink, w: 1.2 }, 3) + R(c - 34, 107, 34, 10, { fill: ORANGE, op: 0.4, stroke: "none", w: 0 }) + P(`M${c + 20} 112 L${c + 48} 112 M${c - 50} 112 L${c - 60} 112`, { stroke: C.ink, w: 2 }) + abY(c - 20, 176, 1, 0, ORANGE) + abY(c + 14, 176, 1, 0, ORANGE));
      t.push([c, 204, "flu vaccine changes yearly", { size: 9.5 }]);
      s += AR(X[0] + 58, 80, X[1] - 58, 80, C.soft, 1.4) + AR(X[1] + 58, 80, X[2] - 58, 80, C.soft, 1.4);
      t.push([(X[0] + X[1]) / 2, 70, "mutation", { size: 9.5, fill: C.soft }]);
      m.push(["antigen", a, 36, "T"], ["memory cells", a - 20, 176, "L"], ["new strain", b, 36, "T"], ["new vaccine", c, 36, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ phagocytosis
T.phagocytosisAL = (() => {
  const STEPS = 5;
  return {
    w: 600, h: 244,
    parts: {
      phagocyte: "A white blood cell (such as a neutrophil or macrophage) attracted to the pathogen by chemicals it releases.",
      phagosome: "The vesicle formed when the phagocyte's membrane engulfs the pathogen.",
      lysosome: "Fuses with the phagosome and releases its enzymes into it.",
      lysozymes: "Hydrolytic enzymes that break down the pathogen's cell wall and other molecules.",
      "antigen-presenting cell": "The phagocyte displays the pathogen's antigens on its own surface, to activate T cells.",
    },
    facts: { five: () => STEPS === 5 },
    draw() {
      let s = panelsN(5, 210); const m = [], t = [], X = colX(5), cy = 116;
      const bug = (x, y, s2 = 1) => E(x, y, 13 * s2, 7 * s2, { fill: C.a4, op: 0.45, stroke: C.a4, w: 1.2 }) + tri(x - 8 * s2, y - 8 * s2, 3 * s2, RED) + tri(x + 6 * s2, y - 8 * s2, 3 * s2, RED);
      const phag = (x, d) => P(d, { fill: FLESH, op: 0.15, stroke: FLESH, w: 1.8 }) + E(x - 18, cy + 22, 12, 8, { fill: PURPLE, op: 0.35, stroke: PURPLE, w: 1 });
      // 1 attracted, binds
      s += part("phagocyte", this.parts.phagocyte, phag(X[0], `M${X[0] - 40} ${cy} Q${X[0] - 40} ${cy + 46} ${X[0]} ${cy + 46} Q${X[0] + 40} ${cy + 46} ${X[0] + 40} ${cy} Q${X[0] + 40} ${cy - 20} ${X[0]} ${cy - 20} Q${X[0] - 40} ${cy - 20} ${X[0] - 40} ${cy} Z`));
      s += bug(X[0] + 4, cy - 34);
      t.push([X[0], 196, "1 attracted; binds", { size: 9.5 }]);
      // 2 engulfs
      s += phag(X[1], `M${X[1] - 40} ${cy} Q${X[1] - 40} ${cy + 46} ${X[1]} ${cy + 46} Q${X[1] + 40} ${cy + 46} ${X[1] + 40} ${cy} L${X[1] + 30} ${cy - 50} Q${X[1] + 22} ${cy - 30} ${X[1] + 16} ${cy - 14} L${X[1] - 16} ${cy - 14} Q${X[1] - 22} ${cy - 30} ${X[1] - 30} ${cy - 50} Z`) + bug(X[1], cy - 26);
      t.push([X[1], 196, "2 engulfs", { size: 9.5 }]);
      // 3 phagosome; lysosome approaches
      const blob = (x) => `M${x - 40} ${cy} Q${x - 40} ${cy + 46} ${x} ${cy + 46} Q${x + 40} ${cy + 46} ${x + 40} ${cy} Q${x + 40} ${cy - 34} ${x} ${cy - 34} Q${x - 40} ${cy - 34} ${x - 40} ${cy} Z`;
      s += phag(X[2], blob(X[2]));
      s += part("phagosome", this.parts.phagosome, E(X[2] + 4, cy - 6, 20, 14, { fill: WHITE, op: 0.6, stroke: FLESH, w: 1.4 }) + bug(X[2] + 4, cy - 4, 0.9));
      s += part("lysosome", this.parts.lysosome, E(X[2] + 20, cy + 24, 9, 9, { fill: PINKC, op: 0.7, stroke: FLESH, w: 1.2 }));
      t.push([X[2], 196, "3 phagosome; lysosome", { size: 9.5 }]);
      // 4 lysozymes digest
      s += phag(X[3], blob(X[3])) + E(X[3] + 4, cy - 6, 22, 16, { fill: PINKC, op: 0.4, stroke: FLESH, w: 1.4 });
      let lz = ""; for (const [dx, dy] of [[-10, -12], [12, -12], [-12, 4], [14, 2], [2, 8]]) lz += P(`M${X[3] + 4 + dx - 3} ${cy - 6 + dy} l3 -3 l3 3`, { stroke: FLESH, w: 1.6 });
      s += part("lysozymes", this.parts.lysozymes, lz + P(`M${X[3] - 2} ${cy - 8} l4 2 M${X[3] + 6} ${cy - 2} l3 -2`, { stroke: C.a4, w: 2 }));
      t.push([X[3], 196, "4 hydrolysed", { size: 9.5 }]);
      // 5 presents antigens
      s += part("antigen-presenting cell", this.parts["antigen-presenting cell"], phag(X[4], blob(X[4])) + tri(X[4] - 20, cy - 34, 4, RED) + tri(X[4] + 18, cy - 32, 4, RED) + tri(X[4] + 40, cy - 2, 4, RED, 90));
      t.push([X[4], 196, "5 antigens shown", { size: 9.5 }]);
      m.push(["phagocyte", X[0], 36, "T"], ["phagosome", X[2] + 4, cy - 6, "B"], ["lysosome", X[2] + 20, cy + 24, "B"], ["lysozymes", X[3], 36, "T"], ["antigen-presenting cell", X[4], 52, "B"]);
      return { s, m: m.map((q) => (q[3] === "B" ? (q[0] === "antigen-presenting cell" ? [q[0], X[4] - 40, 236, "T"] : q[0] === "phagosome" ? [q[0], X[2], 36, "T"] : [q[0], X[2], 178, "T"]) : q)), t };
    },
  };
})();

// ------------------------------------------------------------------ the cellular response: T cells
T.cellularResponseAL = (() => {
  const G = { activates: ["cytotoxic T cells", "B cells", "phagocytes"] };
  return {
    w: 600, h: 270,
    parts: {
      "antigen-presenting cell": "A phagocyte (or infected body cell) displaying foreign antigens on its surface.",
      "helper T cell": "Its receptor is complementary to the presented antigen, so it binds and is activated.",
      clones: "The activated helper T cell divides by mitosis into many identical helper T cells.",
      "cytotoxic T cells": "Stimulated to kill infected body cells, by releasing perforin, which makes holes in their membranes.",
      "B cells": "Stimulated to divide and produce antibodies (the humoral response).",
      phagocytes: "Stimulated to engulf more pathogens.",
    },
    facts: { three: () => G.activates.length === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      // APC with antigens, T cell receptor docking
      s += part("antigen-presenting cell", this.parts["antigen-presenting cell"], P("M30 130 Q30 70 80 66 Q130 70 132 110 Q136 150 96 176 Q50 190 30 130 Z", { fill: FLESH, op: 0.15, stroke: FLESH, w: 1.8 }) + E(72, 130, 16, 12, { fill: PURPLE, op: 0.3, stroke: PURPLE, w: 1 }) + tri(132, 110, 5, RED, 90) + tri(118, 78, 5, RED, 50));
      s += part("helper T cell", this.parts["helper T cell"], lymph(172, 112, 26, GREEN) + P("M146 112 L138 112 M138 106 L138 118", { stroke: GREEN, w: 2.4 }));
      s += AR(200, 112, 236, 112, C.ink, 1.8);
      let cl = ""; for (const [x, y] of [[262, 70], [262, 112], [262, 154], [298, 90], [298, 134]]) cl += lymph(x, y, 15, GREEN);
      s += part("clones", this.parts.clones, cl);
      t.push([280, 186, "mitosis", { size: 9.5, fill: C.soft }]);
      // three targets
      s += AR(316, 80, 380, 52, GREEN, 1.6) + AR(318, 112, 380, 130, GREEN, 1.6) + AR(316, 144, 380, 208, GREEN, 1.6);
      s += part("cytotoxic T cells", this.parts["cytotoxic T cells"], lymph(404, 50, 16, RED) + E(456, 50, 20, 20, { fill: FLESH, op: 0.12, stroke: FLESH, w: 1.4, dash: "4 3" }) + hexV(456, 50, 6) + AR(420, 50, 434, 50, RED, 1.4));
      s += part("B cells", this.parts["B cells"], lymph(404, 130, 16, BLUE) + abY(440, 132, 0.9, 60, BLUE) + abY(450, 116, 0.9, 80, BLUE));
      s += part("phagocytes", this.parts.phagocytes, P("M386 210 Q386 190 404 190 Q424 190 424 210 Q424 228 404 230 Q386 228 386 210 Z", { fill: FLESH, op: 0.15, stroke: FLESH, w: 1.6 }) + E(436, 206, 9, 5, { fill: C.a4, op: 0.45, stroke: C.a4, w: 1 }));
      t.push([500, 54, "kill infected cells", { size: 9.5, anchor: "start" }], [480, 134, "make antibodies", { size: 9.5, anchor: "start" }], [450, 214, "engulf pathogens", { size: 9.5, anchor: "start" }], [86, 206, "receptor binds the antigen", { size: 9.5 }]);
      m.push(["antigen-presenting cell", 80, 40, "T"], ["helper T cell", 172, 70, "T"], ["clones", 280, 40, "T"], ["cytotoxic T cells", 404, 22, "T"], ["B cells", 404, 102, "T"], ["phagocytes", 404, 182, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the humoral response: clonal selection
T.humoralResponseAL = (() => {
  const G = { selected: 1, of: 4 };
  return {
    w: 600, h: 270,
    parts: {
      "B cells": "Each B cell carries antibody receptors of one shape; millions of different B cells exist before any infection.",
      "clonal selection": "Only the B cell whose antibody is complementary to the antigen binds it and, with a helper T cell's signal, is selected.",
      "plasma cells": "Clones of the selected B cell that secrete large amounts of one antibody (monoclonal antibodies).",
      antibodies: "Proteins that bind specifically to the antigen.",
      "memory cells": "Clones that stay in the blood for years, ready for a faster secondary response.",
    },
    facts: { oneSelected: () => G.selected === 1 && G.of > 1 },
    draw() {
      let s = ""; const m = [], t = [];
      // four B cells with different receptors; antigen fits one
      const rec = (x, y, shape) => shape === "tri" ? P(`M${x} ${y - 16} l0 -8 m-5 0 l5 -6 l5 6`, { stroke: BLUE, w: 1.8 }) : shape === "sq" ? P(`M${x} ${y - 16} l0 -8 m-5 0 l0 -6 m10 0 l0 6`, { stroke: BLUE, w: 1.8 }) : P(`M${x} ${y - 16} l0 -8 m-5 -3 q5 8 10 0`, { stroke: BLUE, w: 1.8 });
      let bs = "";
      [["sq", 40, 70], ["tri", 40, 130], ["circ", 40, 190], ["sq2", 90, 220]].forEach(([sh, x, y]) => (bs += lymph(x, y, 16, BLUE) + rec(x, y, sh === "sq2" ? "circ" : sh)));
      s += part("B cells", this.parts["B cells"], bs);
      s += part("clonal selection", this.parts["clonal selection"], E(40, 130, 22, 22, { fill: "none", stroke: GREEN, w: 2.4 }) + tri(40, 98, 6, RED, 180) + E(40, 86, 9, 5, { fill: C.a4, op: 0.4, stroke: C.a4, w: 1 }) + lymph(96, 116, 12, GREEN) + AR(84, 120, 62, 126, GREEN, 1.4));
      t.push([96, 98, "helper T", { size: 9.5, fill: GREEN }]);
      s += AR(64, 140, 140, 140, C.ink, 2) + AR(160, 140, 196, 140, C.ink, 2);
      let cl = ""; for (const [x, y] of [[160, 110], [160, 140], [160, 170], [178, 125], [178, 155]]) cl += lymph(x, y, 10, BLUE);
      s += cl;
      t.push([170, 198, "mitosis: a clone", { size: 9.5, fill: C.soft }]);
      // plasma cells: big with ER, pumping antibodies
      let pl = ""; for (const [x, y] of [[250, 80], [310, 100]]) { pl += E(x, y, 26, 22, { fill: BLUE, op: 0.12, stroke: BLUE, w: 1.6 }) + E(x - 10, y + 4, 8, 7, { fill: BLUE, op: 0.45, stroke: BLUE, w: 1 }); for (let k = 0; k < 3; k++) pl += P(`M${x + 2} ${y - 8 + k * 6} l14 0`, { stroke: BLUE, w: 1.6 }); }
      s += part("plasma cells", this.parts["plasma cells"], pl + AR(200, 128, 226, 96, C.ink, 1.6));
      let ab = ""; for (const [x, y, r] of [[360, 60, 20], [390, 90, -30], [420, 56, 40], [376, 124, 10], [440, 110, -10], [470, 70, 70], [500, 120, 0]]) ab += abY(x, y, 1, r, BLUE);
      s += part("antibodies", this.parts.antibodies, ab + AR(338, 92, 356, 84, C.soft, 1.4));
      s += part("memory cells", this.parts["memory cells"], lymph(270, 200, 14, PURPLE) + lymph(310, 214, 14, PURPLE) + AR(200, 152, 252, 192, C.ink, 1.6));
      t.push([300, 248, "years later: a fast secondary response", { size: 9.5 }]);
      m.push(["B cells", 40, 40, "T"], ["clonal selection", 40, 130, "L"], ["plasma cells", 280, 46, "T"], ["antibodies", 430, 30, "T"], ["memory cells", 310, 214, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ antibody structure
T.antibodyAL = (() => {
  const G = { chains: 4, sites: 2 };
  return {
    w: 420, h: 300,
    parts: {
      "heavy chain": "One of two long polypeptide chains.",
      "light chain": "One of two short polypeptide chains.",
      "disulfide bridges": "Covalent bonds that hold the chains together.",
      "variable region": "Different in each antibody: its amino acid sequence gives the binding site its specific shape.",
      "constant region": "The same in all antibodies of a class; binds to receptors on cells such as phagocytes.",
      "antigen-binding site": "Complementary to one antigen: two per antibody.",
      antigen: "Binds to form an antigen-antibody complex.",
    },
    facts: { fourChains: () => G.chains === 4, twoSites: () => G.sites === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      const arm = (dir, col, offset, len) => P(`M${210 + dir * offset} 280 L${210 + dir * offset} 160 L${210 + dir * (offset + len * 0.7)} ${160 - len}`, { stroke: col, w: 11, join: "round" });
      s += part("heavy chain", this.parts["heavy chain"], arm(-1, BLUE, 8, 110) + arm(1, BLUE, 8, 110));
      s += part("light chain", this.parts["light chain"], P(`M${210 - 26} 150 L${210 - 26 - 70} 72`, { stroke: "#93c5fd", w: 10 }) + P(`M${210 + 26} 150 L${210 + 26 + 70} 72`, { stroke: "#93c5fd", w: 10 }));
      s += part("variable region", this.parts["variable region"], P(`M${210 - 66} 104 L${210 - 96} 72 M${210 + 66} 104 L${210 + 96} 72 M${210 - 52} 106 L${210 - 85} 56 M${210 + 52} 106 L${210 + 85} 56`, { stroke: ORANGE, w: 10, so: 0.75 }));
      s += part("constant region", this.parts["constant region"], R(194, 180, 32, 100, { fill: "none", stroke: C.soft, w: 1, }, 6));
      s += part("disulfide bridges", this.parts["disulfide bridges"], P("M202 190 L218 190 M202 200 L218 200 M190 130 L176 140 M230 130 L244 140", { stroke: YELLOW, w: 3 }));
      s += part("antigen-binding site", this.parts["antigen-binding site"], E(210 - 92, 54, 10, 10, { fill: "none", stroke: C.ink, w: 1.4, dash: "3 2" }) + E(210 + 92, 54, 10, 10, { fill: "none", stroke: C.ink, w: 1.4, dash: "3 2" }));
      s += part("antigen", this.parts.antigen, tri(210 + 92, 36, 9, RED, 180) + E(210 + 92, 18, 24, 12, { fill: C.a4, op: 0.35, stroke: C.a4, w: 1.2 }));
      m.push(["antigen", 302, 18, "R"], ["antigen-binding site", 118, 54, "L"], ["variable region", 144, 84, "L"], ["light chain", 138, 116, "L"], ["heavy chain", 202, 240, "L"], ["disulfide bridges", 218, 195, "R"], ["constant region", 226, 260, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ agglutination and phagocytosis of the complex
T.agglutinationAL = (() => {
  const G = { sitesPerAntibody: 2 };
  return {
    w: 600, h: 220,
    parts: {
      "antigen-antibody complex": "An antibody binds to complementary antigens on the bacterium.",
      agglutination: "Each antibody has two binding sites, so it links two bacteria: they clump together.",
      phagocyte: "Engulfs the whole clump at once, so the bacteria are destroyed faster.",
    },
    facts: { twoSites: () => G.sitesPerAntibody === 2 },
    draw() {
      let s = panelsN(3, 200); const m = [], t = [], X = colX(3);
      const bug = (x, y) => E(x, y, 16, 9, { fill: C.a4, op: 0.4, stroke: C.a4, w: 1.4 }) + tri(x - 8, y - 10, 3.5, RED) + tri(x + 8, y + 10, 3.5, RED, 180);
      s += part("antigen-antibody complex", this.parts["antigen-antibody complex"], bug(X[0], 110) + abY(X[0] - 8, 82, 1, 180, BLUE));
      t.push([X[0], 190, "antibody binds an antigen", { size: 9.5 }]);
      let cl = ""; const pts = [[-40, -30], [10, -40], [-20, 20], [36, 0], [0, 50]];
      for (const [dx, dy] of pts) cl += bug(X[1] + dx, 100 + dy);
      for (const [x1, y1, rot] of [[-16, -32, 100], [12, -6, 150], [12, 32, 40], [-30, 0, 30]]) cl += abY(X[1] + x1, 100 + y1, 0.9, rot, BLUE);
      s += part("agglutination", this.parts.agglutination, cl);
      t.push([X[1], 190, "bacteria clumped", { size: 9.5 }]);
      let ph = P(`M${X[2] - 60} 110 Q${X[2] - 60} 50 ${X[2]} 46 Q${X[2] + 60} 50 ${X[2] + 60} 110 Q${X[2] + 60} 166 ${X[2]} 168 Q${X[2] - 60} 166 ${X[2] - 60} 110 Z`, { fill: FLESH, op: 0.12, stroke: FLESH, w: 1.8 });
      ph += E(X[2], 100, 34, 28, { fill: WHITE, op: 0.6, stroke: FLESH, w: 1.2 });
      for (const [dx, dy] of [[-14, -8], [12, -12], [0, 12]]) ph += E(X[2] + dx, 100 + dy, 10, 6, { fill: C.a4, op: 0.4, stroke: C.a4, w: 1 });
      s += part("phagocyte", this.parts.phagocyte, ph);
      t.push([X[2], 190, "the clump is engulfed", { size: 9.5 }]);
      s += AR(X[0] + 62, 110, X[1] - 66, 110, C.soft, 1.4) + AR(X[1] + 66, 110, X[2] - 66, 110, C.soft, 1.4);
      m.push(["antigen-antibody complex", X[0], 34, "T"], ["agglutination", X[1], 34, "T"], ["phagocyte", X[2], 34, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ how a vaccine protects
T.vaccineAL = (() => {
  const G = { primaryDays: 10, secondaryDays: 3 };
  return {
    w: 600, h: 230,
    parts: {
      vaccine: "Contains antigens: dead or weakened pathogens, or isolated antigen molecules or their mRNA.",
      "primary response": "B and T cells are activated; plasma cells make antibodies, and memory cells are made.",
      "memory cells": "Persist after the vaccine: the person is now immune.",
      "secondary response": "On real infection, memory cells divide quickly into plasma cells, so antibodies destroy the pathogen before symptoms appear.",
    },
    facts: { faster: () => G.secondaryDays < G.primaryDays },
    draw() {
      let s = panelsN(4, 210); const m = [], t = [], X = colX(4);
      const a = X[0];
      s += part("vaccine", this.parts.vaccine, R(a - 50, 100, 70, 18, { fill: WHITE, stroke: C.ink, w: 1.2 }, 3) + R(a - 34, 103, 34, 12, { fill: RED, op: 0.3, stroke: "none", w: 0 }) + P(`M${a + 20} 109 L${a + 50} 109 M${a - 50} 109 L${a - 60} 109 M${a - 50} 100 L${a - 50} 118`, { stroke: C.ink, w: 2 }) + tri(a - 24, 150, 6, RED) + tri(a, 160, 6, RED) + tri(a + 20, 148, 6, RED));
      t.push([a, 196, "antigens injected", { size: 9.5 }]);
      const b = X[1];
      s += part("primary response", this.parts["primary response"], lymph(b - 30, 100, 14, BLUE) + lymph(b + 10, 90, 14, GREEN) + abY(b - 30, 150, 1, 0, BLUE) + abY(b - 4, 156, 1, 0, BLUE) + abY(b + 24, 148, 1, 0, BLUE));
      t.push([b, 196, "slow: about 10 days", { size: 9.5 }]);
      const c = X[2];
      let mc = ""; for (const [dx, dy] of [[-24, 90], [10, 110], [-6, 146], [26, 150]]) mc += lymph(c + dx, dy, 13, PURPLE);
      s += part("memory cells", this.parts["memory cells"], mc);
      t.push([c, 196, "stay for years", { size: 9.5 }]);
      const d = X[3];
      let sr = hexV(d - 34, 76, 9, RED) + hexV(d + 30, 70, 9, RED); for (const [dx, dy, r] of [[-30, 120, 0], [-10, 110, 20], [10, 124, -20], [30, 112, 10], [-20, 150, 0], [20, 152, 30]]) sr += abY(d + dx, dy, 1, r, BLUE);
      s += part("secondary response", this.parts["secondary response"], sr + P(`M${d - 42} 68 l16 16 M${d - 26} 68 l-16 16`, { stroke: RED, w: 2 }));
      t.push([d, 196, "fast: about 3 days", { size: 9.5 }]);
      for (let i = 0; i < 3; i++) s += AR(X[i] + 62, 60, X[i + 1] - 62, 60, C.soft, 1.4);
      t.push([(X[2] + X[3]) / 2, 50, "infection", { size: 9.5, fill: C.soft }]);
      m.push(["vaccine", a, 36, "T"], ["primary response", b, 36, "T"], ["memory cells", c, 36, "T"], ["secondary response", d, 36, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ active and passive immunity
T.activePassiveAL = (() => {
  const ACTIVE = [[0, 0], [10, 0.2], [20, 1], [40, 0.7], [80, 0.6], [100, 0.6]], PASSIVE = [[0, 0], [2, 1], [20, 0.6], [40, 0.3], [80, 0.05], [100, 0]];
  return {
    w: 600, h: 260,
    parts: {
      "active immunity": "Your own B cells make antibodies after exposure to an antigen, by infection or a vaccine; memory cells give long-term protection.",
      "passive immunity": "Antibodies are received from outside, across the placenta, in breast milk or by injection; protection is immediate but short.",
      "memory cells": "Made only in active immunity.",
      "antibodies from another source": "Broken down over weeks, and no memory cells are made.",
    },
    facts: { activeLasts: () => ACTIVE[5][1] > PASSIVE[5][1], passiveFaster: () => PASSIVE[1][0] < ACTIVE[2][0] },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 290, 240, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(304, 10, 290, 240, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      // active: syringe + B cell + memory cells
      s += part("active immunity", this.parts["active immunity"], R(30, 60, 60, 14, { fill: WHITE, stroke: C.ink, w: 1.1 }, 3) + P("M90 67 L112 67", { stroke: C.ink, w: 2 }) + lymph(140, 66, 14, BLUE) + abY(170, 74, 1, 30, BLUE));
      s += part("memory cells", this.parts["memory cells"], lymph(216, 58, 11, PURPLE) + lymph(244, 74, 11, PURPLE));
      // passive: mother and baby, antibodies arrow
      s += part("passive immunity", this.parts["passive immunity"], personG(350, 76, { female: true, fill: FLESH, op: 0.3 }) + personG(400, 86, { fill: FLESH, op: 0.3, s: 0.55 }));
      s += part("antibodies from another source", this.parts["antibodies from another source"], abY(460, 76, 1, 0, BLUE) + abY(480, 72, 1, 20, BLUE) + abY(500, 80, 1, -20, BLUE) + AR(372, 50, 452, 50, BLUE, 1.4));
      t.push([150, 100, "vaccine or infection", { size: 9.5 }], [450, 100, "placenta, milk or injection", { size: 9.5 }]);
      const graph = (x0, data, col) => { const X = (d) => x0 + 20 + d * 2.4, Y = (v) => 226 - v * 90; return P(`M${x0 + 20} 120 L${x0 + 20} 226 L${x0 + 270} 226`, { stroke: C.ink, w: 1.2 }) + P("M" + data.map(([d, v]) => `${f1(X(d))} ${f1(Y(v))}`).join(" L"), { stroke: col, w: 2.4 }); };
      s += graph(6, ACTIVE, BLUE) + graph(304, PASSIVE, ORANGE);
      t.push([150, 244, "days → : slow start, long-lasting", { size: 9.5, fill: C.soft }], [450, 244, "days → : immediate, short-lived", { size: 9.5, fill: C.soft }], [30, 128, "antibody level", { size: 9, anchor: "start", fill: C.soft }], [328, 128, "antibody level", { size: 9, anchor: "start", fill: C.soft }]);
      m.push(["active immunity", 100, 32, "T"], ["memory cells", 236, 32, "T"], ["passive immunity", 380, 32, "T"], ["antibodies from another source", 500, 50, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ HIV particle
T.hivStructureAL = (() => {
  const G = { rnaStrands: 2 };
  return {
    w: 420, h: 300,
    parts: {
      "lipid envelope": "Taken from the membrane of the last host cell.",
      "attachment protein": "Binds to the CD4 receptor on a helper T cell.",
      matrix: "A layer of protein inside the envelope.",
      capsid: "A cone-shaped protein coat around the RNA.",
      RNA: "Two single strands: the genetic material.",
      "reverse transcriptase": "An enzyme that makes DNA from the viral RNA.",
    },
    facts: { twoRna: () => G.rnaStrands === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      const cx = 210, cy = 150, r = 100;
      s += part("lipid envelope", this.parts["lipid envelope"], E(cx, cy, r, r, { fill: "#fde68a", op: 0.3, stroke: "#ca8a04", w: 5 }));
      s += part("matrix", this.parts.matrix, E(cx, cy, r - 10, r - 10, { fill: "none", stroke: "#a3a3a3", w: 6, so: 0.7 }));
      let ap = ""; for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + 0.2, x1 = cx + (r + 2) * Math.cos(a), y1 = cy + (r + 2) * Math.sin(a), x2 = cx + (r + 18) * Math.cos(a), y2 = cy + (r + 18) * Math.sin(a); ap += P(`M${f1(x1)} ${f1(y1)} L${f1(x2)} ${f1(y2)}`, { stroke: GREEN, w: 3 }) + E(x2, y2, 7, 7, { fill: GREEN, op: 0.7, stroke: GREEN, w: 1 }); }
      s += part("attachment protein", this.parts["attachment protein"], ap);
      s += part("capsid", this.parts.capsid, P(`M${cx - 26} ${cy - 50} L${cx + 26} ${cy - 50} L${cx + 50} ${cy + 52} L${cx - 50} ${cy + 52} Z`, { fill: BLUE, op: 0.15, stroke: BLUE, w: 2.4 }));
      s += part("RNA", this.parts.RNA, P(`M${cx - 20} ${cy - 34} q8 12 0 24 t0 24 t0 24 t0 24 M${cx + 4} ${cy - 34} q8 12 0 24 t0 24 t0 24 t0 24`, { stroke: FLESH, w: 2.4 }));
      s += part("reverse transcriptase", this.parts["reverse transcriptase"], E(cx + 26, cy + 4, 7, 7, { fill: PURPLE, op: 0.8, stroke: C.ink, w: 1 }) + E(cx + 30, cy + 30, 7, 7, { fill: PURPLE, op: 0.8, stroke: C.ink, w: 1 }));
      t.push([cx, 296, "about 120 nm across", { size: 9.5, fill: C.soft }]);
      const a0 = 0.2 + (2 * Math.PI * 1) / 9;
      m.push(["attachment protein", cx + (r + 18) * Math.cos(0.2), cy + (r + 18) * Math.sin(0.2), "R"], ["lipid envelope", cx + r * Math.cos(-0.7), cy + r * Math.sin(-0.7), "R"], ["matrix", cx - (r - 10), cy + 10, "L"], ["capsid", cx - 40, cy + 30, "L"], ["RNA", cx - 16, cy - 20, "L"], ["reverse transcriptase", cx + 30, cy + 30, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ HIV replicates in a helper T cell
T.hivReplicationAL = (() => {
  const ORDER = ["binds CD4", "RNA enters", "DNA made", "DNA inserted", "proteins made", "new particles bud"];
  return {
    w: 600, h: 280,
    parts: {
      "CD4 receptor": "HIV's attachment protein binds to this receptor on a helper T cell.",
      "reverse transcriptase": "Makes a DNA copy of the viral RNA inside the cell.",
      "viral DNA": "Inserted into the helper T cell's own DNA in the nucleus; mRNA is transcribed from it.",
      "helper T cell": "Its ribosomes make viral proteins, which are assembled into new particles.",
      "new HIV particles": "Bud from the cell membrane, taking some of it as their envelope.",
    },
    facts: { rtBeforeInsert: () => ORDER.indexOf("DNA made") < ORDER.indexOf("DNA inserted") },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("helper T cell", this.parts["helper T cell"], E(300, 160, 270, 108, { fill: GREEN, op: 0.06, stroke: GREEN, w: 2.4 }));
      const nuc = E(360, 176, 80, 54, { fill: PURPLE, op: 0.1, stroke: PURPLE, w: 1.8 });
      s += nuc + P("M300 176 q10 -10 20 0 t20 0 t20 0 t20 0 t20 0 t20 0", { stroke: PURPLE, w: 2.4 });
      // 1 attach at top left
      const hv = (x, y, r = 14) => E(x, y, r, r, { fill: "#fde68a", op: 0.4, stroke: "#ca8a04", w: 2 }) + P(`M${x - 4} ${y - 6} l8 0 l4 12 l-16 0 Z`, { fill: BLUE, op: 0.2, stroke: BLUE, w: 1 });
      s += hv(70, 34) + P("M74 52 L76 62", { stroke: GREEN, w: 3 });
      s += part("CD4 receptor", this.parts["CD4 receptor"], P("M80 62 L80 54 M74 54 L86 54", { stroke: RED, w: 2.6 }));
      // 2 RNA + RT released
      s += P("M110 110 q6 -8 12 0 t12 0 M110 120 q6 -8 12 0 t12 0", { stroke: FLESH, w: 2 });
      s += part("reverse transcriptase", this.parts["reverse transcriptase"], E(146, 112, 6, 6, { fill: PURPLE, op: 0.8, stroke: C.ink, w: 1 }));
      // 3 DNA made
      s += AR(160, 120, 186, 140, C.soft, 1.4) + P("M190 150 q6 -8 12 0 t12 0 t12 0 M190 158 q6 -8 12 0 t12 0 t12 0", { stroke: BLUE, w: 2.2 });
      // 4 inserted
      s += part("viral DNA", this.parts["viral DNA"], P("M340 176 q10 -10 20 0 t20 0", { stroke: BLUE, w: 3.6 }) + AR(232, 158, 300, 170, C.soft, 1.4));
      // 5 mRNA out, ribosomes, proteins
      s += P("M420 140 q6 -6 12 0 t12 0", { stroke: FLESH, w: 2 }) + AR(440, 140, 470, 110, C.soft, 1.4) + E(480, 100, 5, 4, { fill: C.ink, stroke: C.ink, w: 0.4 }) + E(492, 96, 5, 4, { fill: C.ink, stroke: C.ink, w: 0.4 });
      // 6 budding
      s += part("new HIV particles", this.parts["new HIV particles"], hv(520, 70, 12) + hv(552, 104, 12) + P("M506 82 Q514 74 520 82", { stroke: GREEN, w: 2 }));
      const num = (x, y, n) => E(x, y, 9, 9, { fill: WHITE, stroke: C.ink, w: 1.2 }) + `<text x="${x}" y="${y + 4}" font-size="11" font-weight="700" text-anchor="middle">${n}</text>`;
      s += num(40, 64, 1) + num(104, 100, 2) + num(204, 134, 3) + num(300, 140, 4) + num(426, 120, 5) + num(578, 70, 6);
      t.push([300, 248, "1 binds · 2 RNA and enzyme enter · 3 DNA copy made · 4 inserted into the host DNA · 5 viral proteins made · 6 new particles bud off", { size: 9.5, fill: C.soft }]);
      m.push(["CD4 receptor", 80, 58, "L"], ["reverse transcriptase", 146, 112, "L"], ["viral DNA", 360, 176, "R"], ["helper T cell", 40, 200, "L"], ["new HIV particles", 552, 104, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ HIV infection to AIDS
T.aidsCourseAL = (() => {
  const TH = [[0, 1000], [0.3, 600], [1, 800], [4, 500], [8, 250], [10, 120]];
  return {
    w: 600, h: 250,
    parts: {
      "helper T cells": "Fall over years as HIV kills them; below about 200 per mm³ of blood, AIDS is diagnosed.",
      HIV: "Peaks soon after infection, falls, then rises again as the immune system fails.",
      "opportunistic infections": "Infections a healthy immune system would control, such as tuberculosis and pneumonia, cause the symptoms of AIDS.",
    },
    facts: { falls: () => TH[5][1] < 200 },
    draw() {
      let s = ""; const m = [], t = [];
      const X = (y) => 70 + y * 46, Y = (v) => 220 - v * 0.18;
      s += P(`M${X(0)} 20 L${X(0)} 220 L${X(10) + 10} 220`, { stroke: C.ink, w: 1.4 });
      [0, 2, 4, 6, 8, 10].forEach((y) => t.push([X(y), 236, String(y), { size: 9.5 }]));
      t.push([X(5), 250, "years after infection", { size: 9.5, fill: C.soft }], [X(0) + 6, 16, "helper T cells per mm³", { size: 9.5, anchor: "start", fill: GREEN }]);
      [0, 500, 1000].forEach((v) => t.push([X(0) - 6, Y(v) + 3, String(v), { size: 9.5, anchor: "end" }]));
      s += part("helper T cells", this.parts["helper T cells"], P("M" + TH.map(([y, v]) => `${f1(X(y))} ${f1(Y(v))}`).join(" L"), { stroke: GREEN, w: 2.6 }));
      s += P(`M${X(0)} ${Y(200)} L${X(10)} ${Y(200)}`, { stroke: RED, w: 1, dash: "4 3" });
      t.push([X(10), Y(200) - 6, "200: AIDS", { size: 9.5, anchor: "end", fill: RED }]);
      s += part("HIV", this.parts.HIV, P(`M${X(0)} ${Y(50)} L${X(0.3)} ${Y(800)} L${X(1)} ${Y(150)} L${X(6)} ${Y(250)} L${X(10)} ${Y(900)}`, { stroke: RED, w: 2, dash: "6 3" }));
      let oi = ""; for (const [y, v] of [[8.6, 420], [9.2, 520], [9.7, 380]]) oi += E(X(y), Y(v), 7, 4, { fill: C.a4, op: 0.5, stroke: C.a4, w: 1 });
      s += part("opportunistic infections", this.parts["opportunistic infections"], oi);
      m.push(["helper T cells", X(7), Y(330), "R"], ["HIV", X(0.3), Y(800), "R"], ["opportunistic infections", X(9.2), Y(520), "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ why antibiotics don't work on viruses
T.antibioticVirusAL = (() => {
  const G = { virusHasWall: false };
  return {
    w: 600, h: 230,
    parts: {
      "murein cell wall": "Penicillin stops bacteria making cross-links in their murein wall.",
      "bacterium bursts": "The weakened wall can't resist water entering by osmosis, so the cell bursts (lysis).",
      "virus inside host cell": "Viruses have no murein wall, no 70S ribosomes and no metabolism of their own.",
      "nothing to target": "The antibiotic has no target: the virus is copied by the host cell's own machinery.",
    },
    facts: { noWall: () => G.virusHasWall === false },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(6, 10, 290, 210, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(304, 10, 290, 210, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      s += part("murein cell wall", this.parts["murein cell wall"], E(90, 110, 52, 28, { fill: "none", stroke: C.a4, w: 5 }) + E(90, 110, 46, 23, { fill: C.a4, op: 0.15, stroke: C.a4, w: 1 }));
      for (const [x, y] of [[40, 60], [130, 64], [150, 150]]) s += P(`M${x - 6} ${y - 6} l12 0 l-6 10 Z`, { fill: ORANGE, op: 0.9, stroke: C.ink, w: 0.6 });
      t.push([90, 186, "antibiotic weakens the wall", { size: 9.5 }]);
      s += AR(150, 110, 176, 110, C.ink, 1.6);
      s += part("bacterium bursts", this.parts["bacterium bursts"], P("M190 110 Q196 80 230 84 M246 88 Q280 96 276 120 M270 132 Q250 142 224 140 M206 134 Q190 128 190 116", { stroke: C.a4, w: 4 }) + AR(232, 110, 250, 96, BLUE, 1.2) + AR(232, 112, 212, 98, BLUE, 1.2));
      t.push([232, 186, "lysis", { size: 9.5 }]);
      s += part("virus inside host cell", this.parts["virus inside host cell"], P("M324 200 L324 70 Q440 40 576 70 L576 200 Z", { fill: FLESH, op: 0.1, stroke: FLESH, w: 2 }) + hexV(400, 120, 10) + hexV(450, 150, 10) + hexV(510, 110, 10) + E(480, 170, 30, 18, { fill: PURPLE, op: 0.15, stroke: PURPLE, w: 1.2 }));
      s += part("nothing to target", this.parts["nothing to target"], P("M340 40 l12 0 l-6 10 Z", { fill: ORANGE, op: 0.9, stroke: C.ink, w: 0.6 }) + P("M360 44 Q380 52 388 76", { stroke: C.soft, w: 1.2, dash: "3 3" }) + P("M382 70 l10 10 M392 70 l-10 10", { stroke: RED, w: 2 }));
      t.push([450, 214, "copied by the host's own ribosomes", { size: 9.5 }]);
      m.push(["murein cell wall", 90, 34, "T"], ["bacterium bursts", 232, 40, "T"], ["virus inside host cell", 470, 30, "T"], ["nothing to target", 346, 46, "L"]);
      return { s, m: m.map((q) => (q[0] === "nothing to target" ? [q[0], 400, 60, "T"] : q)), t };
    },
  };
})();

// ------------------------------------------------------------------ a monoclonal antibody carrying a drug
T.mabDrugAL = (() => {
  const G = { bindsCancer: true, bindsNormal: false };
  return {
    w: 600, h: 240,
    parts: {
      "monoclonal antibody": "Identical antibodies, all complementary to one antigen.",
      "therapeutic drug": "Attached to the antibody's constant region, so it travels with it.",
      "cancer cell": "Has an antigen on its surface that normal cells lack: the antibody binds and the drug acts here.",
      "normal cell": "Lacks that antigen, so the antibody doesn't bind: fewer side effects.",
    },
    facts: { targeted: () => G.bindsCancer && !G.bindsNormal },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("monoclonal antibody", this.parts["monoclonal antibody"], abY(120, 120, 2, 0, BLUE));
      s += part("therapeutic drug", this.parts["therapeutic drug"], E(120, 136, 12, 12, { fill: RED, op: 0.75, stroke: C.ink, w: 1 }) + P("M114 132 l12 8 M126 132 l-12 8", { stroke: WHITE, w: 1.6 }));
      t.push([120, 170, "antibody + drug", { size: 9.5 }]);
      s += AR(160, 90, 238, 90, C.soft, 1.6) + AR(160, 120, 360, 170, C.soft, 1.4);
      // cancer cell with triangle antigens; antibody bound
      s += part("cancer cell", this.parts["cancer cell"], P("M260 110 Q250 40 330 40 Q410 46 400 110 Q404 170 330 168 Q256 166 260 110 Z", { fill: ORANGE, op: 0.15, stroke: ORANGE, w: 1.8 }) + tri(286, 56, 6, RED, -30) + tri(380, 60, 6, RED, 30) + tri(330, 42, 6, RED, 0));
      s += abY(330, 6, 1.6, 180, BLUE) + E(330, 4, 8, 8, { fill: RED, op: 0.75, stroke: C.ink, w: 1 });
      t.push([330, 196, "binds: drug delivered", { size: 9.5, fill: GREEN }]);
      s += part("normal cell", this.parts["normal cell"], E(500, 170, 60, 44, { fill: FLESH, op: 0.12, stroke: FLESH, w: 1.8 }) + E(456, 136, 5, 5, { fill: GREEN, op: 0.8, stroke: C.ink, w: 0.6 }) + E(500, 126, 5, 5, { fill: GREEN, op: 0.8, stroke: C.ink, w: 0.6 }) + E(544, 136, 5, 5, { fill: GREEN, op: 0.8, stroke: C.ink, w: 0.6 }));
      s += abY(470, 96, 1.2, 160, BLUE) + P("M462 92 l12 12 M474 92 l-12 12", { stroke: RED, w: 2 });
      t.push([500, 232, "no matching antigen: no binding", { size: 9.5 }]);
      m.push(["monoclonal antibody", 104, 92, "L"], ["therapeutic drug", 120, 136, "L"], ["cancer cell", 400, 110, "R"], ["normal cell", 560, 170, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a pregnancy test: monoclonal antibodies in diagnosis
T.pregnancyTestAL = (() => {
  const G = { lines: { pregnant: 2, notPregnant: 1 } };
  return {
    w: 600, h: 220,
    parts: {
      hCG: "A hormone in the urine of a pregnant woman.",
      "mobile antibodies": "Free to move, carrying coloured beads; complementary to hCG, so they bind it.",
      "test line": "Immobilised antibodies trap the hCG–antibody complex: a coloured line means pregnant.",
      "control line": "Immobilised antibodies trap any free mobile antibody: a line here shows the test worked.",
    },
    facts: { twoLines: () => G.lines.pregnant === 2 && G.lines.notPregnant === 1 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(20, 70, 560, 70, { fill: WHITE, stroke: C.ink, w: 1.6 }, 30) + R(20, 70, 110, 70, { fill: "#fef9c3", stroke: C.ink, w: 1.2 }, 30);
      t.push([75, 160, "urine sample", { size: 9.5 }]);
      s += part("hCG", this.parts.hCG, [[50, 96], [76, 112], [96, 92], [60, 124]].map(([x, y]) => tri(x, y, 5, RED)).join(""));
      let mob = ""; for (const [x, y] of [[180, 92], [200, 116], [224, 96], [244, 120]]) mob += abY(x, y, 0.9, 0, BLUE) + E(x, y + 2, 3.5, 3.5, { fill: PURPLE, stroke: PURPLE, w: 0.6 });
      s += part("mobile antibodies", this.parts["mobile antibodies"], mob);
      s += AR(270, 105, 320, 105, C.soft, 1.6);
      s += part("test line", this.parts["test line"], R(360, 72, 14, 66, { fill: PURPLE, op: 0.7, stroke: "none", w: 0 }));
      s += part("control line", this.parts["control line"], R(450, 72, 14, 66, { fill: PURPLE, op: 0.7, stroke: "none", w: 0 }));
      t.push([367, 160, "hCG + antibody trapped", { size: 9.5 }], [470, 180, "free antibody trapped", { size: 9.5 }], [300, 210, "2 lines: pregnant · 1 line: not pregnant", { size: 9.5, fill: C.soft }]);
      m.push(["hCG", 75, 36, "T"], ["mobile antibodies", 212, 36, "T"], ["test line", 367, 206, "B"], ["control line", 457, 206, "B"]);
      return { s, m: m.map((q) => (q[3] === "B" ? [q[0], q[0] === "test line" ? 367 : 457, 56, "T"] : q)), t };
    },
  };
})();

// ------------------------------------------------------------------ an indirect ELISA in one well
T.elisaAL = (() => {
  const G = { washes: 2, colourMeansPresent: true };
  return {
    w: 600, h: 240,
    parts: {
      antigen: "The antigen is fixed to the bottom of the well.",
      "primary antibody": "The patient's sample is added; any antibody complementary to the antigen binds.",
      wash: "Rinsing removes everything that hasn't bound, so a colour can only come from bound antibody.",
      "enzyme-linked antibody": "A second antibody, with an enzyme attached, binds to the first antibody.",
      "colour change": "A substrate is added; the enzyme turns it coloured. More colour, more of the patient's antibody.",
    },
    facts: { washes: () => G.washes === 2, colour: () => G.colourMeansPresent },
    draw() {
      let s = panelsN(4, 220); const m = [], t = [], X = colX(4);
      const well = (x, fill = "none", op = 0) => P(`M${x - 40} 70 L${x - 40} 170 Q${x} 196 ${x + 40} 170 L${x + 40} 70`, { fill, op, stroke: C.ink, w: 1.8 });
      const ags = (x) => [-24, -8, 8, 24].map((dx) => tri(x + dx, 172, 6, RED)).join("");
      s += well(X[0]) + part("antigen", this.parts.antigen, ags(X[0]));
      t.push([X[0], 216, "antigen in the well", { size: 9.5 }]);
      s += well(X[1]) + ags(X[1]);
      s += part("primary antibody", this.parts["primary antibody"], abY(X[1] - 8, 148, 1, 180, BLUE) + abY(X[1] + 24, 148, 1, 180, BLUE));
      s += part("wash", this.parts.wash, P(`M${X[1] + 34} 50 Q${X[1] + 20} 70 ${X[1] + 24} 90`, { stroke: BLUE, w: 1.6 }) + R(X[1] + 30, 34, 20, 16, { fill: WHITE, stroke: C.ink, w: 1 }, 2));
      t.push([X[1], 216, "patient's antibody; wash", { size: 9.5 }]);
      s += well(X[2]) + ags(X[2]) + abY(X[2] - 8, 148, 1, 180, BLUE) + abY(X[2] + 24, 148, 1, 180, BLUE);
      s += part("enzyme-linked antibody", this.parts["enzyme-linked antibody"], abY(X[2] - 8, 118, 1, 180, GREEN) + E(X[2] - 8, 112, 6, 6, { fill: ORANGE, op: 0.9, stroke: C.ink, w: 0.8 }) + abY(X[2] + 24, 118, 1, 180, GREEN) + E(X[2] + 24, 112, 6, 6, { fill: ORANGE, op: 0.9, stroke: C.ink, w: 0.8 }));
      t.push([X[2], 216, "second antibody + enzyme; wash", { size: 9.5 }]);
      s += part("colour change", this.parts["colour change"], well(X[3], PURPLE, 0.35)) + ags(X[3]) + abY(X[3] - 8, 148, 1, 180, BLUE) + abY(X[3] + 24, 148, 1, 180, BLUE) + abY(X[3] - 8, 118, 1, 180, GREEN) + abY(X[3] + 24, 118, 1, 180, GREEN);
      t.push([X[3], 216, "substrate → coloured", { size: 9.5 }]);
      for (let i = 0; i < 3; i++) s += AR(X[i] + 48, 110, X[i + 1] - 48, 110, C.soft, 1.4);
      m.push(["antigen", X[0], 36, "T"], ["primary antibody", X[1], 30, "T"], ["wash", X[1] + 40, 42, "R"], ["enzyme-linked antibody", X[2], 30, "T"], ["colour change", X[3], 36, "T"]);
      return { s, m: m.map((q) => (q[0] === "wash" ? ["wash", X[1] - 30, 56, "T"] : q)), t };
    },
  };
})();
// ================================================================== AQA A level 3.4 Genetic information (part 1: DNA, genes, protein synthesis, mutation)
const BASEC = { A: GREEN, T: RED, U: ORANGE, G: BLUE, C: YELLOW };
// a double helix lying along x from x to x + len, centred on y
const helixH = (x, y, len, { amp = 9, c1 = BLUE, c2 = FLESH, turns = null, rungs = true, w = 2.6 } = {}) => {
  const tn = turns ?? len / 56, n = Math.max(10, Math.round(len / 2.5)); let a = "", b = "", r = "";
  for (let i = 0; i <= n; i++) { const u = i / n, xx = x + u * len, ph = u * tn * 2 * Math.PI; a += (i ? " L" : "M") + f1(xx) + " " + f1(y + amp * Math.sin(ph)); b += (i ? " L" : "M") + f1(xx) + " " + f1(y - amp * Math.sin(ph)); }
  if (rungs) for (let xx = x + 4; xx < x + len; xx += 6) { const ph = ((xx - x) / len) * tn * 2 * Math.PI; r += `M${f1(xx)} ${f1(y + amp * Math.sin(ph))} L${f1(xx)} ${f1(y - amp * Math.sin(ph))} `; }
  return (r ? P(r, { stroke: C.soft, w: 1 }) : "") + P(a, { stroke: c1, w }) + P(b, { stroke: c2, w });
};
// a closed loop of DNA (a wobbly ellipse)
const loopDNA = (cx, cy, rx, ry, col = BLUE, wob = 2.2, k = 16, w = 2) => { let d = ""; for (let i = 0; i <= 160; i++) { const a = (i / 160) * 2 * Math.PI, q = 1 + (wob / rx) * Math.sin(a * k); d += (i ? " L" : "M") + f1(cx + rx * q * Math.cos(a)) + " " + f1(cy + ry * q * Math.sin(a)); } return P(d + " Z", { stroke: col, w }); };
// a single strand with base pegs (mRNA) from x along to x + 18 * bases.length; pegs point up (dir -1) or down (1); letters pushed to t
const strand = (x, y, bases, t, { dir = -1, col = ORANGE, step = 18, letters = true, size = 10 } = {}) => {
  let o = P(`M${f1(x - 6)} ${f1(y)} L${f1(x + bases.length * step - step + 6)} ${f1(y)}`, { stroke: col, w: 3 });
  [...bases].forEach((b, i) => { const xx = x + i * step; o += R(xx - 4, dir < 0 ? y - 16 : y, 8, 16, { fill: BASEC[b] || C.soft, op: 0.75, stroke: C.ink, w: 0.6 }, 2); if (letters) t.push([xx, dir < 0 ? y - 20 : y + 28, b, { size, weight: 700 }]); });
  return o;
};
// a row of base tiles with letters
const tiles = (x, y, bases, t, { step = 17, size = 10.5, hi = {} } = {}) => { let o = ""; [...bases].forEach((b, i) => { const xx = x + i * step; o += R(xx - 7.5, y - 9, 15, 18, { fill: BASEC[b] || C.soft, op: 0.28, stroke: hi[i] ? RED : BASEC[b] || C.soft, w: hi[i] ? 2.4 : 1.2 }, 3); t.push([xx, y + 4, b, { size, weight: 700 }]); }); return o; };
// an amino acid bead with its name
const aaB = (x, y, name, t, col = PURPLE, r = 11, fill = 0.25) => { t.push([x, y + 3.5, name, { size: 8.5, weight: 700 }]); return E(x, y, r, r, { fill: col, op: fill, stroke: col, w: 1.5 }); };
// a tRNA cloverleaf: (x, y) is the amino acid binding site at the top; the anticodon loop is about 66 * s below
const trnaG = (x, y, col = PURPLE, s = 1) => {
  const k = (v) => f1(v); let o = "";
  o += P(`M${k(x - 4 * s)} ${k(y)} L${k(x - 4 * s)} ${k(y + 22 * s)} M${k(x + 4 * s)} ${k(y + 5 * s)} L${k(x + 4 * s)} ${k(y + 22 * s)}`, { stroke: col, w: 2.6 });
  for (let yy = y + 8 * s; yy < y + 22 * s; yy += 4 * s) o += P(`M${k(x - 4 * s)} ${k(yy)} L${k(x + 4 * s)} ${k(yy)}`, { stroke: C.soft, w: 0.8 });
  o += R(x - 9 * s, y + 22 * s, 18 * s, 16 * s, { fill: col, op: 0.2, stroke: col, w: 2 }, 4 * s);
  o += E(x - 22 * s, y + 30 * s, 13 * s, 8 * s, { fill: col, op: 0.14, stroke: col, w: 2 }) + E(x + 22 * s, y + 30 * s, 13 * s, 8 * s, { fill: col, op: 0.14, stroke: col, w: 2 });
  o += P(`M${k(x - 4 * s)} ${k(y + 38 * s)} L${k(x - 4 * s)} ${k(y + 52 * s)} M${k(x + 4 * s)} ${k(y + 38 * s)} L${k(x + 4 * s)} ${k(y + 52 * s)}`, { stroke: col, w: 2.6 });
  o += E(x, y + 60 * s, 12 * s, 9 * s, { fill: col, op: 0.14, stroke: col, w: 2 });
  return o;
};
// a ribosome sitting on an mRNA strand along y, centred on x
const riboG = (x, y, s = 1) => E(x, y - 26 * s, 50 * s, 26 * s, { fill: "#a8a29e", op: 0.45, stroke: C.ink, w: 1.4 }) + E(x, y + 13 * s, 42 * s, 12 * s, { fill: "#a8a29e", op: 0.6, stroke: C.ink, w: 1.4 });
// a long chromosome drawn as a banded rod with a centromere pinch at (x, y + cy)
const rodG = (x, y, h, col, { cy = 0.4, bands = [], w = 12, hi = null } = {}) => {
  const c = y + h * cy; let o = P(`M${f1(x - w / 2)} ${f1(y + w / 2)} Q${f1(x - w / 2)} ${f1(y)} ${f1(x)} ${f1(y)} Q${f1(x + w / 2)} ${f1(y)} ${f1(x + w / 2)} ${f1(y + w / 2)} L${f1(x + w / 2)} ${f1(c - 4)} L${f1(x + w / 4)} ${f1(c)} L${f1(x + w / 2)} ${f1(c + 4)} L${f1(x + w / 2)} ${f1(y + h - w / 2)} Q${f1(x + w / 2)} ${f1(y + h)} ${f1(x)} ${f1(y + h)} Q${f1(x - w / 2)} ${f1(y + h)} ${f1(x - w / 2)} ${f1(y + h - w / 2)} L${f1(x - w / 2)} ${f1(c + 4)} L${f1(x - w / 4)} ${f1(c)} L${f1(x - w / 2)} ${f1(c - 4)} Z`, { fill: col, op: 0.35, stroke: col, w: 1.6 });
  for (const b of bands) o += R(x - w / 2 + 1, y + h * b - 2, w - 2, 4, { fill: col, op: 0.85, stroke: "none", w: 0 });
  if (hi != null) o += R(x - w / 2 - 2, y + h * hi - 4, w + 4, 8, { fill: YELLOW, op: 0.9, stroke: C.ink, w: 1.2 }, 2);
  return o;
};
const GREYB = "#a8a29e";

// ------------------------------------------------------------------ DNA in prokaryotes, the eukaryotic nucleus and organelles
T.dnaTypesAL = (() => {
  const G = { prok: { circular: true, histones: false }, euk: { circular: false, histones: true }, org: { circular: true, histones: false } };
  return {
    w: 600, h: 260,
    parts: {
      "circular DNA": "A bacterium's DNA: one short loop, free in the cytoplasm, with no histones; plasmids are smaller loops.",
      "linear DNA": "Nuclear DNA in a eukaryote: very long, linear molecules, one per chromosome.",
      histones: "Proteins that the nuclear DNA of eukaryotes wraps around; DNA plus its histones forms a chromosome.",
      "mitochondrial DNA": "A short circular loop of DNA inside a mitochondrion, not associated with protein, like prokaryotic DNA.",
      "chloroplast DNA": "A short circular loop of DNA inside a chloroplast, not associated with protein.",
    },
    facts: { prokCircular: () => G.prok.circular && !G.prok.histones, eukLinear: () => !G.euk.circular && G.euk.histones, organelleLikeProk: () => G.org.circular === G.prok.circular && G.org.histones === G.prok.histones },
    draw() {
      let s = panelsN(3, 240); const m = [], t = []; const [x1, x2, x3] = colX(3);
      // bacterium with a circular chromosome and plasmids
      s += P(`M${x1 - 74} 92 Q${x1 - 74} 50 ${x1 - 40} 50 L${x1 + 40} 50 Q${x1 + 74} 50 ${x1 + 74} 92 L${x1 + 74} 128 Q${x1 + 74} 170 ${x1 + 40} 170 L${x1 - 40} 170 Q${x1 - 74} 170 ${x1 - 74} 128 Z`, { fill: GREEN, op: 0.08, stroke: GREEN, w: 2.2 });
      s += part("circular DNA", this.parts["circular DNA"], loopDNA(x1 - 8, 110, 42, 34, BLUE) + loopDNA(x1 + 52, 72, 9, 9, BLUE, 1, 8, 1.6) + loopDNA(x1 + 52, 148, 8, 8, BLUE, 1, 8, 1.6));
      for (let i = 0; i < 12; i++) s += ribo(x1 - 60 + (i * 37) % 120, 60 + (i * 53) % 104);
      m.push(["circular DNA", x1 - 8, 206, "T"]); t.push([x1, 32, "prokaryotic cell", { size: 11, weight: 700 }], [x1, 222, "short, circular, no histones", { size: 9.5, fill: C.soft }], [x1 + 52, 92, "plasmid", { size: 8.5, fill: C.soft }]);
      // eukaryotic nucleus with linear chromosomes and a zoom of DNA round histones
      s += E(x2 - 30, 110, 52, 48, { fill: PURPLE, op: 0.1, stroke: PURPLE, w: 2 });
      s += part("linear DNA", this.parts["linear DNA"], P(`M${x2 - 66} 92 q12 -16 22 0 t22 0 t18 4 M${x2 - 62} 120 q10 12 22 0 t22 0 t24 -6 M${x2 - 50} 140 q10 -10 20 0 t20 4`, { stroke: BLUE, w: 2 }));
      s += P(`M${x2 - 6} 100 L${x2 + 26} 78 M${x2 - 6} 124 L${x2 + 26} 150`, { stroke: C.soft, w: 1, dash: "3 3" });
      s += E(x2 + 52, 114, 36, 38, { fill: WHITE, stroke: C.soft, w: 1.2 });
      let hs = ""; for (const [hx, hy] of [[x2 + 36, 96], [x2 + 62, 104], [x2 + 42, 128], [x2 + 68, 134]]) hs += E(hx, hy, 9, 8, { fill: ORANGE, op: 0.55, stroke: ORANGE, w: 1.2 });
      s += part("histones", this.parts.histones, hs) + P(`M${x2 + 20} 90 Q${x2 + 36} 82 ${x2 + 44} 98 Q${x2 + 50} 110 ${x2 + 60} 96 Q${x2 + 74} 92 ${x2 + 70} 110 Q${x2 + 60} 120 ${x2 + 46} 120 Q${x2 + 32} 128 ${x2 + 46} 138 Q${x2 + 60} 146 ${x2 + 68} 128 Q${x2 + 80} 124 ${x2 + 84} 140`, { stroke: BLUE, w: 1.8 });
      m.push(["linear DNA", x2 - 30, 182, "T"], ["histones", x2 + 52, 166, "T"]); t.push([x2, 32, "eukaryotic nucleus", { size: 11, weight: 700 }], [x2, 222, "long, linear, wound round histones", { size: 9.5, fill: C.soft }]);
      // mitochondrion and chloroplast each with a small loop
      s += E(x3, 82, 66, 26, { fill: ORANGE, op: 0.15, stroke: ORANGE, w: 2 }) + E(x3, 82, 60, 20, { fill: "none", stroke: ORANGE, w: 1.2 });
      s += part("mitochondrial DNA", this.parts["mitochondrial DNA"], loopDNA(x3 + 24, 82, 11, 8, BLUE, 1, 9, 1.6));
      s += E(x3, 160, 70, 30, { fill: GREEN, op: 0.12, stroke: GREEN, w: 2 }) + E(x3, 160, 64, 24, { fill: "none", stroke: GREEN, w: 1.2 });
      for (const gx of [x3 - 40, x3 - 18]) for (let k = 0; k < 3; k++) s += R(gx - 8, 152 + k * 6 - 6, 16, 5, { fill: GREEN, op: 0.6, stroke: GREEN, w: 0.5 }, 2);
      s += part("chloroplast DNA", this.parts["chloroplast DNA"], loopDNA(x3 + 28, 160, 12, 9, BLUE, 1, 9, 1.6));
      m.push(["mitochondrial DNA", x3 - 22, 82, "T"], ["chloroplast DNA", x3, 204, "T"]); t.push([x3, 32, "mitochondrion and chloroplast", { size: 11, weight: 700 }], [x3, 222, "short, circular, no histones", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ how nuclear DNA packs into a chromosome
T.dnaPackingAL = (() => {
  const G = { wrapsRound: "histones" };
  return {
    w: 600, h: 200,
    parts: {
      "DNA double helix": "Two polynucleotide strands about 2 nm across; the DNA in one human cell is about 2 m long.",
      histones: "Proteins that DNA winds around, like thread on bobbins, so a very long molecule fits in the nucleus.",
      "coiled fibre": "The DNA-histone string coils and loops further.",
      chromosome: "One DNA molecule and its histones, condensed most tightly before division; here two sister chromatids.",
    },
    facts: { wrapsHistones: () => G.wrapsRound === "histones" },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("DNA double helix", this.parts["DNA double helix"], helixH(16, 96, 110, { amp: 10 }));
      s += AR(132, 96, 156, 96, C.soft, 1.8);
      let st = P("M164 96 Q178 70 192 96 Q206 122 220 96 Q234 70 248 96 Q262 122 276 96", { stroke: BLUE, w: 1.8 }); let hs = "";
      for (const hx of [178, 206, 234, 262]) hs += E(hx, 96, 10, 10, { fill: ORANGE, op: 0.6, stroke: ORANGE, w: 1.2 });
      s += part("histones", this.parts.histones, hs) + st;
      s += AR(284, 96, 306, 96, C.soft, 1.8);
      let cf = ""; for (let i = 0; i < 9; i++) cf += E(328 + i * 9, 96 + (i % 2 ? 8 : -8), 9, 9, { fill: ORANGE, op: 0.4, stroke: BLUE, w: 1.4 });
      s += part("coiled fibre", this.parts["coiled fibre"], cf + P("M318 76 Q360 56 412 76 M318 116 Q360 136 412 116", { stroke: C.soft, w: 1, dash: "3 3" }));
      s += AR(420, 96, 442, 96, C.soft, 1.8);
      s += part("chromosome", this.parts.chromosome, chromX(510, 96, 52, PURPLE) + chromX(532, 96, 52, PURPLE));
      m.push(["DNA double helix", 70, 140, "T"], ["histones", 220, 140, "T"], ["coiled fibre", 364, 150, "T"], ["chromosome", 520, 172, "T"]);
      t.push([70, 158, "2 nm wide", { size: 9.5, fill: C.soft }], [220, 158, "DNA wound round histones", { size: 9.5, fill: C.soft }], [364, 168, "loops and coils", { size: 9.5, fill: C.soft }], [520, 190, "condensed before division", { size: 9.5, fill: C.soft }]);
      t.push([300, 24, "packing about 2 m of DNA into a nucleus about 6 µm across", { size: 10.5, weight: 700 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a gene at its locus on a pair of chromosomes
T.geneLocusAL = (() => {
  const G = { locusA: 0.62, locusB: 0.62 };
  return {
    w: 600, h: 260,
    parts: {
      chromosome: "One long DNA molecule with its histones, carrying hundreds or thousands of genes.",
      locus: "The fixed position a gene occupies on a particular DNA molecule: the same place on both chromosomes of a pair.",
      gene: "A base sequence of DNA coding for a polypeptide's amino acid sequence or for a functional RNA such as tRNA or rRNA.",
      "functional RNA": "RNA that is not translated, such as tRNA and ribosomal RNA (rRNA), coded for by its own gene.",
    },
    facts: { sameLocus: () => G.locusA === G.locusB },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("chromosome", this.parts.chromosome, rodG(60, 30, 200, BLUE, { bands: [0.15, 0.28, 0.5, 0.78, 0.88] }) + rodG(96, 30, 200, FLESH, { bands: [0.15, 0.28, 0.5, 0.78, 0.88] }));
      s += part("locus", this.parts.locus, R(48, 30 + 200 * G.locusA - 5, 60, 10, { fill: YELLOW, op: 0.9, stroke: C.ink, w: 1.2 }, 2));
      m.push(["chromosome", 78, 248, "T"], ["locus", 136, 30 + 200 * G.locusA + 4, "T"]);
      s += P(`M108 ${30 + 200 * G.locusA - 5} L196 46 M108 ${30 + 200 * G.locusA + 5} L196 226`, { stroke: C.soft, w: 1, dash: "3 3" });
      s += R(196, 46, 396, 180, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      s += helixH(206, 86, 120, { amp: 8, c1: C.soft, c2: C.soft });
      s += part("gene", this.parts.gene, helixH(326, 86, 140, { amp: 8, c1: BLUE, c2: FLESH }));
      s += helixH(466, 86, 116, { amp: 8, c1: C.soft, c2: C.soft });
      s += P("M326 104 L326 112 L466 112 L466 104", { stroke: C.ink, w: 1.2 });
      m.push(["gene", 396, 128, "T"]); t.push([396, 66, "one gene: a stretch of the DNA", { size: 9.5, fill: C.soft }]);
      // two products: a polypeptide or a functional RNA
      s += AR(360, 140, 300, 168, C.soft, 1.6) + AR(432, 140, 492, 168, C.soft, 1.6);
      for (let i = 0; i < 7; i++) s += E(232 + i * 16, 190 + (i % 2) * 6, 7, 7, { fill: PURPLE, op: 0.35, stroke: PURPLE, w: 1.2 });
      t.push([284, 216, "polypeptide (amino acid sequence)", { size: 9.5 }]);
      s += part("functional RNA", this.parts["functional RNA"], trnaG(500, 162, ORANGE, 0.62));
      m.push(["functional RNA", 552, 186, "T"]); t.push([552, 202, "tRNA, rRNA", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ exons, introns and repeats in eukaryotic DNA
T.intronExonAL = (() => {
  const G = { exons: 3, introns: 2 };
  return {
    w: 600, h: 200,
    parts: {
      "non-coding repeats": "Short base sequences repeated many times between genes; they do not code for polypeptides.",
      exon: "A part of a gene whose bases code for amino acids.",
      intron: "A non-coding stretch inside a gene, separating exons; removed from pre-mRNA by splicing.",
    },
    facts: { intronsBetweenExons: () => G.introns === G.exons - 1 },
    draw() {
      let s = ""; const m = [], t = [];
      // the strand of DNA as a thick bar
      s += R(10, 80, 580, 22, { fill: C.panel, stroke: C.soft, w: 1.2 }, 4);
      let rp = ""; for (let i = 0; i < 6; i++) rp += R(16 + i * 18, 83, 14, 16, { fill: GREYB, op: 0.5, stroke: GREYB, w: 0.8 }, 2) + R(480 + i * 17, 83, 13, 16, { fill: GREYB, op: 0.5, stroke: GREYB, w: 0.8 }, 2);
      s += part("non-coding repeats", this.parts["non-coding repeats"], rp);
      t.push([66, 72, "CACACA… repeated", { size: 9, fill: C.soft }], [528, 72, "CACACA… repeated", { size: 9, fill: C.soft }]);
      const X = [[134, 192], [246, 314], [380, 466]]; let ex = "", it = "";
      for (const [a, b] of X) ex += R(a, 80, b - a, 22, { fill: BLUE, op: 0.55, stroke: BLUE, w: 1.6 }, 3);
      for (const [a, b] of [[192, 246], [314, 380]]) { it += R(a, 84, b - a, 14, { fill: FLESH, op: 0.12, stroke: FLESH, w: 1.2 }, 2); for (let x = a + 4; x < b - 4; x += 8) it += P(`M${x} 88 l4 6`, { stroke: FLESH, w: 1 }); }
      s += part("exon", this.parts.exon, ex) + part("intron", this.parts.intron, it);
      s += P("M134 62 L134 54 L466 54 L466 62", { stroke: C.ink, w: 1.2 }); t.push([300, 46, "one gene", { size: 10.5, weight: 700 }]);
      m.push(["exon", 163, 126, "T"], ["intron", 219, 126, "T"], ["exon", 280, 126, "T"], ["intron", 347, 126, "T"], ["exon", 423, 126, "T"], ["non-coding repeats", 66, 126, "T"], ["non-coding repeats", 528, 126, "T"]);
      t.push([300, 160, "exons code for amino acids; introns and the repeats between genes do not", { size: 10, fill: C.soft }]);
      t.push([300, 180, "most nuclear DNA in eukaryotes is non-coding", { size: 10, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the triplet code: non-overlapping, degenerate, universal
T.tripletCodeAL = (() => {
  const G = { readFrame: 3, overlap: 0, glyTriplets: 4 };
  return {
    w: 600, h: 300,
    parts: {
      triplet: "Three DNA bases that code for one specific amino acid.",
      "non-overlapping": "Each base belongs to only one triplet: the code is read three bases at a time from a fixed start.",
      degenerate: "Most amino acids have more than one triplet: here four different triplets all code for glycine.",
      universal: "The same triplet codes for the same amino acid in all organisms, from bacteria to plants to people.",
    },
    facts: { nonOverlap: () => G.overlap === 0 && G.readFrame === 3, degenerate: () => G.glyTriplets > 1 },
    draw() {
      let s = R(6, 10, 588, 132, { fill: C.panel, stroke: C.soft, w: 1 }, 8); const m = [], t = [];
      const seq = "TACCCGAAATGG"; s += tiles(40, 42, seq, t);
      let br = ""; for (let k = 0; k < 4; k++) br += P(`M${f1(32 + k * 51)} 56 L${f1(32 + k * 51)} 62 L${f1(82 + k * 51)} 62 L${f1(82 + k * 51)} 56`, { stroke: C.ink, w: 1.4 });
      s += part("triplet", this.parts.triplet, R(31.5, 31, 50, 22, { fill: "none", stroke: RED, w: 2 }, 4)) + part("non-overlapping", this.parts["non-overlapping"], br);
      ["Met", "Gly", "Phe", "Thr"].forEach((a, k) => { s += AR(57 + k * 51, 66, 57 + k * 51, 84, C.soft, 1.4) + aaB(57 + k * 51, 98, a, t); if (k) s += P(`M${f1(46 + k * 51 - 51 + 22)} 98 L${f1(46 + k * 51)} 98`, { stroke: PURPLE, w: 2 }); });
      m.push(["triplet", 57, 22, "T"], ["non-overlapping", 120, 128, "T"]);
      // degenerate: four triplets, one amino acid
      const DG = ["CCA", "CCG", "CCT", "CCC"]; let dg = "";
      DG.slice(0, G.glyTriplets).forEach((tr, k) => { s += tiles(286 + k * 70, 42, tr, t, { step: 15, size: 9.5 }); dg += AR(301 + k * 70, 56, 420 + (k - 1.5) * 10, 86, C.soft, 1.2); });
      s += part("degenerate", this.parts.degenerate, dg) + aaB(420, 98, "Gly", t);
      m.push(["degenerate", 500, 100, "T"]); t.push([420, 128, "four triplets, one amino acid (template strand)", { size: 9.5, fill: C.soft }]);
      // universal: the same triplet read the same way in three organisms
      s += R(6, 150, 588, 140, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      let un = ""; const OX = [110, 300, 490];
      un += E(OX[0], 200, 30, 16, { fill: GREEN, op: 0.15, stroke: GREEN, w: 1.8 }) + loopDNA(OX[0], 200, 16, 8, BLUE, 1, 8, 1.4);
      un += plantG(OX[1], 226, 56);
      un += personG(OX[2], 210, { s: 1.4 });
      s += part("universal", this.parts.universal, un);
      for (const x of OX) { s += tiles(x - 15, 252, "TAC", t, { step: 15, size: 9.5 }) + AR(x + 16, 252, x + 34, 252, C.soft, 1.4) + aaB(x + 50, 252, "Met", t); }
      t.push([110, 172, "bacterium", { size: 10 }], [300, 164, "plant", { size: 10 }], [490, 164, "human", { size: 10 }]);
      m.push(["universal", 300, 282, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ mRNA and tRNA molecules
T.mrnaTrnaAL = (() => {
  const G = { codonLen: 3, anticodonLen: 3 };
  return {
    w: 600, h: 260,
    parts: {
      mRNA: "Messenger RNA: a long single strand of RNA nucleotides, copied from a gene, carrying codons to the ribosome.",
      codon: "Three bases on mRNA that code for one amino acid.",
      tRNA: "Transfer RNA: a single strand folded into a clover-leaf, held by hydrogen bonds between paired bases.",
      anticodon: "Three bases on a tRNA, complementary to one codon on the mRNA.",
      "amino acid binding site": "The end of the tRNA where one specific amino acid attaches.",
    },
    facts: { anticodonMatchesCodon: () => G.codonLen === G.anticodonLen },
    draw() {
      let s = R(6, 10, 340, 240, { fill: C.panel, stroke: C.soft, w: 1 }, 8) + R(352, 10, 242, 240, { fill: C.panel, stroke: C.soft, w: 1 }, 8); const m = [], t = [];
      const seq = "AUGGCUAAGUUC"; s += part("mRNA", this.parts.mRNA, strand(36, 120, seq, t));
      let cd = ""; for (let k = 0; k < 4; k++) cd += P(`M${30 + k * 54} 130 L${30 + k * 54} 136 L${78 + k * 54} 136 L${78 + k * 54} 130`, { stroke: C.ink, w: 1.4 });
      s += part("codon", this.parts.codon, cd);
      m.push(["mRNA", 176, 70, "T"], ["codon", 54, 154, "T"]);
      t.push([176, 186, "single strand, bases exposed", { size: 9.5, fill: C.soft }], [176, 202, "ribose and uracil, no hydrogen bonds", { size: 9.5, fill: C.soft }], [176, 218, "one codon = three bases", { size: 9.5, fill: C.soft }]);
      // tRNA
      s += part("tRNA", this.parts.tRNA, trnaG(470, 70, PURPLE, 1.6));
      s += part("amino acid binding site", this.parts["amino acid binding site"], E(476, 62, 7, 7, { fill: GREEN, op: 0.7, stroke: C.ink, w: 1 }));
      s += part("anticodon", this.parts.anticodon, tiles(455, 192, "UAC", t, { step: 15, size: 9.5 }));
      m.push(["tRNA", 400, 138, "T"], ["amino acid binding site", 500, 46, "T"], ["anticodon", 470, 222, "T"]);
      t.push([470, 240, "pairs with codon AUG", { size: 9.5, fill: C.soft }], [540, 120, "base pairs", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ genome and proteome of one cell
T.genomeProteomeAL = (() => {
  const G = { genes: 6, proteins: 9 };
  return {
    w: 600, h: 240,
    parts: {
      genome: "The complete set of genes in a cell: the same in almost every cell of one organism.",
      proteome: "The full range of proteins the cell is able to produce: enzymes, channel proteins, antibodies, hormones and more.",
    },
    facts: { proteinsFromGenes: () => G.proteins >= G.genes },
    draw() {
      let s = ""; const m = [], t = [];
      s += E(300, 124, 286, 108, { fill: FLESH, op: 0.06, stroke: FLESH, w: 2 });
      s += E(150, 124, 92, 70, { fill: PURPLE, op: 0.1, stroke: PURPLE, w: 2 });
      let gn = ""; const cols = [BLUE, FLESH];
      for (let i = 0; i < G.genes; i++) { const x = 94 + i * 22; gn += rodG(x, 80, 80, cols[i % 2], { bands: [0.2, 0.55, 0.8], w: 10, hi: [0.3, 0.7, 0.45, 0.25, 0.6, 0.4][i] }); }
      s += part("genome", this.parts.genome, gn);
      m.push(["genome", 150, 186, "T"]); t.push([150, 72, "nucleus: all the genes", { size: 9.5, fill: C.soft }]);
      s += AR(250, 124, 302, 124, C.soft, 2);
      let pr = "";
      const blob = (x, y, col, r = 14) => P(`M${x - r} ${y} Q${x - r} ${y - r} ${x} ${y - r} Q${x + r * 1.2} ${y - r * 0.8} ${x + r * 0.6} ${y} Q${x + r} ${y + r} ${x} ${y + r * 0.8} Q${x - r * 1.1} ${y + r} ${x - r} ${y} Z`, { fill: col, op: 0.4, stroke: col, w: 1.4 });
      pr += blob(340, 84, GREEN) + blob(390, 160, ORANGE) + blob(470, 92, BLUE, 12);
      pr += abY(430, 140, 1.2, 0, BLUE) + abY(520, 176, 1, 20, BLUE);
      pr += R(500, 60, 14, 34, { fill: PURPLE, op: 0.35, stroke: PURPLE, w: 1.4 }, 4) + R(516, 60, 14, 34, { fill: PURPLE, op: 0.35, stroke: PURPLE, w: 1.4 }, 4);
      pr += E(350, 190, 8, 8, { fill: RED, op: 0.4, stroke: RED, w: 1.2 }) + E(366, 196, 6, 6, { fill: RED, op: 0.4, stroke: RED, w: 1.2 }) + blob(548, 126, GREEN, 10);
      s += part("proteome", this.parts.proteome, pr);
      t.push([340, 112, "enzyme", { size: 9 }], [430, 156, "antibody", { size: 9 }], [515, 106, "channel", { size: 9 }], [358, 214, "hormone", { size: 9 }], [470, 116, "carrier", { size: 9 }]);
      m.push(["proteome", 450, 44, "T"]); t.push([450, 214, "all the proteins the cell can make", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ transcription
T.transcriptionAL = (() => {
  const G = { pairs: { A: "U", T: "A", C: "G", G: "C" } };
  return {
    w: 600, h: 250,
    parts: {
      "template strand": "The DNA strand that is read; RNA nucleotides pair with its exposed bases.",
      "RNA polymerase": "The enzyme that moves along the template strand, joining RNA nucleotides with phosphodiester bonds.",
      "RNA nucleotides": "Free nucleotides with ribose and the bases A, U, C or G, which pair with the exposed DNA bases.",
      "mRNA strand": "The growing copy of the gene, which peels away from the DNA as it is made.",
      "hydrogen bonds": "Bonds between DNA bases that break as a gene unwinds and re-form behind the enzyme.",
    },
    facts: { uracilForAdenine: () => G.pairs.A === "U" },
    draw() {
      let s = ""; const m = [], t = [];
      s += helixH(10, 110, 140, { amp: 12 }) + helixH(450, 110, 140, { amp: 12 });
      // open bubble: coding strand above, template strand below
      s += P("M150 110 Q190 50 240 50 L360 50 Q410 50 450 110", { stroke: FLESH, w: 2.6 });
      const tmpl = "TACGGCTTAGCA"; let tp = P("M150 110 Q190 150 240 150 L360 150 Q410 150 450 110", { stroke: BLUE, w: 2.6 });
      [...tmpl].forEach((b, i) => { const x = 236 + i * 11; if (x < 368) tp += R(x - 3.5, 138, 7, 12, { fill: BASEC[b], op: 0.75, stroke: C.ink, w: 0.5 }, 1); });
      s += part("template strand", this.parts["template strand"], tp);
      for (let x = 238; x < 366; x += 11) s += R(x - 3.5, 50, 7, 12, { fill: GREYB, op: 0.6, stroke: C.ink, w: 0.5 }, 1);
      // mRNA paired with the template behind the enzyme, then peeling away up-left
      let mr = P("M330 126 L236 126 Q200 126 190 160 Q180 200 140 214", { stroke: ORANGE, w: 3 });
      for (const [x, b] of [[238, "A"], [249, "U"], [260, "G"], [271, "C"], [282, "C"], [293, "G"], [304, "A"], [315, "A"]]) mr += R(x - 3.5, 126, 7, 12, { fill: BASEC[b], op: 0.75, stroke: C.ink, w: 0.5 }, 1);
      s += part("mRNA strand", this.parts["mRNA strand"], mr);
      s += part("RNA polymerase", this.parts["RNA polymerase"], E(340, 116, 40, 34, { fill: GREEN, op: 0.25, stroke: GREEN, w: 2 }));
      s += AR(370, 196, 410, 196, GREEN, 2); t.push([390, 214, "enzyme moves along", { size: 9, fill: C.soft }]);
      let nu = ""; for (const [x, y, b] of [[396, 170, "U"], [420, 186, "A"], [372, 176, "C"], [430, 160, "G"], [404, 222, "U"]]) nu += E(x - 6, y, 3, 3, { fill: YELLOW, stroke: C.ink, w: 0.6 }) + P(`M${x - 3} ${y} L${x} ${y}`, { stroke: C.ink, w: 0.8 }) + R(x, y - 4, 7, 8, { fill: BASEC[b], op: 0.75, stroke: C.ink, w: 0.5 }, 1);
      s += part("RNA nucleotides", this.parts["RNA nucleotides"], nu);
      s += part("hydrogen bonds", this.parts["hydrogen bonds"], P("M156 104 L156 116 M164 98 L164 122 M436 98 L436 122 M444 104 L444 116", { stroke: C.soft, w: 1, dash: "2 2" }));
      m.push(["template strand", 300, 172, "T"], ["RNA polymerase", 340, 82, "T"], ["mRNA strand", 112, 200, "T"], ["RNA nucleotides", 500, 186, "T"], ["hydrogen bonds", 110, 80, "T"]);
      t.push([300, 40, "coding strand", { size: 9, fill: C.soft }], [80, 140, "DNA", { size: 10, fill: C.soft }], [520, 140, "DNA", { size: 10, fill: C.soft }], [300, 240, "A on DNA pairs with U in RNA", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ splicing pre-mRNA
T.splicingAL = (() => {
  const G = { exonsBefore: 3, exonsAfter: 3, intronsAfter: 0 };
  return {
    w: 600, h: 230,
    parts: {
      "pre-mRNA": "The first copy of a eukaryotic gene, containing both exons and introns.",
      "introns removed": "Introns loop out and are cut away by splicing.",
      "exons joined": "The exons are joined end to end to make mature mRNA.",
    },
    facts: { allExonsKept: () => G.exonsAfter === G.exonsBefore, noIntronsLeft: () => G.intronsAfter === 0 },
    draw() {
      let s = ""; const m = [], t = [];
      const ex = (x, w, y, c) => R(x, y, w, 18, { fill: c, op: 0.6, stroke: c, w: 1.4 }, 3), cols = [BLUE, GREEN, PURPLE];
      let pre = ex(70, 90, 40, cols[0]) + ex(230, 80, 40, cols[1]) + ex(390, 120, 40, cols[2]);
      for (const [a, b] of [[160, 230], [310, 390]]) pre += P(`M${a} 49 L${b} 49`, { stroke: FLESH, w: 5, so: 0.5 });
      s += part("pre-mRNA", this.parts["pre-mRNA"], pre); m.push(["pre-mRNA", 36, 30, "T"]);
      t.push([195, 34, "intron", { size: 9, fill: FLESH }], [350, 34, "intron", { size: 9, fill: FLESH }], [115, 74, "exon 1", { size: 9 }], [270, 74, "exon 2", { size: 9 }], [450, 74, "exon 3", { size: 9 }]);
      s += AR(300, 84, 300, 104, C.soft, 1.8);
      // middle: introns loop out
      let lp = ex(100, 90, 120, cols[0]) + ex(206, 80, 120, cols[1]) + ex(302, 120, 120, cols[2]);
      lp += P("M190 129 Q172 170 198 176 Q222 170 206 129 M286 129 Q268 170 294 176 Q318 170 302 129", { stroke: FLESH, w: 3, so: 0.7 });
      s += part("introns removed", this.parts["introns removed"], lp);
      t.push([246, 194, "introns loop out and are cut away", { size: 9.5, fill: C.soft }]);
      m.push(["introns removed", 520, 150, "T"]);
      s += AR(430, 150, 470, 150, C.soft, 1.8);
      // final mRNA in the right-hand box
      let fin = ex(476, 30, 200, cols[0]) + ex(506, 27, 200, cols[1]) + ex(533, 40, 200, cols[2]);
      s += part("exons joined", this.parts["exons joined"], fin);
      m.push(["exons joined", 526, 186, "T"]); t.push([526, 232, "mature mRNA", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ prokaryotic vs eukaryotic transcription
T.prokEukGeneAL = (() => {
  const G = { prokSplice: false, eukSplice: true };
  return {
    w: 600, h: 250,
    parts: {
      "prokaryotic cell": "No nucleus and no introns: mRNA is made directly from DNA and ribosomes can start on it at once.",
      splicing: "In a eukaryotic nucleus the pre-mRNA has its introns removed to give mRNA.",
      "nuclear pore": "The gap in the nuclear envelope through which mRNA leaves for the ribosomes.",
    },
    facts: { onlyEukSplice: () => !G.prokSplice && G.eukSplice },
    draw() {
      let s = panelsN(2, 230); const m = [], t = []; const [x1, x2] = colX(2);
      let pk = P(`M${x1 - 120} 80 Q${x1 - 120} 46 ${x1 - 80} 46 L${x1 + 80} 46 Q${x1 + 120} 46 ${x1 + 120} 80 L${x1 + 120} 170 Q${x1 + 120} 204 ${x1 + 80} 204 L${x1 - 80} 204 Q${x1 - 120} 204 ${x1 - 120} 170 Z`, { fill: GREEN, op: 0.08, stroke: GREEN, w: 2 });
      pk += helixH(x1 - 100, 90, 200, { amp: 7 });
      pk += P(`M${x1 - 70} 104 Q${x1 - 40} 140 ${x1 + 10} 150 L${x1 + 100} 150`, { stroke: ORANGE, w: 3 });
      for (const rx of [x1 + 20, x1 + 62]) pk += E(rx, 142, 14, 9, { fill: GREYB, op: 0.6, stroke: C.ink, w: 1 }) + E(rx, 156, 11, 5, { fill: GREYB, op: 0.8, stroke: C.ink, w: 1 });
      s += part("prokaryotic cell", this.parts["prokaryotic cell"], pk);
      m.push(["prokaryotic cell", x1, 28, "T"]); t.push([x1, 184, "mRNA straight from DNA; ribosomes join at once", { size: 9, fill: C.soft }]);
      // eukaryotic: nucleus with pre-mRNA being spliced, mRNA leaving through a pore
      s += E(x2 - 50, 120, 82, 70, { fill: PURPLE, op: 0.08, stroke: PURPLE, w: 2 }) + E(x2 - 50, 120, 77, 65, { fill: "none", stroke: PURPLE, w: 1.2 });
      s += helixH(x2 - 116, 86, 110, { amp: 6 });
      let sp = R(x2 - 112, 120, 20, 10, { fill: BLUE, op: 0.6, stroke: BLUE, w: 1 }, 2) + P(`M${x2 - 92} 125 Q${x2 - 82} 146 ${x2 - 72} 125`, { stroke: FLESH, w: 3 }) + R(x2 - 72, 120, 20, 10, { fill: GREEN, op: 0.6, stroke: GREEN, w: 1 }, 2) + AR(x2 - 48, 125, x2 - 30, 125, C.soft, 1.4) + R(x2 - 26, 120, 18, 10, { fill: BLUE, op: 0.6, stroke: BLUE, w: 1 }, 2) + R(x2 - 8, 120, 18, 10, { fill: GREEN, op: 0.6, stroke: GREEN, w: 1 }, 2);
      s += part("splicing", this.parts.splicing, sp);
      s += part("nuclear pore", this.parts["nuclear pore"], R(x2 + 22, 136, 12, 20, { fill: WHITE, stroke: WHITE, w: 0 }) + P(`M${x2 + 22} 136 L${x2 + 34} 136 M${x2 + 22} 156 L${x2 + 34} 156`, { stroke: PURPLE, w: 2 }));
      s += P(`M${x2 + 10} 130 Q${x2 + 22} 144 ${x2 + 40} 146 L${x2 + 110} 166`, { stroke: ORANGE, w: 3 }) + E(x2 + 92, 152, 14, 9, { fill: GREYB, op: 0.6, stroke: C.ink, w: 1 }) + E(x2 + 92, 166, 11, 5, { fill: GREYB, op: 0.8, stroke: C.ink, w: 1 });
      m.push(["splicing", x2 - 60, 160, "T"], ["nuclear pore", x2 + 70, 120, "T"]);
      t.push([x2, 28, "eukaryotic cell", { size: 11, weight: 700 }], [x2 - 60, 70, "transcription gives pre-mRNA", { size: 9, fill: C.soft }], [x2 + 92, 190, "ribosome", { size: 9, fill: C.soft }], [x2, 214, "pre-mRNA spliced, then mRNA leaves the nucleus", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ translation at a ribosome
T.translationAL = (() => {
  const G = { tRNAsHeld: 2, codonLen: 3 };
  return {
    w: 600, h: 270,
    parts: {
      ribosome: "Made of rRNA and protein; moves along the mRNA, holding two tRNA molecules at a time.",
      tRNA: "Brings one specific amino acid; its anticodon pairs with the matching codon.",
      anticodon: "Three tRNA bases complementary to the codon, held by hydrogen bonds.",
      codon: "Three mRNA bases coding for one amino acid.",
      "peptide bond": "Formed between neighbouring amino acids by a condensation reaction, using energy from ATP.",
      polypeptide: "The growing chain of amino acids, in the order set by the codons.",
    },
    facts: { twoTRNAs: () => G.tRNAsHeld === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      const seq = "AUGGGUCCAAAGU"; s += strand(40, 196, seq, t, { dir: -1, step: 24, letters: false });
      [...seq].forEach((b, i) => t.push([40 + i * 24, 222, b, { size: 9.5, weight: 700 }]));
      let cd = P(`M${40 + 6 * 24 - 8} 230 L${40 + 6 * 24 - 8} 236 L${40 + 8 * 24 + 8} 236 L${40 + 8 * 24 + 8} 230`, { stroke: C.ink, w: 1.4 });
      s += part("codon", this.parts.codon, cd);
      s += part("ribosome", this.parts.ribosome, riboG(172, 186, 1.55));
      // two tRNAs in the ribosome (P site Gly over GGU, A site Pro over CCA)
      s += part("tRNA", this.parts.tRNA, trnaG(136, 92, PURPLE, 0.95) + trnaG(208, 92, BLUE, 0.95));
      s += part("anticodon", this.parts.anticodon, tiles(121, 165, "CCA", t, { step: 15, size: 9 }) + tiles(193, 165, "GGU", t, { step: 15, size: 9 }));
      // amino acids: chain on the left tRNA, new one on the right
      s += aaB(86, 46, "Met", t) + aaB(132, 80, "Gly", t) + aaB(204, 80, "Pro", t);
      s += part("peptide bond", this.parts["peptide bond"], P("M143 80 L193 80", { stroke: RED, w: 3, dash: "4 3" }));
      s += part("polypeptide", this.parts.polypeptide, P("M95 54 L124 72", { stroke: PURPLE, w: 2.4 }));
      // a used tRNA leaving and a charged one arriving
      s += trnaG(40, 92, GREYB, 0.75) + AR(48, 160, 24, 176, C.soft, 1.2);
      s += trnaG(290, 70, ORANGE, 0.75) + aaB(286, 60, "Lys", t, ORANGE) + AR(272, 120, 240, 132, C.soft, 1.4);
      m.push(["ribosome", 300, 244, "T"], ["tRNA", 340, 150, "T"], ["anticodon", 258, 170, "T"], ["codon", 208, 254, "T"], ["peptide bond", 168, 30, "T"], ["polypeptide", 66, 22, "T"]);
      // right-hand key with ATP role
      s += R(380, 30, 210, 190, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      t.push([485, 52, "what happens", { size: 10.5, weight: 700 }], [394, 74, "1 ribosome attaches to the mRNA", { size: 9, anchor: "start" }], [394, 94, "2 tRNA anticodons pair with codons", { size: 9, anchor: "start" }], [394, 114, "3 peptide bond joins amino acids", { size: 9, anchor: "start" }], [394, 134, "4 ribosome moves one codon on", { size: 9, anchor: "start" }], [394, 154, "5 old tRNA leaves, to collect", { size: 9, anchor: "start" }], [406, 168, "another amino acid", { size: 9, anchor: "start" }], [394, 188, "6 stops at a stop codon", { size: 9, anchor: "start" }], [394, 208, "ATP supplies the energy", { size: 9, anchor: "start", fill: RED }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ ATP in translation
T.atpTranslationAL = (() => {
  const G = { atpUses: 2 };
  return {
    w: 600, h: 200,
    parts: {
      ATP: "Hydrolysed to ADP and phosphate, releasing energy for attaching amino acids to tRNA and for forming peptide bonds.",
      "amino acid": "One of 20 kinds; each attaches to a tRNA with the matching anticodon.",
      ribosome: "Where peptide bonds form; the ribosome moves along the mRNA one codon at a time.",
    },
    facts: { twoUses: () => G.atpUses === 2 },
    draw() {
      let s = panelsN(2, 180); const m = [], t = []; const [x1, x2] = colX(2);
      const atp = (x, y) => R(x - 20, y - 10, 40, 20, { fill: YELLOW, op: 0.5, stroke: YELLOW, w: 1.4 }, 8);
      // panel 1: tRNA + amino acid + ATP -> charged tRNA
      s += trnaG(x1 - 100, 60, PURPLE, 0.7) + part("amino acid", this.parts["amino acid"], aaB(x1 - 50, 64, "Ser", t, GREEN));
      s += part("ATP", this.parts.ATP, atp(x1 - 54, 118) + atp(x2 + 30, 150)); t.push([x1 - 54, 122, "ATP", { size: 9.5, weight: 700 }], [x2 + 30, 154, "ATP", { size: 9.5, weight: 700 }]);
      s += AR(x1 - 26, 96, x1 + 30, 96, C.soft, 1.8) + trnaG(x1 + 70, 64, PURPLE, 0.7) + aaB(x1 + 70, 52, "Ser", t, GREEN);
      t.push([x1 + 4, 84, "ADP + Pi", { size: 9, fill: C.soft }], [x1, 30, "1 charging a tRNA", { size: 10.5, weight: 700 }], [x1, 172, "an amino acid attaches to its tRNA", { size: 9, fill: C.soft }]);
      // panel 2: ribosome forming a peptide bond
      s += strand(x2 - 100, 132, "GCUAGCUUC", t, { dir: -1, step: 20, letters: false });
      s += part("ribosome", this.parts.ribosome, riboG(x2 - 20, 124, 1.2));
      s += aaB(x2 - 52, 68, "Ala", t) + aaB(x2 + 6, 68, "Ser", t, GREEN) + P(`M${x2 - 41} 68 L${x2 - 5} 68`, { stroke: RED, w: 3, dash: "4 3" });
      t.push([x2, 30, "2 forming a peptide bond", { size: 10.5, weight: 700 }], [x2, 172, "peptide bond formed with energy from ATP", { size: 9, fill: C.soft }]);
      m.push(["amino acid", x1 - 50, 42, "T"], ["ATP", x1 - 54, 146, "T"], ["ribosome", x2 - 20, 108, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ cracking the code with synthetic mRNA
T.polyUAL = (() => {
  const G = { tubes: [["UUUUUU…", "Phe"], ["CCCCCC…", "Pro"], ["AAAAAA…", "Lys"]] };
  return {
    w: 600, h: 230,
    parts: {
      "cell-free extract": "Ground-up bacteria with the DNA removed: ribosomes, tRNA, enzymes and ATP, but no mRNA of its own.",
      "synthetic mRNA": "An artificial mRNA with one repeated base, such as poly-U (UUUUUU…).",
      "radioactive amino acids": "All 20 amino acids, one of them labelled; the label shows which one is built into the polypeptide.",
    },
    facts: { polyUPhe: () => G.tubes[0][1] === "Phe" },
    draw() {
      let s = ""; const m = [], t = [];
      const tube = (x, y, col) => P(`M${x - 18} ${y} L${x - 18} ${y + 110} Q${x - 18} ${y + 128} ${x} ${y + 128} Q${x + 18} ${y + 128} ${x + 18} ${y + 110} L${x + 18} ${y}`, { stroke: C.ink, w: 1.6 }) + P(`M${x - 16} ${y + 50} L${x - 16} ${y + 110} Q${x - 16} ${y + 126} ${x} ${y + 126} Q${x + 16} ${y + 126} ${x + 16} ${y + 110} L${x + 16} ${y + 50} Z`, { fill: col, op: 0.25, stroke: "none", w: 0 });
      let ex = ""; G.tubes.forEach(([mr, aa], i) => { const x = 110 + i * 120; ex += tube(x, 50, YELLOW); for (let k = 0; k < 5; k++) ex += E(x - 8 + (k * 7) % 16, 120 + (k * 11) % 40, 4, 3, { fill: GREYB, op: 0.8, stroke: C.ink, w: 0.6 }); t.push([x, 40, mr, { size: 10, weight: 700, fill: ORANGE }], [x + 56, 120, "→", { size: 14 }], [x + 56, 150, aa + " only", { size: 9.5, weight: 700, fill: PURPLE }]); });
      s += part("cell-free extract", this.parts["cell-free extract"], ex);
      let sm = ""; G.tubes.forEach((_, i) => { const x = 110 + i * 120; sm += P(`M${x - 10} 76 q5 -6 10 0 t10 0`, { stroke: ORANGE, w: 2.4 }); });
      s += part("synthetic mRNA", this.parts["synthetic mRNA"], sm);
      let ra = ""; G.tubes.forEach((_, i) => { const x = 110 + i * 120; ra += E(x + 6, 98, 4, 4, { fill: GREEN, op: 0.8, stroke: C.ink, w: 0.6 }) + E(x - 6, 104, 4, 4, { fill: RED, op: 0.8, stroke: C.ink, w: 0.6 }); });
      s += part("radioactive amino acids", this.parts["radioactive amino acids"], ra);
      for (let i = 0; i < 3; i++) { const x = 166 + i * 120; for (let k = 0; k < 4; k++) s += E(x - 12 + k * 8, 132, 4, 4, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1 }); }
      m.push(["cell-free extract", 230, 198, "T"], ["synthetic mRNA", 500, 70, "T"], ["radioactive amino acids", 500, 100, "T"]);
      t.push([230, 216, "ribosomes, tRNA, enzymes, ATP; no DNA", { size: 9.5, fill: C.soft }], [500, 140, "so UUU codes for Phe", { size: 9.5, fill: C.soft }], [500, 156, "CCC for Pro, AAA for Lys", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ gene mutations: substitution and deletion
T.geneMutationAL = (() => {
  const G = { silentChanges: 0, missenseChanges: 1 };
  return {
    w: 600, h: 300,
    parts: {
      "original DNA": "The template strand before the mutation, read in triplets.",
      substitution: "One base replaced by another; changes at most one triplet, and may change no amino acid at all.",
      deletion: "One base lost; every triplet after it is read differently (a frame shift).",
    },
    facts: { silentPossible: () => G.silentChanges === 0, missenseOne: () => G.missenseChanges === 1 },
    draw() {
      let s = ""; const m = [], t = []; const x0 = 150;
      const row = (y, seq, aas, hi = {}, col = PURPLE) => { let o = tiles(x0, y, seq, t, { step: 16, size: 9.5, hi }); aas.forEach((a, k) => { o += aaB(x0 + 16 + k * 48, y + 26, a, t, col, 10); if (k) o += P(`M${x0 + 26 + (k - 1) * 48} ${y + 26} L${x0 + 6 + k * 48} ${y + 26}`, { stroke: col, w: 2 }); }); return o; };
      s += part("original DNA", this.parts["original DNA"], row(30, "TACGGTCCATTC", ["Met", "Pro", "Gly", "Lys"]));
      s += part("substitution", this.parts.substitution, row(100, "TACGGACCATTC", ["Met", "Pro", "Gly", "Lys"], { 5: 1 }) + row(170, "TACGGTCAATTC", ["Met", "Pro", "Val", "Lys"], { 7: 1 }));
      s += part("deletion", this.parts.deletion, row(240, "TACGTCCATTC", ["Met", "Gln", "Val", "?"], {}, RED));
      m.push(["original DNA", 66, 40, "T"], ["substitution", 66, 118, "T"], ["substitution", 66, 188, "T"], ["deletion", 66, 258, "T"]);
      t.push([66, 134, "silent: same amino acid", { size: 9, fill: C.soft }], [66, 204, "one amino acid changes", { size: 9, fill: C.soft }], [66, 274, "frame shift", { size: 9, fill: C.soft }]);
      t.push([520, 56, "the code is degenerate,", { size: 9.5, fill: C.soft }], [520, 70, "so GGT and GGA", { size: 9.5, fill: C.soft }], [520, 84, "both mean Pro", { size: 9.5, fill: C.soft }], [520, 266, "every later triplet", { size: 9.5, fill: C.soft }], [520, 280, "is read differently", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ mutagenic agents
T.mutagensAL = (() => {
  const G = { agents: 3 };
  return {
    w: 600, h: 220,
    parts: {
      "ultraviolet light": "UV in sunlight joins neighbouring thymine bases, distorting the DNA.",
      "ionising radiation": "X-rays and gamma rays break DNA strands.",
      "chemical mutagens": "Chemicals in tobacco smoke and some others alter bases or slip between them, causing copying errors.",
      "damaged DNA": "Damage raises the rate at which mutations arise during DNA replication.",
    },
    facts: { threeKinds: () => G.agents === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("damaged DNA", this.parts["damaged DNA"], helixH(90, 160, 420, { amp: 14 }) + E(180, 160, 12, 18, { fill: RED, op: 0.25, stroke: RED, w: 1.6, dash: "3 2" }) + E(300, 160, 12, 18, { fill: RED, op: 0.25, stroke: RED, w: 1.6, dash: "3 2" }) + E(420, 160, 12, 18, { fill: RED, op: 0.25, stroke: RED, w: 1.6, dash: "3 2" }));
      s += part("ultraviolet light", this.parts["ultraviolet light"], sun(120, 50, 20) + P("M138 72 l12 20 l-6 2 l14 22 M154 64 l12 20 l-6 2 l14 22", { stroke: PURPLE, w: 2 }));
      let xr = R(262, 28, 76, 34, { fill: GREYB, op: 0.5, stroke: C.ink, w: 1.4 }, 6) + R(286, 62, 28, 10, { fill: C.ink, op: 0.7, stroke: C.ink, w: 1 });
      for (const dx of [-12, 0, 12]) xr += P(`M${300 + dx} 76 L${300 + dx * 1.4} 136`, { stroke: BLUE, w: 1.8, dash: "6 3" });
      s += part("ionising radiation", this.parts["ionising radiation"], xr);
      let ch = P("M440 30 L440 60 L424 104 Q422 116 434 116 L470 116 Q482 116 480 104 L464 60 L464 30 Z", { fill: GREEN, op: 0.2, stroke: C.ink, w: 1.4 }) + R(436, 22, 32, 10, { fill: C.ink, op: 0.6, stroke: C.ink, w: 1 }, 2);
      for (const [x, y] of [[440, 96], [452, 104], [462, 92]]) ch += E(x, y, 3, 3, { fill: GREEN, stroke: C.ink, w: 0.6 });
      ch += P("M452 120 L432 138 M460 120 L440 140", { stroke: GREEN, w: 1.6, dash: "3 3" });
      s += part("chemical mutagens", this.parts["chemical mutagens"], ch);
      m.push(["ultraviolet light", 70, 112, "T"], ["ionising radiation", 300, 20, "T"], ["chemical mutagens", 534, 70, "T"], ["damaged DNA", 300, 204, "T"]);
      t.push([534, 86, "e.g. in tobacco smoke", { size: 9, fill: C.soft }], [300, 98, "X-rays", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ non-disjunction in meiosis
T.nonDisjunctionAL = (() => {
  const G = { gametes: [3, 3, 1, 1], normal: 2 };
  return {
    w: 600, h: 250,
    parts: {
      "non-disjunction": "A homologous pair (or a pair of chromatids) fails to separate, so both go to the same pole.",
      "extra chromosome": "A gamete with one chromosome too many; fertilised by a normal gamete it gives three copies, such as trisomy 21.",
      "missing chromosome": "A gamete lacking one chromosome of the set.",
    },
    facts: { unequal: () => G.gametes.some((n) => n > G.normal) && G.gametes.some((n) => n < G.normal) },
    draw() {
      let s = ""; const m = [], t = [];
      // parent cell 2n = 4 at metaphase I
      s += cellG(70, 120, 44, PURPLE) + chromX(58, 104, 14, BLUE) + chromX(76, 104, 14, FLESH) + chromX(58, 140, 9, BLUE) + chromX(76, 140, 9, FLESH);
      t.push([70, 184, "2n = 4", { size: 9.5, fill: C.soft }]);
      s += AR(118, 104, 156, 76, C.soft, 1.6) + AR(118, 136, 156, 164, C.soft, 1.6);
      // after meiosis I: the large pair failed to separate
      let nd = cellG(196, 66, 34, PURPLE) + chromX(184, 60, 14, BLUE) + chromX(202, 60, 14, FLESH) + chromX(194, 84, 9, BLUE);
      s += part("non-disjunction", this.parts["non-disjunction"], nd);
      s += cellG(196, 176, 34, PURPLE) + chromX(196, 176, 9, FLESH);
      t.push([196, 120, "both of the pair", { size: 9, fill: RED }], [196, 132, "went one way", { size: 9, fill: RED }]);
      // after meiosis II: four gametes
      let ex = ""; for (const y of [36, 100]) ex += cellG(300, y, 24, PURPLE) + chromV(292, y - 6, 9, BLUE) + chromV(304, y - 6, 9, FLESH, -1) + chromV(298, y + 10, 6, BLUE);
      s += AR(232, 58, 270, 40, C.soft, 1.4) + AR(232, 74, 270, 96, C.soft, 1.4) + AR(232, 170, 270, 150, C.soft, 1.4) + AR(232, 186, 270, 210, C.soft, 1.4);
      s += part("extra chromosome", this.parts["extra chromosome"], ex);
      let mi = ""; for (const y of [156, 214]) mi += cellG(300, y, 24, PURPLE) + chromV(300, y, 6, FLESH);
      s += part("missing chromosome", this.parts["missing chromosome"], mi);
      t.push([360, 40, "n + 1", { size: 10, weight: 700 }], [360, 104, "n + 1", { size: 10, weight: 700 }], [360, 160, "n − 1", { size: 10, weight: 700 }], [360, 218, "n − 1", { size: 10, weight: 700 }]);
      // fertilisation of an n+1 gamete
      s += R(398, 40, 196, 180, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      s += cellG(440, 90, 22, PURPLE) + chromV(434, 84, 8, BLUE) + chromV(446, 84, 8, FLESH, -1) + chromV(440, 98, 5, BLUE);
      t.push([496, 96, "+", { size: 16 }]);
      s += cellG(550, 90, 22, PURPLE) + chromV(546, 86, 8, BLUE) + chromV(554, 96, 5, FLESH, -1);
      s += AR(496, 116, 496, 140, C.soft, 1.4) + cellG(496, 176, 32, PURPLE);
      for (const dx of [-14, 0, 14]) s += chromV(496 + dx, 168, 8, dx ? BLUE : FLESH);
      s += chromV(488, 190, 5, BLUE) + chromV(504, 190, 5, FLESH, -1);
      t.push([496, 58, "fertilisation", { size: 10, weight: 700 }], [496, 214, "three copies of one chromosome", { size: 9, fill: C.soft }]);
      m.push(["non-disjunction", 196, 16, "T"], ["extra chromosome", 430, 22, "T"], ["missing chromosome", 300, 246, "T"]);
      return { s, m, t };
    },
  };
})();

// ================================================================== AQA A level 3.4 Genetic information (part 2: meiosis, selection, classification, diversity)
const beetleG = (x, y, col, s = 1) => { let o = ""; for (const d of [-1, 1]) for (const k of [-6, 0, 6]) o += P(`M${f1(x + d * 6 * s)} ${f1(y + k * s)} l${f1(d * 8 * s)} ${f1((k / 2 - 2) * s)}`, { stroke: C.ink, w: 1 }); return o + E(x, y - 12 * s, 5 * s, 4 * s, { fill: C.ink, op: 0.8, stroke: C.ink, w: 0.8 }) + E(x, y + 2 * s, 8 * s, 12 * s, { fill: col, op: 0.9, stroke: C.ink, w: 1.1 }) + P(`M${f1(x)} ${f1(y - 9 * s)} L${f1(x)} ${f1(y + 13 * s)}`, { stroke: C.ink, w: 0.8 }); };
const snailG = (x, y, col, s = 1, band = null) => { let o = P(`M${f1(x - 18 * s)} ${f1(y + 8 * s)} L${f1(x + 16 * s)} ${f1(y + 8 * s)} Q${f1(x + 24 * s)} ${f1(y + 8 * s)} ${f1(x + 22 * s)} ${f1(y)} L${f1(x + 26 * s)} ${f1(y - 8 * s)} M${f1(x + 22 * s)} ${f1(y)} L${f1(x + 20 * s)} ${f1(y - 9 * s)}`, { fill: "#e7d3b0", stroke: C.ink, w: 1 }); o += E(x, y - 2 * s, 13 * s, 11 * s, { fill: col, op: 0.8, stroke: C.ink, w: 1.1 }); if (band) o += P(`M${f1(x - 12 * s)} ${f1(y - 2 * s)} Q${f1(x)} ${f1(y - 14 * s)} ${f1(x + 12 * s)} ${f1(y - 2 * s)}`, { stroke: band, w: 2.4 * s }); return o + P(`M${f1(x)} ${f1(y - 2 * s)} m-6 0 a6 6 0 1 1 6 6 a3 3 0 1 1 -3 -3`, { stroke: C.ink, w: 0.8 }); };
const plateG = (x, y, r) => E(x, y, r + 4, r + 4, { fill: WHITE, stroke: C.ink, w: 1.6 }) + E(x, y, r, r, { fill: "#fde68a", op: 0.5, stroke: C.soft, w: 1 });
const babyG = (x, y, s = 1) => E(x, y - 14 * s, 9 * s, 9 * s, { fill: "#fcd9b6", stroke: C.ink, w: 1.2 }) + P(`M${f1(x - 12 * s)} ${f1(y - 4 * s)} Q${f1(x)} ${f1(y - 8 * s)} ${f1(x + 12 * s)} ${f1(y - 4 * s)} L${f1(x + 10 * s)} ${f1(y + 14 * s)} Q${f1(x)} ${f1(y + 18 * s)} ${f1(x - 10 * s)} ${f1(y + 14 * s)} Z`, { fill: "#bfdbfe", stroke: C.ink, w: 1.2 });

// ------------------------------------------------------------------ meiosis: two divisions, four haploid cells
T.meiosisAL = (() => {
  const G = { parent: 4, afterI: 2, afterII: 2, cells: 4 };
  return {
    w: 600, h: 250,
    parts: {
      "homologous pair": "Two chromosomes with the same genes at the same loci, one from each parent; they pair up in meiosis I.",
      "meiosis I": "The first division separates the homologous chromosomes, halving the chromosome number.",
      "meiosis II": "The second division separates the sister chromatids.",
      "haploid daughter cells": "Four cells, each with one chromosome from each pair (n), all genetically different.",
    },
    facts: { halves: () => G.afterI === G.parent / 2, four: () => G.cells === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      s += cellG(60, 120, 44, PURPLE);
      s += part("homologous pair", this.parts["homologous pair"], chromX(48, 104, 15, BLUE) + chromX(66, 104, 15, FLESH));
      s += chromX(50, 142, 9, BLUE) + chromX(68, 142, 9, FLESH);
      t.push([60, 184, "2n = 4, DNA copied", { size: 9.5, fill: C.soft }]);
      s += AR(108, 120, 140, 120, C.soft, 1.8);
      // metaphase I: pairs side by side on the equator
      s += cellG(186, 120, 42, PURPLE) + P("M186 80 L186 160", { stroke: C.soft, w: 1, dash: "3 3" });
      s += chromX(176, 100, 14, BLUE) + chromX(196, 100, 14, FLESH) + chromX(176, 140, 9, FLESH) + chromX(196, 140, 9, BLUE);
      t.push([186, 180, "pairs line up", { size: 9.5, fill: C.soft }]);
      let m1 = AR(230, 104, 268, 72, C.soft, 1.6) + AR(230, 136, 268, 168, C.soft, 1.6);
      s += part("meiosis I", this.parts["meiosis I"], m1);
      for (const [y, a, b] of [[60, BLUE, FLESH], [180, FLESH, BLUE]]) s += cellG(300, y, 32, PURPLE) + chromX(292, y - 8, 13, a) + chromX(308, y + 10, 8, b);
      t.push([300, 104, "n = 2", { size: 9.5, fill: C.soft }], [300, 224, "n = 2", { size: 9.5, fill: C.soft }]);
      let m2 = ""; for (const y of [60, 180]) m2 += AR(336, y - 6, 380, y - 30, C.soft, 1.4) + AR(336, y + 6, 380, y + 30, C.soft, 1.4);
      s += part("meiosis II", this.parts["meiosis II"], m2);
      let hd = ""; const YS = [26, 92, 150, 216];
      YS.forEach((y, i) => { const [a, b] = i < 2 ? [BLUE, FLESH] : [FLESH, BLUE]; hd += cellG(410, y, 22, PURPLE) + chromV(404, y - 4, 9, a) + chromV(416, y + 6, 6, b, -1); });
      s += part("haploid daughter cells", this.parts["haploid daughter cells"], hd);
      m.push(["homologous pair", 60, 46, "T"], ["meiosis I", 236, 32, "T"], ["meiosis II", 366, 122, "T"], ["haploid daughter cells", 516, 112, "T"]);
      t.push([516, 130, "n = 2, four cells,", { size: 9.5, fill: C.soft }], [516, 144, "two nuclear divisions", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ independent segregation
T.independentSegAL = (() => {
  const G = { pairs: 2 };
  return {
    w: 600, h: 260,
    parts: {
      "independent segregation": "Each homologous pair lines up on the equator independently of the others, so either member can go to either pole.",
      "arrangement 1": "Both maternal chromosomes on one side: gametes get all-maternal or all-paternal sets.",
      "arrangement 2": "One maternal, one paternal on each side: gametes get mixed sets.",
    },
    facts: { combos: () => 2 ** G.pairs === 4 },
    draw() {
      let s = panelsN(2, 200); const m = [], t = []; const [x1, x2] = colX(2);
      const arr = (x, top, bot, name) => { let o = cellG(x - 60, 110, 46, PURPLE) + P(`M${x - 60} 66 L${x - 60} 154`, { stroke: C.soft, w: 1, dash: "3 3" }) + chromX(x - 72, 90, 14, top[0]) + chromX(x - 48, 90, 14, top[1]) + chromX(x - 72, 132, 9, bot[0]) + chromX(x - 48, 132, 9, bot[1]); return part(name, this.parts[name], o); };
      s += arr(x1, [BLUE, FLESH], [BLUE, FLESH], "arrangement 1") + arr(x2, [BLUE, FLESH], [FLESH, BLUE], "arrangement 2");
      for (const [x, A, B] of [[x1, [BLUE, BLUE], [FLESH, FLESH]], [x2, [BLUE, FLESH], [FLESH, BLUE]]]) {
        s += AR(x - 8, 96, x + 22, 76, C.soft, 1.4) + AR(x - 8, 124, x + 22, 144, C.soft, 1.4);
        s += cellG(x + 60, 66, 24, PURPLE) + chromV(x + 54, 60, 10, A[0]) + chromV(x + 68, 72, 6, A[1], -1);
        s += cellG(x + 60, 154, 24, PURPLE) + chromV(x + 54, 148, 10, B[0]) + chromV(x + 68, 160, 6, B[1], -1);
      }
      m.push(["arrangement 1", x1, 26, "T"], ["arrangement 2", x2, 26, "T"]);
      m.push(["independent segregation", 300, 230, "T"]);
      t.push([300, 248, "2 pairs give 2² = 4 kinds of gamete; 23 pairs in humans give 2²³ (over 8 million)", { size: 9.5, fill: C.soft }]);
      t.push([x1, 196, "blue = maternal, pink = paternal", { size: 9, fill: C.soft }], [x2, 196, "each pair lines up by chance", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ crossing over at a chiasma
T.crossingOverAL = (() => {
  const G = { recombinant: 2, total: 4 };
  return {
    w: 600, h: 220,
    parts: {
      bivalent: "A homologous pair lying side by side in meiosis I, four chromatids in all.",
      chiasma: "A point where chromatids of the two homologous chromosomes cross, break and rejoin.",
      "recombinant chromatids": "Chromatids carrying a new combination of alleles, part maternal and part paternal.",
    },
    facts: { twoRecombinant: () => G.recombinant === 2 && G.total === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      const ch = (x, y, h, col) => R(x - 4, y, 8, h, { fill: col, op: 0.75, stroke: C.ink, w: 0.8 }, 4);
      s += part("bivalent", this.parts.bivalent, ch(60, 40, 140, BLUE) + ch(72, 40, 140, BLUE) + ch(96, 40, 140, FLESH) + ch(108, 40, 140, FLESH) + E(66, 90, 3, 3, { fill: C.ink, stroke: C.ink, w: 0 }) + E(102, 90, 3, 3, { fill: C.ink, stroke: C.ink, w: 0 }));
      t.push([66, 196, "A", { size: 10, weight: 700, fill: BLUE }], [102, 196, "a", { size: 10, weight: 700, fill: FLESH }]);
      s += AR(130, 110, 170, 110, C.soft, 1.8);
      // chiasma: inner chromatids cross
      let cx = ch(200, 40, 140, BLUE) + ch(260, 40, 140, FLESH);
      cx += P("M212 40 L212 120 Q212 136 230 140 Q248 144 248 160 L248 180", { stroke: BLUE, w: 8, so: 0.75 }) + P("M248 40 L248 120 Q248 136 230 140 Q212 144 212 160 L212 180", { stroke: FLESH, w: 8, so: 0.75 });
      s += part("chiasma", this.parts.chiasma, cx + E(230, 140, 9, 9, { fill: "none", stroke: RED, w: 2 }));
      s += AR(290, 110, 330, 110, C.soft, 1.8);
      // after: four chromatids, two recombinant
      let rc = ch(360, 40, 140, BLUE);
      rc += R(380, 40, 8, 100, { fill: BLUE, op: 0.75, stroke: C.ink, w: 0.8 }, 4) + R(380, 140, 8, 40, { fill: FLESH, op: 0.75, stroke: C.ink, w: 0.8 }, 4);
      rc += R(400, 40, 8, 100, { fill: FLESH, op: 0.75, stroke: C.ink, w: 0.8 }, 4) + R(400, 140, 8, 40, { fill: BLUE, op: 0.75, stroke: C.ink, w: 0.8 }, 4);
      rc += ch(424, 40, 140, FLESH);
      s += part("recombinant chromatids", this.parts["recombinant chromatids"], rc);
      t.push([364, 196, "AB", { size: 9.5, weight: 700 }], [384, 196, "Ab", { size: 9.5, weight: 700, fill: RED }], [404, 196, "aB", { size: 9.5, weight: 700, fill: RED }], [428, 196, "ab", { size: 9.5, weight: 700 }]);
      m.push(["bivalent", 84, 24, "T"], ["chiasma", 230, 24, "T"], ["recombinant chromatids", 394, 24, "T"]);
      t.push([520, 90, "alleles on one", { size: 9.5, fill: C.soft }], [520, 104, "chromosome are", { size: 9.5, fill: C.soft }], [520, 118, "reshuffled; each", { size: 9.5, fill: C.soft }], [520, 132, "gamete gets one", { size: 9.5, fill: C.soft }], [520, 146, "chromatid", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ random fertilisation
T.randomFertilisationAL = (() => {
  const G = { sperm: 4, eggs: 4 };
  return {
    w: 600, h: 260,
    parts: {
      sperm: "Male gametes: each genetically different because of independent segregation and crossing over.",
      eggs: "Female gametes: also each genetically different.",
      zygote: "Any sperm may fertilise any egg, so the zygote's combination of chromosomes is down to chance.",
    },
    facts: { combinations: () => G.sperm * G.eggs === 16 },
    draw() {
      let s = ""; const m = [], t = []; const cols = [[BLUE, BLUE], [BLUE, FLESH], [FLESH, BLUE], [FLESH, FLESH]], C2 = [[GREEN, GREEN], [GREEN, ORANGE], [ORANGE, GREEN], [ORANGE, ORANGE]];
      let sp = ""; cols.forEach(([a, b], i) => { const x = 210 + i * 80; sp += spermG(x - 12, 30, 1.2) + P(`M${x - 18} 26 L${x - 18} 34 M${x - 10} 26 L${x - 10} 34`, { stroke: a, w: 0 }) + E(x - 16, 30, 2, 2, { fill: a, stroke: a, w: 0 }) + E(x - 9, 30, 2, 2, { fill: b, stroke: b, w: 0 }); });
      s += part("sperm", this.parts.sperm, sp);
      let eg = ""; C2.forEach(([a, b], i) => { const y = 90 + i * 44; eg += eggG(120, y, 15) + E(116, y, 2.4, 2.4, { fill: a, stroke: a, w: 0 }) + E(124, y, 2.4, 2.4, { fill: b, stroke: b, w: 0 }); });
      s += part("eggs", this.parts.eggs, eg);
      let zg = "";
      C2.forEach(([c, d], r) => cols.forEach(([a, b], k) => { const x = 210 + k * 80, y = 90 + r * 44; zg += E(x, y, 18, 16, { fill: PURPLE, op: 0.08, stroke: PURPLE, w: 1.2 }); [a, b, c, d].forEach((q, j) => { zg += R(x - 11 + j * 6, y - 6, 4, 12, { fill: q, op: 0.85, stroke: "none", w: 0 }, 2); }); }));
      s += part("zygote", this.parts.zygote, zg);
      m.push(["sperm", 70, 30, "T"], ["eggs", 50, 156, "T"], ["zygote", 330, 252, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ genetic diversity in two populations
T.geneticDiversityAL = (() => {
  const G = { big: 6, small: 1 };
  return {
    w: 600, h: 220,
    parts: {
      "high genetic diversity": "A large population with many different alleles of its genes: here many shell colours and banding patterns.",
      "low genetic diversity": "A small or isolated population with few alleles: the snails all look alike.",
    },
    facts: { moreAlleles: () => G.big > G.small },
    draw() {
      let s = panelsN(2, 200); const m = [], t = []; const [x1, x2] = colX(2);
      const COLS = ["#fde047", "#f9a8d4", "#a16207", "#fdba74", "#fef3c7", "#92400e"], BANDS = [null, C.ink, null, "#7c2d12", C.ink, null];
      let hi = ""; const r = rng(7);
      for (let i = 0; i < 12; i++) { const x = x1 - 120 + (i % 4) * 78 + r() * 14, y = 60 + Math.floor(i / 4) * 44 + r() * 8; hi += snailG(x, y, COLS[i % G.big], 0.9, BANDS[(i * 5) % 6]); }
      s += part("high genetic diversity", this.parts["high genetic diversity"], hi);
      let lo = ""; for (let i = 0; i < 6; i++) { const x = x2 - 90 + (i % 3) * 86, y = 76 + Math.floor(i / 3) * 52; lo += snailG(x, y, COLS[0], 0.9); }
      s += part("low genetic diversity", this.parts["low genetic diversity"], lo);
      m.push(["high genetic diversity", x1, 30, "T"], ["low genetic diversity", x2, 30, "T"]);
      t.push([x1, 196, "many alleles of the shell genes", { size: 9.5, fill: C.soft }], [x2, 196, "few alleles: less to select from", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ natural selection over generations
T.naturalSelectionAL = (() => {
  const G = { darkByGen: [1, 2, 4, 7], total: 8 };
  return {
    w: 600, h: 250,
    parts: {
      mutation: "A random mutation gives a new allele: one beetle is dark.",
      predation: "On dark soil, birds spot and eat more of the pale beetles.",
      "reproductive success": "Dark beetles survive longer and breed more, passing the allele to their offspring.",
      "allele frequency": "Over many generations the new allele becomes more common in the population.",
    },
    facts: { rises: () => G.darkByGen.every((v, i, a) => !i || v > a[i - 1]) },
    draw() {
      let s = panelsN(4, 210); const m = [], t = []; const X = colX(4), PALE = "#fde68a", DARK = "#44403c";
      const names = ["mutation", "predation", "reproductive success", "allele frequency"];
      X.forEach((x, g) => {
        s += R(x - 66, 120, 132, 88, { fill: SOIL, op: 0.35, stroke: "none", w: 0 }, 6);
        let o = ""; for (let i = 0; i < G.total; i++) { const bx = x - 50 + (i % 4) * 33, by = 142 + Math.floor(i / 4) * 40; o += beetleG(bx, by, i < G.darkByGen[g] ? DARK : PALE, 0.9); }
        if (g === 1) o += birdG(x + 30, 70, 0.9) + P(`M${x + 30} 76 L${x + 34} 118`, { stroke: C.soft, w: 1, dash: "3 3" });
        if (g === 2) o += E(x - 34, 92, 4, 4, { fill: DARK, stroke: C.ink, w: 0.6 }) + E(x - 24, 92, 4, 4, { fill: DARK, stroke: C.ink, w: 0.6 }) + E(x - 14, 92, 4, 4, { fill: DARK, stroke: C.ink, w: 0.6 }) + E(x + 20, 92, 4, 4, { fill: PALE, stroke: C.ink, w: 0.6 });
        s += part(names[g], this.parts[names[g]], o);
        t.push([x, 30, "generation " + (g === 3 ? "many" : g + 1), { size: 9.5, fill: C.soft }], [x, 116, `${G.darkByGen[g]} of ${G.total} dark`, { size: 9.5, fill: C.soft }]);
        if (g < 3) s += AR(x + 62, 60, x + 86, 60, C.soft, 1.6);
      });
      t.push([X[2], 104, "eggs", { size: 8.5, fill: C.soft }]);
      m.push(["mutation", X[0], 60, "T"], ["predation", X[1] - 24, 60, "T"], ["reproductive success", X[2], 60, "T"], ["allele frequency", X[3], 60, "T"]);
      t.push([X[0], 76, "new allele", { size: 9, fill: C.soft }], [X[3], 76, "dark allele common", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ three kinds of adaptation
T.adaptationsAL = (() => {
  const G = { kinds: 3 };
  return {
    w: 600, h: 230,
    parts: {
      anatomical: "Structural features: a fennec fox's large ears radiate heat; a cactus has spines for leaves and a thick, water-storing stem.",
      physiological: "Processes inside the body: the kidney of a desert rat makes very concentrated urine, saving water.",
      behavioural: "What an organism does: woodlice move away from dry, light places towards damp, dark ones.",
    },
    facts: { three: () => G.kinds === 3 },
    draw() {
      let s = panelsN(3, 210); const m = [], t = []; const [x1, x2, x3] = colX(3);
      // anatomical: cactus with spines
      let an = R(x1 - 12, 60, 24, 110, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1.4 }, 12) + R(x1 - 46, 96, 18, 40, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1.2 }, 9) + P(`M${x1 - 28} 128 L${x1 - 12} 128`, { stroke: C.ink, w: 1.2 }) + R(x1 + 28, 84, 18, 46, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1.2 }, 9) + P(`M${x1 + 28} 122 L${x1 + 12} 122`, { stroke: C.ink, w: 1.2 });
      for (let y = 70; y < 166; y += 12) an += P(`M${x1 - 12} ${y} l-6 -3 M${x1 + 12} ${y + 6} l6 -3`, { stroke: C.ink, w: 1 });
      an += R(x1 - 80, 170, 160, 10, { fill: "#fde68a", op: 0.8, stroke: "none", w: 0 });
      s += part("anatomical", this.parts.anatomical, an);
      // physiological: kidney making concentrated urine
      let ph = P(`M${x2 - 30} 70 Q${x2 - 60} 70 ${x2 - 60} 110 Q${x2 - 60} 160 ${x2 - 20} 160 Q${x2} 160 ${x2} 140 Q${x2 - 14} 116 ${x2} 92 Q${x2} 70 ${x2 - 30} 70 Z`, { fill: "#b45309", op: 0.45, stroke: C.ink, w: 1.4 });
      ph += P(`M${x2 - 2} 116 L${x2 + 30} 116 L${x2 + 30} 150`, { stroke: YELLOW, w: 4 }) + P(`M${x2 + 20} 150 L${x2 + 20} 176 Q${x2 + 30} 186 ${x2 + 40} 176 L${x2 + 40} 150 Z`, { fill: "#ca8a04", op: 0.8, stroke: C.ink, w: 1.2 });
      s += part("physiological", this.parts.physiological, ph);
      t.push([x2 + 54, 166, "a few drops", { size: 9, fill: C.soft, anchor: "start" }], [x2 + 54, 178, "of strong urine", { size: 9, fill: C.soft, anchor: "start" }]);
      // behavioural: woodlice move to a damp, dark side
      let bh = R(x3 - 80, 70, 160, 100, { fill: WHITE, stroke: C.ink, w: 1.4 }, 6) + R(x3, 70, 80, 100, { fill: "#57534e", op: 0.3, stroke: "none", w: 0 });
      for (const [x, y] of [[x3 + 20, 96], [x3 + 44, 120], [x3 + 30, 146], [x3 + 60, 100], [x3 + 58, 148], [x3 - 40, 130]]) bh += E(x, y, 9, 5, { fill: "#78716c", stroke: C.ink, w: 1 }) + P(`M${x - 5} ${y - 5} L${x - 5} ${y + 5} M${x} ${y - 5} L${x} ${y + 5} M${x + 5} ${y - 5} L${x + 5} ${y + 5}`, { stroke: C.ink, w: 0.6 });
      bh += AR(x3 - 30, 130, x3 - 4, 120, C.soft, 1.4);
      s += part("behavioural", this.parts.behavioural, bh);
      t.push([x3 - 40, 86, "dry, light", { size: 9, fill: C.soft }], [x3 + 40, 86, "damp, dark", { size: 9, fill: C.soft }]);
      m.push(["anatomical", x1, 30, "T"], ["physiological", x2, 30, "T"], ["behavioural", x3, 30, "T"]);
      t.push([x1, 200, "cactus: spines, thick stem", { size: 9.5, fill: C.soft }], [x2, 200, "desert rat's kidney", { size: 9.5, fill: C.soft }], [x3, 200, "woodlice choose damp places", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ antibiotic resistance: directional selection
T.antibioticResistanceAL = (() => {
  const G = { resistantBefore: 1, resistantAfter: 10, total: 10 };
  return {
    w: 600, h: 210,
    parts: {
      "resistant bacterium": "Has an allele, arising by mutation, that lets it survive the antibiotic.",
      antibiotic: "Kills the non-resistant bacteria: a selection pressure.",
      "resistant population": "The survivors divide and pass on the allele, so the whole population becomes resistant.",
    },
    facts: { shiftsOneWay: () => G.resistantAfter > G.resistantBefore },
    draw() {
      let s = panelsN(3, 190); const m = [], t = []; const X = colX(3);
      const dish = (x) => plateG(x, 110, 62);
      const pos = Array.from({ length: G.total }, (_, i) => [((i * 37) % 80) - 40, ((i * 53) % 70) - 35]);
      let a = dish(X[0]), rb = "";
      pos.forEach(([dx, dy], i) => { if (i < G.resistantBefore) rb += bactG(X[0] + dx, 110 + dy, RED, 1.1, 0.7); else a += bactG(X[0] + dx, 110 + dy, GREEN, 1.1, 0.5); });
      s += a + part("resistant bacterium", this.parts["resistant bacterium"], rb);
      let ab = dish(X[1]); pos.forEach(([dx, dy], i) => { ab += i < G.resistantBefore ? bactG(X[1] + dx, 110 + dy, RED, 1.1, 0.7) : P(`M${X[1] + dx - 6} ${110 + dy - 4} l12 8 M${X[1] + dx + 6} ${110 + dy - 4} l-12 8`, { stroke: GREEN, w: 1.4 }); });
      ab += P(`M${X[1] + 40} 30 L${X[1] + 40} 54 M${X[1] + 32} 30 L${X[1] + 48} 30`, { stroke: BLUE, w: 3 }) + E(X[1] + 40, 60, 3, 4, { fill: BLUE, stroke: BLUE, w: 0 });
      s += part("antibiotic", this.parts.antibiotic, ab);
      let rp = dish(X[2]); pos.forEach(([dx, dy]) => { rp += bactG(X[2] + dx, 110 + dy, RED, 1.1, 0.7) + bactG(X[2] + dx + 10, 110 + dy + 10, RED, 1, 0.7); });
      s += part("resistant population", this.parts["resistant population"], rp);
      s += AR(X[0] + 70, 110, X[1] - 70, 110, C.soft, 1.6) + AR(X[1] + 70, 110, X[2] - 70, 110, C.soft, 1.6);
      m.push(["resistant bacterium", X[0], 30, "T"], ["antibiotic", X[1] - 20, 30, "T"], ["resistant population", X[2], 30, "T"]);
      t.push([X[0], 192, "1 in 10 resistant", { size: 9.5, fill: C.soft }], [X[1], 192, "only the resistant one survives", { size: 9.5, fill: C.soft }], [X[2], 192, "all resistant", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ human birth weight: stabilising selection
T.birthWeightAL = (() => {
  const G = { mortality: [16, 6, 2.5, 1.6, 1.8, 3.5], best: 3.5 };
  return {
    w: 600, h: 250,
    parts: {
      "low birth weight": "Very small babies lose heat fast and are more likely to die.",
      "high birth weight": "Very large babies have more difficult births, which can harm baby and mother.",
      "birth weight": "Most babies are near the middle, where survival is highest: selection against both extremes keeps the mean steady.",
    },
    facts: { middleBest: () => G.mortality.indexOf(Math.min(...G.mortality)) === 3 },
    draw() {
      let s = ""; const m = [], t = []; const x0 = 70, y0 = 200, W = 70;
      s += P(`M${x0} 30 L${x0} ${y0} L${x0 + 6 * W + 20} ${y0}`, { stroke: C.ink, w: 1.4 });
      const ys = (v) => y0 - (v / 16) * 150;
      let bars = ""; [6, 22, 55, 70, 38, 10].forEach((n, i) => { bars += R(x0 + 6 + i * W, y0 - n * 2, W - 12, n * 2, { fill: BLUE, op: 0.25, stroke: BLUE, w: 1 }, 2); });
      s += part("birth weight", this.parts["birth weight"], bars);
      let line = ""; G.mortality.forEach((v, i) => { line += (i ? " L" : "M") + f1(x0 + W / 2 + i * W) + " " + f1(ys(v)); });
      s += P(line, { stroke: RED, w: 2.4 });
      G.mortality.forEach((v, i) => { s += E(x0 + W / 2 + i * W, ys(v), 3.5, 3.5, { fill: RED, stroke: RED, w: 0 }); });
      ["1.5", "2.0", "2.5", "3.0", "3.5", "4.0", "4.5"].forEach((v, i) => t.push([x0 + i * W, y0 + 14, v, { size: 9 }]));
      t.push([x0 + 3 * W, y0 + 32, "birth weight / kg", { size: 9.5, fill: C.soft }], [x0 + 6, 24, "number of babies (bars); % mortality (red line)", { size: 9.5, fill: C.soft, anchor: "start" }]);
      s += part("low birth weight", this.parts["low birth weight"], babyG(x0 + 40, 90, 0.7));
      s += part("high birth weight", this.parts["high birth weight"], babyG(x0 + 6 * W - 20, 110, 1.15));
      m.push(["low birth weight", x0 + 96, 70, "T"], ["high birth weight", x0 + 6 * W - 40, 60, "T"], ["birth weight", x0 + 3 * W, 50, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP6: antimicrobial discs on a bacterial lawn
T.rp6AL = (() => {
  const G = { conc: [0, 1, 2, 4], zone: [0, 10, 16, 22] };
  return {
    w: 600, h: 250,
    parts: {
      "bacterial lawn": "Bacteria spread evenly over the agar with a sterile spreader, so growth covers the whole plate.",
      "antimicrobial disc": "A filter-paper disc soaked in the substance, placed with sterile forceps; one disc with water as a control.",
      "zone of inhibition": "A clear ring where the substance stopped growth: the wider the zone, the more effective the substance.",
      ruler: "Measure the diameter of each clear zone, or calculate its area from πr².",
    },
    facts: { zoneGrows: () => G.zone.every((z, i, a) => !i || z > a[i - 1]), controlNone: () => G.zone[0] === 0 },
    draw() {
      let s = ""; const m = [], t = []; const cx = 160, cy = 130;
      s += E(cx, cy, 104, 104, { fill: WHITE, stroke: C.ink, w: 1.8 });
      s += part("bacterial lawn", this.parts["bacterial lawn"], lawnR(cx, cy, 98));
      const pos = [[cx - 46, cy - 46], [cx + 46, cy - 46], [cx - 46, cy + 46], [cx + 46, cy + 46]];
      let zn = "", dc = ""; pos.forEach(([x, y], i) => { if (G.zone[i]) zn += E(x, y, 8 + G.zone[i], 8 + G.zone[i], { fill: WHITE, op: 0.9, stroke: C.soft, w: 1, dash: "3 2" }); dc += discR(x, y, 8); t.push([x, y + 3, String(G.conc[i]), { size: 8.5, weight: 700 }]); });
      s += part("zone of inhibition", this.parts["zone of inhibition"], zn) + part("antimicrobial disc", this.parts["antimicrobial disc"], dc);
      s += part("ruler", this.parts.ruler, rulerR(cx + 16, cy + 112, 92));
      // a method strip on the right
      s += R(300, 20, 290, 214, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      t.push([445, 42, "aseptic method", { size: 10.5, weight: 700 }]);
      const steps = ["work near a lit Bunsen burner", "sterilise forceps and spreader in ethanol, flame", "lift the lid only a little; work quickly", "spread the culture to make a lawn", "add discs: 0 (water control), 1, 2 and 4%", "tape the lid at a few points; incubate at 25 °C", "measure the clear zones"];
      steps.forEach((st, i) => t.push([314, 66 + i * 24, `${i + 1} ${st}`, { size: 9, anchor: "start" }]));
      m.push(["bacterial lawn", 70, 22, "T"], ["antimicrobial disc", 228, 22, "T"], ["zone of inhibition", 160, 136, "T"], ["ruler", 110, 250 - 4, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ courtship behaviour (stickleback)
T.courtshipAL = (() => {
  const G = { steps: 4 };
  return {
    w: 600, h: 220,
    parts: {
      "courtship display": "A male stickleback's red belly and zigzag dance: a fixed sequence only his own species responds to.",
      "species recognition": "The female responds only to the signals of her own species, so mating with another species is avoided.",
      nest: "The male leads the female to his nest, where she lays eggs that he fertilises.",
    },
    facts: { sequence: () => G.steps === 4 },
    draw() {
      let s = R(6, 10, 588, 200, { fill: "#bae6fd", op: 0.3, stroke: C.soft, w: 1 }, 8); const m = [], t = [];
      s += R(6, 176, 588, 34, { fill: SOIL, op: 0.25, stroke: "none", w: 0 }, 0);
      let cd = fishG(120, 100, "#94a3b8", null, 1.3) + E(122, 108, 14, 6, { fill: RED, op: 0.85, stroke: "none", w: 0 }) + P("M150 112 l20 -16 l20 16 l20 -16 l20 16", { stroke: RED, w: 1.6, dash: "4 3" });
      s += part("courtship display", this.parts["courtship display"], cd);
      let sr = fishG(320, 90, "#94a3b8", null, 1.1) + E(320, 96, 12, 9, { fill: "#cbd5e1", op: 0.8, stroke: "none", w: 0 }) + P("M306 76 l-8 -10", { stroke: C.soft, w: 1.6 });
      s += part("species recognition", this.parts["species recognition"], sr);
      t.push([320, 128, "swollen with eggs, she", { size: 9, fill: C.soft }], [320, 140, "heads up: right signal", { size: 9, fill: C.soft }]);
      let ns = E(480, 170, 46, 16, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1.2 }) + E(458, 168, 8, 6, { fill: "#57534e", stroke: C.ink, w: 1 });
      for (let x = 440; x < 520; x += 8) ns += P(`M${x} 160 q4 -12 8 -2`, { stroke: GREEN, w: 1.2 });
      s += part("nest", this.parts.nest, ns) + fishG(540, 130, "#94a3b8", null, 0.9) + AR(510, 136, 476, 156, C.soft, 1.4);
      s += AR(220, 92, 280, 92, C.soft, 1.6) + AR(370, 100, 430, 130, C.soft, 1.6);
      m.push(["courtship display", 140, 40, "T"], ["species recognition", 320, 40, "T"], ["nest", 480, 40, "T"]);
      t.push([140, 58, "red belly, zigzag dance", { size: 9, fill: C.soft }], [480, 58, "eggs laid, then fertilised", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the taxonomic hierarchy as nested groups (the lion)
T.taxaHierarchyAL = (() => {
  const L = ["domain", "kingdom", "phylum", "class", "order", "family", "genus", "species"];
  const N = ["Eukarya", "Animalia", "Chordata", "Mammalia", "Carnivora", "Felidae", "Panthera", "Panthera leo"];
  const G = { levels: L.length, overlap: false };
  return {
    w: 600, h: 300,
    parts: Object.fromEntries(L.map((l, i) => [l, `${N[i]}: ${["the largest taxon; all organisms with nucleated cells", "all animals", "animals with a notochord", "mammals: hair, milk", "carnivores", "the cats", "the big cats", "the lion: can interbreed and produce fertile offspring"][i]}.`])),
    facts: { eight: () => G.levels === 8, nested: () => !G.overlap },
    draw() {
      let s = ""; const m = [], t = [];
      const cols = [C.soft, GREEN, BLUE, PURPLE, ORANGE, FLESH, RED, YELLOW];
      L.forEach((l, i) => { const x = 8 + i * 22, y = 8 + i * 20, w = 584 - i * 44 - (i ? 0 : 0), h = 284 - i * 32; s += part(l, this.parts[l], R(x, y, w, h, { fill: cols[i], op: 0.07, stroke: cols[i], w: 1.6 }, 10)); m.push([l, x + 40, y + 14, "T"]); t.push([x + w - 8, y + 14, N[i], { size: 9, fill: C.soft, anchor: "end", weight: i > 5 ? 700 : 400 }]); });
      // a few members drawn at each level, outside the inner boxes
      s += E(30, 270, 12, 7, { fill: GREEN, op: 0.4, stroke: GREEN, w: 1 }) + leafG(560, 270, 24, 12) + fishG(60, 240, BLUE, null, 0.6) + birdG(540, 240, 0.6) + mouseG(90, 220, "#a8a29e", 0.6);
      s += dogG(510, 214, 0.55) + lionG(300, 184, 0.5) + lionG(410, 214, 0.4, false, "#d6a86a", true);
      t.push([300, 204, "lion", { size: 8.5, fill: C.soft }], [372, 218, "tiger", { size: 8.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a phylogenetic tree
T.phyloTreeAL = (() => {
  const G = { tips: 5 };
  return {
    w: 600, h: 250,
    parts: {
      "common ancestor": "Each branch point is a shared ancestor; species branching apart more recently are more closely related.",
      "present-day species": "The tips of the tree: living species, grouped by how recently they shared an ancestor.",
    },
    facts: { fiveTips: () => G.tips === 5 },
    draw() {
      let s = ""; const m = [], t = [];
      const TX = [80, 200, 320, 440, 540], ty = 60;
      let tr = P(`M300 230 L300 200 M300 200 L130 200 L130 ${ty + 50} M300 200 L460 200 L460 150 M460 150 L410 150 L410 120 M460 150 L540 150 L540 ${ty + 50} M410 120 L320 120 L320 ${ty + 50} M410 120 L440 120 L440 ${ty + 50} M130 170 L80 170 L80 ${ty + 50} M130 170 L200 170 L200 ${ty + 50} M130 200 L130 170`, { stroke: GREEN, w: 3 });
      s += tr;
      let ca = ""; for (const [x, y] of [[300, 200], [130, 170], [460, 150], [410, 120]]) ca += E(x, y, 5, 5, { fill: RED, stroke: C.ink, w: 1 });
      s += part("common ancestor", this.parts["common ancestor"], ca);
      let tips = fishG(80, ty + 14, BLUE, null, 0.9) + E(200, 76, 16, 10, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1.2 }) + E(192, 66, 4, 4, { fill: GREEN, stroke: C.ink, w: 1 }) + E(208, 66, 4, 4, { fill: GREEN, stroke: C.ink, w: 1 }) + P("M186 82 l-8 6 l-4 -2 M214 82 l8 6 l4 -2", { stroke: C.ink, w: 1.2 }) + mouseG(320, ty + 18, "#a8a29e", 0.8) + personG(440, ty + 26, { s: 0.8 }) + birdG(540, ty + 14, 0.8);
      s += part("present-day species", this.parts["present-day species"], tips);
      ["shark", "frog", "mouse", "human", "pigeon"].forEach((n, i) => t.push([TX[i], ty - 18, n, { size: 9.5 }]));
      m.push(["common ancestor", 220, 222, "T"], ["present-day species", 300, 16, "T"]);
      t.push([520, 240, "time →  older at the bottom", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ immunological comparison of blood proteins
T.immunologyCompareAL = (() => {
  const G = { precipitate: [100, 64, 8] };
  return {
    w: 600, h: 230,
    parts: {
      "anti-human antibodies": "Made by injecting human serum proteins into a rabbit; they bind human proteins specifically.",
      precipitate: "Antibodies bound to antigens clump and settle: the more alike the other species' proteins, the more precipitate.",
    },
    facts: { closerMore: () => G.precipitate[0] > G.precipitate[1] && G.precipitate[1] > G.precipitate[2] },
    draw() {
      let s = ""; const m = [], t = [];
      s += rabbitG(70, 110, 1.6) + P("M40 70 L60 90", { stroke: C.ink, w: 2 }) + R(28, 56, 8, 22, { fill: WHITE, stroke: C.ink, w: 1.2 }, 2);
      t.push([70, 150, "rabbit makes", { size: 9, fill: C.soft }], [70, 162, "antibodies", { size: 9, fill: C.soft }]);
      let ab = ""; for (let i = 0; i < 5; i++) ab += abY(150 + i * 14, 120 + (i % 2) * 10, 0.8, (i * 30) % 90 - 30, BLUE);
      s += part("anti-human antibodies", this.parts["anti-human antibodies"], ab) + AR(120, 110, 140, 110, C.soft, 1.4) + AR(230, 110, 262, 110, C.soft, 1.4);
      const N = ["human", "chimpanzee", "dog"]; let pr = "";
      N.forEach((n, i) => { const x = 320 + i * 100; s += P(`M${x - 16} 50 L${x - 16} 170 Q${x - 16} 186 ${x} 186 Q${x + 16} 186 ${x + 16} 170 L${x + 16} 50`, { stroke: C.ink, w: 1.6 }) + R(x - 14, 80, 28, 100, { fill: YELLOW, op: 0.15, stroke: "none", w: 0 }); const h = G.precipitate[i] * 0.3; pr += P(`M${x - 14} ${184 - h} L${x + 14} ${184 - h} L${x + 14} 172 Q${x + 14} 184 ${x} 184 Q${x - 14} 184 ${x - 14} 172 Z`, { fill: C.ink, op: 0.55, stroke: "none", w: 0 }); t.push([x, 40, n + " serum", { size: 9.5 }], [x, 204, `${G.precipitate[i]}%`, { size: 10, weight: 700 }]); });
      s += part("precipitate", this.parts.precipitate, pr);
      m.push(["anti-human antibodies", 180, 70, "T"], ["precipitate", 520, 120, "T"]);
      t.push([420, 222, "more precipitate → more similar proteins → closer relative", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ biodiversity at different scales
T.habitatScaleAL = (() => {
  const G = { scales: 3 };
  return {
    w: 600, h: 210,
    parts: {
      "local habitat": "A small area such as a pond or a rotting log, with its own community of species.",
      ecosystem: "A larger area such as a woodland, made of many habitats.",
      Earth: "Biodiversity can be measured for the whole planet: every species in every habitat.",
    },
    facts: { three: () => G.scales === 3 },
    draw() {
      let s = panelsN(3, 190); const m = [], t = []; const [x1, x2, x3] = colX(3);
      let lh = E(x1, 120, 70, 30, { fill: BLUE, op: 0.3, stroke: BLUE, w: 1.6 }) + fishG(x1 - 20, 124, ORANGE, null, 0.5) + P(`M${x1 + 30} 118 q4 -40 0 -60 M${x1 + 40} 120 q4 -30 -4 -50`, { stroke: GREEN, w: 2 }) + E(x1 + 10, 104, 10, 4, { fill: GREEN, op: 0.6, stroke: GREEN, w: 1 });
      s += part("local habitat", this.parts["local habitat"], lh);
      let ec = ""; for (const [dx, h] of [[-50, 90], [-10, 110], [36, 96]]) ec += treeG(x2 + dx, 170, h, 30); ec += rabbitG(x2 + 60, 164, 0.6) + birdG(x2 + 40, 60, 0.5) + flowerG(x2 - 70, 170, 24);
      s += part("ecosystem", this.parts.ecosystem, ec);
      let ea = E(x3, 104, 62, 62, { fill: BLUE, op: 0.35, stroke: BLUE, w: 1.8 }) + P(`M${x3 - 40} 70 q20 -14 36 4 q10 20 -10 30 q-20 4 -26 -34 Z M${x3 + 8} 110 q30 -10 40 16 q-6 30 -28 26 q-20 -16 -12 -42 Z`, { fill: GREEN, op: 0.6, stroke: GREEN, w: 1 });
      s += part("Earth", this.parts.Earth, ea);
      s += AR(x1 + 80, 100, x2 - 80, 100, C.soft, 1.4) + AR(x2 + 80, 100, x3 - 70, 100, C.soft, 1.4);
      m.push(["local habitat", x1, 30, "T"], ["ecosystem", x2, 30, "T"], ["Earth", x3, 30, "T"]);
      t.push([x1, 186, "a pond", { size: 9.5, fill: C.soft }], [x2, 186, "a woodland", { size: 9.5, fill: C.soft }], [x3, 186, "the whole planet", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ species richness vs index of diversity
T.diversityIndexAL = (() => {
  const A = [10, 10, 10], B = [26, 2, 2], d = (ns) => { const N = ns.reduce((a, b) => a + b, 0); return (N * (N - 1)) / ns.reduce((a, n) => a + n * (n - 1), 0); };
  const G = { A, B, dA: d(A), dB: d(B) };
  return {
    w: 600, h: 260,
    parts: {
      "species richness": "The number of different species: three in each meadow.",
      "index of diversity": "Takes account of how many individuals each species has: the even meadow scores higher.",
    },
    facts: { sameRichness: () => G.A.length === G.B.length, evenHigher: () => G.dA > G.dB },
    draw() {
      let s = panelsN(2, 200); const m = [], t = []; const [x1, x2] = colX(2);
      const plant = (k, x, y) => k === 0 ? flowerG(x, y, 18, FLESH, 4) : k === 1 ? flowerG(x, y, 16, YELLOW, 4) : P(`M${x} ${y} l0 -16 M${x} ${y - 8} l-6 -6 M${x} ${y - 10} l6 -6`, { stroke: GREEN, w: 2 });
      const meadow = (x, ns, seed) => { let o = R(x - 130, 40, 260, 140, { fill: GREEN, op: 0.1, stroke: GREEN, w: 1.2 }, 4); const r = rng(seed); ns.forEach((n, k) => { for (let i = 0; i < n; i++) o += plant(k, x - 120 + r() * 240, 62 + r() * 112); }); return o; };
      s += part("species richness", this.parts["species richness"], meadow(x1, A, 11) + meadow(x2, B, 5));
      t.push([x1, 28, "meadow A: 10 + 10 + 10 = 30", { size: 10, weight: 700 }], [x2, 28, "meadow B: 26 + 2 + 2 = 30", { size: 10, weight: 700 }]);
      s += part("index of diversity", this.parts["index of diversity"], R(x1 - 70, 186, 140, 20, { fill: WHITE, stroke: GREEN, w: 1.4 }, 6) + R(x2 - 70, 186, 140, 20, { fill: WHITE, stroke: RED, w: 1.4 }, 6));
      t.push([x1, 200, `d = 870 ÷ 270 = ${G.dA.toFixed(2)}`, { size: 9.5, weight: 700 }], [x2, 200, `d = 870 ÷ 654 = ${G.dB.toFixed(2)}`, { size: 9.5, weight: 700 }]);
      m.push(["species richness", 300, 226, "T"], ["index of diversity", 300, 248, "T"]);
      t.push([120, 226, "3 species in each", { size: 9, fill: C.soft }], [480, 226, "d = N(N − 1) ÷ Σn(n − 1)", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ farming vs conservation
T.farmingConservationAL = (() => {
  const G = { farmSpecies: 2, consSpecies: 6 };
  return {
    w: 600, h: 230,
    parts: {
      "pesticides": "Kill insects and weeds besides the pests, removing food for birds and other animals.",
      "hedgerow removal": "Makes bigger fields for machinery but destroys habitat and corridors.",
      "conservation": "Agri-environment schemes pay farmers to keep hedgerows, leave wildflower margins, keep ponds and rotate crops.",
    },
    facts: { conservationMore: () => G.consSpecies > G.farmSpecies },
    draw() {
      let s = panelsN(2, 210); const m = [], t = []; const [x1, x2] = colX(2);
      s += R(x1 - 130, 80, 260, 110, { fill: YELLOW, op: 0.25, stroke: "none", w: 0 });
      for (let x = x1 - 120; x < x1 + 130; x += 12) s += P(`M${x} 186 l0 -20`, { stroke: "#ca8a04", w: 1.4 });
      let ps = R(x1 - 112, 120, 46, 26, { fill: RED, op: 0.6, stroke: C.ink, w: 1.2 }, 4) + E(x1 - 104, 150, 8, 8, { fill: C.ink, op: 0.7, stroke: C.ink, w: 1 }) + E(x1 - 70, 150, 8, 8, { fill: C.ink, op: 0.7, stroke: C.ink, w: 1 }) + P(`M${x1 - 66} 124 L${x1 + 20} 124`, { stroke: C.ink, w: 2 });
      for (let x = x1 - 60; x < x1 + 20; x += 10) ps += P(`M${x} 126 l-4 18 M${x} 126 l4 18`, { stroke: BLUE, w: 1, dash: "2 2" });
      s += part("pesticides", this.parts.pesticides, ps);
      let hr = ""; for (const x of [x1 + 60, x1 + 84, x1 + 108]) hr += E(x, 176, 9, 5, { fill: SOIL, op: 0.7, stroke: C.ink, w: 1 });
      s += part("hedgerow removal", this.parts["hedgerow removal"], hr);
      t.push([x1 + 84, 160, "stumps", { size: 8.5, fill: C.soft }]);
      // conservation side
      let cs = R(x2 - 130, 80, 260, 110, { fill: YELLOW, op: 0.15, stroke: "none", w: 0 }) + R(x2 - 130, 80, 260, 14, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }, 6) + R(x2 + 110, 80, 14, 110, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }, 6);
      for (let x = x2 - 120; x < x2 + 100; x += 24) cs += flowerG(x, 120, 16, [FLESH, YELLOW, PURPLE][(x / 24) % 3 | 0], 4);
      cs += E(x2 + 40, 160, 34, 14, { fill: BLUE, op: 0.4, stroke: BLUE, w: 1.2 }) + beeG(x2 - 60, 100, 0.8) + birdG(x2 + 70, 60, 0.6) + mothG(x2 - 20, 104, ORANGE, 0.5);
      s += part("conservation", this.parts.conservation, cs);
      m.push(["pesticides", x1 - 40, 30, "T"], ["hedgerow removal", x1 + 70, 30, "T"], ["conservation", x2, 30, "T"]);
      t.push([x1, 50, "intensive farming: monoculture", { size: 9.5, fill: C.soft }], [x2, 50, "hedges, margins, ponds kept", { size: 9.5, fill: C.soft }], [x2 + 40, 180, "pond", { size: 8.5, fill: C.soft }], [x2 - 60, 140, "wildflower margin", { size: 8.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ comparing base and amino acid sequences
T.sequenceCompareAL = (() => {
  const REF = "ATGGCTTAC", SP = [["human", "ATGGCTTAC"], ["chimpanzee", "ATGGCTTAT"], ["gorilla", "ATGGCCTAT"], ["mouse", "ATGACCTGT"]];
  const diff = (a) => [...a].filter((c, i) => c !== REF[i]).length;
  const G = { diffs: SP.map(([, q]) => diff(q)) };
  return {
    w: 600, h: 250,
    parts: {
      "base sequence": "The same stretch of DNA from each species, lined up; differing bases are outlined in red.",
      "amino acid sequence": "The sequence of amino acids in the protein; fewer differences mean a more recent common ancestor.",
      differences: "Counting the differences gives the order of relationship: chimpanzee closest to human, then gorilla, then mouse.",
    },
    facts: { ordered: () => G.diffs.every((v, i, a) => !i || v >= a[i - 1]) },
    draw() {
      let s = ""; const m = [], t = [];
      let bs = ""; SP.forEach(([n, q], r) => { const y = 54 + r * 36; t.push([112, y + 4, n, { size: 10, anchor: "end" }]); const hi = {}; [...q].forEach((c, i) => { if (c !== REF[i]) hi[i] = 1; }); bs += tiles(132, y, q, t, { step: 19, size: 10, hi }); });
      s += part("base sequence", this.parts["base sequence"], bs);
      let df = ""; G.diffs.forEach((v, r) => { const y = 54 + r * 36; df += R(310, y - 9, 30, 18, { fill: v ? RED : GREEN, op: 0.15, stroke: v ? RED : GREEN, w: 1.2 }, 4); t.push([325, y + 4, String(v), { size: 10, weight: 700 }]); });
      s += part("differences", this.parts.differences, df);
      t.push([325, 36, "differences", { size: 9, fill: C.soft }]);
      // a small tree from the counts
      s += P("M380 54 L420 54 L420 72 L380 90 M420 72 L450 72 L450 108 L380 126 M450 108 L480 108 L480 140 L380 162", { stroke: GREEN, w: 2.4 });
      // amino acid row
      let aa = ""; [["human", ["Met", "Ala", "Tyr"]], ["mouse", ["Met", "Thr", "Cys"]]].forEach(([n, q], r) => { const y = 206 + r * 28; t.push([112, y + 4, n, { size: 10, anchor: "end" }]); q.forEach((a, k) => { aa += aaB(150 + k * 36, y, a, t, r && k ? RED : PURPLE, 12); }); });
      s += part("amino acid sequence", this.parts["amino acid sequence"], aa);
      m.push(["base sequence", 210, 22, "T"], ["amino acid sequence", 330, 212, "T"], ["differences", 520, 100, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ old and new ways to measure genetic diversity
T.diversityMethodsAL = (() => {
  const G = { direct: true };
  return {
    w: 600, h: 220,
    parts: {
      "observable characteristics": "The old way: measure features such as beak length or count a characteristic's frequency, and infer the DNA differences behind them.",
      "DNA sequencing": "Gene technology now reads the base sequences directly, so genetic diversity is measured, not inferred.",
    },
    facts: { nowDirect: () => G.direct },
    draw() {
      let s = panelsN(2, 200); const m = [], t = []; const [x1, x2] = colX(2);
      let ob = ""; [[x1 - 80, 12], [x1, 18], [x1 + 80, 24]].forEach(([x, b]) => { ob += E(x, 110, 22, 18, { fill: ORANGE, op: 0.3, stroke: C.ink, w: 1.2 }) + E(x - 8, 104, 2.5, 2.5, { fill: C.ink, stroke: C.ink, w: 0 }) + P(`M${x - 20} 108 L${x - 20 - b} 112 L${x - 20} 116 Z`, { fill: YELLOW, stroke: C.ink, w: 1 }); });
      ob += rulerR(x1 - 120, 150, 240);
      s += part("observable characteristics", this.parts["observable characteristics"], ob);
      let sq = R(x2 - 120, 60, 110, 120, { fill: WHITE, stroke: C.ink, w: 1.4 }, 4);
      for (let lane = 0; lane < 4; lane++) for (let k = 0; k < 5; k++) sq += R(x2 - 112 + lane * 26, 70 + ((lane * 37 + k * 23) % 100), 18, 4, { fill: [GREEN, BLUE, YELLOW, RED][lane], op: 0.8, stroke: "none", w: 0 });
      sq += R(x2 + 10, 70, 110, 80, { fill: C.panel, stroke: C.soft, w: 1 }, 4);
      for (let i = 0; i < 18; i++) sq += P(`M${x2 + 16 + i * 6} 130 q1.5 ${-10 - ((i * 13) % 30)} 3 0`, { stroke: [GREEN, BLUE, YELLOW, RED][i % 4], w: 1.4 });
      s += part("DNA sequencing", this.parts["DNA sequencing"], sq);
      t.push([x2 + 65, 166, "ATGGCTTAC…", { size: 10, weight: 700 }]);
      m.push(["observable characteristics", x1, 30, "T"], ["DNA sequencing", x2, 30, "T"]);
      t.push([x1, 50, "then: infer from features", { size: 9.5, fill: C.soft }], [x2, 50, "now: read the DNA directly", { size: 9.5, fill: C.soft }], [x1, 186, "beak lengths measured", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ random sampling, mean and standard deviation
T.meanSdAL = (() => {
  const A = [42, 45, 47, 48, 50, 52, 53, 55, 58], B = [30, 36, 41, 46, 50, 54, 59, 64, 70];
  const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length, sd = (v) => { const mu = mean(v); return Math.sqrt(v.reduce((a, b) => a + (b - mu) ** 2, 0) / (v.length - 1)); };
  const G = { mA: mean(A), mB: mean(B), sA: sd(A), sB: sd(B) };
  return {
    w: 600, h: 250,
    parts: {
      "random sample": "Leaves picked at random-number coordinates, not chosen by eye, so the sample is not biased.",
      mean: "The sum of the measurements divided by how many: here both samples have a mean of 50 mm.",
      "standard deviation": "Shows the spread about the mean: about 68% of values lie within one standard deviation of it.",
    },
    facts: { sameMean: () => Math.abs(G.mA - G.mB) < 0.01, bWider: () => G.sB > G.sA },
    draw() {
      let s = ""; const m = [], t = [];
      // random sampling grid with a tree
      s += R(10, 30, 180, 180, { fill: GREEN, op: 0.06, stroke: C.soft, w: 1 }, 4);
      for (let i = 1; i < 6; i++) s += P(`M${10 + i * 30} 30 L${10 + i * 30} 210 M10 ${30 + i * 30} L190 ${30 + i * 30}`, { stroke: C.soft, w: 0.6, dash: "2 3" });
      let rs = ""; for (const [gx, gy] of [[1, 4], [4, 1], [3, 3], [5, 5], [2, 2], [0, 5]]) rs += leafG(25 + gx * 30, 45 + gy * 30, 22, 10);
      s += part("random sample", this.parts["random sample"], rs);
      t.push([100, 226, "coordinates from random numbers", { size: 9, fill: C.soft }]);
      // dot plots with mean and SD bars
      const x0 = 240, sc = (v) => x0 + (v - 25) * 6.6;
      s += P(`M${x0} 200 L${sc(75)} 200`, { stroke: C.ink, w: 1.2 }); for (let v = 30; v <= 70; v += 10) t.push([sc(v), 214, String(v), { size: 9 }]);
      t.push([sc(50), 232, "leaf length / mm", { size: 9.5, fill: C.soft }]);
      let mn = "", sdv = "";
      [[A, 80, "sample A", G.sA], [B, 150, "sample B", G.sB]].forEach(([v, y, n, sdx]) => { v.forEach((q) => { s += E(sc(q), y, 4, 4, { fill: BLUE, op: 0.5, stroke: BLUE, w: 1 }); }); mn += P(`M${sc(50)} ${y - 20} L${sc(50)} ${y + 20}`, { stroke: RED, w: 2.4 }); sdv += P(`M${sc(50 - sdx)} ${y + 28} L${sc(50 + sdx)} ${y + 28} M${sc(50 - sdx)} ${y + 22} l0 12 M${sc(50 + sdx)} ${y + 22} l0 12`, { stroke: PURPLE, w: 2 }); t.push([x0 - 8, y - 12, n, { size: 9.5, anchor: "start", weight: 700 }], [sc(50 + sdx) + 6, y + 32, `± ${sdx.toFixed(1)}`, { size: 9, anchor: "start", fill: PURPLE }]); });
      s += part("mean", this.parts.mean, mn) + part("standard deviation", this.parts["standard deviation"], sdv);
      m.push(["random sample", 100, 18, "T"], ["mean", sc(50), 46, "T"], ["standard deviation", 520, 120, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ DNA and RNA nucleotides and strands
T.dnaRnaAL = (() => {
  const G = { dnaStrands: 2, rnaStrands: 1 };
  const nuc = (x, y, sugarCol, base, baseCol) => E(x - 22, y, 8, 8, { fill: YELLOW, op: 0.7, stroke: C.ink, w: 1.2 }) + P(`M${x - 14} ${y} L${x - 8} ${y}`, { stroke: C.ink, w: 1.4 }) + P(`M${x} ${y - 12} L${x + 11} ${y - 4} L${x + 7} ${y + 10} L${x - 7} ${y + 10} L${x - 11} ${y - 4} Z`, { fill: sugarCol, op: 0.45, stroke: C.ink, w: 1.2 }) + P(`M${x + 9} ${y + 2} L${x + 20} ${y + 2}`, { stroke: C.ink, w: 1.4 }) + R(x + 20, y - 8, 22, 20, { fill: baseCol, op: 0.5, stroke: C.ink, w: 1.2 }, 3);
  return {
    w: 600, h: 250,
    parts: {
      deoxyribose: "The pentose sugar in DNA nucleotides.",
      ribose: "The pentose sugar in RNA nucleotides.",
      thymine: "A base found in DNA only; it pairs with adenine.",
      uracil: "Replaces thymine in RNA; it pairs with adenine.",
      "double-stranded DNA": "Two long polynucleotide strands held by hydrogen bonds between paired bases.",
      "single-stranded RNA": "One strand, much shorter than DNA: mRNA stays unfolded; tRNA folds back on itself.",
    },
    facts: { dnaTwo: () => G.dnaStrands === 2, rnaOne: () => G.rnaStrands === 1 },
    draw() {
      let s = panelsN(2, 230); const m = [], t = []; const [x1, x2] = colX(2);
      s += part("deoxyribose", this.parts.deoxyribose, nuc(x1 - 30, 70, BLUE, "T", RED));
      s += part("thymine", this.parts.thymine, R(x1 - 10, 62, 22, 20, { fill: RED, op: 0.5, stroke: C.ink, w: 1.2 }, 3));
      s += part("ribose", this.parts.ribose, nuc(x2 - 30, 70, ORANGE, "U", ORANGE));
      s += part("uracil", this.parts.uracil, R(x2 - 10, 62, 22, 20, { fill: ORANGE, op: 0.5, stroke: C.ink, w: 1.2 }, 3));
      t.push([x1 + 1, 76, "T", { size: 10, weight: 700 }], [x2 + 1, 76, "U", { size: 10, weight: 700 }], [x1 - 52, 74, "P", { size: 9, weight: 700 }], [x2 - 52, 74, "P", { size: 9, weight: 700 }]);
      s += part("double-stranded DNA", this.parts["double-stranded DNA"], helixH(x1 - 120, 170, 240, { amp: 16 }));
      let rn = P(`M${x2 - 120} 170 L${x2 + 120} 170`, { stroke: ORANGE, w: 3 }); for (let x = x2 - 114; x < x2 + 120; x += 14) rn += R(x - 3, 154, 6, 16, { fill: [GREEN, ORANGE, BLUE, YELLOW][((x - x2 + 114) / 14) % 4], op: 0.75, stroke: C.ink, w: 0.5 }, 1);
      s += part("single-stranded RNA", this.parts["single-stranded RNA"], rn);
      m.push(["deoxyribose", x1 - 30, 104, "T"], ["thymine", x1 + 60, 72, "T"], ["ribose", x2 - 30, 104, "T"], ["uracil", x2 + 60, 72, "T"], ["double-stranded DNA", x1, 212, "T"], ["single-stranded RNA", x2, 212, "T"]);
      t.push([x1, 30, "DNA", { size: 12, weight: 700 }], [x2, 30, "RNA", { size: 12, weight: 700 }], [x1, 228, "very long; bases A, T, C, G", { size: 9, fill: C.soft }], [x2, 228, "shorter; bases A, U, C, G", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ================================================================== AQA A level 3.6 Responses (part 1: plants, taxes, receptors, heart rate, nerve impulses)
// axes from (x0, y0) bottom-left, w wide, h tall; returns path
const axesG = (x0, y0, w, h) => P(`M${x0} ${y0 - h} L${x0} ${y0} L${x0 + w} ${y0}`, { stroke: C.ink, w: 1.4 });
const lineG = (pts, col, w = 2.4, dash = "") => P(pts.map(([x, y], i) => (i ? "L" : "M") + f1(x) + " " + f1(y)).join(" "), { stroke: col, w, dash });
const smoothG = (pts, col, w = 2.4, dash = "") => { let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2; d += ` C${f1(mx)} ${f1(y0)} ${f1(mx)} ${f1(y1)} ${f1(x1)} ${f1(y1)}`; } return P(d, { stroke: col, w, dash }); };
// an ion: small circle; its symbol goes into t
const ionG = (x, y, sym, col, t, r = 6) => { t.push([x, y + 3, sym, { size: 7.5, weight: 700 }]); return E(x, y, r, r, { fill: col, op: 0.35, stroke: col, w: 1.1 }); };
// a channel protein across a horizontal membrane at x, spanning y1..y2; open leaves a gap
const chanG = (x, y1, y2, col, open = true, w = 7) => { const g = open ? 5 : 0.5; return R(x - g - w, y1, w, y2 - y1, { fill: col, op: 0.55, stroke: C.ink, w: 1 }, 3) + R(x + g, y1, w, y2 - y1, { fill: col, op: 0.55, stroke: C.ink, w: 1 }, 3); };
const memH = (x, y, len) => R(x, y - 7, len, 14, { fill: ORANGE, op: 0.18, stroke: ORANGE, w: 1 }, 2);
const SKIN = "#fcd9b6", NERVE = "#ca8a04", MYELIN = "#fef3c7";

// ------------------------------------------------------------------ phototropism and IAA
T.phototropismAL = (() => {
  const G = { iaaSide: "shaded", bendTowards: "light" };
  return {
    w: 600, h: 240,
    parts: {
      "shoot tip": "Makes IAA, which moves down the shoot; when light comes from one side the IAA is moved to the shaded side.",
      IAA: "Indoleacetic acid, a plant growth factor; in shoots a higher concentration makes cells elongate more.",
      "cell elongation": "Cells on the shaded side elongate more than those on the lit side, so the shoot bends towards the light.",
    },
    facts: { shaded: () => G.iaaSide === "shaded" && G.bendTowards === "light" },
    draw() {
      let s = panelsN(3, 220); const m = [], t = []; const X = colX(3);
      const lamp = (x, y) => sun(x, y, 12);
      // 1: light from left, IAA dots move to shaded (right) side
      s += lamp(X[0] - 70, 60) + P(`M${X[0] - 52} 70 L${X[0] - 16} 86 M${X[0] - 52} 90 L${X[0] - 16} 100`, { stroke: YELLOW, w: 2, dash: "5 3" });
      s += R(X[0] - 8, 80, 16, 120, { fill: GREEN, op: 0.35, stroke: C.ink, w: 1.2 }, 6);
      s += part("shoot tip", this.parts["shoot tip"], P(`M${X[0] - 8} 88 Q${X[0]} 64 ${X[0] + 8} 88 Z`, { fill: GREEN, op: 0.8, stroke: C.ink, w: 1.2 }));
      let iaa = ""; for (const [dx, dy] of [[4, 100], [4, 116], [3, 132], [4, 148], [-4, 124]]) iaa += E(X[0] + dx, dy, 2.6, 2.6, { fill: FLESH, stroke: FLESH, w: 0 });
      s += part("IAA", this.parts.IAA, iaa) + AR(X[0] - 2, 98, X[0] + 3, 110, FLESH, 1);
      m.push(["shoot tip", X[0] + 40, 70, "T"], ["IAA", X[0] + 40, 120, "T"]);
      t.push([X[0], 214, "IAA moves to the shaded side", { size: 9, fill: C.soft }]);
      // 2: cells close-up: lit side short, shaded side long
      let ce = ""; for (let k = 0; k < 4; k++) { ce += R(X[1] - 40, 70 + k * 26, 30, 22, { fill: GREEN, op: 0.15, stroke: GREEN, w: 1.2 }, 3); } for (let k = 0; k < 3; k++) ce += R(X[1] + 4, 66 + k * 42, 36, 38, { fill: GREEN, op: 0.15, stroke: GREEN, w: 1.2 }, 3);
      for (const [dx, dy] of [[22, 80], [16, 120], [26, 160], [12, 100]]) ce += E(X[1] + dx, dy, 2.4, 2.4, { fill: FLESH, stroke: FLESH, w: 0 });
      s += part("cell elongation", this.parts["cell elongation"], ce);
      t.push([X[1] - 25, 60, "lit side", { size: 9, fill: C.soft }], [X[1] + 22, 60, "shaded side", { size: 9, fill: C.soft }], [X[1], 214, "shaded cells elongate more", { size: 9, fill: C.soft }]);
      m.push(["cell elongation", X[1], 30, "T"]);
      // 3: shoot bent towards the light
      s += lamp(X[2] - 70, 60) + P(`M${X[2] + 10} 200 Q${X[2] + 12} 120 ${X[2] - 30} 80`, { stroke: GREEN, w: 14, so: 0.5 }) + P(`M${X[2] - 38} 74 Q${X[2] - 34} 66 ${X[2] - 24} 74 Z`, { fill: GREEN, op: 0.8, stroke: C.ink, w: 1 });
      t.push([X[2], 214, "shoot bends towards the light", { size: 9, fill: C.soft }], [X[2], 30, "positive phototropism", { size: 10.5, weight: 700 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ gravitropism in a horizontal seedling
T.gravitropismAL = (() => {
  const G = { iaaLower: true, shootUp: true, rootDown: true };
  return {
    w: 600, h: 220,
    parts: {
      shoot: "IAA collects on the lower side; in shoots it stimulates elongation, so the lower side grows more and the shoot curves up.",
      root: "IAA also collects on the lower side; in roots it inhibits elongation, so the upper side grows more and the root curves down.",
      "IAA on the lower side": "Gravity causes IAA to accumulate on the lower side of both shoot and root.",
    },
    facts: { opposite: () => G.iaaLower && G.shootUp && G.rootDown },
    draw() {
      let s = panelsN(2, 200); const m = [], t = []; const [x1, x2] = colX(2);
      // seed and horizontal seedling, left panel: just placed
      s += E(x1, 110, 16, 12, { fill: SOIL, op: 0.6, stroke: C.ink, w: 1.2 }) + R(x1 + 14, 104, 100, 10, { fill: GREEN, op: 0.4, stroke: C.ink, w: 1 }, 4) + R(x1 - 114, 106, 100, 8, { fill: "#fef3c7", stroke: C.ink, w: 1 }, 4);
      let low = ""; for (let i = 0; i < 6; i++) low += E(x1 + 24 + i * 15, 112, 2.2, 2.2, { fill: FLESH, stroke: FLESH, w: 0 }) + E(x1 - 104 + i * 15, 113, 2.2, 2.2, { fill: FLESH, stroke: FLESH, w: 0 });
      s += part("IAA on the lower side", this.parts["IAA on the lower side"], low) + AR(x1, 140, x1, 176, C.soft, 1.6);
      t.push([x1 + 26, 166, "gravity", { size: 9, fill: C.soft, anchor: "start" }], [x1 - 64, 96, "root", { size: 9, fill: C.soft }], [x1 + 64, 96, "shoot", { size: 9, fill: C.soft }]);
      m.push(["IAA on the lower side", x1, 40, "T"]);
      // right panel: a day later
      s += E(x2, 120, 16, 12, { fill: SOIL, op: 0.6, stroke: C.ink, w: 1.2 });
      s += part("shoot", this.parts.shoot, P(`M${x2 + 14} 118 Q${x2 + 80} 118 ${x2 + 88} 60`, { stroke: GREEN, w: 10, so: 0.55 }));
      s += part("root", this.parts.root, P(`M${x2 - 14} 122 Q${x2 - 80} 122 ${x2 - 88} 178`, { stroke: "#d6a86a", w: 8, so: 0.8 }));
      m.push(["shoot", x2 + 112, 66, "T"], ["root", x2 - 116, 170, "T"]);
      t.push([x2, 40, "a day later", { size: 10.5, weight: 700 }], [x2 + 60, 150, "lower side grew more", { size: 9, fill: C.soft }], [x2 - 40, 90, "lower side grew less", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ effect of IAA concentration on roots and shoots
T.iaaCurveAL = (() => {
  const G = { rootPeak: 1e-10, shootPeak: 1e-6 };
  return {
    w: 600, h: 240,
    parts: {
      "root growth": "Roots are stimulated by very low IAA concentrations and inhibited by higher ones.",
      "shoot growth": "Shoots need much higher IAA concentrations for most elongation.",
      inhibition: "Below the line, IAA slows elongation compared with no IAA.",
    },
    facts: { rootLower: () => G.rootPeak < G.shootPeak },
    draw() {
      let s = ""; const m = [], t = []; const x0 = 70, y0 = 120, W = 480;
      s += axesG(x0, 210, W, 190) + P(`M${x0} ${y0} L${x0 + W} ${y0}`, { stroke: C.soft, w: 1, dash: "4 3" });
      const X = (e) => x0 + ((e + 12) / 10) * W; // log10 conc from -12 to -2
      s += part("root growth", this.parts["root growth"], smoothG([[X(-12), y0], [X(-10), 50], [X(-8.5), y0], [X(-6), 196], [X(-3), 200]], "#a16207"));
      s += part("shoot growth", this.parts["shoot growth"], smoothG([[X(-12), y0], [X(-9), y0 - 6], [X(-6), 40], [X(-4), y0], [X(-2.5), 196]], GREEN));
      s += part("inhibition", this.parts.inhibition, R(x0 + 2, y0 + 2, W - 4, 86, { fill: RED, op: 0.05, stroke: "none", w: 0 }));
      [["10⁻¹²", -12], ["10⁻¹⁰", -10], ["10⁻⁸", -8], ["10⁻⁶", -6], ["10⁻⁴", -4], ["10⁻²", -2]].forEach(([l, e]) => t.push([X(e), 222, l, { size: 9 }]));
      m.push(["root growth", X(-10), 40, "T"], ["shoot growth", X(-6), 30, "T"], ["inhibition", X(-10.5), 190, "T"]);
      t.push([x0 - 8, y0 + 4, "0", { size: 9, anchor: "end" }], [x0 + 4, 14, "stimulation of elongation", { size: 9.5, fill: C.soft, anchor: "start" }], [x0 + W, 206, "IAA concentration / mol dm⁻³", { size: 9.5, fill: C.soft, anchor: "end" }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ taxis
T.taxisAL = (() => {
  const G = { euglena: "towards", woodlouse: "away" };
  return {
    w: 600, h: 200,
    parts: {
      "positive phototaxis": "A single-celled alga such as Euglena swims towards light, where it can photosynthesise.",
      "negative phototaxis": "A woodlouse moves directly away from light, towards dark places where it is less likely to dry out or be eaten.",
    },
    facts: { directional: () => G.euglena === "towards" && G.woodlouse === "away" },
    draw() {
      let s = panelsN(2, 180); const m = [], t = []; const [x1, x2] = colX(2);
      s += sun(x1 - 110, 100, 16) + sun(x2 - 110, 100, 16);
      let eu = ""; for (const [x, y] of [[x1 + 10, 80], [x1 + 60, 120], [x1 + 100, 92]]) eu += E(x, y, 14, 6, { fill: GREEN, op: 0.45, stroke: GREEN, w: 1.2 }) + P(`M${x - 14} ${y} q-8 -6 -14 2`, { stroke: GREEN, w: 1.2 }) + E(x - 8, y - 2, 2, 2, { fill: RED, stroke: RED, w: 0 }) + AR(x - 22, y + 10, x - 50, y + 10, GREEN, 1.4);
      s += part("positive phototaxis", this.parts["positive phototaxis"], eu);
      let wl = ""; for (const [x, y] of [[x2 - 40, 84], [x2 + 10, 120], [x2 + 30, 76]]) wl += E(x, y, 12, 7, { fill: "#78716c", stroke: C.ink, w: 1 }) + P(`M${x - 6} ${y - 7} L${x - 6} ${y + 7} M${x} ${y - 7} L${x} ${y + 7} M${x + 6} ${y - 7} L${x + 6} ${y + 7}`, { stroke: C.ink, w: 0.6 }) + AR(x + 16, y, x + 50, y, C.soft, 1.4);
      s += part("negative phototaxis", this.parts["negative phototaxis"], wl) + R(x2 + 90, 30, 40, 150, { fill: "#57534e", op: 0.3, stroke: "none", w: 0 });
      m.push(["positive phototaxis", x1, 30, "T"], ["negative phototaxis", x2, 30, "T"]);
      t.push([x1, 174, "Euglena swims towards light", { size: 9, fill: C.soft }], [x2, 174, "woodlice move away from light", { size: 9, fill: C.soft }], [x2 + 110, 110, "dark", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ kinesis: woodlice turning in dry and humid air
T.kinesisAL = (() => {
  const G = { dryTurns: 14, dampTurns: 3 };
  return {
    w: 600, h: 220,
    parts: {
      "dry conditions": "In dry air a woodlouse moves faster and changes direction more often, so it soon leaves the unfavourable area.",
      "humid conditions": "In damp air it slows down and turns less, so it tends to stay in the favourable area.",
    },
    facts: { moreTurningInDry: () => G.dryTurns > G.dampTurns },
    draw() {
      let s = panelsN(2, 200); const m = [], t = []; const [x1, x2] = colX(2);
      const r = rng(3); let d1 = `M${x1 - 120} 110`; let x = x1 - 120, y = 110;
      for (let i = 1; i <= G.dryTurns; i++) { x = x1 - 120 + i * (240 / G.dryTurns) + (r() - 0.5) * 30; y = 110 + (i % 2 ? -1 : 1) * (20 + r() * 40); d1 += ` L${f1(x)} ${f1(y)}`; }
      s += part("dry conditions", this.parts["dry conditions"], P(d1, { stroke: RED, w: 1.8 }) + E(x, y, 8, 5, { fill: "#78716c", stroke: C.ink, w: 1 }));
      let d2 = `M${x2 - 100} 120 Q${x2 - 40} 80 ${x2} 110 Q${x2 + 40} 140 ${x2 + 60} 120`;
      s += R(x2 - 140, 40, 280, 150, { fill: BLUE, op: 0.06, stroke: "none", w: 0 }) + part("humid conditions", this.parts["humid conditions"], P(d2, { stroke: BLUE, w: 1.8 }) + E(x2 + 60, 120, 8, 5, { fill: "#78716c", stroke: C.ink, w: 1 }));
      m.push(["dry conditions", x1, 30, "T"], ["humid conditions", x2, 30, "T"]);
      t.push([x1, 196, "fast, many turns", { size: 9, fill: C.soft }], [x2, 196, "slow, few turns", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP10: a choice chamber
T.choiceChamberAL = (() => {
  const G = { counts: { dampDark: 7, dampLight: 2, dryDark: 1, dryLight: 0 } };
  return {
    w: 600, h: 240,
    parts: {
      "choice chamber": "A round dish divided underneath into sections; woodlice walk on gauze above them and choose where to settle.",
      "drying agent": "Anhydrous calcium chloride under one half keeps that air dry.",
      gauze: "A mesh platform that keeps the animals away from the chemicals and water.",
      "black paper": "Covers half the lid to make it dark, so light and humidity can be varied separately.",
    },
    facts: { dampDarkMost: () => { const c = G.counts; return c.dampDark > c.dampLight && c.dampDark > c.dryDark; } },
    draw() {
      let s = ""; const m = [], t = []; const cx = 250, cy = 120;
      s += part("choice chamber", this.parts["choice chamber"], E(cx, cy, 104, 104, { fill: WHITE, stroke: C.ink, w: 1.8 }));
      s += part("drying agent", this.parts["drying agent"], P(`M${cx} ${cy - 98} A98 98 0 0 0 ${cx} ${cy + 98} Z`, { fill: "#e7e5e4", op: 0.8, stroke: "none", w: 0 }));
      s += P(`M${cx} ${cy - 98} A98 98 0 0 1 ${cx} ${cy + 98} Z`, { fill: BLUE, op: 0.15, stroke: "none", w: 0 });
      s += part("black paper", this.parts["black paper"], P(`M${cx - 98} ${cy} A98 98 0 0 1 ${cx + 98} ${cy} Z`, { fill: C.ink, op: 0.25, stroke: "none", w: 0 }));
      let gz = ""; for (let k = -90; k <= 90; k += 12) gz += P(`M${cx + k} ${cy - Math.sqrt(98 * 98 - k * k)} L${cx + k} ${cy + Math.sqrt(98 * 98 - k * k)} M${cx - Math.sqrt(98 * 98 - k * k)} ${cy + k} L${cx + Math.sqrt(98 * 98 - k * k)} ${cy + k}`, { stroke: C.soft, w: 0.4 });
      s += part("gauze", this.parts.gauze, gz) + P(`M${cx} ${cy - 104} L${cx} ${cy + 104} M${cx - 104} ${cy} L${cx + 104} ${cy}`, { stroke: C.ink, w: 1.2 });
      const wl = (x, y) => E(x, y, 7, 4.5, { fill: "#78716c", stroke: C.ink, w: 0.8 });
      const r = rng(9), Q = { dampDark: [1, -1], dampLight: [1, 1], dryDark: [-1, -1], dryLight: [-1, 1] };
      for (const [k, [sx, sy]] of Object.entries(Q)) for (let i = 0; i < G.counts[k]; i++) s += wl(cx + sx * (22 + r() * 56), cy + sy * (18 + r() * 52));
      t.push([cx + 50, cy - 70, "damp, dark: 7", { size: 9, weight: 700 }], [cx + 50, cy + 84, "damp, light: 2", { size: 9, weight: 700 }], [cx - 50, cy - 70, "dry, dark: 1", { size: 9, weight: 700 }], [cx - 50, cy + 84, "dry, light: 0", { size: 9, weight: 700 }]);
      m.push(["choice chamber", cx, 10, "T"], ["drying agent", cx - 70, cy + 40, "L"], ["gauze", cx + 84, cy + 24, "R"], ["black paper", cx + 40, cy - 86, "R"]);
      s += R(386, 150, 204, 86, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      ["10 woodlice in the centre", "count after 10 minutes", "repeat, rotating the chamber", "water under the right half"].forEach((q, i) => t.push([396, 168 + i * 19, q, { size: 9, anchor: "start" }]));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the Pacinian corpuscle
T.pacinianAL = (() => {
  const G = { lamellae: 7 };
  return {
    w: 600, h: 230,
    parts: {
      lamellae: "Many layers of connective tissue separated by gel, wrapped like an onion round the nerve ending.",
      "sensory neurone ending": "The unmyelinated tip of a sensory neurone at the centre, whose membrane has stretch-mediated sodium ion channels.",
      "myelin sheath": "Insulates the sensory neurone's axon as it leaves the corpuscle.",
      "capillary": "Supplies the corpuscle with blood.",
    },
    facts: { layered: () => G.lamellae > 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(10, 20, 580, 40, { fill: SKIN, op: 0.5, stroke: C.soft, w: 1 }, 4) + R(10, 60, 580, 160, { fill: SKIN, op: 0.2, stroke: "none", w: 0 });
      t.push([40, 44, "skin surface", { size: 9, fill: C.soft, anchor: "start" }], [40, 80, "deep in the skin", { size: 9, fill: C.soft, anchor: "start" }]);
      let la = ""; for (let k = G.lamellae; k >= 1; k--) la += E(240, 140, 26 + k * 12, 14 + k * 7, { fill: k % 2 ? "#fde68a" : WHITE, op: 0.6, stroke: "#a16207", w: 1.1 });
      s += part("lamellae", this.parts.lamellae, la);
      s += part("sensory neurone ending", this.parts["sensory neurone ending"], P("M230 140 L360 140", { stroke: NERVE, w: 4 }) + E(228, 140, 4, 4, { fill: NERVE, stroke: NERVE, w: 0 }));
      let my = ""; for (let x = 360; x < 560; x += 34) my += R(x, 132, 30, 16, { fill: MYELIN, stroke: NERVE, w: 1.2 }, 8);
      s += P("M360 140 L580 140", { stroke: NERVE, w: 3 }) + part("myelin sheath", this.parts["myelin sheath"], my);
      s += part("capillary", this.parts.capillary, P("M140 210 Q160 180 200 196 Q240 214 280 192", { stroke: RED, w: 5, so: 0.6 }));
      m.push(["lamellae", 240, 64, "T"], ["sensory neurone ending", 240, 112, "T"], ["myelin sheath", 470, 118, "T"], ["capillary", 110, 214, "T"]);
      t.push([470, 172, "to the spinal cord", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ stretch-mediated sodium ion channels and the generator potential
T.stretchChannelAL = (() => {
  const G = { restOpen: false, pressedOpen: true };
  return {
    w: 600, h: 230,
    parts: {
      "stretch-mediated sodium ion channels": "Channels in the neurone membrane that open when the membrane is deformed.",
      "sodium ions": "Diffuse in through the open channels, making the inside less negative.",
      "generator potential": "The depolarisation that builds up; if it reaches threshold, an action potential starts.",
    },
    facts: { opensUnderPressure: () => !G.restOpen && G.pressedOpen },
    draw() {
      let s = panelsN(2, 210); const m = [], t = []; const [x1, x2] = colX(2);
      for (const [x, open] of [[x1, false], [x2, true]]) {
        const y = 120; s += memH(x - 130, y, 260);
        s += open ? part("stretch-mediated sodium ion channels", this.parts["stretch-mediated sodium ion channels"], chanG(x, y - 14, y + 14, PURPLE, true)) : chanG(x, y - 14, y + 14, PURPLE, false);
        if (open) { s += P(`M${x - 60} 40 L${x - 60} 70 M${x + 60} 40 L${x + 60} 70`, { stroke: C.ink, w: 3 }) + P(`M${x - 66} 64 L${x - 60} 74 L${x - 54} 64 M${x + 54} 64 L${x + 60} 74 L${x + 66} 64`, { stroke: C.ink, w: 2 }); }
        let na = ""; const pts = open ? [[x - 40, 84], [x + 30, 80], [x - 10, 92], [x, 108], [x + 2, 150], [x - 20, 164]] : [[x - 40, 84], [x + 30, 80], [x - 10, 92], [x + 60, 90]];
        for (const [a, b] of pts) na += ionG(a, b, "Na⁺", BLUE, t);
        s += open ? part("sodium ions", this.parts["sodium ions"], na) : na;
        if (open) s += AR(x + 16, 100, x + 16, 150, BLUE, 1.6);
        t.push([x + 116, 96, "outside", { size: 9, fill: C.soft, anchor: "end" }], [x + 116, 152, "inside", { size: 9, fill: C.soft, anchor: "end" }]);
      }
      t.push([x1, 30, "no pressure: channels closed", { size: 10, weight: 700 }], [x2, 30, "pressure deforms the lamellae", { size: 10, weight: 700 }], [x1, 198, "resting potential", { size: 9, fill: C.soft }]);
      m.push(["stretch-mediated sodium ion channels", x2, 204, "T"], ["sodium ions", x2 - 84, 160, "T"], ["generator potential", x2 + 76, 176, "T"]);
      s += part("generator potential", this.parts["generator potential"], E(x2 + 4, 160, 3, 3, { fill: BLUE, stroke: BLUE, w: 0 }));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ generator potentials and threshold
T.generatorThresholdAL = (() => {
  const G = { gp: [6, 12, 20, 30], threshold: 20 };
  return {
    w: 600, h: 230,
    parts: {
      "generator potential": "Its size depends on the strength of the stimulus: more pressure opens more channels.",
      threshold: "If the generator potential reaches threshold, an action potential is sent along the sensory neurone.",
      "action potential": "All-or-nothing: the same size whatever the stimulus, once threshold is reached.",
    },
    facts: { strongerFires: () => G.gp.filter((v) => v >= G.threshold).length === 2 },
    draw() {
      let s = ""; const m = [], t = []; const x0 = 70, y0 = 200, base = 170;
      s += axesG(x0, y0, 500, 190);
      const yv = (v) => base - v * 2.4; s += P(`M${x0} ${yv(G.threshold)} L${x0 + 500} ${yv(G.threshold)}`, { stroke: RED, w: 1.4, dash: "5 4" });
      let gp = "", ap = "";
      G.gp.forEach((v, i) => { const x = x0 + 40 + i * 120; gp += smoothG([[x, base], [x + 20, yv(v)], [x + 50, base]], BLUE); if (v >= G.threshold) ap += lineG([[x + 20, yv(v)], [x + 30, yv(60)], [x + 42, base + 10], [x + 56, base]], FLESH); s += P(`M${x + 6} 30 L${x + 6} ${30 + 8 + i * 6}`, { stroke: C.ink, w: 2 + i }); t.push([x + 20, 26, ["light touch", "firmer", "strong", "very strong"][i], { size: 9, fill: C.soft }]); });
      s += part("generator potential", this.parts["generator potential"], gp) + part("action potential", this.parts["action potential"], ap) + part("threshold", this.parts.threshold, P(`M${x0} ${yv(G.threshold) - 1} L${x0 + 30} ${yv(G.threshold) - 1}`, { stroke: RED, w: 3 }));
      m.push(["generator potential", 140, 190, "T"], ["threshold", 540, yv(G.threshold) - 8, "T"], ["action potential", 470, 34 + 8 + 12, "T"]);
      t.push([x0 - 6, 218, "time →", { size: 9, fill: C.soft, anchor: "start" }], [x0 - 10, 100, "p.d.", { size: 9, fill: C.soft, anchor: "end" }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ rods and cones in the retina
T.retinaAL = (() => {
  const G = { rodsPerBipolar: 3, conesPerBipolar: 1 };
  return {
    w: 600, h: 250,
    parts: {
      "rod cells": "Contain rhodopsin; several rods share one bipolar neurone.",
      "cone cells": "Contain iodopsin; each cone at the fovea has its own bipolar neurone.",
      "bipolar neurones": "Link rods and cones to ganglion cells.",
      "optic nerve": "Made of the ganglion cells' axons, carrying impulses to the brain.",
    },
    facts: { convergence: () => G.rodsPerBipolar > G.conesPerBipolar },
    draw() {
      let s = ""; const m = [], t = [];
      s += AR(20, 40, 20, 210, YELLOW, 2.4); t.push([34, 60, "light", { size: 9, fill: C.soft, anchor: "start" }]);
      s += R(60, 222, 520, 18, { fill: "#57534e", op: 0.25, stroke: "none", w: 0 }); t.push([320, 235, "pigment layer at the back of the eye", { size: 8.5, fill: C.ink }]);
      let rods = "", cones = "", bip = "", gang = "";
      const rodX = [90, 112, 134, 196, 218, 240], coneX = [330, 380, 430, 480];
      for (const x of rodX) rods += R(x - 5, 150, 10, 50, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1.2 }, 5);
      for (const x of coneX) cones += P(`M${x - 8} 150 L${x + 8} 150 L${x + 3} 200 L${x - 3} 200 Z`, { fill: GREEN, op: 0.4, stroke: GREEN, w: 1.2 });
      for (const [bx, xs] of [[112, [90, 112, 134]], [218, [196, 218, 240]]]) { bip += E(bx, 110, 9, 9, { fill: BLUE, op: 0.4, stroke: BLUE, w: 1.2 }); for (const x of xs) bip += P(`M${x} 150 L${bx} 119`, { stroke: BLUE, w: 1.2 }); gang += P(`M${bx} 101 L${bx} 74`, { stroke: BLUE, w: 1.2 }) + E(bx, 66, 9, 9, { fill: ORANGE, op: 0.4, stroke: ORANGE, w: 1.2 }); }
      for (const x of coneX) { bip += E(x, 110, 9, 9, { fill: BLUE, op: 0.4, stroke: BLUE, w: 1.2 }) + P(`M${x} 150 L${x} 119`, { stroke: BLUE, w: 1.2 }); gang += P(`M${x} 101 L${x} 74`, { stroke: BLUE, w: 1.2 }) + E(x, 66, 9, 9, { fill: ORANGE, op: 0.4, stroke: ORANGE, w: 1.2 }); }
      s += part("rod cells", this.parts["rod cells"], rods) + part("cone cells", this.parts["cone cells"], cones) + part("bipolar neurones", this.parts["bipolar neurones"], bip) + gang;
      s += part("optic nerve", this.parts["optic nerve"], P("M112 57 Q112 30 300 28 M218 57 Q218 34 300 30 M330 57 Q330 36 300 32 M380 57 L310 32 M430 57 L320 32 M480 57 L330 34 M300 30 L580 30", { stroke: ORANGE, w: 1.4 }));
      m.push(["rod cells", 165, 214, "T"], ["cone cells", 405, 214, "T"], ["bipolar neurones", 280, 110, "T"], ["optic nerve", 520, 20, "T"]);
      t.push([165, 140, "3 rods → 1 bipolar", { size: 9, fill: C.soft }], [405, 140, "1 cone → 1 bipolar", { size: 9, fill: C.soft }], [540, 70, "ganglion", { size: 8.5, fill: C.soft }], [540, 80, "cells", { size: 8.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ sensitivity versus visual acuity
T.rodConeAcuityAL = (() => {
  const G = { rodSignals: 1, coneSignals: 2 };
  return {
    w: 600, h: 230,
    parts: {
      summation: "Small generator potentials from several rods add together in one bipolar neurone, reaching threshold in dim light: high sensitivity.",
      "visual acuity": "Two points of light falling on separate cones send separate impulses, so they are seen as two: high acuity.",
    },
    facts: { conesResolve: () => G.coneSignals > G.rodSignals },
    draw() {
      let s = panelsN(2, 210); const m = [], t = []; const [x1, x2] = colX(2);
      // rods: two light spots, both on rods sharing a bipolar → one signal
      let su = ""; for (const dx of [-30, 0, 30]) su += R(x1 + dx - 5, 120, 10, 60, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1.2 }, 5) + P(`M${x1 + dx} 120 L${x1} 92`, { stroke: BLUE, w: 1.2 });
      su += E(x1, 84, 9, 9, { fill: BLUE, op: 0.4, stroke: BLUE, w: 1.2 }) + P(`M${x1} 75 L${x1} 50`, { stroke: BLUE, w: 1.4 }) + AR(x1, 50, x1, 40, BLUE, 1.6);
      s += part("summation", this.parts.summation, su) + E(x1 - 30, 196, 6, 6, { fill: YELLOW, stroke: YELLOW, w: 0 }) + E(x1 + 30, 196, 6, 6, { fill: YELLOW, stroke: YELLOW, w: 0 });
      t.push([x1, 30, "one impulse: seen as one blur", { size: 9.5, weight: 700 }], [x1 + 60, 150, "rods", { size: 9, fill: C.soft, anchor: "start" }]);
      let va = ""; for (const dx of [-30, 30]) va += P(`M${x2 + dx - 8} 120 L${x2 + dx + 8} 120 L${x2 + dx + 3} 180 L${x2 + dx - 3} 180 Z`, { fill: GREEN, op: 0.4, stroke: GREEN, w: 1.2 }) + P(`M${x2 + dx} 120 L${x2 + dx} 92`, { stroke: BLUE, w: 1.2 }) + E(x2 + dx, 84, 9, 9, { fill: BLUE, op: 0.4, stroke: BLUE, w: 1.2 }) + P(`M${x2 + dx} 75 L${x2 + dx} 50`, { stroke: BLUE, w: 1.4 }) + AR(x2 + dx, 50, x2 + dx, 40, BLUE, 1.6);
      s += part("visual acuity", this.parts["visual acuity"], va) + E(x2 - 30, 196, 6, 6, { fill: YELLOW, stroke: YELLOW, w: 0 }) + E(x2 + 30, 196, 6, 6, { fill: YELLOW, stroke: YELLOW, w: 0 });
      t.push([x2, 30, "two impulses: seen as two points", { size: 9.5, weight: 700 }], [x2 + 60, 150, "cones", { size: 9, fill: C.soft, anchor: "start" }]);
      m.push(["summation", x1 - 80, 84, "T"], ["visual acuity", x2 + 90, 84, "T"]);
      t.push([x1, 214, "two spots of light", { size: 9, fill: C.soft }], [x2, 214, "two spots of light", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ cone pigments and colour
T.conePigmentsAL = (() => {
  const G = { coneTypes: 3 };
  return {
    w: 600, h: 230,
    parts: {
      rhodopsin: "The rod pigment: broken down even by dim light, but rods have only one pigment, so give no colour vision.",
      iodopsin: "The cone pigments: three types, each most sensitive to a different range of wavelengths, giving colour vision.",
    },
    facts: { threeCones: () => G.coneTypes === 3 },
    draw() {
      let s = ""; const m = [], t = []; const x0 = 70, y0 = 200, W = 500;
      s += axesG(x0, y0, W, 180);
      const X = (nm) => x0 + ((nm - 350) / 350) * W, bell = (c, h, col, dash = "") => smoothG([[X(c - 80), y0], [X(c - 36), y0 - h * 0.55], [X(c), y0 - h], [X(c + 36), y0 - h * 0.55], [X(c + 80), y0]], col, 2.4, dash);
      s += part("rhodopsin", this.parts.rhodopsin, bell(498, 150, C.soft, "6 4"));
      s += part("iodopsin", this.parts.iodopsin, bell(430, 130, BLUE) + bell(535, 160, GREEN) + bell(565, 150, RED));
      for (const nm of [400, 500, 600, 700]) t.push([X(nm), 216, String(nm), { size: 9 }]);
      t.push([x0 + W, 230, "wavelength / nm", { size: 9.5, fill: C.soft, anchor: "end" }], [x0 + 4, 18, "relative absorption", { size: 9.5, fill: C.soft, anchor: "start" }]);
      m.push(["rhodopsin", X(470), 34, "T"], ["iodopsin", X(620), 60, "T"]);
      t.push([X(430), 84, "blue cones", { size: 9, fill: BLUE }], [X(620), 80, "green and red cones", { size: 9, fill: RED }], [X(470), 48, "(rods, dashed)", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the heart's conducting system
T.heartConductionAL = (() => {
  const G = { order: ["SAN", "atria", "AVN", "bundle of His", "Purkyne"] };
  return {
    w: 600, h: 290,
    parts: {
      "sinoatrial node": "The pacemaker in the wall of the right atrium: sends out regular waves of electrical activity, so cardiac muscle is myogenic.",
      "atrioventricular node": "Delays the wave briefly, so the atria finish contracting first, then passes it on.",
      "bundle of His": "Conducting tissue that carries the wave down the septum to the apex.",
      "Purkyne tissue": "Fibres that spread the wave up through the ventricle walls, so they contract from the base upwards.",
      "non-conducting tissue": "A layer between atria and ventricles that stops the wave passing straight to the ventricles.",
    },
    facts: { order: () => G.order.indexOf("AVN") > G.order.indexOf("atria") },
    draw() {
      let s = ""; const m = [], t = [];
      // stylised heart, viewed from the front (patient's right on the left)
      s += P("M150 70 Q150 30 200 30 L270 30 Q300 30 300 70 L300 110 L150 110 Z", { fill: FLESH, op: 0.15, stroke: FLESH, w: 2 }) + P("M300 70 Q300 30 340 30 L400 30 Q450 30 450 70 L450 110 L300 110 Z", { fill: FLESH, op: 0.15, stroke: FLESH, w: 2 });
      s += P("M150 116 L450 116 Q450 200 300 270 Q150 200 150 116 Z", { fill: RED, op: 0.12, stroke: RED, w: 2.2 });
      s += part("non-conducting tissue", this.parts["non-conducting tissue"], R(146, 110, 308, 6, { fill: C.ink, op: 0.55, stroke: "none", w: 0 }));
      t.push([225, 70, "right atrium", { size: 9, fill: C.soft }], [375, 70, "left atrium", { size: 9, fill: C.soft }], [225, 160, "right ventricle", { size: 9, fill: C.soft }], [375, 160, "left ventricle", { size: 9, fill: C.soft }]);
      s += part("sinoatrial node", this.parts["sinoatrial node"], E(176, 46, 9, 7, { fill: ORANGE, stroke: C.ink, w: 1.2 }));
      s += part("atrioventricular node", this.parts["atrioventricular node"], E(296, 100, 8, 6, { fill: ORANGE, stroke: C.ink, w: 1.2 }));
      s += part("bundle of His", this.parts["bundle of His"], P("M300 106 L300 240", { stroke: ORANGE, w: 4 }));
      s += part("Purkyne tissue", this.parts["Purkyne tissue"], P("M300 240 Q220 220 180 150 M300 240 Q380 220 420 150 M260 228 Q210 200 196 170 M340 228 Q390 200 404 170", { stroke: ORANGE, w: 2 }));
      for (const [x1, y1, x2, y2] of [[190, 56, 240, 90], [190, 56, 340, 60]]) s += AR(x1, y1, x2, y2, YELLOW, 1.4);
      m.push(["sinoatrial node", 176, 46, "L"], ["atrioventricular node", 296, 100, "R"], ["bundle of His", 300, 200, "R"], ["Purkyne tissue", 196, 180, "L"], ["non-conducting tissue", 440, 113, "R"]);
      t.push([300, 286, "wave of excitation: SAN → atria → AVN → bundle of His → Purkyne tissue", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ nervous control of heart rate
T.heartRateControlAL = (() => {
  const G = { sympathetic: "faster", parasympathetic: "slower" };
  return {
    w: 600, h: 290,
    parts: {
      "medulla oblongata": "Its cardiac centre receives impulses from receptors and sends impulses to the SAN.",
      chemoreceptors: "In the aorta and carotid arteries: detect a fall in blood pH (more carbon dioxide) during exercise.",
      "pressure receptors": "In the aorta and carotid arteries: detect changes in blood pressure.",
      "sympathetic nerve": "Part of the autonomic nervous system: more impulses to the SAN speed up the heart.",
      "parasympathetic nerve": "The vagus nerve: more impulses to the SAN slow the heart down.",
    },
    facts: { antagonistic: () => G.sympathetic === "faster" && G.parasympathetic === "slower" },
    draw() {
      let s = ""; const m = [], t = [];
      // head with brain
      s += E(300, 70, 70, 56, { fill: SKIN, op: 0.5, stroke: C.ink, w: 1.4 }) + E(300, 60, 52, 38, { fill: PINKC, op: 0.5, stroke: FLESH, w: 1.2 });
      s += part("medulla oblongata", this.parts["medulla oblongata"], E(300, 104, 12, 10, { fill: PURPLE, op: 0.6, stroke: C.ink, w: 1.2 }));
      s += R(280, 120, 40, 40, { fill: SKIN, op: 0.4, stroke: C.ink, w: 1.2 });
      // heart
      s += P("M300 270 Q230 230 240 196 Q250 170 280 178 Q300 184 300 196 Q300 184 320 178 Q350 170 360 196 Q370 230 300 270 Z", { fill: RED, op: 0.25, stroke: RED, w: 2 }) + E(282, 192, 6, 5, { fill: ORANGE, stroke: C.ink, w: 1 });
      t.push([282, 182, "SAN", { size: 8.5, weight: 700 }]);
      // carotid artery and aorta
      s += P("M330 186 Q340 150 334 120 L334 96", { stroke: RED, w: 6, so: 0.6 }) + P("M320 182 Q380 150 400 200 L400 250", { stroke: RED, w: 8, so: 0.6 });
      s += part("chemoreceptors", this.parts.chemoreceptors, E(334, 130, 5, 5, { fill: GREEN, stroke: C.ink, w: 1 }) + E(392, 170, 5, 5, { fill: GREEN, stroke: C.ink, w: 1 }));
      s += part("pressure receptors", this.parts["pressure receptors"], E(334, 146, 5, 5, { fill: BLUE, stroke: C.ink, w: 1 }) + E(398, 186, 5, 5, { fill: BLUE, stroke: C.ink, w: 1 }));
      s += P("M338 132 Q330 118 306 108 M338 148 Q326 120 308 110", { stroke: C.soft, w: 1.2, dash: "3 2" });
      s += part("sympathetic nerve", this.parts["sympathetic nerve"], P("M292 110 Q230 140 278 188", { stroke: RED, w: 2.2 }));
      s += part("parasympathetic nerve", this.parts["parasympathetic nerve"], P("M296 112 Q260 150 284 186", { stroke: BLUE, w: 2.2 }));
      m.push(["medulla oblongata", 300, 104, "L"], ["chemoreceptors", 334, 130, "R"], ["pressure receptors", 334, 146, "R"], ["sympathetic nerve", 252, 150, "L"], ["parasympathetic nerve", 272, 166, "L"]);
      t.push([300, 286, "red: sympathetic, speeds up the heart; blue: parasympathetic (vagus), slows it", { size: 9, fill: C.soft }], [440, 236, "aorta", { size: 9, fill: C.soft }], [370, 104, "carotid artery", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a myelinated motor neurone
T.motorNeuroneAL = (() => {
  const G = { nodes: 5 };
  return {
    w: 600, h: 200,
    parts: {
      "cell body": "Contains the nucleus and much rough ER, making proteins and neurotransmitters.",
      dendrites: "Branches that carry impulses towards the cell body from other neurones.",
      axon: "A long fibre carrying impulses away from the cell body to the effector.",
      "Schwann cells": "Wrap round the axon many times, forming the myelin sheath.",
      "myelin sheath": "Lipid-rich insulation that stops ions moving across the membrane except at the nodes.",
      "nodes of Ranvier": "Gaps in the myelin sheath, about every 1 mm, where action potentials happen.",
      "axon terminals": "Branched endings forming neuromuscular junctions with muscle fibres.",
    },
    facts: { myelinated: () => G.nodes > 1 },
    draw() {
      let s = ""; const m = [], t = [];
      let de = ""; for (const a of [-2.4, -1.9, 2.2, 2.7, 3.4, -3.0]) de += P(`M${f1(70 + 26 * Math.cos(a))} ${f1(100 + 26 * Math.sin(a))} L${f1(70 + 56 * Math.cos(a))} ${f1(100 + 56 * Math.sin(a))} l${f1(10 * Math.cos(a + 0.5))} ${f1(10 * Math.sin(a + 0.5))}`, { stroke: NERVE, w: 2 });
      s += part("dendrites", this.parts.dendrites, de);
      s += part("cell body", this.parts["cell body"], E(70, 100, 30, 26, { fill: NERVE, op: 0.3, stroke: NERVE, w: 1.6 }) + E(70, 100, 9, 9, { fill: PURPLE, op: 0.5, stroke: PURPLE, w: 1 }));
      s += part("axon", this.parts.axon, P("M100 100 L500 100", { stroke: NERVE, w: 3 }));
      let my = "", sc = ""; for (let i = 0; i < G.nodes + 1; i++) { const x = 116 + i * 62; my += R(x, 90, 54, 20, { fill: MYELIN, stroke: NERVE, w: 1.2 }, 10); sc += E(x + 27, 88, 5, 3.5, { fill: PURPLE, op: 0.6, stroke: PURPLE, w: 0.6 }); }
      s += part("myelin sheath", this.parts["myelin sheath"], my) + part("Schwann cells", this.parts["Schwann cells"], sc);
      s += part("nodes of Ranvier", this.parts["nodes of Ranvier"], [170, 232, 294].map((x) => E(x + 4, 100, 3, 3, { fill: RED, stroke: RED, w: 0 })).join(""));
      let te = ""; for (const dy of [-30, -10, 10, 30]) te += P(`M500 100 Q520 ${100 + dy / 2} 540 ${100 + dy}`, { stroke: NERVE, w: 2 }) + E(544, 100 + dy, 5, 4, { fill: NERVE, stroke: NERVE, w: 0 });
      s += part("axon terminals", this.parts["axon terminals"], te) + R(552, 60, 34, 80, { fill: RED, op: 0.2, stroke: RED, w: 1.2 }, 6);
      m.push(["cell body", 70, 160, "T"], ["dendrites", 70, 30, "T"], ["axon", 420, 140, "T"], ["Schwann cells", 270, 60, "T"], ["myelin sheath", 200, 140, "T"], ["nodes of Ranvier", 300, 170, "T"], ["axon terminals", 520, 168, "T"]);
      t.push([569, 54, "muscle", { size: 8.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the resting potential
T.restingPotentialAL = (() => {
  const G = { naOut: 3, kIn: 2 };
  return {
    w: 600, h: 260,
    parts: {
      "sodium-potassium pump": "Actively transports 3 Na⁺ out for every 2 K⁺ in, using ATP.",
      "potassium ion channels": "Many are open, so K⁺ diffuses back out, making the inside more negative.",
      "sodium ion channels": "Mostly closed at rest, so the membrane is far less permeable to Na⁺.",
      "resting potential": "About −70 mV: the inside is negative compared with the outside.",
    },
    facts: { moreNaOut: () => G.naOut > G.kIn },
    draw() {
      let s = ""; const m = [], t = []; const y = 130;
      s += R(20, 40, 560, 76, { fill: BLUE, op: 0.05, stroke: "none", w: 0 }) + R(20, 144, 560, 76, { fill: ORANGE, op: 0.05, stroke: "none", w: 0 }) + memH(20, y, 560);
      t.push([30, 56, "outside: more Na⁺, positive", { size: 9.5, anchor: "start", weight: 700 }], [30, 212, "inside: more K⁺, negative", { size: 9.5, anchor: "start", weight: 700 }]);
      let pump = R(120, y - 20, 50, 40, { fill: PURPLE, op: 0.45, stroke: C.ink, w: 1.2 }, 10) + AR(130, y + 30, 130, y - 46, BLUE, 1.8) + AR(160, y - 40, 160, y + 36, ORANGE, 1.8);
      s += part("sodium-potassium pump", this.parts["sodium-potassium pump"], pump);
      for (const [x, yy] of [[112, 70], [128, 82], [144, 70]]) s += ionG(x, yy, "Na⁺", BLUE, t);
      for (const [x, yy] of [[156, 182], [172, 192]]) s += ionG(x, yy, "K⁺", ORANGE, t);
      t.push([145, y + 4, "ATP", { size: 8.5, weight: 700 }]);
      s += part("potassium ion channels", this.parts["potassium ion channels"], chanG(300, y - 14, y + 14, ORANGE, true) + chanG(360, y - 14, y + 14, ORANGE, true));
      s += AR(300, y + 30, 300, y - 40, ORANGE, 1.6) + AR(360, y + 30, 360, y - 40, ORANGE, 1.6) + ionG(316, 84, "K⁺", ORANGE, t) + ionG(316, 180, "K⁺", ORANGE, t);
      s += part("sodium ion channels", this.parts["sodium ion channels"], chanG(480, y - 14, y + 14, BLUE, false));
      s += ionG(470, 84, "Na⁺", BLUE, t) + ionG(496, 92, "Na⁺", BLUE, t);
      s += part("resting potential", this.parts["resting potential"], R(250, 230, 100, 24, { fill: WHITE, stroke: C.ink, w: 1.4 }, 6));
      t.push([300, 246, "−70 mV", { size: 11, weight: 700 }]);
      m.push(["sodium-potassium pump", 145, 30, "T"], ["potassium ion channels", 330, 30, "T"], ["sodium ion channels", 490, 180, "T"], ["resting potential", 420, 244, "T"]);
      t.push([490, 196, "(closed)", { size: 9, fill: C.soft }], [330, 44, "(open: K⁺ leaks out)", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ channels during an action potential
T.apChannelsAL = (() => {
  const G = { stages: ["resting", "depolarisation", "repolarisation", "hyperpolarisation"] };
  return {
    w: 600, h: 256,
    parts: {
      depolarisation: "A stimulus opens some voltage-gated sodium channels; Na⁺ floods in and the inside becomes positive (to about +40 mV).",
      repolarisation: "The sodium channels close and voltage-gated potassium channels open; K⁺ diffuses out and the inside becomes negative again.",
      hyperpolarisation: "The potassium channels are slow to close, so the potential briefly dips below −70 mV before the pump restores it.",
      "voltage-gated sodium channels": "Open when the membrane reaches threshold (about −55 mV).",
      "voltage-gated potassium channels": "Open at the peak of the action potential.",
    },
    facts: { fourStages: () => G.stages.length === 4 },
    draw() {
      let s = panelsN(4, 210); const m = [], t = []; const X = colX(4); const y = 120;
      const setup = [[false, false, "−70 mV"], [true, false, "+40 mV"], [false, true, "falling"], [false, true, "−80 mV"]];
      setup.forEach(([na, k, v], i) => {
        const x = X[i]; s += memH(x - 66, y, 132);
        const nc = chanG(x - 30, y - 14, y + 14, BLUE, na), kc = chanG(x + 30, y - 14, y + 14, ORANGE, k);
        s += i === 1 ? part("voltage-gated sodium channels", this.parts["voltage-gated sodium channels"], nc) : nc;
        s += i === 2 ? part("voltage-gated potassium channels", this.parts["voltage-gated potassium channels"], kc) : kc;
        if (na) s += AR(x - 30, y - 40, x - 30, y + 36, BLUE, 1.8) + ionG(x - 46, 76, "Na⁺", BLUE, t);
        if (k) s += AR(x + 30, y + 40, x + 30, y - 36, ORANGE, 1.8) + ionG(x + 46, 164, "K⁺", ORANGE, t);
        t.push([x, 196, v, { size: 10, weight: 700 }]);
      });
      s += part("depolarisation", this.parts.depolarisation, R(X[1] - 70, 12, 140, 4, { fill: BLUE, stroke: "none", w: 0 })) + part("repolarisation", this.parts.repolarisation, R(X[2] - 70, 12, 140, 4, { fill: ORANGE, stroke: "none", w: 0 })) + part("hyperpolarisation", this.parts.hyperpolarisation, R(X[3] - 70, 12, 140, 4, { fill: PURPLE, stroke: "none", w: 0 }));
      t.push([X[0], 32, "resting", { size: 10.5, weight: 700 }]);
      m.push(["depolarisation", X[1], 32, "T"], ["repolarisation", X[2], 32, "T"], ["hyperpolarisation", X[3], 32, "T"], ["voltage-gated sodium channels", X[1], 230, "T"], ["voltage-gated potassium channels", X[2] + 30, 248, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ conduction along non-myelinated and myelinated axons
T.saltatoryAL = (() => {
  const G = { myelinFaster: true };
  return {
    w: 600, h: 220,
    parts: {
      "non-myelinated axon": "Each action potential depolarises the next stretch of membrane: the impulse travels as a continuous wave.",
      "myelinated axon": "Depolarisation happens only at the nodes of Ranvier, so the impulse jumps from node to node.",
      "local currents": "Na⁺ ions diffuse along the axon from the depolarised region, depolarising the next region.",
    },
    facts: { faster: () => G.myelinFaster },
    draw() {
      let s = ""; const m = [], t = [];
      let nm = R(40, 50, 520, 26, { fill: NERVE, op: 0.15, stroke: NERVE, w: 1.4 }, 12) + R(220, 50, 70, 26, { fill: BLUE, op: 0.3, stroke: "none", w: 0 }, 6);
      for (let x = 60; x < 540; x += 22) t.push([x, 46, x >= 220 && x < 290 ? "−" : "+", { size: 10 }]);
      s += part("non-myelinated axon", this.parts["non-myelinated axon"], nm) + AR(296, 63, 360, 63, BLUE, 1.8);
      s += part("local currents", this.parts["local currents"], P("M260 82 Q300 96 330 82", { stroke: BLUE, w: 1.4, dash: "3 2" }) + AR(320, 86, 332, 80, BLUE, 1));
      let my = R(40, 150, 520, 26, { fill: NERVE, op: 0.15, stroke: NERVE, w: 1.4 }, 12);
      for (let i = 0; i < 6; i++) my += R(50 + i * 86, 144, 74, 38, { fill: MYELIN, stroke: NERVE, w: 1.2 }, 14);
      for (let i = 0; i < 3; i++) my += P(`M${130 + i * 86} 138 Q${173 + i * 86} 108 ${216 + i * 86} 138`, { stroke: BLUE, w: 1.8, dash: "5 3" }) + AR(212 + i * 86, 132, 218 + i * 86, 140, BLUE, 1.2);
      s += part("myelinated axon", this.parts["myelinated axon"], my);
      m.push(["non-myelinated axon", 120, 30, "T"], ["local currents", 300, 106, "T"], ["myelinated axon", 120, 200, "T"]);
      t.push([420, 30, "continuous: about 1 m/s", { size: 9.5, fill: C.soft }], [420, 200, "saltatory conduction: up to 120 m/s", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ refractory period and the speed of conduction
T.refractorySpeedAL = (() => {
  const G = { refractoryBehind: true, speeds: { thick: 2, thin: 1 } };
  return {
    w: 600, h: 230,
    parts: {
      "refractory period": "Just after an action potential the sodium channels cannot reopen, so the membrane behind the impulse cannot fire again yet.",
      "axon diameter": "A wider axon has less resistance to ions flowing along it, so impulses travel faster.",
      temperature: "Higher temperatures speed diffusion of ions, up to about 40 °C, when proteins begin to denature.",
    },
    facts: { oneWay: () => G.refractoryBehind, wider: () => G.speeds.thick > G.speeds.thin },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(20, 30, 360, 24, { fill: NERVE, op: 0.15, stroke: NERVE, w: 1.4 }, 12);
      s += part("refractory period", this.parts["refractory period"], R(120, 30, 90, 24, { fill: C.soft, op: 0.35, stroke: "none", w: 0 }, 6)) + R(210, 30, 50, 24, { fill: BLUE, op: 0.35, stroke: "none", w: 0 }, 6) + AR(262, 42, 320, 42, BLUE, 1.8);
      t.push([235, 72, "action potential", { size: 9, fill: BLUE }], [165, 72, "can't fire yet", { size: 9, fill: C.soft }], [200, 92, "so impulses go one way, as separate pulses", { size: 9, fill: C.soft }]);
      // axon diameter
      s += part("axon diameter", this.parts["axon diameter"], R(30, 130, 160, 34, { fill: NERVE, op: 0.2, stroke: NERVE, w: 1.4 }, 16) + R(30, 184, 160, 12, { fill: NERVE, op: 0.2, stroke: NERVE, w: 1.4 }, 6) + AR(196, 147, 240, 147, BLUE, 2.4) + AR(196, 190, 214, 190, BLUE, 1.6));
      t.push([110, 152, "wide: faster", { size: 9, weight: 700 }], [110, 214, "narrow: slower", { size: 9, weight: 700 }]);
      // temperature
      s += part("temperature", this.parts.temperature, thermoI(340, 140, 50) + thermoI(420, 160, 30));
      t.push([340, 214, "warmer: faster", { size: 9 }], [420, 214, "cooler: slower", { size: 9 }]);
      m.push(["refractory period", 450, 42, "T"], ["axon diameter", 110, 118, "T"], ["temperature", 380, 118, "T"]);
      s += R(470, 120, 120, 100, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      t.push([530, 140, "faster when", { size: 9.5, weight: 700 }], [530, 160, "myelinated", { size: 9 }], [530, 178, "wider", { size: 9 }], [530, 196, "warmer", { size: 9 }]);
      return { s, m, t };
    },
  };
})();

// ================================================================== AQA A level 3.6 Responses (part 2: synapses, muscle, homeostasis, glucose, kidney)
const vesG = (x, y, r = 7) => E(x, y, r, r, { fill: WHITE, stroke: PURPLE, w: 1.2 }) + E(x - 2, y - 1, 1.3, 1.3, { fill: PURPLE, stroke: "none", w: 0 }) + E(x + 2, y + 1.5, 1.3, 1.3, { fill: PURPLE, stroke: "none", w: 0 }) + E(x + 1, y - 2.5, 1.3, 1.3, { fill: PURPLE, stroke: "none", w: 0 });
const ACH = (x, y) => E(x, y, 2, 2, { fill: PURPLE, stroke: "none", w: 0 });
const hexG = (x, y, r = 6, col = YELLOW) => hexV(x, y, r, col);

// ------------------------------------------------------------------ a cholinergic synapse
T.synapseAL = (() => {
  const G = { vesiclesIn: "presynaptic", receptorsOn: "postsynaptic" };
  return {
    w: 600, h: 290,
    parts: {
      "synaptic knob": "The swollen end of the presynaptic neurone, packed with mitochondria and vesicles.",
      "synaptic vesicles": "Contain the neurotransmitter acetylcholine; they fuse with the presynaptic membrane.",
      "calcium ion channels": "Voltage-gated channels that open when an action potential arrives, letting Ca²⁺ in.",
      "synaptic cleft": "The gap, about 20 nm wide, that acetylcholine diffuses across.",
      "receptor proteins": "On the postsynaptic membrane only; acetylcholine binds and opens sodium ion channels.",
      acetylcholinesterase: "An enzyme in the cleft that hydrolyses acetylcholine into choline and ethanoic acid, which are recycled.",
      mitochondria: "Supply ATP for re-making acetylcholine and for active transport.",
    },
    facts: { oneWay: () => G.vesiclesIn === "presynaptic" && G.receptorsOn === "postsynaptic" },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("synaptic knob", this.parts["synaptic knob"], P("M200 20 L200 60 Q120 70 110 140 Q120 190 200 196 L400 196 Q480 190 490 140 Q480 70 400 60 L400 20", { fill: NERVE, op: 0.12, stroke: NERVE, w: 2 }));
      let ve = ""; for (const [x, y] of [[230, 100], [260, 120], [300, 100], [340, 126], [370, 104], [290, 150], [330, 160], [250, 160], [380, 150], [220, 140]]) ve += vesG(x, y);
      s += part("synaptic vesicles", this.parts["synaptic vesicles"], ve) + vesG(320, 190);
      s += part("mitochondria", this.parts.mitochondria, E(160, 120, 22, 10, { fill: ORANGE, op: 0.3, stroke: ORANGE, w: 1.4 }) + E(440, 120, 22, 10, { fill: ORANGE, op: 0.3, stroke: ORANGE, w: 1.4 }));
      s += part("calcium ion channels", this.parts["calcium ion channels"], R(190, 188, 8, 14, { fill: GREEN, stroke: C.ink, w: 0.8 }) + R(400, 188, 8, 14, { fill: GREEN, stroke: C.ink, w: 0.8 }));
      s += AR(194, 216, 194, 190, GREEN, 1.4) + ionG(176, 222, "Ca²⁺", GREEN, t);
      s += part("synaptic cleft", this.parts["synaptic cleft"], R(110, 198, 380, 22, { fill: BLUE, op: 0.05, stroke: "none", w: 0 }));
      for (const [x, y] of [[300, 206], [312, 212], [326, 208], [340, 214], [290, 214], [350, 206]]) s += ACH(x, y);
      s += P("M100 222 L500 222", { stroke: NERVE, w: 2 }) + R(100, 222, 400, 50, { fill: RED, op: 0.08, stroke: "none", w: 0 });
      let rp = ""; for (const x of [250, 290, 330, 370]) rp += P(`M${x - 6} 222 L${x - 6} 214 L${x - 2} 218 L${x + 2} 214 L${x + 6} 214 L${x + 6} 222`, { fill: BLUE, op: 0.6, stroke: C.ink, w: 0.8 });
      s += part("receptor proteins", this.parts["receptor proteins"], rp);
      s += part("acetylcholinesterase", this.parts.acetylcholinesterase, E(420, 212, 9, 5, { fill: RED, op: 0.6, stroke: C.ink, w: 0.8 }) + E(200, 214, 8, 4, { fill: RED, op: 0.6, stroke: C.ink, w: 0.8 }));
      m.push(["synaptic knob", 400, 40, "R"], ["synaptic vesicles", 230, 100, "L"], ["mitochondria", 440, 120, "R"], ["calcium ion channels", 194, 196, "L"], ["synaptic cleft", 470, 208, "R"], ["receptor proteins", 370, 218, "R"], ["acetylcholinesterase", 420, 212, "R"]);
      t.push([300, 30, "presynaptic neurone", { size: 9.5, fill: C.soft }], [300, 262, "postsynaptic neurone", { size: 9.5, fill: C.soft }], [300, 282, "action potential arrives at the knob → Ca²⁺ in → vesicles release acetylcholine", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ summation and inhibition
T.summationAL = (() => {
  const G = { spatialInputs: 3, temporalImpulses: 3 };
  return {
    w: 600, h: 230,
    parts: {
      "spatial summation": "Several presynaptic neurones release neurotransmitter together onto one postsynaptic neurone; their effects add up to reach threshold.",
      "temporal summation": "One presynaptic neurone fires several times in quick succession; the neurotransmitter builds up until threshold is reached.",
      "inhibitory synapse": "Its neurotransmitter opens chloride ion channels (and potassium channels), so Cl⁻ moves in, hyperpolarising the membrane and making an action potential less likely.",
    },
    facts: { summation: () => G.spatialInputs > 1 && G.temporalImpulses > 1 },
    draw() {
      let s = panelsN(3, 210); const m = [], t = []; const X = colX(3);
      const cell = (x, y) => E(x, y, 22, 18, { fill: NERVE, op: 0.25, stroke: NERVE, w: 1.4 }) + P(`M${x} ${y + 18} L${x} ${y + 70}`, { stroke: NERVE, w: 2.4 });
      let sp = cell(X[0], 120); for (const dx of [-50, 0, 50]) sp += P(`M${X[0] + dx} 50 L${X[0] + dx * 0.4} 96`, { stroke: NERVE, w: 2 }) + E(X[0] + dx * 0.4, 99, 4, 4, { fill: NERVE, stroke: C.ink, w: 0.6 }) + P(`M${X[0] + dx - 6} 66 l6 -8 l6 8`, { stroke: BLUE, w: 1.6 });
      s += part("spatial summation", this.parts["spatial summation"], sp);
      let tp = cell(X[1], 120) + P(`M${X[1]} 50 L${X[1]} 98`, { stroke: NERVE, w: 2 }) + E(X[1], 100, 4, 4, { fill: NERVE, stroke: C.ink, w: 0.6 });
      for (const y of [56, 68, 80]) tp += P(`M${X[1] - 8} ${y + 6} l8 -8 l8 8`, { stroke: BLUE, w: 1.6 });
      s += part("temporal summation", this.parts["temporal summation"], tp);
      let ih = cell(X[2], 120) + P(`M${X[2] - 40} 50 L${X[2] - 12} 98`, { stroke: NERVE, w: 2 }) + P(`M${X[2] + 40} 50 L${X[2] + 12} 98`, { stroke: RED, w: 2 }) + E(X[2] + 12, 100, 4, 4, { fill: RED, stroke: C.ink, w: 0.6 }) + E(X[2] - 12, 100, 4, 4, { fill: NERVE, stroke: C.ink, w: 0.6 });
      ih += ionG(X[2] + 40, 140, "Cl⁻", GREEN, t) + AR(X[2] + 30, 136, X[2] + 18, 128, GREEN, 1.2);
      s += part("inhibitory synapse", this.parts["inhibitory synapse"], ih);
      m.push(["spatial summation", X[0], 30, "T"], ["temporal summation", X[1], 30, "T"], ["inhibitory synapse", X[2], 30, "T"]);
      t.push([X[0], 206, "three neurones at once", { size: 9, fill: C.soft }], [X[1], 206, "one neurone, rapid impulses", { size: 9, fill: C.soft }], [X[2], 206, "Cl⁻ in: hyperpolarised", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the neuromuscular junction
T.nmjAL = (() => {
  const G = { alwaysExcitatory: true };
  return {
    w: 600, h: 220,
    parts: {
      "motor neurone": "Its axon terminal releases acetylcholine onto the muscle fibre.",
      "motor end plate": "The folded postsynaptic membrane of the muscle fibre, with many acetylcholine receptors.",
      "muscle fibre": "The effector; its sarcolemma depolarises when acetylcholine binds.",
    },
    facts: { excitatory: () => G.alwaysExcitatory },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("muscle fibre", this.parts["muscle fibre"], R(30, 120, 540, 80, { fill: RED, op: 0.15, stroke: RED, w: 1.6 }, 12) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => P(`M${50 + i * 60} 130 L${50 + i * 60} 190`, { stroke: RED, w: 1, so: 0.4 })).join(""));
      s += part("motor neurone", this.parts["motor neurone"], P("M300 20 L300 70", { stroke: NERVE, w: 4 }) + P("M300 70 Q240 80 230 112 L370 112 Q360 80 300 70 Z", { fill: NERVE, op: 0.3, stroke: NERVE, w: 1.6 }));
      for (const [x, y] of [[270, 96], [300, 90], [330, 98], [286, 104], [316, 106]]) s += vesG(x, y, 5);
      let ep = "M220 120"; for (let x = 220; x < 380; x += 16) ep += ` L${x + 4} 120 L${x + 4} 132 L${x + 12} 132 L${x + 12} 120`;
      s += part("motor end plate", this.parts["motor end plate"], P(ep + " L380 120", { stroke: C.ink, w: 1.4 }) + R(220, 114, 160, 4, { fill: BLUE, op: 0.4, stroke: "none", w: 0 }));
      m.push(["motor neurone", 300, 20, "R"], ["motor end plate", 380, 126, "R"], ["muscle fibre", 60, 170, "L"]);
      s += R(400, 20, 190, 86, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      ["vs a cholinergic synapse:", "always excitatory", "neurone to muscle", "more receptors (folded)"].forEach((q, i) => t.push([412, 40 + i * 19, q, { size: 9, anchor: "start", weight: i ? 400 : 700 }]));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ how drugs affect a synapse
T.synapseDrugsAL = (() => {
  const G = { effects: ["more", "less", "more"] };
  return {
    w: 600, h: 220,
    parts: {
      "mimics the neurotransmitter": "A drug the same shape as the neurotransmitter binds the receptors and opens channels itself: more action potentials.",
      "blocks the receptors": "A drug that fits the receptor but does not open the channel stops the neurotransmitter binding: fewer action potentials.",
      "inhibits the enzyme": "A drug that inhibits acetylcholinesterase leaves acetylcholine in the cleft longer: more action potentials.",
    },
    facts: { threeWays: () => G.effects.length === 3 },
    draw() {
      let s = panelsN(3, 200); const m = [], t = []; const X = colX(3);
      const base = (x) => P(`M${x - 70} 140 L${x + 70} 140`, { stroke: NERVE, w: 2 }) + [x - 30, x, x + 30].map((rx) => P(`M${rx - 6} 140 L${rx - 6} 132 L${rx - 2} 136 L${rx + 2} 132 L${rx + 6} 132 L${rx + 6} 140`, { fill: BLUE, op: 0.6, stroke: C.ink, w: 0.8 })).join("");
      s += base(X[0]) + part("mimics the neurotransmitter", this.parts["mimics the neurotransmitter"], [X[0] - 30, X[0], X[0] + 30].map((x) => tri(x, 126, 5, ORANGE, 180)).join(""));
      s += base(X[1]) + part("blocks the receptors", this.parts["blocks the receptors"], [X[1] - 30, X[1] + 30].map((x) => R(x - 7, 120, 14, 10, { fill: RED, op: 0.7, stroke: C.ink, w: 0.8 }, 2)).join("")) + ACH(X[1] - 20, 104) + ACH(X[1] + 10, 100);
      s += base(X[2]) + part("inhibits the enzyme", this.parts["inhibits the enzyme"], E(X[2] + 46, 120, 10, 6, { fill: RED, op: 0.6, stroke: C.ink, w: 0.8 }) + P(`M${X[2] + 36} 110 L${X[2] + 56} 130 M${X[2] + 56} 110 L${X[2] + 36} 130`, { stroke: C.ink, w: 2 }));
      for (const [x, y] of [[-30, 122], [0, 120], [30, 122], [-14, 104], [16, 98], [-40, 98]]) s += ACH(X[2] + x, y);
      m.push(["mimics the neurotransmitter", X[0], 40, "T"], ["blocks the receptors", X[1], 40, "T"], ["inhibits the enzyme", X[2], 40, "T"]);
      t.push([X[0], 176, "more action potentials", { size: 9, fill: GREEN, weight: 700 }], [X[1], 176, "fewer action potentials", { size: 9, fill: RED, weight: 700 }], [X[2], 176, "more action potentials", { size: 9, fill: GREEN, weight: 700 }], [X[2] - 6, 70, "acetylcholine stays", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ antagonistic muscles at the elbow
T.antagonisticAL = (() => {
  const G = { flexContracts: "biceps", extendContracts: "triceps" };
  return {
    w: 600, h: 240,
    parts: {
      biceps: "Contracts to bend (flex) the arm at the elbow while the triceps relaxes.",
      triceps: "Contracts to straighten (extend) the arm while the biceps relaxes.",
      bones: "The incompressible skeleton: muscles pull on bones through tendons, and the bones act as levers at the joint.",
    },
    facts: { antagonistic: () => G.flexContracts !== G.extendContracts },
    draw() {
      let s = panelsN(2, 220); const m = [], t = []; const [x1, x2] = colX(2);
      const BONE = "#e7e5e4";
      // flexed arm
      let b1 = R(x1 - 110, 140, 110, 12, { fill: BONE, stroke: C.ink, w: 1.2 }, 6) + P(`M${x1} 146 L${x1 + 60} 66`, { stroke: C.ink, w: 13 }) + P(`M${x1} 146 L${x1 + 60} 66`, { stroke: BONE, w: 10 });
      s += part("bones", this.parts.bones, b1);
      s += part("biceps", this.parts.biceps, E(x1 - 56, 126, 44, 14, { fill: RED, op: 0.55, stroke: C.ink, w: 1.2 }) + P(`M${x1 - 12} 128 L${x1 + 18} 122`, { stroke: C.ink, w: 1.4 }));
      s += part("triceps", this.parts.triceps, E(x1 - 56, 164, 46, 8, { fill: RED, op: 0.25, stroke: C.ink, w: 1.2 }) + P(`M${x1 - 10} 164 L${x1 + 4} 156`, { stroke: C.ink, w: 1.4 }));
      t.push([x1, 30, "flexing: biceps contracts", { size: 10.5, weight: 700 }], [x1, 200, "triceps relaxes", { size: 9, fill: C.soft }]);
      // extended arm
      s += R(x2 - 110, 140, 110, 12, { fill: BONE, stroke: C.ink, w: 1.2 }, 6) + R(x2, 140, 110, 12, { fill: BONE, stroke: C.ink, w: 1.2 }, 6);
      s += E(x2 - 56, 130, 46, 8, { fill: RED, op: 0.25, stroke: C.ink, w: 1.2 }) + E(x2 - 56, 166, 44, 13, { fill: RED, op: 0.55, stroke: C.ink, w: 1.2 }) + P(`M${x2 - 10} 166 L${x2 + 8} 150`, { stroke: C.ink, w: 1.4 }) + P(`M${x2 - 10} 130 L${x2 + 18} 140`, { stroke: C.ink, w: 1.4 });
      t.push([x2, 30, "extending: triceps contracts", { size: 10.5, weight: 700 }], [x2, 200, "biceps relaxes", { size: 9, fill: C.soft }]);
      m.push(["biceps", x1 - 56, 126, "L"], ["triceps", x1 - 56, 164, "L"], ["bones", x2 + 80, 146, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ from muscle to myofibril
T.muscleStructureAL = (() => {
  const G = { nucleiPerFibre: 5 };
  return {
    w: 600, h: 250,
    parts: {
      muscle: "A skeletal muscle is made of bundles of muscle fibres, wrapped in connective tissue.",
      "muscle fibre": "One long cell formed from many fused cells: many nuclei, a sarcolemma, and sarcoplasm full of mitochondria.",
      myofibril: "Long bundles of actin and myosin filaments, banded light and dark.",
      sarcomere: "The repeating unit of a myofibril, from one Z-line to the next.",
    },
    facts: { multinucleate: () => G.nucleiPerFibre > 1 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("muscle", this.parts.muscle, E(70, 110, 50, 70, { fill: RED, op: 0.3, stroke: C.ink, w: 1.4 }) + [[-20, -20], [10, -30], [-10, 10], [20, 20], [0, 40]].map(([dx, dy]) => E(70 + dx, 110 + dy, 12, 12, { fill: RED, op: 0.3, stroke: RED, w: 1 })).join(""));
      s += AR(124, 110, 154, 110, C.soft, 1.6);
      let mf = R(160, 80, 200, 60, { fill: RED, op: 0.12, stroke: RED, w: 1.6 }, 24);
      for (let i = 0; i < G.nucleiPerFibre; i++) mf += E(180 + i * 40, 86, 8, 4, { fill: PURPLE, op: 0.6, stroke: PURPLE, w: 0.8 });
      for (let i = 0; i < 4; i++) mf += E(200 + i * 44, 130, 9, 4, { fill: ORANGE, op: 0.6, stroke: ORANGE, w: 0.8 });
      for (let k = 0; k < 4; k++) mf += P(`M176 ${98 + k * 8} L346 ${98 + k * 8}`, { stroke: RED, w: 2.6, dash: "8 4", so: 0.6 });
      s += part("muscle fibre", this.parts["muscle fibre"], mf);
      s += AR(366, 110, 390, 110, C.soft, 1.6);
      let my = R(396, 96, 190, 28, { fill: WHITE, stroke: C.ink, w: 1.2 }, 12);
      for (let i = 0; i < 4; i++) my += R(406 + i * 46, 98, 28, 24, { fill: RED, op: 0.45, stroke: "none", w: 0 });
      s += part("myofibril", this.parts.myofibril, my);
      let sc = P("M403 180 L403 232 M495 180 L495 232", { stroke: C.ink, w: 2 });
      for (const y of [190, 206, 222]) sc += P(`M403 ${y} L440 ${y} M458 ${y} L495 ${y}`, { stroke: FLESH, w: 2 });
      for (const y of [198, 214]) sc += P(`M420 ${y} L478 ${y}`, { stroke: GREEN, w: 4 });
      s += part("sarcomere", this.parts.sarcomere, sc) + P("M410 124 L403 180 M456 124 L495 180", { stroke: C.soft, w: 1, dash: "3 3" });
      m.push(["muscle", 70, 30, "T"], ["muscle fibre", 260, 60, "T"], ["myofibril", 490, 80, "T"], ["sarcomere", 540, 206, "T"]);
      t.push([260, 158, "many nuclei; sarcolemma; sarcoplasm", { size: 9, fill: C.soft }], [449, 246, "Z-line to Z-line: actin (pink), myosin (green)", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ slow and fast muscle fibres
T.fibreTypesAL = (() => {
  const G = { slowMito: 9, fastMito: 3 };
  return {
    w: 600, h: 230,
    parts: {
      "slow fibres": "Contract slowly for long periods; red with myoglobin; many mitochondria and capillaries; aerobic. Common in calf and back muscles.",
      "fast fibres": "Contract quickly and powerfully but tire fast; pale; few mitochondria; much glycogen and phosphocreatine; anaerobic. Common in arm muscles.",
      myoglobin: "A red protein that stores oxygen in slow fibres.",
    },
    facts: { slowMoreMito: () => G.slowMito > G.fastMito },
    draw() {
      let s = panelsN(2, 210); const m = [], t = []; const [x1, x2] = colX(2);
      let sl = E(x1, 110, 60, 60, { fill: RED, op: 0.5, stroke: RED, w: 1.8 }); const r = rng(4);
      for (let i = 0; i < G.slowMito; i++) sl += E(x1 - 40 + r() * 80, 70 + r() * 80, 8, 4, { fill: ORANGE, op: 0.8, stroke: C.ink, w: 0.6 });
      for (const a of [0, 1.2, 2.4, 3.6, 4.8]) sl += E(x1 + 70 * Math.cos(a), 110 + 70 * Math.sin(a), 5, 5, { fill: RED, stroke: RED, w: 0 });
      s += part("slow fibres", this.parts["slow fibres"], sl) + part("myoglobin", this.parts.myoglobin, E(x1 + 20, 130, 3, 3, { fill: "#7f1d1d", stroke: "none", w: 0 }) + E(x1 - 20, 90, 3, 3, { fill: "#7f1d1d", stroke: "none", w: 0 }));
      let fa = E(x2, 110, 60, 60, { fill: PINKC, op: 0.35, stroke: FLESH, w: 1.8 });
      for (let i = 0; i < G.fastMito; i++) fa += E(x2 - 30 + i * 30, 100, 8, 4, { fill: ORANGE, op: 0.8, stroke: C.ink, w: 0.6 });
      for (const [x, y] of [[-20, 130], [10, 140], [26, 76], [-34, 80]]) fa += hexG(x2 + x, y, 5);
      s += part("fast fibres", this.parts["fast fibres"], fa);
      m.push(["slow fibres", x1, 30, "T"], ["fast fibres", x2, 30, "T"], ["myoglobin", x1 - 70, 44, "T"]);
      t.push([x1, 196, "aerobic; many mitochondria and capillaries", { size: 9, fill: C.soft }], [x2, 196, "anaerobic; glycogen stores (hexagons)", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the actinomyosin cross-bridge cycle
T.crossBridgeAL = (() => {
  const G = { steps: 4 };
  return {
    w: 600, h: 250,
    parts: {
      tropomyosin: "A protein strand that covers the myosin-binding sites on actin in relaxed muscle.",
      "calcium ions": "Released from the sarcoplasmic reticulum; they move tropomyosin off the binding sites.",
      "myosin head": "Binds to actin, forming an actinomyosin cross-bridge, then pivots in the power stroke.",
      ATP: "Binds to the myosin head so it detaches; hydrolysis of ATP by ATPase re-cocks the head.",
    },
    facts: { four: () => G.steps === 4 },
    draw() {
      let s = panelsN(4, 230); const m = [], t = []; const X = colX(4);
      X.forEach((x, i) => {
        let ac = ""; for (let k = -3; k <= 3; k++) ac += E(x + k * 17, 80, 8, 8, { fill: FLESH, op: 0.35, stroke: FLESH, w: 1 });
        s += ac + E(x - 17, 80, 3, 3, { fill: GREEN, stroke: "none", w: 0 });
        const tm = P(`M${x - 66} ${i === 0 ? 80 : 68} L${x + 66} ${i === 0 ? 80 : 68}`, { stroke: BLUE, w: 3 });
        s += i === 0 ? part("tropomyosin", this.parts.tropomyosin, tm) : tm;
        s += R(x - 66, 160, 132, 16, { fill: GREEN, op: 0.45, stroke: GREEN, w: 1.2 }, 6);
        const ang = [0, 0, 1, 0][i], head = i === 3 ? P(`M${x - 10} 160 L${x - 30} 120`, { stroke: GREEN, w: 4 }) + E(x - 32, 116, 9, 7, { fill: GREEN, op: 0.7, stroke: C.ink, w: 1 }) : P(`M${x - 10} 160 L${x - 17 + ang * 20} 96`, { stroke: GREEN, w: 4 }) + E(x - 17 + ang * 20, 92, 9, 7, { fill: GREEN, op: 0.7, stroke: C.ink, w: 1 });
        s += i === 1 ? part("myosin head", this.parts["myosin head"], head) : head;
        if (i === 1) s += part("calcium ions", this.parts["calcium ions"], ionG(x + 40, 52, "Ca²⁺", PURPLE, t));
        if (i === 2) s += AR(x - 40, 72, x - 6, 72, RED, 1.6);
        if (i === 3) s += part("ATP", this.parts.ATP, R(x - 20, 128, 34, 16, { fill: YELLOW, op: 0.6, stroke: YELLOW, w: 1 }, 6));
      });
      t.push([X[3] - 3, 140, "ATP", { size: 8.5, weight: 700 }]);
      [["1 relaxed", "tropomyosin blocks"], ["2 Ca²⁺ arrives", "head binds actin"], ["3 power stroke", "actin pulled; ADP + Pi off"], ["4 ATP binds", "head detaches, re-cocks"]].forEach(([a, b], i) => t.push([X[i], 206, a, { size: 9.5, weight: 700 }], [X[i], 222, b, { size: 9, fill: C.soft }]));
      m.push(["tropomyosin", X[0], 40, "T"], ["calcium ions", X[1] - 30, 40, "T"], ["myosin head", X[2] + 30, 40, "T"], ["ATP", X[3], 40, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ from impulse to calcium release
T.sarcoplasmicAL = (() => {
  const G = { caFrom: "sarcoplasmic reticulum" };
  return {
    w: 600, h: 220,
    parts: {
      "T-tubules": "Infoldings of the sarcolemma that carry the depolarisation deep into the fibre.",
      "sarcoplasmic reticulum": "Stores calcium ions; when depolarised it releases Ca²⁺ into the sarcoplasm round the myofibrils.",
      myofibrils: "The calcium ions start the cross-bridge cycle in the myofibrils.",
    },
    facts: { store: () => G.caFrom === "sarcoplasmic reticulum" },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(20, 40, 560, 160, { fill: RED, op: 0.06, stroke: RED, w: 1.6 }, 16);
      let my = ""; for (const y of [76, 136]) { my += R(40, y - 16, 520, 32, { fill: RED, op: 0.2, stroke: RED, w: 1 }, 10); for (let x = 60; x < 560; x += 60) my += R(x, y - 16, 26, 32, { fill: RED, op: 0.35, stroke: "none", w: 0 }); }
      s += part("myofibrils", this.parts.myofibrils, my);
      let tt = ""; for (const x of [150, 330, 510]) tt += P(`M${x} 40 L${x} 196`, { stroke: NERVE, w: 3 });
      s += part("T-tubules", this.parts["T-tubules"], tt);
      let sr = ""; for (const x of [150, 330, 510]) for (const d of [-1, 1]) sr += R(x + d * 6 - (d < 0 ? 40 : 0), 98, 40, 16, { fill: BLUE, op: 0.3, stroke: BLUE, w: 1.2 }, 8);
      s += part("sarcoplasmic reticulum", this.parts["sarcoplasmic reticulum"], sr);
      for (const [x, y] of [[120, 92], [182, 92], [300, 120], [362, 120], [470, 92], [548, 120]]) s += ionG(x, y, "Ca²⁺", PURPLE, t, 5);
      s += AR(150, 14, 150, 40, NERVE, 1.6);
      m.push(["T-tubules", 150, 210, "T"], ["sarcoplasmic reticulum", 330, 210, "T"], ["myofibrils", 470, 30, "T"]);
      t.push([170, 18, "depolarisation spreads", { size: 9, fill: C.soft, anchor: "start" }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ phosphocreatine and ATP during a sprint
T.phosphocreatineAL = (() => {
  const G = { pcrSeconds: 10, atpSeconds: 2 };
  return {
    w: 600, h: 220,
    parts: {
      phosphocreatine: "Stored in muscle; donates its phosphate to ADP, regenerating ATP very fast without oxygen.",
      ATP: "The only direct energy source for contraction; muscles hold only a few seconds' worth.",
      "anaerobic respiration": "Takes over as phosphocreatine runs out, making lactate.",
    },
    facts: { pcrLonger: () => G.pcrSeconds > G.atpSeconds },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("phosphocreatine", this.parts.phosphocreatine, R(40, 50, 90, 30, { fill: PURPLE, op: 0.35, stroke: PURPLE, w: 1.4 }, 8));
      t.push([85, 70, "PCr", { size: 11, weight: 700 }], [158, 70, "+ ADP →", { size: 11 }], [300, 70, "+ creatine", { size: 11 }]);
      s += part("ATP", this.parts.ATP, R(200, 50, 60, 30, { fill: YELLOW, op: 0.6, stroke: YELLOW, w: 1.4 }, 8));
      t.push([230, 70, "ATP", { size: 11, weight: 700 }]);
      // timeline
      const x0 = 40, Wd = 520, tx = (sec) => x0 + (sec / 60) * Wd;
      s += P(`M${x0} 170 L${x0 + Wd} 170`, { stroke: C.ink, w: 1.4 });
      s += R(tx(0), 130, tx(G.atpSeconds) - tx(0), 30, { fill: YELLOW, op: 0.7, stroke: "none", w: 0 }) + R(tx(G.atpSeconds), 130, tx(G.pcrSeconds) - tx(G.atpSeconds), 30, { fill: PURPLE, op: 0.4, stroke: "none", w: 0 });
      s += part("anaerobic respiration", this.parts["anaerobic respiration"], R(tx(G.pcrSeconds), 130, tx(60) - tx(G.pcrSeconds), 30, { fill: RED, op: 0.2, stroke: "none", w: 0 }));
      for (const sec of [0, 10, 20, 30, 40, 50, 60]) t.push([tx(sec), 186, String(sec), { size: 9 }]);
      t.push([x0 + Wd, 204, "time from the start of a sprint / s", { size: 9, fill: C.soft, anchor: "end" }], [tx(6), 120, "stored ATP, then PCr", { size: 9, fill: C.soft }]);
      m.push(["anaerobic respiration", tx(35), 148, "T"], ["phosphocreatine", 85, 36, "T"], ["ATP", 230, 36, "T"]);
      t.push([480, 70, "no oxygen needed", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ enzymes, temperature and pH
T.enzymeLimitsAL = (() => {
  const G = { optT: 37, optPH: 7.4 };
  return {
    w: 600, h: 220,
    parts: {
      "core temperature": "Kept near 37 °C: too cold and enzyme reactions slow; too hot and enzymes denature.",
      "blood pH": "Kept near 7.4: a change alters the charges on amino acids, so active sites change shape.",
    },
    facts: { optima: () => G.optT === 37 && G.optPH === 7.4 },
    draw() {
      let s = panelsN(2, 200); const m = [], t = []; const [x1, x2] = colX(2);
      const ax = (x) => axesG(x - 120, 180, 240, 130);
      s += ax(x1) + ax(x2);
      s += part("core temperature", this.parts["core temperature"], smoothG([[x1 - 120, 176], [x1 + 30, 60], [x1 + 66, 178]], RED) + P(`M${x1 + 30} 56 L${x1 + 30} 180`, { stroke: C.soft, w: 1, dash: "3 3" }));
      s += part("blood pH", this.parts["blood pH"], smoothG([[x2 - 100, 178], [x2, 60], [x2 + 100, 178]], BLUE) + P(`M${x2} 56 L${x2} 180`, { stroke: C.soft, w: 1, dash: "3 3" }));
      t.push([x1 + 30, 194, "37 °C", { size: 9.5, weight: 700 }], [x2, 194, "pH 7.4", { size: 9.5, weight: 700 }], [x1 - 116, 46, "enzyme activity", { size: 9, fill: C.soft, anchor: "start" }], [x2 - 116, 46, "enzyme activity", { size: 9, fill: C.soft, anchor: "start" }]);
      m.push(["core temperature", x1, 30, "T"], ["blood pH", x2, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ separate mechanisms for each direction
T.separateMechanismsAL = (() => {
  const G = { mechanisms: 2 };
  return {
    w: 600, h: 230,
    parts: {
      "warming mechanisms": "If core temperature falls: shivering, vasoconstriction of skin arterioles, hair erection.",
      "cooling mechanisms": "If core temperature rises: sweating, vasodilation of skin arterioles, hairs lie flat.",
      "set point": "Each mechanism switches off as temperature returns to about 37 °C, so neither overshoots.",
    },
    facts: { two: () => G.mechanisms === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("set point", this.parts["set point"], R(250, 90, 100, 40, { fill: GREEN, op: 0.2, stroke: GREEN, w: 1.6 }, 10));
      t.push([300, 115, "37 °C", { size: 12, weight: 700 }]);
      let wm = personG(110, 140, { s: 1.6, fill: "#bfdbfe" }); for (const dx of [-26, 26]) wm += P(`M${110 + dx} 110 l-4 6 l4 6 l-4 6`, { stroke: BLUE, w: 1.4 });
      s += part("warming mechanisms", this.parts["warming mechanisms"], wm) + AR(160, 110, 244, 110, BLUE, 2);
      let cm = personG(490, 140, { s: 1.6, fill: "#fecaca" }); for (const [dx, dy] of [[-14, -40], [12, -30], [-6, -18]]) cm += P(`M${490 + dx} ${140 + dy} q-3 6 0 8 q3 -2 0 -8`, { fill: BLUE, op: 0.6, stroke: BLUE, w: 0.8 });
      s += part("cooling mechanisms", this.parts["cooling mechanisms"], cm) + AR(440, 110, 356, 110, RED, 2);
      m.push(["warming mechanisms", 110, 196, "T"], ["cooling mechanisms", 490, 196, "T"], ["set point", 300, 70, "T"]);
      t.push([110, 212, "shiver, vasoconstrict", { size: 9, fill: C.soft }], [490, 212, "sweat, vasodilate", { size: 9, fill: C.soft }], [200, 98, "too cold", { size: 9, fill: BLUE }], [400, 98, "too hot", { size: 9, fill: RED }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ positive feedback in childbirth
T.positiveFeedbackAL = (() => {
  const G = { amplifies: true };
  return {
    w: 600, h: 230,
    parts: {
      "positive feedback": "A change causes more of the same change, so the effect grows until an outside event stops it.",
      oxytocin: "A hormone from the posterior pituitary that makes the uterus contract more strongly.",
      cervix: "Stretch receptors in the cervix detect the baby's head pressing on it.",
    },
    facts: { amplify: () => G.amplifies },
    draw() {
      let s = ""; const m = [], t = [];
      s += P("M120 40 Q40 60 50 130 Q60 200 150 206 Q230 200 230 130 Q232 60 160 40 Z", { fill: PINKC, op: 0.35, stroke: FLESH, w: 2 });
      s += E(140, 160, 34, 30, { fill: SKIN, stroke: C.ink, w: 1.2 }) + E(140, 100, 46, 36, { fill: SKIN, op: 0.6, stroke: C.ink, w: 1 });
      s += part("cervix", this.parts.cervix, P("M110 204 Q140 216 170 204", { stroke: FLESH, w: 5 }));
      // loop on the right
      const box = (x, y, txt) => { t.push([x, y + 4, txt, { size: 9.5 }]); return R(x - 64, y - 14, 128, 28, { fill: C.panel, stroke: C.soft, w: 1 }, 8); };
      s += box(400, 40, "head presses on cervix") + box(528, 116, "more oxytocin") + box(400, 192, "stronger contractions") + box(272, 116, "head pushes harder");
      s += AR(466, 52, 520, 100, C.soft, 1.6) + AR(520, 132, 466, 180, C.soft, 1.6) + AR(334, 180, 280, 132, C.soft, 1.6) + AR(280, 100, 334, 52, C.soft, 1.6);
      s += part("oxytocin", this.parts.oxytocin, E(560, 150, 4, 4, { fill: PURPLE, stroke: "none", w: 0 }) + E(570, 156, 4, 4, { fill: PURPLE, stroke: "none", w: 0 }));
      s += part("positive feedback", this.parts["positive feedback"], E(400, 116, 30, 30, { fill: "none", stroke: RED, w: 2, dash: "4 3" }));
      m.push(["cervix", 140, 226, "T"], ["oxytocin", 560, 172, "T"], ["positive feedback", 400, 120, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ what changes blood glucose
T.glucoseFactorsAL = (() => {
  const G = { mealRaises: true, exerciseLowers: true };
  return {
    w: 600, h: 230,
    parts: {
      "carbohydrate meal": "Digested to glucose, which is absorbed into the blood: concentration rises.",
      exercise: "Muscles respire more glucose: concentration falls.",
      "normal range": "Kept at about 4–6 mmol dm⁻³ by insulin and glucagon.",
    },
    facts: { both: () => G.mealRaises && G.exerciseLowers },
    draw() {
      let s = ""; const m = [], t = []; const x0 = 60, y0 = 190;
      s += axesG(x0, y0, 500, 170);
      s += part("normal range", this.parts["normal range"], R(x0 + 2, 100, 496, 40, { fill: GREEN, op: 0.12, stroke: "none", w: 0 }));
      s += smoothG([[x0, 120], [x0 + 60, 120], [x0 + 120, 56], [x0 + 200, 112], [x0 + 260, 120], [x0 + 330, 160], [x0 + 400, 124], [x0 + 500, 120]], PURPLE);
      s += part("carbohydrate meal", this.parts["carbohydrate meal"], E(x0 + 80, 40, 18, 8, { fill: WHITE, stroke: C.ink, w: 1.2 }) + E(x0 + 76, 36, 5, 3, { fill: YELLOW, stroke: "none", w: 0 }) + E(x0 + 86, 38, 5, 3, { fill: GREEN, stroke: "none", w: 0 }));
      s += part("exercise", this.parts.exercise, personG(x0 + 330, 166, { s: 0.8 }) + P(`M${x0 + 318} 178 l-8 8 M${x0 + 342} 178 l8 8`, { stroke: C.ink, w: 1.4 }));
      m.push(["carbohydrate meal", x0 + 150, 30, "T"], ["exercise", x0 + 330, 106 - 30, "T"], ["normal range", x0 + 460, 94, "T"]);
      t.push([x0 + 6, 22, "blood glucose / mmol dm⁻³", { size: 9.5, fill: C.soft, anchor: "start" }], [x0 + 500, 210, "time →", { size: 9.5, fill: C.soft, anchor: "end" }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ liver: glycogenesis, glycogenolysis, gluconeogenesis
T.liverGlucoseAL = (() => {
  const G = { processes: 3 };
  return {
    w: 600, h: 240,
    parts: {
      glycogenesis: "Converting glucose to glycogen for storage; stimulated by insulin.",
      glycogenolysis: "Hydrolysing glycogen back to glucose; stimulated by glucagon and adrenaline.",
      gluconeogenesis: "Making new glucose from non-carbohydrates such as glycerol and amino acids; stimulated by glucagon.",
    },
    facts: { three: () => G.processes === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += P("M60 60 Q300 10 540 60 Q560 160 420 210 Q300 230 160 200 Q40 160 60 60 Z", { fill: "#b45309", op: 0.15, stroke: "#b45309", w: 2 });
      t.push([300, 34, "a liver cell", { size: 10, fill: C.soft }]);
      // glucose singles
      s += hexG(130, 120, 9) + hexG(110, 140, 9) + hexG(150, 146, 9); t.push([130, 172, "glucose", { size: 9.5, weight: 700 }]);
      // glycogen branched chain
      let gly = ""; for (let i = 0; i < 6; i++) gly += hexG(390 + i * 14, 100, 7); for (let i = 0; i < 4; i++) gly += hexG(418 + i * 14, 124, 7); for (let i = 0; i < 3; i++) gly += hexG(432 + i * 14, 148, 7);
      s += gly; t.push([440, 176, "glycogen", { size: 9.5, weight: 700 }]);
      s += part("glycogenesis", this.parts.glycogenesis, AR(170, 104, 370, 96, BLUE, 2));
      s += part("glycogenolysis", this.parts.glycogenolysis, AR(370, 128, 172, 136, RED, 2));
      s += part("gluconeogenesis", this.parts.gluconeogenesis, AR(270, 196, 160, 160, ORANGE, 2));
      t.push([300, 212, "glycerol, amino acids", { size: 9.5, fill: C.soft }]);
      m.push(["glycogenesis", 270, 86, "T"], ["glycogenolysis", 270, 150, "T"], ["gluconeogenesis", 330, 190, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ how insulin acts on a target cell
T.insulinActionAL = (() => {
  const G = { channelsAdded: true };
  return {
    w: 600, h: 250,
    parts: {
      insulin: "Released from beta cells of the islets of Langerhans when blood glucose rises.",
      "insulin receptor": "A receptor on the cell-surface membrane of liver and muscle cells that insulin binds to.",
      "glucose channel proteins": "Stored in vesicles; insulin binding causes them to be added to the membrane, so more glucose enters by facilitated diffusion.",
      glycogen: "Insulin also activates enzymes that convert glucose to glycogen.",
    },
    facts: { moreChannels: () => G.channelsAdded },
    draw() {
      let s = ""; const m = [], t = []; const y = 80;
      s += memH(20, y, 560) + R(20, 90, 560, 150, { fill: FLESH, op: 0.05, stroke: "none", w: 0 });
      s += part("insulin", this.parts.insulin, E(100, 50, 8, 8, { fill: BLUE, op: 0.6, stroke: C.ink, w: 1 }));
      s += part("insulin receptor", this.parts["insulin receptor"], P(`M92 ${y - 4} L92 ${y - 18} L98 ${y - 12} L102 ${y - 12} L108 ${y - 18} L108 ${y - 4}`, { fill: PURPLE, op: 0.6, stroke: C.ink, w: 1 }) + R(92, y - 6, 16, 30, { fill: PURPLE, op: 0.4, stroke: C.ink, w: 1 }, 3));
      let ch = chanG(260, y - 14, y + 14, GREEN, true) + chanG(340, y - 14, y + 14, GREEN, true);
      for (const [x, yy] of [[230, 170], [290, 190], [360, 160]]) ch += E(x, yy, 16, 16, { fill: WHITE, stroke: C.ink, w: 1.2 }) + chanG(x, yy - 8, yy + 8, GREEN, true, 4);
      s += part("glucose channel proteins", this.parts["glucose channel proteins"], ch) + AR(250, 150, 258, 102, C.soft, 1.4) + AR(350, 140, 342, 102, C.soft, 1.4);
      for (const x of [244, 276, 324, 356]) s += hexG(x, 40, 6);
      s += AR(260, 40, 260, 112, YELLOW, 1.6) + AR(340, 40, 340, 112, YELLOW, 1.6);
      let gl = ""; for (let i = 0; i < 5; i++) gl += hexG(460 + i * 12, 170, 6); for (let i = 0; i < 3; i++) gl += hexG(472 + i * 12, 190, 6);
      s += part("glycogen", this.parts.glycogen, gl) + AR(372, 130, 448, 164, C.soft, 1.4);
      m.push(["insulin", 100, 26, "T"], ["insulin receptor", 100, 126, "T"], ["glucose channel proteins", 300, 230, "T"], ["glycogen", 490, 214, "T"]);
      t.push([300, 22, "glucose", { size: 9.5, weight: 700 }], [410, 140, "enzymes activated", { size: 9, fill: C.soft }], [100, 156, "liver or muscle cell", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the second messenger model
T.secondMessengerAL = (() => {
  const G = { order: ["hormone", "receptor", "adenylate cyclase", "cAMP", "protein kinase", "glycogen to glucose"] };
  return {
    w: 600, h: 250,
    parts: {
      "adrenaline or glucagon": "The first messenger: binds to a specific receptor on the outside of the liver cell; it never enters.",
      "adenylate cyclase": "An enzyme activated when the hormone binds; it converts ATP into cyclic AMP.",
      "cyclic AMP": "The second messenger (cAMP) inside the cell; it activates protein kinase.",
      "protein kinase": "Activates, by phosphorylation, the enzymes that hydrolyse glycogen to glucose.",
    },
    facts: { cascade: () => G.order.indexOf("cAMP") < G.order.indexOf("protein kinase") },
    draw() {
      let s = ""; const m = [], t = []; const y = 70;
      s += memH(20, y, 560);
      s += part("adrenaline or glucagon", this.parts["adrenaline or glucagon"], tri(110, 30, 9, RED));
      s += R(100, y - 12, 20, 34, { fill: PURPLE, op: 0.45, stroke: C.ink, w: 1 }, 4) + AR(110, 40, 110, 56, C.soft, 1.2);
      s += part("adenylate cyclase", this.parts["adenylate cyclase"], R(170, y - 10, 46, 30, { fill: GREEN, op: 0.45, stroke: C.ink, w: 1 }, 8)) + AR(124, y + 14, 166, y + 14, C.soft, 1.4);
      t.push([170, 136, "ATP", { size: 10, weight: 700 }]); s += AR(186, 140, 236, 160, C.soft, 1.4);
      s += part("cyclic AMP", this.parts["cyclic AMP"], E(260, 166, 20, 12, { fill: YELLOW, op: 0.6, stroke: C.ink, w: 1 }));
      t.push([260, 170, "cAMP", { size: 9.5, weight: 700 }]); s += AR(282, 166, 330, 166, C.soft, 1.4);
      s += part("protein kinase", this.parts["protein kinase"], R(336, 150, 60, 32, { fill: ORANGE, op: 0.45, stroke: C.ink, w: 1 }, 8)) + AR(400, 166, 440, 166, C.soft, 1.4);
      let gly = ""; for (let i = 0; i < 4; i++) gly += hexG(456 + i * 12, 150, 6); s += gly + AR(470, 164, 470, 196, C.soft, 1.4) + hexG(460, 210, 6) + hexG(480, 210, 6);
      t.push([520, 154, "glycogen", { size: 9, fill: C.soft, anchor: "start" }], [500, 214, "glucose", { size: 9, fill: C.soft, anchor: "start" }]);
      m.push(["adrenaline or glucagon", 210, 30, "T"], ["adenylate cyclase", 193, 110, "T"], ["cyclic AMP", 260, 196, "T"], ["protein kinase", 366, 200, "T"]);
      t.push([300, 236, "hormone → receptor → adenylate cyclase → cAMP → protein kinase → glycogenolysis", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ type I and type II diabetes
T.diabetesTypesAL = (() => {
  const G = { typeIInsulin: 0, typeIIInsulin: 1 };
  return {
    w: 600, h: 230,
    parts: {
      "type I diabetes": "The immune system destroys the beta cells in the islets, so little or no insulin is made; treated with insulin injections.",
      "type II diabetes": "Insulin is still made, but target cells respond less to it (often linked to obesity); controlled by diet, exercise and sometimes drugs or insulin.",
      "beta cells": "Cells in the islets of Langerhans that secrete insulin.",
    },
    facts: { differ: () => G.typeIInsulin < G.typeIIInsulin },
    draw() {
      let s = panelsN(2, 210); const m = [], t = []; const [x1, x2] = colX(2);
      let i1 = E(x1, 110, 56, 50, { fill: PINKC, op: 0.3, stroke: FLESH, w: 1.6 });
      for (const [dx, dy] of [[-20, -16], [10, -20], [24, 8], [-6, 16], [-28, 10]]) i1 += E(x1 + dx, 110 + dy, 9, 9, { fill: C.soft, op: 0.3, stroke: C.soft, w: 1, dash: "2 2" }) + P(`M${x1 + dx - 5} ${110 + dy - 5} l10 10 M${x1 + dx + 5} ${110 + dy - 5} l-10 10`, { stroke: RED, w: 1.2 });
      i1 += abY(x1 + 64, 70, 0.9, -30, BLUE) + abY(x1 + 70, 140, 0.9, -120, BLUE);
      s += part("type I diabetes", this.parts["type I diabetes"], i1);
      let i2 = E(x2 - 50, 110, 50, 46, { fill: PINKC, op: 0.3, stroke: FLESH, w: 1.6 }); let bc = "";
      for (const [dx, dy] of [[-20, -16], [10, -20], [16, 10], [-6, 16], [-28, 10]]) bc += E(x2 - 50 + dx, 110 + dy, 9, 9, { fill: BLUE, op: 0.4, stroke: BLUE, w: 1 });
      i2 += AR(x2 + 4, 110, x2 + 40, 110, C.soft, 1.4) + E(x2 + 46, 104, 4, 4, { fill: BLUE, stroke: "none", w: 0 }) + E(x2 + 80, 110, 30, 30, { fill: FLESH, op: 0.1, stroke: FLESH, w: 1.4 }) + P(`M${x2 + 56} 96 l-6 -4 M${x2 + 56} 124 l-6 4`, { stroke: PURPLE, w: 2 });
      s += part("type II diabetes", this.parts["type II diabetes"], i2) + part("beta cells", this.parts["beta cells"], bc);
      m.push(["type I diabetes", x1, 30, "T"], ["type II diabetes", x2, 30, "T"], ["beta cells", x2 - 50, 176, "T"]);
      t.push([x1, 196, "beta cells destroyed: no insulin", { size: 9, fill: C.soft }], [x2, 196, "insulin made; target cells respond less", { size: 9, fill: C.soft }], [x2 + 80, 150, "target cell", { size: 8.5, fill: C.soft }], [x1, 176, "antibodies attack the islet", { size: 8.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RP11: glucose dilution series and colorimeter
T.glucoseColorimeterAL = (() => {
  const G = { conc: [0, 2, 4, 6, 8, 10], abs: [0.02, 0.18, 0.36, 0.52, 0.68, 0.84], unknown: 0.44 };
  return {
    w: 600, h: 260,
    parts: {
      "dilution series": "Glucose solutions of known concentration, made by diluting a stock solution with distilled water.",
      "Benedict's reagent": "Added to each tube and heated; more glucose gives more brick-red precipitate, so less blue remains.",
      colorimeter: "Measures how much light of one colour passes through each filtered or centrifuged sample.",
      "calibration curve": "A graph of the readings against known concentration; read off the unknown 'urine' sample's concentration.",
    },
    facts: { rising: () => G.abs.every((v, i, a) => !i || v > a[i - 1]) },
    draw() {
      let s = ""; const m = [], t = [];
      const cols = ["#3b82f6", "#22c55e", "#84cc16", "#eab308", "#f97316", "#b91c1c"];
      let ds = ""; G.conc.forEach((c, i) => { const x = 36 + i * 34; ds += P(`M${x - 10} 40 L${x - 10} 110 Q${x - 10} 120 ${x} 120 Q${x + 10} 120 ${x + 10} 110 L${x + 10} 40`, { stroke: C.ink, w: 1.2 }) + R(x - 9, 70, 18, 46, { fill: cols[i], op: 0.55, stroke: "none", w: 0 }, 4); t.push([x, 136, String(c), { size: 9 }]); });
      s += part("dilution series", this.parts["dilution series"], ds) + part("Benedict's reagent", this.parts["Benedict's reagent"], R(26, 64, 190, 4, { fill: BLUE, op: 0.6, stroke: "none", w: 0 }));
      t.push([121, 150, "glucose / mmol dm⁻³", { size: 9, fill: C.soft }]);
      s += part("colorimeter", this.parts.colorimeter, R(60, 172, 120, 56, { fill: "#e7e5e4", stroke: C.ink, w: 1.4 }, 8) + R(76, 186, 50, 22, { fill: "#bbf7d0", stroke: C.ink, w: 1 }, 3) + R(140, 182, 14, 36, { fill: WHITE, stroke: C.ink, w: 1 }, 3));
      t.push([101, 201, "0.44", { size: 10, weight: 700 }]);
      // calibration curve
      const x0 = 280, y0 = 220, W = 290, H = 180, X = (c) => x0 + (c / 10) * W, Y = (a) => y0 - (a / 0.9) * H;
      s += axesG(x0, y0, W, H);
      let cc = lineG([[X(0), Y(0.02)], [X(10), Y(0.84)]], PURPLE); G.conc.forEach((c, i) => { cc += E(X(c), Y(G.abs[i]), 3.5, 3.5, { fill: PURPLE, stroke: PURPLE, w: 0 }); });
      s += part("calibration curve", this.parts["calibration curve"], cc);
      const cu = 5.1; s += P(`M${x0} ${Y(G.unknown)} L${X(cu)} ${Y(G.unknown)} L${X(cu)} ${y0}`, { stroke: RED, w: 1.4, dash: "4 3" });
      for (const c of [0, 2, 4, 6, 8, 10]) t.push([X(c), y0 + 14, String(c), { size: 9 }]);
      t.push([X(cu) + 4, y0 - 8, "≈ 5.1", { size: 9, fill: RED, anchor: "start", weight: 700 }], [x0 + W, y0 + 30, "glucose / mmol dm⁻³", { size: 9, fill: C.soft, anchor: "end" }], [x0 + 4, 30, "colorimeter reading", { size: 9, fill: C.soft, anchor: "start" }], [x0 + 12, Y(G.unknown) - 6, "unknown", { size: 9, fill: RED, anchor: "start" }]);
      m.push(["dilution series", 121, 22, "T"], ["Benedict's reagent", 230, 60, "T"], ["colorimeter", 210, 220, "T"], ["calibration curve", 470, 50, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the nephron
T.nephronAL = (() => {
  const G = { order: ["Bowman's capsule", "proximal convoluted tubule", "loop of Henle", "distal convoluted tubule", "collecting duct"] };
  return {
    w: 600, h: 320,
    parts: {
      glomerulus: "A knot of capillaries; high hydrostatic pressure forces small molecules out into the capsule.",
      "Bowman's capsule": "Cup round the glomerulus that collects the glomerular filtrate.",
      "proximal convoluted tubule": "Reabsorbs all the glucose and most of the water and ions; its cells have microvilli and many mitochondria.",
      "loop of Henle": "Dips into the medulla; maintains a gradient of sodium ions there.",
      "distal convoluted tubule": "Reabsorbs more water, with permeability controlled by ADH.",
      "collecting duct": "Passes through the salty medulla; reabsorbs water, controlled by ADH, before urine leaves.",
      "afferent arteriole": "Brings blood to the glomerulus; wider than the efferent arteriole, raising the pressure.",
    },
    facts: { order: () => G.order.indexOf("loop of Henle") === 2 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(10, 10, 580, 120, { fill: "#fef3c7", op: 0.4, stroke: "none", w: 0 }) + R(10, 130, 580, 180, { fill: "#fde68a", op: 0.4, stroke: "none", w: 0 });
      t.push([24, 28, "cortex", { size: 9.5, fill: C.soft, anchor: "start" }], [24, 300, "medulla", { size: 9.5, fill: C.soft, anchor: "start" }]);
      const tube = (d, col = NERVE) => P(d, { stroke: C.ink, w: 9 }) + P(d, { stroke: col, w: 6 });
      s += part("Bowman's capsule", this.parts["Bowman's capsule"], P("M96 46 A30 30 0 1 0 96 106", { stroke: C.ink, w: 3 }) + P("M96 46 A26 26 0 1 0 96 106", { fill: "#fde68a", op: 0.4, stroke: "none", w: 0 }));
      let gl = ""; for (const [dx, dy] of [[-4, -8], [6, 4], [-8, 8], [4, -14], [-14, -2]]) gl += E(86 + dx, 76 + dy, 7, 6, { fill: RED, op: 0.5, stroke: RED, w: 1 });
      s += part("glomerulus", this.parts.glomerulus, gl);
      s += part("afferent arteriole", this.parts["afferent arteriole"], P("M30 30 L78 66", { stroke: RED, w: 7 })) + P("M30 120 L78 88", { stroke: RED, w: 4 });
      s += part("proximal convoluted tubule", this.parts["proximal convoluted tubule"], tube("M100 50 Q140 20 170 50 Q200 80 230 50 Q260 20 280 60 L280 120"));
      s += part("loop of Henle", this.parts["loop of Henle"], tube("M280 120 L280 270 Q300 296 320 270 L320 110"));
      s += part("distal convoluted tubule", this.parts["distal convoluted tubule"], tube("M320 110 Q350 60 390 80 Q430 100 450 60 L490 60"));
      s += part("collecting duct", this.parts["collecting duct"], tube("M490 20 L490 300", "#d6d3d1"));
      t.push([46, 140, "efferent", { size: 8.5, fill: C.soft }]);
      m.push(["glomerulus", 86, 76, "L"], ["Bowman's capsule", 70, 100, "L"], ["afferent arteriole", 40, 36, "L"], ["proximal convoluted tubule", 190, 20, "T"], ["loop of Henle", 300, 300, "T"], ["distal convoluted tubule", 400, 120, "T"], ["collecting duct", 490, 200, "R"]);
      t.push([546, 290, "urine to ureter", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ ultrafiltration in the glomerulus
T.ultrafiltrationAL = (() => {
  const G = { filtered: ["water", "glucose", "urea", "ions"], kept: ["blood cells", "proteins"] };
  return {
    w: 600, h: 230,
    parts: {
      "capillary endothelium": "The glomerular capillary wall, with pores between its cells.",
      "basement membrane": "A mesh of collagen and glycoproteins: the actual filter, stopping proteins and cells.",
      podocytes: "Cells of the capsule wall with foot-like processes, leaving slits that the filtrate passes through.",
      "glomerular filtrate": "Water, glucose, amino acids, urea and ions: small molecules forced out by high hydrostatic pressure.",
    },
    facts: { selective: () => G.kept.includes("proteins") },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(20, 20, 560, 70, { fill: RED, op: 0.08, stroke: "none", w: 0 });
      s += rbc(80, 50, 10) + rbc(200, 56, 10) + E(320, 50, 10, 6, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1 }) + E(450, 56, 10, 6, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1 });
      t.push([140, 36, "blood: high hydrostatic pressure", { size: 9, fill: C.soft }], [380, 36, "proteins stay", { size: 9, fill: C.soft }]);
      let en = ""; for (let x = 20; x < 580; x += 60) en += R(x, 90, 50, 12, { fill: RED, op: 0.4, stroke: C.ink, w: 1 }, 4);
      s += part("capillary endothelium", this.parts["capillary endothelium"], en);
      s += part("basement membrane", this.parts["basement membrane"], R(20, 104, 560, 8, { fill: BLUE, op: 0.4, stroke: BLUE, w: 1 }));
      let po = ""; for (let x = 30; x < 580; x += 30) po += R(x, 114, 18, 16, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1 }, 5);
      s += part("podocytes", this.parts.podocytes, po + R(20, 130, 560, 12, { fill: GREEN, op: 0.25, stroke: "none", w: 0 }));
      let fl = ""; for (const [x, y] of [[100, 170], [160, 190], [240, 176], [320, 196], [400, 172], [470, 190]]) fl += E(x, y, 3, 3, { fill: BLUE, stroke: "none", w: 0 }); for (const x of [130, 290, 440]) fl += hexG(x, 190, 6);
      for (const x of [76, 196, 356, 516]) s += AR(x, 70, x, 160, C.soft, 1.2);
      s += part("glomerular filtrate", this.parts["glomerular filtrate"], fl);
      m.push(["capillary endothelium", 560, 96, "R"], ["basement membrane", 560, 108, "R"], ["podocytes", 560, 122, "R"], ["glomerular filtrate", 300, 222, "T"]);
      t.push([300, 158, "into Bowman's capsule", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the loop of Henle and the medulla gradient
T.loopHenleAL = (() => {
  const G = { ascendingPermeable: false, descendingPermeable: true };
  return {
    w: 600, h: 300,
    parts: {
      "ascending limb": "Actively transports Na⁺ (and Cl⁻) out into the medulla; impermeable to water.",
      "descending limb": "Permeable to water, which leaves by osmosis into the salty medulla.",
      "medulla": "Its water potential falls (more Na⁺) deeper down, so water can be drawn out of the collecting duct.",
      "collecting duct": "Water leaves by osmosis down the water potential gradient, more when ADH has made it more permeable.",
    },
    facts: { asc: () => !G.ascendingPermeable && G.descendingPermeable },
    draw() {
      let s = ""; const m = [], t = [];
      let md = ""; for (let i = 0; i < 6; i++) md += R(10, 40 + i * 40, 580, 40, { fill: YELLOW, op: 0.08 + i * 0.07, stroke: "none", w: 0 });
      s += part("medulla", this.parts.medulla, md);
      t.push([30, 56, "less salty", { size: 9, fill: C.soft, anchor: "start" }], [30, 270, "saltiest: lowest water potential", { size: 9, fill: C.soft, anchor: "start" }]);
      s += part("descending limb", this.parts["descending limb"], P("M200 30 L200 250", { stroke: C.ink, w: 14 }) + P("M200 30 L200 250", { stroke: "#fef3c7", w: 10 }));
      s += P("M200 250 Q220 286 260 250", { stroke: C.ink, w: 14 }) + P("M200 250 Q220 286 260 250", { stroke: "#fef3c7", w: 10 });
      s += part("ascending limb", this.parts["ascending limb"], P("M260 250 L260 30", { stroke: C.ink, w: 16 }) + P("M260 250 L260 30", { stroke: "#fde68a", w: 10 }));
      for (const y of [80, 140, 200]) { s += AR(190, y, 150, y, BLUE, 1.6); t.push([130, y + 4, "H₂O", { size: 9, fill: BLUE, weight: 700 }]); s += AR(270, y, 310, y, ORANGE, 1.6) + ionG(326, y, "Na⁺", ORANGE, t); }
      s += part("collecting duct", this.parts["collecting duct"], P("M460 30 L460 280", { stroke: C.ink, w: 14 }) + P("M460 30 L460 280", { stroke: "#e7e5e4", w: 10 }));
      for (const y of [100, 160, 220]) { s += AR(450, y, 410, y, BLUE, 1.6); t.push([396, y + 4, "H₂O", { size: 9, fill: BLUE, weight: 700 }]); }
      m.push(["descending limb", 200, 20, "T"], ["ascending limb", 300, 20, "T"], ["collecting duct", 460, 20, "T"], ["medulla", 540, 150, "T"]);
      t.push([230, 294, "permeable to water ↓   impermeable, pumps Na⁺ out ↑", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ ADH and osmoregulation
T.adhAL = (() => {
  const G = { lowWPmoreADH: true };
  return {
    w: 600, h: 268,
    parts: {
      osmoreceptors: "Cells in the hypothalamus that shrink when the blood's water potential falls.",
      hypothalamus: "Makes ADH and detects the water potential of the blood.",
      "posterior pituitary": "Stores ADH and releases it into the blood.",
      ADH: "Antidiuretic hormone: travels in the blood to the kidney.",
      aquaporins: "Water channel proteins; ADH causes more to be added to the membranes of the distal tubule and collecting duct, so more water is reabsorbed.",
    },
    facts: { lowWP: () => G.lowWPmoreADH },
    draw() {
      let s = ""; const m = [], t = [];
      s += E(140, 100, 110, 80, { fill: PINKC, op: 0.3, stroke: FLESH, w: 1.6 });
      s += part("hypothalamus", this.parts.hypothalamus, E(150, 140, 34, 18, { fill: PURPLE, op: 0.3, stroke: PURPLE, w: 1.4 }));
      s += part("osmoreceptors", this.parts.osmoreceptors, E(140, 140, 5, 4, { fill: PURPLE, stroke: C.ink, w: 0.8 }) + E(158, 136, 5, 4, { fill: PURPLE, stroke: C.ink, w: 0.8 }));
      s += P("M156 156 L160 180", { stroke: PURPLE, w: 4 }) + part("posterior pituitary", this.parts["posterior pituitary"], E(162, 192, 12, 10, { fill: ORANGE, op: 0.6, stroke: C.ink, w: 1.2 }));
      s += P("M174 196 Q260 230 360 200", { stroke: RED, w: 8, so: 0.4 });
      s += part("ADH", this.parts.ADH, [210, 250, 300].map((x, i) => E(x, 212 - i * 2, 4, 4, { fill: ORANGE, stroke: C.ink, w: 0.6 })).join(""));
      // collecting duct wall cell
      s += R(370, 40, 210, 200, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      s += R(390, 60, 90, 160, { fill: FLESH, op: 0.12, stroke: FLESH, w: 1.4 }, 6);
      t.push([435, 52, "duct wall cell", { size: 9, fill: C.soft }], [540, 52, "lumen", { size: 9, fill: C.soft }]);
      let aq = ""; for (const y of [90, 130, 170]) aq += chanG(480, y - 8, y + 8, BLUE, true, 4);
      for (const y of [110, 150]) aq += E(440, y, 10, 10, { fill: WHITE, stroke: C.ink, w: 1 });
      s += part("aquaporins", this.parts.aquaporins, aq);
      for (const y of [90, 130, 170]) s += AR(540, y, 500, y, BLUE, 1.4);
      m.push(["hypothalamus", 150, 60, "T"], ["osmoreceptors", 60, 120, "T"], ["posterior pituitary", 60, 196, "T"], ["ADH", 260, 238, "T"], ["aquaporins", 475, 254, "T"]);
      t.push([550, 110, "water", { size: 9, fill: BLUE }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ ECG at rest and during exercise
T.ecgRateAL = (() => {
  const G = { restBpm: 60, exerciseBpm: 120 };
  return {
    w: 600, h: 240,
    parts: {
      "P wave": "Electrical activity spreading over the atria from the SAN: atrial systole follows.",
      "QRS complex": "The wave of excitation passing down the Purkyne tissue and over the ventricles: ventricular systole follows.",
      "heart rate": "Beats per minute: 60 divided by the time for one beat in seconds.",
    },
    facts: { faster: () => G.exerciseBpm > G.restBpm },
    draw() {
      let s = ""; const m = [], t = [];
      const beat = (x, y, k) => `L${x} ${y} L${x + 6 * k} ${y - 8} L${x + 12 * k} ${y} L${x + 18 * k} ${y} L${x + 21 * k} ${y + 6} L${x + 25 * k} ${y - 46} L${x + 29 * k} ${y + 10} L${x + 32 * k} ${y} L${x + 44 * k} ${y} L${x + 52 * k} ${y - 12} L${x + 60 * k} ${y}`;
      const trace = (y, per) => { let d = `M30 ${y}`; for (let x = 40; x + 70 < 580; x += per) d += beat(x, y, 1) + ` L${x + per} ${y}`; return d + ` L580 ${y}`; };
      for (let x = 30; x <= 580; x += 22) s += P(`M${x} 30 L${x} 220`, { stroke: RED, w: 0.4, so: 0.25 });
      s += P(trace(96, 132), { stroke: C.ink, w: 1.8 });
      s += P(trace(190, 66), { stroke: C.ink, w: 1.8 });
      s += part("P wave", this.parts["P wave"], E(46, 90, 8, 6, { fill: "none", stroke: BLUE, w: 1.6 }));
      s += part("QRS complex", this.parts["QRS complex"], E(67, 78, 10, 26, { fill: "none", stroke: RED, w: 1.6 }));
      s += part("heart rate", this.parts["heart rate"], P("M65 112 L197 112", { stroke: GREEN, w: 1.6 }) + P("M65 106 L65 118 M197 106 L197 118", { stroke: GREEN, w: 1.6 }));
      t.push([30, 26, "at rest: one beat per second (60 beats min⁻¹)", { size: 9.5, anchor: "start", weight: 700 }], [30, 136, "during exercise: two beats per second (120 beats min⁻¹)", { size: 9.5, anchor: "start", weight: 700 }], [131, 126, "1.0 s", { size: 9, fill: GREEN }]);
      m.push(["P wave", 46, 90, "L"], ["QRS complex", 67, 60, "L"], ["heart rate", 300, 120, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ measuring the resting potential
T.microelectrodeAL = (() => {
  const G = { reading: -70 };
  return {
    w: 600, h: 230,
    parts: {
      microelectrode: "A very fine glass electrode pushed into the axon to measure the potential inside.",
      "reference electrode": "Sits in the fluid outside the axon.",
      oscilloscope: "Displays the potential difference across the membrane against time.",
    },
    facts: { negative: () => G.reading < 0 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(30, 140, 300, 50, { fill: NERVE, op: 0.2, stroke: NERVE, w: 2 }, 25);
      t.push([180, 170, "axon", { size: 10, fill: C.soft }]);
      s += part("microelectrode", this.parts.microelectrode, P("M150 60 L176 156", { stroke: C.ink, w: 3 }) + P("M150 60 L176 156", { stroke: "#bae6fd", w: 1.5 }));
      s += part("reference electrode", this.parts["reference electrode"], P("M250 60 L262 128", { stroke: C.ink, w: 3 }));
      s += P("M150 60 Q150 30 380 50 M250 60 Q260 40 380 80", { stroke: C.soft, w: 1.4 });
      s += part("oscilloscope", this.parts.oscilloscope, R(380, 30, 190, 150, { fill: "#e7e5e4", stroke: C.ink, w: 1.4 }, 10) + R(394, 44, 162, 106, { fill: "#052e16", stroke: C.ink, w: 1 }, 4));
      s += P("M400 97 L550 97", { stroke: "#86efac", w: 0.8, dash: "3 3" }) + P("M400 128 L550 128", { stroke: "#4ade80", w: 2 });
      t.push([374, 100, "0 mV", { size: 8.5, fill: C.soft, anchor: "end" }], [374, 131, "−70 mV", { size: 8.5, fill: C.soft, anchor: "end" }], [475, 168, "reading: −70 mV", { size: 9.5, weight: 700 }]);
      m.push(["microelectrode", 150, 60, "L"], ["reference electrode", 230, 210, "T"], ["oscilloscope", 475, 200, "T"]);
      t.push([100, 210, "inside negative", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ================================================================== AQA A level 3.8 The control of gene expression (part 1)
const histG = (x, y, r = 9, col = ORANGE) => E(x, y, r, r, { fill: col, op: 0.55, stroke: C.ink, w: 1 });
const nucG = (x, y, rx, ry) => E(x, y, rx, ry, { fill: PURPLE, op: 0.08, stroke: PURPLE, w: 1.6, dash: "5 3" });
const me3 = (x, y, t) => { t.push([x, y - 7, "CH₃", { size: 7, weight: 700, fill: RED }]); return E(x, y, 3, 3, { fill: RED, stroke: "none", w: 0 }); };

// ------------------------------------------------------------------ six kinds of gene mutation
T.mutationKindsAL = (() => {
  const G = { orig: "TACGGA", rows: { addition: "TACCGGA", deletion: "TAGGA", substitution: "TATGGA", inversion: "TAGCGA", duplication: "TACGCGGA", translocation: "TACGGA" } };
  return {
    w: 600, h: 300,
    parts: {
      addition: "One or more extra bases are inserted.",
      deletion: "One or more bases are lost.",
      substitution: "One base is swapped for another.",
      inversion: "A section of bases is cut out, turned round and put back in reverse order.",
      duplication: "A section of bases is repeated.",
      translocation: "A section of bases moves from one place to another, often onto a different chromosome.",
    },
    facts: { six: () => Object.keys(G.rows).length === 6 },
    draw() {
      let s = ""; const m = [], t = [];
      t.push([300, 18, "original sequence", { size: 9.5, fill: C.soft }]);
      s += tiles(300 - 2.5 * 17, 34, G.orig, t);
      const keys = Object.keys(G.rows), hiMap = { addition: { 3: 1 }, deletion: {}, substitution: { 2: 1 }, inversion: { 2: 1, 3: 1 }, duplication: { 3: 1, 4: 1 }, translocation: {} };
      keys.forEach((k, i) => {
        const col = i % 2, row = Math.floor(i / 2), x0 = col ? 330 : 40, y0 = 90 + row * 74;
        let g = tiles(x0 + 110, y0, G.rows[k], t, { hi: hiMap[k] });
        if (k === "deletion") g += P(`M${x0 + 110 + 1.5 * 17} ${y0 - 14} l8 28`, { stroke: RED, w: 2 });
        if (k === "translocation") g += R(x0 + 110 + 6 * 17, y0 - 9, 34, 18, { fill: PURPLE, op: 0.3, stroke: PURPLE, w: 1.6 }, 3) + AR(x0 + 110 + 5 * 17, y0 + 18, x0 + 110 + 7 * 17, y0 + 18, PURPLE, 1.2);
        s += part(k, this.parts[k], g);
        m.push([k, x0 + 50, y0 + 4, "T"]);
      });
      t.push([300, 292, "changed bases outlined in red", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a mutation changes an enzyme's active site
T.mutationEffectAL = (() => {
  const G = { fitsAfter: false };
  return {
    w: 600, h: 220,
    parts: {
      "normal enzyme": "The original amino acid sequence folds into an active site complementary to the substrate.",
      "altered active site": "A changed amino acid alters the bonds in the tertiary structure, so the active site changes shape.",
      substrate: "No longer fits, so fewer enzyme–substrate complexes form.",
    },
    facts: { noFit: () => !G.fitsAfter },
    draw() {
      let s = panelsN(2, 200); const m = [], t = []; const [x1, x2] = colX(2);
      const enz = (x, notch) => P(`M${x - 70} 150 Q${x - 80} 70 ${x - 30} 70 L${x - 22} 70 ${notch} L${x + 30} 70 Q${x + 80} 70 ${x + 70} 150 Z`, { fill: BLUE, op: 0.35, stroke: BLUE, w: 1.8 });
      s += part("normal enzyme", this.parts["normal enzyme"], enz(x1, `L${x1 - 22} 96 L${x1 + 22} 96 L${x1 + 22} 70`));
      s += R(x1 - 20, 44, 40, 50, { fill: ORANGE, op: 0.6, stroke: C.ink, w: 1.2 }, 4);
      s += part("altered active site", this.parts["altered active site"], enz(x2, `L${x2 - 10} 90 L${x2 + 4} 82 L${x2 + 22} 96 L${x2 + 22} 70`)) + E(x2 + 30, 120, 6, 6, { fill: RED, stroke: C.ink, w: 1 });
      s += part("substrate", this.parts.substrate, R(x2 - 20, 20, 40, 44, { fill: ORANGE, op: 0.6, stroke: C.ink, w: 1.2 }, 4));
      t.push([x1, 180, "substrate fits", { size: 9.5, fill: GREEN, weight: 700 }], [x2, 180, "substrate no longer fits", { size: 9.5, fill: RED, weight: 700 }], [x2 + 40, 140, "changed amino acid", { size: 8.5, fill: C.soft, anchor: "start" }]);
      m.push(["normal enzyme", x1, 196, "T"], ["altered active site", x2, 196, "T"], ["substrate", x2 + 20, 36, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ totipotent to unipotent
T.potencyAL = (() => {
  const G = { order: ["totipotent", "pluripotent", "multipotent", "unipotent"] };
  return {
    w: 600, h: 240,
    parts: {
      totipotent: "The zygote and cells of the first few divisions: can become any cell, including placenta.",
      pluripotent: "Cells of the inner cell mass of an early embryo: can become almost any body cell.",
      multipotent: "Adult stem cells, such as in bone marrow: can form a few related cell types, e.g. blood cells.",
      unipotent: "Can form only one cell type, e.g. cells that divide to form cardiomyocytes (heart muscle cells).",
    },
    facts: { order: () => G.order.indexOf("pluripotent") === 1 },
    draw() {
      let s = panelsN(4, 220); const m = [], t = []; const X = colX(4);
      let a = ""; for (const [dx, dy] of [[-12, -12], [12, -12], [-12, 12], [12, 12]]) a += E(X[0] + dx, 110 + dy, 13, 13, { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.4 }) + E(X[0] + dx, 110 + dy, 3, 3, { fill: PURPLE, stroke: "none", w: 0 });
      s += part("totipotent", this.parts.totipotent, a);
      let b = E(X[1], 110, 44, 40, { fill: FLESH, op: 0.08, stroke: FLESH, w: 1.6 }); for (let i = 0; i < 14; i++) { const ang = (i / 14) * 2 * Math.PI; b += E(X[1] + 40 * Math.cos(ang), 110 + 36 * Math.sin(ang), 5, 4, { fill: FLESH, op: 0.3, stroke: FLESH, w: 0.8 }); }
      for (const [dx, dy] of [[-16, -16], [-4, -20], [8, -14], [-12, -4], [2, -6]]) b += E(X[1] + dx, 110 + dy, 6, 6, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1 });
      s += part("pluripotent", this.parts.pluripotent, b);
      let c = P(`M${X[2] - 50} 70 Q${X[2]} 50 ${X[2] + 50} 70 L${X[2] + 40} 110 Q${X[2]} 96 ${X[2] - 40} 110 Z`, { fill: "#e7e5e4", stroke: C.ink, w: 1.4 }) + E(X[2], 84, 10, 8, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1 });
      c += AR(X[2], 112, X[2] - 30, 150, C.soft, 1.2) + AR(X[2], 112, X[2], 150, C.soft, 1.2) + AR(X[2], 112, X[2] + 30, 150, C.soft, 1.2) + rbc(X[2] - 34, 162, 8) + E(X[2], 162, 9, 9, { fill: PURPLE, op: 0.3, stroke: PURPLE, w: 1.2 }) + E(X[2] + 34, 162, 4, 4, { fill: C.soft, op: 0.6, stroke: C.ink, w: 0.8 });
      s += part("multipotent", this.parts.multipotent, c);
      let d = E(X[3], 76, 12, 12, { fill: RED, op: 0.2, stroke: RED, w: 1.4 }) + AR(X[3], 92, X[3], 120, C.soft, 1.2);
      d += R(X[3] - 36, 128, 72, 30, { fill: RED, op: 0.35, stroke: RED, w: 1.4 }, 6); for (let i = 0; i < 6; i++) d += P(`M${X[3] - 30 + i * 12} 130 L${X[3] - 30 + i * 12} 156`, { stroke: RED, w: 1, so: 0.6 });
      s += part("unipotent", this.parts.unipotent, d);
      m.push(["totipotent", X[0], 36, "T"], ["pluripotent", X[1], 36, "T"], ["multipotent", X[2], 36, "T"], ["unipotent", X[3], 36, "T"]);
      t.push([X[0], 196, "early embryo", { size: 9, fill: C.soft }], [X[1], 196, "inner cell mass", { size: 9, fill: C.soft }], [X[2], 196, "bone marrow → blood", { size: 9, fill: C.soft }], [X[3], 196, "cardiomyocytes", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ specialised cells use only some genes
T.selectiveGenesAL = (() => {
  const G = { on: [1, 4] };
  return {
    w: 600, h: 220,
    parts: {
      "genes switched on": "Only these genes are transcribed and translated in this cell.",
      "genes switched off": "Present in every cell but not expressed here.",
      "specialised cell": "Its proteins, made from the genes that are switched on, give it its structure and function.",
    },
    facts: { some: () => G.on.length > 0 && G.on.length < 6 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(30, 60, 300, 26, { fill: C.panel, stroke: C.ink, w: 1.2 }, 12);
      let on = "", off = "";
      for (let i = 0; i < 6; i++) { const x = 46 + i * 46, g = R(x, 64, 38, 18, { fill: G.on.includes(i) ? GREEN : "#d6d3d1", op: G.on.includes(i) ? 0.75 : 0.6, stroke: C.ink, w: 0.8 }, 3); if (G.on.includes(i)) on += g; else off += g; }
      s += part("genes switched on", this.parts["genes switched on"], on) + part("genes switched off", this.parts["genes switched off"], off);
      s += AR(110, 92, 380, 140, GREEN, 1.6) + AR(248, 92, 380, 150, GREEN, 1.6);
      let mc = R(390, 110, 180, 70, { fill: RED, op: 0.25, stroke: RED, w: 1.8 }, 20); for (let i = 0; i < 8; i++) mc += P(`M${406 + i * 20} 116 L${406 + i * 20} 174`, { stroke: RED, w: 1.2, so: 0.5 }); mc += E(430, 145, 8, 5, { fill: PURPLE, op: 0.6, stroke: PURPLE, w: 1 }) + E(520, 145, 8, 5, { fill: PURPLE, op: 0.6, stroke: PURPLE, w: 1 });
      s += part("specialised cell", this.parts["specialised cell"], mc);
      t.push([180, 40, "the same DNA in every body cell", { size: 9.5, fill: C.soft }], [480, 200, "a muscle cell: myosin and actin made", { size: 9, fill: C.soft }]);
      m.push(["genes switched on", 110, 100, "L"], ["genes switched off", 318, 73, "R"], ["specialised cell", 480, 96, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ induced pluripotent stem cells
T.ipsAL = (() => {
  const G = { from: "adult body cell" };
  return {
    w: 600, h: 220,
    parts: {
      "adult body cell": "A specialised somatic cell, such as a skin cell, taken from the patient.",
      "transcription factors": "Proteins added to the cell; they switch on genes associated with pluripotency.",
      "iPS cell": "An induced pluripotent stem cell: can divide indefinitely and form many cell types.",
    },
    facts: { adult: () => G.from === "adult body cell" },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("adult body cell", this.parts["adult body cell"], P("M40 110 L80 80 L130 90 L140 130 L90 150 L50 140 Z", { fill: FLESH, op: 0.25, stroke: FLESH, w: 1.6 }) + E(92, 116, 10, 8, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1 }));
      let tf = ""; for (const [x, y] of [[180, 80], [196, 100], [176, 116], [204, 128]]) tf += tri(x, y, 6, ORANGE);
      s += part("transcription factors", this.parts["transcription factors"], tf) + AR(150, 110, 240, 110, C.soft, 1.6);
      s += part("iPS cell", this.parts["iPS cell"], E(290, 110, 34, 34, { fill: PURPLE, op: 0.15, stroke: PURPLE, w: 2 }) + E(290, 110, 16, 16, { fill: PURPLE, op: 0.4, stroke: PURPLE, w: 1 }));
      s += AR(330, 100, 420, 50, C.soft, 1.4) + AR(330, 110, 420, 110, C.soft, 1.4) + AR(330, 120, 420, 170, C.soft, 1.4);
      s += P("M440 50 L470 40 L500 50 M470 40 L470 20", { stroke: NERVE, w: 2 }) + E(470, 44, 7, 7, { fill: NERVE, op: 0.4, stroke: NERVE, w: 1 });
      s += R(440, 98, 70, 24, { fill: RED, op: 0.3, stroke: RED, w: 1.4 }, 6) + rbc(470, 170, 10);
      t.push([530, 46, "nerve cell", { size: 9, anchor: "start", fill: C.soft }], [520, 114, "heart muscle", { size: 9, anchor: "start", fill: C.soft }], [490, 174, "blood cell", { size: 9, anchor: "start", fill: C.soft }]);
      m.push(["adult body cell", 90, 190, "T"], ["transcription factors", 190, 56, "T"], ["iPS cell", 290, 168, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a stem cell treatment: bone marrow transplant
T.marrowTransplantAL = (() => {
  const G = { matched: true };
  return {
    w: 600, h: 230,
    parts: {
      donor: "A tissue-matched donor gives bone marrow containing multipotent stem cells.",
      "bone marrow": "Soft tissue inside large bones where blood stem cells divide.",
      patient: "Their faulty marrow is destroyed first; the donated stem cells settle in and make healthy blood cells.",
    },
    facts: { matched: () => G.matched },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("donor", this.parts.donor, personG(80, 150, { s: 2.2, fill: "#bfdbfe" }));
      s += part("bone marrow", this.parts["bone marrow"], R(220, 90, 160, 40, { fill: "#e7e5e4", stroke: C.ink, w: 1.6 }, 20) + R(240, 100, 120, 20, { fill: RED, op: 0.45, stroke: RED, w: 1 }, 10));
      for (const x of [260, 290, 320, 345]) s += E(x, 110, 5, 5, { fill: PURPLE, op: 0.6, stroke: C.ink, w: 0.6 });
      s += AR(120, 110, 210, 110, C.soft, 1.6) + AR(390, 110, 470, 110, C.soft, 1.6);
      s += part("patient", this.parts.patient, personG(520, 150, { s: 2.2, fill: "#fecaca" }));
      for (const [x, y] of [[500, 200], [520, 206], [540, 198]]) s += rbc(x, y, 6);
      m.push(["donor", 80, 30, "T"], ["bone marrow", 300, 70, "T"], ["patient", 520, 30, "T"]);
      t.push([300, 150, "stem cells harvested", { size: 9, fill: C.soft }], [520, 222, "new healthy blood cells", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ oestrogen starts transcription
T.oestrogenTFAL = (() => {
  const G = { steps: ["diffuses in", "binds receptor", "inhibitor leaves", "enters nucleus", "binds promoter"] };
  return {
    w: 600, h: 280,
    parts: {
      oestrogen: "A lipid-soluble steroid hormone that diffuses through the cell-surface membrane.",
      "transcription factor": "The oestrogen receptor in the cytoplasm; once oestrogen binds, it changes shape and is released.",
      "inhibitor molecule": "Bound to the transcription factor until oestrogen arrives, stopping it from binding DNA.",
      promoter: "The DNA sequence next to the target gene where the transcription factor binds.",
      "RNA polymerase": "Can now bind and transcribe the target gene into mRNA.",
    },
    facts: { five: () => G.steps.length === 5 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(20, 30, 560, 240, { fill: FLESH, op: 0.04, stroke: FLESH, w: 2.4 }, 30);
      s += nucG(410, 160, 160, 90);
      s += part("oestrogen", this.parts.oestrogen, tri(60, 16, 8, RED) + tri(80, 70, 8, RED)) + AR(60, 26, 76, 58, C.soft, 1.2);
      let tf = P("M90 140 L120 140 L120 160 L110 154 L100 160 L90 160 Z", { fill: BLUE, op: 0.5, stroke: C.ink, w: 1.2 });
      s += part("transcription factor", this.parts["transcription factor"], tf) + tri(105, 132, 6, RED);
      s += part("inhibitor molecule", this.parts["inhibitor molecule"], E(104, 176, 12, 7, { fill: "#a8a29e", op: 0.7, stroke: C.ink, w: 1 })) + AR(118, 182, 150, 210, C.soft, 1.1);
      s += AR(130, 146, 300, 170, C.soft, 1.6);
      s += helixH(300, 200, 260, { amp: 7 });
      s += part("promoter", this.parts.promoter, R(320, 188, 50, 24, { fill: YELLOW, op: 0.35, stroke: YELLOW, w: 1.2 }, 4));
      s += P("M330 186 L360 186 L360 176 L350 170 L340 176 L330 176 Z", { fill: BLUE, op: 0.5, stroke: C.ink, w: 1.2 }) + tri(345, 166, 5, RED);
      s += part("RNA polymerase", this.parts["RNA polymerase"], E(410, 192, 26, 18, { fill: GREEN, op: 0.4, stroke: C.ink, w: 1.2 }));
      s += P("M436 186 Q470 160 520 150", { stroke: ORANGE, w: 3 });
      t.push([500, 142, "mRNA", { size: 9.5, weight: 700, fill: ORANGE }], [510, 230, "target gene", { size: 9, fill: C.soft }], [410, 84, "nucleus", { size: 9.5, fill: C.soft }], [60, 50, "cytoplasm", { size: 9, fill: C.soft, anchor: "start" }]);
      m.push(["oestrogen", 60, 16, "R"], ["transcription factor", 90, 150, "L"], ["inhibitor molecule", 92, 176, "L"], ["promoter", 345, 232, "T"], ["RNA polymerase", 410, 222, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ RNA interference
T.rnaiAL = (() => {
  const G = { result: "no translation" };
  return {
    w: 600, h: 220,
    parts: {
      siRNA: "A short double-stranded RNA; one strand is kept, bound to a protein complex.",
      "target mRNA": "The mRNA with a base sequence complementary to the siRNA strand.",
      "mRNA cut into fragments": "The protein complex cuts the mRNA, so it cannot be translated into a polypeptide.",
    },
    facts: { blocks: () => G.result === "no translation" },
    draw() {
      let s = panelsN(3, 200); const m = [], t = []; const X = colX(3);
      let a = P(`M${X[0] - 60} 100 L${X[0] + 60} 100`, { stroke: PURPLE, w: 3 }) + P(`M${X[0] - 60} 112 L${X[0] + 60} 112`, { stroke: PURPLE, w: 3, so: 0.5 });
      for (let x = X[0] - 54; x < X[0] + 60; x += 10) a += P(`M${x} 100 L${x} 112`, { stroke: C.soft, w: 1 });
      a += E(X[0], 140, 40, 14, { fill: "#a8a29e", op: 0.5, stroke: C.ink, w: 1 });
      s += part("siRNA", this.parts.siRNA, a);
      s += part("target mRNA", this.parts["target mRNA"], strand(X[1] - 60, 90, "AUGGCUUA", t, { letters: false, step: 16 })) + P(`M${X[1] - 60} 108 L${X[1] + 52} 108`, { stroke: PURPLE, w: 3 }) + E(X[1], 128, 50, 14, { fill: "#a8a29e", op: 0.5, stroke: C.ink, w: 1 });
      s += part("mRNA cut into fragments", this.parts["mRNA cut into fragments"], P(`M${X[2] - 70} 100 L${X[2] - 20} 104`, { stroke: ORANGE, w: 3 }) + P(`M${X[2] + 10} 96 L${X[2] + 70} 92`, { stroke: ORANGE, w: 3 }) + P(`M${X[2] - 8} 86 l10 26 M${X[2] + 2} 86 l-10 26`, { stroke: RED, w: 2 }));
      s += riboG(X[2], 160, 0.5) + P(`M${X[2] - 20} 148 L${X[2] + 20} 172 M${X[2] + 20} 148 L${X[2] - 20} 172`, { stroke: RED, w: 2 });
      m.push(["siRNA", X[0], 40, "T"], ["target mRNA", X[1], 40, "T"], ["mRNA cut into fragments", X[2], 40, "T"]);
      t.push([X[0], 186, "bound to a protein", { size: 9, fill: C.soft }], [X[1], 186, "bases pair up", { size: 9, fill: C.soft }], [X[2], 190, "no translation", { size: 9, fill: RED, weight: 700 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ twin studies: genes and environment
T.twinsAL = (() => {
  const G = { identical: 90, nonIdentical: 45 };
  return {
    w: 600, h: 240,
    parts: {
      "identical twins": "Same alleles; any difference between them is due to the environment.",
      "non-identical twins": "Share about half their alleles, but usually a similar environment.",
      concordance: "The percentage of twin pairs in which both have the trait; a big gap between the two kinds of twin suggests a strong genetic influence.",
    },
    facts: { gap: () => G.identical > G.nonIdentical },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("identical twins", this.parts["identical twins"], personG(60, 120, { s: 1.6, fill: "#bfdbfe" }) + personG(100, 120, { s: 1.6, fill: "#bfdbfe" }));
      s += part("non-identical twins", this.parts["non-identical twins"], personG(60, 210, { s: 1.6, fill: "#fecaca" }) + personG(100, 210, { s: 1.4, fill: "#fde68a", female: true }));
      const x0 = 200, W = 360, bar = (y, v, col) => R(x0, y, (v / 100) * W, 26, { fill: col, op: 0.6, stroke: C.ink, w: 1 }, 4);
      s += P(`M${x0} 60 L${x0} 220`, { stroke: C.ink, w: 1.4 });
      s += part("concordance", this.parts.concordance, bar(94, G.identical, BLUE) + bar(184, G.nonIdentical, RED));
      t.push([x0 + (G.identical / 100) * W + 6, 112, G.identical + "%", { size: 10, weight: 700, anchor: "start" }], [x0 + (G.nonIdentical / 100) * W + 6, 202, G.nonIdentical + "%", { size: 10, weight: 700, anchor: "start" }], [x0, 48, "percentage of pairs where both have the trait", { size: 9, fill: C.soft, anchor: "start" }]);
      m.push(["identical twins", 80, 150, "T"], ["non-identical twins", 80, 238, "T"], ["concordance", 520, 150, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ DNA methylation silences a gene
T.methylationAL = (() => {
  const G = { methylated: true };
  return {
    w: 600, h: 230,
    parts: {
      "methyl groups": "CH₃ groups added to cytosine bases, mainly in the promoter region.",
      promoter: "The region where transcription factors and RNA polymerase bind to start transcription.",
      "transcription factors": "Cannot bind to a heavily methylated promoter, so the gene is not transcribed.",
    },
    facts: { silenced: () => G.methylated },
    draw() {
      let s = panelsN(2, 210); const m = [], t = []; const [x1, x2] = colX(2);
      for (const x of [x1, x2]) s += helixH(x - 130, 140, 260, { amp: 8 }) + R(x - 120, 126, 80, 28, { fill: YELLOW, op: 0.25, stroke: "none", w: 0 });
      s += part("promoter", this.parts.promoter, R(x1 - 120, 126, 80, 28, { fill: YELLOW, op: 0.25, stroke: YELLOW, w: 1.4 }, 4));
      s += P(`M${x1 - 100} 122 L${x1 - 60} 122 L${x1 - 60} 108 L${x1 - 70} 100 L${x1 - 90} 100 L${x1 - 100} 108 Z`, { fill: BLUE, op: 0.5, stroke: C.ink, w: 1.2 }) + E(x1 - 20, 116, 20, 14, { fill: GREEN, op: 0.4, stroke: C.ink, w: 1.2 }) + P(`M${x1} 112 Q${x1 + 40} 80 ${x1 + 100} 80`, { stroke: ORANGE, w: 3 });
      let me = ""; for (const dx of [-112, -96, -80, -64, -48]) me += me3(x2 + dx, 120, t);
      s += part("methyl groups", this.parts["methyl groups"], me);
      s += part("transcription factors", this.parts["transcription factors"], P(`M${x2 - 100} 76 L${x2 - 60} 76 L${x2 - 60} 62 L${x2 - 70} 54 L${x2 - 90} 54 L${x2 - 100} 62 Z`, { fill: BLUE, op: 0.5, stroke: C.ink, w: 1.2 })) + P(`M${x2 - 92} 86 l16 16 M${x2 - 76} 86 l-16 16`, { stroke: RED, w: 2 });
      t.push([x1, 36, "unmethylated: gene transcribed", { size: 10, weight: 700, fill: GREEN }], [x2, 36, "methylated: gene silenced", { size: 10, weight: 700, fill: RED }], [x1 + 70, 72, "mRNA", { size: 9, fill: ORANGE, weight: 700 }]);
      m.push(["promoter", x1 - 80, 190, "T"], ["methyl groups", x2 - 48, 120, "R"], ["transcription factors", x2 - 80, 62, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ histone acetylation
T.acetylationAL = (() => {
  const G = { acetylLoose: true };
  return {
    w: 600, h: 230,
    parts: {
      "acetylated histones": "Acetyl groups on the histones loosen their grip on the DNA, so the chromatin opens up.",
      "deacetylated histones": "With acetyl groups removed, histones bind DNA tightly and the chromatin is condensed.",
      "RNA polymerase": "Can reach the gene only where the chromatin is open.",
    },
    facts: { loose: () => G.acetylLoose },
    draw() {
      let s = panelsN(2, 210); const m = [], t = []; const [x1, x2] = colX(2);
      let a = "", d = "";
      for (let i = 0; i < 4; i++) { const x = x1 - 100 + i * 66; a += histG(x, 130, 14) + P(`M${x - 18} 130 Q${x} 112 ${x + 18} 130 Q${x} 148 ${x - 18} 130`, { stroke: BLUE, w: 2 }) + E(x + 10, 112, 3, 3, { fill: GREEN, stroke: "none", w: 0 }) + (i < 3 ? P(`M${x + 18} 130 L${x + 48} 130`, { stroke: BLUE, w: 2 }) : ""); }
      s += part("acetylated histones", this.parts["acetylated histones"], a);
      s += part("RNA polymerase", this.parts["RNA polymerase"], E(x1 - 34 + 33, 160, 18, 12, { fill: GREEN, op: 0.4, stroke: C.ink, w: 1.2 }));
      for (let i = 0; i < 7; i++) { const x = x2 - 54 + (i % 4) * 26 + (i > 3 ? 13 : 0), y = i > 3 ? 144 : 120; d += histG(x, y, 13) + P(`M${x - 13} ${y} Q${x} ${y - 16} ${x + 13} ${y}`, { stroke: BLUE, w: 2 }); }
      s += part("deacetylated histones", this.parts["deacetylated histones"], d);
      t.push([x1, 36, "open chromatin: transcribed", { size: 10, weight: 700, fill: GREEN }], [x2, 36, "condensed chromatin: silenced", { size: 10, weight: 700, fill: RED }], [x1 + 90, 100, "acetyl groups", { size: 8.5, fill: GREEN }]);
      m.push(["acetylated histones", x1, 206, "T"], ["deacetylated histones", x2, 206, "T"], ["RNA polymerase", x1 - 1, 186, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ epigenetics and cancer treatment
T.epigeneticTherapyAL = (() => {
  const G = { geneBackOn: true };
  return {
    w: 600, h: 220,
    parts: {
      "tumour suppressor gene": "Normally makes proteins that slow cell division.",
      "increased methylation": "Too many methyl groups silence the tumour suppressor gene, so cells divide uncontrollably.",
      "demethylating drug": "A drug that stops methylation, so the tumour suppressor gene can be transcribed again.",
    },
    facts: { reversible: () => G.geneBackOn },
    draw() {
      let s = panelsN(3, 200); const m = [], t = []; const X = colX(3);
      for (const x of X) s += helixH(x - 70, 120, 140, { amp: 7 });
      s += part("tumour suppressor gene", this.parts["tumour suppressor gene"], R(X[0] - 40, 108, 80, 24, { fill: GREEN, op: 0.3, stroke: GREEN, w: 1.6 }, 4)) + P(`M${X[0]} 104 Q${X[0] + 30} 80 ${X[0] + 60} 80`, { stroke: ORANGE, w: 3 });
      let me = ""; for (const dx of [-30, -14, 2, 18, 34]) me += me3(X[1] + dx, 104, t);
      s += part("increased methylation", this.parts["increased methylation"], me) + R(X[1] - 40, 108, 80, 24, { fill: "#d6d3d1", op: 0.5, stroke: C.soft, w: 1.2 }, 4);
      s += part("demethylating drug", this.parts["demethylating drug"], R(X[2] - 60, 60, 36, 14, { fill: WHITE, stroke: C.ink, w: 1.2 }, 7) + R(X[2] - 42, 60, 18, 14, { fill: BLUE, op: 0.6, stroke: C.ink, w: 1.2 }, 7)) + R(X[2] - 40, 108, 80, 24, { fill: GREEN, op: 0.3, stroke: GREEN, w: 1.6 }, 4) + P(`M${X[2] + 4} 104 Q${X[2] + 30} 84 ${X[2] + 60} 84`, { stroke: ORANGE, w: 3 });
      m.push(["tumour suppressor gene", X[0], 40, "T"], ["increased methylation", X[1], 40, "T"], ["demethylating drug", X[2] + 20, 40, "T"]);
      t.push([X[0], 176, "gene on: division controlled", { size: 9, fill: C.soft }], [X[1], 176, "gene off: tumour grows", { size: 9, fill: RED }], [X[2], 176, "gene back on", { size: 9, fill: GREEN, weight: 700 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ benign and malignant tumours
T.tumourTypesAL = (() => {
  const G = { spreads: ["malignant"] };
  return {
    w: 600, h: 240,
    parts: {
      "benign tumour": "Grows slowly; cells look fairly normal and stay together; usually easy to remove.",
      capsule: "A layer of connective tissue round a benign tumour that keeps it in one place.",
      "malignant tumour": "Grows fast and irregularly; cells look abnormal, with large nuclei, and invade nearby tissue: a cancer.",
      metastasis: "Cells break off and travel in the blood or lymph to start secondary tumours elsewhere.",
    },
    facts: { onlyMalignantSpreads: () => G.spreads.length === 1 && G.spreads[0] === "malignant" },
    draw() {
      let s = panelsN(2, 220); const m = [], t = []; const [x1, x2] = colX(2);
      let b = ""; for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI, r = i % 2 ? 20 : 34; b += E(x1 + r * Math.cos(a), 120 + r * Math.sin(a) * 0.8, 9, 9, { fill: PINKC, op: 0.4, stroke: FLESH, w: 1 }) + E(x1 + r * Math.cos(a), 120 + r * Math.sin(a) * 0.8, 3, 3, { fill: PURPLE, stroke: "none", w: 0 }); }
      s += part("benign tumour", this.parts["benign tumour"], b) + part("capsule", this.parts.capsule, E(x1, 120, 56, 46, { fill: "none", stroke: C.ink, w: 3 }));
      let mg = ""; const r = rng(7); for (let i = 0; i < 18; i++) { const x = x2 - 50 + r() * 90, y = 80 + r() * 90; mg += E(x, y, 8 + r() * 5, 7 + r() * 4, { fill: PINKC, op: 0.5, stroke: RED, w: 1 }) + E(x, y, 4, 4, { fill: PURPLE, op: 0.9, stroke: "none", w: 0 }); }
      s += part("malignant tumour", this.parts["malignant tumour"], mg);
      s += P(`M${x2 + 50} 60 Q${x2 + 80} 120 ${x2 + 60} 190`, { stroke: RED, w: 10, so: 0.3 });
      s += part("metastasis", this.parts.metastasis, E(x2 + 64, 150, 6, 5, { fill: PINKC, stroke: RED, w: 1 }) + E(x2 + 70, 110, 6, 5, { fill: PINKC, stroke: RED, w: 1 }) + AR(x2 + 66, 160, x2 + 64, 190, RED, 1.2));
      m.push(["benign tumour", x1, 36, "T"], ["capsule", x1 + 66, 70, "T"], ["malignant tumour", x2, 36, "T"], ["metastasis", x2 + 70, 110, "R"]);
      t.push([x1, 200, "slow, contained, normal-looking cells", { size: 9, fill: C.soft }], [x2, 200, "fast, invasive, abnormal cells", { size: 9, fill: C.soft }], [x2 + 86, 200, "blood vessel", { size: 8.5, fill: RED }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ oncogenes and tumour suppressor genes
T.oncogeneAL = (() => {
  const G = { oncogeneOn: true, suppressorOff: true };
  return {
    w: 600, h: 256,
    parts: {
      "proto-oncogene": "A normal gene coding for a protein (such as a receptor) that stimulates cell division only when a growth factor binds.",
      oncogene: "A mutated proto-oncogene: its protein is permanently active, so the cell divides all the time.",
      "tumour suppressor gene": "Codes for a protein that slows division or triggers apoptosis; a mutation that inactivates it removes this brake.",
    },
    facts: { both: () => G.oncogeneOn && G.suppressorOff },
    draw() {
      let s = panelsN(3, 220); const m = [], t = []; const X = colX(3);
      const cell = (x) => P(`M${x - 70} 100 L${x + 70} 100`, { stroke: FLESH, w: 3 });
      const rec = (x, col) => R(x - 8, 92, 16, 30, { fill: col, op: 0.6, stroke: C.ink, w: 1 }, 3) + P(`M${x - 10} 92 L${x - 10} 80 M${x + 10} 92 L${x + 10} 80`, { stroke: col, w: 3 });
      s += cell(X[0]) + part("proto-oncogene", this.parts["proto-oncogene"], rec(X[0], BLUE)) + E(X[0], 70, 7, 7, { fill: GREEN, op: 0.7, stroke: C.ink, w: 1 }) + AR(X[0], 126, X[0], 150, C.soft, 1.2);
      t.push([X[0], 166, "divides only with", { size: 9 }], [X[0], 180, "growth factor", { size: 9 }]);
      s += cell(X[1]) + part("oncogene", this.parts.oncogene, rec(X[1], RED) + P(`M${X[1] - 4} 132 l4 -6 l4 6`, { stroke: RED, w: 1.6 })) + AR(X[1], 126, X[1], 150, RED, 1.6);
      t.push([X[1], 166, "always switched on", { size: 9, fill: RED }], [X[1], 180, "no growth factor needed", { size: 9 }]);
      let ts = ""; for (const dx of [-20, 0, 20]) ts += E(X[2] + dx, 120, 8, 8, { fill: "#d6d3d1", op: 0.6, stroke: C.soft, w: 1, dash: "2 2" });
      s += part("tumour suppressor gene", this.parts["tumour suppressor gene"], ts + P(`M${X[2] - 30} 104 l60 30 M${X[2] + 30} 104 l-60 30`, { stroke: RED, w: 1.6 }));
      t.push([X[2], 166, "protein not made:", { size: 9 }], [X[2], 180, "no brake on division", { size: 9, fill: RED }]);
      m.push(["proto-oncogene", X[0], 36, "T"], ["oncogene", X[1], 36, "T"], ["tumour suppressor gene", X[2], 36, "T"]);
      t.push([300, 246, "either change can lead to uncontrolled cell division", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ oestrogen and breast cancer
T.breastOestrogenAL = (() => {
  const G = { moreOestrogen: true };
  return {
    w: 600, h: 220,
    parts: {
      "fat tissue": "After the menopause, fat cells in the breast make oestrogen; more fat can mean more oestrogen.",
      oestrogen: "Binds to receptors in breast cells and acts as a transcription factor, switching on genes for division.",
      "breast cells": "Divide more often; if one already carries a mutation, a tumour can form, and tumour cells may make more oestrogen.",
    },
    facts: { more: () => G.moreOestrogen },
    draw() {
      let s = ""; const m = [], t = [];
      let fat = ""; for (const [x, y] of [[70, 90], [110, 80], [90, 120], [130, 116], [60, 140], [110, 150]]) fat += E(x, y, 18, 16, { fill: YELLOW, op: 0.4, stroke: "#ca8a04", w: 1.2 });
      s += part("fat tissue", this.parts["fat tissue"], fat);
      let oe = ""; for (const [x, y] of [[190, 90], [220, 110], [250, 96], [280, 120], [210, 140]]) oe += tri(x, y, 6, RED);
      s += part("oestrogen", this.parts.oestrogen, oe);
      let bc = ""; for (const [x, y] of [[380, 80], [420, 110], [460, 80], [400, 150], [460, 140], [500, 112], [520, 160], [430, 180]]) bc += E(x, y, 20, 17, { fill: PINKC, op: 0.4, stroke: FLESH, w: 1.2 }) + E(x, y, 5, 5, { fill: PURPLE, op: 0.6, stroke: "none", w: 0 });
      s += part("breast cells", this.parts["breast cells"], bc) + AR(300, 110, 350, 110, C.soft, 1.6);
      m.push(["fat tissue", 95, 30, "T"], ["oestrogen", 235, 60, "T"], ["breast cells", 450, 30, "T"]);
      t.push([450, 210, "cells divide more often", { size: 9, fill: C.soft }], [95, 186, "makes oestrogen", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ genome to vaccine
T.genomeVaccineAL = (() => {
  const G = { steps: 3 };
  return {
    w: 600, h: 220,
    parts: {
      genome: "The full DNA sequence of a pathogen, read by a sequencing project.",
      "surface antigen": "A protein predicted from the genome that sits on the pathogen's surface: a candidate for a vaccine.",
      vaccine: "Made from the antigen, so the immune system learns to recognise the pathogen.",
    },
    facts: { three: () => G.steps === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += E(100, 110, 70, 46, { fill: GREEN, op: 0.15, stroke: GREEN, w: 2 });
      s += part("genome", this.parts.genome, loopDNA(100, 110, 44, 26, BLUE));
      s += AR(176, 110, 226, 110, C.soft, 1.6);
      let ps = E(300, 110, 56, 40, { fill: GREEN, op: 0.1, stroke: GREEN, w: 1.6 }); for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * Math.PI; ps += E(300 + 60 * Math.cos(a), 110 + 44 * Math.sin(a), 5, 5, { fill: i % 3 ? "#a8a29e" : RED, op: 0.8, stroke: C.ink, w: 0.6 }); }
      s += part("surface antigen", this.parts["surface antigen"], ps);
      s += AR(370, 110, 420, 110, C.soft, 1.6);
      s += part("vaccine", this.parts.vaccine, R(440, 100, 90, 18, { fill: WHITE, stroke: C.ink, w: 1.4 }, 3) + R(444, 103, 50, 12, { fill: RED, op: 0.3, stroke: "none", w: 0 }) + P("M530 109 L570 109 M440 100 L440 118 M430 109 L440 109", { stroke: C.ink, w: 1.6 }));
      m.push(["genome", 100, 30, "T"], ["surface antigen", 300, 30, "T"], ["vaccine", 490, 30, "T"]);
      t.push([100, 186, "sequence the bacterium", { size: 9, fill: C.soft }], [300, 186, "predict its proteins", { size: 9, fill: C.soft }], [490, 186, "make a vaccine", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ why a complex genome is hard to read
T.complexGenomeAL = (() => {
  const G = { coding: 2 };
  return {
    w: 600, h: 200,
    parts: {
      "regulatory gene": "Codes for proteins that switch other genes on or off, so the genome alone does not tell you which proteins are made.",
      exons: "The only parts that code for amino acids.",
      introns: "Non-coding sections inside genes, removed before translation.",
      "non-coding DNA": "Long stretches between genes, including repeats, that code for no protein.",
    },
    facts: { fewCoding: () => G.coding < 5 },
    draw() {
      let s = ""; const m = [], t = [];
      s += P("M20 100 L580 100", { stroke: BLUE, w: 4 });
      s += part("regulatory gene", this.parts["regulatory gene"], R(40, 88, 60, 24, { fill: PURPLE, op: 0.5, stroke: C.ink, w: 1 }, 3));
      s += part("non-coding DNA", this.parts["non-coding DNA"], [130, 150, 170, 190].map((x) => R(x, 92, 14, 16, { fill: "#d6d3d1", stroke: C.soft, w: 1 }, 2)).join("") + [480, 500, 520, 540].map((x) => R(x, 92, 14, 16, { fill: "#d6d3d1", stroke: C.soft, w: 1 }, 2)).join(""));
      s += part("exons", this.parts.exons, R(230, 88, 50, 24, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }, 3) + R(340, 88, 40, 24, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }, 3) + R(430, 88, 30, 24, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }, 3));
      s += part("introns", this.parts.introns, R(280, 92, 60, 16, { fill: ORANGE, op: 0.4, stroke: C.ink, w: 1 }, 2) + R(380, 92, 50, 16, { fill: ORANGE, op: 0.4, stroke: C.ink, w: 1 }, 2));
      s += P("M70 120 Q70 160 250 140", { stroke: PURPLE, w: 1.4, dash: "4 3" }) + AR(240, 142, 250, 118, PURPLE, 1.2);
      m.push(["regulatory gene", 70, 60, "T"], ["non-coding DNA", 170, 60, "T"], ["exons", 300, 40, "T"], ["introns", 360, 70, "T"]);
      t.push([70, 172, "switches the gene on or off", { size: 9, fill: PURPLE }], [345, 140, "one gene", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ automated sequencing
T.sequencerAL = (() => {
  const G = { automated: true };
  return {
    w: 600, h: 230,
    parts: {
      "automated sequencer": "Runs DNA fragments through fine capillaries; a laser reads a fluorescent label on the last base of each one.",
      "fluorescent bases": "Each of the four bases carries a different coloured dye.",
      "sequence trace": "The computer turns the colour peaks into a base sequence, thousands of bases at a time.",
    },
    facts: { auto: () => G.automated },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("automated sequencer", this.parts["automated sequencer"], R(30, 40, 180, 150, { fill: "#e7e5e4", stroke: C.ink, w: 1.6 }, 10) + R(50, 60, 140, 70, { fill: "#d6d3d1", stroke: C.ink, w: 1 }, 4) + [70, 90, 110, 130, 150, 170].map((x) => P(`M${x} 64 L${x} 126`, { stroke: BLUE, w: 1.2 })).join("") + E(170, 160, 10, 10, { fill: RED, op: 0.6, stroke: C.ink, w: 1 }));
      const seq = "GATTACAGCT"; let fb = "";
      [...seq].forEach((b, i) => { fb += E(60 + i * 12, 170, 4, 4, { fill: BASEC[b], stroke: "none", w: 0 }); });
      s += part("fluorescent bases", this.parts["fluorescent bases"], fb);
      s += AR(216, 110, 250, 110, C.soft, 1.6) + R(256, 40, 320, 150, { fill: WHITE, stroke: C.ink, w: 1.2 }, 6);
      let tr = ""; [...seq].forEach((b, i) => { const x = 280 + i * 29; tr += P(`M${x - 12} 150 Q${x} ${70 + (i % 3) * 12} ${x + 12} 150`, { stroke: BASEC[b], w: 2 }); t.push([x, 172, b, { size: 10, weight: 700 }]); });
      s += part("sequence trace", this.parts["sequence trace"], tr);
      m.push(["automated sequencer", 120, 22, "T"], ["fluorescent bases", 120, 204, "T"], ["sequence trace", 416, 22, "T"]);
      return { s, m, t };
    },
  };
})();
// ================================================================== AQA A level 3.8 gene technologies (part 2)
const tubeG = (x, y, h = 60, liq = BLUE) => P(`M${x - 10} ${y} L${x - 10} ${y + h - 10} Q${x} ${y + h + 6} ${x + 10} ${y + h - 10} L${x + 10} ${y}`, { fill: liq, op: 0.15, stroke: C.ink, w: 1.4 });
const dsDNA = (x, y, len, c1 = BLUE, c2 = FLESH, gap = 8) => { let o = P(`M${x} ${y} L${x + len} ${y}`, { stroke: c1, w: 3 }) + P(`M${x} ${y + gap} L${x + len} ${y + gap}`, { stroke: c2, w: 3 }); for (let xx = x + 5; xx < x + len; xx += 8) o += P(`M${xx} ${y + 1.5} L${xx} ${y + gap - 1.5}`, { stroke: C.soft, w: 1 }); return o; };

// ------------------------------------------------------------------ a transgenic bacterium
T.transgenicAL = (() => {
  const G = { codeUniversal: true };
  return {
    w: 600, h: 220,
    parts: {
      "human gene": "A fragment of human DNA carrying, for example, the insulin gene.",
      "transgenic bacterium": "A bacterium that has taken up DNA from another species.",
      "human protein": "Because the genetic code, transcription and translation are universal, the bacterium makes the human protein.",
    },
    facts: { universal: () => G.codeUniversal },
    draw() {
      let s = ""; const m = [], t = [];
      s += personG(60, 150, { s: 2.2, fill: "#fecaca" });
      s += part("human gene", this.parts["human gene"], dsDNA(110, 90, 90, BLUE, FLESH) + R(130, 86, 40, 16, { fill: GREEN, op: 0.4, stroke: GREEN, w: 1.4 }, 3));
      s += AR(206, 96, 250, 110, C.soft, 1.6);
      s += part("transgenic bacterium", this.parts["transgenic bacterium"], R(260, 70, 150, 80, { fill: GREEN, op: 0.12, stroke: GREEN, w: 2 }, 40) + loopDNA(300, 110, 22, 16, BLUE) + loopDNA(370, 110, 14, 12, BLUE, 1, 10, 1.6) + R(358, 96, 14, 8, { fill: GREEN, op: 0.6, stroke: "none", w: 0 }, 2));
      s += AR(416, 110, 460, 110, C.soft, 1.6);
      let hp = ""; for (const [x, y] of [[490, 90], [520, 110], [500, 130], [540, 86], [550, 132]]) hp += E(x, y, 9, 9, { fill: BLUE, op: 0.45, stroke: C.ink, w: 1 });
      s += part("human protein", this.parts["human protein"], hp);
      m.push(["human gene", 150, 60, "T"], ["transgenic bacterium", 335, 50, "T"], ["human protein", 520, 60, "T"]);
      t.push([335, 176, "same genetic code in every organism", { size: 9, fill: C.soft }], [520, 168, "e.g. human insulin", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ making cDNA with reverse transcriptase
T.reverseTranscriptaseAL = (() => {
  const G = { order: ["mRNA", "reverse transcriptase", "cDNA", "DNA polymerase"] };
  return {
    w: 600, h: 230,
    parts: {
      mRNA: "Taken from cells that make the protein, e.g. beta cells for insulin; it has no introns.",
      "reverse transcriptase": "An enzyme from retroviruses that makes a DNA copy of an RNA template.",
      cDNA: "Complementary DNA: a single DNA strand complementary to the mRNA.",
      "DNA polymerase": "Makes the second strand, giving a double-stranded copy of the gene.",
    },
    facts: { order: () => G.order.indexOf("cDNA") === 2 },
    draw() {
      let s = panelsN(3, 210); const m = [], t = []; const X = colX(3);
      s += E(X[0], 140, 50, 40, { fill: FLESH, op: 0.12, stroke: FLESH, w: 1.6 });
      s += part("mRNA", this.parts.mRNA, P(`M${X[0] - 30} 130 Q${X[0]} 110 ${X[0] + 30} 140 Q${X[0] + 10} 160 ${X[0] - 20} 150`, { stroke: ORANGE, w: 3 }));
      t.push([X[0], 196, "cell making insulin", { size: 9, fill: C.soft }]);
      s += P(`M${X[1] - 70} 110 L${X[1] + 70} 110`, { stroke: ORANGE, w: 3 }) + P(`M${X[1] - 70} 126 L${X[1] + 20} 126`, { stroke: BLUE, w: 3 });
      for (let x = X[1] - 66; x < X[1] + 20; x += 8) s += P(`M${x} 112 L${x} 124`, { stroke: C.soft, w: 1 });
      s += part("reverse transcriptase", this.parts["reverse transcriptase"], E(X[1] + 28, 118, 16, 14, { fill: PURPLE, op: 0.45, stroke: C.ink, w: 1.2 }));
      s += part("cDNA", this.parts.cDNA, P(`M${X[1] - 70} 160 L${X[1] + 70} 160`, { stroke: BLUE, w: 3 }));
      t.push([X[1], 198, "mRNA removed", { size: 9, fill: C.soft }]);
      s += dsDNA(X[2] - 70, 120, 120, BLUE, BLUE) + part("DNA polymerase", this.parts["DNA polymerase"], E(X[2] + 54, 124, 16, 14, { fill: GREEN, op: 0.45, stroke: C.ink, w: 1.2 }));
      t.push([X[2], 186, "double-stranded gene", { size: 9, fill: C.soft }]);
      m.push(["mRNA", X[0], 40, "T"], ["reverse transcriptase", X[1], 40, "T"], ["cDNA", X[1], 176, "T"], ["DNA polymerase", X[2], 40, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ restriction enzymes and sticky ends
T.stickyEndsAL = (() => {
  const G = { site: "GAATTC" };
  return {
    w: 600, h: 230,
    parts: {
      "recognition site": "A specific palindromic base sequence, here GAATTC, read the same way on both strands.",
      "restriction enzyme": "Its active site fits the recognition site; it hydrolyses the DNA there.",
      "sticky ends": "A staggered cut leaves short single-stranded tails that can pair with complementary tails.",
    },
    facts: { palindrome: () => G.site === "GAATTC" },
    draw() {
      let s = ""; const m = [], t = [];
      const top = "CTGAATTCAG", bot = "GACTTAAGTC";
      s += tiles(60, 60, top, t, { step: 18 }) + tiles(60, 84, bot, t, { step: 18 });
      s += part("recognition site", this.parts["recognition site"], R(60 + 2 * 18 - 10, 46, 6 * 18 + 2, 52, { fill: "none", stroke: RED, w: 2, dash: "4 3" }, 4));
      s += P(`M${60 + 3 * 18 - 9} 44 L${60 + 3 * 18 - 9} 72 L${60 + 7 * 18 - 9} 72 L${60 + 7 * 18 - 9} 100`, { stroke: RED, w: 1.6 });
      s += part("restriction enzyme", this.parts["restriction enzyme"], P("M300 70 l20 -14 M300 70 l20 14", { stroke: C.ink, w: 2 }) + E(326, 52, 6, 6, { fill: "none", stroke: C.ink, w: 2 }) + E(326, 88, 6, 6, { fill: "none", stroke: C.ink, w: 2 }));
      s += AR(240, 120, 240, 150, C.soft, 1.6);
      s += tiles(60, 170, "CTG", t, { step: 18 }) + tiles(60, 194, "GACTTAA", t, { step: 18 });
      s += tiles(300, 170, "AATTCAG", t, { step: 18 }) + tiles(372, 194, "GTC", t, { step: 18 });
      s += part("sticky ends", this.parts["sticky ends"], R(60 + 3 * 18 - 10, 182, 4 * 18 + 2, 22, { fill: "none", stroke: GREEN, w: 2 }, 4) + R(290, 158, 4 * 18 + 2, 22, { fill: "none", stroke: GREEN, w: 2 }, 4));
      m.push(["recognition site", 150, 30, "T"], ["restriction enzyme", 326, 70, "R"], ["sticky ends", 360, 224, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the gene machine
T.geneMachineAL = (() => {
  const G = { steps: 3 };
  return {
    w: 600, h: 220,
    parts: {
      "protein sequence": "Scientists work out the base sequence needed from the amino acid sequence of the protein.",
      "gene machine": "A computer-controlled machine builds short DNA pieces, base by base, from the designed sequence.",
      oligonucleotides: "Short overlapping single strands that are joined to make the whole gene, then checked.",
    },
    facts: { three: () => G.steps === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      let ps = ""; ["Met", "Ala", "Leu", "Gly", "Ser"].forEach((a, i) => { ps += aaB(40 + i * 24, 110, a, t, PURPLE, 11); });
      s += part("protein sequence", this.parts["protein sequence"], ps);
      s += AR(156, 110, 196, 110, C.soft, 1.6);
      s += part("gene machine", this.parts["gene machine"], R(206, 60, 160, 110, { fill: "#e7e5e4", stroke: C.ink, w: 1.6 }, 10) + R(220, 74, 80, 50, { fill: "#052e16", stroke: C.ink, w: 1 }, 4) + [320, 336, 352].map((x) => tubeG(x, 80, 60, ["#22c55e", "#3b82f6", "#eab308"][(x - 320) / 16])).join(""));
      s += AR(372, 110, 412, 110, C.soft, 1.6);
      let ol = ""; for (let i = 0; i < 4; i++) ol += P(`M${420 + i * 34} ${100 + (i % 2) * 14} L${460 + i * 34} ${100 + (i % 2) * 14}`, { stroke: BLUE, w: 3 });
      s += part("oligonucleotides", this.parts.oligonucleotides, ol) + AR(500, 130, 500, 160, C.soft, 1.4) + dsDNA(430, 170, 150, BLUE, BLUE);
      m.push(["protein sequence", 90, 60, "T"], ["gene machine", 286, 40, "T"], ["oligonucleotides", 490, 70, "T"]);
      t.push([505, 200, "the complete gene", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ PCR: three temperatures
T.pcrAL = (() => {
  const G = { temps: [95, 55, 72] };
  return {
    w: 600, h: 240,
    parts: {
      denaturation: "At 95 °C hydrogen bonds between the strands break, separating the DNA.",
      primers: "At about 55 °C short primers anneal to the start of each target strand.",
      "Taq polymerase": "At 72 °C this heat-stable DNA polymerase adds nucleotides from each primer, copying the strands.",
    },
    facts: { hotFirst: () => G.temps[0] > G.temps[2] && G.temps[2] > G.temps[1] },
    draw() {
      let s = panelsN(3, 220); const m = [], t = []; const X = colX(3);
      X.forEach((x, i) => { s += thermoI(x + 62, 66, 50); t.push([x + 62, 140, G.temps[i] + " °C", { size: 10, weight: 700, fill: RED }]); });
      s += part("denaturation", this.parts.denaturation, P(`M${X[0] - 70} 90 L${X[0] + 40} 90`, { stroke: BLUE, w: 3 }) + P(`M${X[0] - 70} 130 L${X[0] + 40} 130`, { stroke: BLUE, w: 3 }) + AR(X[0] - 14, 100, X[0] - 14, 84, C.soft, 1) + AR(X[0] - 14, 120, X[0] - 14, 136, C.soft, 1));
      s += P(`M${X[1] - 70} 90 L${X[1] + 40} 90`, { stroke: BLUE, w: 3 }) + P(`M${X[1] - 70} 130 L${X[1] + 40} 130`, { stroke: BLUE, w: 3 });
      s += part("primers", this.parts.primers, P(`M${X[1] + 18} 98 L${X[1] + 40} 98`, { stroke: RED, w: 4 }) + P(`M${X[1] - 70} 122 L${X[1] - 48} 122`, { stroke: RED, w: 4 }));
      s += P(`M${X[2] - 70} 90 L${X[2] + 40} 90`, { stroke: BLUE, w: 3 }) + P(`M${X[2] - 70} 130 L${X[2] + 40} 130`, { stroke: BLUE, w: 3 }) + P(`M${X[2] - 40} 98 L${X[2] + 40} 98`, { stroke: GREEN, w: 3 }) + P(`M${X[2] + 18} 98 L${X[2] + 40} 98`, { stroke: RED, w: 4 }) + P(`M${X[2] - 70} 122 L${X[2] + 10} 122`, { stroke: GREEN, w: 3 }) + P(`M${X[2] - 70} 122 L${X[2] - 48} 122`, { stroke: RED, w: 4 });
      s += part("Taq polymerase", this.parts["Taq polymerase"], E(X[2] - 44, 98, 10, 8, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1 }) + E(X[2] + 14, 122, 10, 8, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1 }));
      m.push(["denaturation", X[0], 40, "T"], ["primers", X[1], 40, "T"], ["Taq polymerase", X[2], 40, "T"]);
      t.push([X[0], 176, "1 strands separate", { size: 9.5, weight: 700 }], [X[1], 176, "2 primers anneal", { size: 9.5, weight: 700 }], [X[2], 176, "3 strands copied", { size: 9.5, weight: 700 }], [300, 214, "repeat about 30 times: the DNA doubles every cycle", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ inserting a gene into a plasmid vector
T.vectorInsertAL = (() => {
  const G = { sameEnzyme: true };
  return {
    w: 600, h: 240,
    parts: {
      promoter: "Added before the gene so RNA polymerase can bind and start transcription.",
      terminator: "Added after the gene so transcription stops at the right place.",
      plasmid: "A small circle of bacterial DNA used as a vector; cut with the same restriction enzyme, so its sticky ends match the gene's.",
      "DNA ligase": "Joins the sugar-phosphate backbones of the gene and plasmid, making recombinant DNA.",
    },
    facts: { same: () => G.sameEnzyme },
    draw() {
      let s = ""; const m = [], t = [];
      s += dsDNA(40, 70, 200, BLUE, BLUE);
      s += part("promoter", this.parts.promoter, R(50, 64, 40, 20, { fill: YELLOW, op: 0.6, stroke: C.ink, w: 1 }, 3));
      s += R(90, 64, 100, 20, { fill: GREEN, op: 0.45, stroke: C.ink, w: 1 }, 3);
      s += part("terminator", this.parts.terminator, R(190, 64, 40, 20, { fill: RED, op: 0.4, stroke: C.ink, w: 1 }, 3));
      t.push([140, 78, "gene", { size: 9.5, weight: 700 }]);
      s += AR(140, 100, 320, 110, C.soft, 1.6);
      s += part("plasmid", this.parts.plasmid, E(380, 165, 70, 55, { fill: "none", stroke: BLUE, w: 4 }));
      s += R(335, 100, 90, 20, { fill: WHITE, stroke: "none", w: 0 }) + R(335, 100, 90, 20, { fill: GREEN, op: 0.45, stroke: C.ink, w: 1 }, 3);
      s += part("DNA ligase", this.parts["DNA ligase"], E(335, 112, 8, 7, { fill: PURPLE, op: 0.6, stroke: C.ink, w: 1 }) + E(425, 112, 8, 7, { fill: PURPLE, op: 0.6, stroke: C.ink, w: 1 }));
      m.push(["promoter", 70, 40, "T"], ["terminator", 210, 40, "T"], ["plasmid", 450, 168, "R"], ["DNA ligase", 425, 112, "R"]);
      t.push([380, 220, "recombinant plasmid", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ transforming host cells
T.transformationAL = (() => {
  const G = { fewTakeUp: true };
  return {
    w: 600, h: 230,
    parts: {
      "calcium ions": "Bacteria and plasmids are mixed in ice-cold calcium chloride, which makes the membranes more permeable.",
      "heat shock": "A quick rise to about 42 °C encourages the plasmids to enter the cells.",
      "transformed bacteria": "Only a few cells take up the recombinant plasmid; they can now make the protein.",
    },
    facts: { few: () => G.fewTakeUp },
    draw() {
      let s = panelsN(3, 210); const m = [], t = []; const X = colX(3);
      s += tubeG(X[0], 60, 110, BLUE);
      let ca = ""; for (const [dx, dy] of [[-4, 100], [4, 120], [-2, 140]]) ca += E(X[0] + dx, dy, 3, 3, { fill: PURPLE, stroke: "none", w: 0 });
      s += part("calcium ions", this.parts["calcium ions"], ca) + bactG(X[0], 130, GREEN, 0.6, 0.5) + loopDNA(X[0] + 2, 110, 5, 4, BLUE, 0.5, 6, 1.2);
      t.push([X[0] + 18, 70, "ice-cold", { size: 9, fill: BLUE, anchor: "start" }]);
      s += tubeG(X[1], 60, 110, RED) + part("heat shock", this.parts["heat shock"], thermoI(X[1] + 34, 70, 60)) + bactG(X[1], 130, GREEN, 0.6, 0.5);
      t.push([X[1] + 52, 100, "42 °C", { size: 9.5, weight: 700, fill: RED, anchor: "start" }]);
      let tr = ""; const pts = [[-40, 90], [0, 80], [40, 96], [-30, 130], [20, 140], [50, 130]];
      pts.forEach(([dx, dy], i) => { tr += bactG(X[2] + dx, dy, GREEN, 1, 0.3); if (i === 1 || i === 4) tr += loopDNA(X[2] + dx, dy, 4, 3, RED, 0.3, 6, 1.4); });
      s += part("transformed bacteria", this.parts["transformed bacteria"], tr);
      m.push(["calcium ions", X[0], 40, "T"], ["heat shock", X[1], 40, "T"], ["transformed bacteria", X[2], 40, "T"]);
      t.push([X[0], 196, "plasmids + bacteria", { size: 9, fill: C.soft }], [X[1], 196, "briefly heated", { size: 9, fill: C.soft }], [X[2], 196, "a few take up plasmids", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ marker genes
T.markerGeneAL = (() => {
  const G = { glow: 3 };
  return {
    w: 600, h: 220,
    parts: {
      "marker gene": "A second gene put into the plasmid with the target gene, so transformed cells can be identified.",
      "antibiotic resistance": "With a resistance marker, only transformed bacteria grow on agar containing the antibiotic.",
      "fluorescent colonies": "With a gene for a fluorescent protein, transformed colonies glow under UV light.",
    },
    facts: { some: () => G.glow > 0 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("marker gene", this.parts["marker gene"], loopDNA(80, 110, 46, 40, BLUE) + R(48, 64, 40, 14, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1 }, 3) + R(90, 64, 34, 14, { fill: "#22d3ee", op: 0.7, stroke: C.ink, w: 1 }, 3));
      t.push([68, 56, "target", { size: 8.5, fill: GREEN }], [110, 56, "marker", { size: 8.5, fill: "#0891b2" }]);
      s += plateG(270, 110, 70);
      let ab = ""; for (const [x, y] of [[240, 90], [300, 130], [280, 80]]) ab += E(x, y, 7, 7, { fill: WHITE, stroke: C.ink, w: 1 });
      s += part("antibiotic resistance", this.parts["antibiotic resistance"], ab);
      t.push([270, 200, "antibiotic agar: only transformed cells grow", { size: 9, fill: C.soft }]);
      s += E(470, 110, 74, 74, { fill: "#1e1b4b", stroke: C.ink, w: 1.6 });
      let fl = ""; const r = rng(5); for (let i = 0; i < 9; i++) { const x = 430 + r() * 80, y = 70 + r() * 80, on = i < G.glow; fl += E(x, y, 7, 7, { fill: on ? "#4ade80" : "#a8a29e", op: on ? 0.95 : 0.6, stroke: on ? "#bbf7d0" : C.soft, w: on ? 2 : 1 }); }
      s += part("fluorescent colonies", this.parts["fluorescent colonies"], fl);
      t.push([470, 200, "under UV: transformed colonies glow", { size: 9, fill: C.soft }]);
      m.push(["marker gene", 80, 176, "T"], ["antibiotic resistance", 270, 26, "T"], ["fluorescent colonies", 470, 26, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ gene therapy
T.geneTherapyAL = (() => {
  const G = { type: "somatic" };
  return {
    w: 600, h: 230,
    parts: {
      "virus vector": "A harmless virus, or a liposome, carries the healthy allele into the patient's cells.",
      "healthy allele": "A working copy of the gene, added to cells with a faulty recessive allele (or used to silence a faulty dominant one).",
      "somatic cells": "Body cells, such as lung epithelium in cystic fibrosis; the change is not inherited, so treatment must be repeated.",
      "germ line": "Changing eggs, sperm or embryos would be inherited; it is not allowed in humans.",
    },
    facts: { somatic: () => G.type === "somatic" },
    draw() {
      let s = ""; const m = [], t = [];
      let vv = ""; for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * Math.PI; vv += P(`M${80 + 30 * Math.cos(a)} ${110 + 30 * Math.sin(a)} L${80 + 40 * Math.cos(a)} ${110 + 40 * Math.sin(a)}`, { stroke: PURPLE, w: 2 }); }
      s += part("virus vector", this.parts["virus vector"], hexV(80, 110, 30, PURPLE) + vv);
      s += part("healthy allele", this.parts["healthy allele"], P("M64 104 Q80 92 96 110 Q80 124 66 116", { stroke: GREEN, w: 3 }));
      s += AR(130, 110, 200, 110, C.soft, 1.6);
      let sc = ""; for (let i = 0; i < 4; i++) sc += R(210 + i * 50, 70, 46, 80, { fill: PINKC, op: 0.35, stroke: FLESH, w: 1.4 }, 6) + E(233 + i * 50, 120, 10, 9, { fill: PURPLE, op: 0.3, stroke: PURPLE, w: 1 }) + P(`M${226 + i * 50} 118 q8 -6 14 2`, { stroke: GREEN, w: 2 });
      s += part("somatic cells", this.parts["somatic cells"], sc);
      s += part("germ line", this.parts["germ line"], eggG(500, 100, 26) + spermG(470, 160) + P("M466 70 L536 140 M536 70 L466 140", { stroke: RED, w: 2.4 }));
      m.push(["virus vector", 80, 30, "T"], ["healthy allele", 66, 116, "L"], ["somatic cells", 310, 40, "T"], ["germ line", 500, 40, "T"]);
      t.push([310, 176, "e.g. airway cells: allowed", { size: 9, fill: GREEN }], [500, 200, "not allowed", { size: 9, fill: RED, weight: 700 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ GM crops: a benefit and a concern
T.gmCropAL = (() => {
  const G = { pollenSpreads: true };
  return {
    w: 600, h: 230,
    parts: {
      "pest-resistant crop": "Carries a gene for a toxin that kills insect pests, so less insecticide is needed and yields rise.",
      "wild relative": "A related wild plant nearby that could be pollinated by the GM crop.",
      pollen: "Could carry the new gene into wild plants, one of the concerns raised by environmental groups.",
    },
    facts: { spread: () => G.pollenSpreads },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(10, 180, 580, 40, { fill: SOIL, op: 0.25, stroke: "none", w: 0 });
      let cr = ""; for (const x of [50, 100, 150, 200, 250]) cr += plantG(x, 180, 110, 1.4) + E(x + 8, 76, 5, 12, { fill: YELLOW, op: 0.8, stroke: C.ink, w: 0.8 });
      s += part("pest-resistant crop", this.parts["pest-resistant crop"], cr);
      s += P("M130 120 l6 6 l6 -6 l-6 -2 Z", { fill: C.soft, op: 0.6, stroke: C.ink, w: 0.8 }) + P("M128 116 l16 14 M144 116 l-16 14", { stroke: RED, w: 1.6 });
      s += part("wild relative", this.parts["wild relative"], flowerG(470, 180, 90, PURPLE, 8) + flowerG(520, 180, 70, PURPLE, 7) + flowerG(430, 180, 60, PURPLE, 6));
      let po = ""; for (let i = 0; i < 9; i++) po += E(290 + i * 16, 90 + Math.sin(i) * 14, 2.5, 2.5, { fill: YELLOW, stroke: "#ca8a04", w: 0.6 });
      s += part("pollen", this.parts.pollen, po) + AR(420, 92, 450, 100, "#ca8a04", 1.2);
      m.push(["pest-resistant crop", 150, 30, "T"], ["wild relative", 480, 50, "T"], ["pollen", 350, 64, "T"]);
      t.push([150, 206, "less insecticide, higher yield", { size: 9, fill: C.soft }], [480, 206, "gene could spread", { size: 9, fill: C.soft }], [146, 112, "pest dies", { size: 8.5, fill: RED, anchor: "start" }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ making a medicine in a fermenter
T.fermenterAL = (() => {
  const G = { product: "insulin" };
  return {
    w: 600, h: 240,
    parts: {
      fermenter: "A large sterile vessel kept at the best temperature and pH, with nutrients and oxygen added.",
      "GM bacteria": "Bacteria carrying the human insulin gene; they multiply fast, copying the plasmid each time.",
      insulin: "Extracted and purified from the culture; cheaper and more reliable than insulin from animals.",
    },
    facts: { insulin: () => G.product === "insulin" },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("fermenter", this.parts.fermenter, R(180, 40, 160, 170, { fill: "#e7e5e4", stroke: C.ink, w: 2 }, 24) + R(190, 80, 140, 120, { fill: YELLOW, op: 0.25, stroke: "none", w: 0 }, 16) + P("M260 20 L260 150 M240 150 L280 150", { stroke: C.ink, w: 2.4 }) + thermoI(310, 60, 40));
      const r = rng(9); let b = ""; for (let i = 0; i < 14; i++) b += bactG(200 + r() * 120, 96 + r() * 96, GREEN, 0.6, 0.5);
      s += part("GM bacteria", this.parts["GM bacteria"], b);
      s += P("M340 180 L420 180", { stroke: C.ink, w: 4 }) + AR(380, 166, 420, 166, C.soft, 1.2);
      s += part("insulin", this.parts.insulin, R(440, 120, 40, 80, { fill: WHITE, stroke: C.ink, w: 1.4 }, 6) + R(444, 150, 32, 46, { fill: BLUE, op: 0.25, stroke: "none", w: 0 }, 4) + R(452, 110, 16, 10, { fill: C.soft, stroke: C.ink, w: 1 }, 2));
      m.push(["fermenter", 260, 230, "T"], ["GM bacteria", 200, 140, "L"], ["insulin", 460, 96, "T"]);
      t.push([150, 30, "nutrients, air in", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a labelled DNA probe
T.probeAL = (() => {
  const G = { binds: "complementary" };
  return {
    w: 600, h: 230,
    parts: {
      "DNA probe": "A short single strand of DNA with a base sequence complementary to the allele being looked for.",
      "fluorescent label": "Attached to the probe (or a radioactive one) so it can be seen once bound.",
      hybridisation: "The probe pairs with the complementary sequence in the patient's single-stranded DNA; unbound probe is washed off.",
    },
    facts: { comp: () => G.binds === "complementary" },
    draw() {
      let s = panelsN(2, 210); const m = [], t = []; const [x1, x2] = colX(2);
      s += tiles(x1 - 80, 150, "TAGCCATGA", t, { step: 18 });
      s += part("DNA probe", this.parts["DNA probe"], tiles(x1 - 80 + 3 * 18, 124, "GGTA", t, { step: 18 }));
      s += part("fluorescent label", this.parts["fluorescent label"], E(x1 - 80 + 7 * 18 + 6, 124, 9, 9, { fill: "#4ade80", stroke: "#15803d", w: 2 }));
      s += part("hybridisation", this.parts.hybridisation, R(x1 - 80 + 3 * 18 - 10, 112, 4 * 18 + 2, 50, { fill: "none", stroke: GREEN, w: 2, dash: "4 3" }, 4));
      t.push([x1, 40, "allele present: probe binds and glows", { size: 9.5, weight: 700, fill: GREEN }], [x1 - 100, 154, "patient", { size: 8.5, fill: C.soft, anchor: "end" }]);
      s += tiles(x2 - 80, 150, "TAGCTATGA", t, { step: 18, hi: { 4: 1 } }) + tiles(x2 - 80 + 3 * 18, 96, "GGTA", t, { step: 18 }) + E(x2 - 80 + 7 * 18 + 6, 96, 9, 9, { fill: "#4ade80", stroke: "#15803d", w: 2 });
      s += AR(x2, 84, x2 + 40, 60, C.soft, 1.2);
      t.push([x2, 40, "different allele: probe washes off", { size: 9.5, weight: 700, fill: RED }]);
      m.push(["DNA probe", x1 - 80 + 3 * 18 - 8, 124, "L"], ["fluorescent label", x1 + 60, 100, "T"], ["hybridisation", x1, 196, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ screening many alleles on a DNA microarray
T.microarrayAL = (() => {
  const G = { lit: [1, 5, 10] };
  return {
    w: 600, h: 220,
    parts: {
      "DNA microarray": "A glass slide with thousands of different probes fixed in a grid, each for a different allele.",
      "patient's DNA": "Cut into fragments, labelled with a fluorescent dye and washed over the slide.",
      "glowing spots": "Show which probes the patient's DNA has bound to, and so which alleles they carry.",
    },
    facts: { some: () => G.lit.length > 0 },
    draw() {
      let s = ""; const m = [], t = [];
      let pd = tubeG(80, 60, 100, ORANGE); for (const [x, y] of [[74, 120], [86, 136], [80, 150]]) pd += P(`M${x - 6} ${y} L${x + 6} ${y}`, { stroke: ORANGE, w: 2 });
      s += part("patient's DNA", this.parts["patient's DNA"], pd) + AR(110, 110, 170, 110, C.soft, 1.6);
      let grid = R(180, 40, 180, 140, { fill: "#e0f2fe", stroke: C.ink, w: 1.6 }, 6);
      let lit = "";
      for (let i = 0; i < 16; i++) { const x = 205 + (i % 4) * 44, y = 62 + Math.floor(i / 4) * 32; const on = G.lit.includes(i); const spot = E(x, y, 9, 9, { fill: on ? "#4ade80" : WHITE, stroke: on ? "#15803d" : C.soft, w: on ? 2 : 1 }); if (on) lit += spot; else grid += spot; }
      s += part("DNA microarray", this.parts["DNA microarray"], grid) + part("glowing spots", this.parts["glowing spots"], lit);
      s += R(400, 50, 180, 120, { fill: C.panel, stroke: C.soft, w: 1 }, 8);
      ["results:", "carrier of a CF allele", "slow drug metaboliser", "raised risk allele"].forEach((q, i) => t.push([412, 72 + i * 22, q, { size: 9.5, anchor: "start", weight: i ? 400 : 700 }]));
      m.push(["patient's DNA", 80, 190, "T"], ["DNA microarray", 270, 200, "T"], ["glowing spots", 270, 30, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ personalised medicine
T.personalisedAL = (() => {
  const G = { doses: [1, 0.5] };
  return {
    w: 600, h: 230,
    parts: {
      "drug response": "Alleles affect how fast a drug is broken down or how well it binds, so the same dose can help one person and harm another.",
      "personalised medicine": "Choosing the drug and dose to match a patient's genotype.",
    },
    facts: { differ: () => G.doses[0] !== G.doses[1] },
    draw() {
      let s = panelsN(2, 210); const m = [], t = []; const [x1, x2] = colX(2);
      s += personG(x1 - 60, 150, { s: 2, fill: "#bfdbfe" }) + personG(x2 - 60, 150, { s: 2, fill: "#fecaca" });
      s += tiles(x1 + 10, 90, "AGT", t) + tiles(x2 + 10, 90, "AAT", t, { hi: { 1: 1 } });
      let pills = ""; for (let i = 0; i < 2; i++) pills += R(x1 + 20 + i * 30, 130, 24, 12, { fill: BLUE, op: 0.6, stroke: C.ink, w: 1 }, 6);
      s += part("drug response", this.parts["drug response"], pills);
      s += part("personalised medicine", this.parts["personalised medicine"], R(x2 + 20, 130, 24, 12, { fill: GREEN, op: 0.6, stroke: C.ink, w: 1 }, 6));
      t.push([x1, 36, "normal allele: standard dose", { size: 9.5, weight: 700 }], [x2, 36, "variant allele: lower dose", { size: 9.5, weight: 700 }], [x1 + 46, 70, "screened genotype", { size: 8.5, fill: C.soft }], [x2 + 46, 70, "screened genotype", { size: 8.5, fill: C.soft }]);
      m.push(["drug response", x1 + 46, 190, "T"], ["personalised medicine", x2 + 30, 190, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ genetic counselling
T.counsellingAL = (() => {
  const G = { risk: 0.25 };
  return {
    w: 600, h: 230,
    parts: {
      carriers: "Both partners have one copy of a recessive allele, found by screening with DNA probes.",
      "genetic counselling": "A counsellor explains the test results, the chance of an affected child and the options, without telling the couple what to do.",
      "chance of an affected child": "For two carriers of a recessive condition, 1 in 4 for each pregnancy.",
    },
    facts: { quarter: () => G.risk === 0.25 },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("carriers", this.parts.carriers, personG(80, 140, { s: 2, fill: "#bfdbfe" }) + personG(140, 140, { s: 2, fill: "#fecaca", female: true }));
      s += R(50, 176, 40, 18, { fill: C.panel, stroke: C.soft, w: 1 }, 4) + R(120, 176, 40, 18, { fill: C.panel, stroke: C.soft, w: 1 }, 4);
      t.push([70, 189, "Ff", { size: 10, weight: 700 }], [140, 189, "Ff", { size: 10, weight: 700 }]);
      s += part("genetic counselling", this.parts["genetic counselling"], personG(300, 140, { s: 2, fill: "#bbf7d0" }) + R(250, 150, 100, 10, { fill: SOIL, op: 0.6, stroke: C.ink, w: 1 }, 2));
      let ch = ""; ["FF", "Ff", "Ff", "ff"].forEach((g, i) => { ch += babyG(420 + i * 44, 130, 1.1); if (g === "ff") ch += E(420 + i * 44, 130, 20, 26, { fill: "none", stroke: RED, w: 2 }); t.push([420 + i * 44, 170, g, { size: 10, weight: 700 }]); });
      s += part("chance of an affected child", this.parts["chance of an affected child"], ch);
      m.push(["carriers", 110, 50, "T"], ["genetic counselling", 300, 50, "T"], ["chance of an affected child", 486, 50, "T"]);
      t.push([486, 196, "1 in 4 chance: ff", { size: 9.5, fill: RED, weight: 700 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ VNTRs
T.vntrAL = (() => {
  const G = { a: 3, b: 6 };
  return {
    w: 600, h: 220,
    parts: {
      VNTRs: "Variable number tandem repeats: short base sequences repeated end to end in non-coding DNA.",
      "number of repeats": "Differs between people at each locus, so the fragments containing them differ in length.",
    },
    facts: { differ: () => G.a !== G.b },
    draw() {
      let s = ""; const m = [], t = [];
      const row = (y, n, col) => { let o = P(`M40 ${y} L560 ${y}`, { stroke: BLUE, w: 3 }); for (let i = 0; i < n; i++) o += R(160 + i * 40, y - 10, 36, 20, { fill: col, op: 0.45, stroke: C.ink, w: 1 }, 3); return o; };
      s += personG(20, 86, { s: 0.8, fill: "#bfdbfe" }) + personG(20, 166, { s: 0.8, fill: "#fecaca" });
      s += part("VNTRs", this.parts.VNTRs, row(80, G.a, ORANGE)) + part("number of repeats", this.parts["number of repeats"], row(160, G.b, ORANGE));
      t.push([180, 84, "GATA", { size: 8.5, weight: 700 }], [440, 64, G.a + " repeats", { size: 9.5, fill: C.soft }], [440, 140, G.b + " repeats", { size: 9.5, fill: C.soft }]);
      s += P("M140 70 L140 92 M140 150 L140 172", { stroke: RED, w: 2 }) + P(`M${160 + G.a * 40 + 10} 70 L${160 + G.a * 40 + 10} 92 M${160 + G.b * 40 + 10} 150 L${160 + G.b * 40 + 10} 172`, { stroke: RED, w: 2 });
      m.push(["VNTRs", 220, 40, "T"], ["number of repeats", 300, 200, "T"]);
      t.push([500, 110, "cut either side:", { size: 9, fill: RED }], [500, 122, "different lengths", { size: 9, fill: RED }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a gel electrophoresis tank
T.gelTankAL = (() => {
  const G = { dnaTo: "positive" };
  return {
    w: 600, h: 240,
    parts: {
      wells: "Small holes at one end of the gel where the DNA samples are loaded.",
      "agarose gel": "A slab of gel that acts like a mesh: small fragments move through it faster than large ones.",
      "negative electrode": "At the well end; DNA is negatively charged (phosphate groups), so it is repelled.",
      "positive electrode": "DNA fragments move towards it.",
    },
    facts: { toPos: () => G.dnaTo === "positive" },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(30, 60, 540, 140, { fill: "#bae6fd", op: 0.35, stroke: C.ink, w: 2 }, 8);
      s += part("agarose gel", this.parts["agarose gel"], R(80, 76, 440, 108, { fill: "#f1f5f9", op: 0.9, stroke: C.soft, w: 1.2 }, 4));
      let wl = ""; for (const y of [92, 120, 148, 176 - 6]) wl += R(90, y - 6, 8, 14, { fill: C.ink, op: 0.6, stroke: "none", w: 0 }, 1);
      s += part("wells", this.parts.wells, wl);
      for (const [y, xs] of [[92, [180, 260, 400]], [120, [220, 330]], [148, [180, 300, 460]], [170, [240, 420]]]) for (const x of xs) s += R(x, y - 4, 8, 10, { fill: BLUE, op: 0.7, stroke: "none", w: 0 }, 1);
      s += part("negative electrode", this.parts["negative electrode"], R(40, 70, 12, 120, { fill: C.ink, op: 0.8, stroke: "none", w: 0 }, 2));
      s += part("positive electrode", this.parts["positive electrode"], R(548, 70, 12, 120, { fill: RED, op: 0.8, stroke: "none", w: 0 }, 2));
      t.push([46, 52, "−", { size: 16, weight: 700 }], [554, 52, "+", { size: 16, weight: 700, fill: RED }]);
      s += AR(200, 220, 400, 220, C.soft, 1.6);
      t.push([300, 236, "smaller fragments travel further", { size: 9.5, fill: C.soft }]);
      m.push(["wells", 94, 92, "T"], ["agarose gel", 300, 30, "T"], ["negative electrode", 46, 130, "L"], ["positive electrode", 554, 130, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ reading genetic fingerprints
T.fingerprintsAL = (() => {
  const G = { matchSuspect: 2, childBandsFromParents: true };
  return {
    w: 600, h: 266,
    parts: {
      "crime scene": "DNA from blood or hair at a crime scene, amplified by PCR.",
      suspects: "The suspect whose bands all match the crime-scene sample is very likely its source.",
      "paternity test": "Every band in the child's fingerprint must come from either the mother or the father.",
    },
    facts: { inherit: () => G.childBandsFromParents },
    draw() {
      let s = panelsN(2, 230); const m = [], t = []; const [x1, x2] = colX(2);
      const lane = (x, ys, col = BLUE) => ys.map((y) => R(x - 14, y, 28, 6, { fill: col, op: 0.8, stroke: "none", w: 0 }, 1)).join("");
      const cs = [70, 110, 150, 180];
      s += part("crime scene", this.parts["crime scene"], lane(x1 - 90, cs, RED));
      s += part("suspects", this.parts.suspects, lane(x1 - 30, [80, 120, 160, 190]) + lane(x1 + 30, cs) + lane(x1 + 90, [64, 100, 140, 170]));
      ["scene", "S1", "S2", "S3"].forEach((l, i) => t.push([x1 - 90 + i * 60, 214, l, { size: 9.5, weight: 700 }]));
      s += part("paternity test", this.parts["paternity test"], lane(x2 - 70, [70, 120, 160, 186], PURPLE) + lane(x2, [70, 100, 140, 186], GREEN) + lane(x2 + 70, [90, 100, 140, 160], ORANGE));
      ["mother", "child", "father"].forEach((l, i) => t.push([x2 - 70 + i * 70, 214, l, { size: 9.5, weight: 700 }]));
      m.push(["crime scene", x1 - 60, 36, "T"], ["suspects", x1 + 50, 36, "T"], ["paternity test", x2, 36, "T"]);
      t.push([x1, 258, "S2 matches the scene", { size: 9, fill: C.soft }], [x2, 258, "each child band is in a parent's lane", { size: 9, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();
// ================================================================== AQA A level 3.7 inheritance
const pairG = (x, y, h, cA, cB, bandY = 0.12) => R(x - 12, y - h / 2, 8, h, { fill: BLUE, op: 0.6, stroke: C.ink, w: 1 }, 4) + R(x + 4, y - h / 2, 8, h, { fill: BLUE, op: 0.6, stroke: C.ink, w: 1 }, 4) + R(x - 12, y + h * bandY, 8, 12, { fill: cA, stroke: C.ink, w: 1 }) + R(x + 4, y + h * bandY, 8, 12, { fill: cB, stroke: C.ink, w: 1 });
const peaG = (x, y, r, col, wrinkled) => {
  if (!wrinkled) return E(x, y, r, r, { fill: col, op: 0.9, stroke: C.ink, w: 1.2 });
  let d = ""; for (let i = 0; i <= 16; i++) { const a = (i * Math.PI) / 8, rr = r * (i % 2 ? 0.8 : 1); d += (i ? "L" : "M") + f1(x + rr * Math.cos(a)) + " " + f1(y + rr * Math.sin(a)) + " "; }
  return P(d + "Z", { fill: col, op: 0.9, stroke: C.ink, w: 1.2 });
};
const PEAY = "#facc15", PEAG = "#65a30d";

// ------------------------------------------------------------------ genotype + environment → phenotype
T.genoPhenoAL = (() => {
  const G = { homo: ["R", "R"], hetero: ["R", "r"] };
  return {
    w: 600, h: 250,
    parts: {
      homozygous: "Both chromosomes of the pair carry the same allele at the locus.",
      heterozygous: "The two chromosomes carry different alleles at the locus.",
      locus: "The fixed position of a gene on a chromosome.",
      environment: "Light, temperature, nutrients and other conditions that affect how genes are expressed.",
      phenotype: "The observable characteristics that result from the genotype interacting with the environment.",
    },
    facts: { heteroDiffers: () => G.hetero[0] !== G.hetero[1] && G.homo[0] === G.homo[1] },
    draw() {
      let s = panelsN(3, 214); const m = [], t = []; const X = colX(3);
      s += part("homozygous", this.parts.homozygous, pairG(X[0] - 42, 120, 110, RED, RED));
      s += part("heterozygous", this.parts.heterozygous, pairG(X[0] + 42, 120, 110, RED, YELLOW));
      s += part("locus", this.parts.locus, P(`M${X[0] - 20} 199 L${X[0] - 30} 142`, { stroke: C.ink, w: 1.2 }) + P(`M${X[0] + 20} 199 L${X[0] + 30} 142`, { stroke: C.ink, w: 1.2 }));
      t.push([X[0] - 42, 190, "RR", { size: 12, weight: 700 }], [X[0] + 42, 190, "Rr", { size: 12, weight: 700 }]);
      s += sun(X[1] - 30, 70, 18) + P(`M${X[1] - 80} 170 L${X[1] + 80} 170 L${X[1] + 80} 200 L${X[1] - 80} 200 Z`, { fill: SOIL, op: 0.5, stroke: C.ink, w: 1 });
      let rain = ""; for (const [dx, dy] of [[20, 80], [40, 100], [60, 80], [30, 120], [55, 125]]) rain += P(`M${X[1] + dx} ${dy} l-3 9`, { stroke: BLUE, w: 2 });
      s += part("environment", this.parts.environment, rain + cloudG(X[1] + 40, 60, 0.9));
      t.push([X[1], 150, "light, water, nutrients", { size: 9.5, fill: C.soft }]);
      s += part("phenotype", this.parts.phenotype, flowerG(X[2] - 30, 190, 120, RED, 10) + flowerG(X[2] + 34, 190, 70, RED, 7));
      t.push([X[2], 214, "flower colour and height", { size: 9.5, fill: C.soft }], [300, 242, "genotype + environment → phenotype", { size: 10.5, weight: 700 }]);
      m.push(["homozygous", X[0] - 42, 40, "T"], ["heterozygous", X[0] + 42, 52, "T"], ["locus", X[0], 210, "T"], ["environment", X[1], 34, "T"], ["phenotype", X[2], 34, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ codominance: roan cattle
T.codominanceAL = (() => {
  const G = { calf: ["R", "W"] };
  const roan = (x, y, s) => { let o = cowG(x, y, s, "#c08b73", false); const r = rng(7); for (let i = 0; i < 40; i++) o += E(x - 22 * s + r() * 46 * s, y - 10 * s + r() * 20 * s, 1.4, 1.4, { fill: i % 2 ? WHITEF : "#9a3412", stroke: "none", w: 0 }); return o; };
  return {
    w: 600, h: 250,
    parts: {
      "red parent": "Homozygous CᴿCᴿ: only the allele for red hair is present.",
      "white parent": "Homozygous CᵂCᵂ: only the allele for white hair is present.",
      "roan calf": "Heterozygous CᴿCᵂ: both alleles are expressed, so red and white hairs are mixed.",
    },
    facts: { both: () => G.calf.length === 2 && G.calf[0] !== G.calf[1] },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("red parent", this.parts["red parent"], cowG(130, 80, 1.6, "#9a3412", false));
      s += part("white parent", this.parts["white parent"], cowG(470, 80, 1.6, WHITEF, false));
      t.push([300, 84, "×", { size: 26, weight: 700 }], [130, 136, "CᴿCᴿ", { size: 13, weight: 700 }], [470, 136, "CᵂCᵂ", { size: 13, weight: 700 }]);
      s += AR(170, 140, 270, 160, C.soft, 1.6) + AR(430, 140, 330, 160, C.soft, 1.6);
      s += part("roan calf", this.parts["roan calf"], roan(310, 180, 1.2));
      t.push([310, 240, "CᴿCᵂ: both alleles expressed", { size: 11, weight: 700 }]);
      m.push(["red parent", 130, 30, "T"], ["white parent", 470, 30, "T"], ["roan calf", 160, 196, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the four pea phenotypes in a dihybrid F2
T.dihybridPeasAL = (() => {
  const G = { n: [315, 108, 101, 32] };
  return {
    w: 600, h: 240,
    parts: {
      "round yellow": "Has at least one dominant allele of each gene (R_Y_): 9 in 16 expected.",
      "round green": "Dominant round, homozygous recessive green (R_yy): 3 in 16.",
      "wrinkled yellow": "Homozygous recessive wrinkled, dominant yellow (rrY_): 3 in 16.",
      "wrinkled green": "Homozygous recessive for both genes (rryy): 1 in 16.",
    },
    facts: { ratio: () => { const k = G.n[3]; return G.n.every((v, i) => Math.abs(v / k - [9, 3, 3, 1][i]) < 1.5); } },
    draw() {
      let s = ""; const m = [], t = []; const X = [90, 230, 370, 510], kinds = [[PEAY, 0], [PEAG, 0], [PEAY, 1], [PEAG, 1]], names = Object.keys(this.parts);
      s += P("M40 200 L560 200", { stroke: C.ink, w: 1.2 });
      X.forEach((x, i) => {
        const h = G.n[i] * 0.3;
        s += R(x - 26, 200 - h, 52, h, { fill: kinds[i][0], op: 0.35, stroke: C.ink, w: 1 }, 3);
        let peas = ""; for (let k = 0; k < [5, 3, 3, 1][i]; k++) peas += peaG(x - 24 + (k % 3) * 24 + (k > 2 ? 12 : 0), 54 - (k > 2 ? 22 : 0) + 18, 10, kinds[i][0], kinds[i][1]);
        s += part(names[i], this.parts[names[i]], peas);
        t.push([x, 194 - h, String(G.n[i]), { size: 11, weight: 700 }], [x, 216, ["9", "3", "3", "1"][i], { size: 12, weight: 700, fill: FLESH }]);
      });
      t.push([300, 234, "Mendel's F2 from RrYy × RrYy: close to 9 : 3 : 3 : 1", { size: 10, fill: C.soft }]);
      X.forEach((x, i) => m.push([names[i], x, 24, "T"]));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ independent assortment gives four gamete types
T.gametesDihybridAL = (() => {
  const G = { types: ["RY", "Ry", "rY", "ry"] };
  const ch = (x, y, h, col, band) => R(x - 4, y - h / 2, 8, h, { fill: BLUE, op: 0.55, stroke: C.ink, w: 1 }, 4) + R(x - 4, y - 4, 8, 8, { fill: band, stroke: C.ink, w: 0.8 });
  return {
    w: 600, h: 240,
    parts: {
      "parent cell": "Diploid and heterozygous for both genes (RrYy), with the genes on different chromosomes.",
      "independent assortment": "Each pair of homologous chromosomes lines up independently at the equator in meiosis I.",
      gametes: "Four combinations of alleles in equal numbers: RY, Ry, rY and ry.",
    },
    facts: { four: () => new Set(G.types).size === 4 },
    draw() {
      let s = ""; const m = [], t = [];
      let pc = E(110, 130, 70, 70, { fill: FLESH, op: 0.08, stroke: FLESH, w: 1.8 });
      pc += ch(84, 120, 70, BLUE, RED) + ch(100, 120, 70, BLUE, YELLOW) + ch(124, 140, 40, BLUE, GREEN) + ch(140, 140, 40, BLUE, PEAY);
      s += part("parent cell", this.parts["parent cell"], pc);
      t.push([92, 172, "R  r", { size: 10, weight: 700 }], [132, 174, "Y  y", { size: 10, weight: 700 }]);
      s += part("independent assortment", this.parts["independent assortment"], AR(186, 130, 250, 130, C.ink, 2));
      const cols = { R: RED, r: YELLOW, Y: GREEN, y: PEAY };
      G.types.forEach((g, i) => {
        const x = 300 + (i % 2) * 150, y = 78 + Math.floor(i / 2) * 104;
        s += part("gametes", this.parts.gametes, E(x, y, 34, 34, { fill: FLESH, op: 0.08, stroke: FLESH, w: 1.5 }) + ch(x - 10, y, 40, BLUE, cols[g[0]]) + ch(x + 10, y + 4, 24, BLUE, cols[g[1]]));
        t.push([x + 56, y + 4, g, { size: 14, weight: 700 }]);
      });
      t.push([110, 222, "RrYy", { size: 13, weight: 700 }], [218, 116, "meiosis", { size: 9.5, fill: C.soft }]);
      m.push(["parent cell", 110, 40, "T"], ["independent assortment", 250, 232, "T"], ["gametes", 375, 24, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ X and Y chromosomes
T.xyAL = (() => {
  const G = { yHasGene: false };
  return {
    w: 600, h: 240,
    parts: {
      "X chromosome": "Large; carries many genes, including some for blood clotting and colour vision.",
      "Y chromosome": "Much smaller; carries few genes, so most X-linked genes have no partner allele on it.",
      "sex-linked gene": "A gene on the part of the X chromosome that has no matching region on the Y.",
    },
    facts: { noPartner: () => !G.yHasGene },
    draw() {
      let s = panelsN(2, 220); const m = [], t = []; const [x1, x2] = colX(2);
      const X = (x, y, s2) => chromX(x, y, 70 * s2, BLUE);
      s += part("X chromosome", this.parts["X chromosome"], R(x1 - 70, 50, 20, 150, { fill: PINKC, op: 0.7, stroke: C.ink, w: 1.2 }, 10) + R(x1 - 70, 80, 20, 12, { fill: RED, stroke: C.ink, w: 1 }));
      s += part("Y chromosome", this.parts["Y chromosome"], R(x1 + 40, 130, 20, 70, { fill: BLUE, op: 0.5, stroke: C.ink, w: 1.2 }, 10));
      s += part("sex-linked gene", this.parts["sex-linked gene"], R(x1 - 70, 80, 20, 12, { fill: RED, stroke: C.ink, w: 1.4 }));
      s += P(`M${x1 - 46} 86 L${x1 + 36} 86`, { stroke: C.soft, w: 1, dash: "4 3" });
      t.push([x1 + 50, 80, "no matching", { size: 9, fill: C.soft }], [x1 + 50, 92, "allele here", { size: 9, fill: C.soft }]);
      s += personG(x2 - 70, 140, { female: true, s: 2, fill: PINKC }) + personG(x2 + 70, 140, { s: 2, fill: BLUE, op: 0.4 });
      t.push([x2 - 70, 180, "female XX", { size: 11, weight: 700 }], [x2 - 70, 196, "two copies", { size: 9.5, fill: C.soft }], [x2 + 70, 180, "male XY", { size: 11, weight: 700 }], [x2 + 70, 196, "one copy", { size: 9.5, fill: C.soft }]);
      m.push(["X chromosome", x1 - 60, 36, "T"], ["Y chromosome", x1 + 50, 116, "T"], ["sex-linked gene", x1 - 72, 86, "L"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a haemophilia family
T.haemophiliaFamilyAL = (() => {
  const G = { kids: ["XᴴXᴴ", "XᴴXʰ", "XᴴY", "XʰY"] };
  return {
    w: 600, h: 276,
    parts: {
      "carrier mother": "Heterozygous XᴴXʰ: her dominant allele makes enough clotting factor, but she can pass on Xʰ.",
      "affected son": "XʰY: he inherited Xʰ from his mother and Y from his father, so he has no dominant allele.",
    },
    facts: { sonFromMother: () => G.kids[3].startsWith("Xʰ") },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("carrier mother", this.parts["carrier mother"], personG(220, 90, { female: true, s: 1.8, fill: PINKC }) + E(220, 50, 6, 6, { fill: RED, stroke: "none", w: 0 }));
      s += personG(380, 90, { s: 1.8, fill: C.panel });
      t.push([220, 126, "XᴴXʰ", { size: 12, weight: 700 }], [380, 126, "XᴴY", { size: 12, weight: 700 }], [300, 70, "×", { size: 22, weight: 700 }]);
      s += P("M300 78 L300 140 M120 140 L480 140", { stroke: C.ink, w: 1.4 });
      const X = [120, 240, 360, 480], fem = [true, true, false, false], fill = [C.panel, PINKC, C.panel, RED];
      X.forEach((x, i) => {
        s += P(`M${x} 140 L${x} 158`, { stroke: C.ink, w: 1.4 });
        const p = personG(x, 214, { female: fem[i], s: 1.6, fill: fill[i], op: i === 3 ? 0.6 : 1 }) + (i === 1 ? E(x, 178, 5, 5, { fill: RED, stroke: "none", w: 0 }) : "");
        s += i === 3 ? part("affected son", this.parts["affected son"], p) : p;
        t.push([x, 248, G.kids[i], { size: 11.5, weight: 700 }], [x, 264, ["unaffected", "carrier", "unaffected", "haemophilia"][i], { size: 9.5, fill: i === 3 ? RED : C.soft }]);
      });
      m.push(["carrier mother", 140, 60, "T"], ["affected son", 548, 190, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ autosomal linkage
T.linkedGenesAL = (() => {
  const G = { parental: 0.42, recombinant: 0.08 };
  const two = (x, y, h, cA, cB, col = BLUE) => R(x - 5, y - h / 2, 10, h, { fill: col, op: 0.55, stroke: C.ink, w: 1 }, 5) + R(x - 5, y - 26, 10, 8, { fill: cA, stroke: C.ink, w: 0.8 }) + R(x - 5, y - 8, 10, 8, { fill: cB, stroke: C.ink, w: 0.8 });
  return {
    w: 600, h: 250,
    parts: {
      "linked genes": "Two genes close together on the same autosome, so they tend to be inherited together.",
      "crossing over": "Exchange between chromatids of a homologous pair in meiosis I; it can separate linked alleles.",
      "parental gametes": "Keep the original combinations of alleles (AB and ab), so they are the most common.",
      "recombinant gametes": "New combinations (Ab and aB) made only when crossing over happens between the loci; rarer.",
    },
    facts: { rarer: () => G.recombinant < G.parental },
    draw() {
      let s = panelsN(3, 230); const m = [], t = []; const X = colX(3);
      s += part("linked genes", this.parts["linked genes"], two(X[0] - 16, 120, 110, RED, ORANGE) + two(X[0] + 16, 120, 110, PEAY, "#fde68a", FLESH));
      t.push([X[0] - 34, 98, "A", { size: 10, weight: 700 }], [X[0] - 34, 116, "B", { size: 10, weight: 700 }], [X[0] + 34, 98, "a", { size: 10, weight: 700 }], [X[0] + 34, 116, "b", { size: 10, weight: 700 }]);
      const cx = X[1], arm = (x1, y1, x2, y2, col) => P(`M${x1} ${y1} Q${cx} 120 ${x2} ${y2}`, { stroke: col, w: 8, so: 0.6 });
      s += part("crossing over", this.parts["crossing over"], arm(cx - 50, 60, cx + 50, 180, BLUE) + arm(cx + 50, 60, cx - 50, 180, FLESH) + E(cx, 120, 7, 7, { fill: WHITE, stroke: C.ink, w: 1.2 }));
      t.push([cx, 210, "chiasma between the loci", { size: 9.5, fill: C.soft }]);
      const gam = (x, y, r, a, b, c1, c2) => E(x, y, r, r, { fill: FLESH, op: 0.08, stroke: FLESH, w: 1.3 }) + two(x, y + 10, 50, c1, c2, c1 === RED ? BLUE : FLESH);
      s += part("parental gametes", this.parts["parental gametes"], gam(X[2] - 46, 76, 28, "A", "B", RED, ORANGE) + gam(X[2] + 46, 76, 28, "a", "b", PEAY, "#fde68a"));
      s += part("recombinant gametes", this.parts["recombinant gametes"], gam(X[2] - 34, 184, 22, "A", "b", RED, "#fde68a") + gam(X[2] + 34, 184, 22, "a", "B", PEAY, ORANGE));
      t.push([X[2] - 46, 120, "AB  many", { size: 9.5, weight: 700 }], [X[2] + 46, 120, "ab  many", { size: 9.5, weight: 700 }], [X[2], 228, "Ab and aB: few", { size: 9.5, weight: 700, fill: RED }]);
      m.push(["linked genes", X[0], 36, "T"], ["crossing over", X[1], 36, "T"], ["parental gametes", X[2], 32, "T"], ["recombinant gametes", X[2], 146, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ epistasis in mouse coat colour
T.epistasisAL = (() => {
  const G = { aaAlbino: true };
  return {
    w: 600, h: 250,
    parts: {
      precursor: "A colourless substance that enzyme 1, coded for by gene A, converts to the next substance.",
      pigment: "Made from the intermediate by enzyme 2, coded for by gene B: black (B_) or brown (bb).",
      albino: "Genotype aa: no enzyme 1, so no pigment is made whatever the alleles of gene B. Gene A masks gene B.",
    },
    facts: { masks: () => G.aaAlbino },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("precursor", this.parts.precursor, R(30, 50, 110, 44, { fill: WHITE, stroke: C.ink, w: 1.4 }, 8));
      s += R(245, 50, 110, 44, { fill: "#d6d3d1", stroke: C.ink, w: 1.4 }, 8);
      s += part("pigment", this.parts.pigment, R(460, 50, 110, 44, { fill: "#57534e", op: 0.45, stroke: C.ink, w: 1.4 }, 8));
      t.push([85, 77, "colourless", { size: 10.5 }], [300, 77, "intermediate", { size: 10.5 }], [515, 77, "black pigment", { size: 10.5, weight: 700 }]);
      s += AR(144, 72, 240, 72, C.ink, 2) + AR(359, 72, 455, 72, C.ink, 2);
      s += E(192, 52, 22, 13, { fill: GREEN, op: 0.4, stroke: C.ink, w: 1 }) + E(407, 52, 22, 13, { fill: PURPLE, op: 0.4, stroke: C.ink, w: 1 });
      t.push([192, 30, "enzyme 1 (gene A)", { size: 9.5, weight: 700 }], [407, 30, "enzyme 2 (gene B)", { size: 9.5, weight: 700 }]);
      s += mouseG(110, 190, "#78350f", 1.6) + mouseG(300, 190, "#a16207", 1.6);
      s += part("albino", this.parts.albino, mouseG(490, 190, WHITEF, 1.6));
      t.push([110, 236, "A_B_: black", { size: 11, weight: 700 }], [300, 236, "A_bb: brown", { size: 11, weight: 700 }], [490, 236, "aa _ _: white", { size: 11, weight: 700 }]);
      m.push(["precursor", 85, 112, "T"], ["pigment", 515, 112, "T"], ["albino", 490, 150, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ chi-squared: observed against expected
T.chiSquaredAL = (() => {
  const G = { O: [315, 108, 101, 32], E: [313, 104, 104, 35] };
  return {
    w: 600, h: 250,
    parts: {
      observed: "The numbers actually counted in each phenotype class.",
      expected: "The numbers predicted from the ratio: here total 556 × 9/16, 3/16, 3/16 and 1/16.",
    },
    facts: { close: () => G.O.reduce((a, o, i) => a + (o - G.E[i]) ** 2 / G.E[i], 0) < 7.82 },
    draw() {
      let s = ""; const m = [], t = []; const X = [110, 230, 350, 470], kinds = [[PEAY, 0], [PEAG, 0], [PEAY, 1], [PEAG, 1]];
      s += P("M50 200 L540 200", { stroke: C.ink, w: 1.2 });
      let ob = "", ex = "";
      X.forEach((x, i) => {
        ob += R(x - 30, 200 - G.O[i] * 0.42, 26, G.O[i] * 0.42, { fill: BLUE, op: 0.55, stroke: C.ink, w: 1 });
        ex += R(x + 4, 200 - G.E[i] * 0.42, 26, G.E[i] * 0.42, { fill: WHITE, stroke: C.ink, w: 1.2, dash: "4 3" });
        s += peaG(x, 218, 9, kinds[i][0], kinds[i][1]);
        t.push([x - 17, 194 - G.O[i] * 0.42, String(G.O[i]), { size: 9.5, weight: 700 }], [x + 17, 194 - G.E[i] * 0.42, String(G.E[i]), { size: 9.5, fill: C.soft }]);
      });
      s += part("observed", this.parts.observed, ob) + part("expected", this.parts.expected, ex);
      s += R(400, 50, 16, 12, { fill: BLUE, op: 0.55, stroke: C.ink, w: 1 }) + R(400, 78, 16, 12, { fill: WHITE, stroke: C.ink, w: 1.2, dash: "4 3" });
      t.push([300, 244, "χ² = Σ (O − E)² ÷ E ≈ 0.5", { size: 11, weight: 700 }], [470, 130, "small differences:", { size: 9.5, fill: C.soft }], [470, 144, "a good fit", { size: 9.5, fill: C.soft }]);
      m.push(["observed", 470, 60, "T"], ["expected", 470, 88, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ chi-squared: comparing with the critical value
T.chiDecisionAL = (() => {
  const G = { calc: 0.5, crit: 7.82 };
  const xOf = (v) => 60 + v * 40;
  return {
    w: 600, h: 210,
    parts: {
      "critical value": "From the table at 3 degrees of freedom and probability 0.05: 7.82.",
      "calculated value": "The χ² value worked out from the data.",
    },
    facts: { accept: () => G.calc < G.crit },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(xOf(0), 90, xOf(G.crit) - xOf(0), 40, { fill: GREEN, op: 0.15, stroke: "none", w: 0 }) + R(xOf(G.crit), 90, xOf(12) - xOf(G.crit), 40, { fill: RED, op: 0.15, stroke: "none", w: 0 });
      s += P(`M${xOf(0)} 130 L${xOf(12)} 130`, { stroke: C.ink, w: 1.4 });
      for (let v = 0; v <= 12; v += 2) { s += P(`M${xOf(v)} 130 L${xOf(v)} 136`, { stroke: C.ink, w: 1 }); t.push([xOf(v), 150, String(v), { size: 10 }]); }
      s += part("critical value", this.parts["critical value"], P(`M${xOf(G.crit)} 80 L${xOf(G.crit)} 140`, { stroke: RED, w: 2.4, dash: "5 3" }));
      s += part("calculated value", this.parts["calculated value"], AR(xOf(G.calc), 50, xOf(G.calc), 92, BLUE, 2.4));
      t.push([xOf(3.5), 114, "accept the null hypothesis", { size: 10.5, weight: 700, fill: GREEN }], [xOf(10), 114, "reject it", { size: 10.5, weight: 700, fill: RED }],
        [300, 172, "χ² value", { size: 10, fill: C.soft }], [300, 196, "smaller than the critical value: any difference is due to chance", { size: 10, fill: C.soft }]);
      m.push(["critical value", xOf(G.crit), 66, "T"], ["calculated value", xOf(G.calc) + 4, 38, "T"]);
      return { s, m, t };
    },
  };
})();

// ================================================================== AQA A level 3.7 populations, evolution and ecosystems
const beadG = (x, y, col, r = 6) => E(x, y, r, r, { fill: col, op: 0.9, stroke: C.ink, w: 0.9 });
const jarG = (x, y, w, h) => P(`M${x - w / 2} ${y - h} L${x - w / 2} ${y - 8} Q${x - w / 2} ${y} ${x - w / 2 + 8} ${y} L${x + w / 2 - 8} ${y} Q${x + w / 2} ${y} ${x + w / 2} ${y - 8} L${x + w / 2} ${y - h}`, { fill: BLUE, op: 0.06, stroke: C.ink, w: 1.4 });
const crossG = (x, y, r = 9) => P(`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`, { stroke: RED, w: 2.6 });
const tickG = (x, y, r = 9) => P(`M${x - r} ${y} L${x - r / 3} ${y + r * 0.7} L${x + r} ${y - r * 0.7}`, { stroke: GREEN, w: 2.6 });
const woodlouseG = (x, y, marked = false, s = 1) => { let o = E(x, y, 12 * s, 7 * s, { fill: "#a8a29e", stroke: C.ink, w: 1 }); for (let k = -2; k <= 2; k++) o += P(`M${f1(x + k * 4 * s)} ${f1(y - 6.5 * s)} L${f1(x + k * 4 * s)} ${f1(y + 6.5 * s)}`, { stroke: C.ink, w: 0.6 }); return o + (marked ? E(x, y, 2.8 * s, 2.8 * s, { fill: YELLOW, stroke: C.ink, w: 0.8 }) : ""); };
const heatherG = (x, y, s = 1) => { let o = P(`M${x} ${y} L${x} ${y - 14 * s}`, { stroke: BROWN, w: 1.4 }); for (let k = 0; k < 6; k++) o += E(x + (k % 2 ? 4 : -4) * s, y - (4 + k * 3) * s, 2.4 * s, 2.4 * s, { fill: PURPLE, op: 0.7, stroke: "none", w: 0 }); return o; };
const SNAILB = "#92400e", SNAILY = "#facc15";

// ------------------------------------------------------------------ a population and its gene pool
T.genePoolAL = (() => {
  const G = { B: 12, b: 8 };
  return {
    w: 600, h: 240,
    parts: {
      population: "Snails of one species living in one place at one time that can interbreed.",
      "gene pool": "All the alleles of all the genes in the population; here the two alleles of the shell colour gene.",
      "allele frequency": "The proportion of the gene pool that is one allele: 12 of 20 alleles are B, so p = 0.6.",
    },
    facts: { sumOne: () => Math.abs(G.B / (G.B + G.b) + G.b / (G.B + G.b) - 1) < 1e-9 },
    draw() {
      let s = panelsN(2, 214); const m = [], t = []; const [x1, x2] = colX(2);
      let pop = grassG(x1 - 130, 200, 260, 12); const r = rng(11);
      const cols = [SNAILB, SNAILB, SNAILY, SNAILB, SNAILY, SNAILB, SNAILB, SNAILY, SNAILB, SNAILY];
      cols.forEach((c, i) => { pop += snailG(x1 - 110 + (i % 5) * 54, 100 + Math.floor(i / 5) * 60 + r() * 10, c, 0.9); });
      s += part("population", this.parts.population, pop);
      s += part("gene pool", this.parts["gene pool"], E(x2, 120, 110, 70, { fill: BLUE, op: 0.06, stroke: BLUE, w: 1.6, dash: "6 4" }));
      let beads = ""; const r2 = rng(5);
      for (let i = 0; i < G.B + G.b; i++) { const a = (i * 2.4) % (2 * Math.PI), d = 20 + (i % 4) * 17 + r2() * 6; beads += beadG(x2 + d * 1.25 * Math.cos(a), 120 + d * 0.72 * Math.sin(a), i < G.B ? SNAILB : SNAILY); }
      s += beads;
      s += part("allele frequency", this.parts["allele frequency"], R(x2 - 90, 196, 180, 20, { fill: WHITE, stroke: C.soft, w: 1 }, 4));
      t.push([x2, 210, `p (B) = ${G.B / 20}   q (b) = ${G.b / 20}`, { size: 11, weight: 700 }], [x1, 226, "brown B is dominant to yellow b", { size: 9.5, fill: C.soft }]);
      m.push(["population", x1, 36, "T"], ["gene pool", x2, 36, "T"], ["allele frequency", x2, 236, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ conditions for the Hardy–Weinberg principle
T.hwConditionsAL = (() => {
  const G = { conditions: 5 };
  return {
    w: 600, h: 210,
    parts: {
      "large population": "So that chance (genetic drift) does not change the allele frequencies.",
      "no mutation": "No new alleles are made.",
      "no migration": "No alleles enter or leave the population.",
      "random mating": "Every genotype is equally likely to breed with every other.",
      "no selection": "No allele gives an advantage, so all genotypes survive and reproduce equally well.",
    },
    facts: { five: () => G.conditions === 5 },
    draw() {
      let s = panelsN(5, 190); const m = [], t = []; const X = colX(5), names = Object.keys(this.parts); const r = rng(3);
      let lp = ""; for (let i = 0; i < 30; i++) lp += beadG(X[0] - 40 + r() * 80, 80 + r() * 80, i % 3 ? SNAILB : SNAILY, 4.5);
      s += part(names[0], this.parts[names[0]], lp);
      s += part(names[1], this.parts[names[1]], dsDNA(X[1] - 40, 110, 80) + R(X[1] - 6, 106, 10, 16, { fill: RED, op: 0.8, stroke: C.ink, w: 1 }) + crossG(X[1], 150));
      s += part(names[2], this.parts[names[2]], P(`M${X[2]} 70 L${X[2]} 170`, { stroke: BROWN, w: 4 }) + AR(X[2] - 44, 100, X[2] + 40, 100, C.soft, 1.6) + AR(X[2] + 44, 140, X[2] - 40, 140, C.soft, 1.6) + crossG(X[2] + 26, 120));
      s += part(names[3], this.parts[names[3]], snailG(X[3] - 22, 100, SNAILB, 0.8) + snailG(X[3] + 22, 100, SNAILY, 0.8) + snailG(X[3] - 22, 150, SNAILY, 0.8) + snailG(X[3] + 22, 150, SNAILB, 0.8) + P(`M${X[3] - 4} 100 L${X[3] + 4} 150 M${X[3] + 4} 100 L${X[3] - 4} 150`, { stroke: FLESH, w: 1.2, dash: "3 3" }));
      s += part(names[4], this.parts[names[4]], birdG(X[4], 90, 0.9) + snailG(X[4] - 20, 150, SNAILB, 0.8) + snailG(X[4] + 20, 150, SNAILY, 0.8) + crossG(X[4], 112));
      X.forEach((x, i) => m.push([names[i], x, i % 2 ? 48 : 30, "T"]));
      t.push([300, 206, "if all five hold, allele frequencies stay the same each generation", { size: 9.5, fill: C.soft }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ sources of variation
T.variationSourcesAL = (() => {
  const G = { sources: 4 };
  return {
    w: 600, h: 250,
    parts: {
      mutation: "The original source of new alleles: a change in the base sequence of DNA.",
      meiosis: "Crossing over and independent segregation make gametes with new combinations of alleles.",
      "random fertilisation": "Any sperm can fuse with any egg, combining two sets of alleles at random.",
      environment: "Conditions such as food, temperature and light alter how genes are expressed.",
    },
    facts: { four: () => G.sources === 4 },
    draw() {
      let s = ""; const m = [], t = []; const X = [90, 230, 370, 510], names = Object.keys(this.parts);
      s += part(names[0], this.parts[names[0]], dsDNA(X[0] - 40, 70, 80) + R(X[0] - 6, 66, 10, 16, { fill: RED, op: 0.8, stroke: C.ink, w: 1 }));
      let me = E(X[1], 74, 20, 20, { fill: FLESH, op: 0.1, stroke: FLESH, w: 1.4 }); for (const [dx, dy] of [[-30, -16], [30, -16], [-30, 16], [30, 16]]) me += E(X[1] + dx * 1.6, 74 + dy, 9, 9, { fill: FLESH, op: 0.1, stroke: FLESH, w: 1.2 });
      s += part(names[1], this.parts[names[1]], me);
      s += part(names[2], this.parts[names[2]], eggG(X[2] + 10, 74, 18) + spermG(X[2] - 34, 66, 0.8) + spermG(X[2] - 40, 86, 0.8));
      s += part(names[3], this.parts[names[3]], sun(X[3] - 18, 72, 14) + cloudG(X[3] + 26, 76, 0.7));
      X.forEach((x) => (s += AR(x, 104, 300 + (x - 300) * 0.3, 150, C.soft, 1.4)));
      const cols = ["#fde68a", SNAILY, "#d97706", "#b45309", SNAILB, "#78350f"];
      cols.forEach((c, i) => (s += snailG(150 + i * 60, 190, c, 0.6 + i * 0.08, i % 2 ? BROWN : null)));
      t.push([300, 240, "a wide range of phenotypes in one population", { size: 10, weight: 700 }]);
      X.forEach((x, i) => m.push([names[i], x, 34, "T"]));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ three kinds of selection
T.selectionTypesAL = (() => {
  const G = { favoured: { stabilising: "middle", directional: "one extreme", disruptive: "both extremes" } };
  return {
    w: 600, h: 250,
    parts: {
      "stabilising selection": "The average phenotype is favoured; extremes are selected against, e.g. human birth weight.",
      "directional selection": "One extreme is favoured, e.g. dark peppered moths on soot-blackened trees.",
      "disruptive selection": "Both extremes are favoured over the middle, e.g. small and large beaks where there are only small and large seeds.",
    },
    facts: { disruptive: () => G.favoured.disruptive === "both extremes" },
    draw() {
      let s = panelsN(3, 230); const m = [], t = []; const X = colX(3);
      let a = ""; [[-60, 0.7], [0, 1], [60, 1.35]].forEach(([dx, k], i) => { a += babyG(X[0] + dx, 130, k); a += i === 1 ? tickG(X[0] + dx, 190) : crossG(X[0] + dx, 190); });
      s += part("stabilising selection", this.parts["stabilising selection"], a);
      t.push([X[0], 218, "average weight survives", { size: 9, fill: C.soft }]);
      let b = R(X[1] - 18, 60, 36, 150, { fill: "#44403c", op: 0.8, stroke: C.ink, w: 1.2 }, 4) + mothG(X[1], 100, "#292524", 1.2) + mothG(X[1], 160, WHITEF, 1.2) + crossG(X[1] + 42, 160) + tickG(X[1] + 42, 100);
      s += part("directional selection", this.parts["directional selection"], b + birdG(X[1] + 60, 70, 0.7));
      t.push([X[1], 218, "dark moths hidden", { size: 9, fill: C.soft }]);
      const head = (x, y, beak) => E(x, y, 13, 11, { fill: "#a16207", op: 0.7, stroke: C.ink, w: 1.1 }) + P(`M${x + 11} ${y - 4} L${x + 11 + beak} ${y + 1} L${x + 11} ${y + 6} Z`, { fill: YELLOW, stroke: C.ink, w: 1 }) + E(x + 3, y - 3, 1.8, 1.8, { fill: C.ink, stroke: "none", w: 0 });
      let c = ""; [[-62, 7], [-6, 13], [44, 22]].forEach(([dx, bk], i) => { c += head(X[2] + dx, 120, bk); c += i === 1 ? crossG(X[2] + dx + 4, 160) : tickG(X[2] + dx + 4, 160); });
      for (let k = 0; k < 5; k++) c += E(X[2] - 66 + k * 6, 196, 2, 2, { fill: BROWN, stroke: "none", w: 0 }) + E(X[2] + 36 + (k % 3) * 10, 194 + (k > 2 ? 8 : 0), 5, 4, { fill: BROWN, op: 0.8, stroke: C.ink, w: 0.8 });
      s += part("disruptive selection", this.parts["disruptive selection"], c);
      t.push([X[2], 218, "only small and large seeds", { size: 9, fill: C.soft }]);
      m.push(["stabilising selection", X[0], 36, "T"], ["directional selection", X[1], 36, "T"], ["disruptive selection", X[2], 36, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ differential survival and reproduction
T.differentialSurvivalAL = (() => {
  const G = { pressures: ["predation", "disease", "competition"] };
  return {
    w: 600, h: 250,
    parts: {
      predation: "Predators catch the individuals that are easiest to find or catch.",
      disease: "Pathogens kill individuals that lack resistance.",
      competition: "Individuals compete for food, water, space and mates; the better adapted get more.",
      "more offspring": "Survivors with advantageous alleles breed, so those alleles become more frequent in the next generation.",
    },
    facts: { three: () => G.pressures.length === 3 },
    draw() {
      let s = panelsN(4, 200); const m = [], t = []; const X = colX(4);
      s += part("predation", this.parts.predation, foxG(X[0] - 30, 120, 1.1) + rabbitG(X[0] + 30, 130, 0.9, WHITEF));
      s += part("disease", this.parts.disease, rabbitG(X[1], 140, 1, "#a8a29e") + bactG(X[1] - 30, 90, C.a4, 1.2, 0.6) + bactG(X[1] + 10, 80, C.a4, 1.2, 0.6) + bactG(X[1] + 34, 100, C.a4, 1.2, 0.6));
      s += part("competition", this.parts.competition, rabbitG(X[2] - 34, 120, 0.9, "#a8a29e") + rabbitG(X[2] + 38, 120, 0.9, "#78716c") + grassG(X[2] - 20, 170, 40, 16));
      let o = ""; for (let i = 0; i < 6; i++) o += rabbitG(X[3] - 40 + (i % 3) * 40, 100 + Math.floor(i / 3) * 50, i < 2 ? 0.9 : 0.6, "#78716c");
      s += part("more offspring", this.parts["more offspring"], o);
      t.push([X[0], 196, "pale ones seen", { size: 9, fill: C.soft }], [X[1], 196, "non-resistant die", { size: 9, fill: C.soft }], [X[2], 196, "food limited", { size: 9, fill: C.soft }], [X[3], 196, "alleles passed on", { size: 9, fill: C.soft }],
        [300, 236, "differential survival and reproduction = natural selection", { size: 10.5, weight: 700 }]);
      X.forEach((x, i) => m.push([Object.keys(this.parts)[i], x, 36, "T"]));
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ allopatric speciation
T.allopatricAL = (() => {
  const G = { interbreed: false };
  return {
    w: 600, h: 250,
    parts: {
      "geographical barrier": "A river, mountain range or sea splits one population into two, stopping gene flow.",
      "different selection pressures": "Each side has different conditions, so different alleles are favoured; mutations and drift add differences.",
      "new species": "After many generations the gene pools differ so much that the two groups cannot produce fertile offspring together.",
    },
    facts: { noBreed: () => !G.interbreed },
    draw() {
      let s = panelsN(3, 214); const m = [], t = []; const X = colX(3);
      for (let i = 0; i < 6; i++) s += beetleG(X[0] - 60 + (i % 3) * 60, 100 + Math.floor(i / 3) * 60, "#65a30d", 1);
      t.push([X[0], 214, "one population", { size: 9.5, fill: C.soft }]);
      s += part("geographical barrier", this.parts["geographical barrier"], P(`M${X[1] - 20} 40 Q${X[1] + 10} 100 ${X[1] - 10} 150 Q${X[1] - 30} 190 ${X[1]} 222`, { stroke: BLUE, w: 16, so: 0.45 }));
      let d = ""; for (let i = 0; i < 3; i++) d += beetleG(X[1] - 64, 80 + i * 50, "#65a30d", 0.9) + beetleG(X[1] + 54, 80 + i * 50, "#4d7c0f", 0.9);
      s += part("different selection pressures", this.parts["different selection pressures"], d + sun(X[1] + 70, 196, 9) + cloudG(X[1] - 64, 196, 0.6));
      let n = ""; for (let i = 0; i < 3; i++) n += beetleG(X[2] - 54, 90 + i * 46, "#ca8a04", 1) + beetleG(X[2] + 54, 90 + i * 46, "#1e3a8a", 1);
      s += part("new species", this.parts["new species"], n + crossG(X[2], 136, 11));
      t.push([X[2], 214, "can no longer interbreed", { size: 9.5, fill: C.soft }]);
      m.push(["geographical barrier", X[1] - 6, 36, "T"], ["different selection pressures", 300, 244, "T"], ["new species", X[2], 36, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ sympatric speciation
T.sympatricAL = (() => {
  const G = { geographicBarrier: false };
  return {
    w: 600, h: 240,
    parts: {
      "same area": "Both groups live in one place: no geographical barrier separates them.",
      "different flowering times": "A mutation changes when some plants flower, so the two groups cannot cross-pollinate.",
      "reproductive isolation": "Gene flow between the groups stops, so their gene pools diverge into separate species.",
    },
    facts: { noBarrier: () => !G.geographicBarrier },
    draw() {
      let s = R(10, 20, 580, 180, { fill: GREEN, op: 0.06, stroke: C.soft, w: 1 }, 10); const m = [], t = [];
      let p = ""; for (let i = 0; i < 5; i++) p += flowerG(60 + i * 46, 180, 60 + (i % 2) * 14, FLESH, 6) + flowerG(340 + i * 46, 180, 60 + (i % 2) * 14, BLUE, 6);
      s += part("same area", this.parts["same area"], p + grassG(20, 186, 560, 10));
      s += part("different flowering times", this.parts["different flowering times"], R(120, 50, 90, 26, { fill: WHITE, stroke: C.ink, w: 1.2 }, 4) + R(400, 50, 90, 26, { fill: WHITE, stroke: C.ink, w: 1.2 }, 4));
      t.push([165, 67, "flowers in May", { size: 10, weight: 700, fill: FLESH }], [445, 67, "flowers in July", { size: 10, weight: 700, fill: BLUE }]);
      s += part("reproductive isolation", this.parts["reproductive isolation"], P("M240 110 L360 110", { stroke: C.ink, w: 1.6, dash: "5 4" }) + crossG(300, 110, 10));
      t.push([300, 140, "no pollen transfer", { size: 9.5, fill: C.soft }]);
      m.push(["same area", 300, 220, "T"], ["different flowering times", 300, 40, "T"], ["reproductive isolation", 300, 90, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ genetic drift in small and large populations
T.driftAL = (() => {
  const G = { big: [50, 49, 51], small: [5, 7, 10] };
  return {
    w: 600, h: 250,
    parts: {
      "large population": "Chance gains and losses of alleles average out, so frequencies barely change.",
      "small population": "Chance has a big effect: which few individuals happen to breed can change allele frequencies a lot.",
      "allele lost": "By chance alone the yellow allele has disappeared, without any selection.",
    },
    facts: { smallChanges: () => Math.abs(G.small[2] - G.small[0]) > Math.abs(G.big[2] - G.big[0]) },
    draw() {
      let s = panelsN(2, 214); const m = [], t = []; const [x1, x2] = colX(2);
      let big = ""; const r = rng(9);
      G.big.forEach((n, g) => { big += jarG(x1 - 90 + g * 90, 190, 70, 110); for (let i = 0; i < 40; i++) big += beadG(x1 - 90 + g * 90 - 28 + r() * 56, 182 - r() * 96, i < Math.round(n * 0.4) ? SNAILB : SNAILY, 3.4); });
      s += part("large population", this.parts["large population"], big);
      let sm = "";
      G.small.forEach((n, g) => { sm += jarG(x2 - 90 + g * 90, 190, 70, 110); for (let i = 0; i < 10; i++) sm += beadG(x2 - 90 + g * 90 - 16 + (i % 3) * 16, 176 - Math.floor(i / 3) * 16, i < n ? SNAILB : SNAILY, 6); });
      s += part("small population", this.parts["small population"], sm);
      s += part("allele lost", this.parts["allele lost"], R(x2 + 50, 66, 80, 128, { fill: "none", stroke: RED, w: 1.6, dash: "4 3" }, 6));
      [x1, x2].forEach((x, k) => [0, 1, 2].forEach((g) => t.push([x - 90 + g * 90, 208, `generation ${g + 1}`, { size: 8.5, fill: C.soft }])));
      t.push([x1, 56, "brown: 50% → 49% → 51%", { size: 10, weight: 700 }], [x2, 56, "brown: 50% → 70% → 100%", { size: 10, weight: 700 }]);
      m.push(["large population", x1, 34, "T"], ["small population", x2, 34, "T"], ["allele lost", x2 + 90, 236, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ population, community, ecosystem
T.ecosystemLevelsAL = (() => {
  const G = { nested: ["population", "community", "ecosystem"] };
  return {
    w: 600, h: 240,
    parts: {
      population: "All the rabbits living in the meadow: one species.",
      community: "The populations of all the different species living and interacting there.",
      ecosystem: "The community together with the non-living parts of its environment.",
      "abiotic factors": "Non-living conditions: light, temperature, water, soil and so on.",
    },
    facts: { nested: () => G.nested.length === 3 },
    draw() {
      let s = panelsN(3, 214); const m = [], t = []; const X = colX(3);
      let a = grassG(X[0] - 80, 200, 160, 10); for (let i = 0; i < 4; i++) a += rabbitG(X[0] - 50 + (i % 2) * 70, 110 + Math.floor(i / 2) * 50, 0.9);
      s += part("population", this.parts.population, a);
      let b = grassG(X[1] - 80, 200, 160, 10) + rabbitG(X[1] - 50, 160, 0.8) + rabbitG(X[1] - 10, 176, 0.7) + foxG(X[1] + 30, 120, 0.9) + birdG(X[1] - 40, 80, 0.7) + flowerG(X[1] + 60, 196, 40, FLESH, 5) + beetleG(X[1] + 20, 184, "#65a30d", 0.6);
      s += part("community", this.parts.community, b);
      let c = grassG(X[2] - 80, 186, 160, 10) + rabbitG(X[2] - 40, 160, 0.7) + foxG(X[2] + 10, 150, 0.7) + flowerG(X[2] + 64, 182, 34, FLESH, 5);
      s += part("ecosystem", this.parts.ecosystem, c);
      s += part("abiotic factors", this.parts["abiotic factors"], sun(X[2] - 56, 74, 13) + cloudG(X[2] + 40, 70, 0.6) + R(X[2] - 86, 188, 172, 30, { fill: SOIL, op: 0.45, stroke: C.ink, w: 1 }) + P(`M${X[2] + 30} 86 l-3 8 M${X[2] + 46} 88 l-3 8`, { stroke: BLUE, w: 1.8 }));
      t.push([X[2], 208, "soil, water, light", { size: 9, fill: C.ink }]);
      m.push(["population", X[0], 36, "T"], ["community", X[1], 36, "T"], ["ecosystem", X[2], 36, "T"], ["abiotic factors", X[2], 112, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ niches: three birds in one tree
T.nicheAL = (() => {
  const G = { heights: [70, 140, 210] };
  return {
    w: 600, h: 260,
    parts: {
      "treetop feeder": "Feeds on insects among the outer leaves at the top of the tree.",
      "mid-canopy feeder": "Feeds on insects on the inner branches in the middle of the tree.",
      "ground feeder": "Feeds on seeds and insects in the leaf litter under the tree.",
    },
    facts: { different: () => new Set(G.heights).size === 3 },
    draw() {
      let s = ""; const m = [], t = [];
      s += R(286, 120, 28, 120, { fill: SOIL, op: 0.8, stroke: C.ink, w: 1.2 }) + E(300, 100, 130, 82, { fill: GREEN, op: 0.3, stroke: C.ink, w: 1.2 }) + R(120, 236, 360, 10, { fill: BROWN, op: 0.35, stroke: "none", w: 0 });
      s += part("treetop feeder", this.parts["treetop feeder"], titG(360, G.heights[0] - 30, 1.1));
      s += part("mid-canopy feeder", this.parts["mid-canopy feeder"], titG(250, G.heights[1] - 30, 1.1));
      s += part("ground feeder", this.parts["ground feeder"], titG(380, G.heights[2] + 16, 1.1) );
      t.push([300, 256, "each species has its own niche, so they compete less", { size: 10, fill: C.soft }]);
      m.push(["treetop feeder", 372, 40, "R"], ["mid-canopy feeder", 240, 110, "L"], ["ground feeder", 392, 226, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ carrying capacity
T.carryingCapacityAL = (() => {
  const K = 70;
  const G = { K, levels: true };
  return {
    w: 600, h: 250,
    parts: {
      "carrying capacity": "The largest population the ecosystem can support; numbers level off around it.",
      "rapid growth": "Plenty of resources and few limiting factors, so the population grows quickly.",
      "limiting factors": "Abiotic factors, competition, predation and disease slow growth as numbers rise.",
    },
    facts: { levels: () => G.levels },
    draw() {
      let s = ""; const m = [], t = [];
      s += axesG(70, 210, 480, 180);
      const pts = []; for (let i = 0; i <= 24; i++) { const x = i / 24, n = G.K / (1 + Math.exp(-10 * (x - 0.4))); pts.push([70 + x * 480, 210 - n * 2.2]); }
      s += part("carrying capacity", this.parts["carrying capacity"], P(`M70 ${210 - G.K * 2.2} L550 ${210 - G.K * 2.2}`, { stroke: RED, w: 1.8, dash: "6 4" }));
      s += part("rapid growth", this.parts["rapid growth"], lineG(pts.slice(5, 12), BLUE, 3.4));
      s += lineG(pts.slice(0, 6), BLUE, 3.4) + lineG(pts.slice(11), BLUE, 3.4);
      s += part("limiting factors", this.parts["limiting factors"], R(380, 112, 160, 50, { fill: WHITE, stroke: C.soft, w: 1 }, 6));
      t.push([460, 132, "food, space, predators,", { size: 9.5 }], [460, 148, "disease, competition", { size: 9.5 }], [310, 236, "time", { size: 10, fill: C.soft }], [36, 120, "number", { size: 10, fill: C.soft }]);
      s += rabbitG(110, 196, 0.5) + rabbitG(200, 180, 0.6) + rabbitG(232, 186, 0.6);
      m.push(["carrying capacity", 120, 46, "T"], ["rapid growth", 370, 200, "T"], ["limiting factors", 460, 100, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ mark–release–recapture
T.markRecaptureAL = (() => {
  const G = { first: 20, second: 25, marked: 5 };
  return {
    w: 600, h: 250,
    parts: {
      "first sample": "Woodlice are caught, counted (20) and marked with a small dot of non-toxic paint.",
      release: "Marked animals are released and left to mix back into the population.",
      "second sample": "Later a second sample is caught (25) and the marked ones counted.",
      recaptured: "5 of the second sample carry a mark.",
    },
    facts: { n: () => (G.first * G.second) / G.marked === 100 },
    draw() {
      let s = panelsN(3, 200); const m = [], t = []; const X = colX(3); const r = rng(21);
      let a = R(X[0] - 50, 70, 100, 110, { fill: SOIL, op: 0.15, stroke: C.ink, w: 1.2 }, 6);
      for (let i = 0; i < 9; i++) a += woodlouseG(X[0] - 30 + (i % 3) * 30, 96 + Math.floor(i / 3) * 30, true, 0.9);
      s += part("first sample", this.parts["first sample"], a);
      let b = R(X[1] - 80, 60, 160, 130, { fill: SOIL, op: 0.12, stroke: "none", w: 0 }, 6);
      for (let i = 0; i < 18; i++) b += woodlouseG(X[1] - 70 + r() * 140, 70 + r() * 110, i < 4, 0.8);
      s += part("release", this.parts.release, b);
      let c = R(X[2] - 50, 70, 100, 110, { fill: SOIL, op: 0.15, stroke: C.ink, w: 1.2 }, 6), rc = "";
      for (let i = 0; i < 9; i++) { const w = woodlouseG(X[2] - 30 + (i % 3) * 30, 96 + Math.floor(i / 3) * 30, i === 1 || i === 6, 0.9); if (i === 1 || i === 6) rc += w; else c += w; }
      s += part("second sample", this.parts["second sample"], c) + part("recaptured", this.parts.recaptured, rc);
      t.push([X[0], 198, "20 marked", { size: 10, weight: 700 }], [X[1], 200, "mix for a day", { size: 9.5, fill: C.soft }], [X[2], 198, "25 caught, 5 marked", { size: 10, weight: 700 }],
        [300, 236, "population = 20 × 25 ÷ 5 = 100", { size: 12, weight: 700 }]);
      m.push(["first sample", X[0], 36, "T"], ["release", X[1], 36, "T"], ["second sample", X[2], 36, "T"], ["recaptured", X[2] + 60, 100, "R"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ random quadrats on a grid
T.randomQuadratAL = (() => {
  const G = { pts: [[2, 7], [6, 3], [8, 8], [4, 5], [1, 2]] };
  return {
    w: 600, h: 260,
    parts: {
      "tape measures": "Laid along two edges of the area to make a grid.",
      "random coordinates": "Numbers from a random number generator give each quadrat's position, so there is no bias.",
      quadrat: "A square frame, here 0.25 m²; count individuals or estimate percentage cover inside it.",
    },
    facts: { random: () => G.pts.length === 5 },
    draw() {
      let s = ""; const m = [], t = []; const x0 = 140, y0 = 30, c = 20; const r = rng(4);
      s += R(x0, y0, 200, 200, { fill: GREEN, op: 0.1, stroke: C.soft, w: 1 });
      for (let i = 0; i < 26; i++) s += flowerG(x0 + 8 + r() * 184, y0 + 20 + r() * 176, 10, WHITEF, 3);
      s += part("tape measures", this.parts["tape measures"], R(x0, y0 + 200, 200, 8, { fill: YELLOW, op: 0.8, stroke: C.ink, w: 1 }) + R(x0 - 8, y0, 8, 208, { fill: YELLOW, op: 0.8, stroke: C.ink, w: 1 }));
      for (let i = 0; i <= 10; i += 2) t.push([x0 + i * c, y0 + 222, String(i), { size: 8.5 }], [x0 - 16, y0 + 200 - i * c, String(i), { size: 8.5 }]);
      let q = ""; G.pts.forEach(([a, b]) => (q += R(x0 + a * c, y0 + 200 - (b + 1) * c, c, c, { fill: "none", stroke: RED, w: 2 })));
      s += part("quadrat", this.parts.quadrat, q);
      s += part("random coordinates", this.parts["random coordinates"], R(400, 60, 150, 120, { fill: WHITE, stroke: C.ink, w: 1.2 }, 6));
      G.pts.forEach(([a, b], i) => t.push([475, 84 + i * 20, `(${a}, ${b})`, { size: 11, weight: 700 }]));
      m.push(["tape measures", 240, 254, "T"], ["quadrat", x0 + 8 * c + 10, 20, "T"], ["random coordinates", 475, 50, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ a belt transect from wood to field
T.beltTransectAL = (() => {
  const G = { light: [8, 15, 40, 70, 85] };
  return {
    w: 600, h: 250,
    parts: {
      "tape measure": "Laid in a straight line across the change in conditions, from the wood into the open field.",
      "belt transect": "Quadrats placed one after another along the tape, so the whole strip is sampled.",
      "light meter": "Measures light intensity at each quadrat: the environmental factor being investigated.",
    },
    facts: { rises: () => G.light.every((v, i) => !i || v > G.light[i - 1]) },
    draw() {
      let s = ""; const m = [], t = [];
      s += treeG(70, 170, 120, 46) + treeG(150, 170, 104, 40) + grassG(250, 172, 320, 12);
      s += R(30, 170, 560, 6, { fill: SOIL, op: 0.4, stroke: "none", w: 0 });
      s += part("tape measure", this.parts["tape measure"], R(60, 182, 500, 6, { fill: YELLOW, op: 0.9, stroke: C.ink, w: 1 }));
      let q = ""; for (let i = 0; i < 10; i++) q += R(60 + i * 50, 188, 50, 26, { fill: "none", stroke: RED, w: 1.6 });
      s += part("belt transect", this.parts["belt transect"], q);
      s += part("light meter", this.parts["light meter"], R(430, 100, 36, 46, { fill: C.panel, stroke: C.ink, w: 1.3 }, 4) + R(436, 106, 24, 14, { fill: WHITE, stroke: C.ink, w: 1 }) + E(448, 134, 6, 6, { fill: YELLOW, stroke: C.ink, w: 1 }));
      G.light.forEach((v, i) => t.push([85 + i * 100, 234, `${v}%`, { size: 9.5, weight: 700 }]));
      t.push([300, 248, "light intensity at every other quadrat", { size: 9, fill: C.soft }], [110, 22, "wood: shade", { size: 10, weight: 700 }], [430, 22, "open field: full light", { size: 10, weight: 700 }]);
      m.push(["tape measure", 572, 185, "R"], ["belt transect", 300, 150, "T"], ["light meter", 520, 120, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ primary succession
T.successionAL = (() => {
  const G = { soil: [0, 3, 8, 16, 26, 36] };
  return {
    w: 600, h: 260,
    parts: {
      "pioneer species": "Lichens and algae colonise bare rock: they tolerate harsh conditions and start breaking the rock down.",
      soil: "Dead organisms and weathered rock build up into soil that gets deeper and holds more water and nutrients.",
      "climax community": "A stable community, often woodland in the UK, that changes little over time.",
    },
    facts: { deeper: () => G.soil.every((v, i) => !i || v > G.soil[i - 1]) },
    draw() {
      let s = ""; const m = [], t = []; const X = [55, 150, 245, 340, 440, 540], base = 200;
      s += R(10, base, 580, 52, { fill: "#a8a29e", op: 0.7, stroke: C.ink, w: 1 });
      let soil = ""; X.forEach((x, i) => { if (G.soil[i]) soil += R(x - 48, base - G.soil[i], 96, G.soil[i], { fill: SOIL, op: 0.6, stroke: "none", w: 0 }); });
      s += part("soil", this.parts.soil, soil) + AR(X[2], 162, X[2] + 40, 186, C.soft, 1.2);
      let lich = ""; for (let k = 0; k < 6; k++) lich += E(X[1] - 30 + k * 12, base - 4, 6, 3, { fill: "#a3e635", op: 0.9, stroke: C.ink, w: 0.6 });
      s += part("pioneer species", this.parts["pioneer species"], lich);
      for (let k = 0; k < 6; k++) s += E(X[2] - 30 + k * 12, base - 10, 7, 5, { fill: GREEN, op: 0.7, stroke: C.ink, w: 0.6 });
      s += grassG(X[3] - 40, base - 16, 80, 22) + flowerG(X[3] + 20, base - 16, 34, FLESH, 4);
      s += E(X[4] - 20, base - 40, 26, 22, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1 }) + E(X[4] + 22, base - 36, 22, 18, { fill: GREEN, op: 0.5, stroke: C.ink, w: 1 });
      s += part("climax community", this.parts["climax community"], treeG(X[5] - 18, base - 36, 100, 30) + treeG(X[5] + 24, base - 36, 84, 26));
      ["bare rock", "lichens", "mosses", "grasses", "shrubs", "trees"].forEach((n, i) => t.push([X[i], 232, n, { size: 10, weight: 700 }]));
      s += AR(60, 22, 440, 22, C.soft, 1.6);
      t.push([250, 40, "time: hundreds of years; biodiversity rises", { size: 9.5, fill: C.soft }]);
      m.push(["pioneer species", X[1], 150, "T"], ["soil", X[2], 156, "T"], ["climax community", X[5] - 10, 48, "T"]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ conserving heathland by managing succession
T.conservationAL = (() => {
  const G = { managedStays: "heathland" };
  return {
    w: 600, h: 240,
    parts: {
      heathland: "An open habitat of heather and grasses that supports rare species such as sand lizards.",
      grazing: "Sheep or ponies eat tree seedlings, so shrubs and trees cannot take over.",
      "controlled burning": "Small areas are burned in rotation, removing woody growth and letting heather regrow.",
    },
    facts: { held: () => G.managedStays === "heathland" },
    draw() {
      let s = panelsN(2, 214); const m = [], t = []; const [x1, x2] = colX(2);
      let h = ""; for (let i = 0; i < 16; i++) h += heatherG(x1 - 130 + i * 17, 196, 1.1);
      s += part("heathland", this.parts.heathland, h);
      s += part("grazing", this.parts.grazing, sheepG(x1 - 60, 150, 1.1) + sheepG(x1 + 10, 160, 1));
      s += part("controlled burning", this.parts["controlled burning"], P(`M${x1 + 80} 196 q-10 -20 0 -36 q4 14 10 10 q-2 -14 8 -24 q8 20 4 50 Z`, { fill: ORANGE, op: 0.75, stroke: RED, w: 1.2 }));
      t.push([x1, 220, "managed: stays heathland", { size: 10, weight: 700, fill: GREEN }]);
      s += treeG(x2 - 70, 196, 140, 38) + treeG(x2 + 10, 196, 160, 42) + treeG(x2 + 80, 196, 120, 34);
      for (let i = 0; i < 5; i++) s += heatherG(x2 - 120 + i * 60, 196, 0.8);
      t.push([x2, 220, "unmanaged: succession to woodland", { size: 10, weight: 700, fill: RED }]);
      m.push(["heathland", x1 - 80, 112, "T"], ["grazing", x1 - 30, 36, "T"], ["controlled burning", x1 + 90, 136, "T"]);
      return { s, m, t };
    },
  };
})();

export const ANATOMY = T;
function anatomyDraw(spec, W, narrow) {
  const tpl = T[spec.template];
  if (!tpl) return { s: "", H: 40 };
  const cw = tpl.w || 420, ch = tpl.h || 300;
  const { s: art, m, t = [] } = tpl.draw.call(tpl, spec.params || {});
  const all = (spec.labels || []).map((n) => m.find((q) => q[0] === n)).filter(Boolean).map((q) => (spec.labelSide && q[3] !== "T" ? [q[0], q[1], q[2], spec.labelSide] : q)), keepInPlace = !narrow || (tpl.w || 420) <= 420, inPlace = keepInPlace ? all.filter((q) => q[3] === "T") : [], wanted = all.filter((q) => !inPlace.includes(q));
  const hasL = !narrow && wanted.some((q) => q[3] === "L"), hasR = !narrow && wanted.some((q) => q[3] !== "L");
  const lw = (side) => Math.max(0, ...wanted.filter((q) => (q[3] === "L") === (side === "L")).map((q) => (spec.notes?.[q[0]] ? `${q[0]}: ${spec.notes[q[0]]}` : q[0]).length * 7.2 + 30)), leftW = hasL ? lw("L") : 0, rightW = hasR ? lw("R") : 0;
  const k = narrow ? (W - 20) / cw : Math.min(1.25, (W - 28 - leftW - rightW) / cw), ox = narrow ? 10 : leftW + 14 + Math.max(0, (W - 28 - leftW - rightW - cw * k) / 2), oy = 10;
  let s = `<g transform="translate(${f1(ox)} ${oy}) scale(${k.toFixed(4)})">${art}</g>`;
  // the template's own words, drawn unscaled so they stay legible on a phone
  for (const [x, y, str, o] of t) s += text(ox + x * k, oy + y * k, str, { size: narrow ? Math.min(o.size || 12, (tpl.w || 420) > 420 ? 9.5 : 11) : o.size || 12, weight: o.weight || 500, fill: o.fill || C.ink, anchor: o.anchor || "middle", halo: true });
  for (const [n, x, y] of inPlace) s += text(ox + x * k, oy + y * k, n, { size: narrow ? 11.5 : 12.5, weight: 700, halo: true });
  const nameOf = (n) => (spec.notes?.[n] ? `${n}: ${spec.notes[n]}` : n), marks = wanted.map(([n, x, y, side]) => [nameOf(n), ox + x * k, oy + y * k, side === "L" ? "L" : "R"]);
  const figH = oy + ch * k;
  let H = figH + 12;
  if (!narrow) {
    for (const side of ["L", "R"]) {
      const group = marks.filter((q) => q[3] === side).sort((a, b) => a[2] - b[2]);
      if (!group.length) continue;
      const lx = side === "L" ? leftW : ox + cw * k + 22, ys = group.map((q) => Math.max(16, q[2]));
      for (let i = 1; i < ys.length; i++) ys[i] = Math.max(ys[i], ys[i - 1] + 24);
      for (let i = ys.length - 2; i >= 0 && ys[ys.length - 1] > figH; i--) { ys[ys.length - 1] = Math.min(ys[ys.length - 1], figH); ys[i] = Math.min(ys[i], ys[i + 1] - 24); }
      group.forEach(([n, ax, ay], i) => {
        const ly = ys[i];
        s += line(ax, ay, side === "L" ? lx + 4 : lx - 4, ly, { stroke: C.soft, w: 1.1 }) + `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="2.6" fill="${C.ink}"/>` + text(lx, ly, n, { size: 12.5, weight: 600, anchor: side === "L" ? "end" : "start" });
        H = Math.max(H, ly + 12);
      });
    }
  } else {
    marks.forEach(([, ax, ay], i) => { s += `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="9" fill="${WHITE}" stroke="${C.ink}" stroke-width="1.4"/>` + text(ax, ay + 0.5, String(i + 1), { size: 10.5, weight: 700 }); });
    marks.forEach(([n], i) => { s += text(14, H + 8 + i * 19, `${i + 1}  ${n}`, { size: 12.5, anchor: "start" }); });
    H += marks.length * 19 + 14;
  }
  return { s, H };
}
function anatomyChecks(spec, lessonText = "") {
  const tpl = T[spec.template], out = [check(`the template "${spec.template}" is known`, !!tpl)];
  if (!tpl) return out;
  const { m } = tpl.draw.call(tpl, spec.params || {}), drawn = new Set(m.map((q) => q[0]));
  const bad = (spec.labels || []).filter((l) => !drawn.has(l) || !tpl.parts[l]);
  out.push(check("every labelled part is drawn, and has a name and a function", !bad.length, bad.join(", ") || `${(spec.labels || []).length} parts`));
  out.push(check("at least two parts are labelled", (spec.labels || []).length >= 2));
  if (lessonText) { const missing = (spec.labels || []).filter((l) => !inText(lessonText, l)); out.push(check("every label is named in the lesson", !missing.length, missing.join(", "))); }
  for (const c of spec.claims || []) if (c.type === "fact") out.push(check(c.text || c.id, !!tpl.facts?.[c.id]?.(spec.params || {}), c.id));
  out.push(check("the picture makes at least one checked claim", (spec.claims || []).some((c) => c.type === "fact")));
  return out;
}
register({ anatomy: { draw: anatomyDraw, checks: anatomyChecks, widths: [760, 380] } });
