// Quality checks for sets going into the shared library (tests/quiz-quality.test.mjs). A "block" stops the set being
// offered or imported; a "warn" is shown to the teacher and to the moderator reviewing it.
const PERSONAL = /[\w.+-]+@[\w-]+\.[\w.]+|https?:\/\/|\b(?:\+?44|0)\d[\d\s]{8,}\b/i;
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Problems with a list of cards: [{ level: "block" | "warn", text }] */
export function checkCards(cards = []) {
  const out = [], cs = Array.isArray(cards) ? cards : [];
  if (cs.length < 5) out.push({ level: "block", text: `Needs at least 5 cards (has ${cs.length}).` });
  if (cs.length > 60) out.push({ level: "block", text: "No more than 60 cards in one set." });
  const empty = cs.filter((c) => !String(c?.front || "").trim() || !String(c?.back || "").trim()).length;
  if (empty) out.push({ level: "block", text: `${empty} card${empty === 1 ? " has" : "s have"} an empty side.` });
  const long = cs.filter((c) => String(c?.front || "").length > 200 || String(c?.back || "").length > 200).length;
  if (long) out.push({ level: "block", text: `${long} card${long === 1 ? " is" : "s are"} over 200 characters a side.` });
  const seen = new Set(); let dup = 0;
  for (const c of cs) { const k = norm(c?.front); if (!k) continue; if (seen.has(k)) dup++; seen.add(k); }
  if (dup) out.push({ level: "warn", text: `${dup} card${dup === 1 ? " repeats" : "s repeat"} a question already in the set.` });
  const same = cs.filter((c) => norm(c?.front) && norm(c?.front) === norm(c?.back)).length;
  if (same) out.push({ level: "warn", text: `${same} card${same === 1 ? " has" : "s have"} the same text on both sides.` });
  if (cs.some((c) => PERSONAL.test(`${c?.front} ${c?.back}`))) out.push({ level: "block", text: "A card contains an email address, phone number or web link. Remove it." });
  return out;
}

const LICENCES = { original: "Your own work", cc0: "Public domain (CC0)", "cc-by": "CC BY", "cc-by-sa": "CC BY-SA" };
export const LICENCE_NAMES = LICENCES;

/** Problems with a pack of sets to import (an array of items): [{ item, level, text }] — item is 1-based, 0 for the pack itself */
export function checkPack(items) {
  if (!Array.isArray(items) || !items.length) return [{ item: 0, level: "block", text: "A pack is a list of sets, and it can't be empty." }];
  const out = []; if (items.length > 25) out.push({ item: 0, level: "block", text: "No more than 25 sets in one import." });
  items.forEach((it, i) => {
    const n = i + 1, add = (level, text) => out.push({ item: n, level, text });
    for (const k of ["title", "subject", "year"]) if (!String(it?.[k] || "").trim()) add("block", `Missing ${k}.`);
    if (!LICENCES[it?.licence]) add("block", "Missing licence: use original, cc0, cc-by or cc-by-sa.");
    else if (/^cc-by/.test(it.licence) && !String(it.credit || "").trim()) add("block", "A Creative Commons set needs a credit line.");
    if (String(it?.description || "").length > 400) add("block", "Description is over 400 characters.");
    for (const p of checkCards(it?.cards)) add(p.level, p.text);
  });
  return out;
}

/** only the problems that stop a set */
export const blocking = (problems) => problems.filter((p) => p.level === "block");
