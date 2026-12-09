// Gradify app icons the dots board unlocks (kit/game/dots-view.js): each milestone earns an icon drawn in the colour
// the learner picks from the board's palette. Choosing one sets the browser-tab icon on every page at once
// (kit/core/theme-boot.js reads "gradify.appicon"), and the Home Screen icon the next time Gradify is added to it: a
// web app can't swap an installed icon by itself, so the sheet says so plainly.
//   APP_ICONS, unlockedIcons(state), iconSvg(id, hexA, hexB), iconPng(svg) → a 180px PNG data URL
import { esc } from "../core/text.js";

export const ICON_KEY = "gradify.appicon";
/** state: { comebacks, best (longest run, kept for old data), pillar (most of the last 90 days on one habit), evolved (any habit past its
 *  first title), perfect (perfect days this year), days (days in dots this year) } */
export const APP_ICONS = [
  { id: "classic", name: "Classic", how: "Yours from the start", test: () => true },
  { id: "century", name: "Century", how: "100 days in dots in a year", test: (s) => s.days >= 100 },
  { id: "perfect", name: "Perfect week", how: "Seven perfect days in a year", test: (s) => s.perfect >= 7 },
  { id: "comeback", name: "Comeback", how: "Come back from a break, then keep showing up: 30 days in dots after it", test: (s) => s.comebacks >= 1 && s.days >= 30 },
  { id: "pillar", name: "Pillar", how: "60 of the last 90 days on one habit", test: (s) => s.pillar >= 60 },
  { id: "evolved", name: "Evolved", how: "A habit earns its second title", test: (s) => s.evolved },
];
export const unlockedIcons = (s = {}) => new Set(APP_ICONS.filter((x) => x.test({ comebacks: 0, best: 0, pillar: 0, evolved: false, perfect: 0, days: 0, ...s })).map((x) => x.id));

const r2 = (n) => Math.round(n * 100) / 100;
const dot = (x, y, r, o = 1) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="#fff"${o < 1 ? ` fill-opacity="${o}"` : ""}/>`;
// the motifs, on a 180 × 180 tile, white on the colour
const MOTIF = {
  classic: () => [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => dot(54 + j * 36, 54 + i * 36, i === 1 && j === 1 ? 15 : 10, i === 1 && j === 1 ? 1 : 0.55))).join(""),
  century: () => Array.from({ length: 100 }, (_, k) => dot(36 + (k % 10) * 12, 36 + Math.floor(k / 10) * 12, 4.3, 0.45 + 0.55 * ((k % 10) + Math.floor(k / 10) >= 9 ? 1 : 0))).join(""),
  perfect: () => `${Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * Math.PI * 2 - Math.PI / 2; return dot(90 + Math.cos(a) * 46, 90 + Math.sin(a) * 46, 10); }).join("")}<circle cx="90" cy="90" r="20" fill="none" stroke="#fff" stroke-width="5" stroke-opacity=".7"/>`,
  comeback: () => Array.from({ length: 11 }, (_, k) => { const a = Math.PI * 0.15 + (k / 10) * Math.PI * 1.55, rr = 46; return dot(90 + Math.cos(a) * rr, 92 + Math.sin(a) * rr, 5 + k * 0.9, 0.4 + k * 0.06); }).join(""),
  pillar: () => [0, 1, 2, 3, 4].map((k) => dot(90, 140 - k * 25, 8 + k * 1.6, 0.5 + k * 0.125)).join("") + dot(56, 140, 7, 0.35) + dot(124, 140, 7, 0.35),
  evolved: () => dot(50, 112, 9, 0.55) + dot(82, 98, 14, 0.75) + dot(124, 78, 24) + dot(118, 72, 6, 0.6),
};
/** the icon as an SVG string: a rounded tile shaded from a to b, the motif in white */
export function iconSvg(id, a = "#6e56cf", b = "#3e63dd") {
  const m = MOTIF[id] || MOTIF.classic, g = `g${id}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${esc(a)}"/><stop offset="1" stop-color="${esc(b)}"/></linearGradient><radialGradient id="${g}s" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="180" height="180" rx="40" fill="url(#${g})"/><rect width="180" height="180" rx="40" fill="url(#${g}s)"/>${m()}</svg>`;
}
export const svgUrl = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
/** a PNG of the icon (iPhone and iPad want a PNG for the Home Screen) */
export function iconPng(svg, size = 180) {
  return new Promise((resolve) => {
    try {
      const img = new Image(); img.onload = () => { const c = document.createElement("canvas"); c.width = c.height = size; c.getContext("2d").drawImage(img, 0, 0, size, size); try { resolve(c.toDataURL("image/png")); } catch { resolve(null); } };
      img.onerror = () => resolve(null); img.src = svgUrl(svg);
    } catch { resolve(null); }
  });
}
/** keep the choice for every page (theme-boot.js applies it) and apply it here now */
export async function useIcon(id, a, b) {
  if (id === "classic" && !a) { try { localStorage.removeItem(ICON_KEY); } catch { /* fine */ } window.gradifyAppIcon?.(); return; }
  const svg = iconSvg(id, a, b), png = await iconPng(svg);
  try { localStorage.setItem(ICON_KEY, JSON.stringify({ id, colours: [a, b], svg: svgUrl(svg), png })); } catch { /* storage full: this page only */ }
  window.gradifyAppIcon?.();
}
export function currentIcon() { try { return JSON.parse(localStorage.getItem(ICON_KEY) || "null"); } catch { return null; } }
