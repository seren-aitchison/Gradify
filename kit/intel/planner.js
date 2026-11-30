// The planner's calendar (docs/PLANNER.md): what a block is (its type, subject, link, priority, routine and why),
// the views (day, week, month, agenda), filters, conflicts, moving and resizing, recurring routines, recovering
// missed sessions without guilt, rebuilding a plan with a preview, preparing for deadlines, and whether the exported
// calendar is up to date. Pure: the page is kit/app/calendar-view.js, and tests/study-planner.test.mjs checks these.
//
// A block's extras live beside it, not in it: intel.bmeta[id] = { prio, pinned, type, subject, link: { href, title },
// rule, why, letgo }. plan_blocks keeps what every calendar has (day, time, title, done), so nothing about the
// database changes, and the extras follow the learner's account with the rest of their planning settings.
//
// Principles, which every function here keeps:
//   · nothing the learner placed, pinned or prioritised is ever moved by Gradify
//   · nothing changes without being shown first (moves and rebuilds are proposals; the page asks)
//   · a missed session is never a failure: it can be moved, or let go, and nothing is counted against anyone
//   · a day can be left empty (rest days), and no day is filled past the learner's own time
import { DAY, dayKey, minuteOf, hhmm } from "./memory.js";
import { freeIntervals, windowsFor, planDay } from "./schedule.js";

export const TYPES = [["study", "Study"], ["review", "Flashcards"], ["practice", "Questions"], ["paper", "Past paper"], ["reading", "Reading"], ["task", "Task"]];
export const IMPORTED = ["external", "away", "allday", "ext-exam", "ext-deadline"];
export const DATES = ["exam", "deadline", "ext-exam", "ext-deadline"];
/** how far ahead an export (and the calendar's own view of the plan) reaches */
// what an export covers: everything from a week ago onwards, with no far end, so a session exported once and
// later moved however far ahead is still read, and is never mistaken for one that was deleted
export const exportRange = (today) => [addDays(today, -7), "9999-12-31"];
export const REPEATS = [["", "Doesn't repeat"], ["daily", "Every day"], ["weekdays", "Weekdays"], ["weekly", "Every week"]];

const at = (day) => new Date(`${day}T12:00:00`);
export const addDays = (day, n) => dayKey(at(day).getTime() + n * DAY);
export const weekday = (day) => at(day).getDay();
const len = (b) => b.end_min - b.start_min;
const allDay = (b) => len(b) >= 1440 || b.cal === "allday";

// ---------- a block and its extras ----------
/** each block with its extras as b.m (never merged into the block, so saving a block never writes them to the table) */
export const withMeta = (blocks = [], bmeta = {}) => blocks.map((b) => ({ ...b, m: bmeta?.[b.id] || {} }));

const TYPE_WORDS = [["review", /\b(flash ?cards?|review|recall|spaced)\b/i], ["paper", /\b(past paper|paper|mock|exam practice)\b/i], ["practice", /\b(questions?|quiz|practi[cs]e|problems?|exercises?)\b/i], ["reading", /\b(read|reading|chapter|notes?)\b/i]];
/** what kind of task: the learner's choice, else read from its title */
export function typeOf(b) {
  if (b.m?.type) return b.m.type;
  if (DATES.includes(b.cal)) return "date";
  if (IMPORTED.includes(b.cal)) return "calendar";
  for (const [t, re] of TYPE_WORDS) if (re.test(b.title || "")) return t;
  return "study";
}
/** the subject: the learner's choice, the linked course's, or a known subject named in the title */
export function subjectOf(b, subjects = []) {
  if (b.m?.subject) return b.m.subject;
  const t = `${b.title || ""} ${b.m?.link?.title || ""}`.toLowerCase();
  return subjects.find((s) => t.includes(String(s).toLowerCase())) || null;
}
/** whose it is: the learner's own, Gradify's, an imported calendar event, or an exam or deadline */
export const sourceOf = (b) => (DATES.includes(b.cal) ? "dates" : IMPORTED.includes(b.cal) ? "calendar" : b.auto ? "gradify" : "mine");
/** Gradify may move it: only its own blocks, never one the learner pinned, prioritised or put in a routine */
export const movable = (b) => Boolean(b.auto) && !b.m?.pinned && !b.m?.prio && !b.m?.rule && (b.cal || "study") === "study";

// ---------- views ----------
/** the seven days of the week a day is in, Monday first */
export function weekOf(day) { const off = (weekday(day) + 6) % 7; return Array.from({ length: 7 }, (_, k) => addDays(day, k - off)); }
/** six weeks of days for a month view, Monday first, starting on or before the 1st */
export function monthCells(day) { const first = `${day.slice(0, 7)}-01`; const start = weekOf(first)[0]; return Array.from({ length: 42 }, (_, k) => addDays(start, k)); }
/** the range a view shows: [from, to] */
export function rangeOf(view, day) {
  if (view === "day") return [day, day];
  // a week is the seven days from the day shown (today, at first): planning looks ahead, so it never opens on days gone by
  if (view === "week") return [day, addDays(day, 6)];
  if (view === "month") { const c = monthCells(day); return [c[0], c[41]]; }
  return [day, addDays(day, 27)];
}
/** step the anchor day a view's width back or forward */
export function stepDay(view, day, dir) {
  if (view === "day") return addDays(day, dir);
  if (view === "week" || view === "agenda") return addDays(day, 7 * dir);
  const d = at(day); d.setDate(1); d.setMonth(d.getMonth() + dir); return dayKey(d.getTime());
}
/** blocks in time order: all-day ones first on each day */
export const sortBlocks = (list) => [...list].sort((a, b) => a.day.localeCompare(b.day) || (allDay(b) - allDay(a)) || a.start_min - b.start_min || len(a) - len(b));
/** the agenda: days with something on them, in order, each with its blocks. Empty days aren't listed. */
export function agenda(blocks, from, to) {
  const out = new Map();
  for (const b of sortBlocks(blocks.filter((x) => x.day >= from && x.day <= to))) { if (!out.has(b.day)) out.set(b.day, []); out.get(b.day).push(b); }
  return [...out].map(([day, items]) => ({ day, items }));
}

// ---------- filters ----------
/** f: { subject, type, source, done (false hides done) } */
export function filterBlocks(blocks, f = {}, subjects = []) {
  return blocks.filter((b) => (!f.subject || subjectOf(b, subjects) === f.subject) && (!f.type || typeOf(b) === f.type) && (!f.source || sourceOf(b) === f.source) && (f.done !== false || !b.done));
}
/** what there is to filter by, from what's in the calendar (so no filter ever shows nothing) */
export function facets(blocks, subjects = []) {
  const count = (fn) => { const m = new Map(); for (const b of blocks) { const k = fn(b); if (k) m.set(k, (m.get(k) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]); };
  return { subjects: count((b) => subjectOf(b, subjects)), types: count(typeOf), sources: count(sourceOf) };
}

// ---------- conflicts ----------
/**
 * Overlapping timed blocks on the same day: id → ids it overlaps. Done blocks, all-day events and two imported
 * events overlapping each other (the learner's own calendar's business) don't count.
 */
export function conflicts(blocks) {
  const out = new Map(), timed = blocks.filter((b) => !b.done && !allDay(b) && !DATES.includes(b.cal));
  const byDay = new Map(); for (const b of timed) { if (!byDay.has(b.day)) byDay.set(b.day, []); byDay.get(b.day).push(b); }
  for (const list of byDay.values()) {
    list.sort((a, b) => a.start_min - b.start_min);
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length && list[j].start_min < list[i].end_min; j++) {
      const a = list[i], b = list[j];
      if (IMPORTED.includes(a.cal) && IMPORTED.includes(b.cal)) continue;
      (out.get(a.id) || out.set(a.id, []).get(a.id)).push(b.id);
      (out.get(b.id) || out.set(b.id, []).get(b.id)).push(a.id);
    }
  }
  return out;
}
/** would this time clash with anything? (for the editor and for dropping a block) */
export const clashesWith = (b, blocks) => blocks.filter((x) => x.id !== b.id && x.day === b.day && !x.done && !allDay(x) && !DATES.includes(x.cal) && x.start_min < b.end_min && b.start_min < x.end_min);

// ---------- moving and resizing (a change, to save) ----------
const clampStart = (s, l) => Math.max(0, Math.min(1440 - l, Math.round(s / 5) * 5));
/** a block moved to another day (same time) or another time; its length stays */
export function moveTo(b, { day = b.day, start = b.start_min } = {}) {
  if (allDay(b)) return { id: b.id, day, start_min: 0, end_min: 1440 };
  const l = len(b), s = clampStart(start, l);
  return { id: b.id, day, start_min: s, end_min: s + l };
}
/** a new length, kept within the day (at least 5 minutes) */
export function resize(b, mins) { const l = Math.max(5, Math.min(1440 - b.start_min, Math.round(mins / 5) * 5)); return { id: b.id, day: b.day, start_min: b.start_min, end_min: b.start_min + l }; }

/** the free study time on a day, in minutes (availability, minus what's planned, minus time already gone) */
export const freeMinutes = (day, intel, blocks, now = Date.now()) => freeIntervals(day, { windows: windowsFor(day, intel), existing: blocks.filter((b) => !b.done || b.day !== day), now }).reduce((a, f) => a + f.to - f.from, 0);
/**
 * Flexible length: as much of the planned time as fits in the free time around the block's start, never under 10
 * minutes. Returns the length to use, or null if there's no room at all.
 */
export function fitLength(b, { intel, blocks = [], now = Date.now() }) {
  const others = blocks.filter((x) => x.id !== b.id && x.day === b.day);
  const free = freeIntervals(b.day, { windows: [{ from: 0, to: 1440 }], existing: others, now }).find((f) => f.from <= b.start_min && f.to > b.start_min);
  if (!free) return null;
  const room = free.to - b.start_min;
  return room >= 10 ? Math.min(len(b), Math.floor(room / 5) * 5) : null;
}

// ---------- recurring routines ----------
/**
 * A routine: { id, title, days: [0–6], start_min, mins, type, link, from (day), until (day), skip: [days] }.
 * The blocks it needs between from and to that aren't there yet (one per day, so it never makes duplicates, and a
 * day the learner deleted from it stays deleted: it's in skip).
 */
const isTwin = (r, b) => !b.m?.rule && b.title === r.title && b.start_min === r.start_min && b.end_min === Math.min(1440, r.start_min + r.mins) && (b.cal || "study") === "study" && r.days.includes(weekday(b.day));
/** unlinked copies of a routine's sessions in a range (left by an interrupted load), to link back */
export const orphansOf = (r, blocks, from, to) => blocks.filter((b) => b.day >= from && b.day <= to && (!r.from || b.day >= r.from) && (!r.until || b.day <= r.until) && !r.skip?.includes(b.day) && isTwin(r, b));
export function expandRoutine(r, blocks, from, to) {
  // an occurrence is there if a block is linked to the routine, or if an unlinked one matches it exactly (one an
  // interrupted load made but couldn't link): either way it isn't made again
  const twin = (b) => isTwin(r, b);
  const out = [], have = new Set(blocks.filter((b) => b.m?.rule === r.id || twin(b)).map((b) => b.day));
  for (let d = from > (r.from || from) ? from : r.from || from; d <= to && (!r.until || d <= r.until); d = addDays(d, 1)) {
    if (!r.days.includes(weekday(d)) || have.has(d) || r.skip?.includes(d)) continue;
    out.push({ day: d, start_min: r.start_min, end_min: Math.min(1440, r.start_min + r.mins), title: r.title, cal: "study", m: { rule: r.id, type: r.type, link: r.link } });
  }
  return out;
}
/** the days of a repeat choice, for a block on `day` */
export const repeatDays = (kind, day) => (kind === "daily" ? [0, 1, 2, 3, 4, 5, 6] : kind === "weekdays" ? [1, 2, 3, 4, 5] : kind === "weekly" ? [weekday(day)] : []);
/** in words: "Weekdays at 17:00 for 30 min" */
export function routineLine(r) {
  const names = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];
  const d = [...r.days].sort().join(","), when = d === "0,1,2,3,4,5,6" ? "Every day" : d === "1,2,3,4,5" ? "Weekdays" : d === "0,6" ? "Weekends" : r.days.map((x) => names[x]).join(", ");
  return `${when} at ${hhmm(r.start_min)} for ${r.mins} min`;
}

// ---------- missed sessions: recovered, never counted against anyone ----------
/** study blocks of the last week whose time has passed without being done, and that weren't let go */
export function missedOf(blocks, now = Date.now(), days = 7) {
  const today = dayKey(now), nowMin = minuteOf(now), from = dayKey(now - days * DAY);
  return sortBlocks(blocks.filter((b) => (b.cal || "study") === "study" && !b.done && !b.m?.letgo && b.day >= from && (b.day < today || (b.day === today && b.end_min <= nowMin))));
}
/**
 * New times for missed sessions (a proposal): the next free time in the coming week that keeps each day within the
 * learner's own minutes (×1.25 at most) and skips rest days. Everything else in the plan stays where it is.
 * Returns { moves: [{ id, title, from, to }], unplaced: [{ id, title }] }.
 */
export function recover(missed, { blocks = [], intel, minutes = 30, now = Date.now(), horizon = 7, tomorrow = false } = {}) {
  const today = dayKey(now), ids = new Set(missed.map((b) => b.id));
  const taken = blocks.filter((b) => !ids.has(b.id) && b.day >= today);
  const load = (d) => taken.filter((b) => b.day === d && (b.cal || "study") === "study").reduce((a, b) => a + len(b), 0);
  const moves = [], unplaced = [];
  for (const b of missed) {
    const l = len(b); let to = null;
    for (let k = tomorrow ? 1 : 0; k < horizon && !to; k++) {
      const d = addDays(today, k);
      // never past the day's limit, even for one long session: one too long for any day stays unplaced
      if (load(d) + l > minutes * 1.25) continue;
      const f = freeIntervals(d, { windows: windowsFor(d, intel), existing: taken, now }).find((x) => x.to - x.from >= l);
      if (f) to = { day: d, start_min: f.from, end_min: f.from + l };
    }
    if (to) { moves.push({ id: b.id, title: b.title, from: { day: b.day, start_min: b.start_min }, to }); taken.push({ ...b, ...to }); }
    else unplaced.push({ id: b.id, title: b.title });
  }
  return { moves, unplaced };
}

// ---------- rebuilding a plan, with a preview ----------
/**
 * A fresh plan for the coming days, as a diff to preview: Gradify's own future blocks that aren't pinned, prioritised
 * or done are replaced; everything else (the learner's blocks, routines, imported events, done work) is kept and
 * planned around. Rest days stay empty. Preferences (hours, daily minutes, energy, rest days) are the learner's own.
 * Returns { add, remove, keep, days }.
 */
export function regenerate({ blocks = [], items = [], intel, minutes = 30, now = Date.now(), days = 7 } = {}) {
  const today = dayKey(now), last = addDays(today, days - 1);
  const inRange = blocks.filter((b) => b.day >= today && b.day <= last);
  const remove = inRange.filter((b) => movable(b) && !b.done && !(b.day === today && b.start_min < minuteOf(now)));
  const keep = inRange.filter((b) => !remove.includes(b));
  const add = []; let queue = items.filter((x) => x.mins > 0);
  for (let k = 0; k < days; k++) {
    const d = addDays(today, k);
    if (!windowsFor(d, intel).length) continue;
    const kept = keep.filter((b) => b.day === d), used = kept.filter((b) => (b.cal || "study") === "study").reduce((a, b) => a + len(b), 0);
    if (used >= minutes) continue;
    const plan = planDay({ items: queue, day: d, minutes: minutes - used, intel, existing: kept, now });
    const placed = plan.blocks.filter((x) => x.kind !== "break" && x.kind !== "wrap");
    const ids = new Set(placed.map((x) => x.id));
    queue = queue.filter((x) => !ids.has(x.id));
    for (const x of placed) add.push({ day: d, start_min: x.start_min, end_min: x.end_min, title: x.title, cal: "study", auto: true, m: { why: x.why, link: x.href ? { href: x.href, title: x.title } : undefined } });
  }
  return { add, remove, keep, days };
}
/** a diff in a sentence: "5 new sessions, 3 replaced, 4 of yours kept" */
export function diffLine({ add, remove, keep }) {
  const mine = keep.filter((b) => sourceOf(b) === "mine" || b.m?.pinned || b.m?.prio || b.m?.rule).length;
  const bits = [`${add.length} new ${add.length === 1 ? "session" : "sessions"}`];
  if (remove.length) bits.push(`${remove.length} of Gradify's replaced`);
  bits.push(`${mine} of yours kept as ${mine === 1 ? "it is" : "they are"}`);
  return bits.join(", ");
}

// ---------- deadlines ----------
/**
 * Exams and deadlines coming up, nearest first, each with how much study is planned before it:
 * [{ day, title, kind, daysLeft, planned (minutes), sessions }]
 */
export function deadlinesAhead(blocks, { now = Date.now(), days = 60, extra = [] } = {}) {
  const today = dayKey(now), last = addDays(today, days);
  const dates = [...blocks.filter((b) => DATES.includes(b.cal)).map((b) => ({ day: b.day, title: b.title, kind: b.cal.replace("ext-", "") })), ...extra]
    .filter((x) => x.day >= today && x.day <= last);
  const seen = new Set();
  return dates.filter((x) => { const k = `${x.day}|${x.title.toLowerCase()}`; if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => a.day.localeCompare(b.day))
    .map((x) => {
      const before = blocks.filter((b) => (b.cal || "study") === "study" && b.day >= today && b.day < x.day);
      return { ...x, daysLeft: Math.round((at(x.day) - at(today)) / DAY), planned: before.reduce((a, b) => a + len(b), 0), sessions: before.length };
    });
}
/**
 * Revision before a deadline (a proposal): `sessions` sessions of `mins` minutes, spaced out towards the date (the
 * last one the day before), each in free time on a day that isn't already full. Returns the blocks to add.
 */
export function prepFor(deadline, { blocks = [], intel, minutes = 30, now = Date.now(), sessions = 3, mins = 30 } = {}) {
  const today = dayKey(now), span = Math.max(1, deadline.daysLeft - 1), out = [];
  const taken = [...blocks];
  // spread from today to the day before the deadline, both ends included (one session: the day before)
  const offsets = sessions <= 1 ? [span] : [...new Set(Array.from({ length: sessions }, (_, i) => Math.round((span * i) / (sessions - 1))))];
  for (const off of offsets) {
    for (let d = addDays(today, off), tries = 0; d < deadline.day && tries < 4; d = addDays(d, 1), tries++) {
      const load = taken.filter((b) => b.day === d && (b.cal || "study") === "study").reduce((a, b) => a + len(b), 0);
      if (load + mins > minutes * 1.25) continue;
      const f = freeIntervals(d, { windows: windowsFor(d, intel), existing: taken, now }).find((x) => x.to - x.from >= mins);
      if (!f) continue;
      const b = { day: d, start_min: f.from, end_min: f.from + mins, title: `Revise for ${deadline.title}`, cal: "study", m: { why: `${deadline.kind === "exam" ? "Exam" : "Deadline"} on ${at(deadline.day).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}: spaced revision before it, in your free time.`, prio: 1 } };
      out.push(b); taken.push(b); break;
    }
  }
  return out;
}

// ---------- why it's there ----------
/** one sentence on why a block is where it is */
export function explain(b, { routines = [] } = {}) {
  if (b.m?.why) return b.m.why;
  if (b.m?.rule) { const r = routines.find((x) => x.id === b.m.rule); return r ? `Part of your routine: ${routineLine(r).toLowerCase()}.` : "Part of a routine you set up."; }
  if (DATES.includes(b.cal)) return b.cal.startsWith("ext") ? "An exam or deadline from your calendar file. Gradify plans revision before it." : "An exam or deadline you added. Gradify plans revision before it.";
  if (IMPORTED.includes(b.cal)) return "Busy time from your calendar file. Gradify plans around it and never moves it.";
  if (b.auto) return b.m?.pinned ? "Planned by Gradify, then pinned by you: it stays where it is." : "Planned by Gradify in your free time, from what's most worth doing now. If it's missed, Gradify suggests a new time.";
  return b.m?.prio ? "You added it and marked it a priority: Gradify never moves it." : "You added it: Gradify never moves it.";
}

// ---------- the calendar you exported: is it up to date? ----------
export const sigOf = (b) => `${b.day}|${b.start_min}|${b.end_min}|${b.title}`;
/** the blocks an export includes: Gradify's and the learner's, from today, not done (never imported events) */
export const exportable = (blocks, today) => blocks.filter((b) => !IMPORTED.includes(b.cal) && !b.done && b.day >= today);
/**
 * exp: { at, sig: { id: sigOf } } saved at the last export. What's changed since: added, changed and removed blocks
 * (removed ones are sent again as cancelled, so a calendar that honours it deletes them; nothing is duplicated
 * because every block keeps the same id in every export).
 */
export function syncStatus(blocks, exp, today) {
  const now = exportable(blocks, today);
  if (!exp?.at) return { exported: false, added: now.length, changed: 0, removed: [], upToDate: false };
  const sig = exp.sig || {}, ids = new Set(now.map((b) => b.id));
  const added = now.filter((b) => !(b.id in sig)).length, changed = now.filter((b) => b.id in sig && sig[b.id] !== sigOf(b)).length;
  // a removed block that was only in the past (done or gone by) needn't be cancelled
  // (the day is part of each signature, so a session whose day has passed is never cancelled, loaded or not)
  const removed = Object.keys(sig).filter((id) => !ids.has(id) && String(sig[id]).slice(0, 10) >= today && !blocks.some((b) => b.id === id && b.done));
  return { exported: true, at: exp.at, added, changed, removed, upToDate: !added && !changed && !removed.length };
}
export const exportRecord = (blocks, today, now = Date.now()) => ({ at: now, sig: Object.fromEntries(exportable(blocks, today).map((b) => [b.id, sigOf(b)])) });

// ---------- quick add: "Biology flashcards tomorrow 5pm 30m" ----------
/**
 * A typed line as a block: a time ("5pm", "17:30", "at 9"), a length ("30m", "1h", "45 min", "1.5 hours") and a day
 * (via findDate: "tomorrow", "Friday", "3 Dec"), with the rest as its title. Missing parts are left null.
 */
export function parseQuick(text, { findDate, now = Date.now() } = {}) {
  let s = ` ${String(text || "")} `, start = null, mins = null, day = null;
  const take = (re, fn) => { const m = s.match(re); if (m) { fn(m); s = s.replace(m[0], " "); } };
  take(/\s(?:for\s+)?(\d+(?:\.\d+)?)\s*(h|hr|hrs|hours?)\b/i, (m) => { mins = Math.round(parseFloat(m[1]) * 60); });
  take(/\s(?:for\s+)?(\d{1,3})\s*(m|min|mins|minutes?)\b/i, (m) => { mins = (mins || 0) + Number(m[1]); });
  take(/\s(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i, (m) => { let h = Number(m[1]) % 12; if (/pm/i.test(m[3])) h += 12; start = h * 60 + Number(m[2] || 0); });
  if (start == null) take(/\s(?:at\s+)?([01]?\d|2[0-3]):([0-5]\d)\b/, (m) => { start = Number(m[1]) * 60 + Number(m[2]); });
  if (start == null) take(/\sat\s+(\d{1,2})\b/i, (m) => { const h = Number(m[1]); start = (h < 8 ? h + 12 : h) * 60; });
  if (findDate) {
    const d = findDate(s, now);
    if (d) { day = d; s = s.replace(/\b(today|tonight|tomorrow|next week)\b/i, " ").replace(/\b(on\s+)?(next\s+)?(mon|tues?|wed(nes)?|thu(rs)?|fri|sat(ur)?|sun)(day)?\b/i, " ").replace(/\b(on\s+)?\d{1,2}(st|nd|rd|th)?(\s+of)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/i, " ").replace(/\b\d{1,2}\/\d{1,2}(\/\d{2,4})?\b/, " "); }
  }
  const title = s.replace(/\s+(at|on|for)\s*$/i, "").replace(/\s+/g, " ").trim();
  return { title: title ? title[0].toUpperCase() + title.slice(1) : "", day, start, mins };
}
