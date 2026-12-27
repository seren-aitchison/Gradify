# Beta checklist: backend, Apple, and a real-phone pass

Three lists, in the order to do them. Nothing here needs a secret pasted into chat: set each one yourself in its own dashboard.
Live Activity, Siri/Shortcuts and Spotlight are deliberately not built yet; see the last section.

## 1. Backend (Supabase, Stripe, RevenueCat)

**Stripe yearly prices** (details in `docs/BILLING.md`)
1. In Stripe, add a yearly recurring price to the Plus product and to the Pro product.
2. `supabase secrets set STRIPE_PRICE_PLUS_YEAR=price_...` and `STRIPE_PRICE_PRO_YEAR=price_...` (your own values).
3. `node scripts/deploy-functions.mjs billing-checkout`.

**Supabase migrations**, applied in this order (paste into the SQL editor, or `npm run supabase:admin -- migrate <project ref>`):
1. `20261231220000_delete_my_account.sql`
2. `20261231230000_store_subscriptions.sql`
3. `20261231240000_meal_photo.sql`

**Redeploy study-tools** (Gradify AI, Ask and Explain why depend on it): `node scripts/deploy-functions.mjs study-tools`. Then, per `docs/AI.md`: set `ANTHROPIC_API_KEY`, add yourself to `ai_testers`, and read the answers for invented content before switching Gradify AI on for anyone else.

**RevenueCat** (full steps in `docs/BILLING.md`, "Store billing")
1. Create a RevenueCat project with an iOS app and an Android app, both `com.getgradify.app`. Copy the two public SDK keys (`appl_...`, `goog_...`) into `REVENUECAT_IOS_KEY` and `REVENUECAT_ANDROID_KEY` in `gradify.config.js` (they are meant to ship in the app).
2. App Store Connect: accept the Paid Apps Agreement, add banking and tax details, and create the subscription group "Gradify" with `com.getgradify.app.plus.monthly`, `.plus.yearly`, `.pro.monthly`, `.pro.yearly` (leave the pro ones unsubmitted until Ultra is on sale). Google Play: the same product ids.
3. In RevenueCat add the products and one offering named `default`, with packages `plus_monthly`, `plus_annual`, `pro_monthly`, `pro_annual`.
4. Webhook: URL `https://<project>.supabase.co/functions/v1/billing-webhook?source=store`, header `Authorization: Bearer <a long random string>`. Set the Supabase secret `REVENUECAT_WEBHOOK_SECRET` to that same string, and deploy `billing-webhook` and `billing-portal`.

## 2. Apple widget setup and GitHub secrets (so the Cards due widget compiles in CI)

1. Developer portal, Identifiers: register an App ID `com.getgradify.app.widgets`.
2. Add an App Group `group.com.getgradify.app`, and enable App Groups on both `com.getgradify.app` and `com.getgradify.app.widgets`.
3. Profiles: regenerate "Gradify App Store Profile" for `com.getgradify.app` so it carries the App Group. Create a new App Store profile for `com.getgradify.app.widgets` named "Gradify Widget App Store Profile".
4. Download both and base64-encode them on your own machine.
5. GitHub, Settings, Secrets and variables, Actions:
   - update `IOS_PROVISIONING_PROFILE_B64`
   - add `IOS_WIDGET_PROVISIONING_PROFILE_B64`
   - add `IOS_WIDGET_PROVISIONING_PROFILE_NAME` = `Gradify Widget App Store Profile`
   - `IOS_PROVISIONING_PROFILE_NAME` stays `Gradify App Store Profile`
6. Say "done" in chat. The workflow checks that both profiles carry the App Group and names the problem if not. If the widget secrets are missing it builds without the widget, so the app still ships.

## 3. Real-device TestFlight pass

Run "Release the phone apps" (iOS, upload to TestFlight) once step 2 is done, install, and check:
- **Five-tab bar:** Today, Learn, Study, Library, More each open and show the active tab; the bar sits flush to the bottom with no gap under it.
- **Safe areas:** nothing under the notch or Dynamic Island; the home indicator never covers a button; the lightning button never sits on a card, a row arrow or the last item of a list (check Quick tools, Insights, Tasks, Tools).
- **Edge-swipe back:** swipe from the left edge on a pushed screen (a deck, a topic, Study path); the page does not bounce sideways.
- **Liquid Glass:** Tasks, Day, Insights, Study sheet and Quick tools read clearly. Then turn on calm mode and Settings, Accessibility, Reduce Transparency: the blur goes, the cards stay solid and legible.
- **Study path with a real deck:** review a deck properly, open Study path, and confirm done topics get a tick, the ring fills, the Continue label moves to the next topic, and tapping any node opens it.
- **Widget:** add Cards due to the Home Screen; the count matches the app and updates after a review.
- **Gradify AI screens** (Ask, Explain why): only after step 1 has Gradify AI on.

## Written, never compiled: Live Activity, Siri/Shortcuts, Spotlight
The code is in the branch (`ios/App/App/GradifyNative.swift`, `FocusAttributes.swift`, `ios/Widget/FocusLiveActivity.swift`, `GradifyWidgets.swift`; page side `kit/native/activity.js` and `shortcuts.js`). Nothing Swift in this branch has been through Xcode yet, so expect the first CI build to be where a typo shows up. Everything newer than iOS 15 is behind an availability check, so the iOS 15 floor stays. Live Activities need the widget extension, so they only exist once step 2 is done; Siri and Spotlight work without it.

Device checks, after the build is on the phone:
- **Focus timer:** start one in Focus, lock the phone: the clock counts down on the Lock Screen and in the Dynamic Island. Pause and resume change it; Done, a new length, or leaving Focus removes it. Finishing a block ends it. Tapping it opens Focus. (If the app is suspended when a block ends, the activity stays at 0:00 until you open the app: there is no push to end it.)
- **Siri and Shortcuts:** open the Shortcuts app and find Gradify's four (Review my cards, Start a focus timer, Show my day, Ask a study question). Say "Review my cards in Gradify" (it uses the app's name as installed). Each opens its screen, from a cold start and from the background.
- **Spotlight:** swipe down on the Home Screen and search a deck's name: it appears, and tapping it opens the deck. Only deck names are indexed, never card text. To turn it off: `localStorage["gradify.spotlight"] = "off"` (there is no switch in Settings yet).
- **Lock Screen privacy:** the focus task's title (first 40 characters) is shown on the Lock Screen, which anyone holding the phone can read.
