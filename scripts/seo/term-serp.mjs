// How key-term pages look in search results, for terms with real Search Console demand (data/growth/serp-changes.json
// has the evidence). Metadata only: unlike scripts/seo/term-extras.mjs, an entry here adds no content and doesn't change
// whether a page is indexed. `first` names the subject whose definition leads the page (and so the snippet Google
// shows): by default it's the first subject alphabetically, which is often not the meaning people search for (an
// asymptote in root locus engineering rather than in maths). Every description says only what the page already has.
// Rules (tests/term-serp.test.mjs): title ≤ 60, description 70–155, no < > &, and `first` must be one of the page's
// subjects.
export const TERM_SERP = {
  "just-culture": { title: "What Is a Just Culture? Meaning and Examples in Healthcare", first: "Nursing",
    desc: "A just culture lets people report errors without blame, while reckless behaviour is still not tolerated. What it means in nursing and engineering." },
  interpretation: { title: "Interpretation Meaning: Art, History and English Literature",
    desc: "Interpretation is an argued account of what something means, backed by evidence: a work of art, a historical source, a novel or financial results." },
  annotation: { title: "What Is Annotation? Meaning and Examples (Art and English)",
    desc: "Annotation means writing notes alongside a drawing, text or study to explain what you notice and why. How it's used in art, English and research." },
  validation: { title: "What Is Validation? Meaning, and Validation vs Verification", first: "Computer Science",
    desc: "Validation checks that something is reasonable or fit for purpose: data meets set rules, or a model matches real measurements. Plus vs verification." },
  "planetary-boundaries": { title: "Planetary Boundaries: Meaning, Examples and Why They Matter", first: "Ecology and Environmental Science",
    desc: "Planetary boundaries are limits on Earth system processes, such as climate change and biodiversity loss, within which humanity can operate safely." },
  anachronism: { title: "Anachronism Meaning: Examples in History and Literature",
    desc: "An anachronism is something placed in the wrong time period, or judging the past by later assumptions. Examples from history, literature and music." },
  modelling: { title: "Modelling Meaning in Art and Teaching, With Examples",
    desc: "In art, modelling is using gradations of tone to make a shape look three-dimensional; in teaching, it's showing pupils how an expert does a task." },
  "steady-state": { title: "Steady State Meaning: Drugs, Circuits and Maths Explained", first: "Medicine",
    desc: "Steady state is when a system stops changing: drug input equals elimination after about five half-lives, or a circuit's currents settle. With examples." },
  methodology: { title: "What Is Methodology? Meaning, and Methodology vs Methods", first: "Research and the Dissertation",
    desc: "Methodology is the overall strategy for how a question is investigated and why; methods are the specific techniques. With dissertation examples." },
  mechanism: { title: "What Is a Mechanism? Meaning in Chemistry and Engineering",
    desc: "In chemistry, a mechanism is the sequence of steps from reactants to products; in engineering, a structure that can move. Plus mechanisms in research." },
  "prescribed-person": { title: "What Is a Prescribed Person? Meaning in Whistleblowing",
    desc: "A prescribed person is a body, such as a regulator, that workers can make a protected disclosure to when whistleblowing. What it means, with examples." },
  proportion: { title: "What Is Proportion? Meaning in Maths, Art and Dosage", first: "Primary",
    desc: "Proportion is how a part relates to the whole or to other parts: a fraction or percentage, two equal ratios in dose calculations, or scale in art." },
  asymptote: { title: "Asymptote Meaning: What Is an Asymptote? With Examples", first: "Mathematics",
    desc: "An asymptote is a line a graph approaches but never reaches, like y = 2 for y = (2x + 1)/(x − 5). Plus asymptotes in root locus engineering." },
  pivot: { title: "Pivot Meaning: Business Pivots and Quicksort Explained",
    desc: "In business, a pivot is a fundamental change in strategy based on what you've learned; in quicksort, the item the list is split around. With examples." },
  census: { title: "What Is a Census? Meaning, UK Census History and Examples",
    desc: "A census is an official count of the population; in Britain it has been taken every ten years since 1801, except 1941. What it is and how it's used." },
  interval: { title: "Interval Meaning in Maths and Music, With Examples",
    desc: "In maths, an interval is a set of numbers between two endpoints, such as (1, 4]; in music, the distance in pitch between two notes. With examples." },
  "improper-fraction": { title: "What Is an Improper Fraction? Meaning and Examples",
    desc: "An improper fraction has a numerator greater than or equal to its denominator, like 7/4, which is 1¾ as a mixed number. Meaning and examples." },
  "scope-of-practice": { title: "Scope of Practice Meaning: Nursing, Pharmacy and Dentistry", first: "Nursing",
    desc: "Scope of practice is the range of tasks a professional can carry out with the right training and competence, in nursing, pharmacy and dentistry." },
  "turning-point": { title: "Turning Point Meaning: in History and on a Graph",
    desc: "A turning point is a moment after which change shifts decisively; on a graph, the point where a curve changes direction. History and maths examples." },
};
