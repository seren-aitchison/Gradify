// Daily limits for transcribing recordings (supabase/migrations/20261231140000_transcribe.sql) against real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const A = "00000000-0000-4000-8000-0000000000d1", B = "00000000-0000-4000-8000-0000000000d2";
test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231140000_transcribe.sql", import.meta.url), "utf8")), []);
});
test("a learner gets 30 minutes a day; a failed one is given back; signed-out and silly lengths are refused; no direct access", async () => {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role; alter default privileges in schema public grant all on tables to anon, authenticated, service_role; alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${A}', 'a@x'), ('${B}', 'b@x');
    insert into public.ai_consents (user_id, version) values ('${A}', 1), ('${B}', 1);
    insert into public.subscriptions (user_id, status, plan, current_period_end) values ('${A}', 'active', 'plus', now() + interval '20 days'), ('${B}', 'active', 'plus', now() + interval '20 days');`);
  const svc = async (q) => Object.values((await d.sql(`set role service_role; ${q};`).finally(() => d.sql("reset role;")))[0])[0];
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const take = (uid, s) => svc(`select public.transcribe_take_for('${uid}', ${s})`);
  const back = (uid, s) => svc(`select public.transcribe_give_back_for('${uid}', ${s})`);
  assert.equal((await take(A, 600)).ok, true); assert.equal((await take(A, 600)).ok, true);
  assert.equal((await take(A, 600)).ok, true, "three ten-minute pieces are the 30 minutes");
  const over = await take(A, 60); assert.equal(over.ok, false); assert.equal(over.reason, "daily"); assert.equal(over.left, 0);
  assert.equal((await take(B, 600)).ok, true, "another learner has their own 30 minutes");
  assert.equal(await back(A, 600), true); assert.equal((await take(A, 600)).ok, true, "given back, so it fits again");
  assert.equal((await take(B, 0)).reason, "bad length"); assert.equal((await take(B, 901)).reason, "bad length");
  // learners can't count, give back or read anything themselves (giving back their own seconds would be unlimited use)
  for (const q of ["select public.transcribe_take(60)", "select public.transcribe_give_back(600)", `select public.transcribe_take_for('${A}', 60)`,
    `select public.transcribe_give_back_for('${A}', 600)`, "select * from public.transcribe_usage"]) await assert.rejects(as(A, q), q);
  await assert.rejects(d.sql(`set role anon; select public.transcribe_take(60)`).finally(() => d.sql("reset role;")));
  await d.close();
});
