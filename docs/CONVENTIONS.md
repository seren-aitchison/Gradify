# Gradify's interaction language

A platform that grows quickly ends up with a save button in one tool, autosave in another, a delete that asks first
here and one that offers Undo there. Learners then have to learn the platform instead of the platform being easy to
use. Gradify has one way to do each thing. Every tool uses the shared part for it (`kit/ui/`, listed in
`docs/DESIGN-SYSTEM.md`) instead of making its own.

`tests/conventions.test.mjs` keeps it that way. A tool that brings back `confirm()`, `prompt()` or `alert()`, keeps
its own toast, or draws a screen without its route's own view fails the tests, with the shared part to use instead.

| # | Convention | The standard | Where |
|---|---|---|---|
| 331 | Save | Work saves as it's made. Notes, plans, forms (drafts), flashcard edits and the learner's record all save as the learner goes, with nothing to press. A quiet indicator says where it is: *Saving…*, *Saved*, *Saved on this device*, *Offline: saved here*. A *Save* button appears only where something new is being named or created in a dialog. | `mountSaveState`, `saveLabel` (`kit/ui/feedback.js`), `autosave` (`kit/ui/forms.js`), the sync tick (`kit/ui/sync-status.js`) |
| 332 | Bookmark | One built-in **Bookmarks** folder for everything: a lesson, a notes page, a flashcard set, a question. *Bookmark* (B) is in every ••• menu, and B in a course does the same. It happens at once, with Undo, and shows on every device. A course's list of bookmarks is that folder seen from the course. *Pin* is different: a shortcut in the sidebar. *Save to a folder* is your own folders. | `setBookmark`, `isBookmarked` (`kit/data/links.js`), the ••• menu (`kit/ui/resource-actions.js`) |
| 333 | Create | *New* (C, or the quick tools) makes a page, a task, a flashcard set, a folder, a mind map or a quiz from anywhere. What's made opens ready to type in. From a lesson or a set, *Create* carries what it came from. | `openCreate` (`kit/ui/quick-actions.js`), `handOff` (`kit/ui/create.js`) |
| 334 | Delete | What can be undone happens at once, with Undo on its notice and ⌘Z/Ctrl+Z while the notice shows. Nothing is really removed until the notice has gone. What can't be undone asks first: it names what goes and what stays, the button says what it does ("Delete the deck"), and Cancel is focused. Deleted folders wait 30 days in the bin. | `deferredDelete`, `undoable` (`kit/ui/quick-actions.js`), `confirmDestructive` (`kit/ui/overlay.js`), `TRASH_DAYS` (`kit/data/organise.js`) |
| 335 | Edit | Names and short text are edited where they are: Enter keeps the change, Escape leaves it, and the change can be undone. Anything longer opens in a side drawer, not a new page. | `renameInPlace` (`kit/ui/quick-actions.js`), `openDrawer` |
| 336 | Navigation | The five sections are always one tap away: the sidebar, or the bottom tab bar on smaller screens. Back goes back. Each opening of a screen has its own view of the page, so a screen whose data comes late finishes off the page and never draws over the one now showing. | `kit/app/app-nav.js`, `route()` and `routeStage` (`kit/app/main.js`) |
| 337 | Breadcrumbs | *Gradify › section › screen › the thing opened*, every level a link, the same in the app and in each course. | `kit/app/app-nav.js`, the course's crumbs (`kit/course/course.js`) |
| 338 | Modals | For decisions only. A title that asks the question, Escape and × close it, focus stays inside while it's open and goes back to what opened it, and the page behind can't be used. Three kinds: `ask()` for a choice that isn't destructive, `askText()` for a short answer (Enter goes ahead), and `confirmDestructive()`. Never the browser's own `confirm`, `prompt` or `alert`. | `kit/ui/overlay.js` |
| 339 | Drawers | Side panels slide in from the right for tools and from the left for navigation, with the same Escape, × and focus rules as a modal. | `openDrawer` (`kit/ui/overlay.js`) |
| 340 | Tooltips | Hints are written as `title="…"` and become one kind of tooltip: shown on keyboard focus as well as hover, staying while hovered, closed with Escape. | `kit/ui/tips.js` |
| 341 | Loading | A shimmering placeholder in the shape of what's coming, never a spinner, with `aria-busy` while it loads. A screen opened again before it has loaded only shows the latest opening. | `skeleton()` (`kit/ui/states.js`), `.loading` (`kit/app/app.css`) |
| 342 | Empty states | Every empty place says why it's empty and offers the next step. | `emptyState()` (`kit/ui/states.js`) |
| 343 | Errors | Say what didn't work in plain words, never blame the learner, say nothing is lost, and always offer a way on: *Try again*, plus a way out. A notice that fails offers Try again in place. | `errorState()` (`kit/ui/states.js`), the screen fallback in `route()`, `toast(…, { action })` |
| 344 | Search | ⌘K / Ctrl+K or / anywhere opens one quick search across Gradify. *See all results* opens the Search screen with the same words. | `kit/ui/palette.js`, `kit/ui/global-nav.js`, `kit/search/` |
| 345 | Action menus | Every resource has the same ••• menu, with the same actions in the same order: Pin, Bookmark, Save to a folder, Tags, Connections, Schedule, Note, Share, History, then the resource's own (Rename, Duplicate, Move, Export, Delete). Each action has its own key while the menu is open. | `actionsFor`, `mountResourceActions` (`kit/ui/resource-actions.js`), `MENU_KEYS` |
| 346 | Status | One word for one state everywhere, each defined once. A lesson is *Not started*, *In progress*, *Learned*, *Practised*, *Mastered* or *Needs revision* in the outline, the filters, the map and the progress page alike; the save states are the ones above. Colour is never the only sign: there's always a word, an icon or a label for screen readers. | `STATUSES` (`kit/learning/topic-status.js`), `saveLabel` |
| 347 | Progress | "N of M" ("12 of 40 lessons done") with a bar, and a percentage where it's a share of a whole (a course, a unit). A bar always has its words beside it, for screen readers too. | `rollup` (`kit/learning/topic-status.js`), course and app progress views |
| 348 | Keyboard | One registry of shortcuts, listed on **?** in every page. ⌘K / Ctrl+K or / to search, Escape closes the topmost thing, ⌘Z/Ctrl+Z undoes while a notice shows, C creates, "." opens the page's ••• menu, G then a letter goes somewhere. | `shortcuts()` (`kit/ui/keys.js`) |
| 349 | Resource information | Everything is a resource with one id, a kind label ("Lesson", "Flashcards", "Note"), a title and a line saying where it lives. Menus, search, folders and Today all show it the same way. | `kit/core/resource.js`, `summary()` (`kit/data/links.js`) |
| 350 | Contextual actions | A thing's actions are in its ••• button at its top right, and "." opens them for the page. The main action is the one filled button; the rest are quieter. | `mountResourceActions`, `registerPageMenu` |
| 351 | Filtering | Filters are chips (a segmented control) above the list. The choice is remembered for that view on this device. Search has the same filters in words (`type:`, `tag:`, `subject:`). | `segmentedHtml` (`kit/ui/disclosure.js`), `pref` (`kit/ui/prefs.js`), the search query language |
| 352 | Sorting | A *Sort* menu beside the filters, remembered for each list (each folder keeps its own). *Custom* keeps the learner's own order, set by dragging or Alt+↑/↓. | `kit/app/collections-view.js`, `pref` |
| 353 | Loading more | Lists show what fits and end with *Show all N* to open the rest in place. *See all* is only for going to the full screen, such as Search's *See all results*. No page numbers. | `kit/search/view.js` and lists across the app |
| 354 | Selecting many | *Select* turns it on. A click or Space selects, Shift+click selects a range, ⌘A/Ctrl+A selects all and Escape stops. A bar at the bottom says how many are selected and holds the actions. Flashcards, study packs, folders and folder contents all work this way. (The Notes outline has its own block selection, for indenting and moving lines, as an editor does.) | `mountMultiSelect` (`kit/ui/quick-actions.js`) |
| 355 | Undo | Every change that can be undone says so on its notice, with Undo there and ⌘Z/Ctrl+Z while the notice shows. If an undo can't finish, the notice says so and offers Try again. | `toast(…, { undo })`, `undoable` (`kit/ui/feedback.js`, `kit/ui/quick-actions.js`) |

## Changed in this step

- **Every native dialog is gone.** The browser's own `confirm()`, `prompt()` and `alert()` were in Notes (deleting a
  document, a revision plan, preparing sections again, labelling an image, a table's row tag, a note or answer on a
  PDF highlight, an embed link), Search (naming a saved search), Organise (renaming a tag), the community (reporting a
  message), form quick picks, the sport tool, revalidation, an exam's "Finish anyway?", the chemistry sketch and
  printing. Each now uses `ask`, `askText` or `confirmDestructive`, or a toast in place of the alert.
- **Bookmarks are one folder**, with Bookmark in every ••• menu, and a course's B key and bookmark button feeding it.
  A course's earlier bookmarks move into the folder the first time it opens.
- **One toast.** The sport tool's own toast is gone. The app's toast now also takes the shared `{ html }` form, which
  had shown "[object Object]" after saving a search.
- **One error state**, `errorState()`, used when a screen fails to load: *Tools didn't load*, with a plain reason
  (*check your connection*), *Try again* and *Back to Today*.
- **One way to draw a screen.** A screen whose data comes late can no longer draw over a later one (see 336).
