// The evidence ledger and Proof links (supabase/migrations/20261215120000_evidence_and_proof.sql) against real
// PostgreSQL: rows stay private and append-only, back-fill runs once per source row, and a Proof link shows only what
// the holder chose, expires, and can be revoked.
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

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261215120000_evidence_and_proof.sql", import.meta.url), "utf8")), []);
});

test("evidence rows: card, grade and metrics; private, append-only; old events still allowed", async () => {
  const { as } = await db();
  await as(ANA, `insert into public.learning_events (event, card, grade, metrics) values ('drill_completed', 'learn', 'assessment', '{"accuracy":0.9,"items":12}')`);
  await as(ANA, `insert into public.learning_events (event) values ('card_answered')`);
  const rows = await as(ANA, "select event, card, grade, visibility from public.learning_events order by event");
  assert.deepEqual(rows.at(-1), { event: "drill_completed", card: "learn", grade: "assessment", visibility: "private" });
  await assert.rejects(as(ANA, `insert into public.learning_events (event, grade) values ('drill_completed', 'expert')`), "only the four grades");
  await assert.rejects(as(ANA, `insert into public.learning_events (event, visibility) values ('drill_completed', 'public')`), "sharing never changes a row");
  await assert.rejects(as(ANA, `update public.learning_events set grade = 'partner'`), "append-only");
  assert.equal((await as(BEN, "select count(*)::int as n from public.learning_events"))[0].n, 0, "nobody else's rows");
});

test("back-fill: packs and review sessions become evidence once", async () => {
  const { d, as } = await db();
  const [doc] = await d.sql(`insert into public.documents (user_id, title) values ('${ANA}', 'Cell biology') returning id`);
  await d.sql(`insert into public.cards (user_id, document_id, front, back) values ('${ANA}', '${doc.id}', 'q', 'a'), ('${ANA}', '${doc.id}', 'q2', 'a2')`);
  await d.sql(`insert into public.activity (user_id, kind, detail) values ('${ANA}', 'session', '{"cards":10,"again":2,"practice":false,"topic":"Cells"}'), ('${ANA}', 'session', '{"cards":5,"again":0,"practice":true}'), ('${ANA}', 'review', '{}')`);
  assert.equal(await one(as(ANA, "select public.backfill_evidence()")), 2, "one pack, one real session (practice and other kinds skipped)");
  assert.equal(await one(as(ANA, "select public.backfill_evidence()")), 0, "idempotent");
  const rows = await as(ANA, "select event, grade, metrics from public.learning_events order by event");
  assert.deepEqual(rows.map((r) => [r.event, r.grade]), [["drill_completed", "self"], ["pack_completed", "self"]], "flashcard reviews are self-rated (20261217120000_credentials.sql)");
  assert.equal(Number(rows[0].metrics.accuracy), 0.8);
  assert.equal(Number(rows[1].metrics.items), 2);
  assert.equal(await one(as(BEN, "select public.backfill_evidence()")), 0, "only your own");
  assert.equal(await one(d.sql("select public.backfill_evidence()")), 0, "signed out does nothing");
});

test("Proof links: the chosen fields only, readable with no login, expire, revocable, owner-only", async () => {
  const { d, as, anon } = await db();
  const made = await one(as(ANA, `select public.create_proof('My biology', '["profile","growth"]', '{"profile":"12 checked packs"}', 30)`));
  assert.equal(made.ok, true);
  const view = await one(anon(`select public.proof_view('${made.token}')`));
  assert.equal(view.ok, true);
  assert.deepEqual(view.fields, ["profile", "growth"]);
  assert.deepEqual(view.snapshot, { profile: "12 checked packs" });
  assert.equal(view.user_id, undefined, "never who it belongs to");
  assert.equal((await one(anon("select public.proof_view('nope')"))).reason, "missing");
  await assert.rejects(anon("select * from public.proof_links"), "the table isn't readable without the token function");
  await assert.rejects(as(ANA, `insert into public.proof_links (expires_at, title, fields, snapshot) values (now(), 't', '{a}', '{}')`), "made only through create_proof");
  assert.equal((await as(BEN, "select count(*)::int as n from public.proof_links"))[0].n, 0);
  assert.equal(await one(as(BEN, `select public.revoke_proof('${made.token}')`)), false, "only the holder revokes");
  assert.equal(await one(as(ANA, `select public.revoke_proof('${made.token}')`)), true);
  assert.equal((await one(anon(`select public.proof_view('${made.token}')`))).reason, "revoked");
  const later = await one(as(ANA, `select public.create_proof('', '["profile"]', '{}', 999)`));
  const days = await one(d.sql(`select round(extract(epoch from expires_at - created_at) / 86400) from public.proof_links where token = '${later.token}'`));
  assert.equal(Number(days), 90, "at most 90 days");
  await d.sql(`update public.proof_links set expires_at = now() - interval '1 minute' where token = '${later.token}'`);
  assert.equal((await one(anon(`select public.proof_view('${later.token}')`))).reason, "expired");
  assert.equal((await one(anon(`select public.create_proof('x', '["a"]', '{}', 3)`).catch(() => [{ r: { reason: "refused" } }]))).ok ?? false, false, "no links without an account");
});

test("every event an earlier migration allowed is still allowed", async () => {
  const { as } = await db();
  for (const e of ["explanation_shown", "explanation_outcome", "notification_opened", "card_answered"]) await as(ANA, `insert into public.learning_events (event) values ('${e}')`);
});
