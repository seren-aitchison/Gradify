// The Studio and delight (docs/STRATEGY-BUILD-PLAN.md "the Studio and delight"; strategy minutes §24, §25).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { paletteFrom, checkPalette, hslToRgb, rgbToHex, contrast, toVars } from "../kit/studio/palette.js";
import { THEMES, PACKS, packOpen, packsAt, normalise, resolve, isCustom, encode, decode, remix, shareable, caption, shareSvg, setSlots, moveSlot, slotsFor, DEFAULT, remixNote } from "../kit/studio/studio.js";
import { ICON_STYLES, styleIconSvg } from "../kit/studio/icons.js";
import { WIDGETS, WIDGET_IDS, renderWidget, slotsHtml } from "../kit/studio/widgets.js";
import { gardenWidget, HOME_SCREEN_WIDGET } from "../kit/studio/garden.js";
import { STUDIO_REMIX_NOTES, registerSetup } from "../kit/studio/remote.js";
import { CARDS } from "../kit/cards/registry.js";
import * as R from "../kit/delight/rituals.js";

const GUILT = /streak|failed|lazy|behind|should have|you missed|don't break|lose|lost|overdue/i;
const D = (y, m, d, h = 12) => new Date(y, m - 1, d, h).getTime();
const now = D(2026, 12, 9);

test("a palette from any colour passes every contrast check, light, dark and soft", () => {
  let n = 0;
  for (let h = 0; h < 360; h += 23) for (const s of [0, 0.4, 1]) for (const l of [0.08, 0.5, 0.95]) for (const mode of ["light", "dark"]) for (const soft of [false, true]) {
    const base = rgbToHex(hslToRgb([h, s, l])), c = checkPalette(paletteFrom(base, { mode, soft })); n++;
    assert.ok(c.ok, `${base} ${mode} ${soft}: ${JSON.stringify(c.checks.filter((x) => !x.pass))}`);
  }
  assert.ok(n > 100);
});
test("palette variables are the ones base.css uses, and a bad colour falls back instead of throwing", () => {
  const v = toVars(paletteFrom("nonsense"));
  for (const k of ["--bg", "--fg", "--mute", "--faint", "--ink-rgb", "--surface-rgb", "--accent"]) assert.ok(v[k], k);
  assert.ok(contrast(v["--fg"], v["--bg"]) >= 7);
});
test("every curated theme and seasonal pack resolves to an accessible palette", () => {
  for (const t of THEMES) assert.ok(resolve({ theme: t.id }).ok, t.id);
  for (const p of PACKS) { assert.ok(resolve(p.setup).ok, p.id); assert.ok(THEMES.some((t) => t.id === p.setup.theme)); }
});
test("the Studio at its defaults changes nothing", () => { assert.equal(isCustom({}), false); assert.equal(isCustom(DEFAULT), false); assert.equal(isCustom({ soft: true }), true); assert.equal(isCustom({ base: "#112233" }), true); });
test("seasonal packs open in season and rest otherwise, across the new year", () => {
  const by = (id) => PACKS.find((p) => p.id === id);
  assert.ok(packOpen(by("autumn-focus"), D(2026, 10, 5)) && !packOpen(by("autumn-focus"), D(2026, 12, 9)));
  assert.ok(packOpen(by("exam-calm"), D(2026, 12, 9)) && packOpen(by("exam-calm"), D(2027, 1, 20)) && packOpen(by("exam-calm"), D(2026, 5, 1)) && !packOpen(by("exam-calm"), D(2026, 8, 1)));
  assert.ok(packOpen(by("summer-reset"), D(2026, 7, 20)));
  const p = packsAt(now); assert.equal(p.open.length + p.archived.length, PACKS.length);
});
test("normalise drops anything the Studio doesn't know", () => {
  const s = normalise({ theme: "nope", base: "red", pattern: "<x>", cards: { learn: { colour: "#ABCDEF", pattern: "dots", evil: 1 }, hack: { colour: "#000000" } }, widgets: { learn: { grid: "9x9", slots: ["today_drill", "today_drill", "nope", "weather", "tasks_due", "habit_grid"] } }, name: "Sam", wallet: {} });
  assert.equal(s.theme, "indigo"); assert.equal(s.base, null); assert.equal(s.pattern, "none");
  assert.deepEqual(s.cards, { learn: { colour: "#abcdef", pattern: "dots" } });
  assert.deepEqual(s.widgets.learn, { grid: "2x2", slots: ["today_drill", "weather", "tasks_due"] }, "three at most, no repeats, known ids only");
  assert.ok(!("name" in s) && !("wallet" in s));
  assert.deepEqual(normalise(null).cards, {});
});
test("share: round-trips looks only, and carries nothing personal", () => {
  const mine = { theme: "moss", soft: true, iconStyle: "organic", widgets: { learn: { grid: "2x3", slots: ["weather", "today_drill"] } }, name: "Sam Jones", display_name: "Sam", email: "a@b.c", wallet: { x: 1 }, seasons: [1], goal: "x" };
  assert.deepEqual(Object.keys(shareable(mine)).sort().filter((k) => ["name", "email", "wallet", "seasons", "goal", "display_name", "ritual", "from"].includes(k)), []);
  const code = encode(mine), back = decode(code);
  assert.equal(back.studio.theme, "moss"); assert.equal(back.studio.soft, true); assert.deepEqual(back.studio.widgets.learn.slots, ["weather", "today_drill"]);
  assert.ok(!Buffer.from(code.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString().match(/Sam|a@b|wallet|goal/));
  const svg = shareSvg(mine, styleIconSvg("organic")); assert.ok(!/Sam|a@b\.c/.test(svg)); assert.match(svg, /Weather/);
  assert.match(caption(mine), /soft/); assert.doesNotMatch(caption(mine), GUILT);
});
test("remix: a link loads as the remixer's own; junk is refused, never thrown", () => {
  const code = encode({ theme: "dusk" }); const m = remix(code);
  assert.equal(m.studio.theme, "dusk"); assert.equal(m.studio.from, "remix"); assert.equal(m.id, null);
  for (const bad of [null, "", "!!!", "e30", "a".repeat(5000), Buffer.from("[1,2]").toString("base64url"), Buffer.from('{"zzz":1}').toString("base64url"), "bm90IGpzb24"]) assert.equal(decode(bad), null, String(bad).slice(0, 12));
  assert.equal(decode(encode({ theme: "moss" }, { id: "0123456789ab" })).id, "0123456789ab");
  assert.equal(decode(encode({ theme: "moss" }, { id: "not-hex" })).id, null);
  assert.equal(remixNote(0), null); assert.equal(remixNote(1), "1 person remixed your setup."); assert.match(remixNote(3), /^3 people remixed/);
});
test("remix notes are off by default and send nothing while off", async () => {
  assert.equal(STUDIO_REMIX_NOTES, false);
  let called = 0; assert.equal(await registerSetup({ db: { rpc: () => { called++; } } }), null); assert.equal(called, 0);
  const sql = await readFile(new URL("../supabase/migrations/20261218120200_studio_remix.sql", import.meta.url), "utf8");
  assert.match(sql, /enable row level security/g); assert.match(sql, /revoke all on table public\.studio_remixes/); assert.doesNotMatch(sql, /drop table|alter table public\.(profiles|household)/i);
});
test("widget slots: three at most, reorderable, the library matches the card registry", () => {
  let s = {}; for (const id of ["weather", "today_drill", "tasks_due", "habit_grid"]) s = setSlots(s, "learn", { grid: "3x3", slots: [...slotsFor(s, "learn").slots, id] });
  assert.equal(slotsFor(s, "learn").slots.length, 3);
  s = moveSlot(s, "learn", 0, 2); assert.deepEqual(slotsFor(s, "learn").slots, ["today_drill", "tasks_due", "weather"]);
  assert.equal(slotsFor(s, "learn").slots.at(-1), "weather");
  assert.equal(slotsFor(setSlots(s, "learn", { slots: [] }), "learn").slots.length, 0);
  assert.equal(slotsFor(setSlots(s, "nope", { slots: ["weather"] }), "nope").slots.length, 0);
  for (const c of CARDS) for (const w of c.widgets) assert.ok(WIDGET_IDS.includes(w), `${c.id}: ${w} is in the library`);
});
test("every widget renders from empty data, says nothing guilt-laden, and a card with no slots stays bare", () => {
  const d = { learner: {}, s: { due: [], byDay: {}, acts: [] }, reviews: [], ev: [], now };
  for (const id of WIDGET_IDS) { const h = renderWidget(id, d); assert.ok(h.includes(`data-sw="${id}"`), id); assert.doesNotMatch(h.replace(/<[^>]+>/g, " "), GUILT, id); assert.ok(WIDGETS[id].what); }
  assert.equal(slotsHtml(normalise({}), "learn", d), "");
  assert.match(slotsHtml(normalise({ widgets: { learn: { slots: ["weather"] } } }), "learn", d), /sw-grid/);
  assert.match(renderWidget("today_drill", { ...d, s: { due: new Array(3).fill(0) } }), />3</);
});
test("app icon styles: five, all free, all drawn, tile colours fitted for the white motif", () => {
  assert.deepEqual(ICON_STYLES.map((s) => s.id), ["minimal", "geometric", "organic", "retro", "hand-drawn"]);
  for (const s of ICON_STYLES) { const svg = styleIconSvg(s.id, "#ffee00", "#ffffff"); assert.match(svg, /^<svg/); assert.ok(!svg.includes("#ffee00"), "a pale colour is darkened"); }
  assert.match(styleIconSvg("unknown"), /<svg/);
});
test("Widget Garden: no streaks, no badges, no days-away; the home-screen widget stays off", () => {
  assert.equal(HOME_SCREEN_WIDGET, false);
  for (const k of ["next", "canvas", "momentum", "past-self", "ring", "milestone", "rest", "zzz"]) { const g = gardenWidget(k, {}); assert.doesNotMatch(JSON.stringify(g), GUILT); }
  assert.equal(gardenWidget("rest").big, "Rest");
  assert.equal(gardenWidget("momentum", { momentum: { n: 9, of: 14 } }).big, "9 of 14");
  assert.equal(gardenWidget("past-self", { review: { accuracy: 0.84, month: { accuracy: 0.75, answers: 40 } } }).big, "+12%");
  assert.equal(gardenWidget("past-self", { review: { accuracy: 0.84, month: { accuracy: 0.75, answers: 3 } } }).kind, "rest", "too little data says nothing");
  assert.equal(gardenWidget("next", { next: { title: "12 cards", mins: 5 }, resting: true }).kind, "rest");
});

// ---------- rituals ----------
test("First Minute: a daily line, once a day, two seconds", () => {
  const a = R.firstMinute({ now }), b = R.firstMinute({ now: now + 864e5 });
  assert.ok(R.FIRST_LINES.includes(a.line)); assert.notEqual(a.line, b.line); assert.equal(a.ms, 2000);
  assert.equal(R.firstMinute({ now, seen: R.key(now) }), null);
});
test("Mirror and One-Thing: one a day, cleaned, the intention clears unless pinned", () => {
  let m = R.mirrorSave([], "  I focus <b>better</b> after a walk ", now); m = R.mirrorSave(m, "second thought", now);
  assert.equal(m.length, 1); assert.equal(R.mirrorToday(m, now), "second thought"); assert.equal(R.mirrorSave(m, "", now).length, 0);
  const i = R.setIntention("Today I want to be patient", { now }), tomorrow = now + 864e5;
  assert.equal(R.intentionNow(i, now), "Today I want to be patient"); assert.equal(R.intentionNow(i, tomorrow), null);
  assert.equal(R.intentionNow(R.setIntention("Keep going", { now, pinned: true }), tomorrow), "Keep going"); assert.equal(R.setIntention("   "), null);
});
test("One Win picks the meaningful thing, and says nothing when there isn't one", () => {
  assert.equal(R.oneWin({ returned: true, sessions: 1, packs: 1 }).id, "returned");
  assert.equal(R.oneWin({ packs: 1, sessions: 1 }).id, "pack"); assert.equal(R.oneWin({ heavy: true, sessions: 1 }).id, "heavy");
  assert.equal(R.oneWin({ rested: true }).id, "rested"); assert.equal(R.oneWin({}), null);
});
test("Wildcard: once a week, rest after a heavy run, never louder than a suggestion", () => {
  const w = R.wildcard({ now, load: { lateNights: 3 } }); assert.equal(w.id, "rest");
  assert.equal(R.wildcard({ now, load: {}, state: { week: w.week, id: "walk", done: true } }).id, "walk");
  assert.equal(R.wildcard({ now, due: 80 }).id, "easy");
});
test("Daily and Remix puzzles come from the learner's own data and are unscored", () => {
  const cards = Array.from({ length: 6 }, (_, i) => ({ front: `Q${i}`, back: `A${i}` }));
  const p = R.dailyPuzzle({ cards, now: D(2026, 12, 10) }); assert.equal(p.kind, "cards"); assert.equal(p.options.length, 3);
  assert.equal(p.options.find((o) => o.id === p.answer).label, `A${Number(p.question.slice(1))}`);
  assert.equal(R.dailyPuzzle({ cards: cards.slice(0, 2), now }), null);
  const t = R.dailyPuzzle({ tasks: [{ id: "a", title: "B", due: "2026-12-20" }, { id: "b", title: "A", due: "2026-12-12" }, { id: "c", title: "C", due: "2026-12-30" }], now: D(2026, 12, 9) });
  assert.equal(t.kind, "tasks"); assert.equal(t.answer, "b");
  const day = (n) => R.key(now - n * 864e5), habits = [{ id: "bed", label: "Made my bed" }, { id: "water", label: "Water" }, { id: "walk", label: "Walk" }];
  const q = R.remixPuzzle({ habits, done: { [day(1)]: ["bed", "water"], [day(2)]: ["bed", "water"], [day(3)]: ["bed"] }, now });
  assert.equal(q.answer, "walk"); assert.match(q.insight, /You skipped "Walk" 7 times\. That's the one to watch\./);
  assert.equal(R.remixPuzzle({ habits, done: {}, now }), null, "no ticks, no question");
});
test("The Story: sentences from real numbers only, a kind line for an empty week", () => {
  assert.match(R.weeklyStory({ review: { answers: 0 } })[0], /quiet week/);
  const r = { from: now - 6 * 864e5, answers: 40, days: 4, accuracy: 0.8, before: { answers: 30, accuracy: 0.7 }, morning: { n: 20, accuracy: 0.9 }, later: { n: 20, accuracy: 0.7 } };
  const s = R.weeklyStory({ review: r, weather: [{ day: R.key(now - 5 * 864e5), word: "foggy" }, { day: R.key(now - 1 * 864e5), word: "calm" }], now });
  assert.ok(s.length >= 3 && s.length <= 4); assert.match(s[0], /40 cards on 4 days/); assert.match(s[1], /up 10 points/); assert.ok(s.some((l) => /foggy.*calm/.test(l)));
  for (const l of s) assert.doesNotMatch(l, GUILT);
});
test("Forest: a tree per finished session, none lost, practice and empty sessions not counted", () => {
  const f = R.forestFrom([{ kind: "session", at: "2026-12-01T10:00:00Z", detail: { cards: 20 } }, { kind: "session", at: "2026-12-02T10:00:00Z", detail: { cards: 0 } }, { kind: "session", at: "2026-12-03T10:00:00Z", detail: { cards: 9, practice: true } }, { kind: "habit", at: "2026-12-03T10:00:00Z" }]);
  assert.equal(f.total, 1); assert.equal(f.trees[0].size, 2);
});
test("Brain Dump splits lines; celebrations never repeat", () => {
  assert.deepEqual(R.dumpLines("- call landlord\n2) book dentist\n\n x \nrenew railcard"), ["call landlord", "book dentist", "renew railcard"]);
  assert.equal(R.dumpLines("a\nbb\nccc", { max: 2 }).length, 2);
  const c = R.celebration("season_complete", "s1", []); assert.ok(c.ms >= 2000 && c.ms <= 3000);
  assert.equal(R.celebration("season_complete", "s1", [c.mark]), null); assert.equal(R.celebration("nope", "x"), null);
});
test("nothing the rituals say is guilt, a streak or a loss", () => {
  const all = [...R.FIRST_LINES, R.MIRROR_PROMPT, ...Object.values(R.WILDCARDS).map((w) => w.line), ...Object.values(R.CELEBRATIONS).map((c) => c.line),
    ...["returned", "pack", "heavy", "rested", "showed", "small"].map((k) => R.oneWin({ returned: k === "returned", packs: k === "pack", heavy: k === "heavy", rested: k === "rested", sessions: ["returned", "heavy", "showed"].includes(k) ? 1 : 0, habits: k === "small" ? 1 : 0 })?.line || "")];
  for (const l of all) assert.doesNotMatch(l, GUILT, l);
});
test("motion respects reduced motion and Soft mode in the stylesheet", async () => {
  const css = await readFile(new URL("../kit/app/app.css", import.meta.url), "utf8");
  assert.match(css, /prefers-reduced-motion: reduce\) \{ \.fm, \.cele/); assert.match(css, /data-a-soft="on"\] :is\(\.fm/);
  const boot = await readFile(new URL("../kit/core/theme-boot.js", import.meta.url), "utf8"); assert.match(boot, /gradify\.studio/);
});
