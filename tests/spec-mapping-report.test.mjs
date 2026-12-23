// The read-only mapping gap report (scripts/curriculum/spec-mapping-report.mjs): it classifies every point once, skips coarse views, and changes no mapping.
import { test } from "node:test";
import assert from "node:assert/strict";
import { reportFor, markdown } from "../scripts/curriculum/spec-mapping-report.mjs";

test("GCSE Biology: every point has one status, and the summary adds up", async () => {
  const r = await reportFor("aqa-gcse-biology-8461");
  assert.equal(r.rows.length, r.sum.points);
  assert.equal(r.sum.high + r.sum.review + r.sum.unmapped + r.sum.coarse, r.sum.points);
  assert.ok(r.rows.every((x) => ["MAPPED", "PARTIAL", "UNMAPPED", "COARSE_SKIP"].includes(x.status)));
  assert.match(markdown([r]), /\| AQA GCSE Biology \(8461\) \| 97 \|/);
});

test("GCSE History is skipped as coarse, never mapped", async () => {
  const r = await reportFor("aqa-gcse-history-8145");
  assert.ok(r.rows.every((x) => x.status === "COARSE_SKIP" && x.tier === null));
});

test("a view with no lessons mapped reports every point unmapped", async () => {
  const r = await reportFor("aqa-a-level-economics-7136");
  assert.equal(r.sum.unmapped, r.sum.points);
});

test("a matcher proposal is never counted as a mapped lesson", async () => {
  const r = await reportFor("aqa-gcse-physics-8463");   // proposals only: no statement has an AI or person's decision
  assert.equal(r.sum.unmapped, r.sum.points);
  assert.ok(r.sum.proposed > 0);
});
