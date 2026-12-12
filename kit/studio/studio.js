// The Studio's model (docs/STRATEGY-BUILD-PLAN.md "the Studio"; strategy minutes §24, §7). Pure: no DOM, no storage.
//   "Customisation is a gift you give yourself, not a signal you send." Every option here is free, curated (nothing is a
//   blank page), previewed live and undoable. It lives in the learner's private space: learner.studio.
//   curated themes · a palette from one colour (kit/studio/palette.js) · Soft mode · card visuals · widget slots
//   app icon styles (kit/studio/icons.js) · a notification sound · seasonal packs · Share Setup and Remix
// A setup has no name, photo or wallet data in it, ever: share()/decode() keep to a fixed list of fields.
import { paletteFrom, checkPalette, toVars, isHex, hexToRgb, rgbToHsl, FALLBACK_BASE } from "./palette.js";
import { ICON_STYLE_IDS } from "./icons.js";
import { WIDGET_IDS, WIDGETS } from "./widgets.js";
import { esc } from "../core/text.js";

export const THEMES = [
  { id: "indigo", name: "Indigo", base: "#4641ff", mood: "Gradify's own colour." },
  { id: "moss", name: "Moss", base: "#3f7d58", mood: "Green and unhurried." },
  { id: "clay", name: "Clay", base: "#b4533a", mood: "Warm earth." },
  { id: "dusk", name: "Dusk", base: "#6b4fa3", mood: "Quiet purple evenings." },
  { id: "sea-glass", name: "Sea glass", base: "#2a8a8a", mood: "Cool and clear." },
  { id: "rose", name: "Rose", base: "#b8416a", mood: "Soft but definite." },
  { id: "graphite", name: "Graphite", base: "#4b5563", mood: "Almost no colour." },
  { id: "sunlit", name: "Sunlit", base: "#b7791f", mood: "Late-afternoon gold." },
];
export const PATTERNS = [{ id: "none", name: "Plain" }, { id: "dots", name: "Dots" }, { id: "lines", name: "Lines" }, { id: "waves", name: "Waves" }, { id: "leaves", name: "Leaves" }, { id: "grid", name: "Grid" }];
export const TEXTURES = [{ id: "flat", name: "Flat" }, { id: "paper", name: "Paper" }, { id: "grain", name: "Grain" }];
export const SOUNDS = [{ id: "chime", name: "Soft chime" }, { id: "bird", name: "Bird" }, { id: "click", name: "Click" }, { id: "silence", name: "Silence" }];
export const GRIDS = [{ id: "2x2", name: "2 by 2", cols: 2 }, { id: "2x3", name: "2 by 3", cols: 2 }, { id: "3x3", name: "3 by 3", cols: 3 }];
export const MAX_SLOTS = 3;
export const CARD_IDS = ["learn", "qualifications", "habits", "fitness", "wellbeing", "life_admin"];

// Seasonal packs (§24): free, time-limited, one tap to apply or use as a starting point, archived after the season. A pack
// is only a curated Studio setup plus a window of dates; applying one copies it, so it stays yours after the window closes.
// Windows are month/day ranges (inclusive, may wrap the new year). The owner can change them here without touching code elsewhere.
export const PACKS = [
  { id: "autumn-focus", name: "Autumn Focus", line: "Warm tones and leaf motifs.", windows: [[[9, 1], [11, 30]]],
    setup: { theme: "clay", pattern: "leaves", texture: "paper", iconStyle: "organic", soft: false } },
  { id: "exam-calm", name: "Exam Calm", line: "Soft blues and minimal icons.", windows: [[[12, 1], [1, 31]], [[4, 1], [6, 30]]],
    setup: { theme: "sea-glass", base: "#3b6fb6", pattern: "none", texture: "flat", iconStyle: "minimal", soft: true } },
  { id: "summer-reset", name: "Summer Reset", line: "Bright accents and organic shapes.", windows: [[[7, 1], [8, 31]]],
    setup: { theme: "sunlit", base: "#c2410c", pattern: "waves", texture: "flat", iconStyle: "organic", soft: false } },
];
const md = (t) => { const d = new Date(t); return d.getMonth() * 100 + d.getDate() + 100; };
const mdOf = ([m, d]) => (m - 1) * 100 + d + 100;
/** Is this pack in season on `now`? */
export function packOpen(pack, now = Date.now()) {
  const x = md(now);
  return pack.windows.some(([a, b]) => { const lo = mdOf(a), hi = mdOf(b); return lo <= hi ? x >= lo && x <= hi : x >= lo || x <= hi; });
}
/** Packs on offer now, and those archived until their season comes round again. */
export const packsAt = (now = Date.now()) => ({ open: PACKS.filter((p) => packOpen(p, now)), archived: PACKS.filter((p) => !packOpen(p, now)) });

export const DEFAULT = Object.freeze({ v: 1, theme: "indigo", base: null, soft: false, pattern: "none", texture: "flat", iconStyle: "geometric", sound: "chime", ritual: true, cards: {}, widgets: {} });

const pick = (v, list, dflt) => (list.includes(v) ? v : dflt);
const ids = (list) => list.map((x) => x.id);

/** Whatever was saved (or decoded from a shared link), reduced to values the Studio knows. Unknown keys are dropped. */
export function normalise(raw = {}) {
  const r = raw && typeof raw === "object" ? raw : {};
  const cards = {}, widgets = {};
  for (const id of CARD_IDS) {
    const c = r.cards?.[id];
    if (c && typeof c === "object") {
      const o = {}; if (isHex(c.colour)) o.colour = c.colour.toLowerCase(); if (ids(PATTERNS).includes(c.pattern)) o.pattern = c.pattern; if (ids(TEXTURES).includes(c.texture)) o.texture = c.texture;
      if (Object.keys(o).length) cards[id] = o;
    }
    const w = r.widgets?.[id];
    if (w && typeof w === "object") {
      const slots = (Array.isArray(w.slots) ? w.slots : []).filter((s, i, a) => WIDGET_IDS.includes(s) && a.indexOf(s) === i).slice(0, MAX_SLOTS);
      if (slots.length) widgets[id] = { grid: pick(w.grid, ids(GRIDS), "2x2"), slots };
    }
  }
  const out = { v: 1, theme: pick(r.theme, ids(THEMES), DEFAULT.theme), base: isHex(r.base) ? r.base.toLowerCase() : null, soft: Boolean(r.soft),
    pattern: pick(r.pattern, ids(PATTERNS), "none"), texture: pick(r.texture, ids(TEXTURES), "flat"), iconStyle: pick(r.iconStyle, ICON_STYLE_IDS, DEFAULT.iconStyle),
    sound: pick(r.sound, ids(SOUNDS), "chime"), ritual: r.ritual !== false, cards, widgets };
  if (isHex(r.iconA)) out.iconA = r.iconA.toLowerCase();
  if (isHex(r.iconB)) out.iconB = r.iconB.toLowerCase();
  if (typeof r.from === "string" && /^[a-z0-9-]{1,24}$/.test(r.from)) out.from = r.from;
  return out;
}

export const baseOf = (s) => s.base || THEMES.find((t) => t.id === s.theme)?.base || FALLBACK_BASE;

/** The CSS variables for light and dark, and whether every contrast check passed (it always should; the check is the guard). */
export function resolve(raw) {
  const s = normalise(raw), base = baseOf(s);
  const light = paletteFrom(base, { mode: "light", soft: s.soft }), dark = paletteFrom(base, { mode: "dark", soft: s.soft });
  return { studio: s, base, palettes: { light, dark }, vars: { light: toVars(light), dark: toVars(dark) }, ok: checkPalette(light).ok && checkPalette(dark).ok };
}

/** Is there anything to apply? The Studio at its defaults leaves Gradify exactly as it was. */
export const isCustom = (raw) => { const s = normalise(raw); return Boolean(s.base) || s.theme !== "indigo" || s.soft; };

// ---------- widget slots ----------
export const slotsFor = (raw, card) => normalise(raw).widgets[card] || { grid: "2x2", slots: [] };
export function setSlots(raw, card, { grid, slots }) {
  const s = normalise(raw); if (!CARD_IDS.includes(card)) return s;
  const clean = normalise({ widgets: { [card]: { grid, slots } } }).widgets[card];
  const widgets = { ...s.widgets }; if (clean) widgets[card] = clean; else delete widgets[card];
  return { ...s, widgets };
}
export function moveSlot(raw, card, from, to) {
  const cur = slotsFor(raw, card); if (from < 0 || to < 0 || from >= cur.slots.length || to >= cur.slots.length) return normalise(raw);
  const slots = cur.slots.slice(); const [x] = slots.splice(from, 1); slots.splice(to, 0, x);
  return setSlots(raw, card, { grid: cur.grid, slots });
}

// ---------- Share Setup and Remix ----------
const SHARE_KEYS = ["theme", "base", "soft", "pattern", "texture", "iconStyle", "iconA", "iconB", "sound", "cards", "widgets"];
const b64 = (str) => (typeof Buffer !== "undefined" ? Buffer.from(str, "utf8").toString("base64") : btoa(unescape(encodeURIComponent(str)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (c) => { const p = c.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((c.length + 3) % 4); return typeof Buffer !== "undefined" ? Buffer.from(p, "base64").toString("utf8") : decodeURIComponent(escape(atob(p))); };
/** The fields a shared setup carries: looks only. Never a name, photo, wallet data, season, goal or anything about study. */
export function shareable(raw) { const s = normalise(raw); const o = {}; for (const k of SHARE_KEYS) if (s[k] != null) o[k] = s[k]; return o; }
/** A compact code for a link. `id` (12 hex) is only added when the owner has switched on remix notes. */
export function encode(raw, { id = null } = {}) {
  const o = shareable(raw); if (id && /^[a-f0-9]{12}$/.test(id)) o.id = id;
  return b64(JSON.stringify(o));
}
/** Read a code back. Anything wrong with it (too long, not JSON, nothing usable) returns null, never throws. */
export function decode(code) {
  try {
    if (typeof code !== "string" || !code || code.length > 4000 || !/^[A-Za-z0-9_-]+$/.test(code)) return null;
    const o = JSON.parse(unb64(code));
    if (!o || typeof o !== "object" || Array.isArray(o)) return null;
    const keep = {}; for (const k of SHARE_KEYS) if (k in o) keep[k] = o[k];
    if (!Object.keys(keep).length) return null;
    const studio = normalise({ ...keep, from: "remix" });
    return { studio, id: typeof o.id === "string" && /^[a-f0-9]{12}$/.test(o.id) ? o.id : null };
  } catch { return null; }
}
/** One tap on a shared setup: it loads into the Studio as the remixer's own, ritual and other personal toggles at their defaults. */
export const remix = (code) => { const d = decode(code); return d ? { studio: { ...DEFAULT, ...d.studio, ritual: true }, id: d.id } : null; };

const HUES = [[15, "red"], [45, "orange"], [70, "gold"], [165, "green"], [200, "teal"], [255, "blue"], [290, "purple"], [335, "pink"], [361, "red"]];
export const hueName = (hex) => { const [h, s] = rgbToHsl(hexToRgb(hex)); return s < 0.12 ? "grey" : HUES.find(([m]) => h < m)[1]; };
/** "A soft blue setup with 2 widgets." The caption describes the setup, never the person. */
export function caption(raw) {
  const s = normalise(raw), hue = hueName(baseOf(s)), n = new Set(Object.values(s.widgets).flatMap((w) => w.slots)).size;
  const bits = [s.soft ? `a soft ${hue} palette` : `a ${hue} palette`];
  if (s.pattern !== "none") bits.push(`${s.pattern} on the cards`);
  bits.push(`${s.iconStyle} icon`);
  if (n) bits.push(`${n} ${n === 1 ? "widget" : "widgets"}`);
  return `${s.soft ? "A calm setup" : "A Gradify setup"} with ${bits.join(", ")}.`;
}

/** The static image: the dashboard shape, the icon, the colours. No name, photo or data; widget titles only. */
export function shareSvg(raw, iconSvgText = "") {
  const r = resolve(raw), p = r.palettes.light, s = r.studio;
  const inner = iconSvgText.replace(/^\s*<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  const tiles = Object.entries(s.widgets).flatMap(([card, w]) => w.slots.map((id) => ({ card, id }))).slice(0, 9);
  const cols = 3, tw = 300, th = 150, gx = 30, x0 = 90;
  const grid = (tiles.length ? tiles : [{ id: null }, { id: null }, { id: null }]).map((t, i) => {
    const x = x0 + (i % cols) * (tw + gx), y = 700 + Math.floor(i / cols) * (th + gx);
    return `<rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="24" fill="${p.surface}" stroke="${p.faint}" stroke-opacity=".35"/><text x="${x + 24}" y="${y + 88}" font-family="Inter,system-ui,sans-serif" font-size="28" font-weight="600" fill="${p.fg}">${esc(t.id ? WIDGETS[t.id].name : "Empty slot")}</text>`;
  }).join("");
  const sw = [p.accent, p.accent2, p.accent3].map((c, i) => `<circle cx="${130 + i * 110}" cy="560" r="40" fill="${c}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350" role="img" aria-label="${esc(caption(raw))}"><rect width="1080" height="1350" fill="${p.bg}"/>
<text x="90" y="170" font-family="Inter,system-ui,sans-serif" font-size="64" font-weight="700" fill="${p.fg}">${s.soft ? "A calm setup" : "A Gradify setup"}</text>
<text x="90" y="236" font-family="Inter,system-ui,sans-serif" font-size="32" fill="${p.mute}">${esc(caption(raw))}</text>
<g transform="translate(790 320) scale(1.2)">${inner}</g>${sw}${grid}
<text x="90" y="1270" font-family="Inter,system-ui,sans-serif" font-size="28" fill="${p.mute}">Made in the Gradify Studio. Free for everyone.</text></svg>`;
}

/** The private note for the creator ("3 people remixed your setup"). Never a ranking, never who. */
export const remixNote = (n) => (n > 0 ? `${n} ${n === 1 ? "person" : "people"} remixed your setup.` : null);
