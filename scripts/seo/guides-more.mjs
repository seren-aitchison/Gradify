// What the most-linked guides were missing (December 2026): a worked example, a self-check and the research named in
// the text. Added to the guides in scripts/seo/guides.mjs and guides2.mjs at render time, after their own sections.
// Research claims say only what the cited study found. Exam-board definitions are quoted from the boards' own documents.
//   slug: { updated, sections: [{ h, html, test?: [question, answer] }] }
const AQA_CW = "https://www.aqa.org.uk/files/9865100f-6b2e-4569-876c-0f065d507671/5b5f440d0cad26cab859b09df2658c9be19ee163.pdf";
const PEARSON_CW = "https://qualifications.pearson.com/content/dam/pdf/A%20Level/biology-a/2015/specification-and-sample-assessment-materials/9781446930885-gce2015-a-bioa-spec.pdf";
const OCR_CW = "https://www.ocr.org.uk/Images/234594-specification-accredited-gcse-gateway-science-suite-biology-a-j247.pdf";
const D = "2026-12-14";
// The University of Manchester, Undergraduate Degree Regulations for students registered from September 2018 onwards,
// version 2.8 (October 2022), read on 14 December 2026. Paragraph numbers are the document's own.
const MAN_UG = "https://documents.manchester.ac.uk/display.aspx?DocID=13147";

export const GUIDE_MORE = {
  "active-recall": { updated: D, sections: [
    { h: "How strong is the evidence?", html: `<p>The testing effect has been studied for more than a century, so the conclusion doesn't rest on one experiment. Rowland's 2014 meta-analysis in <i>Psychological Bulletin</i> pooled the published studies and found that practice tests beat restudying, with the biggest benefit when the practice asked people to recall an answer rather than recognise it. Adesope, Trevisan and Sundararajan's 2017 review in <i>Review of Educational Research</i> found the same advantage in real classrooms, not only laboratories, from school pupils to university students.</p><p>Two limits are worth knowing. The benefit shows up days later, not minutes later, and it depends on checking your answers: practising a wrong answer can strengthen it.</p>`,
      test: ["You've just re-read a chapter and feel you know it. What's the quickest honest check?", "Close the book and write everything you can on a blank page, then check it against the chapter. The gaps are what you don't yet know, however familiar the page felt."] },
  ] },
  "active-recall-schedule-before-finals": { updated: D, sections: [
    { h: "A worked example: one topic across six weeks", html: `<div class="scroll"><table><thead><tr><th>When</th><th>What you do</th></tr></thead><tbody>${[
      ["Week 6, Monday", "Learn membrane transport from the lecture notes and make 20 flashcards."],
      ["Week 6, Tuesday", "First recall: a blank page, then the cards. You miss 6 of the 20."],
      ["Week 6, Friday", "Second recall: the 6 you missed, plus a fresh blank page. You miss 2."],
      ["Week 5, Friday", "Third recall: all 20 cards."],
      ["Week 3, Friday", "Fourth recall: all the cards, then two exam questions on the topic."],
      ["Week 2", "A past paper includes a transport question; any mark you drop becomes a new card."],
      ["Final week", "Only the cards you're still getting wrong."],
    ].map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("")}</tbody></table></div><p>That's six recalls on separate days, each gap longer than the one before, with the last fortnight spent on the exam's own questions. Every topic in your course runs on the same pattern, staggered by the day you first learn it.</p>` },
    { h: "Why the gaps grow: the research", html: `<p>In a 2008 study in <i>Psychological Science</i>, Cepeda and colleagues taught more than a thousand people a set of facts, varied the gap between two study sessions, and tested them at delays of up to a year. The best gap depended on how long the memory had to last: for a test a week later it was about a day, and for a test a year later it was weeks. Short gaps suit a near exam; longer gaps suit material you need for months. With six weeks to go, that points to gaps of a day or two at first, growing to a week or two, as in the example above.</p>`,
      test: ["Your exam is in ten days and you learned a topic today. Should your next recall be tomorrow or in nine days?", "Tomorrow, then a few days later, then once more before the exam. One review after nine days leaves no time to fix what you've forgotten, and a near exam suits short gaps."] },
  ] },
  "command-words": { updated: D, sections: [
    { h: "What the exam boards say explain and evaluate mean", html: `<div class="scroll"><table><thead><tr><th>Board</th><th>Explain</th><th>Evaluate</th></tr></thead><tbody>
      <tr><th scope="row"><a href="${AQA_CW}" rel="noopener">AQA</a><br><small>GCSE sciences</small></th><td>"Students should make something clear, or state the reasons for something happening."</td><td>"Students should use the information supplied, as well as their knowledge and understanding, to consider evidence for and against when making a judgement."</td></tr>
      <tr><th scope="row"><a href="${PEARSON_CW}" rel="noopener">Pearson Edexcel</a><br><small>A level Biology A</small></th><td>"An explanation requires a justification/exemplification of a point. The answer must contain some element of reasoning/justification, this can include mathematical explanations."</td><td>"Review information then bring it together to form a conclusion, drawing on evidence including strengths, weaknesses, alternative actions, relevant data or information. Come to a supported judgement of a subject's qualities and relation to its context."</td></tr>
      <tr><th scope="row"><a href="${OCR_CW}" rel="noopener">OCR</a><br><small>GCSE Gateway Biology A</small></th><td>"Set out reasons and/or mechanisms to address why and/or how something happens."</td><td>"Make a qualitative judgement taking into account different factors and using available knowledge / experience / evidence."</td></tr>
    </tbody></table></div><p>The wording differs but the demand is the same. Explain wants reasons: why or how. Evaluate wants a judgement, reached by weighing evidence on more than one side. Quoted from each board's own document, read December 2026; other subjects' lists can add words of their own.</p>` },
    { h: "A worked example: one topic, three command words", html: `<p>The topic is antibiotic resistance. Watch how the same knowledge is used differently.</p><ul>
      <li><b>State</b> (1 mark): "Name the process by which a population of bacteria becomes resistant to an antibiotic." <i>Natural selection.</i> One fact; no reasons needed.</li>
      <li><b>Explain</b> (3 marks): "Explain how a population of bacteria becomes resistant to an antibiotic." <i>A random mutation makes one bacterium resistant. When the antibiotic is used, the bacteria without the mutation die but the resistant one survives, so it reproduces and passes the resistance on, and the resistant population grows.</i> Each step is linked to the next by "so" or "but".</li>
      <li><b>Evaluate</b> (6 marks): "Evaluate the routine use of antibiotics in farm animals." For: fewer infections and deaths in the animals, and cheaper food. Against: it selects for resistant bacteria, which can spread to people and make infections harder to treat. <i>Judgement: overall, routine use isn't justified, because the risk to human medicine outweighs the gain; treating only sick animals keeps most of the benefit.</i></li>
    </ul><p>These are the kinds of points a mark scheme credits; your board's own mark schemes show the exact wording it rewards.</p>`,
      test: ["'Explain why the rate of photosynthesis increases as light intensity increases.' Is 'the rate goes up as the light gets brighter' enough?", "No: that describes the pattern. Explain needs the reason: light provides the energy for photosynthesis, so more light means a faster rate, until another factor such as carbon dioxide or temperature limits it."] },
  ] },
  "mcq-traps": { updated: D, sections: [
    { h: "A worked example: four options, three traps", html: `<p><b>Why does the rate of an enzyme-controlled reaction fall above the optimum temperature?</b></p><ol type="A">
      <li>Enzymes are proteins made of amino acids. <i>Trap 1: true, but it doesn't answer the question.</i></li>
      <li>The active site changes shape, so fewer enzyme–substrate complexes form. <i>Correct.</i></li>
      <li>Enzymes are always destroyed by heat. <i>Trap 3: an absolute, and "destroyed" isn't what happens; the enzyme is denatured.</i></li>
      <li>Fewer enzyme–substrate complexes form, which makes the active site change shape. <i>Trap 2: the right words with cause and effect reversed.</i></li>
    </ol><p>Answer it before you read the options, and B is the only one that matches what you'd have written.</p>` },
    { h: "Can practising multiple-choice questions backfire?", html: `<p>A little, if you never check your answers. Roediger and Marsh (2005) found that students who took a multiple-choice test on passages they'd read answered more questions correctly on a later test, but they also sometimes gave a wrong option they had seen as their answer, and more often when the questions had more options. Butler and Roediger (2008) then showed that giving the correct answer straight after the test removed most of that cost. So mark every practice question as soon as you finish, and make a card for each one you got wrong.</p>`,
      test: ["Which trap is the option 'Smoking is caused by lung cancer'?", "Reversed cause and effect: the right words in the wrong order. Smoking causes lung cancer."] },
  ] },
  "graph-reading": { updated: D, sections: [
    { h: "A worked example: calculating a rate from a graph", html: `<p>A graph shows the volume of gas given off (cm³) against time (s). The line is straight between 2 s, where the volume is 6.0 cm³, and 10 s, where it is 22.0 cm³.</p><p><b>Rate = change in y ÷ change in x = (22.0 − 6.0) ÷ (10 − 2) = 16.0 ÷ 8 = 2.0 cm³ s⁻¹</b></p><p>The slips that cost the marks:</p><ul>
      <li><b>Dividing one point's values:</b> 22.0 ÷ 10 = 2.2, which is wrong here because the line doesn't pass through the origin. Always use a change between two points.</li>
      <li><b>Misreading the scale:</b> check what one small square is worth on each axis before reading a value.</li>
      <li><b>A tiny triangle:</b> pick points far apart on the line; reading errors matter less.</li>
      <li><b>No units:</b> the unit is the y unit per x unit, here cm³ s⁻¹.</li>
      <li><b>A curve:</b> draw a tangent at the time asked about and find the gradient of the tangent.</li>
    </ul>`,
      test: ["A straight line passes through (5 s, 10 cm³) and (25 s, 50 cm³). What's the rate?", "(50 − 10) ÷ (25 − 5) = 40 ÷ 20 = 2.0 cm³ s⁻¹."] },
  ] },
  "exam-technique": { updated: D, sections: [
    { h: "A worked example: a time plan for a real paper", html: `<p>AQA A-level Biology Paper 1 (7402/1) is 2 hours for 91 marks (from <a href="/study-plan/biology-alevel/#exams">the June 2027 exams on the Biology study plan</a>). Keep 5 minutes at the end to check, and you have 115 minutes for 91 marks: about 1.3 minutes a mark.</p><ul>
      <li>A 6-mark question: about 8 minutes.</li>
      <li>A 15-mark set of questions: about 19 minutes.</li>
      <li>Halfway through the time (an hour in), you should be past about 47 marks. If the paper starts at 1:30 pm, write "2:30 → 47 marks" in the margin before you begin.</li>
    </ul><p>The same sum works for any paper: subtract your checking time, then divide the minutes left by the total marks.</p>`,
      test: ["Pearson Edexcel A level Chemistry Paper 1 is 1 hour 45 minutes for 90 marks. Keeping 5 minutes to check, about how long should a 6-mark question take?", "100 minutes ÷ 90 marks ≈ 1.1 minutes a mark, so about 7 minutes."] },
  ] },
  "study-methods": { updated: D, sections: [
    { h: "What the research rates highest", html: `<p>In 2013 Dunlosky and colleagues reviewed the evidence on ten common study techniques for <i>Psychological Science in the Public Interest</i> and rated how useful each is:</p><div class="scroll"><table><thead><tr><th>Rating</th><th>Techniques</th></tr></thead><tbody>
      <tr><th scope="row">High</th><td>Practice testing (active recall); distributed practice (spacing)</td></tr>
      <tr><th scope="row">Moderate</th><td>Elaborative interrogation; self-explanation; interleaved practice</td></tr>
      <tr><th scope="row">Low</th><td>Summarising; highlighting and underlining; the keyword mnemonic; imagery for learning text; rereading</td></tr>
    </tbody></table></div><p>Low means the evidence was limited or the benefit narrow, not that these never help. The methods in the table above are mostly ways of doing the two high-rated techniques.</p>` },
    { h: "A worked example: one evening, three methods", html: `<ol>
      <li><b>Pomodoro 1 (25 min):</b> blurt the cardiac cycle on a blank page for 15 minutes, then check it against your notes in another colour.</li>
      <li><b>Break (5 min)</b>, away from your phone.</li>
      <li><b>Pomodoro 2:</b> make flashcards from the parts you wrote in colour, then answer the cards due today.</li>
      <li><b>Pomodoro 3:</b> two past-paper questions on the topic, marked straight away.</li>
    </ol><p>Each method does one job: Pomodoro organises the time, blurting and flashcards are the recall, and the spacing happens when the cards come back on later days.</p>`,
      test: ["A friend highlights and rereads for three hours before each exam. Using the 2013 ratings, what single change would help most?", "Swap the rereading for testing themselves, spread over several days: practice testing and distributed practice were the two techniques rated highly useful."] },
  ] },
  "long-answer-questions": { updated: D, sections: [
    { h: "A worked example: planning a 6-mark answer", html: `<p><b>Explain how blood glucose concentration returns to normal after a meal. (6 marks)</b></p><p><b>The 60-second plan:</b> glucose absorbed → blood glucose rises → pancreas detects it → releases insulin → liver and muscle cells take up glucose → liver stores it as glycogen → concentration falls → negative feedback.</p><p><b>A strong answer:</b> <i>After a meal, glucose is absorbed from the small intestine into the blood, so the blood glucose concentration rises. The pancreas detects the rise and releases insulin into the blood. Insulin causes cells, especially in the liver and muscles, to take up glucose from the blood. In the liver, the glucose is converted to glycogen and stored. As a result the blood glucose concentration falls back towards normal, and as it does, less insulin is released. This is negative feedback.</i></p><p><b>A weaker answer:</b> <i>Insulin is a hormone made by the pancreas. Glucagon raises blood glucose. Diabetes is when you can't control blood sugar.</i> Every sentence is true, but none is linked to the next, glucagon doesn't answer this question, and the key steps are missing: on a typical levels mark scheme it stays in the lowest level.</p>`,
      test: ["Your answer mentions insulin and glycogen but never says what makes the pancreas release insulin. What's missing?", "The first link in the chain: the pancreas detects the rise in blood glucose. Without it the explanation starts halfway through."] },
  ] },

  // ---------- batch 2 ----------
  "active-recall-vs-rereading": { updated: D, sections: [
    { h: "The study behind it", html: `<p>In Roediger and Karpicke's 2006 study in <i>Psychological Science</i>, students read short prose passages and then either read them again or practised writing down everything they could remember. Tested five minutes later, the rereaders did slightly better. Tested two days or a week later, the students who had practised recall remembered more, even though the rereaders had predicted they would do better. In a 2009 survey by Karpicke, Butler and Roediger, rereading was the study strategy students reported most often, and few said they tested themselves.</p>` },
    { h: "A worked example: one page of notes, switched", html: `<p>Notes on the causes of the First World War say: long-term causes were militarism, alliances, imperialism and nationalism (MAIN); the trigger was the assassination of Archduke Franz Ferdinand in Sarajevo on 28 June 1914. Instead of reading that again, turn it into questions:</p><ol>
      <li>Which four long-term causes does MAIN stand for?</li>
      <li>What event triggered the war, and when?</li>
      <li>How did the alliance system turn a regional crisis into a European war?</li>
      <li>Which cause would you argue mattered most, and why?</li>
    </ol><p>The first two check facts; the last two make you use them, which is what an essay asks. Answer all four from memory, then check the notes.</p>`,
      test: ["You read your notes twice and score 9 out of 10 on a quiz straight afterwards. Why might that overstate what you'll remember next week?", "Straight after reading, familiarity props up your score: in the 2006 study rereading even came out ahead at five minutes. Test yourself again in a few days for an honest measure."] },
  ] },
  "blurting-method": { updated: D, sections: [
    { h: "A worked example: blurting the cardiac cycle", html: `<p><b>Written from memory (10 minutes):</b> the atria contract and push blood into the ventricles; the ventricles contract and blood leaves through the arteries; valves stop blood flowing backwards; the heart relaxes and fills again.</p><p><b>Added in another colour after checking the notes:</b></p><ul>
      <li>The atrioventricular valves close when the ventricles contract (the first heart sound).</li>
      <li>The semilunar valves open when pressure in the ventricles rises above pressure in the arteries, and close as it falls (the second sound).</li>
      <li>Diastole: the whole heart relaxes and the atria fill from the veins.</li>
      <li>At 75 beats a minute, one cycle lasts 0.8 seconds.</li>
    </ul><p>The outline was right; the detail an exam asks for (which valves, and why they open and close) was missing. Those four coloured lines become four flashcards, and the topic gets blurted again in three days.</p>` },
    { h: "Is there research on blurting?", html: `<p>Not under that name. Blurting is what researchers call free recall: writing down everything you remember without prompts. It was the practice format in Roediger and Karpicke's 2006 study, where it beat rereading a week later. The checking step matters as much as the writing: Pashler and colleagues (2005) found that being told the correct answer after a mistake greatly improved what people remembered later, while feedback on answers they'd got right made little difference. That's why you add the corrections in colour.</p>`,
      test: ["Your second blurt of a topic has no corrections at all. What should you do with it now?", "Leave it longer, a week or more, before the next blurt, and move on to exam questions on it. Re-blurting it daily would spend time on what you already know."] },
  ] },
  "how-to-revise-in-two-weeks": { updated: D, sections: [
    { h: "A worked example: triaging eight topics", html: `<p>An example for a GCSE Biology paper, after checking three past papers:</p><div class="scroll"><table><thead><tr><th>Topic</th><th>Came up</th><th>How well you know it</th><th>Decision</th></tr></thead><tbody>${[
      ["Genetics", "3 of 3 papers", "Red", "Days 2–3, first"],
      ["Enzymes", "3 of 3", "Amber", "Day 4"],
      ["Homeostasis", "2 of 3", "Amber", "Day 5"],
      ["Ecology", "2 of 3", "Red", "Days 6–7"],
      ["Plant transport", "2 of 3", "Green", "Reviews only"],
      ["Cells", "3 of 3", "Green", "Reviews only"],
      ["Evolution", "1 of 3", "Amber", "Day 8 if on track"],
      ["Immunity", "1 of 3", "Red", "Skip unless time is left"],
    ].map((r) => `<tr>${r.map((x, i) => (i ? `<td>${x}</td>` : `<th scope="row">${x}</th>`)).join("")}</tr>`).join("")}</tbody></table></div><p>The rule: frequent and weak first, frequent and strong as reviews only, rare and weak last. Skipping a topic is a decision you make on day 1, not something that happens to you on day 13.</p>` },
    { h: "What two weeks can and can't do", html: `<p>Spacing still works over a short horizon. In Cepeda and colleagues' 2008 study, for a test a week away the best gap between study sessions was about a day, so even in a fortnight each topic should come back on two or three separate days rather than in one long session. What two weeks can't give you is long-lasting memory: material learned in a rush fades faster after the exam than material spaced over months. If a later exam or module builds on this one, plan to review it again afterwards.</p>`,
      test: ["It's day 9. Two red topics that each came up once in three papers are still untouched. Start them, or do a past paper?", "Do the past paper. Practising the topics that come up most, under exam conditions, is worth more marks than starting rare topics this late."] },
  ] },
  "active-recall-for-science": { updated: D, sections: [
    { h: "A worked example: a calculation as recall", html: `<p><b>Calculate the mass of 0.25 mol of calcium carbonate, CaCO₃.</b></p><ol>
      <li>From memory, write the relationship: moles = mass ÷ M<sub>r</sub>, so mass = moles × M<sub>r</sub>.</li>
      <li>Work out M<sub>r</sub> from the relative atomic masses: 40 + 12 + (3 × 16) = 100.</li>
      <li>Mass = 0.25 × 100 = <b>25 g</b>.</li>
    </ol><p>The recall is step 1: writing the relationship before you look anything up. Then mix in a different type, such as a rate or an energy change, so you practise choosing the method as well as using it.</p>` },
    { h: "Does retrieval work for science, or only for facts?", html: `<p>It works for understanding too. In Karpicke and Blunt's 2011 study in <i>Science</i>, students learned from science texts either by practising retrieval or by making concept maps, a method designed for building understanding. A week later the retrieval group did better, including on questions that asked them to make inferences rather than repeat facts.</p>`,
      test: ["How many moles are in 5.6 g of iron (relative atomic mass 56)?", "Moles = mass ÷ A<sub>r</sub> = 5.6 ÷ 56 = 0.1 mol."] },
  ] },
  "variables-and-controls": { updated: D, sections: [
    { h: "How AQA defines the three variables", html: `<p>From <a href="https://filestore.aqa.org.uk/resources/science/AQA-SCIENCE-GCSE-SUBJECT-VOCAB.PDF" rel="noopener">AQA's GCSE science vocabulary</a>:</p><ul>
      <li><b>Independent variable:</b> "the variable for which values are changed or selected by the investigator."</li>
      <li><b>Dependent variable:</b> "the variable of which the value is measured for each and every change in the independent variable."</li>
      <li><b>Control variable:</b> "one which may, in addition to the independent variable, affect the outcome of the investigation and therefore has to be kept constant or at least monitored."</li>
    </ul><p>The same document defines a fair test as "one in which only the independent variable has been allowed to affect the dependent variable".</p>` },
    { h: "A worked example: planning the photosynthesis practical", html: `<p><b>Investigate the effect of light intensity on the rate of photosynthesis in pondweed.</b></p><ul>
      <li><b>Independent:</b> the distance of the lamp from the pondweed, at 10, 20, 30, 40 and 50 cm. Light intensity falls as the distance increases.</li>
      <li><b>Dependent:</b> the volume of oxygen collected in 5 minutes, or the bubbles counted per minute.</li>
      <li><b>Controls, and how:</b> temperature, by standing the beaker in a water bath and checking it with a thermometer; carbon dioxide, by using the same concentration of sodium hydrogencarbonate solution throughout; the same piece of pondweed; and the same 5 minutes to adjust at each new distance before measuring.</li>
      <li><b>Repeats:</b> three readings at each distance, a mean, and any anomalous reading repeated rather than included.</li>
    </ul>`,
      test: ["The lamp warms the water as you move it closer. Which variable is no longer controlled, and how would you fix it?", "Temperature, a control variable. Put a water bath or a clear tank of water between the lamp and the beaker, or use an LED lamp that gives off little heat, and monitor the temperature with a thermometer."] },
  ] },

  // ---------- December 2026, batch 3 ----------
  "unit-conversion": { updated: D, sections: [
    { h: "A worked example: the ideal gas equation", html: `<p>A question gives 250 cm³ of gas at 25 °C and 101 kPa and asks how many moles. pV = nRT needs SI units, so convert every value before substituting.</p><div class="scroll"><table><thead><tr><th>Quantity</th><th>As given</th><th>In the units pV = nRT needs</th></tr></thead><tbody>${[
      ["Volume", "250 cm³", "250 × 10⁻⁶ m³ = 2.50 × 10⁻⁴ m³ (1 m³ = 1,000,000 cm³)"],
      ["Pressure", "101 kPa", "101,000 Pa"],
      ["Temperature", "25 °C", "25 + 273 = 298 K"],
    ].map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join("")}</tbody></table></div><p>n = pV ÷ RT = (101,000 × 2.50 × 10⁻⁴) ÷ (8.31 × 298) = 25.25 ÷ 2,476 = 0.0102 mol. Sense check: one mole of gas at room conditions fills about 24 dm³, and 0.25 dm³ is about a hundredth of that. Leaving the volume in cm³ would have given 10,200 mol, which fails that check at once.</p>`,
      test: ["50.0 g of water warms by 6.0 °C when 0.0250 mol of acid is neutralised (c = 4.18 J g⁻¹ K⁻¹). What is ΔH in kJ mol⁻¹?", "q = 50.0 × 4.18 × 6.0 = 1,254 J = 1.254 kJ. 1.254 ÷ 0.0250 = 50.2, and the water warmed, so the reaction gave out heat: ΔH = −50.2 kJ mol⁻¹. Joules to kilojoules, and the sign, are where the marks go."] },
    { h: "Doses: the same trap with higher stakes", html: `<p>A prescription is for 250 µg and the tablets are 0.5 mg. Convert to one unit first: 250 µg = 0.25 mg, so the dose is half a tablet. Read 250 µg as 250 mg and you'd give 500 tablets' worth, which is why healthcare courses drill this conversion until it's automatic.</p>` },
  ] },
  "definitions-vs-explanations": { updated: D, sections: [
    { h: "A worked example: one question, two answers", html: `<p><b>Question (3 marks):</b> Explain why a red blood cell placed in pure water bursts.</p><div class="scroll"><table><thead><tr><th>Answer</th><th>Why it scores what it does</th></tr></thead><tbody>
      <tr><th scope="row">"Water moves into the cell by osmosis, so it bursts."</th><td>Likely 1 mark: it names osmosis, but skips why water moves in and why the cell can't stop it.</td></tr>
      <tr><th scope="row">"Pure water has a higher water potential than the cytoplasm, so water moves into the cell by osmosis across the partially permeable membrane. The cell swells, and because an animal cell has no cell wall to resist the pressure, the membrane breaks."</th><td>Each step is linked to the next with "so" or "because": the difference in water potential, osmosis across the membrane, and the missing cell wall.</td></tr>
    </tbody></table></div><p>The second answer contains the definition of osmosis, but it goes on to the consequence and the reason. That's the difference between define and explain.</p>`,
      test: ["Define activation energy, then say how an explanation of why enzymes speed up reactions would go further.", "Definition: the minimum energy needed for a reaction to happen. An explanation adds the chain: the enzyme's active site binds the substrate, which lowers the activation energy, so more molecules have enough energy to react and the rate increases."] },
  ] },
  "organic-mechanisms-revision": { updated: D, sections: [
    { h: "A worked example: HBr adding to propene", html: `<ol><li>The C=C double bond is electron-rich, and the H in H–Br is δ+. Curly arrow: from the π bond to the H.</li><li>At the same time the H–Br bond breaks heterolytically: curly arrow from the bond to the Br, which leaves as Br⁻.</li><li>The H can join either carbon. Joining the end carbon leaves a secondary carbocation (the positive carbon has two alkyl groups pushing electron density towards it), which is more stable than the primary one, so it forms faster.</li><li>Br⁻ uses a lone pair to attack the positive carbon: curly arrow from the lone pair to the C⁺.</li></ol><p>Major product: 2-bromopropane. Every arrow followed from asking "where are the electrons, and what can accept them?", and the major product followed from carbocation stability. That's the electron logic doing the work memorising would otherwise have to.</p>`,
      test: ["Cyanide ions react with ethanal. Which atom does CN⁻ attack, what's the product, and why is it a racemic mixture?", "CN⁻ attacks the δ+ carbon of the C=O, and the oxygen then picks up H⁺ to give 2-hydroxypropanenitrile. The carbonyl group is planar, so CN⁻ attacks from above and below equally, giving equal amounts of the two enantiomers."] },
  ] },
  "open-book-exams": { updated: D, sections: [
    { h: "What the research says about expecting an open book", html: `<p>In a 2011 study in <i>Memory</i>, Agarwal and Roediger told some students to expect an open-book test and others a closed-book one. On a later closed-book test, the students who had expected the open book remembered less than those who had expected a closed one. Expecting your notes to be there can lower how much you learn, so revise for an open-book exam as you would for any other.</p>` },
    { h: "A worked example: one index entry", html: `<div class="scroll"><table><thead><tr><th>Topic</th><th>Formula or definition</th><th>Worked example</th><th>Where</th></tr></thead><tbody>
      <tr><th scope="row">Present value</th><td>PV = FV ÷ (1 + r)ⁿ</td><td>£1,000 in 3 years at 5%: £863.84</td><td>Lecture 4 PDF, p. 12; seminar 2, Q3</td></tr>
    </tbody></table></div><p>One line like this per topic sends you straight to the page in seconds. Build the index while you revise, not the night before, and test it with one timed past paper: any time you spend searching shows you an entry that's missing.</p>`,
      test: ["You have a 3-hour open-book paper with 4 questions. How do you split the time?", "About 40 minutes a question, leaving 20 minutes to read the paper and check. Read all four first and note which index pages each needs, so lookups take seconds rather than minutes."] },
  ] },
  "how-to-make-good-flashcards": { updated: D, sections: [
    { h: "A worked example: from a lecture paragraph to cards", html: `<p><b>Notes:</b> "Glycolysis takes place in the cytoplasm. One glucose is converted into two pyruvate, with a net gain of 2 ATP and 2 reduced NAD."</p><div class="scroll"><table><thead><tr><th>Weak card</th><th>Better cards</th></tr></thead><tbody>
      <tr><td>Q: Glycolysis?<br>A: (the whole paragraph)</td><td>Where in the cell does glycolysis happen? → The cytoplasm.<br>What is one glucose converted into in glycolysis? → Two pyruvate.<br>What is the net ATP gain from glycolysis per glucose? → 2 ATP.<br>Besides ATP, what else does glycolysis produce per glucose? → 2 reduced NAD.</td></tr>
    </tbody></table></div><p>Four small cards take seconds each, and when you miss one you know exactly which fact is shaky. The one big card you'd "sort of" know every time.</p>` },
    { h: "Why one big stack beats several small ones", html: `<p>In a 2009 study in <i>Applied Cognitive Psychology</i>, Kornell had students learn vocabulary with flashcards, either as one large stack (so each card came round less often, with longer gaps) or as several small stacks (each card repeated in quick succession). The large stack produced better recall for most students, yet most of them believed the small stacks had worked better. Quick repetition feels easier, which is why it's easy to mistake for learning.</p>`,
      test: ["You have 60 cards. Is it better to drill 10 at a time until each is perfect, or go through all 60 in one rotation?", "All 60 in one rotation, repeating the ones you miss: each card comes back after a longer gap, which is harder but leads to better recall later."] },
  ] },
  "study-myths": { updated: D, sections: [
    { h: "The research behind myth 3", html: `<p>In 2008, Pashler, McDaniel, Rohrer and Bjork reviewed the evidence for learning styles in <i>Psychological Science in the Public Interest</i>. To support the idea, a study would need to show that people taught in their preferred style learn better, and those taught in a different style learn worse. They found very few studies designed to test that, and the ones that were didn't support it. What does help, for everyone, is matching the method to the material: diagrams for structures, worked problems for calculations.</p>` },
    { h: "A worked example: a revision evening, before and after", html: `<div class="scroll"><table><thead><tr><th>Before</th><th>After</th></tr></thead><tbody>
      <tr><td>Re-read lecture 5 and highlight (1 hour)</td><td>Blank page on lecture 5, then check it against the notes (20 minutes)</td></tr>
      <tr><td>Phone on the desk, checking messages</td><td>Phone in another room; 25-minute timer</td></tr>
      <tr><td>Watch a summary video (30 minutes)</td><td>Turn the gaps from the blank page into flashcards (15 minutes)</td></tr>
      <tr><td>Feel ready</td><td>Two past-paper questions on lecture 5 (25 minutes)</td></tr>
    </tbody></table></div><p>The "after" evening is shorter, and every part of it makes you retrieve something or shows you what you don't know.</p>`,
      test: ["A friend says they're a visual learner, so they only watch videos. What would you suggest?", "Keep the videos if they help with understanding, but follow each one with a blank-page recall or questions. The evidence doesn't support learning styles, and testing yourself helps everyone."] },
  ] },
  "history-source-essays": { updated: D, sections: [
    { h: "A worked example: one source, one paragraph", html: `<p><b>Question:</b> How valuable is this source for understanding British attitudes to the First World War in 1915?<br><b>Source:</b> Savile Lumley's 1915 recruiting poster, in which a child asks her father, "Daddy, what did YOU do in the Great War?"</p><div class="scroll"><table><thead><tr><th>Step</th><th>What you write</th></tr></thead><tbody>${[
      ["Provenance", "Made in 1915 to persuade men to volunteer, before conscription began in 1916: its purpose is persuasion, not description."],
      ["Content", "It plays on guilt and on how a man will be judged after the war; it shows nothing of the fighting itself."],
      ["Context", "Voluntary enlistment was falling by 1915, and the government was turning to stronger persuasion, which explains the pressure in the poster."],
      ["Judgement", "Valuable for what the authorities wanted men to feel and believed would work; limited as evidence of what most people actually felt."],
    ].map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("")}</tbody></table></div><p>Each step answers the question asked, about attitudes in 1915, rather than describing the poster for its own sake. The judgement says what the source is valuable <i>for</i>.</p>`,
      test: ["A diary entry by a soldier, written at the front in 1916 and never meant to be published. Name one strength and one limit for a question about soldiers' morale.", "Strength: private and written at the time, so less reason to disguise feelings than in a letter home or a published account. Limit: one soldier's view, on one day, in one place, so you can't assume it was typical without other evidence."] },
  ] },
  "medicinal-chemistry-labs-survival": { updated: D, sections: [
    { h: "A worked example: the calculations to do before the lab", html: `<p><b>Dilution:</b> you need 100 cm³ of 0.050 mol dm⁻³ solution from a 1.00 mol dm⁻³ stock. c₁V₁ = c₂V₂, so V₁ = (0.050 × 100) ÷ 1.00 = 5.0 cm³ of stock, made up to 100 cm³ in a volumetric flask.</p><p><b>Percentage yield:</b> 2.00 g of salicylic acid (M = 138.12 g mol⁻¹) makes aspirin (M = 180.16 g mol⁻¹) one-to-one. Moles = 2.00 ÷ 138.12 = 0.01448 mol, so the theoretical yield is 0.01448 × 180.16 = 2.61 g. You recover 1.95 g: 1.95 ÷ 2.61 × 100 = 74.7%.</p><p>Both go in your lab book before you start, so in the lab you're checking numbers against a plan, not working them out with gloves on.</p>`,
      test: ["Write the four parts of a flashcard for ACE inhibitors.", "Mechanism: block angiotensin-converting enzyme, so less angiotensin II forms. Uses: hypertension and heart failure. Adverse effects: dry cough, hyperkalaemia, low blood pressure after the first dose, and rarely angioedema. Monitoring: kidney function and potassium."] },
  ] },
  "winter-revision-plan": { updated: D, sections: [
    { h: "A worked example: 30 days to a January exam", html: `<div class="scroll"><table><thead><tr><th>Days</th><th>Type</th><th>What you do</th></tr></thead><tbody>${[
      ["1–4", "Rest", "No revision. Sleep, see people, do something that isn't work."],
      ["5–18", "Light", "20 minutes of due flashcards a day. Christmas Day and Boxing Day off without guilt."],
      ["19–30", "Focus", "Two 50-minute blocks: weakest topic first, then timed past-paper questions. Then flashcards."],
    ].map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join("")}</tbody></table></div><p>That's 12 focus days, about 40% of the break, with the term's material kept alive before them. If you have two exams, split the focus days by date: the nearer exam gets the earlier ones.</p>`,
      test: ["You missed six light days over the holidays. Do you need to start again?", "No. Do the flashcards that are due now, which catch up on what you've forgotten most, and carry on. Missing a few days costs some extra reviews, not the whole plan."] },
  ] },
  "freshers-study-system": { updated: D, sections: [
    { h: "A worked example: the first-week setup", html: `<div class="scroll"><table><thead><tr><th>Module</th><th>Credits</th><th>Assessments</th><th>Weekly review</th></tr></thead><tbody>${[
      ["Cell biology", "20", "Lab report (week 8), exam (January)", "Monday, 4–5 pm"],
      ["Biochemistry", "20", "Problem sheets (fortnightly), exam (January)", "Wednesday, 2–3 pm"],
      ["Study skills", "10", "Essay (week 10)", "Friday, 11–11.30 am"],
    ].map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p>Fill one row per module from the module handbook, put each assessment date in your calendar, and give each module a weekly slot sized roughly by its credits. In each slot, file that week's notes, make flashcards from them, and review the cards that are due.</p>`,
      test: ["It's week 4 and one module's notes are still unfiled. What do you do in this week's slot?", "File and card this week's lecture first, so the backlog stops growing, then work back through the older ones a week or two at a time in the same slot."] },
  ] },
  "question-stems": { updated: D, sections: [
    { h: "A worked example: 'suggest why'", html: `<p><b>Question (2 marks):</b> The rate of photosynthesis stops increasing at high light intensity. Suggest why.</p><ol><li><b>Principle:</b> limiting factors. The rate is limited by whichever factor is in shortest supply.</li><li><b>This context:</b> at high light intensity, light is no longer in short supply; another factor, such as carbon dioxide concentration or temperature, now limits the rate.</li><li><b>Consequence:</b> so increasing the light intensity further doesn't increase the rate.</li></ol><p>The question didn't say which factor, so naming a plausible one and explaining its effect earns the marks.</p>`,
      test: ["In a titration, the first (rough) titre is 1.5 cm³ higher than the others. Account for the anomaly.", "The rough titration is done quickly to find the approximate end point, so it's easy to add too much solution and overshoot the colour change, giving a titre that's too high. That's why it's left out of the mean."] },
  ] },
  "notion-study-template": { updated: D, sections: [
    { h: "A worked example: a countdown for one exam", html: `<p>Your Biochemistry exam is on 15 January 2027. On the <a href="/tools/exam-countdown/">exam countdown</a>, enter the date, a label, 3 hours a day and 1 rest day a week. On 14 December 2026 it shows 32 days to go: 28 study days and 84 hours of revision. The tool's link carries the exam with it:</p><p><code>https://getgradify.com/tools/exam-countdown/?date=2027-01-15&amp;label=Biochemistry</code></p><p>Paste that into Notion's /embed block, or press <b>Embed</b> on the tool for a compact version made for embedding. It counts down by itself each day, so the dashboard never needs updating by hand.</p>`,
      test: ["Your exam moves from 15 to 22 January. What do you change in Notion?", "Only the date in the link (date=2027-01-22), or make a new embed from the countdown. The days and hours are worked out each time the page opens."] },
    { h: "A worked example: one row of the active-recall tracker", html: `<div class="scroll"><table><thead><tr><th>Topic</th><th>Last tested</th><th>Score</th><th>Next review</th></tr></thead><tbody><tr><th scope="row">Enzyme kinetics</th><td>9 Dec</td><td>11 / 20 cards</td><td>10 Dec</td></tr><tr><th scope="row">Enzyme kinetics</th><td>10 Dec</td><td>17 / 20</td><td>13 Dec</td></tr><tr><th scope="row">Enzyme kinetics</th><td>13 Dec</td><td>19 / 20</td><td>20 Dec</td></tr></tbody></table></div><p>A low score brings the next review closer and a high one pushes it further away. If your cards are in Gradify, it keeps this schedule for you; the tracker is then for topics you test on paper.</p>` },
  ] },
  "goodnotes-notion-pdf-to-mind-map": { updated: D, sections: [
    { h: "A worked example: what happens to the file", html: `<ol><li><b>A typed PDF or a Notion export</b> has selectable text. Gradify reads it and makes cards, and each card shows the line of your notes it came from, so you can check it in seconds.</li><li><b>A GoodNotes notebook of handwriting</b>, exported as a PDF, is pictures of pages. On your device, Gradify says so instead of guessing: "This PDF has no text Gradify can read on this device (it's probably scanned or handwritten). Try a PDF with selectable text, or paste your notes in."</li><li><b>Fix:</b> convert the handwriting to text first (Gradify's Handwriting to text tool in the app, or GoodNotes' own conversion), then paste or upload the text.</li></ol><p>Before you start revising, read through any cards marked <i>to check</i>: those are the ones Gradify couldn't match to your notes.</p>`,
      test: ["You export a 40-page notebook and get no cards. What's the likeliest reason?", "The notebook is handwritten, so the PDF has no selectable text. Convert the handwriting to text, then try again with the text."] },
  ] },
  "export-quizlet-sets": { updated: D, sections: [
    { h: "A worked example: getting clean cards from an export", html: `<p>An export with a tab between each term and definition, pasted straight into Gradify, makes gap-fill cards that include the term in the question, such as "Osmosis: the net movement of water… across a _____ permeable membrane". They work, but they're clumsy. Put a colon and a space between term and definition instead (find and replace in any text editor turns every tab into ": "):</p><p><code>Osmosis: the net movement of water molecules from a higher to a lower water potential across a partially permeable membrane<br>Diffusion: the net movement of particles from a higher to a lower concentration</code></p><p>Gradify then asks "What is osmosis?" and "What is diffusion?", and adds a card that asks you to explain the difference between them. Pasting your lecture notes underneath lets each card be checked against them, too.</p>`,
      test: ["Why might an old shared set give you wrong cards, and how do you catch it?", "Shared sets are written by other students and may not match your course or may simply be wrong. Paste your own lecture notes with them: cards that don't match your notes are marked to check."] },
  ] },
  "free-alternatives-to-paid-study-apps": { updated: D, sections: [
    { h: "A worked example: a semester on free plans", html: `<div class="scroll"><table><thead><tr><th>Need</th><th>Free option</th><th>What to know</th></tr></thead><tbody>${[
      ["Cards from lecture notes", "Gradify's Free plan", "5 flashcard sets and 5 mind maps in all (they don't reset). Spend them on the modules with the most to remember, and put several lectures into one set."],
      ["Spaced repetition for everything else", "Anki on desktop, web or Android", "You type or import the cards. Gradify can export a set as a CSV (front, back, topic) from the set's ⋯ menu."],
      ["Planning", "The free planners on this site", "Exam timetable, deadline and cram planners, with no account."],
      ["Focus", "Your phone's focus mode, or the study timer", "Free on every phone."],
    ].map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join("")}</tbody></table></div><p>That's the whole loop of making cards, reviewing them, planning and focusing, at no cost. Pay for something only when a specific limit gets in your way.</p>`,
      test: ["You have 8 modules and Gradify's Free plan gives 5 flashcard sets. How do you make them go further?", "Use one set per module for the modules with the most to memorise, with several lectures in each, and make cards for the rest yourself in a free tool like Anki."] },
  ] },
  "best-study-tools-for-university-students": { updated: D, sections: [
    { h: "A worked example: one note tool and one recall tool, for a week", html: `<div class="scroll"><table><thead><tr><th>When</th><th>Tool</th><th>What you do</th></tr></thead><tbody>${[
      ["After Monday's lecture", "Notion (or folders)", "File the slides and your notes under the module, the same day."],
      ["Monday evening", "Gradify", "Upload the lecture PDF, read the cards marked to check, and fix or delete any that are wrong."],
      ["Tuesday to Sunday", "Gradify", "10 to 20 minutes a day on the cards that are due, on your phone between lectures."],
      ["Friday", "Paper", "One past-paper question on the week's topic, marked against the mark scheme."],
    ].map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join("")}</tbody></table></div><p>Two tools, each with one job. If you already use Anki, keep it as the recall tool: Gradify can export a set as a CSV with front, back and topic columns.</p>`,
      test: ["You use five study apps and still feel behind. What do you cut?", "Keep one place for notes and one tool that tests you; drop the rest. Time spent setting up and switching apps is time not spent recalling."] },
  ] },
  "resits-and-compensation": { updated: D, sections: [
    { h: "One university's rules in full: Manchester", html: `<p>Here's how the <a href="${MAN_UG}" rel="noopener">University of Manchester's undergraduate degree regulations</a> (version 2.8, October 2022) handle it, as an example of the detail to look for in your own. Paragraph numbers are the regulations' own.</p><div class="scroll"><table><thead><tr><th>Question</th><th>Manchester's answer</th></tr></thead><tbody>${[
      ["Can a failed unit be compensated?", "Yes, if its mark is in the compensation zone, for up to 40 credits a level at levels 4 and 5 (usually years 1 and 2). The unit keeps its original mark, which counts in your average (17–19). The Examination Board decides, and a school can make a unit non-compensatable (21)."],
      ["Below the zone?", "You can be reassessed, called a referral, normally in the same academic year, in up to 80 credits a level (22, 27)."],
      ["Is a passed referral capped?", "Yes, at 30, the lowest compensatable mark, unless your first mark was already in the compensation zone, in which case that mark stands (28)."],
      ["Fail the referral?", "Your first mark stands (29). At levels 4 and 5, the board may let you take the whole unit again, in attendance, once, with the mark capped (26, 34): three attempts in all."],
      ["Mitigating circumstances?", "An approved claim gives a deferral: a first sit, uncapped. Your original mark is annulled and the new one counts, higher or lower (25, 31)."],
      ["Final year?", "No reassessment, unless a professional, statutory or regulatory body requires it (30)."],
      ["To progress a year?", "You must pass at least 40 credits at the first attempt at each level (9)."],
    ].map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("")}</tbody></table></div><p>The regulations also say that a faculty's approved variations, set out in programme handbooks, take precedence, for example where a professional body sets the rules. So check your own programme handbook as well.</p>`,
      test: ["At Manchester, you score 22 in a 20-credit second-year unit, then pass the referral with 55. What mark is recorded?", "30. 22 is below the compensation zone, so the referral's pass mark is capped at the lowest compensatable mark, 30 (paragraph 28). It would be 55 only if the resit had been a deferral for approved mitigating circumstances."] },
  ] },
  "exam-resit-recovery": { updated: D, sections: [
    { h: "A worked example: reading your own regulations first", html: `<p>Sam, a second-year undergraduate at the University of Manchester, gets 22 in a 20-credit unit. Before planning anything, Sam reads the <a href="${MAN_UG}" rel="noopener">undergraduate degree regulations</a> (version 2.8):</p><ol><li><b>Can it be compensated?</b> No: compensation needs a mark in the compensation zone, which starts at 30 (paragraphs 17 and 28).</li><li><b>So, a referral:</b> normally in the same academic year (22). A pass will be recorded as 30 (28), so the aim is to pass, and to keep the knowledge for later units.</li><li><b>Was illness a factor?</b> If an exam was affected by mitigating circumstances and the claim is approved, it becomes a deferral: an uncapped first sit (25, 31). That's worth knowing before the claim deadline, not after.</li><li><b>Can Sam still progress?</b> Only if at least 40 credits at this level were passed at the first attempt (9).</li></ol><p>Then the method: the mistake log shows whether the 22 came from content, technique or time, and the plan targets that.</p>`,
      test: ["Why read the regulations before making a revision plan?", "They decide what's at stake: when the resit is, whether the mark is capped, whether a mitigating-circumstances claim would make it an uncapped first sit, and whether you can still progress. That changes what to prioritise and which deadlines matter."] },
  ] },
};
