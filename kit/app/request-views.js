// The Verifier Trust Signal, holder's side (packet P25; strategy minutes §14; kit/wallet/verifier.js):
//   #/request/<code>  someone asks for proof. The holder sees who is asking (verified when the request is signed with a
//                     key on the asker's own website; otherwise "not verified" and they must say they know who it's from),
//                     picks exactly what to share, and approves. That makes a Proof link (create_proof) and records the
//                     named share (approve_share, 20261222120000_career_and_verifier_trust.sql), which proof.html shows.
// The asker's side is the "Asking someone for their proof?" form on verify.html.
// Buttons are .pp-btn (44px, 15px, 12px corners). Events are consent-gated and never carry names, sites or fields' content.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { qrSvg } from "../wallet/qr.js";
import { proofSnapshot, PROOF_FIELDS } from "../wallet/evidence.js";
import { ISSUER } from "../wallet/vc.js";
import { decodeRequest, checkVerifier, approve } from "../wallet/verifier.js";
import { proofUrl } from "./cards-view.js";

const ev_ = (n, p) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const link = (label, href, primary = false) => `<a class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" href="${href}">${label}</a>`;
const fetchDid = async (url, did) => { const r = await fetch(did === ISSUER.id ? "/.well-known/did.json" : url); if (!r.ok) throw new Error("no key"); return r.json(); };

export async function renderRequest(view, c, code) {
  const req = decodeRequest(code || ""), chk = await checkVerifier(req, { fetchDid });
  const tone = chk.status === "verified" ? "good" : chk.canApprove ? "warn" : "bad";
  const asked = new Set(chk.fields.length ? chk.fields : ["assessed"]);
  view.innerHTML = `<section class="sup" aria-labelledby="rq-h">
    <header class="sup-head"><a class="sup-back" href="#/wallet" aria-label="Back to your wallet">${icon("x")}</a><span class="kicker">${icon("shield")}A request for your proof</span><p class="sup-sub">You choose what to share, with whom. You can switch it off at any time.</p></header>
    <h1 id="rq-h" class="sup-title">${esc(chk.head)}</h1>
    <div class="sup-note rq-${tone}">${esc(chk.line)}</div>
    ${chk.canApprove ? `<dl class="rq-who"><dt>Who</dt><dd>${esc(chk.name)}${chk.domain ? ` (${esc(chk.domain)})` : ""}</dd>${chk.purpose ? `<dt>What for</dt><dd>${esc(chk.purpose)}</dd>` : ""}</dl>
    <form class="panel glass sup-card" data-approve><h2 class="sup-h">What to share</h2>
      ${PROOF_FIELDS.map((f) => `<label class="sup-check"><input type="checkbox" name="f" value="${f.id}" ${asked.has(f.id) ? "checked" : ""}> <span><b>${esc(f.label)}</b> <span class="adm-meta">${esc(f.hint)}${asked.has(f.id) ? " · asked for" : ""}</span></span></label>`).join("")}
      ${chk.needsAck ? `<label class="sup-check"><input type="checkbox" name="ack" required> <span>I know who this is from.</span></label>` : ""}
      <div class="sup-row">${btn("Approve and make the link", 'type="submit"', true)}${link("Not now", "#/wallet")}</div>
      <div data-made aria-live="polite"></div></form>` : `<div class="sup-row">${link("Back to your wallet", "#/wallet", true)}</div>`}
  </section>`;
  ev_("verifier_request_open", { status: chk.status });
  const form = view.firstElementChild.querySelector("[data-approve]"); if (!form) return;
  const made = form.querySelector("[data-made]");
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(form), b = form.querySelector("button[type=submit]");
    let share; try { share = approve(chk, { fields: f.getAll("f"), ack: f.get("ack") === "on", request: req }); } catch (err) { made.innerHTML = `<p class="sup-sub">${esc(err.message)}</p>`; return; }
    if (!c.store?.db) { made.innerHTML = `<p class="sup-sub">Sign in to share proof. Your record stays on this device until you do.</p>`; return; }
    b.disabled = true;
    try {
      const snapshot = proofSnapshot({ ev: c.x.ev, reviews: c.reviews || [], attempts: c.attempts || [], names: c.names || {}, subject: c.x.learner.welcome?.focus || null }, share.fields);
      const { data, error } = await c.store.db.rpc("create_proof", { p_title: `For ${share.name}`.slice(0, 120), p_fields: share.fields, p_snapshot: snapshot, p_days: 30 });
      if (error || !data?.ok) throw new Error(data?.reason === "too many" ? "You have 20 live links. Switch one off first." : "The link couldn't be made just now. Try again in a moment.");
      const s = await c.store.db.rpc("approve_share", { p_kind: "proof", p_ref: data.token, p_name: share.name, p_domain: share.domain, p_purpose: share.purpose, p_request: share.request });
      if (s.error || !s.data?.ok) { await c.store.db.rpc("revoke_proof", { p_token: data.token }); throw new Error("Sharing with a named verifier needs Gradify's next update. Nothing was shared."); }
      const url = proofUrl(data.token);
      made.innerHTML = `<div class="w-qr">${qrSvg(url, { label: "QR code for the link", size: 168 })}<div><p>Send this link to ${esc(share.name)}. Their page shows they're who you shared it with, and when you approved it.</p><div class="pp-actions">${btn("Copy link", "data-copy", true)}</div></div></div>`;
      made.querySelector("[data-copy]").addEventListener("click", async (ev) => { try { await navigator.clipboard.writeText(url); ev.target.textContent = "Copied"; } catch { c.toast(esc(url)); } });
      haptic("saved"); ev_("verifier_approved", { verified: share.verified, fields: share.fields.length });
    } catch (err) { made.innerHTML = `<p class="sup-sub">${esc(err.message)}</p>`; b.disabled = false; }
  });
}
