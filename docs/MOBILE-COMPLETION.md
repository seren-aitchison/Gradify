# Mobile product completion: status and checklist

Where the iPhone and Android apps stand on `main` (after #394, 21 December 2026), and the order to finish them in. The apps are the website
bundled into Capacitor (docs/APPLE-APP-PLAN.md); the product (lessons, flashcards, streaks, plans, tutor) is the website's, so nothing here rebuilds it.

**Status words.** *Implemented* = code and automated tests exist and CI builds it. *Untested* = never run on a real phone, store or push service
(no automated test can show it works there). *Needs config* = built, but off until the owner supplies a key or deploys something. *Missing* = not built.
Nothing below is claimed to work on a device: no real-device test has been run.

## Status

| Area | State | Notes |
| --- | --- | --- |
| Website in the app (every page, links, assets) | Implemented, untested on device | `tests/app-routes.test.mjs` follows every internal link, asset and redirect in the built bundle. iOS and Android CI builds pass on `main`. |
| Email sign-in | Implemented, untested | Same code as the website. A confirmation or reset email link opens in the browser unless universal links are set up (needs the Apple Team ID). |
| Sign in with Apple | Implemented, needs config | Needs the Apple provider enabled in Supabase and the capability on the App ID. Untested. |
| Google sign-in | Hidden in the app by design | Google blocks embedded web views; Apple sign-in and email are offered instead. |
| Account deletion | Implemented, needs config | Function and SQL are rehearsed on real PostgreSQL in CI. Needs the migration applied and `delete-account` deployed. |
| Pro and Ultra subscriptions (RevenueCat, StoreKit, Play Billing) | Implemented, needs config, untested | Monthly only, matching the website (no annual plan exists to sell). Webhook logic is unit-tested for every event type. No sandbox purchase has been made. |
| Restore purchases, manage subscription | Implemented, untested | Button on Pricing and Account; manage opens the store's subscriptions page. |
| Store-compliant paywall wording | Implemented | In the app the pricing page shows auto-renewal, cancellation, refund and Terms and Privacy text instead of the Stripe wording. |
| Grace period, expiry, upgrade and downgrade | Implemented in the webhook, untested | Billing issue becomes `past_due`, expiry becomes `canceled`, product change switches plan, older events never overwrite newer ones. Real RevenueCat events not yet seen. |
| Push notifications | Implemented, needs config, untested | Needs the APNs key, a Firebase project and `push-send` redeployed (docs/NOTIFICATIONS.md). |
| Haptics | Implemented, untested | All ~250 site haptics through the phone's engine. |
| Speech to text (lecture recording, spoken answers, dictation) | Implemented, untested | Stand-in for the browser's `SpeechRecognition`. Accuracy and permission prompts unverified. |
| Microphone, camera, photo permissions | Implemented, untested | Declared on both platforms. |
| Offline | Partial | Pages are bundled so they open offline, and the site's own queue holds answers until the connection returns (`scripts/check-sync.cjs` tests this in a browser). Not tested in the app. |
| Home-screen widgets | Missing, deferred | Needs Swift (WidgetKit); not needed for a beta. |
| Onboarding, streaks, XP, plans, flashcards, mock exams, mind maps, readiness | Exist on the website | Not audited for quality or conversion here. |
| Signed builds, TestFlight, Play internal testing | Pipeline written, never run | `.github/workflows/release-native.yml`. Needs the owner's signing secrets (docs/RELEASE.md). |
| Store listings, screenshots | Missing | Drafts in docs/RELEASE.md. |
| iPad, Mac, Windows | Out of scope for now | |

## Checklist, in order

Complexity: S under an hour, M a few hours, L a day or more. "Owner" means only the account holder can do it.

| # | Work | Depends on | Size | Files | Done when |
| --- | --- | --- | --- | --- | --- |
| 1 | **Supabase set-up (owner).** Apply the migrations from #393 (`20261231220000`, `20261231230000`, the two renumbered ones); deploy `delete-account`, `billing-webhook`, `billing-portal`, `push-send`; enable the Apple provider; add the app's origins to `GRADIFY_ALLOWED_ORIGINS`. | none | M | `supabase/`, docs/BILLING.md | `scripts/supabase-admin.mjs` status shows every migration applied; deleting a test account removes its rows. |
| 2 | **Apple Team ID and universal links (owner gives the ID).** Set `GRADIFY_APPLE_TEAM_ID`, publish `apple-app-site-association`. | Apple Developer account | S | `scripts/aasa.mjs` | A sign-in email link opens the app. |
| 3 | **First builds on real phones.** Run "Build the phone apps", install the Android APK, run the iPhone simulator build; then walk docs/RELEASE.md's device checklist. Fix what breaks. | none | M | whatever the checklist finds | Every line of the device checklist is ticked or has a filed fix. |
| 4 | **RevenueCat, App Store Connect, Play Console (owner).** Products `com.getgradify.app.plus.monthly` and `.pro.monthly`, one subscription group, webhook, public SDK keys in `gradify.config.js`. | 1, 3 | M | `gradify.config.js`, docs/BILLING.md | A sandbox purchase on each store changes the plan on the Account page within seconds; restore, cancel and upgrade also work. |
| 5 | **Signed release builds.** Add the signing secrets and run "Release the phone apps"; first Play bundle uploaded by hand. | 2, 3 | M | `release-native.yml`, docs/RELEASE.md | A build appears in TestFlight and in Play internal testing. |
| 6 | **Push credentials (owner).** APNs key, Firebase project, `google-services.json`. | 1, 5 | S | docs/NOTIFICATIONS.md | A reminder arrives on both phones with the app closed. |
| 7 | **Store listings and review readiness.** Screenshots, text, privacy labels, review notes (demo account, how to reach the paywall). Check privacy.html and terms.html mention the app, purchases, notifications and speech. | 3 | M | docs/RELEASE.md, `privacy.html`, `terms.html` | Both stores accept the listing for review. |
| 8 | **First-session audit.** Run the first session on a phone as a new student; measure time to the first useful answer; fix drop-off points. | 3 | M | `kit/app/onboarding.js`, `welcome*.js` | A new student gets a plan and a first lesson within one session, with no dead ends. |
| 9 | **Retention audit.** Check streaks, reminders, weekly report and the countdown work and read well in the app. | 3, 6 | M | `kit/app/` | Same checks pass on phone widths. |
| 10 | **Offline in the app.** Test airplane-mode study, answer queueing and resume; fix gaps. | 3 | M | `sw.js`, `kit/data/` | A lesson and flashcards can be studied offline and sync on reconnect. |
| 11 | **Widgets.** Only after a beta is out and widgets are asked for. | beta | L | new Swift target | Deferred. |

Items 1, 2, 4, 5 and 6 are the owner's. Items 3, 7 to 10 need a phone in hand. What can be done without either is done: the code, the paywall wording and the release pipeline.
