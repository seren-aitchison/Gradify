// The flashcard editor's judgement: which cards are weak, which words to hide, how a typed answer is marked,
// which cards keep being forgotten and in what order to review. Pure (kit/tools/cards.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDeck, cardIssues, clozeCandidates, autoCloze, checkAnswer, hintFor, isLeech, deckStats, smartOrder } from "../kit/tools/cards.js";

const card = (type, front, back) => ({ id: `${type}${front}`, type, front, back });

test("a card whose question gives the answer away is flagged", () => {
  assert.ok(cardIssues(card("basic", "The powerhouse of the cell is the mitochondria", "mitochondria")).some((x) => x.kind === "leak"));
  assert.deepEqual(cardIssues(card("basic", "Where is ATP made?", "Mitochondria")), []);
});
test("list answers, long answers and bare words get advice, good cards get none", () => {
  assert.ok(cardIssues(card("basic", "Stages of mitosis", "Prophase, metaphase, anaphase, telophase")).some((x) => x.kind === "list"));
  assert.ok(cardIssues(card("basic", "Why?", "word ".repeat(40))).some((x) => x.kind === "long"));
  assert.ok(cardIssues(card("basic", "Osmosis", "The net movement of water across a partially permeable membrane from high to low")).some((x) => x.kind === "thin"));
  assert.deepEqual(cardIssues(card("concept", "Osmosis", "The net movement of water across a membrane")), []);
});
test("a cloze that hides a filler word or nearly everything is flagged; a real term is not", () => {
  const [c] = parseDeck("This is {{the}} thing here ok");
  assert.ok(cardIssues(c).some((x) => x.kind === "gap"));
  const [d] = parseDeck("The {{nucleus}} holds the cell's DNA.");
  assert.deepEqual(cardIssues(d), []);
  assert.ok(cardIssues(card("cloze", "x", "**Red green blue** yellow")).some((x) => x.kind === "gap"));
});

test("auto-cloze hides the term being defined, the named term, numbers and proper terms, never filler", () => {
  assert.match(autoCloze("Osmosis is the net movement of water across a partially permeable membrane."), /^\{\{Osmosis\}\} is/);
  assert.match(autoCloze("The mitochondria is called the powerhouse of the cell."), /called the \{\{powerhouse\}\}/);
  assert.match(autoCloze("The Calvin cycle takes place in the stroma."), /\{\{Calvin cycle\}\}/);
  assert.ok(clozeCandidates("Water boils at 100 °C at sea level.").includes("100 °C") || clozeCandidates("Water boils at 100 °C at sea level.").some((w) => /^100/.test(w)));
  for (const w of clozeCandidates("It is the one that was in the other.")) assert.ok(!/^(the|it|is|was|one|that|in)$/i.test(w), w);
});
test("auto-cloze leaves cards, existing gaps and tiny sentences alone", () => {
  for (const s of ["Mitosis >> cell division", "The {{nucleus}} holds DNA.", "It is good.", "Term :: Definition here"]) assert.equal(autoCloze(s), s);
  assert.equal(parseDeck(autoCloze("Osmosis is the net movement of water across a membrane.")).length >= 1, true);
});

test("typed answers are marked kindly: typos, order, plurals and small words don't matter", () => {
  const want = "The net movement of water across a partially permeable membrane";
  assert.equal(checkAnswer("net movment of water across partially permable membrane", want).verdict, "right");
  assert.equal(checkAnswer("membrane partially permeable water across net movement", want).verdict, "right");
  assert.equal(checkAnswer("water moves across a membrane", want).verdict, "wrong");
  assert.equal(checkAnswer("net movement of water across a membrane", want).verdict, "close");
  assert.equal(checkAnswer("", want).rating, "again");
  assert.equal(checkAnswer("net movement of water across a membrane", want).rating, "hard");
  assert.ok(checkAnswer("diffusion", want).missing.includes("water"));
  assert.equal(checkAnswer("Mitochondrion", "Mitochondria").verdict, "right");
});
test("a hint shows the first letter of each word and its length", () => {
  assert.equal(hintFor("Where aerobic respiration"), "W____ a______ r__________");
  assert.equal(hintFor("**ATP** is energy"), "A__ i_ e_____");
});

test("a leech is a card failed three times", () => {
  assert.equal(isLeech({ lapses: 3 }), true); assert.equal(isLeech({ lapses: 2 }), false); assert.equal(isLeech(undefined), false);
});
const NOW = Date.parse("2026-06-01T12:00:00Z"), day = 864e5;
const cs = ["a", "b", "c", "d", "e"].map((id) => ({ id }));
test("deck health counts new, learning, mature, due and leeches", () => {
  const sch = {
    b: { reps: 2, interval_days: 3, due_at: new Date(NOW - day).toISOString(), lapses: 0 },
    c: { reps: 5, interval_days: 40, due_at: new Date(NOW + 20 * day).toISOString(), lapses: 4 },
    d: { reps: 1, interval_days: 1, due_at: new Date(NOW + day).toISOString(), lapses: 0 },
  };
  const s = deckStats(cs, sch, NOW, (st) => (st.interval_days > 10 ? 0.9 : 0.7));
  assert.deepEqual({ total: s.total, fresh: s.fresh, learning: s.learning, mature: s.mature, due: s.due, leeches: s.leeches }, { total: 5, fresh: 2, learning: 2, mature: 1, due: 3, leeches: 1 });
  assert.equal(s.retention, Math.round(((0.7 + 0.9 + 0.7) / 3) * 100));
});
test("smart order: likeliest-forgotten first, new cards spread out and capped", () => {
  const cards = Array.from({ length: 12 }, (_, i) => ({ id: `s${i}` })).concat(Array.from({ length: 30 }, (_, i) => ({ id: `n${i}` })));
  const sch = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`s${i}`, { reps: 3, lapses: i === 5 ? 4 : 0, due_at: "2026-05-01", r: 0.6 + i / 100 }]));
  const o = smartOrder(cards, sch, NOW, { recall: (s) => s.r, newCap: 6 });
  assert.equal(o.filter((c) => c.id[0] === "n").length, 6, "new cards are capped");
  assert.equal(o[0].id, "s5", "the leech (and lowest recall) comes first");
  const firstNew = o.findIndex((c) => c.id[0] === "n"), lastNew = o.map((c) => c.id[0]).lastIndexOf("n");
  assert.ok(firstNew > 0 && lastNew - firstNew >= 3, "new cards are spread, not bunched at one end");
  assert.equal(o.length, 18);
});
