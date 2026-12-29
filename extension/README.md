# Gradify for Chrome

Select text on any page (or use the whole page) and send it to Gradify to make flashcards from it.

- **Toolbar button**: sends your selection, or the page's main text if nothing is selected.
- **Right-click a selection → "Make Gradify flashcards from…"**.

Either one opens Gradify's *Bring your notes* screen with the text and the page's title already in the box. You press **Make my study pack**: nothing is made or paid for until you do.

## What it can and can't see

It reads a page only when you press the button or choose the menu item, and only to take the text you're sending. It has **no network access of its own** (no `fetch`, no remote code), no analytics and no account. It opens getgradify.com in a new tab and hands over the text once; the text isn't put in a web address and is deleted from the extension as it's handed over.

Permissions, and why: `activeTab` and `scripting` (read the page you pressed the button on), `contextMenus` (the right-click item), `storage` (hold the text for the second it takes to open Gradify; session storage, cleared when the browser closes), and access to `https://getgradify.com/*` only (to hand the text to Gradify). Nothing else; `tests/importers.test.mjs` checks this list.

## Try it (before it's in the Chrome Web Store)

1. Open `chrome://extensions` and turn on **Developer mode**.
2. **Load unpacked** and choose this `extension/` folder.
3. Open any article, select a few paragraphs and press the Gradify button.

## Publishing (owner steps)

Nothing here is published. To put it in the Chrome Web Store: pay the one-off developer registration fee, zip the contents of this folder (not the folder itself), upload it, and fill in the listing. The store asks for a privacy statement: use the "What it can and can't see" section above, and link to https://getgradify.com/privacy.html. Check the listing text with `docs/BRAND-VOICE.md` before submitting.

## How it connects to the app

`background.js` reads the page and keeps the clip in `chrome.storage.session`. `bridge.js` runs only on getgradify.com; when the page was opened with `#/new?clip=1` it asks the background for the clip and puts it in that tab's `sessionStorage`. The notes screen takes it from there (`kit/data/clip.js`, `renderNew` in `kit/app/main.js`) and clears it. The shared limit is 60,000 characters.
