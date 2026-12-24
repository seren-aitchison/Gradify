# Review packet: aqa-gcse-physics

173 statements have a strong matcher proposal (289 strong candidates). Nothing here is a link, and nothing was promoted. The statement text is not in this checkout, so the packet shows each statement's reference and section titles.

## Hand-checked sample (31 proposals)

Claude (AI), on section titles and lesson titles only: the statement text is not in this checkout, and no lesson body was opened, 2026-12-24.

RIGHT 12, WEAK 6, WRONG 13: 39% of the sample is a right match, and every one is a partial match at best.

- Flag `generic-terms`: 4 of the sample, 0 right and 4 not.
- Flag `low-share`: 5 of the sample, 1 right and 4 not.
- Flag `lesson-reused`: 8 of the sample, 4 right and 4 not.
- Flag `no-title-overlap`: 18 of the sample, 4 right and 14 not.
- Flag `title-overlap`: 6 of the sample, 5 right and 1 not.

The sample is not random: it was picked from a skim of the whole list to show both good and bad matches, so its right-match share is not a precision estimate for all proposals. Use the flags as a triage order, not as a verdict.

- No warning flag (only partial-only or title-overlap): 5 of the sample, 5 right.

| Statement | Section | Proposed lesson | Verdict | Why |
|---|---|---|---|---|
| 4.1.1.1.a | Energy changes in a system, and the ways energy is stored before and after such changes > Energy stores and systems | u13-23 Renormalisation group | WRONG | Renormalisation group is a quantum field theory lesson; matched on 'group', 'system', 'energy' |
| 4.2.1.1.b | Current, potential difference and resistance > Standard circuit diagram symbols | u16-19 Phasor diagrams | WRONG | Phasor diagrams (AC theory) for drawing circuit symbols; matched on 'diagram', 'circuit' |
| 4.2.1.2.a | Current, potential difference and resistance > Electrical charge and current | u15-09 Voltage and potential difference | WEAK | Voltage lesson for charge and current; a current lesson should exist and be preferred |
| 4.2.1.4.b | Current, potential difference and resistance > Resistors | u16-03 Ohm's law | RIGHT | Ohm's law for ohmic conductors |
| 4.2.1.4.f | Current, potential difference and resistance > Resistors | u16-05 Series and parallel circuits | WEAK | Series and parallel circuits mentions thermistors but is not about them |
| 4.2.4.2.d | Energy transfers > Energy transfers in everyday appliances | u15-09 Voltage and potential difference | WRONG | Voltage lesson for energy transfers in appliances |
| 4.3.1.1.c | Changes of state and the particle model > Density of materials | u45-02 Atomic bonding and crystal structure | WRONG | Crystal structure lesson for density of materials |
| 4.3.2.1.a | Internal energy and energy transfers > Internal energy | u22-18 Quantum molecular physics | WRONG | Quantum molecular physics for internal energy |
| 4.3.2.2.c | Internal energy and energy transfers > Temperature changes in a system and specific heat capacity | u12-04 Specific heat capacity | RIGHT | Specific heat capacity |
| 4.4.1.1.b | Atoms and isotopes > The structure of an atom | u21-01 Atomic structure | RIGHT | Atomic structure |
| 4.4.1.2.e | Atoms and isotopes > Mass number, atomic number and isotopes | u21-06 Electron configurations | WRONG | Electron configurations for isotopes |
| 4.4.2.1.e | Atoms and nuclear radiation > Radioactive decay and nuclear radiation | u23-09 Alpha, beta and gamma decay | RIGHT | Alpha, beta and gamma decay |
| 4.4.2.3.a | Atoms and nuclear radiation > Half-lives and the random nature of radioactive decay | u23-08 Radioactive decay | RIGHT | Radioactive decay covers half-life; the decay-chains lesson may fit better |
| 4.4.4.1.e | Nuclear fission and fusion > Nuclear fission | u46-08 Nuclear fission energy | RIGHT | Nuclear fission energy covers chain reactions |
| 4.5.1.1.a | Forces and their interactions > Scalar and vector quantities | u01-06 Scalar and vector quantities | RIGHT | Scalar and vector quantities |
| 4.5.1.2.c | Forces and their interactions > Contact and non-contact forces | u44-13 Scanning probe microscopy | WRONG | Scanning probe microscopy for contact and non-contact forces |
| 4.5.1.3.c | Forces and their interactions > Gravity | u23-05 Mass defect | WRONG | Mass defect for the unit of mass |
| 4.5.1.3.e | Forces and their interactions > Gravity | u04-11 Inertial and non-inertial frames | WEAK | Inertial frames for weight and mass; the lesson isn't about weight |
| 4.5.6.1.j | Forces and motion > Describing motion along a line | u11-11 Acoustic impedance | WRONG | Acoustic impedance for typical speeds |
| 4.5.6.1.m | Forces and motion > Describing motion along a line | u04-16 Circular motion | WEAK | Circular motion for velocity as a vector; position and velocity lessons fit better |
| 4.5.7.3.a | Momentum > Changes in momentum | u05-18 Centrifugal and Coriolis forces | WRONG | Centrifugal and Coriolis forces for changes in momentum |
| 4.6.1.1.a | Waves in air, fluids and solids > Transverse and longitudinal waves | u10-02 Transverse and longitudinal waves | RIGHT | Transverse and longitudinal waves |
| 4.6.1.5.c | Waves in air, fluids and solids > Waves for detection and exploration | u32-06 Earthquake waves | RIGHT | Earthquake waves for seismic waves |
| 4.6.1.5.d | Waves in air, fluids and solids > Waves for detection and exploration | u11-17 Sonar | RIGHT | Sonar |
| 4.6.2.1.e | Electromagnetic waves > Types of electromagnetic waves | u10-20 Coupled waves | WRONG | Coupled waves for the uses of electromagnetic waves |
| 4.6.2.5.a | Electromagnetic waves > Lenses | u19-05 Mirrors and image formation | WEAK | Mirrors and image formation for lenses |
| 4.6.3.2.a | Black body radiation > Perfect black bodies and radiation | u21-16 Atomic spectra | WRONG | Atomic spectra for black-body radiation |
| 4.7.2.2.b | The motor effect > Fleming's left-hand rule | u17-04 Magnetic forces on current-carrying wires | RIGHT | Magnetic forces on current-carrying wires covers Fleming's left-hand rule |
| 4.7.3.2.a | Induced potential, transformers and the National Grid (physics only) > Uses of the generator effect | u39-18 Random number generation | WRONG | Random number generation for the generator effect; matched on the word 'generator' |
| 4.8.1.3.b | Solar system; stability of orbital motions; satellites > Orbital motion, natural and artificial satellites | u07-13 Roche limits | WEAK | Roche limits for artificial satellites |
| 4.8.2.c | Space physics > Red-shift | u31-07 Big Bang cosmology | RIGHT | Big Bang cosmology |

## Review queue: the proposals that meet the triage filter

Calibration pass on the 15 proposals that meet the triage filter (title shares 2+ word stems with the section, no generic-term, low-share or reused-lesson flag). Tags are review-queue tags only: nothing here is a link, and none is written into the mapping store or LINKS. Every proposed lesson is a university-level lesson (its notes say Year 1, 2 or 3), so none can count as GCSE coverage.

Claude (AI), on the lesson's level tag, objectives and title, and the statement's section titles; the statement text is not in this checkout, 2026-12-24.

KEEP_PROPOSAL_UG_ONLY 10, REJECT 2, NEEDS_GCSE_LESSON 3.

- `KEEP_PROPOSAL_UG_ONLY`: right topic, but the only lesson is university-level: keep as a proposal, never as GCSE coverage
- `REJECT`: the proposed lesson does not teach the statement
- `NEEDS_GCSE_LESSON`: no lesson fits at the right level or scope: a GCSE-level lesson has to be written

| Statement | Proposed lesson | Level | Tag | Why | Better lesson | Hub |
|---|---|---|---|---|---|---|
| 4.1.1.1.b | u17-15 Energy stored in magnetic fields | Year 1 · Application | REJECT | Energy stored in magnetic fields is inductor energy; the statement is about energy stores in general |  |  |
| 4.3.2.2.c | u12-04 Specific heat capacity | Year 1 · Application | KEEP_PROPOSAL_UG_ONLY | Specific heat capacity and Q = mcΔT fit; Year 1 lesson that also covers cp against cV |  | also proposed for 4.3.2.3.c |
| 4.3.2.3.c | u12-04 Specific heat capacity | Year 1 · Application | REJECT | Matched on the section's words 'specific' and 'heat'; the statement is latent heat | u12-05 Latent heat (Year 1), which would be UG_ONLY |  |
| 4.4.2.3.d | u23-10 Decay chains and half-life | Year 2 · Application | NEEDS_GCSE_LESSON | Decay chains and radiometric dating (Year 2) go far past using half-life | u23-08 Radioactive decay (Year 2) is closer and still university-level |  |
| 4.4.4.1.d | u46-08 Nuclear fission energy | Year 3 · Application | NEEDS_GCSE_LESSON | Reactor engineering at Year 3 for a statement about what fission is | u23-14 Nuclear fission (Year 2) | u46-08 is proposed for all four of 4.4.4.1.d to g |
| 4.4.4.1.e | u23-16 Nuclear fission energy | Year 3 · Application | KEEP_PROPOSAL_UG_ONLY | Chain reactions fit; u46-08 does not |  | u46-08 is proposed for all four of 4.4.4.1.d to g |
| 4.4.4.1.f | u23-17 Nuclear fission energy | Year 3 · Application | KEEP_PROPOSAL_UG_ONLY | Reactor components and control fit; u46-08 is Year 3 and over-detailed |  | u46-08 is proposed for all four of 4.4.4.1.d to g |
| 4.4.4.1.g | u46-08 Nuclear fission energy | Year 3 · Application | NEEDS_GCSE_LESSON | A generic fission statement matched to a Year 3 lesson; the better Year 2 lessons are still university-level |  | u46-08 is proposed for all four of 4.4.4.1.d to g |
| 4.5.2.a | u04-18 Work and energy | Year 1 · Foundation | KEEP_PROPOSAL_UG_ONLY | Work and energy (Year 1 Foundation) covers work done by a force |  |  |
| 4.6.1.1.a | u10-02 Transverse and longitudinal waves | Year 1 · Foundation | KEEP_PROPOSAL_UG_ONLY | Transverse and longitudinal waves with examples |  | proposed for four statements overall |
| 4.6.1.1.d | u10-02 Transverse and longitudinal waves | Year 1 · Foundation | KEEP_PROPOSAL_UG_ONLY | Same lesson as 4.6.1.1.a; audit that one lesson isn't standing for the whole section |  | proposed for four statements overall |
| 4.6.2.6.a | u18-09 Visible light | Year 1 · Foundation | KEEP_PROPOSAL_UG_ONLY | Visible light: wavelength range and colours |  |  |
| 4.6.3.1.b | u14-11 Blackbody and greybody radiation | Year 1 · Foundation | KEEP_PROPOSAL_UG_ONLY | Blackbody and selective surfaces fit emission and absorption; the lesson goes further than GCSE needs |  |  |
| 4.7.1.2.b | u17-01 Magnetic fields | Year 1 · Foundation | KEEP_PROPOSAL_UG_ONLY | Magnetic fields and field lines |  | also proposed for 4.7.1.2.d |
| 4.7.1.2.d | u17-01 Magnetic fields | Year 1 · Foundation | KEEP_PROPOSAL_UG_ONLY | Same lesson as 4.7.1.2.b |  | also proposed for 4.7.1.2.b |

## All proposals

| Statement | Section | Proposed lesson | Level | Matched on | Share | Flags |
|---|---|---|---|---|---|---|
| 4.1.1.1.a | Energy changes in a system, and the ways energy is stored before and after such changes > Energy stores and systems | u13-23 Renormalisation group | Year 1 · Evaluation | group, system, energy | 0.66 | generic-terms, partial-only, no-title-overlap |
| 4.1.1.1.b | Energy changes in a system, and the ways energy is stored before and after such changes > Energy stores and systems | u17-15 Energy stored in magnetic fields | Year 1 · Application | stor, stored, energy | 0.54 | partial-only, title-overlap |
| 4.1.2.1.b | Conservation and dissipation of energy > Energy transfers in a system | u12-03 Heat and internal energy | Year 1 · Foundation | transfer, total, system, energy | 0.49 | generic-terms, partial-only |
| 4.1.2.1.e | Conservation and dissipation of energy > Energy transfers in a system | u14-01 Conduction | Year 1 · Foundation | rod, conduction, transfer, thermal, material | 0.5 | partial-only, no-title-overlap |
| 4.1.2.1.f | Conservation and dissipation of energy > Energy transfers in a system | u14-08 Thermal diffusivity | Year 1 · Application | thicknes, conductivity, thermal | 0.51 | partial-only, no-title-overlap |
| 4.1.2.1.g | Conservation and dissipation of energy > Energy transfers in a system | u14-08 Thermal diffusivity | Year 1 · Application | conductivity, thermal, definition | 1 | partial-only, no-title-overlap |
| 4.1.3.c | Energy > National and global energy resources | u32-04 Geothermal energy | Year 3 · Application | resourc, generation, heating, electricity, energy | 0.82 | partial-only |
| 4.2.1.1.a | Current, potential difference and resistance > Standard circuit diagram symbols | u16-19 Phasor diagrams | Year 1 · Application | diagram, circuit | 0.45 | generic-terms, partial-only |
| 4.2.1.1.b | Current, potential difference and resistance > Standard circuit diagram symbols | u16-19 Phasor diagrams | Year 1 · Application | draw, diagram, circuit | 1 | generic-terms, partial-only |
| 4.2.1.2.a | Current, potential difference and resistance > Electrical charge and current | u15-09 Voltage and potential difference | Year 1 · Foundation | difference, electrical, circuit, potential, charge, flow, current | 0.72 | lesson-reused, partial-only, title-overlap |
| 4.2.1.2.b | Current, potential difference and resistance > Electrical charge and current | u15-09 Voltage and potential difference | Year 1 · Foundation | electrical, charge, flow, current | 0.48 | lesson-reused, partial-only, title-overlap |
| 4.2.1.3.a | Current, potential difference and resistance > Current, resistance and potential difference | u15-09 Voltage and potential difference | Year 1 · Foundation | difference, component, acros, potential, current | 0.48 | lesson-reused, partial-only, title-overlap |
| 4.2.1.3.d | Current, potential difference and resistance > Current, resistance and potential difference | u16-05 Series and parallel circuits | Year 1 · Foundation | combination, resistor, sery, resistance, parallel, potential, current | 0.58 | lesson-reused, partial-only, no-title-overlap |
| 4.2.1.4.a | Current, potential difference and resistance > Resistors | u16-03 Ohm's law | Year 1 · Foundation | resistor, current, constant | 0.46 | generic-terms, lesson-reused, partial-only, no-title-overlap |
| 4.2.1.4.b | Current, potential difference and resistance > Resistors | u16-03 Ohm's law | Year 1 · Foundation | ohmic, resistor, conductor, proportional, resistance, acros, current, constant | 0.65 | lesson-reused, partial-only, no-title-overlap |
| 4.2.1.4.c | Current, potential difference and resistance > Resistors | u16-03 Ohm's law | Year 1 · Foundation | lamp, thermistor, diod, resistor, resistance, component, current, constant | 0.76 | lesson-reused, partial-only, no-title-overlap |
| 4.2.1.4.d | Current, potential difference and resistance > Resistors | u16-03 Ohm's law | Year 1 · Foundation | lamp, filament, resistor, resistance, temperature | 0.79 | lesson-reused, partial-only, no-title-overlap |
| 4.2.1.4.e | Current, potential difference and resistance > Resistors | u28-10 Diodes | Year 2 · Application | reverse, diode, direction, flow, current | 0.83 | partial-only, no-title-overlap |
| 4.2.1.4.f | Current, potential difference and resistance > Resistors | u16-05 Series and parallel circuits | Year 1 · Foundation | thermistor, decreas, increas, resistor, resistance | 0.89 | lesson-reused, partial-only, no-title-overlap |
| 4.2.1.4.g | Current, potential difference and resistance > Resistors | u16-05 Series and parallel circuits | Year 1 · Foundation | thermistor, resistor, circuit | 0.49 | lesson-reused, partial-only, no-title-overlap |
| 4.2.1.4.h | Current, potential difference and resistance > Resistors | u16-05 Series and parallel circuits | Year 1 · Foundation | ldr, decreas, increas, resistor, resistance | 0.77 | lesson-reused, partial-only, no-title-overlap |
| 4.2.1.4.i | Current, potential difference and resistance > Resistors | u16-05 Series and parallel circuits | Year 1 · Foundation | ldr, resistor, circuit | 0.42 | low-share, lesson-reused, partial-only, no-title-overlap |
| 4.2.1.4.RP4 | Current, potential difference and resistance > Resistors | u16-03 Ohm's law | Year 1 · Foundation | lamp, filament, diode, resistor, characteristic, constant, temperature | 0.49 | lesson-reused, partial-only, no-title-overlap |
| 4.2.2.a | Electricity > Series and parallel circuits | u16-05 Series and parallel circuits | Year 1 · Foundation | sery, parallel, circuit, component | 0.57 | lesson-reused, partial-only, title-overlap |
| 4.2.2.b | Electricity > Series and parallel circuits | u16-05 Series and parallel circuits | Year 1 · Foundation | sery, resistance, parallel, circuit, total, component, potential, current | 0.44 | low-share, lesson-reused, partial-only, title-overlap |
| 4.2.2.c | Electricity > Series and parallel circuits | u16-05 Series and parallel circuits | Year 1 · Foundation | smallest, resistor, sery, les, resistance, parallel, circuit, total | 0.5 | lesson-reused, partial-only, title-overlap |
| 4.2.3.1.b | Domestic uses and safety > Direct and alternating potential difference | u15-09 Voltage and potential difference | Year 1 · Foundation | difference, potential | 0.4 | generic-terms, low-share, lesson-reused, partial-only, title-overlap |
| 4.2.4.2.d | Energy transfers > Energy transfers in everyday appliances | u15-09 Voltage and potential difference | Year 1 · Foundation | circuit, charge, flow, energy | 0.79 | generic-terms, lesson-reused, partial-only, no-title-overlap |
| 4.3.1.1.c | Changes of state and the particle model > Density of materials | u45-02 Atomic bonding and crystal structure | Year 3 · Foundation | arrangement, atom, density | 0.47 | partial-only, no-title-overlap |
| 4.3.2.1.a | Internal energy and energy transfers > Internal energy | u22-18 Quantum molecular physics | Year 2 · Foundation | internal, molecul, atom, system, energy | 0.45 | partial-only, no-title-overlap |
| 4.3.2.1.b | Internal energy and energy transfers > Internal energy | u04-27 Systems of particles | Year 1 · Application | kinetic, internal, total, particl, system, energy | 0.63 | partial-only, no-title-overlap |
| 4.3.2.2.c | Internal energy and energy transfers > Temperature changes in a system and specific heat capacity | u12-04 Specific heat capacity | Year 1 · Application | substance, raise, specific, capacity, heat, temperature, energy | 0.52 | partial-only, title-overlap |
| 4.3.2.3.c | Internal energy and energy transfers > Changes of state and specific latent heat | u12-04 Specific heat capacity | Year 1 · Application | specific, capacity, heat | 0.59 | partial-only, title-overlap |
| 4.3.3.1.a | Particle model and pressure > Particle motion in gases | u12-01 Temperature and thermal equilibrium | Year 1 · Foundation | average, random, kinetic, gas, temperature, energy | 0.68 | partial-only, no-title-overlap |
| 4.3.3.1.b | Particle model and pressure > Particle motion in gases | u12-12 Isobaric and isochoric processes | Year 1 · Application | volume, pressure, gas, constant, temperature | 0.48 | partial-only, no-title-overlap |
| 4.3.3.1.c | Particle model and pressure > Particle motion in gases | u12-12 Isobaric and isochoric processes | Year 1 · Application | volume, relation, pressure, gas, constant, temperature | 0.59 | partial-only, no-title-overlap |
| 4.3.3.3.a | Particle model and pressure > Increasing the pressure of a gas | u12-03 Heat and internal energy | Year 1 · Foundation | transfer, work, energy | 0.74 | generic-terms, partial-only, no-title-overlap |
| 4.3.3.3.b | Particle model and pressure > Increasing the pressure of a gas | u12-12 Isobaric and isochoric processes | Year 1 · Application | internal, pressure, gas, work, temperature, energy | 0.73 | partial-only, no-title-overlap |
| 4.3.3.3.c | Particle model and pressure > Increasing the pressure of a gas | u12-09 Pressure-volume diagrams | Year 1 · Application | enclosed, pump, gas, work | 0.51 | partial-only |
| 4.4.1.1.a | Atoms and isotopes > The structure of an atom | u21-01 Atomic structure | Year 2 · Foundation | radiu, atom, structure | 0.45 | partial-only |
| 4.4.1.1.b | Atoms and isotopes > The structure of an atom | u21-01 Atomic structure | Year 2 · Foundation | positively, surrounded, nucleu, charged, atom, structure, electron | 0.52 | partial-only |
| 4.4.1.1.c | Atoms and isotopes > The structure of an atom | u21-01 Atomic structure | Year 2 · Foundation | nucleu, radiu, atom, structure, mas | 0.59 | partial-only |
| 4.4.1.2.c | Atoms and isotopes > Mass number, atomic number and isotopes | u23-02 Protons, neutrons and nucleons | Year 2 · Foundation | called, proton, neutron, mas | 0.71 | partial-only, no-title-overlap |
| 4.4.1.2.e | Atoms and isotopes > Mass number, atomic number and isotopes | u21-06 Electron configurations | Year 2 · Application | outer, ion, atom, electron | 0.54 | partial-only, no-title-overlap |
| 4.4.1.3.b | Atoms and isotopes > The development of the model of the atom (common content with chemistry) | u49-09 Discovery of radioactivity | Year 2 · Foundation | tiny, discovery, atom, model, electron | 0.42 | low-share, partial-only, no-title-overlap |
| 4.4.2.1.a | Atoms and nuclear radiation > Radioactive decay and nuclear radiation | u23-08 Radioactive decay | Year 2 · Application | unstable, radioactive, nucleu, random, stable, nuclei, decay, radiation | 0.59 | lesson-reused, partial-only, title-overlap |
| 4.4.2.1.b | Atoms and nuclear radiation > Radioactive decay and nuclear radiation | u23-08 Radioactive decay | Year 2 · Application | unstable, activity, radioactive, nuclei, decay, radiation | 0.83 | lesson-reused, partial-only, title-overlap |
| 4.4.2.1.c | Atoms and nuclear radiation > Radioactive decay and nuclear radiation | u49-09 Discovery of radioactivity | Year 2 · Foundation | becquerel, radioactive, decay, nuclear, radiation | 0.46 | partial-only |
| 4.4.2.1.e | Atoms and nuclear radiation > Radioactive decay and nuclear radiation | u23-09 Alpha, beta and gamma decay | Year 2 · Application | beta, alpha, helium, gamma, radioactive, nucleu, ray, decay | 0.44 | low-share, lesson-reused, partial-only |
| 4.4.2.1.f | Atoms and nuclear radiation > Radioactive decay and nuclear radiation | u23-09 Alpha, beta and gamma decay | Year 2 · Application | penetration, beta, alpha, gamma, radioactive, ray, decay, radiation | 0.52 | lesson-reused, partial-only |
| 4.4.2.2.a | Atoms and nuclear radiation > Nuclear equations | u23-09 Alpha, beta and gamma decay | Year 2 · Application | radioactive, decay | 0.44 | low-share, lesson-reused, partial-only, no-title-overlap |
| 4.4.2.2.c | Atoms and nuclear radiation > Nuclear equations | u23-09 Alpha, beta and gamma decay | Year 2 · Application | beta, nucleu, decay | 0.6 | lesson-reused, partial-only, no-title-overlap |
| 4.4.2.2.d | Atoms and nuclear radiation > Nuclear equations | u23-09 Alpha, beta and gamma decay | Year 2 · Application | gamma, nucleu, ray | 0.51 | lesson-reused, partial-only, no-title-overlap |
| 4.4.2.3.a | Atoms and nuclear radiation > Half-lives and the random nature of radioactive decay | u23-08 Radioactive decay | Year 2 · Application | half-liv, radioactive, random, decay | 1 | lesson-reused, partial-only, title-overlap |
| 4.4.2.3.c | Atoms and nuclear radiation > Half-lives and the random nature of radioactive decay | u23-08 Radioactive decay | Year 2 · Application | half-liv, half-life, radioactive, random, decay | 0.66 | lesson-reused, partial-only, title-overlap |
| 4.4.2.3.d | Atoms and nuclear radiation > Half-lives and the random nature of radioactive decay | u23-10 Decay chains and half-life | Year 2 · Application | isotope, half-liv, half-life, radioactive, decay | 0.83 | partial-only, title-overlap |
| 4.4.3.1.b | Hazards and uses of radioactive emissions and of background radiation > Background radiation | u44-19 Radiation measurement | Year 3 · Application | background, dose, radiation | 0.48 | partial-only |
| 4.4.3.1.c | Hazards and uses of radioactive emissions and of background radiation > Background radiation | u23-25 Nuclear waste and radiation safety | Year 2 · Evaluation | sievert, dose, radiation | 0.79 | partial-only |
| 4.4.3.1.e | Hazards and uses of radioactive emissions and of background radiation > Background radiation | u23-25 Nuclear waste and radiation safety | Year 2 · Evaluation | dose, radiation | 0.68 | generic-terms, partial-only |
| 4.4.3.2.a | Hazards and uses of radioactive emissions and of background radiation > Different half-lives of radioactive isotopes | u23-10 Decay chains and half-life | Year 2 · Application | half-liv, isotop, half-life, radioactive | 0.63 | partial-only |
| 4.4.4.1.a | Nuclear fission and fusion > Nuclear fission | u23-04 Nuclear binding energy | Year 2 · Application | splitting, fission, nucleu, nuclear | 0.47 | partial-only |
| 4.4.4.1.d | Nuclear fission and fusion > Nuclear fission | u46-08 Nuclear fission energy | Year 3 · Application | fission, nuclear, energy | 0.46 | partial-only, title-overlap |
| 4.4.4.1.e | Nuclear fission and fusion > Nuclear fission | u46-08 Nuclear fission energy | Year 3 · Application | fission, chain, reaction, nuclear, neutron | 0.72 | partial-only, title-overlap |
| 4.4.4.1.f | Nuclear fission and fusion > Nuclear fission | u46-08 Nuclear fission energy | Year 3 · Application | fission, released, reactor, controlled, chain, reaction, nuclear, control | 0.54 | partial-only, title-overlap |
| 4.4.4.1.g | Nuclear fission and fusion > Nuclear fission | u46-08 Nuclear fission energy | Year 3 · Application | fission, chain, reaction, nuclear | 0.45 | partial-only, title-overlap |
| 4.4.4.2.a | Nuclear fission and fusion > Nuclear fusion | u23-04 Nuclear binding energy | Year 2 · Application | nucleu, fusion, nuclei, nuclear, mas, light, energy | 0.46 | partial-only |
| 4.5.1.1.a | Forces and their interactions > Scalar and vector quantities | u01-06 Scalar and vector quantities | Year 1 · Foundation | scalar, magnitude, vector, quantity | 1 | lesson-reused, partial-only, title-overlap |
| 4.5.1.1.b | Forces and their interactions > Scalar and vector quantities | u01-06 Scalar and vector quantities | Year 1 · Foundation | scalar, magnitude, vector, direction, quantity | 0.64 | lesson-reused, partial-only, title-overlap |
| 4.5.1.1.c | Forces and their interactions > Scalar and vector quantities | u01-06 Scalar and vector quantities | Year 1 · Foundation | scalar, magnitude, vector, direction, quantity | 0.42 | low-share, lesson-reused, partial-only, title-overlap |
| 4.5.1.2.b | Forces and their interactions > Contact and non-contact forces | u04-13 Normal force and tension | Year 1 · Application | contact, tension, normal, forc, force | 0.56 | partial-only |
| 4.5.1.2.c | Forces and their interactions > Contact and non-contact forces | u44-13 Scanning probe microscopy | Year 3 · Application | non-contact, contact, forc, magnetic, force | 0.58 | partial-only, no-title-overlap |
| 4.5.1.2.e | Forces and their interactions > Contact and non-contact forces | u04-10 Newton's laws of motion | Year 1 · Foundation | pair, object, forc, force | 0.42 | generic-terms, low-share, lesson-reused, partial-only, no-title-overlap |
| 4.5.1.3.a | Forces and their interactions > Gravity | u07-02 Gravitational fields | Year 1 · Foundation | around, gravitational, earth, gravity, force, field | 0.41 | low-share, partial-only |
| 4.5.1.3.b | Forces and their interactions > Gravity | u07-02 Gravitational fields | Year 1 · Foundation | strength, gravitational, gravity, point, field | 0.52 | partial-only |
| 4.5.1.3.c | Forces and their interactions > Gravity | u23-05 Mass defect | Year 2 · Application | kilogram, calculation, value, per, mas | 0.42 | low-share, partial-only, no-title-overlap |
| 4.5.1.3.e | Forces and their interactions > Gravity | u04-11 Inertial and non-inertial frames | Year 1 · Application | weight, proportional, object, mas | 0.78 | partial-only, no-title-overlap |
| 4.5.1.4.c | Forces and their interactions > Resultant forces | u04-12 Free-body diagrams | Year 1 · Foundation | acting, isolated, diagram, body, object, forc, force | 0.42 | low-share, partial-only, no-title-overlap |
| 4.5.2.a | Forces > Work done and energy transfer | u04-18 Work and energy | Year 1 · Foundation | displacement, doe, object, force, work, energy | 0.57 | partial-only, title-overlap |
| 4.5.2.c | Forces > Work done and energy transfer | u12-03 Heat and internal energy | Year 1 · Foundation | joule, transfer, work, energy | 0.48 | generic-terms, partial-only |
| 4.5.3.c | Forces > Forces and elasticity | u09-08 Elastic energy | Year 1 · Application | spring, elastic, stored, potential, force, work, energy | 0.41 | low-share, partial-only |
| 4.5.3.RP6 | Forces > Forces and elasticity | u09-05 Hooke's law | Year 1 · Foundation | extension, spring, forc, force | 0.5 | partial-only, no-title-overlap |
| 4.5.4.a | Forces > Moments, levers and gears | u53-05 Biomechanics | Year 3 · Application | lever, forc, force, system | 0.45 | generic-terms, partial-only, no-title-overlap |
| 4.5.4.d | Forces > Moments, levers and gears | u05-10 Rotational equilibrium | Year 1 · Application | clockwise, pivot, anticlockwise, moment | 0.6 | partial-only, no-title-overlap |
| 4.5.5.1.a | Pressure and pressure differences in fluids > Pressure in a fluid | u08-18 Compressible and incompressible fluids | Year 1 · Application | liquid, fluid, pressure, gas | 1 | partial-only |
| 4.5.5.1.b | Pressure and pressure differences in fluids > Pressure in a fluid | u08-01 Density and pressure | Year 1 · Foundation | normal, fluid, pressure, surface, force | 0.54 | partial-only |
| 4.5.5.1.d | Pressure and pressure differences in fluids > Pressure in a fluid | u08-02 Hydrostatic equilibrium | Year 1 · Application | increas, height, fluid, pressure | 0.45 | partial-only, no-title-overlap |
| 4.5.5.1.e | Pressure and pressure differences in fluids > Pressure in a fluid | u08-05 Fluid statics | Year 1 · Application | depth, fluid, pressure | 0.47 | partial-only |
| 4.5.5.2.c | Pressure and pressure differences in fluids > Atmospheric pressure | u33-01 Atmospheric structure | Year 3 · Foundation | vary, height, atmospheric, atmosphere, earth | 0.71 | partial-only |
| 4.5.6.1.a | Forces and motion > Describing motion along a line | u01-06 Scalar and vector quantities | Year 1 · Foundation | scalar, direction, doe, quantity | 0.41 | low-share, lesson-reused, partial-only, no-title-overlap |
| 4.5.6.1.c | Forces and motion > Describing motion along a line | u04-02 Speed and velocity | Year 1 · Foundation | magnitude, displacement, direction, motion | 0.66 | partial-only, no-title-overlap |
| 4.5.6.1.d | Forces and motion > Describing motion along a line | u01-06 Scalar and vector quantities | Year 1 · Foundation | scalar, direction, doe, quantity | 0.61 | lesson-reused, partial-only, no-title-overlap |
| 4.5.6.1.e | Forces and motion > Describing motion along a line | u04-16 Circular motion | Year 1 · Application | constantly, moving, object, constant, motion, speed | 0.44 | low-share, lesson-reused, partial-only |
| 4.5.6.1.i | Forces and motion > Describing motion along a line | u07-12 Tidal forces | Year 1 · Application | varying, vary, object | 0.5 | partial-only |
| 4.5.6.1.j | Forces and motion > Describing motion along a line | u11-11 Acoustic impedance | Year 1 · Application | typical, air, sound, speed | 0.79 | partial-only, no-title-overlap |
| 4.5.6.1.k | Forces and motion > Describing motion along a line | u04-16 Circular motion | Year 1 · Application | object, motion, speed | 0.48 | generic-terms, lesson-reused, partial-only |
| 4.5.6.1.m | Forces and motion > Describing motion along a line | u04-16 Circular motion | Year 1 · Application | direction, quantity, object, velocity, motion, speed | 0.8 | lesson-reused, partial-only |
| 4.5.6.1.n | Forces and motion > Describing motion along a line | u04-01 Position, displacement, distance and time | Year 1 · Foundation | scalar, displacement, vector, distance, velocity, motion | 0.68 | lesson-reused, partial-only, no-title-overlap |
| 4.5.6.1.o | Forces and motion > Describing motion along a line | u04-16 Circular motion | Year 1 · Application | circle, velocity, constant, motion, speed | 0.52 | lesson-reused, partial-only |
| 4.5.6.1.p | Forces and motion > Describing motion along a line | u04-01 Position, displacement, distance and time | Year 1 · Foundation | travelled, graph, distance, object, motion | 0.45 | lesson-reused, partial-only, no-title-overlap |
| 4.5.6.1.q | Forces and motion > Describing motion along a line | u04-01 Position, displacement, distance and time | Year 1 · Foundation | graph, gradient, distance, object, motion | 0.64 | lesson-reused, partial-only, no-title-overlap |
| 4.5.6.1.t | Forces and motion > Describing motion along a line | u04-04 Motion in one dimension | Year 1 · Application | graph, along, distance, motion | 0.59 | partial-only |
| 4.5.6.1.w | Forces and motion > Describing motion along a line | u04-03 Acceleration | Year 1 · Foundation | graph, acceleration, gradient, object, velocity | 0.76 | lesson-reused, partial-only, no-title-overlap |
| 4.5.6.1.x | Forces and motion > Describing motion along a line | u04-01 Position, displacement, distance and time | Year 1 · Foundation | travelled, graph, displacement, distance, object, velocity, motion | 0.73 | lesson-reused, partial-only, no-title-overlap |
| 4.5.6.1.aa | Forces and motion > Describing motion along a line | u04-30 Terminal velocity | Year 1 · Application | accelerat, terminal, falling, fluid, zero, object, velocity, force | 0.45 | partial-only, no-title-overlap |
| 4.5.6.1.ab | Forces and motion > Describing motion along a line | u04-30 Terminal velocity | Year 1 · Application | terminal, reach, object, velocity, forc | 0.51 | partial-only, no-title-overlap |
| 4.5.6.2.b | Forces and motion > Forces, accelerations and Newton's Laws of motion | u04-29 Motion under resistive forces | Year 1 · Application | resistive, steady, newton, forc, motion, speed, law | 0.4 | low-share, partial-only, title-overlap |
| 4.5.6.2.c | Forces and motion > Forces, accelerations and Newton's Laws of motion | u04-03 Acceleration | Year 1 · Foundation | acceleration, newton, direction, object, velocity, force, speed, law | 0.52 | lesson-reused, partial-only |
| 4.5.6.2.d | Forces and motion > Forces, accelerations and Newton's Laws of motion | u04-16 Circular motion | Year 1 · Application | acceleration, direction, moving, object, velocity, chang, motion, speed | 0.68 | lesson-reused, partial-only |
| 4.5.6.2.f | Forces and motion > Forces, accelerations and Newton's Laws of motion | u07-01 Newton's law of universal gravitation | Year 1 · Foundation | inversely, proportional, newton, object, force, mas, law | 0.58 | partial-only |
| 4.5.6.2.RP7 | Forces and motion > Forces, accelerations and Newton's Laws of motion | u04-10 Newton's laws of motion | Year 1 · Foundation | acceleration, newton, object, forc, constant, force, motion, mas | 0.48 | lesson-reused, partial-only, title-overlap |
| 4.5.6.2.j | Forces and motion > Forces, accelerations and Newton's Laws of motion | u04-10 Newton's laws of motion | Year 1 · Foundation | opposite, acceleration, newton, equal, object, forc, motion, law | 0.48 | lesson-reused, partial-only, title-overlap |
| 4.5.6.2.k | Forces and motion > Forces, accelerations and Newton's Laws of motion | u07-08 Kepler's laws | Year 1 · Foundation | third, newton, motion, law | 0.49 | partial-only |
| 4.5.7.3.a | Momentum > Changes in momentum | u05-18 Centrifugal and Coriolis forces | Year 1 · Application | act, moving, object | 0.44 | low-share, partial-only, no-title-overlap |
| 4.5.7.3.b | Momentum > Changes in momentum | u04-10 Newton's laws of motion | Year 1 · Foundation | equal, chang, momentum, force | 0.59 | lesson-reused, partial-only, no-title-overlap |
| 4.6.1.1.a | Waves in air, fluids and solids > Transverse and longitudinal waves | u10-02 Transverse and longitudinal waves | Year 1 · Foundation | longitudinal, transverse, wav | 1 | partial-only, title-overlap |
| 4.6.1.1.b | Waves in air, fluids and solids > Transverse and longitudinal waves | u10-02 Transverse and longitudinal waves | Year 1 · Foundation | longitudinal, transverse, wave, wav | 0.4 | low-share, partial-only, title-overlap |
| 4.6.1.1.c | Waves in air, fluids and solids > Transverse and longitudinal waves | u11-01 Sound wave propagation | Year 1 · Foundation | rarefaction, longitudinal, compression, travelling, sound | 0.72 | partial-only, no-title-overlap |
| 4.6.1.1.d | Waves in air, fluids and solids > Transverse and longitudinal waves | u10-02 Transverse and longitudinal waves | Year 1 · Foundation | longitudinal, transverse, wav | 0.76 | partial-only, title-overlap |
| 4.6.1.1.e | Waves in air, fluids and solids > Transverse and longitudinal waves | u26-17 Gravitational waves | Year 2 · Foundation | rippl, transverse, itself, travel, wav | 0.44 | low-share, partial-only |
| 4.6.1.2.a | Waves in air, fluids and solids > Properties of waves | u10-01 Wave properties | Year 1 · Foundation | amplitude, period, wave, wavelength, wav, property, frequency | 0.87 | partial-only |
| 4.6.1.2.c | Waves in air, fluids and solids > Properties of waves | u10-10 Standing waves | Year 1 · Application | adjacent, distance, wave, wav, point | 0.67 | partial-only |
| 4.6.1.2.d | Waves in air, fluids and solids > Properties of waves | u10-01 Wave properties | Year 1 · Foundation | medium, period, wave, wav, property, frequency, point, speed | 0.42 | low-share, partial-only |
| 4.6.1.3.a | Waves in air, fluids and solids > Reflection of waves | u10-11 Reflection and transmission | Year 1 · Application | reflected, reflection, boundary | 0.63 | partial-only |
| 4.6.1.3.b | Waves in air, fluids and solids > Reflection of waves | u10-11 Reflection and transmission | Year 1 · Application | transmitted, reflection, boundary | 0.46 | partial-only |
| 4.6.1.3.d | Waves in air, fluids and solids > Reflection of waves | u41-13 Boundary conditions | Year 4 · Application | interfac, transmission, reflection, material | 0.71 | partial-only, no-title-overlap |
| 4.6.1.4.a | Waves in air, fluids and solids > Sound waves | u47-07 Sound propagation in structures | Year 3 · Application | solid, vibration, sound, travel, wav | 0.75 | partial-only |
| 4.6.1.4.d | Waves in air, fluids and solids > Sound waves | u11-15 Ultrasound | Year 1 · Application | khz, hearing, human, sound | 0.82 | partial-only, no-title-overlap |
| 4.6.1.5.c | Waves in air, fluids and solids > Waves for detection and exploration | u32-06 Earthquake waves | Year 3 · Application | p-wav, s-wav, seismic, earthquak, detection, cannot, solid, liquid | 0.5 | partial-only |
| 4.6.1.5.d | Waves in air, fluids and solids > Waves for detection and exploration | u11-17 Sonar | Year 1 · Application | echo, detect, depth, sound, water, object, wav, frequency | 0.64 | partial-only, no-title-overlap |
| 4.6.2.1.a | Electromagnetic waves > Types of electromagnetic waves | u18-01 Electromagnetic wave propagation | Year 1 · Foundation | transverse, electromagnetic, source, wav, energy | 0.61 | partial-only |
| 4.6.2.1.b | Electromagnetic waves > Types of electromagnetic waves | u18-05 Electromagnetic spectrum | Year 1 · Foundation | vacuum, spectrum, electromagnetic, travel, wav | 0.47 | partial-only |
| 4.6.2.1.c | Electromagnetic waves > Types of electromagnetic waves | u18-05 Electromagnetic spectrum | Year 1 · Foundation | gamma, radio, x-ray, visible, ray, spectrum, long, electromagnetic | 0.45 | partial-only |
| 4.6.2.1.d | Electromagnetic waves > Types of electromagnetic waves | u18-09 Visible light | Year 1 · Foundation | eye, detect, visible, light | 0.49 | partial-only, no-title-overlap |
| 4.6.2.1.e | Electromagnetic waves > Types of electromagnetic waves | u10-20 Coupled waves | Year 1 · Evaluation | transfer, exampl, wav, energy | 0.47 | generic-terms, partial-only |
| 4.6.2.2.a | Electromagnetic waves > Properties of electromagnetic waves 1 | u10-01 Wave properties | Year 1 · Foundation | refract, reflect, electromagnetic, wavelength, wav, property | 0.48 | partial-only |
| 4.6.2.2.d | Electromagnetic waves > Properties of electromagnetic waves 1 | u10-01 Wave properties | Year 1 · Foundation | medium, electromagnetic, travel, wave, wav, property, speed | 0.4 | low-share, partial-only |
| 4.6.2.3.a | Electromagnetic waves > Properties of electromagnetic waves 2 | u18-05 Electromagnetic spectrum | Year 1 · Foundation | produced, radio, electromagnetic, wav | 0.51 | partial-only |
| 4.6.2.5.a | Electromagnetic waves > Lenses | u19-05 Mirrors and image formation | Year 1 · Application | convex, concave, focal, focu, image, formation, imag, ray | 0.53 | partial-only, no-title-overlap |
| 4.6.2.5.b | Electromagnetic waves > Lenses | u19-05 Mirrors and image formation | Year 1 · Application | convex, concave, virtual, image, real | 0.66 | partial-only, no-title-overlap |
| 4.6.2.5.e | Electromagnetic waves > Lenses | u19-05 Mirrors and image formation | Year 1 · Application | convex, magnification, ray | 0.42 | low-share, partial-only, no-title-overlap |
| 4.6.2.6.a | Electromagnetic waves > Visible light | u18-09 Visible light | Year 1 · Foundation | narrow, visible, colour, band, wavelength, light | 0.77 | partial-only, title-overlap |
| 4.6.2.6.e | Electromagnetic waves > Visible light | u18-09 Visible light | Year 1 · Foundation | transparent, visible, object, light | 0.41 | low-share, partial-only, title-overlap |
| 4.6.3.1.a | Black body radiation > Emission and absorption of infrared radiation | u14-07 Wien's displacement law | Year 1 · Application | hotter, infrared, emission, body, object, temperature | 0.5 | partial-only, no-title-overlap |
| 4.6.3.1.b | Black body radiation > Emission and absorption of infrared radiation | u14-11 Blackbody and greybody radiation | Year 1 · Foundation | absorber, emitter, perfect, reflect, absorb, black, radiation | 0.51 | partial-only, title-overlap |
| 4.6.3.2.a | Black body radiation > Perfect black bodies and radiation | u21-16 Atomic spectra | Year 2 · Foundation | emit, emission, wavelength, depend, temperature | 0.47 | partial-only, no-title-overlap |
| 4.6.3.2.c | Black body radiation > Perfect black bodies and radiation | u21-16 Atomic spectra | Year 2 · Foundation | absorption, emission, earth, depend, temperature | 0.55 | partial-only, no-title-overlap |
| 4.6.3.2.d | Black body radiation > Perfect black bodies and radiation | u33-07 Atmospheric energy balance | Year 3 · Application | emitted, absorbed, balance, earth, radiation, temperature | 0.43 | low-share, partial-only, no-title-overlap |
| 4.6.3.2.e | Black body radiation > Perfect black bodies and radiation | u33-07 Atmospheric energy balance | Year 3 · Application | earth, surface, radiation, temperature | 0.46 | partial-only, no-title-overlap |
| 4.7.1.2.b | Permanent and induced magnetism, magnetic forces and fields > Magnetic fields | u17-01 Magnetic fields | Year 1 · Foundation | magnet, alway, magnetic, force, field | 0.63 | partial-only, title-overlap |
| 4.7.1.2.c | Permanent and induced magnetism, magnetic forces and fields > Magnetic fields | u45-15 Magnetic materials | Year 3 · Application | strongest, magnet, magnetic, field | 0.51 | partial-only |
| 4.7.1.2.d | Permanent and induced magnetism, magnetic forces and fields > Magnetic fields | u17-01 Magnetic fields | Year 1 · Foundation | north, pole, south, magnet, magnetic, force, field | 0.53 | partial-only, title-overlap |
| 4.7.1.2.e | Permanent and induced magnetism, magnetic forces and fields > Magnetic fields | u17-08 Magnetic dipoles | Year 1 · Application | bar, magnet, direction, magnetic, field | 0.41 | low-share, partial-only |
| 4.7.1.2.f | Permanent and induced magnetism, magnetic forces and fields > Magnetic fields | u17-08 Magnetic dipoles | Year 1 · Application | bar, showing, magnet, strength, direction, magnetic, field | 0.41 | low-share, partial-only |
| 4.7.2.1.a | The motor effect > Electromagnetism | u17-21 Electromagnets | Year 1 · Application | wire, around, strength, flow, magnetic, current, field | 0.58 | partial-only |
| 4.7.2.1.c | The motor effect > Electromagnetism | u17-21 Electromagnets | Year 1 · Application | electromagnet, iron, magnet, around, core, strength, magnetic, field | 0.52 | partial-only |
| 4.7.2.2.b | The motor effect > Fleming's left-hand rule | u17-04 Magnetic forces on current-carrying wires | Year 1 · Application | fleming, left-hand, rule, magnetic, current, force, field | 0.6 | partial-only, no-title-overlap |
| 4.7.2.3.a | The motor effect > Electric motors | u17-04 Magnetic forces on current-carrying wires | Year 1 · Application | motor, wire, electric, magnetic, current, field | 0.42 | low-share, partial-only, no-title-overlap |
| 4.7.2.3.b | The motor effect > Electric motors | u17-04 Magnetic forces on current-carrying wires | Year 1 · Application | motor, electric, magnetic, force, field | 0.46 | partial-only, no-title-overlap |
| 4.7.3.1.c | Induced potential, transformers and the National Grid (physics only) > Induced potential | u15-09 Voltage and potential difference | Year 1 · Foundation | difference, potential, current | 0.54 | generic-terms, lesson-reused, partial-only |
| 4.7.3.1.d | Induced potential, transformers and the National Grid (physics only) > Induced potential | u17-12 Lenz's law | Year 1 · Application | induced, direction, current | 0.61 | partial-only, no-title-overlap |
| 4.7.3.2.a | Induced potential, transformers and the National Grid (physics only) > Uses of the generator effect | u39-18 Random number generation | Year 3 · Foundation | generate, generator | 0.43 | low-share, partial-only |
| 4.8.1.1.a | Solar system; stability of orbital motions; satellites > Our solar system | u30-18 Planetary systems | Year 3 · Foundation | our, planet, around, orbit, solar, star, system | 0.42 | low-share, partial-only |
| 4.8.1.1.b | Solar system; stability of orbital motions; satellites > Our solar system | u30-18 Planetary systems | Year 3 · Foundation | our, solar, system | 0.49 | partial-only |
| 4.8.1.1.c | Solar system; stability of orbital motions; satellites > Our solar system | u30-22 Nebulae | Year 3 · Foundation | nebula, dust, cloud, gas | 0.4 | low-share, partial-only, no-title-overlap |
| 4.8.1.2.b | Solar system; stability of orbital motions; satellites > The life cycle of a star | u30-05 Nuclear fusion in stars | Year 3 · Application | massive, cycle, sun, star | 0.66 | partial-only, no-title-overlap |
| 4.8.1.2.c | Solar system; stability of orbital motions; satellites > The life cycle of a star | u30-05 Nuclear fusion in stars | Year 3 · Application | heavier, iron, cycle, fusion, element, star | 0.42 | low-share, partial-only, no-title-overlap |
| 4.8.1.2.d | Solar system; stability of orbital motions; satellites > The life cycle of a star | u30-13 Supernovae | Year 3 · Application | explosion, supernova, massive, element, star | 0.56 | partial-only, no-title-overlap |
| 4.8.1.2.e | Solar system; stability of orbital motions; satellites > The life cycle of a star | u30-05 Nuclear fusion in stars | Year 3 · Application | cycle, fusion, element, star | 0.65 | partial-only, no-title-overlap |
| 4.8.1.3.a | Solar system; stability of orbital motions; satellites > Orbital motion, natural and artificial satellites | u07-06 Orbital velocity | Year 1 · Application | circular, orbital, planet, orbit, gravity, force | 0.4 | low-share, partial-only |
| 4.8.1.3.b | Solar system; stability of orbital motions; satellites > Orbital motion, natural and artificial satellites | u07-13 Roche limits | Year 1 · Application | satellit, moon, planet | 0.41 | low-share, partial-only, no-title-overlap |
| 4.8.1.3.c | Solar system; stability of orbital motions; satellites > Orbital motion, natural and artificial satellites | u07-06 Orbital velocity | Year 1 · Application | circular, orbital, radiu, orbit, velocity, gravity, force, speed | 0.56 | partial-only |
| 4.8.2.b | Space physics > Red-shift | u31-07 Big Bang cosmology | Year 3 · Foundation | expanding, bang, big, evidence, universe, space, theory | 0.5 | partial-only, no-title-overlap |
| 4.8.2.c | Space physics > Red-shift | u31-07 Big Bang cosmology | Year 3 · Foundation | began, extremely, bang, big, dense, hot, universe, theory | 0.9 | partial-only, no-title-overlap |
