// SciGradify Physics: the syllabus plus where its notes live, handed to the course engine.
import { UNITS, TRACKS, PATHS } from "./syllabus.js";
import { INTERACTIVES } from "./interactives.js";
import { EVIDENCE, EXPLORATION } from "./evidence.js";
import { REQS } from "./reqs.js";
import { tracksFor, QUALIFICATIONS } from "../../tracks/index.js";
import { defineCourse } from "../../subjects/define.js";
import science from "../../subjects/science.js";
// the science adapter (kit/subjects/science.js); physics keeps the engine's own words (Unit, Track) and its own lab note
export default defineCourse(science, {
  slug: "physics", name: "Physics", unitWord: "Unit", trackWord: "Track",
  units: UNITS, tracks: TRACKS, paths: PATHS,
  // qualification tracks (kit/tracks/): the existing lessons regrouped under AQA's topics by their requirement links
  qualifications: { tracks: tracksFor("physics"), groups: QUALIFICATIONS.physics, meta: REQS },
  // interactives (kit/labs/physics/): listed in the Lab tab and shown at the end of the lessons they link to
  interactives: INTERACTIVES, evidence: EVIDENCE, exploration: EXPLORATION,   // evidence: each challenge → its lesson (mastery)
  practiceNote: "Every lab runs a real physical model, with its simplifications stated underneath. Challenges inside them earn XP.",
  // the units whose notes are written so far (tests/site.test.mjs checks this matches notes/)
  written: ["u01", "u02", "u03", "u04", "u05", "u06", "u07", "u08", "u09", "u10", "u11", "u12", "u13", "u14", "u15", "u16", "u17", "u18", "u19", "u20", "u21", "u22", "u23", "u24", "u25", "u26", "u27", "u28", "u29", "u30", "u31", "u32", "u33", "u34", "u35", "u36", "u37", "u38", "u39", "u40", "u41", "u42", "u43", "u44", "u45", "u46", "u47", "u48", "u49", "u50", "u51", "u52", "u53", "u54"],
  notes: (unitId) => import(`./notes/${unitId}.js`).then((m) => m.default),
  extras: [
    ["The cell in 3D", "SciGradify's interactive 3D cell, for where physics meets biology.", "../3d.html"],
    ["Learning map", "Every SciGradify subject on one map.", "../map.html"],
    ["Notes Studio", "Turn your own physics notes and PDFs into flashcards and questions.", "../app.html#/notes"],
  ],
});
