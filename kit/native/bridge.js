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

/** Sign in with Apple, the phone's own sheet (App Store rule 4.8: offered wherever Google sign-in is). Resolves { idToken, nonce }
 *  for supabase.auth.signInWithIdToken, or null if the person cancelled. The nonce Apple signs is the SHA-256 of a random one;
 *  Supabase is given the random one and checks the two match, so a stolen token can't be replayed. Needs the AppleSignIn plugin
 *  (@capacitor-community/apple-sign-in, the community plugin); on the web it throws, because the web button isn't offered. */
export async function signInWithApple() {
  const A = plug("SignInWithApple");
  if (!native() || !A) throw new Error("Sign in with Apple is only available in the iPhone app.");
  const raw = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(24)), (b) => b.toString(16).padStart(2, "0")).join("");
  const hashed = Array.from(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw))), (b) => b.toString(16).padStart(2, "0")).join("");
  try {
    const r = (await A.authorize({ scopes: "email name", nonce: hashed }))?.response;
    if (!r?.identityToken) throw new Error("Apple didn't send a sign-in token. Please try again.");
    return { idToken: r.identityToken, nonce: raw };
  } catch (e) {
    if (e?.code === "CANCELLED" || /cancel|1001/i.test(e?.message || "")) return null;   // the plugin reports Apple's "cancelled" as error 1001
    throw e;
  }
}
