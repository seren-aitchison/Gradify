// The Starter Board (strategy minutes §26, "zero-thought habits"; docs/STRATEGY-BUILD-PLAN.md batch 6). Pure: no DOM,
// no storage. Pre-loaded and pre-toggled on: the learner turns off what they hate and adds their own later. XP for
// small things, in the voice of the friend who's also a mess but is trying. Never guilt, never a chain to break.
// State lives in profiles.learner.habits: { off: [ids], own: [{ id, label, xp, added }], done: { "YYYY-MM-DD": [ids] },
//   dismissed: [suggestion ids], accepted: [suggestion ids], started: "YYYY-MM-DD", seen: { [line id]: day } }
const DAY = 864e5;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };

export const HEADER = "The bare minimum. No judgement. You're doing great.";
export const EMPTY = "You don't have to think of anything. I already did. Scroll down and turn off the ones you hate.";
export const STARTER = [
  { id: "bed", label: "Made your bed", xp: 5, line: "+5 XP. The bed is made. The day is yours." },
  { id: "teeth_am", label: "Brushed teeth (morning)", xp: 5, line: "+5 XP. Minty. Civilised." },
  { id: "teeth_pm", label: "Brushed teeth (night)", xp: 5, line: "+5 XP. Future you's dentist says thanks." },
  { id: "water", label: "Drank a glass of water", xp: 3, line: "+3 XP. Hydration: achieved." },
  { id: "food", label: "Ate something that wasn't just caffeine", xp: 5, line: "+5 XP. Actual food. Look at you." },
  { id: "outside", label: "Went outside for 2 minutes", xp: 5, line: "+5 XP. The sky is still there. Good to check." },
  { id: "text", label: "Texted someone back", xp: 5, line: "+5 XP. One less unread. They'll be thrilled." },
  { id: "tidy", label: "Put one thing away", xp: 3, line: "+3 XP. One thing. That's how rooms get tidy." },
  { id: "breath", label: "Took a breath before opening social media", xp: 3, line: "+3 XP. One breath. Very zen of you." },
  { id: "bed_time", label: "Went to bed before midnight", xp: 10, line: "+10 XP. Sleep: the original study hack." },
];
// on an Alter Ego day (kit/cards/wellbeing), only the barest minimum is on the board
export const BARE = ["bed", "water", "outside"];
const BED_LINES = ["+5 XP. The bed is made. The day is yours.", "+5 XP. You absolute legend. That's literally the foundation of civilisation."];
// suggestions the board can make after its first week (one tap to add, one to dismiss for good)
export const SUGGESTIONS = {
  screens: { id: "screens", label: "Screens off by 11", xp: 5, ask: (n) => `You studied until 11pm ${n} times this week. Want to add 'screens off by 11'? One tap.` },
  sunday: { id: "sunday", label: "5-minute Sunday reset", xp: 5, ask: () => "You haven't opened the app on Sundays. Want a '5-minute Sunday reset'? Or should I stop suggesting it?" },
};
export const MAX_NEW_OWN = 2;   // own habits added in a week, before the friendly "let's start with two"

/** The board for a day: each habit with whether it's on and done today. */
export function board(state = {}, { day = key(Date.now()), alter = false } = {}) {
  const off = new Set(state.off || []), done = new Set(state.done?.[day] || []);
  const all = [...STARTER, ...(state.own || []).map((h) => ({ ...h, own: true }))];
  return all.filter((h) => !alter || BARE.includes(h.id))
    .map((h) => ({ id: h.id, label: h.label, xp: h.xp, own: Boolean(h.own), on: !off.has(h.id), done: done.has(h.id) }));
}

/**
 * Tick (or untick) a habit for a day. XP only the first time a habit is done on a day (unticking never takes XP back:
 * nobody needs a penalty for a mis-tap).
 * @returns {{ state, xp: number, line: string|null }}
 */
export function tick(state = {}, id, { day = key(Date.now()), awarded = [] } = {}) {
  const h = [...STARTER, ...(state.own || [])].find((x) => x.id === id);
  if (!h) return { state, xp: 0, line: null };
  const list = new Set(state.done?.[day] || []), was = list.has(id);
  if (was) list.delete(id); else list.add(id);
  const done = { ...(state.done || {}), [day]: [...list] };
  // keep 60 days: enough for a week's suggestions and the Week in Review
  for (const d of Object.keys(done)) if (Date.parse(`${d}T12:00`) < Date.parse(`${day}T12:00`) - 60 * DAY) delete done[d];
  const first = !was && !awarded.includes(`${day}:${id}`);
  const line = was ? null : id === "bed" ? BED_LINES[Number(day.slice(-1)) % 2] : h.line || `+${h.xp} XP. Done.`;
  return { state: { ...state, done, started: state.started || day }, xp: first ? h.xp : 0, line };
}

export const toggle = (state = {}, id) => { const off = new Set(state.off || []); if (off.has(id)) off.delete(id); else off.add(id); return { ...state, off: [...off] }; };

/** Add an own habit. After two this week: "Okay, ambitious. Let's start with two." and nothing added. */
export function addOwn(state = {}, label, { now = Date.now(), xp = 5 } = {}) {
  const text = String(label || "").trim().replace(/[<>]/g, "").slice(0, 60);
  if (!text) return { state, added: false, line: null };
  const recent = (state.own || []).filter((h) => now - (h.added || 0) < 7 * DAY).length;
  if (recent >= MAX_NEW_OWN) return { state, added: false, line: "Okay, ambitious. Let's start with two. You can add the other eight when you're feeling dangerous." };
  const own = [...(state.own || []), { id: `own_${now.toString(36)}`, label: text, xp: Math.max(1, Math.min(10, Math.round(xp))), added: now }];
  return { state: { ...state, own }, added: true, line: `Added: ${text}. Tick it when it happens. No pressure if it doesn't.` };
}
export const removeOwn = (state = {}, id) => ({ ...state, own: (state.own || []).filter((h) => h.id !== id) });

/**
 * The one line the board says when it opens, at most once a day: a week of the bare minimum, or a gentle word about
 * yesterday's bed. Never a count of misses.
 */
export function boardLine(state = {}, { now = Date.now() } = {}) {
  const today = key(now), y = key(now - DAY), off = new Set(state.off || []);
  const any = (d) => (state.done?.[d] || []).length > 0;
  const week = Array.from({ length: 7 }, (_, i) => key(now - (i + 1) * DAY));
  if (week.every(any) && state.seen?.week !== today) return { id: "week", line: "You did the bare minimum for 7 days. This is not an insult. This is how it starts." };
  if (state.started && state.started < y && !off.has("bed") && !(state.done?.[y] || []).includes("bed") && !(state.done?.[today] || []).includes("bed"))
    return { id: "bed", line: "You didn't make your bed yesterday. The bed is fine. The bed doesn't have feelings. You're fine. Want to start again today?" };
  return null;
}

/**
 * Contextual suggestions after the board's first week (strategy minutes §26): "screens off by 11" after three late
 * study nights in a week; a "5-minute Sunday reset" when Sundays are always empty. Dismissed or accepted ones never
 * come back. `activity` are timestamps of anything the learner did.
 */
export function suggestions(state = {}, { activity = [], now = Date.now() } = {}) {
  if (!state.started || now - Date.parse(`${state.started}T12:00`) < 7 * DAY) return [];
  const gone = new Set([...(state.dismissed || []), ...(state.accepted || []), ...(state.own || []).map((h) => h.id)]);
  const out = [], times = activity.map((t) => new Date(t)).filter((d) => now - d < 28 * DAY);
  const late = new Set(times.filter((d) => now - d < 7 * DAY && (d.getHours() >= 23 || d.getHours() < 3)).map((d) => key(d.getHours() < 3 ? +d - DAY : +d)));
  if (late.size >= 3 && !gone.has("screens")) out.push({ ...SUGGESTIONS.screens, line: SUGGESTIONS.screens.ask(late.size) });
  const days = new Set(times.map((d) => key(d))), weeks = days.size >= 6;
  const sundays = times.some((d) => d.getDay() === 0);
  if (weeks && !sundays && !gone.has("sunday")) out.push({ ...SUGGESTIONS.sunday, line: SUGGESTIONS.sunday.ask() });
  return out.slice(0, 1);
}
export function acceptSuggestion(state = {}, s, now = Date.now()) {
  return { ...state, own: [...(state.own || []), { id: s.id, label: s.label, xp: s.xp, added: now - 8 * DAY }], accepted: [...(state.accepted || []), s.id] };
}
export const dismissSuggestion = (state = {}, id) => ({ ...state, dismissed: [...new Set([...(state.dismissed || []), id])] });

/** XP and days for the Week in Review: no streaks, just what happened. */
export function habitWeek(state = {}, { now = Date.now() } = {}) {
  const days = Array.from({ length: 7 }, (_, i) => key(now - i * DAY)), all = [...STARTER, ...(state.own || [])];
  let xp = 0, ticks = 0, active = 0;
  for (const d of days) { const l = state.done?.[d] || []; if (l.length) active++; ticks += l.length; xp += l.reduce((a, id) => a + (all.find((h) => h.id === id)?.xp || 0), 0); }
  return { xp, ticks, days: active };
}
