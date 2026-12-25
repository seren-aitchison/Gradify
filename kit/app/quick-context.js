// What the quick-tools button offers first, for the screen it's opened on. Pure (no DOM): tests/quick-context.test.mjs.
// Only things that exist and work are listed: each entry is a route the app has.
const enc = encodeURIComponent;
const dec = (s) => { try { return decodeURIComponent(s); } catch { return s; } };
const a = (href, label, sub, icon) => ({ href, label, sub, icon });

const NOTES = a("#/new", "Add notes", "Photo, PDF, text or Anki", "upload");
const ASK = a("#/ask", "Ask", "Type or speak", "sparkles");
const REVIEW = a("#/study", "Review what's due", "Your flashcards", "layers");

/** { title, actions } for a location hash; the first action is the one to reach for */
export function quickContext(hash = "") {
  const [name = "", arg = ""] = String(hash).replace(/^#\/?/, "").split("?")[0].split("/");
  if (name === "topic" && arg) {
    const key = dec(arg), doc = key.split("|")[0];
    return { title: "This topic", actions: [a(`#/study/t:${enc(key)}`, "Drill this topic", "Up to 12 cards", "flame"), a(`#/sheet/${enc(doc)}`, "Study sheet", "Read it, hide it, listen", "book"), ASK] };
  }
  if ((name === "path" || name === "deck") && arg) {
    const id = enc(dec(arg));
    return { title: "This pack", actions: [a(`#/study/${id}`, "Revise this pack", "Flashcards", "layers"), a(`#/sheet/${id}`, "Study sheet", "Read it, hide it, listen", "book"), ASK] };
  }
  if (name === "tools" || name === "notes" || name === "library") return { title: "Capture", actions: [NOTES, ASK, a("#/tools/youtube", "YouTube to notes", "Paste a link", "play")] };
  if (name === "@me" || name === "me" || name === "progress" || name === "wallet") return { title: "Your record", actions: [a("#/wallet", "Evidence wallet", "Inspect and share", "lock"), a("#/grades", "Grade tracker", "Current against goal", "star"), REVIEW] };
  return { title: "Quick start", actions: [REVIEW, NOTES, ASK] };
}
/** the same everywhere, under the screen's own */
export const QUICK_ALWAYS = [a("#/papers", "Past papers", "Sit one, log marks", "checklist"), a("#/day", "Day timeline", "Today by the hour", "clock"), a("#/insights", "Insights", "XP and plan blocks", "trend")];
