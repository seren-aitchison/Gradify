// Sending a notification to a phone: Apple's push service (APNs) for iPhone and Firebase Cloud Messaging (FCM, HTTP v1) for
// Android. Plain fetch and Web Crypto (no packages), with fetch passed in so tests never touch a network.
// Settings, all optional (with none set, phone push is simply off): APNS_KEY_P8 (the .p8 key's text), APNS_KEY_ID, APNS_TEAM_ID,
// APNS_BUNDLE_ID (default com.getgradify.app), APNS_SANDBOX=1 for development builds; FCM_SERVICE_ACCOUNT (the service account JSON).
const enc = new TextEncoder();
const b64u = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const part = (o) => b64u(enc.encode(JSON.stringify(o)));
const pem = (text) => Uint8Array.from(atob(String(text).replace(/-----[A-Z ]+-----|\s/g, "")), (c) => c.charCodeAt(0));

async function sign(alg, keyText, data) {
  const ec = alg === "ES256";
  const key = await crypto.subtle.importKey("pkcs8", pem(keyText), ec ? { name: "ECDSA", namedCurve: "P-256" } : { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  return b64u(await crypto.subtle.sign(ec ? { name: "ECDSA", hash: "SHA-256" } : "RSASSA-PKCS1-v1_5", key, enc.encode(data)));
}
export async function jwt(alg, header, claims, keyText) {
  const body = `${part({ alg, typ: "JWT", ...header })}.${part(claims)}`;
  return `${body}.${await sign(alg, keyText, body)}`;
}

/** A phone's push_subscriptions row (kit/native/push.js phoneEndpoint) is told apart by its endpoint: { platform, token }, or null for a browser. */
export function phoneOf(endpoint) {
  const m = /^https:\/\/(?:api\.push\.apple\.com\/3\/device|fcm\.googleapis\.com\/v1\/phone)\/([^/?#\s]{20,})$/.exec(String(endpoint));
  return m ? { platform: String(endpoint).includes("push.apple.com") ? "ios" : "android", token: m[1] } : null;
}

/** which phone services are set up */
export const configured = (env) => ({ apns: Boolean(env.APNS_KEY_P8 && env.APNS_KEY_ID && env.APNS_TEAM_ID), fcm: Boolean(env.FCM_SERVICE_ACCOUNT) });

const cache = {};   // provider tokens are good for about an hour: reuse them within a run
async function apnsToken(env, now) {
  if (cache.apns && now - cache.apns.at < 40 * 60e3) return cache.apns.jwt;
  const t = await jwt("ES256", { kid: env.APNS_KEY_ID }, { iss: env.APNS_TEAM_ID, iat: Math.floor(now / 1000) }, env.APNS_KEY_P8);
  cache.apns = { jwt: t, at: now };
  return t;
}
async function fcmToken(env, fetcher, now) {
  if (cache.fcm && now - cache.fcm.at < 40 * 60e3) return cache.fcm.token;
  const sa = JSON.parse(env.FCM_SERVICE_ACCOUNT), iat = Math.floor(now / 1000);
  const assertion = await jwt("RS256", {}, { iss: sa.client_email, scope: "https://www.googleapis.com/auth/firebase.messaging", aud: "https://oauth2.googleapis.com/token", iat, exp: iat + 3600 }, sa.private_key);
  const r = await fetcher("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }) });
  if (!r.ok) throw new Error(`FCM sign-in failed (${r.status})`);
  cache.fcm = { token: (await r.json()).access_token, at: now };
  return cache.fcm.token;
}
export const _reset = () => { delete cache.apns; delete cache.fcm; };

/** Send one notification. Resolves { ok, gone }: gone means the phone no longer has the app (or turned push off), so the token should be deleted. */
export async function sendNative({ platform, token, title, body, url, tag, urgent = false }, env, fetcher = fetch, now = Date.now()) {
  const on = configured(env);
  try {
    if (platform === "ios") {
      if (!on.apns) return { ok: false, gone: false, skipped: true };
      const host = env.APNS_SANDBOX === "1" ? "api.sandbox.push.apple.com" : "api.push.apple.com";
      const r = await fetcher(`https://${host}/3/device/${token}`, { method: "POST", headers: {
        authorization: `bearer ${await apnsToken(env, now)}`, "apns-topic": env.APNS_BUNDLE_ID || "com.getgradify.app", "apns-push-type": "alert",
        "apns-priority": urgent ? "10" : "5", "apns-collapse-id": String(tag || "gradify").slice(0, 64), "apns-expiration": String(Math.floor(now / 1000) + 3600) },
        body: JSON.stringify({ aps: { alert: { title, body }, sound: "default", "thread-id": tag || "gradify" }, url }) });
      if (r.ok) return { ok: true, gone: false };
      const reason = (await r.json().catch(() => ({}))).reason;
      return { ok: false, gone: r.status === 410 || reason === "BadDeviceToken" || reason === "Unregistered" || reason === "DeviceTokenNotForTopic", reason };
    }
    if (!on.fcm) return { ok: false, gone: false, skipped: true };
    const sa = JSON.parse(env.FCM_SERVICE_ACCOUNT);
    const r = await fetcher(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, { method: "POST", headers: { authorization: `Bearer ${await fcmToken(env, fetcher, now)}`, "content-type": "application/json" },
      body: JSON.stringify({ message: { token, notification: { title, body }, data: { url: String(url || ""), tag: String(tag || "") }, android: { priority: urgent ? "HIGH" : "NORMAL", ttl: "3600s", collapse_key: String(tag || "gradify") } } }) });
    if (r.ok) return { ok: true, gone: false };
    const status = (await r.json().catch(() => ({}))).error?.status;
    return { ok: false, gone: r.status === 404 || status === "NOT_FOUND" || status === "UNREGISTERED", reason: status };
  } catch (e) { return { ok: false, gone: false, reason: String(e?.message || e) }; }
}
