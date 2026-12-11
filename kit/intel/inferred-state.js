// State Detection, the Friction Detector and the Unblock Engine (strategy minutes §29; thresholds in §35).
// Pure. Three jobs, one stance: when something is hard, assume the design is wrong, not the learner.
//   detectState  rushed / flow / struggling / avoidance, from how a session is going. It changes what Gradify
//                offers (shorter, quieter, simpler), never what it says about the learner.
//   friction     things the design got wrong: a drill that's too long, a card that keeps coming back wrong, a habit
//                slot that never works. Every line blames the drill, the card or the slot.
//   unblock      the smallest step out of being stuck, and "You opened it. That counts."
// Thresholds, as built (docs/strategy/BACKWARDS.md lists them so the owner can tune them):
//   rushed      8+ answers, median answer under 1.5s, and 2+ misses on cards that are normally easy
//   flow        10+ answers, 80%+ right, median answer 2.5s to 20s, no pause over a minute
//   struggling  6+ answers, under 50% right in the last 6
//   avoidance   3+ starts in 30 minutes with fewer than 3 answers between them
import { offer, median, tOf, DAY, pct } from "./offers.js";

const MIN = 60e3;

/**
 * How the current session is going.
 * @param {{ answers?: { ms?: number, ok: boolean, easy?: boolean, t?: number }[], starts?: number[], now?: number }} s
 *   answers: this session's answers, oldest first; starts: when sessions were opened (session_started)
 * @returns {{ state: "avoidance"|"struggling"|"rushed"|"flow"|null, effects: { suppressPrompts: boolean, noNew: boolean, maxMinutes: number|null, offerReset: boolean, offerSimpler: boolean, twoMinutes: boolean } }}
 */
export function detectState({ answers = [], starts = [], now = Date.now() } = {}) {
  const fx = { suppressPrompts: false, noNew: false, maxMinutes: null, offerReset: false, offerSimpler: false, twoMinutes: false };
  const recentStarts = starts.filter((t) => now - t <= 30 * MIN);
  if (recentStarts.length >= 3 && answers.length < 3) return { state: "avoidance", effects: { ...fx, twoMinutes: true, maxMinutes: 2 } };
  if (answers.length >= 6) {
    const last = answers.slice(-6);
    if (last.filter((a) => a.ok).length / 6 < 0.5) return { state: "struggling", effects: { ...fx, offerReset: true, offerSimpler: true } };
  }
  if (answers.length >= 8) {
    const med = median(answers.map((a) => a.ms));
    const easyMisses = answers.filter((a) => a.easy && !a.ok).length;
    if (med != null && med < 1500 && easyMisses >= 2) return { state: "rushed", effects: { ...fx, noNew: true, maxMinutes: 5 } };
  }
  if (answers.length >= 10) {
    const med = median(answers.map((a) => a.ms)), acc = answers.filter((a) => a.ok).length / answers.length;
    const gaps = answers.filter((a) => a.t).map((a) => a.t).sort((a, b) => a - b).some((t, i, xs) => i && t - xs[i - 1] > MIN);
    if (acc >= 0.8 && med != null && med >= 2500 && med <= 20000 && !gaps) return { state: "flow", effects: { ...fx, suppressPrompts: true } };
  }
  return { state: null, effects: fx };
}

/** The words for a state, always an offer or a plain kindness, never a statement about the learner. */
export function stateLine(state) {
  return ({
    avoidance: "Just 2 minutes. That's all.",
    struggling: "Want a breather, or an easier version of this?",
    rushed: "Shorter for today? Nothing new, just what's due.",
    flow: null,
  })[state] ?? null;
}

/** Reviews → per-session answers for detectState (the latest session), with `easy` from the card. */
export function answersOf(reviews = [], cards = [], gap = 10 * MIN) {
  const byId = new Map(cards.map((c) => [c.id, c]));
  const rows = reviews.map((r) => ({ r, t: tOf(r) })).filter((x) => Number.isFinite(x.t)).sort((a, b) => a.t - b.t);
  const out = [];
  for (let i = rows.length - 1; i >= 0; i--) {
    if (out.length && out[0].t - rows[i].t > gap) break;
    const c = byId.get(rows[i].r.card_id);
    out.unshift({ ms: rows[i].r.ms ?? rows[i].r.response_ms, ok: rows[i].r.rating !== "again", easy: Boolean(c && c.reps >= 3 && ["good", "easy"].includes(c.last_rating)), t: rows[i].t });
  }
  return out;
}

/**
 * The Friction Detector. Returns design problems, each as an offer that blames the design.
 * @param {{ ledger?: object[], reviews?: object[], cards?: object[], habits?: { id: string, name: string, pattern: object|null }[], now?: number, ai?: boolean }} s
 *   habits: from kit/game/habits.js (weekdayPattern); ai: Gradify AI is switched on (rewrites need it)
 */
export function friction({ ledger = [], reviews = [], cards = [], habits = [], now = Date.now(), ai = false } = {}) {
  const out = [];
  // 1. close and reopen: three times in a week a session was stopped and started again within 5 minutes
  const ev = ledger.map((e) => ({ e: e.event, t: tOf(e) })).filter((x) => Number.isFinite(x.t) && now - x.t <= 7 * DAY && (x.e === "session_abandoned" || x.e === "session_started")).sort((a, b) => a.t - b.t);
  let quick = 0; for (let i = 0; i < ev.length - 1; i++) if (ev[i].e === "session_abandoned" && ev[i + 1].e === "session_started" && ev[i + 1].t - ev[i].t <= 5 * MIN) quick++;
  if (quick >= 3) out.push(offer({ id: "friction:short", kind: "friction", inferred: true, rank: 62, yes: "Try 5 minutes", no: "Leave it",
    line: "The drill might be too long right now. Try 5 minutes for a week?", basis: `A session was stopped and reopened within 5 minutes ${quick} times this week.`, act: { kind: "shorten", minutes: 5 } }));
  // 2. the same card wrong three answers running: the card or its explanation may be the problem
  const byCard = new Map();
  for (const r of reviews.filter((x) => now - tOf(x) <= 30 * DAY).sort((a, b) => tOf(a) - tOf(b))) (byCard.get(r.card_id) || byCard.set(r.card_id, []).get(r.card_id)).push(r);
  for (const [id, rs] of byCard) {
    if (rs.length >= 3 && rs.slice(-3).every((r) => r.rating === "again")) {
      const card = cards.find((c) => c.id === id); if (!card || card.suspended) continue;
      out.push(offer({ id: `friction:card:${id}`, kind: "friction", inferred: true, rank: 66, yes: ai ? "Explain it another way" : "Show where it came from", no: "Leave it",
        line: `One card keeps coming back wrong: “${String(card.front || "").slice(0, 80)}”. The way it's worded might be what's getting in the way.`,
        basis: "Its last three answers were all wrong.", act: ai ? { kind: "rewrite", cardId: id } : { kind: "source", cardId: id, href: `#/study/card:${id}` } }));
      break;   // one at a time
    }
  }
  // 3. a habit that slips on the same weekday: the slot is the problem
  for (const h of habits) {
    const p = h.pattern; if (!p || p.even || !p.weakest) continue;
    out.push(offer({ id: `friction:habit:${h.id}:${p.weakest}`, kind: "friction", inferred: true, rank: 55, yes: "Move it", no: "Leave it",
      line: `${p.weakest} may be the wrong slot for “${h.name}”. Move it to another day?`, basis: `Done on ${p.weakHits} of the last ${p.of} ${p.weakest.toLowerCase()}, against ${p.strongHits} ${p.strongest.toLowerCase()}.`, act: { kind: "habit-day", habit: h.id, avoid: p.weakest } }));
    break;
  }
  return out;
}

/** How many times a planned study block has been moved on: the same title, on 3+ past days, never done. */
export function pushedOf(blocks = [], today) {
  const by = new Map();
  for (const b of blocks) if ((b.cal || "study") === "study" && !b.done && b.day < today) { const k = (b.title || "").trim().toLowerCase(); if (k) (by.get(k) || by.set(k, { title: b.title, kind: b.type || b.kind || "study", days: new Set() }).get(k)).days.add(b.day); }
  return [...by.values()].map((x) => ({ title: x.title, kind: x.kind, pushed: x.days.size })).filter((x) => x.pushed >= 3).sort((a, b) => b.pushed - a.pushed);
}

/** The smallest possible step for a task you're stuck on. `kind`: study, review, reading, writing, module or task. */
export function unblock({ title = "it", kind = "task" } = {}) {
  const t = String(title).slice(0, 60);
  const step = {
    module: { line: `Just open ${t}. You don't have to do it.`, cta: "Open it" },
    reading: { line: `Just open ${t}. You don't have to read it.`, cta: "Open it" },
    review: { line: "Just do the first question.", cta: "First question" },
    study: { line: "Just do the first question.", cta: "First question" },
    writing: { line: "Just write one sentence.", cta: "One sentence" },
    task: { line: `Just two minutes on ${t}. Stop when the two minutes are up.`, cta: "Two minutes" },
  }[kind] || { line: `Just open ${t}. You don't have to do it.`, cta: "Open it" };
  return { ...step, done: "You opened it. That counts." };
}

/** An offer for something that has been moved on three or more times (avoidance is a feeling, not a flaw). */
export function unblockOffer(pushed = [], { pace = null } = {}) {
  const p = pushed[0]; if (!p) return null;
  const u = unblock({ title: p.title, kind: p.kind });
  return offer({ id: `unblock:${p.title.toLowerCase().slice(0, 40)}`, kind: "unblock", inferred: true, rank: 58, yes: u.cta, no: "Not today",
    line: `${p.title} has been waiting a while. ${u.line}`, basis: `It has been planned on ${p.pushed} different days and not started.`, act: { kind: "unblock", title: p.title, done: u.done, pace } });
}
