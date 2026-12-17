"""Nursing school 4, pharmacology and medicines management."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u04")

# one dose every half-life: peak after dose n is 2(1 − 0.5^(n+1)), so levels climb towards a peak of 2 and a trough of 1
DOSING = "2*0.5^(x-floor(x))*(1-0.5^(floor(x)+1))"
B.mk("u04-02", "nurs-steady-state", "graph", "Regular doses build up to a steady state",
     "With a dose every half-life, each dose adds to what is left of the last, so levels climb until the amount removed between doses equals the dose. That takes about 4 to 5 half-lives, which is why loading doses are used when an effect is needed sooner.",
     "A sawtooth graph of plasma concentration against time measured in half-lives, with a dose given every half-life. Peaks and troughs rise with each dose and level off at about 4 to 5 half-lives, at a steady-state peak twice the first.",
     ["One dose is given every half-life, so between doses the level halves.", "After the first dose the peak is 1 unit; after the second, 1.5; after the third, 1.75; then 1.875 and 1.94.",
      "The peaks level off towards 2 and the troughs towards 1: steady state, reached after about 4 to 5 half-lives.", "A loading dose reaches effective levels sooner."],
     terms=["half-life", "steady state", "4–5 half-lives", "loading doses", "plasma concentration"],
     labelHalo=True, range={"x": [0, 7], "y": [0, 2.3]}, ticks=[[1, 2, 3, 4, 5, 6, 7], [0.5, 1, 1.5, 2]], height=[330, 320], xLabelBelow=True,
     axisLabels=["time (half-lives), one dose every half-life", "plasma concentration (relative)"],
     curves=[{"expr": DOSING, "colour": "a1"}],
     marks=[{"y": 2, "label": "steady-state peak"}, {"y": 1, "label": "steady-state trough"}, {"x": 4.5, "to": 2.3, "label": "about 4–5 half-lives"}],
     checks=[{"type": "value", "expr": DOSING, "x": 0.001, "between": [0.99, 1.0], "name": "the first dose gives a peak of 1"},
             {"type": "value", "expr": DOSING, "x": 0.999, "between": [0.49, 0.51], "name": "one half-life later the level has halved, to 0.5"},
             {"type": "value", "expr": DOSING, "x": 1.001, "between": [1.49, 1.5], "name": "the second dose adds 1 to the 0.5 left: a peak of 1.5"},
             {"type": "value", "expr": DOSING, "x": 4.001, "between": [1.93, 1.94], "name": "after the fifth dose (4 half-lives) the peak is about 97% of the steady-state peak of 2"}])

B.mk("u04-03", "nurs-drug-targets", "blocks", "Four kinds of drug target",
     "Most drugs act on one of four kinds of protein. Knowing which one a drug acts on predicts its main effects, its side effects and its interactions.",
     "Four boxes: receptors, enzymes, ion channels and transporters, each with examples of drugs that act there.",
     ["Receptors: agonists such as salbutamol activate them; antagonists such as propranolol block them.", "Enzymes: ACE inhibitors, and NSAIDs inhibiting cyclo-oxygenase.",
      "Ion channels: calcium channel blockers; local anaesthetics block sodium channels.", "Transporters: SSRIs block serotonin reuptake; loop diuretics block a transporter in the kidney."],
     terms=["Receptors", "Enzymes", "Ion channels", "Transporters", "agonists", "antagonists", "salbutamol", "propranolol", "ACE inhibitors", "cyclo-oxygenase", "calcium channel blockers", "SSRIs", "loop diuretics"],
     cols=2, rows=2, cover=True, rowH=92, expect=["Receptors", "Enzymes", "Ion channels", "Transporters"],
     blocks=[{"label": "Receptors", "col": 0, "row": 0, "note": "agonists activate (salbutamol); antagonists block (propranolol)", "colour": "a1"},
             {"label": "Enzymes", "col": 1, "row": 0, "note": "ACE inhibitors; NSAIDs inhibit cyclo-oxygenase", "colour": "a5"},
             {"label": "Ion channels", "col": 0, "row": 1, "note": "calcium channel blockers; local anaesthetics block sodium channels", "colour": "a4"},
             {"label": "Transporters", "col": 1, "row": 1, "note": "SSRIs block serotonin reuptake; loop diuretics in the kidney", "colour": "a3"}])

B.mk("u04-09", "nurs-adr-types", "blocks", "Classifying adverse drug reactions",
     "Type A reactions are the commonest and can be predicted from how the drug works, so they can often be prevented by dosing and monitoring. Type B reactions can't be predicted from the dose.",
     "Six boxes for the types of adverse drug reaction: A augmented, B bizarre, C chronic, D delayed, E end-of-use and F failure of therapy, with examples for A and B.",
     ["Type A, augmented: dose-related and predictable, such as bleeding with anticoagulants. The most common.", "Type B, bizarre: not dose-related and unpredictable, such as anaphylaxis.",
      "Type C: chronic effects.", "Type D: delayed effects.", "Type E: end-of-use or withdrawal effects.", "Type F: failure of therapy."],
     terms=["Type A", "augmented", "dose-related", "predictable", "Type B", "bizarre", "anaphylaxis", "chronic", "delayed", "withdrawal", "failure of therapy"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "A: augmented", "col": 0, "row": 0, "note": "dose-related, predictable; most common (bleeding with anticoagulants)", "colour": "a1"},
             {"label": "B: bizarre", "col": 1, "row": 0, "note": "not dose-related, unpredictable (anaphylaxis)", "colour": "bad"},
             {"label": "C: chronic", "col": 2, "row": 0, "note": "effects of long-term use", "colour": "a5"},
             {"label": "D: delayed", "col": 0, "row": 1, "note": "appear long after use", "colour": "a4"},
             {"label": "E: end of use", "col": 1, "row": 1, "note": "withdrawal effects on stopping", "colour": "a3"},
             {"label": "F: failure of therapy", "col": 2, "row": 1, "note": "the medicine doesn't work", "colour": "a2"}])

B.mk("u04-12", "nurs-med-reconciliation", "process", "Medicines reconciliation: collect, check, communicate",
     "Within 24 hours of admission and at every transfer of care: at least two sources, compared with the chart, and every discrepancy resolved and documented.",
     "A chain of three steps: collect from at least two sources, check against the prescription chart for discrepancies, and communicate to resolve and document them.",
     ["Collect: gather information from at least two sources, such as the person, GP records and the medicines brought in.",
      "Check: compare with the current prescription chart and identify discrepancies: omitted, wrong dose, duplicated or stopped medicines.",
      "Communicate: resolve discrepancies with the prescriber and pharmacist, and document the reasons for any changes."],
     terms=["Collect", "Check", "Communicate", "at least two sources", "discrepancies", "omitted", "duplicated", "within 24 hours", "transfer of care"],
     kind="chain", expect=["Collect", "Check", "Communicate"],
     steps=[{"label": "Collect", "note": "at least two sources: the person, GP records, medicines brought in"},
            {"label": "Check", "note": "against the chart: omitted, wrong dose, duplicated, stopped"},
            {"label": "Communicate", "note": "resolve with prescriber and pharmacist; document why"}],
     end="Within 24 hours of admission, and at every transfer of care")

B.mk("u04-15", "nurs-administration-process", "process", "Before, during and after giving a medicine",
     "Most of the safety work happens before the medicine reaches the person. Afterwards, document straight away and watch for the effect: never sign before giving or for a dose you haven't seen taken.",
     "Three stages: before (valid prescription, two identifiers, allergies, the medicine, the dose, observations first), during (explain, consent, right route, stay while it is taken) and after (document, monitor, report).",
     ["Before: check the prescription is valid, the person's identity with at least two identifiers, allergies, the medicine, its expiry and the dose, and any observations needed first.",
      "During: explain and gain consent; give by the correct route; stay while oral medicines are taken.",
      "After: document immediately; monitor for effect and adverse effects; report refusals, omissions and errors."],
     terms=["Before", "During", "After", "two identifiers", "allergies", "expiry", "gain consent", "Document immediately", "adverse effects", "refusals"],
     kind="chain", expect=["Before", "During", "After"],
     steps=[{"label": "Before", "note": "valid prescription, two identifiers, allergies, medicine and expiry, dose, observations first"},
            {"label": "During", "note": "explain and gain consent, correct route, stay while it's taken"},
            {"label": "After", "note": "document immediately, monitor effect, report refusals and errors"}])

B.mk("u04-16", "nurs-five-rights", "blocks", "The five core rights",
     "A minimum checklist, checked three times: when taking the medicine from storage, when preparing it and at the bedside. If any right can't be confirmed, don't give it.",
     "Five boxes: right person, right medicine, right dose, right route and right time, each with what to check.",
     ["Right person: positive identification.", "Right medicine: name, strength and form against the prescription.", "Right dose: correct calculation and measurement.",
      "Right route: and the right site.", "Right time: correct time and frequency; time-critical medicines on time."],
     terms=["Right person", "Right medicine", "Right dose", "Right route", "Right time", "positive identification", "time-critical", "three times"],
     cols=5, rows=1, cover=True, rowH=110, expect=["Right person", "Right medicine", "Right dose", "Right route", "Right time"],
     blocks=[{"label": "Right person", "col": 0, "row": 0, "note": "positive identification", "colour": "a1"},
             {"label": "Right medicine", "col": 1, "row": 0, "note": "name, strength, form", "colour": "a5"},
             {"label": "Right dose", "col": 2, "row": 0, "note": "calculated and measured", "colour": "a4"},
             {"label": "Right route", "col": 3, "row": 0, "note": "and the right site", "colour": "a3"},
             {"label": "Right time", "col": 4, "row": 0, "note": "time-critical on time", "colour": "a2"}])

B.mk("u04-22", "nurs-cd-schedules", "layers", "Controlled drug schedules",
     "Controls are strictest for Schedule 2 and lighten down the list. Schedule 1 drugs have no recognised medicinal use and need a research licence.",
     "A stack of five schedules from Schedule 1 at the top to Schedule 5 at the bottom, with examples and the controls for each.",
     ["Schedule 1: no recognised medicinal use, for example LSD; research licence only.", "Schedule 2: for example morphine, oxycodone, fentanyl: full controls, safe custody and the CD register.",
      "Schedule 3: for example buprenorphine, midazolam, gabapentin, pregabalin, tramadol: prescription requirements; some need safe custody.",
      "Schedule 4: most benzodiazepines; lighter controls.", "Schedule 5: low-strength preparations, such as some codeine products."],
     terms=["Schedule 1", "Schedule 2", "Schedule 3", "Schedule 4", "Schedule 5", "no recognised medicinal use", "morphine", "safe custody", "CD register", "midazolam", "pregabalin", "benzodiazepines", "low-strength preparations"],
     shape="stack", count=5, expect=["Schedule 1", "Schedule 2", "Schedule 3", "Schedule 4", "Schedule 5"],
     items=[{"label": "Schedule 1", "detail": "no recognised medicinal use (LSD): research licence only", "colour": "a2"},
            {"label": "Schedule 2", "detail": "morphine, oxycodone, fentanyl: full controls, safe custody, CD register", "colour": "bad"},
            {"label": "Schedule 3", "detail": "buprenorphine, midazolam, pregabalin, tramadol: prescription rules", "colour": "a3"},
            {"label": "Schedule 4", "detail": "most benzodiazepines: lighter controls", "colour": "a5"},
            {"label": "Schedule 5", "detail": "low-strength preparations, such as some codeine products", "colour": "good"}])

B.mk("u04-24", "nurs-analgesic-groups", "blocks", "Groups of analgesics",
     "Pain relief combines groups rather than escalating one drug. Each group carries its own monitoring: maximum paracetamol doses, NSAID bleeding and kidney risk, opioid sedation and constipation.",
     "Four boxes: non-opioids (paracetamol, NSAIDs), weak opioids (codeine, dihydrocodeine), strong opioids (morphine, oxycodone, fentanyl) and adjuvants for neuropathic pain (amitriptyline, gabapentin, pregabalin).",
     ["Non-opioids: paracetamol, and NSAIDs such as ibuprofen and naproxen.", "Weak opioids: codeine and dihydrocodeine.", "Strong opioids: morphine, oxycodone, fentanyl, diamorphine, buprenorphine.",
      "Adjuvants for neuropathic pain: amitriptyline, duloxetine, gabapentin, pregabalin."],
     terms=["Non-opioids", "Paracetamol", "NSAIDs", "Weak", "codeine", "Strong", "morphine", "oxycodone", "neuropathic pain", "amitriptyline", "gabapentin", "laxative", "Naloxone"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Non-opioids", "col": 0, "row": 0, "note": "paracetamol; NSAIDs (ibuprofen, naproxen): watch bleeding and kidneys", "colour": "good"},
             {"label": "Weak opioids", "col": 1, "row": 0, "note": "codeine, dihydrocodeine (tramadol)", "colour": "a5"},
             {"label": "Strong opioids", "col": 0, "row": 1, "note": "morphine, oxycodone, fentanyl: prescribe a laxative; naloxone reverses", "colour": "a3"},
             {"label": "Adjuvants", "col": 1, "row": 1, "note": "for neuropathic pain: amitriptyline, duloxetine, gabapentin, pregabalin", "colour": "a4"}])

B.mk("u04-34", "nurs-medication-error-response", "process", "If you make or find a medication error",
     "Safety first, then tell, then document and report. Concealing an error is far more serious professionally than making one, and reporting near misses shows where the system is weak.",
     "Seven steps in order: make the person safe, inform the nurse in charge and the prescriber, follow instructions, be open with the person, document, report, and reflect and learn.",
     ["Ensure the person's safety first: assess, take observations and call for help as needed.", "Inform the nurse in charge and the prescriber immediately.", "Follow instructions for monitoring or treatment.",
      "Be open with the person: explain and apologise (duty of candour).", "Document factually in the record.", "Report through the local incident system.", "Reflect and learn, with support."],
     terms=["safety first", "Inform", "nurse in charge", "prescriber", "Follow instructions", "Be open with the person", "duty of candour", "Document", "Report", "Reflect and learn"],
     kind="chain", expect=["Make safe", "Inform", "Follow instructions", "Be open", "Document", "Report", "Reflect and learn"],
     steps=[{"label": "Make safe", "note": "assess, observations, call for help"}, {"label": "Inform", "note": "nurse in charge and prescriber, at once"},
            {"label": "Follow instructions", "note": "monitoring or treatment"}, {"label": "Be open", "note": "explain and apologise (duty of candour)"},
            {"label": "Document", "note": "factually, in the record"}, {"label": "Report", "note": "local incident system"}, {"label": "Reflect and learn", "note": "with support"}])

B.skip("u04-01", "definitions of key terms; the concepts are drawn in u04-02 and u04-03")
B.save()
