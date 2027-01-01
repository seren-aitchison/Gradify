// Email + password sign-up and sign-in: two fields, nothing else (name, school and exam board are asked later).
// Beside the email link and Google, never instead of them. The password goes to Supabase's own auth calls
// (kit/data/store.js) and is never stored, logged or sent to Analytics here.
export const MIN_PASSWORD = 8;

/** The two modes' labels and the autocomplete hint for the password field (the password manager saves or fills it). */
export const MODES = {
  up: { title: "Create an account with a password", go: "Create account", auto: "new-password", hint: `At least ${MIN_PASSWORD} characters.`, switch: "Already have an account? Sign in" },
  in: { title: "Sign in with your password", go: "Sign in", auto: "current-password", hint: "", switch: "New here? Create an account" },
};

/** The form's markup. `id` keeps ids unique when more than one form is on a page. */
export function passwordFormHtml(id, { esc = (x) => x } = {}) {
  const i = esc(id), m = MODES.up;
  return `<form id="${i}-pw" class="signin pw-form" data-mode="up" novalidate>
    <p class="sub pw-mode">${m.title}</p>
    <label for="${i}-pw-email">Email</label>
    <input id="${i}-pw-email" name="email" type="email" required placeholder="you@example.com" autocomplete="email" inputmode="email">
    <label for="${i}-pw-pass">Password</label>
    <span class="pw-wrap"><input id="${i}-pw-pass" name="password" type="password" required minlength="${MIN_PASSWORD}" autocomplete="${m.auto}" aria-describedby="${i}-pw-hint"><button type="button" class="btn btn-ghost btn-sm pw-show" aria-controls="${i}-pw-pass" aria-pressed="false">Show password</button></span>
    <p class="sub pw-hint" id="${i}-pw-hint">${m.hint}</p>
    <p class="pw-err" role="alert"></p>
    <button class="btn btn-primary lg btn-sm pw-go" type="submit"><span>${m.go}</span></button>
    <p class="sub pw-links"><button type="button" class="btn btn-ghost btn-sm pw-switch">${m.switch}</button> <button type="button" class="btn btn-ghost btn-sm pw-forgot" hidden>Forgot your password?</button></p>
    <p class="sub pw-age">Accounts are for people aged 13 and over. By using one you agree to the <a href="/terms.html">terms</a>; see the <a href="/privacy.html">privacy page</a>.</p>
  </form>`;
}

/** Why the form can't go yet, or "". */
export function problem(mode, email, password) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "")) return "Enter a valid email address.";
  if (!password) return "Enter your password.";
  if (mode === "up" && password.length < MIN_PASSWORD) return `Choose a password of at least ${MIN_PASSWORD} characters.`;
  return "";
}

/** Wire the form from passwordFormHtml. onConfirm(email) runs when the email must be confirmed before signing in. */
export function wirePasswordForm(root, { store, toast = () => {}, onConfirm = () => {}, onStart = () => {} }) {
  const form = root.querySelector(".pw-form"); if (!form) return;
  const $ = (s) => form.querySelector(s), email = $('input[name="email"]'), pass = $('input[name="password"]'), err = $(".pw-err");
  const mode = () => form.dataset.mode;
  const setMode = (m) => {
    form.dataset.mode = m; const t = MODES[m];
    $(".pw-mode").textContent = t.title; $(".pw-go span").textContent = t.go; pass.autocomplete = t.auto;
    $(".pw-hint").textContent = t.hint; $(".pw-hint").hidden = !t.hint; $(".pw-switch").textContent = t.switch;
    $(".pw-forgot").hidden = m !== "in"; err.textContent = "";
  };
  $(".pw-switch").addEventListener("click", () => setMode(mode() === "up" ? "in" : "up"));
  $(".pw-show").addEventListener("click", (e) => {
    const on = pass.type === "password"; pass.type = on ? "text" : "password";
    e.currentTarget.setAttribute("aria-pressed", String(on)); e.currentTarget.textContent = on ? "Hide password" : "Show password";
  });
  $(".pw-forgot").addEventListener("click", async () => {
    const e = email.value.trim();
    if (problem("in", e, "x")) { err.textContent = "Enter your email above, then choose Forgot your password."; email.focus(); return; }
    try { await store.resetPassword(e); err.textContent = ""; toast("If that email has an account, a password reset link is on its way."); }
    catch (x) { err.textContent = x.message; }
  });
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const m = mode(), e = email.value.trim(), bad = problem(m, e, pass.value);
    if (bad) { err.textContent = bad; (/email/i.test(bad) ? email : pass).focus(); return; }
    err.textContent = ""; const btn = $(".pw-go"); btn.disabled = true;
    try {
      onStart(m);
      if (m === "up") { const r = await store.signUpWithPassword(e, pass.value); if (r?.confirm) onConfirm(e); }
      else await store.signInWithPassword(e, pass.value);
      pass.value = "";   // signed in: the page reloads into the account
    } catch (x) { btn.disabled = false; err.textContent = x.message || "That didn't work. Try again."; }
  });
}
