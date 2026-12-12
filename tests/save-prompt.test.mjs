import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// a browser-like world: storage, a location and the consent-gated analytics hook, recording what's sent
const mem = new Map();
const ses = new Map();
globalThis.sessionStorage = { getItem: (k) => (ses.has(k) ? ses.get(k) : null), setItem: (k, v) => ses.set(k, String(v)), removeItem: (k) => ses.delete(k) };
globalThis.localStorage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
globalThis.location = { pathname: "/app.html", search: "", hostname: "getgradify.com" };
const sent = [];
globalThis.gradifyConsent = { event: (name, p) => sent.push([name, p]) };

const { savePromptShown, savePromptSignup, savePromptFor, recordSavePrompt, landingPath, readSavePrompt, _resetSent } = await import("../kit/core/save-prompt.js");

beforeEach(() => { mem.clear(); ses.clear(); sent.length = 0; _resetSent(); });

test("the landing page is the visitor's first-touch page, else the page this visit entered on, else this one", () => {
  assert.equal(landingPath(), "/app.html");
  ses.set("gradify.entry", "/pdf-to-flashcards/");
  assert.equal(landingPath(), "/pdf-to-flashcards/");
  ses.clear();
  mem.set("gradify.firsttouch", JSON.stringify({ referrer: "www.google.com", landing: "/pdf-to-flashcards/" }));
  assert.equal(landingPath(), "/pdf-to-flashcards/");
});

test("a prompt is counted once per page, with where and landing, and the first one is remembered", () => {
  mem.set("gradify.firsttouch", JSON.stringify({ referrer: "www.google.com", landing: "/pdf-to-flashcards/" }));
  const t = Date.parse("2026-12-10T10:00:00Z");
  assert.equal(savePromptShown("deck", t), true);
  assert.equal(savePromptShown("deck", t), false);
  assert.deepEqual(sent, [["save_prompt_view", { where: "deck", landing: "/pdf-to-flashcards/" }]]);
  assert.deepEqual(readSavePrompt(t), { where: "deck", landing: "/pdf-to-flashcards/", at: t, day: "2026-12-10" });
  // a later, different prompt is counted but doesn't replace the first
  savePromptShown("other", t + 1000);
  assert.equal(readSavePrompt(t).where, "deck");
});

test("sign_up after a prompt sends save_prompt_signup; without one, nothing", () => {
  assert.equal(savePromptSignup(), null);
  assert.equal(sent.length, 0);
  const t = Date.parse("2026-12-10T10:00:00Z");
  savePromptShown("deck", t);
  sent.length = 0;
  savePromptSignup(t + 3 * 864e5);
  assert.deepEqual(sent, [["save_prompt_signup", { where: "deck", landing: "/app.html", days: 3 }]]);
});

test("a prompt older than 30 days no longer counts", () => {
  const t = Date.parse("2026-11-01T10:00:00Z");
  savePromptShown("deck", t);
  assert.equal(savePromptSignup(t + 31 * 864e5), null);
});

test("only an account made after the prompt is credited, once", async () => {
  const t = Date.parse("2026-12-10T10:00:00Z");
  savePromptShown("deck", t);
  const old = { created_at: "2026-01-01T00:00:00Z", user_metadata: {} };
  assert.equal(savePromptFor(old, t + 1000), null);
  const fresh = { created_at: "2026-12-10T10:05:00Z", user_metadata: {} };
  assert.deepEqual(savePromptFor(fresh, t + 6e5), { where: "deck", landing: "/app.html", day: "2026-12-10" });
  assert.equal(savePromptFor({ ...fresh, user_metadata: { save_prompt: { where: "deck" } } }, t + 6e5), null);
  const calls = [];
  await recordSavePrompt({ auth: { updateUser: async (x) => calls.push(x) } }, fresh, t + 6e5);
  assert.deepEqual(calls, [{ data: { save_prompt: { where: "deck", landing: "/app.html", day: "2026-12-10" } } }]);
  assert.equal(readSavePrompt(t + 6e5), null);
});

test("wired in: the deck's save panel is watched, sign_up credits the prompt, the account keeps it", () => {
  const main = readFileSync(new URL("../kit/app/main.js", import.meta.url), "utf8");
  assert.match(main, /watchSavePrompt\(\$\("#save-panel"\), "deck"\)/);
  assert.match(main, /recordSavePrompt\(cloud\.db, user\)/);
  const store = readFileSync(new URL("../kit/data/store.js", import.meta.url), "utf8");
  assert.match(store, /if \(fresh\) savePromptSignup\(\)/);
});

test("wired in: the Tools results that landing pages lead to show the same save prompt, each counted under its own name", () => {
  const main = readFileSync(new URL("../kit/app/main.js", import.meta.url), "utf8");
  // one helper, signed out only, the same panel and the same counting as the deck
  assert.match(main, /function mountSavePrompt\(slot, where, title, line\) \{\n\s+if \(!slot \|\| store\?\.mode === "cloud" \|\| !cloudConfigured\(\)\) return false;/);
  assert.match(main, /watchSavePrompt\((\$|slot\.querySelector)\("#save-panel"\), where\)/);   // the panel in the slot it was drawn in
  assert.match(main, /renderTools\(view, \{[^}]*savePrompt: mountSavePrompt/);
  for (const [f, where] of [["youtube.js", "youtube"], ["converter.js", "convert"]]) {
    const src = readFileSync(new URL(`../kit/tools/${f}`, import.meta.url), "utf8");
    assert.match(src, new RegExp(`ctx\\.savePrompt\\?\\.\\(out\\.querySelector\\("\\.tl-save"\\), "${where}"`), f);
    assert.match(src, /<div class="tl-save"><\/div>/, `${f} has a place for the prompt`);
  }
  // and the landing pages really lead there
  assert.match(readFileSync(new URL("../youtube-to-flashcards/index.html", import.meta.url), "utf8"), /href="\/app\.html#\/tools\/youtube"/);
  assert.match(readFileSync(new URL("../lecture-notes-to-mind-map/index.html", import.meta.url), "utf8"), /href="\/app\.html#\/tools\/convert"/);
});
