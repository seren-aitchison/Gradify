// Year in Dots: a learner's year as one rounded dot per day, the format people screenshot ("317 dots this year").
// Plus the other share cards that sit beside it: the weekly Lock-In Receipt, the Topic grid and Grade Needed.
//
// Pure: no DOM, no storage, so the mobile app can use it as it is. kit/game/dots-view.js draws it on the Journey page
// (journey.html, and Progress in the app), and kit/game/share-card.js turns it into PNGs.
//
// Two kinds of tracker, the same split as the habits board (kit/game/habits.js):
//   auto     filled in from what the learner actually did (the events from kit/game/engine.js eventsOf). No ticking.
//   logged   tapped in by the learner on the grid: study hours, rate my day, did I cry today… Stored as
//            logs[trackerId]["YYYY-MM-DD"] = value (a number: hours, a 1–5 rating, or 1 for yes).
// Every tracker turns a day's value into a level, 0 (nothing) to its number of levels, and the theme gives each level
// its colour. 
import { dayKey, weekStart, DAY, momentumOf } from "./engine.js";

const PRACTICE = ["check", "problem", "quiz", "practice", "mock", "write"];
const lifeId = (e, ids) => e.k === "life" && ids.includes(e.id);

// levels are given lowest first; `min` is the smallest value that reaches that level
export const TRACKERS = {
  learning: { id: "learning", name: "Learning", icon: "trend", kind: "auto", unit: "XP",
    of: (e) => (e.k !== "game" ? e.xp || 0 : 0),
    levels: [{ min: 1, label: "A little" }, { min: 20, label: "20+ XP" }, { min: 50, label: "50+ XP" }, { min: 100, label: "100+ XP" }] },
  flashcards: { id: "flashcards", name: "Flashcards", icon: "layers", kind: "auto", unit: "review",
    of: (e) => (e.k === "review" || lifeId(e, ["review", "session"]) ? 1 : 0),
    levels: [{ min: 1, label: "1–4" }, { min: 5, label: "5–14" }, { min: 15, label: "15–29" }, { min: 30, label: "30+" }] },
  questions: { id: "questions", name: "Questions answered", icon: "checklist", kind: "auto", unit: "answer",
    of: (e) => (PRACTICE.includes(e.k) || lifeId(e, ["quiz"]) ? 1 : 0),
    levels: [{ min: 1, label: "1–4" }, { min: 5, label: "5–9" }, { min: 10, label: "10–19" }, { min: 20, label: "20+" }] },
  lessons: { id: "lessons", name: "Lessons", icon: "book", kind: "auto", unit: "lesson",
    of: (e) => (e.k === "lesson" || lifeId(e, ["lesson"]) ? 1 : 0),
    levels: [{ min: 1, label: "1" }, { min: 2, label: "2" }, { min: 3, label: "3–4" }, { min: 5, label: "5+" }] },
  hours: { id: "hours", name: "Study hours", icon: "clock", kind: "logged", unit: "hour",
    options: [[0.5, "½h"], [1, "1h"], [2, "2h"], [3, "3h"], [4, "4h"], [5, "5h"], [6, "6h"], [7, "7h"], [8, "8h+"]],
    levels: [{ min: 0.1, label: "Under 2h" }, { min: 2, label: "2–4h" }, { min: 5, label: "5–7h" }, { min: 8, label: "8+ hours" }] },
  mood: { id: "mood", name: "Rate my day", icon: "star", kind: "logged", scale: "mood", sensitive: true,
    options: [[1, "Awful"], [2, "Bad"], [3, "Okay"], [4, "Good"], [5, "Great"]],
    levels: [{ min: 1, label: "Awful" }, { min: 2, label: "Bad" }, { min: 3, label: "Okay" }, { min: 4, label: "Good" }, { min: 5, label: "Great" }] },
  sleep: { id: "sleep", name: "Sleep", icon: "moon", kind: "logged", unit: "hour", dayWord: "night",
    options: [[5, "<6h"], [6, "6h"], [7, "7h"], [8, "8h"], [9, "9h+"]],
    levels: [{ min: 1, label: "Under 6h" }, { min: 6, label: "6h" }, { min: 7, label: "7h" }, { min: 8, label: "8h+" }] },
  phonefree: { id: "phonefree", name: "Phone-free study", icon: "lock", kind: "logged", options: [[1, "Yes"]], levels: [{ min: 1, label: "Done" }] },
  cry: { id: "cry", name: "Did I cry today?", icon: "cloud", kind: "logged", sensitive: true, options: [[1, "Yes"]], levels: [{ min: 1, label: "Cried" }] },
  mock: { id: "mock", name: "Past papers", icon: "pencil", kind: "logged", unit: "paper",
    options: [[1, "1"], [2, "2"], [3, "3+"]], levels: [{ min: 1, label: "1 paper" }, { min: 2, label: "2 papers" }, { min: 3, label: "3+" }] },
  period: { id: "period", name: "Period", icon: "drop", kind: "logged", sensitive: true,
    options: [[1, "Light"], [2, "Medium"], [3, "Heavy"]], levels: [{ min: 1, label: "Light" }, { min: 2, label: "Medium" }, { min: 3, label: "Heavy" }] },
  workout: { id: "workout", name: "Workout", icon: "dumbbell", kind: "logged", options: [[1, "Done"]], levels: [{ min: 1, label: "Done" }] },
  water: { id: "water", name: "Water", icon: "cup", kind: "logged", unit: "glass", options: [[2, "2"], [4, "4"], [6, "6"], [8, "8+"]],
    levels: [{ min: 1, label: "1–3" }, { min: 4, label: "4–5" }, { min: 6, label: "6–7" }, { min: 8, label: "8+" }] },
};
// what a new learner sees first, and what can be added
export const DEFAULT_STACK = ["hours", "learning", "mood", "sleep"];   // on the overview until the learner changes it
export const DEFAULT_FOCUS = "hours";

// ---------- colour ----------
// Each tracker owns a colour from a calibrated palette of eight (they sit well side by side), and its five tones are
// worked out from that colour against the surface it's drawn on: tints on a light surface, depths on a dark one.
// The surfaces are the page and card backgrounds: Obsidian (dark), Paper (warm light) and Tinted (a wash of the colour).
export const PALETTE = {
  indigo: { name: "Indigo", hex: "#5b55f0" }, rose: { name: "Rose", hex: "#e5487a" }, emerald: { name: "Emerald", hex: "#1f9d68" }, amber: { name: "Amber", hex: "#e8960c" },
  cobalt: { name: "Cobalt", hex: "#2f7cf6" }, plum: { name: "Plum", hex: "#9a4dcc" }, teal: { name: "Teal", hex: "#12a2a8" }, coral: { name: "Coral", hex: "#f0643f" },
};
export const DEFAULT_HUES = { learning: "cobalt", flashcards: "plum", questions: "amber", lessons: "emerald", hours: "indigo", mood: "amber", sleep: "teal",
  phonefree: "emerald", cry: "cobalt", mock: "coral", period: "rose", workout: "emerald", water: "teal" };
export const SURFACES = {
  // Clean: the site's own light look. White, hairline edges, Apple-quiet greys; the board's default in light mode
  clean: { name: "Clean", bg: "#ffffff", card: "#ffffff", ink: "#1d1d1f", mute: "#6e6e73", line: "rgba(0,0,0,.08)", track: "#f1f1f4" },
  obsidian: { name: "Obsidian", dark: true, bg: "#08080c", card: "#111117", ink: "#f5f5f7", mute: "#9898a5", line: "rgba(255,255,255,.1)", track: "#1a1a23" },
  paper: { name: "Paper", bg: "#f2efe8", card: "#fffdf9", ink: "#1b1915", mute: "#6b655d", line: "rgba(27,25,21,.1)", track: "#ece7dd" },
  tinted: { name: "Tinted", tint: true, bg: "#f2efe8", card: "#fffdf9", ink: "#1b1915", mute: "#66615b", line: "rgba(27,25,21,.1)", track: "#ece7dd" },
  mono: { name: "Monochrome", mono: true, bg: "#f3f3f1", card: "#ffffff", ink: "#141414", mute: "#686866", line: "rgba(0,0,0,.1)", track: "#ebebe8" },
  ocean: { name: "Ocean", dark: true, bg: "#06121a", card: "#0c1c26", ink: "#eef6fa", mute: "#91a9b6", line: "rgba(180,220,255,.11)", track: "#13283a" },
  forest: { name: "Forest", dark: true, bg: "#08110c", card: "#0f1c14", ink: "#eef5ef", mute: "#94a999", line: "rgba(190,240,200,.11)", track: "#172a1e" },
  sunset: { name: "Sunset", bg: "#fbede2", card: "#fffaf5", ink: "#2a1a14", mute: "#7a5d52", line: "rgba(80,40,20,.11)", track: "#f4dfd1" },
  lavender: { name: "Lavender", bg: "#f0edfa", card: "#fdfcff", ink: "#221d33", mute: "#6a6380", line: "rgba(40,30,80,.1)", track: "#e7e2f5" },
  cherry: { name: "Cherry blossom", bg: "#fbeef1", card: "#fffbfb", ink: "#2c1a1f", mute: "#7e6169", line: "rgba(90,30,50,.1)", track: "#f5dfe4" },
  midnight: { name: "Midnight", dark: true, bg: "#070814", card: "#0e1024", ink: "#eef0ff", mute: "#9b9ec3", line: "rgba(200,205,255,.11)", track: "#181b37" },
  gold: { name: "Gold", dark: true, gold: true, bg: "#0c0a06", card: "#16130b", ink: "#fbf6e9", mute: "#aaa088", line: "rgba(255,230,170,.12)", track: "#25200f" },
};
export const DEFAULT_SURFACE = "obsidian";
/** the board's own themes, in the order they're offered (Tinted is a card style, not a page) */
export const BOARD_THEMES = ["clean", "obsidian", "paper", "mono", "ocean", "forest", "midnight", "gold", "sunset", "lavender", "cherry"];

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** a colour t of the way from a to b (hex in, hex out) */
export const mix = (a, b, t) => `#${rgb(a).map((x, i) => Math.round(x + (rgb(b)[i] - x) * t).toString(16).padStart(2, "0")).join("")}`;
/** five tones of a colour, faintest first, for a dark or a light surface: depths out of the card on a dark one, tints
 *  that end in ink on a light one, so the dots read like ink on paper */
export function rampFor(hex, dark = false, base = dark ? "#111117" : "#ffffff") {
  return dark ? [mix(base, hex, .3), mix(base, hex, .5), mix(base, hex, .72), hex, mix(hex, "#ffffff", .38)]
    : [mix(base, hex, .22), mix(base, hex, .42), mix(base, hex, .66), hex, mix(hex, "#000000", .22)];
}
/** the colour key a tracker uses: the learner's choice, else its own, else its default */
export const hueOf = (tracker, chosen = {}) => (PALETTE[chosen[tracker.id]] ? chosen[tracker.id] : PALETTE[tracker.hue] ? tracker.hue : DEFAULT_HUES[tracker.id] || "indigo");
/** everything needed to draw in a colour on a surface: the surface's colours, the ramp and the accent. Monochrome
 *  draws every tracker in ink; Gold keeps each tracker's colour but warms it toward gold */
export function themeFor(surface = DEFAULT_SURFACE, hue = "indigo") {
  const s = SURFACES[surface] || SURFACES[DEFAULT_SURFACE];
  let hex = (PALETTE[hue] || PALETTE.indigo).hex;
  if (s.mono) hex = "#2a2a28"; else if (s.gold) hex = mix(hex, "#e8b04a", .45);
  const base = s.tint ? { ...s, bg: mix("#f6f4ef", hex, .16), bg2: mix("#f6f4ef", hex, .34), card: mix("#ffffff", hex, .05), track: mix("#ffffff", hex, .13), line: `${hex}22` } : s;
  return { ...base, surface, hue, hex, ramp: rampFor(hex, !!s.dark, s.dark ? s.card : "#ffffff"), accent: s.dark ? mix(hex, "#ffffff", .12) : hex };
}
// kept for the cards that aren't about one tracker (receipt, topics, grade)
export const THEMES = Object.fromEntries(Object.keys(SURFACES).map((k) => [k, themeFor(k, "indigo")]));

/** a tracker of the learner's own: yes/no, or a 1–4 scale */
export function customTracker({ id, name, icon = "check", hue = "plum", mode = "yesno" }) {
  const scale = mode === "scale";
  return { id, name: String(name || "My tracker").slice(0, 32), icon, hue, kind: "logged", custom: true, mode,
    options: scale ? [[1, "A little"], [2, "Some"], [3, "A lot"], [4, "Loads"]] : [[1, "Done"]],
    levels: scale ? [{ min: 1, label: "A little" }, { min: 2, label: "Some" }, { min: 3, label: "A lot" }, { min: 4, label: "Loads" }] : [{ min: 1, label: "Done" }] };
}
export const CUSTOM_ICONS = ["check", "star", "flame", "book", "dumbbell", "heartbeat", "moon", "cup", "bulb", "music", "pencil", "leaf"];

export const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
export const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const daysIn = (y, m) => new Date(y, m + 1, 0).getDate();

/** one tracker's value per day: Map(dayKey → value) from events (auto), or for the others the learner's logs and
 *  what other sections sent (the feed, below). A day the learner logged by hand keeps their value; otherwise the
 *  sections' values for it are added up. */
export function dayValues(tracker, events = [], logs = {}, feed = {}) {
  const out = new Map();
  if (tracker.kind === "auto") {
    for (const e of events) {
      if (!e || !Number.isFinite(e.t)) continue;
      const v = tracker.of(e); if (v) { const d = dayKey(e.t); out.set(d, (out.get(d) || 0) + v); }
    }
    return out;
  }
  for (const [d, bySource] of Object.entries(feed[tracker.id] || {})) {
    const v = Object.values(bySource || {}).reduce((a, x) => a + (Number(x) > 0 ? Number(x) : 0), 0);
    if (v > 0) out.set(d, v);
  }
  for (const [d, v] of Object.entries(logs[tracker.id] || {})) { if (Number(v) > 0) out.set(d, Number(v)); else if (Number(v) === NOT_DONE) out.delete(d); }
  return out;
}
/** a logged value that means "not this day", so the learner can untick a day another section filled in */
export const NOT_DONE = -1;

// ---------- the feed: dots sent by other sections ----------
// Any part of Gradify (or Gradify Fit, or the mobile app) can light up a day without the learner logging it again:
//   { date: "YYYY-MM-DD" (or t: a time), trackerId: "workout", value: 1, source: "gradify-fit", mode: "set" | "add",
//     eventId: "fit:session:8c1f…" }
// An eventId makes an entry count once: the same id sent again (a retry, a second tab, a sync replay) changes
// nothing (ingest). Senders should derive it from the thing that happened (a session id), not make a new one each try.
// Each source keeps its own value per tracker and day (feed[trackerId][date][source]), so two sources never overwrite
// each other, and a value the learner logs by hand for that day always wins (dayValues). kit/game/dots-bridge.js
// stores and announces them in the browser.
export const SOURCES = ["gradify", "gradify-fit", "mobile"];
export const SOURCE_NAMES = { gradify: "Gradify", "gradify-fit": "Gradify Fit", mobile: "the Gradify app" };
const DATE = /^\d{4}-\d{2}-\d{2}$/;
/** a checked entry, or null: dates must be real, ids short, values numbers from 0 to 10,000, sources known */
export function normaliseEntry(raw) {
  if (!raw || typeof raw !== "object") return null;
  const date = typeof raw.date === "string" ? raw.date : Number.isFinite(raw.t) ? dayKey(raw.t) : null;
  if (!date || !DATE.test(date) || Number.isNaN(Date.parse(`${date}T12:00:00`)) || dayKey(Date.parse(`${date}T12:00:00`)) !== date) return null;
  const trackerId = String(raw.trackerId ?? "");
  if (!/^[\w:.-]{1,40}$/.test(trackerId) || trackerId === "__proto__") return null;
  const value = raw.value == null ? 1 : Number(raw.value);
  if (!Number.isFinite(value) || value < 0 || value > 1e4) return null;
  const source = String(raw.source ?? "");
  if (!SOURCES.includes(source)) return null;
  const eventId = raw.eventId == null ? null : String(raw.eventId);
  if (eventId != null && !/^[\w:.\-]{1,80}$/.test(eventId)) return null;
  return { date, trackerId, value, source, mode: raw.mode === "add" ? "add" : "set", ...(eventId ? { eventId } : {}) };
}
/** the feed with an entry applied (a new object): "set" replaces that source's value for the day, "add" adds to it;
 *  a value of 0 set clears it */
export function applyEntry(feed = {}, raw) {
  const e = normaliseEntry(raw); if (!e) return feed;
  const days = { ...(feed[e.trackerId] || {}) }, day = { ...(days[e.date] || {}) };
  const v = e.mode === "add" ? (Number(day[e.source]) || 0) + e.value : e.value;
  if (v > 0) day[e.source] = Math.round(v * 100) / 100; else delete day[e.source];
  if (Object.keys(day).length) days[e.date] = day; else delete days[e.date];
  return { ...feed, [e.trackerId]: days };
}
// the ids already counted, with the day each was for: kept for SEEN_DAYS days back from the newest, at most SEEN_MAX
export const SEEN_DAYS = 120, SEEN_MAX = 5000;
/** apply an entry once: { feed, seen, applied }. An entry whose eventId was already counted (or that isn't valid)
 *  leaves both as they were; old ids are let go so the ledger can't grow without end */
export function ingest({ feed = {}, seen = {} } = {}, raw) {
  const e = normaliseEntry(raw);
  if (!e || (e.eventId && Object.hasOwn(seen, e.eventId))) return { feed, seen, applied: false };
  const next = applyEntry(feed, e);
  if (!e.eventId) return { feed: next, seen, applied: true };
  return { feed: next, seen: pruneSeen({ ...seen, [e.eventId]: e.date }), applied: true };
}
export function pruneSeen(seen = {}) {
  const ids = Object.entries(seen); if (!ids.length) return seen;
  const newest = ids.reduce((a, [, d]) => (d > a ? d : a), ""), cut = dayKey(Date.parse(`${newest}T12:00:00`) - SEEN_DAYS * DAY);
  let kept = ids.filter(([, d]) => d >= cut);
  if (kept.length > SEEN_MAX) kept = kept.sort((a, b) => (a[1] < b[1] ? 1 : -1)).slice(0, SEEN_MAX);
  return kept.length === ids.length ? seen : Object.fromEntries(kept);
}

/** where a day's value came from: "manual", a source id, or null */
export function sourceOf(trackerId, d, logs = {}, feed = {}) {
  if (Number(logs[trackerId]?.[d]) > 0 || Number(logs[trackerId]?.[d]) === NOT_DONE) return "manual";
  const by = feed[trackerId]?.[d] || {};
  return Object.keys(by).find((k) => Number(by[k]) > 0) || null;
}

/** a value's level: 0 for nothing, else 1…levels.length */
export function levelOf(tracker, v) {
  if (!(v > 0)) return 0;
  let lvl = 0; tracker.levels.forEach((l, i) => { if (v >= l.min) lvl = i + 1; });
  return Math.max(1, lvl);
}

/** the colour of a level in a theme (null for nothing): the top levels of the theme's one ramp, a yes/no tracker its accent */
export function colourOf(tracker, lvl, theme) {
  if (!lvl) return null;
  const n = tracker.levels.length, ramp = theme.ramp;
  if (n === 1) return theme.accent;
  return ramp[Math.max(0, Math.min(ramp.length - 1, ramp.length - n + lvl - 1))];
}

/** the legend, top level first, as Dot Story shows it: [{ label, colour }] */
export const legend = (tracker, theme) => tracker.levels.map((l, i) => ({ label: l.label, colour: colourOf(tracker, i + 1, theme) })).reverse();

/** the year as months × days: months[m][d-1] = { d: "YYYY-MM-DD", day, v, lvl, future, today } (only real dates) */
export function yearGrid(values, tracker, { year, now = Date.now() } = {}) {
  const today = dayKey(now);
  return MONTHS.map((_, m) => Array.from({ length: daysIn(year, m) }, (_, i) => {
    const d = `${year}-${String(m + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`, v = values.get(d) || 0;
    return { d, day: i + 1, m, v, lvl: levelOf(tracker, v), future: d > today, today: d === today };
  }));
}

/** the numbers above the grid: dots (days with anything), total, best run, the year's share of days so far */
export function yearStats(grid) {
  const days = grid.flat(), past = days.filter((c) => !c.future), dots = past.filter((c) => c.lvl > 0);
  let run = 0, best = 0, current = 0;
  for (const c of past) { run = c.lvl ? run + 1 : 0; best = Math.max(best, run); }
  for (let i = past.length - 1; i >= 0; i--) { if (past[i].lvl) current++; else if (!past[i].today) break; }
  const total = dots.reduce((a, c) => a + c.v, 0);
  return { dots: dots.length, days: past.length, total: Math.round(total * 10) / 10, best, current, share: past.length ? dots.length / past.length : 0 };
}

/** each month's dots and total, for the counts at the end of each row */
export const monthStats = (grid) => grid.map((month, m) => { const on = month.filter((c) => c.lvl && !c.future); return { m, dots: on.length, total: Math.round(on.reduce((a, c) => a + c.v, 0) * 10) / 10 }; });

/** the course with the most XP between two times (names: slug → name), or null */
export function topCourse(events = [], { from = -Infinity, to = Infinity, names = {} } = {}) {
  const by = new Map(); for (const e of events) if (e?.course && e.k !== "game" && e.t >= from && e.t < to) by.set(e.course, (by.get(e.course) || 0) + (e.xp || 0));
  const top = [...by.entries()].sort((a, b) => b[1] - a[1])[0];
  return top ? { slug: top[0], name: names[top[0]] || top[0], xp: top[1] } : null;
}

/** a tracker's year in a few words, for the rows under the main one: ["195 days", "3.4 avg"], ["115 nights", "7.4h avg"] */
export function summaryLine(tracker, stats) {
  const word = tracker.dayWord || "day", out = [`${stats.dots} ${word}${stats.dots === 1 ? "" : "s"}`];
  if (!stats.dots) return out;
  const avg = Math.round((stats.total / stats.dots) * 10) / 10;
  if (tracker.unit === "hour") out.push(`${avg}h avg`);
  else if (tracker.scale === "mood") out.push(`${avg.toFixed(1)} avg`);
  else if (tracker.kind === "auto" && stats.total) out.push(`${Math.round(stats.total).toLocaleString("en-GB")} ${tracker.unit === "XP" ? "XP" : `${tracker.unit}s`}`);
  return out;
}

/** the big figure for a tracker's widget: { value, unit } ("1,228" "h", "3.4" "avg", "263" "days") */
export function headline(tracker, stats) {
  const avg = stats.dots ? Math.round((stats.total / stats.dots) * 10) / 10 : 0, word = tracker.dayWord || "day";
  if (tracker.id === "hours") return { value: Math.round(stats.total).toLocaleString("en-GB"), unit: "h" };
  if (tracker.id === "sleep") return { value: stats.dots ? String(avg) : "–", unit: "h avg" };
  if (tracker.scale === "mood") return { value: stats.dots ? avg.toFixed(1) : "–", unit: "avg" };
  return { value: stats.dots.toLocaleString("en-GB"), unit: `${word}${stats.dots === 1 ? "" : "s"}` };
}

/** one honest line for the top of a card, from the learner's own numbers: "12-day best run · 78% of days so far" */
export function caption(tracker, stats) {
  const out = [];
  if (stats.best >= 2) out.push(`${stats.best}-day best run`);
  if (tracker.id === "hours" && stats.dots) out.push(`${Math.round((stats.total / stats.dots) * 10) / 10}h a day`);
  if (stats.days >= 7) out.push(`${Math.round(stats.share * 100)}% of days so far`);
  return out.slice(0, 2).join(" · ");
}

// milestones worth a poster: the best run, days in the year, and hours logged
const STEPS = { run: [7, 14, 21, 30, 50, 75, 100, 150, 200, 365], days: [25, 50, 100, 150, 200, 250, 300, 365], hours: [25, 50, 100, 250, 500, 750, 1000, 1500, 2000, 3000] };
/** the biggest milestone across trackers (private ones left out), or null: { tracker, kind, n, label } */
export function milestone(list) {
  let best = null;
  for (const { tracker: t, stats: s } of list) {
    if (t.sensitive) continue;
    const name = t.id === "hours" || t.id === "learning" ? "study" : t.name.toLowerCase();
    const cand = [["run", s.best, `day ${name} run`], ["days", s.dots, `${t.dayWord || "day"}s of ${name}`], ...(t.id === "hours" ? [["hours", s.total, "hours of study"]] : [])];
    for (const [kind, v, label] of cand) {
      const steps = STEPS[kind], i = steps.filter((x) => v >= x).length - 1;
      if (i < 0) continue;
      const score = (i + 1) / steps.length + (kind === "run" ? .05 : 0);
      if (!best || score > best.score) best = { tracker: t, kind, n: steps[i], label, score };
    }
  }
  return best;
}

/** the last few weeks as columns of seven days (Monday first), for a widget's little matrix */
export function weeksGrid(values, tracker, { weeks = 12, now = Date.now() } = {}) {
  const start = weekStart(now) - (weeks - 1) * 7 * DAY, today = dayKey(now);
  return Array.from({ length: weeks }, (_, w) => Array.from({ length: 7 }, (_, i) => {
    const d = dayKey(start + (w * 7 + i) * DAY + 12 * 36e5), v = values.get(d) || 0;
    return { d, v, lvl: levelOf(tracker, v), future: d > today, today: d === today };
  }));
}

// ---------- the month: a calendar, Sunday first ----------
export const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const WEEKDAY_NAMES = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];
/** a month as weeks of seven (Sunday first, null outside the month): { year, month, name, weeks, dots, total } */
export function monthGrid(values, tracker, { year, month, now = Date.now() } = {}) {
  const today = dayKey(now), first = new Date(year, month, 1).getDay(), n = daysIn(year, month), cells = Array(first).fill(null);
  for (let i = 1; i <= n; i++) {
    const d = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`, v = values.get(d) || 0;
    cells.push({ d, day: i, v, lvl: levelOf(tracker, v), future: d > today, today: d === today });
  }
  while (cells.length % 7) cells.push(null);
  const on = cells.filter((c) => c && c.lvl && !c.future);
  return { year, month, name: `${new Date(year, month, 1).toLocaleDateString("en-GB", { month: "long" })} ${year}`,
    weeks: Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7)), dots: on.length, total: Math.round(on.reduce((a, c) => a + c.v, 0) * 10) / 10 };
}
/** which weekday a tracker happens on most and least, from a year grid: null under 8 days, { even } when no day stands out */
export function weekdayPattern(grid) {
  const hit = Array(7).fill(0), seen = Array(7).fill(0);
  for (const c of grid.flat()) { if (c.future) continue; const wd = new Date(`${c.d}T12:00:00`).getDay(); seen[wd]++; if (c.lvl) hit[wd]++; }
  if (hit.reduce((a, b) => a + b, 0) < 8) return null;
  const rate = hit.map((h, i) => (seen[i] ? h / seen[i] : 0)), hi = rate.indexOf(Math.max(...rate)), lo = rate.indexOf(Math.min(...rate));
  if (rate[hi] - rate[lo] < 0.15) return { even: true, rate };
  return { even: false, rate, best: WEEKDAY_NAMES[hi], worst: WEEKDAY_NAMES[lo], bestRate: rate[hi], worstRate: rate[lo] };
}

// ---------- today's check-in ----------
/** a day's check-in across trackers ([{ tracker, values }]): each one done or not, and the share done */
export function checkIn(list = [], d) {
  // a private tracker (period, mood, did I cry) is listed but never counts toward the day: nobody should feel a day was
  // less than perfect because they didn't have a period or didn't rate it
  // a flexible habit ("3 days a week") rests on a day it isn't done as long as the week can still reach its target
  const items = list.map(({ tracker, values }) => { const v = values.get(d) || 0, rest = v <= 0 && !!tracker.weekly && weeklyRest(values, d, tracker.weekly.n, tracker.weekly.today);
    return { tracker, v, lvl: levelOf(tracker, v), done: v > 0, rest, counts: !tracker.sensitive && !rest }; });
  const counted = items.filter((x) => x.counts), done = counted.filter((x) => x.done).length;
  return { d, items, done, total: counted.length, pct: counted.length ? done / counted.length : 0, perfect: counted.length > 0 && done === counted.length,
    left: counted.filter((x) => !x.done).map((x) => x.tracker) };
}

/** the Monday-to-Sunday week a day falls in, as day keys */
export function weekOfDay(d) {
  const t = new Date(`${d}T12:00:00`), back = (t.getDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => dayKey(new Date(t.getFullYear(), t.getMonth(), t.getDate() - back + i, 12).getTime()));
}
/** a flexible habit's week: { done, n, met, left (days still to come, today included) } */
export function weeklyPace(values, d, n, today = d) {
  const wk = weekOfDay(d), done = wk.filter((x) => (values.get(x) || 0) > 0).length;
  return { done, n, met: done >= n, left: wk.filter((x) => x >= today).length };
}
/** is a not-done day a planned rest for an "n days a week" habit? Yes once the week has its n, or while the days still
 *  to come (after this one, from today on) can make up the rest; a week that ran out short counts its gaps as misses */
export function weeklyRest(values, d, n, today = d) {
  const wk = weekOfDay(d), done = wk.filter((x) => (values.get(x) || 0) > 0).length;
  if (done >= n) return true;
  return wk.filter((x) => x > d && x >= today).length >= n - done;
}

// ---------- the game: Momentum and levels ----------
/** Momentum across everything tracked: days with a check-in in the last 14 ({ days, of, prev, line, trend }). A day set
 *  aside or covered counts as on, never as a miss. This is what screens show; checkInStreak below only keeps the stored
 *  run (trophies and old shields) working. */
export function checkInMomentum(list = [], { now = Date.now(), frozen = [] } = {}) {
  const ice = new Set(frozen);
  return momentumOf((d) => ice.has(d) || checkIn(list, d).done > 0, { now });
}
/** the run of days checked in (anything counted logged), ending today, or yesterday while today is still open:
 *  { run, best, today } (today: whether today already counts) */
export function checkInStreak(list = [], { now = Date.now(), days = 400, frozen = [] } = {}) {
  // a day a shield covered keeps the run going but isn't counted in it
  const ice = new Set(frozen), real = (d) => checkIn(list, d).done > 0, on = (d) => ice.has(d) || real(d), today = dayKey(now);
  let t = on(today) ? now : now - DAY, run = 0;
  for (let i = 0; i < days && on(dayKey(t)); i++, t -= DAY) if (real(dayKey(t))) run++;
  let best = run, cur = 0;
  for (let i = days; i >= 0; i--) { const d = dayKey(now - i * DAY); if (on(d)) { if (real(d)) best = Math.max(best, ++cur); } else cur = 0; }
  return { run, best, today: on(today) };
}
// ---------- the game: weekly quests ----------
const hash = (str) => { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
/** the Monday a week starts, as a day key, and its seven days */
export function weekDays(now = Date.now(), offset = 0) {
  const d0 = new Date(now); d0.setHours(12, 0, 0, 0); d0.setDate(d0.getDate() - ((d0.getDay() + 6) % 7) + 7 * offset);
  return Array.from({ length: 7 }, (_, i) => dayKey(new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i, 12).getTime()));
}
/** three quests for a week, the same all week: always a check-in quest, then two picked from what the learner tracks
 *  (never a private tracker). { key, days, quests: [{ id, title, icon, goal, have, done }], done, all, left (days) } */
export function weekQuests(list = [], events = [], { now = Date.now(), offset = 0 } = {}) {
  const days = weekDays(now, offset), key = days[0], today = dayKey(now), upTo = days.filter((d) => d <= today);
  const open = list.filter((x) => !x.tracker.sensitive), day = (d) => checkIn(open, d);
  const pool = [];
  const perfect = upTo.filter((d) => day(d).perfect).length;
  if (open.length > 1) pool.push({ id: "perfect", title: "Have 2 perfect days", icon: "sparkles", goal: 2, have: perfect });
  for (const { tracker: t, values } of open) {
    if (t.id === "hours") pool.push({ id: "hours", title: "Log 8 study hours", icon: t.icon, goal: 8, have: upTo.reduce((a, d) => a + (values.get(d) || 0), 0) });
    else if (t.id === "learning") pool.push({ id: "lessons", title: "Finish 4 lessons", icon: "book", goal: 4, have: events.filter((e) => e && e.k === "lesson" && upTo.includes(dayKey(e.t))).length });
    else pool.push({ id: `t:${t.id}`, title: `${t.name} on 4 ${t.dayWord || "day"}s`, icon: t.icon || "check", goal: 4, have: upTo.filter((d) => (values.get(d) || 0) > 0).length });
  }
  // the two that join the check-in quest: shuffled by the week, so every week asks for something a little different
  const picked = pool.map((q) => ({ q, r: hash(`${key}:${q.id}`) })).sort((a, b) => a.r - b.r).slice(0, 2).map((x) => x.q);
  const quests = [{ id: "checkin", title: "Check in on 5 days", icon: "flame", goal: 5, have: upTo.filter((d) => day(d).done > 0).length }, ...picked]
    .filter((q) => open.length || q.id !== "checkin")
    .map((q) => ({ ...q, have: Math.round(q.have * 10) / 10, done: q.have >= q.goal }));
  const done = quests.filter((q) => q.done).length;
  return { key, days, quests, done, all: quests.length > 0 && done === quests.length, left: days.filter((d) => d > today).length };
}

// ---------- the game: trophies ----------
/** what's been earned, from this year: [{ id, name, desc, icon, got, have, goal }], in the order they're usually won.
 *  levels: { trackerId: level } from trackerLevel. Private trackers never count toward any of them. */
export function trophies(list = [], events = [], { now = Date.now(), levels = {}, frozen = [] } = {}) {
  const open = list.filter((x) => !x.tracker.sensitive), year = new Date(now).getFullYear(), today = dayKey(now);
  const days = []; for (let t = new Date(year, 0, 1, 12).getTime(); dayKey(t) <= today; t += DAY) days.push(dayKey(t));
  const per = days.map((d) => checkIn(open, d));
  const runOf = (ok) => { let best = 0, cur = 0; for (const c of per) { cur = ok(c) ? cur + 1 : 0; best = Math.max(best, cur); } return best; };
  const streak = runOf((c) => c.done > 0), perfects = per.filter((c) => c.perfect).length, perfectRun = runOf((c) => c.perfect);
  const most = Math.max(0, ...per.map((c) => c.done)), dotDays = per.filter((c) => c.done > 0).length;
  const lv = Math.max(0, ...Object.values(levels));
  const hours = open.find((x) => x.tracker.id === "hours"), hrs = hours ? days.reduce((a, d) => a + (hours.values.get(d) || 0), 0) : 0;
  const lessons = events.filter((e) => e && e.k === "lesson" && new Date(e.t).getFullYear() === year && e.t <= now).length;
  let weeks = 0;
  for (let o = 0; o > -54 && weekDays(now, o)[6] >= `${year}-01-01`; o--) if (weekQuests(list, events, { now, offset: o }).all) weeks++;
  const T = (id, name, desc, icon, have, goal) => ({ id, name, desc, icon, have: Math.min(have, goal), goal, got: have >= goal });
  return [
    T("first", "First dot", "Check in for the first time", "sparkles", dotDays, 1),
    T("streak7", "On a roll", "Check in on 7 days in a row", "flame", streak, 7),
    T("perfect", "Perfect day", "Tick off everything in a day", "check", perfects, 1),
    T("allround", "All-rounder", "Five trackers in one day", "star", most, 5),
    T("level5", "Levelled up", "Any tracker to Level 5", "trophy", lv, 5),
    T("quest", "Quest master", "Clear all three quests in a week", "award", weeks, 1),
    T("comeback", "The comeback", "Check in again after a few days away", "route", comebacks(list, { now, frozen }).length, 1),
    T("streak30", "Unstoppable", "Check in on 30 days in a row", "flame", streak, 30),
    T("perfect7", "Perfect week", "Seven perfect days in a row", "sparkles", perfectRun, 7),
    ...(hours ? [T("hours100", "Century", "100 study hours this year", "clock", hrs, 100)] : []),
    T("lessons50", "Bookworm", "50 lessons this year", "book", lessons, 50),
    T("level10", "Master", "Any tracker to Level 10", "trophy", lv, 10),
    T("dots200", "Dot collector", "Check in on 200 days", "calendar", dotDays, 200),
  ];
}

// ---------- the game: streak freezes ----------
/** a freeze covers a missed day so the streak lives on. One is earned for each week whose quests are all cleared (at
 *  most two held). Missed days just before today are covered, oldest first, while freezes last, but only when there's
 *  a streak to save. freeze: { n, used: [day keys] } → { freeze, saved: [days covered now], run (the streak saved) } */
export const MAX_FREEZES = 2;
export function useFreezes(list = [], { now = Date.now(), freeze = {} } = {}) {
  const used = [...(freeze.used || [])], n = Math.max(0, Math.min(MAX_FREEZES, freeze.n || 0)), ice = new Set(used);
  const on = (d) => ice.has(d) || checkIn(list, d).done > 0;
  const missed = []; let t = now - DAY;
  while (missed.length <= n && !on(dayKey(t))) { missed.push(dayKey(t)); t -= DAY; }
  if (!missed.length || missed.length > n || !on(dayKey(t))) return { freeze: { n, used }, saved: [], run: 0 };
  const saved = missed.reverse(), all = [...used, ...saved];
  return { freeze: { n: n - saved.length, used: all.slice(-60) }, saved, run: checkInStreak(list, { now: now - DAY, frozen: all }).run };
}

// ---------- the story: a year of days across every tracker ----------
/** every day of a year as one dot for everything tracked: how much of the day was checked in (0–4: none, some, half,
 *  most, all), whether it was perfect, and whether a shield covered it. Private trackers don't count, as on Today.
 *  { months: [[{ d, day, done, total, lvl, perfect, shield, future, today }]], stats: { days, perfect, best, shields } } */
export function yearInDots(list = [], { year, now = Date.now(), frozen = [] } = {}) {
  const open = list.filter((x) => !x.tracker.sensitive), ice = new Set(frozen), today = dayKey(now);
  year ??= new Date(now).getFullYear();
  let days = 0, perfect = 0, best = 0, run = 0, shields = 0;
  const months = Array.from({ length: 12 }, (_, m) => Array.from({ length: new Date(year, m + 1, 0).getDate() }, (_, i) => {
    const d = dayKey(new Date(year, m, i + 1, 12).getTime()), future = d > today;
    if (future) return { d, day: i + 1, done: 0, total: 0, lvl: 0, perfect: false, shield: false, future, today: false };
    const c = checkIn(open, d), pct = c.pct, shield = ice.has(d) && c.done === 0;
    const lvl = !c.done ? 0 : c.perfect ? 4 : pct >= 2 / 3 ? 3 : pct >= 1 / 3 ? 2 : 1;
    if (c.done) { days++; run++; best = Math.max(best, run); } else if (!shield) run = 0;
    if (c.perfect) perfect++; if (shield) shields++;
    return { d, day: i + 1, done: c.done, total: c.total, lvl, perfect: c.perfect, shield, future, today: d === today };
  }));
  return { months, stats: { days, perfect, best, shields } };
}

// ---------- the game: comebacks ----------
/** the days this year someone checked in after two or more days away (days a shield covered aren't "away"): coming
 *  back is worth celebrating, not just the run. [day keys], oldest first */
export function comebacks(list = [], { now = Date.now(), frozen = [], gap = 2 } = {}) {
  const open = list.filter((x) => !x.tracker.sensitive), ice = new Set(frozen), year = new Date(now).getFullYear(), today = dayKey(now), out = [];
  let away = 0, seen = false;
  for (let t = new Date(year, 0, 1, 12).getTime(); dayKey(t) <= today; t += DAY) {
    const d = dayKey(t);
    if (checkIn(open, d).done > 0) { if (seen && away >= gap) out.push(d); seen = true; away = 0; } else if (!ice.has(d)) away++;
  }
  return out;
}

// ---------- the game: Dot XP and the player's level ----------
/** the XP a post in someone's slipstream adds (the database decides which posts are) */
/** a chain done whole (kit/game/kind.js): "after X, I do Y", both on one day */
export const COMBO_XP = 10;
export const SLIP_XP = 15;
/** XP for the year from what's been done: 10 a counted check-in, 50 a perfect day, 25 a comeback, 100 a quest, 250 a
 *  trophy, 15 a slipstream. { xp, level, into, need, pct, parts: { checkins, perfect, comebacks, quests, trophies } } */
export function dotXP(list = [], events = [], { now = Date.now(), levels = {}, frozen = [], slips = 0, combos = 0 } = {}) {
  const open = list.filter((x) => !x.tracker.sensitive), year = new Date(now).getFullYear(), today = dayKey(now);
  let checkins = 0, perfect = 0, quests = 0;
  for (let t = new Date(year, 0, 1, 12).getTime(); dayKey(t) <= today; t += DAY) { const c = checkIn(open, dayKey(t)); checkins += c.done; if (c.perfect) perfect++; }
  for (let o = 0; o > -54 && weekDays(now, o)[6] >= `${year}-01-01`; o--) quests += weekQuests(list, events, { now, offset: o }).done;
  const won = trophies(list, events, { now, levels, frozen }).filter((x) => x.got).length, back = comebacks(list, { now, frozen }).length;
  const xp = checkins * 10 + perfect * 50 + back * 25 + quests * 100 + won * 250 + slips * SLIP_XP + combos * COMBO_XP;
  return { xp, ...playerLevel(xp), parts: { checkins, perfect, comebacks: back, quests, trophies: won, slips, combos } };
}
/** level n takes 100·n more XP than the one before (100, 200, 300…): { level, into, need, pct } */
export function playerLevel(xp = 0) {
  let level = 1, base = 0; while (xp >= base + 100 * level) { base += 100 * level; level++; }
  const size = 100 * level; return { level, into: xp - base, need: base + size - xp, pct: (xp - base) / size };
}

/** days logged to reach each level: level 1 is the start, level 13 a full year */
export const LEVELS = [0, 3, 7, 14, 30, 50, 75, 100, 150, 200, 250, 300, 365];
/** a tracker's level from its days this year: { level, days, from, to (null at the top), need, pct } */
export function trackerLevel(days = 0) {
  let i = 0; while (i + 1 < LEVELS.length && days >= LEVELS[i + 1]) i++;
  const from = LEVELS[i], to = LEVELS[i + 1] ?? null;
  return { level: i + 1, days, from, to, need: to == null ? 0 : to - days, pct: to == null ? 1 : (days - from) / (to - from) };
}

/** the years that have something in them, plus this one, newest first */
export function yearsWith(valueMaps = [], now = Date.now()) {
  const ys = new Set([new Date(now).getFullYear()]);
  for (const m of valueMaps) for (const d of m.keys()) ys.add(Number(d.slice(0, 4)));
  return [...ys].filter((y) => y > 2000).sort((a, b) => b - a);
}

/** set or clear a logged value (returns a new logs object) */
export function setLog(logs, trackerId, d, v) {
  const t = { ...(logs[trackerId] || {}) };
  if (v == null || (!(v > 0) && v !== NOT_DONE) || t[d] === v) delete t[d]; else t[d] = v;
  return { ...logs, [trackerId]: t };
}

/** put a day back exactly as it was (a value, NOT_DONE, or nothing): for Undo (returns a new logs object) */
export function restoreLog(logs, trackerId, d, v) {
  const t = { ...(logs[trackerId] || {}) };
  if (v == null) delete t[d]; else t[d] = v;
  return { ...logs, [trackerId]: t };
}

// ---------- the weekly Lock-In Receipt ----------
/** this week (Monday to Sunday) as receipt lines, from events and logs; weekOffset -1 is last week; through (1–7)
 *  counts only that many days from Monday, for comparing a week in progress with the same days of another */
export function weekReceipt(events = [], logs = {}, { now = Date.now(), weekOffset = 0, courseNames = {}, through = 7 } = {}) {
  const d0 = new Date(now); d0.setHours(0, 0, 0, 0); d0.setDate(d0.getDate() - ((d0.getDay() + 6) % 7) + 7 * weekOffset);
  const start = d0.getTime(), end = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + 7).getTime();
  const cut = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + Math.max(1, Math.min(7, through))).getTime();
  const week = events.filter((e) => e && e.t >= start && e.t < Math.min(end, cut) && e.k !== "game");
  const count = (id) => week.reduce((a, e) => a + (TRACKERS[id].of(e) ? 1 : 0), 0);
  const keys = Array.from({ length: Math.max(1, Math.min(7, through)) }, (_, i) => dayKey(new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i, 12).getTime()));
  const hours = keys.reduce((a, k) => a + (Number(logs.hours?.[k]) || 0), 0);
  const moods = keys.map((k) => Number(logs.mood?.[k]) || 0).filter((v) => v > 0);
  const cried = keys.filter((k) => Number(logs.cry?.[k]) > 0).length, papers = keys.reduce((a, k) => a + (Number(logs.mock?.[k]) || 0), 0);
  // a day counts as locked in when anything was learned in Gradify, or study hours or a past paper were logged for it
  const days = new Set([...week.filter((e) => e.xp > 0).map((e) => dayKey(e.t)), ...keys.filter((k) => Number(logs.hours?.[k]) > 0 || Number(logs.mock?.[k]) > 0)]);
  const xp = week.reduce((a, e) => a + (e.xp || 0), 0);
  const byCourse = new Map(); for (const e of week) if (e.course) byCourse.set(e.course, (byCourse.get(e.course) || 0) + (e.xp || 0));
  const top = [...byCourse.entries()].sort((a, b) => b[1] - a[1])[0];
  const byDay = new Map(); for (const e of week) byDay.set(dayKey(e.t), (byDay.get(dayKey(e.t)) || 0) + (e.xp || 0));
  const best = [...byDay.entries()].sort((a, b) => b[1] - a[1])[0];
  const lines = [
    ["Days locked in", `${days.size} / 7`],
    ...(hours ? [["Study hours (logged)", `${Math.round(hours * 10) / 10}h`]] : []),
    ["Lessons", count("lessons")], ["Flashcard reviews", count("flashcards")], ["Questions answered", count("questions")],
    ...(papers ? [["Past papers", papers]] : []),
    ...(moods.length ? [["Average day", `${(moods.reduce((a, b) => a + b, 0) / moods.length).toFixed(1)} / 5`]] : []),
    ...(cried ? [["Cries", cried]] : []),
  ];
  return { start, end, keys, lines, xp, days: days.size, top: top ? (courseNames[top[0]] || top[0]) : null, bestDay: best ? { d: best[0], xp: best[1] } : null, hours,
    n: { days: days.size, hours: Math.round(hours * 10) / 10, xp, lessons: count("lessons"), reviews: count("flashcards"), questions: count("questions"), papers } };
}

/** this week against the one before, honestly either way: [{ key, label, now, before, delta, text }] for the numbers
 *  either week has; text reads "+2 days", "+4.5h", "1.5h less", "same" */
/** the week shown and the one to hold it against: a week still going is compared with the same days of the week
 *  before ("so far"), a finished one with the whole week before. { cur, prev, sofar } */
export function weekPair(events = [], logs = {}, { now = Date.now(), weekOffset = 0, courseNames = {} } = {}) {
  const sofar = weekOffset === 0, through = sofar ? ((new Date(now).getDay() + 6) % 7) + 1 : 7;
  return { cur: weekReceipt(events, logs, { now, weekOffset, courseNames }), prev: weekReceipt(events, logs, { now, weekOffset: weekOffset - 1, courseNames, through }), sofar, through };
}
export function compareWeeks(cur, prev) {
  if (!cur?.n || !prev?.n) return [];
  const rows = [["days", "Days locked in", (d) => `${Math.abs(d)} day${Math.abs(d) === 1 ? "" : "s"}`], ["hours", "Study hours", (d) => `${Math.round(Math.abs(d) * 10) / 10}h`],
    ["xp", "XP", (d) => `${Math.abs(d)} XP`], ["lessons", "Lessons", (d) => `${Math.abs(d)}`], ["reviews", "Flashcard reviews", (d) => `${Math.abs(d)}`], ["questions", "Questions", (d) => `${Math.abs(d)}`]];
  return rows.filter(([k]) => cur.n[k] || prev.n[k]).map(([key, label, say]) => {
    const now = cur.n[key], before = prev.n[key], delta = Math.round((now - before) * 10) / 10;
    return { key, label, now, before, delta, text: delta > 0 ? `+${say(delta)}` : delta < 0 ? `${say(delta)} less` : "same" };
  });
}

// ---------- the month in review ----------
/** which month to look back on: the one just finished during the first week of a month, else this one so far */
export function reviewMonth(now = Date.now()) {
  const d = new Date(now), early = d.getDate() <= 7, m = early ? new Date(d.getFullYear(), d.getMonth() - 1, 1) : new Date(d.getFullYear(), d.getMonth(), 1);
  return { year: m.getFullYear(), month: m.getMonth(), done: early, key: `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}` };
}
/** a month's story from its trackers ([{ tracker, values }]) and events: days studied (anything learned, or study
 *  hours logged), the best run of them, hours, lessons, the top subject, and each tracker's days in the month */
export function monthReview(list = [], events = [], { year, month, now = Date.now(), names = {} } = {}) {
  const today = dayKey(now), n = daysIn(year, month), keys = [];
  for (let i = 1; i <= n; i++) { const d = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`; if (d <= today) keys.push(d); }
  const from = new Date(year, month, 1).getTime(), to = new Date(year, month + 1, 1).getTime();
  const inMonth = events.filter((e) => e && e.k !== "game" && e.t >= from && e.t < to && e.t <= now);
  const hoursOf = list.find((x) => x.tracker.id === "hours")?.values || new Map();
  const studied = new Set([...inMonth.filter((e) => e.xp > 0).map((e) => dayKey(e.t)), ...keys.filter((d) => (hoursOf.get(d) || 0) > 0)]);
  let run = 0, bestRun = 0; for (const d of keys) { run = studied.has(d) ? run + 1 : 0; bestRun = Math.max(bestRun, run); }
  const hours = Math.round(keys.reduce((a, d) => a + (hoursOf.get(d) || 0), 0) * 10) / 10;
  const rows = list.map(({ tracker: t, values }) => {
    const on = keys.filter((d) => (values.get(d) || 0) > 0), total = on.reduce((a, d) => a + values.get(d), 0);
    return { tracker: t, dots: on.length, total: Math.round(total * 10) / 10, share: keys.length ? on.length / keys.length : 0 };
  }).filter((r) => r.dots).sort((a, b) => b.dots - a.dots);
  const top = topCourse(inMonth, { names });
  return { year, month, name: new Date(year, month, 1).toLocaleDateString("en-GB", { month: "long" }), days: keys.length, of: n, studied: studied.size, bestRun, hours,
    xp: inMonth.reduce((a, e) => a + (e.xp || 0), 0), lessons: inMonth.filter((e) => TRACKERS.lessons.of(e)).length, top: top?.name || null, rows,
    standout: rows.filter((r) => !r.tracker.sensitive && r.tracker.id !== "hours" && r.tracker.id !== "learning")[0] || null, keys, studiedDays: [...studied].sort() };
}

// ---------- Grade needed on the final ----------
/** the mark needed on the final to finish on `target`, when the final is `weight`% of the whole and the rest stands at
 *  `current`%. { needed, possible, already } (all in %), or null for nonsense inputs */
export function gradeNeeded({ current, target, weight }) {
  const c = Number(current), t = Number(target), w = Number(weight) / 100;
  if (![c, t, w].every(Number.isFinite) || w <= 0 || w > 1 || c < 0 || c > 100 || t < 0 || t > 100) return null;
  const needed = w === 1 ? t : (t - c * (1 - w)) / w, best = c * (1 - w) + 100 * w;
  return { needed: Math.round(needed * 10) / 10, possible: needed <= 100, already: needed <= 0, best: Math.round(best * 10) / 10 };
}

// ---------- Topic grid ----------
/** every started course's lessons as tiles: 2 done, 1 started (opened), 0 not yet. courses as kit/learning/course-states.js gives them */
export function topicTiles(courses = []) {
  return courses.map((c) => {
    const tiles = (c.units || []).flatMap((u) => (u.lessons || []).map((l) => ({ id: l.id, title: l.title || l.id, unit: u.title, s: c.S?.done?.[l.id] ? 2 : c.S?.time?.[l.id] ? 1 : 0 })));
    const done = tiles.filter((x) => x.s === 2).length;
    return { slug: c.slug, name: c.name || c.slug, tiles, done, started: tiles.filter((x) => x.s === 1).length, pct: tiles.length ? done / tiles.length : 0 };
  }).filter((c) => c.tiles.length);
}

// ---------- Subject mastery ----------
/** each course's units as done/total, with its XP and its current run of days, plus "All subjects" first (one row per
 *  course): [{ slug, name, pct, done, started, total, units: [{ title, done, started, total, pct }], xp, run }] */
export function courseMastery(courses = [], events = [], { now = Date.now() } = {}) {
  const list = topicTiles(courses), runOf = (pick) => {
    const days = new Set(events.filter((e) => e && e.k !== "game" && Number.isFinite(e.t) && pick(e)).map((e) => dayKey(e.t)));
    let t = days.has(dayKey(now)) ? now : now - DAY, n = 0; while (days.has(dayKey(t))) { n++; t -= DAY; } return n;
  };
  const xpOf = (pick) => events.reduce((a, e) => a + (e && e.k !== "game" && pick(e) ? e.xp || 0 : 0), 0);
  const per = list.map((c) => {
    const units = [];
    for (const t of c.tiles) { const u = units.at(-1); if (u && u.title === (t.unit || "")) u.tiles.push(t); else units.push({ title: t.unit || "", tiles: [t] }); }
    const pick = (e) => e.course === c.slug;
    return { slug: c.slug, name: c.name, pct: c.pct, done: c.done, started: c.started, total: c.tiles.length, xp: xpOf(pick), run: runOf(pick),
      units: units.map((u) => { const done = u.tiles.filter((x) => x.s === 2).length; return { title: u.title, done, started: u.tiles.filter((x) => x.s === 1).length, total: u.tiles.length, pct: done / u.tiles.length }; }) };
  });
  if (!per.length) return [];
  const sum = (k) => per.reduce((a, c) => a + c[k], 0), total = sum("total");
  const all = { slug: "all", name: "All subjects", pct: total ? sum("done") / total : 0, done: sum("done"), started: sum("started"), total, xp: xpOf((e) => !!e.course), run: runOf((e) => !!e.course),
    units: per.map((c) => ({ title: c.name, done: c.done, started: c.started, total: c.total, pct: c.pct })) };
  return per.length > 1 ? [all, ...per] : per;
}
/** the colours of a mastery card's rows, in turn */
export const ROW_HUES = ["cobalt", "emerald", "amber", "plum", "teal", "coral", "rose", "indigo"];

// ---------- a sample year, to see what a full year looks like ----------
// Made up, and always the same for the same day: a student who studies most weekdays, works hardest in exam season
// (May and June), eases off in August, sleeps, drinks water, works out some days and has a period about every four
// weeks. It is never stored: the year view draws it instead of the learner's own data while the preview is on, says
// so on the page and on every card, and nothing here ever reaches their logs, the feed or a sync.
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// three made-up courses for the Topics tab, each further along than the next
const SAMPLE_COURSES = [
  { slug: "sample-biology", name: "Biology", done: .74, units: ["Cell biology", "Organisation", "Infection and response", "Bioenergetics", "Homeostasis", "Inheritance", "Ecology"] },
  { slug: "sample-chemistry", name: "Chemistry", done: .46, units: ["Atomic structure", "Bonding", "Quantitative chemistry", "Chemical changes", "Energy changes", "Rates of reaction", "Organic chemistry"] },
  { slug: "sample-maths", name: "Maths", done: .28, units: ["Number", "Algebra", "Ratio and proportion", "Geometry", "Probability", "Statistics"] },
];
/** { logs, events, courses } from 1 January to today: logs as the learner's would be, events as engine.js eventsOf
 *  gives them, courses as the course pages keep them (units of lessons, with what's done and started) */
export function sampleYear({ now = Date.now(), seed = 2026 } = {}) {
  const year = new Date(now).getFullYear(), r = rng(seed + year), pick = (xs) => xs[Math.floor(r() * xs.length)];
  const rc = rng(seed * 7 + year), slugs = ["sample-biology", "sample-biology", "sample-chemistry", "sample-chemistry", "sample-maths"];
  const logs = { hours: {}, mood: {}, sleep: {}, water: {}, workout: {}, period: {}, phonefree: {} }, events = [];
  const today = dayKey(now), firstPeriod = 6 + Math.floor(r() * 10);
  for (let t = new Date(year, 0, 1, 12).getTime(); dayKey(t) <= today; t += DAY) {
    const d = dayKey(t), dt = new Date(t), m = dt.getMonth(), weekend = dt.getDay() === 0 || dt.getDay() === 6;
    const season = m === 4 || m === 5 ? 1.25 : m === 7 ? 0.45 : m === 11 ? 0.8 : 1;
    const studied = r() < Math.min(.97, (weekend ? .5 : .78) * season);
    if (studied) {
      logs.hours[d] = Math.min(8, Math.max(.5, Math.round((pick([1, 2, 2, 3, 3, 4, 5, 6]) * season) * 2) / 2));
      if (r() < .85) {
        const at = (h) => new Date(dt.getFullYear(), m, dt.getDate(), h, Math.floor(r() * 60)).getTime();
        for (let i = 0, n = 1 + Math.floor(r() * 3); i < n; i++) events.push({ t: at(16 + i), xp: 10, k: "lesson", id: null, course: slugs[Math.floor(rc() * slugs.length)] });
        for (let i = 0, n = Math.floor(r() * 28); i < n; i++) events.push({ t: at(19), xp: 1, k: "review", id: null, course: null });
        for (let i = 0, n = Math.floor(r() * 14); i < n; i++) events.push({ t: at(20), xp: 2, k: "check", id: null, course: null });
      }
      if (r() < .5) logs.phonefree[d] = 1;
    }
    if (r() < .74) logs.mood[d] = Math.max(1, Math.min(5, Math.round((studied ? 3.4 : 3) + (r() - .5) * 2.6)));
    if (r() < .66) logs.sleep[d] = pick([6, 7, 7, 8, 8, 8, 9]) - (season > 1 && r() < .3 ? 1 : 0);
    if (r() < .7) logs.water[d] = pick([4, 4, 6, 6, 8]);
    if (r() < (weekend ? .5 : .38)) logs.workout[d] = 1;
    const cycle = (Math.round((t - new Date(year, 0, firstPeriod, 12).getTime()) / DAY) % 28 + 28) % 28;
    if (cycle < 5) logs.period[d] = [2, 3, 2, 1, 1][cycle];
  }
  // the further into the year, the further along; units fill in order, with a couple of lessons started past the edge
  const along = Math.min(1, (Date.parse(today) - new Date(year, 0, 1).getTime()) / (DAY * 340));
  const courses = SAMPLE_COURSES.map((c) => {
    const units = c.units.map((title, u) => ({ title, lessons: Array.from({ length: 4 + ((u * 3 + c.name.length) % 3) }, (_, i) => ({ id: `${c.slug}-${u}-${i}`, title: `${title} ${i + 1}` })) }));
    const ids = units.flatMap((u) => u.lessons.map((l) => l.id)), n = Math.round(ids.length * c.done * along), S = { done: {}, time: {} };
    ids.forEach((id, i) => { if (i < n) S.done[id] = 1; else if (i < n + 2) S.time[id] = 60; });
    return { slug: c.slug, name: c.name, units, S };
  });
  return { logs, events, courses };
}
