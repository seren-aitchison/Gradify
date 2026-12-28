// Past papers (#/papers): links to each exam board's own past paper pages. Gradify doesn't copy or host the papers,
// which belong to the boards. Free, with no allowance.
import { esc } from "../core/text.js";

export const BOARDS = [
  ["AQA", "GCSE, AS and A level", "https://www.aqa.org.uk/find-past-papers-and-mark-schemes"],
  ["Pearson Edexcel", "GCSE, A level, International GCSE and IALs. The newest papers are for teachers only", "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html"],
  ["OCR", "GCSE, AS and A level", "https://www.ocr.org.uk/qualifications/past-paper-finder/"],
  ["WJEC", "Wales", "https://www.wjec.co.uk/students/past-papers/"],
  ["Eduqas", "WJEC's qualifications for England", "https://www.eduqas.co.uk/home/past-papers/"],
  ["CCEA", "Northern Ireland: find past papers from the home page", "https://ccea.org.uk/"],
  ["SQA / Qualifications Scotland", "National 5 and Highers: find past papers from the home page", "https://www.sqa.org.uk/"],
  ["Cambridge International", "IGCSE, AS and A level: each subject's page has its past papers", "https://www.cambridgeinternational.org/"],
  ["International Baccalaureate", "IB papers are sold by the IB; ask your school", "https://www.ibo.org/"],
];

export function renderPapers(view) {
  view.innerHTML = `<section class="sup" aria-labelledby="pp-h"><header class="sup-head"><h1 id="pp-h">Past papers</h1><p class="sup-sub">These open the exam board's own website. When you've answered a question, check it in <a href="#/mark">Mark my answer</a> against the board's mark scheme.</p></header>
    <div class="grid">${BOARDS.map(([name, what, url]) => `<a class="panel glass" style="text-decoration:none" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><h3>${esc(name)}</h3><p class="sub">${esc(what)}</p></a>`).join("")}</div></section>`;
}
