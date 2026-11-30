// Pathways: an optional, suggested sequence of activities across Gradify's tools for one learning objective
// (docs/WORKFLOWS.md). A pathway is never a funnel: it suggests the next step, completes steps by itself when the
// learner does them in whichever tool, and can be reordered, skipped, scheduled, paused, left and done again.
// Pure (tests/workflow.test.mjs); the page parts are kit/ui/workflow.js.
//
//   startFlow("master", ctx)          a pathway for a lesson (ctx: where it came from: course, lesson, topic…)
//   hrefOf(step, ctx)                 where a step happens: the lesson, its questions, the weak topics, a target test…
//   signal(flow, ev)                  something was done somewhere: the matching step completes, with its score
//   current(flow) / progress(flow)    the next step; how far through
//   outcome(flow)                     before and after: the first check's score against the re-test's
//   suggest(state)                    one next action for a lesson, not twenty

/** What a step is, what it's called, and the one line that says why it's there */
export const STEPS = {
  learn: { label: "Learn", verb: "Study the lesson", line: "Read it through, with the diagrams.", icon: "book" },
  check: { label: "Check understanding", verb: "Answer a few questions", line: "See what's gone in.", icon: "target" },
  gaps: { label: "Find the gaps", verb: "See what you misunderstood", line: "Your mistakes and weakest points, in one place.", icon: "alert" },
  revise: { label: "Targeted revision", verb: "Review the cards", line: "Go back over what you got wrong, with the flashcards.", icon: "cards" },
  retest: { label: "Re-test", verb: "Take a short target test", line: "Has it improved?", icon: "bolt" },
  cards: { label: "Make flashcards", verb: "Make your own cards", line: "From the lesson, ready to edit.", icon: "cards" },
  map: { label: "Make a mind map", verb: "Map it out", line: "The lesson's ideas, ready to arrange.", icon: "grid" },
  quiz: { label: "Timed quiz", verb: "Against the clock", line: "A minute a question, like the exam.", icon: "clock" },
  notes: { label: "Write notes", verb: "In your own words", line: "A page that remembers it came from this lesson.", icon: "notes" },
};

/** Ready-made pathways. The first is the one Gradify suggests for a lesson. */
export const TEMPLATES = [
  { id: "master", name: "Master this lesson", line: "Learn it, check it, fix the gaps, prove it.", steps: ["learn", "check", "gaps", "revise", "retest"] },
  { id: "quick", name: "Quick revision", line: "Ten minutes: cards, then a short test.", steps: ["revise", "retest"] },
  { id: "exam", name: "Exam practice", line: "Test first, then work on what it shows.", steps: ["retest", "gaps", "revise", "retest"] },
  { id: "make", name: "Make it my own", line: "Turn the lesson into your own cards and a mind map.", steps: ["learn", "cards", "map", "revise"] },
];
export const templateOf = (id) => TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];

const uid = () => `w${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
// every step has an id of its own, so progress and plan bookings follow the step, wherever it's moved to
const sid = () => `s${Math.random().toString(36).slice(2, 9)}`;
export const stepOf = (k) => ({ id: sid(), k, done: false, at: null, score: null, skipped: false });
/** a pathway saved before steps had ids gets them (once; they're kept from then on) */
// bookings saved as step positions (before ids) become the ids of the steps at those positions
export function withIds(flow) {
  if (!flow) return flow;
  const fine = flow.steps?.every((s) => s.id) && (flow.booked || []).every((b) => typeof b === "string");
  if (fine) return flow;
  const steps = (flow.steps || []).map((s, i) => (s.id ? s : { ...s, id: `${flow.id}-${i}` }));
  const booked = [...new Set((flow.booked || []).map((b) => (typeof b === "number" ? steps[b]?.id : b)).filter(Boolean))];
  return { ...flow, steps, ...(flow.booked ? { booked } : {}) };
}

/**
 * A new pathway. ctx: { site, course (name), coursePath, slug, lesson (id), lessonTitle, unit, topic, spec: [ids],
 * tests: encoded target test for the lesson, app (the study app's path) }
 */
export function startFlow(tid, ctx = {}, { steps = null, now = Date.now(), title = null } = {}) {
  const t = templateOf(tid);
  return { id: uid(), tid: t.id, title: title || `${t.name}: ${ctx.lessonTitle || ctx.topic || ctx.course || "your topic"}`, ctx: { ...ctx }, steps: (steps || t.steps).filter((k) => STEPS[k]).map(stepOf), status: "active", t: now, startedAt: now };
}

/** the index of the next step to do (skipped and done ones are passed), or -1 when every step is through */
export const current = (flow) => (flow?.steps || []).findIndex((s) => !s.done && !s.skipped);
export function progress(flow) {
  const steps = flow?.steps || [], done = steps.filter((s) => s.done || s.skipped).length;
  return { done, total: steps.length, pct: steps.length ? done / steps.length : 0, finished: steps.length > 0 && done === steps.length };
}

/** where a step happens: in the course for course steps, in the study app's tools for the making ones */
export function hrefOf(step, ctx = {}) {
  const k = typeof step === "string" ? step : step?.k, c = ctx.coursePath || "", l = ctx.lesson, app = ctx.app || "/app.html";
  if (k === "learn") return l ? `${c}#/lesson/${l}` : `${c}#/learn`;
  if (k === "check") return l ? `${c}#/lesson/${l}/co-check` : `${c}#/revise`;
  if (k === "gaps") return `${c}#/review/weak`;
  if (k === "revise") return `${c}#/review`;
  if (k === "retest") return ctx.tests ? `${c}#/target/${ctx.tests}` : `${c}#/revise`;
  // making steps go through the lesson (?create=), which opens the tool already set up from it (kit/ui/create.js)
  if (k === "cards" || k === "map" || k === "quiz") return l && c ? `${c}#/lesson/${l}?create=${k}` : `${app}#/tools/${k === "cards" ? "cards/new" : k === "map" ? "map/new" : "quiz/timed"}`;
  if (k === "notes") return l && ctx.rid ? `${app}#/notes/from/${encodeURIComponent(ctx.rid)}?t=${encodeURIComponent(ctx.lessonTitle || "")}` : `${app}#/notes`;
  return c || app;
}

/** is this event about this pathway? A course event must be from its course; a lesson event about its lesson */
// (a course-wide activity, like the weak topics or a card review, belongs to any pathway in that course; a test names
// the lessons it covered, and counts only for theirs)
const about = (flow, ev) => (!ev.coursePath || !flow.ctx.coursePath || ev.coursePath === flow.ctx.coursePath)
  && (!flow.ctx.lesson || (ev.lesson ? ev.lesson === flow.ctx.lesson : ev.lessons ? ev.lessons.includes(flow.ctx.lesson) : true));

/**
 * Something was done, in any tool: ev { k, coursePath, lesson, lessons, score (0–1) }. The first open step of that
 * kind completes; a re-test after a check is the later re-test step, so "before" and "after" stay apart. Returns a
 * new flow (unchanged if nothing matched).
 */
export function signal(flow, ev, now = Date.now()) {
  if (!flow || flow.status === "left" || !ev?.k || !about(flow, ev)) return flow;
  // a skipped step stays skipped: a later result belongs to the next open step of that kind
  const i = flow.steps.findIndex((s) => s.k === ev.k && !s.done && !s.skipped);
  if (i < 0) return flow;
  const steps = flow.steps.map((s, j) => (j === i ? { ...s, done: true, skipped: false, at: now, score: ev.score ?? s.score ?? null } : s));
  const next = { ...flow, steps, t: now };
  if (progress(next).finished) { next.status = "done"; next.doneAt = now; }
  return next;
}

/** the learner says a step is done, or skips it (both move on; only a real result carries a score) */
export const markDone = (flow, i, now = Date.now()) => finishIf({ ...flow, t: now, steps: flow.steps.map((s, j) => (j === i ? { ...s, done: true, at: now } : s)) }, now);
export const skip = (flow, i = current(flow), now = Date.now()) => finishIf({ ...flow, t: now, steps: flow.steps.map((s, j) => (j === i ? { ...s, skipped: true } : s)) }, now);
const finishIf = (f, now) => (progress(f).finished ? { ...f, status: "done", doneAt: now } : f);

// ---------- customising: order, add, remove ----------
export function move(flow, i, dir) {
  const j = i + dir, steps = [...flow.steps];
  if (j < 0 || j >= steps.length) return flow;
  [steps[i], steps[j]] = [steps[j], steps[i]];
  return { ...flow, steps, t: Date.now() };
}
export const removeStep = (flow, i) => (flow.steps.length > 1 ? finishIf({ ...flow, steps: flow.steps.filter((_, j) => j !== i), t: Date.now() }, Date.now()) : flow);
export const addStep = (flow, k) => (STEPS[k] ? { ...flow, steps: [...flow.steps, stepOf(k)], status: flow.status === "done" ? "active" : flow.status, t: Date.now() } : flow);

// ---------- leaving, coming back, doing again ----------
/** leave without losing anything: the steps done stay done, and it can be picked up again */
export const pause = (flow, now = Date.now()) => ({ ...flow, status: "paused", t: now });
export const resume = (flow, now = Date.now()) => ({ ...flow, status: progress(flow).finished ? "done" : "active", t: now });
export const leave = (flow, now = Date.now()) => ({ ...flow, status: "left", t: now });
/** the same sequence again, from the start (a previous pathway reused), for the same or another lesson */
export const duplicate = (flow, ctx = flow.ctx, now = Date.now()) => startFlow(flow.tid, ctx, { steps: flow.steps.map((s) => s.k), now, title: ctx === flow.ctx ? flow.title : null });

// ---------- the outcome ----------
/**
 * How it went: the first check (or first test) against the last re-test, as fractions. change is null until both
 * exist. Steps the learner marked done themselves carry no score, so they never make up a result.
 */
export function outcome(flow) {
  // by when each was done, not where the step sits now: reordering steps never rewrites what happened
  const scored = (flow?.steps || []).filter((s) => s.done && typeof s.score === "number").sort((a, b) => (a.at ?? 0) - (b.at ?? 0));
  const first = scored.find((s) => s.k === "check" || s.k === "retest"), last = [...scored].reverse().find((s) => s.k === "retest" && s !== first);
  const before = first ? first.score : null, after = last ? last.score : null;
  return { before, after, change: before != null && after != null ? Math.round((after - before) * 100) / 100 : null };
}

// ---------- scheduling ----------
/**
 * The steps left, as plan blocks on spaced days: learning and checking together, revision the next day, the re-test
 * a few days later (spacing makes the re-test a real test of memory). Pure: returns [{ day, k, minutes }].
 */
export function schedulePlan(flow, startDay, { minutes = { learn: 25, check: 10, gaps: 10, revise: 15, retest: 10, cards: 15, map: 15, quiz: 15, notes: 20 } } = {}) {
  const gapAfter = { learn: 0, check: 1, gaps: 0, revise: 2, retest: 0, cards: 1, map: 1, quiz: 1, notes: 0 };
  let day = new Date(`${startDay}T12:00:00`), out = [];
  for (const s of flow.steps) {
    if (s.done || s.skipped) continue;
    out.push({ day: ymd(day), k: s.k, minutes: minutes[s.k] || 15 });
    day = new Date(day.getTime() + (gapAfter[s.k] || 0) * 864e5);
  }
  return out;
}
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// ---------- one next action ----------
/**
 * The single most useful next step for a lesson, from what's known: not started → learn; not checked → check;
 * mistakes still open → see the gaps; cards due → revise; otherwise a re-test. st: { done, checked, mistakes, due }
 */
export function suggest(st = {}) {
  if (!st.read && !st.done) return "learn";
  if (!st.checked) return "check";
  if (st.mistakes > 0) return "gaps";
  if (st.due > 0) return "revise";
  return "retest";
}

/** the pathways worth showing: unfinished first (most recent first), then a few finished, never the ones left */
export function listFlows(flows = [], { done = 3 } = {}) {
  const live = flows.filter((f) => f.status === "active" || f.status === "paused").sort((a, b) => b.t - a.t);
  const finished = flows.filter((f) => f.status === "done").sort((a, b) => (b.doneAt || b.t) - (a.doneAt || a.t)).slice(0, done);
  return { live, finished };
}
/** keep the record small: everything live, and the last 20 finished or left */
export function trimFlows(flows = []) {
  const live = flows.filter((f) => f.status === "active" || f.status === "paused");
  const rest = flows.filter((f) => !live.includes(f)).sort((a, b) => b.t - a.t).slice(0, 20);
  return [...live, ...rest];
}
