// The lesson template (prompts/lesson-template.md) and its checker (scripts/content/template-check.mjs): the example
// meets the template, the checker catches each way a writing model is likely to miss it, and the example works in
// every place the template promises (Learn mode's steps, the topic check, the search snippet).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseNotes } from "../kit/course/notes.js";
import { lessonFlow, lessonSteps } from "../kit/course/blocks.js";
import { templateProblems, checkText } from "../scripts/content/template-check.mjs";

const EXAMPLE = readFileSync(new URL("../prompts/examples/template--prokaryotic-cells.txt", import.meta.url), "utf8");
const fails = (text) => checkText(text).flatMap((x) => x.problems.filter((p) => p.level === "fail").map((p) => p.msg));
const edit = (from, to) => { assert.ok(EXAMPLE.includes(from), `example has "${from.slice(0, 40)}"`); return EXAMPLE.replace(from, to); };

test("the example lesson meets the template", () => {
  assert.deepEqual(fails(EXAMPLE), []);
});

test("the example works as the template promises: a check in every block, practice, a final check", () => {
  const [L] = parseNotes(EXAMPLE), F = lessonFlow(L), { steps } = lessonSteps(L);
  assert.equal(F.version, 2);
  assert.ok(F.blocks.every((B) => B.checks.length === 1 && B.checks[0].basis === "placed"));
  assert.ok(F.practise.length >= 1);
  assert.ok(F.prove.length >= 2 && F.prove.every((q) => q.d === 3));
  assert.deepEqual(steps.map((s) => s.kind).filter((k, i, a) => a.indexOf(k) === i), ["orient", "block", "practise", "consolidate", "prove", "next"]);
  // no per-lesson "what do you already know?": that's the topic check's job now
  assert.ok(!steps.some((s) => s.kind === "diagnose"));
});

test("the checker catches what a writing model is likely to miss", () => {
  const cases = [
    [edit("H: Genes without a nucleus @2", "H: Genes without a nucleus"), /isn't tagged with the objective/],
    [edit("S: Prokaryotic cells are cells", "S: This lesson is about prokaryotic cells, which are cells"), /starts with "This lesson"/],
    [edit("| A nucleus :: Prokaryotes have no nucleus; their DNA sits in the nucleoid without a membrane around it.", "| A nucleus"), /every wrong option needs its own reason/],
    [edit("M1@1: Which of these is found in every prokaryotic cell? | Ribosomes |", "M1@1: Which of these is found in every prokaryotic cell? | Ribosomes, the small particles found throughout the cytoplasm of every living cell that join amino acids into proteins |"), /much the longest option/],
    [edit("K: Small size gives a large surface area", "P: Small size gives a large surface area"), /has no key point/],
    [EXAMPLE.replace(/^HOOK: .*\n/gm, ""), /no HOOK/],
    [EXAMPLE.replace(/^ALT: .*\n/gm, ""), /no ALT/],
  ];
  for (const [text, want] of cases) assert.ok(fails(text).some((m) => want.test(m)), `${want}: got ${JSON.stringify(fails(text))}`);
});

test("a block's check must be inside it, and an objective needs a level 2 question for the topic check", () => {
  // move block 3's check to the end of the lesson: the block loses its check
  const line = EXAMPLE.match(/^M2@3: .*$/m)[0];
  const moved = EXAMPLE.replace(line + "\n", "").replace(/^EV: /m, `${line}\nEV: `);
  assert.ok(fails(moved).some((m) => /block 3 .* has no check question inside it/.test(m)), JSON.stringify(fails(moved)));
  const noM2 = EXAMPLE.replace(/^M2@4:/m, "M1@4:");
  assert.ok(fails(noM2).some((m) => /objective 4 has no level 2/.test(m)));
});

test("the lead's first sentence fits a search snippet", () => {
  const long = edit("S: Prokaryotic cells are cells with no nucleus and no membrane-bound organelles: the bacteria and archaea.", "S: Prokaryotic cells are cells with no nucleus and no membrane-bound organelles, the bacteria and the archaea, which between them live in almost every habitat on Earth, from boiling springs to the human gut.");
  assert.ok(fails(long).some((m) => /search snippet/.test(m)));
});

test("templateProblems takes a parsed lesson and returns levelled problems", () => {
  const [L] = parseNotes(EXAMPLE);
  for (const p of templateProblems(L)) assert.ok(["fail", "warn"].includes(p.level));
});
