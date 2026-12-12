// A whole palette from one colour (docs/STRATEGY-BUILD-PLAN.md "the Studio"; strategy minutes §24). Pure: no DOM.
// The colour you pick is only the starting point. Every text and control pair is then nudged until it passes WCAG
// contrast, so no choice can make Gradify unreadable: body text 7:1 or better, secondary text 4.5:1, the accent and its
// button text 4.5:1, the two companion colours 3:1 (they only ever decorate). checkPalette() reports each pair.
// Two modes (light, dark), and Soft: quieter, mid-tone, less saturated, for low-stimulation days.
// The values land on the variables kit/styles/base.css already uses (toVars), so everything that follows the theme follows this.

export const FALLBACK_BASE = "#4641ff";   // Gradify's own accent (kit/design/tokens.json)
export const isHex = (v) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);

const clamp = (n, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
export function hexToRgb(hex) { const h = isHex(hex) ? hex.slice(1) : FALLBACK_BASE.slice(1); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
export const rgbToHex = (rgb) => `#${rgb.map((v) => Math.round(clamp(v / 255) * 255).toString(16).padStart(2, "0")).join("")}`;
export function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [((h * 60) + 360) % 360, s, l];
}
export function hslToRgb([h, s, l]) {
  h = ((h % 360) + 360) % 360; s = clamp(s); l = clamp(l);
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}
const hsl = (h, s, l) => rgbToHex(hslToRgb([h, s, l]));
export function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }
const worst = (c, bgs) => Math.min(...bgs.map((b) => contrast(c, b)));

/** Move `colour`'s lightness away from the backgrounds until it clears `min` against every one of them. */
export function fit(colour, bgs, min) {
  const list = [].concat(bgs);
  if (worst(colour, list) >= min) return rgbToHex(hexToRgb(colour));
  const [h, s, l] = rgbToHsl(hexToRgb(colour));
  const meanBg = list.reduce((a, b) => a + luminance(b), 0) / list.length;
  const dir = meanBg > 0.4 ? -1 : 1;
  for (let k = 1; k <= 100; k++) { const c = hsl(h, s, l + dir * k * 0.01); if (worst(c, list) >= min) return c; }
  return dir < 0 ? "#000000" : "#ffffff";
}
const bestOn = (bg) => (contrast("#ffffff", bg) >= contrast("#000000", bg) ? "#ffffff" : "#000000");

/**
 * @param {string} base  a #rrggbb colour
 * @param {{ mode?: "light"|"dark", soft?: boolean }} o
 */
export function paletteFrom(base, { mode = "light", soft = false } = {}) {
  const [h, s0, l0] = rgbToHsl(hexToRgb(base)), dark = mode === "dark";
  const s = soft ? s0 * 0.6 : s0, tint = clamp(s, 0, 0.5);
  let bg, surface, sink;
  if (dark) { bg = hsl(h, tint * 0.4, soft ? 0.13 : 0.07); surface = hsl(h, tint * 0.4, soft ? 0.17 : 0.11); sink = hsl(h, tint * 0.4, soft ? 0.09 : 0.03); }
  else { bg = hsl(h, tint * (soft ? 0.5 : 0.35), soft ? 0.92 : 0.985); surface = hsl(h, tint * 0.2, soft ? 0.96 : 0.998); sink = hsl(h, tint * 0.5, soft ? 0.84 : 0.9); }
  const bgs = [bg, surface];
  const fg = fit(hsl(h, 0.25, dark ? 0.96 : 0.1), bgs, 7);
  const mute = fit(hsl(h, 0.12, dark ? 0.7 : 0.35), bgs, soft ? 5 : 5.5);
  const faint = fit(hsl(h, 0.1, dark ? 0.6 : 0.42), bgs, 4.5);
  const accent = fit(hsl(h, clamp(s, 0.25, 0.95), clamp(l0, 0.3, 0.7)), bgs, 4.5);
  const accentFg = bestOn(accent);
  const [ha, sa, la] = rgbToHsl(hexToRgb(accent));
  const accent2 = fit(hsl(ha + 32, sa, la), bgs, 3), accent3 = fit(hsl(ha + 180, sa * 0.8, la), bgs, 3);   // analogous and complement
  return { mode, soft, base, bg, surface, sink, fg, mute, faint, accent, accentFg, link: accent, accent2, accent3,
    invertBg: fg, invertFg: bg, inkRgb: hexToRgb(dark ? "#f5f5f7" : fg), surfaceRgb: hexToRgb(surface), sinkRgb: hexToRgb(sink) };
}

/** Every pair, its ratio and whether it passes. `ok` is true only when all do. */
export function checkPalette(p) {
  const pairs = [["text on page", p.fg, p.bg, 7], ["text on panels", p.fg, p.surface, 7], ["secondary text on page", p.mute, p.bg, 4.5], ["secondary text on panels", p.mute, p.surface, 4.5],
    ["hint text on page", p.faint, p.bg, 4.5], ["hint text on panels", p.faint, p.surface, 4.5], ["accent on page", p.accent, p.bg, 4.5], ["accent on panels", p.accent, p.surface, 4.5],
    ["button text on accent", p.accentFg, p.accent, 4.5], ["first companion colour on page", p.accent2, p.bg, 3], ["second companion colour on page", p.accent3, p.bg, 3]];
  const checks = pairs.map(([name, a, b, min]) => { const ratio = Math.round(contrast(a, b) * 100) / 100; return { name, ratio, min, pass: ratio >= min }; });
  return { ok: checks.every((c) => c.pass), checks };
}

/** The base.css variables a palette sets (kit/styles/base.css :root). */
export function toVars(p) {
  return { "--bg": p.bg, "--fg": p.fg, "--mute": p.mute, "--faint": p.faint, "--ink-rgb": p.inkRgb.join(", "), "--surface-rgb": p.surfaceRgb.join(", "), "--sink-rgb": p.sinkRgb.join(", "),
    "--invert-bg": p.invertBg, "--invert-fg": p.invertFg, "--accent": p.accent, "--accent-fg": p.accentFg, "--studio-2": p.accent2, "--studio-3": p.accent3 };
}
export const VAR_NAMES = Object.keys(toVars(paletteFrom(FALLBACK_BASE)));
