// Where the learner's data lives. Two stores with the same async API:
//  - LocalStore: this browser only (works with no setup; the default until Supabase is configured)
//  - CloudStore: their Gradify account in Supabase, protected by row-level security
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../../gradify.config.js";
import { PLUS_ON_SALE } from "./billing.js";
import { deviceId } from "./plan.js";
import { canonicalSites, canonicalSite } from "../core/sites.js";
import { savePromptSignup } from "../core/save-prompt.js";
import { publicOrigin, inApp } from "../core/origin.js";

// a random UUID (the goals table needs one; older browsers without crypto.randomUUID get the same v4 format)
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)));
const now = () => new Date().toISOString();
export const cloudConfigured = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

// The Supabase client (213 KB) is only needed by someone who's signed in. Every page loads it here, on demand, when this
// browser holds a sign-in or has just come back from one, or (create({ load: true })) when someone starts signing in, so
// a signed-out visitor never downloads it and the first screen doesn't wait for it. (The service
// worker doesn't fetch it at install either: it joins the offline cache later, or the first time a page uses it.)
const SUPABASE_JS = new URL("../vendor/supabase/supabase.js", import.meta.url).href;
let supabaseLoading = null;
export const hasStoredSession = () => { try { return Object.keys(localStorage).some((k) => /^sb-[\w-]+-auth-token$/.test(k)); } catch { return false; } };
const authReturn = () => /[#&?](access_token|refresh_token|code|error_description)=/.test(`${location.search}${location.hash}`);
export function loadSupabase() {
  if (globalThis.window?.supabase) return Promise.resolve(true);
  if (typeof document === "undefined") return Promise.resolve(false);
  return (supabaseLoading ||= new Promise((resolve) => {
    const s = Object.assign(document.createElement("script"), { src: SUPABASE_JS, async: true });
    s.onload = () => resolve(Boolean(window.supabase));
    s.onerror = () => { supabaseLoading = null; s.remove(); resolve(false); };
    document.head.append(s);
  }));
}

// Which sign-in methods the Gradify project has switched on (Supabase's public auth settings). Google sign-in only
// works once the Google provider is enabled in Supabase (Authentication → Sign In / Providers → Google, with a Google
// OAuth client); until then the Google button is hidden instead of sending learners to Supabase's error page. The same
// goes for "Continue with Apple" in the iPhone app (Apple provider with a Services ID and key).
let providersP = null;
export function authProviders({ fetch: f = globalThis.fetch } = {}) {
  return (providersP ||= (async () => {
    if (!cloudConfigured()) return { email: false, google: false, apple: false, azure: false };
    try {
      const r = await f(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_ANON_KEY } });
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      return { email: j.external?.email !== false, google: Boolean(j.external?.google), apple: Boolean(j.external?.apple), azure: Boolean(j.external?.azure), checked: true };
    } catch { providersP = null; return { email: true, google: false, apple: false, azure: false, checked: false }; }   // unknown: offer email only, ask again next time
  })());
}

// Where an emailed sign-in or reset link comes back to. On the website that's this page. In the phone app the page's own address
// (capacitor://localhost) can't be opened from an email, so it's the public one: opened from the email, iOS hands it to the app
// (universal link, kit/native/bridge.js appUrlOpen) when it's installed, and to the website otherwise.
export const authBack = () => publicOrigin() + location.pathname;

// ---------- This device ----------
const KEY = "gradify.v1";
// Card columns carry FSRS state (docs/FSRS.md): interval_days = stability, ease = 10 + difficulty, updated_at = last
// review. Read them only through kit/learning/srs.js (memoryOf, recallNow).
const EMPTY = () => ({ profile: { xp: 0, daily_minutes: 20, level: "undergraduate" }, documents: [], packs: [], cards: [], reviews: [], activity: [], blocks: [] });

export class LocalStore {
  mode = "local";
  constructor() {
    this.mem = null;
    try { this.mem = JSON.parse(localStorage.getItem(KEY) || "null"); } catch { /* storage blocked */ }
    this.mem ||= EMPTY();
    // rows saved under a site's former name belong to it (kit/core/sites.js SITE_ALIASES)
    this.mem = canonicalSites(this.mem); if (this.mem.profile?.site) this.mem.profile = { ...this.mem.profile, site: canonicalSite(this.mem.profile.site) };
    this.persistent = true;
    try { localStorage.setItem(`${KEY}.probe`, "1"); localStorage.removeItem(`${KEY}.probe`); } catch { this.persistent = false; }
  }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.mem)); } catch { this.persistent = false; } }
  async user() { return null; }
  async getProfile() { return { ...this.mem.profile }; }
  async saveProfile(patch) { const { xp, ...rest } = patch; Object.assign(this.mem.profile, rest, { updated_at: now() }); this.save(); return this.getProfile(); }
  async addDocument(d) { const doc = { id: uid(), created_at: now(), ...d }; this.mem.documents.push(doc); this.save(); return doc; }
  async listDocuments() { return [...this.mem.documents].sort((a, b) => b.created_at.localeCompare(a.created_at)); }
  async getDocument(id) { return { ...this.mem.documents.find((d) => d.id === id) }; }
  async renameDocument(id, title) { const d = this.mem.documents.find((x) => x.id === id); if (d) { d.title = String(title).trim().slice(0, 200); this.save(); } return d ? { ...d } : null; }
  async deleteDocument(id) {
    const m = this.mem;
    m.documents = m.documents.filter((d) => d.id !== id);
    const gone = new Set(m.cards.filter((c) => c.document_id === id).map((c) => c.id));
    m.cards = m.cards.filter((c) => !gone.has(c.id));
    m.reviews = m.reviews.filter((r) => !gone.has(r.card_id));
    m.packs = m.packs.filter((p) => p.document_id !== id);
    this.save();
  }
  async addPack(p) { const pack = { id: uid(), created_at: now(), ...p }; this.mem.packs.push(pack); this.save(); return pack; }
  async getPack(documentId) { return this.mem.packs.filter((p) => p.document_id === documentId).at(-1) || null; }
  async addCards(list) {
    const rows = list.map((c) => ({ id: uid(), created_at: now(), updated_at: now(), reps: 0, lapses: 0, ease: 2.5, interval_days: 0, due_at: now(), edited: false, suspended: false, last_rating: null, ...c }));
    this.mem.cards.push(...rows); this.save(); return rows;
  }
  async listCards(filter = {}) { return this.mem.cards.filter((c) => !filter.documentId || c.document_id === filter.documentId).map((c) => ({ ...c })); }
  async updateCard(id, patch) { const c = this.mem.cards.find((x) => x.id === id); Object.assign(c, patch, { updated_at: now() }); this.save(); return { ...c }; }
  async deleteCard(id) { this.mem.cards = this.mem.cards.filter((c) => c.id !== id); this.save(); }
  async addReview(r) { this.mem.reviews.push({ id: this.mem.reviews.length + 1, reviewed_at: now(), ...r }); this.save(); }
  async listReviews(sinceDays = 400) { const t = Date.now() - sinceDays * 864e5; return this.mem.reviews.filter((r) => Date.parse(r.reviewed_at) >= t); }
  async logActivity(a) { const row = { id: this.mem.activity.length + 1, at: now(), site: "Gradify", xp: 0, ...a }; this.mem.activity.push(row); this.mem.profile.xp += row.xp; this.save(); return row; }
  // assessment attempts (kit/assess/attempts.js); kept to the most recent 5,000 on this device
  async logAttempts(list) { for (const a of list) if (!(this.mem.attempts || []).some((x) => x.id === a.id)) await this.logAttempt(a); }
  async logAttempt(a) { (this.mem.attempts ||= []).push(a); if (this.mem.attempts.length > 5000) this.mem.attempts.splice(0, this.mem.attempts.length - 5000); this.save(); return a; }
  async listAttempts(sinceDays = 400) { const t = Date.now() - sinceDays * 864e5; return (this.mem.attempts || []).filter((a) => Date.parse(a.at) >= t); }
  // the learning event ledger (supabase/migrations/20261113140000_learning_events.sql): append-only, newest kept
  async logEvidence() { return null; }   // on this device the wallet reads packs and sessions directly (kit/wallet/evidence.js)
  async logEvent(e) { const row = { id: uid(), at: now(), ...e }; (this.mem.events ||= []).push(row); if (this.mem.events.length > 3000) this.mem.events.splice(0, this.mem.events.length - 3000); this.save(); return row; }
  async listEvents(limit = 500) { return [...(this.mem.events || [])].reverse().slice(0, limit); }
  async listActivity(sinceDays = 400) { const t = Date.now() - sinceDays * 864e5; return this.mem.activity.filter((a) => Date.parse(a.at) >= t); }
  async listBlocks(fromDay, toDay) { return this.mem.blocks.filter((b) => b.day >= fromDay && b.day <= toDay); }
  async saveBlock(b) { if (b.id) { Object.assign(this.mem.blocks.find((x) => x.id === b.id), b); } else { b = { id: uid(), created_at: now(), done: false, auto: false, ...b }; this.mem.blocks.push(b); } this.save(); return b; }
  async deleteBlock(id) { this.mem.blocks = this.mem.blocks.filter((b) => b.id !== id); this.save(); }
  async blocksById(ids) { const want = new Set(ids); return this.mem.blocks.filter((b) => want.has(b.id)); }
  // NMC revalidation record (kit/course/revalidation.js)
  async listRevalidation() { return [...(this.mem.revalidation ||= [])]; }
  async saveRevalidation(e) {
    const list = (this.mem.revalidation ||= []);
    const row = { ...e, id: e.id || uid(), updated_at: now(), created_at: e.created_at || now() };
    const i = list.findIndex((x) => x.id === row.id); if (i >= 0) list[i] = row; else list.push(row);
    this.save(); return row;
  }
  async deleteRevalidation(id) { this.mem.revalidation = (this.mem.revalidation || []).filter((x) => x.id !== id); this.save(); }
  // goals (kit/learning/goals.js). `expect`: the updated_at the edit started from; a newer copy refuses the edit
  // another tab may have saved since this page loaded: goals always start from what's stored now
  fresh() { try { const m = JSON.parse(localStorage.getItem(KEY) || "null"); if (m) this.mem = m; } catch { /* storage blocked: keep this page's copy */ } }
  async listGoals() { this.fresh(); return (this.mem.goals || []).map((g) => ({ ...g })); }
  async saveGoal(g, { expect = null } = {}) {
    this.fresh();
    const list = (this.mem.goals ||= []), i = list.findIndex((x) => x.id === g.id);
    if (i >= 0 && expect && list[i].updated_at !== expect) throw Object.assign(new Error("This goal was changed somewhere else. Reload to see the latest version."), { conflict: true });
    const row = { ...(i >= 0 ? list[i] : { created_at: now(), user_id: null }), ...g, id: g.id || uid(), updated_at: now() };
    if (i >= 0) list[i] = row; else list.push(row);
    this.save(); return { ...row };
  }
  async deleteGoal(id) { this.fresh(); this.mem.goals = (this.mem.goals || []).filter((g) => g.id !== id); this.save(); }
  async exportAll() { return JSON.parse(JSON.stringify(this.mem)); }
  async wipe() { this.mem = EMPTY(); this.save(); }
  hasData() { return this.mem.documents.length > 0 || this.mem.cards.length > 0; }
}

// ---------- Gradify account (Supabase) ----------
export class CloudStore {
  mode = "cloud";
  constructor(client) { this.db = client; this._shared = new Map(); }
  // Reads that several summaries make at once (the Command Centre gathers five) share one request for a few seconds;
  // any change to that data forgets them. Not a cache across pages.
  shared(key, fn) {
    const copy = (r) => (Array.isArray(r) ? [...r] : r);   // each caller its own list, so one sort can't affect another
    const hit = this._shared.get(key);
    if (hit && Date.now() - hit.at < 5000) return hit.p.then(copy);
    const p = fn(); this._shared.set(key, { at: Date.now(), p }); p.catch(() => this._shared.delete(key));
    return p.then(copy);
  }
  fresh() { this._shared.clear(); this._cp = null; }
  static async create({ load = false } = {}) {
    if (!cloudConfigured()) return null;
    if (!load && !window.supabase && !(hasStoredSession() || authReturn())) return null;   // signed out: this device's store
    if (!(await loadSupabase())) return null;
    // once Pro is on sale, every request says which study device it's from (Free studies on one: kit/data/plan.js)
    const device = PLUS_ON_SALE ? deviceId() : null;
    const store = new CloudStore(window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, device ? { global: { headers: { "x-gradify-device": device } } } : undefined));
    // back from Google or Microsoft in the phone app's browser window (kit/native/bridge.js passes the return address on)
    const done = (url) => store.finishOAuth(url).then((ok) => { if (ok) { location.hash = "#/account"; location.reload(); } }).catch((e) => globalThis.gradifyToast?.(e.message));
    document.addEventListener("gradify:oauth", (e) => done(e.detail.url));
    if (globalThis.__gradifyOauthUrl) { const u = globalThis.__gradifyOauthUrl; globalThis.__gradifyOauthUrl = null; done(u); }
    // keep the current sign-in at hand, so a save can be sent while the page is closing (beaconCourseProgress)
    store.db.auth.getSession().then(({ data }) => { store.current = data.session; }).catch(() => {});
    // Google Analytics, with consent (kit/core/consent.js): back from a sign-in link or Google, once. An account made in
    // the last ten minutes is a sign-up. Only the method is sent, never the account.
    let returned = authReturn();
    store.db.auth.onAuthStateChange((e, s) => {
      store.current = s;
      if (!returned || e !== "SIGNED_IN" || !s?.user) return;
      returned = false;
      const method = ({ google: "google", azure: "microsoft", apple: "apple" })[s.user.app_metadata?.provider] || "email";
      const fresh = Date.now() - new Date(s.user.created_at || 0).getTime() < 10 * 60 * 1000;
      globalThis.gradifyConsent?.event(fresh ? "sign_up" : "login", { method });
      if (fresh) savePromptSignup();   // a sign-up after a save prompt (kit/core/save-prompt.js)
    });
    return store;
  }
  // The signed-in user, confirmed by the server. If the server rejects the stored access token before the
  // browser thinks it has expired (a wrong device clock, a revoked token), refresh once before treating the
  // learner as signed out, so a valid sign-in isn't lost.
  async user() {
    const first = await this.db.auth.getUser().catch(() => ({ data: {} }));
    if (first.data?.user) return first.data.user;
    const { data } = await this.db.auth.getSession().catch(() => ({ data: {} }));
    if (!data?.session?.refresh_token) return null;
    const refreshed = await this.db.auth.refreshSession().catch(() => ({ data: {} }));
    if (!refreshed.data?.session) return null;
    return (await this.db.auth.getUser().catch(() => ({ data: {} }))).data?.user || null;
  }
  async session() { const { data } = await this.db.auth.getSession(); return data.session; }
  // a new access token from the refresh token, when the old one has expired; null if the sign-in has ended
  async refreshSession() { const { data, error } = await this.db.auth.refreshSession(); return error ? null : data.session; }
  async signInWithEmail(email) {
    const { error } = await this.db.auth.signInWithOtp({ email, options: { emailRedirectTo: authBack() } });
    if (error) throw error;
    // the funnel step between "clicked a button" and sign_up / login: an email link was sent (never the address)
    globalThis.gradifyConsent?.event("signup_started", { method: "email" });
  }
  // Email + password, through Supabase's own calls: the password goes straight to Supabase and is never kept, logged
  // or put in an analytics event. Sign-up asks for nothing else (name, school and exam board come later). When the
  // project asks new accounts to confirm their email, there is no session yet: { confirm: true } says to check email.
  async signUpWithPassword(email, password) {
    globalThis.gradifyConsent?.event("signup_started", { method: "password" });
    const { data, error } = await this.db.auth.signUp({ email, password, options: { emailRedirectTo: authBack() } });
    if (error) throw error;
    if (data?.session) { globalThis.gradifyConsent?.event("sign_up", { method: "password" }); savePromptSignup(); }
    return { confirm: !data?.session };
  }
  async signInWithPassword(email, password) {
    const { error } = await this.db.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }
  // Supabase's reset email. The link brings them back signed in to set a new password (updatePassword).
  async resetPassword(email) {
    const { error } = await this.db.auth.resetPasswordForEmail(email, { redirectTo: authBack() });
    if (error) throw error;
  }
  async updatePassword(password) {
    const { error } = await this.db.auth.updateUser({ password });
    if (error) throw error;
  }
  // Sign in with Google or Microsoft (Outlook, Hotmail, work and school accounts). On the website the page itself goes to the provider and back.
  // In the phone app they open in the phone's secure browser window (Google refuses sign-in inside an app's own web view), and the
  // provider's return address brings the app back (finishOAuth). Needs the provider switched on in Supabase, with its redirect URL list
  // holding com.getgradify.app://auth for the app.
  async signInWithProvider(provider) {
    const name = ({ azure: "Outlook", apple: "Apple", google: "Google" })[provider] || "Google";
    const p = await authProviders();
    if (!p[provider]) throw Object.assign(new Error(p.checked ? `${name} sign-in isn't switched on for Gradify yet. Use the email link: it takes a few seconds.` : `Couldn't check ${name} sign-in just now. Use the email link, or try again in a moment.`), { code: "provider_off" });
    globalThis.gradifyConsent?.event("signup_started", { method: ({ azure: "microsoft", apple: "apple", google: "google" })[provider] });
    const scopes = ({ azure: "email profile openid", apple: "name email" })[provider];
    const queryParams = provider === "apple" ? undefined : { prompt: "select_account" };   // Apple has no account-picker switch
    if (inApp() && provider === "google") {   // Google's own account sheet over the app, when this build has it (kit/native/google.js)
      const g = await import("../native/google.js");
      if (g.available()) {
        const token = await g.signIn();
        if (!token) return "cancelled";
        const { error } = await this.db.auth.signInWithIdToken({ provider: "google", token });
        if (error) throw error;
        location.hash = "#/account"; location.reload();
        return "signed-in";
      }
    }
    if (inApp()) {
      const { openAuth, AUTH_RETURN, available } = await import("../native/browser.js");
      if (!available()) throw new Error(`${name} sign-in needs the app's browser window, which isn't in this build yet. Use Apple or the email link.`);
      const { data, error } = await this.db.auth.signInWithOAuth({ provider, options: { redirectTo: AUTH_RETURN, skipBrowserRedirect: true, scopes, queryParams } });
      if (error) throw error;
      if (!(await openAuth(data.url))) throw new Error(`Couldn't open the ${name} window.`);
      return "opened";
    }
    const { error } = await this.db.auth.signInWithOAuth({ provider, options: { redirectTo: location.origin + location.pathname, scopes, queryParams } });
    if (error) throw error;
    return "redirected";
  }
  // the token Google's own web button returns (kit/data/google-web.js): signs in without leaving the page
  async signInWithGoogleToken(token, nonce) {
    globalThis.gradifyConsent?.event("signup_started", { method: "google" });
    const { error } = await this.db.auth.signInWithIdToken({ provider: "google", token, nonce });
    if (error) throw error;
    location.hash = "#/account"; location.reload();
  }
  signInWithGoogle() { return this.signInWithProvider("google"); }
  signInWithMicrosoft() { return this.signInWithProvider("azure"); }
  // The provider sent the person back to the app (com.getgradify.app://auth?...): turn what it carries into a signed-in session.
  async finishOAuth(url) {
    const { readAuthReturn, closeAuth } = await import("../native/browser.js");
    const r = readAuthReturn(url);
    await closeAuth();
    if (r.error) throw new Error(r.error);
    if (r.code) { const { error } = await this.db.auth.exchangeCodeForSession(r.code); if (error) throw error; }
    else if (r.access_token) { const { error } = await this.db.auth.setSession({ access_token: r.access_token, refresh_token: r.refresh_token }); if (error) throw error; }
    else return false;
    return true;
  }
  // Sign in with Apple (iPhone app: the native sheet). The phone gives an identity token; Supabase checks it against the Apple provider
  // (a Services ID in Supabase's Apple settings) and returns a normal session. Resolves false if the person cancelled.
  // Elsewhere (the website, the Android app) Apple opens the same way Google and Outlook do (signInWithProvider), so iCloud mail works everywhere.
  async signInWithApple() {
    const { signInWithApple, appleNative } = await import("../native/bridge.js");
    if (!appleNative()) return this.signInWithProvider("apple");
    const r = await signInWithApple();
    if (!r) return false;
    globalThis.gradifyConsent?.event("signup_started", { method: "apple" });
    const { error } = await this.db.auth.signInWithIdToken({ provider: "apple", token: r.idToken, nonce: r.nonce });
    if (error) throw error;
    return true;
  }
  async signOut() { await this.db.auth.signOut(); }
  onAuth(cb) { this.db.auth.onAuthStateChange((_e, s) => cb(s?.user || null)); }
  // every read: rows saved under a site's former name come back under its current one (nothing is rewritten)
  async q(p) { const { data, error } = await p; if (error) throw error; return canonicalSites(data); }
  async getProfile() {
    const u = await this.user();
    if (!u) throw new Error("You've been signed out. Sign in again from Settings.");
    const row = await this.q(this.db.from("profiles").select("*").eq("id", u.id).maybeSingle());
    if (row) return row;
    // an account made before the sign-up trigger, or one whose profile row went missing: make it rather than fail
    return this.q(this.db.from("profiles").upsert({ id: u.id }, { onConflict: "id" }).select().single());
  }
  async saveProfile(patch) { const { xp, id, ...rest } = patch; const u = await this.user(); return this.q(this.db.from("profiles").update({ ...rest, updated_at: now() }).eq("id", u.id).select().single()); }
  async addDocument(d) { return this.q(this.db.from("documents").insert({ title: d.title, site: d.site, file_name: d.file_name, pages: d.pages, text: d.text }).select().single()); }
  async listDocuments() { return this.q(this.db.from("documents").select("id,title,site,file_name,pages,created_at").order("created_at", { ascending: false })); }
  async getDocument(id) { return this.q(this.db.from("documents").select("*").eq("id", id).single()); }
  async deleteDocument(id) { this.fresh(); await this.q(this.db.from("documents").delete().eq("id", id)); }
  async renameDocument(id, title) { this.fresh(); return this.q(this.db.from("documents").update({ title: String(title).trim().slice(0, 200) }).eq("id", id).select("id,title").single()); }
  async addPack(p) { return this.q(this.db.from("packs").insert({ document_id: p.document_id, engine: p.engine, model: p.model, pack: p.pack, stats: p.stats }).select().single()); }
  async linkPack(packId, documentId) { await this.q(this.db.from("packs").update({ document_id: documentId }).eq("id", packId)); }
  async getPack(documentId) { const rows = await this.q(this.db.from("packs").select("*").eq("document_id", documentId).order("created_at", { ascending: false }).limit(1)); return rows[0] || null; }
  async addCards(list) { this.fresh(); return this.q(this.db.from("cards").insert(list.map(({ id, ...c }) => c)).select()); }
  async listCards(filter = {}) { if (!filter.documentId) return this.shared("cards", () => this.q(this.db.from("cards").select("*").order("created_at"))); let q = this.db.from("cards").select("*").order("created_at").eq("document_id", filter.documentId); return this.q(q); }
  async updateCard(id, patch) { this.fresh(); return this.q(this.db.from("cards").update({ ...patch, updated_at: now() }).eq("id", id).select().single()); }
  async deleteCard(id) { this.fresh(); await this.q(this.db.from("cards").delete().eq("id", id)); }
  async addReview(r) { this.fresh(); await this.q(this.db.from("reviews").insert(r)); }
  async listReviews(sinceDays = 400) { return this.shared(`reviews:${sinceDays}`, () => this.q(this.db.from("reviews").select("*").gte("reviewed_at", new Date(Date.now() - sinceDays * 864e5).toISOString()))); }
  async logActivity(a) { this.fresh(); return this.q(this.db.from("activity").insert({ site: a.site || "Gradify", kind: a.kind, xp: a.xp || 0, detail: a.detail || null }).select().single()); }
  // assessment attempts: one row per answer (supabase/migrations/20261101120000_assessment_attempts.sql)
  // course progress (kit/course/progress.js): one row per learner per course
  async getCourseProgress(subject) { const rows = await this.q(this.db.from("course_progress").select("state,updated_at").eq("subject", subject).limit(1)); return rows[0]?.state || null; }
  // every course's progress in one request; screens that gather several summaries at once share it for a few seconds
  async listCourseProgress() {
    if (this._cp && Date.now() - this._cp.at < 5000) return this._cp.p;
    const p = this.q(this.db.from("course_progress").select("subject,state,updated_at"));
    this._cp = { at: Date.now(), p }; p.catch(() => { this._cp = null; });
    return p;
  }
  async saveCourseProgress(subject, site, state) { const u = await this.user(); this._cp = null; await this.q(this.db.from("course_progress").upsert({ user_id: u.id, subject, site, state, updated_at: now() })); }
  // The same save, sent so that it survives the page closing (fetch keepalive). Synchronous on purpose: it is
  // called from pagehide, when awaiting anything may be too late. Returns false if it couldn't be sent this way
  // (not signed in yet, or over the browser's 64 KB keepalive limit); the device copy still syncs next visit.
  beaconCourseProgress(subject, site, state) {
    const s = this.current; if (!s?.access_token || !s.user?.id) return false;
    const body = JSON.stringify({ user_id: s.user.id, subject, site, state, updated_at: now() });
    if (body.length > 60000) return false;
    try {
      fetch(`${SUPABASE_URL}/rest/v1/course_progress`, { method: "POST", keepalive: true, body,
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${s.access_token}`, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" } }).catch(() => {});
      return true;
    } catch { return false; }
  }
  // Uploads are idempotent: each attempt has a unique id, and a row that already exists is skipped, so a failed
  // or interrupted upload can simply be sent again (kit/course/progress.js keeps the outbox).
  async logAttempt(a) { return this.logAttempts([a]); }
  async logAttempts(list) {
    if (!list.length) return;
    const rows = list.map((a) => ({ id: a.id, site: a.site, subject: a.subject, context: a.context, context_id: a.contextId, question_id: a.question.id, question_version: a.question.v, question_type: a.question.type, difficulty: a.question.d, objectives: a.question.objectives, lesson_id: a.lesson, module: a.module, unit_id: a.unit, response: a.response, score: a.score, correct: a.correct, attempt: a.attempt, confidence: a.confidence, ms: a.ms, misconception: a.misconception, marking_method: a.marking.method, marking_status: a.marking.status, schema: a.schema, created_at: a.at }));
    for (let i = 0; i < rows.length; i += 200) await this.q(this.db.from("assessment_attempts").upsert(rows.slice(i, i + 200), { onConflict: "id", ignoreDuplicates: true }));
  }
  async listAttempts(sinceDays = 400) {
    const rows = await this.q(this.db.from("assessment_attempts").select("*").gte("created_at", new Date(Date.now() - sinceDays * 864e5).toISOString()).order("created_at"));
    return rows.map((r) => ({ schema: r.schema, id: r.id, at: r.created_at, site: r.site, subject: r.subject, context: r.context, contextId: r.context_id, question: { id: r.question_id, v: r.question_version, type: r.question_type, d: r.difficulty, objectives: r.objectives || [] }, lesson: r.lesson_id, module: r.module, unit: r.unit_id, response: r.response, score: Number(r.score), correct: r.correct, attempt: r.attempt, confidence: r.confidence, ms: r.ms, misconception: r.misconception, marking: { method: r.marking_method, status: r.marking_status } }));
  }
  async listActivity(sinceDays = 400) { return this.shared(`activity:${sinceDays}`, () => this.q(this.db.from("activity").select("*").gte("at", new Date(Date.now() - sinceDays * 864e5).toISOString()))); }
  // read in pages, so a plan bigger than the server's row limit comes back whole (an export decides what was deleted
  // from what's missing, so a short read must never pass for a complete one)
  // read in pages by position in (day, id) order, each one starting after the last row seen: a page the server caps
  // short, or a row added or removed elsewhere mid-read, can't make it skip a row; the read ends at an empty page
  async listBlocks(fromDay, toDay) {
    const PAGE = 500, out = [];
    for (let last = null; ;) {
      let q = this.db.from("plan_blocks").select("*").gte("day", fromDay).lte("day", toDay);
      if (last) q = q.or(`day.gt.${last.day},and(day.eq.${last.day},id.gt.${last.id})`);
      const rows = await this.q(q.order("day").order("id").limit(PAGE));
      if (!rows.length) return out;
      out.push(...rows); last = rows[rows.length - 1];
    }
  }
  async saveBlock(b) { return b.id ? this.q(this.db.from("plan_blocks").update(b).eq("id", b.id).select().single()) : this.q(this.db.from("plan_blocks").insert(b).select().single()); }
  async deleteBlock(id) { await this.q(this.db.from("plan_blocks").delete().eq("id", id)); }
  // exact rows by id, whatever their day (an export checks each session it is about to cancel this way). One id per
  // request, so no server row cap can drop a live one from the answer; the list is only the would-be cancellations
  async blocksById(ids) {
    const out = [];
    for (const id of ids) out.push(...await this.q(this.db.from("plan_blocks").select("*").eq("id", id).limit(1)));
    return out;
  }
  // NMC revalidation record: one row per entry, the fields in jsonb (revalidation_entries table)
  async listRevalidation() { return (await this.q(this.db.from("revalidation_entries").select("*").order("occurred_on"))).map((r) => ({ ...r.entry, id: r.id, kind: r.kind, date: r.occurred_on })); }
  async saveRevalidation(e) {
    const { id, kind, date, created_at, updated_at, ...entry } = e;
    const row = { kind, occurred_on: date || new Date().toISOString().slice(0, 10), entry, updated_at: now() };
    const saved = id ? await this.q(this.db.from("revalidation_entries").update(row).eq("id", id).select().single()) : await this.q(this.db.from("revalidation_entries").insert(row).select().single());
    return { ...saved.entry, id: saved.id, kind: saved.kind, date: saved.occurred_on };
  }
  async deleteRevalidation(id) { await this.q(this.db.from("revalidation_entries").delete().eq("id", id)); }
  // goals: one row each (supabase/migrations/20261112120000_goals.sql); row-level security keeps them the learner's own
  async listGoals() { return this.q(this.db.from("goals").select("*").order("created_at")); }
  async saveGoal(g, { expect = null } = {}) {
    // updated_at is the database's (a trigger moves it forward on every change); the client only names the one it saw
    const { user_id, created_at, updated_at, ...fields } = g;
    const row = { ...fields, id: g.id || uid() };
    if (expect) {
      // an edit: applied only if nobody else has saved since it started (two devices, two tabs)
      const rows = await this.q(this.db.from("goals").update(row).eq("id", row.id).eq("updated_at", expect).select());
      if (!rows.length) throw Object.assign(new Error("This goal was changed somewhere else. Reload to see the latest version."), { conflict: true });
      return rows[0];
    }
    return this.q(this.db.from("goals").insert(row).select().single());
  }
  async deleteGoal(id) { await this.q(this.db.from("goals").delete().eq("id", id)); }
  // Move this device's goals into the account, on every signed-in visit until it succeeds. Safe to repeat or interrupt:
  // goals keep their ids, so one the account already has (an earlier move, another device) is never added twice or
  // overwritten; the device copies are removed only after the account has them all. Offline, nothing changes.
  async moveGoals(local) {
    const mine = await local.listGoals();
    if (!mine.length) return { moved: 0, already: 0 };
    const have = new Set((await this.listGoals()).map((g) => g.id));
    const rows = mine.filter((g) => g.id && !have.has(g.id)).map(({ user_id, ...g }) => g);
    if (rows.length) await this.q(this.db.from("goals").upsert(rows, { onConflict: "id", ignoreDuplicates: true }));
    for (const g of mine) await local.deleteGoal(g.id);
    return { moved: rows.length, already: mine.length - rows.length };
  }
  // the learning event ledger: if the migration hasn't been run yet, events are kept on this device instead
  async logEvent(e) {
    if (this._noLedger) return this._local().logEvent(e);
    try { const [row] = await this.q(this.db.from("learning_events").insert(e).select()); return row; }
    catch (err) { if (/learning_events|does not exist|schema cache/i.test(err.message || "")) { this._noLedger = true; return this._local().logEvent(e); } throw err; }
  }
  // an evidence row (supabase/migrations/20261215120000_evidence_and_proof.sql). Best effort: before that migration, or if
  // it fails, backfill_evidence() makes the same row later from the pack or session (same ref), so nothing is lost
  async logEvidence(e) { try { await this.q(this.db.from("learning_events").insert(e)); } catch { /* back-filled later */ } }
  async backfillEvidence() { try { return await this.q(this.db.rpc("backfill_evidence")); } catch { return null; } }
  async listEvents(limit = 500) {
    if (this._noLedger) return this._local().listEvents(limit);
    try { return await this.q(this.db.from("learning_events").select("*").order("at", { ascending: false }).limit(limit)); }
    catch { this._noLedger = true; return this._local().listEvents(limit); }
  }
  _local() { return (this._ledger ||= new LocalStore()); }
  async exportAll() {
    const t = ["profiles", "documents", "packs", "cards", "reviews", "activity", "plan_blocks"];
    const out = {};
    for (const name of t) out[name] = await this.q(this.db.from(name).select("*"));
    // tables added by later migrations: included when the migration has been run
    for (const name of ["assessment_attempts", "course_progress", "revalidation_entries", "goals", "learning_events", "answer_work"]) { try { out[name] = await this.q(this.db.from(name).select("*")); } catch { /* not set up yet */ } }
    return out;
  }
  async wipe() {
    this.fresh();
    for (const t of ["documents", "activity", "plan_blocks"]) await this.q(this.db.from(t).delete().not("id", "is", null));
    try { await this.q(this.db.from("course_progress").delete().not("subject", "is", null)); } catch { /* not set up yet */ }
    try { await this.q(this.db.from("revalidation_entries").delete().not("id", "is", null)); } catch { /* not set up yet */ }
    try { await this.q(this.db.from("goals").delete().not("id", "is", null)); } catch { /* not set up yet */ }
    try { await this.q(this.db.from("answer_work").delete().not("id", "is", null)); } catch { /* not set up yet */ }
    try { await this.q(this.db.from("learning_events").delete().not("id", "is", null)); } catch { /* not set up yet */ }
  }

  // Move everything from this device into the account (after first sign-in)
  async importLocal(local) {
    this.fresh();
    const m = await local.exportAll();
    const docIds = {}, cardIds = {};
    for (const d of m.documents) { const row = await this.addDocument(d); docIds[d.id] = row.id; }
    for (const p of m.packs) await this.addPack({ ...p, document_id: docIds[p.document_id] || null });
    for (const c of m.cards) {
      const { id, document_id, created_at, updated_at, pack_id, ...rest } = c;
      const [row] = await this.q(this.db.from("cards").insert({ ...rest, document_id: docIds[document_id] || null }).select());
      cardIds[id] = row.id;
    }
    const reviews = m.reviews.filter((r) => cardIds[r.card_id]).map(({ id, card_id, ...r }) => ({ ...r, card_id: cardIds[card_id], confidence: r.confidence ?? null, mode: r.mode || "scheduled" }));
    if (reviews.length) await this.q(this.db.from("reviews").insert(reviews));
    // activity in chunks, capped per row by the database
    const acts = m.activity.map(({ id, ...a }) => ({ ...a, xp: Math.min(500, a.xp || 0) }));
    for (let i = 0; i < acts.length; i += 200) await this.q(this.db.from("activity").insert(acts.slice(i, i + 200)));
    // the event ledger moves too, when the account has it (card ids are remapped; unknown ones are dropped)
    const evs = (m.events || []).map(({ id, user_id, ...e }) => ({ ...e, card_id: e.card_id ? cardIds[e.card_id] || null : null, concept: e.concept ? String(e.concept).replace(/^[^|]+/, (d) => docIds[d] || d) : null }));
    try { for (let i = 0; i < evs.length; i += 200) await this.q(this.db.from("learning_events").insert(evs.slice(i, i + 200))); } catch { /* not set up yet: they stay on this device */ }
    // the revalidation record, if the table exists
    for (const e of m.revalidation || []) { try { const { id, ...rest } = e; await this.saveRevalidation(rest); } catch { break; } }
    // the set-up answers go separately: the learner column may not exist yet (kit/data/profile.js)
    const { xp, learner, ...profile } = m.profile;
    await this.saveProfile(profile);
    if (learner) try { await this.saveProfile({ learner }); } catch { /* kept on this device */ }
  }
}

// A sub-site's view of the shared account: only its own notes, cards, answers and activity.
// Everything else (sign-in, saving) passes straight through to the underlying store. On
// getgradify.com, the parent of every site, the app uses the unscoped store and sees it all.
export function scopeToSite(store, site) {
  const scoped = Object.create(store);
  const docIds = async () => new Set((await store.listDocuments()).filter((d) => d.site === site).map((d) => d.id));
  return Object.assign(scoped, {
    site,
    async listDocuments() { return (await store.listDocuments()).filter((d) => d.site === site); },
    async listCards(filter = {}) { const ids = await docIds(); return (await store.listCards(filter)).filter((c) => ids.has(c.document_id)); },
    async listReviews(sinceDays) { const ids = new Set((await scoped.listCards()).map((c) => c.id)); return (await store.listReviews(sinceDays)).filter((r) => ids.has(r.card_id)); },
    async listActivity(sinceDays) { return (await store.listActivity(sinceDays)).filter((a) => a.site === site); },
    async listAttempts(sinceDays) { return (await store.listAttempts?.(sinceDays) || []).filter((a) => a.site === site); },
    async logEvent(e) { return store.logEvent?.({ site, ...e }); },
    async listEvents(limit) { return (await store.listEvents?.(limit) || []).filter((e) => !e.site || e.site === site); },
    async getProfile() { return { ...(await store.getProfile()), site }; },
    async saveProfile(patch) { return { ...(await store.saveProfile({ ...patch, site })), site }; },
    async exportAll() {
      const all = await store.exportAll(), docs = new Set(all.documents.filter((d) => d.site === site).map((d) => d.id));
      const cards = all.cards.filter((c) => docs.has(c.document_id)), cardIds = new Set(cards.map((c) => c.id));
      return { ...all, documents: all.documents.filter((d) => docs.has(d.id)), packs: (all.packs || []).filter((p) => docs.has(p.document_id)), cards,
        reviews: all.reviews.filter((r) => cardIds.has(r.card_id)), activity: all.activity.filter((a) => a.site === site) };
    },
    // deletes this site's notes (their cards and answers go with them), not the whole account
    async wipe() { for (const d of await scoped.listDocuments()) await store.deleteDocument(d.id); },
  });
}
