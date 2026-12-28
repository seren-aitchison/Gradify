// Gradlings: Gradify Learn's own avatar characters, drawn as SVG. Three looks a class can choose (monsters,
// critters, space). Everything is free: no part is locked behind a plan. Pure.

export const THEMES = { monsters: "Gradling monsters", critters: "Gradling critters", space: "Space Gradlings" };
const COLOURS = ["#6c5ce7", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#ec4899", "#84cc16", "#14b8a6"];
export const PARTS = { body: 4, colour: COLOURS.length, eyes: 4, mouth: 4, top: 5, outfit: 4, extra: 5 };
export const PART_NAMES = { body: "Body", colour: "Colour", eyes: "Eyes", mouth: "Mouth", top: "Top", outfit: "Outfit", extra: "Extra" };

const hash = (s) => [...String(s)].reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) >>> 0, 7);
/** the child's choices, filled in from their id so everyone starts with a different one */
export function avatarOf(saved = {}, seed = "") {
  const h = hash(seed);
  return Object.fromEntries(Object.entries(PARTS).map(([k, n], i) => [k, Number.isInteger(saved?.[k]) && saved[k] >= 0 && saved[k] < n ? saved[k] : k === "outfit" || k === "extra" ? 0 : (h >>> (i * 4)) % n]));
}

const BODY = [
  `<path d="M20 62C20 30 32 18 50 18s30 12 30 44c0 22-12 30-30 30S20 84 20 62Z"/>`,
  `<rect x="21" y="22" width="58" height="70" rx="22"/>`,
  `<circle cx="50" cy="56" r="35"/>`,
  `<path d="M50 16 84 80q4 12-9 12H25q-13 0-9-12Z"/>`,
];
const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y + 1}" r="${r * 0.5}" fill="#14141f"/>`;
const EYES = [eye(40, 48, 8) + eye(61, 48, 8), eye(50, 46, 13), eye(34, 50, 6) + eye(50, 40, 7) + eye(66, 50, 6),
  `<path d="M33 49q7-8 14 0M53 49q7-8 14 0" stroke="#14141f" stroke-width="3.5" fill="none" stroke-linecap="round"/>`];
const MOUTH = [`<path d="M38 66q12 13 24 0" stroke="#14141f" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  `<path d="M38 65h24q-2 15-12 15T38 65Z" fill="#14141f"/><path d="M42 65h6v6h-6zm11 0h6v6h-6z" fill="#fff"/>`,
  `<ellipse cx="50" cy="70" rx="6" ry="8" fill="#14141f"/>`, `<path d="M40 68h20" stroke="#14141f" stroke-width="3.5" stroke-linecap="round"/>`];
const TOPS = {
  monsters: ["", `<path d="M30 28 22 6l20 16Zm40 0 8-22-20 16Z"/>`, `<path d="M50 20V6" stroke-width="4" fill="none" stroke="currentColor"/><circle cx="50" cy="6" r="6"/>`, `<path d="m34 24 6-16 6 14 6-18 5 18 8-13 2 17Z"/>`, `<circle cx="28" cy="24" r="10"/><circle cx="72" cy="24" r="10"/>`],
  critters: [`<circle cx="27" cy="27" r="12"/><circle cx="73" cy="27" r="12"/>`, `<ellipse cx="36" cy="14" rx="8" ry="18"/><ellipse cx="64" cy="14" rx="8" ry="18"/>`, `<path d="M22 40 22 10l24 14Zm56 0V10L54 24Z"/>`, `<path d="M28 30C8 30 6 52 16 62l16-24Zm44 0c20 0 22 22 12 32L68 38Z"/>`, ""],
  space: [`<path d="M50 20V4" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="5" r="5" fill="#fde047"/>`, `<circle cx="50" cy="50" r="44" fill="none" stroke="#93c5fd" stroke-width="3"/>`, `<path d="M32 22 26 8m42 14 6-14" stroke="currentColor" stroke-width="3"/><circle cx="26" cy="8" r="5"/><circle cx="74" cy="8" r="5"/>`, `<ellipse cx="50" cy="20" rx="34" ry="8" fill="none" stroke="#f9a8d4" stroke-width="3"/>`, ""],
};
const OUTFITS = ["", `<path d="M26 82q24 12 48 0l-3 9q-21 9-42 0Z" fill="#1d4ed8"/>`, `<path d="M32 80h36v8q-18 6-36 0Z" fill="#dc2626"/><path d="m46 82 4 14 4-14Z" fill="#dc2626"/>`, `<path d="M24 80 8 96l22-4Zm52 0 16 16-22-4Z" fill="#a21caf"/>`];
const EXTRAS = ["", `<g fill="none" stroke="#14141f" stroke-width="2.5"><circle cx="39" cy="48" r="11"/><circle cx="62" cy="48" r="11"/><path d="M50 48h1"/></g>`,
  `<path d="m68 24 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#fde047"/>`, `<path d="M26 30h48l-6-12H32Z" fill="#14141f"/><rect x="20" y="29" width="60" height="5" rx="2" fill="#14141f"/>`,
  `<circle cx="30" cy="64" r="5" fill="#fff6"/><circle cx="70" cy="64" r="5" fill="#fff6"/>`];

export function avatarSvg(saved, seed, theme = "monsters", size = 56) {
  const a = avatarOf(saved, seed), c = COLOURS[a.colour];
  return `<svg class="ln-av" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true" focusable="false">
    <g fill="${c}" color="${c}">${(TOPS[theme] || TOPS.monsters)[a.top]}${BODY[a.body]}</g>${EYES[a.eyes]}${MOUTH[a.mouth]}${OUTFITS[a.outfit]}${EXTRAS[a.extra]}</svg>`;
}
