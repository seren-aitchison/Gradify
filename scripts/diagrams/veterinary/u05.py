"""Veterinary 05, pathology."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u05")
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


# u05-01 Cell injury and death
chain("u05-01", "vet-injury-spectrum", "From injury to death",
      "Hypoxia is the commonest cause of cell injury.",
      "A chain: a cause (hypoxia, toxins, infection, physical agents, immune reactions, nutrition, genetics); reversible injury (hydropic swelling, fatty change); if the cause persists, irreversible injury (membrane damage, mitochondrial failure); necrosis with inflammation.",
      ["Cause.", "Reversible: swelling, fatty change.", "Irreversible.", "Necrosis."],
      ["hypoxia", "reversible injury", "hydropic", "fatty change", "Irreversible injury", "Necrosis"],
      [("Cause", "hypoxia most common"), ("Reversible", "swelling, fatty change"), ("Irreversible", "membranes, mitochondria fail")],
      "necrosis + inflammation")

table("u05-01", "vet-necrosis-types", "Patterns of necrosis in animals",
      "Caseous necrosis is typical of bovine TB.",
      "Four patterns. Coagulative: architecture preserved; infarcts in heart and kidney. Liquefactive: tissue liquefies; brain and abscesses. Caseous: cheese-like; tuberculosis (Mycobacterium bovis). Fat necrosis: pancreatitis, common in dogs.",
      ["Coagulative: infarct.", "Liquefactive: brain, abscess.", "Caseous: TB.", "Fat: pancreatitis."],
      ["Coagulative necrosis", "Liquefactive necrosis", "Caseous necrosis", "Mycobacterium bovis", "Fat necrosis"],
      [("Coagulative", "Infarcts: heart, kidney"), ("Liquefactive", "Brain; abscesses"), ("Caseous", "Bovine TB"), ("Fat necrosis", "Pancreatitis in dogs")])

B.reuse("u05-01", "bio-apoptosis-necrosis", "Apoptosis shrinks single cells with no inflammation; necrosis swells groups of cells and inflames.")

# u05-02 Acute inflammation
B.reuse("u05-02", "med-leucocyte-recruitment", "Margination, rolling, adhesion, diapedesis and chemotaxis.")

B.mk("u05-02", "vet-cardinal-signs", "radial", "The cardinal signs of inflammation",
     "In animals the signs may be lameness, reluctance to move or reduced feeding.",
     "Acute inflammation in the centre with five signs: rubor (redness) and calor (heat) from increased blood flow; tumor (swelling) from exudate; dolor (pain); functio laesa (loss of function), added by Virchow.",
     ["Rubor.", "Calor.", "Tumor.", "Dolor.", "Functio laesa."],
     terms=["Rubor", "calor", "Tumor", "Dolor", "Functio laesa"],
     count=6, inward=False, centre={"label": "Acute inflammation"},
     arms=spread([{"label": "Rubor", "note": "redness"}, {"label": "Calor", "note": "heat"}, {"label": "Tumor", "note": "swelling"}, {"label": "Dolor", "note": "pain"}, {"label": "Functio laesa", "note": "lameness"}], 0))

table("u05-02", "vet-exudate-types", "Types of exudate",
      "Outcomes: resolution, fibrosis, abscess or chronic inflammation.",
      "Four types. Serous: thin, protein-poor (blisters). Fibrinous: fibrin on serosal surfaces (fibrinous pericarditis). Suppurative: pus with neutrophils (a cat bite abscess). Haemorrhagic: red cells, severe vascular damage.",
      ["Serous.", "Fibrinous.", "Suppurative.", "Haemorrhagic."],
      ["Serous", "Fibrinous", "Suppurative", "Haemorrhagic", "abscess"],
      [("Serous", "Thin, watery: blisters"), ("Fibrinous", "Serosae: fibrinous pericarditis"), ("Suppurative", "Pus: abscess"), ("Haemorrhagic", "Severe vascular damage")])

B.reuse("u05-02", "med-inflammation-outcomes", "Resolution, healing by fibrosis, abscess or chronic inflammation.")

# u05-03 Chronic inflammation and repair
row("u05-03", "vet-chronic-cells", "Cells of chronic inflammation",
    "Macrophages are central: they phagocytose, release cytokines and stimulate fibroblasts.",
    "Three cell types: macrophages, lymphocytes and plasma cells, with tissue destruction and repair by fibrosis.",
    ["Macrophages.", "Lymphocytes.", "Plasma cells."],
    ["macrophages", "lymphocytes", "plasma cells", "fibrosis"],
    [("Macrophages", "phagocytose, cytokines, fibroblasts", "a3"), ("Lymphocytes", None, "a1"), ("Plasma cells", "antibody", "a5")])

B.mk("u05-03", "vet-granuloma", "layers", "Structure of a granuloma",
     "Granulomas wall off agents that are hard to destroy.",
     "From centre outwards: the agent (mycobacteria, fungi, a grass seed); epithelioid macrophages with multinucleated giant cells; a rim of lymphocytes; fibrosis.",
     ["Agent.", "Epithelioid macrophages, giant cells.", "Lymphocytes.", "Fibrosis."],
     terms=["granuloma", "epithelioid macrophages", "multinucleated giant cells", "foreign bodies"],
     shape="stack", count=4, arrowLabel="centre → outside", expect=["Agent", "Epithelioid macrophages", "Lymphocytes", "Fibrosis"],
     items=[{"label": "Agent", "detail": "mycobacteria, fungi, grass seed", "colour": "a2"},
            {"label": "Epithelioid macrophages", "detail": "+ multinucleated giant cells", "colour": "a3"},
            {"label": "Lymphocytes", "detail": "surrounding rim", "colour": "a1"},
            {"label": "Fibrosis", "detail": "walls it off", "colour": "muted"}])

table("u05-03", "vet-healing-types", "Repair and healing",
      "Proud flesh is common on the horse's distal limb.",
      "Five terms. Regeneration: same cell type, labile tissues (epithelium, liver). Fibrosis: collagen scar. Granulation tissue: new capillaries and fibroblasts. First intention: apposed clean edges. Second intention: open wound fills with granulation tissue and contracts; in horses excessive granulation is proud flesh.",
      ["Regeneration.", "Fibrosis.", "Granulation.", "First intention.", "Second intention."],
      ["Regeneration", "Fibrosis", "Granulation tissue", "First intention", "Second intention", "proud flesh"],
      [("Regeneration", "Same cells: epithelium, liver"), ("Fibrosis", "Collagen scar"), ("Granulation tissue", "Capillaries + fibroblasts"),
       ("First intention", "Clean, apposed edges"), ("Second intention", "Fills, contracts; horse: proud flesh")])

# u05-04 Circulation
table("u05-04", "vet-haemorrhage-terms", "Congestion, hyperaemia and haemorrhage",
      "Right-sided heart failure congests the liver.",
      "Hyperaemia: active increase in flow. Congestion: passive pooling, e.g. liver in right-sided heart failure. Haemorrhage by size: petechiae (pinpoint), ecchymoses (larger), haematomas (a mass of blood).",
      ["Hyperaemia: active.", "Congestion: passive.", "Petechiae, ecchymoses, haematomas."],
      ["Hyperaemia", "congestion", "petechiae", "ecchymoses", "haematomas"],
      [("Hyperaemia", "Active ↑ flow"), ("Congestion", "Passive pooling: liver in RHF"), ("Petechiae", "Pinpoint bleeds"), ("Ecchymoses", "Larger bruises"), ("Haematoma", "Mass of blood")])

B.reuse("u05-04", "med-virchow", "Endothelial injury, abnormal flow and hypercoagulability.")

chain("u05-04", "vet-fate", "Feline aortic thromboembolism",
      "Sudden hindlimb paralysis in a cat: think heart disease.",
      "A chain: cardiomyopathy enlarges the left atrium; blood stagnates and a thrombus forms; it embolises down the aorta; it lodges at the aortic bifurcation; sudden hindlimb paralysis.",
      ["Cardiomyopathy.", "Atrial thrombus.", "Embolus.", "Bifurcation.", "Paralysis."],
      ["Feline aortic thromboembolism", "left atrium", "aortic bifurcation", "hindlimb paralysis", "embolus"],
      [("Cardiomyopathy", None), ("Left atrial thrombus", None), ("Embolus", "down the aorta")],
      "lodges at bifurcation: hindlimb paralysis", endColour="bad")

B.mk("u05-04", "vet-shock-types", "radial", "Three kinds of shock",
     "Pale membranes, slow capillary refill, tachycardia, weak pulse: an emergency.",
     "Shock (circulation fails to deliver oxygen) in the centre with three types: hypovolaemic (blood or fluid loss); cardiogenic (heart failure); distributive (vasodilation: septic or anaphylactic).",
     ["Hypovolaemic.", "Cardiogenic.", "Distributive."],
     terms=["Hypovolaemic", "Cardiogenic", "Distributive", "septic", "anaphylactic"],
     count=4, inward=True, centre={"label": "Shock"},
     arms=spread([{"label": "Hypovolaemic", "note": "blood, fluid loss"}, {"label": "Cardiogenic", "note": "heart failure"}, {"label": "Distributive", "note": "septic, anaphylactic"}], 90))

# u05-05 Disorders of growth
table("u05-05", "vet-growth-adaptations", "Adaptations of growth",
      "\"Hip dysplasia\" is a joint malformation, not cellular dysplasia.",
      "Five terms. Hypertrophy: bigger cells (HCM in cats; trained horses' muscles). Hyperplasia: more cells (benign prostatic hyperplasia in entire dogs). Atrophy: smaller tissue (disuse after immobilisation). Metaplasia: one mature type replaced by another (squamous metaplasia in vitamin A deficiency). Dysplasia: disordered growth, possible precursor of neoplasia.",
      ["Hypertrophy.", "Hyperplasia.", "Atrophy.", "Metaplasia.", "Dysplasia."],
      ["Hypertrophy", "Hyperplasia", "benign prostatic hyperplasia", "Atrophy", "squamous metaplasia", "Dysplasia"],
      [("Hypertrophy", "↑ cell size: feline HCM"), ("Hyperplasia", "↑ cell number: BPH in entire dogs"), ("Atrophy", "↓ size: disuse"),
       ("Metaplasia", "Squamous: vitamin A deficiency"), ("Dysplasia", "Disordered; may precede neoplasia")])

row("u05-05", "vet-development-failures", "When an organ never forms properly",
    "These differ from acquired atrophy.",
    "Two developmental failures: hypoplasia (incomplete development, e.g. cerebellar hypoplasia in kittens after in-utero panleukopenia virus); aplasia or agenesis (failure to develop). Atrophy is shrinkage of a normally developed organ.",
    ["Hypoplasia.", "Aplasia.", "Atrophy: acquired."],
    ["Hypoplasia", "cerebellar hypoplasia", "Aplasia", "agenesis"],
    [("Hypoplasia", "incomplete: cerebellar (panleukopenia)", "a3"), ("Aplasia, agenesis", "never formed", "a2"), ("Atrophy", "formed, then shrank", "muted")])

# u05-06 Neoplasia principles
B.reuse("u05-06", "med-benign-malignant", "Features that separate benign from malignant tumours.")

radial("u05-06", "vet-tumour-causes", "Causes of neoplasia in animals",
       "Neutering reduces the risk of mammary tumours in bitches.",
       "Neoplasia in the centre with five causes: mutations in oncogenes and tumour suppressor genes (p53); viruses (FeLV lymphoma, bovine leukaemia virus); chemicals; radiation (UV: squamous cell carcinoma on white cats' ears); hormones (mammary tumours in entire bitches).",
       ["Mutations.", "Viruses.", "Chemicals.", "UV.", "Hormones."],
       ["oncogenes", "tumour suppressor genes", "FeLV", "enzootic bovine leukosis", "squamous cell carcinoma", "mammary tumours"],
       "Neoplasia", [("Mutations", "oncogenes, p53"), ("Viruses", "FeLV, BLV"), ("Chemicals", None), ("UV", "SCC on white cats' ears"), ("Hormones", "mammary, entire bitch")], offset=0)

B.reuse("u05-06", "med-cancer-hallmarks", "Sustained growth signalling, evading suppressors, resisting death, immortality, angiogenesis, invasion.")

B.reuse("u05-06", "med-tumour-spread", "Lymphatic, haematogenous and transcoelomic spread.")

# u05-07 Classification and grading
B.mk("u05-07", "vet-tumour-naming", "blocks", "Naming tumours",
     "Lymphoma and melanoma break the rule: they are often malignant.",
     "Two by two. Epithelial benign: adenoma, papilloma. Epithelial malignant: carcinoma, adenocarcinoma. Mesenchymal benign: lipoma. Mesenchymal malignant: sarcoma (osteosarcoma, haemangiosarcoma).",
     ["Adenoma.", "Carcinoma.", "Lipoma.", "Sarcoma."],
     terms=["-oma", "lipoma", "adenoma", "carcinomas", "sarcomas", "osteosarcoma"],
     cols=3, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Tissue", "col": 0, "row": 0, "colour": "muted"}, {"label": "Benign", "col": 1, "row": 0, "colour": "good"}, {"label": "Malignant", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Epithelial", "col": 0, "row": 1, "colour": "a1"}, {"label": "Adenoma, papilloma", "col": 1, "row": 1, "colour": "a1"}, {"label": "Carcinoma, adenocarcinoma", "col": 2, "row": 1, "colour": "a1"},
             {"label": "Mesenchymal", "col": 0, "row": 2, "colour": "a3"}, {"label": "Lipoma", "col": 1, "row": 2, "colour": "a3"}, {"label": "Sarcoma: osteo-, haemangio-", "col": 2, "row": 2, "colour": "a3"}])

row("u05-07", "vet-grade-stage", "Grade and stage",
    "Mast cell tumours: Patnaik grades I–III and Kiupel low or high.",
    "Grade: how abnormal the cells look and how fast they divide, on histopathology (Patnaik, Kiupel). Stage: how far it has spread (TNM; WHO staging for canine lymphoma). Both guide prognosis and treatment.",
    ["Grade: cells.", "Stage: spread."],
    ["Grade", "Patnaik", "Kiupel", "Stage", "TNM", "WHO staging"],
    [("Grade", "cells: Patnaik I–III, Kiupel", "a5"), ("Stage", "spread: TNM, WHO lymphoma", "a3"), ("Both", "prognosis, treatment", "muted")])

table("u05-07", "vet-common-tumours", "Common tumours in practice",
      "See something, do something: assess new or changing lumps, often by FNA.",
      "Five tumours. Mast cell tumour: commonest canine skin tumour. Lymphoma: dogs and cats. Osteosarcoma: long bones of large dogs, highly metastatic. Haemangiosarcoma: spleen, can rupture and bleed. Injection-site sarcoma in cats: guides vaccination sites.",
      ["MCT.", "Lymphoma.", "Osteosarcoma.", "Haemangiosarcoma.", "Injection-site sarcoma."],
      ["Mast cell tumours", "Lymphoma", "Osteosarcoma", "Haemangiosarcoma", "Injection-site sarcomas", "fine-needle aspiration"],
      [("Mast cell tumour", "Commonest dog skin tumour"), ("Lymphoma", "Dogs and cats"), ("Osteosarcoma", "Large dogs' long bones; metastasises"),
       ("Haemangiosarcoma", "Spleen; ruptures, bleeds"), ("Injection-site sarcoma", "Cats: vaccine site choice")])

# u05-08 Cardiovascular
chain("u05-08", "vet-mmvd-path", "Myxomatous mitral valve disease",
      "ACVIM stages run from A (at risk) to D (refractory failure).",
      "A chain: myxomatous degeneration thickens and distorts the mitral leaflets (Cavalier King Charles Spaniels); they fail to close; mitral regurgitation and a murmur; the left atrium enlarges; left-sided failure, pulmonary oedema.",
      ["Leaflets degenerate.", "Fail to close.", "Regurgitation.", "Left atrium enlarges.", "Pulmonary oedema."],
      ["Myxomatous mitral valve disease", "mitral regurgitation", "left atrium", "ACVIM", "Cavalier King Charles Spaniel"],
      [("Myxomatous leaflets", "Cavaliers"), ("Valve leaks", "murmur"), ("Left atrium enlarges", None)],
      "left-sided failure: pulmonary oedema", endColour="bad")

table("u05-08", "vet-cardiomyopathies", "DCM against HCM",
      "HCM can cause left atrial enlargement and thromboembolism.",
      "Two cardiomyopathies. DCM: thin, dilated ventricles, poor contraction; large dogs such as Dobermanns; some diet and taurine links. HCM: thickened left ventricle; the commonest heart disease in cats; genetic in Maine Coons and Ragdolls.",
      ["DCM: thin, dilated, dogs.", "HCM: thick, cats."],
      ["Dilated cardiomyopathy", "Dobermanns", "taurine", "Hypertrophic cardiomyopathy", "Maine Coons"],
      [("DCM", "Thin, dilated, weak: Dobermann"), ("HCM", "Thick LV: cats, Maine Coon, Ragdoll")], colours=("a1", "a2"))

B.mk("u05-08", "vet-heart-failure-sides", "blocks", "Left- and right-sided heart failure",
     "Rapid breathing at rest, coughing or collapse needs prompt assessment.",
     "Left-sided failure: pulmonary oedema. Right-sided failure: ascites, pleural effusion and hepatic congestion (nutmeg liver). Heartworm (Dirofilaria immitis) causes pulmonary arterial disease; not endemic in the UK, so ask about travel.",
     ["Left: pulmonary oedema.", "Right: ascites, nutmeg liver.", "Heartworm: travel."],
     terms=["Left-sided failure", "pulmonary oedema", "Right-sided failure", "ascites", "nutmeg liver", "Heartworm"],
     cols=2, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=90,
     blocks=[{"label": "Left-sided failure", "note": "pulmonary oedema", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Right-sided failure", "note": "ascites, effusion, nutmeg liver", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Heartworm (Dirofilaria)", "note": "not endemic in UK: travel history", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

# u05-09 Respiratory
table("u05-09", "vet-pneumonia-patterns", "Patterns of pneumonia",
      "Bronchopneumonia is the commonest pattern.",
      "Five patterns. Bronchopneumonia: cranioventral, inhaled bacteria. Interstitial: diffuse alveolar walls, viruses or toxins. Embolic: scattered foci, blood-borne. Granulomatous: nodules, TB or fungi. Aspiration: food, vomit or medicines.",
      ["Broncho: cranioventral.", "Interstitial: diffuse.", "Embolic: scattered.", "Granulomatous: nodules.", "Aspiration."],
      ["Bronchopneumonia", "cranioventral", "Interstitial pneumonia", "Embolic pneumonia", "Granulomatous pneumonia", "Aspiration pneumonia"],
      [("Bronchopneumonia", "Cranioventral; inhaled bacteria"), ("Interstitial", "Diffuse; viruses, toxins"), ("Embolic", "Scattered; blood-borne"),
       ("Granulomatous", "Nodules; TB, fungi"), ("Aspiration", "Food, vomit, medicines")])

B.mk("u05-09", "vet-boas", "radial", "Brachycephalic obstructive airway syndrome",
     "Snoring, exercise and heat intolerance, collapse; Cambridge has a functional grading scheme.",
     "BOAS in Pugs, French Bulldogs and Bulldogs in the centre with four lesions: stenotic nares; elongated soft palate; everted laryngeal saccules; narrow trachea.",
     ["Stenotic nares.", "Long soft palate.", "Everted saccules.", "Narrow trachea."],
     terms=["stenotic nares", "elongated soft palate", "everted laryngeal saccules", "narrow trachea"],
     count=5, inward=True, centre={"label": "BOAS"},
     arms=spread([{"label": "Stenotic nares"}, {"label": "Elongated soft palate"}, {"label": "Everted saccules"}, {"label": "Narrow trachea"}], 45))

table("u05-09", "vet-resp-large", "Respiratory disease in large animals",
      "Strangles demands strict biosecurity.",
      "Three diseases. Bovine respiratory disease: viruses (BRSV) and bacteria (Mannheimia haemolytica) with stress and poor ventilation. Equine asthma: dust and mould in hay and bedding. Strangles: Streptococcus equi, abscessed lymph nodes.",
      ["BRD.", "Equine asthma.", "Strangles."],
      ["Bovine respiratory disease", "Mannheimia haemolytica", "Equine asthma", "Strangles", "Streptococcus equi"],
      [("BRD (calves)", "BRSV + Mannheimia; stress, ventilation"), ("Equine asthma", "Dust, mould in hay"), ("Strangles", "S. equi: abscessed nodes")], colours=("a1", "a3", "a2"))

# u05-10 Alimentary
chain("u05-10", "vet-gdv", "Gastric dilatation and volvulus",
      "A surgical emergency in large, deep-chested dogs.",
      "A chain: the stomach distends with gas; it twists; blood supply and venous return are cut off; shock; gastric wall necrosis.",
      ["Distends.", "Twists.", "Blood flow cut.", "Shock.", "Necrosis."],
      ["Gastric dilatation and volvulus", "deep-chested", "venous return", "shock", "gastric wall necrosis"],
      [("Gas distension", None), ("Volvulus", "twist"), ("Venous return cut", None), ("Shock", None)],
      "gastric wall necrosis", endColour="bad")

table("u05-10", "vet-colic-types", "Equine colic: three mechanisms",
      "Rolling, pawing, sweating and a high heart rate need urgent attention.",
      "Three types. Strangulating: a pedunculated lipoma around the small intestine in older horses, ischaemic necrosis. Impaction: pelvic flexure of the large colon. Large colon volvulus: severe surgical emergency.",
      ["Strangulating lipoma.", "Pelvic flexure impaction.", "Colon volvulus."],
      ["Strangulating lesions", "pedunculated lipoma", "pelvic flexure impaction", "Large colon volvulus"],
      [("Strangulating", "Pedunculated lipoma; ischaemia"), ("Impaction", "Pelvic flexure"), ("Large colon volvulus", "Surgical emergency")], colours=("a2", "a3", "bad"))

table("u05-10", "vet-ruminant-gi", "Ruminant alimentary disease",
      "Johne's disease thickens and corrugates the ileum.",
      "Five. Ruminal acidosis. Bloat (frothy or free-gas). Johne's disease (Mycobacterium avium subsp. paratuberculosis): granulomatous enteritis. Neonatal calf diarrhoea: rotavirus, coronavirus, Cryptosporidium parvum, E. coli. Left displaced abomasum after calving.",
      ["Acidosis.", "Bloat.", "Johne's.", "Calf diarrhoea.", "LDA."],
      ["Ruminal acidosis", "Bloat", "Johne's disease", "Cryptosporidium parvum", "Left displaced abomasum"],
      [("Ruminal acidosis", "pH falls; rumen wall damage"), ("Bloat", "Frothy or free-gas"), ("Johne's disease", "Granulomatous ileitis"),
       ("Calf diarrhoea", "Rota, corona, Crypto, E. coli"), ("LDA", "After calving")])

# u05-11 Liver and pancreas
chain("u05-11", "vet-shunt-path", "Portosystemic shunt to encephalopathy",
      "Intrahepatic in large breeds, extrahepatic in small breeds such as Yorkies.",
      "A chain: an abnormal vessel carries portal blood around the liver; ammonia and other toxins bypass the liver; hepatic encephalopathy (behaviour change, head pressing, seizures), often after meals; small stature and urate stones.",
      ["Shunt.", "Ammonia bypasses liver.", "Encephalopathy.", "Urate stones."],
      ["portosystemic shunt", "ammonia", "hepatic encephalopathy", "head pressing", "urate stones"],
      [("Shunt vessel", "bypasses liver"), ("Ammonia not cleared", None), ("Hepatic encephalopathy", "after meals")],
      "head pressing, seizures; urate stones", endColour="bad")

table("u05-11", "vet-liver-diseases", "Liver diseases by species",
      "The liver regenerates well, but chronic injury leads to fibrosis and cirrhosis.",
      "Three. Feline hepatic lipidosis: overweight cat stops eating. Chronic hepatitis in dogs: copper accumulation (Bedlington Terriers, Labradors). Fascioliasis in ruminants: Fasciola hepatica, tracts and fibrosis.",
      ["Cat: lipidosis.", "Dog: copper hepatitis.", "Ruminant: fluke."],
      ["Feline hepatic lipidosis", "Chronic hepatitis", "copper accumulation", "fascioliasis", "Fasciola hepatica"],
      [("Cat", "Hepatic lipidosis"), ("Dog", "Copper-associated chronic hepatitis"), ("Ruminant", "Liver fluke: fibrosis")], colours=("a3", "a1", "a4"))

table("u05-11", "vet-pancreas-diseases", "Pancreatic disease",
      "Untreated diabetes can lead to ketoacidosis, an emergency.",
      "Three. Acute pancreatitis: enzymes activate early, autodigestion and fat necrosis; high-fat meals in dogs. EPI: acinar loss in German Shepherds; weight loss, fatty faeces. Diabetes mellitus: dogs type 1-like, cats type 2-like.",
      ["Pancreatitis.", "EPI.", "Diabetes."],
      ["Acute pancreatitis", "autodigestion", "Exocrine pancreatic insufficiency", "Diabetes mellitus", "diabetic ketoacidosis"],
      [("Acute pancreatitis", "Autodigestion; high-fat meal (dog)"), ("EPI", "GSD: weight loss, fatty faeces"), ("Diabetes", "Dog type 1-like; cat type 2-like")], colours=("a2", "a3", "a1"))

# u05-12 Urinary
B.mk("u05-12", "vet-ckd-aki", "blocks", "Chronic kidney disease against acute kidney injury",
     "IRIS stages CKD 1–4 by creatinine or SDMA, substaged by proteinuria and blood pressure.",
     "CKD: older cats and dogs; nephrons lost and replaced by fibrosis; small irregular kidneys; IRIS stages. AKI: sudden; ethylene glycol, lilies in cats, NSAIDs, leptospirosis, reduced blood flow.",
     ["CKD: slow, small kidneys.", "AKI: sudden, toxins."],
     terms=["Chronic kidney disease", "IRIS", "Acute kidney injury", "ethylene glycol", "lily"],
     cols=2, rows=3, cover=True, rowH=62, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "CKD", "note": "older cats and dogs", "col": 0, "row": 0, "colour": "a1"}, {"label": "AKI", "note": "sudden", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Fibrosis; small, irregular kidneys", "col": 0, "row": 1, "colour": "a1"}, {"label": "Antifreeze, lilies (cat), NSAIDs", "col": 1, "row": 1, "colour": "a2"},
             {"label": "IRIS stages 1–4", "col": 0, "row": 2, "colour": "a1"}, {"label": "Leptospirosis, low blood flow", "col": 1, "row": 2, "colour": "a2"}])

table("u05-12", "vet-urolith-types", "Uroliths",
      "Stones cause cystitis, haematuria and obstruction.",
      "Three types. Struvite (magnesium ammonium phosphate): dogs with urinary infection, and cats. Calcium oxalate: older cats, certain dog breeds. Urate: Dalmatians and dogs with portosystemic shunts.",
      ["Struvite.", "Calcium oxalate.", "Urate."],
      ["Struvite", "magnesium ammonium phosphate", "Calcium oxalate", "Urate"],
      [("Struvite", "Infected dogs; cats"), ("Calcium oxalate", "Older cats; some breeds"), ("Urate", "Dalmatians; shunts")], colours=("a1", "a3", "a5"))

chain("u05-12", "vet-blocked-cat", "A blocked male cat",
      "A cat straining without passing urine needs immediate help.",
      "A chain: urethral obstruction in a male cat; no urine passed; potassium and acid retained; hyperkalaemia slows the heart; fatal within days without treatment. The commonest cause of FLUTD signs overall is feline idiopathic cystitis, linked to stress.",
      ["Obstruction.", "No urine.", "Hyperkalaemia.", "Fatal."],
      ["Urethral obstruction", "hyperkalaemia", "feline idiopathic cystitis", "FLUTD"],
      [("Urethral obstruction", "male cat"), ("No urine out", None), ("Hyperkalaemia", "heart slows")],
      "fatal within days: emergency", endColour="bad")

# u05-13 Skin
table("u05-13", "vet-itch-causes", "Causes of itchy skin",
      "Food reactions are diagnosed with an elimination diet.",
      "Five causes. Atopic dermatitis: environmental allergens; paws, face, ears, belly. Flea allergy dermatitis: lower back and tail base. Food reaction: elimination diet. Sarcoptic mange: intense, zoonotic. Pyoderma: Staphylococcus pseudintermedius, secondary.",
      ["Atopy.", "Flea allergy.", "Food.", "Sarcoptes.", "Pyoderma."],
      ["Atopic dermatitis", "Flea allergy dermatitis", "elimination diet", "Sarcoptic mange", "Pyoderma"],
      [("Atopic dermatitis", "Paws, face, ears, belly"), ("Flea allergy", "Lower back, tail base"), ("Food reaction", "Elimination diet"),
       ("Sarcoptic mange", "Intense itch; zoonotic"), ("Pyoderma", "S. pseudintermedius; secondary")])

row("u05-13", "vet-zoonotic-skin", "Skin diseases people can catch",
    "Suspected foot-and-mouth or sheep pox must be reported to APHA.",
    "Two zoonotic skin diseases: sarcoptic mange (Sarcoptes scabiei) and dermatophytosis (ringworm, usually Microsporum canis, circular hair loss).",
    ["Sarcoptes.", "Ringworm."],
    ["Sarcoptes scabiei", "Dermatophytosis", "Microsporum canis", "zoonotic"],
    [("Sarcoptic mange", "Sarcoptes scabiei", "a2"), ("Ringworm", "Microsporum canis: circular hair loss", "a3")])

# u05-14 Nervous
B.mk("u05-14", "vet-hansen", "blocks", "Hansen type I and type II disc disease",
     "Loss of deep pain perception is an emergency and a poor sign.",
     "Type I: chondrodystrophic breeds (Dachshunds, French Bulldogs); early degeneration; sudden extrusion of the nucleus pulposus; acute pain or paralysis. Type II: older large breeds; gradual protrusion; slowly progressive signs.",
     ["Type I: extrusion, sudden.", "Type II: protrusion, slow."],
     terms=["Hansen type I", "Hansen type II", "chondrodystrophic", "extrude", "protrusion", "deep pain perception"],
     cols=2, rows=3, cover=True, rowH=62, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Hansen type I", "col": 0, "row": 0, "colour": "a2"}, {"label": "Hansen type II", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Dachshund, French Bulldog", "col": 0, "row": 1, "colour": "a2"}, {"label": "Older large breeds", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Sudden extrusion", "col": 0, "row": 2, "colour": "a2"}, {"label": "Gradual protrusion", "col": 1, "row": 2, "colour": "a1"}])

table("u05-14", "vet-seizure-causes", "Seizures and metabolic brain disease",
      "A seizure lasting over five minutes (status epilepticus) is an emergency.",
      "Five. Idiopathic epilepsy: commonest recurrent cause in dogs, onset 6 months to 6 years. Structural: tumours, inflammation. Toxic and metabolic: hypoglycaemia, hepatic encephalopathy. Ruminant polioencephalomalacia: thiamine or sulphur. Listeriosis: circling.",
      ["Idiopathic epilepsy.", "Structural.", "Metabolic.", "PEM.", "Listeriosis."],
      ["Idiopathic epilepsy", "6 months and 6 years", "status epilepticus", "polioencephalomalacia", "listeriosis"],
      [("Idiopathic epilepsy", "Dogs; onset 6 months–6 years"), ("Structural", "Tumour, inflammation"), ("Metabolic, toxic", "Hypoglycaemia, HE"),
       ("Polioencephalomalacia", "Ruminant: thiamine, sulphur"), ("Listeriosis", "Circling")])

table("u05-14", "vet-cns-infections", "Infectious nervous disease",
      "The UK is free of classical rabies in terrestrial animals.",
      "Five. Rabies: fatal viral encephalitis, notifiable. BSE: prion, notifiable. Scrapie: prion in sheep, notifiable. Tetanus: Clostridium tetani toxin, rigidity in horses. Canine distemper: unvaccinated dogs.",
      ["Rabies.", "BSE.", "Scrapie.", "Tetanus.", "Distemper."],
      ["Rabies", "Bovine spongiform encephalopathy", "Scrapie", "Tetanus", "Canine distemper"],
      [("Rabies", "Notifiable; UK free"), ("BSE", "Prion; notifiable"), ("Scrapie", "Prion in sheep; notifiable"), ("Tetanus", "Rigidity; horses"), ("Distemper", "Unvaccinated dogs")],
      colours=("bad", "bad", "bad", "a3", "a1"))

# u05-15 Post-mortem
chain("u05-15", "vet-pm-method", "A systematic post-mortem",
      "Distinguish true lesions from autolysis, livor mortis and rigor mortis.",
      "A chain: record history and identification; external examination; open and examine organs in situ; examine each system; collect samples (10% neutral buffered formalin for histopathology; fresh for microbiology and toxicology); record lesions by location, size, colour, shape and consistency.",
      ["History.", "External.", "In situ.", "Systems.", "Samples.", "Record."],
      ["External examination", "in situ", "10% neutral buffered formalin", "livor mortis", "post-mortem changes"],
      [("History", None), ("External exam", None), ("Organs in situ", None), ("Each system", None), ("Samples", "formalin; fresh")],
      "record lesions; rule out post-mortem change")

B.mk("u05-15", "vet-anthrax-check", "decision-tree", "Before opening a carcass",
     "Use PPE and follow COSHH; by-products rules govern disposal.",
     "Did a bovine die suddenly with anthrax possible? If yes, do not open it: report to APHA. If no, is a notifiable disease or zoonosis otherwise suspected? If yes, report and take precautions. If no, proceed with PPE.",
     ["Sudden bovine death: do not open.", "Notifiable: report.", "Else proceed with PPE."],
     terms=["anthrax", "APHA", "personal protective equipment", "zoonoses"],
     start="a", nodes={"a": {"q": "Anthrax ruled out?", "yes": "b", "no": "x1"},
                       "x1": {"outcome": "Do not open: report to APHA", "tone": "bad"},
                       "b": {"q": "No other notifiable disease suspected?", "yes": "ok", "no": "x2"},
                       "x2": {"outcome": "Report to APHA", "tone": "bad"},
                       "ok": {"outcome": "Proceed with PPE", "tone": "good"}})

# u05-16 Cytology and histopathology
B.mk("u05-16", "vet-cyto-histo", "blocks", "Cytology against histopathology",
     "Many sarcomas exfoliate poorly, so cytology may be non-diagnostic.",
     "Cytology: individual cells from FNA, impression smears or fluids; Diff-Quik or Romanowsky stains; quick, cheap, minimally invasive; inflammation, hyperplasia, neoplasia, organisms. Histopathology: biopsy tissue in formalin, H&E; architecture, invasion, grade, margins; immunohistochemistry; more definitive, slower, more invasive.",
     ["Cytology: cells, fast.", "Histopathology: architecture, definitive."],
     terms=["Cytology", "fine-needle aspiration", "Histopathology", "haematoxylin and eosin", "margins", "Immunohistochemistry"],
     cols=2, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Cytology", "col": 0, "row": 0, "colour": "a1"}, {"label": "Histopathology", "col": 1, "row": 0, "colour": "a5"},
             {"label": "FNA, impression smear", "col": 0, "row": 1, "colour": "a1"}, {"label": "Biopsy in formalin; H&E", "col": 1, "row": 1, "colour": "a5"},
             {"label": "Cells only; fast, cheap", "col": 0, "row": 2, "colour": "a1"}, {"label": "Architecture, grade, margins", "col": 1, "row": 2, "colour": "a5"},
             {"label": "May be non-diagnostic", "col": 0, "row": 3, "colour": "muted"}, {"label": "Definitive; slower, invasive", "col": 1, "row": 3, "colour": "muted"}])

row("u05-16", "vet-biopsy-types", "Biopsy techniques",
    "Always send a good clinical history to the pathologist.",
    "Four techniques: incisional (part of the lesion); excisional (all of it); punch; core (Tru-Cut).",
    ["Incisional.", "Excisional.", "Punch.", "Core."],
    ["incisional", "excisional", "punch", "Tru-Cut"],
    [("Incisional", "part", "a1"), ("Excisional", "whole lesion", "a4"), ("Punch", "skin", "a3"), ("Core (Tru-Cut)", None, "a5")], rowH=90)

# u05-17 Haematology
B.mk("u05-17", "vet-anaemia-tree", "decision-tree", "Regenerative or not?",
     "Horses do not release reticulocytes into the blood, so this test fails in them.",
     "Is the PCV or haemoglobin low? If no, not anaemic. Are reticulocytes increased? If yes, regenerative: blood loss or haemolysis (e.g. IMHA). If no, non-regenerative: CKD (low erythropoietin) or marrow disease.",
     ["Low PCV.", "Reticulocytes up: regenerative.", "Not up: non-regenerative."],
     terms=["Anaemia", "regenerative", "reticulocytes", "haemolysis", "non-regenerative", "Immune-mediated haemolytic anaemia"],
     start="a", nodes={"a": {"q": "PCV low?", "yes": "b", "no": "x"},
                       "x": {"outcome": "Not anaemic", "tone": "neutral"},
                       "b": {"q": "Reticulocytes increased?", "yes": "r", "no": "nr"},
                       "r": {"outcome": "Regenerative: blood loss, haemolysis (IMHA)", "tone": "good"},
                       "nr": {"outcome": "Non-regenerative: CKD, marrow", "tone": "bad"}})

table("u05-17", "vet-leukogram", "Reading the white cells",
      "Cattle normally have more lymphocytes than neutrophils.",
      "Five patterns. Neutrophilia: inflammation, infection, stress. Stress leukogram: neutrophilia, lymphopenia, eosinopenia, sometimes monocytosis. Left shift: band neutrophils, strong demand. Eosinophilia: parasites, allergy. Lymphocytosis: excitement in cats; persistent may be leukaemia.",
      ["Neutrophilia.", "Stress leukogram.", "Left shift.", "Eosinophilia.", "Lymphocytosis."],
      ["Neutrophilia", "stress leukogram", "left shift", "Eosinophilia", "Lymphocytosis"],
      [("Neutrophilia", "Inflammation, infection, stress"), ("Stress leukogram", "↑ neutrophils, ↓ lymphs, ↓ eos"), ("Left shift", "Band neutrophils: high demand"),
       ("Eosinophilia", "Parasites, allergy"), ("Lymphocytosis", "Excited cat; persistent: leukaemia")])

table("u05-17", "vet-cbc-pitfalls", "Species pitfalls in the CBC",
      "Reference intervals differ between species and laboratories.",
      "Four. Cat platelets clump: falsely low count, check a smear. Greyhounds have higher PCVs. Horses show no reticulocytes in peripheral blood. Cattle are lymphocyte-dominant.",
      ["Cat: clumping.", "Greyhound: high PCV.", "Horse: no reticulocytes.", "Cattle: lymphocytes."],
      ["clump", "Greyhounds", "Reticulocyte responses in horses", "Reference intervals"],
      [("Cat", "Platelets clump: check smear"), ("Greyhound", "Higher PCV"), ("Horse", "No reticulocytes in blood"), ("Cattle", "More lymphocytes than neutrophils")])

# u05-18 Biochemistry
table("u05-18", "vet-liver-kidney-markers", "Kidney and liver markers",
      "SDMA detects reduced kidney function earlier than creatinine.",
      "Five markers. Urea, creatinine: rise as GFR falls (azotaemia). SDMA: earlier. ALT: hepatocellular damage (dogs, cats). ALP, GGT: cholestasis; ALP also rises with corticosteroids in dogs. Bilirubin, bile acids: liver function.",
      ["Urea, creatinine.", "SDMA.", "ALT.", "ALP, GGT.", "Bile acids."],
      ["Urea", "creatinine", "SDMA", "ALT", "cholestasis", "bile acids"],
      [("Urea, creatinine", "GFR ↓: azotaemia"), ("SDMA", "Earlier kidney marker"), ("ALT", "Hepatocyte damage"), ("ALP, GGT", "Cholestasis; ALP + steroids"), ("Bilirubin, bile acids", "Liver function")])

table("u05-18", "vet-electrolyte-causes", "Glucose and electrolyte abnormalities",
      "Fructosamine reflects average glucose over 2–3 weeks.",
      "Six. Hyperglycaemia: diabetes; stress in cats. Hypoglycaemia: insulin overdose, insulinoma, sepsis, toy breed puppies. Hyperkalaemia: urethral obstruction, Addison's, AKI. Hypokalaemia: CKD cats, vomiting. Hypoalbuminaemia: PLE, PLN, liver failure. Hypocalcaemia: milk fever.",
      ["Hyperglycaemia.", "Hypoglycaemia.", "Hyperkalaemia.", "Hypokalaemia.", "Hypoalbuminaemia.", "Hypocalcaemia."],
      ["Hyperglycaemia", "fructosamine", "Hypoglycaemia", "Hyperkalaemia", "Hypokalaemia", "Hypocalcaemia"],
      [("Hyperglycaemia", "Diabetes; stressed cat"), ("Hypoglycaemia", "Insulin, insulinoma, sepsis"), ("Hyperkalaemia", "Blocked cat, Addison's, AKI"),
       ("Hypokalaemia", "CKD cat, vomiting"), ("Hypoalbuminaemia", "PLE, PLN, liver failure"), ("Hypocalcaemia", "Milk fever")])

row("u05-18", "vet-preanalytical", "Pre-analytical errors",
    "Interpret single results with history, examination and trends.",
    "Four things that alter results before analysis: haemolysis; lipaemia; delayed separation; fasting status (glucose, lipids).",
    ["Haemolysis.", "Lipaemia.", "Delayed separation.", "Fasting."],
    ["Haemolysis", "lipaemia", "delayed separation", "Fasting"],
    [("Haemolysis", None, "a2"), ("Lipaemia", None, "a3"), ("Delayed separation", None, "a5"), ("Fasting status", "glucose, lipids", "a1")], rowH=90)

B.save()
