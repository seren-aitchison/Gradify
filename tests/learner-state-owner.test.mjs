// Whose learner record this is (kit/data/learner-state.js bindOwner, attachAccount, signOutState): a second account
// signing in on the same browser never sees or pushes the first one's pins, tabs or history, a record made signed out
// is adopted by the first account to sign in, and sign-out clears the record after a last sync.
import { test } from "node:test";
import assert from "node:assert/strict";

const mem = new Map();
globalThis.localStorage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
const LS = await import("../kit/data/learner-state.js");

// one account's learner_state rows, as the table keeps them (newer change wins)
function account(userId, { rows = [], error = null } = {}) {
  const table = new Map(rows.map((r) => [`${r.kind}|${r.key}`, { ...r, updated_at: new Date(Date.now() - 1000).toISOString() }]));
  const pushed = [];
  const db = {
    from: () => ({
      select: () => { const q = { gt: () => q, order: () => q, limit: () => q, then: (ok) => ok(error ? { data: null, error } : { data: [...table.values()], error: null }) }; return q; },
      upsert: async (list) => {
        if (error) return { error };
        for (const r of list) { pushed.push(r); const k = `${r.kind}|${r.key}`, was = table.get(k); if (!was || r.t > was.t) table.set(k, { ...r, updated_at: new Date().toISOString() }); }
        return { error: null };
      },
    }),
  };
  return { store: { mode: "cloud", db, user: async () => ({ id: userId }) }, table, pushed };
}
const fresh = () => { mem.clear(); LS.reload(); };
const pin = (href) => ({ kind: "pin", key: href, value: { href, title: href }, t: Date.now() - 5000, dev: "elsewhere", del: false });

test("a second account on the same browser doesn't see or push the first account's pins, tabs or history", async () => {
  fresh();
  const a = account("alice");
  await LS.attachAccount(a.store);
  LS.put("pin", "/alice", { href: "/alice", title: "Alice's pin" });
  LS.put("tab", "t1", { id: "t1", href: "/alice-tab", title: "Alice's tab" });
  LS.put("activity", "h1", { id: "h1", act: "viewed", href: "/alice-read", title: "Read" });
  await LS.syncNow();
  assert.ok(a.table.has("pin|/alice"));
  // Alice's session ends without the sign-out button (expired, or another tab), and Bob signs in here
  LS.put("pin", "/alice-late", { href: "/alice-late", title: "Not synced yet" });
  const b = account("bob", { rows: [pin("/bob")] });
  await LS.attachAccount(b.store);
  assert.equal(LS.owner(), "bob");
  assert.deepEqual(LS.list("pin").map((e) => e.key), ["/bob"]);
  assert.equal(LS.list("tab").length, 0);
  assert.equal(LS.list("activity").length, 0);
  // the older keys other code reads show Bob's record too
  assert.deepEqual(JSON.parse(mem.get("gradify.pins")).map((p) => p.href), ["/bob"]);
  assert.equal(JSON.parse(mem.get("gradify.history")).length, 0);
  // nothing of Alice's went to Bob's account, and nothing was deleted from it
  assert.equal(b.pushed.filter((r) => /alice/.test(r.key) || r.kind !== "pin").length, 0);
  assert.equal([...b.table.values()].filter((r) => r.del).length, 0);
  assert.ok(b.table.has("pin|/bob"));
  // Bob's own changes do go up
  LS.put("pin", "/bob2", { href: "/bob2", title: "Bob's" });
  await LS.syncNow();
  assert.ok(b.table.has("pin|/bob2"));
  assert.ok(!b.table.has("pin|/alice-late"));
  // Alice comes back: her record, including what hadn't synced, is back, and only hers is pushed to her account
  await LS.attachAccount(a.store);
  assert.equal(LS.owner(), "alice");
  assert.deepEqual(LS.list("pin").map((e) => e.key).sort(), ["/alice", "/alice-late"]);
  assert.ok(a.table.has("pin|/alice-late"));
  assert.ok(!a.table.has("pin|/bob") && !a.table.has("pin|/bob2"));
});

test("a signed-out visitor doesn't see the last account's record", () => {
  fresh();
  LS.bindOwner("alice");
  LS.put("pin", "/alice", { href: "/alice", title: "Alice's" });
  LS.bindOwner(null);
  assert.equal(LS.list("pin").length, 0);
  assert.equal(LS.owner(), null);
});

test("a record made signed out is adopted by the first account to sign in, and pushed to it", async () => {
  fresh();
  LS.put("pin", "/studied", { href: "/studied", title: "Studied signed out" });
  LS.put("activity", "h1", { id: "h1", act: "viewed", href: "/p", title: "P" });
  assert.equal(LS.owner(), null);
  const a = account("newbie");
  const s = await LS.attachAccount(a.store);
  assert.equal(s.state, "saved");
  assert.equal(LS.owner(), "newbie");
  assert.equal(LS.list("pin")[0].key, "/studied");
  assert.ok(a.table.has("pin|/studied") && a.table.has("activity|h1"));
});

test("sign-out clears the record after a last sync, so the next account inherits nothing", async () => {
  fresh();
  const a = account("alice");
  await LS.attachAccount(a.store);
  LS.put("pin", "/last", { href: "/last", title: "Pinned just before signing out" });
  const r = await LS.signOutState();
  assert.equal(r.saved, true);
  assert.ok(a.table.has("pin|/last"));                                   // the last change reached the account
  assert.equal(LS.list("pin").length, 0);
  assert.equal(mem.get("gradify.state.aside"), undefined);
  LS.reload();                                                            // as after the reload that follows sign-out
  assert.equal(LS.list("pin").length, 0);                                 // and nothing comes back from the older keys
  const b = account("bob");
  await LS.attachAccount(b.store);
  assert.equal(LS.list("pin").length, 0);
  assert.equal(b.pushed.length, 0);
});

test("sign-out when the last sync can't finish: kept aside for its owner only", async () => {
  fresh();
  const a = account("alice");
  await LS.attachAccount(a.store);
  const down = account("alice", { error: { message: "network went away" } });
  await LS.attachAccount(down.store);
  LS.put("pin", "/unsynced", { href: "/unsynced", title: "Unsynced" });
  const r = await LS.signOutState({ timeout: 200 });
  assert.equal(r.saved, false);
  LS.reload();
  assert.equal(LS.list("pin").length, 0);
  const b = account("bob");
  await LS.attachAccount(b.store);
  assert.equal(LS.list("pin").length, 0);
  assert.equal(b.pushed.length, 0);
  await LS.attachAccount(a.store);
  assert.equal(LS.get("pin", "/unsynced").title, "Unsynced");
  assert.ok(a.table.has("pin|/unsynced"));
});
