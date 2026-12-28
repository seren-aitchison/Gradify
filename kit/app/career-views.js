// The Career card on screen (strategy minutes §10, §14, §32 Phase 4; docs/STRATEGY-BUILD-PLAN.md Phase 6): #/career.
//   the one next step     the Transition Engine's "one next step" for this card, never a list (kit/cards/career/index.js)
//   practise              "tell me about a time you…" prompts built from the learner's own wallet evidence, a 60-second
//                         timer, and answers kept on their own record. Works without AI.
//   Interview Mirror      adaptive questions and feedback from Gradify AI, from only the evidence the learner ticks.
//                         Behind the Gradify AI switch: while it's off the server says so and this says so.
//   Roles that publish    Reverse Verification (only with EMPLOYER_FLOW_LIVE): see which of your evidence matches a role,
//                         the shortest path to what's missing, and share only what you tick. And "For employers".
// The whole card is behind CAREER_LIVE (kit/cards/career/flags.js). Buttons are .pp-btn. Events are consent-gated.
// Nothing is shared and nothing is sent to AI unless the learner ticks it; nothing here ranks or compares anyone.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { CAREER_LIVE, EMPLOYER_FLOW_LIVE } from "../cards/career/flags.js";
import { careerEvidence, promptsFor, draftFor, answerStats, saveStory, removeStory, SECONDS } from "../cards/career/articulate.js";
import { nextStep, ONE_SENTENCE } from "../cards/career/index.js";
import { mirrorEvidence, askBody, feedbackBody, canAsk, unavailable } from "../cards/career/mirror.js";
import { validateProfile, matchProfile, pathLine, shortestPath, shareItems, shareKey, canShare, consentLine } from "../cards/career/employer.js";
import { gradeChip } from "./record-views.js";

const ev_ = (n, p) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const uuid = () => (globalThis.crypto?.randomUUID?.() || "00000000-0000-4000-8000-000000000000");
const proofUrl = (token) => new URL(`/proof.html#t=${encodeURIComponent(token)}`, location.origin).href;
const head = (title, sub) => `<header class="sup-head"><a class="sup-back" href="#/cards" aria-label="Back to your cards">${icon("x")}</a><span class="kicker">${icon("briefcase")}${esc(title)}</span>${sub ? `<p class="sup-sub">${esc(sub)}</p>` : ""}</header>`;

/** What the card face needs, from what the spine already loads (no network): the evidence and the practised answers. */
export function careerContext(x) {
  const items = careerEvidence({ ev: x.ev || [], quals: x.learner?.quals || [] }), stories = x.learner?.career?.stories || [];
  return { deadline: x.deadline || null, items, stories, prompts: promptsFor(items, stories) };
}

export async function renderCareer(view, c) {
  const x = c.x;
  if (!CAREER_LIVE) {
    view.innerHTML = `<section class="sup" aria-labelledby="car-h">${head("Career")}<h1 id="car-h" class="sup-title">Career isn't open yet.</h1><p class="sup-sub">${esc(ONE_SENTENCE)} Your wallet keeps everything meanwhile.</p><div class="sup-row"><a class="btn btn-primary pp-btn" href="#/cards">Back to your cards</a></div></section>`;
    return;
  }
  const quals = x.learner.quals || [], career = x.learner.career || {}, stories = career.stories || [];
  const items = careerEvidence({ ev: x.ev || [], attempts: c.attempts || [], reviews: c.reviews || [], quals, names: c.names || {} });
  const prompts = promptsFor(items, stories), byId = new Map(items.map((i) => [i.id, i]));
  const profiles = EMPLOYER_FLOW_LIVE && c.store.mode === "cloud" ? await c.store.db.rpc("published_profiles").then((r) => (Array.isArray(r.data) ? r.data : []), () => []) : [];
  const matches = profiles.map((p) => ({ p, m: matchProfile(p, items) }));
  const gapRole = matches.map(({ p, m }) => ({ role: p.role, path: shortestPath(m) })).find((g) => g.path) || null;
  const step = nextStep({ deadline: x.deadline, items, stories, prompts, roleGap: gapRole });
  const save = (patch) => { c.x.learner = { ...c.x.learner, career: { ...(c.x.learner.career || {}), ...patch } }; return c.saveLearner({ career: c.x.learner.career, cards: { ...(x.learner.cards || {}), lastUsed: { ...(x.learner.cards?.lastUsed || {}), career: Date.now() } } }); };

  const promptHtml = (p) => {
    const d = draftFor(p);
    return `<details class="car-prompt" data-prompt="${esc(p.id)}"><summary><span>${esc(p.question)}</span></summary>
      <div class="car-body"><p>${gradeChip(p.grade)}</p><p class="sup-sub">${esc(d.note)}</p>
        <ol class="car-parts">${d.parts.map((pt) => `<li><b>${esc(pt.label)}</b> <span class="sup-sub">${esc(pt.hint)}</span>${pt.fact ? `<br><span class="small">${esc(pt.fact)}</span>` : ""}</li>`).join("")}</ol>
        <label class="sr-only" for="a-${esc(p.id)}">Your answer</label><textarea class="input" id="a-${esc(p.id)}" rows="6" maxlength="4000" placeholder="Say it out loud, then type what you said. Or just type it."></textarea>
        <p class="small muted car-stats" aria-live="polite"></p>
        <div class="sup-row">${btn(`${icon("clock")}<span>Start ${SECONDS} seconds</span>`, "data-timer")}${btn("Keep this answer", `data-keep="${esc(p.id)}"`, true)}<span class="car-clock" aria-live="off"></span></div></div></details>`;
  };
  const evidencePicks = (name) => items.length ? `<fieldset class="ch-picks"><legend class="sup-sub">Choose what the Mirror may see. Nothing is sent unless you tick it.</legend>${items.slice(0, 12).map((i) => `<label class="sup-check"><input type="checkbox" name="${name}" value="${esc(i.id)}"> <span>${esc(i.title || i.kind)}: ${esc(i.line)}</span></label>`).join("")}</fieldset>` : "";

  const roleHtml = ({ p, m }) => `<article class="panel glass sup-card" data-role="${esc(p.id)}"><h3 class="sup-h">${esc(p.role)} · ${esc(p.employer)}</h3>
      <p class="small">${icon("check")}${esc(p.employer)} is a verified employer on Gradify.</p>
      ${p.summary ? `<p class="sup-sub">${esc(p.summary)}</p>` : ""}
      <p class="sup-note">${esc(pathLine(m))}</p>
      <form data-share><ul class="adm-list">${m.skills.map((s) => `<li class="q-item"><div class="q-main"><strong>${esc(s.skill.label)}</strong> <span class="adm-meta">${s.skill.need === "must" ? "Needed" : "Helps"}${s.skill.proof === "assessed" ? " · asks for marked answers" : ""} · ${{ met: "You have it", self_only: "Self-reported only", gap: "Not in your record yet" }[s.status]}</span>
        ${s.items.map((i) => `<label class="sup-check"><input type="checkbox" name="pick" value="${esc(shareKey(s.skill.label, i.id))}"> <span>${esc(i.line)} ${gradeChip(i.grade)}</span></label>`).join("")}</div></li>`).join("")}</ul>
        <p class="sup-sub">Nothing is shared until you tick it and press the button. They see only what's ticked.</p>
        <div class="sup-row"><label>Link lasts <select class="input" name="days"><option value="7">7 days</option><option value="30" selected>30 days</option><option value="90">90 days</option></select></label>${btn("Share what I ticked", 'type="submit"', true)}</div>
        <div class="car-made" aria-live="polite"></div></form></article>`;

  view.innerHTML = `<section class="sup career" aria-labelledby="car-h">
    ${head("Career", ONE_SENTENCE)}
    <h1 id="car-h" class="sup-title">${esc(step.action)}</h1>
    ${step.why ? `<p class="sup-sub">${esc(step.why)}</p>` : ""}
    <div class="sup-row"><a class="btn btn-primary pp-btn" href="${esc(step.href)}">${esc(step.cta)}</a></div>
    <div class="panel glass sup-card" id="practise"><h2 class="sup-h">${icon("mic")}Tell me about a time you…</h2>
      <p class="sup-sub">Each question comes from something in your own record, so what you say is something you can back up. Answer in ${SECONDS} seconds.</p>
      ${prompts.length ? prompts.slice(0, 6).map(promptHtml).join("") : `<p class="sup-note">Nothing in your record to draw on yet. Make a pack, answer some course questions or add a qualification, and the questions appear.</p>`}
    </div>
    ${stories.length ? `<div class="panel glass sup-card"><h2 class="sup-h">Your answers</h2><ul class="adm-list">${stories.slice(0, 8).map((s) => `<li class="q-item"><div class="q-main"><strong>${esc(s.question)}</strong><span class="adm-meta">${new Date(s.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}${s.seconds ? ` · ${s.seconds} seconds` : ""}${byId.get(s.evidenceId) ? ` · ${esc(byId.get(s.evidenceId).title || "")}` : ""}</span><span>${esc(s.text)}</span></div>${btn("Remove", `data-drop="${esc(s.id)}"`)}</li>`).join("")}</ul></div>` : ""}
    <div class="panel glass sup-card" id="mirror"><h2 class="sup-h">${icon("sparkles")}Interview Mirror</h2>
      <p class="sup-sub">Practice, not selection: nobody else sees any of this. Gradify AI asks questions from the evidence you choose and gives feedback on how you put your answer. It needs Gradify AI to be switched on.</p>
      ${items.length ? `<form data-mirror>${evidencePicks("m")}<label>Role you're practising for (optional)<input class="input" name="role" maxlength="80" placeholder="e.g. Junior analyst"></label>
        <div class="sup-row">${btn("Ask me a question", 'type="submit"', true)}</div></form>` : `<p class="sup-note">Add some evidence first: a pack, marked answers or a qualification.</p>`}
      <div class="car-ask" aria-live="polite"></div></div>
    ${EMPLOYER_FLOW_LIVE ? `<div id="roles"><h2 class="sup-h">${icon("briefcase")}Roles that publish what they look for</h2>
      ${matches.length ? matches.map(roleHtml).join("") : `<p class="sup-sub">No verified employer has published a role yet. When one does, you'll see which of your evidence matches and the shortest path to the rest. ${c.store.mode === "cloud" ? "" : "Sign in to see them."}</p>`}
      <details class="sup-more panel glass sup-card" data-employer><summary>For employers: publish the skills a role needs</summary>${employerHtml()}</details></div>` : ""}
  </section>`;
  const root = view.firstElementChild, $ = (s) => root.querySelector(s);
  // the card's three screens (the bottom bar): Next step, Practise, Mirror. Hidden rather than removed, so everything stays wired
  { const sc = new URLSearchParams(location.hash.split("?")[1] || "").get("s") || "", pn = [...root.querySelectorAll(":scope > .panel")], mirror = root.querySelector("#mirror"), prac = pn.filter((el) => el !== mirror), step1 = [...root.querySelectorAll(":scope > h1, :scope > .sup-sub, :scope > .sup-row")];
    const show = (list, on) => list.forEach((el) => { el.hidden = !on; });
    show(step1, !sc); show(prac, sc === "practise"); show(mirror ? [mirror] : [], sc === "mirror"); if (!sc) show(prac, false); }

  // practise
  root.addEventListener("input", (e) => { const ta = e.target.closest("textarea"); if (!ta) return; const st = answerStats(ta.value); ta.closest(".car-body").querySelector(".car-stats").textContent = st.words ? `${st.words} ${st.words === 1 ? "word" : "words"}${st.hasNumber ? "" : ". No numbers yet: a figure from your record makes it concrete."}` : ""; });
  const timers = new WeakMap();
  root.addEventListener("click", async (e) => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.matches("[data-timer]")) {
      const body = t.closest(".car-body"), clock = body.querySelector(".car-clock"), run = timers.get(body);
      if (run) { clearInterval(run.id); timers.delete(body); body.dataset.seconds = String(Math.round((Date.now() - run.t0) / 1000)); clock.textContent = `${body.dataset.seconds} seconds`; t.querySelector("span").textContent = `Start ${SECONDS} seconds`; return; }
      const t0 = Date.now(); haptic("start"); t.querySelector("span").textContent = "Stop";
      const id = setInterval(() => { const s = Math.round((Date.now() - t0) / 1000); clock.textContent = s <= SECONDS ? `${SECONDS - s} left` : `${s - SECONDS} over`; }, 500);
      timers.set(body, { id, t0 });
    }
    if (t.matches("[data-keep]")) {
      const det = t.closest("[data-prompt]"), p = prompts.find((q) => q.id === t.dataset.keep), text = det.querySelector("textarea").value;
      if (!p || !text.trim()) return det.querySelector("textarea").focus();
      await save({ stories: saveStory(c.x.learner.career?.stories || [], { evidenceId: p.evidenceId, question: p.question, text, seconds: Number(det.querySelector(".car-body").dataset.seconds) || null }) });
      haptic("saved"); ev_("career_answer_kept", { kind: p.kind, grade: p.grade }); c.rerender();
    }
    if (t.matches("[data-drop]")) { await save({ stories: removeStory(c.x.learner.career?.stories || [], t.dataset.drop) }); c.rerender(); }
  });

  // the Interview Mirror (Gradify AI)
  const mirror = $("[data-mirror]"), box = $(".car-ask");
  if (mirror) {
    let convo = uuid(), asked = [], current = null;
    const ask = async () => {
      const f = new FormData(mirror), evidence = mirrorEvidence(items, f.getAll("m")), role = String(f.get("role") || "");
      if (!canAsk(evidence)) { box.innerHTML = `<p class="small">Tick at least one piece of evidence the Mirror may use.</p>`; return; }
      box.innerHTML = `<p class="small">Asking…</p>`;
      try {
        const { callFunction } = await import("../data/functions.js");
        const r = await callFunction(c.store, "course-tutor", askBody({ evidence, role, asked, conversationId: convo }), { fallback: "The Interview Mirror couldn't answer just now." });
        current = { question: r.question, evidence, role }; asked.push(r.question); ev_("mirror_question", {});
        box.innerHTML = `<p class="big"><b>${esc(r.question)}</b></p>${r.why ? `<p class="small muted">${esc(r.why)}</p>` : ""}
          <label class="sr-only" for="m-ans">Your answer</label><textarea class="input" id="m-ans" rows="6" maxlength="4000" placeholder="Type your answer"></textarea>
          <div class="sup-row">${btn("Get feedback", "data-fb", true)}${btn("Another question", "data-next")}</div><div class="car-fb" aria-live="polite"></div>`;
      } catch (err) { box.innerHTML = `<p class="sup-note">${esc(unavailable(err))}</p>`; }
    };
    mirror.addEventListener("submit", (e) => { e.preventDefault(); ask(); });
    box.addEventListener("click", async (e) => {
      const t = e.target.closest("button"); if (!t || !current) return;
      if (t.matches("[data-next]")) return ask();
      if (!t.matches("[data-fb]")) return;
      const answer = box.querySelector("textarea").value.trim(), fb = box.querySelector(".car-fb"); if (!answer) return box.querySelector("textarea").focus();
      fb.innerHTML = `<p class="small">Reading your answer…</p>`;
      try {
        const { callFunction } = await import("../data/functions.js");
        const r = await callFunction(c.store, "course-tutor", feedbackBody({ evidence: current.evidence, role: current.role, question: current.question, answer, conversationId: convo }), { fallback: "The Interview Mirror couldn't answer just now." });
        const li = (xs) => (xs.length ? `<ul class="ch-list">${xs.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : "");
        fb.innerHTML = `${r.worked?.length ? `<h3 class="sup-h">What worked</h3>${li(r.worked)}` : ""}${r.tighten?.length ? `<h3 class="sup-h">Tighten</h3>${li(r.tighten)}` : ""}${r.followUp ? `<p><b>Follow-up an interviewer might ask:</b> ${esc(r.followUp)}</p>` : ""}`;
        ev_("mirror_feedback", {});
      } catch (err) { fb.innerHTML = `<p class="sup-note">${esc(unavailable(err))}</p>`; }
    });
  }

  // Reverse Verification: share only what was ticked
  root.querySelectorAll("[data-role] [data-share]").forEach((form) => form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const card = form.closest("[data-role]"), { p, m } = matches.find((y) => y.p.id === card.dataset.role), f = new FormData(form);
    const picked = shareItems(m, f.getAll("pick")), out = form.querySelector(".car-made");
    if (!canShare(picked)) { out.innerHTML = `<p class="small">Tick at least one thing to share. Nothing is shared by default.</p>`; return; }
    if (!form.dataset.confirmed) { form.dataset.confirmed = "1"; out.innerHTML = `<p class="sup-note">${esc(consentLine({ employer: p.employer, role: p.role, items: picked }))}</p><p class="small">Press the button again to share.</p>`; return; }
    const b = form.querySelector("button[type=submit]"); b.disabled = true;
    const { data, error } = await c.store.db.rpc("share_for_profile", { p_profile: p.id, p_items: picked, p_days: Number(f.get("days")) });
    b.disabled = false; delete form.dataset.confirmed;
    if (error || !data?.ok) { out.innerHTML = `<p class="small">${esc({ "not verified": "This employer isn't verified, so nothing was shared.", "too many": "You have 20 live links. Switch one off in your wallet first." }[data?.reason] || "That didn't share. Try again in a moment.")}</p>`; return; }
    const url = proofUrl(data.token); haptic("milestone"); ev_("career_shared", { items: picked.length });
    out.innerHTML = `<p>Shared. <a href="${esc(url)}" target="_blank" rel="noopener">Open the page they'll see</a>. Switch it off any time from your wallet.</p>${btn("Copy link", `data-copy="${esc(url)}"`, true)}`;
    out.querySelector("[data-copy]").addEventListener("click", async (ev) => { try { await navigator.clipboard.writeText(url); ev.target.textContent = "Copied"; } catch { c.toast(esc(url)); } });
  }));
  wireEmployer(root, c);
}

// ---------- For employers: publish a skills profile ----------
function employerHtml() {
  return `<p class="sup-sub">Describe the skills a role needs. It's about the role, never about a candidate: no names, no applicants. Learners see which of their own evidence matches and choose what to share with you. Profiles show to learners only once Gradify has verified your organisation.</p>
    <form class="adm-preview" data-emp>
      <label>Organisation<input class="input" name="org" maxlength="80" placeholder="Your organisation's name"></label>
      <label>Role<input class="input" name="role" maxlength="80" required placeholder="e.g. Junior lab technician"></label>
      <label>About the role (optional)<input class="input" name="summary" maxlength="280"></label>
      <label>Skills, one per line: <code>skill | words that show it | needed or helps | any or assessed</code>
        <textarea class="input" name="skills" rows="6" placeholder="Data analysis | excel, statistics | needed | assessed&#10;Lab safety | safety, coshh | needed | any&#10;Writing | report, essay | helps | any"></textarea></label>
      <div class="sup-row">${btn("Save draft", 'type="submit" data-pub="0"')}${btn("Publish", 'type="submit" data-pub="1"', true)}</div>
      <p class="sup-reply" aria-live="polite"></p>
    </form>`;
}
/** "skill | words | needed or helps | any or assessed" lines into a profile's skills. */
export function parseSkillLines(text = "") {
  return String(text).split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const [label, terms = "", need = "", proof = ""] = l.split("|").map((s) => s.trim());
    return { label, terms, need: /help|nice/i.test(need) ? "nice" : "must", proof: /assess|mark/i.test(proof) ? "assessed" : "any" };
  });
}
function wireEmployer(root, c) {
  const form = root.querySelector("[data-emp]"); if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const pub = e.submitter?.dataset.pub === "1", f = new FormData(form), out = form.querySelector(".sup-reply");
    if (c.store.mode !== "cloud") { out.textContent = "Sign in to publish a profile."; return; }
    const v = validateProfile({ role: f.get("role"), summary: f.get("summary"), skills: parseSkillLines(f.get("skills")) });
    if (!v.ok) { out.textContent = v.errors.join(" "); return; }
    const reg = await c.store.db.rpc("register_employer", { p_name: String(f.get("org") || "") });
    if (!reg.data?.ok) { out.textContent = "Add your organisation's name first."; return; }
    const r = await c.store.db.rpc("save_employer_profile", { p_id: null, p_role: v.profile.role, p_summary: v.profile.summary, p_skills: v.profile.skills, p_publish: pub });
    if (!r.data?.ok) { out.textContent = r.data?.reason === "too many" ? "You have 10 profiles already." : "That didn't save. Try again in a moment."; return; }
    out.textContent = pub && !r.data.published ? "Saved as a draft. It shows to learners once Gradify has verified your organisation." : r.data.published ? "Published." : "Saved as a draft.";
    ev_("employer_profile_saved", { published: Boolean(r.data.published) });
  });
}
