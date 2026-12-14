// The second half of each /glossary/ page (scripts/seo/pages.mjs, glossaryPages): how to do it, the mistakes people
// make, what the research says (with the study it comes from) and where to put it to work on Gradify. Written
// December 2026. Keep every research claim to what the cited study found; where the evidence is thin, say so.
//   slug: { steps: [...], mistakes: [...], research: "…", links: [[href, label], …] }
export const GLOSSARY_MORE = {
  "active-recall": {
    steps: ["Close your notes and write or say everything you can remember about one topic.", "Check against the notes and mark what you missed or got wrong.", "Turn each gap into a question, and answer those questions again tomorrow."],
    mistakes: ["Glancing at the answer before you've really tried: the effort of retrieving is what makes it work.", "Only recalling the easy parts. Aim your questions at what you got wrong last time."],
    research: "In a well-known experiment, Roediger and Karpicke (2006) had students read prose passages, then either reread them or recall them. A week later the recall group remembered more, even though rereading felt more effective at the time. Dunlosky and colleagues' 2013 review of ten study techniques rated practice testing as one of only two with high utility.",
    links: [["/guides/active-recall/", "The complete guide to active recall"], ["/guides/blurting-method/", "The blurting method"], ["/guides/how-to-make-good-flashcards/", "How to make good flashcards"]],
  },
  "retrieval-practice": {
    steps: ["After each lesson, answer a few questions on it without looking.", "Get feedback straight away: check the answer and note why you were wrong.", "Mix in questions from older topics so earlier material keeps being retrieved."],
    mistakes: ["Using multiple choice alone: recalling an answer yourself usually does more than recognising it.", "Skipping feedback. A wrong answer you never correct can stick."],
    research: "The testing effect has a long history, but Roediger and Karpicke (2006) made it widely known. Rowland's 2014 meta-analysis in Psychological Bulletin found it across many studies, and larger when the practice test asked people to recall answers than to recognise them.",
    links: [["/guides/active-recall-vs-rereading/", "Active recall vs rereading"], ["/tools/mistake-log/", "Mistake log"], ["/guides/mcq-traps/", "Multiple-choice traps"]],
  },
  "spaced-repetition": {
    steps: ["Learn the material once, properly.", "Review it after a day, then after a few days, then after a week or more.", "After each review, make the next gap longer if it was easy and shorter if you struggled."],
    mistakes: ["Reviewing everything every day: easy cards waste time that hard cards need.", "Starting too close to the exam to leave room for the gaps."],
    research: "The best gap depends on how long you need to remember. In Cepeda and colleagues' 2008 study, for a test a week away the best gap between study sessions was about a day; for a test a year away it was several weeks. Spaced repetition schedulers automate this for each card.",
    links: [["/tools/spaced-repetition-schedule/", "Spaced repetition schedule generator"], ["/guides/active-recall-schedule-before-finals/", "The 6-week schedule before finals"], ["/glossary/fsrs/", "How FSRS schedules reviews"]],
  },
  "spacing-effect": {
    steps: ["Split each topic's study time across several days instead of one long session.", "Leave a gap of at least a day before coming back to it.", "Plan backwards from the exam so every topic gets two or three visits."],
    mistakes: ["Judging by how it feels: massed study feels smoother, but less of it lasts.", "Spacing the reading but not the testing. Space the questions too."],
    research: "Cepeda and colleagues' 2006 review in Psychological Bulletin pulled together hundreds of experiments and found spaced study beat massed study for later recall across ages and materials. It's one of the most replicated findings in memory research.",
    links: [["/tools/revision-timetable-generator/", "Revision timetable generator"], ["/guides/how-to-revise-in-two-weeks/", "How to revise in two weeks"], ["/glossary/spaced-repetition/", "Spaced repetition"]],
  },
  "forgetting-curve": {
    steps: ["Review new material within a day, before most of the drop.", "Test yourself rather than reread, so you see what has actually faded.", "Let the gaps grow as the memory gets stronger."],
    mistakes: ["Taking the exact numbers as a law: how fast you forget depends on the material and how well you learned it.", "Thinking forgetting means failure. Retrieving something you'd half forgotten strengthens it."],
    research: "Hermann Ebbinghaus published the curve in 1885, from years of testing himself on nonsense syllables. Murre and Dros (2015, PLOS ONE) repeated his experiment and found a very similar curve.",
    links: [["/tools/spaced-repetition-schedule/", "Spaced repetition schedule generator"], ["/guides/study-myths/", "Study myths"], ["/glossary/spacing-effect/", "The spacing effect"]],
  },
  "leitner-system": {
    steps: ["Number five boxes. Every new card starts in box 1.", "Review box 1 every day, box 2 every few days and higher boxes less often.", "A card you get right moves up one box; a card you miss goes back to box 1."],
    mistakes: ["Moving a card up when you only half knew it. Be strict.", "Making cards too big to answer in a few seconds: split them."],
    research: "Sebastian Leitner described it in his 1972 book So lernt man lernen (How to learn). It's a hand-run version of spaced repetition: no research shows the exact box timings are best, but the principle, more practice for what you don't know, is well supported.",
    links: [["/guides/how-to-make-good-flashcards/", "How to make good flashcards"], ["/templates/active-recall-tracker/", "Active recall tracker template"], ["/glossary/spaced-repetition/", "Spaced repetition"]],
  },
  "feynman-technique": {
    steps: ["Pick one idea and explain it in plain words, out loud or on paper, as if to a beginner.", "Wherever you stall or fall back on jargon, go back to the notes.", "Explain it again, shorter, and test it with a real exam question."],
    mistakes: ["Explaining to yourself in your head, where gaps are easy to skip.", "Stopping at a fluent explanation without checking it against the source."],
    research: "The method is named after Richard Feynman rather than tested under that name. The closest research is on self-explanation: Chi and colleagues (1994, Cognitive Science) found students who explained a text to themselves understood it better. Dunlosky and colleagues (2013) rated self-explanation as of moderate utility.",
    links: [["/guides/definitions-vs-explanations/", "Definitions vs explanations"], ["/guides/long-answer-questions/", "Long-answer questions"], ["/glossary/elaborative-interrogation/", "Elaborative interrogation"]],
  },
  "interleaving": {
    steps: ["Once you've learned a few related topics, mix their questions in one session.", "Before solving each, decide which method it needs.", "Keep some blocked practice for brand-new methods, then interleave."],
    mistakes: ["Interleaving before you've learned any of the methods.", "Mixing unrelated subjects: the benefit comes from telling similar problem types apart."],
    research: "Rohrer and Taylor (2007) had students practise maths problems either blocked by type or mixed. The mixed group did worse during practice but much better on a test a week later. Kornell and Bjork (2008) found the same for learning painters' styles, and most students still believed blocking had helped more.",
    links: [["/guides/study-methods/", "Study methods that work"], ["/tools/topic-prioritiser/", "Topic prioritiser"], ["/glossary/desirable-difficulties/", "Desirable difficulties"]],
  },
  "pomodoro-technique": {
    steps: ["Choose one task and set a timer for 25 minutes.", "Work on only that task until it rings, then take 5 minutes away from the screen.", "After four blocks, take a longer break of 15 to 30 minutes."],
    mistakes: ["Stopping in the middle of a flowing problem just because the timer rang.", "Spending the breaks on a phone, which keeps your attention on screens."],
    research: "Francesco Cirillo developed it in the late 1980s, and there is little direct research on the 25-minute rule itself. What's better supported is the general idea of planned breaks: Ariga and Lleras (2011, Cognition) found brief breaks from a long task helped people stay focused on it.",
    links: [["/tools/study-timer/", "Study timer"], ["/tools/focus-room/", "Focus room"], ["/tools/study-hours-calculator/", "Study hours calculator"]],
  },
  "cornell-notes": {
    steps: ["During the lesson, write notes in the wide right-hand column.", "Afterwards, write a question or keyword for each section in the narrow left column.", "Sum up the page in two or three lines at the bottom, then cover the notes and answer the cues."],
    mistakes: ["Filling in the cue column as more notes instead of questions.", "Never covering the notes, which turns a self-test back into rereading."],
    research: "Walter Pauk described the layout in How to Study in College (first published 1962). Studies comparing it with other note formats are few and mixed. Most of its value comes from the cue column used as retrieval practice.",
    links: [["/templates/cornell-notes/", "Free Cornell notes template"], ["/guides/active-recall/", "The complete guide to active recall"], ["/glossary/retrieval-practice/", "Retrieval practice"]],
  },
  "dual-coding": {
    steps: ["For each idea, draw a diagram, timeline or flow chart beside the words.", "Explain the picture in words, and redraw it from memory later.", "Use visuals that show structure: steps, parts, causes, comparisons."],
    mistakes: ["Decorating notes with pictures that don't show anything.", "Copying a diagram without being able to explain it."],
    research: "Allan Paivio set out dual-coding theory in Imagery and Verbal Processes (1971): words and images are stored in partly separate ways, so having both helps recall. Richard Mayer's research on multimedia learning found people learn more from words with relevant pictures than from words alone.",
    links: [["/guides/goodnotes-notion-pdf-to-mind-map/", "Turn notes into a mind map"], ["/guides/graph-reading/", "Reading graphs in exams"], ["/glossary/cornell-notes/", "Cornell notes"]],
  },
  "fsrs": {
    steps: ["Answer each card, then rate how well you recalled it.", "FSRS estimates how likely you are to remember it on any day.", "It schedules the next review for when that chance falls to your target, usually 90%."],
    mistakes: ["Rating generously: an honest rating gives better gaps.", "Setting the target near 100%, which multiplies your reviews for little gain."],
    research: "FSRS is developed in the open by the open-spaced-repetition project, led by Jarrett Ye. Its model comes from his research with colleagues on spaced repetition scheduling (Ye, Su and Cao, KDD 2022), and Anki added it as an option in version 23.10 in 2023.",
    links: [["/tools/spaced-repetition-schedule/", "Spaced repetition schedule generator"], ["/guides/free-alternatives-to-paid-study-apps/", "Free alternatives to paid study apps"], ["/glossary/forgetting-curve/", "The forgetting curve"]],
  },
  "elaborative-interrogation": {
    steps: ["For each fact, ask why it's true, or how it works.", "Answer from what you already know, then check the notes.", "Link the answer to something you learned earlier in the course."],
    mistakes: ["Accepting a vague answer: if you can't say why, that's a gap to look up.", "Using it on a topic you know nothing about yet. Learn the basics first."],
    research: "Pressley and colleagues (1987) found that asking why a fact was true helped people remember it. Dunlosky and colleagues (2013) rated elaborative interrogation of moderate utility: well supported for facts, less tested on longer, complex material.",
    links: [["/guides/definitions-vs-explanations/", "Definitions vs explanations"], ["/guides/command-words/", "Exam command words"], ["/glossary/feynman-technique/", "The Feynman technique"]],
  },
  "desirable-difficulties": {
    steps: ["Test yourself instead of rereading.", "Space your sessions, and mix topics once you know the basics.", "Expect it to feel slower, and judge it by a test a week later, not by how it feels now."],
    mistakes: ["Making everything hard: difficulty helps only when you can still succeed with effort.", "Dropping a method because it feels worse in the moment."],
    research: "Robert Bjork introduced the term in 1994. With Elizabeth Bjork (2011) he described why it matters: performance during study is a poor guide to long-term learning, so conditions that slow you down now, such as testing, spacing and interleaving, often leave you knowing more later.",
    links: [["/guides/study-myths/", "Study myths"], ["/guides/active-recall-vs-rereading/", "Active recall vs rereading"], ["/glossary/interleaving/", "Interleaving"]],
  },
  "metacognition": {
    steps: ["Before revising a topic, rate how well you think you know it.", "Test yourself, and compare the score with your rating.", "Spend the next session on the topics where the gap was largest."],
    mistakes: ["Judging what you know by how familiar the notes look.", "Keeping no record, so you can't see which topics keep catching you out."],
    research: "John Flavell defined metacognition in 1979 (American Psychologist) as knowing about and monitoring your own thinking. Students' judgements are often off: in Kornell and Bjork's 2008 study, most believed blocked study had worked better even when their own test scores showed interleaving had.",
    links: [["/tools/mistake-log/", "Mistake log"], ["/tools/topic-prioritiser/", "Topic prioritiser"], ["/glossary/retrieval-practice/", "Retrieval practice"]],
  },
};

// "Try it on a topic": each technique on three real topic pages, at the part of the page where you'd use it (the
// 60-second drill, the flashcards, the quiz, the mind map, the key terms, the confidence check), spread across
// subjects so the glossary sends readers into the course pages. tests/seo.test.mjs checks each page is indexable,
// has the anchor, and is still called this.
export const TRY_AT = { drill: "60-second recall drill", cards: "flashcards", quiz: "quick quiz", map: "mind map", "key-terms": "key terms", "check-in": "confidence check" };
export const GLOSSARY_TOPICS = {
  "active-recall": ["drill", [["biology/u02", "Cell Biology"], ["chemistry/u04", "Chemical Bonding and Molecular Structure"], ["history/u11", "The Cold War"]]],
  "retrieval-practice": ["quiz", [["biology/u04", "Genetics and Molecular Biology"], ["physics/u04", "Classical Mechanics"], ["psychology/u03", "Cognitive Psychology"]]],
  "spaced-repetition": ["cards", [["chemistry/u03", "Periodic Table and Periodicity"], ["maths/u03", "Algebra"], ["biology/u10", "Immunology"]]],
  "spacing-effect": ["cards", [["physics/u16", "Electric Circuits"], ["sociology/u10", "Crime and Deviance"], ["chemistry/u13", "Organic Reaction Mechanisms"]]],
  "forgetting-curve": ["cards", [["psychology/u03", "Cognitive Psychology"], ["history/u03", "Tudor England"], ["maths/u06", "Trigonometry"]]],
  fsrs: ["cards", [["computing/u02", "Python Programming Fundamentals"], ["biology/u07", "Human Anatomy and Physiology"], ["maths/u12", "Probability"]]],
  "leitner-system": ["cards", [["computing/u06", "Data Representation"], ["chemistry/u02", "Atomic Structure and Quantum Chemistry"], ["sociology/u09", "Education"]]],
  interleaving: ["quiz", [["maths/u07", "Calculus"], ["chemistry/u06", "Chemical Energetics and Thermodynamics"], ["physics/u10", "Waves and Wave Motion"]]],
  "desirable-difficulties": ["quiz", [["computing/u04", "Algorithms"], ["chemistry/u08", "Chemical Equilibrium"], ["biology/u06", "Evolution and Natural Selection"]]],
  "elaborative-interrogation": ["key-terms", [["biology/u11", "Ecology and Environmental Biology"], ["psychology/u06", "Social Psychology"], ["history/u07", "The First World War"]]],
  "feynman-technique": ["key-terms", [["physics/u20", "Quantum Mechanics"], ["chemistry/u09", "Acids, Bases and Aqueous Chemistry"], ["computing/u09", "Networks and the Internet"]]],
  "dual-coding": ["map", [["biology/u05", "Cell Division and Development"], ["computing/u07", "Computer Architecture"], ["physics/u17", "Magnetism and Electromagnetism"]]],
  "cornell-notes": ["key-terms", [["sociology/u08", "Family and Relationships"], ["psychology/u10", "Research Methods"], ["history/u10", "The Second World War"]]],
  metacognition: ["check-in", [["maths/u13", "Statistics"], ["psychology/u04", "Learning and Behaviour"], ["chemistry/u10", "Redox and Electrochemistry"]]],
  "pomodoro-technique": ["drill", [["biology/u08", "Plant Biology"], ["computing/u10", "Databases and SQL"], ["maths/u05", "Geometry"]]],
};
