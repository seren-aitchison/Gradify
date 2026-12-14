// The retired Gradify Pro launch offer (kit/data/offer.js): the owner removed the £5 first month (ROADMAP P06, rule
// R64: no blanket discounts, no fake urgency). Old campaign links and stored offers must show nothing and break
// nothing. Checkout still accepts a promotion code when one is given (supabase/functions/_shared/billing.js).
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const mem = new Map();
globalThis.localStorage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
const { OFFER, OFFER_ON, captureOffer, offerInUrl, offerToShow, storedOffer, dismissOffer, offerForAccount, offerTerms, offerLive, retireOffer } = await import("../kit/data/offer.js");
const { promoFields, cleanPromo } = await import("../supabase/functions/_shared/billing.js");

const BEFORE = Date.parse("2026-11-20T12:00:00Z"), AFTER = Date.parse("2026-11-23T00:00:01Z");
beforeEach(() => mem.clear());
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");

test("the launch offer is off for good, even inside its old dates", () => {
  assert.equal(OFFER_ON, false);
  assert.equal(offerLive(BEFORE), false);
  assert.equal(offerLive(AFTER), false);
  // the record of what it was stays, for scripts/verify-offer-stripe.mjs
  assert.equal(OFFER.code, "GRADIFY48");
  assert.equal(Date.parse(OFFER.ends) / 1000, 1795391999);
  assert.ok(offerLive(BEFORE, true), "the date check itself still works if it were ever switched on");
  assert.equal(offerTerms(1000), "£5 for your first month, then £10 a month (VAT included) until you cancel. Cancel any time.");
});

test("the old campaign link is recognised but captures nothing", () => {
  assert.ok(offerInUrl("?offer=gradify48"));
  assert.ok(offerInUrl("?utm_source=email&utm_medium=email&utm_campaign=pro_launch"));
  assert.ok(!offerInUrl("?utm_campaign=other"));
  assert.equal(captureOffer("?offer=GRADIFY48", BEFORE), null);
  assert.equal(mem.size, 0, "nothing is kept in the browser");
  assert.equal(offerToShow({ now: BEFORE }), null);
});

test("an offer already stored in a browser or an account stays harmless, and retireOffer clears the browser's copy", () => {
  mem.set("gradify.offer", JSON.stringify({ code: "GRADIFY48", at: "2026-11-19T10:00:00Z", dismissed: false }));
  const learner = { offer: { code: "GRADIFY48", at: "2026-11-19T10:00:00Z", dismissed: false } };
  assert.equal(storedOffer(BEFORE, learner), null);
  assert.equal(offerToShow({ learner, now: BEFORE, includeDismissed: true }), null);
  assert.doesNotThrow(() => dismissOffer(learner.offer));
  retireOffer();
  assert.equal(mem.has("gradify.offer"), false);
  assert.doesNotThrow(() => retireOffer(), "safe to call with nothing stored");
  assert.deepEqual(offerForAccount(null), {});
});

test("no £5 offer shows anywhere: pricing, Today, account, welcome", () => {
  const main = read("kit/app/main.js"), pricing = read("pricing.html"), welcome = read("kit/app/welcome-view.js");
  for (const [name, src] of [["kit/app/main.js", main], ["pricing.html", pricing], ["kit/app/welcome-view.js", welcome]]) {
    assert.doesNotMatch(src, /GRADIFY48|Claim my £5|£5 month|£5 first month|£5 offer|Launch offer/, name);
    assert.doesNotMatch(src, /offerToShow|offerCardHtml|captureOffer\(/, `${name} no longer shows or captures the offer`);
  }
  assert.match(main, /retireOffer\(\);/);
  assert.match(pricing, /retireOffer\(\);/);
  assert.match(main, /function renderOffer\(\) \{ location\.replace\("#\/today"\); \}/, "old #/offer links land on Today");
  assert.doesNotMatch(pricing, /data-promo/, "checkout from pricing never sends a code");
});

// Rule R64: no fake urgency. Pricing and the upgrade prompts never say "limited time" and never count down to a sale.
const URGENCY = /limited[- ]time|time[- ]limited|offer ends|ends (tonight|soon|today|in \d)|only \d+ (left|days? left|hours? left)|last chance|hurry|don't miss|act now|while (it|stocks) lasts?|countdown|setInterval\(|data-countdown|(?<![T\d])\d{1,2}:\d\d:\d\d/i;
// what a reader or the page runs: code comments (which explain the rule) are left out
const shown = (src) => src.replace(/<!--[\s\S]*?-->/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/ \/\/ .*$/gm, "");
test("no 'limited time' wording and no countdowns on pricing or the upgrade prompts", () => {
  for (const f of ["pricing.html", "kit/app/pro-preview.js", "kit/data/billing.js", "kit/data/limits.js"]) assert.doesNotMatch(shown(read(f)), URGENCY, f);
  // the pattern does catch what it should
  for (const bad of ["Limited time: 50% off", "Offer ends tonight", "Only 3 days left", "<span data-countdown>", "02:13:59"]) assert.match(bad, URGENCY, bad);
});

test("no 'limited time' or countdown in the generated pricing copy either", async () => {
  const { BRAND_LINE } = await import("../kit/data/billing.js"), { withoutPro } = await import("../kit/data/compare.js");
  const { examSeason, examSeasonHtml } = await import("../kit/app/pro-preview.js");
  const text = withoutPro().flat().join(" ") + BRAND_LINE;
  assert.doesNotMatch(text, URGENCY);
  const e = examSeason({ onSale: true, enforced: true, plan: "free", cloud: true, examDate: "2027-02-04", now: Date.parse("2027-02-01T09:00:00Z") });
  assert.doesNotMatch(examSeasonHtml(e, { icon: () => "", esc: (x) => x }), URGENCY);
});

test("promotion codes are cleaned before they reach Stripe", () => {
  assert.equal(cleanPromo(" gradify48 "), "GRADIFY48");
  assert.equal(cleanPromo("x&active=false"), null);
  assert.equal(cleanPromo(""), null);
  assert.equal(cleanPromo(undefined), null);
});

const fakeStripe = (data) => async (url) => ({ ok: true, json: async () => ({ data, url }) });
test("checkout applies an active code, and falls back to Stripe's code field otherwise", async () => {
  let asked;
  const found = await promoFields("sk_test", "GRADIFY48", async (url) => { asked = url; return { ok: true, json: async () => ({ data: [{ id: "promo_1" }] }) }; });
  assert.deepEqual(found, { discounts: [{ promotion_code: "promo_1" }] });
  assert.match(asked, /\/promotion_codes\?code=GRADIFY48&active=true&limit=1$/);
  // never both: Stripe rejects discounts together with allow_promotion_codes
  assert.equal(found.allow_promotion_codes, undefined);
  assert.deepEqual(await promoFields("sk_test", "GRADIFY48", fakeStripe([])), { allow_promotion_codes: "true" });
  assert.deepEqual(await promoFields("sk_test", undefined, fakeStripe([{ id: "promo_1" }])), { allow_promotion_codes: "true" });
  assert.deepEqual(await promoFields("sk_test", "GRADIFY48", async () => ({ ok: false, status: 500, json: async () => ({}) })), { allow_promotion_codes: "true" });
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
  // Checkout with the code field: the buyer may still add GRADIFY48, so the £10 is what follows any discount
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

test("Pricing keeps the campaign's tracking tags, so sign-ups from each post can be counted", async () => {
  const html = await (await import("node:fs/promises")).readFile(new URL("../pricing.html", import.meta.url), "utf8");
  assert.match(html, /import \{ captureFirstTouch \} from "\/kit\/core\/attribution\.js";/);
  assert.ok(html.indexOf("captureFirstTouch();") > -1 && html.indexOf("captureFirstTouch();") < html.indexOf("retireOffer();"), "captured on arrival");
  assert.match(html, /trackView\("Gradify"\);/, "Pricing visits are counted like the homepage's");
});

test("pricing: 'What's missing without Pro' comes from the real Free limits, and the brand line is the one line", async () => {
  const { BRAND_LINE } = await import("../kit/data/billing.js"), { withoutPro } = await import("../kit/data/compare.js");
  const { FREE } = await import("../kit/data/limits.js");
  const { PLUS_FEATURES } = await import("../kit/data/plan.js");
  const rows = withoutPro(), cell = (what) => rows.find((r) => r[0] === what);
  assert.ok(rows.every((r) => r.length === 3 && r.every((c) => typeof c === "string" && c.length)));
  assert.deepEqual(cell("Flashcards checked against your notes"), ["Flashcards checked against your notes", "Included", "Included"], "the check is never paid for");
  assert.equal(cell("Lessons")[1], `${FREE.lesson} in each course you start`);
  assert.equal(cell("Flashcard sets")[1], `${FREE.flashcards} in all (doesn't reset)`);
  assert.equal(cell("Mind maps")[1], `${FREE.map} in all (doesn't reset)`);
  assert.equal(cell("Tools (search, creators, converter)")[1], `${FREE.tool} uses of each, in all (doesn't reset)`);
  // every Pro feature group has a row
  for (const k of Object.keys(PLUS_FEATURES)) assert.ok(rows.some((r) => ({ intelligence: /Smart Plan|Readiness/, calendar: /Calendar/, exams: /Timed exams/, sync: /all your devices/ })[k].test(r.join(" "))), k);
  assert.equal(BRAND_LINE, "Checked packs, not generated guesses.");
  const pricing = read("pricing.html");
  assert.ok(pricing.includes(`<p class="brand-line" data-brand-line>${BRAND_LINE}</p>`));
  assert.match(pricing, /<h2 id="missing-h">What's missing without Pro<\/h2>/);
  // the rows are written into the page at build time from withoutPro() (kit/data/pricing-page.js, scripts/build-pricing.mjs;
  // tests/pricing-page.test.mjs checks the page is current)
  assert.match(pricing, /<tbody id="missing-rows"><!-- pricing:missing -->/);
  assert.match(read("kit/data/pricing-page.js"), /withoutPro\(\)/);
});
