// Gradify AI's server-side controls (supabase/migrations/20261111120000_ai_controls.sql), run for real in a temporary
// PostgreSQL: who may claim and settle uses, testers while AI is off, allowances and their resets, failed and stale
// requests, subscription changes, conversations, rate limits, fair-use and spending caps, pricing, the response cache
// and the owner's overview. The Edge Functions call ai_claim_for / ai_settle_for as the service role; learners can't.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";

const A = "00000000-0000-4000-8000-00000000000a", B = "00000000-0000-4000-8000-00000000000b";
const OPEN = "update public.ai_settings set enabled = true, per_minute = 1000, per_hour = 1000, global_per_minute = 1000";

// These tests are about the controls, so both learners are on Gradify Pro ('plus') and have allowed Gradify AI, with
// small allowances. Who gets AI at all is tests/ai-entitlement.test.mjs.
async function db({ plain = false } = {}) {
  const d = await tempDb();
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((x) => x.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    grant all on all tables in schema public to anon, authenticated, service_role;
    grant all on all sequences in schema public to anon, authenticated, service_role;
    insert into auth.users (id, email) values ('${A}', 'a@x'), ('${B}', 'b@x') on conflict do nothing;`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q}; `).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const svc = (q) => d.sql(`set role service_role; ${q}; `).finally(() => d.sql("reset role;"));
  const owner = (q) => d.sql(q);
  const claim = async (uid, mode = "socratic", { conv = null, input = 1000, output = 1000, site = "web" } = {}) =>
    (await svc(`select * from public.ai_claim_for('${uid}', '${mode}', '${site}', ${conv ? `'${conv}'` : "null"}, ${input}, ${output})`))[0];
  const settle = async (uid, id, { model = "claude-opus-5-5", input = 1000, output = 500, cr = 0, cw = 0, outcome = "ok" } = {}) =>
    Number((await svc(`select public.ai_settle_for(${id}, '${uid}', '${model}', ${input}, ${output}, ${cr}, ${cw}, '${outcome}') as c`))[0].c);
  const allowance = async (uid, f) => (await as(uid, "select * from public.my_ai_allowance()")).find((r) => r.feature === f);
  if (!plain) await d.sql(`insert into public.ai_consents (user_id, version) values ('${A}', 1), ('${B}', 1);
    insert into public.subscriptions (user_id, stripe_customer_id, stripe_subscription_id, status, plan, billing_interval, current_period_start, current_period_end)
    select u, 'cus_' || right(u::text, 1), 'sub_' || right(u::text, 1), 'active', 'plus', 'month', date_trunc('month', now()), date_trunc('month', now()) + interval '1 month' from unnest(array['${A}', '${B}']::uuid[]) u;
    update public.ai_limits set per_period = case feature when 'tutor' then 5 when 'explain' then 5 when 'pack' then 1 else 2 end where plan = 'plus';
    update public.ai_plan_caps set monthly_pence = 100, conversation_turns = 12 where plan = 'plus';`);
  const pro = (uid, start = "now() - interval '5 days'", end = "now() + interval '25 days'", status = "active") =>
    owner(`insert into public.subscriptions (user_id, stripe_customer_id, stripe_subscription_id, status, plan, billing_interval, current_period_start, current_period_end)
      values ('${uid}', 'cus_${uid.slice(-1)}', 'sub_${uid.slice(-1)}', '${status}', 'pro', 'month', ${start}, ${end})
      on conflict (user_id) do update set status = excluded.status, plan = excluded.plan, current_period_start = excluded.current_period_start, current_period_end = excluded.current_period_end`);
  return { as, svc, owner, claim, settle, allowance, pro, close: d.close };
}

test("learners can't claim, settle, read the cache or see the owner's overview; only the server can", async () => {
  const x = await db();
  await x.owner(OPEN);
  for (const q of [
    "select * from public.ai_claim('socratic', 'x')",
    "select public.ai_settle(1, 0, 0, true)",
    `select * from public.ai_claim_for('${A}', 'socratic', 'x', null, 0, 0)`,
    `select public.ai_settle_for(1, '${A}', 'm', 0, 0, 0, 0, 'failed')`,
    "select public.ai_cache_get('k')",
    "select public.ai_cache_put('k', 'explain', '{}'::jsonb, 'm')",
    `select public.ai_cost_pence('claude-opus-5-5', 1, 1, 0, 0)`,
    "select public.ai_admin_overview()",
  ]) await assert.rejects(x.as(A, q), q);
  assert.equal((await x.as(A, "select public.ai_is_admin() as a"))[0].a, false);
  // the race that motivated this: a learner marking their own in-flight request failed to get the use back
  const r = await x.claim(A, "pack");
  await assert.rejects(x.as(A, `select public.ai_settle(${r.usage_id}, 0, 0, true)`));
  assert.equal((await x.as(A, `update public.tutor_usage set status = 'failed' where id = ${r.usage_id} returning id`)).length, 0, "no update policy either");
  assert.equal((await x.allowance(A, "pack")).used, 1);
  // learners still can't read the settings, prices, testers list, admins list or cache
  for (const t of ["ai_settings", "ai_prices", "ai_cache"]) assert.equal((await x.as(A, `select * from public.${t}`)).length, 0, t);
  await x.close();
});

test("Gradify AI is off for ordinary learners and on for testers until the owner switches it on", async () => {
  const x = await db();
  await x.owner("update public.ai_settings set per_minute = 1000, per_hour = 1000");
  assert.equal((await x.claim(A)).reason, "ai_off");
  assert.equal((await x.allowance(A, "tutor")).enabled, false);
  await x.owner(`insert into public.ai_testers (user_id) values ('${A}')`);
  assert.ok((await x.claim(A)).usage_id, "tester can use it");
  assert.equal((await x.allowance(A, "tutor")).enabled, true);
  assert.equal((await x.claim(B)).reason, "ai_off", "everyone else still can't");
  assert.equal((await x.allowance(B, "tutor")).enabled, false);
  // a learner sees whether they're a tester, and nobody else's row
  assert.equal((await x.as(A, "select * from public.ai_testers")).length, 1);
  assert.equal((await x.as(B, "select * from public.ai_testers")).length, 0);
  await x.close();
});

test("an exhausted allowance is refused with what the learner needs to know; usage is shared by web and app", async () => {
  const x = await db();
  await x.owner(OPEN);
  for (let i = 0; i < 5; i++) { const r = await x.claim(A, "socratic", { site: i % 2 ? "ios" : "web" }); await x.settle(A, r.usage_id); }
  const r = await x.claim(A, "socratic", { site: "ios" });
  assert.equal(r.reason, "allowance"); assert.equal(r.plan, "plus"); assert.equal(r.used, 5); assert.equal(r.allowance, 5);
  assert.ok(new Date(r.period_end) > new Date());
  const a = await x.allowance(A, "tutor");
  assert.equal(a.used, 5); assert.equal(a.allowance, 5);
  // other features are separate
  assert.ok((await x.claim(A, "explain")).usage_id);
  await x.close();
});

test("failed requests give the use back but their cost still counts; stale reservations stop counting", async () => {
  const x = await db();
  await x.owner(OPEN);
  const r = await x.claim(A, "pack");
  const cost = await x.settle(A, r.usage_id, { input: 10000, output: 20000, outcome: "failed" });
  assert.ok(cost > 0, "a failed call that used tokens has a cost");
  assert.equal((await x.allowance(A, "pack")).used, 0, "the use is given back");
  const [{ s }] = await x.owner("select public.ai_month_spend_pence() as s");
  assert.equal(Number(s), cost, "the spend includes the failed call");
  // settling twice does nothing
  assert.equal(await x.settle(A, r.usage_id, { outcome: "ok" }), Number((await x.owner(`select public.ai_cost_pence('claude-opus-5-5', 1000, 500, 0, 0) as c`))[0].c));
  assert.equal((await x.owner(`select status from public.tutor_usage where id = ${r.usage_id}`))[0].status, "failed");
  // a reservation in flight counts; one older than stale_minutes (the function died) doesn't
  const r2 = await x.claim(A, "pack");
  assert.equal((await x.allowance(A, "pack")).used, 1);
  assert.equal((await x.claim(A, "pack")).reason, "allowance");
  await x.owner(`update public.tutor_usage set created_at = now() - interval '11 minutes' where id = ${r2.usage_id}`);
  assert.equal((await x.allowance(A, "pack")).used, 0);
  assert.ok((await x.claim(A, "pack")).usage_id);
  await x.close();
});

test("allowances reset when the billing period renews", async () => {
  const x = await db();
  await x.owner(OPEN);
  // uses before the current period don't count
  await x.owner(`insert into public.tutor_usage (user_id, mode, status, created_at) select '${A}', 'socratic', 'ok', date_trunc('month', now()) - interval '1 day' from generate_series(1, 5)`);
  assert.equal((await x.allowance(A, "tutor")).used, 0);
  assert.ok((await x.claim(A)).usage_id);
  // Ultra: uses before the current period started don't count; uses inside it do
  await x.pro(B, "now() - interval '2 days'", "now() + interval '28 days'");
  await x.owner(`insert into public.tutor_usage (user_id, mode, status, created_at) select '${B}', 'pack', 'ok', now() - interval '3 days' from generate_series(1, 20);
    insert into public.tutor_usage (user_id, mode, status, created_at) select '${B}', 'pack', 'ok', now() - interval '1 day' from generate_series(1, 3)`);
  assert.equal((await x.allowance(B, "pack")).used, 3);
  assert.equal((await x.allowance(B, "pack")).allowance, 8);
  // the period renews (Stripe moves it on): back to zero
  await x.owner("update public.subscriptions set current_period_start = now() - interval '1 minute', current_period_end = now() + interval '30 days'");
  assert.equal((await x.allowance(B, "pack")).used, 0);
  await x.close();
});

test("subscription changes: upgrading gives Ultra's allowance at once, downgrading gives Pro's, cancelling ends it", async () => {
  const x = await db();
  await x.owner(OPEN);
  for (let i = 0; i < 5; i++) await x.settle(A, (await x.claim(A)).usage_id);
  assert.equal((await x.claim(A)).reason, "allowance");
  // upgrade: the Ultra period starts now, so earlier uses don't count against it
  await x.owner(`update public.tutor_usage set created_at = now() - interval '1 minute'`);
  await x.pro(A, "now() - interval '1 second'", "now() + interval '30 days'");
  let a = await x.allowance(A, "tutor");
  assert.equal(a.plan, "pro"); assert.equal(a.allowance, 60); assert.equal(a.used, 0);
  for (let i = 0; i < 10; i++) await x.settle(A, (await x.claim(A)).usage_id);
  // a payment fails: still Ultra during the grace period
  await x.owner("update public.subscriptions set status = 'past_due'");
  assert.equal((await x.allowance(A, "tutor")).plan, "pro");
  // downgrade to Gradify Pro: its allowance, and this period's uses already count
  await x.owner("update public.subscriptions set status = 'active', plan = 'plus'");
  a = await x.allowance(A, "tutor");
  assert.equal(a.plan, "plus"); assert.equal(a.allowance, 5); assert.equal(a.used, 10);
  assert.equal((await x.claim(A)).reason, "allowance");
  // cancelled and expired: no Gradify AI
  await x.owner("update public.subscriptions set status = 'canceled', current_period_end = now() - interval '10 days'");
  assert.equal((await x.claim(A)).reason, "plan_required");
  await x.close();
});

test("a tutor conversation uses one allowance however many turns it has, up to the plan's turn limit", async () => {
  const x = await db();
  await x.owner(OPEN);
  const c1 = "11111111-1111-4111-8111-111111111111", c2 = "22222222-2222-4222-8222-222222222222";
  const first = await x.claim(A, "socratic", { conv: c1 });
  assert.equal(first.counted, true);
  await x.settle(A, first.usage_id);
  for (let t = 2; t <= 12; t++) {
    const r = await x.claim(A, "socratic", { conv: c1 });
    assert.ok(r.usage_id, `turn ${t}`); assert.equal(r.counted, false, `turn ${t} is free`);
    await x.settle(A, r.usage_id);
  }
  assert.equal((await x.allowance(A, "tutor")).used, 1);
  assert.equal((await x.claim(A, "socratic", { conv: c1 })).reason, "conversation_long", "conversations end at the plan's turn limit");
  // the same id in another mode is a new conversation
  assert.equal((await x.claim(A, "examiner", { conv: c1 })).counted, true);
  // a conversation whose first turn failed hasn't used anything, so its next turn is the counted one
  const f = await x.claim(A, "socratic", { conv: c2 }); await x.settle(A, f.usage_id, { outcome: "failed" });
  assert.equal((await x.claim(A, "socratic", { conv: c2 })).counted, true);
  // after a day, the same conversation counts again
  await x.owner(`update public.tutor_usage set created_at = now() - interval '25 hours' where conversation_id = '${c1}'`);
  assert.equal((await x.claim(A, "socratic", { conv: c1 })).counted, true);
  await x.close();
});

test("rate limits per learner and across everyone", async () => {
  const x = await db();
  await x.owner("update public.ai_settings set enabled = true, per_minute = 2, per_hour = 3, global_per_minute = 1000");
  assert.ok((await x.claim(A, "explain")).usage_id);
  assert.ok((await x.claim(A, "explain")).usage_id);
  assert.equal((await x.claim(A, "explain")).reason, "rate", "third in a minute");
  assert.ok((await x.claim(B, "explain")).usage_id, "another learner isn't affected");
  await x.owner(`update public.tutor_usage set created_at = now() - interval '2 minutes' where user_id = '${A}'`);
  assert.ok((await x.claim(A, "explain")).usage_id, "a minute later");
  assert.equal((await x.claim(A, "explain")).reason, "rate", "fourth in an hour");
  await x.owner("update public.ai_settings set per_minute = 1000, per_hour = 1000, global_per_minute = 2");
  await x.owner("update public.tutor_usage set created_at = now()");
  assert.equal((await x.claim(B, "explain")).reason, "busy");
  await x.close();
});

test("spending caps: each learner's monthly fair-use cap, the daily budget and the monthly budget", async () => {
  const x = await db();
  await x.owner(`${OPEN}; update public.ai_plan_caps set monthly_pence = 10 where plan = 'plus'`);
  const r = await x.claim(A, "pack");
  await x.settle(A, r.usage_id, { input: 50000, output: 20000 });   // about 47p at Opus prices
  assert.equal((await x.claim(A, "explain")).reason, "fair_use");
  assert.ok((await x.claim(B, "explain")).usage_id, "only that learner is paused");
  // in-flight reservations count at their worst case, so a burst can't overshoot the budget
  // today so far: A's 47.4p. Packs and quizzes run on Sonnet, so 30k in / 32k out reserves about 30p:
  // one fits under 80p, a second doesn't
  await x.owner("update public.ai_plan_caps set monthly_pence = 100000; update public.ai_settings set daily_budget_pence = 80");
  const big = await x.claim(B, "pack", { input: 30000, output: 32000 });
  assert.ok(big.usage_id, "about 30p reserved"); assert.equal(big.model, "claude-sonnet-5-5");
  assert.equal((await x.claim(B, "questions", { input: 30000, output: 32000 })).reason, "budget");
  await x.owner("update public.ai_settings set daily_budget_pence = 100000, monthly_budget_pence = 1");
  assert.equal((await x.claim(B, "explain")).reason, "budget");
  await x.close();
});

test("costs are worked out from each model's prices, including cached input; unknown models are priced high", async () => {
  const x = await db();
  const cost = async (m, i, o, cr = 0, cw = 0) => Number((await x.owner(`select public.ai_cost_pence('${m}', ${i}, ${o}, ${cr}, ${cw}) as c`))[0].c);
  // Opus 5.5: $4 in, $20 out, $0.20 cache read, $5 cache write per million tokens; £0.79 per $
  assert.equal(await cost("claude-opus-5-5", 1_000_000, 0), 316);
  assert.equal(await cost("claude-opus-5-5", 0, 1_000_000), 1580);
  assert.equal(await cost("claude-opus-5-5", 0, 0, 1_000_000, 0), 15.8);
  assert.equal(await cost("claude-opus-5-5", 0, 0, 0, 1_000_000), 395);
  assert.equal(await cost("claude-opus-5-5", 10000, 2000), 6.32);
  assert.equal(await cost("some-new-model", 1_000_000, 0), 632, "the 'default' row");
  await x.close();
});

test("the response cache: a hit costs nothing and gives the use back; entries expire", async () => {
  const x = await db();
  await x.owner(OPEN);
  assert.equal((await x.svc("select public.ai_cache_get('k1') as r"))[0].r, null);
  await x.svc(`select public.ai_cache_put('k1', 'explain', '{"answer":"x","fromLesson":true}'::jsonb, 'claude-opus-5-5')`);
  assert.deepEqual((await x.svc("select public.ai_cache_get('k1') as r"))[0].r, { answer: "x", fromLesson: true });
  const r = await x.claim(A, "explain");
  assert.equal(await x.settle(A, r.usage_id, { outcome: "cached", input: 0, output: 0 }), 0);
  assert.equal((await x.allowance(A, "explain")).used, 0);
  assert.equal(Number((await x.owner("select hits from public.ai_cache where key = 'k1'"))[0].hits), 1);
  await x.owner("update public.ai_cache set created_at = now() - interval '31 days'");
  assert.equal((await x.svc("select public.ai_cache_get('k1') as r"))[0].r, null, "older than cache_days");
  await x.close();
});

test("the owner's overview: only for admins, with spend, features, days and learners by id prefix only", async () => {
  const x = await db();
  await x.owner(OPEN);
  await x.settle(A, (await x.claim(A, "pack")).usage_id, { input: 20000, output: 10000 });
  await x.settle(B, (await x.claim(B, "explain")).usage_id, { outcome: "failed", input: 1000, output: 0 });
  await assert.rejects(x.as(A, "select public.ai_admin_overview()"));
  await x.owner(`insert into public.ai_admins (user_id) values ('${A}')`);
  assert.equal((await x.as(A, "select public.ai_is_admin() as a"))[0].a, true);
  const o = (await x.as(A, "select public.ai_admin_overview() as o"))[0].o;
  assert.equal(o.settings.enabled, true);
  assert.equal(o.month.requests, 2); assert.equal(o.month.learners, 2);
  assert.ok(o.month.spend_pence > 0);
  const pack = o.by_feature.find((f) => f.feature === "pack");
  assert.equal(pack.requests, 1); assert.equal(pack.counted, 1); assert.equal(pack.input_tokens, 20000);
  assert.equal(o.by_feature.find((f) => f.feature === "explain").failed, 1);
  assert.equal(o.top_learners[0].learner, A.slice(0, 8));
  assert.ok(!JSON.stringify(o).includes("a@x"), "no emails");
  assert.equal(o.by_day.length, 1);
  await assert.rejects(x.as(B, "select public.ai_admin_overview()"), "B is not an admin");
  await x.close();
});

test("the owner-only overview can't be called by learners or the service role", async () => {
  const x = await db();
  await assert.rejects(x.as(A, "select public.ai_usage_overview()"));
  await assert.rejects(x.svc("select public.ai_usage_overview()"));
  const [{ o }] = await x.owner("select public.ai_usage_overview() as o");
  assert.equal(o.settings.enabled, false); assert.equal(o.month.requests, 0);
  await x.close();
});

test("each feature names its model: Opus for tutoring and explanations, Sonnet for packs and quizzes; the owner can switch", async () => {
  const x = await db();
  await x.owner("update public.ai_limits set per_period = 25 where plan = 'plus'");
  await x.owner(OPEN);
  const want = { socratic: "claude-opus-5-5", mark: "claude-opus-5-5", explain: "claude-opus-5-5", card: "claude-opus-5-5", pack: "claude-sonnet-5-5", questions: "claude-sonnet-5-5", summarise: "claude-sonnet-5-5", exam: "claude-sonnet-5-5", food: "claude-sonnet-5-5" };
  for (const [mode, model] of Object.entries(want)) assert.equal((await x.claim(A, mode)).model, model, mode);
  // the reservation is priced at the feature's model
  const est = async (uid, mode) => Number((await x.owner(`select est_pence from public.tutor_usage where user_id = '${uid}' and mode = '${mode}' order by id desc limit 1`))[0].est_pence);
  await x.claim(B, "pack", { input: 10000, output: 10000 });
  assert.equal(await est(B, "pack"), 9.48, "(10k × $2 + 10k × $10) / 1M × 79p");
  await x.owner("update public.ai_feature_models set model = 'claude-opus-5-5' where feature = 'quiz'");
  assert.equal((await x.claim(B, "questions")).model, "claude-opus-5-5");
  // learners can't see or change the choice
  assert.equal((await x.as(A, "select * from public.ai_feature_models")).length, 0);
  // a plan can be given its own model for a feature
  await x.owner("insert into public.ai_plan_models (feature, plan, model) values ('explain', 'plus', 'claude-sonnet-5-5')");
  assert.equal((await x.claim(A, "explain")).model, "claude-sonnet-5-5");
  await x.close();
});

test("the starting allowances and caps: Free has none", async () => {
  const x = await db({ plain: true });
  const lim = await x.owner("select feature, plan, per_period from public.ai_limits order by plan, feature");
  assert.deepEqual(lim.map((r) => `${r.plan} ${r.feature} ${r.per_period}`), ["free explain 0", "free food 0", "free pack 0", "free quiz 0", "free tools 0", "free tutor 0",
    "plus explain 15", "plus food 90", "plus pack 3", "plus quiz 5", "plus tools 10", "plus tutor 25", "pro explain 40", "pro explainback 20", "pro food 90", "pro pack 8", "pro photomark 60", "pro quiz 12", "pro tools 30", "pro tutor 60"]);
  const caps = await x.owner("select plan, monthly_pence, conversation_turns, pack_chars, audio_minutes from public.ai_plan_caps order by plan");
  assert.deepEqual(caps.map((r) => [r.plan, Number(r.monthly_pence), r.conversation_turns, r.pack_chars, r.audio_minutes]), [["free", 0, 12, 40000, 0], ["plus", 350, 20, 80000, 120], ["pro", 750, 30, 120000, 300]]);
  await x.close();
});

// The fair-use cap counts the request being claimed (20261119130000_fair_use_cap_includes_request.sql)
const capCost = async (x, model, input, output) => Number((await x.owner(`select public.ai_cost_pence('${model}', ${input}, ${output}, 0, 0) as c`))[0].c);
const spent = async (x, uid) => Number((await x.owner(`select public.ai_user_month_spend_pence('${uid}') as c`))[0].c);

test("fair-use cap: a request whose worst case would pass the cap is refused before it starts", async () => {
  const x = await db();
  const est = await capCost(x, "claude-opus-5-5", 1000, 1000);   // what one claim below reserves
  // a cap that leaves room for exactly two such requests and part of a third
  await x.owner(`${OPEN}; update public.ai_plan_caps set monthly_pence = ${est * 2.5} where plan = 'plus'`);
  const r1 = await x.claim(A, "explain"); await x.settle(A, r1.usage_id, { input: 1000, output: 1000 });
  const r2 = await x.claim(A, "explain"); await x.settle(A, r2.usage_id, { input: 1000, output: 1000 });
  assert.ok((await spent(x, A)) < est * 2.5, "still under the cap");
  // before the fix this claim was allowed, because spend so far was under the cap
  assert.equal((await x.claim(A, "explain")).reason, "fair_use");
  // a smaller request that does fit is still allowed
  assert.ok((await x.claim(A, "explain", { input: 100, output: 100 })).usage_id);
  assert.ok((await spent(x, A)) <= est * 2.5, "the cap was never passed");
  await x.close();
});

test("fair-use cap: a request that exactly fills the cap is allowed; one a fraction over is refused", async () => {
  const x = await db();
  await x.owner(`${OPEN}; update public.ai_plan_caps set monthly_pence = 1000000 where plan = 'plus'`);
  const r1 = await x.claim(A, "explain"); await x.settle(A, r1.usage_id, { input: 1000, output: 1000 });
  // what the next claim reserves: its worst case at the feature's own model
  const [{ m }] = await x.owner("select coalesce((select model from public.ai_feature_models where feature = 'explain'), 'claude-opus-5-5') as m");
  const next = await capCost(x, m, 500, 500), before = await spent(x, A);
  // a cap a fraction short of spend + this request: refused
  await x.owner(`update public.ai_plan_caps set monthly_pence = ${before + next - 0.0001} where plan = 'plus'`);
  assert.equal((await x.claim(A, "explain", { input: 500, output: 500 })).reason, "fair_use");
  // exactly spend + this request: allowed, and spend lands on the cap (a >= check would refuse it)
  await x.owner(`update public.ai_plan_caps set monthly_pence = ${before + next} where plan = 'plus'`);
  assert.ok((await x.claim(A, "explain", { input: 500, output: 500 })).usage_id, "a request that exactly fills the cap");
  assert.equal(await spent(x, A), before + next, "spend equals the cap");
  await x.close();
});

test("fair-use cap: in-flight requests count at their worst case, so two at once can't share the last room", async () => {
  const x = await db();
  const est = await capCost(x, "claude-opus-5-5", 1000, 1000);
  await x.owner(`${OPEN}; update public.ai_plan_caps set monthly_pence = ${est * 1.5} where plan = 'plus'`);
  // the first request is claimed and still running: its reservation holds the room
  const first = await x.claim(A, "explain");
  assert.ok(first.usage_id);
  assert.equal((await x.claim(A, "socratic")).reason, "fair_use", "the second can't use the same remaining budget");
  // the reservation is released at its real cost when the first finishes
  await x.settle(A, first.usage_id, { input: 100, output: 100 });
  // the same full-size request now fits: it would not if the first still counted at its worst case (2 estimates > 1.5)
  assert.ok((await x.claim(A, "socratic")).usage_id, "room freed by the real, smaller cost");
  // another learner is unaffected throughout
  assert.ok((await x.claim(B, "explain")).usage_id);
  await x.close();
});

test("fair-use cap: a request that costs more than its estimate is recorded in full, and the next one is refused", async () => {
  const x = await db();
  const est = await capCost(x, "claude-opus-5-5", 1000, 1000);
  await x.owner(`${OPEN}; update public.ai_plan_caps set monthly_pence = ${est * 1.5} where plan = 'plus'`);
  const r = await x.claim(A, "explain");
  // the estimate under-counted the input tenfold (it is worked out from characters)
  const real = await x.settle(A, r.usage_id, { input: 10000, output: 1000 });
  assert.ok(real > est, "the real cost exceeded the estimate");
  assert.equal(await spent(x, A), real, "the real cost counts, not the estimate");
  assert.ok(real > est * 1.5, "so the cap can be passed by an under-estimate: it is not absolute");
  assert.equal((await x.claim(A, "explain", { input: 1, output: 1 })).reason, "fair_use", "nothing more is allowed");
  await x.close();
});

test("fair-use cap: failed requests give the use back but their cost still counts towards the cap", async () => {
  const x = await db();
  const est = await capCost(x, "claude-opus-5-5", 1000, 1000);
  await x.owner(`${OPEN}; update public.ai_plan_caps set monthly_pence = ${est * 1.5} where plan = 'plus'`);
  const r = await x.claim(A, "explain");
  const cost = await x.settle(A, r.usage_id, { input: 1000, output: 900, outcome: "failed" });
  assert.equal((await x.allowance(A, "explain")).used, 0, "the use is given back");
  assert.equal(await spent(x, A), cost, "but the money Anthropic charged still counts");
  assert.equal((await x.claim(A, "explain")).reason, "fair_use");
  await x.close();
});
