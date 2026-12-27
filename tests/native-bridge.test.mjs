// The app/web bridge (kit/native/bridge.js): uses the phone's plugins when present, the web's own features otherwise, never throws.
import { test } from "node:test";
import assert from "node:assert/strict";
import { haptic, share, native, keepAwake, localPath, saveDownload, trackBlobs } from "../kit/native/bridge.js";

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

test("a link to getgradify.com is the same page inside the app; other sites are left alone", () => {
  assert.equal(localPath("https://getgradify.com/subjects/"), "/subjects/index.html"); assert.equal(localPath("https://www.getgradify.com/app.html#/today"), "/app.html#/today");
  assert.equal(localPath("https://getgradify.com"), "/"); assert.equal(localPath("https://getgradify.com.evil.example/x"), null);
  assert.equal(localPath("https://example.com/getgradify.com"), null); assert.equal(localPath(""), null); assert.equal(localPath(undefined), null);
});
test("a download (an <a download> with a blob) goes to the share sheet in the app; if sharing isn't possible the browser is let try", async () => {
  const shared = []; globalThis.Capacitor = { isNativePlatform: () => true, Plugins: {} };
  trackBlobs(); const href = URL.createObjectURL(new Blob(["hello"], { type: "text/plain" }));
  Object.defineProperty(globalThis, "navigator", { value: { canShare: () => true, share: async (a) => { shared.push([a.files[0].name, a.files[0].type, a.files[0].size]); } }, configurable: true });
  const a = { href, getAttribute: (n) => (n === "download" ? "gradify-data.json" : null) };
  assert.equal(await saveDownload(a), true); assert.deepEqual(shared, [["gradify-data.json", "text/plain", 5]]);
  Object.defineProperty(globalThis, "navigator", { value: {}, configurable: true }); assert.equal(await saveDownload(a), false, "nothing to share with: the browser's own save is tried");
  assert.equal(await saveDownload({ href: "blob:unknown", getAttribute: () => "x" }), false, "a blob it never saw: the browser is let try, no error");
  Object.defineProperty(globalThis, "navigator", { value: { canShare: () => true, share: async (a) => { shared.push(a.files[0].name); } }, configurable: true });
  assert.equal(await saveDownload({ href: "data:text/csv;base64,YSxiCg==", getAttribute: () => "t.csv" }), true); assert.equal(shared.at(-1), "t.csv"); reset();
});

test("printHtml: a new window on the website; a full-screen Share or save page in the app", async () => {
  const { printHtml } = await import("../kit/native/bridge.js");
  const wrote = []; globalThis.open = () => ({ document: { write: (h) => wrote.push(h), close() {} }, print() { wrote.push("PRINT"); } });
  delete globalThis.Capacitor;
  assert.equal(printHtml("<p>Hello</p>", { title: "T" }), true); assert.match(wrote[0], /<p>Hello<\/p>/); assert.equal(wrote[1], "PRINT");
  globalThis.Capacitor = { isNativePlatform: () => true };
  const made = []; const el = (tag) => { const e = { tag, children: [], className: "", attrs: {}, listeners: {}, setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(t, f) { this.listeners[t] = f; }, append(...c) { this.children.push(...c); }, remove() {}, }; made.push(e); return e; };
  const doc = { querySelector: () => null, createElement: el, body: el("body") };
  assert.equal(printHtml("<p>Poster</p>", { title: "Join Biology", doc }), true);
  assert.ok(made.some((e) => e.className === "pv-share")); assert.ok(made.some((e) => e.className === "pv-frame" && /Poster/.test(e.srcdoc)));
  delete globalThis.Capacitor; delete globalThis.open;
});
