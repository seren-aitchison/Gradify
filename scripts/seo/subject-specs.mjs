// Every specification in the directory (kit/curriculum/catalogue.js) for each subject, shown on the subject's page
// (topics/<subject>/). The directory files each one under the workbook's subject tab; this puts it under every Gradify
// subject it belongs to, which is not always the same: AQA's English Literature A and B sit under English Language,
// a GCSE in Combined Science is biology, chemistry and physics, and the national curricula are what primary teaches.
import { BOARDS, QUALS, SPEC_ROWS } from "../../kit/curriculum/catalogue.js";

const BOARD = Object.fromEntries(BOARDS.map((b) => [b.key, b.name]));
const QUAL = Object.fromEntries(QUALS.map((q) => [q.key, q]));
const SCIENCES = ["biology", "chemistry", "physics"];

// ids filed somewhere a subject page would miss them, or under the wrong subject
const MOVE = {
  "aqa-a-level-english-7712": ["literature"], "aqa-a-level-english-7717": ["literature"],
  "dfe-gcse-combined-science": SCIENCES, "dfe-gcse-single-science": SCIENCES, "dfe-a-level-science": SCIENCES,
};
// names the workbook cut short or left with scraps of a page heading
const NAMES = {
  "aqa-a-level-english-7712": "English Literature A", "aqa-a-level-english-7717": "English Literature B",
};
const tidy = (r) => NAMES[r[0]] || r[3].replace(/^AND A A LEVEL /, "").replace(/^For (\w)(.*)$/, (_, a, rest) => `${a.toUpperCase()}${rest} (subject content)`);

function coursesOf(r) {
  const [id, board, qual, name, , , tab, course] = r;
  if (MOVE[id]) return MOVE[id];
  if (tab === "Combined Science" || /^(The )?Sciences? Double Award/.test(name)) return SCIENCES;
  if (name === "Veterinary Nursing") return ["nursing", "veterinary"];
  if (/^History B \(Schools History Project\)/.test(name)) return ["history"];
  if (/^Geography A \(Geographical Themes\)/.test(name)) return [];
  if (name === "Biosciences") return ["biology"];
  if (/^Visual Arts/.test(name)) return ["art"];
  if (tab === "Other subjects" && /^Design and technology$/.test(name)) return ["design"];
  // WJEC's newer GCSEs, filed by the workbook under Teaching for the words "teaching from"
  if (course === "teaching" && /\(teaching from/.test(name)) return /^History/.test(name) ? ["history"] : /^Spanish/.test(name) ? ["spanish"] : /^English/.test(name) ? ["literature"] : [];
  // the school curricula: each area of learning, and primary is taught from all of them
  if (["nc-england", "cfe", "cfw"].includes(qual)) {
    const areas = [[/Numeracy|Mathematics/, ["maths"]], [/^Science/, SCIENCES], [/^Health/, ["health"]], [/^Expressive [Aa]rts/, ["art", "music"]], [/^Technolog/, ["computing", "design"]], [/^Modern [Ll]anguages|^Languages progammes/, ["spanish"]], [/Literacy English|^English$/, ["literature"]]];
    return [...new Set(["primary", ...(areas.find(([re]) => re.test(name))?.[1] || []), ...(course ? [course] : [])])];
  }
  return course ? [course] : [];
}

// GCSE Core is the course, not a qualification: its units are English literature, the sciences, ecology, geography and health
const GCSE_CORE = new Set(["English Literature", "Biology", "Chemistry", "Physics", "Combined Science", "Geography"]);
const inCore = (r) => (r[2] === "gcse" || r[2] === "igcse") && (GCSE_CORE.has(r[6]) || r[0] === "dfe-gcse-single-science");

const GROUPS = [["gcse", "GCSE"], ["a-level", "AS and A level"], ["scotland", "Scottish qualifications"], ["international", "International (IGCSE, O Level, International A level, IB)"], ["vocational", "Vocational, technical and other qualifications"], ["university", "University subject benchmarks"], ["professional", "Professional standards and exams"], ["school", "National curricula"]];

/** The specifications for a course, grouped by level: [[heading, [{ board, name, qual, code, href }]]]. */
export function subjectSpecs(course) {
  const rows = SPEC_ROWS.filter((r) => (course === "gcse" ? inCore(r) : coursesOf(r).includes(course)));
  return GROUPS.map(([level, heading]) => [heading, rows.filter((r) => QUAL[r[2]].level === level)
    .map((r) => ({ id: r[0], board: BOARD[r[1]], name: tidy(r), qual: QUAL[r[2]].name, code: r[4], href: r[8] }))
    .sort((a, b) => a.board.localeCompare(b.board) || a.name.localeCompare(b.name) || a.code.localeCompare(b.code))])
    .filter(([, list]) => list.length);
}
