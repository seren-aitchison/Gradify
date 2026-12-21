"""Health 10, health and care services."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u10")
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


# u10-01
radial("u10-01", "hlth-five-giants", "Beveridge's five giants",
       "The Beveridge Report (1942) proposed a welfare state; the NHS tackled disease.",
       "Centre: welfare state. Arms: want; disease; ignorance; squalor; idleness.",
       ["Want.", "Disease.", "Ignorance.", "Squalor.", "Idleness."],
       ["Beveridge Report", "want, disease, ignorance, squalor and idleness"],
       "Welfare state", [("Want", "poverty"), ("Disease", "→ NHS"), ("Ignorance", "education"), ("Squalor", "housing"), ("Idleness", "unemployment")], offset=0)

row("u10-01", "hlth-nhs-principles", "Founding principles of the NHS",
    "The NHS Constitution for England (2009) sets out seven principles.",
    "Three blocks: comprehensive, available to all; free at the point of use, funded by taxation; based on clinical need, not ability to pay.",
    ["Comprehensive.", "Free.", "Need."],
    ["Comprehensive", "Free at the point of use", "Based on clinical need"],
    [("Comprehensive", "available to all", "a1"), ("Free at point of use", "general taxation", "a3"), ("Clinical need", "not ability to pay", "a4")])

chain("u10-01", "hlth-nhs-charges", "Charges and the founding ideal",
      "Prescription charges remain in England, with many exemptions.",
      "Timeline: 1948 NHS founded; 1951 charges for dentures and glasses, Bevan resigns; 1952 prescription charges; 2007 to 2011 prescription charges abolished in Wales, Northern Ireland and Scotland.",
      ["1948.", "1951.", "1952.", "2007–2011."],
      ["Aneurin Bevan", "Prescription charges", "1952"],
      [("1948", "NHS founded"), ("1951", "dentures, glasses; Bevan resigns"), ("1952", "prescription charges")], "2007–11: free in Wales, NI, Scotland", kind="sequence")

# u10-02
stack("u10-02", "hlth-nhs-england-structure", "How the NHS in England is organised",
      "National arrangements are changing as NHS England merges into DHSC.",
      "Tiers from top: DHSC sets policy and funding; NHS England and national bodies; 42 integrated care systems with ICBs; providers such as trusts and GP practices.",
      ["DHSC.", "National bodies.", "ICSs.", "Providers."],
      ["Department of Health and Social Care (DHSC)", "NHS England", "integrated care board (ICB)", "providers"],
      [("DHSC", "policy, funding"), ("NHS England, CQC, NICE", "national bodies"), ("42 ICSs", "ICB plans and pays"), ("Providers", "trusts, GPs, pharmacies")], "money and policy flow down")

table("u10-02", "hlth-icb-icp", "ICB and ICP",
      "The Health and Care Act 2022 created 42 integrated care systems.",
      "Rows: integrated care board, plans and pays for NHS services; integrated care partnership, NHS plus local authorities, sets strategy; aim, collaboration not competition.",
      ["ICB.", "ICP.", "Aim."],
      ["integrated care board (ICB)", "integrated care partnership (ICP)", "collaboration"],
      [("ICB", "Plans and pays"), ("ICP", "NHS + councils: strategy"), ("Aim", "Collaboration, not competition")])

table("u10-02", "hlth-commissioner-provider", "Plan and pay, or deliver?",
      "The distinction remains important even as bodies work more closely.",
      "Two columns. Commissioners: integrated care boards, plan and pay. Providers: NHS trusts and foundation trusts, GP practices in primary care networks, pharmacies, dentists, voluntary sector.",
      ["Commissioners.", "Providers."],
      ["commissioners", "NHS trusts", "foundation trusts", "primary care networks"],
      [("Commissioners", "Providers"), ("Plan and pay", "Deliver care"), ("ICBs", "Trusts, foundation trusts"), ("Set strategy", "GPs, pharmacies, dentists")])

# u10-03
table("u10-03", "hlth-four-nations", "Four health systems",
      "Each nation keeps the founding NHS principles but organises services differently.",
      "Rows: England, integrated care systems and trusts; Scotland, 14 NHS boards; Wales, 7 local health boards; Northern Ireland, integrated Health and Social Care with five trusts.",
      ["England.", "Scotland.", "Wales.", "NI."],
      ["NHS boards", "local health boards", "Health and Social Care (HSC)"],
      [("England", "ICSs, trusts"), ("Scotland", "14 NHS boards"), ("Wales", "7 local health boards"), ("Northern Ireland", "HSC: 5 trusts")])

table("u10-03", "hlth-nation-policy-diffs", "Policy differences",
      "Minimum unit pricing for alcohol came in Scotland (2018) and Wales (2020).",
      "Rows: prescriptions, free in Scotland, Wales, NI, charged in England; personal care, free in Scotland, means-tested in England; alcohol, minimum unit pricing in Scotland and Wales.",
      ["Prescriptions.", "Personal care.", "Alcohol."],
      ["Prescriptions", "free personal care", "minimum unit pricing"],
      [("Prescriptions", "Charged only in England"), ("Personal care", "Free in Scotland"), ("Alcohol", "Min. unit price: Scot., Wales")])

chain("u10-03", "hlth-devolution-funding", "Devolution of health",
      "The UK Parliament and DHSC are responsible for England.",
      "Steps: 1999 devolution; UK government gives a block grant; Scottish Parliament, Senedd and NI Assembly decide health spending; each nation organises its own NHS.",
      ["1999.", "Block grant.", "Decide.", "Organise."],
      ["devolution", "block grant", "Senedd Cymru"],
      [("1999 devolution", None), ("Block grant", "from UK government"), ("Devolved parliaments", "set priorities")], "Four different NHS systems", kind="sequence")

# u10-04
radial("u10-04", "hlth-primary-care-parts", "What primary care includes",
       "Most NHS patient contacts happen in primary care.",
       "Centre: primary care. Arms: general practice; community pharmacy; dentistry; optometry.",
       ["GP.", "Pharmacy.", "Dentistry.", "Optometry."],
       ["General practice", "Community pharmacy", "Dentistry", "optometry"],
       "Primary care", [("General practice", None), ("Community pharmacy", "Pharmacy First"), ("Dentistry", None), ("Optometry", "eye care")], offset=45)

chain("u10-04", "hlth-gatekeeper", "The GP as gatekeeper",
      "Continuity of care is associated with better outcomes and fewer admissions.",
      "Steps: patient sees GP; GP manages or refers; hospital specialist; back to GP for ongoing care.",
      ["GP.", "Refer.", "Specialist.", "Back to GP."],
      ["gatekeepers", "referral", "Continuity of care"],
      [("Patient sees GP", None), ("GP manages most", None), ("Referral if needed", "hospital specialist")], "Ongoing care back with GP", kind="sequence")

table("u10-04", "hlth-pcn-roles", "Primary care networks",
      "Pharmacy First (2024) lets pharmacists treat several common conditions.",
      "Rows: size, 30,000 to 50,000 people; clinical pharmacists; physiotherapists; paramedics; social prescribing link workers.",
      ["Size.", "Pharmacists.", "Physios.", "Paramedics.", "Link workers."],
      ["primary care networks (PCNs)", "30,000 to 50,000", "Pharmacy First"],
      [("Serves", "30,000–50,000 people"), ("Clinical pharmacists", "Medicines"), ("Physiotherapists", "First contact MSK"), ("Paramedics", "Home visits"), ("Link workers", "Social prescribing")])

# u10-05
stack("u10-05", "hlth-care-levels", "Levels of care",
      "Tertiary care is usually reached by referral from secondary care.",
      "From most common: primary, GP and pharmacy; secondary, specialist hospital care such as outpatients, elective surgery, A&E; tertiary, highly specialised regional care such as neurosurgery and transplants.",
      ["Primary.", "Secondary.", "Tertiary."],
      ["Secondary care", "Tertiary care", "elective"],
      [("Primary", "GP, pharmacy"), ("Secondary", "outpatients, surgery, A&E"), ("Tertiary", "neurosurgery, transplants")], "more specialised")

table("u10-05", "hlth-waiting-standards", "Waiting time standards",
      "Performance has been below these standards in recent years.",
      "Rows: planned care, start consultant-led treatment within 18 weeks of referral, target 92%; emergency department, admitted, transferred or discharged within four hours, original target 95%; cancer, diagnosis or ruled out within 28 days of urgent referral.",
      ["18 weeks.", "Four hours.", "28 days."],
      ["18 weeks", "four-hour", "faster diagnosis standard", "28 days"],
      [("Planned care", "18 weeks (92%)"), ("Emergency dept", "4 hours (95% originally)"), ("Suspected cancer", "28-day diagnosis")])

radial("u10-05", "hlth-elective-pressures", "Pressures on hospitals",
       "The waiting list passed 7 million in 2023 and 2024.",
       "Centre: elective waiting list. Arms: ageing population; workforce shortages; limited beds; delayed discharges; strikes.",
       ["Ageing.", "Workforce.", "Beds.", "Discharges.", "Strikes."],
       ["ageing population", "workforce shortages", "delayed discharges", "7 million"],
       "Waiting list", [("Ageing population", None), ("Workforce shortages", None), ("Limited beds", None), ("Delayed discharges", None), ("Strikes", None)], offset=0)

# u10-06
table("u10-06", "hlth-funding-models", "Four funding models",
      "Out-of-pocket payments cause financial hardship.",
      "Rows: tax-funded Beveridge, UK and Nordic countries; social insurance Bismarck, Germany, France; private insurance, USA with Medicare and Medicaid; out-of-pocket, common in low-income countries.",
      ["Beveridge.", "Bismarck.", "Private.", "Out-of-pocket."],
      ["Beveridge model", "Bismarck model", "Private insurance", "Out-of-pocket payments"],
      [("Beveridge (tax)", "UK, Spain, Nordics"), ("Bismarck (insurance)", "Germany, France"), ("Private insurance", "USA"), ("Out-of-pocket", "Low-income countries")])

radial("u10-06", "hlth-spending-pressures", "Why health spending rises",
       "Productivity gains are hard to achieve in labour-intensive care.",
       "Centre: rising spending. Arms: ageing population; new technologies and medicines; rising expectations; labour-intensive care.",
       ["Ageing.", "Technology.", "Expectations.", "Labour."],
       ["ageing population", "new technologies and medicines", "expectations", "labour-intensive"],
       "Spending rises", [("Ageing", None), ("New tech, medicines", None), ("Expectations", None), ("Labour-intensive", None)], offset=45)

row("u10-06", "hlth-pooling-risk", "Pooling risk",
    "Most NHS funding comes from general taxation; total UK health spending is about 11% of GDP.",
    "Three blocks: everyone pays in through taxes; most people need little care in a year; the pool pays for the few with high costs.",
    ["Everyone pays.", "Most need little.", "Pool covers the few."],
    ["general taxation", "11% of GDP"],
    [("Everyone pays in", "taxation, NI", "a1"), ("Most need little", "in any year", "a3"), ("Pool covers the few", "high costs", "a4")])

# u10-07
radial("u10-07", "hlth-social-care-types", "What adult social care includes",
       "Much more care is provided unpaid by family carers.",
       "Centre: adult social care. Arms: personal care; home care; day services; residential and nursing homes; equipment and adaptations; carer support.",
       ["Personal care.", "Home care.", "Day services.", "Homes.", "Equipment.", "Carers."],
       ["personal care", "home care", "nursing homes", "carers"],
       "Adult social care", [("Personal care", "washing, dressing"), ("Home care", None), ("Day services", None), ("Care homes", None), ("Equipment, adaptations", None), ("Carer support", None)], offset=0)

chain("u10-07", "hlth-care-act-path", "Assessment under the Care Act 2014",
      "Local authorities must promote individual wellbeing.",
      "Steps: person appears to need care; needs assessment; national eligibility criteria; financial assessment, means-tested; care and support plan.",
      ["Need.", "Assess.", "Eligibility.", "Means test.", "Plan."],
      ["Care Act 2014", "national eligibility criteria", "means-tested", "carer's assessment"],
      [("Appears to need care", None), ("Needs assessment", None), ("Eligibility criteria", "national"), ("Financial assessment", "means-tested")], "Care and support plan", kind="sequence", endColour="good")

radial("u10-07", "hlth-social-care-challenges", "Social care under pressure",
       "The lifetime care cost cap was cancelled in 2024.",
       "Centre: social care. Arms: rising demand; council funding pressures; over 100,000 vacancies; low pay and high turnover; delayed hospital discharges.",
       ["Demand.", "Funding.", "Vacancies.", "Pay.", "Discharges."],
       ["100,000 vacancies", "delayed hospital discharges", "low pay"],
       "Social care", [("Rising demand", None), ("Council funding", None), ("100,000+ vacancies", None), ("Low pay, turnover", None), ("Delayed discharges", "knock-on")], offset=0)

# u10-08
table("u10-08", "hlth-integration-types", "Ways of integrating",
      "So that people tell their story once.",
      "Rows: structural, joint organisations such as ICSs; financial, pooled budgets such as the Better Care Fund; clinical, multidisciplinary teams; digital, shared care records.",
      ["Structural.", "Financial.", "Clinical.", "Digital."],
      ["Structural", "Better Care Fund", "multidisciplinary teams", "shared care records"],
      [("Structural", "ICSs, HSC trusts"), ("Financial", "Better Care Fund"), ("Clinical", "Multidisciplinary teams"), ("Digital", "Shared care records")])

table("u10-08", "hlth-fragmented-vs-integrated", "Fragmented or integrated?",
      "Integration works best when it focuses on relationships and shared goals.",
      "Two columns. Fragmented: repeated assessments, gaps and delays, duplicated tests, confusing journey. Integrated: tell story once, care coordinator, shared plan, single point of access.",
      ["Fragmented.", "Integrated."],
      ["repeated assessments", "tell their story once", "care coordinators"],
      [("Fragmented", "Integrated"), ("Repeated assessments", "Tell story once"), ("Gaps, delays", "Care coordinator"), ("Duplicated tests", "Shared care plan")])

chain("u10-08", "hlth-coordinated-discharge", "A coordinated discharge",
      "Some integration schemes reduce delayed discharges; evidence on admissions and costs is mixed.",
      "Steps: medically fit; multidisciplinary team plans; intermediate care or virtual ward; home with social care and social prescribing.",
      ["Fit.", "MDT plan.", "Intermediate care.", "Home."],
      ["intermediate care", "virtual wards", "social prescribing"],
      [("Medically fit", None), ("MDT plans discharge", None), ("Intermediate care", "or virtual ward")], "Home with support", kind="sequence", endColour="good")

# u10-09
stack("u10-09", "hlth-uec-services", "Urgent and emergency services",
      "Same day emergency care avoids overnight admission.",
      "From least to most urgent: NHS 111; urgent treatment centre; same day emergency care; emergency department; 999 ambulance.",
      ["111.", "UTC.", "SDEC.", "ED.", "999."],
      ["NHS 111", "Urgent treatment centres", "Same day emergency care (SDEC)", "Emergency departments (A&E)"],
      [("NHS 111", "advice"), ("Urgent treatment centre", "minor injuries"), ("SDEC", "same day"), ("Emergency department", "serious"), ("999 ambulance", "life-threatening")], "more urgent")

B.mk("u10-09", "hlth-ambulance-targets", "barchart", "Ambulance response targets",
     "Performance has been well below target in recent years.",
     "Bar chart of mean response targets in minutes: category 1, 7; category 2, 18.",
     ["Category 1: 7 minutes.", "Category 2: 18 minutes."],
     terms=["Category 1", "7 minutes", "category 2", "18 minutes"],
     categories=["cat 1 (cardiac arrest)", "cat 2 (stroke, MI)"], values=[7, 18], range={"y": [0, 20]}, ticks=[5, 10, 15, 20],
     axisLabels=["call category", "mean target (minutes)"], checks=[{"type": "mode", "value": "cat 2 (stroke, MI)", "name": "category 2 target is longer"}])

chain("u10-09", "hlth-flow-problem", "The flow problem",
      "Solutions focus on flow through the whole system.",
      "Steps: delayed discharges; no ward beds; patients wait in the emergency department, corridor care; ambulances cannot hand over; fewer ambulances for new 999 calls.",
      ["Discharges.", "No beds.", "Crowding.", "Handover delays.", "Slow response."],
      ["delayed discharges", "corridor care", "hand over"],
      [("Delayed discharges", None), ("No ward beds", "high occupancy"), ("ED crowding", "corridor care"), ("Ambulances queue", "can't hand over")], "Slower 999 response", endColour="bad")

# u10-10
table("u10-10", "hlth-right-service", "Matching problems to services",
      "If unsure, use NHS 111.",
      "Rows: cold, self-care; sinusitis, pharmacy; ongoing problem, GP; sprained ankle, urgent treatment centre; chest pain or stroke signs, 999.",
      ["Self-care.", "Pharmacy.", "GP.", "UTC.", "999."],
      ["Self-care", "Community pharmacy", "Urgent treatment centre", "Emergency department or 999"],
      [("Cold", "Self-care"), ("Sinusitis", "Pharmacy First"), ("Long-term condition", "GP"), ("Sprained ankle", "Urgent treatment centre"), ("Chest pain, stroke", "999")])

stack("u10-10", "hlth-service-ladder", "From self-care to 999",
      "Using services appropriately frees emergency services for those who need them most.",
      "Rising seriousness: self-care; pharmacy; NHS 111; GP; urgent treatment centre; emergency department or 999.",
      ["Self-care.", "Pharmacy.", "111.", "GP.", "UTC.", "999."],
      ["Self-care", "NHS 111", "GP practice"],
      [("Self-care", "rest, fluids"), ("Pharmacy", "minor illness"), ("NHS 111", "unsure"), ("GP", "ongoing"), ("UTC", "urgent"), ("A&E or 999", "life-threatening")], "more serious")

radial("u10-10", "hlth-ae-barriers", "Why people go to A&E anyway",
       "Clear information and reliable primary care help people choose well.",
       "Centre: A&E attendance. Arms: no GP appointment; unaware of options; distrust phone advice; language, digital or disability barriers.",
       ["No GP.", "Unaware.", "Distrust.", "Barriers."],
       ["cannot get a GP appointment", "distrust phone advice", "language, digital or disability barriers"],
       "Goes to A&E", [("No GP appointment", None), ("Unaware of options", None), ("Distrusts phone advice", None), ("Language, digital barriers", None)], offset=45)

# u10-11
stack("u10-11", "hlth-mh-stepped-care", "Stepped care in mental health",
      "Offer the least intensive effective treatment first.",
      "Steps up: GP in primary care; NHS Talking Therapies; community mental health team; crisis resolution and home treatment; inpatient care.",
      ["GP.", "Talking Therapies.", "CMHT.", "Crisis.", "Inpatient."],
      ["Stepped care", "NHS Talking Therapies", "Community mental health teams", "Crisis resolution and home treatment"],
      [("GP", "common problems"), ("Talking Therapies", "CBT, self-referral"), ("Community MH team", "complex"), ("Crisis team", "home treatment"), ("Inpatient", "unsafe at home")], "more intensive")

table("u10-11", "hlth-mha-1983", "Mental Health Act 1983",
      "The Act is being reformed; check the current law.",
      "Rows: detention, for assessment or treatment when needed for safety; safeguards, right to appeal to a tribunal; advocate, independent mental health advocate; scope, England and Wales.",
      ["Detain.", "Appeal.", "Advocate.", "Scope."],
      ["Mental Health Act 1983", "tribunal", "independent mental health advocate"],
      [("Sectioning", "Detain for health or safety"), ("Safeguard", "Appeal to tribunal"), ("Support", "Independent advocate"), ("Applies", "England and Wales")])

row("u10-11", "hlth-parity-esteem", "Parity of esteem",
    "A duty from the Health and Social Care Act 2012.",
    "Three blocks: mental and physical health valued equally; mental health historically underfunded; people with severe mental illness die much earlier.",
    ["Equal value.", "Underfunded.", "Early death."],
    ["Parity of esteem", "smaller share of funding", "severe mental illness"],
    [("Equal value", "mind and body", "a1"), ("Underfunded", "vs burden", "a4"), ("Earlier deaths", "severe mental illness", "a2")])

# u10-12
radial("u10-12", "hlth-quality-domains", "Six domains of quality",
       "Institute of Medicine (2001).",
       "Centre: quality care. Arms: safe; effective; patient-centred; timely; efficient; equitable.",
       ["Safe.", "Effective.", "Patient-centred.", "Timely.", "Efficient.", "Equitable."],
       ["safe, effective, patient-centred, timely, efficient and equitable", "Institute of Medicine"],
       "Quality care", [("Safe", None), ("Effective", None), ("Patient-centred", None), ("Timely", None), ("Efficient", None), ("Equitable", None)], offset=0)

chain("u10-12", "hlth-swiss-cheese", "The Swiss cheese model",
      "Most errors arise from system failures rather than individual carelessness.",
      "Steps: hazard; hole in policy layer; hole in checking layer; hole in staffing layer; holes line up and harm reaches the patient.",
      ["Hazard.", "Policy hole.", "Check hole.", "Staffing hole.", "Harm."],
      ["Swiss cheese model", "James Reason", "system"],
      [("Hazard", None), ("Policy layer", "hole"), ("Checking layer", "hole"), ("Staffing layer", "hole")], "Harm: holes line up", endColour="bad")

table("u10-12", "hlth-safety-culture", "Learning from harm",
      "Francis (2013) made 290 recommendations.",
      "Rows: just culture, report without fear of blame; never events, wholly preventable, such as wrong-site surgery; duty of candour, be open and apologise; PSIRF, learning not blame.",
      ["Just culture.", "Never events.", "Candour.", "PSIRF."],
      ["just culture", "Never events", "duty of candour", "Patient Safety Incident Response Framework"],
      [("Just culture", "Report without blame"), ("Never events", "Wrong-site surgery"), ("Duty of candour", "Be open, apologise"), ("PSIRF", "Learning, not blame")])

# u10-13
radial("u10-13", "hlth-cqc-questions", "CQC's five key questions",
       "Ratings: outstanding, good, requires improvement, inadequate.",
       "Centre: is the service. Arms: safe; effective; caring; responsive; well-led.",
       ["Safe.", "Effective.", "Caring.", "Responsive.", "Well-led."],
       ["key questions", "caring", "responsive", "well-led"],
       "Is the service…", [("Safe?", None), ("Effective?", None), ("Caring?", None), ("Responsive?", None), ("Well-led?", None)], offset=0)

table("u10-13", "hlth-prof-regulators", "Professional regulators",
      "The Professional Standards Authority oversees them.",
      "Rows: doctors, GMC; nurses and midwives, NMC; allied health professions, HCPC; pharmacists, GPhC; dentists, GDC; social workers, Social Work England.",
      ["GMC.", "NMC.", "HCPC.", "GPhC.", "GDC.", "SWE."],
      ["General Medical Council", "Nursing and Midwifery Council", "Health and Care Professions Council", "Professional Standards Authority"],
      [("Doctors", "GMC"), ("Nurses, midwives", "NMC"), ("Physios, paramedics", "HCPC"), ("Pharmacists", "GPhC"), ("Dentists", "GDC"), ("Social workers", "Social Work England")])

table("u10-13", "hlth-service-regulators-uk", "Service regulators across the UK",
      "Most professional regulators work UK-wide.",
      "Rows: England, Care Quality Commission; Scotland, Healthcare Improvement Scotland and Care Inspectorate; Wales, Healthcare Inspectorate Wales and Care Inspectorate Wales; Northern Ireland, RQIA.",
      ["England.", "Scotland.", "Wales.", "NI."],
      ["Healthcare Improvement Scotland", "Healthcare Inspectorate Wales", "Regulation and Quality Improvement Authority"],
      [("England", "CQC"), ("Scotland", "HIS, Care Inspectorate"), ("Wales", "HIW, CIW"), ("Northern Ireland", "RQIA")])

# u10-14
row("u10-14", "hlth-valid-consent", "Valid consent",
    "Montgomery (2015): discuss material risks that matter to the person.",
    "Three blocks: voluntary, no pressure; informed, nature, purpose, risks and alternatives; capacity.",
    ["Voluntary.", "Informed.", "Capacity."],
    ["voluntary", "informed", "capacity", "material risks"],
    [("Voluntary", "no pressure", "a1"), ("Informed", "risks, alternatives", "a3"), ("Capacity", "able to decide", "a4")])

chain("u10-14", "hlth-capacity-test", "The two-stage capacity test",
      "Capacity is decision-specific and time-specific.",
      "Steps: is there an impairment of mind or brain; can the person understand; retain; use or weigh; communicate a decision. Failing any one means lacking capacity for that decision.",
      ["Impairment?", "Understand.", "Retain.", "Weigh.", "Communicate."],
      ["Two-stage test", "understand", "retain", "use or weigh", "communicate"],
      [("Impairment of mind or brain?", "stage 1"), ("Understand?", "stage 2"), ("Retain?", None), ("Use or weigh?", None)], "Communicate a decision?", kind="sequence")

table("u10-14", "hlth-mca-principles", "Five principles of the MCA 2005",
      "Applies to people aged 16 and over in England and Wales.",
      "Rows: assume capacity; give all practicable help; unwise is not incapable; best interests; least restrictive.",
      ["Assume.", "Help.", "Unwise.", "Best interests.", "Least restrictive."],
      ["assume capacity", "unwise decision", "best interests", "least restrictive"],
      [("1", "Assume capacity"), ("2", "All practicable help"), ("3", "Unwise ≠ incapable"), ("4", "Best interests"), ("5", "Least restrictive option")])

# u10-15
table("u10-15", "hlth-caldicott-eight", "The eight Caldicott principles",
      "Every NHS organisation has a Caldicott Guardian.",
      "Rows: justify the purpose; only when necessary; minimum necessary; need-to-know access; everyone understands responsibilities; comply with the law; duty to share matters too; inform patients.",
      ["Justify.", "Necessary.", "Minimum.", "Need to know.", "Responsibilities.", "Law.", "Share.", "Inform."],
      ["Caldicott principles", "Caldicott Guardian", "minimum necessary", "need-to-know"],
      [("1", "Justify the purpose"), ("2", "Only when necessary"), ("3", "Minimum necessary"), ("4", "Need-to-know access"), ("5", "Know responsibilities"), ("6", "Comply with law"), ("7", "Duty to share too"), ("8", "Inform patients")])

table("u10-15", "hlth-disclosure-grounds", "When information may be shared",
      "Disclose the minimum necessary and record the reasons.",
      "Rows: consent; required by law, such as notifiable diseases or a court order; public interest, such as W v Egdell; safeguarding.",
      ["Consent.", "Law.", "Public interest.", "Safeguarding."],
      ["consent", "required by law", "public interest", "W v Egdell"],
      [("Consent", "Person agrees"), ("Required by law", "Notifiable disease, court"), ("Public interest", "W v Egdell (1990)"), ("Safeguarding", "Child or adult at risk")])

table("u10-15", "hlth-health-data-law", "Health data and the law",
      "The national data opt-out lets people in England choose.",
      "Rows: UK GDPR and DPA 2018, health is special category data; security, keep data secure; rights, access to records; opt-out, research and planning.",
      ["Special category.", "Secure.", "Access.", "Opt-out."],
      ["UK GDPR", "special category", "national data opt-out"],
      [("UK GDPR, DPA 2018", "Special category data"), ("Duty", "Keep it secure"), ("Rights", "Access to records"), ("Choice", "National data opt-out")])

# u10-16
radial("u10-16", "hlth-four-principles", "Four principles of health care ethics",
       "Beauchamp and Childress; the principles can conflict.",
       "Centre: ethical decision. Arms: respect for autonomy; beneficence; non-maleficence; justice.",
       ["Autonomy.", "Beneficence.", "Non-maleficence.", "Justice."],
       ["Respect for autonomy", "Beneficence", "Non-maleficence", "Justice"],
       "Ethical decision", [("Autonomy", "own decisions"), ("Beneficence", "do good"), ("Non-maleficence", "do no harm"), ("Justice", "fairness")], offset=45)

table("u10-16", "hlth-ethical-theories", "Three ethical theories",
      "Consequentialism underpins much public health and resource allocation.",
      "Rows: consequentialism, judge by outcomes, greatest good; deontology, some acts right or wrong in themselves, Kant; virtue ethics, what would a good professional do.",
      ["Consequences.", "Duty.", "Virtue."],
      ["Consequentialism", "Deontology", "Virtue ethics", "utilitarianism"],
      [("Consequentialism", "Outcomes: greatest good"), ("Deontology", "Duties: truth, promises"), ("Virtue ethics", "What would a good professional do?")])

chain("u10-16", "hlth-ethics-in-practice", "Reaching a justified decision",
      "Dilemmas include refusals, confidentiality, scarce resources and end of life.",
      "Steps: identify the dilemma; weigh the four principles; check codes such as the NMC Code and GMC guidance; check the law; discuss with colleagues or a clinical ethics committee; decide and record.",
      ["Dilemma.", "Principles.", "Codes.", "Law.", "Discuss."],
      ["clinical ethics committees", "NMC Code", "GMC guidance"],
      [("Identify dilemma", None), ("Weigh principles", None), ("Professional codes", "NMC, GMC"), ("The law", None), ("Discuss", "ethics committee")], "Justified decision", kind="sequence", endColour="good")

# u10-17
B.mk("u10-17", "hlth-icer-threshold", "barchart", "Is it cost-effective?",
     "NICE generally accepts treatments below about £20,000 to £30,000 per QALY.",
     "Bar chart of ICERs in thousands of pounds per QALY: drug A 12; drug B 26; drug C 48, against a threshold band of 20 to 30.",
     ["A 12: below.", "B 26: in band.", "C 48: above."],
     terms=["incremental cost-effectiveness ratio (ICER)", "£20,000 to £30,000 per QALY"],
     categories=["drug A", "drug B", "drug C"], values=[12, 26, 48], range={"y": [0, 50]}, ticks=[10, 20, 30, 40, 50],
     axisLabels=["treatment", "£k per QALY"], marks=[{"y": 20, "label": "£20k"}, {"y": 30, "label": "£30k"}],
     checks=[{"type": "mode", "value": "drug C", "name": "drug C is above the threshold"}])

chain("u10-17", "hlth-icer-calc", "Calculating an ICER",
      "ICER = extra cost ÷ extra QALYs.",
      "Steps: new treatment costs £30,000, old £10,000: extra £20,000; new gives 3 QALYs, old 2: extra 1 QALY; ICER £20,000 per QALY; within NICE range.",
      ["Extra cost.", "Extra QALYs.", "ICER.", "Decision."],
      ["ICER", "extra cost per extra QALY gained", "quality-adjusted life year (QALY)"],
      [("Extra cost", "£30k − £10k = £20k"), ("Extra QALYs", "3 − 2 = 1"), ("ICER", "£20,000 per QALY")], "Within NICE range", kind="sequence", endColour="good")

table("u10-17", "hlth-qaly-debate", "The QALY debate",
      "Before NICE, access varied by area: a postcode lottery.",
      "Two columns. For: transparent, consistent, maximises health from a fixed budget. Against: may disadvantage older and disabled people, rare diseases, small benefits; numbers miss what people value.",
      ["For.", "Against."],
      ["transparent and consistent", "postcode lottery", "citizens' council"],
      [("For", "Against"), ("Transparent", "Older, disabled people"), ("Consistent", "Rare diseases"), ("Most health per £", "Misses some values")])

# u10-18
radial("u10-18", "hlth-building-blocks", "WHO building blocks",
       "Strong systems need all six (WHO, 2007).",
       "Centre: health system. Arms: service delivery; health workforce; health information systems; medicines and technologies; financing; leadership and governance.",
       ["Delivery.", "Workforce.", "Information.", "Medicines.", "Financing.", "Leadership."],
       ["building blocks", "service delivery", "health workforce", "leadership and governance"],
       "Health system", [("Service delivery", None), ("Workforce", None), ("Information systems", None), ("Medicines, technology", None), ("Financing", None), ("Leadership, governance", None)], offset=0)

table("u10-18", "hlth-four-systems", "Four health systems compared",
      "Comparisons are difficult because populations and data differ.",
      "Rows: UK, tax-funded NHS, strong primary care, long waits; Germany, competing sickness funds, many beds; USA, mixed, highest spending, coverage gaps; Canada, provincial single payer, long waits for some care.",
      ["UK.", "Germany.", "USA.", "Canada."],
      ["United Kingdom", "Germany", "United States", "Canada", "single-payer"],
      [("UK", "Tax-funded; waits"), ("Germany", "Sickness funds; many beds"), ("USA", "Mixed; highest spending"), ("Canada", "Provincial single payer")])

radial("u10-18", "hlth-performance-dimensions", "Comparing performance",
       "The Commonwealth Fund often ranks the USA last despite the highest spending.",
       "Centre: system performance. Arms: health outcomes; access; equity; efficiency; patient experience.",
       ["Outcomes.", "Access.", "Equity.", "Efficiency.", "Experience."],
       ["health outcomes", "access", "equity", "efficiency", "Commonwealth Fund"],
       "Performance", [("Outcomes", "avoidable mortality"), ("Access", "waits"), ("Equity", None), ("Efficiency", "spend per person"), ("Patient experience", None)], offset=0)

B.save()
