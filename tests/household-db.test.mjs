// The household admin snapshot (supabase/migrations/20261216120000_household.sql) against real PostgreSQL: one link
// per owner, readable and claimable with no account, first claim stands, owner-only edits, and revocable.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${ANA}', 'a@x'), ('${BEN}', 'b@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  return { d, as, anon };
}
const one = async (p) => Object.values((await p)[0])[0];
const snap = (ids) => JSON.stringify({ title: "This week at home", tasks: ids.map((id) => ({ id, title: `Task ${id}`, due: "2026-12-10" })) });

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261216120000_household.sql", import.meta.url), "utf8")), []);
});

test("household link: publish, view and claim with no account, first claim stands, refresh keeps the same link", async () => {
  const { as, anon } = await db();
  const p = await one(as(ANA, `select public.household_publish('${snap(["a", "b"])}')`));
  assert.equal(p.ok, true);
  const v = await one(anon(`select public.household_view('${p.token}')`));
  assert.equal(v.snapshot.tasks.length, 2); assert.deepEqual(v.claims, {}); assert.equal(v.user_id, undefined);
  assert.equal((await one(anon(`select public.household_claim('${p.token}', 'a', ' Sam <b> ')`))).name, "Sam b");
  assert.equal((await one(anon(`select public.household_claim('${p.token}', 'a', 'Jo')`))).reason, "taken");
  assert.equal((await one(anon(`select public.household_claim('${p.token}', 'zzz', 'Jo')`))).reason, "task");
  assert.equal((await one(anon(`select public.household_claim('${p.token}', 'b', '   ')`))).reason, "name");
  const again = await one(as(ANA, `select public.household_publish('${snap(["a", "c"])}')`));
  assert.equal(again.token, p.token, "one link per owner");
  assert.deepEqual(Object.keys((await one(anon(`select public.household_view('${p.token}')`))).claims), ["a"], "claims on tasks still there are kept");
  await as(ANA, "select public.household_unclaim('a')");
  assert.deepEqual((await one(anon(`select public.household_view('${p.token}')`))).claims, {});
});

test("household link: owner-only, not readable without the token, revocable", async () => {
  const { as, anon } = await db();
  const p = await one(as(ANA, `select public.household_publish('${snap(["a"])}')`));
  await assert.rejects(anon("select * from public.household_links"));
  await assert.rejects(as(BEN, `update public.household_links set claims = '{}'`));
  assert.equal((await as(BEN, "select count(*)::int as n from public.household_links"))[0].n, 0);
  assert.equal(await one(as(BEN, "select public.household_revoke()")), false);
  assert.equal(await one(as(ANA, "select public.household_revoke()")), true);
  assert.equal((await one(anon(`select public.household_view('${p.token}')`))).reason, "missing");
  await assert.rejects(anon(`select public.household_publish('${snap(["a"])}')`), "publishing needs an account");
});
