# Mobile, responsive and device continuity

Gradify is designed for a phone, not squeezed onto one. The layout follows the width of the screen, using media
queries in each stylesheet. What depends on the device itself is set as `data-device` on `<html>` before anything
draws. It names the device by its main pointer and its screen, not the window, so a narrow desktop window is still a
computer. It is set by `kit/core/theme-boot.js` and kept current by `kit/ui/responsive.js`. The checks below run at
390×844 with touch, at 360 and 320 wide, and on desktop.

Two rules hold throughout:

- **Nothing is gesture-only.** Every swipe, drag or pinch has a button or a key that does the same.
- **Nothing is hover-only.** On a touch screen (`hover: none`), controls that appear on hover are always shown.

| # | Feature | How it works |
|---|---|---|
| 311 | Responsive navigation | Wide screens have the sidebar, which collapses to a rail. Below 1100px, four destinations are a bottom tab bar: Today, Path, Studio and Me, the same in the phone apps. The tab lit comes from the address alone (`kit/app/app-nav.js` `tabOf`). Gradify Life is a group in the sidebar and drawer and sits under Today. The section's everyday screens are a row of chips under the top bar. Below 480px the top bar is one row: light or dark moves into the Aa panel, where your work is saved becomes the sync tick, and Settings is on Me and in the menu. |
| 312 | Mobile navigation drawer | The menu button opens the sidebar as a drawer with search at the top. Focus moves into it and returns to the button, and Escape or the × closes it. |
| 313 | Mobile quick actions | The round quick-tools button is on every study page (`kit/ui/quick-dock.js`): timer, note, capture, search and New. In the app it opens first on **Go**, the actions that suit the screen (`kit/app/quick-context.js`); `#/quick` opens the same sheet over the current screen. A lesson's dock has Outline, Previous, Next, Tools and Gradify AI in thumb reach. |
| 314 | Touch-friendly controls | On touch screens (`pointer: coarse`), small controls grow to at least 32–44px. This covers suggestion chips, chip ×, plan ticks and day headings, notes fold arrows, lesson section tools and the audio player. Axe's WCAG 2.2 target-size rule passes on every main screen. |
| 315 | Mobile accordion behaviour | Accordions use `kit/ui/disclosure.js`: at most two levels, remembered open or closed, and an "expand all" button. The sidebar's sections fold the same way. |
| 316 | Mobile reading controls | The Aa button in every top bar opens text size, font, spacing, line length, tint and read aloud (`docs/ACCESSIBILITY.md`). Lessons have their own reading view. |
| 317 | Mobile lesson navigation | The lesson dock's Outline opens the lesson's contents. Previous and Next move between lessons without scrolling back up, and Tools opens the lesson's tools (`kit/ui/context-bar.js`). |
| 318 | Mobile quick capture | Note and Capture in the quick tools save a thought or a link without leaving the page. Notes can take a photo with the camera (`kit/notes/kb/view-blocks.js`). |
| 319 | Mobile upload | Every file input opens the phone's own picker (files, photos, camera where it makes sense). On a touch screen, upload areas say "Choose a PDF or a text file" rather than "Drop a file here". |
| 320 | Mobile study sessions | Flashcards, quizzes and the study feed use buttons, not swipes, with full-width rating buttons. Today offers 2, 5 or 10-minute sessions that stay that size (step 13). |
| 321 | Responsive tables | A table wider than its space, with nothing around it that scrolls, is put in a labelled region that scrolls sideways by itself and can take keyboard focus. The page itself never scrolls sideways (`kit/ui/responsive.js`). Tables drawn later are checked too. |
| 322 | Responsive diagrams | Diagrams fit the width. Each has a full-size view in a dialog that scrolls and pinch-zooms (`kit/diagrams/visual.js`). Mind maps have zoom buttons as well as pinch. |
| 323 | Cross-device resumption | Workspace tabs are kept in the learner's record and sync to every device. Each keeps which kind of device last used it, the screen width, and how far down the page it was, as a share of the page. When you're signed in, Today's *Pick up where you left off* leads with "From your phone" (or computer, or tablet). It also appears if that tab syncs in after Today has drawn, and opening it lands at the same point in the lesson, even on a screen of a different size (`kit/ui/workspace.js` `pickUp`, `restoreY`). |
| 324 | Cross-device sync status | The sync tick in the top bar shows whether work is saved on this device, saving, saved to the account, offline or waiting to retry. On a phone it's an icon, so a tap says it in words and syncs now. When the work is only on this device, the tap offers Account (`kit/ui/sync-status.js`). |
| 325 | Device-aware layouts | The layout follows the width. Touch screens get larger targets and always-visible controls, and phones get the one-row top bar and the bottom tab bar. `data-device` is there for anything that depends on the device rather than the width. |
| 326 | Persistent device preferences | Reading settings, theme, which tab is open, folded sections and filters are kept per device (`gradify.access`, `gradify.theme`, `gradify.ui`), so a phone and a laptop can differ. What the learner does (pins, tabs, history, collections, notes) follows them to every device. |
| 327 | Responsive widget layouts | Today's widget board is one column on a phone. Widgets reorder with ↑/↓ buttons as well as by dragging. |
| 328 | Mobile context preservation | Workspace tabs keep the exact place and scroll position. "Back to where I was" returns after following a link. Forms keep drafts (`kit/ui/forms.js`), and opening the drawer or a sheet never reloads the page. |
| 329 | Mobile-friendly file management | Library, collections and notes use the same ••• menu on every item: Move to…, rename, pin, tag and delete with Undo. Alt+↑/↓ and the ↑/↓ buttons replace dragging. |
| 330 | Touch gesture alternatives | Dragging in the calendar has the session editor and *Move: Later today / Tomorrow / Next free time*. Workspace tabs that don't fit scroll sideways, and W then N or P steps through them from the keyboard. Pinch zoom has buttons, and the eraser and drawing tools have Undo, Redo and Clear buttons. |

## Checking

- `npm run parity` (`scripts/product/parity.cjs`, in CI): the four destinations as the website and as the phone app with an iPhone's safe areas, light and dark. It checks the four tabs and which is lit, sideways scrolling, tap sizes, the tab bar above the home indicator and no web footers in the app. It runs in Chromium, so a real device or the Simulator still has the last word.
- `tests/responsive.test.mjs`:
  - how each device is named;
  - when a table gets its own scroll;
  - which work counts as from another device, and only when recent;
  - landing at the same share of the page on a different device;
  - the "From your phone" tile.
- In the browser at 390×844 with touch:
  - no page scrolls sideways on Today, Plan, Tools, Library, New, a lesson or the subject sites;
  - the top bar is one row at 390 and 360;
  - tapping the sync tick explains it;
  - a 14-column table added later scrolls in its own region;
  - the "From your computer" tile opens the lesson about halfway down the page, where it was left.
- axe (WCAG 2.2 AA) at phone width on Today, Plan, New, Library and a lesson: no violations.
