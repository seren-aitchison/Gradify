# Plan: the Gradify iPhone/iPad app

## 1. What I found in `gradify-apple`
- ~13,000 lines of **native SwiftUI** (Today, Plan, Courses, Lesson, Review/FSRS, Life, Exams) plus a tested `GradifyKit` package (FSRS-5, lesson parser, marking, mastery).
- **It has never been compiled.** Its own `CLAUDE.md` says it was written in a cloud session without a Swift compiler, so the first build "may show a handful of small errors".
- **Already there:** `Haptics.swift`, local planner reminders (`UNUserNotificationCenter` in `PlannerStore.swift`), fonts, icon set, light/dark.
- **Not there (despite what we both assumed):** widgets, push notifications (APNs), Sign in with Apple, Google sign-in, StoreKit, any sync with the Supabase account, AI, classes, live games, notes import, offline beyond cached content JSON.
- It covers the *courses* half of Gradify only. Everything built since (notes, AI tools, live quiz, classes, importers, recording) exists only on the website.

## 2. The decision: stop re-implementing the website in SwiftUI
You said it must "look identical" and you were struggling. A SwiftUI re-draw can never stay identical to a website that changes weekly, and every feature would be built twice. So:

**The app becomes a native shell around the website's own code (Capacitor), with native Swift only where Apple makes web a poor fit.**

| Layer | Built with | Why |
|---|---|---|
| Everything you see: Today, courses, lessons, notes, AI tools, live quiz, classes, settings | The website (`kit/`), bundled inside the app | Identical by construction; every site improvement ships to the app; no second codebase |
| Haptics, share sheet, keep-awake | Already written: `kit/native/bridge.js` over Capacitor plugins | |
| Sign in with Apple, push, purchases, widgets, offline store | Small native plugins/extensions (Swift + Capacitor) | These need Apple frameworks |
| FSRS/due-count for the widget | Reuse `GradifyKit` (tested) in the widget extension | The only part of the SwiftUI app worth keeping as-is |

**What happens to the SwiftUI code:** keep it on a `legacy-swiftui` branch; do not delete. Reuse `GradifyKit`, `Haptics.swift`, fonts, icon assets, planner-notification logic. Retire the SwiftUI screens once the shell is at parity.

Trade-off, stated plainly: a web shell feels slightly less "native" than SwiftUI (scroll physics, transitions). With the site's existing Apple-style design, safe-area handling and haptics that is usually fine, and Apple accepts it **if** there is genuine native functionality (guideline 4.2): push, widgets, Sign in with Apple, offline, haptics, share. That list is the plan below.

## 3. Phases
Each phase has an exit test. "Needs you" = something only the account owner or a Mac can do.

**Phase 0: the shell runs (1–2 days, needs a Mac once)**
- `npm run build:app` (exists) → `npx cap add ios` → open in Xcode → run in the simulator. `native.yml` builds an unsigned simulator app on a macOS runner if you'd rather not use a Mac.
- Needs you: Apple Developer Program membership ($99/yr), your **Team ID**, the bundle id (`com.getgradify.app` is already in `capacitor.config.json` and the old project).
- Exit: the site's Today screen runs in the simulator and a lesson can be completed.

**Phase 1: store-blockers (1–2 weeks)**
1. **Sign in with Apple (guideline 4.8).** The site offers Google sign-in, so Apple's option is mandatory. Native: `ASAuthorizationAppleIDProvider` via a Capacitor plugin → `supabase.auth.signInWithIdToken({ provider: "apple", token, nonce })`. Needs you: enable the Apple provider in Supabase, create a Services ID and key in the Apple developer portal. On the web, add the same button only after the provider is configured (a button that errors is worse than none).
2. **In-app purchase (guideline 3.1.1).** Plus/Pro sold inside the app must use StoreKit. Plan: RevenueCat (or StoreKit 2 directly) → App Store Server Notifications → a new Supabase Edge Function that sets the same plan field the Stripe webhook sets (`docs/BILLING.md`), so web and iPhone share one entitlement. Hide the Stripe checkout when `inApp()` is true (`kit/core/origin.js` already exists). Needs you: App Store Connect subscription products, a tax/banking agreement, price points. Check Apple's current rules for linking out to web checkout before deciding anything else: they differ by country and have changed recently.
3. **Allowed origins.** Set once on the Supabase project (it is an environment secret I cannot set from here): `GRADIFY_ALLOWED_ORIGINS="https://getgradify.com,capacitor://localhost,https://localhost"`. Without it every Edge Function call from the app fails CORS.
4. **Universal links.** Serve `/.well-known/apple-app-site-association` listing `<TEAMID>.com.getgradify.app` for `/live/*`, `/class/*`, `/join/*`. **Done on our side:** `scripts/aasa.mjs` writes the file at build time only when `GRADIFY_APPLE_TEAM_ID` is set to a real Team ID (a test refuses placeholders and publishes nothing without it). Needs you: the Team ID, set as that variable where the site is built/deployed. Links are `app.html#/live/join/CODE`, so the file matches the path `/app.html` and the app reads the part after `#`. GitHub Pages serves an extensionless file as a generic type; if Apple's validator objects, put the site behind Cloudflare or similar to set `application/json`.
5. **Share links** already use `publicOrigin()` (getgradify.com, never `localhost`); the test `native-app.test.mjs` guards it.
6. **Privacy:** App Privacy "nutrition label", account deletion inside the app (guideline 5.1.1(v)), and a privacy manifest. Kids: the app is not a Kids Category app; class/live join stays nickname-only.
- Exit: TestFlight build that signs in with Apple, subscribes in the sandbox, and opens a class join link.

**Phase 2: be more than a website (2–3 weeks)**
- **Push notifications.** Done: `device_tokens` table and `register_device` / `unregister_device` (migration `20261231210000`, tested). Needs you: the APNs key; then an Edge Function sends; first uses: streak at risk, task due tomorrow (classes), live game starting. Local notifications remain for the planner.
- **Widgets (WidgetKit).** Cards due today, streak, next task due. Swift extension reading an App Group file the web app writes through a tiny plugin; due-count computed with `GradifyKit`.
- **Offline.** WKWebView does not support service workers on the app's custom scheme, so the shell cannot rely on the website's service worker. The app bundle already contains the code; add (a) a content cache of the course JSON (the old `ContentClient` does exactly this), (b) cards, progress and class work in IndexedDB with a queue that syncs when online (`kit/data/store.js` already has a local mode to build on), (c) an "available offline" indicator and a download-this-course button.
- **Native niceties:** haptics on every correct/wrong, Dynamic Island/Live Activity for a running live quiz (stretch), Siri shortcut "Revise now", Spotlight.
- Exit: airplane mode, a full review session and a class task completed, syncing correctly later.

**Phase 3: launch**
- App Store listing, screenshots (the site's design, light/dark), review notes (demo class code and demo account), age rating, TestFlight beta with real students and teachers, App Review.
- Needs you: the listing copy sign-off and review contact details.

## 4. What I can and can't do from here
- **I can** (and will) build all website-side pieces: the web code, Supabase migrations and functions, the AASA generator, tests, docs.
- **I can't** run Xcode, a simulator, a device, TestFlight, or App Store Connect from this cloud session. Native plugin Swift written here is unverified until someone builds it. If you connect your Mac through Remote Control, I can build and test on it.
- **Only you can** provide: Apple Developer account, Team ID, Apple/Supabase provider settings, App Store Connect products, the `GRADIFY_ALLOWED_ORIGINS` setting, and APNs keys.

## 5. Risks to watch
- **Review rejection under 4.2 (minimum functionality)** if the app ships without native features. Mitigation: ship Phase 1 and 2 items before submitting, and describe them in the review notes.
- **Subscription rules** (3.1.1) are the most common cause of rejection for study apps.
- **Duplicate behaviour:** keep the "web-only" flag (`data-native`) for features that must change inside the app (billing, external links).
- **The old SwiftUI work is not wasted but is not the base any more.** Say so now rather than discover later that two apps need maintaining.

## 6. Build status (17 December 2026)
Built from a cloud session with no Swift compiler or Xcode, so **nothing native has been compiled yet**. The first build is the real test (run "Build the phone apps" in GitHub Actions, or open `ios/App/App.xcworkspace` on a Mac after `npm i @capacitor/cli@7 @capacitor/core@7 @capacitor/ios@7 @capacitor/haptics@7 @capacitor/share@7 @capacitor/status-bar@7 @capacitor/keyboard@7 @capacitor-community/apple-sign-in@7 && npx cap sync ios` (a normal install: `cap sync` only links plugins listed in `package.json`; don't commit that change to the website's `package.json`)).

| Item | State |
|---|---|
| Scope for now | **iPhone and Android phone only.** The iOS target is iPhone-only (`TARGETED_DEVICE_FAMILY = 1`). iPad, macOS and Windows are left for later. The UI is the website's own HTML in Capacitor; native code is limited to the Apple sign-in plugin's entitlement, the privacy manifest and the plugins themselves (no custom Swift or Java). |
| Phase 0: iOS project | Generated by Capacitor 7 and **committed** (`ios/`, bundle id `com.getgradify.app`); the web bundle and Pods are not (`ios/.gitignore`). `native.yml` builds it unsigned for the simulator. |
| Sign in with Apple (iPhone only; hidden on Android) | Uses the community plugin `@capacitor-community/apple-sign-in` (no custom Swift), the entitlement, `signInWithApple()` in `kit/native/bridge.js`, `signInWithApple` in `kit/data/store.js` (`signInWithIdToken` with a hashed nonce), and a "Continue with Apple" button on the two sign-in screens. The button shows **only in the app, and only once Supabase reports the Apple provider on** (`authProviders().apple`). **Needs you:** Apple provider in Supabase, Services ID and key. |
| In-app purchase | Built, switched off until you add the RevenueCat keys: `kit/native/purchases.js` (RevenueCat's Capacitor plugin, no native code of ours), buy and restore flows in `kit/data/billing.js`, store prices on the pricing page, Restore purchases, a webhook branch in `billing-webhook` writing the same `subscriptions` row as Stripe, migration `20261231230000_store_subscriptions.sql`. Owner steps are in `docs/BILLING.md` ("In-app purchase"). Not tested against a real store. |
| Stripe in the app | `startCheckout` and `openPortal` refuse inside the app, and the buy/manage buttons are hidden (`html[data-native]`). With no RevenueCat keys, subscriptions in the app say "aren't available yet". |
| Privacy manifest | `PrivacyInfo.xcprivacy`: no tracking; email, user id and user content, linked, for app functionality. Check it against `privacy.html` and the App Privacy answers before submitting. |
| Universal links | One generator only: `scripts/aasa.mjs` (item 4 above), covered by `tests/aasa.test.mjs`. Needs your Team ID. Also add the Associated Domains entitlement (`applinks:getgradify.com`) in Xcode. |
| Allowed origins | **Needs you:** `GRADIFY_ALLOWED_ORIGINS="https://getgradify.com,capacitor://localhost,https://localhost"` on the Supabase project. |
| The whole site in the app | `scripts/build-app.mjs` bundles every published page (3,684 pages, about 490 MB uncompressed; an App Store build is compressed, check the size in Xcode before TestFlight). Capacitor's server (iPhone and Android alike) sends every address without a file extension to the root page, which would break more than half of the site's internal links. So the **website build** names every file in the bundled copy (`/subjects/` becomes `/subjects/index.html`, `nameFiles`), `appPath()` in `kit/native/bridge.js` does the same for links scripts make at run time, and `tests/app-routes.test.mjs` follows every link in the built app to a file that exists. No native router: stock Capacitor serves it, so there is no Swift or Java for this. `markNative()` runs on every bundled page (`kit/core/site.js`), not only `app.html`. |
| In-app behaviour of the site | Links to `https://getgradify.com/...` open the bundled copy. Exports (about 20 `<a download>` buttons) go to the share sheet, where "Save to Files" works; the web view ignores `download`. Google, Outlook and Apple sign in through the phone's own sheet or secure browser window (never an embedded web view); email stays. Emailed sign-in and reset links return to `https://getgradify.com/app.html` and reach the app as universal links once the Team ID is added (`applinks:getgradify.com` is in the entitlements; until then they open on the website). Needs `@capacitor/app`, added to the iOS job. |
| Account deletion | Built (guideline 5.1.1(v)): `supabase/functions/delete-account` (cancels any Stripe subscription first, then deletes the user; the database cascades the rest), `kit/data/account.js`, a "Delete my account" button on Account when signed in. `tests/account-delete.test.mjs`. **Needs deploying** with the other functions, and the migration `20261231220000_delete_my_account.sql` applied (no service role is used). |
| Recording | The in-browser recorder (`kit/app/record-panel.js`) needs `SpeechRecognition`, which an iPhone web view doesn't reliably provide, so it hides itself there. Uploaded audio still goes to `transcribe`. A native speech plugin with `NSMicrophoneUsageDescription` and `NSSpeechRecognitionUsageDescription` in `Info.plist` is **not built**; add both strings only when it is. |
| Privacy label | The manifest now lists email, user id, user content and audio (linked, app functionality) and product interaction (unlinked, analytics). **Check it and the App Store Connect answers against `privacy.html` and the real data flows (class nicknames, scores, recordings) before submitting.** |
| One branch | This branch now includes `claude/cool-franklin-ktn33c` (merged cleanly, 17 December). Treat this as the app branch and merge, don't work in parallel; there is one universal-links generator, `scripts/aasa.mjs`. |
| Not started | widgets (they need a Swift extension in Xcode, deferred until after the beta), device testing of the offline store, the `legacy-swiftui` branch in `gradify-apple`. |

**Android (phone):** `native.yml` builds a debug APK with the same plugins (haptics, share, status bar, keyboard, app). `android/` is generated each run (`cap add android`), not committed. Sign-in there is email or password (Google refuses embedded web views; Apple is iPhone-only). **Needs you for the Play Store:** a Google Play developer account, an upload keystore (signing), and for App Links the signing certificate's SHA-256 for `/.well-known/assetlinks.json` plus an intent filter in the manifest.

### Build status: push, haptics and permissions

| Part | State |
| --- | --- |
| Push notifications | Built (`kit/native/push.js`, phones as `push_subscriptions` rows, APNs and FCM senders in `push-send`). Needs the owner's APNs key and Firebase project (docs/NOTIFICATIONS.md, "Phone apps"). |
| Haptics | Every haptic on the site (`kit/core/haptics.js`, about 250 call sites) plays through the phone's own haptic engine in the app, with the same per-moment patterns and the Soft / Crisp / Warm profiles. |
| Microphone, camera, photos | Declared on iPhone (`Info.plist`) and Android (workflow step), so recording, scanning and uploads ask the phone instead of failing. |
| Speech to text (recording a lecture, spoken answers, dictation) | Built (`kit/native/speech.js`): the phone has no browser SpeechRecognition, so the app puts a stand-in with the same shape on `window`, backed by Apple's and Android's own recogniser through `@capacitor-community/speech-recognition`. The site's code is unchanged. Not yet tried on a real phone. |

