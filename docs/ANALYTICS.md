# Analytics: consent and Google Analytics 4

Gradify has two kinds of analytics:

| | What | Consent | Code |
|---|---|---|---|
| Usage counts | Anonymous rows in Supabase `page_events`. No cookie, no identifier. | Not needed (nothing stored on the device). Off for DNT/GPC, or after an opt-out on the privacy page. | `kit/core/analytics.js` |
| Google Analytics 4 | Google's gtag.js tag, **`G-CPR5LJB35L`**. Sets `_ga` cookies. | **Opt-in only**: the banner's *Analytics* choice. | `kit/core/consent.js` |
| Google Ads measurement | The same tag with `ad_storage` and `ad_user_data` granted. Sets `_gcl_` cookies and keeps `gclid`. Conversions reach Google Ads through the GA4 link. | **Opt-in only**: the banner's *Advertising measurement* choice, separate from analytics. | `kit/core/consent.js` |

Google's install page says to paste its gtag.js snippet straight after `<head>` on every page. Gradify doesn't do that:
the snippet would run before anyone consents. `kit/core/consent.js` runs the same snippet (`gtag("js", …)`,
`gtag("config", "G-CPR5LJB35L")`, `gtag/js?id=G-CPR5LJB35L`) only after "Accept analytics". It's the one Google tag on
each page. No GTM container is loaded, so nothing needs setting up in Tag Manager. `GTM-5GF2NFNH` and
`GTM-N7T32SZ5` aren't used. Google's "Test installation" button won't see the tag until you accept analytics in that browser.

## How it loads

`kit/core/theme-boot.js` is in the `<head>` of every page (about 2,460 of them) and adds `kit/core/consent.js`. That script:

1. Does nothing, and shows no banner, on JuniorGradify and YouthGradify (`CHILD_SITES`), when the browser sends Do Not Track or Global Privacy Control, after an opt-out from usage counts, or away from `getgradify.com`.
2. Otherwise shows the banner until the visitor chooses: **Accept all**, **Reject all** or **Manage preferences**, where *Analytics* and *Advertising measurement* are separate tick boxes. All three buttons are the same size and style. Nothing is preselected. Someone who answered before advertising was added (a `v:1` record) keeps their analytics answer and is asked again.
3. Only after something is accepted:
   - sets Consent Mode to exactly the choices made: `analytics_storage` from Analytics; `ad_storage` and `ad_user_data` from Advertising measurement; `ad_personalization` **always denied** (no remarketing: the audience includes under-18s)
   - sets `page_location` and `page_referrer` to cleaned values: no query string except `utm_` tags, no sign-in codes after `#`, `gclid`/`gbraid`/`wbraid` only with advertising consent, and the referrer cut to its origin
   - configures `G-CPR5LJB35L` with `cookie_expires` of 13 months, Google signals and ad personalisation off, and `traffic_type: "internal"` for test traffic
   - loads gtag.js
4. Granting more later is a Consent Mode `update` on the same page. Taking anything away (from "Cookie settings" or the privacy page) deletes that choice's cookies (`_ga*`, `_gid`, `_gat*` for analytics; `_gcl_*` for advertising) and reloads, so the old tag is gone.

The choice is kept in `localStorage["gradify.consent"]` as `{"v":2,"analytics":true|false,"ads":true|false,"at":"YYYY-MM-DD"}`. Raise `VERSION` in `consent.js` to ask everyone again, for example after adding a new purpose.

"Cookie settings" is added to the footer of pages that have one, and to the privacy page (`/privacy.html#analytics`). Any element with `data-cookie-settings` opens the dialog. Course and app pages have no footer; there, the privacy page is the way back in.

Pages that don't load `theme-boot.js` never get analytics: email campaign exports, `send.html`, `tools/exam-countdown/embed.html` (embedded on other sites), `labs/liquid-glass/` and `medgradify/anatomy.html`.

Don't add Google's snippet, a GTM container or any Google Ads tag to pages by hand: it would load before consent and double-count.

## Google Ads set-up (ads.google.com and analytics.google.com)

Conversions go to Google Ads through GA4, so the site needs no Google Ads tag:

1. GA4 › Admin › Product links › **Google Ads links**: link the Google Ads account. Leave **personalised advertising off** for the link.
2. GA4 › Admin › Events: mark `purchase`, `begin_checkout` and `sign_up` as key events.
3. Google Ads › Goals › Conversions › New › **Import › Google Analytics 4 properties › Web**: import `purchase` (primary) and `sign_up` (secondary).
4. Google Ads › Admin › Account settings: **auto-tagging on**, so ad clicks carry `gclid`.
5. Don't create remarketing audiences or turn on enhanced conversions. The site never grants `ad_personalization` and never sends email addresses.

Tag Manager's "0% consent rate" warning will now count only the visitors who declined advertising.

If you'd rather use a Google Ads conversion tag directly (an `AW-…` ID and conversion label), add `gtag("config", "AW-…")` in `load()` in `consent.js` and send the conversion from the same place `purchase` is sent. Don't import the GA4 `purchase` too, or each purchase will count twice.

## GA4 property settings (analytics.google.com)

- Admin › Data collection: **Google signals off**, granular location and device data collection as you choose.
- Admin › Data retention: **2 months** for event data (the privacy policy says 2 months; change both together).
- Admin › Data streams › Web › Enhanced measurement: page views on; **turn off "Page changes based on browser history events"** if lesson routes (`#/lesson/…`) double-count page views; turn off form interactions (they can capture field names on sign-in forms).
- Admin › Data filters: activate the **Internal traffic** filter (`traffic_type = internal`). Testers mark their own browsers with `localStorage.setItem("gradify.internal", "1")` in the console on getgradify.com.
- Admin › Product links: link Google Ads (personalised advertising off), as in "Google Ads set-up" above. The banner already asks for advertising consent separately.
- Key events: mark `sign_up`, `first_learning_action`, `notes_pack_completed`, `begin_checkout`, `pro_trial_started`, `subscription_upgraded` and `purchase` (owner, in GA4 › Admin › Events).
- Admin › Custom definitions: add event-scoped dimensions for `gradify_site`, `method`, `plan`, `billing_interval`, `mode`, `passed`, `page_type`, `kind`, `experiment`, `variant`, `exp`, `where`, `landing` and `engine`, and metrics for `cards`, `minutes` and `checked`, to see them in reports.

## Events

Sent only after consent, through `window.gradifyConsent.event(name, params)`, as `gtag("event", …)`. Parameters can only be short strings, numbers or booleans. Keys that look personal (`email`, `name`, `user`, `token`, `answer`, `note`, `text`…) and any value with `@` are dropped.

| Event | Where | Parameters |
|---|---|---|
| `page_view` | GA4 itself, on each page load | |
| `lesson_start` / `quiz_start` / `exam_start` | `kit/course/course.js` route | |
| `lesson_complete`, `exam_finish`, `tutor_open` | forwarded by `track()` in `kit/core/analytics.js` | |
| `quiz_complete` | `kit/course/course.js` unit quiz | `passed` (never the score) |
| `flashcard_session_start` / `_complete` | `kit/app/main.js` | `cards`, `mode` / `practice` |
| `tool_use`, `quiz_finish`, `cta_click`, `share`, `print`, `export` | free tools, guides, topics, study plans and feature pages, via `track()`; `cta_click` also counts each feature page's "Open" button (`data-cta`) | `page_type` (the page's first folder: `features`, `tools`, `guides`, `topics` …) |
| `experiment_exposure` | `kit/core/experiments.js`, when a consenting visitor sees a running experiment | `experiment`, `variant`; `cta_click` and `first_learning_action` then carry `exp` (`id:variant`) |
| `first_learning_action` | `kit/core/consent.js`, once per browser, after the first `lesson_complete`, `quiz_complete`, `quiz_finish`, `exam_finish`, `flashcard_session_complete` or `study_plan_block_done` (activation: a sign-up alone never counts) | `kind` (which of those it was) |
| `app_rating` | `kit/ui/rate-prompt.js`, once per device, after the fifth finished lesson | `rating` (1–5) |
| `notes_pack_completed` | `kit/app/main.js`, when a study pack made from the learner's own notes is saved (the activation step: account → first pack) | `cards`, `engine`, `checked` (the % of cards matched to the notes) |
| `pro_trial_started` / `subscription_upgraded` | `kit/app/pro-preview.js` when the reverse trial starts (`trial: reverse`, `where`); `pricing.html`, back from Stripe Checkout once the plan shows on the account, once per checkout return: a trial when the subscription is `trialing`, otherwise a paid upgrade (alongside `purchase`) | `plan`, `currency` |
| `study_plan_block_done` | `kit/lifeos/calendar.js` | `minutes` |
| `upgrade_prompt_click` | `kit/app/main.js`, the Gradify Pro card on a study pack (Free learners) | `where` |
| `signup_started` | `kit/data/store.js`, when an email sign-in link is sent or Google sign-in begins (new and returning people alike; `sign_up` vs `login` then says which finished) | `method` |
| `welcome_view` | `kit/app/welcome-view.js`, each screen of the welcome (#/welcome) as it opens | `step` (prefs, level, subjects, aim, easier, preview, account, first), `n`, `variant` |
| `welcome_answer` | the same, when a question screen is answered (choices only, never free text) | `step`; prefs: `styles`, `session`, `planning`; level: `level`; subjects: `subjects` (a count), `first`; aim: `aim`, `has_date`; easier: `easier` |
| `welcome_skip` / `welcome_skip_all` | "Skip this question" / "Skip set-up" | `step` |
| `welcome_setup_saved` | the answers saved to the profile (after screen 3) | `level`, `subjects` |
| `welcome_account` / `welcome_account_later` | the account screen: email link or Google / "Not now" | `method` |
| `welcome_first_action` | the first win: a recall question answered, or a first action chosen | `action` (recall, notes, lesson, practice), `result`, `where` |
| `welcome_pro_view` / `welcome_pro_click` / `welcome_continue_free` | the Pro card after a first win (Free learners, Pro on sale) | |
| `welcome_complete` | "Go to my study space" | |
| `pack_share` | `kit/app/main.js`, "Share this pack" on a study pack | `cards` |
| `pack_open` / `pack_study_start` / `pack_study_done` / `pack_save` | `pack.html`, a shared pack opened, its first card revealed, all cards seen, "Save to my Gradify" | `cards` |
| `pack_saved` | `kit/app/main.js` (#/shared), the shared pack added to the learner's own Gradify | `cards` |
| `timetable_import` | `assets/tools-plan.js`, "add this timetable to your Smart Plan" on the revision timetable generator | `blocks` |
| `timetable_imported` | `kit/app/main.js` (#/import-plan), the timetable's blocks added to the learner's plan | `blocks` |
| `revision_hub_view` | `assets/seo.js`, a revision topic hub (/revision/<topic>/) opened | `topic` |
| `revision_lesson_click` / `revision_tool_click` | a lesson or calculator opened from a hub | `topic` |
| `revision_question_reveal` | a practice question's answer opened on a hub | `topic`, `question` (its number) |
| `revision_flashcards_start` / `revision_plan_start` | "Make my flashcards" / "Plan my revision" on a hub | `topic` |
| `referral_click` | `kit/core/attribution.js`, a page opened from someone's invite link (`?ref=`) | `page` |
| `referral_link_share` / `referral_link_copy` | the invite link shared or copied (`#/invite`, the share panel) | `where` |
| `referral_signup` | `kit/data/referrals.js`, a new account recorded its friend's invite (server-side, once) | |
| `save_prompt_view` | `kit/core/save-prompt.js`, a save prompt half on screen for a second, once per prompt per page. `where` = `deck` ("Save these cards to your free account" on a study pack), `youtube` (a video's notes in Tools, from /youtube-to-flashcards/) or `convert` (the notes converter's results, from /lecture-notes-to-mind-map/). Only shown to someone signed out | `where`, `landing` (first-touch page) |
| `sign_up` / `login` | `kit/data/store.js`, once, on return from an email link or Google | `method` |
| `save_prompt_signup` | `kit/data/store.js`, with `sign_up`, when this browser saw a save prompt in the last 30 days | `where`, `landing`, `days` (since the prompt) |
| `begin_checkout` | `kit/data/billing.js` | `plan`, `billing_interval`, `currency` |
| `purchase` | `pricing.html`, once per tab after Stripe returns | `plan`, `value` (monthly price, GBP), `currency` |
| `morning_door_open` | `kit/app/daily-views.js`, the Morning Door card on Today | `choice` (`start`, `explore`) |
| `restart_choice` | `kit/app/daily-views.js`, the Restart card after 3+ days away | `choice` (`pick`, `new`) |
| `ten_second_win` | `kit/app/daily-views.js`, Today's 10-second win | `kind` (`missed`, `card`, `node`) |
| `daily_mode` | `kit/app/daily-views.js`, Rest today and Quiet Mode | `mode` (`rest`, `quiet`, `off`) |
| `reset_choice` | `kit/app/daily-views.js`, the Reset panel (what's typed to vent is never sent) | `choice` (`breathe`, `vent`, `nothing`) |
| `replan_answered` | `kit/app/intel-views.js`, a missed session that would make a day longer | `choice` (`do`, `later`) |
| `primary_card_start` | `kit/app/cards-view.js`, Start on the primary card | `card` |
| `card_added`, `primary_card_set` | `kit/app/cards-view.js`, the card stack | `card` |
| `card_waitlist` | `kit/app/cards-view.js`, a coming-soon card's "Tell me" (the email goes to the waitlist table, never to analytics) | `card` |
| `season_started`, `season_ended`, `fallow_ended` | `kit/app/cards-view.js`, Seasons in the wallet | `preset` (`exam`, `job`, `energy`, `own`) on start |
| `direction_answered` | `kit/app/cards-view.js`, the Compass's Direction question (what's typed is never sent) | none |
| `intel_offer_answered` | `kit/app/state-views.js`, Today's one Gradify Intelligence question (Load Balance, Time Debt, Recovery, Unblock, Cross-Card, Friction, Pace, Goal Drift, Forgetting to Remember, Serendipity, Priority Whisper); never the line, a card's text, a habit's name or id | `kind` (`load`, `debt`, `hard`, `loop`, `late`, `bill`, `unblock`, `pace`, `pace_up`, `wrong`, `weekday`, `drift`, `forgot`, `angle`, `interview`, `whisper`), `answer` (`yes`, `alt`, `no`) |
| `insight_answered` | `kit/app/state-views.js`, the week's insight in the Compass (Today on Sunday evening, the wallet) | `kind` (`energy`, `dose`, `bounce`, `rest`, `habit`, `walk`), `answer` (`yes`, `no`) |
| `card_resumed` | `kit/app/cards-view.js`, Resume on a card paused through Load Balance | `card` |
| `proof_link_created`, `proof_link_revoked` | `kit/app/cards-view.js`, Share my progress | `fields`, `days` on create |
| `proof_page_open` | `proof.html` | `fields` (how many), `shared` (how many verifiers the holder approved) |
| `habit_ticked`, `habit_added`, `habit_suggestion` | `kit/app/support-views.js`, the Starter Board (`#/habits`); never the habit's name | `own` on tick; `id`, `accepted` on a suggestion |
| `weather_report`, `alter_ego` | `kit/app/support-views.js`, the Wellbeing card; never the word itself | `heavy` (true or false); `id` (`tired`, `anxious`, `overwhelmed`, `off`) |
| `soundscape_play` | `kit/app/support-views.js`, the Study Soundscape | `preset` |
| `companion_insight` | `kit/app/support-views.js`, tapping the companion on the Wellbeing card | `mood` (`sleeping`, `waking`, `tired`, `calm`, `bright`) |
| `studio_change` | `kit/app/studio-views.js`, the Studio (`#/studio`); never the colour itself | `what` (`colour`, `theme`, `soft`, `pack`, `icon`, `sound`, `pattern`, `card_colour`, `slots`, `undo`) |
| `studio_share`, `studio_remix` | `kit/app/studio-views.js`, Share Setup and Remix; never the code | `how` (`copy`, `image`) on share; none on remix |
| `delight_used` | `kit/app/studio-views.js`, Small things (`#/studio/small`) and the First Minute; never anything typed, drawn or photographed | `what` (`wildcard`, `pin`, `win`, `daily_puzzle`, `remix_puzzle`, `dump_note`, `dump_tasks`, `voice_note`, `snapshot`, `doodle`, `first_minute`, `first_minute_seen`) |
| `vision_board` | `kit/app/studio-views.js`, vision boards (`#/vision`); never a picture, word or title | `action` (`new`, `image`, `words`, `remove`, `delete`, `collage`) |
| `recovery_started`, `recovery_done`, `recovery_skipped` | `kit/app/support-views.js`, the Fitness card | `kind` (`stop`, `walk`, `sleep`, `start`) |
| `admin_task_added`, `admin_task_done`, `admin_checklist`, `admin_task_slotted` | `kit/app/support-views.js`, Life Admin; never the task's title | `type`, `edited`, `dated` on add; `id`, `tasks` for a checklist; `offset_days` (days from today) when a suggested time is planned |
| `household_published`, `household_revoked` | `kit/app/support-views.js`, the household link | `tasks` on publish |
| `household_claim` | `household.html`; never the name typed | `ok` |
| `credential_issued`, `credential_revoked`, `credential_downloaded` | `kit/app/record-views.js`, Signed credentials in the wallet | `scope` (`subject`, `all`) on issue; `format` (`ob3`, or `elm` for the Europass copy behind `FLAGS.europassExport`) on download |
| `verify_open` | `verify.html`; never the credential or its holder | `source` (`link`, `file`), `result` (`genuine`, `expired`, `revoked`, `other_issuer`, `signature`, `key`, `browser`, …) |
| `credential_brought_checked`, `credential_brought_kept` | `kit/app/record-views.js`, bring in a credential (`#/bring`, P26); never the credential, its issuer or its contents | `format`, `ok`, `reason` on check; `format`, `checked` on keep |
| `qualification_added` | `kit/app/record-views.js`, the Qualifications card; never the subject or grade | `kind`, `status`, `expires` |
| `chapter_open`, `chapter_card_shared`, `chapter_card_saved` | `kit/app/record-views.js`, The Chapter | `ready`; `picks` (how many), `format` |
| `social_enabled`, `social_mode_set` | `kit/app/social-views.js`, Visibility; never the name or mask | `mode` |
| `gradify_id_shown`, `connect_requested`, `connect_answered` | `kit/app/social-views.js`, Gradify ID and People; never a code or a person | `ok` on request; `accepted` on answer |
| `prop_given` | `kit/app/social-views.js`, People and Proof of Day; never who to | `tag`, `reveal`, `from` |
| `circle_created`, `circle_joined`, `circle_compare` | `kit/app/social-views.js`, Circles; never the name, code or numbers | `on` for compare |
| `proof_posted` | `kit/app/social-views.js`, Proof of Day; never the caption or photo | `card`, `photo` (true or false) |
| `shield_used` | `kit/app/social-views.js`, every social surface | `kind` (`person`, `prop`, `post`, `circle`) |
| `swipe_started`, `swipe_deeper`, `swipe_finished` | `kit/app/social-views.js`, the Learn swipe feed | `source` (`course`, `packs`); `items`, `deeper`, `minutes` on finish |
| `teach_suggestion_dismissed` | `kit/app/community.js` (tutors tab); never the skill or subject | none |
| `planner_printed` | `kit/app/print-views.js`, topic sheets and the Momentum tracker (`#/print`); never the topics | `insert` (`topic`, `momentum`), `paper` |

| `career_story_saved` | `kit/app/career-views.js`, Career story drafts; never the question or the text | `from_record` (how many sentences still link to the record) |
| `career_mirror_turn` | `kit/app/career-views.js`, the Interview Mirror; never the question or the answer | `ai` (true, or false for Gradify's own checks), `n` (turn number) |
| `career_role_matched` | `kit/app/career-views.js`, Match a role; never what the role asks for | `needs`, `gaps` (how many) |
| `verifier_request_open`, `verifier_approved` | `kit/app/request-views.js` (`#/request/<code>`), a verifier's request; never who is asking | `status` (`verified`, `unverified`, `changed`, `expired`, `invalid`) on open; `verified`, `fields` (how many) on approve |
| `verifier_request_made` | `verify.html`, "Asking someone for their proof?"; never the organisation | `signed` (always false from the page) |
| `credentials_imported` | `kit/app/career-views.js`, Bring in a credential; never the credential or issuer | `n`, `gradify`, `issuer`, `unverified`, `skipped` (counts) |

| `institution_joined`, `institution_left` | `kit/app/work-views.js`, the Work card; never the institution, name or code | `kind` (`school`, `college`, `university`, `employer`, `other`) on join |
| `work_card_accepted`, `work_card_declined`, `work_card_done`, `work_artifact_shared` | `kit/app/work-views.js`, the Work card; never the card or what was submitted | `submitted` on done; `on` on share |
| `institution_created`, `institution_invite_made`, `institution_template_created`, `institution_card_assigned`, `institution_member_removed` | `kit/institution/admin.js`, Gradify Admin (`institution.html`); never a name, code or member | `kind` on create and template; `n` (how many people) on assign |

Pricing page visits are `page_view`s of `/pricing.html`.

## Which revision hub brings paying students?

A learner's first landing page is saved with their account (`auth.users.raw_user_meta_data->'first_touch'->>'landing'`,
kit/core/attribution.js), so first-touch sign-ups and paid subscriptions can be counted per hub:

```sql
-- Supabase SQL editor: sign-ups and paying subscribers whose first visit was a revision hub
select u.raw_user_meta_data->'first_touch'->>'landing' as first_page,
       count(*) as signups,
       count(*) filter (where s.status in ('trialing', 'active')) as paying
from auth.users u left join subscriptions s on s.user_id = u.id
where u.raw_user_meta_data->'first_touch'->>'landing' like '/revision/%'
group by 1 order by paying desc, signups desc;
```

That's first-touch only. Assisted conversions (a hub visited later, before a purchase) show in Google Analytics: the
`revision_*` events and `purchase` from the same user, in a path exploration. Small numbers are direction, not proof.

## The 1 February gate: do save prompts turn into accounts?

The search plan's conversion signal (`scripts/growth/tracking.mjs`, `conversionGate`): of the people shown a save prompt,
at least 10% make an account. It is judged on all the locked landing pages together once they have 100 prompts between
them, and on any single page with 100 or more.

**Google Analytics** (consenting visitors; both events are counted on the same people). Explore → Free form:

- rows: `landing`
- values: event count
- filter: event name is `save_prompt_view` or `save_prompt_signup`, with event name as columns

Export it as a CSV, then pass each landing page's numbers to `conversionGate([{ page, prompts, signups }])`.

**Database** (every new account, whatever the cookie choice). A new account keeps the first prompt it saw
(`user_metadata.save_prompt`), so sign-ups after a prompt can be counted. This is sign-ups only: prompts shown are
counted only in Google Analytics.

```sql
-- Supabase SQL editor: accounts made after a save prompt, by landing page
select u.raw_user_meta_data->'save_prompt'->>'landing' as landing,
       u.raw_user_meta_data->'save_prompt'->>'where' as prompt,
       count(*) as signups
from auth.users u
where u.raw_user_meta_data ? 'save_prompt' and u.created_at >= '2026-12-08'
group by 1, 2 order by signups desc;
```

## Does each welcome question help?

The welcome's answers are saved with the learner (`profiles.learner->'welcome'`: styles, session, planning, level,
subjects, aim, examDate, easier), so they can be read next to what the learner went on to do. For each question,
compare learners by their answer, and those who skipped it (the key is missing or empty), on:

- activation: a study pack made, or a study session finished, within 7 days of sign-up
- paid conversion: a `trialing` or `active` subscription within 30 days

```sql
-- Supabase SQL editor: activation and paid conversion by the "what would make studying easier" answers
select coalesce(nullif(p.learner->'welcome'->>'easier', '[]'), 'skipped') as easier,
       count(*) as learners,
       count(*) filter (where exists (select 1 from documents d where d.user_id = p.id and d.created_at < p.created_at + interval '7 days')) as made_a_pack,
       count(*) filter (where exists (select 1 from subscriptions s where s.user_id = p.id and s.status in ('trialing', 'active'))) as paid
from profiles p where p.created_at > '2026-12-02'
group by 1 order by 2 desc;
```

Swap `easier` for `session`, `planning`, `aim` or `level` to read another question. In Google Analytics, `welcome_view`
by `step` is the screen-by-screen funnel, and `welcome_skip` by `step` shows which question people don't want to
answer. A question that changes neither activation nor conversion, and is often skipped, should go: fewer screens is
better. With small numbers (dozens of sign-ups), read these as direction, not proof.

The welcome itself against the old first screen is the `welcome-first-screen` experiment in `kit/core/experiments.js`
(a draft: it runs only once approved, with consenting visitors).

## Testing

```bash
node scripts/check-consent.cjs
```

The check runs in Chromium, serves the folder itself, and stubs Google's servers. It covers: fresh visitors on five kinds of page, Accept, Reject, Manage preferences, returning visitors, withdrawal (cookies deleted), DNT, GPC, the usage-count opt-out, JuniorGradify and YouthGradify, localhost, URL cleaning, exactly one Google tag, and the banner on a phone. To test on localhost by hand, run `localStorage.setItem("gradify.analytics.dev", "1")` first.
