// School single sign-on (supabase/migrations/20261231430000_school_sso.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const AD = "00000000-0000-4000-8000-0000000000e1", BILL = "00000000-0000-4000-8000-0000000000e2", T1 = "00000000-0000-4000-8000-0000000000e3", T2 = "00000000-0000-4000-8000-0000000000e4", T3 = "00000000-0000-4000-8000-0000000000e5";
const one = async (p) => Object.values((await p)[0])[0];

test("a school's sign-in domain is set by Gradify, and only a real school sign-in joins by it", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231430000_school_sso.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${AD}', 'ad@x'), ('${BILL}', 'bill@x'), ('${T1}', 't1@oakfield.sch.uk'), ('${T2}', 't2@oakfield.sch.uk'), ('${T3}', 't3@oakfield.sch.uk'); insert into public.billing_admins (user_id) values ('${BILL}')`);
  const claims = (provider, email) => JSON.stringify({ email, app_metadata: { provider } }).replace(/'/g, "''");
  const as = (uid, q, cl = "{}") => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; set request.jwt.claims = '${cl}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub; reset request.jwt.claims;"));

  const school = (await one(as(AD, `select public.school_create('Oakfield School')`))).id;
  const set = (who, dom) => one(as(who, `select public.school_set_sso('${school}', ${dom === null ? "null" : `'${dom}'`})`));
  assert.equal((await set(AD, "oakfield.sch.uk")).reason, "not yours", "a school admin cannot claim a domain");
  assert.equal((await set(BILL, "oakfield.sch.uk")).reason, "licence", "licensed feature");
  await d.sql(`update public.schools set seats = 3, licence_until = current_date + 30 where id = '${school}'`);
  for (const bad of ["gmail.com", "Not A Domain", "x"]) assert.equal((await set(BILL, bad)).ok, false, bad);
  assert.equal((await set(BILL, "OakField.sch.uk")).domain, "oakfield.sch.uk", "lower-cased");
  assert.deepEqual(await one(as(AD, `select public.school_sso_status('${school}')`)), { ok: true, domain: "oakfield.sch.uk", licensed: true });
  assert.equal((await one(as(BILL, `select public.billing_schools()`))).items.find((x) => x.id === school).domain, "oakfield.sch.uk");
  assert.equal((await one(as(AD, `select public.billing_schools()`))).ok, false);
  assert.equal((await one(as(T1, `select public.school_sso_status('${school}')`))).ok, false);

  const join = (uid, provider, email) => one(as(uid, `select public.school_sso_join()`, claims(provider, email)));
  assert.equal((await join(T2, "email", "t2@oakfield.sch.uk")).joined, false, "email-link sign-in never joins by domain");
  assert.equal((await join(T2, "google", "t2@oakfield.sch.uk")).joined, false);
  assert.equal((await join(T1, "sso:abc", "someone@elsewhere.org")).joined, false, "wrong domain");
  assert.equal((await join(T1, "sso:abc", "T1@Oakfield.sch.uk")).joined, true);
  assert.equal((await join(T1, "sso:abc", "t1@oakfield.sch.uk")).joined, false, "already a member");
  assert.equal(await one(d.sql(`select role from public.school_members where school_id = '${school}' and user_id = '${T1}'`)), "teacher");
  assert.equal((await one(as(T3, `select public.school_sso_join()`))).joined, false, "no claims, no join");

  // seats: admin + T1 are in, a cap of 3 leaves one place
  assert.equal((await join(T3, "sso:abc", "t3@oakfield.sch.uk")).joined, true);
  assert.equal((await join(T2, "sso:abc", "t2@oakfield.sch.uk")).reason, "seats");

  // a domain belongs to one school; clearing it stops joining; a lapsed licence stops joining
  const other = (await one(as(BILL, `select public.school_create('Other School')`))).id;
  await d.sql(`update public.schools set licence_until = current_date + 5 where id = '${other}'`);
  assert.equal((await one(as(BILL, `select public.school_set_sso('${other}', 'oakfield.sch.uk')`))).reason, "taken");
  await d.sql(`update public.schools set licence_until = current_date - 1 where id = '${school}'`);
  await d.sql(`delete from public.school_members where user_id = '${T3}'`);
  assert.equal((await join(T3, "sso:abc", "t3@oakfield.sch.uk")).joined, false, "licence lapsed");
  await d.sql(`update public.schools set licence_until = current_date + 5 where id = '${school}'`);
  assert.equal((await set(BILL, null)).domain, null);
  assert.equal((await join(T3, "sso:abc", "t3@oakfield.sch.uk")).joined, false, "domain cleared");
});
