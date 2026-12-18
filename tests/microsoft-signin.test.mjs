// Microsoft sign-in (docs/SIGN-IN.md): offered only when the project has the provider on, and uses Supabase's "azure" provider.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { authProviders } from "../kit/data/store.js";

const src = (p) => readFileSync(new URL(p, import.meta.url), "utf8");

test("the provider list reads Microsoft from Supabase's azure setting", async () => {
  // a fresh module instance, because the answer is cached for the page
  const { authProviders: fresh } = await import(`../kit/data/store.js?ms=${Math.random()}`);
  const ok = (external) => async () => ({ ok: true, json: async () => ({ external }) });
  assert.equal(typeof authProviders, "function");
  const on = await fresh({ fetch: ok({ email: true, google: true, azure: true }) });
  assert.equal(on.microsoft, true); assert.equal(on.google, true);
});

test("without the provider the buttons stay hidden and the call refuses with a plain message", async () => {
  const { authProviders: fresh } = await import(`../kit/data/store.js?ms=${Math.random()}`);
  const off = await fresh({ fetch: async () => ({ ok: true, json: async () => ({ external: { email: true, google: true } }) }) });
  assert.equal(off.microsoft, false);
  const store = src("../kit/data/store.js");
  assert.match(store, /provider: "azure"/); assert.match(store, /Microsoft sign-in isn't switched on/);
  const m = src("../kit/app/main.js"), w = src("../kit/app/welcome-view.js");
  assert.match(m, /id="microsoft"/); assert.match(m, /id="save-microsoft"/); assert.match(w, /id="wel-microsoft" hidden/);
  assert.match(m, /if \(!p\.microsoft\)/);
});
