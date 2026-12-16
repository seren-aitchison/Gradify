// The Tools that read, play, print, quiz and connect (kit/tools/material.js, learn.js, practise.js, notebook.js,
// youtube.js, projects.js) and the community's internship matcher: the pure parts, on real Gradify lessons.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fromLesson, fromDeck, fromNotes, termQuestions, lessonMaterial, unitMaterial, catalogue } from "../kit/tools/material.js";
import { scenesOf, episodeOf, audioQuestions, posterOf, posterSvg, lookup, sheetHtml } from "../kit/tools/learn.js";
import { feedBatch, quizQuestions, adaptiveNext, nextLevel, hideLetters, hideMask, showMask, revealOne, checkTyped, gameXp, HACKS } from "../kit/tools/practise.js";
import { linksIn, backlinks, lineToCard, notebookDeckText, pageHtml, continueList, toggleCheck, relink, suggestTitles, cardsFromPage, wordCount } from "../kit/tools/notebook.js";
import { tidyText, otsu } from "../kit/tools/handwriting.js";
import { chaptersOf, parseTranscript, answerFrom, clock, videoIdOf, cleanSpeech, chapterTitle, notesMarkdown, findInNotes, askIdeas, bestSentence } from "../kit/tools/youtube.js";
import { PROJECTS, progressOf, statusOf, filterProjects, portfolioMarkdown, portfolioHtml } from "../kit/tools/projects.js";
import { matchOpportunities, OPPORTUNITIES } from "../kit/app/community.js";
import { parseDeck } from "../kit/tools/cards.js";
import { SAMPLE } from "../kit/notes/studio.js";

const seeded = (s = 1) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

test("material: a real lesson, a unit, a deck and pasted notes all become the same shape", async () => {
  const cat = await catalogue();
  const bio = cat.find((c) => c.slug === "biology"), u = bio.units[0], l = u.lessons[0];
  const m = await lessonMaterial("biology", u.id, l.id);
  assert.equal(m.title, l.title);
  assert.ok(m.sections.length && m.sections.every((s) => s.h && s.facts.every((f) => typeof f === "string" && !/\*\*/.test(f))), "sections of plain facts");
  assert.ok(m.cards.length + m.terms.length + m.mcq.length > 0);
  assert.ok(m.link.includes("#/lesson/"));
  const unit = await unitMaterial("biology", u.id);
  assert.ok(unit.sections.length >= m.sections.length && unit.cards.length >= m.cards.length);
  const d = fromDeck("Cells", "# Cells\nMitochondria :: where respiration happens\nThe {{nucleus}} holds DNA.\nWhat is ATP? >> the cell's energy currency");
  assert.deepEqual(d.terms[0], ["Mitochondria", "where respiration happens"]);
  assert.equal(d.cards.length, 3, "one card per line (a concept's reverse isn't repeated)");
  assert.ok(d.cards.some(([q]) => q.includes("[…]")), "a cloze shows its gap");
  const n = fromNotes(SAMPLE, "Cardiac cycle");
  assert.ok(n.sections.length && n.terms.length, "the browser extractor finds topics and terms");
  await assert.rejects(lessonMaterial("biology", u.id, "nope"));
});

test("termQuestions: four options, the right one among them, none repeated", () => {
  const terms = [["Osmosis", "water across a membrane"], ["Diffusion", "net movement down a gradient"], ["Active transport", "against a gradient, using ATP"], ["Endocytosis", "taking in by engulfing"], ["Exocytosis", "releasing by vesicles"]];
  const qs = termQuestions(terms, seeded());
  assert.equal(qs.length, 5);
  for (const q of qs) { assert.equal(q.wrong.length, 3); assert.ok(!q.wrong.includes(q.right)); assert.equal(new Set(q.wrong).size, 3); }
  assert.deepEqual(termQuestions(terms.slice(0, 3)), [], "fewer than four terms: no questions");
});

test("learn: explainer scenes, chant episodes, audio questions, posters, the dictionary and sheets", async () => {
  const cat = await catalogue(), u = cat.find((c) => c.slug === "chemistry").units[0];
  const m = await unitMaterial("chemistry", u.id);
  const sc = scenesOf(m);
  assert.equal(sc[0].kind, "title");
  assert.ok(sc.length >= 3 && sc.every((s) => s.say.length && s.say.every(Boolean)));
  assert.ok(sc.filter((s) => s.kind === "section").every((s) => s.points.length <= 4 && s.say.length >= s.points.length), "each point is said as it appears");
  const ep = episodeOf(m);
  assert.ok(ep.length > 5 && ep.at(-1).part === "Chorus");
  if (m.terms.length) assert.ok(ep.some((l) => /! .+!$/.test(l.text)), "key terms said twice");
  const aq = audioQuestions(m, seeded());
  assert.ok(aq.length && aq.length <= 20 && aq.every((x) => x.q && x.a));
  const p = posterOf(m);
  assert.ok(p.panels.length >= 2 && p.panels.length <= 6);
  const svg = posterSvg(p);
  assert.match(svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
  assert.ok(!/<script/i.test(svg));
  const rows = [{ term: "Osmosis", def: "water" }, { term: "Osmotic pressure", def: "x" }, { term: "Turgor", def: "pressure from osmosis" }];
  assert.deepEqual(lookup(rows, "osmo").map((r) => r.term), ["Osmosis", "Osmotic pressure", "Turgor"], "term starts first, then definitions");
  assert.deepEqual(lookup(rows, ""), []);
  const sheet = sheetHtml({ title: "T <b>", from: "", terms: [["A", "a & b"]], cards: [] });
  assert.ok(sheet.includes("T &lt;b&gt;") && sheet.includes("a &amp; b"), "escaped");
  assert.ok(!sheetHtml({ title: "T", terms: [["A", "secret"]], cards: [] }, { blank: true }).includes("secret"), "the blank sheet hides definitions");
});

test("practise: the feed mixes in bonus facts and hacks, boosts, quizzes and adaptive levels", () => {
  const cards = Array.from({ length: 10 }, (_, i) => ({ q: `Q${i}`, a: `A${i}`, key: `k${i}` }));
  const facts = [{ text: "A bonus fact long enough to show", from: "L" }];
  const b = feedBatch(cards, facts, { n: 35, rand: seeded() });
  assert.equal(b.length, 35);
  assert.ok(b.some((x) => x.type === "fact") && b.some((x) => x.type === "hack") && b.filter((x) => x.type === "card").length > 20);
  const boosted = feedBatch(cards, [], { n: 400, rand: seeded(3), boosted: new Set(["k0"]) }).filter((x) => x.key === "k0").length;
  const plain = feedBatch(cards, [], { n: 400, rand: seeded(3) }).filter((x) => x.key === "k0").length;
  assert.ok(boosted > plain * 1.8, `a boosted card comes round more (${boosted} vs ${plain})`);
  assert.ok(HACKS.length >= 8);
  const m = { title: "T", terms: [["a", "1"], ["b", "2"], ["c", "3"], ["d", "4"]], cards: [], mcq: [{ q: "Q", right: "R", wrong: ["W1", "W2", "W3"], why: "", d: 3 }] };
  const qs = quizQuestions(m, seeded());
  assert.equal(qs.length, 5);
  assert.equal(nextLevel(2, true, 2), 3); assert.equal(nextLevel(2, true, 1), 2); assert.equal(nextLevel(2, false, 0), 1); assert.equal(nextLevel(3, true, 5), 3); assert.equal(nextLevel(1, false, 0), 1);
  const pool = [{ d: 1 }, { d: 2 }, { d: 3 }], asked = new Set();
  assert.equal(adaptiveNext(pool, 3, asked).d, 3);
  asked.add(pool[2]); assert.equal(adaptiveNext(pool, 3, asked).d, 2, "nearest level when the right one has run out");
  asked.add(pool[0]); asked.add(pool[1]); assert.equal(adaptiveNext(pool, 2, asked), null);
  const h = hideLetters("Mitochondria", seeded());
  assert.equal(h.length, 12); assert.equal(h[0], "M"); assert.ok(h.includes("_"));
});

test("notebook: links, backlinks, lines into cards, one deck of every page's cards", () => {
  assert.deepEqual(linksIn("See [[Cells]] and [[Respiration]], and [[Cells]] again"), ["Cells", "Respiration"]);
  const pages = [{ title: "Cells", text: "Mitochondria :: powerhouse" }, { title: "Respiration", text: "Uses [[cells]]\nATP >> energy" }, { title: "Blank", text: "" }];
  assert.deepEqual(backlinks(pages, "Cells").map((p) => p.title), ["Respiration"], "links match whatever the case");
  assert.equal(lineToCard("Osmosis: water moving across a membrane"), "Osmosis :: water moving across a membrane");
  assert.equal(lineToCard("- What is osmosis?"), "What is osmosis? >> ");
  assert.match(lineToCard("Enzymes speed up reactions"), /\{\{reactions\}\}|\{\{Enzymes\}\}/);
  assert.equal(lineToCard("A >> B"), "A >> B", "already a card");
  const text = notebookDeckText(pages);
  assert.equal(parseDeck(text).length, 3, "the concept both ways, and the basic card");
  assert.ok(!text.includes("Blank"));
  const html = pageHtml("# Title\n- [x] done\n- item **bold** [[Cells]]\nT :: D\n<script>", (t) => t === "Cells");
  assert.ok(html.includes("<h2>Title</h2>") && html.includes("checked") && html.includes("<b>bold</b>") && html.includes('class="nb-card"'));
  assert.ok(html.includes('href="#/tools/notebook/open/Cells"') && !html.includes("<script>"));
});

test("YouTube: link ids, chapters, pasted transcripts and answers from the video", () => {
  for (const u of ["https://www.youtube.com/watch?v=aircAruvnKk", "https://youtu.be/aircAruvnKk?t=3", "https://www.youtube.com/shorts/aircAruvnKk", "aircAruvnKk", "https://m.youtube.com/watch?feature=x&v=aircAruvnKk"]) assert.equal(videoIdOf(u), "aircAruvnKk", u);
  assert.equal(videoIdOf("https://example.com"), null);
  assert.equal(clock(65), "1:05"); assert.equal(clock(3725), "1:02:05");
  const segs = parseTranscript("0:00\nHello and welcome.\n0:04\nToday: photosynthesis in plants.\n1:20 Chlorophyll absorbs light energy.\n2:45\nThe Calvin cycle fixes carbon dioxide.");
  assert.deepEqual(segs.map((s) => s.t), [0, 4, 80, 165]);
  const ch = chaptersOf(segs, 60);
  assert.ok(ch.length >= 2 && ch[0].t === 0);
  const a = answerFrom(ch, "What does chlorophyll absorb?");
  assert.ok(a.length && /Chlorophyll/.test(a[0].text));
  assert.deepEqual(answerFrom(ch, "volcanoes erupting"), []);
});

test("projects and internships", () => {
  assert.ok(PROJECTS.length >= 15 && new Set(PROJECTS.map((p) => p.id)).size === PROJECTS.length);
  for (const p of PROJECTS) assert.ok(p.xp > 0 && p.xp <= 500 && p.steps.length >= 3, p.id);
  assert.deepEqual(progressOf(PROJECTS[0], { steps: [true, false, true] }), { done: 2, of: PROJECTS[0].steps.length, finished: false });
  for (const o of OPPORTUNITIES) assert.match(o.url, /^https:\/\//);
  const m = matchOpportunities(["veterinary"]);
  assert.ok(m[0].tags.includes("veterinary") && m[0].score === 1 && m.at(-1).score === 0);
});

import { branchesOf, isOutline, countIdeas } from "../kit/tools/outline.js";
import { searchInfo } from "../kit/tools/search.js";
import { markdownOf } from "../kit/tools/mapmaker.js";

test("an outline keeps its shape; running notes are read for topics and facts", () => {
  const outline = `# Cells\n## Organelles\n- Nucleus\n  - holds the DNA\n- Mitochondria\n## Transport\n- Osmosis\n- Diffusion`;
  assert.ok(isOutline(outline));
  const b = branchesOf(outline);
  assert.deepEqual(b.map((x) => x.topic), ["Organelles", "Transport"], "the single # title is the map's own");
  assert.deepEqual(b[0].children.map((x) => x.topic), ["Nucleus", "Mitochondria"]);
  assert.equal(b[0].children[0].children[0].topic, "holds the DNA");
  assert.equal(countIdeas(b), 7);
  const ids = []; const collect = (x) => { ids.push(x.id); x.children.forEach(collect); }; b.forEach(collect);
  assert.equal(new Set(ids).size, ids.length, "every idea has its own id");
  const notes = "Photosynthesis is the process by which plants make glucose using light energy. It takes place in the chloroplasts.\n\nRespiration releases energy from glucose. Aerobic respiration needs oxygen.";
  assert.ok(!isOutline(notes));
  assert.ok(branchesOf(notes).length >= 2);
  assert.deepEqual(branchesOf("   "), []);
});

test("a map's Markdown export reads back as the same map", () => {
  const md = markdownOf({ topic: "Cells", children: [{ topic: "Organelles", children: [{ topic: "Nucleus", children: [] }, { topic: "Ribosome", children: [] }] }, { topic: "Transport", children: [{ topic: "Osmosis", children: [] }] }] });
  const b = branchesOf(md);
  assert.deepEqual(b.map((x) => x.topic), ["Organelles", "Transport"]);
  assert.deepEqual(b[0].children.map((x) => x.topic), ["Nucleus", "Ribosome"]);
});

test("search forgives typos, spells out short forms, and says what it did", async () => {
  const typo = await searchInfo("mitocondria");
  assert.equal(typo.corrected, "mitochondria");
  assert.ok(typo.hits.some((h) => /mitochondria/i.test(h.title)));
  const ww = await searchInfo("WW1");
  assert.equal(ww.corrected, "first world war");
  assert.ok(ww.hits[0].title.includes("First World War"));
  assert.equal((await searchInfo("pythagoras")).hits[0].title, "Pythagorean Theorem");
  const plain = await searchInfo("enzymes");
  assert.equal(plain.corrected, null);
  assert.deepEqual((await searchInfo("qqqzzz")).hits, []);
});

import { distractors } from "../kit/tools/material.js";
test("wrong answers are the close ones, not the obviously different ones", () => {
  const right = "the movement of water across a partially permeable membrane";
  const others = ["the movement of particles down a concentration gradient across a membrane", "movement of ions against a gradient using ATP", "a very long unrelated description of the sequence of events that happens in the cardiac cycle during one heartbeat in humans", "the engulfing of material by the cell membrane", "water", right, right.toUpperCase()];
  for (let k = 0; k < 20; k++) {
    const w = distractors(right, others, Math.random);
    assert.equal(w.length, 3);
    assert.ok(!w.some((x) => x.toLowerCase() === right), "never the right answer, or a copy of it");
    assert.ok(!w.includes("a very long unrelated description of the sequence of events that happens in the cardiac cycle during one heartbeat in humans") || !w.includes("water"), "not both of the odd ones out");
  }
  assert.deepEqual(distractors("x", ["x"]), []);
});
test("termQuestions go both ways round, and every question has one right answer among its options", () => {
  const terms = [["Osmosis", "water across a membrane"], ["Diffusion", "net movement down a gradient"], ["Active transport", "against a gradient, using ATP"], ["Endocytosis", "taking in by engulfing"], ["Exocytosis", "releasing by vesicles"], ["Mitosis", "division into two identical cells"]];
  let rev = 0, fwd = 0;
  for (let run = 0; run < 30; run++) for (const q of termQuestions(terms, Math.random)) { if (q.q.startsWith("Which term")) { rev++; assert.ok(terms.some(([t]) => t === q.right)); } else fwd++; assert.ok(q.wrong.length >= 1 && !q.wrong.includes(q.right)); }
  assert.ok(rev >= 1 && fwd >= 1, `${rev} reverse, ${fwd} forward`);
});

import { feedSaveLine } from "../kit/tools/practise.js";
test("a feed card saved to a deck is one line the deck reads back as one card", () => {
  const line = feedSaveLine("What does >> mean?\n  here", "It splits :: the sides");
  assert.equal(parseDeck(line).length, 1);
  assert.equal(parseDeck(line)[0].front, "What does › mean? here");
  assert.equal(parseDeck(line)[0].back, "It splits › the sides");
});

import { gist, speakable, durationOf, srtOf, scriptOf } from "../kit/tools/learn.js";
test("gist ends at a sentence or clause, never on a dangling word or an ellipsis, and drops markdown", () => {
  const long = "Cell theory says that every living thing is made of cells, that the cell is the basic unit of life, and that all cells arise from pre-existing cells by division in every organism on Earth.";
  const g = gist(long, 18);
  assert.ok(g.split(" ").length <= 19 && g.endsWith("."), g);
  assert.ok(!/…|\.\.\./.test(g) && !/\b(and|that|the|of|which)\.$/.test(g), g);
  assert.equal(gist("Short and sweet.", 22), "Short and sweet.");
  assert.equal(gist("Hooke described *Micrographia* in **1665**: he saw cork cells.", 22), "Hooke described Micrographia in 1665: he saw cork cells.");
  const noBreak = gist("one two three four five six seven eight nine ten eleven twelve thirteen with the", 12);
  assert.ok(!/\bwith\.$|\bthe\.$/.test(noBreak) && noBreak.endsWith("."), noBreak);
});
test("speakable spells out symbols and units for the voice", () => {
  assert.equal(speakable("magnification = image size / actual size"), "magnification equals image size divided by actual size");
  assert.equal(speakable("Most cells are 1–100 µm across"), "Most cells are 1–100 micrometres across");
  assert.equal(speakable("a photo at ×500, 25 °C, 40%"), "a photo at times 500, 25 degrees Celsius, 40 percent");
  assert.equal(speakable("light and/or dark"), "light and/or dark");
  assert.equal(speakable("glucose → pyruvate"), "glucose gives pyruvate");
});
test("the explainer's captions are a valid SRT in order, and the script lists every scene", () => {
  const scenes = [{ h: "Intro", say: ["Hello there.", "This is the topic."] }, { h: "Next", say: ["A second scene with more words in it."] }];
  const srt = srtOf(scenes, 1);
  const cues = srt.trim().split("\n\n");
  assert.equal(cues.length, 3);
  assert.match(cues[0], /^1\n00:00:00,000 --> 00:00:01,\d{3}\nHello there\.$/);
  let last = ""; for (const c of cues) { const [, a, b] = c.match(/(\d\d:\d\d:\d\d,\d{3}) --> (\d\d:\d\d:\d\d,\d{3})/); assert.ok(a < b && a > last, c); last = a; }
  assert.match(scriptOf(scenes), /^1\. Intro\n {3}Hello there\.\n {3}This is the topic\.\n\n2\. Next/);
  assert.ok(durationOf(["one two three four five six"], 1) > durationOf(["one two three four five six"], 1.2));
});

test("Enter continues a list, numbers it, keeps checkboxes, and an empty item ends the list", () => {
  assert.deepEqual(continueList("- one", 5), { value: "- one\n- ", pos: 8 });
  assert.equal(continueList("1. a\n2. b", 9).value, "1. a\n2. b\n3. ");
  assert.equal(continueList("- [x] done", 10).value, "- [x] done\n- [ ] ");
  assert.equal(continueList("  - nested", 10).value, "  - nested\n  - ");
  assert.deepEqual(continueList("- one\n- ", 8), { value: "- one\n", pos: 6 });
  assert.equal(continueList("plain text", 10), null);
});
test("a checkbox is ticked and unticked by its line", () => {
  const t = "# Plan\n- [ ] read\n- [x] write";
  assert.equal(toggleCheck(t, 1), "# Plan\n- [x] read\n- [x] write");
  assert.equal(toggleCheck(t, 2), "# Plan\n- [ ] read\n- [ ] write");
  assert.equal(toggleCheck(t, 0), t);
});
test("the preview ticks are live and lists, quotes and rules render", () => {
  const h = pageHtml("- [ ] a\n1. one\n2. two\n> wise\n---");
  assert.match(h, /<input type="checkbox" data-line="0"/);
  assert.match(h, /<ol><li>one<\/li><li>two<\/li><\/ol>/);
  assert.match(h, /<blockquote>wise<\/blockquote>/);
  assert.match(h, /<hr>/);
});
test("renaming a page rewrites the links to it, and only those", () => {
  const all = [{ id: "a", text: "see [[Cells]] and [[cells]] and [[Other]]" }, { id: "b", text: "nothing" }];
  const ch = relink(all, "Cells", "Cell biology");
  assert.equal(ch.length, 1);
  assert.equal(ch[0].text, "see [[Cell biology]] and [[Cell biology]] and [[Other]]");
});
test("link suggestions put pages starting with the typing first and skip the page itself", () => {
  const all = [{ title: "Respiration" }, { title: "Cell respiration notes" }, { title: "Osmosis" }, { title: "Resp" }];
  assert.deepEqual(suggestTitles(all, "resp", "Resp"), ["Respiration", "Cell respiration notes"]);
  assert.equal(suggestTitles(all, "").length, 4 - 0);
});
test("suggested cards come from the plain notes and never repeat a card already there", () => {
  const text = "Mitosis: cell division that makes two identical cells.\nAtom >> smallest unit\nOsmosis is the movement of water across a membrane.";
  const lines = cardsFromPage(text);
  assert.ok(lines.length >= 1);
  assert.ok(!lines.some((l) => /^Atom/.test(l)));
  assert.equal(wordCount("Two words, plus 3 more."), 5);
});
test("OCR text is tidied: bullets, a lone bar for I, stray marks and spacing", () => {
  const out = tidyText("« Mitochondria make  ATP\n|\n~\n| think it is vital .\n\n\n- done");
  assert.equal(out, "- Mitochondria make ATP\nI think it is vital.\n\n- done");
});
test("Otsu finds the gap between dark ink and light paper", () => {
  const h = new Array(256).fill(0); h[30] = 500; h[40] = 400; h[220] = 9000; h[235] = 3000;
  const t = otsu(h); assert.ok(t >= 40 && t < 220, String(t));
});

test("poster: light and hidden versions change the picture, and long key words wrap inside it", async () => {
  const { posterSvg, wrapLines, blankTerms, didYouMean } = await import("../kit/tools/learn.js");
  const p = { title: "Photosynthesis", from: "Biology", panels: [{ cap: "Then", text: "Plants make glucose using light energy in the chloroplasts." }], terms: [["Chlorophyll", "the green pigment that absorbs light for photosynthesis in the leaves of every plant"], ["Stomata", "pores"]], moral: "" };
  const dark = posterSvg(p), light = posterSvg(p, { light: true }), hid = posterSvg(p, { hide: true });
  assert.match(dark, /#0c0b12/); assert.match(light, /#fbfaff/); assert.notEqual(dark, light);
  assert.ok(!hid.includes("Chlorophyll</tspan>")); assert.match(hid, /_____/);
  assert.ok(!/…/.test(posterSvg({ ...p, terms: [["a", "short"]] })));
  const cut = wrapLines("one two three four five six", 9, 2); assert.equal(cut.length, 2); assert.ok(cut[1].endsWith("…"));
  assert.equal(wrapLines("aaa bbb ccc", 7).join("|"), "aaa bbb|ccc");
  assert.equal(blankTerms("Chlorophyll absorbs light", [["chlorophyll", "x"]]), "_____ absorbs light");
});
test("dictionary: multi-word and plural look-ups, and spelling suggestions", async () => {
  const { lookup, didYouMean, sheetHtml } = await import("../kit/tools/learn.js");
  const rows = [{ term: "Mitochondria", def: "organelles that release energy" }, { term: "Cell membrane", def: "controls what enters the cell" }, { term: "Osmosis", def: "movement of water across a membrane" }, { term: "Enzyme", def: "a biological catalyst" }];
  assert.equal(lookup(rows, "enzymes")[0].term, "Enzyme");
  assert.equal(lookup(rows, "membrane cell")[0].term, "Cell membrane");
  assert.equal(lookup(rows, "water membrane")[0].term, "Osmosis");
  assert.deepEqual(didYouMean(rows, "mitocondria"), ["Mitochondria"]);
  assert.deepEqual(didYouMean(rows, "xyz"), []);
  const m = { title: "T", from: "", terms: [["Zebra", "z"], ["Apple", "a"]], cards: [] };
  assert.ok(sheetHtml(m, { sort: true }).indexOf("Apple") < sheetHtml(m, { sort: true }).indexOf("Zebra"));
  assert.match(sheetHtml(m, { tick: true }), /Got it/);
  assert.match(sheetHtml(m, { reverse: true }), /Write the term/);
});

test("captions are tidied: sound tags, fillers, stutters and a capital letter", () => {
  assert.equal(cleanSpeech("[Music] um so the the cell divides, uh, into two"), "So the cell divides, into two");
  assert.equal(cleanSpeech(">> this kind of reaction is exothermic"), "This kind of reaction is exothermic");
  assert.equal(cleanSpeech("[Applause]"), "");
});
test("chapter titles are short, whole-phrase headings", () => {
  assert.equal(chapterTitle("Mitosis is how a cell copies itself. It has four stages."), "Mitosis is how a cell copies itself");
  const long = chapterTitle("The first thing to understand about enzymes is that they are proteins and the shape matters a lot");
  assert.ok(long.endsWith("…") && long.split(" ").length <= 9, long);
  assert.ok(!/\b(and|the|of)…$/i.test(chapterTitle("We look at the structure of the cell and the")));
});
test("video notes: chapters carry titles, Markdown links each moment, search and question ideas work", () => {
  const segs = [{ t: 0, text: "Mitosis is how a cell copies itself." }, { t: 70, text: "Then the chromosomes line up." }, { t: 150, text: "Osmosis moves water across a membrane." }];
  const ch = chaptersOf(segs, 60);
  assert.ok(ch.every((c) => c.title));
  const md = notesMarkdown("Cells", "abcdefghijk", ch);
  assert.match(md, /\[0:00\]\(https:\/\/youtu\.be\/abcdefghijk\?t=0\)/); assert.match(md, /\?t=150/);
  assert.equal(findInNotes(ch, "water membrane").length, 1);
  assert.equal(findInNotes(ch, "").length, ch.length);
  const ideas = askIdeas({ topics: [{ facts: [{ term: "Osmosis" }] }] }, ch);
  assert.equal(ideas[0], "What is Osmosis?"); assert.ok(ideas.length >= 2);
});
test("projects: state, search and the portfolio text", () => {
  const p0 = PROJECTS[0], p1 = PROJECTS[1];
  const all = { [p0.id]: { steps: [true], evidence: "" }, [p1.id]: { steps: [], evidence: "https://example.com/x my guide", learned: "Layout matters", finishedAt: "2026-03-04T10:00:00Z" } };
  assert.equal(statusOf(p0, all[p0.id]), "doing"); assert.equal(statusOf(p1, all[p1.id]), "done"); assert.equal(statusOf(PROJECTS[2], undefined), "todo");
  assert.deepEqual(filterProjects(PROJECTS, all, { state: "done" }).map((x) => x.id), [p1.id]);
  assert.ok(filterProjects(PROJECTS, all, { q: "experiment" }).some((x) => x.id === "lab-report"));
  assert.ok(filterProjects(PROJECTS, all, { area: "Computing" }).every((x) => x.area === "Computing"));
  const md = portfolioMarkdown([p1], all, "Sam");
  assert.match(md, /# Sam: Project portfolio/); assert.match(md, /What I learned:\*\* Layout matters/); assert.match(md, /March 2026/);
  const html = portfolioHtml([p1], all, "<b>");
  assert.ok(!html.includes("<b>Project") && html.includes("&lt;b&gt;")); assert.match(html, /<a href="https:\/\/example.com\/x"/);
});

test("answers from captions without full stops show a short window, not the whole passage; titles skip the throat-clearing", () => {
  const long = "so today we look at cells " + "filler words go here ".repeat(12) + "osmosis is the movement of water across a partially permeable membrane " + "and more filler ".repeat(12);
  const out = bestSentence(long, "what is osmosis");
  assert.ok(out.includes("osmosis") && out.split(" ").length <= 34, out);
  assert.equal(bestSentence("Osmosis moves water. Mitosis divides cells.", "mitosis"), "Mitosis divides cells.");
  assert.equal(chapterTitle("so today we're going to look at mitosis and how it works"), "Mitosis and how it works");
});

test("games: typed answers allow one slip in longer words, hints reveal letters, XP follows what was achieved", () => {
  assert.equal(checkTyped("Mitochondria", "mitochondria"), "right");
  assert.equal(checkTyped("mitochondira", "Mitochondria"), "almost");   // two swapped
  assert.equal(checkTyped("mitochondra", "Mitochondria"), "almost");    // one missing
  assert.equal(checkTyped("mitochondriaa", "Mitochondria"), "almost");  // one extra
  assert.equal(checkTyped("mitochandria", "Mitochondria"), "almost");   // one wrong
  assert.equal(checkTyped("osmosus", "Osmosis"), "almost");
  assert.equal(checkTyped("cat", "cot"), "wrong");                      // short words must be exact
  assert.equal(checkTyped("", "anything"), "wrong");
  assert.equal(checkTyped("enzymes", "Photosynthesis"), "wrong");
  const rand = () => 0.99;                                              // nothing hidden by chance
  const mask = hideMask("enzyme", rand); assert.ok(mask.some(Boolean) && !mask[0]);
  const shown = showMask("enzyme", mask); assert.ok(shown.includes("_") && shown[0] === "e");
  const more = revealOne(mask); assert.equal(more.filter(Boolean).length, mask.filter(Boolean).length - 1);
  assert.deepEqual(revealOne([false, false]), [false, false]);
  assert.equal(gameXp("match", { misses: 0 }), 15); assert.equal(gameXp("match", { misses: 20 }), 5);
  assert.equal(gameXp("speed", { score: 0 }), 0); assert.equal(gameXp("speed", { score: 50 }), 30);
  assert.equal(gameXp("letters", { score: 8, of: 8 }), 20); assert.equal(gameXp("letters", { score: 0, of: 8 }), 0);
});

test("the Tools hub: find a tool by what it does, order what you made, say how long ago", async () => {
  const { TOOL_LIST, filterTools, madeItems, ago, recentTools } = await import("../kit/tools/tools.js");
  assert.equal(filterTools(TOOL_LIST, "").length, TOOL_LIST.length);
  assert.ok(filterTools(TOOL_LIST, "quiz").some((t) => t.id === "quiz"));
  assert.ok(filterTools(TOOL_LIST, "podcasts").some((t) => t.id === "podcast"));      // a plural still finds it
  assert.ok(filterTools(TOOL_LIST, "print sheet").some((t) => t.id === "sheets"));    // every word must match
  assert.equal(filterTools(TOOL_LIST, "zzzqq").length, 0);
  const items = madeItems([{ id: "m1", title: "Map", updated: 10, data: { nodeData: { children: [{}, {}] } } }], [{ id: "d1", title: "Deck", updated: 30, text: "a >> b\nplain\nc :: d" }], [{ id: "n1", title: "Page", updated: 20, text: "one two three" }]);
  assert.deepEqual(items.map((x) => x.kind), ["Flashcards", "Notebook page", "Mind map"]);
  assert.equal(items[0].sub, "2 cards"); assert.equal(items[1].sub, "3 words"); assert.equal(items[2].sub, "2 ideas");
  const now = 1_000_000_000_000;
  assert.equal(ago(now - 5_000, now), "just now"); assert.equal(ago(now - 5 * 60_000, now), "5 min ago"); assert.equal(ago(now - 3 * 86400_000, now), "3 days ago"); assert.equal(ago(0, now), "");
  assert.deepEqual(recentTools(["quiz", "gone", "map"]).map((t) => t.id), ["quiz", "map"]);
});

test("mind map: stats, find, fold, flashcards and starters read a finished map", async () => {
  const { statsOf, findIdeas, setExpanded, cardLines, starterBranches, STARTERS } = await import("../kit/tools/outline.js");
  const root = { id: "r", topic: "Cells", children: [
    { id: "a", topic: "Organelles", children: [{ id: "a1", topic: "Nucleus", children: [{ id: "a1x", topic: "holds the DNA" }] }, { id: "a2", topic: "Mitochondria", note: "site of aerobic respiration" }] },
    { id: "b", topic: "Membranes", children: [{ id: "b1", topic: "Osmosis" }] },
  ] };
  assert.deepEqual(statsOf(root), { ideas: 6, branches: 2, depth: 3 });
  assert.deepEqual(statsOf({ topic: "x", children: [] }), { ideas: 0, branches: 0, depth: 0 });
  assert.deepEqual(findIdeas(root, "DNA"), ["a1x"]);
  assert.deepEqual(findIdeas(root, "aerobic respiration"), ["a2"]);   // notes count
  assert.deepEqual(findIdeas(root, ""), []);
  assert.deepEqual(findIdeas(root, "cells"), [], "the centre isn't an idea");
  // fold everything below the branches, then open it again
  const folded = structuredClone(root);
  assert.equal(setExpanded(folded, 2, false), 1);   // only Nucleus (depth 2) has sub-ideas; the branches stay open
  assert.equal(folded.children[0].children[0].expanded, false);
  assert.equal(folded.children[0].expanded, undefined);
  assert.equal(setExpanded(folded, 1, true), 1);
  assert.equal(folded.children[0].children[0].expanded, true);
  // flashcards: parents list their children; notes make term/definition cards
  const lines = cardLines(root);
  assert.ok(lines.includes("Cells: the main branches >> Organelles; Membranes"));
  assert.ok(lines.includes("Cells: Organelles >> Nucleus; Mitochondria"));
  assert.ok(lines.includes("Organelles: Nucleus >> holds the DNA"));
  assert.ok(lines.includes("Mitochondria :: site of aerobic respiration"));
  assert.ok(lines.every((l) => (l.match(/ >> | :: /g) || []).length === 1), "one separator a line");
  for (const k of Object.keys(STARTERS)) { const b = starterBranches(k); assert.ok(b.length >= 3 && b.every((x) => x.id && x.topic)); }
});

import { PALETTE, PALETTE_LIGHT, PALETTE_DARK, themedColour, recolour } from "../kit/maps/view.js";
test("branch colours follow the theme and keep their hue slot", () => {
  assert.equal(themedColour(PALETTE[2], false), PALETTE_LIGHT[2]);
  assert.equal(themedColour(PALETTE_LIGHT[4], true), PALETTE_DARK[4]);
  assert.equal(themedColour("#123456", true), "#123456");
  const n = recolour({ id: "r", branchColor: PALETTE[0], children: [{ id: "a", branchColor: PALETTE[1] }] }, true);
  assert.equal(n.branchColor, PALETTE_DARK[0]); assert.equal(n.children[0].branchColor, PALETTE_DARK[1]);
});
test("light and dark branch colours all reach 3:1 against their node", () => {
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  for (const c of PALETTE_LIGHT) assert.ok(cr(c, "#ffffff") >= 3, c);
  for (const c of PALETTE_DARK) assert.ok(cr(c, "#17171f") >= 3, c);
});
