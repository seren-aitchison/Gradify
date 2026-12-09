// Practical-skill checks (supabase/migrations/20261225120000_skill_checks.sql) against real PostgreSQL: a learner
// asks, a named checker who isn't the learner confirms each item once, and neither sees the other's account.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";
import { skillGrade } from "../kit/wallet/skill.js";

const ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2";
const FILE = "20261225120000_skill_checks.sql";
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
  const one = async (p) => Object.values((await p)[0])[0];
  return { d, as, anon, one };
}
const ITEMS = `'["Cuts the tile to size", "Sets it level", "Grouts and cleans it"]'::jsonb`;

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await readFile(new URL(`../supabase/migrations/${FILE}`, import.meta.url), "utf8")), []);
});

test("ask, check by a named peer, and the learner sees only the name and role", async () => {
  const { as, anon, one } = await db();
  await assert.rejects(as(ANA, "select * from public.skill_checks")); await assert.rejects(anon("select * from public.skill_checks"));
  await assert.rejects(anon(`select public.skill_check_ask('Tiling', ${ITEMS}, 'in_person', null, null)`));
  assert.equal((await one(as(ANA, `select public.skill_check_ask('Tiling', '["one", "two"]'::jsonb, 'in_person', null, null)`))).reason, "items");
  assert.equal((await one(as(ANA, `select public.skill_check_ask('Tiling', ${ITEMS}, 'video', null, null)`))).reason, "link", "a video needs a link");
  assert.equal((await one(as(ANA, `select public.skill_check_ask('Tiling', ${ITEMS}, 'video', 'javascript:alert(1)', null)`))).reason, "link");
  const a = await one(as(ANA, `select public.skill_check_ask('Tiling a splashback', ${ITEMS}, 'video', 'https://example.com/v', null)`));
  assert.equal(a.ok, true);
  await assert.rejects(anon(`select public.skill_check_view('${a.token}')`), "a checker signs in");
  const v = await one(as(BEN, `select public.skill_check_view('${a.token}')`));
  assert.equal(v.title, "Tiling a splashback"); assert.equal(v.mine, false); assert.ok(!JSON.stringify(v).includes(ANA), "the checker never sees the learner's account");
  assert.equal((await one(as(ANA, `select public.skill_check_confirm('${a.token}', 'Ana', 'peer', '[true, true, true]'::jsonb)`))).reason, "own", "no checking your own");
  assert.equal((await one(as(BEN, `select public.skill_check_confirm('${a.token}', 'B', 'peer', '[true, true, true]'::jsonb)`))).reason, "name");
  assert.equal((await one(as(BEN, `select public.skill_check_confirm('${a.token}', 'Ben Ola', 'peer', '[true, true]'::jsonb)`))).reason, "items");
  assert.equal((await one(as(BEN, `select public.skill_check_confirm('${a.token}', 'Ben Ola', 'friend', '[true, true, true]'::jsonb)`))).reason, "role");
  assert.equal((await one(as(BEN, `select public.skill_check_confirm('${a.token}', 'Ben Ola', 'peer', '[true, true, true]'::jsonb)`))).all, true);
  assert.equal((await one(as(BEN, `select public.skill_check_confirm('${a.token}', 'Ben Ola', 'peer', '[true, true, true]'::jsonb)`))).reason, "done", "once only");
  const mine = await one(as(ANA, "select public.skill_checks_mine()"));
  assert.equal(mine.length, 1); assert.equal(mine[0].token, null, "a used link is gone");
  assert.deepEqual({ name: mine[0].check.name, role: mine[0].check.role }, { name: "Ben Ola", role: "peer" });
  assert.ok(!JSON.stringify(mine).includes(BEN), "the learner never sees the checker's account");
  assert.equal(skillGrade(mine[0]), "project", "the server's record grades as a project");
  assert.deepEqual(await one(as(BEN, "select public.skill_checks_mine()")), [], "the checker's list is their own");
  assert.equal(await one(as(BEN, `select public.skill_check_remove('${mine[0].id}')`)), false);
  assert.equal(await one(as(ANA, `select public.skill_check_remove('${mine[0].id}')`)), true);
});

test("a partly confirmed check stays self-reported, and an expired link opens nothing", async () => {
  const { d, as, one } = await db();
  const a = await one(as(ANA, `select public.skill_check_ask('First aid: recovery position', ${ITEMS}, 'in_person', 'https://ignored.example', null)`));
  await one(as(BEN, `select public.skill_check_confirm('${a.token}', 'Sam Assessor', 'assessor', '[true, false, true]'::jsonb)`));
  const [m] = await one(as(ANA, "select public.skill_checks_mine()"));
  assert.equal(m.link, null, "in person keeps no link"); assert.equal(skillGrade(m), "self");
  const b = await one(as(ANA, `select public.skill_check_ask('Bleeding a radiator', ${ITEMS}, 'in_person', null, null)`));
  await d.sql(`update public.skill_checks set expires_at = now() - interval '1 minute' where token = '${b.token}'`);
  assert.equal((await one(as(BEN, `select public.skill_check_view('${b.token}')`))).reason, "expired");
});
