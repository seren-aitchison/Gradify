"""Medicine school 5, gastroenterology and hepatology."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u05")

B.mk("u05-01", "med-absorption-sites", "blocks", "Where nutrients are absorbed",
     "Knowing the site explains the deficiency: terminal ileal Crohn's or resection causes B12 deficiency and bile acid diarrhoea.",
     "Four boxes along the gut: duodenum and proximal jejunum, iron, calcium and folate; jejunum, most carbohydrates, proteins and fats; terminal ileum, vitamin B12 with intrinsic factor, and bile salts; colon, water, electrolytes and short-chain fatty acids.",
     ["Duodenum and proximal jejunum: iron, calcium, folate.", "Jejunum: most carbohydrate, protein and fat.", "Terminal ileum: vitamin B12 and bile salts.", "Colon: water and electrolytes."],
     terms=["Duodenum and proximal jejunum", "iron, calcium and folate", "Jejunum", "Terminal ileum", "vitamin B12", "intrinsic factor", "bile salts", "Colon"],
     cols=4, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Duodenum, proximal jejunum", "col": 0, "row": 0, "note": "iron, calcium, folate", "colour": "a1"},
             {"label": "Jejunum", "col": 1, "row": 0, "note": "most carbohydrate, protein, fat", "colour": "a3"},
             {"label": "Terminal ileum", "col": 2, "row": 0, "note": "B12 (with intrinsic factor), bile salts", "colour": "a4"},
             {"label": "Colon", "col": 3, "row": 0, "note": "water, electrolytes, short-chain fatty acids", "colour": "a5"}])

B.mk("u05-01", "med-digestion-nutrients", "blocks", "Digesting the three main nutrients",
     "Fat absorption needs bile and pancreatic lipase, so biliary obstruction and pancreatic failure both cause steatorrhoea.",
     "Three columns. Carbohydrates: salivary and pancreatic amylase, then brush-border lactase and sucrase, to monosaccharides. Proteins: pepsin, trypsin and chymotrypsin, then brush-border peptidases, to amino acids. Fats: bile salts emulsify, lipase digests, micelles are absorbed and repackaged as chylomicrons into lymph.",
     ["Carbohydrates: amylase, then brush-border enzymes.", "Proteins: pepsin, trypsin, chymotrypsin, peptidases.", "Fats: bile salts, lipase, micelles, chylomicrons."],
     terms=["amylase", "lactase", "pepsin", "trypsin", "bile salts", "lipase", "micelles", "chylomicrons"],
     cols=3, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Carbohydrates", "col": 0, "row": 0, "colour": "a1"}, {"label": "Proteins", "col": 1, "row": 0, "colour": "a3"}, {"label": "Fats", "col": 2, "row": 0, "colour": "a4"},
             {"label": "amylase → lactase, sucrase → monosaccharides", "col": 0, "row": 1, "colour": "a1"},
             {"label": "pepsin, trypsin → peptidases → amino acids", "col": 1, "row": 1, "colour": "a3"},
             {"label": "bile salts, lipase → micelles → chylomicrons", "col": 2, "row": 1, "colour": "a4"}])

B.mk("u05-02", "med-refeeding", "process", "Refeeding syndrome",
     "Start feeding slowly in people at risk and check phosphate, potassium and magnesium.",
     "A chain: starvation depletes intracellular stores; feeding restarts; insulin is released; phosphate, potassium and magnesium move into cells; plasma levels fall sharply (hypophosphataemia, hypokalaemia, hypomagnesaemia), risking arrhythmia, heart failure, respiratory failure and confusion.",
     ["Feeding after starvation.", "Insulin drives phosphate, potassium and magnesium into cells.", "Severe hypophosphataemia, hypokalaemia, hypomagnesaemia."],
     terms=["starvation", "insulin", "hypophosphataemia", "hypokalaemia", "hypomagnesaemia"],
     kind="chain",
     steps=[{"label": "Starvation", "note": "stores depleted"}, {"label": "Feeding starts"}, {"label": "Insulin rises"},
            {"label": "PO₄, K⁺, Mg²⁺ into cells"}, {"label": "Plasma levels crash", "note": "arrhythmia, heart failure"}])

B.mk("u05-02", "med-nutrition-routes", "blocks", "Routes of nutrition support",
     "If the gut works, use it.",
     "Three boxes in order of preference: oral (fortification, supplements); enteral tube feeding (nasogastric, nasojejunal, gastrostomy) when the gut works but oral intake is inadequate or unsafe; parenteral (intravenous) when the gut can't be used, with higher risks of infection and metabolic complications.",
     ["Oral: fortification, supplements.", "Enteral: tube feeding when the gut works.", "Parenteral: when the gut can't be used."],
     terms=["Oral", "Enteral", "nasogastric", "gastrostomy", "Parenteral", "if the gut works, use it"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Oral", "col": 0, "row": 0, "note": "fortify; supplements", "colour": "good"},
             {"label": "Enteral", "col": 1, "row": 0, "note": "NG, NJ, gastrostomy: gut works", "colour": "a3"},
             {"label": "Parenteral", "col": 2, "row": 0, "note": "IV: gut unusable; infection, metabolic risk", "colour": "a4"}])

B.mk("u05-03", "med-dysphagia-types", "blocks", "Sorting dysphagia",
     "Progressive dysphagia to solids then liquids with weight loss suggests a malignant stricture.",
     "Top: oropharyngeal (difficulty starting a swallow, coughing, nasal regurgitation; often neurological; speech and language assessment) and oesophageal (food sticking after swallowing). Beneath oesophageal: mechanical (cancer, peptic stricture, eosinophilic oesophagitis; solids then liquids) and motility (achalasia; solids and liquids from the start; manometry).",
     ["Oropharyngeal: neurological causes.", "Oesophageal: mechanical or motility.", "Mechanical: solids then liquids.", "Motility (achalasia): both from the start."],
     terms=["Oropharyngeal", "Oesophageal", "Mechanical", "Motility", "achalasia", "manometry", "solids, then liquids"],
     cols=4, rows=2, cover=True, rowH=110,
     blocks=[{"label": "Oropharyngeal", "col": 0, "row": 0, "cs": 2, "note": "can't start a swallow, coughing; stroke, PD, MND", "colour": "a5"},
             {"label": "Oesophageal", "col": 2, "row": 0, "cs": 2, "note": "food sticks after swallowing", "colour": "a1"},
             {"label": "Refer for swallow assessment", "col": 0, "row": 1, "cs": 2, "colour": "a5"},
             {"label": "Mechanical", "col": 2, "row": 1, "note": "cancer, stricture: solids then liquids", "colour": "bad"},
             {"label": "Motility", "col": 3, "row": 1, "note": "achalasia: both from the start", "colour": "a3"}])

B.mk("u05-03", "med-oesophageal-cancer", "blocks", "Two oesophageal cancers",
     "Adenocarcinoma is now the commoner type in the UK.",
     "Two columns. Adenocarcinoma: lower oesophagus; reflux, Barrett's oesophagus, obesity; commoner in the UK. Squamous cell carcinoma: upper and middle oesophagus; smoking and alcohol.",
     ["Adenocarcinoma: lower, reflux, Barrett's, obesity.", "Squamous cell: upper and middle, smoking, alcohol."],
     terms=["Adenocarcinoma", "lower oesophagus", "Barrett's oesophagus", "Squamous cell carcinoma", "smoking and alcohol"],
     cols=2, rows=2, cover=True, rowH=90, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Adenocarcinoma", "col": 0, "row": 0, "note": "lower third; commoner in the UK", "colour": "a4"},
             {"label": "Squamous cell", "col": 1, "row": 0, "note": "upper and middle", "colour": "a1"},
             {"label": "Reflux → Barrett's; obesity", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Smoking, alcohol", "col": 1, "row": 1, "colour": "a1"}])

B.mk("u05-04", "med-gord-plan", "process", "Managing reflux",
     "Step PPIs down to the lowest effective dose, or on demand.",
     "A chain: lifestyle (weight, smoking, alcohol, late meals, head of bed); review medicines that worsen reflux (calcium-channel blockers, nitrates); test for H. pylori in uninvestigated dyspepsia; a limited PPI course; step down; fundoplication for selected patients.",
     ["Lifestyle.", "Review medicines.", "Test for H. pylori.", "PPI course, then step down.", "Fundoplication for some."],
     terms=["Lifestyle", "calcium channel blockers", "Helicobacter pylori", "Proton pump inhibitor", "step down", "fundoplication"],
     kind="chain",
     steps=[{"label": "Lifestyle"}, {"label": "Review medicines", "note": "CCBs, nitrates"}, {"label": "Test H. pylori"},
            {"label": "PPI course"}, {"label": "Step down", "note": "lowest dose, on demand"}, {"label": "Fundoplication", "note": "selected"}])

B.mk("u05-04", "med-gi-alarm", "radial", "Alarm features in dyspepsia",
     "Any of these warrants referral for endoscopy.",
     "Endoscopy referral in the centre with six alarm features: dysphagia; unintentional weight loss; upper abdominal mass; gastrointestinal bleeding; persistent vomiting; iron-deficiency anaemia.",
     ["Dysphagia.", "Weight loss.", "Upper abdominal mass.", "GI bleeding.", "Persistent vomiting.", "Iron-deficiency anaemia."],
     terms=["Dysphagia", "unintentional weight loss", "upper abdominal mass", "gastrointestinal bleeding", "persistent vomiting", "iron-deficiency anaemia"],
     count=7, centre={"label": "Refer for endoscopy"},
     arms=[{"label": "Dysphagia", "dir": 0}, {"label": "Weight loss", "dir": 60}, {"label": "Abdominal mass", "dir": 120}, {"label": "GI bleeding", "dir": 180},
           {"label": "Persistent vomiting", "dir": 240}, {"label": "Iron-deficiency anaemia", "dir": 300}])

B.mk("u05-05", "med-hpylori-path", "process", "Testing and treating H. pylori",
     "PPIs cause false negatives: stop them for two weeks before testing.",
     "A chain: stop PPIs for two weeks; urea breath test or stool antigen test; eradication therapy (a PPI with two antibiotics for 7 days); stop NSAIDs or add gastroprotection; retest if symptoms persist.",
     ["Stop PPIs two weeks before testing.", "Urea breath or stool antigen test.", "PPI plus two antibiotics for 7 days.", "Stop NSAIDs.", "Retest if symptoms persist."],
     terms=["two weeks", "urea breath test", "stool antigen test", "Eradication therapy", "7 days", "Stop NSAIDs", "Retest"],
     kind="chain",
     steps=[{"label": "Stop PPI", "note": "2 weeks"}, {"label": "Test", "note": "breath or stool antigen"}, {"label": "Eradicate", "note": "PPI + 2 antibiotics, 7 days"},
            {"label": "Stop NSAIDs", "note": "or protect"}, {"label": "Retest", "note": "if symptoms persist"}])

B.mk("u05-05", "med-pud", "blocks", "Peptic ulcer: causes and complications",
     "Bleeding or perforation needs urgent emergency assessment.",
     "Top row, causes: Helicobacter pylori; NSAIDs and aspirin (less protective prostaglandin); rarer, Zollinger–Ellison syndrome and severe stress. Bottom row, complications: bleeding (haematemesis, melaena); perforation (peritonitis, surgical emergency); gastric outlet obstruction (vomiting).",
     ["H. pylori.", "NSAIDs and aspirin.", "Zollinger–Ellison.", "Bleeding.", "Perforation.", "Gastric outlet obstruction."],
     terms=["Helicobacter pylori", "NSAIDs and aspirin", "prostaglandins", "Zollinger–Ellison", "Bleeding", "Perforation", "Gastric outlet obstruction"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "H. pylori", "col": 0, "row": 0, "note": "Marshall and Warren", "colour": "a1"}, {"label": "NSAIDs, aspirin", "col": 1, "row": 0, "note": "less prostaglandin", "colour": "a1"},
             {"label": "Rarer", "col": 2, "row": 0, "note": "Zollinger–Ellison, stress", "colour": "muted"},
             {"label": "Bleeding", "col": 0, "row": 1, "note": "haematemesis, melaena", "colour": "bad"}, {"label": "Perforation", "col": 1, "row": 1, "note": "peritonitis: emergency", "colour": "bad"},
             {"label": "Outlet obstruction", "col": 2, "row": 1, "note": "vomiting", "colour": "a4"}])

B.mk("u05-06", "med-ugib-causes", "blocks", "Causes of upper GI bleeding",
     "Ask about NSAIDs, anticoagulants, alcohol and liver disease. A raised urea relative to creatinine suggests blood digested in the gut.",
     "Four boxes: peptic ulcer (most common); oesophageal and gastric varices in portal hypertension (can be torrential); Mallory–Weiss tear after forceful vomiting; oesophagitis, gastritis and malignancy.",
     ["Peptic ulcer: most common.", "Varices: portal hypertension.", "Mallory–Weiss tear.", "Oesophagitis, gastritis, malignancy."],
     terms=["Peptic ulcer", "varices", "Mallory–Weiss tear", "Oesophagitis", "malignancy", "urea"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Peptic ulcer", "col": 0, "row": 0, "note": "most common", "colour": "a1"}, {"label": "Varices", "col": 1, "row": 0, "note": "portal hypertension: torrential", "colour": "bad"},
             {"label": "Mallory–Weiss", "col": 2, "row": 0, "note": "after forceful vomiting", "colour": "a3"}, {"label": "Others", "col": 3, "row": 0, "note": "oesophagitis, gastritis, cancer", "colour": "muted"}])

B.mk("u05-06", "med-gbs-rockall", "blocks", "Two risk scores in upper GI bleeding",
     "Glasgow-Blatchford before endoscopy decides who can go home; the full Rockall after endoscopy estimates rebleeding and death.",
     "Two columns. Glasgow-Blatchford, before endoscopy: urea, haemoglobin, systolic BP, pulse, melaena, syncope, liver disease, heart failure. Rockall, full score after endoscopy: risk of rebleeding and death.",
     ["Glasgow-Blatchford: pre-endoscopy.", "Rockall: after endoscopy."],
     terms=["Glasgow-Blatchford", "pre-endoscopy", "Rockall", "after endoscopy", "rebleeding"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Glasgow-Blatchford", "col": 0, "row": 0, "note": "before endoscopy", "colour": "a1"}, {"label": "Rockall", "col": 1, "row": 0, "note": "full score after endoscopy", "colour": "a5"},
             {"label": "urea, Hb, systolic BP, pulse, melaena, syncope, liver, heart failure", "col": 0, "row": 1, "colour": "a1"},
             {"label": "risk of rebleeding and death", "col": 1, "row": 1, "colour": "a5"}])

B.mk("u05-07", "med-coeliac-path", "process", "Diagnosing coeliac disease",
     "Testing on a gluten-free diet gives false negatives: patients must be eating gluten first.",
     "A chain: eat gluten in more than one meal a day for at least 6 weeks; IgA tissue transglutaminase antibodies with total IgA; duodenal biopsy at endoscopy (villous atrophy, crypt hyperplasia); lifelong strict gluten-free diet with dietitian support and annual review.",
     ["Gluten for at least 6 weeks.", "IgA tTG with total IgA.", "Duodenal biopsy.", "Lifelong gluten-free diet."],
     terms=["eating gluten", "6 weeks", "tissue transglutaminase", "total IgA", "Duodenal biopsy", "gluten-free diet"],
     kind="chain",
     steps=[{"label": "Eat gluten", "note": "> 1 meal/day, ≥ 6 weeks"}, {"label": "Serology", "note": "IgA tTG + total IgA"}, {"label": "Duodenal biopsy", "note": "villous atrophy"},
            {"label": "Gluten-free for life", "note": "dietitian, annual review"}])

B.mk("u05-07", "med-coeliac-presentations", "blocks", "How coeliac disease presents",
     "Many presentations aren't gastrointestinal; test at-risk groups.",
     "Four boxes: gastrointestinal (diarrhoea, bloating, pain, weight loss); non-gastrointestinal (iron-deficiency anaemia, fatigue, osteoporosis, mouth ulcers, raised liver enzymes); dermatitis herpetiformis; at-risk groups (type 1 diabetes, autoimmune thyroid disease, first-degree relatives).",
     ["Gastrointestinal.", "Iron-deficiency anaemia, osteoporosis.", "Dermatitis herpetiformis.", "At risk: type 1 diabetes, thyroid disease, relatives."],
     terms=["Gastrointestinal", "iron-deficiency anaemia", "osteoporosis", "Dermatitis herpetiformis", "type 1 diabetes", "first-degree relatives"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Gut", "col": 0, "row": 0, "note": "diarrhoea, bloating, pain, weight loss", "colour": "a1"},
             {"label": "Beyond the gut", "col": 1, "row": 0, "note": "iron deficiency, fatigue, osteoporosis, ulcers", "colour": "a4"},
             {"label": "Dermatitis herpetiformis", "col": 2, "row": 0, "note": "elbows, knees, buttocks", "colour": "a5"},
             {"label": "Test at-risk groups", "col": 3, "row": 0, "note": "type 1 diabetes, thyroid, relatives", "colour": "muted"}])

B.mk("u05-08", "med-ibd-workup", "process", "Investigating suspected IBD",
     "Faecal calprotectin helps separate IBD from IBS in primary care; always exclude infection.",
     "A chain: faecal calprotectin; bloods (anaemia, CRP, albumin); stool culture including C. difficile; colonoscopy with biopsies; MRI or capsule endoscopy for small-bowel Crohn's.",
     ["Faecal calprotectin.", "Bloods.", "Stool culture including C. difficile.", "Colonoscopy with biopsies.", "MRI or capsule endoscopy."],
     terms=["Faecal calprotectin", "Stool culture", "Clostridioides difficile", "Colonoscopy with biopsies", "capsule endoscopy"],
     kind="chain",
     steps=[{"label": "Calprotectin"}, {"label": "Bloods", "note": "Hb, CRP, albumin"}, {"label": "Stool culture", "note": "incl. C. difficile"},
            {"label": "Colonoscopy", "note": "biopsies"}, {"label": "Small bowel", "note": "MRI, capsule"}])

B.mk("u05-08", "med-ibd-drugs", "blocks", "Drug classes in IBD",
     "Corticosteroids treat flares but aren't used for maintenance.",
     "Four boxes: aminosalicylates, mainly UC; corticosteroids, for flares only; thiopurines and other immunomodulators, to maintain remission; biologics and small molecules, for moderate to severe disease. Beneath: extra-intestinal features, arthritis, uveitis, erythema nodosum, PSC in UC.",
     ["Aminosalicylates: mainly UC.", "Corticosteroids: flares, not maintenance.", "Immunomodulators.", "Biologics.", "Extra-intestinal: arthritis, uveitis, erythema nodosum, PSC."],
     terms=["aminosalicylates", "corticosteroids", "not for maintenance", "arthritis, uveitis, erythema nodosum", "primary sclerosing cholangitis"],
     cols=4, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Aminosalicylates", "col": 0, "row": 0, "note": "mainly UC", "colour": "a1"}, {"label": "Corticosteroids", "col": 1, "row": 0, "note": "flares only", "colour": "a4"},
             {"label": "Immunomodulators", "col": 2, "row": 0, "note": "thiopurines: maintain", "colour": "a3"}, {"label": "Biologics", "col": 3, "row": 0, "note": "moderate–severe", "colour": "a5"},
             {"label": "Extra-intestinal: arthritis · uveitis · erythema nodosum · PSC (UC)", "col": 0, "row": 1, "cs": 4, "colour": "muted"}])

B.mk("u05-09", "med-ibs-criteria", "blocks", "Making a positive diagnosis of IBS",
     "IBS is a disorder of gut–brain interaction, diagnosed positively once red flags are excluded.",
     "Top: at least 6 months of abdominal pain or discomfort, relieved by defecation or linked to altered stool frequency or form. Beneath, with at least two of: altered passage (straining, urgency, incomplete evacuation); bloating; worse with eating; mucus. Bottom: basic tests, FBC, inflammatory markers, coeliac serology, faecal calprotectin.",
     ["Pain for at least 6 months, related to defecation or stool change.", "Plus features such as bloating and mucus.", "FBC, inflammatory markers, coeliac serology, calprotectin."],
     terms=["6 months", "abdominal pain or discomfort", "relieved by defecation", "gut–brain", "coeliac serology", "faecal calprotectin"],
     cols=4, rows=3, cover=True, rowH=76,
     blocks=[{"label": "≥ 6 months of pain, eased by defecation or linked to stool change", "col": 0, "row": 0, "cs": 4, "colour": "a5"},
             {"label": "Altered passage", "col": 0, "row": 1, "colour": "a1"}, {"label": "Bloating", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Worse eating", "col": 2, "row": 1, "colour": "a1"}, {"label": "Mucus", "col": 3, "row": 1, "colour": "a1"},
             {"label": "Tests: FBC · CRP · coeliac serology · calprotectin", "col": 0, "row": 2, "cs": 4, "colour": "muted"}])

B.mk("u05-09", "med-ibs-flags", "radial", "Red flags that aren't IBS",
     "In women, persistent bloating may need CA125 to look for ovarian cancer.",
     "Investigate further in the centre with six red flags: weight loss; rectal bleeding; change in bowel habit over 60; family history of bowel or ovarian cancer; anaemia or a mass; raised inflammatory markers.",
     ["Weight loss.", "Rectal bleeding.", "Change in bowel habit over 60.", "Family history of bowel or ovarian cancer.", "Anaemia or mass.", "Raised inflammatory markers."],
     terms=["weight loss", "rectal bleeding", "over 60", "Family history", "Anaemia", "raised inflammatory markers", "CA125"],
     count=7, centre={"label": "Not IBS until checked"},
     arms=[{"label": "Weight loss", "dir": 0}, {"label": "Rectal bleeding", "dir": 60}, {"label": "Change over 60", "dir": 120},
           {"label": "Family history", "note": "bowel, ovarian", "dir": 180}, {"label": "Anaemia, mass", "dir": 240}, {"label": "Raised CRP", "dir": 300}])

B.mk("u05-10", "med-diarrhoea-duration", "blocks", "Diarrhoea by duration",
     "Chronic diarrhoea needs investigation: IBD, coeliac, bile acid diarrhoea, medicines and cancer.",
     "Three boxes along a timeline: acute, under 14 days, usually infective and self-limiting; persistent, 14 to 30 days; chronic, more than about 4 weeks, investigate.",
     ["Acute: under 14 days.", "Persistent: 14–30 days.", "Chronic: over 4 weeks."],
     terms=["Acute", "14 days", "Persistent", "Chronic", "4 weeks", "bile acid diarrhoea"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Acute < 14 days", "col": 0, "row": 0, "note": "infective, self-limiting", "colour": "a1"},
             {"label": "Persistent 14–30 days", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Chronic > 4 weeks", "col": 2, "row": 0, "note": "IBD, coeliac, bile acid, drugs, cancer", "colour": "a4"}])

B.mk("u05-10", "med-gastro-organisms", "blocks", "Infective causes of diarrhoea",
     "Escalate for severe dehydration, bloody diarrhoea with systemic illness, sepsis, or frail or immunocompromised people.",
     "Six boxes: norovirus (commonest, outbreaks); Campylobacter (commonest bacterial, poultry); Salmonella and Shigella; E. coli O157 (haemolytic uraemic syndrome); Clostridioides difficile (antibiotics, healthcare); Giardia (after travel, prolonged).",
     ["Norovirus.", "Campylobacter.", "Salmonella, Shigella.", "E. coli O157: HUS.", "C. difficile.", "Giardia."],
     terms=["Norovirus", "Campylobacter", "Salmonella", "E. coli O157", "haemolytic uraemic syndrome", "Clostridioides difficile", "Giardia"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Norovirus", "col": 0, "row": 0, "note": "commonest; outbreaks", "colour": "a1"}, {"label": "Campylobacter", "col": 1, "row": 0, "note": "commonest bacterial; poultry", "colour": "a3"},
             {"label": "Salmonella, Shigella", "col": 2, "row": 0, "colour": "a3"}, {"label": "E. coli O157", "col": 0, "row": 1, "note": "risk of HUS", "colour": "bad"},
             {"label": "C. difficile", "col": 1, "row": 1, "note": "antibiotics, healthcare", "colour": "a4"}, {"label": "Giardia", "col": 2, "row": 1, "note": "travel; prolonged", "colour": "a5"}])

B.mk("u05-11", "med-adenoma-carcinoma", "process", "The adenoma–carcinoma sequence",
     "Removing polyps at colonoscopy interrupts the sequence: that's why screening prevents cancer as well as finding it.",
     "A chain: normal mucosa; mutations accumulate (Fearon and Vogelstein); adenomatous polyp, growing and becoming more dysplastic; carcinoma. Beneath: polypectomy breaks the chain.",
     ["Normal mucosa.", "Adenomatous polyp.", "Accumulating mutations.", "Carcinoma.", "Removing polyps prevents cancer."],
     terms=["adenomatous polyps", "adenoma–carcinoma sequence", "Fearon and Vogelstein"],
     kind="chain", end="polypectomy at colonoscopy breaks the sequence",
     steps=[{"label": "Normal mucosa"}, {"label": "Small adenoma", "note": "first mutation"}, {"label": "Larger adenoma", "note": "more dysplasia"}, {"label": "Carcinoma"}])

B.mk("u05-11", "med-fit", "blocks", "FIT for symptoms and for screening",
     "A rectal or abdominal mass warrants referral whatever the FIT result.",
     "Two columns. Symptomatic: quantitative FIT in primary care; 10 micrograms of haemoglobin per gram of faeces or more, suspected cancer referral. Screening: home FIT kit every two years, ages 50 to 74; positive, colonoscopy.",
     ["Symptomatic: FIT ≥ 10 µg Hb/g: refer.", "Screening: every two years, 50 to 74.", "Mass: refer regardless."],
     terms=["faecal immunochemical testing", "10 micrograms", "every two years", "50 to 74", "rectal or abdominal mass"],
     cols=2, rows=2, cover=True, rowH=100, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Symptoms", "col": 0, "row": 0, "note": "FIT ≥ 10 µg Hb/g → suspected cancer pathway", "colour": "a4"},
             {"label": "Screening", "col": 1, "row": 0, "note": "home FIT every 2 years, aged 50–74", "colour": "a1"},
             {"label": "Mass: refer whatever the FIT", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Positive → colonoscopy", "col": 1, "row": 1, "colour": "a1"}])

B.mk("u05-12", "med-diverticular-spectrum", "blocks", "Diverticulosis, disease and diverticulitis",
     "Systemically well people with suspected diverticulitis may be offered a no-antibiotic approach.",
     "Three boxes: diverticulosis, diverticula without symptoms; diverticular disease, diverticula causing symptoms such as lower abdominal pain; diverticulitis, inflammation or infection, left lower quadrant pain, fever, raised markers.",
     ["Diverticulosis: no symptoms.", "Diverticular disease: symptoms.", "Diverticulitis: inflammation, LLQ pain, fever."],
     terms=["Diverticulosis", "Diverticular disease", "Diverticulitis", "left lower quadrant", "no-antibiotic"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Diverticulosis", "col": 0, "row": 0, "note": "present, no symptoms", "colour": "good"},
             {"label": "Diverticular disease", "col": 1, "row": 0, "note": "symptoms, e.g. lower abdominal pain", "colour": "a3"},
             {"label": "Diverticulitis", "col": 2, "row": 0, "note": "LLQ pain, fever, raised CRP", "colour": "bad"}])

B.mk("u05-12", "med-diverticular-complications", "radial", "Complications of diverticular disease",
     "Pneumaturia suggests a colovesical fistula.",
     "Diverticular disease in the centre with five complications: abscess; perforation with peritonitis; fistula, such as colovesical with pneumaturia; stricture and obstruction; bleeding, usually painless.",
     ["Abscess.", "Perforation.", "Fistula: colovesical, pneumaturia.", "Stricture and obstruction.", "Painless bleeding."],
     terms=["Abscess", "perforation", "Fistula", "colovesical", "pneumaturia", "Stricture", "Bleeding"],
     count=6, centre={"label": "Complications"},
     arms=[{"label": "Abscess", "dir": 0}, {"label": "Perforation", "note": "peritonitis", "dir": 72}, {"label": "Fistula", "note": "colovesical: pneumaturia", "dir": 144},
           {"label": "Stricture", "note": "obstruction", "dir": 216}, {"label": "Bleeding", "note": "painless", "dir": 288}])

B.mk("u05-13", "med-jaundice-types", "blocks", "Three kinds of jaundice",
     "Dark urine, pale stools and itch point to obstruction. Jaundice becomes visible above about 40–50 µmol/L.",
     "A table. Pre-hepatic: haemolysis; unconjugated; urine normal colour. Hepatic: hepatitis, cirrhosis, Gilbert's syndrome; mixed. Post-hepatic: gallstones, pancreatic head cancer; conjugated; dark urine, pale stools, itch.",
     ["Pre-hepatic: haemolysis, unconjugated, normal urine.", "Hepatic: hepatitis, cirrhosis, Gilbert's.", "Post-hepatic: conjugated; dark urine, pale stools, itch."],
     terms=["Pre-hepatic", "haemolysis", "unconjugated", "Hepatic", "Gilbert's syndrome", "Post-hepatic", "dark urine, pale stools and itch"],
     cols=3, rows=3, cover=True, rowH=76, narrowGrid=True, narrowRowH=96,
     blocks=[{"label": "Pre-hepatic", "col": 0, "row": 0, "colour": "a3"}, {"label": "Hepatic", "col": 1, "row": 0, "colour": "a4"}, {"label": "Post-hepatic", "col": 2, "row": 0, "colour": "a1"},
             {"label": "Haemolysis", "col": 0, "row": 1, "colour": "a3"}, {"label": "Hepatitis, cirrhosis, Gilbert's", "col": 1, "row": 1, "colour": "a4"}, {"label": "Gallstones, pancreatic head", "col": 2, "row": 1, "colour": "a1"},
             {"label": "Unconjugated; urine normal", "col": 0, "row": 2, "colour": "a3"}, {"label": "Mixed", "col": 1, "row": 2, "colour": "a4"}, {"label": "Conjugated; dark urine, pale stool, itch", "col": 2, "row": 2, "colour": "a1"}])

B.mk("u05-13", "med-lft-patterns", "blocks", "Reading liver function tests",
     "Albumin and INR measure what the liver makes, so they show severity; the enzymes show the pattern of injury.",
     "Three boxes. Hepatocellular: ALT or AST raised out of proportion to ALP (viral or drug-induced hepatitis). Cholestatic: ALP and GGT raised out of proportion (obstruction, cholestatic drugs). Synthetic function: low albumin and raised INR in severe or chronic disease.",
     ["Hepatocellular: ALT/AST ≫ ALP.", "Cholestatic: ALP and GGT ≫ ALT.", "Synthetic: albumin, INR."],
     terms=["hepatocellular", "cholestatic", "ALT", "ALP", "GGT", "Albumin", "INR"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Hepatocellular", "col": 0, "row": 0, "note": "ALT/AST ≫ ALP: hepatitis", "colour": "a4"},
             {"label": "Cholestatic", "col": 1, "row": 0, "note": "ALP + GGT ≫ ALT: obstruction", "colour": "a1"},
             {"label": "Synthetic", "col": 2, "row": 0, "note": "albumin ↓, INR ↑: severity", "colour": "bad"}])

B.mk("u05-14", "med-hep-viruses", "blocks", "The hepatitis viruses",
     "Hepatitis B has a vaccine; hepatitis C has no vaccine but is curable with direct-acting antivirals.",
     "Five boxes: A, faeco-oral, acute only, vaccine; B, blood, sexual and mother-to-child, vaccine; C, mainly blood-borne (shared injecting equipment), no vaccine, often chronic; D, only with hepatitis B; E, undercooked pork in the UK, usually acute.",
     ["A: faeco-oral.", "B: blood, sex, mother-to-child.", "C: blood-borne; no vaccine.", "D: only with B.", "E: undercooked pork."],
     terms=["Hepatitis A", "Hepatitis B", "Hepatitis C", "Hepatitis D", "Hepatitis E", "faeco-oral", "undercooked pork", "Direct-acting antivirals"],
     cols=5, rows=1, cover=True, rowH=140,
     blocks=[{"label": "A", "col": 0, "row": 0, "note": "faeco-oral; acute; vaccine", "colour": "good"}, {"label": "B", "col": 1, "row": 0, "note": "blood, sex, birth; vaccine", "colour": "a1"},
             {"label": "C", "col": 2, "row": 0, "note": "blood; chronic; no vaccine; cured by DAAs", "colour": "bad"}, {"label": "D", "col": 3, "row": 0, "note": "only with B", "colour": "a5"},
             {"label": "E", "col": 4, "row": 0, "note": "pork; usually acute", "colour": "a3"}])

B.mk("u05-14", "med-hbv-serology", "blocks", "Reading hepatitis B serology",
     "Core antibody shows the person has met the virus; vaccination makes only surface antibody.",
     "A table of three markers against three situations. Current or chronic infection: HBsAg positive, anti-HBc positive, anti-HBs negative. Cleared past infection: HBsAg negative, anti-HBc positive, anti-HBs positive. Vaccinated: HBsAg negative, anti-HBc negative, anti-HBs positive. HBsAg for more than 6 months means chronic.",
     ["Infected: HBsAg +, anti-HBc +.", "Cleared: anti-HBc + and anti-HBs +.", "Vaccinated: anti-HBs + only.", "HBsAg over 6 months: chronic."],
     terms=["HBsAg", "Anti-HBc", "Anti-HBs", "chronic", "6 months"],
     cols=4, rows=4, cover=True, rowH=60, narrowGrid=True, narrowRowH=72,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"}, {"label": "HBsAg", "col": 1, "row": 0, "colour": "muted"}, {"label": "Anti-HBc", "col": 2, "row": 0, "colour": "muted"}, {"label": "Anti-HBs", "col": 3, "row": 0, "colour": "muted"},
             {"label": "Infected", "col": 0, "row": 1, "colour": "bad"}, {"label": "+", "col": 1, "row": 1, "colour": "bad"}, {"label": "+", "col": 2, "row": 1, "colour": "bad"}, {"label": "−", "col": 3, "row": 1, "colour": "bad"},
             {"label": "Cleared", "col": 0, "row": 2, "colour": "a3"}, {"label": "−", "col": 1, "row": 2, "colour": "a3"}, {"label": "+", "col": 2, "row": 2, "colour": "a3"}, {"label": "+", "col": 3, "row": 2, "colour": "a3"},
             {"label": "Vaccinated", "col": 0, "row": 3, "colour": "good"}, {"label": "−", "col": 1, "row": 3, "colour": "good"}, {"label": "−", "col": 2, "row": 3, "colour": "good"}, {"label": "+", "col": 3, "row": 3, "colour": "good"}])

B.mk("u05-15", "med-ald-spectrum", "process", "Alcohol-related liver disease",
     "Steatosis reverses with abstinence; cirrhosis doesn't.",
     "A chain: steatosis (fatty liver, common, reversible); alcohol-related hepatitis (jaundice, fever, tender liver; severe cases have high mortality); cirrhosis (irreversible scarring).",
     ["Steatosis: reversible.", "Alcohol-related hepatitis.", "Cirrhosis: irreversible."],
     terms=["Steatosis", "reversible", "Alcohol-related hepatitis", "Cirrhosis", "irreversible"],
     kind="chain", end="advice: ≤ 14 units a week · screen with AUDIT-C",
     steps=[{"label": "Steatosis", "note": "reversible with abstinence"}, {"label": "Alcohol-related hepatitis", "note": "jaundice, fever"}, {"label": "Cirrhosis", "note": "irreversible"}])

B.mk("u05-15", "med-fib4", "blocks", "Triage of fibrosis with FIB-4",
     "FIB-4 = (age × AST) ÷ (platelets × √ALT). Use a second-line test for the indeterminate middle.",
     "Three bands: FIB-4 below 1.3, low risk of advanced fibrosis; between 1.3 and 2.67, second-line test such as ELF or transient elastography; above 2.67, high risk, refer.",
     ["Below 1.3: low risk.", "1.3–2.67: ELF or elastography.", "Above 2.67: refer."],
     terms=["FIB-4", "below 1.3", "above 2.67", "ELF", "transient elastography", "MASLD"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "< 1.3", "col": 0, "row": 0, "note": "low risk", "colour": "good"},
             {"label": "1.3–2.67", "col": 1, "row": 0, "note": "second-line: ELF or elastography", "colour": "a3"},
             {"label": "> 2.67", "col": 2, "row": 0, "note": "high risk: refer", "colour": "bad"}])

B.mk("u05-16", "med-cirrhosis-two-ways", "blocks", "How cirrhosis harms: two routes",
     "Any new decompensation needs urgent specialist assessment.",
     "Two columns. Portal hypertension: varices, ascites, splenomegaly. Liver failure: reduced synthesis (low albumin, raised INR) and reduced clearance (jaundice, encephalopathy).",
     ["Portal hypertension: varices, ascites, splenomegaly.", "Liver failure: low albumin, raised INR, jaundice, encephalopathy."],
     terms=["Portal hypertension", "varices", "ascites", "splenomegaly", "Liver failure", "encephalopathy"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Portal hypertension", "col": 0, "row": 0, "note": "scarring raises portal pressure", "colour": "a1"},
             {"label": "Liver failure", "col": 1, "row": 0, "note": "less made, less cleared", "colour": "a4"},
             {"label": "Varices · ascites · splenomegaly", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Albumin ↓ · INR ↑ · jaundice · encephalopathy", "col": 1, "row": 1, "colour": "a4"}])

B.mk("u05-16", "med-decompensation", "radial", "Decompensated cirrhosis",
     "Ultrasound every 6 months for HCC surveillance.",
     "Decompensation in the centre with six complications: ascites (SAAG 11 g/L or more); spontaneous bacterial peritonitis (neutrophils above 250 cells/mm³); variceal bleeding; hepatic encephalopathy (triggered by infection, bleeding, constipation, sedatives); hepatorenal syndrome; hepatocellular carcinoma.",
     ["Ascites: SAAG ≥ 11 g/L.", "SBP: neutrophils > 250/mm³.", "Variceal bleeding.", "Hepatic encephalopathy.", "Hepatorenal syndrome.", "HCC."],
     terms=["Ascites", "SAAG", "Spontaneous bacterial peritonitis", "250 cells", "Variceal bleeding", "Hepatic encephalopathy", "Hepatorenal syndrome", "hepatocellular carcinoma"],
     count=7, inward=False, centre={"label": "Decompensation", "note": "urgent specialist review"},
     arms=[{"label": "Ascites", "note": "SAAG ≥ 11 g/L", "dir": 0}, {"label": "SBP", "note": "neutrophils > 250/mm³", "dir": 60}, {"label": "Variceal bleed", "dir": 120},
           {"label": "Encephalopathy", "note": "infection, bleed, constipation", "dir": 180}, {"label": "Hepatorenal", "dir": 240}, {"label": "HCC", "note": "6-monthly ultrasound", "dir": 300}])

B.mk("u05-17", "med-gallstone-spectrum", "blocks", "What gallstones can do",
     "Ascending cholangitis is an emergency with a high risk of sepsis.",
     "Five boxes from least to most serious: biliary colic (RUQ pain after fatty meals, resolves, no fever); acute cholecystitis (persistent pain, fever, Murphy's sign); choledocholithiasis (duct stone, obstructive jaundice); ascending cholangitis (Charcot's triad: fever, RUQ pain, jaundice); gallstone pancreatitis.",
     ["Biliary colic.", "Acute cholecystitis: Murphy's sign.", "Choledocholithiasis: jaundice.", "Ascending cholangitis: Charcot's triad.", "Gallstone pancreatitis."],
     terms=["Biliary colic", "Acute cholecystitis", "Murphy's sign", "Choledocholithiasis", "Ascending cholangitis", "Charcot's triad", "Gallstone pancreatitis"],
     cols=5, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Biliary colic", "col": 0, "row": 0, "note": "pain after fatty food; resolves; no fever", "colour": "a3"},
             {"label": "Cholecystitis", "col": 1, "row": 0, "note": "persistent pain, fever, Murphy's sign", "colour": "a4"},
             {"label": "Duct stone", "col": 2, "row": 0, "note": "obstructive jaundice", "colour": "a1"},
             {"label": "Cholangitis", "col": 3, "row": 0, "note": "Charcot: fever, RUQ pain, jaundice", "colour": "bad"},
             {"label": "Pancreatitis", "col": 4, "row": 0, "note": "gallstone-induced", "colour": "bad"}])

B.mk("u05-17", "med-gallstone-plan", "process", "Investigating and treating gallstones",
     "Laparoscopic cholecystectomy within 1 week of diagnosis for acute cholecystitis.",
     "A chain: abdominal ultrasound first-line; MRCP if duct stones are suspected and ultrasound is unclear; ERCP to remove duct stones; laparoscopic cholecystectomy, within 1 week for acute cholecystitis.",
     ["Ultrasound first.", "MRCP for suspected duct stones.", "ERCP to remove them.", "Laparoscopic cholecystectomy."],
     terms=["Abdominal ultrasound", "MRCP", "ERCP", "laparoscopic cholecystectomy", "1 week"],
     kind="chain",
     steps=[{"label": "Ultrasound", "note": "first-line"}, {"label": "MRCP", "note": "duct stones?"}, {"label": "ERCP", "note": "remove duct stones"}, {"label": "Lap cholecystectomy", "note": "≤ 1 week if cholecystitis"}])

B.mk("u05-18", "med-pancreatitis-dx", "blocks", "Diagnosing and grading acute pancreatitis",
     "Treatment is supportive: fluids, analgesia, monitoring and early escalation. No prophylactic antibiotics.",
     "Top row: diagnosis needs two of three, typical pain, lipase or amylase at least three times the upper limit of normal, characteristic imaging. Bottom row, severity (revised Atlanta): mild, no organ failure; moderately severe, transient organ failure under 48 hours or local complications; severe, persistent organ failure over 48 hours.",
     ["Two of three: pain, enzymes ≥ 3 × ULN, imaging.", "Mild: no organ failure.", "Moderately severe: transient organ failure.", "Severe: organ failure over 48 hours."],
     terms=["revised Atlanta", "three times the upper limit of normal", "Mild", "Moderately severe", "Severe", "persistent organ failure", "48 hours"],
     cols=3, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Typical pain", "col": 0, "row": 0, "note": "epigastric → back", "colour": "a1"}, {"label": "Lipase/amylase ≥ 3 × ULN", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Imaging", "col": 2, "row": 0, "note": "characteristic", "colour": "a1"},
             {"label": "Mild", "col": 0, "row": 1, "note": "no organ failure", "colour": "good"}, {"label": "Moderately severe", "col": 1, "row": 1, "note": "organ failure < 48 h or local", "colour": "a4"},
             {"label": "Severe", "col": 2, "row": 1, "note": "organ failure > 48 h", "colour": "bad"}])

B.mk("u05-18", "med-pancreatitis-causes", "blocks", "Causes of pancreatitis",
     "Gallstones and alcohol cause most acute pancreatitis; alcohol and smoking drive chronic pancreatitis.",
     "Top: gallstones and alcohol, most acute cases. Middle: others, hypertriglyceridaemia, hypercalcaemia, ERCP, medicines, trauma, infection. Bottom: chronic pancreatitis, fibrosis with chronic pain, exocrine insufficiency (steatorrhoea, weight loss) and diabetes.",
     ["Gallstones and alcohol.", "Hypertriglyceridaemia, hypercalcaemia, ERCP, medicines.", "Chronic: pain, exocrine insufficiency, diabetes."],
     terms=["gallstones", "alcohol", "hypertriglyceridaemia", "hypercalcaemia", "ERCP", "exocrine insufficiency", "steatorrhoea"],
     cols=2, rows=3, cover=True, rowH=76,
     blocks=[{"label": "Gallstones", "col": 0, "row": 0, "colour": "bad"}, {"label": "Alcohol", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Also: triglycerides, calcium, ERCP, drugs, trauma, infection", "col": 0, "row": 1, "cs": 2, "colour": "a3"},
             {"label": "Chronic: pain · exocrine insufficiency (steatorrhoea) · diabetes", "col": 0, "row": 2, "cs": 2, "colour": "a5"}])

B.reuse("u05-01", "bio-lipid-absorption-al", "Digesting and absorbing lipids")
B.reuse("u05-01", "bio-gcse-exchange-surfaces", "Villi: an exchange surface")
B.reuse("u05-02", "nurs-must-steps", "MUST in five steps")
B.reuse("u05-06", "nurs-upper-gi-bleed", "Responding to an upper GI bleed")
B.reuse("u05-08", "nurs-ibd-compare", "Crohn's disease and ulcerative colitis")
B.reuse("u05-14", "nurs-bbv-compare", "Hepatitis B, hepatitis C and HIV compared")
B.reuse("u05-15", "nurs-liver-progression", "From liver injury to cirrhosis")
B.save()
