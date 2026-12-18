// Live quiz game screens (kit/live/): #/live (host: choose a set, start a game, run it) and #/live/join/<code> (play).
// The rules and the network are in kit/live/ and tested without a screen. Players need no account: they type a nickname.
// Nothing is saved when the game ends. The host's browser is the game, so the host has to keep the tab open.
import { esc } from "../core/text.js";
import { publicOrigin, inApp } from "../core/origin.js";
import { icon } from "../core/icons.js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../../gradify.config.js";
import { cloudConfigured, loadSupabase } from "../data/store.js";
import { nameProblem, NAME_MESSAGE } from "../core/names.js";
import { Game, buildQuestions, pollQuestion, makeCode, normCode, cleanName, MAX_PLAYERS, TEAM_NAMES } from "../live/game.js";
import { realtimeTransport } from "../live/net.js";
import { startHost } from "../live/host.js";
import { joinGame, randomId } from "../live/player.js";
import { cue, cueFor, isMuted, setMuted } from "../live/sounds.js";
import { qrSvg } from "../wallet/qr.js";
import { art } from "../ui/art.js";
import { confetti } from "../live/confetti.js";
import { haptic, keepAwake } from "../native/bridge.js";

// Gradify's own tints (the brand colours, not game-show primaries): [shape, the bright colour, a deeper one for text on a tint]
const SHAPES = [["▲", "#4641ff", "#3a35d6"], ["◆", "#ec3f8c", "#b8185f"], ["●", "#ff7a1a", "#a84300"], ["■", "#12b5a5", "#0a6f65"], ["★", "#8c27ca", "#7420a8"], ["♥", "#e52153", "#bd1240"]];
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const soundBtn = () => `<button type="button" class="lg-snd" data-sound aria-pressed="${isMuted() ? "false" : "true"}">${isMuted() ? "Sound off" : "Sound on"}</button>`;
const head = (title, sub, back = "#/cards") => `<header class="sup-head"><a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("sparkles")}${esc(title)}</span>${soundBtn()}${sub ? `<p class="sub">${sub}</p>` : ""}</header>`;
const teamChip = (t) => (t == null ? "" : `<span class="lg-team" style="--c:${SHAPES[t][1]};--d:${SHAPES[t][2]}">${esc(TEAM_NAMES[t])}</span>`);
const teamRows = (teams = []) => (teams.length ? `<h3>Teams</h3><ol class="lg-board">${teams.map((r) => `<li data-rank="${r.rank}"><span><i class="lg-rank">${r.rank}</i>${teamChip(r.team)} <small>${r.players} player${r.players === 1 ? "" : "s"}</small></span><b>${r.score} <small>avg</small></b></li>`).join("")}</ol>` : "");
const fastestLine = (f) => (f ? `<p class="lg-fast">⚡ Fastest: <b>${esc(f.name)}</b> in ${(f.ms / 1000).toFixed(1)}s</p>` : "");
const podium = (top) => { const by = [top[1], top[0], top[2]], h = [110, 150, 80], tone = [3, 2, 1].map((_, k) => [[1, 0], [2, 0], [3, 0]][k]); // silver, gold, bronze
  const col = [["#4641ff", "#3a35d6"], ["#ffc002", "#7a5600"], ["#ff7a1a", "#a84300"]];
  return top.length ? `<div class="lg-podium" aria-hidden="false">${by.map((b, k) => b ? `<div class="lg-pod">${k === 1 ? `<span class="lg-crown" aria-hidden="true">👑</span>` : ""}<span class="lg-nm">${esc(b.name)}</span><span class="lg-pt">${b.score}</span><div class="lg-blk" style="--c:${col[k][0]};--d:${col[k][1]};height:${h[k]}px">${b.rank}</div></div>` : "").join("")}</div>` : ""; };
const badge = (i) => `<b class="lg-badge" aria-hidden="true" style="--c:${SHAPES[i][1]};--d:${SHAPES[i][2]}">${SHAPES[i][0]}</b>`;
export const CSS = `<style>
.lg-code{font:800 clamp(40px,12vw,88px)/1 ui-monospace,monospace;letter-spacing:.12em;margin:.1em 0;color:var(--accent,#4641ff)}
.lg-join{display:grid;grid-template-columns:1fr auto;gap:24px;align-items:center;text-align:left}.lg-qr{padding:10px;border-radius:18px;background:#fff;border:1px solid var(--line,rgba(127,127,127,.25));box-shadow:0 6px 20px rgba(70,65,255,.1);line-height:0}.lg-qr svg{width:min(44vw,184px);height:auto}
@media(max-width:640px){.lg-join{grid-template-columns:1fr;text-align:center;justify-items:center}}
.lg-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:12px;margin:16px 0}
.lg-opt{display:flex;gap:14px;align-items:center;min-height:68px;padding:12px 16px;border:1px solid var(--line,rgba(127,127,127,.25));border-radius:20px;background:var(--panel,#fff);color:var(--fg,#1b1b26);font-family:inherit;font-weight:600;font-size:clamp(17px,3.6vw,22px);line-height:1.25;text-align:left;box-shadow:0 1px 2px rgba(20,20,60,.05),0 6px 18px rgba(20,20,60,.06);transition:transform .12s,border-color .12s}
button.lg-opt{cursor:pointer}button.lg-opt:hover,button.lg-opt:focus-visible{border-color:var(--accent,#4641ff);transform:translateY(-2px)}button.lg-opt:active{transform:scale(.98)}
.lg-opt[disabled]{opacity:.55;cursor:default}
.lg-badge{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:13px;font-size:20px;line-height:1;color:var(--d);background:color-mix(in oklab,var(--c) 16%,var(--panel,#fff));box-shadow:inset 0 0 0 1.5px color-mix(in oklab,var(--c) 45%,transparent)}
:root[data-theme="dark"] .lg-badge{color:color-mix(in oklab,var(--c) 70%,#fff)}
.lg-opt.right{border:2px solid #12b5a5;background:color-mix(in oklab,#12b5a5 13%,var(--panel,#fff));box-shadow:0 0 0 4px color-mix(in oklab,#12b5a5 20%,transparent)}
.lg-opt.dim{opacity:.5}.lg-tick{margin-left:auto;font-weight:800;color:#0a6f65}:root[data-theme="dark"] .lg-tick{color:#5eead4}
.lg-bar{height:10px;border-radius:5px;background:color-mix(in oklab,var(--fg,#1b1b26) 10%,transparent);overflow:hidden}.lg-bar i{display:block;height:100%;border-radius:5px;background:var(--accent,#4641ff);transition:width .2s linear}
.lg-chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0;justify-content:center}.lg-chip{padding:6px 14px;border-radius:999px;background:color-mix(in oklab,var(--accent,#4641ff) 10%,var(--panel,#fff));border:1px solid var(--line,rgba(127,127,127,.25))}.lg-chip button{border:0;background:none;cursor:pointer;margin-left:6px;color:inherit}
.lg-board{list-style:none;padding:0;margin:12px 0;display:grid;gap:8px;text-align:left}.lg-board li{display:flex;justify-content:space-between;padding:11px 16px;border-radius:14px;background:var(--panel,#fff);border:1px solid var(--line,rgba(127,127,127,.25))}.lg-board li[data-rank="1"]{border-color:#ffc002;background:color-mix(in oklab,#ffc002 14%,var(--panel,#fff))}
.lg-big{font-family:inherit;font-weight:700;font-size:clamp(22px,5vw,34px);line-height:1.2;margin:.4em 0}
.lg-count{display:flex;gap:8px;align-items:end;height:96px;margin:8px 0}.lg-count span{flex:1;text-align:center;font-size:.85em}.lg-count i{display:block;border-radius:8px 8px 0 0;margin-bottom:2px}
.lg-snd{margin-left:auto;border:1px solid var(--line,rgba(127,127,127,.3));background:var(--panel,#fff);color:var(--fg,#1b1b26);border-radius:999px;padding:6px 14px;font:600 13px inherit;font-family:inherit;cursor:pointer}
.lg-spec{height:6px;border-radius:3px;background:var(--spectrum,linear-gradient(90deg,#4641ff,#8c27ca,#f055dd,#e52153,#ff5600,#ffc002,#40d4b1));margin:14px auto;width:min(100%,320px);transform-origin:left;animation:lg-grow .7s ease-out}
.lg-gain{display:inline-block;margin:0;padding:6px 18px;border-radius:999px;font-weight:800;font-size:clamp(20px,4.5vw,28px);color:#0a6f65;background:color-mix(in oklab,#12b5a5 16%,var(--panel,#fff))}:root[data-theme="dark"] .lg-gain{color:#5eead4}
.lg-hero{display:flex;justify-content:center;margin:10px 0 0}.lg-hero .g-art{width:min(70vw,230px);height:auto;animation:lg-pop .5s cubic-bezier(.2,1.4,.4,1)}
.lg-flame{display:inline-flex;align-items:center;gap:6px;padding:2px 12px 2px 4px;border-radius:999px;background:color-mix(in oklab,#ff7a1a 14%,var(--panel,#fff));font-weight:700}.lg-flame .g-art{width:34px;height:auto}
.lg-answer{display:inline-block;padding:8px 16px;border-radius:14px;border:2px solid #12b5a5;background:color-mix(in oklab,#12b5a5 12%,var(--panel,#fff));font-weight:700}
.lg-split{display:flex;align-items:center;gap:14px}.lg-split .g-art{flex:none;width:110px;height:auto}
.live .panel.glass{position:relative;overflow:hidden;background-image:radial-gradient(420px 220px at 8% -10%,color-mix(in oklab,#4641ff 10%,transparent),transparent),radial-gradient(380px 220px at 100% 0,color-mix(in oklab,#ec3f8c 9%,transparent),transparent),radial-gradient(420px 240px at 50% 115%,color-mix(in oklab,#12b5a5 9%,transparent),transparent)}
.lg-opts .lg-opt{animation:lg-rise .45s both}.lg-opts .lg-opt:nth-child(2){animation-delay:.06s}.lg-opts .lg-opt:nth-child(3){animation-delay:.12s}.lg-opts .lg-opt:nth-child(4){animation-delay:.18s}.lg-opts .lg-opt:nth-child(5){animation-delay:.24s}.lg-opts .lg-opt:nth-child(6){animation-delay:.3s}
.lg-clock{display:inline-grid;place-items:center;min-width:64px;height:64px;padding:0 10px;border-radius:20px;font:800 30px/1 ui-monospace,monospace;color:var(--accent,#4641ff);background:color-mix(in oklab,var(--accent,#4641ff) 10%,var(--panel,#fff));box-shadow:inset 0 0 0 1.5px color-mix(in oklab,var(--accent,#4641ff) 35%,transparent)}.lg-clock.low{color:#c4143f;background:color-mix(in oklab,#e52153 12%,var(--panel,#fff));box-shadow:inset 0 0 0 1.5px #e52153;animation:lg-beat .5s ease-in-out infinite alternate}:root[data-theme="dark"] .lg-clock.low{color:#ff8fa8}
.lg-top{display:flex;align-items:center;gap:14px;margin-bottom:10px}.lg-top .lg-bar{flex:1}
.lg-podium{display:flex;align-items:end;justify-content:center;gap:10px;margin:18px 0 8px;min-height:190px}
.lg-pod{flex:1;max-width:150px;display:flex;flex-direction:column;align-items:center;gap:4px}.lg-pod .lg-nm{font-weight:700;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lg-pod .lg-pt{font-size:.9em;opacity:.8}
.lg-pod .lg-blk{width:100%;border-radius:16px 16px 6px 6px;display:grid;place-items:start center;padding-top:10px;font:800 28px/1 inherit;font-family:inherit;color:var(--d);background:linear-gradient(180deg,color-mix(in oklab,var(--c) 30%,var(--panel,#fff)),color-mix(in oklab,var(--c) 8%,var(--panel,#fff)));border:1px solid color-mix(in oklab,var(--c) 45%,transparent);transform-origin:bottom;animation:lg-up .8s cubic-bezier(.2,1.2,.4,1) both}
:root[data-theme="dark"] .lg-pod .lg-blk{color:color-mix(in oklab,var(--c) 70%,#fff)}.lg-pod:nth-child(1) .blk{animation-delay:.25s}.lg-pod:nth-child(3) .blk{animation-delay:.1s}.lg-pod:nth-child(2) .blk{animation-delay:.4s}
.lg-crown{font-size:26px;line-height:1;animation:lg-pop .6s .9s both}
.lg-rank{flex:none;display:inline-grid;place-items:center;width:28px;height:28px;margin-right:10px;border-radius:9px;font-weight:800;font-size:.85em;background:color-mix(in oklab,var(--accent,#4641ff) 12%,var(--panel,#fff));color:var(--accent,#4641ff)}.lg-board li[data-rank="1"] .lg-rank{background:#ffc002;color:#3b2a00}
.lg-board li{align-items:center;animation:lg-rise .4s both}.lg-board li:nth-child(2){animation-delay:.07s}.lg-board li:nth-child(3){animation-delay:.14s}.lg-board li:nth-child(4){animation-delay:.21s}.lg-board li:nth-child(5){animation-delay:.28s}
.lg-code{background:linear-gradient(90deg,#4641ff,#8c27ca,#ec3f8c);-webkit-background-clip:text;background-clip:text;color:transparent;animation:lg-pop .6s both}
.lg-chip{animation:lg-pop .35s both}
.lg-dots{display:inline-flex;gap:5px;vertical-align:middle}.lg-dots i{width:8px;height:8px;border-radius:50%;background:var(--accent,#4641ff);animation:lg-beat .6s ease-in-out infinite alternate}.lg-dots i:nth-child(2){animation-delay:.2s;background:#ec3f8c}.lg-dots i:nth-child(3){animation-delay:.4s;background:#ff7a1a}
.lg-gain{animation:lg-pop .5s .15s both}
.lg-team{display:inline-block;padding:2px 12px;border-radius:999px;font-weight:700;font-size:.9em;color:var(--d);background:color-mix(in oklab,var(--c) 16%,var(--panel,#fff));box-shadow:inset 0 0 0 1.5px color-mix(in oklab,var(--c) 45%,transparent)}:root[data-theme="dark"] .lg-team{color:color-mix(in oklab,var(--c) 70%,#fff)}
.lg-fast{display:inline-block;margin:6px 0;padding:6px 16px;border-radius:999px;background:color-mix(in oklab,#ffc002 18%,var(--panel,#fff));font-weight:600}
.lg-kbd{font-size:12px;opacity:.7;margin-top:6px}.lg-kbd kbd{padding:1px 6px;border-radius:6px;border:1px solid var(--line,rgba(127,127,127,.35));font:600 11px ui-monospace,monospace}
@keyframes lg-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}@keyframes lg-up{from{transform:scaleY(0)}to{transform:none}}@keyframes lg-beat{from{transform:scale(1)}to{transform:scale(1.1)}}
@keyframes lg-grow{from{transform:scaleX(0)}to{transform:none}}@keyframes lg-pop{from{opacity:0;transform:scale(.7) rotate(-4deg)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.live *{animation:none!important;transition:none!important}}
</style>`;

let teardown = [];
const dispose = () => { teardown.forEach((f) => { try { f(); } catch { /* already gone */ } }); teardown = []; };

async function anonClient() {
  if (!cloudConfigured() || !(await loadSupabase())) throw new Error("Live games need Gradify's online service, which isn't available here.");
  return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}
const joinLink = (code) => `${publicOrigin()}${inApp() ? "/" : location.pathname.replace(/[^/]*$/, "")}app.html#/live/join/${code}`;

export async function renderLive(view, c, arg, more = []) {
  dispose();
  if (arg === "join") return renderPlayer(view, normCode(more[0]));
  return renderHostSetup(view, c);
}

// ---------- the host ----------
async function renderHostSetup(view, c) {
  const docs = (await c.store.listDocuments().catch(() => [])).filter((d) => d.title);
  view.innerHTML = `${CSS}<section class="sup live" aria-labelledby="lv-h">${head("Live quiz", "Run a quiz from one of your flashcard sets. Players join on their own phones with a code: no accounts, just a nickname. Nothing is saved when it ends.")}
    <form id="lv-form" class="panel glass"><label class="field"><span>Flashcard set</span><select id="lv-set">${docs.length ? docs.map((d) => `<option value="${esc(d.id)}">${esc(d.title)}</option>`).join("") : `<option value="">You have no sets yet</option>`}</select></label>
    <label class="field"><span>Questions</span><select id="lv-n">${[5, 10, 15, 20].map((n) => `<option value="${n}" ${n === 10 ? "selected" : ""}>${n}</option>`).join("")}</select></label>
    <label class="field"><span>Question style</span><select id="lv-style"><option value="choice">Multiple choice</option><option value="mixed">Mixed with true or false</option><option value="truefalse">True or false only</option><option value="typein">Type the answer</option><option value="variety">Variety: choice, true or false, type-in, and put-in-order</option></select></label>
    <label class="field"><span>Poll question first (optional, no points)</span><input id="lv-poll" maxlength="200" placeholder="e.g. How confident are you with this topic?"></label>
    <label class="field"><span>Poll options (one per line)</span><textarea id="lv-pollopts" rows="3" maxlength="300" placeholder="Not at all&#10;A bit&#10;Very"></textarea></label>
    <label class="field"><span>Play in teams</span><select id="lv-teams"><option value="0">No: everyone for themselves</option><option value="2">2 teams</option><option value="3">3 teams</option><option value="4">4 teams</option></select></label>
    <label class="field"><span>Time for each</span><select id="lv-t">${[10, 20, 30, 45].map((n) => `<option value="${n}" ${n === 20 ? "selected" : ""}>${n} seconds</option>`).join("")}</select></label>
    <p>${btn("Start a game", 'type="submit"', true)}</p><p id="lv-status" class="sub" aria-live="polite"></p>${docs.length ? "" : `<p><a href="#/new">Make a set from your notes</a> first.</p>`}</form>
    <div class="panel glass"><h3>Joining a game?</h3><form id="lv-join"><label class="field"><span>Game code</span><input id="lv-code" autocomplete="off" autocapitalize="characters" maxlength="9" placeholder="e.g. K7M2QX" style="font:700 22px ui-monospace,monospace;letter-spacing:.1em"></label><p>${btn("Join", 'type="submit"')}</p></form></div></section>`;
  const $ = (s) => view.querySelector(s);
  $("#lv-join").addEventListener("submit", (e) => { e.preventDefault(); const code = normCode($("#lv-code").value); if (!code) { $("#lv-code").setCustomValidity("That isn't a game code: it's six letters and numbers."); $("#lv-code").reportValidity(); return; } location.hash = `#/live/join/${code}`; });
  $("#lv-code").addEventListener("input", (e) => e.target.setCustomValidity(""));
  $("#lv-form").addEventListener("submit", async (e) => {
    e.preventDefault(); const status = $("#lv-status"); status.textContent = "Setting up…";
    try {
      const cards = await c.store.listCards({ documentId: $("#lv-set").value });
      const { questions, reason } = buildQuestions(cards, { count: Number($("#lv-n").value), style: $("#lv-style").value });
      const poll = pollQuestion($("#lv-poll").value, $("#lv-pollopts").value.split("\n"));
      if (!questions.length) { status.textContent = reason || "That set can't make a quiz."; return; }
      if ($("#lv-poll").value.trim() && !poll) { status.textContent = "A poll needs a question and at least two options."; return; }
      if (poll) questions.unshift(poll);
      const code = makeCode(), client = await anonClient(), transport = await realtimeTransport(client, code);
      const game = new Game({ questions, limitMs: Number($("#lv-t").value) * 1000, teams: Number($("#lv-teams").value) });
      runHost(view, c, { game, code, transport });
    } catch (err) { status.textContent = err.message || "Couldn't start the game."; }
  });
}

export function runHost(view, c, { game, code, transport }) {
  let host, tick = null, hostKey = "", shownReveal = "";
  const $ = (s) => view.querySelector(s);
  const draw = () => {
    clearInterval(tick); const st = host.status(), q = game.current;
    const key = `${st.phase}:${st.q ?? ""}`, snd = cueFor(hostKey, key); hostKey = key; if (snd) cue(snd);
    if (snd === "done") setTimeout(() => confetti({ big: true }), 500);
    if (st.phase === "lobby") {
      view.innerHTML = `${CSS}<section class="sup live">${head("Live quiz", "", "#/live")}<div class="panel glass" style="text-align:center"><div class="lg-join"><div><p>Scan the code, or go to <b>${esc(joinLink(code).replace(/^https?:\/\//, ""))}</b> and enter</p><div class="lg-code" aria-label="Game code ${esc(code.split("").join(" "))}">${esc(code)}</div>
        <p>${btn("Copy the link", 'data-act="copy"')}</p></div><div class="lg-qr">${qrSvg(joinLink(code), { label: `QR code to join game ${code}`, size: 184 })}</div></div><h3>${st.players.length} player${st.players.length === 1 ? "" : "s"} <small>(up to ${MAX_PLAYERS})</small></h3><div class="lg-chips" aria-live="polite">${st.players.map((n) => `<span class="lg-chip">${esc(n)} ${teamChip(st.teamOf?.[n])}<button type="button" data-kick="${esc(n)}" aria-label="Remove ${esc(n)}">×</button></span>`).join("") || `<span class="sub">Waiting for players <span class="lg-dots" aria-hidden="true"><i></i><i></i><i></i></span></span>`}</div>
        <p>${btn("Start the quiz", `data-act="start" ${st.players.length ? "" : "disabled"}`, true)} ${btn("Cancel", 'data-act="end"')}</p></div></section>`;
    } else if (st.phase === "question") {
      view.innerHTML = `${CSS}<section class="sup live">${head(`Question ${st.q + 1} of ${st.total}`, "", "#/live")}<div class="panel glass"><div class="lg-top"><span class="lg-clock" id="lg-clock" aria-hidden="true">${Math.round(game.limitMs / 1000)}</span><div class="lg-bar" role="progressbar" aria-label="Time left"><i id="lg-time" style="width:100%"></i></div></div><p class="lg-big">${esc(q.prompt)}</p>${q.kind === "type" ? `<p class="sub">Players are typing their answers.</p>` : q.kind === "poll" ? `<p class="sub">A poll: no right answer, no points.</p>` : ""}${q.kind === "order" ? `<p class="sub">Players tap the items in the right order.</p>` : ""}<div class="lg-opts">${q.options.map((o, i) => `<div class="lg-opt">${badge(i)}<span>${esc(o)}</span></div>`).join("")}</div><p id="lg-ans" aria-live="polite">${st.answered} of ${st.players.length} answered</p><p>${btn("Show the answer now", 'data-act="close"')}</p><p class="lg-kbd">Press <kbd>Space</kbd> to show the answer</p></div></section>`;
      const t0 = Date.now(); tick = setInterval(() => { const left = Math.max(0, 1 - (Date.now() - t0) / game.limitMs), el = $("#lg-time"), ck = $("#lg-clock"); if (el) el.style.width = `${left * 100}%`; if (ck) { const sec = Math.ceil(left * game.limitMs / 1000); ck.textContent = sec; ck.classList.toggle("low", sec <= 5); } }, 200);
    } else if (st.phase === "reveal") {
      const r = game.last, max = Math.max(1, ...r.counts), got = r.counts[r.answer] || 0;
      if (hostKey !== shownReveal) { shownReveal = hostKey; if (r.kind !== "poll" && got * 2 >= r.counts.reduce((x, y) => x + y, 0) && got > 0) setTimeout(() => confetti({ count: 70, y: 0.3 }), 250); }
      view.innerHTML = `${CSS}<section class="sup live">${head(`Question ${r.i + 1} of ${st.total}`, "", "#/live")}<div class="panel glass"><p class="lg-big">${esc(q.prompt)}</p>${r.kind === "type" ? `<p>The answer: <span class="lg-answer">${esc(r.correct)}</span></p>${r.common?.length ? `<p class="sub">Most common wrong answers: ${r.common.map((x) => `${esc(x.text)} (${x.n})`).join(", ")}</p>` : ""}`
          : r.kind === "order" ? `<ol class="lg-board">${r.correct.map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ol>`
          : `<div class="lg-opts">${q.options.map((o, i) => `<div class="lg-opt ${r.kind === "poll" ? "" : i === r.answer ? "right" : "dim"}">${badge(i)}<span>${esc(o)}</span>${r.kind !== "poll" && i === r.answer ? `<span class="lg-tick" aria-label="Correct answer">✓ Correct</span>` : ""}</div>`).join("")}</div>
        <div class="lg-count" aria-label="How many chose each option">${r.counts.map((n, i) => `<span><i style="height:${Math.round((n / max) * 70)}px;background:${SHAPES[i][1]}"></i>${n}</span>`).join("")}</div>`}
        <div class="lg-split">${art(r.kind === "poll" || got * 2 >= (r.counts.reduce((x, y) => x + y, 0) || 1) ? "done" : "target", { gleam: true })}<p class="lg-big" style="margin:0">${r.kind === "poll" ? `${r.counts.reduce((x, y) => x + y, 0)} voted` : `${got} of ${r.counts.reduce((x, y) => x + y, 0)} got it right`}</p></div>${fastestLine(r.fastest)}${teamRows(r.teams)}<h3>Leaderboard</h3><ol class="lg-board">${r.board.map((b) => `<li data-rank="${b.rank}"><span><i class="lg-rank">${b.rank}</i>${esc(b.name)}</span><b>${b.score}</b></li>`).join("")}</ol><p>${btn(r.last ? "Finish" : "Next question", 'data-act="next"', true)}</p><p class="lg-kbd">Press <kbd>Space</kbd> to continue</p></div></section>`;
    } else {
      const top = host.status().board, hard = game.hardest();
      view.innerHTML = `${CSS}<section class="sup live">${head("Game over", "", "#/live")}<div class="panel glass"><div class="lg-hero">${art("done", { gleam: true })}</div><div class="lg-spec"></div><h2>${top[0] ? `${esc(top[0].name)} wins with ${top[0].score}` : "Finished"}</h2>${teamRows(game.teamBoard())}${podium(top)}<ol class="lg-board">${top.slice(3, 10).map((b) => `<li data-rank="${b.rank}"><span><i class="lg-rank">${b.rank}</i>${esc(b.name)}</span><b>${b.score} <small>(${b.correct}/${st.total})</small></b></li>`).join("")}</ol>
        ${hard.length ? `<h3>Hardest questions</h3><ul>${hard.map((h) => `<li>${esc(h.prompt)} → <b>${esc(h.answer)}</b> (${h.pct}% right)</li>`).join("")}</ul><p class="sub">These are the ones to go over together.</p>` : ""}<p>${btn("Play again", 'data-act="again"', true)} ${btn("Download results (CSV)", 'data-act="csv"')} ${hard.length && c?.store ? btn("Make a revision set from the hardest", 'data-act="revise"') : ""} ${btn("Close", 'data-act="end"')}</p><p class="sub" id="lg-note" aria-live="polite"></p></div></section>`;
    }
  };
  host = startHost({ game, transport, code, onChange: draw });
  const stop = () => { try { host.end(); } catch { /* already ended */ } clearInterval(tick); };
  let release = () => {}; keepAwake().then((r) => { release = r; });
  teardown.push(stop); teardown.push(() => release());
  window.addEventListener("hashchange", function leave() { if (!/^#\/live\/?$/.test(location.hash)) { stop(); window.removeEventListener("hashchange", leave); } });
  window.addEventListener("beforeunload", stop);
  // Space (or Enter) is the host's one key: start, show the answer, next question
  const key = (e) => {
    if (!(e.key === " " || e.key === "Enter") || e.target.closest?.("input, select, textarea, button, a")) return;
    const b = view.querySelector('[data-act="start"]:not([disabled]), [data-act="close"], [data-act="next"]'); if (!b) return; e.preventDefault(); b.click();
  };
  document.addEventListener("keydown", key); teardown.push(() => document.removeEventListener("keydown", key));
  view.onclick = (e) => {
    const k = e.target.closest("[data-kick]"); if (k) { host.kick(k.dataset.kick); return; }
    const a = e.target.closest("[data-act]")?.dataset.act; if (!a) return;
    if (a === "start") host.start(); else if (a === "close") host.closeQuestion(); else if (a === "next") host.next();
    else if (a === "copy") navigator.clipboard?.writeText(joinLink(code));
    else if (a === "end") { stop(); location.hash = "#/live"; }
    else if (a === "again") { stop(); renderHostSetup(view, c); }
    else if (a === "csv") { import("../ui/quick-actions.js").then(({ download }) => download(`gradify-live-${code}.csv`, `\ufeff${game.resultsCsv()}`, "text/csv")); }
    else if (a === "revise") {   // the questions most of the room got wrong, as a set to go over together or set as homework
      const hard = game.hardest(5), note = $("#lg-note");
      c.store.addDocument({ title: `Live quiz ${code}: to revise`, site: "", file_name: null, pages: null, text: hard.map((h) => `${h.prompt} - ${h.answer}`).join("\n") })
        .then((doc) => c.store.addCards(hard.map((h) => ({ document_id: doc.id, topic: "Live quiz", front: h.prompt, back: h.answer, kind: "fact", source_quote: null, source_page: null, grounded: "yes" })))
          .then(() => { note.innerHTML = `Saved ${hard.length} cards: <a href="#/deck/${esc(doc.id)}">open the set</a>`; }))
        .catch(() => { note.textContent = "Couldn't save that set. Try again."; });
    }
  };
  draw();
}

// ---------- a player ----------
async function renderPlayer(view, code) {
  if (!code) { view.innerHTML = `${CSS}<section class="sup live">${head("Join a game", "", "#/live")}<p>That link doesn't have a valid game code. Ask the host to show it again.</p><p><a href="#/live">Enter a code</a></p></section>`; return; }
  view.innerHTML = `${CSS}<section class="sup live">${head("Join a game", `Game <b>${esc(code)}</b>`, "#/live")}<form id="lv-name" class="panel glass"><label class="field"><span>Your nickname</span><input id="lv-nick" maxlength="20" autocomplete="nickname" placeholder="What should we call you?" required></label><p>${btn("Join", 'type="submit"', true)}</p><p class="sub">Use a nickname, not your full name. It's shown to everyone in the game and nothing is saved after it.</p><p id="lv-status" class="sub" aria-live="polite"></p></form></section>`;
  view.querySelector("#lv-name").addEventListener("submit", async (e) => {
    e.preventDefault(); const name = cleanName(view.querySelector("#lv-nick").value), status = view.querySelector("#lv-status");
    if (!name) { status.textContent = "Pick a nickname."; return; }
    if (nameProblem(name)) { status.textContent = NAME_MESSAGE; return; }
    status.textContent = "Joining…";
    try {
      const transport = await realtimeTransport(await anonClient(), code);
      const player = joinGame({ transport, code, name, pid: randomId(), onState: (s) => drawPlayer(view, player, s) });
      globalThis.__gradifyPlayer = player; teardown.push(() => { player.leave(); globalThis.__gradifyPlayer = null; }); window.addEventListener("hashchange", function leave() { player.leave(); window.removeEventListener("hashchange", leave); });
    } catch (err) { status.textContent = err.message || "Couldn't join."; }
  });
}

export function drawPlayer(view, player, s) {
  const key = `${s.phase}:${s.i ?? s.q ?? ""}`, snd = cueFor(view._lgKey || "", key, { right: s.result ? !!s.result.right : null, streak: s.result?.streak || 0 }); if (view._lgKey !== key) view._ord = []; view._lgKey = key; if (snd) cue(snd);
  if (snd === "correct" || snd === "streak" || snd === "wrong" || snd === "done") haptic(snd === "wrong" ? "bad" : snd === "done" ? "win" : "good");
  if (snd === "correct" || snd === "streak") confetti({ count: snd === "streak" ? 170 : 90, y: 0.55 }); else if (snd === "done" && s.result && s.result.rank <= 3) confetti({ big: true });
  const wrap = (inner) => { view.innerHTML = `${CSS}<section class="sup live" aria-live="polite">${head(`Game · ${esc(s.name || "")}`, s.team != null ? teamChip(s.team) : "", "#/live")}<div class="panel glass" style="text-align:center">${inner}</div></section>`; };
  switch (s.phase) {
    case "joining": return wrap("<p class='lg-big'>Joining…</p>");
    case "refused": return wrap(`<p class="lg-big">${esc(s.reason)}</p><p><a class="btn btn-ghost pp-btn" href="#/live">Back</a></p>`);
    case "lobby": return wrap(`<p class="lg-big">You're in, ${esc(s.name)}!</p><p>Watch the screen: the game starts when the host presses start.</p><div class="lg-chips">${(s.players || []).map((n) => `<span class="lg-chip">${esc(n)}</span>`).join("")}</div>`);
    case "question": if (s.kind === "type") return wrap(`<p class="sub">Question ${s.i + 1} of ${s.total}</p><p class="lg-big">${esc(s.prompt)}</p><form data-type><label class="field"><span>Type your answer</span><input name="a" maxlength="80" autocomplete="off" autocapitalize="off" spellcheck="false" required></label><p>${btn("Send", 'type="submit"', true)}</p></form>`);
      if (s.kind === "order") { const ord = view._ord || []; return wrap(`<p class="sub">Question ${s.i + 1} of ${s.total}</p><p class="lg-big">${esc(s.prompt)}</p><p class="sub">Tap them in the right order, first to last.</p><ol class="lg-board">${ord.map((i) => `<li><span>${esc(s.options[i])}</span></li>`).join("")}</ol><div class="lg-opts">${s.options.map((o, i) => ord.includes(i) ? "" : `<button type="button" class="lg-opt" data-ord="${i}">${badge(i)}<span>${esc(o)}</span></button>`).join("")}</div>${ord.length ? `<p>${btn("Start again", "data-ordclear")}</p>` : ""}`); }
      return wrap(`<p class="sub">Question ${s.i + 1} of ${s.total}</p><p class="lg-big">${esc(s.prompt)}</p><div class="lg-opts">${s.options.map((o, i) => `<button type="button" class="lg-opt" data-pick="${i}">${badge(i)}<span>${esc(o)}</span></button>`).join("")}</div>`);
    case "answered": return wrap(`<p class="lg-big">Locked in ✓</p><p>${esc(typeof s.picked === "string" ? s.picked : Array.isArray(s.picked) ? s.picked.map((i) => s.options?.[i]).join(" → ") : s.options?.[s.picked] ?? "")}</p><p class="sub">Waiting for everyone <span class="lg-dots" aria-hidden="true"><i></i><i></i><i></i></span></p>`);
    case "reveal": { const r = s.result, rank = (r ? `<p>You're ${ordinal(r.rank)} with ${r.score} points.</p>` : "") + fastestLine(s.fastest) + (s.team != null && s.teams?.length ? `<p>${teamChip(s.team)} is ${ordinal(s.teams.find((x) => x.team === s.team)?.rank ?? 1)} of ${s.teams.length} teams</p>` : "");
      const shown = s.kind === "type" ? s.correct : s.kind === "order" ? (s.correct || []).join(" → ") : s.options?.[s.answer] ?? "";
      if (s.kind === "poll") return wrap(`<p class="lg-big">Thanks for voting</p><p class="sub">${(s.counts || []).reduce((x, y) => x + y, 0)} votes: ${(s.options || []).map((o, i) => `${esc(o)} ${s.counts?.[i] ?? 0}`).join(" · ")}</p>${rank}`);
      if (!r) return wrap(`<p class="lg-big">Time's up</p><p>The answer was <span class="lg-answer">${esc(shown)}</span></p><div class="lg-hero">${art("target")}</div>`);
      if (r.right) return wrap(`<p class="lg-big">Correct!</p><p class="lg-gain">+${r.gain}</p>${r.streak > 1 ? `<p><span class="lg-flame">${art("streak")}${r.streak} in a row</span></p>` : ""}${rank}<div class="lg-spec"></div><div class="lg-hero">${art(r.streak > 1 ? "streak" : "done", { gleam: true })}</div>`);
      return wrap(`<p class="lg-big">${r.picked == null ? "Too slow" : "Not this time"}</p><p>The answer was <span class="lg-answer">${esc(shown)}</span></p>${rank}<div class="lg-hero">${art("target")}</div>`); }
    case "done": { const r = s.result; return wrap(`<div class="lg-spec"></div><p class="lg-big">${r ? `You finished ${ordinal(r.rank)}!` : "That's the game"}</p>${s.team != null && s.teams?.length ? `<p>${teamChip(s.team)} finished ${ordinal(s.teams.find((x) => x.team === s.team)?.rank ?? 1)}${s.teams[0]?.team === s.team ? ": your team won! 🎉" : ""}</p>` : ""}${r ? `<p>${r.score} points · ${r.correct} of ${s.total} right</p>` : ""}<ol class="lg-board">${(s.board || []).slice(0, 5).map((b) => `<li data-rank="${b.rank}"><span><i class="lg-rank">${b.rank}</i>${esc(b.name)}</span><b>${b.score}</b></li>`).join("")}</ol><div class="lg-hero">${art("done", { gleam: true })}</div><p>${r ? btn("Share my result", "data-share") + " " : ""}<a class="btn btn-primary pp-btn" href="#/live">Done</a></p><p class="sub" id="lg-share-note" aria-live="polite"></p>`); }
    case "ended": return wrap(`<p class="lg-big">${esc(s.reason)}</p>${s.canRejoin ? `<p>${btn("I'm still playing: rejoin", 'data-rejoin')}</p>` : ""}<p><a href="#/live">Leave</a></p>`);
  }
}
const ordinal = (n) => { const s = ["th", "st", "nd", "rd"], v = n % 100; return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`; };

// the player's taps (one listener on the page: the screen is redrawn on every message)
document.addEventListener("click", (e) => {
  const sh = e.target.closest?.("[data-share]");
  if (sh) { const p = globalThis.__gradifyPlayer, st = p?.state; const r = st?.result; if (!r) return;
    import("../live/share.js").then(({ shareResult }) => shareResult({ name: st.name, rank: r.rank, score: r.score, correct: r.correct, total: st.total })).then((o) => { const n = document.getElementById("lg-share-note"); if (n) n.textContent = o === "saved" ? "Saved as a picture: share it from your photos." : o === "failed" ? "Couldn't share from this browser." : ""; }); return; }
  const snd = e.target.closest?.("[data-sound]");
  if (snd) { setMuted(!isMuted()); snd.textContent = isMuted() ? "Sound off" : "Sound on"; snd.setAttribute("aria-pressed", String(!isMuted())); cue("tap"); return; }
  const ord = e.target.closest?.("[data-ord]"), clr = e.target.closest?.("[data-ordclear]");
  if (ord || clr) { const p = globalThis.__gradifyPlayer, v = ord?.closest?.(".live")?.parentElement || clr?.closest?.(".live")?.parentElement; if (!p || !v || p.state.phase !== "question") return;
    if (clr) v._ord = []; else { v._ord = [...(v._ord || []), Number(ord.dataset.ord)]; cue("tap"); haptic("tap"); }
    if (v._ord.length === p.state.options.length) { p.answer(v._ord); v._ord = []; } else drawPlayer(v, p, p.state);
    return; }
  const pick = e.target.closest?.("[data-pick]"), re = e.target.closest?.("[data-rejoin]");
  if (!pick && !re) return;
  const p = globalThis.__gradifyPlayer; if (!p) return;
  if (pick) { cue("tap"); haptic("tap"); p.answer(Number(pick.dataset.pick)); } else p.rejoin();
});

document.addEventListener("submit", (e) => {
  const f = e.target.closest?.("[data-type]"); if (!f) return; e.preventDefault();
  const p = globalThis.__gradifyPlayer; if (p && f.a.value.trim()) { cue("tap"); haptic("tap"); p.answer(f.a.value); }
});
