// Gradify Life: the emergency and important-information vault (docs/product/LIFEOS.md, "Emergency vault").
//
// Emergency contacts, medical information, insurance, where important documents are, what to do in an emergency.
// Encrypted on this device before it's saved: AES-256-GCM, with a key made from the learner's passphrase by PBKDF2
// (SHA-256, 600,000 iterations) and a random salt. Only { v, salt, iv, ct } is stored or synced, so Gradify, its
// database and anyone who reads a copy see ciphertext. The passphrase is never stored: forget it and the vault can't
// be opened, by anyone (the screen says so before the vault is made). A wrong passphrase fails the GCM check: nothing
// half-decrypts. Uses crypto.subtle (browsers, Node 20+) (tests/life.test.mjs).

const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = (buf) => { let s = ""; for (const b of new Uint8Array(buf)) s += String.fromCharCode(b); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
export const ITERATIONS = 600000;
export const SECTIONS = Object.freeze([
  ["contacts", "Emergency contacts", "Who to call, and how"],
  ["medical", "Medical information", "Conditions, allergies, medication, blood type, GP"],
  ["insurance", "Insurance", "Policies and numbers"],
  ["documents", "Important documents", "Where the passport, will and deeds are"],
  ["instructions", "If something happens", "What you'd want someone to do"],
]);

export function passphraseProblem(p) {
  const s = String(p || "");
  if (s.length < 12) return "Use at least 12 characters: a few unrelated words is easiest to remember.";
  if (/^(.)\1+$/.test(s) || /^(password|123456)/i.test(s)) return "That's too easy to guess.";
  return null;
}

async function keyFrom(pass, salt, iterations = ITERATIONS) {
  const base = await crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

/** encrypt the vault's contents: returns { v: 1, salt, iv, ct, iterations, at } (strings only, safe to store) */
export async function seal(contents, pass, { iterations = ITERATIONS, now = new Date() } = {}) {
  const problem = passphraseProblem(pass); if (problem) throw new Error(problem);
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await keyFrom(pass, salt, iterations);
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: enc.encode("gradify-life-vault/1") }, key, enc.encode(JSON.stringify(contents ?? {})));
  return { v: 1, salt: b64(salt), iv: b64(iv), ct: b64(ct), iterations, at: new Date(now).toISOString() };
}

/** decrypt: the contents, or throws "Wrong passphrase" (a changed or wrong ciphertext fails the same way) */
export async function open(sealed, pass) {
  if (!sealed?.ct) throw new Error("There's no vault yet");
  try {
    const key = await keyFrom(pass, unb64(sealed.salt), sealed.iterations || ITERATIONS);
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(sealed.iv), additionalData: enc.encode("gradify-life-vault/1") }, key, unb64(sealed.ct));
    return JSON.parse(dec.decode(pt));
  } catch { throw new Error("Wrong passphrase"); }
}
