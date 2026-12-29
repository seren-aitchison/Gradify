// "No inappropriate names": one check for every place a person picks a name other people will see (live quiz, classes).
// It is a safety net, not a promise: it catches the common slurs, swearing, sexual words and harassment, including
// look-alike spellings (l33t, spaced out, repeated letters, accents), without blocking innocent names like "Scunthorpe",
// "Dickinson" or "Cassandra" (short words only match as whole words; only long, unambiguous ones match inside a word).
// The same SEVERE list is repeated in the class_join migration; a test keeps the two identical.

/** Match anywhere in the squashed name: long and unambiguous enough that they don't appear inside ordinary words. */
export const SEVERE = ["nigger", "nigga", "faggot", "retard", "paedo", "pedophile", "whore", "bastard", "bollocks", "wanker", "motherfucker", "fuck", "shit", "pussy", "twat", "slut", "dildo", "blowjob", "handjob", "cumshot", "porn", "hitler", "jihad", "killyourself", "suicide"];
/** Only match as a whole word (so "Dickinson", "Assad", "Cassandra", "Essex" are fine). */
export const WORDS = ["cunt", "cunts", "kkk", "kys", "nazi", "nazis", "rapist", "ass", "arse", "dick", "cock", "cum", "tit", "tits", "boob", "boobs", "piss", "crap", "damn", "fag", "fags", "gay", "homo", "tranny", "spic", "chink", "coon", "kike", "paki", "sex", "sexy", "nude", "nudes", "horny", "anal", "rape", "raped", "bitch", "prick", "dyke", "penis", "vagina", "nsfw", "kill", "die", "idiot", "stupid", "ugly", "fat", "loser"];

const LEET = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b", "9": "g", "@": "a", "$": "s", "!": "i", "|": "i", "+": "t", "€": "e", "£": "l" };
const fold = (s) => String(s ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[01345789@$!|+€£]/g, (c) => LEET[c]);
/** letters only, runs of the same letter collapsed ("fuuuck" → "fuck") */
const squash = (s) => fold(s).replace(/[^a-z]/g, "").replace(/(.)\1+/g, "$1");
const SEVERE_SQ = SEVERE.map((w) => ({ w, sq: w.replace(/(.)\1+/g, "$1") }));
const WORDS_SQ = new Set(WORDS.map((w) => w.replace(/(.)\1+/g, "$1")));

/** "" when the name is fine, otherwise a short reason code ("rude") */
export function nameProblem(name) {
  const raw = String(name ?? "");
  const sq = squash(raw);
  if (!sq) return "";
  if (SEVERE_SQ.some((x) => sq.includes(x.sq))) return "rude";
  // whole words, from the name as typed (letters/leet only) and from letters spaced out like "s e x"
  const tokens = fold(raw).split(/[^a-z]+/).filter(Boolean).map((t) => t.replace(/(.)\1+/g, "$1"));
  if (tokens.some((t) => WORDS_SQ.has(t))) return "rude";
  const spaced = fold(raw).replace(/\b([a-z])[\s._-]+(?=[a-z]\b)/g, "$1");
  if (spaced !== fold(raw) && spaced.split(/[^a-z]+/).some((t) => WORDS_SQ.has(t.replace(/(.)\1+/g, "$1")))) return "rude";
  return "";
}

export const NAME_MESSAGE = "Please pick a friendlier name. Your name is shown to everyone in the game.";
