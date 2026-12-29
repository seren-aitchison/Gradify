// My work (public.answer_work) and Ultra-only photo marking: 20270106090000_saved_work_and_photo_marking.sql.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sql = readFileSync(new URL("../supabase/migrations/20270106090000_saved_work_and_photo_marking.sql", import.meta.url), "utf8");

test("photo marking has an allowance on Gradify Ultra ('pro') only, and the function claims it", () => {
  assert.match(sql, /\('photomark', 'Marking handwritten and typed answers', true\)/);
  assert.deepEqual([...sql.matchAll(/\('photomark', '(free|plus|pro)', \d+\)/g)].map((m) => m[1]), ["pro"]);
  assert.match(readFileSync(new URL("../supabase/functions/photo-mark/index.ts", import.meta.url), "utf8"), /mode: "photomark"/);
});

test("saved answers are private to their owner and leave with the account", () => {
  assert.match(sql, /enable row level security/);
  assert.match(sql, /for all to authenticated using \(user_id = auth\.uid\(\)\) with check \(user_id = auth\.uid\(\)\)/);
  assert.match(sql, /references auth\.users \(id\) on delete cascade/);
  assert.match(sql, /revoke all on table public\.answer_work from anon/);
});
