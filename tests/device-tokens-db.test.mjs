import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";

const A = "00000000-0000-4000-8000-0000000000a1", B = "00000000-0000-4000-8000-0000000000a2", one = async (p) => Object.values((await p)[0])[0];
const tok = (n) => `${"a".repeat(30)}${String(n).padStart(4, "0")}`;
test("devices: registered per account, capped at ten, only your own can be removed", async () => {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role; alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${A}', 'a@x'), ('${B}', 'b@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const count = async (uid) => Number(await one(d.sql(`select count(*) from public.device_tokens where user_id = '${uid}'`)));
  assert.equal((await one(as(A, `select public.register_device('${tok(1)}', 'ios')`))).ok, true);
  assert.equal((await one(as(A, `select public.register_device('${tok(1)}', 'ios')`))).ok, true); assert.equal(await count(A), 1, "the same device twice is one row");
  assert.equal((await one(as(A, `select public.register_device('short', 'ios')`))).reason, "token"); assert.equal((await one(as(A, `select public.register_device('${tok(2)}', 'palm')`))).reason, "token");
  assert.equal((await one(as(A, `select public.register_device('${tok(2)} bad', 'ios')`))).reason, "token");
  for (let i = 2; i <= 12; i++) await as(A, `select public.register_device('${tok(i)}', 'ios')`);
  assert.equal(await count(A), 10, "the oldest go first");
  await as(B, `select public.register_device('${tok(99)}', 'ios')`); await as(B, `select public.unregister_device('${tok(12)}')`); assert.equal(await count(A), 10, "B can't remove A's device");
  await as(A, `select public.unregister_device('${tok(12)}')`); assert.equal(await count(A), 9);
  await assert.rejects(as(A, `select * from public.device_tokens`), "no direct reads");
  await assert.rejects(d.sql(`set role anon; select public.register_device('${tok(5)}', 'ios');`), "signed out can't call it");
  await d.close();
});
