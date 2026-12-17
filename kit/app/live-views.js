// Live quiz game screens (kit/live/): #/live (host: choose a set, start a game, run it) and #/live/join/<code> (play).
// The rules and the network are in kit/live/ and tested without a screen. Players need no account: they type a nickname.
// Nothing is saved when the game ends. The host's browser is the game, so the host has to keep the tab open.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../../gradify.config.js";
import { cloudConfigured, loadSupabase } from "../data/store.js";
import { Game, buildQuestions, makeCode, normCode, cleanName, MAX_PLAYERS } from "../live/game.js";
import { realtimeTransport } from "../live/net.js";
import { startHost } from "../live/host.js";
import { joinGame, randomId } from "../live/player.js";

const SHAPES = [["▲", "#e21b3c"], ["◆", "#1368ce"], ["●", "#8a5f00"], ["■", "#26890c"], ["★", "#8e24aa"], ["♥", "#00897b"]];
const btn = (label, attrs = "", primary = false) => `<button type="button" class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const head = (title, sub, back = "#/cards") => `<header class="sup-head"><a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("sparkles")}${esc(title)}</span>${sub ? `<p class="sub">${sub}</p>` : ""}</header>`;
const CSS = `<style>.lg-code{font:800 clamp(40px,12vw,96px)/1 ui-monospace,monospace;letter-spacing:.12em;margin:.2em 0}.lg-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px;margin:16px 0}.lg-opt{display:flex;gap:12px;align-items:center;min-height:64px;padding:14px 18px;border:0;border-radius:14px;color:#fff;font-family:inherit;font-weight:600;font-size:clamp(17px,3.6vw,24px);line-height:1.25;text-align:left;cursor:pointer}.lg-opt[disabled]{filter:brightness(.6);cursor:default}.lg-opt.right{outline:4px solid #fff;box-shadow:0 0 0 7px #26890c}.lg-opt b{font-size:1.4em}.lg-bar{height:10px;border-radius:5px;background:rgba(127,127,127,.25);overflow:hidden}.lg-bar i{display:block;height:100%;background:var(--accent,#6c5ce7);transition:width .2s linear}.lg-chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.lg-chip{padding:6px 12px;border-radius:999px;background:rgba(127,127,127,.18)}.lg-chip button{border:0;background:none;cursor:pointer;margin-left:6px;color:inherit}.lg-board{list-style:none;padding:0;margin:12px 0;display:grid;gap:6px}.lg-board li{display:flex;justify-content:space-between;padding:10px 14px;border-radius:10px;background:rgba(127,127,127,.14)}.lg-big{font-family:inherit;font-weight:700;font-size:clamp(22px,5vw,34px);line-height:1.2;margin:.4em 0}.lg-count{display:flex;gap:6px;align-items:end;height:90px;margin:8px 0}.lg-count span{flex:1;text-align:center;font-size:.85em}.lg-count i{display:block;border-radius:6px 6px 0 0;margin-bottom:2px}</style>`;

let teardown = [];
const dispose = () => { teardown.forEach((f) => { try { f(); } catch { /* already gone */ } }); teardown = []; };

async function anonClient() {
  if (!cloudConfigured() || !(await loadSupabase())) throw new Error("Live games need Gradify's online service, which isn't available here.");
  return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}
const joinLink = (code) => `${location.origin}${location.pathname.replace(/[^/]*$/, "")}app.html#/live/join/${code}`;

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
      const { questions, reason } = buildQuestions(cards, { count: Number($("#lv-n").value) });
      if (!questions.length) { status.textContent = reason || "That set can't make a quiz."; return; }
      const code = makeCode(), client = await anonClient(), transport = await realtimeTransport(client, code);
      const game = new Game({ questions, limitMs: Number($("#lv-t").value) * 1000 });
      runHost(view, c, { game, code, transport });
    } catch (err) { status.textContent = err.message || "Couldn't start the game."; }
  });
}

export function runHost(view, c, { game, code, transport }) {
  let host, tick = null;
  const $ = (s) => view.querySelector(s);
  const draw = () => {
    clearInterval(tick); const st = host.status(), q = game.current;
    if (st.phase === "lobby") {
      view.innerHTML = `${CSS}<section class="sup live">${head("Live quiz", "", "#/live")}<div class="panel glass" style="text-align:center"><p>Join at <b>${esc(joinLink(code).replace(/^https?:\/\//, ""))}</b> or open Gradify, choose Live quiz and enter</p><div class="lg-code" aria-label="Game code ${esc(code.split("").join(" "))}">${esc(code)}</div>
        <p>${btn("Copy the link", 'data-act="copy"')}</p><h3>${st.players.length} player${st.players.length === 1 ? "" : "s"} <small>(up to ${MAX_PLAYERS})</small></h3><div class="lg-chips" aria-live="polite">${st.players.map((n) => `<span class="lg-chip">${esc(n)}<button type="button" data-kick="${esc(n)}" aria-label="Remove ${esc(n)}">×</button></span>`).join("") || "<span class='sub'>Waiting for players…</span>"}</div>
        <p>${btn("Start the quiz", `data-act="start" ${st.players.length ? "" : "disabled"}`, true)} ${btn("Cancel", 'data-act="end"')}</p></div></section>`;
    } else if (st.phase === "question") {
      view.innerHTML = `${CSS}<section class="sup live">${head(`Question ${st.q + 1} of ${st.total}`, "", "#/live")}<div class="panel glass"><div class="lg-bar" role="progressbar" aria-label="Time left"><i id="lg-time" style="width:100%"></i></div><p class="lg-big">${esc(q.prompt)}</p><div class="lg-opts">${q.options.map((o, i) => `<div class="lg-opt" style="background:${SHAPES[i][1]}"><b aria-hidden="true">${SHAPES[i][0]}</b>${esc(o)}</div>`).join("")}</div><p id="lg-ans" aria-live="polite">${st.answered} of ${st.players.length} answered</p><p>${btn("Show the answer now", 'data-act="close"')}</p></div></section>`;
      const t0 = Date.now(); tick = setInterval(() => { const left = Math.max(0, 1 - (Date.now() - t0) / game.limitMs), el = $("#lg-time"); if (el) el.style.width = `${left * 100}%`; }, 200);
    } else if (st.phase === "reveal") {
      const r = game.last, max = Math.max(1, ...r.counts);
      view.innerHTML = `${CSS}<section class="sup live">${head(`Question ${r.i + 1} of ${st.total}`, "", "#/live")}<div class="panel glass"><p class="lg-big">${esc(q.prompt)}</p><div class="lg-opts">${q.options.map((o, i) => `<div class="lg-opt ${i === r.answer ? "right" : ""}" style="background:${SHAPES[i][1]};${i === r.answer ? "" : "filter:brightness(.55) saturate(.6)"}"><b aria-hidden="true">${SHAPES[i][0]}</b>${esc(o)}${i === r.answer ? " ✓" : ""}</div>`).join("")}</div>
        <div class="lg-count" aria-label="How many chose each option">${r.counts.map((n, i) => `<span><i style="height:${Math.round((n / max) * 70)}px;background:${SHAPES[i][1]}"></i>${n}</span>`).join("")}</div>
        <h3>Leaderboard</h3><ol class="lg-board">${r.board.map((b) => `<li><span>${b.rank}. ${esc(b.name)}</span><b>${b.score}</b></li>`).join("")}</ol><p>${btn(r.last ? "Finish" : "Next question", 'data-act="next"', true)}</p></div></section>`;
    } else {
      const top = host.status().board, hard = game.hardest();
      view.innerHTML = `${CSS}<section class="sup live">${head("Game over", "", "#/live")}<div class="panel glass"><h2>${top[0] ? `${esc(top[0].name)} wins with ${top[0].score}` : "Finished"}</h2><ol class="lg-board">${top.slice(0, 10).map((b) => `<li><span>${b.rank}. ${esc(b.name)}</span><b>${b.score} <small>(${b.correct}/${st.total})</small></b></li>`).join("")}</ol>
        ${hard.length ? `<h3>Hardest questions</h3><ul>${hard.map((h) => `<li>${esc(h.prompt)} → <b>${esc(h.answer)}</b> (${h.pct}% right)</li>`).join("")}</ul><p class="sub">These are the ones to go over together.</p>` : ""}<p>${btn("Play again", 'data-act="again"', true)} ${btn("Close", 'data-act="end"')}</p></div></section>`;
    }
  };
  host = startHost({ game, transport, code, onChange: draw });
  const stop = () => { try { host.end(); } catch { /* already ended */ } clearInterval(tick); };
  teardown.push(stop);
  window.addEventListener("hashchange", function leave() { if (!/^#\/live\/?$/.test(location.hash)) { stop(); window.removeEventListener("hashchange", leave); } });
  window.addEventListener("beforeunload", stop);
  view.onclick = (e) => {
    const k = e.target.closest("[data-kick]"); if (k) { host.kick(k.dataset.kick); return; }
    const a = e.target.closest("[data-act]")?.dataset.act; if (!a) return;
    if (a === "start") host.start(); else if (a === "close") host.closeQuestion(); else if (a === "next") host.next();
    else if (a === "copy") navigator.clipboard?.writeText(joinLink(code));
    else if (a === "end") { stop(); location.hash = "#/live"; }
    else if (a === "again") { stop(); renderHostSetup(view, c); }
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
    status.textContent = "Joining…";
    try {
      const transport = await realtimeTransport(await anonClient(), code);
      const player = joinGame({ transport, code, name, pid: randomId(), onState: (s) => drawPlayer(view, player, s) });
      globalThis.__gradifyPlayer = player; teardown.push(() => { player.leave(); globalThis.__gradifyPlayer = null; }); window.addEventListener("hashchange", function leave() { player.leave(); window.removeEventListener("hashchange", leave); });
    } catch (err) { status.textContent = err.message || "Couldn't join."; }
  });
}

export function drawPlayer(view, player, s) {
  const wrap = (inner) => { view.innerHTML = `${CSS}<section class="sup live" aria-live="polite">${head(`Game · ${esc(s.name || "")}`, "", "#/live")}<div class="panel glass" style="text-align:center">${inner}</div></section>`; };
  switch (s.phase) {
    case "joining": return wrap("<p class='lg-big'>Joining…</p>");
    case "refused": return wrap(`<p class="lg-big">${esc(s.reason)}</p><p><a class="btn btn-ghost pp-btn" href="#/live">Back</a></p>`);
    case "lobby": return wrap(`<p class="lg-big">You're in, ${esc(s.name)}!</p><p>Watch the screen: the game starts when the host presses start.</p><div class="lg-chips">${(s.players || []).map((n) => `<span class="lg-chip">${esc(n)}</span>`).join("")}</div>`);
    case "question": return wrap(`<p class="sub">Question ${s.i + 1} of ${s.total}</p><p class="lg-big">${esc(s.prompt)}</p><div class="lg-opts">${s.options.map((o, i) => `<button type="button" class="lg-opt" data-pick="${i}" style="background:${SHAPES[i][1]}"><b aria-hidden="true">${SHAPES[i][0]}</b>${esc(o)}</button>`).join("")}</div>`);
    case "answered": return wrap(`<p class="lg-big">Locked in ✓</p><p>${esc(s.options?.[s.picked] ?? "")}</p><p class="sub">Waiting for everyone…</p>`);
    case "reveal": { const r = s.result; return wrap(!r ? `<p class="lg-big">Time's up</p>` : r.right ? `<p class="lg-big">Correct! +${r.gain}</p><p>${r.streak > 1 ? `${r.streak} in a row · ` : ""}You're ${ordinal(r.rank)} with ${r.score}.</p>` : `<p class="lg-big">${r.picked == null ? "Too slow" : "Not this time"}</p><p>The answer was <b>${esc(s.options?.[s.answer] ?? "")}</b>.</p><p>You're ${ordinal(r.rank)} with ${r.score}.</p>`); }
    case "done": { const r = s.result; return wrap(`<p class="lg-big">${r ? `You finished ${ordinal(r.rank)}!` : "That's the game"}</p>${r ? `<p>${r.score} points · ${r.correct} of ${s.total} right</p>` : ""}<ol class="lg-board">${(s.board || []).slice(0, 5).map((b) => `<li><span>${b.rank}. ${esc(b.name)}</span><b>${b.score}</b></li>`).join("")}</ol><p><a class="btn btn-primary pp-btn" href="#/live">Done</a></p>`); }
    case "ended": return wrap(`<p class="lg-big">${esc(s.reason)}</p>${s.canRejoin ? `<p>${btn("I'm still playing: rejoin", 'data-rejoin')}</p>` : ""}<p><a href="#/live">Leave</a></p>`);
  }
}
const ordinal = (n) => { const s = ["th", "st", "nd", "rd"], v = n % 100; return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`; };

// the player's taps (one listener on the page: the screen is redrawn on every message)
document.addEventListener("click", (e) => {
  const pick = e.target.closest?.("[data-pick]"), re = e.target.closest?.("[data-rejoin]");
  if (!pick && !re) return;
  const p = globalThis.__gradifyPlayer; if (!p) return;
  if (pick) p.answer(Number(pick.dataset.pick)); else p.rejoin();
});
