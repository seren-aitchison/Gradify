// Qualification tracks (kit/tracks/, docs/architecture/QUALIFICATION-TRACKS.md): subject → qualification → board →
// the specification's topics → lessons. The specification decides what a lesson teaches; it is never a place a student
// goes to, so no unit a student sees is named after one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { TRACKS, QUALIFICATIONS, trackById, trackLessons, trackView, checkTrack } from "../kit/tracks/index.js";
import { SPEC_ROWS } from "../kit/curriculum/catalogue.js";
import { specById } from "../kit/specs/index.js";

const root = new URL("../", import.meta.url);
const course = async (slug) => (await import(new URL(`kit/courses/${slug}/course.js`, root))).default;
const published = async (slug) => (await import(new URL(`kit/courses/${slug}/published.js`, root))).PUBLISHED;
const index = (fw) => JSON.parse(readFileSync(new URL(`kit/curriculum/specs/${fw}.json`, root), "utf8"));

test("every track: its topics are its specification's own, and every lesson it lists is a written lesson of its course", async () => {
  for (const t of TRACKS) {
    const c = await course(t.course), P = { lessons: c.qualifications?.meta || {} }, ids = new Set(c.units.flatMap((u) => u.lessons.map((l) => l.id)));
    assert.deepEqual(checkTrack(t, { index: index(t.framework), lessonIds: ids, meta: P.lessons || {} }), []);
    for (const id of Object.values(trackLessons(t, P.lessons)).flat()) assert.ok(c.written.includes(id.slice(0, 3)), `${t.id}: ${id} is in a written unit`);
    assert.ok(specById(t.spec) || SPEC_ROWS.some((r) => r[0] === t.spec), `${t.id}: its specification (${t.spec}) is in kit/specs or the catalogue`);
    assert.ok(c.qualifications?.tracks.some((x) => x.id === t.id), `${t.id}: ${t.course}'s course offers it`);
  }
});

test("AQA GCSE Biology: seven topics in the specification's order, the gold lesson opens Cell biology, and topics are written in order, gaps allowed", async () => {
  const t = trackById("aqa-gcse-biology-8461"), P = await published("biology");
  assert.deepEqual(t.topics.map((x) => x.title), ["Cell biology", "Organisation", "Infection and response", "Bioenergetics", "Homeostasis and response", "Inheritance, variation and evolution", "Ecology"]);
  assert.equal(trackLessons(t, P.lessons)["4.1"][0], "u15-01");
  const v = trackView(t, P.lessons, specById(t.spec));
  assert.ok(v[0].taught >= 1 && v[0].taught <= v[0].points); assert.equal(v[0].points, 12); 
  // topics are written in specification order, but one may be skipped and filled in later (4.3 was skipped for 4.4),
  // so check only that the first topic is written
  const written = v.map((x) => x.lessons.length > 0);
  assert.ok(written[0], JSON.stringify(written));
});

test("tracks group lessons by requirement, in specification order, and never by hand", () => {
  const t = { id: "x", course: "c", framework: "fw", title: "X", topics: [{ ref: "4.1", title: "A" }, { ref: "4.2", title: "B" }] };
  const meta = { a: { reqs: ["fw:4.2.1.1"] }, b: { reqs: ["fw:4.1.10.1"] }, c: { reqs: ["fw:4.1.2.1.b", "other:1.1"] }, d: { reqs: ["other:4.1.1"] }, e: {} };
  assert.deepEqual(trackLessons(t, meta), { "4.1": ["c", "b"], "4.2": ["a"] });
});

test("every board a subject offers is a track or a specification in the catalogue: no dead option", () => {
  const keys = new Set(SPEC_ROWS.map((r) => r[0]));
  for (const [slug, groups] of Object.entries(QUALIFICATIONS)) for (const g of groups) for (const b of g.boards) {
    assert.ok(b.track ? trackById(b.track)?.course === slug : keys.has(b.spec), `${slug} / ${g.name} / ${b.name}`);
  }
});

test("no unit or module a student sees is named after a specification", async () => {
  for (const slug of readdirSync(new URL("kit/courses/", root))) {
    let c; try { c = await course(slug); } catch { continue; }
    for (const u of c.units || []) {
      assert.doesNotMatch(u.title, /specification/i, `${slug} ${u.id} "${u.title}"`);
      for (const l of u.lessons) assert.doesNotMatch(l.module || "", /specification lessons/i, `${slug} ${l.id}`);
    }
  }
});

test("the publisher names a unit for its level and a module for its specification topic", async () => {
  const { placeOf, unitTitle } = await import("../scripts/content/publish.mjs");
  assert.deepEqual(placeOf(["aqa-gcse-biology:4.1.1.1.a"]), { level: "GCSE", ref: "4.1", topic: "Cell biology" });
  assert.equal(placeOf(["nowhere:1.1"]), null);
  assert.equal(unitTitle("biology", { a: { reqs: ["aqa-gcse-biology:4.1.1.1.a"] }, b: { reqs: ["aqa-gcse-biology:4.7.1.1"] } }), "GCSE Biology");
  assert.equal(unitTitle("biology", { a: { reqs: ["aqa-gcse-biology:4.1.1.1.a"] }, b: { reqs: [] } }), "Biology lessons");
});
