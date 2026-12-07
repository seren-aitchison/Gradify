// The dots board as a collection: the pure parts (no DOM, no network), all from what's on this device.
//   archetype      a name for the shape of the last 90 days (Polymath, Deep craftsperson, Steady anchor, Explorer),
//                  or "Warming up" until there's enough to go on
//   restState      a habit left for a while gathers a little dust (never more than 38% faded) instead of a broken streak
//   comebacksOf    how often a habit was picked back up after two or more days away
//   rarityOf       a trophy's rarity
//   ghost windows  race the last 7 or 30 days against any window of your own: last month, your best week, a range
// Private trackers (Rate my day, Did I cry today?, Period) never count toward any of it.
import { dayKey, DAY } from "./engine.js";
import { LEVELS } from "./dots.js";
import { lifeShape, shareable, clubFor } from "./stream.js";

const on = (values, d) => (values.get(d) || 0) > 0;
const fmtDay = (d) => new Date(`${d}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

// ---------- the shape of a life, as a name ----------
export const ARCHETYPE_MIN_DAYS = 14;   // active days in the window before there's a shape to name
export const ARCHETYPES = {
  warming: { name: "Warming up", line: "A few more active days and your shape shows." },
  polymath: { name: "Polymath", line: "Your days spread across four or more parts of life." },
  craft: { name: "Deep craftsperson", line: "Most of your days go into one or two things." },
  anchor: { name: "Steady anchor", line: "Moving and looking after yourself carry your days." },
  explorer: { name: "Explorer", line: "A few things on the go, none of them crowding out the rest." },
};
/** list: [{ tracker, values }] → { key, name, line, days (active days in the window), need, top: [club rows] } */
export function archetype(list, { now = Date.now(), days = 90 } = {}) {
  const open = list.filter(({ tracker }) => shareable(tracker) && clubFor(tracker)), active = new Set();
  for (const { values } of open) for (let i = 0; i < days; i++) { const d = dayKey(now - i * DAY); if (on(values, d)) active.add(d); }
  const rows = lifeShape(open, { now, days }), n = active.size, sorted = [...rows].sort((a, b) => b.days - a.days);
  const base = { days: n, need: Math.max(0, ARCHETYPE_MIN_DAYS - n), top: sorted.filter((r) => r.days).slice(0, 2) };
  if (n < ARCHETYPE_MIN_DAYS) return { key: "warming", ...ARCHETYPES.warming, ...base };
  // a club counts as part of the shape when it has at least a quarter of the busiest one's days (and a week of them)
  const lead = sorted[0].days, parts = sorted.filter((r) => r.days >= Math.max(7, lead / 4));
  const key = parts.length >= 4 ? "polymath"
    : parts.length <= 2 && parts.every((r) => r.slug === "fitness" || r.slug === "wellness") ? "anchor"
    : parts.length <= 2 ? "craft" : "explorer";
  return { key, ...ARCHETYPES[key], ...base };
}

// ---------- dust, not a broken streak ----------
export const REST_AFTER = 2, REST_MAX = 0.38, REST_FULL = 6;   // dust from 2 missed days, at its most after 6
/** { gap: missed days since the last dot (today doesn't count until it's over), fade: 0 … 0.38, last } */
export function restState(values, { now = Date.now(), lookback = 400 } = {}) {
  let last = null;
  for (let i = 0; i < lookback; i++) { const d = dayKey(now - i * DAY); if (on(values, d)) { last = i; break; } }
  if (last == null) return { gap: 0, fade: 0, last: null };   // never started: nothing to gather dust
  const gap = Math.max(0, last - 1);
  const fade = gap < REST_AFTER ? 0 : Math.min(REST_MAX, REST_MAX * (gap - REST_AFTER + 1) / (REST_FULL - REST_AFTER + 1));
  return { gap, fade: Math.round(fade * 100) / 100, last: dayKey(now - last * DAY) };
}
/** the days this year a habit was picked back up after `gap` or more days away */
export function comebacksOf(values, { now = Date.now(), gap = REST_AFTER } = {}) {
  const year = new Date(now).getFullYear(), today = dayKey(now), out = [];
  let away = 0, seen = false;
  for (let t = new Date(year, 0, 1, 12).getTime(); dayKey(t) <= today; t += DAY) {
    const d = dayKey(t);
    if (on(values, d)) { if (seen && away >= gap) out.push(d); seen = true; away = 0; } else away++;
  }
  return out;
}

// ---------- trophies: how rare, and how close ----------
const RARITY = { first: "common", streak7: "common", perfect: "common", allround: "rare", level5: "rare", quest: "rare", comeback: "comeback", hours100: "rare", lessons50: "rare", streak30: "epic", perfect7: "epic", level10: "legendary", dots200: "legendary" };
export const RARITY_NAMES = { common: "Common", rare: "Rare", epic: "Epic", legendary: "Legendary", comeback: "Comeback" };
export const rarityOf = (id) => RARITY[id] || "common";
/** "1 more day" for a trophy that's close (two to go at most), else "" */
export function closeLine(x) {
  const left = x.goal - x.have; if (x.got || left > 2 || left <= 0) return "";
  const unit = { allround: "tracker", lessons50: "lesson", hours100: "hour", level5: "level", level10: "level", quest: "quest week", comeback: "comeback", perfect: "perfect day", perfect7: "perfect day" }[x.id] || "day";
  return `${left} more ${unit}${left === 1 ? "" : "s"}`;
}

// ---------- ghost days: race any window of your own ----------
/** the race: your last n days (to today) against n days from `from`, day by day. sparks: the days you caught or passed it */
export function windowRace(values, { from, n = 7 }, now = Date.now()) {
  const start = new Date(`${from}T12:00`).getTime(), mineDays = [], ghostDays = [], sparks = [];
  let a = 0, b = 0;
  for (let i = 0; i < n; i++) {
    const m = on(values, dayKey(now - (n - 1 - i) * DAY)), g = on(values, dayKey(start + i * DAY));
    const behind = a < b; a += m; b += g; mineDays.push(m); ghostDays.push(g);
    sparks.push(m && behind && a >= b);
  }
  return { mine: a, ghost: b, diff: a - b, mineDays, ghostDays, sparks, n, from, to: dayKey(start + (n - 1) * DAY) };
}
/** the best n days this year to race, ending before the window you're in now (null if there's nothing yet) */
export function bestWindow(values, n = 7, { now = Date.now() } = {}) {
  const year = new Date(now).getFullYear(), first = new Date(year, 0, 1, 12).getTime(), last = now - (2 * n - 1) * DAY;
  let best = null, bestN = 0;
  for (let t = first; t <= last; t += DAY) {
    let c = 0; for (let i = 0; i < n; i++) c += on(values, dayKey(t + i * DAY));
    if (c > bestN) { bestN = c; best = dayKey(t); }
  }
  return best ? { from: best, dots: bestN } : null;
}
/** a chosen ghost ({ kind: "month" | "best7" | "best30" | "range", from, n, label }) made concrete, or null */
export function ghostWindow(values, pick = {}, { now = Date.now() } = {}) {
  if (pick.kind === "best7" || pick.kind === "best30") {
    const n = pick.kind === "best7" ? 7 : 30, b = bestWindow(values, n, { now });
    return b ? { from: b.from, n, label: n === 7 ? "your best week" : "your best 30 days" } : null;
  }
  if (pick.kind === "range" && /^\d{4}-\d{2}-\d{2}$/.test(pick.from || "")) {
    const n = pick.n === 30 ? 30 : 7, end = new Date(`${pick.from}T12:00`).getTime() + (n - 1) * DAY;
    if (end >= now - (n - 1) * DAY) return null;   // the ghost has to be over before your race starts
    return { from: pick.from, n, label: (pick.label || "").trim().slice(0, 24) || `${fmtDay(pick.from)} to ${fmtDay(dayKey(end))}` };
  }
  return null;   // "month" (the default) races last month to the same date: kit/game/stream.js ghostPace
}
export const raceLine = (r, label) => (r.diff > 0 ? `${r.diff} dot${r.diff === 1 ? "" : "s"} ahead of ${label}` : r.diff < 0 ? `${-r.diff} dot${r.diff === -1 ? "" : "s"} behind ${label}` : `Level with ${label}`);


// ---------- the days worth a sparkle ----------
/** the days this year a habit reached Level 5 or higher (30 days and up: the early levels come too fast to mark),
 *  and the 100th, 200th and 300th day in dots:
 *  Map(day → ["Study hours reached Level 5", …]). list: [{ tracker, values }]; private trackers never count */
export function milestoneDays(list, { year, now = Date.now(), dotDays = [] } = {}) {
  year ??= new Date(now).getFullYear();
  const out = new Map(), add = (d, line) => out.set(d, [...(out.get(d) || []), line]), today = dayKey(now);
  for (const { tracker, values } of list) {
    if (!shareable(tracker)) continue;
    let n = 0;
    for (let t = new Date(year, 0, 1, 12).getTime(); dayKey(t) <= today && new Date(t).getFullYear() === year; t += DAY) {
      const d = dayKey(t); if (!on(values, d)) continue;
      n++; const i = LEVELS.indexOf(n);
      if (i >= 4) add(d, `${tracker.name} reached Level ${i + 1}`);
    }
  }
  dotDays.forEach((d, i) => { if ([100, 200, 300].includes(i + 1)) add(d, `Your ${i + 1}th day in dots`); });
  return out;
}

// ---------- bouncing back ----------
/** how often an off day was followed by a dot within `within` days (1–2 by default): { offs, back, rate (0–1), last }
 *  days: [{ d, on, future, shield }] in order. A shielded day isn't an off day. A run of off days still waiting to
 *  be answered (today's included) doesn't count yet */
export function bounceBack(days, { within = 2 } = {}) {
  const past = days.filter((c) => !c.future);
  let offs = 0, back = 0, last = null, seen = false;
  for (let i = 0; i < past.length;) {
    if (past[i].on || past[i].shield) { seen ||= past[i].on; i++; continue; }
    let j = i; while (j < past.length && !past[j].on && !past[j].shield) j++;   // an off run: i … j-1
    if (seen && j < past.length && past[j].on) { offs++; if (j - i <= within) { back++; last = past[j].d; } }
    i = j;
  }
  return { offs, back, rate: offs ? back / offs : 0, last };
}

// ---------- habits that evolve ----------
/** the dot style a habit has unlocked by its level: the shape its dots take on the board */
export const DOT_STYLES = [["Seed", "soft square"], ["Sprout", "round"], ["Ringed", "a ring inside"], ["Gem", "a cut gem"], ["Star", "a glint"]];
export const dotStyleOf = (level = 1) => { const at = [1, 3, 5, 8, 11]; let i = 0; while (i + 1 < at.length && level >= at[i + 1]) i++; return { tier: i + 1, name: DOT_STYLES[i][0], next: DOT_STYLES[i + 1]?.[0] || null, nextAt: at[i + 1] ?? null }; };

// ---------- the week's lineup ----------
/** a week's starters against their goals: rows { id, have, goal, done, days: [bool × 7] } and how many are met.
 *  week: the seven day keys; valuesOf(id) → Map */
export function lineupWeek({ core = [], goals = {} }, week, valuesOf) {
  const rows = core.map((id) => {
    const v = valuesOf(id); if (!v) return null;
    const days = week.map((d) => on(v, d)), have = days.filter(Boolean).length, goal = Math.max(1, Math.min(7, goals[id] || 5));
    return { id, have, goal, done: have >= goal, days };
  }).filter(Boolean);
  return { rows, met: rows.filter((r) => r.done).length };
}

// ---------- compare: two habits, two years or two months, laid over each other ----------
/** over a list of day pairs [dA, dB] (the same day for two habits; the same date a year or a month apart):
 *  { both, a, b, none, cells: [{ a, b }], overlap } where overlap is both / days with either (0 with none) */
export function compareDays(pairs = [], aOn = () => false, bOn = () => false) {
  let both = 0, a = 0, b = 0, none = 0;
  const cells = pairs.map(([da, db]) => {
    const x = !!(da && aOn(da)), y = !!(db && bOn(db));
    if (x && y) both++; else if (x) a++; else if (y) b++; else none++;
    return { a: x, b: y };
  });
  return { both, a, b, none, cells, overlap: both + a + b ? both / (both + a + b) : 0 };
}
/** a plain line for it: "Together on 42 days · Study alone 20 · Sleep alone 11" */
export const compareLine = (r, an, bn) => r.both + r.a + r.b ? `Together on ${r.both} day${r.both === 1 ? "" : "s"} · ${an} alone ${r.a} · ${bn} alone ${r.b}` : "Nothing to lay over each other yet";
