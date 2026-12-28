import { test } from "node:test";
import assert from "node:assert/strict";
import { SECTIONS, DRAWN, sectionAt, drawPage } from "../kit/app/section.js";

test("every section has several pages, each with its own address that leads back to it", () => {
  for (const [id, s] of Object.entries(SECTIONS)) {
    assert.ok(s.pages.length >= 3, id);
    for (const p of s.pages) {
      const at = sectionAt(p.href);
      assert.equal(at?.id, id, p.href);
      assert.equal(at.page.id, p.id, p.href);
    }
  }
});

test("an unknown page opens the first one, and other screens have no section toolbars", () => {
  assert.equal(sectionAt("#/habits/nonsense").page.id, "main");
  assert.equal(sectionAt("#/fitness?x=1").id, "fitness");
  for (const h of ["#/today", "#/path", "#/studio", "#/me", "#/cards", ""]) assert.equal(sectionAt(h), null, h);
});

test("drawn pages show the learner's own record, escaped, and say so when there's nothing yet", () => {
  const now = Date.parse("2026-03-10T12:00"), ctx = { now, byDay: {} };
  for (const [id, pages] of Object.entries(DRAWN)) for (const [page, draw] of Object.entries(pages)) {
    assert.ok(SECTIONS[id].pages.some((p) => p.id === page), `${id}/${page}`);
    const [title, html] = draw({}, ctx);
    assert.ok(title && html, `${id}/${page}`);
  }
  const [, html] = DRAWN.life_admin.calendar({ admin: { tasks: [{ id: "1", title: "<b>Pay</b>", due: "2026-03-12", mins: 15 }] } }, ctx);
  assert.match(html, /&lt;b&gt;Pay/);
  const [, done] = DRAWN.habits.progress({ habits: { done: { "2026-03-10": ["water"], "2026-03-09": ["water"] } } }, ctx);
  assert.match(done, /2 small things done/);
});

test("drawPage leaves a section's own screen to draw itself", () => {
  const view = { innerHTML: "" }, c = { x: { learner: {}, s: {} } };
  globalThis.location = { hash: "#/habits" };
  assert.equal(drawPage(view, c), false);
  globalThis.location = { hash: "#/habits/week" };
  assert.equal(drawPage(view, c), true);
  assert.match(view.innerHTML, /Your week/);
  delete globalThis.location;
});
