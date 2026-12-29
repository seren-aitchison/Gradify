// Gradify Learn, student view: your Gradling, points and goals, activities and your portfolio. No account needed:
// the class code and a nickname, or a personal login code (typed or scanned).
import * as U from "./common.js";
import { signpost } from "../learning/safety.js";
import { WORK_KINDS, summarize, donutSvg } from "./rules.js";
import { avatarSvg, avatarOf, PARTS, PART_NAMES } from "./avatar.js";
import { TOKEN_KEY, savedToken, saveToken } from "../data/classes.js";

const { esc, btn, ok, empty, wire } = U;
const TABS = [["me", "Me"], ["do", "Activities"], ["portfolio", "My portfolio"]];
let voice = null;

export async function student(root, [tab = "me", arg = ""], alive) {
  const S = (action, p = {}) => U.anon("learn_student", { p_token: savedToken(), p_action: action, p });
  if (tab === "login" && arg) { const r = await S("login", { code: arg }); if (ok(r, "Signed in.")) saveToken(r.token); location.replace("#/student"); return; }
  const signIn = (note = "") => {
    root.innerHTML = `<section class="ln-card"><h1>Student</h1>${note ? `<p class="ln-note">${esc(note)}</p>` : ""}<p>No account needed. Scan the QR code your teacher gave you, or type a code.</p>
      <form data-form="login" class="ln-row"><input name="code" maxlength="8" required placeholder="Your login code" aria-label="Your login code" autocapitalize="characters"><button class="btn btn-primary">Log in</button></form>
      <form data-form="join" class="ln-row"><input name="code" maxlength="6" required placeholder="6-letter class code" aria-label="Class code" autocapitalize="characters"><input name="nick" maxlength="20" required placeholder="Nickname" aria-label="Nickname"><button class="btn btn-ghost">Join class</button></form>
      <p>${btn("I linked my Google or email account", "account")}</p></section>`;
    wire(root, {
      forms: {
        login: async (f) => { const r = await S("login", f); if (ok(r)) { saveToken(r.token); student(root, ["me"], alive); } },
        join: async (f) => { const r = await U.anon("class_join", { p_code: f.code.toUpperCase(), p_nick: f.nick }); if (ok(r)) { saveToken(r.token); student(root, ["me"], alive); } },
      },
      acts: { account: async () => {
        const me = await U.account();
        if (!me) { location.href = "/app.html#/account"; return; }
        const r = await me.rpc("learn_student", { p_token: "", p_action: "account", p: {} });
        if (ok(r)) { saveToken(r.token); student(root, ["me"], alive); }
      } },
    });
  };
  if (!savedToken()) return signIn();
  const h = await S("home");
  if (!alive()) return;
  if (!h?.ok) { if (h?.reason === "missing") localStorage.removeItem(TOKEN_KEY); return signIn(U.why(h)); }
  const reload = () => student(root, [tab], alive);
  const theme = h.theme || "monsters", a = avatarOf(h.avatar, h.nick);
  const show = (html) => { root.innerHTML = `<div class="ln-row ln-hero">${avatarSvg(a, h.nick, theme, 96)}<div><h1>${esc(h.nick)}</h1><p class="ln-meta">${esc(h.class)}</p></div></div>${U.tabs(TABS, tab, "student")}${html}`; };
  const media = (d, b) => U.showMedia(b, (id) => S("media", { id }));

  if (tab === "do") {
    const done = new Set(h.work.map((w) => w.activity));
    const target = h.activities.find((x) => x.id === arg);
    const kind = U.stored("gradify.learn.kind", "journal");
    show(`<p><a class="btn btn-ghost btn-sm" href="/app.html#/class">My flashcard and quiz tasks</a></p>
      ${h.activities.length ? `<ul class="ln-list">${h.activities.map((x) => `<li><span><b>${esc(x.title)}</b>${x.due ? ` <span class="ln-meta">due ${esc(x.due)}</span>` : ""}<br>${esc(x.prompt)}</span><a class="btn btn-sm ${done.has(x.title) ? "btn-ghost" : "btn-primary"}" href="#/student/do/${x.id}">${done.has(x.title) ? "Add more" : "Do it"}</a></li>`).join("")}</ul>` : empty("No activities set. You can still add work of your own.")}
      <form data-form="submit" class="ln-card"><h2>${target ? esc(target.title) : "Add to my portfolio"}</h2>
        <label>What are you adding? <select name="kind" data-change="kind">${Object.entries(WORK_KINDS).map(([k, v]) => `<option value="${k}" ${k === kind ? "selected" : ""}>${v}</option>`).join("")}</select></label>
        ${kind === "photo" || kind === "video" ? `<label class="ln-field">${kind === "photo" ? "Take or choose a photo" : "Take or choose a short video (under 1.4 MB)"}<input type="file" name="file" accept="${kind === "photo" ? "image/*" : "video/mp4,video/webm"}" capture="environment" required></label>` : ""}
        ${kind === "voice" ? `<div class="ln-row">${btn("Start recording", "rec")}${btn("Stop", "stoprec")}<span role="status" data-rec>Up to one minute.</span></div>` : ""}
        ${kind === "drawing" ? `<canvas class="ln-pad" width="600" height="420" aria-label="Drawing area"></canvas><div class="ln-row"><label>Colour <input type="color" data-change="colour" value="#14141f"></label>${btn("Clear", "wipe")}</div>` : ""}
        <label class="ln-field">${kind === "journal" ? "Write here" : "Say something about it (optional)"}<textarea name="body" rows="4" maxlength="4000" ${kind === "journal" ? "required" : ""}></textarea></label>
        <button class="btn btn-primary">Send to my teacher</button></form>`);
    const pad = kind === "drawing" ? U.drawPad(root.querySelector("canvas")) : null;
    let clip = "";
    const note = (t) => { const el = root.querySelector("[data-rec]"); if (el) el.textContent = t; };
    wire(root, {
      changes: { kind: (v) => { U.store_("gradify.learn.kind", v); reload(); }, colour: (v) => pad?.colour(v) },
      acts: {
        wipe: () => pad?.clear(),
        rec: async () => { try { voice = await U.recordVoice(); note("Recording…"); } catch { note("Allow the microphone to record."); } },
        stoprec: async () => { if (!voice) return; clip = await voice.stop(); voice = null; note("Recorded. Send it when you're ready."); },
      },
      forms: { submit: async (f, form) => {
        try {
          signpost(f.body);
          if (voice) { clip = await voice.stop(); voice = null; }
          const data = pad ? pad.data() : kind === "voice" ? clip : await U.fileData(form.querySelector('[type="file"]')?.files[0]);
          if (ok(await S("submit", { kind, body: f.body || "", media: data, id: target?.id || "" }), "Sent. Your family sees it once your teacher approves it.")) location.hash = "#/student/portfolio";
        } catch (e) { U.toast(e.message, { tone: "error" }); }
      } },
    });
  } else if (tab === "portfolio") {
    show(h.work.length ? `<div class="ln-grid">${h.work.map((w) => U.workCard(w, `<p class="ln-meta">${w.status === "approved" ? "Approved" : w.status === "returned" ? "Returned: have another go" : "Waiting for your teacher"}</p>`)).join("")}</div>` : empty("Nothing yet. Add your first piece of work."));
    wire(root, { acts: { media } });
  } else {
    const sum = summarize(h.points), next = h.rewards.find((r) => r.cost > h.balance);
    show(`${h.today ? `<section class="ln-card"><h2>Today</h2><p class="ln-pre">${esc(h.today)}</p>${h.agenda ? `<p class="ln-pre ln-meta">${esc(h.agenda)}</p>` : ""}</section>` : ""}
      ${h.news?.length ? `<section class="ln-card"><h2>News and events</h2><ul class="ln-list">${h.news.map((n) => `<li><span>${n.school ? "School: " : ""}${esc(n.body)}</span>${n.date ? `<b>${esc(n.date)}</b>` : ""}</li>`).join("")}</ul></section>` : ""}
      <section class="ln-card ln-row">${donutSvg(sum.positive, sum.needs)}<div><h2>${h.balance} points to spend</h2><p class="ln-meta">${sum.positive} earned in total</p>
        ${next ? `<p>Goal: ${esc(next.label)}</p><progress max="${next.cost}" value="${Math.max(0, h.balance)}"></progress> ${Math.max(0, h.balance)} of ${next.cost}` : h.rewards.length ? "<p>You can ask for any reward.</p>" : ""}</div></section>
      <section class="ln-card"><h2>Point history</h2>${h.points.length ? `<ul class="ln-list">${h.points.slice(0, 30).map((p) => `<li><span>${esc(p.icon)} ${esc(p.label)} <span class="ln-meta">${esc(U.when(p.at))}</span></span><b>${p.value > 0 ? "+" : ""}${p.value}</b></li>`).join("")}</ul>` : empty("No points yet.")}</section>
      <section class="ln-card"><h2>Change my Gradling</h2><div class="ln-row">${Object.entries(PART_NAMES).map(([k, v]) => btn(v, "part", `data-k="${k}"`)).join("")}</div></section>
      <p class="ln-row">${btn("Keep my class on my Google or email account", "link")}${btn("Download my data", "export")}${btn("Log out on this device", "out")}</p>`);
    wire(root, { acts: {
      part: async (d) => { a[d.k] = (a[d.k] + 1) % PARTS[d.k]; if (ok(await S("avatar", { avatar: a }))) { root.querySelector(".ln-hero .ln-av").outerHTML = avatarSvg(a, h.nick, theme, 96); } },
      link: async () => { const me = await U.account(); if (!me) { location.href = "/app.html#/account"; return; } ok(await me.rpc("learn_student", { p_token: savedToken(), p_action: "link", p: {} }), "Linked. Use your account to log in on another device."); },
      export: () => U.downloadData(savedToken()),
      out: () => { saveToken(""); student(root, ["me"], alive); },
    } });
  }
}
