import { test } from "node:test";
import assert from "node:assert/strict";
import { loadQueries, measure, summarise, rankingGate, conversionGate, latestAutocomplete, LOCKED } from "../scripts/growth/tracking.mjs";

const Q = loadQueries();

test("the tracking list: about 200 unique searches, each tagged and aimed at a page", () => {
  assert.ok(Q.length >= 180 && Q.length <= 220, `${Q.length} searches`);
  const seen = new Set();
  for (const q of Q) {
    assert.ok(!seen.has(q.query), `duplicate: ${q.query}`); seen.add(q.query);
    assert.equal(q.query, q.query.toLowerCase().trim(), q.query);
    assert.ok(["UK", "US", "both"].includes(q.market), q.query);
    assert.ok(["head", "mid", "long", "brand"].includes(q.tier), q.query);
    assert.ok(["existing", "planned", "not started", "on hold"].includes(q.page_status), q.query);
    if (!["not started"].includes(q.page_status)) assert.match(q.target, /^\/([a-z0-9-]+\/)*$/, q.query);
  }
  // most of the list is the four locked workstreams; later ones started as watch-only baselines and gain a page as
  // their workstream ships (the owner unlocked 5 to 13 on 7 Dec 2026). The gate still measures 1 to 4 only.
  assert.ok(Q.filter((q) => LOCKED.includes(q.workstream)).length / Q.length > 0.8);
  for (const q of Q.filter((x) => !LOCKED.includes(x.workstream) && x.workstream !== "brand")) assert.ok(["not started", "existing"].includes(q.page_status), q.query);
});

test("existing target pages exist in the site", async () => {
  const { existsSync } = await import("node:fs");
  for (const q of Q.filter((x) => x.page_status === "existing" && x.target !== "/")) assert.ok(existsSync(new URL(`..${q.target}index.html`, import.meta.url)), q.target);
});

test("every non-brand search was suggested by Google autocomplete in its market", () => {
  const ac = latestAutocomplete();
  for (const q of Q.filter((x) => x.tier !== "brand")) {
    for (const gl of q.market === "both" ? ["gb", "us"] : [q.market === "UK" ? "gb" : "us"]) assert.ok(ac[`${q.query}|${gl}`] != null, `${q.query} (${gl})`);
  }
});

test("measure: market-filtered data wins over all-countries data, and no row means no position", () => {
  const qs = [{ id: "q1", query: "pdf to flashcards", market: "both", workstream: "1", tier: "head", target: "/", page_status: "planned" },
    { id: "q2", query: "gpa calculator", market: "US", workstream: "2", tier: "head", target: "/", page_status: "existing" }];
  const gsc = [
    { query: "pdf to flashcards", country: "UK", impressions: 30, clicks: 1, position: 8 },
    { query: "pdf to flashcards", country: "UK", impressions: 10, clicks: 0, position: 12 },
    { query: "pdf to flashcards", country: null, impressions: 500, clicks: 9, position: 3 },
  ];
  const m = measure(qs, gsc);
  const uk = m.find((r) => r.query === "pdf to flashcards" && r.market === "UK");
  assert.equal(uk.scope, "UK"); assert.equal(uk.impressions, 40); assert.equal(uk.position, 9);
  const us = m.find((r) => r.query === "pdf to flashcards" && r.market === "US");
  assert.equal(us.scope, "all countries"); assert.equal(us.position, 3);
  const gpa = m.find((r) => r.query === "gpa calculator");
  assert.equal(gpa.position, null); assert.equal(gpa.impressions, 0);
  const s = summarise(m);
  assert.equal(Object.keys(s)[0], "all"); assert.equal(s.all.n, 3); assert.equal(s.all.top10, 2); assert.equal(s.all.top5, 1);
});

test("ranking gate: a quarter of the long-tail searches for workstreams 1 to 4 in the top 20", () => {
  const row = (ws, tier, position) => ({ workstream: ws, tier, position });
  assert.equal(rankingGate([row("1", "long", 15), row("2", "long", null), row("3", "long", 40), row("4", "long", 25)]).passes, true);
  assert.equal(rankingGate([row("1", "long", 21), row("2", "long", null), row("5", "long", 1), row("1", "head", 2)]).passes, false);
});

test("conversion gate: judged on the cohort; low-traffic pages pool, busy pages are judged alone", () => {
  // 80 prompts on one tool doesn't strand the gate: the cohort has 180
  const g = conversionGate([{ page: "/pdf-to-flashcards/", prompts: 80, signups: 6 }, { page: "/tools/gpa-calculator/", prompts: 100, signups: 14 }]);
  assert.equal(g.verdict, "passes"); assert.equal(g.prompts, 180);
  assert.deepEqual(g.perPage.map((p) => p.verdict), ["pooled", "passes"]);
  // a busy page under target is flagged for fixing without failing a cohort that passes
  const h = conversionGate([{ page: "/a/", prompts: 300, signups: 40 }, { page: "/b/", prompts: 120, signups: 6 }]);
  assert.equal(h.verdict, "passes"); assert.deepEqual(h.toFix, ["/b/"]);
  assert.equal(conversionGate([{ page: "/a/", prompts: 200, signups: 10 }]).verdict, "fails");
  const thin = conversionGate([{ page: "/a/", prompts: 60, signups: 30 }]);
  assert.equal(thin.verdict, "not enough data"); assert.equal(thin.passes, false);
});
