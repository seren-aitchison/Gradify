// Share cards, drawn on a canvas in the browser as PNGs 1080 wide, in two formats: Story (9:16, 1080×1920) for
// stories and TikTok, and Post (4:5, 1080×1350) for photo comments and feeds. Layouts:
//   drawYear       one tracker: the headline number, three stats, the year as a ribbon, in the tracker's own colour
//   drawLife       "My 2026 in Gradify": up to six trackers as tiles, each a little year in its own colour
//   drawMilestone  a poster for the biggest milestone (a 100-day run, 1,000 hours…)
//   drawMastery    a subject (or all of them): a ring for the share of lessons done, a bar per topic in turn colours
//   drawReceipt / drawGrade, fitted to the format
//   drawSticker    the last 30 days as dots on a see-through PNG, to lay over a photo
//   drawPostcard   one chapter or bookmarked day: its days as dots, three numbers and the win
//   drawWrapped    "My year in dots": the year, its number of days, four stats
//   replayCanvas / recordReplay   the year filling in dot by dot, as a short video
// One look across all of them: a quiet surface (Obsidian, Paper, or Tinted with the colour), one raised card,
// hairlines, line icons (kit/core/icons.js), a small getgradify.com mark. `priv` (Hide numbers) leaves every number
// off, so a period or mood grid can be shared without the figures. The numbers come from kit/game/dots.js.
import { MONTH_NAMES, PALETTE, ROW_HUES, colourOf, summaryLine, headline, mix } from "./dots.js";
const ROW_HEX = ROW_HUES.map((k) => PALETTE[k].hex);
import { ICONS } from "../core/icons.js";

const W = 1080, SANS = "Inter, -apple-system, 'SF Pro Display', 'Segoe UI', system-ui, sans-serif", MONO = "'Geist Mono', ui-monospace, 'SF Mono', Menlo, monospace";
export const FORMATS = { story: { name: "Story", h: 1920 }, post: { name: "Post", h: 1350 } };
const fmt = (n) => Number(n).toLocaleString("en-GB", { maximumFractionDigits: 1 });

function rr(g, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
const fill = (g, colour, ...box) => { g.fillStyle = colour; rr(g, ...box); g.fill(); };
function text(g, s, x, y, { size = 32, weight = 500, colour = "#000", align = "left", font = SANS, max = null, track = 0 } = {}) {
  g.font = `${weight} ${size}px ${font}`; g.fillStyle = colour; g.textAlign = align; g.textBaseline = "alphabetic";
  if ("letterSpacing" in g) g.letterSpacing = `${track}px`;
  let str = String(s);
  if (max) while (str.length > 1 && g.measureText(str).width > max) str = `${str.slice(0, -2)}…`;
  g.fillText(str, x, y);
  const w = g.measureText(str).width;
  g.textAlign = "left"; if ("letterSpacing" in g) g.letterSpacing = "0px";
  return w;
}
const hair = (g, theme, x1, x2, y) => { g.fillStyle = theme.line; g.fillRect(x1, y, x2 - x1, 2); };
function canvas(h) { const c = document.createElement("canvas"); c.width = W; c.height = h; return [c, c.getContext("2d")]; }

// a line icon from kit/core/icons.js, stroked at any size (paths, circles and rects)
export function drawIcon(g, name, x, y, size, colour) {
  const svg = ICONS[name]; if (!svg) return;
  g.save(); g.translate(x, y); g.scale(size / 24, size / 24); g.strokeStyle = colour; g.lineWidth = 2; g.lineCap = "round"; g.lineJoin = "round";
  for (const [, tag, attrs] of svg.matchAll(/<(path|circle|rect)([^>]*)\/>/g)) {
    const a = Object.fromEntries([...attrs.matchAll(/([a-z]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
    if (tag === "path") g.stroke(new Path2D(a.d));
    else if (tag === "circle") { g.beginPath(); g.arc(+a.cx, +a.cy, +a.r, 0, Math.PI * 2); g.stroke(); }
    else { rr(g, +a.x, +a.y, +a.width, +a.height, +(a.rx || 0)); g.stroke(); }
  }
  g.restore();
}
// the page (a wash of the colour on Tinted) and the one card on it
function surface(g, theme, H) {
  if (theme.tint) { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, theme.bg2); gr.addColorStop(1, theme.bg); g.fillStyle = gr; } else g.fillStyle = theme.bg;
  g.fillRect(0, 0, W, H);
  g.save(); g.shadowColor = theme.dark ? "rgba(0,0,0,.45)" : "rgba(40,30,20,.08)"; g.shadowBlur = 90; g.shadowOffsetY = 28;
  fill(g, theme.card, 72, 72, W - 144, H - 214, 64); g.restore();
  g.strokeStyle = theme.line; g.lineWidth = 2; rr(g, 73, 73, W - 146, H - 216, 63); g.stroke();
}
// the getgradify.com mark: a small spectrum dot and the address, quiet, centred under the card
function mark(g, theme, H) {
  g.font = `600 30px ${SANS}`; const w = g.measureText("getgradify.com").width, x = (W - w - 34) / 2, y = H - 58;
  const grad = g.createLinearGradient(x, 0, x + 22, 0); grad.addColorStop(0, "#4641ff"); grad.addColorStop(.5, "#f055dd"); grad.addColorStop(1, "#ffc002");
  g.fillStyle = grad; g.beginPath(); g.arc(x + 11, y - 10, 11, 0, Math.PI * 2); g.fill();
  text(g, "getgradify.com", x + 34, y, { size: 30, weight: 600, colour: theme.mute });
}
const kicker = (g, s, x, y, theme) => text(g, String(s), x, y, { size: 30, weight: 600, colour: theme.mute });
// a number with its unit tucked against it on the same baseline ("1,233h", "12 days")
function figure(g, v, u, x, y, { size, theme, max }) {
  const vw = text(g, v, x, y, { size, weight: 800, colour: theme.ink, track: -1.5, max });
  if (u) text(g, u, x + vw + (u.length <= 2 ? 3 : 10), y, { size: Math.round(size * (u.length <= 2 ? 0.58 : 0.42)), weight: 600, colour: theme.mute });
}
// the year as a ribbon: a month per row, a soft rail, a rounded square on every day something was done
function ribbon(g, { tracker, grid, months }, theme, { x, y, w, rowH, counts = true, label = true }) {
  const labelW = label ? 84 : 0, countW = counts ? 64 : 0, railX = x + labelW, railW = w - labelW - countW, h = rowH - Math.round(rowH * .29), pad = 6, pitch = (railW - 2 * pad) / 31, cell = Math.min(h - 10, pitch - 5);
  grid.forEach((month, m) => {
    const ry = y + m * rowH;
    if (label) text(g, MONTH_NAMES[m], x, ry + h / 2 + 10, { size: 27, weight: 600, colour: theme.mute });
    fill(g, theme.track, railX, ry, railW, h, h / 2);
    for (const c of month) if (c.lvl && !c.future) fill(g, colourOf(tracker, c.lvl, theme), railX + pad + (c.day - 1) * pitch + (pitch - cell) / 2, ry + (h - cell) / 2, cell, cell, cell * 0.3);
    if (counts) text(g, months[m].dots || "–", x + w, ry + h / 2 + 10, { size: 27, weight: 600, colour: months[m].dots ? theme.ink : theme.mute, align: "right" });
  });
}

/** one tracker's year, in its own colour */
export function drawYear({ main, others = [], theme, year, top = null, format = "story", priv = false, cap = "" }) {
  const story = format === "story", H = FORMATS[format].h, [c, g] = canvas(H), L = 144, R = W - 144;
  surface(g, theme, H);
  const { tracker, stats } = main;
  drawIcon(g, tracker.icon, L, 150, 38, theme.accent);
  kicker(g, `Gradify · ${year}`, L + 56, 180, theme);
  text(g, tracker.name, L, story ? 276 : 262, { size: story ? 72 : 64, weight: 800, colour: theme.ink, max: R - L, track: -1.5 });
  let y;
  if (priv) {
    // no numbers: the year speaks for itself, with the line under the title
    text(g, "My year, a day at a time", L, story ? 340 : 318, { size: 34, weight: 500, colour: theme.mute });
    hair(g, theme, L, R, story ? 400 : 370); y = story ? 450 : 410;
  } else {
    const by = story ? 470 : 420, size = story ? 196 : 150;
    const big = text(g, Number(stats.dots).toLocaleString("en-GB"), L - 6, by, { size, weight: 800, colour: theme.ink, track: -8 });
    text(g, `active day${stats.dots === 1 ? "" : "s"}`, L + big + 22, by - 52, { size: 38, weight: 600, colour: theme.ink });
    text(g, cap || `of ${stats.days} so far`, L + big + 22, by - 6, { size: 30, weight: 500, colour: theme.mute, max: R - L - big - 22 });
    const tiles = [["Current run", `${stats.current}`, stats.current === 1 ? "day" : "days"], ["Best run", `${stats.best}`, stats.best === 1 ? "day" : "days"],
      tracker.id === "hours" ? ["Logged", fmt(stats.total), "h"] : top ? ["Top subject", top.name, ""] : (() => { const h = headline(tracker, stats); return [tracker.id === "sleep" || tracker.scale === "mood" ? "Average" : "Total", h.value, h.unit.replace(" avg", "").replace("avg", "")]; })()];
    const ty = by + (story ? 60 : 44);
    hair(g, theme, L, R, ty);
    const tw = (R - L) / 3;
    tiles.forEach(([k, v, u], i) => {
      const tx = L + i * tw + (i ? 30 : 0);
      if (i) { g.fillStyle = theme.line; g.fillRect(L + i * tw, ty + 36, 2, story ? 132 : 112); }
      text(g, k, tx, ty + 76, { size: 28, weight: 500, colour: theme.mute });
      figure(g, v, u, tx, ty + (story ? 152 : 134), { size: String(v).length <= 6 ? (story ? 66 : 56) : 38, theme, max: tw - 60 });
    });
    y = ty + (story ? 204 : 172); hair(g, theme, L, R, y); y += story ? 44 : 34;
  }
  const rowH = story ? (priv ? 78 : 62) : (priv ? 58 : 46);
  ribbon(g, main, theme, { x: L, y, w: R - L, rowH, counts: !priv });
  y += 12 * rowH + 22;
  if (story && !priv) for (const o of others.filter((x) => x.stats.dots).slice(0, 2)) {
    hair(g, theme, L, R, y); y += 64;
    drawIcon(g, o.tracker.icon, L, y - 30, 32, o.theme?.accent || theme.mute);
    text(g, o.tracker.name, L + 52, y, { size: 32, weight: 600, colour: theme.ink, max: 360 });
    const [first, ...rest] = summaryLine(o.tracker, o.stats), tail = rest.length ? `  ·  ${rest.join("  ·  ")}` : "";
    const tailW = tail ? text(g, tail, R, y, { size: 30, weight: 500, colour: theme.mute, align: "right" }) : 0;
    text(g, first, R - tailW, y, { size: 30, weight: 700, colour: theme.ink, align: "right" });
    y += 26;
  }
  mark(g, theme, H);
  return c;
}

/** My year in Gradify: up to six trackers as tiles (four on a Post), each a little year in its own colour */
export function drawLife({ rows, theme, year, format = "story", priv = false }) {
  const story = format === "story", H = FORMATS[format].h, [c, g] = canvas(H), L = 132, R = W - 132;
  surface(g, theme, H);
  kicker(g, `Gradify · ${year}`, L + 12, 170, theme);
  text(g, `My ${year} in Gradify`, L + 12, story ? 256 : 244, { size: story ? 68 : 60, weight: 800, colour: theme.ink, track: -1.5 });
  const list = rows.slice(0, story ? 6 : 4), cols = 2, nrows = Math.max(1, Math.ceil(list.length / cols)), gap = 22;
  const top = story ? 320 : 296, bottom = H - 180, tw = (R - L - gap) / cols, th = Math.min(story ? 430 : 400, (bottom - top - gap * (nrows - 1)) / nrows);
  list.forEach((r, i) => {
    const x = L + (i % cols) * (tw + gap), y = top + Math.floor(i / cols) * (th + gap), t = r.theme;
    g.save(); fill(g, theme.dark ? mix(theme.card, t.hex, .1) : mix(theme.card, t.hex, .07), x, y, tw, th, 36);
    g.strokeStyle = theme.dark ? `${t.hex}33` : `${t.hex}26`; g.lineWidth = 2; rr(g, x + 1, y + 1, tw - 2, th - 2, 35); g.stroke(); g.restore();
    drawIcon(g, r.tracker.icon, x + 28, y + 30, 30, t.accent);
    text(g, r.tracker.name, x + 70, y + 56, { size: 28, weight: 600, colour: theme.ink, max: tw - 100 });
    let gy = y + 84;
    if (!priv) { const h = headline(r.tracker, r.stats); figure(g, h.value, h.unit, x + 28, y + 140, { size: 56, theme, max: tw - 140 }); gy = y + 168; }
    // the little year: twelve rows of days
    const inner = tw - 56, pitch = inner / 31, rowsH = th - (gy - y) - 28, rowP = Math.min(pitch * 1.25, rowsH / 12), cell = Math.min(pitch - 2.5, rowP - 2.5);
    const ty = y + th - 30 - rowP * 12;   // anchored to the bottom of the tile, so the six line up
    r.grid.forEach((month, m) => month.forEach((d) => {
      fill(g, d.lvl && !d.future ? colourOf(r.tracker, d.lvl, t) : (theme.dark ? mix(theme.card, t.hex, .14) : mix("#ffffff", t.hex, .1)), x + 28 + (d.day - 1) * pitch, ty + m * rowP, cell, cell, cell * .3);
    }));
  });
  mark(g, theme, H);
  return c;
}

/** a month in review: how many days were studied, the month as a calendar of them, its best run, hours and lessons,
 *  and the trackers kept most, each in its own colour */
export function drawMonth({ review: r, rows = [], theme, format = "story", priv = false }) {
  const story = format === "story", H = FORMATS[format].h, [c, g] = canvas(H), L = 144, R = W - 144;
  surface(g, theme, H);
  drawIcon(g, "calendar", L, 150, 38, theme.accent);
  kicker(g, `Gradify · Month in review`, L + 56, 180, theme);
  text(g, `${r.name} ${r.year}`, L, story ? 290 : 268, { size: story ? 76 : 66, weight: 800, colour: theme.ink, track: -1.5, max: R - L });
  let y = story ? 470 : 410;
  if (priv) text(g, "days I studied", L, y - 30, { size: 46, weight: 700, colour: theme.ink });
  else {
    const big = text(g, String(r.studied), L - 6, y, { size: story ? 190 : 150, weight: 800, colour: theme.ink, track: -7 });
    text(g, `of ${r.done === false && r.days < r.of ? `${r.days} so far` : r.of}`, L + big + 18, y - (story ? 76 : 60), { size: 40, weight: 700, colour: theme.ink });
    text(g, "days studied", L + big + 18, y - (story ? 24 : 14), { size: 34, weight: 500, colour: theme.mute });
  }
  // the month, Sunday first, a rounded square a day, filled on the days studied
  const first = new Date(r.year, r.month, 1).getDay(), rowsN = Math.ceil((first + r.of) / 7), gap = 14;
  const cell = Math.min((R - L - gap * 6) / 7, (story ? 640 : 380) / rowsN - gap), top = y + (story ? 70 : 50), gx = L + (R - L - (cell * 7 + gap * 6)) / 2;
  const studied = new Set(r.studiedDays), today = new Set(r.keys);
  ["S", "M", "T", "W", "T", "F", "S"].forEach((d, i) => text(g, d, gx + i * (cell + gap) + cell / 2, top, { size: 24, weight: 600, colour: theme.mute, align: "center" }));
  for (let i = 0; i < r.of; i++) {
    const k = `${r.year}-${String(r.month + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`, slot = first + i;
    const x = gx + (slot % 7) * (cell + gap), cy = top + 26 + Math.floor(slot / 7) * (cell + gap);
    fill(g, studied.has(k) ? theme.accent : today.has(k) ? theme.track : mix(theme.track, theme.card, .5), x, cy, cell, cell, cell * .3);
  }
  y = top + 26 + rowsN * (cell + gap) + (story ? 60 : 30);
  hair(g, theme, L, R, y); y += story ? 80 : 64;
  if (!priv) {
    const stats = [["Best run", `${r.bestRun}`, r.bestRun === 1 ? "day" : "days"], r.hours ? ["Logged", fmt(r.hours), "h"] : ["XP", fmt(r.xp), ""], ["Lessons", String(r.lessons), ""]], cw = (R - L) / 3;
    stats.forEach(([k, v, u], i) => { const x = L + i * cw + (i ? 28 : 0); text(g, k, x, y, { size: 28, weight: 500, colour: theme.mute }); figure(g, v, u, x, y + 66, { size: 58, theme, max: cw - 40 }); if (i) g.fillStyle = theme.line, g.fillRect(L + i * cw, y - 34, 2, 120); });
    y += story ? 160 : 130;
  }
  // the trackers kept most (story only: room for them), each a dot in its colour
  if (story) for (const row of rows.slice(0, priv ? 5 : 4)) {
    if (y > H - 290) break;
    fill(g, row.theme.accent, L, y - 24, 26, 26, 8);
    text(g, row.tracker.name, L + 48, y, { size: 32, weight: 600, colour: theme.ink, max: R - L - 260 });
    if (!priv) text(g, `${row.dots} ${row.tracker.dayWord || "day"}${row.dots === 1 ? "" : "s"}`, R, y, { size: 30, weight: 600, colour: theme.mute, align: "right" });
    y += 64;
  }
  mark(g, theme, H);
  return c;
}

/** a milestone poster: one big number, what it means, and whose it is */
export function drawMilestone({ ms, theme, year, format = "story", priv = false }) {
  const story = format === "story", H = FORMATS[format].h, [c, g] = canvas(H), L = 144, R = W - 144;
  surface(g, theme, H);
  // a soft glow of the colour behind the number
  const cy = story ? 820 : 600, glow = g.createRadialGradient(W / 2, cy, 40, W / 2, cy, story ? 560 : 440);
  glow.addColorStop(0, `${theme.hex}${theme.dark ? "40" : "2e"}`); glow.addColorStop(1, `${theme.hex}00`);
  g.save(); rr(g, 72, 72, W - 144, H - 214, 64); g.clip(); g.fillStyle = glow; g.fillRect(0, 0, W, H); g.restore();
  drawIcon(g, ms.tracker.icon, L, 150, 38, theme.accent);
  kicker(g, `Gradify · ${year} · Milestone`, L + 56, 180, theme);
  if (priv) {
    text(g, "A new", W / 2, cy - 40, { size: 120, weight: 800, colour: theme.ink, align: "center", track: -4 });
    text(g, "milestone", W / 2, cy + 90, { size: 120, weight: 800, colour: theme.accent, align: "center", track: -4 });
  } else {
    const n = ms.n.toLocaleString("en-GB"), size = n.length > 4 ? 250 : 330;
    text(g, n, W / 2, cy + size * .36, { size, weight: 800, colour: theme.accent, align: "center", track: -14 });
    text(g, ms.label, W / 2, cy + size * .36 + 100, { size: 56, weight: 700, colour: theme.ink, align: "center", max: R - L });
  }
  text(g, `${ms.tracker.name} · ${year}`, W / 2, H - 260, { size: 32, weight: 500, colour: theme.mute, align: "center" });
  mark(g, theme, H);
  return c;
}

/** the weekly Lock-In Receipt: a thermal receipt of the week */
export function drawReceipt({ receipt, theme, format = "story", compare = null }) {
  const lines = receipt.lines, cmp = compare?.rows?.slice(0, 4) || [];
  const nat = 1500 + Math.max(0, lines.length - 6) * 64 + (cmp.length ? 110 + cmp.length * 62 : 0), [c, g] = canvas(nat);
  g.fillStyle = theme.bg; g.fillRect(0, 0, W, nat);
  const px = 150, pw = W - 300, py = 70, ph = nat - 200;
  g.save(); g.shadowColor = theme.dark ? "rgba(0,0,0,.6)" : "rgba(0,0,0,.12)"; g.shadowBlur = 50; g.shadowOffsetY = 16;
  g.fillStyle = "#fffdf8"; g.beginPath(); g.moveTo(px, py); g.lineTo(px + pw, py); g.lineTo(px + pw, py + ph);
  for (let x = px + pw; x > px; x -= 30) { g.lineTo(x - 15, py + ph - 16); g.lineTo(x - 30, py + ph); }
  g.closePath(); g.fill(); g.restore();
  const ink = "#1e1b18", soft = "#6f6a62", cx = W / 2, L = px + 64, R = px + pw - 64;
  let y = py + 124;
  text(g, "GRADIFY", cx, y, { size: 64, weight: 800, colour: ink, align: "center", font: MONO, track: 6 }); y += 54;
  text(g, "LOCK-IN RECEIPT", cx, y, { size: 28, weight: 600, colour: soft, align: "center", font: MONO, track: 3 }); y += 50;
  const f = (t) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }).toUpperCase();
  text(g, `${f(receipt.start)} – ${f(receipt.end - 1)}`, cx, y, { size: 28, weight: 500, colour: soft, align: "center", font: MONO }); y += 56;
  const dash = () => { g.strokeStyle = "#cfc9bf"; g.setLineDash([8, 10]); g.lineWidth = 3; g.beginPath(); g.moveTo(L, y); g.lineTo(R, y); g.stroke(); g.setLineDash([]); y += 64; };
  dash();
  for (const [k, v] of lines) {
    text(g, String(k).toUpperCase(), L, y, { size: 30, weight: 500, colour: ink, font: MONO, max: R - L - 170 });
    text(g, String(v), R, y, { size: 30, weight: 700, colour: ink, align: "right", font: MONO }); y += 62;
  }
  y -= 20; dash();
  if (receipt.top || receipt.bestDay) {
    if (receipt.top) { text(g, "TOP SUBJECT", L, y, { size: 30, weight: 500, colour: ink, font: MONO }); text(g, receipt.top.toUpperCase(), R, y, { size: 30, weight: 700, colour: ink, align: "right", font: MONO, max: 360 }); y += 62; }
    if (receipt.bestDay) { text(g, "BEST DAY", L, y, { size: 30, weight: 500, colour: ink, font: MONO }); text(g, `${new Date(`${receipt.bestDay.d}T12:00`).toLocaleDateString("en-GB", { weekday: "short" }).toUpperCase()} · ${receipt.bestDay.xp} XP`, R, y, { size: 30, weight: 700, colour: ink, align: "right", font: MONO }); y += 62; }
    y -= 20; dash();
  }
  if (cmp.length) {
    text(g, compare.sofar ? "VS THIS POINT LAST WEEK" : "VS THE WEEK BEFORE", L, y, { size: 26, weight: 600, colour: soft, font: MONO, track: 2 }); y += 62;
    for (const r of cmp) {
      text(g, r.label.toUpperCase(), L, y, { size: 30, weight: 500, colour: ink, font: MONO, max: R - L - 240 });
      text(g, r.text.toUpperCase(), R, y, { size: 30, weight: 700, colour: ink, align: "right", font: MONO }); y += 62;
    }
    y -= 20; dash();
  }
  text(g, "TOTAL", L, y + 8, { size: 50, weight: 800, colour: ink, font: MONO });
  text(g, `${receipt.xp} XP`, R, y + 8, { size: 50, weight: 800, colour: ink, align: "right", font: MONO }); y += 96;
  text(g, receipt.days >= 5 ? "*** LOCKED IN ***" : receipt.days >= 3 ? "** SOLID WEEK **" : "* EVERY DAY COUNTS *", cx, y, { size: 30, weight: 700, colour: ink, align: "center", font: MONO, track: 2 }); y += 70;
  let seed = receipt.xp * 31 + receipt.days * 7 + 3; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let x = cx - 260; x < cx + 260;) { const w = 3 + Math.floor(rnd() * 3) * 3; g.fillStyle = ink; g.fillRect(x, y, w, 104); x += w + 4 + Math.floor(rnd() * 3) * 3; }
  y += 146;
  text(g, "THANK YOU FOR STUDYING", cx, y, { size: 26, weight: 500, colour: soft, align: "center", font: MONO, track: 2 });
  return fit(c, theme, format, { mark: true, paper: true });
}

/** Grade Needed on the final */
export function drawGrade({ result, input, theme, subject = "", format = "story" }) {
  const H = 1220, [c, g] = canvas(H), L = 144, R = W - 144;
  surface(g, theme, H);
  g.save(); g.translate(0, 34);
  drawIcon(g, "trend", L, 128, 40, theme.accent);
  kicker(g, subject || "The final", L + 58, 160, theme);
  text(g, result.already ? "You've already got it" : result.possible ? "You need" : "Out of reach this time", L, 290, { size: 60, weight: 800, colour: theme.ink, track: -1 });
  const big = result.already ? "0%" : result.possible ? `${fmt(Math.max(0, result.needed))}%` : `${fmt(result.best)}%`;
  text(g, big, L - 10, 560, { size: 250, weight: 800, colour: theme.accent, track: -10 });
  text(g, result.already ? `on the final still finishes on ${input.target}%` : result.possible ? `on the final to finish on ${input.target}%` : "is the most you can finish on", L, 640, { size: 40, weight: 500, colour: theme.mute, max: R - L });
  hair(g, theme, L, R, 720);
  const tw = (R - L) / 3;
  [["Now", `${input.current}%`], ["Final is worth", `${input.weight}%`], ["Target", `${input.target}%`]].forEach(([k, v], i) => {
    const tx = L + i * tw + (i ? 32 : 0);
    if (i) { g.fillStyle = theme.line; g.fillRect(L + i * tw, 756, 2, 150); }
    kicker(g, k, tx, 800, theme);
    text(g, v, tx, 890, { size: 80, weight: 800, colour: theme.ink, track: -2 });
  });
  hair(g, theme, L, R, 950);
  g.restore();
  mark(g, theme, H);
  return fit(c, theme, format);
}

/** Topics: each unit as a row of segments, one per lesson: done, started, not yet */
export function drawMastery({ m, theme, format = "story", priv = false }) {
  const story = format === "story", H = FORMATS[format].h, [c, g] = canvas(H), L = 144, R = W - 144;
  surface(g, theme, H);
  drawIcon(g, "book", L, 150, 38, theme.accent);
  kicker(g, m.slug === "all" ? "Gradify · Mastery" : "Gradify · Subject mastery", L + 56, 180, theme);
  text(g, m.name, L, story ? 290 : 270, { size: story ? 72 : 64, weight: 800, colour: theme.ink, max: R - L, track: -1.5 });
  // the bars, the ones under way first so the card shows the momentum (each keeps its colour)
  const ordered = m.units.map((u, i) => ({ ...u, i })), going = ordered.filter((u) => u.done || u.started).sort((a, b) => b.pct - a.pct || a.i - b.i);
  const list = going.length ? going : ordered, later = ordered.length - list.length;
  // a story with only a few bars gives them, and the ring, more room, with the numbers in a strip along the bottom
  const roomy = story && list.length <= 4, ROW = roomy ? 116 : 92, BAR = roomy ? 22 : 18;
  const stats = roomy && !priv ? [[m.slug === "all" ? "Subjects going" : "Topics going", String(going.length), `of ${ordered.length}`], m.run > 1 ? ["Run", String(m.run), "days"] : ["Lessons started", String(m.started), ""], ["XP", fmt(m.xp), ""]] : null;
  const r = roomy ? 210 : story ? 180 : 130, lw = story ? 34 : 26, gapBelow = story ? 150 : 70, bottom = H - 230 - (stats ? 190 : 0);
  // with only a few bars, the ring and bars sit centred in the space under the title rather than leaving a gap below
  const head = story ? 340 : 310, room = Math.max(1, Math.floor((bottom - head - 2 * r - gapBelow) / ROW));
  const shown = Math.min(list.length, list.length > room ? room - 1 : room), more = list.length - shown + later;
  const blockH = 2 * r + gapBelow + shown * ROW + (more ? 40 : 0), free = Math.max(0, bottom - head - blockH);
  const cx = story ? W / 2 : L + 150, cy = head + free / 2 + r;
  // the ring, with the share done in the middle
  g.save(); g.lineCap = "round"; g.lineWidth = lw; g.strokeStyle = theme.track; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
  if (m.pct > 0) { g.strokeStyle = theme.accent; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(.01, m.pct)); g.stroke(); }
  g.restore();
  if (!priv) {
    const n = String(Math.round(m.pct * 100)), size = story ? 150 : 100, nw = text(g, n, -9999, 0, { size, weight: 800, track: -5 }), pw = text(g, "%", -9999, 0, { size: size * .45, weight: 700 });
    text(g, n, cx - (nw + pw + 4) / 2, cy + size * .36, { size, weight: 800, colour: theme.ink, track: -5 });
    text(g, "%", cx - (nw + pw + 4) / 2 + nw + 4, cy + size * .36, { size: size * .45, weight: 700, colour: theme.mute });
  }
  if (!story) {
    const x = L + 340;
    const sub = [m.run > 1 ? `${m.run}-day run` : "", m.xp ? `${fmt(m.xp)} XP` : ""].filter(Boolean).join(" · ");
    text(g, priv ? "Lessons done" : `${m.done} of ${m.total} lessons`, x, cy + (sub && !priv ? -30 : 14), { size: 40, weight: 700, colour: theme.ink, max: R - x });
    if (!priv && sub) text(g, sub, x, cy + 26, { size: 32, weight: 500, colour: theme.mute, max: R - x });
  } else if (!priv) {
    text(g, stats ? `${m.done} of ${m.total} lessons` : `${m.done} of ${m.total} lessons${m.run > 1 ? ` · ${m.run}-day run` : ""}`, W / 2, cy + r + 82, { size: 36, weight: 600, colour: theme.mute, align: "center", max: R - L });
  }
  const top = cy + r + gapBelow, rows = list.slice(0, shown);
  hair(g, theme, L, R, top - 30);
  rows.forEach((u, i) => {
    const y = top + i * ROW, hex = mix(ROW_HEX[u.i % ROW_HEX.length], theme.dark ? "#ffffff" : "#000000", theme.dark ? .1 : 0);
    text(g, u.title || "Lessons", L, y + 22, { size: roomy ? 34 : 30, weight: 600, colour: theme.ink, max: R - L - (priv ? 0 : 130) });
    if (!priv) text(g, `${u.done}/${u.total}`, R, y + 22, { size: 28, weight: 600, colour: theme.mute, align: "right" });
    fill(g, theme.track, L, y + 46, R - L, BAR, BAR / 2);
    if (u.started) fill(g, mix(hex, theme.card, .6), L, y + 46, Math.max(BAR, (R - L) * Math.min(1, (u.done + u.started) / u.total)), BAR, BAR / 2);
    if (u.done) fill(g, hex, L, y + 46, Math.max(BAR, (R - L) * u.pct), BAR, BAR / 2);
  });
  if (stats) {
    const y = H - 330, cw = (R - L) / 3;
    hair(g, theme, L, R, y - 70);
    stats.forEach(([k, v, u], i) => { const x = L + i * cw + (i ? 28 : 0); text(g, k, x, y, { size: 28, weight: 500, colour: theme.mute }); figure(g, v, u, x, y + 66, { size: 58, theme, max: cw - 40 }); if (i) g.fillStyle = theme.line, g.fillRect(L + i * cw, y - 34, 2, 120); });
  }
  if (more) text(g, going.length && more === later ? `${later} more ${m.slug === "all" ? "subject" : "topic"}${later === 1 ? "" : "s"} to start` : `and ${more} more`, L, top + rows.length * ROW + 22, { size: 28, weight: 500, colour: theme.mute });
  mark(g, theme, H);
  return c;
}

// a card drawn at its own height, fitted into the chosen format: scaled down if it's too tall, centred on the surface
function fit(src, theme, format, { mark: withMark = false } = {}) {
  const H = FORMATS[format].h;
  if (src.height === H && !withMark) return src;
  const [c, g] = canvas(H);
  if (theme.tint) { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, theme.bg2); gr.addColorStop(1, theme.bg); g.fillStyle = gr; } else g.fillStyle = theme.bg;
  g.fillRect(0, 0, W, H);
  const room = H - (withMark ? 110 : 0), k = Math.min(1, room / src.height), w = W * k, h = src.height * k;
  g.drawImage(src, (W - w) / 2, (room - h) / 2, w, h);
  if (withMark) mark(g, theme, H);
  return c;
}

/** share the canvas as a PNG (the phone's share sheet where there is one), otherwise save it */
/** mark a card made from the sample year, on the image itself: a pill at the top of the card and a faint word across
 *  it, so a cropped or forwarded copy still can't pass for someone's real year */
/** a sticker: the last 30 days as dots on a see-through PNG (1080×720), to lay over a photo or a story. No surface:
 *  light ink for Obsidian (dark photos), dark ink for Paper and Tinted. cells: 30 days, oldest first, { lvl }.
 *  style "grid" is a strict 10×3; "constellation" nudges each dot a little off the grid and joins the days of a run with
 *  a hairline (about 1.5px on screen, half the accent's strength), the last day of a 3-day run or longer glowing.
 *  bare (Hide stats): only the dots and the getgradify.com mark, for a quiet background. */
export function drawSticker({ tracker, cells, theme, momentum = null, title = "", club = null, shape = "", style = "grid", bare = false }) {
  const H = 720, [c, g] = canvas(H), ink = theme.dark ? "#ffffff" : "#16161a", soft = theme.dark ? "rgba(255,255,255,.72)" : "rgba(22,22,26,.66)";
  const glowInk = theme.dark ? "rgba(0,0,0,.45)" : "rgba(255,255,255,.6)", star = style === "constellation";
  g.clearRect(0, 0, W, H);
  // a soft shadow keeps the ink legible on a busy photo
  g.shadowColor = glowInk; g.shadowBlur = 18;
  const days = cells.slice(-30), on = days.filter((x) => x.lvl > 0).length;
  if (!bare) {
    drawIcon(g, tracker.icon || "check", 72, 66, 64, theme.accent);
    text(g, tracker.name, 158, 116, { size: 56, weight: 800, colour: ink, max: 560, track: -1 });
    text(g, `${on}/30`, W - 72, 116, { size: 64, weight: 800, colour: ink, align: "right", track: -1.5 });
  }
  const top = bare ? 150 : 196, pitch = (W - 144) / 10, r = pitch * (star ? .3 : .38);
  // where each day sits: on the grid, or (constellation) nudged by a fixed pattern so the same days always look the same
  const jit = (i, k) => { const x = Math.sin((i + 1) * (k ? 78.233 : 12.9898)) * 43758.5453; return (x - Math.floor(x) - .5) * pitch * .34; };
  // constellation runs as a snake (the middle row right to left), so the next day is always beside the last
  const col = (i) => (star && Math.floor(i / 10) % 2 ? 9 - (i % 10) : i % 10);
  const pos = days.map((_, i) => [72 + col(i) * pitch + pitch / 2 + (star ? jit(i, 0) : 0), top + Math.floor(i / 10) * pitch + pitch / 2 + (star ? jit(i, 1) : 0)]);
  if (star) {
    g.save(); g.shadowBlur = 0; g.strokeStyle = theme.accent; g.globalAlpha = .5; g.lineWidth = 4; g.lineCap = "round";
    for (let i = 1; i < days.length; i++) if (days[i].lvl > 0 && days[i - 1].lvl > 0) { g.beginPath(); g.moveTo(...pos[i - 1]); g.lineTo(...pos[i]); g.stroke(); }
    g.restore();
  }
  let run = 0;
  days.forEach((x, i) => {
    const [cx, cy] = pos[i];
    run = x.lvl > 0 ? run + 1 : 0;
    if (x.lvl > 0) {
      const peak = star && run >= 3 && !(days[i + 1]?.lvl > 0);
      g.save(); if (peak) { g.shadowColor = theme.accent; g.shadowBlur = 34; } else if (star) g.shadowBlur = 0;
      g.fillStyle = colourOf(tracker, x.lvl, theme); g.beginPath(); g.arc(cx, cy, peak ? r * 1.15 : r, 0, Math.PI * 2); g.fill(); g.restore();
    } else if (star) { g.save(); g.shadowBlur = 0; g.fillStyle = soft; g.globalAlpha = .45; g.beginPath(); g.arc(cx, cy, 5, 0, Math.PI * 2); g.fill(); g.restore(); }
    else { g.save(); g.shadowBlur = 0; g.strokeStyle = soft; g.globalAlpha = .55; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, r - 3, 0, Math.PI * 2); g.stroke(); g.restore(); }
  });
  if (!bare) {
    const by = top + 3 * pitch + 78; let x = 72;
    const pill = (label, ic) => {
      g.font = `700 36px ${SANS}`; const w = g.measureText(label).width + (ic ? 76 : 44);
      if (x + w > W - 72) return;
      g.save(); g.shadowBlur = 0; g.globalAlpha = theme.dark ? .16 : .1; fill(g, ink, x, by - 50, w, 70, 35); g.restore();
      if (ic) drawIcon(g, ic, x + 22, by - 32, 34, theme.accent);
      text(g, label, x + (ic ? 64 : 22), by, { size: 36, weight: 700, colour: ink }); x += w + 18;
    };
    if (momentum?.n > 1) pill(`${momentum.n} of ${momentum.of} days`, "sparkles");
    if (title) pill(title, "trophy");
    if (shape) pill(shape, "sparkles"); else if (club) pill(club.name, club.icon);
  }
  g.shadowBlur = 0;
  text(g, "getgradify.com", 72, H - 48, { size: 30, weight: 600, colour: soft });
  return c;
}

export function stampSample(c) {
  const g = c.getContext("2d"), H = c.height, dark = (() => { const [r, gg, b] = g.getImageData(W / 2, 100, 1, 1).data; return r + gg + b < 384; })();
  g.save();
  g.translate(W / 2, H / 2); g.rotate(-Math.PI / 7); g.globalAlpha = dark ? .07 : .06;
  for (let y = -H; y <= H; y += 520) text(g, "SAMPLE", 0, y, { size: 210, weight: 800, colour: dark ? "#ffffff" : "#000000", align: "center", track: 18 });
  g.restore();
  g.save();
  const label = "Sample data", w = text(g, label, -9999, 0, { size: 28, weight: 700 }) + 48, x = W - 144 - w, y = 128;
  fill(g, "#e8960c", x, y, w, 52, 26);
  text(g, label, x + w / 2, y + 36, { size: 28, weight: 700, colour: "#1d1405", align: "center" });
  g.restore();
  return c;
}

export async function shareCanvas(c, { file = "gradify.png", title = "Gradify" } = {}) {
  const blob = await new Promise((r) => c.toBlob(r, "image/png"));
  if (!blob) throw new Error("no image");
  const f = new File([blob], file, { type: "image/png" });
  if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f], title }); return "shared"; } catch (e) { if (e?.name === "AbortError") return "cancelled"; } }
  saveBlob(blob, file); return "saved";
}
export async function saveCanvas(c, file = "gradify.png") { const blob = await new Promise((r) => c.toBlob(r, "image/png")); if (blob) saveBlob(blob, file); return blob ? "saved" : "failed"; }
/** share a video (or any file) where the device can, else save it */
export async function shareBlob(blob, { file, title = "Gradify" } = {}) {
  const f = new File([blob], file, { type: blob.type });
  if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f], title }); return "shared"; } catch (e) { if (e?.name === "AbortError") return "cancelled"; } }
  saveBlob(blob, file); return "saved";
}
function saveBlob(blob, file) { const a = document.createElement("a"), u = URL.createObjectURL(blob); a.href = u; a.download = file; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }

// ---------- the story of a year: the wrapped card and the replay ----------
// the story's own amber, deeper on a light surface so it reads like ink on paper
export const storyRamp = (theme) => (theme.dark ? ["#4a3a1c", "#8a6a2a", "#c9952f", "#f5b84b"] : ["#f1dcae", "#e2b45a", "#c4851a", "#93600a"]);
function yearDots(g, months, theme, { x, y, w, upto = Infinity, label = true, rowGap = 1.18 }) {
  const ramp = storyRamp(theme), labelW = label ? 70 : 0, pitch = (w - labelW) / 31, r = pitch * .36;
  let i = 0;
  months.forEach((month, m) => {
    const ry = y + m * pitch * rowGap;
    if (label) text(g, MONTH_NAMES[m], x, ry + 9, { size: 24, weight: 600, colour: theme.mute });
    for (const c of month) {
      const cx = x + labelW + (c.day - .5) * pitch, cy = ry; i++;
      g.beginPath(); g.arc(cx, cy, c.lvl && i <= upto ? r : r * .5, 0, Math.PI * 2);
      g.fillStyle = c.future ? "transparent" : c.lvl && i <= upto ? ramp[c.lvl - 1] : theme.track; g.fill();
      if (c.perfect && i <= upto) { g.strokeStyle = theme.dark ? "#ffd27a" : "#c4851a"; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, r + 4, 0, Math.PI * 2); g.stroke(); }
    }
  });
  return 12 * pitch * rowGap;
}
/** a postcard of one chapter (a run of days) or one bookmarked day and the fortnight around it: a title, the days
 *  as dots a week to a row, up to three stats and the top win. `priv` leaves the numbers off */
export function drawPostcard({ card, theme, format = "story", priv = false }) {
  const story = format === "story", H = FORMATS[format].h, [c, g] = canvas(H), L = 144, R = W - 144, ramp = storyRamp(theme);
  surface(g, theme, H);
  drawIcon(g, card.icon || "flag", L, 150, 38, theme.accent);
  kicker(g, `Gradify · ${card.kind === "mark" ? "Bookmark" : "Chapter"}`, L + 56, 180, theme);
  let y = story ? 360 : 300;
  text(g, card.title, L, y, { size: story ? 96 : 84, weight: 800, colour: theme.ink, track: -3, max: R - L }); y += story ? 70 : 60;
  text(g, card.range, L, y, { size: 34, weight: 500, colour: theme.mute, max: R - L }); y += story ? 110 : 80;
  // the days, a week to a row
  const cols = 7, rows = Math.ceil(card.days.length / cols), pitch = Math.min((R - L) / cols, (story ? 620 : 420) / Math.max(rows, 1)), r = pitch * .34;
  card.days.forEach((d, i) => {
    const cx = L + (i % cols + .5) * pitch, cy = y + Math.floor(i / cols) * pitch + pitch / 2;
    g.beginPath(); g.arc(cx, cy, d.lvl ? r : r * .45, 0, Math.PI * 2); g.fillStyle = d.lvl ? ramp[Math.min(4, d.lvl) - 1] : theme.track; g.fill();
    if (d.pf) { g.strokeStyle = theme.dark ? "#ffd27a" : "#c4851a"; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, r + 6, 0, Math.PI * 2); g.stroke(); }
    if (d.mark) { g.strokeStyle = theme.ink; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, r + 12, 0, Math.PI * 2); g.stroke(); }
  });
  y += rows * pitch + (story ? 80 : 50);
  if (!priv && card.stats?.length) {
    hair(g, theme, L, R, y); y += story ? 110 : 90;
    const cw = (R - L) / card.stats.length;
    card.stats.forEach(([v, l], i) => { text(g, v, L + i * cw, y, { size: story ? 80 : 68, weight: 800, colour: theme.ink, track: -2, max: cw - 20 }); text(g, l, L + i * cw, y + 48, { size: 28, weight: 500, colour: theme.mute, max: cw - 20 }); });
    y += story ? 130 : 100;
  }
  if (card.win && y < H - 330) {
    kicker(g, card.kind === "mark" ? "The win" : "Top win", L, y, theme); y += 64;
    text(g, `“${card.win}”`, L, y, { size: story ? 50 : 44, weight: 700, colour: theme.ink, max: R - L });
  }
  mark(g, theme, H);
  return c;
}
/** "My year in dots": the year, the number of days, four stats and the shape it took */
export function drawWrapped({ story, theme, year, rows = [], shape = "", format = "story", priv = false }) {
  const H = FORMATS[format].h, [c, g] = canvas(H), L = 144, R = W - 144, isStory = format === "story";
  surface(g, theme, H);
  let y = isStory ? 230 : 190;
  kicker(g, `My ${year} in dots`, L, y, theme); y += isStory ? 150 : 120;
  if (!priv) { figure(g, fmt(story.stats.days), "days", L, y, { size: isStory ? 168 : 132, theme }); y += isStory ? 70 : 50; }
  else y -= 40;
  if (shape) { text(g, shape, L, y + 10, { size: 40, weight: 700, colour: storyRamp(theme)[3] }); y += 40; }
  y += isStory ? 70 : 46;
  y += yearDots(g, story.months, theme, { x: L, y, w: R - L, rowGap: isStory ? 1.75 : 1.18 }) + (isStory ? 40 : 18);
  if (!priv && rows.length) {
    hair(g, theme, L, R, y); y += isStory ? 80 : 64;
    const colW = (R - L) / 2;
    rows.slice(0, 4).forEach(([k, v], i) => {
      const x = L + (i % 2) * colW, yy = y + Math.floor(i / 2) * (isStory ? 150 : 118);
      text(g, k, x, yy, { size: 28, weight: 600, colour: theme.mute });
      text(g, v, x, yy + (isStory ? 66 : 56), { size: isStory ? 58 : 48, weight: 800, colour: theme.ink, track: -1, max: colW - 30 });
    });
  }
  mark(g, theme, H);
  return c;
}
/** the replay: the year filling in dot by dot. frame(p) draws it p (0–1) of the way through */
export function replayCanvas({ story, theme, year, format = "post" }) {
  const H = FORMATS[format].h, [c, g] = canvas(H), L = 144, R = W - 144, cells = story.months.flat(), total = cells.filter((x) => !x.future).length;
  const frame = (p) => {
    const upto = Math.round(Math.min(1, p) * total);
    let n = 0, i = 0; for (const x of cells) { i++; if (i > upto) break; if (x.lvl) n++; }
    surface(g, theme, H);
    kicker(g, `${year} in dots`, L, 200, theme);
    figure(g, fmt(n), n === 1 ? "day" : "days", L, 330, { size: 120, theme });
    yearDots(g, story.months, theme, { x: L, y: 430, w: R - L, upto });
    mark(g, theme, H);
  };
  frame(0);
  return { canvas: c, frame };
}
/** record the replay as a short video (4 seconds filling in, then a beat on the full year). null where the browser
 *  can't record a canvas */
export async function recordReplay(opts, { seconds = 4, hold = 1.2 } = {}) {
  const types = ["video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm"];
  const type = typeof MediaRecorder !== "undefined" && types.find((t) => MediaRecorder.isTypeSupported?.(t));
  const { canvas: c, frame } = replayCanvas(opts);
  if (!type || !c.captureStream) return null;
  const rec = new MediaRecorder(c.captureStream(30), { mimeType: type, videoBitsPerSecond: 4e6 }), parts = [];
  rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
  const done = new Promise((ok) => { rec.onstop = ok; });
  rec.start(250);
  const t0 = performance.now();
  await new Promise((ok) => { const tick = () => { const s = (performance.now() - t0) / 1000; frame(s / seconds); if (s < seconds + hold) requestAnimationFrame(tick); else ok(); }; tick(); });
  rec.stop(); await done;
  return { blob: new Blob(parts, { type: type.split(";")[0] }), ext: type.includes("mp4") ? "mp4" : "webm" };
}

/** wrap a paragraph to a width, returning the lines (at most `max`, the last ending in … if cut) */
function lines(g, s, width, { size, weight = 700, max = 6 } = {}) {
  g.font = `${weight} ${size}px ${SANS}`;
  const out = []; let cur = "";
  for (const w of String(s).split(/\s+/)) { const t = cur ? `${cur} ${w}` : w; if (g.measureText(t).width > width && cur) { out.push(cur); cur = w; } else cur = t; }
  if (cur) out.push(cur);
  if (out.length > max) { out.length = max; out[max - 1] = `${out[max - 1].replace(/\s+\S*$/, "")}…`; }
  return out;
}
/**
 * The Chapter Card (kit/wallet/chapter.js; strategy minutes §22): "This is what I did this year", not "how I rank".
 * Only the parts the learner picked (`picks`), and with `priv` (Hide numbers) no figure is drawn at all.
 */
export function drawChapter({ ch, theme, format = "story", picks = ["headline"], priv = false }) {
  const H = FORMATS[format].h, [c, g] = canvas(H), L = 144, R = W - 144, story = format === "story", want = new Set(picks);
  surface(g, theme, H);
  let y = story ? 240 : 190;
  kicker(g, `My ${ch.year} Chapter`, L, y, theme); y += story ? 90 : 70;
  const para = (s, size, colour, weight = 700, max = 5) => { for (const l of lines(g, String(s), R - L, { size, weight, max })) { text(g, l, L, y, { size, weight, colour }); y += Math.round(size * 1.28); } };
  if (want.has("headline")) { para(priv ? ch.quiet : ch.headline, story ? 62 : 52, theme.ink, 800, story ? 6 : 4); y += 30; }
  const section = (title, items) => {
    if (!items.length || y > H - 320) return;
    hair(g, theme, L, R, y); y += story ? 70 : 58;
    kicker(g, title, L, y, theme); y += story ? 62 : 52;
    for (const it of items) { if (y > H - 260) break; para(it, story ? 38 : 34, theme.ink, 600, 2); y += 10; }
  };
  if (want.has("bests") && !priv) section("Personal Bests", ch.bests.map((b) => `${b.label}: ${b.value}`));
  if (want.has("growth") && !priv) section("Proof of Growth", ch.growth.map((x) => x.line));
  if (want.has("seasons")) section("Seasons", ch.seasons.map((s) => (priv ? s.name : s.line)));
  if (want.has("insight") && ch.insight) section("From the Compass", [ch.insight]);
  mark(g, theme, H);
  return c;
}
