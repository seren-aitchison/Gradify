// "What are you studying?" (kit/ui/study-picker.js), the student's courses (kit/core/studying.js), a specification's
// topics (kit/ui/pathways.js groupSections) and the workbook index (kit/curriculum/catalogue.js), which must hold facts
// and headings only: the specification workbook's bullet text is the awarding bodies' copyright and stays private.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { buildGraph, LEVELS } from "../kit/curriculum/graph.js";
import { BOARDS, QUALS, SPEC_ROWS } from "../kit/curriculum/catalogue.js";
import { pickerOptions } from "../kit/ui/study-picker.js";
import { groupSections } from "../kit/ui/pathways.js";

const g = buildGraph({ courses: [] });

test("level → subject → board: GCSE Biology offers every GCSE board's specification, AQA first among boards", () => {
  const subjects = pickerOptions(g, { level: "gcse" });
  const bio = subjects.find((s) => s.key === "biology");
  assert.ok(bio && bio.onGradify && bio.count >= 6, "GCSE Biology is offered, as a Gradify course");
  assert.ok(subjects.findIndex((s) => !s.onGradify) === -1 || subjects.slice(0, subjects.findIndex((s) => !s.onGradify)).every((s) => s.onGradify), "Gradify's own courses come first");
  const boards = pickerOptions(g, { level: "gcse", subject: "biology" });
  assert.deepEqual(boards.filter((b) => b.kind === "exam-board").map((b) => b.board), ["AQA", "CCEA", "OCR", "Pearson Edexcel", "WJEC", "WJEC Eduqas"]);
  const aqa = boards.find((b) => b.board === "AQA").specs.find((s) => s.key === "aqa-gcse-biology");
  assert.equal(aqa.code, "8461"); assert.ok(aqa.linked > 0, "its topics are matched to lessons");
  // every level offers something, and a Scottish student sees SQA
  for (const l of LEVELS) assert.ok(pickerOptions(g, { level: l.key }).length, `${l.name} offers subjects`);
  assert.ok(pickerOptions(g, { level: "scotland", subject: "chemistry" }).some((b) => b.board === "SQA"));
});

test("a specification's sections are grouped under their topic, keeping the document's order", () => {
  const gr = groupSections([{ ref: "4.1.1.1", title: "Eukaryotes" }, { ref: "4.1.1.2", title: "Cells" }, { ref: "4.2.1", title: "Organisation" }, { ref: "B1.1", title: "Cell structures" }, { ref: "Topic 3", title: "Genome" }]);
  assert.deepEqual(gr.map((x) => [x.key, x.sections.length]), [["4.1", 2], ["4.2", 1], ["B1", 1], ["Topic 3", 1]]);
});

test("the student's courses: newest first, one entry per specification, at most six, and blocked storage is harmless", async () => {
  const mem = new Map();
  globalThis.localStorage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
  const { choose, studying, current, forget } = await import("../kit/core/studying.js");
  choose({ spec: "aqa-gcse-biology", name: "AQA GCSE Biology", course: "biology" });
  choose({ spec: "sqa-higher-chemistry", name: "SQA Higher Chemistry", course: "chemistry" });
  choose({ spec: "aqa-gcse-biology", name: "AQA GCSE Biology", course: "biology" });
  assert.deepEqual(studying().map((x) => x.spec), ["aqa-gcse-biology", "sqa-higher-chemistry"]);
  assert.equal(current("chemistry").spec, "sqa-higher-chemistry");
  for (let i = 0; i < 9; i++) choose({ spec: `s${i}`, name: `S${i}` });
  assert.equal(studying().length, 6);
  forget("s8"); assert.ok(!studying().some((x) => x.spec === "s8"));
  globalThis.localStorage = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } };
  assert.deepEqual(studying(), []); choose({ spec: "x", name: "X" });
  delete globalThis.localStorage;
});

test("the workbook index holds facts and headings only, and every row is complete", () => {
  assert.ok(SPEC_ROWS.length > 1000 && BOARDS.length >= 19);
  const ids = new Set();
  for (const r of SPEC_ROWS) {
    assert.equal(r.length, 12, r[0]); assert.ok(!ids.has(r[0]), `${r[0]} twice`); ids.add(r[0]);
    assert.ok(BOARDS.some((b) => b.key === r[1]) && QUALS.some((q) => q.key === r[2]), r[0]);
    assert.ok(r[3] && r[3].length <= 160, `${r[0]}: a name, not a passage`);
  }
  for (const q of QUALS) assert.ok(LEVELS.some((l) => l.key === q.level), `${q.key} belongs to a level`);
  // a section file is section numbers, headings and lesson ids: nothing longer than a heading
  for (const f of readdirSync(new URL("../kit/curriculum/catalogue/", import.meta.url))) {
    const d = JSON.parse(readFileSync(new URL(`../kit/curriculum/catalogue/${f}`, import.meta.url), "utf8"));
    assert.deepEqual(Object.keys(d).sort(), ["course", "id", "note", "sections"], f);
    assert.ok(ids.has(d.id) && f === `${d.id}.json`, f);
    for (const x of d.sections) {
      assert.ok(Object.keys(x).every((k) => ["lessons", "ref", "title", "summary"].includes(k)), `${f}: ${Object.keys(x)}`);
      assert.ok(!x.summary || x.summary.length <= 600, `${f} ${x.ref}: a summary, not a passage`);
      assert.ok(x.title.length <= 90 && x.ref.length <= 20, `${f} ${x.ref}: a heading`);
      for (const l of x.lessons) assert.ok(/^u\d{2}-\d{2,}$/.test(l.id) && ["strong", "moderate", "checked", "partly"].includes(l.band), `${f} ${x.ref}`);
    }
  }
});

test("your courses follow the account: newest change wins, removals stick, both sides end up the same", async () => {
  const { mergeStudying, syncStudying, studying, choose, forget } = await import("../kit/core/studying.js");
  const e = (spec, at) => ({ spec, name: spec, at });
  // union, newest first; a choice newer than a removal survives it; an older one doesn't
  const m = mergeStudying({ list: [e("a", 10), e("b", 20)], removed: { c: 25 } }, { list: [e("c", 30), e("b", 5), e("d", 1)], removed: { d: 2 } });
  assert.deepEqual(m.list.map((x) => [x.spec, x.at]), [["c", 30], ["b", 20], ["a", 10]]);
  assert.equal(mergeStudying({ list: Array.from({ length: 9 }, (_, i) => e(`s${i}`, i + 1)) }, {}).list.length, 6);
  // a device and an account: the device's new choice reaches the account, the account's reaches the device
  const mem = new Map();
  globalThis.localStorage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
  globalThis.addEventListener = () => {}; globalThis.dispatchEvent = () => {}; globalThis.CustomEvent = class { constructor(t, o) { this.type = t; this.detail = o?.detail; } };
  let profile = { learner: { studying: { list: [e("sqa-higher-chemistry", Date.now() - 1000)], removed: {} } } };
  const store = { getProfile: async () => profile, saveProfile: async (p) => { profile = { ...profile, ...p }; return profile; } };
  choose({ spec: "aqa-gcse-biology", name: "AQA GCSE Biology" });
  await syncStudying(store);
  assert.deepEqual(studying().map((x) => x.spec), ["aqa-gcse-biology", "sqa-higher-chemistry"], "the device has both");
  assert.deepEqual(profile.learner.studying.list.map((x) => x.spec), ["aqa-gcse-biology", "sqa-higher-chemistry"], "the account has both");
  // removed on this device: gone from the account at the next sync, and not brought back
  forget("sqa-higher-chemistry"); await syncStudying(store);
  assert.deepEqual(profile.learner.studying.list.map((x) => x.spec), ["aqa-gcse-biology"]);
  for (const k of ["localStorage", "addEventListener", "dispatchEvent", "CustomEvent"]) delete globalThis[k];
});

test("Claude's results hold Gradify's own words and lesson verdicts only, never the board's bullet text", () => {
  const dir = new URL("../kit/curriculum/catalogue-ai/", import.meta.url);
  let files = []; try { files = readdirSync(dir); } catch { return; }   // the pass hasn't run yet
  for (const f of files) {
    const d = JSON.parse(readFileSync(new URL(f, dir), "utf8"));
    assert.ok(Object.keys(d).every((k) => ["id", "model", "at", "sections", "topics", "boards"].includes(k)), f);
    // boards.mjs stamps the files it folded its verdicts into: which script, on which day, nothing else
    if (d.boards) assert.deepEqual(Object.keys(d.boards).sort(), ["by", "on"], f);
    for (const x of [...(d.sections || []), ...(d.topics || [])]) {
      assert.ok(Object.keys(x).every((k) => ["ref", "heading", "summary", "lessons"].includes(k)), `${f}: ${Object.keys(x)}`);
      assert.ok(x.heading.length <= 90 && x.summary.length <= 600, f);
    }
  }
});
