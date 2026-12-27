// Delight and wellbeing rituals (strategy minutes §25, §26; docs/STRATEGY-BUILD-PLAN.md "the Studio and delight").
// What batches 4 and 6 already built is not here: the Morning Door, Restart, 10-second win, Wind Down, Quiet Mode and Reset
// (kit/app/daily-views.js, kit/intel/daily.js), the Weather Report, Alter Ego, companion and Study Soundscape
// (kit/cards/wellbeing/), Seasons (kit/wallet/seasons.js) and the Week in Review numbers (kit/wallet/evidence.js).
// This file adds the rest that needs no camera, microphone or server:
//   First Minute   a skippable two-second opening, a line that changes daily
//   Mirror         one line at the end of the day, typed
//   One-Thing      a one-sentence intention on the primary card; clears at the end of the day unless pinned
//   One Win        the most meaningful thing today, not the biggest
//   Wildcard       one optional surprise a week, chosen from your own data
//   Daily Puzzle   unscored, from your own cards or tasks
//   Remix Puzzle   a weekly question about your own habits and cards, answered with a one-line insight
//   The Story      a few plain sentences about the week, every one of them from a number
//   Forest         every session you finish is a tree; nothing ever dies
//   Brain Dump     lines to tasks
//   Celebrations   short, skippable, once per milestone
// Pure: no DOM, no storage. Nothing here makes a streak, a loss or a guilt line (tests/studio.test.mjs checks the words).
const DAY = 864e5;
export const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const dayNo = (t) => { const x = new Date(t); return Math.floor(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / DAY); };
const clean = (s, n) => String(s ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

// ---------- First Minute ----------
export const FIRST_LINES = ["You're here. That's the hard part.", "One thing today. That's all.", "The bed is made. The day is yours."];
/** The opening for today, or null once it has been seen today. A doorway, not a streak: seeing it or skipping it costs nothing. */
export function firstMinute({ now = Date.now(), seen = null } = {}) {
  if (seen === key(now)) return null;
  return { day: key(now), line: FIRST_LINES[dayNo(now) % FIRST_LINES.length], ms: 2000 };
}

// ---------- Mirror ----------
export const MIRROR_PROMPT = "One thing that stood out today:";
/** One line a day, replacing the day's earlier one; the last 120 days are kept. No category, no follow-up. */
export function mirrorSave(list = [], text, now = Date.now()) {
  const t = clean(text, 280), day = key(now), rest = list.filter((m) => m.day !== day);
  return t ? [...rest, { day, text: t }].slice(-120) : rest;
}
export const mirrorToday = (list = [], now = Date.now()) => list.find((m) => m.day === key(now))?.text || "";

// ---------- One-Thing intention ----------
/** state: { text, day, pinned }. It shows today, and tomorrow only if pinned. */
export function setIntention(text, { now = Date.now(), pinned = false } = {}) { const t = clean(text, 140); return t ? { text: t, day: key(now), pinned: Boolean(pinned) } : null; }
export const intentionNow = (st, now = Date.now()) => (st?.text && (st.pinned || st.day === key(now)) ? st.text : null);

// ---------- One Win ----------
/**
 * The most meaningful thing today, in this order: coming back after a gap, finishing a pack, showing up on a heavy day,
 * resting when it was needed, then simply doing the thing. Nothing done and nothing rested: no win, and no line about it.
 * @param {{ returned?: boolean, packs?: number, sessions?: number, heavy?: boolean, rested?: boolean, habits?: number }} f
 */
export function oneWin(f = {}) {
  if (f.returned && (f.sessions || f.habits)) return { id: "returned", line: "You came back after a break. That's the win." };
  if (f.packs) return { id: "pack", line: "You finished a pack. That's the win." };
  if (f.heavy && f.sessions) return { id: "heavy", line: "You came back after a hard day." };
  if (f.rested) return { id: "rested", line: "You rested when you needed to. That counts." };
  if (f.sessions) return { id: "showed", line: "You did the thing you came to do." };
  if (f.habits) return { id: "small", line: "You did the small things. That's how it starts." };
  return null;
}

// ---------- Wildcard ----------
export const WILDCARDS = {
  rest: { id: "rest", line: "Skip today and do something you enjoy. The plan will adjust.", cta: "Fine by me", href: null },
  walk: { id: "walk", line: "Go for a walk and think about one thing you learned this week. No drill.", cta: "Maybe later", href: null },
  puzzle: { id: "puzzle", line: "A 5-minute puzzle, just for fun. Nothing is scored.", cta: "Try it", href: "#/rituals" },
  easy: { id: "easy", line: "Do your easiest set of cards first today, just to see how it feels.", cta: "Start small", href: "#/study/min:5" },
};
/** One optional surprise a week, from the learner's own load: rest after a long run, a puzzle when there's room, a walk otherwise. */
export function wildcard({ now = Date.now(), load = {}, due = 0, state = null } = {}) {
  const week = `${new Date(now).getFullYear()}-w${Math.floor(dayNo(now) / 7)}`;
  if (state?.week === week) return { week, ...WILDCARDS[state.id], done: Boolean(state.done) };
  const heavy = (load.lateNights || 0) >= 2 || load.longDay || (load.streakDays || 0) >= 5;
  const id = heavy ? "rest" : due > 30 ? "easy" : ["puzzle", "walk"][hash(week) % 2];
  return { week, ...WILDCARDS[id], done: false };
}

// ---------- Daily Puzzle ----------
const shuffle = (xs, seed) => xs.map((x, i) => [hash(`${seed}:${i}`), x]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
/**
 * Unscored and short: match an answer to one of your own cards, or say which task is due first. Nothing earns or loses anything.
 * @param {{ cards?: {front: string, back: string}[], tasks?: {id: string, title: string, due: string}[], now?: number }} o
 */
export function dailyPuzzle({ cards = [], tasks = [], now = Date.now() } = {}) {
  const day = key(now), seed = day;
  const usable = cards.filter((c) => c.front && c.back && String(c.back).length <= 90 && String(c.front).length <= 140);
  const dated = tasks.filter((t) => t.due).sort((a, b) => a.due.localeCompare(b.due));
  const useTasks = dated.length >= 2 && (dayNo(now) % 2 === 1 || usable.length < 3);
  if (useTasks) {
    const three = dated.slice(0, 6); const opts = shuffle(three.slice(0, Math.min(3, three.length)), seed);
    return { id: `tasks:${day}`, kind: "tasks", question: "Which of these is due first?", options: opts.map((t) => ({ id: t.id, label: clean(t.title, 80) })), answer: dated.find((t) => opts.some((o) => o.id === t.id)).id, insight: "Soonest first. That's all the plan needs." };
  }
  if (usable.length < 3) return null;
  const pickIdx = hash(seed) % usable.length, target = usable[pickIdx];
  const others = shuffle(usable.filter((c, i) => i !== pickIdx && c.back !== target.back), seed).slice(0, 2);
  if (others.length < 2) return null;
  const opts = shuffle([target, ...others], `${seed}x`);
  return { id: `cards:${day}`, kind: "cards", question: clean(target.front, 140), options: opts.map((c, i) => ({ id: String(i), label: clean(c.back, 90), correct: c === target })), answer: String(opts.indexOf(target)), insight: "From your own notes." };
}

// ---------- Remix Puzzle ----------
/**
 * A weekly question built from your own data, answered with a one-line insight. A playful mirror, not a test:
 * which small habit got ticked least this week, or which card you opened least.
 * @param {{ habits?: { id, label }[], done?: Record<string, string[]>, cards?: { id, name }[], lastUsed?: Record<string, number|string>, now?: number }} o
 */
export function remixPuzzle({ habits = [], done = {}, cards = [], lastUsed = {}, now = Date.now() } = {}) {
  const week = `w${Math.floor(dayNo(now) / 7)}`, days = Array.from({ length: 7 }, (_, i) => key(now - (i + 1) * DAY));
  const out = [];
  if (habits.length >= 3) {
    const rows = habits.map((h) => ({ ...h, ticks: days.filter((d) => (done[d] || []).includes(h.id)).length }));
    const lo = Math.min(...rows.map((r) => r.ticks)), hi = Math.max(...rows.map((r) => r.ticks));
    const least = rows.filter((r) => r.ticks === lo);
    if (hi > lo && least.length === 1) out.push({ id: `habit:${week}`, question: "Which small habit did you tick least this week?", options: rows.slice(0, 4).map((r) => ({ id: r.id, label: r.label })), answer: least[0].id,
      insight: `You skipped "${least[0].label}" ${7 - lo} ${7 - lo === 1 ? "time" : "times"}. That's the one to watch.` });
  }
  if (cards.length >= 3) {
    const ts = cards.map((c) => ({ ...c, t: typeof lastUsed[c.id] === "number" ? lastUsed[c.id] : Date.parse(lastUsed[c.id] || "") || 0 })).sort((a, b) => a.t - b.t);
    if (ts[0].t !== ts[1].t) out.push({ id: `card:${week}`, question: "Which card did you open least this week?", options: ts.slice(0, 3).map((c) => ({ id: c.id, label: c.name })), answer: ts[0].id,
      insight: ts[0].t ? `${ts[0].name} was the quiet one: last opened ${Math.max(1, Math.round((now - ts[0].t) / DAY))} days ago.` : `${ts[0].name} hasn't been opened yet. No rush.` });
  }
  if (!out.length) return null;
  const q = out[hash(week) % out.length];
  return { ...q, options: shuffle(q.options, q.id) };
}

// ---------- The Story ----------
const DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const pc = (v) => `${Math.round(v * 100)}%`;
/**
 * Three or four plain sentences about the week, each from a number the app really has. Nothing is invented: a week with
 * nothing in it says so, kindly. `review` is kit/wallet/evidence.js weekReview(); `weather` is wellbeing.weather.
 */
export function weeklyStory({ review = null, weather = [], now = Date.now() } = {}) {
  const r = review, out = [];
  if (!r || !r.answers) return ["A quiet week. Your wallet has everything from before, and nothing is waiting for you."];
  out.push(`This week you answered ${r.answers} ${r.answers === 1 ? "card" : "cards"} on ${r.days} ${r.days === 1 ? "day" : "days"}.`);
  if (r.accuracy != null && r.before?.accuracy != null && r.before.answers >= 5) {
    const d = Math.round((r.accuracy - r.before.accuracy) * 100);
    out.push(d === 0 ? `Accuracy held at ${pc(r.accuracy)}, the same as last week.` : `Accuracy was ${pc(r.accuracy)}, ${d > 0 ? "up" : "down"} ${Math.abs(d)} ${Math.abs(d) === 1 ? "point" : "points"} on last week.`);
  } else if (r.accuracy != null) out.push(`Accuracy was ${pc(r.accuracy)}.`);
  const from = r.from || now - 6 * DAY, mine = weather.filter((w) => Date.parse(`${w.day}T12:00`) >= from - DAY / 2 && Date.parse(`${w.day}T12:00`) <= now).sort((a, b) => a.day.localeCompare(b.day));
  if (mine.length >= 2 && mine[0].word !== mine.at(-1).word) out.push(`The weather in your head was "${mine[0].word}" on ${DOW[new Date(`${mine[0].day}T12:00`).getDay()]} and "${mine.at(-1).word}" on ${DOW[new Date(`${mine.at(-1).day}T12:00`).getDay()]}.`);
  else if (mine.length) out.push(`The weather in your head was mostly "${mine[0].word}".`);
  const m = r.morning, l = r.later;
  if (m?.n >= 5 && l?.n >= 5 && m.accuracy != null && l.accuracy != null && Math.abs(m.accuracy - l.accuracy) >= 0.08) out.push(m.accuracy > l.accuracy ? "You were sharper before lunch." : "You were sharper after lunch.");
  return out.slice(0, 4);
}

// ---------- Forest ----------
/**
 * Every finished session is a tree, planted on the day it ended, kept for good. A session you left halfway is not counted and
 * not mourned: it simply isn't in the forest yet. Nothing here ever shrinks.
 * @param {{ kind?: string, at?: string, created_at?: string, detail?: object }[]} acts
 */
export function forestFrom(acts = [], { max = 120 } = {}) {
  const trees = acts.filter((a) => a.kind === "session" && !a.detail?.practice && ((a.detail?.cards || 0) > 0 || (a.detail?.steps || 0) > 0))
    .map((a) => { const t = Date.parse(a.at || a.created_at); const n = (a.detail?.cards || 0) + (a.detail?.steps || 0) * 3; return { t, size: n >= 40 ? 3 : n >= 15 ? 2 : 1, hue: hash(String(t)) % 3 }; })
    .filter((x) => x.t).sort((a, b) => a.t - b.t);
  return { total: trees.length, trees: trees.slice(-max) };
}

// ---------- Brain Dump ----------
/** A blank space, then: save as a note, turn into tasks, or delete. This is the "into tasks" split: one line, one task. */
export function dumpLines(text, { max = 12 } = {}) {
  return String(text || "").split(/\r?\n/).map((l) => clean(l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, ""), 120)).filter((l) => l.length >= 2).slice(0, max);
}

// ---------- Micro-celebrations ----------
export const CELEBRATIONS = {
  season_complete: { id: "season_complete", title: "Season complete", icon: "trophy", line: "That season is done. Look at what it left in your wallet.", ms: 2500 },
  personal_best: { id: "personal_best", title: "A personal best", icon: "star", line: "A personal best. Yours, compared with you.", ms: 2500 },
  comeback: { id: "comeback", title: "Welcome back", icon: "sparkles", line: "Welcome back. The companion's awake.", ms: 2000 },
};
/** A celebration once per milestone, never repeated (`seen` holds "kind:ref" strings), skippable, 2 to 3 seconds. */
export function celebration(kind, ref, seen = []) {
  const c = CELEBRATIONS[kind], k = `${kind}:${ref}`;
  return c && !seen.includes(k) ? { ...c, mark: k } : null;
}
