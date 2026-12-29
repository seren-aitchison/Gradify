# Fixed tracking list

The searches the search plan (https://claude.ai/artifact/LxdgFCYz8s98YxFahnVV6T) is measured on. They are rechecked
every two weeks, and they decide the 1 February 2027 gate.

## The list

`queries.csv` has 189 searches, which make 270 search-market pairs. A search marked `both` is judged separately in the UK and the US.

| Workstream | Searches | Pages |
|---|---|---|
| 1 Study-tool landing pages | 65 | PDF, notes and PowerPoint to flashcards, study guide maker, YouTube to flashcards, lecture notes to mind map, Quizlet alternatives and the revision timetable generator; AI flashcard maker on hold (below) |
| 2 US finals tools | 36 | citation, GPA, final-grade and weighted-grade tools (existing); good-GPA and note-taking pages (planned) |
| 3 UK university and professional | 49 | Harvard referencing, dissertation, literature review, SQE and NMC Code pages (planned); citation, degree classification and nursing pages and the NEWS2 calculator (existing) |
| 4 Search features | 13 | equation tools that get MathSolver markup (existing) |
| Brand | 5 | home page |
| 5 to 13 | 21 | watch only: a baseline taken before anything is unlocked |

Tiers follow the plan's targets:

- `long`: top 5 in 3 to 6 months.
- `mid`: top 10 in 6 to 12 months.
- `head`: tracked, not promised.

**On hold:** the 11 "AI flashcard maker" searches. Gradify AI hasn't launched, and the free flashcard maker runs on the
device without AI. A page aimed at those searches would claim something Gradify doesn't do yet, so it waits for the
launch. Until then the searches stay on the list as a baseline.

## Evidence

Every non-brand search was suggested by Google autocomplete in its own market on 5 Dec 2026. This shows that people
really search for it. `autocomplete-check-2026-12-05.json` records the position at which Google suggested it, and
`tests/tracking.test.mjs` keeps it that way. Gradify's brand searches, apart from "gradify" and "gradify app", aren't
suggested yet.

## Baseline

`baseline-2026-12-05.csv` comes from Search Console exports for the last 28 days to 5 Dec 2026, one filtered to the
United Kingdom and one to the United States. The `scope` column says which market each figure is from.

- 8 of the 270 search-market pairs had any impressions:
  - "gradify": UK 4.4, US 6.8
  - "getgradify": US 1
  - "speed distance time calculator": US 5
  - "what do i need on my final": US 30.8
  - "news2": UK 53
  - "degree classification calculator": UK 65.5
  - "quizlet alternatives": US 78.7
- Ranking gate: 1 of the 144 long-tail searches for workstreams 1 to 4 is in the top 20.
- Across the whole site in those 28 days:

  | Market | Impressions | Clicks | Average position |
  |---|---|---|---|
  | UK | 3,978 | 6 | 48.4 |
  | US | 4,450 | 5 | 48.1 |
  | All countries | 32,121 | 28 | 32.2 |

- Positions 1 to 5 had 2.6% of UK impressions and 2.3% of US impressions, across each export's top 1,000 searches.
- `baseline-2026-11-30-all-countries.csv` is the earlier baseline from the 3-month export, which isn't split by country.

To refresh it, use one of these:

- Search Console → Performance → Last 28 days → add a Country filter → Export, saved as
  `data/growth/inputs/Queries-UK.csv` and `Queries-US.csv`. The export holds only the top 1,000 searches for each country.
- Or `GSC_ACCESS_TOKEN=… node scripts/growth/gsc-fetch.mjs --dimensions query,page,country`, which has no
  1,000-search limit.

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
