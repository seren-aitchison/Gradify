// Share cards: the Year in Dots, the stacked year, the weekly Lock-In Receipt, the Topic grid and Grade Needed, drawn
// on a canvas in the browser as phone-shaped PNGs (1080 wide) for a story, a TikTok comment or a study server. Each
// carries a small getgradify.com mark, so a screenshot answers "what app is this?" on its own.
// The numbers come from kit/game/dots.js; this file only draws.
import { MONTHS, colourOf, legend } from "./dots.js";

const W = 1080, SANS = "Inter, -apple-system, 'Segoe UI', system-ui, sans-serif", MONO = "'Geist Mono', ui-monospace, 'SF Mono', Menlo, monospace";

function rr(g, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
const fill = (g, colour, ...box) => { g.fillStyle = colour; rr(g, ...box); g.fill(); };
function text(g, s, x, y, { size = 32, weight = 500, colour = "#000", align = "left", font = SANS, max = null } = {}) {
  g.font = `${weight} ${size}px ${font}`; g.fillStyle = colour; g.textAlign = align; g.textBaseline = "alphabetic";
  let str = String(s);
  if (max) while (str.length > 1 && g.measureText(str).width > max) str = `${str.slice(0, -2)}…`;
  g.fillText(str, x, y); g.textAlign = "left";
}
function canvas(h) { const c = document.createElement("canvas"); c.width = W; c.height = h; return [c, c.getContext("2d")]; }
// the getgradify.com mark: a small spectrum dot and the address, quiet, bottom right
function mark(g, theme, H) {
  const grad = g.createLinearGradient(W - 340, 0, W - 316, 0); grad.addColorStop(0, "#4641ff"); grad.addColorStop(.5, "#f055dd"); grad.addColorStop(1, "#ffc002");
  g.fillStyle = grad; g.beginPath(); g.arc(W - 330, H - 66, 11, 0, Math.PI * 2); g.fill();
  text(g, "getgradify.com", W - 308, H - 55, { size: 30, weight: 600, colour: theme.mute });
}

/** Dot Story: one tracker, months across, days down, with the legend at the side */
export function drawDotStory({ tracker, grid, stats, theme, year }) {
  const H = 1920, [c, g] = canvas(H);
  g.fillStyle = theme.bg; g.fillRect(0, 0, W, H);
  fill(g, theme.card, 40, 40, W - 80, H - 150, 56);
  text(g, tracker.emoji || "", 96, 200, { size: 84 });
  text(g, tracker.name, 210, 196, { size: 76, weight: 800, colour: theme.ink, max: 790 });
  text(g, `${stats.dots} dot${stats.dots === 1 ? "" : "s"} in ${year}`, 212, 252, { size: 40, weight: 500, colour: theme.mute });
  const x0 = 100, y0 = 360, step = 44, dot = 36;
  MONTHS.forEach((m, i) => text(g, m, x0 + i * step + dot / 2, y0 - 22, { size: 28, weight: 600, colour: theme.mute, align: "center" }));
  grid.forEach((month, mi) => month.forEach((cell) => {
    const x = x0 + mi * step, y = y0 + (cell.day - 1) * step;
    fill(g, cell.lvl ? colourOf(tracker, cell.lvl, theme) : cell.future ? theme.future : theme.empty, x, y, dot, dot, 10);
  }));
  // legend
  const lx = 690; let ly = 380;
  for (const l of legend(tracker, theme)) {
    fill(g, l.colour, lx + 70, ly, 110, 110, 24);
    text(g, l.label, lx + 125, ly + 150, { size: 30, weight: 500, colour: theme.ink, align: "center", max: 300 });
    ly += 200; if (ly > 1500) break;
  }
  // a line under the legend: the best streak
  if (stats.best > 1) text(g, `best streak ${stats.best} days`, lx + 125, Math.min(1640, ly + 40), { size: 28, weight: 500, colour: theme.mute, align: "center" });
  mark(g, theme, H);
  return c;
}

/** Your year in Gradify: up to four trackers stacked, months down, days across */
export function drawStack({ rows, theme, year }) {
  const H = 1920, [c, g] = canvas(H);
  g.fillStyle = theme.bg; g.fillRect(0, 0, W, H);
  fill(g, theme.card, 40, 40, W - 80, H - 150, 56);
  text(g, `Your ${year} in Gradify`, W / 2, 168, { size: 60, weight: 800, colour: theme.ink, align: "center" });
  // the dots shrink to fit four trackers inside the card
  const list = rows.slice(0, 4), step = Math.min(28.6, (1490 / Math.max(1, list.length) - 100) / 12), dot = step * 0.8, x0 = (W - 31 * step) / 2 + (step - dot) / 2;
  let y = 250;
  for (const { tracker, grid, stats } of list) {
    text(g, `${tracker.name} ${tracker.emoji || ""}`, x0, y + 40, { size: 40, weight: 700, colour: theme.ink, max: 700 });
    text(g, `${stats.dots} dots`, W - x0, y + 40, { size: 28, weight: 500, colour: theme.mute, align: "right" });
    y += 66;
    grid.forEach((month, mi) => month.forEach((cell) => {
      fill(g, cell.lvl ? colourOf(tracker, cell.lvl, theme) : cell.future ? theme.future : theme.empty, x0 + (cell.day - 1) * step, y + mi * step, dot, dot, 6);
    }));
    y += 12 * step + 34;
  }
  mark(g, theme, H);
  return c;
}

/** the weekly Lock-In Receipt: a paper receipt of the week's studying */
export function drawReceipt({ receipt, theme, name = "" }) {
  const lines = receipt.lines, H = 1500 + Math.max(0, lines.length - 6) * 64, [c, g] = canvas(H);
  g.fillStyle = theme.bg; g.fillRect(0, 0, W, H);
  const px = 150, pw = W - 300, py = 70, ph = H - 200;
  // the paper, with a torn bottom edge
  g.save(); g.shadowColor = "rgba(0,0,0,.12)"; g.shadowBlur = 40; g.shadowOffsetY = 12;
  g.fillStyle = "#fffdf8"; g.beginPath(); g.moveTo(px, py); g.lineTo(px + pw, py); g.lineTo(px + pw, py + ph);
  for (let x = px + pw; x > px; x -= 30) { g.lineTo(x - 15, py + ph - 16); g.lineTo(x - 30, py + ph); }
  g.closePath(); g.fill(); g.restore();
  const ink = "#1e1b18", soft = "#6f6a62", cx = W / 2, L = px + 60, R = px + pw - 60;
  let y = py + 120;
  text(g, "GRADIFY", cx, y, { size: 64, weight: 800, colour: ink, align: "center", font: MONO }); y += 52;
  text(g, "LOCK-IN RECEIPT", cx, y, { size: 30, weight: 600, colour: soft, align: "center", font: MONO }); y += 56;
  const f = (t) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }).toUpperCase();
  text(g, `WEEK ${f(receipt.start)} – ${f(receipt.end - 1)}`, cx, y, { size: 28, weight: 500, colour: soft, align: "center", font: MONO }); y += 40;
  if (name) { text(g, `CUSTOMER: ${String(name).toUpperCase()}`, cx, y, { size: 26, weight: 500, colour: soft, align: "center", font: MONO, max: pw - 80 }); y += 40; }
  const dash = () => { g.strokeStyle = "#c9c3b8"; g.setLineDash([10, 10]); g.lineWidth = 3; g.beginPath(); g.moveTo(L, y); g.lineTo(R, y); g.stroke(); g.setLineDash([]); y += 60; };
  y += 10; dash();
  for (const [k, v] of lines) {
    text(g, String(k).toUpperCase(), L, y, { size: 30, weight: 500, colour: ink, font: MONO, max: R - L - 170 });
    text(g, String(v), R, y, { size: 30, weight: 700, colour: ink, align: "right", font: MONO }); y += 64;
  }
  y -= 20; dash();
  const extra = Boolean(receipt.top || receipt.bestDay);
  if (receipt.top) { text(g, "TOP SUBJECT", L, y, { size: 30, weight: 500, colour: ink, font: MONO }); text(g, receipt.top.toUpperCase(), R, y, { size: 30, weight: 700, colour: ink, align: "right", font: MONO, max: 360 }); y += 64; }
  if (receipt.bestDay) { text(g, "BEST DAY", L, y, { size: 30, weight: 500, colour: ink, font: MONO }); text(g, `${new Date(`${receipt.bestDay.d}T12:00`).toLocaleDateString("en-GB", { weekday: "short" }).toUpperCase()} · ${receipt.bestDay.xp} XP`, R, y, { size: 30, weight: 700, colour: ink, align: "right", font: MONO }); y += 64; }
  if (extra) { y -= 20; dash(); }
  text(g, "TOTAL", L, y + 6, { size: 48, weight: 800, colour: ink, font: MONO });
  text(g, `${receipt.xp} XP`, R, y + 6, { size: 48, weight: 800, colour: ink, align: "right", font: MONO }); y += 90;
  text(g, receipt.days >= 5 ? "*** LOCKED IN ***" : receipt.days >= 3 ? "** SOLID WEEK **" : "* EVERY DAY COUNTS *", cx, y, { size: 30, weight: 700, colour: ink, align: "center", font: MONO }); y += 70;
  // a barcode, from the week's numbers so it's the same each time
  let seed = receipt.xp * 31 + receipt.days * 7 + 3; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let x = cx - 260; x < cx + 260;) { const w = 3 + Math.floor(rnd() * 3) * 3; g.fillStyle = ink; g.fillRect(x, y, w, 110); x += w + 4 + Math.floor(rnd() * 3) * 3; }
  y += 150;
  text(g, "THANK YOU FOR STUDYING", cx, y, { size: 26, weight: 500, colour: soft, align: "center", font: MONO });
  mark(g, theme, H);
  return c;
}

/** Grade Needed on the final */
export function drawGrade({ result, input, theme, subject = "" }) {
  const H = 1350, [c, g] = canvas(H);
  g.fillStyle = theme.bg; g.fillRect(0, 0, W, H);
  fill(g, theme.card, 40, 40, W - 80, H - 150, 56);
  const cx = W / 2;
  text(g, subject ? `${subject}` : "The final", cx, 190, { size: 48, weight: 700, colour: theme.mute, align: "center", max: 880 });
  text(g, result.already ? "You've already got it" : result.possible ? "You need" : "Out of reach this time", cx, 300, { size: 56, weight: 700, colour: theme.ink, align: "center" });
  const big = result.already ? "✓" : `${Math.max(0, result.needed)}%`;
  text(g, big, cx, 620, { size: 280, weight: 800, colour: result.possible ? theme.ramp[3] : theme.mood[0], align: "center" });
  text(g, result.already ? `on the final to finish on ${input.target}%. Even 0% gets you there.` : result.possible ? `on the final to finish on ${input.target}%` : `the best you can finish on is ${result.best}%`, cx, 720, { size: 40, weight: 500, colour: theme.ink, align: "center", max: 900 });
  const tiles = [["Now", `${input.current}%`], ["Final is worth", `${input.weight}%`], ["Target", `${input.target}%`]];
  tiles.forEach(([k, v], i) => {
    const x = 100 + i * 300; fill(g, theme.empty, x, 820, 280, 220, 32);
    text(g, v, x + 140, 940, { size: 76, weight: 800, colour: theme.ink, align: "center" });
    text(g, k, x + 140, 1000, { size: 30, weight: 500, colour: theme.mute, align: "center" });
  });
  mark(g, theme, H);
  return c;
}

/** Topic grid: every lesson of a course as a tile, done / started / not yet */
export function drawTopics({ course, theme }) {
  const n = course.tiles.length, cols = n > 120 ? 16 : n > 60 ? 12 : 10, step = Math.floor(880 / cols), dot = step - 10;
  const rows = Math.ceil(n / cols), H = Math.max(1350, 520 + rows * step + 200), [c, g] = canvas(H);
  g.fillStyle = theme.bg; g.fillRect(0, 0, W, H);
  fill(g, theme.card, 40, 40, W - 80, H - 150, 56);
  text(g, course.name, 100, 190, { size: 68, weight: 800, colour: theme.ink, max: 880 });
  text(g, `${Math.round(course.pct * 100)}% done · ${course.done} of ${n} lessons`, 102, 250, { size: 38, weight: 500, colour: theme.mute });
  const keys = [[theme.ramp[3], "Done"], [theme.ramp[1], "Started"], [theme.empty, "Not yet"]];
  keys.forEach(([col, l], i) => { fill(g, col, 100 + i * 240, 300, 40, 40, 10); text(g, l, 154 + i * 240, 332, { size: 30, weight: 500, colour: theme.ink }); });
  course.tiles.forEach((t, i) => fill(g, t.s === 2 ? theme.ramp[3] : t.s === 1 ? theme.ramp[1] : theme.empty, 100 + (i % cols) * step, 400 + Math.floor(i / cols) * step, dot, dot, Math.max(6, dot / 4)));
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
