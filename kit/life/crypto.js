// Gradify Life: end-to-end encryption for private records (docs/product/LIFEOS.md, "Security").
//
// When the learner turns it on, every private record (health, money, people, journal, anything marked private) is
// encrypted on the device before it's saved or synced. The account, the database and anyone holding a copy see only
// { id, _enc: { k, iv, ct } }: which key, a nonce, ciphertext. Not the area, not the title, not the size (padded).
//
// Keys:
//   passphrase ──PBKDF2-SHA256 (600k)──▶ KEK ──wraps──▶ master key (AES-256)
//   recovery key (32 random bytes, shown once) ──wraps──▶ the same master key, so a forgotten passphrase isn't fatal
//   master key ──wraps──▶ one data key per area, each with an opaque id: deleting an area's wrapped key makes every
//   record in it unreadable for good (crypto-shredding), without touching the others
// Each record's ciphertext is bound to its id and key id (AES-GCM additional data), so a ciphertext can't be moved to
// another record unnoticed. Changing the passphrase re-wraps the master key only (fast; nothing is re-encrypted).
// Keys are non-extractable CryptoKeys in memory, cleared on lock. crypto.subtle (browsers, Node 20+).
// tests/life.test.mjs

const te = new TextEncoder(), td = new TextDecoder();
const b64 = (buf) => { let s = ""; for (const x of new Uint8Array(buf)) s += String.fromCharCode(x); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const rand = (n) => crypto.getRandomValues(new Uint8Array(n));
export const ITER = 600000;
// the largest bucket keeps a sealed entry (base64 of bucket + 16-byte tag, plus id, key id and iv) under the account's
// 16 KB per-entry limit: 11776 → about 15.8 KB stored
export const BUCKETS = [512, 1024, 2048, 4096, 8192, 11776];
/** too big to seal (checked before saving, so nothing is half-saved) */
export const tooBigToSeal = (rec) => new TextEncoder().encode(JSON.stringify(rec)).length + 4 > BUCKETS.at(-1);

async function kek(pass, salt, iterations) {
  const base = await crypto.subtle.importKey("raw", te.encode(pass), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
const importAes = (raw, usages = ["encrypt", "decrypt"]) => crypto.subtle.importKey("raw", raw, { name: "AES-GCM", length: 256 }, false, usages);
async function wrapRaw(key, raw, aad) { const iv = rand(12); return { iv: b64(iv), ct: b64(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: te.encode(aad) }, key, raw)) }; }
async function unwrapRaw(key, w, aad) { return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(w.iv), additionalData: te.encode(aad) }, key, unb64(w.ct))); }
const recoveryText = (bytes) => b64(bytes).replace(/[^A-Za-z0-9]/g, "").slice(0, 40).match(/.{1,5}/g).join("-");
const recoveryBytes = async (text) => new Uint8Array(await crypto.subtle.digest("SHA-256", te.encode(String(text).replace(/[^A-Za-z0-9]/g, ""))));

/** pad to a fixed bucket so the ciphertext's length doesn't give away what kind of record it is (ISO 7816-4) */
export function pad(bytes) {
  const size = BUCKETS.find((b) => b >= bytes.length + 1); if (!size) throw new Error("Record too large to encrypt");
  const out = new Uint8Array(size); out.set(bytes); out[bytes.length] = 0x80; return out;
}
export function unpad(bytes) {
  let i = bytes.length - 1; while (i >= 0 && bytes[i] === 0) i--;
  if (i < 0 || bytes[i] !== 0x80) throw new Error("Bad padding"); return bytes.slice(0, i);
}

/**
 * A new keyring from a passphrase: { keyring (store it: wrapped keys only), recovery (show it once) }.
 * keyring = { v, salt, iter, master: {iv,ct}, rescue: {iv,ct}, areas: { [area]: { id, iv, ct } } }
 */
export async function createKeyring(pass, { iterations = ITER, areas = [] } = {}) {
  if (String(pass || "").length < 12) throw new Error("Use at least 12 characters.");
  const salt = rand(16), masterRaw = rand(32), recovery = rand(32), recoveryCode = recoveryText(recovery);
  const kr = { v: 1, salt: b64(salt), iter: iterations, master: await wrapRaw(await kek(pass, salt, iterations), masterRaw, "master"),
    rescue: await wrapRaw(await importAes(await recoveryBytes(recoveryCode)), masterRaw, "rescue"), areas: {} };
  const master = await importAes(masterRaw);
  for (const a of areas) kr.areas[a] = await newAreaKey(master, a);
  masterRaw.fill(0);
  return { keyring: kr, recovery: recoveryCode };
}
async function newAreaKey(master, area) { const id = b64(rand(9)).replace(/[^A-Za-z0-9]/g, "x"); const raw = rand(32); const w = await wrapRaw(master, raw, `area:${id}`); raw.fill(0); return { id, ...w, area }; }

/** open a keyring with the passphrase or the recovery code: { master, keys: Map(id → CryptoKey), idOf: area → id } */
export async function unlockKeyring(kr, secret, { recovery = false } = {}) {
  let masterRaw;
  try {
    masterRaw = recovery ? await unwrapRaw(await importAes(await recoveryBytes(secret)), kr.rescue, "rescue") : await unwrapRaw(await kek(secret, unb64(kr.salt), kr.iter), kr.master, "master");
  } catch { throw new Error(recovery ? "That recovery code doesn't match" : "Wrong passphrase"); }
  const session = { kr, masterRaw, master: await importAes(masterRaw), keys: new Map(), idOf: {} };
  for (const [area, w] of Object.entries(kr.areas)) { const raw = await unwrapRaw(session.master, w, `area:${w.id}`); session.keys.set(w.id, await importAes(raw)); session.idOf[area] = w.id; raw.fill(0); }
  return session;
}
/** the area's key in an open session, making one (and adding it to the keyring) if the area has none yet */
export async function areaKey(session, area) {
  // two records sealed at once in a new area must share one key, not mint two (one would be lost on reload)
  session.making ||= new Map();
  if (!session.idOf[area]) {
    if (!session.making.has(area)) session.making.set(area, (async () => { const w = await newAreaKey(session.master, area); session.kr.areas = { ...session.kr.areas, [area]: w }; const raw = await unwrapRaw(session.master, w, `area:${w.id}`); session.keys.set(w.id, await importAes(raw)); raw.fill(0); session.idOf[area] = w.id; session.onKeyring?.(session.kr); })().finally(() => session.making.delete(area)));
    await session.making.get(area);
  }
  return { id: session.idOf[area], key: session.keys.get(session.idOf[area]) };
}
/** a new passphrase: the master key is re-wrapped; records and the recovery code are unchanged */
export async function changePassphrase(session, pass, { iterations = ITER } = {}) {
  if (String(pass || "").length < 12) throw new Error("Use at least 12 characters.");
  const salt = rand(16);
  // a copy, taken before the wait: a lock meanwhile zeroes session.masterRaw, and wrapping zeros would lose the keyring
  const raw = session.masterRaw.slice();
  let master; try { master = await wrapRaw(await kek(pass, salt, iterations), raw, "master"); } finally { raw.fill(0); }
  // the keyring as it is now, after the wait (an area shredded meanwhile stays shredded)
  session.kr = { ...session.kr, salt: b64(salt), iter: iterations, master };
  return session.kr;
}
/** crypto-shredding: the area's key goes from the keyring, so its records can never be decrypted again */
export function shredArea(kr, area) { const { [area]: gone, ...rest } = kr.areas || {}; return { keyring: { ...kr, areas: rest }, shreddedId: gone?.id || null }; }
export function lockSession(session) { if (session?.masterRaw) session.masterRaw.fill(0); if (session) { session.keys.clear(); session.master = null; } }

/** encrypt one record: { id, _enc: { k, iv, ct } } (the id stays, so sync can merge it; nothing else is readable) */
export async function sealRecord(session, rec) {
  const { id: k, key } = await areaKey(session, rec.domain);
  const iv = rand(12), body = pad(te.encode(JSON.stringify(rec)));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: te.encode(`${rec.id}|${k}`) }, key, body);
  return { id: rec.id, _enc: { k, iv: b64(iv), ct: b64(ct) } };
}
export async function openRecord(session, sealed) {
  const key = session.keys.get(sealed._enc.k); if (!key) throw new Error("No key for this record (its area was deleted)");
  const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(sealed._enc.iv), additionalData: te.encode(`${sealed.id}|${sealed._enc.k}`) }, key, unb64(sealed._enc.ct));
  const rec = JSON.parse(td.decode(unpad(new Uint8Array(pt))));
  if (rec.id !== sealed.id) throw new Error("Record id mismatch");
  return rec;
}
export const isSealed = (v) => Boolean(v && v._enc && v._enc.ct);

/**
 * A backend that keeps private records encrypted (kit/life/model.js createRepo takes it in place of lifeBackend).
 * The repository is synchronous, so: unlock() decrypts every sealed record into memory once; list() serves plain
 * and decrypted records; put() updates memory at once and writes the ciphertext straight after (flush() waits for
 * it). While locked, sealed records aren't listed at all (lockedCount() says how many there are) and can't change.
 */
export function secureBackend(inner, { shouldSeal = (v) => Boolean(v?.private) } = {}) {
  let session = null, enabled = false, failed = new Map(), locking = false;
  const tooBig = new Map(); // key → title of a private record still in plain text because it's too big to seal
  const open = new Map(), pending = new Set();
  // every write to a key gets a number; a seal that finishes after a newer write (or a delete) is dropped
  const latest = new Map(), bump = (key) => { const n = (latest.get(key) || 0) + 1; latest.set(key, n); return n; };
  // a background seal that fails keeps its plaintext here (in memory only) and is retried by flush(); never unhandled
  const write = (key, value) => {
    const n = bump(key), s = session;
    // a failure after the session has ended (locked) isn't kept: nothing private stays in memory once locked
    const fail = (e) => { if (latest.get(key) === n && session === s) failed.set(key, { value, error: e }); };
    // never rejects (a failed store counts as a failed seal), and always leaves pending, so locking can't hang on it
    const p = sealRecord(s, value).then((x) => { if (latest.get(key) !== n) return; try { inner.put(key, x); failed.delete(key); tooBig.delete(key); } catch (e) { fail(e); } }, fail);
    pending.add(p); p.finally(() => pending.delete(p)); return p;
  };
  const sealedEntries = () => inner.list().filter((e) => isSealed(e.value));
  const sealedAt = (key) => isSealed(inner.list().find((e) => e.key === key)?.value);
  // on once enable() ran, or once a keyring is stored (for example, synced here from another device)
  const isOn = () => enabled || inner.list().some((e) => e.key === "_keys");
  return {
    list() {
      // locked (or locking): no private record is listed, not even one still in plain text (too long to seal)
      if (isOn() && (!session || locking)) return inner.list().filter((e) => !isSealed(e.value) && !(e.value?.id && shouldSeal(e.value)));
      return [...inner.list().filter((e) => !isSealed(e.value)).filter((e) => !open.has(e.key)), ...[...open].map(([key, value]) => ({ key, value }))];
    },
    /** every stored key, sealed ones included (for deleting everything while locked) */
    keys() { return [...new Set([...inner.list().map((e) => e.key), ...open.keys()])]; },
    put(key, value) {
      // while locked, a sealed record can't change: not even to plaintext (an undo or rollback of an older copy)
      if (isOn() && !session && sealedAt(key)) throw new Error("Unlock your private records first");
      // while locking, a private record (sealed, or with its save still under way) can't be replaced by anything, a
      // plain copy included (an undo or rollback): it would cancel the save or put plaintext over the ciphertext
      if (locking && (sealedAt(key) || open.has(key))) throw new Error("Your private records are locking. Unlock them again to change this.");
      if (isOn() && value && value.id && shouldSeal(value)) {
        if (!session) throw new Error("Unlock your private records first");
        // locking has started: a new private change would be sealed after the keys go, so it's refused, never lost quietly
        if (locking) throw new Error("Your private records are locking. Unlock them again to change this.");
        if (tooBigToSeal(value)) throw new Error("This private record is too long to encrypt. Shorten its notes.");
        open.set(key, value); write(key, value);
      } else { bump(key); open.delete(key); failed.delete(key); tooBig.delete(key); inner.put(key, value); }
    },
    del(key) { bump(key); open.delete(key); failed.delete(key); tooBig.delete(key); inner.del(key); },
    async unlock(s) {
      const opened = new Map();
      try {
        for (const e of sealedEntries()) { try { opened.set(e.key, await openRecord(s, e.value)); } catch { /* its area was shredded: unreadable by design */ } }
        // anything private still in plain text (from before encryption was on) is encrypted now
        const plain = inner.list().filter((e) => !isSealed(e.value) && e.value?.id && shouldSeal(e.value));
        // rebuilt from what's stored now: another device may have shortened, sealed or deleted one while this was locked
        tooBig.clear();
        // one too big to seal (from before encryption, or another device) is left as it is and reported, never blocks unlocking
        for (const e of plain) { if (tooBigToSeal(e.value)) { tooBig.set(e.key, e.value.title || e.key); continue; } const x = await sealRecord(s, e.value); inner.put(e.key, x); opened.set(e.key, e.value); }
      } catch (e) { lockSession(s); throw e; } // nothing half-open: no session, no plaintext kept
      session = s; enabled = true; open.clear(); for (const [k, v] of opened) open.set(k, v);
      return open.size;
    },
    lock() { lockSession(session); session = null; open.clear(); failed.clear(); },
    enable(on) { enabled = on; },
    isUnlocked: () => Boolean(session),
    lockedCount: () => (session ? 0 : sealedEntries().filter((e) => !String(e.key).startsWith("_")).length), // records, not their history
    /** wait for every pending seal; retry any that failed; resolves with how many private records still aren't
     *  encrypted (failed seals, and ones too long to seal, which stay in plain text until they're shortened) */
    async flush() {
      while (pending.size) await Promise.all([...pending]);
      if (session) for (const [k, f] of [...failed]) await write(k, f.value);
      return failed.size + tooBig.size;
    },
    /** what isn't encrypted yet: kind "seal" (a change not stored at all, kept in memory) or "tooBig" (stored, in plain text) */
    failures: () => [...[...failed].map(([key, f]) => ({ key, kind: "seal", error: String(f.error?.message || f.error) })), ...[...tooBig].map(([key, title]) => ({ key, kind: "tooBig", title, error: `“${title}” is too long to encrypt: shorten its notes` }))],
    /**
     * Lock once every seal in flight (including ones started while waiting) has finished, and failed ones have been
     * retried. New private changes are refused meanwhile. Resolves with how many changes still couldn't be encrypted:
     * those are dropped with the keys (nothing private stays in memory once locked), and the caller must say so.
     */
    async lockWhenWritten() {
      if (!session) return 0;
      // reads and private changes stop at once; the keys stay only until the seals under way have finished
      locking = true;
      let lost = 0;
      try {
        while (pending.size) await Promise.all([...pending]);
        for (const [k, f] of [...failed]) await write(k, f.value);
        lost = failed.size;
      } finally { this.lock(); locking = false; }
      return lost;
    },
    session: () => session,
  };
}
