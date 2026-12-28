// Who may use Gradify AI (supabase/migrations/20270101090000_ai_paid_only.sql), run for real in a temporary PostgreSQL:
// only a paid plan, only with consent, however the request is made. Then the ways someone might try to get round it,
// each subscription state, answer reports, recording-to-text, and the client's one door (kit/data/functions.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { callFunction } from "../kit/data/functions.js";
import { wavBytes } from "../kit/notes/audio.js";
import { wavSeconds, pdfPages, attachmentTokens, MAX_PDF_PAGES } from "../supabase/functions/_shared/uploads.js";
import { handleStripeEvent } from "../supabase/functions/_shared/billing.js";
import { createHmac } from "node:crypto";

const A = "00000000-0000-4000-8000-00000000000a", B = "00000000-0000-4000-8000-00000000000b";

async function db() {
  const d = await tempDb();
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((x) => x.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    grant all on all tables in schema public to anon, authenticated, service_role;
    grant all on all sequences in schema public to anon, authenticated, service_role;
    insert into auth.users (id, email) values ('${A}', 'a@x'), ('${B}', 'b@x') on conflict do nothing;
    update public.ai_settings set enabled = true, per_minute = 1000, per_hour = 1000, global_per_minute = 1000;`);
  // the grants above are wider than the migrations' own: put their revokes back
  await d.sql(`revoke insert, update, delete, truncate on public.ai_consents, public.ai_features, public.ai_modes from authenticated, anon;
    revoke insert, update, truncate on public.ai_feedback from authenticated;
    revoke all on public.ai_plan_models from anon, authenticated;`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q}; `).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const svc = (q) => d.sql(`set role service_role; ${q}; `).finally(() => d.sql("reset role;"));
  const claim = async (uid, mode = "socratic") => (await svc(`select * from public.ai_claim_for('${uid}', '${mode}', 'web', null, 1000, 1000)`))[0];
  const sub = (uid, { plan = "plus", status = "active", end = "now() + interval '20 days'" } = {}) => d.sql(`insert into public.subscriptions (user_id, status, plan, current_period_start, current_period_end)
    values ('${uid}', '${status}', ${plan ? `'${plan}'` : "null"}, now() - interval '10 days', ${end})
    on conflict (user_id) do update set status = excluded.status, plan = excluded.plan, current_period_end = excluded.current_period_end`);
  const agree = (uid) => as(uid, "select public.grant_ai_consent(1, '18+') as ok");
  return { d, as, svc, claim, sub, agree, one: async (q) => Object.values((await d.sql(q))[0])[0], close: d.close };
}

test("Free is refused every AI mode, even with consent and even if someone adds it an allowance", async () => {
  const x = await db();
  await x.agree(A);
  const modes = (await x.d.sql("select mode from public.ai_modes")).map((r) => r.mode);
  assert.ok(modes.length >= 23);
  for (const m of modes) assert.equal((await x.claim(A, m)).reason, "plan_required", m);
  await assert.rejects(x.d.sql("update public.ai_limits set per_period = 5 where plan = 'free'"), /ai_limits_free_none/);
  assert.equal(Number(await x.one("select count(*) from public.tutor_usage")), 0, "a refusal records no use");
  await x.close();
});

test("the free reverse trial unlocks Gradify Pro's features but not Gradify AI", async () => {
  const x = await db();
  await x.agree(A);
  await x.d.sql(`insert into public.plan_trials (user_id, ends_at) values ('${A}', now() + interval '6 days') on conflict (user_id) do update set ends_at = excluded.ends_at`);
  assert.equal(await x.one(`select public.plan_of('${A}')`), "plus", "the rest of Pro is still theirs");
  assert.equal(await x.one(`select public.ai_plan('${A}')`), "free");
  assert.equal((await x.claim(A)).reason, "plan_required");
  await x.close();
});

test("each subscription state: active, trialing and a 3-day grace period have AI; everything else doesn't", async () => {
  const x = await db();
  await x.agree(A);
  const cases = [
    [{ status: "active" }, "plus"], [{ status: "trialing" }, "plus"], [{ plan: "pro" }, "pro"], [{ plan: null }, "pro"],
    [{ status: "past_due", end: "now() - interval '2 days'" }, "plus"], [{ status: "past_due", end: "now() - interval '4 days'" }, "free"],
    [{ status: "canceled" }, "free"], [{ status: "incomplete" }, "free"], [{ status: "unpaid" }, "free"], [{ status: "none" }, "free"],
    [{ status: "active", end: "now() - interval '4 days'" }, "free"],
  ];
  for (const [s, want] of cases) {
    await x.d.sql("delete from public.subscriptions");
    await x.sub(A, s);
    assert.equal(await x.one(`select public.ai_plan('${A}')`), want, JSON.stringify(s));
    const r = await x.claim(A, "explain");
    if (want === "free") assert.equal(r.reason, "plan_required", JSON.stringify(s)); else assert.ok(r.usage_id, JSON.stringify(s));
  }
  // cancelled at the period's end but not there yet: still paid for
  await x.d.sql("delete from public.subscriptions");
  await x.sub(A);
  await x.d.sql("update public.subscriptions set cancel_at_period_end = true");
  assert.ok((await x.claim(A, "explain")).usage_id);
  await x.close();
});

test("a learner can't give themselves access: no writing subscriptions, testers, consents or limits, no asking about others", async () => {
  const x = await db();
  for (const q of [
    `insert into public.subscriptions (user_id, status, plan) values ('${A}', 'active', 'pro')`,
    `insert into public.ai_testers (user_id, plan) values ('${A}', 'pro')`,
    `insert into public.ai_consents (user_id, version) values ('${A}', 1)`,
    "insert into public.ai_modes (mode, feature) values ('free_chat', 'tutor')",
    `select public.ai_plan('${B}')`, `select public.paid_plan('${B}')`, `select public.ai_has_consent('${B}')`,
    `select * from public.ai_claim_for('${A}', 'socratic', 'web', null, 0, 0)`,
    "insert into public.ai_feedback (user_id, kind) values (auth.uid(), 'report')",
  ]) await assert.rejects(x.as(A, q), q);
  assert.equal((await x.as(A, "update public.ai_limits set per_period = 999 returning plan")).length, 0);
  assert.equal(await x.one(`select public.ai_plan('${A}')`), "free");
  await x.close();
});

test("testers: only one the owner gave a plan gets AI without paying, and a subscription wins over it", async () => {
  const x = await db();
  await x.agree(A);
  await x.d.sql(`insert into public.ai_testers (user_id) values ('${A}')`);
  assert.equal((await x.claim(A)).reason, "plan_required");
  await x.d.sql("update public.ai_testers set plan = 'pro'");
  const r = await x.claim(A);
  assert.equal(r.plan, "pro"); assert.equal(r.allowance, 60);
  await x.sub(A, { plan: "plus" });
  assert.equal((await x.claim(A)).plan, "plus");
  await x.close();
});

test("consent: asked before the first use, only the current wording counts, withdrawing stops AI, new wording asks again", async () => {
  const x = await db();
  await x.sub(A);
  assert.equal((await x.claim(A)).reason, "consent_required");
  assert.equal((await x.as(A, "select public.grant_ai_consent(2, '13-17') as ok"))[0].ok, false, "a version that isn't current");
  assert.equal((await x.claim(A)).reason, "consent_required");
  // 13 and over only: no answer, or any other, agrees to nothing
  for (const age of ["null", "'under13'", "'12'", "''"]) assert.equal((await x.as(A, `select public.grant_ai_consent(1, ${age}) as ok`))[0].ok, false, age);
  assert.equal((await x.claim(A)).reason, "consent_required");
  assert.equal((await x.agree(A))[0].ok, true);
  assert.ok((await x.claim(A)).usage_id);
  assert.equal((await x.as(A, "select public.withdraw_ai_consent() as w"))[0].w, true);
  assert.equal((await x.claim(A)).reason, "consent_required");
  await x.agree(A);
  await x.d.sql("update public.ai_settings set consent_version = 2");
  assert.equal((await x.claim(A)).reason, "consent_required", "the wording changed");
  assert.equal((await x.as(A, "select public.grant_ai_consent(2, '13-17') as ok"))[0].ok, true);
  assert.ok((await x.claim(A)).usage_id);
  assert.equal((await x.as(B, "select * from public.ai_consents")).length, 0, "nobody else's history");
  const mine = (await x.as(A, "select public.my_ai_access() as a"))[0].a;
  assert.deepEqual(mine, { plan: "plus", entitled: true, enabled: true, consented: true, consent_version: 2 });
  await x.close();
});

test("a plan without a feature is refused not_in_plan, so a feature can be Ultra's alone", async () => {
  const x = await db();
  await x.agree(A); await x.sub(A);
  // a new feature is data: a row each, no schema change
  await x.d.sql(`insert into public.ai_features (feature, label) values ('voice', 'Voice tutoring');
    insert into public.ai_modes (mode, feature) values ('voice_tutor', 'voice');
    insert into public.ai_limits (feature, plan, per_period) values ('voice', 'pro', 10)`);
  assert.equal((await x.claim(A, "voice_tutor")).reason, "not_in_plan");
  await x.sub(A, { plan: "pro" });
  assert.ok((await x.claim(A, "voice_tutor")).usage_id);
  assert.equal((await x.claim(A, "nonsense")).reason, "unknown_mode");
  await x.close();
});

test("answer reports: your own request is linked, someone else's isn't, 30 a day, yours to delete, the owner can read", async () => {
  const x = await db();
  await x.agree(A); await x.sub(A);
  const r = await x.claim(A, "explain");
  const send = (uid, id) => x.as(uid, `select public.submit_ai_feedback(${id}, 'report', 'incorrect', 'The date is wrong', 'It said 1066') as id`);
  assert.ok((await send(A, r.usage_id))[0].id);
  assert.ok((await send(B, r.usage_id))[0].id, "accepted, but");
  const rows = await x.d.sql("select user_id, usage_id, mode from public.ai_feedback order by id");
  assert.equal(rows[0].mode, "explain"); assert.equal(Number(rows[0].usage_id), Number(r.usage_id));
  assert.equal(rows[1].usage_id, null, "another learner's request is never linked");
  assert.equal((await x.as(B, "select * from public.ai_feedback")).length, 1);
  // a learner who has left their plan can still report what they were shown
  await x.d.sql("delete from public.subscriptions");
  assert.ok((await send(A, r.usage_id))[0].id);
  for (let i = 0; i < 40; i++) await send(A, "null");
  assert.equal(Number(await x.one(`select count(*) from public.ai_feedback where user_id = '${A}'`)), 30);
  assert.equal((await x.as(A, "select public.submit_ai_feedback(null, 'praise') as id"))[0].id, null);
  await assert.rejects(x.as(A, "select public.ai_admin_feedback()"));
  await x.d.sql(`insert into public.ai_admins (user_id) values ('${B}')`);
  const queue = (await x.as(B, "select public.ai_admin_feedback() as f"))[0].f;
  assert.equal(queue.length, 31); assert.equal(queue[0].learner.length, 8);
  await x.as(A, "delete from public.ai_feedback where id > 0");
  assert.equal(Number(await x.one("select count(*) from public.ai_feedback")), 1, "only their own");
  await x.close();
});

test("recording-to-text needs a paid plan and consent, and stops at the plan's minutes", async () => {
  const x = await db();
  const take = async (s = 600) => (await x.svc(`select public.transcribe_take_for('${A}', ${s}) as t`))[0].t;
  assert.equal((await take()).reason, "plan_required");
  await x.sub(A);
  assert.equal((await take()).reason, "consent_required");
  await x.agree(A);
  assert.equal((await take()).ok, true);
  await x.d.sql("update public.ai_plan_caps set audio_minutes = 15 where plan = 'plus'");
  const over = await take();
  assert.equal(over.reason, "monthly"); assert.equal(over.left, 300);
  await x.close();
});

test("recordings and model requests share one fair-use cap, which renews with the billing period", async () => {
  const x = await db();
  await x.agree(A); await x.sub(A);
  const take = async () => (await x.svc(`select public.transcribe_take_for('${A}', 600) as t`))[0].t;
  // 10 minutes at 0.474p a minute is 4.74p
  assert.equal((await take()).ok, true);
  assert.equal(Number(await x.one(`select public.ai_user_spend_pence('${A}', now() - interval '10 days')`)), 4.74);
  assert.equal(Number(await x.one("select public.ai_month_spend_pence()")), 4.74, "the owner's budgets see it too");
  await x.d.sql("update public.ai_plan_caps set monthly_pence = 5 where plan = 'plus'");
  assert.equal((await take()).reason, "fair_use");
  assert.equal((await x.claim(A, "explain")).reason, "fair_use", "the recording's cost counts against requests");
  // a failed piece gives back its cost as well as its seconds
  await x.svc(`select public.transcribe_give_back_for('${A}', 600)`);
  assert.equal(Number(await x.one("select public.ai_month_spend_pence()")), 0);
  // spend from before the current period began doesn't count, even in the same calendar month
  await x.d.sql(`insert into public.tutor_usage (user_id, mode, status, cost_pence, created_at) values ('${A}', 'explain', 'ok', 999, now() - interval '11 days')`);
  assert.ok((await x.claim(A, "explain")).usage_id);
  await x.close();
});

test("the length of a recording is measured from the audio, and only the recorder's format is taken", () => {
  assert.equal(wavSeconds(wavBytes(new Float32Array(16000 * 120))), 120);
  assert.equal(wavSeconds(wavBytes(new Float32Array(16000 * 120), 8000)), null, "a lower rate would hide minutes");
  const lied = wavBytes(new Float32Array(16000 * 30));
  new DataView(lied.buffer).setUint32(40, 32000, true);   // a header claiming one second
  assert.equal(wavSeconds(lied), 30);
  assert.equal(wavSeconds(new Uint8Array(2000)), null);
});

test("attached files are set aside for generously, and a long PDF is counted", () => {
  const pdf = btoa("%PDF /Type /Pages " + "<< /Type /Page >> ".repeat(120));
  assert.equal(pdfPages(pdf), 120); assert.ok(pdfPages(pdf) > MAX_PDF_PAGES);
  assert.equal(pdfPages("not base64!"), 0);
  assert.equal(attachmentTokens({ images: 5 }), 25000);
  assert.equal(attachmentTokens({ pdfBase64: pdf }), 360000);
});

test("an unrecognised Stripe price never moves someone already on it, and gives a new buyer the lower plan", async () => {
  const sub = { id: "sub_1", customer: "cus_1", status: "active", metadata: { gradify_user_id: "u" }, items: { data: [{ price: { id: "price_old" } }] } };
  const saved = async (stored) => {
    let row;
    const payload = JSON.stringify({ id: "evt", type: "customer.subscription.updated", data: { object: { id: "sub_1" } } }), t = Math.floor(Date.now() / 1000);
    const sig = createHmac("sha256", "whsec").update(`${t}.${payload}`).digest("hex");
    await handleStripeEvent(payload, `t=${t},v1=${sig}`, { whsec: "whsec", env: {}, getSubscription: async () => sub, claimEvent: async () => "new", releaseEvent: async () => {},
      storedFor: async () => stored, userForCustomer: async () => "u", save: async (_u, r) => { row = r; } });
    return row.plan;
  };
  const same = { stripe_subscription_id: "sub_1", price_id: "price_old", status: "active" };
  assert.equal(await saved({ ...same, plan: "pro" }), "pro");
  assert.equal(await saved({ ...same, plan: null }), "pro", "from before there were two plans");
  assert.equal(await saved(null), "plus");
  assert.equal(await saved({ ...same, price_id: "price_other", plan: "pro" }), "plus", "they changed price");
});

// ---------- the client's one door ----------
const store = { mode: "cloud", session: async () => ({ access_token: "t" }) };
const reply = (status, body) => ({ ok: status < 300, status, json: async () => body });
const opts = (fetch, o = {}) => ({ fetch, url: "https://x.test", anonKey: "k", online: () => true, onAnswer: () => {}, ...o });

test("the client asks for permission once and sends the request again; saying no passes the refusal on", async () => {
  let sent = 0;
  const fetch = async () => (++sent === 1 ? reply(403, { reason: "consent_required", error: "Needs permission." }) : reply(200, { answer: "Yes" }));
  const asked = [];
  const out = await callFunction(store, "course-tutor", {}, opts(fetch, { askConsent: async () => { asked.push(1); return true; } }));
  assert.equal(out.answer, "Yes"); assert.equal(sent, 2); assert.equal(asked.length, 1);
  sent = 0;
  await assert.rejects(callFunction(store, "course-tutor", {}, opts(fetch, { askConsent: async () => false })), (e) => e.reason === "consent_required");
  assert.equal(sent, 1, "nothing is sent again");
});

test("every AI answer is offered for rating; other functions' replies aren't", async () => {
  const seen = [];
  const o = opts(async () => reply(200, { answer: "A", usage: { requestId: 9 } }), { onAnswer: (_s, body) => seen.push(body.usage.requestId) });
  for (const fn of ["course-tutor", "study-pack", "study-tools", "youtube-notes"]) await callFunction(store, fn, {}, o);
  assert.deepEqual(seen, [9, 9, 9]);
});

// docs/architecture/LEARNER-INTELLIGENCE.md: what a learner knows is worked out from what they did, never from what a
// model said. So no function that calls a model may write the learner's evidence.
test("no AI function writes mastery evidence", async () => {
  const evidence = /from\(\s*["'](reviews|assessment_attempts|course_progress|learner_state|activity)["']\s*\)\s*\.\s*(insert|upsert|update|delete)/;
  for (const fn of ["course-tutor", "study-pack", "study-tools", "transcribe"]) {
    const src = await readFile(new URL(`../supabase/functions/${fn}/index.ts`, import.meta.url), "utf8");
    assert.doesNotMatch(src, evidence, fn);
  }
});
