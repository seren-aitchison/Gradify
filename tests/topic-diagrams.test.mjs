// A diagram on each topic tile of a specification page (kit/ui/pathways.js topicDiagrams), from the index of which
// diagrams each lesson shows (kit/diagrams/lessons.json, written by scripts/diagrams/lesson-index.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { topicDiagrams } from "../kit/ui/pathways.js";
import { buildIndex } from "../scripts/diagrams/lesson-index.mjs";

const G = (lessons) => ({ sections: [{ ref: "x", lessons }] });

test("each topic gets its own lessons' first diagram, never one an earlier topic already shows", () => {
  const byLesson = { a: ["cell", "nucleus"], b: ["cell"], c: ["leaf"] };
  assert.deepEqual(topicDiagrams([G([{ id: "a" }]), G([{ id: "b" }]), G([{ id: "a" }, { id: "c" }])], byLesson), ["cell", null, "nucleus"]);
});

test("a lesson that fully teaches a section is preferred to one that teaches part of it", () => {
  assert.deepEqual(topicDiagrams([G([{ id: "p", band: "partly" }, { id: "f" }])], { p: ["part"], f: ["full"] }), ["full"]);
});

test("lessons the course doesn't have are skipped, and a topic with no diagram gets none", () => {
  assert.deepEqual(topicDiagrams([G([{ id: "gone" }, { id: "here" }]), G([{ id: "none" }])], { gone: ["x"], here: ["y"] }, (id) => id !== "gone"), ["y", null]);
});

test("the lesson diagram index is up to date, and every diagram in it has its picture", async () => {
  const idx = await buildIndex();
  assert.equal(readFileSync("kit/diagrams/lessons.json", "utf8"), `${JSON.stringify(idx)}\n`, "run node scripts/diagrams/lesson-index.mjs");
  for (const lessons of Object.values(idx)) for (const ids of Object.values(lessons)) for (const id of ids) assert.ok(existsSync(`kit/diagrams/svg/${id}.wide.svg`), id);
  assert.deepEqual(idx.biology["u02-02"], ["bio-prokaryotic-cell"]);
});
