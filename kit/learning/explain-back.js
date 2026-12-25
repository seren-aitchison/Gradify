// Explain It Back, Teach a Classmate and Question Author, checked against the learner's own notes, on the device.
// Nothing is uploaded and no AI is involved: the check is whether the key words of each point in the notes appear in what
// the learner wrote or said. It tells you what you covered and what you left out; it cannot judge whether you understood
// (the page says so). Pure, so Node tests it (tests/explain-back.test.mjs).
//
//   pointsFromCards(cards, { topic })       [{ id, label, ask, words }]: each flashcard is one point to cover
//   checkExplanation(text, points)          { covered, missing, ratio }
//   checkQuestion({ question, answer }, cards)   { supported, source, words, unsupported }: is the author's answer in the notes?
//   teachSummary(title, result)             the plain-text note to hand a classmate
import { keyWords, plain } from "../maps/build.js";

const stem = (w) => String(w).toLowerCase().slice(0, 5);
const bag = (text) => new Set(keyWords(text).map(stem));
/** at least 60% of a point's key words (and at least one), matched on their first five letters so "diffusing" meets "diffusion" */
const hit = (have, words) => { if (!words.length) return false; const n = words.filter((w) => have.has(stem(w))).length; return n >= Math.max(1, Math.ceil(words.length * 0.6)); };

export function pointsFromCards(cards = [], { topic = null, max = 12 } = {}) {
  const seen = new Set(), out = [];
  for (const c of cards) {
    if (topic && c.topic !== topic) continue;
    const label = plain(c.back), ask = plain(c.front), words = keyWords(`${c.back}`);
    if (!label || !ask || !words.length || seen.has(label.toLowerCase())) continue;
    seen.add(label.toLowerCase()); out.push({ id: c.id ?? out.length, label, ask, words });
    if (out.length >= max) break;
  }
  return out;
}

export function checkExplanation(text, points = []) {
  const have = bag(text), covered = [], missing = [];
  for (const p of points) (hit(have, p.words) ? covered : missing).push(p);
  return { covered, missing, ratio: points.length ? covered.length / points.length : 0 };
}

export function checkQuestion({ question = "", answer = "" } = {}, cards = []) {
  const aw = keyWords(answer);
  if (!plain(question) || !aw.length) return { supported: false, source: null, words: aw, unsupported: aw, reason: "empty" };
  const pool = cards.map((c) => ({ c, have: bag(`${c.front} ${c.back}`) }));
  let best = null, bestN = -1;
  for (const { c, have } of pool) { const n = aw.filter((w) => have.has(stem(w))).length; if (n > bestN) { best = c; bestN = n; } }
  const have = best ? bag(`${best.front} ${best.back}`) : new Set(), unsupported = aw.filter((w) => !have.has(stem(w)));
  const supported = Boolean(best) && bestN >= Math.max(1, Math.ceil(aw.length * 0.6));
  return { supported, source: supported ? { front: plain(best.front), back: plain(best.back) } : null, words: aw, unsupported, reason: supported ? "found" : "not-in-notes" };
}

export function teachSummary(title, { covered = [], missing = [] } = {}) {
  const lines = [`What I just worked out about ${title}:`, ...covered.map((p) => `• ${p.label}`)];
  if (missing.length) lines.push("", "Still to check:", ...missing.map((p) => `• ${p.ask}`));
  return lines.join("\n");
}
