// Spot drawings dotted about a page: small line drawings (kit/ui/art.js) set beside a heading, in the first line of a
// paragraph, or at the foot of a panel, each chosen from the words it sits next to, so a timer gets a stopwatch and
// a meal log gets a bowl. Decorative only (aria-hidden); the words carry the meaning. One drawing is used once a page.
//
//   import { spots } from "kit/ui/spot.js";
//   spots(view, { max: 12 })                 // the app: every route
//   spots(main, { max: 6, only: "h2" })      // the site: section headings only
//
// Styles: .cb-* in kit/app/app.css (the app) and kit/styles/base.css (the site).
import { art, ART } from "./art.js";

// Words → drawing, most specific first. A heading's own words are tried before the paragraph under it.
const RULES = [
  ["stopwatch", /\b(timer|stopwatch|rest (?:60|90|\d)|countdown|clock|pace|pomodoro|interval|seconds?)\b/i],
  ["dumbbell", /\b(workout|training|train|lift(?:ing)?|reps?|sets?|gym|exercise|muscles?|weights?|barbell|strength training|hypertrophy|coach)\b/i],
  ["bowl", /\b(food|meals?|nutrition|eat(?:ing)?|calories?|protein|diet|recipes?|snacks?|breakfast|lunch|dinner|macros?|fuel)\b/i],
  ["drop", /\b(water|hydrat\w*|drink(?:ing)?|drank|rain|sip)\b/i],
  ["moon", /\b(sleep|bed(?:time)?|night|tonight|wind down|dream|evenings?|recover(?:y|ing)?|fallow|rest day|late)\b/i],
  ["sun", /\b(mornings?|check[- ]?in|mood|weather|sunny|feel(?:ing|ings)?|daylight|outside|energy|today's reflection|calm|wellbeing)\b/i],
  ["music", /\b(sounds?|soundscape|music|listen\w*|noise|audio|chant|lo-?fi|playlist|podcast)\b/i],
  ["house", /\b(house|household|home|rent|flat|moving|move house|chores?|family|garden|tenanc\w*)\b/i],
  ["people", /\b(people|friends?|circles?|sharing|share|together|team|partner|connect\w*|community|ambassadors?|groups?|classmates?|swipe|study buddy|buddies|parents?|guardians?)\b/i],
  ["shield", /\b(private|privacy|secure|safe(?:ty)?|verified|proof|trust|evidence|protect\w*|consent|permissions?|encrypt\w*|lock|your data|integrity|honest)\b/i],
  ["bell", /\b(remind\w*|notif\w*|alerts?|nudges?|due soon|overdue|pinged?)\b/i],
  ["mail", /\b(e-?mail|messages?|send|sent|inbox|letters?|invit\w+|contact|newsletter|feedback)\b/i],
  ["finance", /\b(money|£|budget|pric\w+|cost|wallet|bills?|tax|saving|fees?|subscriptions?|spend\w*|bank|pay(?:ing|ment)?|grant|loan|free trial|plans? and pricing)\b/i],
  ["business", /\b(career|jobs?|cv|resume|interviews?|employ\w*|apply|applications?|skills?|work(?:place| experience)?|internships?|pro\b)\b/i],
  ["medicine", /\b(health\w*|heart|pulse|readiness|doctor|medic\w*|illness|injur\w+|vitals?|nurse|nursing|clinic\w*|pain)\b/i],
  ["ecology", /\b(seasons?|nature|leaf|plants?|green|grow(?:th|ing)?|geograph\w*|climate|environment\w*|eco)\b/i],
  ["streak", /\b(habits?|momentum|goals?|quests?|missions?|xp|routine|daily)\b/i],
  ["cards", /\b(flashcards?|cards?|recall|revis\w+|review\w*|memor\w+|spaced)\b/i],
  ["target", /\b(quiz\w*|questions?|tests?|exams?|practi[sc]e|mock\w*|marks?|focus|aim)\b/i],
  ["plan", /\b(plan\w*|week(?:ly|s)?|schedul\w+|calendar|deadlines?|timetable|dated|dates?|diary|agenda|tasks?|to-?do|big things)\b/i],
  ["progress", /\b(progress\w*|stats?|score|mastery|trend\w*|weak\w*|analytics|results?|improv\w+|insights?|grades?)\b/i],
  ["search", /\b(search|find|history|logged?|browse|look up|filter|explore|discover|nothing here|no results|empty)\b/i],
  ["book", /\b(journal|reflect\w*|diary|writ(?:e|ing)|chapter|story|stories|reading|read|qualifications?|record|notes? to self)\b/i],
  ["upload", /\b(notes?|upload\w*|import\w*|handbook|pdf|study pack|paste|bring in|scan|photos?|documents?|files?)\b/i],
  ["course", /\b(courses?|degrees?|universit\w+|college|school|academic|mygradify|learn(?:ing)?|lessons?|syllabus)\b/i],
  ["modules", /\b(modules?|units?|topics?|packs?|collections?)\b/i],
  ["path", /\b(path|journey|road|next lesson|continue|roadmap|route|steps?|big events?)\b/i],
  ["tutor", /\b(ask|tutor|ai\b|explain|chat|assistant|gradify ai|alter ego|tina|alex|ollie)\b/i],
  ["language", /\b(language\w*|translat\w+|vocab\w*|spanish|french|german|phrases?|speak\w*)\b/i],
  ["maths", /\b(maths?|numbers?|calculat\w+|equations?|graphs?|statistic\w*|algebra)\b/i],
  ["computing", /\b(code|coding|software|computer|device|install\w*|offline|sync\w*|settings|account|app\b|devices?|technology|tech\b)\b/i],
  ["art", /\b(colou?rs?|theme|design|draw\w*|creative|appearance|style|dark mode|light mode)\b/i],
  ["law", /\b(law|legal|rights|terms|policy|polic(?:ies)|rules|fair|licen[cs]es?|contract|community policy)\b/i],
  ["flask", /\b(science|experiments?|lab|chem\w*)\b/i],
  ["dna", /\b(bio\w*|genetic\w*|cells?)\b/i],
  ["atom", /\b(physics|atoms?|energy levels?)\b/i],
  ["history", /\b(past papers?|archive|timeline|earlier|previous|museum)\b/i],
  ["brain", /\b(mind|think\w*|thoughts?|stress\w*|anxi\w+|overwhelm\w*|mental|brain|memory|psychology|alter ego|tired)\b/i],
  ["sport", /\b(trophy|medal|league|rank\w*|compet\w+|achiev\w+|personal best|best week|win|wins)\b/i],
  ["library", /\b(library|bookmark\w*|saved|shelf|shelves|collection)\b/i],
  ["done", /\b(done|complete\w*|finished|well done|celebrat\w*|tick\w*|ticked)\b/i],
  ["teaching", /\b(teach\w*|classroom|class\b|educators?|tutors?|schools?)\b/i],
];
// words → every matching drawing, in rule order
export function artsFor(text) {
  const s = String(text || ""), out = [];
  for (const [name, re] of RULES) if (ART.includes(name) && re.test(s)) out.push(name);
  return out;
}

const SKIP = "nav, header, footer, button, a, dialog, [role=dialog], [role=tablist], [role=menu], .cbar, .cbar-head, .app-bar, .tabbar, .g-art, .cb-gap, .cb-sp, .loading, .fp-ring, summary, label, form[data-nospot], [data-nospot], svg, .hub-bar, .hubnav, .site-footer";
const BLOCK = ".panel, .fp-card, .sup-card, .card, .cd, .tile, section, article, aside, .box";
const SLOTS = ["l", "r", "l", "d", "l", "r"];

/** Dot small drawings about `host`. Returns how many were placed. */
export function spots(host, { max = 12, only = "h1, h2, h3", gap = 120, pool = [], minWords = 1 } = {}) {
  if (!host) return 0;
  const used = new Set([...host.querySelectorAll(".cb-sp[data-art]")].map((e) => e.dataset.art));
  let n = 0, lastY = -1e9;
  const heads = [...host.querySelectorAll(only)].filter((h) => {
    if (h.closest(SKIP) || h.querySelector(".g-art, svg, img, input, button, a")) return false;
    const t = h.textContent.trim();
    return t.length >= 3 && t.length <= 90 && t.split(/\s+/).length >= minWords && h.offsetParent !== null && !h.dataset.spot;
  });
  // fitness cards and other panels that carry a kicker instead of a heading
  const blocks = [...host.querySelectorAll(".fp-card:not(:has(h1, h2, h3)), .sup-card:not(:has(h1, h2, h3))")].filter((b) => !b.closest(SKIP) && b.offsetParent !== null && b.offsetHeight > 96 && !b.dataset.spot);
  const items = [...heads.map((h) => ({ el: h, head: h })), ...blocks.map((b) => ({ el: b, head: null }))].sort((a, b) => a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top);
  for (const { el, head } of items) {
    if (n >= max) break;
    const box = head ? head.closest(BLOCK) || head.parentElement : el, y = el.getBoundingClientRect().top + scrollY;
    if (y - lastY < gap) continue;
    const p = [...box.querySelectorAll("p")].find((x) => !x.closest(SKIP) && x.textContent.trim().length > 36 && !x.querySelector(".cb-sp")) || null;
    const names = [...artsFor(head ? head.textContent : ""), ...artsFor(p?.textContent || ""), ...artsFor(box.querySelector(".kicker, .fp-k, .eyebrow, [class*=kick]")?.textContent || "")];
    const name = [...new Set(names)].find((x) => !used.has(x)) || pool.find((x) => !used.has(x));
    if (!name) continue;
    used.add(name);
    let slot = SLOTS[n % SLOTS.length];
    if (slot === "r" && !p) slot = "l";
    if (slot === "d" && !(box.matches(".panel, .fp-card, .sup-card, .card") && box.offsetHeight > 170)) slot = "l";
    if (!head) slot = "u";
    const svg = `<span class="cb-sp cb-${slot}" data-art="${name}" aria-hidden="true">${art(name)}</span>`;
    (head || el).dataset.spot = "1"; box.dataset.spot = "1";
    if (slot === "l") {
      const t = document.createElement("span"); t.className = "cb-t";
      while (head.firstChild) t.appendChild(head.firstChild);
      head.append(t); head.classList.add("cb-hd"); head.insertAdjacentHTML("afterbegin", svg);
    } else if (slot === "r") p.insertAdjacentHTML("afterbegin", svg);
    else if (slot === "d") box.insertAdjacentHTML("beforeend", svg);
    else el.insertAdjacentHTML("afterbegin", svg);
    lastY = y; n++;
  }
  return n;
}
