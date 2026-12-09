// The dots stream (app.html#/community/stream): check-ins people chose to share, with props, profiles and hobby clubs.
// Data and rules: supabase/migrations/20261206120000_dots_social.sql. Cards and profiles: kit/game/stream.js.
// Posting happens on the dots board, where the habits are (kit/game/dots-view.js); this is where you read and cheer.
import { icon } from "../core/icons.js";
import { esc } from "../core/text.js";
import { confirmDestructive, openDrawer } from "../ui/overlay.js";
import { cardHtml, profileHtml, CLUBS, avatar, streamCss, adoptHabit, liveHtml, haptic, slipHtml, spotlightHtml, stampsHtml, seasonHtml, mosaicHtml, withPacer, PACES } from "../game/stream.js";
import { TRACKERS } from "../game/dots.js";
import { nextSession, sessionHtml, duelHtml, hallHtml, shelfHtml, partnersHtml, SHELF_CLUBS, SHELF_KINDS, canRipple } from "../game/rivals.js";
// a card-shaped placeholder while the stream loads (no spinner, no layout jump)
const skel = (n = 3) => `<div class="st-skels" aria-busy="true" aria-label="Loading">${Array.from({ length: n }, () => `<div class="st-card st-skel"><i class="a"></i><i class="l w60"></i><i class="l w40"></i><i class="b"></i></div>`).join("")}</div>`;

const BLOCKED = "gradify.community.blocked";
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* fine */ } };
const SCOPE = "gradify.stream.scope", STARTER = "gradify.stream.starter", DOTS = "gradify.dots", FOLDS = "gradify.stream.folds", CTAB = "gradify.stream.ctab";
// what's folded away, kept between visits: { live, pacer, duo }
const folds = () => read(FOLDS, {}), setFold = (k, v) => write(FOLDS, { ...folds(), [k]: v });
// an address can open a club on a tab: #/community/stream?club=study&tab=season (from a push, a link, a share)
const hashQ = () => { const i = location.hash.indexOf("?"); return new URLSearchParams(i >= 0 ? location.hash.slice(i + 1) : ""); };
// the one-tap starters: habits nearly everyone has, shared with friends in a tap
const STARTERS = ["hours", "workout", "water", "sleep"];

/** C: { db, me, body, toast } from the community page */
export async function renderStream(C) {
  streamCss();
  const say = (m, o) => C.toast(esc(m), o);   // the page's toast takes HTML; everything here is text
  let scope = read(SCOPE, "following"), rows = [], more = false, verified = !!read("gradify.stream.verified", false), sharesAny = true;
  { const q = hashQ(), k = q.get("club"); if (k && CLUBS.some(([c]) => c === k)) { scope = `club:${k}`; write(SCOPE, scope); } const t = q.get("tab"); if (t && k) write(CTAB, { ...read(CTAB, {}), [k]: t === "this-week" ? "week" : t }); }
  const blocked = new Set(read(BLOCKED, []));
  // who you share something with, as you've seen them here: studying now, or on a club board with you (for picking a
  // duel or a partner); also picked: the clubs whose tab you chose this visit, which a live session then won't override
  const seen = new Map(), picked = new Set();
  C.body.innerHTML = `<div class="st">
    <div class="st-top"><nav class="st-scope st-mode" aria-label="Whose dots">
      <button type="button" data-scope="following">${icon("people")}<span>Following</span></button><button type="button" data-scope="community">${icon("globe")}<span>Community</span></button><button type="button" data-scope="clubs">${icon("award")}<span>Clubs</span></button></nav>
      <a class="st-post" href="/journey.html#dots">${icon("sparkles")}<span>Post a dot</span></a></div>
    <nav class="st-scope st-rail" aria-label="Clubs">${CLUBS.map(([k, n, ic]) => `<button type="button" class="chip" data-scope="club:${k}">${icon(ic)}${esc(n)}</button>`).join("")}</nav>
    <div class="st-livebox"></div>
    <div class="st-slipbox"></div>
    <div class="st-duo"></div>
    <div class="st-starter"></div>
    <div class="st-club"></div>
    <div class="st-list" aria-live="polite">${skel()}</div>
    <button type="button" class="btn btn-ghost lg btn-sm st-moreb" hidden><span>Show older</span></button>
    <details class="st-priv"><summary>${icon("lock")}Private by design</summary><p>Only habits you share show here, and only to who you chose. Rate my day, Did I cry today? and Period never leave your device.</p></details></div>`;
  const list = C.body.querySelector(".st-list"), moreB = C.body.querySelector(".st-moreb"), club = C.body.querySelector(".st-club"), starter = C.body.querySelector(".st-starter");
  // taps made with no connection (cheers, shelf changes) wait here and go when it's back
  const QK = "gradify.stream.queue", offline = (err) => (typeof navigator !== "undefined" && navigator.onLine === false) || /Failed to fetch|NetworkError|Load failed|network/i.test(err?.message || "");
  const queue = (a) => write(QK, [...read(QK, []), { ...a, at: Date.now() }].slice(-30));
  // your topics (your shelf titles, every club), for the "Same topic" cue; read once, again after a shelf change
  let myTopics = null;
  // friends in a study session right now (kit/game/live.js); quietly nothing if the table isn't there yet
  const liveBox = C.body.querySelector(".st-livebox"), drawLive = async () => {
    if (!liveBox.isConnected) return clearInterval(liveTick);
    const [{ data, error }, ch, ct, sh] = await Promise.all([C.db.rpc("dot_live_now"), C.db.rpc("dot_live_cheers_now"), C.db.rpc("dot_live_session_count"),
      myTopics ? { data: null } : C.db.from("dot_shelf").select("title").eq("user_id", C.me.user_id)]);
    if (!myTopics) myTopics = new Set(sh.error ? [] : (sh.data || []).map((r) => String(r.title).trim().toLowerCase()));
    const mineNow = (data || []).find((r) => r.me)?.what, topics = new Set([...myTopics, ...(mineNow ? [String(mineNow).trim().toLowerCase()] : [])]);
    const cheers = ch.error ? null : new Map((ch.data || []).map((r) => [r.user_id, r]));
    for (const r of error ? [] : data || []) if (!r.me && r.user_id) seen.set(r.user_id, r.what ? `Studying ${String(r.what).slice(0, 30)} now` : "Studying now");
    liveBox.innerHTML = error ? "" : liveHtml(data || [], { cheers, total: ct.error ? 0 : Number(ct.data) || 0, folded: !!folds().live, topics });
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
      ${icon("sparkles")}<b>Share your first dot</b><p>Pick one to share with friends, then post it when you check in.</p>
      <div class="st-starters">${STARTERS.map((id) => `<button type="button" class="chip" data-starter="${id}">${icon(TRACKERS[id].icon)}${esc(TRACKERS[id].name)}</button>`).join("")}</div>
      <a class="st-flink" href="/journey.html#dots">Or open your dots board →</a></article>`;
  };
  C.db.from("dot_sharing").select("tracker").then(({ data, error }) => { sharesAny = !!error || (data || []).length > 0; drawStarter(); });

  // the first dot: how the stream fills, in three steps, while it's quiet
  const firstDot = `<ol><li>Open a habit on your <a href="/journey.html#dots">dots board</a>: study, reading, a workout.</li><li>Set <b>Who sees it</b> to Friends or Community.</li><li>Check in, then tap <b>Post</b>.</li></ol>`;
  // while the first-dot card is up, the empty feed is one quiet line under it, not a second card
  const empty = () => starter.innerHTML ? `<p class="st-quiet">${scope === "following" ? "Nothing from friends yet." : "Nothing here yet."} Share a dot above and it shows up here.</p>` : scope === "following"
    ? `<div class="st-empty">${icon("people")}<b>Nothing from friends yet</b><p>Follow friends with their friend code on <a href="#/community/friends">Friends</a>, or see <button type="button" class="linkish" data-scope="community">the whole community</button>. Or share your first dot:</p>${firstDot}<a class="btn btn-light lg btn-sm" href="/journey.html#dots"><span>Share your first dot</span></a></div>`
    : `<div class="st-empty">${icon("sparkles")}<b>Be the first dot here</b><p>Every habit starts as just you. Share one and it shows up here:</p>${firstDot}<a class="btn btn-light lg btn-sm" href="/journey.html#dots"><span>Share your first dot</span></a></div>`;
  const draw = () => {
    if (scope === "clubs") { C.body.querySelectorAll("[data-scope]").forEach((b) => b.closest(".st-scope") && b.setAttribute("aria-pressed", String(b.dataset.scope === scope || (b.dataset.scope === "clubs" && scope.startsWith("club:"))))); return; }
    const shown = rows.filter((p) => !blocked.has(p.user_id));
    list.innerHTML = shown.length ? shown.map((p) => cardHtml(p)).join("") : empty();
    moreB.hidden = !more;
    C.body.querySelectorAll("[data-scope]").forEach((b) => b.closest(".st-scope") && b.setAttribute("aria-pressed", String(b.dataset.scope === scope || (b.dataset.scope === "clubs" && scope.startsWith("club:")))));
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
  const PNAME = { 3: "Light", 5: "Steady", 7: "Push" }, CRUNCH = "gradify.stream.crunch";
  const pacerPace = () => { const v = read(PACE); return typeof v === "number" && (v === 0 || PACES.includes(v)) ? v : 5; };
  // inside a club, three tabs instead of one long scroll: the week's board, the season, and the people
  const CTABS = [["week", "This week", "calendar"], ["season", "Season", "trophy"], ["people", "People", "people"]];
  let clubTab = "week";
  const tabFor = (slug) => { const t = read(CTAB, {})[slug]; return CTABS.some(([k]) => k === t) ? t : "week"; };
  async function clubHead() {
    if (!scope.startsWith("club:")) { club.innerHTML = ""; return; }
    clubTab = tabFor(scope.slice(5));
    const slug = scope.slice(5), [, name, ic] = CLUBS.find(([k]) => k === slug) || [];
    const sess = nextSession(slug), shelfOn = SHELF_CLUBS.includes(slug);
    const [{ data: mine }, { data: board }, spot, weeks, sc, hall, shelfMine, shelfPeers, shelfTitles] = await Promise.all([C.db.from("dot_club_members").select("club").eq("club", slug), C.db.rpc("dot_club_board", { p_club: slug, p_verified: verified }),
      C.db.rpc("dot_club_spotlight", { p_club: slug }), C.db.rpc("dot_club_weeks", { p_club: slug }),
      sess?.live ? C.db.rpc("dot_club_session", { p_club: slug, p_from: new Date(sess.from).toISOString(), p_to: new Date(sess.to).toISOString() }) : { data: null },
      C.db.rpc("dot_club_legacy_check", { p_club: slug }),
      shelfOn ? C.db.from("dot_shelf").select("title,kind,progress,hidden").eq("club", slug).eq("user_id", C.me.user_id) : { data: [] },
      shelfOn ? C.db.rpc("dot_shelf_peers", { p_club: slug }) : { data: [] },
      shelfOn ? C.db.rpc("dot_shelf_club", { p_club: slug }) : { data: [] }]);
    shelfNow = shelfMine.error ? null : (shelfMine.data || [])[0] || null;
    const joined = (mine || []).length > 0, pace = pacerPace(), crunch = !!read(CRUNCH, false), top = withPacer((board || []).filter((r) => r.days_week || r.days_90 || r.me).slice(0, 10), pace).filter((r) => r.me || r.pacer);
    // no ranks (strategy minutes §19): the club's week is one shared total; the board shows only you and your Pacer
    const together = (board || []).reduce((a, r) => a + (r.days_week || 0), 0), people = (board || []).filter((r) => r.days_week).length;
    const pillars = [];   // retired: "the three most consistent members" was a ranking
    if (sess?.live && !picked.has(slug)) clubTab = "week";
    if (joined) for (const r of board || []) if (!r.me && r.user_id) seen.set(r.user_id, seen.get(r.user_id) || `In ${name} with you`);
    club.innerHTML = `<article class="st-clubc${sess?.live ? " st-live-s" : ""}"><header><span class="st-hab">${icon(ic)}</span><div><h3>${esc(name)}</h3><small>${joined ? "You're in" : "Days, not hours"} · ${(board || []).length} in the club · a fresh week every Monday</small></div>
      <button type="button" class="btn ${joined ? "btn-ghost" : "btn-light"} lg btn-sm" data-join="${joined ? "leave" : "join"}"><span>${joined ? "Leave" : "Join the club"}</span></button></header>
      <div class="st-ctabs" role="tablist" aria-label="${esc(name)}" style="--i:${CTABS.findIndex(([k]) => k === clubTab)};--n:${CTABS.length}"><i class="st-ctpill" aria-hidden="true"></i>${CTABS.map(([k, l, ic2]) => `<button type="button" role="tab" id="st-ct-${k}" aria-controls="st-cp-${k}" aria-selected="${clubTab === k}" tabindex="${clubTab === k ? 0 : -1}" data-ctab="${k}">${icon(ic2)}${l}</button>`).join("")}</div>
      <div class="st-cpanel" role="tabpanel" id="st-cp-week" aria-labelledby="st-ct-week" ${clubTab === "week" ? "" : "hidden"}>
      ${sessionHtml(sess, { members: sc.data?.[0]?.members || 0, me: !!sc.data?.[0]?.me, club: slug })}
      <div class="st-bhead${folds().pacer ? " folded" : ""}"><h4>This week</h4>${verified || pace !== 5 || crunch ? `<button type="button" class="st-preset" data-preset>Reset</button>` : ""}<button type="button" class="st-psum" data-pacefold aria-expanded="${!folds().pacer}">${icon("route")}${pace ? `${PNAME[pace]} ${pace}/wk` : "No pacer"} · ${verified ? "Verified only" : "All days"}<i class="st-chev${folds().pacer ? "" : " up"}" aria-hidden="true"></i></button><div class="seg-chips st-pseg" role="group" aria-label="The Pacer's pace">${[...PACES, 0].map((p) => `<button type="button" class="chip" data-pace="${p}" aria-pressed="${p === pace}">${p ? `${PNAME[p]} ${p}/wk` : "No pacer"}</button>`).join("")}</div><div class="seg-chips st-vseg" role="group" aria-label="Which days count"><button type="button" class="chip" data-verified="0" aria-pressed="${!verified}">All days</button><button type="button" class="chip" data-verified="1" aria-pressed="${verified}">${icon("check")}Verified only</button></div></div>
      ${together ? `<p class="st-together"><b>${together} day${together === 1 ? "" : "s"}</b> together this week, across ${people} ${people === 1 ? "person" : "people"}. Nobody is ranked.</p>` : ""}${top.length ? `<ol class="st-board">${top.map((r, i) => r.pacer ? `<li class="st-pacer"><span class="st-rank">${icon("route")}</span><span class="st-pav" aria-hidden="true">${icon("flame")}</span><b>Pacer<small>${PNAME[r.pace] || "Steady"}: ${r.pace} days a week</small></b><span class="st-dots" aria-label="${r.days_week} of 7 days this week">${Array.from({ length: 7 }, (_, k) => `<i class="${k < r.days_week ? "on" : ""}"></i>`).join("")}</span></li>` : `<li class="${r.me ? "me" : ""}"><span class="st-rank"></span>${avatar(r.user_id, r.display_name)}<b>${esc(r.display_name)}${r.me ? " (you)" : ""}</b><span class="st-dots" aria-label="${r.days_week} of 7 days this week">${Array.from({ length: 7 }, (_, k) => `<i class="${k < r.days_week ? "on" : ""}"></i>`).join("")}</span></li>`).join("")}</ol>`
        : `<p class="sub">${verified ? `No verified days this week yet: a post is verified when Gradify activity backs it up. <button type="button" class="linkish" data-verified="0">Show all days</button>` : joined ? "No one has posted to this club this week. Post a check-in and it adds to the club's week." : "Join to add your days to the club's week. It counts days, not hours, and nobody is ranked."}</p>`}</div>
      <div class="st-cpanel" role="tabpanel" id="st-cp-season" aria-labelledby="st-ct-season" ${clubTab === "season" ? "" : "hidden"}>
      ${weeks.error ? "" : `${seasonHtml(weeks.data || [])}${stampsHtml(weeks.data || [])}${mosaicHtml(weeks.data || [], { club: slug })}`}</div>
      <div class="st-cpanel" role="tabpanel" id="st-cp-people" aria-labelledby="st-ct-people" ${clubTab === "people" ? "" : "hidden"}>
      ${pillars.length ? `<div class="st-pillars"><h4>${icon("award")}90-day pillars</h4><ol>${pillars.map((r, i) => `<li class="${r.me ? "me" : ""}"><span class="st-rank">${i + 1}</span>${avatar(r.user_id, r.display_name)}<span class="st-pname"><b>${esc(r.display_name)}${r.me ? " (you)" : ""}</b><small>${r.days_90} of 90 days</small></span><span class="st-bar" role="img" aria-label="${r.days_90} of 90 days"><i style="width:${Math.round((100 * Math.min(90, r.days_90)) / 90)}%"></i></span></li>`).join("")}</ol></div>` : ""}
      ${spot.error ? "" : spotlightHtml(spot.data || [])}${hall.error ? "" : hallHtml(hall.data || [])}
      ${shelfOn && joined && !shelfMine.error ? shelfHtml(slug, { mine: shelfNow, peers: shelfPeers.data || [], titles: (shelfTitles.data || []).slice(0, 6) }) : ""}</div></article>`;
    for (const p of club.querySelectorAll(".st-cpanel")) if (!p.children.length) p.innerHTML = `<p class="sub">${p.id === "st-cp-season" ? "The season starts showing once the club has a week of days together." : "Comebacks, club firsts and the shelf show up here as the club fills in."}</p>`;
  }
  // duels and accountability partners, with friends (shown on Following); quietly nothing before the migration
  let shelfNow = null;
  const duo = C.body.querySelector(".st-duo"), drawDuo = async () => {
    if (scope !== "following") { duo.innerHTML = ""; return; }
    const [du, pa] = await Promise.all([C.db.rpc("dot_duels_mine"), C.db.rpc("dot_partners_mine")]);
    if (du.error || pa.error || scope !== "following") { duo.innerHTML = ""; return; }
    const duels = (du.data || []).filter((d) => d.status === "pending" || !d.starts || new Date(`${d.starts}T12:00:00`).getTime() + 7 * 864e5 > Date.now() - 3 * 864e5), pals = pa.data || [];
    if (!duels.length && !pals.length) {
      duo.innerHTML = `<article class="st-clubc st-duo0"><span class="st-duo0t">${icon("trophy")}<span><b>Pairs and partners</b><small>Pair up with a friend for a week, or get a nudge.</small></span></span>
        <span class="st-duo0b"><button type="button" class="btn btn-ghost lg btn-sm" data-duel-new><span>Pair up</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-partner-add><span>Partner</span></button></span></article>`;
      return;
    }
    // folded (remembered): one line; an open challenge keeps it open, as it needs an answer
    if (folds().duo && !duels.some((d) => d.status === "pending")) {
      duo.innerHTML = `<button type="button" class="st-lpill st-duof" data-duofold aria-expanded="false">${icon("people")}<b>Pairs and partners</b><small>${duels.length ? `${duels.length} pair${duels.length === 1 ? "" : "s"}` : "No pairs"} · ${pals.length} partner${pals.length === 1 ? "" : "s"}</small><i class="st-chev" aria-hidden="true"></i></button>`;
      return;
    }
    duo.innerHTML = `<article class="st-clubc st-duo-c"><div class="st-duels"><h4>${icon("people")}Pairs</h4>
      ${duels.length ? `<ul>${duels.map((d) => duelHtml(d)).join("")}</ul>` : `<p class="sub">Seven days, one habit, a friend: a day you both do scores for both.</p>`}
      <button type="button" class="btn btn-ghost lg btn-sm" data-duel-new><span>Pair up with a friend</span></button></div>
      ${partnersHtml(pals)}<button type="button" class="st-lfold st-duofx" data-duofold aria-expanded="true" aria-label="Fold pairs and partners"><i class="st-chev up" aria-hidden="true"></i></button></article>`;
  };
  // pick a friend (mutual follows), then something
  async function pickFriend(title, then) {
    const { data, error } = await C.db.rpc("my_friends");
    if (error) { say(error.message); return; }
    const ranked = [...(data || [])].sort((a, b) => (seen.has(b.user_id) ? 1 : 0) - (seen.has(a.user_id) ? 1 : 0));
    const d = openDrawer({ title, label: title, body: ranked.length ? `<div class="st-pick">${ranked.map((f) => `<button type="button" class="st-pickr" data-f="${esc(f.user_id)}">${avatar(f.user_id, f.display_name)}<b>${esc(f.display_name)}</b>${seen.has(f.user_id) ? `<small>${esc(seen.get(f.user_id))}</small>` : ""}</button>`).join("")}</div>`
      : `<p class="sub">Friends are people you follow who follow you back. Add them with their friend code on <a href="#/community/friends">Friends</a>.</p>` });
    const box = d.box?.querySelector(".gx-body") || d.box;
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (b) then(b.dataset.f, b.querySelector("b").textContent, box, d); });
  }
  const myHabits = () => {
    const D = read(DOTS, {}), custom = D.custom || [];
    return (D.pinned || []).map((id) => TRACKERS[id] || custom.find((c) => c.id === id)).filter((t) => t && !t.sensitive && !["mood", "cry", "period"].includes(t.id));
  };
  const challenge = () => pickFriend("Pair up with a friend", (uid, name, box, d) => {
    const hs = myHabits();
    box.innerHTML = hs.length ? `<p class="sub">Which habit, with ${esc(name)}? Seven days from tomorrow; a day you both do scores a point each.</p><div class="st-pick">${hs.map((t) => `<button type="button" class="st-pickr" data-h="${esc(t.id)}">${icon(t.icon || "check")}<b>${esc(t.name)}</b></button>`).join("")}</div>`
      : `<p class="sub">Pin a habit on your <a href="/journey.html#dots">dots board</a> first.</p>`;
    box.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-h]"); if (!b) return; b.disabled = true;
      const t = hs.find((x) => x.id === b.dataset.h), { error } = await C.db.rpc("dot_duel_challenge", { p_rival: uid, p_tracker: t.id, p_habit: t.name });
      if (error) { b.disabled = false; say(error.message); return; }
      say(`Challenge sent to ${name}. It starts the day after they accept.`); d.close?.(); drawDuo();
    });
  });
  // the shelf: what you're on
  function setShelf(slug, pick) {
    const kinds = SHELF_KINDS[slug], cur = shelfNow || {};
    const d = openDrawer({ title: "The shelf", label: "The shelf", body: `<form class="st-shelff"><div class="seg-chips" role="group" aria-label="What it is">${kinds.map(([k, n], i) => `<button type="button" class="chip" data-k="${k}" aria-pressed="${(pick?.kind || cur.kind || kinds[0][0]) === k || (!pick && !cur.kind && i === 0)}">${esc(n)}</button>`).join("")}</div>
      <label class="st-fld"><span>Title</span><input name="t" maxlength="80" required value="${esc(pick?.title || cur.title || "")}" placeholder="${slug === "reading" ? "The book's title" : "The module, book or paper"}"></label>
      <p class="sub">Titles only: no links, emails or phone numbers. Others in the club on the same title see how far along you are.</p>
      <div class="row-actions"><button class="btn btn-light lg btn-sm"><span>Save</span></button>${shelfNow ? `<button type="button" class="btn btn-ghost lg btn-sm" data-off><span>Take it off the shelf</span></button>` : ""}</div></form>` });
    const box = d.box?.querySelector(".gx-body") || d.box, f = box.querySelector("form");
    let kind = pick?.kind || cur.kind || kinds[0][0];
    box.addEventListener("click", async (e) => {
      const k = e.target.closest("[data-k]"); if (k) { kind = k.dataset.k; box.querySelectorAll("[data-k]").forEach((x) => x.setAttribute("aria-pressed", String(x === k))); return; }
      if (e.target.closest("[data-off]")) { const { error } = await C.db.from("dot_shelf").delete().eq("club", slug).eq("user_id", C.me.user_id); if (error) say(error.message); d.close?.(); clubHead(); }
    });
    f.addEventListener("submit", async (e) => {
      e.preventDefault(); const title = f.t.value.trim(); if (title.length < 2) return;
      const { error } = await C.db.from("dot_shelf").upsert({ user_id: C.me.user_id, club: slug, kind, title, progress: shelfNow && shelfNow.title === title ? shelfNow.progress : 0 });
      if (error) { say(error.message); return; }
      d.close?.(); clubHead();
    });
  }
  // one tap on a club title: on your shelf at once (one title per club, so it takes the old one's place), Undo to put it back
  function shelfPick(slug, b) {
    const title = b.dataset.shelfpick, kind = b.dataset.kind, off = b.getAttribute("aria-pressed") === "true", prev = shelfNow ? { ...shelfNow } : null;
    const flip = (t) => club.querySelectorAll(".st-tchip").forEach((c) => { const x = c.querySelector("[data-shelfpick]"), on = !!t && x.dataset.shelfpick.toLowerCase() === t.toLowerCase(); c.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); x.querySelector(".st-tplus").textContent = on ? "✓" : "+"; });
    flip(off ? null : title); haptic("light");
    const put = (row) => C.db.from("dot_shelf").upsert({ user_id: C.me.user_id, club: slug, kind: row.kind, title: row.title, progress: Number(row.progress) || 0 });
    const drop = () => C.db.from("dot_shelf").delete().eq("club", slug).eq("user_id", C.me.user_id);
    (async () => {
      const { error } = off ? await drop() : await put({ title, kind, progress: 0 });
      if (error && offline(error)) { queue({ k: "shelf", slug, row: off ? null : { title, kind, progress: 0 } }); say(`You're offline: ${title} goes ${off ? "off" : "on"} your shelf when you're back.`); return; }
      if (error) { haptic("error"); flip(prev?.title || null); say(error.message); return; }
      myTopics = null; clubHead();
      say(off ? `${title} is off your shelf.` : `${title} is on your shelf${prev && prev.title.toLowerCase() !== title.toLowerCase() ? `, in place of ${prev.title}` : ""}.`, { key: "st-shelf", ...(off ? {} : { action: { label: "Recall it tomorrow", run: () => {
        const D = read(DOTS, {}), t = new Date(); t.setDate(t.getDate() + 1); const day = t.toLocaleDateString("en-CA"), text = `10-minute recall: ${title}`;
        if (!(D.tasks || []).some((k) => k.text === text && !k.done)) write(DOTS, { ...D, tasks: [...(D.tasks || []), { id: `k:${Date.now().toString(36)}`, text, day, done: false }] });
        say(`On tomorrow's list: ${text}.`, { key: "st-shelfq" });
      } } }), undo: async () => {
        const r = prev ? await put(prev) : await drop(); if (r.error) return false; myTopics = null; clubHead(); return true;
      } });
    })();
  }
  C.body.addEventListener("change", async (e) => {
    const r = e.target.closest("[data-shelfp]"); if (!r || !scope.startsWith("club:")) return;
    const { error } = await C.db.from("dot_shelf").update({ progress: Number(r.value) }).eq("club", scope.slice(5)).eq("user_id", C.me.user_id);
    if (error) say(error.message); else clubHead();
  });
  function setClubTab(k, focus = false) {
    if (k !== clubTab) haptic("selection");
    if (scope.startsWith("club:")) picked.add(scope.slice(5));
    clubTab = k; if (scope.startsWith("club:")) write(CTAB, { ...read(CTAB, {}), [scope.slice(5)]: k });
    club.querySelector(".st-ctabs")?.style.setProperty("--i", String(CTABS.findIndex(([x]) => x === k)));
    club.querySelectorAll("[data-ctab]").forEach((b) => { const on = b.dataset.ctab === k; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    club.querySelectorAll(".st-cpanel").forEach((p) => { p.hidden = p.id !== `st-cp-${k}`; });
  }
  let sw = null;
  club.addEventListener("pointerdown", (e) => { if (e.pointerType !== "touch" || !e.target.closest(".st-cpanel") || e.target.closest("input, button, a, select, textarea")) return; sw = { x: e.clientX, y: e.clientY }; });
  club.addEventListener("pointerup", (e) => {
    if (!sw) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y; sw = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const ks = CTABS.map(([k]) => k), i = ks.indexOf(clubTab), n = i + (dx < 0 ? 1 : -1); if (n >= 0 && n < ks.length) setClubTab(ks[n]);
  });
  club.addEventListener("pointercancel", () => { sw = null; });
  club.addEventListener("keydown", (e) => {
    const t = e.target.closest?.("[data-ctab]"); if (!t || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const ks = CTABS.map(([k]) => k), i = ks.indexOf(t.dataset.ctab);
    const n = e.key === "Home" ? 0 : e.key === "End" ? ks.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + ks.length) % ks.length;
    e.preventDefault(); setClubTab(ks[n], true);
  });
  const go = (s) => { scope = s; write(SCOPE, s); rows = []; list.innerHTML = skel(); draw(); load(); clubHead(); drawDuo(); };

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
    if (e.target.closest("[data-duofold]")) { setFold("duo", !folds().duo); haptic("light"); drawDuo().then(() => duo.querySelector("[data-duofold]")?.focus()); return; }
    if (e.target.closest("[data-preset]")) { verified = false; write("gradify.stream.verified", false); write(PACE, 5); write(CRUNCH, false); haptic("selection"); clubHead(); return; }
    if (e.target.closest("[data-crunch]")) { write(CRUNCH, !read(CRUNCH, false)); haptic("selection"); clubHead(); return; }
    if (e.target.closest("[data-livefold]")) { setFold("live", !folds().live); haptic("light"); drawLive().then(() => liveBox.querySelector("[data-livefold]")?.focus()); return; }
    if (e.target.closest("[data-pacefold]")) { const b = club.querySelector(".st-bhead"), f = !folds().pacer; setFold("pacer", f); haptic("light"); b?.classList.toggle("folded", f); const p = b?.querySelector("[data-pacefold]"); if (p) { p.setAttribute("aria-expanded", String(!f)); p.querySelector(".st-chev")?.classList.toggle("up", !f); } return; }
    // a cheer lands at once; if the server says no, it goes back the way it was
    const ch = e.target.closest("[data-cheer]");
    if (ch) {
      const was = ch.innerHTML; ch.disabled = true; ch.classList.add("pop"); ch.innerHTML = `${icon("flame")}<span>Cheered</span>`; haptic("light");
      ch.setAttribute("aria-label", ch.getAttribute("aria-label").replace(/^Cheer (.*) on$/, "You cheered $1"));
      (async () => {
        const { error } = await C.db.from("dot_live_cheers").insert({ to_user: ch.dataset.cheer });
        if (!error) return;
        if (offline(error)) { queue({ k: "cheer", to: ch.dataset.cheer }); say("You're offline: the cheer goes when you're back."); return; }
        haptic("error"); ch.classList.remove("pop"); ch.innerHTML = was;
        if (/54000|ten minutes/.test(`${error.code} ${error.message}`)) say("You cheered them a moment ago."); else { ch.disabled = false; say(error.message); }
      })();
      return;
    }
    const du = e.target.closest("[data-duel]");
    if (du) { (async () => { du.disabled = true; const { error } = await C.db.rpc("dot_duel_answer", { p_id: Number(du.dataset.duel), p_accept: du.dataset.ok === "1" }); if (error) say(error.message); else if (du.dataset.ok === "1") say("You're on. It starts tomorrow: seven days, a point for every day you do it."); drawDuo(); })(); return; }
    if (e.target.closest("[data-duel-new]")) { challenge(); return; }
    if (e.target.closest("[data-partner-add]")) {
      pickFriend("Pick a partner", async (uid, name, box, d) => {
        const { error } = await C.db.from("dot_partners").insert({ partner: uid });
        say(error ? (/23505|duplicate/.test(`${error.code} ${error.message}`) ? `${name} is already your partner.` : error.message) : `You picked ${name}. When they pick you too, you can send each other ripples.`); d.close?.(); drawDuo();
      });
      return;
    }
    const up = e.target.closest("[data-unpartner]");
    if (up) { (async () => { const { error } = await C.db.from("dot_partners").delete().eq("user_id", C.me.user_id).eq("partner", up.dataset.unpartner); if (error) say(error.message); drawDuo(); })(); return; }
    const rp = e.target.closest("[data-ripple]");
    if (rp) {
      (async () => {
        if (!canRipple()) { say("Ripples open from 5pm, when there's still time to do it."); return; }
        rp.disabled = true; const { error } = await C.db.from("dot_pings").insert({ to_user: rp.dataset.ripple });
        if (error) { say(/54000/.test(error.code || "") ? "One ripple a day. They'll feel it." : error.message); drawDuo(); return; }
        navigator.vibrate?.([8, 40, 8]); rp.classList.add("pop"); say("Ripple sent. They'll feel it on their lock screen if notifications are on."); drawDuo();
      })();
      return;
    }
    if (e.target.closest("[data-shelfset]")) { setShelf(scope.slice(5)); return; }
    const sp = e.target.closest("[data-shelfpick]"); if (sp) { shelfPick(scope.slice(5), sp); return; }
    const ct = e.target.closest("[data-ctab]"); if (ct) { setClubTab(ct.dataset.ctab); return; }
    const v = e.target.closest("[data-verified]"); if (v) { verified = v.dataset.verified === "1"; write("gradify.stream.verified", verified); haptic("selection"); clubHead(); return; }
    const pc = e.target.closest("[data-pace]"); if (pc) { write(PACE, Number(pc.dataset.pace)); haptic("selection"); clubHead(); return; }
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
  async function flush() {
    const q = read(QK, []); if (!q.length || navigator.onLine === false) return;
    write(QK, []); const left = [];
    for (const a of q) {
      if (Date.now() - (a.at || 0) > 864e5) continue;   // a day old: let it go
      const r = a.k === "cheer" ? await C.db.from("dot_live_cheers").insert({ to_user: a.to })
        : a.row ? await C.db.from("dot_shelf").upsert({ user_id: C.me.user_id, club: a.slug, ...a.row }) : await C.db.from("dot_shelf").delete().eq("club", a.slug).eq("user_id", C.me.user_id);
      if (r.error && offline(r.error)) left.push(a);
    }
    if (left.length) { write(QK, [...left, ...read(QK, [])]); return; }
    say(`Back online: ${q.length === 1 ? "your saved tap" : `${q.length} saved taps`} went through.`); myTopics = null; clubHead(); drawLive();
  }
  const onLine = () => { if (!C.body.querySelector(".st")) { removeEventListener("online", onLine); return; } flush(); };
  addEventListener("online", onLine);
  // where you were: the scroll comes back when you return within a quarter of an hour
  const SK = "gradify.stream.scroll";
  let scrollT = 0; const onScroll = () => { if (!C.body.querySelector(".st")) { removeEventListener("scroll", onScroll); return; } clearTimeout(scrollT); scrollT = setTimeout(() => { try { sessionStorage.setItem(SK, JSON.stringify({ y: scrollY, s: scope, at: Date.now() })); } catch { /* fine */ } }, 150); };
  addEventListener("scroll", onScroll, { passive: true });
  // a topic you tap here goes with you: into search (with a way back) and into Focus on the dots board
  C.body.addEventListener("click", (e) => {
    const a = e.target.closest(".st-topic, .st-tsearch"); if (!a) return;
    const what = a.classList.contains("st-tsearch") ? a.closest(".st-tchip")?.querySelector("[data-shelfpick]")?.dataset.shelfpick : a.textContent.trim();
    const slug = scope.startsWith("club:") ? scope.slice(5) : "", cname = slug ? (CLUBS.find(([k]) => k === slug) || [])[1] : "";
    try { sessionStorage.setItem("gradify.back", JSON.stringify({ href: `#/community/stream${slug ? `?club=${slug}&tab=${clubTab}` : ""}`, label: slug ? `${cname} · ${(CTABS.find(([k]) => k === clubTab) || [])[1] || ""}` : "Stream", at: Date.now() })); } catch { /* fine */ }
    if (what) write("gradify.topic", { what: String(what).slice(0, 60), at: Date.now() });
  }, true);
  draw(); load().then(() => { try { const v = JSON.parse(sessionStorage.getItem(SK) || "null"); if (v && v.s === scope && Date.now() - v.at < 9e5 && v.y > 0) requestAnimationFrame(() => scrollTo(0, v.y)); } catch { /* fine */ } }); clubHead(); drawDuo(); flush();
}
