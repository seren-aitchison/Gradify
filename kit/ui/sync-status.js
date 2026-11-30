// The learner's record, saved where? One quiet indicator (kit/data/learner-state.js syncStatus, worded by
// kit/ui/feedback.js saveLabel): "Saved on this device", "Saving…", "Saved", "Offline: saved here, syncs when you're
// back", or "Couldn't sync: will try again", with the number of changes waiting. Nothing is lost in any state: the
// device copy is always written first.
//
//   mountSyncStatus(el)
import { esc, ensureStyles } from "./store.js";
import { uiIcon } from "./icons.js";
import { onSyncStatus, syncNow } from "../data/learner-state.js";
import { saveLabel, toast } from "./feedback.js";

export function syncLabel(s) {
  const l = saveLabel(s.state === "failed" ? "error" : s.state, { at: s.at, waiting: s.waiting });
  return { ...l, title: s.note ? `${l.title} ${s.note}` : l.title };
}
export function mountSyncStatus(host, { where = "beforeend" } = {}) {
  if (!host) return null;
  ensureStyles();
  const el = document.createElement("button");
  el.type = "button"; el.className = "gx-sync";
  host.insertAdjacentElement(where, el);
  // a tap says what it means in words (on a phone it's only an icon), and tries to sync now; when this device's work
  // isn't going to the account, the way to change that is one tap away
  let last = null;
  el.addEventListener("click", () => {
    // say what was showing when it was tapped; syncNow() turns it to "Saving…" at once, unless it finds the device
    // offline, which is worth saying instead
    const shown = last;
    syncNow();
    const said = last?.state === "offline" ? last : shown;
    if (!said) return;
    const l = syncLabel(said), away = said.state === "local" || said.state === "signed-out";
    toast(l.title || l.text, { key: "gx-sync", tone: l.tone === "warn" ? "warn" : "info", ...(away ? { action: { label: "Account", run: () => { location.href = `${location.pathname.endsWith("app.html") ? "" : "/app.html"}#/account`; } } } : {}) });
  });
  return onSyncStatus((s) => {
    last = s;
    const l = syncLabel(s);
    el.dataset.tone = l.tone || ""; el.title = `Your workspace (pins, tabs, history, links, collections): ${l.title}`;
    el.setAttribute("aria-label", `Your workspace: ${l.text}`);
    el.innerHTML = `${uiIcon(l.icon || "cloud")}<span>${esc(l.text)}</span>`;
  });
}
