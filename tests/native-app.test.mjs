// The phone apps' wrapper (capacitor.config.json, scripts/build-app.mjs, .github/workflows/native.yml): the app's web
// folder opens on the app, keeps the marketing page reachable, and the workflow needs no secrets.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildApp, entryPage } from "../scripts/build-app.mjs";

test("the app opens straight into app.html and keeps a route", () => {
  const p = entryPage(); assert.match(p, /location\.replace\("app\.html" \+ location\.hash\)/); assert.match(p, /viewport-fit=cover/);
});
test("the wrapper's settings are consistent with the app", () => {
  const c = JSON.parse(readFileSync(new URL("../capacitor.config.json", import.meta.url), "utf8"));
  assert.equal(c.appId, "com.getgradify.app"); assert.equal(c.webDir, "app-www"); assert.ok(c.server.allowNavigation.includes("getgradify.com"));
  assert.match(readFileSync(new URL("../docs/APP-STORE.md", import.meta.url), "utf8"), /com\.getgradify\.app/);
});
test("the built folder: the app first, the website's own home page kept as site.html, the manifest and the app itself in it", async () => {
  const out = await mkdtemp(join(tmpdir(), "app-www-"));
  try {
    const r = await buildApp(join(out, "www")); assert.equal(r.appId, "com.getgradify.app");
    assert.match(await readFile(join(out, "www/index.html"), "utf8"), /app\.html/); assert.ok(existsSync(join(out, "www/site.html")), "marketing home kept");
    for (const f of ["app.html", "manifest.webmanifest", "sw.js", "kit/app/main.js"]) assert.ok(existsSync(join(out, "www", f)), f);
    for (const f of ["supabase", "tests", "docs", "capacitor.config.json"]) assert.ok(!existsSync(join(out, "www", f)), `${f} isn't in the app`);
  } finally { await rm(out, { recursive: true, force: true }); }
});
test("the build workflow is manual, uses no secrets beyond the optional debug test key, and never commits anything back (the iOS job installs plugins in the runner only)", () => {
  const y = readFileSync(new URL("../.github/workflows/native.yml", import.meta.url), "utf8");
  assert.match(y, /workflow_dispatch:/); assert.deepEqual([...new Set([...y.matchAll(/secrets\.(\w+)/g)].map((m) => m[1]))].filter((n) => n !== "ANDROID_DEBUG_KEYSTORE_B64"), [], "the only secret is the optional fixed debug key (a test key, not a signing key for release)"); assert.ok(!/git (commit|push)/.test(y) && /contents: read/.test(y), "read-only: nothing is committed back"); assert.ok(!/^\s+(push|pull_request):/m.test(y));
});

test("links to share use the public site inside the phone apps, and the page's own address on the website", async () => {
  const { publicOrigin } = await import("../kit/core/origin.js"), o = (origin) => publicOrigin({ origin });
  assert.equal(o("https://getgradify.com"), "https://getgradify.com"); assert.equal(o("capacitor://localhost"), "https://getgradify.com");
  assert.equal(o("https://localhost"), "https://getgradify.com"); assert.equal(o("null"), "https://getgradify.com"); assert.equal(o("http://localhost:8080"), "http://localhost:8080");
});

test("the iPhone project: Sign in with Apple is wired end to end, and Stripe never opens in the app", async () => {
  const f = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
  const proj = f("ios/App/App.xcodeproj/project.pbxproj");
  for (const n of ["App.entitlements", "PrivacyInfo.xcprivacy"]) { assert.ok(existsSync(new URL(`../ios/App/App/${n}`, import.meta.url)), n); assert.ok(proj.includes(n), `${n} is in the Xcode project`); }
  assert.match(proj, /CODE_SIGN_ENTITLEMENTS = "?App\/App\.entitlements/); assert.match(f("ios/App/App/App.entitlements"), /com\.apple\.developer\.applesignin/);
  assert.ok(!existsSync(new URL("../ios/App/App/AppleSignInPlugin.swift", import.meta.url)), "Sign in with Apple uses the community plugin, not our own Swift");
  assert.match(f(".github/workflows/native.yml"), /@capacitor-community\/apple-sign-in/);
  assert.match(f("ios/App/App/PrivacyInfo.xcprivacy"), /NSPrivacyTracking<\/key>\s*<false\/>/);
  assert.match(f("kit/native/bridge.js"), /plug\("SignInWithApple"\)/); assert.match(f("kit/data/store.js"), /signInWithIdToken\(\{ provider: "apple"/);
  assert.match(f("kit/styles/base.css"), /html\[data-native\]:not\(\[data-iap\]\) \[data-buy\]/);
  // links back into the app, and the two things the web view can't do: Google sign-in and file downloads
  assert.match(f("ios/App/App/App.entitlements"), /applinks:getgradify\.com/); assert.match(f(".github/workflows/native.yml"), /@capacitor\/app@/);
  assert.match(f("kit/core/site.js"), /markNative\(\)/); assert.match(f("kit/data/store.js"), /authBack = \(\) => publicOrigin\(\)/); assert.ok(!/emailRedirectTo: location\.origin/.test(f("kit/data/store.js")));
  // Google and Microsoft now open in the secure browser window (kit/native/browser.js), so they are no longer web-only
  assert.equal((f("kit/app/main.js").match(/id="(save-)?google" data-web-only/g) || []).length, 0);
  assert.equal((f("kit/app/main.js").match(/id="(save-)?microsoft"/g) || []).length, 2);
});

test("in the phone app, checkout and the billing portal refuse instead of opening Stripe", async () => {
  globalThis.Capacitor = { isNativePlatform: () => true }; globalThis.location = { pathname: "/app.html", hash: "", protocol: "capacitor:", origin: "capacitor://localhost" };
  try {
    const { startCheckout, openPortal, IN_APP_BILLING } = await import("../kit/data/billing.js");
    await assert.rejects(() => startCheckout({}, "plus"), { message: IN_APP_BILLING }); await assert.rejects(() => openPortal({}), { message: IN_APP_BILLING });
  } finally { delete globalThis.Capacitor; delete globalThis.location; }
});

test("phones only for now: the iPhone project targets iPhone alone, and there is no custom native router", () => {
  const proj = readFileSync(new URL("../ios/App/App.xcodeproj/project.pbxproj", import.meta.url), "utf8");
  assert.ok(!/TARGETED_DEVICE_FAMILY = "?1,2/.test(proj)); assert.equal((proj.match(/TARGETED_DEVICE_FAMILY = 1;/g) || []).length, 2);
  assert.ok(!existsSync(new URL("../ios/App/App/AppViewController.swift", import.meta.url)), "the website build names every file, so stock Capacitor serves it");
  assert.ok(!/UISupportedInterfaceOrientations~ipad/.test(readFileSync(new URL("../ios/App/App/Info.plist", import.meta.url), "utf8")));
});

test("both phone builds install the plugins the site uses, and Sign in with Apple is iPhone-only", () => {
  const y = readFileSync(new URL("../.github/workflows/native.yml", import.meta.url), "utf8"), [android, ios] = y.split(/\n  ios:/);
  for (const p of ["haptics", "share", "status-bar", "keyboard", "app"]) { assert.match(android, new RegExp(`@capacitor/${p}@`), `android: ${p}`); assert.match(ios, new RegExp(`@capacitor/${p}@`), `ios: ${p}`); }
  assert.ok(!/apple-sign-in/.test(android) && /apple-sign-in/.test(ios));
  for (const job of [android, ios]) assert.match(job, /@revenuecat\/purchases-capacitor@11\.3\.3/, "in-app purchase (Capacitor 7 needs the 11.x plugin)");
  const m = readFileSync(new URL("../kit/app/main.js", import.meta.url), "utf8"); assert.equal((m.match(/id="(save-)?apple"/g) || []).length, 2); assert.ok(!/id="(save-)?apple" data-ios-only/.test(m), "Apple is offered on the website and Android too");
  assert.match(readFileSync(new URL("../kit/styles/base.css", import.meta.url), "utf8"), /html:not\(\[data-platform="ios"\]\) \[data-ios-only\]/);
});

test("the in-app pricing page tells the store's billing story, not Stripe's, and carries what the stores require", async () => {
  const { readFileSync } = await import("node:fs");
  const html = readFileSync("pricing.html", "utf8");
  const store = html.slice(html.indexOf("data-iap-only"));
  assert.match(store, /renews automatically/); assert.match(store, /24 hours before/); assert.match(store, /Settings, your name, then Subscriptions/);
  assert.match(store, /Play Store/); assert.match(store, /href="\/terms\.html"/); assert.match(store, /href="\/privacy\.html"/); assert.match(store, /Restore purchases/);
  assert.match(store, /use Manage billing above, which opens your phone's subscription settings/, "describes how switching plans actually works in the app");
  assert.doesNotMatch(store, /choose the other plan/, "the app has no in-page plan switch for a subscriber (ctaFor shows Manage billing)");
  assert.match(html, /<section class="more" data-web-only aria-labelledby="faq-h">/, "the Stripe billing FAQ is website-only");
  assert.match(html, /<p data-web-only><b>Cancel any time/, "so is the Stripe refund line");
  const css = readFileSync("kit/styles/base.css", "utf8");
  assert.match(css, /html:not\(\[data-iap\]\) \[data-iap-only\]/, "hidden unless purchases are on");
});

test("the sign-up step of the first-run setup follows the same in-app rules as Account: Google and Microsoft in the secure window, Apple where it's on", () => {
  const v = readFileSync("kit/app/welcome-view.js", "utf8");
  assert.doesNotMatch(v, /id="wel-google" data-web-only/, "Google opens in the secure browser window, not the web view");
  assert.match(v, /id="wel-microsoft"/); assert.match(v, /store\.signInWithMicrosoft\(\)/);
  assert.match(v, /id="wel-apple" hidden/, "Apple's button starts hidden");
  assert.match(v, /authProviders\(\)\.then\(\(pr\) => \{\s*if \(pr\.apple\)/, "and shows only when Supabase's Apple provider is on");
  assert.match(v, /store\.signInWithApple\(\)/);
});

test("every page that uses the in-app attributes loads the stylesheet that defines them (they once sat in components.css, which pricing.html never loads)", async () => {
  const { readdirSync } = await import("node:fs");
  const css = readFileSync("kit/styles/base.css", "utf8");
  for (const a of ["data-web-only", "data-iap-only", "data-restore", "data-ios-only"]) assert.ok(css.includes(`[${a}]`), `${a} is styled in base.css`);
  const pages = ["pricing.html", "app.html", "subjects/index.html"];
  for (const p of readdirSync(".").filter((f) => f.endsWith(".html"))) if (/data-(web-only|iap-only|restore|ios-only)/.test(readFileSync(p, "utf8"))) pages.push(p);
  for (const p of new Set(pages)) assert.match(readFileSync(p, "utf8"), /kit\/styles\/base\.css/, `${p} loads base.css`);
  assert.match(css, /html\[data-native\] \.hub-open \{ display: none/, "no website 'Open Gradify' button inside the app");
  assert.doesNotMatch(readFileSync("kit/styles/components.css", "utf8"), /\[data-iap-only\]/, "one copy only");
});
