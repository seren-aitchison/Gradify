// Qualification tracks: how a student meets a curriculum (docs/architecture/QUALIFICATION-TRACKS.md).
//   subject → qualification → exam board → curriculum topics → concepts → lessons
// A track orders and groups lessons for one qualification. It never holds a lesson of its own: lessons live in the
// course (the knowledge library) and say which requirements they teach (REQ: lines). The specification decides what a
// lesson must teach; it is never a place a student goes to.
//
//   QUALIFICATIONS[course]        what a subject's home offers: qualification groups, each with its boards
//   tracksFor(course)             the tracks a course has
//   trackById(id)                 one track
//   trackLessons(track, meta)     { topicRef: [lesson ids in specification order] } from published lessons' requirements
//   trackView(track, meta, spec)  the topics with their lessons and how many specification points have a lesson so far
//   checkTrack(track, ctx)        [] or a list of problems (tests run this on every track)
import aqaGcseBiology from "./aqa-gcse-biology-8461.js";
import aqaGcsePhysics from "./aqa-gcse-physics-8463.js";
import aqaALevelPhysics from "./aqa-a-level-physics-7408.js";
import aqaGcseMaths from "./aqa-gcse-maths-8300.js";
import aqaALevelMaths from "./aqa-a-level-maths-7357.js";
import aqaALevelAccounting7127 from "./aqa-a-level-accounting-7127.js";
import aqaGcseArtAndDesign8201 from "./aqa-gcse-art-and-design-8201.js";
import aqaALevelArtAndDesign7201 from "./aqa-a-level-art-and-design-7201.js";
import aqaGcseBusiness8132 from "./aqa-gcse-business-8132.js";
import aqaGcseComputerScience8525 from "./aqa-gcse-computer-science-8525.js";
import aqaGcseDesignAndTechnology8552 from "./aqa-gcse-design-and-technology-8552.js";
import aqaALevelDesignAndTechnology7552 from "./aqa-a-level-design-and-technology-7552.js";
import aqaALevelEnvironmentalScience7447 from "./aqa-a-level-environmental-science-7447.js";
import aqaGcseEngineering8852 from "./aqa-gcse-engineering-8852.js";
import aqaGcseEnglishLiterature8702 from "./aqa-gcse-english-literature-8702.js";
import aqaGcseHistory8145 from "./aqa-gcse-history-8145.js";
import aqaALevelLaw7162 from "./aqa-a-level-law-7162.js";
import aqaGcseMusic8271 from "./aqa-gcse-music-8271.js";
import aqaGcsePsychology8182 from "./aqa-gcse-psychology-8182.js";
import aqaGcseSociology8192 from "./aqa-gcse-sociology-8192.js";
import aqaGcsePhysicalEducation8582 from "./aqa-gcse-physical-education-8582.js";
import aqaALevelPhysicalEducation7582 from "./aqa-a-level-physical-education-7582.js";
import aqaGcseSpanish8692 from "./aqa-gcse-spanish-8692.js";
import aqaALevelSpanish7692 from "./aqa-a-level-spanish-7692.js";
import aqaGcseFoodPreparationAndNutrition8585 from "./aqa-gcse-food-preparation-and-nutrition-8585.js";
import aqaGcseChemistry8462 from "./aqa-gcse-chemistry-8462.js";
import aqaALevelChemistry7405 from "./aqa-a-level-chemistry-7405.js";
import aqaALevelBiology7402 from "./aqa-a-level-biology-7402.js";
import aqaALevelEconomics7136 from "./aqa-a-level-economics-7136.js";

export const TRACKS = [aqaGcseBiology, aqaGcsePhysics, aqaALevelPhysics, aqaGcseMaths, aqaALevelMaths, aqaALevelAccounting7127, aqaGcseArtAndDesign8201, aqaALevelArtAndDesign7201, aqaGcseBusiness8132, aqaGcseComputerScience8525, aqaGcseDesignAndTechnology8552, aqaALevelDesignAndTechnology7552, aqaALevelEnvironmentalScience7447, aqaGcseEngineering8852, aqaGcseEnglishLiterature8702, aqaGcseHistory8145, aqaALevelLaw7162, aqaGcseMusic8271, aqaGcsePsychology8182, aqaGcseSociology8192, aqaGcsePhysicalEducation8582, aqaALevelPhysicalEducation7582, aqaGcseSpanish8692, aqaALevelSpanish7692, aqaGcseFoodPreparationAndNutrition8585, aqaGcseChemistry8462, aqaALevelChemistry7405, aqaALevelBiology7402, aqaALevelEconomics7136];
export const tracksFor = (course) => TRACKS.filter((t) => t.course === course);
export const trackById = (id) => TRACKS.find((t) => t.id === id) || null;

// A board without a track yet links to its specification in the catalogue (explore.html#/spec/<key>), never to a course
// that doesn't exist. Keys are the catalogue's (kit/curriculum/catalogue.js SPEC_ROWS).
export const QUALIFICATIONS = {
  chemistry: [
    { id: "gcse", name: "GCSE Chemistry", boards: [
      { name: "AQA", code: "8462", track: "aqa-gcse-chemistry-8462" },
    ] },
    { id: "a-level", name: "A level Chemistry", boards: [
      { name: "AQA", code: "7405", track: "aqa-a-level-chemistry-7405" },
    ] },
  ],
  economics: [
    { id: "a-level", name: "A level Economics", boards: [
      { name: "AQA", code: "7136", track: "aqa-a-level-economics-7136" },
    ] },
  ],
  health: [
    { id: "gcse", name: "GCSE Food Preparation and Nutrition", boards: [
      { name: "AQA", code: "8585", track: "aqa-gcse-food-preparation-and-nutrition-8585" },
    ] },
  ],
  spanish: [
    { id: "gcse", name: "GCSE Spanish", boards: [
      { name: "AQA", code: "8692", track: "aqa-gcse-spanish-8692" },
    ] },
    { id: "a-level", name: "A level Spanish", boards: [
      { name: "AQA", code: "7692", track: "aqa-a-level-spanish-7692" },
    ] },
  ],
  sport: [
    { id: "gcse", name: "GCSE Physical Education", boards: [
      { name: "AQA", code: "8582", track: "aqa-gcse-physical-education-8582" },
    ] },
    { id: "a-level", name: "A level Physical Education", boards: [
      { name: "AQA", code: "7582", track: "aqa-a-level-physical-education-7582" },
    ] },
  ],
  sociology: [
    { id: "gcse", name: "GCSE Sociology", boards: [
      { name: "AQA", code: "8192", track: "aqa-gcse-sociology-8192" },
    ] },
  ],
  psychology: [
    { id: "gcse", name: "GCSE Psychology", boards: [
      { name: "AQA", code: "8182", track: "aqa-gcse-psychology-8182" },
    ] },
  ],
  music: [
    { id: "gcse", name: "GCSE Music", boards: [
      { name: "AQA", code: "8271", track: "aqa-gcse-music-8271" },
    ] },
  ],
  law: [
    { id: "a-level", name: "A level Law", boards: [
      { name: "AQA", code: "7162", track: "aqa-a-level-law-7162" },
    ] },
  ],
  history: [
    { id: "gcse", name: "GCSE History", boards: [
      { name: "AQA", code: "8145", track: "aqa-gcse-history-8145" },
    ] },
  ],
  literature: [
    { id: "gcse", name: "GCSE English Literature", boards: [
      { name: "AQA", code: "8702", track: "aqa-gcse-english-literature-8702" },
    ] },
  ],
  engineering: [
    { id: "gcse", name: "GCSE Engineering", boards: [
      { name: "AQA", code: "8852", track: "aqa-gcse-engineering-8852" },
    ] },
  ],
  ecology: [
    { id: "a-level", name: "A level Environmental Science", boards: [
      { name: "AQA", code: "7447", track: "aqa-a-level-environmental-science-7447" },
    ] },
  ],
  design: [
    { id: "gcse", name: "GCSE Design and Technology", boards: [
      { name: "AQA", code: "8552", track: "aqa-gcse-design-and-technology-8552" },
    ] },
    { id: "a-level", name: "A level Design and Technology: Product Design", boards: [
      { name: "AQA", code: "7552", track: "aqa-a-level-design-and-technology-7552" },
    ] },
  ],
  computing: [
    { id: "gcse", name: "GCSE Computer Science", boards: [
      { name: "AQA", code: "8525", track: "aqa-gcse-computer-science-8525" },
    ] },
  ],
  business: [
    { id: "gcse", name: "GCSE Business", boards: [
      { name: "AQA", code: "8132", track: "aqa-gcse-business-8132" },
    ] },
  ],
  art: [
    { id: "gcse", name: "GCSE Art and Design", boards: [
      { name: "AQA", code: "8201", track: "aqa-gcse-art-and-design-8201" },
    ] },
    { id: "a-level", name: "A level Art and Design", boards: [
      { name: "AQA", code: "7201", track: "aqa-a-level-art-and-design-7201" },
    ] },
  ],
  finance: [
    { id: "a-level", name: "A level Accounting", boards: [
      { name: "AQA", code: "7127", track: "aqa-a-level-accounting-7127" },
    ] },
  ],
  biology: [
    { id: "gcse", name: "GCSE Biology", boards: [
      { name: "AQA", code: "8461", track: "aqa-gcse-biology-8461" },
      { name: "Pearson Edexcel", code: "1BI0", spec: "pearson-gcse-biology-1bi0" },
      { name: "OCR Gateway", code: "J247", spec: "ocr-gcse-biology-a-gateway-science-j247" },
      { name: "OCR Twenty First Century", code: "J257", spec: "ocr-gcse-biology-b-twenty-first-century-science-j257" },
      { name: "WJEC", spec: "wjec-gcse-biology" },
      { name: "CCEA", spec: "ccea-gcse-biology" },
    ] },
    { id: "combined", name: "GCSE Combined Science", boards: [
      { name: "AQA Trilogy", code: "8464", spec: "aqa-gcse-combined-science-trilogy-8464" },
      { name: "Pearson Edexcel", code: "1SC0", spec: "pearson-gcse-combined-science-1sc0" },
      { name: "OCR Gateway", code: "J250", spec: "ocr-gcse-combined-science-a-gateway-science-j250" },
    ] },
    { id: "a-level", name: "A level Biology", boards: [
      { name: "AQA", code: "7402", track: "aqa-a-level-biology-7402" },
      { name: "OCR A", code: "H420", spec: "ocr-a-level-biology-a-h020-h420-2" },
      { name: "Pearson Edexcel A", code: "9BN0", spec: "pearson-a-level-biology-a-9bn0" },
      { name: "WJEC", spec: "wjec-a-level-biology" },
      { name: "Eduqas", spec: "eduqas-a-level-biology" },
    ] },
    { id: "international", name: "International Biology", boards: [
      { name: "Cambridge IGCSE", code: "0610", spec: "cambridge-igcse-biology-0610" },
      { name: "IB Biology (SL)", spec: "ib-ib-dp-biology-sl" },
      { name: "IB Biology (HL)", spec: "ib-ib-dp-biology-hl" },
    ] },
  ],
  maths: [
    { id: "gcse", name: "GCSE Mathematics", boards: [
      { name: "AQA", code: "8300", track: "aqa-gcse-maths-8300" },
      { name: "Pearson Edexcel", code: "1MA1", spec: "pearson-gcse-mathematics-1ma1" },
      { name: "OCR", code: "J560", spec: "ocr-gcse-maths-j560" },
      { name: "Eduqas", spec: "eduqas-gcse-mathematics" },
      { name: "CCEA", spec: "ccea-gcse-mathematics" },
    ] },
    { id: "a-level", name: "A level Mathematics", boards: [
      { name: "AQA", code: "7357", track: "aqa-a-level-maths-7357" },
      { name: "OCR A", code: "H240", spec: "ocr-a-level-mathematics-a-h230-h240-2" },
      { name: "OCR B (MEI)", code: "H640", spec: "ocr-a-level-mathematics-b-mei-h630" },
      { name: "Pearson Edexcel", spec: "pearson-a-level-mathematics" },
      { name: "CCEA", spec: "ccea-a-level-mathematics" },
    ] },
    { id: "scotland", name: "Scottish Mathematics", boards: [
      { name: "SQA National 5", spec: "sqa-nat5-mathematics" },
      { name: "SQA Higher", spec: "sqa-higher-mathematics" },
      { name: "SQA Advanced Higher", spec: "sqa-adv-higher-mathematics" },
    ] },
    { id: "international", name: "International Mathematics", boards: [
      { name: "Cambridge IGCSE", code: "0580", spec: "cambridge-igcse-mathematics-0580" },
      { name: "Cambridge International A level", code: "9709", spec: "cambridge-cambridge-a-level-mathematics-9709" },
    ] },
  ],
  physics: [
    { id: "gcse", name: "GCSE Physics", boards: [
      { name: "AQA", code: "8463", track: "aqa-gcse-physics-8463" },
      { name: "Pearson Edexcel", code: "1PH0", spec: "pearson-gcse-physics-1ph0" },
      { name: "OCR Gateway", code: "J249", spec: "ocr-gcse-physics-a-gateway-science-j249" },
      { name: "OCR Twenty First Century", code: "J259", spec: "ocr-gcse-physics-b-twenty-first-century-science-j259" },
      { name: "WJEC", spec: "wjec-gcse-physics" },
      { name: "CCEA", spec: "ccea-gcse-physics" },
    ] },
    { id: "a-level", name: "A level Physics", boards: [
      { name: "AQA", code: "7408", track: "aqa-a-level-physics-7408" },
      { name: "OCR A", code: "H556", spec: "ocr-a-level-physics-a-h156-h556-2" },
      { name: "OCR B (Advancing Physics)", code: "H557", spec: "ocr-a-level-physics-b-advancing-physics-h157-h557-2" },
      { name: "Pearson Edexcel", code: "9PH0", spec: "pearson-a-level-physics-9ph0" },
      { name: "Eduqas", spec: "eduqas-a-level-physics" },
      { name: "CCEA", spec: "ccea-a-level-physics" },
    ] },
    { id: "scotland", name: "Scottish Physics", boards: [
      { name: "SQA National 5", spec: "sqa-nat5-physics" },
      { name: "SQA Higher", spec: "sqa-higher-physics" },
      { name: "SQA Advanced Higher", spec: "sqa-adv-higher-physics" },
    ] },
    { id: "international", name: "International Physics", boards: [
      { name: "Cambridge IGCSE", code: "0625", spec: "cambridge-igcse-physics-0625" },
      { name: "Cambridge International A level", code: "9702", spec: "cambridge-cambridge-a-level-physics-9702" },
      { name: "IB Physics (SL)", spec: "ib-ib-dp-physics-sl" },
    ] },
  ],
};

// "4.1.1.1.a" before "4.1.1.2" before "4.1.10": numbers compare as numbers, letters as letters
function refCompare(a, b) {
  const x = a.split("."), y = b.split(".");
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if (x[i] === y[i]) continue; if (x[i] == null) return -1; if (y[i] == null) return 1;
    const p = Number(x[i]), q = Number(y[i]);
    return Number.isNaN(p) || Number.isNaN(q) ? x[i].localeCompare(y[i]) : p - q;
  }
  return 0;
}
/** the requirement refs a lesson teaches in this track's framework, in specification order */
const refsOf = (track, m) => (m?.reqs || []).filter((r) => r.startsWith(`${track.framework}:`)).map((r) => r.slice(track.framework.length + 1)).sort(refCompare);

/** { topicRef: [lesson ids] }: each lesson in the topic of its first requirement, topics in order, lessons by requirement */
export function trackLessons(track, meta = {}) {
  const out = Object.fromEntries(track.topics.map((t) => [t.ref, []])), first = {};
  for (const [id, m] of Object.entries(meta)) {
    const [ref] = refsOf(track, m); if (!ref) continue;
    const topic = track.topics.find((t) => ref === t.ref || ref.startsWith(`${t.ref}.`)); if (!topic) continue;
    out[topic.ref].push(id); first[id] = ref;
  }
  for (const ids of Object.values(out)) ids.sort((a, b) => refCompare(first[a], first[b]) || a.localeCompare(b));
  return out;
}
export const allTrackLessons = (track, meta) => Object.values(trackLessons(track, meta)).flat();

/**
 * The topics as a student sees them: each with its lessons and, when the specification's points are known
 * (kit/specs/<id>.js), how many have a lesson in this track so far. "Has a lesson" is not coverage: nobody has verified
 * it (kit/curriculum/mapping.js keeps that apart).
 */
export function trackView(track, meta = {}, spec = null) {
  const byTopic = trackLessons(track, meta);
  return track.topics.map((t, i) => {
    const lessons = byTopic[t.ref], refs = lessons.flatMap((id) => refsOf(track, meta[id]));
    const specTopic = spec?.topics?.find((x) => x.id === t.ref), points = specTopic ? specTopic.groups.flatMap((g) => g.points) : null;
    const taught = points ? points.filter((p) => refs.some((r) => r === p.id || r.startsWith(`${p.id}.`))).length : null;
    return { n: i + 1, ...t, lessons, points: points?.length ?? null, taught };
  });
}

/** [] or the problems with a track: its topics against the specification index, its lessons against the course */
export function checkTrack(track, { index = null, lessonIds = null, meta = {} } = {}) {
  const p = [], need = (ok, msg) => { if (!ok) p.push(`${track.id}: ${msg}`); };
  need(track.id && track.course && track.framework && track.title && track.topics?.length, "id, course, framework, title and topics");
  need(new Set(track.topics.map((t) => t.ref)).size === track.topics.length, "topic refs are unique");
  if (index) {
    // some imported indexes also list a topic from the contents page ("Physical chemistry (page 13)"): the same topic, not another one
    const tops = index.sections.filter((s) => /^\d+\.\d+$/.test(s.ref) && !/\(page \d+\)/.test(s.title));
    need(tops.length === track.topics.length, `${track.topics.length} topics, but the specification has ${tops.length}`);
    for (const t of track.topics) need(tops.some((s) => s.ref === t.ref && s.title === t.title), `topic ${t.ref} "${t.title}" isn't the specification's`);
    const refs = new Set(index.statements.map((s) => s.ref));
    for (const [id, m] of Object.entries(meta)) for (const r of refsOf(track, m)) // a lesson may name a numbered part of a lettered statement ("3.3.2.a.1" for statement 3.3.2.a): that is still the specification's
    need(refs.has(r) || refs.has(r.replace(/\.[a-z]$/, "")) || refs.has(r.replace(/\.\d+$/, "")), `${id} names ${r}, which isn't in the specification`);
  }
  if (lessonIds) for (const id of allTrackLessons(track, meta)) need(lessonIds.has(id), `lesson ${id} isn't in the course`);
  return p;
}
