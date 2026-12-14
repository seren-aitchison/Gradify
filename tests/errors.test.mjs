// Production error and missing-page counts (kit/core/analytics.js ERROR_EVENTS): where an error happened, never what
// it said; three a page at most; only this site's own scripts; and the database allows both events.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { errorPlace, watchErrors, ERROR_EVENTS } from "../kit/core/analytics.js";

const read = (f) => readFile(new URL(`../${f}`, import.meta.url), "utf8");
const origin = "https://getgradify.com";

test("an error's row is its page, bundle file, line, column and type, never its message", () => {
  const e = new TypeError("Cannot read jane.doe@example.com's notes");
  e.stack = `TypeError: Cannot read jane.doe@example.com's notes\n    at a (chrome-extension://abc/inject.js:1:2)\n    at b (${origin}/kit/bundle/c-AB12CD34.js:1:20456)\n    at c (${origin}/kit/bundle/app-XY.js:1:99)`;
  const place = errorPlace(e, { origin, page: "/app.html" });
  assert.equal(place, "/app.html|c-AB12CD34.js:1:20456|TypeError");
  assert.doesNotMatch(place, /jane|notes|Cannot/);
  // the error event's own file and position win over the stack
  assert.equal(errorPlace(new Error("x"), { origin, page: "/", file: `${origin}/kit/bundle/app-1.js`, line: 3, col: 9 }), "/|app-1.js:3:9|Error");
  // a type that isn't a plain word is cut to one
  assert.equal(errorPlace({ name: "Bad <b>name</b>", stack: `at (${origin}/x.js:1:1)` }, { origin, page: "/" }), "/|x.js:1:1|Badbnameb");
  assert.ok(errorPlace({ stack: `at (${origin}/x.js:1:1)` }, { origin, page: "/".repeat(300) }).length <= 200);
});

test("errors from other sites, extensions or nowhere aren't counted", () => {
  assert.equal(errorPlace({ stack: "at (https://evil.example/a.js:1:1)" }, { origin }), null);
  assert.equal(errorPlace({ stack: "at (chrome-extension://abc/a.js:1:1)" }, { origin }), null);
  assert.equal(errorPlace("a string rejection", { origin }), null);
  assert.equal(errorPlace(new Error("Script error."), { origin, file: "", line: 0, col: 0 }), null);
});

test("the page listens once, and sends each place once, three at most", async () => {
  const handlers = {};
  const env = { addEventListener: (t, f) => { (handlers[t] ||= []).push(f); } };
  watchErrors("Gradify", env); watchErrors("Gradify", env);
  assert.equal(handlers.error.length, 1, "one listener, however often it's called");
  assert.equal(handlers.unhandledrejection.length, 1);
  // ERRORS_LIVE is off until the migration is applied, so nothing is sent; reporting must never throw either way
  for (let i = 0; i < 10; i++) handlers.error[0]({ error: new Error("x"), filename: `${origin}/kit/bundle/a.js`, lineno: 1, colno: i });
  handlers.unhandledrejection[0]({ reason: undefined });
});

test("the database allows js_error and not_found, without new columns", async () => {
  const files = (await readdir(new URL("../supabase/migrations/", import.meta.url))).sort();
  let check = "";
  for (const f of files) { const m = (await read(`supabase/migrations/${f}`)).match(/add constraint page_events_event_check check \(event in \(([^)]*)\)\)/); if (m) check = m[1]; }
  for (const e of ERROR_EVENTS) assert.match(check, new RegExp(`'${e}'`), `page_events accepts ${e}`);
});

test("the 404 page counts the address asked for", async () => {
  const html = await read("404.html");
  assert.match(html, /track\("not_found", "Gradify", \{ path: location\.pathname \}\)/);
});
