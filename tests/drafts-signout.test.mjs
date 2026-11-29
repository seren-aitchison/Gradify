// Sign-out forgets drafts for good: clearDrafts() stops every autosave on the page, so the page-lifecycle events that
// follow (a reload fires pagehide) can't write the previous account's unsent notes back (kit/ui/forms.js).
import { test } from "node:test";
import assert from "node:assert/strict";

// just enough of a browser for autosave: storage, window and document events, and a form with one text field
const mem = new Map();
globalThis.localStorage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
const win = new EventTarget(), doc = new EventTarget();
globalThis.addEventListener = win.addEventListener.bind(win);
globalThis.removeEventListener = win.removeEventListener.bind(win);
doc.getElementById = () => ({}); doc.createElement = () => ({ setAttribute() {}, dataset: {} });
globalThis.document = doc;

test("after clearDrafts(), leaving or hiding the page doesn't bring a draft back", async () => {
  const { autosave, clearDrafts } = await import("../kit/ui/forms.js");
  const field = { name: "text", type: "textarea", value: "", dataset: {} };
  const form = Object.assign(new EventTarget(), { elements: [field], querySelector: () => null, querySelectorAll: () => [] });
  autosave(form, "notes:new");
  field.value = "My private lecture notes on the cardiac cycle";
  form.dispatchEvent(new Event("input"));
  win.dispatchEvent(new Event("pagehide"));
  assert.match(localStorage.getItem("gradify.drafts") || "", /cardiac cycle/, "a draft is kept while signed in");
  field.value = "More private notes";
  form.dispatchEvent(new Event("input"));
  clearDrafts();
  assert.equal(localStorage.getItem("gradify.drafts"), null);
  win.dispatchEvent(new Event("pagehide"));
  doc.dispatchEvent(new Event("visibilitychange"));
  assert.equal(localStorage.getItem("gradify.drafts"), null, "nothing writes the draft back");
});
