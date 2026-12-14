// Row-level security across every migration (supabase/migrations): a table in public is reachable through the API
// with the anon key, so each one must turn RLS on (a table with RLS and no policy is closed, which is safe). Views run
// as their owner unless security_invoker is set, so they'd skip RLS; and a security definer function runs as its owner,
// so it pins search_path, or a caller's own objects could stand in for the ones it means.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { expectations } from "../scripts/supabase-admin.mjs";

const DIR = new URL("../supabase/migrations/", import.meta.url);
const migrations = readdirSync(DIR).filter((f) => f.endsWith(".sql")).sort().map((f) => ({ f, sql: readFileSync(new URL(f, DIR), "utf8").replace(/--.*$/gm, "") }));

/** what the migrations, in order, leave unsafe: tables without RLS, views that skip it, definer functions with no search_path */
export function rlsProblems(list) {
  const problems = [], rls = new Set(), tables = new Map();
  for (const { f, sql } of list) {
    const e = expectations(sql);
    // a table outside public, or named in quotes, would slip past the parser: name it so it's added to the check
    for (const m of sql.matchAll(/create table\s+(?:if not exists\s+)?([^\s(]+)/gi)) if (!/^public\.\w+$/.test(m[1])) problems.push(`${f}: create table ${m[1]} isn't public.<name>, so this check can't follow it`);
    for (const t of e.tables) if (!tables.has(t)) tables.set(t, f);
    for (const t of e.rls) rls.add(t);
    for (const m of sql.matchAll(/alter table (?:only )?public\.(\w+) disable row level security/gi)) { rls.delete(m[1]); problems.push(`${f}: turns RLS off on ${m[1]}`); }
    for (const m of sql.matchAll(/create (?:or replace )?view public\.(\w+)([^;]*?)\bas\b/gi)) {
      if (!/security_invoker\s*=\s*(true|on)/i.test(m[2])) problems.push(`${f}: the view ${m[1]} runs as its owner (add with (security_invoker = true))`);
    }
    for (const m of sql.matchAll(/create (?:or replace )?function\s+([\w.]+)([\s\S]*?)(?:\$\$|\$\w+\$)/gi)) {
      if (/security definer/i.test(m[2]) && !/set search_path/i.test(m[2])) problems.push(`${f}: the security definer function ${m[1]} doesn't set search_path`);
    }
  }
  for (const [t, f] of tables) if (!rls.has(t)) problems.push(`${f}: public.${t} never has row level security turned on`);
  return problems;
}

test("every table the migrations make has row level security, views respect it, definer functions pin search_path", () => {
  assert.ok(migrations.length > 40, "the migrations are found");
  assert.deepEqual(rlsProblems(migrations), []);
});

test("the RLS check catches what it's for", () => {
  const one = (sql) => rlsProblems([{ f: "x.sql", sql }]);
  assert.deepEqual(one("create table public.a (id int);"), ["x.sql: public.a never has row level security turned on"]);
  assert.deepEqual(one("create table if not exists public.a (id int);\nalter table public.a enable row level security;"), []);
  // turned on in a later migration counts; turned off later doesn't
  assert.deepEqual(rlsProblems([{ f: "1.sql", sql: "create table public.a (id int);" }, { f: "2.sql", sql: "alter table public.a enable row level security;" }]), []);
  assert.equal(rlsProblems([{ f: "1.sql", sql: "create table public.a (id int); alter table public.a enable row level security;" }, { f: "2.sql", sql: "alter table public.a disable row level security;" }]).length, 2);
  assert.match(one("create table a (id int);").join(), /isn't public/);
  assert.match(one("create view public.v as select 1;").join(), /runs as its owner/);
  assert.deepEqual(one("create view public.v with (security_invoker = true) as select 1;"), []);
  assert.match(one("create function public.f() returns int language sql security definer as $$ select 1 $$;").join(), /search_path/);
  assert.deepEqual(one("create function public.f() returns int language sql security definer set search_path = '' as $$ select 1 $$;"), []);
});
