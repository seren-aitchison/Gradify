// What the Gradify extension sends: the pure part (tests/importers.test.mjs), kept apart from the browser's extension
// APIs so it can be tested. A clip is the learner's selection if they made one, else the page's main text.
export const MAX_CLIP = 60_000;
export const APP_URL = "https://getgradify.com/app.html#/new?clip=1";

const squash = (s) => String(s ?? "").replace(/\u0000/g, "").replace(/[ \t\f\v\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim();

/** { selection, pageText, title, url } → { title, text, url, from, truncated } or null when there's nothing to send.
 *  Only http(s) pages are clipped; the address is kept so the learner can see where it came from, never anything else. */
export function buildClip({ selection = "", pageText = "", title = "", url = "" } = {}) {
  if (!/^https?:\/\//i.test(String(url))) return null;
  const sel = squash(selection), from = sel.length >= 20 ? "selection" : "page";
  let text = from === "selection" ? sel : squash(pageText);
  if (text.length < 20) return null;
  const truncated = text.length > MAX_CLIP;
  if (truncated) text = text.slice(0, MAX_CLIP);
  return { title: squash(title).slice(0, 120), text, url: String(url).slice(0, 500), from, truncated };
}

/** Runs inside the page (so it must stand alone): the selection, and the page's main text. */
export function readPage() {
  const root = document.querySelector("article, main, [role=main]") || document.body;
  return { selection: String(getSelection?.() ?? ""), pageText: root?.innerText ?? "", title: document.title, url: location.href };
}
