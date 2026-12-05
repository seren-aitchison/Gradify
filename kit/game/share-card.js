// Share cards, drawn on a canvas in the browser as phone-shaped PNGs (1080 wide): the Year card, the Lock-In Receipt,
// Topics and Grade Needed. One look across all of them: a quiet canvas, one raised card, big numbers, hairline
// dividers, line icons (kit/core/icons.js), and a small getgradify.com mark, so a screenshot answers "what app is
// this?" on its own. Empty trackers are left off. The numbers come from kit/game/dots.js; this file only draws.
import { MONTH_NAMES, barColour } from "./dots.js";
import { ICONS } from "../core/icons.js";

const W = 1080, SANS = "Inter, -apple-system, 'SF Pro Display', 'Segoe UI', system-ui, sans-serif", MONO = "'Geist Mono', ui-monospace, 'SF Mono', Menlo, monospace";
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
// the page and the one card on it
function surface(g, theme, H) {
  g.fillStyle = theme.bg; g.fillRect(0, 0, W, H);
  g.save(); g.shadowColor = theme.dark ? "rgba(0,0,0,.5)" : "rgba(0,0,0,.08)"; g.shadowBlur = 60; g.shadowOffsetY = 20;
  fill(g, theme.card, 48, 48, W - 96, H - 176, 60); g.restore();
  if (theme.dark) { g.strokeStyle = theme.line; g.lineWidth = 2; rr(g, 49, 49, W - 98, H - 178, 59); g.stroke(); }
}
// the getgradify.com mark: a small spectrum dot and the address, quiet, centred under the card
function mark(g, theme, H) {
  g.font = `600 30px ${SANS}`; const w = g.measureText("getgradify.com").width, x = (W - w - 34) / 2, y = H - 62;
  const grad = g.createLinearGradient(x, 0, x + 22, 0); grad.addColorStop(0, "#4641ff"); grad.addColorStop(.5, "#f055dd"); grad.addColorStop(1, "#ffc002");
  g.fillStyle = grad; g.beginPath(); g.arc(x + 11, y - 10, 11, 0, Math.PI * 2); g.fill();
  text(g, "getgradify.com", x + 34, y, { size: 30, weight: 600, colour: theme.mute });
}
const kicker = (g, s, x, y, theme) => text(g, String(s).toUpperCase(), x, y, { size: 26, weight: 600, colour: theme.mute, font: MONO, track: 3 });

// the ribbon: a month per row, its days as capsules standing on a rail, taller the more was done
function ribbon(g, { tracker, grid, months }, theme, { x, y, w, rowH }) {
  const labelW = 86, countW = 70, railX = x + labelW, railW = w - labelW - countW, pitch = railW / 31, barW = Math.max(6, pitch * 0.56), n = tracker.levels.length;
  grid.forEach((month, m) => {
    const ry = y + m * rowH, h = rowH - 16;
    text(g, MONTH_NAMES[m], x, ry + h / 2 + 11, { size: 28, weight: 600, colour: theme.mute });
    fill(g, theme.track, railX, ry, railW, h, h / 2);
    for (const c of month) {
      if (!c.lvl || c.future) continue;
      const bh = Math.max(barW, (h - 10) * (0.34 + 0.66 * (c.lvl / n))), bx = railX + (c.day - 1) * pitch + (pitch - barW) / 2;
      fill(g, barColour(tracker, m, c.lvl, theme), bx, ry + h - 5 - bh, barW, bh, barW / 2);
    }
    text(g, months[m].dots ? months[m].dots : "–", x + w, ry + h / 2 + 11, { size: 28, weight: 600, colour: months[m].dots ? theme.ink : theme.mute, align: "right" });
  });
}

/** the Year card: tracker, hero number, three stats, the ribbon, and up to two other trackers that have something in them */
export function drawYear({ main, others = [], theme, year, top = null }) {
  const H = 1920, [c, g] = canvas(H), L = 120, R = W - 120;
  surface(g, theme, H);
  const { tracker, stats } = main;
  drawIcon(g, tracker.icon, L, 128, 40, theme.ink);
  kicker(g, `Gradify · ${year}`, L + 58, 160, theme);
  text(g, tracker.name, L, 262, { size: 76, weight: 800, colour: theme.ink, max: R - L, track: -1.5 });
  const big = text(g, fmt(stats.dots), L - 6, 470, { size: 210, weight: 800, colour: theme.ink, track: -8 });
  text(g, `active day${stats.dots === 1 ? "" : "s"}`, L + big + 20, 412, { size: 40, weight: 600, colour: theme.ink });
  text(g, `of ${stats.days} so far · ${Math.round(stats.share * 100)}%`, L + big + 20, 462, { size: 34, weight: 500, colour: theme.mute });
  const tiles = [["Current run", `${stats.current}`, "days"], ["Best run", `${stats.best}`, "days"],
    tracker.unit === "hour" ? ["Logged", fmt(stats.total), "h"] : top ? ["Top subject", top.name, ""] : ["Total", fmt(stats.total), tracker.unit ? `${tracker.unit}s` : ""]];
  hair(g, theme, L, R, 530);
  const tw = (R - L) / 3;
  tiles.forEach(([k, v, u], i) => {
    const tx = L + i * tw + (i ? 32 : 0);
    if (i) { g.fillStyle = theme.line; g.fillRect(L + i * tw, 566, 2, 140); }
    kicker(g, k, tx, 604, theme);
    const short = String(v).length <= 6, vw = text(g, v, tx, 688, { size: short ? 72 : 44, weight: 800, colour: theme.ink, max: tw - 44, track: -1 });
    if (u && short) text(g, u, tx + vw + 10, 688, { size: 30, weight: 500, colour: theme.mute });
  });
  hair(g, theme, L, R, 742);
  ribbon(g, main, theme, { x: L, y: 786, w: R - L, rowH: 62 });
  let y = 786 + 12 * 62 + 24;
  for (const o of others.filter((x) => x.stats.dots).slice(0, 2)) {
    hair(g, theme, L, R, y); y += 62;
    drawIcon(g, o.tracker.icon, L, y - 32, 34, theme.mute);
    text(g, o.tracker.name, L + 54, y, { size: 34, weight: 600, colour: theme.ink, max: 400 });
    const mx = R - 330, max = Math.max(1, ...o.months.map((m) => m.dots));
    o.months.forEach((m, i) => { const h = 6 + 34 * (m.dots / max); fill(g, m.dots ? barColour({ ...o.tracker, scale: null }, i, 1, theme) : theme.track, mx + i * 18, y - h, 10, h, 5); });
    text(g, fmt(o.stats.dots), R, y, { size: 34, weight: 700, colour: theme.ink, align: "right" });
    y += 30;
  }
  mark(g, theme, H);
  return c;
}

/** the weekly Lock-In Receipt: a thermal receipt of the week */
export function drawReceipt({ receipt, theme }) {
  const lines = receipt.lines, H = 1500 + Math.max(0, lines.length - 6) * 64, [c, g] = canvas(H);
  g.fillStyle = theme.bg; g.fillRect(0, 0, W, H);
  const px = 150, pw = W - 300, py = 70, ph = H - 200;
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
  text(g, "TOTAL", L, y + 8, { size: 50, weight: 800, colour: ink, font: MONO });
  text(g, `${receipt.xp} XP`, R, y + 8, { size: 50, weight: 800, colour: ink, align: "right", font: MONO }); y += 96;
  text(g, receipt.days >= 5 ? "*** LOCKED IN ***" : receipt.days >= 3 ? "** SOLID WEEK **" : "* EVERY DAY COUNTS *", cx, y, { size: 30, weight: 700, colour: ink, align: "center", font: MONO, track: 2 }); y += 70;
  let seed = receipt.xp * 31 + receipt.days * 7 + 3; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let x = cx - 260; x < cx + 260;) { const w = 3 + Math.floor(rnd() * 3) * 3; g.fillStyle = ink; g.fillRect(x, y, w, 104); x += w + 4 + Math.floor(rnd() * 3) * 3; }
  y += 146;
  text(g, "THANK YOU FOR STUDYING", cx, y, { size: 26, weight: 500, colour: soft, align: "center", font: MONO, track: 2 });
  mark(g, theme, H);
  return c;
}

/** Grade Needed on the final */
export function drawGrade({ result, input, theme, subject = "" }) {
  const H = 1350, [c, g] = canvas(H), L = 120, R = W - 120;
  surface(g, theme, H);
  drawIcon(g, "trend", L, 128, 40, theme.ink);
  kicker(g, subject || "The final", L + 58, 160, theme);
  text(g, result.already ? "You've already got it" : result.possible ? "You need" : "Out of reach this time", L, 290, { size: 60, weight: 800, colour: theme.ink, track: -1 });
  const big = result.already ? "0%" : result.possible ? `${fmt(Math.max(0, result.needed))}%` : `${fmt(result.best)}%`;
  text(g, big, L - 10, 560, { size: 250, weight: 800, colour: theme.spectrum ? "#f055dd" : theme.accent, track: -10 });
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
  mark(g, theme, H);
  return c;
}

/** Topics: each unit as a row of segments, one per lesson: done, started, not yet */
export function drawTopics({ course, theme }) {
  const units = [], L = 120, R = W - 120;
  for (const t of course.tiles) { const u = units.at(-1); if (u && u.title === t.unit) u.tiles.push(t); else units.push({ title: t.unit || "", tiles: [t] }); }
  const shown = units.slice(0, 14), rowH = 104, H = Math.max(1350, 560 + shown.length * rowH + 220), [c, g] = canvas(H);
  surface(g, theme, H);
  const done = theme.spectrum ? "#f055dd" : theme.accent, started = theme.spectrum ? "#4641ff" : theme.ramp[1];
  drawIcon(g, "book", L, 128, 40, theme.ink);
  kicker(g, "Gradify · topics", L + 58, 160, theme);
  text(g, course.name, L, 262, { size: 72, weight: 800, colour: theme.ink, max: R - L, track: -1.5 });
  const big = text(g, `${Math.round(course.pct * 100)}%`, L - 6, 440, { size: 160, weight: 800, colour: theme.ink, track: -6 });
  text(g, "done", L + big + 18, 392, { size: 40, weight: 600, colour: theme.ink });
  text(g, `${course.done} of ${course.tiles.length} lessons${course.started ? ` · ${course.started} started` : ""}`, L + big + 18, 438, { size: 32, weight: 500, colour: theme.mute });
  hair(g, theme, L, R, 500);
  let y = 560;
  for (const u of shown) {
    text(g, u.title, L, y + 8, { size: 30, weight: 600, colour: theme.ink, max: R - L - 120 });
    text(g, `${u.tiles.filter((t) => t.s === 2).length}/${u.tiles.length}`, R, y + 8, { size: 28, weight: 600, colour: theme.mute, align: "right" });
    const gap = 6, sw = (R - L - gap * (u.tiles.length - 1)) / u.tiles.length;
    u.tiles.forEach((t, i) => fill(g, t.s === 2 ? done : t.s === 1 ? started : theme.track, L + i * (sw + gap), y + 30, sw, 22, 11));
    y += rowH;
  }
  if (units.length > shown.length) text(g, `and ${units.length - shown.length} more`, L, y, { size: 28, weight: 500, colour: theme.mute });
  mark(g, theme, H);
  return c;
}

/** share the canvas as a PNG (the phone's share sheet where there is one), otherwise save it */
export async function shareCanvas(c, { file = "gradify.png", title = "Gradify" } = {}) {
  const blob = await new Promise((r) => c.toBlob(r, "image/png"));
  if (!blob) throw new Error("no image");
  const f = new File([blob], file, { type: "image/png" });
  if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f], title }); return "shared"; } catch (e) { if (e?.name === "AbortError") return "cancelled"; } }
  saveBlob(blob, file); return "saved";
}
export async function saveCanvas(c, file = "gradify.png") { const blob = await new Promise((r) => c.toBlob(r, "image/png")); if (blob) saveBlob(blob, file); }
function saveBlob(blob, file) { const a = document.createElement("a"), u = URL.createObjectURL(blob); a.href = u; a.download = file; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
