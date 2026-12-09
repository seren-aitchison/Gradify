// The social layer's pure parts (kit/social/*, kit/learning/swipe.js) and the rules the screens must keep:
// solo by default, no counts, no directory, Shield everywhere, a feed that ends, children's sites excluded.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { newMask, cleanMask, maskSvg, fingerprintSvg, hash } from "../kit/social/mask.js";
import { MODES, MODE_ORDER, canPost, proofCaption, reasonText, REASONS, circleBar, childSite, PROP_TAGS, ago } from "../kit/social/rules.js";
import { rpc, social } from "../kit/data/social.js";
import { parseNotes } from "../kit/course/notes.js";
import { lessonItems, packItems, buildDeck, confirmFor, optionsOf, atEnd, swipeSummary, ENDPOINT } from "../kit/learning/swipe.js";

const src = (p) => readFile(new URL(`../${p}`, import.meta.url), "utf8");

test("masks: stable from a seed, safe when stored values are unknown, and drawn without anything identifying", () => {
  assert.deepEqual(newMask("ana"), newMask("ana"));
  assert.notDeepEqual(newMask("ana"), newMask("ben"));
  assert.deepEqual(cleanMask({ colour: "<script>", pattern: "x", shape: "y", symbol: "z" }).pattern, "plain");
  const svg = maskSvg(newMask(7), { label: 'A"<b>' });
  assert.match(svg, /^<svg class="mask"/); assert.doesNotMatch(svg, /<b>|<image|href=/);
  assert.equal(fingerprintSvg("tok-1"), fingerprintSvg("tok-1")); assert.notEqual(fingerprintSvg("tok-1"), fingerprintSvg("tok-2"));
  assert.equal(typeof hash("x"), "number");
});

test("the spectrum starts at Anonymous, framed as the full version", () => {
  assert.equal(MODE_ORDER[0], "anonymous");
  assert.equal(MODES.anonymous.line, "Your progress is yours. Share it when you're ready.");
  assert.deepEqual(Object.keys(MODES).sort(), [...MODE_ORDER].sort());
});

test("who can post, and the words when they can't", () => {
  assert.equal(canPost(null).ok, false);
  assert.equal(canPost({ mode: "anonymous" }).ok, false);
  assert.equal(canPost({ mode: "private_profile", age_ok: true, policy: true }).ok, false);
  assert.match(canPost({ mode: "public", age_ok: false, policy: true }).why, /16/);
  assert.equal(canPost({ mode: "selective", age_ok: true, policy: true, rules: {} }, "learn").ok, false);
  assert.equal(canPost({ mode: "selective", age_ok: true, policy: true, rules: { learn: "connections" } }, "learn").ok, true);
  assert.equal(canPost({ mode: "public", age_ok: true, policy: true }, "fitness").ok, true);
  for (const r of ["expired", "closed", "too many", "anonymous", "full", "offline"]) assert.ok(REASONS[r]);
  assert.match(reasonText("nonsense"), /didn't work/);
});

test("captions say what was done, never a score against anyone", () => {
  assert.equal(proofCaption({ type: "pack_completed", title: "Cell transport", metrics: { items: 24 } }), "Made a study pack: Cell transport (24 cards).");
  assert.equal(proofCaption({ type: "drill_completed", title: "Review session", metrics: { items: 12 } }), "Finished a review session, 12 cards.");
  assert.doesNotMatch(proofCaption({ type: "drill_completed", title: "Osmosis", metrics: { items: 12, accuracy: 0.4 } }), /%|accuracy|rank/);
  assert.equal(proofCaption(null), "");
});

test("a circle's bar is shared: one number, done at the goal, nothing per person", () => {
  const b = circleBar({ goal: "sessions", target: 10, total: 4, ends_at: new Date(Date.now() + 3 * 864e5).toISOString() });
  assert.equal(b.pct, 40); assert.equal(b.done, false); assert.match(b.line, /4 sessions of 10 together, 3 days left/);
  const d = circleBar({ goal: "study_days", target: 5, total: 7, dissolved_at: "2026-12-01", ends_at: "2026-12-10" });
  assert.equal(d.pct, 100); assert.match(d.line, /dissolved/);
  assert.equal(Object.keys(PROP_TAGS).length, 4);
  assert.equal(ago(new Date(Date.now() - 3 * 36e5).toISOString()), "3 hours ago");
});

test("children's sites never show the social layer", async () => {
  assert.equal(childSite("JuniorGradify"), true); assert.equal(childSite("LawGradify"), false);
  assert.match(await src("kit/app/social-views.js"), /childSite\(currentSite\(\)\)/);
});

test("without an account every call answers offline, and nothing touches a table directly", async () => {
  assert.deepEqual(await rpc({ mode: "local" }, "social_me"), { ok: false, reason: "offline" });
  assert.deepEqual(await social({ mode: "local" }).connections(), []);
  const calls = []; const store = { mode: "cloud", db: { rpc: async (n, a) => { calls.push([n, a]); return { data: { ok: true }, error: null }; } } };
  await social(store).giveProp("abc", "showed_up", 1); assert.deepEqual(calls[0], ["give_prop", { p_id: "abc", p_tag: "showed_up", p_reveal: true }]);
  assert.doesNotMatch(await src("kit/data/social.js"), /\.from\(/);
});

test("the screens: Shield on every surface, no counts of props or followers, buttons at the shared size", async () => {
  const s = await src("kit/app/social-views.js");
  for (const kind of ["person", "prop", "post", "circle"]) assert.match(s, new RegExp(`shieldBtn\\("${kind}"`));
  assert.doesNotMatch(s, /props\.length\} props|followers|leaderboard|rank\b/i);
  assert.doesNotMatch(s, /class="btn (?!btn-(primary|ghost) pp-btn|\$\{)/, "every button is .pp-btn");
  assert.match(s, /addEventListener/); assert.doesNotMatch(s, /\bview\.addEventListener/, "listeners on the screen, not the persistent view");
  assert.match(s, /gradifyConsent\?\.event/);
  const policy = await src("community-policy.html"); assert.match(policy, /16 or over/); assert.match(policy, /Shield/);
});

test("the swipe feed: course questions in a deck of 10 that ends, a wrong answer goes deeper with a confirming question", async () => {
  const ls = parseNotes((await import("../kit/courses/biology/notes/u01.js")).default);
  const items = lessonItems(ls, { slug: "biology", unit: "u01" });
  assert.ok(items.length > 20); assert.ok(items.every((i) => i.Q && i.key && i.right));
  const deck = buildDeck(items, { seed: 3 }); assert.equal(deck.length, ENDPOINT.items);
  assert.equal(new Set(deck.map((d) => d.lesson)).size, deck.length, "one per lesson before repeats");
  const known = new Set(items.slice(0, items.length - 5).map((i) => i.key));
  assert.ok(buildDeck(items, { right: known, seed: 1 }).filter((d) => !known.has(d.key)).length >= 5, "unanswered first");
  const c = confirmFor(deck[0], items, deck); assert.equal(c.lesson, deck[0].lesson); assert.notEqual(c.key, deck[0].key);
  assert.ok(optionsOf(deck[0]).includes(deck[0].right));
  assert.equal(atEnd({ done: 10 }), true); assert.equal(atEnd({ done: 2, startedAt: Date.now() - 6 * 6e4 }), true); assert.equal(atEnd({ done: 2, startedAt: Date.now() }), false);
  const sum = swipeSummary([{ kind: "q", correct: true }, { kind: "q", correct: false, deeper: true }, { kind: "card", rating: "knew" }]);
  assert.equal(sum.line, "1 of 2 questions right, 1 of 1 cards known, 1 looked at more closely."); assert.equal(sum.drill, true);
});

test("own packs only when checked; course answers are logged as marked review attempts", async () => {
  const cards = [...Array(5)].map((_, i) => ({ id: i, document_id: "a", front: "f", back: "b", grounded: "yes" })).concat([...Array(5)].map((_, i) => ({ id: 10 + i, document_id: "b", front: "f", back: "b", grounded: "no" })));
  assert.deepEqual([...new Set(packItems(cards).map((c) => c.documentId))], ["a"]);
  const s = await src("kit/app/social-views.js");
  assert.match(s, /context = "review"/); assert.match(s, /grade: "self", ref: `swipe:/);
});
