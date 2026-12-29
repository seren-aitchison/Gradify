// A clip sent to Gradify from the browser extension (extension/) or the bookmarklet: some text the learner selected or a
// page's text, with its title and address. The extension's script on getgradify.com puts it in this tab's
// sessionStorage ("gradify.clip") and opens #/new?clip=1; the notes screen takes it once, here. It never travels in a URL
// (too long, and it would end up in history), is never sent anywhere by this code, and is cleared as soon as it's read.
// Pure apart from sessionStorage (tests/importers.test.mjs).
export const CLIP_KEY = "gradify.clip";
export const MAX_CLIP = 60_000;

/** Take the pending clip: { title, text, url, truncated } or null. Always clears it. */
export function takeClip(storage = globalThis.sessionStorage) {
  let raw = null;
  try { raw = storage?.getItem(CLIP_KEY); storage?.removeItem(CLIP_KEY); } catch { return null; }
  if (!raw) return null;
  let c; try { c = JSON.parse(raw); } catch { return null; }
  if (!c || typeof c !== "object") return null;
  // by characters, so an emoji is never cut in half
  const cut = (v, n) => Array.from(String(v ?? "")).slice(0, n).join("");
  const text = cut(c.text, MAX_CLIP + 1).replace(/\u0000/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (text.length < 1) return null;
  const url = /^https?:\/\//i.test(String(c.url ?? "")) ? cut(c.url, 500) : "";
  return { title: cut(c.title, 120).trim(), text: text.slice(0, MAX_CLIP), url, truncated: text.length > MAX_CLIP };
}
