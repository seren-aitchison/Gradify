// The fixed tracking list: about 200 searches (data/growth/tracking/queries.csv) that the search plan's targets and its
// 1 February gate are judged on, rechecked every two weeks. This reads Search Console exports and Keyword Planner
// volumes from data/growth/inputs/ (see sources.mjs) and reports, per search and market, where Gradify stands.
//
//   node scripts/growth/tracking.mjs            print the summary by workstream and tier
//   node scripts/growth/tracking.mjs --write    also write data/growth/tracking/report-<date>.csv
//
// Rules: a search marked "both" is judged separately in the UK and the US. Market-filtered data (the API with the
// country dimension, or Queries-UK.csv / Queries-US.csv) is used when present; otherwise the all-countries export is
// used and the report says so in its scope column. A search with no Search Console row has no position: it isn't
// shown, which is recorded as such and never as a number.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { parseTable, gscRows, keywordPlanner } from "./sources.mjs";

export const TRACKING = new URL("../../data/growth/tracking/", import.meta.url);
export const LOCKED = ["1", "2", "3", "4"];

export function loadQueries(file = new URL("queries.csv", TRACKING)) {
  return parseTable(readFileSync(file, "utf8"));
}

/** the latest autocomplete check: { "query|gb": position or null } */
export function latestAutocomplete(dir = TRACKING) {
  if (!existsSync(dir)) return {};
  const f = readdirSync(dir).filter((x) => /^autocomplete-check-.*\.json$/.test(x)).sort().pop();
  return f ? JSON.parse(readFileSync(new URL(f, dir), "utf8")).results : {};
}

const marketsOf = (q) => (q.market === "both" ? ["UK", "US"] : [q.market]);

/** one row per search and market, with Search Console figures summed across pages (position weighted by impressions) */
export function measure(queries, gsc = [], planner = [], autocomplete = {}) {
  const hasCountry = new Set(gsc.filter((r) => r.country).map((r) => r.country));
  const vol = new Map(planner.map((p) => [p.phrase, p]));
  const out = [];
  for (const q of queries) {
    const phrase = q.query.toLowerCase();
    for (const m of marketsOf(q)) {
      const scoped = hasCountry.has(m);
      const rows = gsc.filter((r) => r.query && r.query.toLowerCase() === phrase && (scoped ? r.country === m : !r.country));
      const imp = rows.reduce((a, r) => a + (r.impressions || 0), 0), clicks = rows.reduce((a, r) => a + (r.clicks || 0), 0);
      const position = imp ? Math.round((rows.reduce((a, r) => a + (r.position || 0) * (r.impressions || 0), 0) / imp) * 10) / 10 : null;
      const p = vol.get(phrase);
      out.push({
        id: q.id, query: q.query, market: m, workstream: q.workstream, tier: q.tier, target: q.target, page_status: q.page_status,
        scope: scoped ? m : "all countries", impressions: imp, clicks, position,
        monthly_searches: p?.monthly ?? null, autocomplete: autocomplete[`${phrase}|${m === "UK" ? "gb" : "us"}`] ?? null,
      });
    }
  }
  return out;
}

/** counts by workstream and tier: how many searches are shown at all, and how many are in the top 5, 10 and 20 */
export function summarise(measured) {
  const groups = new Map();
  for (const r of measured) {
    for (const key of [`ws ${r.workstream}`, `tier ${r.tier}`, "all"]) {
      const g = groups.get(key) || { n: 0, shown: 0, top5: 0, top10: 0, top20: 0 };
      g.n++; if (r.position != null) { g.shown++; if (r.position <= 5) g.top5++; if (r.position <= 10) g.top10++; if (r.position <= 20) g.top20++; }
      groups.set(key, g);
    }
  }
  const order = (k) => (k === "all" ? -1 : k.startsWith("ws ") ? (Number(k.slice(3)) || 99) : 100 + ["head", "mid", "long", "brand"].indexOf(k.slice(5)));
  return Object.fromEntries([...groups].sort((a, b) => order(a[0]) - order(b[0])));
}

/** the gate's ranking signal: at least a quarter of the long-tail searches for workstreams 1 to 4 in the top 20 */
export function rankingGate(measured, { share = 0.25 } = {}) {
  const pool = measured.filter((r) => LOCKED.includes(r.workstream) && r.tier === "long");
  const top20 = pool.filter((r) => r.position != null && r.position <= 20).length;
  return { searches: pool.length, top20, share: pool.length ? top20 / pool.length : 0, passes: pool.length > 0 && top20 / pool.length >= share };
}

/**
 * The gate's conversion signal. The verdict is on the locked cohort as a whole (every page of workstreams 1 to 4
 * pooled), so a low-traffic page can't leave the gate in limbo. A page is also judged on its own once it has `min`
 * save prompts; pages below that count only towards the cohort. A judged page under target doesn't fail the gate:
 * it is listed to be fixed before more traffic goes to it. With fewer than `min` prompts in the whole cohort the
 * signal is "not enough data", which isn't a pass: the gate waits two weeks and reads again.
 *   pages: [{ page, prompts, signups }]  (save_prompt_view and sign_up after it, by landing page)
 */
export function conversionGate(pages, { min = 100, target = 0.1 } = {}) {
  const prompts = pages.reduce((a, p) => a + p.prompts, 0), signups = pages.reduce((a, p) => a + p.signups, 0);
  const rate = prompts ? signups / prompts : 0;
  const perPage = pages.map((p) => {
    const r = p.prompts ? p.signups / p.prompts : 0;
    return { page: p.page, prompts: p.prompts, signups: p.signups, rate: r, verdict: p.prompts < min ? "pooled" : r >= target ? "passes" : "fix" };
  });
  const verdict = prompts < min ? "not enough data" : rate >= target ? "passes" : "fails";
  return { prompts, signups, rate, verdict, passes: verdict === "passes", toFix: perPage.filter((p) => p.verdict === "fix").map((p) => p.page), perPage };
}

const csvCell = (v) => (v == null ? "" : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
export function toCsv(rows) {
  const cols = Object.keys(rows[0] || {});
  return [cols.join(","), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(","))].join("\n") + "\n";
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const measured = measure(loadQueries(), gscRows(), keywordPlanner(), latestAutocomplete());
  const s = summarise(measured), g = rankingGate(measured);
  const scope = [...new Set(measured.map((r) => r.scope))].join(", ");
  console.log(`${measured.length} search-market pairs from ${loadQueries().length} searches; Search Console scope: ${scope}`);
  for (const [k, v] of Object.entries(s)) console.log(`${k.padEnd(12)} n ${String(v.n).padStart(3)}  shown ${String(v.shown).padStart(3)}  top 5 ${v.top5}  top 10 ${v.top10}  top 20 ${v.top20}`);
  console.log(`ranking gate: ${g.top20} of ${g.searches} long-tail searches for workstreams 1 to 4 in the top 20 (${Math.round(g.share * 100)}%): ${g.passes ? "passes" : "not yet"}`);
  if (process.argv.includes("--write")) {
    const date = new Date().toISOString().slice(0, 10), f = new URL(`report-${date}.csv`, TRACKING);
    writeFileSync(f, toCsv(measured)); console.log(`wrote data/growth/tracking/report-${date}.csv`);
  }
}
