// Signing in with Google or Microsoft in the phone app: the provider opens in the system's secure window (kit/native/browser.js)
// and the return address brings the app back. With a fake plugin: opening, the return address's three shapes, and its refusal.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { openAuth, closeAuth, readAuthReturn, isAuthReturn, available, AUTH_RETURN } from "../kit/native/browser.js";

const app = (Browser) => { globalThis.Capacitor = { isNativePlatform: () => true, getPlatform: () => "ios", Plugins: { Browser } }; };

test("opens the provider in the secure window, only in the app", async () => {
  const calls = [];
  globalThis.Capacitor = undefined; assert.equal(available(), false); assert.equal(await openAuth("https://x.test"), false);
  app({ open: async (o) => { calls.push(o); }, close: async () => { calls.push("close"); } });
  assert.equal(available(), true);
  assert.equal(await openAuth("https://accounts.google.test/auth"), true);
  assert.equal(calls[0].url, "https://accounts.google.test/auth");
  await closeAuth(); assert.equal(calls[1], "close");
});

test("recognises only the app's own return address", () => {
  assert.equal(AUTH_RETURN, "com.getgradify.app://auth");
  assert.equal(isAuthReturn("com.getgradify.app://auth?code=1"), true);
  assert.equal(isAuthReturn("com.getgradify.app://other"), false);
  assert.equal(isAuthReturn("https://getgradify.com/auth"), false);
});

test("reads a code, tokens, or an error from the return address", () => {
  assert.deepEqual(readAuthReturn("com.getgradify.app://auth?code=abc"), { code: "abc" });
  assert.deepEqual(readAuthReturn("com.getgradify.app://auth#access_token=a&refresh_token=r&x=1"), { access_token: "a", refresh_token: "r" });
  assert.deepEqual(readAuthReturn("com.getgradify.app://auth?error=access_denied&error_description=Nope"), { error: "Nope" });
  assert.deepEqual(readAuthReturn("com.getgradify.app://auth"), {});
});

test("the bridge hands a sign-in return to the app, not to the router; store has Google and Microsoft", async () => {
  const { readFileSync } = await import("node:fs");
  const b = readFileSync(new URL("../kit/native/bridge.js", import.meta.url), "utf8");
  assert.match(b, /isAuthReturn\(/); assert.match(b, /gradify:oauth/);
  const s = readFileSync(new URL("../kit/data/store.js", import.meta.url), "utf8");
  assert.match(s, /signInWithMicrosoft/); assert.match(s, /exchangeCodeForSession/); assert.match(s, /provider_off/);
  const i = readFileSync(new URL("../ios/App/App/Info.plist", import.meta.url), "utf8");
  assert.match(i, /<string>com\.getgradify\.app<\/string>/);
});

test("the pricing page's own store can name the learner, so a purchase in the app doesn't say 'Sign in first' to someone signed in", async () => {
  const { clientStore } = await import("../kit/data/billing.js");
  const user = { id: "u1" };
  assert.deepEqual(await clientStore({ auth: { getSession: async () => ({ data: { session: { user } } }) } }).user(), user);
  assert.equal(await clientStore({ auth: { getSession: async () => ({ data: { session: null } }) } }).user(), null);
});

test("Google's own account sheet: used only when the build has the plugin and the client ids; closing it isn't an error", async () => {
  const g = await import("../kit/native/google.js"); let calls;
  const mk = (plat, login) => { globalThis.Capacitor = { isNativePlatform: () => true, getPlatform: () => plat, Plugins: { SocialLogin: { initialize: async (o) => { calls = o; }, login } } }; };
  g._ids.web = ""; g._ids.ios = ""; mk("android", async () => ({}));
  assert.equal(g.available(), false, "no client id, no sheet: the browser window is used instead");
  g._ids.web = "w.apps.googleusercontent.com"; assert.equal(g.available(), true);
  mk("ios", async () => ({})); assert.equal(g.available(), false, "an iPhone also needs its own client id");
  g._ids.ios = "i.apps.googleusercontent.com"; assert.equal(g.available(), true);
  mk("ios", async () => ({ result: { idToken: "tok" } })); g._reset();
  assert.equal(await g.signIn(), "tok"); assert.equal(calls.google.iOSClientId, "i.apps.googleusercontent.com");
  mk("ios", async () => { throw Object.assign(new Error("User cancelled"), { code: "cancelled" }); }); g._reset();
  assert.equal(await g.signIn(), null);
  mk("ios", async () => ({ result: {} })); g._reset(); await assert.rejects(() => g.signIn(), /didn't send/);
  globalThis.Capacitor = undefined; assert.equal(g.available(), false);
  const f = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
  assert.match(f("kit/data/store.js"), /signInWithIdToken\(\{ provider: "google"/);
  assert.match(f(".github/workflows/native.yml"), /capacitor-social-login@7/); assert.match(f("ios/App/Podfile"), /CapgoCapacitorSocialLogin/);
  assert.equal(JSON.parse(f("capacitor.config.json")).plugins.SocialLogin.providers.facebook, false, "only Google's part of the plugin is built");
});

test("one subscription per account: the website refuses a second one for someone already billed by the App Store or Google Play", () => {
  const f = readFileSync(new URL("../supabase/functions/billing-checkout/index.ts", import.meta.url), "utf8");
  assert.match(f, /already paying through the App Store or Google Play/); assert.match(f, /viaStore: true \}, 409/);
});

test("the website's Google button is Google's own: it replaces ours, passes a hashed nonce, and hands the token on", async () => {
  const w = await import("../kit/data/google-web.js");
  globalThis.Capacitor = undefined; w._reset();
  const btn = { hidden: false, after(el) { this.host = el; } }, calls = {};
  const doc = { createElement: () => ({ style: {}, set onload(f) { f(); } }), head: { append() {} } };
  globalThis.google = { accounts: { id: { initialize: (o) => { calls.init = o; }, renderButton: (h, o) => { calls.render = o; } } } };
  const cfg = await import("../gradify.config.js"); assert.equal(w.webClientId(), cfg.GOOGLE_WEB_CLIENT_ID || "");
  if (cfg.GOOGLE_WEB_CLIENT_ID) {
    const got = []; const host = { style: {}, parentElement: { clientWidth: 300 } };
    const doc2 = { createElement: () => host, head: { append() {} } };
    assert.equal(await w.mount(btn, (t, n) => got.push([t, n]), { doc: doc2 }), true); assert.equal(btn.hidden, true, "Google's button replaces ours");
    assert.equal(calls.init.client_id, cfg.GOOGLE_WEB_CLIENT_ID); assert.equal(calls.init.ux_mode, "popup"); assert.match(calls.init.nonce, /^[0-9a-f]{64}$/);
    calls.init.callback({ credential: "tok" }); assert.equal(got[0][0], "tok"); assert.match(got[0][1], /^[0-9a-f]{48}$/);
  } else assert.equal(await w.mount(btn, () => {}, { doc }), false, "no client id yet: the old button stays");
  delete globalThis.google;
  const s = readFileSync(new URL("../kit/data/google-web.js", import.meta.url), "utf8");
  assert.match(s, /ux_mode: "popup"/); assert.match(s, /renderButton/); assert.match(s, /nonce: n\.hashed/);
  const st = readFileSync(new URL("../kit/data/store.js", import.meta.url), "utf8");
  assert.match(st, /signInWithGoogleToken\(token, nonce\)/); assert.match(st, /signInWithIdToken\(\{ provider: "google", token, nonce \}\)/);
});

test("Outlook and Apple (iCloud mail) sign in on the website and in both apps", async () => {
  const { readFileSync } = await import("node:fs");
  const s = readFileSync(new URL("../kit/data/store.js", import.meta.url), "utf8");
  assert.match(s, /signInWithProvider\("apple"\)/, "Apple falls back to the browser window / website redirect");
  assert.match(s, /azure: "Outlook"/);
  const b = readFileSync(new URL("../kit/native/bridge.js", import.meta.url), "utf8");
  assert.match(b, /export const appleNative/);
  for (const f of ["../kit/app/main.js", "../kit/app/welcome-view.js"]) {
    const v = readFileSync(new URL(f, import.meta.url), "utf8");
    assert.match(v, /Continue with Outlook/); assert.ok(!/Continue with Microsoft/.test(v)); assert.match(v, /Continue with Apple/);
  }
});
