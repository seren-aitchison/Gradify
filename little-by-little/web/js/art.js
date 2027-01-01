/* Icons, pearls, rings, charts and the six dream pictures, all drawn here as SVG. */
"use strict";

const ICONS = {
  home: '<path d="M4 11l8-7 8 7v8a1 1 0 01-1 1H5a1 1 0 01-1-1z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  flag: '<path d="M6 21V4h12l-2.500 4L18 12H6"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z"/>',
  balance: '<path d="M20 14.500A8.500 8.500 0 119.500 4a7 7 0 0010.500 10.500z"/><circle cx="13" cy="12" r="1.500"/>',
  image: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 16l5-5 4 4 3-3 4 4"/>',
  trend: '<path d="M3 17l6-6 4 3 8-8M15 6h6v6"/>',
  book: '<path d="M12 6c-2-1.500-5-2-8-1v13c3-1 6-.500 8 1 2-1.500 5-2 8-1V5c-3-1-6-.500-8 1zm0 0v13"/>',
  note: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.500-4.500"/>',
  bell: '<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4"/>',
  moon: '<path d="M20 14.500A8.500 8.500 0 119.500 4a7 7 0 0010.500 10.500z"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
  move: '<circle cx="14" cy="4.500" r="1.800"/><path d="M5 11l4-3 4 1 2 4 4 1M12 9l-2 6 4 3v4M10 15l-4 5"/>',
  list: '<path d="M10 6h10M10 12h10M10 18h10M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
  grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  wallet: '<path d="M4 7a2 2 0 012-2h11v4M4 7v10a2 2 0 002 2h13a1 1 0 001-1v-8a1 1 0 00-1-1H6a2 2 0 01-2-2z"/><circle cx="16" cy="14" r="1"/>',
  meal: '<path d="M6 3v7a2 2 0 004 0V3M8 3v18M17 21V3c-2 1-3.500 4-3.500 8H17"/>',
  spark: '<path d="M11 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16l.800 2.200L22 19l-2.200.800L19 22l-.800-2.200L16 19l2.200-.800z"/>',
  gift: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7 4.500S10 3 12 7c2-4 5-4 5-2.500S15 7 12 7z"/>',
  plane: '<path d="M21 4L3 11l6 3 2 6 3-5 5 3zM9 14l12-10"/>',
  repeat: '<path d="M17 3l3 3-3 3M20 6H8a4 4 0 00-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 004-4v-1"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10l5-3v10l-5-3"/>',
  star: '<path d="M12 4l2.400 5 5.600.700-4 3.800 1 5.500-5-2.700-5 2.700 1-5.500-4-3.800 5.600-.700z"/>',
  week: '<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 10h18M9 10v10M15 10v10"/>',
  drop: '<path d="M12 3s7 7.500 7 12a7 7 0 01-14 0c0-4.500 7-12 7-12z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  more: '<circle cx="5" cy="12" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="19" cy="12" r="1.500"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900L7 7M17 17l2.100 2.100M19.100 4.900L17 7M7 17l-2.100 2.100"/>'
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.star}</svg>`;

const pearl = (color, extra = "") => `<i class="pearl" style="--c:${color}" ${extra}></i>`;

const bar = (p, color, color2) => `<span class="bar"><b style="width:${p}%;background:${color2 ? `linear-gradient(90deg,${color},${color2})` : color}"></b></span>`;

/* ring with a gradient arc, used for the focus timer, habits and dreams */
function ring(p, inner, cls = "", from = "#6c93dc", to = "#e0709a") {
  const r = 44, C = 2 * Math.PI * r, id = "g" + uid();
  return `<div class="ring ${cls}"><svg viewBox="0 0 100 100"><defs><linearGradient id="${id}" x1="1" y1="0" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>
  <circle cx="50" cy="50" r="${r}" class="track"/><circle cx="50" cy="50" r="${r}" class="arc" stroke="url(#${id})" stroke-dasharray="${C * clamp(p, 0, 100) / 100} ${C}" ${p > 0 ? "" : 'style="opacity:0"'}/></svg><div class="ring-in">${inner}</div></div>`;
}

/* the year as 365 dots in rings, filled from the outside in */
function yearRing(log, inner) {
  const rings = [[92, 100], [83, 90], [74, 80], [65, 70], [56, 25]];
  let n = 0, out = "";
  const ordered = [...log].sort((a, b) => a.d < b.d ? -1 : 1);
  rings.forEach(([rad, count], k) => {
    for (let i = 0; i < count && n < 365; i++, n++) {
      const a = i / count * 2 * Math.PI - Math.PI / 2 + k * .03, e = ordered[n];
      out += `<circle cx="${(100 + rad * Math.cos(a)).toFixed(1)}" cy="${(100 + rad * Math.sin(a)).toFixed(1)}" r="2.6" fill="${e ? CATS[e.c].c : "var(--track)"}"/>`;
    }
  });
  return `<div class="year-ring"><svg viewBox="0 0 200 200" role="img" aria-label="${log.length} of ${YEAR_GOAL} little goals">${out}</svg><div class="ring-in">${inner}</div></div>`;
}

/* smooth path through points */
function smooth(pts) {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
  }
  return d;
}

function spark(values, color = "#d5537f", w = 120, h = 50) {
  if (values.length < 2) values = [0, values[0] || 0];
  const lo = Math.min(...values), span = (Math.max(...values) - lo) || 1;
  const pts = values.map((v, i) => [+(i / (values.length - 1) * w).toFixed(1), +(h - 6 - (v - lo) / span * (h - 12)).toFixed(1)]);
  const d = smooth(pts);
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d} L${w},${h} L0,${h} Z" fill="${color}" opacity=".12"/><path d="${d}" fill="none" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
}

/* ---------- dream pictures ---------- */
const R = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const C = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`;
const P = (d, f) => `<path d="${d}" fill="${f}"/>`;

const ARTS = {
  town() {
    let s = R(0, 0, 300, 260, "#bcd8ee") + R(0, 118, 300, 142, "#4f8fb8") + P("M0 70Q90 60 170 140L200 260H0Z", "#8f9e78");
    const r = rng(5), walls = ["#f3e3d3", "#eeb7a8", "#f6d2c4", "#fbf3ea", "#e9c9a0"];
    for (let row = 0; row < 6; row++) for (let i = 0; i < 5; i++) {
      const w = 30 + r() * 22, h = 28 + r() * 16, x = i * 38 - 12 + r() * 14 + row * 4, y = 80 + row * 28 + r() * 8 + i * 5;
      if (x > 190 && row < 3) continue;
      s += R(x, y, w, h, walls[(r() * 5) | 0]) + P(`M${x - 3} ${y}L${x + w / 2} ${y - 13}L${x + w + 3} ${y}Z`, r() > .35 ? "#c5654b" : "#a84f3c");
      s += R(x + 6, y + 7, 6, 9, "#5b6b86", 1) + R(x + w - 13, y + 7, 6, 9, "#5b6b86", 1);
    }
    return s + P("M200 190q30-8 50 6t50 0v64H190Z", "#3f7ea8");
  },
  candles() {
    let s = R(0, 0, 300, 260, "#efe6df") + R(20, 112, 260, 10, "#c39a78") + R(20, 228, 260, 12, "#b48a68");
    const r = rng(9), wax = ["#f7dfd8", "#efc0bb", "#fbeee4", "#e8a9a8", "#f3d3c4"];
    const row = (base, n) => { for (let i = 0; i < n; i++) { const w = 22 + r() * 10, h = 30 + r() * 48, x = 30 + i * (244 / n); s += R(x, base - h, w, h, wax[(r() * 5) | 0], 5) + R(x + w / 2 - 1, base - h - 7, 2, 8, "#5a4a46") + R(x + 3, base - h + 4, 4, h - 10, "#fff8", 2); } };
    row(112, 7); row(228, 8);
    return s;
  },
  shoes() {
    const shoe = (x, y, f) => `<g transform="translate(${x} ${y})">${P("M0 52Q2 14 30 8L58 4Q70 34 112 42Q150 48 154 66V74H4Z", f)}${R(2, 70, 154, 16, "#fbfbfb", 8)}${P("M52 16l26 20M62 12l28 22M74 20l24 14", "none").replace('fill="none"', 'fill="none" stroke="#fff" stroke-width="4"')}${P("M8 56Q50 66 96 58", "none").replace('fill="none"', 'fill="none" stroke="#fff" stroke-width="3" opacity=".7"')}</g>`;
    return R(0, 0, 300, 260, "#d8e4ec") + P("M0 130Q80 96 160 122T300 104V260H0Z", "#a9b78a") + P("M110 120L40 260H290L180 120Z", "#c9b29a") + shoe(46, 130, "#eaa0b0") + shoe(112, 158, "#f2b5c2");
  },
  sofa() {
    let s = R(0, 0, 300, 260, "#eef0ec") + R(0, 206, 300, 54, "#d9c3a5") + R(34, 104, 190, 84, "#8fb0c9", 22) + R(18, 146, 224, 60, "#7ea2bd", 18) + R(40, 204, 8, 16, "#9b7652") + R(210, 204, 8, 16, "#9b7652");
    s += R(52, 122, 46, 44, "#f1c4c0", 12) + R(104, 126, 44, 40, "#f6e3cf", 12) + R(160, 122, 46, 44, "#eda9b4", 12);
    s += R(206, 178, 88, 10, "#b98d63", 4) + R(216, 188, 6, 46, "#a37a55") + R(278, 188, 6, 46, "#a37a55") + R(238, 148, 22, 30, "#d8b89c", 6);
    for (const [x, y, c] of [[234, 134, "#e78aa0"], [252, 126, "#f1aebc"], [266, 140, "#d9657f"], [244, 118, "#f6c6cf"], [260, 154, "#ea98a9"]]) s += C(x, y, 13, c) + C(x, y, 5, "#fff", .4);
    return s + R(40, 30, 54, 44, "#fff", 4) + R(46, 36, 42, 32, "#e6cdd2");
  },
  books() {
    let s = R(0, 0, 300, 260, "#ecebe8") + R(0, 190, 300, 70, "#f7f4ef") + R(0, 0, 90, 190, "#fff", 0);
    [["#d8b48c", 62, 190, 190], ["#9dbbd4", 74, 166, 168], ["#efe3d1", 66, 142, 180], ["#e9a8b4", 80, 118, 158]].forEach(([c, x, y, w]) => { s += R(x, y, w, 24, c, 5) + R(x + 8, y + 5, w - 8, 14, "#fffaf0", 2) + R(x, y, 12, 24, c, 4); });
    return s + R(126, 66, 56, 52, "#e8a9b4", 10) + P("M182 78a18 18 0 010 28", "none").replace('fill="none"', 'fill="none" stroke="#e8a9b4" stroke-width="8"') + R(130, 70, 48, 8, "#8a6a5a", 4);
  },
  mugs() {
    let s = R(0, 0, 300, 260, "#e8ded4") + R(0, 118, 300, 142, "#c9a27e") + R(30, 30, 40, 70, "#d8c2ad", 12) + R(84, 52, 50, 48, "#f3ece4", 16);
    const r = rng(4), glaze = ["#eeb4ae", "#f5d5cc", "#a9c4d6", "#e59c9c", "#f8ede2"];
    for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) {
      const x = 22 + i * 66 + row * 12, y = 112 + row * 44 + r() * 8, c = glaze[(r() * 5) | 0];
      s += `<path d="M${x + 38} ${y + 10}a12 12 0 010 22" fill="none" stroke="${c}" stroke-width="6"/>` + R(x, y, 40, 40, c, 9) + `<ellipse cx="${x + 20}" cy="${y + 3}" rx="19" ry="6" fill="#0002"/>` + R(x + 6, y + 10, 5, 22, "#fff6", 3);
    }
    return s;
  },
  sky() {
    return R(0, 0, 300, 260, "#c9d9f6") + C(220, 70, 34, "#fbe3c8") + [[50, 190, 60], [120, 200, 70], [200, 185, 66], [270, 205, 55], [20, 230, 70], [160, 240, 90]].map(a => C(a[0], a[1], a[2], "#fff", .9)).join("") + C(90, 150, 30, "#f7cfe0", .8);
  }
};
const artSvg = name => `<svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(ARTS[name] || ARTS.sky)()}</svg>`;
