// Siri, Shortcuts and Spotlight (ios/App/App/GradifyNative.swift). A phrase said to Siri, a shortcut, or a deck found in Spotlight
// leaves a route waiting in the app; this opens it, but only if it is on the short list below. Deck names (titles only, never card
// text) are handed to Spotlight so searching the phone finds them; `localStorage["gradify.spotlight"] = "off"` turns that off and
// clears it. iPhone only; elsewhere everything here does nothing. Tested in tests/native-extras.test.mjs.
const plug = () => globalThis.Capacitor?.Plugins?.GradifyShortcuts ?? null;

export const SHORTCUT_ROUTES = ["study", "focus", "day", "ask"];
/** a route the system left behind → the page's hash, or null for anything not on the list */
export function routeHash(route) {
  const r = String(route ?? "");
  if (SHORTCUT_ROUTES.includes(r)) return `#/${r}`;
  const m = /^deck\/([A-Za-z0-9_-]{1,64})$/.exec(r);
  return m ? `#/deck/${m[1]}` : null;
}

/** open what Siri or Spotlight asked for. @returns {boolean} true if it went somewhere */
export function open(route, win = globalThis) { const h = routeHash(route); if (!h) return false; win.location.hash = h; return true; }

/** listen for routes arriving while the app is open, and pick up the one waiting from a cold start */
export function wireShortcuts(plugin = plug(), win = globalThis) {
  if (!plugin?.consume) return false;
  plugin.addListener?.("route", ({ route }) => open(route, win));
  Promise.resolve(plugin.consume()).then((r) => { if (r?.route) open(r.route, win); }).catch(() => {});
  return true;
}

export const MAX_DECKS = 200;
/** deck names for Spotlight: { id, title, detail } with safe ids, no card text */
export function spotlightItems(docs) {
  return (Array.isArray(docs) ? docs : []).filter((d) => d && /^[A-Za-z0-9_-]{1,64}$/.test(String(d.id)) && String(d.title ?? "").trim())
    .slice(0, MAX_DECKS).map((d) => ({ id: String(d.id), title: String(d.title).trim().slice(0, 80), detail: "Gradify deck" }));
}

let signature = "";
export const forgetIndex = () => { signature = ""; };
/** @returns {boolean} true if it was sent (only when the list of decks changed) */
export function indexDecks(docs, plugin = plug(), storage = globalThis.localStorage) {
  if (!plugin?.indexDecks) return false;
  let off = false; try { off = storage?.getItem("gradify.spotlight") === "off"; } catch { /* storage blocked: leave it on */ }
  const items = off ? [] : spotlightItems(docs), sig = items.map((i) => `${i.id}:${i.title}`).join("|");
  if (sig === signature) return false;
  signature = sig;
  try { Promise.resolve(items.length ? plugin.indexDecks({ items }) : plugin.clearIndex?.()).catch(() => { signature = ""; }); } catch { signature = ""; return false; }
  return true;
}
