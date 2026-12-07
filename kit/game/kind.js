// The kind side of the dots board (kit/game/dots-view.js): the mechanics that keep a rough week from turning into a
// wall of missed days. All pure, all on the device.
//   Floor mode       every habit can name a tiny fallback ("Read 1 page") that still lights a real dot
//   Life happens     exam weeks, travel, illness, rest: days set aside become neutral paused dots, never misses
//   Anchor chains    "after X, I do Y": Y sits under X on Today, and doing both is a combo
//   Burnout guard    fourteen days at full tilt on everything gets a gentle "take a rest dot?"
//   Rescue prompts   one dot from a quest (or the shield a cleared week brings): said plainly, once
const DAY = 864e5;
const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const at = (d) => new Date(`${d}T12:00:00`).getTime();

export const PAUSE_KINDS = { exam: { name: "Exam week", icon: "book" }, travel: { name: "Travel", icon: "route" }, ill: { name: "Ill", icon: "heart" }, rest: { name: "Rest", icon: "moon" } };
export const PAUSE_MAX = 21;

/** every day set aside: Map(day → kind). Each pause runs from..to (inclusive), at most PAUSE_MAX days. */
export function pausedDays(pauses = []) {
  const out = new Map();
  for (const p of pauses || []) {
    if (!p?.from || !PAUSE_KINDS[p.kind]) continue;
    const to = p.to && p.to >= p.from ? p.to : p.from;
    for (let t = at(p.from), i = 0; dayKey(t) <= to && i < PAUSE_MAX; t += DAY, i++) out.set(dayKey(t), p.kind);
  }
  return out;
}
/** a new pause of n days from a day: { kind, from, to } */
export const pauseFor = (kind, from, n = 1) => ({ kind, from, to: dayKey(at(from) + (Math.max(1, Math.min(PAUSE_MAX, n)) - 1) * DAY) });
/** the seven days up to and including an exam: an exam week */
export const examWeek = (examDay) => ({ kind: "exam", from: dayKey(at(examDay) - 6 * DAY), to: examDay });
/** the pause covering a day, if any (the last one set wins) */
export const pauseOn = (pauses = [], d) => [...(pauses || [])].reverse().find((p) => pausedDays([p]).has(d)) || null;

/** a habit's floor: its fallback, trimmed; "" when it has none */
export const floorOf = (floors = {}, id) => String(floors?.[id] || "").trim().slice(0, 40);

// ---------- anchor chains: chains are { [y]: x }, "after x, I do y" ----------
/** Today's rows with every chained habit straight after its anchor (chains of chains follow on). Rows: [{ tracker }] */
export function chainOrder(items = [], chains = {}) {
  const ids = new Set(items.map((x) => x.tracker.id)), anchorOf = (id) => (chains[id] && ids.has(chains[id]) && chains[id] !== id ? chains[id] : null);
  const kids = new Map(); for (const x of items) { const a = anchorOf(x.tracker.id); if (a) kids.set(a, [...(kids.get(a) || []), x]); }
  const out = [], seen = new Set();
  const put = (x) => { if (seen.has(x.tracker.id)) return; seen.add(x.tracker.id); out.push({ ...x, after: anchorOf(x.tracker.id) }); for (const k of kids.get(x.tracker.id) || []) put(k); };
  for (const x of items) if (!anchorOf(x.tracker.id)) put(x);
  for (const x of items) put(x);   // a loop (a after b after a): whatever's left, in its own order
  return out;
}
/** would making y follow x close a loop? */
export function chainLoops(chains = {}, y, x) { let cur = x; for (let i = 0; i < 20 && cur; i++) { if (cur === y) return true; cur = chains[cur]; } return false; }
/** days this year a chain was done whole (anchor and follower both on the same day): the combo count */
export function combos(valuesOf, chains = {}, { now = Date.now() } = {}) {
  const year = new Date(now).getFullYear(), today = dayKey(now); let n = 0;
  for (const [y, x] of Object.entries(chains || {})) {
    const vy = valuesOf(y), vx = valuesOf(x); if (!vy || !vx) continue;
    for (const [d, v] of vy) if (v > 0 && d <= today && d.startsWith(`${year}-`) && (vx.get(d) || 0) > 0) n++;
  }
  return n;
}
export { COMBO_XP } from "./dots.js";

// ---------- the burnout guardrail ----------
/** fourteen days (or more) in a row, ending today or yesterday, of going all out: at least two effort habits logged
 *  each day and every one logged at its top. { on, days }. Yes/no habits can't be "maxed" and sleep isn't effort, so
 *  neither counts; private ones never do. list: [{ tracker, values }] */
export function burnout(list = [], { now = Date.now(), days = 14 } = {}) {
  const top = (t) => Math.max(...t.options.map(([v]) => v));
  const scales = list.filter(({ tracker: t }) => !t.sensitive && t.kind === "logged" && t.id !== "sleep" && (t.options?.length || 0) >= 3);
  if (scales.length < 2) return { on: false, days: 0 };
  const maxed = (d) => { const on = scales.filter(({ values }) => (values.get(d) || 0) > 0); return on.length >= 2 && on.every(({ tracker: t, values }) => values.get(d) >= top(t)); };
  let t = maxed(dayKey(now)) ? now : now - DAY, run = 0;
  while (run < 400 && maxed(dayKey(t))) { run++; t -= DAY; }
  return { on: run >= days, days: run };
}

// ---------- rescue prompts ----------
/** one line when a weekly quest is a single step away and today can take it: the quest, and whether finishing it
 *  clears the week (which earns a streak shield). quests: weekQuests(...).quests; today: has today counted toward it */
export function rescueLine({ quests = [], left = 0, todayDone = new Set(), shieldRoom = true, nameOf = () => "" } = {}) {
  const open = quests.filter((q) => !q.done);
  for (const q of open) {
    const gap = q.goal - q.have;
    if (!(gap > 0 && gap <= 1) || todayDone.has(q.id)) continue;
    const clears = open.length === 1, tail = clears ? (shieldRoom ? " clears the week and earns a streak shield" : " clears the week") : ` finishes "${q.title}"`;
    const what = q.id === "hours" ? `${gap === 1 ? "One more hour" : "A little more study"} today`
      : q.id === "checkin" ? "One check-in today" : q.id === "perfect" ? "A perfect day today" : q.id === "lessons" ? "One lesson today"
      : q.id.startsWith("t:") ? `One ${nameOf(q.id.slice(2)) || "more"} today` : "One more today";
    return { id: q.id, line: `${what}${tail}.`, clears, last: left === 0 };
  }
  return null;
}
