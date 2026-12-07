// The dots stream (app.html#/community/stream): check-ins people chose to share, with props, profiles and hobby clubs.
// Data and rules: supabase/migrations/20261206120000_dots_social.sql. Cards and profiles: kit/game/stream.js.
// Posting happens on the dots board, where the habits are (kit/game/dots-view.js); this is where you read and cheer.
import { icon } from "../core/icons.js";
import { esc } from "../core/text.js";
import { confirmDestructive, openDrawer } from "../ui/overlay.js";
import { cardHtml, profileHtml, CLUBS, avatar, streamCss, adoptHabit, liveHtml, slipHtml, spotlightHtml, stampsHtml, seasonHtml, mosaicHtml, withPacer, PACES } from "../game/stream.js";
import { TRACKERS } from "../game/dots.js";
// a card-shaped placeholder while the stream loads (no spinner, no layout jump)
const skel = (n = 3) => `<div class="st-skels" aria-busy="true" aria-label="Loading">${Array.from({ length: n }, () => `<div class="st-card st-skel"><i class="a"></i><i class="l w60"></i><i class="l w40"></i><i class="b"></i></div>`).join("")}</div>`;

const BLOCKED = "gradify.community.blocked";
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* fine */ } };
const SCOPE = "gradify.stream.scope", STARTER = "gradify.stream.starter", DOTS = "gradify.dots";
// the one-tap starters: habits nearly everyone has, shared with friends in a tap
const STARTERS = ["hours", "workout", "water", "sleep"];

/** C: { db, me, body, toast } from the community page */
export async function renderStream(C) {
  streamCss();
  const say = (m, o) => C.toast(esc(m), o);   // the page's toast takes HTML; everything here is text
  let scope = read(SCOPE, "following"), rows = [], more = false, verified = false, sharesAny = true;
  const blocked = new Set(read(BLOCKED, []));
  C.body.innerHTML = `<div class="st">
    <div class="st-top"><nav class="seg-chips st-scope" aria-label="Whose dots">
      <button type="button" class="chip" data-scope="following">${icon("people")}Following</button><button type="button" class="chip" data-scope="community">${icon("globe")}Community</button><button type="button" class="chip" data-scope="clubs">${icon("award")}Clubs</button>
      ${CLUBS.map(([k, n, ic]) => `<button type="button" class="chip" data-scope="club:${k}">${icon(ic)}${esc(n)}</button>`).join("")}</nav>
      <a class="st-post" href="/journey.html#dots">${icon("sparkles")}<span>Post a dot</span></a></div>
    <div class="st-livebox"></div>
    <div class="st-slipbox"></div>
    <div class="st-starter"></div>
    <div class="st-club"></div>
    <div class="st-list" aria-live="polite">${skel()}</div>
    <button type="button" class="btn btn-ghost lg btn-sm st-moreb" hidden><span>Show older</span></button>
    <p class="sub st-rules">${icon("lock")}Only habits you share show here, and only to who you chose. Rate my day, Did I cry today? and Period never leave your device.</p></div>`;
  const list = C.body.querySelector(".st-list"), moreB = C.body.querySelector(".st-moreb"), club = C.body.querySelector(".st-club"), starter = C.body.querySelector(".st-starter");
  // friends in a study session right now (kit/game/live.js); quietly nothing if the table isn't there yet
  const liveBox = C.body.querySelector(".st-livebox"), drawLive = async () => {
    if (!liveBox.isConnected) return clearInterval(liveTick);
    const [{ data, error }, ch] = await Promise.all([C.db.rpc("dot_live_now"), C.db.rpc("dot_live_cheers_now")]);
    const cheers = ch.error ? null : new Map((ch.data || []).map((r) => [r.user_id, r]));
    liveBox.innerHTML = error ? "" : liveHtml(data || [], { cheers });
  };
  // slipstreams open to you right now (the third migration): quietly nothing until it's there
  const slipBox = C.body.querySelector(".st-slipbox"), drawSlip = async () => {
    if (!slipBox.isConnected) return;
    const { data, error } = await C.db.rpc("dot_slipstreams"); slipBox.innerHTML = error ? "" : slipHtml(data || []);
  };
  setInterval(() => slipBox.isConnected && drawSlip(), 120000); drawSlip();
  const liveTick = setInterval(drawLive, 60000); drawLive();
  // until someone shares a habit, a card at the top shares one in a tap (dismissible, and gone once they share)
  const drawStarter = () => {
    starter.innerHTML = sharesAny || read(STARTER, false) ? "" : `<article class="st-empty st-first"><button type="button" class="st-x" data-starter-x aria-label="Dismiss">${icon("x")}</button>
      ${icon("sparkles")}<b>Share your first dot</b><p>Every habit starts as just you, so the stream is quiet until people share. Pick one to share with friends: post it after you check in.</p>
      <div class="st-starters">${STARTERS.map((id) => `<button type="button" class="chip" data-starter="${id}">${icon(TRACKERS[id].icon)}${esc(TRACKERS[id].name)}</button>`).join("")}</div></article>`;
  };
  C.db.from("dot_sharing").select("tracker").then(({ data, error }) => { sharesAny = !!error || (data || []).length > 0; drawStarter(); });

  // the first dot: how the stream fills, in three steps, while it's quiet
  const firstDot = `<ol><li>Open a habit on your <a href="/journey.html#dots">dots board</a>: study, reading, a workout.</li><li>Set <b>Who sees it</b> to Friends or Community.</li><li>Check in, then tap <b>Post</b>.</li></ol>`;
  const empty = () => scope === "following"
    ? `<div class="st-empty">${icon("people")}<b>Nothing from friends yet</b><p>Follow friends with their friend code on <a href="#/community/friends">Friends</a>, or see <button type="button" class="linkish" data-scope="community">the whole community</button>. Or share your first dot:</p>${firstDot}<a class="btn btn-light lg btn-sm" href="/journey.html#dots"><span>Share your first dot</span></a></div>`
    : `<div class="st-empty">${icon("sparkles")}<b>Be the first dot here</b><p>Every habit starts as just you. Share one and it shows up here:</p>${firstDot}<a class="btn btn-light lg btn-sm" href="/journey.html#dots"><span>Share your first dot</span></a></div>`;
  const draw = () => {
    if (scope === "clubs") { C.body.querySelectorAll("[data-scope]").forEach((b) => b.closest(".st-scope") && b.setAttribute("aria-pressed", String(b.dataset.scope === scope))); return; }
    const shown = rows.filter((p) => !blocked.has(p.user_id));
    list.innerHTML = shown.length ? shown.map((p) => cardHtml(p)).join("") : empty();
    moreB.hidden = !more;
    C.body.querySelectorAll("[data-scope]").forEach((b) => b.closest(".st-scope") && b.setAttribute("aria-pressed", String(b.dataset.scope === scope)));
  };
  // every club as a stacked deck of cards, like a wallet: the ones you're in on top; a tap opens one
  async function clubDeck() {
    const { data } = await C.db.from("dot_club_members").select("club");
    const mine = new Set((data || []).map((r) => r.club)), order = [...CLUBS].sort((a, b) => mine.has(b[0]) - mine.has(a[0]));
    list.innerHTML = `<div class="st-deck" role="list">${order.map(([k, n, ic], i) => `<button type="button" role="listitem" class="st-dcard${mine.has(k) ? " in" : ""}" data-scope="club:${k}" style="--k:${i};--c:${["#5b55f0", "#9a4dcc", "#1f9d68", "#2f7cf6", "#f0643f", "#12a2a8"][i % 6]}">
      <span class="st-hab">${icon(ic)}</span><span class="st-dtext"><b>${esc(n)}</b><small>${mine.has(k) ? "You're in" : "Join to show on its weekly board"}</small></span>${icon("route")}</button>`).join("")}</div>
      <p class="sub st-rules">${icon("award")}Clubs count days, not hours, and reset every Monday, so the top is always within reach.</p>`;
    moreB.hidden = true;
  }
  async function load(older = false) {
    if (scope === "clubs") return clubDeck();
    const before = older && rows.length ? rows.at(-1).created_at : null;
    const { data, error } = await C.db.rpc("dot_feed", { p_scope: scope, p_before: before });
    if (error) { list.innerHTML = /dot_feed|schema cache|42883/.test(`${error.code} ${error.message}`) ? `<p class="sub">The dots stream is being switched on. Try again in a few minutes.</p>` : `<p class="sub">${esc(error.message)}</p>`; return; }
    rows = older ? [...rows, ...data] : data; more = data.length === 30; draw();
    // whose slipstream each post rode in (the third migration; nothing before it)
    if (data.length) C.db.rpc("dot_post_extras", { p_ids: data.map((r) => Number(r.id)) }).then(({ data: ex, error: e2 }) => {
      if (e2 || !ex?.length) return; const by = new Map(ex.map((x) => [Number(x.id), x.slip_name]));
      for (const r of rows) if (by.has(Number(r.id))) r.slip_name = by.get(Number(r.id));
      draw();
    });
  }
  // the Pacer: a steady rabbit on the weekly board (3, 5 or 7 days a week, or none), chosen on this device
  const PACE = "gradify.stream.pacer";
  const pacerPace = () => { const v = read(PACE); return typeof v === "number" && (v === 0 || PACES.includes(v)) ? v : 5; };
  async function clubHead() {
    if (!scope.startsWith("club:")) { club.innerHTML = ""; return; }
    const slug = scope.slice(5), [, name, ic] = CLUBS.find(([k]) => k === slug) || [];
    const [{ data: mine }, { data: board }, spot, weeks] = await Promise.all([C.db.from("dot_club_members").select("club").eq("club", slug), C.db.rpc("dot_club_board", { p_club: slug, p_verified: verified }),
      C.db.rpc("dot_club_spotlight", { p_club: slug }), C.db.rpc("dot_club_weeks", { p_club: slug })]);
    const joined = (mine || []).length > 0, pace = pacerPace(), top = withPacer((board || []).filter((r) => r.days_week || r.days_90 || r.me).slice(0, 10), pace);
    // the 90-day pillars: the three most consistent members over the last 90 days
    const pillars = [...(board || [])].filter((r) => r.days_90 > 0).sort((a, b) => b.days_90 - a.days_90).slice(0, 3);
    club.innerHTML = `<article class="st-clubc"><header><span class="st-hab">${icon(ic)}</span><div><h3>${esc(name)}</h3><small>${joined ? "You're in" : "Days, not hours"} · ${(board || []).length} on the board · resets every Monday</small></div>
      <button type="button" class="btn ${joined ? "btn-ghost" : "btn-light"} lg btn-sm" data-join="${joined ? "leave" : "join"}"><span>${joined ? "Leave" : "Join the club"}</span></button></header>
      ${weeks.error ? "" : `${seasonHtml(weeks.data || [])}${stampsHtml(weeks.data || [])}${mosaicHtml(weeks.data || [], { club: slug })}`}${spot.error ? "" : spotlightHtml(spot.data || [])}
      ${pillars.length ? `<div class="st-pillars"><h4>${icon("award")}90-day pillars</h4><ol>${pillars.map((r, i) => `<li>${avatar(r.user_id, r.display_name)}<span><b>${esc(r.display_name)}${r.me ? " (you)" : ""}</b><small>${i === 0 ? "Pillar · " : ""}${r.days_90} of 90 days</small></span></li>`).join("")}</ol></div>` : ""}
      <div class="st-bhead"><h4>This week</h4><div class="seg-chips st-pseg" role="group" aria-label="The Pacer's pace">${[...PACES, 0].map((p) => `<button type="button" class="chip" data-pace="${p}" aria-pressed="${p === pace}">${p ? `${p}/wk` : "No pacer"}</button>`).join("")}</div><div class="seg-chips st-vseg" role="group" aria-label="Which days count"><button type="button" class="chip" data-verified="0" aria-pressed="${!verified}">All days</button><button type="button" class="chip" data-verified="1" aria-pressed="${verified}">${icon("check")}Verified only</button></div></div>
      ${top.length ? `<ol class="st-board">${top.map((r, i) => r.pacer ? `<li class="st-pacer"><span class="st-rank">${icon("route")}</span><span class="st-pav" aria-hidden="true">${icon("flame")}</span><b>Pacer<small>${r.pace} days a week, steady</small></b><span class="st-dots" aria-label="${r.days_week} of 7 days this week">${Array.from({ length: 7 }, (_, k) => `<i class="${k < r.days_week ? "on" : ""}"></i>`).join("")}</span></li>` : `<li class="${r.me ? "me" : ""}"><span class="st-rank">${i + 1 - top.slice(0, i).filter((x) => x.pacer).length}</span>${avatar(r.user_id, r.display_name)}<b>${esc(r.display_name)}${r.me ? " (you)" : ""}</b><span class="st-dots" aria-label="${r.days_week} of 7 days this week">${Array.from({ length: 7 }, (_, k) => `<i class="${k < r.days_week ? "on" : ""}"></i>`).join("")}</span></li>`).join("")}</ol>`
        : `<p class="sub">${verified ? "No verified days this week yet. A post is verified when Gradify activity, like a lesson or a review, backs it up." : joined ? "No one has posted to this club this week. Post a check-in and you're top." : "Join to show on this week's board. It counts days, not hours, so everyone can be on top."}</p>`}</article>`;
  }
  const go = (s) => { scope = s; write(SCOPE, s); rows = []; list.innerHTML = skel(); draw(); load(); clubHead(); };

  async function openProfile(uid) {
    const d = openDrawer({ title: "Profile", body: skel(1), label: "Profile" });
    const box = d.box?.querySelector(".gx-body") || d.box;
    const paint = async () => {
      const { data: pr, error } = await C.db.rpc("dot_profile", { p_user: uid });
      if (error) { box.innerHTML = `<p class="sub">${esc(error.message)}</p>`; return; }
      box.innerHTML = profileHtml(pr) + (pr && !pr.me ? `<div class="row-actions st-follow"><button type="button" class="btn ${pr.following ? "btn-ghost" : "btn-light"} lg btn-sm" data-follow="${pr.following ? "off" : "on"}"><span>${pr.following ? "Unfollow" : "Follow"}</span></button>
        <small class="sub">${pr.friends ? "You follow each other, so you see what they share with friends." : pr.following ? "When they follow you back, you'll see what they share with friends." : "Following shows their community posts in your stream."}</small></div>` : "");
    };
    box.addEventListener("click", async (e) => {
      const f = e.target.closest("[data-follow]");
      if (f) { f.disabled = true; const r = f.dataset.follow === "on" ? await C.db.from("follows").insert({ followee: uid }) : await C.db.from("follows").delete().eq("followee", uid); if (r.error) say(r.error.message); await paint(); return; }
      act(e, box);
    });
    paint();
  }

  async function act(e, scopeEl) {
    const k = e.target.closest("[data-kudos]");
    if (k) {
      const id = Number(k.dataset.kudos), on = k.getAttribute("aria-pressed") === "true", p = rows.find((x) => Number(x.id) === id);
      const r = on ? await C.db.from("dot_kudos").delete().eq("post_id", id).eq("user_id", C.me.user_id) : await C.db.from("dot_kudos").insert({ post_id: id });
      if (r.error) { say(r.error.message); return; }
      if (p) { p.kudoed = !on; p.kudos = Number(p.kudos) + (on ? -1 : 1); }
      const n = (p?.kudos ?? Number(k.querySelector("b")?.textContent || 0) + (on ? -1 : 1));
      k.setAttribute("aria-pressed", String(!on)); k.classList.toggle("pop", !on);
      k.innerHTML = `${icon("flame")}<span>${on ? "Give props" : "Props given"}</span>${n > 0 ? `<b>${n}</b>` : ""}`;
      if (!on) navigator.vibrate?.(12);
      return;
    }
    const del = e.target.closest("[data-del]");
    if (del) {
      if (!(await confirmDestructive({ title: "Delete this post?", body: "It goes from the stream. The dot stays on your board.", confirm: "Delete the post" }))) return;
      const { error } = await C.db.from("dot_posts").delete().eq("id", Number(del.dataset.del)); if (error) { say(error.message); return; }
      rows = rows.filter((x) => Number(x.id) !== Number(del.dataset.del)); del.closest(".st-card")?.remove(); draw(); return;
    }
    const rep = e.target.closest("[data-report]");
    if (rep) {
      if (!(await confirmDestructive({ title: "Report this post?", body: "Three reports hide a post for everyone. Report anything unkind, unsafe or fake.", confirm: "Report" }))) return;
      const { error } = await C.db.from("dot_post_reports").insert({ post_id: Number(rep.dataset.report) });
      say(error ? (/duplicate|23505/.test(`${error.code} ${error.message}`) ? "You've reported this already." : error.message) : "Reported. Thank you for keeping Gradify kind."); return;
    }
    const bl = e.target.closest("[data-block]");
    if (bl) {
      if (!(await confirmDestructive({ title: "Block this person?", body: "You won't see their posts or messages on this device.", confirm: "Block" }))) return;
      blocked.add(bl.dataset.block); write(BLOCKED, [...blocked]); draw(); scopeEl?.closest(".gx-drawer")?.querySelector("[data-gx-close]")?.click(); return;
    }
    const tr = e.target.closest("[data-track]");
    if (tr) {
      const r = adoptHabit(read(DOTS, {}), { tracker: tr.dataset.track, habit: tr.dataset.th, icon: tr.dataset.ti, hue: tr.dataset.tc });
      if (!r.id) { say("That one can't be added."); return; }
      if (r.added) write(DOTS, r.D);
      tr.disabled = true; tr.innerHTML = `${icon("check")}<span>${r.added ? "Tracking" : "Already yours"}</span>`;
      say(r.added ? `${r.name} is on your dots board now. Check in there each day.` : `${r.name} is already on your dots board.`, { action: { label: "Open my dots", run: () => { location.href = "/journey.html#dots"; } } });
      return;
    }
    const who = e.target.closest("[data-profile]");
    if (who) openProfile(who.dataset.profile);
  }

  C.body.addEventListener("click", (e) => {
    const s = e.target.closest("[data-scope]"); if (s) { go(s.dataset.scope); return; }
    const ch = e.target.closest("[data-cheer]");
    if (ch) {
      (async () => {
        ch.disabled = true;
        const { error } = await C.db.from("dot_live_cheers").insert({ to_user: ch.dataset.cheer });
        if (error) { say(/54000|ten minutes/.test(`${error.code} ${error.message}`) ? "You cheered them a moment ago." : error.message); drawLive(); return; }
        navigator.vibrate?.(12); ch.classList.add("pop"); ch.innerHTML = `${icon("flame")}<span>Cheered</span>`; say("Cheer sent. They'll see it on their session.");
      })();
      return;
    }
    const v = e.target.closest("[data-verified]"); if (v) { verified = v.dataset.verified === "1"; clubHead(); return; }
    const pc = e.target.closest("[data-pace]"); if (pc) { write(PACE, Number(pc.dataset.pace)); clubHead(); return; }
    if (e.target.closest("[data-starter-x]")) { write(STARTER, true); drawStarter(); return; }
    const st = e.target.closest("[data-starter]");
    if (st) {
      (async () => {
        const id = st.dataset.starter, t = TRACKERS[id]; st.disabled = true;
        const { error } = await C.db.from("dot_sharing").upsert({ user_id: C.me.user_id, tracker: id, audience: "friends", updated_at: new Date().toISOString() });
        if (error) { st.disabled = false; say(error.message); return; }
        const r = adoptHabit(read(DOTS, {}), { tracker: id }); if (r.added) write(DOTS, r.D);
        sharesAny = true; drawStarter();
        say(`${t.name} is shared with friends. Check in on your dots board, then tap Post.`, { action: { label: "Open my dots", run: () => { location.href = "/journey.html#dots"; } } });
      })();
      return;
    }
    const j = e.target.closest("[data-join]");
    if (j) { (async () => { const slug = scope.slice(5); const r = j.dataset.join === "join" ? await C.db.from("dot_club_members").insert({ club: slug }) : await C.db.from("dot_club_members").delete().eq("club", slug).eq("user_id", C.me.user_id); if (r.error) say(r.error.message); clubHead(); })(); return; }
    if (e.target.closest(".st-moreb")) { load(true); return; }
    act(e, null);
  });
  draw(); load(); clubHead();
}
