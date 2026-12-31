# The Gradify UX system

One set of interface components for every Gradify page: each course (`kit/course/course.js`), each subject site's
homepage (`kit/core/subsite-home.js`), the Gradify homepage (`index.html`), the study app (`kit/app/main.js`) and the
Journey page. They live in `kit/ui/` with their styles in `kit/styles/ui.css`, and they're tested once
(`tests/ui.test.mjs`) instead of being rewritten slightly differently for each site.

The aim: a learner never has to ask "Where do I find that?", "Where was I?" or "What should I do next?".

## Foundations: the Gradify Design System

**Apple-first.** Generous whitespace, large confident type, one accent colour, calm motion and very clear navigation
are the base for every page. The other influences are used selectively, where they earn their place:

| Where | Approach |
| --- | --- |
| Marketing homepage, subject landing pages | Apple editorial: centred headlines, white and soft-grey bands, big product shots, one cinematic moment per page |
| LifeOS dashboard, the study app | Apple + Linear: dense but calm; cards, sidebars, hairline borders, keyboard-first |
| Progress and analytics | Stripe-style charts: clear axes, one highlight colour, animated only on first view |
| Flashcards, quizzes, habits | Duolingo-style feedback: instant, rewarding, never noisy |
| 3D anatomy, 3D Earth | Three.js and 3D CSS, used for memorable moments only |
| Course content | Minimal and highly readable |

**Tokens.** `kit/design/tokens.json` is the source: fonts (Inter on every platform, self-hosted with its optical-size axis, with San Francisco and the system fonts as fallbacks; Geist Mono for code and maths working only; the weights and tracking are in "Gradify typography" at the end of `kit/styles/base.css`),
a seven-step type scale (hero, title, heading, lead, body, eyebrow, caption), spacing (4 → 128px and a fluid section
gap), radii, content widths, colour for both themes, and motion (Apple's ease, 180 / 320 / 700ms). `kit/styles/system.css`
is the same values as CSS custom properties (`--ds-*`), and `tests/design-tokens.test.mjs` fails if the two drift. The
accent is Gradify indigo (#4641ff light, #5b55ff dark), checked for WCAG AA with white text. The brand spectrum is
used on one phrase per page at most.

**Components** (`kit/styles/system.css`, opt in with `<body class="ds">`): `.ds-section` (`.alt` for the grey band),
`.ds-eyebrow`, `.ds-hero`, `.ds-title`, `.ds-heading`, `.ds-lead`, `.ds-spectrum`, `.ds-actions`, `.ds-btn`
(`.secondary`), `.ds-more` ("Learn more ›"), `.ds-tiles` / `.ds-tile`, `.ds-shot` (`.ds-zoom` opens up as it
scrolls), `.ds-stats`, and `.ds-reveal` (a calm fade-up, `kit/ui/reveal.js`). Everything still for reduced motion.

**Interface components** (same file, plain class names that work on any page, with or without `body.ds`):
`.ds-header` (translucent sticky bar; on phones the links get their own scrolling row), `.ds-footer`, `.ds-card` /
`.ds-cards` (a `.ds-card-link` makes the whole card clickable, with the focus ring on the card), `.ds-badge`
(`.accent`, `.success`, `.warning`, `.danger`), `.ds-field` / `.ds-input` / `.ds-hint` / `.ds-error` / `.ds-search`,
`.ds-stat` / `.ds-stat-row`, `.ds-notice` (`.info`, `.success`, `.warning`, `.danger`) and `.ds-empty`. Every colour
comes from a token (status colours are AA on their own backgrounds in both themes; input borders use `--ds-field` and
focus rings `--ds-focus`, both at least 3:1 against every surface; `--ds-line` is for decorative separators only) and nothing uses `!important`;
`tests/design-tokens.test.mjs` checks both. Homepage-only overrides in `assets/styles.css` are not part of the system
and are never copied into subject sites. The review page is `labs/design-system/` (never published). How to use each component (markup, phones, light and dark, keyboard,
screen readers, error and empty states) is in `docs/DESIGN-SYSTEM-COMPONENTS.md`.

**Appearance.** Every page follows the device's light or dark setting by default (`kit/core/theme-boot.js`). The
sun/moon button picks light or dark for this device, and **Reading and accessibility → Appearance** offers
"Match my device", Light and Dark, so following the device can always be chosen again. "Reset everything" returns to
matching the device.

**The Gradify look (November 2026).** Every surface now shares one visual language: white (dark: near-black) rounded
tiles with a hairline and a soft shadow on the soft page, strong text, coloured squircle icons, the Gradify gradient
for the one bold moment on a page, and the action card (`.g-action`) wherever a page says what to do next. Search pages:
`assets/seo.css` (tokens on `main.seo`). Homepage, Pricing, Journey: `assets/styles.css`, `pricing.html`,
`kit/styles/game.css`. Subject sites: the end of `kit/styles/subsite.css` (the closing is a deep shade of the site's
colour with the gradient along its top). Study app: the end of `kit/app/app.css` (panels are solid tiles through the
glass tokens, so panels with their own colours keep them). Rules written as `:root …` are left alone by
`scripts/theme-tokens.mjs`; use that for white text on a coloured background.

**The lesson reading layer (November 2026).** How a lesson reads is set once, at the end of `kit/styles/course.css`
(scoped to `.co.co-reading .co-read`, so the 3D model pages keep their own look), and every course on every subject
site gets it. The rules:
- *Paper, not glass.* The lesson sheet is solid (`--ls-sheet`) with a hairline and a soft shadow; glass stays for the
  chrome around it (outline, lesson bar, rails).
- *The subject's own colour.* `--lc` is the site's `--accent`; `--lc-ink` mixes it towards the ink so text in it is AA on
  any accent; `--lc-wash` and `--lc-line` are its tint and edge. Goals, section numbers, bullets and the next-lesson card use it.
- *One label voice.* Every eyebrow in a lesson is `--ls-label` (sans, 13px, 650, sentence case). Mono is for code, maths
  working, keys and timers only; navigation numbers are sans with tabular figures.
- *Four callouts, one shape.* Key idea (subject colour), worked example (`--ls-ok`), common mistake (`--ls-warn`) and
  safety (`--ls-bad`): a tinted surface, a 4px rail, a labelled icon, and body text always in the ink colour. Worked
  example steps are a numbered timeline.
- *Answers are lettered rows* (A, B, C…) with hover, picked, right (✓) and wrong (✕) states that don't rely on colour alone.
- *The end of a lesson says where you are.* The topic strip (`topicStrip()` in `kit/course/course.js`) shows one segment
  per lesson in the topic on the closing panel and in the completion dialog, and fills in the one just finished.
  Previous / up / next are three even cards. While a dialog is open the phone dock steps aside.
- Checked with axe (WCAG 2 A/AA) on lessons in four subjects, light and dark, and on course home and the syllabus.

**The page (November 2026, second pass).** The page is pure white in light mode and pure black in dark: no lavender
wash and no coloured light at the edges (the aurora, the course's CSS light and the GPU glass scene are all plain).
Colour comes from the content, from the spot illustrations and from a few background motifs. Every piece of text sits
in a box (a tile, card, sheet or bar) wherever a motif could reach it. The Gradify bar is plain frosted glass in the
mode's colour with a hairline. The action card's edge gleams in pink, yellow, orange and the mode's contrast (black on
white, white on black), with a glint that runs round it, still when motion is reduced.

**The Gradify look (December 2026): Duolingo, knowt and Proton Mail on the Apple base.** Inter, hairline borders and
12px corners stay; the interface gets friendlier and more tactile. Shared rules are at the end of `kit/styles/base.css`
(tokens `--gl-*`, rules lifted with `:not(#gl)`), the study app's at the end of `kit/app/app.css`.
- *Buttons press (Duolingo).* The main action is Gradify indigo (it was ink) standing on a darker ledge
  (`--gl-ledge`) and sinks onto it when pressed; outline buttons stand on a ledge of the line colour. A Studio colour
  still leads, with a ledge mixed from it. Still for reduced motion; no ledge in high contrast.
- *Tiles answer the pointer (knowt).* A clickable tile's hairline turns its colour (`--k`, else the accent) and it
  lifts. The home page's level tiles each have a coloured squircle icon (`LOOK` in `kit/ui/study-picker.js`).
- *The app is shaped like Proton Mail.* Top bar and sidebar sit flat on a soft canvas (`--gl-canvas`); the open screen
  is one white (dark: black) sheet (`--gl-sheet`), breadcrumb on top. The sidebar opens with **New** (the create menu,
  key C), section labels are sentence case, and the open screen, the phone's section pills and the tab bar are all
  marked with the accent tint.
- *Study sessions feel like Duolingo.* A thick progress bar, and Again / Hard / Good / Easy (and the "How sure?" row)
  as chunky buttons in their colour on a ledge. Progress bars everywhere are thicker and rounded with a highlight;
  each keeps its own colour.
- *Second pass.* The homepage's "How it works" steps are soft colour panels (indigo, pink, green) with a numbered badge
  on a ledge; the sample lesson and the plans are white cards with a hairline and a ledge, Pro outlined in the accent.
  Every subject site's course tabs and lesson filters mark the open one with the accent tint, like the app's sidebar;
  the last solid-ink buttons (Your Year's board, the welcome's upload tile) are the indigo on its ledge. Homepage rules
  are at the end of `assets/styles.css` (lifted with `:not(#gl)`, since older rules there carry an id).
- *Third pass: contrast, colour, short words.* Grey text and hairlines are firmer site-wide (`--mute`, `--faint`,
  `--line`, `--line-strong`, `--g-sub`, `--g-edge`, `--ds-fg-2`, `--ds-line`, at the end of `kit/styles/base.css`).
  Course pages (end of `kit/styles/course.css`): every sheet has a 2px edge and a ledge (`--cs-edge`, `--cs-ledge`);
  the home hero is white with the subject's colour on the drawing's disc and the words kept clear of it; level, daily
  goal and 14 days are three chunky tiles, the 14-day strip under its number; Up next cards are bright with dark
  words, their arrows outside them; the subject's note is one line that opens in full; Revise tiles each have a
  colour. Headings and blurbs are a few words: say it in one short line or leave it out.
- *Nothing sits on text.* Floating buttons keep a right-hand gutter from 720px up (`kit/styles/ui.css`); on phones the
  quick-tools button stays off course pages, which have their own dock. The page ribbons (`kit/ui/motifs.js`) count a
  card as a box only if its background is close to solid (`alphaOf`, `solidImage`).
- *Fourth pass: modules with coloured edges.* Each block is its own card with a 1.5px edge in its own hue and a ledge in
  a softer shade (`--mk` per module, end of `kit/styles/course.css`). The course home's top is a lesson card with
  level, goal and days in their own column beside it (a row of three small tiles on a phone). Lesson titles are
  lighter (600 to 650); a lesson's notice is the lesson's width; its facts are small pills with coloured edges.
- *iPhone.* A step-by-step lesson on a phone fills the screen: no site bar, the progress row sticks under the notch,
  and a close button leaves the lesson from any step. Fields are 16px on touch screens (no zoom on tap), taps don't
  flash or wait, hover lifts don't stick, and Safari's bar matches the white page (`theme-color`).
- *Fifth pass: the trail, and pages that answer your hand.* One way around on every page (`kit/ui/trail.js`): once
  the page's own breadcrumb (or a subject site's header, or a course's) has scrolled away, a slim bar keeps it at the
  top. Each step goes back up; the last opens a menu of this page's sections (**On this page**, the one you're reading
  marked) and the pages beside it (**Near here**); the section you're in shows after the page's name, in its colour; a
  thin line shows how far down you are; search and back-to-top sit at the end. The static breadcrumbs (`nav.crumbs`)
  are pills with chevrons, where you are on a tint, one scrolling line on a phone that starts at the end.
  `kit/ui/play.js` makes cards respond everywhere: a glow in the card's own colour under the pointer, a press under a
  finger, cards further down rising in as they scroll into view, and on the free pages (`main.seo`) each h2 section
  takes the next hue (`paintSections`, `--sk`): a coloured marker, coloured edges and ledges, ticked takeaways, red
  mistakes, numbered lesson cards (end of `assets/seo.css`). All still for reduced motion and high contrast.
- *Sixth pass: shorter pages, fewer clicks, one shape.* Every box has 12px corners (pills too, since the harmony pass: buttons, tabs, chips and fields are all 12px). Long lists
  fold to their first few with **Show all N** (`foldLong` in `kit/ui/play.js`: lessons, key terms, takeaways, FAQs,
  card and link lists; fewer on a phone; the rest stay findable with find-in-page). Key-term cards and takeaways sit
  two to a row; the footer is one row of columns (words that wrap on a phone); on a phone the study picker is two to a
  row, the homepage's How it works is a row you swipe, and Explore's sites are two to a row. `kit/ui/jump.js`: the
  header's **Subjects** opens every subject (read from the Subjects page) with its course beside it, a fold-out in
  the phone menu, so any subject is one click from any page. Headings are 700 / 650 / 630 (a course's titles 650).
  Topic pages show real superscripts in formulas (aᵐ⁺ⁿ, not am+n).
  A subject site's home on a phone: steps you swipe, topics and features two to a row, the day in a 2 x 2
  (end of `kit/styles/subsite.css`). Course banners on subject-site homes are one or two lines.
- *Subjects in their own colours.* In the header's Subjects menu each subject has its Gradify site's colour (a dot
  on desktop; on a phone a pale chip in that colour, 12px corners, no border) under group headings in the group's
  colour; the app's set-up chips match. The study picker's "Or browse" links are small tinted 12px buttons. A
  lesson's first step shows where it sits as a tag in the lesson's colour, and its time and concepts as coloured pills.
- *Tables on a phone.* Any table in a page's main content with three or more columns becomes a list of small rows
  on a phone: the first cell is the row's title, the others carry their column's heading (`stackTables` in
  `kit/ui/play.js`, which copies the headings into `data-label`). Pricing's Ultra card is one column on a phone, and
  the Pro list's groups are small coloured labels with room above.
- *Every subject, from every subject site.* A subject site's "All Gradify sites" link (under More, and in the phone
  menu) is now "Other subjects": the same coloured chips by group as Gradify's own header (`mountSwitch` in
  `kit/ui/jump.js`, loaded by `kit/core/subheader.js`), with the site you're on outlined. The pages people are sent
  to (a shared pack, a proof or credential check, a household or school page, the community policy) carry Gradify's
  header and footer (`HUB_PAGES` in `scripts/sync-headers.mjs`); a page action from their old bar keeps its own row.
- *Quizzes and study sessions are focus screens.* While a flashcard session (app), a unit quiz, a target test or a
  course card review is on screen, the bars, sidebar, tabs, outline, side widgets, dock and quick tools fold away:
  a close button, a thick progress bar, the question and its answers. Quiz answers are large lettered rows (A–D)
  that turn green or red with a tick or cross; the result is a coloured banner with the explanation under it, and
  the next button takes the result's colour. On a phone the answer buttons (How sure, the four ratings, Next) are
  pinned at the bottom above the home indicator, and the result scrolls into view. An option's text is one inline
  run (`.aq-ot`), so powers like 10<sup>-23</sup> stay in the line. The session's end screen is its own
  confirmation (no "Done" sheet over it).
- *Phones, shorter.* Gradify's footer on a phone is under half a screen (was 1.6): the tagline's first line, then
  each group of links as one row that swipes sideways. Link cards are one tight row; the closing "next step" box keeps
  its title and buttons; long intro callouts fold to four lines with Show more (`foldIntro`); runs of sample
  flashcards show three (`foldCards`); stacked comparison tables show five rows (`main table.gp-stack > tbody`); a
  course's written outline under the app folds behind "Show all N schools" (`foldOverview`); FAQs show three or four;
  site-map sections show six. A subject site's homepage on a phone drops the code window, icon strip, "A day with"
  timeline, 3D picture and sample progress rows; the homepage's picker reserves only the height it needs. Topic
  pages' chip rows swipe. Typical pages are 20–55% shorter on an iPhone 15 (exam boards 16.1 → 12.7 screens, course
  home 12.4 → 8.3, site map 17.6 → 7.5, MedGradify 12.2 → 8.7).
- *Fewer taps to a subject.* A subject in the header's list (desktop panel, phone menu, a subject site's Other
  subjects) opens its course; its free notes are the small "Notes" link beside it on a computer, and "Free notes by
  topic" at the end of the phone list. On a phone the menu opens with its subject list already showing (after the short
  links), so from any page it is two taps: menu, then the subject.
- *Other subjects, open.* A subject site's "Other subjects" (its More menu and phone menu) opens with the coloured
  list showing, under a hairline, like Gradify's own menu. Menu links on a phone are 15.5px at weight 500.
- *Finer folds.* "Show all" is a small 12px pill (1px tinted border, 13.5px text), not a full-width dashed box. On a
  phone, a run of four or more look-alike sections (a heading, one line, a short list: Exam boards' qualifications)
  shows two, then "Show all N" (`foldRuns`). Related links are a sideways row of small cards on every free page but
  lessons; Pro and Ultra's feature notes drop on a phone (the comparison tables carry every limit; Free keeps its notes).
- *Topic pages on a phone.* The plain "Key terms" list goes (the glance list holds the same terms, and the button of a
  list the page hides never shows), lessons are one line each, study plans, "More …" and "same ideas" are one sideways
  row of small 12px cards (not folded), the mind-map caption leaves only its Download button, a "Key idea" that
  repeats the first takeaway shows once, the intro clamps at three lines, and how-to lines a tap makes obvious drop.
- *Site map.* Each section's pages are a grid of tinted 12px links in the section's colour (`ul.sm-list`).
- *Set-up on a phone.* A shorter question bubble, less air above it, and both skip links on one row, so the first
  choices sit above Continue rather than behind it. Sites built after the icon sets borrow the closest set
  (`ICON_ALIAS` in `kit/core/glass-icons.js`).
- *The sign-up screen* is `kit/ui/join.js` (see the table below).

**Rollout.** The Gradify homepage is on the system now. Subject sites move only after the shared components are
reviewed and approved. Next: subject site homepages (`kit/core/subsite-home.js`),
pricing, Explore and Journey, then the study app and courses, one surface at a time. The same tokens become the
Tailwind theme if Gradify moves to Next.js (`docs/NEXTJS-MIGRATION.md`).

## The rules

1. **No unnecessary reloads.** Courses are single pages (hash routes); moving around keeps the outline, the header
   and the scroll position of the place you came from.
2. **Every important action gets feedback.** A toast for what just happened; the save indicator for where your work is.
3. **Reversible beats confirmed.** Bookmarking, pinning, unpinning and similar changes happen at once and offer
   **Undo** (button, or ⌘Z / Ctrl+Z while the toast shows). No "Are you sure?" for anything Undo can reverse.
4. **Every state is designed.** Loading shows a skeleton of what's coming; empty says why and offers the next step;
   offline, sign-in expired and sync failures are said plainly, with the reassurance that work is saved on the device.
5. **Every input method works.** Keyboard (shortcuts, visible focus, arrow keys in tabs and menus, Escape closes),
   touch (44px targets on coarse pointers) and screen readers (labels, live regions, `aria-current`, inert backgrounds
   behind dialogs).
6. **Saved reliably, not held in memory.** Progress and reading positions sync with the account
   (`kit/course/progress.js`); interface preferences and pins are kept on the device (see *Storage*).
7. **Motion is subtle and optional.** Short fades and slides only; all of it stops for reduced motion (the learner's
   own setting, `html[data-motion="reduce"]`, or the system's).
8. **Accordions don't nest past two levels.** Unit → module is fine; deeper is a maze. The one containing the
   learner's current position opens by default.
9. **One icon, one meaning** (`kit/ui/icons.js`): bookmark = save for later, pin = keep at the top of your Gradify
   home, undo = reverse the last change, link = copy a link, split = notes beside questions.

## Components

| Component (as named in the brief) | Module | What it is |
| --- | --- | --- |
| GradifyIcons | `kit/ui/icons.js` | The one icon set (`uiIcon(name)`); courses use it too |
| GradifyToast | `kit/ui/feedback.js` | `toast(message, { undo, action, tone, key })`: polite, at most three, longer while hovered or focused; `recentNotices()` is this tab's inbox |
| GradifyProgress (save state) | `kit/ui/feedback.js` | `mountSaveState(el).set("saving" \| "saved" \| "local" \| "offline" \| "signed-out" \| "error")` |
| GradifyRatePrompt | `kit/ui/rate-prompt.js` | `noteLessonDone()`: after the fifth finished lesson on a device, asks once for a 1–5 rating in a corner card that never blocks; the rating is sent only with analytics consent (`app_rating`) |
| GradifyModal, GradifyDrawer | `kit/ui/overlay.js` | `openModal({ title, body, actions })`, `openDrawer({ side, title, body })`: focus trapped and restored, Escape and backdrop close, background inert |
| Asking (one way, never the browser's) | `kit/ui/overlay.js` | `ask({ title, body, confirm })` for a choice that isn't destructive; `askText({ title, label, value })` for a short answer (Enter goes ahead, resolves null if cancelled); with `confirmDestructive`, these replace `confirm()`, `prompt()` and `alert()` everywhere (see `docs/CONVENTIONS.md`) |
| Asking first (destructive only) | `kit/ui/overlay.js` | `confirmDestructive({ title, body, confirm })` → true to go ahead: names what goes and what stays, the destructive choice spelt out, Cancel focused. Only for what can't be undone; anything reversible is done at once with Undo |
| AI permission | `kit/ui/ai-consent.js` | `askAiConsent(store)`: the one consent dialog for Gradify AI, opened by `kit/data/functions.js` when the server asks for it |
| AI answer feedback | `kit/ui/ai-feedback.js` | `showAiFeedback(store, { requestId, answer })`: the rate-or-report bar after every AI answer; `openAiReport` is the report form |
| Tooltips | `kit/ui/tips.js` | Write hints as `title="…"` on the control; every page turns them into tooltips that show on keyboard focus, stay while hovered and close with Escape (see `docs/ACCESSIBILITY.md`) |
| Device and wide tables | `kit/ui/responsive.js` | `data-device` on `<html>` (phone, tablet or computer, by the main pointer and the screen, not the window). Any table wider than its space is put in a labelled region that scrolls sideways by itself, so the page never does. Layout still follows the width, with media queries (see `docs/MOBILE.md`) |
| Reading and display settings | `kit/core/access-panel.js` | Style against the `data-a-*` attributes on `<html>` (focus, density, game, social, tips…): hide or quiet an element there rather than adding a per-tool switch |
| Notification centre | `kit/ui/inbox.js` | `mountInbox(host)` (the bell and its unread count), `notify(event, { pop })` (an import, an achievement, a sync problem: kept, and a toast if it may interrupt), `setLive(items)`, `onInboxAction(fn)`, `openInbox()`. Rules: `kit/intel/inbox.js`; see docs/NOTIFICATIONS.md |
| GradifyTabs, segmented controls, GradifyAccordion | `kit/ui/disclosure.js` | `tabsHtml` + `wireTabs` (arrow keys, Home/End, remembered); `segmentedHtml` + `wireSegmented`; `wireAccordion` (open sections remembered, expand/collapse all); `wireSections` (a long page's headed sections fold, remembered per page, never by themselves, opened by a jump to them, with expand/collapse all); `wireSteps` (a worked example's steps one at a time, the last marked as the answer; every step stays in the HTML); `densityHtml` + `wireDensity` (full or compact, remembered); `wireRows` (a row's detail opens under it). `details.gx-more` is Show more / Show less |
| GradifyEmptyState, error state, skeletons | `kit/ui/states.js` | `emptyState({ icon, title, body, actions })`; `errorState({ what, why, retry, back })` (plain words, Try again, a way out; wire with `wireEmpty`); `skeleton("lesson" \| "list" \| "cards" \| "text")` |
| Keyboard shortcuts | `kit/ui/keys.js` | `shortcuts([{ keys, label, group, run, when }])`: one registry, so **?** lists every shortcut on the page |
| GradifyCommandPalette | `kit/ui/palette.js` | `createCommandPalette({ search, searchMore, suggestions, kinds, groups })`: **/** or **⌘K** anywhere (recent searches before typing; `seeAll(raw)` adds "See all results", **⇧↵**) |
| Search | `kit/search/` | The Study app's Search screen (`#/search?q=…`) and the engine behind every search box: `query.js` (the query language: phrases, `-words`, `type:` `in:` `board:` `qual:` `status:` `done:` `difficulty:` `after:`), `engine.js` (ranking, grouping, autocomplete, recovery, find in a page), `sources.js` (courses, lessons, questions, course flashcards, the curriculum, the learner's own things), `memory.js` (recent and saved searches), `view.js` (the screen), `find.js` (find in a lesson, **⇧F**). docs/SEARCH.md |
| Organising | `kit/data/organise.js`, `kit/app/collections-view.js` | Folders (nested, smart, coloured, with icons and descriptions, archived, ordered by dragging), tags (`tagsOf`, `setTags`, `autoTags` suggestions), templates, possible duplicates, where an unfiled thing might go, whose a thing is and who can see it, Recently deleted. `organiseDialog(r)` in `kit/ui/resource-actions.js` shows folders, tags and curriculum side by side (••• → Save to a folder **S**, Tags **G**). docs/ORGANISE.md. **Bookmarks**: one built-in folder (`setBookmark`, `isBookmarked` in `kit/data/links.js`), Bookmark (B) in every ••• menu, and a course's B key feeding it |
| Forms | `kit/ui/forms.js`, `kit/data/context.js`, `kit/data/importer.js` | `autosave(form, key)` (drafts, save state, recovery), `validate(form, { rules, onValid })` (friendly inline messages, `data-required-msg`), `conditional(form)` (`data-show-if`), `wireDateShortcuts` / `wireTimeShortcuts`, `combobox(select)`, `chipSelect(host, …)`, `templates(form, kind)`; `learningContext(profile)` and `prefill(form, ctx)` so nothing is asked twice; the flashcard importer (#/import). docs/FORMS.md |
| GradifyResourceSwitcher, intelligent course card | `kit/ui/resources.js` | `resourceSwitcher({ kicker, items })` ("What would you like to do next?"); `courseCard({ … next })` |
| Back to where I was | `kit/ui/wayfinding.js` | `offerBack(place)`: a chip back to the lesson you came from, at the same scroll position |
| Places: trail, recent, pins | `kit/ui/places.js` | The tab's trail of places with scroll positions (Back restores them), recently visited, and pins (Undo, drag to reorder, Alt+↑/↓) |
| Activity history | `kit/ui/history.js` | `logEvent({ act, href, title, subject, where })`: what the learner viewed, studied, created and edited, in the study app and every course, on this device. Repeats within half an hour are one line. Read by the app's History screen (`kit/app/history-view.js`), which filters by activity, subject and date |
| Workspace tabs | `kit/ui/workspace.js` | `mountWorkspace(host)`, then `ws.arrived(place)`: a strip of the few things a learner works between (a lesson, notes, plan, a question set, flashcards), one tab per kind of work in each course or the app, each keeping its place and scroll. Shown from two tabs; W then N / P switches |
| Lesson tools bar | `kit/ui/context-bar.js` | `mountContextBar(host, items, { label, hideWhen })`: a lesson's tools (the same items as its `resourceSwitcher`) in a bar along the bottom once you've scrolled in; on a phone, a sheet from the course dock's Tools button |
| Recent courses | `kit/ui/switcher.js` | `mountCourseSwitcher(el, { current })`: a dropdown of the courses recently opened, newest first, each with its progress and the lesson you were on, opening where you left off. In the app's top bar and every course header; G then O opens it; arrow keys, Home/End and Esc work inside it |
| Connections | `kit/ui/connections.js` | `mountConnections(el, resource)`: beside any resource, what the learner linked it to (from either end), what it was made from, its collections and the learner's note, suggestions with why (shared specification points, titles, course; another subject only with a real overlap), "Link something" over every course and the learner's own places, and a small map of its neighbours |
| Resource actions | `kit/ui/resource-actions.js` | `mountResourceActions(host, () => resource, { store })`: the same ••• menu on every resource: pin, save to a collection, Connections, schedule into the plan, add a note, share, see its history. All through the learner's record (`kit/data/learner-state.js`) |
| Sync status | `kit/ui/sync-status.js` | `mountSyncStatus(el)`: where the learner's workspace record is: on this device, saving, saved to the account, offline (saved here) or retrying, with the changes waiting; worded by `saveLabel` |
| Quick tools | `kit/ui/quick-dock.js` | `mountQuickDock({ app })`: one round button on every study page opening a timer that keeps running between pages (pause, resume; the button shows the time left), a quick note into today's page in Notes, capture (links to a Captured collection, anything else into Notes), New (kit/ui/quick-actions.js `openCreate`), search, the keyboard shortcuts and Send feedback. `startTimer(mins, label)` from anywhere |
| Quick actions | `kit/ui/quick-actions.js` | The things done again and again, in the fewest steps, the same on every page. `openCreate({ app, store })` (key C, or New in the quick tools): a Notes page, a task for today, a flashcard set, a collection, a mind map or a quiz. `setPageOps({ rename, duplicate, move, export, report, delete })`: what this screen can do with its resource, shown in its ••• menu (only what it supports) and on the keyboard (. opens the menu, where each action has its own key; F2 rename; ⌘⌫ delete; ⌘S save to a collection). `undoable(html, undo)` (a notice with Undo, and ⌘Z later), `deferredDelete({ hide, restore, commit })` (hidden at once, deleted once the notice has gone), `mountMultiSelect(list, { item, key, actions })` (Select, Shift+click for a range, ⌘A; a bar with the bulk actions), `renameInPlace(heading, name, save)`, `pickCollection()`, `reportDialog(r, { subject, lesson, question })` (to `lesson_reports`), `feedbackDialog({ about })` (to `app_feedback`); both wait on the device until they can be sent (`sendOrKeep`) |
| Remembered preferences | `kit/ui/prefs.js` | `pref(scope, key)` / `setPref(scope, key, value)`: views, filters, tabs, open sections, outline and split screen |
| Motion and long pages | `kit/ui/motion.js` | `transition()`, `jumpTo()`, `mountToTop()`, `copyLink()` |
| GradifyContinueLearning, Gradify-wide search | `kit/ui/global-nav.js` | `mountGlobalNav()` (the palette over every course and lesson) and `mountYourLearning()` (pins + course cards) for the homepage and subject sites |
| Site harmonies | `kit/core/harmony.js` (`harmonies`, `scale`, `deep`, `contrast`, `sherbet`, `summer`, `applyHarmony`) + `.gx-harmony` in `kit/styles/subsite.css` and `kit/styles/base.css` | A site's palette worked out from its one brand colour, as a colour picker shows it: analogous, complementary, split complementary, triadic, tetradic and square, a 50 to 950 scale, and a deep form of each colour darkened only as far as white words need (`--hx-ink` at 4.5:1 for buttons; deep yellows lean amber, never olive). Pages are painted at **sherbet** strength, never sludge: `sherbet()` keeps the hue at full saturation and a light-middle lightness, like the Tech course's book covers (greys take coral), and `summer()` picks, from the colour's own analogous and split complementaries, the one nearest coral (`--hx-sb-warm`) and the one nearest sunshine (`--hx-sb-sun`): blue gets coral and yellow, indigo orange, violet pink. The course banner starts at the sherbet colour's 4.5:1 depth behind the words and runs through the sherbet colour into its coral partner with a sunshine glow; the closing panel keeps deep forms in its middle with sherbet glows at its edges and white buttons; blends are in OKLCH. Every site has one (`harmony: false` in `kit/core/sites.js` opts out); `renderHome` and `mountCourse` set the `--hx-*` properties; buttons take `--hx-ink` (tokens in `kit/styles/base.css`); high contrast falls back to the flat ink. MathGradify (#69bbff) was the first; its course's track colours (`kit/courses/maths/syllabus.js`) are its harmonies |
| App form finish | end of `kit/app/app.css` | Every field in the app (`#view` textareas, inputs and selects) is a white sheet with a hairline edge, a soft inner shadow and a 4px accent ring on focus, not a grey well. Notices (`.engine-note`) are tinted in the accent with a fine accent edge and an accent icon; the dropzone has a tinted dashed edge; its upload mark (`.dz-ico`) wears the cover finish (flat in high contrast); quick-note kind chips are outlined white, tinted in their own colour when chosen. |
| Action tiles and the accent range | end of `kit/styles/base.css` (`.gx-tile`, `--ga-*`) | The icon on something you press wears the book covers' finish in a Gradify colour: a light top, the colour, a deeper foot, a second colour's bloom from the top right, a top highlight and a sheen, with a white icon. Colours come from `--gt` / `--gt2`, else the card's `--k`, lifted to sherbet strength (OKLCH lightness at least .6, chroma at least .18). Used by `.gx-tile` in markup, the course finder's level icons, a gradient arrow tile on every finder card, the upload mark, the app's welcome cards, the action card's square (`.g-sq`) and the shared `.go` arrow on rows and cards (the Tools tiles cycle the range). The range (`--ga-indigo`, `-orange`, `-coral`, `-pink`, `-lime`, `-sun`, `-teal`, `-sky`, `-violet`) is for tiles and fine borders, never body text: finder cards and Gradify AI suggestion chips take thin borders in it, set-up subject chips a border and a gradient mark in their subject colour at sherbet strength. The liquid-glass icons (`.g3d-pane`) stay glass. Flat in high contrast |
| Lesson cover and lesson finish | `kit/course/course.js` (orient step, `header.ls-cover`), `kit/styles/course.css` (ninth pass) | A lesson opens on a quiet book cover: its title, summary and time on the harmony's ink, deepened (`--ci`, at least 4.9:1 with white on every site), with only a soft lift towards the site colour on the right and a faint warm glow in the bottom corner (no full sherbet run), so light brand colours never lighten the words. The kicker is a white chip, white chips for time and concepts; flat `--hx-ink` in high contrast. Answers are white sheets with a fine edge and a lettered tile (A, B, C…) that fills with the course colour when picked, green when right, red when wrong. Worked-example steps get numbered green gradient tiles. On the consolidate step each card takes one accent: Summary indigo, Key terms teal, Common mistakes coral, each with a gradient dot by its heading |
| Course home and overview finish | `kit/styles/course.css` (ninth pass), `scripts/seo/coursepages.mjs` | The course home's panels and session cards keep 1px edges with a soft shadow (no heavy bottom edge). The exam prompt's icon and arrow are gradient tiles, and the session icons (Quick, Learn, Improve, Challenge) cycle through orange, coral, indigo and violet. The overview under the course groups its schools as one list, rounded only at the ends, with a chevron tile and an accent bar on the open one. Study plans are chips. Visible copy says review cards, not flashcards |
| Study session and quiz finish | `kit/app/app.css`, `kit/tools/tools.css`, `kit/tools/material.js` | The session's confidence buttons (I know it teal, Not sure sun, No idea coral) and rating buttons keep their press on a 1px edge and a 2px ledge, each key in a gradient tile of its colour (`--rk`). The deck's stat tiles are white. The practice quiz matches the lesson answers: white sheets, lettered tiles that turn green or coral, an accent progress bar. A key term that is itself a question is asked as written, not wrapped in "Which of these describes…" |
| Topic pages finish | `assets/seo.css` (topic pages: `main.seo:has(#glance)`), `scripts/seo/programmatic.mjs` | The topic summary is a book cover: deep indigo under the words, the Gradify range glowing only at its right edge (on a phone, the bottom). Section marks are gradient tiles in their `--sk` colour. Cards have a 1px edge and a soft shadow, quiz answers lettered tiles, lesson numbers gradient tiles. Visible copy says review cards; search titles keep "flashcards" (the generator's search wording) |
| Glossary, guides, Today and Plan finish | `scripts/seo/pages.mjs`, `assets/seo.css`, `kit/app/app.css`, `kit/styles/base.css` | The study-methods A to Z is a grid of white cards (`dl.az`, one `div` per term), each with its first letter in a gradient tile from the accent range and an arrow tile, the whole card one link. Related lists end in small gradient arrow tiles. Today hides empty slots so its column keeps one gap; Or start with chips are white with a fine edge in their colour. Smart Plan's days are white sheets; today has the accent edge, a lit top and a Today chip. The gleam edge runs pink, sun, orange and indigo (no near-black band) |
| Plan tidy | Smart Plan days are white cards; today has an accent border, a 3px top edge and a small "Today" chip. The composer is a two-column grid with the time presets beside the time field and the add button spanning the rows, one column under 760px. Quick add is one white field with the + inside it. |
| Pricing finish | Free and Ultra cards are white with a fine border; Pro keeps its spectrum rainbow border. Plan ticks are teal gradient tiles, Pro's are indigo. The compare table is white with sans headers and no stray last-row border. The Ultra card lines its button up with the others on wide screens. |
| Account finish | The show-password button stays on one line; the switch link is an underlined accent link; PRO labels on chips use the muted colour at full opacity for contrast. |
| Explore and Subjects finish | Explore site cards are white; each course row is a tinted panel with an arrow tile in the site's own icon gradient. Subject cards are a title, a count line, a row of link chips (Course, Questions, Exam traps) and a fit label above a hairline, in place of one long wrapped line. |
| Coloured edges | Cards in a group take their icon's or arrow tile's colour in the edge, as the Explore picker does: a 1px hairline at 30% of the colour and a 2px ledge at about 22%. Used on Explore site cards (the site's own hex), card grids and link lists on the static pages (cycling indigo, pink, orange, gold), the homepage steps, plans and parents box. Pro keeps the spectrum rainbow border. |
| Link lists and fit lists | `ul.link-list` is a grid of white cards with an arrow tile, the description in a span under the title. `ul.fit-list` (exam boards) is one grouped card, each subject a row with its fit as a coloured chip (verified teal, mapped orange, aligned indigo, Gradify pink) and the note under it. |
| App and tool coloured edges | App cards (`.panel.glass`, not Pro locks or action panels) cycle indigo, coral, teal, orange and violet in a tinted hairline and 2px ledge. Tool pages: the tool is a white card with an indigo edge, fields are white with a focus ring, the result carries a soft pink edge. Wallet record buttons keep 18px icons; the card stack is not phone-height on wide screens. |
| App screens, second pass | Section-heading icons (Studio, Wellbeing) are 28px gradient tiles that cycle with their card's colour. Screens that need an account (People, Circles, Visibility, Work, Invite) show the note as a card with a lock tile and a Sign in button at its own width. Tool tiles' free-use line is plain sans. |
| App screens, third pass | Life stats sit in a 2×2 grid inside narrow cards with wrapping sentence-case labels; checkbox labels in Life forms put the box inline with its text; single-field forms (`form.sup-row`, e.g. New board) are a full-width field with its button on one row; set-up picker tiles (`.onb-card`) are white with coloured edges and tinted icon tiles, cycling the six accents. |
| Library and phone pass | The folder search is one framed box with an unframed field inside; on phones a panel's heading text keeps the full width and its buttons drop below (`.panel-head`); the Smart Plan filter box opens rightwards from its button, and the calendar's single grid column is clamped to the card; Notes' inline flashcard markers use a deeper accent in light mode for 4.5:1. |
| Course and tools phone pass | Course title blocks shrink to the screen (`.co-head > .co-title { min-width: 0 }`) so long breadcrumbs scroll inside their own strip; the course sidebar's one grid column is clamped; active course tabs and filter chips deepen (light) or lift (dark) the site colour for 4.5:1; tool row remove buttons have the field's frame and size, and rows that wrap get a hairline between them on phones; every repeating tool field is named after its visible label. |
| Side window | `kit/ui/side-window.js` (`mountSideWindow`, `inPane`, `paneSrc`), mounted by `kit/app/app-nav.js` | A second screen of the study app beside the one you're on, like two apps side by side on a tablet: the page and the side window each take half the space right of the sidebar, which stays. The side window is a white sheet with 12px corners holding the app in pane mode (`app.html?pane=1#/…`, `<html class="in-pane">`: no top bar, sidebar, tabs or tab bar; its visits don't go into Recent or the workspace tabs). Its header: a gradient mark, a screen picker, swap with the page, open in the page, close. Opened from the Side window button next to Pin, or by Shift-clicking a sidebar item (or any link with `data-open-side`); Gradify AI first. Below 1100px it slides over the page as a sheet (Escape closes it); on a phone it isn't offered. Open state and screen are this device's (`gradify.side`) |
| Top menu | `scripts/sync-headers.mjs` `HUB_LINKS` | Subjects · Courses · Explore · Pricing. Courses is the course finder (level, subject, then the board's specification). The exam board is a step in finding a course, as on the big revision sites, not a top-level item: it's in the Subjects menu (By exam board), the finder's Or browse and the footer |
| Cover finish | end of `kit/styles/course.css`, `kit/styles/subsite.css` | The "Continue reading" book cover's look carried further: the course colour (`--a`) lit from the top right by a soft bloom of its second colour (`--b`), deepening to the bottom, with a diagonal sheen. Used by the course's up-next cards (`.cx-fcard`: full colour, each shaded by its tilt, the edge turning away in shade and the near edge lit, instead of greyed out; they keep their tilt because the scroll-rise in `kit/ui/play.js` skips them), the course banner (`.co-banner`) and a subject site's course banner (`.sub-course`, bloom and sheen over its scrim). Words sit top left, away from the bloom, with a soft text shadow; high contrast drops to the flat colour |
| GradifyShelf (your courses as books on a glass shelf) | `kit/ui/shelf.js` | `shelfHtml(courses, { colourOf })`: each course a book cover in its subject's colour (spine, page edges, next step, progress), standing on a frosted-glass plank like a course's topic folders and "Continue reading" books; it lifts on hover and opens its next step. `wireShelf(el)` is kept for callers and does nothing. Used by `mountYourLearning({ layout: "shelf" })` on the Gradify homepage for returning learners |
| Explore | `kit/ui/explore.js` | `mountExplore(el)` on `explore.html`: every course as site → course → chapter → topic → lesson, with topic preview cards (progress from evidence, estimated time, builds on / leads to), stage filters, remembered chapters and search |
| Pathways | `kit/ui/pathways.js` | Explore's curriculum pages (`explore.html#/pathways`): start from a subject, exam board, country, stage or profession and follow the real relationships of the curriculum graph (`kit/curriculum/graph.js`) both ways. Site-directory cards with the gleaming edge (`.gx-pw-card.g-gleam`), action cards to start each path, breadcrumbs that follow the way taken (`?from=`, collapsing on a phone), a board switcher, and empty states where the registry has nothing yet. A specification page is the student's home for it: one progress panel with a single Start/Continue, a topic map (one coloured tile per topic with a picture and a progress ring), and each topic and section with its own big Start button |
| Topic art | `kit/ui/topic-art.js` | Flat illustrations for the topic tiles on specification pages (a cell, a plant in sunlight, a virus, DNA, an atom, a circuit, a flask…), 200 × 100 and decorative. `assignTopicArt(topics, subject)` gives each topic one, matched from its title and its sections' titles, never two tiles the same; a topic with none falls back to a picture from its own lessons (`kit/diagrams/lessons.json`) |
| Study picker | `kit/ui/study-picker.js` | `mountStudyPicker(el)`: "What are you studying?" as level → subject → the exact specification by exam board (`kit/curriculum/catalogue.js`), on the home page, Explore, Pathways and the Subjects and Exam boards pages. The first step needs nothing loaded; choosing saves to the student's courses on the device (`kit/core/studying.js`) and opens the specification in Pathways. |
| Mastery map | `kit/ui/mastery-map-view.js` | `renderMasteryMap(el, map, { hrefOf, unitWord })`: a course's chapters from foundations (left) to advanced (right), lines for what builds on what, each chapter coloured by its mastery level; *Within reach* and *Holding you back* above it. Data: `kit/learning/mastery-map.js` |
| Feedback moments | `kit/ui/feel.js` | `feel("correct" \| "wrong" \| "complete" \| "levelup" \| "achievement" \| "select")`: a haptic and an optional short sound, set in the Aa panel (Sounds off by default, Haptics on) |
| Liquid Glass (GPU) | `kit/ui/liquid-gl.js` | `start()`, loaded on every page by `kit/core/theme-boot.js`: one WebGL canvas behind the page draws its light and every glass surface on screen (headers, footers, panels, plans, course cards) with refraction, dispersion, Fresnel, a specular that follows the pointer and contact shadows; floating bars carry a copy of their patch. Three tiers: `webgl` (full), `webgl-lite` (no colour split, 12 surfaces, fewer pixels: phones with little memory, no highp, few uniforms, or a full tier measured under 30fps) and `css` (no WebGL, software rendering reported by the browser through `failIfMajorPerformanceCaveat` or named by the renderer, reduced transparency, high contrast, data saver, a lost context, or lite measured slow too). Shaders compile in the background (`KHR_parallel_shader_compile`); speed is the median frame interval after warm-up, never `gl.finish()`. Lost contexts fall back to CSS and come back on restore; reduced motion keeps the light still. What happened: `<html data-glass>` and `window.gradifyGlass` in the console. `localStorage["gradify.glass"]`: `off`, `lite`, or `force` (skips the checks, for testing). `GLASS=slow-gpu node scripts/check-sync.cjs` runs the lesson journey through the step-down. Research: `labs/liquid-glass/` |
| **Action card** (the fixture for "what to do next") | `kit/core/action-card.js` + `.g-action` in `kit/styles/base.css` | `actionCard({ kicker, title, why, actions: [{ label, icon, href \| attrs, soft }] })`: one clear next step, why it matters, and buttons that do it. A white (dark: near-black) tile with a Gradify-gradient hairline, a gradient squircle icon (a spark by default), an uppercase kicker in the accent colour, a bold title, a muted reason and pill buttons (`.g-act`; `.soft` for the secondary one). Use it wherever a page tells someone what to do next; one per view. First used for the degree tracker's "Your next best action" (`assets/study-tools.js`). Inside a tool it takes the tool's tokens (`assets/seo.css`) |
| **Link tiles** | `.g-tiles` in `kit/styles/base.css` | `<ul class="g-tiles"><li><a href><span class="g-ic">svg</span><b>Name</b><span>One line</span></a></li></ul>`: white rounded tiles, each with a coloured squircle icon (indigo, pink, orange, amber in turn, or set `--k` on the `<li>`), the whole tile clickable, lifting under the pointer. First used for the homepage's free tools |
| Action card options | `actionCard({ tag, heading })`, `.g-action.compact` | `tag: "aside"` for a page's closing call to action, `heading: "h2"` to keep the title in the page outline (the search pages' closing). `.compact` is the one-sentence version under a result (the free tools' "Next step"). Buttons use `--g-btn` (#5b55ff in dark) so white text meets AA |
| Subject icon and colour | `kit/core/subject-match.js`, `kit/core/accent.js` | `subjectOf(name)` / `subjectsFor(names)`: the Gradify subject site a module or course name belongs to (its icon and brand colour), from the words of the name; unclear names take the degree's main subject. `accentOnLight(site)` / `accentOf(site)` give its colour at 5.5:1 contrast on light and dark |
| Pathways | `kit/ui/workflow.js` | `mountPathwayBar({ store })` (the bar at the bottom: the pathway, the next step's Go or Done, pause, and its steps), `pathwayDialog(ctx)` (choose a template and arrange the steps), `pathwaysPanel(el, { here })` (Today), `flowSignal(ev)` (a step was done in some tool). Pure part: `kit/learning/workflow.js`; see docs/WORKFLOWS.md |
| Contextual creation | `kit/ui/create.js` | `handOff(ctx, { facts, pick })` before opening a tool from a lesson, `createContext()` / `takeContext()` in the tool, `fromBanner(ctx)` for the "From … ← Back to the lesson" line (`.gx-from`) |
| Storage helpers | `kit/ui/store.js` | Safe reads and writes (private windows, blocked storage), `esc`, and the stylesheet loader |
| **Thinking orb** | `kit/ui/orb.js` + `kit/ui/orbs-engine.js` | `orb(host, { state, size })`: a sphere of dots while Gradify AI works. The engine is thinking-orbs (libraries.dev, MIT), copied unchanged. |
| **Spot illustrations** | `kit/ui/art.js` + `.g-art` in `kit/styles/base.css` | `art(name)` / `artFor(words)`: small line drawings in the lesson-diagram style (fine ink lines with round ends, duotone fills: the site's or course's colour `--art-a`, a warm neutral `--art-n` and a quiet brass `--art-c`, a soft ground shadow); the ink follows the theme. Fourteen drawings: course, modules, upload, plan, path, cards, progress, search, target, streak, done, tutor, lesson, library. Nineteen subject drawings (maths, flask, dna, atom, history, law, medicine, language, book, art, music, business, finance, computing, engineering, brain, ecology, sport, teaching); `subjectOf(name)` picks one for a site or course. `heroArt(subject)` is the large version for a page's hero (the subject drawing big on a soft blob, with smaller drawings round it): a course page's header, a subject site's course banner (white ink), the homepage hero (either side of the headline on wide screens) and the app's Today. Every action card picks one from its words (`art: "plan"` chooses, `art: false` turns it off), and so does every empty state; they also sit on subject-site step tiles, the app's welcome card, the course's empty panels and a lesson's closing panel. Decorative: always `aria-hidden` |
| **Subject illustrations** | `kit/ui/subject-art.js` (`subjectArt(name)`, `SUBJECT_ART`) + `.g-sart` in `kit/styles/base.css` | The big drawing `heroArt` gives a subject (a subject site's course banner, a course home, a lesson header), drawn as an adult textbook would: an anatomical heart (ventricles, atria, aorta and its branches, pulmonary trunk, vena cava, coronary vessels), a brain with its four lobes coloured, cerebellum and brainstem, a DNA helix with major and minor grooves and coloured base pairs, a flask with a ball-and-stick molecule, an atom, a plotted function with the area under it and a tangent at its turning point, brass scales on a law book, a temple front, an open book and pen, speech bubbles, a palette, staff and keyboard, a candlestick chart and coins, a briefcase, a laptop of code, meshing gears, the Earth and a leaf, a stopwatch, a chalkboard, a cap on books. Opaque fills with an emoji-style finish and no black lines: each edge is the part's own darkest colour taken deeper (`EDGE`, set by `lin`/`rad`), fills turn through three tones (lit, body, deeper far edge), and every outlined shape gets soft volume, a gloss on its upper half and a little reflected light along its lower edge under its outline (`finish`); leftover detail lines are a soft shade, not ink; then a lighting pass over the whole drawing (`RENDER`, one SVG filter): each part's tone is read as height and lit from the top left, so every crease, vessel and rounded edge catches a specular highlight, surfaces kept smooth; edges are a soft rim at half strength rather than a line, and the hand-placed white sheens are blurred (`B`) so they read as light, as on an Apple emoji; plus hand-placed highlights, tube shading and fine detail (the brain as an anatomy illustration draws it: a bumpy outline (`cortex`), each lobe its own solid colour shaded from a lit top (frontal blue, parietal yellow, occipital red) along wavy central and parieto-occipital borders, the temporal lobe a separate green lobe under the lateral sulcus, sulci drawn by hand where they lie (precentral, superior and inferior frontal, postcentral, intraparietal, superior and inferior temporal, with short side branches) as creases with a lit lip, a striated cerebellum and the brainstem; the heart drawn with no outlines, a coral body shaded from a pale centre, smooth deep-red auricles, a pink aorta with its three branches, soft blue vena cava and pulmonary trunk with open ends, and coronary vessels as fine branching creases, the stopwatch's numbered face and sub-dial, Ionic capitals and dentils, milled coins, a keyboard deck); the same colours in both themes (a hair of light round the outline in dark mode); gradient ids are unique per drawing. On a narrow banner the drawing sits small in the top corner, clear of the words. Non-subject heroes (path, streak, cards) keep the line style. Decorative: `aria-hidden` |
| **More spot drawings** | `kit/ui/art-more.js` | The second set of spot drawings (subjects and sub-subjects, ages, exam boards and awards, tools and functions), drawn in the same style and merged into `art.js` (it passes in its helpers), so `art("globe")`, `art("stopwatch")`, `art("certificate")` and the rest work everywhere `art()` does. |
| **Dotted drawings** | `kit/ui/spot.js` + `.cb-*` in `kit/app/app.css` and `kit/styles/base.css` | `spots(host, { max, only, items })` sets small drawings beside headings (left), in a paragraph's first line (right), above a heading, at a panel's foot, or on list items, each picked from the words next to it (`artsFor`). A drawing is used once a page (twice on lists), and nothing is placed where no words match. The app runs it on every screen (`kit/app/main.js`); the site runs it from `kit/core/hubnav.js` on marketing and guide pages, never on lessons, questions or other study material. |
| **Card bars** | `kit/ui/card-bar.js` + `.cbar*` in `kit/app/app.css` | The bottom bar every card app shares: a pill with four buttons chosen per card (`CARD_BARS`) and the black Gradify button at the bottom right, plus the card header (the Gradify G on the card's colour, `CARD_META`). `syncCardBar` runs on every route change and reads `?card=` to keep the card when a screen is shared by several. Fitness uses the same shapes (`.fp-tabs`, `.fp-gl` in `kit/app/fitness.css`). |
| **Card screens** | `kit/ui/card-screens.js` | `screenParam` / `keepOnly` filter a page to one screen by `?s=`; `weekGridHtml` draws the Habits week; `fillCardGap` puts a spot drawing and one line in an empty stretch above the bar; `decorateCard` runs the dotted drawings (`spot.js`) with a card-themed fallback. |
| **Background motifs** | `kit/ui/motifs.js` (loaded by `kit/core/theme-boot.js`) | Line ribbons at the page's edges: bands of hair-thin wavy lines whose ripples crowd into bright folds, shimmering through a tone's colours (thin-film light), with a soft glow and fading edges. Fourteen tones (`TONES`): pink, blue, lime, yellow, orange, iris, teal, violet, magenta, coral, emerald, gold, cyan and red, each with a deeper set for white and a brighter one for black; each page shuffles them so neighbouring motifs differ. Drawn once per tone and theme on a canvas, in a worker where the browser allows (`kit/ui/motifs-worker.js`, `OffscreenCanvas`; otherwise on the page, one ribbon per task), half off-screen and faded out, at most six a page, about one per screen and a half. **Never under bare text**: a motif is only placed where it covers no text that isn't inside a box (a tile, card, sheet or bar). Off below 1100px wide (no gutters), and for high contrast, reduced transparency, forced colours, the data saver, embeds and print; `<meta name="gradify-motifs" content="off">` turns them off for a page |
| **Gleaming edge in a site's colour** | `kit/styles/base.css` | Add `.g-gleam` to any rounded surface to give it the edge (set `--gleam` for its colour). Used on: the homepage's site directory, the free-tools tiles (each in its own colour), a subject site's steps and Where to start tiles, and a course's hero boxes (overview and course home, which also fade from a frosted sheen of the course's colour to the plain page, with the course's drawing on the plain side). Drawings can gleam too: `art(name, { gleam: true })` and every `heroArt()` run a short glint of light along their lines (`.g-glint`), still when motion is reduced. The action card's gleaming edge and glint, coloured by the site (`--gleam`, from the card's `--c` or the page's `--accent`): the homepage's site directory (`#groups .card`) and a subject site's "Where to start" tiles (`.sm-topic`). The edge runs from the site's colour to a light tint, the mode's contrast and a deep shade; start times are staggered; still for reduced motion |
| **Make your free account** (the sign-up screen) | `kit/ui/join.js` | `mountJoin()` (from `kit/core/theme-boot.js` on every page) opens it after 30 seconds on screen across a visit, for someone signed out; `openJoin()` opens it now. knowt's split screen in Gradify's voice: logo, a heading, a full-width **Continue with Google** button first (when Google is switched on) and an "or" rule, as knowt has it, then 12px fields with a visible edge, the indigo Create button on its ledge, Sign in / Make an account in place, Forgot password; on the right, a bright blue-to-indigo book-cover panel (pale-blue bloom, pink glow, sheen bands) that plays Gradify's loop once on a real note: a line is picked out, becomes a flashcard that flips, gets its "Checked against line 1" badge, and a mastery ring fills (never reviews; static with reduced motion; the ring hides on short windows so nothing overlaps). It fills the window and closes only through **Carry on without signing in** (or signing up or in): Escape and clicks outside do nothing, the rest of the page is inert. Then it stays away for a week. Never for anyone signed in, embeds, crawlers, automated browsers, the legal and status pages, or `<meta name="gradify-join" content="off">`; in the app it waits for set-up, a study session, a dialog or the cookie question. `?join=now` shows it for checking. Its styles go in as `#join-css` (not `gj-css`, which the search palette, `kit/ui/jump.js`, uses). Account calls are `CloudStore`'s (`kit/data/store.js`); `tests/join.test.mjs` |
| Everything at once | `kit/ui/index.js` | Re-exports the above |

Pages need no extra `<link>`: the first component used loads `kit/styles/ui.css` itself. Colours are theme tokens from
`kit/styles/base.css`, so light and dark both work (`tests/theme.test.mjs` checks it). Class prefix: `gx-`.

## Where each part of the brief is

**Navigation**
- Accordion outline that remembers what's open and opens the current lesson's unit: the course outline
  (`kit/course/navigator.js`) and the Syllabus, which now has *Expand all / Collapse all*.
- Breadcrumbs, every level clickable: Gradify › site › course in the course header; course › unit › module › lesson in
  a lesson's sticky bar, which also shows the section you're reading.
- Persistent outline: beside every lesson on wide screens, a drawer on smaller ones, and on wide screens it can be put
  away (×, or **O**) to give the lesson room (remembered).
- Previous / Up / Next at the end of each lesson. Next is the *logical* next activity: the last lesson of a unit leads
  to its quiz until it's passed.
- Command palette: **/** or **⌘K** in a course (its lessons, topics and the text of its notes) and on the homepage and
  subject sites (every course, unit, module and lesson, every site, pins, recent places and quick actions). The
  Gradify-wide index is `kit/data/search-index.json`, built by `node scripts/build-search-index.mjs` (a test fails if
  it's out of date) and fetched the first time someone searches.

**Smart buttons**
- *Continue learning* goes to the exact place: the lesson, at the section you were reading (`#/lesson/<id>/<section>/resume`),
  with a toast that offers "Start from the top". Reading positions sync with the account, so another device picks up there.
- *What would you like to do next?* at the end of every lesson: revision notes, flashcards, exam-style questions, a
  target test, *Ask AI to explain* (the tutor, focused), the unit quiz and the next lesson, with the most useful one
  highlighted (**N** opens it).
- *Back to where I was*: going from a lesson to an activity (quiz, target test, flashcards…) offers the way back; the
  browser's Back returns to the same scroll position; **G B** from the keyboard.
- *Go to weak topics*, *Resume revision*, *One-click revision*: the Revise hub and Home (previous release), plus the
  *Next up* view below.
- *Back to course*: course cards and pins on the homepage go to the course, not the homepage.

**Effortless pages**
- Skeletons while a lesson's notes, the question bank, cards or a case load (only after 120ms, so cached pages never flash).
- Undo for bookmarks, pins and unpins.
- Save indicator: in the course header ("Saved", "Saved on this device", "Offline · saved here", "Sign in to sync",
  "Will retry") and, as a quiet tick, in a lesson's bar.
- Toasts are the shared ones everywhere: courses, the study app and the Journey.
- Empty states with a next step (flashcard review, syllabus filters, Next up).
- Preferences remembered: syllabus view and filter, open units, outline hidden, split screen and its tab, focus mode.

**Learning progress**
- *Next up*: the syllabus simplified to what this learner should do now (continue, needs revision with a target test on
  those lessons, units ready for their quiz, cards due, the next few lessons). *Outline* is the full syllabus; *Road* the map.
- Course cards on the homepage and subject sites: status, % complete, lessons done, and the recommended next step from
  the course's own evidence (`shareProgress` in `kit/course/course.js`).
- Revision notes (**R**): what you can now do, the key ideas, key terms and the lesson's sections, made from the
  lesson's own notes.

**Exploring**
- `explore.html` (linked from the homepage, Journey and the search's quick actions): browse by stage of life, profession or
  subject, open a course's chapters and topics, see what each topic builds on and leads to (where the course has a
  concept graph), start or revise any topic. Nothing is locked.
- *Explore related topics* in every lesson (**E**, and in "What would you like to do next?"): what the lesson builds on,
  lessons named after its key terms and the rest of its topic, each previewable in the drawer. Opening one offers a
  *Back to* link to the exact place in the lesson you left.

**Mastery** (the Gradify Mastery System)
- Every chapter of every course has its prerequisites (`kit/learning/chapter-map.js`: authored for 33 courses, derived
  from the concept graph for Maths; a test rejects unknown chapters, cycles and redundant links).
- One mastery scale everywhere: Not started → Learning → Practising → Proficient → Mastered, plus Needs revision, from
  answers only (`kit/learning/mastery-map.js`).
- The mastery map: on Explore (Chapters / Mastery map) and at the top of each course's Progress page.
- The course world: on each subject site's map, the course's stages are regions and its chapters are places. They
  light up from real mastery, mastered chapters become landmarks, and the roads are the prerequisites.
- Today's topic quest: Understand / Remember / Apply on the topic the learner is in (`kit/game/quests.js`), on course
  Home and the Journey.

**Premium**
- Split screen (**S**, 1100px and wider): notes on the left; questions, flashcards, the AI tutor and the lesson's
  diagrams on the right, in tabs. The sections move across with their state (answers, the tutor conversation).
- Focus mode (**F**), keyboard shortcuts everywhere (**?** lists them), subtle view transitions, copy a link to any
  section (the link icon beside its heading), back to top on long pages.

## Keyboard shortcuts in a course

| Keys | Does |
| --- | --- |
| / or ⌘K / Ctrl+K | Search |
| ? | All shortcuts |
| ← → | Previous / next lesson |
| N | The recommended next step |
| B, F, S, R, E, O, U | Bookmark, focus mode, split screen, revision notes, explore related topics, outline, up to the unit |
| Shift+F | Find in this lesson (↵ / ⇧↵ next and previous match) |
| G then H / S / R / P / E / B | Course home, Syllabus, Revise, Progress, Exams, back to where I was |
| Esc | Close a menu, dialog or the search |

Shortcuts pause while typing and while a dialog is open.

## Storage

| Key | Where | What |
| --- | --- | --- |
| `gradify.course.<slug>` → `pos` | device, synced to the account | Where each lesson was being read (60 most recent; newest wins on merge) |
| `gradify.recent` | device | Each course's current lesson, progress and recommended next step (the course cards) |
| `gradify.pins` | device | Pinned courses, in the learner's order |
| `gradify.visited` | device | Recently visited places outside courses |
| `gradify.ui` | device | Interface preferences, by scope |
| `gradify.places` | this tab (session) | The trail of places and their scroll positions |

## The native Apple app

The app should implement the same components with the same names, behaviour and storage meanings, so a learner moving
between devices finds the same thing in the same place: `GradifyToast` with Undo (UndoManager), `GradifySaveState`
from the same six states (`saveLabel` in `kit/ui/feedback.js` is the wording), the palette as a `.searchable` sheet
over the same index (`kit/data/search-index.json`), the resource switcher as the lesson's last section, split screen as
`NavigationSplitView` on iPad, and reading positions read from and written to the same `pos` field of the course
progress the web syncs. That last one is what makes "start on a laptop, finish on an iPhone" land on the same section.

## Not done yet

- Pins, recent places and interface preferences are kept per device; they don't sync with the account yet.
- A notifications inbox page: toasts keep a per-tab history (`recentNotices()`), but nothing shows it yet.
- Drag-and-drop and bulk actions exist for pins only, not for flashcards or notes in the study app.
- The study app (`kit/app/`) uses the shared toast; its other screens don't use the shared modals, tabs and empty
  states yet.
