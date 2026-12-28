// The card registry (kit/cards/registry.js) and the rule that keeps cards modular: a card's folder never imports
// another card's folder, so a fitness change ships without touching learn/ (strategy minutes §9).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { CARDS, cardStates, selectorState, primaryOf, stackOrder } from "../kit/cards/registry.js";
import { learnFace } from "../kit/cards/learn/index.js";
import { habitsFace } from "../kit/cards/habits/index.js";
import { qualificationsFace } from "../kit/cards/qualifications/index.js";

const ids = (xs, st) => xs.filter((x) => x.status === st).map((x) => x.id);

test("every manifest has what the minutes ask for", () => {
  for (const c of CARDS) {
    for (const k of ["id", "name", "status", "trigger", "requires", "evidence", "shareable", "owner"]) assert.ok(k in c, `${c.id} has ${k}`);
    assert.ok(["active", "available", "locked", "coming_soon"].includes(c.status));
    if (c.status !== "coming_soon" && c.trigger.kind !== "assigned") assert.equal(typeof c.module, "function", `${c.id} loads lazily`);
  }
  assert.deepEqual(CARDS.map((c) => c.id).slice(0, 3), ["learn", "qualifications", "habits"]);
});

test("cards are earned one at a time: Learn first, the second after 5 sessions, nothing pushed", () => {
  const first = cardStates({ sessions: 0 });
  assert.deepEqual(ids(first, "active"), ["learn"]);
  assert.deepEqual(ids(first, "locked"), ["qualifications", "habits", "career", "fitness", "wellbeing", "life_admin"]);
  assert.deepEqual(ids(first, "hidden"), ["compliance"], "an institution card nobody assigned isn't shown");
  const five = cardStates({ sessions: 5, course: "A-level Biology" });
  assert.deepEqual(ids(five, "available"), ["qualifications", "habits", "life_admin"], "load cards wait for load");
  assert.deepEqual(ids(cardStates({ sessions: 1, load: { fitness: true, wellbeing: true } }), "available"), ["fitness", "wellbeing"], "earned by load, not by counting");
  assert.deepEqual(ids(cardStates({ sessions: 0, using: ["life_admin"] }), "active"), ["learn", "life_admin"], "a first Life Admin task makes the card");
  assert.match(five.find((c) => c.id === "qualifications").prompt, /^You're revising for A-level Biology\./);
  assert.deepEqual(ids(cardStates({ sessions: 5, added: ["habits"] }), "active"), ["learn", "habits"], "added, never auto-added");
  assert.deepEqual(ids(cardStates({ assigned: ["compliance"] }), "active"), ["learn", "compliance"]);
  assert.deepEqual(ids(first, "coming_soon"), []);
});

test("the selector's states: hidden, one card, a second earned (a dot, never a number), three or more", () => {
  assert.equal(selectorState(cardStates({ sessions: 2 }), { sessions: 2 }).show, false);
  const two = selectorState(cardStates({ sessions: 3 }), { sessions: 3 });
  assert.deepEqual([two.state, two.dot, two.note], [2, false, "More coming as you progress."]);
  const three = selectorState(cardStates({ sessions: 6 }), { sessions: 6 });
  assert.deepEqual([three.state, three.dot, three.offer.id], [3, true, "qualifications"]);
  const four = selectorState(cardStates({ sessions: 6, added: ["habits", "qualifications"] }), { sessions: 6 });
  assert.equal(four.state, 4);
  assert.equal(selectorState(cardStates({ sessions: 3 }), { sessions: 3, deadline: { title: "UCAS deadline", days: 3 } }).badge, "UCAS deadline in 3 days");
  assert.equal(selectorState(cardStates({ sessions: 3 }), { sessions: 3, deadline: { title: "Essay", days: 9 } }).badge, null, "only when it's soon");
  for (const s of [two, three, four]) assert.ok(!/\d+ (notification|new)/i.test(JSON.stringify(s)));
});

test("the primary card and the stack order", () => {
  const st = cardStates({ sessions: 6, added: ["habits", "qualifications"] });
  assert.equal(primaryOf(st, {}), "learn");
  assert.equal(primaryOf(st, { season: "habits" }), "habits");
  assert.equal(primaryOf(st, { chosen: "qualifications", season: "habits" }), "qualifications");
  assert.equal(primaryOf(cardStates({}), { chosen: "habits" }), "learn", "only an active card");
  const order = stackOrder(st, { primary: "habits", lastUsed: { qualifications: 5 } }).map((c) => [c.id, c.status, c.untouched]);
  assert.deepEqual(order.slice(0, 3), [["habits", "active", false], ["qualifications", "active", false], ["learn", "active", true]], "primary, then recent, then untouched (receding)");
  assert.equal(order.at(-1)[1], "locked");
  assert.ok(!order.some((c) => c[1] === "hidden"));
});

test("each card has one action for today", () => {
  assert.deepEqual(learnFace({ top: { title: "Cell Transport", mins: 12, href: "#/study/t:x" } }).action, "Today: 12 min on Cell Transport");
  assert.equal(learnFace({ due: 30 }).action, "Today: 4 min of reviews");
  assert.equal(learnFace({}).href, "#/new");
  assert.equal(habitsFace({ due: 2 }).action, "Today: 2 small things on the Starter Board");
  assert.equal(habitsFace({ due: 2 }).href, "#/habits");
  assert.equal(qualificationsFace({ deadline: { title: "UCAS", days: 1 } }).action, "UCAS: tomorrow");
});

test("a card's folder never imports another card's folder", async () => {
  const root = new URL("../kit/cards/", import.meta.url);
  const folders = (await readdir(root, { withFileTypes: true })).filter((d) => d.isDirectory() && d.name !== "shared").map((d) => d.name);
  assert.ok(folders.length >= 3);
  for (const f of folders) for (const file of (await readdir(new URL(`${f}/`, root))).filter((x) => x.endsWith(".js"))) {
    const src = await readFile(new URL(`${f}/${file}`, root), "utf8");
    for (const [, spec] of src.matchAll(/(?:import|from)\s*\(?\s*["']([^"']+)["']/g)) {
      const other = folders.find((o) => o !== f && (spec.includes(`/${o}/`) || spec.startsWith(`../${o}`)));
      assert.ok(!other, `kit/cards/${f}/${file} imports ${spec}`);
    }
  }
});
