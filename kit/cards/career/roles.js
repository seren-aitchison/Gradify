// Reverse Verification, the narrow reading (strategy minutes §14: "This role needs X, Y, Z. You have X and Y. Here's
// the shortest path to Z."). The minutes describe employers publishing anonymised, aggregated competency profiles;
// that needs employers, moderation and an owner decision, so it isn't built (docs/strategy/BACKWARDS.md). What is
// built: the learner pastes what a role asks for (from a job advert, say), and sees, privately and on this device,
// what in their own record matches, how it was proven, and one next step for each gap. Pure: no DOM, no storage.
// Compared only with the learner's own record: no scores, no "fit" percentage, no ranking.
const STOP = new Set(["and", "the", "with", "for", "you", "your", "are", "able", "ability", "skills", "skill", "good", "strong", "excellent", "experience", "knowledge", "understanding", "working", "work", "have", "using", "must", "will", "including", "etc"]);
const stem = (w) => w.replace(/(ing|ed|es|s|al|ly|ment|tion|ical|ic)$/, "").slice(0, 6);
const words = (s) => (String(s || "").toLowerCase().match(/[a-z][a-z+#]{2,}/g) || []).filter((w) => !STOP.has(w)).map(stem);

/** What the role asks for, one per line (or separated by commas or semicolons, or bullet points). */
export function parseNeeds(text) {
  return [...new Set(String(text || "").split(/[\n;,•·]+|\s-\s/).map((s) => s.replace(/^[\s*\-–\d.)]+/, "").replace(/[<>]/g, "").trim()).filter((s) => s.length >= 3).map((s) => s.slice(0, 80)))].slice(0, 12);
}

/**
 * Each need against the learner's evidence items (kit/cards/career/stories.js careerEvidence).
 * @returns {{ needs: { need, status: "verified"|"self"|"gap", have: object[], next: string|null }[], line: string }}
 *   verified  something verified backs it (an assessment, a project, a partner, or an issuer's checked signature)
 *   self      only self-reported things back it
 *   gap       nothing in the record yet
 */
export function roleMatch(needs = [], items = []) {
  const idx = items.map((it) => ({ it, w: new Set(words(`${it.title} ${it.line} ${it.area || ""}`)) }));
  const out = needs.map((need) => {
    const nw = words(need);
    const have = nw.length ? idx.filter(({ w }) => nw.some((x) => w.has(x))).map(({ it }) => it).slice(0, 3) : [];
    const status = have.some((h) => h.verified) ? "verified" : have.length ? "self" : "gap";
    return { need, status, have, next: status === "gap" ? `Search Gradify for "${need}" and start with one lesson.` : status === "self" ? "Answer some marked questions on it, so it's backed by more than your own record." : null };
  });
  const n = out.length, got = out.filter((x) => x.status !== "gap").length;
  const line = !n ? "" : got === n ? `Your record has something for all ${n} of the things this role asks for.` : got ? `This role asks for ${n} things. Your record has something for ${got}. Here's a next step for the other ${n - got === 1 ? "one" : n - got}.` : `This role asks for ${n} things. Nothing in your record matches them yet, so here's a first step for each.`;
  return { needs: out, line };
}
