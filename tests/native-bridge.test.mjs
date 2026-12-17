// The app/web bridge (kit/native/bridge.js): uses the phone's plugins when present, the web's own features otherwise, never throws.
import { test } from "node:test";
import assert from "node:assert/strict";
import { haptic, share, native, keepAwake } from "../kit/native/bridge.js";

const reset = () => { delete globalThis.Capacitor; delete globalThis.matchMedia; try { delete globalThis.navigator; } catch { /* readonly */ } };
test("haptics: the app's plugin first, the browser's vibration second, quiet when neither", () => {
  assert.equal(haptic("tap"), false, "no motor, no error");
  const calls = []; globalThis.Capacitor = { isNativePlatform: () => true, Plugins: { Haptics: { notification: (a) => calls.push(["n", a.type]), impact: (a) => calls.push(["i", a.style]) } } };
  assert.equal(native(), true); haptic("good"); haptic("bad"); haptic("tap");
  assert.deepEqual(calls, [["n", "SUCCESS"], ["n", "ERROR"], ["i", "LIGHT"]]); delete globalThis.Capacitor;
  Object.defineProperty(globalThis, "navigator", { value: { vibrate: (p) => { calls.push(["v", p]); return true; } }, configurable: true });
  assert.equal(haptic("win"), true); assert.deepEqual(calls.at(-1), ["v", [15, 50, 15, 50, 40]]);
  globalThis.matchMedia = () => ({ matches: true }); assert.equal(haptic("tap"), false, "reduced motion means none"); reset();
});
test("sharing: the app's sheet, then the browser's, then says so; a cancelled share isn't an error", async () => {
  const seen = []; globalThis.Capacitor = { isNativePlatform: () => true, Plugins: { Share: { share: async (a) => seen.push(a.url) } } };
  assert.equal(await share({ title: "T", url: "https://getgradify.com" }), "shared"); assert.deepEqual(seen, ["https://getgradify.com"]); delete globalThis.Capacitor;
  Object.defineProperty(globalThis, "navigator", { value: { share: async () => { throw Object.assign(new Error("x"), { name: "AbortError" }); } }, configurable: true });
  assert.equal(await share({ text: "hi" }), "cancelled");
  Object.defineProperty(globalThis, "navigator", { value: {}, configurable: true }); assert.equal(await share({ text: "hi" }), "unsupported");
  assert.equal(typeof (await keepAwake()), "function", "no wake lock: a release that does nothing");
});
