# Backwards build: status notes

One section per task, built from the end of the plan backwards. Each says what's built, what's flagged off, and what the owner must do.

## Going global (minutes §14 "Global market gaps" and §31; STRATEGY-BUILD-PLAN Phase 7)

Order followed: credential formats, then qualification frameworks, then locale plumbing. Principles are not localised.

**Built**
- Credential formats (`kit/wallet/formats.js`, on top of batch 7's `kit/wallet/vc.js`). The verify page (`verify.html`) now reads and checks: Open Badges 3.0, W3C VC 1.1 and 2.0 and CLR 2.0 with an eddsa-jcs-2022 proof; compact JWT credentials and SD-JWT (EdDSA or ES256, key taken from the issuer's DID document or `/.well-known/jwt-vc-issuer`, never from the token; SD-JWT disclosures must match their signed digests); presentations (each credential inside is checked, the presentation's own signature is not). Open Badges 2.0 is read but reported "not checked here" (a hosted badge is verified at the issuer). Unknown input is never reported as valid.
- Exports: a credential as issued (signature still checks), wrapped in an unsigned presentation, or in plain words. `signJwt()` makes a `vc+jwt` for the server.
- Frameworks: the registry (`kit/curriculum/world.js`) already lists AP, IB DP and MYP, SAT, ACT, IGCSE, CBSE, Gaokao and others, so nothing was added there. New `kit/curriculum/scales.js` holds grading scales for ten of them (GCSE, A level, AP, IB subject and total, SAT, ACT, baccalauréat, Abitur, Leaving Certificate), and the Qualifications card now accepts AP, IB, SAT and ACT results and drops any value off the scale. No UCAS points or cross-country conversions are made.
- Locale (`kit/core/locale.js`): region choice (saved, then browser language, then time zone, default UK), region-aware dates (used on the verify page), week start, data-law lookup (UK GDPR, GDPR, PDPA, LGPD, Privacy Act, PIPEDA, DPDP Act, POPIA, US state laws), and the scales per region. Tests: `tests/global.test.mjs`.

**Flagged off**
- `LOCALE_FLAGS.dataLawNotices` in `kit/core/locale.js` is `false`: the notice wording names real statutes and regulators and nothing shows it yet.

**Not done**
- The app is not translated; region only changes how dates and scores are written. No region picker screen exists yet (verify.html reads `localStorage["gradify.region"]` if something sets it).
- The issue-credential function still issues only the Open Badges 3.0 Data Integrity form; JWT issuing (`signJwt`) is not wired into it.
- Dates elsewhere in the app still use `en-GB`; only the verify page uses the region so far.

**Owner must**
- Have a lawyer review the data-law wording for each region, then set `dataLawNotices` to `true`.
- Check the scales in `kit/curriculum/scales.js` against each body's published tables before quoting them in marketing (they were written from public facts, but no `checked` dates are recorded).
- Decide whether the issue-credential function should also offer JWT credentials (a deployment).
