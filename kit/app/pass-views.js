// Offline pass (#/pass): show a Gradify pass as a QR code, and check someone else's, with no internet (kit/wallet/pass.js).
// Gradify can't issue passes yet: that needs its signing key (docs/RELEASE.md). Until the key exists, a pass can be kept and
// shown here, and checking says plainly that this phone has no key to check it with.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { qrSvg } from "../wallet/qr.js";
import { readJson, writeJson } from "../ui/store.js";
import { verifyPass, fitsQr, REASONS, PASS_KEYS } from "../wallet/pass.js";

const KEY = "gradify.pass";
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs) ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const STYLE = `<style>.ps .field{display:grid;gap:6px;margin:10px 0}.ps textarea{min-height:90px;padding:12px 14px;border-radius:12px;border:1px solid var(--line-strong);background:var(--inset,transparent);color:var(--fg);font:14px/1.4 ui-monospace,monospace;width:100%;box-sizing:border-box}.ps .ps-qr{width:min(280px,100%);margin:10px auto}.ps .ps-ok{color:#138a55;font-weight:800}.ps .ps-no{color:#c0392b;font-weight:800}.ps .ps-ticket{margin-top:14px;padding:20px;border-radius:22px;border:2px solid #19a35f;background:linear-gradient(160deg,rgba(25,163,95,.14),transparent)}.ps .ps-ticket.bad{border-color:#c0392b;background:linear-gradient(160deg,rgba(192,57,43,.12),transparent)}.ps .ps-ticket h4{margin:6px 0;font:800 22px var(--sans)}.ps .ps-score{font:800 44px var(--sans);letter-spacing:-.03em;margin:4px 0}.ps .ps-meta{display:grid;gap:4px;color:var(--mute);font-size:14px}.ps .ps-badge{width:46px;height:46px;border-radius:50%;display:grid;place-content:center;font-size:24px;color:#fff;background:#19a35f}.ps .bad .ps-badge{background:#c0392b}</style>`;

export async function renderPass(view) {
  const mine = readJson(KEY, "") || "";
  view.innerHTML = `${STYLE}<section class="sup ps" aria-labelledby="ps-h"><header class="sup-head"><a class="sup-back" href="#/wallet" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("shield")}Offline pass</span><h1 id="ps-h">Show or check a pass</h1><p class="sub">A pass is a short line of checked evidence, signed by Gradify, that works as a QR code. Anyone can check it with no internet and no account. It says only what is written on it.</p></header>
    <div class="panel glass"><h3>Your pass</h3>${mine ? `<div class="ps-qr" aria-hidden="true">${fitsQr(mine) ? qrSvg(mine, { label: "Your Gradify pass", size: 280 }) : ""}</div><p class="sub">Whoever scans this sees your claim and score, so show it on purpose.</p><p>${btn("Remove it from this phone", 'id="ps-del"')}</p>`
      : `<p class="sub">You haven't added a pass yet. Gradify can't issue passes until its signing key is set up. When it can, paste the code here to keep it on this phone and show it offline.</p><label class="field"><span>Pass code</span><textarea id="ps-mine" spellcheck="false" autocomplete="off"></textarea></label><p>${btn("Keep this pass", 'id="ps-keep"', true)}</p>`}</div>
    <div class="panel glass"><h3>Check someone's pass</h3><label class="field"><span>Pass code (paste it, or scan the QR code with your camera app and paste the text)</span><textarea id="ps-in" spellcheck="false" autocomplete="off"></textarea></label><p>${btn("Check it", 'id="ps-check"', true)}</p><div id="ps-out" aria-live="polite"></div>
      ${Object.keys(PASS_KEYS).length ? "" : `<p class="sub">This phone has no Gradify key yet, so passes can't be verified here until the key is added.</p>`}</div></section>`;
  const $ = (q) => view.querySelector(q);
  $("#ps-keep")?.addEventListener("click", async () => { const t = $("#ps-mine").value.trim(); if (!t) return; if (!fitsQr(t)) { $("#ps-mine").setCustomValidity("That code is too long to be a Gradify pass."); $("#ps-mine").reportValidity(); $("#ps-mine").addEventListener("input", () => $("#ps-mine").setCustomValidity(""), { once: true }); return; } writeJson(KEY, t); renderPass(view); });
  $("#ps-del")?.addEventListener("click", () => { writeJson(KEY, ""); renderPass(view); });
  $("#ps-check").addEventListener("click", async () => {
    const r = await verifyPass($("#ps-in").value), out = $("#ps-out");
    out.innerHTML = r.ok
      ? `<div class="ps-ticket"><div class="ps-badge" aria-hidden="true">✓</div><p class="ps-ok" style="margin:8px 0 0">Genuine Gradify pass</p><h4>${esc(r.fields.claim)}</h4><p class="ps-score">${r.fields.score}%</p><div class="ps-meta"><span>Across ${r.fields.answers} answers</span>${r.fields.holder ? `<span>Holder: ${esc(r.fields.holder)} (ask: is that you?)</span>` : ""}<span>Valid until ${new Date(r.fields.expires).toLocaleDateString("en-GB")}</span></div></div>`
      : `<div class="ps-ticket bad"><div class="ps-badge" aria-hidden="true">✕</div><p class="ps-no" style="margin:8px 0 0">Not verified</p><p>${esc(REASONS[r.reason] || REASONS.format)}</p>${r.fields ? `<p class="sub">It claims: ${esc(r.fields.claim)}. That claim is not checked.</p>` : ""}</div>`;
  });
}
