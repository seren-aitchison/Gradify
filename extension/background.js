// Gradify extension: a toolbar button and a right-click item that send the selection (or the whole page) to Gradify.
// Nothing is sent anywhere by the extension itself: it opens getgradify.com in a new tab and hands the text to that tab
// once, through bridge.js. No analytics, no accounts, no background reading of pages; it reads a page only when you
// press the button or choose the menu item.
import { buildClip, readPage, APP_URL } from "./clip-core.js";

const MENU = "gradify-selection";
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: MENU, title: "Make Gradify flashcards from “%s”", contexts: ["selection"] });
});

async function send(tab) {
  if (!tab?.id) return;
  let clip = null;
  try {
    const [res] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: readPage });
    clip = buildClip(res?.result);
  } catch { /* a page the extension may not read (the Chrome Web Store, chrome:// pages, a PDF viewer) */ }
  if (!clip) {
    await chrome.action.setBadgeText({ tabId: tab.id, text: "?" });
    await chrome.action.setBadgeBackgroundColor({ color: "#6b7280" });
    await chrome.action.setTitle({ tabId: tab.id, title: "Nothing to send from this page. Select some text, or open a page with text on it." });
    return;
  }
  await chrome.storage.session.set({ clip });
  await chrome.tabs.create({ url: APP_URL, index: tab.index + 1 });
}
chrome.action.onClicked.addListener(send);
chrome.contextMenus.onClicked.addListener((info, tab) => { if (info.menuItemId === MENU) send(tab); });

// the Gradify tab asks for the waiting clip once, and it's deleted as it's handed over
chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg?.type !== "gradify-clip" || !/^https:\/\/getgradify\.com\//.test(sender.url ?? "")) return false;
  chrome.storage.session.get("clip").then(async ({ clip }) => { await chrome.storage.session.remove("clip"); reply({ clip: clip ?? null }); });
  return true;
});
