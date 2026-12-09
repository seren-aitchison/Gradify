// Compare to yourself (strategy minutes §19): Momentum, Past Self and Personal Bests. Pure functions, no DOM, no storage.
//
// Gradify never compares a learner with anyone else, and never counts a chain of days that one miss can break.
//   momentum(days, { now })        a trend, not a streak: "12 of the last 14 days". A miss nudges the line, it never resets it
//   pastSelf(points, { now })      the biggest honest gain against yourself 30, 90 or 365 days ago, or null (never a decline)
//   rhythmShift(days, { now })     "2 days a week in October, 5 in November", only when it went up
//   personalBests(records)         the best of each kind, against yourself only; no ranks
//   newBest(records, record)       the "New personal best" line when a record beats your own previous best
//
// `days` is anything iterable of "YYYY-MM-DD" keys (a Set, a Map's keys, an array), in the learner's local time.

export const DAY = 864e5;
export const WINDOW = 14;
const key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const start = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const add = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); };
const toSet = (days) => (days instanceof Set ? days : new Set(days instanceof Map ? days.keys() : days || []));
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// days active in the `n` days ending at `end` (inclusive)
function count(set, end, n) { let c = 0; for (let i = 0; i < n; i++) if (set.has(key(add(end, -i)))) c++; return c; }

/** Momentum: how many of the last 14 days you showed up, against your own recent average. Today only counts once it's
 *  happened: before you study today, the window ends yesterday, so an empty morning is never a miss. */
export function momentum(days, { now = Date.now(), window = WINDOW } = {}) {
  const set = toSet(days), today = start(now), todayDone = set.has(key(today));
  const end = todayDone ? today : add(today, -1);
  const n = count(set, end, window);
  const keys = [...set].sort(), first = keys.length ? start(new Date(`${keys[0]}T12:00:00`).getTime()) : null;
  const spark = Array.from({ length: window }, (_, i) => set.has(key(add(end, i - window + 1))));
  if (first == null) return { n: 0, days: 0, of: window, today: false, avg: null, bestYet: false, direction: "new", spark, line: "Your first day counts. That's all it takes." };
  // your own average over the 3 months before this window (only the time since you started), in "days per 14"
  const histDays = Math.min(90, Math.max(0, Math.round((add(end, -window) - first) / DAY) + 1));
  const avg = histDays >= window ? (count(set, add(end, -window), histDays) / histDays) * window : null;
  // your best previous 14-day window, so "your best run yet" is only ever true
  let best = 0;
  for (let e = add(end, -1), i = 0; e >= first && i < 400; e = add(e, -1), i++) best = Math.max(best, count(set, e, window));
  const bestYet = n >= 3 && n > best;
  const direction = avg == null ? "new" : n > avg + 0.5 ? "up" : n < avg - 0.5 ? "down" : "steady";
  const lastKey = keys.at(-1), away = Math.round((today - start(new Date(`${lastKey}T12:00:00`).getTime())) / DAY);
  let line;
  if (n === 0 && away > 0) line = "Welcome back. Your progress is still here.";
  else if (bestYet) line = `${n} of the last ${window} days. Your best run yet.`;
  else if (avg != null && n >= avg) line = `${n} of the last ${window} days, ${direction === "up" ? "above" : "in line with"} your 3-month average.`;
  else line = `${n} of the last ${window} days. Every one of them counts.`;
  return { n, days: n, of: window, today: todayDone, avg: avg == null ? null : Math.round(avg * 10) / 10, bestYet, direction, spark, away, line };
}

const mean = (xs) => xs.reduce((a, x) => a + x, 0) / xs.length;
const when = (t) => { const d = new Date(t); return `${d.getDate()} ${MONTHS[d.getMonth()]}`; };

/** Past Self: the clearest honest improvement against yourself. points = [{ t, v }] (v a 0–1 rate or any number).
 *  It looks back 30, 90 and 365 days and returns the biggest gain, or null: a decline is never shown as a comparison. */
export function pastSelf(points, { now = Date.now(), horizons = [30, 90, 365], window = 7, min = 3, minGain = 0.05 } = {}) {
  const ps = (points || []).filter((p) => p && Number.isFinite(p.t) && Number.isFinite(p.v)).sort((a, b) => a.t - b.t);
  const recent = ps.filter((p) => p.t > now - window * DAY && p.t <= now);
  const cur = recent.length >= min ? recent : ps.filter((p) => p.t <= now).slice(-min);
  if (cur.length < min) return null;
  const nowV = mean(cur.map((p) => p.v));
  let best = null;
  for (const h of horizons) {
    const c = now - h * DAY, then = ps.filter((p) => Math.abs(p.t - c) <= window * DAY && p.t < cur[0].t);
    if (then.length < min) continue;
    const thenV = mean(then.map((p) => p.v)), gain = nowV - thenV, rel = thenV ? gain / Math.abs(thenV) : gain;
    if (gain > 0 && (thenV <= 1 && nowV <= 1 ? gain >= minGain : rel >= minGain) && (!best || gain > best.gain)) best = { horizon: h, then: thenV, now: nowV, gain, date: then[Math.floor(then.length / 2)].t };
  }
  return best;
}
/** "On 12 September your biology accuracy was 61%. Today it's 89%." */
export function pastSelfLine(c, { what = "accuracy", pct = true } = {}) {
  if (!c) return "";
  const f = (v) => (pct ? `${Math.round(v * 100)}%` : `${Math.round(v * 10) / 10}`);
  return `On ${when(c.date)} your ${what} was ${f(c.then)}. Today it's ${f(c.now)}.`;
}

/** "2 days a week in October, 5 in November": days per week over the last 28 days against the 28 before them. */
export function rhythmShift(days, { now = Date.now() } = {}) {
  const set = toSet(days), end = add(start(now), -1);
  const cur = count(set, end, 28) / 4, prev = count(set, add(end, -28), 28) / 4;
  if (cur < prev + 1 || prev === 0) return null;
  const m1 = MONTHS[new Date(add(end, -28 - 14)).getMonth()], m2 = MONTHS[new Date(add(end, -14)).getMonth()];
  const r = (x) => Math.round(x * 10) / 10;
  return { then: r(prev), now: r(cur), line: m1 === m2 ? `${r(prev)} days a week last month, ${r(cur)} now.` : `${r(prev)} days a week in ${m1}, ${r(cur)} in ${m2}.` };
}

// ---------- Personal Bests ----------
// record = { kind, value, t, label?, lower? }. kind groups what's comparable ("quiz", "week", "lessons-day", "session");
// label narrows it ("Cell Transport"); lower: true when smaller is better (fastest pack).
const better = (a, b, lower) => (lower ? a < b : a > b);
const slot = (r) => `${r.kind}|${r.label || ""}`;
export const PB_KINDS = {
  quiz: { name: "Highest quiz score", fmt: (v) => `${Math.round(v * 100)}%` },
  accuracy: { name: "Highest accuracy", fmt: (v) => `${Math.round(v * 100)}%` },
  week: { name: "Most learning days in a week", fmt: (v) => `${v} day${v === 1 ? "" : "s"}` },
  "lessons-day": { name: "Most lessons in a day", fmt: (v) => `${v} lesson${v === 1 ? "" : "s"}` },
  session: { name: "Longest focused session", fmt: (v) => `${Math.round(v)} min` },
  run: { name: "Longest run of right answers", fmt: (v) => `${v} in a row` },
  pack: { name: "Fastest pack", fmt: (v) => `${Math.round(v)} min`, lower: true },
};
export function personalBests(records = []) {
  const out = new Map();
  for (const r of [...records].filter((x) => x && Number.isFinite(x.value)).sort((a, b) => (a.t || 0) - (b.t || 0))) {
    const lower = r.lower ?? PB_KINDS[r.kind]?.lower, k = slot(r), cur = out.get(k);
    if (!cur || better(r.value, cur.value, lower)) out.set(k, { ...r, prev: cur ? cur.value : null });
  }
  return [...out.values()].sort((a, b) => (b.t || 0) - (a.t || 0));
}
/** the line to show when `record` beats your own best so far, or null */
export function newBest(records, record) {
  if (!record || !Number.isFinite(record.value)) return null;
  const lower = record.lower ?? PB_KINDS[record.kind]?.lower;
  const prior = (records || []).filter((r) => r !== record && slot(r) === slot(record) && Number.isFinite(r.value) && (r.t || 0) <= (record.t || Infinity));
  if (!prior.length) return null;
  const prev = prior.reduce((b, r) => (better(r.value, b.value, lower) ? r : b));
  if (!better(record.value, prev.value, lower)) return null;
  const fmt = PB_KINDS[record.kind]?.fmt || ((v) => String(v));
  return { prev: prev.value, value: record.value, line: `New personal best: ${fmt(record.value)}${record.label ? ` on ${record.label}` : ""}. Your previous best was ${fmt(prev.value)}.` };
}
/** most learning days in any Monday-to-Sunday week, as Personal Best records */
export function weekRecords(days) {
  const weeks = new Map();
  for (const k of toSet(days)) { const d = new Date(`${k}T12:00:00`); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); d.setHours(0, 0, 0, 0); weeks.set(d.getTime(), (weeks.get(d.getTime()) || 0) + 1); }
  return [...weeks].map(([t, value]) => ({ kind: "week", value, t }));
}
