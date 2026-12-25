import { test } from "node:test";
import assert from "node:assert/strict";
import { nodesOf, tracksOf, swing } from "../kit/learning/pathmap.js";
const cards = [{ document_id: "d", topic: "Cells" }, { document_id: "d", topic: "Cells" }, { document_id: "d", topic: "DNA" }, { document_id: "d", topic: "Enzymes" }, { document_id: "x", topic: "Other" }, { document_id: "d", topic: "Hidden", suspended: true }];
const prof = [{ documentId: "d", topic: "Cells", key: "d|Cells", mastery: 0.9, cards: 2 }, { documentId: "d", topic: "DNA", key: "d|DNA", mastery: 0.3, cards: 1 }];
test("topics keep the order of the cards, the first unfinished one is current, none are locked", () => {
  const n = nodesOf(prof, cards, "d");
  assert.deepEqual(n.nodes.map((x) => [x.topic, x.state]), [["Cells", "done"], ["DNA", "current"], ["Enzymes", "next"]]);
  assert.equal(n.done, 1); assert.equal(n.total, 3); assert.equal(n.current, 1); assert.equal(n.nodes[2].key, "d|Enzymes");
});
test("a finished deck has no current node, and tracks list unfinished first", () => {
  const all = nodesOf([{ documentId: "d", topic: "Cells", mastery: 1 }, { documentId: "d", topic: "DNA", mastery: 1 }, { documentId: "d", topic: "Enzymes", mastery: 1 }], cards, "d");
  assert.equal(all.current, -1); assert.ok(all.nodes.every((x) => x.state === "done"));
  const t = tracksOf(prof, cards, [{ id: "x", title: "Other deck" }, { id: "d", title: "Biology" }, { id: "e", title: "Empty" }]);
  assert.deepEqual(t.map((x) => x.id), ["d", "x"]); assert.deepEqual([t[0].done, t[0].total], [1, 3]);
  assert.ok(swing(0) !== swing(1) && swing(4) === swing(0));
});

import { readFile } from "node:fs/promises";
test("the path and tools screens use the shared glass classes and add no motion", async () => {
  const s = await readFile(new URL("../kit/app/path-views.js", import.meta.url), "utf8");
  assert.match(s, /lg-page/); assert.doesNotMatch(s, /backdrop-filter|animation|@keyframes/);
});
