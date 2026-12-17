// SciGradify Medicinal and Pharmaceutical Chemistry (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Introduction to medicinal chemistry
LV: Year 1 · Foundation
S: Medicinal chemistry designs and studies the molecules that become medicines. This lesson explains what the subject covers and how a drug moves from an idea to an approved medicine.
O: Define medicinal chemistry and explain what a drug does
O: Outline the main stages of drug discovery and development
O: Describe the disciplines medicinal chemistry draws on
H: What the subject is
- **Medicinal chemistry** designs, makes and studies compounds that have a useful biological effect.
- A **drug** is a chemical that interacts with a target in the body to produce a therapeutic effect.
- Most drugs are small organic molecules, though some are larger biological molecules.
- The aim is a molecule that is active, selective and safe enough to use.
H: From idea to medicine
- **Target identification**: choose a molecule in the body linked to a disease.
- **Hit discovery**: find compounds that act on the target.
- **Lead optimisation**: improve a promising compound into a candidate.
- **Development and trials**: test safety and effectiveness before approval.
P: Medicinal chemistry sits where organic chemistry, biochemistry and pharmacology meet. The chemist must understand how structure governs reactivity and shape, how molecules bind to proteins, and how the body handles a compound once it is taken. Bringing one new medicine to market typically takes well over a decade and very large investment, and most candidate molecules fail along the way.
X: Where a painkiller fits the pipeline.
> A target is chosen: an enzyme that makes pain signalling molecules.
> Screening finds a compound that blocks the enzyme: a hit.
> The hit is modified over many rounds to improve it: lead optimisation.
> The best candidate enters trials to test whether it is safe and effective.
K: Medicinal chemistry is the design and study of biologically active molecules; a drug acts on a biological target, and development runs from target identification through hit discovery and lead optimisation to clinical trials and approval.
!: Thinking a potent molecule is automatically a usable drug. A drug must also be selective, absorbed, stable and safe, and most potent compounds fail on one of these.
EV: established | The multidisciplinary nature and long timeline of drug development are well documented (Patrick, 2017).
T: Medicinal chemistry | The design, synthesis and study of biologically active compounds
T: Drug | A chemical that acts on a biological target to give a therapeutic effect
T: Candidate | A compound selected from optimisation to enter development and trials
SUM: Medicinal chemistry designs molecules that act on biological targets.
SUM: Development runs from target to hit to lead to candidate to trials.
SUM: A usable drug must be active, selective, well handled by the body and safe.
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
SRC: Rang H. P., Ritter J. M., Flower R. J. and Henderson G., Rang and Dale's Pharmacology, 9th edition, Elsevier | secondary | 2019
Q: What is a drug in medicinal chemistry? | A chemical that interacts with a biological target to produce a therapeutic effect.
Q: What are the broad stages of drug discovery in order? | Target identification, hit discovery, lead optimisation, then development and clinical trials.
M1#chemistry-u18-01-q1@1: What best describes a drug in medicinal chemistry? | A molecule that acts on a biological target to give a therapeutic effect | Any substance that dissolves readily in water and blood | A molecule that is always extracted from a living plant | A catalyst that speeds up reactions in a laboratory flask | A drug works by interacting with a target such as a receptor or enzyme.
M2#chemistry-u18-01-q2@2: During which stage is a promising compound refined to improve its properties? | Lead optimisation | Target identification | Initial screening of a library | Marketing after approval | Lead optimisation improves an active compound into a development candidate.
SEQ1#chemistry-u18-01-q3@2: Put the stages of drug discovery and development in order. | Identify a biological target ; Find hit compounds that act on it ; Optimise a hit into a candidate ; Test the candidate in clinical trials | Each stage narrows many molecules down to one medicine.
M3#chemistry-u18-01-q4@3: Why do so many potent compounds never become medicines? | They often lack selectivity, absorption, stability or safety | Potent compounds are always too expensive to make | Regulators reject every molecule made in a laboratory | A potent compound cannot be patented by its discoverer | Potency alone is not enough; a drug must meet many other requirements.
SA2#chemistry-u18-01-q5@1,3: Explain what medicinal chemistry is and why making a new medicine is difficult. | Medicinal chemistry is the design, synthesis and study of molecules that act on a biological target to give a therapeutic effect. A drug is such a molecule, usually a small organic compound. Development runs from identifying a target, through finding hits and optimising a lead, to a candidate that is tested in trials. It is difficult because a molecule must be active, selective, absorbed, stable and safe at once, so most candidates fail and the process takes many years and large investment. | What medicinal chemistry is ; What a drug does ; Stages of development ; Many requirements at once ; High failure rate

## Drug discovery
LV: Year 1 · Application
S: New drugs come from several routes, from chance observations to large automated screens. This lesson compares the historical and modern ways that starting compounds are found.
O: Describe historical and modern sources of new drugs
O: Compare phenotypic and target-based screening
O: Explain the role of high-throughput screening
H: Where starting points come from
- **Serendipity**: a chance observation, as with the discovery of penicillin.
- **Natural products**: compounds from plants, microbes and marine organisms.
- **Existing drugs**: modifying a known drug or finding a new use for it.
- **Screening**: testing many compounds against a target or a cell system.
H: How screening is done
- **Target-based screening** tests compounds against an isolated target, such as a purified enzyme.
- **Phenotypic screening** tests compounds on cells or organisms and looks for a useful change.
- **High-throughput screening (HTS)** uses robotics to test hundreds of thousands of compounds quickly.
- Active compounds found this way are called **hits**.
P: Target-based screening tells you at once how a compound acts, which makes later design easier, but it assumes the chosen target is the right one. Phenotypic screening can find compounds that work by mechanisms no one predicted, which is powerful, but the mechanism must then be worked out. Modern discovery often combines both, together with natural products and libraries of synthetic compounds, so that no single approach limits what can be found.
X: Choosing an approach for a new antibacterial.
> A purified bacterial enzyme is available: a target-based screen can be set up.
> A library of compounds is tested against it by HTS.
> Alternatively, compounds are tested on live bacteria in a phenotypic screen.
> The phenotypic screen may find compounds acting on targets not yet known.
K: Drugs originate from serendipity, natural products, modification of known drugs and screening; target-based screening tests against an isolated target while phenotypic screening tests on cells, and high-throughput screening tests very large numbers of compounds to find hits.
!: Assuming a hit from screening is ready to use. A hit only shows activity; it must still be confirmed, characterised and improved into a lead.
EV: established | Both target-based and phenotypic screening remain central to modern discovery (Patrick, 2017).
T: Hit | A compound shown to be active in a screen
T: High-throughput screening | Automated testing of very large numbers of compounds
T: Phenotypic screening | Testing compounds on cells or organisms for a useful effect
SUM: Drugs come from chance, nature, known drugs and deliberate screening.
SUM: Target-based screening reveals mechanism; phenotypic screening can find new ones.
SUM: High-throughput screening finds hits among very large compound libraries.
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
SRC: Silverman R. B. and Holladay M. W., The Organic Chemistry of Drug Design and Drug Action, 3rd edition, Academic Press | secondary | 2014
Q: What is a hit? | A compound shown to be active in a screening assay.
Q: How does phenotypic screening differ from target-based screening? | It tests effects on whole cells or organisms rather than on one isolated target.
M1#chemistry-u18-02-q1@1: Which discovery route relies on a chance observation? | Serendipity, as in the discovery of penicillin | High-throughput robotic screening of a library | Deliberate modification of a known drug | Systematic testing against a purified enzyme | Serendipity is discovery through an unexpected observation.
M2#chemistry-u18-02-q2@2: What is the main advantage of target-based screening over phenotypic screening? | The mechanism of action is known from the start | It never needs any follow-up testing at all | It can only be used with natural products | It avoids the need to purify any protein | Knowing the target makes later design and interpretation easier.
MATCH1#chemistry-u18-02-q3@1: Match each discovery route to its description. | Serendipity = Chance observation of an effect ; Natural products = Compounds from living organisms ; Target-based screening = Testing against an isolated target ; Phenotypic screening = Testing on cells or organisms | Each route supplies starting compounds in a different way.
M3#chemistry-u18-02-q4@3: Why might a phenotypic screen find a drug that a target-based screen would miss? | It can detect activity through a mechanism nobody had predicted | It tests far fewer compounds and so is more thorough | It always uses purer protein than target-based screens | It removes the need to confirm any hit afterwards | Testing in a living system can reveal unexpected mechanisms of action.
SA2#chemistry-u18-02-q5@2,3: Compare target-based and phenotypic screening and explain why both are used. | Target-based screening tests compounds against an isolated target such as a purified enzyme, so the mechanism is known immediately and later design is easier, but it assumes the chosen target is the right one. Phenotypic screening tests compounds on cells or organisms and looks for a useful effect, so it can find compounds working by unexpected mechanisms, but the mechanism must then be identified. Using both, often with high-throughput screening, widens the range of starting compounds that can be found. | Target-based method ; Its advantage ; Phenotypic method ; Its advantage ; Why combine them

## Drug targets
LV: Year 1 · Application
S: Most drugs work by binding to a specific biological molecule. This lesson describes the main classes of drug target and how a target is chosen and validated.
O: List the main classes of drug target in the body
O: Explain what makes a target druggable and validated
O: Give examples of drugs acting at each target type
H: Classes of target
- **Receptors**: proteins that receive chemical signals, such as those for adrenaline.
- **Enzymes**: proteins that catalyse reactions and can be inhibited.
- **Ion channels and transporters**: proteins that move ions and molecules across membranes.
- **Nucleic acids**: DNA and RNA, targeted by some anticancer and antiviral drugs.
H: Choosing a target
- A good target is clearly linked to the disease: this is **target validation**.
- A **druggable** target has a site where a small molecule can bind and change its behaviour.
- The target should differ enough from others to allow a selective drug.
- Acting on the target must produce benefit without unacceptable harm.
P: Proteins make up most drug targets because they have well-shaped sites that a molecule can bind and because changing their activity changes a process in the body. Receptors and enzymes together account for a large share of all medicines. Choosing the wrong target is a common reason for failure, so evidence that the target really drives the disease, from genetics or from disease models, is gathered before a programme begins.
X: Matching drugs to targets.
> A beta blocker binds a receptor for adrenaline: the target is a receptor.
> A statin blocks an enzyme that makes cholesterol: the target is an enzyme.
> A local anaesthetic blocks a sodium channel: the target is an ion channel.
> Each drug class is defined by the type of target it acts on.
K: The main drug targets are receptors, enzymes, ion channels and transporters, and nucleic acids, with proteins dominating; a target must be validated as linked to the disease and druggable, meaning a small molecule can bind and alter it selectively.
!: Confusing a receptor with an enzyme. A receptor passes on a signal when a molecule binds; an enzyme catalyses a chemical reaction.
EV: established | Receptors and enzymes account for the majority of established drug targets (Rang et al., 2019).
T: Drug target | The biological molecule a drug binds to produce its effect
T: Target validation | Showing that a chosen target really influences the disease
T: Druggable | Having a site where a small molecule can bind and alter the target
SUM: Targets are mostly proteins: receptors, enzymes, channels and transporters.
SUM: Nucleic acids are targeted by some anticancer and antiviral drugs.
SUM: A target must be validated and druggable before a programme starts.
SRC: Rang H. P., Ritter J. M., Flower R. J. and Henderson G., Rang and Dale's Pharmacology, 9th edition, Elsevier | secondary | 2019
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: What are the four main classes of drug target? | Receptors, enzymes, ion channels and transporters, and nucleic acids.
Q: What does target validation mean? | Showing that the chosen target really drives or influences the disease.
M1#chemistry-u18-03-q1@1: Which class of target does a statin act on? | An enzyme that makes cholesterol | A receptor for adrenaline | A sodium ion channel | A strand of messenger RNA | Statins inhibit an enzyme in the cholesterol synthesis pathway.
M2#chemistry-u18-03-q2@2: Why are proteins the most common drug targets? | They have well-shaped sites that molecules can bind to change a process | They are the only molecules present inside living cells | They cannot be affected by any other class of molecule | They are always much cheaper to purify than nucleic acids | Protein binding sites allow selective small-molecule binding that alters activity.
M3#chemistry-u18-03-q3@3: Why is target validation carried out before a programme begins? | Choosing a target not truly linked to the disease is a common cause of failure | Validation guarantees that a safe and effective drug will be found for the target | It replaces the need for any later clinical trials of the drugs that are found | It is only needed when the target is a nucleic acid rather than a protein | Evidence that the target drives the disease reduces the risk of wasted effort.
MATCH1#chemistry-u18-03-q4@3: Match each drug to the type of target it acts on. | Beta blocker = Receptor ; Statin = Enzyme ; Local anaesthetic = Ion channel ; Some antiviral drugs = Nucleic acid | A drug class is defined by its target type.
SA2#chemistry-u18-03-q5@1,2: Describe the main classes of drug target and explain what makes a target suitable. | The main targets are receptors, which pass on chemical signals; enzymes, which catalyse reactions and can be inhibited; ion channels and transporters, which move substances across membranes; and nucleic acids. Proteins dominate because they have binding sites that let a molecule change a process. A suitable target is validated, meaning there is evidence it drives the disease, and druggable, meaning a small molecule can bind and alter it, and it should allow a selective drug that benefits the patient without unacceptable harm. | Receptors ; Enzymes ; Channels and transporters ; Validation ; Druggability and selectivity

## Structure-activity relationships
LV: Year 1 · Chemical reasoning
S: Changing a molecule's structure changes what it does in the body. This lesson explains how systematically altering structure reveals which parts of a molecule matter for activity.
O: Define a structure-activity relationship
O: Explain how systematic structural change probes activity
O: Distinguish groups essential for binding from the rest of the molecule
H: The core idea
- A **structure-activity relationship (SAR)** links features of a molecule to its biological activity.
- Changing one group at a time shows what each part contributes.
- Some groups are **essential** for activity; removing them abolishes it.
- Other parts can be changed with little effect, or to improve properties.
H: Probing a molecule
- **Binding groups** form the key interactions with the target.
- The **skeleton** or scaffold holds those groups in the right positions.
- Adding, removing or moving a group tests its role.
- Replacing a group with a similar one tests how strict the requirement is.
P: SAR is built by making a series of related compounds and measuring the activity of each. If removing a hydroxyl group destroys activity, that group probably forms an important interaction with the target. If activity survives, the group is not essential and may be changed to improve other properties. Over many compounds a picture forms of which features the target demands and how flexible each requirement is, and this picture guides the next round of design.
X: Reading a simple SAR series.
> A compound with a hydroxyl group is highly active.
> Removing the hydroxyl group abolishes activity: it is essential.
> Moving a methyl group to a new position halves activity: its position matters.
> Replacing a chlorine with fluorine keeps activity: that position tolerates change.
K: A structure-activity relationship links molecular features to activity; by changing one group at a time a chemist finds which binding groups are essential and which parts of the molecule tolerate change, and uses this to guide design.
!: Changing several groups at once. If more than one feature changes, you cannot tell which change caused the difference in activity.
EV: established | Systematic SAR studies underpin rational structural modification of drugs (Patrick, 2017).
T: Structure-activity relationship | The link between a molecule's structure and its biological activity
T: Binding group | A group that forms a key interaction with the target
T: Scaffold | The core framework that holds binding groups in position
SUM: An SAR links structural features to biological activity.
SUM: Changing one group at a time reveals each group's role.
SUM: Essential binding groups cannot be removed without losing activity.
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
SRC: Silverman R. B. and Holladay M. W., The Organic Chemistry of Drug Design and Drug Action, 3rd edition, Academic Press | secondary | 2014
Q: What is a structure-activity relationship? | The relationship between a molecule's structure and its biological activity.
Q: Why change only one group at a time in an SAR study? | So any change in activity can be attributed to that single structural change.
M1#chemistry-u18-04-q1@1: What does a structure-activity relationship describe? | How a molecule's structure relates to its biological activity | How quickly a molecule dissolves in cold water | The colour that a molecule shows in visible light | The cost of synthesising a molecule on a large scale | SAR connects structural features to measured activity.
M2#chemistry-u18-04-q2@2: In an SAR series, removing a group abolishes activity. What does this suggest? | The group is essential, probably forming a key binding interaction | The group was only decorative and played no role in binding | The whole scaffold must be replaced immediately with a new one | The molecule was never active against the target in the first place | Loss of activity on removal marks a group as essential for binding.
M3#chemistry-u18-04-q3@3: Why is changing one group at a time important in SAR work? | It lets a change in activity be linked to that single modification | It makes each new compound much faster to synthesise | It guarantees that activity will always increase | It avoids the need to measure activity at all | Isolating one variable keeps the interpretation unambiguous.
TF1#chemistry-u18-04-q4@2: In SAR, a part of the molecule whose change barely affects activity may be altered to improve other properties. | true | Non-essential regions can be modified to improve properties without losing activity.
SA2#chemistry-u18-04-q5@1,3: Explain how a structure-activity relationship is built and used. | An SAR links a molecule's structural features to its biological activity. It is built by making a series of related compounds, each differing by one group, and measuring the activity of each so that any change is attributable to that modification. Removing or moving a group tests its role: if activity is lost, the group is an essential binding group; if activity survives, that region tolerates change. Binding groups form the key interactions and the scaffold holds them in place. The resulting picture of which features matter guides the next round of design. | Definition of SAR ; One change at a time ; Essential binding groups ; Tolerant regions ; Guiding design

## Pharmacophores
LV: Year 1 · Application
S: A drug and its target recognise each other through a specific set of features arranged in space. This lesson explains the pharmacophore, the pattern of features essential for activity.
O: Define a pharmacophore
O: Identify the types of pharmacophoric feature
O: Explain how a pharmacophore guides drug design
H: What a pharmacophore is
- A **pharmacophore** is the three-dimensional arrangement of features a molecule needs to be recognised by its target.
- It is an abstract pattern, not a particular molecule.
- Different molecules can share the same pharmacophore and act the same way.
- It captures what the target requires, independent of the scaffold carrying it.
H: Pharmacophoric features
- **Hydrogen bond donors and acceptors**, placed to match the target.
- **Hydrophobic regions** that fit non-polar pockets.
- **Aromatic rings** able to stack with the target.
- **Charged or ionisable groups** that form ionic interactions.
P: A pharmacophore summarises an SAR as a spatial pattern: which features must be present and roughly where they must sit relative to one another. Because it describes requirements rather than a single structure, it lets chemists recognise that two very different molecules may bind the same site, and it lets them search compound collections for anything that carries the same pattern. This makes the pharmacophore a bridge between understanding why a molecule works and designing new ones that will.
X: Building a simple pharmacophore.
> Several active molecules all carry a positively charged nitrogen.
> They all have an aromatic ring a fixed distance from that nitrogen.
> They all have a hydrogen bond acceptor nearby.
> The pharmacophore is that pattern: charge, ring and acceptor in a set arrangement.
K: A pharmacophore is the three-dimensional pattern of features, such as hydrogen bond donors and acceptors, hydrophobic regions, aromatic rings and charged groups, that a molecule must present to be recognised by its target; it describes requirements rather than a single molecule.
!: Treating the pharmacophore as a specific molecule. It is an abstract pattern of features that many different molecules can satisfy.
EV: established | Pharmacophore models are a standard tool for describing binding requirements (Patrick, 2017).
T: Pharmacophore | The 3D arrangement of features a molecule needs to be recognised by its target
T: Hydrogen bond acceptor | An atom with a lone pair that accepts a hydrogen bond
T: Hydrophobic region | A non-polar part of a molecule that fits a non-polar pocket
SUM: A pharmacophore is a 3D pattern of essential features, not one molecule.
SUM: Features include donors, acceptors, hydrophobic regions, rings and charges.
SUM: It lets chemists search for and design molecules with the same pattern.
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
SRC: Thomas G., Medicinal Chemistry: An Introduction, 2nd edition, Wiley | secondary | 2007
Q: What is a pharmacophore? | The three-dimensional arrangement of features a molecule needs to be recognised by its target.
Q: Name three types of pharmacophoric feature. | Hydrogen bond donors or acceptors, hydrophobic regions and aromatic rings, among others such as charged groups.
M1#chemistry-u18-05-q1@1: What is a pharmacophore? | A 3D pattern of features needed for a molecule to bind its target | A single specific molecule that treats one disease | The name of the enzyme that breaks a drug down | A measure of how fast a drug dissolves in the gut | A pharmacophore is an abstract spatial pattern of required features.
M2#chemistry-u18-05-q2@2: Why can two very different molecules act the same way at a target? | They can present the same pharmacophore despite different scaffolds | They must have exactly the same molecular formula as each other | Every molecule binds every biological target in the same way | Only molecules that are identical can ever bind to one target | The target recognises the pattern of features, not the whole scaffold.
M3#chemistry-u18-05-q3@3: How does a pharmacophore help in finding new drugs? | Compound collections can be searched for molecules carrying the same feature pattern | It tells you the exact price of each candidate molecule before synthesis | It removes the need to test any new compound in a biological assay | It guarantees that the new molecule will be perfectly safe in patients | A pharmacophore model lets large libraries be searched for matching features.
MATCH1#chemistry-u18-05-q4@2: Match each pharmacophoric feature to its role. | Hydrogen bond acceptor = Accepts a hydrogen bond from the target ; Hydrophobic region = Fits a non-polar pocket ; Aromatic ring = Stacks with the target ; Charged group = Forms an ionic interaction | Each feature contributes a specific interaction.
SA2#chemistry-u18-05-q5@1,3: Explain what a pharmacophore is and why it is useful in design. | A pharmacophore is the three-dimensional arrangement of features a molecule must present to be recognised by its target, such as hydrogen bond donors and acceptors, hydrophobic regions, aromatic rings and charged groups. It is an abstract pattern rather than a single molecule, so different scaffolds that carry the same pattern can act the same way. It summarises an SAR spatially, letting chemists search compound collections for molecules with the same features and design new ones that meet the target's requirements. | Definition ; Feature types ; Abstract not a single molecule ; Different scaffolds, same action ; Use in searching and design

## Molecular recognition
LV: Year 1 · Chemical reasoning
S: A drug works because it fits and sticks to its target far better than to anything else. This lesson explains molecular recognition, the complementarity of shape and chemistry that makes binding specific.
O: Explain molecular recognition and complementarity
O: Compare the lock-and-key and induced-fit models
O: Relate recognition to selectivity between targets
H: Complementarity
- **Molecular recognition** is the selective binding of one molecule by another.
- Binding is strong when the two surfaces are **complementary** in shape and chemistry.
- A hydrogen bond donor on the drug should meet an acceptor on the target, and so on.
- Good complementarity lets many weak interactions add up to strong binding.
H: Two models
- The **lock-and-key** model treats the target site as a rigid shape the drug must match.
- The **induced-fit** model lets the target change shape slightly to wrap around the drug.
- Induced fit explains why flexible sites can accept a range of related molecules.
- In reality most binding sites show some induced fit.
P: Recognition depends on both shape and the placement of chemical features. A molecule of the right shape but the wrong pattern of polar and non-polar groups will not bind well, and neither will a molecule with the right groups in the wrong positions. Because recognition is so specific, a drug can act on one target and largely ignore closely related ones, which is the basis of selectivity. The better a molecule's features complement one target and clash with others, the more selective it is.
X: Why one molecule is recognised and another is not.
> Molecule A matches the shape of the site and places a donor opposite an acceptor.
> It binds strongly through complementary interactions.
> Molecule B has the right shape but a non-polar group where a donor is needed.
> It cannot form the key interaction and binds weakly, so it is not recognised.
K: Molecular recognition is selective binding driven by complementarity of shape and chemistry; the lock-and-key model assumes a rigid site while induced fit allows the target to adjust, and the specificity of recognition is what makes a drug selective for one target.
!: Thinking shape alone decides binding. The pattern of chemical features must match too; a correctly shaped molecule with misplaced groups still binds poorly.
EV: established | Complementarity and induced fit are standard descriptions of ligand binding (Nogrady and Weaver, 2005).
T: Molecular recognition | The selective binding of one molecule by another
T: Complementarity | A matching of shape and chemical features between two surfaces
T: Induced fit | A change in a target's shape on binding to fit the ligand
SUM: Recognition is selective binding driven by complementarity.
SUM: Lock-and-key assumes a rigid site; induced fit lets the site adjust.
SUM: Specific recognition is the basis of selectivity between targets.
SRC: Nogrady T. and Weaver D. F., Medicinal Chemistry: A Molecular and Biochemical Approach, 3rd edition, Oxford University Press | secondary | 2005
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: What drives molecular recognition? | Complementarity of shape and chemical features between the drug and its target.
Q: How does induced fit differ from lock-and-key? | Induced fit lets the target change shape to fit the ligand, while lock-and-key treats the site as rigid.
M1#chemistry-u18-06-q1@1: What does molecular recognition depend on? | Complementarity of shape and chemical features between molecule and target | The molecular mass of the drug molecule alone, whatever its shape | The colour of the compound when it is dissolved in solution | The temperature at which the drug compound melts as a solid | Good binding needs both matching shape and matching chemistry.
M2#chemistry-u18-06-q2@2: What does the induced-fit model add to the lock-and-key picture? | The target can change shape slightly to fit the ligand | The drug must be perfectly rigid to bind | Binding needs no complementary interactions | The target is always completely unchanging | Induced fit describes a flexible site that adjusts around the ligand.
M3#chemistry-u18-06-q3@3: Why can good recognition make a drug selective? | Its features complement one target and clash with closely related ones | Selectivity depends only on how much of the drug is taken each day | Every molecule binds all targets to the same degree in the body | A larger molecule is always more selective than a smaller one | Specific complementarity favours one target and disfavours others.
MS1#chemistry-u18-06-q4@2: Which conditions favour strong molecular recognition? | The shapes of drug and site are complementary | Polar groups meet matching partners on the target | Non-polar regions fit non-polar pockets | A donor group sits opposite another donor | The shapes clash badly at several points | Strong binding needs complementary shape and correctly paired features; donor facing donor and clashing shapes weaken it.
SA2#chemistry-u18-06-q5@1,3: Explain molecular recognition and how it leads to selectivity. | Molecular recognition is the selective binding of one molecule by another, driven by complementarity of both shape and chemical features, so that donors meet acceptors and non-polar regions fit non-polar pockets and many weak interactions add up. The lock-and-key model treats the site as rigid, while induced fit allows the target to adjust around the ligand, and most sites show some induced fit. Because recognition is specific, a molecule whose features complement one target and clash with related ones binds that target and largely ignores the others, which is the basis of selectivity. | Definition ; Complementarity of shape and chemistry ; Lock-and-key ; Induced fit ; Link to selectivity

## Binding interactions
LV: Year 1 · Application
S: A drug is held in its target by several kinds of intermolecular force acting together. This lesson describes those forces, their strengths and ranges, and how they add up to binding.
O: List the intermolecular forces involved in drug binding
O: Compare the strengths and ranges of these forces
O: Explain the hydrophobic effect in binding
H: The main interactions
- **Ionic interactions** between oppositely charged groups: strong and long range.
- **Hydrogen bonds** between a donor and an acceptor: moderate and directional.
- **Dipole interactions** between polar groups: weaker.
- **Van der Waals forces** between close surfaces: individually weak but numerous.
H: Ranges and the hydrophobic effect
- Ionic interactions act over the longest distance; van der Waals forces need very close contact.
- **Aromatic stacking** between flat ring systems adds further binding.
- The **hydrophobic effect** drives non-polar surfaces together by releasing ordered water.
- Most binding uses many of these interactions at once.
P: No single weak interaction holds a drug in place; binding is the sum of many. Ionic interactions and hydrogen bonds often provide the specificity, because they only form when the right groups are correctly placed, while van der Waals contacts and the hydrophobic effect provide much of the overall strength by rewarding a close, well-packed fit. The hydrophobic effect is subtle: when two non-polar surfaces meet, water that was forced into an ordered shell around them is released into bulk solution, and this gain in disorder favours binding.
X: Adding up the interactions.
> A charged amine on the drug forms an ionic interaction with a carboxylate on the target.
> Two hydroxyl groups form hydrogen bonds with the site.
> A non-polar ring packs into a hydrophobic pocket, releasing ordered water.
> Together these interactions bind the drug far more strongly than any one alone.
K: Drug binding uses ionic interactions, hydrogen bonds, dipole interactions, van der Waals forces, aromatic stacking and the hydrophobic effect; ionic and hydrogen-bond interactions often give specificity while packing and the hydrophobic effect give strength, and binding is the sum of many weak interactions.
!: Expecting one strong bond to hold the drug. Binding is usually many weak interactions adding up, not a single covalent-strength bond.
EV: established | The additive contribution of several weak interactions to binding is well established (Patrick, 2017).
T: Hydrogen bond | A directional interaction between a donor hydrogen and an acceptor lone pair
T: Van der Waals force | A weak attraction between close molecular surfaces
T: Hydrophobic effect | The tendency of non-polar surfaces to associate, releasing ordered water
SUM: Binding uses ionic, hydrogen-bond, dipole, van der Waals and stacking interactions.
SUM: Ionic and hydrogen-bond interactions often provide specificity.
SUM: The hydrophobic effect drives non-polar surfaces together by releasing water.
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
SRC: Silverman R. B. and Holladay M. W., The Organic Chemistry of Drug Design and Drug Action, 3rd edition, Academic Press | secondary | 2014
Q: Which binding interaction is strongest and longest range? | The ionic interaction between oppositely charged groups.
Q: What drives the hydrophobic effect? | The release of ordered water when non-polar surfaces come together, increasing disorder.
M1#chemistry-u18-07-q1@1: Which interaction is directional and forms between a donor and an acceptor? | A hydrogen bond | An ionic interaction | A van der Waals contact | A covalent single bond | Hydrogen bonds are directional and need a donor and an acceptor correctly placed.
M2#chemistry-u18-07-q2@2: Why do van der Waals forces contribute a lot to binding despite being individually weak? | Many of them form at once over a well-packed surface | Each one is actually stronger than an ionic bond | They act over very long distances | A single contact is enough to hold any drug | Numerous close contacts add up to substantial binding.
M3#chemistry-u18-07-q3@3: Why does burying a non-polar group in a pocket favour binding? | Ordered water around the group is released, increasing disorder | It forms a strong ionic interaction with nearby water molecules | It creates a new covalent bond to the target protein's backbone | Non-polar groups cannot make any contribution to binding at all | The hydrophobic effect rewards the release of ordered water into bulk.
NUM1#chemistry-u18-07-q4@2: A drug forms interactions worth about 5, 10, 10 and 25 units of binding energy. What is the total in the same units? | 50 | 0.5 | units | Binding is additive, so 5 + 10 + 10 + 25 = 50 units.
SA2#chemistry-u18-07-q5@2,3: Describe the forces involved in drug binding and explain the hydrophobic effect. | Drug binding uses ionic interactions between charged groups, hydrogen bonds between donors and acceptors, weaker dipole interactions, van der Waals forces between close surfaces, and aromatic stacking. Ionic interactions act over the longest range while van der Waals contacts need very close packing. Ionic and hydrogen-bond interactions often give specificity, as they form only with correct placement, while packing and the hydrophobic effect give strength. The hydrophobic effect occurs when non-polar surfaces meet and release ordered water into bulk solution, increasing disorder and favouring binding. Binding is the additive sum of many weak interactions. | Main forces ; Ranges ; Specificity versus strength ; The hydrophobic effect ; Binding is additive

## Drug-receptor interactions
LV: Year 1 · Application
S: Many drugs act by binding to receptors, and how tightly they bind decides how much effect a given dose produces. This lesson covers receptor binding, affinity and the relationship between occupancy and response.
O: Describe how a drug binds to a receptor and what affinity means
O: Define the dissociation constant and relate it to affinity
O: Interpret how occupancy relates to response
H: Binding and affinity
- A **receptor** has a binding site that a drug, or **ligand**, occupies.
- Binding is an equilibrium: the drug binds and unbinds continually.
- **Affinity** is how strongly a drug binds to its receptor.
- High affinity means the drug stays bound more of the time.
H: Measuring binding
- The **dissociation constant**, K_{d}, measures binding at equilibrium.
- A low K_{d} means high affinity, and a high K_{d} means low affinity.
- K_{d} equals the concentration at which half the receptors are occupied.
- More drug means more occupancy, up to a maximum when all receptors are bound.
E: K_{d} = [D][R] / [DR] :: the smaller the K_{d}, the stronger the binding
P: The receptor-drug equilibrium means binding is reversible for most drugs: raising the drug concentration drives more binding, and lowering it lets drug dissociate. The dissociation constant gives a single number for affinity that is easy to compare between compounds. Because K_{d} is the concentration giving half-maximal occupancy, a drug with a K_{d} of a nanomole per litre binds far more tightly than one with a K_{d} of a micromole per litre. Response usually rises with occupancy, though the exact relationship depends on the system.
X: Reading affinity from K_{d}.
> Drug A has a K_{d} of 1 nanomole per litre.
> Drug B has a K_{d} of 1 micromole per litre.
> A lower K_{d} means higher affinity, so A binds more tightly than B.
> At its K_{d}, each drug occupies half of the receptors.
K: Drugs bind receptors in a reversible equilibrium; affinity is the strength of binding, measured by the dissociation constant K_{d}, where a lower K_{d} means higher affinity and equals the concentration occupying half the receptors, and response generally rises with occupancy.
!: Thinking a high K_{d} means strong binding. It is the opposite: a low K_{d} means high affinity and strong binding.
EV: established | Affinity expressed through the dissociation constant is a standard pharmacological measure (Rang et al., 2019).
T: Affinity | The strength with which a drug binds its receptor
T: Dissociation constant | K_{d}, the concentration giving half-maximal receptor occupancy
T: Occupancy | The fraction of receptors bound by a drug at a given concentration
SUM: Drug binding to a receptor is a reversible equilibrium.
SUM: Affinity is measured by K_{d}; a lower K_{d} means stronger binding.
SUM: K_{d} is the concentration that occupies half the receptors.
SRC: Rang H. P., Ritter J. M., Flower R. J. and Henderson G., Rang and Dale's Pharmacology, 9th edition, Elsevier | secondary | 2019
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: What does the dissociation constant K_{d} tell you? | The affinity of a drug for its receptor; it is the concentration occupying half the receptors.
Q: Does a lower or higher K_{d} mean stronger binding? | A lower K_{d} means higher affinity and stronger binding.
M1#chemistry-u18-08-q1@1: What does affinity describe? | How strongly a drug binds to its receptor | How quickly a drug is broken down | The colour of the drug in solution | How many tablets a patient takes | Affinity is the strength of the drug-receptor interaction.
M2#chemistry-u18-08-q2@2: A drug has a K_{d} of 1 nanomole per litre. What does this mean? | Half the receptors are occupied at 1 nanomole per litre, indicating high affinity | The drug can never occupy more than half the receptors at any concentration | The drug has very low affinity, as it needs 1 nanomole per litre to bind at all | The drug binds irreversibly at 1 nanomole per litre and never dissociates | K_{d} is the concentration for half-maximal occupancy; a low value means high affinity.
M3#chemistry-u18-08-q3@3: Drug A has K_{d} of 10 nanomole per litre and drug B has K_{d} of 500 nanomole per litre. Which binds more tightly and why? | Drug A, because a lower K_{d} means higher affinity | Drug B, because a higher K_{d} means stronger binding | They bind equally, because K_{d} does not affect affinity | Drug B, because it needs a higher concentration | A lower dissociation constant corresponds to tighter binding.
NUM1#chemistry-u18-08-q4@2: At a drug concentration equal to its K_{d}, what fraction of receptors are occupied? | 0.5 | 0.01 | fraction | By definition K_{d} is the concentration giving half-maximal occupancy, a fraction of 0.5.
SA2#chemistry-u18-08-q5@1,3: Explain receptor binding and how affinity is measured and interpreted. | A drug, or ligand, occupies a receptor's binding site in a reversible equilibrium, binding and unbinding continually, so raising concentration increases occupancy up to a maximum. Affinity is how strongly the drug binds, measured by the dissociation constant K_{d}, defined as the concentration that occupies half the receptors. A lower K_{d} means higher affinity and tighter binding, so a drug with a nanomolar K_{d} binds far more tightly than one with a micromolar K_{d}. Response generally rises with occupancy, though the exact relationship depends on the system. | Reversible binding ; Affinity ; Definition of K_{d} ; Lower K_{d} means tighter binding ; Occupancy and response

## Enzyme inhibitors
LV: Year 1 · Application
S: Many important drugs work by blocking enzymes. This lesson explains the types of enzyme inhibition and how they are used in medicines.
O: Describe how enzyme inhibitors act as drugs
O: Distinguish the main types of reversible inhibition
O: Explain irreversible and transition-state inhibitors
H: Reversible inhibition
- An **enzyme inhibitor** reduces an enzyme's activity.
- A **competitive inhibitor** competes with the substrate for the active site.
- A **non-competitive inhibitor** binds elsewhere and lowers activity whatever the substrate concentration.
- Reversible inhibitors bind and unbind, so their effect depends on concentration.
H: Irreversible and transition-state inhibitors
- An **irreversible inhibitor** binds permanently, often by forming a covalent bond.
- A **transition-state analogue** mimics the reaction's transition state and binds very tightly.
- Some drugs are **mechanism-based**: the enzyme activates them, then they disable it.
- Many statins and ACE inhibitors are competitive inhibitors used in common conditions.
P: Competitive inhibition can be overcome by more substrate, because inhibitor and substrate contest the same site, whereas non-competitive inhibition cannot, because the inhibitor acts at a different site. Transition-state analogues are powerful because enzymes bind the transition state more tightly than the substrate, so a molecule resembling it binds extremely well. Irreversible inhibitors give a long-lasting effect that ends only when the body makes fresh enzyme, which matters when judging how often a dose is needed.
X: Identifying a type of inhibition.
> A drug sits in the active site and blocks the substrate from entering.
> Adding more substrate restores some activity by outcompeting the drug.
> This behaviour is the signature of competitive inhibition.
> If more substrate made no difference, the inhibition would be non-competitive.
K: Enzyme inhibitors reduce enzyme activity; competitive inhibitors contest the active site and can be outcompeted by substrate, non-competitive inhibitors act elsewhere, irreversible inhibitors bind permanently and transition-state analogues bind very tightly by mimicking the transition state.
!: Assuming all inhibition can be overcome by more substrate. Only competitive inhibition can; non-competitive and irreversible inhibition cannot.
EV: established | The classification of enzyme inhibitors into these types is standard (Copeland, 2013).
T: Competitive inhibitor | An inhibitor that competes with the substrate for the active site
T: Transition-state analogue | A molecule resembling the reaction transition state that binds tightly
T: Irreversible inhibitor | An inhibitor that binds permanently, often by a covalent bond
SUM: Enzyme inhibitors lower enzyme activity and make many drugs.
SUM: Competitive inhibition is overcome by substrate; non-competitive is not.
SUM: Irreversible and transition-state inhibitors bind permanently or very tightly.
SRC: Copeland R. A., Evaluation of Enzyme Inhibitors in Drug Discovery, 2nd edition, Wiley | secondary | 2013
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: How can competitive inhibition be overcome? | By raising the substrate concentration so substrate outcompetes the inhibitor.
Q: Why does a transition-state analogue bind so tightly? | Enzymes bind the transition state more tightly than the substrate, so a molecule resembling it binds very well.
M1#chemistry-u18-09-q1@1: What does an enzyme inhibitor do? | It reduces the activity of an enzyme | It permanently increases the enzyme's activity | It converts the enzyme into a receptor | It only changes the colour of the enzyme | An inhibitor lowers how fast the enzyme catalyses its reaction.
M2#chemistry-u18-09-q2@2: How can competitive inhibition be reduced? | By increasing the substrate concentration | By cooling the reaction to a halt | By removing the enzyme entirely | By adding an irreversible inhibitor | More substrate outcompetes a competitive inhibitor for the active site.
M3#chemistry-u18-09-q3@3: Why is a transition-state analogue often a very potent inhibitor? | Enzymes bind the transition state more tightly than the substrate | The analogue reacts faster than the true substrate | It binds at a site far from the active site | It increases the amount of enzyme present | Mimicking the transition state exploits the enzyme's strongest binding.
MATCH1#chemistry-u18-09-q4@2: Match each inhibitor type to its description. | Competitive = Contests the active site ; Non-competitive = Binds at another site ; Irreversible = Binds permanently ; Transition-state analogue = Mimics the transition state | Each type blocks the enzyme in a different way.
SA2#chemistry-u18-09-q5@1,3: Describe the main types of enzyme inhibitor and how they differ. | An enzyme inhibitor reduces enzyme activity, and many drugs work this way. A competitive inhibitor contests the active site with the substrate, so its effect can be overcome by more substrate. A non-competitive inhibitor binds at another site and lowers activity whatever the substrate concentration, so it cannot be outcompeted. Reversible inhibitors bind and unbind, so their effect depends on concentration. An irreversible inhibitor binds permanently, often covalently, giving a lasting effect. A transition-state analogue mimics the reaction transition state and binds very tightly because enzymes bind that state best. | Inhibitors reduce activity ; Competitive and its reversal ; Non-competitive ; Irreversible ; Transition-state analogue

## Agonists and antagonists
LV: Year 1 · Chemical reasoning
S: Two drugs can bind the same receptor yet have opposite effects, one switching it on and the other blocking it. This lesson explains agonists, antagonists and the ideas of affinity and efficacy.
O: Distinguish an agonist from an antagonist
O: Explain the difference between affinity and efficacy
O: Describe partial agonists, inverse agonists and types of antagonism
H: Agonists and antagonists
- An **agonist** binds a receptor and activates it, producing a response.
- An **antagonist** binds a receptor but does not activate it, and blocks agonists.
- **Affinity** is how well a drug binds; **efficacy** is how well it activates the receptor once bound.
- An agonist has both affinity and efficacy; an antagonist has affinity but no efficacy.
H: In between and how antagonists work
- A **partial agonist** activates the receptor only partly, even when fully bound.
- An **inverse agonist** reduces activity below the receptor's baseline.
- A **competitive antagonist** competes with the agonist and can be overcome by more agonist.
- A **non-competitive antagonist** acts in a way that cannot simply be outcompeted.
P: The key distinction is between binding and activating. A molecule must bind to have any effect, so both agonists and antagonists need affinity. What sets them apart is efficacy: an agonist triggers the receptor's response, while an antagonist merely occupies the site and prevents an agonist from acting. A partial agonist sits between the two, giving a submaximal response however much is given, and it can even blunt a full agonist by taking its place. Understanding this lets chemists design molecules that turn a target on, off, or partly on as the disease requires.
X: Comparing three molecules at one receptor.
> A full agonist binds and gives the maximum response: it has affinity and full efficacy.
> A partial agonist binds but gives only a reduced response: affinity with partial efficacy.
> An antagonist binds but gives no response, blocking agonists: affinity with no efficacy.
> The difference between them is efficacy, not affinity.
K: An agonist binds and activates a receptor while an antagonist binds but does not activate and blocks agonists; affinity is the strength of binding and efficacy is the ability to activate, so an agonist has both and an antagonist has affinity without efficacy, with partial and inverse agonists in between.
!: Confusing affinity with efficacy. A molecule can bind tightly, high affinity, yet not activate the receptor at all, zero efficacy, which makes it an antagonist.
EV: established | The affinity-efficacy framework and agonist classification are standard pharmacology (Rang et al., 2019).
T: Agonist | A drug that binds and activates a receptor to produce a response
T: Antagonist | A drug that binds a receptor without activating it and blocks agonists
T: Efficacy | The ability of a bound drug to activate its receptor
SUM: An agonist activates a receptor; an antagonist binds but does not.
SUM: Affinity is binding strength; efficacy is activating ability.
SUM: Partial agonists give a submaximal response; inverse agonists lower baseline activity.
SRC: Rang H. P., Ritter J. M., Flower R. J. and Henderson G., Rang and Dale's Pharmacology, 9th edition, Elsevier | secondary | 2019
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: What is the difference between an agonist and an antagonist? | An agonist binds and activates a receptor; an antagonist binds but does not activate it and blocks agonists.
Q: What is the difference between affinity and efficacy? | Affinity is how well a drug binds; efficacy is how well it activates the receptor once bound.
M1#chemistry-u18-10-q1@1: What does an antagonist do at a receptor? | It binds without activating the receptor and blocks agonists | It binds and produces the maximum response | It permanently destroys the receptor | It raises the receptor's activity above baseline | An antagonist occupies the site but has no efficacy, blocking agonists.
M2#chemistry-u18-10-q2@2: A molecule binds a receptor tightly but produces no response. How is it best described? | An antagonist, with affinity but no efficacy | A full agonist, with high efficacy | An inverse agonist that raises activity | A substrate for the receptor | Tight binding with no activation means affinity without efficacy.
M3#chemistry-u18-10-q3@3: Why does a partial agonist give only a submaximal response even when fully bound? | It has limited efficacy, so it activates the receptor only partly | It cannot bind to the receptor at all, so it acts elsewhere | It always destroys the receptor as soon as it binds to it | It has higher affinity than any full agonist for the receptor | Partial efficacy limits the response however much receptor is occupied.
MATCH1#chemistry-u18-10-q4@3: Match each molecule type to its behaviour at a receptor. | Full agonist = Maximum activation ; Partial agonist = Submaximal activation ; Antagonist = Binds but no activation ; Inverse agonist = Lowers baseline activity | Behaviour depends on efficacy once bound.
SA2#chemistry-u18-10-q5@1,2: Explain the difference between agonists and antagonists using affinity and efficacy. | A drug must bind a receptor to have any effect, so both agonists and antagonists need affinity, the strength of binding. They differ in efficacy, the ability to activate the receptor once bound. An agonist has affinity and efficacy, so it binds and activates the receptor to give a response. An antagonist has affinity but no efficacy, so it occupies the site without activating it and blocks agonists. A partial agonist has reduced efficacy and gives a submaximal response, and an inverse agonist lowers activity below baseline. A competitive antagonist can be overcome by more agonist. | Both need affinity ; Efficacy as the difference ; Agonist ; Antagonist ; Partial and inverse agonists

## Lead identification
LV: Year 1 · Application
S: Before a molecule can be improved it must first be found and judged worth pursuing. This lesson explains how hits are found and what turns a hit into a lead compound.
O: Define hit and lead compounds and distinguish them
O: Describe the main sources of hits
O: Explain the criteria for selecting a lead
H: From hit to lead
- A **hit** is a compound shown to be active against the target in a screen.
- A **lead** is a hit, confirmed and characterised, that is worth developing further.
- The step between them, **hit-to-lead**, confirms activity and removes poor hits.
- A lead gives a starting point for optimisation.
H: Sources of hits and lead criteria
- **High-throughput screening** of large compound libraries.
- **Fragment screening**, which finds small weakly binding pieces to build on.
- **Natural products** and modification of known active compounds.
- A good lead is potent, selective, has a clear structure-activity relationship and is reasonably drug-like.
P: Not every hit becomes a lead. Some are active only because they interfere with the assay, some bind many targets without selectivity, and some have structures that cannot be improved or made safely. Hit-to-lead work weeds these out, confirming genuine activity and checking that small structural changes affect activity in a sensible way, which shows the series can be optimised. Simple guidelines on molecular properties, such as the rule of five, help flag compounds unlikely to make good oral drugs, so that effort goes into the most promising series.
X: Judging whether a hit is a good lead.
> A hit is confirmed to be genuinely active, not an assay artefact.
> It is selective, acting on the target far more than on others.
> Small structural changes change activity predictably: the series has a clear SAR.
> Its size and properties are reasonable, so it is chosen as a lead.
K: A hit is an active compound from a screen; a lead is a confirmed, characterised hit worth developing; hits come from high-throughput screening, fragment screening and natural products, and a good lead is potent, selective, has a tractable structure-activity relationship and is reasonably drug-like.
!: Treating every screening hit as a lead. Many hits are assay artefacts, non-selective or impossible to improve, and are removed during hit-to-lead work.
EV: established | The hit-to-lead stage and lead-selection criteria are standard in discovery (Patrick, 2017).
T: Hit | A compound shown to be active against the target in a screen
T: Lead | A confirmed, characterised compound worth developing further
T: Fragment screening | Finding small, weakly binding molecules to build larger leads from
SUM: A hit is active in a screen; a lead is a confirmed hit worth developing.
SUM: Hits come from high-throughput screening, fragments and natural products.
SUM: A good lead is potent, selective, drug-like and has a tractable SAR.
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
SRC: Lipinski C. A., Lombardo F., Dominy B. W. and Feeney P. J., Experimental and computational approaches to estimate solubility and permeability in drug discovery and development settings, Advanced Drug Delivery Reviews 23, 3 to 25 | primary | 1997
Q: What is the difference between a hit and a lead? | A hit is simply an active compound from a screen; a lead is a confirmed, characterised hit worth developing.
Q: What is fragment screening? | A way of finding small, weakly binding molecules that can be grown or linked into larger leads.
M1#chemistry-u18-11-q1@1: What is a hit in drug discovery? | A compound shown to be active against the target in a screen | A fully approved medicine that is ready to give to patients | A compound that has failed every test in the screening campaign | The enzyme or receptor that the drug is designed to block | A hit is simply a compound that shows activity in a screening assay.
M2#chemistry-u18-11-q2@2: Why is hit-to-lead work carried out? | To confirm genuine activity and remove poor or unimprovable hits | To market the compound to doctors as soon as it is found | To increase the number of assay artefacts found in the screen | To avoid ever having to measure the selectivity of the hits | Hit-to-lead work selects hits that can realistically be developed.
M3#chemistry-u18-11-q3@3: Why is a clear structure-activity relationship important when choosing a lead? | It shows that structural changes affect activity sensibly, so the series can be optimised | It proves that the compound is already safe to give to humans in clinical trials | It means that no further compounds in the series need to be made or tested | It guarantees that the compound is a natural product rather than a synthetic one | A tractable SAR signals that optimisation is likely to succeed.
MATCH1#chemistry-u18-11-q4@2: Match each source to how it provides hits. | High-throughput screening = Tests large compound libraries ; Fragment screening = Finds small weakly binding pieces ; Natural products = Compounds from living organisms ; Known drugs = Modified to act on a new target | Each route supplies starting compounds differently.
SA2#chemistry-u18-11-q5@1,3: Explain the difference between a hit and a lead and how a lead is chosen. | A hit is a compound shown to be active against the target in a screen, while a lead is a hit that has been confirmed and characterised and is judged worth developing. The hit-to-lead stage confirms genuine activity, removing assay artefacts, non-selective compounds and those that cannot be improved. Hits come from high-throughput screening, fragment screening, natural products and modification of known drugs. A good lead is potent and selective, has a clear structure-activity relationship showing the series can be optimised, and has reasonable, drug-like properties, which guidelines such as the rule of five help to judge. | Hit defined ; Lead defined ; Hit-to-lead removes poor hits ; Sources of hits ; Lead-selection criteria

## Lead optimisation
LV: Year 1 · Chemical reasoning
S: A lead compound is rarely good enough to become a medicine as it stands. This lesson explains how a lead is systematically improved while keeping the balance of properties a drug needs.
O: Explain the goal of lead optimisation
O: Describe the design-make-test cycle
O: Explain the need to balance potency against other properties
H: The goal
- **Lead optimisation** improves a lead into a compound fit to enter development.
- The aim is to raise potency and selectivity while keeping the molecule usable.
- Structural changes are guided by the structure-activity relationship.
- The best outcome is a balanced candidate, not the single most potent molecule.
H: How it is done
- The **design-make-test cycle**: propose a change, synthesise it, test it, then repeat.
- Each round uses the last round's results to decide the next change.
- Many compounds are made, most of which are discarded.
- Progress is measured across several properties at once.
P: Lead optimisation is iterative. A chemist proposes a structural change expected to improve the molecule, makes the new compound, tests it, and uses the result to plan the next change, going round the cycle many times. The challenge is that properties pull against one another: a change that raises potency may make the molecule too large or too greasy to be absorbed, or may introduce a group the body breaks down quickly. The skill is to improve several properties together rather than pushing one to an extreme, so that the final candidate is well balanced.
X: One turn of the cycle.
> Testing shows the lead is potent but broken down too fast in the body.
> A group known to be metabolised is replaced with a more stable one.
> The new compound is made and tested: it keeps potency and lasts longer.
> The result guides the next change, and the cycle repeats.
K: Lead optimisation improves a lead into a balanced development candidate by repeating a design-make-test cycle guided by the structure-activity relationship, raising potency and selectivity while keeping other properties acceptable, since the goal is a well-balanced molecule rather than the most potent one.
!: Optimising potency alone. A very potent molecule that is poorly absorbed, non-selective or quickly broken down will still fail; several properties must improve together.
EV: established | Iterative, multi-property lead optimisation is the standard route to a candidate (Patrick, 2017).
T: Lead optimisation | Improving a lead compound into a balanced development candidate
T: Design-make-test cycle | The repeated loop of proposing, synthesising and testing a compound
T: Candidate | A balanced optimised compound chosen to enter development
SUM: Lead optimisation turns a lead into a balanced development candidate.
SUM: It repeats a design-make-test cycle guided by the SAR.
SUM: Several properties must improve together, not potency alone.
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
SRC: Silverman R. B. and Holladay M. W., The Organic Chemistry of Drug Design and Drug Action, 3rd edition, Academic Press | secondary | 2014
Q: What is the goal of lead optimisation? | To improve a lead into a balanced compound fit to enter development, not just the most potent molecule.
Q: What are the steps of the design-make-test cycle? | Propose a structural change, synthesise the new compound, test it, then use the result to plan the next change.
M1#chemistry-u18-12-q1@1: What is the aim of lead optimisation? | To improve a lead into a balanced compound fit for development | To find the very first hit against a target | To market a finished medicine to patients | To replace all testing with a single calculation | Optimisation turns a lead into a well-balanced candidate.
M2#chemistry-u18-12-q2@2: What happens in one turn of the design-make-test cycle? | A change is proposed, synthesised, tested, and the result guides the next change | The final medicine is approved by regulators and sold to patients | One compound is tested once and no further work is done on the series | The target is changed to a different protein after each compound is made | Each cycle feeds its result into the next round of design.
M3#chemistry-u18-12-q3@3: Why is optimising for potency alone a mistake? | A potent molecule can still fail on absorption, selectivity or stability | Potency has no effect on whether a drug works in patients | More potent molecules are always easier and cheaper to make | Potency cannot be measured at all during lead optimisation | A usable candidate needs several properties balanced, not one maximised.
SEQ1#chemistry-u18-12-q4@2: Put one round of the design-make-test cycle in order. | Interpret the previous test results ; Propose a structural change ; Synthesise the new compound ; Test the new compound | Each round builds on the one before.
SA2#chemistry-u18-12-q5@1,3: Explain how lead optimisation works and why balance matters. | Lead optimisation improves a lead compound into a candidate fit to enter development. It is iterative, using a design-make-test cycle: a structural change is proposed, guided by the structure-activity relationship, the new compound is made and tested, and the result guides the next change, round after round, with most compounds discarded. The difficulty is that properties pull against one another, so a change that raises potency may harm absorption, selectivity or stability. The aim is therefore a well-balanced molecule that is good enough across several properties, not the single most potent compound. | Goal of optimisation ; The design-make-test cycle ; Guided by SAR ; Properties conflict ; Balance over maximum potency

## Bioisosterism
LV: Year 1 · Chemical reasoning
S: Sometimes one group in a molecule can be swapped for another that behaves similarly, keeping the activity but improving the molecule. This lesson explains bioisosteres and why they are used.
O: Define a bioisostere
O: Distinguish classical from non-classical bioisosteres
O: Explain why bioisosteric replacement is used
H: What a bioisostere is
- A **bioisostere** is a group that can replace another while keeping similar biological activity.
- The replacement has similar size, shape or electronic properties to the original.
- The molecule keeps working because the key interactions are preserved.
- Bioisosterism is a common tool in lead optimisation.
H: Classical and non-classical
- **Classical bioisosteres** are atoms or groups with similar valence, such as fluorine for hydrogen or sulfur for oxygen.
- **Non-classical bioisosteres** differ in structure but mimic a property, such as a tetrazole ring standing in for a carboxylic acid.
- A tetrazole can mimic a carboxylic acid because both carry a similar negative charge.
- The aim is to keep the useful behaviour while changing something else.
P: Bioisosteric replacement lets a chemist change one property of a molecule without losing its activity. Replacing a hydrogen with fluorine can block a site where the body would otherwise break the molecule down, leaving the shape almost unchanged. Replacing a carboxylic acid with a tetrazole keeps the acidic, negatively charged character that the target needs while giving a group that may be absorbed better or resist metabolism. Because the key interactions are preserved, the molecule still binds, which is why bioisosterism appears so often in optimisation.
X: Choosing a bioisostere.
> A lead is active but a carboxylic acid group is poorly absorbed.
> The acid is essential for binding, because it carries a needed negative charge.
> A tetrazole ring is used instead: it carries a similar charge.
> Activity is kept while absorption improves, a successful bioisosteric swap.
K: A bioisostere is a group that replaces another while keeping similar biological activity; classical bioisosteres have similar valence, such as fluorine for hydrogen, while non-classical ones mimic a property despite differing in structure, such as a tetrazole for a carboxylic acid, and the replacement keeps the key interactions while improving another property.
!: Thinking a bioisostere must look like the group it replaces. Non-classical bioisosteres can look very different yet mimic the property that matters, such as charge.
EV: established | Bioisosteric replacement is a well-established strategy in molecular design (Patrick, 2017).
T: Bioisostere | A group that replaces another while keeping similar biological activity
T: Classical bioisostere | A group of similar valence, such as fluorine for hydrogen
T: Non-classical bioisostere | A group that mimics a property despite a different structure
SUM: A bioisostere replaces a group while keeping similar activity.
SUM: Classical bioisosteres have similar valence; non-classical ones mimic a property.
SUM: Replacement preserves key interactions while improving another property.
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
SRC: Thomas G., Medicinal Chemistry: An Introduction, 2nd edition, Wiley | secondary | 2007
Q: What is a bioisostere? | A group that can replace another in a molecule while keeping similar biological activity.
Q: Why might a tetrazole replace a carboxylic acid? | Both carry a similar negative charge, so activity is kept while properties such as absorption can improve.
M1#chemistry-u18-13-q1@1: What is a bioisostere? | A group that replaces another while keeping similar biological activity | A group that always doubles a molecule's potency when it is added | A method for measuring how fast a drug dissolves in the stomach | A type of liver enzyme that breaks drug molecules down | A bioisostere substitutes for a group while preserving activity.
M2#chemistry-u18-13-q2@2: Why is replacing a hydrogen with fluorine a useful bioisosteric change? | It can block metabolism while barely changing the molecule's shape | It greatly increases the size and mass of the molecule | It removes every binding interaction the molecule makes | It turns the molecule into a naturally occurring product | Fluorine is similar in size to hydrogen but can resist metabolism.
M3#chemistry-u18-13-q3@3: Why can a tetrazole replace a carboxylic acid without losing activity? | It carries a similar negative charge, preserving the key interaction | It contains exactly the same atoms as a carboxylic acid group | It is smaller than a hydrogen atom, so it fits any pocket | It stops the molecule binding, which removes its side effects | The shared acidic, negatively charged character keeps the needed interaction.
MATCH1#chemistry-u18-13-q4@2: Match each example to the type of bioisostere. | Fluorine for hydrogen = Classical bioisostere ; Sulfur for oxygen = Classical bioisostere ; Tetrazole for carboxylic acid = Non-classical bioisostere ; Different structure, same property = Non-classical bioisostere | Classical swaps share valence; non-classical ones mimic a property.
SA2#chemistry-u18-13-q5@1,3: Explain what bioisosteres are and why they are used. | A bioisostere is a group that replaces another in a molecule while keeping similar biological activity, because it has similar size, shape or electronic properties and so preserves the key interactions with the target. Classical bioisosteres have similar valence, such as fluorine for hydrogen or sulfur for oxygen, while non-classical bioisosteres differ in structure but mimic a property, such as a tetrazole replacing a carboxylic acid because both carry a similar negative charge. They are used in lead optimisation to improve one property, such as resistance to metabolism or absorption, without losing activity. | Definition ; Preserves key interactions ; Classical examples ; Non-classical example ; Why used in optimisation

## Lipophilicity
LV: Year 1 · Application
S: Lipophilicity measures how a drug partitions between fat and water. It shapes how a molecule crosses membranes, binds its target and is cleared from the body.
O: Define lipophilicity and the partition coefficient log P
O: Distinguish log P from the distribution coefficient log D
O: Explain how lipophilicity affects absorption and binding
H: Partition coefficient @1
- **Lipophilicity** is a molecule's preference for a non-polar, oily phase over water.
- It is measured as the **partition coefficient** P, the ratio of concentrations in octanol and water at equilibrium.
- **log P** is used because the values span many orders of magnitude.
- A high log P means the compound favours the oily layer; a low value means it favours water.
HOOK: Two drugs have the same shape but one is far oilier. Which is likely to slip through a fatty cell membrane more easily?
H: log P versus log D @2
- log P is measured for the **neutral** form of a molecule only.
- Many drugs are weak acids or bases, so their charge changes with pH.
- The **distribution coefficient** log D accounts for all forms, ionised and neutral, at a stated pH.
- At physiological pH 7.4, log D is the more realistic guide for an ionisable drug.
E: log P = log( [drug in octanol] / [drug in water] ) :: the ratio for the neutral species
H: Why it matters @3
- Membranes have an oily interior, so a moderately lipophilic drug crosses them readily.
- Too low a log P leaves a drug stuck in water and poorly absorbed.
- Too high a log P makes a drug trap in fat, bind proteins and clear slowly.
- Lipophilic drugs are often broken down faster by the liver as the body tries to remove them.
P: Medicinal chemists aim for a middle ground. A commonly cited sweet spot for oral drugs is a log P of roughly 1 to 3, high enough to cross membranes but low enough to stay soluble and avoid promiscuous binding. Pushing lipophilicity up often raises potency in a test tube yet worsens solubility, toxicity and metabolism, so raw potency alone can mislead a project.
X: Reading a partition measurement.
> A compound is shaken with equal volumes of octanol and water.
> At equilibrium the octanol holds 100 units and the water holds 1 unit.
> P = 100 / 1 = 100.
> log P = log(100) = 2, a moderately lipophilic drug.
K: Lipophilicity, captured as log P for the neutral form and log D for the real mixture at a given pH, must be balanced: enough to cross membranes but not so much that solubility, selectivity and clearance suffer.
!: Treating log P and log D as the same thing. For an ionisable drug they differ, sometimes by several units, because log D includes the charged form that dominates at physiological pH.
EV: established | The octanol-water partition coefficient is the standard measure of lipophilicity in drug design (Leeson and Springthorpe, 2007).
T: Lipophilicity | A molecule's tendency to dissolve in fats and oils rather than water
T: log P | The logarithm of the octanol-water partition coefficient of the neutral form
T: log D | The logarithm of the distribution coefficient over all forms at a stated pH
SUM: log P measures how a neutral drug splits between octanol and water.
SUM: log D accounts for ionisation at a chosen pH, usually 7.4.
SUM: A mid-range lipophilicity balances membrane crossing against solubility and clearance.
SRC: Leeson P. D. and Springthorpe B., "The influence of drug-like concepts on decision-making in medicinal chemistry", Nature Reviews Drug Discovery 6, 881-890 | primary | 2007
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: What does log P measure? | How a neutral molecule partitions between octanol and water.
Q: Why is log D used instead of log P for an ionisable drug? | It accounts for the charged forms present at a given pH.
M1#chemistry-u18-14-q1@1: What does a partition coefficient P describe? | The ratio of a drug's concentration in octanol to that in water | The rate at which a drug dissolves in the stomach | The number of hydrogen bonds a drug can form | The dose of a drug needed for an effect | P compares how a compound distributes between an oily phase and water at equilibrium.
M2#chemistry-u18-14-q2@2: Why can log D differ sharply from log P for a weak acid? | Log D includes the ionised form that appears once the acid loses a proton | Log D is always measured in pure octanol with no water phase present | Log D ignores the neutral form of the molecule entirely at every pH | Log D only applies to gases dissolving in a liquid, not to drugs | Ionisation at the chosen pH changes how the drug distributes, which log D captures.
NUM1#chemistry-u18-14-q3@1: A drug has 1000 units in octanol and 10 in water at equilibrium. What is its log P? | 2 | 0 | log P | P = 1000 / 10 = 100, and log(100) = 2.
M3#chemistry-u18-14-q4@3: Why does pushing a lead's log P ever higher often harm the project despite rising potency? | Solubility, selectivity and clearance tend to worsen as lipophilicity climbs | The drug becomes unable to bind any protein target at all | Higher log P always makes a drug too water-soluble to absorb | Lipophilicity has no effect once a drug reaches the blood | Very lipophilic drugs dissolve poorly, bind many proteins and are cleared unpredictably.
SA2#chemistry-u18-14-q5@1,3: Explain what lipophilicity is and why medicinal chemists aim for a balanced value. | Lipophilicity is a molecule's preference for an oily phase over water, measured as the partition coefficient P between octanol and water, reported as log P for the neutral form. For ionisable drugs the distribution coefficient log D, measured at pH 7.4, is more realistic because it counts the charged species. A moderate lipophilicity, often log P around 1 to 3, lets a drug cross the oily interior of membranes while staying soluble. Too low and it is poorly absorbed; too high and it is poorly soluble, binds proteins indiscriminately and is cleared erratically. | Partition coefficient ; log P and log D ; Membrane crossing ; Solubility trade-off ; Clearance

## Solubility and permeability
LV: Year 1 · Application
S: A drug must dissolve in the gut and then cross cell membranes to reach the blood. Solubility and permeability together set how much of an oral dose is absorbed.
O: Explain aqueous solubility and its role in absorption
O: Explain membrane permeability and how it is measured
O: Describe how solubility and permeability are classified together
H: Aqueous solubility @1
- **Solubility** is the maximum amount of a drug that dissolves in water at a given temperature.
- Only dissolved drug can be absorbed, so a poorly soluble drug may never reach the blood.
- Solubility falls as a molecule becomes larger, flatter and more lipophilic.
- Crystalline packing also matters: a tightly packed crystal is harder to dissolve.
H: Membrane permeability @2
- **Permeability** is how readily a drug passes through a cell membrane.
- The membrane is a lipid bilayer, so a drug must shed its water shell and slip through the oily core.
- Small, moderately lipophilic, uncharged molecules permeate best.
- Many hydrogen-bond donors or a permanent charge slow passage down.
DNEED: A lipid bilayer in cross-section with a small uncharged drug slipping through the oily core, beside a charged, heavily hydrated molecule blocked at the surface, arrows showing the easy and hard paths
H: Classifying both together @3
- Solubility and permeability pull in opposite directions: raising lipophilicity aids one and harms the other.
- The **Biopharmaceutics Classification System (BCS)** sorts drugs into four classes by high or low solubility and permeability.
- Class 1 drugs are soluble and permeable and absorb well.
- Class 4 drugs are poor at both and are the hardest to develop.
P: These two properties are the gatekeepers of oral absorption. A drug can be highly permeable yet absorb poorly because it never dissolves, or dissolve freely yet fail to cross the gut wall. Formulation tricks such as salts, smaller particle size or amorphous forms can rescue a solubility problem, which is why BCS Class 2 drugs, permeable but poorly soluble, are often still developable.
X: Diagnosing an absorption problem.
> A candidate shows strong target binding but low blood levels after an oral dose.
> In the lab it dissolves readily in water.
> A cell-layer assay shows it barely crosses the membrane.
> The limiting step is permeability, not solubility, so the chemist reduces polar groups.
K: Oral absorption needs both adequate solubility, so the drug dissolves in the gut, and adequate permeability, so it crosses the gut wall; the BCS classifies candidates by how well they meet each, and the two properties often trade off against each other.
!: Assuming good solubility guarantees absorption. A freely soluble drug still fails if it cannot cross the intestinal membrane.
EV: established | The Biopharmaceutics Classification System links solubility and permeability to oral absorption (Amidon et al., 1995).
T: Solubility | The maximum amount of a substance that dissolves in a solvent at equilibrium
T: Permeability | The ease with which a molecule crosses a biological membrane
T: Biopharmaceutics Classification System | A scheme grouping drugs by their solubility and permeability
SUM: Only dissolved drug can be absorbed, so solubility limits uptake.
SUM: Permeability sets how readily a dissolved drug crosses the gut wall.
SUM: The BCS groups drugs into four classes by high or low solubility and permeability.
SRC: Amidon G. L. et al., "A theoretical basis for a biopharmaceutic drug classification", Pharmaceutical Research 12, 413-420 | primary | 1995
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: Why must a drug dissolve before it is absorbed? | Only drug in solution can cross the gut wall into the blood.
Q: What two properties does the BCS use to classify a drug? | Its aqueous solubility and its membrane permeability.
M1#chemistry-u18-15-q1@1: Why can a poorly soluble drug fail to be absorbed? | Only the dissolved fraction is available to cross the gut wall | Insoluble drugs are destroyed by stomach acid at once | Solubility has no bearing on how much drug is absorbed | Undissolved crystals pass straight through the membrane | Absorption draws only on drug that is actually in solution.
M2#chemistry-u18-15-q2@2: What kind of molecule crosses a lipid membrane most easily? | A small, moderately lipophilic, uncharged molecule | A large molecule carrying a permanent positive charge | A molecule with many hydrogen-bond donors | A heavily hydrated, highly polar ion | The oily membrane core favours small, lipophilic, neutral species.
MATCH1#chemistry-u18-15-q3@3: Match each BCS class to its profile. | Class 1 = High solubility, high permeability ; Class 2 = Low solubility, high permeability ; Class 3 = High solubility, low permeability ; Class 4 = Low solubility, low permeability | The BCS crosses the two properties to give four classes.
M3#chemistry-u18-15-q4@3: Why are Class 2 drugs, permeable but poorly soluble, often still worth developing? | Formulation such as salts, smaller particles or amorphous forms can raise solubility | Their permeability can be raised by formulation, while solubility never matters | Poor solubility always stops a drug from reaching the blood, so they are cheap leads | Class 2 drugs need no formulation work of any kind before they are given | A solubility limit can frequently be overcome at the formulation stage.
SA2#chemistry-u18-15-q5@1,3: Explain how solubility and permeability together control oral absorption. | A drug must first dissolve in the gut, so aqueous solubility sets how much is available, then cross the intestinal membrane, so permeability sets how much actually enters the blood. Solubility falls with larger, flatter, more lipophilic molecules and tight crystal packing, while permeability favours small, moderately lipophilic, uncharged molecules. The two trade off, since raising lipophilicity aids permeability but harms solubility. The BCS classifies drugs by high or low values of each: Class 1 absorbs well, Class 4 is hardest, and Class 2 solubility problems can often be fixed by formulation. | Solubility ; Permeability ; Trade-off ; BCS classes ; Formulation rescue

## ADME
LV: Year 1 · Application
S: ADME stands for absorption, distribution, metabolism and excretion. Together these processes decide how much drug reaches its target, for how long, and how it leaves the body.
O: State what each letter of ADME means
O: Describe the main pharmacokinetic processes a drug undergoes
O: Explain why ADME properties shape dose and dosing interval
H: The four processes @1
- **Absorption**: the drug moves from the site of dosing into the bloodstream.
- **Distribution**: the blood carries the drug to tissues and the target.
- **Metabolism**: enzymes, mostly in the liver, chemically alter the drug.
- **Excretion**: the drug and its products leave the body, mainly in urine or bile.
HOOK: A tablet works but wears off in two hours, forcing six doses a day. Which ADME step is most likely too fast?
H: Key pharmacokinetic ideas @2
- **Bioavailability** is the fraction of an oral dose that reaches the blood unchanged.
- **First-pass metabolism** removes some drug in the gut wall and liver before it circulates.
- **Volume of distribution** describes how widely a drug spreads into tissues.
- **Clearance** and **half-life** describe how fast the drug is removed.
H: Why ADME sets the dose @3
- A drug cleared quickly needs frequent dosing or a slow-release form.
- Poor absorption or heavy first-pass loss lowers bioavailability, so the oral dose must be larger.
- Wide tissue distribution can prolong action but also store drug where it is not wanted.
- Good target binding is wasted if ADME stops the drug reaching or staying at the target.
P: Many promising compounds fail not because they bind poorly but because their ADME is wrong: they are not absorbed, are destroyed before acting, or linger too long. Modern projects test ADME early, alongside potency, so that a molecule is optimised for the whole journey through the body rather than for binding alone.
X: Reasoning about a short-acting drug.
> A drug binds its target tightly in vitro.
> Blood levels peak quickly then fall within an hour.
> Tests show the liver metabolises it rapidly.
> The chemist blocks the metabolic soft spot to extend the half-life.
K: ADME, covering absorption, distribution, metabolism and excretion, governs how much drug reaches the target and for how long; a molecule must succeed at every step, not just bind well, and these properties set the dose and dosing interval.
!: Judging a drug by target binding alone. A potent binder with poor ADME never reaches useful concentrations at the target.
EV: established | Poor pharmacokinetics was historically a leading cause of clinical drug failure (Kerns and Di, 2008).
T: Bioavailability | The fraction of an administered dose that reaches the systemic circulation unchanged
T: First-pass metabolism | Loss of drug in the gut wall and liver before it enters general circulation
T: Clearance | The volume of blood cleared of drug per unit time
SUM: ADME is absorption, distribution, metabolism and excretion.
SUM: Bioavailability is how much of an oral dose reaches the blood intact.
SUM: ADME properties set the dose size and how often it must be taken.
SRC: Kerns E. H. and Di L., Drug-like Properties: Concepts, Structure Design and Methods, Academic Press | secondary | 2008
SRC: Rang H. P. et al., Rang and Dale's Pharmacology, 9th edition, Elsevier | secondary | 2019
Q: What do the letters of ADME stand for? | Absorption, distribution, metabolism and excretion.
Q: What is first-pass metabolism? | Drug lost in the gut wall and liver before it reaches the general circulation.
M1#chemistry-u18-16-q1@1: Which process describes a drug being chemically altered by liver enzymes? | Metabolism | Absorption | Distribution | Excretion | Metabolism is the enzymatic transformation of a drug, mostly in the liver.
M2#chemistry-u18-16-q2@2: Why does heavy first-pass metabolism lower oral bioavailability? | Much of the drug is broken down in the gut wall and liver before it circulates | It speeds the drug straight to its target in the body without any loss | It increases the amount of unchanged drug that reaches the blood | It only affects drugs that are given by intravenous injection | First-pass loss removes drug before it ever reaches the systemic circulation.
M3#chemistry-u18-16-q3@3: Why does a drug that is cleared rapidly often need a slow-release formulation? | It would otherwise fall below effective levels between frequent doses | Rapid clearance means the drug never reaches the blood | Slow release lowers the total dose a patient needs | Clearance has no effect on how often a drug is given | A short half-life forces either frequent dosing or a formulation that releases slowly.
SEQ1#chemistry-u18-16-q4@1: Put the ADME journey of an oral drug in order. | Absorption from the gut into the blood ; Distribution to tissues and the target ; Metabolism by liver enzymes ; Excretion in urine or bile | The drug is taken up, spread around, altered, then removed.
SA2#chemistry-u18-16-q5@1,3: Describe the four ADME processes and explain why they shape dosing. | Absorption moves a drug from the dosing site into the blood; distribution carries it to tissues and the target; metabolism chemically alters it, mainly in the liver; and excretion removes it, chiefly in urine or bile. Bioavailability is the fraction of an oral dose reaching the blood unchanged, reduced by poor absorption and first-pass metabolism. Clearance and half-life set how fast the drug leaves. A rapidly cleared drug needs frequent or slow-release dosing, and poor bioavailability needs a larger dose, so ADME, not binding alone, governs dose and interval. | Absorption ; Distribution ; Metabolism ; Excretion ; Dosing consequences

## Drug metabolism
LV: Year 1 · Chemical reasoning
S: Drug metabolism is the body's chemical processing of a drug, usually to make it easier to excrete. It can deactivate a drug, create active or toxic products, and set how long the drug lasts.
O: Describe Phase I and Phase II metabolism
O: Explain the role of cytochrome P450 enzymes
O: Explain how metabolism affects activity and drug design
H: Phase I reactions @1
- **Phase I** adds or exposes a reactive, polar group, typically by oxidation, reduction or hydrolysis.
- Oxidation is the most common, often inserting an oxygen atom to make a hydroxyl group.
- The product is usually more water-soluble and ready for Phase II.
- Phase I can switch a drug off, leave it active, or occasionally switch it on.
H: Phase II reactions @1
- **Phase II** attaches a large, polar natural molecule to the drug, a step called conjugation.
- Common conjugates include glucuronic acid, sulfate and glutathione.
- The bulky polar group makes the product much more water-soluble and easy to excrete.
- Phase II products are usually inactive and rapidly cleared.
H: Cytochrome P450 @2
- The **cytochrome P450 (CYP)** family carries out most Phase I oxidations in the liver.
- Different CYP isoforms handle different drugs, with CYP3A4 the busiest.
- One drug can inhibit or induce a CYP enzyme, changing how another drug is metabolised.
- This is a major cause of **drug-drug interactions**.
DNEED: A cytochrome P450 active site inserting an oxygen atom into a drug C-H bond, showing the haem iron, the drug substrate and the resulting hydroxylated, more water-soluble product
H: Designing around metabolism @3
- A **metabolic soft spot** is a site readily attacked by enzymes, shortening the drug's life.
- Blocking a soft spot, for example with fluorine, can slow metabolism and extend action.
- Some drugs are deliberately activated by metabolism; these are prodrugs.
- Reactive metabolites can be toxic, so chemists avoid groups that form them.
P: Metabolism is a double-edged sword. It protects the body by clearing foreign chemicals, but it also limits a drug's duration and can turn a safe molecule into a harmful one. Understanding which enzymes act on a drug, and where, lets chemists tune half-life and avoid dangerous products and interactions.
X: Extending a drug's life.
> A drug is rapidly oxidised at one carbon by CYP3A4.
> This gives it a half-life too short for once-daily dosing.
> A chemist replaces the vulnerable hydrogens with fluorine.
> The soft spot is blocked, metabolism slows and the half-life lengthens.
K: Metabolism processes a drug in two stages, Phase I adding or exposing a polar group, often by cytochrome P450 oxidation, and Phase II conjugating a bulky polar molecule; it controls duration, can create active or toxic products and underlies many drug-drug interactions.
!: Assuming metabolites are always inactive. Some are more active or more toxic than the parent drug, and prodrugs rely on metabolism to switch on.
EV: established | Cytochrome P450 enzymes carry out the majority of Phase I drug oxidations (Guengerich, 2008).
T: Phase I metabolism | Reactions that add or expose a polar group, mainly oxidation, reduction or hydrolysis
T: Phase II metabolism | Conjugation of a bulky polar molecule to aid excretion
T: Cytochrome P450 | A liver enzyme family responsible for most Phase I drug oxidations
SUM: Phase I adds or exposes a polar group, usually by oxidation.
SUM: Phase II conjugates a bulky polar molecule to speed excretion.
SUM: Cytochrome P450 enzymes drive most Phase I oxidations and many drug interactions.
SRC: Guengerich F. P., "Cytochrome P450 and chemical toxicology", Chemical Research in Toxicology 21, 70-83 | primary | 2008
SRC: Rang H. P. et al., Rang and Dale's Pharmacology, 9th edition, Elsevier | secondary | 2019
Q: What is the usual purpose of Phase II conjugation? | To attach a bulky polar group that makes the drug easy to excrete.
Q: What is a metabolic soft spot? | A site on a drug that enzymes attack readily, shortening its life.
M1#chemistry-u18-17-q1@1: Which description fits Phase II metabolism? | Conjugation of a bulky polar molecule onto the drug | Oxidation that inserts a single oxygen atom | Hydrolysis of an ester bond in the drug | Reduction of a nitro group to an amine | Phase II attaches large polar groups such as glucuronic acid to aid excretion.
M2#chemistry-u18-17-q2@2: Why can one drug change how another is metabolised? | It can inhibit or induce a shared cytochrome P450 enzyme | Drugs never share the same metabolic enzymes | Metabolism occurs only in the kidney, not the liver | Phase I reactions cannot be altered by other molecules | Competing at or altering a CYP isoform shifts the other drug's clearance.
NUM1#chemistry-u18-17-q3@1: A drug's blood level falls from 80 to 40 to 20 mg/L over successive equal intervals. How many half-lives are shown? | 2 | 0 | half-lives | Each halving is one half-life, and the level halves twice.
M3#chemistry-u18-17-q4@3: Why might adding fluorine at a metabolic soft spot lengthen a drug's half-life? | It blocks the site where an enzyme would otherwise oxidise the drug | It makes the drug far more water-soluble and quickly excreted | It converts the drug into an inactive conjugate at once | Fluorine speeds up every Phase I oxidation reaction | Protecting the vulnerable position slows enzymatic attack and extends action.
SA2#chemistry-u18-17-q5@1,3: Explain Phase I and Phase II metabolism and how they guide drug design. | Phase I adds or exposes a polar group, usually by oxidation but also reduction or hydrolysis, often through cytochrome P450 enzymes in the liver, which can deactivate, preserve or activate a drug. Phase II conjugates a bulky polar molecule such as glucuronic acid, sulfate or glutathione, making the product water-soluble and usually inactive for excretion. Because CYP enzymes can be inhibited or induced, metabolism underlies drug-drug interactions. Chemists block metabolic soft spots, for example with fluorine, to extend half-life, exploit metabolism in prodrugs, and avoid groups forming toxic metabolites. | Phase I ; Phase II ; Cytochrome P450 ; Interactions ; Design strategy

## Structure-based drug design
LV: Year 1 · Chemical reasoning
S: Structure-based drug design uses the three-dimensional shape of a target's binding site to design molecules that fit it. It starts from the protein and builds a drug to match.
O: Explain how a protein structure guides drug design
O: Describe how a known structure is obtained
O: Explain the design cycle of fit, test and refine
H: Starting from the target @1
- **Structure-based design** begins with the 3D structure of the target's binding site.
- The chemist designs molecules shaped to complement that pocket.
- Groups are placed to make hydrogen bonds, hydrophobic contacts and electrostatic links.
- The approach needs the target structure to be known in detail.
HOOK: If you could see the exact shape of a lock, how would that change the way you cut a key?
H: Seeing the target @2
- **X-ray crystallography** has long given most protein structures at atomic resolution.
- **Cryo-electron microscopy** now solves large and membrane proteins that resist crystallisation.
- **NMR spectroscopy** gives structures of smaller proteins in solution.
- A structure of the protein with a bound ligand shows exactly how a molecule sits in the pocket.
H: The design cycle @3
- A candidate is designed to fit the pocket, then made and tested for binding.
- A new structure of the protein with the candidate reveals what fits and what clashes.
- The molecule is refined to fill empty space and remove clashes.
- The cycle of design, synthesis and structure repeats until potency is reached.
DNEED: A protein binding pocket shown as a surface with a small-molecule ligand docked inside, dashed lines marking hydrogen bonds to pocket residues and shaded regions showing hydrophobic contact
P: Structure-based design turns guesswork into reasoning. Seeing the pocket lets a chemist understand why a change helps or hurts, rather than testing blindly. It has driven the design of many enzyme inhibitors, where a molecule is tailored to block the active site, and works best when high-quality structures of the target bound to ligands are available.
X: Filling a pocket.
> A structure shows an inhibitor binds but leaves a small empty pocket beside it.
> The chemist adds a methyl group pointing into that empty space.
> A new structure confirms the group fills the pocket with good contacts.
> Binding improves because more of the drug touches the protein.
K: Structure-based drug design starts from the 3D structure of the target, obtained by X-ray crystallography, cryo-EM or NMR, and designs molecules to complement the binding pocket, refining them through repeated cycles of design, synthesis and structure determination.
!: Assuming a single static structure tells the whole story. Proteins flex and pockets can open or close, so one snapshot may mislead.
EV: established | Structure-based design using protein crystal structures is a mainstay of modern drug discovery (Blundell, 1996).
T: Structure-based drug design | Designing molecules to fit a target's 3D binding site
T: X-ray crystallography | A method giving atomic-resolution structures from crystals
T: Cryo-electron microscopy | A method solving structures of large or membrane proteins from frozen samples
SUM: Structure-based design starts from the 3D shape of the target's pocket.
SUM: X-ray crystallography, cryo-EM and NMR reveal those structures.
SUM: Candidates are refined through repeated design, synthesis and structure cycles.
SRC: Blundell T. L., "Structure-based drug design", Nature 384, 23-26 | primary | 1996
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: What does structure-based drug design start from? | The 3D structure of the target's binding site.
Q: Which method now solves large membrane protein structures that resist crystallisation? | Cryo-electron microscopy.
M1#chemistry-u18-18-q1@1: What is the starting point for structure-based drug design? | The 3D structure of the target's binding site | A list of the drug's possible side effects | The price of making the final molecule | The patient's genetic test results | Structure-based design builds a molecule to complement the known pocket.
M2#chemistry-u18-18-q2@2: Why is a structure of the protein bound to a ligand so useful? | It shows exactly how a molecule sits and contacts the pocket | It reveals the market value of the finished drug | It measures the drug's solubility in the stomach | It predicts how the patient will feel on the drug | The bound complex pinpoints the real contacts to build on.
MATCH1#chemistry-u18-18-q3@2: Match each method to what it is best suited for. | X-ray crystallography = Atomic detail from crystals ; Cryo-EM = Large or membrane proteins ; NMR = Small proteins in solution ; Bound complex = Showing the ligand in place | Each technique has a niche in structural biology.
M3#chemistry-u18-18-q4@3: Why might designing from a single crystal structure mislead a chemist? | Proteins flex, so one snapshot may not show how the pocket really moves | Crystal structures show the bound drug but never the protein around it | A single crystal structure always captures every possible binding mode | Protein shape is fixed and can never change when a drug binds to it | A static image can miss conformational changes that matter for binding.
SA2#chemistry-u18-18-q5@1,3: Explain how structure-based drug design works and what it needs. | It begins with the three-dimensional structure of the target's binding site, usually from X-ray crystallography, cryo-electron microscopy for large or membrane proteins, or NMR for small proteins in solution. The chemist designs a molecule shaped to complement the pocket, placing groups to form hydrogen bonds, hydrophobic contacts and electrostatic links. A candidate is made, tested and co-crystallised with the protein to see what fits and what clashes, then refined to fill empty space and remove clashes. The cycle repeats until potency is reached, though proteins flex, so one snapshot can mislead. | 3D structure ; Structural methods ; Complementary design ; Design cycle ; Protein flexibility

## Ligand-based drug design
LV: Year 1 · Chemical reasoning
S: Ligand-based drug design works without a known target structure. It learns from molecules that are known to bind, inferring the shape and features a successful drug must have.
O: Explain when ligand-based design is used
O: Describe the pharmacophore and similarity approaches
O: Contrast ligand-based with structure-based design
H: When the target is a mystery @1
- **Ligand-based design** is used when the target's 3D structure is unknown.
- It relies instead on a set of molecules already known to bind the target.
- By comparing active and inactive molecules, chemists infer what features matter.
- The target's shape is deduced indirectly from the ligands that fit it.
H: Pharmacophores and similarity @2
- A **pharmacophore** is the arrangement of features, such as a donor, an acceptor and a ring, needed for activity.
- Active molecules are overlaid to find the features they share.
- **Similarity searching** finds new molecules resembling a known active one.
- The assumption is that similar molecules tend to have similar activity.
H: Choosing an approach @3
- Structure-based design needs the protein structure; ligand-based does not.
- Ligand-based design needs a good set of known actives, ideally with a range of activity.
- The two are often combined when both a structure and known ligands exist.
- Ligand-based models can rank many candidate molecules quickly before synthesis.
DNEED: Several active molecules overlaid in 3D so their shared features line up, with coloured spheres marking a hydrogen-bond donor, an acceptor and an aromatic ring to define the pharmacophore
P: Ligand-based design is the natural choice early in a project, or for targets that resist structural study, such as some membrane receptors. It turns a collection of known binders into a rule for what a new binder should look like. Although it cannot see the pocket directly, a carefully built model can be strikingly good at picking active molecules from large libraries.
X: Building a pharmacophore.
> Five molecules all block the same receptor with similar potency.
> Overlaid, they share a basic nitrogen, an aromatic ring and a hydrogen-bond acceptor at fixed distances.
> This arrangement becomes the pharmacophore.
> New molecules matching it are prioritised for synthesis.
K: Ligand-based drug design works without the target's structure by learning from known active molecules, using pharmacophores and similarity to capture the features needed for activity; it complements structure-based design and is vital when no structure is available.
!: Assuming similar structure always means similar activity. Small changes, an activity cliff, can sharply raise or abolish binding.
EV: established | Ligand-based methods are central to discovery when target structures are unavailable (Bajorath, 2002).
T: Ligand-based drug design | Designing drugs from known active molecules without the target structure
T: Pharmacophore | The 3D arrangement of features a molecule needs to be active
T: Similarity searching | Finding new molecules that resemble a known active compound
SUM: Ligand-based design is used when the target structure is unknown.
SUM: Pharmacophores capture the shared features of known active molecules.
SUM: It complements structure-based design and screens libraries quickly.
SRC: Bajorath J., "Integration of virtual and high-throughput screening", Nature Reviews Drug Discovery 1, 882-894 | primary | 2002
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: When is ligand-based drug design used instead of structure-based? | When the 3D structure of the target is not known.
Q: What is the key assumption behind similarity searching? | Molecules similar to a known active tend to share its activity.
M1#chemistry-u18-19-q1@1: When is ligand-based drug design the natural choice? | When the target's 3D structure is not known | When the drug is already approved for sale | When only the patient's age is known | When the target has no binding site at all | Ligand-based design infers requirements from known binders without a structure.
M2#chemistry-u18-19-q2@2: What does a pharmacophore describe? | The arrangement of features a molecule needs to be active | The total cost of synthesising the molecule at scale | The colour and melting point of the pure drug | The dose that a patient should be given each day | A pharmacophore captures the spatial pattern of features required for binding.
M3#chemistry-u18-19-q3@3: Why does an activity cliff challenge similarity-based design? | Two very similar molecules can differ sharply in activity | Similar molecules always have identical activity | Activity never depends on small structural changes | Similarity searching ignores molecular structure entirely | A small change can abolish or boost binding, breaking the similarity assumption.
SEQ1#chemistry-u18-19-q4@2: Put the steps of building a pharmacophore in order. | Collect molecules known to be active ; Overlay them to align shared features ; Identify the common arrangement of groups ; Use it to prioritise new molecules | Shared features of actives define the model that guides new design.
SA2#chemistry-u18-19-q5@1,3: Explain ligand-based drug design and how it differs from structure-based design. | Ligand-based design is used when the target's structure is unknown, inferring the needed features from molecules already known to bind. Comparing active and inactive compounds reveals what matters, and overlaying actives defines a pharmacophore, the arrangement of features such as a donor, an acceptor and a ring required for activity. Similarity searching finds new molecules resembling known actives, on the assumption that similar molecules share activity, though activity cliffs can break this. Unlike structure-based design, it needs no protein structure, only a good set of known actives, and the two are often combined. | No structure needed ; Known actives ; Pharmacophore ; Similarity ; Comparison

## Molecular docking
LV: Year 1 · Chemical reasoning
S: Molecular docking predicts how a small molecule fits into a target's binding site and estimates how well it binds. It lets chemists screen many molecules on a computer before making any.
O: Explain what molecular docking predicts
O: Describe how poses are generated and scored
O: State the strengths and limits of docking
H: Posing the ligand @1
- **Docking** places a candidate molecule into a target's binding site on a computer.
- It searches for the best **pose**, the position and orientation inside the pocket.
- Rotatable bonds let the molecule flex to fit the available space.
- The aim is to find how the molecule would most likely sit if it bound.
IX: docking
H: Scoring the fit @2
- A **scoring function** estimates binding strength for each pose.
- It rewards hydrogen bonds, hydrophobic contacts and electrostatic matches.
- It penalises steric clashes where atoms overlap.
- The best-scoring pose is taken as the predicted binding mode.
H: Uses and limits @3
- **Virtual screening** docks huge libraries to rank molecules worth making.
- Docking is fast and cheap compared with making and testing real molecules.
- Scoring functions are approximate, so rankings are not always reliable.
- Treating the protein as rigid, ignoring flexibility, can give wrong poses.
P: Docking is a workhorse of computational drug discovery. It cannot replace laboratory testing, but it narrows millions of possibilities to a shortlist that chemists can actually make. Its weakness is the scoring function: predicting binding free energy accurately is genuinely hard, so docking is best at telling likely binders from non-binders rather than ranking close rivals precisely.
X: Screening a library.
> A chemist has a crystal structure of the target pocket.
> One million library molecules are docked into it overnight.
> Each is given a pose and a score.
> The top few hundred are selected for laboratory testing.
K: Molecular docking predicts the pose of a molecule in a binding site and scores how well it fits, enabling virtual screening of large libraries; it is fast and useful but limited by approximate scoring functions and by treating proteins as rigid.
!: Trusting a docking score as a true binding affinity. Scores are rough estimates, useful for ranking but not for exact prediction.
EV: established | Docking and virtual screening are widely used to prioritise compounds for synthesis (Kitchen et al., 2004).
T: Molecular docking | Predicting how a molecule fits and binds in a target site on a computer
T: Pose | A predicted position and orientation of a molecule in the binding site
T: Scoring function | A formula estimating the binding strength of a docked pose
SUM: Docking predicts the pose of a molecule in a binding site.
SUM: A scoring function estimates how strongly each pose binds.
SUM: Virtual screening docks large libraries but scoring is only approximate.
SRC: Kitchen D. B. et al., "Docking and scoring in virtual screening for drug discovery", Nature Reviews Drug Discovery 3, 935-949 | primary | 2004
SRC: Leach A. R., Molecular Modelling: Principles and Applications, 2nd edition, Pearson | secondary | 2001
Q: What does a docking pose represent? | The predicted position and orientation of a molecule in the binding site.
Q: Why should a docking score not be read as a true binding affinity? | Scoring functions are approximate and best used only for ranking.
M1#chemistry-u18-20-q1@1: What does molecular docking predict? | How a molecule fits and sits in a target's binding site | How much the finished drug will cost to make | The patient's response to a dose of the drug | The melting point of the crystalline drug | Docking finds the likely pose of a molecule in the pocket.
M2#chemistry-u18-20-q2@2: What does a scoring function reward and penalise? | It rewards favourable contacts and penalises steric clashes | It rewards clashes and penalises hydrogen bonds | It ignores both contacts and clashes entirely | It rewards only the molecule's molecular weight | Scoring estimates binding by weighing good contacts against overlaps.
M3#chemistry-u18-20-q3@3: Why is docking better at telling binders from non-binders than at ranking close rivals? | Scoring functions estimate binding too roughly for fine distinctions | Docking measures exact binding free energy every time | Docking cannot distinguish binders from non-binders at all | Close rivals always dock in identical poses | Approximate scoring separates likely binders well but blurs small differences.
NUM1#chemistry-u18-20-q4@3: A library of 2,000,000 molecules is docked and the top 0.01 percent are kept. How many molecules advance? | 200 | 0 | molecules | 0.01 percent of 2,000,000 is 2,000,000 x 0.0001 = 200.
SA2#chemistry-u18-20-q5@1,3: Explain how molecular docking works and what its limits are. | Docking places a candidate molecule into a target's binding site on a computer and searches for the best pose, its position and orientation, allowing rotatable bonds to flex it into the pocket. A scoring function then estimates binding strength, rewarding hydrogen bonds, hydrophobic contacts and electrostatic matches while penalising steric clashes, and the best-scoring pose is taken as the predicted binding mode. Docking drives virtual screening, ranking huge libraries cheaply, but scoring functions are approximate and proteins are often treated as rigid, so it best separates likely binders from non-binders rather than ranking close rivals. | Pose searching ; Scoring ; Virtual screening ; Approximate scores ; Rigid-protein limit

## Quantitative structure-activity relationships
LV: Year 1 · Chemical reasoning
S: A quantitative structure-activity relationship, or QSAR, is a mathematical model linking molecular properties to biological activity. It lets chemists predict the activity of untested molecules.
O: Explain what a QSAR model relates
O: Describe common descriptors used in QSAR
O: State the uses and pitfalls of QSAR
H: From structure to a number @1
- A **QSAR** relates numerical properties of molecules to their measured activity.
- Activity, such as potency, is fitted to **descriptors** of structure.
- The model is built from a training set of molecules with known activity.
- Once built, it predicts the activity of new, untested molecules.
E: activity = c_{0} + c_{1}(descriptor 1) + c_{2}(descriptor 2) + ... :: a simple linear QSAR
H: Describing a molecule @2
- **Lipophilicity** (log P) often correlates with potency and membrane crossing.
- **Electronic descriptors**, such as Hammett constants, capture how groups donate or withdraw electrons.
- **Steric descriptors** capture the size and shape of substituents.
- Hansch analysis combines lipophilic, electronic and steric terms in one equation.
H: Power and pitfalls @3
- A good QSAR guides which molecule to make next, saving synthesis effort.
- It only predicts reliably for molecules similar to its training set.
- **Overfitting** a model to noise gives false confidence and poor predictions.
- A correlation is not a mechanism; a descriptor may track activity without causing it.
DNEED: A scatter plot of measured biological activity against log P for a series of analogues, with a fitted trend line and a highlighted point showing a predicted activity for an untested molecule
P: QSAR was one of the first ways to make medicinal chemistry quantitative, pioneered by Hansch in the 1960s. It converts the intuition that structure controls activity into equations that can be tested and used to predict. Its honesty depends on validation: a model must be checked against molecules it was not trained on, or it risks fitting noise rather than real chemistry.
X: Using a simple QSAR.
> A series of analogues shows activity rising with log P up to a point.
> A QSAR fits activity against log P for the training molecules.
> A new analogue has a log P in the useful range.
> The model predicts it should be highly active, so it is made and tested.
K: A QSAR is a validated mathematical model relating molecular descriptors, such as lipophilicity, electronic and steric terms, to activity; it predicts the activity of similar untested molecules but must be validated and used within the range of its training data.
!: Extrapolating a QSAR far beyond its training set. Predictions for very different molecules are unreliable, and overfitted models mislead.
EV: established | Hansch analysis established the quantitative link between physicochemical descriptors and activity (Hansch and Fujita, 1964).
T: QSAR | A mathematical model relating molecular descriptors to biological activity
T: Descriptor | A numerical property of a molecule used in a QSAR
T: Overfitting | Fitting a model to noise so it predicts new data poorly
SUM: A QSAR relates molecular descriptors to measured activity.
SUM: Descriptors include lipophilic, electronic and steric properties.
SUM: QSAR predicts reliably only for molecules like its training set.
SRC: Hansch C. and Fujita T., "Rho-sigma-pi analysis: a method for the correlation of biological activity and chemical structure", Journal of the American Chemical Society 86, 1616-1626 | primary | 1964
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: What does a QSAR model relate? | Numerical molecular descriptors to biological activity.
Q: Why must a QSAR be used within the range of its training data? | It predicts reliably only for molecules similar to those it was built from.
M1#chemistry-u18-21-q1@1: What does a QSAR model relate? | Numerical descriptors of structure to biological activity | The price of a drug to its systematic chemical name | A patient's age to their measured blood pressure | Daily weather conditions to a reaction's yield | A QSAR fits measured activity to numbers describing molecular structure.
M2#chemistry-u18-21-q2@2: Which descriptor would a QSAR use to capture lipophilicity? | log P, the octanol-water partition coefficient | The melting point of the pure solid | The patient's recommended daily dose | The colour of the crystalline drug | Lipophilicity is quantified by the octanol-water partition coefficient, log P.
M3#chemistry-u18-21-q3@3: Why does overfitting a QSAR to its training data cause problems? | The model fits noise and then predicts new molecules poorly | Overfitting always improves predictions on new molecules | A fitted model can never be tested on fresh data | Overfitting removes all descriptors from the model | Modelling noise gives false confidence and weak out-of-sample predictions.
MATCH1#chemistry-u18-21-q4@2: Match each descriptor type to what it captures. | Lipophilic = Octanol-water partitioning ; Electronic = Electron donating or withdrawing ; Steric = Size and shape of a group ; Hansch = All three combined | QSAR descriptors capture distinct physical effects on activity.
SA2#chemistry-u18-21-q5@1,3: Explain what a QSAR is, the descriptors it uses, and its pitfalls. | A QSAR is a mathematical model relating numerical descriptors of molecular structure to measured biological activity, built from a training set of molecules with known activity so it can predict untested ones. Descriptors include lipophilicity such as log P, electronic descriptors such as Hammett constants, and steric descriptors for substituent size; Hansch analysis combines all three in one equation. A good QSAR guides which molecule to make next, but predicts reliably only for molecules like its training set, can be overfitted to noise, and a correlation need not be causal, so models must be validated on data not used to build them. | Model definition ; Descriptors ; Hansch analysis ; Validity range ; Overfitting

## Prodrugs
LV: Year 1 · Application
S: A prodrug is an inactive molecule that the body converts into the active drug. It is a way to fix a problem with absorption, stability, taste or targeting without changing the active part itself.
O: Define a prodrug and how it is activated
O: Explain the problems prodrugs solve
O: Give examples of prodrug strategies
H: What a prodrug is @1
- A **prodrug** is given in an inactive form and converted to the active drug in the body.
- Activation is usually by enzymes, often by Phase I or Phase II metabolism.
- The active drug is masked by a chemical group that is later removed.
- The mask changes the molecule's properties without changing the active part.
HOOK: A drug works well but is destroyed in the stomach before it is absorbed. How could you protect it on the way in?
H: Problems prodrugs solve @2
- **Poor absorption**: a masking group can raise lipophilicity so the drug crosses the gut.
- **Instability**: a fragile group can be protected until the drug is safely inside.
- **Bad taste or irritation**: masking can make a drug tolerable to take.
- **Targeting**: a group removed only at the site of action concentrates the drug there.
H: Prodrug strategies @3
- An **ester** of a carboxylic acid or alcohol is cleaved by esterase enzymes in the body.
- A polar drug can be esterified to raise lipophilicity and improve absorption.
- Some prodrugs are activated only by enzymes found at the target, aiding selectivity.
- The mask must release the active drug cleanly, without a toxic by-product.
DNEED: A prodrug molecule with its masking ester group highlighted, an arrow labelled esterase enzyme pointing to the active drug plus the released alcohol or acid fragment
P: Prodrugs let chemists keep an active molecule that binds its target well, while solving a separate delivery problem by attaching and later removing a group. The classic case is making an ester of a polar drug so it crosses the gut, after which esterases in the blood unmask the active acid. The skill lies in choosing a mask that is stable until needed and releases the drug cleanly.
X: An ester prodrug.
> An active drug is a carboxylic acid, too polar to be absorbed well.
> It is converted to an ethyl ester, which is more lipophilic.
> The ester crosses the gut wall into the blood.
> Esterase enzymes cleave it, releasing the active acid inside the body.
K: A prodrug is an inactive form of a drug, converted to the active molecule in the body, usually by enzymes; it solves problems of absorption, stability, taste or targeting by masking the drug with a group that is later removed cleanly.
!: Thinking a prodrug is simply a weaker version of the drug. It is inactive as given and only works once the body unmasks the active molecule.
EV: established | Prodrug strategies are an established way to improve drug delivery (Rautio et al., 2008).
T: Prodrug | An inactive compound converted to the active drug in the body
T: Ester prodrug | A prodrug masked as an ester, cleaved by esterase enzymes
T: Activation | The in-body conversion of a prodrug to its active form
SUM: A prodrug is inactive until the body converts it to the active drug.
SUM: Masking groups fix absorption, stability, taste or targeting problems.
SUM: Esters are a common mask, cleaved by esterase enzymes.
SRC: Rautio J. et al., "Prodrugs: design and clinical applications", Nature Reviews Drug Discovery 7, 255-270 | primary | 2008
SRC: Patrick G. L., An Introduction to Medicinal Chemistry, 6th edition, Oxford University Press | secondary | 2017
Q: What is a prodrug? | An inactive molecule the body converts into the active drug.
Q: How are ester prodrugs activated in the body? | Esterase enzymes cleave the ester to release the active drug.
M1#chemistry-u18-22-q1@1: What is a prodrug? | An inactive form converted to the active drug in the body | A drug that is twice as strong as the normal version | A drug that only works outside the body, on the skin | A mixture of two different active drugs in one tablet | A prodrug is given inactive and unmasked to the active drug inside the body.
M2#chemistry-u18-22-q2@2: Why might a polar drug be made into an ester prodrug? | The ester is more lipophilic and crosses the gut wall better | The ester makes the drug far more water-soluble | Esters cannot be broken down in the body at all | The ester form is already more active than the drug | Masking the polar acid as an ester improves absorption, then esterases release it.
MATCH1#chemistry-u18-22-q3@2: Match each problem to the prodrug strategy that addresses it. | Poor absorption = Mask to raise lipophilicity ; Fragile group = Protect until inside the body ; Bad taste = Mask to make tolerable ; Off-target action = Activate only at the target | Each masking choice fixes a specific delivery problem.
M3#chemistry-u18-22-q4@3: Why must the masking group of a prodrug release the drug cleanly? | A toxic by-product from the mask would harm the patient | The mask should never be removed from the drug | Clean release makes the active drug less potent | The by-product is needed as a second active drug | The unmasking must free the active drug without producing a harmful fragment.
SA2#chemistry-u18-22-q5@1,3: Explain what a prodrug is, the problems it solves and a common strategy. | A prodrug is an inactive molecule converted to the active drug in the body, usually by enzymes, with the active part masked by a group that is later removed without changing the drug itself. Prodrugs solve delivery problems: masking can raise lipophilicity for poor absorption, protect a fragile group for instability, hide a bad taste, or restrict activation to the target site for selectivity. A common strategy is to make an ester of a polar drug so it crosses the gut, after which esterase enzymes cleave it to release the active drug. The mask must release the drug cleanly, without a toxic by-product. | Definition ; Activation ; Problems solved ; Ester strategy ; Clean release

## Drug formulation chemistry
LV: Year 1 · Application
S: Formulation is turning an active drug into a medicine a patient can take. The chemistry of salts, solid forms and excipients decides how well the drug dissolves, stays stable and is delivered.
O: Explain why an active drug must be formulated
O: Describe salt forms and solid forms of a drug
O: Explain the role of excipients
H: Why formulate @1
- An active drug on its own is rarely suitable to swallow or inject.
- **Formulation** combines the drug with other materials to make a usable medicine.
- It controls the dose, how fast the drug dissolves and how stable it is.
- The same drug can be a tablet, capsule, solution or injection depending on the formulation.
H: Salts and solid forms @2
- Many drugs are weak acids or bases and are made into **salts** to improve solubility.
- A hydrochloride or sodium salt often dissolves far better than the neutral form.
- A drug can crystallise in different **polymorphs**, solid forms with different packing.
- Polymorphs can differ in solubility and stability, so the right form must be chosen and kept.
H: Excipients @3
- **Excipients** are the inactive ingredients added around the drug.
- **Binders** and **fillers** give a tablet bulk and hold it together.
- **Disintegrants** make a tablet break up so the drug can dissolve.
- Coatings protect the drug, mask taste or control where it is released.
DNEED: A tablet shown in cross-section with its parts labelled: the active drug particles, filler, binder, disintegrant and an outer coating, with an arrow showing it breaking up to release the drug
P: Formulation is where chemistry meets the patient. A molecule that binds its target perfectly is useless if it cannot be made into a stable, dissolvable dose. Choosing a salt and a polymorph controls solubility and shelf life, while excipients turn a powder into a reliable tablet. An amorphous form or smaller particles can rescue a poorly soluble drug, though amorphous forms may be less stable.
X: Choosing a salt.
> An active base dissolves poorly in water as the free base.
> It is reacted with hydrochloric acid to form the hydrochloride salt.
> The salt is far more water-soluble.
> The medicine now dissolves and is absorbed reliably.
K: Formulation turns an active drug into a usable medicine by choosing a salt form and a solid form for solubility and stability, and adding excipients such as binders, fillers, disintegrants and coatings to deliver the correct dose reliably.
!: Assuming the active molecule alone is the medicine. Without the right salt, solid form and excipients it may not dissolve, stay stable or deliver a reliable dose.
EV: established | Salt and polymorph selection are routine steps in pharmaceutical development (Berge et al., 1977).
T: Formulation | Combining a drug with other materials to make a usable medicine
T: Polymorph | A distinct crystalline form of the same compound
T: Excipient | An inactive ingredient added to a medicine alongside the drug
SUM: Formulation turns an active drug into a stable, dosable medicine.
SUM: Salts and polymorphs are chosen to control solubility and stability.
SUM: Excipients such as binders, disintegrants and coatings deliver the dose.
SRC: Berge S. M. et al., "Pharmaceutical salts", Journal of Pharmaceutical Sciences 66, 1-19 | primary | 1977
SRC: Aulton M. E. and Taylor K. M. G., Aulton's Pharmaceutics, 5th edition, Elsevier | secondary | 2017
Q: Why are many drugs made into salts? | A salt form often dissolves far better than the neutral molecule.
Q: What does a disintegrant do in a tablet? | It makes the tablet break up so the drug can dissolve.
M1#chemistry-u18-23-q1@1: What is the purpose of formulation? | To turn an active drug into a usable, stable medicine | To make the drug bind its target more tightly | To change which disease the drug treats | To replace the drug with a different molecule | Formulation makes a dosable, stable medicine from the active drug.
M2#chemistry-u18-23-q2@2: Why is a drug often made into a hydrochloride or sodium salt? | The salt usually dissolves much better than the neutral form | The salt makes the drug completely insoluble in the stomach | Making a salt always changes which target the drug binds | Salts are only added to improve the taste of the tablet | Converting an acid or base to a salt improves aqueous solubility.
M3#chemistry-u18-23-q3@3: Why must a manufacturer control which polymorph of a drug is produced? | Different polymorphs can differ in solubility and stability | All polymorphs of a drug behave in exactly the same way | Polymorphs change which target the drug binds in the body | The polymorph present has no effect on the final medicine | Packing differences between polymorphs alter how the drug dissolves and keeps.
NUM1#chemistry-u18-23-q4@1: A 500 mg tablet contains 50 mg of active drug. What percentage is active drug? | 10 | 0 | percent | 50 / 500 x 100 = 10 percent, the rest being excipients.
SA2#chemistry-u18-23-q5@1,3: Explain why a drug must be formulated and the main chemical choices involved. | An active drug alone is rarely suitable to take, so formulation combines it with other materials to control the dose, dissolution rate and stability, allowing tablets, capsules, solutions or injections. Weak acids and bases are often made into salts, such as hydrochlorides or sodium salts, which dissolve far better than the neutral form. A drug can crystallise as different polymorphs that differ in solubility and stability, so the right form is chosen and maintained. Excipients, the inactive ingredients, include binders and fillers for bulk, disintegrants to make a tablet break up, and coatings to protect, mask taste or control release. | Why formulate ; Salts ; Polymorphs ; Excipients ; Reliable delivery

## Biopharmaceuticals
LV: Year 1 · Chemical reasoning
S: Biopharmaceuticals are medicines made from large biological molecules such as proteins, rather than small synthetic molecules. Their size and complexity set them apart in how they are made, delivered and act.
O: Define biopharmaceuticals and give examples
O: Contrast them with small-molecule drugs
O: Explain why they are usually injected
H: What they are @1
- **Biopharmaceuticals**, or biologics, are drugs based on large biological molecules.
- Examples include **insulin**, **monoclonal antibodies** and other therapeutic proteins.
- They are produced in living cells, not by ordinary chemical synthesis.
- Their size and structure make them very different from small-molecule drugs.
H: Big versus small @2
- A small-molecule drug has a mass of a few hundred; an antibody is tens of thousands.
- Biologics can bind large targets very selectively, reducing off-target effects.
- Their activity depends on a precise folded 3D structure, which is fragile.
- Small changes in manufacturing can alter a biologic, so each batch is tightly controlled.
H: Why injected @3
- Proteins are **digested** in the gut, so a biologic taken by mouth would be destroyed.
- They are also too large and polar to cross the gut wall.
- Most biologics are therefore given by **injection** or infusion.
- They are stored carefully, often refrigerated, to protect their fragile structure.
DNEED: A size comparison showing a small-molecule drug such as aspirin beside a Y-shaped monoclonal antibody drawn to scale, with the antibody's antigen-binding regions labelled
P: Biopharmaceuticals have transformed the treatment of cancer, autoimmune disease and diabetes, offering exquisite selectivity that small molecules struggle to match. The price is complexity: they must be grown in cells, folded correctly, kept cold and injected. Because an identical copy cannot be guaranteed, follow-on versions are called biosimilars rather than generics, reflecting that they are highly similar but not chemically identical.
X: Why insulin is injected.
> Insulin is a protein hormone.
> Taken by mouth, stomach and gut enzymes would digest it into fragments.
> The fragments would be inactive.
> So insulin is injected, bypassing the digestive system.
K: Biopharmaceuticals are large biological molecules such as proteins and monoclonal antibodies, made in living cells; they bind targets with high selectivity but depend on a fragile folded structure, so they are usually injected, stored cold and manufactured under tight control.
!: Assuming a biologic can be copied exactly like a small-molecule generic. Because it is grown in cells, a follow-on is a biosimilar, highly similar but not identical.
EV: established | Biopharmaceuticals form a major and growing class of modern medicines (Walsh, 2018).
T: Biopharmaceutical | A medicine based on a large biological molecule, made in living cells
T: Monoclonal antibody | An engineered antibody that binds a single chosen target
T: Biosimilar | A follow-on biologic highly similar, but not identical, to the original
SUM: Biopharmaceuticals are large biological molecules made in living cells.
SUM: They bind targets with high selectivity but have fragile folded structures.
SUM: They are usually injected because the gut would digest them.
SRC: Walsh G., "Biopharmaceutical benchmarks 2018", Nature Biotechnology 36, 1136-1145 | primary | 2018
SRC: Rang H. P. et al., Rang and Dale's Pharmacology, 9th edition, Elsevier | secondary | 2019
Q: What kind of molecules are biopharmaceuticals? | Large biological molecules such as proteins and antibodies.
Q: Why can most biopharmaceuticals not be taken as a tablet? | The gut would digest the protein before it could act.
M1#chemistry-u18-24-q1@1: Which of these is a biopharmaceutical? | A monoclonal antibody | Aspirin (a salicylate) | Paracetamol tablets | Ibuprofen gel | Monoclonal antibodies are large protein biologics, unlike small-molecule drugs.
M2#chemistry-u18-24-q2@2: What is an advantage of a biologic over a small-molecule drug? | It can bind large targets with very high selectivity | It is much cheaper and simpler to manufacture | It is always stable at room temperature | It can always be taken as a tablet | Large, precisely shaped biologics bind selectively, reducing off-target effects.
M3#chemistry-u18-24-q3@3: Why is a follow-on biologic called a biosimilar rather than a generic? | Grown in cells, it is highly similar but not chemically identical | It is a completely different drug from the original | It is identical in every way to the original biologic | It is a small molecule copied by synthesis | Living-cell production prevents an exact copy, so it is similar, not identical.
SEQ1#chemistry-u18-24-q4@3: Put the reasoning for injecting insulin in order. | Insulin is a protein ; Gut enzymes would digest it if swallowed ; The fragments would be inactive ; So it is injected to bypass digestion | Each step follows from a protein's fate in the digestive system.
SA2#chemistry-u18-24-q5@1,3: Explain what biopharmaceuticals are and why they are handled differently from small-molecule drugs. | Biopharmaceuticals, or biologics, are medicines based on large biological molecules such as insulin, therapeutic proteins and monoclonal antibodies, produced in living cells rather than by ordinary synthesis. They are far larger than small-molecule drugs and bind large targets with high selectivity, but their activity depends on a fragile folded 3D structure, so manufacturing is tightly controlled and a follow-on is a biosimilar, not an identical generic. Because the gut digests proteins and they are too large and polar to cross the gut wall, they are usually injected or infused and stored cold to protect their structure. | Definition ; Examples ; Selectivity ; Fragile structure ; Injection

## Computational drug discovery
LV: Year 1 · Chemical reasoning
S: Computational drug discovery uses computers to find and design drugs. From screening huge libraries to predicting properties with machine learning, it narrows vast chemical space to a few molecules worth making.
O: Describe the main computational methods in drug discovery
O: Explain virtual screening and property prediction
O: State the strengths and limits of computational methods
H: Methods at a glance @1
- **Virtual screening** docks or filters large libraries to find likely binders.
- **Molecular modelling** studies how molecules move and interact in 3D.
- **QSAR and machine learning** predict activity and properties from structure.
- **De novo design** builds new molecules atom by atom to fit a target.
H: Screening and prediction @2
- Virtual screening ranks millions of molecules far faster and cheaper than lab testing.
- Models predict ADME properties, toxicity and solubility before synthesis.
- **Machine learning** finds patterns in large datasets of known molecules.
- Early filtering lets chemists focus synthesis on the most promising few.
H: Strengths and limits @3
- Computation explores far more chemical space than any laboratory could.
- It is fast and cheap, saving months of synthesis and testing.
- Predictions are only as good as the data and models behind them.
- A computer shortlist still has to be made and tested in the laboratory.
DNEED: A funnel diagram showing chemical space narrowing in stages: a huge virtual library at the top, virtual screening and property filters in the middle, and a small shortlist of molecules to synthesise at the bottom
P: Computational drug discovery does not replace experiment; it points it in the right direction. By docking libraries, predicting properties and learning from past data, it turns an impossibly large search into a focused list. Machine learning has sharpened these predictions, but a model trained on limited or biased data can mislead, so computational results are a hypothesis to test, never a final answer.
X: A computational pipeline.
> A target structure and a library of ten million molecules are the inputs.
> Virtual screening docks the library and ranks it by predicted binding.
> Property models filter out molecules with poor predicted ADME or toxicity.
> A few hundred survivors are synthesised and tested in the laboratory.
K: Computational drug discovery uses virtual screening, molecular modelling, QSAR, machine learning and de novo design to explore vast chemical space fast and cheaply, narrowing it to a shortlist; its predictions depend on the data and models and must still be confirmed by experiment.
!: Treating a computational prediction as proof. A model's output is a hypothesis to be tested in the laboratory, not a guarantee of success.
EV: established | Computational methods are integral to modern drug discovery pipelines (Jorgensen, 2004).
T: Virtual screening | Ranking large molecular libraries on a computer to find likely binders
T: Machine learning | Finding patterns in data to predict properties or activity
T: De novo design | Building new molecules from scratch to fit a target
SUM: Computational methods explore vast chemical space quickly and cheaply.
SUM: Virtual screening and property prediction narrow libraries before synthesis.
SUM: Predictions depend on the data and must be confirmed in the laboratory.
SRC: Jorgensen W. L., "The many roles of computation in drug discovery", Science 303, 1813-1818 | primary | 2004
SRC: Leach A. R., Molecular Modelling: Principles and Applications, 2nd edition, Pearson | secondary | 2001
Q: What is the main purpose of virtual screening? | To rank large libraries on a computer and find likely binders.
Q: Why must a computational prediction be tested in the laboratory? | The prediction is a hypothesis, only as good as the data and model behind it.
M1#chemistry-u18-25-q1@1: What does virtual screening do? | Ranks large molecular libraries on a computer to find likely binders | Synthesises every molecule in a library automatically | Measures a drug's effect directly in patients | Sets the price of each candidate molecule | Virtual screening computationally prioritises molecules worth making.
M2#chemistry-u18-25-q2@2: How does machine learning help drug discovery? | It finds patterns in known data to predict activity and properties | It makes every molecule in a library active | It removes the need to test any molecule in the lab | It only works after a drug is already approved | Machine learning predicts properties from structure using patterns in past data.
M3#chemistry-u18-25-q3@3: Why must a computational shortlist still be tested in the laboratory? | Predictions are only as reliable as the data and models behind them | Computers never make any prediction errors | Laboratory testing is slower but gives the same ranking | A shortlist cannot be made into real molecules | Models can be wrong, so predictions are hypotheses needing experimental confirmation.
NUM1#chemistry-u18-25-q4@2: A library of 10,000,000 molecules is filtered to a shortlist of 500. By what factor is it reduced? | 20000 | 0 | times | 10,000,000 / 500 = 20,000, so the library shrinks 20,000-fold.
SA2#chemistry-u18-25-q5@1,3: Describe the main computational methods in drug discovery and their limits. | Computational drug discovery uses virtual screening to dock or filter large libraries for likely binders, molecular modelling to study how molecules interact in 3D, QSAR and machine learning to predict activity and ADME or toxicity properties, and de novo design to build new molecules to fit a target. These methods explore far more chemical space than any laboratory, quickly and cheaply, and let chemists focus synthesis on the most promising few. However, predictions are only as good as the data and models behind them, so a computational shortlist is a set of hypotheses that must still be synthesised and tested in the laboratory. | Methods ; Virtual screening ; Property prediction ; Vast space ; Experimental test
`;
