// The Studio (strategy minutes §24; docs/strategy/ROADMAP.md P56). Pure: no DOM, no storage, so Node can test it.
// Customisation is private and free: a playground with undo and remix. Nothing here is earned, unlocked or paid for.
//   paletteFrom(hex)     one base colour → a readable solid for light and dark pages, and five swatches
//   SOUNDS               the notification sound choices (made on the device, nothing downloaded)
//   PACKS, packsNow(t)   seasonal theme packs: free, offered for a few weeks a year, kept once chosen
//   SLOTS, setSlots      1 to 3 widget slots per card, in the learner's order
//   setupOf / encodeSetup / decodeSetup / remix    Share Setup and Remix: a small JSON of looks only, never account data
// State lives in profiles.learner.studio:
//   { accent, pack, icon, sound, firstMinute, cards: { [cardId]: { colour, pattern, slots: [] } }, prev }
import { lum } from "../core/colour.js";

export const STUDIO_KEY = "gradify.studio";   // this device's copy, read before the first paint (kit/core/theme-boot.js)
export const PATTERNS = ["plain", "dots", "lines", "grid", "waves"];
export const MAX_SLOTS = 3;
const HEX = /^#[0-9a-f]{6}$/i;

// ---------- palette from one base colour ----------
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (a) => `#${a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("")}`;
const toward = (h, to, t) => hex(rgb(h).map((v) => v + (to - v) * t));
const L = (h) => lum(h.slice(1));
export const contrast = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const PAGE = { light: "#f6f6fb", dark: "#000000" };

/**
 * A readable palette from one colour. The solid is the colour moved towards black (light pages) or white (dark pages)
 * only as far as it takes to reach 4.5:1 against the page; its text is white or near-black, whichever reads better.
 */
export function paletteFrom(base = "#6c5ce7") {
  const b = HEX.test(base) ? base.toLowerCase() : "#6c5ce7";
  const fit = (page, to) => { for (let t = 0; t <= 1; t += 0.04) { const c = t ? toward(b, to, t) : b; if (contrast(c, page) >= 4.5) return c; } return to ? "#ffffff" : "#000000"; };
  const on = (c) => (contrast(c, "#ffffff") >= contrast(c, "#14151b") ? "#ffffff" : "#14151b");
  const light = fit(PAGE.light, 0), dark = fit(PAGE.dark, 255);
  return { base: b, light: { solid: light, on: on(light) }, dark: { solid: dark, on: on(dark) },
    swatches: [0.6, 0.3, 0, -0.25, -0.5].map((t) => (t >= 0 ? toward(b, 255, t) : toward(b, 0, -t))) };
}

/** Curated starting points, not a blank page. Every one is free. */
export const CURATED = [
  { id: "ink", name: "Ink", accent: "#4641ff" }, { id: "violet", name: "Violet", accent: "#6c5ce7" },
  { id: "sea", name: "Sea", accent: "#0e98e5" }, { id: "moss", name: "Moss", accent: "#3f9b5a" },
  { id: "clay", name: "Clay", accent: "#c8643b" }, { id: "rose", name: "Rose", accent: "#d6457a" },
  { id: "slate", name: "Slate", accent: "#5b6478" },
];

// ---------- notification sounds ----------
/** Notes in Hz, played on the device with Web Audio. "none" keeps reminders silent. */
export const SOUNDS = [
  { id: "none", name: "None", notes: [] },
  { id: "bell", name: "Soft bell", notes: [784, 1175], wave: "sine" },
  { id: "wood", name: "Wood", notes: [392, 523], wave: "triangle" },
  { id: "glass", name: "Glass", notes: [1319, 1568, 2093], wave: "sine" },
  { id: "hum", name: "Low hum", notes: [196, 247], wave: "triangle" },
];
export const soundOf = (id) => SOUNDS.find((s) => s.id === id) || SOUNDS[0];

// ---------- seasonal packs ----------
// from and to are month-day ("MM-DD"); a window may wrap the new year. Offered while the window is open; a pack the
// learner chose stays theirs after it closes (nothing is taken back).
export const PACKS = [
  { id: "frost", name: "Frost", from: "12-01", to: "01-31", accent: "#3c78d8", pattern: "dots", line: "Cold outside, warm in here." },
  { id: "bloom", name: "Bloom", from: "03-01", to: "04-30", accent: "#d6457a", pattern: "waves", line: "Things are starting to grow." },
  { id: "long-light", name: "Long light", from: "06-01", to: "07-31", accent: "#e0a100", pattern: "lines", line: "Late evenings, light all the way." },
  { id: "new-term", name: "New term", from: "09-01", to: "10-15", accent: "#3f9b5a", pattern: "grid", line: "Fresh pages." },
];
const md = (t) => { const d = new Date(t); return `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const inWindow = (p, m) => (p.from <= p.to ? m >= p.from && m <= p.to : m >= p.from || m <= p.to);
/** The packs on offer now, plus the one the learner already has. */
export const packsNow = (now = Date.now(), have = null) => PACKS.filter((p) => inWindow(p, md(now)) || p.id === have);

// ---------- widget slots per card ----------
export const SLOTS = [
  { id: "momentum", name: "Momentum", what: "Days you showed up in the last 14." },
  { id: "deadline", name: "Next deadline", what: "Days to your next exam or deadline." },
  { id: "latest", name: "Latest in your wallet", what: "The last thing you finished." },
  { id: "companion", name: "Companion", what: "How your rhythm looks, in one face." },
  { id: "pin", name: "Today's one thing", what: "The intention you pinned today." },
  { id: "win", name: "Last win", what: "The last win you saved." },
];
const SLOT_IDS = new Set(SLOTS.map((s) => s.id));
/** Set a card's slots: known widgets only, no repeats, at most three, in the order given. */
export function setSlots(studio = {}, cardId, slots = []) {
  const clean = [...new Set(slots.filter((s) => SLOT_IDS.has(s)))].slice(0, MAX_SLOTS);
  return withCard(studio, cardId, { slots: clean });
}
/** Move a slot one place up (-1) or down (+1). */
export function moveSlot(studio = {}, cardId, id, by) {
  const s = [...(studio.cards?.[cardId]?.slots || [])], i = s.indexOf(id), j = i + by;
  if (i < 0 || j < 0 || j >= s.length) return studio;
  [s[i], s[j]] = [s[j], s[i]];
  return withCard(studio, cardId, { slots: s });
}
export const slotsOf = (studio = {}, cardId) => studio.cards?.[cardId]?.slots || [];

/** A card's look: a colour and a pattern. */
export function setCardLook(studio = {}, cardId, { colour, pattern } = {}) {
  const patch = {};
  if (colour !== undefined) patch.colour = HEX.test(colour || "") ? colour.toLowerCase() : null;
  if (pattern !== undefined) patch.pattern = PATTERNS.includes(pattern) ? pattern : "plain";
  return withCard(studio, cardId, patch);
}
function withCard(studio, cardId, patch) {
  if (!/^[a-z_]{2,24}$/.test(String(cardId || ""))) return studio;
  const cards = { ...(studio.cards || {}) };
  cards[cardId] = { ...(cards[cardId] || {}), ...patch };
  return { ...studio, cards };
}

// ---------- setters with undo ----------
/** Every change keeps the previous look in `prev`, so one tap undoes it. */
export function change(studio = {}, patch = {}) {
  const { prev, ...cur } = studio;
  return { ...cur, ...patch, prev: lookOf(cur) };
}
export const undo = (studio = {}) => (studio.prev ? { ...studio, ...studio.prev, prev: lookOf(studio) } : studio);

// ---------- Share Setup and Remix ----------
// A setup is the look only: accent, pack, icon, sound, and per card a colour, pattern and slot list. Never a name,
// email, wallet item, task, word or count: everything not on this list is dropped, on the way out and on the way in.
export const SETUP_VERSION = 1;
function lookOf(s = {}) {
  const cards = {};
  for (const [id, c] of Object.entries(s.cards || {})) {
    if (!/^[a-z_]{2,24}$/.test(id) || !c || typeof c !== "object") continue;
    const o = {};
    if (HEX.test(c.colour || "")) o.colour = c.colour.toLowerCase();
    if (PATTERNS.includes(c.pattern)) o.pattern = c.pattern;
    const sl = Array.isArray(c.slots) ? [...new Set(c.slots.filter((x) => SLOT_IDS.has(x)))].slice(0, MAX_SLOTS) : [];
    if (sl.length) o.slots = sl;
    if (Object.keys(o).length) cards[id] = o;
  }
  const out = {};
  if (HEX.test(s.accent || "")) out.accent = s.accent.toLowerCase();
  if (PACKS.some((p) => p.id === s.pack)) out.pack = s.pack;
  if (/^[a-z]{3,12}$/.test(s.icon || "")) out.icon = s.icon;
  if (SOUNDS.some((x) => x.id === s.sound)) out.sound = s.sound;
  if (Object.keys(cards).length) out.cards = cards;
  return out;
}
/** The shareable setup: { v, ...look }. */
export const setupOf = (studio = {}) => ({ v: SETUP_VERSION, ...lookOf(studio) });

const b64 = (s) => (typeof btoa === "function" ? btoa(s) : Buffer.from(s, "binary").toString("base64"));
const unb64 = (s) => (typeof atob === "function" ? atob(s) : Buffer.from(s, "base64").toString("binary"));
/** A short code for a setup (URL-safe base64 of its JSON). */
export function encodeSetup(studio = {}) {
  const json = JSON.stringify(setupOf(studio));
  return b64(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
/** A code back to a setup, or null if it isn't one. Anything outside the setup's fields is dropped. */
export function decodeSetup(code = "") {
  const c = String(code).trim().replace(/^.*#\/studio\/remix\//, "");
  if (!c || c.length > 2000 || !/^[A-Za-z0-9_-]+$/.test(c)) return null;
  try {
    const raw = JSON.parse(decodeURIComponent(escape(unb64(c.replace(/-/g, "+").replace(/_/g, "/")))));
    if (!raw || typeof raw !== "object" || raw.v !== SETUP_VERSION) return null;
    return setupOf(raw);
  } catch { return null; }
}
/** Load a shared setup in one tap. The learner's own look is kept in `prev` for undo. */
export function remix(studio = {}, setup) {
  if (!setup) return studio;
  const { v, ...look } = setupOf(setup);
  const keep = { ...studio }; delete keep.prev;
  // a remix replaces the look; the learner's own settings that aren't looks (the First Minute) stay
  const base = { ...keep, accent: undefined, pack: undefined, icon: undefined, sound: undefined, cards: undefined };
  return Object.fromEntries(Object.entries({ ...base, ...look, prev: lookOf(keep) }).filter(([, x]) => x !== undefined));
}

/** The auto-caption for a shared setup image: what it is, never who made it. */
export function captionOf(setup = {}) {
  const pack = PACKS.find((p) => p.id === setup.pack), cur = CURATED.find((c) => c.accent === setup.accent);
  const n = Object.values(setup.cards || {}).reduce((a, c) => a + (c.slots?.length || 0), 0);
  const look = pack ? `the ${pack.name} pack` : cur ? `${cur.name}` : setup.accent ? `my own colour` : "the classic look";
  return `My Gradify setup: ${look}${n ? `, ${n} widget ${n === 1 ? "slot" : "slots"}` : ""}. Remix it if you like it.`;
}

/** A static image of a setup (an SVG string): swatches, a sample card with its pattern, and the caption. No names. */
export function setupImageSvg(setup = {}) {
  const s = setupOf(setup), p = paletteFrom(s.accent || PACKS.find((x) => x.id === s.pack)?.accent || "#6c5ce7");
  const pat = Object.values(s.cards || {})[0]?.pattern || PACKS.find((x) => x.id === s.pack)?.pattern || "plain";
  const card = Object.values(s.cards || {})[0]?.colour || p.light.solid;
  const cap = captionOf(s).replace(/[<>&"]/g, "");
  const motif = { dots: `<pattern id="pt" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="#fff" fill-opacity=".25"/></pattern>`,
    lines: `<pattern id="pt" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="14" fill="#fff" fill-opacity=".18"/></pattern>`,
    grid: `<pattern id="pt" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#fff" stroke-opacity=".22"/></pattern>`,
    waves: `<pattern id="pt" width="40" height="16" patternUnits="userSpaceOnUse"><path d="M0 8q10-8 20 0t20 0" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/></pattern>`, plain: "" }[pat];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080"><defs>${motif}</defs><rect width="1080" height="1080" fill="#f6f6fb"/>`
    + `<rect x="140" y="150" width="800" height="520" rx="48" fill="${card}"/>${motif ? `<rect x="140" y="150" width="800" height="520" rx="48" fill="url(#pt)"/>` : ""}`
    + p.swatches.map((c, i) => `<circle cx="${300 + i * 120}" cy="790" r="44" fill="${c}"/>`).join("")
    + `<text x="540" y="930" text-anchor="middle" font-family="system-ui, sans-serif" font-size="34" fill="#14151b">${cap}</text></svg>`;
}
