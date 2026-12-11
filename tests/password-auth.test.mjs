// Email + password sign-up and sign-in (P09): two fields, Supabase's own calls, nothing stored or logged here.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

globalThis.location = { origin: "https://getgradify.com", pathname: "/app.html" };
const { CloudStore } = await import("../kit/data/store.js");
const { passwordFormHtml, problem, MIN_PASSWORD } = await import("../kit/app/password-form.js");

const fake = (over = {}) => {
  const calls = [], rec = (n, r) => async (a) => { calls.push([n, a]); return r(a); };
  return { calls, db: { auth: { signUp: rec("signUp", () => ({ data: { session: null }, error: null })), signInWithPassword: rec("signInWithPassword", () => ({ error: null })),
    resetPasswordForEmail: async (e, o) => { calls.push(["reset", { e, o }]); return { error: null }; }, updateUser: rec("updateUser", () => ({ error: null })), ...over } } };
};

test("sign-up sends only email and password to Supabase, and says when email must be confirmed", async () => {
  const f = fake(), s = new CloudStore(f.db);
  assert.deepEqual(await s.signUpWithPassword("a@b.co", "correct horse"), { confirm: true });
  const [n, a] = f.calls[0];
  assert.equal(n, "signUp"); assert.deepEqual(Object.keys(a).sort(), ["email", "options", "password"]);
  assert.deepEqual(Object.keys(a.options), ["emailRedirectTo"]);
});

test("sign-in, reset and update use Supabase's own calls; errors are thrown", async () => {
  const f = fake(), s = new CloudStore(f.db);
  await s.signInWithPassword("a@b.co", "pw-123456"); await s.resetPassword("a@b.co"); await s.updatePassword("new-password");
  assert.deepEqual(f.calls.map((c) => c[0]), ["signInWithPassword", "reset", "updateUser"]);
  assert.equal(f.calls[1][1].o.redirectTo, "https://getgradify.com/app.html");
  const bad = new CloudStore(fake({ signInWithPassword: async () => ({ error: new Error("Invalid login credentials") }) }).db);
  await assert.rejects(bad.signInWithPassword("a@b.co", "x"), /Invalid login/);
});

test("the password is never logged or sent to Analytics", async () => {
  const logs = [], events = [], orig = { log: console.log, warn: console.warn, error: console.error };
  console.log = console.warn = console.error = (...a) => logs.push(a.join(" "));
  globalThis.gradifyConsent = { event: (n, p) => events.push([n, p]) };
  try { await new CloudStore(fake({ signUp: async () => ({ data: { session: { access_token: "t" } }, error: null }) }).db).signUpWithPassword("a@b.co", "SECRET-pass-1"); }
  finally { Object.assign(console, orig); delete globalThis.gradifyConsent; }
  assert.ok(events.length >= 1);
  assert.doesNotMatch(JSON.stringify([logs, events]), /SECRET-pass-1|a@b\.co/);
  const src = readFileSync(new URL("../kit/app/password-form.js", import.meta.url), "utf8");
  assert.doesNotMatch(src, /(localStorage|sessionStorage)\.setItem|console\./);
});

test("the form has exactly two fields, labels, autocomplete hints and a show-password toggle", () => {
  const h = passwordFormHtml("x");
  assert.equal((h.match(/<input /g) || []).length, 2);
  assert.match(h, /<label for="x-pw-email">/); assert.match(h, /<label for="x-pw-pass">/);
  assert.match(h, /autocomplete="email"/); assert.match(h, /autocomplete="new-password"/);
  assert.match(h, /aria-pressed="false"[^>]*>Show password/); assert.match(h, /Forgot your password/);
  assert.doesNotMatch(h, /name="(name|school|board)|exam board/i);
});

test("validation: a real email, and a password of at least the minimum when creating", () => {
  assert.match(problem("up", "nope", "x"), /email/i);
  assert.match(problem("up", "a@b.co", "short"), new RegExp(String(MIN_PASSWORD)));
  assert.equal(problem("up", "a@b.co", "long-enough-pw"), "");
  assert.equal(problem("in", "a@b.co", "x"), "");
});

test("the email link and Google options are still on the sign-up screens", () => {
  const w = readFileSync(new URL("../kit/app/welcome-view.js", import.meta.url), "utf8");
  const m = readFileSync(new URL("../kit/app/main.js", import.meta.url), "utf8");
  for (const src of [w, m]) { assert.match(src, /signInWithGoogle/); assert.match(src, /passwordFormHtml/); }
  assert.match(w, /id="wel-signin"/); assert.match(m, /id="signin"/);
});
