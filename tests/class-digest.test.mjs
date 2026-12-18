// The teacher's daily phone notification: pure rules (supabase/functions/_shared/class-digest.js) and the database counts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { classDigest } from "../supabase/functions/_shared/class-digest.js";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const WED = "2027-01-06", SAT = "2027-01-09", D = { marking: 2, questions: 1, due: 0 };

test("one plain notification, only when something is waiting, at a sensible time", () => {
  const n = classDigest(D, { day: WED, minute: 9 * 60 }); assert.equal(n.kind, "classes"); assert.equal(n.body, "2 written answers to mark, 1 question from students"); assert.equal(n.url, "app.html#/classes");
  assert.equal(classDigest({ marking: 0, questions: 0, due: 0 }, { day: WED, minute: 9 * 60 }), null, "nothing waiting, nothing sent");
  assert.equal(classDigest(null, { day: WED, minute: 9 * 60 }), null);
  assert.equal(classDigest(D, { day: SAT, minute: 9 * 60 }), null, "not at weekends");
  assert.equal(classDigest(D, { day: WED, minute: 6 * 60 + 59 }), null); assert.equal(classDigest(D, { day: WED, minute: 19 * 60 }), null);
  assert.equal(classDigest(D, { day: WED, minute: 9 * 60, alreadySent: true }), null);
  assert.equal(classDigest(D, { day: WED, minute: 9 * 60, prefs: { kinds: { classes: false } } }), null, "switched off");
  assert.equal(classDigest(D, { day: WED, minute: 9 * 60, prefs: { restDay: WED } }), null); assert.equal(classDigest(D, { day: WED, minute: 9 * 60, prefs: { quietDay: WED } }), null);
  assert.doesNotMatch(JSON.stringify(classDigest({ marking: 1, questions: 1, due: 3 }, { day: WED, minute: 600 })), /streak|behind|overdue|don't forget/i);
});

test("the database counts match, for one named teacher, and only the service role may ask", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231410000_class_digest.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  const T = "00000000-0000-4000-8000-000000000f11";
  await d.sql(`insert into auth.users (id, email) values ('${T}', 't@x.org')`);
  const one = async (p) => Object.values((await p)[0])[0];
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  const c = await one(as(T, `select public.class_create('9A')`)), ada = await one(anon(`select public.class_join('${c.code}', 'Ada')`));
  const w = (await one(as(T, `select public.class_assign_written('${c.id}', 'Osmosis', 'Explain osmosis.', 'one mark per point', 3, null)`))).id;
  await anon(`select public.class_submit_written('${ada.token}', '${w}', 'water moves')`);
  assert.deepEqual(await one(d.sql(`select public.class_digest_for('${T}')`)), { marking: 1, questions: 0, due: 0 });
  assert.equal((await one(as(T, `select public.class_reminders()`))).length, 1, "agrees with what the teacher sees on screen");
  await assert.rejects(as(T, `select public.class_digest_for('${T}')`), /permission denied/, "a teacher cannot ask for anyone's counts");
  await d.close?.();
});
