// The wallet's projections (docs/STRATEGY-BUILD-PLAN.md §3b, batch 5; strategy minutes §14 and §19). Pure: no DOM,
// no storage. Evidence is read from what the learner already has (study packs, cards, review sessions, answers) and
// from the evidence ledger once it's in the account, so the wallet works on this device and signed in alike.
//   evidenceFrom(...)    one list of evidence records, newest first: { at, card, type, grade, title, metrics, ref }
//   latestArtifact(ev)   the most recent thing made or proven
//   livingProfile(...)   the Living Competency Profile in one or two plain sentences
//   proofOfGrowth(...)   "60% in January → 94% in March", from answers, only when it went up
//   growthSpark(...)     weekly accuracy for the sparkline (null weeks have no answers)
//   weekReview(...)      the Week in Review numbers the Compass reads
//   proofSnapshot(...)   what a Proof page shows: only the fields the holder picked
// Grades (the Evidence Grade, kit/wallet/grade.js): course questions marked by Gradify are "assessment"; flashcard
// reviews (the learner rates their own recall) and packs the learner made are "self". Never a ranking, never anyone else.
import { pastSelf } from "../game/self.js";
import { gradeOf, assessedSummary } from "./grade.js";

const DAY = 864e5;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const t = (x) => Date.parse(x?.at || x?.reviewed_at || x?.created_at || 0) || 0;
const pct = (x) => `${Math.round(x * 100)}%`;
/** A checked pack: most of its cards (80%+) were matched to the line of the notes they came from. */
export const CHECKED_SHARE = 0.8;

/**
 * @param {{ docs?: object[], cards?: object[], activity?: object[], events?: object[] }} s
 * @returns {{ at: number, card: string, type: string, grade: string, title: string, metrics: object, ref: string }[]}
 */
export function evidenceFrom({ docs = [], cards = [], activity = [], events = [] } = {}) {
  const byDoc = new Map();
  for (const c of cards) { const k = c.document_id; if (!byDoc.has(k)) byDoc.set(k, { n: 0, yes: 0 }); const b = byDoc.get(k); b.n++; if (c.grounded === "yes") b.yes++; }
  const out = new Map();
  for (const d of docs) {
    const b = byDoc.get(d.id) || { n: 0, yes: 0 };
    out.set(`doc:${d.id}`, { at: t(d), card: "learn", type: "pack_completed", grade: "self", title: d.title || "Study pack", ref: `doc:${d.id}`,
      metrics: { items: b.n, checked: b.n ? b.yes / b.n >= CHECKED_SHARE : false } });
  }
  for (const a of activity) {
    if (a.kind !== "session" || a.detail?.practice || !(a.detail?.cards > 0)) continue;
    const n = a.detail.cards;
    out.set(`act:${a.id}`, { at: t(a), card: "learn", type: "drill_completed", grade: "self", title: a.detail.topic || "Review session", ref: `act:${a.id}`,
      metrics: { items: n, accuracy: Math.round((1 - (a.detail.again || 0) / n) * 1000) / 1000 } });
  }
  // ledger rows from other devices (the same ref never counts twice)
  for (const e of events) {
    if (!["pack_completed", "drill_completed", "habit_done", "skill_verified"].includes(e.event) || !e.ref || out.has(e.ref)) continue;
    out.set(e.ref, { at: t(e), card: e.card || "learn", type: e.event, grade: gradeOf(e), title: e.detail?.title || e.detail?.topic || (e.event === "pack_completed" ? "Study pack" : e.event === "skill_verified" ? "Practical skill" : "Review session"), ref: e.ref, metrics: e.metrics || {} });
  }
  return [...out.values()].sort((a, b) => b.at - a.at);
}

export const latestArtifact = (ev) => ev[0] || null;

// answers as accuracy points over time: one point per review, 1 = remembered
const points = (reviews) => reviews.map((r) => ({ at: t(r), value: r.rating === "again" ? 0 : 1 })).filter((p) => p.at);
const tv = (ps) => ps.map((p) => ({ t: p.at, v: p.value }));

/**
 * The Living Competency Profile: what the record shows, in plain words, kept up to date by the record itself.
 * "12 checked packs. 89% accuracy across 340 answers since September, 94% in the last 3 months."
 */
export function livingProfile({ ev = [], reviews = [], subject = null, now = Date.now() } = {}) {
  const packs = ev.filter((e) => e.type === "pack_completed"), checked = packs.filter((e) => e.metrics?.checked).length;
  const answers = points(reviews);
  if (!packs.length && answers.length < 10) return null;
  const parts = [];
  if (packs.length) parts.push(`${checked ? `${checked} checked ${checked === 1 ? "pack" : "packs"}` : `${packs.length} study ${packs.length === 1 ? "pack" : "packs"}`}${subject ? ` in ${subject}` : ""}${checked && packs.length > checked ? ` (${packs.length} in all)` : ""}.`);
  if (answers.length >= 10) {
    const first = new Date(Math.min(...answers.map((p) => p.at))), acc = answers.reduce((a, p) => a + p.value, 0) / answers.length;
    const recent = answers.filter((p) => now - p.at < 90 * DAY), racc = recent.length >= 20 ? recent.reduce((a, p) => a + p.value, 0) / recent.length : null;
    const since = first.getFullYear() === new Date(now).getFullYear() ? MONTHS[first.getMonth()] : `${MONTHS[first.getMonth()]} ${first.getFullYear()}`;
    parts.push(`${pct(acc)} accuracy across ${answers.length.toLocaleString("en-GB")} answers since ${since}${racc != null && now - first > 120 * DAY ? `, ${pct(racc)} in the last 3 months` : ""}.`);
  }
  return parts.join(" ");
}

/** Proof of Growth: the biggest honest gain against the learner's own past (kit/game/self.js pastSelf), or null. */
export function proofOfGrowth(reviews = [], { now = Date.now() } = {}) {
  const c = pastSelf(tv(points(reviews)), { now });
  if (!c) return null;
  return { ...c, line: `${pct(c.then)} in ${MONTHS[new Date(c.date).getMonth()]} → ${pct(c.now)} now` };
}

/** Weekly accuracy for the last `weeks` weeks (oldest first); null where there were no answers. */
export function growthSpark(reviews = [], { now = Date.now(), weeks = 12 } = {}) {
  const ps = points(reviews), out = [];
  for (let w = weeks - 1; w >= 0; w--) {
    const hi = now - w * 7 * DAY, lo = hi - 7 * DAY, xs = ps.filter((p) => p.at > lo && p.at <= hi);
    out.push(xs.length >= 3 ? xs.reduce((a, p) => a + p.value, 0) / xs.length : null);
  }
  return out;
}

/**
 * The week in numbers (Monday to Sunday ending at `now`), and the week before, for the Compass.
 * By hour of day, so the Compass can see when sessions go best.
 */
export function weekReview({ ev = [], reviews = [], now = Date.now() } = {}) {
  const end = new Date(now); end.setHours(23, 59, 59, 999);
  const start = new Date(end); start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); start.setHours(0, 0, 0, 0);
  const week = (lo, hi) => {
    const rs = points(reviews).filter((p) => p.at >= lo && p.at <= hi), es = ev.filter((e) => e.at >= lo && e.at <= hi);
    const days = new Set([...rs, ...es].map((x) => new Date(x.at).toDateString()));
    const morning = rs.filter((p) => new Date(p.at).getHours() < 12), later = rs.filter((p) => new Date(p.at).getHours() >= 12);
    const acc = (xs) => (xs.length ? xs.reduce((a, p) => a + p.value, 0) / xs.length : null);
    return { answers: rs.length, accuracy: acc(rs), days: days.size, sessions: es.filter((e) => e.type === "drill_completed").length, packs: es.filter((e) => e.type === "pack_completed").length,
      morning: { n: morning.length, accuracy: acc(morning) }, later: { n: later.length, accuracy: acc(later) } };
  };
  const lo = +start, hi = +end;
  return { from: lo, ...week(lo, hi), before: week(lo - 7 * DAY, lo - 1), month: week(lo - 28 * DAY, lo - 1) };
}

/** The fields a Proof page can show, and what each says. The holder picks; nothing else is ever in the snapshot. */
export const PROOF_FIELDS = [
  { id: "assessed", label: "Marked course answers", hint: "Verified by assessment: questions Gradify marked" },
  { id: "profile", label: "What my record shows", hint: "The Living Competency Profile" },
  { id: "growth", label: "Proof of Growth", hint: "How my accuracy changed" },
  { id: "packs", label: "Study packs", hint: "Titles and how many cards were checked" },
  { id: "sessions", label: "Review sessions", hint: "How many, and over how long" },
  { id: "latest", label: "Latest", hint: "The most recent thing I did" },
];
/** What a Proof page holds: only the picked fields, plain text and numbers, no ids or account details. */
export function proofSnapshot({ ev = [], reviews = [], attempts = [], names = {}, subject = null, now = Date.now() } = {}, fields = []) {
  const want = new Set(fields), snap = { made: new Date(now).toISOString().slice(0, 10) };
  if (want.has("assessed")) { const a = assessedSummary(attempts, { names }); snap.assessed = a.all ? { line: a.all.line, subjects: a.subjects.slice(0, 6).map((x) => x.line), grade: "assessment" } : null; }
  if (want.has("profile")) snap.profile = livingProfile({ ev, reviews, subject, now });
  if (want.has("growth")) { const g = proofOfGrowth(reviews, { now }); snap.growth = g ? g.line : null; snap.spark = growthSpark(reviews, { now }).map((x) => (x == null ? null : Math.round(x * 100))); }
  if (want.has("packs")) snap.packs = ev.filter((e) => e.type === "pack_completed").slice(0, 20).map((e) => ({ title: String(e.title).slice(0, 80), items: e.metrics?.items || 0, checked: Boolean(e.metrics?.checked), grade: e.grade }));
  if (want.has("sessions")) {
    const s = ev.filter((e) => e.type === "drill_completed");
    snap.sessions = s.length ? { n: s.length, answers: s.reduce((a, e) => a + (e.metrics?.items || 0), 0), since: new Date(Math.min(...s.map((e) => e.at))).toISOString().slice(0, 10), grade: "self" } : null;
  }
  if (want.has("latest")) { const l = latestArtifact(ev); snap.latest = l ? { title: String(l.title).slice(0, 80), type: l.type, day: new Date(l.at).toISOString().slice(0, 10), grade: l.grade } : null; }
  return snap;
}
