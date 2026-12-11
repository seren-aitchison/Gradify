// The reverse trial (supabase/migrations/20261211120000_reverse_trial.sql) against real PostgreSQL: earned by a first
// study pack, seven days of Pro once per learner, never for someone who has subscribed, and back to Free on its own.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";

const ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2", CAT = "00000000-0000-4000-8000-0000000000c3";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${ANA}', 'a@x'), ('${BEN}', 'b@x'), ('${CAT}', 'c@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  return { d, as, anon };
}
const one = async (p) => Object.values((await p)[0])[0];
const pack = (uid) => `insert into public.packs (user_id, engine, pack) values ('${uid}', 'browser', '{}'::jsonb)`;

test("reverse trial: earned by a first pack, once, seven days of Pro, then Free again with nothing to cancel", async () => {
  const { d, as, anon } = await db();
  assert.equal((await one(as(ANA, "select public.start_trial()"))).reason, "no pack", "not before a first pack");
  await d.sql(pack(ANA));
  const r = await one(as(ANA, "select public.start_trial()"));
  assert.equal(r.started, true);
  assert.equal(await one(d.sql(`select public.plan_of('${ANA}')`)), "plus");
  const mine = await one(as(ANA, "select public.my_plan()"));
  assert.equal(mine.plan, "plus"); assert.ok(mine.trial_ends); assert.equal(mine.trial_used, true);
  const days = await one(d.sql(`select extract(epoch from ends_at - started_at) / 86400 from public.plan_trials where user_id = '${ANA}'`));
  assert.equal(Math.round(Number(days)), 7);
  assert.equal((await one(as(ANA, "select public.start_trial()"))).reason, "used", "once per learner");

  // it ends on its own: no card, no Stripe, no cancelling
  await d.sql(`update public.plan_trials set started_at = now() - interval '8 days', ends_at = now() - interval '1 day' where user_id = '${ANA}'`);
  assert.equal(await one(d.sql(`select public.plan_of('${ANA}')`)), "free");
  const after = await one(as(ANA, "select public.my_plan()"));
  assert.equal(after.trial_ends, null); assert.equal(after.trial_used, true);
  assert.equal((await one(as(ANA, "select public.start_trial()"))).reason, "used", "and it can't be started again");
});

test("reverse trial: never for someone who has subscribed; learners can't write or read others' trials", async () => {
  const { d, as, anon } = await db();
  await d.sql(pack(BEN)); await d.sql(pack(CAT));
  await d.sql(`insert into public.subscriptions (user_id, stripe_subscription_id, status, plan) values ('${BEN}', 'sub_1', 'canceled', 'plus')`);
  assert.equal((await one(as(BEN, "select public.start_trial()"))).reason, "subscribed");
  assert.equal((await one(as(CAT, "select public.start_trial()"))).started, true);
  await assert.rejects(as(BEN, `insert into public.plan_trials (user_id, ends_at) values ('${BEN}', now() + interval '1 day')`), "only start_trial() writes");
  await assert.rejects(as(CAT, `update public.plan_trials set ends_at = now() + interval '7 days' where user_id = '${CAT}'`));
  assert.equal((await as(BEN, "select * from public.plan_trials")).length, 0, "another learner's trial is invisible");
  assert.equal((await as(CAT, "select * from public.plan_trials")).length, 1);
  await assert.rejects(anon("select public.start_trial()"));
  // seven days at most, even for the server
  await assert.rejects(d.sql(`insert into public.plan_trials (user_id, ends_at) values ('${ANA}', now() + interval '30 days')`));
});
