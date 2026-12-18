"""Nursing u16: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u16")
B.reuse("u16-14", "nurs-ebp-steps", "Five steps of evidence-based practice")
B.reuse("u16-23", "nurs-delegation-checks", "Six checks before you delegate")
B.reuse("u16-24", "nurs-proctor-functions", "Proctor's three functions of supervision")
B.mk("u16-05", "nurs-question-design", "blocks", "Match the study design to the question",
     "The question comes first. Randomising people to a harm would be unethical, so causes and harms are studied by observing cohorts or comparing cases with controls.",
     "Six boxes, each a type of question with the design that answers it: effectiveness, randomised controlled trial; causes and harms, cohort or case-control; prevalence, cross-sectional survey; diagnostic accuracy, cross-sectional comparison with a reference standard; experiences, qualitative study; prognosis, cohort study.",
     ["Effectiveness of an intervention: randomised controlled trial, or a systematic review of trials.", "Causes, risk factors or harms: cohort or case-control studies.", "Prevalence: cross-sectional surveys.",
      "Diagnostic accuracy: cross-sectional studies comparing a test with a reference standard.", "Experiences and meanings: qualitative studies.", "Prognosis: cohort studies."],
     terms=["Effectiveness", "randomised controlled trial", "systematic review", "risk factors", "cohort", "case-control", "Prevalence", "cross-sectional", "Diagnostic accuracy", "reference standard", "qualitative", "Prognosis"],
     cols=3, rows=2, cover=True, rowH=104,
     blocks=[{"label": "Does it work?", "col": 0, "row": 0, "note": "RCT, or systematic review of trials", "colour": "a1"},
             {"label": "What causes or harms?", "col": 1, "row": 0, "note": "cohort or case-control", "colour": "a5"},
             {"label": "How common?", "col": 2, "row": 0, "note": "cross-sectional survey", "colour": "a4"},
             {"label": "How accurate is the test?", "col": 0, "row": 1, "note": "cross-sectional, against a reference standard", "colour": "a4"},
             {"label": "What is it like?", "col": 1, "row": 1, "note": "qualitative study", "colour": "a3"},
             {"label": "What will happen?", "col": 2, "row": 1, "note": "prognosis: cohort study", "colour": "a5"}])

B.mk("u16-16", "nurs-pdsa", "process", "The Model for Improvement: PDSA cycles",
     "Three questions set the aim, the measures and the change ideas; each change is then tested in small, rapid Plan-Do-Study-Act cycles that build learning before scaling up.",
     "A cycle of four steps: plan the test and predict the result; do it on a small scale; study the data against the prediction; act by adopting, adapting or abandoning the change, then plan the next cycle.",
     ["First answer three questions: what are we trying to accomplish, how will we know that a change is an improvement, and what changes can we make?", "Plan a small test of one change, with a prediction.",
      "Do the test on a small scale.", "Study the results against the prediction.", "Act: adopt, adapt or abandon the change, and plan the next cycle."],
     terms=["Model for Improvement", "Plan-Do-Study-Act", "PDSA", "aim", "measures", "change ideas"],
     kind="cycle", loop=True, centre="small, rapid tests", expect=["Plan", "Do", "Study", "Act"],
     steps=[{"label": "Plan", "note": "a small test of one change; predict"}, {"label": "Do", "note": "run it on a small scale"},
            {"label": "Study", "note": "compare the data with the prediction"}, {"label": "Act", "note": "adopt, adapt or abandon"}])

B.mk("u16-16", "nurs-qi-measures", "blocks", "Three kinds of improvement measure",
     "Outcome measures show whether patients are better off, process measures whether the change is actually being done, and balancing measures whether it has caused problems elsewhere.",
     "Three boxes: outcome measures, such as fall rates; process measures, such as the percentage of patients with lying and standing blood pressure; and balancing measures, such as staff time.",
     ["Outcome measures: the result for patients, such as fall rates.", "Process measures: whether the change is being done, such as the percentage of patients with lying and standing blood pressure.", "Balancing measures: unintended consequences elsewhere, such as staff time."],
     terms=["Outcome measures", "Process measures", "Balancing measures", "fall rates", "lying and standing blood pressure", "staff time"],
     shows="Outcome, process and balancing measures",
     cols=3, rows=1, cover=True, rowH=120, expect=["Outcome", "Process", "Balancing"],
     blocks=[{"label": "Outcome", "col": 0, "row": 0, "note": "the result for patients: fall rates", "colour": "good"},
             {"label": "Process", "col": 1, "row": 0, "note": "is it being done? % with lying and standing BP", "colour": "a1"},
             {"label": "Balancing", "col": 2, "row": 0, "note": "unintended effects elsewhere: staff time", "colour": "a3"}])

B.mk("u16-17", "nurs-audit-cycle", "process", "The audit cycle",
     "Audit measures practice against an explicit standard. The loop is only closed by re-audit: without action and re-audit, the effort is wasted.",
     "A cycle of six steps: select a topic, set criteria and standards, collect data, compare with the standard, implement change, and re-audit, which leads back to comparing again.",
     ["Select a topic: important, high-risk, high-volume or a known problem.", "Set criteria and standards from evidence or guidance, such as 100% of patients aged 65 or over having lying and standing blood pressure recorded within 24 hours of admission.",
      "Collect data on current practice.", "Compare performance against the standard.", "Implement change to address gaps.", "Re-audit to check improvement and close the loop."],
     terms=["Select a topic", "criteria and standards", "Collect data", "Compare", "Implement change", "Re-audit", "close the loop"],
     kind="cycle", loop=True, centre="audit", expect=["Select a topic", "Set criteria and standards", "Collect data", "Compare", "Implement change", "Re-audit"],
     steps=[{"label": "Select a topic", "note": "high-risk, high-volume or a known problem"}, {"label": "Set criteria and standards", "note": "from evidence or guidance"},
            {"label": "Collect data", "note": "on current practice"}, {"label": "Compare", "note": "against the standard"},
            {"label": "Implement change", "note": "address the gaps"}, {"label": "Re-audit", "note": "close the loop"}])

B.reuse("u16-07", "nurs-cohort-vs-case-control", "Cohort and case-control designs compared")

B.mk("u16-01", "nurs-pico", "blocks", "PICO: building a focused question",
     "Each element becomes part of the search and decides which studies are relevant. A vague question finds thousands of papers; a PICO question finds the few that answer it.",
     "Four boxes with a worked example. Population: adults with venous leg ulcers. Intervention: four-layer compression. Comparison: short-stretch bandaging. Outcome: healing at 12 weeks.",
     ["Population or problem: adults with venous leg ulcers.", "Intervention: four-layer compression.", "Comparison: short-stretch bandaging.", "Outcome: healing at 12 weeks.", "SPIDER suits qualitative questions."],
     terms=["Population", "Intervention", "Comparison", "Outcome", "venous leg ulcers", "four-layer compression", "short-stretch bandaging", "healing at 12 weeks", "SPIDER"],
     cols=4, rows=1, cover=True, rowH=130, expect=["P: Population", "I: Intervention", "C: Comparison", "O: Outcome"],
     blocks=[{"label": "P: Population", "col": 0, "row": 0, "note": "adults with venous leg ulcers", "colour": "a1"}, {"label": "I: Intervention", "col": 1, "row": 0, "note": "four-layer compression", "colour": "a5"},
             {"label": "C: Comparison", "col": 2, "row": 0, "note": "short-stretch bandaging", "colour": "a4"}, {"label": "O: Outcome", "col": 3, "row": 0, "note": "healing at 12 weeks", "colour": "a3"}])

B.mk("u16-01", "nurs-evidence-hierarchy", "layers", "A hierarchy of evidence for effectiveness",
     "A guide, not a rule: it applies to questions about whether something works, and a well-conducted study lower down can be more trustworthy than a poor one higher up.",
     "A pyramid from top to bottom: systematic reviews and meta-analyses of randomised controlled trials; individual RCTs; cohort studies; case-control studies; case series; expert opinion.",
     ["For questions about effectiveness: systematic reviews and meta-analyses of RCTs at the top, then individual RCTs, cohort studies, case-control studies, case series and expert opinion.",
      "The best design depends on the question: qualitative studies are best for understanding experiences."],
     terms=["systematic reviews", "meta-analyses", "randomised controlled trials", "cohort studies", "case-control studies", "case series", "expert opinion", "effectiveness"],
     shows="A hierarchy of evidence for effectiveness",
     shape="pyramid", count=6, expect=["Systematic reviews of RCTs", "RCTs", "Cohort studies", "Case-control studies", "Case series", "Expert opinion"],
     items=[{"label": "Systematic reviews of RCTs", "detail": "and meta-analyses", "colour": "good"}, {"label": "RCTs", "detail": "individual trials", "colour": "good"},
            {"label": "Cohort studies", "colour": "a1"}, {"label": "Case-control studies", "colour": "a1"}, {"label": "Case series", "colour": "a3"}, {"label": "Expert opinion", "colour": "a3"}])

B.mk("u16-03", "nurs-qual-approaches", "blocks", "Qualitative approaches",
     "Each approach asks a different kind of question about experience, culture or process, and shapes how data are collected and analysed.",
     "Five boxes: phenomenology (lived experience); grounded theory (theory from data); ethnography (cultures, through observation); narrative inquiry (people's stories); descriptive qualitative (describes experience without a specific tradition).",
     ["Phenomenology: lived experience, such as living with chronic pain.", "Grounded theory: develops theory from data, such as how nurses decide to escalate.", "Ethnography: cultures and groups through observation, such as the culture of a ward.",
      "Narrative inquiry: people's stories.", "Descriptive qualitative: describes experiences without a specific philosophical tradition."],
     terms=["Phenomenology", "lived experience", "Grounded theory", "theory from data", "Ethnography", "observation", "Narrative inquiry", "Descriptive qualitative"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Phenomenology", "col": 0, "row": 0, "note": "lived experience: living with chronic pain", "colour": "a1"}, {"label": "Grounded theory", "col": 1, "row": 0, "note": "builds theory from data: how nurses escalate", "colour": "a5"},
             {"label": "Ethnography", "col": 2, "row": 0, "note": "culture, by observation: a ward's culture", "colour": "a4"}, {"label": "Narrative inquiry", "col": 0, "row": 1, "note": "people's stories", "colour": "a3"},
             {"label": "Descriptive qualitative", "col": 1, "row": 1, "note": "describes experience without a specific tradition", "colour": "a2", "cs": 2}])

B.mk("u16-06", "nurs-trial-phases", "process", "Phases of medicine trials",
     "Each phase answers a bigger question in more people. Rare side effects often appear only after licensing, which is why phase IV surveillance and Yellow Card reporting matter.",
     "A chain of four phases: phase I, first in humans, small numbers, safety and dosing; phase II, effectiveness and side effects in people with the condition; phase III, larger trials against standard treatment that support licensing; phase IV, post-marketing surveillance.",
     ["Phase I: first in humans, small numbers, safety and dosing.", "Phase II: effectiveness and side effects in people with the condition.", "Phase III: larger trials comparing with standard treatment; supports licensing.", "Phase IV: post-marketing surveillance of long-term effects and rare side effects."],
     terms=["Phase I", "safety and dosing", "Phase II", "Phase III", "standard treatment", "licensing", "Phase IV", "post-marketing surveillance", "rare side effects"],
     kind="chain", expect=["Phase I", "Phase II", "Phase III", "Phase IV"],
     steps=[{"label": "Phase I", "note": "first in humans; safety and dosing"}, {"label": "Phase II", "note": "effectiveness and side effects"},
            {"label": "Phase III", "note": "larger, vs standard treatment; licensing"}, {"label": "Phase IV", "note": "after licensing: long-term and rare effects"}])

B.mk("u16-08", "nurs-cohort-vs-case-control", "blocks", "Cohort and case-control designs compared",
     "The two designs run in opposite directions. A cohort starts from exposure and waits for outcomes; a case-control study starts from the outcome and looks back for exposures, which makes it efficient for rare diseases.",
     "Two boxes. Cohort: start with people without the outcome, classify by exposure, follow forward to see who develops it (prospective, or retrospective from records); example, the British Doctors Study. Case-control: start with cases who have the outcome and controls who don't, compare past exposures; controls may be matched.",
     ["Cohort: start with people without the outcome, classify them by exposure, and follow them to see who develops it; prospective or retrospective.", "Case-control: identify cases with the outcome and controls without it, and compare their past exposures; controls may be matched on age and sex."],
     terms=["cases", "controls", "exposures", "matched", "confounding"],
     cols=2, rows=1, cover=True, rowH=160, expect=["Cohort: exposure → outcome", "Case-control: outcome → past exposure"],
     blocks=[{"label": "Cohort: exposure → outcome", "col": 0, "row": 0, "note": "people without the outcome, grouped by exposure, followed forward (British Doctors Study)", "colour": "a1"},
             {"label": "Case-control: outcome → past exposure", "col": 1, "row": 0, "note": "cases and matched controls compared for past exposures; good for rare outcomes", "colour": "a5"}])

B.mk("u16-08", "nurs-odds-ratio", "blocks", "Working out an odds ratio",
     "A worked example: 100 cases and 100 controls. The odds of exposure are 60 to 40 among cases and 30 to 70 among controls, so the odds ratio is 1.5 ÷ 0.43 = 3.5: exposure is associated with the outcome.",
     "A table. Cases: 60 exposed, 40 not, odds of exposure 1.5. Controls: 30 exposed, 70 not, odds 0.43. Odds ratio 1.5 divided by 0.43 is 3.5, above 1, suggesting an association.",
     ["Compare the odds of exposure among cases with the odds of exposure among controls.", "Here: cases 60 exposed to 40 not (odds 1.5); controls 30 to 70 (odds 0.43); odds ratio 3.5.",
      "An odds ratio above 1 suggests an association; below 1 a protective association; 1 no association."],
     terms=["odds of exposure", "cases", "controls", "odds ratio above 1", "protective", "no association"],
     shows="A worked odds ratio",
     cols=2, rows=2, cover=True, rowH=92, expect=["Cases: odds 60 ÷ 40 = 1.5", "Controls: odds 30 ÷ 70 = 0.43", "Odds ratio = 1.5 ÷ 0.43 = 3.5"],
     blocks=[{"label": "Cases: odds 60 ÷ 40 = 1.5", "col": 0, "row": 0, "note": "100 with the outcome: 60 exposed, 40 not", "colour": "a3"},
             {"label": "Controls: odds 30 ÷ 70 = 0.43", "col": 1, "row": 0, "note": "100 without it: 30 exposed, 70 not", "colour": "a1"},
             {"label": "Odds ratio = 1.5 ÷ 0.43 = 3.5", "col": 0, "row": 1, "note": "above 1: exposure associated with the outcome (1 = none; below 1 = protective)", "colour": "a5", "cs": 2}])

B.mk("u16-09", "nurs-sr-stages", "process", "Stages of a systematic review",
     "What makes a review systematic is that every stage is planned in advance and reported, so another team could repeat it and the risk of cherry-picking is reduced.",
     "A chain of seven stages: define the question and register a protocol; search comprehensively; screen, usually by two reviewers; extract data; assess risk of bias; synthesise, with meta-analysis where appropriate; rate certainty and conclude.",
     ["Define the question (PICO) and register a protocol, such as on PROSPERO.", "Comprehensive search of multiple databases and grey literature.", "Screening against inclusion criteria, usually by two reviewers independently.", "Data extraction.",
      "Risk of bias assessment.", "Synthesis: narrative and, where appropriate, meta-analysis.", "Rating certainty of evidence and drawing conclusions."],
     terms=["protocol", "PROSPERO", "Comprehensive search", "grey literature", "Screening", "two reviewers", "Data extraction", "Risk of bias", "Synthesis", "meta-analysis", "certainty"],
     kind="chain", expect=["Question and protocol", "Search", "Screen", "Extract", "Risk of bias", "Synthesise", "Rate certainty"],
     steps=[{"label": "Question and protocol", "note": "PICO; register (PROSPERO)"}, {"label": "Search", "note": "many databases and grey literature"}, {"label": "Screen", "note": "two reviewers, independently"},
            {"label": "Extract", "note": "data from each study"}, {"label": "Risk of bias", "note": "e.g. the Cochrane tool"}, {"label": "Synthesise", "note": "narrative; meta-analysis where appropriate"},
            {"label": "Rate certainty", "note": "and draw conclusions"}])

B.mk("u16-10", "nurs-forest-plot", "graph", "Reading a forest plot",
     "Four illustrative trials, each with an odds ratio and 95% confidence interval. Each trial's interval crosses 1, but pooling them (inverse-variance weighting on the log scale) gives 0.81 (0.68 to 0.95): a diamond that doesn't cross the line of no effect.",
     "A forest plot. Study A: odds ratio 0.70, interval 0.45 to 1.10. Study B: 0.80, 0.60 to 1.05. Study C: 0.60, 0.35 to 1.02. Study D: 0.90, 0.70 to 1.15. Each interval crosses the vertical line of no effect at 1. The pooled diamond at the bottom is centred on 0.81 and runs from 0.68 to 0.95, entirely left of 1, favouring the intervention.",
     ["Each study is a point estimate with a horizontal line for its confidence interval.", "The pooled estimate is a diamond: its centre is the combined effect and its width the confidence interval.",
      "The vertical line of no effect is at 1 for ratios.", "If the diamond doesn't cross the line of no effect, the pooled result is statistically significant."],
     terms=["point estimate", "confidence interval", "pooled estimate", "diamond", "line of no effect", "statistically significant"],
     labelHalo=True, range={"x": [0.2, 1.6], "y": [0, 6]}, ticks=[[0.25, 0.5, 0.75, 1, 1.25, 1.5], []], height=[340, 330], xLabelBelow=True,
     axisLabels=["odds ratio (log-pooled); left of 1 favours the intervention", ""],
     marks=[{"x": 1, "to": 6, "label": "line of no effect"}],
     series=[{"points": [[0.45, 5], [1.10, 5]], "colour": "a1", "label": "A 0.70", "labelAt": [1.16, 5]},
             {"points": [[0.60, 4], [1.05, 4]], "colour": "a1", "label": "B 0.80", "labelAt": [1.16, 4]},
             {"points": [[0.35, 3], [1.02, 3]], "colour": "a1", "label": "C 0.60", "labelAt": [1.16, 3]},
             {"points": [[0.70, 2], [1.15, 2]], "colour": "a1", "label": "D 0.90", "labelAt": [1.2, 2]},
             {"points": [[0.684, 0.9], [0.805, 1.2], [0.948, 0.9], [0.805, 0.6], [0.684, 0.9]], "colour": "good", "width": 3, "label": "pooled 0.81 (0.68–0.95)", "labelAt": [1.0, 0.9]}],
     checks=[{"type": "forest", "studies": [[0.70, 0.45, 1.10], [0.80, 0.60, 1.05], [0.60, 0.35, 1.02], [0.90, 0.70, 1.15]], "pooled": [0.805, 0.684, 0.948],
              "name": "the diamond (0.81, 0.68 to 0.95) is the inverse-variance pool of the four studies"},
             {"type": "forest", "studies": [[0.70, 0.45, 1.10]], "pooled": [0.70, 0.45, 1.10], "name": "a single study pools to itself (the check's own sanity test)"}],
     points=[{"x": 0.70, "y": 5, "colour": "a1"}, {"x": 0.80, "y": 4, "colour": "a1"}, {"x": 0.60, "y": 3, "colour": "a1"}, {"x": 0.90, "y": 2, "colour": "a1"}])

B.mk("u16-11", "nurs-appraisal-questions", "process", "Three core questions of critical appraisal",
     "In order: there is no point judging the size of a result that isn't valid, and no point applying a valid, important result to patients it doesn't fit.",
     "A chain of three questions: are the results valid; what are the results; will the results help locally?",
     ["Are the results valid? Appropriate design, bias minimised, participants and outcomes well defined.", "What are the results? How large and precise is the effect; statistically and clinically significant?",
      "Will the results help locally? Similar participants and setting; benefits worth harms and costs; feasible."],
     terms=["Are the results valid?", "What are the results?", "Will the results help locally?", "bias", "precise", "clinically significant"],
     kind="chain", expect=["Valid?", "Results?", "Help locally?"],
     steps=[{"label": "Valid?", "note": "design, bias, definitions"}, {"label": "Results?", "note": "size, precision, clinical significance"}, {"label": "Help locally?", "note": "similar patients; benefits vs harms; feasible"}])

B.mk("u16-18", "nurs-error-types", "blocks", "Types of error and the right response",
     "Blaming people for slips doesn't prevent them; redesigning the system does. Each type of error needs a different response.",
     "Three boxes: slips and lapses, execution failures such as picking up the wrong vial while distracted, answered by system redesign; mistakes, planning failures, answered by training for knowledge gaps; violations, deliberate deviations often from workarounds, answered by understanding why they occur.",
     ["Slips and lapses: execution failures, such as picking up the wrong vial while distracted.", "Mistakes: planning failures (a wrong decision).", "Violations: deliberate deviations from rules, often from workarounds in poorly designed systems.",
      "Responses differ: system redesign for slips, training for knowledge gaps, and understanding why violations occur."],
     terms=["Slips and lapses", "execution failures", "Mistakes", "planning failures", "Violations", "workarounds", "system redesign", "training"],
     cols=3, rows=1, cover=True, rowH=150, expect=["Slips and lapses", "Mistakes", "Violations"],
     blocks=[{"label": "Slips and lapses", "col": 0, "row": 0, "note": "execution failures (wrong vial, distracted) → redesign the system", "colour": "a1"},
             {"label": "Mistakes", "col": 1, "row": 0, "note": "planning failures (wrong decision) → training for knowledge gaps", "colour": "a5"},
             {"label": "Violations", "col": 2, "row": 0, "note": "deliberate deviations, often workarounds → understand why", "colour": "a3"}])

B.mk("u16-19", "nurs-seips", "process", "The SEIPS model",
     "Outcomes come from processes, and processes are shaped by the whole work system. To change outcomes safely, change the system, not just the person at the sharp end.",
     "A chain of three parts: the work system (person, tasks, tools and technology, physical environment, organisation, external environment) shapes processes (care and other work), which produce outcomes for patients, staff and organisations.",
     ["The work system: person, tasks, tools and technology, physical environment, organisation and external environment.", "It shapes processes: care and other work.", "Which produce outcomes for patients, staff and organisations."],
     terms=["SEIPS", "work system", "tasks", "tools and technology", "physical environment", "organisation", "processes", "outcomes"],
     kind="chain", expect=["Work system", "Processes", "Outcomes"],
     steps=[{"label": "Work system", "note": "person, tasks, tools, environment, organisation"}, {"label": "Processes", "note": "care and other work"}, {"label": "Outcomes", "note": "for patients, staff, organisations"}])

B.mk("u16-22", "nurs-tuckman", "process", "Tuckman's stages of team development",
     "Conflict in the storming stage is normal, not a sign of failure. Healthcare teams re-form often as staff rotate, so they pass through these stages repeatedly.",
     "A chain of five stages: forming, storming, norming, performing and adjourning.",
     ["Forming.", "Storming.", "Norming.", "Performing.", "Adjourning (added later).", "Teams change often in healthcare, so they frequently re-form."],
     terms=["Tuckman", "forming", "storming", "norming", "performing", "adjourning", "re-form"],
     kind="chain", expect=["Forming", "Storming", "Norming", "Performing", "Adjourning"],
     steps=[{"label": "Forming", "note": "polite; finding roles"}, {"label": "Storming", "note": "conflict over roles and ways"}, {"label": "Norming", "note": "agreed ways of working"},
            {"label": "Performing", "note": "effective, interdependent"}, {"label": "Adjourning", "note": "the team disbands"}])

B.mk("u16-25", "nurs-lewin-change", "process", "Lewin's three-step model of change",
     "Change fails most often at the ends: without unfreezing, people see no reason to change; without refreezing, they drift back to old ways.",
     "A chain of three steps: unfreeze (create readiness and show why change is needed); change (move to new ways of working); refreeze (embed and stabilise).",
     ["Unfreeze: create readiness, show why change is needed.", "Change: move to new ways of working.", "Refreeze: embed and stabilise.", "Force field analysis: strengthen driving forces or reduce restraining forces."],
     terms=["Lewin", "unfreeze", "change", "refreeze", "force field analysis", "driving", "restraining"],
     kind="chain", expect=["Unfreeze", "Change", "Refreeze"],
     steps=[{"label": "Unfreeze", "note": "create readiness; why change?"}, {"label": "Change", "note": "move to new ways of working"}, {"label": "Refreeze", "note": "embed and stabilise"}])

B.mk("u16-25", "nurs-kotter", "process", "Kotter's eight steps",
     "Kotter's steps expand Lewin's: the first four unfreeze, the next three make the change, and the last refreezes it in the culture.",
     "A chain of eight steps: create urgency; build a guiding coalition; form a vision; communicate it; empower action and remove barriers; generate short-term wins; sustain acceleration; anchor changes in culture.",
     ["Create urgency.", "Build a guiding coalition.", "Form a vision.", "Communicate it.", "Empower action and remove barriers.", "Generate short-term wins.", "Sustain acceleration.", "Anchor changes in culture."],
     terms=["Kotter", "urgency", "guiding coalition", "vision", "communicate", "remove barriers", "short-term wins", "sustain acceleration", "culture"],
     shows="Kotter's eight steps",
     kind="chain", expect=["Create urgency", "Guiding coalition", "Form a vision", "Communicate it", "Empower action", "Short-term wins", "Sustain acceleration", "Anchor in culture"],
     steps=[{"label": "Create urgency"}, {"label": "Guiding coalition"}, {"label": "Form a vision"}, {"label": "Communicate it"}, {"label": "Empower action", "note": "remove barriers"},
            {"label": "Short-term wins"}, {"label": "Sustain acceleration"}, {"label": "Anchor in culture"}])

B.mk("u16-26", "nurs-governance-pillars", "radial", "The pillars of clinical governance",
     "Clinical governance is the framework through which organisations are accountable for improving quality and safeguarding standards. Openness and transparency run through every pillar.",
     "Clinical governance in the centre with five pillars around it: clinical effectiveness, clinical audit, risk management, education and training, and patient and public involvement.",
     ["Clinical effectiveness: evidence-based practice and guidelines.", "Clinical audit: measuring against standards.", "Risk management: identifying and reducing risks, incident reporting and learning.", "Education and training.",
      "Patient and public involvement: experience, feedback and complaints.", "Information and staffing are also commonly included; openness and transparency run through all of them."],
     terms=["Clinical effectiveness", "Clinical audit", "Risk management", "Education and training", "Patient and public involvement", "Openness and transparency"],
     count=6, inward=True, centre={"label": "Clinical governance", "note": "openness throughout"},
     arms=[{"label": "Clinical effectiveness", "note": "evidence, guidelines", "dir": 0}, {"label": "Clinical audit", "note": "against standards", "dir": 72}, {"label": "Risk management", "note": "incidents, learning", "dir": 144},
           {"label": "Education and training", "dir": 216}, {"label": "Patient and public involvement", "dir": 288}])

B.mk("u16-27", "nurs-risk-matrix", "blocks", "The 5×5 risk matrix",
     "Score = likelihood (L1 rare to L5 almost certain) × consequence (C1 negligible to C5 catastrophic), from 1 to 25. The bands shown (1–3 low, 4–6 moderate, 8–12 high, 15–25 extreme) are a common scheme; organisations set their own, and the score decides priority and who manages the risk.",
     "A grid with likelihood (L) from 5, almost certain, at the top to 1, rare, at the bottom, and consequence (C) from 1, negligible, to 5, catastrophic, across. Each cell is the product: the top-right cell is 25, the bottom-left 1. Low scores are green, then moderate, high and extreme in red.",
     ["A common 5×5 matrix scores likelihood (1 rare to 5 almost certain) and consequence (1 negligible to 5 catastrophic).", "Risk score = likelihood × consequence (1 to 25), usually rated low, moderate, high or extreme.", "Scores guide priority and the level at which the risk is managed."],
     terms=["5×5 matrix", "likelihood", "consequence", "rare", "almost certain", "negligible", "catastrophic", "low, moderate, high or extreme"],
     cols=6, rows=6, cover=True, rowH=52, narrowGrid=True, narrowRowH=46,
     blocks=[{'label': 'L × C', 'col': 0, 'row': 0, 'colour': 'a5'}, {'label': 'C1', 'col': 1, 'row': 0, 'colour': 'a5'}, {'label': 'C2', 'col': 2, 'row': 0, 'colour': 'a5'}, {'label': 'C3', 'col': 3, 'row': 0, 'colour': 'a5'}, {'label': 'C4', 'col': 4, 'row': 0, 'colour': 'a5'}, {'label': 'C5', 'col': 5, 'row': 0, 'colour': 'a5'}, {'label': 'L5', 'col': 0, 'row': 1, 'colour': 'a5'}, {'label': '5', 'col': 1, 'row': 1, 'colour': 'a4'}, {'label': '10', 'col': 2, 'row': 1, 'colour': 'a3'}, {'label': '15', 'col': 3, 'row': 1, 'colour': 'bad'}, {'label': '20', 'col': 4, 'row': 1, 'colour': 'bad'}, {'label': '25', 'col': 5, 'row': 1, 'colour': 'bad'}, {'label': 'L4', 'col': 0, 'row': 2, 'colour': 'a5'}, {'label': '4', 'col': 1, 'row': 2, 'colour': 'a4'}, {'label': '8', 'col': 2, 'row': 2, 'colour': 'a3'}, {'label': '12', 'col': 3, 'row': 2, 'colour': 'a3'}, {'label': '16', 'col': 4, 'row': 2, 'colour': 'bad'}, {'label': '20', 'col': 5, 'row': 2, 'colour': 'bad'}, {'label': 'L3', 'col': 0, 'row': 3, 'colour': 'a5'}, {'label': '3', 'col': 1, 'row': 3, 'colour': 'good'}, {'label': '6', 'col': 2, 'row': 3, 'colour': 'a4'}, {'label': '9', 'col': 3, 'row': 3, 'colour': 'a3'}, {'label': '12', 'col': 4, 'row': 3, 'colour': 'a3'}, {'label': '15', 'col': 5, 'row': 3, 'colour': 'bad'}, {'label': 'L2', 'col': 0, 'row': 4, 'colour': 'a5'}, {'label': '2', 'col': 1, 'row': 4, 'colour': 'good'}, {'label': '4', 'col': 2, 'row': 4, 'colour': 'a4'}, {'label': '6', 'col': 3, 'row': 4, 'colour': 'a4'}, {'label': '8', 'col': 4, 'row': 4, 'colour': 'a3'}, {'label': '10', 'col': 5, 'row': 4, 'colour': 'a3'}, {'label': 'L1', 'col': 0, 'row': 5, 'colour': 'a5'}, {'label': '1', 'col': 1, 'row': 5, 'colour': 'good'}, {'label': '2', 'col': 2, 'row': 5, 'colour': 'good'}, {'label': '3', 'col': 3, 'row': 5, 'colour': 'good'}, {'label': '4', 'col': 4, 'row': 5, 'colour': 'a4'}, {'label': '5', 'col': 5, 'row': 5, 'colour': 'a4'}])

B.mk("u16-02", "nurs-validity-reliability", "blocks", "Reliability and validity",
     "A measure can be reliable without being valid: a scale that always reads 2 kg heavy is consistent but wrong.",
     "Four boxes: reliability (consistent results under the same conditions); validity (measures what it claims to); internal validity (results due to the intervention, not bias or confounding); external validity (findings apply to other people and settings).",
     ["Reliability: consistency of a measure.", "Validity: measures what it claims to.", "Internal validity: results due to the intervention rather than bias or confounding.", "External validity: generalisability."],
     terms=["Reliability", "Validity", "Internal validity", "External validity", "generalisability"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Reliability", "col": 0, "row": 0, "note": "same result under the same conditions", "colour": "a1"},
             {"label": "Validity", "col": 1, "row": 0, "note": "measures what it claims to", "colour": "a3"},
             {"label": "Internal validity", "col": 0, "row": 1, "note": "due to the intervention, not bias or confounding", "colour": "a5"},
             {"label": "External validity", "col": 1, "row": 1, "note": "applies to other people and settings", "colour": "a4"}])

B.mk("u16-02", "nurs-significance", "blocks", "Statistical and clinical significance",
     "A tiny difference can be statistically significant in a large study. Ask how big the effect is and whether it matters to patients.",
     "Four boxes: p-value (below 0.05 is conventionally significant, but says nothing about size); confidence interval (excludes no effect, such as a relative risk of 1, and its width shows precision); effect size, absolute risk reduction and number needed to treat (how large); clinical significance (does it matter to patients?). Beneath: type I error is a false positive, type II error a false negative.",
     ["p below 0.05 is conventionally statistically significant.", "Confidence interval: excludes no effect; width shows precision.", "Effect size, absolute risk reduction, number needed to treat.", "Clinical significance.", "Type I error: false positive. Type II error: false negative."],
     terms=["p-value", "0.05", "Confidence interval", "Effect size", "number needed to treat", "Clinical significance", "Type I error", "Type II error"],
     cols=4, rows=2, cover=True, rowH=96,
     blocks=[{"label": "p < 0.05", "col": 0, "row": 0, "note": "significant, but not how big", "colour": "a1"},
             {"label": "95% CI", "col": 1, "row": 0, "note": "excludes 1? width = precision", "colour": "a3"},
             {"label": "Effect size", "col": 2, "row": 0, "note": "ARR, NNT: how large", "colour": "a5"},
             {"label": "Clinical significance", "col": 3, "row": 0, "note": "does it matter to patients?", "colour": "good"},
             {"label": "Type I: false positive", "col": 0, "row": 1, "cs": 2, "note": "an effect that isn't there", "colour": "bad"},
             {"label": "Type II: false negative", "col": 2, "row": 1, "cs": 2, "note": "a real effect missed, often a small sample", "colour": "a4"}])

B.mk("u16-04", "nurs-mixed-designs", "blocks", "Mixed methods designs",
     "The value lies in integration: connecting, building on or merging findings, not two studies reported side by side.",
     "Four designs. Convergent: quantitative and qualitative at the same time, then merged. Explanatory sequential: quantitative first, then qualitative to explain. Exploratory sequential: qualitative first, then quantitative to test or measure. Embedded: such as a process evaluation within a trial.",
     ["Convergent (parallel).", "Explanatory sequential: quantitative then qualitative.", "Exploratory sequential: qualitative then quantitative.", "Embedded designs.", "Integration."],
     terms=["Convergent", "Explanatory sequential", "Exploratory sequential", "Embedded", "integration"],
     cols=2, rows=3, cover=True, rowH=90,
     blocks=[{"label": "Convergent", "col": 0, "row": 0, "note": "QUAN + QUAL together → merge", "colour": "a1"},
             {"label": "Explanatory sequential", "col": 1, "row": 0, "note": "QUAN → QUAL to explain results", "colour": "a3"},
             {"label": "Exploratory sequential", "col": 0, "row": 1, "note": "QUAL → QUAN to test or measure", "colour": "a5"},
             {"label": "Embedded", "col": 1, "row": 1, "note": "process evaluation inside a trial", "colour": "a4"},
             {"label": "Integration is the point: joint displays show how findings fit", "col": 0, "row": 2, "cs": 2, "colour": "good"}])

B.mk("u16-12", "nurs-research-ethics-history", "process", "How research ethics developed",
     "Modern research ethics grew out of abuses. Each one added a protection that is still in force.",
     "A timeline: the Nuremberg Code (1947): voluntary consent; the Declaration of Helsinki (1964, revised); the Tuskegee study (1932–1972) exposed; Alder Hey organ retention leading to the Human Tissue Act 2004.",
     ["Nuremberg Code (1947).", "Declaration of Helsinki (1964).", "Tuskegee syphilis study (1932–1972).", "Alder Hey and the Human Tissue Act 2004."],
     terms=["Nuremberg Code", "Declaration of Helsinki", "Tuskegee", "Alder Hey", "Human Tissue Act 2004"],
     kind="chain", end="today: Research Ethics Committees and the HRA review studies",
     steps=[{"label": "Nuremberg Code", "note": "1947: voluntary consent"}, {"label": "Helsinki", "note": "1964, revised"},
            {"label": "Tuskegee", "note": "1932–72: treatment withheld"}, {"label": "Alder Hey", "note": "Human Tissue Act 2004"}])

B.mk("u16-12", "nurs-research-or-audit", "decision-tree", "Research, audit or service evaluation?",
     "Research needs Research Ethics Committee review; audits and service evaluations usually don't. If unsure, use the HRA decision tool.",
     "A decision. Does it only describe or measure current care, rather than create new, generalisable knowledge? If no, it is research: REC review through IRAS. If yes, does it measure care against a standard? If yes, it is audit; if no, it is service evaluation. Neither usually needs REC review.",
     ["Research Ethics Committees review studies involving NHS patients.", "Service evaluations and audits usually don't need REC review.", "The HRA decision tool helps distinguish them."],
     terms=["Research Ethics Committees", "Health Research Authority", "IRAS", "Service evaluations", "audits", "HRA decision tool"],
     start="g", nodes={"g": {"q": "Does it only describe or measure current care, rather than create new, generalisable knowledge?", "yes": "s", "no": "r"},
                       "r": {"outcome": "Research: REC review through IRAS", "tone": "warn"},
                       "s": {"q": "Does it measure care against a set standard?", "yes": "a", "no": "e"},
                       "a": {"outcome": "Audit: usually no REC review", "tone": "good"},
                       "e": {"outcome": "Service evaluation: usually no REC review", "tone": "good"}})

B.mk("u16-13", "nurs-research-consent", "blocks", "Valid consent to research",
     "Consent is a process, not a signature. Participants can withdraw at any time, without a reason, and their care is unaffected.",
     "Five elements: information (a plain-language participant information sheet); understanding (time and questions); voluntariness (no pressure, care unaffected); capacity; documentation. Beneath: ongoing, and can be withdrawn at any time.",
     ["Information: participant information sheet.", "Understanding.", "Voluntariness.", "Capacity.", "Documentation.", "Withdraw at any time."],
     terms=["participant information sheet", "Understanding", "Voluntariness", "Capacity", "Documentation", "withdraw at any time"],
     cols=5, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Information", "col": 0, "row": 0, "note": "plain-language sheet", "colour": "a1"},
             {"label": "Understanding", "col": 1, "row": 0, "note": "time, questions", "colour": "a2"},
             {"label": "Voluntary", "col": 2, "row": 0, "note": "no pressure; care unaffected", "colour": "a3"},
             {"label": "Capacity", "col": 3, "row": 0, "colour": "a4"},
             {"label": "Recorded", "col": 4, "row": 0, "note": "signed or approved form", "colour": "a5"},
             {"label": "Ongoing: check willingness, and they can withdraw at any time without a reason", "col": 0, "row": 1, "cs": 5, "colour": "good"}])

B.mk("u16-13", "nurs-research-capacity", "process", "Research with adults who lack capacity (England and Wales)",
     "Sections 30–34 of the Mental Capacity Act set strict conditions. Medicine trials follow the Clinical Trials Regulations instead.",
     "A chain: approval by an appropriate body; the research relates to the person's condition; consult a personal or nominated consultee about the person's likely wishes; include only if they agree; stop if the person shows any sign of objecting.",
     ["Sections 30–34 of the Mental Capacity Act 2005.", "Approval by an appropriate body.", "Research relates to the person's condition.", "Consult a consultee.", "Any sign of objection must be respected."],
     terms=["Sections 30–34", "appropriate body", "consultee", "objects", "Clinical Trials Regulations"],
     kind="chain", end="any sign of objection is respected",
     steps=[{"label": "Approval", "note": "an appropriate body"}, {"label": "Relates to condition"},
            {"label": "Consultee", "note": "personal or nominated"}, {"label": "Likely wishes", "note": "would they agree?"}])

B.mk("u16-15", "nurs-agree-ii", "blocks", "Appraising a guideline: AGREE II",
     "A good guideline is transparent about its evidence, methods and conflicts of interest. Even then, it supports judgement rather than replacing it.",
     "Six domains: scope and purpose; stakeholder involvement; rigour of development; clarity of presentation; applicability; editorial independence.",
     ["Scope and purpose.", "Stakeholder involvement.", "Rigour of development.", "Clarity of presentation.", "Applicability.", "Editorial independence."],
     terms=["AGREE II", "scope and purpose", "stakeholder involvement", "rigour of development", "clarity of presentation", "applicability", "editorial independence"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Scope and purpose", "col": 0, "row": 0, "colour": "a1"}, {"label": "Stakeholders", "col": 1, "row": 0, "note": "including patients", "colour": "a2"},
             {"label": "Rigour", "col": 2, "row": 0, "note": "systematic evidence, methods", "colour": "a5"},
             {"label": "Clarity", "col": 0, "row": 1, "note": "of presentation", "colour": "a3"}, {"label": "Applicability", "col": 1, "row": 1, "note": "can it be used?", "colour": "a4"},
             {"label": "Independence", "col": 2, "row": 1, "note": "conflicts of interest", "colour": "bad"}])

B.mk("u16-15", "nurs-guideline-development", "process", "How a guideline is made",
     "NICE wording signals strength: \"offer\" for strong recommendations, \"consider\" for weaker ones.",
     "A chain: scoping; review questions; systematic reviews of evidence and economic evaluation; committee deliberation including lay members; consultation; publication and later updating.",
     ["Scoping, review questions, systematic reviews, economic evaluation, committee deliberation, consultation, publication.", "\"Offer\" for strong recommendations, \"consider\" for weaker ones."],
     terms=["Scoping", "review questions", "systematic reviews", "economic evaluation", "lay members", "consultation", "offer", "consider"],
     kind="chain",
     steps=[{"label": "Scope"}, {"label": "Review questions"}, {"label": "Evidence", "note": "systematic reviews, economics"},
            {"label": "Committee", "note": "including lay members"}, {"label": "Consultation"}, {"label": "Publish, update", "note": "'offer' vs 'consider'"}])

B.mk("u16-20", "nurs-leadership-styles", "blocks", "Leadership styles",
     "No style is always right. A directive style suits a cardiac arrest; coaching suits a new team member learning a skill.",
     "Six styles: situational (adapt to competence and commitment); transactional (rewards and correction for routine tasks); transformational (vision, stimulation, role modelling); compassionate (attending, understanding, empathising, helping); collective (shared across the team); autocratic, democratic or laissez-faire depending on the situation.",
     ["Situational leadership.", "Transactional.", "Transformational.", "Compassionate leadership (West).", "Collective leadership.", "Autocratic, democratic and laissez-faire."],
     terms=["Situational leadership", "Transactional leadership", "Transformational leadership", "Compassionate leadership", "Collective leadership", "Autocratic"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Situational", "col": 0, "row": 0, "note": "directing, coaching, supporting, delegating", "colour": "a1"},
             {"label": "Transactional", "col": 1, "row": 0, "note": "rewards, correction: routine tasks", "colour": "a4"},
             {"label": "Transformational", "col": 2, "row": 0, "note": "vision, stimulation, role modelling", "colour": "a5"},
             {"label": "Compassionate", "col": 0, "row": 1, "note": "attend, understand, empathise, help", "colour": "good"},
             {"label": "Collective", "col": 1, "row": 1, "note": "shared across the team", "colour": "a3"},
             {"label": "Directive when needed", "col": 2, "row": 1, "note": "e.g. leading a cardiac arrest", "colour": "bad"}])

B.mk("u16-21", "nurs-safe-staffing", "blocks", "Safe staffing across the UK",
     "Wales and Scotland have staffing law; England relies on guidance. Everywhere, unsafe staffing is reported, escalated and recorded.",
     "Top row: the Safer Nursing Care Tool (acuity and dependency to set establishments) and NICE SG1 red flags (delays in pain relief, missed vital signs). Second row by nation: Nurse Staffing Levels (Wales) Act 2016; Health and Care (Staffing) (Scotland) Act 2019; National Quality Board guidance in England. Bottom: escalate unsafe staffing.",
     ["Safer Nursing Care Tool.", "NICE SG1 red flags.", "Nurse Staffing Levels (Wales) Act 2016.", "Health and Care (Staffing) (Scotland) Act 2019.", "National Quality Board (England).", "Report, escalate and record unsafe staffing."],
     terms=["Safer Nursing Care Tool", "NICE SG1", "red flag", "Nurse Staffing Levels (Wales) Act 2016", "Health and Care (Staffing) (Scotland) Act 2019", "National Quality Board", "escalate"],
     cols=3, rows=3, cover=True, rowH=84,
     blocks=[{"label": "Safer Nursing Care Tool", "col": 0, "row": 0, "cs": 2, "note": "acuity and dependency set the establishment", "colour": "a1"},
             {"label": "NICE SG1 red flags", "col": 2, "row": 0, "note": "late pain relief, missed obs", "colour": "bad"},
             {"label": "Wales", "col": 0, "row": 1, "note": "Nurse Staffing Levels Act 2016", "colour": "a3"},
             {"label": "Scotland", "col": 1, "row": 1, "note": "Health and Care (Staffing) Act 2019", "colour": "a3"},
             {"label": "England", "col": 2, "row": 1, "note": "National Quality Board guidance", "colour": "a5"},
             {"label": "Unsafe? Report, escalate and record the impact on care", "col": 0, "row": 2, "cs": 3, "colour": "a4"}])

B.mk("u16-28", "nurs-policy-cycle", "process", "The policy cycle",
     "Policy changes when problems, policies and politics align (Kingdon's policy windows), shaped by evidence, media, inquiries and interest groups.",
     "A cycle: agenda setting; policy formulation; decision-making; implementation; evaluation; back to agenda setting.",
     ["Agenda setting.", "Policy formulation.", "Decision-making.", "Implementation.", "Evaluation.", "Kingdon's multiple streams: policy windows."],
     terms=["policy cycle", "agenda setting", "policy formulation", "decision-making", "implementation", "evaluation", "multiple streams"],
     kind="cycle",
     steps=[{"label": "Agenda setting"}, {"label": "Formulation"}, {"label": "Decision"}, {"label": "Implementation"}, {"label": "Evaluation"}])

B.mk("u16-28", "nurs-uk-nhs-structures", "blocks", "Health is devolved",
     "NHS structures differ between the four nations, and change often: check the latest official sources.",
     "Four boxes. England: 42 integrated care systems, with integrated care boards replacing clinical commissioning groups (Health and Care Act 2022). Scotland: integrated health boards. Wales: integrated health boards. Northern Ireland: integrated health and social care trusts.",
     ["England: Health and Care Act 2022, 42 integrated care systems, integrated care boards.", "Scotland and Wales: integrated health boards.", "Northern Ireland: integrated health and social care trusts."],
     terms=["devolved", "Health and Care Act 2022", "integrated care systems", "integrated care boards", "health boards", "health and social care trusts"],
     cols=4, rows=1, cover=True, rowH=110,
     blocks=[{"label": "England", "col": 0, "row": 0, "note": "42 ICSs; ICBs replaced CCGs (2022 Act)", "colour": "a1"},
             {"label": "Scotland", "col": 1, "row": 0, "note": "integrated health boards", "colour": "a3"},
             {"label": "Wales", "col": 2, "row": 0, "note": "integrated health boards", "colour": "a4"},
             {"label": "Northern Ireland", "col": 3, "row": 0, "note": "health and social care trusts", "colour": "a5"}])

B.mk("u16-28", "nurs-three-shifts", "blocks", "The 10 Year Health Plan's three shifts",
     "England's 2025 plan, following the Darzi investigation. Check current status: plans and targets change frequently.",
     "Three shifts: hospital to community; analogue to digital; sickness to prevention.",
     ["Hospital to community.", "Analogue to digital.", "Sickness to prevention."],
     terms=["10 Year Health Plan", "hospital to community", "analogue to digital", "sickness to prevention", "Darzi"],
     cols=3, rows=1, cover=True, rowH=100,
     blocks=[{"label": "Hospital → community", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Analogue → digital", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Sickness → prevention", "col": 2, "row": 0, "colour": "good"}])

B.mk("u16-29", "nurs-digital-safety", "blocks", "Making digital health safe (England)",
     "Software can harm patients like any other intervention, so it carries clinical risk management. AI outputs are checked and a human stays accountable.",
     "Four boxes: DCB0129 for manufacturers and DCB0160 for organisations deploying systems, with a clinical safety officer; DTAC (clinical safety, data protection, security, interoperability, usability); MHRA approval for software that is a medical device; UK GDPR. Beneath: digital inclusion, offering non-digital alternatives.",
     ["DCB0129 and DCB0160; clinical safety officer.", "DTAC.", "MHRA approval for software medical devices.", "UK GDPR.", "Digital inclusion: offer non-digital alternatives."],
     terms=["DCB0129", "DCB0160", "clinical safety officer", "Digital Technology Assessment Criteria", "MHRA", "UK GDPR", "non-digital alternatives"],
     cols=4, rows=2, cover=True, rowH=90,
     blocks=[{"label": "DCB0129 / 0160", "col": 0, "row": 0, "note": "clinical risk; safety officer", "colour": "a1"},
             {"label": "DTAC", "col": 1, "row": 0, "note": "safety, data, security, interoperability, usability", "colour": "a3"},
             {"label": "MHRA", "col": 2, "row": 0, "note": "if the software is a medical device", "colour": "a5"},
             {"label": "UK GDPR", "col": 3, "row": 0, "note": "data protection", "colour": "a4"},
             {"label": "Digital inclusion: offer non-digital alternatives and support", "col": 0, "row": 1, "cs": 4, "colour": "good"}])

B.mk("u16-30", "nurs-health-data-standards", "blocks", "Health data standards",
     "Coded data can be shared and searched; free text can't. The NHS number links records safely.",
     "Five boxes: SNOMED CT (clinical terminology in records); dm+d (medicines and devices); ICD-10 (hospital diagnoses); OPCS-4 (procedures); NHS number (unique identifier). Beneath: HL7 FHIR lets systems exchange structured data.",
     ["SNOMED CT.", "dm+d.", "ICD-10.", "OPCS-4.", "NHS number.", "HL7 FHIR."],
     terms=["SNOMED CT", "dm+d", "ICD-10", "OPCS-4", "NHS number", "HL7 FHIR", "interoperability"],
     cols=5, rows=2, cover=True, rowH=90,
     blocks=[{"label": "SNOMED CT", "col": 0, "row": 0, "note": "clinical terms", "colour": "a1"},
             {"label": "dm+d", "col": 1, "row": 0, "note": "medicines, devices", "colour": "a2"},
             {"label": "ICD-10", "col": 2, "row": 0, "note": "diagnoses", "colour": "a3"},
             {"label": "OPCS-4", "col": 3, "row": 0, "note": "procedures", "colour": "a4"},
             {"label": "NHS number", "col": 4, "row": 0, "note": "links records", "colour": "a5"},
             {"label": "HL7 FHIR: systems exchange structured data (interoperability)", "col": 0, "row": 1, "cs": 5, "colour": "good"}])

B.mk("u16-30", "nurs-data-quality", "radial", "Good-quality data",
     "Poor data causes harm, such as a wrong allergy record, and distorts planning and research. Accurate, contemporaneous documentation at the point of care fixes it at source.",
     "Good-quality data in the centre with five qualities: accurate, complete, timely, consistent and valid.",
     ["Accurate.", "Complete.", "Timely.", "Consistent.", "Valid."],
     terms=["accurate", "complete", "timely", "consistent", "valid", "Data quality"],
     count=6, centre={"label": "Good-quality data", "note": "recorded at the point of care"},
     arms=[{"label": "Accurate", "dir": 0}, {"label": "Complete", "dir": 72}, {"label": "Timely", "dir": 144},
           {"label": "Consistent", "dir": 216}, {"label": "Valid", "dir": 288}])

B.reuse("u16-04", "nurs-qual-approaches", "Qualitative approaches")
B.reuse("u16-12", "nurs-four-principles", "Four ethical principles")
B.reuse("u16-13", "nurs-child-consent", "Consent and young people")
B.reuse("u16-15", "nurs-ebp-steps", "Five steps of evidence-based practice")
B.reuse("u16-21", "nurs-delegation-checks", "Six checks before you delegate")
B.reuse("u16-29", "nurs-data-protection-principles", "Data protection principles")

B.save()
