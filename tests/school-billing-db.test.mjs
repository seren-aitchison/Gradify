// Manual school invoicing (supabase/migrations/20261231380000_school_billing.sql) on real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const AD = "00000000-0000-4000-8000-000000000c01", BILL = "00000000-0000-4000-8000-000000000c02", OUT = "00000000-0000-4000-8000-000000000c03";
const one = async (p) => Object.values((await p)[0])[0];

test("seats are requested, invoiced by hand and activated when marked paid", async () => {
  assert.deepEqual(destructive(await readFile(new URL("../supabase/migrations/20261231380000_school_billing.sql", import.meta.url), "utf8")), []);
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  const users = [AD, BILL, OUT]; await d.sql(`insert into auth.users (id, email) values ${users.map((u, i) => `('${u}', 'u${i}@x.org')`).join(", ")}; insert into public.billing_admins (user_id) values ('${BILL}')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const mk = (n) => { const id = `00000000-0000-4000-8000-0000000d${String(n).padStart(4, "0")}`; return d.sql(`insert into auth.users (id, email) values ('${id}', 't${n}@x.org')`).then(() => id); };

  const s = await one(as(AD, `select public.school_create('Oakfield School')`));
  // free tier: five people
  const joiners = []; for (let n = 1; n <= 5; n++) joiners.push(await mk(n));
  const codes = []; for (let n = 0; n < 5; n++) codes.push(await one(as(AD, `select public.school_invite('${s.id}', 'teacher')`)));
  for (const [n, u] of joiners.slice(0, 4).entries()) { const i = codes[n]; assert.equal((await one(as(u, `select public.school_join('${i.code}')`))).ok, true); }
  const i5 = codes[4]; assert.equal((await one(as(AD, `select public.school_licence('${s.id}')`))).cap, 5);
  assert.equal((await one(as(joiners[4], `select public.school_join('${i5.code}')`))).reason, "seats");
  assert.equal((await one(as(AD, `select public.school_invite('${s.id}', 'teacher')`))).reason, "seats");

  // request: admins only, details checked, billing details never reach other schools
  const req = (u, extra = "") => as(u, `select public.school_order_request('${s.id}', 20, 12, 'PO-123', 'Oakfield Finance', '1 High St, Leeds', 'accounts@oakfield.org${extra}')`);
  assert.equal((await one(as(OUT, `select public.school_order_request('${s.id}', 20, 12, null, 'x', 'y', 'z')`))).ok, false);
  assert.equal((await one(as(AD, `select public.school_order_request('${s.id}', 20, 12, null, 'Oakfield', '1 High St', 'not-an-email')`))).reason, "details");
  assert.equal((await one(as(AD, `select public.school_order_request('${s.id}', 0, 12, null, 'Oakfield', '1 High St', 'a@b.org')`))).reason, "range");
  const r = await one(req(AD)); assert.equal(r.ok, true);
  assert.equal((await one(as(joiners[0], `select public.school_orders_list('${s.id}')`))).ok, false, "teachers cannot see orders");
  assert.equal((await one(as(AD, `select public.school_orders_list('${s.id}')`))).items[0].status, "requested");

  // only billing admins issue and mark paid
  assert.equal((await one(as(AD, `select public.billing_issue('${r.id}', 90000, 'Bank transfer to X', 30)`))).ok, false);
  assert.equal((await one(as(BILL, `select public.billing_issue('${r.id}', 90000, '', 30)`))).reason, "range");
  const inv = await one(as(BILL, `select public.billing_issue('${r.id}', 90000, 'Bank transfer to account X, quote the invoice number', 30)`)); assert.match(inv.invoice, /^GR-\d{4}-0001$/);
  assert.equal((await one(as(BILL, `select public.billing_issue('${r.id}', 1, 'again', 30)`))).reason, "status", "only once");
  const mine = (await one(as(AD, `select public.school_orders_list('${s.id}')`))).items[0]; assert.equal(mine.status, "invoiced"); assert.equal(mine.amount, 90000); assert.equal(mine.invoice, inv.invoice);
  assert.equal((await one(as(AD, `select public.billing_mark_paid('${r.id}', null)`))).ok, false, "schools cannot mark themselves paid");
  assert.equal((await one(as(AD, `select public.school_licence('${s.id}')`))).cap, 5, "not active until paid");
  assert.equal((await one(as(BILL, `select public.billing_mark_paid('${r.id}', null)`))).ok, true);
  const lic = await one(as(AD, `select public.school_licence('${s.id}')`)); assert.equal(lic.cap, 20); assert.equal(lic.licensed, true);
  assert.equal((await one(as(joiners[4], `select public.school_join('${i5.code}')`))).ok, true, "the sixth person can now join");
  assert.equal((await one(as(BILL, `select public.billing_orders('paid')`))).items.length, 1);
  assert.equal((await one(as(AD, `select public.billing_orders('')`))).ok, false);

  // cancelling, and a renewal extends from the end of the current licence
  const r2 = await one(req(AD)); assert.equal((await one(as(AD, `select public.school_order_cancel('${r2.id}')`))).ok, true);
  const r3 = await one(req(AD)); await as(BILL, `select public.billing_issue('${r3.id}', 1000, 'Pay by BACS', 14)`);
  const before = (await one(as(AD, `select public.school_licence('${s.id}')`))).until; await as(BILL, `select public.billing_mark_paid('${r3.id}', null)`);
  const after = (await one(as(AD, `select public.school_licence('${s.id}')`))).until; assert.ok(new Date(after) > new Date(before));
  await d.sql(`update public.schools set licence_until = current_date - 1`); assert.equal((await one(as(AD, `select public.school_licence('${s.id}')`))).cap, 5, "back to the free size when it lapses");
  await d.close?.();
});
