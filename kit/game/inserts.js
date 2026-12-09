// Printable planner and binder inserts (strategy minutes §30: the planner and binder ship first among physical
// products). Pure: no DOM, no storage. Each insert is a vector page (SVG in millimetres, like the Dot Story poster in
// ./poster.js), made from the learner's own plan, topics and days, so it prints sharp at A5 (ring planners and
// binders) or A4. Ink-friendly paper colours, a punch margin on the left, and the colours of the learner's setup:
// a palette from one colour, as the Studio does it (an accent, plus a soft tint of it for fills).
//   weekSvg({ days, blocks, ... })            a weekly planner page: each day's plan, with room to write
//   topicSheetSvg({ topic, cards, ... })      a revision binder topic sheet: questions left, answers right, fold to test
//   momentumSvg({ active, ... })              a Momentum tracker: the last 14 days as they were, then 4 weeks to tick
// No streaks and no loss framing: a blank day on paper is just a blank day.
import { esc } from "../core/text.js";
import { momentum } from "./self.js";

export const PAPER = { a5: { name: "A5 (planner and binder)", w: 148, h: 210 }, a4: { name: "A4", w: 210, h: 297 } };
export const INSERTS = { week: "Weekly planner", topic: "Revision topic sheet", momentum: "Momentum tracker" };
const r2 = (n) => Math.round(n * 100) / 100;
const hex = (h) => String(h || "").replace(/^#/, "").toLowerCase();
const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (a) => `#${a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("")}`;
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

/**
 * A print palette from one colour: the accent darkened until it reads on paper (4.5:1 against the paper colour),
 * and a soft tint of it for fills. Any colour in, a usable palette out.
 */
export function paperTheme(accent = "4641ff") {
  let a = /^[0-9a-f]{6}$/.test(hex(accent)) ? hex(accent) : "4641ff";
  const paper = "fbf9f4", base = rgb(a);
  for (let t = 0; t < 0.9 && (lum(paper) + 0.05) / (lum(a) + 0.05) < 4.5; t += 0.05) a = toHex(base.map((v) => v * (1 - t))).slice(1);
  return { paper: `#${paper}`, ink: "#1b1915", muted: "#6b655d", rule: "#ded8cc", accent: `#${a}`, soft: toHex(rgb(a).map((v) => v + (255 - v) * 0.86)) };
}
export const contrast = (x, y) => { const a = lum(hex(x)), b = lum(hex(y)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };

// text that fits: at about 0.5 × font size per character (Inter), cut with an ellipsis
const fit = (s, mm, size) => { const max = Math.max(4, Math.floor(mm / (size * 0.5))); const t = String(s ?? "").replace(/\s+/g, " ").trim(); return t.length > max ? `${t.slice(0, max - 1)}…` : t; };
/** Wrap text into at most `lines` lines that fit `mm` wide. */
export function wrap(s, mm, size, lines = 2) {
  const max = Math.max(4, Math.floor(mm / (size * 0.5))), words = String(s ?? "").replace(/\s+/g, " ").trim().split(" "), out = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w; else if ((cur + " " + w).length <= max) cur += ` ${w}`; else { out.push(cur); cur = w; }
    if (out.length === lines) break;
  }
  if (out.length < lines && cur) out.push(cur);
  const all = words.join(" "), used = out.join(" ");
  if (used.length < all.length && out.length) out[out.length - 1] = fit(`${out[out.length - 1]} ${all.slice(used.length).trim()}`, mm, size);
  return out.map((l) => fit(l, mm, size));
}
const txt = (x, y, s, size, fill, extra = "") => `<text x="${r2(x)}" y="${r2(y)}" font-size="${r2(size)}" fill="${fill}"${extra}>${esc(s)}</text>`;
function page(P, T, body, { title, sub }) {
  const m = 10, punch = 16;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${P.w} ${P.h}" width="${P.w}mm" height="${P.h}mm" font-family="Inter, -apple-system, system-ui, sans-serif"><rect width="${P.w}" height="${P.h}" fill="${T.paper}"/>
    <rect x="${punch}" y="${m}" width="1.2" height="${r2(P.h - 2 * m)}" fill="${T.accent}"/>
    ${txt(punch + 5, m + 8, title, 7, T.ink, ' font-weight="800" letter-spacing="-.2"')}${sub ? txt(punch + 5, m + 13.5, sub, 3.4, T.muted) : ""}
    ${body}
    ${txt(P.w - m, P.h - m + 4, "getgradify.com", 2.6, T.muted, ' text-anchor="end"')}</svg>`;
}
const frame = (P) => ({ x: 21, y: 28, w: P.w - 21 - 10, h: P.h - 28 - 14 });
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const at = (d) => new Date(`${d}T12:00:00`);
const hm = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const DATED = new Set(["exam", "deadline", "ext-exam", "ext-deadline"]);

/**
 * A weekly planner page from the learner's own plan (kit/intel/planner.js blocks: { day, start_min, end_min, title, cal }).
 * @param {{ days: string[] (7 day keys, Monday first), blocks?: object[], paper?: string, theme?: object }} o
 */
export function weekSvg({ days, blocks = [], paper = "a5", theme = paperTheme() } = {}) {
  const P = PAPER[paper] || PAPER.a5, T = theme, F = frame(P), rowH = F.h / 7, size = paper === "a4" ? 3.3 : 2.7;
  let body = "";
  days.slice(0, 7).forEach((d, i) => {
    const y = F.y + i * rowH, dt = at(d), mine = blocks.filter((b) => b.day === d).sort((a, b) => a.start_min - b.start_min);
    const dated = mine.filter((b) => DATED.has(b.cal)), rest = mine.filter((b) => !DATED.has(b.cal));
    body += `<rect x="${F.x}" y="${r2(y)}" width="${r2(F.w)}" height="${r2(rowH - 1.5)}" rx="2" fill="${i >= 5 ? T.soft : "none"}" stroke="${T.rule}" stroke-width=".3"/>`;
    body += txt(F.x + 2.5, y + 5, DAYS[i], size + 0.6, T.ink, ' font-weight="700"') + txt(F.x + 2.5, y + 5 + size + 1.2, `${dt.getDate()} ${MONTHS[dt.getMonth()].slice(0, 3)}`, size - 0.2, T.muted);
    const colX = F.x + 26, colW = F.w - 28, lineH = size + 1.5, room = Math.max(1, Math.floor((rowH - 4) / lineH));
    const lines = [...dated.map((b) => ({ t: `${b.cal.endsWith("exam") ? "Exam" : "Deadline"}: ${b.title || ""}`, strong: true })),
      ...rest.map((b) => ({ t: `${(b.end_min - b.start_min) >= 1440 ? "All day" : hm(b.start_min)} ${b.title || "Study"}` }))];
    const shown = lines.slice(0, room - (lines.length > room ? 1 : 0));
    shown.forEach((l, k) => { body += txt(colX, y + 4.6 + k * lineH, fit(l.t, colW, size), size, l.strong ? T.accent : T.ink, l.strong ? ' font-weight="700"' : ""); });
    if (lines.length > shown.length) body += txt(colX, y + 4.6 + shown.length * lineH, `and ${lines.length - shown.length} more in the app`, size - 0.3, T.muted);
    // writing lines under what's planned
    for (let k = shown.length + (lines.length > shown.length ? 1 : 0); k < room; k++) body += `<line x1="${r2(colX)}" x2="${r2(colX + colW)}" y1="${r2(y + 5.4 + k * lineH)}" y2="${r2(y + 5.4 + k * lineH)}" stroke="${T.rule}" stroke-width=".25"/>`;
  });
  const d0 = at(days[0]);
  return page(P, T, body, { title: `Week of ${d0.getDate()} ${MONTHS[d0.getMonth()]}`, sub: blocks.length ? "From your plan in Gradify. Write in the rest." : "Your plan is empty this week, so it's all yours to write in." });
}

/**
 * A revision binder topic sheet: questions on the left, answers on the right; fold along the line and test yourself.
 * @param {{ topic: string, source?: string, cards?: { front, back }[], mastery?: number|null, paper?: string, theme?: object }} o
 */
export function topicSheetSvg({ topic, source = "", cards = [], mastery = null, paper = "a5", theme = paperTheme() } = {}) {
  const P = PAPER[paper] || PAPER.a5, T = theme, F = frame(P), size = paper === "a4" ? 3.2 : 2.6, half = F.w / 2;
  const rowH = size * 3.4, room = Math.floor((F.h - 34) / rowH), list = cards.filter((c) => c && (c.front || c.back)).slice(0, room);
  let body = `<line x1="${r2(F.x + half)}" x2="${r2(F.x + half)}" y1="${F.y}" y2="${r2(F.y + room * rowH + 6)}" stroke="${T.accent}" stroke-width=".3" stroke-dasharray="1.2 1.2"/>`;
  body += txt(F.x, F.y + 3, "Question", size, T.muted, ' font-weight="700"') + txt(F.x + half + 3, F.y + 3, "Answer (fold here to test yourself)", size, T.muted, ' font-weight="700"');
  list.forEach((c, i) => {
    const y = F.y + 8 + i * rowH;
    wrap(c.front, half - 4, size, 2).forEach((l, k) => { body += txt(F.x, y + k * (size + 0.9), l, size, T.ink); });
    wrap(c.back, half - 5, size, 2).forEach((l, k) => { body += txt(F.x + half + 3, y + k * (size + 0.9), l, size, T.ink); });
    body += `<line x1="${F.x}" x2="${r2(F.x + F.w)}" y1="${r2(y + rowH - size - 0.4)}" y2="${r2(y + rowH - size - 0.4)}" stroke="${T.rule}" stroke-width=".25"/>`;
  });
  const ny = F.y + 8 + room * rowH + 2;
  body += `<rect x="${F.x}" y="${r2(ny)}" width="${r2(F.w)}" height="${r2(Math.max(10, F.y + F.h - ny))}" rx="2" fill="${T.soft}"/>` + txt(F.x + 2.5, ny + 5, "Notes, and what to ask about", size, T.muted);
  const sub = [source, mastery == null ? null : `${Math.round(mastery * 100)}% mastery when printed`, cards.length > list.length ? `${list.length} of ${cards.length} cards` : null].filter(Boolean).join(" · ");
  return page(P, T, body, { title: fit(topic || "Topic", P.w - 40, 7), sub });
}

/**
 * A Momentum tracker: the last 14 days as they were (from the learner's record), then 4 weeks of days to tick by hand.
 * @param {{ active: string[] (day keys with activity), now?: number, paper?: string, theme?: object }} o
 */
export function momentumSvg({ active = [], now = Date.now(), paper = "a5", theme = paperTheme() } = {}) {
  const P = PAPER[paper] || PAPER.a5, T = theme, F = frame(P), M = momentum(active, { now }), size = paper === "a4" ? 3.4 : 2.8;
  const cell = F.w / 7, rad = Math.min(cell * 0.32, 6);
  const today = new Date(now); today.setHours(12, 0, 0, 0);
  const monday = new Date(today); monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  let body = txt(F.x, F.y + 3, "Where you're starting from: the last 14 days", size, T.muted, ' font-weight="700"');
  M.spark.forEach((on, i) => { const x = F.x + (i % 7) * cell + cell / 2, y = F.y + 10 + Math.floor(i / 7) * (rad * 2 + 3); body += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(rad * 0.7)}" fill="${on ? T.accent : "none"}" stroke="${on ? T.accent : T.rule}" stroke-width=".35"/>`; });
  const top = F.y + 10 + 2 * (rad * 2 + 3) + 6;
  body += txt(F.x, top, `${M.n} of the last 14 days. Tick a day when you show up; a blank one never undoes the others.`, size - 0.2, T.ink);
  DAYS.forEach((d, i) => { body += txt(F.x + i * cell + cell / 2, top + 9, d.slice(0, 3), size - 0.3, T.muted, ' text-anchor="middle"'); });
  const gridTop = top + 13, rowH = Math.min((F.y + F.h - gridTop - 12) / 4, cell * 1.1);
  for (let w = 0; w < 4; w++) for (let i = 0; i < 7; i++) {
    const d = new Date(monday); d.setDate(monday.getDate() + w * 7 + i);
    const x = F.x + i * cell + cell / 2, y = gridTop + w * rowH + rowH / 2, past = d < today && !(d.toDateString() === today.toDateString());
    body += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(rad)}" fill="${past ? T.soft : "none"}" stroke="${T.accent}" stroke-width=".35"/>` + txt(x, y + size * 0.35, String(d.getDate()), size - 0.4, T.muted, ' text-anchor="middle"');
  }
  body += txt(F.x, gridTop + 4 * rowH + 6, "Momentum counts days, not perfect days. Twelve minutes counts.", size - 0.3, T.muted);
  return page(P, T, body, { title: "Momentum", sub: `Four weeks from ${monday.getDate()} ${MONTHS[monday.getMonth()]}` });
}
