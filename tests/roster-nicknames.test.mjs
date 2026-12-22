// The "Class list to nicknames" tool (assets/roster-nicknames.js, tools/class-list-nicknames/).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseNames, makeNicknames, toCsv, LIMITS } from "../assets/roster-nicknames.js";

test("reads First Last, Last First and a CSV with name columns", () => {
  assert.deepEqual(parseNames("Sam Taylor\nLi Wei").names, [{ first: "Sam", last: "Taylor" }, { first: "Li", last: "Wei" }]);
  assert.deepEqual(parseNames("Taylor, Sam\n\"Okafor, Amara\"").names, [{ first: "Sam", last: "Taylor" }, { first: "Amara", last: "Okafor" }]);
  assert.deepEqual(parseNames("Legal forename,Legal surname,Form\nSam,Taylor,10A").names, [{ first: "Sam", last: "Taylor" }]);
  assert.deepEqual(parseNames("Name\nCher").names, [{ first: "Name", last: "" }, { first: "Cher", last: "" }]);
});
test("skips empty lines and caps the list", () => {
  assert.equal(parseNames("\n\n  \n").names.length, 0);
  const big = Array.from({ length: LIMITS.names + 5 }, (_, i) => `A${"x".repeat(i % 5)} B`).join("\n");
  const r = parseNames(big); assert.equal(r.names.length, LIMITS.names); assert.equal(r.skipped, 5);
});
test("nicknames are unique and keep first name plus initial", () => {
  const { names } = parseNames("Sam Taylor\nSam Thompson\nAmara Okafor\nLi Wei\nSam Taylor");
  const n = makeNicknames(names).map((r) => r.nick);
  assert.deepEqual(n, ["Sam T", "Sam Th", "Amara O", "Li W", "Sam Ta"]);
  assert.equal(new Set(n.map((x) => x.toLowerCase())).size, n.length);
});
test("first-name-only mode, and names with no surname", () => {
  assert.deepEqual(makeNicknames(parseNames("Sam Taylor\nSam Thompson\nCher").names, { mode: "first" }).map((r) => r.nick), ["Sam", "Sam T", "Cher"]);
});
test("many clashing names still end up unique", () => {
  const names = Array.from({ length: 30 }, () => ({ first: "Al", last: "Bo" }));
  const n = makeNicknames(names).map((r) => r.nick.toLowerCase());
  assert.equal(new Set(n).size, 30);
});
test("the CSV quotes cells and defuses spreadsheet formulas", () => {
  const csv = toCsv([{ first: "=cmd", last: "A,B", nick: "=cmd A" }]);
  assert.match(csv, /^Name,Nickname\r\n/); assert.match(csv, /"'=cmd A,B",'=cmd A\r\n$/);
});
test("the tool page is published and in the tools sitemap, and the page keeps no names", () => {
  const page = readFileSync(new URL("../tools/class-list-nicknames/index.html", import.meta.url), "utf8");
  assert.match(page, /data-mod="roster-nicknames"/); assert.match(page, /data-roster-download/);
  assert.ok(readFileSync(new URL("../sitemaps/tools.xml", import.meta.url), "utf8").includes("/tools/class-list-nicknames/"));
  assert.ok(!/localStorage|sessionStorage/.test(readFileSync(new URL("../assets/roster-nicknames.js", import.meta.url), "utf8").replace(/\/\/.*$/gm, "")), "no storage");
});
