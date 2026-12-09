// The progress-gated referral in the browser (kit/data/referrals.js): it never sends a count, promises nothing while
// the reward is off, and words progress plainly (own progress only, no deadline or urgency).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { REWARDS_ON, PACKS_NEEDED, progressLine, myProgress } = await import("../kit/data/referrals.js");

test("the reward starts off and matches the server's default of 3 packs", () => {
  assert.equal(REWARDS_ON, false);
  assert.equal(PACKS_NEEDED, 3);
  const sql = readFileSync(new URL("../supabase/migrations/20261220120000_referral_progress.sql", import.meta.url), "utf8");
  assert.match(sql, /rewards_on boolean not null default false/);
  assert.match(sql, new RegExp(`packs_needed int not null default ${PACKS_NEEDED}`));
  assert.match(sql, /checked_share numeric not null default 0\.8/, "the same 80% as CHECKED_SHARE in kit/wallet/evidence.js");
});

test("myProgress asks the server and sends no count", async () => {
  const calls = [];
  const store = { mode: "cloud", db: { rpc: async (name, args) => { calls.push([name, args]); return { data: name === "my_referral_progress" ? [{ packs_done: 2, packs_needed: 3, friends_joined: 1, friends_met: 0, referred: true, rewards_on: false }] : 0, error: null }; } } };
  const p = await myProgress(store);
  assert.deepEqual(calls, [["refresh_referral_progress", undefined], ["my_referral_progress", undefined]]);
  assert.equal(p.packs_done, 2);
  assert.equal((await myProgress({ mode: "local" })).packs_done, 0);
});

test("the progress line: nothing while off, plain and calm once on", () => {
  const p = { packs_done: 1, packs_needed: 3, friends_joined: 2, friends_met: 1, rewards_on: true };
  assert.equal(progressLine(p), null, "client flag off");
  assert.equal(progressLine({ ...p, rewards_on: false }, true), null, "server flag off");
  const line = progressLine(p, true);
  assert.match(line, /^You've completed 1 of 3 checked packs\./);
  assert.match(line, /Friends who joined through your link: 2\. You've both completed 3 with 1 of them\./);
  assert.match(progressLine({ ...p, packs_done: 5 }, true), /^You've completed 3 checked packs\./);
  assert.doesNotMatch(line, /\b(limited|hurry|left|ends|streak|rank|don't lose)\b/i);
});
