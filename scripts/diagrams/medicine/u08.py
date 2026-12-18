"""Medicine school 8, infection, haematology and oncology."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u08")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u08-01 Microbiology
B.mk("u08-01", "med-bacteria-id", "blocks", "Identifying bacteria by Gram stain and shape",
     "Gram-positive cocci in clusters on a blood culture means staphylococci until proven otherwise.",
     "A grid. Gram-positive (purple, thick wall): cocci in clusters, Staphylococcus aureus; cocci in chains or pairs, Streptococcus pneumoniae. Gram-negative (pink, thin wall and outer membrane): bacilli such as Escherichia coli and Pseudomonas aeruginosa. Neither: atypical organisms such as Mycoplasma and Legionella, missed by routine culture.",
     ["Gram-positive: staphylococci in clusters, streptococci in chains.", "Gram-negative: E. coli, Pseudomonas.", "Atypicals don't Gram-stain."],
     terms=["Gram-positive", "Gram-negative", "cocci", "bacilli", "clusters", "Escherichia coli", "Atypical organisms", "Legionella"],
     cols=3, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Gram-positive", "note": "purple; thick wall", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Gram-negative", "note": "pink; outer membrane", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Atypical", "note": "don't Gram-stain well", "col": 2, "row": 0, "colour": "muted"},
             {"label": "Cocci: clusters = Staph, chains = Strep", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Bacilli: E. coli, Pseudomonas", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Mycoplasma, Legionella", "col": 2, "row": 1, "colour": "muted"}])

B.mk("u08-01", "med-mic", "graph", "Minimum inhibitory concentration",
     "Illustrative. The MIC is read against a breakpoint: below it the organism is reported susceptible.",
     "A graph of bacterial growth against antibiotic concentration on a doubling scale. Growth stays high at low concentrations, then drops to zero. The MIC is marked as the lowest concentration with no visible growth, at 4 mg/L. A dashed line marks a breakpoint at 8 mg/L.",
     ["Growth falls as concentration rises.", "MIC: lowest concentration with no visible growth.", "Compared with a breakpoint."],
     terms=["minimum inhibitory concentration", "lowest concentration", "breakpoints"],
     labelHalo=True, range={"x": [0, 6], "y": [0, 110]}, ticks=[[1, 2, 3, 4, 5], [25, 50, 75, 100]], grid=[1, 25], height=[280, 260], xLabelBelow=True,
     axisLabels=["concentration step (0.5, 1, 2, 4, 8 … mg/L)", "visible growth (%)"],
     curves=[{"expr": "100/(1+exp(6*(x-2.4)))", "domain": [0, 6], "colour": "a1", "width": 3}],
     points=[{"x": 3, "y": 3, "label": "MIC = 4 mg/L", "dy": -14, "colour": "a4"}],
     marks=[{"x": 4, "to": 100, "label": "breakpoint 8 mg/L"}],
     checks=[{"type": "value", "expr": "100/(1+exp(6*(x-2.4)))", "x": 3, "between": [0, 5], "name": "near zero at MIC"}])

B.mk("u08-01", "med-micro-tests", "blocks", "Which microbiology test?",
     "Culture is slow but gives sensitivities; PCR and serology are fast but don't.",
     "Four boxes. Blood cultures: before antibiotics where possible, but never delay antibiotics in sepsis. Source samples: urine, sputum, wound swabs, CSF, joint fluid. PCR: pathogen DNA or RNA, fast. Serology: antibodies or antigens, such as HIV and hepatitis.",
     ["Blood cultures.", "Source samples.", "PCR.", "Serology."],
     terms=["blood cultures", "cerebrospinal fluid", "PCR", "Serology", "Contaminants"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Blood cultures", "note": "before antibiotics, but never delay them", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Source samples", "note": "urine, sputum, swabs, CSF, joint", "col": 1, "row": 0, "colour": "a1"},
             {"label": "PCR", "note": "DNA/RNA, rapid", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Serology", "note": "antibodies or antigens", "col": 3, "row": 0, "colour": "a5"}])

# u08-02 Antimicrobials
B.mk("u08-02", "med-ssf", "blocks", "Start Smart then Focus: the 48–72 hour decision",
     "Every antibiotic prescription needs an indication and a review date.",
     "Start smart: prompt treatment in serious infection, cultures first, document the plan. Then at 48–72 hours, one of five decisions: stop; switch IV to oral; change to a narrower agent; continue; outpatient parenteral therapy.",
     ["Start smart: treat, culture, document.", "At 48–72 hours: stop, switch, change, continue or OPAT."],
     terms=["Start Smart then Focus", "48–72 hours", "stop", "IV to oral"],
     cols=5, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Start smart: treat promptly, culture, document", "col": 0, "row": 0, "cs": 5, "colour": "a1"},
             {"label": "Stop", "col": 0, "row": 1, "colour": "good"}, {"label": "IV → oral", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Narrow", "col": 2, "row": 1, "colour": "a3"}, {"label": "Continue", "col": 3, "row": 1, "colour": "muted"},
             {"label": "OPAT", "col": 4, "row": 1, "colour": "a5"}])

B.mk("u08-02", "med-abx-choice", "radial", "Choosing an antibiotic",
     "Local guidelines encode local resistance, so they beat memory.",
     "The choice in the centre with six arms: likely organism; site of infection; severity; allergy history; kidney and liver function; pregnancy and interactions.",
     ["Organism, site, severity.", "Allergy.", "Kidney and liver function.", "Pregnancy, interactions."],
     terms=["local guidelines", "likely organism", "severity", "allergies", "narrow-spectrum"],
     count=7, centre={"label": "Narrowest effective", "note": "per local guideline"},
     arms=spread([{"label": "Likely organism"}, {"label": "Site"}, {"label": "Severity"}, {"label": "Allergy"},
                  {"label": "Renal, liver"}, {"label": "Pregnancy, interactions"}]))

B.mk("u08-02", "med-penicillin-label", "blocks", "Is it really a penicillin allergy?",
     "About 10% carry the label; most are not allergic, and the label costs them better treatment.",
     "Two columns. True allergy: rash, angioedema, anaphylaxis. Intolerance, not allergy: nausea and other side effects. Below: take a careful history and use delabelling pathways.",
     ["Allergy: rash, angioedema, anaphylaxis.", "Intolerance: nausea.", "Delabel where appropriate."],
     terms=["penicillin allergy", "angioedema", "anaphylaxis", "intolerance", "delabelling"],
     cols=2, rows=2, cover=True, rowH=100,
     blocks=[{"label": "Allergy", "note": "rash, angioedema, anaphylaxis", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Intolerance", "note": "nausea, diarrhoea", "col": 1, "row": 0, "colour": "a3"},
             {"label": "≈10% labelled, most not allergic: history and delabelling", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

# u08-03 Sepsis
B.mk("u08-03", "med-sepsis-defs", "blocks", "Sepsis-3 definitions",
     "Sepsis is defined by organ dysfunction, not by the organism or a temperature.",
     "Two stacked boxes. Sepsis: life-threatening organ dysfunction from a dysregulated host response to infection. Septic shock: sepsis needing vasopressors to keep mean arterial pressure 65 mmHg or more, with lactate above 2 mmol/L despite fluids.",
     ["Sepsis: organ dysfunction from infection.", "Septic shock: vasopressors and lactate over 2."],
     terms=["Sepsis-3", "dysregulated host response", "Septic shock", "vasopressors", "65 mmHg"],
     cols=1, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Sepsis", "note": "life-threatening organ dysfunction from a dysregulated response to infection", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Septic shock", "note": "vasopressors for MAP ≥65 and lactate >2 despite fluids", "col": 0, "row": 1, "colour": "bad"}])

B.mk("u08-03", "med-sepsis-hour", "process", "The first hour in high-risk sepsis",
     "Antibiotics within one hour; do not wait for results.",
     "A chain: senior review and early critical care escalation; blood cultures, lactate, full blood count, renal function, clotting; broad-spectrum antibiotics within one hour; IV fluids if hypotensive or lactate raised, oxygen, urine output; control the source.",
     ["Senior review.", "Cultures and lactate.", "Antibiotics within one hour.", "Fluids and oxygen.", "Source control."],
     terms=["Senior review", "blood cultures", "lactate", "broad-spectrum antibiotics within one hour", "IV fluid", "source"],
     kind="chain",
     steps=[{"label": "Senior review"}, {"label": "Cultures, lactate", "note": "FBC, U&E, clotting"}, {"label": "Antibiotics", "note": "≤1 hour"},
            {"label": "Fluids, oxygen", "note": "urine output"}, {"label": "Source control"}])

# u08-04 Returning traveller
B.mk("u08-04", "med-travel-history", "radial", "The travel history",
     "Match symptom onset to incubation periods to rule causes in or out.",
     "The traveller in the centre with four arms: where (countries, rural or urban, dates); when (onset against incubation periods); what exposure (bites, fresh water, animals, sex, food, healthcare); prevention (vaccines, malaria prophylaxis).",
     ["Where.", "When.", "What exposure.", "Prevention taken."],
     terms=["Where", "When", "What exposure", "Prevention", "incubation periods", "malaria prophylaxis"],
     count=5, inward=False, centre={"label": "Fever after travel"},
     arms=spread([{"label": "Where", "note": "regions, rural/urban"}, {"label": "When", "note": "vs incubation"},
                  {"label": "Exposures", "note": "bites, water, sex, food"}, {"label": "Prevention", "note": "vaccines, prophylaxis"}], 45))

B.mk("u08-04", "med-travel-fever", "decision-tree", "Fever after travel: what to exclude first",
     "Simplified. Malaria comes first because falciparum can become severe within hours.",
     "A decision tree. In an area with viral haemorrhagic fever within 21 days? If yes, isolate and contact infectious diseases and public health before routine samples. If not: malaria-endemic area in the past year? If yes, urgent thick and thin films or rapid tests, same day. If not, consider dengue, enteric fever and common infections.",
     ["VHF risk: isolate first.", "Malaria area: urgent films.", "Otherwise: dengue, enteric fever, common infections."],
     terms=["Viral haemorrhagic fevers", "21 days", "malaria until proven otherwise", "thick and thin films", "Dengue", "Enteric fever"],
     start="a",
     nodes={"a": {"q": "No viral haemorrhagic fever risk in 21 days?", "yes": "b", "no": "o1"},
            "b": {"q": "Malaria-endemic area in the past year?", "yes": "o2", "no": "o3"},
            "o1": {"outcome": "Isolate; call ID and public health first", "tone": "warn"},
            "o2": {"outcome": "Urgent thick and thin films, same day", "tone": "warn"},
            "o3": {"outcome": "Dengue, enteric fever, common infections", "tone": "neutral"}})

# u08-05 HIV
B.mk("u08-05", "med-hiv-course", "graph", "The natural history of untreated HIV",
     "Illustrative. CD4 falls silently for years; below 200 cells/mm³ opportunistic infections appear.",
     "A graph over years. CD4 count drops sharply during primary infection, partly recovers, then declines slowly over years of chronic infection to below 200, where advanced HIV and opportunistic infection begin. A dashed line marks 200.",
     ["Primary infection: brief dip.", "Years of slow decline.", "Below 200: advanced HIV."],
     terms=["Primary HIV infection", "Chronic infection", "CD4 count below 200", "opportunistic infections"],
     labelHalo=True, range={"x": [0, 12], "y": [0, 1100]}, ticks=[[2, 4, 6, 8, 10, 12], [200, 500, 800, 1000]], grid=[2, 200], height=[290, 270], xLabelBelow=True,
     axisLabels=["years after infection", "CD4 count (cells/mm³)"],
     curves=[{"expr": "1000-80*x-450*exp(-((x-0.3)^2)*30)", "domain": [0, 11], "colour": "a1", "width": 3, "label": "CD4", "labelAt": [3, 860]}],
     marks=[{"y": 200, "to": 12, "label": "200: advanced HIV"}],
     points=[{"x": 0.3, "y": 526, "label": "primary infection", "anchor": "start", "dx": 8, "colour": "a4"}],
     checks=[{"type": "value", "expr": "1000-80*x-450*exp(-((x-0.3)^2)*30)", "x": 10, "between": [190, 210], "name": "CD4 at 10 years"}])

B.mk("u08-05", "med-hiv-prevention", "blocks", "Treatment as prevention",
     "U=U: an undetectable viral load means HIV is not transmitted sexually.",
     "Three boxes. ART for everyone with HIV, whatever the CD4, giving near-normal life expectancy and U=U. PrEP for HIV-negative people at higher risk. PEP after a significant exposure, ideally within 24 hours and no later than 72.",
     ["ART for all: U=U.", "PrEP before exposure.", "PEP within 72 hours."],
     terms=["Antiretroviral therapy (ART)", "Undetectable = Untransmittable", "PrEP", "PEP", "72 hours"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "ART for all", "note": "any CD4; undetectable = untransmittable", "col": 0, "row": 0, "colour": "good"},
             {"label": "PrEP", "note": "before exposure, if higher risk", "col": 1, "row": 0, "colour": "a1"},
             {"label": "PEP", "note": "ideally ≤24 h, no later than 72 h", "col": 2, "row": 0, "colour": "a4"}])

# u08-06 HCAI
B.mk("u08-06", "med-precaution-levels", "blocks", "Transmission-based precautions",
     "Standard precautions apply to everyone; these are added on top.",
     "Three columns. Contact: C. difficile, MRSA. Droplet: influenza. Airborne: tuberculosis, measles, needing a respirator mask. All sit above standard precautions: hand hygiene, PPE, sharps, waste, clean equipment.",
     ["Contact: C. difficile, MRSA.", "Droplet: influenza.", "Airborne: TB, measles."],
     terms=["Standard precautions", "Transmission-based precautions", "contact", "droplet", "airborne", "measles"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Contact", "note": "C. difficile, MRSA", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Droplet", "note": "influenza", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Airborne", "note": "TB, measles: respirator", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Standard precautions for everyone: hand hygiene, PPE, sharps, clean kit", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.mk("u08-06", "med-device-bundle", "process", "A device care bundle",
     "Every day a line or catheter stays in adds infection risk.",
     "A cycle: insert only when needed; aseptic technique; review daily; remove as soon as possible.",
     ["Insert only if needed.", "Aseptic technique.", "Review daily.", "Remove early."],
     terms=["Device care bundles", "aseptic technique", "review daily", "remove as soon as possible"],
     kind="cycle",
     steps=[{"label": "Needed?", "note": "insert only if so"}, {"label": "Aseptic insertion"}, {"label": "Daily review"}, {"label": "Remove ASAP"}])

# u08-07 Vaccines
B.mk("u08-07", "med-vaccine-contra", "blocks", "Vaccine contraindications: few and specific",
     "Many 'reasons to delay' are myths, and each missed dose leaves a child unprotected.",
     "Two columns. True contraindications: anaphylaxis to a previous dose or component; live vaccines in significant immunosuppression or pregnancy. Not contraindications: minor illness without fever; egg allergy for most UK flu vaccines.",
     ["Anaphylaxis to previous dose.", "Live vaccines in immunosuppression or pregnancy.", "Not: minor illness, most egg allergy."],
     terms=["True contraindications", "anaphylaxis", "immunosuppression", "Minor illness", "Egg allergy"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Contraindicated", "col": 0, "row": 0, "colour": "bad"}, {"label": "Not a reason to delay", "col": 1, "row": 0, "colour": "good"},
             {"label": "Anaphylaxis to dose or component; live vaccine in immunosuppression, pregnancy", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Minor illness without fever; egg allergy (most flu vaccines)", "col": 1, "row": 1, "colour": "good"}])

B.mk("u08-07", "med-vaccine-talk", "process", "A vaccination conversation",
     "A presumptive opener increases uptake; listening keeps trust.",
     "A chain: presumptive opener; listen to and acknowledge concerns; clear, accurate information; vaccinate; record vaccine, batch and site; report suspected reactions on the Yellow Card scheme.",
     ["Presumptive opener.", "Listen and acknowledge.", "Inform.", "Record batch and site.", "Yellow Card."],
     terms=["presumptive approach", "Listen to concerns", "batch and site", "Yellow Card"],
     kind="chain",
     steps=[{"label": "\"Due today\"", "note": "presumptive"}, {"label": "Listen, acknowledge"}, {"label": "Clear information"},
            {"label": "Record", "note": "vaccine, batch, site"}, {"label": "Yellow Card", "note": "if reaction"}])

# u08-08 Anaemia
B.mk("u08-08", "med-b12-folate", "blocks", "B12 or folate deficiency?",
     "Never give folic acid alone if B12 deficiency is possible: it can worsen cord damage.",
     "Two columns. B12: pernicious anaemia, vegan diet, gastric or ileal surgery, metformin; can cause peripheral neuropathy and subacute combined degeneration of the cord; urgent if neurological. Folate: poor diet, alcohol, pregnancy, malabsorption, some medicines.",
     ["B12: pernicious anaemia, vegans, surgery, metformin; neurological damage.", "Folate: diet, alcohol, pregnancy.", "No folic acid alone if B12 possible."],
     terms=["B12 deficiency", "pernicious anaemia", "metformin", "subacute combined degeneration", "Folate deficiency", "folic acid alone"],
     cols=2, rows=3, cover=True, rowH=76, narrowGrid=True, narrowRowH=96,
     blocks=[{"label": "B12", "col": 0, "row": 0, "colour": "a1"}, {"label": "Folate", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Pernicious anaemia, vegan, gut surgery, metformin", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Diet, alcohol, pregnancy, malabsorption", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Neuropathy, cord degeneration", "col": 0, "row": 2, "colour": "bad"},
             {"label": "Never treat with folate alone if B12 possible", "col": 1, "row": 2, "colour": "bad"}])

B.mk("u08-08", "med-iron-causes", "radial", "Why someone becomes iron deficient",
     "Low ferritin confirms iron deficiency; in an adult, look for gastrointestinal blood loss.",
     "Iron deficiency in the centre with four arrows in: blood loss (menstrual, gastrointestinal); poor intake; malabsorption such as coeliac disease; increased demand such as pregnancy.",
     ["Blood loss.", "Poor intake.", "Malabsorption.", "Increased demand."],
     terms=["ferritin", "blood loss", "poor intake", "malabsorption", "coeliac disease", "pregnancy"],
     count=5, centre={"label": "Iron deficiency", "note": "low ferritin"},
     arms=spread([{"label": "Blood loss", "note": "menstrual, GI"}, {"label": "Poor intake"}, {"label": "Malabsorption", "note": "coeliac"},
                  {"label": "Demand", "note": "pregnancy"}], 45))

# u08-09 Haemoglobinopathies
B.mk("u08-09", "med-sickling", "process", "How sickle cell disease causes harm",
     "Two mechanisms: blocked vessels give pain and organ damage; early breakdown gives anaemia.",
     "A chain: β-globin variant makes haemoglobin S; deoxygenated HbS polymerises; red cells become rigid and sickled; vaso-occlusion and haemolysis.",
     ["HbS from a β-globin variant.", "Polymerises when deoxygenated.", "Rigid sickled cells.", "Vaso-occlusion and haemolysis."],
     terms=["autosomal recessive", "haemoglobin S", "deoxygenated", "vaso-occlusion", "haemolysis"],
     kind="chain",
     steps=[{"label": "β-globin variant", "note": "HbS"}, {"label": "Low oxygen", "note": "HbS polymerises"}, {"label": "Rigid sickle cells"},
            {"label": "Vaso-occlusion", "note": "pain, organ damage"}, {"label": "Haemolysis", "note": "anaemia"}])

B.mk("u08-09", "med-sickle-crises", "radial", "Acute complications of sickle cell disease",
     "Analgesia within 30 minutes for a painful crisis; acute chest syndrome kills.",
     "Sickle cell disease in the centre with five arms: painful crisis; acute chest syndrome; stroke; splenic sequestration and aplastic crisis; infection from functional asplenia.",
     ["Painful crisis: analgesia within 30 minutes.", "Acute chest syndrome.", "Stroke.", "Sequestration, aplastic crisis.", "Infection."],
     terms=["Painful crisis", "within 30 minutes", "Acute chest syndrome", "Stroke", "Splenic sequestration", "aplastic crisis", "functional asplenia"],
     count=6, inward=False, centre={"label": "Sickle cell disease", "note": "acute problems"},
     arms=spread([{"label": "Painful crisis", "note": "analgesia ≤30 min"}, {"label": "Acute chest syndrome", "note": "hypoxia, infiltrates"},
                  {"label": "Stroke", "note": "children"}, {"label": "Sequestration, aplastic", "note": "Hb falls fast"},
                  {"label": "Infection", "note": "functional asplenia"}]))

B.mk("u08-09", "med-thal-vs-iron", "blocks", "Thalassaemia trait or iron deficiency?",
     "Both are microcytic; ferritin tells them apart, and iron won't help a trait.",
     "Two columns. Thalassaemia trait: mild microcytic anaemia, normal ferritin, Mediterranean, South Asian, Middle Eastern or South-East Asian heritage. Iron deficiency: microcytic anaemia, low ferritin.",
     ["Trait: microcytic, normal ferritin.", "Iron deficiency: microcytic, low ferritin."],
     terms=["Trait", "microcytic anaemia with normal ferritin", "iron deficiency"],
     cols=2, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Thalassaemia trait", "note": "microcytic, ferritin normal", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Iron deficiency", "note": "microcytic, ferritin low", "col": 1, "row": 0, "colour": "a4"}])

# u08-10 Haemostasis
B.mk("u08-10", "med-clotting-tests", "blocks", "Reading a clotting screen",
     "PT tracks warfarin and the liver; APTT tracks heparin and haemophilia.",
     "A grid. PT (extrinsic): prolonged with warfarin, liver disease, vitamin K deficiency. APTT (intrinsic): prolonged in haemophilia A and B and with heparin. Platelets: low in ITP, marrow failure, DIC. Fibrinogen low and D-dimer high: DIC.",
     ["PT: warfarin, liver, vitamin K.", "APTT: haemophilia, heparin.", "Platelets low: ITP, marrow failure, DIC.", "Low fibrinogen, high D-dimer: DIC."],
     terms=["Prothrombin time (PT)", "warfarin", "Activated partial thromboplastin time (APTT)", "haemophilia A and B", "heparin", "D-dimer"],
     cols=2, rows=4, cover=True, rowH=64, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "PT ↑", "col": 0, "row": 0, "colour": "a1"}, {"label": "warfarin, liver disease, vitamin K lack", "col": 1, "row": 0, "colour": "a1"},
             {"label": "APTT ↑", "col": 0, "row": 1, "colour": "a3"}, {"label": "haemophilia A/B, heparin", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Platelets ↓", "col": 0, "row": 2, "colour": "a4"}, {"label": "ITP, marrow failure, DIC", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Fibrinogen ↓, D-dimer ↑", "col": 0, "row": 3, "colour": "bad"}, {"label": "DIC", "col": 1, "row": 3, "colour": "bad"}])

B.mk("u08-10", "med-bleeding-pattern", "blocks", "Platelet bleeding or factor bleeding?",
     "The pattern of bleeding points to the part of haemostasis that has failed.",
     "Two columns. Primary haemostasis (platelets and von Willebrand factor): mucosal bleeding, easy bruising, petechiae; von Willebrand disease, ITP. Secondary haemostasis (clotting factors): deep bleeding into joints and muscles; haemophilia A (factor VIII) and B (factor IX).",
     ["Platelet problems: mucosal, petechiae.", "Factor problems: joints and muscles."],
     terms=["Primary haemostasis", "von Willebrand factor", "Secondary haemostasis", "petechiae", "Haemophilia A", "joint bleeds"],
     cols=2, rows=2, cover=True, rowH=100, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Primary: platelet plug", "note": "mucosal bleeding, bruising, petechiae", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Secondary: fibrin clot", "note": "joint and muscle bleeds", "col": 1, "row": 0, "colour": "a4"},
             {"label": "von Willebrand disease, ITP", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Haemophilia A (VIII), B (IX)", "col": 1, "row": 1, "colour": "a4"}])

# u08-11 Anticoagulation
B.mk("u08-11", "med-doac-warfarin", "blocks", "DOAC or warfarin?",
     "Mechanical valves need warfarin; DOACs are unsuitable.",
     "Two columns. DOACs (apixaban, rivaroxaban, edoxaban, dabigatran): first line for most AF and VTE; dose by indication and kidney function; no INR. Warfarin: vitamin K antagonist; INR target usually 2.5 (2–3); many interactions; required for mechanical heart valves.",
     ["DOACs: first line, kidney-adjusted.", "Warfarin: INR 2–3, interactions; mechanical valves."],
     terms=["Direct oral anticoagulants (DOACs)", "apixaban", "kidney function", "Warfarin", "INR", "Mechanical heart valves"],
     cols=2, rows=3, cover=True, rowH=76, narrowGrid=True, narrowRowH=96,
     blocks=[{"label": "DOAC", "col": 0, "row": 0, "colour": "a1"}, {"label": "Warfarin", "col": 1, "row": 0, "colour": "a4"},
             {"label": "First line for most AF and VTE", "col": 0, "row": 1, "colour": "a1"}, {"label": "Mechanical valves", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Dose by kidney function", "col": 0, "row": 2, "colour": "a1"}, {"label": "INR 2–3; many interactions", "col": 1, "row": 2, "colour": "a4"}])

B.mk("u08-11", "med-inr-range", "blocks", "Reading an INR on warfarin (target 2.5)",
     "Below range risks clotting; above range risks bleeding.",
     "Three bands: below 2, under-anticoagulated, clot risk; 2 to 3, in range; above 3, over-anticoagulated, bleeding risk.",
     ["Under 2: clot risk.", "2–3: target.", "Over 3: bleeding risk."],
     terms=["INR", "target of 2.5", "range 2–3"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "<2", "note": "clot risk", "col": 0, "row": 0, "colour": "a1"},
             {"label": "2–3", "note": "in range (target 2.5)", "col": 1, "row": 0, "colour": "good"},
             {"label": ">3", "note": "bleeding risk", "col": 2, "row": 0, "colour": "bad"}])

B.mk("u08-11", "med-anticoag-bleed", "process", "Major bleeding on an anticoagulant",
     "Anticoagulated head injury needs prompt CT, even if the patient looks well.",
     "A chain: stop the anticoagulant; resuscitate; urgent senior and haematology advice; give the specific reversal agent for warfarin or the DOAC class.",
     ["Stop it.", "Resuscitate.", "Senior and haematology help.", "Specific reversal."],
     terms=["Major bleeding", "stop the anticoagulant", "resuscitate", "reversal agents", "Head injury"],
     kind="chain",
     steps=[{"label": "Stop anticoagulant"}, {"label": "Resuscitate"}, {"label": "Senior, haematology"}, {"label": "Reverse", "note": "agent per drug"}],
     end="Head injury: prompt CT even if well")

# u08-12 Transfusion
B.mk("u08-12", "med-transfusion-threshold", "blocks", "Restrictive transfusion (NICE NG24)",
     "In stable patients give one unit, then reassess.",
     "Three boxes: most patients without major bleeding, transfuse at haemoglobin 70 g/L, aiming for 70–90; acute coronary syndrome, threshold 80; stable patients, one unit at a time and reassess.",
     ["Threshold 70 g/L for most.", "80 g/L in acute coronary syndrome.", "One unit, then reassess."],
     terms=["restrictive threshold", "70 g/L", "acute coronary syndrome", "one unit"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Hb 70 g/L", "note": "most patients; aim 70–90", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Hb 80 g/L", "note": "acute coronary syndrome", "col": 1, "row": 0, "colour": "a4"},
             {"label": "One unit", "note": "then reassess", "col": 2, "row": 0, "colour": "good"}])

B.mk("u08-12", "med-transfusion-reactions", "blocks", "Recognising transfusion reactions",
     "Stop the transfusion first for any serious reaction; ABO incompatibility usually comes from identification errors.",
     "Five boxes. Acute haemolytic (ABO): fever, loin pain, hypotension, dark urine, early. Anaphylaxis. TACO: breathlessness and hypertension, older or heart failure. TRALI: acute hypoxia within six hours. Febrile non-haemolytic: common, usually mild.",
     ["Haemolytic: loin pain, dark urine.", "Anaphylaxis.", "TACO: breathless, hypertensive.", "TRALI: hypoxia within 6 h.", "Febrile: usually mild."],
     terms=["Acute haemolytic reaction", "Anaphylaxis", "TACO", "TRALI", "Febrile non-haemolytic"],
     cols=5, rows=1, cover=True, rowH=150,
     blocks=[{"label": "ABO haemolytic", "note": "fever, loin pain, dark urine", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Anaphylaxis", "note": "follow algorithm", "col": 1, "row": 0, "colour": "bad"},
             {"label": "TACO", "note": "breathless, BP up", "col": 2, "row": 0, "colour": "a4"},
             {"label": "TRALI", "note": "hypoxia ≤6 h", "col": 3, "row": 0, "colour": "a4"},
             {"label": "Febrile", "note": "common, mild", "col": 4, "row": 0, "colour": "muted"}])

# u08-13 Leukaemia
B.mk("u08-13", "med-leukaemia-grid", "blocks", "The four main leukaemias",
     "Acute or chronic, lymphoid or myeloid: two questions classify them.",
     "A two-by-two grid. Acute lymphoid: ALL, commonest childhood cancer, peak 2–5. Acute myeloid: AML, older adults, Auer rods. Chronic myeloid: CML, Philadelphia chromosome, tyrosine kinase inhibitors. Chronic lymphoid: CLL, commonest in Western adults, often incidental.",
     ["ALL: children.", "AML: older adults, Auer rods.", "CML: Philadelphia chromosome.", "CLL: incidental lymphocytosis."],
     terms=["Acute lymphoblastic leukaemia (ALL)", "Acute myeloid leukaemia (AML)", "Auer rods", "Philadelphia chromosome", "Chronic lymphocytic leukaemia (CLL)"],
     cols=3, rows=3, cover=True, rowH=80, narrowGrid=True, narrowRowH=96,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"}, {"label": "Lymphoid", "col": 1, "row": 0, "colour": "muted"}, {"label": "Myeloid", "col": 2, "row": 0, "colour": "muted"},
             {"label": "Acute", "col": 0, "row": 1, "colour": "muted"},
             {"label": "ALL", "note": "children, peak 2–5", "col": 1, "row": 1, "colour": "a4"},
             {"label": "AML", "note": "older adults; Auer rods", "col": 2, "row": 1, "colour": "a4"},
             {"label": "Chronic", "col": 0, "row": 2, "colour": "muted"},
             {"label": "CLL", "note": "often incidental", "col": 1, "row": 2, "colour": "a1"},
             {"label": "CML", "note": "Philadelphia t(9;22); TKIs", "col": 2, "row": 2, "colour": "a1"}])

B.mk("u08-13", "med-marrow-failure", "radial", "When blasts crowd out the marrow",
     "Each failing cell line gives its own symptoms.",
     "Blasts filling the marrow in the centre with three outward arms: anaemia (fatigue, pallor, breathlessness); neutropenia (infections); thrombocytopenia (bruising, petechiae, bleeding).",
     ["Anaemia.", "Neutropenia.", "Thrombocytopenia."],
     terms=["anaemia", "neutropenia", "thrombocytopenia", "blast cells"],
     count=4, inward=False, centre={"label": "Marrow full of blasts"},
     arms=spread([{"label": "Anaemia", "note": "fatigue, pallor"}, {"label": "Neutropenia", "note": "infections"},
                  {"label": "Thrombocytopenia", "note": "bruising, petechiae"}]))

# u08-14 Lymphoma
B.mk("u08-14", "med-lymphoma-types", "blocks", "Types of lymphoma",
     "Aggressive lymphomas grow fast but are often curable; indolent ones grow slowly and may be watched.",
     "Hodgkin lymphoma: Reed–Sternberg cells, young adults and older age, EBV link, orderly spread, highly curable. Non-Hodgkin lymphoma, mostly B-cell: diffuse large B-cell, commonest aggressive, often curable; follicular, commonest indolent, sometimes watch and wait.",
     ["Hodgkin: Reed–Sternberg cells, curable.", "DLBCL: aggressive, often curable.", "Follicular: indolent, watch and wait."],
     terms=["Hodgkin lymphoma", "Reed–Sternberg cells", "Non-Hodgkin lymphoma", "Diffuse large B-cell lymphoma", "Follicular lymphoma", "watch and wait"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Hodgkin", "note": "Reed–Sternberg cells; EBV; highly curable", "col": 0, "row": 0, "colour": "a1"},
             {"label": "NHL: diffuse large B-cell", "note": "aggressive, often curable", "col": 1, "row": 0, "colour": "a4"},
             {"label": "NHL: follicular", "note": "indolent; watch and wait", "col": 2, "row": 0, "colour": "a3"}])

B.mk("u08-14", "med-lymphoma-stage", "blocks", "Staging lymphoma (Lugano)",
     "Add B if there are B symptoms: fever over 38 °C, drenching sweats, weight loss over 10% in six months.",
     "Four boxes. Stage I: one node region. Stage II: two or more regions on one side of the diaphragm. Stage III: nodes on both sides of the diaphragm. Stage IV: widespread extranodal disease. Each gets A or B for symptoms.",
     ["I: one region.", "II: one side of the diaphragm.", "III: both sides.", "IV: widespread extranodal."],
     terms=["Lugano classification", "Ann Arbor", "B symptoms", "drenching night sweats", "PET-CT"],
     cols=4, rows=2, cover=True, rowH=90,
     blocks=[{"label": "I", "note": "one node region", "col": 0, "row": 0, "colour": "good"},
             {"label": "II", "note": "≥2 regions, same side of diaphragm", "col": 1, "row": 0, "colour": "a3"},
             {"label": "III", "note": "both sides of diaphragm", "col": 2, "row": 0, "colour": "a4"},
             {"label": "IV", "note": "widespread extranodal", "col": 3, "row": 0, "colour": "bad"},
             {"label": "+ A (no symptoms) or B (fever, sweats, weight loss); staged by PET-CT", "col": 0, "row": 1, "cs": 4, "colour": "muted"}])

# u08-15 Myeloma
B.mk("u08-15", "med-crab", "blocks", "CRAB: the damage myeloma does",
     "Recurrent infections are common too, because normal antibodies fall.",
     "Four boxes. C, calcium raised: thirst, confusion, constipation. R, renal impairment: light chains and calcium. A, anaemia: fatigue, breathlessness. B, bone disease: lytic lesions, pain, fractures, often spinal.",
     ["Calcium.", "Renal.", "Anaemia.", "Bone."],
     terms=["CRAB features", "lytic lesions", "light chains", "Recurrent infections"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "C: calcium ↑", "note": "thirst, confusion, constipation", "col": 0, "row": 0, "colour": "a1"},
             {"label": "R: renal", "note": "light chains, calcium", "col": 1, "row": 0, "colour": "a3"},
             {"label": "A: anaemia", "note": "fatigue, breathless", "col": 2, "row": 0, "colour": "a4"},
             {"label": "B: bone", "note": "lytic lesions, fractures", "col": 3, "row": 0, "colour": "a5"}])

B.mk("u08-15", "med-mgus", "blocks", "MGUS or myeloma?",
     "MGUS progresses at about 1% a year, so it is monitored rather than treated.",
     "Two boxes. MGUS: small paraprotein, no CRAB features; monitor; about 1% a year progress. Myeloma: paraprotein or free light chains with CRAB features; investigated with serum protein electrophoresis, free light chains, marrow biopsy and imaging.",
     ["MGUS: paraprotein, no CRAB; monitor.", "Myeloma: CRAB present; treat."],
     terms=["MGUS", "paraprotein", "1% per year", "serum protein electrophoresis", "serum free light chain assay"],
     cols=2, rows=1, cover=True, rowH=140,
     blocks=[{"label": "MGUS", "note": "small paraprotein, no CRAB; ~1%/year progress", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Myeloma", "note": "paraprotein + CRAB; electrophoresis, light chains, marrow", "col": 1, "row": 0, "colour": "bad"}])

# u08-16 MPNs
B.mk("u08-16", "med-mpn-types", "blocks", "Myeloproliferative neoplasms",
     "Thrombosis is the main cause of illness in PV and ET.",
     "Four boxes. Polycythaemia vera: raised red cell mass, JAK2 V617F in over 95%, aquagenic pruritus, plethora, thrombosis. Essential thrombocythaemia: raised platelets, JAK2, CALR or MPL. Primary myelofibrosis: marrow scarring, huge spleen, teardrop cells. CML: BCR-ABL1.",
     ["PV: JAK2, red cells up.", "ET: platelets up.", "Myelofibrosis: scarring, big spleen.", "CML: BCR-ABL1."],
     terms=["Polycythaemia vera", "JAK2 V617F", "Essential thrombocythaemia", "Primary myelofibrosis", "teardrop", "BCR-ABL1"],
     cols=4, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Polycythaemia vera", "note": "JAK2 V617F; itch after bath; clots", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Essential thrombocythaemia", "note": "platelets ↑; JAK2, CALR, MPL", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Myelofibrosis", "note": "scarred marrow; huge spleen; teardrops", "col": 2, "row": 0, "colour": "a1"},
             {"label": "CML", "note": "BCR-ABL1", "col": 3, "row": 0, "colour": "a5"}])

B.mk("u08-16", "med-high-hb", "decision-tree", "A raised haemoglobin: primary or secondary?",
     "Simplified. Secondary causes are more common than polycythaemia vera.",
     "A decision tree. Is there a secondary cause, such as smoking, chronic hypoxia from COPD or sleep apnoea, altitude, testosterone, or an erythropoietin-secreting tumour? If yes, treat the cause. If not, is JAK2 V617F positive? If yes, polycythaemia vera. If not, refer to haematology for further tests.",
     ["Secondary: smoking, hypoxia, testosterone, tumours.", "No secondary cause: test JAK2.", "JAK2 positive: polycythaemia vera."],
     terms=["secondary", "smoking", "chronic hypoxia", "testosterone use", "erythrop", "JAK2 V617F"],
     start="a",
     nodes={"a": {"q": "No smoking, hypoxia, altitude, testosterone or EPO tumour?", "yes": "b", "no": "o1"},
            "b": {"q": "JAK2 V617F positive?", "yes": "o2", "no": "o3"},
            "o1": {"outcome": "Secondary: treat the cause", "tone": "neutral"},
            "o2": {"outcome": "Polycythaemia vera: venesection, aspirin", "tone": "warn"},
            "o3": {"outcome": "Haematology for further tests", "tone": "neutral"}})

# u08-17 Staging
B.mk("u08-17", "med-tnm", "blocks", "TNM staging",
     "TNM is combined into stages I to IV; grade is separate and describes the cells.",
     "Three boxes: T, size and local extent of the primary tumour; N, regional lymph nodes; M, distant metastasis (M0 or M1). Below: combined into stages I to IV, with IV meaning distant spread. Grade describes how abnormal the cells look.",
     ["T: primary tumour.", "N: nodes.", "M: metastasis.", "Stage IV = distant spread."],
     terms=["TNM", "size and local extent", "regional lymph nodes", "distant metastasis", "stages I to IV", "Grade"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "T", "note": "tumour size, local extent", "col": 0, "row": 0, "colour": "a1"},
             {"label": "N", "note": "regional nodes", "col": 1, "row": 0, "colour": "a3"},
             {"label": "M", "note": "distant metastasis (M0/M1)", "col": 2, "row": 0, "colour": "a4"},
             {"label": "→ stage I–IV (IV = distant spread); grade is separate", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.mk("u08-17", "med-ecog", "blocks", "ECOG performance status",
     "Performance status often decides whether intensive treatment is safe.",
     "Six bands: 0 fully active; 1 restricted in strenuous activity but walking and able to do light work; 2 walking and self-caring but unable to work, up more than half the day; 3 limited self-care, in bed or chair more than half the day; 4 completely disabled, confined to bed or chair; 5 dead.",
     ["0: fully active.", "1: light work.", "2: self-caring, can't work.", "3: limited self-care.", "4: bed or chair bound.", "5: dead."],
     terms=["Performance status", "ECOG", "0 (fully active)", "4 (completely disabled"],
     cols=6, rows=1, cover=True, rowH=150,
     blocks=[{"label": "0", "note": "fully active", "col": 0, "row": 0, "colour": "good"},
             {"label": "1", "note": "light work only", "col": 1, "row": 0, "colour": "good"},
             {"label": "2", "note": "self-caring, can't work", "col": 2, "row": 0, "colour": "a3"},
             {"label": "3", "note": "bed/chair >50% of day", "col": 3, "row": 0, "colour": "a4"},
             {"label": "4", "note": "confined to bed or chair", "col": 4, "row": 0, "colour": "bad"},
             {"label": "5", "note": "dead", "col": 5, "row": 0, "colour": "muted"}])

B.mk("u08-17", "med-neo-adjuvant", "process", "Neoadjuvant and adjuvant treatment",
     "'Neo' means before surgery; adjuvant means after.",
     "A chain: neoadjuvant therapy to shrink the tumour; surgery to remove the tumour and nodes; adjuvant therapy to reduce recurrence risk.",
     ["Neoadjuvant: shrink first.", "Surgery.", "Adjuvant: reduce recurrence."],
     terms=["Neoadjuvant", "adjuvant", "Surgery", "recurrence"],
     kind="chain",
     steps=[{"label": "Neoadjuvant", "note": "shrink"}, {"label": "Surgery", "note": "tumour ± nodes"}, {"label": "Adjuvant", "note": "cut recurrence"}])

# u08-18 SACT
B.mk("u08-18", "med-sact-types", "blocks", "Four kinds of systemic anticancer therapy",
     "Cytotoxics hit all dividing cells; the others are aimed at specific targets.",
     "Four boxes: cytotoxic chemotherapy kills dividing cells, including marrow, gut and hair; targeted therapy such as tyrosine kinase inhibitors and anti-HER2; immune checkpoint inhibitors such as anti-PD-1 release T-cell brakes; hormone therapy in breast and prostate cancer.",
     ["Cytotoxic.", "Targeted.", "Checkpoint inhibitors.", "Hormone therapy."],
     terms=["Cytotoxic chemotherapy", "Targeted therapy", "tyrosine kinase inhibitors", "Immune checkpoint inhibitors", "anti-PD-1", "Hormone therapy"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Cytotoxic", "note": "dividing cells: marrow, gut, hair", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Targeted", "note": "TKIs, anti-HER2", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Checkpoint inhibitors", "note": "anti-PD-1: release T cells", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Hormone", "note": "breast, prostate", "col": 3, "row": 0, "colour": "a5"}])

B.mk("u08-18", "med-nadir", "graph", "The neutrophil nadir after chemotherapy",
     "Illustrative. Neutrophils are lowest about 7–14 days after a cycle: the window of highest sepsis risk.",
     "A graph of neutrophil count against days after chemotherapy. The count falls from normal, reaches its lowest point (nadir) between days 7 and 14, dipping below 0.5, then recovers by about day 21. A dashed line marks 0.5 × 10⁹/L, the neutropenic sepsis threshold.",
     ["Count falls after chemotherapy.", "Nadir at days 7–14.", "Recovery by the next cycle."],
     terms=["Myelosuppression", "7–14 days", "0.5 × 10^9/L"],
     labelHalo=True, range={"x": [0, 21], "y": [0, 6]}, ticks=[[0, 7, 14, 21], [0.5, 2, 4, 6]], grid=[7, 1], height=[280, 260], xLabelBelow=True,
     axisLabels=["days after chemotherapy", "neutrophils (× 10⁹/L)"],
     curves=[{"expr": "5-4.7*exp(-((x-10.5)^2)/12)", "domain": [0, 21], "colour": "a1", "width": 3}],
     marks=[{"y": 0.5, "to": 21, "label": "0.5 threshold"}],
     points=[{"x": 10.5, "y": 0.3, "label": "nadir (days 7–14)", "dy": -26, "colour": "a4"}],
     checks=[{"type": "value", "expr": "5-4.7*exp(-((x-10.5)^2)/12)", "x": 10.5, "between": [0.25, 0.35], "name": "nadir"}])

B.mk("u08-18", "med-agent-toxicity", "blocks", "Agent-specific toxicities",
     "Each named drug has a signature organ to monitor.",
     "Four boxes: anthracyclines, heart; cisplatin, kidneys and hearing; vincristine, peripheral neuropathy; bleomycin, lung fibrosis.",
     ["Anthracyclines: heart.", "Cisplatin: kidneys, hearing.", "Vincristine: neuropathy.", "Bleomycin: lungs."],
     terms=["anthracyclines", "cisplatin", "vincristine", "bleomycin"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Anthracyclines", "note": "heart", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Cisplatin", "note": "kidneys, hearing", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Vincristine", "note": "neuropathy", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Bleomycin", "note": "lung fibrosis", "col": 3, "row": 0, "colour": "a5"}])

# u08-19 Oncological emergencies
B.mk("u08-19", "med-tls", "process", "Tumour lysis syndrome",
     "Highest risk when starting treatment for bulky, fast-growing haematological cancers.",
     "A chain: treatment starts; tumour cells break down rapidly; potassium, phosphate and uric acid released, calcium falls; acute kidney injury, arrhythmias, seizures. Prevention: hydration and uric acid-lowering medicines.",
     ["Rapid cell breakdown.", "High potassium, phosphate, uric acid; low calcium.", "AKI, arrhythmia, seizures."],
     terms=["Tumour lysis syndrome", "potassium, phosphate and uric acid", "low calcium", "acute kidney injury", "arrhythmias", "hydration"],
     kind="chain",
     steps=[{"label": "Treatment starts"}, {"label": "Cells lyse"}, {"label": "K⁺, PO₄, urate ↑", "note": "Ca²⁺ ↓"},
            {"label": "AKI, arrhythmia", "note": "seizures"}],
     end="Prevent: hydration and urate-lowering drugs")

B.mk("u08-19", "med-svco", "radial", "Superior vena cava obstruction",
     "Stridor is the emergency: the airway is at risk.",
     "SVC obstruction, usually from lung cancer or lymphoma, in the centre with five arms: facial and arm swelling; breathlessness; headache worse on bending; distended neck and chest veins; stridor. Management: urgent imaging, sit up, oncology, endovascular stenting.",
     ["Facial and arm swelling.", "Breathlessness.", "Headache worse bending.", "Distended veins.", "Stridor: emergency."],
     terms=["Superior vena cava obstruction", "lung cancer or lymphoma", "facial and arm swelling", "distended neck and chest veins", "Stridor", "endovascular stenting"],
     count=6, inward=False, centre={"label": "SVC obstruction", "note": "lung cancer, lymphoma"},
     arms=spread([{"label": "Face, arm swelling"}, {"label": "Breathless"}, {"label": "Headache on bending"},
                  {"label": "Distended veins"}, {"label": "Stridor", "note": "emergency"}]))

B.mk("u08-19", "med-onc-emergencies", "blocks", "Four oncological emergencies at a glance",
     "Acute oncology services support patients who present acutely.",
     "Four boxes: hypercalcaemia of malignancy, bone metastases or PTH-related protein, 'bones, stones, groans and moans'; SVC obstruction, swelling and stridor; tumour lysis syndrome, after treatment of bulky haematological cancer; metastatic spinal cord compression, urgent MRI.",
     ["Hypercalcaemia.", "SVC obstruction.", "Tumour lysis.", "Cord compression."],
     terms=["Hypercalcaemia", "parathyroid hormone-related protein", "Superior vena cava obstruction", "Tumour lysis syndrome", "Metastatic spinal cord compression"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Hypercalcaemia", "note": "bone mets or PTHrP", "col": 0, "row": 0, "colour": "a1"},
             {"label": "SVC obstruction", "note": "swelling, stridor", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Tumour lysis", "note": "after starting treatment", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Cord compression", "note": "urgent MRI", "col": 3, "row": 0, "colour": "bad"}])

# u08-20 Screening
B.mk("u08-20", "med-uk-screening", "blocks", "UK cancer screening programmes (England)",
     "No prostate programme: PSA does not meet screening criteria.",
     "Four rows. Bowel: home FIT every two years from 50. Breast: mammography every three years, women 50 to 71. Cervical: HPV testing, cytology if positive, ages 25 to 64. Lung: targeted screening, 55 to 74 with a smoking history.",
     ["Bowel: FIT every 2 years from 50.", "Breast: mammogram every 3 years, 50–71.", "Cervical: HPV test, 25–64.", "Lung: targeted, 55–74 smokers."],
     terms=["Bowel", "faecal immunochemical test", "Breast", "mammography", "Cervical", "HPV testing", "Lung", "PSA"],
     cols=3, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Bowel", "col": 0, "row": 0, "colour": "a1"}, {"label": "FIT at home", "col": 1, "row": 0, "colour": "a1"}, {"label": "2-yearly from 50", "col": 2, "row": 0, "colour": "a1"},
             {"label": "Breast", "col": 0, "row": 1, "colour": "a3"}, {"label": "Mammography", "col": 1, "row": 1, "colour": "a3"}, {"label": "3-yearly, 50–71", "col": 2, "row": 1, "colour": "a3"},
             {"label": "Cervical", "col": 0, "row": 2, "colour": "a4"}, {"label": "HPV test", "col": 1, "row": 2, "colour": "a4"}, {"label": "25–64", "col": 2, "row": 2, "colour": "a4"},
             {"label": "Lung", "col": 0, "row": 3, "colour": "a5"}, {"label": "Targeted CT", "col": 1, "row": 3, "colour": "a5"}, {"label": "55–74, smoked", "col": 2, "row": 3, "colour": "a5"}])

B.mk("u08-20", "med-lead-time", "blocks", "Lead-time bias",
     "Survival from diagnosis looks longer with screening, even when death happens on the same day.",
     "Two timelines. Without screening: cancer starts, diagnosed from symptoms, death; survival measured from symptomatic diagnosis is short. With screening: same start and same death, but diagnosis is earlier, so measured survival is longer without any real gain.",
     ["Screening moves diagnosis earlier.", "If death is unchanged, survival only looks longer."],
     terms=["Lead-time bias", "earlier diagnosis", "survival"],
     cols=6, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Usual", "col": 0, "row": 0, "colour": "muted"}, {"label": "silent cancer", "col": 1, "row": 0, "cs": 3, "colour": "muted"},
             {"label": "survival", "col": 4, "row": 0, "colour": "a3"}, {"label": "death", "col": 5, "row": 0, "colour": "bad"},
             {"label": "Screened", "col": 0, "row": 1, "colour": "muted"}, {"label": "silent", "col": 1, "row": 1, "colour": "muted"},
             {"label": "'survival' from screen detection: looks longer", "col": 2, "row": 1, "cs": 3, "colour": "a1"}, {"label": "death: same day", "col": 5, "row": 1, "colour": "bad"}])

R = [("u08-02", "nurs-abx-review", "The 48–72 hour antibiotic review"),
     ("u08-02", "nurs-antibiotic-groups", "Main antibiotic groups and what to watch"),
     ("u08-03", "nurs-news2-response", "NEWS2: from score to response"),
     ("u08-03", "nurs-sepsis-six", "The Sepsis Six"),
     ("u08-05", "nurs-hiv-prevention", "Preventing HIV"),
     ("u08-05", "nurs-bbv-compare", "Hepatitis B, hepatitis C and HIV compared"),
     ("u08-06", "nurs-cdiff-pathway", "How C. difficile infection develops"),
     ("u08-06", "nurs-sight", "SIGHT: suspected C. difficile"),
     ("u08-06", "nurs-five-moments", "The WHO five moments for hand hygiene"),
     ("u08-06", "nurs-mrsa-pathway", "From MRSA carriage to bacteraemia"),
     ("u08-07", "nurs-vaccine-types", "Types of vaccine"),
     ("u08-08", "med-anaemia-mcv", "Anaemia by red cell size"),
     ("u08-08", "nurs-anaemia-causes", "Causes of anaemia"),
     ("u08-11", "med-cha2ds2vasc", "CHA2DS2-VASc"),
     ("u08-11", "nurs-anticoagulant-types", "Types of anticoagulant"),
     ("u08-12", "nurs-transfusion-steps", "A safe blood transfusion"),
     ("u08-12", "nurs-transfusion-reaction", "Suspected transfusion reaction"),
     ("u08-13", "med-white-cells", "White cell changes"),
     ("u08-14", "nurs-lymph-pathway", "The route lymph takes"),
     ("u08-15", "med-calcium-highlow", "High and low calcium"),
     ("u08-17", "med-tumour-spread", "How tumours spread"),
     ("u08-17", "med-benign-malignant", "Benign and malignant"),
     ("u08-18", "nurs-febrile-neutropenia", "Fever on chemotherapy"),
     ("u08-19", "nurs-oncology-emergencies", "Oncological emergencies"),
     ("u08-19", "med-cord-cauda", "Cord compression or cauda equina?"),
     ("u08-20", "med-ppv-prevalence", "PPV and prevalence"),
     ("u08-20", "nurs-screening-ppv", "Why a good test still gives false positives"),
     ("u08-20", "med-fit", "FIT in bowel screening")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
