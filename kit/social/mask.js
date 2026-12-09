// Masks (strategy minutes, the social layer): an identity that isn't your face. A mask is a colour, a pattern, a
// shape and a symbol, picked by the learner or rolled from a seed. It's drawn as inline SVG: no image, no upload,
// nothing that identifies anyone. The fingerprint is a small pattern drawn from a Gradify ID token, so two people
// standing together can check that the code on one screen is the one the other scanned.
export const COLOURS = { teal: "#14b8a6", violet: "#8b5cf6", amber: "#f59e0b", rose: "#f43f5e", sky: "#0ea5e9", lime: "#84cc16", slate: "#64748b", coral: "#fb7185" };
export const PATTERNS = { plain: "Plain", dots: "Dots", stripes: "Stripes", rings: "Rings", grid: "Grid" };
export const SHAPES = { circle: "Circle", hexagon: "Hexagon", shield: "Shield", diamond: "Diamond" };
export const SYMBOLS = { leaf: "Leaf", star: "Star", bolt: "Bolt", moon: "Moon", wave: "Wave", peak: "Peak", spark: "Spark", none: "None" };

const keys = (o) => Object.keys(o);
/** A small, stable hash (FNV-1a) of a string: seeds for masks and fingerprints. Not for security. */
export function hash(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const pick = (o, n) => keys(o)[n % keys(o).length];

/** A mask from a seed (a fresh random one if none). */
export function newMask(seed = globalThis.crypto?.getRandomValues ? globalThis.crypto.getRandomValues(new Uint32Array(1))[0] : Math.floor(Math.random() * 2 ** 32)) {
  const h = typeof seed === "number" ? seed >>> 0 : hash(seed);
  return { colour: pick(COLOURS, h), pattern: pick(PATTERNS, h >>> 5), shape: pick(SHAPES, h >>> 11), symbol: pick(SYMBOLS, h >>> 17) };
}
/** Anything unknown falls back, so a stored mask from another version still draws. */
export function cleanMask(m = {}) {
  const d = newMask("gradify");
  return { colour: COLOURS[m.colour] ? m.colour : d.colour, pattern: PATTERNS[m.pattern] ? m.pattern : "plain", shape: SHAPES[m.shape] ? m.shape : "circle", symbol: SYMBOLS[m.symbol] ? m.symbol : "none" };
}

const OUTLINE = {
  circle: '<circle cx="50" cy="50" r="46"/>',
  hexagon: '<path d="M50 4 90 27v46L50 96 10 73V27Z"/>',
  shield: '<path d="M50 4 88 16v32c0 24-17 40-38 48C29 88 12 72 12 48V16Z"/>',
  diamond: '<path d="M50 4 96 50 50 96 4 50Z"/>',
};
const GLYPH = {
  leaf: '<path d="M34 66c0-20 12-32 34-34-1 22-13 34-34 34Zm0 0 18-18"/>',
  star: '<path d="m50 28 6.5 13.5 14.5 2-10.5 10 2.5 14.5L50 61l-13 7 2.5-14.5-10.5-10 14.5-2Z"/>',
  bolt: '<path d="M54 26 36 54h14l-4 20 18-28H50Z"/>',
  moon: '<path d="M58 30a20 20 0 1 0 12 32 16 16 0 0 1-12-32Z"/>',
  wave: '<path d="M28 54c6-8 10-8 16 0s10 8 16 0 10-8 16 0"/><path d="M28 42c6-8 10-8 16 0s10 8 16 0 10-8 16 0"/>',
  peak: '<path d="m26 68 16-26 8 12 8-16 16 30Z"/>',
  spark: '<path d="M50 26v48M26 50h48M33 33l34 34M67 33 33 67"/>',
  none: "",
};
function patternDefs(id, p, ink) {
  const pat = {
    dots: `<circle cx="5" cy="5" r="1.8" fill="${ink}"/>`,
    stripes: `<path d="M0 10 10 0" stroke="${ink}" stroke-width="2.4"/>`,
    rings: `<circle cx="5" cy="5" r="3.2" fill="none" stroke="${ink}" stroke-width="1.2"/>`,
    grid: `<path d="M0 0h10v10" fill="none" stroke="${ink}" stroke-width="1.2"/>`,
  }[p];
  return pat ? `<pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse">${pat}</pattern>` : "";
}
let n = 0;
/** The mask as an SVG string. `label` is its accessible name (the person's display name, never anything else). */
export function maskSvg(mask, { size = 64, label = "Mask" } = {}) {
  const m = cleanMask(mask), fill = COLOURS[m.colour], id = `mk${(n = (n + 1) % 1e6)}`, ink = "rgba(255,255,255,.28)";
  const body = OUTLINE[m.shape];
  return `<svg class="mask" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${String(label).replace(/[&<>"]/g, "")}">
    <defs>${patternDefs(id, m.pattern, ink)}<clipPath id="${id}c">${body}</clipPath></defs>
    <g fill="${fill}">${body}</g>${m.pattern !== "plain" ? `<g clip-path="url(#${id}c)"><rect width="100" height="100" fill="url(#${id})"/></g>` : ""}
    <g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${GLYPH[m.symbol]}</g></svg>`;
}

/** A 5×5 mirrored pattern from a token, for checking a Gradify ID face to face. Colour from the same hash. */
export function fingerprintSvg(token, { size = 48 } = {}) {
  const h = hash(token), h2 = hash(`${token}:2`), fill = Object.values(COLOURS)[h2 % 8];
  let cells = "";
  for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) {
    if (!((h >>> (y * 3 + x)) & 1)) continue;
    for (const cx of x === 2 ? [2] : [x, 4 - x]) cells += `<rect x="${cx * 10 + 1}" y="${y * 10 + 1}" width="8" height="8" rx="2"/>`;
  }
  return `<svg class="fingerprint" viewBox="0 0 52 52" width="${size}" height="${size}" role="img" aria-label="Code check pattern"><g fill="${fill}">${cells}</g></svg>`;
}
