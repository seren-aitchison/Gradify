// Unit 23: Nuclear Physics. Format: kit/course/notes.js
export default `
## Nuclear structure
S: The nucleus is a tightly bound cluster of protons and neutrons held together by the strong nuclear force. Its structure, with shells, pairing and collective motions, explains stability, radioactivity and the energy of stars and reactors.
LV: Year 2 · Foundation
O: Use nuclide notation to find the numbers of protons and neutrons
O: Compare the liquid drop, shell and collective models of the nucleus
O: Explain the extra stability given by magic numbers
PRE: Atomic structure
H: Notation
E: ^{A}_{Z}X :: Z protons, N = A − Z neutrons, mass number A
- Isotopes: same Z; isobars: same A; isotones: same N.
- ~3300 known nuclides; ~250 stable.
H: Models
- **Liquid drop**: nucleus as an incompressible charged drop; gives the semi-empirical mass formula, fission.
- **Shell model** (Mayer, Jensen, Nobel 1963): nucleons in orbits with strong spin–orbit coupling; magic numbers 2, 8, 20, 28, 50, 82, 126 give extra stability.
- **Collective model**: deformed nuclei rotate and vibrate (rotational bands).
- **Ab initio**: from nucleon–nucleon forces derived from QCD (chiral effective field theory) for light nuclei.
H: Shapes
P: Most nuclei are slightly deformed (rugby-ball shaped); some are pear-shaped (radium-224, probing symmetry violations); halo nuclei like lithium-11 have neutrons orbiting far outside the core, making them as large as lead nuclei.
X: How many neutrons in ^{238}_{92}U?
> N = 238 − 92 = 146
!: The nucleus isn't a static bag of balls; nucleons move rapidly (~0.25c) in quantum orbits.
T: Magic numbers | Numbers of protons or neutrons (2, 8, 20, 28, 50, 82, 126) giving closed shells and extra stability.
T: Halo nuclei | Nuclei such as lithium-11 whose neutrons orbit far outside the core.
SUM: The nucleus is a tightly bound cluster of protons and neutrons held by the strong nuclear force.
SUM: The liquid-drop model explains fission, while the shell model explains magic numbers.
SUM: Nucleons move rapidly in quantum orbits; the nucleus isn't a static bag of balls.
EV: established | The nucleus is held together by the strong nuclear force
SRC: OpenStax, University Physics Volume 3, section 10.1 "Properties of Nuclei" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-1-properties-of-nuclei
SRC: OpenStax, College Physics 2e, section 31.3 "Substructure of the Nucleus" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-3-substructure-of-the-nucleus
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What are magic numbers? | Numbers of protons or neutrons (2, 8, 20, 28, 50, 82, 126) giving closed shells and extra stability.
Q: Which model explains nuclear fission well? | The liquid-drop model.
M1#physics-u23-01-q1: Doubly magic lead-208 has: | 82 protons and 126 neutrons | 82 neutrons and 126 protons | 126 protons and 82 electrons | 50 protons and 82 neutrons | Both magic.
M2#physics-u23-01-q2: Isotopes have the same: | Number of protons | Number of neutrons | Mass number | Number of nucleons | Same element.

## Protons, neutrons and nucleons
S: Protons and neutrons, together called nucleons, are the building blocks of nuclei. They're nearly identical in mass and strong interaction, differing mainly in charge, and each is made of three quarks.
LV: Year 2 · Foundation
O: Compare the properties of protons and neutrons
O: Explain why a free neutron can decay but a proton can't
O: Describe isospin and the quark content of nucleons
PRE: Nuclear structure
H: Properties
- Proton: +e, 938.27 MeV/c^{2}, spin ½, stable (lifetime > 10^{34} years).
- Neutron: 0, 939.57 MeV/c^{2}, spin ½; free neutrons decay (n → p + e^{−} + ν̄_{e}) with lifetime ~880 s.
- Magnetic moments: proton +2.79 μ_{N}; neutron −1.91 μ_{N} (a neutral particle with a magnetic moment shows internal structure).
- Proton charge radius ~0.84 fm.
H: Quark content
- Proton: uud; neutron: udd.
- Quarks contribute only ~1% of the mass; the rest is energy of the gluon field and quark motion (QCD).
H: Isospin
P: Because the strong force treats protons and neutrons almost identically, Heisenberg introduced isospin: they're two states of one particle, the nucleon. Mirror nuclei (³H and ³He) have nearly identical spectra. The small neutron–proton mass difference (1.29 MeV) comes from quark masses and electromagnetism, and makes hydrogen atoms stable.
H: The neutron lifetime puzzle
- Beam experiments give ~888 s; bottle (trap) experiments ~878 s: an unresolved discrepancy.
X: Why can a free neutron decay but a proton can't (in vacuum)?
> m_{n} > m_{p} + m_{e} (by 0.78 MeV): neutron decay releases energy
> p → n would need energy input
!: Neutrons are stable inside most nuclei, because decay there would leave the nucleus in a higher energy state.
T: Nucleons | Protons and neutrons, the building blocks of nuclei.
T: Isospin | Heisenberg's description of protons and neutrons as two states of one particle, the nucleon.
SUM: Protons and neutrons are nearly identical in mass and strong interaction, differing mainly in charge.
SUM: The proton is uud and the neutron udd, but quarks contribute only about 1% of the mass.
SUM: Free neutrons decay with lifetime about 880 s because m_{n} > m_{p} + m_{e}.
EV: established | Protons and neutrons, together called nucleons, are the building blocks of nuclei
SRC: OpenStax, University Physics Volume 3, section 10.1 "Properties of Nuclei" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-1-properties-of-nuclei
SRC: OpenStax, College Physics 2e, section 31.3 "Substructure of the Nucleus" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-3-substructure-of-the-nucleus
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What is a nucleon? | A proton or neutron.
Q: Why is the neutron's magnetic moment evidence of structure? | A neutral point particle wouldn't have one; it comes from its charged quarks.
M1#physics-u23-02-q1: The neutron's quark content is: | udd | uud | uuu | ddd | Charge 0.
M2#physics-u23-02-q2: The free neutron lifetime is about: | 15 minutes | 1 second | 1 year | 10^{34} years | ~880 s.

## Nuclear size and density
S: Nuclei are a few femtometres across, and their radius grows as the cube root of the number of nucleons. This means all nuclei have roughly the same density, about 2 × 10^{17} kg m^{-3}.
LV: Year 2 · Application
O: Calculate nuclear radius using R = r_{0}A^{1/3}
O: Explain why nuclear density is roughly constant
O: Describe how electron scattering measures nuclear size
PRE: Protons, neutrons and nucleons
H: Radius
E: R = r_{0}A^{1/3}, r_{0} ≈ 1.2 fm
- Measured by electron scattering (diffraction minima), muonic atoms and alpha scattering.
- Charge density roughly constant inside, falling off over a ~2 fm surface (Fermi distribution).
H: Constant density
P: Volume ∝ A, so density is constant: nucleons pack like an incompressible liquid. This saturation reflects the short range of the nuclear force: each nucleon only interacts with its neighbours. Neutron stars are essentially giant nuclei held by gravity, at similar densities.
H: Electron scattering
- Hofstadter (Nobel 1961) used high-energy electrons (λ ~ fm) to map nuclear and proton charge distributions.
- Diffraction-like minima give radii.
X: Radius of ^{208}Pb?
> R = 1.2 × 208^{1/3} = 1.2 × 5.92 = 7.1 fm
!: Nuclear "size" depends on what's probed: charge radius and matter radius can differ (neutron skins in heavy nuclei).
T: Saturation | Each nucleon interacts only with its neighbours, so nucleons pack like an incompressible liquid.
T: Neutron skins | Regions in heavy nuclei where the matter radius exceeds the charge radius.
SUM: Nuclear radius grows as the cube root of the number of nucleons.
SUM: All nuclei have roughly the same density, about 2 × 10^{17} kg m^{-3}.
SUM: Neutron stars are essentially giant nuclei held by gravity at similar densities.
EV: established | The nuclear radius grows as the cube root of the number of nucleons
SRC: OpenStax, University Physics Volume 3, section 10.1 "Properties of Nuclei" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-1-properties-of-nuclei
SRC: OpenStax, College Physics 2e, section 31.3 "Substructure of the Nucleus" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-3-substructure-of-the-nucleus
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: How does nuclear radius depend on mass number? | R = r_{0}A^{1/3}.
Q: Why is nuclear density roughly constant? | The strong force saturates: nucleons interact only with near neighbours, packing like a liquid.
M1#physics-u23-03-q1: A nucleus with 8 times the nucleons has radius: | 2 times larger | 8 times larger | 4 times larger | √8 times larger | Cube root.
M2#physics-u23-03-q2: Nuclear density is about: | 2 × 10^{17} kg m^{-3} | 10^{3} kg m^{-3} | 10^{10} kg m^{-3} | 10^{30} kg m^{-3} | Same for all nuclei.

## Nuclear binding energy
S: Binding energy is the energy needed to pull a nucleus apart into separate protons and neutrons. Its value per nucleon peaks near iron, which is why fusing light nuclei and splitting heavy ones both release energy.
LV: Year 2 · Application
O: Calculate the binding energy of a nucleus from atomic masses
O: Interpret the terms of the semi-empirical mass formula
O: Explain why both fusion and fission release energy using the binding energy curve
PRE: Nuclear size and density
H: Definition
E: B = [Zm_{p} + Nm_{n} − M_{nucleus}]c^{2}
- Per nucleon: ~1.1 MeV (²H), 7.1 MeV (⁴He), 8.8 MeV peak (⁶²Ni, ⁵⁶Fe), ~7.6 MeV (²³⁸U).
H: Semi-empirical mass formula
E: B = a_{V}A − a_{S}A^{2/3} − a_{C}Z(Z − 1)/A^{1/3} − a_{A}(A − 2Z)^{2}/A ± δ
- Volume (+), surface (−), Coulomb (−), asymmetry (−), pairing (±).
- Coefficients (MeV): a_{V} ≈ 15.8, a_{S} ≈ 18.3, a_{C} ≈ 0.71, a_{A} ≈ 23.2.
H: The curve's meaning
P: Light nuclei gain binding by fusing (stars); heavy nuclei gain by splitting (reactors). Iron-56 and nickel-62 are near the peak: stars can't extract energy beyond iron, which triggers the collapse of massive stars into supernovae.
X: Binding energy of ⁴He (M = 4.002 602 u; m_{p} = 1.007 276 u, m_{n} = 1.008 665 u, m_{e} included via atomic masses: use ¹H = 1.007 825 u).
> Δm = 2(1.007 825) + 2(1.008 665) − 4.002 602 = 0.030 378 u
> B = 0.030 378 × 931.5 = 28.3 MeV (7.07 MeV per nucleon)
D: phys-u23-binding-curve
!: Binding energy is energy released when a nucleus forms, so more binding means less mass, not more.
T: Binding energy | The energy needed to pull a nucleus apart into separate protons and neutrons.
T: Semi-empirical mass formula | A formula for binding energy with volume, surface, Coulomb, asymmetry and pairing terms.
SUM: Binding energy per nucleon peaks near iron and nickel.
SUM: Light nuclei gain binding by fusing and heavy nuclei by splitting.
SUM: More binding means less mass, not more.
EV: established | Binding energy per nucleon peaks near iron
SRC: OpenStax, University Physics Volume 3, section 10.2 "Nuclear Binding Energy" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-2-nuclear-binding-energy
SRC: OpenStax, College Physics 2e, section 31.6 "Binding Energy" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-6-binding-energy
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: Where does binding energy per nucleon peak? | Near iron and nickel (A ≈ 56–62).
Q: What do the terms of the semi-empirical mass formula represent? | Volume, surface, Coulomb repulsion, neutron–proton asymmetry and pairing effects.
M1#physics-u23-04-q1: Fission releases energy because: | Products have higher binding energy per nucleon | Neutrons gain mass as they cause the fission | Electrons are released and carry off energy | The total mass of the products increases | Moving towards iron.
M2#physics-u23-04-q2: The Coulomb term reduces binding because: | Protons repel each other | Neutrons attract each other | Electrons screen the nucleus | The nuclear surface is curved | Electrostatic energy.

## Mass defect
S: A nucleus weighs less than the sum of its separate protons and neutrons. The missing mass, the mass defect, is the binding energy divided by c^{2}: direct evidence that E = mc^{2}.
LV: Year 2 · Application
O: Calculate the mass defect and binding energy using 1 u = 931.494 MeV/c^{2}
O: Calculate the Q value of a nuclear reaction from masses
O: Compare energy released per reaction in nuclear and chemical processes
PRE: Nuclear binding energy
H: Calculation
E: Δm = Zm_{p} + Nm_{n} − M_{nucleus}
E: B = Δmc^{2}; 1 u = 931.494 MeV/c^{2}
- Use atomic masses with hydrogen atom masses to account for electrons automatically.
H: Energy released in reactions
E: Q = (Σm_{initial} − Σm_{final})c^{2}
- Positive Q: exothermic (energy released).
- Nuclear reactions release ~MeV per reaction vs ~eV for chemical: ~10^{6} times more energy per kilogram of fuel.
H: Mass measurements
P: Penning traps measure atomic masses to parts in 10^{11}, enough to detect the mass of chemical binding energy and to test E = mc^{2} directly (Rainville et al., 2005: confirmed to 4 parts in 10^{7} by comparing nuclear gamma-ray energies with mass differences).
X: Q of D + T → ⁴He + n (masses 2.014 102, 3.016 049, 4.002 602, 1.008 665 u)?
> Δm = 5.030 151 − 5.011 267 = 0.018 884 u
> Q = 17.6 MeV
D: phys-u23-dt-fusion
!: The mass defect isn't missing matter; the energy was released when the nucleus formed, and mass and energy are equivalent.
T: Mass defect | Δm = Zm_{p} + Nm_{n} − M_{nucleus}, the difference between the mass of separated nucleons and the nucleus.
T: Exothermic | A reaction with positive Q, releasing energy.
SUM: A nucleus weighs less than its separate protons and neutrons by the binding energy divided by c^{2}.
SUM: Nuclear reactions release about 10^{6} times more energy per kilogram than chemical ones.
SUM: The mass defect isn't missing matter; mass and energy are equivalent.
EV: established | A nucleus weighs less than the sum of its separate protons and neutrons
SRC: OpenStax, University Physics Volume 3, section 10.2 "Nuclear Binding Energy" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-2-nuclear-binding-energy
SRC: OpenStax, College Physics 2e, section 31.6 "Binding Energy" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-6-binding-energy
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What is the mass defect? | The difference between the mass of separated nucleons and the nucleus.
Q: How much energy is 1 u? | About 931.5 MeV.
M1#physics-u23-05-q1: The D–T fusion reaction releases about: | 17.6 MeV | 200 MeV | 4 eV | 1 GeV | Fusion Q.
M2#physics-u23-05-q2: Nuclear fuels release ~how many times more energy per kg than chemical? | ~10^{6} | ~10 | ~10^{12} | ~2 | MeV vs eV.

## Nuclear forces
S: The nuclear force binds protons and neutrons despite the electric repulsion of protons. It's very strong at around 1 fm, repulsive at shorter distances and negligible beyond about 3 fm. It's a residual effect of the strong force between quarks.
LV: Year 2 · Foundation
O: Describe the properties of the nuclear force, including range and repulsive core
O: Estimate the range of a force from the mass of the exchanged particle
O: Explain why the nuclear force is a residual strong force
PRE: Nuclear binding energy
H: Properties
- Short range (~1–3 fm); much stronger than electromagnetism at those distances.
- Strongly repulsive core below ~0.5 fm.
- Charge-independent (pp, nn, np similar) to a good approximation.
- Spin-dependent: the deuteron (np) is bound only in the spin-1 state; no bound pp or nn.
- Has a tensor component: the deuteron is slightly non-spherical.
H: Meson exchange
E: range ≈ ħ/(m_{π}c) ≈ 1.4 fm
P: Yukawa (1935) proposed the force is carried by a massive particle; its mass sets the range. The pion (140 MeV), discovered in 1947, fits. Heavier mesons explain the shorter-range repulsion. Today chiral effective field theory derives nuclear forces systematically from QCD's symmetries, and lattice QCD computes them from quarks and gluons.
H: Three-nucleon forces
- Needed to reproduce binding energies of light nuclei and neutron-rich isotopes; important for neutron star matter.
X: Estimate the range of a force carried by a 140 MeV particle.
> r ≈ ħc/(mc^{2}) = 197 MeV fm/140 MeV = 1.4 fm
!: The nuclear force isn't a fundamental force itself; it's the leftover of the strong force between colour-neutral nucleons, like van der Waals forces between neutral molecules.
T: Meson exchange | Yukawa's idea that the nuclear force is carried by a massive particle, the pion, whose mass sets the range.
T: Deuteron | The bound np nucleus, bound only in the spin-1 state and slightly non-spherical.
SUM: The nuclear force is very strong around 1 fm, repulsive at shorter distances and negligible beyond about 3 fm.
SUM: It is roughly charge-independent but spin-dependent, so there is no bound pp or nn.
SUM: It is a residual effect of the strong force between quarks, like van der Waals forces between molecules.
EV: established | The nuclear force binds protons and neutrons despite the electric repulsion of protons
SRC: OpenStax, College Physics 2e, section 31.3 "Substructure of the Nucleus" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-3-substructure-of-the-nucleus
SRC: OpenStax, College Physics 2e, section 33.1 "The Yukawa Particle and the Heisenberg Uncertainty Principle Revisited" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/33-1-the-yukawa-particle-and-the-heisenberg-uncertainty-principle-revisited
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What sets the range of the nuclear force in Yukawa's theory? | The mass of the exchanged particle (pion): r ≈ ħ/(mc).
Q: Why is there no bound diproton? | The nuclear force isn't strong enough in the spin-0 pp state to overcome repulsion and kinetic energy.
M1#physics-u23-06-q1: The nuclear force is: | Short-range and strong | Long-range | Weaker than gravity | Only repulsive | ~fm range.
M2#physics-u23-06-q2: Yukawa predicted which particle? | The pion | The muon | The neutrino | The photon | Meson.

## Nuclear stability
S: Only certain combinations of protons and neutrons are stable. Light stable nuclei have equal numbers; heavier ones need extra neutrons to dilute proton repulsion. Nuclei off this "valley of stability" decay towards it.
LV: Year 2 · Application
O: Describe the band of stable nuclei on the chart of nuclides
O: Predict how a nucleus off the valley of stability decays
O: Explain why heavy stable nuclei have extra neutrons
PRE: Nuclear forces
H: The chart of nuclides
- Plot N against Z: stable nuclei form a band, N ≈ Z for light, N ≈ 1.5Z for heavy (Pb: 82 protons, 126 neutrons).
- Neutron-rich nuclei undergo β^{−} decay; proton-rich undergo β^{+} or electron capture; very heavy ones alpha decay or fission.
- No stable nuclei beyond lead/bismuth (Bi-209 decays with half-life 2 × 10^{19} years).
H: Factors
- Pairing: even–even nuclei are most numerous stable (~150); odd–odd stable only for light (²H, ⁶Li, ¹⁰B, ¹⁴N).
- Magic numbers give extra stability: tin (Z = 50) has ten stable isotopes.
- Drip lines: limits beyond which nucleons are unbound.
H: Island of stability
P: Theory predicts superheavy nuclei near Z ≈ 114–120, N ≈ 184 may be relatively long-lived due to shell closures. Elements up to Z = 118 (oganesson) have been made, with half-lives of milliseconds; reaching the island needs more neutron-rich beams.
X: Is carbon-14 (6p, 8n) stable? Which way does it decay?
> Too many neutrons for its Z
> β^{−} decay to nitrogen-14 (half-life 5730 years)
!: "Stable" means no observed decay; some long-lived nuclei (like bismuth-209) were once thought stable.
T: Valley of stability | The band of stable nuclei on a plot of N against Z, towards which other nuclei decay.
T: Drip lines | Limits beyond which nucleons are unbound.
SUM: Light stable nuclei have N ≈ Z, while heavy ones need extra neutrons to dilute proton repulsion.
SUM: Neutron-rich nuclei β^{−} decay and proton-rich nuclei β^{+} decay or capture electrons.
SUM: Pairing and magic numbers give extra stability.
EV: established | Heavier stable nuclei need extra neutrons to dilute proton repulsion
SRC: OpenStax, University Physics Volume 3, section 10.1 "Properties of Nuclei" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-1-properties-of-nuclei
SRC: OpenStax, College Physics 2e, section 31.3 "Substructure of the Nucleus" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-3-substructure-of-the-nucleus
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: Why do heavy stable nuclei have more neutrons than protons? | Extra neutrons add nuclear binding without adding Coulomb repulsion.
Q: How do neutron-rich nuclei decay? | By β^{−} decay, turning a neutron into a proton.
M1#physics-u23-07-q1: The heaviest element with a practically stable isotope is: | Lead | Uranium | Iron | Bismuth (very long-lived) | Pb-208.
M2#physics-u23-07-q2: The island of stability is predicted near: | Z ≈ 114–120, N ≈ 184 | Z ≈ 26, N ≈ 30 (iron) | Z ≈ 2, N ≈ 2 (helium) | Z ≈ 82, N ≈ 126 (lead) | Superheavy shell closures.

## Radioactive decay
S: Unstable nuclei spontaneously transform into more stable ones, emitting radiation. Each nucleus decays randomly, but large numbers follow a precise exponential law, characterised by a half-life.
LV: Year 2 · Application
O: State the radioactive decay law N = N_{0}e^{−λt}
O: Calculate activity from the number of atoms and half-life
O: Explain why the decay of a single nucleus is random
PRE: Nuclear stability
H: The decay law
E: dN/dt = −λN ⇒ N = N_{0}e^{−λt}
E: A = λN :: activity (becquerel, Bq = decays per second)
E: t_{1/2} = ln 2/λ; τ = 1/λ :: half-life and mean lifetime
- 1 curie = 3.7 × 10^{10} Bq (activity of 1 g of radium).
H: Randomness
P: The decay of any individual nucleus is unpredictable; quantum mechanics gives only a probability per unit time, independent of age, temperature, pressure or chemistry (except electron capture, which changes slightly with chemical environment). Counts follow Poisson statistics.
H: Half-lives span huge ranges
- Polonium-212: 0.3 μs; carbon-14: 5730 y; uranium-238: 4.5 × 10^{9} y; tellurium-128: ~2 × 10^{24} y.
X: A sample has 8 × 10^{12} atoms of iodine-131 (t_{1/2} = 8.0 days). Activity?
> λ = 0.693/(8 × 86 400) = 1.0 × 10^{-6} s^{-1}
> A = 8 × 10^{6} Bq
!: After two half-lives, a quarter remains, not none: decay never reaches exactly zero for large samples.
P: **Investigate with the lab.** Run the same settings twice: the curves differ, but the half-life doesn't. Then run it with only 20 nuclei.
IX: decay
T: Activity | A = λN, measured in becquerels (decays per second).
T: Half-life | t_{1/2} = ln 2/λ, the time for half the nuclei to decay.
SUM: Each nucleus decays randomly, but large numbers follow an exponential law.
SUM: Decay probability is independent of age, temperature, pressure or chemistry, except slightly for electron capture.
SUM: Half-lives span huge ranges, from polonium-212's 0.3 μs to uranium-238's 4.5 × 10^{9} years.
EV: established | Large numbers of decaying nuclei follow a precise exponential law
SRC: OpenStax, University Physics Volume 3, section 10.3 "Radioactive Decay" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-3-radioactive-decay
SRC: OpenStax, College Physics 2e, section 31.1 "Nuclear Radioactivity" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-1-nuclear-radioactivity
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: State the radioactive decay law. | N = N_{0}e^{−λt}.
Q: How is half-life related to the decay constant? | t_{1/2} = ln 2/λ.
M1#physics-u23-08-q1: After 3 half-lives, the fraction remaining is: | 1/8 | 1/3 | 1/6 | 1/9 | (1/2)^{3}.
M2#physics-u23-08-q2: Heating a radioactive sample changes its half-life: | Essentially not at all | By doubling it | By halving it | Dramatically, by orders of magnitude | Nuclear processes are insensitive.
M2#physics-u23-08-q3: Why is radioactive decay described as random? | We can't predict when a particular nucleus will decay | Every nucleus decays at the same moment | The half-life changes from one run to the next | Decay depends on temperature | Only the probability per unit time is fixed; individual decays are unpredictable.

## Alpha, beta and gamma decay
S: The three classic types of radioactive decay emit helium nuclei (alpha), electrons or positrons (beta) or high-energy photons (gamma). They differ in what changes in the nucleus, in their energies and in how penetrating they are.
LV: Year 2 · Application
O: Describe the changes to Z and A in alpha, beta and gamma decay
O: Explain why beta decay needs a neutrino
O: Compare the penetration and ionisation of alpha, beta and gamma radiation
PRE: Radioactive decay
H: Alpha decay
E: ^{A}_{Z}X → ^{A−4}_{Z−2}Y + ^{4}_{2}He
- Heavy nuclei; discrete energies 4–9 MeV; stopped by paper or a few cm of air; highly ionising.
- Quantum tunnelling through the Coulomb barrier.
H: Beta decay
E: n → p + e^{−} + ν̄_{e} :: β^{−}
E: p → n + e^{+} + ν_{e} :: β^{+} (in nuclei)
- Electron capture: p + e^{−} → n + ν_{e}.
- Continuous electron energy spectrum: the missing energy led Pauli to propose the neutrino (1930).
- Weak interaction; stopped by a few mm of aluminium.
H: Gamma decay
- Nucleus drops between energy levels, emitting a photon (keV–MeV); Z and A unchanged.
- Usually follows alpha or beta decay; metastable states (technetium-99m, 6 h) are medically valuable.
- Highly penetrating: needs lead or concrete.
X: Radium-226 alpha decays. Product?
> ^{226}_{88}Ra → ^{222}_{86}Rn + ^{4}_{2}He: radon-222, a radioactive gas
D: phys-u23-radium-alpha
!: Gamma rays carry no charge and no mass number change; they don't change the element.
P: **Investigate with the lab.** Watch the nuclei change as they decay and note that each decay emits radiation from the nucleus.
IX: decay
T: Electron capture | p + e^{−} → n + ν_{e}, an alternative to β^{+} decay.
T: Metastable | A long-lived excited nuclear state such as technetium-99m, valuable in medicine.
SUM: Alpha decay emits helium nuclei by tunnelling, beta decay electrons or positrons, and gamma decay photons.
SUM: The continuous beta energy spectrum led Pauli to propose the neutrino.
SUM: Gamma rays don't change the element: Z and A are unchanged.
EV: established | Alpha decay emits helium nuclei, beta decay electrons or positrons, gamma decay high-energy photons
SRC: OpenStax, University Physics Volume 3, section 10.3 "Radioactive Decay" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-3-radioactive-decay
SRC: OpenStax, College Physics 2e, section 31.4 "Nuclear Decay and Conservation Laws" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-4-nuclear-decay-and-conservation-laws
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: Why does beta decay need a neutrino? | Electron energies are continuous; a third particle must carry the missing energy and momentum.
Q: What stops alpha particles? | Paper, skin or a few centimetres of air.
M1#physics-u23-09-q1: In β^{−} decay, Z: | Increases by 1 | Decreases by 1 | Stays the same | Decreases by 2 | n → p.
M2#physics-u23-09-q2: Technetium-99m is useful in medicine because it: | Emits gamma rays with a short half-life | Emits alpha particles that kill tumours | Is stable, so it gives no dose at all | Emits neutrons that image soft tissue | 140 keV gamma, 6 h.
M2#physics-u23-09-q3: Which type of decay doesn't change the proton number? | Gamma decay | Alpha decay | Beta-minus decay | Beta-plus decay | Gamma emission releases energy without changing the nucleus's composition.

## Decay chains and half-life
S: Many radioactive nuclei decay into products that are themselves radioactive, forming decay chains that end at a stable isotope. Their behaviour depends on the relative half-lives and enables radiometric dating of rocks, bones and the Earth itself.
LV: Year 2 · Application
O: Describe natural decay series ending in stable lead isotopes
O: Distinguish secular and transient equilibrium
O: Calculate the age of a rock using radiometric dating
PRE: Alpha, beta and gamma decay
H: Natural decay series
- Uranium-238 → … → lead-206 (14 steps, including radium-226, radon-222).
- Uranium-235 → lead-207; thorium-232 → lead-208.
- Neptunium series (extinct in nature).
H: Equilibrium
E: dN_{2}/dt = λ_{1}N_{1} − λ_{2}N_{2}
- **Secular equilibrium** (t_{1/2,parent} ≫ daughter's): activities equal: A_{1} = A_{2}.
- **Transient equilibrium**: parent somewhat longer-lived; daughter activity tracks parent's.
- Medical generators: molybdenum-99 (66 h) → technetium-99m (6 h), "milked" daily.
H: Radiometric dating
E: t = (1/λ) ln(1 + D/P) :: daughter D, parent P
- Carbon-14 (up to ~50 000 years).
- Potassium–argon, uranium–lead (zircons up to 4.4 billion years old), rubidium–strontium.
- Isochron methods remove the need to know initial daughter amounts.
X: A rock has equal numbers of ²³⁸U and its final daughter ²⁰⁶Pb (none initially). Age?
> D/P = 1 ⇒ t = t_{1/2} = 4.5 × 10^{9} years
D: phys-u23-uranium-lead
!: Carbon dating assumes a known initial ¹⁴C level; calibration curves (tree rings, corals) correct for its variations.
P: **Investigate with the lab.** Mark the moment half the nuclei are left, then run the decay chain and watch the daughter build up, peak and decay away.
IX: decay
T: Secular equilibrium | When a long-lived parent and short-lived daughter have equal activities.
T: Isochron | A dating method that removes the need to know initial daughter amounts.
SUM: Many radioactive nuclei decay into radioactive products, forming chains that end at a stable isotope.
SUM: Radiometric dating uses parent and daughter ratios, t = (1/λ) ln(1 + D/P).
SUM: Carbon dating assumes a known initial ¹⁴C level, corrected by calibration curves.
EV: established | Decay chains end at a stable isotope
SRC: OpenStax, College Physics 2e, section 31.5 "Half-Life and Activity" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-5-half-life-and-activity
SRC: OpenStax, University Physics Volume 3, section 10.3 "Radioactive Decay" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-3-radioactive-decay
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What is secular equilibrium? | When a long-lived parent and short-lived daughter have equal activities.
Q: Why is uranium–lead dating so reliable? | Two independent decay chains (U-238 and U-235) cross-check ages, and zircons exclude initial lead.
M1#physics-u23-10-q1: Carbon-14 dating works up to about: | 50 000 years | 5 billion years | 100 years | 1 million years | ~10 half-lives.
M2#physics-u23-10-q2: A Tc-99m generator relies on: | The decay of Mo-99 parent | Fission | Neutron capture in the hospital | Alpha decay | Transient equilibrium.
M2#physics-u23-10-q3: A sample has a half-life of 2 hours. What fraction remains after 6 hours? | One eighth | One sixth | One third | One quarter | Six hours is three half-lives: ½ × ½ × ½ = ⅛.

## Nuclear reaction equations
S: Nuclear reactions are written like chemical equations, but must conserve mass number, charge, energy and momentum. Balancing them predicts products, and mass differences give the energy released.
LV: Year 2 · Application
O: Apply conservation of nucleon number and charge to complete nuclear reaction equations
O: Calculate the Q-value and threshold energy of a reaction
O: Describe historic reactions such as Rutherford's first artificial transmutation
PRE: Mass defect
H: Conservation rules
- Total A (nucleon number) conserved.
- Total Z (charge) conserved.
- Lepton number and baryon number conserved.
- Mass–energy and momentum conserved.
H: Notation
E: a + X → Y + b, or X(a, b)Y
- E.g. ^{14}N(α, p)^{17}O: Rutherford's first artificial transmutation (1919).
- ^{9}Be(α, n)^{12}C: Chadwick's discovery of the neutron (1932).
H: Q-value and thresholds
E: Q = (m_{a} + m_{X} − m_{Y} − m_{b})c^{2}
E: E_{th} = −Q(1 + m_{a}/m_{X}) :: threshold for endothermic reactions (non-relativistic)
- Exothermic (Q > 0) reactions can occur at low energy (if Coulomb barriers allow).
X: Complete: ^{235}_{92}U + ^{1}_{0}n → ^{141}_{56}Ba + ^{92}_{36}Kr + ?
> A: 236 = 141 + 92 + 3; Z: 92 = 56 + 36 + 0
> 3 neutrons
D: phys-u23-fission-reaction
!: Particles' kinetic energies count in energy conservation; mass number and charge balancing alone don't guarantee a reaction is energetically possible.
T: Q-value | Q = (m_{a} + m_{X} − m_{Y} − m_{b})c^{2}, the energy released by a reaction.
T: Threshold | The minimum energy E_{th} = −Q(1 + m_{a}/m_{X}) for an endothermic reaction.
SUM: Nuclear reactions conserve mass number, charge, energy, momentum, and lepton and baryon numbers.
SUM: Mass differences give the energy released.
SUM: Balancing A and Z alone doesn't guarantee a reaction is energetically possible.
EV: established | Nuclear reactions must conserve mass number, charge, energy and momentum
SRC: OpenStax, University Physics Volume 3, section 10.4 "Nuclear Reactions" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-4-nuclear-reactions
SRC: OpenStax, College Physics 2e, section 31.4 "Nuclear Decay and Conservation Laws" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-4-nuclear-decay-and-conservation-laws
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What must be conserved in a nuclear reaction equation? | Nucleon number, charge, energy, momentum (and lepton and baryon numbers).
Q: What was Rutherford's first artificial transmutation? | Nitrogen-14 bombarded by alphas producing oxygen-17 and a proton.
M1#physics-u23-11-q1: ^{27}Al(n, α)? produces: | ^{24}Na | ^{24}Mg | ^{28}Al | ^{23}Ne | A: 27 + 1 − 4 = 24; Z: 13 − 2 = 11.
M2#physics-u23-11-q2: A reaction with Q < 0: | Needs a minimum kinetic energy to occur | Releases energy as kinetic energy of products | Is impossible at any bombarding energy | Has no products other than gamma rays | Endothermic threshold.

## Nuclear cross-sections
S: A cross-section measures how likely a nuclear reaction is, expressed as an effective target area. Cross-sections vary enormously with energy and determine reactor design, shielding and astrophysical reaction rates.
LV: Year 2 · Application
O: Use R = σΦN to calculate reaction rates
O: Explain the 1/v law and resonances in neutron cross-sections
O: Calculate a mean free path from cross-section and number density
PRE: Nuclear reaction equations
H: Definition
E: R = σΦN :: reaction rate = cross-section × flux × number of targets
E: 1 barn = 10^{-28} m^{2}
- Geometric size of a heavy nucleus ~2 barns.
- Differential cross-section dσ/dΩ: angular distribution.
H: Energy dependence
- **1/v law**: neutron absorption cross-sections often ∝ 1/v at low energies (slow neutrons linger near nuclei).
- **Resonances**: sharp peaks when energy matches a compound-nucleus level (Breit–Wigner shape).
- Thermal neutron capture: cadmium-113 ~20 000 b, boron-10 3840 b, xenon-135 ~2.6 million b (a reactor poison).
- U-235 thermal fission: 585 b; fast fission: ~1 b.
H: Attenuation
E: I = I_{0}e^{−nσx}; mean free path λ = 1/(nσ)
X: Thermal neutrons in water (hydrogen n = 6.7 × 10^{28} m^{-3}, σ_{capture} = 0.33 b). Mean free path for capture?
> λ = 1/(6.7 × 10^{28} × 3.3 × 10^{-29}) = 0.45 m
!: A cross-section isn't the physical size of the nucleus; quantum effects make it much larger or smaller depending on energy.
T: Barn | A unit of cross-section, 10^{-28} m^{2}.
T: Resonances | Sharp peaks in cross-section when energy matches a compound-nucleus level.
SUM: A cross-section measures how likely a reaction is as an effective target area.
SUM: Slow neutrons linger near nuclei, so absorption cross-sections often follow a 1/v law.
SUM: A cross-section isn't the physical size of the nucleus.
EV: established | A cross-section measures how likely a nuclear reaction is, expressed as an effective target area
SRC: OpenStax, University Physics Volume 3, section 10.4 "Nuclear Reactions" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-4-nuclear-reactions
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What is a barn? | A unit of cross-section, 10^{-28} m^{2}.
Q: Why do slow neutrons often have larger absorption cross-sections? | They spend more time near the nucleus (1/v law).
M1#physics-u23-12-q1: Xenon-135 matters in reactors because: | Its huge neutron absorption cross-section poisons the chain reaction | It is a fissile fuel that adds to the chain reaction at high power | It moderates neutrons, slowing them down so that they cause fission | It is stable and inert, so it builds up as harmless waste in the fuel | Reactor poison.
M2#physics-u23-12-q2: Reaction rate is proportional to: | Cross-section × flux × number of targets | Mass of the target material only | Temperature of the target material only | The half-life of the reaction products | R = σΦN.

## Nuclear scattering
S: Scattering particles off nuclei reveals nuclear sizes, shapes, forces and excited states. Elastic scattering maps the nucleus's shape; inelastic scattering excites it, and knockout reactions probe individual nucleons.
LV: Year 2 · Application
O: Compare the types of nuclear scattering and what each reveals
O: Explain how form factors give the charge distribution
O: Estimate the energy of electrons with a de Broglie wavelength of about 1 fm
PRE: Nuclear cross-sections
PRE: Rutherford scattering
H: Types
- **Rutherford (Coulomb)**: low-energy charged particles; deviations show nuclear size.
- **Elastic electron scattering**: charge distributions (form factors).
- **Neutron scattering**: no Coulomb barrier; probes nuclear potential; resonances.
- **Inelastic**: excites nuclear levels; energy loss spectrum shows excited states.
- **Deep inelastic**: high-energy electrons scatter off quarks inside nucleons.
H: Optical model
P: The nucleus acts like a cloudy crystal ball for incoming particles: a complex potential where the real part refracts and the imaginary part absorbs (removing flux into reactions). It fits elastic scattering data across many nuclei and energies.
H: Form factors
E: dσ/dΩ = (dσ/dΩ)_{point}|F(q)|^{2}
- F(q) is the Fourier transform of the charge distribution; diffraction minima give the radius.
X: Electrons of what energy have a de Broglie wavelength ~ 1 fm?
> λ = hc/E for relativistic electrons: E = 1240 MeV fm/1 fm ≈ 1.2 GeV
!: To see small structures you need short wavelengths, so high energies: nuclear physics needs MeV–GeV probes.
T: Form factors | F(q), the Fourier transform of the charge distribution, which modifies point scattering.
T: Optical model | Treating the nucleus as a complex potential that refracts and absorbs incoming particles.
SUM: Elastic scattering maps nuclear shape, inelastic scattering excites it, and knockout reactions probe nucleons.
SUM: Neutrons have no Coulomb barrier, so they probe the nuclear potential directly.
SUM: Seeing small structures needs short wavelengths, so MeV–GeV probes.
EV: established | Scattering particles off nuclei reveals nuclear sizes, shapes, forces and excited states
SRC: OpenStax, College Physics 2e, section 30.2 "Discovery of the Parts of the Atom: Electrons and Nuclei" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/30-2-discovery-of-the-parts-of-the-atom-electrons-and-nuclei
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What does the form factor reveal? | The spatial distribution of charge inside a nucleus (its Fourier transform).
Q: Why are neutrons good probes of nuclei? | They have no charge, so no Coulomb barrier.
M1#physics-u23-13-q1: Electron scattering is good for measuring: | Charge distributions | Neutron spin states | Nuclear half-lives | Fission product yields | Electromagnetic probe.
M2#physics-u23-13-q2: In the optical model, absorption represents: | Flux lost to reactions | Absorption of visible light | Electron capture by the nucleus | Emission of gamma rays | Imaginary potential.

## Nuclear fission
S: In fission, a heavy nucleus such as uranium-235 splits into two medium nuclei plus neutrons, releasing about 200 MeV. The extra neutrons can trigger further fissions, enabling reactors and nuclear weapons.
LV: Year 2 · Application
O: Describe the fission of uranium-235 by a thermal neutron
O: Explain fission using the liquid-drop model
O: Calculate the energy from fissioning a mass of uranium-235
PRE: Nuclear binding energy
H: The process
- U-235 absorbs a thermal neutron → U-236* (excited) → deforms → splits.
- Fragments typically asymmetric (masses ~95 and ~140).
- 2–3 prompt neutrons per fission; ~0.65% delayed neutrons (from fragment decays) make reactors controllable.
- Energy: ~165 MeV fragment kinetic energy, plus gammas, betas, neutrinos: ~200 MeV total.
H: Liquid-drop explanation
P: Deforming a heavy nucleus increases surface energy but decreases Coulomb energy. When Z^{2}/A is large enough, the fission barrier (~6 MeV) can be overcome by the binding energy released when a neutron is absorbed. U-235 (odd N) gains extra pairing energy on absorbing a neutron, so slow neutrons suffice; U-238 needs fast neutrons.
H: Discovery
- Hahn and Strassmann (1938) found barium from uranium bombarded with neutrons; Meitner and Frisch explained it as fission (1939).
X: Energy from fissioning 1 kg of U-235?
> Atoms = 1000/235 × 6.02 × 10^{23} = 2.56 × 10^{24}
> E = 2.56 × 10^{24} × 200 MeV × 1.6 × 10^{-13} J/MeV = 8.2 × 10^{13} J: about 20 kilotons of TNT
!: Fission fragments are neutron-rich and highly radioactive; that's the origin of most nuclear waste.
T: Fission barrier | An energy barrier of about 6 MeV that must be overcome for a heavy nucleus to split.
T: Delayed neutrons | About 0.65% of fission neutrons, from fragment decays, which make reactors controllable.
SUM: A heavy nucleus such as uranium-235 splits into two medium nuclei plus 2–3 neutrons, releasing about 200 MeV.
SUM: U-235 gains extra pairing energy on absorbing a neutron, so slow neutrons suffice.
SUM: Fission fragments are neutron-rich and highly radioactive, the origin of most nuclear waste.
EV: established | A heavy nucleus such as uranium-235 splits into two medium nuclei plus neutrons, releasing about 200 MeV
SRC: OpenStax, University Physics Volume 3, section 10.5 "Fission" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-5-fission
SRC: OpenStax, College Physics 2e, section 32.6 "Fission" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-6-fission
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: Why does U-235 fission with slow neutrons but U-238 doesn't? | U-235 gains extra pairing energy on absorbing a neutron, exceeding its fission barrier.
Q: Why are delayed neutrons important? | They slow the reactor's response enough to make it controllable.
M1#physics-u23-14-q1: Energy released per U-235 fission is about: | 200 MeV | 17.6 MeV | 2 MeV | 1 GeV | Typical.
M2#physics-u23-14-q2: Who explained fission theoretically? | Meitner and Frisch | Hahn and Strassmann | Fermi and Segrè | Bohr and Wheeler | 1939.

## Nuclear fusion
S: Fusion joins light nuclei into heavier ones, releasing energy because the products are more tightly bound. It powers the Sun and stars and could provide abundant clean energy on Earth, if the plasma can be confined long enough.
LV: Year 2 · Application
O: Describe the main fusion reactions in reactors and the Sun
O: Explain how nuclei overcome the Coulomb barrier in the Sun
O: State the Lawson criterion for fusion ignition
PRE: Nuclear binding energy
PRE: Quantum tunnelling
H: Reactions
E: D + T → ⁴He (3.5 MeV) + n (14.1 MeV) :: easiest for reactors
E: D + D → ³He + n or T + p
E: 4p → ⁴He + 2e^{+} + 2ν_{e} + 26.7 MeV :: Sun (pp chain)
H: The Coulomb barrier
- Nuclei must get within ~fm despite repulsion (~0.4 MeV for D–T).
- Thermal energies in the Sun's core (~1.3 keV) are far below; quantum tunnelling and the high-energy tail make it work (Gamow peak).
- Fusion reactors need ~100–150 million K.
H: Lawson criterion
E: nτ_{E}T ≳ 3 × 10^{21} keV s m^{-3} :: ignition for D–T
- **Magnetic confinement**: tokamaks (ITER), stellarators (Wendelstein 7-X).
- **Inertial confinement**: lasers compress fuel pellets; NIF achieved ignition (more fusion energy out than laser energy in) in December 2022.
X: What fraction of D–T fusion energy goes to the neutron, and why?
> Momentum conservation: lighter particle gets more energy
> E_{n}/E_{α} = m_{α}/m_{n} ≈ 4: 14.1 of 17.6 MeV (80%)
!: Fusion in stars is slow precisely because it relies on rare tunnelling; that's why the Sun lasts 10 billion years.
T: Lawson criterion | The minimum product of density, confinement time and temperature needed for fusion ignition.
T: Tokamaks | Magnetic confinement devices such as ITER.
SUM: Fusion joins light nuclei, releasing energy because the products are more tightly bound.
SUM: Quantum tunnelling and the high-energy tail let nuclei overcome the Coulomb barrier.
SUM: NIF achieved ignition in December 2022 using inertial confinement.
EV: established | Fusion joins light nuclei into heavier ones, releasing energy because the products are more tightly bound
SRC: OpenStax, University Physics Volume 3, section 10.6 "Nuclear Fusion" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-6-nuclear-fusion
SRC: OpenStax, College Physics 2e, section 32.5 "Fusion" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-5-fusion
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What is the Lawson criterion? | The minimum product of density, confinement time and temperature needed for fusion ignition.
Q: How do nuclei in the Sun overcome the Coulomb barrier? | Quantum tunnelling, aided by the high-energy tail of the Maxwell distribution.
M1#physics-u23-15-q1: The easiest fusion reaction for power plants is: | D–T | p–p | D–D | He–He | Highest cross-section at lower T.
M2#physics-u23-15-q2: NIF achieved ignition in: | 2022 | 1958 | 2005 | 2035 | December 2022.

## Chain reactions
S: In a chain reaction, each fission releases neutrons that cause more fissions. Whether the chain dies out, stays steady or grows depends on the multiplication factor k, which reactors keep exactly at 1.
LV: Year 2 · Application
O: Explain the meaning of the multiplication factor k
O: Describe the four-factor formula and critical mass
O: Explain why delayed neutrons are essential for reactor control
PRE: Nuclear fission
H: Multiplication factor
E: k = neutrons in one generation/neutrons in the previous
- k < 1: subcritical; k = 1: critical (steady); k > 1: supercritical.
E: k_{∞} = ηfpε :: four-factor formula (infinite medium)
- η: neutrons per absorption in fuel; f: thermal utilisation; p: resonance escape; ε: fast fission factor.
- Finite reactors: k_{eff} = k_{∞} × non-leakage probability.
H: Critical mass
- Minimum mass for k_{eff} = 1: depends on shape, density, enrichment, reflectors.
- Bare sphere of U-235 ~52 kg; Pu-239 ~10 kg; less with reflectors or compression.
H: Reactor control
P: Prompt neutron generation times are ~10^{-4} s in thermal reactors, too fast to control. Delayed neutrons (from fission products, seconds to a minute) extend the effective generation time, so reactors are operated "delayed critical" and controlled by rods and boron. Prompt criticality causes rapid power excursions (as at Chernobyl).
X: A reactor with k = 1.001 and effective generation time 0.1 s. How fast does power grow?
> Growth per second: (1.001)^{10} ≈ 1.01: 1% per second, controllable
D: phys-u23-reactor-growth
!: A critical reactor (k = 1) isn't dangerous; it simply means a steady chain reaction.
T: Multiplication factor | k, the ratio of neutrons in one generation to those in the previous.
T: Critical mass | The minimum mass for k_{eff} = 1, depending on shape, density, enrichment and reflectors.
SUM: A chain reaction dies out for k < 1, is steady at k = 1 and grows for k > 1.
SUM: Delayed neutrons extend the effective generation time so reactors can be controlled.
SUM: A critical reactor isn't dangerous; it simply means a steady chain reaction.
EV: established | Whether the chain dies out, stays steady or grows depends on the multiplication factor k
SRC: OpenStax, University Physics Volume 3, section 10.5 "Fission" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-5-fission
SRC: OpenStax, College Physics 2e, section 32.6 "Fission" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-6-fission
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What does k = 1 mean? | Each generation has the same number of neutrons: a steady chain reaction.
Q: Why are delayed neutrons essential for reactor control? | They lengthen the effective generation time from ~0.1 ms to ~0.1 s.
M1#physics-u23-16-q1: A subcritical assembly has: | k < 1 | k = 1 | k > 1 | k = 0 | Dies out.
M2#physics-u23-16-q2: Neutron reflectors reduce critical mass by: | Returning escaping neutrons | Absorbing excess neutrons | Heating the fuel further | Adding more fissile fuel | Less leakage.

## Nuclear reactors
S: A nuclear reactor sustains a controlled fission chain reaction, using the heat to make steam and generate electricity. Its core contains fuel, a moderator, control rods and coolant, surrounded by shielding and containment.
LV: Year 2 · Application
O: Describe the components of a reactor core
O: Compare reactor types including PWR, BWR, CANDU and fast breeders
O: Calculate fissions per second from a reactor's power
PRE: Chain reactions
H: Components
- **Fuel**: uranium oxide enriched to 3–5% U-235 (or natural uranium in CANDU; MOX).
- **Moderator**: slows neutrons (water, heavy water, graphite).
- **Control rods**: absorb neutrons (boron carbide, cadmium, hafnium).
- **Coolant**: removes heat (water, CO_{2}, liquid sodium, helium, molten salt).
- **Containment**: steel and concrete structures.
H: Reactor types
- **PWR**: pressurised water (most common); secondary loop makes steam.
- **BWR**: water boils in the core.
- **CANDU**: heavy water, natural uranium.
- **Fast breeders**: no moderator; convert U-238 into Pu-239.
- **Generation IV and SMRs**: molten salt, high-temperature gas, small modular designs.
H: Safety
P: Reactors are designed with negative temperature coefficients: heating reduces reactivity. Decay heat (~7% of power just after shutdown, falling over days) must always be removed; losing cooling caused Three Mile Island (1979) and Fukushima (2011). Chernobyl (1986) combined a positive void coefficient with unsafe testing.
X: A 1 GW(e) reactor at 33% efficiency. Fissions per second?
> Thermal power 3 GW = 3 × 10^{9} J s^{-1}
> 200 MeV = 3.2 × 10^{-11} J ⇒ 9.4 × 10^{19} fissions per second
!: A reactor can't explode like a nuclear bomb; fuel enrichment is far too low. The hazards are overheating, steam or hydrogen explosions and radioactive release.
T: Moderator | Material that slows fast neutrons to thermal energies where U-235 fission is likely.
T: Decay heat | Heat from radioactive fission products, about 7% of power just after shutdown.
SUM: A reactor sustains a controlled fission chain reaction, using the heat to generate electricity.
SUM: Negative temperature coefficients make heating reduce reactivity.
SUM: Cooling must continue after shutdown to remove decay heat.
EV: established | A nuclear reactor sustains a controlled fission chain reaction
SRC: OpenStax, University Physics Volume 3, section 10.5 "Fission" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-5-fission
SRC: OpenStax, College Physics 2e, section 32.6 "Fission" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-6-fission
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What does a moderator do? | Slows fast neutrons to thermal energies where U-235 fission is likely.
Q: Why must cooling continue after shutdown? | Radioactive fission products keep producing decay heat.
M1#physics-u23-17-q1: Most commercial reactors are: | Pressurised water reactors | Fast breeder reactors | Fusion reactors | Molten salt reactors | PWRs.
M2#physics-u23-17-q2: Control rods contain: | Neutron absorbers like boron | Enriched uranium-235 fuel | Light water as a moderator | Graphite as a moderator | Absorb neutrons.

## Neutron moderation
S: Fission neutrons are born fast (~2 MeV) but U-235 fissions far more readily with slow (thermal, ~0.025 eV) neutrons. A moderator slows them through elastic collisions with light nuclei.
LV: Year 2 · Application
O: Calculate the number of collisions needed to thermalise a neutron
O: Compare light water, heavy water and graphite as moderators
O: Explain why heavy nuclei make poor moderators
PRE: Nuclear reactors
H: Physics of slowing
E: average logarithmic energy loss per collision: ξ ≈ 2/(A + 2/3)
E: collisions to thermalise ≈ ln(2 MeV/0.025 eV)/ξ = 18.2/ξ
- Hydrogen (A = 1): ξ = 1: ~18 collisions.
- Deuterium: ~25; carbon: ~115; uranium: ~2000 (useless).
H: Moderating ratio
- A good moderator must slow neutrons (high ξΣ_{s}) without absorbing them (low Σ_{a}).
- Light water: excellent slowing but absorbs (needs enriched fuel).
- Heavy water: excellent ratio; allows natural uranium.
- Graphite: low absorption, large size needed; fire risk.
H: Thermal neutrons
P: Thermalised neutrons follow a Maxwell distribution at the moderator temperature (most probable speed ~2200 m s^{-1} at 20 °C). Their wavelengths (~0.18 nm) suit diffraction: research reactors provide neutron beams for materials science.
X: Maximum fractional energy a neutron can lose hitting a carbon-12 nucleus head-on?
> Energy remaining ratio α = ((A − 1)/(A + 1))^{2} = (11/13)^{2} = 0.716
> Maximum loss 28%
!: Heavy nuclei make poor moderators: a neutron bounces off them like a ball off a wall, losing little energy.
T: Thermal neutrons | Neutrons slowed to about 0.025 eV, following a Maxwell distribution at the moderator temperature.
T: Moderating ratio | A measure of how well a moderator slows neutrons without absorbing them.
SUM: A moderator slows fast fission neutrons through elastic collisions with light nuclei.
SUM: Hydrogen thermalises neutrons in about 18 collisions, carbon in about 115.
SUM: Heavy water allows natural uranium because it absorbs very few neutrons.
EV: established | A moderator slows fission neutrons through elastic collisions
SRC: OpenStax, University Physics Volume 3, section 10.5 "Fission" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-5-fission
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: Why are light nuclei good moderators? | Elastic collisions with similar-mass nuclei transfer the most energy.
Q: Why can heavy-water reactors use natural uranium? | Heavy water absorbs very few neutrons while still moderating well.
M1#physics-u23-18-q1: The best slowing per collision is with: | Hydrogen | Carbon | Lead | Uranium | Equal masses.
M2#physics-u23-18-q2: Thermal neutrons at room temperature have energy about: | 0.025 eV | 2 MeV | 1 keV | 0.25 eV | k_{B}T.

## Nuclear energy and power
S: Nuclear power generates about 10% of the world's electricity with very low carbon emissions. Its strengths are reliability and energy density; its challenges are cost, waste, proliferation and public perception.
LV: Year 2 · Evaluation
O: Describe the stages of the nuclear fuel cycle
O: Compare nuclear power with other sources on emissions and safety
O: Evaluate the strengths and challenges of nuclear power
PRE: Nuclear reactors
H: Energy density
- 1 kg of U-235 fissioned ≈ 8 × 10^{13} J ≈ 3 million kg of coal.
- A 1 GW reactor uses ~25–30 t of fuel per year (low-enriched).
H: Fuel cycle
- Mining → conversion → enrichment (centrifuges) → fuel fabrication → reactor (3–6 years) → spent fuel (cooling ponds, dry casks) → reprocessing (some countries) or disposal.
H: Comparisons
- Lifecycle emissions ~5–15 g CO_{2} per kWh (similar to wind; coal ~1000).
- Deaths per TWh among the lowest of all energy sources, including accidents.
- High capacity factor (~90%): steady baseload.
- Long construction times and high capital costs in many countries.
H: Future
P: Small modular reactors aim for factory-built, cheaper, safer units. Thorium cycles, fast reactors that burn long-lived waste, and fusion are longer-term options. Nuclear also powers submarines, icebreakers and spacecraft (RTGs).
X: A 1 GW(e) reactor running at 90% for a year produces how much electricity?
> E = 1 × 0.9 × 8760 h = 7.9 TWh
!: Radiation risk from normally operating plants is tiny compared with natural background; the debate centres on accidents, waste and cost.
T: Fuel cycle | Mining, conversion, enrichment, fabrication, reactor use, spent fuel storage and reprocessing or disposal.
T: Capacity factor | The fraction of time a plant generates at full output, about 90% for nuclear.
SUM: Nuclear power generates about 10% of world electricity with very low carbon emissions.
SUM: Its strengths are reliability and energy density; its challenges are cost, waste and proliferation.
SUM: Lifecycle emissions are similar to wind and far below coal.
EV: established | Nuclear power generates about 10% of the world's electricity with very low carbon emissions
SRC: OpenStax, University Physics Volume 3, section 10.5 "Fission" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-5-fission
SRC: MacKay D.J.C., Sustainable Energy: Without the Hot Air, UIT Cambridge | secondary | 2009 | https://www.withouthotair.com/
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: Why is nuclear power low-carbon? | Fission produces no CO_{2}; lifecycle emissions come mainly from construction and mining.
Q: What fraction of world electricity is nuclear? | About 10%.
M1#physics-u23-19-q1: Uranium enrichment increases the fraction of: | U-235 | U-238 | Pu-239 | Thorium | 0.7% → 3–5%.
M2#physics-u23-19-q2: A key advantage of nuclear power is: | High energy density and steady output | Zero radioactive waste of any kind | Low capital cost of building plants | Very quick construction of new plants | Baseload.

## Radiation detection
S: Radiation detectors turn invisible ionising radiation into measurable signals by collecting the charge or light it produces. Different detectors suit different radiations, energies and purposes, from Geiger counters to giant neutrino observatories.
LV: Year 2 · Application
O: Compare gas, scintillator and semiconductor detectors
O: Explain why a Geiger counter can't measure particle energy
O: Calculate a true count rate correcting for dead time
PRE: Alpha, beta and gamma decay
H: Gas detectors
- **Ionisation chambers**: collect ion pairs; measure dose rates.
- **Proportional counters**: gas gain; energy information.
- **Geiger–Müller tubes**: avalanche discharge; count particles, no energy information; dead time ~100 μs.
H: Scintillators
- NaI(Tl), CsI, plastic: light flashes detected by photomultipliers or SiPMs.
- Gamma spectroscopy, PET scanners, particle physics calorimeters.
H: Semiconductor detectors
- Silicon: tracking of charged particles (μm precision in LHC trackers).
- High-purity germanium: excellent gamma energy resolution (~0.15% at 1.3 MeV); cooled to 77 K.
- CdTe/CZT: room-temperature gamma detection.
H: Other
- Film badges and TLDs (thermoluminescent dosimeters) for personal dose.
- Cloud and bubble chambers (historic track imaging); Cherenkov detectors (Super-Kamiokande); neutron detectors (He-3, BF_{3}, Li-6).
X: A Geiger counter registers 4500 counts per minute with dead time 100 μs. True rate?
> Measured n = 75 s^{-1}; true N = n/(1 − nτ) = 75/(1 − 0.0075) ≈ 75.6 s^{-1}
> Small correction at this rate
!: A Geiger counter counts events but can't tell their energy or type without additional shielding tests.
T: Dead time | The time after each event, about 100 μs for a Geiger–Müller tube, when it can't register another.
T: Scintillators | Materials such as NaI(Tl) that give light flashes detected by photomultipliers.
SUM: Detectors turn ionising radiation into signals by collecting the charge or light it produces.
SUM: High-purity germanium gives excellent gamma energy resolution.
SUM: A Geiger counter counts events but can't tell their energy.
EV: established | Radiation detectors turn ionising radiation into measurable signals by collecting the charge or light it produces
SRC: OpenStax, College Physics 2e, section 31.2 "Radiation Detection and Detectors" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-2-radiation-detection-and-detectors
SRC: Knoll G.F., Radiation Detection and Measurement, 4th edition, Wiley | secondary | 2010
Q: Why can't a Geiger counter measure particle energy? | Every event triggers a full avalanche of the same size.
Q: Which detector gives the best gamma-ray energy resolution? | High-purity germanium.
M1#physics-u23-20-q1: Scintillators detect radiation by: | Emitting light when excited | Collecting gas ions | Changing colour permanently | Heating | Fluorescence.
M2#physics-u23-20-q2: Background radiation should be measured because: | It must be subtracted from source counts | It's zero inside a laboratory | It's dangerous at normal levels | It's used to calibrate the energy | Correction.

## Radiation shielding
S: Shielding reduces radiation exposure by placing material between the source and people. The right material depends on the radiation: thin layers stop alphas and betas, dense materials attenuate gamma rays, and hydrogen-rich materials slow neutrons.
LV: Year 2 · Application
O: Choose suitable shielding for alpha, beta, gamma and neutron radiation
O: Calculate shielding thickness using half-value layers
O: Explain the principles of time, distance and shielding under ALARA
PRE: Alpha, beta and gamma decay
PRE: Nuclear cross-sections
H: By radiation type
- **Alpha**: paper or skin; hazardous only if inhaled or ingested.
- **Beta**: few mm of plastic or aluminium; avoid high-Z materials, which produce bremsstrahlung X-rays.
- **Gamma/X-ray**: lead, tungsten, concrete, water; exponential attenuation.
- **Neutrons**: hydrogen-rich materials (water, polyethylene, concrete) to slow them, plus absorbers (boron, cadmium, lithium) and gamma shielding for capture gammas.
H: Attenuation
E: I = I_{0}e^{−μx}; HVL = ln 2/μ
- Half-value layer for 1 MeV gamma: lead ~9 mm, concrete ~5 cm, water ~10 cm.
- Build-up factors account for scattered photons.
H: Time, distance, shielding
P: Radiation protection relies on minimising time near sources, maximising distance (inverse square law for point sources), and shielding. The ALARA principle: keep doses As Low As Reasonably Achievable.
X: How much lead (HVL 9 mm) cuts a gamma dose rate by a factor of 1000?
> 1000 ≈ 2^{10}: 10 half-value layers
> 9 cm of lead
D: phys-u23-lead-shielding
!: Shielding beta emitters with lead can increase dose by generating bremsstrahlung X-rays; use plastic first.
T: Half-value layer | HVL = ln 2/μ, the thickness that halves gamma intensity.
T: Bremsstrahlung | X-rays produced when beta particles hit high-Z materials.
SUM: Thin layers stop alphas and betas, dense materials attenuate gamma rays, and hydrogen-rich materials slow neutrons.
SUM: Gamma rays need lead, tungsten, concrete or water, with exponential attenuation.
SUM: Shield beta emitters with plastic first, because lead generates bremsstrahlung.
EV: established | Thin layers stop alphas and betas
SRC: OpenStax, College Physics 2e, section 32.2 "Biological Effects of Ionizing Radiation" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-2-biological-effects-of-ionizing-radiation
SRC: Knoll G.F., Radiation Detection and Measurement, 4th edition, Wiley | secondary | 2010
Q: What are the three principles of radiation protection? | Time, distance and shielding (under ALARA).
Q: Why are hydrogen-rich materials used for neutron shielding? | Hydrogen nuclei slow neutrons efficiently by elastic collisions.
M1#physics-u23-21-q1: The best shield for alpha particles is: | Paper | Lead | Concrete | Water | Short range.
M2#physics-u23-21-q2: Doubling distance from a point source reduces dose rate by: | 4 | 2 | 8 | 1 | Inverse square.

## Nuclear spectroscopy
S: Nuclear spectroscopy measures the energies of radiation emitted by nuclei to map their energy levels, spins and shapes. It identifies isotopes in everything from reactor fuel to meteorites and reveals how nuclear structure changes far from stability.
LV: Year 2 · Application
O: Identify isotopes from gamma-ray peak energies
O: Describe probes of nuclear structure such as alpha, beta, mass and laser spectroscopy
O: Describe applications such as neutron activation analysis
PRE: Radiation detection
H: Gamma-ray spectroscopy
- Germanium detectors resolve lines to ~1 keV; peaks identify isotopes (Cs-137 662 keV, Co-60 1173 and 1332 keV, K-40 1461 keV).
- Coincidence measurements build level schemes.
- Large arrays (GRETA, AGATA) track gamma interactions for high efficiency.
H: Other probes
- Alpha spectroscopy (silicon detectors) for actinides.
- Beta spectroscopy; conversion electrons.
- Mass spectrometry (Penning traps, storage rings) for nuclear masses.
- Laser spectroscopy for charge radii and moments (isotope shifts, hyperfine structure).
H: Applications
P: Nuclear spectroscopy finds trace elements via neutron activation analysis, monitors fallout and nuclear materials, identifies elements on planetary surfaces (gamma-ray spectrometers on Mars and lunar orbiters), and tests nuclear models for stellar nucleosynthesis.
X: A spectrum shows peaks at 1173 and 1332 keV. Source?
> These are the cobalt-60 gamma lines
!: A gamma peak's energy identifies the transition, but its intensity depends on detector efficiency and geometry, which must be calibrated.
T: Neutron activation analysis | Irradiating a sample with neutrons and identifying elements from the gamma rays of the resulting isotopes.
T: Coincidence | Measurements of gamma rays detected together, used to build level schemes.
SUM: Nuclear spectroscopy measures emitted radiation to map levels, spins and shapes.
SUM: Germanium detectors resolve lines to about 1 keV, identifying isotopes.
SUM: Peak intensity depends on detector efficiency and geometry, which must be calibrated.
EV: established | Nuclear spectroscopy measures the energies of radiation emitted by nuclei to map their energy levels
SRC: OpenStax, College Physics 2e, section 31.2 "Radiation Detection and Detectors" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/31-2-radiation-detection-and-detectors
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
SRC: Knoll G.F., Radiation Detection and Measurement, 4th edition, Wiley | secondary | 2010
Q: Why are germanium detectors used in gamma spectroscopy? | Their excellent energy resolution separates closely spaced lines.
Q: What is neutron activation analysis? | Irradiating a sample with neutrons and identifying elements from the gamma rays of the resulting isotopes.
M1#physics-u23-22-q1: The 662 keV gamma line identifies: | Caesium-137 | Cobalt-60 | Potassium-40 | Radium-226 | Common calibration source.
M2#physics-u23-22-q2: Coincidence measurements help: | Build nuclear level schemes | Reduce resolution | Measure half-life only | Detect alphas | Cascades.

## Nuclear magnetic resonance
S: Nuclei with spin behave like tiny magnets that precess in a magnetic field. NMR detects radio waves absorbed and emitted as they flip, revealing molecular structure in chemistry and creating detailed images of the body in MRI.
LV: Year 2 · Application
O: Calculate the Larmor frequency of protons in a field
O: Describe chemical shift and relaxation times T_{1} and T_{2}
O: Explain how magnetic field gradients make the Larmor frequency depend on position in MRI
PRE: Spin
H: Principles
E: f = γB/(2π) :: Larmor frequency (proton: 42.58 MHz T^{-1})
- Spin-½ nuclei: ¹H, ¹³C, ¹⁵N, ¹⁹F, ³¹P.
- A radiofrequency pulse tips magnetisation; it precesses and induces a signal (free induction decay).
- Relaxation: T_{1} (spin–lattice, return to equilibrium) and T_{2} (spin–spin, dephasing).
H: NMR spectroscopy
- **Chemical shift**: electrons shield nuclei slightly (ppm), depending on chemical environment.
- **J-coupling**: splitting from neighbouring spins.
- Determines organic molecular structures and protein structures in solution (Nobel prizes: Bloch and Purcell 1952, Ernst 1991, Wüthrich 2002).
H: MRI
P: Magnetic field gradients make the Larmor frequency depend on position, so the signal encodes location (Lauterbur and Mansfield, Nobel 2003). Contrast comes from differences in T_{1}, T_{2} and proton density between tissues. Functional MRI tracks blood oxygenation to map brain activity. No ionising radiation is involved.
X: Proton Larmor frequency in a 3 T MRI scanner?
> f = 42.58 × 3 = 128 MHz
!: MRI signal comes mainly from hydrogen nuclei in water and fat, not from electrons or ionising radiation.
T: Larmor frequency | f = γB/(2π), the precession frequency of nuclear spins in a field.
T: Chemical shift | A slight shielding of nuclei by electrons, in ppm, depending on chemical environment.
SUM: Nuclei with spin precess in a field, and NMR detects radio waves as they flip.
SUM: NMR spectroscopy determines molecular structures from chemical shifts and J-coupling.
SUM: MRI contrast comes from T_{1}, T_{2} and proton density, with no ionising radiation.
EV: established | NMR detects radio waves absorbed and emitted as nuclear spins flip
SRC: OpenStax, College Physics 2e, section 32.1 "Diagnostics and Medical Imaging" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-1-diagnostics-and-medical-imaging
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What is the Larmor frequency? | The precession frequency of nuclear spins in a field, f = γB/(2π).
Q: How does MRI locate signals in space? | Magnetic field gradients make the resonance frequency depend on position.
M1#physics-u23-23-q1: T_{2} relaxation describes: | Loss of phase coherence among spins | Return of longitudinal magnetisation | Heating | Field strength | Spin–spin dephasing.
M2#physics-u23-23-q2: Chemical shifts in NMR come from: | Electron shielding of nuclei | The mass of the nuclei | The sample temperature | Gravity acting on nuclei | Local electronic environment.

## Nuclear astrophysics
S: Nuclear astrophysics explains how stars shine and how the chemical elements were made. Hydrogen and helium came from the Big Bang; heavier elements were forged in stars, supernovae and neutron-star mergers.
LV: Year 2 · Foundation
O: Describe the products of Big Bang nucleosynthesis
O: Outline the stages of stellar burning up to iron
O: Explain how elements heavier than iron are made by neutron capture
PRE: Nuclear fusion
H: Big Bang nucleosynthesis
- First ~3 minutes: ~75% H, ~25% He-4 by mass, traces of D, He-3, Li-7.
- Predicted abundances match observations; the deuterium abundance measures the density of ordinary matter.
H: Stellar burning
- **pp chain** (Sun) and **CNO cycle** (heavier stars): hydrogen to helium.
- **Triple-alpha**: 3 ⁴He → ¹²C (via a resonance predicted by Hoyle); then oxygen, neon, magnesium, silicon burning up to iron-group elements.
- Each stage faster: silicon burning lasts about a day in a massive star.
H: Beyond iron
- **s-process** (slow neutron capture) in asymptotic giant branch stars: half of heavy elements (barium, lead).
- **r-process** (rapid neutron capture) in neutron-star mergers (confirmed by GW170817's kilonova) and possibly some supernovae: gold, platinum, uranium.
- **p-process** for proton-rich isotopes.
H: Laboratory challenges
P: Many key reactions occur at energies too low to measure directly (tiny cross-sections); underground labs (LUNA) shield from cosmic rays. Rare isotope facilities (FRIB) make the neutron-rich nuclei of the r-process.
X: Why do the Sun's core reactions need 15 million K but bombs need different conditions?
> Stellar fusion relies on huge masses, densities and long times with slow tunnelling rates
> The Sun's power density is only ~280 W m^{-3} in the core: less than a compost heap
!: Stars can't make elements heavier than iron by fusion for energy; heavier elements need neutron capture.
T: Triple-alpha | The process 3 ⁴He → ¹²C via a resonance predicted by Hoyle.
T: r-process | Rapid neutron capture in neutron-star mergers, making gold, platinum and uranium.
SUM: Hydrogen and helium came from the Big Bang; heavier elements were forged in stars.
SUM: Stars can't make elements heavier than iron by fusion for energy.
SUM: The s-process and r-process make heavy elements by neutron capture.
EV: established | Hydrogen and helium came from the Big Bang; heavier elements were forged in stars
SRC: OpenStax, Astronomy 2e, section 16.2 "Mass, Energy, and the Theory of Relativity" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/16-2-mass-energy-and-the-theory-of-relativity
SRC: OpenStax, Astronomy 2e, section 22.5 "The Evolution of More Massive Stars" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/22-5-the-evolution-of-more-massive-stars
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: Where were most elements heavier than iron made? | By neutron capture: the s-process in giant stars and the r-process in neutron-star mergers and some supernovae.
Q: What did Big Bang nucleosynthesis produce? | Mostly hydrogen and helium-4, with traces of deuterium, helium-3 and lithium-7.
M1#physics-u23-24-q1: The triple-alpha process produces: | Carbon-12 | Iron-56 | Gold | Helium-4 | 3 ⁴He → ¹²C.
M2#physics-u23-24-q2: GW170817 confirmed that neutron-star mergers make: | r-process elements like gold | Helium only, from fusion | Hydrogen, from neutron decay | Iron only, from silicon burning | Kilonova.

## Nuclear waste and radiation safety
S: Nuclear technology produces radioactive waste and exposes people to radiation, so it's governed by strict safety principles. Understanding doses, risks and waste management lets these be weighed honestly against the benefits.
LV: Year 2 · Evaluation
O: Distinguish absorbed, equivalent and effective dose
O: Calculate equivalent dose using radiation weighting factors
O: Evaluate the management of nuclear waste and radiation risk
PRE: Radiation shielding
H: Dose quantities
E: absorbed dose (Gy) = J kg^{-1}
E: equivalent dose (Sv) = absorbed dose × radiation weighting (alpha 20, gamma/beta 1, neutrons 2.5–20)
E: effective dose (Sv) = Σ tissue weighting × equivalent dose
- Natural background: ~2.4 mSv per year worldwide (radon ~half).
- Chest X-ray ~0.02 mSv; CT scan ~2–10 mSv; occupational limit 20 mSv per year.
- Acute ~4–5 Sv is lethal to about half without treatment.
H: Risk
- Linear no-threshold model (used for protection): ~5% extra lifetime cancer risk per sievert.
- Deterministic effects (burns, radiation sickness) above thresholds (~0.5–1 Sv).
H: Waste
- Low-level (gloves, tools): most volume, little activity.
- Intermediate.
- High-level (spent fuel): ~3% of volume, ~95% of radioactivity; needs isolation for ~10^{4}–10^{5} years.
- Deep geological repositories: Finland's Onkalo is the first, opening in the mid-2020s.
- Reprocessing recovers uranium and plutonium; fast reactors could burn long-lived actinides.
X: A worker receives 0.5 mGy from gamma rays and 0.05 mGy from alphas. Equivalent dose?
> Gamma: 0.5 mSv; alpha: 0.05 × 20 = 1.0 mSv
> Total 1.5 mSv
!: Becquerels (activity) and sieverts (dose) measure different things; a high-activity source may give little dose if shielded or distant.
T: Equivalent dose | Absorbed dose multiplied by a radiation weighting, measured in sieverts.
T: Linear no-threshold model | A protection model of about 5% extra lifetime cancer risk per sievert.
SUM: Gray measures absorbed energy per kg; sievert weights it for biological effect.
SUM: High-level waste is about 3% of volume but about 95% of radioactivity.
SUM: Deep geological repositories isolate high-level waste for tens of thousands of years.
EV: established | Nuclear technology produces radioactive waste and exposes people to radiation
SRC: OpenStax, University Physics Volume 3, section 10.7 "Medical Applications and Biological Effects of Nuclear Radiation" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-7-medical-applications-and-biological-effects-of-nuclear-radiation
SRC: OpenStax, College Physics 2e, section 32.2 "Biological Effects of Ionizing Radiation" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-2-biological-effects-of-ionizing-radiation
SRC: Krane K.S., Introductory Nuclear Physics, Wiley | secondary | 1988
Q: What is the difference between gray and sievert? | Gray measures absorbed energy per kg; sievert weights it for biological effect.
Q: How is high-level waste to be disposed of long term? | Deep geological repositories that isolate it for tens of thousands of years.
M1#physics-u23-25-q1: Typical annual natural background dose is about: | 2–3 mSv | 2 Sv | 0.02 mSv | 200 mSv | Radon dominates.
M2#physics-u23-25-q2: Alpha radiation has a high weighting factor because: | It deposits energy densely, damaging DNA heavily | It penetrates deeply into the body's tissues | It is a high-energy photon, like gamma rays | It is uncharged, so it passes through cells | High LET.
`;
