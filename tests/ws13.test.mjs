// Workstream 13: results season pages and the refreshed UCAS points calculator.
import { test } from "node:test";
import assert from "node:assert/strict";
import { ws13Pages, DAYS, POST_RESULTS, SRC } from "../scripts/seo/ws13.mjs";
import { UCAS, ucasPoints } from "../assets/tools-plan.js";

const weekday = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });

test("2027 results days and Clearing dates match JCQ and UCAS, on the right weekdays", () => {
  assert.equal(DAYS.aLevel, "2027-08-12"); assert.equal(weekday(DAYS.aLevel), "Thursday");
  assert.equal(DAYS.gcse, "2027-08-19"); assert.equal(weekday(DAYS.gcse), "Thursday");
  assert.equal(DAYS.clearingOpens, "2027-07-02"); assert.equal(weekday(DAYS.clearingOpens), "Friday");
  assert.equal(DAYS.lastClearingChoice, "2027-10-18"); assert.equal(weekday(DAYS.lastClearingChoice), "Monday");
  assert.deepEqual(POST_RESULTS.map((r) => r[1]), ["2027-08-19", "2027-08-26", "2027-09-02", "2027-09-24"]);
});

test("every page states its date in the title and the opening answer, and cites official sources", () => {
  const pages = ws13Pages();
  assert.equal(pages.length, 4);
  for (const p of pages) {
    assert.ok(p.title.length <= 60, `${p.path} title ${p.title.length}`);
    assert.ok(p.description.length <= 155, `${p.path} description ${p.description.length}`);
    assert.ok(!/\son[a-z]+=/i.test(p.body), `${p.path} has an inline handler`);
    assert.match(p.body, /<h2 id="sources">Sources<\/h2>/);
    const hosts = [...p.body.matchAll(/href="https:\/\/([^/"]+)/g)].map((m) => m[1]);
    assert.ok(hosts.every((h) => /(jcq\.org\.uk|aqa\.org\.uk|ocr\.org\.uk|pearson\.com|eduqas\.co\.uk|wjec\.co\.uk|ucas\.com|gov\.uk)$/.test(h)), `${p.path}: ${hosts}`);
  }
  const by = Object.fromEntries(pages.map((p) => [p.path, p]));
  assert.match(by["a-level/results-day/index.html"].body, /Thursday 12 August/);
  assert.match(by["gcse/results-day/index.html"].body, /Thursday 19 August/);
  assert.match(by["a-level/clearing/index.html"].body, /Friday 2 July 2027/);
  for (const k of ["aqaGB", "ocrGB", "pearsonGB", "eduqasGB", "wjecGB"]) assert.ok(by["gcse/grade-boundaries/index.html"].body.includes(SRC[k][0]), k);
});

test("no grade boundary numbers are copied onto the boundaries page", () => {
  const body = ws13Pages().find((p) => p.path === "gcse/grade-boundaries/index.html").body;
  assert.doesNotMatch(body, /grade 9:?\s*\d{2,}|\b\d{2,3}\s*marks? for (a|grade)/i);
});

test("UCAS points match the 2027 Tariff tables, including T Levels", () => {
  assert.deepEqual(UCAS["A level"], { "A*": 56, A: 48, B: 40, C: 32, D: 24, E: 16 });
  assert.deepEqual(UCAS["AS level"], { A: 20, B: 16, C: 12, D: 10, E: 6 });
  assert.deepEqual(UCAS.EPQ, { "A*": 28, A: 24, B: 20, C: 16, D: 12, E: 8 });
  assert.deepEqual(UCAS["Scottish Higher"], { A: 33, B: 27, C: 21, D: 15 });
  assert.deepEqual(UCAS["Scottish Advanced Higher"], { A: 56, B: 48, C: 40, D: 32 });
  assert.deepEqual(UCAS["T Level"], { "Distinction*": 168, Distinction: 144, Merit: 120, "Pass (core A* to C)": 96, "Pass (core D or E)": 72 });
  assert.equal(UCAS["BTEC Extended Diploma"]["D*D*D*"], 168); assert.equal(UCAS["BTEC Extended Diploma"].PPP, 48);
  assert.equal(ucasPoints(["T Level|Merit", "EPQ|A"]).total, 144);
});
