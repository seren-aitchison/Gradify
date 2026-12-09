// Signed credentials (supabase/migrations/20261217120000_credentials.sql) against real PostgreSQL: only the function
// (service role) writes them, anyone can view one by id without learning whose it is, only the owner can switch one
// off, and the back-fill now grades flashcard review sessions as self-reported.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2";
const CID = "11111111-2222-4333-8444-555555555555";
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

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261217120000_credentials.sql", import.meta.url), "utf8")), []);
});

test("credentials: written only by the function, viewable by id with no account, switched off only by the owner", async () => {
  const { d, as, anon } = await db();
  const vc = JSON.stringify({ type: ["VerifiableCredential", "OpenBadgeCredential"], credentialSubject: { achievement: { name: "Law" } } });
  await assert.rejects(as(ANA, `insert into public.credentials (id, user_id, credential, key) values ('${CID}', '${ANA}', '${vc}', 'z6Mk')`), "learners can't write their own");
  await assert.rejects(anon(`insert into public.credentials (id, user_id, credential, key) values ('${CID}', '${ANA}', '${vc}', 'z6Mk')`));
  await d.sql(`insert into public.credentials (id, user_id, credential, key) values ('${CID}', '${ANA}', '${vc}', 'z6Mk')`);   // the service role
  const v = await one(anon(`select public.credential_view('${CID}')`));
  assert.equal(v.ok, true); assert.equal(v.revoked, false); assert.equal(v.credential.credentialSubject.achievement.name, "Law");
  assert.ok(!JSON.stringify(v).includes(ANA), "never whose it is");
  assert.equal((await one(anon("select public.credential_view('00000000-0000-4000-8000-000000000000')"))).reason, "missing");
  await assert.rejects(anon("select * from public.credentials"));
  assert.equal((await as(BEN, "select count(*)::int as n from public.credentials"))[0].n, 0);
  assert.equal((await as(ANA, "select count(*)::int as n from public.credentials"))[0].n, 1);
  assert.equal(await one(as(BEN, `select public.revoke_credential('${CID}')`)), false);
  await assert.rejects(anon(`select public.revoke_credential('${CID}')`));
  assert.equal(await one(as(ANA, `select public.revoke_credential('${CID}')`)), true);
  assert.equal((await one(anon(`select public.credential_view('${CID}')`))).revoked, true);
});

test("the back-fill grades flashcard review sessions as self-reported", async () => {
  const { d, as } = await db();
  await d.sql(`insert into public.activity (user_id, site, kind, xp, detail) values ('${ANA}', 'Gradify', 'session', 10, '{"cards": 10, "again": 2}')`);
  await as(ANA, "select public.backfill_evidence()");
  const rows = await d.sql(`select grade from public.learning_events where user_id = '${ANA}' and event = 'drill_completed'`);
  assert.deepEqual(rows.map((r) => r.grade), ["self"]);
});
