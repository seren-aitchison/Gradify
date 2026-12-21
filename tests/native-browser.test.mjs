// Signing in with Google or Microsoft in the phone app: the provider opens in the system's secure window (kit/native/browser.js)
// and the return address brings the app back. With a fake plugin: opening, the return address's three shapes, and its refusal.
import test from "node:test";
import assert from "node:assert/strict";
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
