import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { nameProblem, SEVERE, WORDS } from "../kit/core/names.js";
import { Game } from "../kit/live/game.js";
import { tempDb } from "../scripts/pg-rehearsal.mjs";

const rude = ["fuck", "F U C K", "fuuuck", "sh1t", "$hit", "b1tch", "BiTcH", "n1gg3r", "FÜCK", "s.e.x", "Dick", "big dick", "ass", "hitl3r", "kys", "cvnt".replace("v", "u")];
const fine = ["Scunthorpe", "Dickinson", "Cassandra", "Essex", "Assad", "Class Clown", "Hancock", "Peacock", "Tits Mcgee".replace("Tits", "Tom"), "Ada", "Zoë", "Sam 2", "Titan", "Analyst", "Grape", "Skill", "Diet Coke", "Bassist", "Therapist", "Mia 🦊", "ผู้เรียน"];
test("rude names are caught, including look-alike spellings", () => { for (const n of rude) assert.equal(nameProblem(n), "rude", n); });
test("ordinary names, and names that merely contain a short word, are fine", () => { for (const n of fine) assert.equal(nameProblem(n), "", n); });
test("the live game refuses a rude name on the host's side, whatever the browser sent", () => {
  const g = new Game({ questions: [{ prompt: "a", options: ["a", "b", "c", "d"], answer: 0 }] });
  assert.deepEqual(g.join("player-1", "fuck you"), { ok: false, reason: "rude_name" });
  assert.equal(g.join("player-2", "Ada").ok, true);
});
const list = (sql, name) => [...new RegExp(`${name} text\\[\\] := array\\[([^\\]]*)\\]`).exec(sql)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
test("the database list is the same as the JavaScript list", () => {
  const sql = readFileSync(new URL("../supabase/migrations/20261231160000_name_rules.sql", import.meta.url), "utf8");
  assert.deepEqual(list(sql, "severe"), SEVERE); assert.deepEqual(list(sql, "words"), WORDS);
});
test("class_join refuses the same names the browser does", async () => {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role; alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  for (const n of [...rude, ...fine]) {
    const ok = Object.values((await d.sql(`select public.class_name_ok('${n.replace(/'/g, "''")}')`))[0])[0];
    assert.equal(ok, nameProblem(n) === "", n);
  }
  await d.close();
});
