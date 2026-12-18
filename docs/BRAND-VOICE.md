# Gradify brand voice

One page. Section numbers (§) are from `docs/strategy/STRATEGY-SESSION-MINUTES.md`; rule numbers (R) from `docs/strategy/ROADMAP.md`. The lint in `scripts/check-copy.mjs` enforces the banned phrases and runs in `npm test`.

## The one promise (§3, R65)

**Checked, not generated.** Short form: **We check, we don't guess.** Word it the same on the homepage footer, pricing page, App Store listing, support emails and the about page. Do not invent a variant, and do not dilute it by giving every feature equal billing: every page echoes this one sentence (§3, "the uncomfortable question").

## Who is talking (§26, R51)

The friend who is also a mess but is trying. Not the coach, not the cheerleader: the co-conspirator. Self-irony, never guilt. Humour is how we give permission to be imperfect.

The app is intelligent but does not act intelligent. It says "I've got you", never "I'm watching you" (§26).

**Generic-company test (§26):** if any other app could have written the line, rewrite it. Say the specific thing.

## We say X, never Y

| We say | Never | § |
|---|---|---|
| Checked, not generated. We check, we don't guess. | "AI-powered", "unlock your potential", "supercharge your revision", any generic edtech filler | 3, 26 |
| One app that adapts to what you're working on | "modular", "all the best apps combined", "super-app" | 9 (R02, R03) |
| Start again tomorrow. Nothing is lost. | "Don't break your streak", "Your streak ends at midnight", "You'll lose your progress" | 17, 33 (R20) |
| Momentum, mastery progress | Streaks, streak shields, "days in a row" counters | 17, 33 (R20) |
| Today: 12 minutes on Cell Transport. | "You haven't studied today", "You missed yesterday", "You're falling behind" | 17, 26, 27 |
| (the app just does it, quietly) | "I noticed you...", "I've noticed", "Gradify AI noticed" | 27, 29 (R54) |
| I guessed this was Life Admin. Tap the card and tell me I'm wrong. | Stating an inference as fact: "You're a morning person" | 26, 27 |
| Verified and Aligned, only where the evidence is real | Claiming exam-board coverage that is not mapped outcome by outcome | 1, 4 (R67) |
| The Chapter | Wrapped, "top 10%", rankings | 22 (R41) |
| Rest day. Go outside. The exam will still be there tomorrow. | Guilt, pressure, red badges, "we miss you" | 17, 26 |

## Taglines: one app for everything you're learning
Gradify is the one app someone needs for everything they learn: school, university, work, languages and life. Lead
with that, not with a single feature. Flashcards and exam boards are features; name them where someone is using
them (the Flashcards tool, the course finder), not in headlines, page titles or closing lines. Say "one app" the
approved way (one app that adapts to what you're working on), never "super-app" or "all the best apps combined".

| Where | Line |
|---|---|
| Main (homepage headline, page title) | **One app for everything you're learning.** |
| Short form, sign-up panel | Everything you learn. One app. |
| With the promise | Everything you learn, in one place. Checked, not generated. |
| Range | School, uni, work and life: one app that adapts to what you're learning. |
| What's inside | Your courses, your notes, your week. One app. |
| Rhythm (homepage lead) | Learn it here. Practise it here. Keep it here. |
| Humour, aimed at the subject | From times tables to tax returns. |
| Switching cost | Stop switching apps. Start the lesson. |
| Bringing your own stuff | Bring your notes, your course and your week. We'll do the joining up. |
| Coming back | Everything is where you left it. |

Each passes the generic-company test because it is backed by something on the page: the course finder, notes,
practice and the plan sit side by side in the app, and there are courses from age 5 to professional exams.

## Copy rules

1. **No streak-loss framing (§17, §33, R20).** Never frame a missed day as a loss. No "don't break your streak", no countdowns to losing something, no streak shields. Restart after any gap; past effort does not depend on future consistency (R50). Existing streak copy is on the lint's allow-list until packet P18 retires it.
2. **Never "I noticed" (§27, §29, R54).** What the user told us beats what we inferred, always. Never state an inference as fact about the user. Act on it quietly and offer a one-tap way to say it is wrong.
3. **No fake urgency (§7, R64).** No "last chance", "hurry", "only 3 left", "offer ends tonight", or invented deadlines. The honest Verified roadmap does the urgency job.
4. **No guilt, no comparison (§17, §19, §26, R26).** No "you haven't...", no "top X%", no leaderboards in copy. Compare the user to their past self, if at all.
5. **Humour is permission (§26).** Aim the joke at ourselves, the bed, the exam, the rain. Never at the user's lapse. If a line would sting on a bad day, cut it. No jokes in errors that lose someone's work, in anything about money or privacy, or in exam-day messages.
6. **Small things count (§26, §33).** Celebrate the bare minimum without sarcasm: "The bare minimum. No judgement."
7. **Quiet hours and one nudge (§17, §26).** A notification is the routine, not a nag. Ignoring it costs nothing.

## Example lines to match (§26)

- Missed day: "You didn't make your bed today. The bed is fine. The bed doesn't have feelings. You're fine. Want to start again tomorrow?"
- Replan: "Okay, slight reshuffle. Nothing dramatic. Today is 18 minutes instead of 12."
- Wrong inference: "I guessed this was Life Admin. I'm probably right. If I'm not, tap the card and tell me I'm wrong."
- Rest day: "Today's plan: nothing. Go outside. The exam will still be there tomorrow."

## Evidence and tone

Written alongside the trust-surface work (docs/STRATEGY-BUILD-PLAN.md, batch 2); the rules above and these agree.

One page. Read it before writing anything a learner, parent, teacher or reviewer will see: pages, app copy, emails,
store listings, social posts.

### The promise: "Checked, not generated"

Anyone can generate study material. Gradify's difference is that it **shows the evidence**:

- a flashcard made from your notes shows the line it came from, and cards that don't fully match are marked *to check*;
- a course lesson shows the specification point it teaches (where a mapping exists);
- a reference page links to the document it was taken from;
- a course is **Verified** only when a qualified expert has signed off every unit (`/verified/`, counted from the
  course files at build time).

Use the line where trust is the question: the footer, pricing ("why Pro costs £10"), about, the upload screen, shared
packs ("Source-checked"), the App Store listing and support email templates. Don't paste it everywhere; it loses its
meaning if it decorates pages that don't show evidence.

**Never claim more than the files show.** "Verified" means expert sign-off, not an AI review. "Mapped" means a mapping
exists, not that it's been checked. If we can't show the evidence, we say so.

### How we sound

- **Plain British English.** Short sentences. "Revise", "maths", "organise". No jargon a 15-year-old wouldn't know.
- **Calm and specific.** "12 of the last 14 days" beats "You're on fire!". Numbers over adjectives.
- **On the learner's side.** We talk about what they get done, never about what they'll lose.
- **Honest about limits.** "This matches words, so 'supported' means your notes say it, not that it's correct."

### What we never do

These come from the strategy decisions (`docs/STRATEGY-BUILD-PLAN.md`) and aren't up for debate in copy:

- **No loss framing.** No "Don't lose your streak", "ends at midnight", "you'll fall behind". Momentum, not streaks.
- **No individual leaderboards or rankings** of learners against each other. Compare with your past self, or add to a
  shared total with your circle.
- **No invented numbers.** Every statistic on a public page is checked against its source before it's published.
- **No fake urgency** on pricing beyond a real, dated offer.
- **No "AI-powered" as a selling point.** Say what it does and how it's checked.

### Words

| Say | Don't say |
|---|---|
| Momentum, "n of the last 14 days" | Streak, streak freeze |
| Personal best | Rank, leaderboard position |
| Your circle, together | Beat your friends |
| Checked against your notes | 100% accurate |
| Verified (expert sign-off only) | Verified (for anything less) |
| Gradify Pro / Gradify Ultra | Plus / Pro (old internal names) |
