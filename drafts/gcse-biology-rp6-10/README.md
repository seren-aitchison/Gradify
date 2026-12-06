# GCSE Biology required practicals 6–10: held drafts

Checked lesson drafts for AQA 8461 RP6–RP10, held back because the track test
requires lessons in specification topic order (topics 4.4, 4.5 and 4.7 come
after 4.3, which had no lessons yet). Not for merging as-is: this folder is a
holding area, not part of the site.

- `lessons/rp6.txt` … `rp10.txt`: notes-format lessons. Each passed
  `ship-lessons.mjs check`, the exam self-marking checks, and the 8-word
  overlap check against the specification and the AQA practical handbook.
- `diagram-specs/`: 19 diagram specs (flow and graph), built and validated
  except for the "lesson exists" checks, which pass once the lessons publish.
- `make-diagram-specs.mjs`: the script that wrote the specs (also writes the
  three RP5 ones already on main).

To publish, once the preceding topics have lessons:
1. Copy `diagram-specs/*.json` into `kit/diagrams/specs/`.
2. Renumber each lesson's `EXAM…#biology-u15-NN-eK` ids to the next free u15 ids.
3. Concatenate the lessons and run `node scripts/content/ship-lessons.mjs check|publish <batch> --subject biology`.
4. Each RP's map link holds one confirmed lesson; check none is already confirmed elsewhere.
5. Bump the lesson count in `tests/content.test.mjs`, run engine refresh and rebuild, then the tests.

The one unverified fact (dark-grown seedlings becoming tall and pale) is
deliberately not claimed in RP8.
