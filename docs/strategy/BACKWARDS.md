# Strategy build: status of the backwards batches

Each batch appends its own section: what it built, what is behind a flag that starts off, and what needs the owner.

## Career and the wallet's proof tools (P40, P25, P26, articulation, Reverse Verification)

**Built**

- **Career card** (`kit/cards/career/`, screens in `kit/app/career-views.js`, `#/career`). Story drafts in the STAR
  shape (situation, task, action, result, then what you learned) built only from the wallet; every sentence taken from
  the record shows its evidence item and Evidence Grade, the rest is a prompt the learner fills in. Edited sentences
  lose their evidence link. Figures the record doesn't show are flagged before saving. About-how-long-to-say-it uses a
  steady 150 words a minute (a convention, not a statistic).
- **AI Interview Mirror**: course-tutor mode `interview` (`kit/assess/tutor.js`). Grounded in the learner's evidence
  lines and grades; practice, never selection (no scores, no "would you get the job"); the reply is withheld if it uses a
  figure that isn't in the evidence or the conversation, and only evidence ids it was sent come back. Without Gradify AI
  (signed out, offline, allowance used, function not redeployed) the Mirror carries on with deterministic questions and
  checks (`kit/cards/career/mirror.js`) and says so.
- **Verifier Trust Signal (P25)**: `kit/wallet/verifier.js`, `#/request/<code>`, `proof.html`, `verify.html`. A
  verifier's request is a small W3C credential; signed with a key on their own website (did:web) it shows as verified,
  otherwise "not verified" and the holder must tick "I know who this is from". Changed or out-of-date requests can't be
  approved. The holder picks the fields and approves; the Proof page and the verify page show "Shared with X (site,
  verified). Approved by the holder on <date>", re-checking the signature in the viewer's browser. Verifiers can make an
  unsigned request link on `verify.html`. `scripts/` has no signing tool for employers yet (see below).
- **Portability Bridge (P26)**: `kit/wallet/ingest.js`, `#/bring`. Reads W3C VC 2.0 and 1.1, Open Badges 3.0, CLR 2.0
  and Verifiable Presentations (each credential inside on its own), and Gradify's own. Labels: signed by Gradify (with
  its Evidence Grade); signed by the issuer (signature checks, no Gradify grade, "Gradify can't vouch for the issuer");
  not verified (self-reported). Only the normalised fields are kept on the learner's record, never the file.
- **Reverse Verification, narrow reading** (`kit/cards/career/roles.js`, `#/career/role`). The minutes (§14) mean
  employers publishing anonymised, aggregated competency profiles, with candidates seeing what matches and the shortest
  path to the gaps. The roadmap lists it as "not a packet: do not build yet". Built here: the learner pastes what one
  role asks for, and sees privately, on the device, what in their own record matches, how it was proven, and one next
  step per gap. No employer side, nothing sent or stored, no match percentage. It is not the employer/verifier proving
  themselves to the learner; that is P25 above.

**Behind a flag that starts off**

- `CAREER_ON = false` in `kit/cards/career/index.js`. Rule R05 opens Career only after 100+ weekly active learners have
  completed a pack: the owner's call. Until then the card stays "Coming soon" and `#/career` says so. Preview on one
  device: `localStorage.setItem("gradify.flag.career", "on")`. When opened, the card is earned by having qualification
  data (minutes §10), like any other card (`kit/cards/registry.js`, trigger kind `data`).
- `#/request` and `#/bring` are not flagged: the holder approves every share, and imports stay on their own record.

**Needs the owner**

- Migration `20261222120000_career_and_verifier_trust.sql` and a course-tutor redeploy (docs/ACTIVATION.md, batch 9).
- The R05 decision on opening Career.
- Verified verifiers need employers with a did:web key on their website, served with CORS so the browser can read
  `/.well-known/did.json`. A signing tool for pilot employers is not built.

**Deferred, and why**

- EUDI wallet credentials (SD-JWT, mdoc), VC-JOSE/JWT credentials and Open Badges 2.0: recognised and explained to the
  learner, not read. Each needs its own signature suite and trust anchors.
- Approving a verifier for a signed credential from the app: the database supports it (`approve_share('credential',
  …)`) and `verify.html` shows those shares, but the app's only approval path is a verifier's request, which makes a Proof
  page. Naming a verifier on an existing Proof link (`namedShare` in `verifier.js`) has no screen yet.
- Recording 60-second spoken answers (minutes §10): typed answers only for now; audio would need storage and consent.
- Reverse Verification's employer side (published, aggregated profiles): needs employers, moderation and an owner
  decision, as above.
