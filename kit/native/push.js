// Notifications in the phone apps: the phone's own push (APNs on iPhone, Firebase on Android) through Capacitor's
// @capacitor/push-notifications, so there is no Swift or Java of ours. The device's token goes to the learner's account
// (a push_subscriptions row, see phoneEndpoint) and the push-send function sends it the same one-a-day nudges the website's push does
// (kit/intel/nudges.js). On the website none of this runs: kit/core/push.js uses Web Push there.
const cap = () => globalThis.Capacitor ?? null;
const plug = () => cap()?.Plugins?.PushNotifications ?? null;
// A phone's token is stored as a push_subscriptions row, the table every device's push address already lives in (owner-only rows, the
// same preferences and "sent today" counters), with the token as a synthetic https endpoint that push-send tells apart by its prefix
// (supabase/functions/_shared/native-push.js phoneOf). The key columns only need to be present.
export const phoneEndpoint = (platform, token) => (platform === "ios" ? `https://api.push.apple.com/3/device/${token}` : `https://fcm.googleapis.com/v1/phone/${token}`);
export const PLACEHOLDER = { p256dh: "phone-app-no-key-needed", auth: "phone-app-no-auth" };
const KEY = "gradify.native.push";   // the token this device last registered: also how settings know it's on

/** in the app, with the plugin installed */
export const available = () => Boolean(cap()?.isNativePlatform?.() && plug());
export const platform = () => (cap()?.getPlatform?.() === "ios" ? "ios" : "android");
export const token = () => { try { return localStorage.getItem(KEY) || ""; } catch { return ""; } };
const remember = (t) => { try { t ? localStorage.setItem(KEY, t) : localStorage.removeItem(KEY); } catch { /* storage blocked */ } };

/** Ask the phone's permission and get this device's token. Throws a message the settings can show. */
export async function register() {
  const P = plug();
  let perm = (await P.checkPermissions()).receive;
  if (perm === "prompt" || perm === "prompt-with-rationale") perm = (await P.requestPermissions()).receive;
  if (perm !== "granted") throw new Error("Notifications are blocked for Gradify. Allow them in your phone's Settings, then try again.");
  const got = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("The phone didn't answer. Check your connection and try again.")), 15000);
    P.addListener("registration", (t) => { clearTimeout(timer); resolve(String(t.value || "")); });
    P.addListener("registrationError", (e) => { clearTimeout(timer); reject(new Error(/google|firebase|fcm/i.test(e?.error || "") ? "Notifications aren't set up for this build yet." : "The phone couldn't register for notifications.")); });
  });
  await P.register();
  const t = await got;
  if (!t) throw new Error("The phone didn't give Gradify a notification address.");
  remember(t);
  return t;
}
export async function unregister() { remember(""); try { await plug()?.unregister?.(); } catch { /* already off */ } }

/** a tap on a notification opens the page it names (a getgradify.com address or one inside the app) */
export function onOpen(go) {
  plug()?.addListener?.("pushNotificationActionPerformed", (a) => { const u = a?.notification?.data?.url; if (u) go(String(u)); });
}
