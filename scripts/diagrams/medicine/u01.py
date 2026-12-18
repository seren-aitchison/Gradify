"""Medicine school 1, foundations of medical science: cells, membranes, fluids, acid-base, pathology, immunology,
genetics and pharmacology."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u01")

B.mk("u01-01", "med-organelle-disease", "blocks", "Organelles, diseases and drugs",
     "Many drugs and inherited diseases make sense once you know which organelle or cell process they hit.",
     "Six boxes, each pairing an organelle with a disease or drug: lysosome with storage disorders such as Gaucher and Tay–Sachs; mitochondria with maternally inherited disorders; peroxisomes with Zellweger spectrum disorders; microtubules with colchicine, vincristine and taxanes; smooth ER with cytochrome P450 drug metabolism; Golgi with mannose-6-phosphate tagging of lysosomal enzymes.",
     ["Lysosomes: lysosomal storage disorders such as Gaucher disease.", "Mitochondria: a small, maternally inherited genome.",
      "Peroxisomes: absence causes Zellweger spectrum disorders.", "Microtubules: colchicine, vincristine and the taxanes.",
      "Smooth ER: lipids, steroids and cytochrome P450 enzymes.", "Golgi apparatus: mannose-6-phosphate tags send enzymes to lysosomes."],
     terms=["Lysosomes", "lysosomal storage disorder", "Gaucher", "Mitochondria", "maternally inherited", "Peroxisomes", "Zellweger",
            "Colchicine", "Vincristine", "Golgi apparatus", "mannose-6-phosphate"],
     cols=3, rows=2, cover=True, rowH=100,
     blocks=[{"label": "Lysosome", "col": 0, "row": 0, "note": "one enzyme missing: storage disorders (Gaucher, Tay–Sachs)", "colour": "a1"},
             {"label": "Mitochondria", "col": 1, "row": 0, "note": "own genome, maternally inherited disorders", "colour": "a3"},
             {"label": "Peroxisomes", "col": 2, "row": 0, "note": "absent: Zellweger spectrum disorders", "colour": "a5"},
             {"label": "Microtubules", "col": 0, "row": 1, "note": "colchicine (gout); vincristine, taxanes (neuropathy)", "colour": "a4"},
             {"label": "Smooth ER", "col": 1, "row": 1, "note": "lipids, steroids; cytochrome P450 in liver", "colour": "a2"},
             {"label": "Golgi apparatus", "col": 2, "row": 1, "note": "mannose-6-phosphate sends enzymes to lysosomes", "colour": "muted"}])

B.mk("u01-02", "med-membrane-routes", "blocks", "Five ways across the membrane, with the drugs that use them",
     "Each route is a drug target: digoxin blocks the sodium pump, the gliflozins block SGLT2 and local anaesthetics block voltage-gated sodium channels.",
     "Five boxes. Simple diffusion: oxygen, carbon dioxide, steroids, many drugs. Channels: voltage-gated sodium channels (blocked by lidocaine). Facilitated diffusion: glucose via GLUT4. Primary active transport: the Na⁺/K⁺-ATPase, 3 Na⁺ out and 2 K⁺ in per ATP (inhibited by digoxin). Secondary active transport: SGLT2 in the proximal tubule (gliflozins).",
     ["Simple diffusion: small or lipid-soluble molecules.", "Channels: voltage-gated or ligand-gated.", "Facilitated diffusion: GLUT transporters.",
      "Primary active transport: the Na⁺/K⁺-ATPase, inhibited by digoxin.", "Secondary active transport: SGLT2, the target of the gliflozins."],
     terms=["Simple diffusion", "Channels", "Facilitated diffusion", "GLUT4", "Primary active transport", "Na⁺/K⁺-ATPase", "Digoxin", "Secondary active transport", "SGLT2", "gliflozins"],
     cols=3, rows=2, cover=True, rowH=104,
     blocks=[{"label": "Simple diffusion", "col": 0, "row": 0, "note": "O₂, CO₂, steroids, many drugs: down the gradient", "colour": "muted"},
             {"label": "Channels", "col": 1, "row": 0, "note": "voltage-gated Na⁺ (lidocaine blocks); ligand-gated", "colour": "a1"},
             {"label": "Facilitated diffusion", "col": 2, "row": 0, "note": "glucose via GLUT4 (insulin-responsive)", "colour": "a3"},
             {"label": "Primary active transport", "col": 0, "row": 1, "cs": 2, "note": "Na⁺/K⁺-ATPase: 3 Na⁺ out, 2 K⁺ in per ATP; digoxin inhibits it", "colour": "a4"},
             {"label": "Secondary active", "col": 2, "row": 1, "note": "SGLT2 uses the Na⁺ gradient; gliflozins", "colour": "a5"}])

B.mk("u01-02", "med-potassium-ek", "graph", "Plasma potassium sets the resting potential",
     "Because the resting membrane is mostly permeable to K⁺, the resting potential tracks E_K. A rise in plasma K⁺ makes it less negative, which is why hyperkalaemia threatens the heart.",
     "A graph of the potassium equilibrium potential, E_K, against plasma potassium from 2 to 8 mmol/L, with intracellular potassium fixed at 140 mmol/L. The curve rises from about −113 mV at 2 mmol/L through −95 mV at 4 to about −80 mV at 7.",
     ["E_K = 61.5 × log₁₀(plasma K⁺ / 140) mV at 37 °C.", "At plasma K⁺ 4 mmol/L, E_K is about −95 mV.", "At 7 mmol/L it is about −80 mV: the membrane depolarises.",
      "Depolarisation inactivates sodium channels, so the heart becomes less excitable: peaked T waves, wide QRS, arrhythmia."],
     terms=["E_K", "Nernst equation", "plasma K⁺", "−95 mV", "−80 mV", "hyperkalaemia"],
     labelHalo=True, range={"x": [0, 8.5], "y": [-125, 0]}, ticks=[[2, 4, 6, 8], [-120, -100, -80, -60, -40, -20]],
     grid=[1, 20], height=[330, 320], xLabelBelow=True, axisLabels=["plasma K⁺ (mmol/L), intracellular K⁺ 140", "E_K (mV)"],
     curves=[{"expr": "61.5*log(x/140)/log(10)", "domain": [2, 8.5], "colour": "a1", "width": 3.2}],
     points=[{"x": 4, "y": -94.96, "label": "normal: −95 mV", "dx": 10, "dy": 16}, {"x": 7, "y": -80.0, "label": "7 mmol/L: −80 mV", "dx": -10, "dy": -16, "anchor": "end", "colour": "bad"}],
     checks=[{"type": "value", "expr": "61.5*log(x/140)/log(10)", "x": 4, "between": [-96, -94], "name": "E_K at plasma K⁺ 4 is about −95 mV"},
             {"type": "value", "expr": "61.5*log(x/140)/log(10)", "x": 7, "between": [-81, -79], "name": "E_K at plasma K⁺ 7 is about −80 mV"}])

B.mk("u01-03", "med-thyroid-patterns", "blocks", "Reading an endocrine axis: thyroid results",
     "Compare the hormone with the hormone that stimulates it. A failing gland makes the pituitary shout; a failing pituitary leaves both low.",
     "A grid of three patterns. TSH high with free T4 low: primary hypothyroidism, the gland is failing. TSH low with free T4 low: secondary or tertiary hypothyroidism, the pituitary or hypothalamus is failing. TSH low with free T4 high: primary hyperthyroidism such as Graves' disease, feedback has suppressed TSH.",
     ["TSH high, free T4 low: primary hypothyroidism.", "TSH low, free T4 low: secondary (pituitary) or tertiary (hypothalamic) hypothyroidism.",
      "TSH low, free T4 high: primary hyperthyroidism, such as Graves' disease."],
     terms=["TSH high, free T4 low", "TSH low, free T4 low", "TSH low, free T4 high", "primary hypothyroidism", "secondary (pituitary)", "Graves' disease"],
     cols=3, rows=2, cover=True, rowH=100, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "TSH ↑  T4 ↓", "col": 0, "row": 0, "colour": "a1"}, {"label": "TSH ↓  T4 ↓", "col": 1, "row": 0, "colour": "a3"},
             {"label": "TSH ↓  T4 ↑", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Primary hypothyroidism", "col": 0, "row": 1, "note": "gland failing (Hashimoto's)", "colour": "a1"},
             {"label": "Secondary or tertiary", "col": 1, "row": 1, "note": "pituitary or hypothalamus failing", "colour": "a3"},
             {"label": "Primary hyperthyroidism", "col": 2, "row": 1, "note": "Graves': TSH suppressed", "colour": "a4"}])

B.mk("u01-03", "med-positive-feedback", "blocks", "Negative and positive feedback",
     "Negative feedback keeps a variable near its set point. Positive feedback drives a process to completion, and something outside the loop must end it.",
     "Two columns. Negative feedback opposes change: temperature, glucose, the baroreflex, hormone axes. Positive feedback amplifies change: oxytocin in labour (the Ferguson reflex), the LH surge before ovulation, thrombin in the coagulation cascade.",
     ["Negative feedback: temperature, glucose, blood pressure, hormone axes.", "Positive feedback: oxytocin in labour, the LH surge, the coagulation cascade."],
     terms=["negative feedback", "positive feedback", "baroreflex", "oxytocin", "Ferguson reflex", "LH surge", "coagulation cascade"],
     cols=2, rows=2, cover=True, rowH=100, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Negative feedback", "col": 0, "row": 0, "note": "opposes the change: back to the set point", "colour": "a1"},
             {"label": "Positive feedback", "col": 1, "row": 0, "note": "amplifies the change until an outside event ends it", "colour": "a4"},
             {"label": "Temperature, glucose, baroreflex, hormone axes", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Oxytocin in labour, LH surge, coagulation cascade", "col": 1, "row": 1, "colour": "a4"}])

B.mk("u01-04", "med-fluid-compartments", "blocks", "Where the body's water is",
     "In a 70 kg man about 42 L of water: two-thirds inside cells, one-third outside. Only about 3.5 L of it is plasma.",
     "A block for total body water, about 42 L or 60% of body weight. Beneath it intracellular fluid, about 28 L and rich in K⁺, takes two-thirds of the width; extracellular fluid, about 14 L and rich in Na⁺, takes one-third. The extracellular block divides into interstitial fluid, about three-quarters, and plasma, about one-quarter.",
     ["Total body water: about 60% of body weight, 42 L at 70 kg.", "Intracellular fluid: two-thirds, about 28 L, rich in K⁺.",
      "Extracellular fluid: one-third, about 14 L, rich in Na⁺.", "Extracellular fluid is about three-quarters interstitial and one-quarter plasma."],
     terms=["Total body water", "42 L", "intracellular fluid", "28 L", "extracellular fluid", "14 L", "interstitial"],
     cols=6, rows=3, cover=True, rowH=76, narrowGrid=True, narrowRowH=96,
     blocks=[{"label": "Total body water ≈ 42 L (60% of 70 kg)", "col": 0, "row": 0, "cs": 6, "colour": "a1"},
             {"label": "Intracellular fluid ≈ 28 L", "col": 0, "row": 1, "cs": 4, "note": "two-thirds", "colour": "a5"},
             {"label": "Extracellular ≈ 14 L", "col": 4, "row": 1, "cs": 2, "note": "one-third", "colour": "a3"},
             {"label": "K⁺-rich; held by the Na⁺/K⁺-ATPase", "col": 0, "row": 2, "cs": 4, "colour": "a5"},
             {"label": "ISF ¾", "note": "interstitial", "col": 4, "row": 2, "colour": "a3"}, {"label": "Plasma ¼", "col": 5, "row": 2, "colour": "bad"}])

B.mk("u01-04", "med-litre-distribution", "blocks", "Where a litre of fluid ends up",
     "Sodium-containing crystalloids expand the circulation; glucose solutions are really a source of free water.",
     "Two columns. One litre of 0.9% sodium chloride stays in the extracellular fluid, leaving about 250 mL in plasma. One litre of 5% glucose becomes free water once the glucose is metabolised, spreads through total body water and leaves only about 80 mL in plasma.",
     ["0.9% sodium chloride stays in the ECF: about 250 mL remains in plasma.", "5% glucose spreads across total body water: about 80 mL remains in plasma."],
     terms=["0.9% sodium chloride", "250 mL", "5% glucose", "80 mL", "free water"],
     cols=2, rows=3, cover=True, rowH=76, narrowGrid=True, narrowRowH=96,
     blocks=[{"label": "1 L 0.9% sodium chloride", "col": 0, "row": 0, "colour": "a1"}, {"label": "1 L 5% glucose", "col": 1, "row": 0, "colour": "a4"},
             {"label": "spreads through the ECF (14 L)", "col": 0, "row": 1, "colour": "a1"}, {"label": "glucose used; free water spreads through all 42 L", "col": 1, "row": 1, "colour": "a4"},
             {"label": "≈ 250 mL stays in plasma", "col": 0, "row": 2, "colour": "good"}, {"label": "≈ 80 mL stays in plasma", "col": 1, "row": 2, "colour": "bad"}])

B.mk("u01-05", "med-acid-base-disorders", "blocks", "The four primary acid–base disorders",
     "The primary change and the compensation always move in the same direction: both CO₂ and bicarbonate fall in a compensated metabolic acidosis.",
     "A two-by-two grid. Respiratory acidosis: CO₂ retained (COPD, opioids); kidneys retain bicarbonate over days. Respiratory alkalosis: CO₂ blown off (anxiety, PE, early salicylate); kidneys excrete bicarbonate. Metabolic acidosis: bicarbonate consumed or lost; lungs hyperventilate within minutes. Metabolic alkalosis: bicarbonate gained or acid lost (vomiting, diuretics); hypoventilation compensates only partly.",
     ["Respiratory acidosis: CO₂ retained; kidneys retain bicarbonate.", "Respiratory alkalosis: CO₂ blown off; kidneys excrete bicarbonate.",
      "Metabolic acidosis: bicarbonate lost or consumed; the lungs hyperventilate.", "Metabolic alkalosis: vomiting or diuretics; partial hypoventilation."],
     terms=["Respiratory acidosis", "Respiratory alkalosis", "Metabolic acidosis", "Metabolic alkalosis", "Kussmaul breathing", "vomiting, diuretics"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=130,
     blocks=[{"label": "Respiratory acidosis", "col": 0, "row": 0, "note": "CO₂ ↑ (COPD, opioids) → kidneys keep HCO₃⁻ (days)", "colour": "a1"},
             {"label": "Respiratory alkalosis", "col": 1, "row": 0, "note": "CO₂ ↓ (anxiety, PE, salicylate) → kidneys lose HCO₃⁻", "colour": "a3"},
             {"label": "Metabolic acidosis", "col": 0, "row": 1, "note": "HCO₃⁻ ↓ → hyperventilate in minutes (Kussmaul)", "colour": "bad"},
             {"label": "Metabolic alkalosis", "col": 1, "row": 1, "note": "HCO₃⁻ ↑ (vomiting, diuretics) → partial hypoventilation", "colour": "a5"}])

B.mk("u01-05", "med-gas-reading", "process", "Reading a blood gas in order",
     "Work through the same four steps every time; a normal pH with abnormal CO₂ and bicarbonate suggests a mixed disorder.",
     "A chain of four steps: pH (acidaemia or alkalaemia); the primary process (is CO₂ or bicarbonate responsible?); compensation (has the other moved to correct it?); the anion gap, in any metabolic acidosis, to separate acid gain from bicarbonate loss.",
     ["pH: acidaemia or alkalaemia.", "Primary process: CO₂ or HCO₃⁻.", "Compensation.", "Anion gap in metabolic acidosis: raised (lactate, ketones, uraemia, toxins) or normal (diarrhoea, renal tubular acidosis)."],
     terms=["pH", "primary process", "compensate", "anion gap", "lactate, ketones, uraemia", "diarrhoea"],
     kind="chain", end="raised gap: lactate, ketones, uraemia, toxins · normal gap: diarrhoea, renal tubular acidosis",
     steps=[{"label": "pH", "note": "acidaemia or alkalaemia?"}, {"label": "Primary process", "note": "CO₂ or HCO₃⁻?"},
            {"label": "Compensation", "note": "has the other moved?"}, {"label": "Anion gap", "note": "Na⁺ − (Cl⁻ + HCO₃⁻)"}])

B.mk("u01-06", "med-cell-adaptations", "blocks", "How cells adapt to stress",
     "Adaptation is reversible while the stress lasts; metaplasia can progress to dysplasia and cancer.",
     "Four boxes. Hypertrophy: larger cells (left ventricle in hypertension). Hyperplasia: more cells (endometrium, benign prostatic hyperplasia). Atrophy: smaller cells (disuse, denervation, ischaemia). Metaplasia: one cell type replaced by another (Barrett's oesophagus; bronchi of smokers).",
     ["Hypertrophy: larger cells.", "Hyperplasia: more cells.", "Atrophy: smaller cells and organs.", "Metaplasia: one differentiated cell type replaced by another; can progress to dysplasia."],
     terms=["Hypertrophy", "Hyperplasia", "Atrophy", "Metaplasia", "Barrett's oesophagus", "dysplasia"],
     cols=4, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Hypertrophy", "col": 0, "row": 0, "note": "bigger cells: LV in hypertension", "colour": "a1"},
             {"label": "Hyperplasia", "col": 1, "row": 0, "note": "more cells: endometrium, prostate", "colour": "a3"},
             {"label": "Atrophy", "col": 2, "row": 0, "note": "smaller: disuse, denervation, ischaemia", "colour": "muted"},
             {"label": "Metaplasia", "col": 3, "row": 0, "note": "cell type swapped: Barrett's; risk of dysplasia", "colour": "a4"}])

B.mk("u01-06", "med-necrosis-patterns", "blocks", "Patterns of necrosis",
     "The pattern tells you the likely cause: a solid-organ infarct, a brain infarct, tuberculosis or pancreatitis look different under the microscope.",
     "Six boxes. Coagulative: infarcts of heart and kidney, architecture preserved. Liquefactive: brain infarcts and abscesses. Caseous: tuberculosis with granulomas. Fat necrosis: acute pancreatitis, breast trauma. Fibrinoid: vasculitis, malignant hypertension. Gangrene: dry or wet necrosis of a limb or bowel.",
     ["Coagulative: solid-organ infarcts.", "Liquefactive: brain infarcts, abscesses.", "Caseous: tuberculosis.", "Fat necrosis: acute pancreatitis.", "Fibrinoid: vasculitis, malignant hypertension.", "Gangrene: dry or wet."],
     terms=["Coagulative", "Liquefactive", "Caseous", "Fat necrosis", "Fibrinoid", "Gangrene", "tuberculosis", "acute pancreatitis"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Coagulative", "col": 0, "row": 0, "note": "heart, kidney infarcts", "colour": "bad"}, {"label": "Liquefactive", "col": 1, "row": 0, "note": "brain infarct, abscess", "colour": "a1"},
             {"label": "Caseous", "col": 2, "row": 0, "note": "tuberculosis, granulomas", "colour": "a3"}, {"label": "Fat necrosis", "col": 0, "row": 1, "note": "pancreatitis, breast trauma", "colour": "a4"},
             {"label": "Fibrinoid", "col": 1, "row": 1, "note": "vasculitis, malignant hypertension", "colour": "a5"}, {"label": "Gangrene", "col": 2, "row": 1, "note": "limb or bowel; dry or wet", "colour": "muted"}])

B.mk("u01-07", "med-leucocyte-recruitment", "process", "How neutrophils reach the tissue",
     "Each step has its own molecules, and inherited defects of adhesion or killing cause recurrent severe bacterial infection.",
     "A chain of five steps: margination and rolling (selectins); adhesion (integrins bind ICAM-1); transmigration between endothelial cells in venules; chemotaxis towards C5a, leukotriene B4 and IL-8; phagocytosis and killing of opsonised microbes.",
     ["Margination and rolling: selectins.", "Adhesion: integrins bind ICAM-1.", "Transmigration (diapedesis).", "Chemotaxis: C5a, leukotriene B4, IL-8.", "Phagocytosis and killing."],
     terms=["Margination and rolling", "selectins", "Adhesion", "ICAM-1", "Transmigration", "Chemotaxis", "Phagocytosis and killing"],
     kind="chain",
     steps=[{"label": "Rolling", "note": "selectins"}, {"label": "Adhesion", "note": "integrins + ICAM-1"}, {"label": "Transmigration", "note": "through venule wall"},
            {"label": "Chemotaxis", "note": "C5a, LTB4, IL-8"}, {"label": "Phagocytosis", "note": "opsonised microbes killed"}])

B.mk("u01-07", "med-inflammation-outcomes", "blocks", "What happens after acute inflammation",
     "Which outcome follows depends on the stimulus and whether the tissue can regenerate.",
     "Acute inflammation at the top leads to four outcomes: resolution; abscess, needing drainage; healing by fibrosis where tissue can't regenerate; chronic inflammation if the stimulus persists.",
     ["Resolution.", "Abscess: needs drainage.", "Fibrosis.", "Chronic inflammation if the stimulus persists."],
     terms=["resolve", "abscess", "fibrosis", "chronic inflammation"],
     cols=4, rows=2, cover=True, rowH=86,
     blocks=[{"label": "Acute inflammation", "col": 0, "row": 0, "cs": 4, "colour": "a4"},
             {"label": "Resolution", "col": 0, "row": 1, "note": "complete", "colour": "good"}, {"label": "Abscess", "col": 1, "row": 1, "note": "walled-off pus: drain", "colour": "bad"},
             {"label": "Fibrosis", "col": 2, "row": 1, "note": "can't regenerate", "colour": "muted"}, {"label": "Chronic inflammation", "col": 3, "row": 1, "note": "stimulus persists", "colour": "a5"}])

B.mk("u01-08", "med-wound-healing", "process", "The four stages of wound healing",
     "A mature scar reaches only about 70–80% of the strength of unwounded skin.",
     "A chain: haemostasis in minutes; inflammation, days 1–4; proliferation with granulation tissue, day 3 to about 3 weeks; remodelling, weeks to over a year, as type III collagen is replaced by type I.",
     ["Haemostasis: minutes.", "Inflammation: days 1–4.", "Proliferation: granulation tissue, days 3 to 3 weeks.", "Remodelling: type III to type I collagen over weeks to a year."],
     terms=["Haemostasis", "Inflammation", "Proliferation", "granulation tissue", "Remodelling", "type I", "70–80%"],
     kind="chain",
     steps=[{"label": "Haemostasis", "note": "minutes: platelet plug, fibrin"}, {"label": "Inflammation", "note": "days 1–4"},
            {"label": "Proliferation", "note": "day 3–3 weeks: granulation tissue"}, {"label": "Remodelling", "note": "weeks–1 year+: type III → I collagen"}])

B.mk("u01-08", "med-cell-regeneration", "blocks", "Can the tissue regenerate?",
     "Whether lost cells are replaced or become scar depends on whether the cells can divide.",
     "Three boxes. Labile cells divide continually (skin and gut epithelium, bone marrow): replaced. Stable cells are quiescent but can divide (hepatocytes, renal tubular cells): regenerate if the framework survives. Permanent cells can't divide (neurones, cardiac myocytes): loss heals by scar.",
     ["Labile: skin, gut, marrow.", "Stable: hepatocytes, renal tubular cells.", "Permanent: neurones, cardiac myocytes; heal by scar."],
     terms=["Labile", "Stable", "Permanent", "hepatocytes", "neurones, cardiac myocytes"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Labile", "col": 0, "row": 0, "note": "skin, gut epithelium, marrow: replaced", "colour": "good"},
             {"label": "Stable", "col": 1, "row": 0, "note": "liver, renal tubule: regenerate if framework survives", "colour": "a3"},
             {"label": "Permanent", "col": 2, "row": 0, "note": "neurones, cardiac myocytes: scar", "colour": "bad"}])

B.mk("u01-09", "med-virchow", "radial", "Virchow's triad",
     "Most thromboses have more than one arm of the triad, as after a hip replacement.",
     "Thrombosis in the centre with three contributing factors: endothelial injury (plaque rupture, catheters, smoking); abnormal blood flow (stasis in immobility or AF, turbulence); hypercoagulability (inherited such as factor V Leiden, or acquired such as cancer, pregnancy and surgery).",
     ["Endothelial injury.", "Abnormal blood flow: stasis or turbulence.", "Hypercoagulability: inherited or acquired."],
     terms=["Virchow's triad", "Endothelial injury", "Abnormal blood flow", "Hypercoagulability", "factor V Leiden"],
     count=4, centre={"label": "Thrombosis"},
     arms=[{"label": "Endothelial injury", "note": "plaque rupture, catheters, smoking", "dir": 0},
           {"label": "Abnormal flow", "note": "stasis (immobility, AF); turbulence", "dir": 120},
           {"label": "Hypercoagulability", "note": "factor V Leiden; cancer, pregnancy, surgery", "dir": 240}])

B.mk("u01-09", "med-arterial-venous", "blocks", "Arterial and venous thrombi",
     "Match the drug to the clot: antiplatelets for platelet-rich arterial thrombi, anticoagulants for fibrin-rich venous and atrial ones.",
     "Two columns. Arterial: high flow on damaged endothelium, platelet-rich white thrombus, causes MI, stroke and limb ischaemia, prevented by antiplatelets. Venous: slow flow, fibrin- and red-cell-rich thrombus, causes DVT and PE, prevented by anticoagulants.",
     ["Arterial thrombi: platelet-rich; antiplatelets.", "Venous thrombi: fibrin-rich; anticoagulants."],
     terms=["Arterial thrombi", "platelet-rich", "antiplatelet", "Venous thrombi", "anticoagulants", "DVT"],
     cols=2, rows=3, cover=True, rowH=80, narrowGrid=True, narrowRowH=100,
     blocks=[{"label": "Arterial", "col": 0, "row": 0, "note": "high flow, ruptured plaque", "colour": "bad"}, {"label": "Venous", "col": 1, "row": 0, "note": "slow flow, deep leg veins", "colour": "a1"},
             {"label": "Platelet-rich (white)", "col": 0, "row": 1, "note": "MI, stroke, limb ischaemia", "colour": "bad"}, {"label": "Fibrin-rich (red)", "col": 1, "row": 1, "note": "DVT, PE; AF clots too", "colour": "a1"},
             {"label": "Antiplatelets", "col": 0, "row": 2, "note": "aspirin, P2Y₁₂ inhibitors", "colour": "a4"}, {"label": "Anticoagulants", "col": 1, "row": 2, "note": "heparins, DOACs, warfarin", "colour": "a5"}])

B.mk("u01-10", "med-benign-malignant", "blocks", "Benign or malignant?",
     "Invasion and metastasis define malignancy. Benign tumours harm by position, hormones or, rarely, malignant change.",
     "Two columns comparing benign and malignant tumours: differentiation (well differentiated or variable up to anaplasia), growth (slow or rapid), edge (encapsulated and expansile or invasive) and spread (none or metastasis).",
     ["Benign: well differentiated, slow, encapsulated, no invasion.", "Malignant: anaplasia, rapid, invasive, metastasis."],
     terms=["Benign", "Malignant", "well differentiated", "anaplasia", "encapsulated", "invasion", "metastasis"],
     cols=2, rows=4, cover=True, rowH=64, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Benign", "col": 0, "row": 0, "colour": "good"}, {"label": "Malignant", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Well differentiated, slow", "col": 0, "row": 1, "colour": "good"}, {"label": "Up to anaplasia, rapid", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Encapsulated, expansile", "col": 0, "row": 2, "colour": "good"}, {"label": "Invades tissue, vessels", "col": 1, "row": 2, "colour": "bad"},
             {"label": "No metastasis", "col": 0, "row": 3, "colour": "good"}, {"label": "Metastasis", "col": 1, "row": 3, "colour": "bad"}])

B.mk("u01-10", "med-tumour-spread", "blocks", "How malignant tumours spread",
     "Grade is how the cells look; stage (TNM) is where the cancer has gone, and stage usually matters more.",
     "Four routes: local invasion along tissue planes and nerves; lymphatic, typical of carcinomas; haematogenous, typical of sarcomas, gut cancers to the liver via the portal vein; transcoelomic, such as ovarian cancer seeding the peritoneum. Below: TNM staging.",
     ["Local invasion.", "Lymphatic spread: carcinomas.", "Haematogenous spread: sarcomas; gut to liver.", "Transcoelomic spread: ovarian cancer.", "TNM stage."],
     terms=["Local invasion", "Lymphatic spread", "Haematogenous spread", "portal vein", "Transcoelomic spread", "TNM", "Grade", "Stage"],
     cols=4, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Local invasion", "col": 0, "row": 0, "note": "tissue planes, nerves", "colour": "a1"},
             {"label": "Lymphatic", "col": 1, "row": 0, "note": "carcinomas → nodes", "colour": "a3"},
             {"label": "Haematogenous", "col": 2, "row": 0, "note": "sarcomas; gut → liver", "colour": "bad"},
             {"label": "Transcoelomic", "col": 3, "row": 0, "note": "ovary → peritoneum", "colour": "a5"},
             {"label": "Stage by TNM: T (primary) · N (nodes) · M (metastasis)", "col": 0, "row": 1, "cs": 4, "colour": "muted"}])

B.mk("u01-11", "med-cancer-hallmarks", "radial", "The hallmarks of cancer",
     "A cancer cell needs all of these capabilities; many targeted drugs block one of them.",
     "Cancer cell in the centre with six capabilities: sustaining proliferative signalling; evading growth suppressors; resisting cell death; enabling replicative immortality (telomerase); inducing angiogenesis; activating invasion and metastasis.",
     ["Sustaining proliferative signalling.", "Evading growth suppressors.", "Resisting cell death.", "Enabling replicative immortality.", "Inducing angiogenesis.", "Activating invasion and metastasis."],
     terms=["sustaining proliferative signalling", "evading growth suppressors", "resisting cell death", "enabling replicative immortality", "inducing angiogenesis", "activating invasion and metastasis"],
     count=7, inward=False, centre={"label": "Cancer cell", "note": "Hanahan and Weinberg"},
     arms=[{"label": "Proliferative signalling", "dir": 0}, {"label": "Evading suppressors", "dir": 60}, {"label": "Resisting death", "dir": 120},
           {"label": "Immortality", "note": "telomerase", "dir": 180}, {"label": "Angiogenesis", "dir": 240}, {"label": "Invasion, metastasis", "dir": 300}])

B.mk("u01-11", "med-two-hit", "blocks", "Oncogenes, tumour suppressors and the two-hit hypothesis",
     "Inherited cancer syndromes usually involve a tumour suppressor: you inherit the first hit.",
     "Two columns. Oncogenes are accelerators stuck on: one mutant allele is enough (KRAS, HER2, BCR-ABL). Tumour suppressors are brakes: both alleles must be lost (RB1, TP53, APC, BRCA1/2). Beneath, Knudson's two hits: hereditary retinoblastoma starts with one hit in every cell, so cancers are early and bilateral; sporadic cases need two hits in one cell, so they are later and single.",
     ["Oncogenes: one allele is enough.", "Tumour suppressor genes: both alleles must be lost.", "Knudson: hereditary retinoblastoma is early and bilateral; sporadic is later and single."],
     terms=["Proto-oncogenes", "one allele", "Tumour suppressor genes", "Both alleles", "Knudson", "bilateral", "KRAS", "BRCA1"],
     cols=2, rows=2, cover=True, rowH=100, narrowGrid=True, narrowRowH=130,
     blocks=[{"label": "Oncogene: accelerator stuck on", "col": 0, "row": 0, "note": "one allele: KRAS, HER2, BCR-ABL, MYC", "colour": "bad"},
             {"label": "Tumour suppressor: brake", "col": 1, "row": 0, "note": "both alleles lost: RB1, TP53, APC, BRCA1/2", "colour": "a1"},
             {"label": "Hereditary: first hit inherited", "col": 0, "row": 1, "note": "one more hit: early, bilateral", "colour": "a4"},
             {"label": "Sporadic: two hits needed", "col": 1, "row": 1, "note": "in one cell: later, single", "colour": "a3"}])

B.mk("u01-12", "med-complement", "blocks", "Complement: three routes in, three jobs",
     "All three pathways converge on C3 convertase. A missing terminal component leaves the person open to Neisseria.",
     "Top row: three activation routes, classical (antibody bound to antigen, C1q), lectin (mannose-binding lectin) and alternative (spontaneous on microbes). Middle: C3 convertase. Bottom row: C3b as opsonin; C3a and C5a as anaphylatoxins and chemoattractant; C5b–C9, the membrane attack complex.",
     ["Classical pathway: antibody, C1q.", "Lectin pathway: mannose-binding lectin.", "Alternative pathway.", "All converge on C3 convertase.", "C3b: opsonin.", "C3a and C5a: anaphylatoxins.", "C5b–C9: membrane attack complex."],
     terms=["classical pathway", "lectin pathway", "alternative pathway", "C3 convertase", "C3b", "C3a and C5a", "C5b–C9", "membrane attack complex"],
     cols=3, rows=3, cover=True, rowH=80,
     blocks=[{"label": "Classical", "col": 0, "row": 0, "note": "antibody on antigen (C1q)", "colour": "a1"}, {"label": "Lectin", "col": 1, "row": 0, "note": "mannose-binding lectin", "colour": "a1"},
             {"label": "Alternative", "col": 2, "row": 0, "note": "spontaneous on microbes", "colour": "a1"},
             {"label": "C3 convertase", "col": 0, "row": 1, "cs": 3, "colour": "a4"},
             {"label": "C3b", "col": 0, "row": 2, "note": "opsonin; clears complexes", "colour": "a3"}, {"label": "C3a, C5a", "col": 1, "row": 2, "note": "anaphylatoxins; C5a draws neutrophils", "colour": "a5"},
             {"label": "C5b–C9", "col": 2, "row": 2, "note": "membrane attack complex: Neisseria", "colour": "bad"}])

B.mk("u01-12", "med-missing-defence", "blocks", "The infection points to the missing defence",
     "A pattern of infections is a clue to which arm of innate immunity has failed.",
     "Four pairings: no spleen, encapsulated bacteria; terminal complement defect (or eculizumab), Neisseria; chronic granulomatous disease, catalase-positive bacteria and Aspergillus; neutropenia below 0.5 × 10⁹/L, bacterial and fungal sepsis.",
     ["Splenectomy: encapsulated bacteria.", "Terminal complement defects: Neisseria.", "Chronic granulomatous disease: catalase-positive bacteria and Aspergillus.", "Neutropenia: bacterial and fungal sepsis."],
     terms=["splenectomy", "encapsulated bacteria", "terminal complement", "Neisseria", "chronic granulomatous disease", "Aspergillus", "neutropenia"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "No spleen", "col": 0, "row": 0, "note": "encapsulated bacteria", "colour": "a1"},
             {"label": "C5–C9 defect, eculizumab", "col": 1, "row": 0, "note": "Neisseria (meningococcus)", "colour": "a4"},
             {"label": "Chronic granulomatous disease", "col": 0, "row": 1, "note": "catalase-positive bacteria, Aspergillus", "colour": "a5"},
             {"label": "Neutropenia < 0.5 × 10⁹/L", "col": 1, "row": 1, "note": "bacterial and fungal sepsis", "colour": "bad"}])

B.mk("u01-13", "med-mhc-classes", "blocks", "MHC class I and class II",
     "Class I shows what is inside a cell, so CD8 cells can kill infected cells; class II shows what was eaten, so CD4 cells can direct the response.",
     "Two columns. MHC class I: on almost all nucleated cells, presents peptides from inside the cell, to CD8 cytotoxic T cells, which kill. MHC class II: on antigen-presenting cells, presents peptides from engulfed material, to CD4 helper T cells (Th1, Th2, Th17, Tregs).",
     ["MHC class I: nearly all nucleated cells; intracellular peptides; CD8 cytotoxic T cells.", "MHC class II: antigen-presenting cells; engulfed material; CD4 helper T cells."],
     terms=["MHC class I", "CD8 cytotoxic T cells", "MHC class II", "antigen-presenting cells", "CD4 helper T cells", "HLA"],
     cols=2, rows=3, cover=True, rowH=76, narrowGrid=True, narrowRowH=96,
     blocks=[{"label": "MHC class I", "col": 0, "row": 0, "note": "almost all nucleated cells", "colour": "a1"}, {"label": "MHC class II", "col": 1, "row": 0, "note": "dendritic cells, macrophages, B cells", "colour": "a5"},
             {"label": "peptides from inside the cell", "col": 0, "row": 1, "colour": "a1"}, {"label": "peptides from engulfed material", "col": 1, "row": 1, "colour": "a5"},
             {"label": "→ CD8 cytotoxic T cell: kills", "col": 0, "row": 2, "colour": "bad"}, {"label": "→ CD4 helper T cell: directs", "col": 1, "row": 2, "colour": "a3"}])

B.mk("u01-13", "med-antibody-classes", "blocks", "The five antibody classes",
     "IgM comes first, IgG lasts and crosses the placenta. A positive IgM suggests a recent primary infection.",
     "Five boxes: IgM, the first antibody, a pentamer good at activating complement; IgG, the main secondary antibody, crosses the placenta; IgA, in secretions; IgE, on mast cells, allergy and parasites; IgD, a receptor on naive B cells.",
     ["IgM: first, pentamer.", "IgG: secondary response; crosses the placenta.", "IgA: secretions.", "IgE: mast cells.", "IgD: naive B cell receptor."],
     terms=["IgM", "IgG", "IgA", "IgE", "IgD", "crosses the placenta", "pentamer"],
     cols=5, rows=1, cover=True, rowH=130,
     blocks=[{"label": "IgM", "col": 0, "row": 0, "note": "first; pentamer; complement", "colour": "a1"}, {"label": "IgG", "col": 1, "row": 0, "note": "secondary; crosses placenta", "colour": "a5"},
             {"label": "IgA", "col": 2, "row": 0, "note": "gut, airway, breast milk", "colour": "a3"}, {"label": "IgE", "col": 3, "row": 0, "note": "mast cells: allergy, parasites", "colour": "a4"},
             {"label": "IgD", "col": 4, "row": 0, "note": "naive B cell receptor", "colour": "muted"}])

B.mk("u01-14", "med-hypersensitivity", "blocks", "The four types of hypersensitivity",
     "Timing is the clue: minutes suggests IgE; 48–72 hours with lymphocytes suggests a T-cell reaction.",
     "A grid of four types. Type I, immediate, IgE on mast cells: anaphylaxis, asthma, hay fever. Type II, antibody against cells or matrix: haemolytic anaemia, Goodpasture's, Graves', myasthenia. Type III, immune complexes: SLE, post-streptococcal glomerulonephritis, serum sickness. Type IV, delayed T-cell: contact dermatitis, tuberculin test, transplant rejection.",
     ["Type I: IgE, minutes.", "Type II: antibody against cells.", "Type III: immune complexes.", "Type IV: T cells, 48–72 hours."],
     terms=["Type I", "Type II", "Type III", "Type IV", "IgE", "immune complex", "48–72 hours", "Contact dermatitis", "Goodpasture's"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=130,
     blocks=[{"label": "Type I · minutes", "col": 0, "row": 0, "note": "IgE on mast cells: anaphylaxis, asthma, hay fever", "colour": "bad"},
             {"label": "Type II · antibody to cells", "col": 1, "row": 0, "note": "haemolysis, Goodpasture's, Graves', myasthenia", "colour": "a4"},
             {"label": "Type III · immune complex", "col": 0, "row": 1, "note": "SLE, post-strep GN, serum sickness", "colour": "a5"},
             {"label": "Type IV · 48–72 h, T cells", "col": 1, "row": 1, "note": "contact dermatitis, tuberculin test, rejection", "colour": "a1"}])

B.mk("u01-14", "med-autoantibodies", "blocks", "Autoantibodies and their diseases",
     "ANA is sensitive but not specific; check total IgA alongside coeliac serology.",
     "Six pairings: anti-dsDNA and anti-Smith with SLE; anti-CCP with rheumatoid arthritis; anti-TPO with Hashimoto's and TSH-receptor antibodies with Graves'; anti-tTG IgA with coeliac disease; anti-acetylcholine receptor with myasthenia gravis; ANCA with small-vessel vasculitis.",
     ["Anti-dsDNA: SLE.", "Anti-CCP: rheumatoid arthritis.", "Anti-TPO: Hashimoto's.", "Anti-tissue transglutaminase IgA: coeliac.", "Anti-acetylcholine receptor: myasthenia gravis.", "ANCA: small-vessel vasculitis."],
     terms=["Anti-dsDNA", "SLE", "Anti-CCP", "Anti-TPO", "Anti-tissue transglutaminase", "Anti-acetylcholine receptor", "ANCA"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Anti-dsDNA, anti-Smith", "col": 0, "row": 0, "note": "SLE", "colour": "a5"}, {"label": "Anti-CCP", "col": 1, "row": 0, "note": "rheumatoid arthritis", "colour": "a1"},
             {"label": "Anti-TPO · TSH-R Ab", "col": 2, "row": 0, "note": "Hashimoto's · Graves'", "colour": "a3"}, {"label": "Anti-tTG IgA", "col": 0, "row": 1, "note": "coeliac (check total IgA)", "colour": "a4"},
             {"label": "Anti-AChR", "col": 1, "row": 1, "note": "myasthenia gravis", "colour": "a2"}, {"label": "ANCA", "col": 2, "row": 1, "note": "small-vessel vasculitis", "colour": "bad"}])

B.mk("u01-15", "med-inheritance-patterns", "blocks", "Recognising the inheritance pattern",
     "Look at who is affected, in which generations, and whether a man ever passes it to his son.",
     "Five boxes. Autosomal dominant: vertical, both sexes, 50% risk (Huntington's, familial hypercholesterolaemia). Autosomal recessive: horizontal, carrier parents, 1 in 4 (cystic fibrosis, sickle cell). X-linked recessive: mainly males, no male-to-male transmission (Duchenne, haemophilia). X-linked dominant: affected father passes to all daughters. Mitochondrial: mother to all children, variable severity.",
     ["Autosomal dominant: every generation, 50%.", "Autosomal recessive: siblings, 1 in 4.", "X-linked recessive: males, no male-to-male transmission.", "X-linked dominant: all daughters of an affected father.", "Mitochondrial: from the mother to all children."],
     terms=["Autosomal dominant", "Autosomal recessive", "X-linked recessive", "X-linked dominant", "Mitochondrial", "no male-to-male transmission", "1 in 4"],
     cols=3, rows=2, cover=True, rowH=104,
     blocks=[{"label": "Autosomal dominant", "col": 0, "row": 0, "note": "vertical; 50% per child; Huntington's", "colour": "a1"},
             {"label": "Autosomal recessive", "col": 1, "row": 0, "note": "horizontal; carriers; 1 in 4; CF", "colour": "a3"},
             {"label": "X-linked recessive", "col": 2, "row": 0, "note": "males; no male-to-male; haemophilia", "colour": "a5"},
             {"label": "X-linked dominant", "col": 0, "row": 1, "note": "father → all daughters, no sons", "colour": "a4"},
             {"label": "Mitochondrial", "col": 1, "row": 1, "note": "mother → all children; heteroplasmy", "colour": "a2"},
             {"label": "Multifactorial", "col": 2, "row": 1, "note": "many variants + environment", "colour": "muted"}])

B.mk("u01-16", "med-dose-response", "graph", "Agonists, partial agonists and antagonists",
     "A competitive antagonist shifts the curve right but enough agonist still reaches the maximum. A partial agonist can't reach the maximum at any dose.",
     "Log dose–response curves. A full agonist rises to 100% with its EC₅₀ at log dose 0. With a competitive antagonist present the same curve is shifted right by one log unit, reaching the same maximum. A partial agonist with the same EC₅₀ levels off at 50%.",
     ["Potency: the EC₅₀, further left is more potent.", "Efficacy: the maximum, Emax.", "A competitive antagonist shifts the curve right without lowering the maximum.", "A partial agonist has a lower maximum, whatever the dose."],
     terms=["EC₅₀", "Emax", "full agonist", "partial agonist", "competitive reversible antagonist", "to the right", "potency"],
     labelHalo=True, range={"x": [-3, 3.5], "y": [0, 110]}, ticks=[[-2, -1, 0, 1, 2, 3], [25, 50, 75, 100]], grid=[1, 25], height=[330, 320], xLabelBelow=True,
     axisLabels=["log dose", "response (% of maximum)"],
     curves=[{"expr": "100/(1+10^(-x))", "colour": "a1", "width": 3.2, "label": "full agonist", "labelAt": [-2.9, 30]},
             {"expr": "100/(1+10^(-(x-1)))", "colour": "a4", "width": 3.2, "dash": "8 5", "label": "+ competitive antagonist", "labelAt": [1.3, 20]},
             {"expr": "50/(1+10^(-x))", "colour": "a5", "width": 3.2, "label": "partial agonist", "labelAt": [1.9, 58]}],
     marks=[{"y": 50, "label": "50%: EC₅₀"}],
     checks=[{"type": "value", "expr": "100/(1+10^(-x))", "x": 0, "between": [49.9, 50.1], "name": "full agonist EC₅₀ at log dose 0"},
             {"type": "value", "expr": "100/(1+10^(-(x-1)))", "x": 1, "between": [49.9, 50.1], "name": "antagonist shifts EC₅₀ one log unit right"},
             {"type": "value", "expr": "100/(1+10^(-(x-1)))", "x": 3.5, "between": [99, 100], "name": "enough agonist still reaches the maximum"},
             {"type": "value", "expr": "50/(1+10^(-x))", "x": 3.5, "between": [49.9, 50.1], "name": "partial agonist plateaus at 50%"}])

B.mk("u01-16", "med-receptor-families", "blocks", "Four receptor families, from milliseconds to hours",
     "The receptor type explains how fast a drug acts: a benzodiazepine within seconds, a steroid over hours.",
     "Four boxes in order of speed: ligand-gated ion channels, milliseconds (nicotinic, GABA-A); G protein-coupled receptors, seconds (β-adrenoceptors, opioid, muscarinic), the largest family of drug targets; kinase-linked receptors, minutes to hours (insulin); nuclear receptors, hours (steroid, thyroid). Beneath: enzymes, transporters and ion channels are also targets.",
     ["Ligand-gated ion channels: milliseconds.", "G protein-coupled receptors: seconds; largest family of targets.", "Kinase-linked receptors: minutes to hours.", "Nuclear receptors: hours.", "Also enzymes, transporters and ion channels."],
     terms=["Ligand-gated ion channels", "G protein-coupled receptors", "Kinase-linked receptors", "Nuclear receptors", "milliseconds", "largest family of drug targets", "enzymes", "transporters"],
     cols=4, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Ligand-gated channels", "col": 0, "row": 0, "note": "ms: nicotinic, GABA-A", "colour": "a1"},
             {"label": "GPCRs", "col": 1, "row": 0, "note": "seconds: β, opioid, muscarinic", "colour": "a3"},
             {"label": "Kinase-linked", "col": 2, "row": 0, "note": "minutes–hours: insulin", "colour": "a4"},
             {"label": "Nuclear receptors", "col": 3, "row": 0, "note": "hours: steroid, thyroid", "colour": "a5"},
             {"label": "Also: enzymes (ACE inhibitors, statins) · transporters (SSRIs, digoxin) · ion channels (CCBs)", "col": 0, "row": 1, "cs": 4, "colour": "muted"}])

B.mk("u01-17", "med-half-life", "graph", "Elimination after a single dose",
     "With first-order kinetics a constant fraction is removed per unit time: half each half-life, so after 4 half-lives about 6% remains.",
     "A curve of plasma concentration after a single dose, starting at 100% and halving every half-life: 50% at 1, 25% at 2, 12.5% at 3 and about 6% at 4 half-lives.",
     ["First-order kinetics: half is removed each half-life.", "After 4 half-lives, (1/2)⁴ = 1/16, about 6%, remains.", "t½ = 0.693 × Vd / CL."],
     terms=["half-life", "first-order kinetics", "1/16", "t½ = 0.693 × Vd / CL"],
     labelHalo=True, range={"x": [0, 5.5], "y": [0, 110]}, ticks=[[1, 2, 3, 4, 5], [25, 50, 75, 100]], grid=[1, 25], height=[320, 300], xLabelBelow=True,
     axisLabels=["time (half-lives)", "plasma concentration (% of peak)"],
     curves=[{"expr": "100*0.5^x", "colour": "a1", "width": 3.2}],
     points=[{"x": 1, "y": 50, "label": "50%"}, {"x": 2, "y": 25, "label": "25%"}, {"x": 3, "y": 12.5, "label": "12.5%"}, {"x": 4, "y": 6.25, "label": "≈ 6%", "dy": -16}],
     checks=[{"type": "value", "expr": "100*0.5^x", "x": 1, "between": [49.9, 50.1], "name": "half remains after one half-life"},
             {"type": "value", "expr": "100*0.5^x", "x": 4, "between": [6.2, 6.3], "name": "1/16 remains after four half-lives"}])

B.mk("u01-17", "med-bioavailability", "blocks", "Bioavailability and first-pass metabolism",
     "Glyceryl trinitrate is given under the tongue because swallowing it would send it through the liver first.",
     "A chain of boxes: an oral dose; incomplete absorption from the gut; first-pass metabolism in the gut wall and liver via the portal vein; the fraction reaching the systemic circulation, F. Beside it: intravenous gives F of 100%; sublingual and rectal routes partly bypass the portal circulation.",
     ["Bioavailability (F): the fraction reaching the systemic circulation unchanged.", "Intravenous: 100%.", "First-pass metabolism in gut wall and liver.", "Sublingual GTN bypasses the portal circulation."],
     terms=["Bioavailability", "first-pass metabolism", "Glyceryl trinitrate", "sublingually", "portal"],
     cols=4, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Oral dose", "col": 0, "row": 0, "colour": "a1"}, {"label": "Gut absorption", "col": 1, "row": 0, "note": "often incomplete", "colour": "a3"},
             {"label": "First pass", "col": 2, "row": 0, "note": "gut wall, liver (portal vein)", "colour": "bad"}, {"label": "Systemic: F", "col": 3, "row": 0, "note": "fraction unchanged", "colour": "good"},
             {"label": "IV: F = 100%", "col": 0, "row": 1, "cs": 2, "colour": "a5"}, {"label": "Sublingual GTN skips the portal circulation", "col": 2, "row": 1, "cs": 2, "colour": "a4"}])

B.reuse("u01-01", "bio-organelles-al", "Eukaryotic organelles close up")
B.reuse("u01-01", "bio-cell-cycle", "The cell cycle and its checkpoints")
B.reuse("u01-02", "bio-resting-potential-al", "How the resting potential is set up")
B.reuse("u01-03", "bio-negative-feedback", "Negative feedback")
B.reuse("u01-06", "bio-apoptosis-necrosis", "Apoptosis or necrosis?")
B.reuse("u01-07", "bio-inflammation", "Acute inflammation")
B.reuse("u01-10", "bio-tumour-progression", "From one mutated cell to metastasis")
B.reuse("u01-11", "bio-oncogene-al", "Oncogenes and tumour suppressor genes")
B.reuse("u01-13", "bio-immune-response", "Primary and secondary immune responses")
B.reuse("u01-13", "bio-clonal-selection", "Clonal selection")
B.reuse("u01-15", "bio-pedigree-xlinked", "X-linked recessive pedigree")
B.reuse("u01-15", "bio-pedigree-recessive", "Autosomal recessive pedigree")
B.reuse("u01-16", "nurs-drug-targets", "Drug targets")
B.reuse("u01-17", "nurs-steady-state", "Regular doses build up to a steady state")
B.reuse("u01-17", "nurs-metabolism-phases", "How the liver metabolises drugs")
B.reuse("u01-17", "nurs-inducers-inhibitors", "Enzyme inducers and inhibitors")
B.save()
