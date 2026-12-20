"""Veterinary 12, public health and professional practice."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u12")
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


# u12-01 One Health
radial("u12-01", "vet-one-health", "One Health",
       "Defined by the quadripartite One Health High-Level Expert Panel in 2021.",
       "A centre, One Health, linking three interdependent parts: people; animals, domestic and wild; ecosystems and the environment. The quadripartite partners are WHO, FAO, WOAH and UNEP.",
       ["People.", "Animals.", "Ecosystems."],
       ["One Health", "people", "animals", "ecosystems", "quadripartite"],
       "One Health", [("People", "WHO"), ("Animals", "WOAH, FAO"), ("Ecosystems", "UNEP")], offset=0)

chain("u12-01", "vet-spillover", "How spillover happens",
      "About 60% of emerging infectious disease events in people were zoonotic (Jones and colleagues, 2008).",
      "A chain: changes in land use, farming, trade and climate; more contact between wildlife, livestock and people; a pathogen crosses species; an emerging disease in people, such as avian influenza, Ebola or SARS-CoV-2.",
      ["Drivers.", "More contact.", "Species jump.", "Emerging disease."],
      ["land use", "spillover", "zoonotic", "60%"],
      [("Land use, farming, trade, climate", None), ("More contact", "wildlife, livestock, people"), ("Pathogen jumps species", None)],
      "Emerging disease in people", endColour="bad")

B.reuse("u12-01", "bio-resistance-selection", "Antimicrobial use selects resistant bacteria, a One Health problem shared by animals and people.")

# u12-02 Zoonoses
table("u12-02", "vet-zoonoses-table", "Important zoonoses and their sources",
      "Pregnant women should avoid lambing ewes and cat litter trays.",
      "Six rows: Campylobacter and Salmonella, poultry and food; E. coli O157, cattle and farm visits; toxoplasmosis, cat faeces and undercooked meat; ringworm, cattle and cats; leptospirosis, rat or cattle urine; Q fever and chlamydial abortion, lambing ewes.",
      ["Campylobacter.", "E. coli O157.", "Toxoplasmosis.", "Ringworm.", "Leptospirosis.", "Q fever."],
      ["Campylobacter", "E. coli O157", "Toxoplasmosis", "Ringworm", "Leptospirosis", "Q fever"],
      [("Campylobacter, Salmonella", "Poultry, food"), ("E. coli O157", "Cattle, farm visits"), ("Toxoplasmosis", "Cat faeces, undercooked meat"),
       ("Ringworm", "Cattle, cats"), ("Leptospirosis", "Rat or cattle urine"), ("Q fever, chlamydia", "Lambing ewes")])

row("u12-02", "vet-zoonosis-routes", "Four routes from animals to people",
    "Q fever spreads by inhalation of dust and aerosols.",
    "Four boxes: direct contact with skin, saliva or birth products; faecal-oral, including food and water; inhalation of dust or aerosols; vectors such as ticks.",
    ["Direct contact.", "Faecal-oral.", "Inhalation.", "Vectors."],
    ["Direct contact", "Faecal-oral", "Inhalation", "Vectors"],
    [("Direct contact", "birth products", "a1"), ("Faecal-oral", "food, water", "a3"), ("Inhalation", "dust, aerosols", "a4"), ("Vectors", "ticks: Lyme", "a5")])

radial("u12-02", "vet-zoonosis-prevention", "Preventing zoonoses",
       "People with weakened immunity need extra care.",
       "A centre, prevention, with five arms: hand washing; protective clothing; farm hygiene and handwashing facilities at open farms; cooking meat properly; rodent control and vaccinating animals.",
       ["Hand washing.", "Protective clothing.", "Farm hygiene.", "Cooking.", "Rodents, vaccination."],
       ["hand washing", "protective clothing", "cooking meat properly", "controlling rodents"],
       "Prevent zoonoses", [("Hand washing", None), ("Protective clothing", None), ("Farm hygiene", "open farm facilities"),
                            ("Cook meat", None), ("Rodents, vaccines", None)], offset=0)

# u12-03 Food safety
chain("u12-03", "vet-meat-inspection", "Checks from farm to carcass",
      "Findings are fed back to farmers and vets to improve herd health.",
      "A chain: food chain information on medicines and health; ante-mortem inspection of live animals; slaughter; post-mortem inspection of carcass and organs; decision on fitness for human consumption.",
      ["Food chain information.", "Ante-mortem.", "Slaughter.", "Post-mortem.", "Fit or not."],
      ["Food chain information", "Ante-mortem inspection", "Post-mortem inspection", "fit for human consumption"],
      [("Food chain information", "medicines, health"), ("Ante-mortem", "live animal"), ("Slaughter", None), ("Post-mortem", "carcass, organs")],
      "Fit for human consumption?")

table("u12-03", "vet-food-roles", "Who keeps meat safe",
      "CCTV has been mandatory in slaughterhouses in England since 2018.",
      "Four rows: the Food Standards Agency runs meat hygiene official controls; official veterinarians and meat hygiene inspectors inspect and enforce; food business operators use HACCP; the Veterinary Medicines Directorate runs residue surveillance.",
      ["FSA.", "OVs.", "HACCP.", "VMD residues."],
      ["Food Standards Agency", "Official veterinarians", "HACCP", "Veterinary Medicines Directorate"],
      [("Food Standards Agency", "Official controls"), ("Official vets, inspectors", "Inspect, enforce"), ("Food businesses", "HACCP"),
       ("VMD", "Residue surveillance")])

# u12-04 Disease control
B.mk("u12-04", "vet-zones", "blocks", "Zones around an infected premises",
     "Avian influenza example; distances are set for each outbreak.",
     "Nested zones: the infected premises at the centre; a protection zone of around 3 km; a surveillance zone of around 10 km.",
     ["Infected premises.", "3 km protection.", "10 km surveillance."],
     terms=["Protection", "surveillance zones", "3 km and 10 km"],
     cols=3, rows=1, cover=True, rowH=110, narrowGrid=True,
     blocks=[{"label": "Infected premises", "note": "restrictions, cull", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Protection zone", "note": "around 3 km", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Surveillance zone", "note": "around 10 km", "col": 2, "row": 0, "colour": "a1"}])

chain("u12-04", "vet-outbreak-control", "Controlling an outbreak",
      "Defra sets policy; APHA investigates and controls in Great Britain.",
      "A chain: restrictions on the suspect premises; confirmation; culling of infected and in-contact animals with compensation for healthy ones; zones, standstills and licensing; vaccination where used; cleansing, disinfection and surveillance to prove freedom.",
      ["Restrict.", "Confirm.", "Cull.", "Zones.", "Prove freedom."],
      ["Restrictions", "Culling", "compensation", "Movement standstills", "prove freedom"],
      [("Restrict suspect premises", None), ("Confirm", None), ("Cull", "compensation"), ("Zones, standstills", None), ("Vaccinate?", "sometimes")],
      "Cleanse, surveil, prove freedom")

table("u12-04", "vet-control-tradeoffs", "The trade-offs of disease control",
      "Speed is critical: rapid detection and reporting limit spread.",
      "Two columns. Benefits: protects national herds, trade and public health. Costs: animals slaughtered, economic losses for farms and rural businesses, emotional distress. Vaccination reduces culling but may affect trade.",
      ["Benefits.", "Costs.", "Vaccination trade-off."],
      ["trade", "economic losses", "emotional distress", "Vaccination can reduce culling"],
      [("Benefits", "Costs"), ("Protects herds", "Animals slaughtered"), ("Protects trade", "Losses for farms, rural business"),
       ("Protects public health", "Distress; vaccination can hit trade")])

# u12-05 Surveillance
table("u12-05", "vet-surveillance-types", "Three kinds of surveillance",
      "Good surveillance depends on the willingness of vets and farmers to report.",
      "Three rows: passive (scanning), vets and farmers report and submit samples or carcasses; active, planned testing such as TB testing or wild bird sampling; syndromic, patterns such as rising abortion or mortality before diagnosis.",
      ["Passive.", "Active.", "Syndromic."],
      ["Passive (scanning) surveillance", "Active surveillance", "Syndromic surveillance"],
      [("Passive (scanning)", "Reports, samples, carcasses"), ("Active", "Planned tests: TB, wild birds"), ("Syndromic", "Patterns before a diagnosis")])

row("u12-05", "vet-surveillance-bodies", "Who runs surveillance",
    "SRUC Veterinary Services does scanning surveillance in Scotland.",
    "Three boxes: APHA, an executive agency of Defra, with Veterinary Investigation Centres and post-mortem services; SRUC Veterinary Services in Scotland; the Veterinary Medicines Directorate, publishing UK-VARSS on antibiotic sales and resistance.",
    ["APHA.", "SRUC.", "VMD: UK-VARSS."],
    ["Veterinary Investigation Centres", "SRUC Veterinary Services", "UK-VARSS"],
    [("APHA", "Investigation Centres", "a1"), ("SRUC", "Scotland", "a3"), ("VMD", "UK-VARSS report", "a4")])

# u12-06 Epidemiology
B.mk("u12-06", "vet-prevalence-calc", "blocks", "Calculating prevalence",
     "Incidence counts new cases over a period instead.",
     "30 lame cows in a herd of 200: 30 divided by 200 is 0.15, a prevalence of 15% at that point in time.",
     ["30 lame.", "200 in herd.", "15%."],
     terms=["Prevalence", "30 lame cows in a herd of 200", "15%"],
     cols=3, rows=1, cover=True, rowH=100, narrowGrid=True,
     blocks=[{"label": "30 lame", "note": "cases now", "col": 0, "row": 0, "colour": "a1"},
             {"label": "÷ 200 cows", "note": "herd", "col": 1, "row": 0, "colour": "a3"},
             {"label": "= 15%", "note": "prevalence", "col": 2, "row": 0, "colour": "good"}])

table("u12-06", "vet-sens-spec", "Sensitivity and specificity",
      "No test is perfect; combining tests or repeat herd testing improves accuracy.",
      "Two rows. Sensitivity: proportion of truly diseased animals that test positive. Specificity: proportion of truly healthy animals that test negative.",
      ["Sensitivity.", "Specificity."],
      ["Sensitivity", "Specificity", "truly diseased", "truly healthy"],
      [("Sensitivity", "Diseased animals testing positive"), ("Specificity", "Healthy animals testing negative")])

B.reuse("u12-06", "med-ppv-prevalence", "When disease is rare, many positives are false: predictive value depends on prevalence.")
B.reuse("u12-06", "med-study-designs", "Cross-sectional, case-control, cohort and randomised designs answer different questions.")
# u12-07 RCVS
row("u12-07", "vet-rcvs-roles", "What the RCVS does",
    "Established by Royal Charter in 1844.",
    "Four boxes: keeps the register; sets standards for education and conduct; accredits degrees; investigates concerns.",
    ["Register.", "Standards.", "Accredits.", "Investigates."],
    ["Royal College of Veterinary Surgeons", "register", "accredits degrees", "investigates concerns"],
    [("Register", None, "a1"), ("Standards", "education, conduct", "a3"), ("Accredits", "degrees", "a4"), ("Investigates", "concerns", "a5")], rowH=100)

chain("u12-07", "vet-rcvs-concerns", "How a concern is handled",
      "Most concerns are resolved without a hearing.",
      "A chain: a concern about serious professional misconduct, a conviction or fraudulent registration; investigation; most resolved without a hearing; serious cases go to the Disciplinary Committee, which can warn or reprimand, suspend, or remove from the register.",
      ["Concern.", "Investigation.", "Hearing if serious.", "Sanction."],
      ["serious professional misconduct", "Disciplinary Committee", "suspend", "remove"],
      [("Concern raised", None), ("RCVS investigates", "most resolved"), ("Disciplinary Committee", "serious cases")],
      "Warn, suspend or remove")

table("u12-07", "vet-schedule-3", "Who may do veterinary surgery?",
      "The 1966 Act is widely seen as outdated; reform has been discussed.",
      "Two rows. Registered veterinary surgeons: veterinary surgery. Registered veterinary nurses under Schedule 3: certain medical treatment and minor surgery, not entering a body cavity, under a vet's direction.",
      ["Vets.", "RVNs: Schedule 3."],
      ["Veterinary Surgeons Act 1966", "Schedule 3", "body cavity"],
      [("Registered vet", "Veterinary surgery"), ("RVN (Schedule 3)", "Minor surgery, no body cavity; vet directs")])

# u12-08 Code
radial("u12-08", "vet-code-principles", "The five principles of practice",
       "Supporting guidance covers consent, prescribing and certification.",
       "A centre, the RCVS Code, with five principles: professional competence; honesty and integrity; independence and impartiality; client confidentiality and trust; professional accountability.",
       ["Competence.", "Honesty.", "Independence.", "Confidentiality.", "Accountability."],
       ["professional competence", "honesty and integrity", "independence and impartiality", "client confidentiality and trust", "professional accountability"],
       "RCVS Code", [("Competence", None), ("Honesty, integrity", None), ("Independence", "impartiality"), ("Confidentiality", "and trust"),
                     ("Accountability", None)], offset=0)

table("u12-08", "vet-code-duties", "Key duties under the Code",
      "Animal welfare is the vet's primary consideration.",
      "Three rows: provide 24-hour emergency first aid and pain relief, possibly through arrangements; prescribe POM-V only for animals under the vet's care (remote prescribing allowed in some cases since 2023); never certify anything that cannot be verified.",
      ["24-hour first aid.", "Under care.", "Honest certification."],
      ["24-hour emergency first aid and pain relief", "under the care", "POM-V"],
      [("24-hour cover", "First aid, pain relief"), ("POM-V", "Animal under your care"), ("Certify", "Only what you can verify")])

# u12-09 Consent
row("u12-09", "vet-consent-elements", "What informed consent needs",
    "Consent can be withdrawn.",
    "Four boxes: given by the owner or authorised agent with capacity; informed of procedure, risks and benefits; told the alternatives; told the likely costs. Recorded, usually on a signed form for anaesthesia.",
    ["Owner or agent.", "Risks, benefits.", "Alternatives.", "Costs."],
    ["authorised agent", "informed", "alternatives", "costs"],
    [("Owner or agent", "with capacity", "a1"), ("Risks, benefits", None, "a3"), ("Alternatives", "incl. euthanasia", "a4"), ("Costs", "estimate", "a5")])

stack("u12-09", "vet-spectrum-care", "A spectrum of care",
      "Contextualised care fits the animal, the client's circumstances and the evidence.",
      "Three levels for one problem: basic care; intermediate options; advanced (gold standard) care. Each has benefits and limitations to explain, while protecting welfare.",
      ["Basic.", "Intermediate.", "Advanced."],
      ["spectrum of care", "Contextualised care", "gold standard"],
      [("Advanced", "most intensive, most costly"), ("Intermediate", "fewer tests or simpler treatment"), ("Basic", "essential care, lowest cost")],
      "more intensive")

# u12-10 Records
radial("u12-10", "vet-record-contents", "What a clinical record contains",
       "Records should be clear, accurate, contemporaneous and complete.",
       "A centre, clinical record, with six arms: history; examination findings; diagnoses and tests; treatments and medicines with doses and batch numbers; consent; advice and client communications.",
       ["History.", "Findings.", "Tests.", "Medicines.", "Consent.", "Communications."],
       ["contemporaneous", "batch numbers", "consent", "communications"],
       "Clinical record", [("History", None), ("Examination", None), ("Diagnoses, tests", None), ("Medicines", "doses, batch"),
                           ("Consent", None), ("Advice, calls", None)], offset=0)

B.mk("u12-10", "vet-disclosure", "decision-tree", "Can I disclose without consent?",
     "Document the decision and disclose only what is necessary.",
     "Has the client consented? If yes, disclose. If no, is there a serious risk to animal welfare or public health, a legal requirement or a public interest? If no, keep confidential. If yes, disclose only what is needed, and document it.",
     ["Consent: disclose.", "Serious risk or law: limited disclosure.", "Otherwise confidential."],
     terms=["consent", "animal welfare", "public health", "public interest"],
     start="a", nodes={"a": {"q": "Sharing without the client's consent?", "yes": "b", "no": "ok"},
                       "ok": {"outcome": "With consent: disclose", "tone": "good"},
                       "b": {"q": "Serious welfare or public health risk, or legal duty?", "yes": "y", "no": "x"},
                       "x": {"outcome": "Keep confidential", "tone": "a1"},
                       "y": {"outcome": "Disclose only what is needed; record why", "tone": "a3"}})

# u12-11 Certification
row("u12-11", "vet-cert-types", "Certificates vets sign",
    "Demand for export health certificates has grown since the UK left the EU.",
    "Four boxes: export health certificates (Official Veterinarians); pet travel animal health certificates; fitness, vaccination and insurance certificates; equine passport and food chain certificates.",
    ["Export.", "Pet travel.", "Fitness, vaccination.", "Equine."],
    ["Export health certificates", "animal health certificates", "vaccination certificates", "equine passports"],
    [("Export health", "Official Vets", "a1"), ("Pet travel", "animal health cert.", "a3"), ("Fitness, vaccination", "insurance", "a4"),
     ("Equine passport", "food chain", "a5")])

table("u12-11", "vet-cert-principles", "Principles of certification",
      "Dishonest or careless certification is serious professional misconduct.",
      "Four rows: certify only facts you know to be true; be clear and not misleading; never sign blank certificates or ones for others to complete; understand what you certify and keep records.",
      ["Know it's true.", "Clear.", "No blanks.", "Keep records."],
      ["know", "unambiguous", "blank", "keep copies"],
      [("Only what you know", "Own knowledge or reliable evidence"), ("Clear", "Not misleading"), ("Never blank", "Or for others to finish"),
       ("Understand it", "Keep copies")])

# u12-12 Welfare law
row("u12-12", "vet-welfare-needs", "The five welfare needs (duty of care)",
    "The Animal Welfare Act 2006 applies in England and Wales.",
    "Five boxes: a suitable environment; a suitable diet; ability to exhibit normal behaviour; housing with or apart from other animals; protection from pain, suffering, injury and disease.",
    ["Environment.", "Diet.", "Behaviour.", "Company.", "Protection."],
    ["duty of care", "five welfare needs", "suitable environment", "suitable diet", "normal behaviour"],
    [("Environment", None, "a1"), ("Diet", None, "a3"), ("Normal behaviour", None, "a4"), ("With or apart", "other animals", "a5"),
     ("Protection", "pain, injury, disease", "good")], rowH=100)

B.reuse("u12-12", "vet-welfare-law", "UK welfare law: the 2006 Act, sentencing up to five years, and the Sentience Act 2022.")
B.reuse("u12-12", "vet-five-domains", "The Five Domains model links nutrition, environment, health and interactions to mental state.")

# u12-13 Team
table("u12-13", "vet-practice-team", "The practice team",
      "Vets remain responsible for delegating within competence and the law.",
      "Four rows: registered veterinary nurses, nursing care, anaesthesia monitoring, Schedule 3 procedures; student veterinary nurses, under supervision; SQPs, prescribe and supply POM-VPS and NFA-VPS medicines; care assistants, receptionists, managers and others.",
      ["RVNs.", "Students.", "SQPs.", "Wider team."],
      ["Registered veterinary nurses", "Student veterinary nurses", "Suitably qualified persons", "POM-VPS"],
      [("RVN", "Nursing, anaesthesia, Schedule 3"), ("Student VN", "Under supervision"), ("SQP", "POM-VPS, NFA-VPS"),
       ("Wider team", "Assistants, reception, managers")])

B.mk("u12-13", "vet-delegation", "decision-tree", "Can I delegate this task?",
     "Handovers, checklists and briefings reduce errors.",
     "Is the task within the person's competence? If no, do not delegate. Is it permitted by law for them (for example Schedule 3 for RVNs)? If no, do not delegate. If yes to both, delegate with clear communication.",
     ["Competent?", "Legal?", "Delegate clearly."],
     terms=["delegating", "competence", "permitted by law"],
     start="a", nodes={"a": {"q": "Within their competence?", "yes": "b", "no": "x1"},
                       "x1": {"outcome": "Do not delegate", "tone": "bad"},
                       "b": {"q": "Permitted by law for them?", "yes": "ok", "no": "x2"},
                       "x2": {"outcome": "Do not delegate", "tone": "bad"},
                       "ok": {"outcome": "Delegate, with a clear handover", "tone": "good"}})

# u12-14 Governance
B.reuse("u12-14", "nurs-audit-cycle", "Clinical audit compares practice with a standard, makes changes and re-audits.")

table("u12-14", "vet-governance-tools", "Clinical governance tools",
      "The RCVS Practice Standards Scheme promotes standards through voluntary accreditation.",
      "Three rows: surgical safety checklists adapted from the WHO checklist; morbidity and mortality rounds and significant event analysis, learning without blame; monitoring outcomes such as post-operative infection rates.",
      ["Checklists.", "M&M, SEA.", "Outcomes."],
      ["Surgical safety checklists", "Morbidity and mortality", "significant event analysis", "post-operative infection rates"],
      [("Safety checklist", "Adapted from WHO"), ("M&M, significant events", "Learn without blame"), ("Outcome monitoring", "e.g. infection rates")])

row("u12-14", "vet-pico", "PICO: a veterinary example",
    "RCVS Knowledge supports EBVM with critically appraised topics.",
    "Four boxes with an illustrative question. Patient: dogs with cruciate rupture. Intervention: TPLO. Comparison: lateral suture. Outcome: return to normal function.",
    ["Patient.", "Intervention.", "Comparison.", "Outcome."],
    ["PICO", "Patient, Intervention, Comparison, Outcome", "critically appraised topics"],
    [("Patient", "dogs, cruciate rupture", "a1"), ("Intervention", "TPLO", "a3"), ("Comparison", "lateral suture", "a4"), ("Outcome", "normal function", "good")])

# u12-15 Wellbeing
radial("u12-15", "vet-pressures", "Pressures on vets",
       "Vets in the UK had a suicide rate about four times the general population (Bartram and Baldwin, 2010).",
       "A centre, pressures, with five arms: long hours and out-of-hours work; moral stress from euthanasia and financial limits; fear of mistakes and complaints; difficult clients; workforce shortages.",
       ["Hours.", "Moral stress.", "Fear.", "Clients.", "Shortages."],
       ["Moral stress", "out-of-hours", "Fear of mistakes", "Workforce shortages"],
       "Pressures", [("Long hours", "out-of-hours"), ("Moral stress", "euthanasia, cost limits"), ("Fear of mistakes", "complaints"),
                     ("Difficult clients", None), ("Shortages", "workforce")], offset=0)

table("u12-15", "vet-wellbeing-support", "Where support comes from",
      "Seek professional help early.",
      "Three rows: Mind Matters Initiative (RCVS, 2015); Vetlife, confidential helpline and health support; practices, manageable rotas, supportive leadership, debriefs, mentoring.",
      ["Mind Matters.", "Vetlife.", "Practice culture."],
      ["Mind Matters Initiative", "Vetlife", "debriefs", "mentoring"],
      [("Mind Matters", "RCVS, since 2015"), ("Vetlife", "Confidential helpline"), ("Practice", "Rotas, debriefs, mentoring")])

# u12-16 Day One
chain("u12-16", "vet-career-path", "From student to experienced vet",
      "The RCVS requires 35 hours of CPD a year, recorded with reflection.",
      "A chain: degree with extra-mural studies, accredited against the Day One Competences; graduate; VetGDP with a workplace adviser; lifelong CPD, 35 hours a year; advanced practitioner or specialist.",
      ["Degree, EMS.", "Day One.", "VetGDP.", "CPD."],
      ["Extra-mural studies", "Day One Competences", "VetGDP", "35 hours"],
      [("Degree + EMS", None), ("Day One Competences", "safe on day one"), ("VetGDP", "workplace adviser"), ("CPD", "35 hours a year")],
      "Advanced practitioner, specialist")

row("u12-16", "vet-day-one", "What the Day One Competences cover",
    "UK veterinary degrees are accredited against these standards.",
    "Three boxes: professional skills (communication, ethics, teamwork, welfare); clinical skills (examination, diagnosis, treatment, emergency care); underpinning knowledge.",
    ["Professional.", "Clinical.", "Knowledge."],
    ["professional skills", "clinical skills", "underpinning knowledge"],
    [("Professional", "communication, ethics", "a1"), ("Clinical", "exam, diagnosis, emergencies", "a3"), ("Knowledge", "underpinning", "a4")])

B.save()
