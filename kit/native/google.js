// Sign in with Google inside the app, the way other phone apps do it: Google's own account sheet slides up over the app (iPhone: Google Sign-In;
// Android: the system's Credential Manager), the person taps an account on the phone, and the app gets a Google ID token for Supabase
// (supabase.auth.signInWithIdToken, kit/data/store.js). No web page is embedded: Google refuses to sign anyone in inside an app's web view
// (error 403 disallowed_useragent), so the native sheet is the supported way to have it "in" the app. Needs @capgo/capacitor-social-login
// and the two client ids in gradify.config.js; without them the store falls back to Google's page in the browser window (kit/native/browser.js).
import * as config from "../../gradify.config.js";
const cap = () => globalThis.Capacitor ?? null;
const plugin = () => cap()?.Plugins?.SocialLogin ?? null;
export const _ids = { web: config.GOOGLE_WEB_CLIENT_ID || "", ios: config.GOOGLE_IOS_CLIENT_ID || "" };   // exported so tests can set them
const iosApp = () => String(cap()?.getPlatform?.()) === "ios";

/** whether the native sheet can be used here: in the app, with the plugin, with the Web client id (and the iOS one on an iPhone) */
export const available = () => Boolean(cap()?.isNativePlatform?.() && plugin() && _ids.web && (!iosApp() || _ids.ios));

let ready = false;
/** the Google ID token for the account the person picks, or null if they closed the sheet */
export async function signIn() {
  const P = plugin(); if (!available()) throw new Error("Google's account sheet isn't set up in this build.");
  if (!ready) { await P.initialize({ google: { webClientId: _ids.web, ...(iosApp() ? { iOSClientId: _ids.ios, iOSServerClientId: _ids.web } : {}), mode: "online" } }); ready = true; }
  try {
    const r = await P.login({ provider: "google", options: { scopes: ["email", "profile"] } });
    const token = r?.result?.idToken;
    if (!token) throw new Error("Google didn't send a sign-in token. Please try again.");
    return token;
  } catch (e) {
    if (/cancel|dismiss|closed|12501|-5/i.test(`${e?.code ?? ""} ${e?.message ?? ""}`)) return null;   // closing the sheet isn't an error
    throw e;
  }
}
export const _reset = () => { ready = false; };   // tests
