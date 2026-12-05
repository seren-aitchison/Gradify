# Search demand research

What UK and US students search for, measured 5 Dec 2026, behind the Student Search Audit
(https://claude.ai/artifact/LxdgFCYz8s98YxFahnVV6T).

- `autocomplete-2026-12-05.json`: Google autocomplete suggestions for 146 seed searches (UK `gl=gb`, US `gl=us`), each seed
  and seed + a to z, scored by suggestion position. Strongest suggestions first per seed.
- `trends-2026-12-05.json`: Google Trends relative interest for 108 searches, last 12 months, with each search's peak
  week. UK values are against "gcse revision" = 100, US against "gpa calculator" = 100: they compare within a
  country only, and are not volumes (Keyword Planner gives volumes).
- `mine.py`, `mine2.py`, `trends.py`: the collectors. They need `suggestqueries.google.com` and `trends.google.com`
  allowed in the session's network (added to the Gradify environment on 5 Dec 2026).

Re-run to measure change: `python3 -I mine.py raw.json`, then `python3 -I trends.py GB "gcse revision" out.json < terms.txt`.
