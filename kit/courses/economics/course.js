// EconGradify Economics: the curriculum, notes, interactives and quality record, handed to the shared course engine
// (kit/course/course.js), the same engine and lesson renderer that runs every Gradify course. Created by
// scripts/new-course.mjs from the PsychGradify pattern (content standard 2).
import { UNITS, TRACKS, PATHS, BLURBS } from "./syllabus.js";
import { QA, WRITTEN_ON } from "./qa.js";
import { INTERACTIVES } from "./interactives.js";
import { EVIDENCE } from "./evidence.js";
import { REQS } from "./reqs.js";
import { tracksFor, QUALIFICATIONS } from "../../tracks/index.js";   // qualification tracks (docs/architecture/QUALIFICATION-TRACKS.md)
import { defineCourse } from "../../subjects/define.js";
import { economics } from "../../subjects/social.js";
// the economics adapter (kit/subjects/social.js) holds this subject's QA rules and reviewer flags
export default defineCourse(economics, {
  site: "EconGradify", slug: "economics", name: "Economics", app: "../app.html", page: "/econgradify/course/", unitWord: "School", trackWord: "Stage",
  // who must sign a school off before it counts as published (docs/CURRICULUM_QA.md)
  expert: "a university economics lecturer",
  units: UNITS, tracks: TRACKS, paths: PATHS, blurbs: BLURBS,
  // qualification tracks (kit/tracks/): lessons regrouped under AQA's topics by their requirement links (none written yet)
  qualifications: { tracks: tracksFor("economics"), groups: QUALIFICATIONS.economics, meta: REQS },
  qa: QA, reviewLine: true, writtenOn: WRITTEN_ON,
  // loaded when a lesson's questions are, not with the course page
  questionVersions: () => import("./registry.js").then((m) => m.QUESTIONS), lessonVersions: () => import("./registry.js").then((m) => m.LESSONS),
  levels: ["Foundation", "Application", "Evaluation"],
  theme: { accent: "#2f7f6f", spectrum: "linear-gradient(90deg, #2f7f6f, #22d3ee)" },
  notice: "<b>Study material, not financial or investment advice.</b> EconGradify explains how economists think about markets, policy and the economy. No lesson is written yet. When they are, they are drafted with AI assistance and are not reviewed by subject experts until each school says so, so check important points against your course materials and the exam board's specification.",
  interactives: INTERACTIVES, evidence: EVIDENCE,
  practiceNote: "Interactives run a stated model or check your reasoning. Challenges inside them earn XP and count as evidence for their lesson.",
  exams: [
    ...TRACKS.map((t, i) => ({ id: `stage-${i + 1}`, title: t.name, sub: "Mixed questions from every written school in this stage.", units: t.units, format: "science", count: 20, minutes: 30, pass: 0.7 })),
    { id: "whole", title: "Whole course", sub: "Forty mixed questions from every written school.", units: UNITS.map((u) => u.n), format: "science", count: 40, minutes: 60, pass: 0.7 },
  ],
  // the schools whose notes are written (one notes/uNN.js file each)
  written: [],
  notes: (unitId) => import(`./notes/${unitId}.js`).then((m) => m.default),
  overview: {
    headline: "How economies really work",
    intro: "Economics studies how people, firms and governments make choices when resources are limited, and what those choices add up to. The course follows the structure of the AQA A level Economics specification, from markets and firms to growth, money and trade, then goes beyond it into data skills, behaviour, development and the history of ideas.",
    sources: "ONS, the Bank of England, the OBR, the IMF, the World Bank, OECD and national statistics offices, plus open textbooks and the peer-reviewed literature, each cited where it is used",
    learn: [
      ["Markets and firms", "Demand and supply, costs, competition and monopoly."],
      ["Decisions and failure", "Choice, labour markets, inequality, market failure and intervention."],
      ["The whole economy", "Measuring output, growth, inflation, jobs and the balance of payments."],
      ["Money and policy", "Banks, interest rates, taxes, spending and supply-side policy."],
      ["The world economy", "Trade, exchange rates, globalisation and development."],
      ["Thinking like an economist", "Data skills, behavioural economics and the history of ideas."],
    ],
    featured: [],
    tools: [["Notes Studio", "Turn your own notes and PDFs into flashcards and questions.", "../app.html#/notes"]],
  },
  extras: [
    ["Learning map", "EconGradify's subjects on one map.", "../map.html"],
    ["Notes Studio", "Turn your own notes and PDFs into flashcards and questions.", "../app.html#/notes"],
  ],
});
