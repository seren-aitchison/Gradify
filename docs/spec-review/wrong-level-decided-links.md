# Decided links to lessons written for another level (follow-up, not fixed)

Found by `node scripts/curriculum/level-audit.mjs` (25 Dec 2026 run). These are existing AI-confirmed links in the mapping store. None was changed. They are logged here so they can be audited in their own pass, apart from the Computer Science review.

| Specification | Lesson (level) | Statements it is linked to |
|---|---|---|
| AQA GCSE Biology | u15-224 Hypertension, COPD and digestive disorders (A level) | 4.2.2.1.a |
| AQA GCSE Biology | u15-227 Sac-like guts and tube guts (A level) | 4.2.2.1.a |
| AQA GCSE Chemistry | u21-131 Action of anticancer drugs (A level) | 4.10.1.2.a to f, 4.10.1.2.RP8 |
| AQA GCSE Chemistry | u21-132 Organic synthesis (A level) | 4.10.1.3.a to c, 4.10.1.4.a to f |
| AQA GCSE Chemistry | u21-133 Nuclear magnetic resonance spectroscopy (A level) | 4.10.2.1.a, b, 4.10.2.2.a to e |
| AQA A level Chemistry | u21-71 Ceramics, polymers and composites (GCSE) | 3.1.1.1.a to c |
| AQA A level Chemistry | u21-72 The Haber process (GCSE) | 3.1.1.2.a to g |
| AQA A level Chemistry | u21-73 Production and uses of NPK fertilisers (GCSE) | 3.1.1.3.a to c |

Notes for the audit:

- The three GCSE Chemistry lessons declare only A level requirements (for example `aqa-a-level-chemistry:3.3.14.a`), so the GCSE links came from the matcher and an AI reviewer, not from the lessons. They are the likeliest to be wrong: NMR spectroscopy and organic synthesis are not GCSE content.
- The A level Chemistry lessons are GCSE-tagged lessons that declare GCSE requirements, and are linked to A level statements by the store. A level may need its own, deeper lesson.
- GCSE Biology's two lessons also declare other boards' A level requirements; 4.2.2.1.a is the only GCSE statement they are linked to.
- Fixing these (revoke or re-decide the links) is a mapping-store change, which needs the owner's go-ahead. The generated `LINKS` would change with it.

## Fixed on 27 Dec 2026

Cause found: for the six Chemistry lessons the store held an old duplicate entry beside the right one (for example 3.1.1.1.a listed u21-71 Ceramics, polymers and composites beside u21-74 Protons, neutrons and electrons). The lessons were renumbered and the old entries stayed behind, linking GCSE statements to A level lessons and the reverse. The lessons' own requirement lines name only the right one, so `scripts/curriculum/reconcile-published.mjs --apply` removed the stale entries, only where the statement kept a lesson that declares it. Removed: GCSE Chemistry 52 entries, A level Chemistry 360, A level Biology 1 (a stale entry beside the right lesson). No statement lost its last link, and nothing else in the store changed.

Not changed, for the owner:

- **GCSE Biology u15-224 and u15-227** (A level lessons) are linked to 4.2.2.1.a because the lessons themselves declare that requirement in their `REQ:` lines. That is the lessons' metadata, not a store error, and a republish would put the link back. It needs a decision: drop the GCSE requirement from those two lessons, or accept an A level lesson on that GCSE statement.
- **A level Chemistry and A level Biology decisions don't show anywhere.** Their stores have no `specVersion`, so every AI-confirmed decision reads as awaiting and the Specification Mastery pages show those two specifications as unchecked. Adding the version (the index's, 1.1 and 1.5, and all statement hashes already match) would make 366 and 264 provisional links appear on learners' heatmaps. I did not do that, because it changes what learners see.
