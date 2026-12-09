// Checkout's promotion-code handling and the "this renews" note (supabase/functions/_shared/billing.js), and the rule that
// pricing copy never uses pressure or countdowns. There is no launch offer: the £5 first month was removed (P06), because
// the strategy minutes say "no blanket discounts" and "no fake urgency".
import { test } from "node:test";
import assert from "node:assert/strict";

const { promoFields, cleanPromo } = await import("../supabase/functions/_shared/billing.js");


test("promotion codes are cleaned before they reach Stripe", () => {
  assert.equal(cleanPromo(" save10 "), "SAVE10");
  assert.equal(cleanPromo("x&active=false"), null);
  assert.equal(cleanPromo(""), null);
  assert.equal(cleanPromo(undefined), null);
});

const fakeStripe = (data) => async (url) => ({ ok: true, json: async () => ({ data, url }) });
test("checkout applies an active code, and falls back to Stripe's code field otherwise", async () => {
  let asked;
  const found = await promoFields("sk_test", "SAVE10", async (url) => { asked = url; return { ok: true, json: async () => ({ data: [{ id: "promo_1" }] }) }; });
  assert.deepEqual(found, { discounts: [{ promotion_code: "promo_1" }] });
  assert.match(asked, /\/promotion_codes\?code=SAVE10&active=true&limit=1$/);
  // never both: Stripe rejects discounts together with allow_promotion_codes
  assert.equal(found.allow_promotion_codes, undefined);
  assert.deepEqual(await promoFields("sk_test", "SAVE10", fakeStripe([])), { allow_promotion_codes: "true" });
  assert.deepEqual(await promoFields("sk_test", undefined, fakeStripe([{ id: "promo_1" }])), { allow_promotion_codes: "true" });
  assert.deepEqual(await promoFields("sk_test", "SAVE10", async () => ({ ok: false, status: 500, json: async () => ({}) })), { allow_promotion_codes: "true" });
});

test("Checkout tells the buyer it's a monthly membership that renews automatically, and at what price", async () => {
  const { renewalNote } = await import("../supabase/functions/_shared/billing.js");
  assert.equal(renewalNote(1000, { duration: "once", amount_off: 500 }),
    "A monthly membership: £5 for your first month, then £10 a month (VAT included), taken automatically each month until you cancel. Cancel any time from Manage billing on your Gradify Account page.");
  assert.match(renewalNote(1000), /^A monthly membership: £10 a month \(VAT included\), taken automatically/);
  assert.match(renewalNote(1500), /£15 a month/);
  // any other discount: no amount the line can't be sure of (a "forever" £5 off makes every month £5, not £10)
  for (const c of [{ duration: "forever", amount_off: 500 }, { duration: "once", percent_off: 50 }, { duration: "repeating", amount_off: 500 }]) {
    const note = renewalNote(1000, c);
    assert.doesNotMatch(note, /£/, JSON.stringify(c));
    assert.match(note, /^A monthly membership, taken automatically each month at the price shown above/);
  }
  // Checkout with the code field: the buyer may still add a code, so the £10 is what follows any discount
  assert.equal(renewalNote(1000, null, { codeEntry: true }),
    "A monthly membership: £10 a month (VAT included) once any discount shown above has ended, taken automatically each month until you cancel. Cancel any time from Manage billing on your Gradify Account page.");
  assert.ok(renewalNote(1000, { duration: "once", amount_off: 500 }).length <= 1200, "Stripe's custom_text limit");
});

test("billing-checkout bills yearly only with a yearly price, and the checkout note matches the interval and any trial", async () => {
  const src = await (await import("node:fs/promises")).readFile(new URL("../supabase/functions/billing-checkout/index.ts", import.meta.url), "utf8");
  // the interval comes from the request but needs its own price secret: priceFor refuses a yearly checkout without one
  assert.match(src, /const interval = body\.interval === "year" \? "year" : "month";/);
  assert.match(src, /priceFor\(plan, interval, env\)/);
  assert.match(src, /renewalNote\(unit, [^)]*\{ codeEntry: [^}]*interval, trialDays \}\)/);
  const { priceFor, renewalNote, trialDaysFor } = await import("../supabase/functions/_shared/billing.js");
  assert.throws(() => priceFor("plus", "year", { STRIPE_PRICE_PLUS_MONTH: "price_m" }), /isn't on sale yet/);
  assert.equal(priceFor("plus", "year", { STRIPE_PRICE_PLUS_YEAR: "price_y" }), "price_y");
  assert.match(renewalNote(6000, null, { interval: "year" }), /^A yearly membership: £60 a year \(VAT included\), taken automatically each year/);
  assert.equal(renewalNote(1000, null, { trialDays: 7 }),
    "Free for 7 days, then £10 a month (VAT included), taken automatically each month until you cancel. Cancel before the trial ends and you won't be charged. Cancel any time from Manage billing on your Gradify Account page.");
  // one trial per person, and only when the owner has switched it on (1 to 31 days)
  assert.equal(trialDaysFor({}), 0);
  assert.equal(trialDaysFor({ GRADIFY_TRIAL_DAYS: "7" }), 7);
  assert.equal(trialDaysFor({ GRADIFY_TRIAL_DAYS: "7" }, { stripe_subscription_id: "sub_old" }), 0, "subscribed before: no second trial");
  assert.equal(trialDaysFor({ GRADIFY_TRIAL_DAYS: "90" }), 0, "out of range is off");
});

// ---- no fake urgency (strategy minutes §7: no blanket discounts, no fake urgency) ----
test("pricing and offer copy has no countdowns and no pressure wording", async () => {
  const { readFile } = await import("node:fs/promises");
  const files = ["../pricing.html", "../kit/data/compare.js", "../kit/app/main.js"];
  const text = (await Promise.all(files.map((f) => readFile(new URL(f, import.meta.url), "utf8")))).join("\n");
  assert.doesNotMatch(text, /limited[- ]time|hurry|last chance|don'?t miss|act now|selling fast|only \d+ (left|spots)|expires? (in|soon)|offer ends (in|soon)/i);
  // a countdown would tick: no timer and no "days/hours left" for the offer
  assert.doesNotMatch(text, /countdown|setInterval\(|(days?|hours?|minutes?) left/i);
  // the £5 first-month offer is gone: nothing shows or applies it
  assert.doesNotMatch(text, /GRADIFY48|launch offer|£5 (first|month)|first month of Gradify Pro|data\/offer\.js|captureOffer/i);
  const { existsSync } = await import("node:fs");
  assert.equal(existsSync(new URL("../kit/data/offer.js", import.meta.url)), false);
});
