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
import { dayKey } from "./engine.js";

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
  mood: { id: "mood", name: "Rate my day", icon: "star", kind: "logged", scale: "mood",
    options: [[1, "Awful"], [2, "Bad"], [3, "Okay"], [4, "Good"], [5, "Great"]],
    levels: [{ min: 1, label: "Awful" }, { min: 2, label: "Bad" }, { min: 3, label: "Okay" }, { min: 4, label: "Good" }, { min: 5, label: "Great" }] },
  sleep: { id: "sleep", name: "Sleep", icon: "moon", kind: "logged", unit: "hour", dayWord: "night",
    options: [[5, "<6h"], [6, "6h"], [7, "7h"], [8, "8h"], [9, "9h+"]],
    levels: [{ min: 1, label: "Under 6h" }, { min: 6, label: "6h" }, { min: 7, label: "7h" }, { min: 8, label: "8h+" }] },
  phonefree: { id: "phonefree", name: "Phone-free study", icon: "lock", kind: "logged", options: [[1, "Yes"]], levels: [{ min: 1, label: "Done" }] },
  cry: { id: "cry", name: "Did I cry today?", icon: "drop", kind: "logged", options: [[1, "Yes"]], levels: [{ min: 1, label: "Cried" }] },
  mock: { id: "mock", name: "Past papers", icon: "pencil", kind: "logged", unit: "paper",
    options: [[1, "1"], [2, "2"], [3, "3+"]], levels: [{ min: 1, label: "1 paper" }, { min: 2, label: "2 papers" }, { min: 3, label: "3+" }] },
};
// what a new learner sees first, and what can be added
export const DEFAULT_STACK = ["learning", "hours", "mood", "flashcards"];
export const DEFAULT_FOCUS = "hours";

// Card styles. Each has one tonal ramp, lowest level first, so a card reads as one colour family rather than a rainbow:
// a day's level picks its tone (colourOf). `accent` is the ramp's strong tone (big numbers, topics done), `track` the
// soft rail the days sit on, `line` the hairlines.
export const THEMES = {
  gradify: { name: "Gradify", dark: true, bg: "#08080c", card: "#111117", ink: "#f5f5f7", mute: "#8d8d99", line: "rgba(255,255,255,.08)", track: "#17171f",
    ramp: ["#2a2870", "#3a36a8", "#544ee6", "#7c77ff", "#b9b6ff"], accent: "#7c77ff" },
  paper: { name: "Paper", bg: "#f3f1ec", card: "#fffefb", ink: "#1d1b18", mute: "#7a746c", line: "rgba(29,27,24,.08)", track: "#f3f0ea",
    ramp: ["#dcdaf7", "#b7b3f1", "#8d87ea", "#5f58dc", "#3c34c4"], accent: "#5f58dc" },
  matcha: { name: "Matcha", bg: "#eef2ea", card: "#ffffff", ink: "#1d2a1a", mute: "#6b7c66", line: "rgba(29,42,26,.08)", track: "#f0f4ec",
    ramp: ["#d4ead0", "#a8d6a0", "#72ba6e", "#3f9a4e", "#21723a"], accent: "#3f9a4e" },
  berry: { name: "Berry", bg: "#f6eef2", card: "#fffbfd", ink: "#2a1621", mute: "#8b6a7b", line: "rgba(42,22,33,.08)", track: "#f8eff3",
    ramp: ["#f2d6e3", "#e8aac5", "#da7aa3", "#c44d80", "#9c2f60"], accent: "#c44d80" },
};
export const DEFAULT_THEME = "gradify";
export const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
export const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const daysIn = (y, m) => new Date(y, m + 1, 0).getDate();

/** one tracker's value per day: Map(dayKey → value) from events (auto) or the learner's logs (logged) */
export function dayValues(tracker, events = [], logs = {}) {
  const out = new Map();
  if (tracker.kind === "auto") {
    for (const e of events) {
      if (!e || !Number.isFinite(e.t)) continue;
      const v = tracker.of(e); if (v) { const d = dayKey(e.t); out.set(d, (out.get(d) || 0) + v); }
    }
  } else for (const [d, v] of Object.entries(logs[tracker.id] || {})) if (Number(v) > 0) out.set(d, Number(v));
  return out;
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

/** the numbers above the grid: dots (days with anything), total, best streak, the year's share of days so far */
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

/** the years that have something in them, plus this one, newest first */
export function yearsWith(valueMaps = [], now = Date.now()) {
  const ys = new Set([new Date(now).getFullYear()]);
  for (const m of valueMaps) for (const d of m.keys()) ys.add(Number(d.slice(0, 4)));
  return [...ys].filter((y) => y > 2000).sort((a, b) => b - a);
}

/** set or clear a logged value (returns a new logs object) */
export function setLog(logs, trackerId, d, v) {
  const t = { ...(logs[trackerId] || {}) };
  if (v == null || !(v > 0) || t[d] === v) delete t[d]; else t[d] = v;
  return { ...logs, [trackerId]: t };
}

// ---------- the weekly Lock-In Receipt ----------
/** this week (Monday to Sunday) as receipt lines, from events and logs; weekOffset -1 is last week */
export function weekReceipt(events = [], logs = {}, { now = Date.now(), weekOffset = 0, courseNames = {} } = {}) {
  const d0 = new Date(now); d0.setHours(0, 0, 0, 0); d0.setDate(d0.getDate() - ((d0.getDay() + 6) % 7) + 7 * weekOffset);
  const start = d0.getTime(), end = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + 7).getTime();
  const week = events.filter((e) => e && e.t >= start && e.t < end && e.k !== "game");
  const count = (id) => week.reduce((a, e) => a + (TRACKERS[id].of(e) ? 1 : 0), 0);
  const keys = Array.from({ length: 7 }, (_, i) => dayKey(new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i, 12).getTime()));
  const hours = keys.reduce((a, k) => a + (Number(logs.hours?.[k]) || 0), 0);
  const moods = keys.map((k) => Number(logs.mood?.[k]) || 0).filter(Boolean);
  const cried = keys.filter((k) => logs.cry?.[k]).length, papers = keys.reduce((a, k) => a + (Number(logs.mock?.[k]) || 0), 0);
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
  return { start, end, keys, lines, xp, days: days.size, top: top ? (courseNames[top[0]] || top[0]) : null, bestDay: best ? { d: best[0], xp: best[1] } : null, hours };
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
