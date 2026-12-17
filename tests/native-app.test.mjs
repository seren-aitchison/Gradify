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
test("the build workflow is manual, uses no secrets, and doesn't touch the lockfile", () => {
  const y = readFileSync(new URL("../.github/workflows/native.yml", import.meta.url), "utf8");
  assert.match(y, /workflow_dispatch:/); assert.ok(!/secrets\./.test(y)); assert.match(y, /--no-save/); assert.ok(!/^\s+(push|pull_request):/m.test(y));
});

test("links to share use the public site inside the phone apps, and the page's own address on the website", async () => {
  const { publicOrigin } = await import("../kit/core/origin.js"), o = (origin) => publicOrigin({ origin });
  assert.equal(o("https://getgradify.com"), "https://getgradify.com"); assert.equal(o("capacitor://localhost"), "https://getgradify.com");
  assert.equal(o("https://localhost"), "https://getgradify.com"); assert.equal(o("null"), "https://getgradify.com"); assert.equal(o("http://localhost:8080"), "http://localhost:8080");
});

test("universal links: the file is built only from a real-looking Team ID, and a placeholder is never published", async () => {
  const { buildAasa, validTeamId, BUNDLE_ID, PATHS, OUT } = await import("../scripts/build-aasa.mjs");
  for (const bad of [undefined, "", "TEAMID", "XXXXXXXXXX", "0000000000", "YOURTEAMID", "abcde12345", "ABCDE1234", "ABCDE123456", "TEAMIDHERE"]) { assert.equal(validTeamId(bad), false, String(bad)); assert.throws(() => buildAasa(bad), /Team ID/); }
  const a = buildAasa("K7QZ4M2P9X"), d = a.applinks.details[0];
  assert.deepEqual(d.appIDs, [`K7QZ4M2P9X.${BUNDLE_ID}`]); assert.deepEqual(d.components.map((c) => c["/"]), PATHS);
  for (const p of ["/live/*", "/class/*", "/join/*"]) assert.ok(PATHS.includes(p));
  // if the file has been committed, it must hold a real Team ID for this app
  if (existsSync(OUT)) { const j = JSON.parse(readFileSync(OUT, "utf8")), id = j.applinks.details[0].appIDs[0]; assert.ok(validTeamId(id.split(".")[0]) && id.endsWith(`.${BUNDLE_ID}`), `the committed file has a placeholder: ${id}`); }
});

test("the iPhone project: Sign in with Apple is wired end to end, and Stripe never opens in the app", async () => {
  const f = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
  const proj = f("ios/App/App.xcodeproj/project.pbxproj");
  for (const n of ["AppleSignInPlugin.swift", "AppViewController.swift", "App.entitlements", "PrivacyInfo.xcprivacy"]) { assert.ok(existsSync(new URL(`../ios/App/App/${n}`, import.meta.url)), n); assert.ok(proj.includes(n), `${n} is in the Xcode project`); }
  assert.match(proj, /CODE_SIGN_ENTITLEMENTS = "?App\/App\.entitlements/); assert.match(f("ios/App/App/App.entitlements"), /com\.apple\.developer\.applesignin/);
  assert.match(f("ios/App/App/Base.lproj/Main.storyboard"), /customClass="AppViewController"/); assert.match(f("ios/App/App/AppViewController.swift"), /registerPluginInstance\(AppleSignInPlugin\(\)\)/);
  const sw = f("ios/App/App/AppleSignInPlugin.swift"); assert.match(sw, /jsName = "AppleSignIn"/); assert.match(sw, /request\.nonce = nonce/); assert.match(sw, /identityToken/);
  assert.match(f("ios/App/App/PrivacyInfo.xcprivacy"), /NSPrivacyTracking<\/key>\s*<false\/>/);
  assert.match(f("kit/native/bridge.js"), /plug\("AppleSignIn"\)/); assert.match(f("kit/data/store.js"), /signInWithIdToken\(\{ provider: "apple"/);
  assert.match(f("kit/styles/components.css"), /html\[data-native\] \[data-buy\]/);
});

test("in the phone app, checkout and the billing portal refuse instead of opening Stripe", async () => {
  globalThis.Capacitor = { isNativePlatform: () => true }; globalThis.location = { pathname: "/app.html", hash: "", protocol: "capacitor:", origin: "capacitor://localhost" };
  try {
    const { startCheckout, openPortal, IN_APP_BILLING } = await import("../kit/data/billing.js");
    await assert.rejects(() => startCheckout({}, "plus"), { message: IN_APP_BILLING }); await assert.rejects(() => openPortal({}), { message: IN_APP_BILLING });
  } finally { delete globalThis.Capacitor; delete globalThis.location; }
});
