// The 3D studios (platform/): the function parser, lesson search, and the built data matching the course catalogue.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compile } from "../platform/src/lib/expression.ts";
import { search, lessonUrl } from "../platform/src/lib/universe.ts";

const json = (f) => JSON.parse(readFileSync(new URL(`../${f}`, import.meta.url), "utf8"));
const universe = json("universe/data/universe.json");

test("typed functions follow the usual order of operations", () => {
  const at = (s, x = 2, y = 3, t = 0) => compile(s)(x, y, t);
  assert.equal(at("x + y * 2"), 8);
  assert.equal(at("-x^2"), -4);
  assert.equal(at("(-x)^2"), 4);
  assert.equal(at("2^3^2"), 512);
  assert.equal(at("x^-1"), 0.5);
  assert.equal(at("2x(y + 1)"), 16);
  assert.equal(at("6/x/y"), 1);
  assert.ok(Math.abs(at("sin(pi/2) + ln(e) + sqrt(9) + t", 0, 0, 1) - 6) < 1e-9);
});

test("a function it can't read says why, and nothing is run as code", () => {
  for (const bad of ["", "x +", "sin x", "(x", "x)", "alert(1)", "constructor", "1..2", "__proto__"]) assert.throws(() => compile(bad), Error, bad);
});

test("the universe holds every course and lesson in the catalogue", () => {
  const { courses } = json("kit/api/v1/catalogue.json");
  for (const c of courses.filter((x) => x.page)) {
    const u = universe.courses.find((x) => x.slug === c.slug);
    assert.ok(u, `${c.slug}: run npm run build in platform/`);
    assert.equal(u.units.reduce((a, x) => a + x.lessons.length, 0), c.lessons, c.slug);
  }
});

test("search finds a lesson and links straight to it", () => {
  const [first] = search(universe, "atomic orbitals");
  assert.equal(first.lesson[1], "Atomic orbitals");
  assert.equal(lessonUrl(first.course, first.lesson[0]), `${first.course.page}#/lesson/${first.lesson[0]}`);
  assert.deepEqual(search(universe, "a"), []);
  assert.deepEqual(search(universe, "zzzzqqq"), []);
});
