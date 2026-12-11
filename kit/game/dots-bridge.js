// The way other sections light up a learner's dots, so nobody logs the same thing twice: finish a workout in Gradify
// Fit and that day's Workout dot fills in, in the colour the learner chose for it.
//
//   import { emitDot } from "/kit/game/dots-bridge.js";
//   emitDot({ trackerId: "workout", source: "gradify-fit" });                       // today, done
//   emitDot({ trackerId: "hours", source: "gradify", value: 0.5, mode: "add" });    // half an hour more today
//   emitDot({ trackerId: "water", source: "mobile", date: "2026-12-04", value: 6 });
//   emitDot({ trackerId: "workout", source: "gradify-fit", eventId: `fit:${session.id}` });   // counted once, however often it's sent
//
// A page that can't import this can send the same thing as a window event, and the year view stores it when it's open:
//   window.dispatchEvent(new CustomEvent("gradify:dot", { detail: { trackerId: "workout", source: "gradify-fit" } }))
//
// Entries are checked (kit/game/dots.js normaliseEntry) and kept on this device under "gradify.dots.feed", one value
// per tracker, day and source. An entry with an eventId is counted once: the ids already counted are kept under
// "gradify.dots.seen" (ingest). A day the learner logged by hand keeps their value. Other tabs hear about it through
// the storage event.
import { ingest, normaliseEntry } from "./dots.js";
import { dayKey } from "./engine.js";

export const DOT_EVENT = "gradify:dot";
export const FEED_KEY = "gradify.dots.feed", SEEN_KEY = "gradify.dots.seen";

const readJson = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null") || {}; } catch { return {}; } };
export const readFeed = () => readJson(FEED_KEY);
const withToday = (raw) => ({ ...raw, date: raw?.date ?? (raw?.t == null ? dayKey(Date.now()) : undefined) });
/** apply one entry to what's stored, once; true when it changed something */
function store(raw) {
  const seen = readJson(SEEN_KEY), r = ingest({ feed: readFeed(), seen }, raw);
  if (!r.applied) return false;
  try { localStorage.setItem(FEED_KEY, JSON.stringify(r.feed)); if (r.seen !== seen) localStorage.setItem(SEEN_KEY, JSON.stringify(r.seen)); } catch { return false; }
  return true;
}

/** store an entry from another section and tell any open year view. The checked entry; null if it isn't valid;
 *  { ...entry, duplicate: true } if its eventId was already counted (nothing changes) */
export function emitDot(raw) {
  const e = normaliseEntry(withToday(raw));
  if (!e) return null;
  if (!store(e)) return { ...e, duplicate: true };
  dispatchEvent(new CustomEvent(DOT_EVENT, { detail: { ...e, stored: true } }));
  return e;
}

/** call back whenever the feed changes, here or in another tab; stores events that arrive unstored. Returns a stop function. */
export function onDots(cb) {
  const local = (ev) => {
    const d = ev.detail;
    if (d && !d.stored && !store(withToday(d))) return;   // not valid, or already counted
    cb(readFeed());
  };
  const other = (ev) => { if (ev.key === FEED_KEY) cb(readFeed()); };
  addEventListener(DOT_EVENT, local); addEventListener("storage", other);
  return () => { removeEventListener(DOT_EVENT, local); removeEventListener("storage", other); };
}
