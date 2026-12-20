// School 2: Human Anatomy and Physiology. UK, as at 2026. Written to standard 2
// (docs/CURRICULUM_CONTENT_STANDARD.md). Normal values are typical adult reference ranges for teaching;
// laboratories set their own ranges, and children, pregnancy and older age differ. Sources are listed
// with the edition known when written and are pending verification (docs/qa/nursing-sources.md).
export default `
## Anatomical terminology
S: Anatomical terminology is the shared, precise language health professionals use to describe where structures are and how they relate to each other. Using it correctly makes assessments, handovers and records unambiguous.
O: Describe the anatomical position and use directional terms correctly
O: Name the body planes, cavities and abdominal regions and quadrants
O: Use anatomical terms accurately in a nursing record or handover
H: The anatomical position
P: Every directional term assumes the **anatomical position**: standing upright, facing forward, arms at the sides with palms facing forward, feet together. "Left" and "right" always mean the patient's left and right, not yours, whichever way the person is lying.
H: Directional terms
- **Superior** (towards the head) and **inferior** (towards the feet).
- **Anterior** or ventral (front) and **posterior** or dorsal (back).
- **Medial** (towards the midline) and **lateral** (away from it).
- **Proximal** (closer to where a limb attaches to the trunk) and **distal** (further away): a wound on the forearm is distal to the elbow.
- **Superficial** (towards the surface) and **deep**.
D: nurs-direction-pairs
H: Planes and sections
- **Sagittal**: divides the body into left and right parts (the **midsagittal** plane into equal halves).
- **Coronal** (frontal): divides it into anterior and posterior parts.
- **Transverse** (horizontal): divides it into superior and inferior parts; the plane of most CT images.
D: nurs-body-planes
H: Cavities, regions and quadrants
- **Dorsal cavity**: cranial cavity (brain) and vertebral canal (spinal cord).
- **Ventral cavity**: thoracic cavity (lungs, heart in the mediastinum), separated by the diaphragm from the abdominopelvic cavity.
- The abdomen is described in **four quadrants** (right upper, left upper, right lower, left lower) or **nine regions** (for example, epigastric, umbilical, right iliac fossa).
- Position terms: **supine** (lying on the back), **prone** (lying face down), **lateral** (on the side).
H: Using terms in practice
P: Precise terms make records safe. "Pressure damage over the sacrum" or "pain in the right iliac fossa" tells the next nurse exactly where to look; "sore bottom" or "pain on the side" doesn't. Always confirm the side with the person and the records before any procedure, because wrong-site errors are a recognised never event in surgery.
K: Describe locations from the anatomical position and the patient's own left and right, using standard directional terms, planes and regions.
!: Describing "left" as the left side of your view when facing the patient. Anatomical left is always the patient's left.
T: Anatomical position | Upright, facing forward, arms at the sides with palms forward; the reference position for all directional terms
T: Proximal and distal | Nearer to and further from the point where a limb attaches to the trunk
T: Sagittal plane | A vertical plane dividing the body into left and right parts
SUM: All directional terms assume the anatomical position and the patient's own left and right.
SUM: Planes (sagittal, coronal, transverse), cavities and abdominal regions give precise locations.
SUM: Precise terms make documentation and handover safe.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Peate I, Evans S (eds), Fundamentals of Anatomy and Physiology for Nursing and Healthcare Students, 3rd edition, Wiley | secondary | 2020
Q: What is the anatomical position? | Standing upright, facing forward, arms at the sides with palms facing forward, feet together.
Q: What does "distal" mean? | Further from the point where a limb attaches to the trunk.
M1#nursing-u02-01-q1@1: The wrist is ___ to the elbow. | Distal | Proximal | Medial | Superior | Distal means further from the limb's attachment to the trunk; the wrist is further from the shoulder than the elbow.
M2#nursing-u02-01-q2@2: A patient has pain just below the right ribs, lateral to the midline. Which quadrant is this? | Right upper quadrant | Left upper quadrant | Right lower quadrant | Epigastric region | Below the right costal margin and lateral to the midline is the right upper quadrant, which contains the liver and gallbladder.
M2#nursing-u02-01-q3@3: A patient lying face down on a theatre table has a lesion on the side nearest you as you stand on their left. How should it be documented? | On the patient's left side | On the right, because it is on your right | On the side nearest the nurse | On the dorsal surface only | Left and right always refer to the patient's own sides, whatever their position or yours.
MATCH1#nursing-u02-01-q4@2: Match each plane to how it divides the body. | Sagittal = Left and right parts ; Coronal = Anterior and posterior parts ; Transverse = Superior and inferior parts | The three planes are at right angles to each other.

## Cells and tissues
S: Cells are the basic units of life, and tissues are groups of similar cells working together. Understanding them explains how the body grows, repairs itself and fails in disease.
O: Describe the main structures of a human cell and their functions
O: Explain how substances move across cell membranes
O: Describe the four basic tissue types and give examples
PRE: Anatomical terminology
H: Cell structure
- **Plasma membrane**: a phospholipid bilayer with proteins; controls what enters and leaves the cell.
- **Nucleus**: contains DNA; directs protein synthesis and cell division.
- **Cytoplasm**: the fluid (cytosol) and organelles inside the membrane.
- **Mitochondria**: produce ATP by aerobic respiration; the cell's energy supply.
- **Ribosomes and endoplasmic reticulum**: make proteins (rough ER) and lipids (smooth ER).
- **Golgi apparatus**: modifies, packages and exports proteins.
- **Lysosomes**: contain enzymes that break down waste and worn-out structures.
D: bio-animal-cell
H: Movement across membranes
- **Diffusion**: movement from higher to lower concentration, without energy (oxygen and carbon dioxide in the lungs).
- **Osmosis**: movement of water across a semi-permeable membrane towards the higher solute concentration.
- **Facilitated diffusion**: down a gradient, through carrier or channel proteins (glucose into most cells).
- **Active transport**: against a gradient, using ATP (the sodium-potassium pump keeps sodium high outside and potassium high inside cells).
D: nurs-membrane-transport
H: The four tissue types
- **Epithelial**: covers surfaces and lines cavities and glands (skin, gut lining, airways).
- **Connective**: supports and binds (bone, cartilage, tendons, adipose tissue, blood).
- **Muscle**: skeletal, cardiac and smooth.
- **Nervous**: neurones and supporting glial cells.
D: nurs-tissue-types
H: Growth, repair and why it matters
P: Cells divide by **mitosis** for growth and repair. Tissues differ in their ability to regenerate: epithelium and liver regenerate well, cardiac muscle and most neurones hardly at all, so a heart attack or stroke leaves permanent damage replaced by scar tissue. Understanding osmosis explains why intravenous fluids must be carefully chosen, and why cells swell or shrink when the fluid around them changes.
K: Cells keep their internal environment stable by controlling membrane transport; tissues share structure and function, and differ in how well they repair.
!: Thinking osmosis moves solutes. Osmosis is the movement of water, towards the side with more dissolved particles.
T: Osmosis | Movement of water across a semi-permeable membrane from a lower to a higher solute concentration
T: Active transport | Movement of a substance against its concentration gradient, using energy from ATP
T: Mitochondrion | The organelle that produces most of the cell's ATP by aerobic respiration
SUM: The cell membrane controls transport by diffusion, osmosis, facilitated diffusion and active transport.
SUM: The four tissue types are epithelial, connective, muscle and nervous.
SUM: Some tissues regenerate well; heart muscle and neurones largely don't.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Tortora GJ, Derrickson B, Principles of Anatomy and Physiology, 16th edition, Wiley | secondary | 2021
Q: Which organelle produces most of the cell's ATP? | The mitochondrion.
Q: Name the four basic tissue types. | Epithelial, connective, muscle and nervous.
M1#nursing-u02-02-q1@1: What is the main function of ribosomes? | Making proteins | Producing ATP | Breaking down waste | Storing DNA | Ribosomes assemble proteins from amino acids, following instructions copied from DNA.
M2#nursing-u02-02-q2@2: Which process keeps potassium concentrated inside cells? | Active transport by the sodium-potassium pump | Simple diffusion | Osmosis | Facilitated diffusion down a gradient | Keeping potassium high inside cells means moving it against its gradient, which needs energy: the sodium-potassium pump uses ATP.
M3#nursing-u02-02-q3@2,3: Red blood cells are placed in a solution with a much lower solute concentration than their cytoplasm. What happens? | Water enters by osmosis and the cells swell and may burst | Water leaves by osmosis and the cells shrink and crenate | Solutes leave the cells by active transport until balanced | Nothing happens, because the membrane is impermeable to water | Water moves towards the higher solute concentration, which is inside the cells, so they swell and can lyse.
MATCH1#nursing-u02-02-q4@3: Match each tissue type to an example. | Epithelial = Lining of the gut ; Connective = Bone ; Muscle = Myocardium ; Nervous = Spinal cord | Each tissue type has a characteristic structure and role.

## Homeostasis
S: Homeostasis is the body's ability to keep its internal environment within narrow limits despite changes outside and inside. Much of nursing assessment is detecting when homeostasis is failing.
O: Explain negative feedback using a physiological example
O: Distinguish negative from positive feedback
O: Relate changes in observations to homeostatic responses and their failure
PRE: Cells and tissues
H: The idea of homeostasis
P: Cells only work within narrow ranges of temperature, pH, water, glucose, oxygen and electrolytes. Homeostasis keeps these **controlled variables** close to a **set point**. Illness often shows first as the body working hard to compensate, before the controlled variable itself changes.
H: Negative feedback
- A **receptor** detects a change; a **control centre** (often the hypothalamus or brainstem) compares it with the set point; an **effector** acts to reverse the change.
- Example: blood glucose rises after a meal; the pancreas releases insulin; cells take up glucose and the liver stores it as glycogen; glucose falls back.
- Example: body temperature falls; the hypothalamus triggers shivering and vasoconstriction; heat is produced and conserved.
- Example: blood pressure falls; baroreceptors trigger a faster heart rate and vasoconstriction.
D: bio-negative-feedback
H: Positive feedback
P: Positive feedback **amplifies** a change until an end point is reached: oxytocin in labour increases contractions, which release more oxytocin, until delivery; clotting factors activate more clotting factors until a clot forms. Positive feedback in illness can be dangerous, for example a falling cardiac output reducing coronary blood flow, which weakens the heart further.
H: Compensation and decompensation
P: A rising heart rate and respiratory rate can be the body compensating for blood loss, sepsis or hypoxia while blood pressure is still normal. This is why early warning scores use several observations together, and why a "normal" blood pressure doesn't rule out shock. When compensation fails, the patient can deteriorate quickly.
K: Negative feedback keeps variables stable; rising heart and respiratory rates are often the body compensating, an early sign to act on.
!: Being reassured by a normal blood pressure in a patient who is tachycardic and breathing fast. They may be compensating.
T: Negative feedback | A control mechanism that reverses a change, returning a variable towards its set point
T: Positive feedback | A mechanism that amplifies a change until an end point is reached
T: Compensation | Physiological responses that keep vital functions near normal despite a disturbance
SUM: Homeostasis keeps temperature, pH, glucose, water and electrolytes within narrow limits.
SUM: Negative feedback reverses change; positive feedback amplifies it.
SUM: Compensation can hide serious illness: look at the whole set of observations.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Royal College of Physicians, National Early Warning Score (NEWS) 2 | guidance | 2017 | https://www.rcp.ac.uk/improving-care/resources/national-early-warning-score-news-2/
Q: What are the three parts of a negative feedback loop? | A receptor, a control centre and an effector.
Q: Give an example of positive feedback in normal physiology. | Oxytocin release in labour, or the clotting cascade.
M1#nursing-u02-03-q1@2: Which is an example of positive feedback? | Oxytocin increasing uterine contractions during labour | Insulin lowering blood glucose | Sweating when body temperature rises | Baroreceptors raising heart rate when blood pressure falls | Positive feedback amplifies a change until an end point (delivery); the other options reverse a change.
M2#nursing-u02-03-q2@1: A person's core temperature falls in a cold room. Which response is part of negative feedback? | Shivering and peripheral vasoconstriction | Peripheral vasodilation to warm the skin | Sweating | A fall in metabolic rate to save energy | Shivering produces heat and vasoconstriction reduces heat loss, reversing the fall in temperature.
M3#nursing-u02-03-q3@3: A post-operative patient has a heart rate of 118, respiratory rate of 24 and blood pressure of 124/78. What is the best interpretation? | The body may be compensating for a problem such as bleeding or sepsis, so this needs escalation | The normal blood pressure shows the circulation is stable, so routine observations are enough | Only the blood pressure matters for assessing shock | Post-operative pain fully explains the pattern, so analgesia alone is needed | Tachycardia and tachypnoea can maintain blood pressure early in shock; the pattern needs escalating per the early warning score and local policy.

## The integumentary system
S: The integumentary system is the skin and its appendages: hair, nails and glands. It is the body's largest organ and its first line of defence, and nurses assess it every day.
O: Describe the layers of the skin and their functions
O: Explain the skin's roles in protection, temperature regulation and sensation
O: Relate skin structure to pressure damage, wound healing and assessment across skin tones
PRE: Cells and tissues
H: Structure
- **Epidermis**: stratified squamous epithelium with no blood vessels; cells are made in the basal layer and move up to form a tough, waterproof layer of keratin. Contains melanocytes (pigment) and Langerhans cells (immunity).
- **Dermis**: connective tissue containing collagen and elastin, blood vessels, nerves and sensory receptors, hair follicles, sweat and sebaceous glands.
- **Hypodermis** (subcutaneous layer): adipose and connective tissue that insulates, cushions and anchors the skin.
D: nurs-skin-layers
H: Functions
- **Protection**: a physical barrier against micro-organisms, chemicals and water loss; an acid surface; immune cells.
- **Temperature regulation**: sweating, and dilation or constriction of dermal blood vessels.
- **Sensation**: touch, pressure, pain and temperature receptors.
- **Vitamin D synthesis** in sunlight, and **absorption** of some medicines (transdermal patches).
D: bio-gcse-skin-temperature
H: Skin through life and in illness
- Older skin is thinner, drier and slower to heal, with less subcutaneous fat; it tears and breaks down more easily.
- Infants' skin is thin and absorbs substances readily.
- Poor perfusion, moisture, malnutrition, immobility and friction all damage skin.
H: Assessing skin across skin tones
P: Redness (erythema) and cyanosis can be hard to see on darker skin. Assess by touch (warmth, coolness, firmness, bogginess), look for changes from the person's usual skin colour, and check areas with less pigment such as the lips, inner mouth, conjunctivae, palms and nail beds. Ask the person about pain or itch. This matters for detecting pressure damage, infection and hypoxia.
K: The skin is a barrier, a thermostat and a sense organ; assess it by look and touch, adjusting for skin tone and age.
!: Relying on redness alone to detect early pressure damage. On darker skin, check temperature, firmness and the person's own report.
T: Epidermis | The outer, avascular layer of the skin, made of keratinised stratified squamous epithelium
T: Dermis | The connective tissue layer beneath the epidermis, containing vessels, nerves, glands and hair follicles
T: Erythema | Redness of the skin caused by increased blood flow
SUM: The skin has three layers: epidermis, dermis and hypodermis.
SUM: It protects, regulates temperature, senses and makes vitamin D.
SUM: Ageing, moisture, pressure and poor perfusion damage skin; assess it inclusively across skin tones.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: NICE CG179, Pressure ulcers: prevention and management | guidance | 2014 | https://www.nice.org.uk/guidance/cg179
READ: Mukwende M, Tamony P, Turner M, Mind the Gap: a handbook of clinical signs in Black and Brown skin, St George's, University of London, 2020.
Q: Name the three layers of the skin. | Epidermis, dermis and hypodermis (subcutaneous layer).
Q: How does the skin help cool the body? | By sweating, and by dilating dermal blood vessels to lose heat.
M1#nursing-u02-04-q1@1: Which layer of the skin contains blood vessels and nerve endings? | The dermis | The epidermis | The keratin layer | The basal layer only | The epidermis has no blood vessels; vessels, nerves and glands are in the dermis.
M2#nursing-u02-04-q2@2: On a hot day, which change helps lower body temperature? | Dilation of dermal blood vessels and sweating | Constriction of dermal blood vessels | Shivering | Piloerection | Vasodilation brings warm blood to the surface to lose heat, and evaporation of sweat cools the skin.
M2#nursing-u02-04-q3@3: How can early pressure damage be detected on a person with darkly pigmented skin? | Compare warmth, firmness and colour with the surrounding skin and ask about pain | Look only for redness that fails to blanch, since this is visible on all skin | Wait until the skin surface breaks before recording that damage is present | Rely on the same visual check for redness that is used on lighter skin tones | Erythema may not be visible; changes in temperature, texture, colour compared with the person's usual skin, and the person's report help detect damage.
MS2#nursing-u02-04-q4@2: Which are functions of the skin? | Barrier against micro-organisms ; Temperature regulation ; Vitamin D synthesis | Producing red blood cells ; Producing insulin | The skin protects, regulates temperature, senses and makes vitamin D; it doesn't produce blood cells or insulin.

## Skeletal system
S: The skeletal system is the bones, joints, cartilage and ligaments that support the body, protect organs and allow movement. Nurses need it to understand fractures, falls, mobility and osteoporosis.
O: Describe the functions of the skeleton and the structure of bone
O: Classify joints and give examples
O: Explain bone remodelling and relate it to fractures, healing and osteoporosis
PRE: Cells and tissues
H: Functions
- **Support** and shape; **protection** (skull for the brain, ribs for the heart and lungs).
- **Movement**, as levers for muscles.
- **Mineral store** (calcium and phosphate).
- **Blood cell production** in red bone marrow (haemopoiesis).
H: Bone structure
- The adult skeleton has **206 bones**, in the **axial** skeleton (skull, vertebral column, ribs, sternum) and the **appendicular** skeleton (limbs and girdles).
- **Compact bone** forms the dense outer layer; **spongy (cancellous) bone** inside contains red marrow.
- Bone cells: **osteoblasts** build bone, **osteoclasts** break it down, **osteocytes** maintain it.
- Long bones have a shaft (diaphysis) and ends (epiphyses); in children the **growth plates** allow lengthening.
H: Joints
- **Fibrous** (immovable, such as skull sutures), **cartilaginous** (slightly movable, such as intervertebral discs) and **synovial** (freely movable).
- Synovial joints have articular cartilage, a capsule and synovial fluid. Types include **hinge** (elbow, knee), **ball and socket** (hip, shoulder) and **pivot** (between the first two neck vertebrae).
D: nurs-joint-types
D: bio-elbow-joint
H: Remodelling, healing and osteoporosis
P: Bone is constantly remodelled by osteoblasts and osteoclasts, influenced by weight-bearing, calcium, vitamin D and hormones (oestrogen, testosterone, parathyroid hormone). Fractures heal through haematoma, soft callus, hard callus and remodelling over weeks to months. In **osteoporosis**, breakdown exceeds formation, bones become fragile, and a fall from standing height can cause a fracture (a **fragility fracture**), most often of the hip, wrist or vertebrae. Immobility itself causes bone loss, one reason to keep people moving.
D: nurs-fracture-healing
K: Bone is living tissue that supports, protects, stores minerals and makes blood; remodelling explains healing and osteoporosis.
!: Assuming bone is inert. It is constantly remodelled, and immobility, steroids and low oestrogen all weaken it.
T: Osteoblast | A cell that forms new bone
T: Osteoclast | A cell that breaks down (resorbs) bone
T: Synovial joint | A freely movable joint with a fluid-filled capsule and articular cartilage
T: Fragility fracture | A fracture from a force that wouldn't normally break a bone, such as a fall from standing height
SUM: The skeleton supports, protects, enables movement, stores minerals and makes blood cells.
SUM: Joints are fibrous, cartilaginous or synovial.
SUM: Remodelling balances osteoblast and osteoclast activity; in osteoporosis breakdown wins.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: NICE CG146, Osteoporosis: assessing the risk of fragility fracture | guidance | 2017 | https://www.nice.org.uk/guidance/cg146
Q: Where are blood cells made? | In red bone marrow, mainly in spongy bone of the axial skeleton and the ends of long bones in adults.
Q: What do osteoclasts do? | Break down (resorb) bone.
M1#nursing-u02-05-q1@2: Which type of joint is the hip? | Ball and socket synovial joint | Hinge synovial joint (one axis) | Fibrous (fixed) joint | Pivot synovial joint (rotation) | The head of the femur sits in the acetabulum, allowing movement in many directions.
M1#nursing-u02-05-q2@1: Which bones form part of the axial skeleton? | The skull, vertebral column, ribs and sternum | The bones of the arms and legs | The pelvis and shoulder girdles only | The hands and feet | The axial skeleton is the central axis; the limbs and their girdles form the appendicular skeleton.
M2#nursing-u02-05-q3@3: An 82-year-old woman falls from standing and fractures her hip. What does this suggest? | A fragility fracture, which may indicate osteoporosis | That the fall must have been high-energy | That bone density is normal | That the fracture will heal within a week | A fracture from a standing-height fall is a fragility fracture; NICE recommends fracture risk assessment.
M3#nursing-u02-05-q4@3: Why does prolonged bed rest weaken bones? | Without weight-bearing, osteoclast breakdown exceeds osteoblast formation | Bed rest increases calcium absorption from the gut, which softens the bone | Immobility raises oestrogen levels, which speeds up bone resorption | Without movement, osteoblasts make bone faster than it can be mineralised | Mechanical loading stimulates bone formation; without it, resorption dominates and bone mass falls.

## Muscular system
S: Muscle tissue moves the body, pumps blood, moves food along the gut and generates heat. Knowing how muscles work helps nurses understand mobility, falls, cramps and the effects of immobility.
O: Compare skeletal, cardiac and smooth muscle
O: Explain how a skeletal muscle contracts
O: Relate muscle physiology to immobility, sarcopenia and safe movement
PRE: Skeletal system
H: Three types of muscle
- **Skeletal**: striated, voluntary, attached to bones by tendons; moves the skeleton and maintains posture.
- **Cardiac**: striated, involuntary, found only in the heart; cells are linked by intercalated discs so they contract together.
- **Smooth**: non-striated, involuntary; in the walls of blood vessels, the gut, bladder, airways and uterus.
H: How skeletal muscle contracts
- A motor neurone releases **acetylcholine** at the neuromuscular junction.
- This triggers an action potential in the muscle fibre and the release of **calcium** inside the cell.
- Calcium allows **actin** and **myosin** filaments to bind and slide past each other (the sliding filament mechanism), using **ATP**.
- When stimulation stops, calcium is pumped away and the muscle relaxes.
D: bio-sarcomere
H: Working in pairs, and heat
P: Muscles pull but cannot push, so they work in antagonistic pairs: the biceps flexes the elbow and the triceps extends it. Muscle contraction produces heat, which is why shivering warms the body. Muscles need oxygen and glucose; without enough oxygen they produce lactate and fatigue.
D: bio-elbow-joint
H: Immobility and ageing
P: Muscle wastes quickly with disuse: older people can lose a significant amount of leg strength within days of bed rest. **Sarcopenia** is the age-related loss of muscle mass and strength, and it increases the risk of falls and frailty. Early mobilisation, nutrition (including protein) and physiotherapy help preserve muscle. Muscles also act as a "pump" in the legs, helping venous return, so immobility contributes to venous thromboembolism.
K: Skeletal muscle contracts when calcium lets actin and myosin slide together, using ATP; disuse rapidly wastes muscle, so keep people moving.
!: Assuming a few days in bed is harmless for an older person. Muscle strength falls quickly and increases falls risk.
T: Neuromuscular junction | The synapse between a motor neurone and a skeletal muscle fibre, where acetylcholine is released
T: Sarcopenia | Age-related loss of skeletal muscle mass, strength and function
T: Antagonistic muscles | Muscles that work in pairs producing opposite movements
SUM: Skeletal muscle is voluntary and striated; cardiac and smooth muscle are involuntary.
SUM: Contraction depends on acetylcholine, calcium, actin, myosin and ATP.
SUM: Immobility and ageing waste muscle, increasing falls and thrombosis risk.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Tortora GJ, Derrickson B, Principles of Anatomy and Physiology, 16th edition, Wiley | secondary | 2021
Q: Which ion triggers the binding of actin and myosin? | Calcium.
Q: What is sarcopenia? | The age-related loss of skeletal muscle mass, strength and function.
M1#nursing-u02-06-q1@1: Which type of muscle is found in the walls of blood vessels? | Smooth muscle | Skeletal muscle | Cardiac muscle | Striated voluntary muscle | Vessel walls contain smooth muscle, which is involuntary and controls vessel diameter.
M2#nursing-u02-06-q2@2: Which neurotransmitter is released at the neuromuscular junction of skeletal muscle? | Acetylcholine | Noradrenaline | Dopamine | Serotonin | Motor neurones release acetylcholine, which binds to receptors on the muscle fibre and triggers contraction.
M2#nursing-u02-06-q3@3: Why does prolonged immobility increase the risk of deep vein thrombosis? | The calf muscle pump that helps venous return is not working | Still muscles release extra clotting factors into the veins | Bed rest raises the heart rate, which damages vein walls | Immobile muscles take up more oxygen, so the blood thickens | Contracting calf muscles squeeze the deep veins and push blood back to the heart; without it, blood pools and clots more easily.
TF1#nursing-u02-06-q4@3: An older person can lose noticeable leg muscle strength within days of bed rest. | True | Muscle wastes rapidly with disuse, especially in older people, which is why early mobilisation matters.

## Nervous system
S: The nervous system detects changes, processes information and coordinates the body's responses through electrical and chemical signals. It underpins consciousness, movement, sensation and the control of every other system.
O: Describe the organisation of the central and peripheral nervous systems
O: Explain how a nerve impulse is generated and transmitted across a synapse
O: Relate nervous system function to neurological observations
PRE: Cells and tissues
H: Organisation
- **Central nervous system (CNS)**: the brain and spinal cord.
- **Peripheral nervous system (PNS)**: cranial and spinal nerves, divided into the **somatic** (voluntary control of skeletal muscle, and sensation) and **autonomic** (involuntary control of organs) systems.
- **Sensory (afferent)** neurones carry information to the CNS; **motor (efferent)** neurones carry instructions from it.
H: Neurones and glia
- A **neurone** has a cell body, **dendrites** (receive signals) and an **axon** (sends them).
- Many axons are covered by **myelin**, which speeds conduction; damage to myelin (as in multiple sclerosis) slows or blocks signals.
- **Glial cells** support, nourish and protect neurones.
H: The nerve impulse and the synapse
- At rest the inside of the neurone is negative relative to the outside (the **resting membrane potential**), maintained by the sodium-potassium pump.
- A stimulus opens sodium channels; sodium rushes in (**depolarisation**), then potassium leaves (**repolarisation**): this is the **action potential**, which travels along the axon.
- At the **synapse**, the impulse releases a **neurotransmitter** (such as acetylcholine, noradrenaline, dopamine, serotonin or GABA) that crosses the gap and acts on the next cell.
- Many medicines act at synapses: opioids, antidepressants, antipsychotics and some anaesthetics.
D: bio-action-potential
H: Reflexes and assessment
P: A **reflex arc** (receptor, sensory neurone, spinal cord, motor neurone, effector) produces a fast, automatic response, such as withdrawing a hand from heat. Neurological observations, including the Glasgow Coma Scale, pupil reactions and limb power, assess how well the nervous system is working, and changes must be escalated promptly.
D: bio-gcse-reflex-arc
K: The CNS integrates information; impulses travel as action potentials and cross synapses as neurotransmitters, which many medicines target.
!: Thinking all nerves can regenerate. Peripheral nerves can regrow slowly; damaged CNS neurones largely cannot.
T: Action potential | A rapid reversal of the membrane potential that travels along a neurone
T: Synapse | The junction between two neurones, or a neurone and an effector, where a neurotransmitter is released
T: Myelin | A fatty insulating sheath around many axons that speeds conduction
SUM: The CNS is the brain and spinal cord; the PNS has somatic and autonomic divisions.
SUM: Action potentials depend on sodium and potassium movement; synapses use neurotransmitters.
SUM: Neurological observations assess nervous system function and must be escalated if they change.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Tortora GJ, Derrickson B, Principles of Anatomy and Physiology, 16th edition, Wiley | secondary | 2021
Q: What does myelin do? | Insulates axons and speeds conduction of nerve impulses.
Q: What are afferent neurones? | Sensory neurones carrying information towards the central nervous system.
M1#nursing-u02-07-q1@1: Which structures make up the central nervous system? | The brain and spinal cord | The brain and cranial nerves | The spinal cord and spinal nerves | The autonomic and somatic systems | The CNS is the brain and spinal cord; all other nerves form the peripheral nervous system.
M2#nursing-u02-07-q2@2: Which event causes depolarisation during an action potential? | Sodium ions entering the neurone | Potassium ions entering the neurone | Calcium leaving the neurone | Chloride leaving the neurone | Opening of sodium channels lets sodium flood in, making the inside of the cell positive.
M2#nursing-u02-07-q3@3: Why is myelin damage, as in multiple sclerosis, associated with weakness and altered sensation? | Impulses are slowed or blocked along demyelinated axons | Neurotransmitters can no longer be made at the synapse | Muscles lose their blood supply where myelin is damaged | The sodium-potassium pump stops working in the neuron | Myelin speeds conduction; where it is damaged, signals travel slowly or fail, causing motor and sensory symptoms.
SEQ2#nursing-u02-07-q4@2: Put the parts of a reflex arc in order. | Receptor ; Sensory neurone ; Spinal cord ; Motor neurone ; Effector | A reflex travels from receptor to the spinal cord and straight back to the effector, without waiting for the brain.

## Brain and spinal cord
S: The brain and spinal cord make up the central nervous system. Knowing what each region does helps nurses understand the effects of stroke, head injury, raised intracranial pressure and spinal cord injury.
O: Describe the main regions of the brain and their functions
O: Explain the protection of the CNS by the skull, meninges and cerebrospinal fluid
O: Describe the spinal cord's structure and relate level of injury to loss of function
PRE: Nervous system
H: Regions of the brain
- **Cerebrum**: two hemispheres, each with frontal (planning, personality, voluntary movement), parietal (sensation, spatial awareness), temporal (hearing, memory, language comprehension in most people on the left) and occipital (vision) lobes.
- Each hemisphere mainly controls the **opposite** side of the body.
- **Cerebellum**: coordination, balance and fine movement.
- **Brainstem** (midbrain, pons, medulla): breathing, heart rate, blood pressure, consciousness and many cranial nerve functions.
- **Hypothalamus**: temperature, thirst, hunger and control of the pituitary gland.
D: nurs-brain-regions
D: bio-gcse-brain
H: Protection
- The **skull** and the **meninges**: dura mater, arachnoid mater and pia mater.
- **Cerebrospinal fluid (CSF)** cushions the brain and cord.
- The **blood-brain barrier** restricts which substances pass from blood into the brain.
H: Raised intracranial pressure
P: The skull cannot expand, so swelling, bleeding or a tumour raises intracranial pressure. Signs include headache, vomiting, falling level of consciousness, a dilating or sluggish pupil, and late changes such as rising blood pressure with a slowing pulse and irregular breathing. A falling Glasgow Coma Scale score is an emergency to escalate immediately.
H: The spinal cord
- Runs from the brainstem to about the level of the first or second lumbar vertebra, giving 31 pairs of spinal nerves.
- **Ascending tracts** carry sensation up; **descending tracts** carry motor signals down.
- The higher the level of injury, the more function is lost: injury in the neck can affect all four limbs and breathing; injury in the lower back affects the legs, bladder and bowel.
K: The cerebrum thinks, the cerebellum coordinates and the brainstem keeps you alive; a falling conscious level or new pupil change needs urgent escalation.
!: Expecting left-sided weakness after a left-hemisphere stroke. Each hemisphere controls the opposite side of the body.
T: Meninges | The three membranes covering the brain and spinal cord: dura, arachnoid and pia mater
T: Cerebrospinal fluid | Clear fluid around and within the brain and spinal cord that cushions and nourishes them
T: Brainstem | The midbrain, pons and medulla, which control breathing, heart rate and consciousness
SUM: The cerebrum, cerebellum and brainstem have distinct roles; each hemisphere controls the opposite side.
SUM: Skull, meninges, CSF and the blood-brain barrier protect the CNS.
SUM: Raised intracranial pressure and spinal cord injury cause predictable patterns of harm.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: NICE NG232, Head injury: assessment and early management | guidance | 2023 | https://www.nice.org.uk/guidance/ng232
Q: What does the cerebellum do? | Coordinates movement, balance and posture.
Q: Name the three meninges from outside to inside. | Dura mater, arachnoid mater, pia mater.
M1#nursing-u02-08-q1@1: Which part of the brain controls breathing and heart rate? | The brainstem | The occipital lobe | The cerebellum | The frontal lobe | Vital centres in the medulla and pons of the brainstem control breathing, heart rate and blood pressure.
M2#nursing-u02-08-q2@1: A patient has had a stroke affecting the left cerebral hemisphere. Which problem is most likely? | Weakness of the right side of the body and difficulty with language | Weakness of the left side of the body with normal speech | Loss of vision in both eyes only | Loss of balance and coordination with no weakness | Each hemisphere controls the opposite side, and in most people language is in the left hemisphere.
M3#nursing-u02-08-q3@2: A patient with a head injury becomes more drowsy, and one pupil is larger and slower to react than before. What is the most likely explanation and response? | Rising intracranial pressure: escalate immediately as an emergency | Normal tiredness after injury: recheck in four hours | A side effect of paracetamol: document only | Dehydration: give a drink and observe | Falling consciousness with a new pupil change suggests rising intracranial pressure and brain compression, which is an emergency.
MATCH2#nursing-u02-08-q4@1: Match each lobe to a main function. | Frontal = Planning and voluntary movement ; Parietal = Sensation ; Temporal = Hearing and memory ; Occipital = Vision | The lobes have specialised, though interconnected, roles.

## Autonomic nervous system
S: The autonomic nervous system controls involuntary functions such as heart rate, blood pressure, breathing, digestion and bladder emptying. It explains the body's response to stress and the effects of many medicines.
O: Compare the sympathetic and parasympathetic divisions and their effects
O: Name the main neurotransmitters and receptors of the autonomic nervous system
O: Relate autonomic responses to clinical signs and medicines
PRE: Nervous system
H: Two divisions
- **Sympathetic** ("fight or flight"): raises heart rate and contractility, dilates the pupils and bronchioles, constricts most blood vessels, diverts blood to muscles, raises blood glucose, and slows digestion and bladder emptying.
- **Parasympathetic** ("rest and digest"): slows the heart, constricts the pupils, increases gut movement and secretions, and promotes bladder emptying. The **vagus nerve** carries much of it.
- Most organs receive both, and the balance between them sets their activity.
D: nurs-ans-compare
H: Neurotransmitters and receptors
- Sympathetic nerves mainly release **noradrenaline** onto **alpha and beta adrenergic** receptors; the adrenal medulla releases **adrenaline** into the blood.
- Parasympathetic nerves release **acetylcholine** onto **muscarinic** receptors.
- **Beta-1** receptors are mainly in the heart; **beta-2** in the airways and some vessels; **alpha-1** in vessel walls.
D: nurs-ans-receptors
H: Medicines that act here
- **Beta-blockers** (such as bisoprolol) slow the heart and lower blood pressure, and non-selective ones can cause bronchospasm in asthma.
- **Beta-2 agonists** (such as salbutamol) dilate the airways and can cause tremor and a fast heart rate.
- **Antimuscarinics** (such as atropine or hyoscine) speed the heart and reduce secretions, and can cause dry mouth, constipation, urinary retention and confusion in older people.
H: Clinical signs
P: Sympathetic activation shows as tachycardia, pale and clammy skin (vasoconstriction and sweating), dilated pupils and anxiety: seen in pain, fear, hypoglycaemia, shock and sepsis. A sudden vagal response can cause fainting (vasovagal syncope) with a slow pulse and low blood pressure. Recognising these patterns helps you interpret observations.
K: Sympathetic means fight or flight via noradrenaline; parasympathetic means rest and digest via acetylcholine; many medicines mimic or block them.
!: Assuming pale, clammy skin and a fast pulse are just anxiety. The same sympathetic response occurs in shock, hypoglycaemia and sepsis.
T: Sympathetic nervous system | The division of the autonomic nervous system that prepares the body for "fight or flight"
T: Parasympathetic nervous system | The division that promotes "rest and digest" functions, largely through the vagus nerve
T: Adrenergic receptor | A receptor (alpha or beta) that responds to noradrenaline or adrenaline
SUM: The sympathetic and parasympathetic divisions have mostly opposite effects.
SUM: Noradrenaline and adrenaline act on adrenergic receptors; acetylcholine acts on muscarinic receptors.
SUM: Beta-blockers, beta-2 agonists and antimuscarinics act on these pathways.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Joint Formulary Committee, British National Formulary (BNF) | guidance | 2026 | https://bnf.nice.org.uk/
Q: Which nerve carries most parasympathetic fibres? | The vagus nerve.
Q: What does stimulation of beta-2 receptors in the airways do? | Causes bronchodilation.
M1#nursing-u02-09-q1@1: Which is an effect of sympathetic stimulation? | Dilated pupils and an increased heart rate | Constricted pupils and a slower heart rate | Increased gut movement and secretions | Bladder emptying | The sympathetic division prepares for action: faster heart, dilated pupils and bronchioles, and slowed digestion.
M2#nursing-u02-09-q2@3: Why are non-selective beta-blockers avoided in people with asthma? | Blocking beta-2 receptors can cause bronchospasm | They dilate the airways too much | They increase heart rate dangerously | They block muscarinic receptors in the gut | Beta-2 receptors keep the airways open; blocking them can trigger bronchoconstriction.
M3#nursing-u02-09-q3@3: An older man is given an antimuscarinic medicine for bladder symptoms and becomes confused and unable to pass urine. What is the most likely explanation? | Antimuscarinic side effects: confusion and urinary retention | Sympathetic overactivity from untreated bladder pain | A beta-2 agonist effect relaxing the bladder wall | Normal ageing, unrelated to the new bladder medicine | Blocking muscarinic receptors reduces bladder contraction and can cause confusion, particularly in older people; this should be reported for medical review.
MATCH1#nursing-u02-09-q4@2: Match each receptor to its main location or effect. | Beta-1 = Heart ; Beta-2 = Airways ; Alpha-1 = Blood vessel walls ; Muscarinic = Parasympathetic target organs | Receptor locations explain which tissues a medicine affects.

## Cardiovascular system
S: The cardiovascular system is the heart and blood vessels, which deliver oxygen and nutrients to every cell and remove waste. Pulse, blood pressure and capillary refill all assess how well it is working.
O: Describe the structure of the heart and the route of blood through it
O: Explain the cardiac conduction system and the cardiac cycle
O: Define cardiac output and blood pressure and relate them to observations
PRE: Anatomical terminology
H: Structure of the heart
- Four chambers: **right and left atria** (receiving) and **right and left ventricles** (pumping). The left ventricle has the thickest wall because it pumps blood around the whole body.
- **Valves** keep blood flowing one way: tricuspid and pulmonary (right side), mitral and aortic (left side).
- The heart muscle is supplied by the **coronary arteries**.
H: The route of blood
P: Deoxygenated blood returns through the **venae cavae** to the right atrium, passes through the tricuspid valve to the right ventricle, and is pumped through the pulmonary valve into the **pulmonary arteries** to the lungs. Oxygenated blood returns through the **pulmonary veins** to the left atrium, passes the mitral valve into the left ventricle, and is pumped through the aortic valve into the **aorta** and around the body.
D: bio-gcse-heart-path
D: bio-gcse-double-circulation
H: Conduction and the cardiac cycle
- The **sinoatrial (SA) node** in the right atrium is the natural pacemaker.
- The impulse spreads across the atria, is delayed at the **atrioventricular (AV) node**, then travels down the **bundle of His** and **Purkinje fibres** to the ventricles.
- **Systole** is contraction; **diastole** is relaxation and filling. The coronary arteries fill mainly during diastole, so a very fast heart rate reduces the heart's own blood supply.
H: Cardiac output and blood pressure
- **Cardiac output = heart rate × stroke volume** (about 5 litres a minute at rest in an adult).
- Stroke volume depends on **preload** (filling), **contractility** and **afterload** (resistance to ejection).
- **Blood pressure = cardiac output × systemic vascular resistance.** The body maintains it by changing heart rate, contractility and vessel diameter.
- **Mean arterial pressure** reflects perfusion pressure to organs; a sustained low value threatens kidneys, brain and heart.
K: Blood flows right heart, lungs, left heart, body; cardiac output is heart rate times stroke volume, and blood pressure depends on output and resistance.
!: Thinking pulmonary arteries carry oxygenated blood. Arteries carry blood away from the heart; the pulmonary arteries carry deoxygenated blood to the lungs.
T: Cardiac output | The volume of blood pumped by each ventricle per minute: heart rate multiplied by stroke volume
T: Stroke volume | The volume of blood ejected by a ventricle in one contraction
T: Sinoatrial node | The heart's natural pacemaker, in the wall of the right atrium
SUM: The heart has four chambers and four valves; the left ventricle pumps to the body.
SUM: The SA node starts each beat; the AV node delays it; Purkinje fibres spread it through the ventricles.
SUM: Cardiac output = heart rate × stroke volume; blood pressure = cardiac output × resistance.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Tortora GJ, Derrickson B, Principles of Anatomy and Physiology, 16th edition, Wiley | secondary | 2021
Q: What is the heart's natural pacemaker? | The sinoatrial (SA) node.
Q: Give the formula for cardiac output. | Heart rate multiplied by stroke volume.
M1#nursing-u02-10-q1@1: Which valve lies between the left atrium and the left ventricle? | The mitral valve | The tricuspid valve | The pulmonary valve | The aortic valve | The mitral (bicuspid) valve separates the left atrium and ventricle; the tricuspid is on the right.
M2#nursing-u02-10-q2@3: A patient's stroke volume falls after blood loss. What does the body do first to maintain cardiac output? | Increase the heart rate | Decrease the heart rate | Dilate all blood vessels | Reduce the respiratory rate | Cardiac output = heart rate × stroke volume, so a compensatory tachycardia keeps output up as stroke volume falls.
M3#nursing-u02-10-q3@2,3: Why can a very fast heart rate cause chest pain in someone with coronary artery disease? | Diastole shortens, reducing coronary filling while the heart's oxygen demand rises | The SA node stops firing, so the ventricles beat alone and lose their output | Systole becomes longer, so the coronary arteries are squeezed for longer | The valves stay closed for longer, so less blood reaches the coronary arteries | The coronary arteries fill mainly in diastole; tachycardia shortens diastole and increases demand, causing ischaemia.
SEQ1#nursing-u02-10-q4@1: Put these in the order blood passes through them, starting from the body. | Venae cavae ; Right atrium ; Right ventricle ; Pulmonary arteries ; Lungs ; Pulmonary veins ; Left atrium ; Left ventricle ; Aorta | Blood passes through the right heart to the lungs, then the left heart to the body.

## Blood and circulation
S: Blood carries oxygen, nutrients, hormones, heat and immune cells around the body through a network of arteries, capillaries and veins. Understanding blood and circulation underpins assessing perfusion, anaemia, bleeding and clotting.
O: Describe the components of blood and their functions
O: Compare arteries, capillaries and veins and explain capillary exchange
O: Explain haemostasis and relate it to bleeding and clotting risks
PRE: Cardiovascular system
H: Components of blood
- **Plasma** (about 55%): water, proteins (albumin, clotting factors, antibodies), electrolytes, glucose, hormones and waste.
- **Red blood cells** (erythrocytes): carry oxygen bound to **haemoglobin**; made in the bone marrow under the control of **erythropoietin** from the kidneys; live about 120 days.
- **White blood cells** (leucocytes): neutrophils, lymphocytes, monocytes, eosinophils and basophils, which defend against infection.
- **Platelets** (thrombocytes): fragments that start clotting.
D: bio-gcse-blood-components
H: Vessels
- **Arteries** carry blood away from the heart under high pressure; thick, muscular, elastic walls.
- **Arterioles** control resistance and blood flow to tissues.
- **Capillaries** are one cell thick, so oxygen, nutrients and waste can be exchanged with tissue fluid.
- **Veins** return blood at low pressure; they have valves and rely on muscle pumps and breathing movements.
D: bio-gcse-blood-vessels
H: Capillary exchange and oedema
P: At the arterial end of a capillary, blood pressure pushes fluid out into the tissues; at the venous end, the pull of plasma proteins (mainly albumin) draws most of it back. The lymphatic system returns the rest. **Oedema** forms when more fluid leaves than returns: raised venous pressure (heart failure), low albumin (liver disease, malnutrition), leaky capillaries (sepsis, inflammation) or blocked lymphatics.
H: Haemostasis
- **Vascular spasm** narrows a damaged vessel.
- **Platelet plug**: platelets stick to the damaged wall and to each other.
- **Coagulation**: a cascade of clotting factors converts fibrinogen to **fibrin**, which binds the plug into a clot.
- **Fibrinolysis** later breaks the clot down.
P: Anticoagulants and antiplatelet medicines interrupt these steps, so people taking them bruise and bleed more easily. Immobility, dehydration, surgery and some cancers increase clotting risk (venous thromboembolism).
K: Blood carries oxygen and defends the body; capillaries exchange fluid, and haemostasis balances bleeding against clotting.
!: Assuming oedema always means too much fluid overall. It can occur with low albumin or leaky capillaries even when the blood vessels are under-filled.
T: Haemoglobin | The iron-containing protein in red blood cells that carries oxygen
T: Haemostasis | The process that stops bleeding: vascular spasm, platelet plug and coagulation
T: Oedema | Excess fluid in the tissue spaces
SUM: Blood is plasma, red cells, white cells and platelets.
SUM: Arteries carry blood under pressure, capillaries exchange, veins return it.
SUM: Haemostasis stops bleeding; anticoagulants and immobility shift the balance.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: NICE NG89, Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism | guidance | 2019 | https://www.nice.org.uk/guidance/ng89
Q: Which hormone stimulates red blood cell production? | Erythropoietin, made mainly by the kidneys.
Q: Where does exchange between blood and tissues take place? | In the capillaries.
M1#nursing-u02-11-q1@1: What is the main function of platelets? | Starting blood clotting | Carrying oxygen | Making antibodies | Transporting carbon dioxide | Platelets form a plug at a damaged vessel and help trigger coagulation.
M2#nursing-u02-11-q2@2: A patient with liver failure has a low serum albumin and swollen ankles. What explains the oedema? | Reduced plasma protein pull means less fluid returns to the capillaries | Increased red cell production thickens the blood in the legs | Excess platelets block the veins | Arterial pressure has fallen, pushing more fluid into the tissues | Albumin draws fluid back into capillaries; when it is low, fluid stays in the tissues.
M2#nursing-u02-11-q3@3: Which patient is at the highest risk of venous thromboembolism? | An immobile patient after hip surgery | A mobile young adult with a cold | A person taking an anticoagulant who walks daily | A well-hydrated outpatient | Surgery, immobility and venous stasis all raise clotting risk, which is why VTE risk assessment and prevention are required.
MATCH1#nursing-u02-11-q4@2: Match each vessel to its feature. | Artery = Thick muscular wall under high pressure ; Capillary = Wall one cell thick ; Vein = Valves and low pressure | Structure fits function in each vessel type.

## Respiratory system
S: The respiratory system brings air into the lungs so oxygen can enter the blood and carbon dioxide can leave. Respiratory rate is one of the most sensitive signs of a patient becoming unwell.
O: Describe the structures of the upper and lower respiratory tract
O: Explain the mechanics of breathing and its control
O: Relate respiratory physiology to the assessment of breathing
PRE: Anatomical terminology
H: Structures
- **Upper tract**: nose, pharynx and larynx, which warm, moisten and filter air; the epiglottis protects the airway during swallowing.
- **Lower tract**: trachea, bronchi, bronchioles and **alveoli**, where gas exchange happens. The right main bronchus is shorter, wider and more vertical than the left, so inhaled objects more often enter the right lung.
- The lungs are covered by the **pleura**, two membranes with a thin film of fluid between them.
- Airways are lined with mucus and **cilia**, which move particles upward (the mucociliary escalator).
D: bio-airway
H: Mechanics of breathing
- **Inspiration** is active: the diaphragm contracts and flattens and the external intercostal muscles lift the ribs, so the chest expands, pressure in the lungs falls and air flows in.
- **Expiration** at rest is passive: muscles relax and the elastic lungs recoil.
- When breathing is difficult, **accessory muscles** (neck and shoulder muscles, abdominal muscles) are used: a sign of respiratory distress.
H: Control of breathing
P: The respiratory centres in the **medulla and pons** set the rate and depth of breathing. The main stimulus is a rising level of **carbon dioxide** in the blood (detected as a fall in pH), with low oxygen a weaker stimulus. Some people with chronic lung disease and long-standing high carbon dioxide are at risk of **hypercapnic respiratory failure** if given too much oxygen, which is why prescribed target saturations differ.
H: Assessing breathing
P: Count the respiratory rate for a full minute without the person being aware. Look at depth, pattern, symmetry, use of accessory muscles and ability to speak in full sentences, and listen for noisy breathing. A raised respiratory rate is often the earliest sign of deterioration and is part of NEWS2.
K: Breathing in is active and driven mainly by carbon dioxide levels; a rising respiratory rate is an early warning sign.
!: Estimating respiratory rate in a few seconds. Count for a full minute; short counts miss irregular and changing patterns.
T: Alveoli | Tiny air sacs at the end of the bronchioles where gas exchange occurs
T: Diaphragm | The dome-shaped muscle separating the chest from the abdomen; the main muscle of inspiration
T: Accessory muscles | Neck, shoulder and abdominal muscles used to breathe when breathing is difficult
SUM: The upper tract conditions air; gas exchange happens in the alveoli.
SUM: Inspiration is active (diaphragm and intercostals); quiet expiration is passive.
SUM: Breathing is controlled mainly by carbon dioxide; respiratory rate is a key early warning sign.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Royal College of Physicians, National Early Warning Score (NEWS) 2 | guidance | 2017 | https://www.rcp.ac.uk/improving-care/resources/national-early-warning-score-news-2/
SRC: British Thoracic Society, Guideline for oxygen use in healthcare and emergency settings | guidance | 2017 | https://www.brit-thoracic.org.uk/
Q: What is the main muscle of inspiration? | The diaphragm.
Q: What is the main chemical stimulus for breathing in most people? | A rising level of carbon dioxide in the blood.
M1#nursing-u02-12-q1@1: Where does gas exchange take place? | In the alveoli | In the trachea | In the bronchi | In the larynx | The thin walls of the alveoli, surrounded by capillaries, allow oxygen and carbon dioxide to diffuse.
M2#nursing-u02-12-q2@2: What happens when the diaphragm contracts? | It flattens, enlarging the chest so air flows in | It rises, pushing air out | It closes the epiglottis to protect the airway | It stops the heart beating | Contraction flattens the diaphragm, increasing chest volume and lowering pressure so air enters.
M2#nursing-u02-12-q3@3: A patient is sitting forward, using their neck muscles to breathe and can only speak a few words at a time. What does this indicate? | Significant respiratory distress needing urgent assessment and escalation | Normal breathing after exercise | Anxiety about being in hospital, so reassurance alone is enough | A comfortable position that shows their saturation must be normal | Accessory muscle use and being unable to complete sentences are signs of severe breathlessness.
TF2#nursing-u02-12-q4@1: An inhaled foreign body is more likely to enter the right main bronchus than the left. | True | The right main bronchus is wider, shorter and more vertical, so aspirated material more often enters the right lung.

## Gas exchange
S: Gas exchange is the movement of oxygen from the alveoli into the blood and carbon dioxide from the blood into the alveoli. It explains oxygen saturation, hypoxia and why some patients need oxygen.
O: Explain how oxygen and carbon dioxide move across the alveolar-capillary membrane
O: Describe how oxygen and carbon dioxide are carried in the blood
O: Relate gas exchange to pulse oximetry and its limitations
PRE: Respiratory system
H: Diffusion across the membrane
P: Gases diffuse from higher to lower partial pressure across the very thin alveolar and capillary walls. Exchange is efficient because of the huge surface area of the alveoli, the thin membrane, and the close match between air flow (**ventilation**) and blood flow (**perfusion**). Anything that thickens the membrane (fibrosis, fluid in pulmonary oedema), reduces the surface area (emphysema) or mismatches ventilation and perfusion (pneumonia, pulmonary embolism) impairs exchange.
H: Carriage of oxygen
- About 98% of oxygen is carried bound to **haemoglobin**; a small amount dissolves in plasma.
- **Oxygen saturation (SpO2)** is the percentage of haemoglobin carrying oxygen.
- The **oxygen dissociation curve** is S-shaped: haemoglobin holds oxygen tightly in the lungs and releases it more readily in tissues that are warmer, more acidic or have more carbon dioxide.
D: bio-oxygen-dissociation
H: Carriage of carbon dioxide
- Mostly as **bicarbonate** in the plasma, some bound to haemoglobin and a little dissolved.
- Carbon dioxide combines with water to form carbonic acid, so retaining carbon dioxide lowers blood pH (respiratory acidosis).
H: Pulse oximetry and its limits
- Normal SpO2 in healthy adults is usually about 94–98%; target ranges are prescribed (often 88–92% for people at risk of hypercapnic respiratory failure).
- Readings can be unreliable with poor perfusion, cold hands, movement, nail varnish and carbon monoxide poisoning, and **pulse oximeters can overestimate saturation in people with darker skin**, so a "normal" reading doesn't rule out hypoxia.
- A normal SpO2 tells you nothing about carbon dioxide or how hard the person is working to breathe.
K: Oxygen diffuses from alveoli to blood and rides on haemoglobin; SpO2 is useful but has real limitations, so always look at the whole patient.
!: Being reassured by a normal SpO2 in a patient who is breathing fast. Their effort may be keeping the saturation up, and carbon dioxide isn't measured.
T: Partial pressure | The pressure exerted by one gas in a mixture; gases diffuse from higher to lower partial pressure
T: Oxygen saturation (SpO2) | The percentage of haemoglobin carrying oxygen, measured by pulse oximetry
T: Ventilation-perfusion matching | The balance between air reaching the alveoli and blood flowing past them
SUM: Gas exchange depends on surface area, a thin membrane and matched ventilation and perfusion.
SUM: Oxygen travels mainly on haemoglobin; carbon dioxide mainly as bicarbonate.
SUM: Pulse oximetry has limits, including overestimation in darker skin.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: British Thoracic Society, Guideline for oxygen use in healthcare and emergency settings | guidance | 2017 | https://www.brit-thoracic.org.uk/
SRC: Medicines and Healthcare products Regulatory Agency, The use of pulse oximeters (safety information on use in people with darker skin) | guidance | 2021 | https://www.gov.uk/government/organisations/medicines-and-healthcare-products-regulatory-agency
Q: How is most oxygen carried in the blood? | Bound to haemoglobin in red blood cells.
Q: How is most carbon dioxide carried in the blood? | As bicarbonate in the plasma.
M1#nursing-u02-13-q1@1: By what process do oxygen and carbon dioxide cross the alveolar wall? | Diffusion | Active transport | Osmosis | Filtration | Gases move passively from higher to lower partial pressure.
M2#nursing-u02-13-q2@3: Which factor can make a pulse oximeter reading falsely high? | Darker skin pigmentation | A warm, well-perfused finger | A correctly sized probe | Keeping the hand still | Evidence shows pulse oximeters may overestimate saturation in people with darker skin; interpret readings with the whole clinical picture.
M3#nursing-u02-13-q3@2,3: A patient's SpO2 is 96% but their respiratory rate is 30 and they appear exhausted. What is the safest interpretation? | They may be maintaining saturation by working very hard and could be retaining carbon dioxide: escalate | The SpO2 is within the normal range, so their breathing is adequate and only needs routine obs | Their breathing is likely to settle once they rest, so a routine review at the next round is enough | The oximeter is probably faulty because the rate and saturation disagree, so repeat it later | Saturation doesn't show respiratory effort or carbon dioxide; a high respiratory rate and exhaustion are red flags.
MS2#nursing-u02-13-q4@1: Which conditions impair gas exchange? | Pulmonary oedema ; Emphysema ; Pulmonary embolism | Mild exercise ; Normal ageing at rest | Fluid thickens the membrane, emphysema loses surface area and a pulmonary embolism blocks perfusion.

## Digestive system
S: The digestive system breaks food down into molecules the body can absorb, and eliminates what it can't use. Nurses assess appetite, swallowing, bowel function and nutrition every day.
O: Describe the structures of the alimentary canal and accessory organs
O: Explain mechanical and chemical digestion and where nutrients are absorbed
O: Relate digestive physiology to swallowing problems, constipation and diarrhoea
PRE: Cells and tissues
H: The alimentary canal
- **Mouth**: chewing, saliva (lubricates and starts starch digestion with amylase).
- **Pharynx and oesophagus**: swallowing, then waves of contraction (**peristalsis**) carry food to the stomach.
- **Stomach**: stores and churns food; acid kills micro-organisms; pepsin starts protein digestion; **intrinsic factor** is needed for vitamin B12 absorption.
- **Small intestine** (duodenum, jejunum, ileum): most digestion and absorption; villi and microvilli give a huge surface area. Vitamin B12 and bile salts are absorbed in the terminal ileum.
- **Large intestine**: absorbs water and electrolytes, houses the gut microbiome, and forms and stores faeces.
- **Accessory organs**: salivary glands, liver, gallbladder and pancreas.
D: bio-gut
H: Digestion and absorption
- **Carbohydrates** are broken into simple sugars, **proteins** into amino acids and **fats** into fatty acids and glycerol (bile emulsifies fats; pancreatic lipase digests them).
- Sugars and amino acids pass into the blood and go to the liver via the **hepatic portal vein**; fats enter the lymphatics.
H: Swallowing
P: Swallowing has voluntary and reflex phases. The epiglottis closes over the larynx so food goes into the oesophagus rather than the airway. After a stroke, in dementia or in frailty, swallowing can fail (**dysphagia**), risking aspiration pneumonia, so screening and speech and language therapy assessment are important.
H: Bowel function
P: Gut motility is affected by fibre, fluid, activity, medicines (especially opioids and antimuscarinics) and illness. **Constipation** is common in hospital; **diarrhoea** can cause dehydration and electrolyte loss, and new diarrhoea may be infective, so it needs isolation and stool sampling per local policy. The Bristol Stool Chart helps describe stools consistently.
K: Food is broken down mechanically and chemically, absorbed mainly in the small intestine, and water is reclaimed in the large intestine.
!: Assuming coughing during meals is unimportant. It can be a sign of unsafe swallowing and needs assessment.
T: Peristalsis | Waves of muscle contraction that move contents along the gut
T: Villi | Finger-like projections of the small intestine lining that increase the surface area for absorption
T: Dysphagia | Difficulty swallowing
SUM: Digestion is mechanical and chemical; most absorption is in the small intestine.
SUM: The large intestine absorbs water and forms faeces.
SUM: Swallowing problems risk aspiration; bowel changes need assessing and recording.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: NICE CG32, Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition | guidance | 2017 | https://www.nice.org.uk/guidance/cg32
Q: Where is most food absorbed? | In the small intestine.
Q: What is the main role of the large intestine? | Absorbing water and electrolytes, and forming and storing faeces.
M1#nursing-u02-14-q1@1: Which substance made in the stomach is needed to absorb vitamin B12? | Intrinsic factor | Bile salts | Pepsinogen | Hydrochloric acid | Intrinsic factor binds vitamin B12 so it can be absorbed in the terminal ileum.
M2#nursing-u02-14-q2@2: Where do absorbed sugars and amino acids go first? | To the liver through the hepatic portal vein | Directly to the brain | Into the lymphatic vessels | To the kidneys through the renal artery | The hepatic portal vein takes nutrient-rich blood from the gut to the liver for processing.
M2#nursing-u02-14-q3@3: A patient who had a stroke yesterday coughs and splutters when drinking water. What should the nurse do? | Stop oral intake and arrange a swallowing assessment per local policy | Encourage slower sips of water and continue with normal diet and fluids | Give thickened fluids and soft food straight away without an assessment | Document the coughing and continue oral intake, checking again tomorrow | Coughing when drinking suggests aspiration risk; the person needs swallow screening and speech and language therapy assessment.
M3#nursing-u02-14-q4@3: A patient on regular morphine for pain has not opened their bowels for four days and feels bloated. What is the most likely cause? | Opioids slowing gut motility | Excess dietary fibre | Increased gut motility | A side effect of drinking too much water | Opioids reduce peristalsis and commonly cause constipation, so laxatives are usually prescribed alongside them.

## Liver and pancreas
S: The liver and pancreas are accessory organs of digestion with major metabolic roles. The liver processes nutrients, medicines and toxins; the pancreas makes digestive enzymes and the hormones that control blood glucose.
O: Describe the main functions of the liver
O: Describe the exocrine and endocrine functions of the pancreas
O: Relate liver and pancreatic function to jaundice, medicines and blood glucose
PRE: Digestive system
H: The liver
- **Metabolism**: stores glucose as glycogen and releases it when needed; converts amino acids and fats; makes cholesterol.
- **Protein synthesis**: albumin and most clotting factors.
- **Bile production**: bile salts emulsify fats; bile carries **bilirubin** (from broken-down red cells) out of the body. Bile is stored in the gallbladder.
- **Detoxification**: breaks down medicines, alcohol and hormones, and converts ammonia to urea.
- **Storage**: vitamins A, D, B12 and iron.
H: Jaundice
P: When bilirubin builds up, the skin and the whites of the eyes turn yellow (**jaundice**). It can come from too much red cell breakdown, liver cell damage, or a blocked bile duct (for example by a gallstone or tumour), when urine may be dark and stools pale. Jaundice is easier to see in the sclerae than the skin, especially in darker skin.
H: Liver function and medicines
P: Because the liver metabolises many medicines, liver disease can make them accumulate, and some medicines (such as paracetamol in overdose) damage the liver. Liver failure reduces clotting factors and albumin, causing bleeding and oedema, and raises ammonia, causing confusion.
H: The pancreas
- **Exocrine**: acinar cells release enzymes (amylase, lipase, proteases) and bicarbonate into the duodenum.
- **Endocrine**: the **islets of Langerhans** release **insulin** (from beta cells, lowering blood glucose) and **glucagon** (from alpha cells, raising it).
- Damage to the exocrine pancreas causes fatty stools (steatorrhoea) and malabsorption; loss of beta cells causes diabetes.
D: bio-gcse-insulin-glucagon
K: The liver metabolises, detoxifies, makes proteins and bile; the pancreas digests (exocrine) and controls glucose (endocrine).
!: Looking only at skin for jaundice. Check the sclerae, which show it earlier and more clearly.
T: Bilirubin | A yellow pigment produced from the breakdown of haemoglobin and excreted in bile
T: Islets of Langerhans | Clusters of endocrine cells in the pancreas that release insulin and glucagon
T: Jaundice | Yellowing of the skin and sclerae caused by raised bilirubin
SUM: The liver handles metabolism, protein synthesis, bile, detoxification and storage.
SUM: The pancreas releases digestive enzymes and the hormones insulin and glucagon.
SUM: Liver disease affects medicines, clotting, albumin and consciousness.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Tortora GJ, Derrickson B, Principles of Anatomy and Physiology, 16th edition, Wiley | secondary | 2021
Q: Which pancreatic cells make insulin? | Beta cells in the islets of Langerhans.
Q: What does the liver convert ammonia into? | Urea.
M1#nursing-u02-15-q1@1: Which of these does the liver make? | Albumin and most clotting factors | Insulin and glucagon | Erythropoietin and renin | Intrinsic factor and pepsin | The liver synthesises albumin and clotting factors, which is why liver failure causes oedema and bleeding.
M2#nursing-u02-15-q2@3: A patient has yellow sclerae, dark urine and pale stools. What is the most likely mechanism? | Blocked flow of bile into the gut | Excess insulin release | Too little red cell breakdown | Low glucagon levels | Obstruction stops bilirubin reaching the gut (pale stools); conjugated bilirubin spills into the urine (dark urine).
M2#nursing-u02-15-q3@2: What is the effect of glucagon? | Raises blood glucose by releasing glucose from liver glycogen | Lowers blood glucose by helping cells take it up | Digests fats in the duodenum | Stores iron in the liver | Glucagon from alpha cells stimulates the liver to break down glycogen and release glucose.
M3#nursing-u02-15-q4@3: Why may a patient with advanced liver disease become confused? | Ammonia and other toxins aren't cleared by the liver and affect the brain | The pancreas stops making amylase | Bile salts build up and reduce oxygen delivery to the brain | Too much albumin enters the brain | Failure to convert ammonia to urea contributes to hepatic encephalopathy, which needs urgent medical review.

## Renal system
S: The kidneys filter the blood, remove waste and control the body's water, electrolytes, acid-base balance and blood pressure. Urine output is one of the most useful signs of how well a patient is perfused.
O: Describe the structure of the kidney and the nephron
O: Explain filtration, reabsorption and secretion
O: Describe the kidneys' hormonal roles and relate renal function to urine output and blood results
PRE: Blood and circulation
H: Structure
- Two kidneys lie at the back of the abdomen, receiving about a fifth of the cardiac output through the **renal arteries**.
- Each kidney has about a million **nephrons**: a **glomerulus** (a knot of capillaries) inside **Bowman's capsule**, then the proximal tubule, loop of Henle, distal tubule and collecting duct.
H: How urine is made
- **Filtration**: blood pressure forces water and small molecules out of the glomerulus into the capsule; cells and large proteins normally stay in the blood.
- **Reabsorption**: most water, glucose, sodium and other useful substances are taken back into the blood along the tubules.
- **Secretion**: some substances (such as potassium, hydrogen ions and some medicines) are actively moved into the tubule to be excreted.
- **Antidiuretic hormone (ADH)** from the pituitary makes the collecting ducts reabsorb more water, concentrating the urine when the body is dehydrated.
D: bio-gcse-kidney-steps
H: Hormonal roles
- **Renin-angiotensin-aldosterone system**: when kidney perfusion falls, renin is released, leading to angiotensin II (vasoconstriction) and aldosterone (sodium and water retention), raising blood pressure.
- **Erythropoietin** stimulates red cell production, so chronic kidney disease causes anaemia.
- **Activation of vitamin D**, needed for calcium absorption.
H: Assessing renal function
- Adult urine output of less than about **0.5 mL/kg/hour** for several hours may indicate acute kidney injury or poor perfusion.
- **Creatinine** and **urea** rise when filtration falls; **estimated glomerular filtration rate (eGFR)** estimates kidney function and guides some medicine doses.
- Many medicines (such as NSAIDs, ACE inhibitors and some antibiotics) can harm the kidneys or accumulate when they fail.
K: The nephron filters, reabsorbs and secretes; the kidneys also control blood pressure, make erythropoietin and activate vitamin D. Falling urine output is an early warning.
!: Treating a falling urine output as a catheter problem without checking the patient. Check the catheter, but also assess fluid status and perfusion, and escalate.
T: Nephron | The functional unit of the kidney: glomerulus, capsule and tubules
T: Glomerular filtration rate | The volume of fluid filtered by the glomeruli per minute; estimated as eGFR
T: Antidiuretic hormone | A pituitary hormone that increases water reabsorption in the collecting ducts
SUM: Urine is formed by filtration, reabsorption and secretion in the nephron.
SUM: The kidneys regulate fluid, electrolytes, acid-base balance and blood pressure.
SUM: Low urine output and rising creatinine suggest acute kidney injury and need escalation.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: NICE NG148, Acute kidney injury: prevention, detection and management | guidance | 2019 | https://www.nice.org.uk/guidance/ng148
Q: What is the functional unit of the kidney? | The nephron.
Q: Which hormone made by the kidney stimulates red blood cell production? | Erythropoietin.
M1#nursing-u02-16-q1@2: Which hormone makes the collecting ducts reabsorb more water? | Antidiuretic hormone | Atrial natriuretic peptide | Erythropoietin | Aldosterone | ADH from the posterior pituitary increases water reabsorption, concentrating the urine.
M2#nursing-u02-16-q2@3: A 70 kg patient has passed 60 mL of urine in the last four hours. What is the significance? | Output is below about 0.5 mL/kg/hour and needs assessment and escalation | Output is normal for an adult | It only matters if the patient is thirsty | It shows the kidneys are concentrating urine well, so no action is needed | 0.5 mL/kg/hour for 70 kg is 35 mL an hour (140 mL in four hours); 60 mL suggests oliguria, which can signal acute kidney injury or poor perfusion.
M2#nursing-u02-16-q3@3: Why are people with chronic kidney disease often anaemic? | The kidneys make less erythropoietin | The kidneys lose all red cells in the urine | The bone marrow is blocked by urea | The liver stops making albumin | Reduced erythropoietin means fewer red blood cells are produced.
SEQ2#nursing-u02-16-q4@2: Put the parts of the nephron in the order filtrate passes through them. | Bowman's capsule ; Proximal tubule ; Loop of Henle ; Distal tubule ; Collecting duct | Filtrate passes from the capsule along the tubules to the collecting duct, where final water reabsorption occurs.

## Urinary system
S: The urinary system stores and eliminates urine through the ureters, bladder and urethra. Continence, urinary tract infection and urinary retention are everyday nursing concerns.
O: Describe the structures of the urinary tract and their functions
O: Explain how the bladder fills and empties (micturition)
O: Relate urinary physiology to infection, retention and incontinence
PRE: Renal system
H: Structures
- **Ureters** carry urine from the kidneys to the bladder by peristalsis.
- The **bladder** is a muscular sac (the detrusor muscle) that stores urine; it usually holds 400–600 mL in adults, and the urge to pass urine usually starts at about 150–300 mL.
- The **urethra** carries urine out; the internal sphincter is involuntary and the external sphincter voluntary. The female urethra is short (about 4 cm), which partly explains why urinary tract infections are more common in women; the male urethra is about 20 cm and passes through the prostate.
H: Micturition
P: As the bladder fills, stretch receptors send signals to the spinal cord and brain. When it is convenient, the brain allows the reflex: the detrusor contracts (parasympathetic) and the sphincters relax. Brain or spinal cord damage, medicines (such as antimuscarinics and opioids) and an enlarged prostate can all disturb this.
D: nurs-micturition
H: Normal urine
- Usually pale yellow and clear; colour varies with hydration, food and medicines.
- Normally contains no glucose, blood or significant protein. Urinalysis can show these, but positive leucocytes and nitrites in older people are common without infection, so dipsticks aren't used to diagnose urinary infection in people over 65.
H: Common problems
- **Urinary tract infection**: frequency, urgency, pain on passing urine; in older people, new confusion may be the only sign, but confusion has many causes.
- **Urinary retention**: inability to empty the bladder, causing pain, a palpable bladder and overflow leakage; a bladder scan helps assess it.
- **Incontinence**: stress (leakage on coughing), urge (sudden need), overflow (from retention) or functional (difficulty reaching the toilet).
D: nurs-incontinence-types
K: Urine is stored in the bladder and released by a reflex under voluntary control; infection, retention and incontinence are common and assessable.
!: Using a urine dipstick to diagnose infection in a person over 65. It is unreliable in this group; follow national and local guidance.
T: Detrusor muscle | The smooth muscle of the bladder wall that contracts to empty it
T: Micturition | The act of passing urine
T: Urinary retention | Inability to empty the bladder fully
SUM: Ureters, bladder and urethra transport, store and release urine.
SUM: Micturition is a spinal reflex controlled by the brain and sphincters.
SUM: Assess infection, retention and incontinence carefully, especially in older people.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: UK Health Security Agency, Diagnosis of urinary tract infections: quick reference tool for primary care | guidance | 2020 | https://www.gov.uk/government/publications/urinary-tract-infection-diagnosis
SRC: NICE NG123, Urinary incontinence and pelvic organ prolapse in women: management | guidance | 2019 | https://www.nice.org.uk/guidance/ng123
Q: What carries urine from the kidneys to the bladder? | The ureters.
Q: Which muscle contracts to empty the bladder? | The detrusor muscle.
M1#nursing-u02-17-q1@1: Why are urinary tract infections more common in women than men? | The female urethra is shorter | Women have more kidneys | The female bladder is smaller | Women produce more urine | A short urethra makes it easier for bacteria to reach the bladder.
M2#nursing-u02-17-q2@3: An older man has not passed urine for eight hours, has lower abdominal pain and a firm swelling above the pubic bone. What is the most likely problem? | Acute urinary retention | Stress incontinence | Normal bladder filling | Dehydration only | Inability to pass urine with a painful, palpable bladder suggests acute retention, which needs prompt assessment, often with a bladder scan.
M3#nursing-u02-17-q3@3: An 84-year-old care home resident is newly confused. A urine dipstick is positive for leucocytes. What is the best approach? | Assess for all causes of confusion, because dipsticks are unreliable for infection in people over 65 | Diagnose a urine infection from the positive dipstick and start antibiotics straight away | Accept the confusion as part of ageing and continue routine care, rechecking next week | Repeat the dipstick each day and treat for infection if it stays positive for three days | Positive dipsticks are common without infection in older people; delirium needs a full assessment, including for sepsis, medicines, pain, constipation and dehydration.
MATCH1#nursing-u02-17-q4@3: Match each type of incontinence to its feature. | Stress = Leakage on coughing or sneezing ; Urge = Sudden strong need to pass urine ; Overflow = Leakage from a bladder that doesn't empty ; Functional = Difficulty reaching the toilet in time | Identifying the type guides management.

## Endocrine system
S: The endocrine system uses hormones carried in the blood to regulate growth, metabolism, fluid balance, stress responses and reproduction. Hormone disorders such as diabetes and thyroid disease are common in every field of nursing.
O: Describe the main endocrine glands and their hormones
O: Explain hormonal control by negative feedback, including the hypothalamic-pituitary axis
O: Relate hormone imbalances to clinical signs
PRE: Homeostasis
H: How hormones work
P: Hormones are chemical messengers released into the blood that act on cells with matching **receptors**. Their effects are slower and longer-lasting than nerve signals. Most are controlled by **negative feedback**.
H: Main glands and hormones
- **Hypothalamus**: links the nervous and endocrine systems; releases hormones that control the pituitary.
- **Pituitary**: anterior lobe releases growth hormone, TSH, ACTH, FSH, LH and prolactin; posterior lobe releases ADH and oxytocin.
- **Thyroid**: thyroxine (T4) and T3 set the metabolic rate; calcitonin lowers calcium.
- **Parathyroids**: parathyroid hormone raises blood calcium.
- **Adrenal cortex**: cortisol (stress, glucose, inflammation) and aldosterone (sodium and water). **Adrenal medulla**: adrenaline and noradrenaline.
- **Pancreas**: insulin and glucagon.
- **Ovaries and testes**: oestrogen, progesterone and testosterone.
D: bio-gcse-endocrine-glands
H: The hypothalamic-pituitary axis
P: For example, the hypothalamus releases TRH, the pituitary releases TSH, and the thyroid releases thyroxine. Rising thyroxine switches off TRH and TSH. Cortisol is controlled the same way through CRH and ACTH. Long-term steroid medicines suppress this axis, so they mustn't be stopped suddenly, and people taking them may need extra steroid during illness.
H: Imbalances in practice
- **Hypothyroidism**: tiredness, weight gain, feeling cold, slow pulse. **Hyperthyroidism**: weight loss, heat intolerance, anxiety, fast or irregular pulse.
- **Diabetes mellitus**: lack of insulin or resistance to it causes high blood glucose.
- **Adrenal insufficiency**: weakness, low blood pressure and, in crisis, collapse; an emergency.
K: Hormones act on target cells with receptors and are controlled by negative feedback, often through the hypothalamus and pituitary.
!: Stopping long-term steroids abruptly. The body may not make enough cortisol, risking adrenal crisis.
T: Hormone | A chemical messenger released into the blood that acts on target cells with specific receptors
T: Hypothalamic-pituitary axis | The control system linking the hypothalamus, pituitary and target glands
T: Cortisol | A steroid hormone from the adrenal cortex involved in stress, glucose metabolism and inflammation
SUM: Endocrine glands release hormones into the blood to act on target cells.
SUM: Most hormones are controlled by negative feedback via the hypothalamus and pituitary.
SUM: Thyroid, adrenal and pancreatic disorders produce recognisable patterns of signs.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Society for Endocrinology, Adrenal crisis and steroid emergency guidance (with the NHS England National Patient Safety Alert on steroid emergency cards, 2020) | guidance | 2020 | https://www.endocrinology.org/
Q: Which hormone raises blood calcium? | Parathyroid hormone.
Q: Which gland releases ADH and oxytocin? | The posterior pituitary.
M1#nursing-u02-18-q1@1: Which hormone mainly sets the body's metabolic rate? | Thyroxine | Insulin | Aldosterone | Oxytocin | Thyroid hormones (T4 and T3) regulate the metabolic rate of most cells.
M2#nursing-u02-18-q2@2: When thyroxine levels rise, what happens to TSH release? | It falls, through negative feedback | It rises, through positive feedback | It stays the same, as TSH is not linked | It stops permanently once levels are high | High thyroxine inhibits TRH and TSH release, bringing thyroxine back down.
M3#nursing-u02-18-q3@2,3: A patient who has taken prednisolone daily for a year is nil by mouth and has missed doses. They become weak, dizzy and hypotensive. What should the nurse suspect? | Adrenal insufficiency from suppressed natural cortisol production: escalate urgently | Normal tiredness from fasting, which will settle once she eats again | Hyperthyroidism | Too much cortisol from the steroids she was taking | Long-term steroids suppress the axis; missing doses can cause adrenal crisis, an emergency.
MATCH1#nursing-u02-18-q4@1: Match each hormone to its gland. | Insulin = Pancreas ; Cortisol = Adrenal cortex ; Thyroxine = Thyroid ; ADH = Posterior pituitary | Each gland produces specific hormones.

## Reproductive system
S: The reproductive system produces sex cells and hormones and, in females, supports pregnancy. Nurses meet reproductive health in sexual health, maternity, fertility, gynaecology, urology and the care of every age.
O: Describe the main structures of the female and male reproductive systems
O: Explain the hormonal control of the menstrual cycle and spermatogenesis
O: Relate reproductive physiology to health across the lifespan, using respectful, inclusive language
PRE: Endocrine system
H: Female reproductive system
- **Ovaries** produce eggs (ova) and the hormones oestrogen and progesterone.
- **Fallopian (uterine) tubes** carry the egg to the uterus; fertilisation usually happens here.
- **Uterus**: its lining (endometrium) thickens each cycle; the muscular wall (myometrium) contracts in labour.
- **Cervix** and **vagina**; external genitalia (vulva).
H: The menstrual cycle
- Typically about 28 days, but anything from about 21 to 35 days can be normal.
- **FSH** stimulates follicles to develop; rising **oestrogen** thickens the endometrium.
- A surge of **LH** triggers **ovulation** around mid-cycle.
- The empty follicle becomes the corpus luteum, which makes **progesterone** to maintain the lining. Without pregnancy, hormone levels fall and menstruation begins.
- At the **menopause**, ovarian function declines, with symptoms such as hot flushes and increased risk of osteoporosis and cardiovascular disease.
D: bio-menstrual-cycle
H: Male reproductive system
- **Testes** produce sperm and testosterone, under FSH and LH control.
- Sperm mature in the **epididymis** and travel through the **vas deferens**; the **seminal vesicles** and **prostate** add fluid.
- The prostate surrounds the urethra, so prostate enlargement in older men can obstruct urine flow.
H: Respectful practice
P: Use clinically accurate terms, ask people how they'd like to be addressed, and remember that trans and non-binary people may have anatomy that doesn't match assumptions based on how they present. Screening programmes (cervical, breast, prostate assessment) depend on anatomy and should be discussed sensitively and privately.
K: Reproductive hormones from the hypothalamus, pituitary and gonads control the menstrual cycle and sperm production; care should be accurate and inclusive.
!: Assuming a person's anatomy or screening needs from their name or appearance. Ask respectfully and check the records.
T: Ovulation | Release of a mature egg from the ovary, triggered by an LH surge
T: Endometrium | The lining of the uterus, which thickens each cycle and is shed at menstruation
T: Prostate | A gland around the male urethra that adds fluid to semen; enlargement can obstruct urine flow
SUM: The ovaries and testes produce sex cells and hormones under pituitary control.
SUM: FSH, LH, oestrogen and progesterone coordinate the menstrual cycle.
SUM: Reproductive health care should use accurate, inclusive language and protect privacy.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: NICE NG23, Menopause: identification and management | guidance | 2024 | https://www.nice.org.uk/guidance/ng23
Q: Which hormone surge triggers ovulation? | Luteinising hormone (LH).
Q: Where does fertilisation usually take place? | In the fallopian (uterine) tube.
M1#nursing-u02-19-q1@1: Which structure produces testosterone? | The testes | The prostate | The epididymis | The seminal vesicles | Cells in the testes produce testosterone under the influence of LH.
M2#nursing-u02-19-q2@2: What maintains the thickened endometrium after ovulation? | Progesterone from the corpus luteum | A fall in oestrogen | FSH from the hypothalamus | Testosterone from the ovaries | The corpus luteum produces progesterone, which keeps the lining ready for implantation.
M2#nursing-u02-19-q3@3: An older man reports a weak stream and difficulty starting to pass urine. Which structure is most likely involved? | The prostate | The ureters | The kidneys | The seminal vesicles | The prostate surrounds the urethra; enlargement can obstruct urine flow and needs medical assessment.
TF1#nursing-u02-19-q4@2: A menstrual cycle that is regularly 32 days long is outside the normal range. | False | Cycles of about 21 to 35 days can be normal; 28 days is only an average.

## Immune system
S: The immune system defends the body against micro-organisms, toxins and abnormal cells. Understanding innate and adaptive immunity explains fever, inflammation, vaccination and why some patients are especially vulnerable to infection.
O: Distinguish innate from adaptive immunity
O: Describe the inflammatory response and fever
O: Explain how vaccination works and recognise people with reduced immunity
PRE: Blood and circulation
H: Innate immunity
- Present from birth, rapid and non-specific.
- **Barriers**: skin, mucous membranes, stomach acid, tears, cilia.
- **Cells**: neutrophils and macrophages engulf micro-organisms (**phagocytosis**); natural killer cells destroy infected cells.
- **Inflammation**, **fever** and proteins such as complement.
H: Inflammation and fever
- Damaged tissue releases chemicals (such as histamine) that dilate vessels and make them leaky: **redness, heat, swelling, pain and loss of function**.
- White cells move to the area to fight infection and clear debris.
- **Fever** is the hypothalamus resetting body temperature higher in response to infection; it can help defence, but very high or very low temperatures in illness can be dangerous. Some people (older adults, the very unwell, those on steroids) may not mount a fever even when seriously infected.
D: bio-inflammation
H: Adaptive immunity
- Slower to start, but specific and with **memory**.
- **B lymphocytes** make **antibodies** that bind specific antigens.
- **T lymphocytes**: helper T cells coordinate the response; cytotoxic T cells kill infected cells.
- Memory cells allow a faster, stronger response on re-exposure.
H: Vaccination and vulnerability
P: Vaccines expose the immune system to a harmless form of an antigen, creating memory without the disease. Immunity is reduced by age (very young and older people), chemotherapy, steroids and other immunosuppressants, HIV, diabetes, malnutrition and removal of the spleen. Some live vaccines aren't suitable for people who are immunosuppressed. **Neutropenic** patients can become seriously ill very quickly, and neutropenic sepsis is a medical emergency.
D: bio-immune-response
K: Innate immunity is rapid and general; adaptive immunity is specific with memory. Vulnerable patients may not show the usual signs of infection.
!: Relying on fever to detect infection. Older or immunosuppressed people may have a normal or low temperature.
T: Antigen | A substance, usually a protein, that the immune system recognises and responds to
T: Antibody | A protein made by B lymphocytes that binds a specific antigen
T: Neutropenia | An abnormally low neutrophil count, greatly increasing the risk of serious infection
SUM: Innate immunity includes barriers, phagocytes, inflammation and fever.
SUM: Adaptive immunity uses B and T lymphocytes and creates memory.
SUM: Vaccines create memory safely; immunosuppressed people are at high risk and may lack typical signs.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: UK Health Security Agency, Immunisation against infectious disease (the Green Book) | guidance | 2026 | https://www.gov.uk/government/collections/immunisation-against-infectious-disease-the-green-book
SRC: NICE CG151, Neutropenic sepsis: prevention and management in people with cancer | guidance | 2012 | https://www.nice.org.uk/guidance/cg151
Q: Name the five classic signs of inflammation. | Redness, heat, swelling, pain and loss of function.
Q: Which cells make antibodies? | B lymphocytes (as plasma cells).
M1#nursing-u02-20-q1@1: Which is part of innate immunity? | Phagocytosis by neutrophils | Antibody production by memory B cells | Vaccine-induced memory | Cytotoxic T cells recognising a specific antigen | Neutrophil phagocytosis is rapid and non-specific, part of innate immunity.
M2#nursing-u02-20-q2@3: How does a vaccine protect against disease? | By creating immune memory without causing the disease | By killing bacteria directly in the bloodstream | By replacing worn-out white blood cells | By giving antibodies that last for life | Vaccines expose the immune system to a harmless antigen so memory cells respond quickly on real exposure.
M3#nursing-u02-20-q3@2,3: A patient receiving chemotherapy feels shivery and unwell but has a temperature of 37.2°C. What is the most important consideration? | Neutropenic sepsis is possible even without a high fever: escalate urgently per local policy | The temperature is normal so infection is ruled out | Advise rest and recheck the temperature tomorrow, as chemotherapy often causes this | Give paracetamol to settle the shivering and continue routine observations | Immunosuppressed people may not mount a fever; feeling unwell after chemotherapy needs urgent assessment.
MS2#nursing-u02-20-q4@2: Which are signs of inflammation? | Redness ; Swelling ; Heat | Pallor ; Coolness | Vasodilation and leaky vessels cause redness, heat and swelling, with pain and loss of function.

## Lymphatic system
S: The lymphatic system returns excess tissue fluid to the blood, absorbs fats from the gut and carries immune cells. It explains lymphoedema, swollen lymph nodes and the spread of some infections and cancers.
O: Describe the structures of the lymphatic system
O: Explain the roles of lymph in fluid return, fat absorption and immunity
O: Relate lymphatic function to lymphoedema and lymph node assessment
PRE: Immune system
H: Structures
- **Lymphatic capillaries** collect excess tissue fluid, which becomes **lymph**.
- **Lymphatic vessels**, with valves, carry lymph towards the heart, helped by muscle movement and breathing.
- **Lymph nodes** filter lymph and contain lymphocytes; groups are found in the neck, armpits (axillae) and groin.
- Lymph drains into the veins near the heart through the **thoracic duct** and right lymphatic duct.
- **Lymphoid organs**: the spleen (filters blood, removes old red cells, contains lymphocytes), thymus (where T cells mature, mainly in childhood), tonsils and gut-associated lymphoid tissue.
D: nurs-lymph-pathway
H: Functions
- **Fluid return**: several litres of fluid a day leave the capillaries and aren't reabsorbed directly; the lymphatics return it to the circulation.
- **Fat absorption**: lacteals in the small intestine absorb fats.
- **Immunity**: antigens are filtered and presented to lymphocytes in the nodes.
D: bio-tissue-fluid-al
H: In practice
- **Swollen, tender lymph nodes** often show a nearby infection; hard, painless, enlarging nodes need medical assessment because they can indicate cancer.
- Cancer can spread through lymph, so nodes may be removed or treated, for example in breast cancer.
- **Lymphoedema** is swelling from impaired lymph drainage, after surgery or radiotherapy that affects nodes, or from congenital causes. Skin care, compression and avoiding injury to the affected limb help; cellulitis is a common complication.
- People without a functioning **spleen** are at higher risk of serious infection and usually need extra vaccines and sometimes antibiotics.
K: Lymphatics return fluid, absorb fat and carry immune cells; damage causes lymphoedema and infection risk.
!: Assuming a swollen limb after breast cancer treatment is a minor problem. Lymphoedema is lifelong and needs specialist management and skin care.
T: Lymph | Excess tissue fluid collected by lymphatic vessels
T: Lymph node | A small organ along lymphatic vessels that filters lymph and contains lymphocytes
T: Lymphoedema | Swelling caused by impaired lymphatic drainage
SUM: The lymphatic system returns fluid, absorbs fat and supports immunity.
SUM: Nodes filter lymph; the spleen filters blood.
SUM: Lymphoedema and loss of the spleen create lasting risks that need managing.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Tortora GJ, Derrickson B, Principles of Anatomy and Physiology, 16th edition, Wiley | secondary | 2021
Q: What is lymph? | Excess tissue fluid collected by lymphatic vessels.
Q: Where do T lymphocytes mature? | In the thymus.
M1#nursing-u02-21-q1@2: Which is a function of the lymphatic system? | Returning excess tissue fluid to the blood | Producing bile for the digestion of fats | Pumping deoxygenated blood to the lungs | Making red blood cells in the spleen | Lymphatic vessels collect fluid that leaks from capillaries and return it to the circulation.
M2#nursing-u02-21-q2@3: A patient has had axillary lymph nodes removed during breast cancer surgery. What is she at risk of in that arm? | Lymphoedema | Increased lymph drainage | Low blood glucose | Bone fracture only | Removing nodes impairs drainage from the arm, which can cause lymphoedema.
M2#nursing-u02-21-q3@3: Why do people who have had their spleen removed need extra protection against infection? | The spleen filters blood and helps fight certain bacteria | The spleen makes all antibodies | The spleen produces red blood cells in adults | The spleen controls body temperature | Loss of splenic filtering increases the risk of severe infection from encapsulated bacteria, so vaccines and sometimes antibiotics are needed.
MATCH1#nursing-u02-21-q4@1: Match each lymphoid organ to its role. | Spleen = Filters blood and removes old red cells ; Thymus = T cell maturation ; Lymph nodes = Filter lymph ; Lacteals = Absorb fats | Each part of the lymphatic system has a distinct role.

## Fluid balance
S: Water makes up about 60% of an adult's body weight, divided between the cells, the tissues and the blood. Keeping fluid intake and losses in balance is vital, and nurses detect and record imbalances daily.
O: Describe the body fluid compartments and how fluid moves between them
O: Identify sources of fluid intake and output, including insensible losses
O: Recognise the signs of dehydration and fluid overload
PRE: Blood and circulation
H: Fluid compartments
- **Intracellular fluid** (inside cells): about two-thirds of body water.
- **Extracellular fluid**: about one-third, made up of **interstitial fluid** (between cells) and **plasma** (in the blood).
- Water moves between compartments by **osmosis**, following solutes such as sodium; it moves across capillary walls according to blood pressure and plasma proteins.
- Body water is a higher proportion in infants and lower in older adults and people with more body fat.
H: Intake and output
- **Intake**: drinks, food and water made by metabolism; plus IV fluids and enteral feeds in hospital.
- **Output**: urine, faeces, sweat, and **insensible losses** from the skin and breath (about 500–1,000 mL a day in adults, more with fever, fast breathing or burns), plus vomit, drains, wound losses and stomas.
H: Control
P: Thirst (from the hypothalamus), **ADH** (water reabsorption in the kidneys) and **aldosterone** (sodium and water retention) keep fluid balance stable. Older people have a reduced sense of thirst and may be unable to drink without help, so they are at particular risk of dehydration.
D: bio-gcse-adh-feedback
H: Recognising imbalance
- **Dehydration and hypovolaemia**: thirst, dry mouth, reduced and concentrated urine, tachycardia, low blood pressure, prolonged capillary refill, confusion, weight loss.
- **Fluid overload**: oedema, breathlessness, crackles in the lungs, raised jugular venous pressure, weight gain.
- Daily weights, accurate fluid charts, observations and blood results together give the best picture.
K: Fluid moves between cell, tissue and blood compartments; balance intake against all losses, and look for signs of both dehydration and overload.
!: Forgetting insensible losses. A feverish, breathless patient can lose much more fluid than the chart shows.
T: Insensible losses | Fluid lost through the skin and breath that can't easily be measured
T: Intracellular fluid | Fluid inside cells, about two-thirds of total body water
T: Hypovolaemia | Reduced circulating blood volume
SUM: About two-thirds of body water is inside cells; the rest is interstitial fluid and plasma.
SUM: Thirst, ADH and aldosterone control balance; older people are at higher risk of dehydration.
SUM: Use fluid charts, weights, observations and blood tests together.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: NICE CG174, Intravenous fluid therapy in adults in hospital | guidance | 2017 | https://www.nice.org.uk/guidance/cg174
Q: What proportion of body water is intracellular? | About two-thirds.
Q: Give three examples of insensible fluid losses. | Evaporation from the skin, water vapour in breath, and increased losses with fever or rapid breathing.
M1#nursing-u02-22-q1@1: Which fluid compartment holds the most body water? | Intracellular fluid | Plasma | Interstitial fluid | Lymph | About two-thirds of body water is inside cells.
M2#nursing-u02-22-q2@3: Which set of findings suggests fluid overload? | Ankle oedema, crackles in the lungs and rapid weight gain | Dry mouth, low urine output and a rising heart rate | Thirst, concentrated urine and a raised sodium level | Sunken eyes, low blood pressure and poor skin turgor | Excess fluid shows as oedema, lung crackles and weight gain; the other options suggest dehydration.
M3#nursing-u02-22-q3@2,3: A febrile patient breathing at 28 breaths a minute has a fluid chart showing intake equal to urine output. What should the nurse consider? | Insensible losses are increased, so the patient may be in negative balance | The patient is definitely in perfect balance | The chart shows the patient is at risk of fluid overload | Fever and fast breathing reduce fluid losses, so the patient is in positive balance | Fever and tachypnoea increase losses from the skin and lungs that the chart doesn't capture.
TF2#nursing-u02-22-q4@2: Older adults have a reduced sense of thirst, which increases their risk of dehydration. | True | The thirst response weakens with age, so older people may not drink enough unless prompted and helped.

## Electrolytes
S: Electrolytes are charged particles dissolved in body fluids, such as sodium, potassium, calcium and magnesium. They control fluid distribution, nerve and muscle function and heart rhythm, so imbalances can be dangerous.
O: Describe the main roles of sodium, potassium, calcium and magnesium
O: State typical adult reference ranges and recognise that laboratories set their own
O: Relate electrolyte imbalances to clinical signs and risks
PRE: Fluid balance
H: Sodium
- The main **extracellular** electrolyte; determines where water goes.
- Typical adult reference range about **135–145 mmol/L**.
- **Hyponatraemia** (low): confusion, headache, nausea, seizures; caused by diuretics, vomiting, some medicines, excess water or hormonal causes. Correcting it too quickly can cause brain injury, so treatment is specialist-led.
- **Hypernatraemia** (high): usually water loss, with thirst, confusion and lethargy.
H: Potassium
- The main **intracellular** electrolyte; essential for nerve and muscle function, especially the heart.
- Typical adult reference range about **3.5–5.3 mmol/L** (some laboratories use slightly different limits).
- **Hypokalaemia**: weakness, cramps, constipation, arrhythmias; caused by diuretics, vomiting and diarrhoea.
- **Hyperkalaemia**: can cause dangerous arrhythmias and cardiac arrest, often with few symptoms; caused by kidney injury, some medicines (such as ACE inhibitors and potassium-sparing diuretics), and also falsely by a haemolysed sample.
- Concentrated potassium for IV use is a high-risk medicine, stored and given under strict controls.
D: nurs-sodium-potassium
H: Calcium and magnesium
- **Calcium**: bones, muscle contraction, nerve function and clotting. Low calcium causes tingling and muscle spasms; high calcium causes thirst, constipation, confusion and abdominal pain.
- **Magnesium**: works with potassium and calcium; low magnesium makes low potassium hard to correct and increases arrhythmia risk.
H: In practice
P: Reference ranges vary between laboratories, and values outside them must be reported according to local policy. A very abnormal potassium result is an emergency, even if the patient looks well. Watch for causes: vomiting, diarrhoea, diuretics, kidney injury and IV fluids.
K: Sodium follows water outside cells; potassium is inside cells and controls heart rhythm. Abnormal potassium can kill without warning.
!: Ignoring a high potassium result because the patient seems well. Hyperkalaemia often has no symptoms before an arrhythmia.
T: Electrolyte | A substance that dissolves into charged particles (ions) in body fluids
T: Hyperkalaemia | A raised blood potassium level, which can cause life-threatening arrhythmias
T: Hyponatraemia | A low blood sodium level
SUM: Sodium mainly controls fluid distribution; potassium mainly controls nerve, muscle and heart function.
SUM: Typical ranges: sodium about 135–145 mmol/L; potassium about 3.5–5.3 mmol/L; use your laboratory's ranges.
SUM: Report abnormal results promptly, especially potassium.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Royal College of Pathologists, Pathology harmony: harmonised reference intervals for adult clinical biochemistry | guidance | 2011 | https://www.rcpath.org/
SRC: UK Kidney Association, Clinical practice guideline: treatment of acute hyperkalaemia in adults | guidance | 2023 | https://ukkidney.org/
Q: What is the typical adult reference range for serum sodium? | About 135–145 mmol/L (laboratory ranges vary).
Q: Why is hyperkalaemia dangerous? | It can cause life-threatening cardiac arrhythmias, often without warning symptoms.
M1#nursing-u02-23-q1@1: Which electrolyte is found mainly inside cells? | Potassium | Sodium | Chloride | Bicarbonate | Potassium is the main intracellular ion; sodium is the main extracellular ion.
M2#nursing-u02-23-q2@3: A patient taking a loop diuretic develops muscle weakness and cramps. Which electrolyte imbalance is most likely? | Hypokalaemia | Hyperkalaemia | Hypernatraemia | Hypercalcaemia | Loop diuretics increase potassium loss in the urine, causing low potassium.
M3#nursing-u02-23-q3@3: A patient with acute kidney injury has a potassium result of 6.8 mmol/L but says they feel fine. What should the nurse do? | Treat it as an emergency: inform the medical team immediately per local policy | Wait for symptoms before reporting | Repeat the blood test at the next routine round before telling anyone | Encourage oral fluids and recheck when the patient has symptoms | Severe hyperkalaemia can cause cardiac arrest without symptoms; it needs urgent review, an ECG and treatment.
MATCH2#nursing-u02-23-q4@3: Match each imbalance to a typical sign. | Hyponatraemia = Confusion ; Hypokalaemia = Muscle weakness ; Hypocalcaemia = Tingling and muscle spasms ; Hypercalcaemia = Thirst and constipation | Recognising patterns helps you report concerns, though blood tests confirm them.

## Acid-base balance
S: Acid-base balance keeps the blood pH within a narrow range, about 7.35–7.45. The lungs and kidneys work together to achieve this, and disturbances are common in serious illness.
O: Explain pH and the role of buffers, the lungs and the kidneys
O: Distinguish respiratory from metabolic acidosis and alkalosis
O: Relate acid-base disturbances to clinical situations
PRE: Gas exchange
H: pH and why it matters
P: pH measures hydrogen ion concentration: a lower pH means more acid. Blood is slightly alkaline, normally about **7.35–7.45**. Outside this range, enzymes and cells don't work properly; severe acidosis depresses the heart and brain.
H: Three lines of defence
- **Buffers** act within seconds: the **bicarbonate** buffer system mops up hydrogen ions.
- **Lungs** act within minutes: breathing faster and deeper blows off **carbon dioxide** (an acid in solution); breathing slower retains it.
- **Kidneys** act over hours to days: excreting hydrogen ions and reabsorbing or making bicarbonate.
D: nurs-ph-defences
H: Four basic disturbances
- **Respiratory acidosis**: carbon dioxide retained by under-breathing (opioid toxicity, exhaustion, severe COPD).
- **Respiratory alkalosis**: carbon dioxide blown off by over-breathing (anxiety, pain, early sepsis, pulmonary embolism).
- **Metabolic acidosis**: acid gained or bicarbonate lost (diabetic ketoacidosis, lactic acidosis in shock or sepsis, kidney failure, severe diarrhoea).
- **Metabolic alkalosis**: acid lost or bicarbonate gained (prolonged vomiting, some diuretics).
D: nurs-acid-base-disturbances
H: Compensation
P: The system not causing the problem tries to correct it. In metabolic acidosis, the lungs compensate by deep, fast breathing (in diabetic ketoacidosis this is called Kussmaul breathing). A fast respiratory rate can therefore be a sign of a metabolic problem, not only a lung one. Arterial or venous blood gases measure pH, carbon dioxide, bicarbonate and lactate; interpreting them is a skill developed with further training.
K: The lungs control carbon dioxide and the kidneys control bicarbonate; a rapid respiratory rate may be compensating for metabolic acidosis.
!: Assuming fast breathing always means a chest problem. It may be compensation for acidosis, as in sepsis or diabetic ketoacidosis.
T: pH | A measure of hydrogen ion concentration; blood pH is normally about 7.35–7.45
T: Buffer | A substance that limits changes in pH by taking up or releasing hydrogen ions
T: Acidosis | A process that lowers blood pH below normal
SUM: Normal blood pH is about 7.35–7.45.
SUM: Buffers act in seconds, the lungs in minutes, the kidneys over hours to days.
SUM: Disturbances are respiratory or metabolic, and the other system compensates.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: Tortora GJ, Derrickson B, Principles of Anatomy and Physiology, 16th edition, Wiley | secondary | 2021
Q: What is the normal range of blood pH? | About 7.35–7.45.
Q: How do the lungs correct a metabolic acidosis? | By breathing faster and deeper to blow off carbon dioxide.
M1#nursing-u02-24-q1@1: Which organ adjusts blood pH within minutes by changing carbon dioxide levels? | The lungs | The kidneys | The liver | The skin | Breathing changes the amount of carbon dioxide retained or blown off, altering pH quickly.
M2#nursing-u02-24-q2@2: A patient with opioid toxicity has a respiratory rate of 6. Which disturbance is most likely? | Respiratory acidosis | Respiratory alkalosis | Metabolic alkalosis | No acid-base change | Slow breathing retains carbon dioxide, which forms acid in the blood.
M3#nursing-u02-24-q3@3: A patient with type 1 diabetes is breathing deeply and rapidly, has abdominal pain and ketones in the blood. Why are they breathing this way? | To blow off carbon dioxide and compensate for metabolic acidosis | Because they have developed a primary chest infection with sepsis | To retain carbon dioxide and correct a metabolic alkalosis | Because their blood pH is too high and needs bringing down | Ketoacidosis is a metabolic acidosis; deep, rapid (Kussmaul) breathing is respiratory compensation. This is an emergency.
MATCH2#nursing-u02-24-q4@2: Match each cause to the disturbance it produces. | Prolonged vomiting = Metabolic alkalosis ; Hyperventilation from anxiety = Respiratory alkalosis ; Septic shock with lactate = Metabolic acidosis ; Exhaustion in severe COPD = Respiratory acidosis | Identifying the cause shows which system started the problem.

## Temperature regulation
S: The body keeps its core temperature close to 37°C by balancing heat production and heat loss. Temperature is a routine observation, and both high and low values can signal serious illness.
O: Explain how the hypothalamus regulates body temperature
O: Describe the mechanisms of heat production and heat loss
O: Relate temperature changes to fever, hypothermia and hyperthermia and their nursing implications
PRE: Homeostasis
H: Control
P: The **hypothalamus** acts as the thermostat. It receives information from temperature receptors in the skin and core and triggers responses to keep core temperature in the normal range (typically about 36.0–37.5°C, varying with the site measured, time of day, age and individual).
D: bio-thermoregulation
H: Heat production and loss
- **Production**: metabolism (especially in the liver and muscles), muscle activity and shivering; in infants, brown fat.
- **Loss**: **radiation** (heat given off to cooler surroundings), **conduction** (to objects in contact), **convection** (to moving air) and **evaporation** (of sweat).
- To conserve heat: vasoconstriction in the skin, shivering, behaviour (adding clothes). To lose heat: vasodilation and sweating.
H: Fever, hyperthermia and hypothermia
- **Fever (pyrexia)**: chemicals released in infection reset the hypothalamic set point higher; the person shivers and feels cold while temperature rises (rigors), then sweats as it falls.
- **Hyperthermia**: temperature rises without a set-point change, from heat exposure, exercise or some medicines; heat stroke is an emergency.
- **Hypothermia**: core temperature below 35°C; older people, infants, people after surgery and those with sepsis are at risk. It slows the heart and brain and impairs clotting.
H: In practice
P: Use the same site and method consistently and record accurately. A low temperature can be as significant as a high one, especially in sepsis, older people and neonates. Newborns lose heat quickly through their large surface area, so keep them warm and dry. Keep patients warm during and after surgery to reduce complications.
K: The hypothalamus balances heat production against loss by radiation, conduction, convection and evaporation; both high and low temperatures need attention.
!: Being reassured by a low temperature in an unwell patient. Hypothermia can be a sign of sepsis.
T: Pyrexia | A raised body temperature due to a higher hypothalamic set point, usually from infection
T: Hypothermia | A core body temperature below 35°C
T: Evaporation | Heat loss as water (sweat) turns to vapour on the skin
SUM: The hypothalamus controls temperature through heat production and heat loss.
SUM: Heat is lost by radiation, conduction, convection and evaporation.
SUM: Fever, hyperthermia and hypothermia have different causes; low temperatures can signal sepsis.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: NICE CG65, Hypothermia: prevention and management in adults having surgery | guidance | 2016 | https://www.nice.org.uk/guidance/cg65
SRC: NICE NG143, Fever in under 5s: assessment and initial management | guidance | 2021 | https://www.nice.org.uk/guidance/ng143
Q: Which part of the brain regulates body temperature? | The hypothalamus.
Q: What core temperature defines hypothermia? | Below 35°C.
M1#nursing-u02-25-q1@2: A patient is sweating heavily. By which mechanism is heat mainly being lost? | Evaporation | Conduction | Shivering | Vasoconstriction | Heat is used to turn sweat into vapour, cooling the skin.
M2#nursing-u02-25-q2@3: A patient with an infection is shivering, feels cold and has a rising temperature. What is happening? | The hypothalamic set point has been raised, so the body is producing and conserving heat | The patient is becoming hypothermic and needs active cooling stopped | The patient is losing heat by evaporation | The hypothalamus has stopped regulating temperature altogether | In fever, the set point rises; the body feels cold and shivers until the new set point is reached.
M2#nursing-u02-25-q3@3: Why are newborn babies at particular risk of losing heat? | They have a large surface area relative to their body size | They have more insulating subcutaneous fat than adults | They can shiver strongly, which uses up heat reserves | Their hypothalamus sets body temperature too high | A large surface area and thin skin mean rapid heat loss, so babies must be kept warm and dry.
MS2#nursing-u02-25-q4@2: Which of these are ways the body loses heat? | Radiation ; Convection ; Evaporation | Shivering ; Vasoconstriction | Shivering and vasoconstriction produce and conserve heat rather than losing it.

## Pain physiology
S: Pain is an unpleasant sensory and emotional experience associated with actual or potential tissue damage. Understanding how pain is produced, transmitted and modulated helps nurses assess it properly and explain why different treatments work.
O: Describe how pain signals are detected, transmitted and perceived
O: Distinguish nociceptive, neuropathic and nociplastic pain, and acute from chronic pain
O: Relate pain physiology to assessment and the action of analgesics
PRE: Nervous system
H: From injury to perception
- **Transduction**: nociceptors in tissues respond to harmful heat, pressure or chemicals released by damage and inflammation (such as prostaglandins and bradykinin).
- **Transmission**: signals travel along nerve fibres (fast A-delta fibres for sharp, well-localised pain; slower C fibres for dull, aching pain) to the spinal cord and up to the brain.
- **Perception**: the brain interprets the signal as pain, shaped by attention, emotion, memory, culture and expectations.
- **Modulation**: the brain and spinal cord can dampen or amplify signals, for example through the body's own opioids (endorphins). This is the basis of the **gate control** idea, and why distraction, touch and reassurance can help.
D: nurs-pain-pathway
H: Types of pain
- **Nociceptive**: from tissue damage or inflammation (a fracture, a surgical wound).
- **Neuropathic**: from damage to the nervous system itself; often burning, shooting or electric, with numbness or tingling (diabetic neuropathy, shingles, nerve injury).
- **Nociplastic**: from altered pain processing without clear tissue or nerve damage (as in fibromyalgia).
- **Acute pain** has a clear cause and usually resolves; **chronic pain** persists beyond normal healing (often defined as more than three months) and affects mood, sleep and function.
D: nurs-pain-types
H: Why it matters for treatment
- **NSAIDs** reduce prostaglandin production at the site of injury.
- **Opioids** act on opioid receptors in the spinal cord and brain.
- **Local anaesthetics** block nerve conduction.
- Some **antidepressants and anticonvulsants** are used for neuropathic pain, because they act on nerve signalling.
P: Pain is whatever the person says it is: assess it regularly with a validated tool suited to the person (numerical scales, faces scales for children, observational tools such as Abbey for people who can't report pain), and reassess after giving analgesia.
K: Pain is detected by nociceptors, transmitted to the brain and modulated on the way; its type guides treatment, and the person's report is the best measure.
!: Assuming someone who looks comfortable isn't in pain. People express pain differently; ask, and use observational tools if they can't tell you.
T: Nociceptor | A sensory receptor that responds to potentially harmful stimuli
T: Neuropathic pain | Pain caused by damage to or disease of the nervous system
T: Chronic pain | Pain that persists beyond normal tissue healing, often defined as more than three months
SUM: Pain involves transduction, transmission, perception and modulation.
SUM: Nociceptive, neuropathic and nociplastic pain have different mechanisms and treatments.
SUM: Assess pain regularly with a suitable tool and believe the person's report.
SRC: International Association for the Study of Pain, Revised definition of pain | primary | 2020 | https://www.iasp-pain.org/
SRC: NICE NG193, Chronic pain (primary and secondary) in over 16s: assessment of all chronic pain and management of chronic primary pain | guidance | 2021 | https://www.nice.org.uk/guidance/ng193
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
Q: What is a nociceptor? | A sensory receptor that responds to potentially harmful stimuli.
Q: How do NSAIDs reduce pain? | By reducing prostaglandin production at the site of injury and inflammation.
M1#nursing-u02-26-q1@1: Which nerve fibres carry sharp, well-localised pain quickly? | A-delta fibres | C fibres | Motor neurones | Autonomic fibres | Myelinated A-delta fibres conduct fast, sharp pain; unmyelinated C fibres carry slower, dull pain.
M2#nursing-u02-26-q2@2: A patient with diabetes describes burning, shooting pain and numbness in both feet. What type of pain is this most likely to be? | Neuropathic | Nociceptive from a fracture | Acute post-operative | Referred cardiac pain | Burning, shooting pain with numbness suggests nerve damage, which is neuropathic pain.
M3#nursing-u02-26-q3@3: A man with advanced dementia, who can't describe pain, grimaces and pulls away when his hip is moved. What should the nurse do? | Use an observational pain tool, treat as likely pain and reassess after analgesia | Assume he isn't in pain because he hasn't said so | Record that he is uncooperative with moving and avoid repositioning him | Wait until he can describe the pain before giving analgesia | People who can't report pain need observational assessment; grimacing and guarding are pain behaviours.
SEQ2#nursing-u02-26-q4@1: Put the stages of pain processing in order. | Transduction ; Transmission ; Perception | Nociceptors convert the stimulus (transduction), nerves carry it (transmission), and the brain interprets it (perception); modulation can act along the way.

## Age-related physiological changes
S: The body changes across the lifespan, from infancy to older age. Knowing what is typical at each stage helps nurses interpret observations, adjust care and avoid mistaking illness for "just ageing".
O: Describe key physiological differences in infants and children compared with adults
O: Describe the main physiological changes with older age
O: Distinguish normal ageing from signs of illness and adjust care accordingly
PRE: Homeostasis
H: Infants and children
- **Higher normal heart and respiratory rates**, falling with age; children's observations are scored with age-specific charts.
- **Airways** are narrow, so small amounts of swelling or secretions can cause significant obstruction.
- **Larger surface area to body weight**: faster heat and fluid loss.
- **Higher proportion of body water** and immature kidneys: dehydration develops quickly.
- Children often **compensate well** and then deteriorate suddenly; a rising heart rate and breathing rate are important early signs.
- Medicine doses are usually calculated by weight or age.
D: nurs-children-differences
H: Older age
- **Cardiovascular**: stiffer arteries (higher systolic pressure), reduced cardiac reserve, more postural hypotension.
- **Respiratory**: reduced lung elasticity and cough reflex; higher risk of pneumonia.
- **Renal**: lower kidney function, so many medicines accumulate; reduced thirst.
- **Musculoskeletal**: loss of muscle (sarcopenia) and bone density.
- **Skin**: thinner, drier and slower to heal.
- **Nervous system**: slower reaction times, altered sleep; dementia is **not** a normal part of ageing.
- **Immune**: reduced response, so infections may present atypically (confusion, falls, reduced mobility) and fever may be absent.
D: nurs-older-age-changes
H: Normal ageing or illness?
P: New confusion, falls, incontinence or loss of mobility are not "just age" and need assessment for a cause, such as infection, medicines, dehydration or constipation. Frailty describes reduced reserve across systems, so minor stressors cause major decline. Medicines review is important because of altered metabolism and kidney function.
K: Children have faster rates, narrower airways and less reserve against fluid loss; older people have reduced reserve and atypical presentations. Neither group should be assessed against adult norms alone.
!: Attributing new confusion in an older person to dementia or old age. It may be delirium, which is often caused by treatable illness.
T: Frailty | A state of reduced physiological reserve across several systems, increasing vulnerability to minor stressors
T: Postural hypotension | A drop in blood pressure on standing, increasing falls risk
T: Delirium | An acute, fluctuating disturbance of attention and awareness, usually caused by illness or medicines
SUM: Children have different normal ranges, narrow airways and compensate then deteriorate quickly.
SUM: Ageing reduces reserve in every system and changes how illness presents.
SUM: New confusion, falls or immobility need assessment, not acceptance.
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
SRC: NICE CG103, Delirium: prevention, diagnosis and management in hospital and long-term care | guidance | 2023 | https://www.nice.org.uk/guidance/cg103
SRC: NHS England, Paediatric early warning score (PEWS) for inpatient settings, national system | guidance | 2023 | https://www.england.nhs.uk/
Q: Why do children become dehydrated more quickly than adults? | A higher proportion of body water, a larger surface area for their size and immature kidneys.
Q: Is dementia a normal part of ageing? | No.
M1#nursing-u02-27-q1@1: Compared with adults, what is typical of normal observations in infants? | Higher heart and respiratory rates | Lower heart and respiratory rates | Identical values to adults | Higher blood pressure | Normal heart and breathing rates are higher in infants and fall with age, so age-specific charts are used.
M2#nursing-u02-27-q2@2: Why may an older person's infection present as a fall or new confusion rather than a fever? | Reduced immune and thermoregulatory responses alter how illness presents | Older people rarely get infections, so a fall is more likely to be the cause | Falls in older people are always caused by an infection of some kind | Fever is more common and higher in older people, so it is easily missed | Atypical presentation is common in older age; a fall or confusion can be the first sign of infection.
M3#nursing-u02-27-q3@3: An 88-year-old woman becomes acutely confused over a day. Her family says she was "sharp as a tack" last week. What is the most appropriate response? | Treat it as possible delirium and assess for causes such as infection, medicines, dehydration and constipation | Accept the change as part of normal ageing and continue her usual care plan, monitoring for a week | Assume she has developed dementia and refer her to a memory clinic for a cognitive assessment | Give sedation to settle her overnight and reassess her confusion when she is calmer tomorrow | Acute change in cognition suggests delirium, a medical problem that needs a search for the cause.
MATCH1#nursing-u02-27-q4@1: Match each group to a typical physiological feature. | Infant = Faster heart and respiratory rates ; Child = Narrow airways easily obstructed ; Older adult = Reduced kidney function | Each age group has features that change how you assess and care.

## Cellular pathology
S: Cellular pathology is the study of how cells respond to injury and disease. It explains inflammation, healing, cell death and cancer, which underlie most of the conditions nurses care for.
O: Describe how cells adapt to stress
O: Distinguish reversible injury, necrosis and apoptosis
O: Explain the basic features of neoplasia and the difference between benign and malignant tumours
PRE: Cells and tissues
H: Cell adaptations
- **Hypertrophy**: cells enlarge (the heart muscle in long-standing high blood pressure).
- **Hyperplasia**: cells multiply (the endometrium in each cycle; prostate enlargement).
- **Atrophy**: cells shrink (muscle in immobility).
- **Metaplasia**: one cell type replaced by another (airway lining in smokers); can precede cancer.
D: nurs-cell-adaptations
H: Injury and death
- Causes: lack of oxygen (**ischaemia** and hypoxia), toxins, infection, physical damage, immune reactions, nutritional deficiency.
- **Reversible injury**: cells swell but recover if the cause is removed quickly.
- **Necrosis**: uncontrolled cell death that causes inflammation (a heart attack, gangrene, a pressure ulcer).
- **Apoptosis**: programmed, orderly cell death without inflammation; it removes old or damaged cells and its failure contributes to cancer.
H: Healing and repair
P: Tissue heals by **regeneration** (replacing like with like, in tissues that can divide) or **repair** with scar tissue. Healing passes through haemostasis, inflammation, proliferation (granulation tissue) and maturation. Poor blood supply, infection, malnutrition, diabetes, smoking and some medicines slow it.
D: nurs-healing-phases
H: Neoplasia
- A **neoplasm** (tumour) is abnormal, uncontrolled growth of cells from genetic changes.
- **Benign** tumours grow slowly, are well-defined and don't invade or spread, though they can still cause harm by pressure.
- **Malignant** tumours (cancers) invade surrounding tissue and can **metastasise** through blood or lymph.
- Cancers are named by tissue of origin, for example **carcinoma** (epithelium) and **sarcoma** (connective tissue).
D: bio-tumour-types-al
K: Cells adapt, recover, or die by necrosis or apoptosis; malignant tumours invade and spread, benign ones don't.
!: Assuming "benign" means harmless. Benign tumours can still cause serious harm by pressing on structures, such as in the brain.
T: Necrosis | Uncontrolled cell death that provokes inflammation
T: Apoptosis | Programmed, orderly cell death without inflammation
T: Metastasis | Spread of a malignant tumour to distant sites through blood or lymph
SUM: Cells adapt by hypertrophy, hyperplasia, atrophy and metaplasia.
SUM: Necrosis is uncontrolled and inflammatory; apoptosis is programmed and tidy.
SUM: Malignant tumours invade and metastasise; benign tumours don't.
SRC: Kumar V, Abbas AK, Aster JC, Robbins and Kumar Basic Pathology, 11th edition, Elsevier | secondary | 2023
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
Q: What is the difference between necrosis and apoptosis? | Necrosis is uncontrolled cell death causing inflammation; apoptosis is programmed cell death without inflammation.
Q: What is metastasis? | Spread of a malignant tumour to distant sites through blood or lymph.
M1#nursing-u02-28-q1@1: Enlargement of heart muscle cells in long-standing high blood pressure is an example of what? | Hypertrophy | Atrophy | Metaplasia | Apoptosis | The cells enlarge to cope with the increased workload, which is hypertrophy.
M2#nursing-u02-28-q2@2: A blocked coronary artery causes death of heart muscle cells. What type of cell death is this? | Necrosis | Apoptosis | Hyperplasia | Regeneration | Ischaemia causes uncontrolled cell death with inflammation, which is necrosis.
M2#nursing-u02-28-q3@3: Which feature distinguishes a malignant tumour from a benign one? | It invades surrounding tissue and can metastasise | It always grows faster than any benign tumour | It is always painful | It never causes symptoms | Invasion and the ability to spread define malignancy.
TF2#nursing-u02-28-q4@1: Metaplasia in the airways of people who smoke can be a step towards cancer. | True | Metaplasia is an adaptation, but persistent irritation can lead to further changes and cancer.

## Microbiology
S: Microbiology is the study of micro-organisms: bacteria, viruses, fungi, protozoa and parasites, and agents such as prions. Understanding them underpins infection prevention, antimicrobial use and the care of people with infections.
O: Describe the main types of micro-organisms and their features
O: Explain the chain of infection and how it can be broken
O: Explain antimicrobial resistance and the nurse's role in antimicrobial stewardship
PRE: Immune system
H: Types of micro-organism
- **Bacteria**: single cells without a nucleus; described by shape and Gram staining (Gram-positive, such as *Staphylococcus aureus*; Gram-negative, such as *Escherichia coli*). Some form **spores** (such as *Clostridioides difficile*) that survive alcohol and many disinfectants.
- **Viruses**: much smaller; can only reproduce inside host cells; not affected by antibiotics (influenza, norovirus, SARS-CoV-2).
- **Fungi**: yeasts (such as *Candida*) and moulds; cause infections especially in immunosuppressed people.
- **Protozoa and parasites**: such as *Plasmodium* (malaria), worms, scabies mites and head lice.
- The body carries a normal **microbiome**, which protects against harmful organisms; antibiotics disturb it.
D: bio-gram-walls
H: The chain of infection
P: Infection spreads through a chain: **infectious agent**, **reservoir** (where it lives), **portal of exit**, **mode of transmission** (contact, droplet, airborne, blood-borne, faecal-oral), **portal of entry**, and a **susceptible host**. Breaking any link prevents infection: hand hygiene and cleaning break transmission; aseptic technique protects portals of entry; vaccination reduces susceptibility.
H: Antimicrobial resistance
- Micro-organisms evolve to survive antimicrobials, especially when these are overused or misused.
- Resistant organisms include **MRSA** and Gram-negative bacteria producing enzymes that inactivate antibiotics (such as ESBL and carbapenemase producers).
- **Antimicrobial stewardship** means using the right antimicrobial, at the right dose, for the right duration, only when needed. Nurses contribute by taking specimens before antibiotics start where possible, giving doses on time, prompting review at 48–72 hours, and educating patients.
K: Know the organism type to understand its spread and treatment; break the chain of infection; use antimicrobials wisely.
!: Expecting antibiotics to treat a viral infection. They don't, and unnecessary use drives resistance.
T: Gram stain | A laboratory stain that divides bacteria into Gram-positive and Gram-negative by cell wall type
T: Chain of infection | The six links through which infection spreads: agent, reservoir, portal of exit, transmission, portal of entry, susceptible host
T: Antimicrobial stewardship | Coordinated actions to use antimicrobials appropriately and reduce resistance
SUM: Bacteria, viruses, fungi, protozoa and parasites differ in structure, spread and treatment.
SUM: Breaking any link in the chain of infection prevents spread.
SUM: Antimicrobial resistance is a major threat; stewardship is everyone's responsibility.
SRC: UK Health Security Agency, Start smart then focus: antimicrobial stewardship toolkit for inpatient care settings | guidance | 2023 | https://www.gov.uk/government/publications/antimicrobial-stewardship-start-smart-then-focus
SRC: NHS England, National Infection Prevention and Control Manual (NIPCM) for England | guidance | 2022 | https://www.england.nhs.uk/national-infection-prevention-and-control-manual-nipcm-for-england/
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
Q: Can antibiotics treat viral infections? | No. Antibiotics act on bacteria, not viruses.
Q: Name the six links in the chain of infection. | Infectious agent, reservoir, portal of exit, mode of transmission, portal of entry, susceptible host.
M1#nursing-u02-29-q1@1: Which organism forms spores that survive alcohol hand rub? | Clostridioides difficile | Staphylococcus aureus | Candida albicans | Escherichia coli | C. difficile spores resist alcohol; soap and water and appropriate cleaning are needed.
M2#nursing-u02-29-q2@2: Hand hygiene breaks which link in the chain of infection? | Mode of transmission | Reservoir | Susceptible host | Infectious agent | Clean hands stop organisms being carried from one person or surface to another.
M2#nursing-u02-29-q3@3: How can a nurse contribute to antimicrobial stewardship? | Taking cultures before the first dose where possible and prompting review at 48–72 hours | Asking for antibiotics early for coughs and colds to prevent a secondary infection | Continuing every course for at least two weeks to make sure no resistance develops | Changing to a broader antibiotic without consultation if the patient is not improving | Stewardship relies on correct specimens, timely doses, and regular review of the need for and choice of antibiotic.
MATCH1#nursing-u02-29-q4@1: Match each organism to its type. | Staphylococcus aureus = Bacterium ; Norovirus = Virus ; Candida = Fungus ; Plasmodium = Protozoan | Organism type affects transmission, prevention and treatment.

## Genetics and genomics
S: Genetics is the study of individual genes and how traits are inherited; genomics studies the whole genome and how genes interact with each other and the environment. Genomic medicine is now part of routine NHS care, and nurses need to understand its basics.
O: Describe DNA, genes and chromosomes and how genetic information is used
O: Explain the main patterns of inheritance
O: Describe the uses of genomic testing in healthcare and the nurse's role, including consent and confidentiality
PRE: Cells and tissues
H: DNA, genes and chromosomes
- **DNA** is a double helix of paired bases (A with T, C with G); its sequence carries instructions for making proteins.
- A **gene** is a section of DNA coding for a protein or functional molecule.
- DNA is packed into **chromosomes**: humans usually have 23 pairs (46), including one pair of sex chromosomes.
- A **variant** (mutation) is a change in the DNA sequence; many are harmless, some cause disease.
H: Patterns of inheritance
- **Autosomal dominant**: one altered copy is enough; each child of an affected parent has a 1 in 2 chance of inheriting it (for example, Huntington's disease, familial hypercholesterolaemia).
- **Autosomal recessive**: two altered copies are needed; two carrier parents have a 1 in 4 chance with each pregnancy of an affected child (for example, cystic fibrosis, sickle cell disease).
- **X-linked**: genes on the X chromosome; X-linked recessive conditions (such as haemophilia A and Duchenne muscular dystrophy) mostly affect males.
- **Chromosomal**: changes in number or structure (for example, Down syndrome, trisomy 21).
- Many common conditions (heart disease, type 2 diabetes) are **multifactorial**: several genes plus environment.
D: bio-pedigree-recessive
H: Genomics in healthcare
- **Newborn blood spot screening** (heel prick) for conditions such as sickle cell disease and cystic fibrosis.
- **Diagnosis** of rare diseases, and **cancer genomics** to guide targeted treatment.
- **Pharmacogenomics**: genetic differences in how people respond to medicines.
- In England, the NHS Genomic Medicine Service provides testing through a national test directory.
H: The nurse's role
P: Nurses take family histories, recognise patterns that may suggest inherited conditions, support people through testing and results, and refer to genetic services. Genomic results affect relatives too, so consent, confidentiality and sensitive communication are essential. Information shared about one person may reveal risks for family members, so decisions about disclosure follow professional guidance.
K: Genes are inherited in recognisable patterns; genomic testing is now routine in diagnosis and treatment, and needs careful consent and confidentiality.
!: Assuming a "carrier" of a recessive condition is affected. Carriers usually have no symptoms but can pass the variant on.
T: Gene | A section of DNA that codes for a protein or functional molecule
T: Autosomal recessive | Inheritance where two altered copies of a gene are needed to cause the condition
T: Pharmacogenomics | The study of how genetic differences affect responses to medicines
SUM: DNA is organised into genes and 23 pairs of chromosomes.
SUM: Inheritance can be autosomal dominant, autosomal recessive, X-linked, chromosomal or multifactorial.
SUM: Genomic medicine is routine; consent, confidentiality and family implications matter.
SRC: NHS England, NHS Genomic Medicine Service and National Genomic Test Directory | guidance | 2026 | https://www.england.nhs.uk/genomics/
SRC: Health Education England Genomics Education Programme, Genomics in nursing and midwifery resources | secondary | 2023 | https://www.genomicseducation.hee.nhs.uk/
SRC: Waugh A, Grant A, Ross and Wilson Anatomy and Physiology in Health and Illness, 14th edition, Elsevier | secondary | 2022
Q: How many chromosomes do humans usually have? | 46, in 23 pairs.
Q: What is pharmacogenomics? | The study of how genetic differences affect responses to medicines.
M1#nursing-u02-30-q1@1: What is a gene? | A section of DNA that codes for a protein or functional molecule | A whole chromosome carrying all of a person's inherited traits | A single base pair within the DNA double helix of a cell | A protein made in the liver that controls how cells divide | Genes are specific DNA sequences that carry instructions for making proteins.
M2#nursing-u02-30-q2@2: Two parents are both carriers of cystic fibrosis. What is the chance that each child will have the condition? | 1 in 4 | 1 in 2 | 1 in 10 | Certain | In autosomal recessive inheritance, each child of two carriers has a 1 in 4 chance of being affected.
M3#nursing-u02-30-q3@3: A patient tells the nurse she has tested positive for a BRCA gene variant and asks the nurse to tell her sister. What is the most appropriate response? | Discuss the implications, support the patient to share the information herself and refer to genetic services, respecting confidentiality | Phone the sister straight away with the result, since the information is important to her own health and safety | Record the result in her notes, reassure her and take no further action unless she raises it again herself | Reassure her that the result is relevant only to her own health and does not affect her relatives at all | Genomic results affect relatives, but confidentiality applies; support the patient and involve specialist genetic services.
MATCH1#nursing-u02-30-q4@2: Match each condition to its inheritance pattern. | Huntington's disease = Autosomal dominant ; Sickle cell disease = Autosomal recessive ; Haemophilia A = X-linked recessive ; Down syndrome = Chromosomal | Recognising the pattern helps explain risk to families.
`;
