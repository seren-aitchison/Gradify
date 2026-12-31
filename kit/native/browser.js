// The phone's secure browser window, for signing in with a provider that won't run inside an app's own web view (Google, Microsoft).
// On iPhone it is the system's Safari sheet, on Android a Chrome Custom Tab (@capacitor/browser). The provider sends the person back
// to AUTH_RETURN, which the phone hands to the app (kit/native/bridge.js appUrlOpen), and the app finishes the sign-in
// (kit/data/store.js finishOAuth). On the website none of this is used: the page itself goes to the provider and comes back.
const cap = () => globalThis.Capacitor ?? null;
const plugin = () => cap()?.Plugins?.Browser ?? null;

/** the address the provider returns to: the app's own link scheme, which must also be on Supabase's list of redirect URLs */
export const AUTH_RETURN = "com.getgradify.app://auth";
export const isAuthReturn = (url) => /^com\.getgradify\.app:\/\/auth/i.test(String(url || ""));
/** whether this can open a window (in the app, with the plugin) */
export const available = () => Boolean(cap()?.isNativePlatform?.() && plugin());

/** open an address in the secure window; false if it can't (the caller can then explain) */
export async function openAuth(url) {
  const B = plugin(); if (!B) return false;
  await B.open({ url, presentationStyle: "popover" });
  return true;
}
export async function closeAuth() { try { await plugin()?.close?.(); } catch { /* already closed */ } }

/** The tokens or code a provider's return address carries: { code } (PKCE) or { access_token, refresh_token } (implicit), or { error }. */
export function readAuthReturn(url) {
  try {
    const u = new URL(String(url).replace(/^com\.getgradify\.app:\/\//i, "https://return.invalid/"));
    const q = u.searchParams, h = new URLSearchParams(u.hash.replace(/^#/, ""));
    const get = (k) => q.get(k) || h.get(k);
    if (get("error")) return { error: get("error_description") || get("error") };
    if (get("code")) return { code: get("code") };
    if (get("access_token") && get("refresh_token")) return { access_token: get("access_token"), refresh_token: get("refresh_token") };
  } catch { /* not a return address */ }
  return {};
}
