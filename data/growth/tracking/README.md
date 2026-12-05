# Fixed tracking list

The searches the search plan (https://claude.ai/artifact/LxdgFCYz8s98YxFahnVV6T) is measured on. They are rechecked
every two weeks, and they decide the 1 February 2027 gate.

## The list

`queries.csv` has 189 searches, which make 270 search-market pairs. A search marked `both` is judged separately in the UK and the US.

| Workstream | Searches | Pages |
|---|---|---|
| 1 Study-tool landing pages | 65 | 8 planned pages, plus the existing revision timetable generator |
| 2 US finals tools | 36 | citation, GPA, final-grade and weighted-grade tools (existing); good-GPA and note-taking pages (planned) |
| 3 UK university and professional | 49 | Harvard referencing, dissertation, literature review, SQE and NMC Code pages (planned); citation, degree classification and nursing pages (existing) |
| 4 Search features | 13 | equation tools that get MathSolver markup (existing) |
| Brand | 5 | home page |
| 5 to 13 | 21 | watch only: a baseline taken before anything is unlocked |

Tiers follow the plan's targets:

- `long`: top 5 in 3 to 6 months.
- `mid`: top 10 in 6 to 12 months.
- `head`: tracked, not promised.

## Evidence

Every non-brand search was suggested by Google autocomplete in its own market on 5 Dec 2026. This shows that people
really search for it. `autocomplete-check-2026-12-05.json` records the position at which Google suggested it, and
`tests/tracking.test.mjs` keeps it that way. Gradify's brand searches, apart from "gradify" and "gradify app", aren't
suggested yet.

## Baseline

`baseline-2026-12-05.csv` comes from the Search Console export for the 3 months to 30 Nov 2026, covering all countries.

- Only 5 of the 189 searches had any impressions: "gradify" (position 5.6), "gradify app" (6.3), "getgradify" (1),
  "news2" (35) and "degree classification calculator" (65.5).
- Everything else starts from "not shown". That is recorded as no position, never as a number.

The export doesn't split by country, so the `scope` column says "all countries". For the per-market baseline, use one of these:

- Search Console → Performance → add a Country filter (United Kingdom, then United States) → Export. Save the files
  as `data/growth/inputs/Queries-UK.csv` and `Queries-US.csv`.
- Or `GSC_ACCESS_TOKEN=… node scripts/growth/gsc-fetch.mjs --dimensions query,page,country`.

## Keyword Planner

`keyword-planner-uk.txt` has 150 searches and `keyword-planner-us.txt` has 120. Paste each into Keyword Planner → Get
search volume and forecasts, with the location set to that country. This needs no ad spend. Download the result as
`data/growth/inputs/keyword-planner-uk.csv` or `-us.csv`, and the monthly searches appear in the next report.

## Running it

```
node scripts/growth/tracking.mjs            # summary by workstream and tier, and the ranking gate
node scripts/growth/tracking.mjs --write    # also writes report-<date>.csv here
```

## The gate (scripts/growth/tracking.mjs)

**Ranking:** at least a quarter of the long-tail searches for workstreams 1 to 4 are in the top 20.

**Conversion** (`conversionGate`): at least 10% of save prompts lead to an account.

- It is judged on the locked cohort as a whole, so one page with 80 prompts can't leave the gate stuck.
- A page is also judged on its own once it has 100 prompts. A busy page under 10% is listed to fix; it doesn't fail a cohort that passes.
- If the whole cohort has fewer than 100 prompts, the result is "not enough data". That isn't a pass: the gate reads again two weeks later.
- This needs the `save_prompt_view` event, which is built with workstream 1.
