// The Career and Verifier Trust migration (supabase/migrations/20261222120000_career_and_verifier_trust.sql) against
// real PostgreSQL: the Interview Mirror counts as tutor use; only the holder approves a verifier for their own live
// Proof link or credential; anyone with the link sees who it's shared with and when, never whose it is.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const FILE = "20261222120000_career_and_verifier_trust.sql";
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
  assert.deepEqual(destructive(await readFile(new URL(`../supabase/migrations/${FILE}`, import.meta.url), "utf8")), []);
});

test("the Interview Mirror is a tutor mode", async () => {
  const { d } = await db();
  assert.equal(await one(d.sql("select public.ai_feature('interview')")), "tutor");
  assert.equal(await one(d.sql("select public.ai_feature('chemistry')")), "tutor", "earlier modes kept");
});

test("the holder approves each verifier; anyone with the link sees who and when, never whose", async () => {
  const { d, as, anon } = await db();
  const made = await one(as(ANA, `select public.create_proof('Law', '["assessed"]'::jsonb, '{"assessed":null}'::jsonb, 30)`));
  const token = made.token;
  const req = JSON.stringify({ type: ["VerifiableCredential", "VerifierRequest"], proof: { proofValue: "z1" } });
  // someone else can't attach a verifier to Ana's link, and a signed-out caller can't at all
  assert.equal((await one(as(BEN, `select public.approve_share('proof', '${token}', 'Acme', 'acme.example', null, null)`))).reason, "missing");
  await assert.rejects(anon(`select public.approve_share('proof', '${token}', 'Acme', 'acme.example', null, null)`));
  await assert.rejects(as(ANA, `insert into public.proof_shares (kind, ref, verifier_name) values ('proof', '${token}', 'Sneaky')`), "no direct writes");
  const ok = await one(as(ANA, `select public.approve_share('proof', '${token}', 'Acme Ltd', 'Acme.Example', 'Graduate scheme', '${req}'::jsonb)`));
  assert.equal(ok.ok, true);
  assert.equal((await one(as(ANA, `select public.approve_share('proof', '${token}', '  ', null, null, null)`))).reason, "bad request");
  assert.equal((await one(as(ANA, `select public.approve_share('proof', '${token}', 'X', 'not a domain!', null, null)`))).ok, true, "a bad domain is dropped, not stored");

  const seen = await one(anon(`select public.share_trust('proof', '${token}')`));
  assert.equal(seen.length, 2); assert.equal(seen[0].name, "Acme Ltd"); assert.equal(seen[0].domain, "acme.example"); assert.ok(seen[0].approved_at);
  assert.equal(seen[0].request.proof.proofValue, "z1", "the signed request goes back so the page can check it itself");
  assert.equal(seen[1].domain, null);
  assert.ok(!JSON.stringify(seen).includes(ANA), "never whose it is");
  await assert.rejects(anon("select * from public.proof_shares"));
  assert.equal((await as(BEN, "select * from public.proof_shares")).length, 0, "nobody else reads Ana's shares");

  // switched off: gone from the page; only the holder can switch it off
  assert.equal(await one(as(BEN, `select public.revoke_share('${ok.id}')`)), false);
  assert.equal(await one(as(ANA, `select public.revoke_share('${ok.id}')`)), true);
  assert.equal((await one(anon(`select public.share_trust('proof', '${token}')`))).length, 1);
  // a revoked link shows nothing
  await as(ANA, `select public.revoke_proof('${token}')`);
  assert.deepEqual(await one(anon(`select public.share_trust('proof', '${token}')`)), []);
  assert.equal((await one(as(ANA, `select public.approve_share('proof', '${token}', 'Late', null, null, null)`))).reason, "missing");

  // credentials too, and at most 5 live shares each
  await d.sql(`insert into public.credentials (id, user_id, credential, key) values ('${CID}', '${ANA}', '{"type":["VerifiableCredential"]}', 'z6Mk')`);
  for (let i = 0; i < 5; i++) assert.equal((await one(as(ANA, `select public.approve_share('credential', '${CID}', 'V${i}', null, null, null)`))).ok, true);
  assert.equal((await one(as(ANA, `select public.approve_share('credential', '${CID}', 'V6', null, null, null)`))).reason, "too many");
  assert.equal((await one(anon(`select public.share_trust('credential', '${CID}')`))).length, 5);
  assert.equal((await one(as(ANA, `select public.approve_share('elsewhere', '${CID}', 'V', null, null, null)`))).reason, "bad request");
});
