// Referrals (supabase/migrations/20261203120000_referrals.sql) against real PostgreSQL: one code per learner, a
// referral recorded once by the new account itself within 7 days, never its own code, and referrers see counts only.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";

const ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2", CAT = "00000000-0000-4000-8000-0000000000c3", OLD = "00000000-0000-4000-8000-0000000000d4";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email, created_at) values ('${ANA}', 'a@x', now() - interval '30 days'), ('${BEN}', 'b@x', now()), ('${CAT}', 'c@x', now()), ('${OLD}', 'o@x', now() - interval '8 days')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  return { d, as, anon };
}
const one = async (p) => Object.values((await p)[0])[0];

test("referrals: one stable code, claimed once by a new account, never its own, and only counts are visible", async () => {
  const { d, as, anon } = await db();
  const code = await one(as(ANA, "select public.my_referral_code()"));
  assert.match(code, /^[a-z0-9]{8}$/);
  assert.equal(await one(as(ANA, "select public.my_referral_code()")), code, "the same code every time");
  assert.equal(await one(as(ANA, `select public.claim_referral('${code}')`)), "too late", "an old account can't claim");
  assert.equal(await one(as(BEN, "select public.claim_referral('nonsense')")), "unknown code");
  assert.equal(await one(as(BEN, `select public.claim_referral('${code.toUpperCase()}')`)), "recorded");
  assert.equal(await one(as(BEN, `select public.claim_referral('${code}')`)), "already recorded");
  const benCode = await one(as(BEN, "select public.my_referral_code()"));
  assert.equal(await one(as(BEN, `select public.claim_referral('${benCode}')`)), "already recorded");
  assert.equal(await one(as(CAT, `select public.claim_referral('${await one(as(CAT, "select public.my_referral_code()"))}')`)), "own code");
  assert.equal(await one(as(OLD, `select public.claim_referral('${code}')`)), "too late");
  await rejects(anon(`select public.claim_referral('${code}')`));
  await rejects(as(ANA, "select * from public.referrals"));
  await rejects(as(ANA, "select * from public.referral_codes"));
  await rejects(as(BEN, `insert into public.referrals (referred_user, referrer, code) values ('${CAT}', '${ANA}', '${code}')`));
  assert.deepEqual((await as(ANA, "select * from public.my_referral_stats()"))[0], { joined: 1, paying: 0, rewarded: 0 });
  await d.sql(`insert into public.subscriptions (user_id, status) values ('${BEN}', 'active')`);
  assert.deepEqual((await as(ANA, "select * from public.my_referral_stats()"))[0], { joined: 1, paying: 1, rewarded: 0 }, "rewards stay off");
});
const rejects = (p) => assert.rejects(p, /permission|denied/i);

// Progress-gated reward (supabase/migrations/20261220120000_referral_progress.sql, ROADMAP P10): both learners must each
// complete 3 checked packs, counted by the server from their own rows. The reward flag starts off.
let packNo = 0;
/** A set of notes with `n` cards, `yes` of them matched to the notes, and `reviewed` of them reviewed once. */
async function pack(d, user, { n = 6, yes = n, reviewed = n, text = "Notes text the cards were checked against." } = {}) {
  const doc = `00000000-0000-4000-9000-${String(++packNo).padStart(12, "0")}`;
  await d.sql(`insert into public.documents (id, user_id, title, text) values ('${doc}', '${user}', 'Pack ${packNo}', ${text === null ? "null" : `'${text}'`})`);
  for (let i = 0; i < n; i++) {
    const [{ id }] = await d.sql(`insert into public.cards (user_id, document_id, front, back, grounded) values ('${user}', '${doc}', 'Q${i}', 'A${i}', '${i < yes ? "yes" : "partly"}') returning id`);
    if (i < reviewed) await d.sql(`insert into public.reviews (user_id, card_id, rating) values ('${user}', '${id}', 'good')`);
  }
  return doc;
}
const progress = async (as, uid) => (await as(uid, "select * from public.my_referral_progress()"))[0];
const status = async (d, uid) => (await d.sql(`select reward_status, progress_met_at from public.referrals where referred_user = '${uid}'`))[0];

test("referral progress: a free month only after EACH completes 3 checked packs, checked on the server, reward off", async () => {
  const { d, as } = await db();
  const code = await one(as(ANA, "select public.my_referral_code()"));
  assert.equal(await one(as(BEN, `select public.claim_referral('${code}')`)), "recorded");
  assert.equal(await one(as(BEN, "select public.refresh_referral_progress()")), 0);
  assert.deepEqual(await progress(as, BEN), { packs_done: 0, packs_needed: 3, friends_joined: 0, friends_met: 0, referred: true, rewards_on: false });

  // packs that don't count: mostly unmatched (60% < 80%), too small, not reviewed, or with no notes kept
  await pack(d, BEN, { n: 5, yes: 3 });
  await pack(d, BEN, { n: 4 });
  await pack(d, BEN, { n: 6, reviewed: 2 });
  await pack(d, BEN, { n: 6, text: null });
  assert.equal((await progress(as, BEN)).packs_done, 0, "none of those is a completed checked pack");
  // 80% matched and 80% reviewed is enough (5 cards: 4 yes, 4 reviewed)
  await pack(d, BEN, { n: 5, yes: 4, reviewed: 4 });
  await pack(d, BEN); await pack(d, BEN);
  assert.equal((await progress(as, BEN)).packs_done, 3);

  // the friend is there; the inviter isn't yet
  await pack(d, ANA); await pack(d, ANA);
  assert.equal(await one(as(BEN, "select public.refresh_referral_progress()")), 0);
  assert.equal((await status(d, BEN)).progress_met_at, null);
  // another learner's packs never count for anyone else
  await pack(d, CAT);
  assert.equal(await one(as(ANA, "select public.refresh_referral_progress()")), 0);

  await pack(d, ANA);
  assert.equal(await one(as(ANA, "select public.refresh_referral_progress()")), 1, "both sides met");
  const s = await status(d, BEN);
  assert.ok(s.progress_met_at, "timestamped");
  assert.equal(s.reward_status, "not_eligible", "the reward flag is off: nothing is promised or issued");
  assert.equal(await one(as(BEN, "select public.refresh_referral_progress()")), 0, "met once, not again");
  assert.deepEqual(await progress(as, ANA), { packs_done: 3, packs_needed: 3, friends_joined: 1, friends_met: 1, referred: false, rewards_on: false });
  assert.deepEqual((await as(ANA, "select * from public.my_referral_stats()"))[0], { joined: 1, paying: 0, rewarded: 0 });

  // the app can't ask about anyone's count, see or change the settings, or write the result
  await rejects(as(BEN, `select public.checked_packs_completed('${ANA}')`));
  await rejects(as(BEN, "select * from public.referral_settings"));
  await rejects(as(BEN, "update public.referral_settings set rewards_on = true"));
  await rejects(as(BEN, `update public.referrals set reward_status = 'eligible' where referred_user = '${BEN}'`));
  await assert.rejects(as(BEN, "select public.refresh_referral_progress(3)"), /does not exist/, "it takes no count from the app");
});

test("referral progress: once the owner switches the reward on, met referrals become eligible, capped per month", async () => {
  const { d, as } = await db();
  const code = await one(as(ANA, "select public.my_referral_code()"));
  for (const u of [BEN, CAT]) assert.equal(await one(as(u, `select public.claim_referral('${code}')`)), "recorded");
  for (const u of [ANA, BEN, CAT]) { await pack(d, u); await pack(d, u); await pack(d, u); }
  assert.equal(await one(as(ANA, "select public.refresh_referral_progress()")), 2);
  assert.equal((await status(d, BEN)).reward_status, "not_eligible");
  // the owner's switch (docs/REFERRALS.md), with a cap of 1 a month for this test
  await d.sql("update public.referral_settings set rewards_on = true, monthly_cap = 1");
  await as(ANA, "select public.refresh_referral_progress()");
  const statuses = (await d.sql("select reward_status from public.referrals")).map((r) => r.reward_status).sort();
  assert.deepEqual(statuses, ["eligible", "not_eligible"], "the cap holds");
  assert.equal((await progress(as, BEN)).rewards_on, true);
  assert.equal(await one(as(OLD, "select public.refresh_referral_progress()")), 0, "a learner with no referrals changes nothing");
});
