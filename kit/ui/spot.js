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
  // subjects first: a subject's own drawing beats the level or board named beside it
  ["dna", /\b(bio\w*|genetic\w*|cells?|mitosis|meiosis|dna|enzymes?|evolution)\b/i],
  ["flask", /\b(chem\w*|experiments?|lab|reactions?|molarity|molality|acids?|moles?)\b/i],
  ["atom", /\b(physics|atoms?|nuclear|radioactiv\w+|quantum)\b/i],
  ["maths", /\b(maths?|mathematics|statistic\w*|algebra|calculus|trigonometry|correlation|probability)\b/i],
  ["computing", /\b(computer science|computing|coding|programming|software|python|algorithms?|data science)\b/i],
  ["brain", /\b(psycholog\w+|neuroscience|cognitive|memory)\b/i],
  ["finance", /\b(econom\w+|financ\w+|accounting|invest\w+)\b/i],
  ["business", /\b(business|marketing|management|entrepreneur\w*)\b/i],
  ["art", /\b(art and design|art|painting|drawing)\b/i],
  ["music", /\b(music|composition|instrument\w*)\b/i],
  ["language", /\b(french|spanish|german|italian|mandarin|latin|languages?|modern foreign)\b/i],
  ["law", /\b(law|legal|criminal law|jurisprudence)\b/i],
  ["medicine", /\b(medicine|medical|biomedical)\b/i],
  ["stopwatch", /\b(timer|stopwatch|rest (?:60|90|\d)|countdown|clock|pace|pomodoro|interval|seconds?)\b/i],
  ["dumbbell", /\b(workout|training|train|lift(?:ing)?|reps?|sets?|gym|exercise|muscles?|weights?|barbell|strength training|hypertrophy|coach)\b/i],
  ["bowl", /\b(food|meals?|nutrition|eat(?:ing)?|calories?|protein|diet|recipes?|snacks?|breakfast|lunch|dinner|macros?|fuel)\b/i],
  ["drop", /\b(water|hydrat\w*|drink(?:ing)?|drank|rain|sip)\b/i],
  ["moon", /\b(sleep|bed(?:time)?|night|tonight|wind down|dream|evenings?|recover(?:y|ing)?|fallow|rest day|late)\b/i],
  ["sun", /\b(mornings?|check[- ]?in|mood|weather|sunny|feel(?:ing|ings)?|daylight|outside|energy|today's reflection|calm|wellbeing)\b/i],
  ["music", /\b(sounds?|soundscape|music|listen\w*|noise|audio|chant|lo-?fi|playlist|podcast)\b/i],
  ["house", /\b(house|household|home|rent|flat|moving|move house|chores?|family|garden|tenanc\w*)\b/i],
  ["people", /\b(people|friends?|circles?|sharing|share|team|partner|connect\w*|community|ambassadors?|groups?|classmates?|swipe|study buddy|buddies|parents?|guardians?)\b/i],
  ["shield", /\b(private|privacy|secure|safe(?:ty)?|verified|proof|trust|evidence|protect\w*|consent|permissions?|encrypt\w*|lock|your data|integrity|honest)\b/i],
  ["bell", /\b(remind\w*|notif\w*|alerts?|nudges?|due soon|overdue|pinged?)\b/i],
  ["mail", /\b(e-?mail|messages?|send|sent|inbox|letters?|invit\w+|contact|newsletter|feedback)\b/i],
  // ---- subjects, sub-subjects, ages, exam boards, pages, tools, functions ----
  ["paper", /\b(past papers?|exam papers?|papers?|worksheets?|mocks?|assessments?|exam questions?)\b/i],
  ["checklist", /\b(checklists?|tick list|requirements?|what you need|criteria|mark schemes?|to do list)\b/i],
  ["medal", /\b(results?|top grades?|distinction|merit|first class|honours|prizes?|grades? achieved)\b/i],
  ["blocks", /\b(primary|ks1|ks2|key stage [12]|early years|reception|year [1-6]|ages? [4-9]|kids|children|junior|11\+|youth)\b/i],
  ["backpack", /\b(secondary|ks3|ks4|key stage [34]|year (?:7|8|9|10|11)|ages? 1[1-6]|pupils?|homework|term time|students?)\b/i],
  ["seedling", /\b(beginners?|foundation|first steps|new to|basics|essentials|introduc\w+|getting started|starter)\b/i],
  ["globe", /\b(geograph\w*|world|global|countries|international|travel|abroad|earth|planet)\b/i],
  ["mountain", /\b(mountains?|landforms?|tectonic\w*|volcan\w*|rivers?|coasts?|hik\w+)\b/i],
  ["cloud", /\b(weather|clouds?|atmosphere|forecast|climate change)\b/i],
  ["tree", /\b(trees?|forests?|woodland|biodiversity|habitats?|ecosystems?|photosynthesis)\b/i],
  ["microscope", /\b(microscop\w+|cell biology|bacteria|organisms?|specimens?|microbio\w*)\b/i],
  ["magnet", /\b(magnet\w*|forces?|gravity|motion|fields?)\b/i],
  ["bulb", /\b(ideas?|electric\w*|circuits?|inventions?|insights?|tips?|tricks?|philosoph\w*|religio\w*|ethics|how it works|why)\b/i],
  ["calculator", /\b(calculat\w+|arithmetic|percentages?|fractions?|number work|sums?)\b/i],
  ["abacus", /\b(counting|times tables?|multiplication|numeracy|number bonds?)\b/i],
  ["ruler", /\b(geometry|measur\w+|design and tech\w*|technical drawing|angles?|shapes?)\b/i],
  ["scroll", /\b(ancient|medieval|tudors?|romans?|empires?|wars?|sources?|victorian|historical)\b/i],
  ["quill", /\b(poetry|poems?|literature|novels?|shakespeare|creative writing|essays?|prose|set texts?|english)\b/i],
  ["mask", /\b(drama|theatre|performing|acting|media studies)\b/i],
  ["camera", /\b(photo\w*|camera|images?|pictures?|scanning)\b/i],
  ["hammer", /\b(design technology|d&t|woodwork|construction|workshop|diy)\b/i],
  ["shoe", /\b(pe|physical education|running|walking|steps|jogg\w+|athletics|marathon)\b/i],
  ["rocket", /\b(launch\w*|get going|boost|space|astronom\w+|ambition|fast track|take off)\b/i],
  ["gavel", /\b(courts?|justice|trial|crime|criminal|judge|ruling|lawyers?)\b/i],
  ["stethoscope", /\b(nurs\w+|clinical|patients?|gp|diagnos\w+|anatomy|physiology)\b/i],
  ["tooth", /\b(dent\w+|teeth|tooth|oral health)\b/i],
  ["paw", /\b(vet\w*|animals?|pets?|zoology|dogs?|cats?)\b/i],
  ["pill", /\b(pharma\w*|drugs?|dosage|prescri\w+|medicines?)\b/i],
  ["puzzle", /\b(puzzles?|logic|problem[- ]solving|riddles?|brain teasers?|games?|challenges?)\b/i],
  ["chess", /\b(strategy|chess|tactics?|game theory|decisions?)\b/i],
  ["mug", /\b(breaks?|coffee|tea|cafe|café|cosy|pause|relax\w*)\b/i],
  ["hourglass", /\b(time|hours?|duration|how long|waiting|soon|coming up|last minute)\b/i],
  ["bolt", /\b(fast|quick\w*|instant\w*|speed\w*|rapid|in minutes|automatic\w*|power\w*|lightning)\b/i],
  ["wand", /\b(generat\w+|magic|convert\w*|turn\w* .* into|auto-?\w*)\b/i],
  ["sliders", /\b(settings|preferences?|customi[sz]\w+|adjust\w*|options|controls?|tune|personali[sz]\w+)\b/i],
  ["bookmark", /\b(bookmark\w*|save for later|saved|favourites?)\b/i],
  ["pin", /\b(pinn?ed?|pinning|location|nearby|where|places?|address)\b/i],
  ["link", /\b(links?|urls?|embed\w*|web|integrations?)\b/i],
  ["mic", /\b(voice|speak\w*|speech|talk\w*|pronunciation|oral|dictat\w+|microphones?)\b/i],
  ["headphones", /\b(podcasts?|chant\w*|audio|listen\w*|episodes?|hear)\b/i],
  ["video", /\b(videos?|watch\w*|films?|clips?|explainers?|youtube|lectures?|recorded)\b/i],
  ["mindmap", /\b(mind ?maps?|concept maps?|diagrams?|brainstorm\w*)\b/i],
  ["sheet", /\b(cheat ?sheets?|summar\w+|one-page|revision sheets?|crib|quick reference|formula sheets?)\b/i],
  ["star", /\b(stars?|ratings?|rated|featured|popular|loved|best)\b/i],
  ["gift", /\b(free|gifts?|offers?|bonus|discounts?|rewards?|referrals?|trials?)\b/i],
  ["key", /\b(sign ?in|log ?in|passwords?|access|unlock\w*|keys?)\b/i],
  ["heart", /\b(love|care|kind\w*|thank\w*|support\w*|charit\w+|volunteer\w*|giving)\b/i],
  ["printer", /\b(print\w*|handouts?|hard copy)\b/i],
  ["lock", /\b(locked?|security|pro only|upgrade|paid|premium|gradify pro|gradify ultra)\b/i],
  ["eye", /\b(accessib\w+|vision|visual\w*|dyslexi\w*|contrast|fonts?|text size|display|reading aids?)\b/i],
  ["chat", /\b(chat|conversations?|discuss\w+|forums?|comments?|faq|frequently asked|contact us|ask us)\b/i],
  ["plug", /\b(offline|plug|extensions?|api|connected)\b/i],
  ["flag", /\b(milestones?|flags?|report\w*|landmark|goal reached|target date)\b/i],
  ["wifi", /\b(wi-?fi|connection|network|internet|no signal)\b/i],
  ["download", /\b(download\w*|get the app|app store|export\w*)\b/i],
  ["notebook", /\b(notebooks?|lecture notes|class notes|jot|workbook|profiles?)\b/i],
  ["handshake", /\b(partner\w*|agreements?|collaborat\w+|work with us|institutions?|deal|pledge|why trust)\b/i],
  ["finance", /\b(money|£|budget|pric\w+|cost|wallet|bills?|tax|saving|fees?|subscriptions?|spend\w*|bank|pay(?:ing|ment)?|grant|loan|free trial|plans? and pricing)\b/i],
  ["business", /\b(career|jobs?|cv|resume|interviews?|employ\w*|apply|applications?|skills?|work(?:place| experience)?|internships?|pro\b)\b/i],
  ["medicine", /\b(health\w*|heart|pulse|readiness|doctor|medic\w*|illness|injur\w+|vitals?|nurse|nursing|clinic\w*|pain)\b/i],
  ["ecology", /\b(seasons?|nature|leaf|plants?|green|geograph\w*|climate|environment\w*|eco)\b/i],
  ["streak", /\b(habits?|momentum|goals?|quests?|missions?|xp|routine|daily)\b/i],
  ["cards", /\b(flashcards?|cards?|recall|revis\w+|review\w*|memor\w+|spaced)\b/i],
  ["target", /\b(quiz\w*|questions?|tests?|exams?|practi[sc]e|mock\w*|marks?|focus|aim)\b/i],
  ["plan", /\b(plan\w*|week(?:ly|s)?|schedul\w+|calendar|deadlines?|timetable|dated|dates?|diary|agenda|tasks?|to-?do|big things)\b/i],
  ["progress", /\b(progress\w*|stats?|score|mastery|trend\w*|weak\w*|analytics|results?|improv\w+|insights?|grades?)\b/i],
  ["search", /\b(search|find|history|logged?|browse|look up|filter|explore|discover|nothing here|no results|empty)\b/i],
  ["book", /\b(journal|reflect\w*|diary|writ(?:e|ing)|chapter|story|stories|reading|read|qualifications?|record|notes? to self)\b/i],
  ["upload", /\b(notes?|upload\w*|import\w*|handbook|pdf|study pack|paste|bring in|scan|photos?|documents?|files?)\b/i],
  ["course", /\b(online courses?|courses?|degrees?|universit\w+|college|school|academic|mygradify|learn(?:ing)?|lessons?|syllabus)\b/i],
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
  ["certificate", /\b(certificat\w+|awards?|diplomas?|qualifications?|btec|t levels?|vocational|accredit\w*|exam boards?|specifications?|spec|syllabus|aqa|ocr|edexcel|pearson|wjec|eduqas|ccea|sqa|cambridge|igcse|baccalaureate|college board|a[- ]levels?|gcse|highers?|nationals?|ib|ap)\b/i],
];
// words → every matching drawing, in rule order
export function artsFor(text) {
  const s = String(text || ""), out = [];
  for (const [name, re] of RULES) if (ART.includes(name) && re.test(s)) out.push(name);
  return out;
}

const SKIP = "nav, header, footer, button, a, dialog, [role=dialog], [role=tablist], [role=menu], .cbar, .cbar-head, .app-bar, .tabbar, .g-art, .cb-gap, .cb-sp, .loading, .fp-ring, summary, label, form[data-nospot], [data-nospot], svg, .hub-bar, .hubnav, .site-footer";
const BLOCK = ".panel, .fp-card, .sup-card, .card, .cd, .tile, section, article, aside, .box";
const SLOTS = ["l", "r", "u", "d", "l", "r", "d", "u"];

/** Dot small drawings about `host`. Returns how many were placed. */
export function spots(host, { max = 12, only = "h1, h2, h3", gap = 120, pool = [], minWords = 1, items = "", itemMax = 14 } = {}) {
  if (!host) return 0;
  const used = new Set([...host.querySelectorAll(".cb-sp[data-art]")].map((e) => e.dataset.art)), uses = new Map();
  let n = 0, lastY = -1e9;
  const heads = [...host.querySelectorAll(only)].filter((h) => {
    if (h.closest(SKIP) || h.querySelector(".g-art, svg, img, input, button, a")) return false;
    const t = h.textContent.trim();
    return t.length >= 3 && t.length <= 90 && t.split(/\s+/).length >= minWords && h.offsetParent !== null && !h.dataset.spot;
  });
  // fitness cards and other panels that carry a kicker instead of a heading
  const blocks = [...host.querySelectorAll(".fp-card:not(:has(h1, h2, h3)), .sup-card:not(:has(h1, h2, h3))")].filter((b) => !b.closest(SKIP) && b.offsetParent !== null && b.offsetHeight > 96 && !b.dataset.spot);
  const entries = [...heads.map((h) => ({ el: h, head: h })), ...blocks.map((b) => ({ el: b, head: null }))].sort((a, b) => a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top);
  for (const { el, head } of entries) {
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
    if (slot === "u" && head && !head.parentElement) slot = "l";
    const svg = `<span class="cb-sp cb-${slot}" data-art="${name}" aria-hidden="true">${art(name)}</span>`;
    (head || el).dataset.spot = "1"; box.dataset.spot = "1";
    if (slot === "l") {
      const t = document.createElement("span"); t.className = "cb-t";
      while (head.firstChild) t.appendChild(head.firstChild);
      head.append(t); head.classList.add("cb-hd"); head.insertAdjacentHTML("afterbegin", svg);
    } else if (slot === "r") p.insertAdjacentHTML("afterbegin", svg);
    else if (slot === "d") box.insertAdjacentHTML("beforeend", svg);
    else if (head) head.insertAdjacentHTML("beforebegin", svg);
    else el.insertAdjacentHTML("afterbegin", svg);
    lastY = y; n++; uses.set(name, 1);
  }
  // list items (the site: feature, tool and subject lists): a small drawing at the right of each, picked from its words
  if (items) {
    const lis = [...host.querySelectorAll(items)].filter((li) => !li.closest(SKIP) && !li.querySelector(".cb-sp") && li.textContent.trim().length > 14 && li.textContent.trim().length < 420 && li.offsetParent !== null && getComputedStyle(li).display === "list-item");
    const stride = Math.max(1, Math.ceil(lis.length / itemMax));
    let last = "", m = 0;
    for (let i = 0; i < lis.length && m < itemMax; i += stride) {
      const li = lis[i], names = [...artsFor(li.querySelector("a, b, strong, h3, h4")?.textContent || li.textContent.slice(0, 60)), ...artsFor(li.textContent)], name = names.find((x) => x !== last && (uses.get(x) || 0) + (used.has(x) ? 1 : 0) < 2);
      if (!name) continue;
      uses.set(name, (uses.get(name) || 0) + 1); last = name; m++;
      li.insertAdjacentHTML("afterbegin", `<span class="cb-sp cb-i" data-art="${name}" aria-hidden="true">${art(name)}</span>`);
      n++;
    }
  }
  return n;
}
