// Lesson presenter, as plain functions (tests/presenter.test.mjs). Nothing here touches the page or the network.
// A slide is { kind: "text", title, body } or { kind: "card", front, back }.

/**
 * Teacher-typed slides → slides. Slides are separated by a line of three dashes; the first line of each is its title,
 * the rest its body. Capped (60 slides, 120-character titles, 800-character bodies) so a paste can't flood the screen.
 */
export function parseSlides(text) {
  return String(text || "").split(/^\s*---+\s*$/m).map((chunk) => chunk.trim()).filter(Boolean).slice(0, 60).map((chunk) => {
    const [first, ...rest] = chunk.split("\n");
    return { kind: "text", title: first.trim().slice(0, 120), body: rest.join("\n").trim().slice(0, 800) };
  });
}

/** the lesson: the teacher's own slides first, then one slide per flashcard (front shown, back on reveal) */
export function buildSlides({ text = "", cards = [], limit = 80 } = {}) {
  const own = parseSlides(text), cs = cards.filter((c) => c?.front && c?.back).map((c) => ({ kind: "card", front: String(c.front), back: String(c.back) }));
  return [...own, ...cs].slice(0, limit);
}

/** picks names at random without repeating until everyone has had a turn, then starts again */
export function picker(names, rand = Math.random) {
  const all = [...new Set(names.filter(Boolean))]; let bag = [];
  return {
    size: all.length,
    left: () => bag.length,
    next() {
      if (!all.length) return null;
      if (!bag.length) bag = [...all];
      return bag.splice(Math.floor(rand() * bag.length), 1)[0];
    },
    reset() { bag = []; },
  };
}

/** random groups of about `size`: nobody is left alone in a group of one (a last single person joins the previous group) */
export function randomGroups(names, size, rand = Math.random) {
  const a = names.filter(Boolean); size = Math.max(2, Math.min(8, Math.round(size) || 4));
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  const out = []; for (let i = 0; i < a.length; i += size) out.push(a.slice(i, i + size));
  if (out.length > 1 && out[out.length - 1].length === 1) out[out.length - 2].push(out.pop()[0]);
  return out;
}

export const fmtTime = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, Math.round(s)) % 60).padStart(2, "0")}`;

/** text sizes (rem) and the two colour schemes; both pairs are well over 7:1 contrast and never rely on red against green */
export const SIZES = [1.6, 2.2, 3, 4, 5.2, 6.5];
export const SCHEMES = { dark: { bg: "#0b1220", fg: "#ffffff", accent: "#ffd23f" }, light: { bg: "#ffffff", fg: "#111111", accent: "#0b4fb3" } };
export const clampSize = (i) => Math.max(0, Math.min(SIZES.length - 1, i));
