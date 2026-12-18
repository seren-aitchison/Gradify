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

B.mk("u17-03", "nurs-standard-of-care-cases", "process", "The cases that set the standard of care",
     "Inexperience doesn't lower the standard: it is set by the post. If you are unsure, seek help.",
     "A chain of four cases: Donoghue v Stevenson (1932): a duty to take reasonable care for those you could foresee harming; Bolam (1957): acting in line with a responsible body of professional opinion; Bolitho (1998): that opinion must withstand logical analysis; Wilsher (1988): the standard is that of the post, not the person's experience.",
     ["Donoghue v Stevenson [1932].", "Bolam v Friern Hospital Management Committee [1957].", "Bolitho v City and Hackney Health Authority [1998]: logical analysis.", "Wilsher v Essex Area Health Authority [1988]: the standard of the post."],
     terms=["Donoghue v Stevenson", "Bolam", "responsible body of professional opinion", "Bolitho", "logical analysis", "Wilsher", "post"],
     kind="chain", end="the standard: a reasonably competent practitioner in that post",
     steps=[{"label": "Donoghue v Stevenson", "note": "1932: a duty of reasonable care"}, {"label": "Bolam", "note": "1957: a responsible body of opinion"},
            {"label": "Bolitho", "note": "1998: opinion must be logical"}, {"label": "Wilsher", "note": "1988: standard of the post"}])

B.mk("u17-03", "nurs-duty-kinds", "blocks", "Three kinds of duty",
     "A nurse can face fitness to practise action for breaching the Code even when there is no legal liability.",
     "Three boxes: legal (negligence and statute: the courts); professional (the NMC Code: fitness to practise); contractual (the employer: contract and policies).",
     ["Legal: negligence and statute.", "Professional: the NMC Code.", "Contractual: to the employer."],
     terms=["Legal", "Professional", "Contractual", "NMC Code", "fitness to practise"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Legal", "col": 0, "row": 0, "note": "negligence and statute: the courts", "colour": "a1"},
             {"label": "Professional", "col": 1, "row": 0, "note": "the NMC Code: fitness to practise", "colour": "a5"},
             {"label": "Contractual", "col": 2, "row": 0, "note": "the employer: contract, policies", "colour": "a3"}])

B.mk("u17-08", "nurs-child-abuse-categories", "blocks", "Categories of child abuse",
     "The welfare of the child is paramount. Children are recognised as victims of domestic abuse in their own right.",
     "Four main categories across the top: physical, emotional, sexual and neglect. Below, wider forms: child sexual and criminal exploitation including county lines; female genital mutilation; domestic abuse.",
     ["Physical, emotional, sexual and neglect.", "Child sexual and criminal exploitation, including county lines.", "Female genital mutilation.", "Domestic abuse."],
     terms=["Physical", "emotional", "sexual", "neglect", "county lines", "female genital mutilation", "Domestic Abuse Act"],
     cols=4, rows=2, cover=True, rowH=84,
     blocks=[{"label": "Physical", "col": 0, "row": 0, "colour": "bad"}, {"label": "Emotional", "col": 1, "row": 0, "colour": "a5"},
             {"label": "Sexual", "col": 2, "row": 0, "colour": "a4"}, {"label": "Neglect", "col": 3, "row": 0, "colour": "a1"},
             {"label": "Exploitation", "col": 0, "row": 1, "cs": 2, "note": "sexual, criminal, county lines", "colour": "a3"},
             {"label": "FGM", "col": 2, "row": 1, "note": "mandatory reporting", "colour": "a3"},
             {"label": "Domestic abuse", "col": 3, "row": 1, "note": "children are victims", "colour": "a3"}])

B.mk("u17-08", "nurs-child-concern-response", "process", "Acting on a child safeguarding concern",
     "Don't wait for proof: assessment is the safeguarding system's job. For known FGM in a girl under 18, regulated professionals in England and Wales must report to the police themselves.",
     "A chain: notice a concern; discuss with the named or designated safeguarding nurse; refer to children's social care, or the police in an emergency; record the facts, the child's words and who you told; share information to protect the child.",
     ["Act on concerns; don't wait for proof.", "Discuss with the named or designated safeguarding nurse.", "Refer to children's social care or police.", "Record facts, the child's words, who you shared with.", "FGM mandatory reporting to the police."],
     terms=["don't wait for proof", "named or designated safeguarding nurse", "children's social care", "police", "child's words", "FGM mandatory reporting"],
     kind="chain", end="known FGM in a girl under 18: you must report to the police yourself",
     steps=[{"label": "Concern", "note": "don't wait for proof"}, {"label": "Discuss", "note": "named safeguarding nurse"},
            {"label": "Refer", "note": "children's social care; police if urgent"}, {"label": "Record", "note": "facts, the child's words"}])

B.mk("u17-10", "nurs-rights-types", "layers", "Absolute, limited and qualified rights",
     "Qualified rights can be interfered with only if the interference is lawful, pursues a legitimate aim, and is necessary and proportionate.",
     "Three layers from strongest protection down: absolute rights (Article 3: never limited); limited rights (Article 5: only in set circumstances such as lawful detention); qualified rights (Articles 8 and 9: may be interfered with if lawful, legitimate, necessary and proportionate).",
     ["Absolute: Article 3.", "Limited: Article 5, such as lawful detention under mental health law.", "Qualified: Articles 8 and 9, if lawful, legitimate aim, necessary and proportionate."],
     terms=["Absolute", "Article 3", "Limited", "Article 5", "Qualified", "Article 8", "necessary and proportionate"],
     shape="stack", count=3, expect=["Absolute", "Limited", "Qualified"], arrowLabel="more room for lawful interference",
     items=[{"label": "Absolute", "detail": "Article 3: never limited", "colour": "bad"},
            {"label": "Limited", "detail": "Article 5: only in set circumstances, such as lawful detention", "colour": "a4"},
            {"label": "Qualified", "detail": "Articles 8, 9: lawful, legitimate, necessary, proportionate", "colour": "a1"}])

B.mk("u17-11", "nurs-discrimination-types", "blocks", "Prohibited conduct under the Equality Act 2010",
     "A neutral-looking blanket rule can still be unlawful if it disadvantages a group and can't be justified.",
     "Six boxes: direct discrimination; indirect discrimination; discrimination arising from disability; failure to make reasonable adjustments; harassment; victimisation.",
     ["Direct discrimination.", "Indirect discrimination unless proportionate.", "Discrimination arising from disability.", "Failure to make reasonable adjustments.", "Harassment.", "Victimisation."],
     terms=["Direct discrimination", "Indirect discrimination", "Discrimination arising from disability", "reasonable adjustments", "Harassment", "Victimisation", "anticipatory"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Direct", "col": 0, "row": 0, "note": "less favourable because of a characteristic", "colour": "bad"},
             {"label": "Indirect", "col": 1, "row": 0, "note": "a neutral rule that disadvantages a group, unless justified", "colour": "a4"},
             {"label": "Arising from disability", "col": 2, "row": 0, "note": "because of something linked to it, unless justified", "colour": "a4"},
             {"label": "No reasonable adjustments", "col": 0, "row": 1, "note": "the duty is anticipatory", "colour": "a5"},
             {"label": "Harassment", "col": 1, "row": 1, "note": "violates dignity, hostile environment", "colour": "a5"},
             {"label": "Victimisation", "col": 2, "row": 1, "note": "punished for complaining", "colour": "a5"}])

B.mk("u17-14", "nurs-ig-roles", "blocks", "Who owns information governance",
     "Three named roles carry organisational responsibility, but every member of staff is responsible for handling information properly.",
     "Three boxes: Caldicott Guardian (protects confidentiality, enables appropriate sharing); Senior Information Risk Owner (owns information risk); Data Protection Officer (advises on and monitors compliance). Beneath: every member of staff, with mandatory training.",
     ["Caldicott Guardian.", "Senior Information Risk Owner (SIRO).", "Data Protection Officer (DPO).", "Every member of staff."],
     terms=["Caldicott Guardian", "Senior Information Risk Owner", "Data Protection Officer", "Every member of staff", "mandatory training"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Caldicott Guardian", "col": 0, "row": 0, "note": "confidentiality and sharing", "colour": "a1"},
             {"label": "SIRO", "col": 1, "row": 0, "note": "owns information risk", "colour": "a3"},
             {"label": "DPO", "col": 2, "row": 0, "note": "advises, monitors compliance", "colour": "a5"},
             {"label": "Everyone: handle information properly and complete training", "col": 0, "row": 1, "cs": 3, "colour": "good"}])

B.mk("u17-14", "nurs-security-habits", "radial", "Information security in practice",
     "Access is personal and audited. Sharing a smartcard or password, even once, is a security breach and a disciplinary matter.",
     "Secure information in the centre with six habits: your own login and smartcard; lock screens and position them for privacy; approved, secure methods such as NHS email; no personal devices or messaging apps unless approved; report phishing; confidential waste bins.",
     ["Use your own login and smartcard.", "Lock screens.", "Use secure, approved methods.", "No personal devices or messaging apps unless approved.", "Report phishing.", "Confidential waste bins."],
     terms=["own login and smartcard", "Lock screens", "secure NHS email", "messaging apps", "phishing", "confidential waste"],
     count=7, centre={"label": "Secure information", "note": "access is personal and audited"},
     arms=[{"label": "Own login", "note": "never share a smartcard", "dir": 0}, {"label": "Lock screens", "note": "and position them", "dir": 60},
           {"label": "Approved channels", "note": "secure NHS email", "dir": 120}, {"label": "No personal apps", "note": "unless approved", "dir": 180},
           {"label": "Report phishing", "dir": 240}, {"label": "Confidential waste", "dir": 300}])

B.mk("u17-15", "nurs-record-corrections", "blocks", "Correcting records and late entries",
     "The original must always stay readable. Falsifying records is serious misconduct and may be a crime.",
     "Three boxes. Corrections: leave the original visible (a single line on paper, the amendment function electronically), with reason, date, time and name. Late entries: clearly labelled, with the time of writing and the time of the event. Falsification: never write up care you didn't give or backdate an entry.",
     ["Corrections leave the original visible, with reason, date, time and name.", "Late entries labelled with both times.", "Falsifying records is serious misconduct and may be a criminal offence."],
     terms=["original visible", "single line", "amendment function", "Late entries", "Falsifying records", "criminal offence"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Corrections", "col": 0, "row": 0, "note": "original visible; reason, date, time, name", "colour": "a1"},
             {"label": "Late entries", "col": 1, "row": 0, "note": "labelled; time written and time of event", "colour": "a3"},
             {"label": "Never falsify", "col": 2, "row": 0, "note": "no backdating, no obs you didn't do", "colour": "bad"}])

B.mk("u17-19", "nurs-after-incident", "process", "After a patient safety incident",
     "Report near misses too: they reveal risks before anyone is hurt. Most incidents come from system factors, so the response focuses on learning.",
     "A chain: make the patient safe and get help; be open with the patient and family (duty of candour); report and record the facts, without blame; take part in the review honestly and reflect; support colleagues who may be second victims.",
     ["Make the patient safe and get help.", "Be open: duty of candour.", "Report and record the facts.", "Take part in the review honestly.", "Support colleagues involved: second victims."],
     terms=["Make the patient safe", "duty of candour", "Report and record", "review", "second victims", "Near miss"],
     kind="chain",
     steps=[{"label": "Make safe", "note": "get help"}, {"label": "Be open", "note": "duty of candour"},
            {"label": "Report", "note": "facts, no blame"}, {"label": "Review", "note": "honestly; reflect"}, {"label": "Support", "note": "second victims"}])

B.mk("u17-19", "nurs-incident-reporting-routes", "blocks", "Where incidents are reported",
     "Report locally first. Some incidents must also go to external bodies.",
     "Top: the local reporting system, feeding LFPSE nationally, with organisations responding under PSIRF in England. Below, external routes: HSE under RIDDOR; MHRA Yellow Card for medicines and devices; the coroner.",
     ["Local system; LFPSE nationally.", "PSIRF (2022) sets the response.", "RIDDOR to the HSE.", "Yellow Card to the MHRA.", "The coroner."],
     terms=["Learn from Patient Safety Events", "Patient Safety Incident Response Framework", "RIDDOR", "Yellow Card", "coroner"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Local system → LFPSE", "col": 0, "row": 0, "cs": 3, "note": "response under PSIRF (England)", "colour": "a1"},
             {"label": "HSE: RIDDOR", "col": 0, "row": 1, "note": "certain injuries, dangerous occurrences", "colour": "a4"},
             {"label": "MHRA: Yellow Card", "col": 1, "row": 1, "note": "medicines, devices", "colour": "a3"},
             {"label": "Coroner", "col": 2, "row": 1, "note": "deaths that must be referred", "colour": "a5"}])

B.mk("u17-20", "nurs-concern-escalation", "layers", "Routes for raising a concern",
     "Start locally where it's safe, and escalate if it isn't resolved. Emergencies and safeguarding concerns follow their own immediate routes.",
     "Four steps: locally (nurse in charge, line manager; for students, practice supervisor, assessor and university); a Freedom to Speak Up guardian; senior managers and the board; external bodies such as the CQC or NMC.",
     ["Locally first, where safe.", "Freedom to Speak Up guardians.", "Senior managers, the board.", "External bodies such as the CQC or NMC."],
     terms=["Locally first", "Freedom to Speak Up guardians", "board", "CQC", "NMC"],
     shape="stack", count=4, expect=["Locally", "Speak Up guardian", "Senior managers, board", "External"], arrowLabel="escalate if not resolved",
     items=[{"label": "Locally", "detail": "nurse in charge, manager; students: supervisor, university", "colour": "a1"},
            {"label": "Speak Up guardian", "detail": "independent, confidential support", "colour": "a3"},
            {"label": "Senior managers, board", "colour": "a4", "detail": "if still unresolved"},
            {"label": "External", "detail": "CQC, NMC, other regulators", "colour": "a5"}])

B.mk("u17-21", "nurs-protected-disclosure", "process", "What makes a disclosure protected",
     "You don't need to be right, only to hold a reasonable belief. Any clause that tries to stop a protected disclosure is void.",
     "A chain: information the worker reasonably believes shows wrongdoing (a crime, a breach of legal obligation, a miscarriage of justice, danger to health and safety, environmental damage, or concealment); a reasonable belief it is in the public interest; disclosed to the employer or a prescribed person such as the NMC or CQC; protected from detriment and dismissal.",
     ["Reasonably believes the information shows wrongdoing.", "In the public interest.", "To the employer or a prescribed person (NMC, CQC).", "Protected from detriment and dismissal."],
     terms=["reasonably believes", "public interest", "employer", "prescribed person", "detr", "Public Interest Disclosure Act 1998"],
     kind="chain", end="a grievance about your own employment is different: use the grievance procedure",
     steps=[{"label": "Wrongdoing", "note": "reasonably believed"}, {"label": "Public interest"},
            {"label": "Right recipient", "note": "employer, or NMC/CQC"}, {"label": "Protected", "note": "from detriment, dismissal"}])

B.mk("u17-24", "nurs-end-of-life-law", "blocks", "What the law allows at the end of life",
     "Proportionate symptom control intended to relieve suffering is lawful and good practice, even if it might shorten life.",
     "Two columns. Lawful: withholding or withdrawing treatment not in the person's best interests (Bland); respecting a capable refusal; double effect: proportionate symptom relief intended to relieve suffering. Unlawful: euthanasia (murder or manslaughter); assisting suicide (Suicide Act 1961, section 2), unless and until a new law is in force.",
     ["Withdrawing treatment not in best interests is lawful (Airedale NHS Trust v Bland).", "Double effect.", "Euthanasia is murder or manslaughter.", "Assisting suicide: section 2 of the Suicide Act 1961."],
     terms=["Airedale NHS Trust v Bland", "Double effect", "intention", "Euthanasia", "murder", "Suicide Act 1961"],
     cols=2, rows=3, cover=True, rowH=80, narrowGrid=True, narrowRowH=96,
     blocks=[{"label": "Lawful", "col": 0, "row": 0, "colour": "good"}, {"label": "Unlawful", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Withholding or withdrawing", "col": 0, "row": 1, "note": "not in best interests, or refused (Bland)", "colour": "good"},
             {"label": "Euthanasia", "col": 1, "row": 1, "note": "murder or manslaughter", "colour": "bad"},
             {"label": "Double effect", "col": 0, "row": 2, "note": "proportionate relief; intention to relieve", "colour": "good"},
             {"label": "Assisting suicide", "col": 1, "row": 2, "note": "Suicide Act 1961 s2 (check reform status)", "colour": "bad"}])

B.mk("u17-24", "nurs-after-death", "process", "After a death",
     "Registered nurses can verify an expected death if trained and authorised. Some deaths must go to the coroner or procurator fiscal.",
     "A chain: verification of death by a trained, authorised registered nurse or doctor; certification of the cause by a doctor, scrutinised by a medical examiner in England and Wales; referral to the coroner or procurator fiscal if sudden, unexplained, violent, unnatural, in state detention or linked to care; care for the family and respect for cultural and religious wishes.",
     ["Verification of death by trained, authorised registered nurses.", "Certification by a doctor; medical examiner.", "Coroner or procurator fiscal referral.", "Respect cultural and religious wishes."],
     terms=["Verification of death", "Certification", "medical examiner", "coroner", "procurator fiscal", "cultural and religious wishes"],
     kind="chain",
     steps=[{"label": "Verify", "note": "trained, authorised RN"}, {"label": "Certify", "note": "doctor; medical examiner"},
            {"label": "Refer if needed", "note": "coroner or procurator fiscal"}, {"label": "Family", "note": "cultural, religious wishes"}])

B.mk("u17-25", "nurs-adrt-check", "decision-tree", "Is this advance decision binding? (England and Wales)",
     "A valid, applicable advance decision has the same effect as a refusal made today. If there is genuine doubt, life-sustaining treatment can be given while the Court of Protection decides.",
     "A decision. Was it made at 18 or over with capacity, and not withdrawn, overridden by a later LPA or contradicted by the person's actions? If not, it isn't valid: decide in best interests, taking it into account. Does it apply to this treatment and these circumstances? If not, it isn't applicable. Does it refuse life-sustaining treatment? If not, it is binding. If it does, is it in writing, signed, witnessed and stating 'even if life is at risk'? If yes, it is binding; if not, it doesn't bind for life-sustaining treatment.",
     ["Made at 18 or over with capacity.", "Valid: not withdrawn, not overridden by a later LPA, not acted against.", "Applicable to the treatment and circumstances.", "Life-sustaining treatment: in writing, signed, witnessed, 'even if life is at risk'.", "Same effect as a contemporaneous refusal."],
     terms=["18 or over", "valid", "applicable", "life-sustaining treatment", "in writing", "witnessed", "even if life is at risk", "contemporaneous refusal"],
     start="v", nodes={"v": {"q": "Made at 18+ with capacity, and not withdrawn, overridden or acted against?", "yes": "a", "no": "nv"},
                       "nv": {"outcome": "Not valid: best interests, taking it into account", "tone": "neutral"},
                       "a": {"q": "Does it apply to this treatment and these circumstances?", "yes": "l", "no": "na"},
                       "na": {"outcome": "Not applicable: best interests", "tone": "neutral"},
                       "l": {"q": "Does it refuse life-sustaining treatment?", "yes": "f", "no": "b1"},
                       "b1": {"outcome": "Binding: treating against it may be battery", "tone": "good"},
                       "f": {"q": "In writing, signed, witnessed, and 'even if life is at risk'?", "yes": "b2", "no": "nb"},
                       "b2": {"outcome": "Binding", "tone": "good"},
                       "nb": {"outcome": "Not binding for life-sustaining treatment", "tone": "warn"}})

B.mk("u17-25", "nurs-advance-instruments", "blocks", "Advance decisions and related documents",
     "Only an advance decision or an attorney can refuse treatment for the person. An advance decision can only refuse, never demand.",
     "Four boxes. Advance decision to refuse treatment: legally binding if valid and applicable. Advance statement: wishes and preferences, not binding but must be considered. Lasting power of attorney (health and welfare): an attorney decides, registered with the Office of the Public Guardian. ReSPECT and DNACPR: clinical recommendations, not advance decisions.",
     ["Advance decision: binding if valid and applicable.", "Advance statement: not legally binding.", "Lasting power of attorney (health and welfare): registered with the Office of the Public Guardian.", "ReSPECT and DNACPR are clinical recommendations."],
     terms=["Advance statement", "not legally binding", "Lasting power of attorney", "Office of the Public Guardian", "ReSPECT", "DNACPR"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Advance decision", "col": 0, "row": 0, "note": "refuses specified treatment; binding if valid and applicable", "colour": "a5"},
             {"label": "Advance statement", "col": 1, "row": 0, "note": "wishes, preferences; not binding but considered", "colour": "a3"},
             {"label": "LPA (health and welfare)", "col": 0, "row": 1, "note": "an attorney decides; registered with the OPG", "colour": "a1"},
             {"label": "ReSPECT, DNACPR", "col": 1, "row": 1, "note": "clinical recommendations, not advance decisions", "colour": "muted"}])

B.mk("u17-27", "nurs-ftp-grounds", "blocks", "Grounds for a fitness to practise allegation",
     "Most clinical errors are handled locally. Dishonesty is treated very seriously, judged by the Ivey v Genting test.",
     "Six grounds: misconduct; lack of competence; a criminal conviction or caution; physical or mental health; not having the necessary knowledge of English; a determination by another regulator.",
     ["Misconduct.", "Lack of competence.", "Criminal conviction or caution.", "Physical or mental health.", "Knowledge of English.", "Determination by another regulator."],
     terms=["Misconduct", "Lack of competence", "criminal conviction or caution", "Physical or mental health", "knowledge of English", "another health or social care regulator"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Misconduct", "col": 0, "row": 0, "note": "dishonesty, abuse of position", "colour": "bad"},
             {"label": "Lack of competence", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Conviction or caution", "col": 2, "row": 0, "note": "tell the NMC promptly", "colour": "a5"},
             {"label": "Health", "col": 0, "row": 1, "note": "physical or mental, affecting practice", "colour": "a1"},
             {"label": "English language", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Another regulator", "col": 2, "row": 1, "note": "its determination", "colour": "a2"}])

B.mk("u17-27", "nurs-current-impairment", "process", "Is fitness to practise impaired today?",
     "Panels look forward, not just back. Honesty after an error, insight and remediation matter greatly.",
     "A chain of questions: what happened; is the concern remediable; has it been remedied (training, reflection); does the registrant show insight; what is the risk of repetition; would public confidence require a finding anyway.",
     ["Is the concern remediable?", "Has it been remedied?", "Insight.", "Risk of repetition.", "Public interest."],
     terms=["impaired", "remediable", "remedied", "insight", "risk of rep"],
     kind="chain",
     steps=[{"label": "What happened?"}, {"label": "Remediable?"}, {"label": "Remedied?", "note": "training, reflection"},
            {"label": "Insight?"}, {"label": "Risk of repetition?"}, {"label": "Public confidence?"}])

B.reuse("u17-01", "nurs-nmc-functions", "What the NMC does")
B.reuse("u17-01", "nurs-revalidation", "Revalidation")
B.reuse("u17-01", "nurs-regulator-union-inspector", "Regulators, unions and inspectors")
B.reuse("u17-03", "nurs-negligence-elements", "The four elements of negligence")
B.reuse("u17-08", "nurs-neglect-signs", "Signs of neglect")
B.reuse("u17-08", "nurs-child-protection-process", "The child protection process")
B.reuse("u17-10", "nurs-echr-articles", "Convention rights in healthcare")
B.reuse("u17-10", "nurs-freda", "FREDA")
B.reuse("u17-11", "nurs-protected-characteristics", "The nine protected characteristics")
B.reuse("u17-14", "nurs-caldicott", "The eight Caldicott principles")
B.reuse("u17-15", "nurs-good-record", "What makes a good record")
B.reuse("u17-15", "nurs-record-lifecycle", "The life of a record")
B.reuse("u17-19", "nurs-error-types", "Types of error and the right response")
B.reuse("u17-20", "nurs-graded-assertiveness", "Graded assertiveness")
B.reuse("u17-27", "nurs-ftp-stages", "NMC fitness to practise: the stages")
B.reuse("u17-27", "nurs-ftp-sanctions", "NMC sanctions")

B.save()
