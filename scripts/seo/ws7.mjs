// Workstream 7: set texts and poetry. Quotes by theme and character for four public-domain GCSE set texts, and three
// anthology poems: two in full with line-by-line notes, one (Tennyson, whose familiar text differs from the only
// Project Gutenberg edition) with short quotations only. Every quotation is checked word for word against the
// Gutenberg texts in data/texts (tests/ws7.test.mjs); the editions are named on each page. Analysis is Gradify's own.
import { readFileSync } from "node:fs";
import { faq, esc, ORG, flashcardQuiz } from "./shell.mjs";
import { TEXTS } from "./ws7-quotes.mjs";

const U = "2026-12-07";
const GUT = (id, t) => [`https://www.gutenberg.org/ebooks/${id}`, `Project Gutenberg #${id}: ${t}`];
const ED = { macbeth: GUT(1533, "Macbeth"), "romeo-and-juliet": GUT(1513, "Romeo and Juliet"), "a-christmas-carol": GUT(46, "A Christmas Carol in Prose"), "jekyll-and-hyde": GUT(43, "The Strange Case of Dr Jekyll and Mr Hyde") };
const sources = (list) => `<h2>Sources</h2><ul class="small">${list.map(([u, t]) => `<li><a href="${u}" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>`;
const article = (headline, description, about) => ({ "@type": "Article", headline, dateModified: U, author: ORG, publisher: ORG, description, ...(about ? { about } : {}) });
const work = (t) => ({ "@type": t.kind === "play" ? "Play" : "Book", name: t.name, author: { "@type": "Person", name: t.author } });

// one plan per text: a common kind of exam question, and a route through it with quotes from this page
const PLANS = {
  macbeth: ["How does Shakespeare present ambition in Macbeth?", ["Act 1: ambition is a temptation Macbeth recognises and fears ('Stars, hide your fires'; 'Vaulting ambition').", "Act 1 to 2: Lady Macbeth drives it, recasting ambition as manliness ('When you durst do it, then you were a man').", "Acts 3 to 5: ambition achieved brings torment, not satisfaction ('full of scorpions is my mind'; 'Tomorrow, and tomorrow').", "Context: a Jacobean audience saw killing a king as a crime against God's order; the ending restores it."]],
  "a-christmas-carol": ["How does Dickens present Scrooge as changing through the novella?", ["Stave 1: isolated and greedy ('solitary as an oyster'; 'decrease the surplus population').", "Staves 1 to 4: the ghosts confront him with the cost of his choices ('I wear the chain I forged in life'; 'Ignorance… Want').", "Staves 4 to 5: transformation, shown through joyful, childlike language ('light as a feather').", "Context: written in 1843, after the New Poor Law; Dickens wanted readers to feel responsible for the poor."]],
  "jekyll-and-hyde": ["How does Stevenson present the duality of human nature?", ["Hyde as the visible face of hidden evil ('impression of deformity without any nameable malformation').", "Respectable society keeps secrets rather than face them (Utterson's 'Cain's heresy').", "Jekyll's own explanation: 'man is not truly one, but truly two', and the bad side grows stronger.", "Context: Victorian fears about evolution ('ape-like fury') and the gap between public respectability and private vice."]],
  "romeo-and-juliet": ["How does Shakespeare present the conflict between love and hate?", ["The Prologue frames the lovers as doomed by fate and the feud ('star-cross’d lovers').", "Love is born inside hate ('My only love sprung from my only hate!').", "The feud turns deadly in Act 3 ('A plague o’ both your houses'), and Romeo blames fate ('fortune’s fool').", "The ending: only the children's deaths end the feud."]],
};

function quotesPage(slug) {
  const t = TEXTS[slug], short = t.short || t.name, path = `set-texts/${slug}/quotes/index.html`;
  const byTheme = Object.entries(t.themes).map(([id, name]) => [id, name, t.quotes.filter((q) => q[2].includes(id))]).filter(([, , qs]) => qs.length);
  const people = [...new Set(t.quotes.map((q) => q[1].split(",")[0].replace(/ to .*$| about .*$|, .*$/, "").replace(/'s account.*$/, "").trim()))];
  const qBlock = ([q, who, , why]) => `<li class="quote"><blockquote><p>“${esc(q)}”</p></blockquote><p class="small">${esc(who)}</p><p>${esc(why)}</p></li>`;
  const [planQ, planSteps] = PLANS[slug];
  const qs = [
    [`What are the most important quotes in ${short}?`, `The ones that do the most work across themes: ${t.quotes.slice(0, 3).map((q) => `“${esc(q[0])}”`).join(", ")}. Learn a handful per theme rather than one long list, and know what each shows.`],
    [`How many ${short} quotes should I learn?`, "Around 15 to 20 short ones, spread across characters and themes, is enough for most exams. Short quotes (a few words) are easier to remember and to weave into a sentence."],
    ["Which edition are these quotes from?", `The Project Gutenberg edition of ${esc(t.name)}. Punctuation and spelling can differ slightly between editions${t.kind === "play" ? ", and so can scene numbering" : ""}; if your exam edition differs, quote that.`],
  ];
  const f = faq(qs);
  const cards = t.quotes.map(([q, who]) => [`${short}: who says “${q}”, and where?`, who]);
  const title = `${short} Quotes by Theme and Character, With Analysis`.length <= 60 ? `${short} Quotes by Theme and Character, With Analysis` : `${short} Quotes by Theme, With Analysis`;
  return {
    path, title, updated: U,
    description: `${t.quotes.length} key ${short} quotes, grouped by theme (${byTheme.slice(0, 3).map(([, n]) => n.toLowerCase()).join(", ")} and more), each with who says it, where, and what it shows.`.length <= 155 ? `${t.quotes.length} key ${short} quotes, grouped by theme (${byTheme.slice(0, 3).map(([, n]) => n.toLowerCase()).join(", ")} and more), each with who says it, where, and what it shows.` : `${t.quotes.length} key ${short} quotes grouped by theme, each with who says it, where, and what it shows.`,
    crumbs: [["Set texts", "set-texts/"], [short, `set-texts/${slug}/quotes/`]],
    body: `<h1>${esc(short)} quotes by theme</h1>
    <p class="answer">The ${t.quotes.length} most useful quotes from ${esc(t.author)}'s ${esc(t.name)} (${esc(t.year)}), grouped by theme, each with who says it, where it comes from, and a short analysis you can build on. Every quotation is checked word for word against the Project Gutenberg text.</p>
    <nav class="toc no-print" aria-label="Themes"><span>Themes:</span> ${byTheme.map(([id, n]) => `<a href="#${id}">${esc(n)}</a>`).join(" ")}</nav>
    ${byTheme.map(([id, n, list]) => `<h2 id="${id}">${esc(n)}</h2><ul class="quote-list">${list.map(qBlock).join("")}</ul>`).join("")}
    <h2 id="people">By character</h2>
    <ul>${people.map((p) => `<li><b>${esc(p)}:</b> ${t.quotes.filter((q) => q[1].startsWith(p)).map((q) => `“${esc(q[0].length > 60 ? `${q[0].slice(0, 57)}…` : q[0])}”`).join("; ")}</li>`).join("")}</ul>
    <h2 id="plan">Essay plan: ${esc(planQ)}</h2>
    <ol>${planSteps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
    <p>Learning them: <a href="/pdf-to-flashcards/">turn these quotes into flashcards</a>, free, and test yourself with the quote hidden.</p>
    ${f.html}
    <p>Also: <a href="/set-texts/">all set texts</a> · <a href="/gcse/english-literature/">GCSE English Literature: specifications and 2027 exam dates</a> · <a href="/tools/essay-outline-helper/">Essay outline helper</a></p>
    ${sources([ED[slug]])}`,
    schema: [article(`${short} quotes by theme`, `Key quotes from ${t.name} with analysis.`, work(t)), f.schema, flashcardQuiz(`${short} quotes`, t.name, cards, "GCSE")],
  };
}

// ---------- poems ----------
const poemText = (file, from, to) => readFileSync(new URL(`../../data/texts/${file}.txt`, import.meta.url), "utf8").split("\n").slice(from, to).map((l) => l.replace(/\s+_\d+\s*$/, "").replace(/\s+$/, ""));
const POEMS = {
  ozymandias: {
    name: "Ozymandias", poet: "Percy Bysshe Shelley", year: "1818", source: GUT(4800, "The Complete Poetical Works of Percy Bysshe Shelley"),
    lines: () => poemText("ozymandias", 7, 21),
    intro: "A traveller describes a ruined statue in the desert. Its inscription boasts of the king's power, but nothing is left around it. Ozymandias is the Greek name for the Egyptian pharaoh Ramesses II. The poem was first published in The Examiner in January 1818.",
    notes: [[1, "A story told second-hand (the speaker, then the traveller): the king's power reaches us only as a distant tale."], [2, "“trunkless legs”: the statue is broken; the body of power has gone."], [4, "“shattered visage”: the face, symbol of the ruler's identity, is broken."], [5, "“sneer of cold command”: the sculptor captured the king's arrogance, which outlives him only as stone."], [6, "The sculptor “well those passions read”: art outlasts power, and art judges it."], [8, "“The hand that mocked them, and the heart that fed”: the sculptor's hand mocked the king; the king's heart fed his own passions."], [10, "The inscription's boast, in the king's own voice, is the poem's irony: his “works” have vanished."], [12, "“Nothing beside remains”: the volta. The short, blunt sentence answers the boast."], [14, "“lone and level sands”: alliteration and long vowels make the emptiness stretch out. Nature and time outlast human power."]],
    form: "A sonnet, but with an unusual rhyme scheme (ABABACDCEDEFEF) that blends Petrarchan and Shakespearean forms. The broken pattern mirrors the broken statue; the volta comes at line 12.",
    themes: ["Power and its limits", "Pride and arrogance", "Time and nature outlasting humans", "Art outlasting its subject"],
    compare: [["london", "London", "both criticise power: Shelley shows a ruler's power decaying; Blake shows institutions' power oppressing people now."]],
  },
  london: {
    name: "London", poet: "William Blake", year: "1794", source: GUT(1934, "Songs of Innocence and of Experience"),
    lines: () => poemText("london", 3, 22).filter((l, i, a) => !(l === "" && a[i - 1] === "")),
    intro: "The speaker walks through London and sees suffering in every face. He blames the institutions of power (the Church, the monarchy, and the law that 'charters' even the streets and river) for the misery. From Songs of Experience (1794).",
    notes: [[1, "“chartered”: mapped, owned and controlled. Even the streets belong to someone. (Blake's own spelling is “charter'd”.)"], [2, "The Thames, a natural river, is “chartered” too: nature itself is owned."], [4, "“Marks of weakness, marks of woe”: repetition and alliteration show suffering is everywhere."], [8, "“mind-forged manacles”: the key metaphor. People are chained by ideas they've been taught to accept."], [9, "Chimney sweeps were young children; their cry accuses the Church that did nothing."], [10, "“blackening church appals”: soot-stained, and morally darkened; “appals” also means to make pale with shock."], [12, "The soldier's sigh “Runs in blood down palace-walls”: the monarchy is stained by the lives it spends in war."], [14, "The “youthful harlot”: poverty forces a young girl into prostitution."], [16, "“marriage hearse”: an oxymoron. Marriage and death are joined; disease spreads from the streets into families."]],
    form: "Four quatrains with a regular ABAB rhyme and steady rhythm, like the relentless walk through the city. The structure moves from what the speaker sees to what he hears, ending at midnight: the darkest point.",
    themes: ["Power of institutions", "Poverty and suffering", "Loss of innocence", "Anger and protest"],
    compare: [["ozymandias", "Ozymandias", "both criticise power; London's is present and crushing, Ozymandias's has crumbled to nothing."], ["the-charge-of-the-light-brigade", "The Charge of the Light Brigade", "both show ordinary people suffering for those in power, but Tennyson honours obedience where Blake condemns it."]],
  },
};
// Tennyson: quotations only, each a line that reads the same in the 1855 text and the later version most anthologies print
const CHARGE = {
  name: "The Charge of the Light Brigade", poet: "Alfred, Lord Tennyson", year: "1854", source: GUT(56913, "Maud, and Other Poems (1855)"),
  quotes: [["Half a league, half a league, Half a league onward", "The opening: dactylic rhythm (DUM-da-da) like galloping horses, and repetition that drives the soldiers forward."], ["All in the valley of Death Rode the six hundred", "A biblical echo (Psalm 23, “the valley of the shadow of death”): the soldiers ride into certain death."], ["Was there a man dismay'd?", "A rhetorical question: the answer is no. Tennyson praises their courage and obedience."], ["Cannon to right of them, Cannon to left of them", "Repetition and listing surround the soldiers, as the guns did."], ["Storm'd at with shot and shell", "Alliteration and harsh sounds bring the noise of battle into the poem."], ["Into the jaws of Death, Into the mouth of Hell", "Personification: death is a monster swallowing the men."], ["When can their glory fade?", "The final stanza turns to the reader, asking us to remember and honour them."], ["Honour the Light Brigade, Noble six hundred!", "Imperatives close the poem: a public tribute, written as Poet Laureate."]],
  intro: "Tennyson's poem about a disastrous cavalry charge at the Battle of Balaclava (25 October 1854) in the Crimean War, when a misunderstood order sent the Light Brigade into a valley lined with Russian guns. Tennyson, Poet Laureate, published it in The Examiner weeks later, on 9 December 1854. It honours the soldiers' courage while admitting that someone had blundered.",
  form: "Six stanzas of varying length, in a fast dactylic rhythm that imitates galloping. Refrains (“the six hundred”) change as the stanzas go on: “Rode the six hundred”, then “Not the six hundred”, then “Left of six hundred” as the numbers fall.",
  themes: ["Courage and duty", "The reality of war", "Obedience and authority", "Glory and remembrance"],
  versions: "Tennyson revised the poem more than once. The Project Gutenberg text is his 1855 version from Maud, and Other Poems; most school anthologies print a later version, which differs in places. The quotations here read the same in both; quote your anthology's text in the exam.",
};

function poemPage(slug) {
  const p = POEMS[slug], lines = p.lines(), nth = new Map(p.notes);
  let n = 0;
  const poem = lines.map((l) => (l.trim() ? `<span class="pl"><span class="pn" aria-hidden="true">${++n}</span>${esc(l.trim())}${nth.has(n) ? `<span class="pnote">${esc(nth.get(n))}</span>` : ""}</span>` : `<span class="pgap"></span>`)).join("");
  const qs = [
    [`What is ${p.name} about?`, esc(p.intro)],
    [`What is the form of ${p.name}?`, esc(p.form)],
    [`What are the themes of ${p.name}?`, esc(p.themes.join("; ")) + "."],
    [`Which poems can I compare with ${p.name}?`, p.compare.map(([s, nm, why]) => `<a href="/poems/${s}/">${esc(nm)}</a>: ${esc(why)}`).join(" ")],
  ];
  const f = faq(qs);
  const cards = p.notes.map(([ln, note]) => [`${p.name}, line ${ln}: what is the effect?`, note]);
  return {
    path: `poems/${slug}/index.html`, title: `${p.name} by ${p.poet.split(" ").pop()}: Full Text and Analysis`, updated: U,
    description: `${p.name} by ${p.poet} (${p.year}): the full poem with line-by-line notes, plus its form, themes, key quotes and poems to compare it with.`,
    crumbs: [["Poems", "poems/"], [p.name, `poems/${slug}/`]],
    body: `<h1>${esc(p.name)}, by ${esc(p.poet)}</h1>
    <p class="answer">${esc(p.intro)}</p>
    <h2 id="poem">The poem, with notes</h2>
    <p class="small">Text from the Project Gutenberg edition. Your anthology may differ slightly in spelling and punctuation; quote your own copy in the exam. Tap or read the note under each marked line.</p>
    <div class="poem">${poem}</div>
    <h2 id="form">Form and structure</h2><p>${esc(p.form)}</p>
    <h2 id="themes">Themes</h2><ul>${p.themes.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    ${f.html}
    <p>Also: <a href="/poems/">all poems</a> · <a href="/gcse/english-literature/">GCSE English Literature: specifications and 2027 exam dates</a> · <a href="/pdf-to-flashcards/">Make flashcards from your notes</a></p>
    ${sources([p.source])}`,
    schema: [article(`${p.name} analysis`, `${p.name} by ${p.poet}: text and analysis.`, { "@type": "CreativeWork", name: p.name, author: { "@type": "Person", name: p.poet } }), f.schema, flashcardQuiz(`${p.name} analysis`, p.name, cards, "GCSE")],
  };
}

function chargePage() {
  const p = CHARGE;
  const qs = [
    ["What is The Charge of the Light Brigade about?", esc(p.intro)],
    ["Why does the poem have different versions?", esc(p.versions)],
    ["What is the rhythm of the poem?", "Mostly dactylic dimeter: two dactyls (DUM-da-da) per line, as in “HALF a league, HALF a league”. It sounds like horses galloping and gives the poem its urgency."],
    ["Is the poem for or against war?", "It does both. It admits the order was a blunder and shows the slaughter, but its main purpose is to honour the soldiers' courage and obedience, and it ends by asking the reader to honour them."],
  ];
  const f = faq(qs);
  const cards = p.quotes.map(([q, why]) => [`The Charge of the Light Brigade: what is the effect of “${q}”?`, why]);
  return {
    path: "poems/the-charge-of-the-light-brigade/index.html", title: "The Charge of the Light Brigade: Analysis and Key Quotes", updated: U,
    description: "Tennyson's The Charge of the Light Brigade (1854): context, form, rhythm, themes and key quotes with analysis, plus why versions of the poem differ.",
    crumbs: [["Poems", "poems/"], ["The Charge of the Light Brigade", "poems/the-charge-of-the-light-brigade/"]],
    body: `<h1>The Charge of the Light Brigade, by Alfred, Lord Tennyson</h1>
    <p class="answer">${esc(p.intro)}</p>
    <h2 id="quotes">Key quotes and analysis</h2>
    <ul class="quote-list">${p.quotes.map(([q, why]) => `<li class="quote"><blockquote><p>“${esc(q)}”</p></blockquote><p>${esc(why)}</p></li>`).join("")}</ul>
    <p class="small">${esc(p.versions)}</p>
    <h2 id="form">Form and structure</h2><p>${esc(p.form)}</p>
    <h2 id="themes">Themes</h2><ul>${p.themes.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    ${f.html}
    <p>Compare with <a href="/poems/london/">London</a> (suffering caused by those in power) and <a href="/poems/ozymandias/">Ozymandias</a> (the limits of glory). <a href="/poems/">All poems</a></p>
    ${sources([p.source])}`,
    schema: [article("The Charge of the Light Brigade analysis", "Context, form and key quotes.", { "@type": "CreativeWork", name: p.name, author: { "@type": "Person", name: p.poet } }), f.schema, flashcardQuiz("The Charge of the Light Brigade quotes", p.name, cards, "GCSE")],
  };
}

function indexes() {
  return [
    { path: "set-texts/index.html", title: "GCSE Set Texts: Quotes by Theme With Analysis", updated: U,
      description: "Key quotes by theme and character, with analysis and essay plans, for Macbeth, Romeo and Juliet, A Christmas Carol and Jekyll and Hyde.",
      crumbs: [["Set texts", "set-texts/"]],
      body: `<h1>GCSE set texts</h1><p class="answer">Quotes by theme and character, with analysis and an essay plan, for four of the most studied GCSE English Literature set texts. Every quotation is checked against the original text.</p>
      <ul class="link-list">${Object.entries(TEXTS).map(([s, t]) => `<li><a href="/set-texts/${s}/quotes/">${esc(t.short || t.name)} quotes</a><span>${esc(t.author)}, ${esc(t.year)} · ${t.quotes.length} quotes</span></li>`).join("")}</ul>
      <p>Poetry: <a href="/poems/">anthology poems with notes</a> · <a href="/gcse/english-literature/">GCSE English Literature by exam board</a></p>`,
      schema: [{ "@type": "CollectionPage", name: "GCSE set texts", dateModified: U, publisher: ORG }] },
    { path: "poems/index.html", title: "GCSE Anthology Poems: Text, Notes and Analysis", updated: U,
      description: "Ozymandias and London in full with line-by-line notes, and The Charge of the Light Brigade with key quotes: form, themes and poems to compare.",
      crumbs: [["Poems", "poems/"]],
      body: `<h1>Poems</h1><p class="answer">Power and conflict poems studied at GCSE, with notes on language, form and themes, and suggested comparisons.</p>
      <ul class="link-list"><li><a href="/poems/ozymandias/">Ozymandias</a><span>Percy Bysshe Shelley, 1818 · full text with notes</span></li><li><a href="/poems/london/">London</a><span>William Blake, 1794 · full text with notes</span></li><li><a href="/poems/the-charge-of-the-light-brigade/">The Charge of the Light Brigade</a><span>Alfred, Lord Tennyson, 1854 · key quotes and analysis</span></li></ul>
      <p>Set texts: <a href="/set-texts/">quotes by theme</a></p>`,
      schema: [{ "@type": "CollectionPage", name: "GCSE poems", dateModified: U, publisher: ORG }] },
  ];
}

export const WS7 = { TEXTS, POEMS, CHARGE };
export const ws7Pages = () => [...indexes(), ...Object.keys(TEXTS).map(quotesPage), ...Object.keys(POEMS).map(poemPage), chargePage()];
