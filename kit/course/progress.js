// Course progress across devices: the course keeps its progress on the device (localStorage) and, when the
// learner is signed in, a copy in the account (the course_progress table, one row per learner per course).
// Two copies can drift (two devices, or offline use), so they are merged rather than overwritten: nothing
// completed on either device is ever lost. Assessment attempts are left out: they have their own table.

import { newer as newerRecord, trimHighlights } from "./reading.js";

const later = (a, b) => (b && (!a || b > a) ? b : a);
const union = (a = {}, b = {}, pick = (x, y) => x ?? y) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = k in out ? pick(out[k], v) : v;
  return out;
};
// spaced-review state: keep the card that has been reviewed more, then the one due later
const card = (x, y) => ((y.reps || 0) > (x.reps || 0) || ((y.reps || 0) === (x.reps || 0) && (y.due_at || "") > (x.due_at || "")) ? y : x);
const quiz = (x, y) => ({ best: Math.max(x.best || 0, y.best || 0), pass: !!(x.pass || y.pass), t: Math.max(x.t || 0, y.t || 0) });
// workspace cases (legal reasoning, clinical simulation): best score wins; the higher attempt count and the latest result are kept
const ws = (x, y) => ({ best: Math.max(x.best || 0, y.best || 0), runs: Math.max(x.runs || 0, y.runs || 0), last: (y.at || 0) > (x.at || 0) ? y.last : x.last, at: Math.max(x.at || 0, y.at || 0) });
const dedupe = (list, key) => { const seen = new Set(); return list.filter((x) => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; }); };

// the part of the course state that goes to the account
export function cloudCopy(S) {
  const { attempts, outbox, sync, ...rest } = S;   // attempts have their own table; outbox and sync status are per device
  return rest;
}

// merge two copies of the course state. Completion records are unions; settings come from the copy
// changed more recently (S.updated, set on every save).
// keep the 60 most recent reading positions
const trimPos = (p = {}) => Object.fromEntries(Object.entries(p).sort((a, b) => (b[1]?.t || 0) - (a[1]?.t || 0)).slice(0, 60));

export function mergeProgress(local = {}, cloud = {}) {
  const newer = (cloud.updated || 0) > (local.updated || 0) ? cloud : local;
  const first = (x, y) => Math.min(x, y); // timestamps: keep when it first happened
  const mocks = union(local.mocks, cloud.mocks, (x, y) => dedupe([...x, ...y], (m) => JSON.stringify(m)));
  return {
    ...local,
    done: union(local.done, cloud.done, first),
    chests: union(local.chests, cloud.chests, first),
    solved: union(local.solved, cloud.solved, first),
    weekly: union(local.weekly, cloud.weekly),
    saved: union(local.saved, cloud.saved),
    drafts: union(local.drafts, cloud.drafts),
    quiz: union(local.quiz, cloud.quiz, quiz),
    ws: union(local.ws, cloud.ws, ws),
    cards: union(local.cards, cloud.cards, card),
    // blind spots (kit/learning/blindspots.js): each missed question's record, the more recently changed one wins
    miss: union(local.miss, cloud.miss, (x, y) => ((y?.t || y?.at || 0) > (x?.t || x?.at || 0) ? y : x)),
    // lesson time (kit/course/lesson-time.js): the larger record wins, so copies merged again and again never double count
    time: union(local.time, cloud.time, (x, y) => ({ s: Math.max(x.s || 0, y.s || 0), v: Math.max(x.v || 0, y.v || 0), depth: Math.max(x.depth || 0, y.depth || 0), first: Math.min(x.first || Infinity, y.first || Infinity), last: Math.max(x.last || 0, y.last || 0) })),
    mocks,
    // bookmarks: + time when added, − time when removed; the latest change wins, so a removal isn't undone by the other copy
    marks: union(local.marks, cloud.marks, (x, y) => (Math.abs(y) > Math.abs(x) ? y : x)),
    // section bookmarks work the same way; highlights (and their removal) keep the newer record of each
    secmarks: union(local.secmarks, cloud.secmarks, (x, y) => (Math.abs(y) > Math.abs(x) ? y : x)),
    hl: trimHighlights(union(local.hl, cloud.hl, newerRecord)),
    // recently viewed lessons: newest visit to each, newest first
    // where each lesson was being read (kit/course/course.js resumeSec): the newer position wins, so another device
    // picks up at the same section
    pos: trimPos(union(local.pos, cloud.pos, (x, y) => ((y?.t || 0) > (x?.t || 0) ? y : x))),
    recent: dedupe([...(local.recent || []), ...(cloud.recent || [])].sort((a, b) => b.t - a.t), (r) => r.id).slice(0, 20),
    log: dedupe([...(local.log || []), ...(cloud.log || [])], (e) => `${e.t}|${e.k}|${e.id}`).sort((a, b) => a.t - b.t),
    goal: newer.goal ?? local.goal, path: newer.path ?? null,
    open: newer.open || [], closed: newer.closed || [],
    attempts: local.attempts || [],
    updated: later(local.updated, cloud.updated) || 0,
  };
}

// ---------- assessment attempts across devices ----------
// Attempts are uploaded one row per answer (assessment_attempts), and downloaded again on other devices so
// mastery, Revisit and Your plan see every answer. Each attempt has a unique id, so uploads can be retried
// safely: a row that already exists is ignored, never duplicated.
export const ATTEMPT_CAP = 2000;
export function mergeAttempts(local = [], cloud = [], cap = ATTEMPT_CAP) {
  const byId = new Map();
  for (const a of [...local, ...cloud]) if (a?.id && !byId.has(a.id)) byId.set(a.id, a);
  const all = [...byId.values()].sort((x, y) => String(x.at).localeCompare(String(y.at)));
  return all.length > cap ? all.slice(all.length - cap) : all;
}
// the outbox: ids of attempts not yet confirmed in the account. Kept with the course state on this device, so a
// failed or interrupted upload is retried on the next visit, when the connection returns, or after sign-in.
export function queueAttempt(S, id) { S.outbox = [...new Set([...(S.outbox || []), id])]; return S; }
export function outboxAttempts(S) { const ids = new Set(S.outbox || []); return (S.attempts || []).filter((a) => ids.has(a.id)); }
export function confirmAttempts(S, ids) {
  const done = new Set(ids), have = new Set((S.attempts || []).map((a) => a.id));
  // forget ids that were confirmed, and ids whose attempt has aged out of the device copy (nothing left to send)
  S.outbox = (S.outbox || []).filter((id) => !done.has(id) && have.has(id));
  return S;
}

/**
 * A question that gained a permanent id keeps the learner's solved mark: a mark saved under its legacy key
 * ("<lesson id>#<index>", "<lesson id>#t<index>") moves to the id, and the legacy key is removed, so the question is
 * never counted twice. A mark already under the id wins, and the leftover legacy mark is removed. items: [{ key, legacy }]. Returns whether anything moved.
 */
export function carrySolved(items, solved) {
  let moved = false;
  for (const it of items) if (it.key !== it.legacy && solved[it.legacy]) {
    // a leftover legacy mark beside the id's own would count the question twice: the id's mark is kept
    if (!solved[it.key]) solved[it.key] = solved[it.legacy];
    delete solved[it.legacy]; moved = true;
  }
  return moved;
}
