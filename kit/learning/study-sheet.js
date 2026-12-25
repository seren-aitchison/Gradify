// Study sheet: a deck's cards read as a short numbered sheet, with a reading time and a count of the figures worth recalling, and
// a study mode that hides the numbers or the answers until you tap them. Built only from the cards the learner already has; nothing
// is invented. Pure functions, tested in Node (tests/study-sheet.test.mjs).
const FIGURE = /\d[\d,.]*\d(?:\s?(?:%|°C|°|kg|mg|g|km|cm|mm|m|ms|s|J|kJ|N|V|W|Hz|mol|AD|BC))?|\d(?:\s?(?:%|°C|°|kg|mg|g|km|cm|mm|m|ms|s|J|kJ|N|V|W|Hz|mol|AD|BC))?/g;

const words = (t) => String(t ?? "").trim().split(/\s+/).filter(Boolean).length;
export const readingMinutes = (text) => Math.max(1, Math.round(words(text) / 200));

/** text cut into pieces: { t, figure } where figure marks a number, date or measurement */
export function segments(text) {
  const s = String(text ?? ""), out = []; let at = 0;
  for (const m of s.matchAll(FIGURE)) { if (m.index > at) out.push({ t: s.slice(at, m.index), figure: false }); out.push({ t: m[0], figure: true }); at = m.index + m[0].length; }
  if (at < s.length) out.push({ t: s.slice(at), figure: false });
  return out;
}
export const figuresIn = (text) => segments(text).filter((x) => x.figure).length;

/** @param {{ front: string, back: string, topic?: string, suspended?: boolean }[]} cards */
export function sheetOf(cards = []) {
  const points = cards.filter((c) => !c.suspended && String(c.front ?? "").trim() && String(c.back ?? "").trim()).map((c, i) => ({ n: i + 1, front: String(c.front).trim(), back: String(c.back).trim(), topic: c.topic || "" }));
  const text = points.map((p) => `${p.front}. ${p.back}`).join(" ");
  return { points, figures: points.reduce((a, p) => a + figuresIn(p.back), 0), topics: [...new Set(points.map((p) => p.topic).filter(Boolean))], minutes: readingMinutes(text), text };
}
/** the whole sheet as one string to read aloud */
export const readAloud = (sheet) => sheet.points.map((p) => `${p.n}. ${p.front}. ${p.back}`).join("\n");
