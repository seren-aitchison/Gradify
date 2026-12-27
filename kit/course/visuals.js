// Colour, boxes and small drawings for a concept that would otherwise be a column of plain text, and a map of the
// whole lesson under it (step-by-step lessons, kit/course/course.js). Everything shown is the lesson's own wording:
// a list that names its ideas becomes tiles, prose gets a panel, and the map is drawn from the lesson's concepts.
// Pure: HTML strings only, so it can be tested in Node.
import { lessonHtml, inline, esc } from "./notes.js";

// 48×48 line drawings, tinted by the tile they sit in (.lv-art in kit/styles/course.css)
const c = (x, y, r, fill = "") => `<circle cx="${x}" cy="${y}" r="${r}"${fill ? ' class="f"' : ""}/>`;
const p = (d, fill = "") => `<path d="${d}"${fill ? ' class="f"' : ""}/>`;
export const DOODLES = {
  cell: p("M24 5c11 0 19 7 19 18s-8 20-20 20S5 35 5 24 13 5 24 5z") + c(27, 22, 8, 1) + c(14, 29, 3) + c(31, 35, 2) + c(15, 15, 2),
  dna: p("M15 5c0 13 18 13 18 19S15 30 15 43") + p("M33 5c0 13-18 13-18 19s18 6 18 19") + p("M18 11h12M18 37h12M20 18h8M20 30h8"),
  tree: p("M24 44V30M24 30 12 19M24 30l12-11M12 19 7 9M12 19l7-10M36 19l-7-10M36 19l5-10") + c(7, 8, 3, 1) + c(19, 8, 3, 1) + c(29, 8, 3, 1) + c(41, 8, 3, 1),
  sun: c(24, 24, 9, 1) + p("M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5"),
  loop: p("M39 20a16 16 0 0 0-29-3M9 28a16 16 0 0 0 29 3") + p("M10 8v10h10M38 40V30H28") + c(24, 24, 4, 1),
  atom: c(24, 24, 4, 1) + p("M4 24c0-5 9-9 20-9s20 4 20 9-9 9-20 9S4 29 4 24z") + p("M14 7c4-2 12 4 17 13s7 19 3 21-12-4-17-13S10 9 14 7z"),
  leaf: p("M9 39C7 20 20 8 41 8c0 21-12 33-32 31z", 1) + p("M9 39 30 19M18 30v-9M18 30h10"),
  heart: p("M24 41C8 30 6 22 6 17a9.5 9.5 0 0 1 18-4 9.5 9.5 0 0 1 18 4c0 5-2 13-18 24z", 1) + p("M9 24h9l4-7 5 13 3-6h9"),
  brain: p("M23 9c-5-5-14-1-12 6-7 1-8 11-2 13-3 8 7 14 14 9zM25 9c5-5 14-1 12 6 7 1 8 11 2 13 3 8-7 14-14 9z") + p("M16 20h7M25 28h7"),
  flask: p("M19 6h10M21 6v13L9 39q-2 4 3 4h24q5 0 3-4L27 19V6") + p("M15 30h18l5 9q1 2-2 2H12q-3 0-2-2z", 1),
  chart: p("M7 6v36h36") + p("M13 36V26h6v10M23 36V18h6v18M33 36V11h6v25", 1),
  ruler: p("M6 32 32 6l10 10-26 26z") + p("M13 29l4 4M19 23l3 3M25 17l4 4M31 11l3 3"),
  lens: c(20, 20, 13) + p("M30 30 43 43") + c(20, 20, 5, 1),
  drop: p("M24 5c8 11 14 18 14 25a14 14 0 0 1-28 0c0-7 6-14 14-25z", 1) + p("M17 31a7 7 0 0 0 6 7"),
  bolt: p("M28 4 10 27h11l-3 17 20-25H26z", 1),
  globe: c(24, 24, 19) + p("M5 24h38M24 5c-13 12-13 26 0 38M24 5c13 12 13 26 0 38"),
  germ: c(24, 24, 11, 1) + p("M24 4v9M24 35v9M4 24h9M35 24h9M10 10l6 6M32 32l6 6M38 10l-6 6M16 32l-6 6") + c(21, 21, 2) + c(28, 27, 2),
  gear: c(24, 24, 6, 1) + c(24, 24, 13) + p("M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5"),
  people: c(17, 16, 7, 1) + c(33, 19, 5) + p("M5 41c0-9 5-14 12-14s12 5 12 14M29 30c8-3 14 2 14 11"),
  clock: c(24, 24, 19) + p("M24 12v12l9 6"),
  scales: p("M24 7v34M14 41h20M9 13h30") + p("M9 13 3 27h12zM39 13l-6 14h12z", 1),
  coin: c(24, 24, 19) + p("M30 16c-3-3-12-3-12 3s12 4 12 10-9 7-13 3M24 9v30"),
  sigma: p("M36 13V7H11l15 17-15 17h25v-6"),
  code: p("M16 13 5 24l11 11M32 13l11 11-11 11M28 8l-8 32"),
  shield: p("M24 4 8 10v13c0 10 7 18 16 21 9-3 16-11 16-21V10z") + p("m16 24 6 6 11-12"),
  book: p("M24 12c-5-4-12-5-19-3v30c7-2 14-1 19 3 5-4 12-5 19-3V9c-7-2-14-1-19 3z") + p("M24 12v30"),
};

// first match wins, so the narrower words come before the wider ones
const WORDS = [
  ["flask", /\bsciences?\b/i],
  ["gear", /\b(practice|applications?|uses?)\b/i],
  ["dna", /\b(genes?|genetic\w*|dna|rna|chromosom\w*|inherit\w*|allele)/i],
  ["tree", /\b(evol\w*|natural selection|ancest\w*|species|classif\w*|taxonom\w*|divers\w*)/i],
  ["loop", /\b(homeostasis|feedback|cycles?|equilibri\w*|regulat\w*)/i],
  ["germ", /\b(virus\w*|bacteri\w*|pathogen\w*|microb\w*|infect\w*|diseas\w*)/i],
  ["shield", /\b(immun\w*|safety|protect\w*|secur\w*|risk)/i],
  ["brain", /\b(brain|nerv\w*|neuron\w*|memory|psycholog\w*|cognit\w*|behaviou?r)/i],
  ["heart", /\b(heart|blood|circulat\w*|patient|health|nursing|care)\b/i],
  ["leaf", /\b(plants?|leaf|leaves|photosynth\w*|crops?|agricultur\w*)/i],
  ["sun", /\b(sun|solar|light|energy|heat|thermal|radiation)\b/i],
  ["bolt", /\b(electric\w*|current|voltage|circuits?|charge|power)\b/i],
  ["drop", /\b(water|liquids?|fluids?|osmosis|diffusion|solution)\b/i],
  ["flask", /\b(chemi\w*|reactions?|experiment\w*|enzym\w*|acids?|laborator\w*|method)\b/i],
  ["atom", /\b(atoms?|molecul\w*|particles?|elements?|ions?|nuclear|quantum|physics)\b/i],
  ["cell", /\b(cells?|membrane|organelle\w*|nucleus)\b/i],
  ["globe", /\b(ecosystem\w*|environment\w*|earth|climate|geograph\w*|conservation|world|global)\b/i],
  ["lens", /\b(observ\w*|hypothes\w*|evidence|research|analys\w*|investigat\w*|scope)/i],
  ["chart", /\b(data|statistic\w*|graph\w*|variation|probab\w*|model\w*)\b/i],
  ["ruler", /\b(measur\w*|units?|scale|geometr\w*|length|angle)/i],
  ["sigma", /\b(math\w*|equation\w*|algebra|number\w*|calculat\w*|formula\w*|functions?)\b/i],
  ["code", /\b(code|program\w*|algorithm\w*|software|computer\w*|network\w*)\b/i],
  ["scales", /\b(law|legal|court|justice|ethic\w*|rights?|contract\w*)\b/i],
  ["coin", /\b(money|costs?|price\w*|market\w*|econom\w*|financ\w*|profit|business)\b/i],
  ["people", /\b(people|popul\w*|societ\w*|social|communit\w*|culture\w*|organisms?)\b/i],
  ["clock", /\b(time|rates?|histor\w*|period|century)\b/i],
  ["gear", /\b(system\w*|process\w*|machines?|mechanism\w*|engineer\w*|forces?|motion)\b/i],
];
/** The drawing for a piece of text: the word it opens with decides, then anything else in it. */
export function doodleFor(text, rest = "") {
  for (const t of [text, rest]) { const hit = WORDS.find(([, re]) => re.test(String(t || ""))); if (hit) return hit[0]; }
  return "book";
}
export const art = (name) => `<svg class="lv-art" viewBox="0 0 48 48" aria-hidden="true">${DOODLES[name] || DOODLES.book}</svg>`;

const HUES = 6;
const named = (item) => /^\*\*(.+?)\*\*/.exec(item)?.[1] || null;
/** A list in which every item opens with its **name**: the one kind that reads better as tiles. */
export const isNamedList = (b) => b?.t === "ul" && b.items.length >= 2 && b.items.every(named);

const tiles = (items) => `<ul class="lv-tiles">${items.map((x, i) => {
  const name = named(x), text = x.slice(name.length + 4).replace(/^\s*[:–—-]\s*/, "");
  return `<li class="lv-h${i % HUES}">${art(doodleFor(name, text))}<div><strong>${inline(name)}</strong> <span>${inline(text)}</span></div></li>`;
}).join("")}</ul>`;

/** One concept's explanation, laid out. `title` helps pick the drawing on its opening panel. */
export function conceptHtml(parts = [], title = "") {
  // a figure or something to play with already breaks up the page: leave the prose around it alone
  const drawn = parts.some((b) => b.t === "dg" || b.t === "ix");
  const firstP = parts.findIndex((b) => b.t === "p"), listAt = parts.findIndex((b) => b.t === "ul");
  return parts.map((b, i) => {
    if (isNamedList(b)) return tiles(b.items);
    if (!drawn && b.t === "p" && i === firstP && (listAt < 0 || i < listAt)) return `<div class="lv-panel lv-h0">${art(doodleFor(title, b.x))}<p>${inline(b.x)}</p></div>`;
    if (!drawn && b.t === "p" && listAt >= 0 && i > listAt) return `<div class="lv-link lv-h3"><b>Connect the ideas</b><p>${inline(b.x)}</p></div>`;
    return lessonHtml({ blocks: [b] }).replace(/^<section>|<\/section>$/g, "");
  }).join("");
}

/** The whole lesson as one diagram: its title, each concept joined to it, and the ideas each one names. */
export function lessonMapHtml(title, blocks = [], { current = -1, href = () => "#" } = {}) {
  if (blocks.length < 2) return "";
  const node = (B, i) => {
    const names = B.parts.filter(isNamedList).flatMap((b) => b.items.map(named)).slice(0, 6);
    return `<li class="lv-h${i % HUES}${i === current ? " here" : ""}"><a href="${esc(href(i))}"${i === current ? ' aria-current="step"' : ""}>${art(doodleFor(B.title, B.parts.map((b) => b.x || "").join(" ")))}<span>${inline(B.title || title)}</span></a>${names.length ? `<p>${names.map((n) => `<i>${inline(n.replace(/^(The|An?) (.)/, (m, a, first) => first.toUpperCase()))}</i>`).join("")}</p>` : ""}</li>`;
  };
  return `<figure class="lv-map"><figcaption>The whole lesson</figcaption><p class="lv-hub">${art(doodleFor(title))}<b>${inline(title)}</b></p><ol>${blocks.map(node).join("")}</ol></figure>`;
}
