// Safeguarding signposts. Looks only for someone writing about themselves in the first person, so that essays about
// suicide or abuse (sociology, psychology, literature) aren't flagged. It runs in the browser; nothing is recorded or
// sent. It is a signpost, not monitoring: it misses things, and nobody is told.
const SIGNS = [
  /\bi(?:'m| am)? (?:\w+ )?(?:want(?:ing)? to|wanna|going to|gonna|plan(?:ning)? to|might|could) (?:die|kill myself|end (?:it all|my life)|hurt myself|harm myself|cut myself)\b/i,
  /\bi (?:\w+ )?(?:don'?t|do not) want to (?:be alive|live|wake up)\b/i,
  /\bi(?:'ve| have)? (?:been |started )?(?:self[- ]?harm(?:ing|ed)?|cutting myself|hurting myself|starving myself)\b/i,
  /\bi(?:'m| am) (?:feeling )?(?:suicidal|being (?:abused|hurt at home|groomed|bullied))\b/i,
  /\bi (?:feel|am) (?:so )?(?:unsafe|not safe) at home\b/i,
  /\b(?:he|she|they|someone|my (?:mum|dad|step ?\w+|uncle|aunt|brother|sister|carer|partner|teacher)) (?:hits|hurts|beats|touches) me\b/i,
  /\bi can'?t (?:cope|go on) any ?more\b/i,
];
export const inDistress = (...texts) => texts.some((t) => SIGNS.some((re) => re.test(String(t || "").replace(/[’]/g, "'"))));

export const SUPPORT = [
  ["Childline (under 19)", "0800 1111", "08001111"],
  ["Samaritans (any age, day or night)", "116 123", "116123"],
  ["In immediate danger", "999", "999"],
];

/** Show the support card if any of the texts reads as someone in trouble. Returns whether it did. */
export function signpost(...texts) {
  if (!inDistress(...texts) || typeof document === "undefined") return false;
  document.querySelector(".gf-support")?.remove();
  const el = document.createElement("aside");
  el.className = "gf-support"; el.setAttribute("role", "alert");
  el.style.cssText = "position:fixed;z-index:2147483000;left:12px;right:12px;bottom:12px;max-width:520px;margin:0 auto;padding:18px;border-radius:18px;background:#fff;color:#14141f;border:2px solid #7c3aed;box-shadow:0 12px 40px rgba(0,0,0,.25);font:16px/1.45 system-ui,sans-serif";
  el.innerHTML = `<b>You don't have to deal with this on your own.</b><p style="margin:8px 0">It sounds like something hard might be going on. You can talk to someone now, and telling an adult you trust or your school helps too.</p><ul style="margin:0 0 12px;padding-left:18px">${SUPPORT.map(([who, shown, tel]) => `<li>${who}: <a href="tel:${tel}" style="color:#5b21b6;font-weight:700">${shown}</a></li>`).join("")}</ul><button type="button" style="min-height:44px;padding:0 18px;border-radius:12px;border:0;background:#7c3aed;color:#fff;font:600 15px system-ui,sans-serif">Close</button>`;
  el.querySelector("button").addEventListener("click", () => el.remove());
  document.body.append(el);
  return true;
}
