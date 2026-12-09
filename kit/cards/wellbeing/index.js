// The Wellbeing card (strategy minutes §10, §25, §29; docs/STRATEGY-BUILD-PLAN.md batch 6). Pure: no DOM, no storage.
// Triggered by load, never by diagnosis. Everything here is small talk, not data entry, and none of it is a mental
// health assessment: the Weather Report is one word, the Alter Ego is a softer day, the companion mirrors rhythm.
// State lives in profiles.learner.wellbeing: { weather: [{ day, word }], alter: { day, id } | null, sound: {...} }
import { face } from "../shared/face.js";

const DAY = 864e5;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };

export const WEATHER_Q = "What's the weather like in your head?";
export const WEATHER = ["sunny", "calm", "light", "quiet", "foggy", "scattered", "restless", "heavy", "stormy"];
const HEAVY = new Set(["foggy", "scattered", "restless", "heavy", "stormy"]);
const REPLY = { sunny: "Sunny. Nice. Use it on something you've been avoiding?", calm: "Calm. Good day for the tricky topic.", light: "Light. Keep it that way: short sessions today.",
  quiet: "Quiet. Fair enough. Nothing loud on the plan.", foggy: "Foggy. Short reviews today, nothing new.", scattered: "Scattered. One thing at a time, then.",
  restless: "Restless. A 10-minute walk first might help.", heavy: "Heavy. Today's plan can be small. Small still counts.", stormy: "Stormy. That's allowed. Reset is there if you want it." };

/** Save today's one word (one a day: a second answer replaces the first). Keeps 90 days. */
export function report(state = {}, word, now = Date.now()) {
  if (!WEATHER.includes(word)) return { state, reply: null };
  const day = key(now), weather = [{ day, word }, ...(state.weather || []).filter((w) => w.day !== day)].filter((w) => Date.parse(`${w.day}T12:00`) > now - 90 * DAY);
  return { state: { ...state, weather }, reply: REPLY[word] };
}
export const todayWord = (state = {}, now = Date.now()) => (state.weather || []).find((w) => w.day === key(now))?.word || null;

/**
 * A pattern worth saying, for the Compass: the same heavy word three times this week, always on days after studying
 * late. A soft signal, never an assessment. `late` is the set of days (YYYY-MM-DD) with learning past 22:00.
 */
export function weatherPattern(state = {}, { late = new Set(), now = Date.now() } = {}) {
  const week = (state.weather || []).filter((w) => Date.parse(`${w.day}T12:00`) > now - 7 * DAY);
  const counts = {}; for (const w of week) if (HEAVY.has(w.word)) (counts[w.word] ||= []).push(w.day);
  for (const [word, days] of Object.entries(counts)) {
    if (days.length < 3) continue;
    const before = (d) => key(Date.parse(`${d}T12:00`) - DAY);
    const afterLate = days.every((d) => late.has(d) || late.has(before(d)));
    return { word, n: days.length, line: afterLate ? `You've said '${word}' ${days.length} times this week, always after studying past 10pm. Want to try an earlier session tomorrow?` : `You've said '${word}' ${days.length} times this week. Want tomorrow's plan to be lighter?` };
  }
  return null;
}

/** Alter Ego: a softer day. Private and temporary (today only). */
export const ALTER_EGOS = [
  { id: "tired", name: "Tired Tina", line: "Tired Tina, the drill is 5 minutes today. That's it." },
  { id: "anxious", name: "Anxious Alex", line: "Anxious Alex, one small thing today. Then you're done." },
  { id: "overwhelmed", name: "Overwhelmed Ollie", line: "Overwhelmed Ollie, the list is one item long today. Promise." },
];
export const ALTER_SUB = "You don't have to be your best self today. Just be here.";
export const alterToday = (state = {}, now = Date.now()) => (state.alter?.day === key(now) ? ALTER_EGOS.find((a) => a.id === state.alter.id) || null : null);
export const setAlter = (state = {}, id, now = Date.now()) => ({ ...state, alter: id ? { day: key(now), id } : null });

/**
 * The companion: a mirror of rhythm, never a pet that needs feeding. It never dies and never guilt-trips.
 * @param {{ days14?: number, streakDays?: number, lateNights?: number, longDay?: boolean, quiet?: boolean, away?: number }} s
 */
export function companion(s = {}) {
  if (s.quiet) return { mood: "sleeping", line: "Fast asleep. Quiet mode suits it." };
  if ((s.away || 0) >= 3) return { mood: "waking", line: "It's just woken up. It missed you a bit, in a calm way." };
  if (s.longDay || (s.streakDays || 0) >= 5 || (s.lateNights || 0) >= 3) return { mood: "tired", line: s.longDay ? "Big day. The companion is tired. Maybe a 10-minute reset?" : `You've studied ${s.streakDays >= 5 ? `${s.streakDays} days straight` : "late a few nights"}. The companion is tired. Maybe a 10-minute reset?` };
  if ((s.days14 || 0) >= 6) return { mood: "bright", line: "Bright and steady. Whatever rhythm this is, it's working." };
  return { mood: "calm", line: "Calm. No opinions today, just company." };
}

/** Earned by load (never diagnosis): late nights, a long day, or a heavy run of days near an exam. */
export const wellbeingEarned = (load = {}) => (load.lateNights || 0) >= 3 || Boolean(load.longDay) || ((load.streakDays || 0) >= 5 && load.examIn != null && load.examIn <= 21);

export function wellbeingFace({ word = null, alter = null } = {}) {
  if (alter) return face(alter.line, "#/wellbeing", { cta: "Open", why: ALTER_SUB });
  if (!word) return face(WEATHER_Q, "#/wellbeing", { cta: "Answer in one word" });
  return face(REPLY[word], "#/wellbeing", { cta: "Open" });
}
export { wellbeingFace as todayFace };
