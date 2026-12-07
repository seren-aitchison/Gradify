// The 365-day Dot Story as a print: a vector page (SVG in millimetres) for A4 or A3 framing, or an A6 desk card,
// printed (or saved as a PDF) through the browser's own print dialog, so it stays sharp at any size. Ink-friendly
// paper colours; private trackers never count, as everywhere in the story.
//   posterSvg(story, { size, year, name, stats }) → an <svg> string;  printPoster(svg, size) opens it to print
export const POSTER_SIZES = { a4: { name: "A4 poster", w: 210, h: 297 }, a3: { name: "A3 poster", w: 297, h: 420 }, card: { name: "Desk card", w: 148, h: 105 } };
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const RAMP = ["#ece7dd", "#f1dcae", "#e2b45a", "#c4851a", "#93600a"];
import { esc } from "../core/text.js";
const r2 = (n) => Math.round(n * 100) / 100;

/** story: yearInDots(...) ({ months: [[{ d, lvl, perfect, shield, future }]], stats }); paused: Set of days set aside */
export function posterSvg(story, { size = "a4", year = new Date().getFullYear(), stats = [], paused = new Set(), title = "" } = {}) {
  const P = POSTER_SIZES[size] || POSTER_SIZES.a4, card = size === "card", k = P.w / 210;
  const m = card ? 8 : 18 * k, label = card ? 5 : 9 * k, gridW = P.w - 2 * m - label, pitch = gridW / 31, rad = pitch * 0.4;
  const top = card ? 22 : 62 * k, rowGap = card ? pitch * 1.02 : pitch * 1.55;
  let dots = "";
  story.months.forEach((month, i) => {
    const y = top + i * rowGap + pitch / 2;
    dots += `<text x="${r2(m)}" y="${r2(y + rad * 0.55)}" font-size="${r2(pitch * 0.55)}" fill="#8a8378">${MONTHS[i]}</text>`;
    month.forEach((c, j) => {
      const x = m + label + j * pitch + pitch / 2, pz = !c.lvl && paused.has(c.d);
      const fill = c.future ? "#f4f1ea" : pz ? "#dfe3ee" : RAMP[c.lvl] || RAMP[0];
      dots += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(rad)}" fill="${fill}"${c.perfect ? ` stroke="#c4851a" stroke-width="${r2(rad * 0.28)}"` : ""}/>`;
    });
  });
  const gridBottom = top + 11 * rowGap + pitch;
  const head = card
    ? `<text x="${m}" y="${13}" font-size="7" font-weight="700" fill="#1b1915">${esc(title || `${year} in dots`)}</text>`
    : `<text x="${r2(m)}" y="${r2(34 * k)}" font-size="${r2(16 * k)}" font-weight="800" letter-spacing="-.4" fill="#1b1915">${esc(title || `${year} in dots`)}</text>
       <text x="${r2(m)}" y="${r2(44 * k)}" font-size="${r2(5 * k)}" fill="#6b655d">One dot a day. The darker, the more of the day you showed up for.</text>`;
  const sw = (P.w - 2 * m) / Math.max(1, stats.length);
  const foot = card ? "" : stats.map(([n, v], i) => `<text x="${r2(m + i * sw)}" y="${r2(gridBottom + 22 * k)}" font-size="${r2(11 * k)}" font-weight="800" fill="#1b1915">${esc(v)}</text><text x="${r2(m + i * sw)}" y="${r2(gridBottom + 29 * k)}" font-size="${r2(3.8 * k)}" fill="#6b655d">${esc(n)}</text>`).join("");
  const key = card ? "" : `<g transform="translate(${r2(m)} ${r2(P.h - 18 * k)})">${RAMP.map((c, i) => `<circle cx="${r2(i * 6 * k + 2 * k)}" cy="0" r="${r2(2 * k)}" fill="${c}"/>`).join("")}<text x="${r2(32 * k)}" y="${r2(1.4 * k)}" font-size="${r2(3.6 * k)}" fill="#6b655d">less to more · gold ring: a perfect day · blue-grey: set aside</text></g>
    <text x="${r2(P.w - m)}" y="${r2(P.h - 16.6 * k)}" font-size="${r2(3.8 * k)}" text-anchor="end" fill="#8a8378">getgradify.com</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${P.w} ${P.h}" width="${P.w}mm" height="${P.h}mm" font-family="Inter, -apple-system, system-ui, sans-serif"><rect width="${P.w}" height="${P.h}" fill="#fbf9f4"/>${head}${dots}${foot}${key}</svg>`;
}
/** print it: a page sized to the paper, the browser's dialog (where Save as PDF lives). Falls back to a download. */
export function printPoster(svg, size = "a4") {
  const P = typeof size === "object" ? size : POSTER_SIZES[size] || POSTER_SIZES.a4, w = window.open("", "_blank");
  if (!w) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })); a.download = `dot-story-${P.file || size}.svg`; a.click(); return false; }
  w.document.write(`<!DOCTYPE html><html><head><title>My Dot Story</title><style>@page { size: ${P.w}mm ${P.h}mm; margin: 0 } html, body { margin: 0; background: #fbf9f4 } svg { display: block; width: ${P.w}mm; height: ${P.h}mm }</style></head><body>${svg}<script>onload = () => setTimeout(() => print(), 200)<\/script></body></html>`);
  w.document.close();
  return true;
}
