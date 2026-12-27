# Phone shell: Today, Path, Studio, Me

On a phone (screen 700px wide or less) the five section tabs become **four**, with a round **G** button that opens the "Your Gradify" card stack. It ships **built and off**: `PHONE_SHELL_LIVE` in `kit/app/phone-flag.js` is `false`, so nothing changes for anyone until it is switched on.

| Tab | Opens | What it is |
|---|---|---|
| Today | `#/today` | The existing Today, unchanged. Plan and Search belong to this tab. |
| Path | `#/path` | The learner's topics as stops on the Gradify road, the car at the first one not yet mastered, a progress ring, and buttons to Courses and the List. Reads the topics Today already works out. |
| Studio | `#/make` | A tool finder: four quick tiles, All / Capture / Synthesize / Simulate filters, and the tools that exist (add notes, the AI study tools, voice quiz, live quiz, Revision Centre). It is `#/make` because `#/studio` is the appearance screen. |
| Me | `#/me` | Mastery, topics mastered and answers in 30 days; the understanding milestones (earned only from measured evidence, `kit/learning/achievements.js`); links to Account and plan, Appearance, Wallet, History, Intelligence and Progress in full. |
| G button | a sheet | The learner's cards from the card registry (`kit/cards/registry.js`): active cards, cards to add, the Wallet, and "N for later". |

Every screen in the app belongs to a tab (`tabOf` in `kit/app/phone-shell.js`; a test fails if a new screen has none), so the dock always shows where the learner is. The sidebar and the five-section navigation stay for wider screens.

The new screens only read: they write no cards, no reviews and no progress. They use the app's tokens, so light, dark and the learner's Studio colour follow.

## Not done
- **Today is the existing Today.** It has not been redrawn to the new look (date ring, three stats, schedule).
- Studio lists tools that exist now. Photo marking (`#/mark`) and Explain it back (`#/explain`) can be added to it when they are live.
- The card stack's "Add" rows open the card's own screen. They do not add the card from the sheet.
- It was checked with a seeded sample and the local app, not with a signed-in learner's real data.

## To turn on
Set `PHONE_SHELL_LIVE = true` and deploy. To turn off, set it back.
