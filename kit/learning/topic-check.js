// The topic check: what a learner already knows, asked once, when they start a topic (a unit: "Cells"), instead of a
// quick check before every lesson (owner, 1 Dec 2026). Adaptive, and pure so it's tested on its own
// (tests/topic-check.test.mjs); kit/course/course.js draws it at #/check/<unit>.
//
// How it works
//   • A topic's lessons build on each other, so the main belief is where the learner's knowledge ends: the frontier
//     (they know lessons 1..k, not the rest), as a probability for every k. See "The model" below.
//   • Each answer reweights it by Bayes' rule, allowing for lucky guesses (one in the number of options for a
//     multiple choice) and slips. How sure the learner said they were changes the evidence: a right answer marked
//     "Guessing" counts for little, a wrong answer marked "Sure" is a confident misconception, and "I don't know" is
//     strong evidence without a guess in it.
//   • The next question is the one expected to tell the most about where the frontier is (information gain), so a
//     long topic is placed in a few questions, close to a binary search. A lesson's first question is of medium
//     difficulty; a second is harder after a right answer and easier after a wrong one.
//   • It stops when the frontier is placed to within a lesson, when no question would tell it much more, or at the
//     cap (about two questions for every three lessons, at most 15), so a long topic never becomes a long test.
//   • The result sorts each lesson into known (shown in the learner's own answer: they can go straight to its final
//     check), likely (probably known, from the answers around it only), refresh, or new; names the first lesson to
//     start at; lists the misconceptions the wrong answers revealed, confident ones first; and says how well the
//     learner's confidence matched their answers.
// The questions are the lessons' own (any auto-marked type). The caller leaves out each lesson's final check, so
// a lesson is still completed by its own final check, never by the topic check.

export const PRIOR = 0.3;            // a lesson the learner hasn't met: most learners starting a topic don't know most of it
export const SLIP = 0.1;             // knowing it and still answering wrong
export const KNOWN = 0.8, NEW = 0.4; // the bands: known at or above KNOWN, new below NEW, refresh between
const PLACED = 0.85;                 // stop once the frontier is this likely to be on one of two neighbouring places
const MIN_GAIN = 0.04;               // bits: below this a question isn't worth the learner's time
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** the chance of a right answer by luck, from the question's type and options */
export function guessRate(q) {
  const t = q.type || "mcq";
  if (t === "tf") return 0.5;
  if (t === "mcq" || t === "single") return clamp(1 / Math.max(2, q.options || 4), 0.15, 0.5);
  if (t === "ms" || t === "seq" || t === "match") return 0.08;
  return 0.03;                       // a number or a typed answer
}
/** how many questions at most, for a topic of n lessons: about two for every three lessons, at least 5, at most 15 */
export const maxQuestions = (n) => clamp(Math.round(n * 0.7), Math.min(5, n * 2), 15);
/** about how long the check takes, in minutes (about 40 seconds a question) */
export const minutesFor = (n) => Math.max(2, Math.round((maxQuestions(n) * 40) / 60));

/** P(this observation | known) and P(this observation | not known), for a question q */
export function likelihoods(q, { correct = false, confidence = null, dontKnow = false } = {}) {
  if (dontKnow) return [0.05, 0.6];
  let g = guessRate(q), s = SLIP;
  if (correct) {
    if (confidence === 1) g = Math.max(g, 0.6);          // "Guessing": a right answer is mostly luck
    else if (confidence === 3) g *= 0.6;                 // "Sure": a lucky guess is less likely
    return [1 - s, g];
  }
  if (confidence === 3) s = 0.04;                        // "Sure" and wrong: very unlikely from someone who knows it
  return [s, 1 - g];
}
const bayes = (p, [lk, ln], w = 1) => { const a = p * lk ** w, b = (1 - p) * ln ** w; return a + b ? a / (a + b) : p; };

/**
 * A new check for a topic. lessons: [{ id, title, questions: [{ key, d (1-3), type, options, misconceptions? }],
 * prior? }] in the topic's order. Lessons without questions are kept (they're estimated from their neighbours).
 */
export function createCheck(lessons, { max = maxQuestions(lessons.length) } = {}) {
  // the frontier starts even, then takes in what's already known of each lesson (completed, earlier answers) as
  // gentle evidence
  let pi = Array.from({ length: lessons.length + 1 }, () => 1 / (lessons.length + 1));
  lessons.forEach((l, i) => { if (l.prior != null) { const p = clamp(l.prior, 0.05, 0.95); pi = reweigh(pi, i, [p, 1 - p]); } });
  return {
    max, asked: [], pi, w: TIDY,
    lessons: lessons.map((l, i) => ({ id: l.id, title: l.title, i, own: clamp(l.prior ?? PRIOR, 0.02, 0.98), pool: (l.questions || []).slice(), seen: [] })),
  };
}

// The model. A topic's lessons build on each other, so the main belief is where the learner's knowledge ends: a
// "frontier" k, meaning they know lessons 1..k and not the rest (k from 0 to n), held as a probability for each k
// (knowledge space theory, as in adaptive placement tests). Every answer reweights it, allowing for guesses and slips,
// so choosing the most informative question is close to a binary search: a long topic is placed in a few questions.
// Real learners aren't always that tidy (a lesson learned elsewhere, a gap in the middle), so a second model treats
// every lesson on its own. Both are updated by every answer, and each is trusted by how well it has predicted the
// answers so far (Bayesian model averaging): a tidy learner is soon placed by the frontier, an untidy one by their
// answers lesson by lesson.
const TIDY = 0.8;                    // how much the frontier model is trusted before any answer
const lik = (q, a) => likelihoods(q, a);
const reweigh = (pi, i, [lk, ln]) => { const w = pi.map((x, k) => x * (k > i ? lk : ln)), z = w.reduce((a, b) => a + b, 0); return z ? w.map((x) => x / z) : pi; };
const entropy = (pi) => pi.reduce((n, x) => n - (x > 0 ? x * Math.log2(x) : 0), 0);
const beyond = (pi, i) => pi.reduce((n, x, k) => n + (k > i ? x : 0), 0);     // P(frontier past lesson i) = P(knows i)

// the question a lesson would ask next: medium first; then harder after a right answer, easier after a wrong one
function pick(L) {
  const want = !L.seen.length ? 2 : L.seen.at(-1).correct ? 3 : 1;
  return L.pool.slice().sort((a, b) => Math.abs((a.d || 2) - want) - Math.abs((b.d || 2) - want) || (a.d || 2) - (b.d || 2))[0] || null;
}
/** the belief that the learner knows each lesson, 0 to 1 */
export function beliefs(st) {
  return st.lessons.map((L, i) => st.w * beyond(st.pi, i) + (1 - st.w) * L.own);
}
// how sure the check is where the frontier is: the most probability on two neighbouring places
const placed = (pi) => Math.max(...pi.map((_, k) => pi[k] + (pi[k + 1] || 0)));

/** the next question as { lesson, question, gain }, or null when the check is done */
export function nextQuestion(st) {
  if (st.asked.length >= st.max) return null;
  const now = entropy(st.pi);
  let best = null;
  st.lessons.forEach((L, j) => {
    if (L.seen.length >= 2) return;                      // two answers on one lesson is enough for a placement
    const q = pick(L); if (!q) return;
    const yes = lik(q, { correct: true }), no = lik(q, { correct: false });
    // what it would tell each model, weighted by how much each is trusted
    const pc = st.pi.reduce((n, x, k) => n + x * (k > j ? yes[0] : yes[1]), 0);
    const g1 = now - (pc * entropy(reweigh(st.pi, j, yes)) + (1 - pc) * entropy(reweigh(st.pi, j, no)));
    const po = L.own * yes[0] + (1 - L.own) * yes[1], h = (p) => entropy([p, 1 - p]);
    const g2 = h(L.own) - (po * h(bayes(L.own, yes)) + (1 - po) * h(bayes(L.own, no)));
    const gain = st.w * g1 + (1 - st.w) * g2;
    if (!best || gain > best.gain + 1e-9) best = { lesson: L.id, question: q, gain };
  });
  if (!best) return null;
  if (st.asked.length >= Math.min(4, st.lessons.length) && ((st.w > 0.5 && placed(st.pi) >= PLACED) || best.gain < MIN_GAIN)) return null;
  return best;
}

/**
 * Record an answer: { lesson, key, correct, confidence (1 Guessing, 2 Unsure, 3 Sure, or null), dontKnow,
 * misconception (what the chosen wrong option shows, if the question says) }. Returns the same state, updated.
 */
export function answer(st, a) {
  const j = st.lessons.findIndex((L) => L.id === a.lesson); if (j < 0) return st;
  const L = st.lessons[j], q = L.pool.find((x) => x.key === a.key) || { key: a.key };
  const correct = Boolean(a.correct) && !a.dontKnow, l = likelihoods(q, { correct, confidence: a.confidence ?? null, dontKnow: a.dontKnow });
  // how well each model predicted this answer decides how much it is trusted from now on
  const p1 = st.pi.reduce((n, x, k) => n + x * (k > j ? l[0] : l[1]), 0), p2 = L.own * l[0] + (1 - L.own) * l[1];
  st.w = clamp((st.w * p1) / (st.w * p1 + (1 - st.w) * p2), 0.02, 0.98);
  st.pi = reweigh(st.pi, j, l); L.own = clamp(bayes(L.own, l), 0.01, 0.99);
  L.pool = L.pool.filter((x) => x.key !== q.key);
  L.seen.push({ key: q.key, correct, d: q.d || 2 });
  st.asked.push({ lesson: L.id, key: q.key, d: q.d || 2, correct, confidence: a.confidence ?? null, dontKnow: Boolean(a.dontKnow), misconception: a.misconception || null });
  return st;
}

/** what the check found (see the top of this file) */
export function results(st) {
  const ps = beliefs(st);
  const lessons = st.lessons.map((L, i) => {
    L.p = ps[i];
    const shown = L.seen.some((x) => x.correct), missed = L.seen.some((x) => !x.correct);
    // "known" needs the learner's own right answer on that lesson, never a neighbour's
    const status = L.p >= KNOWN ? (shown && !missed ? "known" : shown ? "refresh" : "likely") : L.p >= NEW ? "refresh" : "new";
    return { id: L.id, title: L.title, p: Math.round(L.p * 100) / 100, status, answered: L.seen.length };
  });
  // where to start: the first lesson to refresh or learn (a likely one is quick to go through on the way)
  const start = lessons.find((l) => l.status === "refresh" || l.status === "new") || null;
  const mis = st.asked.filter((a) => !a.correct && a.misconception).sort((a, b) => (b.confidence === 3) - (a.confidence === 3));
  const sure = st.asked.filter((a) => a.confidence === 3), unsure = st.asked.filter((a) => a.confidence === 1);
  return {
    lessons, start: start?.id || null, questions: st.asked.length,
    right: st.asked.filter((a) => a.correct).length,
    known: lessons.filter((l) => l.status === "known").map((l) => l.id),
    misconceptions: [...new Map(mis.map((a) => [a.misconception, { lesson: a.lesson, text: a.misconception, confident: a.confidence === 3 }])).values()],
    calibration: { sure: sure.length, sureRight: sure.filter((a) => a.correct).length, guessed: unsure.length, guessedRight: unsure.filter((a) => a.correct).length },
  };
}

/** the prior for a lesson from what the learner has already done: completed, or their first tries at its questions */
export function priorFor({ done = false, firstTries = [] } = {}) {
  let p = done ? 0.75 : PRIOR;
  for (const t of firstTries.slice(-5)) p = bayes(p, likelihoods({ type: "mcq", options: 4 }, { correct: t }));
  return clamp(p, 0.05, 0.95);
}
