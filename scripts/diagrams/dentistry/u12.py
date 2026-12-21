"""Dentistry 12, professionalism, law and ethics."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("dentistry", "u12")
CS = ("a1", "a3", "a4", "a5", "a2", "muted")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def table(lesson, id, title, caption, alt, desc, terms, rows, colours=CS):
    blocks = []
    for r, (a, b) in enumerate(rows):
        c = colours[r % len(colours)]
        blocks += [{"label": a, "col": 0, "row": r, "colour": c}, {"label": b, "col": 1, "row": r, "colour": c}]
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
         cols=2, rows=len(rows), cover=True, rowH=54, narrowGrid=True, narrowRowH=66, blocks=blocks)


def row(lesson, id, title, caption, alt, desc, terms, items, rowH=120):
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=len(items), rows=1, cover=True, rowH=rowH,
         blocks=[{"label": l, **({"note": n} if n else {}), "col": i, "row": 0, "colour": c or CS[i % 6]} for i, (l, n, c) in enumerate(items)])


def chain(lesson, id, title, caption, alt, desc, terms, steps, end, kind="chain", endColour=None):
    B.mk(lesson, id, "process", title, caption, alt, desc, terms=terms, kind=kind, end=end,
         **({"endColour": endColour} if endColour else {}),
         steps=[{"label": l, **({"note": n} if n else {})} for l, n in steps])


def radial(lesson, id, title, caption, alt, desc, terms, centre, arms, inward=True, offset=45):
    B.mk(lesson, id, "radial", title, caption, alt, desc, terms=terms, count=len(arms) + 1, inward=inward,
         centre={"label": centre}, arms=spread([{"label": l, **({"note": n} if n else {})} for l, n in arms], offset))


def stack(lesson, id, title, caption, alt, desc, terms, items, arrow):
    B.mk(lesson, id, "layers", title, caption, alt, desc, terms=terms, shape="stack", count=len(items), arrowLabel=arrow,
         expect=[l for l, _ in items], items=[{"label": l, "detail": d, "colour": CS[i % 6]} for i, (l, d) in enumerate(items)])


# u12-01 GDC and standards
radial("u12-01", "dent-gdc-roles", "What the GDC does",
       "Its purpose is to protect patients and maintain public confidence.",
       "Centre: General Dental Council. Arms: sets standards; quality-assures education; keeps the register; investigates fitness to practise.",
       ["Standards.", "Education.", "Register.", "Fitness to practise."],
       ["General Dental Council", "protect patients", "registered"],
       "GDC", [("Sets standards", None), ("Quality-assures education", None), ("Keeps the register", None), ("Investigates concerns", "fitness to practise")])

table("u12-01", "dent-nine-principles", "The nine principles",
      "Standards for the Dental Team (2013): each principle has standards and guidance beneath it.",
      "Nine rows pairing number and principle: patients' interests first; communicate; consent; information; complaints; colleagues; knowledge and skills; raise concerns; personal behaviour.",
      ["Principles 1 to 9."],
      ["Put patients' interests first", "Obtain valid consent", "Raise concerns"],
      [("1 Patients' interests", "First"), ("2 Communicate", "Effectively"), ("3 Consent", "Valid"), ("4 Information", "Protect it"),
       ("5 Complaints", "Clear procedure"), ("6 Colleagues", "In patients' interests"), ("7 Skills", "Within knowledge"),
       ("8 Concerns", "Raise if at risk"), ("9 Behaviour", "Keep confidence")])

stack("u12-01", "dent-standards-structure", "How the standards are built",
      "Registrants must use their judgement to apply them.",
      "A stack: nine principles at the top; standards beneath each principle; guidance beneath the standards; the GDC uses them when judging fitness to practise.",
      ["Principles.", "Standards.", "Guidance."],
      ["Standards for the Dental Team", "fitness to practise", "judgement"],
      [("Principles", "nine, what patients can expect"), ("Standards", "must be met"), ("Guidance", "how to meet them")], "more detail")

# u12-02 team
table("u12-02", "dent-registrant-groups", "The registrant groups",
      "Each group has a defined scope; every member is accountable for their own practice.",
      "Rows: dental nurses, support care and decontamination; hygienists, periodontal disease and oral health education; therapists, as hygienists plus restorations and primary extractions; orthodontic therapists, orthodontics on prescription; technicians, appliances; clinical dental technicians, complete dentures to patients.",
      ["Nurse.", "Hygienist.", "Therapist.", "Ortho therapist.", "Technician.", "Clinical technician."],
      ["Dental nurses", "Dental hygienists", "Dental therapists", "Orthodontic therapists", "Clinical dental technicians"],
      [("Dental nurse", "Support care, decontamination"), ("Hygienist", "Periodontal care, education"), ("Therapist", "Plus fillings, primary extractions"),
       ("Orthodontic therapist", "Ortho on prescription"), ("Dental technician", "Makes appliances"), ("Clinical technician", "Complete dentures direct")])

stack("u12-02", "dent-scope-limits", "Two limits on what you do",
      "A task within the group's scope still needs personal training and competence.",
      "Nested limits: the group's Scope of Practice; within it, the individual's own training and competence; some tasks also need a dentist's prescription.",
      ["Scope.", "Competence.", "Prescription."],
      ["Scope of Practice", "training and competence", "prescription"],
      [("Scope of Practice", "what the group may do"), ("Own competence", "what you are trained for"), ("Prescription", "needed for some tasks")], "narrower")

chain("u12-02", "dent-direct-access", "A direct access visit",
      "Since 2013 patients can see hygienists and therapists without seeing a dentist first.",
      "A sequence: patient books a hygienist or therapist directly; treatment within their scope; anything outside scope; refer to a dentist.",
      ["Book directly.", "Treat in scope.", "Outside scope.", "Refer."],
      ["direct access", "outside their scope", "refer to a dentist"],
      [("Book hygienist or therapist", "no dentist first"), ("Treat within scope", None), ("Finds something outside scope", None)], "Refer to a dentist")

# u12-03 consent
radial("u12-03", "dent-consent-elements", "Valid consent",
       "Consent is an ongoing process: patients can withdraw it at any time.",
       "Centre: valid consent. Arms: voluntary, free from pressure; informed; capacity; ongoing, can be withdrawn.",
       ["Voluntary.", "Informed.", "Capacity.", "Ongoing."],
       ["voluntary", "informed", "capacity", "ongoing process"],
       "Valid consent", [("Voluntary", "no pressure"), ("Informed", None), ("Capacity", None), ("Ongoing", "can withdraw")])

table("u12-03", "dent-montgomery-ruling", "Montgomery v Lanarkshire (2015)",
      "This shifted consent from what doctors thought appropriate to what patients need to know.",
      "Two rows: material risks, which a reasonable person or this patient would think significant; reasonable alternatives, including no treatment.",
      ["Material risks.", "Alternatives."],
      ["Montgomery v Lanarkshire Health Board", "material risks", "alternatives"],
      [("Material risks", "Significant to a reasonable person or this patient"), ("Alternatives", "Reasonable options, incl. none")])

radial("u12-03", "dent-options-discussion", "What to explain",
       "Use plain language, check understanding and record the decision.",
       "Centre: the options discussion. Arms: options including no treatment; benefits; risks; likely outcomes; costs, NHS or private.",
       ["Options.", "Benefits.", "Risks.", "Outcomes.", "Costs."],
       ["no treatment", "costs", "plain language"],
       "Discuss", [("Options", "incl. no treatment"), ("Benefits", None), ("Risks", None), ("Likely outcomes", None), ("Costs", "NHS or private")])

# u12-04 capacity
stack("u12-04", "dent-mca-principles", "Five principles of the MCA",
      "Mental Capacity Act 2005, England and Wales, age 16 and over.",
      "A list: assume capacity; give all practicable help; an unwise decision is not incapacity; act in best interests; choose the least restrictive option.",
      ["Assume.", "Help.", "Unwise.", "Best interests.", "Least restrictive."],
      ["Mental Capacity Act 2005", "assume capacity", "unwise decision", "least restrictive"],
      [("Assume capacity", "unless shown otherwise"), ("Practicable help", "before deciding they cannot"), ("Unwise ≠ incapable", None),
       ("Best interests", "if capacity lacking"), ("Least restrictive", None)], "in order")

chain("u12-04", "dent-mca-capacity-test", "The capacity test",
      "Capacity is decision-specific and time-specific.",
      "A sequence: is there an impairment of the mind or brain; can the person understand, retain, use or weigh, and communicate; failing any one because of the impairment means they lack capacity for this decision.",
      ["Impairment?", "Four abilities.", "Fails one: lacks capacity."],
      ["understand", "retain", "communicate", "decision-specific"],
      [("Impairment of mind or brain?", None), ("Understand, retain", None), ("Use or weigh, communicate", None)], "Fails any one: lacks capacity for this decision", endColour="bad")

radial("u12-04", "dent-best-interests", "Deciding in best interests",
       "Decisions and reasoning should be recorded.",
       "Centre: best interests. Arms: past and present wishes; beliefs and values; consult carers and family; a lasting power of attorney if it covers the decision; an IMCA for serious treatment with no one to consult.",
       ["Wishes.", "Values.", "Consult.", "LPA.", "IMCA."],
       ["best interests", "lasting power of attorney", "Independent Mental Capacity Advocate"],
       "Best interests", [("Wishes", "past and present"), ("Beliefs, values", None), ("Carers, family", "consult"), ("LPA", "if it covers it"), ("IMCA", "no one to consult")])

# u12-05 concerns and candour
chain("u12-05", "dent-raising-concerns", "Where to raise a concern",
      "The duty overrides personal or professional loyalties.",
      "A sequence of escalation: manager or practice owner; commissioners; Care Quality Commission; General Dental Council.",
      ["Manager.", "Commissioner.", "CQC.", "GDC."],
      ["raise concerns", "Care Quality Commission", "practice owner"],
      [("Manager or practice owner", "first where appropriate"), ("Commissioners", None), ("CQC", None)], "GDC", kind="sequence")

table("u12-05", "dent-candour-types", "Two duties of candour",
      "Saying sorry is not an admission of legal liability.",
      "Two columns. Professional duty: all registrants, when something goes wrong, explain, apologise, put right. Statutory duty: CQC-registered providers in England, regulation 20, notifiable safety incident, apology and written follow-up.",
      ["Professional.", "Statutory."],
      ["professional duty of candour", "statutory duty of candour", "notifiable safety incident"],
      [("Professional", "Statutory"), ("All registrants", "CQC-registered providers"), ("Explain, apologise", "Regulation 20 notification"), ("Put right", "Written follow-up")])

chain("u12-05", "dent-candour-steps", "When something goes wrong",
      "Be open and honest when treatment causes, or could cause, harm or distress.",
      "A sequence: tell the patient; explain what happened; apologise; put matters right where possible.",
      ["Tell.", "Explain.", "Apologise.", "Put right."],
      ["explain what happened", "apologise", "put matters right"],
      [("Tell the patient", None), ("Explain what happened", None), ("Apologise", "not admitting liability")], "Put matters right", endColour="good")

# u12-06 FtP
radial("u12-06", "dent-fit-to-practise", "Fit to practise",
       "The purpose is to protect the public, not to punish.",
       "Centre: fitness to practise. Arms: skills; knowledge; health; character.",
       ["Skills.", "Knowledge.", "Health.", "Character."],
       ["fit to practise", "skills", "character"],
       "Fit to practise", [("Skills", None), ("Knowledge", None), ("Health", None), ("Character", None)])

chain("u12-06", "dent-ftp-process", "The fitness to practise process",
      "Interim orders can restrict practice during an investigation if the public is at risk.",
      "A sequence: concern received; initial assessment; investigation; case examiners close, advise, warn, agree undertakings or refer; Practice Committee hearing.",
      ["Concern.", "Assessment.", "Investigation.", "Case examiners.", "Hearing."],
      ["Case examiners", "Practice Committee", "Interim orders"],
      [("Concern received", None), ("Initial assessment", None), ("Investigation", None), ("Case examiners", "close, advise, warn, undertakings")], "Practice Committee hearing", kind="sequence")

stack("u12-06", "dent-ftp-sanctions", "Practice Committee sanctions",
      "Sanctions must be proportionate and chosen to protect the public.",
      "Increasing severity: no action; reprimand; conditions on practice; suspension; erasure from the register.",
      ["No action.", "Reprimand.", "Conditions.", "Suspension.", "Erasure."],
      ["reprimand", "conditions", "suspend", "erase"],
      [("No action", None), ("Reprimand", None), ("Conditions", "on practice"), ("Suspension", None), ("Erasure", "removed from register")], "more severe")

# u12-07 records
radial("u12-07", "dent-good-records", "Good records are",
       "Alterations are clearly marked and dated, never erased.",
       "Centre: good records. Arms: accurate; contemporaneous; legible; dated; attributable.",
       ["Accurate.", "Contemporaneous.", "Legible.", "Dated.", "Attributable."],
       ["accurate", "contemporaneous", "legible", "attributable"],
       "Records", [("Accurate", None), ("Contemporaneous", "made at the time"), ("Legible", None), ("Dated", None), ("Attributable", None)])

table("u12-07", "dent-record-contents", "What goes in the record",
      "Poor records are a frequent weakness in complaints and fitness to practise cases.",
      "Rows: medical and dental history; examination and radiographs with reports; diagnosis and options discussed; consent; treatment, materials and local anaesthetic; advice and recall interval.",
      ["History.", "Findings.", "Options.", "Consent.", "Treatment.", "Recall."],
      ["medical and dental history", "consent", "recall interval"],
      [("History", "Medical and dental"), ("Findings", "Exam, radiograph reports"), ("Diagnosis", "Options discussed"), ("Consent", "Recorded"),
       ("Treatment", "Materials, LA used"), ("Advice", "Recall interval")])

table("u12-07", "dent-data-deadlines", "Data protection deadlines",
      "Health data are special category personal data under the UK GDPR.",
      "Two rows: subject access request, answered within one month, usually free; serious breach with risk to individuals, report to the ICO within 72 hours.",
      ["SAR one month.", "Breach 72 hours."],
      ["subject access request", "one month", "72 hours", "Information Commissioner's Office"],
      [("Subject access request", "Within one month, usually free"), ("Serious data breach", "ICO within 72 hours")])

# u12-08 complaints
table("u12-08", "dent-complaint-routes", "Complaint routes",
      "Serious fitness to practise concerns go to the GDC.",
      "Two columns. NHS in England: practice or commissioner, acknowledged in 3 working days, made within 12 months, then Parliamentary and Health Service Ombudsman. Private: practice, then Dental Complaints Service.",
      ["NHS.", "Private."],
      ["Parliamentary and Health Service Ombudsman", "Dental Complaints Service", "3 working days", "12 months"],
      [("NHS (England)", "Private"), ("Practice or commissioner", "Practice first"), ("Acknowledge in 3 working days", "Local resolution"), ("Then the Ombudsman", "Dental Complaints Service")])

chain("u12-08", "dent-complaint-response", "Responding to a complaint",
      "Avoid defensiveness; seek indemnity advice for serious complaints.",
      "A sequence: listen and acknowledge feelings; investigate facts and records; respond in writing, explain and apologise where appropriate; say what will be done and learn as a team.",
      ["Listen.", "Investigate.", "Respond.", "Learn."],
      ["Listen", "investigate", "respond in writing", "apologise"],
      [("Listen, acknowledge", None), ("Investigate", "facts, records"), ("Respond in writing", "explain, apologise")], "Say what will change; learn", endColour="good")

radial("u12-08", "dent-complaint-causes", "Why complaints arise",
       "Most complaints arise from communication problems.",
       "Centre: complaints. Arms: communication problems; unexpected costs; unexpected outcomes.",
       ["Communication.", "Costs.", "Outcomes."],
       ["communication", "unexpected costs"],
       "Complaints", [("Communication", "the most common"), ("Unexpected costs", None), ("Unexpected outcomes", None)], offset=0)

# u12-09 governance
radial("u12-09", "dent-governance-parts", "Parts of clinical governance",
       "Scally and Donaldson (1998): accountable for continuously improving quality.",
       "Centre: clinical governance. Arms: clinical audit; risk management; training and CPD; evidence-based practice; patient involvement; information governance; complaints.",
       ["Audit.", "Risk.", "CPD.", "Evidence.", "Patients.", "Information.", "Complaints."],
       ["clinical audit", "risk management", "evidence-based practice", "information governance"],
       "Clinical governance", [("Audit", None), ("Risk management", None), ("Training, CPD", None), ("Evidence-based", None),
                               ("Patient involvement", None), ("Information", None), ("Complaints", None)])

chain("u12-09", "dent-audit-loop", "The audit loop",
      "Re-auditing closes the loop.",
      "A sequence: choose a topic; set standards; collect data; compare with the standard; make changes; re-audit.",
      ["Topic.", "Standards.", "Data.", "Compare.", "Change.", "Re-audit."],
      ["Clinical audit", "set standards", "re-audit"],
      [("Choose topic", "e.g. radiograph quality"), ("Set standards", None), ("Collect data", None), ("Compare", None), ("Make changes", None)], "Re-audit: close the loop", endColour="good")

radial("u12-09", "dent-cqc-questions", "CQC's five key questions",
       "Practices in England register with the CQC and are inspected against fundamental standards.",
       "Centre: is the service. Arms: safe; effective; caring; responsive; well-led.",
       ["Safe.", "Effective.", "Caring.", "Responsive.", "Well-led."],
       ["Care Quality Commission", "safe", "responsive", "well-led"],
       "Is it…", [("Safe", None), ("Effective", None), ("Caring", None), ("Responsive", None), ("Well-led", None)])

# u12-10 EBD
radial("u12-10", "dent-ebd-triad", "Evidence-based dentistry",
       "Sackett (1996): conscientious, explicit, judicious use of current best evidence.",
       "Centre: the decision. Arms: best research evidence; clinical expertise; patients' values and preferences.",
       ["Evidence.", "Expertise.", "Patient values."],
       ["best research evidence", "clinical expertise", "patients' values and preferences"],
       "Decision", [("Research evidence", None), ("Clinical expertise", None), ("Patient values", None)], offset=0)

stack("u12-10", "dent-evidence-hierarchy", "Strength of evidence for treatment",
      "Critical appraisal checks whether studies are valid and applicable.",
      "From strongest: systematic reviews and meta-analyses of RCTs; randomised controlled trials; cohort studies; case-control studies; case series; expert opinion.",
      ["Reviews.", "RCTs.", "Cohort.", "Case-control.", "Case series.", "Opinion."],
      ["Systematic reviews and meta-analyses", "randomised controlled trials", "cohort studies", "expert opinion"],
      [("Systematic reviews", "meta-analyses of RCTs"), ("RCTs", None), ("Cohort studies", None), ("Case-control", None), ("Case series", None), ("Expert opinion", None)], "weaker")

table("u12-10", "dent-pico", "Framing a question with PICO",
      "Example: does fluoride varnish reduce caries in children?",
      "Rows: P, patient or problem; I, intervention; C, comparison; O, outcome.",
      ["P.", "I.", "C.", "O."],
      ["PICO", "Intervention", "Comparison", "Outcome"],
      [("P: Patient", "Children"), ("I: Intervention", "Fluoride varnish"), ("C: Comparison", "No varnish"), ("O: Outcome", "New caries")])

# u12-11 safeguarding adults
radial("u12-11", "dent-safeguarding-principles", "Six safeguarding principles",
       "Care Act 2014; Making Safeguarding Personal involves the adult.",
       "Centre: adult safeguarding. Arms: empowerment; prevention; proportionality; protection; partnership; accountability.",
       ["Empowerment.", "Prevention.", "Proportionality.", "Protection.", "Partnership.", "Accountability."],
       ["empowerment", "proportionality", "partnership", "accountability"],
       "Care Act 2014", [("Empowerment", None), ("Prevention", None), ("Proportionality", None), ("Protection", None), ("Partnership", None), ("Accountability", None)], offset=0)

table("u12-11", "dent-adult-abuse-signs", "Signs a dental team may see",
      "Record what is said and seen; avoid leading questions.",
      "Rows: unexplained facial or oral injuries, physical abuse; poor hygiene in a dependent person, neglect; missed appointments; denture loss; carer refuses to leave, controlling behaviour.",
      ["Injuries.", "Poor hygiene.", "Missed visits.", "Denture loss.", "Carer stays."],
      ["unexplained facial or oral injuries", "missed appointments", "denture loss"],
      [("Unexplained injuries", "Physical abuse?"), ("Poor hygiene, dependent", "Neglect?"), ("Missed appointments", "Pattern"), ("Denture loss", "Neglect?"), ("Carer won't leave", "Control?")])

chain("u12-11", "dent-adult-safeguarding-response", "Responding to adult abuse",
      "Sharing without consent is justified if others are at risk or the adult lacks capacity.",
      "A sequence: listen and record; discuss with the safeguarding lead; immediate risk means police; otherwise refer to adult social care, ideally with consent.",
      ["Listen, record.", "Lead.", "Police if immediate.", "Adult social care."],
      ["safeguarding lead", "police", "adult social care"],
      [("Listen, record", "no leading questions"), ("Safeguarding lead", None), ("Immediate risk?", "police or 999")], "Refer to adult social care")

# u12-12 EDI
radial("u12-12", "dent-protected-characteristics", "Nine protected characteristics",
       "Equality Act 2010.",
       "Centre: protected characteristics. Arms: age; disability; gender reassignment; marriage and civil partnership; pregnancy and maternity; race; religion or belief; sex; sexual orientation.",
       ["Nine characteristics."],
       ["Equality Act 2010", "protected characteristics", "gender reassignment"],
       "Equality Act", [("Age", None), ("Disability", None), ("Gender reassignment", None), ("Marriage, partnership", None), ("Pregnancy, maternity", None),
                        ("Race", None), ("Religion, belief", None), ("Sex", None), ("Sexual orientation", None)], offset=0)

table("u12-12", "dent-discrimination-types", "Direct or indirect",
      "Service providers must also make reasonable adjustments for disabled people.",
      "Two rows: direct, treating someone less favourably because of a characteristic; indirect, a policy for everyone that disadvantages a group without justification.",
      ["Direct.", "Indirect."],
      ["Direct discrimination", "Indirect discrimination", "reasonable adjustments"],
      [("Direct", "Less favourable treatment"), ("Indirect", "Blanket policy, group disadvantaged")])

table("u12-12", "dent-reasonable-adjustments", "Reasonable adjustments",
      "Oral disease is more common in deprived areas and other disadvantaged groups.",
      "Rows pairing need and adjustment: wheelchair, step-free access; anxiety or disability, longer appointment; autism, quieter time; hearing loss, hearing loop; limited English, professional interpreter.",
      ["Access.", "Time.", "Quiet.", "Loop.", "Interpreter."],
      ["step-free access", "longer appointments", "hearing loops", "interpreters"],
      [("Wheelchair user", "Step-free access"), ("Needs more time", "Longer appointment"), ("Autistic patient", "Quieter time"), ("Hearing loss", "Hearing loop"), ("Limited English", "Professional interpreter")])

# u12-13 H&S
table("u12-13", "dent-hs-laws", "Health and safety law in practice",
      "Employers must protect staff and others so far as reasonably practicable.",
      "Rows: Health and Safety at Work Act 1974, general duty; COSHH 2002, disinfectants, mercury; RIDDOR 2013, reporting injuries; IRR17 and IR(ME)R, radiation; HTM 01-05, decontamination; Sharps Regulations 2013.",
      ["HSWA.", "COSHH.", "RIDDOR.", "IRR17.", "HTM 01-05.", "Sharps."],
      ["COSHH", "RIDDOR", "HTM 01-05", "Sharp Instruments"],
      [("HSWA 1974", "General duty"), ("COSHH 2002", "Chemicals, mercury"), ("RIDDOR 2013", "Report injuries"), ("IRR17, IR(ME)R", "Radiation"),
       ("HTM 01-05", "Decontamination"), ("Sharps Regs 2013", "Safer sharps")])

chain("u12-13", "dent-decontamination-cycle", "Instrument decontamination",
      "HTM 01-05 sets the standards in England.",
      "A sequence: cleaning; inspection; sterilisation; storage, before reuse.",
      ["Clean.", "Inspect.", "Sterilise.", "Store."],
      ["decontamination", "sterilisation", "inspection"],
      [("Clean", None), ("Inspect", None), ("Sterilise", None)], "Store for reuse", endColour="good")

chain("u12-13", "dent-needlestick", "After a needlestick injury",
      "Staff exposed to blood should be vaccinated against hepatitis B.",
      "A sequence: encourage bleeding; wash; report; urgent occupational health advice.",
      ["Bleed.", "Wash.", "Report.", "Occupational health."],
      ["needlestick", "encourage bleeding", "occupational health"],
      [("Encourage bleeding", None), ("Wash", None), ("Report", None)], "Urgent occupational health advice", endColour="bad")

# u12-14 CPD
B.mk("u12-14", "dent-cpd-hours", "barchart", "Verifiable CPD hours per five-year cycle",
     "At least 10 hours must be done in every two consecutive years.",
     "Bar chart: dentists 100 hours; hygienists (with therapists, orthodontic therapists and clinical dental technicians) 75; nurses (with dental technicians) 50.",
     ["Dentists 100.", "Hygienists and therapists 75.", "Nurses and technicians 50."],
     terms=["verifiable CPD", "100 hours", "75 hours", "50 hours"],
     categories=["dentist", "hygienist", "nurse"], values=[100, 75, 50], range={"y": [0, 100]}, ticks=[25, 50, 75, 100],
     axisLabels=["registrant group", "hours"], checks=[{"type": "mode", "value": "dentist", "name": "dentists need the most hours"}])

chain("u12-14", "dent-cpd-cycle", "Planning meaningful CPD",
      "Reflect on learning rather than collecting hours.",
      "A sequence: personal development plan; activities linked to development outcomes; reflect on change to practice; annual statement of hours.",
      ["PDP.", "Activities.", "Reflect.", "Annual statement."],
      ["personal development plan", "development outcomes", "annual statement", "reflect"],
      [("Personal development plan", None), ("Linked activities", "development outcomes"), ("Reflect", "how practice changes")], "Annual statement")

radial("u12-14", "dent-cpd-topics", "Recommended CPD topics",
       "CPD should also address gaps found through audit, feedback or complaints.",
       "Centre: recommended topics. Arms: medical emergencies; decontamination; radiography; legal and ethical; complaints handling; oral cancer detection; safeguarding.",
       ["Seven topics."],
       ["medical emergencies", "oral cancer early detection", "safeguarding"],
       "Recommended", [("Medical emergencies", None), ("Decontamination", None), ("Radiography", None), ("Legal, ethical", None),
                       ("Complaints", None), ("Oral cancer", None), ("Safeguarding", None)])

# u12-15 ethics
table("u12-15", "dent-four-principles", "Four ethical principles",
      "Beauchamp and Childress.",
      "Rows: autonomy, informed decisions; beneficence, act in best interests; non-maleficence, avoid harm; justice, fair distribution.",
      ["Autonomy.", "Beneficence.", "Non-maleficence.", "Justice."],
      ["Autonomy", "Beneficence", "Non-maleficence", "Justice"],
      [("Autonomy", "Informed choice"), ("Beneficence", "Best interests"), ("Non-maleficence", "Avoid harm"), ("Justice", "Fair resources")])

table("u12-15", "dent-veneer-dilemma", "Veneers on healthy teeth",
      "Autonomy does not oblige a dentist to cause unjustified harm.",
      "Rows: autonomy, the patient wants them; non-maleficence, sound enamel destroyed; beneficence, less invasive options such as whitening; resolution, explain honestly and record reasoning.",
      ["Autonomy.", "Harm.", "Alternatives.", "Resolution."],
      ["veneers", "less invasive", "documenting reasoning"],
      [("Autonomy", "Patient asks"), ("Non-maleficence", "Healthy enamel lost"), ("Beneficence", "Less invasive options"), ("Resolve", "Explain, document")])

radial("u12-15", "dent-ethical-pressures", "Pressures on ethical care",
       "GDC principle 1: put patients' interests first.",
       "Centre: ethical pressures. Arms: cosmetic and social media demand; business pressure to overtreat; steering towards private care; requests for harmful treatment.",
       ["Cosmetic.", "Business.", "Private steering.", "Harmful requests."],
       ["Cosmetic", "Business pressures", "overtreatment"],
       "Pressures", [("Social media", "cosmetic demand"), ("Business", "overtreatment"), ("Private steering", None), ("Harmful requests", None)])

B.save()
