// SciGradify Computational Chemistry and Chemical Data Science (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Introduction to computational chemistry
LV: Year 1 · Foundation
S: Computational chemistry uses computer models built on physics, and increasingly on data, to predict how molecules behave, often before anything is made. It now sits alongside synthesis and spectroscopy as a routine way of answering chemical questions.
O: Describe what computational chemistry and chemical data science are and what they are used for
O: Explain the trade-off between accuracy, system size and computational cost
O: Outline a sound workflow for a computational study, including validation
H: What computational chemistry does
- A **model** is a simplified mathematical description of a chemical system; a **method** is the recipe used to calculate with it.
- Physics-based models range from **quantum mechanics**, which treats electrons explicitly, to **molecular mechanics**, which treats atoms as balls joined by springs.
- **Chemical data science** applies statistics and machine learning to large collections of chemical structures and measurements.
- Typical outputs are structures, relative energies, spectra, reaction barriers and predicted properties.
H: Scale and cost
- Quantum calculations handle tens to a few hundred atoms.
- Classical simulations handle up to millions of atoms over nanoseconds to microseconds.
- Data-driven models can score millions of molecules in hours, but are only as good as the data they learned from.
- **Multiscale** models couple levels: for example, a quantum description of an enzyme's active site embedded in a classical model of the rest of the protein.
E: cost ∝ Nᵖ :: computer time rises as a power p of the system size N; p is about 3 to 4 for the cheaper quantum methods and about 7 for the most accurate ones in routine use
P: The 1998 Nobel Prize in Chemistry went to Walter Kohn and John Pople for density functional theory and computational methods in quantum chemistry, and the 2013 prize to Martin Karplus, Michael Levitt and Arieh Warshel for multiscale models of complex chemical systems. Calculations are now used to interpret spectra, explain mechanisms, design catalysts and drugs and decide which compounds are worth making. They cannot replace experiment: every model contains approximations, so predictions are tested against reliable measurements or more accurate calculations.
H: A computational workflow
- State the chemical question precisely.
- Choose a model and method that can answer it at an acceptable cost.
- Prepare the structures, deciding protonation states, conformations and how to treat solvent.
- Run the calculations, check they finished properly and analyse the output.
- Validate the results and report enough detail for others to repeat the work.
X: Planning a study of why one product isomer is favoured.
> Question: which of two competing transition states is lower in energy?
> Bonds break and form, so a quantum method is needed; the system has 30 atoms, which is affordable.
> Optimise the reactants and both transition states, then confirm each transition state with a frequency calculation.
> Compare the computed energy difference with the measured product ratio before drawing conclusions.
K: Computational chemistry predicts molecular structure, energy and properties from physical models or from data; the method is chosen by balancing accuracy against system size and cost, and results are trusted only once validated.
!: Treating more decimal places as more accuracy. An energy printed to six decimal places can still be wrong by tens of kJ mol⁻¹ if the method is unsuitable for the problem.
EV: established | Multiscale models combining quantum and classical descriptions underpin modern simulation of complex chemical systems (Nobel Prize in Chemistry, 2013).
T: Computational chemistry | Using computer models based on physics to predict chemical structure, energy and behaviour
T: Chemical data science | Applying statistics and machine learning to chemical structures and measurements
T: Multiscale model | A model that couples different levels of description, such as quantum and classical
SUM: Computational chemistry turns physical models into predictions of structure, energy and properties.
SUM: Method choice balances accuracy against the size of the system and the computer time available.
SUM: Results must be checked against experiment or more reliable calculations before they are trusted.
SRC: Jensen F., Introduction to Computational Chemistry, 3rd edition, Wiley | secondary | 2017
SRC: The Nobel Prize in Chemistry 2013, NobelPrize.org | primary | 2013 | https://www.nobelprize.org/prizes/chemistry/2013/summary/
Q: What is the main trade-off when choosing a computational method? | Accuracy against computational cost, which rises steeply with the size of the system.
Q: What is a multiscale model? | One that treats a small key region with quantum mechanics and its surroundings with a cheaper classical model.
Q: Why must calculations be validated? | Every method contains approximations, so predictions are compared with reliable experimental or higher-level results.
M1#chemistry-u20-01-q1@1: Which description best fits chemical data science? | Using statistics and machine learning on large sets of chemical data | Solving the Schrödinger equation exactly for large molecules | Recording spectra automatically with robotic instruments | Storing laboratory notebooks in an online service | Data science learns patterns from existing structures and measurements rather than from physical equations alone.
M2#chemistry-u20-01-q2@2: A chemist wants to follow the motion of a 50 000-atom protein in water for a microsecond. Which approach is realistic? | A classical simulation using a force field | A high-level quantum calculation on every atom | A single quantum geometry optimisation | A hand calculation using bond enthalpies | Only classical models are cheap enough for this size and timescale; quantum methods scale too steeply with the number of atoms.
SEQ1#chemistry-u20-01-q3@3: Put the stages of a computational study in order. | Define the chemical question ; Choose a suitable model and method ; Prepare structures and run the calculations ; Analyse and validate the results | A clear question decides the method, and validation comes before any conclusion is drawn.
M3#chemistry-u20-01-q4@2,3: A cheap method reproduces the measured energy of one reaction exactly. Why is this not enough to trust it for a related series? | Agreement in one case may come from errors cancelling by chance | Cheap methods always give exact reaction energies | One match proves the model includes all the physics | Measured reaction energies are never reliable enough | Errors in reactants and products can cancel for one reaction but not another, so methods are judged on benchmarks across many systems.
SA2#chemistry-u20-01-q5@1,3: Explain what computational chemistry is and how a reliable computational study is carried out. | Computational chemistry uses models based on quantum mechanics, classical mechanics or data to predict structures, energies, spectra and properties; chemical data science applies statistics and machine learning to chemical data. Methods trade accuracy against cost, which rises as a power of system size, so quantum methods suit small systems and classical or multiscale models large ones. A study defines a precise question, chooses a suitable method, prepares structures, runs and checks the calculations, analyses them and validates the results against experiment or better calculations, reporting enough detail to be repeated. | Definition ; Data science ; Cost and accuracy ; Workflow ; Validation

## Molecular representations
LV: Year 1 · Foundation
S: Before a computer can work with a molecule, the structure has to be encoded as data: a graph of atoms and bonds, a line of text or a set of coordinates. Each representation keeps some information and loses some, and using the wrong one causes silent errors.
O: Describe a molecule as a graph, a connection table and an adjacency matrix
O: Compare 2D, 3D and line-notation representations and common file formats
O: Explain why one substance can have several representations and why structures are standardised
H: Molecules as graphs
- A **molecular graph** has atoms as **nodes** and bonds as **edges**, labelled with element and bond order.
- A **connection table** lists the atoms and, for each bond, the two atoms it joins and its order.
- An **adjacency matrix** is a square table with a 1 wherever two atoms are bonded.
- Hydrogens are usually **implicit**: inferred from each atom's normal valence instead of being stored.
H: Text, 2D and 3D
- **Line notations** such as SMILES and InChI write the graph as a string of characters.
- **2D coordinates** are for drawing; they carry no real geometry.
- **3D coordinates** describe one conformation, usually in ångströms.
- Common formats: **XYZ** (elements and coordinates only), **MOL and SDF** (connection table with coordinates; SDF holds many molecules with data fields), **PDB** (biomolecules with residues and chains) and **CIF** (crystal structures).
P: A graph captures constitution, meaning which atoms are joined, but says nothing about shape. An XYZ file has shape but no bonds, so software must guess bonds and bond orders from distances. Stereochemistry needs extra flags in graph-based formats. Resonance, aromaticity and tautomerism also mean that one substance can be drawn several ways: benzene with alternating double bonds or as an aromatic ring, or 2-hydroxypyridine and its tautomer 2-pyridone. Software applies agreed rules to standardise structures, so that one compound is recognised whatever drawing it came from.
X: A connection table and adjacency matrix for ethanol, heavy atoms only.
> Number the heavy atoms: C1, C2 and O3.
> List the bonds: C1–C2 single and C2–O3 single.
> Add implicit hydrogens from valence: C1 has 3, C2 has 2 and O3 has 1, giving C2H6O.
> Write the adjacency matrix rows: C1 (0 1 0), C2 (1 0 1), O3 (0 1 0).
K: Molecules are stored as graphs (connection tables or adjacency matrices), as line notations or as 2D or 3D coordinates; each keeps different information, so the representation must suit the task, and structures are standardised so one compound is not stored as several.
!: Assuming an XYZ file defines the bonds. It holds only elements and coordinates, so bond orders and charges have to be inferred, and can be inferred wrongly.
EV: established | Graph-based connection tables are the basis of chemical structure files and databases (Dalby et al., 1992).
T: Molecular graph | A representation with atoms as nodes and bonds as edges
T: Connection table | A list of a molecule's atoms and the bonds joining them
T: Implicit hydrogen | A hydrogen atom not stored but inferred from an atom's valence
SUM: A molecular graph records which atoms are bonded but not the molecule's shape.
SUM: 3D coordinates describe a single conformation, and some formats store no bonds at all.
SUM: Tautomers, resonance forms and aromaticity must be handled consistently so one substance has one record.
SRC: Dalby A. et al., "Description of several chemical structure file formats used by computer programs developed at Molecular Design Limited", Journal of Chemical Information and Computer Sciences 32(3), 244–255 | primary | 1992
SRC: Leach A. R. and Gillet V. J., An Introduction to Chemoinformatics, revised edition, Springer | secondary | 2007
Q: What does a connection table record? | The atoms of a molecule and, for each bond, the two atoms it joins and its bond order.
Q: What information does an XYZ file lack? | Bonds, bond orders and charges; it lists only elements and coordinates.
Q: Why are hydrogens often left implicit? | They can be inferred from each atom's valence, which keeps the stored structure smaller.
M1#chemistry-u20-02-q1@1: In a molecular graph, what do the edges represent? | Bonds between atoms | The atoms themselves | Lone pairs on each atom | Bond angles at each atom | Edges join the nodes, which are atoms, and are labelled with bond order.
M2#chemistry-u20-02-q2@2: Why might software assign wrong bond orders when it reads an XYZ file? | The file holds only elements and coordinates, so bonds must be guessed | XYZ files always store the hydrogen atoms in the wrong positions | Coordinates in XYZ files are given in nanometres, not ångströms | XYZ files list the bonds but leave out the atoms | Bond orders are inferred from distances and valence rules, which can fail for unusual or charged structures.
MATCH1#chemistry-u20-02-q3@2: Match each file format to what it mainly stores. | XYZ = Elements and Cartesian coordinates only ; SDF = Many molecules with connection tables and data fields ; PDB = Biomolecular structures with residues and chains ; CIF = Crystal structures with unit cell data | Formats are designed for different jobs, so the right one depends on the task.
M3#chemistry-u20-02-q4@3: A search for benzene stored with alternating single and double bonds fails to match a record stored with aromatic bonds. Why? | The two forms are different graphs unless aromaticity is perceived consistently | Benzene has no aromatic form in any computer representation | Single and double bonds cannot be stored in a connection table | Aromatic rings cannot be represented in two dimensions | Software must apply the same aromaticity model to both structures before comparing them.
SA2#chemistry-u20-02-q5@1,3: Explain how molecules are represented for computers and why standardisation is needed. | A molecule can be stored as a graph with atoms as nodes and bonds as edges, written as a connection table or adjacency matrix, usually with implicit hydrogens. Line notations such as SMILES and InChI write the graph as text, 2D coordinates are for drawing and 3D coordinates describe one conformation. Formats differ: XYZ has only elements and coordinates, SDF has connection tables and data, PDB holds biomolecules and CIF crystals. Because resonance, aromaticity and tautomerism let one substance be drawn several ways, structures are standardised so one compound is recognised as one. | Graph ; Connection table ; Line notations and coordinates ; File formats ; Standardisation

## SMILES
LV: Year 1 · Application
S: SMILES writes a molecule as a short line of text that both people and programs can read. It is the most common way to store and exchange structures in chemical data science, so reading and writing it is a basic skill.
O: Write and read SMILES for simple molecules using atoms, bonds, branches and rings
O: Use aromatic, charge and stereochemistry notation in SMILES
O: Explain canonical SMILES and the limits of SMILES as an identifier
H: Basic rules
- Atoms are written by symbol; the **organic subset** (B, C, N, O, P, S, F, Cl, Br, I) needs no brackets and gets implicit hydrogens.
- Single bonds are implied; = is a double bond and # a triple bond: C#N in CC#N (ethanenitrile).
- **Branches** go in round brackets: CC(C)C is 2-methylpropane.
- **Rings** are closed with matching digits: C1CCCCC1 is cyclohexane.
H: Aromaticity, charges and stereochemistry
- Lowercase letters mark **aromatic** atoms: c1ccccc1 is benzene and c1ccncc1 is pyridine.
- Square brackets are used for other atoms, charges and explicit hydrogens: [Na+], [NH4+], [O-].
- A full stop separates unconnected parts: [Na+].[Cl-] is sodium chloride.
- **Tetrahedral** centres use @ or @@: looking from the first neighbour, the others are listed anticlockwise (@) or clockwise (@@).
- Slashes mark **double-bond geometry**: C/C=C/C is (E)-but-2-ene; the Z isomer uses one forward slash and one backslash.
P: Because a graph can be traversed from any atom in many orders, one molecule has many valid SMILES: ethanol is CCO, OCC or C(O)C. A **canonical** algorithm numbers the atoms in a fixed way so each structure gives one string, but different toolkits use different algorithms, and versions change, so canonical SMILES from two programs may not match. **Isomeric SMILES** keeps stereochemistry and isotopes; without them, stereoisomers share a string. SMARTS, a related language, writes substructure queries such as "any carbonyl group".
X: Writing the SMILES of aspirin, 2-ethanoyloxybenzoic acid.
> Start at the methyl of the ethanoyl group: CC(=O)O, an ester whose single-bonded oxygen joins the ring.
> Open the benzene ring at the carbon bonded to that oxygen: c1ccccc1.
> The sixth ring carbon, written last before closure, is next to the first, so the carboxylic acid goes there: c1ccccc1C(=O)O.
> Join the pieces: CC(=O)Oc1ccccc1C(=O)O.
K: SMILES writes atoms by symbol, with implied single bonds, = and # for multiple bonds, brackets for branches, digits for ring closures, lowercase for aromatic atoms, square brackets for charges and @, @@ and slashes for stereochemistry; one molecule has many SMILES, and canonical forms are unique only within one toolkit.
!: Assuming two different SMILES mean two different molecules. Many strings encode one structure; compare canonical forms from the same toolkit, or use InChI.
EV: established | SMILES was introduced by Weininger and is now formalised in the open OpenSMILES specification (Weininger, 1988).
T: SMILES | Simplified Molecular Input Line Entry System, a line notation for chemical structures
T: Canonical SMILES | A single SMILES produced for each structure by a fixed atom-ordering algorithm
T: Isomeric SMILES | SMILES that includes stereochemistry and isotope information
SUM: SMILES encodes atoms, bonds, branches and ring closures in one line of text.
SUM: Lowercase letters mark aromatic atoms, and @, @@ and slashes record stereochemistry.
SUM: A molecule has many valid SMILES; canonical forms are only unique within one algorithm.
SRC: Weininger D., "SMILES, a chemical language and information system. 1. Introduction to methodology and encoding rules", Journal of Chemical Information and Computer Sciences 28(1), 31–36 | primary | 1988
SRC: James C. A. et al., OpenSMILES specification, version 1.0, OpenSMILES project | standard | 2016
Q: What does the digit in C1CCCCC1 do? | It marks the ring-closure bond between the first and last carbon atoms.
Q: How is an aromatic carbon written in SMILES? | As a lowercase c.
Q: Why might two programs give different canonical SMILES for one molecule? | Each uses its own canonicalisation algorithm.
M1#chemistry-u20-03-q1@1: Which molecule is written C1CCCCC1? | Cyclohexane | Benzene | Hexane | Hex-1-ene | Uppercase carbons joined by single bonds with one ring closure give cyclohexane; benzene is c1ccccc1.
M2#chemistry-u20-03-q2@1,2: Which compound is CC(=O)O? | Ethanoic acid | Ethanal | Methyl methanoate | Ethanol | A methyl carbon bonded to a carbon carrying both =O and OH is ethanoic acid; methyl methanoate would be COC=O.
MS1#chemistry-u20-03-q3@1: Which SMILES strings represent ethanol? | CCO ; OCC ; C(O)C | COC ; CC=O | Dimethyl ether is COC and ethanal is CC=O; the other three describe the same graph read from different starting atoms.
M3#chemistry-u20-03-q4@3: Two programs give different canonical SMILES for the same molecule. What is the best explanation? | Each toolkit uses its own canonicalisation algorithm | One of the programs must have altered the structure | Canonical SMILES varies each time within one toolkit | SMILES cannot encode molecules that contain rings | Canonical strings are unique only within one algorithm and version; comparing across tools needs a shared standard such as InChI.
SA2#chemistry-u20-03-q5@1,3: Explain how SMILES represents molecules and why one molecule can have several SMILES. | SMILES writes atoms by element symbol, with organic-subset atoms given implicit hydrogens, single bonds implied and = and # for double and triple bonds. Branches go in brackets and ring closures are marked with matching digits; aromatic atoms are lowercase, square brackets show charges and other atoms, and @, @@ and slashes record stereochemistry. Because the graph can be written starting from any atom, ethanol can be CCO or OCC. Canonical algorithms give one string per structure, but only within one toolkit, so different programs may disagree. | Atoms and bonds ; Branches and rings ; Aromaticity, charge and stereo ; Many valid strings ; Canonical SMILES

## InChI
LV: Year 1 · Application
S: The IUPAC International Chemical Identifier, InChI, is an open standard text identifier generated by one shared algorithm, so the same structure gives the same string in every database. Its hashed form, the InChIKey, makes structures easy to search for on the web.
O: Describe the purpose and origin of InChI and how it differs from SMILES
O: Interpret the main layers of a standard InChI
O: Explain how the InChIKey is formed and what its limitations are
H: Why InChI exists
- InChI was developed by IUPAC with NIST and is maintained by the **InChI Trust**, with open-source software.
- One reference algorithm is used everywhere, so InChI is **canonical by design** across all programs.
- **Standard InChI**, beginning InChI=1S/, fixes the options so identifiers from different sources are comparable.
- It is designed as an identifier, not as a format for drawing or editing structures.
H: Layers
- The main layer holds the **formula**, then /c for **connectivity** of non-hydrogen atoms and /h for **hydrogen atoms**.
- Charge layers: /q for charge and /p for protons added or removed.
- Stereochemical layers: /b for double bonds, /t for tetrahedral centres, with /m and /s qualifying them.
- An isotopic layer, /i, can follow; each extra layer makes the description more specific.
P: Standard InChI treats certain mobile hydrogen atoms together, so some tautomers of a compound share one identifier, which helps link records, although keto and enol forms are still distinguished. InChI strings are long, so the **InChIKey** compresses them into 27 characters using the SHA-256 hash. The first block of 14 characters encodes the connectivity; the second block of 10 encodes stereochemistry and isotopes and ends with flags for standard InChI and version; the final character shows protonation. A key cannot be turned back into a structure, and two structures could in principle share a key, although such collisions are very rare.
X: Reading the standard InChI of ethanol.
> InChI=1S/C2H6O/c1-2-3/h3H,2H2,1H3
> 1S means version 1, standard InChI; the formula is C2H6O.
> /c1-2-3: carbons are numbered first, so C1 is bonded to C2, which is bonded to O3.
> /h3H,2H2,1H3: O3 carries one hydrogen, C2 two and C1 three, giving CH3CH2OH.
> Its InChIKey is LFQSCWFLJHTTHZ-UHFFFAOYSA-N.
K: InChI is the IUPAC standard identifier, generated by one open algorithm and built in layers (formula, connectivity, hydrogens, charge, stereochemistry, isotopes); the InChIKey is a fixed-length hash of it that is easy to search for but cannot be reversed.
!: Expecting to recover a structure from an InChIKey. The hash cannot be reversed; you need a database that stores the full InChI or structure alongside the key.
EV: established | InChI is the IUPAC standard identifier, generated by a single open algorithm (Heller et al., 2015).
T: InChI | The IUPAC International Chemical Identifier, a layered text identifier for structures
T: InChIKey | A 27-character hashed form of an InChI used for searching
T: Standard InChI | InChI generated with fixed options so identifiers are comparable
SUM: InChI is generated by one open algorithm, so the same structure gives the same identifier everywhere.
SUM: Its layers add formula, connectivity, hydrogens, charge, stereochemistry and isotopes in turn.
SUM: The InChIKey is a searchable hash that cannot be converted back into a structure.
SRC: Heller S. R., McNaught A., Pletnev I., Stein S. and Tchekhovskoi D., "InChI, the IUPAC International Chemical Identifier", Journal of Cheminformatics 7, 23 | primary | 2015
SRC: InChI Trust, About the InChI standard | guidance | 2024 | https://www.inchi-trust.org/
Q: What does the 1S at the start of a standard InChI mean? | Version 1 of InChI, standard form.
Q: What does the first block of an InChIKey encode? | A hash of the connectivity layer, the molecular skeleton.
Q: Why is an InChIKey useful? | Its fixed length makes structures easy to search for in databases and web search engines.
M1#chemistry-u20-04-q1@1: What is the main advantage of InChI over SMILES as an identifier? | Every program uses one algorithm, so a structure gives one InChI | InChI strings are shorter and easier to read than SMILES | InChI records the 3D coordinates of every atom | InChI can be typed directly into any drawing program | The single reference algorithm makes InChI canonical across all software, whereas canonical SMILES differ between toolkits.
M2#chemistry-u20-04-q2@2: Which InChI layer shows which non-hydrogen atoms are bonded together? | The /c connectivity layer | The /h hydrogen layer | The /q charge layer | The /t stereochemical layer | The /c layer lists bonds between the numbered heavy atoms; hydrogens are added in /h.
MATCH1#chemistry-u20-04-q3@2: Match each InChI layer prefix to the information it holds. | /c = Connections between heavy atoms ; /h = Positions of hydrogen atoms ; /q = Overall charge ; /t = Tetrahedral stereocentres | Each layer adds a further level of structural detail.
M3#chemistry-u20-04-q4@3: Two database entries have InChIKeys whose first 14 characters match but whose second blocks differ. What does this most likely mean? | The same skeleton with different stereochemistry or isotopes | Two completely unrelated compounds with different skeletons | The same compound recorded twice in the database by mistake | Different molecular formulae and different connectivity | The first block hashes connectivity and the second the stereo and isotope layers, so the entries are probably stereoisomers.
SA2#chemistry-u20-04-q5@1,3: Explain what InChI and the InChIKey are and how they are used. | InChI is the IUPAC standard identifier, developed with NIST and maintained by the InChI Trust; unlike SMILES it is made by one open algorithm, so the same structure gives the same identifier everywhere. Standard InChI begins InChI=1S/ and is built in layers: formula, /c connectivity, /h hydrogens, charge, stereochemistry and isotopes. The InChIKey hashes the InChI into 27 characters, with a connectivity block, a stereo and isotope block and a protonation flag, which makes web and database searching easy. Keys cannot be reversed and collisions are possible though rare. | Purpose and origin ; Single algorithm ; Layers ; InChIKey ; Limitations

## Molecular descriptors
LV: Year 1 · Application
S: A molecular descriptor is a number calculated from a structure, such as molecular mass, a count of hydrogen-bond donors or an estimated logP. Descriptors turn molecules into numbers that can be compared, filtered and used to build models.
O: Define a molecular descriptor and classify descriptors by the structural information they use
O: Calculate simple constitutional and topological descriptors
O: Explain how descriptors such as logP and polar surface area are estimated and used as filters
H: Kinds of descriptor
- **Constitutional (0D)**: from the formula alone, such as molecular mass and atom counts.
- **Fragment counts (1D)**: hydrogen-bond donors and acceptors, rings, rotatable bonds.
- **Topological (2D)**: from the molecular graph, such as the Wiener index and topological polar surface area.
- **Geometrical (3D)**: from coordinates, such as volume, shape and dipole moment; these depend on the conformation used.
E: W = sum of the shortest path lengths between all pairs of heavy atoms :: the Wiener index, a topological descriptor that falls as a molecule becomes more branched
H: Estimated properties
- **logP**, the octanol–water partition coefficient, is estimated by adding **atom or fragment contributions**, as in the Wildman–Crippen method.
- **Topological polar surface area (TPSA)** adds tabulated contributions for polar atoms, so it needs no 3D structure.
- **Electronic descriptors** such as HOMO energy or partial charges need a quantum calculation.
- Every estimate carries error, so compare with measured values where they exist.
P: Descriptors are chosen to capture what matters for the question. Lipinski's rule of five uses four: molecular mass no more than 500, logP no more than 5, no more than 5 hydrogen-bond donors and no more than 10 acceptors. Most orally active drugs satisfy it, so it is used as a quick filter, not a law. Strongly correlated descriptors, such as mass and heavy-atom count, add little new information. Using descriptors to build predictive models is covered in the lesson on quantitative structure-property relationships.
X: Wiener indices of the two butane isomers.
> Butane, C1–C2–C3–C4: the six pair distances are 1, 2, 3, 1, 2 and 1.
> W = 10.
> 2-Methylpropane: three centre-to-methyl paths of 1 and three methyl-to-methyl paths of 2.
> W = 3 + 6 = 9: the more branched isomer has the smaller index, matching its lower boiling point.
X: Checking aspirin, C9H8O4, against the rule of five.
> Molecular mass = 9 × 12.01 + 8 × 1.008 + 4 × 16.00 = 180.2, below 500.
> Hydrogen-bond donors: one OH group, below 5.
> Hydrogen-bond acceptors, counted as N and O atoms: 4, below 10.
> Measured logP is about 1.2, below 5, so there are no violations.
K: Molecular descriptors are numbers calculated from formula, graph, coordinates or electronic structure; simple ones such as mass, counts and the Wiener index are exact, while logP and polar surface area are estimated from fragment contributions and are used, for example, in rule-of-five filters.
!: Reading the rule of five as a test of whether a molecule is a drug. It flags likely problems with oral absorption; many antibiotics and natural products break it and still work.
EV: established | Fragment-based estimates and rule-of-five filters are widely used to assess compounds in drug discovery (Lipinski et al., 1997).
T: Molecular descriptor | A number calculated from a molecular structure
T: Wiener index | The sum of shortest bond-path distances between all pairs of heavy atoms
T: Topological polar surface area | A polar surface area estimated by adding contributions for polar atoms
SUM: Descriptors range from simple counts to properties that need 3D coordinates or quantum calculations.
SUM: Topological descriptors such as the Wiener index come straight from the molecular graph.
SUM: Estimated properties such as logP carry errors and filters such as the rule of five are guides.
SRC: Todeschini R. and Consonni V., Molecular Descriptors for Chemoinformatics, Wiley-VCH | secondary | 2009
SRC: Lipinski C. A., Lombardo F., Dominy B. W. and Feeney P. J., "Experimental and computational approaches to estimate solubility and permeability in drug discovery and development settings", Advanced Drug Delivery Reviews 23(1–3), 3–25 | primary | 1997
SRC: Wildman S. A. and Crippen G. M., "Prediction of physicochemical parameters by atomic contributions", Journal of Chemical Information and Computer Sciences 39(5), 868–873 | primary | 1999
Q: What is a molecular descriptor? | A number calculated from a molecular structure that describes some feature or property of it.
Q: Why do 3D descriptors need care? | They depend on the conformation whose coordinates were used.
Q: What are the four limits of the rule of five? | Mass no more than 500, logP no more than 5, no more than 5 donors and no more than 10 acceptors.
M1#chemistry-u20-05-q1@1: Which of these is a 3D descriptor? | Molecular volume calculated from coordinates | Number of nitrogen atoms in the formula | Molecular mass from the formula | Number of rotatable bonds in the graph | 3D descriptors need atomic coordinates, so they depend on the conformation chosen.
M2#chemistry-u20-05-q2@3: Why can topological polar surface area be calculated without a 3D structure? | It adds tabulated contributions for each type of polar atom | It is measured by experiment for every compound | It equals the molecular mass divided by the density | It is the same for all molecules with one formula | TPSA adds fragment values found from the graph, so it is fast to compute for millions of molecules.
NUM1#chemistry-u20-05-q3@2: What is the Wiener index of pentane, an unbranched chain of five carbons? | 20 | 0 | index | Four pairs are 1 bond apart, three are 2, two are 3 and one is 4: 4 + 6 + 6 + 4 = 20.
M3#chemistry-u20-05-q4@2,3: A compound has M = 520 g mol⁻¹, logP 3.1, 2 hydrogen-bond donors and 7 acceptors. What does the rule of five suggest? | One violation, so oral absorption is still plausible | It breaks the rule and must be rejected | Four violations, so it cannot be a drug | No violations, so absorption is guaranteed | Only the mass exceeds its limit; Lipinski linked poor absorption mainly to two or more violations, and the rule is a guide.
SA2#chemistry-u20-05-q5@1,3: Explain what molecular descriptors are and how they are calculated and used. | A molecular descriptor is a number calculated from a structure. Constitutional descriptors come from the formula, fragment counts from functional groups, topological descriptors such as the Wiener index from the graph, geometrical descriptors from 3D coordinates and electronic descriptors from quantum calculations. Properties such as logP and polar surface area are estimated by adding atom or fragment contributions, so they carry errors. Descriptors are used to compare and filter molecules, for example with Lipinski's rule of five, which is a guide to oral absorption rather than a strict rule. | Definition ; Classes ; Topological example ; Estimated properties ; Use as filters

## Molecular fingerprints
LV: Year 1 · Application
S: A molecular fingerprint records which structural features a molecule contains as a long string of bits, so millions of molecules can be compared in seconds. Fingerprints drive similarity searching, substructure screening and clustering of compound collections.
O: Describe how structural-key, path-based and circular fingerprints are generated
O: Calculate and interpret the Tanimoto coefficient
O: Explain the similar-property principle and the limitations of fingerprint similarity
H: Types of fingerprint
- **Structural keys**: each bit answers a fixed question, such as "is there a carbonyl group?"; the MACCS set uses 166 keys.
- **Path-based hashed** fingerprints: every linear path of atoms up to a set length is converted by a hash function into a bit position in a fixed-length string.
- **Circular** fingerprints (ECFP, or Morgan fingerprints): each atom's environment is described out to a growing radius; ECFP4 reaches two bonds from each atom.
- Hashing many possible features into a fixed number of bits causes **bit collisions**, where different features set the same bit.
H: Comparing fingerprints
E: Tc = c / (a + b − c) :: the Tanimoto coefficient, where a and b are the bits set in each molecule and c the bits set in both
- Tc runs from 0 (no shared bits) to 1 (identical fingerprints).
- Scores depend on the fingerprint: circular fingerprints usually give lower values than structural keys for the same pair, so thresholds don't transfer between them.
- **Substructure screening**: if a molecule lacks any bit that the query sets, it cannot contain the query, so it is skipped before slow atom-by-atom matching.
P: Similarity searching rests on the **similar-property principle**: structurally similar molecules tend to have similar properties. It is a tendency, not a law. **Activity cliffs** are pairs of very similar molecules with very different activity, for example when one extra methyl group blocks binding to a protein. Bit collisions, and the fact that 2D fingerprints ignore 3D shape and usually stereochemistry, make similarity scores approximate.
X: Tanimoto similarity of two molecules.
> Molecule A sets 40 bits and molecule B sets 30 bits.
> 20 bits are set in both.
> Tc = 20 / (40 + 30 − 20) = 20 / 50.
> Tc = 0.40.
K: Fingerprints encode structural features as bits, from predefined keys, hashed paths or circular atom environments; the Tanimoto coefficient compares them, and similarity searching assumes similar structures have similar properties, which activity cliffs show is not always true.
!: Reading a Tanimoto coefficient of 1 as proof that two molecules are identical. Stereoisomers, and some different molecules affected by bit collisions, can have identical fingerprints.
EV: established | Circular extended-connectivity fingerprints are a standard choice for similarity searching (Rogers and Hahn, 2010).
T: Molecular fingerprint | A bit string recording which structural features a molecule contains
T: Tanimoto coefficient | Shared bits divided by the total bits set in either of two fingerprints
T: Activity cliff | A pair of structurally similar molecules with very different activity
SUM: Fingerprints turn structures into bit strings that can be compared very quickly.
SUM: The Tanimoto coefficient divides the shared bits by the bits set in either molecule.
SUM: Similar structures usually, but not always, have similar properties.
SRC: Rogers D. and Hahn M., "Extended-connectivity fingerprints", Journal of Chemical Information and Modeling 50(5), 742–754 | primary | 2010
SRC: Willett P., Barnard J. M. and Downs G. M., "Chemical similarity searching", Journal of Chemical Information and Computer Sciences 38(6), 983–996 | secondary | 1998
Q: What does each bit of a structural-key fingerprint represent? | The answer to one predefined question about whether a feature is present.
Q: What does ECFP4 describe around each atom? | Its environment out to two bonds away.
Q: What is the similar-property principle? | Structurally similar molecules tend to have similar properties.
M1#chemistry-u20-06-q1@1: What is a bit collision in a hashed fingerprint? | Two different features setting the same bit | Two molecules with identical structures | A bit that is set in every molecule | A bit changed by a memory error | Folding a huge number of possible features into a fixed number of bits means some features share positions.
M2#chemistry-u20-06-q2@1: How does a circular fingerprint such as ECFP4 build its features? | By describing each atom's surroundings out to a set number of bonds | By answering a fixed list of yes-or-no structural questions | By recording the 3D distance between every pair of atoms | By listing only the rings that are present in the molecule | Atom environments grow outward from every atom, here up to two bonds, and each is hashed to a bit.
NUM1#chemistry-u20-06-q3@2: Molecule A sets 20 bits, molecule B sets 16, and 12 are set in both. What is their Tanimoto coefficient? | 0.5 | 0.01 | Tanimoto coefficient | Tc = 12 / (20 + 16 − 12) = 12 / 24 = 0.5.
M3#chemistry-u20-06-q4@3: Two compounds have a Tanimoto similarity of 0.92, but one is a thousand times more potent. What does this illustrate? | An activity cliff, a limit of the similar-property principle | Proof that the fingerprints were calculated wrongly | That similarity scores above 0.9 have no meaning | That potency depends only on the molecular mass | Small structural changes can sometimes change activity dramatically, so similarity is a guide, not a guarantee.
SA2#chemistry-u20-06-q5@2,3: Explain how molecular fingerprints are used to compare molecules and the limits of this approach. | Fingerprints are bit strings: structural keys answer fixed questions, path-based fingerprints hash linear paths, and circular fingerprints such as ECFP hash atom environments. Two fingerprints are compared with the Tanimoto coefficient, c divided by a plus b minus c, from 0 to 1, and thresholds depend on the fingerprint type. Fingerprints also screen out molecules before substructure matching. Similarity searching relies on the similar-property principle, but activity cliffs, bit collisions and the lack of 3D and stereochemical information make scores approximate. | Fingerprint types ; Tanimoto coefficient ; Screening ; Similar-property principle ; Limitations

## Chemical databases
LV: Year 1 · Foundation
S: Chemical databases collect structures, properties, crystal structures and biological activities for millions of compounds. Knowing what each holds, and how to search it well, is the first step of most computational projects.
O: Identify major chemical databases and the kinds of data each holds
O: Describe identifier, substructure and similarity searches
O: Evaluate database records for provenance and reliability
H: Major databases
- **PubChem** (US National Center for Biotechnology Information): free, over 100 million compounds, with bioassay results.
- **ChEMBL** (European Bioinformatics Institute): bioactivity data for drug-like molecules, extracted from journals.
- **Cambridge Structural Database (CSD)**: experimental crystal structures of small organic and metal-organic molecules, over a million entries.
- **Protein Data Bank (PDB)**: 3D structures of proteins, nucleic acids and their complexes.
- **ChemSpider** (Royal Society of Chemistry), and subscription services such as CAS SciFinder and Reaxys for substances, reactions and literature.
- A **CAS Registry Number** identifies a specific substance across sources.
H: Searching
- **Identifier search**: by name, CAS Registry Number or InChIKey.
- **Substructure search**: every compound containing a drawn fragment.
- **Similarity search**: compounds whose fingerprints score above a chosen threshold.
- **Property and text filters**: a mass range, an assay target or a keyword.
P: Records differ in reliability. Some values are measured and checked; others are calculated, or deposited by many contributors, so one compound can appear with different names, salt forms or errors. Check the provenance of each value: who measured it, by what method and under what conditions, and prefer primary sources. Database contents grow and change, so cite the version or the date you accessed it.
X: Collecting structures of a ligand from several databases.
> Search PubChem by name and note the ligand's InChIKey.
> Use the InChIKey to find the compound in the CSD and inspect its small-molecule crystal structures.
> Search the PDB for protein structures that contain it as a bound ligand.
> Record each database, its version and the access date so the search can be repeated.
K: Different databases specialise in compounds and bioassays (PubChem), bioactivity (ChEMBL), small-molecule crystal structures (CSD) and macromolecular structures (PDB); they are searched by identifier, substructure or similarity, and each value is judged by its provenance.
!: Assuming every database value is a measurement. Many listed properties, such as PubChem's XLogP3 values, are computed estimates.
EV: established | PubChem is the largest freely available collection of chemical information (Kim et al., 2023).
T: Substructure search | A search returning every compound that contains a given fragment
T: Provenance | The origin of a data value: who produced it, how and when
T: CAS Registry Number | A unique identifier assigned to a substance by the Chemical Abstracts Service
SUM: Each major database specialises in a different kind of chemical data.
SUM: Searches can use identifiers, substructures, similarity or property filters.
SUM: Always check whether a value was measured or calculated, and record the database version.
SRC: Kim S. et al., "PubChem 2023 update", Nucleic Acids Research 51(D1), D1373–D1380 | primary | 2023
SRC: Groom C. R., Bruno I. J., Lightfoot M. P. and Ward S. C., "The Cambridge Structural Database", Acta Crystallographica Section B 72(2), 171–179 | primary | 2016
SRC: Berman H. M. et al., "The Protein Data Bank", Nucleic Acids Research 28(1), 235–242 | primary | 2000
Q: Which database holds small-molecule crystal structures? | The Cambridge Structural Database.
Q: Which database holds bioactivity data extracted from the literature? | ChEMBL.
Q: What should you check before using a database value? | Its provenance: whether it was measured or calculated, by whom and by what method.
M1#chemistry-u20-07-q1@1: What does a CAS Registry Number identify? | A specific chemical substance | A journal article about a substance | A laboratory that made a substance | A crystal structure in a database | CAS Registry Numbers are unique substance identifiers assigned by the Chemical Abstracts Service.
M2#chemistry-u20-07-q2@2: Which search finds every compound containing a carboxylic acid group? | A substructure search | An exact search by name | An InChIKey search | A similarity search at Tc 0.9 | A substructure search returns all molecules containing the drawn fragment, whatever else they contain.
MATCH1#chemistry-u20-07-q3@1: Match each database to its main content. | PubChem = Compounds, properties and bioassays ; ChEMBL = Bioactivity data from the literature ; CSD = Small-molecule crystal structures ; PDB = Macromolecular 3D structures | Choosing the right database for the data needed saves time.
M3#chemistry-u20-07-q4@3: Two databases give logP values of 2.1 and 3.4 for the same compound. What should you do first? | Check whether each value is measured or calculated, and how | Average them and report a logP of 2.75 | Use the larger value because it is more cautious | Remove the compound from the study altogether | Provenance explains most disagreements; a measured value with a stated method is usually preferred to an estimate.
SA2#chemistry-u20-07-q5@1,3: Describe the main chemical databases and how to use them reliably. | PubChem holds over 100 million compounds with properties and bioassays, ChEMBL holds bioactivity data from the literature, the CSD holds small-molecule crystal structures and the PDB holds protein and nucleic acid structures; ChemSpider, SciFinder and Reaxys cover substances and reactions. Databases are searched by identifiers such as names, CAS numbers and InChIKeys, by substructure, by fingerprint similarity or with property filters. Values vary in reliability, so the provenance of each is checked, measured values are preferred to estimates and the database version and access date are recorded. | Database contents ; Identifiers ; Search types ; Provenance ; Versions

## Molecular visualisation
LV: Year 1 · Foundation
S: Molecular visualisation turns lists of coordinates into images that can be rotated and inspected, revealing shape, contacts and surfaces that numbers hide. Choosing the right style makes the important feature visible and helps catch errors.
O: Compare common display styles for small molecules and biomolecules
O: Explain what molecular surfaces and colour-mapped properties show
O: Use visualisation critically to check structures and results
H: Display styles
- **Wireframe or stick**: bonds as lines or rods; clear for connectivity in crowded views.
- **Ball-and-stick**: atoms as small spheres on rods; shows geometry and bond angles.
- **Space-filling** (CPK): atoms drawn at their **van der Waals radii**; shows size and shape.
- **Cartoon or ribbon**: a protein backbone drawn as helices, strands and loops.
- Conventional colours: carbon grey, hydrogen white, oxygen red, nitrogen blue, sulfur yellow and chlorine green.
H: Surfaces and properties
- The **solvent-accessible surface** is traced by the centre of a probe sphere, often of radius 1.4 Å to mimic water, rolled over the atoms.
- The **molecular surface** is the contact surface of that probe, closer to the van der Waals surface.
- Surfaces can be coloured by **electrostatic potential** (commonly red negative and blue positive), hydrophobicity or atom type.
- Orbitals and electron density are shown as **isosurfaces**, joining points with one chosen value.
P: Programs such as Avogadro, Jmol, PyMOL, VMD and ChimeraX read standard formats. Visualisation is also a quality check: looking at a structure quickly exposes missing hydrogens, wrong bond orders, overlapping atoms, unexpected stereochemistry or a molecule far from where it should be. Pictures can also mislead: an isosurface's size depends on the contour value chosen, and the colours on a surface depend on the range the scale is set to.
X: Inspecting a computed structure before using it.
> Load the optimised structure and display it in ball-and-stick.
> Check that every atom has a sensible valence and that hydrogens are present.
> Measure a key bond length and angle and compare them with typical values.
> Switch to space-filling to check that no non-bonded atoms overlap unrealistically.
K: Stick, ball-and-stick, space-filling and cartoon styles each show different features; surfaces show where solvent can reach and can be coloured by properties such as electrostatic potential; visual checks catch structural errors, but contour values and colour ranges are display choices.
!: Treating the size of an orbital isosurface as the size of the orbital. It changes with the contour value chosen for the display.
EV: established | Interactive 3D visualisation is a standard tool for analysing molecular structures and simulations (Humphrey et al., 1996).
T: Space-filling model | A display with atoms drawn as spheres at their van der Waals radii
T: Solvent-accessible surface | The surface traced by the centre of a solvent-sized probe rolled over a molecule
T: Isosurface | A surface joining points where a quantity has one chosen value
SUM: Different display styles reveal connectivity, geometry, size or protein fold.
SUM: Surfaces show where solvent can reach and can be coloured by properties such as electrostatic potential.
SUM: Visual checks catch errors, but contour levels and colour scales are choices that change the picture.
SRC: Humphrey W., Dalke A. and Schulten K., "VMD: Visual molecular dynamics", Journal of Molecular Graphics 14(1), 33–38 | primary | 1996
SRC: Hanwell M. D. et al., "Avogadro: an advanced semantic chemical editor, visualization, and analysis platform", Journal of Cheminformatics 4, 17 | primary | 2012
SRC: Pettersen E. F. et al., "UCSF ChimeraX: structure visualization for researchers, educators, and developers", Protein Science 30(1), 70–82 | primary | 2021
Q: Which display style shows a protein's secondary structure most clearly? | A cartoon or ribbon display.
Q: What colour is oxygen in the conventional colour scheme? | Red.
Q: What radius of probe is often used to mimic water? | About 1.4 Å.
M1#chemistry-u20-08-q1@1: Which display style best shows the overall size and shape of a molecule? | Space-filling, with atoms at van der Waals radii | Wireframe, with bonds drawn as thin lines | Cartoon, with helices drawn as ribbons | Ball-and-stick, with small atom spheres | Space-filling spheres show the volume the molecule actually occupies.
M2#chemistry-u20-08-q2@2: What does a solvent-accessible surface represent? | The surface traced by the centre of a probe rolled over the molecule | The surface where the electron density is exactly zero | The outline of the molecule in a 2D structure drawing | The positions of the nuclei joined together by lines | The probe, usually the size of a water molecule, maps the region where solvent can reach.
TF1#chemistry-u20-08-q3@2,3: Changing the contour value of an orbital isosurface changes how large the orbital appears. | true | An isosurface joins points of equal value, so a smaller contour value encloses a larger region; the size shown is a display choice.
M3#chemistry-u20-08-q4@3: A model built by hand shows two non-bonded hydrogen atoms deeply overlapping in a space-filling view. What does this indicate? | The geometry has a steric clash and needs optimising | The two hydrogens have formed a new covalent bond | Space-filling views exaggerate every distance shown | The hydrogens are held by strong dispersion forces | Non-bonded atoms should not sit deep inside each other's van der Waals spheres, so the structure needs fixing, for example by energy minimisation.
SA2#chemistry-u20-08-q5@1,3: Explain how molecules are visualised and how visualisation helps check structures. | Stick and wireframe displays show connectivity, ball-and-stick shows geometry, space-filling shows size and shape at van der Waals radii and cartoons show protein folds, usually with conventional element colours. Solvent-accessible and molecular surfaces show where solvent reaches and can be coloured by electrostatic potential, and orbitals appear as isosurfaces. Viewing a structure reveals missing hydrogens, wrong bond orders, clashes and wrong stereochemistry, and measuring bond lengths and angles checks the geometry. Contour values and colour ranges are display choices, so pictures can mislead. | Display styles ; Surfaces ; Colour mapping ; Checking structures ; Display choices

## Conformational searching
LV: Year 1 · Chemical reasoning
S: Flexible molecules exist as mixtures of conformers that interconvert by rotation about single bonds, and properties from binding to spectra depend on which are present. A conformational search sets out to find the low-energy conformers, ideally including the global minimum.
O: Explain why the number of possible conformations grows rapidly with flexibility
O: Compare systematic, stochastic and distance-geometry search methods
O: Use relative energies and Boltzmann populations to judge which conformers matter
H: The search problem
- A **conformer** is a local minimum on the potential energy surface.
- The **global minimum** is the lowest of all; a minimiser started anywhere only reaches the nearest **local minimum**.
- With k positions per rotatable bond and n rotatable bonds, a grid has kⁿ combinations: a **combinatorial explosion**.
- Rings cannot rotate freely, so their puckering needs separate treatment.
D: chem-butane-conformations
H: Search methods
- **Systematic**: step every torsion through a grid; complete but feasible only for a few bonds.
- **Stochastic**: make random changes to torsions or coordinates and minimise each result, repeating until new minima stop appearing.
- **Distance geometry**, such as ETKDG in RDKit: random coordinates that satisfy distance limits, refined using known torsion preferences; fast for large libraries.
- Simulated annealing and genetic algorithms are also used.
- After searching, minimise each structure, remove duplicates by **RMSD** and keep those within an **energy window** of the lowest.
D: chem-energy-landscape
E: Nᵢ / Nⱼ = exp(−ΔE / RT) :: the Boltzmann ratio of the populations of two conformers separated by ΔE at temperature T
P: Not every conformer matters. At 298 K, RT is about 2.5 kJ mol⁻¹, so a conformer 10 kJ mol⁻¹ above the minimum has under 2% of the population of the lowest. However, the conformer that binds a protein or packs in a crystal is not always the gas-phase global minimum; solvent and surroundings shift energies, so searches usually keep several low-energy conformers. Energies from the fast method used to search are often refined with a more accurate one.
X: Conformer populations of butane at 298 K.
> Anti is the minimum; each of the two gauche conformers lies about 3.8 kJ mol⁻¹ higher.
> One gauche relative to anti: exp(−3800 / (8.314 × 298)) = exp(−1.53) = 0.22.
> Two gauche conformers together: 0.43, against 1 for anti.
> Fraction anti = 1 / 1.43 = 0.70, so about 70% anti and 30% gauche.
K: Conformers are local minima reached by rotating single bonds; the number of combinations grows exponentially with rotatable bonds, so systematic, stochastic and distance-geometry searches are used, followed by minimisation, duplicate removal and Boltzmann weighting to decide which conformers matter.
!: Assuming one energy minimisation finds the best conformer. It stops at the nearest local minimum, which depends on where it started.
EV: established | Knowledge-based distance geometry generates good conformer ensembles quickly for large compound libraries (Riniker and Landrum, 2015).
T: Conformer | A conformation that is a local energy minimum
T: Global minimum | The lowest-energy conformation of all
T: Energy window | The energy range above the lowest conformer within which conformers are kept
SUM: Each extra rotatable bond multiplies the number of conformations to search.
SUM: Systematic, stochastic and distance-geometry methods trade completeness against speed.
SUM: Boltzmann populations show that conformers more than about 10 kJ mol⁻¹ above the minimum contribute little at room temperature.
SRC: Riniker S. and Landrum G. A., "Better informed distance geometry: using what we know to improve conformation generation", Journal of Chemical Information and Modeling 55(12), 2562–2574 | primary | 2015
SRC: Hawkins P. C. D., "Conformation generation: the state of the art", Journal of Chemical Information and Modeling 57(8), 1747–1756 | secondary | 2017
SRC: Leach A. R., Molecular Modelling: Principles and Applications, 2nd edition, Pearson | secondary | 2001
Q: What is a conformer? | A conformation that is a local minimum on the potential energy surface.
Q: Why does a systematic search become impossible for flexible molecules? | The number of combinations grows as kⁿ with the number of rotatable bonds.
Q: About what is RT at 298 K? | About 2.5 kJ mol⁻¹.
M1#chemistry-u20-09-q1@1: Why does a single energy minimisation usually not find the global minimum of a flexible molecule? | It moves downhill only to the nearest local minimum | It always climbs to the highest-energy conformer | It changes the bonding pattern of the molecule | It ignores the torsion angles in the molecule | Minimisers follow the slope downwards and stop at the first minimum they reach.
NUM1#chemistry-u20-09-q2@1: A molecule has 4 rotatable bonds, each sampled at 3 staggered positions. How many combinations does a systematic search test? | 81 | 0 | conformations | 3⁴ = 81; the number grows exponentially with each extra rotatable bond.
M2#chemistry-u20-09-q3@2: Why is a systematic grid search impractical for a molecule with 15 rotatable bonds? | The number of combinations grows exponentially and becomes enormous | Rotatable bonds cannot be sampled at regular angles | Systematic searches only work for cyclic molecules | Large flexible molecules have only one stable conformer | 3¹⁵ is over 14 million combinations even on a coarse grid, so stochastic or distance-geometry methods are used.
M3#chemistry-u20-09-q4@3: Two conformers differ in energy by 5.7 kJ mol⁻¹ at 298 K. What is the approximate population ratio of the higher to the lower? | About 1 to 10 | About 1 to 2 | About 1 to 100 | About 1 to 1000 | exp(−5700 / (8.314 × 298)) = exp(−2.3), which is about 0.10.
SA2#chemistry-u20-09-q5@2,3: Explain how a conformational search is carried out and how its results are interpreted. | Conformers are local minima reached by rotating single bonds, and the number of combinations grows as kⁿ, so a systematic grid is feasible only for a few rotatable bonds. Stochastic searches make random changes and minimise each result, and distance-geometry methods such as ETKDG build many conformers quickly. Structures are minimised, duplicates removed by RMSD and those within an energy window kept. Boltzmann factors, exp(−ΔE/RT), show which conformers are significantly populated, but the environment can favour a conformer other than the gas-phase minimum. | Combinatorial growth ; Search methods ; Minimisation and filtering ; Boltzmann populations ; Environment

## Molecular mechanics
LV: Year 1 · Chemical reasoning
S: Molecular mechanics models a molecule as atoms joined by springs and calculates its energy from simple classical terms, so it can handle thousands of atoms in seconds. It is the engine behind conformational searches, structure refinement and biomolecular simulation.
O: Write the molecular mechanics energy as a sum of bonded and non-bonded terms
O: Describe energy minimisation and what it finds
O: Explain what molecular mechanics energies mean and where the method fails
H: The energy expression
E: E = E(stretch) + E(bend) + E(torsion) + E(van der Waals) + E(electrostatic) :: the steric energy, a sum of bonded and non-bonded terms
- **Bonded terms** cover bond stretching, angle bending and twisting about bonds (torsions).
- **Non-bonded terms** cover van der Waals and electrostatic interactions between atoms that are not directly bonded.
- Electrons are not treated explicitly: their effects are folded into parameters for each **atom type**.
E: E(stretch) = ½k(r − r₀)² :: Hooke's law for a bond with force constant k and reference length r₀
D: chem-morse
H: Energy minimisation
- Minimisation starts from a structure and moves the atoms downhill in energy until the forces are close to zero.
- **Steepest descent** is robust far from a minimum but slow close to it.
- **Conjugate gradient** and **Newton–Raphson** methods converge faster near a minimum.
- The result is a **local minimum**, so it depends on the starting geometry.
P: The total is a **steric energy**, measured from an idealised strain-free reference for that molecule, so on its own it has no absolute meaning: compare conformers of one molecule, not different compounds. Because the bonds are springs with fixed connections, standard molecular mechanics cannot break or form bonds, describe excited states or give orbitals. The harmonic spring is accurate only near r₀; a real bond follows a Morse-like curve and levels off as it dissociates. Some programs write the stretch term as k(r − r₀)², with the ½ absorbed into k, so check the convention before using a published force constant. Speed comes from every term being a simple function, with distant non-bonded pairs often cut off.
X: Energy of a stretched carbon–carbon bond.
> A C–C bond with r₀ = 1.53 Å and k = 2600 kJ mol⁻¹ Å⁻² is stretched to 1.58 Å.
> r − r₀ = 0.05 Å, so (r − r₀)² = 0.0025 Å².
> E = ½ × 2600 × 0.0025.
> E = 3.25 kJ mol⁻¹, about 3.3 kJ mol⁻¹.
K: Molecular mechanics adds bonded terms (stretch, bend, torsion) and non-bonded terms (van der Waals and electrostatic) to give a steric energy; minimisation finds the nearest local minimum, energies compare conformers of one molecule, and bond breaking and electronic properties are out of reach.
!: Comparing the steric energies of two different compounds to decide which is more stable. Each is measured from its own strain-free reference, so only conformers of the same molecule can be compared.
EV: established | Molecular mechanics reproduces the structures and conformational energies of organic molecules well within its parameterised range (Allinger, 1977).
T: Molecular mechanics | A classical method that treats atoms as balls and bonds as springs
T: Steric energy | The molecular mechanics energy relative to an idealised strain-free structure
T: Energy minimisation | Moving atoms downhill in energy until forces are close to zero
SUM: The steric energy is a sum of stretch, bend, torsion, van der Waals and electrostatic terms.
SUM: Minimisation reaches the nearest local minimum, not necessarily the global one.
SUM: Steric energies compare conformers of one molecule, and bonds cannot break in standard force fields.
SRC: Allinger N. L., "Conformational analysis. 130. MM2. A hydrocarbon force field utilizing V1 and V2 torsional terms", Journal of the American Chemical Society 99(25), 8127–8134 | primary | 1977
SRC: Leach A. R., Molecular Modelling: Principles and Applications, 2nd edition, Pearson | secondary | 2001
Q: What are the three bonded terms in molecular mechanics? | Bond stretching, angle bending and torsion.
Q: Why does steepest descent slow down near a minimum? | The gradient becomes small, so each step makes little progress.
Q: What can standard molecular mechanics not describe? | Bonds breaking or forming, excited states and orbitals.
M1#chemistry-u20-10-q1@1: In molecular mechanics, which term is a non-bonded interaction? | The van der Waals energy between distant atoms | The energy of stretching a bond from its length | The energy of bending a bond angle from its ideal | The energy of twisting about a dihedral bond | Non-bonded terms act between atoms that are not joined directly; stretching, bending and torsion are bonded terms.
M2#chemistry-u20-10-q2@2: Why does steepest descent minimisation make slow progress close to a minimum? | The gradient becomes small, so each step achieves little | The energy starts to rise at every step it takes | The atoms stop moving once any bond is stretched | It switches to treating electrons explicitly near minima | Steps follow the gradient, which shrinks near the minimum; conjugate gradient or Newton methods converge faster there.
TF1#chemistry-u20-10-q3@3: The steric energies of two constitutional isomers from molecular mechanics show directly which isomer is more stable. | false | Steric energy is measured from each molecule's own strain-free reference, so it compares conformers of one molecule, not different compounds.
M3#chemistry-u20-10-q4@1,3: A harmonic bond term is used for a bond stretched to twice its reference length. Why is the energy unrealistic? | The harmonic energy keeps rising, whereas a real bond levels off | The harmonic energy falls back to zero at long distances | Harmonic terms are used only for angles and never for bonds | Real bonds get stiffer the further they are stretched | The quadratic term grows without limit, unlike the Morse-like curve of a real bond, which approaches the dissociation energy.
SA2#chemistry-u20-10-q5@1,3: Explain how molecular mechanics calculates energies and what its limitations are. | Molecular mechanics treats atoms as balls and bonds as springs. The steric energy is the sum of bond stretching, for example ½k(r − r₀)², angle bending, torsion, van der Waals and electrostatic terms, with parameters set by atom type and no explicit electrons. Minimisation by steepest descent, conjugate gradient or Newton methods moves atoms downhill to the nearest local minimum. The method is fast enough for very large systems, but steric energies only compare conformers of one molecule, harmonic bonds fail far from r₀ and bonds cannot break or form. | Energy terms ; Atom types ; Minimisation ; Meaning of steric energy ; Limitations

## Force fields
LV: Year 1 · Chemical reasoning
S: A force field is the set of mathematical forms and numerical parameters that molecular mechanics uses to calculate energy. Its quality decides whether a calculation can be trusted, so choosing and understanding the force field matters as much as running the calculation.
O: Describe the functional forms used for torsional, van der Waals and electrostatic terms
O: Explain atom types and how force field parameters are derived
O: Choose a suitable force field for a system and recognise its limitations
H: Functional forms
E: E(LJ) = 4ε[(σ/r)¹² − (σ/r)⁶] :: the Lennard-Jones potential: ε is the well depth and σ the distance where the energy is zero; the r⁻¹² term is repulsion and the r⁻⁶ term dispersion attraction
- The Lennard-Jones minimum lies at r = 1.122σ (the sixth root of 2 times σ), where E = −ε.
- **Electrostatics** use Coulomb's law between fixed **partial charges** on the atoms.
- **Torsions** use a cosine series, (V/2)[1 + cos(nφ − γ)], where n sets the number of minima in a full turn.
- Interactions between atoms three bonds apart (1,4 pairs) are often scaled down, because the torsion term already covers part of them.
D: chem-lennard-jones
H: Parameters and atom types
- Each atom gets an **atom type** from its element, hybridisation and environment, such as sp³ carbon, carbonyl carbon or aromatic carbon.
- Parameters (force constants, reference lengths and angles, torsion barriers, ε, σ and charges) are set for each type and combination of types.
- They are fitted to **experimental data** such as structures, vibrational frequencies, liquid densities and enthalpies of vaporisation, and to **quantum calculations**.
- Partial charges are commonly fitted to reproduce a quantum electrostatic potential, as in the RESP charges used with AMBER.
H: Choosing a force field
- **Biomolecules**: AMBER, CHARMM, OPLS-AA and GROMOS.
- **Small organic and drug-like molecules**: MMFF94, GAFF and OPLS.
- **Most of the periodic table**: UFF, with lower accuracy.
- **Polarisable** force fields let charges respond to their surroundings; **reactive** force fields such as ReaxFF allow bonds to change.
P: A force field is **transferable** only to chemistry like that it was parameterised for. A molecule containing a group with no good parameters may be given generic or guessed values, sometimes without a clear warning. Parameters from different force fields should not be mixed, because each set is balanced internally: the charges, for example, are fitted alongside the van der Waals terms and the water model.
X: Where two argon atoms attract most strongly.
> For argon, σ ≈ 3.40 Å and ε ≈ 1.0 kJ mol⁻¹.
> The minimum is at r = 1.122σ.
> r = 1.122 × 3.40 Å ≈ 3.82 Å.
> At this separation E = −ε ≈ −1.0 kJ mol⁻¹, the bottom of the well.
K: A force field combines functional forms, such as Lennard-Jones, Coulomb and cosine torsion terms, with parameters assigned by atom type and fitted to experiment and quantum calculations; it is reliable only for chemistry like its training set, and parameter sets should not be mixed.
!: Assuming any force field works for any molecule. Each is parameterised for particular kinds of chemistry, and unusual groups may receive poor generic parameters.
EV: established | General force fields such as GAFF extend biomolecular force fields to drug-like organic molecules (Wang et al., 2004).
T: Force field | The functional forms and parameters used to calculate molecular mechanics energies
T: Atom type | A label for an atom in a particular chemical environment, used to assign parameters
T: Lennard-Jones potential | A model of van der Waals interaction with r⁻¹² repulsion and r⁻⁶ attraction
SUM: Lennard-Jones, Coulomb and cosine torsion terms are the usual non-bonded and torsional forms.
SUM: Parameters are assigned by atom type and fitted to experiment and quantum calculations.
SUM: Choose a force field built for your kind of system and never mix parameter sets.
SRC: Cornell W. D. et al., "A second generation force field for the simulation of proteins, nucleic acids, and organic molecules", Journal of the American Chemical Society 117(19), 5179–5197 | primary | 1995
SRC: Halgren T. A., "Merck molecular force field. I. Basis, form, scope, parameterization, and performance of MMFF94", Journal of Computational Chemistry 17(5–6), 490–519 | primary | 1996
SRC: Wang J., Wolf R. M., Caldwell J. W., Kollman P. A. and Case D. A., "Development and testing of a general amber force field", Journal of Computational Chemistry 25(9), 1157–1174 | primary | 2004
Q: Where is the minimum of a Lennard-Jones potential? | At r = 1.122σ, where the energy equals −ε.
Q: What is an atom type? | A label for an element in a particular environment, used to choose its parameters.
Q: Why should parameters from different force fields not be mixed? | Each set is fitted as a balanced whole, so mixing can bias interactions.
M1#chemistry-u20-11-q1@1: In the Lennard-Jones potential, which term describes attractive dispersion? | The term in (σ/r)⁶ | The term in (σ/r)¹² | The well depth ε alone | The Coulomb term | The r⁻⁶ term is the dispersion attraction; the r⁻¹² term models short-range repulsion.
M2#chemistry-u20-11-q2@2: Why is a carbonyl carbon given a different atom type from a methyl carbon? | Its hybridisation and bonding environment need different parameters | Atom types are assigned by element symbol and nothing else | Carbonyl carbons are given no partial charge in a force field | Methyl carbons are always left out of force field calculations | Atom types encode the environment, so bond lengths, angles, torsions and charges suit each kind of carbon.
NUM1#chemistry-u20-11-q3@1: Two atoms have a Lennard-Jones σ of 3.00 Å. At what separation is their interaction energy lowest? | 3.37 | 0.02 | Å | r(min) = 1.122σ = 1.122 × 3.00 Å ≈ 3.37 Å.
M3#chemistry-u20-11-q4@3: A simulation uses AMBER for a protein but charges from a different force field for a bound drug. Why is this a concern? | Each force field balances its charges against its own other terms | Different force fields measure length in different units | Proteins cannot be simulated together with small molecules | The drug's bonds will break as the simulation runs | Parameters are fitted as a consistent set, so mixing sets can bias interactions in ways that are hard to detect.
SA2#chemistry-u20-11-q5@2,3: Explain what a force field contains, how it is parameterised and how to choose one. | A force field combines functional forms with parameters: harmonic stretch and bend terms, cosine torsion series, Lennard-Jones terms for repulsion and dispersion and Coulomb terms between partial charges, often with scaled 1,4 interactions. Atoms are given atom types by element and environment, and parameters for each type are fitted to experimental structures, frequencies and liquid properties and to quantum calculations, with charges often fitted to the electrostatic potential. AMBER, CHARMM, OPLS-AA and GROMOS suit biomolecules, MMFF94 and GAFF drug-like molecules and UFF most elements. Force fields transfer only to similar chemistry, and parameter sets should not be mixed. | Functional forms ; Atom types ; Parameterisation ; Choosing a force field ; Transferability

## Quantum chemical methods
LV: Year 1 · Chemical reasoning
S: Quantum chemical methods calculate a molecule's electronic structure, giving energies, geometries, charges, orbitals and spectra from the laws of quantum mechanics. Because no method is both exact and affordable, the skill lies in choosing a method that answers the question reliably at a cost you can pay.
O: Describe the main kinds of quantum chemical calculation and what each gives
O: Explain electron correlation and the hierarchy of wavefunction methods
O: Choose a model chemistry by balancing accuracy, cost and the property needed
H: Kinds of calculation
- **Single-point energy**: the energy and wavefunction at one fixed geometry.
- **Geometry optimisation**: finds a stationary point, where the forces on all atoms are zero.
- **Frequency calculation**: at a minimum every vibrational frequency is real; at a **transition state** exactly one is imaginary. It also gives IR spectra and the zero-point energy.
- **Properties**: dipole moments, partial charges, NMR shifts and excitation energies.
H: The method hierarchy
- **Electron correlation** is the way electrons avoid one another beyond an average repulsion; better methods capture more of it.
- **Hartree-Fock** is a mean-field method with no correlation; cost rises as about N⁴.
- **MP2** adds correlation by perturbation theory, about N⁵; **CCSD(T)**, coupled cluster, is often called the gold standard, about N⁷.
- **Semi-empirical** methods, such as PM7 or GFN2-xTB, use parameters fitted to data and are much faster but less reliable.
- **Density functional theory** sits between Hartree-Fock and correlated methods in cost and has its own lesson.
P: A **model chemistry** is the combination of method and basis set, written for example as MP2/cc-pVTZ. Improving either raises accuracy and cost, and reaching **chemical accuracy**, about 4 kJ mol⁻¹ (1 kcal mol⁻¹), usually needs a correlated method and a large basis. Relative energies, such as conformer or reaction energies, benefit from errors cancelling between similar structures, while absolute energies do not. A common strategy is to optimise geometries with a cheaper method and then calculate a single-point energy at a higher level on those geometries.
X: Confirming a transition state for hydroxide attacking chloromethane.
> A saddle-point optimisation converges with forces close to zero.
> A frequency calculation gives exactly one imaginary frequency, printed as −520 cm⁻¹.
> Animating that vibration shows the C–Cl bond lengthening as the C–O bond forms.
> One imaginary mode along the reaction path confirms a transition state for the intended step.
K: Quantum chemical calculations give energies, optimised structures, frequencies and properties; methods form a hierarchy from Hartree-Fock through MP2 to CCSD(T), capturing more electron correlation at steeply rising cost, so a model chemistry is chosen to reach the accuracy the question needs.
!: Assuming a converged geometry optimisation has found a minimum. It finds a stationary point; only a frequency calculation shows whether it is a minimum or a saddle point.
EV: established | CCSD(T) with large basis sets is the usual reference for accurate energies of small molecules (Raghavachari et al., 1989).
T: Model chemistry | A specified combination of quantum method and basis set
T: Electron correlation | The correlated motion of electrons beyond a mean-field description
T: Chemical accuracy | Errors of about 4 kJ mol⁻¹ (1 kcal mol⁻¹) or less in energies
SUM: Single points, optimisations and frequency calculations answer different questions.
SUM: Methods capture more electron correlation as cost rises from N⁴ towards N⁷.
SUM: A model chemistry pairs a method and basis set chosen for the accuracy the question needs.
SRC: Pople J. A., "Nobel lecture: Quantum chemical models", Reviews of Modern Physics 71(5), 1267–1274 | primary | 1999
SRC: Raghavachari K., Trucks G. W., Pople J. A. and Head-Gordon M., "A fifth-order perturbation comparison of electron correlation theories", Chemical Physics Letters 157(6), 479–483 | primary | 1989
SRC: Cramer C. J., Essentials of Computational Chemistry: Theories and Models, 2nd edition, Wiley | secondary | 2004
Q: How many imaginary frequencies does a transition state have? | Exactly one.
Q: What is a model chemistry? | The combination of a quantum method and a basis set.
Q: What is chemical accuracy? | Energies within about 4 kJ mol⁻¹, or 1 kcal mol⁻¹.
M1#chemistry-u20-12-q1@1: What does a frequency calculation reveal about an optimised structure? | Whether it is a minimum or a transition state | The exact melting point measured for it | The number of conformers it can adopt | Its molecular formula and molar mass | All real frequencies mean a minimum; one imaginary frequency means a first-order saddle point.
M2#chemistry-u20-12-q2@2: Why are relative energies often more accurate than absolute energies from the same method? | Systematic errors partly cancel between similar structures | Relative energies are calculated with exact methods | Absolute energies leave out the nuclei entirely | Relative energies do not depend on the basis set | Errors common to both structures cancel when their energy difference is taken.
NUM1#chemistry-u20-12-q3@2: A CCSD(T) calculation, scaling as N⁷, takes 1 hour for a molecule. Roughly how many hours would it take for a molecule twice the size? | 128 | 1 | hours | 2⁷ = 128, so the time rises from 1 hour to about 128 hours.
M3#chemistry-u20-12-q4@3: A chemist needs reaction energies for 200 drug-sized molecules to within about 4 kJ mol⁻¹. Which strategy is most sensible? | Optimise with a cheaper method, then refine energies at a higher level | Use CCSD(T) with a large basis set for every optimisation step | Use Hartree-Fock alone, since any quantum method is accurate | Use molecular mechanics, because it is the fastest option | Combining cheap geometries with accurate single-point energies balances cost against the accuracy target.
SA2#chemistry-u20-12-q5@2,3: Explain how a suitable quantum chemical method is chosen for a problem. | Calculations include single-point energies, geometry optimisations, frequency calculations that distinguish minima from transition states, and properties such as dipoles and spectra. Methods form a hierarchy: Hartree-Fock has no electron correlation and scales as about N⁴, MP2 adds correlation at about N⁵ and CCSD(T) is the gold standard at about N⁷, while semi-empirical methods are fast but less reliable and DFT is intermediate. A model chemistry pairs a method with a basis set; chemical accuracy of about 4 kJ mol⁻¹ needs correlated methods, relative energies benefit from error cancellation, and cheap optimisations followed by high-level single points balance cost and accuracy. | Kinds of calculation ; Correlation ; Hierarchy and scaling ; Model chemistry ; Strategy

## Hartree-Fock theory
LV: Year 1 · Chemical reasoning
S: Hartree-Fock theory approximates the many-electron wavefunction as a single Slater determinant of orbitals, with each electron feeling the average field of all the others. It is the starting point for most wavefunction methods and the source of the molecular orbital picture used throughout chemistry.
O: Describe the Slater determinant and the mean-field approximation
O: Outline the self-consistent field procedure and the Roothaan–Hall equations
O: Explain the variational principle, correlation energy and the limitations of Hartree-Fock
H: The Hartree-Fock wavefunction
- Each electron occupies a **spin orbital**, and the wavefunction is a **Slater determinant** built from them.
- Swapping two electrons swaps two rows and changes the sign, so the wavefunction is **antisymmetric** and obeys the **Pauli principle**.
- Each electron moves in the **average field** of the others; the **Fock operator** contains Coulomb and **exchange** terms.
- Exchange keeps electrons of the same spin apart and has no classical counterpart.
H: The self-consistent field
- Orbitals are written as **linear combinations of basis functions**, which turns the equations into the **Roothaan–Hall equations**, FC = SCε.
- The Fock matrix depends on the orbitals it is used to find, so the equations are solved **iteratively**.
- Guess orbitals, build F, solve for new orbitals and repeat until the energy and density stop changing: **self-consistency**.
- **Restricted** Hartree-Fock (RHF) pairs electrons in closed-shell molecules; **unrestricted** (UHF) lets α and β orbitals differ, for radicals.
E: E(corr) = E(exact) − E(HF limit) :: the correlation energy, always negative because the Hartree-Fock energy lies above the exact energy
E: IE ≈ −ε(HOMO) :: Koopmans' theorem: minus the Hartree-Fock HOMO energy estimates the first ionisation energy
P: By the **variational principle**, the Hartree-Fock energy lies above the exact energy and approaches the **Hartree-Fock limit** as the basis set grows. The missing **correlation energy** is only around 1% of the total energy, but it is the same size as bond and reaction energies, so it matters chemically. Hartree-Fock contains no dispersion, so it fails for van der Waals complexes, and restricted Hartree-Fock gives far too high an energy when H₂ is pulled apart, because the single orbital keeps an ionic component. Even so, Hartree-Fock geometries are often reasonable and its orbitals are the reference for MP2 and coupled cluster.
X: The correlation energy of helium.
> Hartree-Fock limit energy: −2.8617 hartree.
> Exact non-relativistic energy: −2.9037 hartree.
> E(corr) = −2.9037 − (−2.8617) = −0.0420 hartree.
> Multiplying by 2625.5 kJ mol⁻¹ per hartree gives about −110 kJ mol⁻¹: small next to the total, large on a chemical scale.
K: Hartree-Fock writes the wavefunction as one antisymmetric Slater determinant, treats each electron in the average field of the others and solves the Roothaan–Hall equations iteratively to self-consistency; its energy is variational, and the missing correlation energy explains its failures for dispersion and bond breaking.
!: Thinking Hartree-Fock ignores electron–electron repulsion. It includes the repulsion, but only as an average field, so it misses the correlated way electrons avoid each other.
EV: established | The Roothaan–Hall equations made Hartree-Fock calculations on molecules practical by expanding orbitals in a basis (Roothaan, 1951).
T: Slater determinant | An antisymmetric many-electron wavefunction built from spin orbitals
T: Self-consistent field | The iterative procedure that refines orbitals until they reproduce the field used to find them
T: Correlation energy | The exact energy minus the Hartree-Fock limit energy
SUM: A Slater determinant makes the wavefunction antisymmetric, so it obeys the Pauli principle.
SUM: The SCF cycle repeats until the orbitals reproduce the field that generated them.
SUM: Hartree-Fock misses correlation energy, which is small overall but large on the scale of chemical energies.
SRC: Roothaan C. C. J., "New developments in molecular orbital theory", Reviews of Modern Physics 23(2), 69–89 | primary | 1951
SRC: Fock V., "Näherungsmethode zur Lösung des quantenmechanischen Mehrkörperproblems", Zeitschrift für Physik 61, 126–148 | primary | 1930
SRC: Szabo A. and Ostlund N. S., Modern Quantum Chemistry: Introduction to Advanced Electronic Structure Theory, Dover | secondary | 1996
Q: What does Koopmans' theorem estimate? | The first ionisation energy, as minus the Hartree-Fock HOMO energy.
Q: What is the Hartree-Fock limit? | The Hartree-Fock energy reached with a complete basis set.
Q: When is unrestricted Hartree-Fock used? | For open-shell species such as radicals, where α and β orbitals can differ.
M1#chemistry-u20-13-q1@1: Why is the Hartree-Fock wavefunction written as a Slater determinant? | It changes sign when two electrons swap, obeying the Pauli principle | It lets every electron occupy the same spin orbital at once | It removes all repulsion between the electrons in a molecule | It makes the energy exact for every molecule it describes | Antisymmetry is built into a determinant, and two identical rows make it vanish, so no two electrons share a spin orbital.
M2#chemistry-u20-13-q2@2: Why must the Hartree-Fock equations be solved iteratively? | The Fock operator depends on the orbitals it is used to find | The nuclei move to new positions after every step | Each iteration adds one more electron to the molecule | The equations are linear and need only one step | The field each electron feels depends on all the occupied orbitals, so orbitals and field are refined together until consistent.
SEQ1#chemistry-u20-13-q3@2: Put the steps of a self-consistent field calculation in order. | Make an initial guess of the orbitals ; Build the Fock matrix from the current orbitals ; Solve the Roothaan–Hall equations for new orbitals ; Check whether the energy and density have converged | If not converged, the new orbitals are used to rebuild the Fock matrix and the cycle repeats.
M3#chemistry-u20-13-q4@3: Restricted Hartree-Fock gives far too high an energy for H₂ stretched to 5 Å. What is the reason? | One doubly occupied orbital keeps an ionic H⁺ H⁻ component | The basis set cannot hold two electrons in any one orbital | Hartree-Fock leaves out all electron repulsion at long range | Stretched molecules cannot be treated by quantum mechanics | A single doubly occupied bonding orbital mixes covalent and ionic terms equally, so the energy does not approach that of two separate hydrogen atoms.
SA2#chemistry-u20-13-q5@1,3: Explain the Hartree-Fock method, how it is solved and its main limitations. | Hartree-Fock writes the wavefunction as a single Slater determinant of spin orbitals, which is antisymmetric and obeys the Pauli principle, and treats each electron in the average field of the others through the Fock operator's Coulomb and exchange terms. Expanding orbitals in basis functions gives the Roothaan–Hall equations, solved iteratively by the self-consistent field cycle. The energy is variational and approaches the Hartree-Fock limit; the difference from the exact energy is the correlation energy, about 1% of the total but chemically important. Hartree-Fock misses dispersion and fails for bond breaking with RHF, but its orbitals are the reference for correlated methods. | Slater determinant ; Mean field ; SCF and Roothaan–Hall ; Variational principle and correlation ; Limitations

## Density functional theory
LV: Year 1 · Chemical reasoning
S: Density functional theory (DFT) calculates the energy and properties of a molecule from its electron density rather than from a many-electron wavefunction. It is the workhorse of modern computational chemistry because it captures much of electron correlation at a cost close to Hartree-Fock.
O: Explain the Hohenberg-Kohn theorems and the Kohn-Sham approach
O: Compare families of exchange-correlation functionals
O: Judge the strengths and known failures of DFT for a chemical problem
H: From wavefunction to density
- The wavefunction of N electrons depends on 3N coordinates; the **electron density** depends on only three, whatever the size of the molecule.
- **First Hohenberg-Kohn theorem** (1964): the ground-state density fixes the external potential from the nuclei, and so fixes every ground-state property.
- **Second Hohenberg-Kohn theorem**: the exact energy functional is lowest for the true density, so the density can be found variationally.
- The theorems prove a universal functional exists but do not say what it is.
H: The Kohn-Sham method
- Kohn and Sham (1965) replaced the real electrons by a **fictitious system of non-interacting electrons** that has the same density.
- The non-interacting kinetic energy, the nuclear attraction and the classical electron repulsion (Hartree energy) are computed exactly from **Kohn-Sham orbitals**.
- Everything left over, including exchange, correlation and the kinetic energy correction, goes into the **exchange-correlation functional**, E_{xc}.
- The Kohn-Sham equations are solved self-consistently, like Hartree-Fock, and typical cost scales roughly as N^{3} to N^{4} with system size.
E: E[ρ] = T_{s}[ρ] + E_{ne}[ρ] + J[ρ] + E_{xc}[ρ] :: Kohn-Sham energy: non-interacting kinetic energy, nucleus-electron attraction, classical repulsion and the approximated exchange-correlation term
H: Choosing a functional
- **LDA** (local density approximation): E_{xc} from the density at each point, as in a uniform electron gas; good for some solids, overbinds molecules.
- **GGA**: adds the density gradient, for example PBE and BLYP.
- **Meta-GGA**: adds kinetic energy density, for example TPSS and SCAN.
- **Hybrid**: mixes in a fraction of exact Hartree-Fock exchange, for example B3LYP and PBE0.
- **Double hybrid**: adds a perturbative correlation term, at higher cost.
P: Perdew called this hierarchy **Jacob's ladder**: each rung uses more information and is usually, though not always, more accurate. Because no functional is exact, results depend on the functional chosen, and good practice is to justify the choice from benchmark studies on similar chemistry. Many common functionals describe dispersion (London) forces poorly, so an empirical **dispersion correction** such as Grimme's D3 is often added for stacking, conformational energies and non-covalent complexes.
H: Where DFT struggles
- **Self-interaction error**: an electron partly repels itself, which over-delocalises charge and lowers some reaction barriers too far.
- **Band gaps** and charge-transfer excitations are often underestimated by LDA and GGA.
- Systems with strong static correlation, such as stretched bonds and some transition-metal complexes, need multireference methods.
X: Comparing two conformers with DFT.
> The gauche and anti conformers of a molecule are optimised with the same functional, dispersion correction and basis set.
> Computed electronic energies: anti −310.45210 hartree, gauche −310.45060 hartree.
> Difference: −310.45060 − (−310.45210) = 0.00150 hartree, gauche higher.
> Convert using 1 hartree = 2625.5 kJ mol⁻¹: 0.00150 × 2625.5 = 3.94 kJ mol⁻¹.
> The anti conformer is lower by about 3.9 kJ mol⁻¹; only energy differences from the same method are meaningful.
K: DFT works with the electron density; Kohn-Sham theory computes most of the energy exactly from orbitals and puts the unknown part into an approximate exchange-correlation functional, so the choice of functional, and of a dispersion correction, controls accuracy.
!: Treating DFT as exact because the Hohenberg-Kohn theorems are exact. Every practical calculation uses an approximate functional with known systematic errors.
!: Comparing absolute energies from different functionals. Only differences computed with one consistent method and basis set mean anything.
EV: established | Kohn-Sham DFT with hybrid functionals is the most widely used electronic structure method for molecules (Kohn, 1999).
T: Electron density | The number of electrons per unit volume at each point in space
T: Exchange-correlation functional | The approximate term in Kohn-Sham DFT that contains all many-electron effects not computed exactly
T: Hybrid functional | A functional mixing a fraction of exact Hartree-Fock exchange with density-based exchange
T: Dispersion correction | An added term that recovers London dispersion energy missing from many functionals
SUM: The ground-state electron density determines all ground-state properties, so DFT can work with three coordinates rather than 3N.
SUM: Kohn-Sham DFT computes most of the energy exactly and approximates only the exchange-correlation part.
SUM: Functionals climb Jacob's ladder from LDA to double hybrids, and dispersion corrections are often needed.
SUM: Self-interaction error and strong static correlation are DFT's main weaknesses.
SRC: Hohenberg P. and Kohn W., "Inhomogeneous electron gas", Physical Review 136(3B), B864–B871 | primary | 1964
SRC: Kohn W. and Sham L. J., "Self-consistent equations including exchange and correlation effects", Physical Review 140(4A), A1133–A1138 | primary | 1965
SRC: Grimme S., Antony J., Ehrlich S. and Krieg H., "A consistent and accurate ab initio parametrization of density functional dispersion correction (DFT-D) for the 94 elements H-Pu", Journal of Chemical Physics 132, 154104 | primary | 2010
SRC: Koch W. and Holthausen M. C., A Chemist's Guide to Density Functional Theory, 2nd edition, Wiley-VCH | secondary | 2001
Q: What does the first Hohenberg-Kohn theorem state? | The ground-state electron density uniquely determines the external potential and hence all ground-state properties.
Q: What is the role of the Kohn-Sham non-interacting system? | It has the same density as the real system, so its orbitals give most of the energy exactly.
Q: What does a hybrid functional add to a GGA? | A fraction of exact Hartree-Fock exchange.
Q: Why add a D3 correction? | Many functionals miss London dispersion, which matters for non-covalent interactions and conformers.
Q: What is self-interaction error? | The spurious repulsion of an electron with itself in approximate functionals, which over-delocalises charge.
M1#chemistry-u20-14-q1@1: In Kohn-Sham DFT, which energy term has to be approximated? | The exchange-correlation energy | The attraction of electrons to the nuclei | The repulsion between pairs of nuclei | The classical Coulomb repulsion of the density | The other terms are computed exactly; exchange and correlation are folded into the approximate E_{xc}.
M2#chemistry-u20-14-q2@2,3: A chemist studies the binding of two stacked aromatic rings with a plain GGA functional and finds almost no attraction. What is the most likely fix? | Add an empirical dispersion correction such as D3 | Switch to a smaller basis set to reduce the error | Use the LDA functional because it is lower on the ladder | Fix the electron density at its value for the isolated rings | GGAs miss long-range London dispersion; adding D3 recovers the stacking attraction.
MATCH1#chemistry-u20-14-q3@2: Match each functional to its rung of Jacob's ladder. | LDA = Density only ; PBE = Density and its gradient ; SCAN = Adds kinetic energy density ; B3LYP = Mixes in exact exchange | Each rung adds information to the exchange-correlation approximation.
M3#chemistry-u20-14-q4@1,3: Why can a DFT calculation give a wrong answer even though the Hohenberg-Kohn theorems are exact? | The exact functional is unknown, and approximations carry systematic errors such as self-interaction | The theorems apply only to excited states, not to the ground states of molecules | The electron density cannot be computed for molecules with more than two electrons | DFT ignores the nuclei, so geometry errors always dominate the energy | The theorems guarantee a functional exists but not its form; real functionals are approximations.
SA2#chemistry-u20-14-q5@1,2,3: Explain how Kohn-Sham DFT works and how a chemist should choose and judge a functional. | The Hohenberg-Kohn theorems show the ground-state density determines all ground-state properties and that the true density minimises the energy. Kohn and Sham introduced a non-interacting system with the same density, so kinetic, nuclear attraction and Coulomb energies are computed exactly from orbitals and the rest goes into an approximate exchange-correlation functional, solved self-consistently. Functionals form Jacob's ladder: LDA, GGA, meta-GGA, hybrid and double hybrid. A functional should be chosen from benchmarks on similar chemistry, often with a dispersion correction. Self-interaction error, underestimated gaps and strong static correlation are known weaknesses, and only energy differences from one consistent method are meaningful. | Hohenberg-Kohn theorems ; Kohn-Sham system ; Exchange-correlation functional ; Jacob's ladder ; Dispersion and known failures

## Basis sets
LV: Year 1 · Application
S: A basis set is the collection of mathematical functions used to build molecular orbitals in Hartree-Fock, DFT and correlated calculations. Its size and type set a large part of both the accuracy and the cost of a quantum chemical result.
O: Explain why Gaussian functions are used and how they are contracted
O: Interpret common basis set names such as STO-3G, 6-31G*, cc-pVTZ and def2-TZVP
O: Choose a basis set and recognise basis set errors
H: Building orbitals from functions
- Molecular orbitals are written as a **linear combination** of basis functions centred on the atoms.
- **Slater-type orbitals** have the right shape near the nucleus and at long range, but their integrals are slow to compute.
- **Gaussian-type orbitals** decay too quickly and lack the cusp at the nucleus, but products of Gaussians are Gaussians, so integrals are fast.
- A **contracted** function is a fixed sum of several primitive Gaussians that together mimic a Slater function.
H: Reading the names
- **Minimal basis**: one function per occupied atomic orbital, as in STO-3G (each function a contraction of three Gaussians).
- **Split-valence**: core orbitals get one function, valence orbitals two or more; in 6-31G the core uses six primitives, the valence an inner contraction of three and an outer single Gaussian.
- **Polarisation functions** add higher angular momentum, such as d on carbon or p on hydrogen, so orbitals can distort in bonds: the star in 6-31G* or the P in cc-pVDZ.
- **Diffuse functions** are wide, slowly decaying functions for anions, lone pairs and weak interactions: the plus in 6-31+G* or the aug- prefix.
- **Correlation-consistent** sets (cc-pVDZ, cc-pVTZ, cc-pVQZ) are built so that correlation energy converges systematically; the Karlsruhe **def2** sets (def2-SVP, def2-TZVP) cover most of the periodic table.
- Heavy elements often use an **effective core potential** in place of the inner electrons, which also includes scalar relativistic effects.
P: Increasing the basis set lowers the variational energy towards the **complete basis set limit**, but the number of functions, and the cost, grows quickly. DFT energies converge fairly fast, so a triple-zeta basis with polarisation is usually adequate; correlated wavefunction methods converge slowly and often use extrapolation from a series such as cc-pVTZ and cc-pVQZ. Small basis sets also cause **basis set superposition error** (BSSE): in a complex each partner borrows the other's functions, making binding look too strong. The counterpoise correction of Boys and Bernardi estimates this error.
X: Counting basis functions for water.
> STO-3G: oxygen has 1s, 2s and three 2p functions, giving 5; each hydrogen has one 1s function.
> Total for STO-3G: 5 + 1 + 1 = 7 contracted functions.
> 6-31G: oxygen has one core 1s function and two of each valence function, 1 + 2 × 4 = 9; each hydrogen has two s functions.
> Total for 6-31G: 9 + 2 + 2 = 13 functions, nearly double the minimal basis.
X: Choosing a basis for an anion.
> The task is the proton affinity of the hydroxide ion with a hybrid functional.
> Hydroxide holds its extra electron loosely, far from the nucleus.
> A basis without diffuse functions cannot describe that spread-out density and makes the anion too high in energy.
> Use a diffuse, polarised triple-zeta set such as aug-cc-pVTZ or def2-TZVPD.
K: Basis sets build molecular orbitals from contracted Gaussian functions; split valence, polarisation and diffuse functions add flexibility, larger sets approach the complete basis set limit at rising cost, and small sets cause basis set superposition error.
!: Assuming a bigger basis always fixes a poor result. Basis set error and method error are separate: a large basis cannot repair a functional that is wrong for the problem.
!: Leaving out diffuse functions for anions or hydrogen-bonded complexes. Their energies can be badly wrong without them.
EV: established | Correlation-consistent basis sets converge systematically towards the complete basis set limit (Dunning, 1989).
T: Contracted Gaussian | A fixed linear combination of primitive Gaussian functions treated as one basis function
T: Split-valence basis | A basis with one function per core orbital and several per valence orbital
T: Polarisation function | A function of higher angular momentum that lets orbitals distort
T: Diffuse function | A widely spread function for loosely held electrons
T: Basis set superposition error | Artificial stabilisation of a complex when partners use each other's basis functions
SUM: Gaussian functions are used because their integrals are fast, and contractions make them mimic Slater orbitals.
SUM: Split-valence, polarisation and diffuse functions each add a particular kind of flexibility.
SUM: Accuracy improves towards the complete basis set limit while cost rises steeply.
SUM: Counterpoise corrections estimate basis set superposition error in complexes.
SRC: Dunning T. H., "Gaussian basis sets for use in correlated molecular calculations. I. The atoms boron through neon and hydrogen", Journal of Chemical Physics 90, 1007–1023 | primary | 1989
SRC: Weigend F. and Ahlrichs R., "Balanced basis sets of split valence, triple zeta valence and quadruple zeta valence quality for H to Rn", Physical Chemistry Chemical Physics 7, 3297–3305 | primary | 2005
SRC: Boys S. F. and Bernardi F., "The calculation of small molecular interactions by the differences of separate total energies", Molecular Physics 19(4), 553–566 | primary | 1970
SRC: Jensen F., Introduction to Computational Chemistry, 3rd edition, Wiley | secondary | 2017
SRC: Basis Set Exchange, a community database of basis sets | guidance | 2026 | https://www.basissetexchange.org/
Q: Why are Gaussian rather than Slater functions used? | Products of Gaussians are Gaussians, so the integrals are much faster to compute.
Q: What does the star in 6-31G* add? | Polarisation (d) functions on heavy atoms.
Q: When are diffuse functions needed? | For anions, lone pairs, excited states and weak non-covalent interactions.
Q: What is the complete basis set limit? | The result an infinitely flexible basis would give for a given method.
Q: What does the counterpoise correction estimate? | Basis set superposition error in a complex.
M1#chemistry-u20-15-q1@2: What does the 3 in STO-3G describe? | Three primitive Gaussians in each contracted function | Three basis functions placed on every atom | Three valence shells in the split basis | Three diffuse functions added to anions | Each Slater-type orbital is approximated by a contraction of three Gaussians.
M2#chemistry-u20-15-q2@3: A calculation finds a water dimer bound much too strongly with a small basis. What is the most likely cause? | Basis set superposition error from borrowed functions | Too many diffuse functions on each oxygen atom | Using Gaussian instead of Slater functions | Missing effective core potentials on hydrogen | With a small basis, each molecule borrows its partner's functions, overstating binding.
NUM1#chemistry-u20-15-q3@2: Using the 6-31G basis set, how many basis functions does ammonia (NH₃) have? | 15 | 0 | functions | Nitrogen: 1 core function plus 2 × 4 valence functions = 9; each hydrogen has 2, so 9 + 3 × 2 = 15.
M3#chemistry-u20-15-q4@2,3: A student wants accurate correlated interaction energies for a halide anion with water. Which basis choice is best? | An augmented correlation-consistent set such as aug-cc-pVTZ | A minimal basis such as STO-3G with many Gaussians | A split-valence basis with no polarisation or diffuse functions | Any basis, because correlation removes basis set error | The anion and weak interaction need diffuse and polarisation functions, and correlated methods need sets designed to converge.
SA2#chemistry-u20-15-q5@1,2,3: Explain what a basis set is and how to choose one for a calculation. | Molecular orbitals are built from basis functions on the atoms. Gaussian functions are used because their integrals are fast, and several primitives are contracted to mimic Slater orbitals. Minimal sets like STO-3G give one function per orbital; split-valence sets like 6-31G give valence orbitals more flexibility; polarisation functions let orbitals distort and diffuse functions describe loosely held electrons in anions and weak complexes. Correlation-consistent and def2 sets allow systematic convergence towards the complete basis set limit, at rising cost. Small sets cause basis set superposition error, estimated by the counterpoise method, and the basis must suit both the method and the chemistry. | Gaussian functions and contraction ; Minimal and split valence ; Polarisation and diffuse ; Complete basis set limit ; BSSE and choice

## Molecular dynamics
LV: Year 1 · Application
S: Molecular dynamics (MD) follows the motion of atoms over time by repeatedly solving Newton's equations of motion. It shows how molecules move, fold, diffuse and interact, and gives thermodynamic and transport properties as time averages.
O: Describe how an MD simulation integrates the equations of motion
O: Explain periodic boundaries, ensembles, thermostats and barostats
O: Plan and analyse a simulation, including equilibration and sampling
H: Moving the atoms
- Forces come from the gradient of the potential energy, usually a force field; in ab initio MD they come from electronic structure.
- Newton's second law gives each atom's acceleration, and an **integrator** advances positions and velocities by a **time step**.
- The **velocity Verlet** algorithm is common: it is time-reversible and conserves energy well over long runs.
- The time step must be shorter than the fastest motion: about 1 fs, or 2 fs when bonds to hydrogen are constrained with SHAKE or LINCS.
E: F = −dU/dr = m a :: The force on each atom is the negative gradient of the potential energy
H: Setting up the system
- **Periodic boundary conditions** surround the simulation box with copies of itself, removing walls and imitating bulk liquid.
- Long-range electrostatics are summed with methods such as **particle mesh Ewald** (PME).
- An **ensemble** fixes what stays constant: NVE (energy), NVT (temperature) or NPT (pressure and temperature).
- A **thermostat** (such as Nosé-Hoover or velocity rescaling) controls temperature; a **barostat** (such as Parrinello-Rahman) controls pressure.
P: A simulation starts with **energy minimisation** to remove clashes, then **equilibration** at the target temperature and pressure until density and energy stop drifting, and only then a **production run** for analysis. Because each step is about a femtosecond, a microsecond needs a billion steps, so events slower than the simulation, such as many protein conformational changes, may never be seen. **Enhanced sampling** methods such as umbrella sampling and metadynamics push the system over barriers and correct for the bias afterwards.
H: What MD measures
- **RMSD** from the starting structure tracks stability.
- The **radial distribution function** g(r) describes liquid structure.
- The **mean squared displacement** gives the diffusion coefficient through the Einstein relation.
- Averages are only reliable if the run is much longer than the slowest relevant motion; repeat runs from different starting velocities test this.
X: Diffusion coefficient from mean squared displacement.
> In three dimensions the Einstein relation is MSD = 6Dt at long times.
> A water simulation gives an MSD that rises linearly with time, with slope 1.38 Å² ps⁻¹.
> D = slope ÷ 6 = 0.23 Å² ps⁻¹.
> Converting, 1 Å² ps⁻¹ = 10⁻⁸ m² s⁻¹, so D = 2.3 × 10⁻⁹ m² s⁻¹, close to the experimental value for water at 298 K.
K: MD integrates Newton's equations with a femtosecond time step using forces from a potential; periodic boundaries, ensembles and thermostats set the conditions, and properties are averages over a properly equilibrated and long enough production run.
!: Treating one short trajectory as the answer. Rare events and slow motions need longer runs, repeats or enhanced sampling.
!: Using a time step that is too long. Fast bond vibrations then make the simulation unstable and the energy drift.
EV: established | Velocity Verlet integration with periodic boundary conditions is the standard basis of classical MD (Allen and Tildesley, 2017).
T: Time step | The interval by which positions and velocities are advanced in each MD step
T: Periodic boundary conditions | Replicating the simulation box in all directions to imitate a bulk system
T: Thermostat | An algorithm that keeps the simulated temperature near a target value
T: Equilibration | The stage in which a system relaxes to the target conditions before data are collected
SUM: MD advances positions and velocities with an integrator such as velocity Verlet, using forces from a potential.
SUM: Periodic boundaries, PME and the chosen ensemble set the simulated conditions.
SUM: Minimisation, equilibration and production run come in that order.
SUM: The femtosecond time step limits the timescales MD can reach without enhanced sampling.
SRC: Allen M. P. and Tildesley D. J., Computer Simulation of Liquids, 2nd edition, Oxford University Press | secondary | 2017
SRC: Verlet L., "Computer experiments on classical fluids. I. Thermodynamical properties of Lennard-Jones molecules", Physical Review 159(1), 98–103 | primary | 1967
SRC: Essmann U. et al., "A smooth particle mesh Ewald method", Journal of Chemical Physics 103, 8577–8593 | primary | 1995
SRC: Leach A. R., Molecular Modelling: Principles and Applications, 2nd edition, Pearson | secondary | 2001
Q: What limits the MD time step? | The fastest motion in the system, usually bond vibrations involving hydrogen.
Q: Why use periodic boundary conditions? | To remove surface effects so a small box behaves like bulk material.
Q: Which ensemble holds particle number, pressure and temperature constant? | NPT.
Q: How is a diffusion coefficient found from MD? | From the long-time slope of the mean squared displacement (MSD = 6Dt in 3D).
Q: Why equilibrate before production? | So that data are collected only once the system has relaxed to the target conditions.
M1#chemistry-u20-16-q1@1: Why is the MD time step usually about 1–2 fs? | It must be shorter than the fastest bond vibrations | Newton's laws only apply at femtosecond intervals | Thermostats need exactly one step per femtosecond | Shorter steps are needed only for gases at low density | A step longer than the fastest vibration makes integration unstable.
M2#chemistry-u20-16-q2@2: A simulation is meant to reproduce liquid density at 1 bar and 300 K. Which ensemble is appropriate? | NPT, with a thermostat and a barostat | NVE, so energy is conserved exactly throughout | NVT, because volume must adjust to the pressure | Any ensemble, as density never depends on pressure | Density is an output only if volume can change at fixed pressure and temperature.
SEQ1#chemistry-u20-16-q3@3: Put the stages of a typical MD study in order. | Build the system and add solvent in a periodic box ; Minimise the energy to remove clashes ; Equilibrate temperature and pressure ; Run the production simulation ; Analyse averages and check convergence | Data are taken only after the system has relaxed.
M3#chemistry-u20-16-q4@3: A 50 ns simulation never shows a ligand leaving its binding site, although experiment shows it leaves on average every 10 ms. What is the best conclusion? | The event is far slower than the run, so sampling is insufficient | The force field must be wrong because the event never occurs | The ligand cannot leave because the box is periodic | The time step was too short to see the ligand move at all | The simulation is about 200,000 times shorter than the mean residence time, so absence proves nothing; enhanced sampling is needed.
SA2#chemistry-u20-16-q5@1,2,3: Describe how a molecular dynamics simulation is set up, run and analysed. | Forces from a force field or electronic structure give accelerations by Newton's second law, and an integrator such as velocity Verlet advances positions and velocities with a time step of about 1–2 fs, limited by the fastest vibrations. The system is placed in a periodic box, often with explicit solvent and PME electrostatics, and an ensemble such as NVT or NPT is chosen with a thermostat and barostat. After minimisation and equilibration, a production run is analysed for RMSD, radial distribution functions or diffusion from the mean squared displacement. Results are only trustworthy if sampling is long enough or repeated, and enhanced sampling helps with slow events. | Integrator and time step ; Periodic boundaries ; Ensembles and thermostats ; Equilibration and production ; Analysis and sampling

## Monte Carlo methods
LV: Year 1 · Chemical reasoning
S: Monte Carlo (MC) methods sample molecular configurations at random but in proportion to their Boltzmann probability, so averages over the samples give equilibrium properties. Unlike molecular dynamics, they need no forces or time, which lets them make moves that real motion could not.
O: Explain importance sampling and the Metropolis acceptance rule
O: Compare Monte Carlo with molecular dynamics
O: Apply Monte Carlo to problems such as adsorption and phase equilibria
H: Importance sampling
- Random configurations of a dense liquid almost always have overlapping atoms and negligible Boltzmann weight.
- **Importance sampling** generates configurations with probability proportional to exp(−E/kT), so each one counts equally in the average.
- The **Metropolis algorithm** (1953) builds a **Markov chain**: each new configuration depends only on the current one.
- The rule satisfies **detailed balance**, which guarantees the chain samples the Boltzmann distribution.
H: The Metropolis rule
- Make a trial move, for example shift one molecule or rotate it slightly.
- If the energy falls, accept the move.
- If it rises by ΔE, accept with probability exp(−ΔE/kT): draw a random number between 0 and 1 and accept if it is smaller.
- If the move is rejected, the old configuration is **counted again** in the average.
E: P_{acc} = min[1, exp(−ΔE/kT)] :: Metropolis acceptance probability; use ΔE/RT when energies are per mole
P: The maximum step size is tuned so that a reasonable fraction of moves is accepted: tiny steps are almost always accepted but explore slowly, while huge steps are almost always rejected. Because MC has no time, it says nothing about rates or diffusion, but it can use unphysical moves. **Grand canonical Monte Carlo** inserts and deletes molecules at fixed chemical potential, which is the standard way to predict gas adsorption isotherms in porous materials such as zeolites and metal-organic frameworks. **Gibbs ensemble MC** places two phases in separate boxes and exchanges molecules between them to find vapour-liquid coexistence.
H: Monte Carlo or molecular dynamics?
- MD gives time-dependent properties: diffusion, viscosity, mechanisms.
- MC gives equilibrium averages and can use moves that jump barriers or change particle number.
- MC needs only energies, not forces, which helps with models whose forces are awkward to compute.
- Both need checks for equilibration and enough samples for converged averages.
X: Applying the Metropolis rule.
> At 300 K, RT = 8.314 × 300 ÷ 1000 = 2.494 kJ mol⁻¹.
> A trial move raises the energy by 2.0 kJ mol⁻¹.
> Acceptance probability = exp(−2.0 ÷ 2.494) = exp(−0.802) = 0.45.
> The random number drawn is 0.62, which is larger than 0.45, so the move is rejected.
> The current configuration is counted again in the running average.
K: Metropolis Monte Carlo samples configurations in proportion to their Boltzmann weight by accepting downhill moves and accepting uphill moves with probability exp(−ΔE/kT); it gives equilibrium averages, not dynamics, and allows special moves such as particle insertion.
!: Discarding rejected moves. The old configuration must be counted again, or the sampled distribution is wrong.
!: Reading MC steps as time. MC has no physical time, so it cannot give rates or diffusion coefficients.
EV: established | The Metropolis algorithm samples the Boltzmann distribution through a Markov chain obeying detailed balance (Metropolis et al., 1953).
T: Importance sampling | Choosing samples in proportion to their weight in the average
T: Markov chain | A sequence where each state depends only on the one before
T: Detailed balance | The condition that forward and reverse transitions balance at equilibrium
T: Grand canonical Monte Carlo | MC at fixed chemical potential, volume and temperature, with insertion and deletion moves
SUM: Monte Carlo samples configurations by their Boltzmann weight rather than following motion in time.
SUM: The Metropolis rule always accepts downhill moves and accepts uphill moves with probability exp(−ΔE/kT).
SUM: Rejected moves count the current configuration again.
SUM: Grand canonical and Gibbs ensemble MC predict adsorption and phase coexistence.
SRC: Metropolis N., Rosenbluth A. W., Rosenbluth M. N., Teller A. H. and Teller E., "Equation of state calculations by fast computing machines", Journal of Chemical Physics 21(6), 1087–1092 | primary | 1953
SRC: Panagiotopoulos A. Z., "Direct determination of phase coexistence properties of fluids by Monte Carlo simulation in a new ensemble", Molecular Physics 61(4), 813–826 | primary | 1987
SRC: Frenkel D. and Smit B., Understanding Molecular Simulation: From Algorithms to Applications, 3rd edition, Academic Press | secondary | 2023
Q: When does the Metropolis rule always accept a move? | When the energy of the new configuration is lower or equal.
Q: What happens to a rejected MC move? | The old configuration is counted again in the average.
Q: Why can MC not give a diffusion coefficient? | It has no physical time, only a sequence of configurations.
Q: Which MC method predicts gas adsorption isotherms? | Grand canonical Monte Carlo, which inserts and deletes molecules.
M1#chemistry-u20-17-q1@1: What does the Metropolis rule do with a move that raises the energy? | Accepts it with probability exp(−ΔE/kT) | Always rejects it to keep the energy falling | Always accepts it to explore more space | Accepts it only if the temperature is above 0 °C | Uphill moves are sometimes accepted so that the Boltzmann distribution is sampled.
M2#chemistry-u20-17-q2@2: A researcher needs the viscosity of an ionic liquid. Which method is suitable and why? | MD, because viscosity is a time-dependent property | MC, because it samples the Boltzmann distribution | MC, because rejected moves give the flow rate | Either, since MC steps correspond to femtoseconds | Transport properties need real dynamics, which MC does not provide.
NUM1#chemistry-u20-17-q3@1: At 300 K (RT = 2.494 kJ mol⁻¹), what is the probability of accepting a move that raises the energy by 5.0 kJ mol⁻¹? | 0.13 | 0.01 |  | exp(−5.0 ÷ 2.494) = exp(−2.005) = 0.13.
M3#chemistry-u20-17-q4@1,3: Why is grand canonical MC preferred to MD for predicting how much CO₂ a porous solid takes up at a given pressure? | It inserts and deletes molecules at fixed chemical potential, setting the loading directly | It follows the real diffusion of CO₂ molecules into the pores over a period of time | It needs forces as well as energies, so it is more accurate than molecular dynamics | It avoids using the Boltzmann distribution, which fails for adsorption problems | Insertion and deletion moves let the number of adsorbed molecules equilibrate with the gas reservoir.
SA2#chemistry-u20-17-q5@1,2,3: Explain how Metropolis Monte Carlo works and when it is preferred to molecular dynamics. | Random configurations are almost always high in energy, so MC uses importance sampling, generating configurations in proportion to exp(−E/kT) through a Markov chain. A trial move is accepted if the energy falls and accepted with probability exp(−ΔE/kT) if it rises, by comparing with a random number; rejected moves count the old configuration again, and detailed balance ensures correct sampling. Step size is tuned for a sensible acceptance rate. MC gives equilibrium averages but no time, so MD is needed for transport and mechanisms, while MC allows special moves such as insertion and deletion in grand canonical MC for adsorption or Gibbs ensemble MC for phase equilibria. | Importance sampling ; Metropolis rule ; Detailed balance and rejections ; No dynamics ; Special ensembles

## Molecular docking
LV: Year 1 · Application
S: Molecular docking is the computational method that predicts how a small molecule sits in a protein binding site and estimates how well it binds. This lesson treats docking as an algorithm: the search over poses, the scoring function that ranks them and the tests that show whether it works.
O: Describe the search problem docking solves and the algorithms used
O: Explain how scoring functions estimate binding and where they fail
O: Validate a docking protocol by redocking and RMSD
H: The search problem
- Docking places a **ligand** in a **receptor** site and searches for the best **pose**: its position, orientation and conformation.
- The ligand's **rotatable bonds** give many degrees of freedom, so the search space is large.
- **Rigid-receptor** docking keeps the protein fixed; some methods allow a few flexible side chains.
- Search algorithms include **genetic algorithms** (GOLD), **incremental construction** that grows the ligand fragment by fragment (DOCK, FlexX), and **shape-based** or Monte Carlo methods.
H: Scoring functions
- A scoring function estimates binding affinity for each pose so poses can be ranked.
- **Force-field** scores sum van der Waals and electrostatic terms from a molecular mechanics potential.
- **Empirical** scores add weighted terms for hydrogen bonds, hydrophobic contact and rotatable-bond penalties, fitted to measured affinities.
- **Knowledge-based** scores derive statistical potentials from the distances seen in known structures.
P: Docking separates two jobs: generating plausible poses and scoring them. Searching is now reliable enough that the right pose is usually generated; the weak link is scoring, because the function is a fast approximation that largely ignores entropy, explicit water and protein flexibility. Scores correlate only loosely with real affinities, so docking ranks far better than it predicts absolute binding. It is best used to enrich a shortlist, not to quote a binding constant.
H: Validating a protocol
- **Redocking**: take a ligand from an experimental complex, dock it back and measure how close the top pose is to the crystal pose.
- The **root mean square deviation** (RMSD) of the heavy atoms measures this; under about 2 Å is usually counted as success.
- **Cross-docking** into a structure solved with a different ligand is a harder, more realistic test.
- **Enrichment**: dock known actives mixed with decoys and check that actives rank near the top, summarised by an ROC curve.
E: RMSD = sqrt( (1/N) Σ d_{i}² ) :: root mean square deviation over N matched atoms, each displaced by d_{i} from the reference
X: Judging a redocking result.
> A known inhibitor is removed from its crystal complex and docked back.
> The top-scored pose has a heavy-atom RMSD of 1.3 Å from the crystal pose.
> This is below the usual 2 Å threshold, so pose prediction succeeded here.
> A second ligand redocks at 4.5 Å, above the threshold, so the protocol is not reliable for that chemistry and needs review.
K: Docking is a search for the best ligand pose plus a scoring function to rank poses; search is usually reliable but scoring is approximate, so docking ranks candidates better than it predicts affinity, and a protocol must be validated by redocking to a low RMSD.
!: Reading a docking score as a true binding free energy. Scores are fast approximations and correlate only weakly with measured affinity.
!: Trusting poses without validation. A protocol should redock known complexes to under about 2 Å RMSD first.
EV: established | Docking predicts binding poses far more reliably than it predicts absolute binding affinities (Warren et al., 2006).
T: Pose | A ligand's position, orientation and conformation in the binding site
T: Scoring function | A fast function that estimates the binding quality of a pose
T: Redocking | Docking a ligand back into its own experimental structure to test pose prediction
T: RMSD | The root mean square deviation between a predicted and a reference set of atoms
SUM: Docking searches for the best ligand pose and scores poses to rank them.
SUM: Search is usually reliable; scoring is the approximate, limiting step.
SUM: Docking ranks candidates better than it predicts absolute affinity.
SUM: Redocking and heavy-atom RMSD under about 2 Å validate a protocol.
SRC: Warren G. L. et al., "A critical assessment of docking programs and scoring functions", Journal of Medicinal Chemistry 49(20), 5912–5931 | primary | 2006
SRC: Jones G., Willett P., Glen R. C., Leach A. R. and Taylor R., "Development and validation of a genetic algorithm for flexible docking", Journal of Molecular Biology 267(3), 727–748 | primary | 1997
SRC: Trott O. and Olson A. J., "AutoDock Vina: improving the speed and accuracy of docking", Journal of Computational Chemistry 31(2), 455–461 | primary | 2010
SRC: Leach A. R., Molecular Modelling: Principles and Applications, 2nd edition, Pearson | secondary | 2001
Q: What two jobs does a docking program perform? | It searches for ligand poses and scores them to rank the poses.
Q: What RMSD usually counts as a successful redocking? | A heavy-atom RMSD below about 2 Å from the experimental pose.
Q: Why does docking rank better than it predicts affinity? | Scoring functions are fast approximations that largely ignore entropy, water and protein flexibility.
Q: What is cross-docking? | Docking a ligand into a receptor structure that was solved with a different ligand bound.
Q: What does an enrichment test measure? | Whether known actives rank above decoys, often shown as an ROC curve.
M1#chemistry-u20-18-q1@1: What is a pose in molecular docking? | A ligand's position, orientation and conformation in the binding site | The measured binding constant of the ligand–receptor complex | The folded three-dimensional shape of the receptor protein | The list of rotatable bonds in the ligand being docked | A pose is one candidate arrangement of the ligand in the site.
M2#chemistry-u20-18-q2@2,3: A docking run gives the top pose a very favourable score, but the compound shows no activity in assays. What is the most likely explanation? | Scoring functions approximate affinity poorly, so a good score need not mean real binding | The search algorithm cannot generate the correct pose for any ligand at all | A favourable docking score always means strong binding in experiments | An RMSD below 2 Å guarantees that a compound is active in an assay | Scores correlate weakly with measured affinity, so a top-ranked pose can still be inactive.
SEQ1#chemistry-u20-18-q3@2: Put the steps of a docking study in order. | Prepare the receptor structure and define the binding site ; Generate ligand poses by searching conformations and orientations ; Score and rank the poses ; Validate by redocking a known ligand and checking the RMSD | Preparation and search precede scoring, and validation confirms the protocol.
M3#chemistry-u20-18-q4@2,3: Why is cross-docking a harder test than redocking? | The receptor was shaped by a different ligand, so the site may not fit the new one without flexibility | It uses a larger scoring function with more fitted terms, which makes it harder to optimise | It removes the need to search over ligand conformations, so poses are less accurate | It always gives a lower RMSD than redocking does, so the test is stricter | Cross-docking exposes the rigid-receptor assumption, because the pocket was induced by another ligand.
SA2#chemistry-u20-18-q5@1,2,3: Describe how molecular docking works as a method and how its reliability is tested. | Docking searches for the best pose of a ligand in a receptor site, varying position, orientation and the conformations set by rotatable bonds, using algorithms such as genetic algorithms or incremental construction, usually with a rigid receptor. Each pose is ranked by a scoring function, which may be force-field, empirical or knowledge-based, estimating binding quickly but approximately. Search is generally reliable, while scoring is the weak step, so docking ranks candidates better than it predicts affinity. A protocol is validated by redocking a crystal ligand and checking the heavy-atom RMSD is under about 2 Å, by cross-docking, and by enrichment of known actives over decoys. | Search and poses ; Algorithms ; Scoring functions ; Scoring limitations ; Redocking and RMSD validation

## Virtual screening
LV: Year 1 · Application
S: Virtual screening uses computation to sift large libraries of molecules for those most likely to be active, so that only the most promising are made and tested. This lesson covers ligand-based and structure-based screening and how a campaign is judged.
O: Distinguish ligand-based from structure-based virtual screening
O: Explain filtering, enrichment and the role of decoys
O: Judge the performance of a screen and its limitations
H: Two strategies
- **Ligand-based** screening starts from known actives and looks for similar molecules, by fingerprint similarity, a **pharmacophore** (the arrangement of features needed for activity) or a machine-learning model.
- **Structure-based** screening uses the target's three-dimensional structure and docks each candidate, ranking by score.
- The two are complementary: ligand-based needs known actives, structure-based needs a structure.
- Both aim to **enrich** the shortlist with actives relative to random picking.
H: Running a screen
- Start by **filtering**: remove molecules with undesirable properties or reactive groups and apply rules such as Lipinski's for drug-likeness.
- Score or rank the remaining library by the chosen method.
- Take the top-ranked fraction forward to experiment.
- A **hit rate** well above that of random screening shows the method added value.
P: Screening trades accuracy for throughput: methods are fast and approximate, so the goal is **enrichment**, concentrating actives near the top, not perfect prediction. Performance is measured against a benchmark of known actives seeded among **decoys**, molecules assumed inactive. Good decoys resemble the actives in simple properties such as molecular weight and logP but differ in structure, so the method cannot win by trivial differences; poorly chosen decoys flatter a method. An **ROC curve** plots true against false positives, and early enrichment metrics reward putting actives right at the very top, which is what matters when only a small fraction can be tested.
H: Reading the results
- **Enrichment factor** at the top x%: how many more actives appear there than expected by chance.
- **ROC AUC**: overall ranking quality, 0.5 for random and 1.0 for perfect.
- Early-recognition metrics weight the very top of the list.
- A screen only suggests what to test; experiment confirms activity.
E: EF_{x%} = (actives in top x% / molecules in top x%) ÷ (total actives / total molecules) :: enrichment factor at the top x% of the ranked library
X: Calculating an enrichment factor.
> A library of 10,000 molecules contains 100 known actives, so 1% are active.
> The top 1% of the ranked list is 100 molecules, and 20 of them are actives.
> Fraction active in the top 1% = 20 ÷ 100 = 0.20.
> Enrichment factor = 0.20 ÷ 0.01 = 20, so actives are twenty times more concentrated at the top than by chance.
K: Virtual screening ranks large libraries, by similarity or pharmacophore (ligand-based) or by docking (structure-based), to enrich a testable shortlist with actives; it is judged by enrichment against known actives and decoys, and its hits must be confirmed by experiment.
!: Expecting virtual screening to identify active compounds with certainty. It enriches a shortlist; only experiment confirms activity.
!: Judging a method with decoys that differ obviously from the actives. Easy decoys inflate the apparent performance.
EV: established | Virtual screening is validated by enrichment of known actives seeded among property-matched decoys (Huang, Shoichet and Irwin, 2006).
T: Virtual screening | Computational ranking of a library to prioritise molecules for testing
T: Pharmacophore | The spatial arrangement of features a molecule needs to be active
T: Enrichment factor | How much more concentrated actives are in the top fraction than by chance
T: Decoy | A presumed-inactive molecule used to benchmark a screen
SUM: Ligand-based screening uses known actives; structure-based screening uses the target structure and docking.
SUM: Filtering removes unsuitable molecules before ranking the rest.
SUM: Enrichment of actives over decoys, not certainty, is the aim and the measure.
SUM: Only experiment confirms that prioritised hits are really active.
SRC: Huang N., Shoichet B. K. and Irwin J. J., "Benchmarking sets for molecular docking", Journal of Medicinal Chemistry 49(23), 6789–6801 | primary | 2006
SRC: Lipinski C. A., Lombardo F., Dominy B. W. and Feeney P. J., "Experimental and computational approaches to estimate solubility and permeability in drug discovery", Advanced Drug Delivery Reviews 23(1-3), 3–25 | primary | 1997
SRC: Walters W. P., Stahl M. T. and Murcko M. A., "Virtual screening - an overview", Drug Discovery Today 3(4), 160–178 | primary | 1998
Q: What does ligand-based virtual screening need that structure-based does not? | A set of known active molecules to search from.
Q: Why are decoys used in benchmarking a screen? | To test whether the method ranks known actives above presumed-inactive molecules.
Q: What does an ROC AUC of 0.5 mean? | The ranking is no better than random.
Q: Why do decoys need to resemble the actives in simple properties? | So a method cannot enrich just by exploiting trivial differences like molecular weight.
Q: What is the aim of virtual screening? | To enrich a testable shortlist with likely actives, not to predict activity with certainty.
M1#chemistry-u20-19-q1@1: Which approach needs a three-dimensional structure of the target? | Structure-based virtual screening | Ligand-based similarity screening | Pharmacophore matching from known actives | Fingerprint clustering of a library | Structure-based screening docks candidates into the target's structure.
M2#chemistry-u20-19-q2@2: Why are decoys chosen to match the actives in molecular weight and logP? | So the method cannot enrich actives using trivial property differences | So the decoys are guaranteed to be active in assays | So the library can be made much smaller before screening | So Lipinski's rules no longer need to be applied | Property-matched decoys force the method to use genuine structural information.
NUM1#chemistry-u20-19-q3@2: A 50,000-molecule library has 200 actives. The top 2% of the ranked list (1,000 molecules) contains 80 actives. What is the enrichment factor? | 20 | 0.1 |  | Fraction active in the top = 80 ÷ 1000 = 0.08; overall fraction = 200 ÷ 50000 = 0.004; EF = 0.08 ÷ 0.004 = 20.
M3#chemistry-u20-19-q4@2,3: A docking screen reports an excellent ROC AUC, but almost no actives appear in the top 1%. Why might the screen still be a poor choice when only 1% of molecules can be tested? | AUC rewards ranking across the whole list, not early recognition at the very top | A high AUC always guarantees many actives will appear in the top 1% | A ROC AUC below 0.5 means the ranking of the actives is perfect | Enrichment factors cannot be calculated when the AUC is high | AUC can be high while late-ranked actives carry it; early-recognition metrics matter when only the top fraction is tested.
SA2#chemistry-u20-19-q5@1,2,3: Explain how virtual screening is carried out and judged. | Virtual screening ranks a large library so that only the most promising molecules are tested. Ligand-based methods search for similarity to known actives, by fingerprints, a pharmacophore or a model, while structure-based methods dock candidates into the target structure. Libraries are first filtered for drug-likeness and unwanted groups, then ranked, and the top fraction is taken forward. Because methods are fast and approximate, the aim is enrichment, not certainty, measured against known actives seeded among property-matched decoys using enrichment factors, ROC AUC and early-recognition metrics. Hits must then be confirmed experimentally. | Ligand- and structure-based ; Filtering ; Enrichment not certainty ; Decoys and metrics ; Experimental confirmation

## Cheminformatics
LV: Year 1 · Foundation
S: Cheminformatics is the discipline of storing, searching and analysing chemical information with computers. It supplies the representations, algorithms and databases that let chemists handle millions of molecules and their data.
O: Describe what cheminformatics covers and why it is needed
O: Explain substructure and similarity searching
O: Describe standardisation and common toolkits
H: Handling chemical information
- Molecules are stored as **connection tables** (such as MOL and SDF files) or line notations such as SMILES.
- A molecule is naturally a **graph**: atoms are nodes and bonds are edges, which lets graph algorithms work on structures.
- Cheminformatics links structures to data: properties, activities, spectra and provenance.
- The scale, millions of compounds, is what makes computational methods essential.
H: Searching chemical space
- **Exact search** needs a canonical form, so the same molecule always gives the same key; InChIKeys are widely used.
- **Substructure search** finds every molecule containing a query fragment, by subgraph isomorphism, sped up by precomputed **screening fingerprints**.
- **Similarity search** ranks molecules by how alike their fingerprints are, usually with the **Tanimoto coefficient**.
- **Clustering** groups similar molecules to pick diverse representatives.
E: T(A,B) = c / (a + b − c) :: Tanimoto coefficient: c bits set in both fingerprints, a and b bits set in each
H: Standardisation and tools
- Real datasets need **standardisation**: consistent handling of salts, tautomers, charges and stereochemistry, or the same compound appears many ways.
- Open toolkits such as **RDKit** and the **Open Babel** converter implement representations, fingerprints and searching.
- Community standards include SMILES, InChI and the SDF file format.
- Good provenance, recording where each structure and value came from, underpins everything downstream.
P: The **similar property principle**, that structurally similar molecules tend to have similar properties, justifies similarity searching but is only a tendency: an **activity cliff** is a pair of very similar molecules with very different activity, and such pairs are exactly the hard, interesting cases. Cheminformatics therefore supports discovery but does not replace measurement.
X: A Tanimoto similarity calculation.
> Two molecules have fingerprints with 30 and 26 bits set respectively.
> They share 20 bits in common.
> Tanimoto = 20 ÷ (30 + 26 − 20) = 20 ÷ 36.
> T = 0.56, a moderate similarity; values above about 0.85 with these fingerprints are usually considered highly similar.
K: Cheminformatics stores molecules as graphs and connection tables and links them to data; it enables exact, substructure and similarity searching across millions of compounds, relies on standardisation and canonical forms, and rests on the tendency, not the rule, that similar molecules have similar properties.
!: Treating high fingerprint similarity as a guarantee of similar activity. Activity cliffs break the similar property principle.
!: Searching a dataset that has not been standardised. The same compound stored several ways makes counts and matches wrong.
EV: established | Similarity searching rests on the similar property principle, which activity cliffs can violate (Johnson and Maggiora, 1990).
T: Cheminformatics | The use of computers to store, search and analyse chemical information
T: Substructure search | Finding all molecules that contain a given fragment, by subgraph matching
T: Tanimoto coefficient | A common measure of fingerprint similarity between two molecules
T: Activity cliff | A pair of very similar molecules with very different activity
SUM: Molecules are handled as graphs and connection tables linked to their data.
SUM: Exact, substructure and similarity searches explore large chemical collections.
SUM: Standardisation and canonical forms keep the same compound consistent.
SUM: Similarity implies similar properties only as a tendency, broken by activity cliffs.
SRC: Johnson M. A. and Maggiora G. M. (editors), Concepts and Applications of Molecular Similarity, Wiley | secondary | 1990
SRC: Landrum G., RDKit: Open-source cheminformatics | guidance | 2026 | https://www.rdkit.org/
SRC: Leach A. R. and Gillet V. J., An Introduction to Chemoinformatics, revised edition, Springer | secondary | 2007
Q: Why is a molecule naturally represented as a graph? | Atoms are nodes and bonds are edges, so graph algorithms apply to structures.
Q: What does a substructure search find? | Every molecule in a collection that contains a given fragment.
Q: What is an activity cliff? | A pair of very similar molecules with very different activity.
Q: Why must a dataset be standardised before searching? | Otherwise the same compound stored in different forms is counted and matched inconsistently.
Q: Name an open cheminformatics toolkit. | RDKit (or Open Babel).
M1#chemistry-u20-20-q1@1: In the graph representation of a molecule, what are the edges? | The bonds between atoms | The atoms themselves | The partial charges on atoms | The molecular fingerprints | Atoms are nodes and bonds are the edges joining them.
M2#chemistry-u20-20-q2@2: Why are screening fingerprints used before a full substructure search? | They quickly rule out molecules that cannot contain the fragment, so few need the slow subgraph test | They replace the subgraph isomorphism test entirely and give an exact answer every time | They convert every molecule in the database into a single canonical SMILES string | They measure the Tanimoto similarity of each molecule instead of searching for the substructure | Fingerprints act as a fast pre-filter so the expensive subgraph isomorphism runs on few candidates.
NUM1#chemistry-u20-20-q3@2: Two fingerprints have 40 and 30 bits set and share 24 bits. What is their Tanimoto coefficient, to two decimal places? | 0.52 | 0.01 |  | T = 24 ÷ (40 + 30 − 24) = 24 ÷ 46 = 0.52.
M3#chemistry-u20-20-q4@2,3: Two molecules have a Tanimoto similarity of 0.92 but one is potent and the other inactive. What does this illustrate? | An activity cliff, a case where the similar property principle breaks down | That the fingerprints must have been computed incorrectly | That similarity above 0.9 always predicts equal activity | That substructure search would have ranked them apart | Activity cliffs are highly similar pairs with very different activity, the exception to the similar property principle.
SA2#chemistry-u20-20-q5@1,2,3: Explain what cheminformatics is and how it searches chemical collections. | Cheminformatics stores molecules as connection tables and graphs, with atoms as nodes and bonds as edges, and links them to properties, activities and provenance, at the scale of millions of compounds. Exact search uses canonical forms such as InChIKeys; substructure search finds molecules containing a query fragment by subgraph matching, pre-filtered with screening fingerprints; similarity search ranks molecules by fingerprint overlap using the Tanimoto coefficient, and clustering picks diverse sets. Datasets must be standardised for salts, tautomers, charges and stereochemistry, using toolkits such as RDKit. Similarity searching rests on the similar property principle, a tendency broken by activity cliffs. | Graphs and connection tables ; Exact and substructure search ; Similarity and Tanimoto ; Standardisation and tools ; Similar property principle and cliffs

## Quantitative structure-property relationships
LV: Year 1 · Chemical reasoning
S: Quantitative structure-property relationships (QSPR) and their activity counterpart (QSAR) are models that relate numerical descriptors of molecular structure to a measured property or activity. This lesson covers how such models are built, validated and kept honest about where they apply.
O: Explain the QSAR/QSPR principle and the role of descriptors
O: Build and validate a model, avoiding overfitting
O: Define the applicability domain and interpret a model's limits
H: The central idea
- A property is assumed to be a **function of structure**, captured through numerical **descriptors**.
- Descriptors range from simple counts and logP to topological indices and quantum properties.
- A model, from linear regression to machine learning, maps descriptors to the property.
- The classic example is Hansch analysis, relating biological activity to hydrophobicity, electronic and steric terms.
H: Building a model
- Split the data into a **training set** to fit the model and a **test set** kept back to check it.
- Fit the model, choosing only as many descriptors as the data support.
- Report performance on the untouched test set, not on the training data.
- Use **cross-validation**, such as leave-one-out or k-fold, to estimate how well the model generalises.
H: Overfitting and validation
- A model with too many descriptors for too few compounds fits noise: it looks excellent on training data and fails on new data.
- A useful check is the ratio of compounds to descriptors; too few compounds per descriptor is a warning sign.
- **Y-randomisation** (scrambling the property values and refitting) should destroy the model; if a scrambled model still looks good, the original was chance correlation.
- Report an **external** test statistic, not only the fit.
P: Every model has an **applicability domain**: the region of chemical space, defined by the training descriptors, where predictions can be trusted. A prediction for a molecule far outside that domain is **extrapolation** and may be meaningless, however confident the number looks. The OECD principles for regulatory QSAR require a defined endpoint, an unambiguous algorithm, a defined applicability domain, appropriate validation and, where possible, a mechanistic interpretation.
X: Spotting overfitting.
> A model uses 15 descriptors fitted to 20 compounds.
> The training correlation is excellent, with R² = 0.97.
> Leave-one-out cross-validation gives a much lower q² of 0.35.
> The large gap between R² and q², with so few compounds per descriptor, shows the model has fitted noise and will not generalise.
K: QSAR and QSPR relate molecular descriptors to a measured property through a fitted model; honest use needs a held-out test set, cross-validation and y-randomisation to guard against overfitting and chance correlation, and a defined applicability domain beyond which predictions are extrapolation.
!: Judging a model by how well it fits the training data. Only performance on data not used in fitting shows whether it generalises.
!: Applying a model outside its applicability domain. A confident-looking prediction for an unlike molecule is extrapolation.
EV: established | Validated QSAR models require a defined applicability domain and external testing (OECD, 2007).
T: Descriptor | A number computed from structure that encodes a molecular feature
T: Overfitting | Fitting noise by using more parameters than the data support, so new predictions fail
T: Cross-validation | Repeatedly holding out part of the data to estimate how well a model generalises
T: Applicability domain | The region of chemical space where a model's predictions can be trusted
SUM: QSAR/QSPR models map numerical descriptors of structure to a measured property or activity.
SUM: A held-out test set and cross-validation show whether a model generalises.
SUM: Y-randomisation guards against chance correlation, and too few compounds per descriptor warns of overfitting.
SUM: Predictions are trustworthy only inside the model's applicability domain.
SRC: Hansch C. and Fujita T., "ρ-σ-π Analysis. A method for the correlation of biological activity and chemical structure", Journal of the American Chemical Society 86(8), 1616–1626 | primary | 1964
SRC: Tropsha A., "Best practices for QSAR model development, validation, and exploitation", Molecular Informatics 29(6-7), 476–488 | primary | 2010
SRC: OECD, Guidance Document on the Validation of (Q)SAR Models | guidance | 2007 | https://www.oecd.org/
Q: What does a QSAR/QSPR model relate? | Numerical descriptors of molecular structure to a measured property or activity.
Q: Why keep a test set out of model fitting? | So performance is judged on data the model has not seen, showing whether it generalises.
Q: What does y-randomisation check? | That the model is not a chance correlation: scrambling the property values should ruin it.
Q: What is a model's applicability domain? | The region of chemical space, set by the training data, where its predictions can be trusted.
Q: What is overfitting? | Using more descriptors than the data support, so the model fits noise and fails on new molecules.
M1#chemistry-u20-21-q1@1: What does a QSAR model use to represent a molecule's structure? | Numerical descriptors computed from the structure | The raw crystal coordinates of every atom | The experimental activity it is trying to predict | A photograph of the molecular model | Descriptors turn structure into numbers the model can map to the property.
M2#chemistry-u20-21-q2@2,3: A model fits its training set with R² = 0.95 but predicts the held-out test set poorly. What is the most likely problem? | Overfitting: it has modelled noise and does not generalise | The test set was accidentally included in the fitting | The descriptors were too few for the number of compounds | The applicability domain was defined too narrowly | A large gap between training fit and test performance is the signature of overfitting.
MATCH1#chemistry-u20-21-q3@2: Match each validation step to what it guards against. | Held-out test set = Over-optimistic fit statistics ; Cross-validation = Poor generalisation ; Y-randomisation = Chance correlation ; Applicability domain = Unreliable extrapolation | Each check addresses a different failure of a QSAR model.
M3#chemistry-u20-21-q4@2,3: Why can a QSAR model give a meaningless prediction for a molecule unlike any in its training set? | The molecule lies outside the applicability domain, so the prediction is extrapolation | Cross-validation removes the model's ability to predict any new molecules | A defined endpoint prevents any predictions outside the training set | The Tanimoto coefficient of the new molecule must be exactly zero | Models are only reliable within the chemical space they were trained on; beyond it they extrapolate.
SA2#chemistry-u20-21-q5@1,2,3: Explain how a QSAR or QSPR model is built, validated and bounded. | A QSAR or QSPR model assumes a property is a function of structure, captured by numerical descriptors such as logP, counts, topological indices or quantum terms, and maps them to the property with a method from linear regression to machine learning, as in Hansch analysis. The data are split into a training set to fit and a test set kept back, with cross-validation estimating generalisation and y-randomisation guarding against chance correlation; too many descriptors for too few compounds causes overfitting, seen as a large gap between training fit and test performance. Every model has an applicability domain, and predictions for molecules outside it are untrustworthy extrapolation. | Structure-property principle ; Descriptors ; Training and test split ; Overfitting and validation ; Applicability domain

## Chemical machine learning
LV: Year 1 · Chemical reasoning
S: Chemical machine learning uses data-driven models to predict properties, reactions and structures from molecular data, often faster than simulation and sometimes where no good theory exists. This lesson covers how molecules are turned into model inputs, the main model families and the pitfalls specific to chemistry.
O: Explain how molecules are represented as model inputs
O: Describe the main model families used in chemistry
O: Identify data splitting and leakage pitfalls specific to chemistry
H: Turning molecules into inputs
- Classical models take fixed **feature vectors**: descriptors or fingerprints computed from structure.
- **Graph neural networks** learn directly from the molecular graph, passing messages between bonded atoms to build their own features.
- For spatial properties, **three-dimensional** representations encode atom positions and must respect physical symmetries.
- Representation choice depends on the data available and the property predicted.
H: Model families
- **Linear and kernel models**, such as ridge regression and support vector machines, are strong on small datasets.
- **Random forests** and **gradient boosting** handle tabular descriptor data robustly and resist overfitting.
- **Neural networks**, including graph and three-dimensional models, excel when data are plentiful.
- **Generative models** propose new molecules with desired properties for design.
H: Training and judging a model
- Split data into **training**, **validation** (to tune settings) and **test** (used once).
- Report an error metric: for regression, root mean square error or R²; for classification, ROC AUC or precision and recall.
- Compare against a simple **baseline**; a model is only useful if it beats one.
- Report **uncertainty** where it matters, so predictions far from the training data are flagged.
P: The hardest pitfall in chemical machine learning is **data leakage** through molecular similarity. A random train-test split can put near-duplicate molecules, or members of the same series, on both sides, so the model memorises rather than generalises and the test score is too optimistic. A **scaffold split**, which keeps whole chemical series together, gives a far more honest estimate of performance on genuinely new chemistry. Models also inherit the **biases and errors** of their training data and, like QSAR, have an applicability domain: a confident prediction for an unlike molecule may be worthless.
X: Why a random split can mislead.
> A dataset has many close analogues from the same lead series.
> A random split scatters members of each series across train and test.
> The model sees near-identical molecules in training, so the test R² looks excellent.
> A scaffold split groups each series on one side only; the test R² drops sharply, revealing the true ability to predict new scaffolds.
K: Chemical machine learning represents molecules as feature vectors or graphs and uses models from linear regression to graph neural networks; honest evaluation needs a careful split, a baseline and attention to data leakage through molecular similarity, with a scaffold split giving a realistic estimate for new chemistry.
!: Trusting a model validated only on a random split. Similar molecules on both sides leak information and flatter the score.
!: Treating a prediction for a very different molecule as reliable. Models have an applicability domain like any data-driven method.
EV: established | Scaffold splitting gives a more realistic estimate of generalisation than random splitting for molecular property prediction (Wu et al., 2018).
T: Feature vector | A fixed list of numbers describing a molecule, used as a model input
T: Graph neural network | A model that learns from the molecular graph by passing messages between atoms
T: Data leakage | Information from the test set reaching the model, giving an over-optimistic score
T: Scaffold split | A train-test split that keeps molecules sharing a core scaffold on one side
SUM: Molecules enter models as feature vectors or as graphs learned directly by graph neural networks.
SUM: Model families range from linear and tree methods for small data to neural networks for large data.
SUM: Data leakage through molecular similarity is the key chemistry-specific pitfall.
SUM: A scaffold split and a sensible baseline give an honest measure of performance.
SRC: Wu Z. et al., "MoleculeNet: a benchmark for molecular machine learning", Chemical Science 9(2), 513–530 | primary | 2018
SRC: Gilmer J. et al., "Neural message passing for quantum chemistry", Proceedings of the 34th International Conference on Machine Learning, 1263–1272 | primary | 2017
SRC: Butler K. T. et al., "Machine learning for molecular and materials science", Nature 559, 547–555 | primary | 2018
Q: What does a graph neural network learn directly from? | The molecular graph, passing messages between bonded atoms.
Q: Why split off a separate validation set as well as a test set? | To tune model settings without touching the test set, which is used only once.
Q: What is data leakage in chemical machine learning? | Test information reaching the model, often through similar molecules on both sides of a split.
Q: Why does a scaffold split give a more honest score? | It keeps related molecules together, so the test set is genuinely new chemistry.
Q: Why compare a model with a baseline? | A model is only useful if it beats a simple reference such as predicting the mean.
M1#chemistry-u20-22-q1@1: How does a graph neural network represent a molecule? | As a graph of atoms and bonds it learns features from | As a single fixed fingerprint it never changes | As a list of experimental property values | As a two-dimensional image of the structure | Graph neural networks pass messages along bonds to build their own features from the graph.
M2#chemistry-u20-22-q2@2,3: A property model scores R² = 0.9 on a random split but R² = 0.4 on a scaffold split. What does this most likely mean? | The random split leaked similar molecules, so 0.4 is the honest estimate | The scaffold split is faulty, so 0.9 is the correct estimate | The model has no applicability domain, so both values are valid | Random splits always underestimate how well a model performs | Random splitting put near-duplicates on both sides; the scaffold split reveals true performance on new scaffolds.
MATCH1#chemistry-u20-22-q3@2: Match each dataset size or need to a suitable model family. | Small tabular dataset = Ridge or kernel model ; Robust tabular predictions = Gradient boosting ; Large dataset with graphs = Graph neural network ; Proposing new molecules = Generative model | Model choice follows the data and the task.
M3#chemistry-u20-22-q4@2,3: Why can a chemical machine-learning model give an unreliable prediction even with a high test score? | The molecule may lie outside the training data's applicability domain | A high test score proves reliability for every molecule | Feature vectors cannot be computed outside the training set | Graph neural networks have no applicability domain | Like any data-driven method, the model is only trustworthy for molecules resembling its training data.
SA2#chemistry-u20-22-q5@1,2,3: Explain how chemical machine learning represents molecules, which models are used and how leakage is avoided. | Molecules enter models as fixed feature vectors, descriptors or fingerprints, or as graphs that graph neural networks learn from by passing messages between bonded atoms, with three-dimensional representations for spatial properties. Linear and kernel models suit small datasets, random forests and gradient boosting handle tabular data robustly, neural networks need plentiful data, and generative models design new molecules. Data are split into training, validation and test sets, reporting a metric against a baseline. The key chemistry-specific pitfall is data leakage through molecular similarity: a random split flatters the score, while a scaffold split keeps related molecules together and gives an honest estimate, and predictions outside the applicability domain remain untrustworthy. | Representations ; Model families ; Train, validation, test ; Data leakage ; Scaffold split and domain

## Chemical datasets
LV: Year 1 · Foundation
S: Chemical datasets are the organised collections of structures, measurements and metadata that modelling and analysis depend on. This lesson looks at where they come from, how their quality varies and the FAIR principles that make them reusable.
O: Describe the main sources and types of chemical data
O: Explain how data quality and bias affect what a dataset can support
O: Apply the FAIR principles to chemical data
H: Sources and types
- **Experimental** databases: PubChem and ChEMBL for bioactivity, the PDB for structures, the CSD for small-molecule crystals.
- **Computed** datasets: large collections of calculated energies and properties, such as QM9.
- **Literature and patents**, often extracted by text mining, add breadth but variable quality.
- Data come as structures with associated **measurements**, **conditions** and **metadata**.
H: Quality and bias
- The same compound may appear many times with different reported values, so **units**, **conditions** and **duplicates** must be reconciled.
- **Measurement error** and differing assays set a floor on how well any model can predict.
- Datasets are **biased** by what was studied: active compounds, drug-like space and well-behaved reactions are over-represented.
- **Negative results**, compounds that did not work, are rarely published, which skews models towards optimism.
H: FAIR data
- **Findable**: a persistent identifier and rich metadata.
- **Accessible**: retrievable by a standard protocol, with clear licensing.
- **Interoperable**: standard formats and vocabularies, such as InChI and standard units.
- **Reusable**: enough provenance and licence information to use the data again with confidence.
P: A dataset defines what questions can be answered: a model can only be as good as the data allow, and no algorithm repairs a biased or error-ridden collection. Knowing the **provenance** of each value, the assay, the conditions and the source, is as important as the number itself. The FAIR principles, published in 2016, are now expected by many journals and funders and make data useful to others and to future automated analysis.
X: How bias limits a model.
> A solubility model is trained only on drug-like molecules from one company's archive.
> It predicts well for similar molecules in testing.
> Asked about a highly polar agrochemical, far from the training space, it predicts poorly.
> The limitation is the dataset's coverage, not the algorithm: the model was never shown that chemistry.
K: Chemical datasets combine structures, measurements and metadata from experiment, computation and literature; their quality, duplication and bias set a ceiling on any analysis, and the FAIR principles make data findable, accessible, interoperable and reusable.
!: Assuming a large dataset is a good dataset. Size does not cure bias, duplication or measurement error.
!: Using values without their provenance. Conditions and assay details change what a measurement means.
EV: established | The FAIR principles define findable, accessible, interoperable and reusable scientific data (Wilkinson et al., 2016).
T: Metadata | Data about the data: conditions, source, units and provenance
T: Provenance | The record of where a value came from and how it was produced
T: Bias | Systematic over- or under-representation of part of chemical space in a dataset
T: FAIR principles | Findable, Accessible, Interoperable, Reusable data principles
SUM: Chemical data come from experiment, computation and literature, each with different reliability.
SUM: Quality, duplication and bias set a ceiling on what any model can achieve.
SUM: Negative results are under-reported, skewing datasets towards success.
SUM: FAIR data are findable, accessible, interoperable and reusable, with provenance recorded.
SRC: Wilkinson M. D. et al., "The FAIR Guiding Principles for scientific data management and stewardship", Scientific Data 3, 160018 | primary | 2016
SRC: Gaulton A. et al., "The ChEMBL database in 2017", Nucleic Acids Research 45(D1), D945–D954 | primary | 2017
SRC: Kim S. et al., "PubChem 2023 update", Nucleic Acids Research 51(D1), D1373–D1380 | primary | 2023
Q: Name an experimental bioactivity database. | ChEMBL (or PubChem).
Q: Why are published chemical datasets biased towards success? | Negative results and inactive compounds are rarely published.
Q: What does the I in FAIR stand for? | Interoperable: standard formats and vocabularies.
Q: Why does provenance matter as much as a value? | The assay and conditions change what the measurement actually means.
Q: Does a large dataset guarantee a good one? | No; size does not remove bias, duplication or measurement error.
M1#chemistry-u20-23-q1@1: Which database is a source of small-molecule crystal structures? | The Cambridge Structural Database (CSD) | The ChEMBL bioactivity database | The QM9 computed-property set | A patent text-mining corpus | The CSD holds experimentally determined small-molecule crystal structures.
M2#chemistry-u20-23-q2@2: Why does under-reporting of negative results bias a dataset? | Models see mostly successes and become over-optimistic about new cases | It makes the dataset too small to train any useful model at all | It improves the applicability domain covered by the data | It removes all of the duplicate entries from the dataset automatically | Missing inactive and failed compounds skews the data towards what worked.
MATCH1#chemistry-u20-23-q3@3: Match each FAIR letter to its meaning. | Findable = Persistent identifier and metadata ; Accessible = Retrievable by a standard protocol ; Interoperable = Standard formats and vocabularies ; Reusable = Clear provenance and licence | FAIR data are findable, accessible, interoperable and reusable.
M3#chemistry-u20-23-q4@2,3: A very large solubility dataset still yields a model that fails on polar agrochemicals. What is the most likely cause? | The dataset's chemical space is biased and barely covers that chemistry | The dataset is too small to train any useful solubility model | FAIR principles were applied to the data, which reduces accuracy | Measurement error in the data is irrelevant to model performance | Size does not cure coverage bias; the model was never shown molecules like the agrochemicals.
SA2#chemistry-u20-23-q5@1,2,3: Describe the sources, limitations and governing principles of chemical datasets. | Chemical datasets gather structures, measurements and metadata from experimental databases such as PubChem, ChEMBL, the PDB and the CSD, from computed collections such as QM9, and from literature and patents of variable quality. The same compound may appear many times with different values, so units, conditions and duplicates must be reconciled, and measurement error sets a floor on prediction. Datasets are biased towards studied, drug-like and successful chemistry, with negative results under-reported, so coverage limits what any model can do. The FAIR principles make data findable, accessible, interoperable and reusable, with provenance recorded for every value. | Sources and types ; Duplication and error ; Bias and negatives ; FAIR principles ; Provenance

## Chemical data curation
LV: Year 1 · Application
S: Chemical data curation is the systematic cleaning and standardising of chemical data so that structures and measurements are correct, consistent and ready for analysis. Poor curation is a leading cause of models that fail, so it is a skill in its own right.
O: Identify common errors in raw chemical data
O: Describe a reproducible curation workflow
O: Explain how curation decisions affect downstream analysis
H: What goes wrong
- **Structure errors**: wrong or missing stereochemistry, mis-drawn groups, aromaticity and valence mistakes.
- **Representation differences**: salts, mixtures, tautomers and charge states for what is really one compound.
- **Duplicate records**, sometimes with conflicting activity values.
- **Measurement issues**: mixed units, undefined conditions and values at the limit of an assay.
H: A curation workflow
- **Standardise structures**: strip salts and solvents, neutralise or canonicalise charges, choose a canonical tautomer, normalise functional groups.
- **Generate a canonical identifier**, such as an InChIKey, to find duplicates reliably.
- **Reconcile duplicates**: average concordant values, investigate or discard discordant ones.
- **Harmonise units and labels**, and flag or remove unreliable measurements.
- **Record every step** so the curation can be rerun and audited.
P: Curation forces judgement. Removing a seemingly odd value may delete a genuine activity cliff; averaging duplicates hides disagreement between assays. The guiding principle is to make decisions **explicit and reproducible**, applying the same rules to every record and recording what was changed and why, rather than editing data by hand. Automated, scripted curation with a fixed set of rules is both faster and auditable, and it can be rerun when the source data are updated.
H: Why it matters downstream
- A single wrong structure teaches a model a false relationship.
- Unreconciled duplicates can place the same compound in both training and test sets, leaking information.
- Mixed units turn a real relationship into noise.
- The famous warning is simple: garbage in, garbage out.
X: Curating two conflicting records.
> The same compound (same InChIKey after standardisation) appears twice.
> One record reports an IC50 of 10 nM, the other 12 nM from a different laboratory.
> The values agree within normal assay variation, so they are averaged to about 11 nM.
> A third record reports 10 µM, a thousandfold different; this is flagged for checking rather than silently averaged in.
K: Data curation standardises structures, assigns canonical identifiers, reconciles duplicates and harmonises units through an explicit, scripted and recorded workflow, because errors and inconsistencies in raw data propagate directly into failed models and false conclusions.
!: Cleaning data by hand without recording the steps. The result cannot be reproduced or audited and may introduce new errors.
!: Automatically averaging all duplicates. Wildly discordant values signal a problem to investigate, not to blend away.
EV: established | Systematic structure standardisation and curation materially affect the quality of QSAR datasets (Fourches, Muratov and Tropsha, 2010).
T: Curation | Cleaning and standardising data so it is correct, consistent and ready for analysis
T: Standardisation | Applying fixed rules to structures so one compound has one consistent form
T: Canonical identifier | A unique key, such as an InChIKey, used to detect duplicates
T: Reproducible workflow | A scripted, recorded process that can be rerun and audited
SUM: Raw chemical data carry structure errors, representation differences, duplicates and unit problems.
SUM: A workflow standardises structures, assigns canonical identifiers, reconciles duplicates and harmonises units.
SUM: Curation decisions are made explicit, scripted and recorded, not done by hand.
SUM: Uncurated errors propagate straight into models: garbage in, garbage out.
SRC: Fourches D., Muratov E. and Tropsha A., "Trust, but verify: on the importance of chemical structure curation in cheminformatics and QSAR modeling research", Journal of Chemical Information and Modeling 50(7), 1189–1204 | primary | 2010
SRC: Williams A. J. and Ekins S., "A quality alert and call for improved curation of public chemistry databases", Drug Discovery Today 16(17-18), 747–750 | primary | 2011
SRC: Leach A. R. and Gillet V. J., An Introduction to Chemoinformatics, revised edition, Springer | secondary | 2007
Q: Name two common structure errors in raw chemical data. | Wrong or missing stereochemistry and valence or aromaticity mistakes.
Q: Why generate a canonical identifier such as an InChIKey during curation? | To detect duplicate compounds reliably regardless of how they were drawn.
Q: Why should curation be scripted rather than done by hand? | So it is reproducible and auditable and the same rules apply to every record.
Q: What risk comes from averaging all duplicate values? | Wildly discordant values get blended in instead of being investigated.
Q: How can poor curation cause data leakage? | Unreconciled duplicates can put the same compound in both training and test sets.
M1#chemistry-u20-24-q1@1: Which of these is a structure error that curation addresses? | Missing or wrong stereochemistry on a molecule | A persistent identifier in the metadata | A correctly averaged duplicate measurement | A clearly recorded curation log | Wrong or missing stereochemistry is a classic raw-data structure error.
M2#chemistry-u20-24-q2@2: Why is a canonical identifier generated during curation? | To find duplicate compounds reliably however they were drawn | To increase the number of records in the dataset | To replace the need to standardise structures | To convert all activity values to one unit | A canonical key such as an InChIKey matches the same compound across differently drawn records.
SEQ1#chemistry-u20-24-q3@2: Put a curation workflow in a sensible order. | Standardise structures by removing salts and canonicalising charges and tautomers ; Generate a canonical identifier such as an InChIKey ; Reconcile duplicates and harmonise units ; Record every step so the process can be rerun | Structures are standardised before duplicates can be matched and reconciled, and the whole process is logged.
M3#chemistry-u20-24-q4@2,3: During curation, two records for one compound report 10 nM and 10 µM. What is the best action? | Flag the thousandfold discrepancy for investigation rather than silently averaging | Average the two values to about 5 µM and continue with the curation | Delete both records from the dataset without recording why | Keep both records as two separate compounds in the dataset | A thousandfold difference signals an error or different assay; it should be investigated, not blended away.
SA2#chemistry-u20-24-q5@1,2,3: Describe chemical data curation and why it matters. | Raw chemical data carry structure errors such as wrong stereochemistry and valence, representation differences from salts, tautomers and charges, duplicate records with conflicting values, and mixed units or undefined conditions. A curation workflow standardises structures by stripping salts and canonicalising charges and tautomers, generates a canonical identifier such as an InChIKey to find duplicates, reconciles concordant values while investigating discordant ones, harmonises units and records every step. Decisions are made explicit, scripted and auditable rather than done by hand. This matters because a single wrong structure or leaked duplicate corrupts a model: garbage in, garbage out. | Common errors ; Standardisation ; Canonical identifiers ; Reconciling duplicates ; Reproducible, recorded workflow

## Reproducible computational chemistry
LV: Year 1 · Chemical reasoning
S: A computational result is only science if someone else can reproduce it. This lesson sets out what makes a calculation or simulation reproducible, from recording methods and software to sharing code and data, and the practices that make it routine.
O: Distinguish reproducibility, replicability and the factors that threaten them
O: Describe what must be recorded to make a computation reproducible
O: Apply good practice in version control, environments and data sharing
H: What reproducibility means
- **Reproducibility**: the same inputs and code give the same result, on another machine or later.
- **Replicability**: an independent method or implementation reaches the same conclusion.
- Both are needed; passing one does not guarantee the other.
- Chemistry has a documented **reproducibility problem**, with many published protocols lacking the detail to repeat them.
H: Threats to reproducibility
- **Undocumented choices**: functional, basis set, convergence criteria, solvent model, random seed.
- **Software versions**: different program or library versions can change results.
- **Hardware and parallelism**: floating-point summation order can differ, giving tiny but real differences.
- **Lost inputs**: the exact input files and starting structures not being kept.
H: Good practice
- **Record the full method**: program and version, every keyword, basis set, convergence thresholds and starting geometry.
- **Version control** code and input files, for example with Git, so each result ties to a known state.
- **Capture the environment**: pin software versions, using containers or environment files so the same software can be rebuilt.
- **Share code and data** under an open licence in a repository with a persistent identifier (a DOI), following FAIR principles.
- Set and record **random seeds** for stochastic methods such as MD and Monte Carlo.
P: Reproducibility is not extra work bolted on at the end: it is built in by keeping inputs under version control, scripting the analysis rather than clicking through it, and recording the environment as the work is done. The payoff is practical as well as ethical: the person who most often needs to reproduce a result is the original author, months later. **Electronic notebooks** and automated **workflow** tools help by recording every step automatically. Sharing enough that others can rerun the work is increasingly required by journals and funders.
X: Making a DFT result reproducible.
> A paper reports an optimised geometry and energy from DFT.
> To reproduce it, another group needs the program and version, the exact functional and any dispersion correction, the basis set, the convergence thresholds and the starting coordinates.
> If any of these is missing, the energy may differ and the geometry may optimise to a different minimum.
> Depositing the input and output files with a DOI lets anyone rerun the exact calculation.
K: Reproducibility means the same inputs and code give the same result, and replicability that an independent approach agrees; achieving it requires recording the full method and software versions, version-controlling and sharing inputs, code and data, and fixing random seeds for stochastic simulations.
!: Reporting only the method name, such as DFT. Without the functional, basis set, software version and thresholds, the calculation cannot be reproduced.
!: Assuming identical results on different hardware. Floating-point summation order can differ, so small differences are expected and should be understood.
EV: established | A large share of published computational protocols lack the detail needed to reproduce them (Baker, Nature survey, 2016).
T: Reproducibility | Obtaining the same result from the same inputs and code
T: Replicability | Reaching the same conclusion by an independent method
T: Version control | Tracking changes to code and inputs so any result ties to a known state
T: Environment capture | Recording and pinning software versions so the computation can be rebuilt
SUM: Reproducibility is same inputs and code giving the same result; replicability is independent agreement.
SUM: Undocumented settings, software versions, hardware and lost inputs threaten reproducibility.
SUM: Record the full method, version-control inputs and code, and capture the software environment.
SUM: Share code and data under an open licence with a DOI, and fix random seeds for stochastic methods.
SRC: Baker M., "1,500 scientists lift the lid on reproducibility", Nature 533, 452–454 | primary | 2016
SRC: Wilkinson M. D. et al., "The FAIR Guiding Principles for scientific data management and stewardship", Scientific Data 3, 160018 | primary | 2016
SRC: Sandve G. K., Nekrutenko A., Taylor J. and Hovig E., "Ten simple rules for reproducible computational research", PLoS Computational Biology 9(10), e1003285 | primary | 2013
Q: What is the difference between reproducibility and replicability? | Reproducibility is the same inputs and code giving the same result; replicability is an independent method reaching the same conclusion.
Q: Why must software versions be recorded? | Different program or library versions can change the numerical result.
Q: Why fix a random seed in an MD or Monte Carlo run? | So the stochastic trajectory can be reproduced exactly.
Q: Why share input and output files with a DOI? | So others can rerun the exact calculation and cite a persistent record.
Q: Who most often needs to reproduce a result? | The original author, some months later.
M1#chemistry-u20-25-q1@1: What does reproducibility mean for a calculation? | The same inputs and code give the same result elsewhere or later | An independent method reaches the same conclusion later on | The result has been published in a high-impact journal | The calculation runs faster when moved to new hardware | Reproducibility is getting the same result from the same inputs and code.
M2#chemistry-u20-25-q2@2: Why can the same simulation give slightly different numbers on two computers? | Floating-point summation order can differ with hardware and parallelism | The laws of chemistry are slightly different on different machines | Random seeds are ignored by all simulation codes, whatever is set | Version control systems alter the input files automatically each run | Parallel reductions can sum in different orders, giving tiny but real floating-point differences.
MATCH1#chemistry-u20-25-q3@2: Match each practice to the problem it addresses. | Version control = Tying a result to a known code state ; Environment capture = Rebuilding the same software ; Recording the functional and basis = Undocumented method choices ; Fixing a random seed = Reproducing a stochastic run | Each practice closes one route to irreproducibility.
M3#chemistry-u20-25-q4@2,3: A paper states only that geometries were optimised with DFT. Why can this not be reproduced? | The functional, basis set, software version and convergence thresholds are all missing | DFT is a stochastic method that needs a random seed to be repeated exactly | Geometry optimisation never depends on the basis set or functional used | Reproducibility only requires that the method be named, so it is reproducible | Without the specific settings and software, another group cannot repeat the calculation or expect the same minimum.
SA2#chemistry-u20-25-q5@1,2,3: Explain what makes computational chemistry reproducible and the practices that achieve it. | Reproducibility means the same inputs and code give the same result elsewhere or later, while replicability means an independent method reaches the same conclusion; both are needed. Reproducibility is threatened by undocumented choices such as functional, basis set, thresholds and solvent model, by software versions, by hardware and parallel floating-point differences, and by lost input files. Good practice records the full method and software version, keeps code and inputs under version control, captures the environment with pinned versions or containers, shares code and data under an open licence with a DOI following FAIR principles, and fixes random seeds for stochastic methods such as MD and Monte Carlo. Scripted analysis and electronic notebooks build this in from the start. | Reproducibility versus replicability ; Threats ; Recording the method ; Version control and environment ; Sharing and seeds
`;
