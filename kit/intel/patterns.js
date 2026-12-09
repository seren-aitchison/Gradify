// The Pattern Mirror, the Learning Fingerprint and the Latent Goal Detector (strategy minutes §29; thresholds in §35).
// Pure. These read the learner's own answers and say what they show, as a small question or an experiment, never as a
// verdict: "Try moving tomorrow's drill to 9am?", "Is that where your head is?". Descriptive numbers appear only behind
// "why?". There are no learning-style labels ("visual learner" and the like): only measured things (how fast a topic
// fades, what kind of mistakes, how quickly a slip is fixed).
// Thresholds, as built (listed in docs/strategy/BACKWARDS.md):
//   Pattern Mirror   needs 14+ days of history. Energy: the best and worst 3-hour windows each have 15+ answers and
//                    differ by 10+ points. Avoidance: a topic with 5+ cards due, untouched for 10+ days, while you
//                    studied on 4+ of those days. Motivation: answers per week down three weeks running (each 85% of
//                    the one before or less) from at least 30. Recovery: after 3+ late nights, next-day accuracy is
//                    8+ points lower (next-day answers 8+ each).
//   Fingerprint      a topic's half-life needs 8+ re-answers across at least a day. Error type needs 10+ wrong answers.
//   Latent goal      21 days; a subject you didn't say took 50%+ of study time (60+ minutes) while the one you said
//                    took 25% or less. It is never acted on: the learner confirms, or says it's wrong (nothing for 60 days).
import { offer, sessionsOf, median, mean, tOf, dayOf, pct, DAY } from "./offers.js";

const hourLabel = (h) => (h === 0 ? "midnight" : h === 12 ? "noon" : h < 12 ? `${h}am` : `${h - 12}pm`);

/**
 * @param {{ reviews: object[], concepts?: object[], now?: number }} s
 * @returns {object[]} candidate offers (the caller keeps one), each an experiment or a question
 */
export function patternMirror({ reviews = [], concepts = [], now = Date.now() } = {}) {
  const rows = reviews.map((r) => ({ t: tOf(r), ok: r.rating !== "again" })).filter((r) => Number.isFinite(r.t) && now - r.t <= 60 * DAY).sort((a, b) => a.t - b.t);
  if (!rows.length || now - rows[0].t < 14 * DAY) return [];
  const out = [];
  // energy: the best three-hour window, against the worst
  const win = (h) => Math.floor(h / 3);
  const b = Array.from({ length: 8 }, () => ({ n: 0, ok: 0 }));
  for (const r of rows) { const w = b[win(new Date(r.t).getHours())]; w.n++; if (r.ok) w.ok++; }
  const full = b.map((w, i) => ({ i, n: w.n, acc: w.n ? w.ok / w.n : null })).filter((w) => w.n >= 15 && w.i >= 2);   // from 6am: never a suggestion in the small hours
  if (full.length >= 2) {
    const best = [...full].sort((x, y) => y.acc - x.acc)[0], worst = [...full].sort((x, y) => x.acc - y.acc)[0];
    if (best.acc - worst.acc >= 0.1) {
      const h = best.i * 3 + 1;   // the middle hour of the window
      out.push(offer({ id: "mirror:energy", kind: "mirror", inferred: true, toldBy: "windows", rank: 44, yes: `Try ${hourLabel(h)} tomorrow`, no: "Not for me",
        line: `Try moving tomorrow's drill to ${hourLabel(h)}? It's an experiment: if it doesn't help, nothing changes.`,
        basis: `${pct(best.acc)}% right between ${hourLabel(best.i * 3)} and ${hourLabel(best.i * 3 + 3)}, against ${pct(worst.acc)}% between ${hourLabel(worst.i * 3)} and ${hourLabel(worst.i * 3 + 3)}.`, act: { kind: "experiment", exp: "energy", hour: h } }));
    }
  }
  // avoidance: a topic that's been sitting while the learner studied other things
  const studied = new Set(rows.filter((r) => now - r.t <= 10 * DAY).map((r) => dayOf(r.t)));
  const sitting = concepts.filter((c) => c.due >= 5 && c.lastTested && now - Date.parse(c.lastTested) >= 10 * DAY).sort((p, q) => q.due - p.due)[0];
  if (sitting && studied.size >= 4)
    out.push(offer({ id: `mirror:avoid:${sitting.key}`, kind: "mirror", inferred: true, rank: 46, yes: "Try 5 minutes first", no: "Not now",
      line: `${sitting.name} might feel like a big one. Try 5 minutes on it first thing, before anything else?`, basis: `${sitting.due} cards due, last tested ${Math.round((now - Date.parse(sitting.lastTested)) / DAY)} days ago, while you studied on ${studied.size} of the last 10 days.`,
      act: { kind: "study", href: `#/study/t:${encodeURIComponent(sitting.key)}` } }));
  // motivation: three weeks of fewer answers
  const wk = [3, 2, 1, 0].map((k) => rows.filter((r) => now - r.t >= k * 7 * DAY && now - r.t < (k + 1) * 7 * DAY).length);
  if (wk[0] >= 30 && wk[1] <= wk[0] * 0.85 && wk[2] <= wk[1] * 0.85 && wk[3] <= wk[2] * 0.85) {
    const acc = rows.filter((r) => now - r.t < 7 * DAY && r.ok).length / Math.max(1, wk[3]);
    out.push(offer({ id: "mirror:motivation", kind: "mirror", inferred: true, rank: 38, yes: "Try it", no: "Not now",
      line: "Try starting this week's first session with a topic you haven't touched in a while? A change of order can help.", basis: `Answers per week: ${wk.join(", ")}.${acc >= 0.8 ? " Accuracy is still high." : ""}`, act: { kind: "study", href: "#/study" } }));
  }
  // recovery: next-day accuracy after a late night
  const late = new Set(rows.filter((r) => { const h = new Date(r.t).getHours(); return h >= 23 || h < 3; }).map((r) => dayOf(r.t - (new Date(r.t).getHours() < 3 ? DAY : 0))));
  if (late.size >= 3) {
    const next = (d) => dayOf(Date.parse(`${d}T12:00`) + DAY), byDay = new Map();
    for (const r of rows) { const d = dayOf(r.t), v = byDay.get(d) || { n: 0, ok: 0 }; v.n++; if (r.ok) v.ok++; byDay.set(d, v); }
    const after = [...late].map((d) => byDay.get(next(d))).filter((v) => v && v.n >= 8);
    const other = [...byDay].filter(([d, v]) => v.n >= 8 && !late.has(dayOf(Date.parse(`${d}T12:00`) - DAY))).map(([, v]) => v);
    if (after.length >= 3 && other.length >= 3) {
      const a = mean(after.map((v) => v.ok / v.n)), o = mean(other.map((v) => v.ok / v.n));
      if (o - a >= 0.08) out.push(offer({ id: "mirror:late", kind: "mirror", inferred: true, rank: 47, yes: "Try finishing by 10pm", no: "Not now",
        line: "Try finishing by 10pm tomorrow? After late nights your answers have gone worse the next day.", basis: `${pct(a)}% right the day after a late night, against ${pct(o)}% otherwise (${after.length} late nights).`, act: { kind: "experiment", exp: "earlier", hour: 22 } }));
    }
  }
  return out;
}

/**
 * The Learning Fingerprint, per learner: how fast each topic fades, what kind of slips they are, whether it holds in
 * a different format, how quickly a slip is fixed.
 * @param {{ reviews: object[], cards: object[], ledger?: object[] }} s
 */
export function learningFingerprint({ reviews = [], cards = [], ledger = [] } = {}) {
  const byId = new Map(cards.map((c) => [c.id, c]));
  const topicOf = (id) => { const c = byId.get(id); return c ? `${c.document_id}|${c.topic || "Cards"}` : null; };
  const seq = new Map();
  for (const r of [...reviews].sort((a, b) => tOf(a) - tOf(b))) (seq.get(r.card_id) || seq.set(r.card_id, []).get(r.card_id)).push(r);
  // decay: for re-answers at least a day after the last one, the share right at the average gap gives a half-life
  const per = new Map();
  for (const [id, rs] of seq) {
    const key = topicOf(id); if (!key) continue;
    for (let i = 1; i < rs.length; i++) { const gap = (tOf(rs[i]) - tOf(rs[i - 1])) / DAY; if (gap >= 1) { const v = per.get(key) || { gaps: [], ok: 0 }; v.gaps.push(gap); if (rs[i].rating !== "again") v.ok++; per.set(key, v); } }
  }
  const half = (v) => { const n = v.gaps.length; if (n < 8) return null; const p = Math.min(0.98, Math.max(0.05, v.ok / n)), t = mean(v.gaps); return Math.max(1, Math.min(365, Math.round((t * Math.LN2) / -Math.log(p)))); };
  const topics = [...per].map(([key, v]) => ({ key, n: v.gaps.length, halfLifeDays: half(v) })).filter((t) => t.halfLifeDays != null);
  const all = [...per.values()].reduce((a, v) => ({ gaps: a.gaps.concat(v.gaps), ok: a.ok + v.ok }), { gaps: [], ok: 0 });
  // error type: a fast wrong answer on something known is careless; a slow one, or a sure one, is a misunderstanding
  const med = median(reviews.map((r) => r.ms ?? r.response_ms).filter((x) => x > 0));
  const wrong = reviews.filter((r) => r.rating === "again" && (r.ms ?? r.response_ms) > 0 && med);
  const careless = wrong.filter((r) => (r.ms ?? r.response_ms) < med * 0.5 && r.confidence !== "sure").length;
  const conceptual = wrong.filter((r) => (r.ms ?? r.response_ms) >= med * 1.3 || r.confidence === "sure").length;
  const errors = { total: wrong.length, careless, conceptual, kind: wrong.length < 10 ? null : careless / wrong.length >= 0.55 ? "careless" : conceptual / wrong.length >= 0.55 ? "conceptual" : "mixed" };
  // recovery speed: answers on a card between a miss and the next right answer
  const gaps = [];
  for (const rs of seq.values()) for (let i = 0; i < rs.length; i++) if (rs[i].rating === "again") { let j = i + 1; while (j < rs.length && rs[j].rating === "again") j++; if (j < rs.length) gaps.push(j - i); i = j; }
  const recovery = gaps.length >= 5 ? { avgAnswers: Math.round(mean(gaps) * 10) / 10, n: gaps.length } : null;
  // transfer: the same concept asked in practice questions against flashcards
  const ev = ledger.filter((e) => e.event === "card_answered" && e.concept);
  const by = new Map();
  for (const e of ev) { const v = by.get(e.concept) || { p: [0, 0], c: [0, 0] }, x = e.source === "practice" ? v.p : v.c; x[1]++; if (e.result === "correct") x[0]++; by.set(e.concept, v); }
  const both = [...by.values()].filter((v) => v.p[1] >= 5 && v.c[1] >= 5);
  const transfer = both.length >= 2 ? { delta: mean(both.map((v) => v.p[0] / v.p[1] - v.c[0] / v.c[1])), n: both.length } : null;
  const fp = { topics, overall: { halfLifeDays: half(all) }, errors, recovery, transfer, advice: null };
  fp.advice = fingerprintOffer(fp, wrong, topicOf);
  return fp;
}

/** The chance of recalling something with this half-life after `days` (the decay model; 2^(-days/halfLife)). */
export const retentionAfter = (halfLifeDays, days) => (halfLifeDays > 0 ? 2 ** (-days / halfLifeDays) : null);

function fingerprintOffer(fp, wrong, topicOf) {
  if (fp.errors.kind === "careless")
    return offer({ id: "fingerprint:careful", kind: "fingerprint", inferred: true, rank: 35, yes: "Yes, remind me", no: "No thanks",
      line: "Many of your recent misses were quick answers. Want a small reminder to read each card through before you answer?", basis: `${fp.errors.careless} of ${fp.errors.total} recent misses were answered in under half your usual time.`, act: { kind: "careful" } });
  if (fp.errors.kind === "conceptual") {
    const keys = new Map(); for (const r of wrong) { const k = topicOf(r.card_id); if (k) keys.set(k, (keys.get(k) || 0) + 1); }
    const top = [...keys].sort((a, b) => b[1] - a[1])[0];
    return offer({ id: "fingerprint:reteach", kind: "fingerprint", inferred: true, rank: 36, yes: top ? "Start there" : "OK", no: "Not now",
      line: "Many of your recent misses were slow or sure answers, which can mean the idea needs explaining a different way. Start with the topic that has the most?", basis: `${fp.errors.conceptual} of ${fp.errors.total} recent misses.`, act: top ? { kind: "study", href: `#/study/t:${encodeURIComponent(top[0])}` } : { kind: "ack" } });
  }
  return null;
}

/**
 * The Latent Goal Detector: what you do against what you said. It forms a hypothesis and asks; it never acts on one.
 * @param {{ said: string[], labels?: Record<string,string>, minutes: Record<string, number>, told?: { subject: string, at: number }|null, now?: number }} s
 *   said: the subjects the learner chose (their main site, the subjects they picked); minutes: last 21 days of study per subject
 */
export function latentGoal({ said = [], labels = {}, minutes = {}, told = null, now = Date.now() } = {}) {
  const total = Object.values(minutes).reduce((a, b) => a + b, 0);
  if (!said.length || total < 60) return null;
  const mine = said.reduce((a, s) => a + (minutes[s] || 0), 0);
  const other = Object.entries(minutes).filter(([s]) => !said.includes(s)).sort((a, b) => b[1] - a[1])[0];
  if (!other || other[1] / total < 0.5 || mine / total > 0.25) return null;
  if (told && told.subject === other[0] && now - told.at < 30 * DAY) return null;   // they've already told us
  const name = (s) => labels[s] || s, said0 = name(said[0]);
  return offer({ id: `latent:${other[0]}`, kind: "latent", inferred: true, rank: 42, yes: "That's where my head is", no: "Neither", cooldown: 30,
    line: `Most of your recent study time has gone on ${name(other[0])}, not ${said0}. Is that where your head is, or is ${said0} something you're putting off?`,
    basis: `${pct(other[1] / total)}% of the last 3 weeks went on ${name(other[0])}, and ${pct(mine / total)}% on ${said0}.`,
    act: { kind: "told-focus", subject: other[0] }, alt: { label: `Putting off ${said0}`, act: { kind: "study", href: "#/study/min:2" } } });
}
