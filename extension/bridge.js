// Runs only on getgradify.com. When Gradify was opened by the extension (#/new?clip=1), it fetches the waiting clip from
// the extension and puts it in this tab's sessionStorage, where the notes screen (kit/data/clip.js) takes it once.
if (/[?&]clip=1\b/.test(location.hash)) {
  chrome.runtime.sendMessage({ type: "gradify-clip" }).then((r) => {
    if (r?.clip) { try { sessionStorage.setItem("gradify.clip", JSON.stringify(r.clip)); } catch { /* storage unavailable: nothing to hand over */ } }
  }).catch(() => {});
}
