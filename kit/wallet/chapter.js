// The Chapter (docs/STRATEGY-BUILD-PLAN.md 4.5, batch 7; strategy minutes §22): the year as a story, not a contest.
// "You don't win a chapter, you complete it." Pure: no DOM, no storage. A projection of the learner's own record:
//   a headline sentence, Personal Bests (the longest run of days is called Momentum, never a streak), Proof of Growth,
//   the Season Stories, and one quiet Compass insight ("You never missed a Tuesday in November").
// Never rankings, never comparisons with anyone, never "top X%", and no hype: only what happened.
import { assessedSummary, assessedAttempt } from "./grade.js";
import { bounds } from "./seasons.js";

const DAY = 864e5;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const ts = (x) => Date.parse(x?.at || x?.reviewed_at || x?.created_at || 0) || 0;
const n = (x) => x.toLocaleString("en-GB");
const plural = (k, one, many = `${one}s`) => `${n(k)} ${k === 1 ? one : many}`;
const pct = (x) => `${Math.round(x * 100)}%`;

/** Which year's Chapter to show: in January, last year's; otherwise this year's (complete from December). */
export function chapterYear(now = Date.now()) { const d = new Date(now); return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear(); }
/** The Chapter is ready in December and January; the rest of the year it's "so far". */
export const chapterReady = (now = Date.now()) => [11, 0].includes(new Date(now).getMonth());

/** The longest run of consecutive days in a set of "YYYY-MM-DD" keys: { days, from, to } or null. */
export function momentumRun(days) {
  const list = [...days].sort(); let best = null, start = null, prev = null, len = 0;
  for (const d of list) {
    if (prev && Date.parse(`${d}T12:00`) - Date.parse(`${prev}T12:00`) === DAY) len++; else { len = 1; start = d; }
    if (!best || len > best.days) best = { days: len, from: start, to: d };
    prev = d;
  }
  return best;
}

/**
 * @param {{ ev?: object[], reviews?: object[], attempts?: object[], seasons?: object[], byDay?: Record<string, any>,
 *   names?: Record<string,string>, year?: number, now?: number }} s
 */
export function chapter({ ev = [], reviews = [], attempts = [], seasons = [], byDay = {}, names = {}, year = chapterYear(), now = Date.now() } = {}) {
  const lo = new Date(year, 0, 1).getTime(), hi = Math.min(new Date(year + 1, 0, 1).getTime(), now + 1), inYear = (t) => t >= lo && t < hi;
  const E = ev.filter((e) => inYear(e.at)), R = reviews.filter((r) => inYear(ts(r))), A = attempts.filter((a) => inYear(ts(a)) && assessedAttempt(a));
  const days = new Set([...Object.keys(byDay).filter((d) => d.startsWith(`${year}-`)), ...E.map((e) => key(e.at)), ...R.map((r) => key(ts(r))), ...A.map((a) => key(ts(a)))]);
  const packs = E.filter((e) => e.type === "pack_completed"), checked = packs.filter((e) => e.metrics?.checked).length;
  const weeks = Math.max(1, (hi - lo) / (7 * DAY));
  const stats = { days: days.size, packs: packs.length, checked, flashcards: R.length, marked: A.length, perWeek: Math.round((days.size / weeks) * 10) / 10 };
  if (!days.size) return { year, empty: true, stats, headline: `Your ${year} Chapter starts with the first thing you do.`, quiet: `My ${year}.`, bests: [], growth: [], seasons: [], insight: null };

  // the headline: what happened, in one sentence
  const did = [];
  if (packs.length) did.push(`made ${plural(packs.length, "study pack")}${checked ? ` (${n(checked)} checked)` : ""}`);
  if (R.length) did.push(`reviewed ${plural(R.length, "flashcard")}`);
  if (A.length) did.push(`answered ${plural(A.length, "marked course question")}`);
  const often = stats.perWeek >= 1 ? `, about ${stats.perWeek >= 2 ? Math.round(stats.perWeek) : stats.perWeek} ${stats.perWeek === 1 ? "day" : "days"} a week` : "";
  const headline = `In ${year} you ${did.length ? `${did.length > 1 ? `${did.slice(0, -1).join(", ")} and ${did.at(-1)}` : did[0]}, and ` : ""}studied on ${plural(days.size, "day")}${often}.`;

  // Personal Bests: against nobody
  const bests = [];
  const run = momentumRun(days);
  if (run && run.days >= 3) bests.push({ id: "momentum", label: "Momentum", value: `${run.days} days in a row`, line: `${run.days} days in a row, from ${fmt(run.from)} to ${fmt(run.to)}.` });
  const perDay = {}; for (const r of R) perDay[key(ts(r))] = (perDay[key(ts(r))] || 0) + 1; for (const a of A) perDay[key(ts(a))] = (perDay[key(ts(a))] || 0) + 1;
  const big = Object.entries(perDay).sort((a, b) => b[1] - a[1])[0];
  if (big && big[1] >= 20) bests.push({ id: "day", label: "Biggest day", value: `${n(big[1])} answers`, line: `${n(big[1])} answers on ${fmt(big[0])}.` });
  const perMonth = Array(12).fill(0); for (const d of days) perMonth[Number(d.slice(5, 7)) - 1]++;
  const bm = perMonth.indexOf(Math.max(...perMonth));
  if (perMonth[bm] >= 5) bests.push({ id: "month", label: "Busiest month", value: MONTHS[bm], line: `${MONTHS[bm]}: ${perMonth[bm]} days.` });

  // Proof of Growth: marked answers by subject, first stretch against last, only when it went up
  const growth = [];
  const bySub = {}; for (const a of A) (bySub[a.subject] ||= []).push(a);
  for (const [sub, xs] of Object.entries(bySub)) {
    if (xs.length < 40) continue;
    xs.sort((a, b) => ts(a) - ts(b));
    const k = Math.max(20, Math.floor(xs.length / 4)), first = xs.slice(0, k), last = xs.slice(-k);
    const acc = (ys) => ys.reduce((s, y) => s + Number(y.score), 0) / ys.length, a0 = acc(first), a1 = acc(last);
    if (a1 - a0 >= 0.05) {
      const name = assessedSummary(xs, { names }).subjects[0]?.name || sub;
      growth.push({ subject: sub, grade: "assessment", from: a0, to: a1, line: `${name}: ${pct(a0)} in ${MONTHS[new Date(ts(first[0])).getMonth()]} → ${pct(a1)} by ${MONTHS[new Date(ts(last.at(-1))).getMonth()]}, on marked answers.` });
    }
  }

  // Season Stories: each Season that touched this year
  const ms = (d) => Date.parse(`${d}T00:00:00`);
  const seasonStories = seasons.map((s) => { const x = bounds(s); return { s, b: { start: ms(x.start), end: ms(x.end) } }; }).filter(({ b }) => b.start < hi && b.end > lo).map(({ s, b }) => {
    const inS = (t) => t >= b.start && t < b.end;
    const sd = [...days].filter((d) => inS(Date.parse(`${d}T12:00`))).length, answers = R.filter((r) => inS(ts(r))).length + A.filter((a) => inS(ts(a))).length;
    const w = Math.max(1, Math.round((b.end - b.start) / (7 * DAY)));
    return { name: s.name, weeks: w, days: sd, answers, line: `${s.name}, ${plural(w, "week")}: ${plural(sd, "day")} studied${answers ? `, ${plural(answers, "answer")}` : ""}.` };
  });

  // the same story with no numbers at all, for a card with "Hide numbers" on
  const kinds = [packs.length && "study packs", R.length && "flashcards", A.length && "marked course questions"].filter(Boolean);
  const quiet = `My ${year}: ${kinds.length ? `${kinds.length > 1 ? `${kinds.slice(0, -1).join(", ")} and ${kinds.at(-1)}` : kinds[0]}, a day at a time.` : "a day at a time."}`;
  return { year, empty: false, stats, headline, quiet, bests, growth: growth.slice(0, 3), seasons: seasonStories, insight: insight(days, { year, now }) };
}
const fmt = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long" });

/**
 * One quiet thing the record shows: a weekday never missed in a month (4+ of them, all past), or else the month with
 * the most days. Only ever about the learner's own year.
 */
export function insight(days, { year, now = Date.now() } = {}) {
  for (let m = 11; m >= 0; m--) {
    for (let wd = 1; wd <= 7; wd++) {
      const w = wd % 7, dates = [];
      for (let d = new Date(year, m, 1); d.getMonth() === m; d.setDate(d.getDate() + 1)) if (d.getDay() === w && d.getTime() <= now) dates.push(key(d));
      const monthDone = new Date(year, m + 1, 0, 23).getTime() <= now;
      if (monthDone && dates.length >= 4 && dates.every((x) => days.has(x))) return `You never missed a ${WEEKDAYS[w]} in ${MONTHS[m]}.`;
    }
  }
  return null;
}

/** The lines a Chapter Card can show; the learner picks which (nothing else is drawn). */
export const CARD_PICKS = [
  { id: "headline", label: "The headline" },
  { id: "bests", label: "Personal Bests" },
  { id: "growth", label: "Proof of Growth" },
  { id: "seasons", label: "Seasons" },
  { id: "insight", label: "The Compass line" },
];
