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
