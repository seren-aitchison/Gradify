// "Continue with Google" on the website: Google's own Identity Services button. Clicking it opens Google's real account chooser in a popup
// window (pick an account, or add another), and hands back a signed ID token, which goes to Supabase (store.signInWithGoogleToken,
// kit/data/store.js). The page never navigates away. Needs the Web client id in gradify.config.js (GOOGLE_WEB_CLIENT_ID) and the Google
// provider switched on in Supabase; without the id the old redirect button stays. In the phone apps this isn't used (kit/native/google.js is).
import * as config from "../../gradify.config.js";
export const webClientId = () => config.GOOGLE_WEB_CLIENT_ID || "";
const inApp = () => Boolean(globalThis.Capacitor?.isNativePlatform?.());
export const available = () => Boolean(webClientId()) && !inApp();

// one random nonce per page: Google signs its hash into the token and Supabase checks the plain value, so a stolen token can't be replayed
let nonce = null;
async function nonces() {
  if (nonce) return nonce;
  const raw = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(24)), (b) => b.toString(16).padStart(2, "0")).join("");
  const hashed = Array.from(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw))), (b) => b.toString(16).padStart(2, "0")).join("");
  return (nonce = { raw, hashed });
}
let loading = null;
const load = (doc) => (loading ||= new Promise((ok, no) => {
  if (globalThis.google?.accounts?.id) return ok();
  const s = doc.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.onload = () => ok(); s.onerror = () => { loading = null; no(new Error("Couldn't reach Google")); };
  doc.head.append(s);
}));

/** Replace a Continue-with-Google button with Google's own; onToken(idToken, nonce) gets what Google returns. False if it can't (the old button stays). */
export async function mount(btn, onToken, { doc = globalThis.document } = {}) {
  if (!btn || !available()) return false;
  try { await load(doc); } catch { return false; }
  const n = await nonces(), g = globalThis.google.accounts.id;
  g.initialize({ client_id: webClientId(), nonce: n.hashed, ux_mode: "popup", auto_select: false, callback: (r) => { if (r?.credential) onToken(r.credential, n.raw); } });
  const host = doc.createElement("div"); host.className = "gsi-host"; host.style.cssText = "display:flex;justify-content:center;min-height:44px";
  btn.after(host); btn.hidden = true;
  g.renderButton(host, { type: "standard", theme: "outline", size: "large", text: "continue_with", shape: "rectangular", logo_alignment: "center", width: Math.max(200, Math.min(400, host.parentElement?.clientWidth || 320)) });
  return true;
}
export const _reset = () => { nonce = null; loading = null; };   // tests
