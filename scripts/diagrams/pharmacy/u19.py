"""Pharmacy 19, registration assessment and foundation training."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u19")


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


# u19-01
row("u19-01", "pha-ra-papers", "The registration assessment: two papers",
    "Part 2 provides the reference extracts; bring nothing.",
    "Two papers. Part 1: calculations, 40 questions, on-screen calculator. Part 2: clinical and professional practice, 120 SBA and EMQ questions with extracts provided.",
    ["Part 1: 40 calculations.", "Part 2: 120 SBA and EMQ."],
    ["Part 1", "40 questions", "Part 2", "120 single best answer and extended matching questions", "on-screen calculator"],
    [("Part 1", "40 calculations · on-screen calculator", "a1"), ("Part 2", "120 SBA + EMQ · extracts provided", "a3")], rowH=140)

B.mk("u19-01", "pha-ra-rules", "blocks", "Rules that shape your preparation",
     "Check the GPhC website for current timings, dates and rules.",
     "Four rules: limited attempts (currently three); the pass mark is standard-set, not fixed; results include topic feedback; reasonable adjustments if you apply in time.",
     ["3 attempts.", "Standard-set pass mark.", "Topic feedback.", "Adjustments."],
     terms=["currently three", "standard setting", "feedback by topic", "Reasonable adjustments"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "3 attempts", "note": "currently", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Pass mark", "note": "standard-set, varies", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Topic feedback", "note": "guides resits", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Adjustments", "note": "apply in time", "col": 1, "row": 1, "colour": "a4"}])

# u19-02
B.mk("u19-02", "pha-framework-parts", "blocks", "What the assessment framework covers",
     "Higher-weighted: cardiovascular, infection, endocrine, CNS.",
     "Three parts. Clinical areas by body system with weightings. Professional areas: law, ethics, governance, public health, safe practice. Calculation types: doses, concentrations, dilutions, infusion rates, displacement values.",
     ["Clinical.", "Professional.", "Calculations."],
     terms=["Clinical areas", "weightings", "Professional areas", "displacement values"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Clinical", "note": "by system; weighted (CV, infection, endocrine, CNS)", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Professional", "note": "law, ethics, governance, safety", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Calculations", "note": "doses, dilutions, infusions, displacement", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u19-02", "pha-revision-weight", "blocks", "Where to spend revision time",
     "Map revision to the framework: weight by importance and weakness.",
     "A two-by-two grid of framework weighting against personal weakness. High-weighted and weak: top priority. High-weighted and strong: regular practice. Low-weighted and weak: prioritise next. Low-weighted and strong: light review.",
     ["Weighted + weak: top.", "Weighted + strong: regular.", "Low + weak: next.", "Low + strong: light."],
     terms=["weight time by importance and weakness", "Map your revision to the framework"],
     cols=3, rows=3, cover=True, rowH=70,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Weak for you", "col": 1, "row": 0, "colour": "muted"}, {"label": "Strong for you", "col": 2, "row": 0, "colour": "muted"},
             {"label": "High-weighted", "col": 0, "row": 1, "colour": "muted"},
             {"label": "Top priority", "col": 1, "row": 1, "colour": "bad"}, {"label": "Regular practice", "col": 2, "row": 1, "colour": "a3"},
             {"label": "Lower-weighted", "col": 0, "row": 2, "colour": "muted"},
             {"label": "Prioritise next", "col": 1, "row": 2, "colour": "a3"}, {"label": "Light review", "col": 2, "row": 2, "colour": "good"}])

# u19-03
B.mk("u19-03", "pha-sba-method", "process", "Answering an SBA",
     "About a minute per question; no negative marking (check current rules).",
     "A chain: read the lead-in first; read the scenario for key details (age, renal function, pregnancy, interactions); answer before looking at the options; eliminate, then compare the rest against the exact question.",
     ["Lead-in.", "Scenario.", "Answer first.", "Eliminate."],
     terms=["Read the lead-in first", "answer before looking at the options", "Eliminate clearly wrong options", "about a minute per question"],
     kind="chain", end="flag and return if stuck",
     steps=[{"label": "Lead-in first"}, {"label": "Scenario", "note": "age, eGFR, pregnancy"}, {"label": "Answer first"}, {"label": "Eliminate, compare"}])

B.mk("u19-03", "pha-sba-anatomy", "blocks", "Anatomy of an SBA",
     "Several options may be reasonable; one is best in context.",
     "Three parts: a short scenario (patient, medicines, results); a lead-in (\"Which is the most appropriate action?\"); five options with plausible distractors.",
     ["Scenario.", "Lead-in.", "Five options."],
     terms=["a lead-in", "five options", "Distractors are plausible"],
     cols=1, rows=3, cover=True, rowH=60,
     blocks=[{"label": "Scenario: patient, medicines, results", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Lead-in: \"Which is the most appropriate action?\"", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Five options: plausible distractors, one best", "col": 0, "row": 2, "colour": "a4"}])

# u19-04
B.mk("u19-04", "pha-emq-anatomy", "blocks", "Anatomy of an EMQ",
     "Each option may be used once, more than once, or not at all.",
     "Four parts: a theme; an option list; an instruction; two or more scenarios.",
     ["Theme.", "Options.", "Instruction.", "Scenarios."],
     terms=["A theme", "an option list", "an instruction", "two or more scenarios", "more than once"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Theme", "note": "e.g. antiepileptic ADRs", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Option list", "note": "reusable", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Instruction", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Scenarios", "note": "2 or more", "col": 3, "row": 0, "colour": "a5"}])

row("u19-04", "pha-emq-themes", "Themes that suit EMQ revision",
    "Similar options are deliberate: find the feature that separates them.",
    "Five themes: adverse effects; interactions; monitoring; counselling points; classifications.",
    ["ADRs.", "Interactions.", "Monitoring.", "Counselling.", "Classifications."],
    ["adverse effects, interactions, monitoring, counselling points, and classifications", "discriminating features"],
    [("Adverse effects", None, None), ("Interactions", None, None), ("Monitoring", None, None), ("Counselling", None, None), ("Classifications", None, None)], rowH=110)

# u19-05
B.mk("u19-05", "pha-bnf-monograph", "radial", "What a BNF monograph gives you",
     "The online BNF (via NICE) is updated monthly; BNFC for children.",
     "A monograph in the centre with eight sections: indications and doses; contraindications; cautions; interactions; side effects; renal and hepatic impairment; pregnancy and breastfeeding; monitoring and patient advice.",
     ["Doses.", "Contraindications.", "Cautions.", "Interactions.", "Side effects.", "Renal, hepatic.", "Pregnancy.", "Monitoring."],
     terms=["Monographs", "renal and hepatic impairment", "Treatment summaries", "BNFC"],
     count=9, inward=False, centre={"label": "Monograph"},
     arms=spread([{"label": "Doses"}, {"label": "Contraindications"}, {"label": "Cautions"}, {"label": "Interactions"}, {"label": "Side effects"}, {"label": "Renal, hepatic"}, {"label": "Pregnancy, BF"}, {"label": "Monitoring, advice"}]))

table("u19-05", "pha-which-reference", "Which reference for which question",
      "In the assessment, answers often hinge on details in the extract.",
      "Seven references. SPC: product details, licensing. NICE and CKS: guidance. MEP: law and ethics. Drug Tariff: NHS reimbursement. SPS: specialist advice. UKTIS: pregnancy. TOXBASE: poisoning.",
      ["SPC.", "NICE, CKS.", "MEP.", "Drug Tariff.", "SPS.", "UKTIS.", "TOXBASE."],
      ["SPC", "MEP", "Drug Tariff", "SPS", "UKTIS", "TOXBASE"],
      [("Licensing, product detail", "SPC"), ("Treatment guidance", "NICE, CKS"), ("Law and ethics", "MEP"), ("NHS reimbursement", "Drug Tariff"),
       ("Specialist advice", "SPS"), ("Pregnancy", "UKTIS"), ("Poisoning", "TOXBASE")])

# u19-06
B.mk("u19-06", "pha-spacing-curve", "graph", "Why spaced repetition works",
     "Illustrative: each well-timed review slows forgetting.",
     "Memory retention against days. Without review, retention falls steeply. With reviews at increasing intervals (days 1, 3, 7), each review restores it and the next decline is slower.",
     ["Fast decay without review.", "Reviews at 1, 3, 7 days.", "Slower decay each time."],
     terms=["Spaced repetition", "increasing intervals", "Retrieval practice"],
     range={"x": [0, 14], "y": [0, 100]}, ticks=[[0, 1, 3, 7, 14], [50, 100]], grid=True, height=300,
     axisLabels=["days", "retention %"], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "100*exp(-0.5*x)", "domain": [0, 14], "colour": "a2", "width": 3, "label": "no review", "labelAt": [3.2, 14]},
             {"expr": "100*exp(-0.5*x)", "domain": [0, 1], "colour": "a1", "width": 3},
             {"expr": "100*exp(-0.25*(x-1))", "domain": [1, 3], "colour": "a1", "width": 3},
             {"expr": "100*exp(-0.12*(x-3))", "domain": [3, 7], "colour": "a1", "width": 3},
             {"expr": "100*exp(-0.05*(x-7))", "domain": [7, 14], "colour": "a1", "width": 3, "label": "spaced reviews", "labelAt": [11, 80]}],
     marks=[{"x": 1, "to": 100}, {"x": 3, "to": 100}, {"x": 7, "to": 100}],
     checks=[{"type": "value", "expr": "100*exp(-0.05*(x-7))", "x": 14, "between": [65, 75], "name": "retained after reviews"},
             {"type": "value", "expr": "100*exp(-0.5*x)", "x": 14, "between": [0, 1], "name": "lost without review"}])

table("u19-06", "pha-revision-techniques", "Revision techniques that work",
      "Check calculation answers for reasonableness.",
      "Four techniques. Retrieval practice: questions, flashcards, blank-page recall. Spaced repetition: increasing intervals. Interleaving: mix topics. Error analysis: why was it wrong; keep a list and revisit weekly.",
      ["Retrieval.", "Spacing.", "Interleaving.", "Error analysis."],
      ["Retrieval practice", "Spaced repetition", "Interleaving", "Analyse mistakes", "recurring errors"],
      [("Retrieval practice", "Questions, flashcards, blank page"), ("Spaced repetition", "Increasing intervals"), ("Interleaving", "Mix topics"), ("Error analysis", "Why wrong? Weekly error list")])

# u19-07
B.mk("u19-07", "pha-foundation-year", "process", "The 52-week foundation year",
     "Check GPhC and NHS England requirements for your year.",
     "A chain: start in an approved setting; progress reviews at intervals; sit the registration assessment; final declaration of competence. Alongside: supervised prescribing practice with a designated prescribing practitioner.",
     ["Start.", "Progress reviews.", "Assessment.", "Declaration."],
     terms=["52-week programme", "Progress reviews", "final declaration of competence", "designated prescribing practitioner"],
     kind="chain", end="final declaration → register",
     steps=[{"label": "Start", "note": "approved setting"}, {"label": "Progress reviews"}, {"label": "Registration assessment"}])

row("u19-07", "pha-foundation-sectors", "Where foundation training happens",
    "From 2025/26, trainees build prescribing competence for registration in 2026.",
    "Four settings: community; hospital; general practice; split across sectors.",
    ["Community.", "Hospital.", "GP.", "Split."],
    ["community, hospital, general practice, or split across sectors", "2025/26"],
    [("Community", None, "a1"), ("Hospital", None, "a3"), ("General practice", None, "a4"), ("Split", "across sectors", "a5")])

# u19-08
B.mk("u19-08", "pha-lo-domains", "blocks", "The four learning outcome domains",
     "Outcomes are assessed at levels such as \"does\".",
     "Four domains: person-centred care and collaboration; professional practice; leadership and management; education and research.",
     ["Person-centred care.", "Professional practice.", "Leadership.", "Education, research."],
     terms=["person-centred care and collaboration", "professional practice", "leadership and management", "education and research"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Person-centred care", "note": "and collaboration", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Professional practice", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Leadership", "note": "and management", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Education", "note": "and research", "col": 1, "row": 1, "colour": "a5"}])

table("u19-08", "pha-evidence-types", "Evidence for the e-portfolio",
      "Quality over quantity; remove patient-identifiable details.",
      "Four types. Supervised learning events: case-based discussion, mini-CEX, DOPS, medication-related consultation frameworks. Multi-source feedback from colleagues and patients. Reflective accounts. Records of learning.",
      ["SLEs.", "MSF.", "Reflective accounts.", "Records of learning."],
      ["Supervised learning events", "mini-CEX", "Multi-source feedback", "Reflective accounts"],
      [("Supervised learning events", "CbD, mini-CEX, DOPS, MRCF"), ("Multi-source feedback", "Colleagues and patients"), ("Reflective accounts", "On feedback"), ("Records of learning", "Mapped to outcomes")])

# u19-09
B.mk("u19-09", "pha-supervisor-role", "radial", "What the designated supervisor does",
     "Raise problems early; know where to go if it isn't working.",
     "Supervisor in the centre with six roles: plan training; supervise; observe practice; give feedback; complete progress reviews and the final declaration; support wellbeing.",
     ["Plan.", "Supervise.", "Observe.", "Feedback.", "Reviews.", "Wellbeing."],
     terms=["Plan training", "give feedback", "progress reviews", "Support wellbeing"],
     count=7, centre={"label": "Supervisor"},
     arms=spread([{"label": "Plan training"}, {"label": "Supervise"}, {"label": "Observe"}, {"label": "Feedback"}, {"label": "Reviews, declaration"}, {"label": "Wellbeing"}]))

B.mk("u19-09", "pha-pendleton-rules", "process", "Pendleton's rules for feedback",
     "Seek feedback actively; respond constructively.",
     "A chain: the learner says what went well; the observer adds what went well; the learner says what could be better; the observer adds; agree an action plan.",
     ["Learner: well.", "Observer: well.", "Learner: better.", "Observer: better.", "Plan."],
     terms=["Pendleton's rules", "Seek feedback actively"],
     kind="chain", end="agree an action plan",
     steps=[{"label": "Learner: went well"}, {"label": "Observer: went well"}, {"label": "Learner: improve"}, {"label": "Observer: improve"}])

# u19-10
B.mk("u19-10", "pha-registration-steps", "process", "From trainee to registrant",
     "You can't practise until your name appears on the register.",
     "A chain: pass the registration assessment; complete foundation training with the final declaration; apply to the GPhC (identity, fitness to practise declarations, fee); appear on the register, with prescriber annotation where applicable.",
     ["Pass.", "Declaration.", "Apply.", "On the register."],
     terms=["Pass the registration assessment", "final declaration", "fitness to practise declarations", "independent prescriber annotation"],
     kind="chain", end="practise only once registered",
     steps=[{"label": "Pass assessment"}, {"label": "Final declaration"}, {"label": "Apply to GPhC"}, {"label": "On the register"}])

B.mk("u19-10", "pha-new-registrant", "blocks", "New responsibilities and support",
     "Plan CPD and revalidation from day one.",
     "Two columns. New responsibilities: responsible pharmacist, professional decisions, supervising others, prescribing within scope. Support: preceptorship, mentors, peer networks, Pharmacist Support.",
     ["Responsibilities.", "Support."],
     terms=["acting as responsible pharmacist", "preceptorship", "Pharmacist Support", "peer networks"],
     cols=2, rows=1, cover=True, rowH=150,
     blocks=[{"label": "New responsibilities", "note": "RP · decisions · supervising · prescribing", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Support", "note": "preceptorship · mentors · peers · Pharmacist Support", "col": 1, "row": 0, "colour": "good"}])

# u19-11
B.mk("u19-11", "pha-revalidation-records", "blocks", "Annual revalidation records",
     "Missing the deadline risks removal from the register.",
     "Each year: four CPD records (at least two planned); one peer discussion; one reflective account.",
     ["4 CPD (2 planned).", "1 peer discussion.", "1 reflective account."],
     terms=["four CPD records", "two planned", "one peer discussion", "one reflective account"],
     cols=6, rows=2, cover=True, rowH=80,
     blocks=[{"label": "CPD", "note": "planned", "col": 0, "row": 0, "colour": "a1"}, {"label": "CPD", "note": "planned", "col": 1, "row": 0, "colour": "a1"},
             {"label": "CPD", "col": 2, "row": 0, "colour": "a1"}, {"label": "CPD", "col": 3, "row": 0, "colour": "a1"},
             {"label": "Peer discussion", "col": 4, "row": 0, "colour": "a3"}, {"label": "Reflective account", "col": 5, "row": 0, "colour": "a4"},
             {"label": "4 CPD (≥ 2 planned) + 1 peer discussion + 1 reflective account, every year", "col": 0, "row": 1, "cs": 6, "colour": "muted"}])

table("u19-11", "pha-good-cpd", "Writing records that count",
      "A sample is reviewed and feedback given.",
      "Three records. CPD: link learning to real practice and patients; describe action and impact. Peer discussion: someone you trust who understands your work, not necessarily a pharmacist. Reflective account: how you meet GPhC standards, using a recent example.",
      ["CPD: impact.", "Peer: trusted, any profession.", "Reflective: standards."],
      ["link learning to real practice", "not necessarily a pharmacist", "one or more GPhC standards"],
      [("CPD record", "Learning → action → benefit to people"), ("Peer discussion", "Trusted peer; needn't be a pharmacist"), ("Reflective account", "Meeting GPhC standards: recent example")])

R = [("u19-08", "med-gmp-domains", "Good medical practice domains")] if False else []
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
