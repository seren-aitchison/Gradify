// What the phone app can do that a web page can't, with a sensible fallback on the web, so every screen asks for the
// same thing and the app and the website behave alike. Capacitor plugins are used when they're there (the wrapper adds
// @capacitor/haptics, @capacitor/share, @capacitor/status-bar, @capacitor/keyboard); nothing here needs them.
const cap = () => globalThis.Capacitor ?? null;
const plug = (n) => cap()?.Plugins?.[n] ?? null;
/** running inside the phone app */
export const native = () => Boolean(cap()?.isNativePlatform?.());
const off = () => { try { return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches || localStorage.getItem("gradify.haptics") === "off"; } catch { return false; } };

/** a small tap on the phone: "tap" (a choice), "good" (right answer), "bad" (wrong), "win" (finish). Silent where there's no motor. */
export function haptic(kind = "tap") {
  if (off()) return false;
  const H = plug("Haptics");
  try {
    if (H) {
      if (kind === "good" || kind === "win") H.notification?.({ type: "SUCCESS" }); else if (kind === "bad") H.notification?.({ type: "ERROR" }); else H.impact?.({ style: "LIGHT" });
      return true;
    }
    const pattern = { tap: 8, good: [12, 40, 12], bad: [40], win: [15, 50, 15, 50, 40] }[kind] ?? 8;
    return Boolean(globalThis.navigator?.vibrate?.(pattern));
  } catch { return false; }
}

/** share text, a link or a picture: the phone's own sheet. Returns "shared" | "cancelled" | "unsupported". */
export async function share({ title = "", text = "", url = "", file = null } = {}) {
  try {
    const S = plug("Share");
    if (S && !file) { await S.share({ title, text, url, dialogTitle: title || "Share" }); return "shared"; }
    const nav = globalThis.navigator;
    if (file && nav?.canShare?.({ files: [file] })) { await nav.share({ files: [file], title, text }); return "shared"; }
    if (nav?.share) { await nav.share({ title, text, url }); return "shared"; }
  } catch (e) { if (e?.name === "AbortError" || /cancel/i.test(e?.message || "")) return "cancelled"; }
  return "unsupported";
}

/** keep the screen on while something is running (a live quiz on the board, a timed mock); returns a release function */
export async function keepAwake() {
  try { const l = await globalThis.navigator?.wakeLock?.request("screen"); return () => l?.release().catch(() => {}); } catch { return () => {}; }
}

/** the "app" look: the page is told it's in the app (the CSS hides website-only chrome, adds safe-area padding) */
export function markNative() { if (native()) { document.documentElement.dataset.native = "1"; const S = plug("StatusBar"); try { S?.setStyle?.({ style: "DARK" }); } catch { /* optional */ } } }
