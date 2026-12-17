"""Nursing school 2, anatomy and physiology. Most systems reuse the checked biology diagrams (placed with `also`);
the clinical diagrams are drawn here."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u02")
for lid, d, shows in [
    ("u02-03", "bio-negative-feedback", "a negative feedback loop"),
    ("u02-06", "bio-sarcomere", "the sarcomere shortening as filaments slide"),
    ("u02-06", "bio-elbow-joint", "biceps and triceps as an antagonistic pair"),
    ("u02-07", "bio-action-potential", "an action potential"),
    ("u02-07", "bio-gcse-reflex-arc", "a reflex arc"),
    ("u02-10", "bio-gcse-heart-path", "the route of blood through the heart"),
    ("u02-10", "bio-gcse-double-circulation", "the double circulation"),
    ("u02-11", "bio-gcse-blood-components", "what blood is made of"),
    ("u02-11", "bio-gcse-blood-vessels", "artery, vein and capillary"),
    ("u02-12", "bio-airway", "the path of air to the alveoli"),
    ("u02-13", "bio-oxygen-dissociation", "the oxygen dissociation curve and the Bohr shift"),
    ("u02-14", "bio-gut", "the path of food through the gut"),
    ("u02-15", "bio-gcse-insulin-glucagon", "insulin and glucagon"),
    ("u02-16", "bio-gcse-kidney-steps", "how the kidneys make urine"),
    ("u02-18", "bio-gcse-endocrine-glands", "where the endocrine glands are"),
    ("u02-19", "bio-menstrual-cycle", "the menstrual cycle hormones"),
    ("u02-20", "bio-inflammation", "acute inflammation"),
    ("u02-20", "bio-immune-response", "primary and secondary immune responses"),
    ("u02-22", "bio-gcse-adh-feedback", "ADH and water balance"),
    ("u02-25", "bio-thermoregulation", "keeping core temperature near 37 °C"),
    ("u02-29", "bio-gram-walls", "Gram-positive and Gram-negative walls"),
    ("u02-30", "bio-pedigree-recessive", "an autosomal recessive pedigree"),
]:
    B.reuse(lid, d, shows)
B.mk("u02-01", "nurs-direction-pairs", "blocks", "Directional terms come in pairs",
     "Every term assumes the anatomical position, and left and right are always the patient's. Precise terms make records safe: \"distal to the elbow\" says exactly where.",
     "Five pairs of opposite terms: superior, towards the head, and inferior, towards the feet; anterior, front, and posterior, back; medial, towards the midline, and lateral, away from it; proximal, nearer the limb's attachment, and distal, further away; superficial, towards the surface, and deep.",
     ["Superior (towards the head) and inferior (towards the feet).", "Anterior or ventral (front) and posterior or dorsal (back).", "Medial (towards the midline) and lateral (away from it).",
      "Proximal (nearer where the limb attaches) and distal (further away): a forearm wound is distal to the elbow.", "Superficial (towards the surface) and deep."],
     terms=["Superior", "inferior", "Anterior", "posterior", "Medial", "lateral", "Proximal", "distal", "Superficial", "deep", "anatomical position"],
     cols=2, rows=5, cover=True, rowH=58, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "Superior", "col": 0, "row": 0, "note": "towards the head", "colour": "a1"}, {"label": "Inferior", "col": 1, "row": 0, "note": "towards the feet", "colour": "a1"},
             {"label": "Anterior", "col": 0, "row": 1, "note": "front (ventral)", "colour": "a4"}, {"label": "Posterior", "col": 1, "row": 1, "note": "back (dorsal)", "colour": "a4"},
             {"label": "Medial", "col": 0, "row": 2, "note": "towards the midline", "colour": "a5"}, {"label": "Lateral", "col": 1, "row": 2, "note": "away from the midline", "colour": "a5"},
             {"label": "Proximal", "col": 0, "row": 3, "note": "nearer the limb's attachment", "colour": "a3"}, {"label": "Distal", "col": 1, "row": 3, "note": "further away: wrist is distal to elbow", "colour": "a3"},
             {"label": "Superficial", "col": 0, "row": 4, "note": "towards the surface", "colour": "a2"}, {"label": "Deep", "col": 1, "row": 4, "note": "away from the surface", "colour": "a2"}])

B.mk("u02-01", "nurs-body-planes", "blocks", "Three body planes",
     "Each plane cuts the body a different way. Most CT images are transverse slices.",
     "Three boxes. Sagittal: divides the body into left and right parts; the midsagittal plane into equal halves. Coronal or frontal: divides it into anterior and posterior parts. Transverse or horizontal: divides it into superior and inferior parts, the plane of most CT images.",
     ["Sagittal: left and right parts (midsagittal: equal halves).", "Coronal (frontal): anterior and posterior parts.", "Transverse (horizontal): superior and inferior parts; most CT images."],
     terms=["Sagittal", "midsagittal", "Coronal", "Transverse", "CT images"],
     cols=3, rows=1, cover=True, rowH=96, expect=["Sagittal", "Coronal", "Transverse"],
     blocks=[{"label": "Sagittal", "col": 0, "row": 0, "note": "left | right (midsagittal: equal halves)", "colour": "a1"},
             {"label": "Coronal", "col": 1, "row": 0, "note": "front | back", "colour": "a4"},
             {"label": "Transverse", "col": 2, "row": 0, "note": "upper | lower: most CT slices", "colour": "a5"}])

B.mk("u02-02", "nurs-membrane-transport", "blocks", "Four ways across a membrane",
     "Two questions sort them: does the substance move down its concentration gradient, and does it need energy? Only active transport goes against the gradient, using ATP.",
     "Four boxes. Diffusion: down the gradient, no energy, such as oxygen and carbon dioxide in the lungs. Osmosis: water moves towards the higher solute concentration. Facilitated diffusion: down the gradient through carrier or channel proteins, such as glucose. Active transport: against the gradient using ATP, such as the sodium-potassium pump.",
     ["Diffusion: down a gradient, no energy: oxygen and carbon dioxide in the lungs.", "Osmosis: water across a semi-permeable membrane towards higher solute concentration.",
      "Facilitated diffusion: down a gradient through carrier or channel proteins: glucose.", "Active transport: against a gradient, using ATP: the sodium-potassium pump."],
     terms=["Diffusion", "Osmosis", "Facilitated diffusion", "Active transport", "ATP", "sodium-potassium pump", "semi-permeable"],
     cols=2, rows=2, cover=True, rowH=80, expect=["Diffusion", "Osmosis", "Facilitated diffusion", "Active transport"],
     blocks=[{"label": "Diffusion", "col": 0, "row": 0, "note": "down the gradient; no energy: O₂ and CO₂", "colour": "a4"},
             {"label": "Osmosis", "col": 1, "row": 0, "note": "water, towards higher solute concentration", "colour": "a1"},
             {"label": "Facilitated diffusion", "col": 0, "row": 1, "note": "down the gradient via proteins: glucose", "colour": "a5"},
             {"label": "Active transport", "col": 1, "row": 1, "note": "against the gradient, uses ATP: Na⁺/K⁺ pump", "colour": "a3"}])

B.mk("u02-02", "nurs-tissue-types", "blocks", "The four tissue types",
     "Tissues differ in how well they regenerate: epithelium and liver regenerate well; cardiac muscle and most neurones hardly at all, so a heart attack or stroke leaves scar.",
     "Four boxes. Epithelial: covers surfaces and lines cavities, such as skin, gut and airways. Connective: supports and binds, such as bone, cartilage, tendons, fat and blood. Muscle: skeletal, cardiac and smooth. Nervous: neurones and glial cells.",
     ["Epithelial: skin, gut lining, airways.", "Connective: bone, cartilage, tendons, adipose tissue, blood.", "Muscle: skeletal, cardiac, smooth.", "Nervous: neurones and glial cells."],
     terms=["Epithelial", "Connective", "Muscle", "Nervous", "glial", "regenerate"],
     cols=4, rows=1, cover=True, rowH=104, expect=["Epithelial", "Connective", "Muscle", "Nervous"],
     blocks=[{"label": "Epithelial", "col": 0, "row": 0, "note": "covers and lines: skin, gut, airways", "colour": "a1"},
             {"label": "Connective", "col": 1, "row": 0, "note": "supports: bone, tendon, fat, blood", "colour": "a3"},
             {"label": "Muscle", "col": 2, "row": 0, "note": "skeletal, cardiac, smooth", "colour": "a2"},
             {"label": "Nervous", "col": 3, "row": 0, "note": "neurones and glial cells", "colour": "a5"}])

B.mk("u02-04", "nurs-skin-layers", "layers", "The layers of the skin",
     "Pressure, friction and moisture damage these layers from the outside in. The deeper the damage, the slower the healing.",
     "Three stacked layers from the surface down: epidermis, avascular stratified epithelium with keratin, melanocytes and Langerhans cells; dermis, collagen and elastin with blood vessels, nerves, hair follicles and glands; hypodermis, fat and connective tissue that insulates, cushions and anchors.",
     ["Epidermis: stratified squamous epithelium, no blood vessels; keratin; melanocytes and Langerhans cells.", "Dermis: collagen, elastin, blood vessels, nerves, receptors, hair follicles, sweat and sebaceous glands.",
      "Hypodermis: adipose and connective tissue: insulates, cushions, anchors."],
     terms=["Epidermis", "Dermis", "Hypodermis", "keratin", "melanocytes", "collagen", "sebaceous", "adipose"],
     shape="stack", count=3, expect=["Epidermis", "Dermis", "Hypodermis"], arrowLabel="deeper",
     items=[{"label": "Epidermis", "detail": "no blood vessels; keratin; melanocytes", "colour": "a3"},
            {"label": "Dermis", "detail": "collagen, vessels, nerves, glands, follicles", "colour": "a2"},
            {"label": "Hypodermis", "detail": "fat: insulates, cushions, anchors", "colour": "a5"}])

B.mk("u02-05", "nurs-fracture-healing", "process", "How a fracture heals",
     "Healing takes weeks to months and is slowed by smoking, poor nutrition, diabetes, steroids and movement at the fracture site.",
     "A chain of four stages: haematoma, a blood clot forms at the break; soft callus, fibrous tissue and cartilage bridge the gap; hard callus, new bone replaces it; remodelling, osteoclasts and osteoblasts reshape the bone.",
     ["Haematoma: a clot forms at the break.", "Soft callus: fibrous tissue and cartilage bridge the gap.", "Hard callus: woven bone replaces it.", "Remodelling: osteoclasts and osteoblasts reshape the bone."],
     terms=["haematoma", "soft callus", "hard callus", "remodelling", "osteoblasts", "osteoclasts"],
     kind="chain", expect=["Haematoma", "Soft callus", "Hard callus", "Remodelling"],
     steps=[{"label": "Haematoma", "note": "clot at the break"}, {"label": "Soft callus", "note": "fibrous tissue, cartilage"},
            {"label": "Hard callus", "note": "new bone"}, {"label": "Remodelling", "note": "osteoclasts and osteoblasts"}])

B.mk("u02-05", "nurs-joint-types", "blocks", "Three kinds of joint",
     "Joints are classed by how much they move. Synovial joints move freely, and their cartilage and fluid are what arthritis damages.",
     "Three boxes. Fibrous: immovable, such as skull sutures. Cartilaginous: slightly movable, such as intervertebral discs. Synovial: freely movable, with cartilage, a capsule and synovial fluid: hinge (elbow, knee), ball and socket (hip, shoulder), pivot (top of the neck).",
     ["Fibrous: immovable: skull sutures.", "Cartilaginous: slightly movable: intervertebral discs.", "Synovial: freely movable: hinge (elbow, knee), ball and socket (hip, shoulder), pivot (first two neck vertebrae)."],
     terms=["Fibrous", "cartilaginous", "synovial", "hinge", "ball and socket", "pivot", "skull sutures", "intervertebral discs"],
     cols=3, rows=1, cover=True, rowH=90, expect=["Fibrous", "Cartilaginous", "Synovial"],
     blocks=[{"label": "Fibrous", "col": 0, "row": 0, "note": "immovable: skull sutures", "colour": "a5"},
             {"label": "Cartilaginous", "col": 1, "row": 0, "note": "slightly movable: intervertebral discs", "colour": "a4"},
             {"label": "Synovial", "col": 2, "row": 0, "note": "free: hinge (knee), ball and socket (hip), pivot (neck)", "colour": "a1"}])

B.mk("u02-08", "nurs-brain-regions", "blocks", "What each brain region does",
     "Knowing the regions explains the signs: a left-sided stroke can affect the right side of the body and language, and brainstem compression threatens breathing and consciousness.",
     "Seven boxes: frontal lobe, planning, personality and voluntary movement; parietal lobe, sensation and spatial awareness; temporal lobe, hearing, memory and language comprehension; occipital lobe, vision; cerebellum, coordination and balance; brainstem, breathing, heart rate, blood pressure and consciousness; hypothalamus, temperature, thirst, hunger and the pituitary.",
     ["Frontal: planning, personality, voluntary movement.", "Parietal: sensation, spatial awareness.", "Temporal: hearing, memory, language comprehension (left in most people).", "Occipital: vision.",
      "Cerebellum: coordination, balance, fine movement.", "Brainstem: breathing, heart rate, blood pressure, consciousness.", "Hypothalamus: temperature, thirst, hunger, pituitary control.", "Each hemisphere mainly controls the opposite side."],
     terms=["frontal", "parietal", "temporal", "occipital", "Cerebellum", "Brainstem", "Hypothalamus", "opposite"],
     cols=4, rows=2, cover=True, rowH=92,
     expect=["Frontal", "Parietal", "Temporal", "Occipital", "Cerebellum", "Brainstem", "Hypothalamus", "Each side: the opposite body"],
     blocks=[{"label": "Frontal", "col": 0, "row": 0, "note": "planning, personality, movement", "colour": "a1"},
             {"label": "Parietal", "col": 1, "row": 0, "note": "sensation, spatial awareness", "colour": "a4"},
             {"label": "Temporal", "col": 2, "row": 0, "note": "hearing, memory, language", "colour": "a5"},
             {"label": "Occipital", "col": 3, "row": 0, "note": "vision", "colour": "a3"},
             {"label": "Cerebellum", "col": 0, "row": 1, "note": "coordination, balance", "colour": "a2"},
             {"label": "Brainstem", "col": 1, "row": 1, "note": "breathing, heart rate, consciousness", "colour": "bad"},
             {"label": "Hypothalamus", "col": 2, "row": 1, "note": "temperature, thirst, pituitary", "colour": "a4"},
             {"label": "Each side: the opposite body", "col": 3, "row": 1, "note": "left stroke, right-sided weakness", "colour": "muted"}])

B.mk("u02-09", "nurs-ans-compare", "blocks", "Sympathetic and parasympathetic",
     "Most organs receive both, and the balance sets their activity. The signs of sympathetic activation (fast pulse, pale clammy skin, big pupils) are seen in pain, fear, hypoglycaemia, shock and sepsis.",
     "Two columns. Sympathetic, fight or flight, mainly noradrenaline: faster heart, dilated pupils and airways, constricted vessels, higher glucose, slower gut and bladder. Parasympathetic, rest and digest, acetylcholine via the vagus nerve: slower heart, constricted pupils, more gut movement and secretions, bladder emptying.",
     ["Sympathetic (\"fight or flight\"): noradrenaline; heart faster and stronger; pupils and bronchioles dilate; most vessels constrict; glucose rises; digestion and bladder emptying slow.",
      "Parasympathetic (\"rest and digest\"): acetylcholine, much via the vagus nerve; heart slows; pupils constrict; gut movement and secretions increase; bladder empties."],
     terms=["Sympathetic", "Parasympathetic", "fight or flight", "rest and digest", "noradrenaline", "acetylcholine", "vagus nerve", "bronchioles"],
     cols=2, rows=1, cover=True, rowH=108, expect=["Sympathetic: fight or flight", "Parasympathetic: rest and digest"],
     blocks=[{"label": "Sympathetic: fight or flight", "col": 0, "row": 0, "note": "noradrenaline · heart faster · pupils and airways dilate · vessels constrict · glucose up · gut and bladder slow", "colour": "a3"},
             {"label": "Parasympathetic: rest and digest", "col": 1, "row": 0, "note": "acetylcholine via the vagus · heart slower · pupils constrict · gut moves · bladder empties", "colour": "a4"}])

B.mk("u02-09", "nurs-ans-receptors", "blocks", "Receptors and the medicines that act on them",
     "Knowing the receptor predicts the side effect: a non-selective beta-blocker also blocks beta-2 in the airways, so it can cause bronchospasm in asthma.",
     "Four boxes. Beta-1, mainly in the heart: beta-blockers such as bisoprolol slow it. Beta-2, mainly in the airways: agonists such as salbutamol dilate them, with tremor and fast heart rate. Alpha-1, in vessel walls: constricts vessels. Muscarinic, parasympathetic targets: antimuscarinics such as atropine or hyoscine speed the heart and dry secretions, causing dry mouth, constipation, retention and confusion.",
     ["Beta-1 (heart): beta-blockers (bisoprolol) slow it and lower BP.", "Beta-2 (airways): salbutamol dilates them; tremor, tachycardia. Non-selective beta-blockers can cause bronchospasm.",
      "Alpha-1 (vessel walls): vasoconstriction.", "Muscarinic (acetylcholine): antimuscarinics (atropine, hyoscine): faster heart, fewer secretions; dry mouth, constipation, retention, confusion."],
     terms=["Beta-1", "beta-2", "alpha-1", "muscarinic", "bisoprolol", "salbutamol", "atropine", "hyoscine", "bronchospasm"],
     cols=2, rows=2, cover=True, rowH=80, expect=["Beta-1: heart", "Beta-2: airways", "Alpha-1: vessel walls", "Muscarinic"],
     blocks=[{"label": "Beta-1: heart", "col": 0, "row": 0, "note": "bisoprolol blocks: slower heart, lower BP", "colour": "a1"},
             {"label": "Beta-2: airways", "col": 1, "row": 0, "note": "salbutamol stimulates: airways open; tremor", "colour": "a4"},
             {"label": "Alpha-1: vessel walls", "col": 0, "row": 1, "note": "stimulation constricts vessels", "colour": "a5"},
             {"label": "Muscarinic", "col": 1, "row": 1, "note": "atropine, hyoscine block: dry mouth, retention, confusion", "colour": "a3"}])

B.mk("u02-17", "nurs-micturition", "process", "Passing urine: the micturition reflex",
     "Brain or spinal cord damage, medicines such as antimuscarinics and opioids, and constipation can all disrupt this reflex, causing retention or incontinence.",
     "A chain of four steps: the bladder fills and stretch receptors signal; the urge usually begins at about 150 to 300 mL; the brain allows the reflex when it is convenient; the detrusor contracts under parasympathetic control and the sphincters relax.",
     ["Bladder fills; stretch receptors signal to the spinal cord and brain.", "Urge usually starts at about 150–300 mL; capacity about 400–600 mL.",
      "The brain allows the reflex when convenient.", "Detrusor contracts (parasympathetic); sphincters relax."],
     terms=["stretch receptors", "150–300 mL", "detrusor", "parasympathetic", "sphincters", "400–600 mL"],
     kind="chain", expect=["Filling", "Urge", "Brain allows", "Voiding"],
     steps=[{"label": "Filling", "note": "stretch receptors signal"}, {"label": "Urge", "note": "from about 150–300 mL"},
            {"label": "Brain allows", "note": "when convenient"}, {"label": "Voiding", "note": "detrusor contracts; sphincters relax"}])
B.reuse("u02-17", "nurs-incontinence-types", "Four types of urinary incontinence")

B.mk("u02-21", "nurs-lymph-pathway", "process", "The route lymph takes",
     "Several litres of fluid a day leave the capillaries and aren't reabsorbed directly. If this route is blocked, by surgery or radiotherapy to nodes for example, lymphoedema follows.",
     "A chain of four steps: lymphatic capillaries collect excess tissue fluid as lymph; vessels with valves carry it, helped by muscles and breathing; lymph nodes filter it and present antigens to lymphocytes; the thoracic and right lymphatic ducts return it to the veins near the heart.",
     ["Lymphatic capillaries collect excess tissue fluid: lymph.", "Lymphatic vessels with valves carry it, helped by muscle movement and breathing.",
      "Lymph nodes filter it; lymphocytes meet antigens.", "The thoracic duct and right lymphatic duct return it to veins near the heart."],
     terms=["Lymphatic capillaries", "Lymphatic vessels", "valves", "Lymph nodes", "thoracic duct", "Lymphoedema"],
     kind="chain", expect=["Capillaries", "Vessels", "Nodes", "Ducts to veins"],
     steps=[{"label": "Capillaries", "note": "collect excess tissue fluid"}, {"label": "Vessels", "note": "valves; muscles and breathing"},
            {"label": "Nodes", "note": "filter; lymphocytes"}, {"label": "Ducts to veins", "note": "thoracic duct, near the heart"}])

B.mk("u02-23", "nurs-sodium-potassium", "blocks", "Sodium and potassium: low, normal, high",
     "Reference ranges vary between laboratories. A very abnormal potassium is an emergency even if the patient looks well, though a haemolysed sample can falsely raise it.",
     "A table with two rows. Sodium, mainly extracellular, normal about 135 to 145 mmol/L: low causes confusion, headache and seizures and must be corrected slowly; high, usually water loss, causes thirst and confusion. Potassium, mainly intracellular, normal about 3.5 to 5.3 mmol/L: low causes weakness, cramps and arrhythmias; high causes dangerous arrhythmias, often with few symptoms.",
     ["Sodium, normal about 135–145 mmol/L. Low: confusion, headache, nausea, seizures; correct slowly. High: usually water loss; thirst, confusion.",
      "Potassium, normal about 3.5–5.3 mmol/L. Low: weakness, cramps, constipation, arrhythmias. High: dangerous arrhythmias, few symptoms; check for haemolysis."],
     terms=["135–145 mmol/L", "3.5–5.3 mmol/L", "Hyponatraemia", "Hypernatraemia", "Hypokalaemia", "Hyperkalaemia", "haemolysed", "extracellular", "intracellular"],
     cols=3, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Low sodium", "col": 0, "row": 0, "note": "confusion, headache, seizures; correct slowly", "colour": "a1"},
             {"label": "Sodium 135–145", "col": 1, "row": 0, "note": "mmol/L; outside cells", "colour": "good"},
             {"label": "High sodium", "col": 2, "row": 0, "note": "water loss: thirst, confusion", "colour": "a3"},
             {"label": "Low potassium", "col": 0, "row": 1, "note": "weakness, cramps, arrhythmias", "colour": "a1"},
             {"label": "Potassium 3.5–5.3", "col": 1, "row": 1, "note": "mmol/L; inside cells", "colour": "good"},
             {"label": "High potassium", "col": 2, "row": 1, "note": "arrhythmias, arrest; few symptoms", "colour": "bad"}])

B.mk("u02-24", "nurs-ph-defences", "layers", "Three lines of defence for blood pH",
     "Each defence is slower but more powerful than the one before. Blood pH is normally kept at about 7.35 to 7.45.",
     "Three stacked defences from fastest to slowest: buffers, especially bicarbonate, within seconds; the lungs, changing how much carbon dioxide is breathed off, within minutes; the kidneys, excreting hydrogen ions and making bicarbonate, over hours to days.",
     ["Buffers (bicarbonate): seconds.", "Lungs: minutes: faster, deeper breathing blows off CO2.", "Kidneys: hours to days: excrete H⁺; reabsorb or make bicarbonate.", "Normal pH: about 7.35–7.45."],
     terms=["Buffers", "bicarbonate", "Lungs", "carbon dioxide", "Kidneys", "hours to days", "7.35–7.45"],
     shape="stack", count=3, expect=["Buffers", "Lungs", "Kidneys"], arrowLabel="slower, stronger",
     items=[{"label": "Buffers", "detail": "seconds: bicarbonate mops up H⁺", "colour": "a4"},
            {"label": "Lungs", "detail": "minutes: breathe off or keep CO₂", "colour": "a1"},
            {"label": "Kidneys", "detail": "hours to days: excrete H⁺, make bicarbonate", "colour": "a5"}])

B.mk("u02-24", "nurs-acid-base-disturbances", "blocks", "Four acid-base disturbances",
     "The cause is either breathing (respiratory) or everything else (metabolic). The other system compensates: in diabetic ketoacidosis, deep fast Kussmaul breathing blows off CO2.",
     "A two-by-two grid. Respiratory acidosis: CO2 retained by under-breathing, such as opioid toxicity or severe COPD. Respiratory alkalosis: CO2 blown off by over-breathing, such as anxiety, pain or pulmonary embolism. Metabolic acidosis: acid gained or bicarbonate lost, such as DKA, lactic acidosis or kidney failure. Metabolic alkalosis: acid lost or bicarbonate gained, such as prolonged vomiting.",
     ["Respiratory acidosis: CO2 retained: opioid toxicity, exhaustion, severe COPD.", "Respiratory alkalosis: CO2 blown off: anxiety, pain, early sepsis, PE.",
      "Metabolic acidosis: acid gained or bicarbonate lost: DKA, lactic acidosis, kidney failure, severe diarrhoea.", "Metabolic alkalosis: acid lost or bicarbonate gained: prolonged vomiting, some diuretics."],
     terms=["Respiratory acidosis", "Respiratory alkalosis", "Metabolic acidosis", "Metabolic alkalosis", "Kussmaul", "opioid", "vomiting", "diabetic ketoacidosis"],
     cols=2, rows=2, cover=True, rowH=82, expect=["Respiratory acidosis", "Respiratory alkalosis", "Metabolic acidosis", "Metabolic alkalosis"],
     blocks=[{"label": "Respiratory acidosis", "col": 0, "row": 0, "note": "CO₂ kept: opioids, exhaustion, COPD", "colour": "a3"},
             {"label": "Respiratory alkalosis", "col": 1, "row": 0, "note": "CO₂ blown off: anxiety, pain, PE", "colour": "a1"},
             {"label": "Metabolic acidosis", "col": 0, "row": 1, "note": "acid gained: DKA, lactate, kidney failure", "colour": "a3"},
             {"label": "Metabolic alkalosis", "col": 1, "row": 1, "note": "acid lost: prolonged vomiting", "colour": "a1"}])

B.mk("u02-26", "nurs-pain-pathway", "process", "From injury to pain",
     "Pain can be changed at every step, which is why different analgesics work in different places: NSAIDs at the site, local anaesthetics on the nerve, opioids in the spinal cord and brain.",
     "A chain of four steps: transduction, nociceptors respond to damage and chemicals such as prostaglandins; transmission, along fast A-delta and slow C fibres to the spinal cord and brain; perception, the brain interprets it, shaped by emotion and expectation; modulation, the brain and cord dampen or amplify it, for example with endorphins.",
     ["Transduction: nociceptors respond to heat, pressure, prostaglandins, bradykinin. NSAIDs act here.", "Transmission: A-delta (sharp) and C fibres (dull) to the cord and brain. Local anaesthetics block it.",
      "Perception: the brain interprets, shaped by attention, emotion, memory, culture.", "Modulation: endorphins and gate control dampen or amplify. Opioids act here."],
     terms=["Transduction", "nociceptors", "prostaglandins", "Transmission", "A-delta", "C fibres", "Perception", "Modulation", "endorphins", "gate control", "NSAIDs", "Opioids", "Local anaesthetics"],
     kind="chain", expect=["Transduction", "Transmission", "Perception", "Modulation"],
     steps=[{"label": "Transduction", "note": "nociceptors; NSAIDs act here"}, {"label": "Transmission", "note": "A-delta and C fibres; local anaesthetics"},
            {"label": "Perception", "note": "brain: emotion, memory, culture"}, {"label": "Modulation", "note": "endorphins, gate; opioids"}])

B.mk("u02-26", "nurs-pain-types", "blocks", "Three mechanisms of pain",
     "The mechanism guides treatment: neuropathic pain responds poorly to standard analgesics, so some antidepressants and anticonvulsants are used.",
     "Three boxes. Nociceptive: tissue damage or inflammation, such as a fracture or surgical wound. Neuropathic: damage to the nervous system, often burning, shooting or electric, such as diabetic neuropathy or shingles. Nociplastic: altered pain processing without clear damage, as in fibromyalgia.",
     ["Nociceptive: tissue damage or inflammation: fracture, surgical wound.", "Neuropathic: nerve damage; burning, shooting, electric: diabetic neuropathy, shingles.", "Nociplastic: altered processing without clear damage: fibromyalgia."],
     terms=["Nociceptive", "Neuropathic", "Nociplastic", "burning, shooting or electric", "fibromyalgia", "diabetic neuropathy", "antidepressants and anticonvulsants"],
     cols=3, rows=1, cover=True, rowH=90, expect=["Nociceptive", "Neuropathic", "Nociplastic"],
     blocks=[{"label": "Nociceptive", "col": 0, "row": 0, "note": "tissue damage: fracture, wound", "colour": "a3"},
             {"label": "Neuropathic", "col": 1, "row": 0, "note": "nerve damage: burning, shooting; shingles", "colour": "a5"},
             {"label": "Nociplastic", "col": 2, "row": 0, "note": "altered processing: fibromyalgia", "colour": "a4"}])

B.mk("u02-27", "nurs-older-age-changes", "radial", "How the body changes in older age",
     "These changes reduce reserve, so illness presents differently: infection may show as confusion, falls or reduced mobility, with no fever. New confusion or falls are never \"just age\".",
     "Older age in the centre with six system changes: cardiovascular, stiffer arteries and postural hypotension; respiratory, weaker cough and pneumonia risk; renal, lower function so medicines accumulate; musculoskeletal, sarcopenia and bone loss; skin, thinner and slower to heal; immune, atypical presentation without fever.",
     ["Cardiovascular: stiffer arteries, higher systolic pressure, postural hypotension.", "Respiratory: less elastic lungs, weaker cough; pneumonia risk.", "Renal: lower function; medicines accumulate; less thirst.",
      "Musculoskeletal: sarcopenia, bone loss.", "Skin: thinner, drier, slower to heal.", "Immune: weaker response; atypical presentation; fever may be absent.", "Dementia is not a normal part of ageing."],
     terms=["Cardiovascular", "postural hypotension", "Respiratory", "Renal", "accumulate", "sarcopenia", "Skin", "Immune", "atypically", "a normal part of ageing"],
     count=7, inward=False,
     centre={"label": "Older age", "note": "less reserve in every system"},
     arms=[{"label": "Heart and vessels", "note": "stiff arteries; postural drop", "dir": 0},
           {"label": "Lungs", "note": "weaker cough; pneumonia", "dir": 60},
           {"label": "Kidneys", "note": "medicines accumulate; less thirst", "dir": 120},
           {"label": "Muscle and bone", "note": "sarcopenia; bone loss", "dir": 180},
           {"label": "Skin", "note": "thin; slow to heal", "dir": 240},
           {"label": "Immunity", "note": "atypical; may be no fever", "dir": 300}])

B.mk("u02-27", "nurs-children-differences", "blocks", "Why children are different",
     "Children often compensate well, then deteriorate suddenly. A rising heart rate and breathing rate are important early signs, judged against age-specific charts.",
     "Four boxes. Higher normal heart and breathing rates, falling with age. Narrow airways, so small swelling obstructs. Larger surface area for their weight, so faster heat and fluid loss. More body water and immature kidneys, so dehydration develops quickly.",
     ["Higher normal heart and respiratory rates, falling with age: use age-specific charts.", "Narrow airways: a little swelling or secretion obstructs.", "Larger surface area to body weight: faster heat and fluid loss.",
      "More body water, immature kidneys: rapid dehydration.", "Compensate well, then deteriorate suddenly."],
     terms=["Higher normal heart and respiratory rates", "Airways", "surface area", "body water", "compensate well", "age-specific charts"],
     cols=4, rows=1, cover=True, rowH=90, expect=["Faster normal rates", "Narrow airways", "Large surface area", "More body water"],
     blocks=[{"label": "Faster normal rates", "col": 0, "row": 0, "note": "use age-specific charts", "colour": "a1"},
             {"label": "Narrow airways", "col": 1, "row": 0, "note": "a little swelling obstructs", "colour": "a3"},
             {"label": "Large surface area", "col": 2, "row": 0, "note": "lose heat and fluid fast", "colour": "a4"},
             {"label": "More body water", "col": 3, "row": 0, "note": "immature kidneys: quick dehydration", "colour": "a5"}])

B.mk("u02-28", "nurs-cell-adaptations", "blocks", "Four ways cells adapt",
     "Adaptations are responses to changed demand or injury. Metaplasia matters clinically because it can precede cancer.",
     "A two-by-two grid. Hypertrophy: cells enlarge, such as heart muscle in long-standing high blood pressure. Hyperplasia: cells multiply, such as prostate enlargement. Atrophy: cells shrink, such as muscle in immobility. Metaplasia: one cell type replaced by another, such as airway lining in smokers.",
     ["Hypertrophy: cells enlarge: heart muscle in long-standing hypertension.", "Hyperplasia: cells multiply: endometrium; prostate enlargement.", "Atrophy: cells shrink: muscle in immobility.",
      "Metaplasia: one cell type replaced by another: airway lining in smokers; can precede cancer."],
     terms=["Hypertrophy", "Hyperplasia", "Atrophy", "Metaplasia", "smokers", "immobility", "prostate"],
     cols=2, rows=2, cover=True, rowH=78, expect=["Hypertrophy", "Hyperplasia", "Atrophy", "Metaplasia"],
     blocks=[{"label": "Hypertrophy", "col": 0, "row": 0, "note": "bigger cells: heart in high BP", "colour": "a1"},
             {"label": "Hyperplasia", "col": 1, "row": 0, "note": "more cells: prostate enlargement", "colour": "a4"},
             {"label": "Atrophy", "col": 0, "row": 1, "note": "smaller cells: muscle in immobility", "colour": "a5"},
             {"label": "Metaplasia", "col": 1, "row": 1, "note": "cell type changes: smokers' airways", "colour": "a3"}])

B.mk("u02-28", "nurs-healing-phases", "process", "Four phases of tissue healing",
     "Poor blood supply, infection, malnutrition, diabetes, smoking and some medicines slow healing at one or more phases.",
     "A chain of four phases: haemostasis, bleeding stops and a clot forms; inflammation, white cells clear debris and microbes; proliferation, granulation tissue fills the defect; maturation, scar tissue strengthens and remodels.",
     ["Haemostasis: clotting stops bleeding.", "Inflammation: white cells clear debris and microbes.", "Proliferation: granulation tissue fills the defect.", "Maturation: the scar strengthens and remodels."],
     terms=["haemostasis", "inflammation", "proliferation", "granulation tissue", "maturation", "scar tissue"],
     kind="chain", expect=["Haemostasis", "Inflammation", "Proliferation", "Maturation"],
     steps=[{"label": "Haemostasis", "note": "clot stops bleeding"}, {"label": "Inflammation", "note": "clear debris, microbes"},
            {"label": "Proliferation", "note": "granulation tissue"}, {"label": "Maturation", "note": "scar strengthens"}])

for lid, d, shows in [("u02-02", "bio-animal-cell", "an animal cell"), ("u02-04", "bio-gcse-skin-temperature", "the skin when too hot and too cold"),
                      ("u02-05", "bio-elbow-joint", "the elbow: a hinge joint"), ("u02-08", "bio-gcse-brain", "three parts of the brain"),
                      ("u02-21", "bio-tissue-fluid-al", "forming tissue fluid and returning it"), ("u02-28", "bio-tumour-types-al", "benign and malignant tumours")]:
    B.reuse(lid, d, shows)

B.save()
