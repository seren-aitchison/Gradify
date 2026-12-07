// More ways to look at the Dot Story (kit/game/dots-view.js). All pure, all drawn as SVG strings, nothing sent.
//   Time capsules   a short letter sealed to a future dot, unreadable until that day comes
//   Orbit           habits as a small solar system: the steadiest burn at the centre, the rest orbit by momentum
//   Stacked days    how much more often one habit happens on the days another does
//   Tree rings      every year on Gradify as a ring of dots, the first at the core
//   Mini-zine       a month or a season as an 8-page pocket booklet, printed on one A4 sheet, folded and cut once
import { esc } from "../core/text.js";

const DAY = 864e5;
const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const at = (d) => new Date(`${d}T12:00:00`).getTime();
const r2 = (n) => Math.round(n * 100) / 100;
const hash = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

// ---------- time capsules ----------
export const CAPSULE_MAX = 280;
/** a new capsule: { id, day (when it opens), text, sealed (the day it was written) } */
export function sealCapsule(text, day, { now = Date.now() } = {}) {
  const t = String(text || "").trim().slice(0, CAPSULE_MAX), today = dayKey(now);
  if (!t) throw new Error("Write a line or two first.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day || "") || day <= today) throw new Error("Pick a day after today.");
  if (day > dayKey(now + 3 * 366 * DAY)) throw new Error("Pick a day in the next three years.");
  return { id: `${today}:${hash(`${t}${day}${now}`).toString(36)}`, day, text: t, sealed: today };
}
/** "sealed" until its day, then "ready" until it's read, then "open" */
export const capsuleState = (c, now = Date.now()) => (c.day > dayKey(now) ? "sealed" : c.opened ? "open" : "ready");
/** Map(day → capsules) for drawing a lock on the story */
export function capsuleDays(caps = []) { const m = new Map(); for (const c of caps || []) m.set(c.day, [...(m.get(c.day) || []), c]); return m; }
/** suggestions for when one opens: the end of a 90-day block, a month out, the end of the term or year */
export function capsuleSuggestions(now = Date.now(), { exam = "", examName = "" } = {}) {
  const d = new Date(now), out = [["In 30 days", dayKey(now + 30 * DAY)], ["After a 90-day block", dayKey(now + 90 * DAY)]];
  if (exam && exam > dayKey(now)) out.unshift([examName ? `After ${examName}` : "Exam day", exam]);
  const ny = dayKey(new Date(d.getFullYear(), 11, 31, 12).getTime()); if (ny > dayKey(now + 7 * DAY)) out.push(["New Year's Eve", ny]);
  return out;
}
/** words for how long until a sealed one opens */
export function opensIn(day, now = Date.now()) {
  const n = Math.round((at(day) - at(dayKey(now))) / DAY);
  return n <= 0 ? "today" : n === 1 ? "tomorrow" : n < 60 ? `in ${n} days` : n < 730 ? `in ${Math.round(n / 30.4)} months` : `in ${Math.round(n / 365)} years`;
}

// ---------- orbit ----------
/** where each habit sits: consistency over the last 30 days (how bright and how central) and momentum (this week
 *  against the week before). habits: [{ id, name, hex, values: Map(day → v) }] → [{ ...h, c, m, star, ring, angle }] */
export function orbitOf(habits = [], { now = Date.now() } = {}) {
  const on = (h, d) => (h.values.get(d) || 0) > 0, back = (n) => dayKey(now - n * DAY);
  const rows = habits.map((h) => {
    let c = 0, w0 = 0, w1 = 0;
    for (let i = 0; i < 30; i++) if (on(h, back(i))) { c++; if (i < 7) w0++; else if (i < 14) w1++; }
    return { ...h, c: c / 30, m: w0 - w1, week: w0 };
  }).sort((a, b) => b.c - a.c || b.week - a.week);
  // the steadiest (two thirds of the month, at least) are stars; at most three share the centre
  let stars = 0;
  return rows.map((r, i) => {
    const star = r.c >= 2 / 3 && stars < 3 && ++stars > 0;
    const ring = star ? 0 : r.c >= 1 / 3 ? 1 : r.c > 0 ? 2 : 3;
    return { ...r, star, ring, angle: ((hash(r.id) % 360) + i * 47) % 360 };
  });
}
/** the orbit as an SVG: stars glowing at the core, the rest on three rings, each with a short arc behind it when
 *  it's speeding up (more this week than last) and a faint one ahead when it's slowing */
export function orbitSvg(rows = [], { size = 320, label = "Your habits in orbit" } = {}) {
  const c = size / 2, R = [0, size * 0.2, size * 0.32, size * 0.44], starsN = rows.filter((r) => r.star).length;
  const defs = rows.map((r, i) => `<radialGradient id="og${i}"><stop offset="0" stop-color="${r.hex}" stop-opacity=".9"/><stop offset=".45" stop-color="${r.hex}" stop-opacity=".28"/><stop offset="1" stop-color="${r.hex}" stop-opacity="0"/></radialGradient>`).join("");
  const rings = [1, 2, 3].map((k) => `<circle cx="${c}" cy="${c}" r="${r2(R[k])}" fill="none" stroke="currentColor" stroke-opacity=".1" stroke-width="1"${k === 3 ? ' stroke-dasharray="2 5"' : ""}/>`).join("");
  let si = 0;
  const bodies = rows.map((r, i) => {
    let x, y;
    if (r.star) { const a = starsN === 1 ? 0 : (si++ / starsN) * Math.PI * 2 - Math.PI / 2, d = starsN === 1 ? 0 : size * 0.07; x = c + Math.cos(a) * d; y = c + Math.sin(a) * d; }
    else { const a = (r.angle * Math.PI) / 180; x = c + Math.cos(a) * R[r.ring]; y = c + Math.sin(a) * R[r.ring]; }
    const rad = r.star ? 9 + r.c * 7 : 3.5 + r.c * 7, glow = rad * (r.star ? 3.2 : 2.2);
    let trail = "";
    if (!r.star && r.m && r.ring) {
      const a0 = (r.angle * Math.PI) / 180, span = Math.min(0.7, Math.abs(r.m) * 0.14), dir = r.m > 0 ? -1 : 1, a1 = a0 + dir * span;
      const x1 = c + Math.cos(a1) * R[r.ring], y1 = c + Math.sin(a1) * R[r.ring];
      trail = `<path d="M${r2(x1)} ${r2(y1)} A${r2(R[r.ring])} ${r2(R[r.ring])} 0 0 ${dir < 0 ? 1 : 0} ${r2(x)} ${r2(y)}" fill="none" stroke="${r.hex}" stroke-width="${r.m > 0 ? 2.5 : 1.5}" stroke-linecap="round" stroke-opacity="${r.m > 0 ? 0.55 : 0.25}"${r.m > 0 ? "" : ' stroke-dasharray="1 4"'}/>`;
    }
    const tip = `${r.name}: ${Math.round(r.c * 30)} of the last 30 days${r.m > 0 ? ", speeding up" : r.m < 0 ? ", slowing down" : ""}`;
    return `${trail}<g><title>${esc(tip)}</title><circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(glow)}" fill="url(#og${i})"/><circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(rad)}" fill="${r.hex}"${r.c ? "" : ' fill-opacity=".35"'}/>${r.star ? `<circle cx="${r2(x - rad * 0.3)}" cy="${r2(y - rad * 0.3)}" r="${r2(rad * 0.32)}" fill="#fff" fill-opacity=".55"/>` : ""}</g>`;
  }).join("");
  return `<svg class="dt-orbit" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}"><defs>${defs}</defs>${rings}${bodies}</svg>`;
}

// ---------- stacked days ----------
/** how two habits lean on each other: on the days a happened, how often b did, against how often b happened at all.
 *  days: the days to count over. { both, a, b, n, pa, pb, pbGivenA, lift } */
export function stackLift(days = [], aOn = () => false, bOn = () => false) {
  let both = 0, a = 0, b = 0;
  for (const d of days) { const x = aOn(d), y = bOn(d); if (x) a++; if (y) b++; if (x && y) both++; }
  const n = days.length, pb = n ? b / n : 0, pbGivenA = a ? both / a : 0;
  return { both, a, b, n, pa: n ? a / n : 0, pb, pbGivenA, lift: pb ? pbGivenA / pb : 0 };
}
export function stackLine(s, an, bn) {
  if (s.a < 7 || s.b < 3) return `A few more weeks of both and this will say how ${an} and ${bn} go together.`;
  const pc = (x) => `${Math.round(x * 100)}%`;
  if (s.lift >= 1.2) return `On ${an} days you did ${bn} ${pc(s.pbGivenA)} of the time, against ${pc(s.pb)} overall: they stack.`;
  if (s.lift <= 0.8) return `On ${an} days ${bn} happened less (${pc(s.pbGivenA)} against ${pc(s.pb)}): maybe they compete for the same time.`;
  return `${an} and ${bn} keep their own rhythms: ${bn} happens about as often either way.`;
}

// ---------- tree rings ----------
/** each year as a ring of dots, oldest at the core. years: [{ year, cells: [{ d, lvl }] }] oldest first. The first
 *  of January sits at twelve o'clock; months tick round the outside. */
export function ringsSvg(years = [], { size = 340, label = "Every year in rings" } = {}) {
  const c = size / 2, inner = size * 0.12, outer = size * 0.46, n = Math.max(1, years.length), gap = n === 1 ? 0 : (outer - inner) / (n - 1);
  const fill = ["var(--dt-track)", "var(--st1)", "var(--st2)", "var(--st3)", "var(--st4)"];
  const ticks = Array.from({ length: 12 }, (_, m) => { const a = (m / 12) * Math.PI * 2 - Math.PI / 2, r0 = outer + 8, r1 = outer + 12; return `<line x1="${r2(c + Math.cos(a) * r0)}" y1="${r2(c + Math.sin(a) * r0)}" x2="${r2(c + Math.cos(a) * r1)}" y2="${r2(c + Math.sin(a) * r1)}" stroke="currentColor" stroke-opacity=".25" stroke-width="1"/>`; }).join("");
  const rings = years.map((y, i) => {
    const r = n === 1 ? outer * 0.78 : inner + i * gap, len = y.cells.length || 365, dr = Math.max(0.7, Math.min(2.4, (Math.PI * r) / len * 0.78));
    const dots = y.cells.map((cell, k) => {
      if (cell.future) return "";
      const a = (k / len) * Math.PI * 2 - Math.PI / 2, x = c + Math.cos(a) * r, yy = c + Math.sin(a) * r;
      return `<circle cx="${r2(x)}" cy="${r2(yy)}" r="${r2(cell.lvl ? dr : dr * 0.55)}" fill="${fill[cell.lvl] || fill[0]}"/>`;
    }).join("");
    const days = y.cells.filter((x) => x.lvl).length;
    return `<g><title>${esc(`${y.year}: ${days} days in dots`)}</title>${dots}</g><text x="${r2(c + 3)}" y="${r2(c - r - dr - 3)}" font-size="${n > 4 ? 7 : 8.5}" font-weight="700" fill="currentColor" fill-opacity=".55">${y.year}</text>`;
  }).join("");
  return `<svg class="dt-rings" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}">${ticks}<circle cx="${c}" cy="${c}" r="${r2(inner * 0.45)}" fill="var(--st4)" fill-opacity=".12"/>${rings}</svg>`;
}

// ---------- the mini-zine ----------
// one A4 sheet, landscape, 4 × 2 panels. Printed so that, folded in half the long way and cut along the middle of the
// centre fold, it collapses into a booklet: the top row is upside down, pages 5 4 3 2; the bottom row 6 7 8 1.
export const ZINE = { name: "Mini-zine", w: 297, h: 210, file: "mini-zine" };
const PW = 74.25, PH = 105, INK = "#1b1915", SUB = "#6b655d", PAPER = "#fbf9f4", RAMP = ["#e6e0d4", "#f1dcae", "#e2b45a", "#c4851a", "#93600a"];
export const ZINE_LAYOUT = [[5, 4, 3, 2], [6, 7, 8, 1]];
const wrap = (s, n) => { const out = []; let line = ""; for (const w of String(s).split(/\s+/)) { if ((line + " " + w).trim().length > n) { if (line) out.push(line); line = w; } else line = (line + " " + w).trim(); } if (line) out.push(line); return out; };
const txt = (x, y, s, { size = 4, weight = 400, fill = INK, anchor = "start", ls = 0 } = {}) => `<text x="${r2(x)}" y="${r2(y)}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${ls ? ` letter-spacing="${ls}"` : ""}>${esc(s)}</text>`;
const lines = (x, y, arr, o = {}) => arr.map((s, i) => txt(x, y + i * (o.lh || 5), s, o)).join("");
/** the period to print: the best month this year (most days in dots), this month, or a finished season.
 *  story: yearInDots(...); returns { title, sub, days: [cell], from, to } */
export function zinePeriods(story, { now = Date.now(), season = null } = {}) {
  const NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const today = dayKey(now), m0 = new Date(now).getMonth(), yr = story.months[0]?.[0]?.d.slice(0, 4);
  const done = story.months.map((m, i) => ({ i, n: m.filter((c) => c.lvl && !c.future).length, full: m.every((c) => c.d <= today) }));
  const best = done.filter((x) => x.n).sort((a, b) => b.n - a.n || b.i - a.i)[0];
  const out = [];
  if (best) out.push({ key: "best", name: "Best month", title: `${NAMES[best.i]} ${yr}`, sub: "My best month in dots", days: story.months[best.i] });
  if (!best || best.i !== m0) out.push({ key: "month", name: "This month", title: `${NAMES[m0]} ${yr}`, sub: "A month in dots", days: story.months[m0] });
  if (season?.days?.length) out.push({ key: "season", name: `Season ${season.index}`, title: `Season ${season.index}`, sub: "Six weeks in dots", days: season.days });
  return out;
}
/** the sheet. p: { title, sub, days: [{ d, lvl, perfect, future }] }; habits: [{ name, hex, on: Set(days) }];
 *  notes: [[day, text]]; trophies: [name]; stats: [[label, value]] */
export function zineSvg(p, { habits = [], notes = [], trophies = [], stats = [] } = {}) {
  const pages = {};
  const shown = p.days.filter((c) => !c.future), first = p.days[0]?.d || dayKey(Date.now());
  // 1: the cover
  pages[1] = `${txt(8, 16, "FIELD NOTES", { size: 3.4, weight: 700, fill: SUB, ls: 0.8 })}${lines(8, 30, wrap(p.title, 12), { size: 9, weight: 800, lh: 10 })}${txt(8, 52, p.sub, { size: 3.6, fill: SUB })}
    ${shown.slice(0, 42).map((c, i) => `<circle cx="${r2(12 + (i % 7) * 8.6)}" cy="${r2(64 + Math.floor(i / 7) * 6.2)}" r="2.3" fill="${RAMP[c.lvl] || RAMP[0]}"/>`).join("")}`;
  // 2: the calendar, a dot a day, Monday first
  const lead = (new Date(at(first)).getDay() + 6) % 7, cw = 8.4;
  pages[2] = `${txt(8, 14, "Every day", { size: 5.5, weight: 800 })}${txt(8, 20, "the darker, the more of the day you showed up for", { size: 2.6, fill: SUB })}
    ${["M", "T", "W", "T", "F", "S", "S"].map((w, i) => txt(11 + i * cw, 29, w, { size: 2.6, fill: SUB, anchor: "middle" })).join("")}
    ${p.days.slice(0, 42).map((c, i) => { const k = i + lead, x = 11 + (k % 7) * cw, y = 35 + Math.floor(k / 7) * 9; return c.future ? `<circle cx="${r2(x)}" cy="${r2(y)}" r="3" fill="none" stroke="${RAMP[0]}" stroke-width=".4"/>` : `<circle cx="${r2(x)}" cy="${r2(y)}" r="3.1" fill="${RAMP[c.lvl] || RAMP[0]}"/>${c.perfect ? `<circle cx="${r2(x)}" cy="${r2(y)}" r="3.9" fill="none" stroke="#c4851a" stroke-width=".5"/>` : ""}`; }).join("")}`;
  // 3: the numbers
  pages[3] = `${txt(8, 14, "The numbers", { size: 5.5, weight: 800 })}${stats.slice(0, 4).map(([k, v], i) => `${txt(8, 34 + i * 17, String(v), { size: 11, weight: 800 })}${txt(8, 40 + i * 17, k, { size: 3, fill: SUB })}`).join("")}`;
  // 4: each habit's run of days
  const hs = habits.slice(0, 7);
  pages[4] = `${txt(8, 14, "Habit by habit", { size: 5.5, weight: 800 })}${hs.map((h, i) => { const y = 26 + i * 11; return `${txt(8, y, h.name.slice(0, 22), { size: 3, weight: 700 })}${shown.slice(0, 42).map((c, k) => `<rect x="${r2(8 + (k % 42) * 1.42)}" y="${r2(y + 1.6)}" width="1.1" height="4" rx=".4" fill="${h.on.has(c.d) ? h.hex : RAMP[0]}"/>`).join("")}`; }).join("")}${hs.length ? "" : txt(8, 30, "No habits to show yet.", { size: 3, fill: SUB })}`;
  // 5: field notes, the best lines of the period
  const ns = notes.slice(0, 5);
  let ny = 26;
  pages[5] = `${txt(8, 14, "Field notes", { size: 5.5, weight: 800 })}${ns.length ? ns.map(([d, t]) => { const head = txt(8, ny, new Date(at(d)).toLocaleDateString("en-GB", { day: "numeric", month: "short" }), { size: 2.7, weight: 700, fill: SUB }), body = wrap(t, 38).slice(0, 3), b = lines(8, ny + 4.4, body, { size: 3.1, lh: 4.2 }); ny += 8 + body.length * 4.2; return head + b; }).join("") : `${txt(8, 26, "Nothing written this time.", { size: 3.1, fill: SUB })}${Array.from({ length: 9 }, (_, i) => `<line x1="8" x2="66" y1="${36 + i * 7}" y2="${36 + i * 7}" stroke="${RAMP[0]}" stroke-width=".3"/>`).join("")}`}`;
  // 6: trophies
  pages[6] = `${txt(8, 14, "Trophies", { size: 5.5, weight: 800 })}${trophies.length ? trophies.slice(0, 8).map((t, i) => `<circle cx="13" cy="${r2(27 + i * 9)}" r="3.2" fill="#f1dcae" stroke="#c4851a" stroke-width=".5"/><path d="M11.4 ${r2(27 + i * 9)} l1.2 1.2 l2.2 -2.4" fill="none" stroke="#93600a" stroke-width=".6" stroke-linecap="round"/>${txt(19, 28.2 + i * 9, t.slice(0, 26), { size: 3.1, weight: 600 })}`).join("") : txt(8, 26, "The next one's out there.", { size: 3.1, fill: SUB })}`;
  // 7: a page to write on
  pages[7] = `${txt(8, 14, "Next time", { size: 5.5, weight: 800 })}${txt(8, 21, "What I'd tell myself before the next one", { size: 2.8, fill: SUB })}${Array.from({ length: 10 }, (_, i) => `<line x1="8" x2="66" y1="${32 + i * 7}" y2="${32 + i * 7}" stroke="${RAMP[0]}" stroke-width=".3"/>`).join("")}`;
  // 8: the back
  pages[8] = `${RAMP.map((c, i) => `<circle cx="${r2(12 + i * 5)}" cy="86" r="1.8" fill="${c}"/>`).join("")}${txt(38, 87, "less to more", { size: 2.5, fill: SUB })}${txt(PW / 2, 96, "getgradify.com", { size: 2.8, fill: SUB, anchor: "middle" })}`;
  const panel = (n, col, row) => {
    const x = col * PW, y = row * PH, flip = row === 0;
    return `<g transform="${flip ? `translate(${r2(x + PW)} ${r2(y + PH)}) rotate(180)` : `translate(${r2(x)} ${r2(y)})`}">${pages[n]}${n > 1 && n < 8 ? txt(PW / 2, PH - 6, String(n), { size: 2.6, fill: SUB, anchor: "middle" }) : ""}</g>`;
  };
  const guides = `${[1, 2, 3].map((k) => `<line x1="${k * PW}" x2="${k * PW}" y1="0" y2="210" stroke="#d8d2c6" stroke-width=".2" stroke-dasharray="1 2"/>`).join("")}<line x1="0" x2="297" y1="105" y2="105" stroke="#d8d2c6" stroke-width=".2" stroke-dasharray="1 2"/>
    <line x1="${PW}" x2="${PW * 3}" y1="105" y2="105" stroke="#93600a" stroke-width=".35" stroke-dasharray="3 1.5"/>${txt(PW * 2, 103.2, "cut along here", { size: 2, fill: "#93600a", anchor: "middle" })}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 297 210" width="297mm" height="210mm" font-family="Inter, -apple-system, 'Helvetica Neue', Arial, sans-serif" role="img" aria-label="${esc(`${p.title}, a pocket booklet`)}"><rect width="297" height="210" fill="${PAPER}"/>${ZINE_LAYOUT.map((row, r) => row.map((n, c) => panel(n, c, r)).join("")).join("")}${guides}</svg>`;
}
