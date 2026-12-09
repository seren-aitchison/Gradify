// Qualification frameworks for the Qualifications card (strategy minutes §31: what localises is the framework, never
// the principles). Pure: no DOM, no storage. Each qualification kind the card knows (./record.js KINDS) gets its level
// in its own country's framework and, where the official referencing report gives one, its European Qualifications
// Framework (EQF) level, so a record reads the same in Edinburgh, Belfast or Berlin.
// Every level below is checked against the official source named beside it. Anything that couldn't be checked is left
// out (degrees, the EPQ, BTEC Nationals, certificates): the card shows no level rather than a guessed one.
//
// Sources
//   [RQF]      Ofqual's list of qualification levels, "What qualification levels mean" (GOV.UK):
//              https://www.gov.uk/what-different-qualification-levels-mean/list-of-qualification-levels
//              GCSE grades 9 to 4 are level 2 and grades 3 to 1 are level 1; A level and AS level are level 3.
//   [RQF-EQF]  "Referencing the Qualifications Frameworks of England and Northern Ireland to the European Qualifications
//              Framework" (Ofqual and CCEA, 2019):
//              https://assets.publishing.service.gov.uk/media/5dada244ed915d42a05eea26/Referencing_the_Qualifications_Frameworks_of_England_and_Northern_Ireland_to_the_European_Qualifications_Framework.pdf
//              RQF level 1 is referenced to EQF level 2, level 2 to EQF 3, level 3 to EQF 4.
//   [SCQF]     SQA, "Ready reckoner for SQA qualifications": https://www.sqa.org.uk/files_ccc/ready-reckoner-for-SQA-qualifications.pdf
//              National 5 is SCQF level 5, Higher is SCQF level 6, Advanced Higher is SCQF level 7.
//   [SCQF-EQF] "Referencing the Scottish Credit and Qualifications Framework to the European Qualifications Framework"
//              (SCQF Partnership, 2019): https://scqf.org.uk/wp-content/uploads/2024/08/eqf-re-referencing-report-final-may-2019.pdf
//              SCQF levels 3 to 6 are referenced to EQF levels 1 to 4; SCQF level 7 to EQF level 5.
// An EQF level is a comparison, not a recognition decision: that's for whoever receives the qualification.

export const FRAMEWORKS = {
  rqf: { short: "RQF", name: "Regulated Qualifications Framework (England and Northern Ireland)" },
  scqf: { short: "SCQF", name: "Scottish Credit and Qualifications Framework" },
  eqf: { short: "EQF", name: "European Qualifications Framework" },
};
const RQF_EQF = { 1: 2, 2: 3, 3: 4 };            // [RQF-EQF]
const SCQF_EQF = { 3: 1, 4: 2, 5: 3, 6: 4, 7: 5 }; // [SCQF-EQF]

/** Kind → its framework level (a number, or a function of the grade). [RQF], [SCQF] */
const LEVELS = {
  gcse: { fw: "rqf", level: (g) => (/^[4-9]$/.test(g) ? 2 : /^[1-3]$/.test(g) ? 1 : null) },
  a_level: { fw: "rqf", level: () => 3 },
  as_level: { fw: "rqf", level: () => 3 },
  national_5: { fw: "scqf", level: () => 5 },
  higher: { fw: "scqf", level: () => 6 },
  adv_higher: { fw: "scqf", level: () => 7 },
};
export const HAS_LEVEL = new Set(Object.keys(LEVELS));

/**
 * A qualification's level in its own framework and its EQF level, or null when unknown (or not checked).
 * A GCSE without a grade yet has no level: grades 9 to 4 and 3 to 1 sit at different levels.
 * @returns {{ fw: string, level: number, eqf: number|null, line: string }|null}
 */
export function levelOf(q = {}) {
  const L = LEVELS[q.kind]; if (!L) return null;
  const level = L.level(String(q.grade || "").trim()); if (!level) return null;
  const eqf = (L.fw === "rqf" ? RQF_EQF : SCQF_EQF)[level] ?? null;
  return { fw: L.fw, level, eqf, line: `${FRAMEWORKS[L.fw].short} level ${level}${eqf ? ` · EQF level ${eqf}` : ""}` };
}
