// Unit 1: Foundations of Physics. Format: kit/course/notes.js
export default `
## Scope and aims of physics
S: Physics is the study of matter, energy, space and time, and of the laws that connect them. It aims to explain the widest range of phenomena with the fewest principles, and to make predictions precise enough to be proved wrong.
LV: Year 1 · Foundation
O: State the four aims of physics: describe, explain, predict and unify
O: Identify which theories are accurate in different regimes, such as relativity near c
O: Explain why physics tests theories rather than proving them true
H: What physics tries to do
- **Describe**: give quantities, units and mathematical relations for what happens (kinematics, field maps, spectra).
- **Explain**: show why it happens from deeper principles (Newton's laws explain Kepler's orbits; statistical mechanics explains thermodynamics).
- **Predict**: compute outcomes of situations not yet observed, such as the return of a comet or the existence of the Higgs boson.
- **Unify**: show that apparently separate phenomena are one (electricity, magnetism and light in Maxwell's equations; the electroweak theory).
H: The scales of physics
P: Physics spans about 60 orders of magnitude in length, from the Planck length (~10^{-35} m) to the observable universe (~10^{27} m). Different theories are accurate in different regimes: classical mechanics for everyday speeds and sizes, relativity near c or in strong gravity, quantum mechanics at atomic scales, quantum field theory where both matter.
D: phys-u01-scales-of-length
K: A good physical theory is economical (few assumptions), general (wide range of validity), quantitative and falsifiable.
H: Branches and links
- Core branches: mechanics, thermodynamics and statistical physics, electromagnetism, optics, quantum physics, relativity, nuclear and particle physics, condensed matter, astrophysics.
- Physics underpins chemistry (atomic structure, bonding), biology (biophysics, imaging), engineering and computing (semiconductors, lasers).
- Experiment, theory and computation are the three legs of modern physics: each checks and drives the others.
!: Physics does not "prove" theories true. It tests them, and a theory survives only as long as no reliable measurement contradicts it within its domain.
T: Unify | Show that apparently separate phenomena are one, as Maxwell's equations did for electricity, magnetism and light.
T: Falsifiable | Able to make predictions precise enough to be proved wrong by measurement.
SUM: Physics aims to describe, explain, predict and unify phenomena with the fewest principles.
SUM: It spans about 60 orders of magnitude in length, and different theories are accurate in different regimes.
SUM: A theory survives only as long as no reliable measurement contradicts it within its domain.
Q: What are the four main aims of physics? | To describe, explain, predict and unify natural phenomena using as few principles as possible.
Q: Roughly how many orders of magnitude in length does physics span? | About 60, from the Planck length (~10^{-35} m) to the observable universe (~10^{27} m).
Q: Give an example of unification in physics. | Maxwell's equations unified electricity, magnetism and light; the electroweak theory unified electromagnetism with the weak force.
M1#physics-u01-01-q1: Which statement best describes the aim of physics? | To explain the widest range of phenomena with the fewest principles | To list every natural phenomenon | To prove theories with certainty | To replace mathematics with experiment | Physics seeks economical, general, testable laws, not certainty or mere cataloguing.
M2#physics-u01-01-q2: Which regime needs both quantum mechanics and special relativity? | High-energy particle collisions | A pendulum clock | Planetary orbits in the Solar System | Heat flow through a wall | When particles move near c and quantum effects matter, you need quantum field theory.
EXAM2#physics-u01-01-e1@1: Outline the four aims of physics. | 4 | Physics aims to describe: give quantities, units and mathematical relations for what happens. It aims to explain: show why it happens from deeper principles. It aims to predict: compute outcomes of situations not yet observed. It aims to unify: show that apparently separate phenomena are one. | Describe: give quantities, units and relations for what happens ; Explain: show why it happens from deeper principles ; Predict: compute outcomes of situations not yet observed ; Unify: show that apparently separate phenomena are one | Listing the four words with no meaning for any of them ; Confusing explain with describe, for example saying explain means giving the units
EXAM2#physics-u01-01-e2@2: Identify which theory is accurate for each of these: (a) an electron in an atom, (b) a spacecraft moving at a speed near c, (c) a car moving at everyday speed. | 3 | (a) Quantum mechanics is accurate at atomic scales. (b) Relativity is accurate near c. (c) Classical mechanics is accurate for everyday speeds and sizes. | Quantum mechanics at atomic scales ; Relativity near c ; Classical mechanics for everyday speeds and sizes | Choosing classical mechanics for the electron in an atom ; Saying relativity is only needed in strong gravity, not near c
EXAM3#physics-u01-01-e3@3: Explain why physics tests theories rather than proving them true. | 3 | Physics tests theories against measurement. A good theory is falsifiable: it makes predictions precise enough to be proved wrong. So a theory survives only as long as no reliable measurement contradicts it within its domain, and a later measurement could still contradict it. | Physics tests theories against measurement ; A good theory is falsifiable, making predictions precise enough to be proved wrong ; → A theory survives only as long as no reliable measurement contradicts it within its domain | Saying a theory that passes many tests has been proved true ; Not linking survival of a theory to no reliable measurement contradicting it

## Physical quantities and observables
S: A physical quantity is a property that can be measured and expressed as a number times a unit. An observable is a quantity that a measurement can actually return; in quantum mechanics this idea becomes precise and surprising.
LV: Year 1 · Foundation
O: Define a physical quantity as a numerical value times a unit
O: Distinguish base, derived and dimensionless quantities
O: Distinguish extensive and intensive quantities
PRE: Scope and aims of physics
H: Quantity = number × unit
E: Q = {Q}[Q] :: the numerical value {Q} times the unit [Q]
P: "3.2 m" means 3.2 × (one metre). Change the unit and the number changes inversely: 3.2 m = 320 cm. The quantity itself is unchanged.
- **Base quantities** are chosen as independent (length, mass, time, current, temperature, amount, luminous intensity).
- **Derived quantities** are built from them: velocity (m s^{-1}), force (kg m s^{-2}), energy (kg m^{2} s^{-2}).
- **Dimensionless quantities** are pure numbers: strain, refractive index, the fine-structure constant α ≈ 1/137.
H: Kinds of quantity
- **Extensive** quantities scale with the size of the system (mass, energy, volume, entropy).
- **Intensive** quantities do not (temperature, pressure, density). Ratios of extensive quantities are intensive.
- **Scalars, vectors and tensors**: a direction may or may not be needed (see Scalar and vector quantities).
H: Observables
P: Classically, every property has a definite value that measurement reveals. In quantum mechanics an observable is represented by an operator; a measurement returns one of its eigenvalues, with probabilities set by the state. Position and momentum cannot both have sharp values.
K: An operational definition says how to measure a quantity. Physics only admits quantities that have one.
!: Do not treat a unit as optional. "The length is 3.2" is meaningless; units carry half the information.
T: Extensive | A quantity that scales with the size of the system, such as mass, energy, volume or entropy.
T: Intensive | A quantity that does not scale with system size, such as temperature, pressure or density.
T: Operational definition | A definition of a quantity by the procedure used to measure it.
SUM: A physical quantity is a numerical value times a unit; changing the unit changes the number inversely but not the quantity.
SUM: Extensive quantities add when systems combine, while intensive quantities do not.
SUM: In quantum mechanics an observable is an operator and a measurement returns one of its eigenvalues.
Q: What is an operational definition? | A definition of a quantity by the procedure used to measure it.
Q: Is temperature extensive or intensive? | Intensive: joining two identical systems doesn't double the temperature.
Q: In quantum mechanics, what does a measurement of an observable return? | One of the eigenvalues of its operator, with a probability set by the state.
M1#physics-u01-02-q1: Which of these is an extensive quantity? | Internal energy | Temperature | Pressure | Density | Extensive quantities add when systems combine; energy does, the others don't.
M2#physics-u01-02-q2: 3.2 m is converted to millimetres. What happens? | The number is multiplied by 1000; the quantity is unchanged | The quantity becomes 1000 times larger | The number is divided by 1000 | The unit stays the same but the number changes | Number and unit change inversely so the product (the quantity) is invariant.
EXAM2#physics-u01-02-e1@1: Define the term physical quantity. | 2 | A physical quantity is a property that can be measured and expressed as a numerical value times a unit. | A property that can be measured ; Expressed as a numerical value times a unit | Leaving out the unit, for example saying a quantity is just a number ; Saying a quantity is anything that can be described
EXAM2#physics-u01-02-e2@2: Give one example each of a base quantity, a derived quantity and a dimensionless quantity. | 3 | A base quantity such as length is chosen as independent. A derived quantity such as force is built from base quantities (kg m s⁻²). A dimensionless quantity such as refractive index is a pure number. | Base quantity such as length or mass (chosen as independent) ; Derived quantity such as velocity or force (built from base quantities) ; Dimensionless quantity such as strain or refractive index (a pure number) | Giving force or velocity as a base quantity ; Giving a quantity with a unit as dimensionless
EXAM3#physics-u01-02-e3@3: Explain why density is an intensive quantity even though mass and volume are extensive. | 3 | Mass and volume are extensive: they scale with the size of the system. Intensive quantities do not scale with the size of the system. Density is mass divided by volume, a ratio of extensive quantities, so it is intensive. | Mass and volume scale with the size of the system (extensive) ; Intensive quantities do not scale with the size of the system ; → Density is a ratio of extensive quantities, so it is intensive | Saying density halves when the sample is cut in half ; Stating the definitions without linking density to a ratio of extensive quantities

## SI base and derived units
S: The International System of Units (SI) defines seven base units by fixing exact values of seven constants of nature. Every other unit is a product of powers of these.
LV: Year 1 · Foundation
O: State the seven SI base units and the constants that fix them
O: Convert derived units such as the volt or tesla into base units
PRE: Physical quantities and observables
H: The seven base units
- **second (s)**: fixed by the caesium-133 hyperfine frequency Δν_{Cs} = 9 192 631 770 Hz.
- **metre (m)**: fixed by the speed of light c = 299 792 458 m s^{-1}.
- **kilogram (kg)**: fixed by the Planck constant h = 6.626 070 15 × 10^{-34} J s (realised with a Kibble balance).
- **ampere (A)**: fixed by the elementary charge e = 1.602 176 634 × 10^{-19} C.
- **kelvin (K)**: fixed by the Boltzmann constant k_{B} = 1.380 649 × 10^{-23} J K^{-1}.
- **mole (mol)**: fixed by the Avogadro constant N_{A} = 6.022 140 76 × 10^{23} mol^{-1}.
- **candela (cd)**: fixed by the luminous efficacy K_{cd} = 683 lm W^{-1} at 540 THz.
H: Derived units
E: N = kg m s^{-2} :: newton, force
E: J = N m = kg m^{2} s^{-2} :: joule, energy
E: W = J s^{-1} :: watt, power
E: Pa = N m^{-2} :: pascal, pressure
E: C = A s; V = W A^{-1}; Ω = V A^{-1} :: coulomb, volt, ohm
E: Hz = s^{-1}; T = kg s^{-2} A^{-1} :: hertz, tesla
K: Since 2019 no SI unit depends on a physical artefact; all are defined by exact constants, so they can be realised anywhere with the right experiment.
X: Express the volt in base units.
> V = W/A = (J s^{-1})/A
> J = kg m^{2} s^{-2}, so V = kg m^{2} s^{-3} A^{-1}
!: The radian and steradian are dimensionless derived units. Leaving "rad" out of ω in s^{-1} is legal but can hide errors between angular frequency ω and frequency f.
T: Base unit | One of the seven SI units (s, m, kg, A, K, mol, cd), each defined by fixing an exact constant of nature.
T: Derived unit | A unit that is a product of powers of the base units, such as the newton, kg m s^{-2}.
SUM: The SI defines seven base units by fixing exact values of seven constants of nature.
SUM: Every other unit is a product of powers of the base units.
SUM: Since 2019 no SI unit depends on a physical artefact.
Q: How many SI base units are there? | Seven: s, m, kg, A, K, mol, cd.
Q: Which constant now defines the kilogram? | The Planck constant h, fixed at 6.626 070 15 × 10^{-34} J s.
Q: What is the pascal in base units? | kg m^{-1} s^{-2}.
M1#physics-u01-03-q1: Which is NOT an SI base unit? | Newton | Kelvin | Mole | Ampere | The newton is derived: kg m s^{-2}.
M2#physics-u01-03-q2: What is the tesla in SI base units? | kg s^{-2} A^{-1} | kg m s^{-2} A^{-1} | kg A s^{-2} m^{-1} | kg m^{2} s^{-3} A^{-1} | From F = BIL: B = N/(A m) = kg m s^{-2}/(A m) = kg s^{-2} A^{-1}.
M3#physics-u01-03-q3: The metre is defined by fixing which quantity? | The speed of light | The wavelength of krypton-86 light | A platinum-iridium bar | The second and Avogadro's number | Since 1983 c is exact, so the metre is the distance light travels in 1/299 792 458 s.
EXAM2#physics-u01-03-e1@1: State four of the SI base units and the constant that fixes each one. | 4 | The second is fixed by the caesium-133 hyperfine frequency. The metre is fixed by the speed of light. The kilogram is fixed by the Planck constant. The ampere is fixed by the elementary charge. | Second fixed by the caesium-133 hyperfine frequency ; Metre fixed by the speed of light ; Kilogram fixed by the Planck constant ; Ampere fixed by the elementary charge ; Kelvin fixed by the Boltzmann constant ; Mole fixed by the Avogadro constant ; Candela fixed by the luminous efficacy | Giving derived units such as the newton or joule as base units ; Pairing a unit with the wrong constant, such as the kilogram with the speed of light
EXAM3#physics-u01-03-e2@2: Give the ohm in SI base units, showing your working. | 3 | The ohm is the volt per ampere (Ω = V A⁻¹). The volt is the watt per ampere, and with J = kg m² s⁻² the volt in base units is kg m² s⁻³ A⁻¹. Dividing by the ampere again gives the ohm in base units as kg m² s⁻³ A⁻². | The ohm is the volt per ampere (Ω = V A⁻¹) ; The volt in base units (kg m² s⁻³ A⁻¹) ; The ohm in base units (kg m² s⁻³ A⁻²) | Writing the power of the ampere as −1 instead of −2 ; Leaving the answer with a derived unit such as the joule or watt still in it
EXAM2#physics-u01-03-e3@1: Explain why, since 2019, the SI units can be realised anywhere. | 2 | Since 2019 no SI unit depends on a physical artefact. All units are defined by fixing exact values of constants of nature, so they can be realised anywhere with the right experiment. | No SI unit depends on a physical artefact ; → All units are defined by exact constants, so they can be realised anywhere with the right experiment | Saying the units are defined by a stored metal object ; Not linking the exact constants to being able to realise the units anywhere

## Dimensional analysis
S: Every physical quantity has dimensions: powers of the base dimensions mass [M], length [L], time [T], current [I], temperature [Θ], amount [N] and luminous intensity [J]. Equations must balance dimensionally, which lets you check results and even derive formulas.
LV: Year 1 · Application
O: Show that an equation balances dimensionally
O: Derive the form of a relation using Rayleigh's method
O: Apply the Buckingham π theorem to count dimensionless groups
PRE: SI base and derived units
H: The rules
- Only quantities with the same dimensions can be added, subtracted or equated.
- Arguments of exp, ln, sin and cos must be dimensionless.
- Dimensions multiply and divide like algebra: [velocity] = L T^{-1}, [force] = M L T^{-2}, [energy] = M L^{2} T^{-2}.
- Dimensionless constants (2, π, 1/2) are invisible to dimensional analysis.
H: Deriving relations (Rayleigh's method)
X: Find how the period T of a simple pendulum depends on length l, mass m and g.
> Assume T = k l^{a} m^{b} g^{c}. Dimensions: T = L^{a} M^{b} (L T^{-2})^{c}
> M: b = 0. T: -2c = 1 so c = -1/2. L: a + c = 0 so a = 1/2
> T = k √(l/g). The full theory gives k = 2π, which dimensional analysis cannot.
H: The Buckingham π theorem
P: If a problem involves n variables built from k independent dimensions, the physics can be written as a relation between n − k dimensionless groups. This is why fluid dynamics speaks of the Reynolds number Re = ρvL/μ and why scale models work: match the dimensionless groups and the flows are similar.
!: A dimensionally correct equation can still be wrong (it may miss a factor of 2π, or a whole term). Dimensional analysis can rule things out, never fully rule them in.
T: Dimensions | Powers of the base dimensions such as mass [M], length [L] and time [T] that make up a quantity.
T: Buckingham π theorem | n variables built from k independent dimensions can be written as a relation between n − k dimensionless groups.
SUM: Only quantities with the same dimensions can be added, subtracted or equated.
SUM: Rayleigh's method finds how a quantity depends on others but cannot give dimensionless constants such as 2π.
SUM: Dimensional analysis can rule things out, never fully rule them in.
Q: What are the dimensions of energy? | M L^{2} T^{-2}.
Q: What does the Buckingham π theorem say? | n variables with k independent dimensions can be combined into n − k independent dimensionless groups that the physics depends on.
Q: Why must the argument of e^{x} be dimensionless? | Its power series adds 1 + x + x^{2}/2 + …, and only like dimensions can be added.
M1#physics-u01-04-q1: What are the dimensions of power? | M L^{2} T^{-3} | M L^{2} T^{-2} | M L T^{-2} | M L^{2} T^{-1} | Power is energy per time: M L^{2} T^{-2} ÷ T.
M2#physics-u01-04-q2: The speed of deep-water waves depends only on g and wavelength λ. Which form must it take? | v = k √(gλ) | v = k gλ | v = k g/λ | v = k √(g/λ) | √(gλ) has dimensions √(L T^{-2} · L) = L T^{-1}, the only combination giving a speed.
M3#physics-u01-04-q3: A drag force depends on ρ, v, a size L and viscosity μ. How many dimensionless groups govern it? | 2 | 1 | 3 | 5 | Five variables (F, ρ, v, L, μ) with three dimensions (M, L, T) give 5 − 3 = 2 groups: a drag coefficient and the Reynolds number.
EXAM2#physics-u01-04-e1@1: Explain why the equation E = ½mv² is dimensionally consistent, and why dimensional analysis cannot confirm the factor ½. | 4 | Energy has dimensions M L² T⁻². Mass times velocity squared has dimensions M (L T⁻¹)² = M L² T⁻². So both sides have the same dimensions and the equation balances dimensionally. The ½ is a dimensionless constant, and dimensionless constants are invisible to dimensional analysis. | Energy has dimensions M L² T⁻² ; Mass times velocity squared has dimensions M L² T⁻² ; → Both sides have the same dimensions, so the equation balances dimensionally ; Dimensionless constants such as ½ are invisible to dimensional analysis | Writing the dimensions of velocity as L T instead of L T⁻¹ ; Working out both sides without linking them to the equation balancing
EXAM3#physics-u01-04-e2@2: Describe how Rayleigh's method shows the form of the period T of a simple pendulum in terms of its length l, mass m and g. | 4 | Assume the period is a product of powers: T = k lᵃ mᵇ gᶜ, so the dimensions give T = Lᵃ Mᵇ (L T⁻²)ᶜ. The dimensions must balance for each of M, L and T. For M, b = 0, so the period does not depend on the mass. For T, −2c = 1 so c = −½, and for L, a + c = 0 so a = ½. So the period T = k √(l/g), and the full theory gives k = 2π, which dimensional analysis cannot. | Assume the period is a product of powers of length, mass and g (T = k lᵃ mᵇ gᶜ) ; The dimensions must balance for each of M, L and T ; b = 0, so the period does not depend on the mass ; Period T = k √(l/g) (c = −½ and a = ½) | Writing the dimensions of g as L T⁻¹ instead of L T⁻² ; Claiming dimensional analysis gives k = 2π
EXAM2#physics-u01-04-e3@3: Calculate the number of dimensionless groups for a fluid flow involving density ρ, speed v, length L and viscosity μ, built from the dimensions M, L and T, and name the group used in fluid dynamics. | 3 | The Buckingham π theorem says n variables built from k independent dimensions give n − k dimensionless groups. Here n = 4 variables and k = 3 independent dimensions, which gives 1 dimensionless group. This is the Reynolds number Re = ρvL/μ. | Buckingham π theorem: n variables and k independent dimensions give n − k dimensionless groups ; 4 variables and 3 independent dimensions give 1 dimensionless group ; The Reynolds number (Re = ρvL/μ) | Counting the dimensions as 4 because there are 4 variables ; Adding n and k instead of subtracting

## Unit conversions and prefixes
S: SI prefixes scale units by powers of ten; conversions multiply by factors equal to one. Doing this carefully, with units written in, removes a whole class of errors.
LV: Year 1 · Application
O: Use SI prefixes to scale units by powers of ten
O: Convert units by multiplying by conversion factors equal to one
O: Apply prefixes correctly to squared and cubed units
PRE: SI base and derived units
H: The prefixes to know
- quecto q 10^{-30}, ronto r 10^{-27}, yocto y 10^{-24}, zepto z 10^{-21}, atto a 10^{-18}, femto f 10^{-15}, pico p 10^{-12}, nano n 10^{-9}, micro μ 10^{-6}, milli m 10^{-3}
- kilo k 10^{3}, mega M 10^{6}, giga G 10^{9}, tera T 10^{12}, peta P 10^{15}, exa E 10^{18}, zetta Z 10^{21}, yotta Y 10^{24}, ronna R 10^{27}, quetta Q 10^{30}
- centi (10^{-2}), deci (10^{-1}) and hecto (10^{2}) are used but not in the 10^{3n} pattern.
D: phys-u01-si-prefixes
H: Conversion factors
P: Write the conversion as a fraction equal to one and multiply, cancelling units like algebra.
X: Convert 72 km h^{-1} to m s^{-1}.
> 72 km h^{-1} × (1000 m / 1 km) × (1 h / 3600 s)
> = 72 000 / 3600 m s^{-1} = 20 m s^{-1}
H: Powers of units
P: A prefix applies to the unit before any power: 1 cm^{3} = (10^{-2} m)^{3} = 10^{-6} m^{3}, not 10^{-2} m^{3}. So 1 m^{3} = 10^{6} cm^{3} = 1000 litres.
- Energy: 1 eV = 1.602 × 10^{-19} J; 1 kWh = 3.6 MJ; 1 cal = 4.184 J.
- Angle: π rad = 180°. Pressure: 1 atm = 101 325 Pa; 1 bar = 10^{5} Pa.
!: Squared and cubed units trip people up: 1 mm^{2} = 10^{-6} m^{2}, not 10^{-3} m^{2}.
T: Prefix | A symbol that scales a unit by a power of ten, such as milli (10^{-3}) or mega (10^{6}).
T: Conversion factor | A fraction equal to one, such as 1000 m / 1 km, used to change units by cancelling like algebra.
SUM: Conversions multiply by fractions equal to one, cancelling units like algebra.
SUM: A prefix applies to the unit before any power, so 1 cm^{3} = 10^{-6} m^{3}.
SUM: To convert km h^{-1} to m s^{-1}, divide by 3.6.
Q: How many m^{3} are in 1 cm^{3}? | 10^{-6} m^{3}.
Q: How do you convert km h^{-1} to m s^{-1}? | Divide by 3.6.
Q: What is 1 kWh in joules? | 3.6 × 10^{6} J.
M1#physics-u01-05-q1: What is 4.7 μF in farads? | 4.7 × 10^{-6} F | 4.7 × 10^{-3} F | 4.7 × 10^{-9} F | 4.7 × 10^{6} F | Micro means 10^{-6}.
M2#physics-u01-05-q2: A wire has a cross-section of 0.50 mm^{2}. What is it in m^{2}? | 5.0 × 10^{-7} m^{2} | 5.0 × 10^{-4} m^{2} | 5.0 × 10^{-3} m^{2} | 5.0 × 10^{-10} m^{2} | 1 mm^{2} = (10^{-3} m)^{2} = 10^{-6} m^{2}, so 0.50 mm^{2} = 5.0 × 10^{-7} m^{2}.
M2#physics-u01-05-q3: What is a density of 1.0 g cm^{-3} in kg m^{-3}? | 1000 kg m^{-3} | 1.0 kg m^{-3} | 0.001 kg m^{-3} | 100 kg m^{-3} | g → kg divides by 10^{3}; cm^{-3} → m^{-3} multiplies by 10^{6}: net × 10^{3}.
EXAM2#physics-u01-05-e1@2: Calculate a speed of 54 km h⁻¹ in m s⁻¹. | 3 | Multiply by conversion factors equal to one: 54 km h⁻¹ × (1000 m / 1 km) × (1 h / 3600 s). This is 54 000 / 3600 m s⁻¹, a speed of 15 m s⁻¹, with the units written in throughout. | Multiply by a conversion factor equal to one for kilometres to metres (1000 m / 1 km) ; Multiply by a conversion factor equal to one for hours to seconds (1 h / 3600 s) ; Speed of 15 m s⁻¹ with units written in (54 000 / 3600) | Multiplying by 3600 instead of dividing, giving 194 400 m s⁻¹ ; Dropping the units so they cannot be cancelled like algebra
EXAM3#physics-u01-05-e2@3: Explain why 1 cm³ is 10⁻⁶ m³ and not 10⁻² m³. | 3 | A prefix applies to the unit before any power. Centi means 10⁻², and this factor is cubed along with the unit: 1 cm³ = (10⁻² m)³ = 10⁻⁶ m³. So 1 m³ = 10⁶ cm³ = 1000 litres, giving 10⁻⁶ m³ for each cm³, not 10⁻² m³. | A prefix applies to the unit before any power ; Centi means 10⁻², and this factor is cubed along with the unit ; → So 1 m³ = 10⁶ cm³ = 1000 litres, giving 10⁻⁶ m³ for each cm³ | Applying the prefix after the power, giving 10⁻² m³ ; Stating 10⁻⁶ m³ without linking it to the prefix being cubed
EXAM2#physics-u01-05-e3@1: Calculate the energy in joules of 2.0 kWh. | 3 | Use the conversion factor 1 kWh = 3.6 MJ, so 2.0 kWh = 7.2 MJ. Mega is the prefix for 10⁶, so the energy is 7.2 × 10⁶ J. | Conversion factor 1 kWh = 3.6 MJ ; Mega is the prefix for 10⁶ ; Energy 7.2 × 10⁶ J | Using 1 kWh = 1000 J, forgetting the hour is 3600 s ; Treating mega as 10³

## Scalar and vector quantities
S: A scalar has magnitude only; a vector has magnitude and direction and adds by the parallelogram rule. Deciding which a quantity is determines how it combines with others.
LV: Year 1 · Foundation
O: Distinguish scalar and vector quantities with examples
O: Use perpendicular components to add two vectors and find the magnitude and direction
O: Describe how pseudovectors and tensors differ from vectors
PRE: Physical quantities and observables
H: Examples
- Scalars: mass, time, temperature, energy, power, charge, speed, distance, pressure, potential.
- Vectors: displacement, velocity, acceleration, force, momentum, electric and magnetic fields, torque, angular momentum.
- Some scalars can be negative (charge, potential, work); negative does not mean "vector".
H: Adding vectors
E: R = A + B; |R|^{2} = A^{2} + B^{2} + 2AB cos θ :: θ is the angle between A and B
P: Resolve into perpendicular components and add those: R_{x} = A_{x} + B_{x}, R_{y} = A_{y} + B_{y}; then |R| = √(R_{x}^{2} + R_{y}^{2}) and tan φ = R_{y}/R_{x}.
X: A boat heads north at 4.0 m s^{-1} across a river flowing east at 3.0 m s^{-1}. Find its velocity over the ground.
> Components are perpendicular: |v| = √(4.0^{2} + 3.0^{2}) = 5.0 m s^{-1}
> Direction: tan φ = 3.0/4.0, φ = 37° east of north
D: phys-u01-boat-velocity
H: Beyond vectors
P: Under rotation of axes, scalars stay the same and vector components mix in a fixed way. Quantities like the stress or the moment of inertia need two indices: they are rank-2 tensors. Pseudovectors (torque, angular momentum, B) behave like vectors under rotation but don't flip under reflection.
!: Speed and velocity are not interchangeable: average speed over a round trip is positive, but average velocity is zero.
T: Scalar | A quantity with magnitude only, such as mass, energy or temperature; it can be negative.
T: Vector | A quantity with magnitude and direction that adds by the parallelogram rule.
T: Pseudovector | A quantity like torque or angular momentum that rotates like a vector but does not flip under reflection.
SUM: A scalar has magnitude only; a vector has magnitude and direction and adds by the parallelogram rule.
SUM: Resolve vectors into perpendicular components, add those, then find the magnitude and direction.
SUM: Some scalars can be negative, and negative does not mean vector.
Q: Is work a scalar or a vector? | A scalar (the dot product of force and displacement), though it can be negative.
Q: How do you find the magnitude of a vector from its components? | |A| = √(A_{x}^{2} + A_{y}^{2} + A_{z}^{2}).
Q: What is a pseudovector? | A quantity like angular momentum that rotates like a vector but does not change sign under reflection.
M1#physics-u01-06-q1: Which is a vector? | Momentum | Kinetic energy | Temperature | Power | Momentum p = mv has the direction of v.
M2#physics-u01-06-q2: Forces of 6 N and 8 N act at 90° to each other. What is the size of the resultant? | 10 N | 14 N | 2 N | 48 N | √(6^{2} + 8^{2}) = 10 N.
M3#physics-u01-06-q3: Two forces of 5 N give a resultant of 5 N. What is the angle between them? | 120° | 60° | 90° | 45° | R^{2} = 25 + 25 + 50 cos θ = 25, so cos θ = −1/2 and θ = 120°.
EXAM2#physics-u01-06-e1@1: Explain why electric charge is a scalar quantity even though it can be negative. | 2 | A scalar has magnitude only, but a vector has magnitude and direction. Charge needs no direction, and some scalars can be negative, so negative does not mean vector. | A scalar has magnitude only, a vector has magnitude and direction ; → Charge needs no direction, and some scalars can be negative, so negative does not mean vector | Saying a quantity that can be negative must be a vector ; Giving the definitions without linking them to charge having no direction
EXAM2#physics-u01-06-e2@2: Calculate the magnitude and direction of the resultant of a 6.0 N force acting east and an 8.0 N force acting north. | 4 | The forces are perpendicular components, so add them using R = √(Rx² + Ry²). The magnitude is √(6.0² + 8.0²) = 10 N. For the direction, tan φ = 8.0/6.0, so the direction is 53° north of east. | Perpendicular components added (R = √(Rx² + Ry²)) ; Magnitude 10 N (√(6.0² + 8.0²)) ; Direction from tan φ (8.0/6.0) ; Direction 53° north of east | Adding the forces as scalars to get 14 N ; Giving an angle without saying which direction it is measured from
EXAM3#physics-u01-06-e3@3: Describe how a pseudovector such as torque, and a rank-2 tensor such as stress, differ from an ordinary vector. | 3 | Pseudovectors behave like vectors under rotation, but pseudovectors don't flip under reflection. Tensors such as stress or the moment of inertia need two indices, unlike a vector. | Pseudovectors behave like vectors under rotation ; Pseudovectors don't flip under reflection ; Tensors such as stress or moment of inertia need two indices | Saying a pseudovector has no direction ; Saying a tensor is just a large vector

## Significant figures and scientific notation
S: Significant figures carry the precision of a measurement; scientific notation (a × 10^{n}, 1 ≤ a < 10) makes size and precision explicit. A result should never claim more precision than its data.
LV: Year 1 · Foundation
O: Identify the number of significant figures in a value
O: Apply the rules for significant figures when multiplying, dividing, adding and subtracting
O: Apply the rule to quote a value with its uncertainty to the same decimal place
PRE: Physical quantities and observables
H: Counting significant figures
- Non-zero digits always count; zeros between them count (4.05 has 3).
- Leading zeros never count (0.0042 has 2).
- Trailing zeros after a decimal point count (2.50 has 3); in 2500 it's ambiguous, so write 2.5 × 10^{3} or 2.50 × 10^{3}.
H: Rules for results
- **Multiplying or dividing**: keep the fewest significant figures of the inputs.
- **Adding or subtracting**: keep the fewest decimal places.
- Keep extra digits during the working; round once, at the end.
X: A car travels 125.0 m in 4.2 s. What is its average speed?
> 125.0/4.2 = 29.761… m s^{-1}
> 4.2 has 2 significant figures, so v = 30 m s^{-1} (or 3.0 × 10^{1} m s^{-1})
H: Precision vs uncertainty
P: Significant figures are a rough guide. The proper statement is a value with an uncertainty: g = 9.81 ± 0.02 m s^{-2}. Quote the uncertainty to 1 (or 2) significant figures, and the value to the same decimal place.
!: Rounding in the middle of a long calculation lets errors build up; carry guard digits.
T: Significant figures | Digits that carry the precision of a measurement; leading zeros never count.
T: Scientific notation | Writing a number as a × 10^{n} with 1 ≤ a < 10, making size and precision explicit.
SUM: A result should never claim more precision than its data.
SUM: Products and quotients keep the fewest significant figures; sums and differences keep the fewest decimal places.
SUM: Keep extra digits during the working and round once, at the end.
Q: How many significant figures are in 0.00340? | Three (3, 4 and the trailing 0).
Q: What sets the significant figures of a product? | The input with the fewest significant figures.
Q: How should 1 250 000 with 3 significant figures be written? | 1.25 × 10^{6}.
M1#physics-u01-07-q1: How many significant figures in 6.020 × 10^{23}? | 4 | 3 | 24 | 2 | All digits of the coefficient count, including the trailing zero.
M2#physics-u01-07-q2: 12.11 m + 18.0 m + 1.013 m = ? | 31.1 m | 31.123 m | 31.12 m | 31 m | Addition keeps the fewest decimal places (one, from 18.0).
M2#physics-u01-07-q3: A value is 9.8165 with uncertainty 0.023. How should it be quoted? | 9.82 ± 0.02 | 9.8165 ± 0.023 | 9.8 ± 0.023 | 9.817 ± 0.02 | Round the uncertainty to 1 s.f. and the value to the same decimal place.
EXAM2#physics-u01-07-e1@1: State the number of significant figures in each of 0.0061, 7.003 and 5.20. | 3 | 0.0061 has 2 significant figures, because leading zeros never count. 7.003 has 4, because zeros between non-zero digits count. 5.20 has 3, because trailing zeros after a decimal point count. | 0.0061 has 2: leading zeros never count ; 7.003 has 4: zeros between non-zero digits count ; 5.20 has 3: trailing zeros after a decimal point count | Counting the leading zeros in 0.0061 ; Ignoring the trailing zero in 5.20
EXAM2#physics-u01-07-e2@2: Calculate the average speed of a trolley that travels 2.45 m in 1.3 s, to an appropriate number of significant figures. | 3 | The average speed before rounding is 2.45 / 1.3 = 1.88 m s⁻¹. When dividing, keep the fewest significant figures of the inputs, and 1.3 has the fewest significant figures (2). So the speed is given to 2 significant figures: 1.9 m s⁻¹. | Average speed before rounding (2.45 / 1.3 = 1.88 m s⁻¹) ; Dividing: keep the fewest significant figures of the inputs (1.3 has 2) ; → So the speed is given to 2 significant figures: 1.9 m s⁻¹ | Giving 1.88 or 1.885 m s⁻¹, more precision than the data ; Using decimal places instead of significant figures for a division
EXAM3#physics-u01-07-e3@3: Explain how a student should quote a result of g = 9.8132 m s⁻² with an uncertainty of 0.0245 m s⁻². | 3 | Quote the uncertainty to 1 significant figure, so it is 0.02 m s⁻². Quote the value to the same decimal place as the uncertainty, so g = 9.81. The result is g = 9.81 ± 0.02 m s⁻². | Quote the uncertainty to 1 significant figure (0.02 m s⁻²) ; Quote the value to the same decimal place as the uncertainty ; → Result g = 9.81 ± 0.02 m s⁻² | Quoting the value as 9.8132 with all its digits ; Rounding the uncertainty and value without linking the value to the uncertainty's decimal place

## Estimation and order-of-magnitude calculations
S: An order-of-magnitude estimate gets the answer to within a factor of about 10 using rough inputs. It tests whether a result is sensible, guides experiment design, and is a core physicist's skill (a "Fermi problem").
LV: Year 1 · Application
O: Estimate a quantity by breaking it into factors (Fermi decomposition)
O: Determine the order of magnitude of a quantity
O: Explain why errors in different factors tend to cancel
PRE: Unit conversions and prefixes
H: How to estimate
- Break the problem into factors you can guess (Fermi decomposition).
- Use round numbers and powers of ten; errors in different factors tend to cancel.
- Keep track of units throughout.
- Sanity-check against something known.
H: Useful numbers
- Human: mass ~70 kg, height ~1.7 m, power output ~100 W, walking speed ~1.5 m s^{-1}.
- Earth: radius 6.4 × 10^{6} m, mass 6 × 10^{24} kg, g ≈ 10 m s^{-2}; Earth–Sun 1.5 × 10^{11} m.
- Atom ~10^{-10} m; nucleus ~10^{-15} m; visible light ~5 × 10^{-7} m.
- Water: density 10^{3} kg m^{-3}; specific heat 4.2 kJ kg^{-1} K^{-1}.
X: Estimate the number of air molecules in a classroom.
> Volume ≈ 10 m × 8 m × 3 m ≈ 240 m^{3}
> At room conditions 1 mol occupies ~0.024 m^{3}, so n ≈ 10^{4} mol
> N ≈ 10^{4} × 6 × 10^{23} ≈ 6 × 10^{27} molecules
H: Order of magnitude
P: The order of magnitude of x is the power of ten nearest to it (often taken as round(log_{10} x)). Two quantities "differ by three orders of magnitude" when their ratio is about 1000.
!: Don't give an estimate to several significant figures. "About 6 × 10^{27}" is honest; "5.97 × 10^{27}" is false precision.
T: Fermi problem | An estimation problem solved by breaking it into factors that can be roughly guessed.
T: Order of magnitude | The power of ten nearest to a quantity.
SUM: An order-of-magnitude estimate gets the answer to within a factor of about 10 using rough inputs.
SUM: Break the problem into factors you can guess and use round numbers and powers of ten.
SUM: Don't give an estimate to several significant figures; that is false precision.
Q: What is a Fermi problem? | An estimation problem solved by breaking it into factors that can be roughly guessed.
Q: What is the order of magnitude of the Earth's radius in metres? | 10^{7} m (6.4 × 10^{6} m).
Q: Why do Fermi estimates often work well? | Over- and under-estimates of separate factors tend to partly cancel.
M1#physics-u01-08-q1: Roughly how many seconds are in a year? | 3 × 10^{7} | 3 × 10^{5} | 9 × 10^{9} | 5 × 10^{6} | 365 × 24 × 3600 ≈ 3.2 × 10^{7} s.
M2#physics-u01-08-q2: Estimate the kinetic energy of a sprinter at top speed. | ~4 kJ | ~40 J | ~400 kJ | ~4 MJ | ½ × 70 kg × (10 m s^{-1})^{2} ≈ 3.5 kJ.
M3#physics-u01-08-q3: About how many atoms are in a human body? | 10^{27} to 10^{28} | 10^{23} | 10^{33} | 10^{18} | ~70 kg mostly water (~0.018 kg mol^{-1}, 3 atoms per molecule): ~4000 mol × 3 × 6 × 10^{23} ≈ 7 × 10^{27}.
EXAM2#physics-u01-08-e1@1: Calculate an estimate of the number of air molecules in a room measuring 5 m × 4 m × 3 m. At room conditions 1 mol of gas occupies about 0.024 m³, and NA ≈ 6 × 10²³ mol⁻¹. | 3 | Volume ≈ 5 × 4 × 3 = 60 m³. Dividing the volume by 0.024 m³ gives about 2500 mol (2.5 × 10³). The number of molecules is about 2500 × 6 × 10²³ ≈ 1.5 × 10²⁷, so about 10²⁷ molecules. | Volume about 60 m³ ; Volume divided by 0.024 m³ gives about 2500 mol ; Number of molecules about 1.5 × 10²⁷ (2500 × 6 × 10²³) | Multiplying the volume by 0.024 m³ instead of dividing ; Giving the answer to several significant figures, which is false precision
EXAM2#physics-u01-08-e2@2: Calculate how many orders of magnitude larger the radius of the Earth (6.4 × 10⁶ m) is than an atom (about 10⁻¹⁰ m). | 3 | The order of magnitude of the Earth's radius is the power of ten nearest to 6.4 × 10⁶ m, which is 10⁷ m. The ratio is about 10⁷ / 10⁻¹⁰ = 10¹⁷. So they differ by 17 orders of magnitude. | Order of magnitude of the Earth's radius is the power of ten nearest to it (10⁷ m) ; Ratio about 10¹⁷ (10⁷ / 10⁻¹⁰) ; They differ by 17 orders of magnitude | Taking the order of magnitude of 6.4 × 10⁶ as 10⁶ ; Subtracting the powers the wrong way and getting −17 or 4
EXAM3#physics-u01-08-e3@3: Explain why a Fermi estimate built from several rough factors is usually within a factor of about 10 of the true answer. | 2 | Each factor is guessed using round numbers and powers of ten, so some guesses are too big and some too small. Errors in different factors tend to cancel, so the estimate gets the answer to within a factor of about 10. | Each factor is guessed using round numbers and powers of ten ; → Errors in different factors tend to cancel, so the answer is within a factor of about 10 | Saying the errors in each factor add up ; Saying errors cancel without linking this to the answer being within a factor of about 10

## Physical constants
S: Physical constants are quantities that appear in the laws of nature and have the same value everywhere. Some are now exact by definition; others are measured; the dimensionless ones are the deep mysteries.
LV: Year 1 · Foundation
O: Distinguish exact defining constants from measured constants
O: Explain why dimensionless constants are unit-independent
O: Recall that c^{2} = 1/(μ_{0}ε_{0}) links the measured constants to c
PRE: SI base and derived units
H: The defining constants (exact)
- c = 299 792 458 m s^{-1}; h = 6.626 070 15 × 10^{-34} J s; e = 1.602 176 634 × 10^{-19} C
- k_{B} = 1.380 649 × 10^{-23} J K^{-1}; N_{A} = 6.022 140 76 × 10^{23} mol^{-1}
H: Measured constants
- G = 6.674 × 10^{-11} N m^{2} kg^{-2}: the least precisely known (about 2 parts in 10^{5}).
- ε_{0} = 8.854 × 10^{-12} F m^{-1} and μ_{0} ≈ 4π × 10^{-7} H m^{-1}, with c^{2} = 1/(μ_{0}ε_{0}).
- m_{e} = 9.109 × 10^{-31} kg; m_{p} = 1.673 × 10^{-27} kg.
- R = N_{A}k_{B} = 8.314 J mol^{-1} K^{-1}; σ = 5.670 × 10^{-8} W m^{-2} K^{-4}.
H: Dimensionless constants
E: α = e^{2}/(4πε_{0}ħc) ≈ 1/137.036 :: the fine-structure constant, the strength of electromagnetism
E: m_{p}/m_{e} ≈ 1836.15 :: proton-to-electron mass ratio
P: A dimensionless constant has the same value in any system of units, so only these say something about nature rather than about our unit choices. Why they have the values they do is unknown.
K: Constants with dimensions can be set to 1 by choosing units (natural units: c = ħ = 1). Dimensionless constants cannot.
!: Don't confuse g (local gravitational field strength, ~9.81 N kg^{-1}) with G (the universal gravitational constant).
T: Fine-structure constant | α ≈ 1/137, a dimensionless measure of the strength of electromagnetism.
T: Natural units | Units chosen so that constants with dimensions, such as c and ħ, equal 1.
SUM: Physical constants appear in the laws of nature and have the same value everywhere.
SUM: Some constants are now exact by definition while others, such as G, are measured.
SUM: Only dimensionless constants have the same value in any system of units.
Q: Which fundamental constant is known least precisely? | The gravitational constant G.
Q: What is the fine-structure constant, approximately? | α ≈ 1/137, a dimensionless measure of the strength of electromagnetism.
Q: How are c, ε_{0} and μ_{0} related? | c^{2} = 1/(μ_{0}ε_{0}).
M1#physics-u01-09-q1: Which constant has an exact defined value in the SI? | Boltzmann constant | Gravitational constant | Electron mass | Fine-structure constant | k_{B} was fixed exactly in 2019 to define the kelvin.
M2#physics-u01-09-q2: Why are dimensionless constants considered more fundamental? | Their values don't depend on the choice of units | They are always exact | They can be calculated from theory | They are all close to 1 | Only unit-independent numbers can tell different possible universes apart.
M2#physics-u01-09-q3: What is R/N_{A}? | The Boltzmann constant | The Stefan constant | The Faraday constant | Planck's constant | R = N_{A}k_{B}, so k_{B} = R/N_{A}.
EXAM2#physics-u01-09-e1@1: Compare exact defining constants with measured constants, giving an example of each. | 3 | Defining constants such as c or h are exact by definition. Measured constants such as G are known only as precisely as they can be measured. G is the least precisely known, to about 2 parts in 10⁵. | Defining constants are exact by definition (such as c or h) ; Measured constants such as G are known only as precisely as they can be measured ; G is the least precisely known (about 2 parts in 10⁵) | Giving G as an exact constant ; Confusing g, the local gravitational field strength, with G
EXAM3#physics-u01-09-e2@2: Explain why only dimensionless constants, such as the fine-structure constant, say something about nature itself. | 3 | A dimensionless constant has the same value in any system of units. Constants with dimensions can be set to 1 by choosing units, as in natural units with c = ħ = 1. So only dimensionless constants say something about nature rather than about our unit choices. | A dimensionless constant has the same value in any system of units ; Constants with dimensions can be set to 1 by choosing units (natural units) ; → So only dimensionless constants say something about nature rather than about our unit choices | Saying dimensionless constants are exact by definition ; Not linking unit independence to what the constant says about nature
EXAM2#physics-u01-09-e3@3: Calculate the speed of light from μ₀ = 4π × 10⁻⁷ H m⁻¹ and ε₀ = 8.854 × 10⁻¹² F m⁻¹. | 3 | Use c² = 1/(μ₀ε₀), which links the measured constants to c. The product of the measured constants is μ₀ε₀ = 4π × 10⁻⁷ × 8.854 × 10⁻¹² ≈ 1.113 × 10⁻¹⁷, so c² ≈ 8.99 × 10¹⁶ m² s⁻². So the value of the constant c ≈ 3.00 × 10⁸ m s⁻¹. | Links the measured constants to c (c² = 1/(μ₀ε₀)) ; Product of the measured constants (μ₀ε₀ ≈ 1.113 × 10⁻¹⁷) ; Value of the constant (c ≈ 3.00 × 10⁸ m s⁻¹) | Forgetting to take the square root ; Using c = μ₀ε₀ instead of its reciprocal

## Mathematical modelling
S: A mathematical model represents a physical system with variables and equations so its behaviour can be predicted. Building one means choosing what matters, writing laws as equations, solving, and testing against reality.
LV: Year 1 · Application
O: Outline the stages of the modelling cycle
O: Compare linear and nonlinear, analytic and numerical, empirical and mechanistic models
O: Use data to validate an exponential cooling model
PRE: Dimensional analysis
H: The modelling cycle
- **Identify** the system, the question and the quantities that matter.
- **Assume**: decide what to neglect (friction, air resistance, the size of an object).
- **Formulate**: apply laws (Newton's second law, conservation of energy, Kirchhoff's rules) to get equations.
- **Solve** analytically, approximately or numerically.
- **Validate**: compare with data; check limits, units and orders of magnitude.
- **Refine**: add what was neglected if the model fails.
H: Types of model
- Analytic (closed-form) vs numerical (simulation).
- Continuous (differential equations) vs discrete (difference equations, cellular automata).
- Linear vs nonlinear: linear models obey superposition; nonlinear ones can be chaotic.
- Empirical (fitted to data) vs mechanistic (derived from principles).
X: Model a cooling cup of tea.
> Assume the heat loss rate is proportional to the temperature difference: dT/dt = −k(T − T_{room})
> Solve: T(t) = T_{room} + (T_{0} − T_{room}) e^{−kt}
> Validate: measure T(t); a straight line of ln(T − T_{room}) against t confirms the model and gives k
K: "All models are wrong, but some are useful" (George Box). A model is judged by how well it predicts in its domain, not by being literally true.
!: Fitting many parameters to a few data points can match anything and predict nothing (overfitting).
T: Model | A representation of a physical system with variables and equations so its behaviour can be predicted.
T: Superposition | Property of linear models: the response to a sum of inputs is the sum of the responses.
T: Overfitting | Fitting many parameters to few data points so the model matches anything and predicts nothing.
SUM: Building a model means identifying, assuming, formulating, solving, validating and refining.
SUM: Linear models obey superposition; nonlinear ones can be chaotic.
SUM: A model is judged by how well it predicts in its domain, not by being literally true.
Q: What are the main stages of the modelling cycle? | Identify, assume, formulate, solve, validate, refine.
Q: What property do linear models have that nonlinear ones generally lack? | Superposition: the response to a sum of inputs is the sum of the responses.
Q: How can you test an exponential cooling model with data? | Plot ln(T − T_{room}) against t; a straight line supports it and its gradient gives −k.
M1#physics-u01-10-q1: Which step checks a model against measurements? | Validation | Formulation | Idealisation | Discretisation | Validation compares predictions with data.
M2#physics-u01-10-q2: A model with 12 parameters fits 10 data points perfectly. What is the concern? | Overfitting: it may have no predictive power | It must be correct | It is underdetermined so cannot be solved | It violates conservation of energy | More free parameters than data can fit noise, not physics.
EXAM2#physics-u01-10-e1@1: Outline the stages of the modelling cycle. | 4 | Identify the system, the question and the quantities that matter. Assume: decide what to neglect. Formulate: apply laws to get equations. Solve analytically, approximately or numerically. Validate: compare with data. Refine: add what was neglected if the model fails. | Identify the system, the question and the quantities that matter ; Assume: decide what to neglect ; Formulate: apply laws to get equations ; Solve analytically, approximately or numerically ; Validate: compare with data ; Refine: add what was neglected if the model fails | Leaving out validation against data ; Listing the stages in the wrong order, such as solving before formulating
EXAM2#physics-u01-10-e2@2: Compare empirical and mechanistic models, and linear and nonlinear models. | 4 | Empirical models are fitted to data, while mechanistic models are derived from principles. Linear models obey superposition, while nonlinear models can be chaotic. | Empirical models are fitted to data ; Mechanistic models are derived from principles ; Linear models obey superposition ; Nonlinear models can be chaotic | Describing only one model of each pair ; Saying nonlinear models are always random
EXAM3#physics-u01-10-e3@3: Explain how measurements of a cooling cup of tea could be used to validate the model T(t) = Troom + (T0 − Troom)e^(−kt) and find k. | 4 | Measure T(t) as the tea cools. Plot a line of ln(T − Troom) against t. A straight line confirms the model. The line also gives k. | Measure T(t) as the tea cools ; Line of ln(T − Troom) against t ; → A straight line confirms the model ; The line gives k | Plotting T against t and expecting a straight line ; Not linking a straight line to confirming the model

## Idealisation and simplifying assumptions
S: Idealisation replaces a messy real system with a simpler one that keeps the essential physics: point masses, frictionless surfaces, ideal gases, thin lenses. The skill is knowing when the simplification is valid.
LV: Year 1 · Evaluation
O: Identify common idealisations such as point particles, rigid bodies and ideal gases
O: Justify a simplification by estimating the ratio of the neglected effect to the main effect
O: Evaluate when an idealisation fails in a different regime
PRE: Mathematical modelling
H: Common idealisations
- **Point particle**: size irrelevant when it is much smaller than the distances involved.
- **Rigid body**: deformation negligible.
- **Frictionless, massless, inextensible**: strings, pulleys and surfaces in mechanics.
- **Ideal gas**: point molecules with no forces between them except in collisions.
- **Ideal components**: zero-resistance wires, ideal voltmeters (infinite resistance), ideal ammeters (zero resistance).
- **Small-angle approximation**: sin θ ≈ θ, cos θ ≈ 1 − θ^{2}/2 for θ ≪ 1 rad.
H: Justifying a simplification
P: An approximation is justified when the neglected effect is small compared with the effect kept. Compare their sizes: estimate the ratio of the neglected term to the main term. If it is ≪ 1, you are safe; if it is close to 1, the model needs that term.
X: When can air resistance on a falling ball be neglected?
> Drag ≈ ½ρC_{d}Av^{2}; weight = mg
> For a 0.06 kg tennis ball at 5 m s^{-1}: drag ≈ ½ × 1.2 × 0.5 × 0.0034 × 25 ≈ 0.026 N; weight ≈ 0.59 N
> Ratio ~4%: fine for a rough model, not for a precise one; at 30 m s^{-1} drag exceeds the weight
D: phys-u01-tennis-ball-5
D: phys-u01-tennis-ball-30
K: Idealisations are not errors. They are controlled approximations, and a good physicist states them and checks their limits.
!: An idealisation valid in one regime can fail badly in another (the small-angle pendulum at 60°, ideal gas at high pressure).
T: Idealisation | Replacing a messy real system with a simpler one that keeps the essential physics.
T: Small-angle approximation | sin θ ≈ θ and cos θ ≈ 1 − θ^{2}/2 for θ ≪ 1 rad.
SUM: Idealisation keeps the essential physics while neglecting small effects.
SUM: An approximation is justified when the neglected effect is small compared with the effect kept.
SUM: An idealisation valid in one regime can fail badly in another.
Q: When can an object be treated as a point particle? | When its size is negligible compared with the other distances in the problem, and rotation doesn't matter.
Q: What is the small-angle approximation for sin θ? | sin θ ≈ θ (in radians) for θ ≪ 1.
Q: How do you check an approximation is valid? | Estimate the ratio of the neglected effect to the retained one; it should be ≪ 1.
M1#physics-u01-11-q1: An ideal voltmeter has what resistance? | Infinite | Zero | Equal to the circuit's | 1 MΩ exactly | It should draw no current from the circuit it measures.
M2#physics-u01-11-q2: The small-angle approximation for a pendulum is about 1% wrong at around which amplitude? | 0.4 rad (about 23°) | 0.04 rad | 1.0 rad | 1.5 rad | The period's correction is about θ_{0}^{2}/16; this reaches 1% near θ_{0} ≈ 0.4 rad.
EXAM2#physics-u01-11-e1@1: Identify the idealisation used in each case: (a) a planet treated as having no size, (b) gas molecules treated as having no forces between them except in collisions, (c) a connecting wire treated as having no resistance. | 3 | (a) A point particle. (b) An ideal gas. (c) An ideal component, a zero-resistance wire. | Point particle ; Ideal gas ; Ideal component (zero-resistance wire) | Calling (a) a rigid body ; Calling (b) a frictionless surface
EXAM3#physics-u01-11-e2@2: Justify neglecting air resistance in a rough model of a 0.06 kg tennis ball falling at 5 m s⁻¹, when the drag on it is about 0.026 N. Take g ≈ 9.8 m s⁻². | 4 | The weight = mg = 0.06 × 9.8 ≈ 0.59 N. The ratio of drag to weight ≈ 0.026 / 0.59 ≈ 4%. The neglected effect is small compared with the effect kept, so the ratio is much less than 1. So the approximation is fine for a rough model, but not for a precise one. | Weight = mg ≈ 0.59 N ; Ratio of drag to weight ≈ 4% ; The neglected effect is small compared with the effect kept ; → So the approximation is fine for a rough model but not for a precise one | Comparing drag with mass instead of weight ; Working out the ratio without linking it to whether the model is rough or precise
EXAM2#physics-u01-11-e3@3: Explain why the small-angle approximation fails for a pendulum swinging out to 60°. | 2 | The small-angle approximation sin θ ≈ θ needs θ ≪ 1 rad. 60° is about 1 rad, so the neglected effect is not small and the idealisation fails in this regime. | The small-angle approximation needs θ ≪ 1 rad ; → 60° is about 1 rad, so the neglected effect is not small and the idealisation fails | Saying the approximation fails because 60 is a large number of degrees, without converting to radians ; Not linking the size of the angle to the neglected effect

## Deterministic and probabilistic models
S: A deterministic model gives one future from a given present; a probabilistic model gives a distribution of possible outcomes. Physics uses both: probability enters through ignorance (statistical mechanics, chaos) or, in quantum mechanics, fundamentally.
LV: Year 1 · Foundation
O: Distinguish deterministic and probabilistic models
O: Explain how probability enters through many degrees of freedom, chaos and quantum mechanics
O: Calculate relative fluctuations using 1/√N
PRE: Mathematical modelling
H: Deterministic models
P: Newtonian mechanics and Maxwell's equations are deterministic: exact initial conditions fix the whole future. Laplace imagined an intellect that could predict everything from the present state.
H: Where probability comes in
- **Many degrees of freedom**: we cannot track 10^{23} molecules, so we describe them with distributions (Maxwell–Boltzmann). This is statistical mechanics.
- **Chaos**: deterministic but sensitive to initial conditions; errors grow like e^{λt} (λ is the Lyapunov exponent), so long-term prediction becomes probabilistic in practice.
- **Quantum mechanics**: the Born rule gives probabilities |ψ|^{2}; according to standard quantum mechanics, the randomness of outcomes (e.g. which nucleus decays next) is fundamental, not due to ignorance.
- **Measurement noise**: every measurement is modelled as a value plus a random error.
E: P(x) = |ψ(x)|^{2} :: Born rule: probability density of finding a particle at x
E: N(t) = N_{0} e^{−λt} :: radioactive decay: deterministic for large N, random for single nuclei
X: A sample has 10^{20} nuclei; another has 10. Which follows N_{0}e^{−λt} closely?
> Fluctuations scale like √N, so relative fluctuations are 1/√N
> 10^{20}: 10^{-10} (smooth exponential); 10: about 30% (visibly random)
D: phys-u01-decay-fluctuations
!: Chaotic does not mean random. A chaotic system follows exact laws; it is unpredictable only because we can't know the initial state perfectly.
T: Chaos | Deterministic behaviour that is sensitive to initial conditions, with errors growing like e^{λt}.
T: Born rule | The probability density of finding a particle at x is the square of the magnitude of ψ(x).
SUM: A deterministic model gives one future; a probabilistic model gives a distribution of outcomes.
SUM: Relative fluctuations scale as 1/√N, so large samples look deterministic.
SUM: Chaotic does not mean random: a chaotic system follows exact laws.
Q: What is the Born rule? | The probability density for finding a particle at x is |ψ(x)|^{2}.
Q: How do relative fluctuations scale with the number N of independent events? | As 1/√N.
Q: Is a chaotic system deterministic? | Yes; it follows deterministic laws but is extremely sensitive to initial conditions.
M1#physics-u01-12-q1: Which is a fundamentally probabilistic process in standard physics? | The decay time of a single radioactive nucleus | The orbit of the Moon | A ball rolling down a ramp | Current in a resistor | Quantum decay of an individual nucleus is random in principle.
M2#physics-u01-12-q2: Weather can't be forecast beyond about two weeks mainly because: | Small errors in initial conditions grow exponentially (chaos) | The laws of fluid dynamics are unknown | Weather is a quantum process | Computers are too slow | Atmospheric dynamics are chaotic, with a short Lyapunov time.
EXAM2#physics-u01-12-e1@1: Compare deterministic and probabilistic models. | 2 | A deterministic model gives one future from a given present. A probabilistic model gives a distribution of possible outcomes. | A deterministic model gives one future from a given present ; A probabilistic model gives a distribution of possible outcomes | Saying a probabilistic model gives no prediction at all ; Describing only one of the two models
EXAM2#physics-u01-12-e2@2: Explain why a chaotic system is unpredictable in the long term even though it follows exact laws. | 3 | A chaotic system is deterministic and follows exact laws. It is sensitive to initial conditions: errors grow like e^(λt). We can't know the initial state perfectly, so long-term prediction becomes probabilistic in practice. | A chaotic system is deterministic and follows exact laws ; It is sensitive to initial conditions, with errors that grow like e^(λt) ; → We can't know the initial state perfectly, so long-term prediction becomes probabilistic in practice | Saying chaotic means random ; Not linking errors in the initial state to long-term prediction becoming probabilistic
EXAM3#physics-u01-12-e3@3: Calculate the relative fluctuations for a radioactive sample of 10⁶ nuclei and for one of 100 nuclei, and explain which sample follows N0e^(−λt) closely. | 4 | Relative fluctuations are 1/√N. For 10⁶ nuclei the relative fluctuation is 1/1000 = 10⁻³, or 0.1%. For 100 nuclei it is 1/10 = 0.1, or 10%. So the large sample follows the smooth exponential closely, while the small one is visibly random. | Relative fluctuations are 1/√N ; 10⁶ nuclei: relative fluctuation 10⁻³ (0.1%) ; 100 nuclei: relative fluctuation 0.1 (10%) ; → So the large sample follows the smooth exponential closely, while the small one is visibly random | Using √N instead of 1/√N ; Working out the fluctuations without linking them to which sample follows the exponential

## Conservation laws
S: A conservation law states that some quantity of an isolated system stays constant however the system changes. Energy, momentum, angular momentum and charge are conserved in every known interaction, and conservation laws are often the fastest route to an answer.
LV: Year 1 · Application
O: State the main conservation laws and when each applies
O: Apply conservation of momentum to a collision and calculate the kinetic energy lost
O: Distinguish local and global conservation
PRE: Scalar and vector quantities
H: The main conservation laws
- **Energy**: total energy is constant; it changes form (kinetic, potential, thermal, radiation, mass via E = mc^{2}).
- **Linear momentum**: constant when the net external force is zero.
- **Angular momentum**: constant when the net external torque is zero.
- **Electric charge**: conserved locally (a continuity equation).
- **Baryon and lepton number**: conserved in all observed processes.
- Approximately conserved: strangeness (broken by the weak force), parity.
E: Σp_{before} = Σp_{after} :: isolated system
E: ∂ρ/∂t + ∇·J = 0 :: local conservation of charge (continuity equation)
X: A 2.0 kg trolley at 3.0 m s^{-1} hits and sticks to a stationary 1.0 kg trolley. Find the final speed and the kinetic energy lost.
> Momentum: 2.0 × 3.0 = 3.0 v, so v = 2.0 m s^{-1}
> KE before = ½ × 2 × 9 = 9.0 J; after = ½ × 3 × 4 = 6.0 J; 3.0 J becomes heat and sound
D: phys-u01-collision-energy
H: Local vs global
P: Local conservation is stronger than global: charge can't vanish here and appear on the Moon; it must flow through the space in between. Field theories express this with continuity equations.
K: Conservation laws let you relate "before" and "after" without knowing the details of what happened in between.
!: Kinetic energy is not conserved in inelastic collisions, but total energy and momentum still are.
T: Conservation law | A statement that some quantity of an isolated system stays constant however the system changes.
T: Continuity equation | ∂ρ/∂t + ∇·J = 0, expressing local conservation of charge.
SUM: Energy, momentum, angular momentum and charge are conserved in every known interaction.
SUM: Conservation laws relate before and after without knowing the details in between.
SUM: Kinetic energy is not conserved in inelastic collisions, but total energy and momentum still are.
Q: When is linear momentum conserved? | When the net external force on the system is zero.
Q: What does local conservation of charge mean? | Charge can only change in a region by flowing through its boundary (∂ρ/∂t + ∇·J = 0).
Q: In an inelastic collision what is conserved? | Momentum and total energy; kinetic energy is not.
M1#physics-u01-13-q1: A skater pulls in their arms and spins faster. Which quantity is conserved? | Angular momentum | Kinetic energy | Angular velocity | Moment of inertia | No external torque, so L = Iω is constant; I falls so ω rises.
M2#physics-u01-13-q2: A 60 kg person jumps off a 140 kg boat at 2.0 m s^{-1}. The boat was at rest. What is the boat's speed? | 0.86 m s^{-1} | 2.0 m s^{-1} | 4.7 m s^{-1} | 0.43 m s^{-1} | 0 = 60 × 2.0 − 140v, so v = 0.86 m s^{-1} the other way.
M3#physics-u01-13-q3: Which process is forbidden by a conservation law? | p → e^{+} + γ | n → p + e^{−} + ν̄_{e} | γ → e^{−} + e^{+} near a nucleus | π^{0} → γ + γ | p → e^{+} + γ would violate baryon number (and lepton number).
EXAM2#physics-u01-13-e1@1: State the conditions under which linear momentum and angular momentum are conserved. | 2 | Linear momentum is constant when the net external force is zero. Angular momentum is constant when the net external torque is zero. | Linear momentum is constant when the net external force is zero ; Angular momentum is constant when the net external torque is zero | Saying momentum is conserved only in elastic collisions ; Swapping force and torque
EXAM3#physics-u01-13-e2@2: Calculate the final speed and the kinetic energy lost when a 3.0 kg trolley moving at 4.0 m s⁻¹ hits and sticks to a stationary 1.0 kg trolley. | 5 | Momentum before = momentum after: 3.0 × 4.0 = 4.0 v, so the final speed is 3.0 m s⁻¹. Kinetic energy before = ½ × 3.0 × 4.0² = 24 J. Kinetic energy after = ½ × 4.0 × 3.0² = 18 J. Kinetic energy lost = 6.0 J, which becomes heat and sound. | Momentum before = momentum after (3.0 × 4.0 = 4.0 v) ; Final speed 3.0 m s⁻¹ ; Kinetic energy before = 24 J ; Kinetic energy after = 18 J ; Kinetic energy lost = 6.0 J | Using only the 3.0 kg mass after the collision ; Assuming kinetic energy is conserved in this inelastic collision
EXAM2#physics-u01-13-e3@3: Explain why local conservation of charge is a stronger statement than global conservation. | 3 | Global conservation says only that the total charge stays constant. Local conservation means charge can't vanish in one place and appear somewhere far away, such as on the Moon. It must flow through the space in between, which is described by a continuity equation. | Global conservation: the total charge stays constant ; Local conservation: charge can't vanish here and appear far away (on the Moon) ; → Charge must flow through the space in between, described by a continuity equation | Saying local means charge is conserved only in small systems ; Not linking local conservation to charge flowing through the space in between

## Symmetry and invariance
S: A symmetry is a transformation that leaves the laws of physics unchanged. Noether's theorem shows that every continuous symmetry of the laws corresponds to a conserved quantity: the deepest reason conservation laws exist.
LV: Year 1 · Foundation
O: State Noether's theorem and link each continuous symmetry to its conserved quantity
O: Distinguish continuous and discrete, global and local symmetries
O: Describe spontaneous symmetry breaking
PRE: Conservation laws
H: Noether's theorem
- Time-translation symmetry (laws the same today and tomorrow) → **energy** conservation.
- Space-translation symmetry (same here and there) → **linear momentum** conservation.
- Rotational symmetry (no preferred direction) → **angular momentum** conservation.
- Global phase (gauge) symmetry of the wavefunction → **charge** conservation.
H: Kinds of symmetry
- **Continuous** (rotations by any angle) vs **discrete** (reflection P, time reversal T, charge conjugation C).
- **Global** vs **local (gauge)**: requiring local gauge symmetry forces the existence of force fields; electromagnetism follows from local U(1) symmetry.
- **Invariance** of a quantity (the spacetime interval in relativity) vs **covariance** of an equation (keeps its form).
H: Broken symmetries
P: A symmetry of the laws need not be a symmetry of the state. A ferromagnet's laws have no preferred direction, but below the Curie temperature the magnetisation picks one: spontaneous symmetry breaking. The Higgs mechanism is the same idea for particle masses. The weak force violates P and CP outright.
K: Symmetry arguments often solve problems with no calculation: by symmetry, the field at the centre of a uniform ring of charge is zero.
!: Energy is not conserved in systems whose laws change in time (an expanding universe, a driven oscillator); Noether tells you exactly why.
T: Symmetry | A transformation that leaves the laws of physics unchanged.
T: Noether's theorem | Every continuous symmetry of the laws corresponds to a conserved quantity.
T: Spontaneous symmetry breaking | When the laws have a symmetry but the state, such as a ferromagnet below the Curie temperature, does not.
SUM: Noether's theorem: every continuous symmetry corresponds to a conserved quantity.
SUM: Time-translation symmetry gives energy conservation; space translation gives momentum; rotation gives angular momentum.
SUM: A symmetry of the laws need not be a symmetry of the state.
Q: State Noether's theorem informally. | Every continuous symmetry of the laws of physics corresponds to a conserved quantity.
Q: Which symmetry gives conservation of energy? | Invariance under translation in time.
Q: What is spontaneous symmetry breaking? | When the laws have a symmetry but the system's lowest-energy state does not.
M1#physics-u01-14-q1: Conservation of angular momentum follows from which symmetry? | Rotational invariance | Time-translation invariance | Reflection symmetry | Gauge invariance | Noether: rotations ↔ angular momentum.
M2#physics-u01-14-q2: Which interaction violates parity symmetry? | The weak interaction | Electromagnetism | Gravity | The strong interaction | Wu's 1957 cobalt-60 experiment showed the weak force distinguishes left from right.
M3#physics-u01-14-q3: In cosmology, why isn't the energy of light conserved as the universe expands? | The expanding spacetime isn't time-translation invariant | Photons are absorbed by dark matter | Energy is never conserved in relativity | Light loses energy to friction with space | Without time-translation symmetry, Noether's theorem gives no energy conservation; photons redshift.
EXAM2#physics-u01-14-e1@1: State Noether's theorem and give the conserved quantity linked to time-translation symmetry and to rotational symmetry. | 3 | Noether's theorem: every continuous symmetry of the laws corresponds to a conserved quantity. Time-translation symmetry gives energy conservation. Rotational symmetry gives angular momentum conservation. | Every continuous symmetry of the laws corresponds to a conserved quantity ; Time-translation symmetry gives energy conservation ; Rotational symmetry gives angular momentum conservation | Pairing rotational symmetry with linear momentum ; Saying every symmetry, including discrete ones, gives a conserved quantity
EXAM2#physics-u01-14-e2@2: Compare continuous and discrete symmetries, giving an example of each. | 2 | Continuous symmetries can act by any amount, such as rotations by any angle. Discrete symmetries cannot, such as reflection P, time reversal T or charge conjugation C. | Continuous symmetries such as rotations by any angle ; Discrete symmetries such as reflection P, time reversal T or charge conjugation C | Giving rotation by any angle as a discrete symmetry ; Giving examples without saying which kind each is
EXAM3#physics-u01-14-e3@3: Explain how a ferromagnet shows spontaneous symmetry breaking. | 3 | A ferromagnet's laws have no preferred direction. Below the Curie temperature the magnetisation picks one direction. So a symmetry of the laws need not be a symmetry of the state: this is spontaneous symmetry breaking. | The laws have no preferred direction ; Below the Curie temperature the magnetisation picks one direction ; → A symmetry of the laws need not be a symmetry of the state | Saying the laws themselves change below the Curie temperature ; Not linking the chosen direction to the state being less symmetric than the laws

## Physical laws, principles and theories
S: Physicists use these words for different things. A law summarises a regularity, often as an equation; a principle is a broad guiding statement; a theory is an explanatory framework that ties laws together and makes new predictions.
LV: Year 1 · Foundation
O: Distinguish a law, a principle, a theory, a hypothesis and a model
O: Explain the correspondence between general relativity and Newtonian gravity
PRE: Mathematical modelling
H: Definitions
- **Law**: a concise, empirically tested regularity: Hooke's law, Ohm's law, Newton's law of gravitation, Snell's law. Many hold only in a range (Hooke's law up to the limit of proportionality).
- **Principle**: a general rule used to build theories: conservation of energy, the principle of relativity, least action, the Pauli exclusion principle, the equivalence principle.
- **Theory**: a well-tested framework of concepts, laws and mathematics: Newtonian mechanics, electromagnetism, quantum mechanics, general relativity.
- **Hypothesis**: a testable proposed explanation, not yet well established.
- **Model**: a simplified representation used to apply a theory to a particular system.
H: Theories in science
P: In everyday speech "theory" means a guess. In science it is the highest status an explanation reaches: general relativity is "only a theory" in the same sense as the theory that matter is made of atoms. Theories are never final; they are superseded by broader ones that reduce to them in a limit (correspondence).
X: How Newtonian gravity relates to general relativity.
> For weak fields and speeds ≪ c, GR's equations reduce to Newton's
> GR predicts what Newton can't: Mercury's 43″ per century extra perihelion shift, light bending, gravitational waves
K: Empirical laws (Ohm's law) describe; theories (the Drude model, band theory) explain why the law holds and when it fails.
!: Laws are not "proved" theories. Laws describe; theories explain. A law can be very well established and still only approximately true.
T: Law | A concise, empirically tested regularity, such as Hooke's law or Ohm's law, often holding only in a range.
T: Theory | A well-tested framework of concepts, laws and mathematics that explains laws and makes new predictions.
T: Correspondence | A new theory reduces to the old successful one in the domain where the old one worked.
SUM: A law summarises a regularity; a principle is a broad guiding statement; a theory is an explanatory framework.
SUM: Theories are superseded by broader ones that reduce to them in a limit.
SUM: Laws describe; theories explain.
Q: What is the difference between a law and a theory? | A law describes a regularity (often an equation); a theory is an explanatory framework that accounts for laws and predicts new phenomena.
Q: What is the correspondence principle? | A new theory must reproduce the old, successful theory in the domain where the old one worked.
Q: Give two examples of physical principles. | Conservation of energy; the principle of relativity; least action; Pauli exclusion; equivalence principle.
M1#physics-u01-15-q1: Ohm's law is best described as: | An empirical law with a limited range of validity | A fundamental principle | A complete theory of conduction | A hypothesis | V ∝ I holds for metallic conductors at constant temperature, not for diodes or lamps.
M2#physics-u01-15-q2: Which observation could Newtonian gravity NOT explain? | The extra precession of Mercury's perihelion | The shape of planetary orbits | The tides | The period of the Moon | General relativity accounts for the extra 43″ per century.
EXAM2#physics-u01-15-e1@1: Compare a law and a theory in physics. | 3 | A law is a concise, empirically tested regularity, often an equation. A theory is a well-tested framework of concepts, laws and mathematics. Laws describe, while theories explain why the law holds and when it fails. | A law is a concise, empirically tested regularity, often an equation ; A theory is a well-tested framework of concepts, laws and mathematics ; → Laws describe while theories explain why the law holds and when it fails | Saying a law is a theory that has been proved ; Using the everyday meaning of theory as a guess
EXAM2#physics-u01-15-e2@1: Define the term hypothesis and state how it differs from a model. | 2 | A hypothesis is a testable proposed explanation, not yet well established. A model is a simplified representation used to apply a theory to a particular system. | A hypothesis is a testable proposed explanation, not yet well established ; A model is a simplified representation used to apply a theory to a particular system | Saying a hypothesis is a guess that cannot be tested ; Saying a model is the same as a theory
EXAM3#physics-u01-15-e3@2: Explain how general relativity relates to Newtonian gravity. | 3 | For weak fields and speeds much less than c, GR's equations reduce to Newton's. This is correspondence: a broader theory reduces to the older one in a limit. GR also predicts what Newton can't, such as Mercury's extra perihelion shift, light bending and gravitational waves. | For weak fields and speeds much less than c, GR's equations reduce to Newton's ; Correspondence: a broader theory reduces to the older one in a limit ; GR predicts what Newton can't, such as Mercury's perihelion shift, light bending or gravitational waves | Saying general relativity proves Newtonian gravity wrong everywhere ; Leaving out the limit of weak fields and low speeds

## Classical and modern physics
S: Classical physics (mechanics, thermodynamics, electromagnetism before 1900) works superbly for everyday scales. Modern physics (relativity and quantum mechanics) was needed where it failed: at speeds near c, in strong gravity and at atomic scales.
LV: Year 1 · Foundation
O: Describe the failures of classical physics that started modern physics
O: Identify when relativistic or quantum effects become significant
PRE: Physical laws, principles and theories
H: The failures that started modern physics
- **Black-body radiation**: classical theory predicted infinite UV emission (the ultraviolet catastrophe); Planck's quantum hypothesis E = hf fixed it (1900).
- **Photoelectric effect**: electron energy depends on frequency, not intensity; Einstein's photons (1905).
- **Atomic stability and spectra**: classical electrons should spiral into the nucleus; Bohr (1913), then quantum mechanics (1925–26).
- **Constancy of the speed of light**: Michelson–Morley found no ether drift; special relativity (1905).
- **Mercury's perihelion**: general relativity (1915).
H: When do you need modern physics?
E: v/c ≳ 0.1 :: relativistic corrections become significant (γ − 1 ≈ 0.5%)
E: λ_{dB} = h/p ≳ size of the system :: quantum effects matter
E: GM/(rc^{2}) not ≪ 1 :: strong gravity needs general relativity
K: Modern physics doesn't make classical physics wrong in its domain; it shows where that domain ends. Engineers still design bridges with Newton.
!: Quantum effects are not only microscopic: superconductivity, lasers, semiconductors, the stability of matter and the colour of gold are quantum (and relativistic) phenomena you can see.
T: Ultraviolet catastrophe | The classical prediction that a black body emits infinite power at short wavelengths.
T: Michelson–Morley | The experiment that found no ether drift, leading to special relativity.
SUM: Modern physics was needed at speeds near c, in strong gravity and at atomic scales.
SUM: Black-body radiation, the photoelectric effect and atomic stability forced the quantum ideas.
SUM: Modern physics doesn't make classical physics wrong in its domain; it shows where that domain ends.
Q: What was the ultraviolet catastrophe? | The classical prediction that a black body emits infinite power at short wavelengths.
Q: Which experiment found no evidence for the ether? | The Michelson–Morley experiment (1887).
Q: When are quantum effects important for a particle? | When its de Broglie wavelength is comparable to or larger than the size of the system.
M1#physics-u01-16-q1: Which phenomenon required the photon concept? | The photoelectric effect | Refraction | Diffraction of sound | Thermal expansion | Electron emission depends on frequency, not intensity: light comes in quanta hf.
M2#physics-u01-16-q2: At what speed is γ about 1.005? | About 0.1c | About 0.01c | About 0.5c | About 0.9c | γ ≈ 1 + v^{2}/(2c^{2}) = 1.005 when v/c ≈ 0.1.
EXAM2#physics-u01-16-e1@1: Describe two failures of classical physics that started modern physics. | 4 | Black-body radiation: classical theory predicted infinite UV emission, the ultraviolet catastrophe. It was fixed by Planck's quantum hypothesis E = hf. The photoelectric effect: electron energy depends on frequency, not intensity. It was explained by Einstein's photons. | Black-body radiation: classical theory predicted infinite UV emission (the ultraviolet catastrophe) ; Fixed by Planck's quantum hypothesis (E = hf) ; Photoelectric effect: electron energy depends on frequency, not intensity ; Explained by Einstein's photons ; Atomic stability: classical electrons should spiral into the nucleus ; Michelson–Morley found no ether drift, leading to special relativity | Naming the failures without saying what classical physics got wrong ; Saying photoelectron energy depends on intensity
EXAM2#physics-u01-16-e2@2: Calculate v/c for an electron moving at 4.5 × 10⁷ m s⁻¹, taking c = 3.0 × 10⁸ m s⁻¹, and explain whether relativistic corrections are significant. | 3 | The electron speed compared with c is v/c = 4.5 × 10⁷ / 3.0 × 10⁸ = 0.15. Relativistic corrections become significant when v/c ≳ 0.1. So 0.15 is above 0.1 and relativistic corrections are significant. | Electron speed compared with c (v/c = 0.15) ; Relativistic corrections become significant when v/c ≳ 0.1 ; → 0.15 is above 0.1, so relativistic corrections are significant | Dividing c by v and getting 6.7 ; Calculating v/c without linking it to the 0.1 threshold
EXAM3#physics-u01-16-e3@2: Explain why modern physics does not make classical physics wrong. | 3 | Classical physics works superbly at everyday scales. Modern physics shows where the classical domain ends: at speeds near c, in strong gravity and at atomic scales. So classical physics is still right in its domain, which is why engineers still design bridges with Newton. | Classical physics works superbly at everyday scales ; Modern physics shows where the classical domain ends (speeds near c, strong gravity, atomic scales) ; → So classical physics is still right in its domain, and engineers still design bridges with Newton | Saying classical physics has been replaced and is no longer used ; Not linking the limits of the domain to classical physics still being right within it

## Microscopic and macroscopic descriptions
S: A macroscopic description uses a few bulk variables (pressure, temperature, volume); a microscopic one tracks the constituents (molecules, electrons). Statistical mechanics connects them, explaining bulk laws as averages over huge numbers of particles.
LV: Year 1 · Foundation
O: Distinguish a microstate from a macrostate
O: Relate temperature to mean molecular kinetic energy of an ideal gas
O: Explain what an emergent property is
PRE: Deterministic and probabilistic models
H: Two levels
- **Macrostate**: specified by bulk variables like P, V, T, U.
- **Microstate**: the exact state of every particle. One macrostate corresponds to an enormous number Ω of microstates.
E: S = k_{B} ln Ω :: Boltzmann's entropy: the bridge between levels
E: ½m⟨c^{2}⟩ = (3/2)k_{B}T :: temperature measures mean molecular kinetic energy (ideal gas)
H: Emergence
P: Some properties exist only at the macroscopic level: temperature, pressure, entropy, rigidity, superconductivity, phase transitions. They emerge from collective behaviour. "More is different" (P. W. Anderson): new laws appear at each level of complexity, even though nothing violates the microscopic laws.
X: Derive pressure from molecular collisions (outline).
> A molecule hitting a wall reverses its x-momentum: Δp = 2mc_{x}
> Summing over N molecules in volume V gives pV = (1/3)Nm⟨c^{2}⟩
> Combined with pV = Nk_{B}T, this gives ½m⟨c^{2}⟩ = (3/2)k_{B}T
K: Fluctuations relative to the mean scale as 1/√N; with N ~ 10^{23} they are invisible, which is why thermodynamics looks deterministic.
!: Temperature is not a property of a single molecule; it describes the distribution of energies in a large collection.
T: Macrostate | A state specified by bulk variables like P, V, T and U, corresponding to many microstates.
T: Microstate | The exact state of every particle in a system.
T: Emergence | Properties that exist only at the macroscopic level, such as temperature, arising from collective behaviour.
SUM: Statistical mechanics connects microscopic and macroscopic descriptions as averages over huge numbers of particles.
SUM: Boltzmann's entropy S = k_{B} ln Ω bridges the two levels.
SUM: Temperature is not a property of a single molecule.
Q: What is the difference between a microstate and a macrostate? | A microstate specifies every particle; a macrostate gives bulk variables, and corresponds to many microstates.
Q: What is Boltzmann's entropy formula? | S = k_{B} ln Ω, where Ω is the number of microstates.
Q: What does "emergent" mean in physics? | A property of the collective system that its individual parts don't have, like temperature or rigidity.
M1#physics-u01-17-q1: Which is a macroscopic variable? | Pressure | The velocity of one molecule | An electron's spin | A nucleus's position | Pressure is a bulk average.
M2#physics-u01-17-q2: The mean kinetic energy of an ideal gas molecule at 300 K is about: | 6 × 10^{-21} J | 4 × 10^{-23} J | 1 eV | 6 × 10^{-19} J | (3/2)k_{B}T = 1.5 × 1.38 × 10^{-23} × 300 ≈ 6.2 × 10^{-21} J (≈ 0.04 eV).
EXAM2#physics-u01-17-e1@1: Compare a microstate and a macrostate of a gas. | 3 | A macrostate is specified by bulk variables like P, V, T and U. A microstate is the exact state of every particle. One macrostate corresponds to an enormous number Ω of microstates. | A macrostate is specified by bulk variables like P, V, T and U ; A microstate is the exact state of every particle ; One macrostate corresponds to an enormous number of microstates (Ω) | Saying one macrostate corresponds to one microstate ; Swapping the two definitions
EXAM3#physics-u01-17-e2@2: Calculate the mean kinetic energy of a molecule of an ideal gas at 300 K. (kB = 1.38 × 10⁻²³ J K⁻¹) | 3 | Temperature measures mean molecular kinetic energy: ½m⟨c²⟩ = (3/2)kBT. The mean kinetic energy = (3/2) × 1.38 × 10⁻²³ × 300. So the mean kinetic energy ≈ 6.2 × 10⁻²¹ J. | Temperature measures mean molecular kinetic energy (½m⟨c²⟩ = (3/2)kBT) ; Mean kinetic energy = (3/2) × 1.38 × 10⁻²³ × 300 ; Mean kinetic energy ≈ 6.2 × 10⁻²¹ J | Leaving out the factor 3/2 ; Using the temperature in °C instead of kelvin
EXAM2#physics-u01-17-e3@3: Explain what is meant by an emergent property, using temperature as an example. | 3 | An emergent property exists only at the macroscopic level. It emerges from the collective behaviour of huge numbers of particles. Temperature is an example: it is not a property of a single molecule but describes the distribution of energies in a large collection. | Emergent properties exist only at the macroscopic level ; They emerge from collective behaviour of huge numbers of particles ; Temperature describes the distribution of energies in a large collection, not a single molecule | Saying a single molecule has a temperature ; Saying emergent properties break the microscopic laws

## Uncertainty and measurement limitations
S: No measurement is exact. Every result carries an uncertainty from random scatter, systematic bias and instrument resolution, and ultimately from fundamental quantum limits. Reporting a value without its uncertainty tells only half the story.
LV: Year 1 · Application
O: Distinguish random, systematic and resolution uncertainties
O: Calculate the standard error of a mean from repeated readings
O: Distinguish accuracy, precision, repeatability and reproducibility
PRE: Significant figures and scientific notation
H: Sources of uncertainty
- **Random**: scatter that averages down with repeats (uncertainty in the mean ∝ 1/√n).
- **Systematic**: a consistent bias (zero error, calibration, parallax); repeats don't reduce it. Find it by calibration or a different method.
- **Resolution**: the smallest scale division or digit; reading uncertainty is often taken as half a division.
H: Precision, accuracy, repeatability
- **Precise**: small spread. **Accurate**: close to the true value. A result can be precise and inaccurate (systematic error).
- **Repeatable**: same method, same person. **Reproducible**: different people, methods or labs.
E: σ_{mean} = σ/√n :: standard error of the mean from n repeats
E: (Δz/z)^{2} = (Δx/x)^{2} + (Δy/y)^{2} :: for z = xy or x/y with independent errors
H: Fundamental limits
P: Quantum mechanics sets limits no apparatus can beat: Δx Δp ≥ ħ/2, and shot noise in light (√N fluctuations in photon number). Thermal (Johnson) noise limits electrical measurements. LIGO measures displacements of 10^{-19} m by fighting all of these, including using squeezed light.
X: Five timings of a pendulum's 10 oscillations: 15.2, 15.4, 15.1, 15.3, 15.5 s. Find T with uncertainty.
> Mean = 15.30 s; standard deviation ≈ 0.16 s; standard error = 0.16/√5 ≈ 0.07 s
> 10 oscillations: T = 1.530 ± 0.007 s
!: Repeating a biased measurement 1000 times gives a precise wrong answer. Averaging only fights random error.
T: Systematic error | A consistent bias, such as a zero error, that repeats don't reduce.
T: Standard error | σ/√n, the uncertainty in a mean of n repeated readings.
T: Precision | The closeness of repeated results to each other (small spread).
SUM: Every result carries an uncertainty from random scatter, systematic bias and instrument resolution.
SUM: Averaging reduces random uncertainty as 1/√n but does nothing for systematic error.
SUM: Quantum mechanics sets fundamental limits no apparatus can beat.
Q: What's the difference between accuracy and precision? | Accuracy is closeness to the true value; precision is the closeness of repeated results to each other.
Q: How does the uncertainty in a mean scale with the number of readings? | As 1/√n.
Q: Why time many oscillations rather than one? | The reaction-time uncertainty is spread over many periods, reducing the fractional uncertainty in T.
M1#physics-u01-18-q1: A zero error on a micrometer is an example of: | A systematic error | A random error | A resolution limit | A quantum limit | It shifts every reading by the same amount.
M2#physics-u01-18-q2: Length 2.00 ± 0.02 m and width 1.00 ± 0.02 m. What is the percentage uncertainty in the area (adding in quadrature)? | About 2.2% | 3% | 1% | 0.04% | √(1^{2} + 2^{2})% ≈ 2.2%.
M3#physics-u01-18-q3: To halve the random uncertainty in a mean, you need: | 4 times as many readings | twice as many readings | half as many readings | 8 times as many readings | σ_{mean} ∝ 1/√n.
EXAM2#physics-u01-18-e1@1: Compare random and systematic uncertainties, giving one example of a systematic error. | 3 | Random uncertainty is scatter that averages down with repeats. Systematic uncertainty is a consistent bias that repeats don't reduce. An example of a systematic error is a zero error or a calibration error. | Random uncertainty is scatter that averages down with repeats ; Systematic uncertainty is a consistent bias that repeats don't reduce ; Example of a systematic error such as a zero error, calibration or parallax | Saying repeating readings reduces systematic error ; Giving a random effect, such as scatter in reaction time, as the systematic example
EXAM3#physics-u01-18-e2@2: Calculate the period T, with its uncertainty, of a pendulum when four timings of 10 oscillations are 12.1, 12.3, 12.2 and 12.4 s, with a standard deviation of 0.13 s. | 4 | The mean of the four timings is 12.25 s. The standard error of the mean = σ/√n = 0.13/√4 ≈ 0.065 s. Divide the mean and the standard error by 10 oscillations. So T with its uncertainty is 1.225 ± 0.007 s. | Mean of the timings 12.25 s ; Standard error of the mean = σ/√n ≈ 0.065 s ; Divide the mean and standard error by 10 oscillations ; T with uncertainty (1.225 ± 0.007 s) | Using the standard deviation as the uncertainty instead of the standard error ; Forgetting to divide by 10 for one oscillation
EXAM2#physics-u01-18-e3@3: Explain why a set of results can be precise but inaccurate. | 3 | Precise means a small spread. Accurate means close to the true value. A systematic error is a consistent bias, so the results can have a small spread but all be far from the true value. | Precise means a small spread ; Accurate means close to the true value ; → A systematic error is a consistent bias, so results can have a small spread but be far from the true value | Saying more repeats would make the results accurate ; Giving the two definitions without linking them to a systematic error

## Scientific reasoning and falsifiability
S: Science advances by proposing hypotheses that make risky predictions and testing them against observation. Karl Popper argued that what makes a claim scientific is falsifiability: some possible observation must be able to show it wrong.
LV: Year 1 · Evaluation
O: Distinguish deduction, induction, abduction and Bayesian reasoning
O: Explain why Popper saw falsifiability as what makes a claim scientific
O: Evaluate how a failed prediction may point to a faulty auxiliary assumption
PRE: Physical laws, principles and theories
H: Ways of reasoning
- **Deduction**: from general laws to specific predictions (if Newton is right, Halley's comet returns in 1758).
- **Induction**: from many observations to a general law (every metal tested expands when heated). Never logically certain.
- **Abduction** (inference to the best explanation): choose the hypothesis that best explains the evidence (dark matter explains rotation curves).
- **Bayesian reasoning**: update degrees of belief in hypotheses as evidence arrives.
E: P(H|D) = P(D|H) P(H) / P(D) :: Bayes' theorem: the probability of hypothesis H given data D
H: Falsifiability
P: "All swans are white" is falsifiable: one black swan refutes it. "Invisible undetectable fairies push the planets" is not. Popper saw science as conjecture and refutation. Real practice is messier: a failed prediction may point to a faulty auxiliary assumption (the Duhem–Quine problem). Uranus's odd orbit didn't refute Newton; it predicted Neptune (1846). Mercury's did refute it.
X: The 2011 OPERA "faster-than-light neutrinos".
> The result contradicted relativity at 6σ, a risky test passed or failed
> Rather than discarding relativity, physicists checked auxiliary assumptions: a loose fibre-optic cable was found
> Corrected, the neutrinos travelled at c within error
K: Good scientific claims are precise, risky and testable; extraordinary claims require extraordinary evidence.
!: A theory that can explain any possible result explains nothing. Accommodating every outcome is a weakness, not a strength.
T: Falsifiability | A claim is falsifiable if some possible observation could show it to be false.
T: Abduction | Inference to the best explanation of the evidence.
T: Duhem–Quine problem | A failed prediction refutes the whole set of assumptions used, so it's not clear which one is wrong.
SUM: What makes a claim scientific is that some possible observation could show it wrong.
SUM: Bayes' theorem updates degrees of belief in hypotheses as evidence arrives.
SUM: A theory that can explain any possible result explains nothing.
Q: What is falsifiability? | A claim is falsifiable if some possible observation could show it to be false.
Q: What is the Duhem–Quine problem? | A failed prediction refutes the whole set of assumptions used, so it's not clear which one is wrong.
Q: What is abduction? | Inference to the best explanation of the evidence.
M1#physics-u01-19-q1: Which statement is falsifiable? | All electrons have the same charge | Some unobservable force guides history | The universe is exactly as it should be | Everything happens for a reason | Finding one electron with a different charge would refute it.
M2#physics-u01-19-q2: The discovery of Neptune from Uranus's orbit is an example of: | Questioning an auxiliary assumption instead of the core theory | A refutation of Newtonian gravity | Induction from a single case | An unfalsifiable hypothesis | Le Verrier kept Newton's law and changed the assumption that there were no unseen planets.
M3#physics-u01-19-q3: A test of a hypothesis has P(D|H) = 0.9 and P(D|not H) = 0.1, with prior P(H) = 0.5. What is P(H|D)? | 0.9 | 0.5 | 0.1 | 0.45 | P(H|D) = 0.9 × 0.5 / (0.9 × 0.5 + 0.1 × 0.5) = 0.9.
EXAM2#physics-u01-19-e1@1: Compare deduction and induction, giving an example of each. | 4 | Deduction goes from general laws to specific predictions: if Newton is right, Halley's comet returns in 1758. Induction goes from many observations to a general law: every metal tested expands when heated. Induction is never logically certain. | Deduction goes from general laws to specific predictions ; Deduction example: if Newton is right, Halley's comet returns in 1758 ; Induction goes from many observations to a general law ; Induction example: every metal tested expands when heated ; Induction is never logically certain | Swapping deduction and induction ; Saying induction proves a law is certain
EXAM2#physics-u01-19-e2@2: Explain why Popper saw falsifiability as what makes a claim scientific. | 3 | Falsifiability means some possible observation must be able to show the claim wrong. For example, "all swans are white" is falsifiable because one black swan refutes it. A theory that can explain any possible result explains nothing, so a scientific claim must make risky predictions. | Some possible observation must be able to show the claim wrong ; Example: one black swan refutes "all swans are white" ; → A theory that can explain any possible result explains nothing, so a claim must make risky predictions | Saying a scientific claim is one that has been proved true ; Not linking falsifiability to a theory that explains any result explaining nothing
EXAM3#physics-u01-19-e3@3: Evaluate whether the 2011 OPERA "faster-than-light neutrinos" result should have led physicists to reject relativity. | 4 | The result contradicted relativity at 6σ, a risky test. But a failed prediction may point to a faulty auxiliary assumption, the Duhem–Quine problem. Physicists checked auxiliary assumptions and found a loose fibre-optic cable. Corrected, the neutrinos travelled at c within error. So rejecting relativity would have been wrong: extraordinary claims require extraordinary evidence. | The result contradicted relativity at 6σ, a risky test ; A failed prediction may point to a faulty auxiliary assumption (Duhem–Quine problem) ; Physicists checked auxiliary assumptions and found a loose fibre-optic cable ; Corrected, the neutrinos travelled at c within error ; → So rejecting relativity would have been wrong: extraordinary claims require extraordinary evidence | Saying relativity was disproved by the result ; Giving only one side without a final judgement
`;
