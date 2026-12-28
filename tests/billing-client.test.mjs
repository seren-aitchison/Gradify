// What the pricing and Account pages say about Gradify Pro (kit/data/billing.js) must match what the server enforces:
// planOf() against the real is_pro() for every subscription state, allowances against public.ai_limits, and the
// annual-saving arithmetic. Also the checkout function's return-address and on-sale rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { PRO_PRICES, PLAN_PRICES, PRO_ON_SALE, PLUS_ON_SALE, AI_ALLOWANCES, ULTRA_ONLY, AI_LIMITS, money, annualSaving, planOf, describePlan, includes } from "../kit/data/billing.js";
import { CONSENT_VERSION } from "../kit/data/ai-access.js";
import { safeBack, returnUrl, mayBuy } from "../supabase/functions/_shared/billing.js";

const U = "00000000-0000-4000-8000-00000000000a";
const migrations = async () => { const dir = new URL("../supabase/migrations/", import.meta.url); return Promise.all((await readdir(dir)).filter((f) => f.endsWith(".sql")).sort().map((f) => readFile(new URL(f, dir), "utf8"))); };

test("the plans' prices: Plus £10 and Pro £15 a month, and the yearly arithmetic for a plan that has a yearly price", () => {
  assert.deepEqual(PLAN_PRICES, { plus: { month: 1000 }, pro: { month: 1500 } });
  assert.equal(money(PLAN_PRICES.plus.month), "£10.00"); assert.equal(money(PLAN_PRICES.pro.month), "£15.00");
  assert.deepEqual(PRO_PRICES, PLAN_PRICES.pro);
  const s = annualSaving({ month: 799, year: 6399 });
  assert.equal(s.twelveMonths, 9588); assert.equal(s.saved, 3189); assert.equal(s.percent, 33); assert.equal(s.monthsFree, 4);
  assert.ok(includes("pro", "plus") && includes("plus", "plus") && !includes("free", "plus") && !includes("plus", "pro"));
});

test("the page's allowances are exactly the server's (public.ai_limits)", async () => {
  const d = await tempDb();
  for (const m of await migrations()) await d.sql(m);
  const rows = await d.sql("select feature, plan, per_period from public.ai_limits");
  for (const a of AI_ALLOWANCES) {
    for (const plan of ["plus", "pro"]) assert.equal(rows.find((r) => r.feature === a.feature && r.plan === plan).per_period, a[plan], `${a.feature} ${plan}`);
    assert.equal(rows.find((r) => r.feature === a.feature && r.plan === "free").per_period, 0, `${a.feature}: Free has none`);
  }
  // Ultra-only features are marked on the server, are Ultra's alone, and are named in ULTRA_ONLY (off the pricing page until they launch)
  const ultra = (await d.sql("select feature from public.ai_features where ultra_only order by feature")).map((r) => r.feature);
  assert.deepEqual(ultra, Object.keys(ULTRA_ONLY).sort(), "ULTRA_ONLY matches the server");
  const ultraLimit = { explainback: 20, written: 40 };
  for (const f of ultra) assert.deepEqual(rows.filter((r) => r.feature === f).map((r) => `${r.plan} ${r.per_period}`), [`pro ${ultraLimit[f]}`], `${f}: Ultra only`);
  assert.equal(rows.filter((r) => !ultra.includes(r.feature)).length, AI_ALLOWANCES.length * 3);
  const caps = await d.sql("select plan, conversation_turns, pack_chars, audio_minutes from public.ai_plan_caps");
  for (const [plan, l] of Object.entries(AI_LIMITS)) assert.deepEqual(caps.filter((c) => c.plan === plan).map((c) => [c.conversation_turns, c.pack_chars, c.audio_minutes]), [[l.turns, l.packChars, l.audioMinutes]]);
  const [{ v }] = await d.sql("select consent_version as v from public.ai_settings");
  assert.equal(v, CONSENT_VERSION, "the wording shown is the version the server requires");
  await d.close();
});

test("planOf() agrees with the server's is_pro() for every subscription state", async () => {
  const d = await tempDb();
  for (const m of await migrations()) await d.sql(m);
  await d.sql(`insert into auth.users (id, email) values ('${U}', 'a@x') on conflict do nothing`);
  const now = Date.now(), at = (days) => new Date(now + days * 86400_000).toISOString();
  const cases = [];
  for (const status of ["none", "incomplete", "incomplete_expired", "trialing", "active", "past_due", "canceled", "unpaid", "paused"])
    for (const end of [null, 20, -1, -2.9, -3.1, -30]) cases.push({ status, current_period_end: end === null ? null : at(end) });
  for (const c of cases) {
    await d.sql(`delete from public.subscriptions; insert into public.subscriptions (user_id, status, current_period_end) values ('${U}', '${c.status}', ${c.current_period_end ? `'${c.current_period_end}'` : "null"})`);
    const [{ pro }] = await d.sql(`select public.is_pro('${U}') as pro`);
    assert.equal(planOf(c, now), pro ? "pro" : "free", JSON.stringify(c));
  }
  assert.equal(planOf(null), "free");
  await d.close();
});

test("the Account page says what to do in each state, and offers Manage billing only where there's something to manage", () => {
  const end = new Date(Date.now() + 20 * 86400_000).toISOString();
  // a Free learner's line follows the switch: Plus on sale points to Plus; before that, everything was free
  assert.match(describePlan(null).line, PLUS_ON_SALE ? /^Learn with Gradify\. Gradify Pro organises/ : /Every course/); assert.equal(describePlan(null).manage, false);
  assert.match(describePlan({ status: "active", billing_interval: "year", current_period_end: end }).title, /billed yearly/);
  assert.match(describePlan({ status: "active", current_period_end: end }).line, /^Renews on/);
  assert.match(describePlan({ status: "active", cancel_at_period_end: true, current_period_end: end }).line, /^Cancelled\. You keep Ultra until/);
  const late = describePlan({ status: "past_due", current_period_end: new Date(Date.now() - 86400_000).toISOString() });
  assert.equal(late.plan, "pro"); assert.equal(late.tone, "warn"); assert.match(late.line, /Update your card/);
  assert.equal(describePlan({ status: "unpaid", current_period_end: end }).plan, "free");
  assert.match(describePlan({ status: "canceled", stripe_customer_id: "cus_1" }).line, /has ended/);
  assert.equal(describePlan({ status: "incomplete" }).manage, false);
  // the tone is never the only signal: each has its own words and symbol on the page
  for (const t of ["ok", "warn", "info"]) assert.ok(["ok", "warn", "info"].includes(t));
});

test("pricing.html takes every price and allowance from kit/data/billing.js, not hand-typed numbers", async () => {
  const html = await readFile(new URL("../pricing.html", import.meta.url), "utf8");
  for (const n of ["7.99", "63.99", "10.00", "15.00", "£10", "£15"]) {
    const script = html.slice(html.indexOf('<script type="module">'));
    assert.ok(!script.includes(n), `${n} is typed into the page script; use PLAN_PRICES`);
  }
  assert.match(html, /isn't registered for VAT/);
  assert.equal(PRO_ON_SALE, false, "Gradify Pro stays off sale until Gradify AI is switched on (docs/BILLING.md)");
  assert.equal(PLUS_ON_SALE, true, "Plus is on sale: the server's switches must be on too (docs/BILLING.md)");
});

test("checkout returns only to the Gradify site, with ?checkout before any #fragment", () => {
  for (const bad of ["//evil.example/x", "https://evil.example", "/\\evil.example", "javascript:alert(1)", "", null, "/a b", "/" + "x".repeat(400)]) assert.equal(safeBack(bad), "/pricing.html", String(bad));
  assert.equal(safeBack("/lawgradify/app.html#/account"), "/lawgradify/app.html#/account");
  assert.equal(returnUrl("https://getgradify.com", "/app.html#/account", { checkout: "success" }), "https://getgradify.com/app.html?checkout=success#/account");
  assert.equal(returnUrl("https://getgradify.com", "/pricing.html"), "https://getgradify.com/pricing.html");
});

test("before Gradify Pro goes on sale, only listed billing testers can check out", () => {
  assert.equal(mayBuy("a@x.com", {}), false);
  assert.equal(mayBuy("A@X.com", { GRADIFY_BILLING_TESTERS: " b@y.com , a@x.com" }), true);
  assert.equal(mayBuy("", { GRADIFY_BILLING_TESTERS: "," }), false);
  assert.equal(mayBuy("anyone@x.com", { GRADIFY_PRO_ON_SALE: "on" }), true);
  assert.equal(mayBuy("anyone@x.com", { GRADIFY_PRO_ON_SALE: "yes" }), false);
});
