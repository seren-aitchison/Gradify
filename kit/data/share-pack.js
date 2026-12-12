// Shareable study packs: a pack travels inside its own link (getgradify.com/pack.html#p=…), compressed, so sharing
// needs no account and no server, and the cards never reach Gradify's servers (a link's # part isn't sent).
// The friend who opens it can study the cards there and then, and save them into their own Gradify in one tap.
//
//   { v: 1, t: title, c: [[front, back, topic], …] }   deflate-raw, then base64url
//
// Limits keep links short enough for group chats and QR codes: 60 cards, 280 characters a side.
export const MAX_CARDS = 60, MAX_SIDE = 280, MAX_TITLE = 90;
export const PENDING = "gradify.shared.pack";   // handed from pack.html to the app (sessionStorage, then localStorage)

const clip = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);

/** The compact form of a pack: title and the first 60 cards that have both sides. Pure. */
export function packData(title, cards) {
  const c = (cards || []).filter((x) => clip(x.front, 1) && clip(x.back, 1) && !x.suspended).slice(0, MAX_CARDS)
    .map((x) => { const row = [clip(x.front, MAX_SIDE), clip(x.back, MAX_SIDE)]; const t = clip(x.topic, 60); if (t && t !== "Cards") row.push(t); return row; });
  // how many of the shared cards Gradify matched to the line of the maker's notes they came from (only for cards made
  // from notes; course cards and cards typed by hand have no grounding, and then the pack says nothing about it)
  const kept = (cards || []).filter((x) => clip(x.front, 1) && clip(x.back, 1) && !x.suspended).slice(0, MAX_CARDS);
  const g = kept.some((x) => x.grounded) ? kept.filter((x) => x.grounded === "yes").length : null;
  return { v: 1, t: clip(title, MAX_TITLE) || "Study pack", c, ...(g === null ? {} : { g }) };
}

/** Back from the compact form, checked: anything malformed is dropped, never trusted. Pure. */
export function cardsFrom(data) {
  if (!data || data.v !== 1 || !Array.isArray(data.c)) return null;
  const cards = data.c.filter((r) => Array.isArray(r) && typeof r[0] === "string" && typeof r[1] === "string").slice(0, MAX_CARDS)
    .map((r) => ({ front: clip(r[0], MAX_SIDE), back: clip(r[1], MAX_SIDE), topic: clip(r[2], 60) || "Cards" })).filter((x) => x.front && x.back);
  if (!cards.length) return null;
  const g = Number.isInteger(data.g) && data.g >= 0 && data.g <= cards.length ? data.g : null;
  return { title: clip(data.t, MAX_TITLE) || "Study pack", cards, ...(g === null ? {} : { checked: { n: g, of: cards.length } }) };
}

const b64url = (bytes) => { let s = ""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const unb64url = (s) => { const t = atob(s.replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(t, (ch) => ch.charCodeAt(0)); };
async function pipe(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }

/** The link's code for a pack. */
export async function encodePack(title, cards) {
  return b64url(await pipe(new TextEncoder().encode(JSON.stringify(packData(title, cards))), new CompressionStream("deflate-raw")));
}
/** A pack from a link's code, or null if it isn't one. */
export async function decodePack(code) {
  try { return cardsFrom(JSON.parse(new TextDecoder().decode(await pipe(unb64url(String(code || "")), new DecompressionStream("deflate-raw"))))); }
  catch { return null; }
}
/** The full share link, tagged so Analytics can tell shared packs apart from other visits. */
export async function shareLink(title, cards, origin = "https://getgradify.com") {
  return `${origin}/pack.html?utm_source=pack_share&utm_medium=share#p=${await encodePack(title, cards)}`;
}
