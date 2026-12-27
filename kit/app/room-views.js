// Study Rooms (kit/live/room.js): #/room (make or join a room) and #/room/<code> (in it). Presence without performance:
// you see who is here as anonymous symbols, and whether each is focusing or resting. No names, no scores, no chat, nothing
// saved. Your own timer runs on your own phone; "Take a break" is always one tap and never counts against anyone.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../../gradify.config.js";
import { cloudConfigured, loadSupabase } from "../data/store.js";
import { publicOrigin, inApp } from "../core/origin.js";
import { makeCode, normCode } from "../live/game.js";
import { realtimeTransport } from "../live/net.js";
import { Room, MAX_MEMBERS } from "../live/room.js";
import { randomId } from "../live/player.js";
import { qrSvg } from "../wallet/qr.js";
import { haptic, keepAwake } from "../native/bridge.js";

const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs) ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const head = (title, sub) => `<header class="sup-head"><a class="sup-back" href="#/cards" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("people")}${esc(title)}</span><h1 id="rm-h">${esc(title)}</h1><p class="sub">${esc(sub)}</p></header>`;
const joinLink = (code) => `${publicOrigin()}${inApp() ? "/" : location.pathname.replace(/[^/]*$/, "")}app.html#/room/${code}`;
export const clock = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

let teardown = [];
const dispose = () => { teardown.forEach((f) => { try { f(); } catch { /* gone */ } }); teardown = []; };

async function anonClient() {
  if (!cloudConfigured() || !(await loadSupabase())) throw new Error("Study rooms need Gradify's online service, which isn't available here.");
  return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}

export async function renderRoom(view, c, arg) {
  dispose();
  const code = normCode(arg);
  if (code) return renderInside(view, code);
  view.innerHTML = `${STYLE}<section class="sup room" aria-labelledby="rm-h">${head("Study room", "Work alongside other people, quietly. You see who is here as a symbol and whether they are focusing or resting. No names, no scores, no chat: nobody is watching your work.")}
    <div class="panel glass"><h3>Start a room</h3><p class="sub">You get a code to share with a friend or classmate. Up to ${MAX_MEMBERS} people. Nothing is saved.</p><p>${btn("Start a room", 'id="rm-new"', true)}</p></div>
    <div class="panel glass"><h3>Joining a room?</h3><form id="rm-join"><label class="field"><span>Room code</span><input id="rm-code" autocomplete="off" autocapitalize="characters" maxlength="9" placeholder="e.g. K7M2QX"></label><p>${btn("Join", 'type="submit"', true)}</p><p id="rm-msg" class="sub" aria-live="polite"></p></form></div>
    <p class="sub">Rest is part of studying. "Take a break" is always one tap, and a break is never counted against anyone.</p></section>`;
  view.querySelector("#rm-new").addEventListener("click", () => { location.hash = `#/room/${makeCode()}`; });
  view.querySelector("#rm-join").addEventListener("submit", (e) => { e.preventDefault(); const k = normCode(view.querySelector("#rm-code").value); if (!k) { view.querySelector("#rm-msg").textContent = "That isn't a room code: it's six letters and numbers."; return; } location.hash = `#/room/${k}`; });
}

async function renderInside(view, code) {
  view.innerHTML = `<section class="sup room" aria-labelledby="rm-h">${head("Study room", "Connecting…")}</section>`;
  let transport;
  try { transport = await realtimeTransport(await anonClient(), code, { prefix: "room" }); }
  catch (err) { view.innerHTML = `<section class="sup room">${head("Study room", err.message || "Couldn't connect.")}<p>${btn("Back", 'onclick="history.back()"')}</p></section>`; return; }
  const room = new Room({ transport, id: randomId(), onChange: () => draw() });
  let release = null, focusMin = 25, tick = null;
  keepAwake().then((r) => { release = r; }).catch(() => {});
  room.join();
  teardown.push(() => { room.leave(); clearInterval(tick); try { release?.(); } catch { /* ok */ } });

  const dot = (m) => `<li class="rm-m ${m.phase}${m.you ? " you" : ""}" aria-label="${m.you ? "You" : "Someone"}, ${m.phase === "focus" ? "focusing" : "on a break"}"><span class="rm-sym" style="--c:${m.symbol[1]}" aria-hidden="true">${m.symbol[0]}</span><small>${m.you ? "You" : ""} ${m.phase === "focus" ? "focusing" : "resting"}</small></li>`;
  function draw() {
    if (room.full()) { room.leave(); view.innerHTML = `<section class="sup room">${head("Study room", `This room has ${MAX_MEMBERS} people, which is its limit. Start another with a new code.`)}<p>${btn("Start a room", 'onclick="location.hash=\'#/room\'"', true)}</p></section>`; return; }
    const ms = room.members(), me = ms[0], left = focusMin * 60_000 - (Date.now() - me.since);
    view.innerHTML = `${STYLE}<section class="sup room" aria-labelledby="rm-h">${head("Study room", `${ms.length === 1 ? "Just you so far. Share the code and work side by side." : `${ms.length} people here.`}`)}
      <div class="panel glass rm-me"><p class="rm-time" role="timer" aria-live="off">${me.phase === "focus" ? (left > 0 ? clock(left) : "Nice work") : "Resting"}</p>
        <p class="sub">${me.phase === "focus" ? `A ${focusMin}-minute focus block. Stop whenever you like.` : "Take as long as you need."}</p>
        <p>${me.phase === "focus" ? btn("Take a break", 'data-phase="break"', true) : btn("Back to focus", 'data-phase="focus"', true)} ${btn("Leave", 'data-leave')}</p>
        <label class="field"><span>Focus length</span><select id="rm-len">${[15, 25, 45].map((n) => `<option value="${n}" ${n === focusMin ? "selected" : ""}>${n} minutes</option>`).join("")}</select></label></div>
      <ul class="rm-list" aria-label="Who is here">${ms.map(dot).join("")}</ul>
      <div class="panel glass"><h3>Room code <b class="rm-code">${esc(code)}</b></h3><div class="rm-qr" aria-hidden="true">${qrSvg(joinLink(code), { label: "QR code to join this room", size: 140 })}</div>
        <p>${btn("Share the link", 'data-share')}</p></div></section>`;
    view.querySelectorAll("[data-phase]").forEach((b) => b.addEventListener("click", () => { haptic("tap"); room.setPhase(b.dataset.phase); }));
    view.querySelector("[data-leave]").addEventListener("click", () => { room.leave(); location.hash = "#/room"; });
    view.querySelector("#rm-len").addEventListener("change", (e) => { focusMin = Number(e.target.value); draw(); });
    view.querySelector("[data-share]").addEventListener("click", async () => {
      const url = joinLink(code);
      try { if (navigator.share) { await navigator.share({ title: "Study with me", text: "Join my study room on Gradify:", url }); return; } } catch { return; }
      try { await navigator.clipboard.writeText(url); view.querySelector("[data-share]").textContent = "Link copied"; } catch { /* no clipboard */ }
    });
  }
  draw();
  tick = setInterval(() => { const el = view.querySelector(".rm-time"); const me = room.members()[0]; if (el && me.phase === "focus") { const left = focusMin * 60_000 - (Date.now() - me.since); el.textContent = left > 0 ? clock(left) : "Nice work"; } }, 1000);
}

const STYLE = `<style>.room .field{display:grid;gap:6px;margin:10px 0}.room .field input,.room .field select{min-height:48px;padding:0 14px;border-radius:12px;border:1px solid var(--line-strong);background:var(--inset,transparent);color:var(--fg);font:16px var(--sans)}.room .rm-list{list-style:none;display:flex;flex-wrap:wrap;gap:12px;padding:0;margin:16px 0}.rm-m{display:grid;justify-items:center;gap:4px;min-width:72px;font-size:12px;color:var(--mute)}.rm-sym{width:48px;height:48px;border-radius:16px;display:grid;place-items:center;font-size:22px;color:#fff;background:var(--c);box-shadow:0 8px 20px -10px var(--c)}.rm-m.break .rm-sym{opacity:.45}.rm-m.you .rm-sym{outline:3px solid var(--fg);outline-offset:2px}.rm-time{font:800 56px var(--sans);letter-spacing:-.03em;margin:0}.rm-code{letter-spacing:.14em;font-family:ui-monospace,monospace}.rm-qr{width:140px;margin:8px 0}@media(prefers-reduced-motion:reduce){.room *{transition:none!important;animation:none!important}}</style>`;
