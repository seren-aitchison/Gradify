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
