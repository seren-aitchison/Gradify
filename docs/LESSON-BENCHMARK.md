# How leading learning sites build lessons, and what Gradify took from them

Research of 1 December 2026, by web search (the research environment couldn't open the sites' pages, so this rests on
their help centres, engineering blogs, published research and third-party reviews, as cited). Company claims are
labelled as such. What Gradify does with each finding is in the last column.

| Site | What they do | Gradify |
|---|---|---|
| **Sparx Maths** | Homework brings back topics from about 3 and 10 weeks earlier; "bookwork checks" ask for a past answer | **Warm-up** at the start of a lesson: due questions from earlier lessons, from the spaced-review queue |
| **Oak National Academy** | Starter quiz on prior knowledge; learning cycles (explain, check, practise, feedback); exit quiz on key points, keywords and misconceptions | The step flow already is this cycle. Prior knowledge is now the **topic check** once per unit, plus the warm-up |
| **Duolingo** | Spaced repetition (half-life regression); **mistakes reviewed at the end of the lesson**, deliberately delayed; Birdbrain lets learners skip what they know | **Try these again** on the last step; the topic check skips what's known |
| **ALEKS** | Knowledge space theory: places the learner by which topics they can do, respecting prerequisites; periodic knowledge checks | The **topic check**'s frontier model |
| **IXL** | SmartScore: not percent-correct; a "challenge zone" near mastery where wrong answers cost more | Mastery already separates evidence from confidence (`kit/learning/spec-mastery.js`) |
| **Khan Academy** | Mastery levels per skill; unit tests move several levels at once; Khanmigo asks guiding questions instead of giving answers | Final check completes a lesson; the tutor's "another way" and misconception diagnosis |
| **Carnegie Learning MATHia** | Each step of a problem mapped to a skill, hints per step, Bayesian knowledge tracing | BKT in `kit/learning/bkt.js`; worked examples revealed a step at a time |
| **Mathspace** | Marks every intermediate step, not just the answer | Worked examples' steps are checkable one at a time; maths step rules (`kit/interactive/steprules.js`) |
| **Brilliant** | Small steps, simplest case first, interactive problems with feedback while working, review sets mixing earlier lessons | One idea per step; the template's `HOOK:` (predict first) |
| **Seneca** | Short blocks with auto-marked recall questions between them; smart re-assignment of weak sections; **text to speech**; dark mode for dyslexia | Checks inside every block; **Listen** in every step; dark mode |
| **Save My Exams** | Notes by exam board with examiner tips, worked examples and diagrams; topic question banks with mark schemes | The template's `DEEP: Exam detail`, `X:` and the `SA3` with marking points |
| **Quizlet** | Learn mode reorders cards by answer history and time since; written answers graded for meaning | Flashcards on spaced repetition (FSRS) |
| **Up Learn** | Says it builds in retrieval practice, elaborative encoding and interleaving; full-specification courses | Warm-up (retrieval), template practice questions that link blocks (interleaving) |
| **Educake, Cognito, Dr Frost, Isaac Physics** | Large topic question banks by board; adaptive target tests; video explainers | Target tests and weak-topic practice already exist |

## The evidence behind the choices

- **Daily review and checking for understanding** (Rosenshine's Principles of Instruction, 2012: principles 1, 6 and
  10): a short review of earlier learning at the start, checks at every point, and repeated review over time.
- **Worked examples, then problems**: worked examples help novices most and stop helping as expertise grows (the
  expertise reversal effect), so the template pairs each worked example with a problem using the same method, and the
  topic check lets a known lesson skip to its final check.
- **Delayed correction**: re-trying a missed question after a short gap (Duolingo's end-of-lesson review) adds a
  spacing effect to the correction.

## Sources

- Sparx: [Understanding bookwork checks](https://support.sparxmaths.com/en/articles/342329-understanding-bookwork-checks), [Key concepts of a Sparx Maths homework](https://support.sparxmaths.com/en/articles/342349-key-concepts-of-a-sparx-maths-homework)
- Oak: [How are the lessons taught](https://support.thenational.academy/how-are-the-lessons-taught), [Using quizzes](https://www.thenational.academy/blog/how-to-use-quizzes-to-enhance-your-pupils-learning), [Curriculum API quiz questions](https://open-api.thenational.academy/docs/api-endpoints/quiz-questions)
- Duolingo: [Introducing Birdbrain](https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain), [Spaced repetition for learning](https://blog.duolingo.com/spaced-repetition-for-learning), [IEEE Spectrum](https://spectrum.ieee.org/duolingo), [Half-life regression revisited (PMLR)](https://proceedings.mlr.press/v339/ilidio26a.html)
- ALEKS: [What is the ALEKS Pie](https://www.mheducation.com/support/aleks-support-center/knowledge/what-is-the-aleks-pie.html)
- IXL: [SmartScore guide](https://www.ixl.com/materials/SmartScore_Guide.pdf), [IXL blog](https://blog.ixl.com/2020/11/11/ixl-smartscore-the-key-to-mastery-based-learning/)
- Khan Academy: [Help Centre](https://support.khanacademy.org/hc/en-us/articles/115002552631), [How we built AI tutoring tools](https://blog.khanacademy.org/how-we-built-ai-tutoring-tools)
- MATHia: [DataShop documentation](https://www.stat.cmu.edu/~brian/nynke/726-2021/project%20HCI%20Prereqs%20(Elaine,%20Smeet%20&%20Zhou)/2021-03-09/Carnegie%20Learning%20MATHia%202019-2020%20DataShop%20Documentation.pdf); Mathspace: [Test mode](https://help.mathspace.co/test-mode)
- Brilliant: [How Brilliant teaches maths](https://brilliant.org/resources/choosing-brilliant/how-brilliant-teaches-math/), [Hand-crafted, machine-made](https://blog.brilliant.org/hand-crafted-machine-made/)
- Seneca: [Text to speech](https://help.senecalearning.com/en/articles/13531399-text-to-speech-on-seneca), [Dyslexia](https://help.senecalearning.com/en/articles/2506738-do-you-have-a-specific-account-for-students-with-dyslexia)
- Save My Exams: [For students](https://www.savemyexams.com/learning-hub/sme-articles/save-my-exams-for-students/); Quizlet: [Learn](https://help.quizlet.com/hc/articles/360030990531), [Memory model](https://medium.com/tech-quizlet/improving-learn-ing-quizlets-new-memory-model-3c2271e5eaf4)
- Up Learn: [FAQ](https://uplearn.co.uk/faq); Educake: [Science](https://www.educake.co.uk/science); Cognito: [New GCSE science courses](https://cognito.org/blog/new-gcse-science-courses); Dr Frost: [Students](https://www.drfrost.org/students)
- Rosenshine: [St Mary's summary](https://www.stmarys.ac.uk/partnerships/docs/research-and-literature-summaries/rl-summary-rosenshines-principles-of-instruction.pdf), [Chartered College](https://my.chartered.college/early-career-hub/applying-rosenshine-to-the-secondary-classroom/)
- Worked examples: [Expertise reversal and worked examples (2006)](https://faculty.engineering.asu.edu/mre/wp-content/uploads/sites/31/2020/02/Exp_Rev_LI06.pdf), [Salden et al. 2010](https://link.springer.com/doi/10.1007/s11251-009-9107-8)
