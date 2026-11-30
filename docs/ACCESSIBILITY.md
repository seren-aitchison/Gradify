# Accessibility, cognitive ease and ADHD-friendly UX

These aren't an accessibility page. They shape how every Gradify tool works. The baseline is WCAG 2.2 AA everywhere.
On top of that, Gradify keeps cognitive load low by default and lets each learner adjust it.

Two rules hold throughout:

- **Each setting stands on its own.** There is no "dyslexia mode" or "ADHD mode": no single presentation suits
  everyone with a given diagnosis. The reading panel offers *starting points* ("Hard to stay focused"). They change
  only what they say, and the learner can see and undo every change.
- **Nothing is needed to start.** The defaults work for a first visit. The panel opens with a handful of settings,
  and the rest sit under "More settings".

Settings live in `localStorage["gradify.access"]` on the device. `kit/core/theme-boot.js` applies them as
`data-a-*` attributes on `<html>` before the first paint, on every page of every site. `kit/styles/base.css` and
`kit/app/app.css` style them. The panel is `kit/core/access-panel.js`, opened from the "Aa" button in every top bar.

| # | Feature | How it works |
|---|---|---|
| 286 | Focus mode | `data-a-focus="on"`: decoration and moving backgrounds go and the next action stands out. In the app, Today's widget board, offers, art and upgrade panels step aside, leaving *continue*, *what's next* and the plan. Notification pop-ups wait as they do while studying (`kit/ui/inbox.js`). |
| 287 | Reduced motion | Follows the device, or `data-a-motion="reduce"`. Animations, transitions and smooth scrolling stop. |
| 288 | Keyboard navigation | Everything is reachable by keyboard. "Skip to content" is on every page. ⌘K/Ctrl+K opens search and commands. **?** lists every shortcut (`kit/ui/keys.js`), including how to reorder things. |
| 289 | Focus indicators | `:focus-visible` rings everywhere, thicker in focus mode and high contrast. Focus moves into a dialog and back to its opener when it closes. |
| 290 | Screen-reader semantics | Landmarks, labelled controls, live regions for notices, real tabs only where there are tabs. Axe runs on the main screens with no violations, in light and dark, with the reading settings on and off. |
| 291 | Reading preferences | Page size, font (Atkinson Hyperlegible, Lexend), letter, word and line spacing, line length, background tint, contrast, underlined links. |
| 292 | Read-aloud | Select any text, then press *Read aloud*. It uses the device's own voice. Lessons also have their own listen controls. |
| 293 | Information density | `data-a-density`: compact (more on screen) or spacious (more room). This is separate from text size. |
| 294 | Distraction controls | Hide Gradify's suggestion panels (`data-a-tips`), points, levels and streaks (`data-a-game`), and the community (`data-a-social`). With points hidden, achievements wait in the notification centre instead of popping up. |
| 295 | Flexible session length | Study blocks of 10, 15, 25 or 45 minutes (the panel's *Study block length*). Reviews fit the learner's daily minutes, or the few they choose. |
| 296 | Micro-sessions | Today offers *Got a few minutes?*: 2, 5 or 10 minutes, each a one-tap review of the due cards that fit (`#/study/min:<n>`). |
| 297 | Persistent progress | Every answer is saved as it's given, and forms keep drafts (`kit/ui/forms.js`). *Pick up where you left off* returns to the exact lesson, section, quiz or session (`kit/app/continue-view.js`). |
| 298 | Gentle recovery | After three or more days away, Today says *Welcome back* and offers 5 minutes. There's no backlog to clear: each session takes only what fits, and the rest waits. Missed planned sessions are "didn't happen. That's fine." with *Find new times* or *Let it go*. |
| 299 | Clear visual hierarchy | One primary action per view. Secondary actions are quieter, and secondary text uses the muted tone at full contrast. |
| 300 | Consistent patterns | The same toast, Undo, drawer, tick and editor everywhere (`docs/DESIGN-SYSTEM.md`). |
| 301 | One-action completion | Tick a session done from Today, the calendar or the widget. A micro-session starts in one tap. Notifications act in place: *Tomorrow*, *Mark read*, *Dismiss*. |
| 302 | Few modal windows | Editing happens in place or in a side drawer. Modals are kept for decisions. |
| 303 | No unnecessary confirmation | Anything reversible happens at once and offers Undo. Only irreversible actions ask first (`confirmDestructive`, with Cancel focused). |
| 304 | Drag-and-drop alternatives | Alt+↑/↓ moves pins, folders and calendar sessions. Widgets have ↑/↓ buttons. Calendar sessions also move through their editor. Notes outlines have *Move to…*. |
| 305 | Accessible tooltips | `kit/ui/tips.js` turns every `title` hint into a tooltip. It shows on keyboard focus as well as hover, stays while hovered and closes with Escape. It's tied to its control with `aria-describedby`. |
| 306 | Sensory preferences | Sounds off by default, haptics on, tint, contrast, motion, and the moving glass backgrounds (paused in focus mode). |
| 307 | Interruptibility | Leave any lesson, review or quiz at any point. Nothing is lost and nothing is counted against you. Notifications hold back while studying or in quiet hours. |
| 308 | Predictable controls | A control does the same thing everywhere. Esc closes the topmost thing. Undo is always ⌘Z/Ctrl+Z while its notice shows. |
| 309 | Cognitive load controls | Detail is revealed when asked for: *More settings*, *Customise your widgets*, disclosure sections, density and the distraction controls. |
| 310 | Simple defaults | The reading panel starts with six settings. Today shows one next step. A first visit shows only the welcome card. |

## Checking

- `tests/ui.test.mjs`: which notice the limit removes (Undo and recovery notices stay).
- In the browser: axe on Today, Plan, Progress, New, Tools, My, Account, Study and Search. Tooltips by keyboard and
  hover, Escape keeping focus. Focus mode on Today. Micro-sessions and the welcome back.
