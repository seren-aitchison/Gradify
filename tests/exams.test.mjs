import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { timetableRows, specPapers, PLANS } from "../scripts/exams/aqa-exams.mjs";

const data = JSON.parse(await readFile(new URL("../data/exams/aqa-2027.json", import.meta.url), "utf8")).plans;

test("AQA timetable rows: code, name, length, date and session, stopping at the next qualification", () => {
  const t = `          Biology AS 7401
                       7401/1         Paper 1                                                                   1h 30m      13 May 2027            am
          Biology A-level 7402
                       7402/1         Paper 1                                                                   2h          07 June 2027           pm
                       7402/2         Paper 2                                                                   2h          14 June 2027           pm
                       7402/C         Non-exam assessment: Practical Endorsement                       9 & 10   Submit by   15 May 2027
          Business AS 7137 (new)
                       7137/1         Business 1                                                                1h 45m      14 May 2027            am`;
  assert.deepEqual(timetableRows(t, "Biology A-level 7402"), [
    { code: "7402/1", name: "Paper 1", duration: "2h", date: "2027-06-07", session: "pm" },
    { code: "7402/2", name: "Paper 2", duration: "2h", date: "2027-06-14", session: "pm" },
    { code: "7402/C", name: "Non-exam assessment: Practical Endorsement", nea: true, due: "2027-05-15" },
  ]);
});

test("spec papers: the full qualification's marks and weightings, not the AS ones", () => {
  const raw = "Paper 1\n• 75 marks\n• 50% of AS\nPaper 1\n• 91 marks\n• 35% of A-level\nPaper 2\n• 91 marks\n• 35% of A-level\nPaper 3\n• 78 marks\n• 30% of A-level\n";
  assert.deepEqual(specPapers(raw, "", "alevel").map((p) => [p.n, p.marks, p.weight]), [[1, 91, "35"], [2, 91, "35"], [3, 78, "30"]]);
});

test("every plan in the batch has its papers, dated in the 2027 summer series, with marks that add to 100%, and two linked AQA sources", () => {
  assert.deepEqual(Object.keys(data).sort(), Object.keys(PLANS).sort());
  for (const [plan, e] of Object.entries(data)) {
    assert.ok(e.papers.length >= 2, plan);
    for (const p of e.papers.filter((x) => !x.nea)) { assert.match(p.date, /^2027-0[56]-\d{2}$/, plan); assert.match(p.session, /^(am|pm)$/); assert.ok(p.weight, `${plan} ${p.code}: weighting`); }
    for (const p of e.papers.filter((x) => x.nea)) { assert.match(p.due, /^2027-0[456]-\d{2}$/, plan); assert.ok(p.weight, `${plan} ${p.code}: a non-exam assessment only with its share of the grade`); }
    const papers = [...new Map(e.papers.map((p) => [p.nea ? p.code : p.code.replace(/[A-Z]$/, ""), p])).values()];
    const total = papers.reduce((s, p) => s + Number(String(p.weight).replace("⅓", ".3333")), 0);
    assert.ok(Math.abs(total - 100) < 0.2, `${plan}: weightings add to ${total}`);   // AQA writes thirds as 33.3%
    assert.equal(e.sources.length, 2); for (const s of e.sources) assert.match(s.url, /^https:\/\/((www|filestore)\.aqa\.org\.uk|cdn\.sanity\.io\/files\/p28bar15)\//);   // AQA's sites, and the file store its new site serves documents from
  }
});

test("the study plan pages show their exams and link both sources", async () => {
  for (const plan of Object.keys(data)) {
    const html = await readFile(new URL(`../study-plan/${plan}/index.html`, import.meta.url), "utf8");
    assert.match(html, /<h2 id="exams">If you sit AQA /, plan);
    for (const s of data[plan].sources) assert.ok(html.includes(`href="${s.url}"`), `${plan}: links ${s.url}`);
  }
});
