// The trust and search surface (docs/STRATEGY-BUILD-PLAN.md, batch 2): exam traps by board and paper, the public
// "Check a flashcard" tool, the Source-checked line on shared packs, the Verified page's honest counts, the pricing
// page's structured data matching the real price, and the funnel events being consent-gated.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { splitPit } from "../scripts/seo/programmatic.mjs";
import { checkCard, CARD_ISSUES } from "../assets/tools-write.js";
import { packData, cardsFrom, encodePack, decodePack } from "../kit/data/share-pack.js";
import { verifiedRows, verifiedPages } from "../scripts/seo/verified.mjs";
import { PLAN_PRICES, PLUS_ON_SALE, PRO_ON_SALE } from "../kit/data/billing.js";

const read = (f) => readFile(new URL(`../${f}`, import.meta.url), "utf8");

test("an exam trap splits into the wrong idea and the right one, or not at all", () => {
  assert.deepEqual(splitPit('"Bacteria have no DNA, because they have no nucleus." Every living cell has DNA.'), { wrong: "Bacteria have no DNA, because they have no nucleus.", right: "Every living cell has DNA." });
  assert.deepEqual(splitPit("“Enzymes are killed by heat.” They're denatured: the active site changes shape."), { wrong: "Enzymes are killed by heat.", right: "They're denatured: the active site changes shape." });
  assert.equal(splitPit("Remember the units."), null);
});

test("paper trap pages: flashcard Quiz schema aligned to the board and paper, only from confirmed maps", async () => {
  for (const p of ["aqa-gcse-biology-paper-1", "aqa-gcse-biology-paper-2", "aqa-a-level-biology-paper-1", "aqa-a-level-biology-paper-2"]) {
    const html = await read(`exam-traps/${p}/index.html`);
    const quiz = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).flatMap((x) => x["@graph"] || [x]).find((x) => x["@type"] === "Quiz");
    assert.ok(quiz, `${p}: a Quiz`);
    assert.ok(quiz.hasPart.length >= 6 && quiz.hasPart.every((q) => q.eduQuestionType === "Flashcard" && q.acceptedAnswer?.text), `${p}: flashcard questions with answers`);
    assert.ok(quiz.educationalAlignment.some((a) => a.educationalFramework?.startsWith("AQA")), `${p}: aligned to the board`);
    assert.match(html, /Checked against the evidence/);
  }
  // AQA GCSE Chemistry's mapping is still only proposed: no paper pages until it's confirmed
  await assert.rejects(read("exam-traps/aqa-gcse-chemistry-paper-1/index.html"));
  assert.match(await read("exam-traps/index.html"), /href="\/exam-traps\/aqa-gcse-biology-paper-1\/"/);
});

test("check a flashcard: supported, partly, or not in the notes, with the line it came from", () => {
  const notes = "Animal cells contain a nucleus, cytoplasm and mitochondria. Mitochondria are the site of aerobic respiration, which releases energy. Ribosomes are where protein synthesis happens.";
  const ok = checkCard("What does the mitochondrion do?", "It is the site of aerobic respiration, which releases energy.", notes);
  assert.equal(ok.verdict, "supported");
  assert.match(ok.line, /^Mitochondria are the site of aerobic respiration/);
  const part = checkCard("Is the mitochondrion where respiration happens?", "It is the site of anaerobic respiration.", notes);
  assert.equal(part.verdict, "partly");
  assert.ok(part.issues.includes("yes-no") && CARD_ISSUES["yes-no"], "a yes/no question is flagged, in words");
  assert.equal(checkCard("Where does photosynthesis happen?", "Chloroplasts in leaf cells", notes).verdict, "missing");
  assert.equal(checkCard("Q", "", notes).verdict, "empty");
  assert.equal(checkCard("Q", "A", "").verdict, "empty");
});

test("a shared pack says how many cards were source-checked, and a forged count is dropped", async () => {
  const cards = [{ front: "a?", back: "A", grounded: "yes" }, { front: "b?", back: "B", grounded: "partly" }, { front: "c?", back: "C", grounded: "yes" }];
  assert.equal(packData("T", cards).g, 2);
  assert.equal(packData("T", [{ front: "x", back: "y" }]).g, undefined, "course or hand-made cards say nothing about checking");
  assert.deepEqual((await decodePack(await encodePack("T", cards))).checked, { n: 2, of: 3 });
  assert.equal(cardsFrom({ v: 1, t: "T", c: [["a", "b"]], g: 9 }).checked, undefined, "more checked than cards is ignored");
  assert.equal(cardsFrom({ v: 1, t: "T", c: [["a", "b"]], g: "1" }).checked, undefined);
  const page = await read("pack.html");
  assert.match(page, /Source-checked/);
  assert.match(page, /pack\.checked\?\.n/, "the badge shows only when some cards were checked");
});

test("the Verified page counts from the course files and claims nothing it can't show", async () => {
  const rows = await verifiedRows(), [page] = await verifiedPages();
  assert.ok(rows.length > 20);
  for (const r of rows) assert.equal(r.verified, r.units > 0 && r.signed === r.units, `${r.slug}: Verified means every unit signed off`);
  const done = rows.filter((r) => r.verified).length;
  assert.match(page.body, done ? new RegExp(`${done} Gradify course`) : /No Gradify course is Verified yet/);
  assert.doesNotMatch(page.body, /\bby (\d{1,2} )?(January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d/, "no target date (decision D5)");
  assert.match(page.body, /data-verified-join/);
  assert.match(await read("assets/seo.js"), /Verified: \$\{subject\}/);
});

test("pricing's structured data offers only what's on sale, at the real price", async () => {
  const html = await read("pricing.html");
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json" data-pricing-schema>([\s\S]*?)<\/script>/)[1]);
  const names = ld.offers.map((o) => o.name);
  assert.ok(names.includes("Free"));
  assert.equal(names.includes("Gradify Pro"), PLUS_ON_SALE);
  assert.equal(names.includes("Gradify Ultra"), PRO_ON_SALE);
  const pro = ld.offers.find((o) => o.name === "Gradify Pro");
  if (pro) assert.equal(Number(pro.price), PLAN_PRICES.plus.month / 100);
  // a Product with an Offer per plan you can buy, written from kit/data/pricing-page.js by scripts/build-pricing.mjs
  assert.ok([].concat(ld["@type"]).includes("Product"));
  for (const o of ld.offers) { assert.equal(o["@type"], "Offer"); assert.equal(o.availability, "https://schema.org/InStock"); assert.equal(o.priceCurrency, "GBP"); }
  assert.match(html, /Why Gradify Pro costs £10: built with AI, checked against the evidence/);
});

test("the funnel events are consent-gated and documented", async () => {
  const main = await read("kit/app/main.js"), pricing = await read("pricing.html"), doc = await read("docs/ANALYTICS.md");
  assert.match(main, /gradifyConsent\?\.event\("notes_pack_completed"/);
  assert.match(pricing, /gradifyConsent\?\.event\(sub\?\.status === "trialing" \? "pro_trial_started" : "subscription_upgraded"/);
  for (const e of ["notes_pack_completed", "pro_trial_started", "subscription_upgraded"]) assert.match(doc, new RegExp(`\`${e}\``));
});
