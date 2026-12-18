// Two migrations with the same timestamp make `migrate` fail with a duplicate key on schema_migrations. Two branches that each add
// one at the same moment merge without a git conflict, so this catches it in seconds (tests/pg-rehearsal.test.mjs would, much later).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";

test("every migration has its own version number", () => {
  const seen = new Map();
  for (const f of readdirSync(new URL("../supabase/migrations/", import.meta.url)).filter((x) => x.endsWith(".sql"))) {
    const v = f.split("_")[0]; assert.match(v, /^\d{14}$/, `${f} should start with a 14-digit timestamp`);
    assert.ok(!seen.has(v), `${f} and ${seen.get(v)} share the version ${v}: give one a later timestamp`); seen.set(v, f);
  }
});
