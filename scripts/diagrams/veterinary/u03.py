"""Veterinary 03, biochemistry and genetics."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u03")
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


# u03-01 The animal cell
table("u03-01", "vet-membrane-transport", "Four ways across the membrane",
      "Secondary active transport uses the sodium gradient to move glucose and amino acids.",
      "Four mechanisms. Simple diffusion: small lipid-soluble molecules (O₂, CO₂, anaesthetic agents). Facilitated diffusion: channels and carriers (glucose via GLUT). Active transport: ATP-driven pumps (Na⁺/K⁺-ATPase). Endocytosis and exocytosis: vesicles (phagocytosis, secretion).",
      ["Simple diffusion.", "Facilitated diffusion.", "Active transport.", "Endo- and exocytosis."],
      ["Simple diffusion", "Facilitated diffusion", "Active transport", "secondary active transport", "Endocytosis"],
      [("Simple diffusion", "O₂, CO₂, anaesthetic agents"), ("Facilitated diffusion", "Channels, GLUT carriers; down gradient"),
       ("Active transport", "ATP pumps: Na⁺/K⁺-ATPase"), ("Endo-, exocytosis", "Phagocytosis; secretion")])

B.reuse("u03-01", "bio-organelles-al", "The organelles of a eukaryotic cell up close.")

table("u03-01", "vet-organelle-jobs", "Organelles with a clinical angle",
      "Phenobarbital makes the hepatocyte's smooth ER proliferate.",
      "Six organelles. Rough ER: secreted proteins (plasma cells, pancreatic acinar cells). Smooth ER: lipids, steroids, drug metabolism in hepatocytes. Golgi: packages proteins. Mitochondria: ATP; maternal genome. Lysosomes: acid hydrolases. Cilia: clear airway mucus.",
      ["RER.", "SER.", "Golgi.", "Mitochondria.", "Lysosomes.", "Cilia."],
      ["Rough endoplasmic reticulum", "Smooth endoplasmic reticulum", "phenobarbital", "Golgi apparatus", "Mitochondria", "Lysosomes", "cilia"],
      [("Rough ER", "Secreted proteins: plasma, acinar cells"), ("Smooth ER", "Steroids; drug metabolism (phenobarbital)"), ("Golgi", "Sorts and packages proteins"),
       ("Mitochondria", "ATP; inherited through the mother"), ("Lysosomes", "Acid hydrolases"), ("Cilia", "Clear mucus from airways")])

radial("u03-01", "vet-pcd", "Primary ciliary dyskinesia",
       "Sperm tails share the structure of cilia.",
       "Primary ciliary dyskinesia, an inherited defect of cilia in several dog breeds, in the centre with three effects: recurrent respiratory infection (mucus not cleared); infertility; situs inversus.",
       ["Respiratory infection.", "Infertility.", "Situs inversus."],
       ["Primary ciliary dyskinesia", "recurrent respiratory infection", "infertility", "situs inversus"],
       "Ciliary dyskinesia", [("Respiratory infection", "mucus not cleared"), ("Infertility", "sperm tails"), ("Situs inversus", None)], inward=False, offset=90)

# u03-02 Proteins and enzymes
stack("u03-02", "vet-protein-levels", "Four levels of protein structure",
      "Heat, extreme pH and some chemicals denature proteins: why heatstroke damages tissue.",
      "Primary: amino acid sequence. Secondary: α-helices and β-sheets (hydrogen bonds). Tertiary: overall 3D shape (side-chain interactions, disulfide bridges). Quaternary: several subunits, as in haemoglobin's four chains.",
      ["Primary.", "Secondary.", "Tertiary.", "Quaternary."],
      ["Primary", "Secondary", "Tertiary", "Quaternary", "denature"],
      [("Primary", "amino acid sequence"), ("Secondary", "α-helix, β-sheet"), ("Tertiary", "3D shape; disulfide bridges"), ("Quaternary", "subunits: haemoglobin ×4")], "sequence → assembly")

B.reuse("u03-02", "bio-enzyme-inhibition", "Competitive inhibitors raise apparent Km; non-competitive inhibitors lower Vmax.")

table("u03-02", "vet-enzyme-species", "Which enzyme, which tissue, which species",
      "Tissue distribution differs between species: ALT is of little use in horses and cattle.",
      "Five enzymes. ALT: liver-specific in dogs and cats. SDH or GLDH: liver in large animals. AST: liver or muscle, read with CK, which is muscle-specific. ALP: cholestasis, bone growth, and a steroid-induced isoenzyme in dogs. GGT: cholestasis, useful in horses and ruminants; high in calves that have suckled colostrum.",
      ["ALT: dog, cat liver.", "SDH, GLDH: large animals.", "AST with CK.", "ALP: steroids in dogs.", "GGT: colostrum."],
      ["ALT", "SDH", "GLDH", "CK", "ALP", "GGT"],
      [("ALT", "Liver in dogs and cats only"), ("SDH, GLDH", "Liver in horses, cattle"), ("AST + CK", "AST liver or muscle; CK muscle only"),
       ("ALP", "Cholestasis, bone; steroid isoenzyme (dog)"), ("GGT", "Cholestasis; high after colostrum")])

# u03-03 Carbohydrate metabolism
chain("u03-03", "vet-glucose-atp", "From glucose to ATP",
      "Without oxygen pyruvate becomes lactate: lactic acidosis in shock.",
      "A chain: glycolysis in the cytoplasm (2 pyruvate, 2 ATP net); link reaction (pyruvate to acetyl-CoA, needs thiamine); Krebs cycle (CO₂, NADH, FADH₂); oxidative phosphorylation (electron transport chain, ATP synthase; blocked by cyanide). Total about 30–32 ATP aerobically against 2 anaerobically.",
      ["Glycolysis: 2 ATP.", "Link: thiamine.", "Krebs.", "Oxidative phosphorylation.", "30–32 ATP."],
      ["Glycolysis", "Link reaction", "thiamine", "Krebs", "Oxidative phosphorylation", "Cyanide", "30–32 ATP"],
      [("Glycolysis", "2 ATP; no O₂ needed"), ("Link reaction", "needs thiamine (B1)"), ("Krebs cycle", "NADH, FADH₂"), ("Electron transport", "cyanide blocks")],
      "≈ 30–32 ATP per glucose")

B.mk("u03-03", "vet-glucose-hormones", "blocks", "Hormones that store and release glucose",
     "Ruminants and fasting carnivores depend on gluconeogenesis.",
     "Insulin promotes glycogen synthesis and glucose uptake. Glucagon, adrenaline and cortisol promote glycogen breakdown and gluconeogenesis from lactate, glycerol, propionate and most amino acids.",
     ["Insulin: store.", "Glucagon, adrenaline, cortisol: release."],
     terms=["Insulin", "glucagon", "adrenaline", "cortisol", "Gluconeogenesis", "propionate"],
     cols=2, rows=2, cover=True, rowH=70, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Insulin", "note": "store", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Glucagon, adrenaline, cortisol", "note": "release", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Glycogen synthesis, glucose uptake", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Glycogen breakdown, gluconeogenesis", "note": "lactate, glycerol, propionate, amino acids", "col": 1, "row": 1, "colour": "a3"}])

table("u03-03", "vet-carb-clinical", "Carbohydrate metabolism in the clinic",
      "Cat haemoglobin is especially susceptible to oxidation.",
      "Four conditions. Xylitol: massive insulin release in dogs, hypoglycaemia and liver failure. PSSM1: GYS1 mutation, abnormal muscle glycogen, tying up. Heinz body anaemia: onions, garlic, paracetamol overwhelm NADPH–glutathione. Thiamine deficiency: link reaction blocked; brain damaged first.",
      ["Xylitol: hypoglycaemia.", "PSSM1: tying up.", "Heinz bodies.", "Thiamine: brain."],
      ["Xylitol", "PSSM1", "Heinz body", "glutathione", "Thiamine deficiency"],
      [("Xylitol (dog)", "Insulin surge → hypoglycaemia"), ("PSSM1 (horse)", "GYS1: abnormal glycogen, tying up"),
       ("Heinz body anaemia", "Onion, garlic, paracetamol: NADPH overwhelmed"), ("Thiamine deficiency", "Link reaction blocked; brain first")])

# u03-04 Lipid metabolism and ketogenesis
radial("u03-04", "vet-lipolysis-control", "What controls fat release",
       "Glycerol released with the fatty acids can feed gluconeogenesis.",
       "Hormone-sensitive lipase in adipose tissue in the centre, releasing NEFA and glycerol. Insulin inhibits it; glucagon, adrenaline and cortisol stimulate it.",
       ["Insulin inhibits.", "Glucagon stimulates.", "Adrenaline stimulates.", "Cortisol stimulates."],
       ["hormone-sensitive lipase", "non-esterified fatty acids", "insulin inhibits it"],
       "Hormone-sensitive lipase", [("Insulin", "inhibits"), ("Glucagon", "stimulates"), ("Adrenaline", "stimulates"), ("Cortisol", "stimulates")])

chain("u03-04", "vet-ketogenesis", "Why ketones form",
      "A herd cut-off of about 1.2 mmol/L BHB is often used to detect subclinical ketosis.",
      "A chain: fat mobilised as NEFA; liver β-oxidation to acetyl-CoA; oxaloacetate scarce because it is diverted to gluconeogenesis; acetyl-CoA cannot enter the Krebs cycle; ketone bodies form (acetoacetate, β-hydroxybutyrate, acetone).",
      ["NEFA.", "β-oxidation.", "Oxaloacetate scarce.", "Ketones."],
      ["β-oxidation", "carnitine", "oxaloacetate", "ketone bodies", "β-hydroxybutyrate", "acetone"],
      [("NEFA to liver", None), ("β-oxidation", "carnitine carries in"), ("Acetyl-CoA", None), ("Oxaloacetate scarce", "used for gluconeogenesis")],
      "ketone bodies: acetoacetate, BHB, acetone")

table("u03-04", "vet-fatty-liver-species", "Fat-mobilisation diseases by species",
      "Prolonged anorexia in a cat is never ignored.",
      "Four diseases. Pregnancy toxaemia: ewes with twins or triplets in late pregnancy. Feline hepatic lipidosis: overweight cats that stop eating. Equine hyperlipaemia: fat ponies, donkeys and miniature horses that stop eating; milky plasma. Diabetic ketoacidosis: lipolysis unchecked without insulin.",
      ["Ewe: twin lamb disease.", "Cat: hepatic lipidosis.", "Pony: hyperlipaemia.", "Diabetic: ketoacidosis."],
      ["Pregnancy toxaemia", "Feline hepatic lipidosis", "Equine hyperlipaemia", "Diabetic ketoacidosis"],
      [("Ewe, late pregnancy", "Pregnancy toxaemia (twin lamb)"), ("Overweight cat, anorexic", "Hepatic lipidosis"),
       ("Pony, donkey, miniature", "Hyperlipaemia: milky plasma"), ("Diabetic", "Ketoacidosis")])

# u03-05 Protein and nitrogen
row("u03-05", "vet-nitrogen-balance", "Nitrogen balance",
    "Pig and poultry diets are formulated around lysine and methionine.",
    "Nitrogen eaten compared with nitrogen excreted. Positive balance: growing, pregnant, lactating. Negative balance: starving or catabolic animals losing body protein.",
    ["Positive: growth, pregnancy, lactation.", "Negative: starvation."],
    ["Nitrogen balance", "positive balance", "negative balance"],
    [("Positive balance", "growing, pregnant, lactating", "good"), ("Negative balance", "starving, catabolic", "bad")])

chain("u03-05", "vet-urea-cycle-path", "Disposing of amino nitrogen",
      "Cats cannot make enough arginine for the urea cycle.",
      "A chain: transamination moves the amino group to α-ketoglutarate, forming glutamate (ALT, AST, vitamin B6); deamination releases ammonia; the urea cycle in the liver combines ammonia and CO₂ into urea, using arginine; the kidney excretes urea.",
      ["Transamination.", "Deamination: ammonia.", "Urea cycle.", "Excretion."],
      ["Transamination", "glutamate", "Deamination", "ammonia", "Urea cycle", "arginine"],
      [("Transamination", "ALT, AST; vitamin B6"), ("Glutamate", None), ("Deamination", "ammonia: toxic"), ("Urea cycle", "liver; needs arginine")],
      "urea excreted by the kidney")

row("u03-05", "vet-nitrogen-waste", "Nitrogen waste by animal group",
    "Uric acid needs little water: it suits an egg-bound embryo and flight.",
    "Three strategies. Ammonotelic: most fish excrete ammonia. Ureotelic: mammals excrete urea. Uricotelic: birds and most reptiles excrete insoluble uric acid; in dehydration or kidney disease it precipitates as gout.",
    ["Fish: ammonia.", "Mammals: urea.", "Birds, reptiles: uric acid."],
    ["ammonotelic", "ureotelic", "uricotelic", "gout"],
    [("Ammonotelic", "fish: ammonia", "a4"), ("Ureotelic", "mammals: urea", "a1"), ("Uricotelic", "birds, reptiles: uric acid → gout", "a3")])

table("u03-05", "vet-nitrogen-species", "Nitrogen diseases by species",
      "A backcross programme brought the normal urate gene into some Dalmatian lines.",
      "Four. Cat: a meal without arginine causes hyperammonaemia within hours. Dalmatian: SLC2A9 mutation, uric acid not converted to allantoin, urate stones. Birds and reptiles: gout. Ruminants: urea poisoning.",
      ["Cat: arginine.", "Dalmatian: urate stones.", "Birds: gout.", "Ruminant: urea poisoning."],
      ["hyperammonaemia", "SLC2A9", "urate stones", "gout", "Urea poisoning"],
      [("Cat", "No arginine → hyperammonaemia"), ("Dalmatian", "SLC2A9: urate stones"), ("Birds, reptiles", "Uric acid precipitates: gout"), ("Ruminant", "Urea poisoning: ammonia")])

# u03-06 Energy metabolism in the ruminant
table("u03-06", "vet-vfa-fates", "Where each VFA goes",
      "Lactose draws water into milk, so glucose supply sets milk volume.",
      "Acetate escapes the liver for muscle, adipose and milk fat. Propionate is taken up by the liver and made into glucose. Butyrate becomes β-hydroxybutyrate in the rumen wall and fuels many tissues.",
      ["Acetate: peripheral tissues.", "Propionate: liver glucose.", "Butyrate: BHB."],
      ["Acetate", "Propionate", "Butyrate", "lactose"],
      [("Acetate", "Passes liver → muscle, fat, milk fat"), ("Propionate", "Liver → glucose (main precursor)"), ("Butyrate", "Rumen wall → BHB fuel")], colours=("a1", "a3", "a4"))

stack("u03-06", "vet-energy-partition", "From gross to net energy",
      "ME, in MJ per kg of dry matter, is the basis of the UK ruminant feeding system.",
      "Gross energy minus faecal energy is digestible energy; minus urine and methane energy is metabolisable energy; minus heat increment is net energy, available for maintenance and production.",
      ["GE.", "DE: minus faeces.", "ME: minus urine, methane.", "NE: minus heat increment."],
      ["Gross energy", "digestible energy", "metabolisable energy", "net energy", "heat increment"],
      [("Gross energy (GE)", "all energy in the feed"), ("Digestible energy (DE)", "− faecal energy"), ("Metabolisable energy (ME)", "− urine and methane"), ("Net energy (NE)", "− heat increment")], "losses at each step")

radial("u03-06", "vet-transition-risks", "Risks of the overconditioned transition cow",
       "Herds monitor BCS, NEFA before calving and BHB after.",
       "An overconditioned cow at calving eats less and mobilises more fat; six risks around her: fatty liver; ketosis; displaced abomasum; retained fetal membranes; metritis; poor fertility.",
       ["Fatty liver.", "Ketosis.", "Displaced abomasum.", "Retained membranes.", "Metritis.", "Poor fertility."],
       ["negative energy balance", "fatty liver", "ketosis", "displaced abomasum", "retained fetal membranes", "metritis"],
       "Fat cow at calving", [("Fatty liver", None), ("Ketosis", None), ("Displaced abomasum", None), ("Retained membranes", None), ("Metritis", None), ("Poor fertility", None)], inward=False, offset=0)

# u03-07 Minerals, trace elements, vitamins
table("u03-07", "vet-major-minerals", "Major minerals and their failures",
      "Magnesium has no large store, so supply must be continuous.",
      "Three. A meat-only diet (high phosphorus, low calcium): nutritional secondary hyperparathyroidism, folding bones. Hypocalcaemia around calving: milk fever. Low magnesium on lush spring grass: hypomagnesaemic tetany (grass staggers).",
      ["Meat diet: NSHP.", "Calving: milk fever.", "Spring grass: grass staggers."],
      ["nutritional secondary hyperparathyroidism", "milk fever", "hypomagnesaemic tetany", "grass staggers"],
      [("All-meat diet", "Ca:P wrong → folding bones (NSHP)"), ("Calving cow", "Hypocalcaemia: milk fever"), ("Lush spring grass", "Low Mg: grass staggers")], colours=("a3", "a1", "a4"))

table("u03-07", "vet-trace-elements", "Trace elements: deficiency and excess",
      "Never feed sheep cattle or pig feeds with added copper.",
      "Six elements. Copper: deficiency causes swayback; sheep are very susceptible to toxicity (haemolytic crisis). Selenium with vitamin E: white muscle disease, mulberry heart disease. Cobalt: vitamin B12, pine in lambs. Iodine: goitre. Iron: piglet anaemia. Zinc: zinc-responsive dermatosis in Huskies.",
      ["Copper.", "Selenium.", "Cobalt.", "Iodine.", "Iron.", "Zinc."],
      ["swayback", "copper toxicity", "white muscle disease", "mulberry heart disease", "Cobalt", "goitre", "Piglets", "zinc-responsive dermatosis"],
      [("Copper", "Low: swayback; sheep: toxicity"), ("Selenium + vit E", "White muscle; mulberry heart"), ("Cobalt", "B12: pine in lambs"),
       ("Iodine", "Goitre, weak lambs"), ("Iron", "Piglet anaemia: inject early"), ("Zinc", "Dermatosis in Huskies")])

table("u03-07", "vet-vitamin-species", "Vitamin needs differ by species",
      "Fat-soluble: A, D, E, K. Water-soluble: B group and C.",
      "Four differences. Cats need preformed vitamin A and niacin. Guinea pigs cannot make vitamin C: scurvy. Ruminant microbes make B vitamins and vitamin K. Cats and dogs make little vitamin D in skin; indoor reptiles need UVB.",
      ["Cat: vitamin A.", "Guinea pig: vitamin C.", "Ruminant: B, K made.", "Vitamin D: diet or UVB."],
      ["vitamin A", "guinea pigs", "vitamin C", "Vitamin D", "UVB"],
      [("Cat", "Preformed vitamin A, niacin"), ("Guinea pig", "Needs vitamin C: scurvy"), ("Adult ruminant", "Microbes make B vitamins, K"), ("Cat, dog, reptile", "Vitamin D from diet; reptiles UVB")])

# u03-08 DNA, genes and expression
B.reuse("u03-08", "bio-translation", "Ribosomes read mRNA codons and tRNAs bring the amino acids.")

table("u03-08", "vet-mutation-types", "Kinds of mutation, with dog examples",
      "A SINE insertion in PMEL makes the merle coat.",
      "Four kinds. Point mutations: missense, nonsense or silent. Insertions and deletions: a frameshift if not a multiple of three. Mobile element insertions: SINE in PMEL (merle); FGF4 retrogene (chondrodystrophy). Copy number and chromosomal changes.",
      ["Point.", "Frameshift.", "Mobile element.", "Chromosomal."],
      ["Point mutations", "missense", "nonsense", "frameshift", "PMEL", "merle", "FGF4"],
      [("Point mutation", "Missense, nonsense, silent"), ("Insertion, deletion", "Frameshift unless ×3"), ("Mobile element", "SINE in PMEL: merle; FGF4: chondrodystrophy"), ("Chromosomal", "Aneuploidy, translocation")])

B.mk("u03-08", "vet-chromosome-numbers", "graph", "Diploid chromosome numbers",
     "Dogs have long stretches of shared DNA within breeds, so single-gene diseases map efficiently.",
     "Diploid numbers: dog 78, chicken 78, horse 64, cattle 60, sheep 54, pig 38, cat 38.",
     ["Dog, chicken 78.", "Horse 64.", "Cattle 60.", "Sheep 54.", "Pig, cat 38."],
     terms=["dog 78", "horse 64", "cattle 60", "sheep 54", "cat 38"],
     range={"x": [0, 90], "y": [0, 6]}, ticks=[[0, 38, 54, 64, 78], []], grid=False, height=260,
     axisLabels=["diploid chromosome number", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "5", "domain": [0, 78], "colour": "a1", "width": 8, "label": "dog, chicken", "labelAt": [84, 5.4]},
             {"expr": "4", "domain": [0, 64], "colour": "a3", "width": 8, "label": "horse", "labelAt": [72, 4]},
             {"expr": "3", "domain": [0, 60], "colour": "a4", "width": 8, "label": "cattle", "labelAt": [69, 3]},
             {"expr": "2", "domain": [0, 54], "colour": "a5", "width": 8, "label": "sheep", "labelAt": [62, 2]},
             {"expr": "1", "domain": [0, 38], "colour": "a2", "width": 8, "label": "pig, cat", "labelAt": [48, 1]}],
     checks=[{"type": "value", "expr": "5", "x": 70, "between": [4.9, 5.1], "name": "dog bar"}])

# u03-09 Mendelian inheritance
B.mk("u03-09", "vet-monohybrid", "blocks", "A monohybrid cross: Aa × Aa",
     "Genotypes 1 AA : 2 Aa : 1 aa; phenotypes 3 dominant : 1 recessive.",
     "A Punnett square. Each parent gives A or a. Offspring: AA, Aa, Aa, aa. Three show the dominant trait; one, aa, shows the recessive trait.",
     ["AA.", "Aa ×2.", "aa.", "3 : 1."],
     terms=["1 AA : 2 Aa : 1 aa", "3 dominant : 1 recessive", "Segregation"],
     cols=3, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=64,
     blocks=[{"label": "×", "col": 0, "row": 0, "colour": "muted"}, {"label": "A", "col": 1, "row": 0, "colour": "a1"}, {"label": "a", "col": 2, "row": 0, "colour": "a3"},
             {"label": "A", "col": 0, "row": 1, "colour": "a1"}, {"label": "AA", "col": 1, "row": 1, "colour": "a1"}, {"label": "Aa", "col": 2, "row": 1, "colour": "a5"},
             {"label": "a", "col": 0, "row": 2, "colour": "a3"}, {"label": "Aa", "col": 1, "row": 2, "colour": "a5"}, {"label": "aa", "note": "recessive", "col": 2, "row": 2, "colour": "a3"}])

B.mk("u03-09", "vet-labrador-epistasis", "blocks", "Labrador colour: 9 black : 3 chocolate : 4 yellow",
     "ee dogs are yellow whatever their B genotype.",
     "From BbEe × BbEe. Out of 16: B_E_ black 9; bbE_ chocolate 3; B_ee and bbee yellow, 3 + 1 = 4. The E locus is epistatic to the B locus.",
     ["Black 9.", "Chocolate 3.", "Yellow 4."],
     terms=["9 black : 3 chocolate : 4 yellow", "Epistasis", "ee", "BbEe"],
     cols=16, rows=2, cover=True, rowH=70,
     blocks=[{"label": "B_E_: black", "note": "9/16", "col": 0, "row": 0, "cs": 9, "colour": "muted"},
             {"label": "bbE_: chocolate", "note": "3/16", "col": 9, "row": 0, "cs": 3, "colour": "a3"},
             {"label": "ee: yellow", "note": "4/16", "col": 12, "row": 0, "cs": 4, "colour": "a4"},
             {"label": "E needed to show B or b pigment", "col": 0, "row": 1, "cs": 12, "colour": "a1"},
             {"label": "B_ee 3 + bbee 1", "col": 12, "row": 1, "cs": 4, "colour": "a4"}])

table("u03-09", "vet-dominance-types", "Beyond simple dominance",
      "Merle × merle matings produce double merles, often deaf or blind.",
      "Four patterns. Incomplete dominance: cream dilution in horses (palomino with one copy, cremello with two). Codominance: AB cats show both antigens. Epistasis: the E locus in Labradors. Lethal alleles: Manx, homozygotes die, two tailless to one tailed.",
      ["Incomplete: cream.", "Codominance: AB cat.", "Epistasis: E locus.", "Lethal: Manx."],
      ["Incomplete dominance", "palomino", "Codominance", "Epistasis", "Manx"],
      [("Incomplete dominance", "Cream: palomino ×1, cremello ×2"), ("Codominance", "AB cat; roan Shorthorn"), ("Epistasis", "ee Labrador is yellow"), ("Lethal allele", "Manx: 2 tailless : 1 tailed")])

# u03-10 Sex-linked and polygenic
B.reuse("u03-10", "bio-xlinked-cross", "A carrier mother and an unaffected father: half her sons are affected, half her daughters carriers.")

table("u03-10", "vet-sex-traits", "Sex-linked, sex-limited, sex-influenced",
      "In birds females are ZW and males ZZ.",
      "Four. X-linked recessive: mostly males; haemophilia A and B in dogs. Sex-limited: carried by both, expressed in one (milk yield, cryptorchidism). Sex-influenced: horned allele dominant in rams, recessive in ewes. Autosexing: Z-linked barring lets chicks be sexed.",
      ["X-linked: haemophilia.", "Sex-limited: milk yield.", "Sex-influenced: horns.", "Autosexing: barring."],
      ["X-linked recessive", "Haemophilia A", "Sex-limited", "Sex-influenced", "Autosexing"],
      [("X-linked recessive", "Haemophilia A, B: mostly males"), ("Sex-limited", "Milk yield; cryptorchidism"), ("Sex-influenced", "Horns: dominant in rams"), ("Autosexing (poultry)", "Z-linked barring, feathering")])

B.mk("u03-10", "vet-heritability", "graph", "Typical heritabilities",
     "Selection works fastest on highly heritable traits.",
     "Narrow-sense heritability on a 0–1 scale: fertility traits low, often under 0.1; growth and milk yield moderate, about 0.2–0.4; carcass and conformation moderate to high (shown schematically as 0.3–0.6).",
     ["Fertility < 0.1.", "Growth, milk 0.2–0.4.", "Carcass moderate–high."],
     terms=["h² = VA / VP", "under 0.1", "0.2–0.4", "moderate to high"],
     range={"x": [0, 1], "y": [0, 4]}, ticks=[[0, 0.1, 0.2, 0.4, 0.6, 1], []], grid=False, height=220,
     axisLabels=["heritability h²", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "3", "domain": [0, 0.1], "colour": "a2", "width": 8, "label": "fertility", "labelAt": [0.22, 3]},
             {"expr": "2", "domain": [0.2, 0.4], "colour": "a1", "width": 8, "label": "growth, milk yield", "labelAt": [0.58, 2]},
             {"expr": "1", "domain": [0.3, 0.6], "colour": "a4", "width": 8, "label": "carcass, conformation", "labelAt": [0.84, 1.35]}],
     checks=[{"type": "value", "expr": "2", "x": 0.3, "between": [1.9, 2.1], "name": "growth bar"}])

# u03-11 Inherited disease and schemes
table("u03-11", "vet-inherited-species", "Inherited diseases by species",
      "BLAD and CVM spread through popular AI sires; testing now controls them.",
      "Four species. Dog: PRA, hip and elbow dysplasia, MMVD and Chiari-like malformation in Cavaliers, BOAS. Cat: PKD in Persians, HCM in Maine Coons, osteochondrodysplasia in Scottish Folds. Horse: HYPP, SCID, overo lethal white. Cattle: BLAD and CVM in Holsteins.",
      ["Dog.", "Cat.", "Horse.", "Cattle."],
      ["progressive retinal atrophy", "polycystic kidney disease", "hypertrophic cardiomyopathy", "HYPP", "SCID", "BLAD"],
      [("Dog", "PRA, hip/elbow dysplasia, BOAS, MMVD"), ("Cat", "PKD (Persian), HCM (Maine Coon), Fold OCD"), ("Horse", "HYPP, SCID, overo lethal white"), ("Cattle", "BLAD, CVM (Holstein)")])

table("u03-11", "vet-uk-schemes", "UK breed health schemes",
      "Use breeding dogs with hip scores well below the breed median.",
      "Five schemes. Hip: nine features per hip, 0–53 a hip, 0–106 total; lower is better. Elbow: graded 0–3, the worse elbow counts. Eye scheme: panellist examination, gonioscopy. CM/SM: MRI. BOAS: exercise test grading. EBVs combine relatives' results.",
      ["Hip 0–106.", "Elbow 0–3.", "Eye.", "CM/SM MRI.", "BOAS grade."],
      ["Hip Dysplasia Scheme", "0–106", "breed median", "Elbow Dysplasia Scheme", "Eye Scheme", "BOAS Respiratory Function Grading"],
      [("Hip scheme", "0–53 per hip, 0–106 total; lower better"), ("Elbow scheme", "0–3; worse elbow counts"), ("Eye scheme", "Panellist exam; gonioscopy"),
       ("CM/SM scheme", "MRI"), ("BOAS grading", "Exercise test"), ("EBVs", "Own + relatives' results")])

radial("u03-11", "vet-conformation-harm", "When the breed standard causes disease",
       "The Animal Welfare Act 2006 applies to breeders.",
       "Breed-defining features in the centre with four harms: short muzzles cause BOAS, eye problems and dental crowding; folded ears come from a cartilage defect; skin folds cause infections; large heads cause birth difficulty and caesareans.",
       ["Short muzzle.", "Folded ears.", "Skin folds.", "Large heads."],
       ["short muzzles", "folded ears", "skin folds", "caesarean"],
       "Extreme conformation", [("Short muzzle", "BOAS, eyes, teeth"), ("Folded ears", "cartilage defect"), ("Skin folds", "infection"), ("Large head", "caesarean")], inward=False)

# u03-12 Genetic testing
row("u03-12", "vet-test-kinds", "Kinds of DNA test",
    "A direct mutation test is the most reliable.",
    "Four kinds. Direct mutation test: detects the variant itself. Linked-marker test: a nearby variant; recombination can make it wrong. Parentage: microsatellite or SNP panels. Genomic panels: tens of thousands of SNPs estimate breeding values.",
    ["Direct.", "Linked marker.", "Parentage.", "Genomic panel."],
    ["direct mutation test", "linked-marker test", "Parentage", "Genomic panels"],
    [("Direct mutation", "most reliable", "good"), ("Linked marker", "recombination errors", "a3"), ("Parentage", "microsatellites, SNPs", "a1"), ("Genomic panel", "breeding values", "a5")], rowH=110)

B.mk("u03-12", "vet-carrier-mating", "blocks", "Carrier × clear: no affected pups",
     "A carrier passes the variant to about half its offspring.",
     "A Punnett square: a carrier (N/m) mated with a clear dog (N/N). Offspring: half clear (N/N), half carriers (N/m), none affected. Two carriers mated would give a quarter affected.",
     ["Half clear.", "Half carriers.", "None affected."],
     terms=["Clear", "Carrier", "Affected", "about half its offspring"],
     cols=3, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=64,
     blocks=[{"label": "×", "col": 0, "row": 0, "colour": "muted"}, {"label": "Carrier: N", "col": 1, "row": 0, "colour": "a1"}, {"label": "Carrier: m", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Clear: N", "col": 0, "row": 1, "colour": "a1"}, {"label": "N/N clear", "col": 1, "row": 1, "colour": "good"}, {"label": "N/m carrier", "col": 2, "row": 1, "colour": "a3"},
             {"label": "Clear: N", "col": 0, "row": 2, "colour": "a1"}, {"label": "N/N clear", "col": 1, "row": 2, "colour": "good"}, {"label": "N/m carrier", "col": 2, "row": 2, "colour": "a3"}])

radial("u03-12", "vet-test-limits", "Limits of a DNA result",
       "A result describes risk, not certainty.",
       "A DNA test result in the centre with four limits: penetrance (many SOD1 homozygotes never develop degenerative myelopathy); breed specificity; direct-to-owner panels not validated for the breed; only known variants are covered.",
       ["Penetrance.", "Breed specificity.", "Owner panels.", "Known variants only."],
       ["Penetrance", "SOD1", "degenerative myelopathy", "Breed specificity", "known variants"],
       "DNA test result", [("Penetrance", "SOD1 and DM"), ("Breed specificity", None), ("Owner panels", "not validated"), ("Known variants only", None)])

chain("u03-12", "vet-genomic-selection", "Genomic selection in dairy cattle",
      "Roughly halving the generation interval greatly speeds progress.",
      "A chain: a reference population with genotypes and performance records; a young bull or heifer is SNP-genotyped; its breeding value is predicted; it is selected before it has offspring.",
      ["Reference population.", "Genotype the young animal.", "Predict value.", "Select early."],
      ["reference population", "SNP genotypes", "generation interval"],
      [("Reference population", "genotypes + records"), ("Genotype young animal", "SNPs"), ("Predict breeding value", None)],
      "select before offspring: generation interval halved")

# u03-13 Population genetics
B.reuse("u03-13", "bio-hardy-weinberg", "p², 2pq and q² plotted against allele frequency.")

B.mk("u03-13", "vet-inbreeding-f", "graph", "Coefficient of inbreeding by mating",
     "Inbreeding raises homozygosity and exposes recessive disease.",
     "F for the offspring of: full siblings or parent and offspring 0.25; half-siblings 0.125; first cousins 0.0625. A conservation aim is under about 1% (0.01) per generation.",
     ["Full sibs 0.25.", "Half sibs 0.125.", "Cousins 0.0625."],
     terms=["F = 0.25", "0.125", "0.0625", "1% per generation"],
     range={"x": [0, 0.3], "y": [0, 4]}, ticks=[[0, 0.0625, 0.125, 0.25], []], grid=False, height=220,
     axisLabels=["coefficient of inbreeding F", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "3", "domain": [0, 0.25], "colour": "a2", "width": 8, "label": "full sibs, parent–offspring", "labelAt": [0.13, 3.45]},
             {"expr": "2", "domain": [0, 0.125], "colour": "a3", "width": 8, "label": "half sibs", "labelAt": [0.17, 2]},
             {"expr": "1", "domain": [0, 0.0625], "colour": "a1", "width": 8, "label": "first cousins", "labelAt": [0.12, 1]}],
     checks=[{"type": "value", "expr": "3", "x": 0.2, "between": [2.9, 3.1], "name": "full sib bar"}])

row("u03-13", "vet-ne-erosion", "What shrinks effective population size",
    "Many pedigree breeds have an Ne below 100 despite tens of thousands of dogs.",
    "Two drivers and one tool. Popular-sire effect: one male's alleles spread through a breed. Closed stud books: no new genes enter. Mate Select calculates the inbreeding coefficient of a proposed mating.",
    ["Popular sire.", "Closed stud book.", "Mate Select."],
    ["Popular-sire effect", "Closed stud books", "Mate Select", "Effective population size"],
    [("Popular-sire effect", "hidden recessives spread", "a2"), ("Closed stud book", "inbreeding rises steadily", "a3"), ("Mate Select", "checks F of a mating", "good")])

# u03-14 Breeding and selection
B.mk("u03-14", "vet-breeders-equation", "blocks", "The breeder's equation, worked",
     "Illustrative numbers.",
     "R = h² × S. Illustrative: herd mean 300 kg, selected parents average 340 kg, so S = 40 kg; with h² = 0.3, R = 12 kg, so the next generation averages about 312 kg.",
     ["S = 40 kg.", "h² = 0.3.", "R = 12 kg."],
     terms=["R = h² × S", "selection differential"],
     cols=3, rows=2, cover=True, rowH=76,
     blocks=[{"label": "S = 340 − 300 = 40 kg", "note": "selection differential", "col": 0, "row": 0, "colour": "a1"},
             {"label": "h² = 0.3", "note": "heritability", "col": 1, "row": 0, "colour": "a4"},
             {"label": "R = 0.3 × 40 = 12 kg", "note": "response", "col": 2, "row": 0, "colour": "good"},
             {"label": "Next generation ≈ 312 kg", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

table("u03-14", "vet-breeding-tools", "Tools for faster genetic gain",
      "Heterosis is strongest for low-heritability traits such as fertility.",
      "Five tools. EBVs and selection indices (the Profitable Lifetime Index weighs fertility, health, longevity). Artificial insemination multiplies the best males. Embryo transfer multiplies females. Sexed semen gives more heifers. Crossbreeding gives heterosis.",
      ["EBVs, indices.", "AI.", "Embryo transfer.", "Sexed semen.", "Crossbreeding."],
      ["Estimated breeding values", "Profitable Lifetime Index", "Artificial insemination", "embryo transfer", "sexed semen", "heterosis"],
      [("EBVs, indices", "PLI: fertility, health, longevity"), ("Artificial insemination", "More use of best males"), ("Embryo transfer", "More use of best females"),
       ("Sexed semen", "More heifers"), ("Crossbreeding", "Heterosis: fertility, survival")])

table("u03-14", "vet-selection-costs", "The welfare cost of narrow selection",
      "The fix: broader indices and breed standards that prioritise health.",
      "Three examples. Broilers: fast growth, leg disorders and heart failure. High-yielding dairy cows: fertility declined until added to indices. Brachycephalic dogs and cats: airway disease.",
      ["Broilers.", "Dairy fertility.", "Brachycephaly."],
      ["broiler", "fertility", "brachycephalic"],
      [("Broiler chickens", "Leg disorders, heart failure"), ("High-yield dairy cows", "Fertility fell"), ("Brachycephalic breeds", "Airway disease")], colours=("a3", "a1", "a2"))

# u03-15 Embryology
chain("u03-15", "vet-early-embryo", "The first days",
      "In the mare only fertilised embryos enter the uterus, around day 6.",
      "A chain: fertilisation in the uterine tube; cleavage to a morula; blastocyst with trophoblast and inner cell mass; hatching from the zona pellucida (cattle days 9–11); elongation in ungulates, or a spherical capsule that moves around the uterus in the horse until about day 16.",
      ["Fertilisation.", "Morula.", "Blastocyst.", "Hatching.", "Elongation."],
      ["Fertilisation", "morula", "blastocyst", "trophoblast", "inner cell mass", "zona pellucida"],
      [("Fertilisation", "uterine tube"), ("Morula", None), ("Blastocyst", "trophoblast + inner cell mass"), ("Hatching", "cattle days 9–11")],
      "elongation (ungulates) or capsule (horse)")

B.reuse("u03-15", "bio-germ-layers", "Ectoderm, mesoderm and endoderm and what each forms.")

table("u03-15", "vet-extraembryonic", "Extraembryonic membranes",
      "Allantois and chorion fuse to form the chorioallantoic placenta.",
      "Four membranes: amnion encloses the embryo in fluid; chorion forms the outer placenta; allantois collects waste; yolk sac is important early in the horse, dog and cat.",
      ["Amnion.", "Chorion.", "Allantois.", "Yolk sac."],
      ["amnion", "chorion", "allantois", "yolk sac"],
      [("Amnion", "Fluid around the embryo"), ("Chorion", "Outer layer of placenta"), ("Allantois", "Waste; fuses with chorion"), ("Yolk sac", "Early: horse, dog, cat")])

chain("u03-15", "vet-sex-determination", "Building a male",
      "The gubernaculum guides testicular descent.",
      "A chain: SRY on the Y chromosome; indifferent gonads become testes; anti-Müllerian hormone makes female ducts regress; testosterone builds the male tract; the testes descend.",
      ["SRY.", "Testes.", "AMH.", "Testosterone.", "Descent."],
      ["SRY", "anti-Müllerian hormone", "testosterone", "gubernaculum"],
      [("SRY", "Y chromosome"), ("Testes form", None), ("Anti-Müllerian hormone", "female ducts regress"), ("Testosterone", "male tract")],
      "testes descend (gubernaculum)")

# u03-16 Congenital abnormalities
radial("u03-16", "vet-teratogen-causes", "Five causes of congenital defects",
       "Arthrogryposis and hydranencephaly suggest Schmallenberg.",
       "Congenital defect in the centre with five causes: genetic (complex vertebral malformation); infectious (BVD, Schmallenberg, bluetongue, panleucopenia); toxic and drug (Veratrum, griseofulvin); nutritional (iodine, copper, vitamin A); physical (high temperature, crowding).",
       ["Genetic.", "Infectious.", "Toxic, drug.", "Nutritional.", "Physical."],
       ["Genetic", "Infectious", "Toxic and drug", "Nutritional", "Physical", "Schmallenberg"],
       "Congenital defect", [("Genetic", "CVM"), ("Infectious", "BVD, Schmallenberg"), ("Toxic, drug", "griseofulvin"), ("Nutritional", "iodine, copper"), ("Physical", "heat, crowding")], offset=0)

table("u03-16", "vet-common-defects", "Common congenital defects in practice",
      "Milk from the nose of a suckling puppy suggests cleft palate.",
      "Six. Cleft palate. Umbilical and inguinal hernias. Cryptorchidism. Atresia ani in calves and piglets. Congenital heart defects (PDA, pulmonic and subaortic stenosis in dogs; VSD in calves and foals). Portosystemic shunts and hydrocephalus in toy breeds.",
      ["Cleft palate.", "Hernias.", "Cryptorchidism.", "Atresia ani.", "Heart defects.", "Shunts, hydrocephalus."],
      ["cleft palate", "umbilical and inguinal hernias", "cryptorchidism", "atresia ani", "patent ductus arteriosus", "portosystemic shunts"],
      [("Cleft palate", "Milk from the nose"), ("Hernias", "Umbilical, inguinal"), ("Cryptorchidism", "Testis retained"), ("Atresia ani", "Calves, piglets"),
       ("Heart", "PDA, PS, SAS (dog); VSD (calf, foal)"), ("Toy breeds", "Shunts, hydrocephalus")])

chain("u03-16", "vet-freemartin", "How a freemartin forms",
      "Confirm with Y-chromosome DNA in her blood or by vaginal length.",
      "A chain: twin calves' placentas fuse and vessels anastomose; anti-Müllerian hormone, testosterone and cells from the bull calf reach the heifer; her ovaries and female tract fail to develop; she is an infertile blood chimera (XX and XY cells). Around nine in ten such heifers are freemartins.",
      ["Placentas fuse.", "Male hormones reach her.", "Tract undeveloped.", "Chimera, infertile."],
      ["anastomose", "anti-Müllerian hormone", "freemartins", "chimera", "nine in ten"],
      [("Twin placentas fuse", "vessels anastomose"), ("AMH, testosterone, cells", "from the bull"), ("Ovaries, tract suppressed", None)],
      "infertile XX/XY chimera (~9 in 10)", endColour="bad")

row("u03-16", "vet-outbreak-clues", "Investigating a cluster of defects",
    "Schmallenberg emerged in 2011, spread by biting midges; bluetongue is notifiable.",
    "Four lines of enquiry: timing (which stage of pregnancy coincided with exposure); the defects (arthrogryposis and hydranencephaly suggest a virus); new animals, feeds, plants or drugs; pedigrees (a common sire suggests a genetic cause). Then sample newborns and dams; serology.",
    ["Timing.", "Defect pattern.", "Exposures.", "Pedigree."],
    ["timing", "arthrogryposis", "hydranencephaly", "pedigrees", "serology"],
    [("Timing", "stage of pregnancy", "a1"), ("Defect pattern", "arthrogryposis → virus", "a3"), ("Exposures", "animals, feed, plants, drugs", "a4"), ("Pedigree", "common sire → genetic", "a5")], rowH=110)

B.save()
