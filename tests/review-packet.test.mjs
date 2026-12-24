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
