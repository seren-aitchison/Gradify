"""Nursing u17: diagrams placed from earlier nursing lessons that teach the same content (spec.also)."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u17")
B.reuse("u17-02", "nurs-nmc-code-themes", "The four themes of the NMC Code")
B.reuse("u17-04", "nurs-valid-consent", "Is this consent valid?")
B.reuse("u17-05", "nurs-capacity-assessment", "Assessing capacity under the MCA 2005")
B.reuse("u17-13", "nurs-sharing-information", "Four lawful routes to sharing confidential information")
B.reuse("u17-16", "nurs-candour-steps", "When something goes wrong: the professional duty of candour")
B.reuse("u17-18", "nurs-accountability-arenas", "Four arenas of accountability")
B.reuse("u17-23", "nurs-four-principles", "The four principles of biomedical ethics")
B.mk("u17-17", "nurs-negligence-elements", "process", "The four elements of negligence",
     "The claimant must prove every element on the balance of probabilities. A clear breach is not enough: in Barnett the man would have died anyway, so causation failed.",
     "A chain of four elements: a duty of care was owed; it was breached, judged by Bolam and Bolitho; the breach caused the harm; and the harm was a reasonably foreseeable type of damage. All four must be proved on the balance of probabilities.",
     ["Duty of care was owed.", "The duty was breached: care fell below the standard of a reasonably competent practitioner (Bolam and Bolitho).",
      "The breach caused the harm. In Barnett v Chelsea and Kensington, the man would have died anyway, so causation failed.", "The harm was a reasonably foreseeable type of damage.", "The claimant must prove each element on the balance of probabilities."],
     terms=["Duty of care", "breached", "Bolam", "Bolitho", "caused", "reasonably foreseeable", "damage", "balance of probabilities", "Barnett"],
     kind="chain", expect=["Duty of care", "Breach", "Causation", "Foreseeable damage"],
     steps=[{"label": "Duty of care", "note": "was owed"}, {"label": "Breach", "note": "below a reasonably competent practitioner (Bolam, Bolitho)"},
            {"label": "Causation", "note": "the breach caused the harm (Barnett: it didn't)"}, {"label": "Foreseeable damage", "note": "a reasonably foreseeable type of harm"}],
     end="Each element proved on the balance of probabilities")

B.mk("u17-05", "nurs-mca-principles", "blocks", "The five principles of the Mental Capacity Act",
     "The first three protect the person's right to decide, including to decide unwisely. The last two govern what happens when, after all that, they lack capacity.",
     "Five boxes: assume capacity; take all practicable steps to help the person decide; an unwise decision doesn't mean lack of capacity; anything done for a person who lacks capacity must be in their best interests; choose the less restrictive option.",
     ["A person must be assumed to have capacity unless it is established that they lack it.", "A person isn't to be treated as unable to decide unless all practicable steps to help them have been taken.",
      "A person isn't to be treated as unable to decide merely because they make an unwise decision.", "An act or decision for a person who lacks capacity must be in their best interests.", "Consider whether the purpose can be achieved in a less restrictive way."],
     terms=["assumed to have capacity", "all practicable steps", "unwise decision", "best interests", "less restrictive"],
     cols=5, rows=1, cover=True, rowH=150, expect=["1 Assume capacity", "2 Support the decision", "3 Unwise isn't incapable", "4 Best interests", "5 Less restrictive"],
     blocks=[{"label": "1 Assume capacity", "col": 0, "row": 0, "note": "unless it is established they lack it", "colour": "good"}, {"label": "2 Support the decision", "col": 1, "row": 0, "note": "all practicable steps first", "colour": "good"},
             {"label": "3 Unwise isn't incapable", "col": 2, "row": 0, "note": "an unwise decision alone proves nothing", "colour": "good"}, {"label": "4 Best interests", "col": 3, "row": 0, "note": "for a person who lacks capacity", "colour": "a1"},
             {"label": "5 Less restrictive", "col": 4, "row": 0, "note": "of their rights and freedom", "colour": "a1"}])

B.mk("u17-06", "nurs-mha-sections", "blocks", "Main sections of the Mental Health Act 1983",
     "The sections differ in purpose, length and who can authorise them. A registered mental health or learning disability nurse holds one power directly: section 5(4).",
     "Six boxes: section 2, assessment, up to 28 days; section 3, treatment, up to 6 months, renewable; section 4, emergency assessment, up to 72 hours; section 5(2), doctor's holding power, up to 72 hours; section 5(4), nurse's holding power, up to 6 hours; section 136, police power from a public place to a place of safety, up to 24 hours.",
     ["Section 2: assessment, up to 28 days; AMHP or nearest relative application, two medical recommendations.", "Section 3: treatment, up to 6 months, renewable.", "Section 4: emergency assessment, up to 72 hours, one medical recommendation.",
      "Section 5(2): a doctor's or approved clinician's holding power for an informal inpatient, up to 72 hours.", "Section 5(4): a nurse's holding power, up to 6 hours while awaiting a doctor.", "Section 136: police removal from a public place to a place of safety, up to 24 hours."],
     terms=["Section 2", "28 days", "Section 3", "6 months", "Section 4", "72 hours", "Section 5(2)", "Section 5(4)", "nurse's holding power", "6 hours", "136", "place of safety", "24 hours"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Section 2: up to 28 days", "col": 0, "row": 0, "note": "assessment; two medical recommendations", "colour": "a1"},
             {"label": "Section 3: up to 6 months", "col": 1, "row": 0, "note": "treatment; renewable", "colour": "a5"},
             {"label": "Section 4: up to 72 hours", "col": 2, "row": 0, "note": "emergency assessment; one recommendation", "colour": "a3"},
             {"label": "Section 5(2): up to 72 hours", "col": 0, "row": 1, "note": "doctor's holding power, informal inpatient", "colour": "a4"},
             {"label": "Section 5(4): up to 6 hours", "col": 1, "row": 1, "note": "nurse's holding power, awaiting a doctor", "colour": "bad"},
             {"label": "Section 136: up to 24 hours", "col": 2, "row": 1, "note": "police: public place to a place of safety", "colour": "a2"}])

B.mk("u17-07", "nurs-safeguarding-principles", "radial", "The six safeguarding principles (Care Act, England)",
     "Safeguarding adults is done with the person, not to them: empowerment and proportionality sit alongside protection.",
     "Safeguarding adults in the centre with six principles around it: empowerment, prevention, proportionality, protection, partnership and accountability.",
     ["Empowerment.", "Prevention.", "Proportionality.", "Protection.", "Partnership.", "Accountability."],
     terms=["Empowerment", "prevention", "proportionality", "protection", "partnership", "accountability"],
     count=7, inward=False, centre={"label": "Safeguarding adults", "note": "with the person"},
     arms=[{"label": "Empowerment", "dir": 0}, {"label": "Prevention", "dir": 60}, {"label": "Proportionality", "dir": 120}, {"label": "Protection", "dir": 180}, {"label": "Partnership", "dir": 240}, {"label": "Accountability", "dir": 300}])

B.mk("u17-07", "nurs-adult-abuse-types", "blocks", "Types of abuse in the Care Act statutory guidance",
     "Ten types, several of which are easy to miss: organisational abuse by a service, discriminatory abuse, modern slavery, and self-neglect, which needs no other person at all.",
     "Ten boxes: physical; domestic abuse; sexual; psychological or emotional; financial or material; modern slavery; discriminatory; organisational or institutional; neglect and acts of omission; self-neglect.",
     ["Physical; domestic abuse; sexual; psychological or emotional; financial or material; modern slavery; discriminatory; organisational or institutional; neglect and acts of omission; self-neglect."],
     terms=["Physical", "domestic abuse", "sexual", "psychological", "financial", "modern slavery", "discriminatory", "organisational", "neglect and acts of omission", "self-neglect"],
     shows="The ten types of adult abuse",
     cols=5, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Physical", "col": 0, "row": 0, "colour": "a1"}, {"label": "Domestic abuse", "col": 1, "row": 0, "colour": "a1"}, {"label": "Sexual", "col": 2, "row": 0, "colour": "a1"},
             {"label": "Psychological", "col": 3, "row": 0, "note": "or emotional", "colour": "a1"}, {"label": "Financial", "col": 4, "row": 0, "note": "or material", "colour": "a5"},
             {"label": "Modern slavery", "col": 0, "row": 1, "colour": "a5"}, {"label": "Discriminatory", "col": 1, "row": 1, "colour": "a5"}, {"label": "Organisational", "col": 2, "row": 1, "note": "or institutional", "colour": "a3"},
             {"label": "Neglect", "col": 3, "row": 1, "note": "and acts of omission", "colour": "a3"}, {"label": "Self-neglect", "col": 4, "row": 1, "colour": "a3"}])

B.mk("u17-09", "nurs-acid-test", "decision-tree", "The acid test for a deprivation of liberty",
     "From Cheshire West (2014): it doesn't matter whether the person objects, whether the arrangements are normal for someone with their condition, or how comfortable the placement is. A gilded cage is still a cage.",
     "A decision. Is the person under continuous supervision and control? Are they not free to leave? Do they lack capacity to consent to these arrangements? If all three are yes, they are deprived of their liberty and it must be authorised. A no at any point means this isn't a deprivation of liberty under the test.",
     ["P v Cheshire West and Chester Council [2014] UKSC 19: a person is deprived of their liberty if they are under continuous supervision and control and are not free to leave, and they lack capacity to consent to these arrangements.",
      "It doesn't matter whether the person objects, whether the arrangements are normal for someone with their condition, or whether the placement is comfortable."],
     terms=["Cheshire West", "continuous supervision and control", "not free to leave", "lack capacity to consent", "gilded cage"],
     start="sup", nodes={"sup": {"q": "Under continuous supervision and control?", "yes": "leave", "no": "n1"},
                         "n1": {"outcome": "Not a deprivation of liberty under the acid test", "tone": "neutral"},
                         "leave": {"q": "Not free to leave?", "yes": "cap", "no": "n2"},
                         "n2": {"outcome": "Not a deprivation of liberty under the acid test", "tone": "neutral"},
                         "cap": {"q": "Lacks capacity to consent to the arrangements?", "yes": "dol", "no": "n3"},
                         "n3": {"outcome": "Can consent: their valid consent means it isn't a deprivation", "tone": "good"},
                         "dol": {"outcome": "Deprived of liberty: it must be authorised (DoLS or court)", "tone": "bad"}})

B.mk("u17-09", "nurs-dols-process", "process", "The DoLS process (England and Wales)",
     "DoLS covers people aged 18 or over in hospitals and care homes. Elsewhere, and for 16- and 17-year-olds, a deprivation of liberty needs the Court of Protection.",
     "A chain: the managing authority (hospital or care home) applies to the supervisory body (the local authority); an urgent authorisation lasts up to 7 days, extendable by 7; six assessments (age, mental health, mental capacity, best interests, eligibility, no refusals); a standard authorisation of up to 12 months; a relevant person's representative, with challenge in the Court of Protection under section 21A.",
     ["The managing authority applies to the supervisory body (the local authority).", "An urgent authorisation by the managing authority lasts up to 7 days, extendable by up to 7 more.",
      "A standard authorisation follows six assessments (age, mental health, mental capacity, best interests, eligibility, no refusals) and lasts up to 12 months.", "The person has a relevant person's representative and can challenge in the Court of Protection (section 21A)."],
     terms=["managing authority", "supervisory body", "urgent authorisation", "7 days", "standard authorisation", "six assessments", "12 months", "relevant person's representative", "Court of Protection", "21A"],
     shows="The DoLS process",
     kind="chain", expect=["Apply", "Urgent authorisation", "Six assessments", "Standard authorisation", "Representative and challenge"],
     steps=[{"label": "Apply", "note": "hospital or care home → local authority"}, {"label": "Urgent authorisation", "note": "up to 7 days (+7)"},
            {"label": "Six assessments", "note": "age, mental health, capacity, best interests, eligibility, no refusals"}, {"label": "Standard authorisation", "note": "up to 12 months"},
            {"label": "Representative and challenge", "note": "RPR; Court of Protection (s21A)"}])

B.mk("u17-12", "nurs-data-protection-principles", "blocks", "The data protection principles (UK GDPR)",
     "Six principles govern how personal data are handled, and the seventh, accountability, means being able to show you followed them.",
     "Seven boxes: lawfulness, fairness and transparency; purpose limitation; data minimisation; accuracy; storage limitation; integrity and confidentiality (security); accountability.",
     ["Lawfulness, fairness and transparency.", "Purpose limitation: collect for specified purposes.", "Data minimisation: only what is necessary.", "Accuracy: keep it accurate and up to date.",
      "Storage limitation: keep it no longer than necessary.", "Integrity and confidentiality (security).", "Accountability: be able to show compliance."],
     terms=["Lawfulness, fairness and transparency", "Purpose limitation", "Data minimisation", "Accuracy", "Storage limitation", "Integrity and confidentiality", "Accountability"],
     cols=4, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Lawful, fair, transparent", "col": 0, "row": 0, "colour": "a1"}, {"label": "Purpose limitation", "col": 1, "row": 0, "note": "specified purposes only", "colour": "a1"},
             {"label": "Data minimisation", "col": 2, "row": 0, "note": "only what is necessary", "colour": "a5"}, {"label": "Accuracy", "col": 3, "row": 0, "note": "accurate and up to date", "colour": "a5"},
             {"label": "Storage limitation", "col": 0, "row": 1, "note": "no longer than necessary", "colour": "a4"}, {"label": "Integrity and confidentiality", "col": 1, "row": 1, "note": "security", "colour": "a4"},
             {"label": "Accountability", "col": 2, "row": 1, "note": "be able to show compliance", "colour": "a3", "cs": 2}])

B.mk("u17-13", "nurs-caldicott", "blocks", "The eight Caldicott principles",
     "Seven principles limit how confidential information is used. The seventh balances them: the duty to share information for individual care is as important as the duty to protect confidentiality.",
     "Eight boxes: justify the purpose; use confidential information only when necessary; use the minimum necessary; access on a strict need-to-know basis; everyone understands their responsibilities; comply with the law; the duty to share information for individual care is as important as the duty to protect confidentiality; inform people and service users about how their information is used.",
     ["Justify the purpose.", "Use confidential information only when necessary.", "Use the minimum necessary.", "Access on a strict need-to-know basis.", "Everyone must understand their responsibilities.", "Comply with the law.",
      "The duty to share information for individual care is as important as the duty to protect confidentiality.", "Inform people about how their information is used."],
     terms=["Caldicott", "Justify the purpose", "only when necessary", "minimum necessary", "need-to-know", "responsibilities", "Comply with the law", "duty to share"],
     cols=4, rows=2, cover=True, rowH=90,
     blocks=[{"label": "1 Justify the purpose", "col": 0, "row": 0, "colour": "a1"}, {"label": "2 Only when necessary", "col": 1, "row": 0, "colour": "a1"},
             {"label": "3 Minimum necessary", "col": 2, "row": 0, "colour": "a1"}, {"label": "4 Need-to-know access", "col": 3, "row": 0, "colour": "a1"},
             {"label": "5 Understand responsibilities", "col": 0, "row": 1, "colour": "a5"}, {"label": "6 Comply with the law", "col": 1, "row": 1, "colour": "a5"},
             {"label": "7 The duty to share", "col": 2, "row": 1, "note": "for individual care: as important as protecting confidentiality", "colour": "good"}, {"label": "8 Inform people", "col": 3, "row": 1, "note": "how their information is used", "colour": "a4"}])

B.mk("u17-22", "nurs-boundary-continuum", "blocks", "The boundary continuum",
     "Professional care sits in the middle. Both ends harm: under-involvement neglects people, over-involvement blurs the relationship and is a common route to boundary violations.",
     "Three boxes in a line: under-involvement (distance, coldness, neglect); the zone of helpfulness (warm, empathic, professional care); over-involvement (special treatment, excessive disclosure, secrets, contact outside work, gifts).",
     ["Under-involvement: distance, coldness, neglect, ignoring needs.", "Zone of helpfulness: warm, empathic, professional care.", "Over-involvement: special treatment, excessive personal disclosure, secrets, contact outside work, gifts.",
      "Warning signs: extra time with one patient, sharing personal contact details, keeping secrets, feeling defensive when colleagues comment."],
     terms=["Under-involvement", "Zone of helpfulness", "Over-involvement", "special treatment", "personal disclosure", "secrets", "gifts"],
     cols=3, rows=1, cover=True, rowH=140, expect=["Under-involvement", "Zone of helpfulness", "Over-involvement"],
     blocks=[{"label": "Under-involvement", "col": 0, "row": 0, "note": "distance, coldness, neglect, ignoring needs", "colour": "bad"},
             {"label": "Zone of helpfulness", "col": 1, "row": 0, "note": "warm, empathic, professional care", "colour": "good"},
             {"label": "Over-involvement", "col": 2, "row": 0, "note": "special treatment, disclosure, secrets, contact outside work, gifts", "colour": "bad"}])

B.mk("u17-26", "nurs-best-interests-checklist", "blocks", "The best interests checklist (MCA section 4)",
     "Best interests is not what the professional thinks is best: it starts from the person's own wishes, feelings, beliefs and values, and from involving them as fully as possible.",
     "Seven boxes: no assumptions from age, appearance, condition or behaviour; consider all relevant circumstances; could they regain capacity and can it wait; involve the person as fully as possible; for life-sustaining treatment, not motivated by a desire to bring about death; their past and present wishes, feelings, beliefs and values; consult others, including an IMCA where required.",
     ["Don't make assumptions based on age, appearance, condition or behaviour.", "Consider all relevant circumstances.", "Consider whether the person is likely to regain capacity, and whether the decision can wait.",
      "Permit and encourage the person to participate as fully as possible.", "For life-sustaining treatment, don't be motivated by a desire to bring about the person's death.",
      "Consider the person's past and present wishes and feelings, beliefs and values.", "Consult others: people named by the person, carers, attorneys and deputies; involve an IMCA where required."],
     terms=["age, appearance, condition or behaviour", "all relevant circumstances", "regain capacity", "participate", "life-sustaining treatment", "wishes and feelings", "beliefs and values", "Consult", "IMCA"],
     cols=4, rows=2, cover=True, rowH=96,
     blocks=[{"label": "No assumptions", "col": 0, "row": 0, "note": "from age, appearance, condition, behaviour", "colour": "a1"}, {"label": "All circumstances", "col": 1, "row": 0, "note": "everything relevant", "colour": "a1"},
             {"label": "Regain capacity?", "col": 2, "row": 0, "note": "can the decision wait?", "colour": "a5"}, {"label": "Involve the person", "col": 3, "row": 0, "note": "as fully as possible", "colour": "good"},
             {"label": "Life-sustaining treatment", "col": 0, "row": 1, "note": "not motivated by wanting death", "colour": "a3"}, {"label": "Their wishes and values", "col": 1, "row": 1, "note": "past and present; beliefs", "colour": "good"},
             {"label": "Consult others", "col": 2, "row": 1, "note": "carers, attorneys, deputies; IMCA where required", "colour": "a4", "cs": 2}])

B.mk("u17-28", "nurs-ftp-stages", "process", "NMC fitness to practise: the stages",
     "Most concerns never reach a hearing: many are closed at screening or handled locally, and case examiners can close a case or agree undertakings before adjudication.",
     "A chain of five stages: referral; screening; investigation; case examiners decide whether there is a case to answer; adjudication by the Fitness to Practise Committee at a hearing or meeting.",
     ["Referral: from employers, the public, the police, other regulators or self-referral.", "Screening: is it about fitness to practise and does it need investigation?", "Investigation: evidence is gathered and the registrant responds.",
      "Case examiners decide whether there is a case to answer: close, advice, warning, undertakings, or refer.", "Adjudication: a hearing or meeting decides the facts, misconduct, current impairment and any sanction."],
     terms=["Referral", "self-referral", "Screening", "Investigation", "Case examiners", "case to answer", "undertakings", "Adjudication", "hearing"],
     kind="chain", expect=["Referral", "Screening", "Investigation", "Case examiners", "Adjudication"],
     steps=[{"label": "Referral", "note": "employer, public, police, self"}, {"label": "Screening", "note": "fitness to practise? many closed"}, {"label": "Investigation", "note": "evidence; registrant responds"},
            {"label": "Case examiners", "note": "case to answer? advice, warning, undertakings"}, {"label": "Adjudication", "note": "hearing or meeting; impairment; sanction"}])

B.mk("u17-28", "nurs-ftp-sanctions", "layers", "NMC sanctions, from least to most severe",
     "The panel starts with the least restrictive sanction and moves up only as far as is needed to protect the public and uphold standards.",
     "Five layers from least to most severe: no further action; caution order (one to five years); conditions of practice order (up to three years); suspension order (up to one year); striking-off order (usually no restoration application for five years).",
     ["No further action.", "Caution order: one to five years, recorded on the register.", "Conditions of practice order: up to three years.", "Suspension order: up to one year, reviewed before expiry.", "Striking-off order: removal from the register; usually no application to restore for five years."],
     terms=["No further action", "Caution order", "five years", "Conditions of practice order", "three years", "Suspension order", "one year", "Striking-off order"],
     shows="NMC sanctions in order of severity",
     shape="stack", count=5, expect=["No further action", "Caution order", "Conditions of practice", "Suspension", "Striking-off"], arrowLabel="more severe",
     items=[{"label": "No further action", "colour": "good"}, {"label": "Caution order", "detail": "1 to 5 years, on the register", "colour": "a1"},
            {"label": "Conditions of practice", "detail": "up to 3 years", "colour": "a5"}, {"label": "Suspension", "detail": "up to 1 year, reviewed", "colour": "a3"},
            {"label": "Striking-off", "detail": "usually no restoration application for 5 years", "colour": "bad"}])

B.save()
