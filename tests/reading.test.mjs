// The learner's layer on a lesson (kit/course/reading.js): highlights found again after edits, formulas listed with
// their sections, section bookmarks and highlights merged across devices (kit/course/progress.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { anchorOf, locate, formulasOf, placeIn, highlightsOf, putHighlight, dropHighlight, markSection, sectionMarksOf, sectionMarked, trimHighlights } from "../kit/course/reading.js";
import { mergeProgress } from "../kit/course/progress.js";

test("a highlight is found again by its words, even when the text around it moves or rewraps", () => {
  const text = "The cell membrane controls what enters and leaves. The cell wall gives the cell its shape.";
  const s = text.indexOf("cell wall"), a = anchorOf(text, s, s + "cell wall".length);
  assert.equal(a.q, "cell wall");
  const edited = "Plants differ from animals. The cell membrane controls what enters and\n  leaves. The   cell wall gives the cell its shape.";
  const [x, y] = locate(edited, a);
  assert.equal(edited.slice(x, y).replace(/\s+/g, " "), "cell wall");
  // the same words twice: the surroundings decide which
  const twice = "cell membrane here. Then the cell membrane controls entry.";
  const k = twice.lastIndexOf("cell membrane"), b = anchorOf(twice, k, k + 13);
  assert.equal(locate(twice, b)[0], k);
  assert.equal(locate("Nothing like it", a), null);
  // words split across lines in the page are still one phrase
  const wrapped = "the cell\n   wall"; assert.deepEqual(locate(wrapped, { q: "cell wall", pre: "", post: "" }), [4, wrapped.length]);
});

test("formulas come with their section; reading place is a fraction of the section", () => {
  const N = { blocks: [{ t: "h", x: "Rates" }, { t: "p", x: "…" }, { t: "eq", rows: [["rate = Δ[A]/Δt", "mol dm⁻³ s⁻¹"]] }, { t: "h", x: "Equilibrium" }, { t: "eq", rows: [["Kc = [C][D]/[A][B]", ""], ["Kp = …", "gases"]] }] };
  assert.deepEqual(formulasOf(N).map((f) => [f.x, f.sec.id, f.sec.title]), [["rate = Δ[A]/Δt", "co-s1", "Rates"], ["Kc = [C][D]/[A][B]", "co-s2", "Equilibrium"], ["Kp = …", "co-s2", "Equilibrium"]]);
  assert.equal(placeIn(1000, 500, 1250), 0.5); assert.equal(placeIn(1000, 500, 900), 0); assert.equal(placeIn(1000, 0, 1200), 0);
});

test("highlights and section bookmarks: removal wins over an older copy, and both merge across devices", () => {
  const A = {}, B = {};
  putHighlight(A, "u01", "h1", { sec: "co-s1", q: "osmosis", c: "yellow" }, 100);
  putHighlight(A, "u01", "h2", { sec: "co-s2", q: "diffusion", c: "green" }, 110);
  putHighlight(B, "u01", "h1", { sec: "co-s1", q: "osmosis", c: "yellow" }, 100);
  dropHighlight(B, "u01", "h1", 200);
  putHighlight(B, "u02", "h3", { sec: "co-s1", q: "ATP" }, 150);
  markSection(A, "u01", "co-s2", true, 120); markSection(B, "u01", "co-s2", false, 130); markSection(B, "u01", "co-s3", true, 140);
  const M = mergeProgress({ ...A, updated: 1 }, { ...B, updated: 2 });
  assert.deepEqual(highlightsOf(M, "u01").map((h) => h.id), ["h2"]);
  assert.deepEqual(highlightsOf(M, "u02").map((h) => h.q), ["ATP"]);
  assert.equal(sectionMarked(M, "u01", "co-s2"), false); assert.deepEqual(sectionMarksOf(M, "u01").map((m) => m.sec), ["co-s3"]);
  // a note added later to the same highlight wins
  const C = structuredClone(M); putHighlight(C, "u01", "h2", { note: "learn this" }, 300);
  const H = highlightsOf(mergeProgress(M, C), "u01")[0]; assert.equal(H.note, "learn this"); assert.equal(H.q, "diffusion");
  // a removal is kept however old, so a device offline for months can't bring the highlight back
  assert.deepEqual(Object.keys(trimHighlights({ "a/1": { del: true, t: 0 }, "a/2": { q: "x", t: 0 }, "a/3": null })), ["a/1", "a/2"]);
  const stale = { hl: { "u01/h9": { q: "old", t: 1 } }, updated: 1 }, now = { hl: { "u01/h9": { del: true, t: 5 } }, updated: 9 };
  assert.deepEqual(highlightsOf(mergeProgress(now, stale), "u01"), []);
});
