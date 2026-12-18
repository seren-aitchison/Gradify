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

IV = "10*exp(-0.3*x)"
ORAL = "8*(exp(-0.3*x)-exp(-1.2*x))"
B.mk("u04-04", "nurs-iv-vs-oral", "graph", "Why the route changes the concentration curve",
     "An illustrative single dose. Given IV, the whole dose is in the blood at once, with no absorption phase. Given orally, the drug is absorbed over time and part is lost to first-pass metabolism, so the peak is later and lower.",
     "A graph of plasma concentration against time after one dose. The IV curve starts at its highest at time zero and falls. The oral curve starts at zero, rises to a lower peak at about 1.5 hours, then falls.",
     ["Intravenous: no absorption phase; immediate effect, so the peak is at the start.", "Oral: absorbed mainly in the small intestine, slower and less predictable, and subject to first-pass metabolism, so the peak is later and lower.",
      "In this illustration the oral peak is at about 1.5 hours and under 40% of the IV peak."],
     terms=["Intravenous", "no absorption phase", "Oral", "first-pass metabolism", "small intestine"],
     labelHalo=True, range={"x": [0, 8], "y": [0, 11]}, ticks=[[1, 2, 3, 4, 5, 6, 7, 8], []], height=[320, 310], xLabelBelow=True,
     axisLabels=["time after the dose (hours)", "plasma concentration"],
     curves=[{"expr": IV, "colour": "a3", "label": "IV: immediate peak", "labelAt": [0.5, 9.6]}, {"expr": ORAL, "colour": "a1", "label": "oral: later, lower peak", "labelAt": [0.9, 0.9]}],
     checks=[{"type": "max", "expr": IV, "domain": [0, 8], "x": 0, "y": 10, "name": "IV: the peak is at the moment of the dose"},
             {"type": "max", "expr": ORAL, "domain": [0, 8], "x": 1.540, "y": 3.781, "name": "oral: the peak comes later (about 1.5 h) and lower"},
             {"type": "value", "expr": ORAL, "x": 0, "between": [-0.001, 0.001], "name": "oral: nothing is in the blood until it is absorbed"}])

B.mk("u04-04", "nurs-routes", "blocks", "Routes of administration and absorption",
     "The route sets how fast and how completely a drug reaches the blood. Routes through the mouth's lining, skin or a vein avoid first-pass metabolism in the liver.",
     "Seven boxes: oral (small intestine, first-pass metabolism); sublingual and buccal (avoids first pass); rectal; transdermal (slow, steady); inhaled (rapid local action); subcutaneous and intramuscular (blood flow dependent; IM faster); intravenous (no absorption phase).",
     ["Oral: absorbed mainly in the small intestine; slower and less predictable; first-pass metabolism.", "Sublingual and buccal: through the mouth's lining, avoiding first-pass metabolism.", "Rectal: useful when oral is impossible.",
      "Transdermal: slow, steady absorption through the skin.", "Inhaled: rapid local action in the lungs.", "Subcutaneous and intramuscular: depend on blood flow; IM is faster than SC.", "Intravenous: no absorption phase; immediate effect."],
     terms=["Oral", "first-pass metabolism", "Sublingual", "buccal", "Rectal", "Transdermal", "Inhaled", "Subcutaneous", "intramuscular", "Intravenous"],
     shows="Routes of administration",
     cols=4, rows=2, cover=True, rowH=92,
     blocks=[{"label": "Oral", "col": 0, "row": 0, "note": "small intestine; first-pass metabolism", "colour": "a1"}, {"label": "Sublingual, buccal", "col": 1, "row": 0, "note": "mouth lining; avoids first pass (GTN)", "colour": "a5"},
             {"label": "Rectal", "col": 2, "row": 0, "note": "when oral is impossible", "colour": "a4"}, {"label": "Transdermal", "col": 3, "row": 0, "note": "slow, steady: patches", "colour": "a4"},
             {"label": "Inhaled", "col": 0, "row": 1, "note": "rapid local action in the lungs", "colour": "a5"}, {"label": "SC and IM", "col": 1, "row": 1, "note": "depends on blood flow; IM faster", "colour": "a3"},
             {"label": "Intravenous", "col": 2, "row": 1, "note": "no absorption phase: immediate", "colour": "bad", "cs": 2}])

B.mk("u04-05", "nurs-distribution-factors", "blocks", "What decides where a drug goes",
     "Only the unbound fraction of a drug is active. When albumin is low, as in malnutrition, liver disease or critical illness, more of a highly bound drug is free and its effect is stronger.",
     "Five boxes: blood flow; plasma protein binding (only the free fraction is active); lipid solubility; barriers (blood-brain barrier, placenta, breast milk); volume of distribution.",
     ["Blood flow: well-perfused organs receive drug quickly.", "Plasma protein binding: only the unbound (free) fraction is active; low albumin increases the free fraction.", "Lipid solubility: fat-soluble drugs cross membranes more readily.",
      "Barriers: the blood-brain barrier limits entry; the placenta allows many drugs to reach the fetus; many pass into breast milk.", "Volume of distribution: how widely a drug spreads into tissues."],
     terms=["Blood flow", "Plasma protein binding", "albumin", "unbound", "free", "Lipid solubility", "blood-brain barrier", "placenta", "breast milk", "Volume of distribution"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Blood flow", "col": 0, "row": 0, "note": "heart, liver, kidneys, brain first", "colour": "a1"}, {"label": "Protein binding", "col": 1, "row": 0, "note": "only free drug acts; low albumin → more free", "colour": "a3"},
             {"label": "Lipid solubility", "col": 2, "row": 0, "note": "fat-soluble drugs enter fat and brain", "colour": "a5"}, {"label": "Barriers", "col": 0, "row": 1, "note": "blood-brain barrier; placenta; breast milk", "colour": "a4"},
             {"label": "Volume of distribution", "col": 1, "row": 1, "note": "how widely it spreads into tissues", "colour": "a2", "cs": 2}])

B.mk("u04-08", "nurs-interaction-types", "blocks", "Types of drug interaction",
     "Knowing the mechanism tells you what to watch for: a level that rises or falls, or two effects that add together.",
     "Five boxes: pharmacokinetic (clarithromycin raising statin levels); pharmacodynamic (two sedatives, NSAIDs with anticoagulants); drug-food (grapefruit, vitamin K with warfarin); drug-herb (St John's wort); drug-disease (NSAIDs in heart failure, beta-blockers in asthma).",
     ["Pharmacokinetic: one drug alters another's absorption, distribution, metabolism or excretion, such as clarithromycin raising statin levels.", "Pharmacodynamic: similar or opposing effects, such as two sedatives, or NSAIDs plus anticoagulants.",
      "Drug-food: grapefruit juice; vitamin K in leafy greens with warfarin.", "Drug-herb: St John's wort reduces levels of many drugs.", "Drug-disease: NSAIDs in heart failure or kidney disease; beta-blockers in asthma."],
     terms=["Pharmacokinetic", "clarithromycin", "statin", "Pharmacodynamic", "sedatives", "anticoagulants", "Drug-food", "grapefruit", "vitamin K", "warfarin", "Drug-herb", "St John's wort", "Drug-disease"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Pharmacokinetic", "col": 0, "row": 0, "note": "changes levels: clarithromycin raises statins", "colour": "a1"}, {"label": "Pharmacodynamic", "col": 1, "row": 0, "note": "effects add: two sedatives; NSAID + anticoagulant", "colour": "bad"},
             {"label": "Drug-food", "col": 2, "row": 0, "note": "grapefruit; vitamin K with warfarin", "colour": "a5"}, {"label": "Drug-herb", "col": 0, "row": 1, "note": "St John's wort lowers many drugs", "colour": "a4"},
             {"label": "Drug-disease", "col": 1, "row": 1, "note": "NSAIDs in heart failure; beta-blockers in asthma", "colour": "a3", "cs": 2}])

B.mk("u04-11", "nurs-allergy-vs-intolerance", "blocks", "Allergy or intolerance?",
     "Recording a side effect as an allergy can deny someone the best treatment: many people labelled penicillin allergic are not. Record the reaction, not just the drug.",
     "Two boxes. Allergy: an immune reaction, such as urticaria, angioedema, bronchospasm, anaphylaxis or delayed severe skin reactions. Intolerance or side effect: non-immune, such as nausea with codeine.",
     ["Allergy: an immune reaction: urticaria, angioedema, bronchospasm, anaphylaxis, or delayed reactions.", "Intolerance or side effect: non-immune, such as nausea with codeine.", "Labelling side effects as allergies can deny people the best treatment."],
     terms=["Allergy", "immune reaction", "urticaria", "angioedema", "bronchospasm", "anaphylaxis", "Intolerance", "non-immune", "codeine", "penicillin allergic"],
     cols=2, rows=1, cover=True, rowH=130, expect=["Allergy", "Intolerance or side effect"],
     blocks=[{"label": "Allergy", "col": 0, "row": 0, "note": "immune: urticaria, angioedema, bronchospasm, anaphylaxis", "colour": "bad"},
             {"label": "Intolerance or side effect", "col": 1, "row": 0, "note": "non-immune: nausea with codeine", "colour": "a3"}])

B.mk("u04-13", "nurs-medicine-classes", "layers", "Legal classes of medicine",
     "The class decides who may supply the medicine and how. It doesn't decide who may administer it, which depends on a prescription or another legal mechanism.",
     "Three layers from least to most controlled: general sales list, available from shops; pharmacy medicines, sold under a pharmacist's supervision; prescription-only medicines, needing a prescription from an authorised prescriber.",
     ["General sales list (GSL): available from shops.", "Pharmacy medicines (P): sold under a pharmacist's supervision.", "Prescription-only medicines (POM): need a prescription from an authorised prescriber."],
     terms=["General sales list", "GSL", "Pharmacy medicines", "pharmacist's supervision", "Prescription-only medicines", "POM", "authorised prescriber"],
     shape="stack", count=3, expect=["GSL", "P", "POM"], arrowLabel="more controlled",
     items=[{"label": "GSL", "detail": "general sales list: from shops", "colour": "good"}, {"label": "P", "detail": "pharmacy: under a pharmacist's supervision", "colour": "a1"},
            {"label": "POM", "detail": "prescription-only: an authorised prescriber", "colour": "a3"}])

B.mk("u04-20", "nurs-injection-depths", "layers", "Injection routes by depth",
     "Each route goes into a different tissue, which sets how fast the drug is absorbed and which sites are safe. The ventrogluteal site avoids the sciatic nerve.",
     "Three layers from shallowest to deepest: intradermal, into the dermis, forming a small bleb; subcutaneous, into fat (abdomen, thigh, upper arm), with sites rotated; intramuscular, into muscle (deltoid, vastus lateralis, ventrogluteal).",
     ["Intradermal (ID): into the dermis, for some tests and vaccines; a small bleb forms.", "Subcutaneous (SC): into fat (abdomen, thigh, upper arm), for insulin and LMWH; rotate sites to prevent lipohypertrophy.",
      "Intramuscular (IM): into muscle: deltoid, vastus lateralis, ventrogluteal. The dorsogluteal site risks sciatic nerve injury."],
     terms=["Intradermal", "dermis", "bleb", "Subcutaneous", "fat", "lipohypertrophy", "Intramuscular", "deltoid", "vastus lateralis", "ventrogluteal", "sciatic nerve"],
     shape="stack", count=3, expect=["Intradermal", "Subcutaneous", "Intramuscular"], arrowLabel="deeper",
     items=[{"label": "Intradermal", "detail": "dermis; a small bleb", "colour": "a4"}, {"label": "Subcutaneous", "detail": "fat: abdomen, thigh, arm; rotate sites", "colour": "a5"},
            {"label": "Intramuscular", "detail": "deltoid, vastus lateralis, ventrogluteal", "colour": "a3"}])

B.mk("u04-21", "nurs-iv-methods", "blocks", "Three ways to give IV medicines",
     "The method sets how quickly the dose arrives. Giving a bolus faster than specified, or running an infusion without a pump where one is needed, can cause serious harm.",
     "Three boxes: bolus, a slow IV injection over a set time, often 3 to 5 minutes; intermittent infusion, such as an antibiotic over 30 minutes; continuous infusion, such as maintenance fluids, heparin or insulin, usually via an infusion pump.",
     ["Bolus: a slow IV injection over a set time, often 3–5 minutes or as specified.", "Intermittent infusion: for example, an antibiotic over 30 minutes.", "Continuous infusion: maintenance fluids, heparin, insulin, usually via an infusion pump."],
     terms=["Bolus", "3–5 minutes", "Intermittent infusion", "30 minutes", "Continuous infusion", "heparin", "insulin", "infusion pump"],
     cols=3, rows=1, cover=True, rowH=120, expect=["Bolus", "Intermittent infusion", "Continuous infusion"],
     blocks=[{"label": "Bolus", "col": 0, "row": 0, "note": "slow injection, often over 3–5 minutes", "colour": "a3"}, {"label": "Intermittent infusion", "col": 1, "row": 0, "note": "e.g. an antibiotic over 30 minutes", "colour": "a1"},
             {"label": "Continuous infusion", "col": 2, "row": 0, "note": "fluids, heparin, insulin; via a pump", "colour": "a5"}])

B.mk("u04-23", "nurs-antibiotic-groups", "blocks", "Main antibiotic groups and what to watch",
     "Each group has its own signature risk: allergy for penicillins, QT and interactions for macrolides, levels and kidneys for gentamicin and vancomycin, tendons for quinolones.",
     "Eight boxes: penicillins (commonest reported allergy); cephalosporins; macrolides (interactions, QT); tetracyclines (not in pregnancy or young children); aminoglycosides (gentamicin: levels and kidneys); glycopeptides (vancomycin: levels); quinolones (restricted: tendon damage); nitrofurantoin and trimethoprim (urinary tract infections).",
     ["Penicillins: amoxicillin, flucloxacillin, piperacillin with tazobactam; the commonest reported drug allergy.", "Cephalosporins: cefalexin, ceftriaxone.", "Macrolides: clarithromycin, erythromycin, azithromycin; interactions and QT prolongation.",
      "Tetracyclines: doxycycline; avoid in pregnancy and young children.", "Aminoglycosides: gentamicin; narrow therapeutic index; monitor levels and kidney function.", "Glycopeptides: vancomycin; monitor levels.",
      "Quinolones: ciprofloxacin, levofloxacin; restricted because of rare serious effects including tendon damage.", "Nitrofurantoin and trimethoprim: common for urinary tract infections."],
     terms=["Penicillins", "Cephalosporins", "Macrolides", "QT prolongation", "Tetracyclines", "Aminoglycosides", "gentamicin", "Glycopeptides", "vancomycin", "Quinolones", "tendon", "Nitrofurantoin", "trimethoprim"],
     cols=4, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Penicillins", "col": 0, "row": 0, "note": "amoxicillin; commonest reported allergy", "colour": "bad"}, {"label": "Cephalosporins", "col": 1, "row": 0, "note": "cefalexin, ceftriaxone", "colour": "a1"},
             {"label": "Macrolides", "col": 2, "row": 0, "note": "clarithromycin: interactions, QT", "colour": "a3"}, {"label": "Tetracyclines", "col": 3, "row": 0, "note": "doxycycline: not in pregnancy, young children", "colour": "a3"},
             {"label": "Aminoglycosides", "col": 0, "row": 1, "note": "gentamicin: levels, kidney function", "colour": "a5"}, {"label": "Glycopeptides", "col": 1, "row": 1, "note": "vancomycin: levels", "colour": "a5"},
             {"label": "Quinolones", "col": 2, "row": 1, "note": "restricted: tendon damage", "colour": "bad"}, {"label": "UTI antibiotics", "col": 3, "row": 1, "note": "nitrofurantoin, trimethoprim", "colour": "a4"}])

B.mk("u04-25", "nurs-cv-medicines", "blocks", "Cardiovascular medicines and their checks",
     "Most nursing checks follow from what the drug does: pulse before beta-blockers and digoxin, potassium and kidneys with ACE inhibitors and diuretics, bleeding with antiplatelets.",
     "Nine boxes: ACE inhibitors (cough, high potassium, kidneys); ARBs (no cough); beta-blockers (pulse and BP; caution in asthma); calcium channel blockers (ankle swelling); diuretics (fluid, weight, potassium, sodium); statins (report muscle pain); nitrates (headache, low BP; not with sildenafil); antiplatelets (bleeding); digoxin (pulse; narrow therapeutic index).",
     ["ACE inhibitors: dry cough, hyperkalaemia, kidney impairment.", "ARBs: similar effects without the cough.", "Beta-blockers: check pulse and blood pressure; caution in asthma; don't stop abruptly.", "Calcium channel blockers: ankle swelling, flushing.",
      "Diuretics: monitor fluid balance, weight, potassium and sodium.", "Statins: report unexplained muscle pain.", "Nitrates: headache, low blood pressure; contraindicated with sildenafil-type drugs.", "Antiplatelets: bleeding risk.", "Digoxin: narrow therapeutic index; check pulse."],
     terms=["ACE inhibitors", "dry cough", "hyperkalaemia", "ARBs", "Beta-blockers", "asthma", "Calcium channel blockers", "ankle swelling", "Diuretics", "Statins", "muscle pain", "Nitrates", "sildenafil", "Antiplatelets", "Digoxin", "narrow therapeutic index"],
     cols=3, rows=3, cover=True, rowH=82,
     blocks=[{"label": "ACE inhibitors", "col": 0, "row": 0, "note": "cough, high potassium, kidneys", "colour": "a1"}, {"label": "ARBs", "col": 1, "row": 0, "note": "similar, without the cough", "colour": "a1"},
             {"label": "Beta-blockers", "col": 2, "row": 0, "note": "pulse and BP; caution in asthma", "colour": "a5"}, {"label": "Calcium channel blockers", "col": 0, "row": 1, "note": "ankle swelling, flushing", "colour": "a5"},
             {"label": "Diuretics", "col": 1, "row": 1, "note": "fluid, weight, potassium, sodium", "colour": "a4"}, {"label": "Statins", "col": 2, "row": 1, "note": "report unexplained muscle pain", "colour": "a4"},
             {"label": "Nitrates", "col": 0, "row": 2, "note": "headache, low BP; never with sildenafil", "colour": "a3"}, {"label": "Antiplatelets", "col": 1, "row": 2, "note": "bleeding", "colour": "bad"},
             {"label": "Digoxin", "col": 2, "row": 2, "note": "check pulse; narrow therapeutic index", "colour": "bad"}])

B.mk("u04-26", "nurs-bronchodilators", "blocks", "Bronchodilators",
     "In asthma a long-acting beta-2 agonist is always given with an inhaled corticosteroid, never alone. Theophylline needs levels monitored because of its narrow range and many interactions.",
     "Four boxes: short-acting beta-2 agonists (salbutamol: fast relief; tremor, tachycardia, low potassium); long-acting beta-2 agonists (with an inhaled corticosteroid in asthma, never alone); antimuscarinics (ipratropium, tiotropium: dry mouth, urinary retention); theophylline and aminophylline (narrow therapeutic index; levels).",
     ["Short-acting beta-2 agonists (salbutamol): fast relief; tremor, tachycardia, low potassium at high doses.", "Long-acting beta-2 agonists (formoterol, salmeterol): always with an inhaled corticosteroid in asthma, never alone.",
      "Antimuscarinics: ipratropium and tiotropium; dry mouth, urinary retention.", "Theophylline and aminophylline: narrow therapeutic index; many interactions; levels monitored."],
     terms=["Short-acting beta-2 agonists", "salbutamol", "tremor", "Long-acting beta-2 agonists", "inhaled corticosteroid", "never alone", "Antimuscarinics", "ipratropium", "tiotropium", "Theophylline", "narrow therapeutic index"],
     cols=4, rows=1, cover=True, rowH=150, expect=["SABA", "LABA", "Antimuscarinics", "Theophylline"],
     blocks=[{"label": "SABA", "col": 0, "row": 0, "note": "salbutamol: fast relief; tremor, tachycardia", "colour": "a1"}, {"label": "LABA", "col": 1, "row": 0, "note": "with an inhaled steroid in asthma, never alone", "colour": "a3"},
             {"label": "Antimuscarinics", "col": 2, "row": 0, "note": "ipratropium, tiotropium: dry mouth, retention", "colour": "a5"}, {"label": "Theophylline", "col": 3, "row": 0, "note": "narrow range; interactions; levels", "colour": "bad"}])

B.mk("u04-28", "nurs-laxative-types", "blocks", "Types of laxative",
     "They work in different ways, so the choice depends on the cause. Anyone on regular opioids should have a laxative prescribed, usually including a stimulant.",
     "Four boxes: bulk-forming (ispaghula, needs good fluid intake); osmotic (lactulose, macrogols: draw water into the bowel); stimulant (senna, bisacodyl: increase motility, useful with opioids); softeners (docusate).",
     ["Bulk-forming (ispaghula): need good fluid intake.", "Osmotic (lactulose, macrogols): draw water into the bowel.", "Stimulant (senna, bisacodyl): increase motility; useful with opioids.", "Softeners (docusate).", "Prescribe a laxative with regular opioids."],
     terms=["Bulk-forming", "ispaghula", "fluid intake", "Osmotic", "lactulose", "macrogols", "Stimulant", "senna", "bisacodyl", "opioids", "Softeners", "docusate"],
     cols=4, rows=1, cover=True, rowH=140, expect=["Bulk-forming", "Osmotic", "Stimulant", "Softener"],
     blocks=[{"label": "Bulk-forming", "col": 0, "row": 0, "note": "ispaghula: needs good fluid intake", "colour": "a4"}, {"label": "Osmotic", "col": 1, "row": 0, "note": "lactulose, macrogols: draw water in", "colour": "a1"},
             {"label": "Stimulant", "col": 2, "row": 0, "note": "senna, bisacodyl: motility; with opioids", "colour": "a3"}, {"label": "Softener", "col": 3, "row": 0, "note": "docusate", "colour": "a5"}])

B.mk("u04-30", "nurs-anticoagulant-types", "blocks", "Types of anticoagulant",
     "They differ in how they are monitored and reversed: warfarin by INR and vitamin K, DOACs by fixed doses adjusted for kidney function, heparins by weight and kidney function.",
     "Three boxes. Warfarin: a vitamin K antagonist, dosed by INR, many food and drug interactions, reversed with vitamin K. DOACs (apixaban, rivaroxaban, edoxaban, dabigatran): fixed doses adjusted for kidney function, age and weight. Heparins: unfractionated IV with blood tests, or LMWH subcutaneously by weight and kidney function.",
     ["Warfarin: a vitamin K antagonist; dosing guided by the INR; many interactions; reversal with vitamin K and, in serious bleeding, prothrombin complex concentrate.", "DOACs (apixaban, rivaroxaban, edoxaban, dabigatran): fixed doses adjusted for kidney function, age and weight.",
      "Heparins: unfractionated heparin (IV, monitored) and low molecular weight heparins (enoxaparin, dalteparin) given subcutaneously, dosed by weight and kidney function."],
     terms=["Warfarin", "vitamin K antagonist", "INR", "DOACs", "apixaban", "rivaroxaban", "kidney function", "Heparins", "unfractionated heparin", "low molecular weight heparins", "subcutaneously"],
     cols=3, rows=1, cover=True, rowH=150, expect=["Warfarin", "DOACs", "Heparins"],
     blocks=[{"label": "Warfarin", "col": 0, "row": 0, "note": "vitamin K antagonist; INR; interactions; reverse with vitamin K", "colour": "a3"},
             {"label": "DOACs", "col": 1, "row": 0, "note": "apixaban, rivaroxaban…: fixed doses for kidneys, age, weight", "colour": "a1"},
             {"label": "Heparins", "col": 2, "row": 0, "note": "UFH IV with blood tests; LMWH SC by weight and kidneys", "colour": "a5"}])

B.mk("u04-31", "nurs-insulin-types", "layers", "Types of insulin, by speed of action",
     "Rapid- and short-acting insulins cover meals; intermediate and long-acting insulins provide the basal level. Never omit long-acting insulin in type 1 diabetes, even when the person isn't eating.",
     "Four layers from fastest to longest acting: rapid-acting (insulin aspart, lispro); short-acting (soluble insulin); intermediate (isophane); long-acting (glargine, detemir, degludec). Premixed insulins combine two.",
     ["Rapid-acting: insulin aspart, lispro.", "Short-acting: soluble insulin.", "Intermediate: isophane.", "Long-acting: glargine, detemir, degludec.", "Premixed insulins combine types.", "Don't omit long-acting insulin in type 1 diabetes, even if the person isn't eating."],
     terms=["rapid-acting", "aspart", "lispro", "short-acting", "soluble insulin", "intermediate", "isophane", "long-acting", "glargine", "degludec", "premixed", "basal insulin"],
     shape="stack", count=4, expect=["Rapid-acting", "Short-acting", "Intermediate", "Long-acting"], arrowLabel="slower onset, longer action",
     items=[{"label": "Rapid-acting", "detail": "aspart, lispro: with meals", "colour": "a3"}, {"label": "Short-acting", "detail": "soluble insulin", "colour": "a3"},
            {"label": "Intermediate", "detail": "isophane", "colour": "a1"}, {"label": "Long-acting", "detail": "glargine, detemir, degludec: basal", "colour": "a1"}])

B.mk("u04-33", "nurs-medicine-safety-barriers", "blocks", "High-alert medicines and safety barriers",
     "Errors with a few medicine groups cause a large share of serious harm, and the strongest protections are designed into the system rather than relying on people being careful.",
     "Top: high-alert medicines (insulin, anticoagulants, opioids, concentrated potassium, chemotherapy, methotrexate). Below, five barriers: electronic prescribing and barcode scanning; tall-man lettering; oral and enteral syringes that can't connect to IV lines; separate storage of look-alike packaging; fewer interruptions on medicine rounds.",
     ["High-alert medicines: insulin, anticoagulants, opioids, concentrated potassium, chemotherapy, narrow-margin IV infusions, methotrexate.", "Electronic prescribing and barcode scanning.", "Tall-man lettering for look-alike names (predniSOLONE, prednisONE).",
      "Oral and enteral syringes that can't connect to IV lines.", "Separate storage of look-alike packaging.", "Reducing interruptions during medicine rounds."],
     terms=["High-alert medicines", "insulin", "anticoagulants", "opioids", "concentrated potassium", "methotrexate", "Electronic prescribing", "barcode", "Tall-man lettering", "enteral syringes", "look-alike", "interruptions"],
     cols=5, rows=2, cover=True, rowH=96,
     blocks=[{"label": "High-alert medicines", "col": 0, "row": 0, "note": "insulin, anticoagulants, opioids, concentrated potassium, chemotherapy, methotrexate", "colour": "bad", "cs": 5},
             {"label": "E-prescribing, barcodes", "col": 0, "row": 1, "colour": "a1"}, {"label": "Tall-man lettering", "col": 1, "row": 1, "note": "predniSOLONE / prednisONE", "colour": "a1"},
             {"label": "Non-IV syringes", "col": 2, "row": 1, "note": "oral and enteral can't fit IV lines", "colour": "a5"}, {"label": "Separate storage", "col": 3, "row": 1, "note": "look-alike packs", "colour": "a5"},
             {"label": "Fewer interruptions", "col": 4, "row": 1, "note": "on medicine rounds", "colour": "a4"}])

B.mk("u04-01", "nurs-pk-pd", "blocks", "Pharmacokinetics and pharmacodynamics",
     "Pharmacokinetics is what the body does to the drug; pharmacodynamics is what the drug does to the body. The therapeutic index is the margin between an effective and a toxic dose.",
     "Top row: pharmacokinetics, what the body does to the drug, split into absorption, distribution, metabolism and excretion. Bottom row: pharmacodynamics, what the drug does to the body (mechanisms and effects), and the therapeutic index.",
     ["Pharmacokinetics: absorption, distribution, metabolism, excretion.", "Pharmacodynamics: mechanisms and effects.", "Therapeutic index: margin between effective and toxic dose."],
     terms=["Pharmacokinetics", "absorption", "distribution", "metabolism", "excretion", "Pharmacodynamics", "Therapeutic index"],
     cols=4, rows=3, cover=True, rowH=76,
     blocks=[{"label": "Pharmacokinetics: what the body does to the drug", "col": 0, "row": 0, "cs": 4, "colour": "a1"},
             {"label": "Absorption", "col": 0, "row": 1, "colour": "a1"}, {"label": "Distribution", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Metabolism", "col": 2, "row": 1, "colour": "a1"}, {"label": "Excretion", "col": 3, "row": 1, "colour": "a1"},
             {"label": "Pharmacodynamics", "col": 0, "row": 2, "cs": 2, "note": "what the drug does to the body", "colour": "a5"},
             {"label": "Therapeutic index", "col": 2, "row": 2, "cs": 2, "note": "effective vs toxic dose margin", "colour": "a4"}])

B.mk("u04-06", "nurs-inducers-inhibitors", "blocks", "Enzyme inducers and inhibitors",
     "Check for these before giving a new medicine. An inducer can make the pill or warfarin fail; an inhibitor can make a normal dose toxic.",
     "Two columns. Inducers speed up metabolism of other drugs, lowering their levels: rifampicin, carbamazepine, phenytoin, St John's wort. Inhibitors slow metabolism, raising levels and toxicity: clarithromycin, fluconazole, grapefruit juice.",
     ["Enzyme inducers: rifampicin, carbamazepine, phenytoin, St John's wort.", "Enzyme inhibitors: clarithromycin, fluconazole, grapefruit juice."],
     terms=["Enzyme inducers", "rifampicin", "carbamazepine", "phenytoin", "St John's wort", "Enzyme inhibitors", "clarithromycin", "fluconazole", "grapefruit juice"],
     cols=2, rows=2, cover=True, rowH=90, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Inducers", "col": 0, "row": 0, "note": "speed metabolism → other drugs' levels fall", "colour": "a1"},
             {"label": "Inhibitors", "col": 1, "row": 0, "note": "slow metabolism → levels and toxicity rise", "colour": "bad"},
             {"label": "Rifampicin, carbamazepine, phenytoin, St John's wort", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Clarithromycin, fluconazole, grapefruit juice", "col": 1, "row": 1, "colour": "bad"}])

B.mk("u04-06", "nurs-metabolism-phases", "process", "How the liver metabolises drugs",
     "Prodrugs such as codeine and clopidogrel are inactive until metabolised. Ultra-rapid metabolisers turn codeine into dangerous levels of morphine.",
     "A chain: drug; phase 1 (oxidation, reduction, hydrolysis, largely by cytochrome P450 enzymes); phase 2 (conjugation makes it more water-soluble); excretion.",
     ["Phase 1: oxidation, reduction, hydrolysis by cytochrome P450.", "Phase 2: conjugation makes molecules more water-soluble.", "Prodrugs are activated by metabolism: codeine to morphine."],
     terms=["Phase 1", "cytochrome P450", "Phase 2", "conjugation", "water-soluble", "Prodrugs", "codeine"],
     kind="chain", end="prodrugs (codeine → morphine) become active through these steps",
     steps=[{"label": "Drug"}, {"label": "Phase 1", "note": "oxidation etc. by CYP450"},
            {"label": "Phase 2", "note": "conjugation: more water-soluble"}, {"label": "Excretion", "note": "urine or bile"}])

B.mk("u04-07", "nurs-triple-whammy", "blocks", "The 'triple whammy' and the kidneys",
     "Together these three drugs attack kidney perfusion from three directions. During acute illness some are paused under sick day guidance, as directed by the prescriber.",
     "Three boxes add up to a risk: an ACE inhibitor or ARB, plus a diuretic, plus an NSAID, giving a high risk of acute kidney injury. Below: renally cleared drugs needing caution: gentamicin, vancomycin, lithium, digoxin, metformin, DOACs.",
     ["ACE inhibitor or ARB, diuretic and NSAID: the triple whammy raises the risk of acute kidney injury.", "Renally cleared drugs needing caution: gentamicin, vancomycin, lithium, digoxin, metformin, DOACs."],
     terms=["triple whammy", "ACE inhibitor", "diuretic", "NSAID", "acute kidney injury", "gentamicin", "lithium", "metformin"],
     cols=3, rows=3, cover=True, rowH=80,
     blocks=[{"label": "ACE inhibitor or ARB", "col": 0, "row": 0, "colour": "a1"}, {"label": "+ Diuretic", "col": 1, "row": 0, "colour": "a3"},
             {"label": "+ NSAID", "col": 2, "row": 0, "colour": "a4"},
             {"label": "= high risk of acute kidney injury", "col": 0, "row": 1, "cs": 3, "colour": "bad"},
             {"label": "Watch renally cleared drugs: gentamicin, vancomycin, lithium, digoxin, metformin, DOACs", "col": 0, "row": 2, "cs": 3, "colour": "muted"}])

B.mk("u04-10", "nurs-contraindications", "blocks", "Contraindications and cautions",
     "A prescription doesn't remove the nurse's responsibility. If you find a possible contraindication, don't give the medicine: discuss with the prescriber and pharmacist and document.",
     "Two kinds across the top: absolute (must not be used, e.g. previous anaphylaxis to the drug) and relative or caution (only if benefit outweighs risk, e.g. NSAIDs in mild kidney impairment). Below, common examples: pregnancy (ACE inhibitors, warfarin, valproate); conditions (beta-blockers in asthma, NSAIDs with peptic ulcer, metoclopramide in Parkinson's); age (aspirin under 16, codeine under 12).",
     ["Absolute contraindication.", "Relative contraindication or caution.", "Pregnancy: ACE inhibitors, warfarin, sodium valproate.", "Beta-blockers in asthma; metoclopramide in Parkinson's disease.", "Aspirin under 16; codeine under 12."],
     terms=["Absolute contraindication", "Relative contraindication", "Pregnancy", "beta-blockers in asthma", "metoclopramide in Parkinson's disease", "Reye's syndrome", "codeine in children under 12"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Absolute", "col": 0, "row": 0, "note": "never: e.g. previous anaphylaxis", "colour": "bad"},
             {"label": "Relative, caution", "col": 1, "row": 0, "cs": 2, "note": "only if benefit outweighs risk: e.g. NSAID, mild kidney impairment", "colour": "a4"},
             {"label": "Pregnancy", "col": 0, "row": 1, "note": "ACE inhibitors, warfarin, valproate", "colour": "a5"},
             {"label": "Conditions", "col": 1, "row": 1, "note": "β-blockers in asthma; metoclopramide in Parkinson's", "colour": "a1"},
             {"label": "Age", "col": 2, "row": 1, "note": "aspirin < 16 (Reye's); codeine < 12", "colour": "a3"}])

B.mk("u04-14", "nurs-prescription-check", "blocks", "Checking a prescription before giving",
     "If a prescription is unclear, unsafe or incomplete, don't give the medicine. Query it, document and escalate.",
     "Six checks: legible, signed and dated; drug and dose; route and frequency; duration and indication where required; allergies; your own knowledge of the medicine (purpose, dose, side effects, monitoring). Beneath: query anything that seems wrong before administering.",
     ["Legible, complete, signed, dated.", "Drug, dose, route, frequency, duration, indication.", "Allergies.", "Know the medicine.", "Query any prescription that seems wrong."],
     terms=["legible", "signed", "dated", "drug, dose, route, frequency, duration", "allergies", "Know the medicine", "Query"],
     cols=3, rows=3, cover=True, rowH=80,
     blocks=[{"label": "Legible, signed, dated", "col": 0, "row": 0, "colour": "a1"}, {"label": "Drug and dose", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Route, frequency", "col": 2, "row": 0, "colour": "a1"}, {"label": "Duration, indication", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Allergies", "col": 1, "row": 1, "colour": "bad"}, {"label": "Know the medicine", "col": 2, "row": 1, "note": "purpose, side effects, monitoring", "colour": "a5"},
             {"label": "Anything wrong? Don't give: query, document, escalate", "col": 0, "row": 2, "cs": 3, "colour": "a4"}])

B.mk("u04-14", "nurs-prescriber-types", "blocks", "Nurse prescribers",
     "Good practice separates prescribing from administering where possible, so one person's error is caught by another.",
     "Two boxes. V100 and V150 community practitioner nurse prescribers: a limited formulary. V300 independent and supplementary prescribers: any medicine within their competence, including most controlled drugs. Beneath: the RPS Competency Framework for All Prescribers and NMC standards.",
     ["V100/V150: limited formulary.", "V300: any medicine within competence.", "Competency Framework for All Prescribers."],
     terms=["V100", "V150", "limited formulary", "V300", "within their competence", "Competency Framework for All Prescribers"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "V100 / V150", "col": 0, "row": 0, "note": "community practitioners: limited formulary", "colour": "a1"},
             {"label": "V300", "col": 1, "row": 0, "note": "independent: any medicine within competence", "colour": "a5"},
             {"label": "RPS Competency Framework for All Prescribers · NMC standards", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

B.mk("u04-17", "nurs-oral-timing", "blocks", "Food, timing and swallowing",
     "Never crush or open a medicine without checking with a pharmacist: modified-release, enteric-coated and cytotoxic medicines can be unsafe crushed.",
     "Three boxes for timing: empty stomach (levothyroxine, some antibiotics); with food (NSAIDs, metformin); bisphosphonates with water, sitting upright for 30 minutes. Beneath: don't crush without asking a pharmacist; measure liquids with an oral syringe.",
     ["Empty stomach: levothyroxine, some antibiotics.", "With food: NSAIDs, metformin.", "Bisphosphonates: water, upright for 30 minutes.", "Don't crush without checking with a pharmacist.", "Oral syringe, never a household spoon."],
     terms=["empty stomach", "levothyroxine", "with food", "metformin", "bisphosphonates", "30 minutes", "crush", "oral syringe"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Empty stomach", "col": 0, "row": 0, "note": "levothyroxine, some antibiotics", "colour": "a1"},
             {"label": "With food", "col": 1, "row": 0, "note": "NSAIDs, metformin", "colour": "a3"},
             {"label": "Bisphosphonates", "col": 2, "row": 0, "note": "full glass of water; upright 30 min", "colour": "a5"},
             {"label": "Don't crush or open without a pharmacist · measure liquids with an oral syringe", "col": 0, "row": 1, "cs": 3, "colour": "bad"}])

B.mk("u04-17", "nurs-covert-meds", "process", "Covert administration",
     "Hiding medicine in food or drink is lawful only for a person who lacks capacity for that decision, and only through this process.",
     "A chain: the person lacks capacity to decide about the medicine; a best interests decision involving the prescriber, pharmacist, nurse and family; a documented plan, with pharmacist advice on how to give each medicine; regular review.",
     ["Only for a person who lacks capacity.", "Best interests decision with the prescriber and pharmacist.", "Documented plan.", "Regular review."],
     terms=["Covert administration", "lacks capacity", "best interests decision", "prescriber", "pharma"],
     kind="chain",
     steps=[{"label": "Lacks capacity", "note": "for this decision"}, {"label": "Best interests", "note": "prescriber, pharmacist, family"},
            {"label": "Documented plan", "note": "how each medicine is given"}, {"label": "Review", "note": "regularly"}])

B.mk("u04-18", "nurs-patch-steps", "process", "Applying a transdermal patch",
     "Patches can deliver strong medicines such as opioids. A forgotten old patch doubles the dose.",
     "A chain: remove the old patch first; choose clean, dry, hairless, intact skin at a new site; apply; record the site, date and time; fold the used patch and dispose of it safely.",
     ["Remove the old patch before applying the new one.", "Clean, dry, hairless, intact skin; rotate sites.", "Record site, date and time.", "Fold used patches and dispose of them safely."],
     terms=["Transdermal patches", "remove the old patch", "hairless", "rotate sites", "record the site", "fold used patches"],
     kind="chain",
     steps=[{"label": "Remove old patch", "note": "first"}, {"label": "Choose skin", "note": "clean, dry, hairless; new site"},
            {"label": "Apply"}, {"label": "Record", "note": "site, date, time"}, {"label": "Dispose", "note": "fold; safely"}])

B.mk("u04-18", "nurs-topical-safety", "blocks", "Topical doesn't mean harmless",
     "Emollients soaked into fabric make it flammable, including paraffin-free ones. Warn people not to smoke or go near naked flames.",
     "Four boxes: fire risk from emollients in clothing and bedding; topical steroids applied thinly for the shortest time (fingertip unit), overuse thins skin; gloves and a separate supply for each person; label tubes and eye drops with opening dates (most eye drops discarded after 28 days).",
     ["Fire risk: emollients soak into clothing and bedding.", "Topical corticosteroids: thinly, fingertip unit; overuse thins the skin.", "Gloves; separate supply for each person.", "Label with opening dates; eye drops usually 28 days."],
     terms=["Fire risk", "emollients", "Topical corticosteroids", "fingertip unit", "thins the skin", "separate supply", "28 days"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Fire risk", "col": 0, "row": 0, "note": "emollient-soaked fabric burns: no smoking, flames", "colour": "bad"},
             {"label": "Steroid creams", "col": 1, "row": 0, "note": "thinly, fingertip unit, shortest time", "colour": "a4"},
             {"label": "Infection control", "col": 0, "row": 1, "note": "gloves; one supply per person", "colour": "a1"},
             {"label": "Opening dates", "col": 1, "row": 1, "note": "label tubes; eye drops usually 28 days", "colour": "a3"}])

B.mk("u04-19", "nurs-inhaler-devices", "blocks", "Inhaler devices and how to breathe",
     "Most inhaler failures are technique failures: watch the person use it, and use teach-back.",
     "Four devices. pMDI: slow, steady breath while pressing; a spacer improves delivery. Dry powder inhaler: quick, deep breath; lower carbon footprint. Soft mist inhaler. Nebuliser: acute or severe illness, driven by oxygen or air as prescribed.",
     ["pMDI: slow, steady inhalation; spacer.", "DPI: quick, deep breath.", "Soft mist inhalers.", "Nebulisers: oxygen or air as prescribed.", "Rinse the mouth after inhaled corticosteroids."],
     terms=["Pressurised metered-dose inhalers", "slow, steady inhalation", "spacer", "Dry powder inhalers", "quick, deep breath", "Soft mist", "Nebulisers"],
     cols=4, rows=2, cover=True, rowH=96,
     blocks=[{"label": "pMDI", "col": 0, "row": 0, "note": "slow, steady breath; use a spacer", "colour": "a1"},
             {"label": "Dry powder", "col": 1, "row": 0, "note": "quick, deep breath; lower carbon", "colour": "good"},
             {"label": "Soft mist", "col": 2, "row": 0, "note": "slow breath", "colour": "a3"},
             {"label": "Nebuliser", "col": 3, "row": 0, "note": "acute illness; oxygen or air", "colour": "a5"},
             {"label": "Check technique every time · rinse mouth after steroid inhalers", "col": 0, "row": 1, "cs": 4, "colour": "muted"}])

B.mk("u04-27", "nurs-steroid-safety", "blocks", "Long-term corticosteroids",
     "Never stop long-term steroids abruptly, and never omit them in hospital without a prescriber's decision. Adrenal crisis is an emergency.",
     "Top: long-term use suppresses the body's own cortisol. Three safety rules: don't stop suddenly; steroid emergency card; sick day rules (extra doses during illness, as advised). Below: side effects: raised glucose, infection, osteoporosis, mood change, weight gain, thin skin.",
     ["Long-term use suppresses the body's own cortisol.", "Don't stop suddenly.", "Steroid emergency card.", "Sick day rules.", "Side effects: raised blood glucose, infection, osteoporosis, mood, weight, thin skin.", "Adrenal crisis: weakness, vomiting, low blood pressure, confusion."],
     terms=["suppresses the body's own cortisol", "don't stop suddenly", "steroid emergency card", "sick day rules", "raised blood glucose", "osteoporosis", "adrenal crisis"],
     cols=3, rows=3, cover=True, rowH=80,
     blocks=[{"label": "Long-term steroids suppress the body's own cortisol", "col": 0, "row": 0, "cs": 3, "colour": "a5"},
             {"label": "Never stop suddenly", "col": 0, "row": 1, "note": "or omit in hospital", "colour": "bad"},
             {"label": "Emergency card", "col": 1, "row": 1, "note": "carry it", "colour": "a4"},
             {"label": "Sick day rules", "col": 2, "row": 1, "note": "extra doses in illness", "colour": "a4"},
             {"label": "Watch: glucose · infection · bones · mood · weight · thin skin", "col": 0, "row": 2, "cs": 3, "colour": "muted"}])

B.mk("u04-27", "nurs-thyroid-medicines", "blocks", "Thyroid medicines",
     "Carbimazole can rarely wipe out white cells. A sore throat, fever or mouth ulcers must be reported at once.",
     "Two boxes. Levothyroxine for hypothyroidism: empty stomach 30–60 minutes before breakfast, apart from calcium and iron; dose by thyroid function tests. Carbimazole for hyperthyroidism: report sore throat, fever or mouth ulcers (agranulocytosis).",
     ["Levothyroxine: empty stomach, separate from calcium and iron.", "Carbimazole: sore throat, fever or mouth ulcers may signal agranulocytosis."],
     terms=["Levothyroxine", "empty stomach", "calcium and iron", "Carbimazole", "sore throat", "agranulocytosis"],
     cols=2, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Levothyroxine", "col": 0, "row": 0, "note": "hypothyroidism: empty stomach, 30–60 min before breakfast; apart from calcium, iron", "colour": "a1"},
             {"label": "Carbimazole", "col": 1, "row": 0, "note": "hyperthyroidism: report sore throat, fever, ulcers (agranulocytosis)", "colour": "bad"}])

B.mk("u04-29", "nurs-antiepileptic-safety", "blocks", "Antiepileptic safety",
     "Antiepileptic doses are time-critical: a missed or late dose can cause a seizure.",
     "Three boxes: never omit or delay doses; keep the same brand for some (carbamazepine, phenytoin); sodium valproate carries serious pregnancy risks and must not be started in anyone under 55 unless specific conditions are met.",
     ["Never omit or delay doses.", "Brand consistency matters for carbamazepine and phenytoin.", "Sodium valproate: serious risks in pregnancy; not started under 55 unless conditions are met."],
     terms=["Never omit or delay", "Brand consistency", "carbamazepine", "phenytoin", "Sodium valproate", "pregnancy", "under 55"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "On time, every time", "col": 0, "row": 0, "note": "never omit or delay", "colour": "bad"},
             {"label": "Same brand", "col": 1, "row": 0, "note": "carbamazepine, phenytoin", "colour": "a1"},
             {"label": "Valproate", "col": 2, "row": 0, "note": "pregnancy risks; not started under 55 unless conditions met", "colour": "a5"}])

B.mk("u04-29", "nurs-ssri-cautions", "radial", "SSRIs: what to watch",
     "Monitor mood when starting, especially in young people: suicidal thoughts can increase early on.",
     "SSRIs such as sertraline and citalopram in the centre, with five cautions: nausea; hyponatraemia in older people; bleeding with NSAIDs or anticoagulants; serotonin syndrome with other serotonergic drugs; worsening mood or suicidal thoughts when starting.",
     ["Nausea.", "Hyponatraemia in older people.", "Bleeding risk with NSAIDs or anticoagulants.", "Serotonin syndrome.", "Worsening mood or suicidal thoughts when starting."],
     terms=["SSRIs", "nausea", "hyponatraemia", "bleeding risk", "serotonin syndrome", "suicidal thoughts"],
     count=6, inward=False, centre={"label": "SSRIs", "note": "sertraline, citalopram"},
     arms=[{"label": "Nausea", "dir": 0}, {"label": "Hyponatraemia", "note": "older people", "dir": 72},
           {"label": "Bleeding", "note": "with NSAIDs, anticoagulants", "dir": 144}, {"label": "Serotonin syndrome", "note": "with other serotonergic drugs", "dir": 216},
           {"label": "Mood on starting", "note": "suicidal thoughts, young people", "dir": 288}])

B.mk("u04-32", "nurs-polypharmacy-causes", "radial", "Why polypharmacy happens",
     "Every medicine should have a current reason. If no one knows why it was started, ask for a review.",
     "Polypharmacy in the centre with four causes: multiple long-term conditions, each with its own guideline; prescribing cascades; short-term medicines never stopped; care across many settings and prescribers.",
     ["Multiple long-term conditions.", "Prescribing cascades.", "Medicines started for short-term problems but never stopped.", "Care across many settings and prescribers."],
     terms=["Multiple long-term conditions", "Prescribing cascades", "never stopped", "many settings and prescribers"],
     count=5, centre={"label": "Polypharmacy"},
     arms=[{"label": "Many conditions", "note": "a guideline each", "dir": "top"}, {"label": "Cascades", "note": "side effect treated with a drug", "dir": "right"},
           {"label": "Never stopped", "note": "short-term starts", "dir": "bottom"}, {"label": "Many prescribers", "note": "many settings", "dir": "left"}])

B.mk("u04-35", "nurs-med-education", "blocks", "What to cover when teaching about a medicine",
     "Refer questions you can't answer to the prescriber or pharmacist rather than guessing. Check understanding with teach-back.",
     "Six boxes: what it's for; how and when to take it; side effects, and which need urgent help; interactions including alcohol and over-the-counter products; how long, and what to do if a dose is missed; monitoring and where to get help.",
     ["What the medicine is for.", "How and when to take it.", "Side effects and serious effects.", "Interactions, including alcohol and over-the-counter products.", "How long to take it; missed doses.", "Monitoring; where to get help."],
     terms=["What the medicine is for", "How and when to take it", "side effects", "Interactions", "miss a dose", "Monitoring", "community pharmacy"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "What it's for", "col": 0, "row": 0, "colour": "a1"}, {"label": "How and when", "col": 1, "row": 0, "note": "food, timing, technique", "colour": "a1"},
             {"label": "Side effects", "col": 2, "row": 0, "note": "which need urgent help", "colour": "bad"},
             {"label": "Interactions", "col": 0, "row": 1, "note": "alcohol, over the counter", "colour": "a4"},
             {"label": "Duration, missed doses", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Monitoring, help", "col": 2, "row": 1, "note": "tests; pharmacy, GP", "colour": "a5"}])

B.mk("u04-35", "nurs-adherence-reasons", "radial", "Why people don't take medicines",
     "Explore the reason without judgement, respect informed choices, and simplify where you can.",
     "Not taking medicines in the centre with six reasons: side effects; beliefs; cost; complexity; forgetting; health literacy.",
     ["Side effects.", "Beliefs.", "Cost.", "Complexity.", "Forgetting.", "Health literacy."],
     terms=["side effects", "beliefs", "cost", "complexity", "forgetting", "health literacy"],
     count=7, centre={"label": "Not taking medicines", "note": "explore without judgement"},
     arms=[{"label": "Side effects", "dir": 0}, {"label": "Beliefs", "dir": 60}, {"label": "Cost", "dir": 120},
           {"label": "Complexity", "note": "simplify regimens", "dir": 180}, {"label": "Forgetting", "note": "link to routines", "dir": 240},
           {"label": "Health literacy", "dir": 300}])

B.mk("u04-36", "nurs-optimisation-principles", "blocks", "Medicines optimisation",
     "Optimisation is not about more or fewer medicines: it's the right medicines for this person now.",
     "Four principles: understand the person's experience; evidence-based choice; make medicines use as safe as possible; make it part of routine practice. Below, in practice: shared decisions, reconciliation at every transfer, structured medication reviews, communication at discharge.",
     ["Understand the person's experience.", "Evidence-based choice.", "Safe as possible.", "Routine practice.", "Shared decision-making, reconciliation, structured reviews, discharge communication."],
     terms=["person's experience", "Evidence-based", "as safe as possible", "routine practice", "Shared decision-making", "Medicines reconciliation", "Structured medication reviews"],
     cols=4, rows=2, cover=True, rowH=90,
     blocks=[{"label": "The person's experience", "col": 0, "row": 0, "colour": "a1"}, {"label": "Evidence-based choice", "col": 1, "row": 0, "colour": "a3"},
             {"label": "As safe as possible", "col": 2, "row": 0, "colour": "bad"}, {"label": "Routine practice", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Shared decisions · reconciliation at every transfer · structured reviews · discharge communication", "col": 0, "row": 1, "cs": 4, "colour": "muted"}])

B.mk("u04-36", "nurs-discharge-meds", "process", "Medicines at discharge",
     "A large share of medication problems happen after discharge.",
     "A chain: check changes with the prescriber or pharmacist; make sure the person understands the changes; supply in hand; they know who to contact; accurate information to the GP and community pharmacy, with referral to discharge medicines services.",
     ["Make sure the person understands changes.", "Has a supply.", "Knows who to contact.", "GP and community pharmacy receive accurate information.", "Discharge medicines services."],
     terms=["understands any changes", "supply", "who to contact", "community pharmacy", "discharge medicines services"],
     kind="chain",
     steps=[{"label": "Check changes", "note": "prescriber, pharmacist"}, {"label": "Explain", "note": "what changed and why"},
            {"label": "Supply", "note": "in hand"}, {"label": "Contacts", "note": "who to call"}, {"label": "Handover", "note": "GP, community pharmacy"}])

B.mk("u04-37", "nurs-abx-review", "blocks", "The 48–72 hour antibiotic review",
     "Every unnecessary antibiotic dose is a step towards resistance. Take cultures before starting where possible, so the review has results to act on.",
     "Top: at 48–72 hours ask, is it still needed? Four outcomes: stop; switch to oral; change based on culture results; continue with a documented review date.",
     ["Ask at 48–72 hours whether the antimicrobial is still needed.", "Switch to oral.", "Change based on results.", "Take cultures before antibiotics."],
     terms=["48–72 hours", "still needed", "switched to oral", "results", "cultures before antibiotics"],
     cols=4, rows=2, cover=True, rowH=84,
     blocks=[{"label": "At 48–72 hours: is it still needed?", "col": 0, "row": 0, "cs": 4, "note": "cultures taken before starting make this possible", "colour": "a5"},
             {"label": "Stop", "col": 0, "row": 1, "colour": "good"}, {"label": "Switch to oral", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Change", "col": 2, "row": 1, "note": "to the culture result", "colour": "a3"},
             {"label": "Continue", "col": 3, "row": 1, "note": "with a review date", "colour": "a4"}])

B.reuse("u04-06", "nurs-interaction-types", "Types of drug interaction")
B.reuse("u04-10", "nurs-allergy-vs-intolerance", "Allergy or intolerance?")
B.reuse("u04-14", "nurs-administration-process", "Before, during and after giving a medicine")
B.reuse("u04-17", "nurs-routes", "Routes of administration")
B.reuse("u04-19", "nurs-bronchodilators", "Bronchodilators")
B.reuse("u04-19", "nurs-nebuliser-gas", "Oxygen or air to drive the nebuliser?")
B.reuse("u04-29", "nurs-time-critical-meds", "Time-critical medicines")
B.reuse("u04-29", "nurs-lithium-safety", "Lithium safety")
B.reuse("u04-29", "nurs-psych-med-classes", "Psychiatric medicines and what to monitor")
B.reuse("u04-29", "nurs-parkinsons-medicines", "Parkinson's medicines in hospital")
B.reuse("u04-32", "nurs-prescribing-cascade", "The prescribing cascade")
B.reuse("u04-32", "nurs-deprescribing", "Deprescribing safely")
B.reuse("u04-35", "nurs-teach-back", "Teach-back")
B.reuse("u04-36", "nurs-med-reconciliation", "Medicines reconciliation")
B.reuse("u04-37", "nurs-start-smart", "Start Smart then Focus")
B.reuse("u04-37", "nurs-nurse-stewardship", "How nurses support antimicrobial stewardship")

B.save()
