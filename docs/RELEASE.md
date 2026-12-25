# Releasing the phone apps

How a build gets from `main` to testers. The unsigned build check is `.github/workflows/native.yml`; signed builds are `.github/workflows/release-native.yml`
("Release the phone apps", run by hand). The release workflow has **not been run**: it needs the secrets below, and expect to fix a detail the first time.

## While the Apple Developer membership is pending

Nothing needs Apple to be ready except the iPhone signing, TestFlight and Sign in with Apple. So now:

- **Android beta can start today.** Run "Build the phone apps" and install the debug APK on any Android phone (Settings, allow installs from this source) to try the app and work through the device checklist. For testers who aren't in the room, a Play Console account ($25, no Apple involved) gives Internal testing through the signed bundle from "Release the phone apps".
- **iPhone: the simulator build** (also from "Build the phone apps") runs on a Mac with Xcode, for checking layout and flows. Without the account there is no installing on a real iPhone.
- **No upload is attempted.** The release workflow's TestFlight upload defaults to off, and the iPhone job stops at its first step naming any missing Apple secret.
- **Ready for the day it activates:** the signing steps, App ID capabilities list, profile and API-key instructions above, the device checklist, and the store listing drafts. Then the order is: create the App ID and distribution certificate, make the App Store profile, add the secrets, run "Release the phone apps" with the iPhone build and upload switched on, and add testers in App Store Connect.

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

## The Home Screen widget (cards due today)

The widget is built only when its two profile secrets exist, so the release workflow keeps working without it. It shows how many flashcards are due today; the app writes that number into a shared App Group and the widget reads it. Native code: `ios/Widget/` (the extension), `GradifyWidgetPlugin` in `ios/App/App/AppDelegate.swift` (the bridge), `scripts/add-widget-target.rb` (adds the target on the build machine; the committed project is unchanged).

Apple Developer portal, in order (Certificates, Identifiers & Profiles):

1. **Register the widget's App ID.** Identifiers, +, App IDs, App. Explicit bundle ID `com.getgradify.app.widgets`, description `Gradify Widget`. Capabilities: tick **App Groups**. Continue, Register.
2. **Create the App Group.** Identifiers, filter to **App Groups** (top right), +. Description `Gradify`, identifier `group.com.getgradify.app`. Register. Then open **both** App IDs (`com.getgradify.app` and `com.getgradify.app.widgets`), tick **App Groups**, press **Configure**, tick `group.com.getgradify.app`, Continue, Save. (Saving the main App ID tells you its profiles are now invalid: that is expected.)
3. **Regenerate the app's profile and make the widget's.** Profiles: open `Gradify App Store Profile`, Edit, Save (or delete it and make it again: App Store Connect, the `com.getgradify.app` App ID, your Apple Distribution certificate, the same name), download. Then +, **App Store Connect** distribution, App ID `com.getgradify.app.widgets`, the same certificate, name it `Gradify Widget App Store Profile`, download.
4. **GitHub secrets** (Settings, Secrets and variables, Actions). Update the app's two and add the widget's two:
   - `IOS_PROVISIONING_PROFILE_B64` and `IOS_PROVISIONING_PROFILE_NAME`: replace with the regenerated app profile (`base64 -i file.mobileprovision | pbcopy`, and its exact name).
   - `IOS_WIDGET_PROVISIONING_PROFILE_B64`: new, the widget profile encoded the same way.
   - `IOS_WIDGET_PROVISIONING_PROFILE_NAME`: new, `Gradify Widget App Store Profile`.

The workflow checks both profiles contain `group.com.getgradify.app` and says so if one doesn't. On the phone: press and hold the Home Screen, +, Gradify, Cards due. Open the app once first so it can send the number. Not yet verified on a device.

## Supabase, in order (owner; nothing here was or will be done without approval)

I can't see or change production from a cloud session, so none of this has been applied. It follows docs/BACKEND-STATUS.md: a verified backup and a rehearsal first.

1. **Back up and rehearse** with the usual commands in `scripts/supabase-admin.mjs` (the CI test suite already rehearses every migration on real PostgreSQL).
2. **Check two renumbered migrations first.** To avoid a clash with `main`, `study_tools` and `classes` were renumbered from `20261231120000` and `20261231130000` to `20261231120001` and `20261231130001`. If either was ever applied to production under its old number, record the new number in `supabase_migrations.schema_migrations` instead of running it again. To check: `select version, name from supabase_migrations.schema_migrations where name in ('study_tools','classes')`. Nothing in the repository says they were applied.
3. **Apply the pending migrations**, in version order. Those from the phone-app work are `20261231220000_delete_my_account.sql` (the delete-my-account function) and `20261231230000_store_subscriptions.sql` (four columns on `subscriptions`). Both are additive; the second only adds nullable columns. Push notifications need no migration.
4. **Deploy the functions.** `delete-account` is new: `supabase functions deploy delete-account` (leave JWT checking on: the learner is signed in). For the existing ones use `node scripts/deploy-functions.mjs billing-webhook billing-portal push-send`, which keeps each function's current JWT setting, so `billing-webhook` and `push-send` stay open to the callers that can't send a login token (RevenueCat, Stripe, the scheduler).
5. **Secrets** (`supabase secrets set`): `REVENUECAT_WEBHOOK_SECRET`; `APNS_KEY_P8`, `APNS_KEY_ID`, `APNS_TEAM_ID` once Apple activates the account; `FCM_SERVICE_ACCOUNT` for Android push; `STORE_PRODUCTS_PLUS` and `STORE_PRODUCTS_PRO` only if the product ids differ.
6. **Auth settings:** enable the Apple provider; enable the **Google** and **Azure (Microsoft)** providers (each with its own OAuth client from Google Cloud and Microsoft Entra; Azure's tenant URL `https://login.microsoftonline.com/common/v2.0` covers Outlook and Microsoft 365 accounts) and add `com.getgradify.app://auth` to Authentication, URL Configuration, Redirect URLs, since the phone app's provider windows return there. A provider's button appears only once it is on, so nothing shows broken before then; add the app's origins to `GRADIFY_ALLOWED_ORIGINS` (`capacitor://localhost` on iPhone and `https://localhost` on Android, plus `https://getgradify.com`).
7. Check afterwards: delete a test account (its rows go and sign-in fails); send a RevenueCat TEST event to the webhook (it answers 200).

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

## Google sign-in inside the app

Google refuses to sign anyone in inside an app's embedded web view (error `403 disallowed_useragent`), so the app uses what other phone apps use: Google's own **account sheet** over the app (iPhone: Google Sign-In; Android: the system's Credential Manager), via `@capgo/capacitor-social-login`. The person taps an account on their phone; the app gets a Google ID token and signs in to Supabase with it. Set up once:

1. Google Cloud, APIs and Services, Credentials: create an OAuth client of type **Web application** and one of type **iOS** (bundle id `com.getgradify.app`); for Android also create an **Android** client (package `com.getgradify.app` and the app's signing SHA-1).
2. Put the Web client's id in `GOOGLE_WEB_CLIENT_ID` and the iOS client's id in `GOOGLE_IOS_CLIENT_ID` in `gradify.config.js` (public ids, not secrets). The iPhone build then adds `GIDClientID` and the reversed URL scheme itself.
3. Supabase, Authentication, Providers, Google: enable it with the **Web** client id and secret, add the iOS and Android client ids to "Authorized Client IDs", and switch on **Skip nonce checks** (Google's native iOS sheet doesn't pass Supabase's nonce).

Until the Web client id is set the app falls back to Google's page in the system browser window, which still shows Google's account chooser.

**On the website** the same Web client id drives Google's own "Continue with Google" button (Google Identity Services): it opens Google's real account chooser in a popup and the page signs in without navigating away. In the Web client's settings add `https://getgradify.com` (and `https://www.getgradify.com`) under **Authorised JavaScript origins**. Nothing is simulated: it needs the real Web client id and the Supabase Google provider, and until they are set the old redirect button stays.

## One subscription per account

Apple, Google Play and Stripe all write the same `subscriptions` row for the account (the store ones through RevenueCat's webhook, Stripe through its own), so the plan follows the person to every device and to the website. The website's checkout refuses to start a second subscription for someone already billed by the App Store or Google Play (`billing-checkout` answers 409 and says where to manage it), and sends a Stripe subscriber to Stripe's billing portal instead of a new checkout. Pro and Ultra are not offered for purchase in the apps until the RevenueCat keys are set and the store products exist.

## Android test builds: one fixed debug key

The Google sign-in Android client is tied to the SHA-1 of the key an APK is signed with, and Gradle makes a new random debug key on every CI run. So the "Build the phone apps" workflow can use a fixed one: create the secret `ANDROID_DEBUG_KEYSTORE_B64` (the base64 of a debug keystore, alias `androiddebugkey`, passwords `android`) under Settings, Secrets and variables, Actions. It is only a test key and never goes in the code. Register its SHA-1 once in the Android OAuth client. Without the secret the build still works with a random key (Google sign-in on Android then fails). Release builds use the Play app-signing key instead, whose SHA-1 is added as a second Android client.


## Outlook and Apple (iCloud) sign-in: website and both apps

- **Outlook** is Supabase's `azure` provider (Outlook, Hotmail, Live, work and school accounts). The button says "Continue with Outlook".
- **Apple** covers iCloud email (and any Apple ID). iPhone app: Apple's own sheet. Website and Android app: the same browser sign-in window Google and Outlook use (Supabase `signInWithOAuth`, provider `apple`). For that, in Supabase's Apple provider add the **Services ID** and the key, and list `https://ezlohntrnassgsbofcfc.supabase.co/auth/v1/callback` as the Services ID's return URL in Apple's developer site (needs the Apple Developer account).
- Each button only shows once its provider is switched on in Supabase.
