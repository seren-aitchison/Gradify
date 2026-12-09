// Practical skills (roadmap P60; strategy minutes §15, the Local Skills Exchange): proof by demonstrated competence.
//   #/skills                 your practical skills: write a checklist, choose how it'll be shown, ask someone to check
//   #/skills/check/<token>   for the checker: the skill, the checklist and the learner's link; confirm each item by name
// Gradify verifies the skill, never the person or an event: no listings, no search, no meet-ups, no matching (R15).
// The learner's video or file stays in their own storage; Gradify keeps the link and, if they pick the file, its
// SHA-256 fingerprint. A skill a named checker confirmed item by item is graded "Verified by project"
// (kit/wallet/skill.js); never "assessment". Behind FLAGS.skillChecks (kit/data/features.js), which starts off.
// Buttons are .pp-btn (44px, 15px, 12px corners). Events are consent-gated and carry no names, titles or links.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { qrSvg } from "../wallet/qr.js";
import { FLAGS } from "../data/features.js";
import { assessedSummary, credentialReady } from "../wallet/grade.js";
import { ROUTES, ROLES, ITEMS, newSkill, skillGrade, skillState, checkedLine, fingerprint, teachSuggestion } from "../wallet/skill.js";
import { gradeChip } from "./record-views.js";

const ev_ = (n, p = {}) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button type="button" class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const head = (title, sub, back = "#/wallet") => `<header class="sup-head"><a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("badge")}${esc(title)}</span>${sub ? `<p class="sup-sub">${esc(sub)}</p>` : ""}</header>`;
const blocked = (view, title, line) => { view.innerHTML = `<section class="sup">${head(title, "")}<h1 class="sup-title">${esc(line)}</h1></section>`; };
const NOT_NOW = "gradify.teach.notnow";
const notNow = () => { try { return JSON.parse(localStorage.getItem(NOT_NOW)) || []; } catch { return []; } };
const REASONS = { title: "Give the skill a name of at least 3 characters.", items: `Write ${ITEMS.min} to ${ITEMS.max} items, one per line.`, route: "Choose how it'll be shown.",
  link: "Paste a link the checker can open (it starts with https://).", "too many": "You've 20 checks waiting. Remove one first.", "signed out": "Sign in first.",
  expired: "This link has expired or was already used. Ask for a new one.", done: "This skill has already been checked.", own: "You can't check your own skill. Ask someone else to open the link.",
  name: "Add your name, as the learner should see it.", role: "Choose whether you're a peer or an assessor." };
const say = (r) => REASONS[r?.reason] || "That didn't work just now. Try again in a moment.";
const checkLink = (token) => new URL(`/app.html#/skills/check/${encodeURIComponent(token)}`, location.origin).href;
const rpc = async (store, name, args = {}) => { const { data, error } = await store.db.rpc(name, args); if (error) throw error; return data; };

function gate(view, c, title) {
  if (!FLAGS.skillChecks) { blocked(view, title, "Practical-skill checks aren't switched on yet."); return false; }
  if (c.store.mode !== "cloud") { blocked(view, title, "Checks need an account, so the person checking can confirm under their own name."); return false; }
  return true;
}

// ---------- #/skills ----------
export async function renderSkills(view, c) {
  if (!gate(view, c, "Practical skills")) return;
  let skills = [];
  try { skills = await rpc(c.store, "skill_checks_mine"); } catch { blocked(view, "Practical skills", "Practical skills are being switched on. Try again in a few minutes."); return; }
  const subjects = assessedSummary(c.attempts || [], { names: c.names || {} }).subjects;
  const tutoring = await c.store.db.from("community_profiles").select("is_tutor").maybeSingle().then((r) => Boolean(r.data?.is_tutor), () => false);
  const tip = teachSuggestion({ skills, subjects, ready: credentialReady, dismissed: notNow(), tutoring });
  const row = (s) => {
    const st = skillState(s), g = skillGrade(s);
    return `<li class="q-item" data-id="${esc(s.id)}"><div class="q-main"><strong>${esc(s.title)}</strong>
      <span class="adm-meta">${esc(ROUTES[s.route]?.label || "")} · ${s.items.length} items${s.hash ? " · file fingerprint kept" : ""}</span>
      ${st === "checked" ? `<span class="adm-meta">${esc(checkedLine(s))}</span>` : st === "not_yet" ? `<span class="adm-meta">${esc(s.check.name)} confirmed ${s.check.confirmed.filter(Boolean).length} of ${s.items.length} items. Practise the rest and ask again when you're ready.</span>` : st === "waiting" ? `<span class="adm-meta">Waiting for your checker. The link works until ${new Date(s.expires_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}.</span>` : ""}
      <span class="q-grades">${gradeChip(g)}</span>
      ${s.token ? `<details class="sup-more"><summary>Show the checker's link</summary><div class="w-qr">${qrSvg(checkLink(s.token), { label: "QR code for the person checking this skill", size: 152 })}<div>${btn("Copy link", `data-copy="${esc(s.token)}"`, true)}</div></div></details>` : ""}</div>
      ${btn("Remove", `data-remove="${esc(s.id)}" aria-label="Remove ${esc(s.title)}"`)}</li>`;
  };
  view.innerHTML = `<section class="sup" aria-labelledby="sk-h">
    ${head("Practical skills", "For things you prove by doing them. You write what a competent person can do; someone else checks each item and confirms it under their own name.")}
    <h1 id="sk-h" class="sup-title">${skills.length ? `${skills.filter((s) => skillGrade(s) === "project").length} of ${skills.length} checked.` : "Show a skill by doing it."}</h1>
    ${tip ? `<p class="sup-note" data-tip="${esc(tip.key)}">${esc(tip.line)} <a href="${tip.href}">Tutors</a> ${btn("Not now", "data-notnow")}</p>` : ""}
    ${skills.length ? `<ul class="adm-list">${skills.map(row).join("")}</ul>` : ""}
    <form class="panel glass sup-card" data-skill>
      <h2 class="sup-h">Add a skill</h2>
      <div class="adm-preview">
        <label>The skill<input class="input" name="title" maxlength="80" required placeholder="e.g. Changing a bike inner tube"></label>
        <label>What a competent person can do, one per line (${ITEMS.min} to ${ITEMS.max})<textarea class="input" name="items" rows="5" required placeholder="Takes the wheel off safely&#10;Finds the puncture&#10;Fits the new tube without pinching it&#10;Inflates it to the pressure on the tyre"></textarea></label>
        <fieldset class="sup-choice"><legend>How it'll be shown</legend>${Object.entries(ROUTES).map(([k, r], i) => `<label class="sup-check"><input type="radio" name="route" value="${k}" ${i === 0 ? "checked" : ""}>${esc(r.label)}<span class="adm-meta">${esc(r.hint)}</span></label>`).join("")}</fieldset>
        <label data-linkrow>Link to it<input class="input" name="link" type="url" maxlength="500" placeholder="https://"></label>
        <label data-linkrow>The file itself (optional: Gradify keeps only its fingerprint, so the checker can tell it's the same file)<input class="input" name="file" type="file"></label>
        <p class="sup-sub">Gradify checks the skill, not the person, and doesn't arrange meet-ups. If you meet someone to be checked, you choose where and who.</p>
        <div class="sup-row">${btn("Ask someone to check it", 'type="submit"', true)}</div>
        <p class="sup-toast" role="status" aria-live="polite"></p>
      </div>
    </form>
  </section>`;
  const root = view.firstElementChild, form = root.querySelector("[data-skill]"), toast = form.querySelector(".sup-toast");
  const showLink = () => { const r = form.querySelector("[name=route]:checked")?.value; form.querySelectorAll("[data-linkrow]").forEach((l) => { l.hidden = !ROUTES[r]?.needsLink; }); };
  form.addEventListener("change", (e) => { if (e.target.name === "route") showLink(); });
  showLink();
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(form), b = form.querySelector("[type=submit]");
    const file = f.get("file"), hash = file && file.size ? await fingerprint(await file.arrayBuffer()).catch(() => null) : null;
    const n = newSkill({ title: f.get("title"), items: f.get("items"), route: f.get("route"), link: f.get("link"), hash });
    if (!n.ok) { toast.textContent = say(n); return; }
    b.disabled = true;
    const s = n.skill, r = await rpc(c.store, "skill_check_ask", { p_title: s.title, p_items: s.items, p_route: s.route, p_link: s.link, p_hash: s.hash }).catch(() => null);
    b.disabled = false;
    if (!r?.ok) { toast.textContent = say(r); return; }
    haptic("saved"); ev_("skill_check_asked", { route: s.route, items: s.items.length, fingerprint: Boolean(s.hash) }); c.rerender();
  });
  root.addEventListener("click", async (e) => {
    const cp = e.target.closest("[data-copy]"), rm = e.target.closest("[data-remove]"), nn = e.target.closest("[data-notnow]");
    if (cp) { try { await navigator.clipboard.writeText(checkLink(cp.dataset.copy)); cp.textContent = "Copied"; haptic("correct"); } catch { c.toast(esc(checkLink(cp.dataset.copy))); } }
    if (rm) { rm.disabled = true; await rpc(c.store, "skill_check_remove", { p_id: rm.dataset.remove }).catch(() => null); c.rerender(); }
    if (nn) { const k = nn.closest("[data-tip]").dataset.tip; try { localStorage.setItem(NOT_NOW, JSON.stringify([...notNow(), k].slice(-50))); } catch { /* fine */ } nn.closest("[data-tip]").remove(); ev_("teach_suggestion_dismissed", {}); }
  });
}

// ---------- #/skills/check/<token> ----------
export async function renderSkillCheck(view, c, token) {
  if (!gate(view, c, "Check a skill")) return;
  const t = decodeURIComponent(token || ""), v = t ? await rpc(c.store, "skill_check_view", { p_token: t }).catch(() => null) : { ok: false, reason: "expired" };
  if (!v?.ok || v.mine) { blocked(view, "Check a skill", v?.mine ? REASONS.own : say(v)); return; }
  view.innerHTML = `<section class="sup" aria-labelledby="skc-h">
    ${head("Check a skill", "You're confirming what you saw, item by item, under your own name. The learner sees your name and whether you're a peer or an assessor, nothing else about you.", "#/today")}
    <h1 id="skc-h" class="sup-title">${esc(v.title)}</h1>
    ${v.link ? `<p class="sup-sub">${esc(ROUTES[v.route]?.label || "")}: <a href="${esc(v.link)}" target="_blank" rel="noopener noreferrer">open it</a>${v.hash ? `. If they sent you the file, its SHA-256 fingerprint should be <code class="sk-hash">${esc(v.hash)}</code>` : ""}.</p>` : `<p class="sup-sub">Watch them do it, then tick only what you saw done well.</p>`}
    <form class="panel glass sup-card" data-check>
      <fieldset class="sup-choice"><legend>Tick each item you saw done competently</legend>${v.items.map((it, i) => `<label class="sup-check"><input type="checkbox" data-item="${i}">${esc(it)}</label>`).join("")}</fieldset>
      <label>Your name<input class="input" name="name" maxlength="60" required autocomplete="name"></label>
      <fieldset class="sup-choice"><legend>You're checking as</legend>${Object.entries(ROLES).map(([k, l]) => `<label class="sup-check"><input type="radio" name="role" value="${k}" required>${esc(l)}</label>`).join("")}</fieldset>
      <p class="sup-sub">An item you leave unticked tells them what to practise. They can ask again later.</p>
      <div class="sup-row">${btn("Confirm my check", 'type="submit"', true)}</div>
      <p class="sup-toast" role="status" aria-live="polite"></p>
    </form>
  </section>`;
  const form = view.firstElementChild.querySelector("[data-check]"), toast = form.querySelector(".sup-toast");
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = new FormData(form), b = form.querySelector("[type=submit]");
    const confirmed = [...form.querySelectorAll("[data-item]")].map((x) => x.checked);
    b.disabled = true;
    const r = await rpc(c.store, "skill_check_confirm", { p_token: t, p_name: String(f.get("name") || ""), p_role: String(f.get("role") || ""), p_confirmed: confirmed }).catch(() => null);
    if (!r?.ok) { toast.textContent = say(r); b.disabled = false; return; }
    haptic("success"); ev_("skill_check_confirmed", { all: Boolean(r.all), items: confirmed.length });
    form.outerHTML = `<p class="sup-note">${r.all ? "Done. They'll see your check next time they open Gradify." : "Done. They'll see which items to practise."} Thank you for checking.</p>`;
  });
}
