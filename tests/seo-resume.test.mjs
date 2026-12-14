// "Pick up where you left off" on the free pages (assets/memory.js): one list from the free pages read, the places
// opened in the app and the courses in progress, and the move of the free pages' old entries out of the courses' list.
import test from "node:test";
import assert from "node:assert/strict";

const store = new Map();
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const { mergeRecent, remember, recent, backHtml } = await import("../assets/memory.js");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

test("merges free pages, app places and courses newest first, without this page or links off the site", () => {
  const out = mergeRecent({
    pages: [{ path: "/terms/osmosis/", title: "Osmosis", at: 30 }, { path: "/here/", title: "Here", at: 50 }],
    visited: [{ href: "/app.html#/tools/timer", title: "Study timer", t: 40 }, { href: "https://evil.example/", title: "x", t: 99 }, { href: "//evil.example/", title: "y", t: 98 }],
    courses: [{ href: "/scigradify/biology/#l1", title: "Cells", course: "Biology", t: 20, next: { href: "/scigradify/biology/#l2" } }],
  }, "/here/");
  assert.deepEqual(out.map((x) => x.path), ["/app.html#/tools/timer", "/terms/osmosis/", "/scigradify/biology/#l2"]);
  assert.equal(out[2].title, "Biology: Cells");
});

test("a free page visit no longer deletes the courses' Continue learning cards, and old entries move across", () => {
  store.clear();
  const courses = Array.from({ length: 6 }, (_, i) => ({ href: `/c${i}/`, title: `Lesson ${i}`, slug: `c${i}`, t: i }));
  const old = [{ path: "/terms/a/", title: "A", at: 5 }, ...courses];
  localStorage.setItem("gradify.recent", JSON.stringify(old));
  for (let i = 0; i < 20; i++) remember(`/p${i}/`, `Page ${i}`);
  assert.deepEqual(JSON.parse(localStorage.getItem("gradify.recent")), courses);
  assert.equal(recent().length, 12);
  assert.equal(recent()[0].path, "/p19/");
});

test("a first visit shows nothing; a returning visitor sees where they left off", () => {
  store.clear();
  assert.equal(backHtml(esc, "/terms/osmosis/"), "");
  remember("/terms/osmosis/", "Osmosis");
  assert.equal(backHtml(esc, "/terms/osmosis/"), "");
  assert.match(backHtml(esc, "/topics/biology/u02/"), /Pick up where you left off:.*href="\/terms\/osmosis\/"/s);
});
