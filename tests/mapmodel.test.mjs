// The mind map creator's tree rules (kit/tools/mapmodel.js).
import test from "node:test";
import assert from "node:assert/strict";
import { addChild, addSibling, indent, outdent, remove, find, count, lensIds, deepBranches, sources } from "../kit/tools/mapmodel.js";

const n = (id, children = [], extra = {}) => ({ id, topic: id, children, ...extra });
const tree = () => n("root", [n("a", [n("a1", [], { kind: "example" }), n("a2")]), n("b", [n("b1", [n("b11", [], { kind: "mistake" })])])]);
const kids = (root, id) => find(root, id).node.children.map((c) => c.id);

test("children and siblings go where they're asked for", () => {
  const r = tree();
  addChild(r, "a", n("a3"));
  addSibling(r, "a1", n("a4"));
  addSibling(r, "root", n("c"));
  assert.deepEqual(kids(r, "a"), ["a1", "a4", "a2", "a3"]);
  assert.deepEqual(kids(r, "root"), ["a", "b", "c"]);
});

test("moving in goes under the idea above, moving out goes after the parent", () => {
  const r = tree();
  assert.equal(indent(r, "a2"), true);
  assert.deepEqual(kids(r, "a1"), ["a2"]);
  assert.equal(outdent(r, "a2"), true);
  assert.deepEqual(kids(r, "a"), ["a1", "a2"]);
  assert.equal(indent(r, "a1"), false, "nothing above to go under");
  assert.equal(outdent(r, "a"), false, "a main branch stays a main branch");
  assert.equal(remove(r, "root"), false);
  assert.equal(remove(r, "b"), true);
  assert.equal(count(r), 3);
});

test("a lens keeps the matches and the branches leading to them", () => {
  const r = tree();
  assert.equal(lensIds(r, "all"), null);
  assert.deepEqual([...lensIds(r, "apply")].sort(), ["a", "a1", "root"]);
  assert.deepEqual([...lensIds(r, "exam")].sort(), ["b", "b1", "b11", "root"]);
  assert.equal(lensIds(r, "topic").has("b11"), false);
});

test("only big maps start folded, and lesson sources are listed once", () => {
  const r = tree();
  assert.equal(deepBranches(r).size, 0);
  assert.deepEqual([...deepBranches(r, 3)], ["b1"]);
  const source = { slug: "biology", lesson: "u02-04" };
  find(r, "a").node.source = source;
  find(r, "a1").node.source = source;
  assert.deepEqual([...sources(r).keys()], ["biology/u02-04"]);
});
