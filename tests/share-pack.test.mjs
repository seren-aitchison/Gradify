// Shareable study packs (kit/data/share-pack.js): a pack survives the trip through its link, and nothing else gets in.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { encodePack, decodePack, packData, cardsFrom, shareLink, MAX_CARDS } from "../kit/data/share-pack.js";

const cards = Array.from({ length: 25 }, (_, i) => ({ front: `What is term ${i}?`, back: `Term ${i} is the ${i}th idea in cell biology, explained in a sentence.`, topic: i % 2 ? "Cells" : "Cards" }));

test("share pack: round trip through the link keeps titles, sides and topics", async () => {
  const back = await decodePack(await encodePack("Cell biology", cards));
  assert.equal(back.title, "Cell biology");
  assert.equal(back.cards.length, 25);
  assert.deepEqual(back.cards[1], { front: "What is term 1?", back: cards[1].back, topic: "Cells" });
  assert.equal(back.cards[0].topic, "Cards");
});

test("share pack: links stay short enough for a group chat", async () => {
  const many = Array.from({ length: 200 }, (_, i) => ({ front: `Question ${i} `.repeat(30), back: `Answer ${i} `.repeat(40) }));
  assert.equal(packData("x", many).c.length, MAX_CARDS);
  const url = await shareLink("Big pack", many);
  assert.match(url, /^https:\/\/getgradify\.com\/pack\.html\?utm_source=pack_share&utm_medium=share#p=[A-Za-z0-9_-]+$/);
  assert.ok((await shareLink("Usual pack", cards)).length < 2500);
});

test("share pack: anything malformed is refused, never trusted", async () => {
  assert.equal(await decodePack("not-a-pack"), null);
  assert.equal(await decodePack(""), null);
  assert.equal(cardsFrom({ v: 2, c: [["a", "b"]] }), null);
  assert.equal(cardsFrom({ v: 1, c: [[1, 2], ["", "b"]] }), null);
  assert.deepEqual(cardsFrom({ v: 1, t: "", c: [["a", "b"], "junk"] }), { title: "Study pack", cards: [{ front: "a", back: "b", topic: "Cards" }] });
  assert.equal(packData("t", [{ front: "a", back: "b", suspended: true }]).c.length, 0);
});

test("share pack: the page escapes card text, says it's unchecked, and isn't indexed", () => {
  const html = readFileSync(new URL("../pack.html", import.meta.url), "utf8");
  assert.match(html, /<meta name="robots" content="noindex">/);
  assert.match(html, /Gradify hasn't checked these cards/);
  assert.match(html, /esc\(c\.front\)/);
  assert.doesNotMatch(html, /\$\{c\.front\}/);
});
