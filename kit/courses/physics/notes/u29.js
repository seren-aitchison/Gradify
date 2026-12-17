// Unit 29: Plasma Physics. Format: kit/course/notes.js
export default `
## Plasma as a state of matter
S: A plasma is an ionised gas of free electrons and ions that behaves collectively through long-range electric and magnetic forces. It's the most common state of visible matter in the universe: stars, nebulae, lightning, auroras and fusion reactors.
LV: Year 3 · Foundation
O: Define a plasma as an ionised gas that behaves collectively
O: State the criteria that make an ionised gas a plasma
O: Compare the density and temperature of plasmas from the interstellar medium to the solar core
PRE: Electric fields
H: What makes a plasma
- Enough ionisation that collective electromagnetic effects dominate.
- **Quasineutral**: nearly equal positive and negative charge on scales larger than the Debye length.
- Many particles within a Debye sphere (N_{D} ≫ 1).
- Collective oscillations faster than collisions (ω_{p}τ > 1).
H: The range of plasmas
- Interstellar medium: n ~ 10^{6} m^{-3}, T ~ 10^{4} K.
- Solar wind: 10^{7} m^{-3}, 10^{5} K.
- Ionosphere: 10^{11}–10^{12} m^{-3}.
- Fluorescent tube: 10^{16} m^{-3}, electrons ~10^{4} K.
- Tokamak core: 10^{20} m^{-3}, 10^{8} K.
- Solar core: 10^{32} m^{-3}, 1.5 × 10^{7} K.
H: Why it's different
P: Unlike neutral gases, where molecules interact only in collisions, every plasma particle feels the fields of many others at once. Plasmas conduct electricity, respond strongly to magnetic fields, support many wave types, and are prone to instabilities. Langmuir named "plasma" in 1928.
X: Is a candle flame a plasma?
> Weakly ionised (fraction ~10^{-8}); collective effects are weak
> Usually considered a hot gas with a few ions, not a true plasma
!: Ionisation alone doesn't make a plasma; collective behaviour does.
T: Plasma | An ionised gas of free electrons and ions that behaves collectively through long-range electric and magnetic forces.
T: Quasineutral | Having nearly equal positive and negative charge on scales larger than the Debye length.
SUM: A plasma is an ionised gas of free electrons and ions that behaves collectively through long-range electric and magnetic forces.
SUM: Plasma is the most common state of visible matter in the universe, from stars to fusion reactors.
SUM: Ionisation alone doesn't make a plasma; collective behaviour does.
EV: established | A plasma is an ionised gas of free electrons and ions that behaves collectively through long-range electric and magnetic forces.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What is quasineutrality? | Near-equality of positive and negative charge densities over scales larger than the Debye length.
Q: Why is plasma called the "fourth state of matter"? | It has distinct collective electromagnetic behaviour unlike solids, liquids or gases.
M1#physics-u29-01-q1: Most visible matter in the universe is: | Plasma | Solid | Liquid | Neutral gas | Stars.
M2#physics-u29-01-q2: A plasma requires many particles within: | A Debye sphere | A cubic metre | A single atom | A gyroradius | N_{D} ≫ 1.

## Ionisation and recombination
S: Plasmas form when atoms lose electrons through collisions, radiation or strong fields, and they're maintained by a balance between ionisation and recombination. The degree of ionisation depends on temperature and density.
LV: Year 3 · Application
O: Describe the mechanisms of ionisation and recombination
O: Use the Saha equation to explain ionisation balance in thermal equilibrium
O: Explain why the universe became transparent at ~3000 K
PRE: Plasma as a state of matter
H: Ionisation mechanisms
- **Electron impact**: fast electrons knock out bound ones (gas discharges).
- **Photoionisation**: UV and X-rays (ionosphere, nebulae, H II regions).
- **Thermal**: high temperatures (stars, arcs).
- **Field ionisation**: strong electric fields (lasers, sharp tips).
H: Recombination
- Radiative: electron captured with photon emission (emission lines in nebulae).
- Three-body: dominant at high density.
- Dielectronic: important in hot plasmas.
H: The Saha equation
E: n_{i}n_{e}/n_{0} = (2πm_{e}k_{B}T/h^{2})^{3/2}(2g_{i}/g_{0})e^{−E_{ion}/(k_{B}T)}
P: Saha's equation (1920) gives the ionisation balance in thermal equilibrium. Even at temperatures well below E_{ion}/k_{B}, significant ionisation occurs because of the huge phase-space factor. It explained stellar spectral classes as a temperature sequence (Payne-Gaposchkin, 1925) and predicts when the early universe became neutral (recombination at ~3000 K).
X: Why did the universe become transparent at ~3000 K although hydrogen's ionisation energy is 13.6 eV (~158 000 K)?
> There were ~10^{9} photons per baryon
> Only when k_{B}T fell to ~0.26 eV were there few enough ionising photons in the Wien tail
!: Ionisation fraction depends on density too: lower density favours ionisation at a given temperature.
T: Saha equation | The equation giving the ionisation balance in thermal equilibrium, depending on temperature and density.
T: Photoionisation | Ionisation by UV and X-rays, as in the ionosphere and nebulae.
T: Three-body | Recombination dominant at high density.
SUM: Plasmas are maintained by a balance between ionisation and recombination that depends on temperature and density.
SUM: Even well below E_{ion}/k_{B}, significant ionisation occurs because of the huge phase-space factor.
SUM: Lower density favours ionisation at a given temperature.
EV: established | Plasmas are maintained by a balance between ionisation and recombination that depends on temperature and density.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What does the Saha equation describe? | The degree of ionisation of a gas in thermal equilibrium.
Q: How do photons ionise the ionosphere? | Solar UV and X-ray photoionisation.
M1#physics-u29-02-q1: Recombination in nebulae produces: | Emission lines | Absorption lines | Continuous radio only | Nothing | Radiative recombination.
M2#physics-u29-02-q2: Saha's equation explained: | Stellar spectral classes as a temperature sequence | How nuclear fusion powers the cores of stars | How superconductivity arises in metals | How gravity holds stars in hydrostatic balance | Payne-Gaposchkin.

## Debye shielding
S: In a plasma, free charges rearrange to screen out any electric potential, so the field of a charge falls off exponentially beyond a short distance. Debye shielding is why plasmas are quasineutral on large scales.
LV: Year 3 · Foundation
O: Explain how free charges in a plasma screen an electric potential
O: Outline the derivation of the screened potential from Poisson's equation
O: Describe the sheaths that form at walls and probes
PRE: Plasma as a state of matter
PRE: Poisson's equation
H: The screened potential
E: φ(r) = (q/(4πε_{0}r))e^{−r/λ_{D}}
- Electrons crowd around a positive charge, ions are pushed away (or vice versa).
- Beyond a few Debye lengths, the charge is effectively invisible.
H: Derivation outline
P: Poisson's equation with Boltzmann-distributed electrons, n_{e} = n_{0}e^{eφ/k_{B}T}, linearised for small φ, gives ∇^{2}φ = φ/λ_{D}^{2}. Thermal motion limits how tightly electrons can pack, setting λ_{D}.
H: Consequences
- External fields penetrate only a short distance into a plasma.
- **Sheaths** form at walls and probes: thin regions of strong field a few λ_{D} thick, controlling plasma–surface interactions in etching and fusion.
- Similar screening occurs in electrolytes (Debye–Hückel theory) and in metals (Thomas–Fermi screening).
X: A Langmuir probe inserted in a plasma: what forms around it?
> A sheath a few Debye lengths thick
> Its current–voltage curve reveals electron temperature and density
D: phys-u29-debye-shielding
!: Shielding is statistical; individual charges still move through the plasma and interact.
T: Debye shielding | Screening of a charge's potential by free charges so it falls off exponentially beyond a short distance.
T: Sheaths | Thin regions of strong field a few λ_{D} thick that form at walls and probes.
SUM: Free charges in a plasma rearrange to screen out any electric potential, so a charge's field falls off exponentially.
SUM: Debye shielding is why plasmas are quasineutral on large scales.
SUM: Shielding is statistical; individual charges still move through the plasma and interact.
EV: established | Free charges in a plasma rearrange to screen out any electric potential, so a charge's field falls off exponentially.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What is Debye shielding? | The screening of a charge's field by the surrounding plasma charges, making it decay exponentially.
Q: What is a plasma sheath? | A thin non-neutral boundary layer, a few Debye lengths thick, between a plasma and a surface.
M1#physics-u29-03-q1: Beyond several Debye lengths, a charge's field is: | Effectively screened | Much stronger | Unchanged | Oscillating in sign | e^{−r/λ_{D}}.
M2#physics-u29-03-q2: Debye–Hückel theory applies screening to: | Electrolytes | Superconductors | Photons | Neutron stars | Ionic solutions.

## Debye length
S: The Debye length is the distance over which charges in a plasma screen each other. It sets the smallest scale on which a plasma can be non-neutral and is a key criterion for whether an ionised gas behaves as a plasma.
LV: Year 3 · Application
O: Calculate the Debye length of a plasma
O: Define the plasma parameter N_{D}
O: Apply the three plasma criteria to decide whether an ionised gas is a plasma
PRE: Debye shielding
H: Formula
E: λ_{D} = √(ε_{0}k_{B}T_{e}/(n_{e}e^{2})) ≈ 7430√(T_{e}[eV]/n_{e}[m^{-3}]) m
- Larger for hotter, thinner plasmas.
- Plasma parameter N_{D} = (4/3)πn λ_{D}^{3}: number of particles in a Debye sphere.
H: Typical values
- Tokamak (10^{20} m^{-3}, 10 keV): ~0.07 mm.
- Ionosphere (10^{12} m^{-3}, 0.1 eV): ~2 mm.
- Solar wind (5 × 10^{6} m^{-3}, 10 eV): ~10 m.
- Interstellar medium: ~10 m.
- Laboratory glow discharge: ~0.1 mm.
H: Plasma criteria
P: An ionised gas is a plasma if (1) its size L ≫ λ_{D}, (2) N_{D} ≫ 1 (collective rather than individual behaviour), and (3) ω_{p}τ_{collision} > 1. These separate true plasmas from merely ionised gases.
X: Debye length in the ionosphere (n = 10^{12} m^{-3}, T_{e} = 0.1 eV)?
> λ_{D} = 7430√(0.1/10^{12}) = 7430 × 3.2 × 10^{-7} ≈ 2.3 mm
!: The Debye length uses the electron temperature (in most cases); hot electrons and cold ions are common in labs.
T: Debye length | λ_{D} = √(ε_{0}k_{B}T_{e}/(n_{e}e^{2})), the distance over which charges in a plasma screen each other.
T: Plasma parameter | N_{D} = (4/3)πn λ_{D}^{3}, the number of particles in a Debye sphere.
SUM: The Debye length sets the smallest scale on which a plasma can be non-neutral.
SUM: It's larger for hotter, thinner plasmas, from ~0.07 mm in a tokamak to ~10 m in the solar wind.
SUM: The Debye length usually uses the electron temperature.
EV: established | The Debye length sets the smallest scale on which a plasma can be non-neutral.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: How does the Debye length depend on temperature and density? | λ_{D} ∝ √(T/n).
Q: What is the plasma parameter? | The number of particles in a Debye sphere; must be large for collective behaviour.
M1#physics-u29-04-q1: Doubling density changes λ_{D} by: | ×1/√2 | ×2 | ×½ | No change | ∝ n^{−1/2}.
M2#physics-u29-04-q2: A plasma must be much larger than: | Its Debye length | Its atoms | 1 m | Its temperature | L ≫ λ_{D}.

## Plasma frequency
S: The plasma frequency is the natural oscillation frequency of electrons displaced in a plasma. It sets which electromagnetic waves can travel through a plasma: lower frequencies are reflected, higher ones pass.
LV: Year 3 · Application
O: Calculate the plasma frequency from the electron density
O: Explain why waves below the plasma frequency are reflected
O: Relate the ionosphere's radio reflection to the shininess of metals
PRE: Debye length
PRE: Electromagnetic wave propagation
H: Formula
E: ω_{p} = √(n_{e}e^{2}/(ε_{0}m_{e})); f_{p} ≈ 9√n_{e} Hz
- Ion plasma frequency is smaller by √(m_{i}/m_{e}).
H: Waves in a plasma
E: ω^{2} = ω_{p}^{2} + c^{2}k^{2} :: EM waves (unmagnetised)
E: n = √(1 − ω_{p}^{2}/ω^{2}) :: refractive index
- ω < ω_{p}: evanescent; waves reflect.
- ω > ω_{p}: propagate with phase velocity > c, group velocity < c.
H: Examples
- Ionosphere (f_{p} ~ 1–10 MHz): reflects AM and shortwave radio round the world; FM and satellite signals pass through.
- Metals (f_{p} ~ 10^{15} Hz, UV): reflect visible light (shiny); transparent to UV above f_{p} (alkali metals).
- Spacecraft re-entry blackout: plasma sheath blocks radio.
- Pulsar dispersion: lower frequencies arrive later; measures electron column density.
X: Plasma frequency of the ionosphere's F-layer (n = 10^{12} m^{-3})?
> f_{p} = 9 × 10^{6} Hz = 9 MHz
!: Metals' shininess and the ionosphere's radio reflection are the same physics at very different frequencies.
T: Plasma frequency | ω_{p} = √(n_{e}e^{2}/(ε_{0}m_{e})), the natural oscillation frequency of displaced electrons.
T: Evanescent | Not propagating: waves with ω < ω_{p} reflect.
T: Re-entry blackout | Loss of radio when a plasma sheath around a spacecraft blocks it.
SUM: The plasma frequency sets which electromagnetic waves can travel through a plasma: lower frequencies are reflected, higher ones pass.
SUM: The ionosphere reflects AM and shortwave radio while FM and satellite signals pass through.
SUM: Metals' shininess and the ionosphere's radio reflection are the same physics at very different frequencies.
EV: established | The plasma frequency sets which electromagnetic waves can travel through a plasma: lower frequencies are reflected, higher ones pass.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Jackson J.D., Classical Electrodynamics, 3rd edition, Wiley | secondary | 1999
Q: What is the plasma frequency? | The natural oscillation frequency of electrons in a plasma, ω_{p} = √(ne^{2}/ε_{0}m).
Q: Why does the ionosphere reflect shortwave radio but not FM? | Shortwave is below the plasma frequency; FM is above it.
M1#physics-u29-05-q1: Metals reflect visible light because: | Visible frequencies are below their plasma frequency | They're dense, so light can't fit between atoms | They're cold, so they can't absorb visible light | They emit their own light at visible frequencies | ω < ω_{p}.
M2#physics-u29-05-q2: Pulsar signals at lower radio frequencies arrive: | Later | Earlier | At the same time | Never | Dispersion.

## Charged-particle motion
S: Understanding how individual charged particles move in electric and magnetic fields is the starting point of plasma physics. In magnetic fields they gyrate; combined with other forces they drift in characteristic ways.
LV: Year 3 · Application
O: Calculate the cyclotron frequency and Larmor radius of a charged particle
O: Describe E × B, gradient and curvature drifts
O: Explain how magnetic mirrors reflect particles
PRE: Motion of charged particles in magnetic fields
H: Gyration
E: ω_{c} = qB/m; r_{L} = mv_{⊥}/(qB) :: cyclotron frequency and Larmor radius
- Electrons gyrate much faster and in smaller circles than ions.
- Motion along B is free: helical paths.
H: Drifts (guiding-centre motion)
E: v_{E} = E × B/B^{2} :: E × B drift: same for all charges
E: v_{∇B} = (mv_{⊥}^{2}/(2qB^{3}))B × ∇B :: gradient drift
- Curvature drift along curved field lines.
- Polarisation drift in time-varying E.
H: Adiabatic invariants
- Magnetic moment μ = mv_{⊥}^{2}/(2B) conserved when fields change slowly.
- **Magnetic mirrors**: particles reflect where B increases, if their pitch angle is large enough.
- Van Allen belts: particles bounce between Earth's polar mirror points and drift around the planet.
X: Larmor radius of a 1 keV proton in 1 T?
> v = √(2 × 1.6 × 10^{-16}/1.67 × 10^{-27}) = 4.4 × 10^{5} m s^{-1}
> r_{L} = 1.67 × 10^{-27} × 4.4 × 10^{5}/(1.6 × 10^{-19} × 1) = 4.6 mm
!: The E × B drift is perpendicular to both fields and independent of charge: electrons and ions drift together, so no current flows from it.
T: Larmor radius | r_{L} = mv_{⊥}/(qB), the radius of gyration in a magnetic field.
T: E × B drift | v_{E} = E × B/B^{2}, the same for all charges.
T: Magnetic mirrors | Regions of increasing B where particles reflect if their pitch angle is large enough.
SUM: In magnetic fields charged particles gyrate, with electrons gyrating faster and in smaller circles than ions.
SUM: Combined with other forces, particles drift; the E × B drift is independent of charge, so no current flows from it.
SUM: The magnetic moment is conserved when fields change slowly, so particles bounce between mirror points in the Van Allen belts.
EV: established | In magnetic fields charged particles gyrate, with electrons gyrating faster and in smaller circles than ions.
SRC: OpenStax, University Physics Volume 2, section 11.3 "Motion of a Charged Particle in a Magnetic Field" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
Q: What is the E × B drift? | A drift of all charged particles perpendicular to both E and B at speed E/B.
Q: How does a magnetic mirror trap particles? | Conservation of magnetic moment reflects particles moving into stronger field.
M1#physics-u29-06-q1: Electron gyrofrequency compared with ion gyrofrequency is: | Much higher | Much lower | Exactly equal | Zero | ∝ 1/m.
M2#physics-u29-06-q2: The Van Allen belts trap particles by: | Magnetic mirroring in Earth's dipole field | Gravity of the Earth acting on the particles | Electric fields from the charged ionosphere | Pressure of the solar wind on the particles | Bounce motion.

## Plasma oscillations
S: Displace electrons slightly in a plasma and the resulting charge separation pulls them back, so they oscillate at the plasma frequency. With thermal motion, these oscillations travel as Langmuir waves, and they can be damped even without collisions.
LV: Year 3 · Application
O: Explain why displaced electrons oscillate at the plasma frequency
O: Use the Bohm–Gross dispersion relation for Langmuir waves
O: Explain Landau damping as a collisionless kinetic effect
PRE: Plasma frequency
H: Cold oscillation
E: ω = ω_{p} :: electrons overshoot and oscillate
- Not a travelling wave if the plasma is cold (no pressure).
H: Langmuir waves (warm plasma)
E: ω^{2} = ω_{p}^{2} + 3k^{2}v_{th}^{2} :: Bohm–Gross dispersion
- Electron thermal pressure lets oscillations propagate.
H: Landau damping
P: Landau (1946) showed that plasma waves can decay without any collisions. Particles moving slightly slower than the wave gain energy from it; slightly faster ones give energy. In a Maxwellian distribution there are more slower particles, so the wave loses energy. It's a subtle, purely kinetic effect, confirmed experimentally (1964), and it underlies wave–particle interactions in space and fusion plasmas.
H: Uses
- Plasma wakefield accelerators ride electrons on huge plasma wave fields (~100 GV m^{-1}, ~1000× conventional cavities).
- Type III solar radio bursts come from Langmuir waves excited by electron beams.
X: Accelerating field of a plasma wave in n = 10^{24} m^{-3}?
> E_{max} ≈ m_{e}cω_{p}/e; ω_{p} = 5.6 × 10^{13} s^{-1}
> E ≈ 9.1 × 10^{-31} × 3 × 10^{8} × 5.6 × 10^{13}/1.6 × 10^{-19} ≈ 10^{11} V m^{-1}
!: Landau damping doesn't dissipate energy as heat directly; it transfers energy from the wave to resonant particles.
T: Langmuir waves | Electron plasma oscillations that travel because of thermal pressure.
T: Landau damping | Decay of plasma waves without collisions as energy transfers to resonant particles.
SUM: Charge separation pulls displaced electrons back, so they oscillate at the plasma frequency.
SUM: Electron thermal pressure lets oscillations propagate as Langmuir waves.
SUM: Landau damping transfers energy from the wave to resonant particles without collisions.
EV: established | Charge separation pulls displaced electrons back, so they oscillate at the plasma frequency.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Jackson J.D., Classical Electrodynamics, 3rd edition, Wiley | secondary | 1999
Q: What is Landau damping? | Collisionless damping of plasma waves through energy exchange with resonant particles.
Q: Why can plasma wakefield accelerators be so compact? | Plasma waves sustain accelerating fields ~1000 times stronger than conventional RF cavities.
M1#physics-u29-07-q1: In a cold plasma, electron oscillations occur at: | The plasma frequency | The cyclotron frequency | Zero | The ion frequency | ω_{p}.
M2#physics-u29-07-q2: Langmuir waves propagate because of: | Electron thermal pressure | Magnetic field tension | Ion motion only | Gravity | Bohm–Gross.

## Magnetised plasmas
S: In a magnetic field, plasma behaviour becomes strongly directional: particles move freely along field lines but are tied to them across. Magnetised plasmas fill space, power solar activity and are confined in fusion devices.
LV: Year 3 · Application
O: Calculate the plasma β for a tokamak
O: Describe the anisotropy of a magnetised plasma along and across B
O: Explain frozen-in flux and magnetic reconnection
PRE: Charged-particle motion
H: Key parameters
E: β = nk_{B}T/(B^{2}/2μ_{0}) :: plasma pressure / magnetic pressure
- β ≪ 1: field dominates (solar corona, tokamaks ~ few %).
- β ≫ 1: plasma pushes the field around (solar interior, galaxy clusters).
- Gyroradius and gyrofrequency compared with system size and wave frequencies.
H: Anisotropy
- Conductivity, thermal conduction and viscosity much larger along B than across.
- Pressure can differ parallel and perpendicular to B.
- Field lines act like elastic strings with tension B^{2}/μ_{0}.
H: Frozen-in flux
P: In highly conducting plasmas, magnetic field lines move with the fluid (Alfvén's theorem). Solar plasma drags field lines into twisted structures; the solar wind carries the Sun's field outward as the Parker spiral. When frozen-in conditions break down locally, magnetic reconnection releases stored energy explosively.
X: β for a tokamak with n = 10^{20} m^{-3}, T = 10 keV, B = 5 T?
> p = 2nk_{B}T (electrons + ions) = 2 × 10^{20} × 1.6 × 10^{-15} = 3.2 × 10^{5} Pa
> B^{2}/2μ_{0} = 25/(2.5 × 10^{-6}) ≈ 10^{7} Pa ⇒ β ≈ 3%
!: Magnetised plasma isn't the same as a magnetic material; the field is external or self-generated by currents, not by aligned spins.
T: Magnetic pressure | B^{2}/2μ_{0}; β is plasma pressure divided by magnetic pressure.
T: Frozen-in flux | In highly conducting plasmas, field lines move with the fluid (Alfvén's theorem).
T: Magnetic reconnection | The explosive release of stored energy when frozen-in conditions break down locally.
SUM: In a magnetic field, particles move freely along field lines but are tied to them across.
SUM: When β ≪ 1 the field dominates, and when β ≫ 1 the plasma pushes the field around.
SUM: Field lines move with highly conducting plasma, and reconnection releases stored energy explosively.
EV: established | In a magnetic field, particles move freely along field lines but are tied to them across.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What is plasma beta? | The ratio of plasma thermal pressure to magnetic pressure.
Q: What is the frozen-in flux theorem? | In a perfectly conducting plasma, magnetic field lines move with the fluid.
M1#physics-u29-08-q1: In the solar corona, β is: | Much less than 1 | Much greater than 1 | Exactly 1 | Zero | Field-dominated.
M2#physics-u29-08-q2: Magnetic reconnection occurs when: | Frozen-in conditions break down locally | The plasma β falls to exactly zero | The temperature falls to absolute zero | The plasma density everywhere is zero | Field lines reconnect.

## Magnetohydrodynamics
S: Magnetohydrodynamics (MHD) treats a plasma as an electrically conducting fluid interacting with magnetic fields. It describes large-scale plasma behaviour in stars, planets, fusion devices and liquid metals.
LV: Year 3 · Application
O: State the ideal MHD equations
O: Use the magnetic Reynolds number to decide whether a field is frozen in or diffuses
O: Explain why Earth's magnetic field persists through a dynamo
PRE: Magnetised plasmas
PRE: Navier–Stokes equations
H: The equations (ideal MHD)
E: ρ Dv/Dt = −∇p + J × B
E: ∂B/∂t = ∇ × (v × B) :: induction (ideal)
E: J = ∇ × B/μ_{0}; ∇·B = 0
- Plus mass conservation and an energy equation.
- Resistive MHD adds η∇^{2}B: magnetic diffusion.
H: Magnetic forces
E: J × B = −∇(B^{2}/2μ_{0}) + (B·∇)B/μ_{0} :: magnetic pressure + tension
H: Magnetic Reynolds number
E: R_{m} = μ_{0}σvL
- R_{m} ≫ 1: field frozen in (astrophysics).
- R_{m} ≪ 1: field diffuses (lab liquid metals).
H: Applications
P: MHD explains the geodynamo (convection in Earth's liquid iron core sustaining its magnetic field), solar flares and coronal mass ejections, accretion discs (the magnetorotational instability drives turbulence and accretion), and stability limits in tokamaks. Engineering uses include electromagnetic pumps for liquid metals and MHD generators.
X: Why does Earth's magnetic field persist for billions of years?
> Ohmic decay time of the core field is only ~20 000 years
> A dynamo (convection plus rotation) continually regenerates it
!: MHD assumes the plasma behaves as one fluid; it fails at small scales or low collisionality, where kinetic or two-fluid models are needed.
T: Magnetohydrodynamics | Treating a plasma as an electrically conducting fluid interacting with magnetic fields.
T: Magnetic Reynolds number | R_{m} = μ_{0}σvL; large values mean the field is frozen in.
T: Geodynamo | Convection in Earth's liquid iron core sustaining its magnetic field.
SUM: MHD treats a plasma as an electrically conducting fluid and describes large-scale behaviour in stars, planets and fusion devices.
SUM: The magnetic force splits into magnetic pressure and tension.
SUM: MHD fails at small scales or low collisionality, where kinetic or two-fluid models are needed.
EV: established | MHD treats a plasma as an electrically conducting fluid and describes large-scale behaviour in stars, planets and fusion devices.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What does MHD describe? | Plasma as a conducting fluid coupled to magnetic fields.
Q: What is the geodynamo? | The self-sustaining generation of Earth's magnetic field by convection in its liquid outer core.
M1#physics-u29-09-q1: Magnetic tension acts to: | Straighten curved field lines | Increase the plasma pressure | Heat the plasma directly | Remove the field entirely | (B·∇)B/μ_{0}.
M2#physics-u29-09-q2: A high magnetic Reynolds number means: | Field is frozen into the flow | Field diffuses quickly away | There is no magnetic field | The plasma has low conductivity | R_{m} ≫ 1.

## Plasma waves
S: Plasmas support a rich variety of waves: electrostatic and electromagnetic, involving electrons, ions or both, with magnetic fields adding more modes. They heat fusion plasmas, carry energy in space, and diagnose plasma properties.
LV: Year 3 · Foundation
O: Distinguish unmagnetised and magnetised plasma waves
O: Calculate the ion acoustic speed in a hydrogen plasma
O: Describe how waves heat fusion plasmas and diagnose them
PRE: Plasma oscillations
PRE: Magnetised plasmas
H: Unmagnetised waves
- **Langmuir (electron plasma) waves**: ω^{2} = ω_{p}^{2} + 3k^{2}v_{th,e}^{2}.
- **Ion acoustic waves**: v ≈ √(k_{B}T_{e}/m_{i}): sound waves driven by electron pressure, carried by ion inertia.
- **EM waves**: ω^{2} = ω_{p}^{2} + c^{2}k^{2}.
H: Magnetised waves
- **Alfvén waves**: along B, v_{A} = B/√(μ_{0}ρ).
- **Magnetosonic waves**: fast and slow modes.
- **Whistlers**: electron cyclotron waves; lightning-generated radio signals descending in tone heard by VLF receivers.
- **Ion and electron cyclotron waves**; **upper and lower hybrid waves**.
- **Ordinary and extraordinary modes** (O and X) for EM waves across B.
H: Uses
P: Fusion devices heat plasmas with RF waves resonant with ion or electron cyclotron motion (ICRH, ECRH, ~MW of power at ~50 MHz or ~170 GHz). Reflectometry and interferometry use waves to measure density. In space, wave–particle interactions accelerate radiation-belt electrons and scatter them into the atmosphere.
X: Ion acoustic speed in a hydrogen plasma with T_{e} = 10 eV?
> v = √(10 × 1.6 × 10^{-19}/1.67 × 10^{-27}) ≈ 31 km s^{-1}
!: Plasma "sound" depends on electron temperature but ion mass; cold electrons mean no ion acoustic waves.
T: Ion acoustic waves | Sound waves driven by electron pressure and carried by ion inertia, v ≈ √(k_{B}T_{e}/m_{i}).
T: Whistlers | Electron cyclotron waves, such as lightning-generated radio signals descending in tone.
SUM: Plasmas support electrostatic and electromagnetic waves involving electrons, ions or both, with magnetic fields adding more modes.
SUM: Fusion devices heat plasmas with RF waves resonant with ion or electron cyclotron motion.
SUM: Plasma sound depends on electron temperature but ion mass.
EV: established | Plasmas support electrostatic and electromagnetic waves involving electrons, ions or both, with magnetic fields adding more modes.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What are whistlers? | Low-frequency electromagnetic waves guided along Earth's field, often from lightning, with descending tones.
Q: How are fusion plasmas heated with waves? | By RF waves resonant with ion or electron cyclotron motion.
M1#physics-u29-10-q1: Ion acoustic waves depend on electron temperature and: | Ion mass | Electron mass | Magnetic field only | Light speed | √(k_{B}T_{e}/m_{i}).
M2#physics-u29-10-q2: ECRH heats electrons using waves at: | The electron cyclotron frequency | The ion plasma frequency only | Audible sound frequencies | The 50 Hz mains frequency | Resonance.

## Alfvén waves
S: Alfvén waves are transverse oscillations of magnetic field lines and plasma, like waves on a plucked string, with the field's tension providing the restoring force. They carry energy in the Sun's corona, the solar wind and Earth's magnetosphere.
LV: Year 3 · Application
O: Describe Alfvén waves as transverse oscillations of field lines and plasma
O: Calculate the Alfvén speed in the solar wind
O: Discuss how Alfvén waves may explain the hot solar corona
PRE: Plasma waves
PRE: Magnetohydrodynamics
H: Properties
E: v_{A} = B/√(μ_{0}ρ) :: Alfvén speed
- Propagate along B; magnetic field and velocity perturbations perpendicular.
- Incompressible; non-dispersive in ideal MHD.
- Predicted by Hannes Alfvén (1942; Nobel 1970), initially doubted, confirmed in liquid metals and space.
H: Typical speeds
- Solar corona: ~1000 km s^{-1}.
- Solar wind at Earth: ~50 km s^{-1}.
- Earth's magnetosphere: ~1000 km s^{-1}.
- Tokamak: ~10^{7} m s^{-1}.
H: Importance
P: The solar corona is ~1–2 million K while the surface is ~5800 K; Alfvén waves carrying energy from the convecting surface and dissipating in the corona are a leading explanation, along with small reconnection events ("nanoflares"). Parker Solar Probe has measured "switchbacks", sudden kinks in the field that may be Alfvénic structures. In tokamaks, energetic fusion alphas can drive Alfvén eigenmodes unstable, losing fast particles.
X: Alfvén speed in the solar wind (B = 5 nT, n = 5 × 10^{6} m^{-3} protons)?
> ρ = 8.4 × 10^{-21} kg m^{-3}
> v_{A} = 5 × 10^{-9}/√(1.26 × 10^{-6} × 8.4 × 10^{-21}) ≈ 49 km s^{-1}
!: Alfvén waves don't compress the plasma; they bend field lines, unlike sound or magnetosonic waves.
T: Alfvén speed | v_{A} = B/√(μ_{0}ρ).
T: Nanoflares | Small reconnection events proposed, with Alfvén waves, to heat the corona.
SUM: Alfvén waves are transverse oscillations of magnetic field lines and plasma, with the field's tension as the restoring force.
SUM: They carry energy in the Sun's corona, the solar wind and Earth's magnetosphere.
SUM: Alfvén waves don't compress the plasma; they bend field lines.
EV: established | Alfvén waves are transverse oscillations of magnetic field lines and plasma, with the field's tension as the restoring force.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What is the Alfvén speed? | v_{A} = B/√(μ_{0}ρ).
Q: Why are Alfvén waves linked to coronal heating? | They can carry energy from the solar surface into the corona and dissipate it there.
M1#physics-u29-11-q1: The restoring force for Alfvén waves is: | Magnetic tension | Gas pressure | Gravity | Surface tension | Field lines like strings.
M2#physics-u29-11-q2: Doubling plasma density changes the Alfvén speed by: | ×1/√2 | ×2 | ×½ | No change | ∝ ρ^{−1/2}.

## Plasma instabilities
S: Plasmas store energy in gradients of density, temperature, current and velocity, and often release it through instabilities that grow rapidly. Instabilities limit fusion confinement and drive dramatic events in space.
LV: Year 3 · Evaluation
O: Distinguish macroscopic, micro and velocity-space instabilities
O: Explain why a current-carrying plasma column kinks
O: Discuss how turbulence limits tokamak confinement
PRE: Magnetohydrodynamics
H: Classes
- **Macroscopic (MHD)**: kink, sausage, interchange, ballooning, tearing modes: whole-plasma distortions.
- **Microinstabilities**: drift waves, ion and electron temperature gradient modes: drive turbulent transport.
- **Velocity-space**: two-stream, beam–plasma, Weibel: from non-Maxwellian distributions.
- **Rayleigh–Taylor**: dense plasma supported against gravity or acceleration (inertial fusion capsules, supernova remnants).
H: Examples
- **Kink instability** limits current in tokamaks (Kruskal–Shafranov limit).
- **Disruptions**: sudden loss of tokamak confinement; must be avoided in reactors.
- **Edge-localised modes (ELMs)**: periodic eruptions from the tokamak edge.
- **Tearing modes**: break and reconnect field lines into magnetic islands.
H: Turbulence
P: Small-scale drift-wave turbulence carries heat out of tokamaks far faster than collisions alone (anomalous transport). Gyrokinetic supercomputer simulations predict it; discovering high-confinement modes (H-mode, 1982) with transport barriers made reactor designs like ITER feasible.
X: Why does a straight current-carrying plasma column kink?
> A slight bend strengthens the field on the inside of the bend
> Extra magnetic pressure pushes the bend further out: the instability grows
!: Not all instabilities are bad; some (magnetorotational instability) are essential to astrophysical accretion.
T: Kink instability | A bend in a current-carrying column that grows because extra magnetic pressure pushes it further out.
T: Disruptions | Sudden loss of tokamak confinement.
T: Anomalous transport | Heat carried out of tokamaks by turbulence far faster than collisions alone.
SUM: Plasmas store energy in gradients and often release it through instabilities that grow rapidly.
SUM: Drift-wave turbulence carries heat out of tokamaks, and H-mode transport barriers made ITER feasible.
SUM: Not all instabilities are bad; the magnetorotational instability is essential to accretion.
EV: established | Plasmas store energy in gradients and often release it through instabilities that grow rapidly.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What is a disruption in a tokamak? | A sudden loss of plasma confinement, releasing energy and current onto the walls.
Q: What is anomalous transport? | Heat and particle loss from turbulence, much faster than collisional (classical) transport.
M1#physics-u29-12-q1: The kink instability is driven by: | Plasma current | Temperature only | Gravity | Neutral gas | Current-driven MHD.
M2#physics-u29-12-q2: H-mode in tokamaks provides: | Improved confinement with an edge transport barrier | Frequent disruptions that end the plasma pulse | Lower core temperatures with better stability | No plasma at all, as the discharge is quenched | Discovered at ASDEX 1982.

## Magnetic confinement
S: Magnetic confinement holds a hot plasma away from material walls using magnetic fields, since charged particles spiral along field lines. It's the leading route to fusion power, with tokamaks and stellarators the main designs.
LV: Year 3 · Application
O: Explain how magnetic fields confine a hot plasma away from walls
O: Describe why twisting field lines averages out drifts in toroidal geometry
O: Use the triple product and Q to compare fusion performance
PRE: Charged-particle motion
PRE: Plasma instabilities
H: Principles
- Particles are tied to field lines; closed field configurations prevent losses along them.
- A simple solenoid leaks at its ends; magnetic mirrors leak particles with small pitch angles.
- Toroidal geometry closes field lines but creates drifts (∇B and curvature) that separate charges.
- Twisting field lines (rotational transform) averages out drifts: tokamaks drive plasma current; stellarators twist coils.
H: Confinement figures of merit
E: nτ_{E}T :: triple product
E: τ_{E} = W/P_{loss} :: energy confinement time
- ITER aims for Q = P_{fusion}/P_{heating} = 10 (500 MW from 50 MW).
- Record triple products from JET, JT-60U; JET's 69 MJ of fusion energy (2023).
H: Other concepts
- Spherical tokamaks (MAST-U, NSTX): compact.
- Reversed-field pinches, field-reversed configurations, magnetic mirrors (revived with high-field magnets).
- High-temperature superconducting magnets (~20 T) enable smaller devices (SPARC).
X: Why does confinement improve with stronger magnets?
> Plasma pressure limit ∝ B^{2}: fusion power density ∝ β^{2}B^{4}
> Doubling B allows ~16× the fusion power density at the same β
!: Magnetic fields don't stop all losses: collisions, turbulence and radiation still leak energy across field lines.
T: Triple product | nτ_{E}T, a figure of merit for confinement.
T: Energy confinement time | τ_{E} = W/P_{loss}.
T: Rotational transform | Twisting of field lines that averages out drifts.
SUM: Magnetic confinement holds a hot plasma away from walls since charged particles spiral along field lines.
SUM: Toroidal geometry closes field lines but creates drifts, averaged out by twisting the field.
SUM: Magnetic fields don't stop all losses: collisions, turbulence and radiation still leak energy.
EV: established | Magnetic confinement holds a hot plasma away from walls since charged particles spiral along field lines.
SRC: OpenStax, University Physics Volume 3, section 10.6 "Nuclear Fusion" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-6-nuclear-fusion
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
Q: Why is toroidal confinement needed? | To close field lines so particles don't escape along them at the ends.
Q: What is the energy confinement time? | Stored plasma energy divided by the rate of energy loss.
M1#physics-u29-13-q1: ITER's goal is: | Q = 10 | Q = 1 | Net electricity to the grid | Q = 0.1 | 500 MW from 50 MW.
M2#physics-u29-13-q2: Rotational transform in a tokamak comes from: | Plasma current | Twisted coils only | Gravity | Neutral beams | Poloidal field.

## Tokamaks and stellarators
S: Tokamaks and stellarators are the two main toroidal magnetic confinement designs for fusion. Tokamaks use a large plasma current to twist the field; stellarators twist it with complex external coils.
LV: Year 3 · Foundation
O: Compare how tokamaks and stellarators twist the magnetic field
O: Explain why a tokamak needs a central solenoid
O: Describe the shared challenges facing both designs
PRE: Magnetic confinement
H: Tokamaks
- Toroidal field from external coils + poloidal field from plasma current (driven inductively by a central solenoid).
- Simple, symmetric, good confinement; the most advanced fusion concept.
- Challenges: pulsed operation (unless current is driven non-inductively), disruptions.
- Examples: JET, JT-60SA, KSTAR, EAST, DIII-D, ITER (under construction in France), SPARC.
H: Stellarators
- 3D twisted coils produce all confining fields; no plasma current needed.
- Inherently steady-state; no current-driven disruptions.
- Complex design needs supercomputer optimisation and precise coils.
- Wendelstein 7-X (Germany, 2015) demonstrated optimised confinement and long pulses.
H: Shared challenges
P: Both need plasmas over 100 million K, materials that survive 14 MeV neutrons and intense heat at the divertor (~10 MW m^{-2}), tritium breeding in lithium blankets, and reliable remote handling. Private companies are pursuing compact high-field tokamaks, stellarators and alternative concepts.
X: Why does a tokamak need a central solenoid?
> Changing current in the solenoid induces a toroidal electric field (transformer action)
> This drives the plasma current that creates the poloidal field
!: A tokamak can't run forever on inductive current drive; the solenoid's flux runs out, so steady state needs other current-drive methods.
T: Tokamak | A toroidal design using a large plasma current, driven by a central solenoid, to twist the field.
T: Stellarator | A toroidal design whose 3D twisted coils produce all confining fields with no plasma current.
T: Divertor | The region receiving intense heat, ~10 MW m^{-2}.
SUM: Tokamaks use a large plasma current to twist the field, while stellarators twist it with complex external coils.
SUM: Stellarators are inherently steady-state with no current-driven disruptions.
SUM: Both need materials that survive 14 MeV neutrons and tritium breeding in lithium blankets.
EV: established | Tokamaks use a large plasma current to twist the field, while stellarators twist it with complex external coils.
SRC: OpenStax, University Physics Volume 3, section 10.6 "Nuclear Fusion" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-6-nuclear-fusion
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
Q: What's the main difference between tokamaks and stellarators? | Tokamaks twist the field using plasma current; stellarators use twisted external coils.
Q: What is a divertor? | A region that removes heat and impurities by guiding edge field lines to target plates.
M1#physics-u29-14-q1: Wendelstein 7-X is a: | Stellarator | Tokamak | Laser fusion facility | Mirror machine | Germany.
M2#physics-u29-14-q2: ITER is being built in: | France | Japan | USA | UK | Cadarache.

## Inertial confinement fusion
S: Inertial confinement fusion compresses a tiny fuel capsule so fast and hard that it fuses before it can fly apart. Powerful lasers or particle beams implode the capsule to densities and temperatures exceeding the Sun's core.
LV: Year 3 · Application
O: Describe direct and indirect drive of a fuel capsule
O: Calculate the target gain of a NIF shot
O: Evaluate why NIF's ignition milestone isn't net electricity
PRE: Nuclear fusion
H: Approach
- Deuterium–tritium fuel in a ~2 mm capsule.
- **Direct drive**: lasers hit the capsule directly.
- **Indirect drive**: lasers heat a gold hohlraum, producing X-rays that implode the capsule uniformly.
- Implosion compresses fuel to ~1000 times liquid density; a central hot spot ignites (~50 million K) and a burn wave spreads.
H: Ignition
- Lawson-type criterion in terms of areal density ρR (~0.3 g cm^{-2} for the hot spot) and temperature.
- NIF (National Ignition Facility, USA): 192 lasers, ~2 MJ of UV light.
- December 2022: 3.15 MJ fusion yield from 2.05 MJ of laser energy: first ignition (target gain > 1). Later shots exceeded 5 MJ.
H: Challenges
P: The lasers are inefficient (wall-plug energy ~300 MJ), so overall gain is far below 1. A power plant would need ~10 shots per second, cheap targets and high-gain designs. Hydrodynamic instabilities (Rayleigh–Taylor) during implosion are a major obstacle. ICF also supports nuclear weapons research (stockpile stewardship).
X: Target gain of the December 2022 NIF shot?
> G = 3.15/2.05 ≈ 1.5
!: NIF's ignition milestone means fusion yield exceeded laser energy on target, not that the facility produced net electricity.
T: Hohlraum | A gold cavity heated by lasers to produce X-rays that implode the capsule uniformly.
T: Ignition | Fusion yield exceeding laser energy on target (target gain > 1), first achieved in December 2022.
SUM: Inertial confinement fusion compresses a tiny fuel capsule so fast that it fuses before it can fly apart.
SUM: NIF achieved ignition in December 2022 with 3.15 MJ from 2.05 MJ of laser energy.
SUM: The lasers are inefficient, so overall gain is far below 1 and Rayleigh–Taylor instabilities are a major obstacle.
EV: established | Inertial confinement fusion compresses a tiny fuel capsule so fast that it fuses before it can fly apart.
SRC: OpenStax, University Physics Volume 3, section 10.6 "Nuclear Fusion" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-6-nuclear-fusion
SRC: OpenStax, College Physics 2e, section 32.5 "Fusion" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-5-fusion
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
Q: How does indirect-drive ICF work? | Lasers heat a hohlraum, whose X-rays uniformly compress the fuel capsule.
Q: What did NIF achieve in December 2022? | Fusion ignition: more fusion energy out than laser energy delivered to the target.
M1#physics-u29-15-q1: The main instability limiting ICF implosions is: | Rayleigh–Taylor | Kink (m = 1) | Resistive tearing | Two-stream | Interface between dense and light.
M2#physics-u29-15-q2: NIF uses how many laser beams? | 192 | 12 | 1 | 1000 | National Ignition Facility.

## Fusion energy
S: Fusion energy aims to generate electricity from the same reactions that power the Sun, using abundant fuels and producing no carbon emissions or long-lived high-level waste. It's scientifically demonstrated but not yet commercially viable.
LV: Year 3 · Evaluation
O: Compare fusion fuels and reactions such as D–T and aneutronic p–¹¹B
O: Calculate the energy from fully fusing D–T fuel
O: Evaluate the advantages and challenges of fusion energy
PRE: Tokamaks and stellarators
PRE: Inertial confinement fusion
H: Fuels and reactions
- D–T: easiest; deuterium from seawater; tritium bred from lithium (n + ⁶Li → T + ⁴He).
- D–D, D–³He, p–¹¹B (aneutronic): harder, need higher temperatures.
- 1 kg of D–T fusion ≈ 3.4 × 10^{14} J (~10 million kg of coal).
H: Advantages
- Abundant fuel, no CO_{2}, no chain reaction (inherently safe: plasma stops if disturbed).
- Activation of structures produces radioactive waste, but shorter-lived than fission products.
H: Challenges
- Sustained net energy gain, including all plant power.
- Materials surviving neutron damage (displacements per atom, helium embrittlement).
- Tritium breeding ratio > 1; tritium handling.
- Heat exhaust; reliability; cost.
H: Timeline
P: ITER aims for D–T operation in the late 2030s. Demonstration plants (DEMO, STEP in the UK, China's CFETR) are planned for the 2040s–50s. Dozens of private companies, attracted by high-temperature superconducting magnets and new designs, target pilot plants in the 2030s.
X: Energy from 1 g of D–T fuel fully fused?
> 17.6 MeV per 5 u: 3.4 × 10^{14} J kg^{-1}
> 1 g ⇒ 3.4 × 10^{11} J ≈ 94 MWh
!: Fusion reactors can't run away like fission reactors; but they're not entirely free of radioactive waste.
T: Tritium breeding | Producing tritium from lithium (n + ⁶Li → T + ⁴He); the ratio must exceed 1.
T: Aneutronic | Reactions such as p–¹¹B that need higher temperatures.
SUM: Fusion energy uses abundant fuels and produces no carbon emissions or long-lived high-level waste.
SUM: It's scientifically demonstrated but not yet commercially viable, with challenges in materials, tritium breeding and heat exhaust.
SUM: Fusion reactors can't run away like fission reactors, but they're not entirely free of radioactive waste.
EV: established | Fusion energy uses abundant fuels and produces no carbon emissions or long-lived high-level waste.
SRC: OpenStax, College Physics 2e, section 32.5 "Fusion" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/32-5-fusion
SRC: OpenStax, University Physics Volume 3, section 10.6 "Nuclear Fusion" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/10-6-nuclear-fusion
SRC: MacKay D.J.C., Sustainable Energy: Without the Hot Air, UIT Cambridge | secondary | 2009 | https://www.withouthotair.com/
Q: Why is fusion inherently safe from runaway reactions? | The plasma conditions are so hard to maintain that any disturbance stops fusion.
Q: How is tritium supplied in a D–T reactor? | By breeding it from lithium in a blanket using fusion neutrons.
M1#physics-u29-16-q1: Deuterium is obtained from: | Seawater | Lithium | Uranium | Air | Abundant.
M2#physics-u29-16-q2: The main radioactive waste in fusion comes from: | Neutron activation of structures | Spent fuel rods from the reactor | Long-lived fission products | Alpha particles from the fusion | Structural activation.

## Solar and astrophysical plasmas
S: Almost all visible matter in the universe is plasma. The Sun's plasma generates magnetic fields, flares and the solar wind; beyond, plasmas form nebulae, accretion discs, jets and the hot gas filling galaxy clusters.
LV: Year 3 · Foundation
O: Describe the plasma structure of the Sun from core to corona
O: Identify astrophysical plasmas such as accretion discs, jets and the intracluster medium
O: Explain how radiation from plasmas reveals temperatures, densities and fields
PRE: Magnetohydrodynamics
H: The Sun
- Core: fusion at 15 million K; dense plasma.
- Convection zone: turbulent plasma drives the solar dynamo; 11-year sunspot cycle (22-year magnetic cycle).
- Photosphere (~5800 K), chromosphere, corona (1–3 million K: the coronal heating problem).
- Solar flares: magnetic reconnection releasing up to ~10^{25} J in minutes.
- Coronal mass ejections: billions of tonnes of plasma.
H: Beyond the Sun
- **Interstellar medium**: multiphase plasma; supernova shocks accelerate cosmic rays.
- **Accretion discs**: magnetorotational instability drives accretion onto black holes and young stars.
- **Relativistic jets** from active galaxies, launched magnetically.
- **Pulsar magnetospheres** and wind nebulae (Crab Nebula).
- **Intracluster medium**: 10^{7}–10^{8} K gas emitting X-rays; holds more mass than the galaxies' stars.
H: Radiation from plasmas
P: Plasmas emit thermal bremsstrahlung (X-rays from clusters), synchrotron radiation from relativistic electrons spiralling in fields (radio galaxies), line emission and cyclotron radiation. Interpreting these spectra reveals temperatures, densities and magnetic fields across the cosmos.
X: Why does the Sun's magnetic polarity reverse every 11 years?
> The dynamo, driven by differential rotation and convection, cycles the field
> Full magnetic cycle: 22 years
!: The corona's high temperature doesn't mean it radiates much energy; it's extremely thin.
T: Solar flares | Magnetic reconnection releasing up to ~10^{25} J in minutes.
T: Intracluster medium | 10^{7}–10^{8} K gas emitting X-rays, holding more mass than the galaxies' stars.
T: Bremsstrahlung | Thermal radiation from plasmas, such as X-rays from clusters.
SUM: Almost all visible matter in the universe is plasma.
SUM: The Sun's convection zone drives the solar dynamo and the 11-year sunspot cycle.
SUM: Bremsstrahlung, synchrotron, line and cyclotron radiation reveal temperatures, densities and magnetic fields.
EV: established | Almost all visible matter in the universe is plasma.
SRC: OpenStax, Astronomy 2e, section 15.3 "Solar Activity above the Photosphere" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/15-3-solar-activity-above-the-photosphere
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What is the coronal heating problem? | Explaining why the corona is millions of degrees hotter than the photosphere.
Q: What powers solar flares? | Magnetic reconnection releasing stored magnetic energy.
M1#physics-u29-17-q1: The intracluster medium is seen mainly in: | X-rays | Radio only | Visible light | Gamma rays | Hot thermal bremsstrahlung.
M2#physics-u29-17-q2: The magnetorotational instability drives: | Turbulence and accretion in discs | Sunspots on the solar surface | Nuclear fusion in stellar cores | The solar wind only | Angular momentum transport.

## Space plasma physics
S: Space plasma physics studies plasmas in the solar system: the solar wind, planetary magnetospheres and ionospheres. It underpins space weather, which can damage satellites, disrupt communications and black out power grids.
LV: Year 3 · Foundation
O: Describe the solar wind and Earth's magnetosphere
O: Calculate how long a CME takes to reach Earth
O: Explain the effects of space weather on satellites and power grids
PRE: Solar and astrophysical plasmas
H: The solar wind
- Supersonic plasma flow from the Sun at 300–800 km s^{-1}.
- Carries the interplanetary magnetic field in a Parker spiral.
- Ends at the heliopause (~120 AU), crossed by Voyager 1 (2012) and 2 (2018).
H: Earth's magnetosphere
- Bow shock and magnetopause (~10 Earth radii on the dayside); long magnetotail on the night side.
- Van Allen radiation belts.
- Reconnection at the magnetopause and in the tail drives substorms and auroras (electrons accelerated into the atmosphere excite oxygen (green, red) and nitrogen (blue)).
H: Space weather
- Geomagnetic storms from coronal mass ejections.
- Effects: satellite drag and charging, GPS errors, radio blackouts, induced currents in power grids (Quebec blackout 1989), radiation risks for astronauts.
- The 1859 Carrington event: auroras at the tropics, telegraph fires; a repeat today could cost trillions.
- The May 2024 storm produced auroras at unusually low latitudes worldwide.
H: Missions
P: Spacecraft such as Cluster, THEMIS and MMS (measuring reconnection at the electron scale), Parker Solar Probe (flying through the corona) and Solar Orbiter study space plasmas directly: the only natural plasmas we can sample in situ.
X: How long does a CME at 1000 km s^{-1} take to reach Earth?
> t = 1.5 × 10^{11}/10^{6} = 1.5 × 10^{5} s ≈ 1.7 days
!: Auroras aren't caused by solar wind particles hitting the atmosphere directly; magnetospheric processes accelerate the electrons.
T: Solar wind | Supersonic plasma flow from the Sun at 300–800 km s^{-1}.
T: Magnetopause | The boundary of Earth's magnetosphere, ~10 Earth radii on the dayside.
T: Space weather | Effects of solar activity that can damage satellites, disrupt communications and black out power grids.
SUM: Space plasma physics studies the solar wind, planetary magnetospheres and ionospheres.
SUM: Reconnection at the magnetopause and in the tail drives substorms and auroras.
SUM: Geomagnetic storms from coronal mass ejections cause GPS errors, radio blackouts and induced currents in power grids.
EV: established | Space plasma physics studies the solar wind, planetary magnetospheres and ionospheres.
SRC: OpenStax, Astronomy 2e, section 15.4 "Space Weather" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/15-4-space-weather
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What causes geomagnetic storms? | Coronal mass ejections and fast solar wind interacting with Earth's magnetosphere.
Q: What was the Carrington event? | An extreme geomagnetic storm in 1859, causing auroras at low latitudes and telegraph disruption.
M1#physics-u29-18-q1: The magnetopause on Earth's dayside is at about: | 10 Earth radii | 1 Earth radius | 100 Earth radii | The Moon's orbit | Pressure balance.
M2#physics-u29-18-q2: Green auroral light comes mainly from: | Atomic oxygen | Molecular nitrogen | Atomic hydrogen | Helium ions | 557.7 nm.

## Plasma diagnostics
S: Plasma diagnostics measure temperatures, densities, fields and flows in plasmas that are too hot or remote for ordinary instruments. They combine probes, lasers, spectroscopy and electromagnetic waves.
LV: Year 3 · Application
O: Describe how Langmuir probes and Thomson scattering measure electron density and temperature
O: Identify spectroscopic methods for ion temperature, flows and fields
O: Explain why diagnostics for fusion plasmas must be non-invasive
PRE: Debye shielding
PRE: Plasma waves
H: Methods
- **Langmuir probes**: current–voltage curves give n_{e} and T_{e} (edges and cool plasmas).
- **Magnetic probes and loops**: currents, field fluctuations, plasma position.
- **Thomson scattering**: laser light scattered by electrons; Doppler broadening gives T_{e}, intensity gives n_{e}.
- **Interferometry and reflectometry**: phase shifts and cut-offs of microwaves or lasers measure density.
- **Spectroscopy**: line Doppler widths (ion temperature), Doppler shifts (flows), Stark broadening (density), Zeeman splitting (field).
- **Charge-exchange recombination spectroscopy**: ion temperature and rotation from neutral beam interactions.
- **Electron cyclotron emission**: T_{e} profiles.
- **Neutron and gamma diagnostics**: fusion reaction rates.
H: Challenges
P: Fusion plasmas reach 100 million K with intense neutron and heat fluxes, so diagnostics must be remote, radiation-hard and fast. Astrophysical diagnostics rely entirely on emitted radiation and in-situ spacecraft data.
X: Thomson-scattered light from electrons at 10 keV: why is the spectrum so broad?
> Electron thermal speeds ~6 × 10^{7} m s^{-1} (0.2c)
> Doppler shifts of ~20%: broad, slightly asymmetric relativistic spectra
!: Probes perturb plasmas; in hot cores, non-invasive optical and microwave methods are essential.
T: Thomson scattering | Laser light scattered by electrons; Doppler broadening gives T_{e}, intensity gives n_{e}.
T: Langmuir probes | Probes whose current–voltage curves give n_{e} and T_{e}.
T: Interferometry | Measuring density from phase shifts of microwaves or lasers.
SUM: Plasma diagnostics combine probes, lasers, spectroscopy and electromagnetic waves.
SUM: Fusion diagnostics must be remote, radiation-hard and fast.
SUM: Probes perturb plasmas, so non-invasive optical and microwave methods are essential in hot cores.
EV: established | Plasma diagnostics combine probes, lasers, spectroscopy and electromagnetic waves.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Kivelson M.G. and Russell C.T. (eds), Introduction to Space Physics, Cambridge University Press | secondary | 1995
Q: What does Thomson scattering measure? | Electron temperature (from spectral width) and density (from intensity).
Q: How does a Langmuir probe work? | Its current–voltage characteristic reveals electron temperature and density.
M1#physics-u29-19-q1: Interferometry measures plasma density using: | Phase shifts of waves passing through | Magnetic pick-up coils around the plasma | Neutrons emitted from fusion reactions | Thermometers inserted into the plasma | Refractive index.
M2#physics-u29-19-q2: Ion temperature is often measured by: | Doppler broadening of spectral lines | Voltmeters on the vessel walls | Langmuir probes in the core only | Weighing the plasma column | Spectroscopy.

## Industrial and technological plasmas
S: Low-temperature plasmas are essential industrial tools: they etch and deposit layers on every computer chip, light our streets, cut and weld metals, sterilise medical equipment and treat surfaces.
LV: Year 3 · Foundation
O: Distinguish non-thermal (cold) and thermal plasmas
O: Explain why plasmas are essential for etching chips with vertical walls
O: Identify uses of plasmas in lighting, coatings and spacecraft propulsion
PRE: Plasma as a state of matter
H: Non-thermal (cold) plasmas
- Electrons hot (~1–10 eV), ions and gas near room temperature.
- **Plasma etching** (reactive ion etching): anisotropic etching of nanoscale features in chips.
- **Plasma-enhanced CVD**: deposit films at low temperature (solar cells, displays).
- **Sputtering**: coatings on glass, tools, mirrors.
- **Plasma medicine**: wound healing, sterilisation.
- **Surface treatment**: improving adhesion of plastics; plasma cleaning.
- **Ozone generation** and pollution control.
H: Thermal plasmas
- Arc welding, plasma cutting (~20 000 K jets).
- Plasma torches for waste treatment and spraying coatings.
- Arc furnaces for steelmaking.
H: Lighting and displays
P: Fluorescent lamps excite mercury vapour whose UV light makes phosphors glow; neon signs use neon's red glow; high-pressure sodium and metal-halide lamps light streets and stadiums. Plasma TVs used tiny discharge cells (now replaced by LCD and OLED). Plasma thrusters (Hall effect, ion engines) propel spacecraft efficiently.
X: Why are plasmas essential for etching chips with vertical walls?
> Ions accelerated across the sheath bombard the surface vertically
> Combined with reactive radicals, they etch straight down (anisotropic)
!: Cold plasmas aren't cold in their electrons; it's the heavy particles that stay near room temperature.
T: Plasma etching | Reactive ion etching: anisotropic etching of nanoscale features in chips.
T: Sputtering | A plasma process for coatings on glass, tools and mirrors.
T: Non-thermal | Cold plasmas with hot electrons but ions and gas near room temperature.
SUM: Low-temperature plasmas etch and deposit layers on every computer chip, light streets and cut and weld metals.
SUM: Ions accelerated across the sheath bombard the surface vertically, so plasmas etch straight down.
SUM: Cold plasmas aren't cold in their electrons; it's the heavy particles that stay near room temperature.
EV: established | Low-temperature plasmas etch and deposit layers on every computer chip, light streets and cut and weld metals.
SRC: Chen F.F., Introduction to Plasma Physics and Controlled Fusion, 3rd edition, Springer | secondary | 2016
SRC: Sze S.M. and Ng K.K., Physics of Semiconductor Devices, 3rd edition, Wiley | secondary | 2007
Q: What is reactive ion etching? | Plasma etching combining chemical radicals and directional ion bombardment.
Q: How do Hall thrusters work? | Electrons trapped in a magnetic field ionise propellant; an electric field accelerates the ions out.
M1#physics-u29-20-q1: Non-thermal plasmas have: | Hot electrons and cool ions | Hot ions and cold electrons | Equal temperatures | No electrons | Non-equilibrium.
M2#physics-u29-20-q2: Neon signs glow red because of: | Neon's emission lines | Red phosphor coatings | Incandescent filaments | Mercury vapour lines | Gas discharge.
`;
