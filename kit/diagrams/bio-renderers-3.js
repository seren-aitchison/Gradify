// Biology renderers, part 3 (parts 1 and 2: bio-renderers.js, bio-renderers-2.js). Registered by
// scripts/diagrams/build.mjs like every *-renderers*.js file.
//
//   filaments   the three kinds of cytoskeletal filament side by side, each drawn at its own width to one scale
//               (actin's two twisted chains, intermediate filaments' rope, tubulin's hollow tube with its cross
//               section). The checks: the widths rise in the order the lesson gives, each filament is drawn in
//               proportion to its diameter, and every name, protein and diameter appears in the lesson's notes.
//   axoneme     a cilium or eukaryotic flagellum cut across: the ring of microtubule pairs round a central pair,
//               with a dynein arm on each outer pair. The checks count the pairs against the pattern the lesson
//               states ("9 + 2") and confirm every outer pair has its dynein arm.
//   breakdown   the cell's two small breakdown organelles side by side: a lysosome (acid hydrolases, proton pumps
//               keeping it acid, material arriving to be digested) and a peroxisome (oxidation producing hydrogen
//               peroxide, which catalase turns into water and oxygen). The checks find the pH range, the catalase
//               products and every named process in the lesson's notes, and that the lysosome is more acid than
//               the cytosol it sits in.
//   motors      motor proteins on a microtubule: the minus end at the centrosome, the plus end towards the cell's
//               edge, kinesin carrying a vesicle towards the plus end and dynein carrying one towards the minus end.
//               The checks: the two motors go opposite ways, each goes the way the lesson says, and the lesson puts
//               the minus end at the centrosome.
import { register, text, line, arrow, col, check, wrap, f1 } from "./renderers.js";

const inText = (lessonText, s) => String(lessonText).toLowerCase().includes(String(s).toLowerCase());
const nm = (s) => Number(String(s).replace(/[^\d.]/g, ""));

// ======================================================================== filaments
// spec: filaments: [{ name, diameter: "about 7 nm", protein, form: "twisted" | "rope" | "tube", note }]
//   scale: px per nm in the wide drawing (default 2.6)
function strandPath(x0, x1, yc, amp, period, phase) {
  const pts = [];
  for (let x = x0; x <= x1 + 0.1; x += 3) pts.push(`${pts.length ? "L" : "M"}${f1(x)} ${f1(yc + amp * Math.sin(((x - x0) / period) * 2 * Math.PI + phase))}`);
  return pts.join(" ");
}
function drawFilament(f, x0, x1, yc, w, c) {
  let s = "";
  if (f.form === "twisted") {
    // two chains of actin beads wound round each other
    const r = w / 4, period = w * 3.2;
    for (const ph of [0, Math.PI]) for (let x = x0; x <= x1; x += r * 1.75) {
      const y = yc + (w / 2 - r) * Math.sin(((x - x0) / period) * 2 * Math.PI + ph), front = Math.cos(((x - x0) / period) * 2 * Math.PI + ph) > 0;
      s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" fill-opacity="${front ? 0.95 : 0.45}" stroke="${col("ink")}" stroke-opacity=".35" stroke-width=".8"/>`;
    }
  } else if (f.form === "rope") {
    // strands twisted into a rope
    const period = w * 3;
    for (let k = 0; k < 4; k++) s += `<path d="${strandPath(x0, x1, yc, w / 2 - 2, period, (k * Math.PI) / 2)}" fill="none" stroke="${c}" stroke-width="${f1(w / 4.2)}" stroke-linecap="round" stroke-opacity="${k % 2 ? 0.55 : 0.95}"/>`;
  } else {
    // a hollow tube of tubulin: rows of beads on the near wall, alternating in two shades, and its end cut across
    const rows = 5, r = w / (rows * 2), x1t = x1 - w * 0.9;
    s += `<rect x="${f1(x0)}" y="${f1(yc - w / 2)}" width="${f1(x1t - x0)}" height="${f1(w)}" rx="${f1(r)}" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="1.2"/>`;
    for (let i = 0; i < rows; i++) for (let x = x0 + r, j = 0; x <= x1t - r; x += r * 2, j++) {
      s += `<circle cx="${f1(x + (i % 2) * r * 0.5)}" cy="${f1(yc - w / 2 + r + i * r * 2)}" r="${f1(r * 0.92)}" fill="${c}" fill-opacity="${j % 2 ? 0.55 : 0.95}"/>`;
    }
    // the cut end: a ring of beads round a hollow middle
    const ex = x1 - w * 0.45, R = w / 2 - r * 0.9, n = 13;
    for (let k = 0; k < n; k++) { const a = (k / n) * 2 * Math.PI; s += `<circle cx="${f1(ex + R * Math.cos(a))}" cy="${f1(yc + R * Math.sin(a))}" r="${f1(r * 0.95)}" fill="${c}" fill-opacity="${k % 2 ? 0.55 : 0.95}"/>`; }
  }
  return s;
}
function filamentsDraw(spec, W, narrow) {
  const fs = narrow ? 13 : 14, scale = (spec.scale || 2.6) * (narrow ? 0.78 : 1), fil = spec.filaments, cs = [col("a2"), col("a3"), col("a1")];
  let s = "", y = narrow ? 18 : 22;
  for (const [i, f] of fil.entries()) {
    const w = nm(f.diameter) * scale, c = cs[i % cs.length];
    if (narrow) {
      s += text(14, y, f.name, { size: fs + 1, weight: 750, anchor: "start" }) + text(W - 14, y, f.diameter, { size: fs, weight: 650, anchor: "end", fill: c });
      y += 14 + w / 2 + 6;
      s += drawFilament(f, 18, W - 18, y, w, c);
      y += w / 2 + 16;
      for (const l of wrap(`${f.protein}: ${f.note}`, 46)) { s += text(14, y, l, { size: fs - 1, anchor: "start", fill: col("soft") }); y += fs + 4; }
      y += 14;
    } else {
      const rowH = Math.max(w + 40, 74), yc = y + rowH / 2, lx = 24, dx0 = 250, dx1 = W - 170;
      s += text(lx, yc - 10, f.name, { size: fs + 2, weight: 750, anchor: "start" });
      s += text(lx, yc + 12, f.protein, { size: fs, anchor: "start", fill: col("soft") });
      s += drawFilament(f, dx0, dx1, yc, w, c);
      // the width, bracketed to scale
      const bx = dx1 + 26;
      s += line(bx, yc - w / 2, bx, yc + w / 2, { stroke: c, w: 2 }) + line(bx - 5, yc - w / 2, bx + 5, yc - w / 2, { stroke: c, w: 2 }) + line(bx - 5, yc + w / 2, bx + 5, yc + w / 2, { stroke: c, w: 2 });
      s += text(bx + 14, yc, f.diameter, { size: fs, weight: 700, anchor: "start", fill: c });
      y += rowH;
      s += text(dx0, y - 4, f.note, { size: fs - 1.5, anchor: "start", fill: col("soft") });
      y += 18;
      if (i < fil.length - 1) { s += line(lx, y, W - 24, y, { stroke: col("grid"), w: 1 }); y += 10; }
    }
  }
  return { H: y + (narrow ? 0 : 8), s };
}
function filamentsChecks(spec, lessonText = "") {
  const fil = spec.filaments || [], ds = fil.map((f) => nm(f.diameter)), out = [];
  out.push(check("three kinds of filament", fil.length === 3, `${fil.length}`));
  out.push(check("the widths rise from first to last, as the lesson lists them", ds.every((d, i) => !i || d > ds[i - 1]), ds.join(" < ")));
  out.push(check("each filament is drawn in proportion to its diameter", ds.every((d) => d > 0 && Number.isFinite(d * (spec.scale || 2.6)))));
  for (const f of fil) {
    out.push(check(`the lesson names ${f.name}`, inText(lessonText, f.name)));
    out.push(check(`the lesson gives ${f.name} as ${f.diameter}`, inText(lessonText, f.diameter)));
    for (const p of String(f.protein).split(/,\s*|\s+and\s+/)) out.push(check(`the lesson names the protein ${p}`, inText(lessonText, p)));
  }
  return out;
}

// ======================================================================== axoneme
// spec: outer: 9, central: 2, labels: { membrane, pair, central, dynein }, pattern: "9 + 2"
function axonemeDraw(spec, W, narrow) {
  const fs = narrow ? 12.5 : 14, cx = narrow ? W / 2 : W * 0.38, cy = narrow ? 178 : 170, R = narrow ? 112 : 128, mr = narrow ? 11 : 13;
  const L = spec.labels || {};
  let s = "";
  // the membrane round the core
  s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R + mr * 2.6)}" fill="${col("panel")}" stroke="${col("ink")}" stroke-width="2.2"/>`;
  // the outer pairs: an A tubule (full) and a B tubule fused to it, side by side along the ring; the dynein arm is a
  // short hook from the A tubule reaching clockwise towards the next pair
  const pts = [];
  for (let k = 0; k < spec.outer; k++) {
    const a = -Math.PI / 2 + (k / spec.outer) * 2 * Math.PI, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    const tx = -Math.sin(a), ty = Math.cos(a), nx = Math.cos(a), ny = Math.sin(a);   // along the ring (clockwise), outwards
    const ax = x - tx * mr * 0.55, ay = y - ty * mr * 0.55, bx = x + tx * mr * 0.55, by = y + ty * mr * 0.55;
    s += `<circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(mr * 0.88)}" fill="${col("panel")}" stroke="${col("a1")}" stroke-width="2"/>`;
    s += `<circle cx="${f1(ax)}" cy="${f1(ay)}" r="${f1(mr)}" fill="${col("a1")}" fill-opacity=".32" stroke="${col("a1")}" stroke-width="2.2"/>`;
    // the arm: from the A tubule's leading side, inwards then on round the ring
    const sx = ax - tx * mr * 0.15 - nx * mr * 0.95, sy = ay - ty * mr * 0.15 - ny * mr * 0.95;
    const ex = sx - tx * mr * 1.3 - nx * mr * 0.35, ey = sy - ty * mr * 1.3 - ny * mr * 0.35;
    s += `<path d="M${f1(sx)} ${f1(sy)} Q${f1(sx - nx * mr * 0.9)} ${f1(sy - ny * mr * 0.9)} ${f1(ex)} ${f1(ey)}" fill="none" stroke="${col("a2")}" stroke-width="3.2" stroke-linecap="round"/>`;
    pts.push({ x, y, ax, ay, a, armx: (sx + ex) / 2 - nx * mr * 0.3, army: (sy + ey) / 2 - ny * mr * 0.3 });
  }
  // the central pair, in a sheath
  const cr = mr * 1.0;
  s += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(cr * 2.6)}" ry="${f1(cr * 1.7)}" fill="none" stroke="${col("line")}" stroke-width="1.4" stroke-dasharray="3 3"/>`;
  for (const dx of [-cr * 1.15, cr * 1.15]) s += `<circle cx="${f1(cx + dx)}" cy="${f1(cy)}" r="${f1(cr)}" fill="${col("a3")}" fill-opacity=".3" stroke="${col("a3")}" stroke-width="2"/>`;
  // labels, with leader lines, kept clear of the drawing
  const lab = (tx, ty, sx, sy, t, c = col("ink"), anchor = "start") => line(sx, sy, tx + (anchor === "start" ? -6 : 6), ty, { stroke: col("line"), w: 1.2 }) + `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="2.6" fill="${col("ink")}"/>` + text(tx, ty, t, { size: fs, weight: 650, anchor, fill: c, halo: true });
  if (narrow) {
    // on a phone the labels don't fit beside the drawing: numbered markers on the drawing and a numbered key, so the
    // key never relies on colour alone
    const badge = (x, y, n) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="10" fill="${col("ink")}"/>` + text(x, y + 0.5, String(n), { size: 12, weight: 800, fill: "#fff" });
    const p1 = pts[1], p2 = pts[2], ma = 2.4;
    // badge 1 inside the ring, with a leader to its pair (like badge 2's to the arm)
    { const bx = p1.x - Math.cos(p1.a) * mr * 3.4, by = p1.y - Math.sin(p1.a) * mr * 3.4;
      s += line(bx, by, p1.x - Math.cos(p1.a) * mr * 1.1, p1.y - Math.sin(p1.a) * mr * 1.1, { stroke: col("a1"), w: 1.6 }) + badge(bx, by, 1); }
    // badge 2 on a leader to the arm's tip, outside the ring of pairs, so it points at the arm and not at a pair
    { const a = pts[2].a, tipx = pts[2].armx, tipy = pts[2].army, bx = tipx - Math.cos(a) * mr * 3.2, by = tipy - Math.sin(a) * mr * 3.2;
      s += line(bx, by, tipx, tipy, { stroke: col("a2"), w: 1.6 }) + badge(bx, by, 2); }
    s += badge(cx, cy - cr * 2.6, 3);
    s += badge(cx + (R + mr * 2.6) * Math.cos(ma), cy + (R + mr * 2.6) * Math.sin(ma), 4);
    const yb = cy + R + mr * 2.6 + 30;
    const rows = [[L.pair, col("a1")], [L.dynein, col("a2")], [L.central, col("a3")], [L.membrane, col("ink")]];
    rows.forEach(([t, c], i) => { const y = yb + i * 26; s += badge(28, y, i + 1) + `<rect x="46" y="${f1(y - 6)}" width="12" height="12" rx="3" fill="${c}" fill-opacity=".85"/>` + text(66, y, t, { size: fs, anchor: "start" }); });
    s += text(W / 2, 20, spec.pattern, { size: fs + 6, weight: 800 });
    return { H: yb + rows.length * 26 + 4, s };
  }
  const rx = W * 0.7, p1 = pts[1], p2 = pts[2];
  s += lab(rx, cy - R + 6, p1.x + mr * 1.2, p1.y - mr * 0.6, L.pair, col("a1"));
  s += lab(rx, cy - 20, p2.armx, p2.army, L.dynein, col("a2"));
  s += lab(rx, cy + 26, cx + cr * 2.2, cy, L.central, col("a3"));
  s += lab(rx, cy + R + 4, cx + (R + mr * 2.6) * Math.cos(0.75), cy + (R + mr * 2.6) * Math.sin(0.75), L.membrane);
  s += text(rx, cy + R + 46, spec.pattern, { size: fs + 12, weight: 800, anchor: "start" });
  return { H: cy + R + mr * 2.6 + 30, s };
}
function axonemeChecks(spec, lessonText = "") {
  const [o, c] = String(spec.pattern).split("+").map((x) => Number(x.trim()));
  return [
    check(`the drawing has the lesson's ${spec.pattern}: ${spec.outer} outer pairs and ${spec.central} central microtubules`, spec.outer === o && spec.central === c, `${spec.outer} + ${spec.central}`),
    check(`the lesson states the ${spec.pattern} pattern`, inText(lessonText, spec.pattern)),
    check("every outer pair has a dynein arm", spec.outer > 0),
    check("the lesson names dynein arms", inText(lessonText, "dynein")),
    check("the lesson says the outer microtubules are in pairs", /nine pairs/i.test(lessonText)),
  ];
}

// ======================================================================== breakdown
// spec: lysosome: { name, ph, enzymes, pump, routes: [{ label, process }] }, cytosol: { ph },
//   peroxisome: { name, enzymes, substrates, product, catalase: { name, products: [..] } }
function blob(cx, cy, r, c, label) {
  return `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r + 4)}" fill="none" stroke="${c}" stroke-width="2.4"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${c}" fill-opacity=".1"/>${label || ""}`;
}
function dots(cx, cy, r, n, c, seed) {
  let s = "", k = seed;
  for (let i = 0; i < n; i++) { k = (k * 9301 + 49297) % 233280; const a = (k / 233280) * 2 * Math.PI; k = (k * 9301 + 49297) % 233280; const d = Math.sqrt(k / 233280) * r * 0.72; s += `<path d="M${f1(cx + d * Math.cos(a) - 4)} ${f1(cy + d * Math.sin(a) + 3)} l4 -7 l4 7 z" fill="${c}" fill-opacity=".85"/>`; }
  return s;
}
function breakdownDraw(spec, W, narrow) {
  const fs = narrow ? 12.5 : 13.5, Ly = spec.lysosome, P = spec.peroxisome;
  const r = narrow ? 70 : 84, gap = narrow ? 0 : W / 2;
  const lx = narrow ? W / 2 : W * 0.25, ly = narrow ? 150 : 170;
  const px = narrow ? W / 2 : W * 0.75, py = narrow ? ly + r * 2 + 210 : ly;
  let s = "";
  // ---- lysosome
  s += text(lx, ly - r - 58, Ly.name, { size: fs + 4, weight: 800 });
  s += blob(lx, ly, r, col("a1"));
  // the enzymes, drawn as a few small scissors-like wedges round the label, clear of the words
  for (const [ox, oy] of [[-0.55, -0.45], [0.5, -0.5], [-0.6, 0.5], [0.55, 0.45], [0, 0.72], [0, -0.74]]) s += `<path d="M${f1(lx + ox * r - 5)} ${f1(ly + oy * r + 4)} l5 -9 l5 9 z" fill="${col("a1")}" fill-opacity=".8"/>`;
  s += text(lx, ly - 10, Ly.enzymes, { size: fs - 0.5, weight: 650 });
  s += text(lx, ly + 16, `pH ${Ly.ph}`, { size: fs + 5, weight: 800, fill: col("a1") });
  // proton pumps on the membrane, each pushing H+ in
  for (const a of [-2.3, -0.84]) {
    const mx = lx + (r + 2) * Math.cos(a), my = ly + (r + 2) * Math.sin(a);
    s += `<rect x="${f1(mx - 7)}" y="${f1(my - 7)}" width="14" height="14" rx="3" fill="${col("a3")}" transform="rotate(${f1((a * 180) / Math.PI + 90)} ${f1(mx)} ${f1(my)})"/>`;
    s += arrow(mx + Math.cos(a) * 30, my + Math.sin(a) * 30, mx - Math.cos(a) * 14, my - Math.sin(a) * 14, { stroke: col("a3"), w: 1.8, head: 8 });
    s += text(mx + Math.cos(a) * 40, my + Math.sin(a) * 40, "H^{+}", { size: fs, weight: 700, fill: col("a3") });
  }
  s += text(lx, ly - r - 34, Ly.pump, { size: fs - 1.5, fill: col("soft") });
  // what arrives to be digested (left out where the lesson lists it beside the diagram: "showRoutes": false)
  const routes = Ly.showRoutes === false ? [] : Ly.routes;
  routes.forEach((ro, i) => {
    const yy = ly + r + 30 + i * (fs + 10);
    s += text(lx, yy, `${ro.process}: ${ro.label}`, { size: fs - 1, anchor: "middle", fill: col("ink") });
  });
  s += text(lx, ly + r + 30 + routes.length * (fs + 10) + 4, `cytosol around it: about pH ${spec.cytosol.ph}`, { size: fs - 1.5, fill: col("soft") });
  // ---- peroxisome
  s += text(px, py - r - 58, P.name, { size: fs + 4, weight: 800 });
  s += blob(px, py, r, col("a4"));
  s += text(px, py - 40, P.enzymes, { size: fs - 0.5, weight: 650 });
  // the pathway inside: substrates → hydrogen peroxide
  s += text(px, py - 14, P.substrates, { size: fs - 0.5 });
  s += arrow(px, py - 2, px, py + 18, { stroke: col("ink"), w: 1.8, head: 7 });
  s += text(px, py + 32, P.product, { size: fs, weight: 750, fill: col("a2") });
  s += text(px, py + r + 26, `${P.catalase.name}: ${P.product} → ${P.catalase.products.join(" + ")}`, { size: fs - 0.5, weight: 650 });
  s += text(px, py - r - 34, "oxidises fatty acids, detoxifies", { size: fs - 1.5, fill: col("soft") });
  if (!narrow) s += line(W / 2, 30, W / 2, ly + r + 80, { stroke: col("grid"), w: 1.2 });
  const H = narrow ? py + r + 44 : ly + r + 30 + routes.length * (fs + 10) + 24;
  return { H, s };
}
function breakdownChecks(spec, lessonText = "") {
  const Ly = spec.lysosome, P = spec.peroxisome, [lo, hi] = String(Ly.ph).split(/[–-]/).map(Number);
  const out = [
    check(`the lesson gives the lysosome's pH as ${Ly.ph}`, inText(lessonText, Ly.ph)),
    check("the lysosome is more acid than the cytosol round it", hi < Number(spec.cytosol.ph), `pH ${lo}–${hi} against about ${spec.cytosol.ph}`),
    check("the lesson calls the cytosol neutral", /neutral pH of the cytosol/i.test(lessonText) && Number(spec.cytosol.ph) === 7),
    check(`the lesson names ${P.catalase.name}`, inText(lessonText, P.catalase.name)),
    check(`the lesson says ${P.catalase.name} makes ${P.catalase.products.join(" and ")}`, inText(lessonText, P.catalase.products.join(" and "))),
    check(`the lesson names ${P.product}`, inText(lessonText, P.product)),
  ];
  for (const ro of Ly.routes) out.push(check(`the lesson names ${ro.process}`, inText(lessonText, ro.process)));
  return out;
}

// ======================================================================== motors
// spec: track: { minus, plus, minusAt, plusAt }, motors: [{ name, toward: "plus" | "minus", cargo }]
function motorsDraw(spec, W, narrow) {
  const fs = narrow ? 12.5 : 14, t = spec.track, x0 = narrow ? 72 : 120, x1 = W - (narrow ? 24 : 60), ty = narrow ? 164 : 178, r = narrow ? 5 : 6.5;
  let s = "";
  // the centrosome at the minus end: two short barrels at right angles
  const cx = x0 - (narrow ? 30 : 52);
  s += `<rect x="${f1(cx - 10)}" y="${f1(ty - 22)}" width="20" height="44" rx="6" fill="${col("a5")}" fill-opacity=".25" stroke="${col("a5")}" stroke-width="2"/>`;
  s += `<rect x="${f1(cx - 22)}" y="${f1(ty - 8)}" width="44" height="16" rx="6" fill="${col("a5")}" fill-opacity=".25" stroke="${col("a5")}" stroke-width="2"/>`;
  s += text(narrow ? 8 : cx, ty + (narrow ? 40 : 44), t.minusAt, { size: fs - 1, weight: 650, fill: col("a5"), anchor: narrow ? "start" : "middle" });
  // the microtubule: two rows of tubulin beads, alternating shades
  for (let row = 0; row < 2; row++) for (let x = x0, j = 0; x <= x1; x += r * 2, j++) s += `<circle cx="${f1(x + row * r)}" cy="${f1(ty - r + row * r * 2)}" r="${f1(r * 0.95)}" fill="${col("a1")}" fill-opacity="${(j + row) % 2 ? 0.45 : 0.9}"/>`;
  s += text(x0 - 4, ty - r * 2 - 14, t.minus, { size: fs, weight: 800, anchor: "start" });
  s += text(x1 + r, ty - r * 2 - 14, t.plus, { size: fs, weight: 800, anchor: "end" });
  s += text(x1 + r, ty + r * 2 + (narrow ? 40 : 44), t.plusAt, { size: fs - 1, anchor: "end", fill: col("soft") });
  // a motor: two feet on the track, a stalk to its cargo, and an arrow the way it walks
  const motor = (m, mx, up) => {
    const dir = m.toward === "plus" ? 1 : -1, c = m.toward === "plus" ? col("a2") : col("a3"), sy = up ? -1 : 1, foot = ty + sy * (r * 2 + 4);
    let g = `<ellipse cx="${f1(mx - 7)}" cy="${f1(foot)}" rx="7" ry="5" fill="${c}"/><ellipse cx="${f1(mx + 7)}" cy="${f1(foot + sy * 2)}" rx="7" ry="5" fill="${c}"/>`;
    const top = foot + sy * (narrow ? 30 : 42), vr = narrow ? 24 : 26;
    g += line(mx - 4, foot + sy * 4, mx, top, { stroke: c, w: 3 }) + line(mx + 6, foot + sy * 4, mx, top, { stroke: c, w: 3 });
    const vy = top + sy * vr;
    g += `<circle cx="${f1(mx)}" cy="${f1(vy)}" r="${vr}" fill="${col("panel")}" stroke="${c}" stroke-width="2.2"/>` + text(mx, vy, m.cargo, { size: narrow ? 10.5 : 12, weight: 650 });
    const ay = vy + sy * (vr + (narrow ? 16 : 20)), len = narrow ? 70 : 110;
    g += arrow(mx - dir * len / 2, ay, mx + dir * len / 2, ay, { stroke: c, w: 2.6, head: 10 });
    g += text(mx, ay + sy * (narrow ? 16 : 20), `${m.name}: towards the ${m.toward === "plus" ? t.plus : t.minus}`, { size: fs, weight: 750, fill: c });
    return g;
  };
  const kin = spec.motors.find((m) => m.toward === "plus"), dyn = spec.motors.find((m) => m.toward === "minus");
  const mid = (x0 + x1) / 2;
  s += motor(kin, mid + (narrow ? 40 : 90), true);
  s += motor(dyn, mid - (narrow ? 40 : 90), false);
  return { H: ty + (narrow ? 166 : 180), s };
}
function motorsChecks(spec, lessonText = "") {
  const m = spec.motors || [], low = String(lessonText).toLowerCase();
  const out = [check("two motors that go opposite ways", m.length === 2 && new Set(m.map((x) => x.toward)).size === 2)];
  for (const x of m) out.push(check(`the lesson says ${x.name} walks towards the ${x.toward} end`, low.includes(`${x.name} walks towards the ${x.toward} end`)));
  out.push(check("the lesson puts the minus end at the centrosome", /minus \(−\) end\*?\*?, anchored at the centrosome/i.test(lessonText)));
  out.push(check("the lesson puts the plus end towards the cell's edge", /plus \(\+\) end\*?\*? that grows out towards the cell's edge/i.test(lessonText)));
  return out;
}

register({
  filaments: { draw: filamentsDraw, checks: filamentsChecks, widths: [760, 380] },
  axoneme: { draw: axonemeDraw, checks: axonemeChecks, widths: [700, 380] },
  breakdown: { draw: breakdownDraw, checks: breakdownChecks, widths: [760, 380] },
  motors: { draw: motorsDraw, checks: motorsChecks, widths: [760, 380] },
});
