"""Pharmacy 14, haematology, oncology and immunology."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u14")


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


# u14-01
B.mk("u14-01", "pha-iron-course", "graph", "How long to give oral iron",
     "Illustrative: keep going for 3 months after haemoglobin normalises, to refill stores.",
     "Haemoglobin against months on oral iron, rising from about 90 g/L to normal (about 130 g/L) by month 2. The iron bar continues to month 5: three more months after normalising, to replenish stores.",
     ["Hb rises.", "Normal at ~2 months.", "Iron continues 3 more months."],
     terms=["continue for 3 months after haemoglobin normalises", "oral iron", "alternate days"],
     range={"x": [0, 6], "y": [80, 150]}, ticks=[[0, 1, 2, 3, 4, 5, 6], [90, 110, 130]], grid=True, height=300,
     axisLabels=["months on oral iron", "Hb g/L"], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "90+40*(1-exp(-1.6*x))", "domain": [0, 6], "colour": "a1", "width": 3, "label": "haemoglobin", "labelAt": [0.9, 122]},
             {"expr": "142", "domain": [0, 5], "colour": "a3", "width": 6, "label": "oral iron to month 5", "labelAt": [2.5, 147]}],
     marks=[{"x": 2, "to": 130}, {"x": 5, "to": 142}],
     checks=[{"type": "value", "expr": "90+40*(1-exp(-1.6*x))", "x": 2, "between": [125, 131], "name": "near normal by 2 months"}])

table("u14-01", "pha-anaemia-treat", "Treating each anaemia",
      "Give folic acid only after B12 deficiency is excluded.",
      "Four anaemias. Iron deficiency: oral iron daily or alternate days; IV if oral fails. B12: hydroxocobalamin injections for pernicious anaemia; oral for dietary. Folate: folic acid once B12 is excluded. Chronic disease and CKD: treat cause; ESAs in CKD.",
      ["Iron.", "B12: hydroxocobalamin.", "Folate: after B12 excluded.", "CKD: ESAs."],
      ["Iron deficiency", "hydroxocobalamin", "folic acid after B12 deficiency is excluded", "erythropoiesis-stimulating agents"],
      [("Iron deficiency", "Oral iron; IV if oral fails"), ("B12 deficiency", "Hydroxocobalamin injections"), ("Folate deficiency", "Folic acid, B12 excluded first"), ("Chronic disease, CKD", "Treat cause; ESAs")])

B.mk("u14-01", "pha-iron-counsel", "radial", "Counselling on oral iron",
     "Iron deficiency in men and postmenopausal women: investigate for GI blood loss.",
     "Oral iron in the centre with four points: dark stools; constipation, diarrhoea or nausea; separate from antacids, tetracyclines, quinolones and levothyroxine; keep out of children's reach.",
     ["Dark stools.", "GI upset.", "Separate doses.", "Children."],
     terms=["dark stools", "separate from antacids, tetracyclines, quinolones and levothyroxine", "children's reach"],
     count=5, centre={"label": "Oral iron"},
     arms=spread([{"label": "Dark stools"}, {"label": "GI upset"}, {"label": "Separate", "note": "antacid, quinolone, thyroxine"}, {"label": "Out of reach", "note": "overdose risk"}], 45))

# u14-02
table("u14-02", "pha-reversal-agents", "Reversing anticoagulants",
      "Reversal is a specialist decision: follow local protocols.",
      "Four anticoagulants. Warfarin: vitamin K, plus PCC for major bleeding. Dabigatran: idarucizumab. Some factor Xa inhibitors: andexanet alfa in specific situations. Heparin: protamine.",
      ["Warfarin: vitamin K, PCC.", "Dabigatran: idarucizumab.", "Xa: andexanet.", "Heparin: protamine."],
      ["phytomenadione", "PCC", "idarucizumab", "andexanet alfa", "protamine"],
      [("Warfarin", "Vitamin K; + PCC if major bleed"), ("Dabigatran", "Idarucizumab"), ("Factor Xa inhibitors", "Andexanet alfa (some)"), ("Heparin", "Protamine")])

table("u14-02", "pha-blood-products", "Which blood product for what",
      "Tranexamic acid reduces bleeding in surgery and trauma.",
      "Four products. Red cells: symptomatic or severe anaemia, restrictive thresholds. Platelets: bleeding or very low count. Fresh frozen plasma: clotting factor deficiency. Cryoprecipitate: clotting factor (fibrinogen) deficiency.",
      ["Red cells.", "Platelets.", "FFP.", "Cryoprecipitate."],
      ["Red cells", "Platelets", "fresh frozen plasma", "cryoprecipitate", "Tranexamic acid"],
      [("Red cells", "Severe anaemia; restrictive threshold"), ("Platelets", "Bleeding, very low count"), ("Fresh frozen plasma", "Clotting factor deficiency"), ("Cryoprecipitate", "Clotting factor deficiency")])

# u14-03
B.mk("u14-03", "pha-sact-intent", "blocks", "Curative or palliative, before or after",
     "MDTs decide using staging and performance status.",
     "Two intents. Curative: surgery or radiotherapy, with neoadjuvant SACT before or adjuvant SACT after. Palliative: controlling disease and symptoms, extending life.",
     ["Neoadjuvant: before.", "Surgery or radiotherapy.", "Adjuvant: after.", "Palliative."],
     terms=["neoadjuvant", "adjuvant", "Palliative", "performance status"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Neoadjuvant SACT", "note": "before", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Surgery or radiotherapy", "note": "curative", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Adjuvant SACT", "note": "after", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Palliative: control disease and symptoms, extend life", "col": 0, "row": 1, "cs": 3, "colour": "a5"}])

B.mk("u14-03", "pha-sact-verify", "radial", "Clinically verifying a SACT prescription",
     "Oral SACT carries the same risks as IV.",
     "SACT verification in the centre with six checks: indication; regimen against protocol; dose (often by body surface area); blood results; organ function; cycle timing.",
     ["Indication.", "Regimen.", "Dose by BSA.", "Bloods.", "Organ function.", "Cycle timing."],
     terms=["Clinically verify SACT prescriptions", "body surface area", "blood results", "cycle timing"],
     count=7, inward=True, centre={"label": "Verify SACT"},
     arms=spread([{"label": "Indication"}, {"label": "Regimen", "note": "vs protocol"}, {"label": "Dose", "note": "by BSA"}, {"label": "Blood results"}, {"label": "Organ function"}, {"label": "Cycle timing"}]))

# u14-04
table("u14-04", "pha-cytotoxic-classes", "Cytotoxic classes and signature toxicities",
      "All share myelosuppression, nausea, mucositis, hair loss, infertility.",
      "Five classes. Anthracyclines (doxorubicin): cardiotoxicity, cumulative dose limit. Platinum (cisplatin): kidney and ear. Taxanes (paclitaxel): neuropathy, hypersensitivity. Vinca alkaloids (vincristine): neuropathy; fatal intrathecally. Antimetabolites (fluorouracil, capecitabine): DPD testing first.",
      ["Anthracyclines: heart.", "Platinum: kidney, ear.", "Taxanes: nerves.", "Vincas: never intrathecal.", "Fluorouracil: DPD."],
      ["anthracyclines", "cardiotoxicity", "cisplatin", "taxanes", "vinca alkaloids", "DPD deficiency"],
      [("Anthracyclines", "Heart; lifetime dose limit"), ("Cisplatin", "Kidney, ear"), ("Taxanes", "Neuropathy, hypersensitivity"),
       ("Vincristine", "Neuropathy; mini-bag, never intrathecal"), ("Fluorouracil, capecitabine", "DPD test first")])

B.mk("u14-04", "pha-neutropenic-sepsis", "process", "Neutropenic sepsis: the clock",
     "Fever, or just feeling unwell, during chemotherapy.",
     "A chain: fever or feeling unwell during chemotherapy; call the acute oncology helpline; immediate assessment; IV antibiotics within 1 hour.",
     ["Fever.", "Helpline.", "Assess.", "IV antibiotics < 1 h."],
     terms=["Neutropenic sepsis", "acute oncology helpline", "IV antibiotics within 1 hour"],
     kind="chain", end="IV antibiotics within 1 hour",
     steps=[{"label": "Fever or unwell", "note": "on chemo"}, {"label": "Call helpline"}, {"label": "Immediate assessment"}])

# u14-05
B.mk("u14-05", "pha-irae", "radial", "Immune-related adverse effects",
     "Can appear months after starting, or after stopping: urgent oncology review, usually steroids.",
     "Checkpoint inhibitor in the centre with five organs: colitis (diarrhoea); pneumonitis (breathlessness, cough); hepatitis; endocrine (thyroid, adrenal, pituitary, diabetes); skin.",
     ["Colitis.", "Pneumonitis.", "Hepatitis.", "Endocrine.", "Skin."],
     terms=["Checkpoint inhibitors", "colitis", "pneumonitis", "endocrine problems", "after stopping"],
     count=6, inward=False, centre={"label": "Checkpoint inhibitor"},
     arms=spread([{"label": "Colitis", "note": "diarrhoea"}, {"label": "Pneumonitis", "note": "cough"}, {"label": "Hepatitis"}, {"label": "Endocrine", "note": "thyroid, adrenal"}, {"label": "Skin"}]))

table("u14-05", "pha-targeted-watch", "Targeted therapies: what to check",
      "Biomarker testing (HER2, EGFR) guides choice.",
      "Three drugs or groups. Trastuzumab (HER2): cardiotoxicity. Rituximab: infusion reactions, hepatitis B reactivation. TKIs (imatinib, osimertinib): CYP3A4 interactions including grapefruit and St John's wort; some need acid-reducers avoided.",
      ["Trastuzumab: heart.", "Rituximab: hep B.", "TKIs: CYP3A4, acid."],
      ["trastuzumab", "rituximab", "hepatitis B reactivation", "CYP3A4 substrates", "acid-reducing drugs"],
      [("Trastuzumab", "Heart function"), ("Rituximab", "Infusion reactions; hep B reactivation"), ("TKIs", "CYP3A4, grapefruit, St John's wort"), ("Some TKIs", "Avoid acid-reducing drugs")])

# u14-06
table("u14-06", "pha-onc-emergencies", "Oncological emergencies: recognise",
      "Refer urgently via acute oncology services.",
      "Five emergencies. Neutropenic sepsis: fever. Hypercalcaemia: confusion, thirst, constipation. Spinal cord compression: back pain, leg weakness, bladder problems (urgent MRI, dexamethasone). SVC obstruction. Tumour lysis syndrome.",
      ["Neutropenic sepsis.", "Hypercalcaemia.", "Cord compression.", "SVCO.", "TLS."],
      ["Neutropenic sepsis", "hypercalcaemia", "metastatic spinal cord compression", "superior vena cava obstruction", "tumour lysis syndrome"],
      [("Neutropenic sepsis", "Fever on chemotherapy"), ("Hypercalcaemia", "Confusion, thirst, constipation"), ("Spinal cord compression", "Back pain, leg weakness: MRI, dexamethasone"),
       ("SVC obstruction", "Face, arm swelling"), ("Tumour lysis", "After starting treatment")])

B.mk("u14-06", "pha-cinv-layers", "blocks", "Antiemetics by emetic risk",
     "Plan for delayed nausea, not just the day of treatment.",
     "Three layers by emetic risk. Low: a single agent. Moderate: a 5-HT3 antagonist with dexamethasone. High: add an NK1 antagonist such as aprepitant.",
     ["Low.", "Moderate: 5-HT3 + dex.", "High: + NK1."],
     terms=["by emetic risk", "5-HT3 antagonists", "aprepitant", "delayed nausea"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Lower risk", "note": "single agent", "col": 0, "row": 0, "colour": "good"},
             {"label": "Moderate", "note": "5-HT3 + dexamethasone", "col": 1, "row": 0, "colour": "a3"},
             {"label": "High", "note": "+ NK1 (aprepitant)", "col": 2, "row": 0, "colour": "a2"}])

# u14-07
B.mk("u14-07", "pha-cytotoxic-controls", "blocks", "Controlling cytotoxic exposure",
     "COSHH requires risk assessment and control of exposure.",
     "Five controls: preparation in aseptic units in isolators or cabinets; trained staff; PPE (gloves, gown, eye protection); don't crush or split tablets; spill kits wherever handled.",
     ["Isolators.", "Training.", "PPE.", "Don't crush.", "Spill kits."],
     terms=["COSHH", "isolators or cabinets", "PPE", "crushing or splitting", "Spill kits"],
     cols=5, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Isolator", "note": "aseptic unit", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Trained staff", "col": 1, "row": 0, "colour": "a4"},
             {"label": "PPE", "note": "gloves, gown, eyes", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Don't crush", "col": 3, "row": 0, "colour": "a2"},
             {"label": "Spill kit", "col": 4, "row": 0, "colour": "a5"}])

B.mk("u14-07", "pha-cytotoxic-waste-home", "blocks", "Purple waste and oral SACT at home",
     "Pregnant staff may need adjusted duties after risk assessment.",
     "Two panels. Waste: purple-lidded sharps bins and purple waste streams for cytotoxic and cytostatic waste. Home: wash hands, don't crush, store safely, return unused medicines.",
     ["Purple waste.", "Home handling."],
     terms=["purple-lidded sharps bins", "cytostatic waste", "return unused medicines", "Pregnant staff"],
     cols=2, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Purple lid", "note": "cytotoxic and cytostatic waste", "col": 0, "row": 0, "colour": "a5"},
             {"label": "At home", "note": "wash hands · don't crush · store safely · return unused", "col": 1, "row": 0, "colour": "a1"}])

# u14-08
table("u14-08", "pha-immunosuppressant-watch", "Immunosuppressants: what to watch",
      "Prescribe and dispense tacrolimus by brand.",
      "Five drugs. Tacrolimus, ciclosporin: levels; kidney, blood pressure, diabetes; CYP3A4. Mycophenolate: blood, gut; teratogenic (PPP). Azathioprine: TPMT; blood; allopurinol interaction. Corticosteroids: steroid card; bone, glucose, infection. Sirolimus, everolimus: wound healing, lung.",
      ["Calcineurin inhibitors.", "Mycophenolate.", "Azathioprine.", "Steroids.", "mTOR inhibitors."],
      ["Tacrolimus and ciclosporin", "Mycophenolate", "TPMT testing", "steroid card", "mTOR inhibitors"],
      [("Tacrolimus, ciclosporin", "Levels; kidney, BP; CYP3A4; by brand"), ("Mycophenolate", "Blood, gut; pregnancy prevention"), ("Azathioprine", "TPMT; blood; allopurinol"),
       ("Corticosteroids", "Steroid card; bone, glucose"), ("Sirolimus, everolimus", "Wound healing, lung")])

B.mk("u14-08", "pha-tac-interactions", "radial", "What raises or lowers tacrolimus",
     "Narrow range: interactions show up as toxicity or rejection.",
     "Tacrolimus in the centre with four interacting agents: clarithromycin and azoles (raise levels: nephrotoxicity); grapefruit (raises); St John's wort (lowers: rejection).",
     ["Clarithromycin ↑.", "Azoles ↑.", "Grapefruit ↑.", "St John's wort ↓."],
     terms=["clarithromycin, azoles, grapefruit, St John's wort", "narrow therapeutic range"],
     count=5, inward=True, centre={"label": "Tacrolimus"},
     arms=spread([{"label": "Clarithromycin", "note": "level ↑"}, {"label": "Azoles", "note": "level ↑"}, {"label": "Grapefruit", "note": "level ↑"}, {"label": "St John's wort", "note": "level ↓"}], 45))

# u14-09
B.mk("u14-09", "pha-transplant-regimen", "blocks", "Medicines after a transplant",
     "Missed or late doses risk rejection.",
     "Three layers. Induction: antibody therapy at transplant. Maintenance: tacrolimus, mycophenolate and a corticosteroid. Prophylaxis: valganciclovir (CMV), co-trimoxazole (pneumocystis), antifungals.",
     ["Induction.", "Maintenance triple therapy.", "Infection prophylaxis."],
     terms=["Induction", "maintenance immunosuppression", "valganciclovir", "co-trimoxazole"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Induction", "note": "antibody at transplant", "col": 0, "row": 0, "colour": "a5"},
             {"label": "Maintenance", "note": "tacrolimus + mycophenolate + steroid", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Prophylaxis", "note": "valganciclovir (CMV), co-trimoxazole", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u14-09", "pha-transplant-vaccines", "blocks", "Vaccines after a transplant",
     "Rejection signs: falling kidney function, fever, pain over the graft.",
     "Two groups. Recommended inactivated vaccines: influenza, pneumococcal, COVID-19. Avoided: live vaccines.",
     ["Inactivated: yes.", "Live: no."],
     terms=["inactivated vaccines", "influenza, pneumococcal, COVID-19", "live vaccines are avoided", "pain over the graft"],
     cols=2, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Give: inactivated", "note": "influenza · pneumococcal · COVID-19", "col": 0, "row": 0, "colour": "good"},
             {"label": "Avoid: live", "note": "e.g. MMR, yellow fever", "col": 1, "row": 0, "colour": "bad"}])

# u14-10
B.mk("u14-10", "pha-biologic-start", "process", "Before and during a biologic",
     "Treatment may be paused for infections and surgery.",
     "A chain: screen for TB, hepatitis B and C, HIV; update vaccines (no live vaccines during treatment); teach injection, fridge storage and sharps; report fever or infection; record brand and batch.",
     ["Screen.", "Vaccines.", "Teach.", "Report infection.", "Brand, batch."],
     terms=["TB, hepatitis B and C, HIV", "vaccines updated before starting", "sharps disposal", "brand and batch"],
     kind="chain", end="record brand and batch (Yellow Card)",
     steps=[{"label": "Screen", "note": "TB, hep B/C, HIV"}, {"label": "Update vaccines"}, {"label": "Teach injection", "note": "fridge, sharps"}, {"label": "Report infection"}])

B.mk("u14-10", "pha-biologic-targets", "radial", "What biologics target",
     "Biosimilars are MHRA-approved; switching is specialist-managed.",
     "Biologics in the centre with five targets: TNF (adalimumab, etanercept, infliximab); IL-6; IL-17; IL-23; B cells.",
     ["TNF.", "IL-6.", "IL-17.", "IL-23.", "B cells."],
     terms=["TNF inhibitors", "IL-6, IL-17, IL-23 and B cells", "Biosimilars"],
     count=6, inward=False, centre={"label": "Biologics"},
     arms=spread([{"label": "TNF", "note": "adalimumab"}, {"label": "IL-6"}, {"label": "IL-17"}, {"label": "IL-23"}, {"label": "B cells"}]))

R = [("u14-01", "med-anaemia-mcv", "Anaemia by MCV"),
     ("u14-01", "med-b12-folate", "B12 or folate"),
     ("u14-02", "med-transfusion-threshold", "Restrictive transfusion"),
     ("u14-02", "med-transfusion-reactions", "Transfusion reactions"),
     ("u14-02", "med-anticoag-bleed", "Bleeding on an anticoagulant"),
     ("u14-03", "med-sact-types", "Kinds of SACT"),
     ("u14-04", "med-nadir", "Neutrophil nadir"),
     ("u14-06", "med-onc-emergencies", "Oncological emergencies"),
     ("u14-06", "med-tls", "Tumour lysis"),
     ("u14-06", "med-cord-cauda", "Cord compression")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
