// Gradify Life: putting the rest of life into the same plan as studying (docs/product/LIFEOS.md, "Scheduling").
//
// Gradify's plan is a list of blocks ({ day: "YYYY-MM-DD", start_min, end_min, title, cal }, the plan_blocks table).
// Study blocks, imported calendar events and Life blocks (cal "life") share it, so nothing is double booked:
//
//   capacity({ sleepHours, energy, fixedMins })   0-100: how much a day can take (sleep, a busy day, how you feel)
//   freeWindows(day, blocks, prefs)              the gaps between fixed blocks inside waking hours, with buffers
//   findSlot({ mins, from, cutoff, blocks, … })  the first gap that fits, never after the cutoff
//   rank(items, { capacity, now })               what to do next: deadline, importance, decay, and an energy match
//   planItems(items, { blocks, prefs, … })       blocks for the items, high-effort work at your best hours
//
// Every block made here says why it's there (block.why), so the plan can explain itself and the learner can move it.
// Pure (tests/life.test.mjs).

const DAY = 864e5;
/**
 * A timed event as busy blocks: one for each local day it covers (23:30–09:30 is two), from the later of its start and
 * `first` (a Date) up to its end or the day `to` (YYYY-MM-DD), however long it runs. Never saved: worked out each time.
 */
export function eventBlocks(r, first, to) {
  const s = new Date(r.start), e = new Date(r.end ? Date.parse(r.end) : +s + (r.mins || 60) * 6e4), out = [];
  for (let a = new Date(Math.max(+s, +first)); +a < +e && dayKey(a) <= to;) {
    const mid = new Date(a); mid.setHours(24, 0, 0, 0); const b = new Date(Math.min(+e, +mid)), day = dayKey(a);
    out.push({ id: `event-${r.id}${+a === +s ? "" : `-${day}`}`, day, start_min: a.getHours() * 60 + a.getMinutes(), end_min: +b === +mid ? 1440 : b.getHours() * 60 + b.getMinutes(), title: r.title, cal: "life-event", virtual: true });
    a = b;
  }
  return out;
}
export const dayKey = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const minsOf = (d) => { const x = new Date(d); return x.getHours() * 60 + x.getMinutes(); };
const atMins = (key, m) => { const [y, mo, d] = key.split("-").map(Number); const x = new Date(y, mo - 1, d); x.setMinutes(m); return x; };
export const len = (b) => Math.max(0, (b.end_min ?? 0) - (b.start_min ?? 0));

export const DEFAULT_PREFS = Object.freeze({
  wake: 7 * 60, sleep: 23 * 60,               // waking window
  workFrom: 9 * 60, workTo: 17 * 60, workDays: [1, 2, 3, 4, 5], work: false, // working hours, if the learner keeps them
  peak: "morning",                             // when hard thinking goes best: morning | afternoon | evening
  buffer: 10, breakEvery: 90,                  // minutes between blocks; a break after this much heavy work
  weekStart: 1,
});
export const prefsOf = (p = {}) => ({ ...DEFAULT_PREFS, ...Object.fromEntries(Object.entries(p || {}).filter(([, v]) => v != null)) });

/**
 * How much a day can take, 0-100, from last night's sleep, a self-reported energy (1-5, overrides) and how much of the
 * day is already committed. An estimate, and labelled one wherever it's shown. Pure.
 */
export function capacity({ sleepHours = null, energy = null, fixedMins = 0 } = {}) {
  if (energy != null) return [0, 30, 45, 65, 82, 95][Math.max(1, Math.min(5, Math.round(energy)))];
  let c = 78;
  if (sleepHours != null) c += Math.max(-25, Math.min(12, (sleepHours - 7.5) * 8));
  if (fixedMins > 6 * 60) c -= 10;
  if (fixedMins > 9 * 60) c -= 10;
  return Math.max(10, Math.min(100, Math.round(c)));
}
export const capacityWord = (c) => (c >= 75 ? "Peak" : c >= 55 ? "Steady" : "Low");

/**
 * The free gaps on one day: waking hours, minus every block (and working hours, if the learner keeps them), minus a
 * buffer either side of each fixed block. [{ start, end }] in minutes. Pure.
 */
export function freeWindows(key, blocks, prefs = {}, { now = null } = {}) {
  const p = prefsOf(prefs);
  const busy = blocks.filter((b) => b.day === key && len(b) < 1440).map((b) => [Math.max(0, b.start_min - p.buffer), Math.min(1440, b.end_min + p.buffer)]);
  const dow = new Date(`${key}T12:00:00`).getDay();
  if (p.work && p.workDays.includes(dow)) busy.push([p.workFrom, p.workTo]);
  let from = p.wake;
  if (now && dayKey(now) === key) from = Math.max(from, Math.ceil((minsOf(now) + 5) / 15) * 15);
  busy.sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [s, e] of busy) { if (s > from) out.push({ start: from, end: Math.min(s, p.sleep) }); from = Math.max(from, e); }
  if (from < p.sleep) out.push({ start: from, end: p.sleep });
  return out.filter((w) => w.end - w.start >= 10);
}
export const freeMinutes = (key, blocks, prefs, opts) => freeWindows(key, blocks, prefs, opts).reduce((a, w) => a + w.end - w.start, 0);

/** the part of the day a learner thinks best in, as a range of minutes */
const PEAKS = { morning: [8 * 60, 12 * 60], afternoon: [13 * 60, 17 * 60], evening: [18 * 60, 22 * 60] };

/**
 * The first gap of `mins` from `from` up to `cutoff` (never past it), searching up to `days` ahead. High-effort work
 * prefers the learner's peak hours on each day; low-effort work their dips. Returns { day, start_min, end_min } or null.
 */
export function findSlot({ mins, from = new Date(), cutoff = null, blocks = [], prefs = {}, load = "medium", days = 14, now = null }) {
  const p = prefsOf(prefs), need = Math.max(5, Math.round(mins || 30));
  const start = new Date(from), limit = cutoff ? new Date(cutoff) : new Date(start.getTime() + days * DAY);
  // by calendar date, not 24h steps: a daylight-saving day is 23 or 25 hours
  for (let d = new Date(start); dayKey(d) <= dayKey(limit); d = (() => { const n = new Date(d); n.setDate(n.getDate() + 1); n.setHours(0, 0, 0, 0); return n; })()) {
    const key = dayKey(d);
    let wins = freeWindows(key, blocks, p, { now: now || (dayKey(start) === key ? start : null) });
    if (key === dayKey(start)) wins = wins.map((w) => ({ ...w, start: Math.max(w.start, minsOf(start)) })).filter((w) => w.end - w.start >= need);
    if (key === dayKey(limit)) wins = wins.map((w) => ({ ...w, end: Math.min(w.end, minsOf(limit)) })).filter((w) => w.end - w.start >= need);
    const fits = wins.filter((w) => w.end - w.start >= need);
    if (!fits.length) continue;
    const [ps, pe] = PEAKS[p.peak] || PEAKS.morning;
    const inPeak = (w) => Math.max(w.start, ps) + need <= Math.min(w.end, pe);
    let w = fits[0], at = w.start;
    if (load === "high") { const pw = fits.find(inPeak); if (pw) { w = pw; at = Math.max(pw.start, ps); } }
    if (load === "low") { const off = fits.find((x) => !inPeak(x)); if (off) { w = off; at = off.start; } }
    at = Math.ceil(at / 5) * 5;
    if (at + need > w.end) at = w.start;
    return { day: key, start_min: at, end_min: at + need };
  }
  return null;
}

/**
 * What to do next, best first: closer deadlines, higher priority, overdue work, and work that matches how much the
 * day can take (heavy work on a strong day, light work on a weak one). Each item gets a score and the reason. Pure.
 */
export function rank(items, { capacity: cap = 75, now = Date.now(), freeMins = null } = {}) {
  const t = +new Date(now);
  return items
    .filter((r) => !r.archived && ["todo", "scheduled", "inbox", "doing"].includes(r.status) && r.kind === "actionable")
    .map((r) => {
      const due = r.cutoff || r.due ? Date.parse(r.cutoff || r.due) : null;
      const hours = due != null ? (due - t) / 36e5 : null;
      let score = (5 - r.priority) * 12, why = [];
      if (hours != null) {
        if (hours < 0) { score += 60; why.push("overdue"); }
        else if (hours < 24) { score += 45; why.push("due within a day"); }
        else if (hours < 72) { score += 28; why.push("due in the next 3 days"); }
        else if (hours < 168) { score += 12; why.push("due this week"); }
      }
      if (r.priority === 1) why.push("you marked it important");
      if (cap >= 75 && r.load === "high") { score += 14; why.push("a strong day for hard work"); }
      if (cap < 55 && r.load === "low") { score += 16; why.push("light enough for a low-energy day"); }
      if (cap < 55 && r.load === "high") score -= 18;
      if (freeMins != null && r.mins && r.mins > freeMins) { score -= 25; why.push("longer than the time you have"); }
      if (r.type === "habit") score += 6;
      return { rec: r, score, why: why.length ? why : ["next on your list"] };
    })
    .sort((a, b) => b.score - a.score || (a.rec.due || "~").localeCompare(b.rec.due || "~"));
}

const LEAD_DEFAULT = { errand: 24, shopping: 24, bill: 72, application: 48, task: 0, habit: 0, milestone: 48 };

/**
 * Blocks for a list of items, in rank order, each in the first gap that suits it (prerequisites before their
 * cutoff, ideally leaving their lead time), each with a reason. Items that can't fit before their cutoff come back in
 * `unplaced`, which the briefing shows as a collision. Pure.
 */
export function planItems(items, { blocks = [], prefs = {}, now = new Date(), capacity: cap = 75, days = 14 } = {}) {
  const placed = [], unplaced = [], taken = [...blocks];
  for (const { rec } of rank(items, { capacity: cap, now })) {
    if (rec.status === "scheduled" && rec.extra?.blockId) continue;
    const mins = rec.mins || (rec.type === "bill" ? 15 : 30);
    const cutoff = rec.cutoff || rec.due || null;
    const lead = rec.extra?.leadHours ?? LEAD_DEFAULT[rec.type] ?? 0;
    const ideal = cutoff && lead ? new Date(Math.max(+new Date(now), Date.parse(cutoff) - lead * 36e5)) : new Date(now);
    const slot = findSlot({ mins, from: ideal, cutoff, blocks: taken, prefs, load: rec.load, days, now })
      || (cutoff ? findSlot({ mins, from: now, cutoff, blocks: taken, prefs, load: rec.load, days, now }) : null);
    if (!slot) { unplaced.push({ rec, reason: cutoff ? "no free time before it's needed" : "no free time in the next two weeks" }); continue; }
    const why = [cutoff ? `before ${new Date(cutoff).toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" })}` : "in your next free time",
      rec.load === "high" ? "at your best time of day" : rec.load === "low" ? "in a lighter part of the day" : "",
      rec.place ? `near ${rec.place}` : ""].filter(Boolean).join(", ");
    const block = { ...slot, title: rec.title, cal: "life", done: false, auto: true, why, life: rec.id, domain: rec.domain };
    taken.push(block); placed.push({ rec, block });
  }
  return { placed, unplaced };
}

/** a block as a Date range, for the timeline and the radar */
export const blockRange = (b) => ({ from: atMins(b.day, b.start_min), to: atMins(b.day, b.end_min) });

/** a block as the plan_blocks table holds it: Life's own fields (why, the record it's for) stay on the Life record */
export const toBlockRow = (b) => ({ ...(b.id ? { id: b.id } : {}), day: b.day, start_min: b.start_min, end_min: b.end_min, title: String(b.title || "").slice(0, 120), cal: b.cal || "life", done: Boolean(b.done), auto: Boolean(b.auto) });
