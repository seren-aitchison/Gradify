# App feature list: built, partial or missing

Audited against the repository on 21 December 2026, from the "App only" and "Both" lists. "Found" means a module for it exists
(a keyword and file search, then a look at the file names); it does **not** mean it was tested on a phone or is finished to the
list's full wording. "Not found" means no module or word for it anywhere in `kit/`.

## Found in the repo (most of the list)
| Feature | Where |
| --- | --- |
| Wallet-style cards, card selector, staged reveal | `kit/cards/` (learn, qualifications, career, fitness, wellbeing, habits, compliance, life admin), `kit/app/cards-view.js` |
| Swipe feed, duels | `kit/learning/swipe.js`, `kit/app/stream.js`, `kit/game/rivals.js` |
| 10-second win, Morning Door, Quiet Mode, Opportunity Window, Wind Down, Doodle, somatic check-in, weather-aware | `kit/delight/rituals.js`, `kit/app/rituals-views.js`, `kit/intel/nudges.js` |
| Reverse trial, Pro/Ultra gating | `kit/app/pro-preview.js`, `kit/data/plan.js` |
| Haptic profiles (Soft, Crisp, Warm) and phone haptics | `kit/core/haptics.js`, `kit/native/bridge.js` |
| Push notifications | `kit/native/push.js`, `kit/core/push.js`, `supabase/functions/push-send` |
| Notification sound choice, companion, Studio customisation | `kit/app/studio-views.js`, `kit/studio/` |
| QR generate (and scan paths) | `kit/wallet/qr.js`, `kit/app/request-views.js`, `kit/app/live-views.js` |
| Checked flashcards, Notes Studio, mind maps, practice questions | `kit/cards`, `kit/notes`, `kit/maps`, `kit/assess` |
| Spaced repetition (FSRS), BKT mastery, knowledge graph, spec coverage | `kit/learning/srs.js`, `bkt.js`, `kit/intel/graph.js`, `kit/course/spec-view.js` |
| Wrong-answer analysis (blind spots, trap cards, reason patterns), exam traps, model-answer teardown | `kit/learning/blindspots.js`, `kit/app/live-views.js`, `exam-traps/` |
| Voice tutor, lecture capture, speech to text | `kit/ai/voice.js`, `kit/app/record-panel.js`, `kit/native/speech.js` |
| Accessibility settings (dyslexia font, motion, spacing, contrast) | `kit/core/access-panel.js` |
| Anki and Quizlet import | `kit/ai/tools.js` |
| Wallet, credentials, proof export, Evidence grades, verifier | `kit/wallet/`, `kit/app/record-views.js` |
| AI Interview Mirror | `kit/cards/career/mirror.js` |
| Life-OS cards, habits, burnout and load, intelligence engines, planner, calendar sync | `kit/intel/` (about 40 engines), `kit/life/`, `kit/lifeos/` |
| Fitness and body: exercise library, recommendations, body store | `kit/sport/` |
| Social: masks, rules, props, circles, Gradify ID card | `kit/social/`, `kit/app/social-views.js`, `kit/app/community.js` |

## Not found: can be built here (web and app, no new native code)
1. ~~Explain It Back, Teach a Classmate, Question Author mode.~~ **Built** (`kit/learning/explain-back.js`, `kit/app/explain-back-views.js`, route `#/explainback`, Account › AI study tools). It checks your words against your own flashcard set, on the device, with no AI; it cannot judge understanding and says so. Only the empty state was viewed on screen; the logic is unit-tested.
2. ~~Mark Scheme Voice~~ **Built** (`kit/ai/mark-voice.js`; a "Listen to the mark scheme" button on the AI practice exam). It reads only the paper's own answer and mark points, using the phone's voice.
3. ~~Study Rooms~~ **Built** (`kit/live/room.js`, `kit/app/room-views.js`, route `#/room`, Account › Live quiz tile). Anonymous symbols, focus or break, up to 12, nothing saved, no chat or scores. The room logic is unit-tested over an in-page network; the live view needs Supabase Realtime and was not run end to end here.
4. ~~Range-of-motion and time-under-tension tracking~~ **Built** as a tempo timer (`kit/sport/tempo.js`, `kit/app/tempo-views.js`, `#/tempo`, linked from Fitness). Time under tension is calculated from the tempo; range of motion is the learner's own rating (no camera or sensor).
5. ~~Photo food logger~~ **Built as a manual log with an optional photo** (`kit/sport/food.js`, `kit/app/food-views.js`, `#/food`, linked from Fitness). The photo is shrunk and kept on the device, never uploaded; no calories are read from it (that would need a vision model) and there are no targets or streaks.
6. ~~Equity Bridge offline QR credentials~~ **Built, but not usable yet** (`kit/wallet/pass.js`, `kit/app/pass-views.js`, `#/pass`, linked from the wallet): a signed one-line pass that fits one QR code and verifies offline with only a public key. Gradify cannot issue passes and phones cannot verify them until Gradify's signing key exists (`PASS_KEYS` is empty on purpose; same key as `/.well-known/did.json`). Tested with a throwaway key.

## Not found: needs native code, hardware or accounts (not started)
- Live Activity and lock-screen timer, alternate app icons, home-screen widgets: Swift extensions in Xcode.
- Apple Health, Health Connect, Oura, Whoop, Garmin: native plugins and each partner's developer approval.
- EGYM and iFIT bridge: partner agreements and APIs.
- On-device Form Score with rep replay, Vocal Fatigue Detector, Facial Exertion Mirror, ACL/injury screener, AI body scan: a pose or face model running on the phone, plus clinical and privacy review. These make health claims, so they need a safety and regulatory decision first.
- Wearable-driven readiness (depends on the wearables above).

## Judgement calls from the list
Smart Plan, readiness forecast and timed exams are already gated in the app and previewed on the website. Offline: the whole site is bundled in the app.


## Home Screen widget

Built, not yet run on a device: `ios/Widget/GradifyWidget.swift` (small and medium, cards due today, tap opens Study), `GradifyWidgetPlugin` bridge, `kit/native/widget.js`, CI step `Add the Home Screen widget` in `release-native.yml`. Needs the App Group and a second profile (docs/RELEASE.md). Live Activities, Siri, Spotlight and Focus filters are still not built.

## Grade tracker

Built (`#/grades`, Progress section): per subject, current against goal, history, and one calm next step from plain arithmetic (kit/learning/grades.js). Kept on this device. Already in Gradify before this round, so not rebuilt: four-button card grading with the next review time, add-anything import, the focus timer, heatmaps.
