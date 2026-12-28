// The "Make your free account" screen (kit/ui/join.js): who sees it, and that it can only be closed on purpose.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { eligible, DUE_MS, AWAY_MS } from "../kit/ui/join.js";

const now = Date.UTC(2026, 11, 16);
const base = { path: "/", ua: "Mozilla/5.0 (Macintosh) Safari/605", now };

test("a signed-out visitor is eligible; the offer comes after 30 seconds and stays away a week once closed", () => {
  assert.equal(DUE_MS, 30_000);
  assert.equal(eligible(base), true);
  assert.equal(eligible({ ...base, last: now - 864e5 }), false);
  assert.equal(eligible({ ...base, last: now - AWAY_MS - 1 }), true);
});

test("never for someone signed in, an embed, a crawler, an automated browser, a legal page or an opted-out page", () => {
  assert.equal(eligible({ ...base, signedIn: true }), false);
  assert.equal(eligible({ ...base, framed: true }), false);
  assert.equal(eligible({ ...base, ua: "Mozilla/5.0 (compatible; Googlebot/2.1)" }), false);
  assert.equal(eligible({ ...base, webdriver: true }), false);
  assert.equal(eligible({ ...base, off: true }), false);
  for (const path of ["/privacy.html", "/terms.html", "/status.html", "/campaign/x.html", "/labs/design-system/"]) assert.equal(eligible({ ...base, path }), false, path);
  assert.equal(eligible({ ...base, hash: "#access_token=abc" }), false, "coming back from a sign-in link");
});

test("?join=now (force) shows it whatever, for checking the screen", () => {
  assert.equal(eligible({ ...base, webdriver: true, last: now, force: true }), true);
});

test("Escape and clicks outside don't close it; the way on says what it does; no reviews", () => {
  const src = readFileSync("kit/ui/join.js", "utf8");
  assert.match(src, /Carry on without signing in/);
  assert.match(src, /key === "Escape"\) \{ e\.preventDefault\(\)/);
  assert.match(src, /aria-modal", "true"/);
  assert.doesNotMatch(src, /★/, "what Gradify does, never star ratings or reviews");
});

test("unasked, only a small bar appears: the full screen opens from its button, never on the timer", () => {
  const src = readFileSync("kit/ui/join.js", "utf8");
  assert.match(src, /clearInterval\(tick\); showBanner\(\);/);
  assert.doesNotMatch(src, /openJoin\(\{ reason: "time" \}\)/);
  assert.match(src, /openJoin\(\{ reason: "banner" \}\)/);
});

test("every page can load it: theme-boot imports it only for a signed-out visitor, outside an embed", () => {
  const boot = readFileSync("kit/core/theme-boot.js", "utf8");
  assert.match(boot, /ui\/join\.js/);
  assert.match(boot, /window\.top !== window\) return;/);
});
