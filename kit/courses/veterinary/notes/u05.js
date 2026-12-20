// VetGradify Veterinary Pathology (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Cell injury and cell death
LV: Preclinical · Foundation
S: Disease begins when cells are injured. This lesson explains the causes of cell injury, reversible and irreversible changes, and the two main forms of cell death: necrosis and apoptosis.
O: Describe the main causes of cell injury
O: Distinguish reversible from irreversible cell injury
O: Compare necrosis and apoptosis
H: Causes and reversible injury
P: Cells can be injured by **hypoxia** (lack of oxygen), **toxins**, **infectious agents**, **physical agents** such as heat and trauma, **immune reactions**, **nutritional imbalances** and **genetic defects**. Hypoxia is the most common cause. In **reversible injury**, cells swell as ion pumps fail (**hydropic** or **cellular swelling**), and fat may accumulate in cells such as hepatocytes (**fatty change** or **lipidosis**). If the cause is removed, cells can recover.
D: vet-injury-spectrum
H: Irreversible injury and necrosis
- Irreversible injury involves severe membrane damage and mitochondrial failure.
- **Necrosis** is cell death in living tissue, usually affecting groups of cells, with swelling, membrane rupture and **inflammation**.
- **Coagulative necrosis**: tissue architecture is preserved, typical of **infarcts** in the heart and kidney.
- **Liquefactive necrosis**: tissue becomes liquid, typical of the brain and of **abscesses**.
- **Caseous necrosis**: cheese-like, typical of **tuberculosis**, such as bovine TB caused by *Mycobacterium bovis*.
- **Fat necrosis**: seen in pancreatitis, common in dogs.
D: vet-necrosis-types
H: Apoptosis
- **Apoptosis** is programmed cell death of individual cells, often physiological.
- The cell shrinks, chromatin condenses, and the cell fragments into **apoptotic bodies**, which are phagocytosed.
- There is **no inflammation**.
- It occurs in embryonic development, normal cell turnover and the removal of damaged or infected cells.
- Failure of apoptosis contributes to cancer.
D: bio-apoptosis-necrosis
X: Coagulative necrosis in an infarct.
> A cat with heart disease forms a thrombus that lodges in a renal artery.
> Part of the kidney loses its blood supply.
> Histology shows pale, wedge-shaped tissue in which cell outlines remain but nuclei have disappeared.
> This is coagulative necrosis caused by an infarct.
K: Cell injury arises from hypoxia, toxins, infection, physical agents, immune reactions, nutrition and genetics; reversible injury includes cellular swelling and fatty change, irreversible injury leads to necrosis (coagulative, liquefactive, caseous or fat) with inflammation, and apoptosis is programmed death of individual cells without inflammation.
!: Treating necrosis and apoptosis as the same. Necrosis causes inflammation and affects groups of cells; apoptosis does not.
EV: established | Necrosis and apoptosis are distinct forms of cell death with different morphological features.
T: Necrosis | Death of cells in living tissue, with inflammation
T: Apoptosis | Programmed death of individual cells without inflammation
T: Infarct | An area of necrosis caused by loss of blood supply
SUM: Hypoxia is the commonest cause.
SUM: Swelling is reversible.
SUM: Necrosis inflames; apoptosis does not.
SRC: Zachary J. F. (ed.), Pathologic Basis of Veterinary Disease, 7th edition, Elsevier, chapter 1 | secondary | 2022
SRC: McGavin M. D. and Zachary J. F., Pathologic Basis of Veterinary Disease, 6th edition, Elsevier | secondary | 2017
Q: What is the most common cause of cell injury? | Hypoxia.
Q: What type of necrosis is typical of tuberculosis? | Caseous necrosis.
M1#veterinary-u05-01-q1@1: Which form of cell death occurs without inflammation? | Apoptosis | Coagulative necrosis | Liquefactive necrosis | Caseous necrosis | Apoptotic bodies are phagocytosed quietly.
M2#veterinary-u05-01-q2@2: Which type of necrosis is typical of the brain? | Liquefactive | Coagulative | Caseous | Fat | Applying the standard result: Brain tissue liquefies.
MATCH2#veterinary-u05-01-q3@2: Match each type of necrosis to a typical example. | Coagulative = Renal infarct ; Liquefactive = Abscess ; Caseous = Bovine tuberculosis ; Fat = Canine pancreatitis | Patterns suggest causes.
M3#veterinary-u05-01-q4@3: A liver biopsy shows hepatocytes full of fat droplets, but nuclei are intact. What does this suggest? | Reversible fatty change | Caseous necrosis | Apoptosis of all cells | Irreversible coagulative necrosis | Applying the standard result: Lipidosis can recover.
SA2#veterinary-u05-01-q5@1,2: Compare necrosis and apoptosis. | Necrosis is cell death in living tissue following severe injury, usually affecting groups of cells; cells swell, membranes rupture and contents leak, triggering inflammation, with patterns such as coagulative or liquefactive necrosis. Apoptosis is programmed death of individual cells, often physiological; the cell shrinks and fragments into apoptotic bodies that are phagocytosed without inflammation. | Necrosis features ; Inflammation ; Apoptosis features ; Physiological role

## Acute inflammation
LV: Preclinical · Application
S: Acute inflammation is the body's rapid response to injury or infection. This lesson explains the vascular and cellular events, the cardinal signs and the types of exudate seen in animals.
O: Describe the vascular and cellular events of acute inflammation
O: Identify the cardinal signs of inflammation
O: Recognise types of inflammatory exudate
H: Vascular and cellular events
P: **Acute inflammation** develops within minutes to hours. Mediators such as **histamine**, **prostaglandins** and **cytokines** cause **vasodilation**, increasing blood flow, and **increased vascular permeability**, allowing protein-rich fluid (**exudate**) to leak into tissues. **Neutrophils** are the main early cells. They **marginate** along vessel walls, **roll**, **adhere** and **migrate** out (**diapedesis**), then move towards the site by **chemotaxis** and engulf microbes by **phagocytosis**.
D: med-leucocyte-recruitment
H: Cardinal signs
- **Rubor** (redness) and **calor** (heat) from increased blood flow.
- **Tumor** (swelling) from exudate.
- **Dolor** (pain) from mediators and pressure.
- **Functio laesa** (loss of function), added by Virchow.
- In animals, signs may include lameness, reluctance to move or reduced feeding.
D: vet-cardinal-signs
H: Types of exudate
- **Serous**: thin, watery, protein-poor fluid, such as in blisters.
- **Fibrinous**: rich in fibrin, seen on serosal surfaces, such as fibrinous pericarditis.
- **Suppurative** (purulent): pus, with many neutrophils, such as an abscess.
- **Haemorrhagic**: with many red blood cells, seen in severe vascular damage.
- Outcomes: **resolution**, **healing by fibrosis**, **abscess formation** or progression to **chronic inflammation**.
D: vet-exudate-types
D: med-inflammation-outcomes
X: A cat bite abscess.
> A cat is bitten during a fight, inoculating bacteria such as *Pasteurella multocida*.
> Within days, the area is hot, swollen and painful, and the cat is lame.
> Neutrophils accumulate, and liquefactive necrosis forms a pus-filled abscess.
> The veterinary surgeon lances and flushes the abscess; antibiotics are used only where guidance supports them.
K: Acute inflammation involves vasodilation and increased permeability driven by mediators such as histamine and prostaglandins, with neutrophils migrating and phagocytosing microbes; the cardinal signs are redness, heat, swelling, pain and loss of function, and exudates may be serous, fibrinous, suppurative or haemorrhagic.
!: Thinking inflammation is always harmful. It is a protective response, although excessive inflammation can cause damage.
EV: established | Neutrophils are the predominant cells in the early phase of acute inflammation.
T: Exudate | Protein-rich fluid that leaks from vessels in inflammation
T: Chemotaxis | Movement of cells towards a chemical signal
T: Suppurative | Containing pus
SUM: Vasodilation and leaky vessels.
SUM: Neutrophils arrive first.
SUM: Five cardinal signs.
SRC: Zachary J. F. (ed.), Pathologic Basis of Veterinary Disease, 7th edition, Elsevier, chapter 3 | secondary | 2022
SRC: British Small Animal Veterinary Association, PROTECT ME: responsible antimicrobial use | guidance | 2024 | https://www.bsava.com
Q: Which cells are the main early cells in acute inflammation? | Neutrophils.
Q: What is a suppurative exudate? | An exudate containing pus with many neutrophils.
M1#veterinary-u05-02-q1@1: Which is a cardinal sign of inflammation? | Swelling | Hair loss | Weight gain | Blue colour | Applying the standard result: Tumor means swelling.
M2#veterinary-u05-02-q2@2: What causes the redness and heat of inflammation? | Increased blood flow from vasodilation | Reduced blood flow from vasoconstriction | Neutrophil apoptosis releasing heat | Loss of sensory nerves in the tissue | Applying the standard result: Vasodilation increases flow.
SEQ1#veterinary-u05-02-q3@2: Put the steps of neutrophil migration in order. | Margination ; Rolling ; Adhesion ; Diapedesis ; Chemotaxis to the site | Neutrophils leave vessels in stages.
M3#veterinary-u05-02-q4@3: A horse has a thin layer of yellow, stringy material on the pericardium. Which exudate is this? | Fibrinous | Serous | Haemorrhagic | Suppurative | Applying the standard result: Fibrin forms strands on serosae.
SA2#veterinary-u05-02-q5@2,3: Explain the vascular and cellular events of acute inflammation. | Injury releases mediators such as histamine, prostaglandins and cytokines. These cause vasodilation, increasing blood flow and producing redness and heat, and increased vascular permeability, letting exudate escape and causing swelling. Neutrophils marginate, roll, adhere and pass through vessel walls by diapedesis, move to the site by chemotaxis and phagocytose microbes and debris. | Mediators ; Vascular changes ; Neutrophil migration ; Phagocytosis

## Chronic inflammation and repair
LV: Preclinical · Application
S: When inflammation persists, its character changes, and tissues must repair. This lesson explains chronic and granulomatous inflammation, wound healing and fibrosis.
O: Describe the features of chronic inflammation
O: Explain granulomatous inflammation and its causes
O: Describe tissue repair and wound healing
H: Chronic inflammation
P: **Chronic inflammation** lasts weeks to months and involves **macrophages**, **lymphocytes** and **plasma cells**, alongside **tissue destruction** and attempted **repair** by fibrosis. It may follow unresolved acute inflammation or arise from persistent infections, foreign material or immune-mediated disease. **Macrophages** are central: they phagocytose, release cytokines and stimulate fibroblasts.
D: vet-chronic-cells
H: Granulomatous inflammation
- A **granuloma** is a focal collection of activated macrophages (**epithelioid macrophages**), often with **multinucleated giant cells**, surrounded by lymphocytes.
- Causes include **mycobacteria** (such as bovine TB and Johne's disease), **fungi**, parasites and **foreign bodies** such as grass seeds or suture material.
- **Feline infectious peritonitis (FIP)** causes pyogranulomatous inflammation around vessels.
- Granulomas wall off agents that are difficult to destroy.
D: vet-granuloma
H: Repair and healing
- **Regeneration** replaces lost cells with the same cell type, possible in labile tissues such as epithelium and liver.
- **Fibrosis** replaces tissue with collagen scar where regeneration is not possible.
- **Granulation tissue**, with new capillaries and fibroblasts, forms in healing wounds.
- **First intention** healing: clean, closely apposed wound edges.
- **Second intention** healing: open wounds fill with granulation tissue, then contract.
- In horses, excessive granulation tissue ("**proud flesh**") is common on the distal limb.
D: vet-healing-types
X: A grass seed granuloma.
> A spaniel has a persistent swelling between the toes.
> The swelling drains intermittently and does not heal.
> Surgery finds a grass awn surrounded by macrophages, giant cells and fibrous tissue.
> Removing the foreign body allows healing.
K: Chronic inflammation involves macrophages, lymphocytes and plasma cells with tissue destruction and fibrosis; granulomatous inflammation forms focal collections of epithelioid macrophages and giant cells in response to mycobacteria, fungi and foreign bodies; repair occurs by regeneration or fibrosis, with granulation tissue in first- and second-intention healing.
!: Expecting a chronic granuloma to resolve without removing its cause. Persistent agents such as foreign bodies must be removed.
EV: established | Granulomatous inflammation is a characteristic response to persistent agents such as mycobacteria and foreign bodies.
T: Granuloma | A focal collection of activated macrophages, often with giant cells
T: Granulation tissue | New tissue of capillaries and fibroblasts in healing wounds
T: Fibrosis | Replacement of tissue by collagen scar
SUM: Macrophages lead chronic inflammation.
SUM: Granulomas wall off persistent agents.
SUM: Repair by regeneration or scar.
SRC: Zachary J. F. (ed.), Pathologic Basis of Veterinary Disease, 7th edition, Elsevier, chapters 3 and 4 | secondary | 2022
SRC: Theoret C. and Schumacher J. (eds), Equine Wound Management, 3rd edition, Wiley-Blackwell | secondary | 2017
Q: Which cells characterise chronic inflammation? | Macrophages, lymphocytes and plasma cells.
Q: What is "proud flesh" in horses? | Excessive granulation tissue, common on the distal limb.
M1#veterinary-u05-03-q1@1: Which cell is central to chronic inflammation? | Macrophage | Red blood cell | Platelet | Eosinophil only | Applying the standard result: Macrophages drive it.
M2#veterinary-u05-03-q2@2: Which agent typically causes granulomatous inflammation? | Mycobacteria | Pasteurella in a fresh bite | Histamine | Insulin | Applying the standard result: Mycobacteria persist.
M2#veterinary-u05-03-q3@3: What type of healing occurs in an open wound that fills with granulation tissue? | Second intention | First intention | Regeneration only | Apoptosis | Applying the standard result: Open wounds heal by second intention.
M3#veterinary-u05-03-q4@3: A dog has a draining tract that will not heal despite repeated antibiotics. What should be considered? | A retained foreign body causing granulomatous inflammation | Acute serous inflammation that will settle without help | Normal first-intention healing that is simply slow | Apoptosis of the cells lining the tract, with no cause | Applying the standard result: Persistent cause.
SA2#veterinary-u05-03-q5@2,3: Explain how granulomatous inflammation develops and why it persists. | When the body meets agents that are hard to destroy, such as mycobacteria, fungi or foreign bodies like grass awns, macrophages accumulate and become activated epithelioid cells, sometimes fusing into multinucleated giant cells, surrounded by lymphocytes and fibrous tissue. This granuloma walls off the agent. It persists because the agent remains, so treatment requires removing or killing the cause. | Persistent agents ; Macrophage activation ; Structure ; Removing the cause

## Disturbances of circulation
LV: Preclinical · Application
S: Many diseases involve problems with blood flow and fluid balance. This lesson explains oedema, hyperaemia, haemorrhage, thrombosis, embolism, infarction and shock.
O: Explain the causes of oedema
O: Describe thrombosis, embolism and infarction
O: Describe the main types of shock
H: Oedema, hyperaemia and haemorrhage
P: **Oedema** is excess fluid in tissues or body cavities. Causes include **increased hydrostatic pressure** (as in congestive heart failure), **reduced plasma oncotic pressure** (low albumin, as in liver disease or protein-losing enteropathy), **increased vascular permeability** (inflammation) and **lymphatic obstruction**. **Hyperaemia** is an active increase in blood flow, while **congestion** is passive accumulation of blood, for example in the liver in right-sided heart failure. **Haemorrhage** is bleeding, described by size: **petechiae**, **ecchymoses** and **haematomas**.
D: vet-haemorrhage-terms
H: Thrombosis, embolism and infarction
- **Virchow's triad**: endothelial injury, abnormal blood flow and hypercoagulability promote **thrombosis**.
- An **embolus** is material carried in the blood that lodges elsewhere.
- **Feline aortic thromboembolism**: a thrombus from the left atrium in cardiomyopathy lodges at the aortic bifurcation, causing sudden hindlimb paralysis.
- **Infarction** is necrosis from loss of blood supply.
- In horses, migrating *Strongylus vulgaris* larvae historically caused thrombosis of the cranial mesenteric artery.
D: med-virchow
D: vet-fate
H: Shock
- **Shock** is failure of the circulation to deliver enough oxygen to tissues.
- **Hypovolaemic**: from blood or fluid loss.
- **Cardiogenic**: from heart failure.
- **Distributive**: from vasodilation, as in **septic** or **anaphylactic** shock.
- Signs include pale mucous membranes, prolonged capillary refill, tachycardia and weak pulses; shock is an emergency requiring immediate veterinary treatment.
D: vet-shock-types
X: Feline aortic thromboembolism.
> A cat with hypertrophic cardiomyopathy suddenly cries out and cannot use its hind legs.
> The hind paws are cold, with no femoral pulses.
> A thrombus formed in the enlarged left atrium has travelled to the aortic bifurcation.
> This is an emergency, and the owner should take the cat to a veterinary practice immediately.
K: Oedema results from raised hydrostatic pressure, low oncotic pressure, increased permeability or lymphatic obstruction; Virchow's triad promotes thrombosis, emboli can cause infarction, as in feline aortic thromboembolism, and shock, whether hypovolaemic, cardiogenic or distributive, is an emergency.
!: Confusing hyperaemia with congestion. Hyperaemia is active inflow; congestion is passive build-up from impaired outflow.
EV: established | Virchow's triad describes the main factors predisposing to thrombosis.
T: Oedema | Excess fluid in tissues or body cavities
T: Embolus | Material carried in the blood that lodges in a vessel
T: Shock | Circulatory failure with inadequate tissue oxygen delivery
SUM: Four causes of oedema.
SUM: Virchow's triad.
SUM: Shock is an emergency.
SRC: Zachary J. F. (ed.), Pathologic Basis of Veterinary Disease, 7th edition, Elsevier, chapter 2 | secondary | 2022
SRC: International Society of Feline Medicine, Feline aortic thromboembolism guidance | guidance | 2020 | https://icatcare.org/veterinary/
Q: What are the three parts of Virchow's triad? | Endothelial injury, abnormal blood flow and hypercoagulability.
Q: What is congestion? | Passive accumulation of blood in tissues due to impaired outflow.
M1#veterinary-u05-04-q1@1: What is oedema? | Excess fluid in tissues or cavities | A type of bacterial skin infection | A blood clot blocking a vessel | A fracture of a long bone | Applying the standard result: Fluid accumulates.
M2#veterinary-u05-04-q2@2: Low plasma albumin causes oedema mainly by what mechanism? | Reduced oncotic pressure | Increased hydrostatic pressure | Lymphatic obstruction | Increased permeability | Applying the standard result: Albumin holds fluid in vessels.
M2#veterinary-u05-04-q3@3: Which type of shock occurs in severe anaphylaxis? | Distributive | Hypovolaemic | Cardiogenic | Obstructive only | Applying the standard result: Widespread vasodilation.
M3#veterinary-u05-04-q4@3: A cat with cardiomyopathy suddenly loses use of both hind legs, which are cold and pulseless. What is most likely? | Aortic thromboembolism | A spinal fracture | Severe hypoglycaemia | Acute arthritis of the hips | Applying the standard result: Classic presentation.
SA2#veterinary-u05-04-q5@2,3: Explain the causes of oedema, with veterinary examples. | Oedema forms when fluid leaves vessels faster than it returns. Raised hydrostatic pressure, as in congestive heart failure, pushes fluid out; reduced plasma oncotic pressure from low albumin, as in liver disease or protein-losing enteropathy, reduces fluid return; increased vascular permeability in inflammation lets protein-rich fluid leak; and lymphatic obstruction prevents drainage. | Hydrostatic pressure ; Oncotic pressure ; Permeability ; Lymphatics

## Disorders of growth
LV: Preclinical · Application
S: Cells and tissues can adapt by changing their size, number or type. This lesson explains hypertrophy, hyperplasia, atrophy, metaplasia and dysplasia.
O: Define the main adaptive growth disorders
O: Give veterinary examples of each
O: Explain the relationship between dysplasia and neoplasia
H: Adaptations
P: Tissues adapt to changing demands. **Hypertrophy** is an increase in cell **size**, as in the thickened left ventricle of cats with hypertrophic cardiomyopathy or the muscles of trained horses. **Hyperplasia** is an increase in cell **number**, as in **benign prostatic hyperplasia** in entire male dogs. **Atrophy** is a decrease in size of a tissue or organ, from disuse, denervation, poor nutrition or loss of hormonal stimulation, such as muscle wasting after limb immobilisation.
D: vet-growth-adaptations
H: Metaplasia and dysplasia
- **Metaplasia** is replacement of one mature cell type by another, often more resistant, type.
- Example: **squamous metaplasia** of glandular epithelium in **vitamin A deficiency**, or of the respiratory epithelium with chronic irritation.
- **Dysplasia** is disordered growth with abnormal cell size, shape and organisation.
- Dysplasia can be a precursor of **neoplasia**.
- Note that "hip dysplasia" in dogs is a developmental joint malformation, not cellular dysplasia.
H: Other disorders
- **Hypoplasia**: incomplete development of an organ, such as cerebellar hypoplasia in kittens after in-utero feline panleukopenia virus infection.
- **Aplasia** or **agenesis**: failure of an organ to develop.
- These differ from acquired atrophy.
D: vet-development-failures
X: Benign prostatic hyperplasia.
> An entire 8-year-old male dog has difficulty defecating and some blood in his urine.
> Rectal examination finds a symmetrically enlarged, non-painful prostate.
> Prostatic cells have increased in number under the influence of testosterone.
> Castration usually leads to prostatic shrinkage.
K: Hypertrophy increases cell size, hyperplasia increases cell number and atrophy reduces tissue size; metaplasia replaces one mature cell type with another, dysplasia is disordered growth that can precede neoplasia, and hypoplasia and aplasia are developmental failures, as in cerebellar hypoplasia in kittens.
!: Confusing canine hip dysplasia with cellular dysplasia. Hip dysplasia is a developmental joint condition.
EV: established | Benign prostatic hyperplasia in entire male dogs is androgen-dependent and responds to castration.
T: Hypertrophy | Increase in cell size
T: Hyperplasia | Increase in cell number
T: Metaplasia | Replacement of one mature cell type by another
SUM: Bigger cells or more cells.
SUM: Metaplasia swaps cell type.
SUM: Dysplasia may precede cancer.
SRC: Zachary J. F. (ed.), Pathologic Basis of Veterinary Disease, 7th edition, Elsevier, chapter 1 | secondary | 2022
SRC: Johnston S. D., Root Kustritz M. V. and Olson P. N. S., Canine and Feline Theriogenology, Saunders | secondary | 2001
Q: What is hyperplasia? | An increase in cell number.
Q: What causes cerebellar hypoplasia in kittens? | In-utero infection with feline panleukopenia virus.
M1#veterinary-u05-05-q1@1: Which describes an increase in cell size? | Hypertrophy | Hyperplasia | Atrophy | Aplasia | Applying the standard result: Hyper- plus -trophy.
M2#veterinary-u05-05-q2@2: Vitamin A deficiency can cause which change? | Squamous metaplasia | Cellular hypertrophy | Tissue aplasia | Cell apoptosis | Applying the standard result: Glandular epithelium becomes squamous.
MATCH2#veterinary-u05-05-q3@2: Match each disorder to an example. | Hypertrophy = Feline HCM ; Hyperplasia = Canine BPH ; Atrophy = Disuse muscle wasting ; Hypoplasia = Feline cerebellar hypoplasia | Each changes tissue differently.
M3#veterinary-u05-05-q4@3: Why is dysplasia clinically important? | It can be a precursor of neoplasia | It always resolves without treatment | It affects only the bones and joints | It is the same process as atrophy | Applying the standard result: Disordered growth can progress.
SA2#veterinary-u05-05-q5@2,3: Distinguish hypertrophy, hyperplasia, atrophy and metaplasia, with veterinary examples. | Hypertrophy is an increase in cell size, as in the thickened left ventricle of feline HCM. Hyperplasia is an increase in cell number, as in benign prostatic hyperplasia in entire male dogs. Atrophy is a reduction in size, as in muscle wasting from disuse. Metaplasia is replacement of one mature cell type by another, as in squamous metaplasia from vitamin A deficiency. | Hypertrophy ; Hyperplasia ; Atrophy ; Metaplasia

## Neoplasia: principles
LV: Preclinical · Application
S: Neoplasia is uncontrolled growth of cells. This lesson explains benign and malignant tumours, the hallmarks of cancer, causes of neoplasia in animals and how tumours spread.
O: Distinguish benign and malignant neoplasms
O: Describe causes and hallmarks of cancer
O: Explain routes of metastasis
H: Benign and malignant
P: A **neoplasm** (tumour) is an abnormal mass of tissue whose growth is uncoordinated and continues after the stimulus is removed. **Benign** tumours grow slowly, are usually **well differentiated** and **encapsulated**, and do not invade or spread, such as a lipoma in a dog. **Malignant** tumours (cancers) may grow rapidly, are often poorly differentiated, **invade** surrounding tissue and can **metastasise** to distant sites, such as osteosarcoma in large-breed dogs.
D: med-benign-malignant
H: Causes and hallmarks
- **Genetic mutations** in **oncogenes** (which promote growth) and **tumour suppressor genes**, such as *p53*.
- **Viruses**: feline leukaemia virus (FeLV) causes lymphoma; bovine leukaemia virus causes enzootic bovine leukosis.
- **Chemicals**, **radiation** such as UV light (squamous cell carcinoma on white cats' ears) and **hormones** (mammary tumours in entire bitches).
- Hanahan and Weinberg's **hallmarks of cancer** include sustained growth signalling, evading growth suppressors, resisting cell death, replicative immortality, angiogenesis and invasion and metastasis.
D: vet-tumour-causes
D: med-cancer-hallmarks
H: Metastasis
- **Lymphatic** spread: common for carcinomas, to regional lymph nodes.
- **Haematogenous** spread: common for sarcomas, often to the lungs.
- **Transcoelomic** spread: across body cavities, such as seeding in the abdomen.
- Staging assesses tumour size, nodes and metastases (**TNM**).
D: med-tumour-spread
X: Neutering and mammary tumours.
> Studies suggest that spaying bitches before their first season greatly reduces their risk of mammary tumours.
> The risk increases with each season before spaying.
> Ovarian hormones promote growth of mammary tissue.
> Owners should discuss the timing of neutering with their veterinary surgeon, balancing other health effects.
K: Neoplasms grow uncontrollably; benign tumours are slow, differentiated and non-invasive, while malignant tumours invade and metastasise via lymphatics, blood or body cavities; causes include mutations, viruses such as FeLV, UV light and hormones, and cancers share hallmarks such as sustained growth signalling and angiogenesis.
!: Assuming all tumours are cancer. Benign tumours such as lipomas do not invade or spread.
EV: established | Feline leukaemia virus is a major cause of lymphoma in infected cats.
EV: contested | The best age for neutering to balance mammary tumour risk against other health effects is debated, especially in large breeds.
T: Neoplasm | An abnormal mass of tissue with uncoordinated growth
T: Metastasis | Spread of a tumour to a distant site
T: Oncogene | A gene that promotes cell growth and can drive cancer when mutated
SUM: Benign stays; malignant spreads.
SUM: Genes, viruses, UV, hormones.
SUM: Lymph, blood or cavities.
SRC: Hanahan D. and Weinberg R. A., "Hallmarks of cancer: the next generation", Cell 144(5), 646–674 | primary | 2011
SRC: Withrow S. J., Vail D. M. and Page R. L. (eds), Withrow and MacEwen's Small Animal Clinical Oncology, 6th edition, Elsevier | secondary | 2020
Q: What is metastasis? | The spread of a tumour to a distant site.
Q: Which virus causes lymphoma in cats? | Feline leukaemia virus (FeLV).
M1#veterinary-u05-06-q1@1: Which is a typical feature of a benign tumour? | It does not invade or spread | It metastasises to the lungs | It is always poorly differentiated | It invades bone | Applying the standard result: Benign tumours stay local.
M2#veterinary-u05-06-q2@2: Sarcomas most often spread by which route? | Haematogenous | Lymphatic | Transcoelomic | They never spread | Applying the standard result: Sarcomas spread via blood.
M2#veterinary-u05-06-q3@3: Why do white cats often develop squamous cell carcinoma on their ears? | Ultraviolet light damage | Feline leukaemia virus | Hormonal stimulation | Dietary protein | Applying the standard result: UV is carcinogenic.
M3#veterinary-u05-06-q4@3: A bitch spayed before her first season has a lower risk of which tumour? | Mammary tumours | Osteosarcoma | Lipoma | Lymphoma | Applying the standard result: Ovarian hormones drive mammary growth.
SA2#veterinary-u05-06-q5@2,3: Compare benign and malignant neoplasms. | Benign neoplasms usually grow slowly, are well differentiated and often encapsulated, and do not invade surrounding tissues or metastasise, such as lipomas. Malignant neoplasms may grow rapidly, are often poorly differentiated, invade local tissues and can metastasise through lymphatics, blood or body cavities, such as osteosarcoma spreading to the lungs. This affects prognosis and treatment. | Growth and differentiation ; Invasion ; Metastasis ; Examples

## Tumour classification and grading
LV: Clinical · Application
S: Tumours are named and classified by their tissue of origin, and graded and staged to guide prognosis. This lesson explains naming conventions, grading, staging and key veterinary tumours.
O: Name tumours by their tissue of origin and behaviour
O: Distinguish tumour grade from stage
O: Describe common tumours of dogs and cats
H: Naming tumours
P: Tumours are named by **tissue of origin** and **behaviour**. Benign tumours usually end in **-oma**: a **lipoma** (fat), **adenoma** (glands), **papilloma** (squamous epithelium). Malignant epithelial tumours are **carcinomas**, such as **adenocarcinoma**; malignant mesenchymal tumours are **sarcomas**, such as **osteosarcoma** and **haemangiosarcoma**. Some names break the rules: **lymphoma** and **melanoma** are often malignant, and **mast cell tumours** vary in behaviour.
D: vet-tumour-naming
H: Grade and stage
- **Grade** describes how abnormal the cells look and how fast they divide, assessed on histopathology.
- Canine **mast cell tumours** are graded using the **Patnaik** (grades I–III) and **Kiupel** (low or high) systems.
- **Stage** describes how far the tumour has spread, using the **TNM** system or species-specific schemes, such as the WHO staging for canine lymphoma.
- Both grade and stage guide prognosis and treatment.
D: vet-grade-stage
H: Common tumours
- **Mast cell tumours**: the most common skin tumour in dogs.
- **Lymphoma**: common in dogs and cats.
- **Osteosarcoma**: in long bones of large-breed dogs, highly metastatic.
- **Haemangiosarcoma**: often in the spleen, can rupture and cause life-threatening bleeding.
- **Injection-site sarcomas** in cats, linked to injections, guide recommendations on vaccination sites.
- New or changing lumps should be assessed by a veterinary surgeon, often with fine-needle aspiration.
D: vet-common-tumours
X: The "see something, do something" approach.
> An owner notices a 1.5 cm lump on her dog's side that was not there a month ago.
> Following the "see something, do something" campaign, she books an appointment.
> Fine-needle aspiration shows mast cells.
> Surgical removal with histopathology provides the grade, which guides further treatment.
K: Benign tumours usually end in -oma, malignant epithelial tumours are carcinomas and malignant mesenchymal tumours sarcomas, with exceptions such as lymphoma; grade reflects cellular abnormality and stage reflects spread, and common veterinary tumours include mast cell tumours, lymphoma, osteosarcoma and haemangiosarcoma.
!: Confusing grade with stage. Grade is about how the cells look; stage is about how far the tumour has spread.
EV: established | Histological grade is a major prognostic factor for canine cutaneous mast cell tumours.
T: Carcinoma | A malignant tumour of epithelial origin
T: Sarcoma | A malignant tumour of mesenchymal origin
T: Grade | A measure of how abnormal tumour cells look and behave
SUM: -oma, carcinoma, sarcoma.
SUM: Grade is cells; stage is spread.
SUM: Check new lumps.
SRC: Kiupel M. et al., "Proposal of a 2-tier histologic grading system for canine cutaneous mast cell tumors to more accurately predict biological behavior", Veterinary Pathology 48(1), 147–155 | primary | 2011
SRC: Veterinary Society for Surgical Oncology, See Something, Do Something campaign | guidance | 2017 | https://www.vsso.org
Q: What is a malignant tumour of mesenchymal origin called? | A sarcoma.
Q: What does tumour stage describe? | How far the tumour has spread.
M1#veterinary-u05-07-q1@1: What is a lipoma? | A benign tumour of fat | A malignant bone tumour | A skin infection | A blood clot | Applying the standard result: -oma of fat.
M2#veterinary-u05-07-q2@2: Which is the most common skin tumour in dogs? | Mast cell tumour | Osteosarcoma | Haemangiosarcoma | Melanoma of the eye | Applying the standard result: Mast cell tumours are common.
M2#veterinary-u05-07-q3@3: Which grading systems are used for canine mast cell tumours? | Patnaik and Kiupel | TNM and BPE | Gleason and Breslow | Bristol and Glasgow | Applying the standard result: Two grading systems exist.
M3#veterinary-u05-07-q4@3: A large-breed dog has a painful swelling of the distal radius. Which tumour should be considered? | Osteosarcoma | A lipoma | A papilloma | An adenoma | Applying the standard result: Long bones of large breeds.
SA2#veterinary-u05-07-q5@2,3: Explain how tumours are named, graded and staged. | Tumours are named by tissue of origin and behaviour: benign tumours often end in -oma, malignant epithelial tumours are carcinomas and malignant mesenchymal tumours are sarcomas, with exceptions such as lymphoma. Grade, from histopathology, describes how abnormal the cells are and how quickly they divide, as in the Patnaik and Kiupel systems for mast cell tumours. Stage describes spread, using TNM or species-specific schemes. Both guide prognosis and treatment. | Naming ; Grade ; Stage ; Prognosis

## Pathology of the cardiovascular system
LV: Clinical · Application
S: Heart disease is common in dogs and cats. This lesson explains the pathology of myxomatous mitral valve disease, cardiomyopathies, heart failure and heartworm.
O: Describe the pathology of myxomatous mitral valve disease
O: Compare dilated and hypertrophic cardiomyopathy
O: Explain the pathological consequences of heart failure
H: Valve disease
P: **Myxomatous mitral valve disease (MMVD)**, also called endocardiosis, is the most common acquired heart disease in dogs, especially small breeds such as the **Cavalier King Charles Spaniel**. The valve leaflets become thickened, nodular and distorted by **myxomatous degeneration**, so they fail to close, causing **mitral regurgitation** and a heart murmur. The left atrium enlarges. The **ACVIM** consensus statement stages MMVD from A (at risk) to D (refractory heart failure).
D: vet-mmvd-path
H: Cardiomyopathies
- **Dilated cardiomyopathy (DCM)**: thin-walled, dilated ventricles with poor contraction; common in large breeds such as Dobermanns. Some cases have been associated with certain diets and taurine deficiency.
- **Hypertrophic cardiomyopathy (HCM)**: thickened left ventricular walls, the most common heart disease in cats, with a genetic basis in breeds such as Maine Coons and Ragdolls.
- HCM can lead to left atrial enlargement and thromboembolism.
D: vet-cardiomyopathies
H: Heart failure and heartworm
- **Left-sided failure** causes **pulmonary oedema**.
- **Right-sided failure** causes **ascites**, pleural effusion and hepatic congestion ("nutmeg liver").
- **Heartworm** (*Dirofilaria immitis*) causes pulmonary arterial disease in endemic regions; it is not endemic in the UK, so travel history matters.
- Signs such as rapid breathing at rest, coughing or collapse need prompt veterinary assessment.
D: vet-heart-failure-sides
X: MMVD in a Cavalier.
> A 9-year-old Cavalier King Charles Spaniel has a loud left apical systolic murmur.
> Echocardiography shows thickened mitral leaflets and an enlarged left atrium.
> Pathologically, the valves show myxomatous degeneration.
> The owner is taught to count the resting respiratory rate at home and to seek help if it rises.
K: MMVD causes myxomatous thickening of the mitral valve and regurgitation, especially in small breeds, staged by ACVIM; DCM causes dilated, poorly contracting ventricles in large breeds, HCM causes thickened ventricles in cats, and heart failure produces pulmonary oedema (left) or ascites and hepatic congestion (right).
!: Assuming every murmur means heart failure. Many dogs with MMVD have murmurs for years before failure develops.
EV: established | Myxomatous mitral valve disease is the most common acquired heart disease in dogs.
EV: contested | The role of certain grain-free diets in canine DCM remains under investigation.
T: Myxomatous degeneration | Accumulation of loose, mucoid material that weakens tissue
T: Cardiomyopathy | A disease of the heart muscle
T: Ascites | Fluid accumulation in the abdominal cavity
SUM: MMVD in small dogs.
SUM: DCM in large dogs, HCM in cats.
SUM: Left: lungs; right: belly.
SRC: Keene B. W. et al., "ACVIM consensus guidelines for the diagnosis and treatment of myxomatous mitral valve disease in dogs", Journal of Veterinary Internal Medicine 33(3), 1127–1140 | guidance | 2019 | https://doi.org/10.1111/jvim.15488
SRC: Luis Fuentes V. et al., "ACVIM consensus statement guidelines for the classification, diagnosis, and management of cardiomyopathies in cats", Journal of Veterinary Internal Medicine 34(3), 1062–1077 | guidance | 2020 | https://doi.org/10.1111/jvim.15745
Q: Which is the most common acquired heart disease in dogs? | Myxomatous mitral valve disease.
Q: What does right-sided heart failure cause? | Ascites, pleural effusion and hepatic congestion.
M1#veterinary-u05-08-q1@1: Which heart disease is most common in cats? | Hypertrophic cardiomyopathy | Myxomatous mitral valve disease | Heartworm | Dilated cardiomyopathy | Applying the standard result: HCM predominates in cats.
M2#veterinary-u05-08-q2@2: Left-sided heart failure mainly causes what? | Pulmonary oedema | Ascites | Nutmeg liver | Leg swelling only | Applying the standard result: Fluid backs up into lungs.
M2#veterinary-u05-08-q3@3: Which breed is strongly associated with MMVD? | Cavalier King Charles Spaniel | Great Dane (giant breed dog) | Maine Coon cat (large breed) | Thoroughbred racehorse | Applying the standard result: Cavaliers develop it early.
M3#veterinary-u05-08-q4@3: An owner notices her dog with a murmur is breathing 50 times a minute at rest. What should she do? | Seek prompt veterinary assessment | Wait for the next annual check | Increase exercise | Give human medicines | Raised resting rate may indicate failure.
SA2#veterinary-u05-08-q5@2,3: Compare dilated and hypertrophic cardiomyopathy. | Dilated cardiomyopathy is a disease of the heart muscle with thin-walled, dilated ventricles and poor contraction, seen mainly in large-breed dogs such as Dobermanns, and sometimes associated with diet or taurine deficiency. Hypertrophic cardiomyopathy causes thickened left ventricular walls and impaired filling, and is the most common heart disease in cats, with genetic forms in some breeds. Both can lead to heart failure, and HCM can cause atrial enlargement and thromboembolism. | DCM features ; HCM features ; Species and breeds ; Consequences

## Pathology of the respiratory system
LV: Clinical · Application
S: Respiratory diseases are common in all domestic species. This lesson explains the pathology of upper airway disease, pneumonia and important respiratory diseases of dogs, cats, horses and cattle.
O: Describe the patterns of pneumonia
O: Describe brachycephalic obstructive airway syndrome
O: Describe important respiratory diseases in horses and cattle
H: Patterns of pneumonia
P: **Pneumonia** is inflammation of the lung. **Bronchopneumonia**, the most common pattern, starts in the airways and affects **cranioventral** lung regions, usually from inhaled bacteria. **Interstitial pneumonia** affects the alveolar walls diffusely, often from viruses or toxins. **Embolic pneumonia** produces scattered foci from blood-borne infection. **Granulomatous pneumonia** forms nodules, as in tuberculosis or fungal disease. **Aspiration pneumonia** follows inhalation of food, vomit or medicines.
D: vet-pneumonia-patterns
H: Small animal disease
- **Brachycephalic obstructive airway syndrome (BOAS)**: in breeds such as Pugs, French Bulldogs and Bulldogs, with **stenotic nares**, an **elongated soft palate**, everted laryngeal saccules and a narrow trachea.
- BOAS causes snoring, exercise intolerance, heat intolerance and collapse; the University of Cambridge has developed a respiratory functional grading scheme.
- **Feline asthma** involves airway inflammation and bronchoconstriction.
- **Canine infectious respiratory disease complex** ("kennel cough") involves agents such as *Bordetella bronchiseptica* and canine parainfluenza virus.
D: vet-boas
H: Large animal disease
- **Bovine respiratory disease (BRD)** in calves involves viruses (such as BRSV) and bacteria (such as *Mannheimia haemolytica*), with stress and poor ventilation as risk factors.
- **Equine asthma** (formerly recurrent airway obstruction or "heaves") is linked to dust and mould in hay and bedding.
- **Strangles** (*Streptococcus equi*) causes abscessed lymph nodes and is notifiable in some contexts; biosecurity is essential.
D: vet-resp-large
X: BOAS in a French Bulldog.
> A 2-year-old French Bulldog snores loudly and collapses after exercise in warm weather.
> Examination shows stenotic nares and an elongated soft palate.
> These narrow the airway, increasing resistance and work of breathing.
> Surgery may be considered, and breathing difficulty at rest or collapse needs urgent veterinary care.
K: Pneumonia patterns include bronchopneumonia affecting cranioventral lungs, interstitial, embolic, granulomatous and aspiration pneumonia; BOAS in brachycephalic dogs combines stenotic nares, elongated soft palate and other airway narrowing, and key large animal diseases include bovine respiratory disease, equine asthma and strangles.
!: Thinking snoring in brachycephalic dogs is normal for the breed. It indicates airway obstruction and can be serious.
EV: established | Brachycephalic conformation is associated with obstructive airway disease and reduced welfare.
T: Bronchopneumonia | Pneumonia starting in the airways, affecting cranioventral lung
T: BOAS | Brachycephalic obstructive airway syndrome
T: Strangles | Equine infection with Streptococcus equi causing lymph node abscesses
SUM: Bronchopneumonia is cranioventral.
SUM: BOAS narrows airways.
SUM: BRD, equine asthma, strangles.
SRC: Zachary J. F. (ed.), Pathologic Basis of Veterinary Disease, 7th edition, Elsevier, chapter 9 | secondary | 2022
SRC: Liu N.-C. et al., "Conformational risk factors of brachycephalic obstructive airway syndrome (BOAS) in pugs, French bulldogs, and bulldogs", PLoS ONE 12(8), e0181928 | primary | 2017
SRC: Brachycephalic Working Group, Breeding and buying guidance | guidance | 2023
Q: Which lung regions does bronchopneumonia usually affect? | The cranioventral regions.
Q: Which bacterium causes strangles? | Streptococcus equi.
M1#veterinary-u05-09-q1@1: Which breed is commonly affected by BOAS? | French Bulldog | Greyhound | Border Collie | Labrador Retriever | Applying the standard result: Brachycephalic breeds.
M2#veterinary-u05-09-q2@2: Which bacterium is a key cause of bovine respiratory disease? | Mannheimia haemolytica | Streptococcus equi | Pasteurella multocida in cat bites | Mycobacterium bovis only | Applying the standard result: Mannheimia is a major BRD pathogen.
M2#veterinary-u05-09-q3@3: Equine asthma is mainly linked to which factor? | Dust and mould in hay and bedding | Grass seeds lodged in the feet | Heartworm migrating through lungs | Excessive fast exercise on grass | Applying the standard result: Environmental allergens.
M3#veterinary-u05-09-q4@3: A Pug collapses with noisy breathing on a hot day. What should the owner do? | Seek urgent veterinary care | Walk the dog further to calm it | Wait until evening | Give the dog a large meal | Applying the standard result: Collapse with obstruction is urgent.
SA2#veterinary-u05-09-q5@2,3: Explain brachycephalic obstructive airway syndrome and its welfare implications. | BOAS occurs in short-nosed breeds such as Pugs, French Bulldogs and Bulldogs, whose skull shape causes stenotic nares, an elongated soft palate, everted laryngeal saccules and a narrow trachea. These narrow the airway, increasing the work of breathing and causing snoring, exercise and heat intolerance and sometimes collapse. It reduces welfare and can be life-threatening, so assessment, surgery where needed and responsible breeding guidance are important. | Conformation ; Airway changes ; Clinical signs ; Welfare

## Pathology of the alimentary system
LV: Clinical · Application
S: Diseases of the digestive tract range from dental disease to life-threatening obstructions. This lesson explains key alimentary pathology in dogs, cats, horses and ruminants.
O: Describe major pathological processes in the alimentary tract
O: Explain gastric dilatation and volvulus and equine colic
O: Describe important enteric diseases of farm animals
H: Small animal disease
P: **Periodontal disease** is the most common disease of adult dogs and cats. **Gastric dilatation and volvulus (GDV)** occurs mainly in large, deep-chested dogs: the stomach distends with gas and twists, cutting off blood supply and venous return, causing **shock** and **gastric wall necrosis**. It is a surgical emergency. **Foreign body obstruction** is common in young dogs, and linear foreign bodies, such as string in cats, can cause the intestine to **plicate** and perforate. **Chronic enteropathies**, including inflammatory bowel disease, involve inflammatory infiltrates in the intestinal wall.
D: vet-gdv
H: Equine colic
- **Colic** means abdominal pain and has many causes.
- **Strangulating lesions**, such as a pedunculated lipoma wrapping around the small intestine in older horses, cut off blood supply and cause ischaemic necrosis.
- **Impactions**, such as pelvic flexure impaction of the large colon.
- **Large colon volvulus** is a severe surgical emergency.
- Signs such as rolling, pawing, sweating and a high heart rate need urgent veterinary attention.
D: vet-colic-types
H: Ruminant disease
- **Ruminal acidosis**: excess fermentable carbohydrate lowers rumen pH, damaging the rumen wall.
- **Bloat**: frothy or free-gas accumulation in the rumen.
- **Johne's disease** (*Mycobacterium avium* subspecies *paratuberculosis*): granulomatous enteritis with thickened, corrugated ileum.
- **Neonatal calf diarrhoea**: caused by rotavirus, coronavirus, *Cryptosporidium parvum* and *E. coli*.
- **Left displaced abomasum** after calving.
D: vet-ruminant-gi
X: GDV in a Great Dane.
> A Great Dane is restless, retching unproductively and has a distended abdomen after a large meal.
> The stomach has rotated, trapping gas and compressing the caudal vena cava.
> Without treatment, the gastric wall becomes necrotic and the dog develops shock.
> This is an emergency needing immediate veterinary care, stabilisation and surgery.
K: Key alimentary pathology includes periodontal disease, GDV in deep-chested dogs, foreign body obstruction and chronic enteropathies in small animals, strangulating lesions and impactions causing equine colic, and ruminal acidosis, bloat, Johne's disease, neonatal diarrhoea and displaced abomasum in ruminants.
!: Waiting to see whether a deep-chested dog with unproductive retching improves. Suspected GDV is an emergency.
EV: established | Gastric dilatation and volvulus is a life-threatening surgical emergency mainly in large, deep-chested dogs.
T: GDV | Gastric dilatation and volvulus, a twisted, gas-filled stomach
T: Colic | Abdominal pain in horses
T: Johne's disease | Chronic granulomatous enteritis caused by Mycobacterium paratuberculosis
SUM: GDV is an emergency.
SUM: Colic has many causes.
SUM: Ruminants: acidosis, bloat, Johne's.
SRC: Zachary J. F. (ed.), Pathologic Basis of Veterinary Disease, 7th edition, Elsevier, chapter 7 | secondary | 2022
SRC: British Equine Veterinary Association, REACT: Recognise Early Assessment Critical Treatment for colic | guidance | 2017 | https://www.beva.org.uk
Q: Which dogs are most at risk of GDV? | Large, deep-chested dogs.
Q: What causes Johne's disease? | Mycobacterium avium subspecies paratuberculosis.
M1#veterinary-u05-10-q1@1: What does colic mean in horses? | Abdominal pain | A skin disease | A lameness | A respiratory infection | Applying the standard result: Colic is abdominal pain.
M2#veterinary-u05-10-q2@2: Which lesion commonly causes strangulating colic in older horses? | A pedunculated lipoma | A cutaneous papilloma | A melanoma of the tail | A hoof wall abscess | Applying the standard result: Lipomas can wrap the intestine.
MATCH2#veterinary-u05-10-q3@2: Match each disease to its species. | GDV = Dog ; Pelvic flexure impaction = Horse ; Johne's disease = Cattle ; Linear foreign body = Cat | Each species has key conditions.
M3#veterinary-u05-10-q4@3: Why is GDV so dangerous? | The twisted stomach cuts off blood supply and causes shock | It causes only mild discomfort that the dog soon recovers from | It always resolves overnight once the dog stops eating | It affects only the oesophagus, which becomes distended | Applying the standard result: Ischaemia and shock.
SA2#veterinary-u05-10-q5@2,3: Explain the pathology of gastric dilatation and volvulus. | In GDV, the stomach of a large, deep-chested dog distends with gas and rotates on its axis. The twist traps gas and blocks the oesophagus and pylorus, while compression of the caudal vena cava and portal vein reduces venous return, causing shock. Blood supply to the gastric wall is compromised, leading to necrosis and possible rupture. It is a surgical emergency requiring immediate stabilisation and surgery. | Distension and rotation ; Venous return and shock ; Gastric necrosis ; Emergency

## Pathology of the liver and pancreas
LV: Clinical · Application
S: The liver and pancreas have vital metabolic and digestive roles. This lesson explains hepatic lipidosis, hepatitis, portosystemic shunts, pancreatitis and diabetes mellitus.
O: Describe common liver diseases in animals
O: Explain portosystemic shunts and hepatic encephalopathy
O: Describe pancreatitis and diabetes mellitus in dogs and cats
H: Liver disease
P: The liver has great **regenerative capacity**, but chronic injury can lead to **fibrosis** and **cirrhosis**. **Feline hepatic lipidosis** occurs when an overweight cat stops eating: fat is mobilised faster than the liver can process it, and hepatocytes fill with lipid, causing liver failure. **Chronic hepatitis** in dogs may be linked to **copper accumulation** in breeds such as Bedlington Terriers and Labradors. In ruminants, **fascioliasis** (liver fluke, *Fasciola hepatica*) causes tracts of damage and fibrosis.
D: vet-liver-diseases
H: Portosystemic shunts
- A **portosystemic shunt** is an abnormal vessel carrying portal blood around the liver.
- **Congenital** shunts are intrahepatic in large-breed dogs and extrahepatic in small breeds such as Yorkshire Terriers.
- Toxins such as ammonia bypass the liver, causing **hepatic encephalopathy**: behavioural changes, head pressing and seizures, often after meals.
- Affected animals are often small and grow poorly; urate stones may form.
D: vet-shunt-path
H: Pancreas
- **Acute pancreatitis**: premature activation of digestive enzymes causes autodigestion, inflammation and **fat necrosis**; in dogs it is associated with high-fat meals.
- **Exocrine pancreatic insufficiency (EPI)**: loss of acinar cells, common in German Shepherd Dogs, causing weight loss and fatty faeces.
- **Diabetes mellitus**: in dogs, often from immune-mediated beta-cell loss, resembling human type 1; in cats, more like type 2, with insulin resistance linked to obesity.
- Untreated diabetes can lead to **diabetic ketoacidosis**, an emergency.
D: vet-pancreas-diseases
X: Feline hepatic lipidosis.
> An overweight cat stops eating for a week after a house move.
> Fat is mobilised to the liver, which cannot export it fast enough.
> The cat becomes jaundiced, and a biopsy shows hepatocytes distended with fat.
> Prompt veterinary treatment, including assisted feeding, is essential.
K: Liver diseases include feline hepatic lipidosis after anorexia, copper-associated chronic hepatitis in dogs and fascioliasis in ruminants; portosystemic shunts let toxins bypass the liver, causing hepatic encephalopathy; pancreatic diseases include pancreatitis with fat necrosis, EPI and diabetes mellitus, which differs between dogs and cats.
!: Waiting for an overweight cat that has stopped eating to recover on its own. Anorexia can rapidly cause hepatic lipidosis.
EV: established | Feline hepatic lipidosis commonly follows a period of anorexia, especially in overweight cats.
T: Hepatic lipidosis | Accumulation of fat in hepatocytes causing liver dysfunction
T: Portosystemic shunt | An abnormal vessel bypassing the liver
T: Hepatic encephalopathy | Brain dysfunction caused by toxins the liver fails to clear
SUM: Anorexic cats risk lipidosis.
SUM: Shunts bypass the liver.
SUM: Pancreatitis, EPI, diabetes.
SRC: Zachary J. F. (ed.), Pathologic Basis of Veterinary Disease, 7th edition, Elsevier, chapter 8 | secondary | 2022
SRC: Webster C. R. L. et al., "ACVIM consensus statement on the diagnosis and treatment of chronic hepatitis in dogs", Journal of Veterinary Internal Medicine 33(3), 1173–1200 | guidance | 2019 | https://doi.org/10.1111/jvim.15467
SRC: British Small Animal Veterinary Association and Royal Canin, Diabetes in cats and dogs: Feline Diabetes Remission guidance | guidance | 2021 | https://www.bsava.com
Q: What causes feline hepatic lipidosis? | Fat mobilisation during anorexia exceeding the liver's capacity to process it.
Q: Which breed is commonly affected by exocrine pancreatic insufficiency? | German Shepherd Dog.
M1#veterinary-u05-11-q1@1: Which parasite causes fascioliasis in sheep and cattle? | Fasciola hepatica | Dirofilaria immitis | Toxocara canis | Giardia | Applying the standard result: Liver fluke.
M2#veterinary-u05-11-q2@2: Which sign suggests hepatic encephalopathy? | Head pressing after meals | Hair loss on the tail | Limping on one leg | Increased appetite only | Applying the standard result: Toxins affect the brain.
M2#veterinary-u05-11-q3@3: Feline diabetes mellitus most resembles which human type? | Type 2, linked to insulin resistance and obesity | Type 1 only, from autoimmune loss of beta cells | Gestational diabetes, linked to pregnancy | It has no equivalent type in human medicine | Applying the standard result: Cats are like type 2.
M3#veterinary-u05-11-q4@3: A dog develops vomiting and abdominal pain after eating a large amount of fatty food. What should be considered? | Acute pancreatitis | Hepatic lipidosis | Fascioliasis | EPI | Applying the standard result: Fat is a trigger.
SA2#veterinary-u05-11-q5@2,3: Explain how a congenital portosystemic shunt causes clinical signs. | A portosystemic shunt is an abnormal vessel that carries portal blood from the intestines around the liver into the systemic circulation. Toxins such as ammonia, normally removed by the liver, reach the brain, causing hepatic encephalopathy with behavioural changes, head pressing and seizures, often after meals. The liver also receives less blood and may be small, so affected animals grow poorly, and urate stones may form. | Abnormal vessel ; Toxin bypass ; Encephalopathy ; Other effects

## Pathology of the urinary system
LV: Clinical · Application
S: Kidney and lower urinary tract disease are common, especially in cats. This lesson explains chronic kidney disease, acute kidney injury, urolithiasis and feline lower urinary tract disease.
O: Describe the pathology and staging of chronic kidney disease
O: Explain causes of acute kidney injury
O: Describe urolithiasis and feline lower urinary tract disease
H: Kidney disease
P: **Chronic kidney disease (CKD)** is common in older cats and dogs. Nephrons are progressively lost and replaced by **fibrosis**, so kidneys become small and irregular. The **International Renal Interest Society (IRIS)** stages CKD from 1 to 4 using blood **creatinine** or **SDMA**, with substages for proteinuria and blood pressure. **Acute kidney injury (AKI)** is sudden loss of function, caused for example by **ethylene glycol** (antifreeze), **lily** ingestion in cats, NSAIDs, leptospirosis or reduced blood flow.
D: vet-ckd-aki
H: Urolithiasis
- **Uroliths** (stones) form from minerals in urine.
- **Struvite** (magnesium ammonium phosphate) stones are common in dogs with urinary infection and in cats.
- **Calcium oxalate** stones are common in older cats and certain dog breeds.
- **Urate** stones occur in Dalmatians and dogs with portosystemic shunts.
- Stones can cause cystitis, haematuria and obstruction.
D: vet-urolith-types
H: Feline lower urinary tract disease
- **FLUTD** describes signs such as straining, frequent urination, blood in urine and urinating outside the litter tray.
- The most common cause is **feline idiopathic cystitis**, linked to stress.
- **Urethral obstruction**, mainly in male cats, is an **emergency**: it causes hyperkalaemia and can be fatal within days.
- Owners should seek immediate veterinary help if a cat strains without passing urine.
D: vet-blocked-cat
X: A blocked cat.
> A young male cat repeatedly strains in the litter tray but passes no urine.
> His bladder is large and painful.
> Blood tests show high potassium, which can cause dangerous heart rhythms.
> This is an emergency requiring immediate veterinary treatment to relieve the obstruction.
K: CKD causes progressive nephron loss and fibrosis, staged by IRIS using creatinine or SDMA; AKI follows toxins such as ethylene glycol and lilies, infections or poor perfusion; uroliths include struvite, calcium oxalate and urate, and FLUTD is often idiopathic cystitis, with urethral obstruction in male cats an emergency.
!: Mistaking a straining male cat for constipation and waiting. Urinary obstruction can be fatal within days.
EV: established | Urethral obstruction in male cats causes life-threatening hyperkalaemia and requires emergency treatment.
T: CKD | Chronic kidney disease, a progressive loss of kidney function
T: Urolith | A mineral stone in the urinary tract
T: FLUTD | Feline lower urinary tract disease
SUM: CKD staged by IRIS.
SUM: Antifreeze and lilies cause AKI.
SUM: Blocked cats are emergencies.
SRC: International Renal Interest Society, IRIS staging of CKD | guidance | 2023 | https://www.iris-kidney.com
SRC: Lulich J. P. et al., "ACVIM small animal consensus recommendations on the treatment and prevention of uroliths in dogs and cats", Journal of Veterinary Internal Medicine 30(5), 1564–1574 | guidance | 2016 | https://doi.org/10.1111/jvim.14559
Q: Which organisation stages chronic kidney disease in dogs and cats? | The International Renal Interest Society (IRIS).
Q: Which plant can cause acute kidney injury in cats? | Lilies.
M1#veterinary-u05-12-q1@1: Which type of urolith is associated with Dalmatians? | Urate | Struvite | Calcium oxalate | Cystine only in cats | Dalmatians have altered urate metabolism.
M2#veterinary-u05-12-q2@2: What is the most common cause of FLUTD? | Feline idiopathic cystitis | Kidney cancer | Lily poisoning | Portosystemic shunts | Applying the standard result: Idiopathic cystitis dominates.
M2#veterinary-u05-12-q3@3: Which blood markers are used for IRIS staging? | Creatinine and SDMA | Glucose and insulin | Haemoglobin and platelets | Bilirubin and ALT | Applying the standard result: IRIS uses kidney markers.
M3#veterinary-u05-12-q4@3: A male cat strains repeatedly but passes no urine. What should the owner do? | Seek immediate veterinary help | Give a laxative and wait | Change the litter and monitor for a week | Reduce water intake | Applying the standard result: Obstruction is an emergency.
SA2#veterinary-u05-12-q5@2,3: Explain why urethral obstruction in male cats is an emergency. | Male cats have a narrow urethra that can be blocked by plugs, stones or spasm, often associated with idiopathic cystitis. Urine cannot leave the bladder, so the bladder distends and kidney function is impaired, leading to rising potassium and other waste products in the blood. Hyperkalaemia can cause dangerous heart rhythms and death within days, so immediate veterinary treatment to relieve the obstruction is essential. | Cause of blockage ; Urine retention ; Hyperkalaemia ; Urgency

## Pathology of the skin
LV: Clinical · Application
S: Skin disease is one of the most common reasons animals are taken to a veterinary surgeon. This lesson explains allergic, parasitic, infectious and other skin diseases.
O: Describe allergic skin diseases in dogs and cats
O: Describe parasitic and infectious skin diseases
O: Explain notifiable and zoonotic skin diseases
H: Allergic skin disease
P: **Atopic dermatitis** is a common, genetically predisposed inflammatory skin disease associated with allergies to environmental allergens such as house dust mites and pollens. It causes **pruritus** (itch), redness and secondary infections, often on the paws, face, ears and belly. **Flea allergy dermatitis** is a hypersensitivity to flea saliva, typically causing itching over the lower back and tail base. **Cutaneous adverse food reactions** can also cause itchy skin and are diagnosed with an elimination diet.
D: vet-itch-causes
H: Parasitic and infectious disease
- **Sarcoptic mange** (*Sarcoptes scabiei*): intensely itchy and **zoonotic**.
- **Demodicosis** (*Demodex*): often in young dogs, linked to immune status.
- **Dermatophytosis** (ringworm), usually *Microsporum canis*: **zoonotic**, causing circular hair loss.
- **Pyoderma**: bacterial skin infection, often *Staphylococcus pseudintermedius*, usually secondary to another disease.
- **Sheep scab** (*Psoroptes ovis*) causes severe itch and wool loss in sheep.
D: vet-zoonotic-skin
H: Other skin pathology
- **Pemphigus foliaceus**: an autoimmune disease causing crusting.
- **Mast cell tumours** and other skin tumours.
- **Photosensitisation** in grazing animals after eating plants such as St John's wort, or with liver disease.
- Notifiable diseases include **foot-and-mouth disease** and **sheep pox**: suspicion must be reported to the Animal and Plant Health Agency (APHA).
X: An itchy dog.
> A 2-year-old West Highland White Terrier licks its paws and scratches its face and ears.
> Flea control and skin scrapings rule out fleas and mites.
> A strict elimination diet does not help.
> The diagnosis is atopic dermatitis, managed long term with the veterinary surgeon.
K: Allergic skin diseases include atopic dermatitis, flea allergy dermatitis and food reactions; parasitic and infectious diseases include sarcoptic mange, demodicosis, ringworm, pyoderma and sheep scab, some zoonotic; and other conditions include autoimmune disease, tumours and photosensitisation, with suspected notifiable diseases reported to APHA.
!: Assuming an itchy pet has fleas only. Itch has many causes, and systematic investigation is needed.
EV: established | Atopic dermatitis is one of the most common chronic skin diseases of dogs.
T: Pruritus | Itching
T: Atopic dermatitis | A genetically predisposed allergic inflammatory skin disease
T: Zoonosis | A disease that can pass from animals to humans
SUM: Itch has many causes.
SUM: Mites and ringworm can spread to people.
SUM: Report notifiable disease to APHA.
SRC: Hensel P. et al., "Canine atopic dermatitis: detailed guidelines for diagnosis and allergen identification", BMC Veterinary Research 11, 196 | guidance | 2015 | https://doi.org/10.1186/s12917-015-0515-5
SRC: Animal and Plant Health Agency, Notifiable diseases in animals | guidance | 2024 | https://www.gov.uk/government/collections/notifiable-diseases-in-animals
SRC: Moriello K. A. et al., "Diagnosis and treatment of dermatophytosis in dogs and cats: clinical consensus guidelines of the World Association for Veterinary Dermatology", Veterinary Dermatology 28(3), 266–e68 | guidance | 2017
Q: What is pruritus? | Itching.
Q: Which agency must be told about suspected notifiable diseases in the UK? | The Animal and Plant Health Agency (APHA).
M1#veterinary-u05-13-q1@1: Which skin disease is zoonotic? | Ringworm | Atopic dermatitis | Flea allergy dermatitis | Pemphigus foliaceus | Applying the standard result: Ringworm spreads to people.
M2#veterinary-u05-13-q2@2: Where does flea allergy dermatitis typically cause itching? | Lower back and tail base | The nose and muzzle | The paws and between toes | Around the eyes and ears | Applying the standard result: Fleas gather there.
M2#veterinary-u05-13-q3@3: How is a cutaneous adverse food reaction diagnosed? | With a strict elimination diet | With a blood glucose test | With an X-ray | With a urine test | Applying the standard result: Elimination trials are key.
M3#veterinary-u05-13-q4@3: A farmer sees blisters on cattle's mouths and feet, with lameness. What must happen? | Report suspected foot-and-mouth disease to APHA | Treat the cattle with home remedies and wait | Sell the cattle quickly before the signs spread | Wait a month to see whether the blisters heal | Applying the standard result: It is notifiable.
SA2#veterinary-u05-13-q5@2,3: Explain how a veterinary surgeon might investigate an itchy dog. | Itch has many causes, so investigation is systematic. First, rule out parasites with effective flea control and skin scrapings for mites, and look for secondary infections using cytology. Then perform a strict elimination diet trial to identify food reactions. If these are excluded and the pattern fits, a diagnosis of atopic dermatitis may be made, possibly with allergy testing to guide treatment. | Parasites ; Infection ; Diet trial ; Atopic dermatitis

## Pathology of the nervous system
LV: Clinical · Application
S: Diseases of the brain, spinal cord and nerves cause a wide range of signs. This lesson explains intervertebral disc disease, epilepsy, infectious and metabolic neurological diseases and notifiable conditions.
O: Describe intervertebral disc disease in dogs
O: Describe causes of seizures in animals
O: Describe important infectious and notifiable neurological diseases
H: Spinal disease
P: **Intervertebral disc disease (IVDD)** is common in dogs. In **chondrodystrophic** breeds, such as Dachshunds and French Bulldogs, the nucleus pulposus degenerates early and can **extrude** suddenly (**Hansen type I**), compressing the spinal cord and causing pain, weakness or paralysis. In older large-breed dogs, gradual **protrusion** (**Hansen type II**) causes slowly progressive signs. Loss of **deep pain perception** is a poor prognostic sign and an emergency.
D: vet-hansen
H: Seizures and metabolic disease
- **Idiopathic epilepsy** is the most common cause of recurrent seizures in dogs, typically starting between 6 months and 6 years of age.
- Other causes include brain tumours, inflammation, toxins and metabolic disorders such as hypoglycaemia or hepatic encephalopathy.
- The **International Veterinary Epilepsy Task Force (IVETF)** provides consensus guidance.
- A seizure lasting more than five minutes (**status epilepticus**) is an emergency.
- In ruminants, **polioencephalomalacia** (cerebrocortical necrosis) is linked to thiamine deficiency or sulphur, and **listeriosis** causes circling.
D: vet-seizure-causes
H: Infectious and notifiable disease
- **Rabies**: a fatal viral encephalitis, notifiable; the UK is free of classical rabies in terrestrial animals.
- **Bovine spongiform encephalopathy (BSE)**: a prion disease causing vacuolation of the brain, notifiable.
- **Scrapie** in sheep: a notifiable prion disease.
- **Tetanus** (*Clostridium tetani*): toxin causes muscle rigidity, especially in horses.
- **Canine distemper** can cause neurological signs in unvaccinated dogs.
D: vet-cns-infections
X: IVDD in a Dachshund.
> A 5-year-old Dachshund suddenly cries out and cannot walk on its hind legs.
> Examination shows hindlimb paralysis but intact deep pain perception.
> Imaging shows an extruded disc compressing the spinal cord at the thoracolumbar junction.
> Prompt referral for surgery offers the best chance of recovery.
K: IVDD causes acute extrusion in chondrodystrophic breeds and slow protrusion in older large dogs, with loss of deep pain an emergency; idiopathic epilepsy is the commonest cause of recurrent seizures, with status epilepticus an emergency; and infectious and prion diseases include rabies, BSE and scrapie, which are notifiable, as well as tetanus and distemper.
!: Resting a paralysed dog at home without veterinary assessment. Sudden paralysis needs urgent evaluation.
EV: established | Chondrodystrophic breeds are at greatly increased risk of acute intervertebral disc extrusion.
T: IVDD | Intervertebral disc disease
T: Status epilepticus | A prolonged seizure or repeated seizures without recovery
T: Prion | A misfolded protein that causes transmissible spongiform encephalopathies
SUM: Dachshunds: disc extrusion.
SUM: Epilepsy is common; long seizures are emergencies.
SUM: Rabies, BSE and scrapie are notifiable.
SRC: De Risio L. et al., "International Veterinary Epilepsy Task Force consensus proposal: diagnostic approach to epilepsy in dogs", BMC Veterinary Research 11, 148 | guidance | 2015 | https://doi.org/10.1186/s12917-015-0462-1
SRC: Zachary J. F. (ed.), Pathologic Basis of Veterinary Disease, 7th edition, Elsevier, chapter 14 | secondary | 2022
SRC: Animal and Plant Health Agency, Notifiable diseases in animals | guidance | 2024 | https://www.gov.uk/government/collections/notifiable-diseases-in-animals
Q: What is the most common cause of recurrent seizures in dogs? | Idiopathic epilepsy.
Q: What causes BSE? | A prion, a misfolded protein.
M1#veterinary-u05-14-q1@1: Which breed is at high risk of disc extrusion? | Dachshund | Greyhound | Whippet | Border Collie | Applying the standard result: Chondrodystrophic breeds.
M2#veterinary-u05-14-q2@2: Which sign carries a poor prognosis in IVDD? | Loss of deep pain perception | Mild back pain on palpation | Slight wobbliness when walking | Reduced appetite for a day | Applying the standard result: Deep pain loss is serious.
M2#veterinary-u05-14-q3@3: How long must a seizure last to be considered status epilepticus? | More than five minutes | More than ten seconds | More than one minute | Exactly one hour | Applying the standard result: Long seizures are emergencies.
M3#veterinary-u05-14-q4@3: A cow shows behavioural changes and incoordination, and BSE is suspected. What must happen? | Report to APHA as a notifiable disease | Sell the cow before the signs worsen | Treat the cow and keep the case quiet | Wait to see whether the cow improves | Applying the standard result: BSE is notifiable.
SA2#veterinary-u05-14-q5@2,3: Compare Hansen type I and type II intervertebral disc disease. | Hansen type I occurs mainly in chondrodystrophic breeds such as Dachshunds: the nucleus pulposus degenerates early and calcifies, then extrudes suddenly into the spinal canal, causing acute pain and often paralysis. Hansen type II occurs in older, often large-breed dogs: the annulus gradually bulges, causing slowly progressive compression and signs. Acute paralysis, particularly with loss of deep pain, requires urgent veterinary assessment. | Type I ; Type II ; Breeds and ages ; Urgency

## The post-mortem examination
LV: Clinical · Application
S: The post-mortem examination, or necropsy, helps establish the cause of death and supports disease surveillance. This lesson explains its purposes, method, safety and legal aspects.
O: Explain the purposes of a post-mortem examination
O: Describe a systematic approach to necropsy
O: Explain health and safety and legal considerations
H: Purposes
P: A **post-mortem examination** (**necropsy** or **autopsy**) examines a dead animal to determine the **cause of death** and identify disease. It is used to explain unexpected deaths, investigate herd or flock problems, support **disease surveillance** (such as APHA's network of veterinary investigation centres), provide evidence in **legal** or insurance cases, and support **teaching** and **research**. Findings are combined with the clinical history.
H: Systematic method
- Record the **history** and identification.
- **External examination**: body condition, wounds, discharges and parasites.
- Open the body and examine organs **in situ** before removal.
- Examine each body system systematically.
- Collect **samples**: tissues in **10% neutral buffered formalin** for histopathology, and fresh tissues for microbiology and toxicology.
- Record **gross lesions** by location, size, colour, shape and consistency.
- Distinguish true lesions from **post-mortem changes**, such as autolysis, **livor mortis** (hypostasis) and **rigor mortis**.
D: vet-pm-method
H: Safety and law
- Consider **zoonoses**, such as rabies, anthrax and bovine TB, before starting.
- Do **not** open carcasses of cattle that died suddenly where **anthrax** is suspected; report it to APHA, as it is notifiable.
- Use **personal protective equipment** and follow COSHH and laboratory safety rules.
- Suspected notifiable diseases must be reported to APHA.
- Animal by-products regulations govern carcass disposal.
D: vet-anthrax-check
X: Sudden death in a cow.
> A cow is found dead with blood oozing from the nostrils and anus.
> The veterinary surgeon suspects anthrax and does not open the carcass.
> APHA is notified, and a blood smear is taken to check for anthrax bacilli.
> Opening the carcass would release spores, which can survive in soil for decades.
K: Post-mortem examinations establish causes of death and support surveillance, legal cases, teaching and research; a systematic approach records history, external and internal findings and samples in formalin and fresh, distinguishing lesions from post-mortem changes, while safety and law require care with zoonoses and reporting notifiable diseases such as anthrax to APHA.
!: Opening a carcass of a cow that died suddenly without considering anthrax. Suspected anthrax must be reported and the carcass not opened.
EV: established | Anthrax spores can survive in soil for decades, so suspect carcasses must not be opened.
T: Necropsy | A post-mortem examination of an animal
T: Autolysis | Breakdown of tissue after death by the body's own enzymes
T: Livor mortis | Settling of blood in lower parts of the body after death
SUM: Find the cause of death.
SUM: Be systematic and sample well.
SUM: Think zoonoses and anthrax.
SRC: King J. M. et al., The Necropsy Book, 8th edition, Charles Louis Davis DVM Foundation | secondary | 2014
SRC: Animal and Plant Health Agency, Anthrax: how to spot and report the disease | guidance | 2024 | https://www.gov.uk/guidance/anthrax
Q: What is autolysis? | Breakdown of tissue after death by the body's own enzymes.
Q: Why should a suspected anthrax carcass not be opened? | Opening it releases spores that can survive in soil for decades.
M1#veterinary-u05-15-q1@1: What is another word for an animal post-mortem examination? | Necropsy | Biopsy | Endoscopy | Radiography | Applying the standard result: Necropsy examines the dead.
M2#veterinary-u05-15-q2@2: Which fixative is used for histopathology samples? | 10% neutral buffered formalin | Tap water at room temperature | Normal saline on its own | 1% ethanol in distilled water | Applying the standard result: Formalin preserves tissue.
M2#veterinary-u05-15-q3@3: Which finding is a post-mortem change rather than a lesion? | Livor mortis | Fibrinous pericarditis | An abscess | A tumour | Applying the standard result: Blood settles after death.
M3#veterinary-u05-15-q4@3: A cow dies suddenly with blood from her nostrils. What should the veterinary surgeon do? | Suspect anthrax, not open the carcass and notify APHA | Perform a full necropsy on the farm immediately | Bury the carcass on the farm without any testing | Send the carcass to the knacker's yard for disposal | Applying the standard result: Anthrax is notifiable.
SA2#veterinary-u05-15-q5@2,3: Describe how to carry out a systematic post-mortem examination safely. | Start with the history and consider zoonoses and notifiable diseases such as anthrax before opening the carcass. Wear appropriate PPE. Perform an external examination, then open the body and examine organs in situ before removing them, examining each system systematically. Record lesions by location, size, colour, shape and consistency, distinguish them from post-mortem changes, collect samples in formalin and fresh for further tests, and report notifiable diseases to APHA. | History and safety ; External and internal ; Recording lesions ; Sampling and reporting

## Cytology and histopathology
LV: Clinical · Application
S: Examining cells and tissues under the microscope is central to diagnosis. This lesson explains fine-needle aspiration, cytology, biopsy and histopathology, and how to interpret results.
O: Describe how cytology samples are collected and interpreted
O: Describe biopsy techniques and histopathology
O: Compare the strengths and limitations of cytology and histopathology
H: Cytology
P: **Cytology** examines individual cells. Samples are taken by **fine-needle aspiration (FNA)** of lumps or lymph nodes, **impression smears** from surfaces, or from fluids such as effusions. Cells are spread on slides, stained, for example with Diff-Quik or Romanowsky stains, and examined. Cytology can distinguish **inflammation** (many neutrophils or macrophages), **hyperplasia** and **neoplasia**, and identify organisms such as bacteria or fungi. It is quick, cheap and minimally invasive.
D: vet-cyto-histo
H: Histopathology
- **Biopsy** removes tissue for **histopathology**: incisional, excisional, punch or core (Tru-Cut) biopsies.
- Tissue is fixed in formalin, processed, sectioned and stained, usually with **haematoxylin and eosin (H&E)**.
- Histopathology shows **tissue architecture**, invasion and margins.
- It allows **tumour grading** and assessment of whether surgical **margins** are clear.
- **Immunohistochemistry** uses antibodies to identify cell types, such as lymphocytes in lymphoma.
D: vet-biopsy-types
H: Choosing and interpreting
- Cytology is a good first step for lumps but may be non-diagnostic, for example if cells do not exfoliate well (many sarcomas).
- Histopathology is more definitive but more invasive and slower.
- Always submit a good **clinical history** to the pathologist.
- Results must be interpreted alongside clinical findings.
X: A lump investigation.
> A dog has a soft lump on its chest.
> FNA shows sheets of fat cells, consistent with a lipoma.
> Another dog has a firm lump; FNA shows round cells with purple granules: a mast cell tumour.
> The mast cell tumour is removed and sent for histopathology to determine grade and margins.
K: Cytology examines individual cells from FNAs, impressions or fluids, is quick and minimally invasive, and can identify inflammation, neoplasia and organisms; histopathology of biopsies shows tissue architecture, allows grading and margin assessment and uses stains such as H&E and immunohistochemistry, with results interpreted alongside the clinical history.
!: Assuming a non-diagnostic cytology result means the lump is harmless. Further sampling or biopsy may be needed.
EV: established | Fine-needle aspiration cytology is a valuable first-line test for cutaneous and subcutaneous masses.
T: Fine-needle aspiration | Collecting cells with a fine needle for cytology
T: Histopathology | Microscopic examination of tissue sections
T: Immunohistochemistry | Using antibodies to identify specific proteins in tissue
SUM: Cytology: quick cell look.
SUM: Histopathology: architecture and margins.
SUM: Give a good history.
SRC: Raskin R. E. and Meyer D. J. (eds), Canine and Feline Cytopathology: A Color Atlas and Interpretation Guide, 3rd edition, Elsevier | secondary | 2016
SRC: Zachary J. F. (ed.), Pathologic Basis of Veterinary Disease, 7th edition, Elsevier | secondary | 2022
Q: What is fine-needle aspiration? | Collecting cells with a fine needle for cytology.
Q: Which stain is routinely used in histopathology? | Haematoxylin and eosin (H&E).
M1#veterinary-u05-16-q1@1: What does cytology examine? | Individual cells | Whole organs | Bone density | Blood pressure | Applying the standard result: Cytology looks at cells.
M2#veterinary-u05-16-q2@2: What can histopathology show that cytology usually cannot? | Tissue architecture and surgical margins | The appearance of individual cells | Bacteria present in a smear | The colour and size of the lump | Applying the standard result: Architecture needs tissue.
M2#veterinary-u05-16-q3@3: Why are some sarcomas hard to diagnose by cytology? | Their cells may not exfoliate well | They contain no cells to sample | They always look like fat on a slide | Their cells dissolve in the stain | Applying the standard result: Poor exfoliation limits yield.
M3#veterinary-u05-16-q4@3: FNA of a lump is non-diagnostic. What is the best next step? | Repeat sampling or take a biopsy | Assume the lump is benign | Ignore the lump and recheck in a year | Euthanase the animal immediately | Applying the standard result: Further tests are needed.
SA2#veterinary-u05-16-q5@2,3: Compare cytology and histopathology as diagnostic tools. | Cytology examines individual cells from fine-needle aspirates, impressions or fluids; it is quick, cheap and minimally invasive and can identify inflammation, neoplasia and organisms, making it a good first step. However, it can be non-diagnostic and cannot show tissue architecture. Histopathology examines fixed tissue sections from biopsies, showing architecture and invasion and allowing grading and margin assessment, but it is more invasive and slower. | Cytology method ; Cytology strengths and limits ; Histopathology ; When to use each

## Clinical pathology: haematology
LV: Clinical · Application
S: The complete blood count provides essential information about health and disease. This lesson explains how to interpret red and white blood cell results and platelets in animals.
O: Interpret red blood cell parameters, including anaemia
O: Interpret white blood cell changes
O: Describe platelet disorders and species differences
H: Red blood cells
P: The **complete blood count (CBC)** measures red cells, white cells and platelets. **Packed cell volume (PCV)** or **haematocrit** is the percentage of blood occupied by red cells. **Anaemia** is a low PCV or haemoglobin. It is **regenerative** if the bone marrow responds with increased **reticulocytes** (immature red cells), as in blood loss or **haemolysis**, or **non-regenerative** if the marrow does not respond, as in **chronic kidney disease** (low erythropoietin) or marrow disease. **Immune-mediated haemolytic anaemia (IMHA)** is an important cause in dogs.
D: vet-anaemia-tree
H: White blood cells
- **Neutrophilia**: inflammation, infection or **stress** (from cortisol).
- A **stress leukogram**: neutrophilia, lymphopenia, eosinopenia and sometimes monocytosis.
- A **left shift**: increased immature (band) neutrophils, indicating strong demand, often in severe inflammation.
- **Eosinophilia**: parasites or allergy.
- **Lymphocytosis**: in cats, excitement; persistent lymphocytosis may indicate leukaemia.
- **Cattle** normally have more lymphocytes than neutrophils, unlike dogs.
D: vet-leukogram
H: Platelets and species differences
- **Thrombocytopenia** (low platelets) may cause petechiae and bleeding; causes include immune-mediated destruction and consumption.
- Cat platelets often **clump**, giving falsely low counts, so check a blood smear.
- **Reference intervals** differ between species and laboratories.
- Greyhounds have higher PCVs than other dog breeds.
- Reticulocyte responses in horses are not seen in peripheral blood, unlike dogs and cats.
D: vet-cbc-pitfalls
X: Interpreting a CBC.
> A dog has a PCV of 18% (reference about 37–55%) with many reticulocytes.
> The anaemia is regenerative.
> Spherocytes and agglutination on the smear suggest immune-mediated haemolytic anaemia.
> The dog needs urgent veterinary treatment.
K: The CBC assesses red cells, white cells and platelets; anaemia is regenerative with raised reticulocytes in blood loss or haemolysis, or non-regenerative in CKD and marrow disease; white cell patterns such as the stress leukogram and left shift indicate stress or inflammation; and species differences, such as feline platelet clumping and the equine lack of peripheral reticulocytes, affect interpretation.
!: Using human or dog reference intervals for all species. Reference intervals differ between species and laboratories.
EV: established | Reticulocyte counts distinguish regenerative from non-regenerative anaemia in dogs and cats.
T: Packed cell volume | The percentage of blood made up of red cells
T: Reticulocyte | An immature red blood cell
T: Left shift | An increase in immature neutrophils in the blood
SUM: Regenerative or not?
SUM: Stress leukogram, left shift.
SUM: Species differ.
SRC: Harvey J. W., Veterinary Hematology: A Diagnostic Guide and Color Atlas, Elsevier | secondary | 2012
SRC: Garden O. A. et al., "ACVIM consensus statement on the diagnosis of immune-mediated hemolytic anemia in dogs and cats", Journal of Veterinary Internal Medicine 33(2), 313–334 | guidance | 2019 | https://doi.org/10.1111/jvim.15441
Q: What is a reticulocyte? | An immature red blood cell.
Q: What is a stress leukogram? | Neutrophilia, lymphopenia and eosinopenia caused by cortisol.
M1#veterinary-u05-17-q1@1: What does PCV measure? | The percentage of blood made up of red cells | The number of platelets per litre of blood | The concentration of glucose in the blood | The proportion of each white cell type | Applying the standard result: PCV is red cell volume.
M2#veterinary-u05-17-q2@2: Anaemia with many reticulocytes is described as what? | Regenerative | Non-regenerative | Normal | Iron overload | Applying the standard result: The marrow is responding.
M2#veterinary-u05-17-q3@3: Why might a cat's platelet count be falsely low? | Feline platelets often clump | Cats have no platelets | Cats always have IMHA | The sample is too warm | Applying the standard result: Clumps are not counted.
M3#veterinary-u05-17-q4@3: A cat with chronic kidney disease has a mild anaemia with no reticulocytes. What is the likely cause? | Low erythropoietin from the kidneys | Acute blood loss from the gut | Immune-mediated haemolysis | A stress leukogram from illness | Applying the standard result: CKD causes non-regenerative anaemia.
SA2#veterinary-u05-17-q5@2,3: Explain how to classify anaemia using a complete blood count. | Anaemia is a low PCV or haemoglobin. The reticulocyte count shows whether the bone marrow is responding: if reticulocytes are increased, the anaemia is regenerative, suggesting blood loss or haemolysis, such as IMHA; if not, it is non-regenerative, suggesting reduced production, for example from low erythropoietin in CKD, chronic disease or marrow failure. Species differences, such as horses not releasing reticulocytes, must be considered. | PCV ; Reticulocytes ; Regenerative causes ; Non-regenerative causes

## Clinical pathology: biochemistry
LV: Clinical · Evaluation
S: Serum biochemistry helps assess organ function and metabolic disease. This lesson explains how to interpret liver, kidney, glucose, electrolyte and protein results.
O: Interpret markers of kidney and liver function
O: Interpret glucose, electrolyte and protein abnormalities
O: Evaluate factors that affect biochemistry results
H: Kidney and liver
P: **Urea** and **creatinine** rise when glomerular filtration falls (**azotaemia**). Azotaemia can be **prerenal** (dehydration), **renal** (kidney disease) or **postrenal** (urinary obstruction); **urine specific gravity** helps distinguish them. **SDMA** detects reduced kidney function earlier than creatinine. For the liver, **ALT** (in dogs and cats) indicates hepatocellular damage, while **ALP** and **GGT** suggest **cholestasis**; in dogs, ALP also rises with **corticosteroids**. **Bilirubin** and **bile acids** assess liver function.
D: vet-liver-kidney-markers
H: Glucose, electrolytes and proteins
- **Hyperglycaemia**: diabetes mellitus or, in cats, **stress**; **fructosamine** reflects average glucose over 2 to 3 weeks.
- **Hypoglycaemia**: insulin overdose, insulinoma, sepsis or young toy breeds.
- **Hyperkalaemia**: urethral obstruction, hypoadrenocorticism (Addison's disease) or AKI.
- **Hypokalaemia**: in cats with CKD or with vomiting.
- **Hypoalbuminaemia**: protein-losing enteropathy or nephropathy, or liver failure.
- **Hypocalcaemia**: in dairy cows around calving (**milk fever**).
D: vet-electrolyte-causes
H: Pre-analytical factors
- **Haemolysis**, **lipaemia** and **delayed separation** can alter results.
- Fasting status affects glucose and lipids.
- Results should be compared with species-specific reference intervals.
- Single results should be interpreted with history, examination and trends.
D: vet-preanalytical
X: Azotaemia in a dog.
> A dog has raised urea and creatinine.
> Urine specific gravity is 1.045, showing well-concentrated urine.
> The kidneys can concentrate urine, so the azotaemia is likely prerenal, such as from dehydration.
> If the urine had been dilute, kidney disease would be more likely.
K: Urea and creatinine indicate azotaemia, classified as prerenal, renal or postrenal using urine specific gravity, with SDMA as an earlier marker; ALT indicates hepatocellular damage and ALP and GGT cholestasis; glucose, potassium, albumin and calcium changes point to specific diseases, and pre-analytical factors and species differences affect interpretation.
!: Diagnosing kidney disease from raised creatinine alone. Urine specific gravity and clinical context are needed.
EV: established | Urine specific gravity helps distinguish prerenal from renal azotaemia.
T: Azotaemia | Raised urea and creatinine in the blood
T: ALT | Alanine aminotransferase, a marker of hepatocellular damage
T: Fructosamine | A marker of average blood glucose over two to three weeks
SUM: Azotaemia: pre, renal, post.
SUM: ALT damage; ALP cholestasis.
SUM: Beware sample artefacts.
SRC: Stockham S. L. and Scott M. A., Fundamentals of Veterinary Clinical Pathology, 2nd edition, Blackwell | secondary | 2008
SRC: International Renal Interest Society, IRIS staging of CKD | guidance | 2023 | https://www.iris-kidney.com
Q: What is azotaemia? | Raised urea and creatinine in the blood.
Q: What does fructosamine reflect? | Average blood glucose over about two to three weeks.
M1#veterinary-u05-18-q1@1: Which enzyme indicates hepatocellular damage in dogs? | ALT | Amylase | Creatine kinase only | Lipase | Applying the standard result: ALT leaks from hepatocytes.
M2#veterinary-u05-18-q2@2: A dog has azotaemia with concentrated urine (USG 1.045). What is most likely? | Prerenal azotaemia | Renal azotaemia | Postrenal obstruction | Normal kidneys with no azotaemia | Applying the standard result: Concentrating ability is intact.
M2#veterinary-u05-18-q3@3: Which condition causes hypocalcaemia in dairy cows around calving? | Milk fever | Johne's disease | Bloat | Mastitis | Applying the standard result: Calcium demand rises at calving.
M3#veterinary-u05-18-q4@3: A stressed cat has a high glucose but a normal fructosamine. What is likely? | Stress hyperglycaemia | Diabetes mellitus | Insulinoma | Hypoglycaemia | Applying the standard result: Fructosamine shows longer-term glucose.
SA3#veterinary-u05-18-q5@3: Evaluate how a veterinary surgeon should interpret raised urea and creatinine. | Raised urea and creatinine indicate azotaemia, but the cause must be determined. Urine specific gravity is essential: concentrated urine suggests prerenal causes such as dehydration, poorly concentrated urine suggests renal disease, and signs of obstruction suggest postrenal causes. SDMA, history, examination, imaging and trends over time refine the diagnosis, and pre-analytical factors and species reference intervals must be considered before concluding kidney disease. | Azotaemia ; Urine specific gravity ; Other evidence ; Pitfalls
`;
