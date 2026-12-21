# Releasing the phone apps

How a build gets from `main` to testers. The unsigned build check is `.github/workflows/native.yml`; signed builds are `.github/workflows/release-native.yml`
("Release the phone apps", run by hand). The release workflow has **not been run**: it needs the secrets below, and expect to fix a detail the first time.

## Repository secrets (Settings, Secrets and variables, Actions)

| Secret | What it is |
| --- | --- |
| `APPLE_TEAM_ID` | The 10-character Team ID (Apple Developer, Membership) |
| `IOS_DISTRIBUTION_CERT_P12_B64` | An "Apple Distribution" certificate exported as .p12, then `base64 -i cert.p12` |
| `IOS_DISTRIBUTION_CERT_PASSWORD` | The password you set when exporting it |
| `IOS_PROVISIONING_PROFILE_B64` | An App Store profile for `com.getgradify.app` (with Push Notifications, Sign in with Apple and Associated Domains), base64 |
| `IOS_PROVISIONING_PROFILE_NAME` | That profile's name exactly as Apple shows it |
| `APP_STORE_CONNECT_KEY_ID`, `APP_STORE_CONNECT_ISSUER_ID`, `APP_STORE_CONNECT_KEY_P8` | An App Store Connect API key (Users and Access, Integrations), for the TestFlight upload |
| `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` | An upload keystore (`keytool -genkeypair ...`), base64. **Keep a safe copy: losing it is painful.** Play can re-sign with its own key (Play App Signing, on by default). |
| `ANDROID_GOOGLE_SERVICES_JSON_B64` | Firebase's `google-services.json`, base64 (push on Android) |

## Accounts and set-up only the owner can do

1. Apple Developer Program, enrolled as Gradify Ltd; App ID `com.getgradify.app` with Push Notifications, Sign in with Apple, Associated Domains and In-App Purchase.
2. App Store Connect: create the app; one subscription group with Pro and Ultra monthly products (`com.getgradify.app.plus.monthly`, `com.getgradify.app.pro.monthly`).
3. Google Play Console (one-off $25): create the app; the same two subscriptions; upload the first bundle by hand to Internal testing, then add testers.
4. RevenueCat: both stores connected, entitlements for Pro and Ultra, the webhook (docs/BILLING.md), the public SDK keys into `gradify.config.js`.
5. Supabase and push credentials: docs/MOBILE-COMPLETION.md items 1, 2 and 6.

## Making a build

1. Actions, "Release the phone apps", Run workflow. Pick the platform and a version (the build number is the run number, so it always rises).
2. iPhone: it archives, exports the .ipa, uploads to TestFlight. Add testers in App Store Connect; internal testers need no review.
3. Android: download the `.aab` artifact and upload it in Play Console, Internal testing.

## Device checklist (do this before inviting anyone)

Each on a real iPhone and a real Android phone, on mobile data as well as wifi.

- Opens to the app screen, not the marketing page; no white flash or loop.
- Email sign-up, confirmation link, sign-in, sign-out, password reset; Sign in with Apple (iPhone).
- Every bottom-nav and menu route opens; the back button and swipe-back behave; external links open in the browser and come back.
- A lesson, flashcards, a mock exam, a mind map and the planner: render correctly, scroll, keyboard doesn't hide the field in use.
- Recording a lecture and a spoken answer: the permission prompt appears once, text appears, stop works, a phone call or app switch mid-recording doesn't lose the text.
- Camera and photo upload; share and download (the share sheet appears).
- Haptics feel right and switch off in Settings.
- Airplane mode: open the app, study, answer; reconnect and check the answers sync. Close and reopen mid-lesson (resume). Slow connection.
- Purchases (sandbox): buy Pro, see the plan change, restore on a second install, upgrade to Ultra, cancel, expire. Delete the account: it is gone and the sign-in fails.
- Notifications: allow, receive one with the app closed, tap it and land on the right page; deny and see the message.
- Rotate, small phone, large phone, dark mode, text size up.

## Store listing drafts

- **Name:** Gradify. **Subtitle (30):** Revision, planned for you. **Category:** Education.
- **Short description (Play, 80):** Revision that plans itself: lessons, flashcards, mock exams and an AI tutor.
- **Screenshots (6.9-inch iPhone and a phone for Play):** Today with the plan; a lesson with a question; flashcards; a mock exam result; the planner or readiness view; Pro.
- **Privacy label:** matches privacy.html: account email, study activity and notes linked to the account, purchases, diagnostics; no tracking; microphone audio is turned into text on the phone and not kept unless the learner saves it.
- **Review notes:** give Apple and Google a demo account; say the paywall is on the Pricing screen (Account, Plans); say Restore purchases is on the same screen; subscriptions are monthly auto-renewing; account deletion is under Account, Delete my account.
- **Links needed:** support (hello@getgradify.com), privacy (https://getgradify.com/privacy.html), terms (https://getgradify.com/terms.html).
