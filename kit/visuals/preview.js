// The picture on a Visualise card for something that has no still of its own (a simulation, a computed visual): the
// checked lesson diagram that shows the same idea, so the card foreshadows what you'll explore. Falls back to nothing
// rather than a diagram of something else. Pure: tested in tests/visuals.test.mjs.
//   diagram index: [id, title, lesson, course, alt] rows (scripts/diagram-index.mjs → kit/visuals/diagrams.json)
import { words, stem } from "./find.js";

const STOP = new Set("the and for with from into your you how why what when where which that this these those their its are was were has have can will use using used find work works make makes made one two between about over under each every show shows showing explore explorer simulation simulations experiment experiments tool model models visual real data checks passed own".split(" "));
const keep = (s) => words(s).filter((w) => w.length > 3 && !STOP.has(w));
const same = (a, b) => a === b || stem(a) === stem(b) || (a.length > 5 && b.startsWith(a)) || (b.length > 5 && a.startsWith(b));

const MAX_LABELS = 14;
/** How well a diagram matches the words of a visual's title (and, lightly, its description). Pure. */
export function scoreDiagram(row, titleWords, descWords = []) {
  const t = keep(row[1]), l = keep(row[2]), a = keep(row[4]);
  let s = 0, strong = 0;
  for (const w of titleWords) {
    if (t.some((x) => same(x, w))) { s += 4; strong++; } else if (l.some((x) => same(x, w))) { s += 3; strong++; } else if (a.some((x) => same(x, w))) s += 1;
  }
  for (const w of descWords) if (t.some((x) => same(x, w)) || l.some((x) => same(x, w))) s += 1;
  return { s, strong };
}
/** The best diagram row for a visual {title, sub}, or null when nothing fits well enough. Pure. */
export function diagramFor(v, rows) {
  const tw = keep(v.title);
  if (!tw.length) return null;
  const dw = keep(String(v.sub || "").replace(/^[^·]*·[^·]*·\s*/, "").split(/[:;]/).slice(1).join(" ")).slice(0, 14);
  let best = null;
  for (const row of rows) {
    if ((row[5] ?? 0) > MAX_LABELS) continue;   // too many tiny labels to read on a card
    const { s, strong } = scoreDiagram(row, tw, dw);
    // most of the title's words must appear in the diagram's title or lesson, so a diagram that shares one word of a long title doesn't pass
    if (strong < 2 || strong * 2 <= tw.length || s < 7) continue;
    if (!best || s > best.s) best = { s, row };
  }
  return best ? best.row : null;
}
/** Where a diagram's picture lives, relative to the site root. */
export const diagramSrc = (id, which = "wide") => `kit/diagrams/svg/${id}.${which}.svg`;

// Topic pictures (kit/ui/topic-art.js) are only used when the title itself says what the picture shows. A loose picture
// misleads (a light bulb for any "energy", particles for "pressure", space for "workspace"), so each key has its own test.
const SURE = {
  ecosystem: /ecolog|ecosystem|food web|habitat|biodivers/i, cell: /\bcells?\b|cell biology|organelle/i, mitochondrion: /respiration/i, dna: /\bdna\b|\bgenes?\b|genetic|\bpunnett|inherit/i,
  plant: /photosynth|\bplants?\b|transpir/i, heart: /\bheart\b|cardiac/i, lungs: /gas exchange|\blungs?\b|ventilat/i, blood: /\bblood\b|circulat/i, neuron: /\bneurons?\b|nerve|nervous|synapse|action potential/i,
  enzyme: /enzyme/i, pathogen: /pathogen|infect|immun/i, atom: /\batoms?\b|isotope|electron/i, radiation: /radioactiv|half-life|\bdecay\b/i, circuit: /circuit|\bcurrent\b|resistance|voltage/i,
  magnet: /magnet|induction|generator|transformer/i, waves: /\bwaves?\b|sound|\blight\b|spectrum|optic|\bbeats?\b|harmonic/i, space: /\bplanets?\b|\bstars?\b|orbit|solar system|astronom/i,
  particles: /particle|kinetic theory|states of matter|\bgas(es)?\b/i, forces: /\bforces?\b|momentum|newton|collision|\bmotion\b|velocity|acceleration/i,
};
/** The topic picture for a visual with no matching diagram, from its title alone. Pure. */
export function topicKeyFor(v, scores) {
  const best = scores(v.title, "science").find((x) => SURE[x.key]?.test(v.title));
  return best ? best.key : null;
}

export { sketchFor, SKETCH_KEYS } from "./sketches.js";
