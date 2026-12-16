// What the notes converter makes from real, messy notes: the things a learner would notice if they were wrong.
import test from "node:test";
import assert from "node:assert/strict";
import { packOf, deckOf, quizOf, notesMarkdown, ankiCsv } from "../kit/tools/convert.js";
import { parseDeck } from "../kit/tools/cards.js";

const BIO = `Photosynthesis is the process by which plants make glucose using light energy. It takes place in the chloroplasts, which contain chlorophyll. The word equation is carbon dioxide + water -> glucose + oxygen. The rate of photosynthesis is limited by light intensity, carbon dioxide concentration and temperature.

Respiration releases energy from glucose. Aerobic respiration needs oxygen and produces carbon dioxide and water. Anaerobic respiration in muscles produces lactic acid.`;
const HIST = `Causes of WW1
- Militarism: arms race between Britain and Germany, esp. naval (Dreadnought 1906)
- Alliances: Triple Entente (Britain, France, Russia) vs Triple Alliance (Germany, Austria-Hungary, Italy)
- Nationalism: Serbia wanted Bosnia
Assassination of Franz Ferdinand on 28 June 1914 in Sarajevo triggered the July Crisis.
Schlieffen Plan = German plan to defeat France quickly then turn on Russia`;

test("an abbreviation like esp. does not end the sentence", () => {
  const deck = deckOf(packOf(HIST, "WW1"));
  assert.match(deck, /esp\. naval \(Dreadnought 1906\)/);
});

test("names keep their capital letters", () => {
  const deck = deckOf(packOf(HIST, "WW1"));
  assert.match(deck, /:: Triple Entente/);
  assert.match(deck, /:: Serbia wanted Bosnia/);
  assert.match(deck, /:: German plan/);
});

test("a date in the past is a fact in the notes, not a calendar item", () => {
  const p = packOf(HIST, "WW1");
  assert.equal(p.dates.length, 0);
  assert.match(deckOf(p), /Franz Ferdinand/);
});

test("a sentence with a blank becomes a real cloze card, hiding the year", () => {
  const deck = deckOf(packOf(HIST, "WW1"));
  assert.match(deck, /28 June \{\{1914\}\} in Sarajevo/);
  assert.doesNotMatch(deck, /_____/);
  const cloze = parseDeck(deck).filter((c) => c.type === "cloze");
  assert.ok(cloze.length >= 1);
  assert.match(cloze[0].front, /\{\{…\}\}/);
});

test("a plus sign in a word equation stays a plus sign", () => {
  assert.match(deckOf(packOf(BIO, "Bio")), /carbon dioxide \+ water -> glucose \+ oxygen/);
});

test("paragraphs and headings become topics", () => {
  const bio = packOf(BIO, "Bio").topics.map((t) => t.name);
  assert.deepEqual(bio.slice(0, 2), ["Photosynthesis", "Respiration"]);
  assert.ok(packOf(`Cells\n\nThe nucleus is the organelle that holds the DNA. The mitochondria release energy.\n\n${HIST}`, "x").topics.some((t) => t.name === "Causes of WW1"));
});

test("the quiz asks four-option questions with exactly one right answer, wrong answers of the same kind", () => {
  const p = packOf(`${BIO}\n\n${HIST}`, "Mixed");
  const quiz = quizOf(p, 20, () => 0.42);
  assert.ok(quiz.length >= 3);
  for (const q of quiz) {
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options.map((o) => o.toLowerCase())).size, 4, "no repeated answers");
    assert.ok(q.answer >= 0 && q.answer < 4);
    if (/\b(19|20)\d\d\b/.test(q.options[q.answer])) assert.ok(q.options.filter((o) => /^\d{4}$/.test(o)).length === 4 || !/^\d{4}$/.test(q.options[q.answer]), "years sit among years");
  }
  assert.deepEqual(quizOf(packOf("Just one thing: a lonely fact about nothing much at all.", "x"), 5), [], "too little to ask a fair question");
});

test("the notes come back as Markdown and the cards as an Anki CSV", () => {
  const p = packOf(BIO, "Bio");
  const md = notesMarkdown(p);
  assert.match(md, /^# Bio\n\n## Photosynthesis\n/);
  assert.match(md, /- \*\*Photosynthesis\*\*: process by which plants make glucose/);
  const csv = ankiCsv(deckOf(p), parseDeck);
  assert.ok(csv.split("\n").every((l) => /^".*","[\s\S]*"$/.test(l)));
  assert.match(csv, /\[…\]/);
});

import { lintDeck, importCards } from "../kit/tools/cards.js";
test("a line that tried to be a card but isn't one is flagged, with its line number", () => {
  const issues = lintDeck(`# Heading is fine
plain notes are fine
Osmosis >>
>> no front
The {{nucleus holds DNA
Empty {{ }} gap
What are the phases? >>>
Capital of France >> Paris
Capital of France >> Lyon
Good :: card`);
  assert.deepEqual(issues.map((i) => [i.line, i.kind]), [[3, "back"], [4, "front"], [5, "cloze"], [6, "cloze"], [7, "back"], [9, "dupe"]]);
  assert.deepEqual(lintDeck("A >> B\n  an indented note\n- bullet card :: works"), []);
});

test("cards from Quizlet, Anki and CSV exports come in as this deck's syntax", () => {
  assert.deepEqual(importCards("mitosis\tcell division\nWhat is osmosis?\tMovement of water").lines, ["mitosis :: cell division", "What is osmosis? >> Movement of water"]);
  const csv = importCards('Front,Back\n"Define ""ATP""","Energy, the cell\'s currency"\nTerm,"Line one\nline two"');
  assert.equal(csv.lines.length, 2);
  assert.match(csv.lines[0], /Define "ATP" >> Energy, the cell's currency/);
  assert.equal(importCards("<b>Heart</b><br>pumps\tblood &amp; oxygen").lines[0], "Heart / pumps :: blood & oxygen");
  assert.deepEqual(importCards("Cell - the basic unit of life\njust a stray line"), { lines: ["Cell :: the basic unit of life"], skipped: 1 });
  assert.deepEqual(importCards("   "), { lines: [], skipped: 0 });
});

test("markdown # headings become section names, without the hashes", () => {
  const p = packOf("# Photosynthesis\nPhotosynthesis is the process by which plants make glucose using light energy.\n# Limiting factors\nLight intensity, carbon dioxide concentration and temperature limit the rate of photosynthesis.");
  const names = p.topics.map((t) => t.name).join(" | ");
  assert.ok(!names.includes("#"), names);
  assert.ok(/limiting factors/i.test(names), names);
});
