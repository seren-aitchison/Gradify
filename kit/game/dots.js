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
// its colour. A "mood" tracker uses the red-to-green scale instead of the theme's ramp.
import { dayKey } from "./engine.js";

const PRACTICE = ["check", "problem", "quiz", "practice", "mock", "write"];
const lifeId = (e, ids) => e.k === "life" && ids.includes(e.id);

// levels are given lowest first; `min` is the smallest value that reaches that level
export const TRACKERS = {
  learning: { id: "learning", name: "Learning", emoji: "✨", kind: "auto", unit: "XP",
    of: (e) => (e.k !== "game" ? e.xp || 0 : 0),
    levels: [{ min: 1, label: "A little" }, { min: 20, label: "20+ XP" }, { min: 50, label: "50+ XP" }, { min: 100, label: "100+ XP" }] },
  flashcards: { id: "flashcards", name: "Flashcards", emoji: "🃏", kind: "auto", unit: "review",
    of: (e) => (e.k === "review" || lifeId(e, ["review", "session"]) ? 1 : 0),
    levels: [{ min: 1, label: "1–4" }, { min: 5, label: "5–14" }, { min: 15, label: "15–29" }, { min: 30, label: "30+" }] },
  questions: { id: "questions", name: "Questions answered", emoji: "✅", kind: "auto", unit: "answer",
    of: (e) => (PRACTICE.includes(e.k) || lifeId(e, ["quiz"]) ? 1 : 0),
    levels: [{ min: 1, label: "1–4" }, { min: 5, label: "5–9" }, { min: 10, label: "10–19" }, { min: 20, label: "20+" }] },
  lessons: { id: "lessons", name: "Lessons", emoji: "📚", kind: "auto", unit: "lesson",
    of: (e) => (e.k === "lesson" || lifeId(e, ["lesson"]) ? 1 : 0),
    levels: [{ min: 1, label: "1" }, { min: 2, label: "2" }, { min: 3, label: "3–4" }, { min: 5, label: "5+" }] },
  hours: { id: "hours", name: "Study hours", emoji: "📖", kind: "logged", unit: "hour",
    options: [[0.5, "½h"], [1, "1h"], [2, "2h"], [3, "3h"], [4, "4h"], [5, "5h"], [6, "6h"], [7, "7h"], [8, "8h+"]],
    levels: [{ min: 0.1, label: "Under 2h" }, { min: 2, label: "2–4h" }, { min: 5, label: "5–7h" }, { min: 8, label: "8+ hours" }] },
  mood: { id: "mood", name: "Rate my day", emoji: "⭐", kind: "logged", scale: "mood",
    options: [[1, "Awful"], [2, "Bad"], [3, "Okay"], [4, "Good"], [5, "Great"]],
    levels: [{ min: 1, label: "Awful" }, { min: 2, label: "Bad" }, { min: 3, label: "Okay" }, { min: 4, label: "Good" }, { min: 5, label: "Great" }] },
  sleep: { id: "sleep", name: "Sleep", emoji: "🌙", kind: "logged", unit: "hour",
    options: [[5, "<6h"], [6, "6h"], [7, "7h"], [8, "8h"], [9, "9h+"]],
    levels: [{ min: 1, label: "Under 6h" }, { min: 6, label: "6h" }, { min: 7, label: "7h" }, { min: 8, label: "8h+" }] },
  phonefree: { id: "phonefree", name: "Phone-free study", emoji: "📵", kind: "logged", options: [[1, "Yes"]], levels: [{ min: 1, label: "Done" }] },
  cry: { id: "cry", name: "Did I cry today?", emoji: "😭", kind: "logged", options: [[1, "Yes"]], levels: [{ min: 1, label: "Cried" }] },
  mock: { id: "mock", name: "Past papers", emoji: "📝", kind: "logged", unit: "paper",
    options: [[1, "1"], [2, "2"], [3, "3+"]], levels: [{ min: 1, label: "1 paper" }, { min: 2, label: "2 papers" }, { min: 3, label: "3+" }] },
};
// what a new learner sees first, and what can be added
export const DEFAULT_STACK = ["learning", "hours", "mood", "flashcards"];
export const DEFAULT_FOCUS = "hours";

// Colour themes. `ramp` colours levels 1…4 (a tracker with fewer levels takes the top of it); `mood` is the 1–5 scale.
export const THEMES = {
  berry: { name: "Berry", bg: "#fbf1f5", card: "#fffafc", ink: "#2a1621", mute: "#8b6a7b", empty: "#f0e3ea", future: "#f7eef2",
    ramp: ["#cdb8ef", "#f3b3cb", "#e7799f", "#d6537f"], mood: ["#e9677a", "#f4a28c", "#f6dd8a", "#b8dfa6", "#6fbf6e"] },
  matcha: { name: "Matcha", bg: "#f3f7ef", card: "#ffffff", ink: "#1d2a1a", mute: "#6b7c66", empty: "#e5ece0", future: "#eef3ea",
    ramp: ["#d5ecc6", "#a9d98e", "#78c062", "#4c9a47"], mood: ["#e9677a", "#f4a28c", "#f6dd8a", "#b8dfa6", "#6fbf6e"] },
  midnight: { name: "Midnight", bg: "#0a0a12", card: "#14141f", ink: "#f3f3f8", mute: "#9c9cb4", empty: "#22222f", future: "#181824",
    ramp: ["#33407a", "#4b5bd1", "#7c83ff", "#c2c5ff"], mood: ["#d94a63", "#e5845f", "#e8c95a", "#7fca7a", "#3fae6b"] },
  pastel: { name: "Pastel", bg: "#f6f6fb", card: "#ffffff", ink: "#1c1c2b", mute: "#6d6d84", empty: "#ebebf2", future: "#f2f2f8",
    ramp: ["#bfe0ff", "#c9b8ff", "#ffbfdc", "#ffd77a"], mood: ["#ff8a9a", "#ffb38a", "#ffe08a", "#b9e6a6", "#7fd6a0"] },
};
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

/** the colour of a level in a theme (null for empty) */
export function colourOf(tracker, lvl, theme) {
  if (!lvl) return null;
  if (tracker.scale === "mood") return theme.mood[Math.min(theme.mood.length, lvl) - 1];
  const n = tracker.levels.length, ramp = theme.ramp;
  return ramp[Math.min(ramp.length - 1, ramp.length - n + lvl - 1)];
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
