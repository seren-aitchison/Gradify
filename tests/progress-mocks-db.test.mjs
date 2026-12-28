// Parent revision sharing and mock events (supabase/migrations/20270104090000_progress_and_mocks.sql) against real
// PostgreSQL: a parent sees a summary only with the learner's code, and a cohort average needs ten entrants.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const uid = (n) => `00000000-0000-4000-8000-0000000001${String(n).padStart(2, "0")}`;

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20270104090000_progress_and_mocks.sql", import.meta.url), "utf8")), []);
});

test("sharing with a parent, and a mock event", async () => {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  for (let n = 1; n <= 10; n++) await d.sql(`insert into auth.users (id, email) values ('${uid(n)}', 'u${n}@x')`);
  const run = async (role, who, sql) => {
    try { return Object.values((await d.sql(`set role ${role}; set request.jwt.claim.sub = '${who}'; ${sql};`))[0])[0]; }
    finally { await d.sql("reset role; reset request.jwt.claim.sub;"); }
  };
  const as = (n, sql) => run("authenticated", uid(n), sql), anon = (sql) => run("anon", "", sql);

  await d.sql(`insert into public.activity (user_id, kind, xp) values ('${uid(1)}', 'review', 10)`);
  const { code } = await as(1, `select public.progress_share('code')`);
  const { token } = await anon(`select public.progress_view('', '${code.toLowerCase()}')`);
  assert.equal((await anon(`select public.progress_view('', '${code}')`)).reason, "code", "a code works once");
  const seen = await anon(`select public.progress_view('${token}')`);
  assert.equal(seen.days.length, 1); assert.equal(seen.days[0].xp, 10);
  assert.equal((await as(1, `select public.progress_share('status')`)).following, true);
  await as(1, `select public.progress_share('stop')`);
  assert.equal((await anon(`select public.progress_view('${token}')`)).reason, "missing");
  await assert.rejects(anon(`select * from public.progress_shares`), /permission denied/);
  await assert.rejects(anon(`select public.progress_share('code')`), /permission denied/);

  await d.sql(`insert into public.mock_events (course, exam_id, title, opens, closes) values ('maths', 'm1', 'Spring mock', now() - interval '1 hour', now() + interval '1 hour')`);
  const [ev] = await as(1, `select public.mock_list('maths')`);
  assert.equal(ev.open, true); assert.equal(ev.sat, false);
  const sit = (n, s) => as(n, `select public.mock_submit('${ev.id}', ${s}, '[{"label":"Algebra","pct":${s}}]'::jsonb)`);
  for (let n = 1; n <= 9; n++) await sit(n, 0.5);
  await sit(1, 1);   // a second go doesn't count
  assert.equal((await as(1, `select public.mock_report('${ev.id}')`)).reason, "open");
  await d.sql(`update public.mock_events set opens = now() - interval '2 hours', closes = now() - interval '1 minute'`);
  assert.equal((await as(1, `select public.mock_report('${ev.id}')`)).average, null, "nine is too few to average");
  await d.sql(`insert into public.mock_results (event_id, user_id, score) values ('${ev.id}', '${uid(10)}', 1)`);
  const rep = await as(1, `select public.mock_report('${ev.id}')`);
  assert.equal(rep.score, 0.5); assert.equal(rep.average, 0.55); assert.equal(rep.entrants, 10);
  assert.equal((await sit(2, 0.9)).reason, "closed");
  await d.close();
});
