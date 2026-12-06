// Biology renderers, part 5: more GCSE anatomy templates (homeostasis and response). These add to the anatomy
// renderer of bio-renderers-4.js, which looks a template up by name when it draws, so the conventions are the same:
// each template draws from numeric geometry, every labelled part carries a function, and its facts are computed
// from the geometry the picture is drawn from.
import { f1, arrow, COLOURS as C } from "./renderers.js";
import { esc } from "../core/text.js";
import { ANATOMY as T } from "./bio-renderers-4.js";

const RED = "var(--vx-bad, #dc2626)", BLUE = C.a1, FLESH = "var(--vx-a2, #db2777)", WHITE = "var(--vx-card, #fff)", YELLOW = "#eab308", NERVE = C.a3;
const part = (name, fn, inner) => `<g data-part="${esc(name)}"><title>${esc(name)}: ${esc(fn)}</title>${inner}</g>`;
const P = (d, { fill = "none", stroke = C.ink, w = 1.6, op = 1, so = 1, dash = "", cap = "round" } = {}) =>
  `<path d="${d}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-opacity="${so}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="${cap}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const E = (cx, cy, rx, ry, o = {}) => P(`M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx + rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 0 ${f1(cx - rx)} ${f1(cy)} Z`, o);
const R = (x, y, w, h, o = {}, r = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${o.fill || "none"}" fill-opacity="${o.op ?? 1}" stroke="${o.stroke || C.ink}" stroke-width="${o.w ?? 1.6}"/>`;
const AR = (x1, y1, x2, y2, stroke = C.ink, w = 2) => arrow(x1, y1, x2, y2, { stroke, w, head: 8 });
const L = (x1, y1, x2, y2, stroke = C.ink, w = 1.4, dash = "") => P(`M${f1(x1)} ${f1(y1)} L${f1(x2)} ${f1(y2)}`, { stroke, w, dash });
// an arc of the circle (cx, cy, r) round its right-hand side, from angle +a to -a degrees (0 = pointing right)
const backArc = (cx, cy, r, a) => { const t = (a * Math.PI) / 180, x = cx + r * Math.cos(t), y = r * Math.sin(t); return `M${f1(x)} ${f1(cy - y)} A${f1(r)} ${f1(r)} 0 ${2 * a > 180 ? 1 : 0} 1 ${f1(x)} ${f1(cy + y)}`; };
// a lens seen edge-on: a vertical lens of half-height h and half-thickness t, convex (bulging) or concave (waisted)
const lensShape = (x, y, h, t, concave = false, o = {}) => concave
  ? P(`M${f1(x - t)} ${f1(y - h)} L${f1(x + t)} ${f1(y - h)} Q${f1(x + t * 0.2)} ${f1(y)} ${f1(x + t)} ${f1(y + h)} L${f1(x - t)} ${f1(y + h)} Q${f1(x - t * 0.2)} ${f1(y)} ${f1(x - t)} ${f1(y - h)} Z`, { fill: BLUE, op: 0.18, stroke: BLUE, ...o })
  : P(`M${f1(x)} ${f1(y - h)} Q${f1(x + 2 * t)} ${f1(y)} ${f1(x)} ${f1(y + h)} Q${f1(x - 2 * t)} ${f1(y)} ${f1(x)} ${f1(y - h)} Z`, { fill: BLUE, op: 0.18, stroke: BLUE, ...o });

// ------------------------------------------------------------------ the eye, a horizontal section; light enters from the left
T.eye = (() => {
  const G = { c: [236, 150], r: 112, cornea: 112, iris: 150, lens: { x: 172, rx: 15, ry: 36 }, retina: 96, nerve: 348 };
  return {
    parts: {
      cornea: "The transparent front of the eye; it refracts (bends) light into the eye.",
      iris: "The coloured ring of muscle that controls the size of the pupil, and so how much light enters.",
      pupil: "The hole in the middle of the iris that light passes through.",
      lens: "Focuses light on the retina; its shape changes for near and distant objects.",
      "ciliary muscles": "A ring of muscle that changes the shape of the lens.",
      "suspensory ligaments": "Connect the ciliary muscles to the lens.",
      retina: "The light-sensitive layer at the back, containing receptor cells sensitive to light intensity and colour.",
      "optic nerve": "Carries impulses from the retina to the brain.",
      sclera: "The white outer layer that protects the eye.",
    },
    facts: {
      corneaAtFront: () => G.cornea - 22 < G.lens.x,
      retinaAtBack: () => G.c[0] + G.retina > G.lens.x,
      nerveFromBack: () => G.nerve > G.c[0],
      lensBehindIris: () => G.lens.x > G.iris,
    },
    draw() {
      const [cx, cy] = G.c, r = G.r; let s = ""; const m = [];
      // sclera: the outer coat, open at the front where the cornea is
      const a0 = (152 * Math.PI) / 180, top = [cx + r * Math.cos(a0), cy - r * Math.sin(a0)], bot = [top[0], cy + r * Math.sin(a0)];
      s += part("sclera", this.parts.sclera, P(`M${f1(top[0])} ${f1(top[1])} A${r} ${r} 0 1 1 ${f1(bot[0])} ${f1(bot[1])}`, { stroke: C.ink, w: 7, so: 0.85 }) + P(`M${f1(top[0])} ${f1(top[1])} A${r} ${r} 0 1 1 ${f1(bot[0])} ${f1(bot[1])}`, { stroke: WHITE, w: 4 }));
      // the vitreous inside, faint
      s += E(cx, cy, r - 6, r - 6, { fill: BLUE, op: 0.04, stroke: "none" });
      // retina: an inner layer round the back
      const rr = r - 8;
      s += part("retina", this.parts.retina, P(backArc(cx, cy, rr, 105), { stroke: FLESH, w: 5, so: 0.8 }));
      // optic nerve leaving the back
      s += part("optic nerve", this.parts["optic nerve"], P(`M${cx + r - 4} ${cy - 9} L${G.nerve + 52} ${cy - 13} L${G.nerve + 52} ${cy + 13} L${cx + r - 4} ${cy + 9} Z`, { fill: YELLOW, op: 0.55, stroke: C.ink, w: 1.4 }));
      // cornea: a clear bulge across the front opening
      s += part("cornea", this.parts.cornea, P(`M${f1(top[0])} ${f1(top[1])} Q${G.cornea - 50} ${cy} ${f1(bot[0])} ${f1(bot[1])}`, { stroke: BLUE, w: 3 }));
      // iris: two bands either side of the pupil
      s += part("iris", this.parts.iris, R(G.iris - 4, cy - 56, 8, 38, { fill: "#92400e", op: 0.75, stroke: C.ink, w: 1 }, 2) + R(G.iris - 4, cy + 18, 8, 38, { fill: "#92400e", op: 0.75, stroke: C.ink, w: 1 }, 2));
      s += part("pupil", this.parts.pupil, "");
      // ciliary muscles and suspensory ligaments
      const { x: lx, ry } = G.lens;
      s += part("ciliary muscles", this.parts["ciliary muscles"], E(lx - 2, cy - 76, 12, 9, { fill: FLESH, op: 0.55, stroke: C.ink, w: 1.2 }) + E(lx - 2, cy + 76, 12, 9, { fill: FLESH, op: 0.55, stroke: C.ink, w: 1.2 }));
      s += part("suspensory ligaments", this.parts["suspensory ligaments"], [-1, 1].map((k) => [-6, 0, 6].map((d) => L(lx - 2 + d, cy + k * 67, lx + d * 0.6, cy + k * (ry - 2), C.soft, 1.1)).join("")).join(""));
      s += part("lens", this.parts.lens, E(lx, cy, G.lens.rx, ry, { fill: BLUE, op: 0.2, stroke: BLUE, w: 2 }));
      // light coming in
      s += AR(20, cy - 22, 86, cy - 22, YELLOW, 2) + AR(20, cy + 22, 86, cy + 22, YELLOW, 2);
      m.push(["cornea", G.cornea - 4, cy + 40, "L"], ["iris", G.iris, cy - 48, "L"], ["pupil", G.iris, cy, "L"], ["ciliary muscles", lx - 2, cy + 78, "L"], ["suspensory ligaments", lx + 1, cy + 52, "L"], ["lens", lx + 6, cy + 10, "R"],
        ["sclera", cx + 40, cy - r + 2, "R"], ["retina", cx + rr - 6, cy + 42, "R"], ["optic nerve", G.nerve + 30, cy, "R"]);
      const t = [[52, cy - 34, "light", { size: 11, fill: C.soft }], [210, 290, "seen from above: light enters from the left", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ accommodation: near and distant objects
T.accommodation = (() => {
  const G = { near: { t: 17, ciliary: "contract", ligaments: "slack", obj: 34 }, far: { t: 8, ciliary: "relax", ligaments: "taut" }, retina: 236 };
  return {
    w: 560, h: 300,
    parts: {
      lens: "Changes shape to focus light from near or distant objects on the retina.",
      "ciliary muscles": "Contract for a near object and relax for a distant one.",
      "suspensory ligaments": "Slacken for a near object and are pulled tight for a distant one.",
      retina: "Where the light must be focused.",
    },
    facts: {
      nearLensThicker: () => G.near.t > G.far.t,
      nearCiliaryContract: () => G.near.ciliary === "contract" && G.far.ciliary === "relax",
      nearLigamentsSlack: () => G.near.ligaments === "slack" && G.far.ligaments === "taut",
    },
    draw() {
      let s = ""; const m = [], t = [];
      const panel = (ox, k) => {
        const g = G[k], cx = ox + 186, cy = 142, lx = ox + 152; let p = "";
        p += R(ox + 4, 8, 272, 250, { fill: C.panel, stroke: k === "near" ? C.a2 : C.a4, w: 1.4 }, 8);
        p += E(cx, cy, 82, 82, { fill: WHITE, stroke: C.ink, w: 3 });
        const retina = part("retina", this.parts.retina, P(backArc(cx, cy, 77, 70), { stroke: FLESH, w: 4 }));
        // rays: from a near point (diverging) or from far away (parallel), meeting on the retina
        const fx = cx + 80, src = k === "near" ? [ox + G.near.obj, cy] : null;
        for (const dy of [-22, 22]) {
          const a = src ? `M${src[0]} ${src[1]} L${lx} ${cy + dy}` : `M${ox + 14} ${cy + dy} L${lx} ${cy + dy}`;
          p += P(`${a} L${fx} ${cy}`, { stroke: YELLOW, w: 2 });
        }
        if (src) p += `<circle cx="${src[0]}" cy="${cy}" r="4" fill="${C.ink}"/>`;
        // ciliary muscles: drawn larger (bunched) when contracted
        const cr = g.ciliary === "contract" ? 11 : 7;
        const cil = part("ciliary muscles", this.parts["ciliary muscles"], E(lx, cy - 62, cr, cr * 0.8, { fill: FLESH, op: 0.6, stroke: C.ink, w: 1.2 }) + E(lx, cy + 62, cr, cr * 0.8, { fill: FLESH, op: 0.6, stroke: C.ink, w: 1.2 }));
        const h = 40, lig = [-1, 1].map((sgn) => (g.ligaments === "taut" ? L(lx, cy + sgn * (62 - cr * 0.8), lx, cy + sgn * h, C.ink, 1.6)
          : P(`M${lx} ${cy + sgn * (62 - cr * 0.8)} q6 ${sgn * 3} 0 ${sgn * 6} q-6 ${sgn * 3} 0 ${sgn * 6} q6 ${sgn * 3} 0 ${sgn * 2}`, { stroke: C.ink, w: 1.3 }))).join("");
        p += cil + part("suspensory ligaments", this.parts["suspensory ligaments"], lig) + part("lens", this.parts.lens, lensShape(lx, cy, h, g.t)) + retina;
        return { p, lx, cy, cx };
      };
      const a = panel(0, "near"), b = panel(280, "far");
      s += a.p + b.p;
      m.push(["lens", a.lx + 4, a.cy + 22, "T"], ["ciliary muscles", a.lx, a.cy - 62, "L"], ["suspensory ligaments", a.lx + 1, a.cy - 48, "L"], ["retina", a.cx + 70, a.cy + 30, "R"]);
      t.push([140, 26, "near object", { size: 12.5, weight: 700, fill: C.a2 }], [140, 236, "ciliary muscles contract; ligaments slacken", { size: 10 }], [140, 250, "lens thicker: refracts light strongly", { size: 10 }]);
      t.push([420, 26, "distant object", { size: 12.5, weight: 700, fill: C.a4 }], [420, 236, "ciliary muscles relax; ligaments pulled tight", { size: 10 }], [420, 250, "lens thinner: refracts light only slightly", { size: 10 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ myopia and hyperopia, uncorrected and corrected
T.eyeDefects = (() => {
  // focus position relative to the retina (x of the point the rays meet), uncorrected and corrected
  const G = { retina: 200, myopia: { focus: 170, fix: "concave" }, hyperopia: { focus: 236, fix: "convex" } };
  return {
    w: 560, h: 330,
    parts: {
      retina: "Light must be focused here to give a sharp image.",
      "concave lens": "A diverging spectacle lens: it corrects myopia (short sight).",
      "convex lens": "A converging spectacle lens: it corrects hyperopia (long sight).",
    },
    facts: {
      myopiaInFront: () => G.myopia.focus < G.retina && G.myopia.fix === "concave",
      hyperopiaBehind: () => G.hyperopia.focus > G.retina && G.hyperopia.fix === "convex",
    },
    draw() {
      let s = ""; const m = [], t = [];
      const cell = (ox, oy, kind, corrected) => {
        const g = G[kind], cy = oy + 78, cx = ox + 150, lx = ox + 104, rx = ox + G.retina - 40; let p = "";
        p += R(ox + 4, oy + 4, 268, 152, { fill: C.panel, stroke: kind === "myopia" ? C.a2 : C.a4, w: 1.2 }, 8);
        p += E(cx, cy, 52, 52, { fill: WHITE, stroke: C.ink, w: 2.4 });
        p += part("retina", this.parts.retina, P(backArc(cx, cy, 50, 70), { stroke: FLESH, w: 3.5 }));
        p += lensShape(lx, cy, 26, 8);
        const fx = corrected ? cx + 50 : ox + g.focus - 40 + 50 - 10, retinaX = cx + 50;
        let sx = ox + 14;
        if (corrected) {
          const sl = ox + 46, name = g.fix === "concave" ? "concave lens" : "convex lens";
          p += part(name, this.parts[name], lensShape(sl, cy, 30, 7, g.fix === "concave", { stroke: C.a3, fill: C.a3 }));
          sx = sl;
          // before the spectacle lens: parallel; after it: spreading (concave) or converging (convex)
          for (const dy of [-18, 18]) p += L(ox + 14, cy + dy, sl, cy + dy, YELLOW, 2);
          for (const dy of [-18, 18]) { const ny = cy + dy * (g.fix === "concave" ? 1.25 : 0.78); p += P(`M${sl} ${cy + dy} L${lx} ${ny} L${retinaX} ${cy}`, { stroke: YELLOW, w: 2 }); }
        } else {
          for (const dy of [-18, 18]) {
            if (fx <= retinaX) { const k = (retinaX - lx) / (fx - lx); p += P(`M${sx} ${cy + dy} L${lx} ${cy + dy} L${f1(lx + (fx - lx) * k)} ${f1(cy + dy - dy * k)}`, { stroke: YELLOW, w: 2 }); }
            else { const k = (retinaX - lx) / (fx - lx); p += P(`M${sx} ${cy + dy} L${lx} ${cy + dy} L${f1(retinaX)} ${f1(cy + dy - dy * k)}`, { stroke: YELLOW, w: 2 }) + P(`M${f1(retinaX)} ${f1(cy + dy - dy * k)} L${fx} ${cy}`, { stroke: YELLOW, w: 1.4, dash: "4 3" }); }
          }
          p += `<circle cx="${f1(fx)}" cy="${cy}" r="3.5" fill="${C.a3}"/>`;
        }
        return { p, cy, rx, cx };
      };
      const A = cell(0, 0, "myopia", false), B = cell(280, 0, "myopia", true), Cc = cell(0, 166, "hyperopia", false), D = cell(280, 166, "hyperopia", true);
      s += A.p + B.p + Cc.p + D.p;
      m.push(["retina", A.cx + 64, A.cy - 58, "T"], ["concave lens", 280 + 46, B.cy - 34, "T"], ["convex lens", 280 + 46, D.cy - 34, "T"]);
      t.push([138, 146, "myopia: focus in front of the retina", { size: 10.5, weight: 600 }], [418, 146, "corrected with a concave lens", { size: 10.5, weight: 600 }]);
      t.push([138, 312, "hyperopia: focus behind the retina", { size: 10.5, weight: 600 }], [418, 312, "corrected with a convex lens", { size: 10.5, weight: 600 }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the reflex arc: hand on a hot object, spinal cord, arm muscle
T.reflexArc = (() => {
  const G = { cord: { cx: 452, cy: 128, rx: 62, ry: 50 }, synapses: [[430, 112], [446, 152]], receptor: [92, 210], muscle: [164, 72] };
  const inCord = ([x, y]) => ((x - G.cord.cx) / G.cord.rx) ** 2 + ((y - G.cord.cy) / G.cord.ry) ** 2 < 1;
  return {
    w: 560, h: 290,
    parts: {
      stimulus: "A change in the environment, here heat from a hot object.",
      receptor: "Detects the stimulus and starts an impulse.",
      "sensory neurone": "Carries the impulse from the receptor to the spinal cord.",
      "spinal cord": "Part of the central nervous system; here the relay neurone passes the impulse on.",
      "relay neurone": "Carries the impulse from the sensory neurone to the motor neurone, inside the spinal cord.",
      synapse: "A gap between two neurones; a chemical diffuses across it to carry the signal on.",
      "motor neurone": "Carries the impulse from the spinal cord to the effector.",
      effector: "A muscle that contracts and pulls the hand away: the response.",
    },
    facts: { relayInCord: () => G.synapses.every(inCord), receptorOutside: () => !inCord(G.receptor) && !inCord(G.muscle), twoSynapses: () => G.synapses.length === 2 },
    draw() {
      const { cord } = G; let s = ""; const m = [];
      // arm and hand outline
      s += P("M20 52 L250 40 L262 92 L190 104 L118 210 L130 236 L64 246 L44 222 L90 116 Z", { fill: FLESH, op: 0.1, stroke: C.soft, w: 1.4 });
      // hot object under the hand
      s += part("stimulus", this.parts.stimulus, R(40, 252, 110, 18, { fill: RED, op: 0.3, stroke: RED, w: 1.4 }, 4) + P("M60 248 q4 -6 0 -12 M95 248 q4 -6 0 -12 M130 248 q4 -6 0 -12", { stroke: RED, w: 1.4 }));
      // effector muscle in the upper arm
      s += part("effector", this.parts.effector, E(G.muscle[0], G.muscle[1], 54, 17, { fill: FLESH, op: 0.5, stroke: FLESH, w: 1.6 }));
      // spinal cord cross-section with grey matter
      s += part("spinal cord", this.parts["spinal cord"], E(cord.cx, cord.cy, cord.rx, cord.ry, { fill: WHITE, stroke: C.ink, w: 2 }) + P(`M${cord.cx - 34} ${cord.cy - 28} Q${cord.cx} ${cord.cy - 4} ${cord.cx + 34} ${cord.cy - 28} Q${cord.cx + 14} ${cord.cy} ${cord.cx + 34} ${cord.cy + 28} Q${cord.cx} ${cord.cy + 6} ${cord.cx - 34} ${cord.cy + 28} Q${cord.cx - 14} ${cord.cy} ${cord.cx - 34} ${cord.cy - 28} Z`, { fill: C.line, op: 0.3, stroke: C.line, w: 1 }));
      // receptor in the fingertip
      s += part("receptor", this.parts.receptor, `<circle cx="${G.receptor[0]}" cy="${G.receptor[1]}" r="7" fill="${YELLOW}" stroke="${C.ink}" stroke-width="1.4"/>`);
      // neurones: sensory (receptor to cord), relay (inside cord), motor (cord to muscle)
      const [s1, s2] = G.synapses;
      s += part("sensory neurone", this.parts["sensory neurone"], P(`M${G.receptor[0] + 6} ${G.receptor[1] - 4} C200 196 300 210 ${cord.cx - 60} 190 C${cord.cx - 40} 180 ${s1[0] - 30} 150 ${s1[0] - 5} ${s1[1] + 2}`, { stroke: NERVE, w: 3 }) + `<circle cx="${cord.cx - 82}" cy="194" r="7" fill="${NERVE}" fill-opacity=".5" stroke="${NERVE}"/>`);
      s += part("relay neurone", this.parts["relay neurone"], P(`M${s1[0] + 5} ${s1[1] + 2} Q${s1[0] + 22} ${s1[1] + 18} ${s2[0] - 4} ${s2[1] - 4}`, { stroke: C.a4, w: 3 }));
      s += part("motor neurone", this.parts["motor neurone"], P(`M${s2[0] + 5} ${s2[1]} Q${cord.cx + 20} ${cord.cy + 30} ${cord.cx + 14} ${cord.cy + 14} M${cord.cx + 14} ${cord.cy + 14} C${cord.cx - 10} 70 330 60 ${G.muscle[0] + 50} ${G.muscle[1] - 2}`, { stroke: C.a1, w: 3 }));
      s += part("synapse", this.parts.synapse, G.synapses.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${WHITE}" stroke="${C.ink}" stroke-width="1.2" stroke-dasharray="2 2"/>`).join(""));
      // direction of the impulse
      s += AR(240, 205, 270, 206, NERVE, 2) + AR(330, 70, 300, 64, C.a1, 2);
      m.push(["stimulus", 100, 261, "L"], ["receptor", G.receptor[0], G.receptor[1], "L"], ["sensory neurone", 300, 204, "R"], ["spinal cord", cord.cx + 50, cord.cy - 36, "R"], ["relay neurone", s1[0] + 18, s1[1] + 16, "R"],
        ["synapse", s2[0], s2[1], "R"], ["motor neurone", 360, 64, "R"], ["effector", G.muscle[0] - 30, G.muscle[1], "L"]);
      const t = [[452, 66, "spinal cord, in section", { size: 10.5, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ the brain, from the side (front on the left)
T.brain = (() => {
  const G = { cortex: { cx: 196, cy: 120, rx: 150, ry: 96 }, cerebellum: { cx: 300, cy: 214, rx: 52, ry: 30 }, medulla: { x: 236, top: 200, bottom: 262 } };
  return {
    parts: {
      "cerebral cortex": "The folded outer layer of the brain: thinking, speech and decision-making.",
      cerebellum: "At the back, under the cortex: coordinates muscle activity and balance.",
      medulla: "At the base, joined to the spinal cord: controls automatic activities such as breathing and heart rate.",
      "spinal cord": "Carries impulses between the brain and the body.",
    },
    facts: {
      cerebellumAtBack: () => G.cerebellum.cx > G.cortex.cx && G.cerebellum.cy > G.cortex.cy,
      medullaAtBase: () => G.medulla.top > G.cortex.cy && G.medulla.x < G.cerebellum.cx,
    },
    draw() {
      const { cortex: c, cerebellum: b, medulla: md } = G; let s = ""; const m = [];
      // cerebrum outline with folds
      let folds = ""; const rnd = [0.2, 0.55, 0.35, 0.7, 0.45, 0.25, 0.6, 0.4];
      for (let i = 0; i < 8; i++) { const a = Math.PI * (0.12 + i * 0.1), x = c.cx + c.rx * 0.78 * Math.cos(a), y = c.cy - c.ry * 0.78 * Math.sin(a); folds += P(`M${f1(x)} ${f1(y)} q${f1(10 * rnd[i])} 14 -4 26 q-10 10 4 22`, { stroke: FLESH, w: 1.3, so: 0.7 }); }
      s += part("cerebral cortex", this.parts["cerebral cortex"], P(`M${c.cx - c.rx} ${c.cy + 20} C${c.cx - c.rx} ${c.cy - c.ry - 10} ${c.cx + c.rx} ${c.cy - c.ry - 10} ${c.cx + c.rx} ${c.cy + 10} C${c.cx + c.rx} ${c.cy + 60} ${c.cx + 80} ${c.cy + 80} ${c.cx + 40} ${c.cy + 70} C${c.cx} ${c.cy + 82} ${c.cx - 80} ${c.cy + 92} ${c.cx - c.rx} ${c.cy + 20} Z`, { fill: FLESH, op: 0.2, stroke: FLESH, w: 2.4 }) + folds);
      s += part("medulla", this.parts.medulla, P(`M${md.x - 16} ${md.top - 14} L${md.x + 18} ${md.top - 14} L${md.x + 12} ${md.bottom} L${md.x - 10} ${md.bottom} Z`, { fill: C.a4, op: 0.4, stroke: C.a4, w: 1.8 }));
      s += part("spinal cord", this.parts["spinal cord"], R(md.x - 9, md.bottom, 20, 34, { fill: C.a4, op: 0.18, stroke: C.a4, w: 1.4 }, 3));
      let stripes = ""; for (let i = -2; i <= 2; i++) stripes += P(`M${b.cx - b.rx * 0.8} ${b.cy + i * 9} Q${b.cx} ${b.cy + i * 9 - 6} ${b.cx + b.rx * 0.8} ${b.cy + i * 9}`, { stroke: C.a3, w: 1, so: 0.7 });
      s += part("cerebellum", this.parts.cerebellum, E(b.cx, b.cy, b.rx, b.ry, { fill: C.a3, op: 0.3, stroke: C.a3, w: 2 }) + stripes);
      m.push(["cerebral cortex", c.cx - 40, c.cy - 50, "L"], ["medulla", md.x, md.top + 20, "L"], ["spinal cord", md.x, md.bottom + 20, "L"], ["cerebellum", b.cx + 20, b.cy, "R"]);
      const t = [[60, 14, "front", { size: 11, fill: C.soft }], [370, 14, "back", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ skin: too hot and too cold
T.skinTemperature = (() => {
  const G = { hot: { vessel: 16, depth: 46, sweat: true }, cold: { vessel: 6, depth: 46, sweat: false } };
  return {
    w: 560, h: 280,
    parts: {
      "blood vessel": "Widens (vasodilation) when too hot and narrows (vasoconstriction) when too cold, changing how much blood flows near the skin surface.",
      "sweat gland": "Releases sweat when too hot; sweating stops when too cold.",
      sweat: "Evaporates from the skin, transferring energy to the surroundings.",
    },
    facts: { hotVesselWider: () => G.hot.vessel > G.cold.vessel, sweatOnlyWhenHot: () => G.hot.sweat && !G.cold.sweat },
    draw() {
      let s = ""; const m = [], t = [];
      const panel = (ox, k) => {
        const g = G[k], top = 70; let p = "";
        p += R(ox + 4, 8, 272, 264, { fill: C.panel, stroke: k === "hot" ? RED : BLUE, w: 1.4 }, 8);
        p += R(ox + 20, top, 240, 150, { fill: FLESH, op: 0.08, stroke: "none" }) + L(ox + 20, top, ox + 260, top, C.ink, 2.4);
        const vy = top + g.depth;
        p += part("blood vessel", this.parts["blood vessel"], P(`M${ox + 20} ${vy} L${ox + 260} ${vy}`, { stroke: C.ink, w: g.vessel + 3 }) + P(`M${ox + 20} ${vy} L${ox + 260} ${vy}`, { stroke: RED, w: g.vessel, so: 0.85 }));
        // sweat gland: a coiled tube with a duct to the surface
        const gx = ox + 200, gy = top + 112;
        p += part("sweat gland", this.parts["sweat gland"], P(`M${gx} ${top} L${gx} ${gy - 14} q-14 4 -8 12 q10 8 0 14 q-12 4 -2 10 q10 4 14 -8 q4 -12 -4 -14`, { stroke: C.a4, w: 2.4 }));
        if (g.sweat) p += part("sweat", this.parts.sweat, [0, 1, 2].map((i) => P(`M${gx - 22 + i * 22} ${top - 6} q-5 -8 0 -14 q5 6 0 14 Z`, { fill: BLUE, op: 0.6, stroke: BLUE, w: 1 })).join(""));
        if (k === "hot") p += [70, 130].map((x) => AR(ox + x, vy - 12, ox + x, top - 34, RED, 2)).join("");
        return { p, vy, gx, gy, top };
      };
      const a = panel(0, "hot"), b = panel(280, "cold");
      s += a.p + b.p;
      m.push(["blood vessel", 40, a.vy, "L"], ["sweat gland", a.gx - 4, a.gy + 2, "T"], ["sweat", a.gx + 22, a.top - 14, "R"]);
      t.push([140, 26, "too hot", { size: 12.5, weight: 700, fill: RED }], [140, 240, "vessels near the surface dilate; sweat", { size: 10 }], [140, 254, "more energy transferred to the surroundings", { size: 10 }]);
      t.push([420, 26, "too cold", { size: 12.5, weight: 700, fill: BLUE }], [420, 240, "vessels constrict; no sweat; shivering", { size: 10 }], [420, 254, "less energy transferred to the surroundings", { size: 10 }]);
      t.push([100, 46, "energy out", { size: 10, fill: RED }]);
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ endocrine glands, on a female and a male outline
T.endocrineGlands = (() => {
  // y positions down the body (head at the top); the facts compare them
  const G = { head: 50, neck: 92, pituitary: 60, thyroid: 94, pancreas: 150, adrenal: 168, kidney: 186, ovary: 232, testes: 272 };
  const body = (ox) => P(`M${ox + 70} ${G.neck - 12} L${ox + 70} 100 L${ox + 30} 108 L${ox + 22} 196 L${ox + 34} 196 L${ox + 40} 128 L${ox + 44} 250 L${ox + 54} 318 L${ox + 74} 318 L${ox + 80} 262 L${ox + 86} 318 L${ox + 106} 318 L${ox + 116} 250 L${ox + 120} 128 L${ox + 126} 196 L${ox + 138} 196 L${ox + 130} 108 L${ox + 90} 100 L${ox + 90} ${G.neck - 12}`, { fill: FLESH, op: 0.06, stroke: C.soft, w: 1.4 }) + E(ox + 80, G.head, 28, 32, { fill: FLESH, op: 0.06, stroke: C.soft, w: 1.4 });
  return {
    w: 420, h: 330,
    parts: {
      "pituitary gland": "At the base of the brain: the 'master gland', whose hormones act on other glands.",
      thyroid: "In the neck: makes thyroxine.",
      "adrenal gland": "On top of each kidney: makes adrenaline.",
      pancreas: "Below the stomach: makes insulin and glucagon, which control blood glucose.",
      ovary: "In females: makes oestrogen and releases eggs.",
      testes: "In males: make testosterone and sperm.",
    },
    facts: {
      pituitaryInHead: () => G.pituitary < G.neck - 12,
      thyroidInNeck: () => Math.abs(G.thyroid - G.neck) < 8,
      adrenalOnKidney: () => G.adrenal < G.kidney && G.kidney - G.adrenal < 24,
    },
    draw() {
      let s = ""; const m = [];
      for (const ox of [40, 240]) {
        s += body(ox);
        s += E(ox + 62, G.kidney, 8, 13, { fill: C.line, op: 0.18, stroke: C.line, w: 1 }) + E(ox + 98, G.kidney, 8, 13, { fill: C.line, op: 0.18, stroke: C.line, w: 1 });
        s += part("pituitary gland", this.parts["pituitary gland"], `<circle cx="${ox + 80}" cy="${G.pituitary}" r="5" fill="${C.a3}" stroke="${C.ink}" stroke-width="1"/>`);
        s += part("thyroid", this.parts.thyroid, P(`M${ox + 72} ${G.thyroid - 4} q8 10 16 0 l0 8 q-8 -4 -16 0 Z`, { fill: C.a4, op: 0.7, stroke: C.ink, w: 1 }));
        s += part("adrenal gland", this.parts["adrenal gland"], [62, 98].map((x) => P(`M${ox + x - 7} ${G.adrenal + 4} L${ox + x} ${G.adrenal - 5} L${ox + x + 7} ${G.adrenal + 4} Z`, { fill: C.a1, op: 0.7, stroke: C.ink, w: 1 })).join(""));
        s += part("pancreas", this.parts.pancreas, P(`M${ox + 62} ${G.pancreas + 4} Q${ox + 84} ${G.pancreas - 6} ${ox + 104} ${G.pancreas - 2} Q${ox + 108} ${G.pancreas + 4} ${ox + 102} ${G.pancreas + 6} Q${ox + 84} ${G.pancreas + 4} ${ox + 64} ${G.pancreas + 10} Z`, { fill: YELLOW, op: 0.75, stroke: C.ink, w: 1 }));
      }
      s += part("ovary", this.parts.ovary, [62, 98].map((x) => E(40 + x, G.ovary, 6, 5, { fill: FLESH, op: 0.7, stroke: C.ink, w: 1 })).join(""));
      s += part("testes", this.parts.testes, [74, 86].map((x) => E(240 + x, G.testes, 6, 7, { fill: FLESH, op: 0.7, stroke: C.ink, w: 1 })).join(""));
      m.push(["pituitary gland", 120, G.pituitary, "L"], ["thyroid", 120, G.thyroid, "L"], ["pancreas", 104, G.pancreas + 2, "L"], ["adrenal gland", 102, G.adrenal, "L"], ["ovary", 102, G.ovary, "L"], ["testes", 332, G.testes, "R"]);
      const t = [[120, 326, "female", { size: 11, fill: C.soft }], [320, 326, "male", { size: 11, fill: C.soft }]];
      return { s, m, t };
    },
  };
})();

// ------------------------------------------------------------------ kidney dialysis: blood and dialysis fluid either side of a membrane
T.dialysis = (() => {
  const G = { blood: { urea: 3 }, fluid: { urea: 0 } };
  return {
    w: 560, h: 230,
    parts: {
      blood: "The patient's blood, passing through the machine; it carries urea and other wastes.",
      membrane: "A thin membrane between the blood and the fluid: wastes such as urea diffuse across it.",
      "dialysis fluid": "Starts with no urea, so urea diffuses into it from the blood.",
      urea: "Diffuses from the blood, where it is concentrated, into the dialysis fluid.",
    },
    facts: { ureaOut: () => G.blood.urea > G.fluid.urea },
    draw() {
      let s = ""; const m = [], t = [];
      s += part("blood", this.parts.blood, R(40, 40, 480, 60, { fill: RED, op: 0.16, stroke: RED, w: 1.6 }, 6));
      s += part("dialysis fluid", this.parts["dialysis fluid"], R(40, 116, 480, 60, { fill: BLUE, op: 0.12, stroke: BLUE, w: 1.6 }, 6));
      s += part("membrane", this.parts.membrane, L(40, 108, 520, 108, C.ink, 2.4, "6 4"));
      for (let i = 0; i < 9; i++) s += `<circle cx="${70 + i * 52}" cy="${60 + (i % 2) * 18}" r="6" fill="${RED}" fill-opacity=".7"/>`;
      let u = ""; for (const x of [150, 270, 390]) u += `<circle cx="${x}" cy="86" r="3.4" fill="${C.a4}"/><circle cx="${x + 14}" cy="90" r="3.4" fill="${C.a4}"/>` + AR(x + 7, 94, x + 7, 136, C.a4, 1.8) + `<circle cx="${x + 7}" cy="150" r="3.4" fill="${C.a4}"/>`;
      s += part("urea", this.parts.urea, u);
      m.push(["blood", 60, 50, "L"], ["membrane", 520, 108, "R"], ["dialysis fluid", 60, 160, "L"], ["urea", 404, 90, "R"]);
      t.push([280, 206, "urea diffuses from the blood into the fluid; blood cells stay in the blood", { size: 10.5 }]);
      return { s, m, t };
    },
  };
})();
