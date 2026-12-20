"""Veterinary 02, physiology."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u02")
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


# u02-01 Homeostasis and body fluids
B.reuse("u02-01", "med-positive-feedback", "Negative feedback (ADH and osmolality) against positive feedback (the Ferguson reflex).")

B.mk("u02-01", "vet-fluid-compartments", "blocks", "Where the body's water is",
     "Neonates hold more water (70–80%); fat animals hold less.",
     "Total body water is about 60% of body weight. Two-thirds is intracellular fluid (about 40%); one-third is extracellular fluid (about 20%), split into interstitial fluid (about 15%) and plasma (about 5%). In herbivores the rumen or equine colon adds a large transcellular reservoir.",
     ["Total water 60%.", "ICF 40%.", "ECF 20%.", "Interstitial 15%, plasma 5%."],
     terms=["60%", "intracellular fluid", "extracellular fluid", "interstitial fluid", "plasma", "transcellular"],
     cols=4, rows=3, cover=True, rowH=64,
     blocks=[{"label": "Total body water", "note": "≈ 60% of body weight", "col": 0, "row": 0, "cs": 4, "colour": "a1"},
             {"label": "ICF", "note": "≈ 40%: K⁺, phosphate, protein", "col": 0, "row": 1, "cs": 2, "colour": "a5"},
             {"label": "ECF", "note": "≈ 20%: Na⁺, Cl⁻", "col": 2, "row": 1, "cs": 2, "colour": "a4"},
             {"label": "Cells", "col": 0, "row": 2, "cs": 2, "colour": "a5"},
             {"label": "Interstitial", "note": "≈ 15%", "col": 2, "row": 2, "colour": "a4"},
             {"label": "Plasma", "note": "≈ 5%", "col": 3, "row": 2, "colour": "a2"}])

radial("u02-01", "vet-oedema-causes", "Four routes to oedema",
       "Oedema forms when filtration exceeds lymphatic return.",
       "Oedema in the centre with four causes: raised venous pressure (right-sided heart failure, ascites in the dog); low plasma albumin (protein-losing enteropathy, liver failure, bottle jaw with Haemonchus or Fasciola); increased capillary permeability (inflammation); blocked lymphatics.",
       ["Raised venous pressure.", "Low albumin.", "Leaky capillaries.", "Blocked lymphatics."],
       ["Oedema", "raised venous pressure", "low plasma albumin", "bottle jaw", "capillary permeability", "blocked lymphatics"],
       "Oedema", [("Venous pressure ↑", "right heart failure"), ("Albumin ↓", "bottle jaw, PLE"), ("Permeability ↑", "inflammation"), ("Lymph blocked", None)])

# u02-02 Membrane potentials and nerve conduction
B.mk("u02-02", "vet-action-potential", "graph", "An action potential in a neurone",
     "All-or-none: stimulus strength is coded by frequency, not size.",
     "Membrane potential against time. Resting at about −70 mV; a stimulus reaches threshold at about −55 mV; sodium channels open and the inside rises to about +30 mV; sodium channels inactivate and potassium channels open, so it repolarises and briefly overshoots below rest (hyperpolarisation) before recovering. The time axis is schematic.",
     ["Rest −70 mV.", "Threshold −55 mV.", "Peak +30 mV.", "Repolarise.", "Hyperpolarise."],
     terms=["−70 mV", "threshold", "−55 mV", "+30 mV", "repolarises", "hyperpolarisation"],
     range={"x": [0, 5], "y": [-90, 45]}, ticks=[[], [-70, -55, 0, 30]], height=300,
     axisLabels=["time (schematic)", "membrane potential (mV)"], labelHalo=True,
     curves=[{"expr": "-70", "domain": [0, 1], "colour": "a1", "width": 3},
             {"expr": "-70+200*(x-1)", "domain": [1, 1.5], "colour": "a2", "width": 3, "label": "Na⁺ in", "labelAt": [0.9, -25]},
             {"expr": "30-110*(x-1.5)", "domain": [1.5, 2.5], "colour": "a1", "width": 3, "label": "K⁺ out", "labelAt": [2.5, -25]},
             {"expr": "-80+10*(x-2.5)", "domain": [2.5, 3.5], "colour": "a1", "width": 3},
             {"expr": "-70", "domain": [3.5, 5], "colour": "a1", "width": 3},
             {"expr": "-55", "domain": [0, 5], "colour": "a3", "width": 2, "label": "threshold", "labelAt": [4.3, -50]}],
     points=[{"x": 1.5, "y": 30, "label": "+30", "dy": -10}, {"x": 2.5, "y": -80, "label": "hyperpolarised", "dy": 14}],
     checks=[{"type": "value", "expr": "-70+200*(x-1)", "x": 1.5, "between": [29, 31], "name": "peak +30 mV"},
             {"type": "value", "expr": "30-110*(x-1.5)", "x": 2.5, "between": [-81, -79], "name": "undershoot below rest"}])

row("u02-02", "vet-fibre-classes", "Nerve fibre classes",
    "Local anaesthetics block thin fibres first, so pain goes before touch and motor function.",
    "Three classes: large myelinated A fibres carry touch and motor signals; thin Aδ fibres carry fast, sharp pain; unmyelinated C fibres carry slow, burning pain.",
    ["A: touch, motor.", "Aδ: sharp pain.", "C: burning pain."],
    ["Large myelinated A fibres", "Aδ fibres", "unmyelinated C fibres", "saltatory conduction"],
    [("A fibres", "large, myelinated: touch, motor", "a1"), ("Aδ fibres", "thin, myelinated: sharp pain", "a3"), ("C fibres", "unmyelinated: burning pain", "a2")])

table("u02-02", "vet-excitability-changes", "Drugs, toxins and electrolytes at the membrane",
      "Hypocalcaemia makes nerves more excitable: eclampsia in the nursing bitch.",
      "Four effects. Local anaesthetics block sodium channels from inside. Tetrodotoxin blocks them from outside (paralysis). Hyperkalaemia partly depolarises the membrane, inactivating sodium channels, so cells are less excitable (bradycardia, arrhythmia; the blocked male cat). Hypocalcaemia lowers the threshold: twitching and tetany.",
      ["Local anaesthetic: Na⁺ block.", "TTX: Na⁺ block.", "Hyperkalaemia: less excitable.", "Hypocalcaemia: more excitable."],
      ["Local anaesthetics", "Tetrodotoxin", "Hyperkalaemia", "Hypocalcaemia", "eclampsia"],
      [("Local anaesthetic", "Blocks Na⁺ channels from inside"), ("Tetrodotoxin", "Blocks Na⁺ channels from outside"),
       ("Hyperkalaemia", "Less excitable: slow heart, arrhythmia"), ("Hypocalcaemia", "More excitable: tetany, eclampsia")])

# u02-03 The neuromuscular junction and muscle contraction
B.reuse("u02-03", "bio-nmj-al", "The motor nerve terminal, cleft and folded end-plate where acetylcholine acts.")

chain("u02-03", "vet-nmj-steps", "Neuromuscular transmission",
      "Acetylcholinesterase ends the signal within milliseconds.",
      "A chain: action potential at the motor terminal opens voltage-gated calcium channels; calcium triggers release of acetylcholine; ACh binds nicotinic receptors on the end-plate; the end-plate potential triggers a muscle action potential; acetylcholinesterase breaks ACh down.",
      ["Ca²⁺ in.", "ACh released.", "Nicotinic receptors.", "Muscle AP.", "ACh broken down."],
      ["voltage-gated calcium channels", "acetylcholine", "nicotinic receptors", "Acetylcholinesterase"],
      [("Ca²⁺ channels open", "nerve terminal"), ("ACh released", None), ("Nicotinic receptors", "end-plate"), ("Muscle action potential", None)],
      "acetylcholinesterase ends it")

chain("u02-03", "vet-ec-coupling", "From muscle action potential to contraction",
      "After death ATP runs out and cross-bridges cannot detach: rigor mortis.",
      "A chain: the action potential runs down the T-tubules; dihydropyridine receptors open ryanodine receptors (RYR1); calcium leaves the sarcoplasmic reticulum; calcium binds troponin C and tropomyosin moves off actin; myosin heads bind, pivot and, after binding ATP, detach (the cross-bridge cycle).",
      ["T-tubules.", "RYR1.", "Ca²⁺ released.", "Troponin C.", "Cross-bridges."],
      ["T-tubules", "ryanodine receptors", "troponin C", "tropomyosin", "cross-bridge cycle", "rigor mortis"],
      [("T-tubules", "voltage sensors"), ("RYR1 opens", "sarcoplasmic reticulum"), ("Ca²⁺ binds troponin C", None), ("Tropomyosin moves", None)],
      "cross-bridge cycling (needs ATP)")

table("u02-03", "vet-nmj-disorders", "Where each disorder acts",
      "Horses are vaccinated because they are highly susceptible to tetanus.",
      "Five disorders. Myasthenia gravis: antibodies to nicotinic receptors; weakness and megaoesophagus. Botulism: blocks ACh release; flaccid paralysis. Tetanus: blocks inhibitory glycine and GABA in the cord; spastic paralysis. Organophosphates: inhibit acetylcholinesterase; twitching, then paralysis. Neuromuscular blockers: compete at nicotinic receptors; reversed by neostigmine.",
      ["MG: receptor antibodies.", "Botulism: flaccid.", "Tetanus: spastic.", "OP: AChE inhibited.", "Blockers: reversed by neostigmine."],
      ["myasthenia gravis", "Botulism", "Tetanus", "Organophosphates", "neostigmine"],
      [("Myasthenia gravis", "Receptor antibodies: weak, megaoesophagus"), ("Botulism", "No ACh release: flaccid paralysis"),
       ("Tetanus", "No glycine/GABA: spastic, sawhorse"), ("Organophosphates", "AChE blocked: ACh builds up"),
       ("Atracurium, rocuronium", "Compete at nicotinic; neostigmine reverses")])

# u02-04 The autonomic nervous system
B.mk("u02-04", "vet-ans-divisions", "blocks", "Sympathetic and parasympathetic compared",
     "In both divisions the ganglionic synapse is ACh on nicotinic receptors.",
     "Two columns. Sympathetic: thoracolumbar outflow; ganglia in the paravertebral chain; long postganglionic fibres; noradrenaline on α and β receptors; fight or flight. Parasympathetic: craniosacral outflow (cranial nerves III, VII, IX, X and sacral); ganglia near the organ; short postganglionic fibres; ACh on muscarinic receptors; rest and digest.",
     ["Thoracolumbar vs craniosacral.", "Noradrenaline vs ACh.", "α, β vs muscarinic.", "Fight or flight vs rest and digest."],
     terms=["thoracolumbar", "craniosacral", "noradrenaline", "muscarinic receptors", "fight or flight", "rest and digest"],
     cols=2, rows=4, cover=True, rowH=58, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Sympathetic", "note": "thoracolumbar", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Parasympathetic", "note": "craniosacral: III, VII, IX, X, sacral", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Ganglia in the chain", "note": "long postganglionic", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Ganglia at the organ", "note": "short postganglionic", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Noradrenaline", "note": "α and β receptors", "col": 0, "row": 2, "colour": "a2"},
             {"label": "Acetylcholine", "note": "muscarinic receptors", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Fight or flight", "col": 0, "row": 3, "colour": "a2"},
             {"label": "Rest and digest", "col": 1, "row": 3, "colour": "a4"}])

table("u02-04", "vet-adrenergic-receptors", "The main adrenergic receptors",
      "α2-agonists sedate by cutting central noradrenaline release.",
      "Four receptors: β1 in the heart raises rate and force; α1 in vessels constricts; β2 in bronchi and some vessels relaxes; α2 presynaptic and central reduces noradrenaline release and sedates.",
      ["β1: heart.", "α1: constriction.", "β2: relaxation.", "α2: sedation."],
      ["β1", "α1", "β2", "α2"],
      [("β1 (heart)", "↑ rate and force"), ("α1 (vessels)", "Constriction"), ("β2 (bronchi)", "Relaxation; horse sweating"), ("α2 (central)", "↓ noradrenaline release, sedation")])

table("u02-04", "vet-ans-species", "Autonomic quirks by species",
      "Doses of α2-agonists differ greatly between species.",
      "Four differences. Ruminants are much more sensitive to xylazine than horses. Many rabbits make atropinesterase, so glycopyrronium is used. Horse sweating is driven by adrenaline on β2 receptors. Ruminant forestomachs depend on vagal reflexes: vagal indigestion.",
      ["Ruminants: xylazine-sensitive.", "Rabbits: atropinesterase.", "Horse: β2 sweating.", "Ruminant: vagal indigestion."],
      ["xylazine", "atropinesterase", "glycopyrronium", "β2 receptors", "vagal indigestion"],
      [("Ruminants", "Very sensitive to xylazine"), ("Rabbits", "Atropinesterase: use glycopyrronium"), ("Horse", "Sweats via adrenaline on β2"), ("Cattle", "Vagal damage: vagal indigestion")])

# u02-05 The cardiac cycle
chain("u02-05", "vet-conduction", "The conduction system",
      "The AV node delays the impulse so the atria finish first.",
      "A chain: sinoatrial node (pacemaker, right atrium); atria; atrioventricular node (delay); bundle of His and bundle branches; Purkinje fibres excite the ventricles from apex to base. On the ECG: P wave, QRS complex, T wave.",
      ["SA node.", "Atria: P wave.", "AV node delay.", "His, Purkinje: QRS."],
      ["sinoatrial (SA) node", "atrioventricular (AV) node", "bundle of His", "Purkinje fibres", "P wave", "QRS complex"],
      [("SA node", "pacemaker"), ("Atria", "P wave"), ("AV node", "delay"), ("Bundle of His", None), ("Purkinje fibres", "QRS")],
      "ventricles contract; T wave = repolarisation")

B.reuse("u02-05", "med-cardiac-cycle-phases", "Filling, isovolumetric contraction (S1), ejection and isovolumetric relaxation (S2).")

B.mk("u02-05", "vet-heart-rates", "graph", "Resting heart rates by species",
     "Values in a clinic are often higher because of stress.",
     "Ranges in beats per minute: horse about 28–44; adult cattle about 48–84; dog about 60–160; cat about 140–220. Smaller animals have higher rates because their metabolic rate per kilogram is higher.",
     ["Horse 28–44.", "Cattle 48–84.", "Dog 60–160.", "Cat 140–220."],
     terms=["28–44", "48–84", "60–160", "140–220", "metabolic rate"],
     range={"x": [0, 240], "y": [0, 5]}, ticks=[[0, 40, 80, 120, 160, 200, 240], []], grid=False, height=240,
     axisLabels=["beats per minute", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "4", "domain": [28, 44], "colour": "a3", "width": 8, "label": "horse", "labelAt": [70, 4]},
             {"expr": "3", "domain": [48, 84], "colour": "a4", "width": 8, "label": "cattle", "labelAt": [108, 3]},
             {"expr": "2", "domain": [60, 160], "colour": "a1", "width": 8, "label": "dog", "labelAt": [180, 2]},
             {"expr": "1", "domain": [140, 220], "colour": "a2", "width": 8, "label": "cat", "labelAt": [120, 1]}],
     checks=[{"type": "value", "expr": "4", "x": 36, "between": [3.9, 4.1], "name": "horse bar"}])

# u02-06 Blood pressure and its control
table("u02-06", "vet-bp-control", "Four controllers of blood pressure",
      "The baroreceptor reflex buffers rapid changes, such as haemorrhage.",
      "Four systems by speed. Baroreceptor reflex: seconds, carotid sinus and aortic arch. Renin–angiotensin–aldosterone system: minutes to days. ADH: water retention, vasoconstriction at high levels. Natriuretic peptides (ANP, BNP): sodium loss; NT-proBNP marks heart disease.",
      ["Baroreceptors: seconds.", "RAAS: minutes to days.", "ADH: water.", "ANP, BNP: sodium loss."],
      ["Baroreceptor reflex", "Renin–angiotensin–aldosterone system", "ADH", "Natriuretic peptides", "NT-proBNP"],
      [("Baroreceptor reflex", "Seconds: carotid sinus, aortic arch"), ("RAAS", "Minutes to days: angiotensin II, aldosterone"),
       ("ADH (vasopressin)", "Retains water; constricts at high levels"), ("ANP, BNP", "Stretch → sodium loss; NT-proBNP test")])

B.reuse("u02-06", "med-raas", "Renin, angiotensin I, ACE, angiotensin II and aldosterone in sequence.")

radial("u02-06", "vet-hypertension-targets", "Target organs of hypertension",
       "Usually secondary: CKD, feline hyperthyroidism, canine hyperadrenocorticism.",
       "Systemic hypertension in the centre (160 mmHg or more systolic) with four target organs: eye (retinal haemorrhage and detachment, sudden blindness); kidney; heart (left ventricular hypertrophy); brain.",
       ["Eye.", "Kidney.", "Heart.", "Brain."],
       ["target organs", "retinal haemorrhage", "left ventricular hypertrophy", "160 mmHg"],
       "Hypertension ≥160 mmHg", [("Eye", "retinal detachment"), ("Kidney", None), ("Heart", "LV hypertrophy"), ("Brain", None)], inward=False)

# u02-07 Blood
table("u02-07", "vet-blood-species", "Red cells across species",
      "Excitement can raise a horse's PCV markedly through splenic contraction.",
      "Approximate PCV and red cell lifespan: dog 37–55%, about 110–120 days; cat 30–45%, about 70 days; horse 32–52%, about 140–160 days; cattle 24–46%, about 140–160 days. Birds and reptiles have nucleated red cells.",
      ["Dog 37–55%.", "Cat 30–45%, 70 days.", "Horse 32–52%.", "Cattle 24–46%."],
      ["37–55%", "30–45%", "32–52%", "24–46%", "about 70 days", "nucleated"],
      [("Dog", "PCV 37–55%; ~110–120 days"), ("Cat", "PCV 30–45%; ~70 days"), ("Horse", "PCV 32–52%; ~140–160 days"), ("Cattle", "PCV 24–46%; ~140–160 days"), ("Birds, reptiles", "Nucleated red cells")])

B.mk("u02-07", "vet-haemostasis", "blocks", "Primary and secondary haemostasis",
     "The pattern of bleeding points to the defect.",
     "Three stages. Primary: vessel constricts; platelets adhere via von Willebrand factor; defects give mucosal bleeding and petechiae. Secondary: the cascade makes thrombin, which turns fibrinogen into fibrin; defects give cavity, joint and haematoma bleeding. Fibrinolysis: plasmin dissolves the clot.",
     ["Primary: platelet plug.", "Secondary: fibrin.", "Fibrinolysis: plasmin."],
     terms=["Primary haemostasis", "von Willebrand factor", "petechiae", "Secondary haemostasis", "fibrin", "Fibrinolysis"],
     cols=2, rows=3, cover=True, rowH=62, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Primary", "note": "platelets + vWF → plug", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Defect: petechiae, mucosal bleeding", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Secondary", "note": "thrombin: fibrinogen → fibrin", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Defect: cavities, joints, haematomas", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Fibrinolysis", "note": "plasmin dissolves", "col": 0, "row": 2, "colour": "a4"},
             {"label": "Clot removed", "col": 1, "row": 2, "colour": "muted"}])

chain("u02-07", "vet-rodenticide", "Why rodenticide bleeding is delayed",
      "A poisoned dog often bleeds into the chest.",
      "A chain: anticoagulant rodenticide blocks vitamin K recycling; factors II, VII, IX and X cannot be activated; existing factors run out over a few days; the dog bleeds.",
      ["Vitamin K recycling blocked.", "II, VII, IX, X not made active.", "Stores run out.", "Bleeding."],
      ["Anticoagulant rodenticides", "vitamin K", "II, VII, IX and X", "a few days"],
      [("Rodenticide", None), ("Vitamin K recycling blocked", None), ("Factors II, VII, IX, X", "not activated"), ("Existing factors run out", "a few days")],
      "bleeding, often into the chest", endColour="bad")

table("u02-07", "vet-blood-groups", "Blood groups that matter",
      "Every cat must be typed before transfusion.",
      "Three species. Cat: AB system; type B cats have strong anti-A antibodies, so one mismatched transfusion can kill. Dog: DEA 1 is most antigenic; no natural antibodies, but the first transfusion sensitises. Horse: neonatal isoerythrolysis when a sensitised mare's colostrum attacks the foal's Aa or Qa red cells.",
      ["Cat: type B has anti-A.", "Dog: DEA 1 sensitises.", "Horse: neonatal isoerythrolysis."],
      ["type B", "anti-A", "DEA 1", "neonatal isoerythrolysis", "Aa or Qa"],
      [("Cat (A, B, AB)", "Type B: strong anti-A, fatal reaction"), ("Dog (DEA)", "DEA 1: first transfusion sensitises"), ("Horse (Aa, Qa)", "Neonatal isoerythrolysis after suckling")])

# u02-08 Respiration and gas exchange
row("u02-08", "vet-breathing-drive", "What drives breathing",
    "Horses are obligate nasal breathers; panting dogs move air with little alveolar ventilation.",
    "Three drivers. Central chemoreceptors in the medulla respond to carbon dioxide through pH: the main stimulus. Peripheral chemoreceptors in the carotid and aortic bodies respond to low oxygen, only when PaO₂ falls substantially. Alveolar ventilation, not tidal volume, determines gas exchange because of dead space.",
    ["CO₂: central, main.", "Low O₂: peripheral.", "Dead space."],
    ["central chemoreceptors", "peripheral chemoreceptors", "dead space", "alveolar ventilation", "10–15 mL/kg"],
    [("Central chemoreceptors", "CO₂ via pH: main drive", "a1"), ("Peripheral chemoreceptors", "low O₂: only when severe", "a3"), ("Dead space", "tidal 10–15 mL/kg, not all exchanges", "muted")])

B.reuse("u02-08", "bio-oxygen-dissociation", "The sigmoid curve and the Bohr shift to the right; fetal curves lie to the left.")

row("u02-08", "vet-vq", "Ventilation–perfusion mismatch",
    "Low V/Q and shunt lower arterial oxygen.",
    "Three kinds of unit. Low V/Q: perfused but poorly ventilated; lowers PaO₂. Shunt: perfused but not ventilated; lowers PaO₂. High V/Q: ventilated but poorly perfused; adds to dead space.",
    ["Low V/Q.", "Shunt.", "High V/Q."],
    ["Low V/Q", "shunt", "high V/Q", "dead space"],
    [("Low V/Q", "poorly ventilated → PaO₂ ↓", "a3"), ("Shunt", "not ventilated → PaO₂ ↓", "a2"), ("High V/Q", "poorly perfused → dead space", "muted")])

# u02-09 Avian respiration
chain("u02-09", "vet-avian-airflow", "One breath takes two cycles",
      "Air crosses the parabronchi in the same direction on inspiration and expiration.",
      "A cycle: first inspiration, air goes to the caudal air sacs; first expiration, from caudal sacs through the parabronchi; second inspiration, from the lung into the cranial air sacs; second expiration, out of the cranial sacs through the trachea.",
      ["Insp 1: caudal sacs.", "Exp 1: parabronchi.", "Insp 2: cranial sacs.", "Exp 2: trachea."],
      ["First inspiration", "caudal air sacs", "First expiration", "parabronchi", "cranial air sacs", "Second expiration"],
      [("Inspiration 1", "to caudal air sacs"), ("Expiration 1", "through parabronchi"), ("Inspiration 2", "to cranial air sacs"), ("Expiration 2", "out via trachea")],
      "", kind="cycle")

B.mk("u02-09", "vet-air-sacs", "blocks", "The nine air sacs of a chicken",
     "Air sacs are bellows, with few vessels: no significant gas exchange.",
     "Nine sacs. Cranial group: paired cervical, single clavicular, paired cranial thoracic. Caudal group: paired caudal thoracic, paired abdominal. They extend into pneumatic bones. The lung is small, rigid and fixed to the ribs.",
     ["Cranial: cervical, clavicular, cranial thoracic.", "Caudal: caudal thoracic, abdominal.", "Lung fixed."],
     terms=["nine", "air sacs", "cervical", "clavicular", "abdominal", "pneumatic bones"],
     cols=2, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "Cranial sacs", "col": 0, "row": 0, "colour": "a1"}, {"label": "Caudal sacs", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Cervical ×2", "col": 0, "row": 1, "colour": "a1"}, {"label": "Caudal thoracic ×2", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Clavicular ×1", "col": 0, "row": 2, "colour": "a1"}, {"label": "Abdominal ×2", "col": 1, "row": 2, "colour": "a3"},
             {"label": "Cranial thoracic ×2", "col": 0, "row": 3, "colour": "a1"}, {"label": "Lung: rigid, fixed to ribs", "col": 1, "row": 3, "colour": "a4"}])

radial("u02-09", "vet-avian-clinical", "Clinical consequences of the bird lung",
       "Holding a bird so the keel cannot move stops it breathing.",
       "Efficient avian gas exchange in the centre with four consequences: airborne toxins absorbed fast (PTFE fumes); inhalant anaesthetic depth changes quickly; air sacculitis clears slowly (Mycoplasma, Aspergillus); respiratory viruses spread (avian influenza, notifiable).",
       ["PTFE fumes.", "Anaesthesia.", "Air sacculitis.", "Avian influenza."],
       ["PTFE", "Inhalant anaesthesia", "Air sacculitis", "Avian influenza"],
       "Bird lung", [("PTFE fumes", "kill in minutes"), ("Inhalant anaesthesia", "depth changes fast"), ("Air sacculitis", "slow to clear"), ("Avian influenza", "notifiable")], inward=False)

# u02-10 Rumen fermentation
row("u02-10", "vet-rumen-buffers", "Keeping the rumen working",
    "Long fibre stimulates chewing and so saliva.",
    "Three supports: saliva (over 100 litres a day, bicarbonate and phosphate buffer); rumination (regurgitate, re-chew, re-swallow); contractions (primary mixing one to two a minute; secondary eructation cycles).",
    ["Saliva: buffer.", "Rumination.", "Contractions."],
    ["Saliva", "100 litres", "bicarbonate", "Rumination", "eructation"],
    [("Saliva", ">100 L/day; bicarbonate", "a1"), ("Rumination", "re-chew the cud", "a4"), ("Contractions", "mixing; eructation", "a3")])

table("u02-10", "vet-vfa", "Volatile fatty acids and their jobs",
      "VFAs supply roughly 70% of a cow's energy; concentrates shift towards propionate.",
      "Three VFAs on forage. Acetate (65–70%): energy and milk fat. Propionate (15–20%, rises with starch): gluconeogenesis in the liver. Butyrate (10–15%): converted to β-hydroxybutyrate; papilla growth.",
      ["Acetate: milk fat.", "Propionate: glucose.", "Butyrate: BHB."],
      ["Acetate", "Propionate", "gluconeogenesis", "Butyrate", "β-hydroxybutyrate", "65–70%"],
      [("Acetate 65–70%", "Energy; milk fat"), ("Propionate 15–20%", "Gluconeogenesis (↑ with starch)"), ("Butyrate 10–15%", "→ β-hydroxybutyrate; papillae")], colours=("a1", "a3", "a4"))

chain("u02-10", "vet-rumen-nitrogen", "Nitrogen in the rumen",
      "Too much urea, too fast, causes ammonia toxicity.",
      "A chain: dietary protein and urea are degraded to ammonia; microbes use ammonia, if energy is available, to make microbial protein; microbes flow to the abomasum and small intestine and are digested, supplying most of the ruminant's amino acids. The liver recycles urea back to the rumen.",
      ["Protein, urea → ammonia.", "Microbial protein.", "Digested downstream."],
      ["ammonia", "microbial protein", "urea", "ammonia toxicity"],
      [("Protein, urea", None), ("Ammonia", "needs energy to use"), ("Microbial protein", None), ("Abomasum, small intestine", "digested")],
      "most of the ruminant's amino acids")

table("u02-10", "vet-rumen-disorders", "Fermentation gone wrong",
      "Frothy bloat distends the left flank.",
      "Three disorders. Frothy bloat: legume pasture makes stable foam, gas cannot be belched. Free-gas bloat: eructation blocked, e.g. oesophageal obstruction. SARA: reduced intake, loose faeces, lameness. Milk fat depression: low fibre or unsaturated fat alters biohydrogenation.",
      ["Frothy bloat.", "Free-gas bloat.", "SARA.", "Milk fat depression."],
      ["Frothy bloat", "Free-gas bloat", "SARA", "Milk fat depression"],
      [("Frothy bloat", "Legume foam traps gas"), ("Free-gas bloat", "Eructation physically blocked"), ("SARA", "Low intake, loose faeces, lameness"), ("Milk fat depression", "Low fibre; altered biohydrogenation")])

# u02-11 Monogastric and hindgut digestion
chain("u02-11", "vet-monogastric-digestion", "Enzymatic digestion, stage by stage",
      "Dogs and cats have little salivary amylase.",
      "A chain: stomach (HCl, pepsin); pancreas (bicarbonate, amylase, lipase, trypsin and chymotrypsin activated in the duodenum); liver (bile salts emulsify fat, form micelles); brush border (disaccharidases, peptidases; sodium-linked absorption).",
      ["Stomach: pepsin.", "Pancreas: enzymes.", "Bile salts.", "Brush border."],
      ["pepsin", "amylase", "lipase", "Bile salts", "Brush border", "sodium-linked transport"],
      [("Stomach", "HCl, pepsin"), ("Pancreas", "amylase, lipase, proteases"), ("Bile salts", "emulsify, micelles"), ("Brush border", "disaccharidases, peptidases")],
      "absorption: Na⁺-linked sugars and amino acids")

radial("u02-11", "vet-cat-nutrients", "Why the cat is an obligate carnivore",
       "Limited glucuronidation makes paracetamol dangerous to cats.",
       "The cat in the centre with five needs: high protein (gluconeogenic enzymes always on); taurine (retinal degeneration, dilated cardiomyopathy); arginine (hyperammonaemia after one meal); preformed vitamin A (cannot convert β-carotene); arachidonic acid and niacin.",
       ["Protein.", "Taurine.", "Arginine.", "Vitamin A.", "Arachidonic acid, niacin."],
       ["taurine", "arginine", "vitamin A", "arachidonic acid", "niacin", "dilated cardiomyopathy"],
       "Cat", [("High protein", None), ("Taurine", "DCM, retina"), ("Arginine", "hyperammonaemia"), ("Vitamin A", "no β-carotene use"), ("Arachidonic acid, niacin", None)], offset=0)

chain("u02-11", "vet-starch-overload", "Starch overload in the horse",
      "Feed little and often, keeping starch per meal low.",
      "A chain: a large starch meal overflows the small intestine to the hindgut; rapid fermentation produces lactic acid; hindgut pH falls and bacteria die, releasing endotoxin; the gut wall becomes leaky; colic and laminitis.",
      ["Overflow.", "Lactic acid.", "pH falls, endotoxin.", "Leaky gut.", "Laminitis."],
      ["starch", "lactic acid", "endotoxin", "laminitis", "colic"],
      [("Large starch meal", None), ("Hindgut overflow", None), ("Lactic acid", "pH falls"), ("Endotoxin", "leaky gut wall")],
      "colic, laminitis", endColour="bad")

# u02-12 Thermoregulation
row("u02-12", "vet-heat-routes", "Four ways to exchange heat",
    "Only evaporation removes heat when the air is hotter than the body.",
    "Four routes: radiation; conduction; convection; evaporation (fails when humidity is high).",
    ["Radiation.", "Conduction.", "Convection.", "Evaporation."],
    ["radiation", "conduction", "convection", "evaporation"],
    [("Radiation", None, "a3"), ("Conduction", None, "a1"), ("Convection", None, "a4"), ("Evaporation", "works when air > body", "a2")], rowH=100)

table("u02-12", "vet-cooling-species", "How each species stays cool",
      "A carotid rete cools blood to the brain in cats, sheep and cattle.",
      "Six strategies: dog pants; cat grooms saliva onto its coat (open-mouth breathing is a warning); horse sweats profusely; cattle sweat moderately and pant, heat-stressed at moderate temperatures; pig wallows (few sweat glands); birds pant and use gular flutter.",
      ["Dog: pant.", "Cat: groom.", "Horse: sweat.", "Cattle: heat stress.", "Pig: wallow.", "Birds: gular flutter."],
      ["pants", "grooms", "sweats profusely", "heat stress", "wallows", "gular flutter"],
      [("Dog", "Pants"), ("Cat", "Grooms saliva; open mouth = warning"), ("Horse", "Sweats profusely; loses electrolytes"),
       ("Dairy cow", "Heat stress at moderate temperatures"), ("Pig", "Few sweat glands: wallows"), ("Birds", "Pant; gular flutter")])

B.mk("u02-12", "vet-fever-heatstroke", "blocks", "Fever is not heatstroke",
     "Antipyretics do not help hyperthermia; active cooling does.",
     "Two columns. Fever: pyrogens (IL-1, IL-6, TNF) make PGE2, which raises the set point; the animal feels cold and shivers; NSAIDs lower it. Hyperthermia: set point normal; heat gain overwhelms loss (heatstroke, exercise, malignant hyperthermia); cool actively.",
     ["Fever: set point raised.", "Hyperthermia: set point normal.", "NSAIDs vs cooling."],
     terms=["fever", "prostaglandin E2", "set point", "hyperthermia", "active cooling"],
     cols=2, rows=3, cover=True, rowH=62, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Fever", "note": "pyrogens → PGE2", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Hyperthermia", "note": "heatstroke, exercise", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Set point raised", "note": "feels cold, shivers", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Set point normal", "note": "heat gain > loss", "col": 1, "row": 1, "colour": "a2"},
             {"label": "NSAIDs help", "col": 0, "row": 2, "colour": "good"},
             {"label": "Active cooling; NSAIDs don't help", "col": 1, "row": 2, "colour": "bad"}])

# u02-13 Renal function
B.reuse("u02-13", "med-nephron-segments", "Glomerulus, proximal tubule, loop of Henle, distal tubule and collecting duct.")

table("u02-13", "vet-azotaemia", "Three kinds of azotaemia",
      "Urine concentration separates prerenal from renal azotaemia.",
      "Three types. Prerenal: reduced perfusion (dehydration, shock), concentrated urine. Renal: loss of functioning nephrons, inadequately concentrated urine. Postrenal: obstruction or rupture of the urinary tract.",
      ["Prerenal: concentrated.", "Renal: not concentrated.", "Postrenal: obstruction."],
      ["Azotaemia", "Prerenal", "Renal", "Postrenal"],
      [("Prerenal", "Low perfusion; urine concentrated"), ("Renal", "Nephrons lost; urine not concentrated"), ("Postrenal", "Obstruction or rupture")], colours=("a3", "a2", "a5"))

B.mk("u02-13", "vet-nephron-loss", "graph", "Nephron loss and what the tests show",
     "Kidney disease is advanced by the time creatinine rises; SDMA may rise earlier.",
     "Percentage of nephrons lost on a scale of 0 to 100. Concentrating ability fails at about two-thirds lost; azotaemia appears at about three-quarters lost.",
     ["Two-thirds: concentrating fails.", "Three-quarters: azotaemia."],
     terms=["two-thirds of nephrons", "three-quarters", "SDMA"],
     range={"x": [0, 100], "y": [0, 3]}, ticks=[[0, 25, 50, 67, 75, 100], []], grid=False, height=220,
     axisLabels=["nephrons lost (%)", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "2", "domain": [67, 100], "colour": "a3", "width": 7, "label": "dilute urine", "labelAt": [40, 2]},
             {"expr": "1", "domain": [75, 100], "colour": "a2", "width": 7, "label": "azotaemia", "labelAt": [45, 1]}],
     marks=[{"x": 67, "to": 2}, {"x": 75, "to": 1}],
     checks=[{"type": "value", "expr": "2", "x": 80, "between": [1.9, 2.1], "name": "concentrating bar"}])

table("u02-13", "vet-usg", "Reading urine specific gravity",
      "Read USG with hydration and drugs in mind.",
      "Three readings. A dehydrated dog should exceed about 1.030 and a cat about 1.035. 1.008–1.012 is isosthenuric: neither concentrating nor diluting.",
      ["Dog > 1.030.", "Cat > 1.035.", "1.008–1.012 isosthenuric."],
      ["1.030", "1.035", "1.008–1.012", "isosthenuric"],
      [("Dog, dehydrated", "Should be > 1.030"), ("Cat, dehydrated", "Should be > 1.035"), ("1.008–1.012", "Isosthenuric")], colours=("a1", "a3", "muted"))

# u02-14 Acid-base
B.reuse("u02-14", "med-acid-base-disorders", "The four primary disorders and the compensation for each.")

table("u02-14", "vet-acid-base-cases", "Acid–base disorders in practice",
      "Abomasal outflow obstruction can give paradoxical aciduria.",
      "Five cases. Pyloric obstruction in a dog, abomasal displacement in cattle: hypochloraemic metabolic alkalosis. Rumen acidosis, ketoacidosis, shock: high anion gap metabolic acidosis. Blocked male cat: metabolic acidosis with hyperkalaemia. Anaesthesia: respiratory acidosis. Panting: respiratory alkalosis.",
      ["Vomiting, LDA: alkalosis.", "Ketoacidosis: high gap.", "Blocked cat: acidosis + K⁺.", "Anaesthesia: resp. acidosis.", "Panting: resp. alkalosis."],
      ["hypochloraemic metabolic alkalosis", "anion gap", "hyperkalaemia", "respiratory acidosis", "respiratory alkalosis"],
      [("Pyloric obstruction, abomasal displacement", "Hypochloraemic metabolic alkalosis"), ("Rumen acidosis, DKA, shock", "Metabolic acidosis, high anion gap"),
       ("Blocked male cat", "Metabolic acidosis + hyperkalaemia"), ("Anaesthesia", "Respiratory acidosis"), ("Panting dog", "Respiratory alkalosis")])

B.mk("u02-14", "vet-hh-curve", "graph", "pH against the bicarbonate ratio",
     "pH depends on the ratio of bicarbonate to dissolved CO₂, not on either alone.",
     "pH = 6.1 + log₁₀ of the ratio of HCO₃⁻ to 0.03 × PCO₂. A ratio of 20 gives pH 7.4; halving the ratio to 10 lowers pH by 0.3 to 7.1.",
     ["Ratio 20: pH 7.4.", "Ratio 10: pH 7.1."],
     terms=["Henderson–Hasselbalch", "6.1"],
     range={"x": [5, 40], "y": [6.8, 7.8]}, ticks=[[5, 10, 20, 30, 40], [6.8, 7.1, 7.4, 7.7]], height=280,
     axisLabels=["[HCO₃⁻] / (0.03 × PCO₂)", "pH"], labelHalo=True,
     curves=[{"expr": "6.1+log(x)/log(10)", "domain": [5, 40], "colour": "a1", "width": 3}],
     points=[{"x": 20, "y": 7.401, "label": "normal 7.4", "dy": -12}, {"x": 10, "y": 7.1, "label": "7.1", "dy": -12, "colour": "a2"}],
     checks=[{"type": "value", "expr": "6.1+log(x)/log(10)", "x": 20, "between": [7.39, 7.41], "name": "ratio 20 gives 7.4"}])

# u02-15 Hypothalamus and pituitary
table("u02-15", "vet-pituitary-axes", "Hypothalamic and pituitary hormones",
      "Most axes are governed by negative feedback.",
      "Six axes: TRH → TSH → thyroxine; CRH → ACTH → cortisol; GnRH → FSH, LH → gonads; GHRH → growth hormone → IGF-1; prolactin (held down by dopamine) → lactation; posterior: ADH → kidney, oxytocin → uterus and milk let-down.",
      ["TRH, TSH.", "CRH, ACTH.", "GnRH, FSH, LH.", "GH.", "Prolactin.", "ADH, oxytocin."],
      ["TSH", "ACTH", "GnRH", "growth hormone", "Prolactin", "oxytocin"],
      [("TRH → TSH", "Thyroxine"), ("CRH → ACTH", "Cortisol"), ("GnRH → FSH, LH", "Gonads, ovulation"), ("GHRH → GH", "IGF-1"),
       ("Prolactin (dopamine ↓)", "Lactation"), ("Posterior: ADH, oxytocin", "Water; uterus, let-down")])

table("u02-15", "vet-pituitary-disease", "Pituitary disease in animals",
      "Feline acromegaly often presents as diabetes needing high insulin doses.",
      "Four diseases. Pituitary-dependent hyperadrenocorticism in dogs: excess ACTH, bilateral adrenal enlargement. Feline acromegaly: growth hormone adenoma, insulin resistance. Central diabetes insipidus: no ADH, dilute urine. Pituitary dwarfism in German Shepherds (LHX3).",
      ["PDH: ACTH.", "Acromegaly: GH.", "Central DI: ADH.", "Dwarfism: LHX3."],
      ["Pituitary-dependent hyperadrenocorticism", "Feline acromegaly", "Central diabetes insipidus", "Pituitary dwarfism"],
      [("PDH (dog)", "Excess ACTH; both adrenals large"), ("Acromegaly (cat)", "Excess GH; insulin resistance"), ("Central DI", "No ADH: dilute urine, thirst"), ("Dwarfism (GSD)", "LHX3 mutation")])

# u02-16 Thyroid, adrenal, pancreas
row("u02-16", "vet-thyroid-species", "Thyroid disease: dog against cat",
    "Iodine deficiency causes goitre in newborn lambs, kids and calves.",
    "Two common diseases. Hypothyroidism in dogs: immune-mediated destruction; lethargy, weight gain, cold intolerance, coat changes. Hyperthyroidism in older cats: benign hyperplasia or adenoma; weight loss despite appetite, hyperactivity, tachycardia, hypertension.",
    ["Dog: hypothyroid.", "Cat: hyperthyroid."],
    ["Hypothyroidism", "Hyperthyroidism", "older cats", "goitre"],
    [("Dog: hypothyroidism", "lethargy, weight gain, coat changes", "a1"), ("Older cat: hyperthyroidism", "weight loss, tachycardia, hypertension", "a2")])

stack("u02-16", "vet-adrenal-zones", "Layers of the adrenal gland",
      "Addison's: lose aldosterone (low Na:K) and cortisol.",
      "From outside in: zona glomerulosa (aldosterone); zona fasciculata (cortisol); zona reticularis (sex steroids); medulla (adrenaline and noradrenaline).",
      ["Glomerulosa: aldosterone.", "Fasciculata: cortisol.", "Reticularis: sex steroids.", "Medulla: adrenaline."],
      ["Zona glomerulosa", "Zona fasciculata", "Zona reticularis", "Medulla"],
      [("Zona glomerulosa", "aldosterone"), ("Zona fasciculata", "cortisol (ACTH)"), ("Zona reticularis", "sex steroids"), ("Medulla", "adrenaline, noradrenaline")], "outside → inside")

row("u02-16", "vet-diabetes-species", "Diabetes mellitus by species",
    "Some diabetic cats go into remission with good control and diet.",
    "Three patterns. Dog: like type 1, loss of β cells, insulin-dependent for life. Cat: like type 2, insulin resistance linked to obesity; remission possible. Horse: insulin dysregulation in equine metabolic syndrome, a major risk for laminitis.",
    ["Dog: type 1-like.", "Cat: type 2-like.", "Horse: EMS."],
    ["insulin-dependent", "insulin resistance", "remission", "equine metabolic syndrome"],
    [("Dog", "β cells lost; insulin for life", "a1"), ("Cat", "insulin resistance; remission possible", "a3"), ("Horse", "EMS: insulin dysregulation → laminitis", "a2")])

radial("u02-16", "vet-calcium-control", "Parathyroid hormone raises calcium",
       "Calcitonin has a smaller role.",
       "PTH in the centre with three actions: releases calcium from bone; increases renal reabsorption; stimulates the kidney to make calcitriol, which increases gut absorption.",
       ["Bone.", "Kidney.", "Calcitriol: gut."],
       ["parathyroid hormone", "calcitriol", "calcitonin"],
       "PTH", [("Bone", "releases Ca²⁺"), ("Kidney", "reabsorbs Ca²⁺"), ("Calcitriol", "gut absorbs Ca²⁺")], inward=False, offset=90)

# u02-17 Reproductive cycles
chain("u02-17", "vet-oestrous-cycle", "The oestrous cycle",
      "Pregnancy blocks luteolysis: maternal recognition of pregnancy.",
      "A cycle: FSH grows follicles, which secrete oestrogen; high oestrogen switches to positive feedback and triggers the LH surge and ovulation; the corpus luteum secretes progesterone; in the non-pregnant cow, ewe, mare and sow, PGF2α from the uterus destroys the CL.",
      ["FSH: follicles.", "Oestrogen, LH surge.", "CL: progesterone.", "PGF2α: luteolysis."],
      ["FSH", "LH surge", "corpus luteum", "progesterone", "PGF2α", "Luteolysis"],
      [("FSH", "follicles grow"), ("Oestrogen", "oestrus"), ("LH surge", "ovulation"), ("Corpus luteum", "progesterone"), ("PGF2α", "luteolysis")],
      "", kind="cycle")

table("u02-17", "vet-cycle-species", "Cycles of the domestic species",
      "Cats, rabbits, ferrets and camelids are induced ovulators.",
      "Six species. Cow: all year, 21 days. Ewe: short-day breeder, 17 days. Mare: long-day breeder, 21 days, oestrus 5–7 days. Sow: all year, 21 days, oestrus within a week of weaning. Bitch: monoestrous, one or two cycles a year. Queen: long-day, induced ovulator.",
      ["Cow 21 d.", "Ewe 17 d, short-day.", "Mare 21 d, long-day.", "Sow 21 d.", "Bitch monoestrous.", "Queen induced."],
      ["21 days", "short-day breeder", "long-day breeder", "17 days", "monoestrous", "induced (reflex) ovulator"],
      [("Cow", "All year; 21 days"), ("Ewe", "Short-day breeder; 17 days"), ("Mare", "Long-day breeder; 21 days"), ("Sow", "All year; 21 days"),
       ("Bitch", "Monoestrous; 1–2 cycles a year"), ("Queen", "Long-day; induced ovulator")])

table("u02-17", "vet-mrp", "How pregnancy stops luteolysis",
      "Each species has its own maternal recognition signal.",
      "Three signals: ruminants, interferon-tau from the conceptus; pig, oestrogens from the conceptus; mare, migration of the conceptus around the uterus.",
      ["Ruminant: interferon-tau.", "Pig: oestrogens.", "Mare: migration."],
      ["maternal recognition of pregnancy", "interferon-tau", "oestrogens", "migration"],
      [("Ruminant", "Interferon-tau"), ("Pig", "Conceptus oestrogens"), ("Mare", "Conceptus migrates around the uterus")], colours=("a4", "a2", "a3"))

# u02-18 Pregnancy, parturition and lactation
table("u02-18", "vet-placenta-types", "Placental types and antibody transfer",
      "Epitheliochorial placentas pass no IgG: the newborn depends on colostrum.",
      "Three types. Diffuse, epitheliochorial (mare, sow): six layers, no antibody transfer. Cotyledonary, synepitheliochorial (cow, ewe, goat): cotyledons on caruncles form placentomes; no antibody transfer. Zonary, endotheliochorial (bitch, queen): a band; a small proportion of antibody crosses.",
      ["Diffuse: mare, sow.", "Cotyledonary: ruminants.", "Zonary: bitch, queen."],
      ["epitheliochorial", "Cotyledonary", "caruncles", "placentomes", "Zonary", "endotheliochorial"],
      [("Diffuse, epitheliochorial", "Mare, sow: no IgG crosses"), ("Cotyledonary, synepitheliochorial", "Cow, ewe, goat: placentomes"), ("Zonary, endotheliochorial", "Bitch, queen: a little IgG crosses")], colours=("a3", "a4", "a1"))

B.mk("u02-18", "vet-gestation", "graph", "Gestation lengths",
     "The sow's is \"three months, three weeks and three days\".",
     "Approximate gestation in days: bitch about 63 (from ovulation); queen 63–65; sow about 114; ewe about 147; goat about 150; cow about 283; mare about 340, with wide variation.",
     ["Bitch 63.", "Sow 114.", "Ewe 147.", "Cow 283.", "Mare 340."],
     terms=["63 days", "114 days", "147 days", "283 days", "340 days"],
     range={"x": [0, 360], "y": [0, 7]}, ticks=[[0, 63, 114, 147, 283, 340], []], grid=False, height=280,
     axisLabels=["days of gestation", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "6", "domain": [0, 63], "colour": "a1", "width": 8, "label": "bitch, queen", "labelAt": [120, 6]},
             {"expr": "5", "domain": [0, 114], "colour": "a5", "width": 8, "label": "sow", "labelAt": [150, 5]},
             {"expr": "4", "domain": [0, 147], "colour": "a4", "width": 8, "label": "ewe", "labelAt": [180, 4]},
             {"expr": "3", "domain": [0, 150], "colour": "a4", "width": 8, "label": "goat", "labelAt": [185, 3]},
             {"expr": "2", "domain": [0, 283], "colour": "a3", "width": 8, "label": "cow", "labelAt": [318, 2]},
             {"expr": "1", "domain": [0, 340], "colour": "a2", "width": 8, "label": "mare", "labelAt": [300, 0.45]}],
     checks=[{"type": "value", "expr": "2", "x": 280, "between": [1.9, 2.1], "name": "cow bar"}])

table("u02-18", "vet-progesterone-source", "Where pregnancy progesterone comes from",
      "Where the CL is the only source, removing it ends pregnancy.",
      "Three patterns. Bitch, goat, sow: corpus luteum throughout. Ewe: CL early, then the placenta from about 50 days (partly in the cow). Mare: endometrial cups make eCG from about day 35–40, supporting extra corpora lutea before the placenta takes over.",
      ["Bitch, goat, sow: CL.", "Ewe: placenta from 50 days.", "Mare: eCG."],
      ["corpus luteum throughout", "about 50 days", "endometrial cups", "eCG"],
      [("Bitch, goat, sow", "CL throughout"), ("Ewe (cow partly)", "CL, then placenta from ~50 days"), ("Mare", "Endometrial cups: eCG, extra CLs")], colours=("a1", "a4", "a3"))

chain("u02-18", "vet-parturition-trigger", "The fetus starts birth (ruminants)",
      "Stage 1 dilation, stage 2 expulsion of the fetus, stage 3 membranes.",
      "A chain: the fetal hypothalamic–pituitary–adrenal axis matures; fetal cortisol rises; the placenta converts progesterone to oestrogen and releases PGF2α; PGF2α causes luteolysis and contractions; fetal pressure on the cervix releases oxytocin (Ferguson reflex).",
      ["Fetal HPA axis.", "Fetal cortisol.", "Oestrogen, PGF2α.", "Oxytocin."],
      ["fetal hypothalamic–pituitary–adrenal axis", "cortisol", "PGF2α", "relaxin", "Ferguson reflex"],
      [("Fetal HPA axis matures", None), ("Fetal cortisol ↑", None), ("Progesterone → oestrogen", "PGF2α released"), ("Contractions", "relaxin softens cervix")],
      "oxytocin: Ferguson reflex")

row("u02-18", "vet-let-down", "Milk let-down",
    "Fear and pain release adrenaline, which blocks let-down.",
    "Three steps: suckling or milking stimulates release of oxytocin; oxytocin contracts the myoepithelial cells around the alveoli; milk is let down. Adrenaline blocks it.",
    ["Suckling.", "Oxytocin.", "Myoepithelial cells.", "Adrenaline blocks."],
    ["Oxytocin", "myoepithelial cells", "milk let-down", "adrenaline"],
    [("Suckling, milking", None, "a1"), ("Oxytocin", None, "a4"), ("Myoepithelial cells contract", "milk let-down", "good"), ("Adrenaline", "blocks it", "bad")], rowH=110)

B.save()
