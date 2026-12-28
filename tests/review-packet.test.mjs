// The review packet (scripts/curriculum/review-packet.mjs) is read-only and flags weak proposals; it never promotes one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { packetFor, titleOverlap, flagsOf } from "../scripts/curriculum/review-packet.mjs";

test("GCSE Physics packet: every row is an undecided strong proposal, and building it changes no mapping", async () => {
  const f = new URL("../kit/curriculum/maps/aqa-gcse-physics.json", import.meta.url), before = readFileSync(f, "utf8");
  const p = await packetFor("aqa-gcse-physics");
  assert.ok(p.rows.length > 100);
  const store = JSON.parse(before);
  for (const r of p.rows) { assert.ok(!["ai-confirmed", "verified"].includes(store.links[r.ref].status), r.ref); assert.ok(r.strong.every((c) => c.confidence === "strong")); assert.ok(r.flags.includes("partial-only")); }
  assert.equal(readFileSync(f, "utf8"), before);
});

test("the title-overlap and generic-term flags", () => {
  assert.equal(titleOverlap("Ohm's law", ["Resistors"]), 0);
  assert.equal(titleOverlap("Specific heat capacity", ["Temperature changes in a system and specific heat capacity"]), 3);
  assert.ok(flagsOf({ matched: ["system", "energy"], share: 0.3, coverage: "partial" }).includes("generic-terms"));
  assert.ok(!flagsOf({ matched: ["thermistor", "ldr"], share: 0.8, coverage: "partial" }).includes("generic-terms"));
});

test("GCSE Physics review queue: the 15 that meet the filter are tagged, none is a decided link, and every proposed lesson is university-level", async () => {
  const queue = JSON.parse(readFileSync(new URL("../docs/spec-review/aqa-gcse-physics-queue.json", import.meta.url), "utf8"));
  const store = JSON.parse(readFileSync(new URL("../kit/curriculum/maps/aqa-gcse-physics.json", import.meta.url), "utf8"));
  const p = await packetFor("aqa-gcse-physics");
  const filtered = p.rows.filter((r) => r.flags.includes("title-overlap") && !r.flags.some((f) => ["generic-terms", "low-share", "lesson-reused"].includes(f))).map((r) => r.ref).sort();
  assert.deepEqual(Object.keys(queue.queue).sort(), filtered);
  for (const [ref, v] of Object.entries(queue.queue)) {
    assert.ok(queue.tags[v.tag], ref);
    assert.ok(!["ai-confirmed", "verified"].includes(store.links[ref].status), `${ref} must stay a proposal`);
  }
  // the hard requirement: no proposal is GCSE-level, so none can be promoted without a GCSE lesson or a level check
  assert.ok(p.rows.every((r) => /^Year \d/.test(r.level || "")), "every proposed lesson carries a university-year level");
  // a lesson standing for several statements is named as a hub
  for (const [, v] of Object.entries(queue.queue).filter(([, v]) => v.lesson === "u46-08")) assert.ok(v.hub);
});

test("GCSE Computer Science review queue: all 62 level-matched proposals are tagged, the 3-statement cap holds, and only the 45 owner-confirmed rows are decided links (partial, AI-checked, never verified)", async () => {
  const queue = JSON.parse(readFileSync(new URL("../docs/spec-review/aqa-gcse-computer-science-queue.json", import.meta.url), "utf8"));
  const store = JSON.parse(readFileSync(new URL("../kit/curriculum/maps/aqa-gcse-computer-science.json", import.meta.url), "utf8"));
  const p = await packetFor("aqa-gcse-computer-science");
  // the packet lists only undecided proposals; the queue also holds the rows since decided
  const open = p.rows.filter((r) => /^GCSE/.test(r.level || "")).map((r) => r.ref), decided = Object.keys(queue.queue).filter((r) => store.links[r].status === "ai-confirmed");
  assert.deepEqual(Object.keys(queue.queue).sort(), [...open, ...decided].sort());
  assert.equal(decided.length, 45);
  const perLesson = {};
  for (const [ref, v] of Object.entries(queue.queue)) {
    assert.ok(queue.tags[v.tag], ref);
    const L = store.links[ref];
    if (v.tag === "READY_PARTIAL" || v.recorded) {
      const want = v.recorded || v.lesson;
      assert.equal(L.status, "ai-confirmed", ref); assert.equal(L.lessons.length, 1); assert.equal(L.lessons[0].id, want); assert.equal(L.lessons[0].coverage, "partial");
      if (!v.audited) perLesson[want] = (perLesson[want] || 0) + 1;
    } else assert.ok(!["ai-confirmed", "verified"].includes(L.status), `${ref} must stay a proposal`);
  }
  for (const [lesson, n] of Object.entries(perLesson)) assert.ok(n <= 3, `${lesson} stands for ${n} recorded statements`);
  for (const [, v] of Object.entries(queue.queue)) if (v.tag === "CAPPED_NEEDS_AUDIT") assert.ok(v.hub, "a capped statement names its hub");
});

for (const [fw, re, nDecided] of [["aqa-gcse-maths", /^GCSE/, 21], ["aqa-a-level-maths", /^(A level|GCSE and A level)/, 26]]) {
  test(`${fw} review queue: every level-matched proposal is tagged, the 3-statement cap holds, and only the ${nDecided} owner-confirmed rows are decided (partial, AI-checked, never verified)`, async () => {
    const queue = JSON.parse(readFileSync(new URL(`../docs/spec-review/${fw}-queue.json`, import.meta.url), "utf8"));
    const store = JSON.parse(readFileSync(new URL(`../kit/curriculum/maps/${fw}.json`, import.meta.url), "utf8"));
    const p = await packetFor(fw);
    const open = p.rows.filter((r) => re.test(r.level || "")).map((r) => r.ref), decided = Object.keys(queue.queue).filter((r) => store.links[r].status === "ai-confirmed");
    assert.deepEqual(Object.keys(queue.queue).sort(), [...open, ...decided].sort());
    assert.equal(decided.length, nDecided);
    const per = {};
    for (const [ref, v] of Object.entries(queue.queue)) {
      const L = store.links[ref];
      assert.ok(queue.tags[v.tag], ref);
      if (v.tag === "BETTER_LESSON_EXISTS") assert.ok(v.alternative, `${ref} names its better lesson`);
      if (v.recorded) { assert.equal(L.status, "ai-confirmed", ref); assert.equal(L.lessons.length, 1); assert.equal(L.lessons[0].id, v.recorded); assert.equal(L.lessons[0].coverage, "partial"); per[v.recorded] = (per[v.recorded] || 0) + 1; }
      else assert.ok(!["ai-confirmed", "verified"].includes(L.status), `${ref} must stay a proposal`);
    }
    for (const [lesson, n] of Object.entries(per)) assert.ok(n <= 3, `${lesson} stands for ${n} statements`);
  });
}
