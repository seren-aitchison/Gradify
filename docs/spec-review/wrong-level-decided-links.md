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
