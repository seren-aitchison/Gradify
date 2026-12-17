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

B.save()
