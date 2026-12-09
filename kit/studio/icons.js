// The Studio's app icon styles (strategy minutes §24): minimal, geometric, organic, retro and hand-drawn, every one free,
// in any colour. They draw on the same 180 x 180 tile as kit/game/app-icons.js and are stored the same way (ICON_KEY), so
// kit/core/theme-boot.js sets the browser-tab icon from them with no change. A web app can't swap an installed Home Screen
// icon by itself; the Studio says so. The tile colours are fitted so the white motif is at least 3:1 against them.
import { esc } from "../core/text.js";
import { fit, isHex, FALLBACK_BASE } from "./palette.js";

export const ICON_STYLES = [
  { id: "minimal", name: "Minimal", line: "One quiet ring on a flat tile." },
  { id: "geometric", name: "Geometric", line: "Clean shapes, nothing soft." },
  { id: "organic", name: "Organic", line: "Pebbles and leaves, no straight lines." },
  { id: "retro", name: "Retro", line: "Sunset bands and a thick edge." },
  { id: "hand-drawn", name: "Hand-drawn", line: "A wobbly pen line on warm colour." },
];
export const ICON_STYLE_IDS = ICON_STYLES.map((s) => s.id);
const r2 = (n) => Math.round(n * 100) / 100;
// deterministic wobble so a hand-drawn icon is the same every time
const wob = (i, amp = 3) => r2(Math.sin(i * 12.9898) * amp);
const MOTIF = {
  minimal: () => `<circle cx="90" cy="90" r="38" fill="none" stroke="#fff" stroke-width="9"/><circle cx="90" cy="90" r="9" fill="#fff"/>`,
  geometric: () => `<polygon points="90,38 142,128 38,128" fill="#fff" fill-opacity=".92"/><rect x="72" y="92" width="36" height="36" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="6"/>`,
  organic: () => `<path d="M90 142C52 128 44 84 90 38c46 46 38 90 0 104z" fill="#fff" fill-opacity=".92"/><path d="M90 140V70" stroke="#000" stroke-opacity=".3" stroke-width="6" stroke-linecap="round" fill="none"/>`,
  retro: () => [0, 1, 2, 3].map((k) => `<rect x="30" y="${r2(66 + k * 21)}" width="120" height="12" rx="6" fill="#fff" fill-opacity="${r2(1 - k * 0.2)}"/>`).join("") + `<circle cx="90" cy="52" r="16" fill="#fff"/>`,
  "hand-drawn": () => { const pts = Array.from({ length: 13 }, (_, k) => { const a = (k / 12) * Math.PI * 2 - Math.PI / 2; return `${r2(90 + Math.cos(a) * 42 + wob(k))},${r2(90 + Math.sin(a) * 42 + wob(k + 40))}`; }); return `<polyline points="${pts.join(" ")}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 94l14 14 28-32" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`; },
};
const TILE = {
  minimal: (g) => `<rect width="180" height="180" rx="40" fill="${g.a}"/>`,
  geometric: (g) => `<rect width="180" height="180" rx="22" fill="url(#${g.id})"/>`,
  organic: (g) => `<path d="M90 4C150 4 176 30 176 90s-26 86-86 86S4 150 4 90 30 4 90 4z" fill="url(#${g.id})"/>`,
  retro: (g) => `<rect width="180" height="180" rx="40" fill="url(#${g.id})"/><rect x="5" y="5" width="170" height="170" rx="36" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5"/>`,
  "hand-drawn": (g) => `<path d="M14 8Q90 2 168 10Q178 90 170 170Q90 178 10 168Q2 90 14 8z" fill="${g.a}"/>`,
};
/** the icon as an SVG string; a and b are the tile colours (fitted for contrast) */
export function styleIconSvg(style = "minimal", a = FALLBACK_BASE, b = null) {
  const st = ICON_STYLE_IDS.includes(style) ? style : "minimal";
  const ca = fit(isHex(a) ? a : FALLBACK_BASE, ["#ffffff"], 3), cb = fit(isHex(b) ? b : ca, ["#ffffff"], 3), id = `si-${st.replace(/\W/g, "")}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${esc(ca)}"/><stop offset="1" stop-color="${esc(cb)}"/></linearGradient></defs>${TILE[st]({ a: ca, id })}${MOTIF[st]()}</svg>`;
}
