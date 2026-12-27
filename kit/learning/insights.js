// Insights, rank and study preferences: pure functions over the activity, review and plan-block rows the app already keeps.
// Nothing here ever goes down: a rank and a level only rise, and a quiet week removes nothing. Tested in Node (tests/insights.test.mjs).
const DAY = 864e5, q = (n) => String(n).padStart(2, "0");
export const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${q(d.getMonth() + 1)}-${q(d.getDate())}`; };
export const RANGES = [["7D", 7], ["30D", 30], ["90D", 90]];
/** the last n days ending today, oldest first */
export const lastDays = (n, now = Date.now()) => Array.from({ length: n }, (_, i) => dayKey(now - (n - 1 - i) * DAY));

/** XP per day */
export function xpSeries(acts = [], n = 7, now = Date.now()) {
  const days = lastDays(n, now), by = Object.fromEntries(days.map((d) => [d, 0]));
  for (const a of acts) { const k = dayKey(Date.parse(a.at || a.created_at)); if (k in by) by[k] += Number(a.xp) || 0; }
  const pts = days.map((day) => ({ day, xp: by[day] })), total = pts.reduce((s, p) => s + p.xp, 0);
  return { pts, total, avg: Math.round(total / n), max: Math.max(1, ...pts.map((p) => p.xp)) };
}
/** plan blocks done per day, as a percentage; a day with nothing planned has no bar (null), never a zero */
export function completionSeries(blocks = [], n = 7, now = Date.now()) {
  const days = lastDays(n, now), by = Object.fromEntries(days.map((d) => [d, { t: 0, d: 0 }]));
  for (const b of blocks) if (b.day in by) { by[b.day].t++; if (b.done) by[b.day].d++; }
  const pts = days.map((day) => ({ day, pct: by[day].t ? Math.round((by[day].d / by[day].t) * 100) : null }));
  const t = days.reduce((s, d) => s + by[d].t, 0), d = days.reduce((s, x) => s + by[x].d, 0);
  return { pts, pct: t ? Math.round((d / t) * 100) : null, planned: t, done: d };
}

export const RANKS = [
  { name: "Newcomer", at: 0, line: "Every expert started with one card." },
  { name: "Explorer", at: 300, line: "You're finding your way around." },
  { name: "Pioneer", at: 1000, line: "Breaking ground on your subjects." },
  { name: "Scholar", at: 2500, line: "Steady, careful, getting somewhere." },
  { name: "Master", at: 6000, line: "Deep knowledge, built a little at a time." },
];
export function rankOf(xp = 0) {
  const x = Math.max(0, Number(xp) || 0); let i = 0; while (i + 1 < RANKS.length && x >= RANKS[i + 1].at) i++;
  const r = RANKS[i], next = RANKS[i + 1] || null;
  return { ...r, index: i, next, xp: x, into: x - r.at, span: next ? next.at - r.at : 0, share: next ? (x - r.at) / (next.at - r.at) : 1 };
}
export const LEVEL_XP = 500;
/** a skill's level from its XP: LVL 1 at 0, a new level every 500 XP */
export const levelOf = (xp = 0) => { const x = Math.max(0, Number(xp) || 0); return { lvl: Math.floor(x / LEVEL_XP) + 1, into: x % LEVEL_XP, share: (x % LEVEL_XP) / LEVEL_XP }; };
/** skills = the topics (or deck titles) you have reviewed, 10 XP a review, biggest first */
export function skillsOf(reviews = [], cards = [], docs = []) {
  const card = new Map(cards.map((c) => [c.id, c])), title = new Map(docs.map((d) => [d.id, d.title])), by = new Map();
  for (const r of reviews) { const c = card.get(r.card_id); const name = (c?.topic || title.get(c?.document_id) || "").trim(); if (name) by.set(name, (by.get(name) || 0) + 10); }
  return [...by].map(([name, xp]) => ({ name, xp, ...levelOf(xp) })).sort((a, b) => b.xp - a.xp);
}

export const GOAL_STEPS = Array.from({ length: 24 }, (_, i) => (i + 1) * 15);   // 15 minutes to 6 hours
export const hm = (m) => `${Math.floor(m / 60) ? `${Math.floor(m / 60)}h ` : ""}${m % 60 ? `${m % 60}m` : ""}`.trim() || "0m";
export const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
export function cleanPrefs(raw = {}) {
  const mins = GOAL_STEPS.includes(Number(raw.mins)) ? Number(raw.mins) : 45;
  const days = Array.isArray(raw.days) ? [...new Set(raw.days.map(Number).filter((d) => d >= 0 && d <= 6))].sort() : [0, 1, 2, 3, 4];
  return { mins, days };
}
/** is this date one of the learner's study days? (Monday = 0) */
export const isStudyDay = (prefs, d = new Date()) => prefs.days.includes((new Date(d).getDay() + 6) % 7);
