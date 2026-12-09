// The delight pack (strategy minutes §25; docs/strategy/ROADMAP.md P58). Small, optional, in one place (the Studio's
// "Small things", kit/app/studio-views.js), never on Today unless the learner turns it on. Pure: no DOM, no storage.
//   First Minute    a 2-second breathing circle and a line, the first time the app opens each day (opt-in)
//   Wildcard        one optional surprise a week, picked by the week (not a slot machine), dismissable
//   Daily Puzzle    unscored: unscramble the answer to one of your own cards
//   Remix Puzzle    unscored: match four of your own cards to their answers
//   Pin             today's one thing: an intention, gone tomorrow
//   One Win         the most meaningful thing today, saved
//   Brain Dump      a blank space, then keep it as a note, turn the lines into Life Admin tasks, or delete it
//   Voice Note      speech to text only where the browser can do it on the device (nothing uploaded)
// State lives in profiles.learner.delight: { firstMinute, firstSeen, wildcard: { week, done }, pin: { day, text },
//   wins: [{ day, text }], notes: [{ day, text }], solved: { [day]: ["daily", "remix"] } }
import { inferTask, newTask } from "../cards/life_admin/index.js";

const DAY = 864e5;
export const key = (t = Date.now()) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const dayNo = (t) => Math.floor(Date.parse(`${key(t)}T12:00:00Z`) / DAY);
const clean = (s, n = 140) => String(s || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
// a small seeded shuffle: the same order all day, a different one tomorrow (never random rewards, rule R24)
function seeded(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 10000) / 10000; }; }
function shuffle(a, seed) { const r = seeded(seed), out = [...a]; for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; }

// ---------- First Minute ----------
export const FIRST_LINES = [
  "One breath. Then one thing.", "You don't have to do everything today. Just the next thing.", "Small counts.",
  "Here is a good place to start.", "Whatever yesterday was, today is new.", "Slow is still moving.",
  "Pick one card. That's the whole plan.", "You came back. That's the hard part done.", "Easy does it.",
  "Today can be ordinary. Ordinary works.",
];
export const firstLine = (now = Date.now()) => FIRST_LINES[((dayNo(now) % FIRST_LINES.length) + FIRST_LINES.length) % FIRST_LINES.length];
/** Show the First Minute? Only if the learner turned it on, and only once a day. */
export const firstMinuteDue = (d = {}, now = Date.now()) => Boolean(d.firstMinute) && d.firstSeen !== key(now);
export const markFirstMinute = (d = {}, now = Date.now()) => ({ ...d, firstSeen: key(now) });

// ---------- Wildcard ----------
export const WILDCARDS = [
  { id: "explain", line: "Explain one card out loud to an empty room. Or a plant." },
  { id: "doodle", line: "Draw the answer to one card instead of writing it.", href: "#/studio/small#doodle" },
  { id: "stand", line: "Do your next review standing up. Just to see." },
  { id: "sound", line: "Try a soundscape you haven't used yet.", href: "#/wellbeing" },
  { id: "teach", line: "Write a card for a friend: the one thing you wish someone had told you." },
  { id: "walk", line: "Take one card on a walk. Look at it at the end of the street." },
  { id: "oldest", line: "Find the oldest card you've made. Do you still know it?" },
  { id: "win", line: "Save one win from this week, however small.", href: "#/studio/small#win" },
];
const week = (now) => Math.floor((dayNo(now) + 3) / 7);   // weeks start on Monday
/** This week's wildcard, or null once it's done or waved away. The same all week. */
export function wildcard(d = {}, now = Date.now()) {
  const w = week(now);
  if (d.wildcard?.week === w && d.wildcard.done) return null;
  return { week: w, ...WILDCARDS[((w % WILDCARDS.length) + WILDCARDS.length) % WILDCARDS.length] };
}
export const closeWildcard = (d = {}, now = Date.now()) => ({ ...d, wildcard: { week: week(now), done: true } });

// ---------- Daily Puzzle and Remix Puzzle (unscored, from the learner's own cards) ----------
const word = (s) => clean(s, 40).replace(/[.!?]+$/, "");
const fits = (c) => /^[A-Za-z][A-Za-z-]{3,13}$/.test(word(c.back)) && clean(c.front).length >= 6;
/** Unscramble the answer to one of your cards. null when no card has a one-word answer. */
export function dailyPuzzle(cards = [], now = Date.now()) {
  const pool = cards.filter(fits);
  if (!pool.length) return null;
  const n = dayNo(now), c = pool[((n % pool.length) + pool.length) % pool.length], answer = word(c.back);
  let letters = shuffle(answer.toLowerCase().split(""), n * 31 + answer.length);
  if (letters.join("") === answer.toLowerCase()) letters = [...letters.slice(1), letters[0]];
  return { kind: "daily", card: c.id ?? null, clue: clean(c.front, 160), letters, length: answer.length, answer };
}
export const checkWord = (p, guess) => Boolean(p) && clean(guess, 40).toLowerCase().replace(/\s+/g, "") === p.answer.toLowerCase();

/** Match four of your own cards to their answers. null with fewer than four short answers. */
export function remixPuzzle(cards = [], now = Date.now()) {
  const pool = cards.filter((c) => clean(c.front).length >= 4 && clean(c.back).length >= 1 && clean(c.back, 200).length <= 60);
  const uniq = []; const seen = new Set();
  for (const c of pool) { const b = clean(c.back).toLowerCase(); if (!seen.has(b)) { seen.add(b); uniq.push(c); } }
  if (uniq.length < 4) return null;
  const n = dayNo(now), pick = shuffle(uniq, n * 17 + uniq.length).slice(0, 4);
  const pairs = pick.map((c, i) => ({ i, front: clean(c.front, 120), back: clean(c.back, 60) }));
  return { kind: "remix", pairs, backs: shuffle(pairs.map((p) => p.i), n * 7 + 3) };
}
export const checkPair = (p, frontIndex, backIndex) => Boolean(p) && frontIndex === backIndex && frontIndex >= 0 && frontIndex < p.pairs.length;
/** Mark a puzzle solved today (no score, no XP: the pop is the point). Keeps 30 days. */
export function solved(d = {}, kind, now = Date.now()) {
  const day = key(now), s = { ...(d.solved || {}) };
  s[day] = [...new Set([...(s[day] || []), kind])];
  const keep = Object.keys(s).sort().slice(-30);
  return { ...d, solved: Object.fromEntries(keep.map((k) => [k, s[k]])) };
}
export const solvedToday = (d = {}, kind, now = Date.now()) => (d.solved?.[key(now)] || []).includes(kind);

// ---------- Pin: today's one thing ----------
export const setPin = (d = {}, text, now = Date.now()) => { const t = clean(text, 80); return { ...d, pin: t ? { day: key(now), text: t } : null }; };
export const pinToday = (d = {}, now = Date.now()) => (d.pin?.day === key(now) ? d.pin.text : null);

// ---------- One Win ----------
/** Save today's win (one a day: a second one replaces the first). Keeps the last 100. */
export function saveWin(d = {}, text, now = Date.now()) {
  const t = clean(text, 140); if (!t) return d;
  const day = key(now);
  return { ...d, wins: [{ day, text: t }, ...(d.wins || []).filter((w) => w.day !== day)].slice(0, 100) };
}
export const lastWin = (d = {}) => (d.wins || [])[0] || null;

// ---------- Brain Dump ----------
export const dumpLines = (text) => String(text || "").split(/\n|;|•/).map((l) => clean(l.replace(/^\s*([-*]|\d+[.)])\s*/, ""), 120)).filter((l) => l.length >= 2).slice(0, 20);
/** Every line a Life Admin task ("the title is the form"), with its date and type inferred. */
export const dumpToTasks = (text, now = Date.now()) => dumpLines(text).map((l, i) => inferTask(l, { now })).filter(Boolean).map((inf, i) => newTask(inf, { now: now + i }));
/** Keep it as a private note (the last 30). */
export function keepNote(d = {}, text, now = Date.now()) {
  const t = String(text || "").replace(/[<>]/g, "").trim().slice(0, 2000); if (!t) return d;
  return { ...d, notes: [{ day: key(now), text: t }, ...(d.notes || [])].slice(0, 30) };
}

// ---------- Voice Note: on the device only ----------
/**
 * The speech recogniser, only if this browser says it can recognise speech on the device. Most browsers send audio to
 * a server for speech-to-text; where that's the only option the transcript isn't offered at all.
 * @returns {Promise<Function|null>} the SpeechRecognition constructor, set up to process locally, or null
 */
export async function onDeviceSpeech(g = globalThis, lang = "en-GB") {
  const SR = g.SpeechRecognition || g.webkitSpeechRecognition;
  if (!SR || typeof SR.available !== "function") return null;
  try {
    const a = await SR.available({ langs: [lang], processLocally: true });
    return a === "available" ? SR : null;
  } catch { return null; }
}
export const VOICE_MS = 10000;
