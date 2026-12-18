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
test("the function acts as the learner: no service role, and the delete is the caller's own row only", () => {
  const fn = readFileSync(new URL("../supabase/functions/delete-account/index.ts", import.meta.url), "utf8");
  assert.ok(!/SERVICE_ROLE/.test(fn)); assert.match(fn, /auth\.getUser\(\)/); assert.match(fn, /rpc\("delete_my_account"\)/);
  const sql = readFileSync(new URL("../supabase/migrations/20261231220000_delete_my_account.sql", import.meta.url), "utf8");
  assert.match(sql, /security definer set search_path = public/); assert.match(sql, /delete from auth\.users where id = uid/); assert.match(sql, /uid uuid := auth\.uid\(\)/);
  assert.match(sql, /revoke all on function public\.delete_my_account\(\) from public, anon/); assert.match(sql, /grant execute on function public\.delete_my_account\(\) to authenticated/);
});
test("the Account page offers it only when signed in, and every learner table is removed with the user", () => {
  assert.match(readFileSync(new URL("../kit/app/main.js", import.meta.url), "utf8"), /\$\{user \? `<button[^`]*id="delete-account"/);
  const sql = ["supabase/migrations"].flatMap((d) => readFileSync(new URL(`../${d}/20261028120000_gradify_core.sql`, import.meta.url), "utf8")).join("");
  assert.match(sql, /references auth\.users \(id\) on delete cascade/);
});
