// Phone-app notifications and haptics: the native token path (kit/native/push.js, kit/core/push.js), the APNs and FCM senders
// (supabase/functions/_shared/native-push.js) and the native haptic beats (kit/core/haptics.js). No network, no phone.
import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, createVerify } from "node:crypto";
import { readFileSync } from "node:fs";

const store = new Map();
globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
globalThis.location = { assign() {}, pathname: "/", hash: "" };
const setPlugin = (P, platform = "ios") => { globalThis.Capacitor = P === null ? undefined : { isNativePlatform: () => true, getPlatform: () => platform, Plugins: P }; };

test("haptic beats: each moment keeps its pattern and the profiles still apply", async () => {
  const { beatsOf, MOMENTS } = await import("../kit/core/haptics.js");
  assert.deepEqual(beatsOf("complete").map((b) => b[0]), [0, 110, 220], "three beats on the clock");
  assert.equal(beatsOf("complete").at(-1)[1], "notification");
  assert.deepEqual(beatsOf("complete", "soft").map((b) => b[2]), ["LIGHT", "LIGHT", "LIGHT"], "Soft is only light taps");
  assert.equal(beatsOf("start", "warm")[0][2], "HEAVY", "Warm steps a tap up");
  assert.deepEqual(beatsOf("anything", "silent"), []);
  for (const m of Object.keys(MOMENTS)) assert.ok(beatsOf(m).length, `${m} has a native pattern`);
  assert.ok(beatsOf("success").length && beatsOf("warn").length, "older names still map");
});

test("haptic() plays through the Capacitor plugin in the app, and the browser routes are left alone", async () => {
  const { haptic } = await import("../kit/core/haptics.js");
  const seen = [];
  setPlugin({ Haptics: { impact: (o) => seen.push(["i", o.style]), notification: (o) => seen.push(["n", o.type]) } });
  haptic("correct"); haptic("start");
  assert.deepEqual(seen, [["n", "SUCCESS"], ["i", "MEDIUM"]]);
  setPlugin(null);
  haptic("correct");   // no plugin, no navigator: silent, no throw
  assert.equal(seen.length, 2);
});

test("phone push: asks permission, registers, remembers the token, and refuses cleanly when blocked", async () => {
  const push = await import("../kit/native/push.js");
  let perm = "prompt", handlers = {};
  const P = { checkPermissions: async () => ({ receive: perm }), requestPermissions: async () => ({ receive: (perm = "granted") }),
    addListener: (n, f) => { handlers[n] = f; }, register: async () => handlers.registration({ value: "T".repeat(64) }), unregister: async () => {} };
  setPlugin({ PushNotifications: P });
  assert.equal(push.available(), true); assert.equal(push.platform(), "ios");
  assert.equal(await push.register(), "T".repeat(64)); assert.equal(push.token(), "T".repeat(64));
  await push.unregister(); assert.equal(push.token(), "");
  perm = "denied"; P.requestPermissions = async () => ({ receive: "denied" });
  await assert.rejects(push.register(), /blocked/);
  setPlugin(null); assert.equal(push.available(), false);
});

test("settings: in the app the status is the phone's, enable stores the token, disable removes it", async () => {
  const core = await import("../kit/core/push.js");
  const rows = [], gone = [];
  const db = { from: () => ({ upsert: async (r, o) => { rows.push([r, o]); return { error: null }; }, delete: () => ({ eq: async (c, v) => { gone.push([c, v]); return { error: null }; } }), update: () => ({ eq: () => Promise.resolve({}) }) }) };
  let handlers = {};
  setPlugin({ PushNotifications: { checkPermissions: async () => ({ receive: "granted" }), requestPermissions: async () => ({ receive: "granted" }), addListener: (n, f) => { handlers[n] = f; },
    register: async () => handlers.registration({ value: "A".repeat(40) }), unregister: async () => {} } }, "android");
  localStorage.removeItem("gradify.native.push");
  assert.deepEqual(core.status(), { ok: true, push: true, granted: false });
  const r = await core.enable({ mode: "cloud", db }, { on: true });
  assert.equal(r.push, true); assert.equal(rows[0][0].endpoint, `https://fcm.googleapis.com/v1/phone/${"A".repeat(40)}`); assert.equal(rows[0][0].device, "Android app"); assert.equal(rows[0][1].onConflict, "endpoint");
  assert.ok(rows[0][0].p256dh.length >= 20 && rows[0][0].auth.length >= 8, "fits the table's checks");
  assert.equal(core.status().granted, true);
  await core.disable({ db }); assert.deepEqual(gone[0], ["endpoint", `https://fcm.googleapis.com/v1/phone/${"A".repeat(40)}`]); assert.equal(core.status().granted, false);
  setPlugin(null);
});

test("a tap on a notification opens the page it names, inside the app", async () => {
  const { onOpen } = await import("../kit/native/push.js");
  let tap; setPlugin({ PushNotifications: { addListener: (n, f) => { if (n === "pushNotificationActionPerformed") tap = f; } } });
  let opened; onOpen((u) => { opened = u; });
  tap({ notification: { data: { url: "https://getgradify.com/journey.html#dots" } } });
  assert.equal(opened, "https://getgradify.com/journey.html#dots");
  const { localPath } = await import("../kit/native/bridge.js");
  assert.equal(localPath(opened), "/journey.html#dots");
  setPlugin(null);
});

test("a phone's stored endpoint is read back as its platform and token, and a browser's is not", async () => {
  const { phoneEndpoint } = await import("../kit/native/push.js");
  const { phoneOf } = await import("../supabase/functions/_shared/native-push.js");
  for (const platform of ["ios", "android"]) { const token = "f0".repeat(40); assert.deepEqual(phoneOf(phoneEndpoint(platform, token)), { platform, token }); }
  assert.equal(phoneOf("https://fcm.googleapis.com/fcm/send/abc123abc123abc123abc123"), null, "a Chrome web push endpoint");
  assert.equal(phoneOf("https://web.push.apple.com/QWERTYUIOPASDFGHJKLZXCVBNM"), null, "a Safari web push endpoint");
  assert.equal(phoneOf("https://api.push.apple.com/3/device/short"), null);
});

test("APNs: a signed provider token, the right host and headers, and a dead token is reported gone", async () => {
  const { sendNative, _reset, configured } = await import("../supabase/functions/_shared/native-push.js");
  _reset();
  const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
  const env = { APNS_KEY_P8: privateKey.export({ type: "pkcs8", format: "pem" }), APNS_KEY_ID: "KEY123", APNS_TEAM_ID: "TEAM456" };
  assert.deepEqual(configured(env), { apns: true, fcm: false });
  const calls = [];
  const f = (status, json = {}) => async (url, init) => { calls.push({ url, init }); return { ok: status < 300, status, json: async () => json }; };
  const msg = { platform: "ios", token: "ab".repeat(32), title: "Good morning", body: "Plan", url: "https://getgradify.com/", tag: "door" };
  assert.deepEqual(await sendNative(msg, env, f(200), 1_700_000_000_000), { ok: true, gone: false });
  const c = calls[0];
  assert.equal(c.url, `https://api.push.apple.com/3/device/${msg.token}`);
  assert.equal(c.init.headers["apns-topic"], "com.getgradify.app");
  assert.equal(JSON.parse(c.init.body).aps.alert.title, "Good morning");
  const [h, b, sig] = c.init.headers.authorization.replace("bearer ", "").split(".");
  assert.equal(JSON.parse(Buffer.from(h, "base64url")).kid, "KEY123"); assert.equal(JSON.parse(Buffer.from(b, "base64url")).iss, "TEAM456");
  assert.ok(createVerify("SHA256").update(`${h}.${b}`).verify({ key: publicKey, dsaEncoding: "ieee-p1363" }, Buffer.from(sig, "base64url")), "ES256 signature verifies");
  assert.equal((await sendNative(msg, env, f(410, { reason: "Unregistered" }))).gone, true);
  assert.equal((await sendNative(msg, env, f(400, { reason: "BadDeviceToken" }))).gone, true);
  assert.equal((await sendNative(msg, env, f(500, { reason: "InternalServerError" }))).gone, false);
  assert.equal((await sendNative(msg, { APNS_SANDBOX: "1", ...env }, f(200))).ok, true); assert.match(calls.at(-1).url, /api\.sandbox\.push\.apple\.com/);
  assert.equal((await sendNative(msg, {}, f(200))).skipped, true, "not set up: skipped, not an error");
});

test("FCM: signs in with the service account, sends, and reports an unregistered phone gone", async () => {
  const { sendNative, _reset } = await import("../supabase/functions/_shared/native-push.js");
  _reset();
  const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const env = { FCM_SERVICE_ACCOUNT: JSON.stringify({ project_id: "gradify-app", client_email: "svc@gradify-app.iam.gserviceaccount.com", private_key: privateKey.export({ type: "pkcs8", format: "pem" }) }) };
  const calls = [];
  const f = (status, json) => async (url, init) => { calls.push({ url, init }); return { ok: status < 300, status, json: async () => json }; };
  const fetcher = async (url, init) => url.includes("oauth2") ? f(200, { access_token: "ya29.x" })(url, init) : f(calls.fcmStatus ?? 200, calls.fcmBody ?? { name: "m" })(url, init);
  const msg = { platform: "android", token: "z".repeat(60), title: "Hi", body: "There", url: "https://getgradify.com/", tag: "door", urgent: true };
  assert.deepEqual(await sendNative(msg, env, fetcher), { ok: true, gone: false });
  assert.equal(calls[1].url, "https://fcm.googleapis.com/v1/projects/gradify-app/messages:send");
  assert.equal(calls[1].init.headers.authorization, "Bearer ya29.x");
  const m = JSON.parse(calls[1].init.body).message; assert.equal(m.token, msg.token); assert.equal(m.android.priority, "HIGH"); assert.equal(m.data.url, "https://getgradify.com/");
  calls.fcmStatus = 404; calls.fcmBody = { error: { status: "NOT_FOUND" } };
  assert.equal((await sendNative(msg, env, fetcher)).gone, true);
  assert.equal(calls.filter((c) => c.url.includes("oauth2")).length, 1, "the access token is reused");
});

test("the app is wired for push: entitlement, delegate, pod, plugin install and offline file", () => {
  assert.match(readFileSync("ios/App/App/App.entitlements", "utf8"), /aps-environment/);
  const d = readFileSync("ios/App/App/AppDelegate.swift", "utf8");
  assert.match(d, /capacitorDidRegisterForRemoteNotifications/); assert.match(d, /capacitorDidFailToRegisterForRemoteNotifications/);
  assert.match(readFileSync("ios/App/Podfile", "utf8"), /CapacitorPushNotifications/);
  assert.equal((readFileSync(".github/workflows/native.yml", "utf8").match(/@capacitor\/push-notifications@\$CAP/g) || []).length, 2, "both jobs install it");
  assert.match(readFileSync("sw.js", "utf8"), /kit\/native\/push\.js/);
  const push = readFileSync("supabase/functions/push-send/index.ts", "utf8");
  assert.match(push, /phoneOf/); assert.match(push, /sendNative/); assert.doesNotMatch(push, /native_push_tokens/, "phones are push_subscriptions rows: no wider reach for the service role");
});
