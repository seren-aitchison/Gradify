// The way other sections light up a learner's dots, so nobody logs the same thing twice: finish a workout in Gradify
// Fit and that day's Workout dot fills in, in the colour the learner chose for it.
//
//   import { emitDot } from "/kit/game/dots-bridge.js";
//   emitDot({ trackerId: "workout", source: "gradify-fit" });                       // today, done
//   emitDot({ trackerId: "hours", source: "gradify", value: 0.5, mode: "add" });    // half an hour more today
//   emitDot({ trackerId: "water", source: "mobile", date: "2026-12-04", value: 6 });
//
// A page that can't import this can send the same thing as a window event, and the year view stores it when it's open:
//   window.dispatchEvent(new CustomEvent("gradify:dot", { detail: { trackerId: "workout", source: "gradify-fit" } }))
//
// Entries are checked (kit/game/dots.js normaliseEntry) and kept on this device under "gradify.dots.feed", one value
// per tracker, day and source. A day the learner logged by hand keeps their value. Other tabs hear about it through
// the storage event.
import { applyEntry, normaliseEntry } from "./dots.js";
import { dayKey } from "./engine.js";

export const DOT_EVENT = "gradify:dot";
export const FEED_KEY = "gradify.dots.feed";

export function readFeed() { try { return JSON.parse(localStorage.getItem(FEED_KEY) || "null") || {}; } catch { return {}; } }
function writeFeed(feed) { try { localStorage.setItem(FEED_KEY, JSON.stringify(feed)); return true; } catch { return false; } }

/** store an entry from another section and tell any open year view; the checked entry, or null if it isn't valid */
export function emitDot(raw) {
  const e = normaliseEntry({ ...raw, date: raw?.date ?? (raw?.t == null ? dayKey(Date.now()) : undefined) });
  if (!e) return null;
  writeFeed(applyEntry(readFeed(), e));
  dispatchEvent(new CustomEvent(DOT_EVENT, { detail: { ...e, stored: true } }));
  return e;
}

/** call back whenever the feed changes, here or in another tab; stores events that arrive unstored. Returns a stop function. */
export function onDots(cb) {
  const local = (ev) => {
    const d = ev.detail;
    if (d && !d.stored) { const e = normaliseEntry({ ...d, date: d.date ?? (d.t == null ? dayKey(Date.now()) : undefined) }); if (!e) return; writeFeed(applyEntry(readFeed(), e)); }
    cb(readFeed());
  };
  const other = (ev) => { if (ev.key === FEED_KEY) cb(readFeed()); };
  addEventListener(DOT_EVENT, local); addEventListener("storage", other);
  return () => { removeEventListener(DOT_EVENT, local); removeEventListener("storage", other); };
}
