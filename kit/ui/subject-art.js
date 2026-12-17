// Subject illustrations: the big drawing for a subject's hero (a subject site's course card, a course home, a lesson
// header). Drawn as an adult textbook would: an anatomical heart for medicine, a brain with its lobes, a DNA helix with its
// base pairs, a flask and a molecule, gears, a globe. Opaque fills with a little shading, firm dark outlines and strong
// colour, so each one reads at a glance in light and dark and on a coloured card. Decorative: the words beside them carry
// the meaning (aria-hidden on the <svg>, set by heroArt in kit/ui/art.js).
//
//   import { subjectArt, SUBJECT_ART } from "kit/ui/subject-art.js";
//   subjectArt("medicine")   → the inside of a 240 × 200 <svg> (its own <defs>, ids unique on the page), or "" if none
//
// Docs: docs/DESIGN-SYSTEM.md, "Subject illustrations".

let seq = 0;
const K = 'stroke="#1b1726" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
const KT = 'stroke="#1b1726" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"';
const r1 = (n) => Math.round(n * 10) / 10;
const lin = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rad = (id, a, b) => `<radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const shadow = (rx = 76) => `<ellipse cx="120" cy="178" rx="${rx}" ry="6" fill="#000" fill-opacity=".16"/>`;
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
    rungs += `<path d="M${r1(xa)} ${Y}H${r1(xb)}" stroke="#1b1726" stroke-width="6" stroke-linecap="round"/><path d="M${r1(xa)} ${Y}H${m}" stroke="${p}" stroke-width="3.6" stroke-linecap="round"/><path d="M${m} ${Y}H${r1(xb)}" stroke="${q}" stroke-width="3.6" stroke-linecap="round"/>`;
  }
  const strand = ([pts, c, d], isFront) => `<path d="M${pts.join("L")}" fill="none" stroke="#1b1726" stroke-width="${isFront ? 12 : 10}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${pts.join("L")}" fill="none" stroke="${isFront ? c : d}" stroke-width="${isFront ? 8.6 : 6.6}" stroke-linecap="round" stroke-linejoin="round"/>` +
    (isFront ? `<path d="M${pts.join("L")}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round" transform="translate(-1.6 -.6)"/>` : "");
  return `${shadow(56)}<g transform="rotate(-14 120 95)">${back.map((s) => strand(s, false)).join("")}${rungs}${front.map((s) => strand(s, true)).join("")}</g>`;
}

const DRAW = {
  // an anatomical heart: ventricles, atria, the aorta and its three branches, the pulmonary trunk, the superior vena cava
  // and the coronary vessels on its surface
  medicine: (u) => `<defs>${lin(u + "v", "#ef4a5e", "#8f1029", 0.6, 1)}${lin(u + "a", "#f25c63", "#a3162e", 1, 0.4)}${lin(u + "b", "#5b8cf0", "#2140a0", 1, 0.3)}${lin(u + "t", "#d03a5c", "#7c1336", 0, 1)}</defs>${shadow(58)}
    <path d="M78 66V26q0-5 5-5h12q5 0 5 5v44z" fill="url(#${u}b)" ${K}/>
    <path d="M123 31 121 12h10l1 18zM136 28l1-17h10l-3 18zM149 31l6-15 9 4-7 16z" fill="url(#${u}a)" ${K}/>
    <path d="M110 76c-3-30 4-48 25-50 20-2 31 12 29 32l-14 2c1-13-4-20-15-19-12 1-14 14-11 35z" fill="url(#${u}a)" ${K}/>
    <path d="M150 74c8-12 26-12 30 2 3 11-5 18-16 17z" fill="url(#${u}t)" ${K}/>
    <path d="M90 80c-22 14-28 46-14 70 12 20 34 26 50 20 28-10 50-40 52-66 1-18-10-28-26-30-20-2-44-6-62 6z" fill="url(#${u}v)" ${K}/>
    <path d="M90 84c-16-4-22-20-12-28 10-8 26-4 28 10z" fill="url(#${u}t)" ${K}/>
    <path d="M120 88c-6-20 0-36 14-38 14-2 26 4 32 13l-9 8c-6-6-14-9-21-6-7 3-7 12-3 24z" fill="url(#${u}b)" ${K}/>
    <path d="M128 92c-3 22-10 42-22 62M126 110c14 6 26 16 32 32" fill="none" stroke="#1b1726" stroke-width="5" stroke-linecap="round"/>
    <path d="M128 92c-3 22-10 42-22 62M126 110c14 6 26 16 32 32" fill="none" stroke="#ffb547" stroke-width="3" stroke-linecap="round"/>
    <path d="M150 92c6 12 14 18 24 20" fill="none" stroke="#1b1726" stroke-width="4.4" stroke-linecap="round"/><path d="M150 92c6 12 14 18 24 20" fill="none" stroke="#6f9cff" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M90 104c-4 14-2 28 6 38" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="5" stroke-linecap="round"/>
    <path d="M84 30v30" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>`,

  // the brain from the side, its four lobes coloured as a textbook does (frontal, parietal, occipital, temporal), with the
  // cerebellum and brainstem
  brain: (u) => `<defs><clipPath id="${u}c"><path d="M54 112c-12-24-2-58 32-68 26-8 64-6 86 10 22 15 26 42 14 60-8 12-24 16-38 14l-28 2c-16 6-40 4-54-6z"/></clipPath>${lin(u + "s", "#f3a0b4", "#c8607e")}${lin(u + "k", "#a56bf0", "#6534b8")}</defs>${shadow(64)}
    <path d="M126 126c2 18 6 32 10 46h14c-4-14-4-30-2-44z" fill="url(#${u}s)" ${K}/>
    <path d="M146 126c4 16 22 22 36 14 8-6 8-18 2-26-12 12-24 14-38 12z" fill="url(#${u}k)" ${K}/>
    <path d="M152 132c8 4 18 4 26-2M154 138c8 3 16 2 22-3" fill="none" stroke="#1b1726" stroke-opacity=".45" stroke-width="1.3" stroke-linecap="round"/>
    <g clip-path="url(#${u}c)">
      <path d="M30 20h96c-8 42 2 58-8 81-22 3-38 7-52 15L30 160z" fill="#4f86f0"/>
      <path d="M126 20h46c4 30-6 52-8 74l-46 8c10-23 0-39 8-82z" fill="#f6b73c"/>
      <path d="M172 20h40v120l-48-46c2-22 12-44 8-74z" fill="#ef6461"/>
      <path d="M54 160l12-44c14-8 30-12 52-14l46-8 48 46-158 20z" fill="#3fbf86"/>
      <path d="M78 58c10 8 4 22 16 28M100 50c-4 12 6 20 0 32M146 50c-8 12 8 22 0 36M166 66c-8 10 6 18-2 30M64 92c10-6 12-16 8-26M90 122c14 2 26-4 38 0M138 112c10-4 22 0 30-6M182 86c-8 2-10 10-6 18M110 64c6 6 2 14 8 20" fill="none" stroke="#1b1726" stroke-opacity=".32" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M126 40c-8 22 2 38-8 61M66 117c18-10 40-14 98-23" fill="none" stroke="#1b1726" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M70 56c12-8 30-12 46-12" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="4" stroke-linecap="round"/>
    </g>
    <path d="M54 112c-12-24-2-58 32-68 26-8 64-6 86 10 22 15 26 42 14 60-8 12-24 16-38 14l-28 2c-16 6-40 4-54-6z" fill="none" ${K}/>`,

  dna: helix,

  // an Erlenmeyer flask of liquid with a ball-and-stick molecule beside it
  flask: (u) => `<defs><clipPath id="${u}c"><path d="M102 40v34L64 150q-4 14 10 14h92q14 0 10-14L138 74V40z"/></clipPath>${lin(u + "l", "#22d0bd", "#0a7280")}${rad(u + "g", "#7b7f99", "#2a2c3d")}${rad(u + "w", "#ffffff", "#c9cfdc")}${rad(u + "r", "#ff7a7e", "#b3202a")}</defs>${shadow(70)}
    <path d="M102 40v34L64 150q-4 14 10 14h92q14 0 10-14L138 74V40z" fill="#eaf4ff"/>
    <g clip-path="url(#${u}c)"><path d="M40 112c20-4 40 4 60 0s40-6 60-2 20 2 40 0V180H40z" fill="url(#${u}l)"/>
      <circle cx="104" cy="140" r="4" fill="#fff" fill-opacity=".7"/><circle cx="122" cy="128" r="3" fill="#fff" fill-opacity=".7"/><circle cx="134" cy="148" r="5" fill="#fff" fill-opacity=".6"/><circle cx="114" cy="154" r="2.4" fill="#fff" fill-opacity=".7"/></g>
    <path d="M102 40v34L64 150q-4 14 10 14h92q14 0 10-14L138 74V40z" fill="none" ${K}/>
    <rect x="96" y="30" width="48" height="11" rx="3" fill="#c98a4a" ${K}/>
    <path d="M128 84h8M132 100h10M136 116h10" stroke="#1b1726" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M96 84 76 128" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/>
    <path d="M184 62 204 42M184 62l18 18M184 62l-22-10M184 62l-4 26" stroke="#1b1726" stroke-width="6" stroke-linecap="round"/><path d="M184 62 204 42M184 62l18 18M184 62l-22-10M184 62l-4 26" stroke="#d7dbe6" stroke-width="3.4" stroke-linecap="round"/>
    ${ball(u, 162, 52, 9, "r")}${ball(u, 204, 42, 7, "w")}${ball(u, 202, 80, 7, "w")}${ball(u, 180, 88, 7, "w")}${ball(u, 184, 62, 11, "g")}`,

  // an atom: a nucleus of protons and neutrons inside three electron orbits
  atom: (u) => `<defs>${rad(u + "p", "#ff8a8e", "#b51c27")}${rad(u + "n", "#c3cfe6", "#5a6a8c")}${rad(u + "e", "#8fd0ff", "#1666c4")}</defs>${shadow(66)}
    ${[0, 60, 120].map((a) => `<ellipse cx="120" cy="96" rx="86" ry="28" transform="rotate(${a} 120 96)" fill="none" stroke="#1b1726" stroke-width="5"/><ellipse cx="120" cy="96" rx="86" ry="28" transform="rotate(${a} 120 96)" fill="none" stroke="#5a55ff" stroke-width="2.8"/>`).join("")}
    ${[[112, 88, "n"], [128, 88, "p"], [120, 80, "p"], [108, 102, "p"], [124, 104, "n"], [134, 98, "n"], [116, 95, "p"]].map(([x, y, g]) => ball(u, x, y, 9, g)).join("")}
    ${ball(u, 206, 96, 7, "e")}${ball(u, 77, 59, 7, "e")}${ball(u, 77, 133, 7, "e")}`,

  // a function plotted on squared paper, the area under it shaded, and a set square
  maths: (u) => `<defs><clipPath id="${u}c"><rect x="38" y="26" width="164" height="128" rx="10"/></clipPath>${lin(u + "s", "#ffc93c", "#e08a00")}</defs>${shadow(72)}
    <rect x="38" y="26" width="164" height="128" rx="10" fill="#fff"/>
    <g clip-path="url(#${u}c)"><path d="${Array.from({ length: 16 }, (_, i) => `M${38 + i * 11} 26v128`).join("")}${Array.from({ length: 12 }, (_, i) => `M38 ${26 + i * 11}h164`).join("")}" stroke="#cfd6ea" stroke-width="1"/>
      <path d="M100 132V99.7L100 99.7L101.7 100.9L103.3 102L105 103L106.6 104L108.2 104.8L109.8 105.6L111.3 106.1L112.8 106.6L114.3 106.8L115.8 106.8L117.3 106.6L118.7 106.1L120.1 105.4L121.5 104.4L122.8 103.2L124.1 101.5L125.3 99.6L126.6 97.3L127.8 94.6L128.9 91.5L130 88L131.1 84.4L132.2 80.9L133.3 77.6L134.5 74.5L135.7 71.6L136.9 68.8L138.1 66.2L139.3 63.8L140.6 61.5L141.9 59.3L143.1 57.3L144.4 55.4L145.8 53.7V132z" fill="#ffb27a"/>
      <path d="M52 132C76 30 112 150 130 88S176 40 196 52" fill="none" stroke="#4641ff" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M144 42h48" stroke="#ec3f8c" stroke-width="2.6" stroke-linecap="round"/><circle cx="168" cy="42" r="4.4" fill="#ec3f8c" ${KT}/></g>
    <path d="M48 132h146M60 142V36" stroke="#1b1726" stroke-width="2" stroke-linecap="round"/><path d="m190 128 6 4-6 4M56 40l4-6 4 6" fill="none" stroke="#1b1726" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="38" y="26" width="164" height="128" rx="10" fill="none" ${K}/>
    <path d="M150 174h64v-64zM168 166h34v-34z" fill="url(#${u}s)" fill-rule="evenodd" ${K}/><path d="M156 174v-5M164 174v-4M172 174v-5M180 174v-4M188 174v-5M196 174v-4M204 174v-5" stroke="#1b1726" stroke-width="1.2"/>`,

  // the scales of justice in brass, standing on a law book
  law: (u) => `<defs>${lin(u + "g", "#ffe08a", "#b8800f", 1, 1)}${lin(u + "b", "#9c2a45", "#5c1027")}</defs>${shadow(78)}
    <rect x="60" y="160" width="120" height="16" rx="3" fill="url(#${u}b)" ${K}/><path d="M66 165h108" stroke="#f3d27a" stroke-width="1.6"/>
    <path d="M98 160h44l-8-12h-28z" fill="url(#${u}g)" ${K}/><rect x="115" y="56" width="10" height="92" rx="3" fill="url(#${u}g)" ${K}/>
    <rect x="52" y="58" width="136" height="8" rx="4" fill="url(#${u}g)" ${K}/><circle cx="120" cy="50" r="8" fill="url(#${u}g)" ${K}/>
    <path d="M58 66 38 118M58 66l20 52M182 66l-20 52M182 66l20 52" stroke="#6b4a06" stroke-width="1.6"/>
    <path d="M32 118h52q-6 18-26 18t-26-18z" fill="url(#${u}g)" ${K}/><path d="M156 118h52q-6 18-26 18t-26-18z" fill="url(#${u}g)" ${K}/>
    <path d="M118 62V146" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>`,

  // a classical temple front in warm stone
  history: (u) => `<defs>${lin(u + "s", "#f6deb0", "#c99856")}${lin(u + "c", "#fbe8c4", "#d2a465", 1, 0)}${lin(u + "r", "#c2452f", "#7d2416")}</defs>${shadow(84)}
    <path d="M52 64 120 28l68 36z" fill="url(#${u}s)" ${K}/><path d="M76 60 120 38l44 22z" fill="url(#${u}r)" ${KT}/>
    <rect x="50" y="64" width="140" height="14" rx="2" fill="url(#${u}s)" ${K}/><path d="M56 71h128" stroke="#1b1726" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="4 4"/>
    ${[60, 90, 120, 150].map((x) => `<rect x="${x + 2}" y="78" width="26" height="6" rx="1" fill="url(#${u}s)" ${KT}/><rect x="${x + 5}" y="84" width="20" height="62" fill="url(#${u}c)" ${K}/><path d="M${x + 11} 88v54M${x + 15} 88v54M${x + 19} 88v54" stroke="#1b1726" stroke-opacity=".3" stroke-width="1.2"/><rect x="${x + 2}" y="146" width="26" height="6" rx="1" fill="url(#${u}s)" ${KT}/>`).join("")}
    <rect x="46" y="152" width="148" height="8" rx="1.5" fill="url(#${u}s)" ${K}/><rect x="38" y="160" width="164" height="8" rx="1.5" fill="url(#${u}s)" ${K}/><rect x="30" y="168" width="180" height="8" rx="1.5" fill="url(#${u}s)" ${K}/>`,

  // an open hardback with a ribbon and a fountain pen
  book: (u) => `<defs>${lin(u + "c", "#a3284c", "#5e0f2a")}${lin(u + "p", "#fffdf6", "#efe4cc", 1, 0)}${lin(u + "n", "#ffe08a", "#c48a12")}</defs>${shadow(84)}
    <path d="M32 58v104c36-8 64-4 88 8 24-12 52-16 88-8V58z" fill="url(#${u}c)" ${K}/>
    <path d="M120 64c-18-12-46-16-80-10v98c34-6 60-2 80 10z" fill="url(#${u}p)" ${K}/><path d="M120 64c18-12 46-16 80-10v98c-34-6-60-2-80 10z" fill="url(#${u}p)" ${K}/>
    <path d="M52 76c18-2 36 0 54 6M52 90c18-2 36 0 54 6M52 104c18-2 36 0 54 6M52 118c18-2 36 0 54 6M52 132c14-2 28 0 40 4M134 82c18-6 36-8 54-6M134 96c18-6 36-8 54-6M134 110c18-6 36-8 54-6" fill="none" stroke="#8a8fa8" stroke-width="2" stroke-linecap="round"/>
    <path d="M116 162v20l5-5 5 5v-18" fill="#e5484d" ${KT}/>
    <g transform="rotate(38 168 112)"><rect x="160" y="62" width="14" height="64" rx="5" fill="#1f2a44" ${K}/><rect x="160" y="104" width="14" height="6" fill="url(#${u}n)" ${KT}/><path d="M161 126h12l-6 22z" fill="url(#${u}n)" ${K}/><path d="M167 132v10" stroke="#1b1726" stroke-width="1.2"/><path d="M164 70v28" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/></g>`,

  // three speech bubbles in three languages
  language: (u) => `<defs>${lin(u + "a", "#6a66ff", "#3430c4")}${lin(u + "b", "#ff9a3d", "#e0600a")}${lin(u + "c", "#1fc8b4", "#0b8c8c")}</defs>${shadow(76)}
    <path d="M40 34h88q12 0 12 12v40q0 12-12 12H74l-20 18v-18H40q-12 0-12-12V46q0-12 12-12z" fill="url(#${u}a)" ${K}/>
    <text x="84" y="76" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="30" font-weight="700" fill="#fff">Aa</text>
    <path d="M200 76h-82q-12 0-12 12v36q0 12 12 12h50l20 18v-18h12q12 0 12-12V88q0-12-12-12z" fill="url(#${u}b)" ${K}/>
    <text x="159" y="116" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="22" font-weight="700" fill="#fff">¡Hola!</text>
    <path d="M152 22h44q10 0 10 10v14q0 10-10 10h-6v12l-12-12h-26q-10 0-10-10V32q0-10 10-10z" fill="url(#${u}c)" ${K}/>
    <text x="174" y="46" text-anchor="middle" font-family="Geist, Inter, system-ui, sans-serif" font-size="17" font-weight="700" fill="#fff">Ça va</text>`,

  // a painter's palette with paint and a brush
  art: (u) => `<defs>${lin(u + "w", "#ecbd84", "#b5773a", 1, 1)}${lin(u + "m", "#e8ebf2", "#8d93a6", 1, 0)}</defs>${shadow(80)}
    <path d="M118 30c-52 0-84 32-84 66 0 30 22 54 52 54 16 0 18-12 10-22-8-10-4-22 10-22h26c32 0 52-16 52-38 0-22-26-38-66-38zM70 112a9 9 0 1 0 0 .1z" fill="url(#${u}w)" fill-rule="evenodd" ${K}/>
    ${[[66, 78, "#e5484d"], [92, 56, "#f5b400"], [126, 50, "#2fbf71"], [158, 58, "#2d7ff9"], [174, 84, "#8b5cf6"], [100, 86, "#fff"]].map(([x, y, c]) => `<path d="M${x - 10} ${y}c0-8 6-12 11-11 7 1 10 6 9 12-1 7-7 9-12 8-5 0-8-4-8-9z" fill="${c}" ${KT}/><circle cx="${x - 2}" cy="${y - 4}" r="2.4" fill="#fff" fill-opacity=".6"/>`).join("")}
    <g transform="rotate(-38 172 136)"><rect x="166" y="96" width="12" height="70" rx="5" fill="#1f2a44" ${K}/><rect x="165" y="86" width="14" height="14" rx="2" fill="url(#${u}m)" ${K}/><path d="M166 86c0-10 4-18 6-22 2 4 6 12 6 22z" fill="#e5484d" ${K}/></g>`,

  // a staff with beamed notes over a piano keyboard
  music: (u) => `<defs>${lin(u + "k", "#ffffff", "#dfe3ee")}${lin(u + "b", "#3a3d52", "#0e0f18")}</defs>${shadow(84)}
    <path d="M40 30h160M40 40h160M40 50h160M40 60h160M40 70h160" stroke="#6b7088" stroke-width="1.4"/>
    <ellipse cx="78" cy="65" rx="8" ry="5.6" transform="rotate(-22 78 65)" fill="#4641ff" ${KT}/><ellipse cx="112" cy="50" rx="8" ry="5.6" transform="rotate(-22 112 50)" fill="#4641ff" ${KT}/>
    <path d="M85 63V22M119 48V16" stroke="#1b1726" stroke-width="2.6" stroke-linecap="round"/><path d="M85 22 119 16v8l-34 6z" fill="#1b1726"/>
    <ellipse cx="152" cy="55" rx="8" ry="5.6" transform="rotate(-22 152 55)" fill="#ec3f8c" ${KT}/><path d="M159 53V18c4 8 14 10 12 22" fill="none" stroke="#1b1726" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="34" y="96" width="172" height="74" rx="6" fill="#1b1726"/>
    ${Array.from({ length: 10 }, (_, i) => `<rect x="${38 + i * 16.4}" y="100" width="15" height="66" rx="2.5" fill="${i === 4 ? "#7d79ff" : `url(#${u}k)`}" ${KT}/>`).join("")}
    ${[0, 1, 3, 4, 5, 7, 8].map((i) => `<rect x="${49 + i * 16.4}" y="100" width="10" height="40" rx="2" fill="url(#${u}b)" ${KT}/>`).join("")}`,

  // a candlestick chart on a dark panel, with a stack of coins
  finance: (u) => `<defs>${lin(u + "d", "#1d2140", "#0d0f22")}${lin(u + "c", "#ffe07a", "#c98a0c", 1, 0)}</defs>${shadow(80)}
    <rect x="30" y="28" width="164" height="124" rx="12" fill="url(#${u}d)" ${K}/>
    <path d="M42 60h140M42 88h140M42 116h140" stroke="#ffffff" stroke-opacity=".1"/>
    ${[[52, 120, 132, 0], [68, 110, 126, 1], [84, 112, 120, 0], [100, 94, 114, 1], [116, 98, 106, 0], [132, 78, 100, 1], [148, 70, 86, 1], [164, 56, 76, 1]].map(([x, a, b, up]) => `<path d="M${x} ${a - 8}v${b - a + 16}" stroke="${up ? "#2ee08a" : "#ff5a5f"}" stroke-width="1.6"/><rect x="${x - 5}" y="${a}" width="10" height="${b - a}" rx="1.5" fill="${up ? "#2ee08a" : "#ff5a5f"}"/>`).join("")}
    <path d="M46 124c20-4 34-14 50-18s30-14 44-24 30-16 44-26" fill="none" stroke="#ffcf3f" stroke-width="2.4" stroke-linecap="round"/>
    ${[0, 1, 2, 3].map((i) => `<ellipse cx="188" cy="${168 - i * 9}" rx="22" ry="7" fill="url(#${u}c)" ${K}/>`).join("")}<path d="M180 141h16" stroke="#8a5a00" stroke-width="1.6" stroke-linecap="round"/>`,

  // a leather briefcase with brass clasps and a pie chart
  business: (u) => `<defs>${lin(u + "l", "#a8693a", "#5a3415")}${lin(u + "g", "#ffe08a", "#b8800f", 1, 1)}</defs>${shadow(80)}
    <path d="M96 62v-12q0-8 8-8h32q8 0 8 8v12" fill="none" stroke="#1b1726" stroke-width="9" stroke-linecap="round"/><path d="M96 62v-12q0-8 8-8h32q8 0 8 8v12" fill="none" stroke="#6a3d19" stroke-width="5.6" stroke-linecap="round"/>
    <rect x="42" y="62" width="156" height="106" rx="12" fill="url(#${u}l)" ${K}/><path d="M42 98h156" stroke="#1b1726" stroke-width="1.6"/>
    <rect x="50" y="70" width="140" height="90" rx="8" fill="none" stroke="#f0c48e" stroke-opacity=".55" stroke-width="1.3" stroke-dasharray="3 3"/>
    <rect x="72" y="92" width="18" height="14" rx="2.5" fill="url(#${u}g)" ${K}/><rect x="150" y="92" width="18" height="14" rx="2.5" fill="url(#${u}g)" ${K}/>
    <path d="M52 74h40" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>
    <circle cx="190" cy="52" r="24" fill="#2d7ff9" ${K}/><path d="M190 52V28a24 24 0 0 1 22.8 31.4z" fill="#ff8a2a" ${K}/><path d="M190 52l22.8 7.4A24 24 0 0 1 176 71.4z" fill="#1fc8b4" ${K}/>`,

  // a laptop with code on its screen
  computing: (u) => `<defs>${lin(u + "m", "#f1f3f8", "#a7adbf")}${lin(u + "s", "#171a2e", "#0b0d1a")}</defs>${shadow(88)}
    <rect x="50" y="32" width="140" height="98" rx="9" fill="#2a2d40" ${K}/><rect x="58" y="40" width="124" height="80" rx="4" fill="url(#${u}s)"/>
    ${[[66, 52, 30, "#ff7ab2"], [100, 52, 40, "#7aa2ff"], [74, 64, 44, "#ffd166"], [122, 64, 22, "#5eead4"], [74, 76, 28, "#7aa2ff"], [106, 76, 50, "#c3c7d9"], [82, 88, 36, "#5eead4"], [122, 88, 26, "#ff7ab2"], [74, 100, 20, "#ffd166"], [66, 110, 16, "#ff7ab2"]].map(([x, y, w, c]) => `<path d="M${x} ${y}h${w}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`).join("")}
    <rect x="138" y="106" width="3" height="10" fill="#fff"><animate attributeName="opacity" values="1;0;1" dur="1.2s" repeatCount="indefinite"/></rect>
    <path d="M30 136h180l-10 16q-3 5-9 5H49q-6 0-9-5z" fill="url(#${u}m)" ${K}/><path d="M104 136q0 6 6 6h20q6 0 6-6" fill="#c3c8d6" ${KT}/>`,

  // two meshing gears, steel and copper
  engineering: (u) => `<defs>${lin(u + "s", "#e3e8f1", "#6b7790", 1, 1)}${lin(u + "o", "#ffad5c", "#b5480a", 1, 1)}</defs>${shadow(78)}
    <path d="${gear(96, 104, 46, 12, 11)}" fill="url(#${u}s)" ${K}/><circle cx="96" cy="104" r="32" fill="none" stroke="#1b1726" stroke-opacity=".3" stroke-width="1.4"/>
    ${[0, 1, 2, 3, 4].map((i) => { const a = (i * 2 * Math.PI) / 5 - 0.3; return `<circle cx="${r1(96 + 21 * Math.cos(a))}" cy="${r1(104 + 21 * Math.sin(a))}" r="6.5" fill="#3a4256" ${KT}/>`; }).join("")}
    <circle cx="96" cy="104" r="10" fill="#3a4256" ${K}/><circle cx="96" cy="104" r="4" fill="#d5dae5"/>
    <path d="${gear(170, 62, 26, 9, 10, 0.18)}" fill="url(#${u}o)" ${K}/><circle cx="170" cy="62" r="8" fill="#5e2a06" ${K}/><circle cx="170" cy="62" r="3" fill="#ffd2a8"/>
    <path d="M66 82a40 40 0 0 1 22-14" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3.4" stroke-linecap="round"/>`,

  // the Earth, oceans and continents, with a leaf
  ecology: (u) => `<defs><clipPath id="${u}c"><circle cx="116" cy="94" r="62"/></clipPath>${rad(u + "o", "#5cc2ff", "#1450b8")}${lin(u + "l", "#53d68e", "#178a4c")}${lin(u + "f", "#6fe09f", "#149150", 1, 1)}</defs>${shadow(70)}
    <circle cx="116" cy="94" r="62" fill="url(#${u}o)"/>
    <g clip-path="url(#${u}c)"><path d="M60 50c14-10 30-6 36 4 6 8 0 16 8 22s4 18-6 22c-8 4-8 14-16 18-10 4-20-6-22-16-2-12-12-14-12-26 0-10 4-18 12-24zM118 40c10-6 26-4 34 4 10 10 26 6 30 18s-6 20-16 18c-12-2-14 10-24 12-8 2-10 14-6 22 6 12 0 22-10 26-8 2-12-8-12-18 0-12-8-16-6-26 2-8 12-10 12-20 0-8-10-10-8-18 1-6 2-12 6-18z" fill="url(#${u}l)" ${KT}/>
      <path d="M60 64c10-8 24-10 30-4" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="5" stroke-linecap="round"/></g>
    <circle cx="116" cy="94" r="62" fill="none" ${K}/><circle cx="116" cy="94" r="68" fill="none" stroke="#7fd0ff" stroke-opacity=".55" stroke-width="3"/>
    <path d="M168 168c-6-30 12-54 46-58 4 34-16 58-46 58z" fill="url(#${u}f)" ${K}/><path d="M168 168c10-20 22-36 40-50M186 150l-2-14M194 138l12 2" fill="none" stroke="#0d5a30" stroke-width="1.6" stroke-linecap="round"/>`,

  // a stopwatch, its lap arc in orange
  sport: (u) => `<defs>${lin(u + "m", "#eef1f6", "#8b93a8", 1, 1)}</defs>${shadow(64)}
    <rect x="110" y="20" width="20" height="14" rx="3" fill="url(#${u}m)" ${K}/><rect x="104" y="12" width="32" height="10" rx="4" fill="#e5484d" ${K}/>
    <path d="m160 42 10-10 8 8-10 10z" fill="url(#${u}m)" ${K}/>
    <circle cx="120" cy="104" r="64" fill="url(#${u}m)" ${K}/><circle cx="120" cy="104" r="52" fill="#fff" ${K}/>
    <path d="M120 58a46 46 0 0 1 44 33" fill="none" stroke="#ff7a1a" stroke-width="8" stroke-linecap="round"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; const p = (r) => `${r1(120 + r * Math.sin(a))} ${r1(104 - r * Math.cos(a))}`; return `<path d="M${p(i % 3 ? 44 : 40)}L${p(48)}" stroke="#1b1726" stroke-width="${i % 3 ? 1.6 : 2.6}" stroke-linecap="round"/>`; }).join("")}
    <path d="M120 104 150 82" stroke="#e5484d" stroke-width="3.4" stroke-linecap="round"/><path d="M120 104V74" stroke="#1b1726" stroke-width="3" stroke-linecap="round"/><circle cx="120" cy="104" r="5" fill="#1b1726"/>
    <path d="M74 80a52 52 0 0 1 20-24" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>`,

  // a chalkboard on an easel, a theorem chalked on it
  teaching: (u) => `<defs>${lin(u + "w", "#c98a4a", "#7f4c1c")}${lin(u + "b", "#2c6a50", "#163d2e", 1, 1)}</defs>${shadow(80)}
    <path d="M76 140 58 178M164 140l18 38M120 140v38" stroke="#1b1726" stroke-width="9" stroke-linecap="round"/><path d="M76 140 58 178M164 140l18 38M120 140v38" stroke="#a8692e" stroke-width="5.6" stroke-linecap="round"/>
    <rect x="30" y="30" width="180" height="112" rx="7" fill="url(#${u}w)" ${K}/><rect x="40" y="40" width="160" height="92" rx="3" fill="url(#${u}b)" ${KT}/>
    <text x="54" y="74" font-family="Geist, Inter, system-ui, sans-serif" font-size="20" font-weight="600" fill="#f4f7ef">a² + b² = c²</text>
    <path d="M60 120V90l40 30z" fill="none" stroke="#ffd66b" stroke-width="2.2" stroke-linejoin="round"/><path d="M60 114h6v6" fill="none" stroke="#ffd66b" stroke-width="1.6"/>
    <path d="M124 100c12-8 22 6 34-2s20 4 28-2" fill="none" stroke="#8fd3ff" stroke-width="2.2" stroke-linecap="round"/><path d="M124 118h50" stroke="#f4f7ef" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
    <rect x="44" y="132" width="152" height="6" rx="2" fill="#7f4c1c" ${KT}/><rect x="150" y="128" width="16" height="5" rx="2" fill="#fff" ${KT}/>`,

  // a graduation cap on a stack of books: a degree, a course
  course: (u) => `<defs>${lin(u + "k", "#3b4270", "#14172e", 1, 1)}${lin(u + "g", "#ffd84a", "#c98a0c")}</defs>${shadow(80)}
    <rect x="46" y="150" width="148" height="22" rx="4" fill="#233a7a" ${K}/><path d="M52 157h136M52 164h136" stroke="#f2e7cf" stroke-width="3"/>
    <rect x="56" y="128" width="132" height="22" rx="4" fill="#8a1f3a" ${K}/><path d="M62 135h120M62 142h120" stroke="#f2e7cf" stroke-width="3"/>
    <rect x="50" y="106" width="136" height="22" rx="4" fill="#1f6b4a" ${K}/><path d="M56 113h124M56 120h124" stroke="#f2e7cf" stroke-width="3"/>
    <path d="M86 72v22c0 8 16 14 34 14s34-6 34-14V72" fill="url(#${u}k)" ${K}/>
    <path d="M120 34 196 62 120 90 44 62z" fill="url(#${u}k)" ${K}/><path d="M120 40 180 62" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>
    <circle cx="120" cy="62" r="4.5" fill="url(#${u}g)" ${KT}/><path d="M120 62 172 80v26" fill="none" stroke="#1b1726" stroke-width="4" stroke-linecap="round"/><path d="M120 62 172 80v26" fill="none" stroke="#f5b400" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M166 104h12l3 20h-18z" fill="url(#${u}g)" ${K}/>`,
};

export const SUBJECT_ART = Object.keys(DRAW);

/** The inside of a 240 × 200 subject illustration (with its own <defs>), or "" when the subject has none. */
export function subjectArt(name) {
  const f = DRAW[name];
  return f ? f(`sa${++seq}-`) : "";
}
