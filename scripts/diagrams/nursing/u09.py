"""Nursing u09: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u09")
B.reuse("u09-03", "nurs-abcde", "The ABCDE approach")
B.reuse("u09-05", "nurs-news2-response", "NEWS2: from score to response")
B.reuse("u09-05", "nurs-news2-spo2-scale1", "NEWS2 oxygen saturation, scale 1")
B.reuse("u09-06", "nurs-sepsis-six", "The Sepsis Six")
B.reuse("u09-07", "nurs-shock-types", "Four types of shock")
B.reuse("u09-12", "nurs-fast", "FAST: recognising a stroke")
B.reuse("u09-13", "nurs-aki-causes", "Where acute kidney injury starts")
B.reuse("u09-17", "nurs-adult-bls", "Adult basic life support, in order")
B.reuse("u09-25", "nurs-abcde", "The ABCDE approach")
B.mk("u09-08", "nurs-resp-failure-types", "decision-tree", "Type 1 or type 2 respiratory failure?",
     "Both types have a low PaO2; the carbon dioxide tells them apart. A high PaCO2 means the person isn't ventilating enough, and with acidosis that points to NIV rather than CPAP.",
     "A decision from the blood gas: is PaO2 below about 8 kPa? If not, this is not respiratory failure by this definition. If it is, is PaCO2 above about 6.5 kPa? If not, type 1 (hypoxaemic) failure from a gas exchange problem; if it is, type 2 (hypercapnic) failure from inadequate ventilation.",
     ["Respiratory failure means a low PaO2, below about 8 kPa.", "Type 1 (hypoxaemic): normal or low PaCO2, from problems with gas exchange such as pneumonia, pulmonary oedema, pulmonary embolism or ARDS; high-flow nasal oxygen or CPAP may be used.",
      "Type 2 (hypercapnic): PaCO2 above about 6.5 kPa, from inadequate ventilation such as a COPD exacerbation, exhaustion, opioid toxicity or neuromuscular weakness; NIV is used when there is acidosis."],
     terms=["Type 1", "hypoxaemic", "Type 2", "hypercapnic", "PaO2", "PaCO2", "8 kPa", "6.5 kPa", "gas exchange", "inadequate ventilation", "COPD", "CPAP", "NIV"],
     start="o2", nodes={"o2": {"q": "Is PaO2 below about 8 kPa?", "yes": "co2", "no": "none"},
                        "none": {"outcome": "Not respiratory failure by this definition: interpret against the oxygen given", "tone": "neutral"},
                        "co2": {"q": "Is PaCO2 above about 6.5 kPa?", "yes": "t2", "no": "t1"},
                        "t1": {"outcome": "Type 1 (hypoxaemic): gas exchange problem, e.g. pneumonia, PE; oxygen, high-flow or CPAP", "tone": "warn"},
                        "t2": {"outcome": "Type 2 (hypercapnic): inadequate ventilation, e.g. COPD, opioids; NIV if acidotic", "tone": "bad"}})

B.mk("u09-01", "nurs-chain-of-prevention", "process", "The chain of prevention",
     "Most in-hospital cardiac arrests follow hours of deterioration. Each link has to hold: a break anywhere, such as observations not taken or a call not answered, leads to avoidable arrests and deaths.",
     "A chain of five links: education of staff; monitoring with early warning scores; recognition of deterioration; a clear call for help; and an effective response from outreach or a medical emergency team.",
     ["Education: staff know what to look for and what to do.", "Monitoring: observations at the right frequency, with early warning scores.", "Recognition: abnormal values and trends are noticed.",
      "Call for help: a clear, structured escalation.", "Response: critical care outreach or a medical emergency team arrives and acts.", "A failure at any link leads to avoidable cardiac arrests."],
     terms=["chain of prevention", "education", "monitoring", "early warning scores", "recognition", "call for help", "response", "critical care outreach", "medical emergency teams"],
     kind="chain", end="a break at any link: avoidable arrests", expect=["Education", "Monitoring", "Recognition", "Call for help", "Response"],
     steps=[{"label": "Education", "note": "staff know the signs"},
            {"label": "Monitoring", "note": "obs and early warning scores"},
            {"label": "Recognition", "note": "values and trends noticed"},
            {"label": "Call for help", "note": "clear and structured"},
            {"label": "Response", "note": "outreach or emergency team"}])

B.mk("u09-02", "nurs-deterioration-signs", "blocks", "Signs of deterioration",
     "Respiratory rate is often the first observation to change. Soft signs come before the numbers move, and families often notice them first, so treat their concern as a trigger for review.",
     "Two groups. Physiological signs: rising respiratory rate, often first; rising heart rate; falling blood pressure; falling saturations or rising oxygen need; new confusion; less urine; cool, mottled peripheries; temperature change. Soft signs: not themselves, not eating or drinking, sleepier, new incontinence, agitation, new falls.",
     ["Physiological: rising respiratory rate (often earliest), rising heart rate, falling blood pressure, falling saturations or rising oxygen requirement, new confusion, reduced urine output, cool or mottled peripheries, temperature change.",
      "Soft signs: \"not themselves\", reluctance to eat or drink, increased sleepiness, new incontinence, agitation, new falls.", "Look at trends, not single values; never normalise an abnormal value without review."],
     terms=["Rising respiratory rate", "New confusion", "soft signs", "not themselves", "new incontinence", "Families and carers", "trends", "Martha's Rule"],
     cols=2, rows=1, cover=True, rowH=140, expect=["Physiological signs", "Soft signs"],
     blocks=[{"label": "Physiological signs", "col": 0, "row": 0, "note": "respiratory rate up (often first) · heart rate up · BP down · SpO₂ down or more O₂ needed · new confusion · less urine · cool, mottled skin · temperature change", "colour": "bad"},
             {"label": "Soft signs", "col": 1, "row": 0, "note": "\"not themselves\" · off food and drink · sleepier · new incontinence · agitation · new falls: families often notice first", "colour": "a3"}])

B.mk("u09-04", "nurs-ews-by-population", "blocks", "Which early warning score?",
     "Normal physiology differs between groups, so each needs its own score. NEWS2 is not validated in pregnancy or in children.",
     "Five boxes, one per population: NEWS2 for adults; PEWS for children, with age-specific charts; a maternity early warning score for pregnant and recently pregnant women; NEWTT2 for newborns; and RESTORE2 for care homes and community settings, with soft signs.",
     ["Adults: NEWS2.", "Children: PEWS, with age-specific charts (SPOT in England).", "Pregnant and recently pregnant women: a maternity early warning score (MEWS).", "Newborns: NEWTT2.", "Care homes and community: RESTORE2, including soft signs.",
      "Clinical concern overrides any score."],
     terms=["NEWS2", "PEWS", "MEWS", "NEWTT2", "RESTORE2", "age-specific", "pregnancy", "Clinical concern overrides the score"],
     cols=5, rows=1, cover=True, rowH=120, expect=["NEWS2", "PEWS", "MEWS", "NEWTT2", "RESTORE2"],
     blocks=[{"label": "NEWS2", "col": 0, "row": 0, "note": "adults", "colour": "a1"},
             {"label": "PEWS", "col": 1, "row": 0, "note": "children; age-specific charts", "colour": "a4"},
             {"label": "MEWS", "col": 2, "row": 0, "note": "pregnant and recently pregnant", "colour": "a2"},
             {"label": "NEWTT2", "col": 3, "row": 0, "note": "newborns", "colour": "a5"},
             {"label": "RESTORE2", "col": 4, "row": 0, "note": "care homes; with soft signs", "colour": "a3"}])

B.reuse("u09-09", "nurs-acs-response", "Responding to suspected acute coronary syndrome")
B.reuse("u09-09", "nurs-adverse-features", "Four adverse features in an arrhythmia")

B.mk("u09-10", "nurs-status-epilepticus", "process", "Treating status epilepticus",
     "A seizure lasting 5 minutes or more is status epilepticus. Timing everything from the start lets each step happen on time, and checking glucose catches a reversible cause.",
     "A chain of four steps: a seizure of 5 minutes or more, with airway protection, oxygen and a glucose check; first line, a benzodiazepine such as buccal midazolam or IV lorazepam; a repeat dose once if it continues, per protocol; second line, an IV anti-seizure medicine such as levetiracetam, phenytoin or valproate, with critical care input.",
     ["Status epilepticus: a seizure of 5 minutes or more, or repeated seizures without recovery.", "Protect the airway, give oxygen, check blood glucose, time everything.",
      "First line: a benzodiazepine (buccal midazolam in the community, IV lorazepam in hospital); may be repeated once.",
      "Second line: IV levetiracetam, phenytoin or sodium valproate; critical care if seizures continue."],
     terms=["5 minutes or more", "benzodiazepine", "buccal midazolam", "lorazepam", "repeated once", "levetiracetam", "phenytoin", "sodium valproate", "critical care", "blood glucose"],
     kind="chain", end="time everything from the start", expect=["5 minutes", "First line", "Repeat once", "Second line"],
     steps=[{"label": "5 minutes", "note": "airway, oxygen, glucose"},
            {"label": "First line", "note": "benzodiazepine: midazolam or lorazepam"},
            {"label": "Repeat once", "note": "if still seizing, per protocol"},
            {"label": "Second line", "note": "IV levetiracetam, phenytoin, valproate; critical care"}])

B.mk("u09-10", "nurs-secondary-brain-injury", "radial", "Preventing secondary brain injury",
     "After a brain injury, the injured brain is vulnerable to further damage. Keeping each of these within target is a core part of neurological care.",
     "Secondary brain injury in the centre, with six causes around it: hypoxia; hypotension; high or low CO2; fever; high or low glucose; and seizures.",
     ["Hypoxia.", "Hypotension.", "High or low CO2.", "Fever.", "Hypo- or hyperglycaemia.", "Seizures.", "Also for raised ICP: head up about 30 degrees in neutral alignment, nothing tight around the neck."],
     terms=["hypoxia", "hypotension", "CO2", "fever", "hyperglycaemia", "seizures", "secondary brain injury", "30 degrees"],
     count=7,
     centre={"label": "Secondary brain injury", "note": "keep each within target"},
     arms=[{"label": "Hypoxia", "dir": 0}, {"label": "Hypotension", "dir": 60},
           {"label": "CO₂ too high or low", "dir": 120}, {"label": "Fever", "dir": 180},
           {"label": "Glucose too high or low", "dir": 240}, {"label": "Seizures", "dir": 300}])

B.mk("u09-11", "nurs-chest-pain-red-flags", "blocks", "Four chest pain red flags",
     "Consider the life-threatening causes first. Their typical features differ, but presentations can be atypical, especially in women, older people and people with diabetes.",
     "Four boxes. Acute coronary syndrome: central crushing pain to arm, jaw or back, with sweating and nausea. Aortic dissection: sudden tearing pain to the back, with different blood pressures between arms. Pulmonary embolism: sudden pleuritic pain, breathlessness, tachycardia, hypoxia. Tension pneumothorax: tracheal deviation, absent breath sounds on one side, hypotension.",
     ["ACS: central crushing or heavy pain radiating to arm, jaw or back; sweating, nausea; often atypical in women, older people and diabetes.",
      "Aortic dissection: sudden severe tearing pain radiating to the back; blood pressure difference between arms; a surgical emergency.",
      "PE: sudden pleuritic pain, breathlessness, tachycardia, hypoxia, haemoptysis; recent surgery or immobility.",
      "Tension pneumothorax: rising breathlessness, tracheal deviation, absent breath sounds on one side, hypotension; immediate decompression."],
     terms=["Acute coronary syndrome", "Aortic dissection", "Pulmonary embolism", "Tension pneumothorax", "tearing", "pleuritic", "tracheal deviation", "12-lead ECG", "troponin"],
     cols=2, rows=2, cover=True, rowH=90, expect=["Acute coronary syndrome", "Aortic dissection", "Pulmonary embolism", "Tension pneumothorax"],
     blocks=[{"label": "Acute coronary syndrome", "col": 0, "row": 0, "note": "central crushing pain to arm, jaw or back; sweating, nausea", "colour": "bad"},
             {"label": "Aortic dissection", "col": 1, "row": 0, "note": "sudden tearing pain to the back; BP differs between arms", "colour": "a3"},
             {"label": "Pulmonary embolism", "col": 0, "row": 1, "note": "sudden pleuritic pain, breathless, fast pulse, hypoxia", "colour": "a5"},
             {"label": "Tension pneumothorax", "col": 1, "row": 1, "note": "trachea deviated; no breath sounds one side; low BP", "colour": "a1"}])

B.mk("u09-14", "nurs-fluid-bolus", "process", "Giving a fluid bolus",
     "Each bolus is a test: if the patient responds, they needed it; if signs of overload appear, stop. Haemorrhage needs blood and bleeding control, not litres of crystalloid.",
     "A cycle of three steps: assess for hypovolaemia; give 500 mL of crystalloid over less than 15 minutes (250 mL if at risk of overload); reassess the response and look for overload. If still needed after about 2,000 mL, seek expert help.",
     ["Assess: systolic BP below about 100, heart rate above about 90, capillary refill over 2 seconds, respiratory rate above 20, NEWS2 of 5 or more.",
      "Give: 500 mL crystalloid (sodium 130–154 mmol/L) over less than 15 minutes; 250 mL in heart failure or frailty.",
      "Reassess: heart rate, BP, refill, respiratory rate, urine, mental state, lactate; overload signs: crackles, falling saturations, raised JVP.",
      "After about 2,000 mL: seek expert help."],
     terms=["500 mL", "crystalloid", "less than 15 minutes", "reassess", "250 mL", "2,000 mL", "overload", "blood products"],
     kind="cycle", loop=True, centre="after ~2,000 mL: expert help", expect=["Assess", "Give 500 mL", "Reassess"],
     steps=[{"label": "Assess", "note": "BP, pulse, refill, RR, NEWS2"},
            {"label": "Give 500 mL", "note": "crystalloid in < 15 min (250 mL if at risk)"},
            {"label": "Reassess", "note": "response? overload?"}])
B.reuse("u09-14", "nurs-five-rs", "The 5 Rs of IV fluid prescribing (NICE)")

B.reuse("u09-15", "nurs-oxygen-devices", "Oxygen delivery devices")
B.mk("u09-15", "nurs-trach-vs-laryngectomy", "blocks", "Tracheostomy or laryngectomy?",
     "The difference decides where oxygen goes in an emergency. A laryngectomy patient is a neck breather only: the mouth and nose are no longer connected to the lungs.",
     "Two columns. Tracheostomy: the upper airway is still connected to the lungs; in an emergency give oxygen to both the face and the stoma. Laryngectomy: the upper airway is disconnected; the patient breathes only through the neck stoma, so oxygen and ventilation go to the stoma.",
     ["Tracheostomy: the upper airway is still connected; oxygen to face and stoma in an emergency.", "Laryngectomy: neck breather only; can't be oxygenated via the mouth; oxygen to the stoma.",
      "Bed-head signs say which the patient has; spare tubes and the emergency algorithm are at the bedside."],
     terms=["tracheostomy", "laryngectomy", "neck breather", "stoma", "bed-head signs", "upper airway"],
     cols=2, rows=1, cover=True, rowH=96, expect=["Tracheostomy", "Laryngectomy"],
     blocks=[{"label": "Tracheostomy", "col": 0, "row": 0, "note": "upper airway still connected: oxygen to the face and the stoma", "colour": "a4"},
             {"label": "Laryngectomy", "col": 1, "row": 0, "note": "neck breather only: mouth and nose don't reach the lungs; oxygen to the stoma", "colour": "bad"}])

B.mk("u09-16", "nurs-closed-loop", "process", "Closed-loop communication",
     "In an emergency, instructions to \"someone\" often go undone. Naming the person, hearing it repeated and hearing it confirmed closes the loop.",
     "A cycle of four steps: the leader gives a clear instruction to a named person; that person repeats it back; they carry it out; they confirm to the leader that it is done.",
     ["Instruct: the leader names the person and gives a clear instruction.", "Repeat back: the person repeats it, so errors are caught.", "Do it.", "Confirm: they tell the leader it is done."],
     terms=["Closed-loop communication", "named person", "repeats", "confirms when done", "leader"],
     kind="cycle", loop=True, centre="no instruction to \"someone\"", expect=["Instruct", "Repeat back", "Do", "Confirm"],
     steps=[{"label": "Instruct", "note": "\"Sam, give 500 mL saline\""},
            {"label": "Repeat back", "note": "\"500 mL saline, giving now\""},
            {"label": "Do", "note": "carry it out"},
            {"label": "Confirm", "note": "\"500 mL saline is running\""}])

B.mk("u09-16", "nurs-graded-assertiveness", "layers", "Graded assertiveness",
     "If a concern isn't acted on, say it again more strongly. Each step makes the risk harder to ignore.",
     "Three steps of rising strength: I am concerned; I am uncomfortable; this is unsafe.",
     ["\"I am concerned...\"", "\"I am uncomfortable...\"", "\"This is unsafe.\"", "Escalate with SBAR; speak up whatever the hierarchy."],
     terms=["graded assertiveness", "concerned", "uncomfortable", "unsafe", "SBAR"],
     shape="stack", count=3, expect=["I am concerned", "I am uncomfortable", "This is unsafe"], arrowLabel="say it more strongly",
     items=[{"label": "I am concerned", "detail": "name the worry and what you've seen", "colour": "a2"},
            {"label": "I am uncomfortable", "detail": "repeat it more firmly", "colour": "a3"},
            {"label": "This is unsafe", "detail": "stop: escalate now", "colour": "bad"}])

B.mk("u09-18", "nurs-post-rosc", "blocks", "Care after return of circulation",
     "After ROSC, reassess with ABCDE: the aim is to protect the brain and heart and find the cause, with targets set for oxygen, CO2, blood pressure, glucose and temperature.",
     "Four boxes following ABCDE: airway and breathing, secure airway, saturations 94–98%, normal CO2; circulation, 12-lead ECG looking for STEMI, blood pressure targets, IV access; disability, glucose control, avoid fever, treat seizures; then transfer to the catheter lab, intensive care or coronary care, and keep the family informed.",
     ["Airway and breathing: secure airway; SpO₂ 94–98%; normal CO2.", "Circulation: 12-lead ECG (STEMI needs urgent PCI); blood pressure targets; IV access; bloods.",
      "Disability: glucose control; avoid fever; treat seizures.", "Transfer: catheter lab, intensive care or coronary care; keep the family informed."],
     terms=["ROSC", "94–98%", "normal CO2", "12-lead ECG", "STEMI", "glucose control", "avoid fever", "seizures", "catheter lab"],
     cols=4, rows=1, cover=True, rowH=104, expect=["Airway and breathing", "Circulation", "Disability", "Transfer"],
     blocks=[{"label": "Airway and breathing", "col": 0, "row": 0, "note": "secure airway; SpO₂ 94–98%; normal CO₂", "colour": "a1"},
             {"label": "Circulation", "col": 1, "row": 0, "note": "12-lead ECG: STEMI? BP targets; IV access", "colour": "bad"},
             {"label": "Disability", "col": 2, "row": 0, "note": "glucose control; avoid fever; treat seizures", "colour": "a5"},
             {"label": "Transfer", "col": 3, "row": 0, "note": "cath lab, ICU or CCU; tell the family", "colour": "a4"}])

B.mk("u09-19", "nurs-levels-of-care", "layers", "Levels of care",
     "The levels describe the support a patient needs, not where they are. They set staffing: usually one nurse to one patient at level 3, and one to two at level 2.",
     "A stack of four levels: level 3, advanced respiratory support or two or more organs supported, intensive care, usually 1:1 nursing; level 2, single organ support or detailed observation, high dependency, usually 1:2; level 1, at risk of deterioration or stepped down, with outreach support; level 0, needs met on a normal ward.",
     ["Level 3: advanced respiratory support alone, or two or more organs supported; intensive care; usually 1:1.", "Level 2: single organ support or more detailed observation; high dependency; usually 1:2.",
      "Level 1: at risk of deterioration, or recently stepped down; extra monitoring or outreach.", "Level 0: needs met on a normal ward."],
     terms=["Level 0", "Level 1", "Level 2", "Level 3", "single organ support", "advanced respiratory support", "1:1", "1:2", "outreach"],
     shape="stack", count=4, expect=["Level 3", "Level 2", "Level 1", "Level 0"], arrowLabel="more support",
     items=[{"label": "Level 3", "detail": "advanced respiratory support, or 2+ organs: ICU, usually 1:1", "colour": "bad"},
            {"label": "Level 2", "detail": "single organ support or close observation: HDU, usually 1:2", "colour": "a3"},
            {"label": "Level 1", "detail": "at risk, or stepped down: ward with outreach", "colour": "a5"},
            {"label": "Level 0", "detail": "needs met on a normal ward", "colour": "good"}])

B.mk("u09-20", "nurs-rass", "layers", "The Richmond Agitation-Sedation Scale",
     "The aim is the lightest safe level of sedation, often around 0 to −2. Agitation is often pain: assess and treat pain before increasing sedation.",
     "A scale from +4 to −5: +4 combative; +3 very agitated; +2 agitated; +1 restless; 0 alert and calm; −1 drowsy; −2 light sedation; −3 moderate sedation; −4 deep sedation; −5 unrousable.",
     ["+4 combative; +3 very agitated; +2 agitated; +1 restless.", "0 alert and calm.", "−1 drowsy; −2 light sedation; −3 moderate sedation; −4 deep sedation; −5 unrousable.",
      "Aim for the lightest safe level; treat pain first."],
     terms=["Richmond Agitation-Sedation Scale", "RASS", "combative", "unrousable", "lightest safe level", "Analgesia first"],
     shape="stack", count=10, expect=["+4", "+3", "+2", "+1", "0", "−1", "−2", "−3", "−4", "−5"],
     items=[{"label": "+4", "detail": "combative", "colour": "bad"}, {"label": "+3", "detail": "very agitated", "colour": "bad"},
            {"label": "+2", "detail": "agitated", "colour": "a3"}, {"label": "+1", "detail": "restless", "colour": "a3"},
            {"label": "0", "detail": "alert and calm", "colour": "good"}, {"label": "−1", "detail": "drowsy", "colour": "a4"},
            {"label": "−2", "detail": "light sedation", "colour": "a4"}, {"label": "−3", "detail": "moderate sedation", "colour": "a1"},
            {"label": "−4", "detail": "deep sedation", "colour": "a5"}, {"label": "−5", "detail": "unrousable", "colour": "a5"}])

B.mk("u09-20", "nurs-vap-bundle", "radial", "The ventilator care bundle",
     "Each element reduces the risk of ventilator-associated pneumonia. A bundle works when every element is done for every patient, every day.",
     "Ventilator-associated pneumonia prevention in the centre, with four elements: head of bed raised 30 to 45 degrees; oral care such as toothbrushing; a daily sedation hold with a readiness-to-wean assessment; and subglottic secretion drainage where available.",
     ["Head of bed raised 30–45 degrees.", "Oral care, such as toothbrushing.", "Daily sedation hold and readiness-to-wean assessment.", "Subglottic secretion drainage where available."],
     terms=["Ventilator care bundle", "30–45 degrees", "oral care", "toothbrushing", "sedation holds", "readiness-to-wean", "subglottic secretion drainage"],
     count=5, inward=True,
     centre={"label": "Prevent ventilator pneumonia", "note": "every element, every day"},
     arms=[{"label": "Head up 30–45°", "dir": "top"},
           {"label": "Oral care", "note": "toothbrushing", "dir": "right"},
           {"label": "Daily sedation hold", "note": "ready to wean?", "dir": "bottom"},
           {"label": "Subglottic drainage", "note": "where available", "dir": "left"}])

B.mk("u09-21", "nurs-epidural-emergencies", "blocks", "Epidural warning signs",
     "Hypotension is common and follows a protocol. The other three are emergencies: new or worsening leg weakness, especially after the epidural is stopped, needs urgent escalation and imaging.",
     "Four boxes. Hypotension: common; follow the protocol. High block: numbness rising towards the chest or arms, difficulty breathing. Local anaesthetic toxicity: tingling around the mouth, tinnitus, confusion, seizures, arrhythmias. Epidural haematoma or abscess: new or worsening leg weakness or numbness, back pain, fever.",
     ["Hypotension: common; fluids or vasopressors per protocol.", "High block: numbness rising towards chest or arms; breathing difficulty: an emergency.",
      "Local anaesthetic toxicity: tingling around the mouth, tinnitus, confusion, seizures, arrhythmias: an emergency.",
      "Haematoma or abscess: new or worsening leg weakness or numbness, back pain, fever: urgent escalation and imaging."],
     terms=["Hypotension", "High block", "local anaesthetic toxicity", "tinnitus", "Epidural haematoma", "leg weakness", "Bromage score", "sensory block height"],
     cols=2, rows=2, cover=True, rowH=90, expect=["Hypotension", "High block", "Anaesthetic toxicity", "Haematoma or abscess"],
     blocks=[{"label": "Hypotension", "col": 0, "row": 0, "note": "common: follow the protocol", "colour": "a3"},
             {"label": "High block", "col": 1, "row": 0, "note": "numb towards chest or arms; hard to breathe", "colour": "bad"},
             {"label": "Anaesthetic toxicity", "col": 0, "row": 1, "note": "tingling lips, tinnitus, confusion, seizures, arrhythmia", "colour": "bad"},
             {"label": "Haematoma or abscess", "col": 1, "row": 1, "note": "new leg weakness or numbness; back pain; fever", "colour": "bad"}])

B.mk("u09-22", "nurs-cabcde", "process", "The trauma primary survey: <C>ABCDE",
     "Catastrophic external bleeding kills fastest, so in trauma it comes before the airway. Each step is treated as it is found.",
     "A chain of six steps: catastrophic haemorrhage, controlled with pressure, haemostatic dressings or a tourniquet; airway with cervical spine protection; breathing, looking for tension pneumothorax and open chest wounds; circulation, finding bleeding and giving blood; disability, GCS, pupils and glucose; exposure, a full look while keeping the patient warm.",
     ["<C> Catastrophic haemorrhage: direct pressure, haemostatic dressings, tourniquet.", "A: airway with cervical spine protection.", "B: tension pneumothorax, open chest wounds, flail chest.",
      "C: bleeding into chest, abdomen, pelvis, long bones; IV or IO access; blood products.", "D: GCS, pupils, glucose.", "E: full examination, preventing hypothermia."],
     terms=["Catastrophic haemorrhage", "tourniquet", "cervical spine protection", "tension pneumothorax", "blood products", "GCS", "hypothermia"],
     kind="chain", expect=["<C>", "A", "B", "C", "D", "E"],
     steps=[{"label": "<C>", "note": "stop catastrophic bleeding"}, {"label": "A", "note": "airway; protect the C-spine"},
            {"label": "B", "note": "tension pneumothorax? chest wounds?"}, {"label": "C", "note": "find bleeding; blood products"},
            {"label": "D", "note": "GCS, pupils, glucose"}, {"label": "E", "note": "expose; keep warm"}])

B.mk("u09-22", "nurs-lethal-triad", "process", "The lethal triad of trauma",
     "Each makes the others worse: cold blood clots poorly, poor clotting means more bleeding, and bleeding worsens shock and acidosis. Keeping the patient warm breaks the cycle at one point.",
     "A cycle of three linked problems: hypothermia impairs clotting; coagulopathy worsens bleeding and shock; acidosis from poor perfusion further impairs clotting and leads back to more cooling and bleeding.",
     ["Hypothermia: cold impairs the clotting enzymes.", "Coagulopathy: blood fails to clot, so bleeding continues.", "Acidosis: from poor perfusion; it further impairs clotting.",
      "Break the cycle: warm the patient, stop the bleeding, give blood products and early tranexamic acid."],
     terms=["lethal triad", "hypothermia", "acidosis", "coagulopathy", "keep the patient warm", "Tranexamic acid", "Major haemorrhage protocols"],
     kind="cycle", loop=True, centre="keep warm; stop bleeding", expect=["Hypothermia", "Coagulopathy", "Acidosis"],
     steps=[{"label": "Hypothermia", "note": "cold slows clotting"}, {"label": "Coagulopathy", "note": "bleeding continues"},
            {"label": "Acidosis", "note": "poor perfusion; clots worse"}])

B.mk("u09-23", "nurs-manchester-triage", "layers", "Manchester Triage System categories",
     "Each category has a target time to be seen by a clinician. Triage is a snapshot: patients are reassessed while they wait because conditions change.",
     "Five categories from most to least urgent, each with a target time: red, immediate, 0 minutes; orange, very urgent, 10 minutes; yellow, urgent, 60 minutes; green, standard, 120 minutes; blue, non-urgent, 240 minutes.",
     ["Red: immediate, 0 minutes.", "Orange: very urgent, 10 minutes.", "Yellow: urgent, 60 minutes.", "Green: standard, 120 minutes.", "Blue: non-urgent, 240 minutes.", "Reassess while patients wait."],
     terms=["Manchester Triage System", "Immediate", "Very urgent", "Urgent", "Standard", "Non-urgent", "0 minutes", "240 minutes", "reassessment"],
     shape="stack", count=5, expect=["Red: immediate", "Orange: very urgent", "Yellow: urgent", "Green: standard", "Blue: non-urgent"], arrowLabel="less urgent",
     items=[{"label": "Red: immediate", "detail": "seen at once (0 minutes)", "colour": "bad"},
            {"label": "Orange: very urgent", "detail": "within 10 minutes", "colour": "a3"},
            {"label": "Yellow: urgent", "detail": "within 60 minutes", "colour": "#ca8a04"},
            {"label": "Green: standard", "detail": "within 120 minutes", "colour": "good"},
            {"label": "Blue: non-urgent", "detail": "within 240 minutes", "colour": "#2563eb"}])

B.mk("u09-24", "nurs-methane", "blocks", "METHANE: reporting a major incident",
     "A structured message lets every agency build the same picture quickly. It is repeated as the situation changes.",
     "Seven boxes, one per letter: Major incident declared or on standby; Exact location; Type of incident; Hazards, present and potential; Access routes; Number and type of casualties; Emergency services present and required.",
     ["M: major incident declared (or standby).", "E: exact location.", "T: type of incident.", "H: hazards, present and potential.", "A: access routes and safe approaches.", "N: number and type of casualties.", "E: emergency services present and required."],
     terms=["METHANE", "xact location", "ype of incident", "azards", "safe approaches", "casualties", "mergency services"],
     cols=7, rows=1, cover=True, rowH=130, expect=["M", "E", "T", "H", "A", "N", "E"],
     blocks=[{"label": "M", "col": 0, "row": 0, "note": "major incident declared or standby", "colour": "bad"},
             {"label": "E", "col": 1, "row": 0, "note": "exact location", "colour": "a1"},
             {"label": "T", "col": 2, "row": 0, "note": "type of incident", "colour": "a5"},
             {"label": "H", "col": 3, "row": 0, "note": "hazards now and potential", "colour": "a3"},
             {"label": "A", "col": 4, "row": 0, "note": "access routes", "colour": "a4"},
             {"label": "N", "col": 5, "row": 0, "note": "number and type of casualties", "colour": "a2"},
             {"label": "E", "col": 6, "row": 0, "note": "emergency services there and needed", "colour": "a1"}])

B.mk("u09-24", "nurs-remove-remove-remove", "process", "Remove, Remove, Remove",
     "In a chemical incident, removing outer clothing takes away most of the contamination. Staff protect themselves first so they don't become casualties.",
     "A chain of three steps: remove yourself from the area; remove outer clothing; remove the substance from the skin.",
     ["Remove yourself from the affected area.", "Remove outer clothing.", "Remove the substance from the skin.", "Then decontamination, with staff protected."],
     terms=["Remove, Remove, Remove", "outer clothing", "substance from skin", "decontamination", "CBRN"],
     kind="chain", expect=["Remove yourself", "Remove clothing", "Remove it from skin"],
     steps=[{"label": "Remove yourself", "note": "from the affected area"}, {"label": "Remove clothing", "note": "outer layers"},
            {"label": "Remove it from skin", "note": "then decontaminate"}])

B.save()
