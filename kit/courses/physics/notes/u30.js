// Unit 30: Astrophysics. Format: kit/course/notes.js
export default `
## Celestial mechanics
S: Celestial mechanics applies gravity and the laws of motion to planets, moons, stars and spacecraft. From Kepler's laws to modern N-body simulations, it predicts eclipses, guides missions and discovers unseen worlds.
LV: Year 3 · Application
O: Apply Kepler's laws and Newton's law of gravitation to orbits
O: Calculate the orbital period of a moon from its distance and the planet's mass
O: Describe orbital resonances and long-term chaos in the Solar System
PRE: Kepler's laws
H: Foundations
- Kepler's laws (elliptical orbits, equal areas, T^{2} ∝ a^{3}).
- Newton's law of gravitation: F = GMm/r^{2}.
- Two-body problem solvable exactly; three or more generally not (chaos possible).
H: Methods
- Orbital elements: a, e, i, Ω, ω, mean anomaly.
- Perturbation theory for small effects (other planets, oblateness).
- Numerical integration (symplectic integrators) for long-term evolution.
H: Results
- Predicted Neptune (1846) from Uranus's perturbations.
- Resonances: Kirkwood gaps; Pluto's 3:2 resonance with Neptune; the Laplace resonance of Io, Europa and Ganymede.
- Long-term chaos: the inner Solar System is chaotic over ~5 million years (Lyapunov time); Mercury has a ~1% chance of instability in 5 billion years.
- Milankovitch cycles: orbital variations drive ice ages.
X: Period of a moon orbiting a planet of mass 2 × 10^{27} kg at 4 × 10^{8} m?
> T = 2π√(a^{3}/(GM)) = 2π√(6.4 × 10^{25}/1.33 × 10^{17}) = 2π × 2.2 × 10^{4} s ≈ 1.6 days
!: Planets don't orbit the Sun's centre exactly; they orbit the Solar System's centre of mass, which is sometimes outside the Sun.
T: Orbital elements | The parameters a, e, i, Ω, ω and mean anomaly describing an orbit.
T: Resonances | Simple period ratios between orbits, such as Pluto's 3:2 resonance with Neptune.
T: Lyapunov time | The ~5 million year timescale of chaos in the inner Solar System.
SUM: Celestial mechanics applies gravity and the laws of motion to planets, moons, stars and spacecraft.
SUM: The two-body problem is solvable exactly, but three or more bodies generally aren't, and chaos is possible.
SUM: Planets orbit the Solar System's centre of mass, which is sometimes outside the Sun.
EV: established | Celestial mechanics applies gravity and the laws of motion to planets, moons, stars and spacecraft.
SRC: OpenStax, Astronomy 2e, section 3.1 "The Laws of Planetary Motion" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/3-1-the-laws-of-planetary-motion
SRC: OpenStax, University Physics Volume 1, section 13.5 "Kepler's Laws of Planetary Motion" | secondary | 2016 | https://openstax.org/books/university-physics-volume-1/pages/13-5-keplers-laws-of-planetary-motion
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What are orbital elements? | Six numbers describing an orbit's size, shape, orientation and position.
Q: What causes the Kirkwood gaps? | Orbital resonances with Jupiter clearing those regions of the asteroid belt.
M1#physics-u30-01-q1: Pluto and Neptune are in a: | 3:2 resonance | 1:1 resonance | 2:1 resonance | No resonance | Pluto orbits twice per three Neptune orbits.
M2#physics-u30-01-q2: Milankovitch cycles are variations in Earth's: | Orbit and tilt, affecting climate | Rotation speed only, affecting day length | Magnetic field strength and direction | Core temperature, affecting volcanism | Ice ages.

## Stellar structure and evolution
S: Stars are balls of plasma held up by pressure against gravity, powered by nuclear fusion in their cores. Their mass decides how bright they shine, how long they live, and whether they end as white dwarfs, neutron stars or black holes.
LV: Year 3 · Foundation
O: State the equations of stellar structure
O: Describe the life cycles of stars by mass
O: Calculate main-sequence lifetimes using lifetime ∝ M^{−2.5}
PRE: Celestial mechanics
PRE: Hydrostatic equilibrium
H: Equations of stellar structure
- Hydrostatic equilibrium: dP/dr = −Gmρ/r^{2}.
- Mass continuity: dm/dr = 4πr^{2}ρ.
- Energy generation: dL/dr = 4πr^{2}ρε.
- Energy transport by radiation or convection.
- Plus an equation of state and opacity.
H: Life cycles by mass
- **< 0.5 M_{⊙}**: red dwarfs; burn for trillions of years; end as helium white dwarfs.
- **~1 M_{⊙}**: main sequence ~10 billion years → red giant → helium flash → horizontal branch → asymptotic giant branch → planetary nebula + carbon–oxygen white dwarf.
- **> 8 M_{⊙}**: burn through C, Ne, O, Si to iron; core collapse supernova → neutron star or black hole.
H: Scaling
E: L ∝ M^{3.5} (roughly, on the main sequence); lifetime ∝ M/L ∝ M^{−2.5}
P: A 10 M_{⊙} star is ~3000 times more luminous than the Sun and lives only ~20–30 million years. The most massive stars burn out in a few million years.
X: Main-sequence lifetime of a 2 M_{⊙} star (Sun: 10^{10} years)?
> t ∝ M^{−2.5}: 10^{10} × 2^{−2.5} ≈ 1.8 × 10^{9} years
D: phys-u30-main-sequence-lifetime
!: More fuel doesn't mean a longer life: massive stars burn their fuel disproportionately fast.
T: Hydrostatic equilibrium | dP/dr = −Gmρ/r^{2}: pressure holding a star up against gravity.
T: Mass continuity | dm/dr = 4πr^{2}ρ.
T: Red dwarfs | Stars below 0.5 M_{⊙} that burn for trillions of years.
SUM: Stars are balls of plasma held up by pressure against gravity, powered by nuclear fusion in their cores.
SUM: A star's mass decides how bright it shines, how long it lives and whether it ends as a white dwarf, neutron star or black hole.
SUM: Massive stars burn their fuel disproportionately fast, so more fuel doesn't mean a longer life.
EV: established | Stars are balls of plasma held up by pressure against gravity, powered by nuclear fusion in their cores.
SRC: OpenStax, Astronomy 2e, section 22.1 "Evolution from the Main Sequence to Red Giants" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/22-1-evolution-from-the-main-sequence-to-red-giants
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What decides a star's fate? | Mainly its initial mass.
Q: How does main-sequence lifetime scale with mass? | Roughly as M^{−2.5}.
M1#physics-u30-02-q1: The Sun will end as a: | White dwarf | Neutron star | Black hole | Supernova remnant only | Low mass.
M2#physics-u30-02-q2: Stars above about 8 M_{⊙} end in: | Core-collapse supernovae | Planetary nebulae only | Nothing | Brown dwarfs | Massive star fate.

## Star formation
S: Stars form when cold, dense regions of molecular clouds collapse under their own gravity. Rotation flattens infalling gas into discs, where planets can form, while the central protostar heats up until fusion begins.
LV: Year 3 · Foundation
O: Explain how cold, dense regions of molecular clouds collapse using the Jeans mass
O: Describe the stages from prestellar core to zero-age main sequence
O: Explain why protostellar discs form
PRE: Stellar structure and evolution
H: Collapse
E: M_{J} ∝ T^{3/2}ρ^{−1/2} :: Jeans mass: minimum mass for collapse
- Cold (10–20 K), dense cores of giant molecular clouds.
- Triggers: turbulence, shock waves from supernovae, spiral arms, cloud collisions.
- Magnetic fields and turbulence resist collapse; ambipolar diffusion lets it proceed.
H: Stages
- Prestellar core → protostar (Class 0/I) embedded in an envelope.
- Accretion disc and bipolar outflows/jets (Herbig–Haro objects).
- T Tauri stars (Class II): disc visible; pre-main-sequence contraction.
- Hydrogen fusion ignites: zero-age main sequence. Sun-like stars take ~50 million years.
H: Outcomes
P: Stars form in clusters; the initial mass function makes many more low-mass stars than high-mass ones (Salpeter: dN/dM ∝ M^{−2.35}). Objects below ~0.08 M_{⊙} never sustain hydrogen fusion: brown dwarfs. JWST and ALMA image discs with gaps carved by forming planets.
X: Why do protostellar discs form?
> Infalling gas conserves angular momentum
> It spins up and flattens, unable to fall directly onto the star
!: Star formation is inefficient: only a few per cent of a molecular cloud's mass becomes stars.
T: Jeans mass | The minimum mass for collapse, M_{J} ∝ T^{3/2}ρ^{−1/2}.
T: Brown dwarfs | Objects below ~0.08 M_{⊙} that never sustain hydrogen fusion.
T: Initial mass function | The distribution making many more low-mass stars than high-mass ones.
SUM: Stars form when cold, dense regions of molecular clouds collapse under their own gravity.
SUM: Infalling gas conserves angular momentum, so it spins up and flattens into a disc where planets can form.
SUM: Star formation is inefficient: only a few per cent of a cloud's mass becomes stars.
EV: established | Stars form when cold, dense regions of molecular clouds collapse under their own gravity.
SRC: OpenStax, Astronomy 2e, section 21.1 "Star Formation" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/21-1-star-formation
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What is the Jeans mass? | The minimum mass a cloud needs for gravity to overcome thermal pressure and collapse.
Q: What is a brown dwarf? | An object too low in mass (< 0.08 M_{⊙}) to sustain hydrogen fusion.
M1#physics-u30-03-q1: Stars form in: | Cold, dense molecular clouds | Hot, ionised interstellar gas | The discs around black holes | Expanding planetary nebulae | 10–20 K.
M2#physics-u30-03-q2: Bipolar outflows from protostars are driven by: | Accretion discs and magnetic fields | Nearby supernova explosions | Nuclear fusion in the core | Orbiting giant planets | Jets.

## Hydrostatic equilibrium in stars
S: A stable star balances the inward pull of gravity with the outward push of pressure at every depth. This balance sets the central pressure and temperature and keeps stars stable for billions of years.
LV: Year 3 · Application
O: Use the equation of hydrostatic equilibrium to estimate central pressure
O: Estimate the Sun's central temperature from the virial theorem
O: Explain why stars have a negative heat capacity
PRE: Stellar structure and evolution
H: The equation
E: dP/dr = −Gm(r)ρ(r)/r^{2}
E: P_{c} ~ GM^{2}/R^{4} :: order-of-magnitude central pressure
- Sun: P_{c} ≈ 2.5 × 10^{16} Pa; T_{c} ≈ 1.5 × 10^{7} K.
H: Virial theorem
E: 2K + U = 0 :: K = thermal energy, U = gravitational energy
E: k_{B}T ~ GMm_{p}/R :: typical core temperature
P: The virial theorem gives stars a "negative heat capacity": losing energy makes them contract and heat up. This self-regulates fusion: if burning speeds up, the star expands and cools, slowing it. Contraction also heats cores to ignite new fuels as old ones run out.
H: Pressure sources
- Ideal gas pressure (most stars).
- Radiation pressure (important in massive stars; Eddington limit).
- Electron degeneracy pressure (white dwarfs); neutron degeneracy (neutron stars).
X: Estimate the Sun's central temperature from the virial theorem.
> k_{B}T ~ GMm_{p}/R = 6.67 × 10^{-11} × 2 × 10^{30} × 1.67 × 10^{-27}/7 × 10^{8}
> ≈ 3 × 10^{-16} J ⇒ T ~ 2 × 10^{7} K (actual 1.5 × 10^{7} K)
!: Losing energy makes stars hotter, not cooler: a consequence of gravity's negative heat capacity.
T: Virial theorem | 2K + U = 0, linking a star's thermal and gravitational energy.
T: Negative heat capacity | Losing energy makes a star contract and heat up.
T: Eddington limit | A limit set by radiation pressure, important in massive stars.
SUM: A stable star balances the inward pull of gravity with the outward push of pressure at every depth.
SUM: The virial theorem gives stars a negative heat capacity that self-regulates fusion.
SUM: Pressure comes from ideal gas, radiation and electron or neutron degeneracy.
EV: established | A stable star balances the inward pull of gravity with the outward push of pressure at every depth.
SRC: OpenStax, Astronomy 2e, section 16.3 "The Solar Interior: Theory" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/16-3-the-solar-interior-theory
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What balances gravity in a main-sequence star? | The gas (and radiation) pressure gradient.
Q: Why do stars have negative heat capacity? | Losing energy makes them contract, converting gravitational energy so their temperature rises.
M1#physics-u30-04-q1: The Sun's central temperature is about: | 15 million K | 5800 K | 1 million K | 1 billion K | Core.
M2#physics-u30-04-q2: The virial theorem relates: | Thermal and gravitational energies | Mass and luminosity of stars | Temperature and colour of stars | Rotation and magnetic field strength | 2K + U = 0.

## Nuclear fusion in stars
S: Stars shine by fusing light nuclei into heavier ones in their cores. Hydrogen fusion powers the main sequence; later stages fuse helium, carbon and beyond, forging the elements up to iron.
LV: Year 3 · Application
O: Compare the pp chain and the CNO cycle
O: Describe the later burning stages of massive stars up to iron
O: Calculate the hydrogen mass the Sun fuses per second
PRE: Hydrostatic equilibrium in stars
PRE: Nuclear fusion
H: Hydrogen burning
- **pp chain** (Sun, ~99%): 4 ¹H → ⁴He + 2e^{+} + 2ν_{e} + 26.7 MeV; rate ∝ T^{4}.
- **CNO cycle** (stars > 1.3 M_{⊙}): carbon, nitrogen and oxygen catalyse the same net reaction; rate ∝ T^{16–20}.
- Slow first step (p + p → d + e^{+} + ν, a weak interaction): the Sun's average proton waits billions of years.
H: Later stages (massive stars)
- Helium: triple-alpha (3 ⁴He → ¹²C) at ~10^{8} K; ¹²C + ⁴He → ¹⁶O.
- Carbon (~6 × 10^{8} K), neon, oxygen, silicon (~3 × 10^{9} K).
- Each stage shorter: hydrogen millions of years, silicon about a day.
- Iron-group elements: fusion stops releasing energy.
H: Evidence
P: Solar neutrinos (Homestake, Super-K, SNO, Borexino) confirm the pp chain and CNO cycle in the Sun; Borexino detected CNO neutrinos in 2020. Helioseismology measures the Sun's interior structure and matches the standard solar model.
X: Hydrogen mass converted per second in the Sun (L = 3.8 × 10^{26} W, 0.7% mass converted)?
> Mass to energy: L/c^{2} = 4.2 × 10^{9} kg s^{-1}
> Hydrogen fused: 4.2 × 10^{9}/0.007 ≈ 6 × 10^{11} kg s^{-1} (600 million tonnes)
!: The Sun's core power density is low (~280 W m^{-3}); its enormous output comes from its enormous volume.
T: pp chain | The hydrogen-burning chain powering the Sun (~99%), with rate ∝ T^{4}.
T: CNO cycle | Hydrogen burning catalysed by carbon, nitrogen and oxygen in stars above 1.3 M_{⊙}.
T: Triple-alpha | The helium-burning reaction 3 ⁴He → ¹²C at ~10^{8} K.
SUM: Stars shine by fusing light nuclei into heavier ones, forging the elements up to iron.
SUM: Each later burning stage is shorter, from millions of years for hydrogen to about a day for silicon.
SUM: Solar neutrinos confirm the pp chain and CNO cycle in the Sun.
EV: established | Stars shine by fusing light nuclei into heavier ones, forging the elements up to iron.
SRC: OpenStax, Astronomy 2e, section 16.2 "Mass, Energy, and the Theory of Relativity" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/16-2-mass-energy-and-the-theory-of-relativity
SRC: OpenStax, University Physics Volume 3, section 10.6 "Nuclear Fusion" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-6-nuclear-fusion
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What are the two main hydrogen-burning processes? | The proton–proton chain and the CNO cycle.
Q: Why do massive stars use the CNO cycle? | Their hotter cores make the strongly temperature-dependent CNO cycle dominant.
M1#physics-u30-05-q1: Fusion in stars stops releasing energy at: | Iron | Helium | Carbon | Uranium | Binding energy peak.
M2#physics-u30-05-q2: The Sun's first fusion step is slow because it involves: | The weak interaction | Gravity | The strong force only | Photons | p + p → d.

## Stellar spectra and classification
S: A star's spectrum reveals its temperature, composition, surface gravity, motion and magnetic field. Stars are classified by spectral type, from hot O stars to cool M stars, and by luminosity class.
LV: Year 3 · Foundation
O: Describe the spectral sequence from O to M stars
O: Explain why spectral differences come mainly from temperature, not composition
O: Distinguish luminosity classes from supergiants to main sequence
PRE: Ionisation and recombination
PRE: Atomic spectra
H: Spectral sequence
- O (> 30 000 K, blue), B, A (~10 000 K, white, strong hydrogen lines), F, G (Sun, 5800 K), K, M (< 3500 K, red, molecular bands).
- Subclasses 0–9 (G2 for the Sun); L, T, Y for brown dwarfs.
- Mnemonic: "Oh Be A Fine Girl/Guy, Kiss Me".
H: Why the sequence works
P: Cecilia Payne-Gaposchkin (1925) used the Saha equation to show that spectral differences come mainly from temperature, not composition: stars are mostly hydrogen and helium. Hydrogen Balmer lines peak in A stars (~10 000 K), where enough atoms are in n = 2 but not too many are ionised.
H: Luminosity classes
- I (supergiants), II, III (giants), IV, V (main sequence: the Sun is G2 V).
- Larger stars have lower surface gravity and narrower lines.
H: More information
- Doppler shifts: radial velocity, binaries, exoplanets.
- Line broadening: rotation, pressure.
- Zeeman splitting: magnetic fields.
X: Why do M stars show molecular bands (TiO) but O stars don't?
> M stars are cool enough (< 3500 K) for molecules to survive
> In O stars, molecules dissociate and atoms are highly ionised
!: Spectral class tracks temperature, not mass directly: giants and dwarfs can share a spectral type.
T: Spectral type | The classification O, B, A, F, G, K, M from hot to cool stars.
T: Luminosity class | Classes I (supergiants) to V (main sequence); the Sun is G2 V.
T: Balmer lines | Hydrogen lines that peak in A stars (~10 000 K).
SUM: A star's spectrum reveals its temperature, composition, surface gravity, motion and magnetic field.
SUM: Payne-Gaposchkin used the Saha equation to show spectral differences come mainly from temperature.
SUM: Spectral class tracks temperature, not mass directly.
EV: established | A star's spectrum reveals its temperature, composition, surface gravity, motion and magnetic field.
SRC: OpenStax, Astronomy 2e, section 17.3 "The Spectra of Stars (and Brown Dwarfs)" | secondary | 2022
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What is the order of spectral types? | O, B, A, F, G, K, M (hottest to coolest).
Q: What did Payne-Gaposchkin discover? | Stars are mostly hydrogen and helium; spectral differences reflect temperature.
M1#physics-u30-06-q1: The Sun's spectral type is: | G2 V | M5 V | O5 I | A0 V | Yellow dwarf.
M2#physics-u30-06-q2: Hydrogen Balmer lines are strongest in: | A stars | M stars | O stars | Brown dwarfs | ~10 000 K.

## Main-sequence stars
S: Main-sequence stars fuse hydrogen into helium in their cores. They spend about 90% of their lives here, and their position on the Hertzsprung–Russell diagram depends almost entirely on their mass.
LV: Year 3 · Foundation
O: Describe the HR diagram and the position of the main sequence
O: Calculate the luminosity of a main-sequence star from its mass
O: Describe the Sun's future on the main sequence
PRE: Stellar spectra and classification
H: The HR diagram
- Luminosity against temperature (hotter on the left).
- Main sequence: diagonal band from hot, bright O stars to cool, dim M dwarfs.
- Giants and supergiants above; white dwarfs below.
H: Mass relations
E: L ∝ M^{3.5}; R ∝ M^{0.8} (roughly)
- Mass range: ~0.08 to ~150 M_{⊙}.
- Low-mass stars: fully convective; burn slowly (red dwarfs live > 10^{12} years).
- High-mass stars: convective cores, radiative envelopes; strong winds.
H: The Sun on the main sequence
P: The Sun has been on the main sequence for 4.6 billion years and will stay ~5 billion more. It's slowly brightening (~1% per 100 million years): in about a billion years, Earth will become too hot for liquid oceans. Most stars in the galaxy are red dwarfs, too faint to see with the naked eye.
X: Luminosity of a 0.5 M_{⊙} star?
> L ≈ 0.5^{3.5} ≈ 0.09 L_{⊙}
D: phys-u30-mass-luminosity
!: The main sequence isn't an evolutionary path; stars stay at nearly one point on it while burning hydrogen.
T: HR diagram | The Hertzsprung–Russell diagram of luminosity against temperature.
T: Main sequence | The diagonal band where stars fuse hydrogen into helium in their cores.
SUM: Main-sequence stars fuse hydrogen into helium and spend about 90% of their lives there.
SUM: Their position on the HR diagram depends almost entirely on their mass, with L ∝ M^{3.5}.
SUM: The main sequence isn't an evolutionary path; stars stay at nearly one point on it.
EV: established | Main-sequence stars fuse hydrogen into helium and spend about 90% of their lives there.
SRC: OpenStax, Astronomy 2e, section 18.4 "The H–R Diagram" | secondary | 2022
SRC: OpenStax, Astronomy 2e, section 22.1 "Evolution from the Main Sequence to Red Giants" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/22-1-evolution-from-the-main-sequence-to-red-giants
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What defines a main-sequence star? | Core hydrogen fusion into helium.
Q: What determines a star's position on the main sequence? | Mainly its mass.
M1#physics-u30-07-q1: The most common stars in the Milky Way are: | Red dwarfs | Blue giants | Sun-like stars | White dwarfs | M dwarfs.
M2#physics-u30-07-q2: The HR diagram plots: | Luminosity against temperature | Mass against stellar radius | Age against distance from us | Colour against stellar mass | Hertzsprung–Russell.

## Red giants and supergiants
S: When a star exhausts hydrogen in its core, the core contracts and heats while the outer layers swell enormously and cool. It becomes a red giant, or for massive stars a supergiant, hundreds to a thousand times larger than the Sun.
LV: Year 3 · Foundation
O: Describe the evolution of a star into a red giant after core hydrogen runs out
O: Explain why red giants have cool surfaces despite high luminosity
O: Describe the Sun's future as a red giant
PRE: Main-sequence stars
H: Red giants (low and intermediate mass)
- Hydrogen burns in a shell around a contracting helium core.
- Envelope expands to ~10–100 R_{⊙}; surface ~4000 K.
- Helium flash (in stars ≲ 2 M_{⊙}): degenerate core ignites helium explosively.
- Horizontal branch: helium core burning.
- Asymptotic giant branch: helium and hydrogen shells; strong winds; s-process element production; thermal pulses.
H: Supergiants (massive stars)
- Red supergiants: Betelgeuse (~760 R_{⊙}), Antares; blue supergiants: Rigel.
- Successive burning stages in onion-like shells.
- Strong mass loss; end in core-collapse supernovae.
H: The Sun's future
P: In ~5 billion years the Sun will become a red giant ~200 times its current radius, probably engulfing Mercury and Venus; Earth's fate is uncertain. It will shed its envelope as a planetary nebula and leave a white dwarf of ~0.55 M_{⊙}.
X: Why do red giants have cool surfaces despite high luminosity?
> L = 4πR^{2}σT^{4}: a huge R means lower T for the same L
> Betelgeuse: L ~ 10^{5} L_{⊙} at only ~3500 K
!: Red giants aren't hotter inside because they're bigger; their cores contract and heat, while envelopes expand and cool.
T: Helium flash | Explosive ignition of helium in the degenerate core of stars ≲ 2 M_{⊙}.
T: Asymptotic giant branch | A stage with helium and hydrogen shells, strong winds and thermal pulses.
T: Supergiants | Massive stars that swell hugely, such as Betelgeuse.
SUM: When a star exhausts core hydrogen, the core contracts and heats while the outer layers swell and cool.
SUM: L = 4πR^{2}σT^{4}, so a huge radius means a lower surface temperature for the same luminosity.
SUM: The Sun will become a red giant, shed a planetary nebula and leave a white dwarf.
EV: established | When a star exhausts core hydrogen, the core contracts and heats while the outer layers swell and cool.
SRC: OpenStax, Astronomy 2e, section 22.1 "Evolution from the Main Sequence to Red Giants" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/22-1-evolution-from-the-main-sequence-to-red-giants
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: Why does a star become a red giant? | Core hydrogen runs out; shell burning makes the envelope expand and cool.
Q: What is the helium flash? | Explosive ignition of helium in a degenerate core of a low-mass red giant.
M1#physics-u30-08-q1: Betelgeuse is a: | Red supergiant | White dwarf | Main-sequence star | Neutron star | Orion.
M2#physics-u30-08-q2: AGB stars are important for producing: | s-process elements | Iron-peak elements | Primordial hydrogen | r-process uranium | Slow neutron capture.

## White dwarfs
S: A white dwarf is the hot, dense core left behind when a low- or medium-mass star dies. About the size of Earth but with roughly the Sun's mass, it's held up by electron degeneracy pressure and slowly cools for billions of years.
LV: Year 3 · Application
O: Describe the properties of white dwarfs and the Chandrasekhar limit
O: Calculate the surface gravity of a white dwarf
O: Explain how white dwarf cooling dates the galaxy's oldest stars
PRE: Red giants and supergiants
PRE: Degenerate matter
H: Properties
- Mass ~0.6 M_{⊙} typical; radius ~7000 km; density ~10^{9} kg m^{-3}.
- Composition: carbon–oxygen (most), helium, or oxygen–neon–magnesium.
- No fusion; shines from stored heat.
- Mass–radius relation: heavier white dwarfs are smaller.
- Chandrasekhar limit: ~1.4 M_{⊙}.
H: Cooling
P: White dwarfs cool over billions of years, from ~100 000 K to dim and red. The oldest are still a few thousand kelvin, so their cooling sequence dates the galaxy's oldest stars (~11–13 billion years). Cooling white dwarfs crystallise from the centre, releasing latent heat (confirmed by Gaia, 2019). Eventually they'd become cold black dwarfs, but the universe isn't old enough for any yet.
H: White dwarfs in binaries
- Accreting white dwarfs produce novae (surface hydrogen explosions).
- Approaching the Chandrasekhar limit → type Ia supernovae (standard candles).
- Double white dwarf binaries will be strong LISA gravitational-wave sources.
X: Surface gravity of a 0.6 M_{⊙}, 8700 km white dwarf?
> g = GM/R^{2} = 6.67 × 10^{-11} × 1.2 × 10^{30}/(8.7 × 10^{6})^{2} ≈ 10^{6} m s^{-2}: ~100 000 g
!: White dwarfs don't contract as they cool; degeneracy pressure doesn't depend on temperature.
T: Electron degeneracy pressure | The pressure holding up a white dwarf, independent of temperature.
T: Chandrasekhar limit | ~1.4 M_{⊙}, the maximum white dwarf mass.
T: Novae | Surface hydrogen explosions on accreting white dwarfs.
SUM: A white dwarf is about the size of Earth with roughly the Sun's mass, held up by electron degeneracy pressure.
SUM: White dwarfs shine from stored heat and cool for billions of years.
SUM: White dwarfs don't contract as they cool because degeneracy pressure doesn't depend on temperature.
EV: established | A white dwarf is about the size of Earth with roughly the Sun's mass, held up by electron degeneracy pressure.
SRC: OpenStax, Astronomy 2e, section 23.1 "The Death of Low-Mass Stars" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/23-1-the-death-of-low-mass-stars
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What supports a white dwarf? | Electron degeneracy pressure.
Q: Why are white dwarfs useful for dating the galaxy? | Their predictable cooling ages the oldest stellar populations.
M1#physics-u30-09-q1: A typical white dwarf is about the size of: | Earth | The Sun | Jupiter | A city | ~7000 km.
M2#physics-u30-09-q2: Type Ia supernovae come from: | White dwarfs exceeding (or near) the Chandrasekhar limit | Core collapse of massive stars above 8 solar masses | Neutron star mergers only, in close binary systems | Planets falling into their host stars as they age | Thermonuclear.

## Neutron stars
S: A neutron star is the collapsed core of a massive star: about 1.4–2 solar masses packed into a sphere ~20–25 km across. Supported by neutron degeneracy and nuclear forces, it's the densest matter known outside black holes.
LV: Year 3 · Foundation
O: Describe the properties and structure of neutron stars
O: Calculate the equatorial rotation speed of a neutron star
O: Explain how NICER and gravitational waves probe dense matter
PRE: White dwarfs
H: Properties
- Density ~10^{17}–10^{18} kg m^{-3}: a teaspoon would weigh ~a billion tonnes.
- Surface gravity ~10^{11}–10^{12} g; escape speed ~0.5c.
- Magnetic fields 10^{4}–10^{11} T (magnetars the strongest).
- Rotation: up to ~700 times per second.
- Maximum mass ~2.2–2.3 M_{⊙} (heaviest measured ~2.1–2.35 M_{⊙}).
H: Structure
- Iron crust; inner crust with neutron-rich nuclei and free neutrons ("nuclear pasta").
- Core of neutrons, protons and electrons, possibly hyperons or quark matter.
- Superfluid neutrons and superconducting protons; glitches in rotation from superfluid vortices.
H: Probing dense matter
P: NICER X-ray timing measures neutron star radii and masses; gravitational waves from mergers measure tidal deformability. Together they constrain the equation of state of matter at densities beyond atomic nuclei, a regime no lab can reach.
X: Rotation speed at the equator of a 12 km neutron star spinning 700 times per second?
> v = 2π × 12 000 × 700 ≈ 5.3 × 10^{7} m s^{-1} ≈ 0.18c
!: Neutron stars aren't just giant nuclei of neutrons; they have crusts, superfluids and possibly exotic cores.
T: Neutron star | The collapsed core of a massive star: 1.4–2 solar masses in a sphere ~20–25 km across.
T: Magnetars | Neutron stars with the strongest magnetic fields.
T: Nuclear pasta | Neutron-rich nuclei and free neutrons in the inner crust.
SUM: A neutron star is the densest matter known outside black holes, supported by neutron degeneracy and nuclear forces.
SUM: It has an iron crust, superfluid neutrons and possibly exotic cores.
SUM: NICER timing and gravitational waves constrain the equation of state of dense matter.
EV: established | A neutron star is the densest matter known outside black holes, supported by neutron degeneracy and nuclear forces.
SRC: OpenStax, Astronomy 2e, section 23.4 "Pulsars and the Discovery of Neutron Stars" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/23-4-pulsars-and-the-discovery-of-neutron-stars
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What supports a neutron star? | Neutron degeneracy pressure and repulsive nuclear forces.
Q: What is a magnetar? | A neutron star with an extremely strong magnetic field (~10^{10}–10^{11} T).
M1#physics-u30-10-q1: A neutron star's radius is about: | 12 km | 1000 km | 1 km | 7000 km | Tiny.
M2#physics-u30-10-q2: The maximum neutron star mass is about: | 2–2.3 solar masses | 1.4 solar masses | 10 solar masses | 0.5 solar masses | TOV limit.

## Pulsars
S: Pulsars are rotating neutron stars that sweep beams of radiation across Earth like a lighthouse, producing extremely regular pulses. They're precise cosmic clocks used to test gravity and detect gravitational waves.
LV: Year 3 · Application
O: Explain pulsars as rotating magnetised neutron stars
O: Calculate the characteristic age of a pulsar
O: Describe uses of millisecond pulsars in pulsar timing arrays
PRE: Neutron stars
H: Discovery
- Jocelyn Bell Burnell and Antony Hewish (1967): regular radio pulses every 1.337 s, nicknamed "LGM-1".
- Explained as rotating magnetised neutron stars.
H: Properties
- Periods from ~1.4 ms to ~20 s.
- Beams along the magnetic axis, misaligned with the rotation axis.
- Spin down as rotational energy powers radiation and winds: dP/dt ~ 10^{-15} s s^{-1}.
- Characteristic age τ = P/(2dP/dt); field B ∝ √(PdP/dt).
H: Millisecond pulsars
P: Old pulsars spun up by accreting matter from a companion ("recycled") rotate hundreds of times a second with stability rivalling atomic clocks. Pulsar timing arrays monitor dozens of them to detect nanohertz gravitational waves; in 2023 they reported evidence for a background, likely from supermassive black hole binaries.
H: Uses
- Binary pulsars test general relativity (Hulse–Taylor; double pulsar).
- First exoplanets (1992) found around a pulsar (PSR B1257+12).
- Dispersion measures map interstellar electrons.
X: Characteristic age of the Crab pulsar (P = 0.033 s, dP/dt = 4.2 × 10^{-13})?
> τ = 0.033/(2 × 4.2 × 10^{-13}) ≈ 3.9 × 10^{10} s ≈ 1240 years (supernova seen in 1054: ~970 years ago)
!: Pulsars don't pulse; they rotate, and we see a pulse when the beam sweeps past Earth.
T: Pulsars | Rotating neutron stars that sweep beams across Earth like a lighthouse.
T: Characteristic age | τ = P/(2dP/dt).
T: Millisecond pulsars | Old pulsars spun up by accreting matter from a companion.
SUM: Pulsars are rotating neutron stars that sweep beams of radiation across Earth, producing regular pulses.
SUM: Pulsars spin down as rotational energy powers radiation and winds.
SUM: Pulsar timing arrays reported evidence in 2023 for a nanohertz gravitational-wave background.
EV: established | Pulsars are rotating neutron stars that sweep beams of radiation across Earth, producing regular pulses.
SRC: OpenStax, Astronomy 2e, section 23.4 "Pulsars and the Discovery of Neutron Stars" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/23-4-pulsars-and-the-discovery-of-neutron-stars
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: Who discovered pulsars? | Jocelyn Bell Burnell (with Antony Hewish), 1967.
Q: What are millisecond pulsars? | Old pulsars spun up by accretion from a companion, rotating hundreds of times per second.
M1#physics-u30-11-q1: The first exoplanets were found around: | A pulsar | The Sun | A white dwarf | A red giant | 1992.
M2#physics-u30-11-q2: Pulsar timing arrays search for: | Nanohertz gravitational waves | Dark matter particles only | Neutrinos from supernovae | Exoplanet atmospheres | Supermassive BH binaries.

## Black holes
S: Black holes are regions where gravity is so strong that nothing escapes. Astronomers find them as stellar remnants in binaries, as giants at the centres of galaxies, and through gravitational waves when they merge.
LV: Year 3 · Foundation
O: Compare stellar, intermediate and supermassive black holes
O: Describe how astronomers observe black holes
O: Calculate the angular shadow size of M87*
PRE: Black holes and event horizons
H: Types
- **Stellar** (~5–100 M_{⊙}): from massive star collapse; ~20 known in X-ray binaries in the Milky Way, more from Gaia astrometry (Gaia BH1–3).
- **Intermediate** (10^{2}–10^{5} M_{⊙}): rare; some candidates in clusters and dwarf galaxies.
- **Supermassive** (10^{6}–10^{10} M_{⊙}): in most large galaxies; Sgr A* 4.3 × 10^{6} M_{⊙}; M87* 6.5 × 10^{9} M_{⊙}.
H: Observing them
- X-ray binaries: hot accretion discs.
- Stellar orbits (S2 around Sgr A*).
- Event Horizon Telescope shadows.
- Gravitational waves from mergers.
- Tidal disruption events: stars torn apart.
H: Supermassive black hole growth
P: JWST finds supermassive black holes already present less than a billion years after the Big Bang, challenging models of how they grew so fast. Their masses correlate with host galaxies' bulges (M–σ relation): black holes and galaxies co-evolve, with feedback from active nuclei regulating star formation.
X: Shadow size of M87* (r_{s} ≈ 1.9 × 10^{13} m, distance 1.7 × 10^{23} m)?
> Shadow diameter ≈ 5.2r_{s} = 9.9 × 10^{13} m
> Angle ≈ 5.8 × 10^{-10} rad ≈ 40 μas (observed ~42)
!: Most black holes are found indirectly; we see their effects on matter and light around them.
T: Supermassive | Black holes of 10^{6}–10^{10} M_{⊙} in most large galaxies.
T: Tidal disruption events | Stars torn apart by black holes.
T: M–σ relation | The correlation of black hole masses with host galaxies' bulges.
SUM: Black holes are found as stellar remnants in binaries, as giants at galaxy centres and through gravitational waves.
SUM: Black holes and galaxies co-evolve, with feedback from active nuclei regulating star formation.
SUM: Most black holes are found indirectly through their effects on matter and light.
EV: established | Black holes are found as stellar remnants in binaries, as giants at galaxy centres and through gravitational waves.
SRC: OpenStax, Astronomy 2e, section 24.6 "Evidence for Black Holes" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/24-6-evidence-for-black-holes
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: How are stellar black holes detected? | In X-ray binaries, via gravitational waves, and from companions' orbits.
Q: What is the M–σ relation? | Correlation between supermassive black hole mass and host galaxy bulge velocity dispersion.
M1#physics-u30-12-q1: The EHT imaged black holes using: | Very-long-baseline radio interferometry | Large optical telescopes with adaptive optics | X-ray telescopes in Earth orbit only | Neutrino detectors under the Antarctic ice | Earth-sized virtual telescope.
M2#physics-u30-12-q2: A tidal disruption event is: | A star torn apart by a black hole | A supernova in a distant galaxy | A merger of two neutron stars | A sudden glitch in a pulsar | Spaghettification.

## Supernovae
S: Supernovae are stellar explosions briefly outshining entire galaxies. They come from collapsing massive stars or exploding white dwarfs, scatter heavy elements, trigger star formation, and serve as cosmic distance markers.
LV: Year 3 · Application
O: Distinguish core-collapse and thermonuclear (type Ia) supernovae
O: Calculate the energy released in a core-collapse supernova
O: Explain why type Ia supernovae serve as distance indicators
PRE: Neutron stars
PRE: White dwarfs
H: Core-collapse (types II, Ib, Ic)
- Iron core of a massive star exceeds ~1.4 M_{⊙} and collapses in < 1 s.
- Core bounces at nuclear density; shock stalls, revived by neutrino heating (99% of energy, ~10^{46} J, emerges as neutrinos).
- Leaves a neutron star or black hole.
- SN 1987A: neutrinos detected hours before the light (Kamiokande, IMB).
H: Thermonuclear (type Ia)
- White dwarf in a binary approaches the Chandrasekhar mass (or white dwarf mergers).
- Carbon fusion runs away and destroys the star; no remnant.
- Nickel-56 decay (to cobalt, then iron) powers the light curve.
- Peak luminosity standardisable (Phillips relation): distance indicators that revealed accelerating expansion (Nobel 2011).
H: Impact
P: Supernovae produce and spread oxygen, silicon, iron and much else; their shocks accelerate cosmic rays and compress clouds into new stars. A supernova within ~30 light-years could damage Earth's ozone layer. The last naked-eye galactic supernova was Kepler's in 1604; one is expected every few decades, often hidden by dust.
X: Energy released in a core-collapse supernova, from gravitational binding of a 1.4 M_{⊙}, 12 km neutron star?
> E ~ GM^{2}/R = 6.67 × 10^{-11} × (2.8 × 10^{30})^{2}/1.2 × 10^{4} ≈ 4 × 10^{46} J
> Mostly carried off by neutrinos
!: Only ~1% of a core-collapse supernova's energy goes into the explosion and light; neutrinos carry nearly all of it.
T: Core-collapse | Supernovae of types II, Ib and Ic in which an iron core collapses.
T: Type Ia | Thermonuclear supernovae from white dwarfs approaching the Chandrasekhar mass.
T: Phillips relation | Standardisation of type Ia peak luminosity for distances.
SUM: Supernovae come from collapsing massive stars or exploding white dwarfs and scatter heavy elements.
SUM: Neutrinos carry about 99% of a core-collapse supernova's energy.
SUM: Type Ia supernovae revealed accelerating expansion.
EV: established | Supernovae come from collapsing massive stars or exploding white dwarfs and scatter heavy elements.
SRC: OpenStax, Astronomy 2e, section 23.2 "Evolution of Massive Stars: An Explosive Finish" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/23-2-evolution-of-massive-stars-an-explosive-finish
SRC: OpenStax, Astronomy 2e, section 23.3 "Supernova Observations" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/23-3-supernova-observations
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What powers a type Ia supernova's light? | Radioactive decay of nickel-56 to cobalt-56 and iron-56.
Q: How were neutrinos from SN 1987A detected? | By underground detectors (Kamiokande, IMB) hours before the light was seen.
M1#physics-u30-13-q1: Type Ia supernovae are standard candles because: | Their peak luminosity can be calibrated | They're all at the same distance | They're dim | They have no spectra | Phillips relation.
M2#physics-u30-13-q2: Most of a core-collapse supernova's energy escapes as: | Neutrinos | Light | Gravitational waves | Kinetic energy | 99%.

## Neutron star mergers
S: When two neutron stars spiral together and merge, they emit gravitational waves, a gamma-ray burst and a glowing kilonova rich in heavy elements. The 2017 event GW170817 was seen in both gravitational waves and light, launching multi-messenger astronomy.
LV: Year 3 · Evaluation
O: Describe the gravitational waves, gamma-ray burst and kilonova seen from GW170817
O: Explain why a kilonova is red and slow to fade
O: Evaluate what GW170817 revealed about gravity and element production
PRE: Neutron stars
PRE: Binary systems and gravitational radiation
H: GW170817
- Gravitational waves detected by LIGO and Virgo (August 2017), ~40 Mpc away.
- Short gamma-ray burst 1.7 s later (Fermi, INTEGRAL).
- Optical/infrared kilonova located in galaxy NGC 4993.
- X-ray and radio afterglow from a relativistic jet.
H: What it revealed
- Gravitational waves travel at c (to 10^{-15}).
- Short gamma-ray bursts come from neutron-star mergers.
- Kilonovae produce r-process elements: gold, platinum, lanthanides (several Earth masses of gold).
- Independent Hubble constant measurement (standard siren): ~70 km s^{-1} Mpc^{-1}.
- Constraints on neutron-star radius (~11–13 km) and the dense-matter equation of state.
H: Outcomes
P: The merger remnant may be a short-lived massive neutron star collapsing to a black hole. Mergers of neutron stars with black holes have also been detected (2020 onwards) in gravitational waves, though without confirmed light.
X: Why is a kilonova red and slow to fade?
> Lanthanide-rich ejecta have very high opacity
> Light diffuses out slowly and at longer wavelengths
!: Not every neutron-star merger will be seen in light; it depends on viewing angle, distance and the remnant.
T: Kilonova | A glowing optical/infrared transient from a merger, rich in r-process elements.
T: r-process | Element production making gold, platinum and lanthanides.
T: Standard siren | A merger used for an independent Hubble constant measurement.
SUM: Merging neutron stars emit gravitational waves, a gamma-ray burst and a kilonova rich in heavy elements.
SUM: GW170817 showed gravitational waves travel at c and that short gamma-ray bursts come from neutron-star mergers.
SUM: Not every neutron-star merger will be seen in light.
EV: established | Merging neutron stars emit gravitational waves, a gamma-ray burst and a kilonova rich in heavy elements.
SRC: OpenStax, Astronomy 2e, section 24.7 "Gravitational Wave Astronomy" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/24-7-gravitational-wave-astronomy
SRC: OpenStax, Astronomy 2e, section 23.6 "The Mystery of the Gamma-Ray Bursts" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/23-6-the-mystery-of-the-gamma-ray-bursts
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What was special about GW170817? | First event seen in both gravitational waves and electromagnetic radiation, a neutron-star merger.
Q: What is a kilonova? | A transient powered by radioactive decay of r-process elements made in a neutron-star merger.
M1#physics-u30-14-q1: GW170817 confirmed short gamma-ray bursts come from: | Neutron-star mergers | Core-collapse supernovae | Isolated pulsars | Accreting white dwarfs | 1.7 s delay.
M2#physics-u30-14-q2: Kilonovae produce: | Heavy r-process elements like gold | Only helium, by hydrogen fusion | Hydrogen, by neutron decay | Iron only, by silicon burning | Rapid neutron capture.

## Binary star systems
S: Most stars are in binary or multiple systems. Binaries are essential for measuring stellar masses, and when stars interact by transferring mass, they produce novae, supernovae, X-ray sources and gravitational-wave sources.
LV: Year 3 · Application
O: Distinguish visual, spectroscopic, eclipsing and astrometric binaries
O: Calculate the total mass of a binary from its period and separation
O: Explain the Algol paradox using mass transfer
PRE: Celestial mechanics
H: Types
- **Visual**: resolved; orbits give masses directly.
- **Spectroscopic**: Doppler shifts of lines.
- **Eclipsing**: dips in brightness give radii and inclination (Algol).
- **Astrometric**: wobble of a visible star (Gaia).
H: Interacting binaries
- **Roche lobes**: teardrop regions; overflowing star transfers mass through L1.
- Cataclysmic variables and novae: white dwarf accreting from a companion.
- X-ray binaries: neutron star or black hole accretors.
- Common envelope phases shrink orbits dramatically, creating close compact binaries.
- Blue stragglers: stars rejuvenated by mass transfer or mergers.
H: Algol paradox
P: In Algol, the less massive star is more evolved (a subgiant), contrary to expectations that massive stars evolve faster. Resolution: the originally more massive star evolved first and transferred much of its mass to its companion. Binary evolution reshapes stellar fates.
X: Total mass of a binary with period 10 years and separation 5 AU?
> M = a^{3}/T^{2} = 125/100 = 1.25 M_{⊙}
!: Binary stars orbit their common centre of mass, not each other's centre.
T: Roche lobes | Teardrop regions; an overflowing star transfers mass through L1.
T: Common envelope | A phase that shrinks orbits dramatically, creating close compact binaries.
T: Blue stragglers | Stars rejuvenated by mass transfer or mergers.
SUM: Most stars are in binary or multiple systems, which are essential for measuring stellar masses.
SUM: Interacting binaries transfer mass, producing novae, supernovae, X-ray sources and gravitational-wave sources.
SUM: In Algol, the originally more massive star evolved first and transferred mass to its companion.
EV: established | Most stars are in binary or multiple systems, which are essential for measuring stellar masses.
SRC: OpenStax, Astronomy 2e, section 18.2 "Measuring Stellar Masses" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/18-2-measuring-stellar-masses
SRC: OpenStax, Astronomy 2e, section 23.5 "The Evolution of Binary Star Systems" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/23-5-the-evolution-of-binary-star-systems
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: Why are binaries important for stellar physics? | Their orbits give stellar masses directly.
Q: What is Roche lobe overflow? | Mass transfer when a star expands beyond its Roche lobe, spilling matter through L1 to its companion.
M1#physics-u30-15-q1: Eclipsing binaries give: | Stellar radii and inclinations | Only the stars' colours | Surface temperatures only | Nothing beyond their periods | Light curves.
M2#physics-u30-15-q2: The Algol paradox was solved by: | Mass transfer between the stars | New physics in stellar cores | Errors in measuring the masses | Dark matter in the binary system | Binary evolution.

## Accretion discs
S: When gas falls towards a star or black hole with angular momentum, it forms a flattened, rotating accretion disc. Friction and turbulence heat the gas as it spirals inward, making accretion the most efficient power source in the universe after matter–antimatter annihilation.
LV: Year 3 · Application
O: Explain how accretion discs transport angular momentum outward and mass inward
O: Calculate the accretion luminosity onto a black hole using L = ηṀc^{2}
O: Compare the efficiency of accretion with fusion
PRE: Binary star systems
H: Physics
- Angular momentum transported outward, mass inward.
- Turbulent viscosity from the magnetorotational instability.
- Temperature rises inward: T ∝ r^{−3/4} (thin disc).
E: L = ηṀc^{2} :: η ≈ 6% (non-rotating BH) to 42% (maximally spinning)
E: L_{Edd} ≈ 1.3 × 10^{31}(M/M_{⊙}) W :: Eddington luminosity
H: Where they occur
- Protoplanetary discs: planet formation.
- Cataclysmic variables, X-ray binaries (keV X-rays from inner discs).
- Active galactic nuclei and quasars.
- Tidal disruption events.
H: Phenomena
P: Discs launch jets along their rotation axes, show outbursts (dwarf novae) when instabilities change viscosity, and produce quasi-periodic oscillations. X-ray iron lines broadened by relativistic motion and gravitational redshift measure black hole spins.
X: Accretion luminosity onto a black hole at 10^{-8} M_{⊙} per year with η = 0.1?
> Ṁ = 2 × 10^{22} kg/3.15 × 10^{7} s = 6.3 × 10^{14} kg s^{-1}
> L = 0.1 × 6.3 × 10^{14} × 9 × 10^{16} ≈ 5.7 × 10^{30} W (~15 000 L_{⊙})
!: Accretion is far more efficient than fusion (0.7%): up to ~42% of rest-mass energy for spinning black holes.
T: Accretion disc | A flattened, rotating disc formed by gas falling inward with angular momentum.
T: Eddington luminosity | L_{Edd} ≈ 1.3 × 10^{31}(M/M_{⊙}) W.
T: Magnetorotational instability | The source of turbulent viscosity in discs.
SUM: Gas falling inward with angular momentum forms a rotating accretion disc heated by friction and turbulence.
SUM: Accretion is the most efficient power source after matter–antimatter annihilation, up to ~42% for spinning black holes.
SUM: Discs launch jets, show outbursts and produce quasi-periodic oscillations.
EV: established | Gas falling inward with angular momentum forms a rotating accretion disc heated by friction and turbulence.
SRC: OpenStax, Astronomy 2e, section 23.5 "The Evolution of Binary Star Systems" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/23-5-the-evolution-of-binary-star-systems
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: How efficient is accretion onto black holes? | Between about 6% and 42% of rest-mass energy.
Q: What transports angular momentum in accretion discs? | Turbulence from the magnetorotational instability.
M1#physics-u30-16-q1: The Eddington luminosity is set by: | Radiation pressure balancing gravity | The rate of nuclear fusion in the core | The physical size of the accretion disc | The rotation rate of the central object | L_{Edd} ∝ M.
M2#physics-u30-16-q2: Accretion discs around stellar black holes glow mainly in: | X-rays | Radio | Infrared only | Ultraviolet only | Millions of K.

## Exoplanets
S: Exoplanets are planets orbiting other stars. Since the first confirmed discoveries in the 1990s, over 5000 have been found, revealing worlds unlike any in our Solar System and showing planets are common.
LV: Year 3 · Application
O: Compare transit, radial velocity, direct imaging and microlensing detection methods
O: Calculate the transit depth of a planet
O: Describe how transmission spectroscopy reveals exoplanet atmospheres
PRE: Celestial mechanics
H: Detection methods
- **Transit**: dip in brightness as the planet crosses the star (Kepler, TESS); gives radius.
- **Radial velocity**: star's Doppler wobble; gives mass (Mayor and Queloz, 51 Peg b, 1995; Nobel 2019).
- **Direct imaging**: blocking starlight (coronagraphs).
- **Microlensing**: planets around distant stars.
- **Astrometry** (Gaia), **pulsar timing**.
H: Diversity
- Hot Jupiters (orbits of days).
- Super-Earths and mini-Neptunes: most common types, absent from our Solar System.
- Lava worlds, water worlds, puffy low-density planets.
- Circumbinary planets ("Tatooine").
- TRAPPIST-1: seven Earth-sized planets around a red dwarf.
H: Atmospheres
P: Transmission spectroscopy (starlight filtering through an atmosphere during transit) and emission spectra reveal water, CO_{2}, methane, sulfur dioxide and clouds. JWST measures atmospheres of Jupiter-sized to rocky planets. The search for biosignatures (gas combinations out of chemical equilibrium) is a key goal.
X: Transit depth of a Jupiter (R = 0.1 R_{⊙}) across a Sun-like star?
> Depth = (R_{p}/R_{*})^{2} = 1%
> Earth: (0.009)^{2} ≈ 0.008%
D: phys-u30-transit
!: Transit surveys only see planets whose orbits are edge-on from our viewpoint; occurrence rates must correct for this geometric bias.
T: Transit | A dip in brightness as a planet crosses its star, giving its radius.
T: Radial velocity | The star's Doppler wobble, giving planet mass.
T: Biosignatures | Gas combinations out of chemical equilibrium.
SUM: Over 5000 exoplanets have been found, showing planets are common.
SUM: Super-Earths and mini-Neptunes are the most common types, absent from our Solar System.
SUM: Transit surveys only see edge-on orbits, so occurrence rates must correct for geometric bias.
EV: established | Over 5000 exoplanets have been found, showing planets are common.
SRC: OpenStax, Astronomy 2e, section 21.4 "Planets beyond the Solar System: Search and Discovery" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/21-4-planets-beyond-the-solar-system-search-and-discovery
SRC: OpenStax, Astronomy 2e, section 21.5 "Exoplanets Everywhere: What We Are Learning" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/21-5-exoplanets-everywhere-what-we-are-learning
SRC: de Pater I. and Lissauer J.J., Planetary Sciences, 2nd edition, Cambridge University Press | secondary | 2010
Q: How does the transit method find planets? | By detecting periodic dips in a star's brightness as a planet crosses it.
Q: What was the first exoplanet found around a Sun-like star? | 51 Pegasi b (1995), a hot Jupiter.
M1#physics-u30-17-q1: The radial velocity method measures: | A planet's minimum mass | A planet's radius | A planet's temperature | A planet's atmosphere | Star wobble.
M2#physics-u30-17-q2: The most common known planet types are: | Super-Earths and mini-Neptunes | Hot Jupiters on short orbits | Earth twins in habitable zones | Gas giants like Saturn | Kepler statistics.

## Planetary systems
S: Planetary systems form from discs of gas and dust around young stars. Their architectures, from our Solar System to compact multi-planet systems, record how planets grow, migrate and interact.
LV: Year 3 · Foundation
O: Describe core accretion and the role of the snow line in planet formation
O: Explain how migration can produce hot Jupiters
O: Compare our Solar System with exoplanet systems
PRE: Exoplanets
PRE: Star formation
H: Formation
- Dust grains stick and grow into pebbles and planetesimals (km-sized).
- Core accretion: rocky cores grow; beyond the snow line, cores of ~10 Earth masses capture gas: giant planets.
- Gravitational instability may form some giant planets directly.
- Discs disperse in a few million years, setting a deadline for gas giants.
H: Migration and dynamics
- Planets exchange angular momentum with discs and migrate (explaining hot Jupiters).
- Resonant chains (TRAPPIST-1, Kepler-223).
- The Nice model and Grand Tack: Jupiter and Saturn's migration may have shaped the Solar System, delivering water and causing the Late Heavy Bombardment.
H: Our Solar System
P: Four rocky planets, two gas giants, two ice giants, asteroid and Kuiper belts, Oort cloud. Compared with exoplanet systems, it's unusual in lacking super-Earths and having giant planets on wide orbits. ALMA images rings and gaps in young discs, likely carved by forming planets (HL Tauri).
X: Where is the snow line in the solar nebula, and why does it matter?
> ~2.7 AU, where water ice condenses (~150 K)
> More solid material beyond it lets giant planet cores form faster
!: Planetary systems aren't static; migration and instabilities can rearrange orbits long after formation.
T: Core accretion | Rocky cores grow and, beyond the snow line, capture gas to form giant planets.
T: Snow line | Where water ice condenses (~2.7 AU in the solar nebula).
T: Migration | Planets exchanging angular momentum with discs and moving inward or outward.
SUM: Planetary systems form from discs of gas and dust around young stars.
SUM: More solid material beyond the snow line lets giant planet cores form faster.
SUM: Planetary systems aren't static; migration and instabilities can rearrange orbits.
EV: established | Planetary systems form from discs of gas and dust around young stars.
SRC: OpenStax, Astronomy 2e, section 14.3 "Formation of the Solar System" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/14-3-formation-of-the-solar-system
SRC: OpenStax, Astronomy 2e, section 21.6 "New Perspectives on Planet Formation" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/21-6-new-perspectives-on-planet-formation
SRC: de Pater I. and Lissauer J.J., Planetary Sciences, 2nd edition, Cambridge University Press | secondary | 2010
Q: What is core accretion? | Formation of giant planets by building a solid core that then captures gas.
Q: What is the snow line? | The distance from a young star beyond which water ice can condense.
M1#physics-u30-18-q1: Hot Jupiters probably reached small orbits by: | Migration | Forming there | Collisions only | Capture from other stars | Disc interactions.
M2#physics-u30-18-q2: ALMA images of HL Tauri showed: | Rings and gaps in a protoplanetary disc | A supermassive black hole's shadow | The remnant of a recent supernova | The atmospheres of hot exoplanets | Planet formation.

## Interstellar medium
S: The interstellar medium (ISM) is the gas, dust, cosmic rays and magnetic fields between the stars. It's the reservoir from which stars form and into which they return enriched material, in a cycle that drives galactic evolution.
LV: Year 3 · Foundation
O: Describe the phases of the interstellar medium
O: Identify methods of observing the ISM
O: Explain the cycle linking the ISM and star formation
PRE: Plasma as a state of matter
H: Phases
- **Molecular clouds**: 10–20 K, n > 10^{8} m^{-3}; star-forming.
- **Cold neutral medium**: ~100 K atomic hydrogen.
- **Warm neutral and ionised media**: ~8000 K.
- **Hot ionised medium**: ~10^{6} K from supernova bubbles; X-ray emitting.
- Roughly pressure balance between phases.
H: Composition
- ~70% hydrogen, ~28% helium, ~2% heavier elements by mass; ~1% of mass is dust.
- Over 280 molecules detected, including complex organics (glycine precursors, fullerenes C_{60}).
H: Observing the ISM
- 21 cm hydrogen line; CO rotational lines (molecular gas); Hα (ionised gas); dust extinction, reddening and infrared emission; X-rays (hot gas); Faraday rotation (magnetic fields); pulsar dispersion (electrons).
H: The galactic ecosystem
P: Stars form from cold clouds, return gas through winds and supernovae, and enrich it with metals. Supernova feedback heats and stirs the ISM, regulating star formation. The Sun sits in the Local Bubble, a hot cavity carved by supernovae over the past ~15 million years.
X: How many hydrogen atoms in a 1 cm^{3} sample of the warm ISM (n ≈ 0.3 cm^{-3})?
> About 0.3: on average less than one atom per cubic centimetre
!: The ISM is far emptier than the best laboratory vacuums in its diffuse phases, yet it holds enough mass to form future generations of stars.
T: Interstellar medium | The gas, dust, cosmic rays and magnetic fields between the stars.
T: 21 cm | The hydrogen line used to observe atomic gas.
T: Local Bubble | A hot cavity carved by supernovae in which the Sun sits.
SUM: The ISM is the reservoir from which stars form and into which they return enriched material.
SUM: Its phases range from cold molecular clouds to hot ionised gas from supernova bubbles, in rough pressure balance.
SUM: The diffuse ISM is far emptier than the best laboratory vacuums.
EV: established | The ISM is the reservoir from which stars form and into which they return enriched material.
SRC: OpenStax, Astronomy 2e, section 20.1 "The Interstellar Medium" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/20-1-the-interstellar-medium
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What are the main phases of the ISM? | Molecular, cold neutral, warm neutral and ionised, and hot ionised.
Q: How is atomic hydrogen in the ISM mapped? | With the 21 cm hyperfine line.
M1#physics-u30-19-q1: The Sun sits within: | The Local Bubble | A molecular cloud | A globular cluster | The galactic halo | Supernova cavity.
M2#physics-u30-19-q2: About what fraction of ISM mass is dust? | 1% | 50% | 10% | 0.0001% | Gas-to-dust ~100.

## Molecular clouds
S: Molecular clouds are cold, dense regions of the interstellar medium where hydrogen exists as molecules. Giant molecular clouds, up to millions of solar masses, are the birthplaces of stars and planets.
LV: Year 3 · Foundation
O: Describe the properties of giant molecular clouds
O: Explain why H_{2} is traced by CO and dust
O: Calculate the Jeans mass in a cold cloud
PRE: Interstellar medium
PRE: Star formation
H: Properties
- Temperature 10–20 K; density 10^{8}–10^{12} m^{-3} (cores higher).
- Masses 10^{3}–10^{7} M_{⊙}; sizes tens of parsecs.
- H_{2} is hard to detect directly (no dipole); traced by CO and dust.
- Supported by turbulence and magnetic fields against collapse.
H: Chemistry
- Molecules form on dust grain surfaces and through ion–molecule reactions.
- Rich organic chemistry: methanol, formaldehyde, complex organics, prebiotic molecules.
- Dust shields molecules from UV.
H: Structure and evolution
P: Clouds are filamentary (Herschel images), with dense cores forming along filaments. Star formation efficiency is low (~1–5%); clouds are dispersed by young stars' radiation, winds and supernovae within ~10–30 million years. Famous examples: the Orion molecular cloud, Taurus, the Eagle Nebula's "Pillars of Creation".
X: Jeans mass in a cloud with T = 10 K, n = 10^{10} m^{-3}?
> M_{J} ≈ (5k_{B}T/(Gμm_{H}))^{3/2}(3/(4πρ))^{1/2}
> ≈ a few solar masses: such clumps can collapse into stars
!: Molecular clouds are mostly H_{2}, but we see them mainly through trace molecules like CO.
T: Molecular clouds | Cold, dense regions of the ISM where hydrogen exists as molecules.
T: Filaments | Structures in clouds along which dense cores form.
SUM: Giant molecular clouds, up to millions of solar masses, are the birthplaces of stars and planets.
SUM: Molecules form on dust grain surfaces, and dust shields them from UV.
SUM: Molecular clouds are mostly H_{2} but are seen mainly through trace molecules like CO.
EV: established | Giant molecular clouds, up to millions of solar masses, are the birthplaces of stars and planets.
SRC: OpenStax, Astronomy 2e, section 20.2 "Interstellar Gas" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/20-2-interstellar-gas
SRC: OpenStax, Astronomy 2e, section 21.1 "Star Formation" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/21-1-star-formation
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: Why is CO used to trace molecular clouds? | H_{2} has no dipole and is hard to detect; CO is abundant and emits bright rotational lines.
Q: What disperses molecular clouds? | Radiation, winds and supernovae from the stars they form.
M1#physics-u30-20-q1: Molecular clouds have temperatures around: | 10–20 K | 10 000 K | 1 million K | 300 K | Cold.
M2#physics-u30-20-q2: Herschel images show molecular clouds are: | Filamentary | Perfect spheres | Uniform | Empty | Filaments and cores.

## Cosmic dust
S: Cosmic dust is made of tiny solid grains of silicates, carbon and ices that make up about 1% of the interstellar medium's mass. Dust dims and reddens starlight, catalyses molecule formation and builds planets.
LV: Year 3 · Foundation
O: Describe the composition and sizes of cosmic dust grains
O: Explain extinction, reddening and thermal emission by dust
O: Explain why the galactic centre needs infrared or radio telescopes
PRE: Interstellar medium
H: Properties
- Grain sizes ~1 nm–1 μm.
- Silicates, graphite, polycyclic aromatic hydrocarbons (PAHs), ice mantles in cold clouds.
- Made in winds of AGB stars and in supernovae; destroyed by shocks.
H: Effects on light
- **Extinction**: dimming, strongest at short wavelengths (blue light more).
- **Reddening**: colours shift red; corrected using colour excesses.
- **Polarisation**: aligned grains polarise starlight, mapping magnetic fields.
- **Thermal emission**: dust absorbs UV/visible and re-emits in the infrared (~20–100 K).
H: Roles
P: About half the starlight ever emitted has been absorbed and re-radiated by dust. Grains provide surfaces where H_{2} and organic molecules form. In protoplanetary discs, dust grows into pebbles and planetesimals. Infrared telescopes (Spitzer, Herschel, JWST) see through dust to star-forming regions and the galactic centre.
X: Why does the galactic centre need infrared or radio telescopes?
> Visible light is dimmed by ~30 magnitudes (10^{12} times) by dust
> Infrared extinction is much lower, letting telescopes see stars orbiting Sgr A*
!: Interstellar reddening isn't a Doppler redshift; spectral lines don't move, only the continuum colour changes.
T: Extinction | Dimming of starlight by dust, strongest at short wavelengths.
T: Reddening | Colours shifted red by dust; not a Doppler redshift.
T: PAHs | Polycyclic aromatic hydrocarbons, a component of dust.
SUM: Cosmic dust is tiny grains of silicates, carbon and ices, about 1% of the ISM's mass.
SUM: Dust absorbs UV and visible light and re-emits it in the infrared.
SUM: Interstellar reddening isn't a Doppler redshift; spectral lines don't move.
EV: established | Cosmic dust is tiny grains of silicates, carbon and ices, about 1% of the ISM's mass.
SRC: OpenStax, Astronomy 2e, section 20.3 "Cosmic Dust" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/20-3-cosmic-dust
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What is interstellar extinction? | Dimming of starlight by dust absorption and scattering, stronger at shorter wavelengths.
Q: How does dust reveal magnetic fields? | Aligned grains polarise starlight and their own emission.
M1#physics-u30-21-q1: Interstellar dust makes stars look: | Redder and dimmer | Bluer and dimmer | Redder and brighter | Unchanged | Reddening.
M2#physics-u30-21-q2: Dust re-emits absorbed starlight mainly in the: | Infrared | Ultraviolet | X-ray | Gamma ray | Cool grains.

## Nebulae
S: Nebulae are clouds of gas and dust in space, glowing, reflecting or blocking light. They mark where stars are born and how they die, and include some of astronomy's most famous images.
LV: Year 3 · Foundation
O: Distinguish emission, reflection, dark and planetary nebulae and supernova remnants
O: Explain why H II regions are red in photographs
O: Describe Strömgren spheres and forbidden lines
PRE: Interstellar medium
H: Types
- **Emission nebulae (H II regions)**: gas ionised by hot young stars, glowing red with Hα (Orion Nebula, Lagoon).
- **Reflection nebulae**: dust scattering starlight, blue (Pleiades).
- **Dark nebulae**: dense dust blocking background light (Horsehead).
- **Planetary nebulae**: shells ejected by dying Sun-like stars, ionised by the hot core (Ring, Helix, Cat's Eye); last ~10 000 years.
- **Supernova remnants**: expanding debris and shocks (Crab Nebula, Cassiopeia A).
H: Physics
- Photoionisation and recombination give emission lines (H, He, O III green, N II red, S II).
- Forbidden lines from low-density gas reveal temperatures and densities.
- Strömgren spheres: ionised regions around hot stars, size set by ionising photon output.
H: Planetary nebula shapes
P: Many planetary nebulae are bipolar or intricately structured, shaped by binary companions, magnetic fields and fast winds hitting slower earlier ejecta. They return carbon and nitrogen to the ISM; the Sun will produce one in ~5 billion years.
X: Why are H II regions red in photographs?
> Hydrogen recombination emits strongly at Hα (656 nm)
> Dominates the visible output
!: Despite the name, planetary nebulae have nothing to do with planets; early telescopes showed them as planet-like discs.
T: Emission nebulae | H II regions: gas ionised by hot young stars, glowing red with Hα.
T: Planetary nebulae | Shells ejected by dying Sun-like stars, ionised by the hot core.
T: Strömgren spheres | Ionised regions around hot stars, sized by ionising photon output.
SUM: Nebulae are clouds of gas and dust that glow, reflect or block light.
SUM: Hydrogen recombination emits strongly at Hα, so H II regions look red.
SUM: Planetary nebulae have nothing to do with planets.
EV: established | Nebulae are clouds of gas and dust that glow, reflect or block light.
SRC: OpenStax, Astronomy 2e, section 20.2 "Interstellar Gas" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/20-2-interstellar-gas
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What powers an emission nebula? | UV light from hot young stars ionising the gas.
Q: What is a planetary nebula? | A glowing shell of gas ejected by a dying low-mass star, ionised by its hot core.
M1#physics-u30-22-q1: Reflection nebulae look blue because: | Dust scatters blue light more | They're hotter than other nebulae | They emit strongly in Hα light | They contain ionised oxygen gas | Scattering.
M2#physics-u30-22-q2: The Crab Nebula is a: | Supernova remnant | Planetary nebula | H II region | Dark nebula | SN 1054.

## Star clusters
S: Star clusters are groups of stars born together from the same cloud, sharing age and composition. They're laboratories for stellar evolution and tracers of galactic history.
LV: Year 3 · Application
O: Compare open clusters, globular clusters and associations
O: Use the main-sequence turn-off to determine a cluster's age
O: Describe the dynamical evolution of clusters
PRE: Main-sequence stars
H: Types
- **Open clusters**: tens to thousands of young stars in the disc; loosely bound; disperse over ~100 million years (Pleiades, Hyades).
- **Globular clusters**: 10^{5}–10^{6} old stars, dense spheres in the halo; ages ~10–13 billion years; ~150 in the Milky Way.
- **Associations**: young, unbound groups of massive stars (OB associations).
- **Super star clusters** in starburst galaxies.
H: Using clusters
- HR diagrams of clusters show turn-off points: the mass leaving the main sequence gives the cluster's age.
- Distance from main-sequence fitting.
- Globular cluster ages give a lower limit on the universe's age.
H: Dynamics
P: Clusters evolve dynamically: mass segregation sinks heavy stars to the centre; evaporation loses stars; core collapse in globulars produces dense cores where stellar collisions and binaries form exotic objects (blue stragglers, millisecond pulsars, possibly intermediate-mass black holes). Multiple stellar populations within globulars challenge simple formation models.
X: A cluster's main-sequence turn-off is at 2 M_{⊙}. Age?
> Lifetime ≈ 10^{10} × 2^{−2.5} ≈ 1.8 × 10^{9} years
D: phys-u30-main-sequence-lifetime
!: Cluster stars aren't all the same mass; they're the same age, which is what makes clusters useful.
T: Open clusters | Loosely bound groups of young stars in the disc.
T: Globular clusters | Dense spheres of 10^{5}–10^{6} old stars in the halo.
T: Turn-off | The point where stars leave the main sequence, giving a cluster's age.
SUM: Star clusters are groups of stars born together, sharing age and composition.
SUM: The main-sequence turn-off gives a cluster's age, and globular ages set a lower limit on the universe's age.
SUM: Cluster stars aren't all the same mass; they're the same age.
EV: established | Star clusters are groups of stars born together, sharing age and composition.
SRC: OpenStax, Astronomy 2e, section 22.2 "Star Clusters" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/22-2-star-clusters
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: How is a cluster's age found? | From the main-sequence turn-off point on its HR diagram.
Q: How do open and globular clusters differ? | Open: young, loose, in the disc. Globular: old, dense, in the halo.
M1#physics-u30-23-q1: The Pleiades is a: | Young open cluster | Globular cluster | Galaxy | Nebula only | Seven Sisters.
M2#physics-u30-23-q2: Globular clusters are about: | 10–13 billion years old | About 1 million years old | About 100 million years old | About 1 billion years old | Oldest stars.

## Galaxies and galaxy formation
S: Galaxies are vast systems of stars, gas, dust and dark matter bound by gravity. They formed as gas cooled within dark matter haloes that grew from tiny density fluctuations, merging and evolving over 13 billion years.
LV: Year 3 · Foundation
O: Describe the types of galaxy in the Hubble sequence
O: Outline galaxy formation in ΛCDM
O: Calculate how fast the Sun travels, orbiting the galaxy every ~230 million years
PRE: Star clusters
H: Types (Hubble sequence)
- **Spirals** (Milky Way, Andromeda): discs, arms, bulges; active star formation; barred and unbarred.
- **Ellipticals**: smooth, old stars, little gas; often in clusters.
- **Lenticulars**: discs without arms.
- **Irregulars and dwarfs**: most numerous.
H: Formation (ΛCDM)
- Dark matter haloes grow hierarchically by mergers.
- Gas cools and settles into discs, forming stars.
- Feedback from supernovae and active nuclei regulates star formation.
- Mergers transform spirals into ellipticals.
- Cosmic star formation peaked ~10 billion years ago ("cosmic noon").
H: JWST era
P: JWST finds surprisingly bright, massive galaxies within 300–400 million years of the Big Bang (e.g. JADES-GS-z14-0 at z ≈ 14), and early black holes. Models are being revised to explain such rapid early growth.
H: The Milky Way
- Barred spiral; ~100 000 light-years across; ~100–400 billion stars; mass ~1.5 × 10^{12} M_{⊙} including dark matter.
- Sun 26 000 light-years from the centre, orbiting every ~230 million years.
- Will merge with Andromeda in ~4–5 billion years.
X: How fast does the Sun orbit the galaxy (r = 8.2 kpc, period 230 Myr)?
> v = 2π × 2.5 × 10^{20}/(7.3 × 10^{15}) ≈ 2.2 × 10^{5} m s^{-1} (220 km s^{-1})
!: The Hubble sequence isn't an evolutionary sequence; ellipticals don't turn into spirals.
T: Hubble sequence | The classification of spirals, ellipticals, lenticulars and irregulars; not an evolutionary sequence.
T: Feedback | Energy from supernovae and active nuclei that regulates star formation.
T: Cosmic noon | The peak of cosmic star formation ~10 billion years ago.
SUM: Galaxies formed as gas cooled within dark matter haloes that grew from tiny density fluctuations.
SUM: Mergers transform spirals into ellipticals, and feedback regulates star formation.
SUM: JWST finds surprisingly bright, massive galaxies within 300–400 million years of the Big Bang.
EV: established | Galaxies formed as gas cooled within dark matter haloes that grew from tiny density fluctuations.
SRC: OpenStax, Astronomy 2e, section 28.5 "The Formation and Evolution of Galaxies and Structure in the Universe" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/28-5-the-formation-and-evolution-of-galaxies-and-structure-in-the-universe
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: How do galaxies form in the standard model? | Gas cools within hierarchically growing dark matter haloes.
Q: What is "cosmic noon"? | The epoch ~10 billion years ago when cosmic star formation peaked.
M1#physics-u30-24-q1: The Milky Way is a: | Barred spiral | Elliptical | Irregular | Lenticular | SBbc.
M2#physics-u30-24-q2: Andromeda will collide with the Milky Way in about: | 4–5 billion years | 1 million years | 100 billion years | Never | Approaching at 110 km s^{-1}.

## Galaxy dynamics
S: Galaxy dynamics studies how stars and gas move under gravity within galaxies. Stellar motions reveal galaxies' masses, the shapes of their dark matter haloes, and the origin of spiral arms and bars.
LV: Year 3 · Application
O: Calculate the mass within the Sun's orbit from its rotation speed
O: Explain density wave theory of spiral arms
O: Use the Tully–Fisher and Faber–Jackson relations to give distances
PRE: Galaxies and galaxy formation
H: Key concepts
- Collisionless dynamics: stars rarely collide (relaxation time ≫ age of universe for galaxies).
- Rotation curves for discs; velocity dispersions for ellipticals.
- Virial theorem: M ≈ σ^{2}R/G.
- Epicyclic motion and resonances (corotation, Lindblad resonances).
H: Spiral arms
- Density wave theory (Lin and Shu): arms are patterns rotating slower than stars; gas compressed passing through them forms stars.
- Transient arms from swing amplification; arms induced by tidal interactions (M51).
H: Bars
- Most disc galaxies have bars; drive gas inward, feeding central star formation and black holes.
H: Scaling relations
P: Tully–Fisher (spirals: L ∝ v_{rot}^{4}) and Faber–Jackson (ellipticals: L ∝ σ^{4}) relations link luminosity to velocity, giving distances. The fundamental plane relates size, surface brightness and dispersion for ellipticals. Gaia maps 6D phase space for over a billion stars, revealing the Milky Way's past mergers (Gaia–Enceladus).
X: Mass within the Sun's orbit from v = 220 km s^{-1}, r = 8.2 kpc (2.5 × 10^{20} m)?
> M = v^{2}r/G = (2.2 × 10^{5})^{2} × 2.5 × 10^{20}/(6.67 × 10^{-11}) ≈ 1.8 × 10^{41} kg ≈ 9 × 10^{10} M_{⊙}
!: Spiral arms aren't fixed structures of the same stars; stars move through them.
T: Density wave theory | Spiral arms are patterns rotating slower than stars that compress gas into stars.
T: Tully–Fisher | For spirals, L ∝ v_{rot}^{4}.
T: Collisionless dynamics | Stars in galaxies rarely collide.
SUM: Stellar motions reveal galaxies' masses, dark matter haloes and the origin of spiral arms and bars.
SUM: Bars drive gas inward, feeding central star formation and black holes.
SUM: Spiral arms aren't fixed structures of the same stars; stars move through them.
EV: established | Stellar motions reveal galaxies' masses, dark matter haloes and the origin of spiral arms and bars.
SRC: OpenStax, Astronomy 2e, section 25.3 "The Mass of the Galaxy" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/25-3-the-mass-of-the-galaxy
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What is density wave theory? | Spiral arms are density patterns rotating slower than stars, compressing gas as it passes through.
Q: What is the Tully–Fisher relation? | Luminosity of spiral galaxies scales as rotation speed to about the fourth power.
M1#physics-u30-25-q1: Stars in galaxies are: | Essentially collisionless | Constantly colliding | Fixed in place | Moving randomly at light speed | Huge separations.
M2#physics-u30-25-q2: Gaia revealed the ancient merger: | Gaia–Enceladus | Andromeda | LMC collision | Sagittarius A* | Halo debris.

## Dark matter in galaxies
S: Galaxies rotate too fast for the visible matter alone to hold them together. Their flat rotation curves, along with lensing and cluster dynamics, show they're embedded in massive haloes of dark matter, about five times the mass of ordinary matter.
LV: Year 3 · Evaluation
O: Describe the evidence for dark matter from rotation curves, clusters and lensing
O: Show that a flat rotation curve implies enclosed mass growing linearly with radius
O: Evaluate MOND as an alternative to particle dark matter
PRE: Galaxy dynamics
H: Evidence
- **Rotation curves** (Vera Rubin, Kent Ford, 1970s; radio 21 cm): stay flat far beyond the visible disc instead of falling as Kepler predicts.
- **Galaxy clusters** (Zwicky, 1933): galaxy speeds imply far more mass than seen.
- **Gravitational lensing**: total mass maps, including the Bullet Cluster's offset.
- **CMB acoustic peaks** and structure formation require non-baryonic matter.
H: Haloes
- Dark matter haloes extend ~10 times the visible disc.
- Simulations predict NFW profiles (cuspy centres); dwarf galaxies often show cores: the "core–cusp problem".
- Satellite counts and "too big to fail" problems also test models.
H: Alternatives
P: Modified Newtonian Dynamics (MOND) changes gravity at very low accelerations and fits many galaxy rotation curves well, but struggles with clusters, the Bullet Cluster and the CMB. Most physicists favour particle dark matter; its identity remains unknown.
X: Flat rotation curve v = 200 km s^{-1}: how does enclosed mass grow with radius?
> M(r) = v^{2}r/G ∝ r: mass keeps increasing linearly with radius
> Implies density ρ ∝ 1/r^{2} in the halo
D: phys-u30-rotation-curve
!: Dark matter isn't simply undiscovered dim stars or gas; Big Bang nucleosynthesis and the CMB limit ordinary matter to ~5% of the universe.
T: Rotation curves | Orbital speed against radius; they stay flat far beyond the visible disc.
T: Core–cusp problem | Simulations predict cuspy centres but dwarf galaxies often show cores.
T: MOND | Modified Newtonian Dynamics, changing gravity at very low accelerations.
SUM: Flat rotation curves, lensing and cluster dynamics show galaxies are embedded in massive dark matter haloes.
SUM: MOND fits many rotation curves but struggles with clusters, the Bullet Cluster and the CMB.
SUM: Dark matter isn't simply dim stars or gas; nucleosynthesis and the CMB limit ordinary matter to ~5%.
EV: established | Flat rotation curves, lensing and cluster dynamics show galaxies are embedded in massive dark matter haloes.
SRC: OpenStax, Astronomy 2e, section 28.4 "The Challenge of Dark Matter" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/28-4-the-challenge-of-dark-matter
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What do flat rotation curves imply? | Mass continues to increase with radius: an extended dark matter halo.
Q: Who measured galaxy rotation curves showing dark matter? | Vera Rubin and Kent Ford (1970s).
M1#physics-u30-26-q1: Dark matter outweighs ordinary matter by about: | 5 to 1 | 1 to 1 | 100 to 1 | 1 to 5 | Ω_{dm}/Ω_{b}.
M2#physics-u30-26-q2: MOND has difficulty explaining: | Galaxy clusters and the CMB | Spiral rotation curves | Tully–Fisher | Dwarf galaxies | Beyond galaxies.

## Active galactic nuclei
S: Active galactic nuclei (AGN) are galaxy centres outshining their entire galaxies, powered by gas falling into supermassive black holes. They include quasars, Seyfert galaxies, radio galaxies and blazars.
LV: Year 3 · Application
O: Describe the components of an active galactic nucleus
O: Explain the unified model of AGN
O: Calculate a black hole mass from reverberation mapping
PRE: Accretion discs
PRE: Black holes
H: Components
- Supermassive black hole and accretion disc (UV/optical/X-ray).
- Broad-line region (fast gas clouds near the black hole) and narrow-line region (slower, farther).
- Dusty torus (infrared).
- Relativistic jets (radio, gamma rays) in some.
H: Unified model
P: Many AGN types are the same object seen from different angles: looking down the jet gives a blazar; through the torus, a type 2 (narrow-line) AGN; at intermediate angles, a type 1 with broad lines. Accretion rate and black hole spin add further differences.
H: Feedback
- AGN winds and jets heat and expel gas, quenching star formation in massive galaxies.
- Radio bubbles in galaxy clusters stop hot gas cooling.
- Explains why massive galaxies stop forming stars and why black hole and bulge masses correlate.
H: Reverberation mapping
- Broad-line region responds to continuum changes after light-travel delays: gives size, and with line widths, black hole mass.
X: A broad line responds 20 days after the continuum, with v = 4000 km s^{-1}. Black hole mass (virial, f ≈ 1)?
> R = c × 20 days = 5.2 × 10^{14} m
> M ≈ v^{2}R/G = (4 × 10^{6})^{2} × 5.2 × 10^{14}/6.67 × 10^{-11} ≈ 1.2 × 10^{38} kg ≈ 6 × 10^{7} M_{⊙}
!: AGN are powered by accretion, not by the black hole itself; inactive galaxies have equally massive but quiet black holes.
T: Unified model | Many AGN types are the same object seen from different angles.
T: Reverberation mapping | Using the delayed response of the broad-line region to measure its size and black hole mass.
T: Blazar | An AGN seen looking down the jet.
SUM: AGN outshine their galaxies, powered by gas falling into supermassive black holes.
SUM: AGN winds and jets heat and expel gas, quenching star formation in massive galaxies.
SUM: AGN are powered by accretion, not by the black hole itself.
EV: established | AGN outshine their galaxies, powered by gas falling into supermassive black holes.
SRC: OpenStax, Astronomy 2e, section 28.2 "Galaxy Mergers and Active Galactic Nuclei" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/28-2-galaxy-mergers-and-active-galactic-nuclei
SRC: OpenStax, Astronomy 2e, section 27.2 "Supermassive Black Holes: What Quasars Really Are" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/27-2-supermassive-black-holes-what-quasars-really-are
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What powers an AGN? | Accretion onto a supermassive black hole.
Q: What is the AGN unified model? | Different AGN types are explained by viewing angle and accretion properties of the same structure.
M1#physics-u30-27-q1: A blazar is an AGN viewed: | Down its jet | Edge-on through the torus | From behind | With no black hole | Beamed emission.
M2#physics-u30-27-q2: AGN feedback can: | Quench star formation | Create dark matter | Stop the black hole forever | Form planets | Heating gas.

## Quasars
S: Quasars are the most luminous active galactic nuclei, shining with up to thousands of times the light of a whole galaxy from a region smaller than the Solar System. Seen across the universe, they reveal early black holes and the gas between galaxies.
LV: Year 3 · Application
O: Describe the properties of quasars
O: Estimate how big a region varying in 1 day can be
O: Explain how quasars probe the intergalactic medium and reionisation
PRE: Active galactic nuclei
H: Discovery
- 3C 273 (Maarten Schmidt, 1963): redshift z = 0.158; enormous luminosity implied.
- "Quasi-stellar radio sources": point-like optically.
H: Properties
- Luminosities 10^{39}–10^{41} W.
- Black holes of 10^{8}–10^{10} M_{⊙} accreting near the Eddington limit.
- Variability on days: small emitting regions (light-days across).
- Most common at z ~ 2–3; most distant beyond z = 7 (only ~700 million years after the Big Bang).
H: Quasars as probes
P: Quasar light passes through intervening gas, producing absorption: the Lyman-alpha forest maps the intergalactic medium's structure; Gunn–Peterson troughs show the universe's reionisation ending around z ≈ 6. Lensed quasars measure the Hubble constant from time delays. Quasars serve as the fixed reference frame for astrometry (ICRF).
X: How big can a region varying in 1 day be?
> R ≲ c × 1 day = 2.6 × 10^{13} m ≈ 170 AU
!: Quasar redshifts are cosmological; early proposals that they were nearby objects with odd redshifts were ruled out.
T: Quasars | The most luminous AGN, outshining whole galaxies from a region smaller than the Solar System.
T: Lyman-alpha forest | Absorption in quasar light mapping the intergalactic medium's structure.
T: Gunn–Peterson troughs | Absorption showing reionisation ending around z ≈ 6.
SUM: Quasars shine with up to thousands of times a galaxy's light from a tiny region.
SUM: Variability on days shows the emitting regions are only light-days across.
SUM: Quasar redshifts are cosmological.
EV: established | Quasars shine with up to thousands of times a galaxy's light from a tiny region.
SRC: OpenStax, Astronomy 2e, section 27.1 "Quasars" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/27-1-quasars
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What did Schmidt discover about 3C 273? | Its spectrum was highly redshifted, implying great distance and enormous luminosity.
Q: What is the Lyman-alpha forest? | Many absorption lines in quasar spectra from intergalactic hydrogen clouds at different redshifts.
M1#physics-u30-28-q1: Rapid quasar variability implies: | A very compact emitting region | A very large emitting region | That quasars are nearby objects | Errors in the brightness data | Light-travel time.
M2#physics-u30-28-q2: Quasars were most common around redshift: | 2–3 | 0 | 20 | 0.1 | Quasar era.

## Gravitational lensing
S: Mass bends light, so galaxies and clusters act as lenses that magnify, distort and multiply images of objects behind them. Lensing maps dark matter, finds exoplanets and lets astronomers see the faintest, most distant galaxies.
LV: Year 3 · Application
O: Distinguish strong, weak and microlensing
O: Calculate the Einstein radius of a galaxy cluster
O: Describe applications of lensing to dark matter maps and distant galaxies
PRE: Light bending and gravitational lensing
H: Regimes
- **Strong lensing**: arcs, rings, multiple images (Einstein Cross).
- **Weak lensing**: subtle shape distortions; cosmic shear surveys (DES, KiDS, Euclid) map dark matter and constrain dark energy.
- **Microlensing**: temporary brightening by stars and planets; also constrains compact dark matter.
E: θ_{E} = √(4GMD_{ls}/(c^{2}D_{l}D_{s}))
H: Applications
- Cluster mass maps (Bullet Cluster).
- Magnifying the most distant galaxies (Earendel: a single star at z ≈ 6.2 magnified thousands of times).
- Time-delay cosmography for H_{0}.
- Microlensing exoplanet surveys; free-floating planets.
- Testing GR on cosmic scales.
H: Euclid and Rubin
P: The Euclid space telescope (launched 2023) and the Vera C. Rubin Observatory will measure shapes of billions of galaxies, mapping dark matter across cosmic time with weak lensing.
X: Einstein radius of a 10^{14} M_{⊙} cluster with D_{l} = 1 Gpc, D_{s} = 2 Gpc, D_{ls} ≈ 1 Gpc?
> θ_{E} = √(4 × 6.67 × 10^{-11} × 2 × 10^{44} × 3.1 × 10^{25}/(9 × 10^{16} × 3.1 × 10^{25} × 6.2 × 10^{25}))
> ≈ 1.2 × 10^{-4} rad ≈ 25″
!: Lensing magnifies by focusing light, not by making sources intrinsically brighter; surface brightness is conserved.
T: Einstein radius | θ_{E} = √(4GMD_{ls}/(c^{2}D_{l}D_{s})).
T: Cosmic shear | Weak-lensing shape distortions used to map dark matter.
T: Time-delay cosmography | Measuring H_{0} from delays between lensed images.
SUM: Galaxies and clusters act as lenses that magnify, distort and multiply images of objects behind them.
SUM: Euclid and Rubin will measure billions of galaxy shapes to map dark matter with weak lensing.
SUM: Lensing magnifies by focusing light; surface brightness is conserved.
EV: established | Galaxies and clusters act as lenses that magnify, distort and multiply images of objects behind them.
SRC: OpenStax, Astronomy 2e, section 28.4 "The Challenge of Dark Matter" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/28-4-the-challenge-of-dark-matter
SRC: OpenStax, Astronomy 2e, section 24.3 "Tests of General Relativity" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/24-3-tests-of-general-relativity
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What is weak lensing used for? | Mapping dark matter statistically from small distortions of many background galaxies.
Q: What is Earendel? | A very distant individual star at z ≈ 6.2, magnified by lensing.
M1#physics-u30-29-q1: The Einstein Cross is an example of: | Strong lensing | Weak lensing | Microlensing | A supernova | Four quasar images.
M2#physics-u30-29-q2: Euclid's main goal is to study: | Dark matter and dark energy via lensing and clustering | The atmospheres of exoplanets around nearby stars | The Sun's corona and the origin of the solar wind | The composition of comets in the outer Solar System | Cosmology.

## High-energy astrophysics
S: High-energy astrophysics studies X-rays, gamma rays, cosmic rays and neutrinos from the most violent places in the universe: black holes, neutron stars, supernovae and gamma-ray bursts.
LV: Year 3 · Foundation
O: Identify X-ray and gamma-ray telescopes
O: Describe high-energy sources such as gamma-ray bursts and magnetars
O: Explain why X-ray telescopes use grazing-incidence mirrors
PRE: Accretion discs
H: Telescopes
- X-ray (grazing-incidence mirrors): Chandra, XMM-Newton, eROSITA, XRISM.
- Gamma-ray: Fermi (space), and ground-based Cherenkov telescopes (H.E.S.S., MAGIC, VERITAS, CTAO) detecting air showers.
- Water Cherenkov arrays (HAWC, LHAASO): PeV photons.
H: Sources
- X-ray binaries, AGN, galaxy clusters, supernova remnants, stellar coronae.
- Gamma-ray bursts (GRBs): long (collapsars, massive star deaths) and short (neutron-star mergers); the brightest flashes in the universe (GRB 221009A, "BOAT").
- Pulsars and pulsar wind nebulae; magnetar flares.
- Fast radio bursts (millisecond radio flashes, some from magnetars).
H: Radiation processes
P: Non-thermal emission dominates: synchrotron from relativistic electrons in magnetic fields, inverse Compton scattering boosting photons, pion decay from cosmic-ray protons colliding with gas, bremsstrahlung, and thermal X-rays from million-degree gas. Spectra reveal particle acceleration in shocks and jets.
X: Why must X-ray telescopes use grazing-incidence mirrors?
> X-rays penetrate or are absorbed by normal mirrors
> They reflect only at very shallow angles (< ~1°): nested cylindrical mirrors
!: High-energy photons can't be focused like visible light; their detection uses very different technologies.
T: Gamma-ray bursts | The brightest flashes in the universe, long from collapsars and short from neutron-star mergers.
T: Inverse Compton | Scattering that boosts photons to high energies.
T: Grazing-incidence | Mirrors reflecting X-rays only at very shallow angles.
SUM: High-energy astrophysics studies X-rays, gamma rays, cosmic rays and neutrinos from the most violent places in the universe.
SUM: Non-thermal emission dominates: synchrotron, inverse Compton, pion decay and bremsstrahlung.
SUM: High-energy photons can't be focused like visible light.
EV: established | High-energy astrophysics studies X-rays, gamma rays, cosmic rays and neutrinos from the most violent places in the universe.
SRC: OpenStax, Astronomy 2e, section 23.6 "The Mystery of the Gamma-Ray Bursts" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/23-6-the-mystery-of-the-gamma-ray-bursts
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What are gamma-ray bursts? | Brief, extremely energetic flashes from collapsing massive stars or merging neutron stars.
Q: How do ground-based gamma-ray telescopes detect photons? | By imaging Cherenkov light from particle showers they create in the atmosphere.
M1#physics-u30-30-q1: Long gamma-ray bursts come from: | Collapsing massive stars | Neutron-star mergers | Comets | Planets | Collapsars.
M2#physics-u30-30-q2: Synchrotron radiation comes from: | Relativistic electrons in magnetic fields | Hot, dense gas in thermal equilibrium | Radioactive decay of atomic nuclei | Molecules changing rotational state | Non-thermal.

## Cosmic rays
S: Cosmic rays are high-energy charged particles, mostly protons and nuclei, arriving from space. They span energies from MeV to beyond 10^{20} eV, far exceeding any human accelerator, and their origins are still partly mysterious.
LV: Year 3 · Foundation
O: Describe the composition and energy spectrum of cosmic rays
O: Explain how supernova remnant shocks accelerate galactic cosmic rays
O: Explain why galactic cosmic-ray directions are scrambled
PRE: High-energy astrophysics
H: Properties
- ~90% protons, ~9% helium, ~1% heavier nuclei, plus electrons and some antimatter.
- Energy spectrum ∝ E^{−2.7}, with a "knee" at ~3 × 10^{15} eV and "ankle" at ~5 × 10^{18} eV.
- Highest energies ~3 × 10^{20} eV (the "Oh-My-God" particle, 1991; Amaterasu, 2021).
- Discovered by Victor Hess (1912) in balloon flights (Nobel 1936).
H: Origins
- Galactic cosmic rays: accelerated in supernova remnant shocks (diffusive shock acceleration); confirmed by gamma-ray signatures of pion decay.
- Ultra-high-energy: extragalactic; possible AGN, starburst galaxies, gamma-ray bursts; Pierre Auger Observatory found a dipole anisotropy.
- GZK cut-off: interactions with CMB photons limit their travel distance above ~5 × 10^{19} eV.
H: Effects
P: Cosmic rays create air showers detected by ground arrays; produce carbon-14 in the atmosphere; contribute ~0.4 mSv per year of human dose (more for aircrew and astronauts); cause errors in electronics (single-event upsets); and discovered the positron, muon and pion in early particle physics.
X: Why are galactic cosmic-ray directions scrambled?
> Charged particles spiral in galactic magnetic fields (~μG)
> A 10^{15} eV proton's gyroradius is ~1 pc, far smaller than galactic distances
!: Cosmic rays aren't rays; the name stuck from early 20th-century assumptions.
T: Cosmic rays | High-energy charged particles, mostly protons and nuclei, arriving from space.
T: GZK cut-off | Interactions with CMB photons limiting travel distance above ~5 × 10^{19} eV.
T: Air showers | Cascades created by cosmic rays and detected by ground arrays.
SUM: Cosmic rays span energies from MeV to beyond 10^{20} eV, far exceeding any human accelerator.
SUM: Galactic cosmic rays are accelerated in supernova remnant shocks.
SUM: Charged particles spiral in galactic magnetic fields, so their directions are scrambled.
EV: established | Cosmic rays span energies from MeV to beyond 10^{20} eV, far exceeding any human accelerator.
SRC: OpenStax, Astronomy 2e, section 20.4 "Cosmic Rays" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/20-4-cosmic-rays
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: Who discovered cosmic rays? | Victor Hess, using balloon flights (1912).
Q: What is the GZK cut-off? | The energy (~5 × 10^{19} eV) above which cosmic-ray protons lose energy interacting with CMB photons.
M1#physics-u30-31-q1: Most cosmic rays are: | Protons | Electrons | Photons | Neutrinos | ~90%.
M2#physics-u30-31-q2: Galactic cosmic rays are thought to be accelerated mainly in: | Supernova remnant shocks | The Sun | Planets | Black hole interiors | Diffusive shock acceleration.

## Neutrino astronomy
S: Neutrinos pass almost unhindered through matter, so they carry information straight from the cores of stars, supernovae and the most violent cosmic accelerators. Neutrino astronomy uses vast detectors to catch the rare interactions.
LV: Year 3 · Foundation
O: Identify astrophysical sources of neutrinos
O: Explain why neutrino detectors must be enormous
O: Describe IceCube's discoveries
PRE: Nuclear fusion in stars
PRE: Neutrino oscillations
H: Sources
- **Sun**: pp chain and CNO neutrinos (Homestake, Super-K, SNO, Borexino).
- **Supernovae**: SN 1987A gave ~25 neutrino events, confirming core-collapse theory.
- **Atmospheric neutrinos**: from cosmic rays; revealed oscillations.
- **High-energy astrophysical neutrinos**: IceCube (2013 onwards), TeV–PeV.
- **Geoneutrinos**: from radioactive decay in Earth.
H: Detectors
- Water/ice Cherenkov (Super-Kamiokande, IceCube's cubic kilometre of Antarctic ice, KM3NeT in the Mediterranean).
- Liquid scintillators (Borexino, JUNO).
- Heavy water (SNO), radiochemical (chlorine, gallium).
H: Discoveries
P: IceCube found a diffuse flux of cosmic neutrinos, identified the blazar TXS 0506+056 as a source (2017, with gamma-ray flaring), saw neutrinos from the Seyfert galaxy NGC 1068 (2022) and mapped neutrino emission from the Milky Way's plane (2023). KM3NeT detected a ~220 PeV neutrino (2025), the most energetic yet.
X: Why must neutrino detectors be enormous?
> Interaction cross-sections are tiny (~10^{-38} cm^{2} at GeV)
> Only one in ~10^{12} solar neutrinos passing through Earth interacts
!: Neutrinos travel straight from sources (no deflection, little absorption), so their directions point back to where they were made.
T: IceCube | A cubic kilometre of Antarctic ice used as a Cherenkov neutrino detector.
T: Geoneutrinos | Neutrinos from radioactive decay in Earth.
SUM: Neutrinos pass almost unhindered through matter, carrying information from stellar cores and cosmic accelerators.
SUM: Tiny interaction cross-sections mean neutrino detectors must be enormous.
SUM: Neutrino directions point back to where they were made.
EV: established | Neutrinos pass almost unhindered through matter, carrying information from stellar cores and cosmic accelerators.
SRC: OpenStax, Astronomy 2e, section 16.4 "The Solar Interior: Observations" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/16-4-the-solar-interior-observations
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: Why are neutrinos valuable astronomical messengers? | They travel unimpeded and undeflected from dense, distant sources.
Q: What did SN 1987A's neutrinos confirm? | That core-collapse supernovae release most energy as neutrinos.
M1#physics-u30-32-q1: IceCube is located in: | Antarctic ice | The Pacific | A mountain | Space | South Pole.
M2#physics-u30-32-q2: The first identified high-energy neutrino source was: | A blazar | The Sun | A pulsar | Jupiter | TXS 0506+056.

## Gravitational-wave astronomy
S: Gravitational-wave astronomy observes ripples in spacetime from merging black holes and neutron stars, opening a window on the universe independent of light. It measures masses, spins and distances directly from gravity.
LV: Year 3 · Evaluation
O: Describe the detections of the LIGO–Virgo–KAGRA runs
O: Calculate how surveyed volume grows with improved sensitivity
O: Discuss what gravitational-wave astronomy teaches about black hole populations, masses and spins
PRE: Gravitational waves
PRE: Neutron star mergers
H: Detections so far
- ~90 confirmed events in the first three LIGO–Virgo–KAGRA runs; hundreds more in O4 (2023–25).
- Mostly binary black holes; several neutron-star mergers; neutron star–black hole mergers.
- Black holes in the "pair-instability mass gap" (GW190521).
- A mystery object of ~2.6 M_{⊙} (GW190814): heaviest neutron star or lightest black hole?
H: What it teaches
- Black hole populations: masses, spins, formation channels (isolated binaries vs dynamical capture in clusters).
- Tests of GR in strong fields; graviton mass limits.
- Neutron-star equation of state.
- Hubble constant from standard sirens.
- Nanohertz background from pulsar timing arrays (2023).
H: Future
P: Upgrades (A+), third-generation detectors (Einstein Telescope, Cosmic Explorer) will see mergers throughout the observable universe. LISA (2030s) will detect massive black hole mergers and thousands of galactic white dwarf binaries; atom interferometers may cover intermediate frequencies.
X: Distance range scaling: if detector sensitivity improves 10 times in strain, how much does the volume surveyed grow?
> Range ∝ sensitivity: 10 times further
> Volume ∝ range^{3}: 1000 times more events
!: Gravitational-wave detectors are nearly omnidirectional; locating sources needs several detectors and triangulation.
T: Pair-instability mass gap | A mass range where black holes such as GW190521 weren't expected.
T: Standard sirens | Mergers used to measure the Hubble constant.
T: LISA | A 2030s space detector for massive black hole mergers and white dwarf binaries.
SUM: Gravitational-wave astronomy observes merging black holes and neutron stars independently of light.
SUM: It measures masses, spins and distances directly from gravity and tests GR in strong fields.
SUM: Detectors are nearly omnidirectional, so locating sources needs several detectors.
EV: established | Gravitational-wave astronomy observes merging black holes and neutron stars independently of light.
SRC: OpenStax, Astronomy 2e, section 24.7 "Gravitational Wave Astronomy" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/24-7-gravitational-wave-astronomy
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What are gravitational-wave "standard sirens"? | Mergers whose gravitational-wave signals give distances directly, for measuring cosmic expansion.
Q: What did GW190521 reveal? | A black hole merger with components in the pair-instability mass gap.
M1#physics-u30-33-q1: Third-generation detectors planned include: | Einstein Telescope and Cosmic Explorer | The Hubble Space Telescope's successor | The James Webb Space Telescope | The ALMA array in Chile | Next-gen interferometers.
M2#physics-u30-33-q2: Improving strain sensitivity 2 times increases detection volume by: | 8 | 2 | 4 | 16 | Cube.

## Multi-messenger astronomy
S: Multi-messenger astronomy combines light, gravitational waves, neutrinos and cosmic rays from the same event. Each messenger reveals different physics, and together they give a far more complete picture than any alone.
LV: Year 3 · Evaluation
O: Compare what light, gravitational waves, neutrinos and cosmic rays each reveal
O: Describe landmark multi-messenger events
O: Explain why SNEWS alerts are useful
PRE: Gravitational-wave astronomy
PRE: Neutrino astronomy
H: The messengers
- **Electromagnetic radiation**: radio to gamma rays: composition, temperature, motion.
- **Gravitational waves**: masses, spins, distances, dynamics of compact objects.
- **Neutrinos**: dense interiors, hadronic acceleration, nuclear processes.
- **Cosmic rays**: particle acceleration (deflected, so poor directions).
H: Landmark events
- **SN 1987A** (1987): neutrinos + light.
- **GW170817** (2017): gravitational waves + gamma rays + kilonova across the spectrum.
- **TXS 0506+056** (2017): high-energy neutrino + gamma-ray flare from a blazar.
H: Making it work
P: Rapid alerts (GCN, SNEWS for supernova neutrinos) let telescopes worldwide respond within minutes. Wide-field surveys (Rubin, ZTF) catch transients; sky localisation from gravitational waves improves with more detectors. Coordinated campaigns require international collaboration and fast data sharing.
H: What's next
- A galactic supernova would give neutrinos, gravitational waves and light simultaneously.
- Joint detections of neutron star–black hole mergers.
- Neutrino and gamma-ray associations in starburst galaxies and tidal disruption events.
X: Why did SNEWS form?
> Supernova neutrinos arrive hours before light breaks out
> An alert lets telescopes point at the explosion's first moments
!: Different messengers from one event can arrive at different times because they're emitted at different stages or travel through different paths.
T: Messengers | Light, gravitational waves, neutrinos and cosmic rays carrying information from the same event.
T: SNEWS | An alert system for supernova neutrinos, which arrive hours before light breaks out.
SUM: Multi-messenger astronomy combines light, gravitational waves, neutrinos and cosmic rays from the same event.
SUM: SN 1987A, GW170817 and TXS 0506+056 are landmark events.
SUM: Different messengers from one event can arrive at different times.
EV: established | Multi-messenger astronomy combines light, gravitational waves, neutrinos and cosmic rays from the same event.
SRC: OpenStax, Astronomy 2e, section 24.7 "Gravitational Wave Astronomy" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/24-7-gravitational-wave-astronomy
SRC: OpenStax, Astronomy 2e, section 23.6 "The Mystery of the Gamma-Ray Bursts" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/23-6-the-mystery-of-the-gamma-ray-bursts
SRC: Carroll B.W. and Ostlie D.A., An Introduction to Modern Astrophysics, 2nd edition, Pearson | secondary | 2007
Q: What is multi-messenger astronomy? | Combining observations of light, gravitational waves, neutrinos and cosmic rays from the same sources.
Q: Why did neutrinos from SN 1987A arrive before the light? | They escaped immediately, while light took hours to break out of the star.
M1#physics-u30-34-q1: GW170817 was observed in: | Gravitational waves and across the electromagnetic spectrum | Neutrinos only, at the IceCube and Super-K detectors | Radio waves only, by large single-dish telescopes | Cosmic rays only, at high-altitude air-shower arrays | Multi-messenger.
M2#physics-u30-34-q2: SNEWS provides early alerts using: | Supernova neutrinos | Gravitational waves only | Optical telescopes | Radio | Neutrino burst.
`;
