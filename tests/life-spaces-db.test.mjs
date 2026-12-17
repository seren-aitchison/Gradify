// Gradify Life's shared spaces (supabase/migrations/20261130130000_life_spaces.sql), against a real PostgreSQL with
// Supabase's default privileges: members share a list, joining needs the invite code, outsiders can't see a space
// exists, and only the owner can remove people or delete it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";

const ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2", CAT = "00000000-0000-4000-8000-0000000000c3";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${ANA}', 'a@x'), ('${BEN}', 'b@x'), ('${CAT}', 'c@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  return { d, as, anon };
}
const count = async (as, uid, table) => (await as(uid, `select count(*)::int as n from public.${table}`))[0].n;

test("a household shares a list: the owner makes a space, others join with its code, and everyone sees the items", async (t) => {
  const { d, as } = await db();
  t.after(() => d.close());
  const [sp] = await as(ANA, `insert into public.life_spaces (name) values ('Flat 4') returning id, invite`);
  assert.equal(await count(as, ANA, "life_space_members"), 1, "the owner is the first member");
  assert.equal(await count(as, BEN, "life_spaces"), 0, "a space is invisible until you join it");
  await assert.rejects(as(BEN, `select public.join_life_space('wrong-code')`), /no space/);
  await as(BEN, `select public.join_life_space('${sp.invite}')`);
  await as(BEN, `insert into public.life_space_items (space_id, id, value) values ('${sp.id}', 'milk', '{"title":"Milk"}')`);
  const [it] = await as(ANA, `select value->>'title' as t, updated_by from public.life_space_items`);
  assert.equal(it.t, "Milk"); assert.equal(it.updated_by, BEN, "the server stamps who changed it");
  await as(ANA, `update public.life_space_items set value = '{"title":"Milk","done":true}' where id = 'milk'`);
  assert.equal((await as(BEN, `select value->>'done' as d from public.life_space_items`))[0].d, "true");
  assert.equal(await count(as, CAT, "life_space_items"), 0, "nobody outside the space sees its items");
  await assert.rejects(as(CAT, `insert into public.life_space_items (space_id, id, value) values ('${sp.id}', 'x', '{}')`), /row-level security/);
});

test("only the owner removes people or deletes the space; anyone can leave; joining is only with the code", async (t) => {
  const { d, as, anon } = await db();
  t.after(() => d.close());
  const [sp] = await as(ANA, `insert into public.life_spaces (name) values ('Home') returning id, invite`);
  await as(BEN, `select public.join_life_space('${sp.invite}')`);
  await as(CAT, `select public.join_life_space('${sp.invite}')`);
  await assert.rejects(as(CAT, `insert into public.life_space_members (space_id, user_id) values ('${sp.id}', '${CAT}')`), /permission denied/);
  await as(BEN, `delete from public.life_space_members where space_id = '${sp.id}' and user_id = '${CAT}'`);   // not the owner: no effect
  assert.equal(await count(as, ANA, "life_space_members"), 3);
  await as(BEN, `update public.life_spaces set name = 'Mine now' where id = '${sp.id}'`);
  assert.equal((await as(ANA, `select name from public.life_spaces`))[0].name, "Home");
  await as(CAT, `delete from public.life_space_members where user_id = '${CAT}'`);                              // leaving
  await as(ANA, `select public.remove_life_member('${sp.id}', '${BEN}')`);                                    // the owner removes (and the code changes)
  assert.equal(await count(as, ANA, "life_space_members"), 1);
  await as(ANA, `delete from public.life_space_members where user_id = '${ANA}'`);                              // the owner can't leave their own space
  assert.equal(await count(as, ANA, "life_space_members"), 1);
  await assert.rejects(anon(`select * from public.life_spaces`), /permission denied/);
  await as(ANA, `delete from public.life_spaces where id = '${sp.id}'`);
  assert.equal(await count(as, ANA, "life_spaces"), 0);
});

test("a shared item is a small record: over 16 KB is refused", async (t) => {
  const { d, as } = await db();
  t.after(() => d.close());
  const [sp] = await as(ANA, `insert into public.life_spaces (name) values ('Big') returning id`);
  await assert.rejects(as(ANA, `insert into public.life_space_items (space_id, id, value) values ('${sp.id}', 'big', jsonb_build_object('t', repeat('x', 17000)))`), /check/);
});

test("deleting a member's account clears their name from shared items, and the items stay", async (t) => {
  const { d, as } = await db();
  t.after(() => d.close());
  const [sp] = await as(ANA, `insert into public.life_spaces (name) values ('Flat') returning id, invite`);
  await as(BEN, `select public.join_life_space('${sp.invite}')`);
  await as(BEN, `insert into public.life_space_items (space_id, id, value) values ('${sp.id}', 'milk', '{"title":"Milk"}')`);
  await d.sql(`delete from auth.users where id = '${BEN}'`);
  const rows = await as(ANA, `select value->>'title' as t, updated_by from public.life_space_items`);
  assert.deepEqual(rows.map((r) => [r.t, r.updated_by]), [["Milk", null]]);
});

test("the owner removes someone and the code changes in one step; a member of a full space can still get back in; items must have a title", async (t) => {
  const { d, as } = await db();
  t.after(() => d.close());
  const [sp] = await as(ANA, `insert into public.life_spaces (name) values ('Home') returning id, invite`);
  await as(BEN, `select public.join_life_space('${sp.invite}')`);
  await assert.rejects(as(BEN, `select public.remove_life_member('${sp.id}', '${ANA}')`), /only the owner/);
  await as(ANA, `select public.remove_life_member('${sp.id}', '${BEN}')`);
  await assert.rejects(as(BEN, `select public.join_life_space('${sp.invite}')`), /no space/, "the old code stopped working with the removal");
  const [{ invite }] = await as(ANA, `select invite from public.life_spaces`);
  await as(BEN, `select public.join_life_space('${invite}')`);
  assert.equal((await as(BEN, `select public.join_life_space('${invite}') as s`))[0].s, sp.id, "joining again just opens it");
  await assert.rejects(as(ANA, `insert into public.life_space_items (space_id, id, value) values ('${sp.id}', 'n', 'null')`), /check/);
  await assert.rejects(as(ANA, `insert into public.life_space_items (space_id, id, value) values ('${sp.id}', 'n', '{"title":""}')`), /check/);
  await assert.rejects(as(ANA, `insert into public.life_space_items (space_id, id, value) values ('${sp.id}', 'n', '{}')`), /check/, "an object with no title");
  await as(ANA, `insert into public.life_space_items (space_id, id, value) values ('${sp.id}', 'ok', '{"title":"Milk"}')`);
  await as(BEN, `delete from public.life_space_members where user_id = '${ANA}'`); // not the owner's to delete: no effect
  assert.equal((await as(ANA, `select count(*)::int as n from public.life_space_members where user_id = '${ANA}'`))[0].n, 1);
});

test("a space holds 12 people: a member of a full space can open it again, a 13th person can't join", async (t) => {
  const { d, as } = await db();
  t.after(() => d.close());
  const extra = Array.from({ length: 10 }, (_, i) => `00000000-0000-4000-8000-0000000001${String(i).padStart(2, "0")}`);
  await d.sql(`insert into auth.users (id, email) values ${extra.map((u, i) => `('${u}', 'm${i}@x')`).join(", ")}`);
  const [sp] = await as(ANA, `insert into public.life_spaces (name) values ('Big house') returning id, invite`);
  await as(BEN, `select public.join_life_space('${sp.invite}')`);
  for (const u of extra) await as(u, `select public.join_life_space('${sp.invite}')`);
  assert.equal(await count(as, ANA, "life_space_members"), 12);
  assert.equal((await as(BEN, `select public.join_life_space('${sp.invite}') as s`))[0].s, sp.id, "already in: opens it");
  await assert.rejects(as(CAT, `select public.join_life_space('${sp.invite}')`), /that space is full/);
  assert.equal(await count(as, ANA, "life_space_members"), 12);
});
