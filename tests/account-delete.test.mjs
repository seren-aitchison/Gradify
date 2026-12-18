// Account deletion (App Store 5.1.1(v)): cancel billing first, then delete the user; refuse without confirmation or sign-in.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { deleteAccount } from "../supabase/functions/_shared/account.js";

const deps = (o = {}) => { const calls = []; return { calls, subscriptionOf: async () => o.sub ?? null, cancelSubscription: async (id) => { calls.push(["cancel", id]); if (o.cancelErr) throw o.cancelErr; }, deleteUser: async (id) => { calls.push(["delete", id]); if (o.deleteErr) throw o.deleteErr; } }; };

test("needs a signed-in user and the typed confirmation, and deletes nothing otherwise", async () => {
  for (const [u, b, s] of [[null, { confirm: "DELETE" }, 401], [{ id: "u1" }, {}, 400], [{ id: "u1" }, { confirm: "delete" }, 400], [{ id: "u1" }, undefined, 400]]) { const d = deps(); const r = await deleteAccount(u, b, d); assert.equal(r.status, s); assert.deepEqual(d.calls, []); }
});
test("a learner with no subscription: the user is deleted", async () => {
  const d = deps(); const r = await deleteAccount({ id: "u1" }, { confirm: "DELETE" }, d); assert.equal(r.status, 200); assert.deepEqual(d.calls, [["delete", "u1"]]);
});
test("an active subscription is cancelled first, then the user deleted", async () => {
  const d = deps({ sub: { stripe_subscription_id: "sub_1", status: "active" } }); const r = await deleteAccount({ id: "u1" }, { confirm: "DELETE" }, d);
  assert.equal(r.status, 200); assert.deepEqual(d.calls, [["cancel", "sub_1"], ["delete", "u1"]]);
});
test("an ended subscription isn't cancelled again; one Stripe no longer knows doesn't block deletion", async () => {
  let d = deps({ sub: { stripe_subscription_id: "sub_1", status: "canceled" } }); await deleteAccount({ id: "u1" }, { confirm: "DELETE" }, d); assert.deepEqual(d.calls, [["delete", "u1"]]);
  d = deps({ sub: { stripe_subscription_id: "sub_1", status: "active" }, cancelErr: Object.assign(new Error("No such subscription"), { status: 404 }) }); assert.equal((await deleteAccount({ id: "u1" }, { confirm: "DELETE" }, d)).status, 200);
});
test("if Stripe can't be reached, nothing is deleted; if deletion fails, the learner is told", async () => {
  let d = deps({ sub: { stripe_subscription_id: "sub_1", status: "active" }, cancelErr: Object.assign(new Error("down"), { status: 500 }) });
  const r = await deleteAccount({ id: "u1" }, { confirm: "DELETE" }, d); assert.equal(r.status, 502); assert.deepEqual(d.calls, [["cancel", "sub_1"]]);
  assert.equal((await deleteAccount({ id: "u1" }, { confirm: "DELETE" }, deps({ deleteErr: new Error("x") }))).status, 500);
});
test("the Account page offers it only when signed in, and every learner table is removed with the user", () => {
  assert.match(readFileSync(new URL("../kit/app/main.js", import.meta.url), "utf8"), /\$\{user \? `<button[^`]*id="delete-account"/);
  const sql = ["supabase/migrations"].flatMap((d) => readFileSync(new URL(`../${d}/20261028120000_gradify_core.sql`, import.meta.url), "utf8")).join("");
  assert.match(sql, /references auth\.users \(id\) on delete cascade/);
});

test("if the subscription can't be looked up, nothing is deleted", async () => {
  const d = deps(); d.subscriptionOf = async () => { throw new Error("rls"); };
  const r = await deleteAccount({ id: "u1" }, { confirm: "DELETE" }, d); assert.equal(r.status, 502); assert.deepEqual(d.calls, []);
});
test("the function holds no elevated key, and the database function deletes only the caller", async () => {
  const src = readFileSync(new URL("../supabase/functions/delete-account/index.ts", import.meta.url), "utf8");
  assert.doesNotMatch(src, /SERVICE_ROLE|auth\.admin/); assert.match(src, /delete_my_account/);
  const { readdir, readFile } = await import("node:fs/promises"), { tempDb } = await import("../scripts/pg-rehearsal.mjs");
  const A = "00000000-0000-4000-8000-0000000000d1", B = "00000000-0000-4000-8000-0000000000d2", one = async (p) => Object.values((await p)[0])[0];
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role; alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${A}', 'a@x'), ('${B}', 'b@x')`);
  await d.sql(`set role authenticated; set request.jwt.claim.sub = '${A}'; select public.register_device('${"a".repeat(40)}', 'ios'); reset role; reset request.jwt.claim.sub;`);
  const call = (uid) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; select public.delete_my_account();`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  assert.equal((await one(call(A))).ok, true);
  const left = async (t, col, id) => Number(await one(d.sql(`select count(*) from ${t} where ${col} = '${id}'`)));
  assert.equal(await left("auth.users", "id", A), 0, "A is gone"); assert.equal(await left("auth.users", "id", B), 1, "B is untouched");
  assert.equal(await left("public.device_tokens", "user_id", A), 0, "A's data went with them");
  await assert.rejects(d.sql(`set role anon; select public.delete_my_account();`), "signed-out callers can't");
  await d.close();
});
