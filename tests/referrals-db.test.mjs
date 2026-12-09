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

test("referral pack gate: both people need 3 completed checked packs; rewards stay off until the server setting is on", async () => {
  const { d, as } = await db();
  const catCode = await one(as(CAT, "select public.my_referral_code()"));
  assert.equal(await one(as(BEN, `select public.claim_referral('${catCode}')`)), "recorded");
  const pack = async (uid, n, { review = true, grounded = "yes" } = {}) => {
    for (let i = 0; i < n; i++) {
      const [{ id }] = await d.sql(`insert into public.packs (user_id, engine, pack) values ('${uid}', 'claude', '{}') returning id`);
      const [{ id: card }] = await d.sql(`insert into public.cards (user_id, pack_id, front, back, grounded) values ('${uid}', '${id}', 'q', 'a', '${grounded}') returning id`);
      if (review) await d.sql(`insert into public.reviews (user_id, card_id, rating) values ('${uid}', '${card}', 'good')`);
    }
  };
  const progress = async (uid) => (await as(uid, "select * from public.my_referral_progress()"))[0];
  const status = async () => (await d.sql(`select reward_status, qualified_at is not null as q from public.referrals where referred_user = '${BEN}'`))[0];

  await pack(CAT, 3);
  await pack(BEN, 2);
  await pack(BEN, 3, { review: false });          // not studied: does not count
  await pack(BEN, 3, { grounded: "no" });         // nothing checked against the notes: does not count
  assert.deepEqual(await progress(BEN), { my_packs: 2, needed: 3, friends_met: 0, friends_joined: 0, i_was_referred: true, referrer_met: true });
  assert.equal(await one(as(CAT, "select public.settle_my_referrals()")), 0);
  assert.deepEqual(await status(), { reward_status: "not_eligible", q: false }, "friend has only 2");

  await pack(BEN, 1);
  assert.equal((await progress(CAT)).friends_met, 1);
  assert.equal(await one(as(BEN, "select public.settle_my_referrals()")), 0, "rewards off: nothing becomes eligible");
  assert.deepEqual(await status(), { reward_status: "not_eligible", q: true }, "qualification is recorded, reward stays off");

  await d.sql("update public.referral_settings set rewards_on = true");
  assert.equal(await one(as(CAT, "select public.settle_my_referrals()")), 1);
  assert.deepEqual(await status(), { reward_status: "eligible", q: true });
  assert.equal(await one(as(CAT, "select public.settle_my_referrals()")), 0, "settled once");

  await rejects(as(CAT, "select * from public.referral_settings"));
  await rejects(as(CAT, "update public.referral_settings set rewards_on = true"));
  await rejects(as(CAT, `select public.completed_checked_packs('${BEN}')`));
  await rejects(as(CAT, `update public.referrals set reward_status = 'issued'`));
});
