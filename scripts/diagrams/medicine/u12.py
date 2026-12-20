"""Medicine school 12, professional practice, prescribing and population health."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u12")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u12-01 GMP
B.mk("u12-01", "med-gmp-domains", "blocks", "Good medical practice: four domains",
     "\"You must\" marks an overriding duty; \"you should\" a duty that may not apply in every situation.",
     "Four domains of the GMC's Good medical practice (2024): knowledge, skills and development; patients, partnership and communication; colleagues, culture and safety; trust and professionalism.",
     ["Knowledge, skills, development.", "Patients, partnership, communication.", "Colleagues, culture, safety.", "Trust and professionalism."],
     terms=["Good medical practice", "knowledge, skills and development", "patients, partnership and communication", "colleagues, culture and safety", "trust and professionalism"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Knowledge, skills and development", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Patients, partnership and communication", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Colleagues, culture and safety", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Trust and professionalism", "col": 1, "row": 1, "colour": "a4"}])

B.mk("u12-01", "med-student-concerns", "radial", "What raises fitness to practise concerns in students",
     "Health problems are not misconduct, but not seeking help can become one.",
     "Concerns in the centre with six arms: dishonesty (plagiarism, falsifying records or signatures); persistent lateness or absence and not engaging with feedback; social media posts about patients; discrimination, bullying or harassment; undeclared cautions or convictions; health problems without seeking help.",
     ["Dishonesty.", "Lateness, absence.", "Social media.", "Bullying.", "Undeclared convictions.", "Unmanaged health."],
     terms=["Dishonesty", "plagiarism", "Persistent lateness", "social media", "Criminal cautions and convictions", "bullying"],
     count=7, centre={"label": "Fitness to practise", "note": "student"},
     arms=spread([{"label": "Dishonesty", "note": "plagiarism, signatures"}, {"label": "Lateness, absence"}, {"label": "Social media"},
                  {"label": "Bullying, discrimination"}, {"label": "Convictions", "note": "must declare"}, {"label": "Health", "note": "seek help"}]))

# u12-02 Ethics
B.mk("u12-02", "med-ethical-theories", "blocks", "Four ways to reason about right and wrong",
     "Most clinicians draw on several.",
     "Four theories. Consequentialism: judge by outcomes, the greatest overall benefit. Deontology: judge by duties and rules, such as never lying. Virtue ethics: what would a good, honest, compassionate doctor do? Casuistry: reason from agreed paradigm cases.",
     ["Consequentialism: outcomes.", "Deontology: duties.", "Virtue: character.", "Casuistry: cases."],
     terms=["Consequentialism", "Deontology", "Virtue ethics", "Casuistry", "paradigm cases"],
     cols=4, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Consequentialism", "note": "judge by outcomes", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Deontology", "note": "duties and rules", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Virtue ethics", "note": "what would a good doctor do?", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Casuistry", "note": "from paradigm cases", "col": 3, "row": 0, "colour": "a4"}])

B.mk("u12-02", "med-ethics-steps", "process", "Working through an ethical case",
     "When it remains hard, ask a senior or a clinical ethics committee.",
     "A chain: clarify the facts (situation, prognosis, options); establish the patient's wishes and capacity; consider quality of life and the views of those close; identify context (law, GMC guidance, resources, team); seek advice if still difficult.",
     ["Facts.", "Wishes and capacity.", "Quality of life.", "Context.", "Seek advice."],
     terms=["facts", "wishes", "capacity", "quality of life", "contextual factors", "clinical ethics committee"],
     kind="chain", end="clinical ethics committee if still difficult",
     steps=[{"label": "Facts", "note": "prognosis, options"}, {"label": "Wishes", "note": "capacity?"}, {"label": "Quality of life"}, {"label": "Context", "note": "law, GMC, resources"}])

# u12-03 Consent and capacity
B.mk("u12-03", "med-montgomery", "blocks", "Montgomery: what makes a risk material",
     "UK Supreme Court, 2015: the test is what the patient would want to know, not what doctors usually say.",
     "Two tests, either enough. Objective: a reasonable person in the patient's position would attach significance to it. Subjective: the doctor knows, or should know, that this patient would. Doctors must also discuss reasonable alternatives, including doing nothing.",
     ["Reasonable person test.", "This patient test.", "Plus reasonable alternatives."],
     terms=["Montgomery v Lanarkshire Health Board", "material risks", "reasonable person", "reasonable alternatives", "doing nothing"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "A reasonable person", "note": "in the patient's position would care", "col": 0, "row": 0, "colour": "a1"},
             {"label": "This patient", "note": "doctor knows or should know they would", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Plus: reasonable alternatives, including doing nothing", "col": 0, "row": 1, "cs": 2, "colour": "a3"}])

B.mk("u12-03", "med-capacity-tree", "decision-tree", "The two-stage capacity test",
     "Capacity is decision-specific and time-specific; an unwise decision is not proof of incapacity.",
     "A decision tree. Is there an impairment or disturbance in the functioning of the mind or brain? If not, the person has capacity. If so: can they understand, retain, use or weigh the information, and communicate a decision? If they can, they have capacity for this decision. If not, they lack capacity: act in their best interests, choosing the less restrictive option.",
     ["Impairment of mind or brain?", "Understand, retain, weigh, communicate?", "Unable: best interests."],
     terms=["impairment or disturbance in the functioning of the mind or brain", "understand", "retain", "use or weigh", "communicate", "best interests"],
     start="a",
     nodes={"a": {"q": "Impairment or disturbance of mind or brain?", "yes": "b", "no": "o1"},
            "b": {"q": "Can understand, retain, weigh and communicate?", "yes": "o2", "no": "o3"},
            "o1": {"outcome": "Has capacity", "tone": "good"},
            "o2": {"outcome": "Has capacity for this decision", "tone": "good"},
            "o3": {"outcome": "Lacks capacity: best interests", "tone": "warn"}})

B.mk("u12-03", "med-young-consent-capacity", "blocks", "Consent by children and young people (England)",
     "Refusal by a young person is different from consent: seek senior and legal advice.",
     "Four boxes. 16 and 17: presumed to have capacity to consent. Under 16: can consent if Gillick competent. Contraception under 16: the Fraser guidelines. Refusal: those with parental responsibility or the court may authorise treatment in best interests; always consider safeguarding.",
     ["16–17: presumed capacity.", "Under 16: Gillick.", "Contraception: Fraser.", "Refusal: legal advice."],
     terms=["16 and 17", "Gillick competent", "Fraser guidelines", "parental responsibility", "safeguarding"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "16 and 17", "note": "presumed capacity", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Under 16", "note": "Gillick competent?", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Contraception <16", "note": "Fraser guidelines", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Refusal", "note": "parents or court; legal advice", "col": 1, "row": 1, "colour": "a2"}])

# u12-04 Confidentiality
B.mk("u12-04", "med-disclosure-routes", "blocks", "Three grounds for disclosure",
     "Whatever the route, share the minimum necessary and document why.",
     "Three columns. Consent: implied for the direct care team, or explicit. Required by law: notifiable diseases to UKHSA, court orders, mandatory FGM reporting in under 18s. Public interest: to prevent serious harm, such as serious violence, or the DVLA when a patient keeps driving unsafely, after telling them.",
     ["Consent.", "Required by law.", "Public interest."],
     terms=["consents", "required by law", "justified in the public interest", "notifiable diseases", "DVLA", "minimum necessary"],
     cols=3, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=100,
     blocks=[{"label": "Consent", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Required by law", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Public interest", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Implied for direct care", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Notifiable disease, court, FGM <18", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Serious harm; DVLA", "col": 2, "row": 1, "colour": "a2"}])

B.mk("u12-04", "med-ig-habits", "radial", "Everyday information governance",
     "Most breaches are small and avoidable.",
     "Safe handling in the centre with five arms: only open records of patients you are caring for; no discussion in lifts, corridors or social media; lock screens; secure NHS email, no identifiable notes home; anonymise presentations and audits.",
     ["Only your patients' records.", "Not in lifts or online.", "Lock screens.", "Secure email.", "Anonymise."],
     terms=["records of patients you are not caring for", "lifts", "Lock screens", "secure NHS email", "Anonymise"],
     count=6, inward=False, centre={"label": "Information", "note": "handle safely"},
     arms=spread([{"label": "Only your patients", "note": "not friends, family, self"}, {"label": "Not in lifts", "note": "or online"},
                  {"label": "Lock screens"}, {"label": "Secure email", "note": "no notes home"}, {"label": "Anonymise"}]))

# u12-05 Raising concerns
B.mk("u12-05", "med-concern-ladder", "process", "Raising a concern: where to go",
     "If a patient is at immediate risk, make them safe first, then escalate.",
     "A chain of escalation: supervisor (consultant, ward manager, clinical tutor); local incident reporting; Freedom to Speak Up Guardian or medical school process; medical director; regulator such as the GMC or CQC.",
     ["Supervisor.", "Incident report.", "Speak Up Guardian.", "Medical director.", "GMC or CQC."],
     terms=["supervisor", "incident reporting", "Freedom to Speak Up Guardian", "medical director", "CQC"],
     kind="chain", end="keep a factual, dated record throughout",
     steps=[{"label": "Supervisor"}, {"label": "Incident report"}, {"label": "Speak Up Guardian"}, {"label": "Medical director"}, {"label": "GMC / CQC"}])

B.mk("u12-05", "med-candour-two", "blocks", "Two duties of candour",
     "An apology is not an admission of legal liability.",
     "Two columns. Professional duty of candour (GMC and NMC, 2015): applies to individual doctors; tell, apologise, offer a remedy, explain effects. Statutory duty of candour (regulation 20, 2014 Regulations): applies to organisations, for notifiable safety incidents.",
     ["Professional: individuals.", "Statutory: organisations.", "Apology is not liability."],
     terms=["professional duty of candour", "statutory duty of candour", "regulation 20", "apologise", "admission of legal liability"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Professional", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Statutory", "col": 1, "row": 0, "colour": "a2"},
             {"label": "GMC and NMC, 2015", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Regulation 20 (2014)", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Each clinician", "col": 0, "row": 2, "colour": "a1"},
             {"label": "Organisations", "note": "notifiable incidents", "col": 1, "row": 2, "colour": "a2"}])

# u12-06 Prescriptions
B.mk("u12-06", "med-rx-anatomy", "blocks", "Anatomy of a safe prescription",
     "Check the BNF; ask a pharmacist when unsure.",
     "Six parts: patient (full name, date of birth, hospital or NHS number, weight); allergy status with reaction; approved (generic) name in capitals; dose, route, frequency; start date, indication and review or stop date; signature, date, printed name and contact.",
     ["Patient identity.", "Allergies.", "Generic name.", "Dose, route, frequency.", "Indication, review date.", "Signature."],
     terms=["full name, date of birth", "allergy status", "approved (generic) name", "dose, route, frequency, start date", "review or stop date"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Patient", "note": "name, DOB, NHS no., weight", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Allergies", "note": "with the reaction", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Generic name", "note": "clear capitals", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Dose, route, frequency", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Indication, review date", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Sign, date, contact", "col": 2, "row": 1, "colour": "a1"}])

B.mk("u12-06", "med-rx-write-not", "blocks", "Write this, not that",
     "Each unsafe form has caused tenfold or thousandfold errors.",
     "Four pairs. Write 0.5 mg, not .5 mg (missing leading zero). Write 5 mg, not 5.0 mg (trailing zero read as 50). Write units, not U (read as 0). Write micrograms, not µg (read as mg).",
     ["0.5 not .5.", "5 not 5.0.", "units not U.", "micrograms not µg."],
     terms=["trailing zeros", "leading zero", "units", "micrograms"],
     cols=2, rows=5, cover=True, rowH=52, narrowGrid=True, narrowRowH=60,
     blocks=[{"label": "Write", "col": 0, "row": 0, "colour": "good"},
             {"label": "Not", "col": 1, "row": 0, "colour": "bad"},
             {"label": "0.5 mg", "col": 0, "row": 1, "colour": "good"},
             {"label": ".5 mg", "note": "missed point → 5", "col": 1, "row": 1, "colour": "bad"},
             {"label": "5 mg", "col": 0, "row": 2, "colour": "good"},
             {"label": "5.0 mg", "note": "read as 50", "col": 1, "row": 2, "colour": "bad"},
             {"label": "10 units", "col": 0, "row": 3, "colour": "good"},
             {"label": "10 U", "note": "read as 100", "col": 1, "row": 3, "colour": "bad"},
             {"label": "100 micrograms", "col": 0, "row": 4, "colour": "good"},
             {"label": "100 µg", "note": "read as mg", "col": 1, "row": 4, "colour": "bad"}])

B.mk("u12-06", "med-cd-rx", "radial", "A Schedule 2 or 3 controlled drug prescription",
     "Misuse of Drugs Regulations 2001. Valid for 28 days in the community.",
     "Controlled drug prescription in the centre with six arms: form; strength; dose; total quantity in words and figures; patient's name and address; prescriber's signature and date.",
     ["Form.", "Strength.", "Dose.", "Total in words and figures.", "Name and address.", "Signature and date."],
     terms=["Misuse of Drugs Regulations 2001", "form", "strength", "total quantity in both words and figures", "28 days"],
     count=7, centre={"label": "CD prescription", "note": "valid 28 days"},
     arms=spread([{"label": "Form"}, {"label": "Strength"}, {"label": "Dose"}, {"label": "Total", "note": "words + figures"},
                  {"label": "Name, address"}, {"label": "Signature, date"}]))

# u12-07 ADRs
B.mk("u12-07", "med-adr-abcdef", "blocks", "ADR types A to F",
     "Type A causes most ADR admissions, and many are avoidable (about 6.5% of admissions).",
     "Six types: A augmented (predictable, dose-related, e.g. bleeding on anticoagulants); B bizarre (unpredictable, e.g. anaphylaxis); C chronic; D delayed; E end of use; F failure of therapy.",
     ["A: augmented.", "B: bizarre.", "C: chronic.", "D: delayed.", "E: end of use.", "F: failure."],
     terms=["type A (augmented)", "type B (bizarre)", "type C (chronic)", "type D (delayed)", "type E (end of use)", "type F (failure of therapy)", "6.5%"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "A: augmented", "note": "dose-related; bleeding on anticoagulant", "col": 0, "row": 0, "colour": "a1"},
             {"label": "B: bizarre", "note": "unpredictable; anaphylaxis", "col": 1, "row": 0, "colour": "bad"},
             {"label": "C: chronic", "col": 2, "row": 0, "colour": "a3"},
             {"label": "D: delayed", "col": 0, "row": 1, "colour": "a3"},
             {"label": "E: end of use", "note": "withdrawal", "col": 1, "row": 1, "colour": "a4"},
             {"label": "F: failure of therapy", "col": 2, "row": 1, "colour": "a2"}])

B.mk("u12-07", "med-p450", "blocks", "CYP450 inducers and inhibitors",
     "Matters most for narrow-therapeutic-index drugs such as warfarin.",
     "Two columns. Inducers lower levels of drugs metabolised by cytochrome P450: rifampicin, carbamazepine, phenytoin, St John's wort. Inhibitors raise levels: clarithromycin, fluconazole, grapefruit juice.",
     ["Inducers: levels fall.", "Inhibitors: levels rise."],
     terms=["Enzyme inducers", "Enzyme inhibitors", "rifampicin", "St John's wort", "clarithromycin", "grapefruit juice", "narrow therapeutic index"],
     cols=2, rows=2, cover=True, rowH=90, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Inducers: levels ↓", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Inhibitors: levels ↑", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Rifampicin, carbamazepine, phenytoin, St John's wort", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Clarithromycin, fluconazole, grapefruit", "col": 1, "row": 1, "colour": "a2"}])

B.mk("u12-07", "med-yellow-card", "process", "Suspect, record, report",
     "Anyone can submit a Yellow Card, including patients.",
     "A chain: a new symptom after a new medicine or dose change; record the reaction and its severity in notes and allergy section; report to the MHRA by Yellow Card: all suspected reactions to black triangle medicines, serious reactions to established ones; distinguish allergy from intolerance.",
     ["New symptom after new drug.", "Record nature and severity.", "Yellow Card.", "Allergy or intolerance?"],
     terms=["Yellow Card", "black triangle", "MHRA", "intolerance"],
     kind="chain", end="black triangle: report all; established: serious only",
     steps=[{"label": "New drug, new symptom"}, {"label": "Record", "note": "nature, severity"}, {"label": "Yellow Card", "note": "MHRA"}, {"label": "Allergy or intolerance?"}])

# u12-08 Renal and hepatic
B.mk("u12-08", "med-cockcroft-gault", "blocks", "Cockcroft–Gault, worked",
     "For study only: always dose from the BNF. Unreliable in acute kidney injury.",
     "A worked example. Man, 70 years, 70 kg, creatinine 100 micromol/L. Creatinine clearance = (140 − 70) × 70 × 1.23 ÷ 100 = 60 mL/min. For a woman the factor is 1.04, giving 51 mL/min.",
     ["(140 − age) × weight × 1.23 ÷ creatinine.", "70 × 70 × 1.23 ÷ 100 = 60.", "Woman: × 1.04 → 51."],
     terms=["Cockcroft–Gault", "creatinine clearance", "1.23", "1.04", "Acute kidney injury"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "(140 − age) × kg × 1.23 ÷ creatinine", "note": "woman: × 1.04", "col": 0, "row": 0, "cs": 3, "colour": "a1"},
             {"label": "Man, 70 y, 70 kg", "note": "creatinine 100", "col": 0, "row": 1, "colour": "muted"},
             {"label": "70 × 70 × 1.23 ÷ 100", "col": 1, "row": 1, "colour": "a3"},
             {"label": "≈60 mL/min", "note": "woman ≈51", "col": 2, "row": 1, "colour": "good"}])

B.mk("u12-08", "med-renal-drug-groups", "blocks", "Three ways drugs and kidneys collide",
     "NICE NG148: review and stop nephrotoxic drugs in AKI where appropriate.",
     "Three columns. Nephrotoxic: NSAIDs, gentamicin, iodinated contrast. Reduce renal perfusion: ACE inhibitors, ARBs, diuretics. Accumulate: metformin, some DOACs, LMWH, morphine, lithium.",
     ["Nephrotoxic.", "Reduce perfusion.", "Accumulate."],
     terms=["Nephrotoxic", "gentamicin", "iodinated contrast", "renal perfusion", "accumulate", "lithium"],
     cols=3, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=100,
     blocks=[{"label": "Nephrotoxic", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Cut perfusion", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Accumulate", "col": 2, "row": 0, "colour": "a1"},
             {"label": "NSAIDs, gentamicin, contrast", "col": 0, "row": 1, "colour": "bad"},
             {"label": "ACEi, ARB, diuretics", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Metformin, DOACs, LMWH, morphine, lithium", "col": 2, "row": 1, "colour": "a1"}])

B.mk("u12-08", "med-sick-day-renal", "radial", "Sick day rules",
     "Pause during dehydrating illness, as advised, and restart when eating and drinking.",
     "Sick day guidance in the centre with six arms: ACE inhibitors; ARBs; diuretics; metformin; NSAIDs; SGLT2 inhibitors.",
     ["ACE inhibitors.", "ARBs.", "Diuretics.", "Metformin.", "NSAIDs.", "SGLT2 inhibitors."],
     terms=["Sick day guidance", "ACE inhibitors", "ARBs", "metformin", "SGLT2 inhibitors", "dehydrating illness"],
     count=7, inward=False, centre={"label": "Sick day", "note": "pause"},
     arms=spread([{"label": "ACE inhibitor"}, {"label": "ARB"}, {"label": "Diuretic"}, {"label": "Metformin"}, {"label": "NSAID"}, {"label": "SGLT2 inhibitor"}]))

B.mk("u12-08", "med-liver-prescribing", "blocks", "Prescribing in liver disease",
     "No single liver test predicts drug clearance: judge severity clinically and check the BNF.",
     "Severity: Child–Pugh markers (bilirubin, albumin, INR, ascites, encephalopathy). Hazards: sedatives and opioids (and constipation) precipitate encephalopathy; NSAIDs cause bleeding and kidney injury; low albumin raises free drug; raised INR raises bleeding risk.",
     ["Child–Pugh for severity.", "Sedatives: encephalopathy.", "NSAIDs: bleeding, AKI.", "Low albumin: more free drug."],
     terms=["Child–Pugh score", "hepatic encephalopathy", "Sedatives and opioids", "free fraction", "raised INR"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Severity: Child–Pugh", "note": "bilirubin, albumin, INR, ascites, encephalopathy", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Sedatives, opioids", "note": "precipitate encephalopathy", "col": 1, "row": 0, "colour": "bad"},
             {"label": "NSAIDs", "note": "bleeding, kidney injury", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Low albumin, high INR", "note": "more free drug; bleeding", "col": 1, "row": 1, "colour": "a3"}])

# u12-09 Special groups
B.mk("u12-09", "med-teratogens", "blocks", "Teratogens to know",
     "Valproate needs a pregnancy prevention programme in anyone who could become pregnant.",
     "Six medicines: sodium valproate (neural tube defects, neurodevelopmental disorders); isotretinoin; warfarin; methotrexate; lithium; ACE inhibitors (fetal kidneys, later pregnancy). Organogenesis, weeks 3 to 8 after conception, is the most vulnerable period for malformations.",
     ["Valproate.", "Isotretinoin.", "Warfarin.", "Methotrexate.", "Lithium.", "ACE inhibitors (late)."],
     terms=["sodium valproate", "isotretinoin", "warfarin", "methotrexate", "lithium", "pregnancy prevention programme", "organogenesis"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Valproate", "note": "neural tube, neurodevelopment", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Isotretinoin", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Warfarin", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Methotrexate", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Lithium", "col": 1, "row": 1, "colour": "a2"},
             {"label": "ACE inhibitors", "note": "fetal kidneys, later", "col": 2, "row": 1, "colour": "a1"}])

B.mk("u12-09", "med-paeds-rx-checks", "process", "Prescribing for a child",
     "Tenfold errors are a recognised risk.",
     "A chain: measure and record the weight; calculate by weight or body surface area; check the BNF for Children; choose a suitable formulation; double-check the calculation and decimal point; explain off-label use to the family.",
     ["Weigh.", "Calculate per kg.", "BNF for Children.", "Formulation.", "Double-check."],
     terms=["weight", "body surface area", "BNF for Children", "formulations", "Tenfold errors", "off-label"],
     kind="chain", end="explain off-label use to the family",
     steps=[{"label": "Weigh", "note": "never guess"}, {"label": "Dose per kg", "note": "or BSA"}, {"label": "BNF for Children"}, {"label": "Formulation"}, {"label": "Double-check", "note": "tenfold risk"}])

B.mk("u12-09", "med-older-rx", "radial", "Prescribing for older people",
     "Structured medication reviews with shared decisions about stopping (NICE NG5).",
     "Older patient in the centre with five arms: polypharmacy (interactions, falls, confusion, admission); STOPP/START; Beers criteria; anticholinergic burden; structured medication review and deprescribing.",
     ["Polypharmacy.", "STOPP/START.", "Beers.", "Anticholinergic burden.", "Deprescribing."],
     terms=["Polypharmacy", "STOPP/START", "Beers criteria", "anticholinergic burden", "structured medication reviews"],
     count=6, centre={"label": "Older person", "note": "less reserve"},
     arms=spread([{"label": "Polypharmacy"}, {"label": "STOPP/START"}, {"label": "Beers criteria"}, {"label": "Anticholinergic load"}, {"label": "Medication review", "note": "deprescribe"}]))

# u12-10 TDM
B.mk("u12-10", "med-tdm-drugs", "blocks", "Drugs we measure, and why",
     "Target ranges come from the BNF and local protocols, not these notes.",
     "Five rows. Gentamicin and vancomycin: kidney and ear toxicity. Lithium: level 12 hours post dose; tremor, vomiting, ataxia, confusion. Digoxin: at least 6 hours post dose; visual disturbance, arrhythmias, worse with low potassium. Phenytoin: zero-order kinetics; nystagmus, ataxia. Ciclosporin and tacrolimus: after transplant.",
     ["Gentamicin, vancomycin.", "Lithium: 12 h.", "Digoxin: 6 h.", "Phenytoin: zero-order.", "Ciclosporin, tacrolimus."],
     terms=["gentamicin", "vancomycin", "12 hours after the last dose", "at least 6 hours after a dose", "zero-order", "tacrolimus"],
     cols=2, rows=5, cover=True, rowH=56, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Gentamicin, vancomycin", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Kidney, ear toxicity", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Lithium", "note": "12 h post dose", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Tremor, vomiting, ataxia, confusion", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Digoxin", "note": "≥6 h post dose", "col": 0, "row": 2, "colour": "a3"},
             {"label": "Visual change, arrhythmia; low K⁺ worsens", "col": 1, "row": 2, "colour": "a3"},
             {"label": "Phenytoin", "note": "zero-order", "col": 0, "row": 3, "colour": "a4"},
             {"label": "Nystagmus, ataxia", "col": 1, "row": 3, "colour": "a4"},
             {"label": "Ciclosporin, tacrolimus", "col": 0, "row": 4, "colour": "muted"},
             {"label": "After transplant", "col": 1, "row": 4, "colour": "muted"}])

B.mk("u12-10", "med-phenytoin-curve", "graph", "Why phenytoin levels jump",
     "Illustrative Michaelis–Menten curve: once metabolism saturates, small dose rises give large level rises.",
     "A curve of steady-state phenytoin level against daily dose that bends sharply upwards. At 300 mg a day the level is about 6 mg/L; at 400 mg, about 16 mg/L; at 450 mg, about 36 mg/L. A third more dose nearly triples the level.",
     ["Low doses: roughly linear.", "Near saturation: steep.", "Small change, large rise."],
     terms=["Phenytoin", "saturable (zero-order) kinetics", "small changes can cause large rises"],
     labelHalo=True, range={"x": [0, 480], "y": [0, 40]}, ticks=[[100, 200, 300, 400], [10, 20, 30, 40]], grid=[100, 10], height=[300, 280], xLabelBelow=True,
     axisLabels=["daily dose (mg)", "level (mg/L)"],
     curves=[{"expr": "4*x/(500-x)", "domain": [0, 460], "colour": "a1", "width": 3}],
     points=[{"x": 300, "y": 6, "label": "300 mg → 6", "anchor": "end", "dx": -8, "dy": -10, "colour": "a1"},
             {"x": 400, "y": 16, "label": "400 mg → 16", "anchor": "end", "dx": -10, "dy": -4, "colour": "bad"}],
     checks=[{"type": "value", "expr": "4*x/(500-x)", "x": 400, "between": [15.9, 16.1], "name": "16 at 400"}])

B.mk("u12-10", "med-level-action", "process", "Acting on a drug level",
     "Treat the patient, not the number.",
     "A chain: check the sample timing against the last dose; consider kidney function, interacting drugs, adherence and dehydration; assess the patient for toxicity; if toxic, withhold and seek urgent senior help; document the result, decision and next level.",
     ["Timing right?", "What changed?", "Assess the patient.", "Toxic: withhold.", "Document."],
     terms=["sample timing", "adherence", "Treat the patient, not the number", "Withhold the drug", "next level"],
     kind="chain", end="document result, decision and next level",
     steps=[{"label": "Timing right?"}, {"label": "What changed?", "note": "kidney, drugs, adherence"}, {"label": "Assess patient"}, {"label": "Toxic: withhold", "note": "senior help"}])

# u12-11 Patient safety
B.mk("u12-11", "med-swiss-cheese", "process", "Reason's Swiss cheese model",
     "Harm happens when holes in several layers line up.",
     "A chain of defences, each with holes: a latent condition such as understaffing or confusing equipment; a checklist; a second check; an active failure at the sharp end, such as picking up the wrong ampoule; harm reaches the patient only when the holes line up.",
     ["Latent conditions.", "Layers of defence.", "Active failure.", "Holes line up: harm."],
     terms=["Swiss cheese model", "Active failures", "latent conditions", "line up"],
     kind="chain", end="harm when the holes line up",
     steps=[{"label": "Latent condition", "note": "understaffing, design"}, {"label": "Defence: checklist", "note": "hole"},
            {"label": "Defence: second check", "note": "hole"}, {"label": "Active failure", "note": "wrong ampoule"}])

B.mk("u12-11", "med-person-system", "blocks", "Person approach or system approach",
     "A just culture supports learning rather than blame (NHS Patient Safety Strategy, 2019).",
     "Two columns. Person approach: blames individuals, asks who; leads to hiding errors. System approach: accepts humans err, asks why and designs defences; human factors, standardisation, forcing functions, checklists and incident reporting.",
     ["Person: who is to blame?", "System: why did the defences fail?"],
     terms=["person approach", "system approach", "Human factors", "just culture", "Forcing functions", "Standardisation"],
     cols=2, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Person approach", "col": 0, "row": 0, "colour": "bad"},
             {"label": "System approach", "col": 1, "row": 0, "colour": "good"},
             {"label": "Who did it?", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Why did defences fail?", "col": 1, "row": 1, "colour": "good"},
             {"label": "Blame; errors hidden", "col": 0, "row": 2, "colour": "bad"},
             {"label": "Forcing functions, standardisation, checklists", "col": 1, "row": 2, "colour": "good"}])

B.mk("u12-11", "med-slip-mistake", "blocks", "Slips, lapses, mistakes, violations",
     "Each needs a different fix: design for slips, training for mistakes, culture for violations.",
     "Three types. Slips and lapses: the right plan done wrongly (wrong ampoule, a forgotten step). Mistakes: the wrong plan (knowledge or judgement). Violations: deliberate departures from rules. Contributors: fatigue, hunger, stress, interruptions; HALT (Hungry, Angry, Late, Tired).",
     ["Slips: right plan, wrong action.", "Mistakes: wrong plan.", "Violations: deliberate.", "HALT."],
     terms=["Slips and lapses", "Mistakes", "Violations", "HALT", "Hungry, Angry, Late, Tired"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Slips, lapses", "note": "right plan, done wrong", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Mistakes", "note": "wrong plan", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Violations", "note": "deliberate shortcut", "col": 2, "row": 0, "colour": "bad"},
             {"label": "HALT: Hungry, Angry, Late, Tired", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

# u12-12 Governance
B.mk("u12-12", "med-cqc-five", "blocks", "The CQC's five questions",
     "Every inspected service is rated on each.",
     "Five questions: is the service safe, effective, caring, responsive and well-led?",
     ["Safe.", "Effective.", "Caring.", "Responsive.", "Well-led."],
     terms=["Care Quality Commission", "safe, effective, caring, responsive and well-led"],
     cols=5, rows=1, cover=True, rowH=100,
     blocks=[{"label": "Safe", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Effective", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Caring", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Responsive", "col": 3, "row": 0, "colour": "a4"},
             {"label": "Well-led", "col": 4, "row": 0, "colour": "a5"}])

B.mk("u12-12", "med-run-chart", "graph", "Reading a run chart",
     "Illustrative data. A sustained shift after a change is more convincing than one good week.",
     "Weekly percentage of patients with a completed VTE assessment. Weeks 1 to 10 scatter around a median of 60%. A change is made at week 10. Weeks 11 to 20 scatter around 82%: a sustained shift, consistent with real improvement.",
     ["Plot over time.", "Mark the change.", "Look for a sustained shift."],
     terms=["Run charts", "real improvement from chance", "Plan-Do-Study-Act"],
     labelHalo=True, range={"x": [0, 21], "y": [40, 100]}, ticks=[[5, 10, 15, 20], [40, 60, 80, 100]], grid=[5, 10], height=[300, 280], xLabelBelow=True,
     axisLabels=["week", "% assessed"],
     curves=[{"expr": "60", "domain": [1, 10], "colour": "a3", "width": 2, "label": "median 60%", "labelAt": [4, 52]},
             {"expr": "82", "domain": [11, 20], "colour": "a1", "width": 2, "label": "median 82%", "labelAt": [17, 92]}],
     points=[{"x": 1, "y": 58}, {"x": 2, "y": 63}, {"x": 3, "y": 57}, {"x": 4, "y": 61}, {"x": 5, "y": 66}, {"x": 6, "y": 55},
             {"x": 7, "y": 60}, {"x": 8, "y": 64}, {"x": 9, "y": 59}, {"x": 10, "y": 62, "label": "change made", "anchor": "start", "dx": 8, "dy": -16, "colour": "bad"},
             {"x": 11, "y": 74, "colour": "a1"}, {"x": 12, "y": 80, "colour": "a1"}, {"x": 13, "y": 83, "colour": "a1"}, {"x": 14, "y": 79, "colour": "a1"},
             {"x": 15, "y": 85, "colour": "a1"}, {"x": 16, "y": 82, "colour": "a1"}, {"x": 17, "y": 86, "colour": "a1"}, {"x": 18, "y": 81, "colour": "a1"},
             {"x": 19, "y": 84, "colour": "a1"}, {"x": 20, "y": 83, "colour": "a1"}],
     checks=[{"type": "value", "expr": "82", "x": 15, "between": [81.9, 82.1], "name": "post-change median"}])

# u12-13 Teamwork
B.mk("u12-13", "med-handover-content", "radial", "What a handover must carry",
     "Royal College of Physicians: structured, face to face where possible, protected from interruption.",
     "Handover in the centre with six arms: patient identity; location; diagnosis; current status; outstanding tasks; escalation plan, including DNACPR decisions and ceilings of care.",
     ["Identity.", "Location.", "Diagnosis.", "Status.", "Tasks.", "Escalation, DNACPR."],
     terms=["patient identity, location, diagnosis, current status, outstanding tasks and escalation plans", "DNACPR", "ceilings of care", "face to face"],
     count=7, centre={"label": "Handover"},
     arms=spread([{"label": "Identity"}, {"label": "Location"}, {"label": "Diagnosis"}, {"label": "Status", "note": "flag the sick"},
                  {"label": "Tasks", "note": "outstanding"}, {"label": "Escalation", "note": "DNACPR, ceilings"}]))

B.mk("u12-13", "med-closed-loop", "process", "Closed-loop communication",
     "The loop closes only when the sender confirms and the task is reported done.",
     "A cycle: the sender gives a clear instruction to a named person; the receiver repeats it back; the sender confirms; the receiver reports when it is done.",
     ["Instruction to a named person.", "Read back.", "Confirm.", "Report done."],
     terms=["Closed-loop communication", "repeats the message back"],
     kind="cycle",
     steps=[{"label": "Instruct", "note": "named person"}, {"label": "Read back"}, {"label": "Confirm"}, {"label": "Report done"}])

B.mk("u12-13", "med-crm", "blocks", "Crew resource management",
     "Steep hierarchies that silence juniors have contributed to serious incidents.",
     "Four elements adapted from aviation: situational awareness; closed-loop communication; speaking up regardless of seniority; psychological safety, the shared belief that it is safe to raise concerns or admit mistakes.",
     ["Situational awareness.", "Closed loop.", "Speak up.", "Psychological safety."],
     terms=["Crew resource management", "situational awareness", "Psychological safety", "hierarchies"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Situational awareness", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Closed-loop talk", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Speak up", "note": "whatever the grade", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Psychological safety", "col": 3, "row": 0, "colour": "a2"}])

# u12-14 Epidemiology
B.mk("u12-14", "med-two-by-two-worked", "blocks", "A two-by-two table, worked",
     "Illustrative cohort: 100 exposed, 100 unexposed.",
     "Exposed: 30 with disease, 70 without, risk 0.30. Unexposed: 10 with, 90 without, risk 0.10. Relative risk 0.30 ÷ 0.10 = 3. Attributable risk 0.30 − 0.10 = 0.20. Odds ratio (30 × 90) ÷ (70 × 10) = 3.9: larger than the RR because the disease is not rare.",
     ["Risk exposed 0.30, unexposed 0.10.", "RR = 3.", "AR = 0.20.", "OR ≈ 3.9."],
     terms=["Relative risk (RR)", "Odds ratio (OR)", "Attributable (absolute) risk", "when the disease is rare"],
     cols=4, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=64,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Disease", "col": 1, "row": 0, "colour": "a2"},
             {"label": "No disease", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Risk", "col": 3, "row": 0, "colour": "a1"},
             {"label": "Exposed", "col": 0, "row": 1, "colour": "muted"},
             {"label": "30", "col": 1, "row": 1, "colour": "a2"},
             {"label": "70", "col": 2, "row": 1, "colour": "a3"},
             {"label": "0.30", "col": 3, "row": 1, "colour": "a1"},
             {"label": "Unexposed", "col": 0, "row": 2, "colour": "muted"},
             {"label": "10", "col": 1, "row": 2, "colour": "a2"},
             {"label": "90", "col": 2, "row": 2, "colour": "a3"},
             {"label": "0.10", "col": 3, "row": 2, "colour": "a1"},
             {"label": "RR 3 · AR 0.20 · OR 3.9", "col": 0, "row": 3, "cs": 4, "colour": "a4"}])

B.mk("u12-14", "med-prevalence-duration", "blocks", "Prevalence ≈ incidence × duration, worked",
     "A long-lasting disease builds up a high prevalence from a modest incidence.",
     "Two diseases with the same incidence of 2 new cases per 1,000 people per year. Disease A lasts 1 year on average: prevalence about 2 per 1,000. Disease B lasts 20 years: prevalence about 40 per 1,000.",
     ["Same incidence.", "Short duration: low prevalence.", "Long duration: high prevalence."],
     terms=["prevalence equals incidence multiplied by average duration", "chronic disease"],
     cols=3, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Short illness", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Chronic disease", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Incidence × duration", "col": 0, "row": 1, "colour": "muted"},
             {"label": "2/1,000/yr × 1 yr", "col": 1, "row": 1, "colour": "a3"},
             {"label": "2/1,000/yr × 20 yr", "col": 2, "row": 1, "colour": "a2"},
             {"label": "Prevalence", "col": 0, "row": 2, "colour": "muted"},
             {"label": "≈2 per 1,000", "col": 1, "row": 2, "colour": "a3"},
             {"label": "≈40 per 1,000", "col": 2, "row": 2, "colour": "a2"}])

B.mk("u12-14", "med-ci-reading", "graph", "Reading confidence intervals for a relative risk",
     "Illustrative. If the interval crosses 1, chance can't be excluded.",
     "Three studies plotted as points with 95% confidence intervals on a relative-risk scale. Study A: RR 1.8 (1.3 to 2.5), clearly above 1. Study B: RR 1.4 (0.9 to 2.2), crosses 1: may be chance. Study C: RR 0.6 (0.4 to 0.9), clearly below 1: reduced risk.",
     ["Above 1: increased risk.", "Crosses 1: may be chance.", "Below 1: reduced risk."],
     terms=["confidence interval", "includes 1", "may be due to chance"],
     labelHalo=True, range={"x": [0, 3], "y": [0, 4]}, ticks=[[0.5, 1, 1.5, 2, 2.5], []], grid=[0.5, 1], height=[240, 240], xLabelBelow=True,
     axisLabels=["relative risk", ""],
     curves=[{"expr": "3", "domain": [1.3, 2.5], "colour": "a2", "width": 3},
             {"expr": "2", "domain": [0.9, 2.2], "colour": "a1", "width": 3},
             {"expr": "1", "domain": [0.4, 0.9], "colour": "a3", "width": 3}],
     points=[{"x": 1.8, "y": 3, "label": "A: 1.8 (1.3–2.5)", "anchor": "start", "dx": 4, "dy": -12, "colour": "a2"},
             {"x": 1.4, "y": 2, "label": "B: crosses 1", "anchor": "start", "dx": 4, "dy": -12, "colour": "a1"},
             {"x": 0.6, "y": 1, "label": "C: 0.6 (0.4–0.9)", "anchor": "start", "dx": 4, "dy": -12, "colour": "a3"}],
     marks=[{"x": 1, "to": 4}],
     checks=[{"type": "value", "expr": "2", "x": 1, "between": [1.99, 2.01], "name": "B spans RR 1"}])

# u12-15 Study design
B.mk("u12-15", "med-study-designs", "blocks", "Four study designs",
     "Match the design to the question: rare disease, case–control; rare exposure, cohort.",
     "Four rows. Cross-sectional: one point in time; prevalence. Case–control: start with disease, look back; suits rare diseases; odds ratio; recall bias. Cohort: start with exposure, follow forward; suits rare exposures; incidence and relative risk; loss to follow-up. RCT: random allocation balances known and unknown confounders.",
     ["Cross-sectional: prevalence.", "Case–control: rare disease, OR.", "Cohort: rare exposure, RR.", "RCT: randomised."],
     terms=["Cross-sectional", "Case–control", "Cohort", "randomised controlled trials", "rare diseases", "recall bias", "Loss to follow-up"],
     cols=3, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Cross-sectional", "col": 0, "row": 0, "colour": "a3"},
             {"label": "One moment", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Prevalence", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Case–control", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Disease → look back", "col": 1, "row": 1, "colour": "a2"},
             {"label": "OR; recall bias", "col": 2, "row": 1, "colour": "a2"},
             {"label": "Cohort", "col": 0, "row": 2, "colour": "a1"},
             {"label": "Exposure → follow", "col": 1, "row": 2, "colour": "a1"},
             {"label": "RR; loss to follow-up", "col": 2, "row": 2, "colour": "a1"},
             {"label": "RCT", "col": 0, "row": 3, "colour": "a4"},
             {"label": "Random allocation", "col": 1, "row": 3, "colour": "a4"},
             {"label": "Balances confounders", "col": 2, "row": 3, "colour": "a4"}])

B.mk("u12-15", "med-appraise-steps", "process", "Appraising a paper",
     "CASP checklists walk through the same questions.",
     "A chain: is the question clear (PICO)? Is the design right for it? Are the results valid (bias and confounding)? How large and precise is the effect? Do the results apply to my patients?",
     ["Question.", "Design.", "Validity.", "Size and precision.", "Applicability."],
     terms=["PICO", "design", "valid", "confidence intervals", "apply", "CASP"],
     kind="chain", end="CASP checklists",
     steps=[{"label": "Question", "note": "PICO"}, {"label": "Design", "note": "fits?"}, {"label": "Valid?", "note": "bias, confounding"},
            {"label": "Effect", "note": "size, CI"}, {"label": "Applies?", "note": "my patients"}])

B.mk("u12-15", "med-trial-protections", "blocks", "How trials protect against bias",
     "Intention-to-treat keeps the benefit of randomisation.",
     "Four protections: randomisation (balances confounders); allocation concealment (no one can predict the next allocation); blinding (participants and assessors); intention-to-treat analysis (analyse as randomised).",
     ["Randomisation.", "Allocation concealment.", "Blinding.", "Intention-to-treat."],
     terms=["Randomisation", "allocation concealment", "blinding", "Intention-to-treat"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Randomise", "note": "balances confounders", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Conceal allocation", "note": "no one can predict", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Blind", "note": "patients, assessors", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Intention-to-treat", "note": "analyse as randomised", "col": 3, "row": 0, "colour": "a4"}])

# u12-16 EBM
B.mk("u12-16", "med-nnt-worked", "blocks", "ARR, RRR and NNT, worked",
     "Always state the outcome and time period an NNT applies to.",
     "Control event rate 10%; experimental event rate 6%. ARR = 10 − 6 = 4% (0.04). RRR = 0.04 ÷ 0.10 = 40%. NNT = 1 ÷ 0.04 = 25: treat 25 people for one to benefit over the trial period.",
     ["CER 10%, EER 6%.", "ARR 4%.", "RRR 40%.", "NNT 25."],
     terms=["Control event rate (CER)", "experimental event rate (EER)", "Absolute risk reduction (ARR)", "Relative risk reduction (RRR)", "Number needed to treat (NNT)"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "CER 10%", "note": "control", "col": 0, "row": 0, "colour": "muted"},
             {"label": "EER 6%", "note": "treated", "col": 1, "row": 0, "colour": "a3"},
             {"label": "ARR 4%", "note": "CER − EER", "col": 2, "row": 0, "colour": "a1"},
             {"label": "RRR 40%", "note": "ARR ÷ CER", "col": 0, "row": 1, "colour": "a2"},
             {"label": "NNT 25", "note": "1 ÷ 0.04", "col": 1, "row": 1, "cs": 2, "colour": "good"}])

B.mk("u12-16", "med-five-as", "process", "The five steps of EBM",
     "PICO: Population, Intervention, Comparison, Outcome.",
     "A cycle: ask a focused question (PICO); acquire the evidence; appraise it; apply it with the patient; assess the outcome.",
     ["Ask.", "Acquire.", "Appraise.", "Apply.", "Assess."],
     terms=["ask", "acquire", "appraise", "apply", "assess", "PICO"],
     kind="cycle",
     steps=[{"label": "Ask", "note": "PICO"}, {"label": "Acquire"}, {"label": "Appraise"}, {"label": "Apply", "note": "with the patient"}, {"label": "Assess"}])

B.mk("u12-16", "med-ebm-triad", "radial", "Evidence-based medicine is three things",
     "Sackett, 1996: evidence alone is not enough.",
     "The decision in the centre with three arms: best research evidence; clinical expertise; patient values and preferences.",
     ["Research evidence.", "Clinical expertise.", "Patient values."],
     terms=["research evidence", "clinical expertise", "patient values and preferences"],
     count=4, centre={"label": "Decision", "note": "for this patient"},
     arms=spread([{"label": "Research evidence"}, {"label": "Clinical expertise"}, {"label": "Patient values"}]))

B.mk("u12-16", "med-grade", "blocks", "GRADE: certainty of evidence",
     "Recommendations are then graded strong or conditional.",
     "Four levels of certainty: high, moderate, low, very low. Five reasons to downgrade: risk of bias; inconsistency; indirectness; imprecision; publication bias.",
     ["High, moderate, low, very low.", "Downgrade for bias, inconsistency, indirectness, imprecision, publication bias."],
     terms=["GRADE", "high, moderate, low or very low", "risk of bias, inconsistency, indirectness, imprecision and publication bias", "strong or conditional"],
     cols=4, rows=2, cover=True, rowH=80,
     blocks=[{"label": "High", "col": 0, "row": 0, "colour": "good"},
             {"label": "Moderate", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Low", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Very low", "col": 3, "row": 0, "colour": "bad"},
             {"label": "Downgrade: bias, inconsistency, indirectness, imprecision, publication bias", "col": 0, "row": 1, "cs": 4, "colour": "muted"}])

# u12-17 Screening
B.mk("u12-17", "med-wilson-jungner", "radial", "Wilson and Jungner (1968)",
     "The UK NSC now also asks for RCT evidence that screening reduces mortality or morbidity.",
     "Screenable condition in the centre with six arms: important health problem; recognisable latent or early stage; natural history understood; suitable, acceptable test; effective, agreed treatment; facilities available and cost balanced.",
     ["Important problem.", "Latent stage.", "Natural history.", "Good test.", "Effective treatment.", "Facilities and cost."],
     terms=["Wilson and Jungner", "important health problem", "latent or early stage", "natural history", "test", "treatment"],
     count=7, centre={"label": "Worth screening?"},
     arms=spread([{"label": "Important problem"}, {"label": "Latent stage"}, {"label": "Natural history known"},
                  {"label": "Acceptable test"}, {"label": "Effective treatment"}, {"label": "Facilities, cost"}]))

B.mk("u12-17", "med-screen-biases", "blocks", "Four biases that flatter screening",
     "Survival figures alone can't prove screening works: RCTs measuring mortality can.",
     "Four biases. Lead-time: earlier diagnosis lengthens survival-from-diagnosis without delaying death. Length-time: screening finds slow-growing disease. Overdiagnosis: finds disease that would never have caused harm. Volunteer: attenders are healthier.",
     ["Lead-time.", "Length-time.", "Overdiagnosis.", "Volunteer bias."],
     terms=["Lead-time bias", "Length-time bias", "Overdiagnosis", "Selection (volunteer) bias", "RCTs measuring mortality"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Lead-time", "note": "earlier label, same death", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Length-time", "note": "catches slow disease", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Overdiagnosis", "note": "never would have harmed", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Volunteer", "note": "attenders are healthier", "col": 1, "row": 1, "colour": "a4"}])

B.mk("u12-17", "med-screen-ledger", "blocks", "Benefits and harms of screening",
     "Screening is a choice: people need both columns to choose.",
     "Two columns. Benefits: earlier treatment, fewer deaths, reassurance from a true negative. Harms: false positives (anxiety, more tests), false negatives (false reassurance), overdiagnosis and overtreatment.",
     ["Benefits: earlier treatment, fewer deaths.", "Harms: false results, overdiagnosis."],
     terms=["false positives", "false negatives", "overtreatment", "informed choice"],
     cols=2, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=64,
     blocks=[{"label": "Benefits", "col": 0, "row": 0, "colour": "good"},
             {"label": "Harms", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Earlier treatment", "col": 0, "row": 1, "colour": "good"},
             {"label": "False positives: anxiety", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Fewer deaths", "col": 0, "row": 2, "colour": "good"},
             {"label": "False negatives", "col": 1, "row": 2, "colour": "bad"},
             {"label": "True-negative reassurance", "col": 0, "row": 3, "colour": "good"},
             {"label": "Overdiagnosis, overtreatment", "col": 1, "row": 3, "colour": "bad"}])

# u12-18 Inequalities
B.mk("u12-18", "med-social-gradient", "process", "A gradient, not a gap",
     "Marmot (2010): health worsens at every step down the social ladder, not only for the poorest.",
     "A chain of social position from least to most deprived, with health worse at every step: least deprived; second; middle; fourth; most deprived. The 2020 follow-up found the gap had widened.",
     ["Every step down: worse health.", "Not only the poorest."],
     terms=["social gradient", "Marmot Review", "at every step", "most and least deprived"],
     kind="chain", end="health worse at every step",
     steps=[{"label": "Least deprived"}, {"label": "2nd"}, {"label": "Middle"}, {"label": "4th"}, {"label": "Most deprived"}])

B.mk("u12-18", "med-inequality-actions", "blocks", "What can be done",
     "The inverse care law: good care is least available where it is most needed.",
     "Five actions: proportionate universalism (universal, scaled to disadvantage); Core20PLUS5 (most deprived 20% and other groups, five clinical areas); social prescribing; interpreters, accessible information and reasonable adjustments; advocacy and data that reveal inequalities.",
     ["Proportionate universalism.", "Core20PLUS5.", "Social prescribing.", "Adjustments.", "Advocacy."],
     terms=["Proportionate universalism", "Core20PLUS5", "social prescribing", "interpreters", "inverse care law"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Proportionate universalism", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Core20PLUS5", "note": "most deprived 20% +", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Social prescribing", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Interpreters, adjustments", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Advocate; collect data", "col": 1, "row": 1, "cs": 2, "colour": "muted"}])

B.mk("u12-18", "med-inclusion-health", "radial", "Who bears the worst inequalities",
     "Inclusion health groups have very poor outcomes.",
     "Health inequality in the centre with six arms: most deprived areas; ethnic minority groups; disabled people and people with learning disabilities; severe mental illness; people experiencing homelessness; Gypsy, Roma and Traveller communities and sex workers.",
     ["Deprived areas.", "Ethnic minorities.", "Learning disability.", "Severe mental illness.", "Homelessness.", "GRT communities."],
     terms=["Inclusion health", "homelessness", "Gypsy, Roma and Traveller", "learning disabilities", "severe mental illness"],
     count=7, inward=False, centre={"label": "Worse outcomes"},
     arms=spread([{"label": "Deprived areas"}, {"label": "Ethnic minorities"}, {"label": "Disability, LD"}, {"label": "Severe mental illness"},
                  {"label": "Homelessness"}, {"label": "GRT, sex workers"}]))

# u12-19 Behaviour change
B.mk("u12-19", "med-stages-change", "process", "Stages of change",
     "Relapse is common and part of the cycle, not failure.",
     "A cycle: precontemplation; contemplation; preparation; action; maintenance; relapse returns to an earlier stage.",
     ["Precontemplation.", "Contemplation.", "Preparation.", "Action.", "Maintenance."],
     terms=["precontemplation", "contemplation", "preparation", "action", "maintenance", "relapse"],
     kind="cycle",
     steps=[{"label": "Precontemplation"}, {"label": "Contemplation"}, {"label": "Preparation"}, {"label": "Action"}, {"label": "Maintenance", "note": "relapse common"}])

B.mk("u12-19", "med-vba", "process", "Very brief advice on smoking",
     "Takes 30 seconds; referral to stop smoking services gives the best chance.",
     "A chain: Ask about smoking; Advise that the best way to stop is with support; Act by referring to stop smoking services.",
     ["Ask.", "Advise.", "Act."],
     terms=["Very brief advice", "Ask", "Advise", "Act", "stop smoking services"],
     kind="chain",
     steps=[{"label": "Ask", "note": "do you smoke?"}, {"label": "Advise", "note": "support works best"}, {"label": "Act", "note": "refer"}])

B.mk("u12-19", "med-prevention-paradox", "blocks", "Rose's prevention paradox",
     "A small shift for everyone can prevent more disease than a big change for a few.",
     "Two columns. High-risk strategy: targets those at greatest risk; large benefit to each, but few people. Population strategy: shifts the whole distribution, such as salt intake; small benefit to each, but prevents more disease overall.",
     ["High-risk: big benefit, few people.", "Population: small benefit, many people, more prevented."],
     terms=["population strategy", "high-risk strategy", "prevention paradox", "salt intake"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "High-risk strategy", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Population strategy", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Few at highest risk", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Whole distribution", "note": "e.g. salt", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Big gain each", "col": 0, "row": 2, "colour": "a2"},
             {"label": "More cases prevented", "col": 1, "row": 2, "colour": "good"}])

B.mk("u12-19", "med-comb", "radial", "COM-B",
     "Ask which component is missing before choosing an intervention.",
     "Behaviour in the centre with three arms: capability; opportunity; motivation. COM-B sits at the centre of the Behaviour Change Wheel.",
     ["Capability.", "Opportunity.", "Motivation."],
     terms=["COM-B", "capability", "opportunity", "motivation", "Behaviour Change Wheel"],
     count=4, centre={"label": "Behaviour"},
     arms=spread([{"label": "Capability", "note": "can they?"}, {"label": "Opportunity", "note": "does the setting allow?"}, {"label": "Motivation", "note": "do they want to?"}]))

# u12-20 NHS
B.mk("u12-20", "med-nhs-founding", "blocks", "The NHS founding principles",
     "Founded 5 July 1948, after the Beveridge Report (1942); funded mainly from general taxation.",
     "Three principles: comprehensive; universal; free at the point of use.",
     ["Comprehensive.", "Universal.", "Free at the point of use."],
     terms=["5 July 1948", "Beveridge Report", "comprehensive", "universal", "free at the point of use", "general taxation"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Comprehensive", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Universal", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Free at point of use", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u12-20", "med-nhs-bodies", "blocks", "Who does what (England)",
     "Since the Health and Care Act 2022: 42 integrated care systems, each with an integrated care board.",
     "Six bodies: DHSC sets policy and budget; NHS England leads the NHS; 42 ICBs plan and fund local services; NICE produces guidance and appraises cost-effectiveness (QALYs); CQC regulates and inspects providers; UKHSA protects against infectious and environmental hazards.",
     ["DHSC: policy.", "NHS England: leads.", "ICBs: plan and fund.", "NICE: guidance.", "CQC: inspects.", "UKHSA: protects."],
     terms=["Department of Health and Social Care", "NHS England", "integrated care board", "NICE", "Care Quality Commission", "UK Health Security Agency"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "DHSC", "note": "policy, budget", "col": 0, "row": 0, "colour": "a1"},
             {"label": "NHS England", "note": "leads the NHS", "col": 1, "row": 0, "colour": "a1"},
             {"label": "42 ICBs", "note": "plan and fund locally", "col": 2, "row": 0, "colour": "a3"},
             {"label": "NICE", "note": "guidance; QALYs", "col": 0, "row": 1, "colour": "a2"},
             {"label": "CQC", "note": "inspects providers", "col": 1, "row": 1, "colour": "a4"},
             {"label": "UKHSA", "note": "health protection", "col": 2, "row": 1, "colour": "a5"}])

B.mk("u12-20", "med-care-levels", "process", "Levels of care",
     "Public health sits largely with local authorities; social care is usually means-tested.",
     "A chain: primary care (general practice, community pharmacy, dentistry, optometry); secondary care in hospitals; tertiary specialist centres.",
     ["Primary.", "Secondary.", "Tertiary."],
     terms=["primary care", "secondary care", "tertiary", "local authorities", "means-tested"],
     kind="chain", end="plus community and mental health services",
     steps=[{"label": "Primary", "note": "GP, pharmacy, dentist, optometrist"}, {"label": "Secondary", "note": "hospitals"}, {"label": "Tertiary", "note": "specialist centres"}])

R = [("u12-02", "nurs-four-principles", "The four principles of biomedical ethics"),
     ("u12-02", "nurs-four-quadrants", "The four quadrants of clinical ethics"),
     ("u12-03", "nurs-valid-consent", "Is this consent valid?"),
     ("u12-03", "nurs-mca-principles", "The five principles of the Mental Capacity Act"),
     ("u12-04", "nurs-caldicott", "The eight Caldicott principles"),
     ("u12-05", "nurs-candour-steps", "When something goes wrong: the professional duty of candour"),
     ("u12-06", "nurs-insulin-units-error", "Why 'units' is always written in full"),
     ("u12-07", "nurs-interaction-types", "Types of drug interaction"),
     ("u12-07", "nurs-prescribing-cascade", "A prescribing cascade"),
     ("u12-09", "nurs-deprescribing", "Deprescribing safely"),
     ("u12-10", "nurs-steady-state", "Regular doses build up to a steady state"),
     ("u12-10", "nurs-lithium-safety", "Lithium: a narrow therapeutic range"),
     ("u12-11", "med-who-checklist", "The WHO Surgical Safety Checklist"),
     ("u12-12", "nurs-governance-pillars", "The pillars of clinical governance"),
     ("u12-12", "nurs-audit-cycle", "The audit cycle"),
     ("u12-12", "nurs-research-or-audit", "Research, audit or service evaluation?"),
     ("u12-12", "nurs-pdsa", "The Model for Improvement: PDSA cycles"),
     ("u12-13", "nurs-sbar", "SBAR: escalating clearly"),
     ("u12-14", "nurs-incidence-prevalence", "Incidence fills, prevalence is what's in the pool"),
     ("u12-14", "nurs-relative-absolute", "Relative risk versus absolute risk"),
     ("u12-15", "nurs-confounding", "Confounding"),
     ("u12-16", "nurs-evidence-hierarchy", "A hierarchy of evidence for effectiveness"),
     ("u12-17", "med-lead-time", "Lead-time bias"),
     ("u12-17", "nurs-screening-ppv", "Why a good test still gives false positives"),
     ("u12-18", "nurs-dahlgren-whitehead", "The Dahlgren and Whitehead rainbow"),
     ("u12-19", "nurs-prevention-levels", "Levels of prevention"),
     ("u12-20", "nurs-uk-nhs-structures", "Health is devolved")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
