// A site's colour harmonies, worked out from its one brand colour the way a colour picker shows them: the colour wheel
// turned by fixed angles at the same saturation and lightness (analogous ±30°, complementary 180°, split complementary
// 150° and 210°, triadic 120° and 240°, tetradic 90°, 180° and 270°, square 60°, 180° and 240°), plus a Tailwind-style
// scale from 50 to 950. Each colour also has a "deep" form, darkened only as far as white words on it need (3:1, the
// WCAG level for large text and shapes), so a card or banner in the harmony keeps readable words.
//
//   import { harmonies, scale, deep, applyHarmony } from "kit/core/harmony.js";
//   harmonies("#69bbff").triadic        → ["#69bbff", "#ff69bb", "#bbff69"]
//   applyHarmony(document.body, "#69bbff")   sets --hx-* custom properties and the gx-harmony class
//
// Docs: docs/DESIGN-SYSTEM.md, "Site harmonies".

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const hex2rgb = (h) => { let s = h.replace("#", ""); if (s.length === 3) s = [...s].map((x) => x + x).join(""); return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255); };
const rgb2hex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, "0")).join("");

export function toHsl(hex) {
  const [r, g, b] = hex2rgb(hex), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}
export function fromHsl(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return rgb2hex(r + m, g + m, b + m);
}
const turn = (hex, deg) => { const [h, s, l] = toHsl(hex); return fromHsl((h + deg + 360) % 360, s, l); };

export function harmonies(hex) {
  const t = (...d) => [hex.toLowerCase(), ...d.map((x) => turn(hex, x))];
  return {
    analogous: [turn(hex, -30), hex.toLowerCase(), turn(hex, 30)],
    complementary: t(180),
    split: t(150, 210),
    triadic: t(120, 240),
    tetradic: t(90, 180, 270),
    square: t(60, 180, 240),
  };
}

const lum = (hex) => { const f = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); const [r, g, b] = hex2rgb(hex).map(f); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

/** The Tailwind-style steps 50 to 950 for a colour: its hue and saturation, lightness from near-white to near-black. */
export function scale(hex) {
  const [h, s] = toHsl(hex), L = [0.96, 0.9, 0.82, 0.71, 0.6, 0.5, 0.42, 0.34, 0.26, 0.18, 0.1];
  return Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((k, i) => [k, fromHsl(h, s, L[i])]));
}

/** The colour darkened (same hue and saturation) only as far as white words on it need: 3:1 by default. */
export function deep(hex, ratio = 3) {
  const [h, s, l] = toHsl(hex);
  // a yellow darkened at its own hue turns olive; the eye reads a dark yellow as amber, so yellows lean towards 34°
  // (amber) as they darken, the further the darker
  const hue = (x) => (h > 40 && h < 75 ? h - (h - 34) * Math.min(1, (l - x) / 0.3) : h);
  for (let x = l; x > 0.05; x -= 0.01) { const c = fromHsl(hue(x), s, x); if (contrast(c, "#ffffff") >= ratio) return c; }
  return fromHsl(hue(0.05), s, 0.05);
}

/** The sherbet form of a colour: the same hue at full, zingy saturation and a light-middle lightness, the way the
 *  Tech course's book covers are coloured (coral, amber, rose, lavender). Greys have no hue of their own, so they
 *  take coral. */
export function sherbet(hex) {
  let [h, s, l] = toHsl(hex);
  if (s < 0.12) h = 8;
  return fromHsl(h, Math.max(s, 0.92), Math.min(0.68, Math.max(0.58, l)));
}

/** A sherbet colour's summer pair: of its own harmonies (the two analogous and the two split complementaries), the
 *  one nearest coral (20°) and, of the rest, the one nearest sunshine (52°). A banner runs from the colour into the
 *  first and glows with the second: blue gets coral and sunshine yellow, indigo gets orange, violet gets pink. */
export function summer(hex) {
  const H = harmonies(hex), pool = [H.analogous[0], H.analogous[2], H.split[1], H.split[2]];
  const gap = (c, t) => { const d = Math.abs(toHsl(c)[0] - t) % 360; return Math.min(d, 360 - d); };
  const near = (list, t) => list.reduce((a, c) => (gap(c, t) < gap(a, t) ? c : a));
  const warm = near(pool, 20);
  return [warm, near(pool.filter((c) => c !== warm), 52)];
}

/** Puts a site's harmony on an element as custom properties (--hx-base, --hx-a1, --hx-a2, --hx-comp, --hx-tri1, --hx-tri2,
 *  --hx-split1, --hx-split2, each with a -d deep form, --hx-50 … --hx-950, and --hx-ink for buttons) and marks it with
 *  the gx-harmony class. */
export function applyHarmony(el, hex) {
  const H = harmonies(hex), S = scale(hex);
  const named = { base: hex, a1: H.analogous[0], a2: H.analogous[2], comp: H.complementary[1], tri1: H.triadic[1], tri2: H.triadic[2], split1: H.split[1], split2: H.split[2] };
  for (const [k, c] of Object.entries(named)) { el.style.setProperty(`--hx-${k}`, c); el.style.setProperty(`--hx-${k}-d`, deep(c)); }
  for (const [k, c] of Object.entries(S)) el.style.setProperty(`--hx-${k}`, c);
  // for small white words (buttons): the base colour darkened to 4.5:1, WCAG AA for body text
  el.style.setProperty("--hx-ink", deep(hex, 4.5));
  // the sherbet set the banners and closing panels are painted with: the site colour and its split complementaries,
  // all at sherbet strength (for a blue: blue, coral, sunshine yellow), plus the sherbet base deep enough for white words
  const sb = sherbet(hex), SB = harmonies(sb).split, SA = harmonies(sb).analogous;
  const [warm, sun] = summer(sb);
  const sweet = { base: sb, s1: SB[1], s2: SB[2], a1: SA[0], a2: SA[2], warm, sun };
  for (const [k, c] of Object.entries(sweet)) el.style.setProperty(`--hx-sb-${k}`, c);
  el.style.setProperty("--hx-sb-ink", deep(sb, 4.5));
  el.style.setProperty("--hx-sb-warm-d", deep(warm, 4.5));
  el.classList.add("gx-harmony");
}
