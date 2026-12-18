"""Pharmacy 18, prescribing and clinical skills."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u18")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def table(lesson, id, title, caption, alt, desc, terms, rows, colours=("a1", "a3", "a4", "a5", "a2", "muted")):
    blocks = []
    for r, (a, b) in enumerate(rows):
        c = colours[r % len(colours)]
        blocks += [{"label": a, "col": 0, "row": r, "colour": c}, {"label": b, "col": 1, "row": r, "colour": c}]
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
         cols=2, rows=len(rows), cover=True, rowH=54, narrowGrid=True, narrowRowH=66, blocks=blocks)


def row(lesson, id, title, caption, alt, desc, terms, items, rowH=120):
    cs = ("a1", "a3", "a4", "a5", "a2", "muted")
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=len(items), rows=1, cover=True, rowH=rowH,
         blocks=[{"label": l, **({"note": n} if n else {}), "col": i, "row": 0, "colour": c or cs[i % 6]} for i, (l, n, c) in enumerate(items)])


# u18-01
B.mk("u18-01", "pha-ip-timeline", "process", "Pharmacist prescribing: a timeline",
     "Independent prescribers can prescribe most CDs, not diamorphine, dipipanone or cocaine for addiction.",
     "A chain: 2003 supplementary prescribing; 2006 independent prescribing; 2021 GPhC education standards integrate prescribing; 2026 newly registered pharmacists are prescribers.",
     ["2003.", "2006.", "2021.", "2026."],
     terms=["began in 2003", "independent prescribing in 2006", "2021 initial education and training standards", "from 2026"],
     kind="chain", end="annotated on the GPhC register",
     steps=[{"label": "2003", "note": "supplementary"}, {"label": "2006", "note": "independent"}, {"label": "2021", "note": "new standards"}, {"label": "2026", "note": "all new registrants"}])

B.mk("u18-01", "pha-ip-settings", "radial", "Where pharmacists prescribe",
     "Always within competence and scope, developed with evidence and supervision.",
     "Pharmacist prescriber in the centre with five settings: general practice; hospital; community (Pharmacy First, pathfinder sites); urgent care; specialist clinics.",
     ["GP.", "Hospital.", "Community.", "Urgent care.", "Specialist."],
     terms=["general practice", "pathfinder sites", "urgent care", "specialist clinics"],
     count=6, inward=False, centre={"label": "Pharmacist IP"},
     arms=spread([{"label": "General practice"}, {"label": "Hospital"}, {"label": "Community", "note": "pathfinders"}, {"label": "Urgent care"}, {"label": "Specialist clinics"}]))

# u18-02
B.mk("u18-02", "pha-rps-framework", "blocks", "RPS competency framework: 10 competencies",
     "Updated in 2021 for equality, diversity, inclusion and sustainability.",
     "Two domains. The consultation (6): assess; identify options; shared decision; prescribe; provide information; monitor and review. Prescribing governance (4): safely; professionally; improve practice; as part of a team.",
     ["Consultation: 6.", "Governance: 4."],
     terms=["the consultation", "prescribing governance", "Ten competencies", "Updated in 2021"],
     cols=5, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "The consultation (1–6)", "col": 0, "row": 0, "cs": 3, "colour": "a1"},
             {"label": "Governance (7–10)", "col": 3, "row": 0, "cs": 2, "colour": "a3"},
             {"label": "Assess", "col": 0, "row": 1, "colour": "a1"}, {"label": "Options", "col": 1, "row": 1, "colour": "a1"}, {"label": "Shared decision", "col": 2, "row": 1, "colour": "a1"},
             {"label": "Safely", "col": 3, "row": 1, "colour": "a3"}, {"label": "Professionally", "col": 4, "row": 1, "colour": "a3"},
             {"label": "Prescribe", "col": 0, "row": 2, "colour": "a1"}, {"label": "Inform", "col": 1, "row": 2, "colour": "a1"}, {"label": "Monitor, review", "col": 2, "row": 2, "colour": "a1"},
             {"label": "Improve", "col": 3, "row": 2, "colour": "a3"}, {"label": "Team", "col": 4, "row": 2, "colour": "a3"}])

row("u18-02", "pha-framework-uses", "Using the framework",
    "Statements under each competency describe expected behaviours.",
    "Three uses: self-assessment and development planning; evidence for revalidation, appraisal and supervision; designing training and assessing competence.",
    ["Self-assessment.", "Revalidation.", "Training design."],
    ["Self-assessment", "revalidation and appraisal", "Designing training"],
    [("Self-assessment", "development plan", "a1"), ("Revalidation", "appraisal, supervision", "a4"), ("Training", "design and assessment", "a5")])

# u18-03
B.mk("u18-03", "pha-scope", "radial", "Defining a scope of practice",
     "Extending scope needs training, supervised practice, evidence and employer agreement.",
     "Scope in the centre with four dimensions: conditions; patient groups; settings; medicines. All agreed with the employer.",
     ["Conditions.", "Patient groups.", "Settings.", "Medicines."],
     terms=["conditions, patient groups, settings and medicines", "Extending scope", "employer agreement"],
     count=5, inward=True, centre={"label": "Scope"},
     arms=spread([{"label": "Conditions"}, {"label": "Patient groups"}, {"label": "Settings"}, {"label": "Medicines"}], 45))

B.mk("u18-03", "pha-prescribing-governance", "blocks", "Prescribing governance safeguards",
     "Avoid prescribing for yourself, family or friends except in emergencies.",
     "Six safeguards: formularies and policies; prescribing audit; incident reporting; indemnity insurance; peer review and supervision; separation of prescribing and supply where possible.",
     ["Formularies.", "Audit.", "Incidents.", "Indemnity.", "Peer review.", "Separation."],
     terms=["audit of prescribing", "Indemnity insurance", "Peer review", "Separation of prescribing and supply"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Formularies", "col": 0, "row": 0, "colour": "a1"}, {"label": "Audit", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Incident learning", "col": 2, "row": 0, "colour": "a4"}, {"label": "Indemnity", "col": 0, "row": 1, "colour": "a5"},
             {"label": "Peer review", "col": 1, "row": 1, "colour": "a2"}, {"label": "Separate prescribe / supply", "col": 2, "row": 1, "colour": "muted"}])

# u18-04
row("u18-04", "pha-ice", "ICE: what the person brings",
    "Explore ICE early: it shapes what a good outcome looks like.",
    "Three components: Ideas (what they think is wrong); Concerns (what worries them); Expectations (what they hope will happen).",
    ["Ideas.", "Concerns.", "Expectations."],
    ["Ideas, Concerns and Expectations", "Pendleton"],
    [("Ideas", "what they think it is", "a1"), ("Concerns", "what worries them", "a2"), ("Expectations", "what they hope for", "a3")], rowH=130)

table("u18-04", "pha-consult-models", "Three consultation models compared",
      "Always safety net: red flags and when to seek help.",
      "Three models. Calgary-Cambridge: initiate, gather, examine, explain and plan, close; relationship and structure throughout. Neighbour: connect, summarise, hand over, safety net, housekeeping. Pendleton: the problem, its effects, the patient's ideas, concerns, expectations.",
      ["Calgary-Cambridge.", "Neighbour.", "Pendleton."],
      ["Calgary-Cambridge", "Neighbour's inner consultation", "Pendleton", "safety net"],
      [("Calgary-Cambridge", "Initiate, gather, examine, explain, close"), ("Neighbour", "Connect, summarise, hand over, safety net"), ("Pendleton", "Problem, effects, ideas, concerns")])

# u18-05
B.mk("u18-05", "pha-history-parts", "process", "The structure of a history",
     "Clarify vague answers such as \"tablets for my heart\".",
     "A chain: presenting complaint and its history (SOCRATES for pain); past medical history; drug history and allergies; family and social history; systems review.",
     ["PC, HPC.", "PMH.", "DH, allergies.", "FH, SH.", "Systems."],
     terms=["Presenting complaint", "Past medical history", "drug history", "Family history", "Systems review"],
     kind="chain", end="pregnancy and breastfeeding where relevant",
     steps=[{"label": "PC, HPC", "note": "SOCRATES"}, {"label": "PMH"}, {"label": "Drug history", "note": "OTC, herbal, allergies"}, {"label": "Family, social"}, {"label": "Systems review"}])

B.mk("u18-05", "pha-drug-history", "radial", "A full drug history",
     "For allergies: what reaction, and when.",
     "Drug history in the centre with six parts: prescribed; OTC; herbal; recreational; adherence; allergies (reaction and when).",
     ["Prescribed.", "OTC.", "Herbal.", "Recreational.", "Adherence.", "Allergies."],
     terms=["prescribed, OTC, herbal, recreational, adherence", "what reaction, when"],
     count=7, inward=True, centre={"label": "Drug history"},
     arms=spread([{"label": "Prescribed"}, {"label": "OTC"}, {"label": "Herbal"}, {"label": "Recreational"}, {"label": "Adherence"}, {"label": "Allergies", "note": "what, when"}]))

# u18-06
B.mk("u18-06", "pha-exam-principles", "process", "Before and during an examination",
     "Know your limits: refer unclear findings.",
     "A chain: consent, privacy, dignity, chaperone if needed; hand hygiene; general inspection; the relevant system, comparing both sides; document, including relevant normal findings.",
     ["Consent.", "Hand hygiene.", "Inspect.", "System.", "Document."],
     terms=["Consent, privacy, dignity and a chaperone", "hand hygiene", "general inspection", "Compare both sides"],
     kind="chain", end="document, incl. relevant normals",
     steps=[{"label": "Consent, chaperone"}, {"label": "Hand hygiene"}, {"label": "General inspection"}, {"label": "System", "note": "compare sides"}])

B.mk("u18-06", "pha-exam-scope", "radial", "Examinations within a pharmacist's scope",
     "Use calibrated, maintained equipment.",
     "Examinations in the centre with six types: otoscopy; throat; chest auscultation; skin; abdomen; cardiovascular signs and blood pressure, plus peak flow.",
     ["Ears.", "Throat.", "Chest.", "Skin.", "Abdomen.", "CV, BP, peak flow."],
     terms=["otoscopy", "chest auscultation", "peak flow", "blood pressure checks"],
     count=7, centre={"label": "Examine"},
     arms=spread([{"label": "Ears", "note": "otoscopy"}, {"label": "Throat"}, {"label": "Chest"}, {"label": "Skin"}, {"label": "Abdomen"}, {"label": "BP, peak flow"}]))

# u18-07
table("u18-07", "pha-vitals-ranges", "Adult vital signs (illustrative)",
      "Paediatric ranges differ: use age-appropriate tools.",
      "Six signs. Respiratory rate 12 to 20 (a rise is an early warning). SpO2 96% or above (88 to 92% for some with COPD). Heart rate 51 to 90. Systolic BP below 90 is concerning. Temperature 36.1 to 38.0 °C. Consciousness: ACVPU.",
      ["RR 12–20.", "SpO2 ≥ 96%.", "HR 51–90.", "SBP < 90 concern.", "Temp 36.1–38.0.", "ACVPU."],
      ["12 to 20 breaths", "96% or above", "88 to 92%", "51 to 90", "below 90 mmHg", "36.1 to 38.0°C", "ACVPU"],
      [("Respiratory rate", "12–20 /min"), ("SpO2", "≥ 96% (88–92% some COPD)"), ("Heart rate", "51–90 /min"), ("Systolic BP", "< 90 mmHg: concern"), ("Temperature", "36.1–38.0 °C"), ("Consciousness", "ACVPU: new confusion counts")])

row("u18-07", "pha-news2-bands", "NEWS2 response thresholds",
    "Escalate promptly and document.",
    "Three triggers: 3 in any single parameter needs urgent review; a total of 5 or more needs an urgent response; 7 or more is an emergency.",
    ["3 in one.", "5+.", "7+."],
    ["3 in any one parameter", "a total of 5 or more", "7 or more is an emergency"],
    [("3 in one parameter", "urgent review", "a3"), ("Total ≥ 5", "urgent response", "a2"), ("Total ≥ 7", "emergency", "bad")], rowH=130)

# u18-08
B.mk("u18-08", "pha-lithium-timing", "graph", "Why drug level timing matters: lithium",
     "Illustrative curve: lithium levels are taken 12 hours after the dose.",
     "Lithium concentration after a dose, rising to a peak at about 6 hours then falling. The standard sample is at 12 hours; a sample taken near the peak would read falsely high.",
     ["Peak early.", "Sample at 12 h.", "Too early reads high."],
     terms=["lithium 12 hours after dose", "trough or peak", "trends matter"],
     range={"x": [0, 24], "y": [0, 1.5]}, ticks=[[0, 6, 12, 18, 24], [0.5, 1.0]], grid=True, height=300,
     axisLabels=["hours after dose", "lithium mmol/L"], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "1.6*(exp(-0.035*x)-exp(-0.5*x))", "domain": [0, 24], "colour": "a1", "width": 3, "label": "level", "labelAt": [18, 0.95]}],
     points=[{"x": 6, "y": 1.22, "label": "peak: too early", "dy": -12, "colour": "bad"},
             {"x": 12, "y": 1.05, "label": "12-hour sample", "dy": 22, "colour": "good"}],
     marks=[{"x": 12, "to": 1.05}],
     checks=[{"type": "value", "expr": "1.6*(exp(-0.035*x)-exp(-0.5*x))", "x": 12, "between": [1.0, 1.1], "name": "12 h level"},
             {"type": "value", "expr": "1.6*(exp(-0.035*x)-exp(-0.5*x))", "x": 6, "between": [1.15, 1.3], "name": "peak"}])

table("u18-08", "pha-bloods-urgent", "Results that need urgent action",
      "Compare with the reference range and previous results: trends matter.",
      "Five results. Very high potassium; very low sodium; low neutrophils on clozapine or DMARDs; high INR; toxic drug levels.",
      ["K⁺ very high.", "Na⁺ very low.", "Neutrophils low.", "INR high.", "Toxic level."],
      ["very high potassium", "very low sodium", "low neutrophils on clozapine or DMARDs", "high INR", "toxic drug levels"],
      [("Potassium", "Very high"), ("Sodium", "Very low"), ("Neutrophils", "Low on clozapine or DMARD"), ("INR", "High"), ("Drug level", "Toxic")], colours=("a2",))

# u18-09
B.mk("u18-09", "pha-bias-fixes", "blocks", "Four biases and the fix",
     "Always ask about the \"can't miss\" diagnosis.",
     "Four biases: anchoring (first impression); premature closure (stopping once it fits); availability (recent cases); confirmation (only supporting evidence). Fix: diagnostic timeout, \"what else could this be?\", second opinion, safety net.",
     ["Anchoring.", "Premature closure.", "Availability.", "Confirmation.", "Fix: what else?"],
     terms=["Anchoring", "Premature closure", "Availability bias", "Confirmation bias", "what else could this be"],
     cols=4, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Anchoring", "note": "first impression", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Premature closure", "note": "stop once it fits", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Availability", "note": "seen recently", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Confirmation", "note": "only supporting", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Fix: timeout · \"what else could this be?\" · second opinion · safety net", "col": 0, "row": 1, "cs": 4, "colour": "good"}])

B.mk("u18-09", "pha-differential", "process", "Testing a differential",
     "Use NICE CKS to support differential diagnosis.",
     "A chain: form a differential; include can't-miss diagnoses; test with history, examination and investigations; safety net and follow up.",
     ["Differential.", "Can't miss.", "Test.", "Safety net."],
     terms=["differential diagnosis", "can't miss", "safety netting", "NICE CKS"],
     kind="chain", end="safety net and follow up",
     steps=[{"label": "Form differential"}, {"label": "Add can't-miss"}, {"label": "Test", "note": "history, exam, tests"}])

# u18-10
table("u18-10", "pha-write-well", "Prescription writing: write this, not that",
      "Brands matter for modified-release, narrow-margin and biological medicines.",
      "Four rules. Units: write \"units\" in full, not U. Micrograms: in full, not mcg or µg. No trailing zero: 5 mg, not 5.0 mg. Leading zero: 0.5 mg, not .5 mg.",
      ["units.", "micrograms.", "5 mg.", "0.5 mg."],
      ["\"units\" and \"micrograms\" in full", "no trailing zeros", "leading zeros", "Generic names"],
      [("units", "not U or IU"), ("micrograms", "not mcg or µg"), ("5 mg", "not 5.0 mg (reads as 50)"), ("0.5 mg", "not .5 mg (reads as 5)")], colours=("good",))

B.mk("u18-10", "pha-before-signing", "radial", "Before you sign",
     "Clear dose, frequency, route, duration and indication.",
     "Signing in the centre with four checks: allergies; interactions; renal function; dose checked in the BNF and SPC.",
     ["Allergies.", "Interactions.", "Renal.", "BNF dose."],
     terms=["Check allergies, interactions and renal function before signing", "duration and indication"],
     count=5, inward=True, centre={"label": "Before signing"},
     arms=spread([{"label": "Allergies"}, {"label": "Interactions"}, {"label": "Renal function"}, {"label": "Dose in BNF"}], 45))

# u18-11
B.mk("u18-11", "pha-rx-errors", "radial", "Common prescribing errors",
     "Avoid prescribing when tired or rushed; seek a second check.",
     "Prescribing error in the centre with five types: wrong dose (tenfold), frequency or formulation; missed allergy or interaction; inadequate monitoring; omissions and duplicates at transitions; no renal adjustment.",
     ["Wrong dose.", "Missed allergy.", "No monitoring.", "Transitions.", "Renal."],
     terms=["tenfold errors", "Missed allergies and interactions", "Inadequate monitoring", "duplicate therapy", "renal impairment without adjustment"],
     count=6, inward=True, centre={"label": "Rx error"},
     arms=spread([{"label": "Wrong dose", "note": "× 10"}, {"label": "Missed allergy"}, {"label": "No monitoring"}, {"label": "Omission, duplicate"}, {"label": "No renal adjustment"}]))

B.mk("u18-11", "pha-high-risk-a-pinch", "blocks", "High-risk medicines to know",
     "WHO Medication Without Harm; report near misses to LFPSE.",
     "Six high-risk medicines: anticoagulants; insulin; opioids; methotrexate; potassium; lithium.",
     ["Anticoagulants.", "Insulin.", "Opioids.", "Methotrexate.", "Potassium.", "Lithium."],
     terms=["anticoagulants, insulin, opioids, methotrexate, potassium, lithium", "Medication Without Harm"],
     cols=3, rows=2, cover=True, rowH=70,
     blocks=[{"label": "Anticoagulants", "col": 0, "row": 0, "colour": "a2"}, {"label": "Insulin", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Opioids", "col": 2, "row": 0, "colour": "a3"}, {"label": "Methotrexate", "col": 0, "row": 1, "colour": "a5"},
             {"label": "Potassium", "col": 1, "row": 1, "colour": "a4"}, {"label": "Lithium", "col": 2, "row": 1, "colour": "muted"}])

# u18-12
B.mk("u18-12", "pha-abx-decide", "decision-tree", "Does this person need an antibiotic?",
     "Explain why not when they aren't needed (TARGET).",
     "Likely bacterial and not self-limiting, using scoring tools? If no, no antibiotic: self-care and safety net. If yes, is it severe or high risk? If yes, immediate narrowest effective antibiotic. If no, consider a back-up prescription with clear advice.",
     ["Viral: none.", "Severe: immediate.", "Else back-up."],
     terms=["Many infections are viral or self-limiting", "back-up prescriptions", "narrowest effective antibiotic", "TARGET"],
     start="a", nodes={"a": {"q": "Likely bacterial, not self-limiting?", "yes": "b", "no": "none"},
                       "none": {"outcome": "No antibiotic; safety net", "tone": "good"},
                       "b": {"q": "Severe or high risk?", "yes": "now", "no": "backup"},
                       "now": {"outcome": "Narrowest effective, now", "tone": "warn"},
                       "backup": {"outcome": "Consider back-up Rx", "tone": "neutral"}})

row("u18-12", "pha-abx-prescribe-well", "Prescribing an antibiotic well",
    "Review cultures and switch or stop as results allow.",
    "Four elements: narrowest effective spectrum; right dose; shortest effective duration; documented indication and duration or review date.",
    ["Narrow.", "Right dose.", "Short.", "Documented."],
    ["narrowest effective antibiotic", "shortest effective duration", "Document indication and duration"],
    [("Narrowest", None, "a1"), ("Right dose", None, "a3"), ("Shortest", None, "a4"), ("Document", "indication, duration", "a5")])

# u18-13
B.mk("u18-13", "pha-remote-risks", "radial", "Risks of remote prescribing",
     "Online questionnaires can be \"gamed\".",
     "Remote prescribing in the centre with four risks: no examination and few non-verbal cues; identity, age and consent hard to verify; incomplete or inaccurate information; misuse and overuse.",
     ["No exam.", "Identity.", "Bad information.", "Misuse."],
     terms=["No physical examination", "Identity, age and consent", "gamed", "Misuse and overuse"],
     count=5, inward=True, centre={"label": "Remote Rx"},
     arms=spread([{"label": "No examination"}, {"label": "Identity, age"}, {"label": "Gamed answers"}, {"label": "Misuse"}], 45))

B.mk("u18-13", "pha-remote-highrisk", "blocks", "High-risk medicines remotely: robust safeguards",
     "Follow the multi-regulator high level principles and GPhC distance-selling guidance.",
     "Two panels. High-risk medicines: opioids, gabapentinoids, injectable weight-loss medicines. Safeguards needed: two-way consultation, independent verification, sharing with the GP, face-to-face when needed.",
     ["High-risk list.", "Safeguards."],
     terms=["opioids, gabapentinoids, injectable weight-loss medicines", "two-way consultation", "independent verification", "High level principles"],
     cols=2, rows=1, cover=True, rowH=150,
     blocks=[{"label": "High-risk remotely", "note": "opioids · gabapentinoids · injectable weight-loss", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Safeguards", "note": "two-way consult · verify independently · tell GP", "col": 1, "row": 0, "colour": "good"}])

# u18-14
B.mk("u18-14", "pha-rx-influences", "radial", "What influences prescribing",
     "Use independent evidence and declare conflicts of interest.",
     "Prescribing decision in the centre with five influences: evidence and guidelines; patients' expectations; colleagues and organisation; industry (ABPI Code); media and personal experience.",
     ["Evidence.", "Patients.", "Colleagues.", "Industry.", "Media."],
     terms=["Evidence and guidelines", "expectations, preferences", "ABPI Code of Practice", "Media and personal experience"],
     count=6, inward=True, centre={"label": "Prescribing choice"},
     arms=spread([{"label": "Evidence", "note": "NICE, SIGN"}, {"label": "Patients", "note": "expectations"}, {"label": "Colleagues", "note": "habits, budgets"}, {"label": "Industry", "note": "ABPI Code"}, {"label": "Media, experience"}]))

row("u18-14", "pha-manage-influence", "Managing influences",
    "Record your reasons when departing from the formulary.",
    "Four strategies: declare and manage conflicts of interest; use independent sources (NICE, BNF, SPS); explore expectations with ICE; audit and peer review your own patterns.",
    ["Declare.", "Independent sources.", "ICE.", "Audit."],
    ["conflicts of interest", "independent evidence sources", "audit and peer review"],
    [("Declare", "conflicts", "a2"), ("Independent sources", "NICE, BNF, SPS", "a1"), ("ICE", "explain reasoning", "a3"), ("Audit", "peer review", "a4")])

# u18-15
B.mk("u18-15", "pha-monitor-plan", "blocks", "Planning monitoring",
     "A test ordered but never reviewed gives false reassurance.",
     "Two columns. Effectiveness: symptoms, targets (BP, HbA1c), validated scales. Safety: adverse effects, U&Es, LFTs, FBC, levels, ECGs. Both: schedule, responsibilities, what the person watches for.",
     ["Effectiveness.", "Safety.", "Schedule and who."],
     terms=["Effectiveness", "Safety", "schedule and responsibilities", "false reassurance"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Effectiveness", "note": "symptoms, BP, HbA1c, scales", "col": 0, "row": 0, "colour": "good"},
             {"label": "Safety", "note": "ADRs, U&E, LFT, FBC, levels, ECG", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Schedule, who acts on results, what the person watches for", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

B.mk("u18-15", "pha-followup-flow", "process", "Follow-up after starting a medicine",
     "Shared care: accept only within competence.",
     "A chain: start; early review (for example blood pressure medicines in 2 to 4 weeks); regular review; stop medicines that aren't working or cause harm.",
     ["Start.", "2–4 weeks.", "Regular.", "Stop if not working."],
     terms=["2 to 4 weeks", "Shared care", "Stop medicines that aren't working"],
     kind="chain", end="stop if ineffective or harmful",
     steps=[{"label": "Start"}, {"label": "Early review", "note": "BP: 2–4 weeks"}, {"label": "Regular review"}])

# u18-16
B.mk("u18-16", "pha-case-structure", "process", "A structured approach to a prescribing case",
     "Reflect and record for revalidation.",
     "A chain: consider the patient (history, exam, tests, ICE); which strategy (none, lifestyle, referral, medicine); which medicine (evidence, safety, cost); negotiate (shared decision, safety net); review.",
     ["Patient.", "Strategy.", "Medicine.", "Negotiate.", "Review."],
     terms=["Consider the patient", "Which strategy", "Which medicine", "Negotiate", "Review"],
     kind="chain", end="monitoring and follow-up plan",
     steps=[{"label": "Patient", "note": "ICE"}, {"label": "Strategy", "note": "or no drug"}, {"label": "Medicine"}, {"label": "Negotiate"}, {"label": "Review"}])

table("u18-16", "pha-case-examples", "Three cases, three key decisions",
      "Check doses in the BNF.",
      "Three cases. UTI with penicillin allergy label: check pregnancy and eGFR; nitrofurantoin if eGFR adequate; safety net for upper UTI. Hypertension and gout on a thiazide: switch to a CCB or losartan (lowers urate). Type 2 diabetes with heart failure: SGLT2 inhibitor; check renal function and sick day rules.",
      ["UTI: nitrofurantoin.", "Gout + thiazide: switch.", "T2DM + HF: SGLT2i."],
      ["penicillin allergy label", "losartan lowers urate", "SGLT2 inhibitor per NICE", "safety net for upper UTI"],
      [("UTI, penicillin label", "Nitrofurantoin if eGFR OK; safety net"), ("Gout on a thiazide", "Switch: CCB or losartan"), ("T2DM + heart failure", "SGLT2 inhibitor; sick day rules")])

R = [("u18-10", "med-rx-anatomy", "Anatomy of a prescription"),
     ("u18-04", "med-calgary-cambridge", "Calgary–Cambridge"),
     ("u18-04", "med-neighbour", "Neighbour"),
     ("u18-06", "med-exam-sequence", "Examination order"),
     ("u18-07", "med-news2-worked", "NEWS2 worked"),
     ("u18-08", "med-lft-patterns", "LFT patterns"),
     ("u18-09", "med-dual-process", "Two modes of reasoning"),
     ("u18-09", "med-biases", "Cognitive biases"),
     ("u18-12", "med-abx-choice", "Choosing an antibiotic")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
