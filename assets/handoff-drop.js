// The tool on a "notes → flashcards" landing page ([data-handoff], scripts/seo/tools.mjs): choose or drop a file, or
// paste notes, and the app opens with them ready, with no account and no second upload (kit/data/handoff.js). The
// first result is never gated: an account is offered only when there's a pack worth saving.
import { putHandoff } from "/kit/data/handoff.js";

const ev = (name, p) => { try { globalThis.gradifyConsent?.event(name, p); } catch { /* analytics off */ } };

for (const form of document.querySelectorAll("[data-handoff]")) {
  const from = form.dataset.handoff, target = form.dataset.target || "/app.html#/new";
  const status = form.querySelector("[data-status]"), file = form.querySelector('input[type="file"]'), text = form.querySelector("textarea"), drop = form.querySelector(".hd-drop");
  const go = async (payload, how) => {
    if (status) status.textContent = "Opening Gradify with your notes…";
    ev("tool_use", { page_type: "landing", tool: from.slice(0, 40), how });
    await putHandoff({ ...payload, from });
    location.href = `${target}${target.includes("?") ? "&" : "?"}from=${encodeURIComponent(from)}`;
  };
  file?.addEventListener("change", () => { const f = file.files?.[0]; if (f) go({ file: f, title: f.name.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ") }, "file"); });
  drop?.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
  drop?.addEventListener("dragleave", () => drop.classList.remove("over"));
  drop?.addEventListener("drop", (e) => { e.preventDefault(); drop.classList.remove("over"); const f = e.dataTransfer?.files?.[0]; if (f) go({ file: f, title: f.name.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ") }, "drop"); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = text?.value.trim();
    if (!t) { if (status) status.textContent = "Choose a file, or paste your notes first."; text?.focus(); return; }
    go({ text: t }, "paste");
  });
  form.querySelector("[data-sample]")?.addEventListener("click", () => {
    if (form.dataset.sampleText) go({ text: form.dataset.sampleText, title: "Sample notes" }, "sample");
    else location.href = "/app.html#/new/sample";
  });
}
