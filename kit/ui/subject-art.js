// Subject illustrations: the big drawing for a subject's hero (a subject site's course card, a course home, a lesson
// header). Drawn as an adult textbook would: an anatomical heart for medicine, a brain with its lobes blended, a DNA helix with its
// base pairs, a flask and a molecule, gears, a globe. Opaque fills shaded like an emoji (edges in each part's own deeper
// colour, never black) and strong colour, so each one reads at a glance in light and dark and on a coloured card. Decorative: the words beside them carry
// the meaning (aria-hidden on the <svg>, set by heroArt in kit/ui/art.js).
//
//   import { subjectArt, SUBJECT_ART } from "kit/ui/subject-art.js";
//   subjectArt("medicine")   → the inside of a 240 × 200 <svg> (its own <defs>, ids unique on the page), or "" if none
//
// Docs: docs/DESIGN-SYSTEM.md, "Subject illustrations".

let seq = 0;
const K = 'stroke="#1b1726" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"';
const KT = 'stroke="#1b1726" stroke-width=".85" stroke-linejoin="round" stroke-linecap="round"';
const r1 = (n) => Math.round(n * 10) / 10;
// colour helpers: an edge is the part's own darkest colour taken deeper, as an emoji draws it, never a black line
const hex = (c) => { const h = c.replace("#", ""), f = h.length === 3 ? [...h].map((x) => x + x).join("") : h; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const mix = (c, d, t) => "#" + hex(c).map((v, i) => Math.round(v + (hex(d)[i] - v) * t).toString(16).padStart(2, "0")).join("");
const EDGE = new Map();
// three stops: the lit colour, the body colour, and a deeper turn at the far edge, so a part looks rounded, not banded
const lin = (id, a, b, x2 = 0, y2 = 1) => (EDGE.set(id, mix(b, "#0d0a14", 0.34)), `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${mix(a, "#fff", 0.12)}"/><stop offset=".5" stop-color="${mix(a, b, 0.55)}"/><stop offset="1" stop-color="${mix(b, "#0d0a14", 0.12)}"/></linearGradient>`);
const rad = (id, a, b) => (EDGE.set(id, mix(b, "#0d0a14", 0.34)), `<radialGradient id="${id}" cx=".35" cy=".3" r=".8" fx=".3" fy=".24"><stop offset="0" stop-color="${mix(a, "#fff", 0.18)}"/><stop offset=".55" stop-color="${mix(a, b, 0.6)}"/><stop offset="1" stop-color="${mix(b, "#0d0a14", 0.14)}"/></radialGradient>`);
const shadow = (rx = 76) => `<ellipse cx="120" cy="179" rx="${rx}" ry="7" fill="#000" fill-opacity=".08"/><ellipse cx="120" cy="178" rx="${Math.round(rx * 0.72)}" ry="4" fill="#000" fill-opacity=".14"/>`;
const ball = (u, x, y, r, g) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${u}${g})" ${KT}/>`;

function gear(cx, cy, r, n, depth, rot = 0) {
  const P = (rr, a) => `${r1(cx + rr * Math.cos(a))} ${r1(cy + rr * Math.sin(a))}`;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = rot + (i * 2 * Math.PI) / n, w = Math.PI / n;
    pts.push(P(r, a - w * 0.55), P(r + depth, a - w * 0.3), P(r + depth, a + w * 0.3), P(r, a + w * 0.55));
  }
  return `M${pts.join("L")}Z`;
}

// the cortex's folds for one lobe: a labyrinth, as gyri are. A maze carved through a grid of jittered points (a random
// depth-first walk) gives long winding ridges that branch but never cross, with a groove wherever two neighbours are not
// joined. Laid out the same every time (a fixed seed)
function folds(seed, c = 12.5) {
  let r = seed * 7919 + 17;
  const rnd = () => ((r = (r * 1103515245 + 12345) % 2147483648) / 2147483648);
  const x0 = 36, y0 = 30, W = Math.ceil(176 / c), H = Math.ceil(126 / c);
  const P = Array.from({ length: W * H }, (_, n) => [x0 + (n % W) * c + (Math.floor(n / W) % 2) * 3 + (rnd() - 0.5) * 5.6, y0 + Math.floor(n / W) * c + (rnd() - 0.5) * 5.6]);
  const seen = new Set([0]), stack = [0], chains = [];
  let chain = [0];
  while (stack.length) {
    const n = stack.at(-1), i = n % W, j = Math.floor(n / W);
    const next = [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < W && b < H && !seen.has(b * W + a));
    if (!next.length) { stack.pop(); continue; }
    const [a, b] = next[Math.floor(rnd() * next.length)], m = b * W + a;
    seen.add(m); stack.push(m);
    if (chain.at(-1) === n) chain.push(m); else { chains.push(chain); chain = [n, m]; }
  }
  chains.push(chain);
  // each ridge is one smooth curve: straight to the first midpoint, then curving through every point to the next midpoint
  let d = "";
  for (const ch of chains) {
    const pts = ch.map((n) => P[n]), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], f = (p) => `${r1(p[0])} ${r1(p[1])}`;
    d += `M${f(pts[0])}`;
    if (pts.length === 2) { d += `L${f(pts[1])}`; continue; }
    d += `L${f(mid(pts[0], pts[1]))}`;
    for (let k = 1; k < pts.length - 1; k++) d += `Q${f(pts[k])} ${f(mid(pts[k], pts[k + 1]))}`;
    d += `L${f(pts.at(-1))}`;
  }
  return d;
}

// the cerebrum's outline: a rounded dome, fuller at the front, flatter underneath, with the temporal lobe bulging below
// and a notch where the lateral sulcus opens, its edge rippled by the gyri. Returns the path and the notch point
function cortex() {
  const pts = [], n = 96, cx = 120, cy = 88;
  let notch = [0, 0];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const rx = c < 0 ? 82 : 78, ry = s > 0 ? 40 : 54;
    const k = 1 + 0.024 * Math.sin(9 * t + 1) + 0.014 * Math.sin(17 * t + 2) + 0.2 * Math.exp(-(((t - 1.75) / 0.5) ** 2)) - 0.09 * Math.exp(-(((t - 2.5) / 0.12) ** 2));
    const p = [cx + rx * c * k, cy + ry * s * k];
    if (Math.abs(t - 2.5) < Math.PI / n) notch = p.map(r1);
    pts.push(p);
  }
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], f = (p) => `${r1(p[0])} ${r1(p[1])}`;
  let d = `M${f(mid(pts[n - 1], pts[0]))}`;
  for (let i = 0; i < n; i++) d += `Q${f(pts[i])} ${f(mid(pts[i], pts[(i + 1) % n]))}`;
  return { d: d + "Z", notch };
}

function helix() {
  // two strands a little out of phase (the major and minor grooves), each drawn in pieces so the half that faces you
  // passes over the other strand and the base pairs
  const cx = 120, A = 30, y0 = 16, y1 = 172, per = 104, PH = [0, Math.PI * 0.72];
  const tOf = (y) => ((y - y0) / per) * 2 * Math.PI;
  const back = [], front = [];
  [[0, "#5a55ff", "#2b27a0"], [1, "#f0478f", "#9c1f55"]].forEach(([k, c, d]) => {
    let seg = [], side = null;
    for (let y = y0; y <= y1; y += 2) {
      const t = tOf(y) + PH[k], x = cx + A * Math.sin(t), f = Math.cos(t) >= 0;
      if (side !== null && f !== side) { (side ? front : back).push([seg, c, d]); seg = [seg.at(-1)]; }
      side = f; seg.push(`${r1(x)} ${y}`);
    }
    (side ? front : back).push([seg, c, d]);
  });
  const pairs = [["#ff9f2e", "#2d9cdb"], ["#2fbf71", "#ef4b4b"], ["#2d9cdb", "#ff9f2e"], ["#ef4b4b", "#2fbf71"]];
  let rungs = "", i = 0;
  for (let y = y0 + 6; y < y1 - 4; y += 9) {
    const t = tOf(y), xa = cx + A * Math.sin(t + PH[0]), xb = cx + A * Math.sin(t + PH[1]);
    if (Math.abs(xa - xb) < 12) continue;
    const m = r1((xa + xb) / 2), [p, q] = pairs[i++ % 4], Y = r1(y);
    rungs += `<path d="M${r1(xa)} ${Y}H${r1(xb)}" stroke="#2a2340" stroke-width="5.4" stroke-linecap="round"/><path d="M${r1(xa)} ${Y}H${m}" stroke="${p}" stroke-width="3.6" stroke-linecap="round"/><path d="M${m} ${Y}H${r1(xb)}" stroke="${q}" stroke-width="3.6" stroke-linecap="round"/><path d="M${r1(xa)} ${r1(y - 0.8)}H${r1(xb)}" stroke="#fff" stroke-opacity=".35" stroke-width="1" stroke-linecap="round"/><circle cx="${m}" cy="${Y}" r="1.3" fill="#1b1726"/>`;
  }
  const strand = ([pts, c, d], isFront) => `<path d="M${pts.join("L")}" fill="none" stroke="${mix(d, "#0d0a14", 0.4)}" stroke-width="${isFront ? 11.4 : 9.6}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${pts.join("L")}" fill="none" stroke="${isFront ? c : d}" stroke-width="${isFront ? 8.6 : 6.6}" stroke-linecap="round" stroke-linejoin="round"/>` +
    (isFront ? `<path d="M${pts.join("L")}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="3" stroke-linecap="round" transform="translate(1.8 .8)"/><path d="M${pts.join("L")}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round" transform="translate(-1.8 -.8)"/>` : "");
  return `${shadow(56)}<g transform="rotate(-14 120 95)">${back.map((s) => strand(s, false)).join("")}${rungs}${front.map((s) => strand(s, true)).join("")}</g>`;
}

const DRAW = {
  // an anatomical heart from the front, rendered with no outlines: airbrushed muscle from pale coral to deep red, the
  // aorta arching over with its three branches, the blue superior vena cava and pulmonary trunk with their open ends,
  // pulmonary vessels at the sides, cobbled auricles, and coronary arteries branching over the surface with their veins
  medicine: (u) => {
    let seed = 5;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
    // a tube: a deep edge, the body colour, and a soft light along its upper side, so it reads as round
    const tube = (d, w, lo, mid, hi, cap = "round") => `<path d="${d}" fill="none" stroke="${lo}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mid}" stroke-width="${r1(w * 0.72)}" stroke-linecap="${cap}" stroke-linejoin="round" transform="translate(-${r1(w * 0.07)} -${r1(w * 0.07)})"/><path d="${d}" fill="none" stroke="${hi}" stroke-opacity=".7" stroke-width="${r1(w * 0.24)}" stroke-linecap="${cap}" stroke-linejoin="round" transform="translate(-${r1(w * 0.2)} -${r1(w * 0.2)})" filter="url(#${u}B)"/>`;
    const end = (x, y, rx, ry, rot, rim, hole) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${rim}"/><ellipse cx="${x}" cy="${y}" rx="${r1(rx * 0.62)}" ry="${r1(ry * 0.55)}" transform="rotate(${rot} ${x} ${y})" fill="${hole}"/>`;
    const RED = ["#b3172c", "#f0505c", "#ffb0b0"], BLUE = ["#1f4fa8", "#4f86d9", "#bcd6ff"];
    // coronary vessels: a branching tree, each artery with its vein running alongside
    const segs = [];
    const grow = (x, y, a, len, w, depth) => {
      const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len, bend = (rnd() - 0.5) * len * 0.5;
      const qx = (x + ex) / 2 - Math.sin(a) * bend, qy = (y + ey) / 2 + Math.cos(a) * bend;
      segs.push([`M${r1(x)} ${r1(y)}Q${r1(qx)} ${r1(qy)} ${r1(ex)} ${r1(ey)}`, w]);
      if (depth) { grow(ex, ey, a - 0.32 - rnd() * 0.3, len * 0.66, w * 0.72, depth - 1); if (rnd() > 0.15) grow(ex, ey, a + 0.3 + rnd() * 0.3, len * 0.6, w * 0.68, depth - 1); }
    };
    grow(160, 90, 1.95, 28, 4.4, 3); grow(170, 96, 1.2, 22, 3.4, 2); grow(110, 92, 1.8, 26, 4.2, 3); grow(134, 90, 1.62, 16, 2.8, 2);
    const vessels = segs.map(([d, w]) => `<path d="${d}" fill="none" stroke="${BLUE[0]}" stroke-width="${r1(w * 0.75)}" stroke-linecap="round" transform="translate(1.6 .4)"/>`).join("") +
      segs.map(([d, w]) => `<path d="${d}" fill="none" stroke="#9e0f24" stroke-width="${r1(w)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e8404c" stroke-width="${r1(w * 0.55)}" stroke-linecap="round" transform="translate(-.3 -.3)"/>`).join("");
    // cobbled texture for the auricles: soft rounded cells packed edge to edge
    const cells = (x0, y0, x1, y1) => { let o = ""; for (let y = y0; y < y1; y += 9) for (let x = x0 + ((y - y0) / 9 % 2) * 4.5; x < x1; x += 9) { const cx = r1(x + (rnd() - 0.5) * 3), cy = r1(y + (rnd() - 0.5) * 3), r = r1(3.6 + rnd() * 0.8); o += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e0738f" filter="url(#${u}B)"/><circle cx="${r1(cx - 1)}" cy="${r1(cy - 1.2)}" r="${r1(r * 0.45)}" fill="#ffc2d2" fill-opacity=".4" filter="url(#${u}B)"/>`; } return o; };
    const BODY = "M106 82C130 75 160 77 175 86 185 94 187 116 183 136 179 157 168 177 152 187 136 194 111 186 95 169 81 153 73 127 77 106 81 92 92 86 106 82z";
    const RA = "M72 70C84 58 104 59 115 66 118 86 112 110 99 125 89 130 78 126 71 115 64 99 64 82 72 70z", LA = "M145 77C147 66 162 61 173 65 182 69 182 80 177 87 164 90 151 87 145 77z";
    return `<defs><radialGradient id="${u}m" gradientUnits="userSpaceOnUse" cx="128" cy="122" r="72" fx="122" fy="108"><stop offset="0" stop-color="#ff9aa0"/><stop offset=".5" stop-color="#ec4d5c"/><stop offset=".85" stop-color="#c41c33"/><stop offset="1" stop-color="#9d0f26"/></radialGradient><radialGradient id="${u}p" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#d9587a"/><stop offset="1" stop-color="#93244a"/></radialGradient><clipPath id="${u}ra"><path d="${RA}"/></clipPath><clipPath id="${u}la"><path d="${LA}"/></clipPath><clipPath id="${u}bd"><path d="${BODY}"/></clipPath><radialGradient id="${u}h"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>${shadow(54)}
    ${tube("M62 68H78M62 80H78", 6.4, ...RED, "butt")}${tube("M172 69H188M174 80H190", 6, ...RED, "butt")}
    ${tube("M93 72V26", 15, ...BLUE, "butt")}${end(93, 26, 7.5, 2.8, 0, "#2c5fb8", "#143a7e")}${tube("M88 48L70 40", 8.6, ...BLUE, "butt")}${end(70, 40, 2.6, 4.3, 24, "#2c5fb8", "#143a7e")}
    ${tube("M128 12V40M142 16L147 40M156 24L158 44", 8.6, ...RED, "butt")}${end(128, 12, 4.3, 1.7, 0, "#d43a49", "#8e0d22")}${end(142, 16, 4.3, 1.7, 12, "#d43a49", "#8e0d22")}${end(156, 24, 4.3, 1.7, 30, "#d43a49", "#8e0d22")}
    ${tube("M118 92C112 64 116 40 136 36 154 33 163 44 163 64V84", 19, ...RED)}
    <path d="${BODY}" fill="url(#${u}m)"/>
    <g clip-path="url(#${u}bd)">${vessels}<ellipse cx="124" cy="116" rx="24" ry="30" fill="url(#${u}h)" fill-opacity=".7"/></g>
    <path d="${RA}" fill="url(#${u}p)"/><g clip-path="url(#${u}ra)">${cells(66, 60, 118, 130)}</g>
    <path d="${LA}" fill="url(#${u}p)"/><g clip-path="url(#${u}la)">${cells(144, 61, 183, 90)}</g>
    ${tube("M126 92C124 74 128 60 142 54 154 49 166 47 179 46", 16, ...BLUE, "butt")}${end(180, 46, 2.9, 7.6, 0, "#2c5fb8", "#143a7e")}`;
  },

  // the brain from the left side, as an anatomy render shows it: a rounded, bumpy cerebrum of plump gyri with deep sulci
  // between, the lateral sulcus setting off the temporal lobe, the striated cerebellum tucked under the back and the
  // brainstem below. The lobes are coloured as a heatmap rather than cut into sections: frontal blue, parietal yellow,
  // occipital red, temporal green, each blending into the next
  brain: (u) => { const C = cortex(), g = folds(11, 8.6), N = C.notch;
    const heat = `<path d="${C.d}" fill="#e58fb4"/>${[["hf", 70, 80, 58], ["hp", 142, 52, 46], ["ho", 196, 94, 40], ["ht", 116, 128, 44]].map(([k, x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${u}${k})"/>`).join("")}`;
    const blob = (k, c) => `<radialGradient id="${u}${k}"><stop offset="0" stop-color="${c}"/><stop offset=".5" stop-color="${c}" stop-opacity=".92"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
    return `<defs><clipPath id="${u}c"><path d="${C.d}"/></clipPath><mask id="${u}m" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="200"><path d="${g}" fill="none" stroke="#fff" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round"/></mask>${blob("hf", "#4f86ff")}${blob("hp", "#ffc21f")}${blob("ho", "#ff4f5e")}${blob("ht", "#22c97e")}${lin(u + "s", "#ffc9a8", "#d9805a")}${lin(u + "k", "#d58ae6", "#6d2f9e")}<radialGradient id="${u}e" cx=".4" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>${shadow(62)}
    <path d="M124 118c4 10 6 22 6 34 0 8 2 14 6 20h14c-4-8-5-18-4-28 1-10 4-18 6-26z" fill="url(#${u}s)"/>
    <path d="M134 128c1 12 1 26 4 42M142 126c-1 12-1 26 2 44" fill="none" stroke="#a5532f" stroke-opacity=".35" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M140 120c8-6 22-9 36-7 14 2 23 9 21 18-2 9-14 14-28 14-14 0-25-6-29-14z" fill="url(#${u}k)"/>
    <path d="${Array.from({ length: 9 }, (_, i) => `M${144 + i * 1.2} ${122 + i * 2.4}c12-4 30-4 ${46 - i * 3.2} ${1 + i * 0.4}`).join("")}" fill="none" stroke="#3e1066" stroke-opacity=".42" stroke-width="1.2" stroke-linecap="round"/>
    <path d="${Array.from({ length: 9 }, (_, i) => `M${144 + i * 1.2} ${123.2 + i * 2.4}c12-4 30-4 ${46 - i * 3.2} ${1 + i * 0.4}`).join("")}" fill="none" stroke="#fbe4ff" stroke-opacity=".35" stroke-width=".8" stroke-linecap="round"/>
    <g clip-path="url(#${u}c)">
      ${heat}
      <path d="${C.d}" fill="#3a0b3c" fill-opacity=".34"/>
      <path d="${g}" fill="none" stroke="#14061e" stroke-opacity=".3" stroke-width="7.8" stroke-linecap="round" stroke-linejoin="round" transform="translate(.6 1.1)" filter="url(#${u}B)"/>
      <g mask="url(#${u}m)">${heat}</g>
      <path d="${g}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" transform="translate(-.8 -1.7)" filter="url(#${u}B)"/>
      <path d="M${N[0]} ${N[1]}c18-8 40-14 64-16 8-1 16 0 22 3" fill="none" stroke="#14061e" stroke-opacity=".62" stroke-width="4.6" stroke-linecap="round" filter="url(#${u}B)"/>
      <path d="M${N[0] + 1} ${N[1] + 3.4}c18-8 40-14 64-16 8-1 16 0 22 3" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round" filter="url(#${u}B)"/>
      <path d="${C.d}" fill="url(#${u}V)"/><path d="${C.d}" fill="url(#${u}e)"/>
    </g>`; },

  dna: helix,

  // an Erlenmeyer flask of liquid, its meniscus, bubbles and scale, a wisp of vapour, and a ball-and-stick molecule
  flask: (u) => `<defs><clipPath id="${u}c"><path d="M102 40v34L64 150q-4 14 10 14h92q14 0 10-14L138 74V40z"/></clipPath>${lin(u + "l", "#2ee0cb", "#08707e")}${lin(u + "s", "#9df5ea", "#3fd9c6")}${rad(u + "g", "#8a8fac", "#262838")}${rad(u + "w", "#ffffff", "#c3cad9")}${rad(u + "r", "#ff8a8d", "#b01d28")}${lin(u + "k", "#e0a466", "#9a5e26")}${lin(u + "h", "#ffffff", "#e3eefc", 1, 0)}</defs>${shadow(70)}
    <ellipse cx="120" cy="171" rx="50" ry="4" fill="#0fb3a3" fill-opacity=".25"/>
    <path d="M114 22c-4-6 2-10-2-16M126 24c-4-6 3-9-1-15" fill="none" stroke="#9aa3bd" stroke-opacity=".7" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M102 40v34L64 150q-4 14 10 14h92q14 0 10-14L138 74V40z" fill="url(#${u}h)"/>
    <g clip-path="url(#${u}c)"><path d="M40 112c20-4 40 4 60 0s40-6 60-2 20 2 40 0V180H40z" fill="url(#${u}l)"/>
      <path d="M80 112c14-3 26 3 40 0s26-4 40-1" fill="none" stroke="url(#${u}s)" stroke-width="5" stroke-linecap="round"/>
      ${[[104, 140, 4.2], [122, 128, 3], [134, 148, 5], [114, 154, 2.4], [96, 152, 2], [140, 130, 2.2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#dffcf8" fill-opacity=".75"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`).join("")}
      <path d="M150 120 166 156" stroke="#000" stroke-opacity=".12" stroke-width="8" stroke-linecap="round"/></g>
    <path d="M102 40v34L64 150q-4 14 10 14h92q14 0 10-14L138 74V40z" fill="none" ${K}/>
    <path d="M106 44v31L70 148" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="2" stroke-linecap="round"/>
    <rect x="96" y="30" width="48" height="11" rx="3" fill="url(#${u}k)" ${K}/><path d="M100 33h40" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M128 84h8M132 100h10M136 116h10M140 132h8" stroke="#1b1726" stroke-width="1.4" stroke-linecap="round"/>
    <text x="126" y="102" text-anchor="end" font-family="Geist, Inter, system-ui, sans-serif" font-size="6" font-weight="600" fill="#5b6478">200</text><text x="130" y="118" text-anchor="end" font-family="Geist, Inter, system-ui, sans-serif" font-size="6" font-weight="600" fill="#e8fffb">100</text>
    <path d="M96 84 76 128" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/>
    <path d="M184 62 204 42M184 62l18 18M184 62l-22-10M184 62l-4 26" stroke="#1b1726" stroke-width="6" stroke-linecap="round"/><path d="M184 62 204 42M184 62l18 18M184 62l-22-10M184 62l-4 26" stroke="#d7dbe6" stroke-width="3.4" stroke-linecap="round"/><path d="M184 62 204 42M184 62l18 18M184 62l-22-10M184 62l-4 26" stroke="#fff" stroke-opacity=".8" stroke-width="1" stroke-linecap="round" transform="translate(-.6 -.6)"/>
    ${ball(u, 162, 52, 9, "r")}${ball(u, 204, 42, 7, "w")}${ball(u, 202, 80, 7, "w")}${ball(u, 180, 88, 7, "w")}${ball(u, 184, 62, 11, "g")}
    ${[[159, 48, 3], [202, 39.5, 2.2], [200, 77.5, 2.2], [178, 85.5, 2.2], [180, 57, 3.6]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}" fill="#fff" fill-opacity=".75"/>`).join("")}`,

  // an atom: a glowing nucleus of protons and neutrons inside three electron orbits, each electron trailing light
  atom: (u) => `<defs>${rad(u + "p", "#ff9a9d", "#b51c27")}${rad(u + "n", "#d3ddf0", "#56668a")}${rad(u + "e", "#a6dcff", "#1666c4")}<radialGradient id="${u}o"><stop offset="0" stop-color="#8c88ff" stop-opacity=".55"/><stop offset="1" stop-color="#8c88ff" stop-opacity="0"/></radialGradient></defs>${shadow(66)}
    <circle cx="120" cy="96" r="44" fill="url(#${u}o)"/>
    ${[0, 60, 120].map((a) => `<ellipse cx="120" cy="96" rx="86" ry="28" transform="rotate(${a} 120 96)" fill="none" stroke="#1b1726" stroke-width="5.4"/><ellipse cx="120" cy="96" rx="86" ry="28" transform="rotate(${a} 120 96)" fill="none" stroke="#5a55ff" stroke-width="3"/><ellipse cx="120" cy="95.2" rx="85" ry="27" transform="rotate(${a} 120 96)" fill="none" stroke="#b9b6ff" stroke-opacity=".6" stroke-width=".9"/>`).join("")}
    ${[[112, 88, "n"], [128, 88, "p"], [120, 80, "p"], [108, 102, "p"], [124, 104, "n"], [134, 98, "n"], [116, 95, "p"], [126, 95, "n"]].map(([x, y, g]) => ball(u, x, y, 9, g) + `<ellipse cx="${x - 3}" cy="${y - 3.4}" rx="3" ry="2" fill="#fff" fill-opacity=".7"/>`).join("")}
    <path d="M206 96a86 28 0 0 0-10-14" fill="none" stroke="#bfe6ff" stroke-width="3" stroke-linecap="round" stroke-opacity=".8"/>
    ${ball(u, 206, 96, 7, "e")}${ball(u, 77, 59, 7, "e")}${ball(u, 77, 133, 7, "e")}
    ${[[204, 93.5], [75, 56.5], [75, 130.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`).join("")}`,

  // a function plotted on squared paper with the area under it shaded, a tangent at its turning point, axes labelled,
  // a set square and a sharpened pencil
  maths: (u) => `<defs><clipPath id="${u}c"><rect x="38" y="26" width="164" height="128" rx="10"/></clipPath>${lin(u + "s", "#ffd25a", "#e08a00")}${lin(u + "a", "#ffc49a", "#ff9a52")}${lin(u + "y", "#ffd84a", "#f0a400", 0, 1)}${lin(u + "w", "#f6d7a8", "#d9a66a", 1, 0)}</defs>${shadow(72)}
    <rect x="38" y="26" width="164" height="128" rx="10" fill="#fff" ${K}/>
    <g clip-path="url(#${u}c)"><path d="${Array.from({ length: 16 }, (_, i) => `M${38 + i * 11} 26v128`).join("")}${Array.from({ length: 12 }, (_, i) => `M38 ${26 + i * 11}h164`).join("")}" stroke="#d6dcee" stroke-width="1"/>
      <path d="${Array.from({ length: 4 }, (_, i) => `M${38 + i * 55} 26v128`).join("")}${Array.from({ length: 3 }, (_, i) => `M38 ${26 + i * 55}h164`).join("")}" stroke="#b9c3e0" stroke-width="1.2"/>
      <path d="M100 132V99.7L100 99.7L101.7 100.9L103.3 102L105 103L106.6 104L108.2 104.8L109.8 105.6L111.3 106.1L112.8 106.6L114.3 106.8L115.8 106.8L117.3 106.6L118.7 106.1L120.1 105.4L121.5 104.4L122.8 103.2L124.1 101.5L125.3 99.6L126.6 97.3L127.8 94.6L128.9 91.5L130 88L131.1 84.4L132.2 80.9L133.3 77.6L134.5 74.5L135.7 71.6L136.9 68.8L138.1 66.2L139.3 63.8L140.6 61.5L141.9 59.3L143.1 57.3L144.4 55.4L145.8 53.7V132z" fill="url(#${u}a)"/>
      <path d="M52 132C76 30 112 150 130 88S176 40 196 52" fill="none" stroke="#2e2ab8" stroke-width="5.6" stroke-linecap="round" stroke-opacity=".25"/>
      <path d="M52 132C76 30 112 150 130 88S176 40 196 52" fill="none" stroke="#4641ff" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M168 42v90M60 42h108" stroke="#ec3f8c" stroke-width="1.2" stroke-dasharray="3 3"/>
      <path d="M144 42h48" stroke="#ec3f8c" stroke-width="2.6" stroke-linecap="round"/><circle cx="168" cy="42" r="4.4" fill="#ec3f8c" ${KT}/></g>
    <path d="M48 132h146M60 142V36" stroke="#1b1726" stroke-width="2" stroke-linecap="round"/><path d="m190 128 6 4-6 4M56 40l4-6 4 6" fill="none" stroke="#1b1726" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="196" y="146" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="9" font-style="italic" font-weight="600" fill="#1b1726">x</text><text x="68" y="40" font-family="Geist, Inter, system-ui, sans-serif" font-size="9" font-style="italic" font-weight="600" fill="#1b1726">y</text>
    <text x="116" y="124" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-style="italic" fill="#a8480a">∫</text>
    <path d="M150 174h64v-64zM168 166h34v-34z" fill="url(#${u}s)" fill-rule="evenodd" ${K}/><path d="M156 174v-5M164 174v-4M172 174v-5M180 174v-4M188 174v-5M196 174v-4M204 174v-5" stroke="#1b1726" stroke-width="1.2"/>
    <g transform="rotate(-32 70 160)"><rect x="34" y="154" width="70" height="12" rx="2" fill="url(#${u}y)" ${K}/><path d="M36 158h66M36 162h66" stroke="#c98400" stroke-width="1"/><rect x="26" y="154" width="10" height="12" rx="2" fill="#f28aa5" ${K}/><rect x="34" y="153.5" width="5" height="13" fill="#c9cfdc" ${KT}/><path d="M104 154l14 6-14 6z" fill="url(#${u}w)" ${K}/><path d="M113.5 158l4.5 2-4.5 2z" fill="#1b1726"/></g>`,

  // the scales of justice in polished brass, chains on each pan, standing on a bound law book
  law: (u) => `<defs>${lin(u + "g", "#fff0a8", "#b07a08", 1, 1)}${lin(u + "p", "#ffe27a", "#a86f05", 0, 1)}${lin(u + "b", "#a8304c", "#560d24")}${lin(u + "e", "#fff8e6", "#e9dcc0", 0, 1)}</defs>${shadow(80)}
    <rect x="58" y="164" width="124" height="12" rx="2" fill="url(#${u}e)" ${K}/><path d="M62 167.5h116M62 171h116" stroke="#c9b991" stroke-width=".9"/>
    <rect x="56" y="156" width="128" height="10" rx="3" fill="url(#${u}b)" ${K}/><path d="M62 161h116" stroke="#f3d27a" stroke-width="1.4"/><rect x="104" y="157.6" width="32" height="6.8" rx="1" fill="none" stroke="#f3d27a" stroke-width="1"/>
    <path d="M96 156h48l-6-8H102z" fill="url(#${u}g)" ${K}/><path d="M102 148h36l-4-6h-28z" fill="url(#${u}g)" ${K}/>
    <rect x="115" y="56" width="10" height="86" rx="3" fill="url(#${u}g)" ${K}/><path d="M117 64h6M117 72h6M117 130h6" stroke="#8a5d06" stroke-width="1.1"/>
    <path d="M52 62c20-6 46-8 68-8s48 2 68 8v6c-20-6-46-8-68-8s-48 2-68 8z" fill="url(#${u}g)" ${K}/>
    <circle cx="52" cy="65" r="4.6" fill="url(#${u}g)" ${KT}/><circle cx="188" cy="65" r="4.6" fill="url(#${u}g)" ${KT}/>
    <path d="M114 46h12l-6-12z" fill="url(#${u}g)" ${KT}/><circle cx="120" cy="54" r="8" fill="url(#${u}g)" ${K}/><circle cx="120" cy="54" r="3" fill="#8a5d06"/>
    <path d="M52 70 36 116M52 70l16 46M188 70l-16 46M188 70l16 46" stroke="#6b4a06" stroke-width="3.2" stroke-dasharray="2.4 1.6" stroke-linecap="round"/><path d="M52 70 36 116M52 70l16 46M188 70l-16 46M188 70l16 46" stroke="#ffe08a" stroke-width="1.4" stroke-dasharray="2.4 1.6" stroke-linecap="round"/>
    <path d="M28 116h48q-4 20-24 20t-24-20z" fill="url(#${u}p)" ${K}/><ellipse cx="52" cy="116" rx="24" ry="4" fill="#fff3bf" ${KT}/>
    <path d="M164 116h48q-4 20-24 20t-24-20z" fill="url(#${u}p)" ${K}/><ellipse cx="188" cy="116" rx="24" ry="4" fill="#fff3bf" ${KT}/>
    <path d="M118 62V140M40 122c4 6 10 9 16 10M176 122c4 6 10 9 16 10" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`,

  // a classical temple front in warm stone: pediment with a relief, dentils, Ionic capitals, fluted columns, three steps
  history: (u) => `<defs>${lin(u + "s", "#f8e2b6", "#c99856")}${lin(u + "c", "#fff1d4", "#c9965a", 1, 0)}${lin(u + "r", "#d0553c", "#7d2416")}${lin(u + "d", "#e6c58c", "#a9773b")}</defs>${shadow(86)}
    <path d="M50 64 120 26l70 38z" fill="url(#${u}s)" ${K}/><path d="M74 60 120 36l46 24z" fill="url(#${u}r)" ${KT}/>
    <circle cx="120" cy="50" r="6" fill="url(#${u}s)" ${KT}/><path d="M92 58c4-4 8-4 12 0M136 58c4-4 8-4 12 0" fill="none" stroke="#f8e2b6" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="48" y="64" width="144" height="8" rx="1.5" fill="url(#${u}s)" ${K}/>
    <rect x="50" y="72" width="140" height="7" fill="url(#${u}d)" ${KT}/><path d="${Array.from({ length: 17 }, (_, i) => `M${55 + i * 8} 73v5`).join("")}" stroke="#7a5426" stroke-width="2.6"/>
    ${[58, 90, 122, 154].map((x) => `<path d="M${x} 79h28v5H${x}z" fill="url(#${u}s)" ${KT}/><circle cx="${x + 2}" cy="86" r="3.6" fill="url(#${u}s)" ${KT}/><circle cx="${x + 26}" cy="86" r="3.6" fill="url(#${u}s)" ${KT}/><circle cx="${x + 2}" cy="86" r="1.2" fill="#8a6230"/><circle cx="${x + 26}" cy="86" r="1.2" fill="#8a6230"/>
      <rect x="${x + 5}" y="84" width="18" height="62" fill="url(#${u}c)" ${K}/><path d="M${x + 9} 88v54M${x + 14} 88v54M${x + 19} 88v54" stroke="#8a6230" stroke-opacity=".45" stroke-width="1.3"/><path d="M${x + 7.5} 88v54" stroke="#fff" stroke-opacity=".6" stroke-width="1.2"/><rect x="${x + 2}" y="146" width="24" height="5" rx="1" fill="url(#${u}s)" ${KT}/>`).join("")}
    <rect x="44" y="151" width="152" height="8" rx="1.5" fill="url(#${u}s)" ${K}/><rect x="36" y="159" width="168" height="8" rx="1.5" fill="url(#${u}s)" ${K}/><rect x="28" y="167" width="184" height="8" rx="1.5" fill="url(#${u}s)" ${K}/>
    <path d="M88 154h10M150 162h14M60 170h12" stroke="#a9773b" stroke-width="1" stroke-linecap="round"/>`,

  // an open hardback: stacked page edges, a drop capital, a figure, a red ribbon and a fountain pen
  book: (u) => `<defs>${lin(u + "c", "#b02f55", "#5e0f2a")}${lin(u + "p", "#fffdf6", "#efe2c6", 1, 0)}${lin(u + "q", "#efe2c6", "#fffdf6", 1, 0)}${lin(u + "n", "#fff0a0", "#c48a12")}${lin(u + "k", "#33406a", "#141a30")}</defs>${shadow(86)}
    <path d="M30 58v106c36-8 64-4 90 8 26-12 54-16 90-8V58z" fill="url(#${u}c)" ${K}/>
    <path d="M36 62v96c32-6 60-2 84 10 24-12 52-16 84-10V62" fill="none" stroke="#e9d9b6" stroke-width="2.4"/><path d="M38 64v92c32-6 58-2 82 10 24-12 50-16 82-10V64" fill="none" stroke="#d8c39b" stroke-width="1.2"/>
    <path d="M120 64c-18-12-46-16-80-10v98c34-6 60-2 80 10z" fill="url(#${u}q)" ${K}/><path d="M120 64c18-12 46-16 80-10v98c-34-6-60-2-80 10z" fill="url(#${u}p)" ${K}/>
    <path d="M114 68v92M126 68v92" stroke="#000" stroke-opacity=".06" stroke-width="8"/>
    <text x="50" y="88" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#b02f55">O</text>
    <path d="M66 74c14-1 26 1 40 5M66 82c14-1 26 1 40 5M52 96c18-2 36 0 54 6M52 106c18-2 36 0 54 6M52 116c18-2 36 0 54 6M52 126c18-2 36 0 54 6M52 136c14-2 28 0 40 4" fill="none" stroke="#7d8299" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M134 72c18-6 36-8 54-6M134 82c18-6 36-8 54-6" fill="none" stroke="#7d8299" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M136 92c14-5 28-7 40-6v26c-12-1-26 1-40 6z" fill="#dfe9f7" ${KT}/><path d="M138 114c8-8 14-6 20-12 6 4 10 2 16-4v14c-12-1-24 1-36 6z" fill="#7fb4ff"/><circle cx="166" cy="98" r="3" fill="#ffc94d"/>
    <path d="M134 128c18-6 36-8 54-6M134 138c14-5 28-6 40-5" fill="none" stroke="#7d8299" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M116 162v22l5-5 5 5v-20" fill="#e5484d" ${KT}/>
    <g transform="rotate(38 168 112)"><rect x="160" y="62" width="14" height="64" rx="5" fill="url(#${u}k)" ${K}/><rect x="172" y="66" width="3" height="30" rx="1.5" fill="url(#${u}n)" ${KT}/><rect x="160" y="104" width="14" height="6" fill="url(#${u}n)" ${KT}/><path d="M161 126h12l-6 22z" fill="url(#${u}n)" ${K}/><path d="M167 132v10" stroke="#1b1726" stroke-width="1.2"/><circle cx="167" cy="131" r="1.2" fill="#1b1726"/><path d="M164 70v28" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/></g>`,

  // three speech bubbles in three languages
  language: (u) => `<defs>${lin(u + "a", "#7470ff", "#3430c4")}${lin(u + "b", "#ffa24a", "#e0600a")}${lin(u + "c", "#22d2bd", "#0b8c8c")}</defs>${shadow(76)}
    <path d="M40 34h88q12 0 12 12v40q0 12-12 12H74l-20 18v-18H40q-12 0-12-12V46q0-12 12-12z" fill="url(#${u}a)" ${K}/>
    <text x="84" y="77" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="30" font-weight="700" fill="#1d1a7a" fill-opacity=".35">Aa</text><text x="84" y="76" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="30" font-weight="700" fill="#fff">Aa</text>
    <path d="M200 76h-82q-12 0-12 12v36q0 12 12 12h50l20 18v-18h12q12 0 12-12V88q0-12-12-12z" fill="url(#${u}b)" ${K}/>
    <text x="159" y="117" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="22" font-weight="700" fill="#8a3300" fill-opacity=".35">¡Hola!</text><text x="159" y="116" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="22" font-weight="700" fill="#fff">¡Hola!</text>
    <path d="M152 22h44q10 0 10 10v14q0 10-10 10h-6v12l-12-12h-26q-10 0-10-10V32q0-10 10-10z" fill="url(#${u}c)" ${K}/>
    <text x="174" y="46" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="17" font-weight="700" fill="#fff">Ça va</text>
    <path d="M34 50c0-8 4-12 12-12" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>`,

  // a painter's palette with glossy paint and a mixed smear, a round brush and a tube of paint
  art: (u) => `<defs>${lin(u + "w", "#f2c890", "#b06f32", 1, 1)}${lin(u + "m", "#f1f3f8", "#8d93a6", 1, 0)}${lin(u + "t", "#f4f6fa", "#a9b0c2", 0, 1)}${lin(u + "h", "#2b3a66", "#121a34", 1, 0)}</defs>${shadow(84)}
    <path d="M118 30c-52 0-84 32-84 66 0 30 22 54 52 54 16 0 18-12 10-22-8-10-4-22 10-22h26c32 0 52-16 52-38 0-22-26-38-66-38zM70 112a9 9 0 1 0 0 .1z" fill="url(#${u}w)" fill-rule="evenodd" ${K}/>
    <path d="M60 50c-4 6-10 8-12 18M140 40c10 4 22 4 28 12" fill="none" stroke="#8c5020" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M118 96c8-6 20-6 28 0 4 4-2 8-10 6-6-2-12 2-18-6z" fill="#b86bff" fill-opacity=".9"/><path d="M122 96c6-3 14-3 20 0" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" stroke-linecap="round"/>
    ${[[66, 78, "#e5484d"], [92, 56, "#f5b400"], [126, 50, "#2fbf71"], [158, 58, "#2d7ff9"], [174, 84, "#8b5cf6"], [100, 86, "#ffffff"]].map(([x, y, c]) => `<path d="M${x - 10} ${y}c0-8 6-12 11-11 7 1 10 6 9 12-1 7-7 9-12 8-5 0-8-4-8-9z" fill="${c}" ${KT}/><ellipse cx="${x - 3}" cy="${y - 5}" rx="3.4" ry="2" fill="#fff" fill-opacity=".75"/>`).join("")}
    <g transform="rotate(-38 172 136)"><rect x="166" y="96" width="12" height="70" rx="5" fill="url(#${u}h)" ${K}/><path d="M169 104v52" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/><rect x="165" y="86" width="14" height="14" rx="2" fill="url(#${u}m)" ${K}/><path d="M165 90h14M165 95h14" stroke="#6b7186" stroke-width=".9"/><path d="M166 86c0-10 4-18 6-22 2 4 6 12 6 22z" fill="#e5484d" ${K}/><path d="M169 80c0-5 2-9 3-11" stroke="#fff" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/></g>
    <g transform="rotate(14 56 164)"><path d="M28 156h44l6 4v8l-6 4H28l-4-3v-10z" fill="url(#${u}t)" ${K}/><path d="M34 158v12M38 158v12" stroke="#8d93a6" stroke-width="1"/><rect x="44" y="158" width="20" height="12" rx="2" fill="#2d7ff9" ${KT}/><rect x="78" y="159" width="10" height="10" rx="2" fill="#1b1726"/><path d="M88 162c6 0 8 2 12 1" stroke="#2d7ff9" stroke-width="4" stroke-linecap="round"/></g>`,

  // a stave with beamed and single notes over a keyboard set in a black lacquered case with a red felt strip
  music: (u) => `<defs>${lin(u + "k", "#ffffff", "#d9deea")}${lin(u + "b", "#4a4e66", "#0a0b14")}${lin(u + "c", "#2c2f42", "#08090f")}</defs>${shadow(86)}
    <path d="M36 28h168M36 38h168M36 48h168M36 58h168M36 68h168" stroke="#6b7088" stroke-width="1.4"/><path d="M36 28v40M204 28v40" stroke="#6b7088" stroke-width="1.6"/>
    <ellipse cx="78" cy="65" rx="8" ry="5.6" transform="rotate(-22 78 65)" fill="#4641ff" ${KT}/><ellipse cx="112" cy="50" rx="8" ry="5.6" transform="rotate(-22 112 50)" fill="#4641ff" ${KT}/>
    <path d="M85 63V22M119 48V16" stroke="#1b1726" stroke-width="2.6" stroke-linecap="round"/><path d="M85 22 119 16v8l-34 6zM85 32l34-6" fill="#1b1726" stroke="#1b1726" stroke-width="1"/><path d="M85 32 119 26v6l-34 6z" fill="#1b1726"/>
    <ellipse cx="152" cy="55" rx="8" ry="5.6" transform="rotate(-22 152 55)" fill="#ec3f8c" ${KT}/><path d="M159 53V18c4 8 14 10 12 22" fill="none" stroke="#1b1726" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="186" cy="44" rx="8" ry="5.6" transform="rotate(-22 186 44)" fill="#f5b400" ${KT}/><path d="M193 42V12" stroke="#1b1726" stroke-width="2.6" stroke-linecap="round"/>
    ${[[75.6, 62.6], [109.6, 47.6], [149.6, 52.6], [183.6, 41.6]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.4" transform="rotate(-22 ${x} ${y})" fill="#fff" fill-opacity=".8"/>`).join("")}
    <rect x="28" y="92" width="184" height="80" rx="8" fill="url(#${u}c)" ${K}/><path d="M34 96h172" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"/>
    <rect x="36" y="100" width="168" height="5" fill="#b3203a"/>
    ${Array.from({ length: 10 }, (_, i) => `<rect x="${38 + i * 16.4}" y="105" width="15" height="62" rx="2.5" fill="${i === 4 ? "#7d79ff" : `url(#${u}k)`}" ${KT}/>`).join("")}
    ${[0, 1, 3, 4, 5, 7, 8].map((i) => `<rect x="${49 + i * 16.4}" y="105" width="10" height="38" rx="2" fill="url(#${u}b)" ${KT}/><path d="M${51.5 + i * 16.4} 108v30" stroke="#fff" stroke-opacity=".25" stroke-width="1.2" stroke-linecap="round"/>`).join("")}`,

  // a candlestick chart in a dark window with a moving average and price scale, and a stack of milled gold coins
  finance: (u) => `<defs>${lin(u + "d", "#232850", "#0b0d20")}${lin(u + "c", "#fff0a0", "#c98a0c", 1, 0)}${lin(u + "e", "#e8b23a", "#9c6a05", 1, 0)}</defs>${shadow(82)}
    <rect x="30" y="26" width="164" height="128" rx="12" fill="url(#${u}d)" ${K}/>
    <circle cx="42" cy="37" r="2.4" fill="#ff5f57"/><circle cx="50" cy="37" r="2.4" fill="#febc2e"/><circle cx="58" cy="37" r="2.4" fill="#28c840"/><path d="M30 46h164" stroke="#fff" stroke-opacity=".08"/>
    <path d="M40 66h132M40 92h132M40 118h132" stroke="#ffffff" stroke-opacity=".1"/>
    <text x="188" y="68" text-anchor="end" font-family="Geist, Inter, system-ui, sans-serif" font-size="6" fill="#8f97c4">120</text><text x="188" y="94" text-anchor="end" font-family="Geist, Inter, system-ui, sans-serif" font-size="6" fill="#8f97c4">100</text><text x="188" y="120" text-anchor="end" font-family="Geist, Inter, system-ui, sans-serif" font-size="6" fill="#8f97c4">80</text>
    <path d="M46 132c18-4 32-14 46-18s28-14 40-24 26-16 38-26V146H46z" fill="#2ee08a" fill-opacity=".1"/>
    ${[[52, 124, 136, 0], [66, 114, 130, 1], [80, 116, 124, 0], [94, 98, 118, 1], [108, 102, 110, 0], [122, 82, 104, 1], [136, 74, 90, 1], [150, 62, 80, 1], [164, 54, 70, 1]].map(([x, a, b, up]) => `<path d="M${x} ${a - 8}v${b - a + 16}" stroke="${up ? "#2ee08a" : "#ff5a5f"}" stroke-width="1.6"/><rect x="${x - 4.5}" y="${a}" width="9" height="${b - a}" rx="1.5" fill="${up ? "#2ee08a" : "#ff5a5f"}"/><path d="M${x - 2.5} ${a + 2}v${Math.max(0, b - a - 4)}" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"/>`).join("")}
    <path d="M46 128c18-4 32-14 46-18s28-14 40-24 26-16 38-26" fill="none" stroke="#ffcf3f" stroke-width="2.4" stroke-linecap="round"/><circle cx="170" cy="60" r="3.4" fill="#ffcf3f" ${KT}/>
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M168 ${170 - i * 9}v-4a22 7 0 0 1 44 0v4a22 7 0 0 1-44 0z" fill="url(#${u}e)" ${KT}/><path d="${Array.from({ length: 9 }, (_, k) => `M${171 + k * 4.6} ${170 - i * 9 + 1.2}v-4`).join("")}" stroke="#7a5203" stroke-width=".8"/>`).join("")}
    <ellipse cx="190" cy="130" rx="22" ry="7" fill="url(#${u}c)" ${K}/><ellipse cx="190" cy="130" rx="16" ry="4.6" fill="none" stroke="#a86f05" stroke-width="1"/><text x="190" y="133" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="8" font-weight="800" fill="#8a5a00">£</text>`,

  // a leather briefcase with stitching, brass corners, clasps and keyholes, and a pie chart
  business: (u) => `<defs>${lin(u + "l", "#b27443", "#55300f")}${lin(u + "g", "#fff0a0", "#b07a08", 1, 1)}${lin(u + "h", "#8a5426", "#4a2a0c")}</defs>${shadow(82)}
    <path d="M96 62v-12q0-8 8-8h32q8 0 8 8v12" fill="none" stroke="#1b1726" stroke-width="9" stroke-linecap="round"/><path d="M96 62v-12q0-8 8-8h32q8 0 8 8v12" fill="none" stroke="url(#${u}h)" stroke-width="5.6" stroke-linecap="round"/><path d="M100 50q0-4 4-4h32" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.4" stroke-linecap="round"/>
    <rect x="90" y="58" width="12" height="8" rx="2" fill="url(#${u}g)" ${KT}/><rect x="138" y="58" width="12" height="8" rx="2" fill="url(#${u}g)" ${KT}/>
    <rect x="42" y="64" width="156" height="104" rx="12" fill="url(#${u}l)" ${K}/><path d="M42 98h156" stroke="#1b1726" stroke-width="1.6"/><path d="M44 100h152" stroke="#fff" stroke-opacity=".15" stroke-width="1.4"/>
    <rect x="50" y="72" width="140" height="88" rx="8" fill="none" stroke="#f0c48e" stroke-opacity=".6" stroke-width="1.3" stroke-dasharray="3 3"/>
    <path d="M42 152v4q0 12 12 12h4v-6q-10 0-10-10zM198 152v4q0 12-12 12h-4v-6q10 0 10-10z" fill="url(#${u}g)" ${KT}/>
    ${[72, 150].map((x) => `<rect x="${x}" y="91" width="18" height="15" rx="2.5" fill="url(#${u}g)" ${K}/><circle cx="${x + 9}" cy="97" r="1.6" fill="#5a3a00"/><path d="M${x + 9} 97v4" stroke="#5a3a00" stroke-width="1.2" stroke-linecap="round"/>`).join("")}
    <path d="M52 74h40" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>
    <circle cx="190" cy="52" r="24" fill="#2d7ff9" ${K}/><path d="M190 52V28a24 24 0 0 1 22.8 31.4z" fill="#ff8a2a" ${K}/><path d="M190 52l22.8 7.4A24 24 0 0 1 176 71.4z" fill="#1fc8b4" ${K}/>`,

  // a laptop: code in an editor with line numbers, a camera, screen glare, and a keyboard deck with a trackpad
  computing: (u) => `<defs>${lin(u + "m", "#f4f6fa", "#a7adbf")}${lin(u + "s", "#1a1d33", "#0b0d1a")}${lin(u + "d", "#e3e6ee", "#b9bfce", 0, 1)}<linearGradient id="${u}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>${shadow(92)}
    <rect x="50" y="26" width="140" height="100" rx="9" fill="#2a2d40" ${K}/><circle cx="120" cy="31" r="1.6" fill="#5a6080"/><rect x="58" y="36" width="124" height="82" rx="4" fill="url(#${u}s)"/>
    <rect x="58" y="36" width="124" height="8" rx="4" fill="#24283f"/><circle cx="64" cy="40" r="1.6" fill="#ff5f57"/><circle cx="69.5" cy="40" r="1.6" fill="#febc2e"/><circle cx="75" cy="40" r="1.6" fill="#28c840"/>
    ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<text x="65" y="${53 + (n - 1) * 8.4}" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="5" fill="#4d5478">${n}</text>`).join("")}
    ${[[70, 51, 22, "#ff7ab2"], [96, 51, 34, "#7aa2ff"], [76, 59, 40, "#ffd166"], [120, 59, 20, "#5eead4"], [76, 68, 26, "#7aa2ff"], [106, 68, 44, "#c3c7d9"], [82, 76, 32, "#5eead4"], [118, 76, 24, "#ff7ab2"], [82, 84, 18, "#ffd166"], [104, 84, 30, "#c3c7d9"], [76, 93, 22, "#7aa2ff"], [70, 101, 12, "#ff7ab2"]].map(([x, y, w, c]) => `<path d="M${x} ${y}h${w}" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>`).join("")}
    <rect x="86" y="97" width="2.6" height="8" fill="#fff"><animate attributeName="opacity" values="1;0;1" dur="1.2s" repeatCount="indefinite"/></rect>
    <path d="M58 40q0-4 4-4h60L80 118H62q-4 0-4-4z" fill="url(#${u}r)"/>
    <path d="M44 128h152l16 26H28z" fill="url(#${u}d)" ${K}/>
    <path d="${Array.from({ length: 3 }, (_, r) => { const y = 132 + r * 5, k = 1 + r * 0.06; return Array.from({ length: 14 }, (_, i) => `M${r1(120 + (i - 6.5) * 9.4 * k - 3.4)} ${y}h${r1(6.8 * k)}`).join(""); }).join("")}" stroke="#7d8399" stroke-width="3" stroke-linecap="round"/>
    <path d="M104 148h32l1.4 4h-34.8z" fill="#cdd2de" ${KT}/>
    <path d="M28 154h184v3q0 5-6 5H34q-6 0-6-5z" fill="url(#${u}m)" ${K}/><path d="M108 154q0 3 4 3h16q4 0 4-3" fill="#a7adbf"/>`,

  // two meshing gears in steel and copper: bevelled rims, spoke cut-outs, hex nuts, and a small blue idler
  engineering: (u) => `<defs>${lin(u + "s", "#f1f4f9", "#5d6982", 1, 1)}${lin(u + "S", "#5d6982", "#e6eaf2", 1, 1)}${lin(u + "o", "#ffb870", "#a8420a", 1, 1)}${lin(u + "O", "#a8420a", "#ffc78e", 1, 1)}${lin(u + "b", "#7fb2ff", "#2450c4", 1, 1)}</defs>${shadow(84)}
    <path d="${gear(96, 104, 46, 12, 11)}" fill="url(#${u}s)" ${K}/><circle cx="96" cy="104" r="37" fill="url(#${u}S)" ${KT}/><circle cx="96" cy="104" r="34" fill="url(#${u}s)" ${KT}/>
    ${[0, 1, 2, 3, 4].map((i) => { const a = (i * 2 * Math.PI) / 5 - 0.3; return `<circle cx="${r1(96 + 21 * Math.cos(a))}" cy="${r1(104 + 21 * Math.sin(a))}" r="7" fill="#363e52" ${KT}/><path d="M${r1(96 + 21 * Math.cos(a) - 4)} ${r1(104 + 21 * Math.sin(a) + 3)}a7 7 0 0 0 8 1" fill="none" stroke="#9aa5bd" stroke-width="1.2"/>`; }).join("")}
    <path d="M90 94h12l6 10-6 10H90l-6-10z" fill="url(#${u}S)" ${K}/><circle cx="96" cy="104" r="4.4" fill="#2b3142"/>
    <path d="${gear(170, 62, 26, 9, 10, 0.18)}" fill="url(#${u}o)" ${K}/><circle cx="170" cy="62" r="19" fill="url(#${u}O)" ${KT}/><circle cx="170" cy="62" r="16.4" fill="url(#${u}o)" ${KT}/>
    <path d="M165 55h10l5 7-5 7h-10l-5-7z" fill="url(#${u}O)" ${K}/><circle cx="170" cy="62" r="3" fill="#4a1d02"/>
    <path d="${gear(172, 140, 16, 8, 7, 0.3)}" fill="url(#${u}b)" ${K}/><circle cx="172" cy="140" r="6" fill="#1a3a99" ${KT}/><circle cx="172" cy="140" r="2" fill="#cfe0ff"/>
    <path d="M66 82a40 40 0 0 1 22-14M154 48a22 22 0 0 1 10-6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>`,

  // the Earth: deep oceans, continents with relief, an ice cap, clouds, a faint graticule and an atmosphere; and a leaf
  ecology: (u) => `<defs><clipPath id="${u}c"><circle cx="116" cy="94" r="62"/></clipPath>${rad(u + "o", "#6fd0ff", "#0f3f9e")}${lin(u + "l", "#62e09a", "#14864a")}${lin(u + "f", "#7ae8a8", "#128a4c", 1, 1)}<radialGradient id="${u}a"><stop offset=".86" stop-color="#7fd0ff" stop-opacity="0"/><stop offset=".93" stop-color="#7fd0ff" stop-opacity=".7"/><stop offset="1" stop-color="#7fd0ff" stop-opacity="0"/></radialGradient></defs>${shadow(70)}
    <circle cx="116" cy="94" r="72" fill="url(#${u}a)"/>
    <circle cx="116" cy="94" r="62" fill="url(#${u}o)"/>
    <g clip-path="url(#${u}c)"><path d="M54 94h124M116 32v124M60 70h112M60 118h112" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1"/><ellipse cx="116" cy="94" rx="30" ry="62" fill="none" stroke="#fff" stroke-opacity=".12"/>
      <path d="M60 50c14-10 30-6 36 4 6 8 0 16 8 22s4 18-6 22c-8 4-8 14-16 18-10 4-20-6-22-16-2-12-12-14-12-26 0-10 4-18 12-24zM118 40c10-6 26-4 34 4 10 10 26 6 30 18s-6 20-16 18c-12-2-14 10-24 12-8 2-10 14-6 22 6 12 0 22-10 26-8 2-12-8-12-18 0-12-8-16-6-26 2-8 12-10 12-20 0-8-10-10-8-18 1-6 2-12 6-18z" fill="url(#${u}l)" ${KT}/>
      <path d="M74 66c4 4 10 4 12 10M140 60c4 2 8 0 12 4M128 100c2 6 6 8 4 14" fill="none" stroke="#0d6a38" stroke-opacity=".55" stroke-width="1.4" stroke-linecap="round"/><path d="M146 54c6 2 10 6 10 6" stroke="#c9a46a" stroke-width="3" stroke-linecap="round" stroke-opacity=".7"/>
      <path d="M70 34c14-6 32-8 46-6s30 2 46 8v-10H70z" fill="#f4fbff"/>
      <path d="M56 84c10-4 22-2 30 2M132 120c12-4 24-2 34 2M92 132c8-3 14-2 20 0M150 76c8-2 14 0 20 2" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="116" cy="94" r="62" fill="url(#${u}V)"/><circle cx="116" cy="94" r="62" fill="url(#${u}G)"/></g>
    <circle cx="116" cy="94" r="62" fill="none" ${K}/>
    <path d="M168 168c-6-30 12-54 46-58 4 34-16 58-46 58z" fill="url(#${u}f)" ${K}/><path d="M168 168c10-20 22-36 40-50M186 150l-2-14M194 138l12 2M178 160l-6-8M200 128l-2-8" fill="none" stroke="#0d5a30" stroke-width="1.6" stroke-linecap="round"/><path d="M174 150c4-14 14-26 28-32" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>`,

  // a stopwatch: knurled crown, lap button, lanyard ring, a sub-dial, numbered face, lap arc, hands and a glass glare
  sport: (u) => `<defs>${lin(u + "m", "#f6f8fb", "#7f889e", 1, 1)}${lin(u + "f", "#ffffff", "#eef1f6", 0, 1)}</defs>${shadow(66)}
    <circle cx="120" cy="8" r="5" fill="none" stroke="#1b1726" stroke-width="4"/><circle cx="120" cy="8" r="5" fill="none" stroke="#c9cfdc" stroke-width="2"/>
    <rect x="110" y="20" width="20" height="14" rx="3" fill="url(#${u}m)" ${K}/><rect x="104" y="12" width="32" height="10" rx="4" fill="#e5484d" ${K}/><path d="M108 14v6M112 14v6M116 14v6M120 14v6M124 14v6M128 14v6M132 14v6" stroke="#8f1d23" stroke-width="1"/>
    <path d="m160 42 10-10 8 8-10 10z" fill="url(#${u}m)" ${K}/><path d="m80 42-10-10-8 8 10 10z" fill="url(#${u}m)" ${K}/>
    <circle cx="120" cy="104" r="64" fill="url(#${u}m)" ${K}/><circle cx="120" cy="104" r="56" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/>
    <circle cx="120" cy="104" r="52" fill="url(#${u}f)" ${K}/>
    <path d="M120 58a46 46 0 0 1 44 33" fill="none" stroke="#ff7a1a" stroke-width="8" stroke-linecap="round"/>
    ${Array.from({ length: 60 }, (_, i) => { const a = (i * Math.PI) / 30; const p = (r) => `${r1(120 + r * Math.sin(a))} ${r1(104 - r * Math.cos(a))}`; const big = i % 5 === 0; return `<path d="M${p(big ? 41 : 45)}L${p(48)}" stroke="#1b1726" stroke-width="${big ? 2.2 : 0.8}" stroke-linecap="round"/>`; }).join("")}
    ${[[0, "60"], [1, "15"], [2, "30"], [3, "45"]].map(([k, t]) => { const a = (k * Math.PI) / 2; return `<text x="${r1(120 + 33 * Math.sin(a))}" y="${r1(104 - 33 * Math.cos(a) + 3.5)}" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="9" font-weight="700" fill="#1b1726">${t}</text>`; }).join("")}
    <circle cx="136" cy="120" r="9" fill="#f2f4f8" ${KT}/><path d="M136 120l4-5" stroke="#1b1726" stroke-width="1.4" stroke-linecap="round"/>${Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3; return `<circle cx="${r1(136 + 6.6 * Math.sin(a))}" cy="${r1(120 - 6.6 * Math.cos(a))}" r=".8" fill="#1b1726"/>`; }).join("")}
    <path d="M120 104 154 80" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/><path d="M120 104l-8 6" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/><path d="M120 104 100 92" stroke="#1b1726" stroke-width="3.4" stroke-linecap="round"/><circle cx="120" cy="104" r="5" fill="#1b1726"/><circle cx="120" cy="104" r="1.8" fill="#e5484d"/>
    <path d="M80 70a50 50 0 0 1 30-18c-6 10-16 18-30 26z" fill="#fff" fill-opacity=".55"/>`,

  // a chalkboard on an easel: a theorem and its triangle chalked up, chalk dust, a stick of chalk, an eraser and an apple
  teaching: (u) => `<defs>${lin(u + "w", "#d49656", "#7a4718")}${lin(u + "b", "#2f7356", "#143a2b", 1, 1)}${lin(u + "a", "#ff6b6b", "#b3172b", 1, 1)}${lin(u + "e", "#4a3a2a", "#241a10")}</defs>${shadow(84)}
    <path d="M76 140 58 178M164 140l18 38M120 140v38" stroke="#1b1726" stroke-width="9" stroke-linecap="round"/><path d="M76 140 58 178M164 140l18 38M120 140v38" stroke="#a8692e" stroke-width="5.6" stroke-linecap="round"/><path d="M74 146 62 172" stroke="#e7b27a" stroke-width="1.4" stroke-linecap="round"/>
    <rect x="30" y="30" width="180" height="112" rx="7" fill="url(#${u}w)" ${K}/><path d="M36 34h168" stroke="#f4cc96" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="40" y="40" width="160" height="92" rx="3" fill="url(#${u}b)" ${KT}/>
    <path d="M60 104c10-4 26-2 40 2M150 56c14 2 30 0 40 4" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="10" stroke-linecap="round"/>
    <text x="54" y="72" font-family="Geist, Inter, system-ui, sans-serif" font-size="19" font-weight="600" fill="#f4f7ef" fill-opacity=".95">a² + b² = c²</text>
    <path d="M60 120V90l40 30z" fill="none" stroke="#ffd66b" stroke-width="2.2" stroke-linejoin="round"/><path d="M60 114h6v6" fill="none" stroke="#ffd66b" stroke-width="1.6"/>
    <text x="52" y="108" font-family="Geist, Inter, system-ui, sans-serif" font-size="8" font-style="italic" fill="#ffd66b">a</text><text x="78" y="129" font-family="Geist, Inter, system-ui, sans-serif" font-size="8" font-style="italic" fill="#ffd66b">b</text><text x="84" y="102" font-family="Geist, Inter, system-ui, sans-serif" font-size="8" font-style="italic" fill="#ffd66b">c</text>
    <path d="M124 100c12-8 22 6 34-2s20 4 28-2" fill="none" stroke="#8fd3ff" stroke-width="2.2" stroke-linecap="round"/><path d="M124 116h50M124 124h34" stroke="#f4f7ef" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
    <rect x="44" y="132" width="152" height="6" rx="2" fill="#7f4c1c" ${KT}/><rect x="150" y="127.5" width="16" height="5" rx="2" fill="#fff" ${KT}/>
    <rect x="62" y="125" width="26" height="9" rx="2" fill="url(#${u}e)" ${KT}/><rect x="62" y="130" width="26" height="4" rx="1" fill="#e9e3d6"/>
    <path d="M196 30c-8 0-14 6-14 14 0 10 6 18 14 18 2 0 3-1 4-1s2 1 4 1c8 0 14-8 14-18 0-8-6-14-14-14-2 0-3 1-4 1s-2-1-4-1z" fill="url(#${u}a)" ${K}/><path d="M200 31c0-4 1-7 3-9" stroke="#5a3a1a" stroke-width="2" stroke-linecap="round"/><path d="M203 26c4-4 9-4 11-2-3 4-8 5-11 2z" fill="#3cbf6e" ${KT}/><ellipse cx="190" cy="40" rx="3" ry="5" transform="rotate(25 190 40)" fill="#fff" fill-opacity=".6"/>`,

  // a mortarboard with a button and a many-stranded tassel on a stack of bound books: gilt bands, page edges, titles
  course: (u) => `<defs>${lin(u + "k", "#454d82", "#12152c", 1, 1)}${lin(u + "g", "#ffe27a", "#c98a0c")}${lin(u + "e", "#fffaf0", "#e6d8b8", 0, 1)}</defs>${shadow(82)}
    ${[[46, 150, 148, "#28448c"], [56, 128, 132, "#962444"], [50, 106, 136, "#237a54"]].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="22" rx="4" fill="${c}" ${K}/><rect x="${x + w - 12}" y="${y + 3}" width="10" height="16" rx="1" fill="url(#${u}e)" ${KT}/><path d="M${x + w - 11} ${y + 7}h8M${x + w - 11} ${y + 11}h8M${x + w - 11} ${y + 15}h8" stroke="#c9b991" stroke-width=".8"/><path d="M${x + 12} ${y + 3}v16M${x + 18} ${y + 3}v16" stroke="url(#${u}g)" stroke-width="2"/><rect x="${x + 30}" y="${y + 8}" width="${w - 64}" height="6" rx="1.5" fill="none" stroke="#f3d27a" stroke-width="1.1"/><path d="M${x + 4} ${y + 4}h${w - 20}" stroke="#fff" stroke-opacity=".25" stroke-width="1.6" stroke-linecap="round"/>`).join("")}
    <path d="M86 72v22c0 8 16 14 34 14s34-6 34-14V72" fill="url(#${u}k)" ${K}/>
    <path d="M120 34 196 62 120 90 44 62z" fill="url(#${u}k)" ${K}/><path d="M120 40 180 62" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/><path d="M48 63l72 26 74-26" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2"/>
    <circle cx="120" cy="62" r="5" fill="url(#${u}g)" ${KT}/><path d="M120 62 172 80v24" fill="none" stroke="#1b1726" stroke-width="4" stroke-linecap="round"/><path d="M120 62 172 80v24" fill="none" stroke="#f5b400" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="167" y="100" width="10" height="5" rx="1.5" fill="url(#${u}g)" ${KT}/>
    <path d="M166 105h12l3 22h-18z" fill="url(#${u}g)" ${K}/><path d="M168 108l-1 18M171 108v19M174 108l1 19M177 108l2 18" stroke="#a86f05" stroke-width=".9"/>`,
};

export const SUBJECT_ART = Object.keys(DRAW);

// the finish: every outlined shape gets soft volume (a shade that deepens towards its far edge) and a gloss on its upper
// half, under its outline, the way a glossy emoji is lit; the outline is drawn last so it stays crisp
const FINISH = /<(path|rect|circle|ellipse)\b([^>]*?) fill="([^"]+)"([^>]*?) (stroke="#1b1726" stroke-width="(?:1\.15|\.85)" stroke-linejoin="round" stroke-linecap="round")([^>]*)\/>/g;
// the edge for a fill: a gradient's own deep colour, a flat colour taken deeper, or a soft dark line where there is no fill
const edgeOf = (fill) => { const g = /^url\(#([^)]+)\)$/.exec(fill); if (g) return EDGE.get(g[1]); return /^#[0-9a-f]{3,6}$/i.test(fill) ? mix(fill, "#0d0a14", 0.45) : null; };
function finish(svg, u) {
  const out = svg.replace(FINISH, (m, tag, a, fill, b, stroke, c) => {
    const e = edgeOf(fill), line = e ? stroke.replace('"#1b1726"', `"${e}" stroke-opacity=".5"`) : stroke;
    return fill === "none" ? m : `<${tag}${a} fill="${fill}"${b}${c}/><${tag}${a} fill="url(#${u}V)"${b}${c}/><${tag}${a} fill="url(#${u}G)"${b}${c}/><${tag}${a} fill="url(#${u}R)"${b}${c}/><${tag}${a} fill="none"${b} ${line}${c}/>`;
  });
  // what is left of the ink (detail lines, unfilled strokes) becomes a soft shade rather than a hard black line
  // hand-placed white sheens are blurred a little, so they read as light on a surface rather than drawn white strokes
  return out.replace(/stroke="#1b1726"(?! stroke-opacity)/g, 'stroke="#241c33" stroke-opacity=".62"')
    .replace(/<(path|ellipse|circle|rect)\b(?=[^>]*(?:stroke|fill)="#fff" (?:stroke|fill)-opacity)/g, `<$1 filter="url(#${u}B)"`);
}
const LIGHT = (u) => `<defs><filter id="${u}B" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".7"/></filter><radialGradient id="${u}V" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".02"/><stop offset=".82" stop-color="#000" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></radialGradient><linearGradient id="${u}G" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".16" stop-color="#fff" stop-opacity=".22"/><stop offset=".44" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="${u}R" x1="0" y1="0" x2=".3" y2="1"><stop offset=".78" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/></linearGradient></defs>`;

// a lighting pass over the whole drawing, as a renderer would: each part's tone is read as height, lit from the top left
// so every crease and rounded edge catches a specular highlight, surfaces stay smooth, as an emoji's do
const RENDER = (u) => `<defs><filter id="${u}F" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB"><feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="h"/><feGaussianBlur in="h" stdDeviation="2" result="hb"/><feSpecularLighting in="hb" surfaceScale="3.4" specularConstant=".75" specularExponent="16" lighting-color="#fff" result="sp"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="sa"/><feComponentTransfer in="sa" result="hi"><feFuncA type="linear" slope=".55"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="hi"/></feMerge></filter></defs>`;

/** The inside of a 240 × 200 subject illustration (with its own <defs>), or "" when the subject has none. */
export function subjectArt(name) {
  const f = DRAW[name];
  if (!f) return "";
  const u = `sa${++seq}-`;
  return LIGHT(u) + RENDER(u) + `<g filter="url(#${u}F)">${finish(f(u), u)}</g>`;
}
