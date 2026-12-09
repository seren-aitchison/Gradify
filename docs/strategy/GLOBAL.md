# Going global: what localises, and in what order

From the strategy minutes §31 and §14, and rules R13 and R14. A short brief for the owner.

## What never changes

Verification first. "Checked, not guessed." The card-earning sequence. A credential in another country says the same
thing, proven the same way, with the same Evidence Grade.

## What localises

| Layer | What changes | Where it lives in code |
|---|---|---|
| Qualification frameworks | The levels a record is read against: RQF in England and Northern Ireland, SCQF in Scotland, then each country's own, with the EQF level where the country has referenced its framework | `kit/cards/qualifications/frameworks.js` |
| Credential formats | Open Badges 3.0 (W3C Verifiable Credentials) now; a Europass (European Learning Model) copy next; others as employers and wallets ask for them | `kit/wallet/vc.js`, `kit/wallet/elm.js` |
| Data law | GDPR and the UK GDPR now; each new market's law (for example PDPA, LGPD) before launch there, not after | the privacy policy, consent (`kit/core/consent.js`), the database's data boundaries |
| Workflows | How employers and institutions in that country check a credential, and the words they use | the verify page and the employer pilots |
| Language | UK English first; translations only of finished, checked copy | site and app copy |
| Curricula | Already worldwide in the curriculum database | `kit/curriculum/` |

## The sequence

1. **UK wallet first.** Signed credentials, the Qualifications card with UK framework levels. Built.
2. **Prove it with employers.** Real employers verifying real Gradify credentials (the employer pilots). Nothing
   below starts before this works.
3. **Widen the formats.** The Europass copy is built and off (`FLAGS.europassExport`) until a downloaded copy passes
   Europass's own validator. A sealed European Digital Credential needs Gradify onboarded to the Europass issuing
   infrastructure; that's a partnership step, not code. Then government wallets (EU Digital Identity Wallets and the
   like) as the capability layer that plugs into them.
4. **Expand the cards, country by country.** Each country's qualification framework, data law and language, in that
   order, one country at a time.

## Framework levels: the rule

Every level in `frameworks.js` cites an official source in a comment: the regulator's or awarding body's own list for
the national level, and the country's official EQF referencing report for the EQF level. Anything that can't be
checked against an official source is left out, and the card shows no level rather than a guessed one. Today that
leaves out degrees (the level depends on the award), the EPQ, BTEC Nationals and certificates.

When adding a country: cite the national framework's own level list and its EQF referencing report, add a test case
for each kind, and leave out anything the sources don't settle.

## The Equity Bridge

Credentials that only work on a fast connection and a new phone reproduce exclusion. A Gradify credential is a small
JSON file and a QR code, checked against a public key with no account. Keep the verify page and the wallet light enough
for cheap Android and patchy connections in every market.
