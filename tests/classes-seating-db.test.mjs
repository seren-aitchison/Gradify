// Seating plans (supabase/migrations/20261231310000_seating_plans.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const TEA = "00000000-0000-4000-8000-0000000000d1", TA = "00000000-0000-4000-8000-0000000000d2", OTH = "00000000-0000-4000-8000-0000000000d3";
const one = async (p) => Object.values((await p)[0])[0];

test("seating plans: several per class, validated seats, pins and notes kept, assistants read only", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231310000_seating_plans.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${TEA}', 't@x'), ('${TA}', 'a@x'), ('${OTH}', 'o@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  const made = await one(as(TEA, `select public.class_create('Y8')`)), other = await one(as(OTH, `select public.class_create('Other')`));
  await anon(`select public.class_join('${made.code}', 'Ada')`); await anon(`select public.class_join('${made.code}', 'Bo')`); await anon(`select public.class_join('${other.code}', 'Zed')`);
  const ids = Object.fromEntries((await one(as(TEA, `select public.class_dashboard('${made.id}')`))).students.map((s) => [s.nick, s.id]));
  const zed = (await one(as(OTH, `select public.class_dashboard('${other.id}')`))).students[0].id;
  const save = (uid, plan, name, cols, rows, layout, ts, blocked, seats) => one(as(uid, `select public.class_seating_save('${made.id}', ${plan ? `'${plan}'` : "null"}, '${name}', ${cols}, ${rows}, '${layout}', ${ts}, '${JSON.stringify(blocked)}'::jsonb, '${JSON.stringify(seats)}'::jsonb)`));

  const a = await save(TEA, null, "Start of term", 8, 5, "pairs", 4, [[0, 4]], [{ id: ids.Ada, x: 0, y: 0, pin: true }, { id: ids.Bo, x: 1, y: 0 }]);
  assert.equal(a.ok, true);
  const b = await save(TEA, null, "Exam hall", 12, 8, "rows", 4, [], []); assert.equal(b.ok, true);
  const list = await one(as(TEA, `select public.class_seating_list('${made.id}')`));
  assert.equal(list.plans.length, 2); assert.deepEqual(list.plans.find((p) => p.name === "Start of term").seats[0], { id: ids.Ada, x: 0, y: 0, pin: true }, "the pin is kept");
  assert.equal(list.plans.find((p) => p.name === "Start of term").layout, "pairs"); assert.deepEqual(list.plans.find((p) => p.name === "Start of term").blocked, [[0, 4]]);

  // bad plans change nothing
  assert.equal((await save(TEA, a.id, "x", 8, 5, "rows", 4, [], [{ id: ids.Ada, x: 99, y: 0 }])).reason, "seats", "off the grid");
  assert.equal((await save(TEA, a.id, "x", 8, 5, "rows", 4, [], [{ id: ids.Ada, x: 0, y: 0 }, { id: ids.Bo, x: 0, y: 0 }])).reason, "seats", "two on one desk");
  assert.equal((await save(TEA, a.id, "x", 8, 5, "rows", 4, [], [{ id: ids.Ada, x: 0, y: 0 }, { id: ids.Ada, x: 1, y: 0 }])).reason, "seats", "one student twice");
  assert.equal((await save(TEA, a.id, "x", 8, 5, "rows", 4, [], [{ id: zed, x: 0, y: 0 }])).reason, "seats", "a student from another class");
  assert.equal((await save(TEA, a.id, "x", 40, 5, "rows", 4, [], [])).reason, "room"); assert.equal((await save(TEA, a.id, "x", 8, 5, "circle", 4, [], [])).reason, "room"); assert.equal((await save(TEA, a.id, " ", 8, 5, "rows", 4, [], [])).reason, "name");
  assert.equal((await one(as(TEA, `select public.class_seating_list('${made.id}')`))).plans.find((p) => p.id === a.id).seats.length, 2, "still as it was");

  // update in place; strangers and assistants can't change anything, but an assistant can read
  assert.equal((await save(TEA, a.id, "Renamed", 8, 5, "tables", 6, [], [{ id: ids.Bo, x: 2, y: 1 }])).ok, true);
  assert.equal((await save(OTH, a.id, "Hacked", 8, 5, "rows", 4, [], [])).ok, false);
  const inv = await one(as(TEA, `select public.class_invite_assistant('${made.id}')`)); await as(TA, `select public.class_join_staff('${inv.code}')`);
  assert.equal((await save(TA, a.id, "Hacked", 8, 5, "rows", 4, [], [])).ok, false);
  assert.equal((await one(as(TA, `select public.class_seating_list('${made.id}')`))).plans.length, 2); assert.equal((await one(as(OTH, `select public.class_seating_list('${made.id}')`))).ok, false);

  // notes: owner only, trimmed, shown with the students, private to staff
  assert.equal((await one(as(TEA, `select public.class_seat_note('${ids.Ada}', ' needs the front <b>row</b> ')`))).ok, true);
  assert.equal((await one(as(TA, `select public.class_seat_note('${ids.Ada}', 'x')`))).ok, false); assert.equal((await one(as(OTH, `select public.class_seat_note('${ids.Ada}', 'x')`))).ok, false);
  assert.equal((await one(as(TEA, `select public.class_seating_list('${made.id}')`))).students.find((s) => s.nick === "Ada").note, "needs the front brow/b");
  const joined = await one(anon(`select public.class_mine('nope')`)); assert.equal(joined.ok, false);

  // ten at most, delete is owner only, and a class's plans go with it
  for (let i = 0; i < 8; i++) assert.equal((await save(TEA, null, `P${i}`, 4, 3, "rows", 4, [], [])).ok, true);
  assert.equal((await save(TEA, null, "eleventh", 4, 3, "rows", 4, [], [])).reason, "limit");
  assert.equal((await one(as(OTH, `select public.class_seating_delete('${b.id}')`))).ok, false); assert.equal((await one(as(TEA, `select public.class_seating_delete('${b.id}')`))).ok, true);
  await d.close();
});
