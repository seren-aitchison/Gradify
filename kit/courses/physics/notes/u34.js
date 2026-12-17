// Unit 34: Biophysics. Format: kit/course/notes.js
export default `
## Physical principles of living systems
S: Living things obey the same physical laws as everything else, but they operate far from equilibrium, at scales where thermal noise matters, using energy flows to build and maintain order. Biophysics applies physics to understand how life works.
LV: Year 3 · Foundation
O: Explain how living systems operate far from equilibrium using energy flows
O: Compare molecular energies with thermal energy k_{B}T at the nanoscale
O: Describe biological scaling laws such as Kleiber's law
PRE: Non-equilibrium thermodynamics
H: Key principles
- **Energy flow**: organisms take in free energy (food, light) and export entropy (heat).
- **Thermal fluctuations**: at the nanoscale, k_{B}T ≈ 4 pN nm (4.1 × 10^{-21} J at 310 K) is comparable to molecular forces and motor steps.
- **Low Reynolds number**: microorganisms live in a world dominated by viscosity.
- **Information**: DNA stores ~2 bits per base pair; cells process signals.
- **Self-assembly**: membranes, proteins and viruses form spontaneously via weak interactions.
H: Scaling laws
P: Biological properties scale with size: metabolic rate ∝ M^{3/4} (Kleiber's law), heart rate ∝ M^{−1/4}, lifespan ∝ M^{1/4}. A mouse's heart beats ~600 times per minute, an elephant's ~30, but both get ~1–2 billion beats per lifetime. Surface-to-volume ratios limit cell size and set heat loss.
H: Schrödinger's question
- "What is Life?" (1944) asked how physics explains heredity and order; it inspired Crick and Watson. Life maintains low entropy by consuming free energy.
X: Energy of one ATP hydrolysis in units of k_{B}T at 310 K (ΔG ≈ 50 kJ mol^{-1})?
> Per molecule: 50 000/6.02 × 10^{23} = 8.3 × 10^{-20} J
> /4.3 × 10^{-21} ≈ 20 k_{B}T
!: Life doesn't violate the second law; it decreases entropy locally by increasing it more in the environment.
T: Self-assembly | Spontaneous formation of membranes, proteins and viruses via weak interactions.
T: Kleiber's law | Metabolic rate scales as M^{3/4}.
T: Thermal fluctuations | Random thermal energy; at the nanoscale k_{B}T ≈ 4 pN nm is comparable to molecular forces.
SUM: Living things obey the same physical laws as everything else but operate far from equilibrium, using energy flows to maintain order.
SUM: At the nanoscale, k_{B}T ≈ 4 pN nm is comparable to molecular forces and motor steps.
SUM: Life decreases entropy locally by increasing it more in the environment.
EV: established | Living things obey the same physical laws as everything else but operate far from equilibrium, using energy flows to build and maintain order
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
Q: What is k_{B}T at body temperature? | About 4.3 × 10^{-21} J, or ~4 pN nm.
Q: What is Kleiber's law? | Metabolic rate scales as body mass to the 3/4 power.
M1#physics-u34-01-q1: ATP hydrolysis releases about: | 20 k_{B}T | 1 k_{B}T | 1000 k_{B}T | 0.1 k_{B}T | ~50 kJ mol^{-1}.
M2#physics-u34-01-q2: Who wrote "What is Life?"? | Erwin Schrödinger | Francis Crick | Charles Darwin | Max Delbrück | 1944.

## Biomechanics
S: Biomechanics applies mechanics to living bodies: how bones carry loads, muscles produce force, joints move and animals walk, run, swim and fly. It informs sports science, medicine, prosthetics and robotics.
LV: Year 3 · Application
O: Calculate the muscle force needed to hold a load using moments about a joint
O: Explain walking as an inverted pendulum and running as a spring–mass system
O: Explain why larger animals need disproportionately thick bones
PRE: Physical principles of living systems
PRE: Torque and moment of force
H: The body as a machine
- Bones as levers; muscles as actuators; joints as pivots.
- Most limb levers are third-class: muscles attach near joints, sacrificing force for speed and range.
- Forces in joints can be several times body weight (hip ~3–5× during walking; knee ~7× running).
H: Locomotion
- Walking: inverted pendulum, exchanging kinetic and potential energy; preferred speed ~1.3 m s^{-1}.
- Running: spring–mass model; tendons store and return elastic energy (kangaroos, the human Achilles tendon).
- Froude number v^{2}/(gL) predicts walk–run transition at ~0.5 across species.
- Swimming and flying need fluid dynamics: thrust, lift, drag.
H: Scaling
P: Strength ∝ cross-sectional area (L^{2}), weight ∝ volume (L^{3}): larger animals need disproportionately thick bones (Galileo noticed this). That's why insects can carry many times their weight and why giants can't simply be scaled-up humans. A cat survives falls that kill larger animals partly because of lower terminal velocity relative to strength.
X: Biceps force to hold 100 N in the hand (load 35 cm from elbow, muscle 4 cm)?
> F × 4 = 100 × 35 ⇒ F = 875 N (plus forearm weight)
!: Muscles are weak in mechanical advantage but fast; the body trades force for speed and range of motion.
T: Third-class | Lever type of most limbs, with muscles attached near joints, trading force for speed and range.
T: Froude number | v^{2}/(gL), which predicts the walk–run transition at about 0.5 across species.
T: Inverted pendulum | The model of walking, which exchanges kinetic and potential energy.
SUM: Biomechanics applies mechanics to bones, muscles, joints and locomotion.
SUM: Muscles are weak in mechanical advantage but fast; joint forces can be several times body weight.
SUM: Strength scales with cross-sectional area and weight with volume, so larger animals need disproportionately thick bones.
EV: established | Biomechanics applies mechanics to living bodies: how bones carry loads, muscles produce force and joints move
SRC: OpenStax, College Physics 2e, section 9.6 "Forces and Torques in Muscles and Joints" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/9-6-forces-and-torques-in-muscles-and-joints
SRC: Hobbie R.K. and Roth B.J., Intermediate Physics for Medicine and Biology, 5th edition, Springer | secondary | 2015
Q: Why are most human limb levers third-class? | Muscles attach close to joints, giving speed and range at the cost of force.
Q: How do tendons save energy in running? | They store elastic energy on landing and return it at push-off.
M1#physics-u34-02-q1: Walking resembles: | An inverted pendulum | A bouncing spring | A rolling wheel | A swinging rope | Energy exchange.
M2#physics-u34-02-q2: Larger animals need relatively thicker bones because: | Weight grows as L^{3}, strength as L^{2} | Bones get lighter as animals grow larger | Gravity is stronger on larger animals | Muscles get weaker as animals grow larger | Scaling.

## Biological fluid dynamics
S: Fluids flow throughout living things: blood in vessels, air in lungs, water around swimming cells and fish. Biological fluid dynamics explains how organisms pump, breathe, swim and fly, from bacteria to whales.
LV: Year 3 · Application
O: Use Poiseuille's law to calculate how narrowing an artery reduces flow
O: Compare swimming at low and high Reynolds number
O: Describe how breathing relies on laminar airflow and diffusion
PRE: Biomechanics
PRE: Poiseuille flow
H: Blood flow
E: Q = πr^{4}ΔP/(8ηL) :: Poiseuille: flow ∝ r^{4}
- Blood is non-Newtonian (shear-thinning); ~45% red cells.
- Capillaries (~5–10 μm) are narrower than red blood cells, which squeeze through.
- Murray's law: optimal branching r_{parent}^{3} = Σr_{child}^{3}.
- Turbulence at constrictions creates murmurs heard with stethoscopes.
H: Breathing
- Laminar airflow in small airways; surfactant reduces alveolar surface tension.
- Gas exchange by diffusion across ~0.5 μm membranes over ~70 m^{2}.
H: Swimming and flying
- **Low Re** (bacteria, sperm): viscous; flagella rotate like corkscrews (Purcell's scallop theorem forbids reciprocal strokes).
- **High Re** (fish, birds): vortex shedding, lift-based propulsion; Strouhal number St ≈ 0.2–0.4 for efficient swimmers and flyers.
- Insects use unsteady aerodynamics (leading-edge vortices) to hover.
X: Narrowing an artery's radius by 25% reduces flow at the same pressure by how much?
> Q ∝ r^{4}: 0.75^{4} = 0.32
> Flow falls to about a third
D: phys-u34-poiseuille
!: Blood flow in large arteries is pulsatile and not exactly Poiseuille; the r^{4} rule is still a good guide for small vessels.
T: Murray's law | Optimal vessel branching: r_{parent}^{3} = Σr_{child}^{3}.
T: Scallop theorem | Purcell's result that reciprocal strokes cannot propel swimmers at low Reynolds number.
T: Strouhal number | About 0.2–0.4 for efficient swimmers and flyers.
SUM: Biological fluid dynamics explains how organisms pump, breathe, swim and fly.
SUM: Poiseuille flow scales as r^{4}, so narrowing an artery's radius by 25% cuts flow to about a third.
SUM: Bacteria swim in a viscous low-Re world, while fish and birds use vortex shedding and lift.
EV: established | Biological fluid dynamics explains how organisms pump, breathe, swim and fly
SRC: OpenStax, College Physics 2e, section 12.4 "Viscosity and Laminar Flow; Poiseuille’s Law" | secondary | 2022
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
Q: Why does arterial narrowing matter so much? | Flow depends on the fourth power of radius.
Q: How do bacteria swim at low Reynolds number? | By rotating helical flagella, a non-reciprocal motion.
M1#physics-u34-03-q1: Murray's law describes: | Optimal branching of blood vessels | How heart rate scales with body size | How swimming speed scales with length | Diffusion of oxygen through tissue | r^{3} conservation.
M2#physics-u34-03-q2: Efficient swimmers and flyers have Strouhal numbers of about: | 0.2–0.4 | 2–4 | 0.001–0.01 | 20–40 | Vortex shedding.

## Diffusion and transport
S: Diffusion, the random spreading of molecules, moves substances within cells and across short distances in the body. It's fast over micrometres but painfully slow over centimetres, which shapes the design of all living things.
LV: Year 3 · Application
O: Use Fick's laws and the Stokes–Einstein relation to describe diffusion
O: Calculate the time for a molecule to diffuse a given distance
O: Explain why organisms larger than about 1 mm need circulatory systems
PRE: Biological fluid dynamics
H: Diffusion laws
E: J = −D dc/dx :: Fick's first law
E: ∂c/∂t = D∇^{2}c :: Fick's second law
E: ⟨x^{2}⟩ = 2Dt (1D); 6Dt (3D)
E: D = k_{B}T/(6πηr) :: Stokes–Einstein
- Small molecule in water: D ~ 10^{-9} m^{2} s^{-1}; protein ~10^{-10}.
H: Timescales
- Across a 10 μm cell: ~0.1 s.
- Across a synapse (20 nm): microseconds.
- 1 cm: ~1 day; 1 m: ~years.
H: Consequences
P: Because diffusion time ∝ distance^{2}, organisms larger than ~1 mm need circulatory systems, lungs and gills to move material by bulk flow. Cells use motor proteins and cytoplasmic streaming for long distances (nerve axons up to 1 m long transport cargo actively). Berg and Purcell showed bacteria sense chemicals near the diffusion-limited optimum.
X: Time for oxygen (D = 2 × 10^{-9} m^{2} s^{-1}) to diffuse 1 mm?
> t ≈ x^{2}/(2D) = 10^{-6}/(4 × 10^{-9}) = 250 s
D: phys-u34-diffusion-time
!: Diffusion doesn't "push" molecules in a direction; net flux arises statistically from concentration differences.
T: Fick's first law | J = −D dc/dx: flux proportional to the concentration gradient.
T: Stokes–Einstein | D = k_{B}T/(6πηr).
T: Bulk flow | Movement of material by circulation, lungs and gills, needed above about 1 mm.
SUM: Diffusion is fast over micrometres but painfully slow over centimetres.
SUM: Because diffusion time ∝ distance^{2}, organisms larger than ~1 mm need circulatory systems, lungs and gills.
SUM: Net diffusive flux arises statistically from concentration differences.
EV: established | Diffusion is fast over micrometres but painfully slow over centimetres
SRC: OpenStax, College Physics 2e, section 12.7 "Molecular Transport Phenomena: Diffusion, Osmosis, and Related Processes" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/12-7-molecular-transport-phenomena-diffusion-osmosis-and-related-processes
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
Q: State Fick's first law. | Diffusive flux is proportional to the concentration gradient: J = −D dc/dx.
Q: Why do large organisms need circulatory systems? | Diffusion is far too slow over large distances (time ∝ distance squared).
M1#physics-u34-04-q1: Diffusion time scales with distance as: | Distance squared | Distance | Square root of distance | Distance cubed | ⟨x^{2}⟩ = 2Dt.
M2#physics-u34-04-q2: The Stokes–Einstein relation links D to: | Temperature, viscosity and particle size | The particle's mass and density only | The particle's electric charge only | The pressure and density of the fluid | k_{B}T/(6πηr).

## Osmosis and membrane transport
S: Cell membranes control what enters and leaves cells. Water moves by osmosis towards higher solute concentration, while ions and molecules cross by diffusion, through channels, or are pumped against gradients using energy.
LV: Year 3 · Application
O: Calculate osmotic pressure using the van 't Hoff equation
O: Distinguish passive diffusion, facilitated diffusion, active transport and secondary active transport
O: Explain the role of the sodium–potassium pump
PRE: Diffusion and transport
H: Osmosis
E: Π = cRT :: van 't Hoff osmotic pressure (c = total solute particle concentration)
- Blood plasma: ~300 mOsm, Π ≈ 7.7 atm.
- Cells in pure water swell and burst (lysis); in concentrated solutions they shrink (crenation).
- Plants use turgor pressure for rigidity; reverse osmosis purifies water.
H: Membrane transport
- **Passive diffusion**: small non-polar molecules (O_{2}, CO_{2}).
- **Facilitated diffusion**: channels and carriers (aquaporins, glucose transporters).
- **Active transport**: pumps use ATP (Na^{+}/K^{+}-ATPase: 3 Na^{+} out, 2 K^{+} in per ATP).
- **Secondary active transport**: uses ion gradients (Na^{+}–glucose symport).
H: The sodium–potassium pump
P: Consuming ~20–40% of a resting body's ATP (up to ~70% in neurons), the pump maintains ion gradients that set the membrane potential, drive nerve signals and power secondary transport. Skou discovered it (Nobel Chemistry 1997).
X: Osmotic pressure difference for 0.1 mol L^{-1} glucose at 310 K?
> Π = 100 mol m^{-3} × 8.31 × 310 ≈ 2.6 × 10^{5} Pa ≈ 2.5 atm
!: Osmosis moves water, not solute; water flows towards higher solute concentration.
T: Osmosis | Movement of water towards higher solute concentration.
T: Active transport | Pumping against gradients using ATP, as by the Na^{+}/K^{+}-ATPase.
T: Turgor pressure | Pressure that gives plants rigidity.
SUM: Cell membranes control what enters and leaves cells.
SUM: Water moves by osmosis towards higher solute concentration, with osmotic pressure Π = cRT.
SUM: The sodium–potassium pump maintains ion gradients that set the membrane potential and drive nerve signals.
EV: established | Water moves by osmosis towards higher solute concentration, while ions are pumped against gradients using energy
SRC: OpenStax, College Physics 2e, section 12.7 "Molecular Transport Phenomena: Diffusion, Osmosis, and Related Processes" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/12-7-molecular-transport-phenomena-diffusion-osmosis-and-related-processes
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
SRC: Hobbie R.K. and Roth B.J., Intermediate Physics for Medicine and Biology, 5th edition, Springer | secondary | 2015
Q: What is osmotic pressure? | The pressure needed to stop water flowing across a semipermeable membrane into a more concentrated solution.
Q: What does the sodium–potassium pump do? | Uses ATP to pump 3 Na^{+} out and 2 K^{+} into cells.
M1#physics-u34-05-q1: Red blood cells placed in pure water: | Swell and burst | Shrink | Stay the same | Freeze | Hypotonic.
M2#physics-u34-05-q2: Aquaporins transport: | Water | Glucose | Sodium | Proteins | Water channels.

## Thermodynamics of biological systems
S: Living systems obey the laws of thermodynamics, using free energy from food or light to drive the reactions that build and maintain them. Free-energy coupling, efficiency and heat production are central to understanding metabolism.
LV: Year 3 · Application
O: Explain how cells couple unfavourable reactions to ATP hydrolysis
O: Calculate daily food energy from metabolic power
O: Describe thermoregulation and why small animals need higher metabolic rates
PRE: Osmosis and membrane transport
PRE: Gibbs free energy
H: Free energy in biology
E: ΔG = ΔG° + RT ln Q
- Cells couple unfavourable reactions (ΔG > 0) to ATP hydrolysis (ΔG ≈ −50 kJ mol^{-1} in cells).
- Chemiosmosis (Mitchell, Nobel Chemistry 1978): proton gradients across membranes (~200 mV) drive ATP synthase.
H: Energy budgets
- Human basal metabolism ~80 W; ~100 W average; marathon ~1 kW.
- Muscle efficiency ~25%; the rest is heat.
- Photosynthesis: ~1–2% overall efficiency (theoretical maximum ~11%).
- Brain: 2% of body mass, ~20% of energy (~20 W).
H: Thermoregulation
- Mammals hold ~37 °C by balancing metabolic heat with radiation, convection, evaporation (sweating ~2.4 MJ per litre).
- Small animals lose heat faster (high surface-to-volume ratio) and need higher metabolic rates.
H: Non-equilibrium life
P: Cells are open systems maintained far from equilibrium by continuous energy flow. Their order (low entropy) is paid for by exporting heat and high-entropy waste. Stopping energy flow leads to equilibrium: death.
X: How much food energy does a 100 W human use per day?
> 100 × 86 400 = 8.6 MJ ≈ 2060 kcal
!: Metabolic "calories" are kilocalories: a food Calorie = 4.184 kJ.
T: Chemiosmosis | Proton gradients across membranes (about 200 mV) driving ATP synthase.
T: Basal metabolism | The resting energy use of the body, about 80 W in humans.
T: Thermoregulation | Holding body temperature by balancing metabolic heat with radiation, convection and evaporation.
SUM: Living systems use free energy from food or light to drive the reactions that build and maintain them.
SUM: Muscle efficiency is about 25% and the brain uses about 20% of the body's energy.
SUM: Cells are open systems kept far from equilibrium; stopping energy flow leads to equilibrium: death.
EV: established | Living systems obey the laws of thermodynamics, using free energy from food or light to drive the reactions that build and maintain them
SRC: OpenStax, College Physics 2e, section 7.8 "Work, Energy, and Power in Humans" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/7-8-work-energy-and-power-in-humans
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
Q: How do cells drive unfavourable reactions? | By coupling them to favourable ones, usually ATP hydrolysis.
Q: What is chemiosmosis? | Using a proton gradient across a membrane to drive ATP synthesis.
M1#physics-u34-06-q1: The human brain uses about what fraction of resting energy? | 20% | 2% | 50% | 80% | ~20 W.
M2#physics-u34-06-q2: Muscle efficiency is about: | 25% | 90% | 5% | 100% | Rest is heat.

## Molecular motors
S: Molecular motors are proteins that turn chemical energy into mechanical work, walking along tracks, spinning or contracting. They move cargo in cells, power muscles, divide chromosomes and make ATP.
LV: Year 3 · Application
O: Compare linear, rotary and nucleic acid motors
O: Calculate the work per step and efficiency of kinesin
O: Explain how Brownian ratchets rectify thermal noise without violating the second law
PRE: Thermodynamics of biological systems
H: Types
- **Linear motors**: myosin on actin (muscle); kinesin and dynein on microtubules (cargo transport).
- **Rotary motors**: ATP synthase (F_{0}F_{1}, rotates ~100 times per second); bacterial flagellar motor (driven by proton or sodium ion flow, rotating at up to ~300 Hz, about 18 000 rpm).
- **Nucleic acid motors**: RNA polymerase, helicases, viral DNA packaging motors.
H: How kinesin walks
- Two heads step hand-over-hand, 8 nm per step, one ATP per step.
- Stall force ~6 pN; speed ~800 nm s^{-1}.
- Work per step 6 pN × 8 nm = 48 pN nm ≈ 12 k_{B}T: about 50% efficient.
H: Brownian ratchets
P: At the nanoscale, thermal noise is huge. Motors don't fight it; they rectify it, using ATP binding and hydrolysis to bias random motion in one direction. This "ratchet" principle respects the second law because energy is consumed. Single-molecule optical tweezers measured individual motor steps (Block, 1993).
X: ATP synthase makes 3 ATP per turn at ~100 turns per second. ATP per second?
> 300 ATP per second per enzyme
!: The bacterial flagellar motor's speed varies by species; it's driven by ion flow, not ATP.
T: Kinesin | A linear motor that steps hand-over-hand along microtubules, 8 nm per step, one ATP per step.
T: Stall force | The force at which a motor stops, about 6 pN for kinesin.
T: Brownian ratchets | Motors that rectify thermal noise, using ATP to bias random motion in one direction.
SUM: Molecular motors are proteins that turn chemical energy into mechanical work.
SUM: Kinesin does about 12 k_{B}T of work per 8 nm step, about 50% efficient.
SUM: Motors rectify thermal noise rather than fighting it, consuming energy so the second law holds.
EV: established | Molecular motors are proteins that turn chemical energy into mechanical work
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
Q: How does kinesin move? | Hand-over-hand along microtubules, 8 nm per ATP.
Q: What powers ATP synthase? | A proton gradient driving rotation of its F_{0} unit.
M1#physics-u34-07-q1: Myosin interacts with: | Actin | Microtubules | DNA | Lipids | Muscle contraction.
M2#physics-u34-07-q2: Molecular motors work in a thermal environment by: | Rectifying Brownian motion using chemical energy | Ignoring thermal fluctuations as too small to matter | Being large enough that heat has no effect on them | Using absorbed light energy only to drive each step | Brownian ratchets.

## Protein dynamics
S: Proteins aren't rigid: they fold, flex, breathe and change shape to function. Protein dynamics spans femtosecond vibrations to millisecond conformational changes, and folding itself is a physics problem of searching a vast energy landscape.
LV: Year 3 · Foundation
O: Explain Levinthal's paradox and how the energy landscape funnel resolves it
O: Describe how AlphaFold and simulation predict protein structure
O: Relate protein motions such as allostery to function
PRE: Molecular motors
H: Protein folding
- Chain of amino acids folds into a unique 3D structure determined by its sequence (Anfinsen, Nobel 1972).
- **Levinthal's paradox**: random search would take longer than the age of the universe.
- **Energy landscape (funnel)** theory: biased search towards the native state.
- Driven by the hydrophobic effect, hydrogen bonds, electrostatics; stability only ~20–60 kJ mol^{-1}.
H: Prediction
P: AlphaFold (2020–21; Nobel Chemistry 2024 to Hassabis, Jumper and Baker) predicts structures from sequences with near-experimental accuracy, using deep learning on known structures. Physics-based simulation (molecular dynamics, Anton supercomputers) still reveals folding pathways and dynamics.
H: Dynamics and function
- Allostery: binding at one site changes another site's shape (haemoglobin cooperativity).
- Enzymes sample conformations; motion helps catalysis.
- Misfolding and aggregation cause diseases (Alzheimer's, Parkinson's, prions).
H: Measurement
- X-ray crystallography, cryo-EM (Nobel 2017), NMR, FRET, hydrogen–deuterium exchange.
X: Why does Levinthal's paradox not apply in practice?
> Folding isn't random search; local interactions bias the chain downhill on a funnel-shaped energy landscape
> Small proteins fold in microseconds to milliseconds
!: A protein's structure isn't static; function often depends on motions between conformations.
T: Levinthal's paradox | The observation that random search for a fold would take longer than the age of the universe.
T: Energy landscape | A funnel-shaped landscape that biases folding towards the native state.
T: Allostery | Binding at one site changing another site's shape, as in haemoglobin.
SUM: Proteins fold, flex and change shape to function, from femtosecond vibrations to millisecond changes.
SUM: Folding is a biased search down a funnel-shaped energy landscape, not a random search.
SUM: AlphaFold predicts structures from sequences with near-experimental accuracy.
EV: established | Proteins fold, flex and change shape to function, and folding is a search of a vast energy landscape
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
Q: What is Levinthal's paradox? | Random conformational search would take impossibly long, yet proteins fold quickly.
Q: What did AlphaFold achieve? | Highly accurate protein structure prediction from amino acid sequences.
M1#physics-u34-08-q1: Protein folding is driven mainly by: | The hydrophobic effect | Gravity | Magnetism | Covalent bonds forming | Burying non-polar groups.
M2#physics-u34-08-q2: Cryo-electron microscopy is used to: | Determine biomolecular structures | Freeze-dry food for storage | Measure very low temperatures | Detect ionising radiation | Nobel 2017.

## DNA mechanics
S: DNA is a long, stiff-but-flexible polymer storing genetic information. Its mechanical properties, bending, twisting and stretching, govern how it's packed into cells, read and copied.
LV: Year 3 · Application
O: Calculate the length of DNA in a cell from its number of base pairs
O: Describe DNA's persistence length and the worm-like chain model
O: Explain how DNA is packaged into nucleosomes and chromatin
PRE: Protein dynamics
H: Structure
- Double helix: 2 nm diameter; 0.34 nm per base pair; 10.5 bp per turn.
- Human genome: ~3.2 × 10^{9} bp per set; ~2 m of DNA per cell, packed into a ~6 μm nucleus.
H: Mechanical properties
- Persistence length ~50 nm (~150 bp): stiff on short scales.
- Worm-like chain model describes force–extension; entropic elasticity at low force.
- Overstretching transition at ~65 pN.
- Twist and supercoiling: topoisomerases relieve tension during replication.
H: Packaging
P: DNA wraps ~1.7 turns (147 bp) around histone proteins forming nucleosomes, which fold into chromatin. Tight bending costs energy, so packaging relies on electrostatics and protein binding. How DNA is packed affects which genes can be read (epigenetics). Viruses pack DNA into capsids at enormous pressures (~60 atm).
H: Single-molecule experiments
- Magnetic and optical tweezers stretch and twist individual DNA molecules, measuring forces in piconewtons.
X: Length of DNA in a human cell's 6.4 × 10^{9} bp?
> L = 6.4 × 10^{9} × 0.34 nm = 2.2 m
!: DNA's information isn't affected by its mechanics directly, but mechanics controls access: tightly wound regions are harder to transcribe.
T: Persistence length | About 50 nm (150 bp) for DNA: stiff on short scales.
T: Worm-like chain | The model describing DNA's force–extension, with entropic elasticity at low force.
T: Nucleosomes | Structures in which DNA wraps about 1.7 turns (147 bp) around histone proteins.
SUM: DNA is a long, stiff-but-flexible polymer whose bending, twisting and stretching govern packing, reading and copying.
SUM: About 2 m of DNA is packed into a ~6 μm nucleus by wrapping around histones into chromatin.
SUM: Magnetic and optical tweezers measure forces on individual DNA molecules in piconewtons.
EV: established | DNA's mechanical properties, bending, twisting and stretching, govern how it's packed into cells, read and copied
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
Q: What is DNA's persistence length? | About 50 nm (~150 base pairs).
Q: How is 2 m of DNA packed into a cell nucleus? | Wrapped around histones into nucleosomes and folded into chromatin.
M1#physics-u34-09-q1: DNA's rise per base pair is: | 0.34 nm | 3.4 nm | 2 nm | 50 nm | B-DNA.
M2#physics-u34-09-q2: Overstretching of DNA occurs at about: | 65 pN | 1 pN | 1 nN | 1000 pN | Single-molecule.

## Membrane biophysics
S: Cell membranes are thin, fluid sheets of lipids with embedded proteins. Their physics, self-assembly, elasticity, fluidity and electrical properties, underpins how cells compartmentalise, signal, divide and move.
LV: Year 3 · Foundation
O: Describe the lipid bilayer and why it self-assembles
O: Calculate the electric field across a membrane from its potential and thickness
O: Explain why membranes are easy to bend but hard to stretch
PRE: Osmosis and membrane transport
H: Structure
- Lipid bilayer ~4–5 nm thick; hydrophilic heads outward, hydrophobic tails inward.
- Self-assembles because exposing tails to water is unfavourable (hydrophobic effect).
- Fluid mosaic model (Singer and Nicolson, 1972): lipids and proteins diffuse laterally (D ~ 1 μm^{2} s^{-1}).
- Lipid rafts: cholesterol-rich domains.
H: Mechanics
E: E = (κ/2)∫(2H)^{2}dA :: Helfrich bending energy, κ ≈ 10–20 k_{B}T
- Easy to bend, hard to stretch (rupture at ~3–5% area strain).
- Shapes of red blood cells, vesicles and organelles minimise bending energy.
H: Electrical properties
- Capacitance ~1 μF cm^{-2} (thin insulator).
- Resting potential ~−70 mV: field ~10^{7} V m^{-1} across the membrane.
- Electroporation: strong pulses open pores (used to deliver DNA and drugs).
H: Curvature and proteins
P: Proteins sense and generate curvature (BAR domains, dynamin, clathrin) to bud vesicles, divide cells and form organelles. Membrane tension regulates cell motility and spreading.
X: Electric field across a 5 nm membrane at −70 mV?
> E = 0.07/5 × 10^{-9} = 1.4 × 10^{7} V m^{-1}
!: Membranes aren't rigid walls; they're 2D fluids constantly flexing with thermal fluctuations.
T: Lipid bilayer | A sheet about 4–5 nm thick with hydrophilic heads outward and hydrophobic tails inward.
T: Fluid mosaic model | Lipids and proteins diffuse laterally within the membrane.
T: Electroporation | Strong pulses that open pores, used to deliver DNA and drugs.
SUM: Cell membranes are thin, fluid sheets of lipids with embedded proteins.
SUM: They self-assemble through the hydrophobic effect and are easy to bend but hard to stretch.
SUM: A resting potential of about −70 mV gives a field of about 10^{7} V m^{-1} across the membrane.
EV: established | Cell membranes are thin, fluid sheets of lipids with embedded proteins
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
Q: Why do lipids self-assemble into bilayers? | The hydrophobic effect drives tails away from water.
Q: What is the fluid mosaic model? | Membranes as 2D fluids with lipids and proteins free to move laterally.
M1#physics-u34-10-q1: Membrane capacitance is about: | 1 μF cm^{-2} | 1 F m^{-2} only in nerves | 1 pF cm^{-2} | 100 μF cm^{-2} | Thin dielectric.
M2#physics-u34-10-q2: Membranes are: | Easy to bend, hard to stretch | Hard to bend, easy to stretch | Rigid in every direction | Easy to bend and to stretch | Low bending rigidity.

## Electrophysiology
S: Electrophysiology studies electrical activity in cells and tissues: membrane potentials, ion currents, nerve impulses and heartbeats. It underlies ECG and EEG diagnostics and much of neuroscience.
LV: Year 3 · Application
O: Calculate the Nernst potential for an ion
O: Explain why the resting potential is dominated by K^{+} permeability
O: Describe patch clamp, voltage clamp and clinical electrophysiology
PRE: Membrane biophysics
H: Membrane potential
E: V = (k_{B}T/(ze)) ln(c_{out}/c_{in}) :: Nernst potential for one ion
E: V = (k_{B}T/e) ln((P_{K}[K]_{o} + P_{Na}[Na]_{o} + P_{Cl}[Cl]_{i})/(P_{K}[K]_{i} + P_{Na}[Na]_{i} + P_{Cl}[Cl]_{o})) :: Goldman–Hodgkin–Katz
- K^{+} Nernst ~−90 mV; Na^{+} ~+60 mV; resting potential ~−70 mV (dominated by K^{+} permeability).
H: Measuring
- Microelectrodes; **patch clamp** (Neher and Sakmann, Nobel 1991): currents through single ion channels (pA).
- Voltage clamp: holding potential, measuring currents (Hodgkin–Huxley).
- Optical voltage and calcium indicators; multi-electrode arrays.
H: Clinical electrophysiology
P: ECGs record the heart's electrical activity from the skin (~1 mV); EEGs record brain rhythms (~10–100 μV); EMGs muscles. Pacemakers and defibrillators control heart rhythm electrically; deep brain stimulation treats Parkinson's disease; cochlear implants restore hearing.
X: Nernst potential for K^{+} with 140 mM inside, 5 mM outside at 310 K?
> V = (26.7 mV) ln(5/140) = 26.7 × (−3.33) ≈ −89 mV
D: phys-u34-nernst
!: The resting potential isn't set by the pump directly; the pump maintains gradients, and permeability (mainly to K^{+}) sets the potential.
T: Nernst potential | V = (k_{B}T/(ze)) ln(c_{out}/c_{in}), the equilibrium potential for one ion.
T: Patch clamp | A technique recording currents through single ion channels in pA.
T: Resting potential | About −70 mV, dominated by K^{+} permeability.
SUM: Electrophysiology studies membrane potentials, ion currents, nerve impulses and heartbeats.
SUM: The K^{+} Nernst potential is about −90 mV and the resting potential about −70 mV.
SUM: The pump maintains gradients, while permeability, mainly to K^{+}, sets the resting potential.
EV: established | Electrophysiology studies membrane potentials, ion currents, nerve impulses and heartbeats
SRC: OpenStax, College Physics 2e, section 20.7 "Nerve Conduction–Electrocardiograms" | secondary | 2022
SRC: Hobbie R.K. and Roth B.J., Intermediate Physics for Medicine and Biology, 5th edition, Springer | secondary | 2015
Q: What is the Nernst potential? | The membrane voltage at which an ion's diffusive and electrical driving forces balance.
Q: What does patch clamping measure? | Currents through individual ion channels or small membrane patches.
M1#physics-u34-11-q1: The resting membrane potential is mainly set by permeability to: | K^{+} | Na^{+} | Ca^{2+} | Cl^{−} | Leak channels.
M2#physics-u34-11-q2: An ECG signal at the skin is about: | 1 mV | 1 V | 1 μV | 100 V | Heart's electrical activity.

## Ion channels
S: Ion channels are protein pores that let specific ions cross membranes rapidly, opening and closing in response to voltage, chemicals or force. They make nerve signals, heartbeats, senses and muscle contraction possible.
LV: Year 3 · Foundation
O: Explain how potassium channels achieve selectivity
O: Describe voltage, ligand and mechanical gating
O: Calculate the number of ions per second from a channel current
PRE: Electrophysiology
H: Properties
- Conduct ~10^{6}–10^{8} ions per second when open (pA currents).
- **Selectivity**: potassium channels pass K^{+} ~10 000 times more than smaller Na^{+}, by mimicking water's coordination of K^{+} in the selectivity filter (MacKinnon, Nobel Chemistry 2003).
- **Gating**: voltage-gated (Na_{v}, K_{v}, Ca_{v}), ligand-gated (acetylcholine receptors), mechanosensitive (Piezo; touch and hearing, Nobel 2021), temperature-sensitive (TRPV1 for heat and capsaicin).
H: Voltage gating
P: Charged amino acids in the S4 helix sense membrane voltage and move, opening the pore. Single-channel recordings show channels flicking between open and closed states randomly; the macroscopic current is the average of many stochastic channels.
H: Medicine and toxins
- Channelopathies: cystic fibrosis (CFTR chloride channel), epilepsy, long-QT syndrome.
- Drugs: local anaesthetics (Na^{+} channel blockers), calcium channel blockers.
- Toxins: tetrodotoxin (pufferfish), scorpion and snake venoms.
X: A channel conducts 5 pA. Ions per second?
> 5 × 10^{-12}/1.6 × 10^{-19} ≈ 3 × 10^{7} ions per second
!: Selectivity doesn't come from pore size alone; smaller Na^{+} is excluded by the energetics of shedding water.
T: Selectivity filter | The part of a channel that mimics water's coordination of K^{+}, passing it 10 000 times more than Na^{+}.
T: Gating | Opening and closing of channels in response to voltage, chemicals or force.
T: Channelopathies | Diseases of ion channels such as cystic fibrosis and long-QT syndrome.
SUM: Ion channels are protein pores that let specific ions cross membranes rapidly.
SUM: They open and close in response to voltage, chemicals or force; single channels flick randomly between states.
SUM: Selectivity comes from the energetics of shedding water, not pore size alone.
EV: established | Ion channels are protein pores that let specific ions cross membranes rapidly, opening and closing in response to voltage, chemicals or force
SRC: Hobbie R.K. and Roth B.J., Intermediate Physics for Medicine and Biology, 5th edition, Springer | secondary | 2015
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
Q: How do potassium channels select K^{+} over smaller Na^{+}? | The selectivity filter mimics K^{+}'s water shell, making it energetically favourable only for K^{+}.
Q: What are mechanosensitive channels? | Channels opened by membrane tension, used in touch and hearing.
M1#physics-u34-12-q1: Tetrodotoxin blocks: | Voltage-gated sodium channels | Voltage-gated potassium channels | Aquaporin water channels | Ligand-gated chloride channels | Pufferfish toxin.
M2#physics-u34-12-q2: An open ion channel passes roughly: | 10^{7} ions per second | 1 ion per second | 10^{15} ions per second | 100 ions per second | pA currents.

## Nerve impulses and action potentials
S: Neurons send signals as action potentials: brief, all-or-nothing spikes of membrane voltage that travel along axons. Hodgkin and Huxley's model of ion currents explaining them is a triumph of biophysics.
LV: Year 3 · Application
O: Describe the stages of an action potential in terms of Na^{+} and K^{+} channels
O: Outline the Hodgkin–Huxley model
O: Compare propagation in unmyelinated and myelinated axons
PRE: Ion channels
H: The action potential
- Stimulus depolarises the membrane past threshold (~−55 mV).
- Voltage-gated Na^{+} channels open: Na^{+} rushes in; potential rises to ~+40 mV.
- Na^{+} channels inactivate; K^{+} channels open: repolarisation and undershoot.
- Refractory period (~1–2 ms) limits firing rate and ensures one-way travel.
- Lasts ~1 ms.
H: Hodgkin–Huxley model
E: C dV/dt = −g_{Na}m^{3}h(V − E_{Na}) − g_{K}n^{4}(V − E_{K}) − g_{L}(V − E_{L}) + I
P: From voltage-clamp experiments on squid giant axons, Hodgkin and Huxley (1952, Nobel 1963) described Na^{+} and K^{+} conductances with gating variables. The model predicts spike shape and speed, decades before channels were seen.
H: Propagation
- Cable theory: signals spread passively and decay over the length constant.
- Unmyelinated axons: ~1 m s^{-1}; speed ∝ √diameter (squid giant axons up to 1 mm wide).
- Myelinated axons: saltatory conduction between nodes of Ranvier; up to ~120 m s^{-1}.
- Multiple sclerosis damages myelin, slowing or blocking signals.
X: Time for a signal to travel 1 m along a myelinated axon at 100 m s^{-1}?
> 10 ms
!: Action potentials don't weaken with distance; they're regenerated along the axon.
T: Action potentials | Brief, all-or-nothing spikes of membrane voltage that travel along axons.
T: Refractory period | About 1–2 ms that limits firing rate and ensures one-way travel.
T: Saltatory conduction | Conduction jumping between nodes of Ranvier in myelinated axons, up to about 120 m s^{-1}.
SUM: Action potentials are all-or-nothing spikes driven by voltage-gated Na^{+} and K^{+} channels.
SUM: Hodgkin and Huxley's model of ion conductances predicts spike shape and speed.
SUM: Action potentials don't weaken with distance; they're regenerated along the axon.
EV: established | Action potentials are brief, all-or-nothing spikes of membrane voltage that travel along axons
SRC: OpenStax, College Physics 2e, section 20.7 "Nerve Conduction–Electrocardiograms" | secondary | 2022
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
SRC: Hobbie R.K. and Roth B.J., Intermediate Physics for Medicine and Biology, 5th edition, Springer | secondary | 2015
Q: What causes the rising phase of an action potential? | Opening of voltage-gated sodium channels letting Na^{+} flow in.
Q: How does myelination speed conduction? | Signals jump between nodes of Ranvier (saltatory conduction).
M1#physics-u34-13-q1: Hodgkin and Huxley studied: | Squid giant axons | Frog heart muscle | Human cortical neurons | Plant cell membranes | Large axons.
M2#physics-u34-13-q2: The refractory period ensures that action potentials: | Travel in one direction | Are larger each time | Never come to an end | Reverse at the axon end | Inactivated Na^{+} channels.

## Neural signal processing
S: Neurons combine thousands of inputs, transform them and encode information in spike patterns. The physics of neural computation, from single synapses to networks, inspires both neuroscience and artificial intelligence.
LV: Year 3 · Foundation
O: Describe how synapses sum excitatory and inhibitory inputs
O: Compare rate, temporal and population coding
O: Calculate the energy per synaptic event in the brain
PRE: Nerve impulses and action potentials
H: Synapses
- Chemical synapses: neurotransmitters released in vesicles (quantal release), binding receptors.
- Excitatory and inhibitory inputs summed in dendrites (spatial and temporal summation).
- Synaptic plasticity: strengths change with activity (long-term potentiation; Hebb: "cells that fire together wire together").
H: Coding
- Rate coding: information in firing rates.
- Temporal coding: precise spike timing, phase relative to brain rhythms.
- Population coding: many neurons jointly.
- Noise from stochastic channels and synapses.
H: Models
- Integrate-and-fire neurons; Hodgkin–Huxley; network models.
- Neural networks in AI loosely inspired by these (Hopfield and Hinton, Nobel Physics 2024 for foundations of machine learning).
H: Energy efficiency
P: The brain's ~86 billion neurons and ~10^{14} synapses run on ~20 W. Spikes are energetically costly, so sparse coding is favoured. Neuromorphic chips mimic spiking computation for efficient hardware.
X: Energy per synaptic event if the brain (20 W) handles ~10^{15} synaptic events per second?
> 20/10^{15} = 2 × 10^{-14} J per event (~5 × 10^{6} k_{B}T)
!: Artificial neural networks are inspired by, but differ greatly from, biological neurons and their spiking dynamics.
T: Synaptic plasticity | Changes in synaptic strength with activity, such as long-term potentiation.
T: Rate coding | Information carried in firing rates.
T: Sparse coding | Coding with few spikes, favoured because spikes are energetically costly.
SUM: Neurons combine thousands of inputs and encode information in spike patterns.
SUM: The brain's ~86 billion neurons run on about 20 W, favouring sparse coding.
SUM: Artificial neural networks are inspired by, but differ greatly from, biological neurons.
EV: established | Neurons combine thousands of inputs, transform them and encode information in spike patterns
SRC: Hobbie R.K. and Roth B.J., Intermediate Physics for Medicine and Biology, 5th edition, Springer | secondary | 2015
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
Q: What is synaptic plasticity? | Activity-dependent changes in synapse strength, underlying learning and memory.
Q: What is rate coding? | Encoding information in neurons' firing frequency.
M1#physics-u34-14-q1: The human brain has about: | 86 billion neurons | 1 million neurons | 86 trillion neurons | 860 million neurons | ~10^{11}.
M2#physics-u34-14-q2: The 2024 Nobel Prize in Physics recognised work on: | Neural networks and machine learning | The discovery of exoplanets | The isolation of graphene | The detection of gravitational waves | Hopfield and Hinton.

## Muscle contraction
S: Muscles contract when myosin motors pull on actin filaments, sliding them past each other. Driven by ATP and triggered by calcium, this sliding filament mechanism powers every movement and heartbeat.
LV: Year 3 · Application
O: Explain the sliding filament theory of muscle contraction
O: Use Hill's force–velocity relation to describe muscle power
O: Calculate muscle force from cross-section and stress
PRE: Molecular motors
H: Sliding filament theory
- Sarcomeres (~2.5 μm) contain overlapping thick (myosin) and thin (actin) filaments.
- Myosin heads bind actin, pull (power stroke ~10 nm), release with ATP, re-cock.
- Calcium released from the sarcoplasmic reticulum uncovers binding sites (troponin–tropomyosin).
- H. E. Huxley and A. F. Huxley (1954, separately).
H: Mechanics
E: (F + a)(v + b) = constant :: Hill's force–velocity relation
- Maximum force at zero velocity (isometric); maximum speed at zero load.
- Maximum power at ~⅓ max speed and force.
- Force depends on sarcomere length (overlap).
- Muscle stress ~0.3 MPa regardless of species.
H: Types
- Skeletal (voluntary, striated), cardiac (striated, involuntary), smooth (organs, vessels).
- Fast and slow fibres (sprinting vs endurance).
- Efficiency ~25%; heat production (shivering).
H: Scale
P: Because force ∝ cross-sectional area and muscle stress is roughly constant, small animals appear relatively stronger. Insect flight muscles contract hundreds of times per second using stretch activation.
X: Force from a muscle of cross-section 20 cm^{2} (stress 0.3 MPa)?
> F = 0.3 × 10^{6} × 20 × 10^{-4} = 600 N
!: Muscles can only pull, not push; they work in antagonistic pairs (biceps and triceps).
T: Sarcomeres | Units about 2.5 μm long containing overlapping myosin and actin filaments.
T: Power stroke | The roughly 10 nm pull of a myosin head on actin.
T: Hill's force–velocity relation | (F + a)(v + b) = constant: maximum force at zero velocity, maximum speed at zero load.
SUM: Muscles contract when myosin motors pull actin filaments past each other, driven by ATP and triggered by calcium.
SUM: Maximum power occurs at about ⅓ of maximum speed and force.
SUM: Muscle stress is about 0.3 MPa regardless of species, so force ∝ cross-sectional area.
EV: established | Muscles contract when myosin motors pull on actin filaments, sliding them past each other, driven by ATP and triggered by calcium
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
Q: What triggers muscle contraction? | Calcium release exposing myosin binding sites on actin.
Q: What is Hill's force–velocity relation? | Muscle force decreases hyperbolically as shortening speed increases.
M1#physics-u34-15-q1: Muscle contraction is powered by: | ATP hydrolysis by myosin | Electricity directly | Heat | Gravity | Molecular motors.
M2#physics-u34-15-q2: Peak muscle power occurs at about: | One third of maximum speed | Maximum shortening speed | Zero speed (isometric) | Two thirds of maximum speed | Hill curve.

## Cellular mechanics
S: Cells are mechanical objects: they have shape, stiffness and the ability to move, divide and exert forces. Their internal skeleton and adhesions let them sense and respond to mechanical cues, which guides development and disease.
LV: Year 3 · Foundation
O: Describe the roles of actin filaments, microtubules and intermediate filaments
O: Explain mechanotransduction and how stem cells respond to stiffness
O: Describe how cells crawl
PRE: Muscle contraction
H: The cytoskeleton
- **Actin filaments**: cortex, protrusions (lamellipodia, filopodia), contractility with myosin.
- **Microtubules**: stiff (persistence length ~mm), tracks for transport, spindle in division.
- **Intermediate filaments**: tough, resist large strains.
- Dynamic: filaments grow and shrink continuously (treadmilling, dynamic instability).
H: Cell mechanics
- Stiffness ~0.1–10 kPa (brain cells soft, bone cells stiff).
- Viscoelastic; measured by AFM, micropipette aspiration, optical and magnetic tweezers.
- Cancer cells are often softer, aiding invasion.
H: Mechanotransduction
P: Cells sense stiffness and force through focal adhesions, stretch-activated channels and nuclear deformation. Stem cells cultured on soft gels become neurons; on stiff gels, bone-like cells (Engler, 2006). Mechanical forces shape embryos as tissues fold and flow.
H: Motility
- Crawling: actin polymerisation pushes the front; myosin contracts the rear; adhesions grip.
- Speeds ~μm per minute (fibroblasts) to ~20 μm per minute (immune cells).
X: Force from a single actin filament polymerising against a membrane (stall force ~1–2 pN)?
> Hundreds of filaments in a lamellipodium give ~nN total
!: Cells aren't bags of fluid; their mechanics is controlled actively by the cytoskeleton.
T: Cytoskeleton | The internal skeleton of actin filaments, microtubules and intermediate filaments.
T: Mechanotransduction | Sensing stiffness and force through focal adhesions, stretch-activated channels and nuclear deformation.
T: Focal adhesions | Sites where cells grip their surroundings and sense force.
SUM: Cells have shape, stiffness and the ability to move, divide and exert forces.
SUM: Cells sense mechanical cues: stem cells on soft gels become neurons, on stiff gels bone-like cells.
SUM: Cell mechanics is controlled actively by the cytoskeleton.
EV: established | Cells' internal skeleton and adhesions let them sense and respond to mechanical cues
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
Q: What is mechanotransduction? | The process by which cells sense and respond to mechanical forces.
Q: What are the three cytoskeletal filament types? | Actin filaments, microtubules and intermediate filaments.
M1#physics-u34-16-q1: Stem cells on stiff substrates tend to become: | Bone-like cells | Neurons | Fat cells always | Blood cells | Matrix stiffness.
M2#physics-u34-16-q2: Cell stiffness is commonly measured with: | Atomic force microscopy | X-ray crystallography | MRI scanning only | Infrared thermometry | AFM indentation.

## Tissue mechanics
S: Tissues combine cells and extracellular matrix into materials with remarkable mechanical properties, from soft brain to stiff bone. Their mechanics determines how organs function, heal and fail.
LV: Year 3 · Application
O: Compare the mechanical properties of bone, cartilage, tendon and brain
O: Explain the J-shaped stress–strain curve of soft tissues
O: Explain stress shielding using Wolff's law
PRE: Cellular mechanics
PRE: Viscoelasticity
H: Materials
- **Bone**: composite of collagen and hydroxyapatite; E ~10–20 GPa; strong in compression; remodels to load (Wolff's law).
- **Cartilage**: poroelastic, low friction (μ ~0.001).
- **Tendon and ligament**: collagen fibres; E ~1 GPa; toe region at low strain.
- **Skin**: anisotropic, nonlinear; Langer's lines guide surgical incisions.
- **Arteries**: elastin and collagen; stiffening with age raises blood pressure.
- **Brain**: very soft (~1 kPa).
H: Nonlinear and viscoelastic behaviour
- Soft tissues stiffen as collagen fibres straighten (J-shaped stress–strain).
- Creep and relaxation; hysteresis.
- Hyperelastic models (Mooney–Rivlin, Fung).
H: Applications
P: Tissue mechanics guides implant design (matching stiffness to avoid stress shielding), tissue engineering scaffolds, surgical simulation and injury biomechanics (helmet design, crash safety). Elastography imaging (ultrasound, MRI) maps tissue stiffness to detect tumours and liver fibrosis.
X: Why do bone implants of very stiff metal sometimes cause bone loss nearby?
> Stiff implants carry most of the load (stress shielding)
> Bone adapts to reduced stress by resorbing (Wolff's law)
!: Biological tissues aren't simple Hookean materials; most are nonlinear, anisotropic and time-dependent.
T: Wolff's law | Bone remodels to the load it carries.
T: Stress shielding | Bone loss near stiff implants that carry most of the load.
T: Elastography | Imaging that maps tissue stiffness to detect tumours and liver fibrosis.
SUM: Tissues combine cells and extracellular matrix into materials from soft brain to stiff bone.
SUM: Soft tissues stiffen as collagen fibres straighten, giving J-shaped stress–strain curves.
SUM: Biological tissues are mostly nonlinear, anisotropic and time-dependent.
EV: established | Tissues combine cells and extracellular matrix into materials with mechanical properties from soft brain to stiff bone
SRC: OpenStax, College Physics 2e, section 5.3 "Elasticity: Stress and Strain" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/5-3-elasticity-stress-and-strain
SRC: Hobbie R.K. and Roth B.J., Intermediate Physics for Medicine and Biology, 5th edition, Springer | secondary | 2015
Q: What is Wolff's law? | Bone remodels to adapt its structure to the loads it carries.
Q: What is elastography? | Imaging that maps tissue stiffness, often using ultrasound or MRI.
M1#physics-u34-17-q1: Bone's Young's modulus is about: | 10–20 GPa | 1 kPa | 200 GPa | 1 MPa | Composite.
M2#physics-u34-17-q2: Soft tissues typically show a stress–strain curve that is: | J-shaped (stiffening) | Linear (Hookean) | Softening with strain | Flat (perfectly plastic) | Collagen recruitment.

## Medical imaging physics
S: Medical imaging uses physics to see inside the body without surgery: X-rays and CT for structure, MRI for soft tissue, ultrasound for real-time images, and nuclear medicine for function. Each relies on a different interaction of radiation or waves with tissue.
LV: Year 3 · Foundation
O: Compare X-ray, CT, MRI, ultrasound and nuclear medicine imaging
O: Describe the trade-offs in image quality, dose and scan time
O: Choose a modality for bone fractures, brain tumour detail, pregnancy and cancer spread
PRE: Tissue mechanics
PRE: X-rays
H: Main modalities
- **X-ray radiography and CT**: attenuation differences (bone vs soft tissue).
- **MRI**: nuclear magnetic resonance of hydrogen; soft tissue contrast from relaxation times.
- **Ultrasound**: echoes from acoustic impedance changes; Doppler for flow.
- **Nuclear medicine** (SPECT, PET): radioactive tracers reveal metabolism and function.
- **Optical**: endoscopy, OCT, fluorescence.
H: Image quality
- Spatial resolution, contrast, noise (signal-to-noise ratio).
- Trade-offs with dose, scan time and cost.
- Contrast agents: iodine (CT), gadolinium (MRI), microbubbles (ultrasound).
H: Choosing a modality
P: Bone fractures: X-ray. Brain tumour detail: MRI. Pregnancy and heart valves: ultrasound. Cancer spread: PET-CT. Clinicians weigh diagnostic benefit against radiation dose, availability and patient factors.
X: Why can't ultrasound image the brain in adults?
> The skull's bone has very different acoustic impedance and attenuates strongly
> Most energy reflects or is absorbed
!: Every imaging modality shows a physical property (attenuation, relaxation, impedance), not "anatomy" directly; interpretation needs physics.
T: Modalities | Imaging methods such as X-ray, CT, MRI, ultrasound and nuclear medicine.
T: Contrast agents | Substances such as iodine, gadolinium or microbubbles that enhance contrast.
T: Acoustic impedance | The property whose changes produce ultrasound echoes.
SUM: Medical imaging uses different interactions of radiation or waves with tissue to see inside the body.
SUM: Clinicians weigh diagnostic benefit against radiation dose, availability and patient factors.
SUM: Every modality shows a physical property, not anatomy directly.
EV: established | Each imaging method relies on a different interaction of radiation or waves with tissue
SRC: OpenStax, College Physics 2e, section 32.1 "Diagnostics and Medical Imaging" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-1-diagnostics-and-medical-imaging
SRC: Bushberg J.T., Seibert J.A., Leidholdt E.M. and Boone J.M., The Essential Physics of Medical Imaging, 3rd edition, Lippincott Williams & Wilkins | secondary | 2012
Q: What does CT measure? | X-ray attenuation in thin slices, reconstructed into 3D images.
Q: Why is MRI good for soft tissue? | Its contrast depends on proton density and relaxation times, which differ between soft tissues.
M1#physics-u34-18-q1: Which modality uses no ionising radiation? | MRI | CT | PET | X-ray | Magnetic and RF fields.
M2#physics-u34-18-q2: Iodine contrast agents enhance: | X-ray/CT images | MRI scans | Ultrasound scans | PET scans | High Z absorption.

## Radiation biology
S: Radiation biology studies how ionising radiation damages cells and tissues. Understanding it underpins radiotherapy, which kills tumours, and radiation protection, which keeps doses safe.
LV: Year 3 · Application
O: Distinguish direct and indirect radiation damage to DNA
O: Calculate the surviving fraction using the linear–quadratic model
O: Explain how fractionation and the 4 Rs inform radiotherapy
PRE: Medical imaging physics
H: Damage mechanisms
- **Direct**: radiation ionises DNA.
- **Indirect**: radiation splits water, producing free radicals (OH·) that damage DNA (~⅔ of damage for X-rays).
- DNA damage: base damage, single-strand breaks (repaired easily), double-strand breaks (lethal if misrepaired).
- ~1 Gy causes ~40 double-strand breaks per cell.
H: Cell survival
E: S = e^{−(αD + βD^{2})} :: linear–quadratic model
- α/β ratio: ~10 Gy for tumours and fast-responding tissues; ~3 Gy for late-responding normal tissues.
- Fractionation (spreading dose over sessions) spares normal tissue, which repairs better.
H: The 4 Rs of radiotherapy
- Repair, Reoxygenation (oxygen enhances damage: hypoxic tumours resist), Redistribution (cell-cycle sensitivity), Repopulation.
- Plus radiosensitivity.
H: Effects on people
P: Deterministic effects above thresholds (skin burns, cataracts, radiation sickness: ~1 Gy whole body). Stochastic effects (cancer risk ~5% per Sv, assumed linear without threshold for protection). Linear energy transfer (LET) matters: alphas and neutrons are more damaging per gray (higher RBE).
X: Surviving fraction after 2 Gy with α = 0.3 Gy^{-1}, β = 0.03 Gy^{-2}?
> αD + βD^{2} = 0.6 + 0.12 = 0.72
> S = e^{−0.72} ≈ 0.49
D: phys-u34-cell-survival
!: Radiation doesn't make the body radioactive (external beams); it damages molecules, chiefly DNA.
T: Linear–quadratic model | S = e^{−(αD + βD^{2})}, the surviving fraction after dose D.
T: Fractionation | Spreading dose over sessions to spare normal tissue, which repairs better.
T: Double-strand breaks | DNA damage that is lethal if misrepaired; about 40 per cell per Gy.
SUM: Ionising radiation damages DNA directly or indirectly through free radicals.
SUM: The linear–quadratic model and α/β ratios guide fractionation in radiotherapy.
SUM: Deterministic effects have thresholds, while stochastic cancer risk is about 5% per Sv.
EV: established | Radiation biology studies how ionising radiation damages cells and tissues
SRC: OpenStax, College Physics 2e, section 32.2 "Biological Effects of Ionizing Radiation" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-2-biological-effects-of-ionizing-radiation
SRC: Hobbie R.K. and Roth B.J., Intermediate Physics for Medicine and Biology, 5th edition, Springer | secondary | 2015
Q: What is the linear–quadratic model? | Cell survival S = e^{−(αD + βD^{2})} after dose D.
Q: Why is radiotherapy fractionated? | Normal tissues repair between fractions better than tumours, improving the therapeutic ratio.
M1#physics-u34-19-q1: Most X-ray DNA damage is: | Indirect, via free radicals | Direct ionisation only | From heating the DNA | From magnetic effects | Water radiolysis.
M2#physics-u34-19-q2: Hypoxic tumour cells are: | More radioresistant | More sensitive | Unaffected | Killed instantly | Oxygen enhancement.

## Optical microscopy
S: Optical microscopes magnify small structures using lenses and visible light. Their resolution is limited by diffraction to about half the wavelength, but clever contrast methods reveal transparent cells in detail.
LV: Year 3 · Application
O: Calculate the resolution of an objective using the Rayleigh criterion and numerical aperture
O: Compare bright field, dark field, phase contrast and DIC methods
O: Describe confocal, two-photon and light-sheet microscopy
PRE: Microscopes and telescopes
H: Resolution
E: d = 0.61λ/NA (Rayleigh); d = λ/(2NA) (Abbe)
- NA = n sin θ; oil immersion NA up to ~1.4.
- Best resolution ~200 nm laterally, ~500 nm axially.
H: Contrast methods
- **Bright field**: absorption (needs staining).
- **Dark field**: scattered light only.
- **Phase contrast** (Zernike, Nobel 1953): converts phase shifts in transparent cells to brightness.
- **DIC**: gradients of optical path, 3D-looking relief.
- **Polarised light**: birefringent structures (spindles, collagen).
H: Advanced optics
- **Confocal**: pinhole rejects out-of-focus light: optical sectioning.
- **Two-photon**: deep tissue imaging with infrared; less scattering and photodamage.
- **Light-sheet**: fast, gentle 3D imaging of whole embryos.
- **Adaptive optics**: corrects aberrations in tissue.
X: Resolution of a 1.4 NA oil objective at 500 nm?
> d = 0.61 × 500/1.4 ≈ 220 nm
!: Magnification beyond what the optics can resolve ("empty magnification") reveals no new detail.
T: Oil immersion | Immersion that raises the numerical aperture, NA = n sin θ, up to about 1.4.
T: Phase contrast | Zernike's method converting phase shifts in transparent cells to brightness.
T: Confocal | Microscopy with a pinhole that rejects out-of-focus light for optical sectioning.
SUM: Optical microscope resolution is limited by diffraction to about half the wavelength, about 200 nm.
SUM: Contrast methods such as phase contrast reveal transparent cells in detail.
SUM: Magnification beyond what the optics can resolve reveals no new detail.
EV: established | The resolution of optical microscopes is limited by diffraction to about half the wavelength
SRC: OpenStax, College Physics 2e, section 26.4 "Microscopes" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/26-4-microscopes
SRC: OpenStax, College Physics 2e, section 27.6 "Limits of Resolution: The Rayleigh Criterion" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/27-6-limits-of-resolution-the-rayleigh-criterion
SRC: Hecht E., Optics, 5th edition, Pearson | secondary | 2017
Q: What limits optical microscope resolution? | Diffraction: about 0.61λ/NA.
Q: How does phase contrast microscopy work? | It converts phase shifts from transparent specimens into intensity differences.
M1#physics-u34-20-q1: Confocal microscopy improves: | Optical sectioning by rejecting out-of-focus light | Lateral resolution beyond diffraction greatly | Colour | Speed | Pinhole.
M2#physics-u34-20-q2: Two-photon microscopy uses: | Infrared light for deep tissue imaging | X-rays for high-resolution imaging | Electron beams for nanometre imaging | Ultraviolet light only, for surfaces | Nonlinear excitation.

## Fluorescence microscopy
S: Fluorescence microscopy labels molecules with fluorescent tags and images them with high contrast. It reveals where specific proteins are in living cells and, with super-resolution methods, beats the diffraction limit.
LV: Year 3 · Application
O: Explain the principles of fluorescence imaging and labelling
O: Compare STED, PALM/STORM, SIM and MINFLUX super-resolution methods
O: Estimate how precisely a single molecule can be localised from its emitted photons
PRE: Optical microscopy
H: Principles
- Excite with one wavelength; collect longer-wavelength emission; filters block excitation light.
- Labels: dyes, quantum dots, fluorescent proteins (GFP from jellyfish, Nobel Chemistry 2008).
- Multicolour imaging; live-cell imaging; biosensors (calcium, voltage).
H: Super-resolution
- **STED** (Hell): depletes fluorescence around a tiny spot: ~30 nm resolution.
- **PALM/STORM** (Betzig, Zhuang, Moerner): switch on sparse single molecules, localise each to ~10–20 nm.
- **SIM**: structured illumination doubles resolution.
- **MINFLUX**: ~1–3 nm.
- Nobel Chemistry 2014 (Betzig, Hell, Moerner).
H: Limits and artefacts
P: Photobleaching (fluorophores destroyed), phototoxicity (light damages cells), labelling density and linkage errors limit what can be seen. Expansion microscopy physically swells samples in a gel to improve effective resolution with ordinary microscopes.
X: How precisely can a single molecule be localised if it emits 1000 photons and the PSF width is 250 nm?
> σ ≈ 250/√1000 ≈ 8 nm
!: Super-resolution methods don't violate diffraction; they use molecular switching or nonlinear effects to sidestep it.
T: Super-resolution | Methods such as STED and PALM/STORM that beat the diffraction limit.
T: Photobleaching | Destruction of fluorophores by light.
T: GFP | Green fluorescent protein from jellyfish, used as a label.
SUM: Fluorescence microscopy labels molecules with fluorescent tags and images them with high contrast.
SUM: Super-resolution methods reach tens of nanometres or better by molecular switching or nonlinear effects.
SUM: Photobleaching, phototoxicity and labelling limit what can be seen.
EV: established | Fluorescence microscopy labels molecules with fluorescent tags and images them with high contrast
SRC: OpenStax, College Physics 2e, section 30.5 "Applications of Atomic Excitations and De-Excitations" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/30-5-applications-of-atomic-excitations-and-de-excitations
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
Q: What is GFP? | Green fluorescent protein from jellyfish, used to tag proteins genetically.
Q: How do PALM and STORM beat the diffraction limit? | By activating sparse single molecules and localising each precisely.
M1#physics-u34-21-q1: STED microscopy uses: | A depletion beam to narrow the fluorescent spot | Soft X-rays to image thin biological sections | Focused electron beams to excite the dye | High-frequency sound to localise molecules | Stimulated emission depletion.
M2#physics-u34-21-q2: Localisation precision improves with photon number N as: | 1/√N | 1/N | 1/N² | 1/ln N | Statistical.

## Single-molecule methods
S: Single-molecule techniques watch and manipulate individual biomolecules rather than averages over billions. They reveal heterogeneity, rare events and the step-by-step mechanics of molecular machines.
LV: Year 3 · Application
O: Describe optical tweezers, magnetic tweezers, AFM, single-molecule FRET and nanopores
O: Calculate the force on a trapped bead from trap stiffness
O: Explain how the Jarzynski equality recovers free energies from non-equilibrium work
PRE: Fluorescence microscopy
H: Techniques
- **Optical tweezers** (Ashkin, Nobel 2018): focused lasers trap beads attached to molecules; measure forces ~0.1–100 pN and steps of nanometres.
- **Magnetic tweezers**: apply force and torque; DNA supercoiling.
- **AFM force spectroscopy**: unfold proteins one domain at a time; high-speed AFM films moving proteins.
- **Single-molecule FRET**: distances of 2–10 nm changing in real time.
- **Nanopores**: DNA threaded through pores; current changes read bases (nanopore sequencing).
H: Discoveries
- Kinesin's 8 nm steps; myosin's power stroke.
- RNA polymerase pausing and backtracking.
- Protein folding pathways under force.
- Heterogeneity hidden in bulk averages.
H: Fluctuation theorems
P: Pulling single RNA hairpins repeatedly gives non-equilibrium work distributions; the Jarzynski equality and Crooks theorem recover equilibrium free energies from them (Liphardt, Bustamante, 2002), a direct test of non-equilibrium statistical mechanics.
X: Optical trap stiffness 0.05 pN nm^{-1}; bead displaced 20 nm. Force?
> F = kx = 1 pN
!: Single-molecule results vary from molecule to molecule; that variability is real information, not just noise.
T: Optical tweezers | Focused lasers trapping beads attached to molecules to measure piconewton forces.
T: Nanopores | Pores through which DNA is threaded; current changes read bases.
T: Jarzynski equality | A relation recovering equilibrium free energies from non-equilibrium work distributions.
SUM: Single-molecule techniques watch and manipulate individual biomolecules rather than averages.
SUM: They revealed kinesin's 8 nm steps and heterogeneity hidden in bulk averages.
SUM: Variability between molecules is real information, not just noise.
EV: established | Single-molecule techniques watch and manipulate individual biomolecules rather than averages over billions
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
Q: What can optical tweezers measure? | Piconewton forces and nanometre displacements of single molecules.
Q: How does nanopore sequencing work? | DNA passing through a pore changes the ionic current in base-specific ways.
M1#physics-u34-22-q1: Optical tweezers were developed by: | Arthur Ashkin | Watson | Rutherford | Planck | Nobel 2018.
M2#physics-u34-22-q2: Single-molecule FRET measures: | Distances of a few nanometres | Masses of single proteins | Charges on single molecules | Temperatures inside cells | Molecular ruler.

## Biological networks
S: Cells process information through networks of interacting genes, proteins and metabolites. Physics and network theory help explain how these networks produce reliable decisions, rhythms and patterns despite noise.
LV: Year 3 · Foundation
O: Describe network motifs: negative feedback, positive feedback and feed-forward loops
O: Explain why negative feedback with delay produces oscillations
O: Describe how Turing patterns and morphogen gradients create biological patterns
PRE: Neural signal processing
H: Network types
- Gene regulatory networks: transcription factors switching genes on and off.
- Protein interaction and signalling networks.
- Metabolic networks.
- Neural networks.
H: Motifs and dynamics
- **Negative feedback**: stability, homeostasis, oscillations (circadian clocks).
- **Positive feedback**: bistable switches (cell fate decisions, memory).
- **Feed-forward loops**: filtering noise, timing.
- Synthetic biology built the toggle switch and repressilator (2000).
H: Noise
P: With few molecules per cell, gene expression is noisy (intrinsic and extrinsic noise; Elowitz, 2002). Cells exploit noise (bet-hedging in bacteria, persistence against antibiotics) and suppress it (feedback). Information theory quantifies how much a signalling pathway can transmit (~1–2 bits).
H: Patterns
- Turing patterns: reaction–diffusion creates spots and stripes (zebrafish, digits).
- Morphogen gradients set positional information in embryos (Bicoid in fruit flies).
X: Why does negative feedback with delay produce oscillations?
> Production rises until feedback suppresses it, but the delay overshoots
> Levels fall, feedback releases, production rises again: a cycle (circadian clocks ~24 h)
!: Network diagrams aren't enough; behaviour depends on rates, delays and noise.
T: Negative feedback | A motif giving stability, homeostasis and oscillations such as circadian clocks.
T: Positive feedback | A motif giving bistable switches for cell fate decisions and memory.
T: Turing patterns | Spots and stripes created by reaction–diffusion.
SUM: Cells process information through networks of interacting genes, proteins and metabolites.
SUM: With few molecules per cell, gene expression is noisy, and cells both exploit and suppress noise.
SUM: Behaviour depends on rates, delays and noise, not just network diagrams.
EV: established | Cells process information through networks of interacting genes, proteins and metabolites
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
SRC: Strogatz S.H., Nonlinear Dynamics and Chaos, 2nd edition, Westview Press | secondary | 2015
Q: What does positive feedback enable in cells? | Bistable switches and irreversible decisions.
Q: What are Turing patterns? | Spatial patterns formed by reaction–diffusion of interacting chemicals.
M1#physics-u34-23-q1: The repressilator is a: | Synthetic oscillating gene circuit | Natural repressor protein | Engineered bacterial virus | Type of fluorescence microscope | Three repressors in a loop.
M2#physics-u34-23-q2: Gene expression noise is large because: | Molecules are present in small numbers | Cells are hot compared with their size | DNA molecules are extremely long | Light used to image cells is bright | Stochastic events.

## Statistical physics of living systems
S: Statistical physics helps explain how collective behaviour in biology emerges from many interacting parts: flocks of birds, bacterial colonies, protein folding, neural activity and evolution itself.
LV: Year 3 · Evaluation
O: Describe active matter and the Vicsek model of flocking
O: Explain how kinetic proofreading improves accuracy at an energy cost
O: Discuss the analogy between population genetics and statistical mechanics
PRE: Biological networks
PRE: Phase transitions
H: Active matter
- Systems of self-propelled units (bacteria, cells, birds, molecular motors) driven out of equilibrium.
- Vicsek model: aligning particles form flocks: a non-equilibrium phase transition.
- Motility-induced phase separation; active turbulence in bacterial suspensions.
H: Criticality and collective behaviour
- Bird flocks (starling murmurations) show scale-free correlations.
- Neural avalanches and the critical brain hypothesis.
- Maximum entropy models of neural and protein data.
H: Evolution as physics
P: Population genetics resembles statistical mechanics: selection acts like an energy, genetic drift like temperature, and fitness landscapes like energy landscapes. Mutation–selection balance, evolutionary game theory and phylodynamics of viruses (tracking SARS-CoV-2 variants) use physical methods.
H: Thermodynamic costs
- Cells spend energy to sense accurately, proofread (kinetic proofreading, Hopfield 1974), and keep time.
- Trade-offs between speed, accuracy and dissipation (thermodynamic uncertainty relations).
X: How does kinetic proofreading improve accuracy?
> An energy-consuming delay step gives wrong substrates extra chances to dissociate
> Error rates multiply: e.g. 10^{-2} × 10^{-2} = 10^{-4}
!: Living systems aren't at thermal equilibrium; equilibrium statistical mechanics applies only partly.
T: Active matter | Systems of self-propelled units driven out of equilibrium.
T: Vicsek model | Aligning particles that form flocks in a non-equilibrium phase transition.
T: Kinetic proofreading | An energy-consuming delay step that gives wrong substrates extra chances to dissociate.
SUM: Statistical physics explains how collective behaviour emerges from many interacting parts.
SUM: Selection acts like an energy and genetic drift like temperature in population genetics.
SUM: Living systems aren't at thermal equilibrium, so equilibrium statistical mechanics applies only partly.
EV: established | Collective behaviour in biology emerges from many interacting parts
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
SRC: Phillips R., Kondev J., Theriot J. and Garcia H., Physical Biology of the Cell, 2nd edition, Garland Science | secondary | 2012
Q: What is active matter? | Systems made of self-propelled units that consume energy, showing collective motion.
Q: What is kinetic proofreading? | An energy-consuming mechanism that improves molecular recognition accuracy beyond equilibrium limits.
M1#physics-u34-24-q1: The Vicsek model describes: | Flocking | Crystal growth | Superconductivity | Radioactive decay | Collective motion.
M2#physics-u34-24-q2: In population genetics, genetic drift is analogous to: | Temperature (noise) | Energy (the potential) | Mass (inertia) | Pressure (the force) | Random fluctuations.

## Computational biophysics
S: Computational biophysics uses simulations and data analysis to study biological molecules and systems, from atomic motions of proteins to whole-cell models. It complements experiments and increasingly predicts biology.
LV: Year 3 · Evaluation
O: Describe molecular dynamics, QM/MM, Monte Carlo and continuum methods
O: Calculate the number of time steps needed to simulate protein dynamics
O: Evaluate the challenges of timescale, force field accuracy and validation
PRE: Statistical physics of living systems
H: Methods
- **Molecular dynamics**: atomistic (fs time steps, μs–ms reach with specialised hardware), coarse-grained (Martini).
- **Quantum mechanics/molecular mechanics (QM/MM)**: enzyme reactions (Karplus, Levitt, Warshel, Nobel Chemistry 2013).
- **Monte Carlo** and enhanced sampling (metadynamics, replica exchange).
- **Free energy calculations** for drug binding.
- **Continuum models**: membranes, cells, tissues (finite elements).
- **Systems biology models**: ODEs and stochastic simulations of networks.
H: Machine learning
P: AlphaFold and RoseTTAFold predict protein structures; generative models design new proteins and drugs; ML force fields approach quantum accuracy at classical cost. Combining physics-based and data-driven methods is now standard.
H: Challenges
- Timescale gap: biology spans femtoseconds to years.
- Force field accuracy; validation against experiment.
- Computational cost; reproducibility.
X: How many time steps to simulate 1 ms of protein dynamics at 2 fs per step?
> 10^{-3}/2 × 10^{-15} = 5 × 10^{11} steps: hence specialised supercomputers
!: A simulation is only as reliable as its model; validate against experimental data.
T: Molecular dynamics | Atomistic simulation with femtosecond time steps.
T: QM/MM | Quantum mechanics/molecular mechanics, used for enzyme reactions.
T: Force field | The model of interactions whose accuracy limits simulations.
SUM: Computational biophysics uses simulations and data analysis from atomic motions to whole-cell models.
SUM: Machine learning such as AlphaFold now combines with physics-based methods.
SUM: A simulation is only as reliable as its model, so it must be validated against experimental data.
EV: established | Computational biophysics uses simulations and data analysis to study biological molecules and systems
SRC: Newman M., Computational Physics, CreateSpace | secondary | 2013
SRC: Nelson P., Biological Physics: Energy, Information, Life, W.H. Freeman | secondary | 2004
Q: What is QM/MM? | Treating a reactive region quantum mechanically and the rest with classical force fields.
Q: Why are coarse-grained models used? | They group atoms into larger beads, reaching longer times and sizes.
M1#physics-u34-25-q1: AlphaFold predicts: | Protein structures | Weather | Particle masses | Galaxy shapes | From sequence.
M2#physics-u34-25-q2: The main limitation of atomistic MD is: | Short accessible timescales | Too few atoms | Too slow computers only for gases | Lack of physics | Femtosecond steps.
`;
