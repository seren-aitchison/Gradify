// Workstream 4: search-result features. Flashcard markup (Google's Education Q&A) only for cards visible on the page,
// and US English on the pages written for US students.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { flashcardQuiz } from "../scripts/seo/shell.mjs";

const ld = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => [JSON.parse(m[1])].flat());
const flashQuiz = (html) => ld(html).find((x) => x["@type"] === "Quiz" && x.hasPart?.[0]?.eduQuestionType === "Flashcard");

test("flashcardQuiz: Flashcard questions with answers, empty cards dropped, nothing for no cards", () => {
  const q = flashcardQuiz("Cells flashcards", "Cells", [["What is a cell?", "The basic unit of life."], ["", "x"]]);
  assert.equal(q["@type"], "Quiz"); assert.equal(q.about.name, "Cells"); assert.equal(q.hasPart.length, 1);
  assert.deepEqual(q.hasPart[0], { "@type": "Question", eduQuestionType: "Flashcard", text: "What is a cell?", acceptedAnswer: { "@type": "Answer", text: "The basic unit of life." } });
  assert.equal(flashcardQuiz("x", "y", []), null);
});

test("topic pages: the flashcard markup matches the sample cards shown on the page", () => {
  let checked = 0;
  for (const course of readdirSync("topics", { withFileTypes: true }).filter((d) => d.isDirectory()).slice(0, 8)) {
    for (const u of readdirSync(`topics/${course.name}`).filter((x) => /^u\d+$/.test(x)).slice(0, 3)) {
      const f = `topics/${course.name}/${u}/index.html`; if (!existsSync(f)) continue;
      const html = readFileSync(f, "utf8"), q = flashQuiz(html), shown = [...html.matchAll(/<details class="flash"/g)].length;
      if (!shown) { assert.equal(q, undefined, f); continue; }
      assert.ok(q, `${f} has flashcards but no flashcard markup`);
      assert.equal(q.hasPart.length, shown, f);
      for (const p of q.hasPart) assert.ok(p.text && p.acceptedAnswer.text, f);
      checked++;
    }
  }
  assert.ok(checked >= 5, `only ${checked} topic pages checked`);
});

test("library pages: every listed card is in the flashcard markup", async () => {
  const { libraryPage } = await import("../scripts/seo/library-pages.mjs");
  const p = libraryPage({ id: "1", slug: "cells", title: "Cells", subject: "biology", level: "gcse", cards: [["What is a cell?", "The basic unit of life.", "Cells"], ["What is a nucleus?", "Where DNA is kept.", "Cells"]] }, { supabaseUrl: "https://x", anonKey: "k" });
  const q = p.schema.find((x) => x["@type"] === "Quiz");
  assert.equal(q.hasPart.length, 2); assert.equal(q.hasPart[1].eduQuestionType, "Flashcard");
});

test("pages written for US students are in US English; the rest stay British", () => {
  for (const f of ["tools/gpa-calculator", "tools/final-grade-calculator", "what-is-a-good-gpa", "how-to-take-notes"]) {
    const html = readFileSync(`${f}/index.html`, "utf8");
    assert.match(html, /<html lang="en-US">/, f); assert.match(html, /hreflang="en-US"/, f); assert.match(html, /og:locale" content="en_US"/, f);
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    for (const w of [/\bcolour\b/i, /\borganised\b/i, /\bsummaris/i, /\bpractised\b/i]) assert.doesNotMatch(main, w, `${f}: ${w}`);
  }
  for (const f of ["tools/citation-helper", "harvard-referencing", "lawgradify/sqe"]) assert.match(readFileSync(`${f}/index.html`, "utf8"), /<html lang="en-GB">/, f);
});

test("drug calculations: the standard formulas, unit conversion, rounding and warnings", async () => {
  const { drugCalc, drugQuestion } = await import("../assets/tools-plan.js");
  assert.equal(drugCalc("tablets", { want: "1", wantUnit: "g", have: "500", haveUnit: "mg" }).answer, 2);
  assert.equal(drugCalc("tablets", { want: "0.125", wantUnit: "mg", have: "62.5", haveUnit: "microgram" }).answer, 2);
  assert.match(drugCalc("tablets", { want: "250", wantUnit: "mg", have: "200", haveUnit: "mg" }).warn, /half tablet/);
  assert.equal(drugCalc("tablets", { want: "5", wantUnit: "mg", have: "10", haveUnit: "mg" }).warn, "");
  assert.equal(drugCalc("liquid", { want: "375", wantUnit: "mg", have: "250", haveUnit: "mg", volume: "5" }).answer, 7.5);
  assert.equal(drugCalc("pump", { volume: "1000", hours: "12" }).answer, 83.3);
  assert.equal(drugCalc("drip", { volume: "1000", hours: "8", dropFactor: "20" }).answer, 42);
  assert.equal(drugCalc("weight", { perKg: "15", perKgUnit: "mg", kg: "20" }).answer, 300);
  assert.ok(drugCalc("pump", { volume: "0", hours: "8" }).error);
  for (const k of ["tablets", "liquid", "pump", "drip", "weight"]) for (let i = 0; i < 20; i++) { const q = drugQuestion(k); const r = drugCalc(k, q.f); assert.ok(r.answer > 0 && !r.error, `${k}: ${q.text}`); if (k === "tablets") assert.equal(r.warn, "", q.text); }
});

test("Harvard reference list checker: order, years, links, access dates, duplicates, a and b", async () => {
  const { checkRefList } = await import("../assets/tools-write.js");
  const r = checkRefList(`Kahneman, D. (2011) Thinking, fast and slow. London: Allen Lane.
Nursing and Midwifery Council (2018) The Code. Available at: https://www.nmc.org.uk/standards/code/
Roediger, H. L. and Karpicke, J. D. (2006) 'Test-enhanced learning', Psychological Science, 17(3), pp. 249-255. Available at: https://doi.org/10.1111/j.1467-9280.2006.01693.x
Smith, J. 2020 Something. https://example.org
Smith, J. (2021) A.
Smith, J. (2021) B.
Adams, K. (2019) X.`);
  const by = (n) => r.issues.filter((x) => x.line === n).map((x) => x.problem).join(" ");
  assert.match(by(2), /accessed/); assert.equal(by(3), "");
  assert.match(by(4), /No year/); assert.match(by(4), /Available at/);
  assert.equal(by(5), ""); assert.match(by(6), /a and b/); assert.match(by(7), /alphabetical/);
  assert.equal(checkRefList("Adams, K. (2019) X.\nBrown, L. (2020a) Y.\nBrown, L. (2020b) Z.").issues.length, 0);
});
