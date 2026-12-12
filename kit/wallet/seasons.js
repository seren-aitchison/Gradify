// Seasons and Fallows (strategy minutes §24; docs/STRATEGY-BUILD-PLAN.md batch 5). Pure: no DOM, no storage.
// A Season is a focus block the learner names ("Exam season: 8 weeks"). It sets the primary card. After it comes a
// Fallow: the daily loop pauses (no Morning Door, no drills asked for) and the wallet is the main surface, until the
// learner starts a new Season, says they're ready, or two weeks pass. "Life has seasons. So should the app."
// Seasons live in profiles.learner.seasons: [{ id, name, card, start: "YYYY-MM-DD", weeks, fallowDays?, readyOn? }].
const DAY = 864e5;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const at = (d) => Date.parse(`${d}T12:00:00`);
const plus = (d, n) => key(at(d) + n * DAY);
const between = (a, b) => Math.round((at(b) - at(a)) / DAY);
export const FALLOW_DAYS = 14;

export const PRESETS = [
  { id: "exam", name: "Exam season", weeks: 8, card: "learn" },
  { id: "job", name: "Job hunt", weeks: 13, card: "learn" },
  { id: "energy", name: "Get my energy back", weeks: 6, card: null },
];

/** A Season's end (the day after its last day) and its Fallow's end. */
export function bounds(s) {
  const end = plus(s.start, Math.max(1, Math.round(s.weeks * 7)));
  const fallowEnd = s.readyOn && s.readyOn >= end ? s.readyOn : plus(end, s.fallowDays ?? FALLOW_DAYS);
  return { start: s.start, end, fallowEnd };
}

/**
 * Where the learner is now: in a Season, in a Fallow after one, or neither.
 * @returns {{ kind: "season", season, week, of, daysLeft } | { kind: "fallow", season, daysLeft } | { kind: "none" }}
 */
export function seasonNow(seasons = [], now = Date.now()) {
  const today = key(now), list = [...seasons].filter((s) => s?.start && s.weeks > 0).sort((a, b) => b.start.localeCompare(a.start));
  for (const s of list) {
    const b = bounds(s);
    if (today >= b.start && today < b.end) return { kind: "season", season: s, week: Math.floor(between(b.start, today) / 7) + 1, of: Math.ceil(s.weeks), daysLeft: between(today, b.end) };
    if (today >= b.end && today < b.fallowEnd) {
      // a newer Season already started ends the Fallow (handled above, as list is newest first)
      return { kind: "fallow", season: s, daysLeft: between(today, b.fallowEnd) };
    }
    if (today >= b.fallowEnd) break;
  }
  return { kind: "none" };
}

/** A new Season, from a preset or the learner's own name; starts today unless given a start. */
export function newSeason({ name, weeks, card = "learn", start = key(Date.now()), id = null } = {}) {
  const w = Math.max(1, Math.min(52, Math.round(Number(weeks) || 6)));
  return { id: id || `s${Date.now().toString(36)}`, name: String(name || "My season").trim().slice(0, 60) || "My season", card: card || null, start, weeks: w };
}

/** "I'm ready again": the Fallow ends today. */
export const endFallow = (s, now = Date.now()) => ({ ...s, readyOn: key(now) });
/** Ending a Season early starts its Fallow today. */
export const endSeason = (s, now = Date.now()) => ({ ...s, weeks: Math.max(1 / 7, between(s.start, key(now)) / 7) });

/**
 * With an exam in 2–10 weeks and no Season on, the offer from the minutes: make Learn the primary card for an exam
 * Season that ends on the exam day.
 */
export function examSuggestion({ examDate = null, seasons = [], primary = null, now = Date.now() } = {}) {
  if (!examDate || seasonNow(seasons, now).kind !== "none") return null;
  const days = between(key(now), examDate);
  if (days < 14 || days > 70) return null;
  const weeks = Math.round(days / 7);
  return { line: primary === "learn" ? `Your exam is in ${weeks} weeks. Want to make the run-up an exam Season?` : `Your exam is in ${weeks} weeks. Want to make Learn your primary card?`, season: newSeason({ name: "Exam season", weeks: days / 7, card: "learn", start: key(now) }) };
}

/** The Season Calendar: this year's Seasons and Fallows as blocks, oldest first (private; a story, not a chain). */
export function seasonCalendar(seasons = [], year = new Date().getFullYear()) {
  const y0 = `${year}-01-01`, y1 = `${year + 1}-01-01`, out = [];
  for (const s of [...seasons].sort((a, b) => a.start.localeCompare(b.start))) {
    const b = bounds(s);
    if (b.start < y1 && b.end > y0) out.push({ kind: "season", name: s.name, from: b.start < y0 ? y0 : b.start, to: b.end > y1 ? y1 : b.end });
    if (b.end < y1 && b.fallowEnd > y0) out.push({ kind: "fallow", name: "Fallow", from: b.end < y0 ? y0 : b.end, to: b.fallowEnd > y1 ? y1 : b.fallowEnd });
  }
  // a later Season cuts the Fallow before it short
  for (let i = 0; i < out.length - 1; i++) if (out[i].kind === "fallow" && out[i + 1].from < out[i].to) out[i].to = out[i + 1].from;
  return out.filter((b) => b.from < b.to).map((b) => ({ ...b, startPct: (between(y0, b.from) / between(y0, y1)) * 100, widthPct: (between(b.from, b.to) / between(y0, y1)) * 100 }));
}
