// A picture on each topic tile of a specification page (kit/ui/pathways.js topicPictures): a Gradify illustration
// matched to the topic (kit/ui/topic-art.js), else a picture from the topic's own lessons (kit/diagrams/lessons.json,
// written by scripts/diagrams/lesson-index.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { topicPictures } from "../kit/ui/pathways.js";
import { pickTopicArt, assignTopicArt, topicArt, TOPIC_ART_KEYS } from "../kit/ui/topic-art.js";
import { buildIndex, PICTURES } from "../scripts/diagrams/lesson-index.mjs";

const G = (title, lessons) => ({ title, sections: [{ ref: "x", lessons }] });

test("AQA GCSE Biology's seven topics each get their own illustration", () => {
  const titles = ["Cell biology", "Organisation", "Infection and response", "Bioenergetics", "Homeostasis and response", "Inheritance, variation and evolution", "Ecology"];
  assert.deepEqual(topicPictures(titles.map((t) => G(t, [])), {}, { subject: "biology" }).map((p) => p?.art),
    ["cell", "heart", "pathogen", "plant", "neuron", "dna", "ecosystem"]);
});

test("chemistry and physics topics get pictures of their own subject", () => {
  assert.equal(pickTopicArt("Atomic structure and the periodic table", "chemistry"), "atom");
  assert.equal(pickTopicArt("Electricity", "physics"), "circuit");
  assert.equal(pickTopicArt("Waves", "physics"), "waves");
  assert.equal(pickTopicArt("Organic chemistry", "chemistry"), "organic");
  assert.equal(pickTopicArt("Energy", "physics"), "bulb");
});

test("a topic named only by its number is matched from its sections, and the strongest match is settled first", () => {
  const topics = [
    { title: "Topic 4.5", sections: ["Exothermic and endothermic reactions", "Cells and batteries", "Fuel cells"] },
    { title: "Topic 4.7", sections: ["Crude oil, hydrocarbons and alkanes", "Fractional distillation", "Cracking and alkenes", "Alcohols"] },
    { title: "Topic 4.10", sections: ["Using the Earth's resources and sustainable development", "Potable water", "Life cycle assessment and recycling"] },
  ];
  assert.deepEqual(assignTopicArt(topics, "chemistry"), ["thermo", "organic", "recycle"]);
});

test("a subject only gets pictures drawn for it: biology's DNA never stands in for a chemistry topic", () => {
  assert.equal(pickTopicArt("Inheritance and genetics", "chemistry"), null);
  assert.equal(pickTopicArt("Poems", "english literature"), null);
});

test("no two tiles share a picture, and a topic with no illustration falls back to a lesson's picture", () => {
  const p = topicPictures([G("Cell biology", []), G("Cells and microscopy", [{ id: "a" }]), G("Something else", [{ id: "p", band: "partly" }, { id: "f" }])], { a: ["bio-plant-cell"], f: ["full"], p: ["part"] }, { subject: "biology" });
  assert.deepEqual(p, [{ art: "cell" }, { dg: "bio-plant-cell" }, { dg: "full" }]);
});

test("lessons the course doesn't have are skipped; non-science subjects get no illustration", () => {
  assert.deepEqual(topicPictures([G("Poetry", [{ id: "gone" }, { id: "here" }]), G("Grammar", [])], { gone: ["x"], here: ["y"] }, { subject: "english", has: (id) => id !== "gone" }), [{ dg: "y" }, null]);
});

test("every illustration is a self-contained, decorative SVG", () => {
  for (const k of TOPIC_ART_KEYS) {
    const svg = topicArt(k);
    assert.match(svg, /^<svg viewBox="0 0 200 100"[^>]*aria-hidden="true"/, k);
    assert.doesNotMatch(svg, /<script|on\w+=|href=/i, k);
  }
});

test("the lesson picture index is up to date, holds only pictures of things, and every one has its SVG", async () => {
  const idx = await buildIndex(), manifest = JSON.parse(readFileSync("kit/diagrams/manifest.json", "utf8"));
  assert.equal(readFileSync("kit/diagrams/lessons.json", "utf8"), `${JSON.stringify(idx)}\n`, "run node scripts/diagrams/lesson-index.mjs");
  for (const lessons of Object.values(idx)) for (const ids of Object.values(lessons)) for (const id of ids) {
    assert.ok(existsSync(`kit/diagrams/svg/${id}.wide.svg`), id);
    assert.ok(PICTURES.has(manifest[id].renderer), `${id} is a ${manifest[id].renderer}`);
  }
  assert.deepEqual(idx.biology["u02-02"], ["bio-prokaryotic-cell"]);
});
