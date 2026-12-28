// AQA A level Physics (7408), mapped onto SciGradify Physics's lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the topic, group and point numbers and titles are the specification's own headings (facts), taken from
// the statement index kit/curriculum/maps/ is built on (version 1.3). The one-line description of each point is Gradify's own
// short summary written from the heading (wording: "paraphrased"), not AQA's wording, and has not been checked against AQA's
// published specification: set `verified` only once someone has checked every point against the current version.
// Marked here: nothing. The headings do not say which points are A-level only (not in AS), or that topics 3.9 to 3.13 are options of
// which a student studies one. So neither an AS option nor an options choice is offered and no point is hidden. Add flags and
// options when someone has checked the specification.
// Which lessons teach a point comes only from the mapping store (kit/curriculum/maps/aqa-a-level-physics.json), through the generated
// LINKS (scripts/curriculum/spec-view.mjs). A point with no lessons is reported as "not yet covered by Gradify".
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-physics-7408.links.js";
const P = (id, title, text, { sep = false } = {}) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [sep && "sep"].filter(Boolean) };
};

export default {
  id: "aqa-a-level-physics-7408",
  framework: "aqa-a-level-physics",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Physics", code: "7408",
  title: "AQA A level Physics (7408)",
  course: "physics",
  url: "https://www.aqa.org.uk/subjects/physics/a-level/physics-7408/specification",
  version: "Headings as known to Gradify (first teaching 2015)",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Headings as known to Gradify (first teaching 2015)" },
  flags: {},
  options: [],
  topics: [
    { id: "3.1", title: "Measurements and their errors", groups: [
      { id: "3.1.1", title: "Use of SI units and their prefixes", points: [
        P("3.1.1", "Use of SI units and their prefixes", "Use SI base and derived units and their prefixes, and convert between units."),
      ] },
      { id: "3.1.2", title: "Limitation of physical measurements", points: [
        P("3.1.2", "Limitation of physical measurements", "Describe random and systematic errors, calculate absolute, fractional and percentage uncertainties, and show them on graphs."),
      ] },
      { id: "3.1.3", title: "Estimation of physical quantities", points: [
        P("3.1.3", "Estimation of physical quantities", "Make sensible estimates of physical quantities and use orders of magnitude."),
      ] },
    ] },
    { id: "3.2", title: "Particles and radiation", groups: [
      { id: "3.2.1", title: "Particles", points: [
        P("3.2.1.1", "Constituents of the atom", "Describe the atom's constituents, specific charge, and the strong nuclear force acting between nucleons."),
        P("3.2.1.2", "Stable and unstable nuclei", "Describe alpha and beta decay and how the nucleus changes, including the neutrino."),
        P("3.2.1.3", "Particles, antiparticles and photons", "Describe antiparticles, photons, and pair production and annihilation."),
        P("3.2.1.4", "Particle interactions", "Describe fundamental interactions and exchange particles, including the electromagnetic, weak and strong forces."),
        P("3.2.1.5", "Classification of particles", "Classify particles as hadrons (baryons and mesons) and leptons."),
        P("3.2.1.6", "Quarks and antiquarks", "Describe the quark model of hadrons and the quark changes in beta decay."),
        P("3.2.1.7", "Applications of conservation laws", "Apply conservation laws of charge, baryon number, lepton number and strangeness to particle interactions."),
      ] },
      { id: "3.2.2", title: "Electromagnetic radiation and quantum phenomena", points: [
        P("3.2.2.1", "The photoelectric effect", "Describe the photoelectric effect and use Einstein's equation, work function and threshold frequency."),
        P("3.2.2.2", "Collisions of electrons with atoms", "Describe how electrons collide with atoms, including ionisation and excitation, and fluorescent tubes."),
        P("3.2.2.3", "Energy levels and photon emission", "Explain line spectra using energy levels and photon emission, with the relationship between energy and frequency."),
        P("3.2.2.4", "Wave-particle duality", "Describe the de Broglie wavelength and electron diffraction as evidence for wave-particle duality."),
      ] },
    ] },
    { id: "3.3", title: "Waves", groups: [
      { id: "3.3.1", title: "Progressive and stationary waves", points: [
        P("3.3.1.1", "Progressive waves", "Describe progressive waves using displacement, amplitude, wavelength, frequency, phase and speed."),
        P("3.3.1.2", "Longitudinal and transverse waves", "Compare longitudinal and transverse waves and describe polarisation."),
        P("3.3.1.3", "Principle of superposition of waves and formation of stationary waves", "Describe superposition and the formation of stationary waves on strings and in pipes, including harmonics."),
      ] },
      { id: "3.3.2", title: "Refraction, diffraction and interference", points: [
        P("3.3.2.1", "Interference", "Describe interference, path difference and coherence, and Young's double-slit experiment."),
        P("3.3.2.2", "Diffraction", "Describe diffraction at a single slit and with a diffraction grating, and use the grating equation."),
        P("3.3.2.3", "Refraction at a plane surface", "Use the refractive index and Snell's law, total internal reflection and the critical angle."),
      ] },
    ] },
    { id: "3.4", title: "Mechanics and materials", groups: [
      { id: "3.4.1", title: "Force, energy and momentum", points: [
        P("3.4.1.1", "Scalars and vectors", "Distinguish scalars from vectors and resolve and combine vectors."),
        P("3.4.1.2", "Moments", "Describe moments, the principle of moments, and equilibrium of forces."),
        P("3.4.1.3", "Motion along a straight line", "Use the equations of uniform acceleration and interpret motion graphs."),
        P("3.4.1.4", "Projectile motion", "Analyse projectile motion by treating horizontal and vertical motion independently."),
        P("3.4.1.5", "Newton’s laws of motion", "Apply Newton's laws, including free-body diagrams, drag and terminal speed."),
        P("3.4.1.6", "Momentum", "Use momentum, impulse and conservation of momentum in collisions and explosions."),
        P("3.4.1.7", "Work, energy and power", "Calculate work done, kinetic and potential energy and power."),
        P("3.4.1.8", "Conservation of energy", "Apply conservation of energy and calculate efficiency."),
      ] },
      { id: "3.4.2", title: "Materials", points: [
        P("3.4.2.1", "Bulk properties of solids", "Describe density, Hooke's law, elastic and plastic behaviour, and stress-strain graphs."),
        P("3.4.2.2", "The Young modulus", "Define and use the Young modulus and measure it experimentally."),
      ] },
    ] },
    { id: "3.5", title: "Electricity", groups: [
      { id: "3.5.1", title: "Current electricity", points: [
        P("3.5.1.1", "Basics of electricity", "Use charge, current, potential difference, resistance, power and energy relationships."),
        P("3.5.1.2", "Current–voltage characteristics", "Describe current-voltage characteristics of ohmic conductors, filament lamps, diodes, thermistors and LDRs."),
        P("3.5.1.3", "Resistivity", "Use resistivity, and describe how temperature affects the resistance of metals and semiconductors and superconductivity."),
        P("3.5.1.4", "Circuits", "Analyse series and parallel circuits and conservation of charge and energy using Kirchhoff's laws."),
        P("3.5.1.5", "Potential divider", "Analyse potential divider circuits, including with a thermistor or LDR."),
        P("3.5.1.6", "Electromotive force and internal resistance", "Use e.m.f. and internal resistance and measure them experimentally."),
      ] },
    ] },
    { id: "3.6", title: "Further mechanics and thermal physics", groups: [
      { id: "3.6.1", title: "Periodic motion", points: [
        P("3.6.1.1", "Circular motion", "Describe circular motion, angular speed, and centripetal force and acceleration."),
        P("3.6.1.2", "Simple harmonic motion (SHM)", "Describe simple harmonic motion and use its equations, graphs and conditions."),
        P("3.6.1.3", "Simple harmonic systems", "Describe the mass-spring system and the simple pendulum as simple harmonic systems, with energy changes."),
        P("3.6.1.4", "Forced vibrations and resonance", "Describe free and forced vibrations, resonance and damping."),
      ] },
      { id: "3.6.2", title: "Thermal physics", points: [
        P("3.6.2.1", "Thermal energy transfer", "Describe thermal energy transfer using specific heat capacity and specific latent heat."),
        P("3.6.2.2", "Ideal gases", "Use the ideal gas laws and the equation of state, and the Avogadro constant."),
        P("3.6.2.3", "Molecular kinetic theory model", "Use the molecular kinetic theory model to explain gas pressure and temperature, including root mean square speed."),
      ] },
    ] },
    { id: "3.7", title: "Fields and their consequences", groups: [
      { id: "3.7.1", title: "Fields", points: [
        P("3.7.1", "Fields", "Describe force fields as ways to model action at a distance and use field lines."),
      ] },
      { id: "3.7.2", title: "Gravitational fields", points: [
        P("3.7.2.1", "Newton's law", "Use Newton's law of gravitation between point masses."),
        P("3.7.2.2", "Gravitational field strength", "Define and calculate gravitational field strength, including near Earth's surface."),
        P("3.7.2.3", "Gravitational potential", "Define and use gravitational potential and potential energy, and escape velocity."),
        P("3.7.2.4", "Orbits of planets and satellites", "Describe orbits of planets and satellites, Kepler's laws, geostationary orbits and energy in orbit."),
      ] },
      { id: "3.7.3", title: "Electric fields", points: [
        P("3.7.3.1", "Coulomb's law", "Use Coulomb's law for the force between point charges."),
        P("3.7.3.2", "Electric field strength", "Define and calculate electric field strength for point charges and uniform fields."),
        P("3.7.3.3", "Electric potential", "Define and use electric potential and potential energy, and compare with gravitational fields."),
      ] },
      { id: "3.7.4", title: "Capacitance", points: [
        P("3.7.4.1", "Capacitance", "Define capacitance and use C = Q/V, including capacitors in series and parallel."),
        P("3.7.4.2", "Parallel plate capacitor", "Describe the parallel plate capacitor and the effect of the dielectric and plate separation."),
        P("3.7.4.3", "Energy stored by a capacitor", "Calculate the energy stored in a capacitor from the area under a graph."),
        P("3.7.4.4", "Capacitor charge and discharge", "Describe and use the exponential charge and discharge of a capacitor, including time constant."),
      ] },
      { id: "3.7.5", title: "Magnetic fields", points: [
        P("3.7.5.1", "Magnetic flux density", "Define magnetic flux density and calculate the force on a current-carrying conductor."),
        P("3.7.5.2", "Moving charges in a magnetic field", "Calculate the force on moving charges in magnetic fields and describe circular paths, such as in cyclotrons."),
        P("3.7.5.3", "Magnetic flux and flux linkage", "Define magnetic flux and flux linkage."),
        P("3.7.5.4", "Electromagnetic induction", "Use Faraday's and Lenz's laws to describe and calculate induced e.m.f."),
        P("3.7.5.5", "Alternating currents", "Describe alternating currents, root mean square values and use of the oscilloscope."),
        P("3.7.5.6", "The operation of a transformer", "Describe the operation of a transformer, the transformer equation and energy losses."),
      ] },
    ] },
    { id: "3.8", title: "Nuclear physics", groups: [
      { id: "3.8.1", title: "Radioactivity", points: [
        P("3.8.1.1", "Rutherford scattering", "Describe Rutherford scattering and what it showed about the nucleus."),
        P("3.8.1.2", "α, β and γ radiation", "Compare alpha, beta and gamma radiation, their penetration, ionisation and absorption."),
        P("3.8.1.3", "Radioactive decay", "Describe radioactive decay, the decay constant, activity and half-life, including graphs and calculations."),
        P("3.8.1.4", "Nuclear instability", "Describe nuclear stability using N-Z graphs and decay modes."),
        P("3.8.1.5", "Nuclear radius", "Estimate nuclear radius from closest approach and electron diffraction, and relate it to nucleon number."),
        P("3.8.1.6", "Mass and energy", "Use mass defect, binding energy and the binding energy per nucleon curve, and E = mc2."),
        P("3.8.1.7", "Induced fission", "Describe induced fission, chain reactions and the parts and safety of a nuclear reactor, and fusion."),
        P("3.8.1.8", "Safety aspects", "Describe the safety aspects of using radioactive materials, including shielding and exposure."),
      ] },
    ] },
    { id: "3.9", title: "Astrophysics", groups: [
      { id: "3.9.1", title: "Telescopes", points: [
        P("3.9.1.1", "Astronomical telescope consisting of two converging lenses", "Describe the astronomical refracting telescope, its ray diagram, angular magnification and focal lengths."),
        P("3.9.1.2", "Reflecting telescopes", "Describe reflecting telescopes, including the Cassegrain arrangement, and compare them with refractors."),
        P("3.9.1.3", "Single dish radio telescopes, I-R, U-V and X-ray telescopes", "Describe radio, infrared, ultraviolet and X-ray telescopes, and compare them with optical ones."),
        P("3.9.1.4", "Advantages of large diameter telescopes", "Explain the advantages of large-diameter telescopes: collecting power and resolving power (Rayleigh criterion)."),
      ] },
      { id: "3.9.2", title: "Classification of stars", points: [
        P("3.9.2.1", "Classification by luminosity", "Classify stars by luminosity, apparent magnitude and the inverse square law."),
        P("3.9.2.2", "Absolute magnitude, M", "Define absolute magnitude and use it with parsecs and distance."),
        P("3.9.2.3", "Classification by temperature, black-body radiation", "Classify stars by temperature, using Wien's law and Stefan's law."),
        P("3.9.2.4", "Principles of the use of stellar spectral classes", "Use stellar spectral classes and spectra to identify the composition and temperature of stars."),
        P("3.9.2.5", "The Hertzsprung-Russell (HR) diagram", "Describe the Hertzsprung-Russell diagram and the life cycle of stars."),
        P("3.9.2.6", "Supernovae, neutron stars and black holes", "Describe supernovae, neutron stars and black holes, and the Schwarzschild radius."),
      ] },
      { id: "3.9.3", title: "Cosmology", points: [
        P("3.9.3.1", "Doppler effect", "Use the Doppler effect to measure the speed of a source and describe red-shift."),
        P("3.9.3.2", "Hubble's law", "Use Hubble's law, the Big Bang theory and the age and fate of the universe."),
        P("3.9.3.3", "Quasars", "Describe quasars and what their properties tell us."),
        P("3.9.3.4", "Detection of exoplanets", "Describe methods of detecting exoplanets, and the conditions needed for life."),
      ] },
    ] },
    { id: "3.10", title: "Medical physics", groups: [
      { id: "3.10.1", title: "Physics of the eye", points: [
        P("3.10.1.1", "Physics of vision", "Describe the eye as an optical refracting system, its sensitivity and spatial resolution, and the roles of rods and cones."),
        P("3.10.1.2", "Defects of vision and their correction using lenses", "Describe defects of vision and how they are corrected using lenses, with lens power calculations."),
      ] },
      { id: "3.10.2", title: "Physics of the ear", points: [
        P("3.10.2.1", "Ear as a sound detection system", "Describe the simple structure of the ear as a sound detection system and how sound is transmitted."),
        P("3.10.2.2", "Sensitivity and frequency response", "Describe the sensitivity and frequency response of the ear."),
        P("3.10.2.3", "Defects of hearing", "Describe defects of hearing and hearing aids."),
      ] },
      { id: "3.10.3", title: "Biological measurement", points: [
        P("3.10.3.1", "Simple ECG machines and the normal ECG waveform", "Describe a simple ECG machine and the normal ECG waveform."),
      ] },
      { id: "3.10.4", title: "Non-ionising imaging", points: [
        P("3.10.4.1", "Ultrasound imaging", "Describe ultrasound imaging using the piezoelectric effect, A-scans and B-scans."),
        P("3.10.4.2", "Fibre optics and endoscopy", "Describe fibre optics, their use in endoscopy, and the advantages and limitations."),
        P("3.10.4.3", "Magnetic resonance (MR) scanner", "Describe how a magnetic resonance scanner produces an image, using protons and radio-frequency pulses."),
      ] },
      { id: "3.10.5", title: "X-ray imaging", points: [
        P("3.10.5.1", "The physics of diagnostic X-rays", "Describe how diagnostic X-rays are produced and their properties."),
        P("3.10.5.2", "Image detection and enhancement", "Describe how X-ray images are detected and enhanced, including contrast media."),
        P("3.10.5.3", "Absorption of X-rays", "Describe the absorption of X-rays and attenuation coefficients."),
        P("3.10.5.4", "CT scanner", "Describe how a CT scanner builds up an image."),
      ] },
      { id: "3.10.6", title: "Radionuclide imaging and therapy", points: [
        P("3.10.6.1", "Imaging techniques", "Describe radionuclide imaging techniques and tracers such as technetium-99m."),
        P("3.10.6.2", "Half-life", "Describe physical, biological and effective half-life."),
        P("3.10.6.3", "Gamma camera", "Describe how a gamma camera works."),
        P("3.10.6.4", "Use of high-energy X-rays", "Describe the use of high-energy X-rays in radiotherapy."),
        P("3.10.6.5", "Use of radioactive implants", "Describe the use of radioactive implants."),
        P("3.10.6.6", "Imaging comparisons", "Compare imaging techniques in terms of risks, benefits and quality."),
      ] },
    ] },
    { id: "3.11", title: "Engineering physics", groups: [
      { id: "3.11.1", title: "Rotational dynamics", points: [
        P("3.11.1.1", "Concept of moment of inertia", "Define moment of inertia and calculate it for simple shapes."),
        P("3.11.1.2", "Rotational kinetic energy", "Calculate rotational kinetic energy, such as in a flywheel."),
        P("3.11.1.3", "Rotational motion", "Use the equations of rotational motion with constant angular acceleration."),
        P("3.11.1.4", "Torque and angular acceleration", "Define torque and relate it to angular acceleration."),
        P("3.11.1.5", "Angular momentum", "Define angular momentum and use its conservation, including angular impulse."),
        P("3.11.1.6", "Work and power", "Calculate work done and power in rotational systems."),
      ] },
      { id: "3.11.2", title: "Thermodynamics and engines", points: [
        P("3.11.2.1", "First law of thermodynamics", "State and use the first law of thermodynamics."),
        P("3.11.2.2", "Non-flow processes", "Describe isothermal, adiabatic, constant-pressure and constant-volume changes in non-flow processes."),
        P("3.11.2.3", "The p–V diagram", "Use p-V diagrams to find work done and describe cycles."),
        P("3.11.2.4", "Engine cycles", "Describe engine cycles, indicator diagrams and efficiency, including the Otto and diesel cycles."),
        P("3.11.2.5", "Second Law and engines", "State the second law of thermodynamics and calculate maximum theoretical efficiency."),
        P("3.11.2.6", "Reversed heat engines", "Describe reversed heat engines, refrigerators and heat pumps, and their coefficient of performance."),
      ] },
    ] },
    { id: "3.12", title: "Turning points in physics", groups: [
      { id: "3.12.1", title: "The discovery of the electron", points: [
        P("3.12.1.1", "Cathode rays", "Describe cathode rays and the experiments that showed their properties."),
        P("3.12.1.2", "Thermionic emission of electrons", "Describe thermionic emission and the electron gun."),
        P("3.12.1.3", "Specific charge of the electron", "Describe and use the specific charge of the electron, and how it was measured."),
        P("3.12.1.4", "Principle of Millikan’s determination of the electronic charge, e", "Describe the principle of Millikan's experiment and what it showed about charge."),
      ] },
      { id: "3.12.2", title: "Wave-particle duality", points: [
        P("3.12.2.1", "Newton’s corpuscular theory of light", "Describe Newton's corpuscular theory of light and how it explained reflection and refraction."),
        P("3.12.2.2", "Significance of Young’s double slits experiment", "Describe the significance of Young's double-slit experiment for the wave theory of light."),
        P("3.12.2.3", "Electromagnetic waves", "Describe how Maxwell's work showed that light is an electromagnetic wave."),
        P("3.12.2.4", "The discovery of photoelectricity", "Describe the discovery of photoelectricity and why it challenged wave theory."),
        P("3.12.2.5", "Wave–particle duality", "Describe wave-particle duality and the de Broglie hypothesis."),
        P("3.12.2.6", "Electron microscopes", "Describe how electron microscopes work, including the transmission and scanning tunnelling kinds."),
      ] },
      { id: "3.12.3", title: "Special relativity", points: [
        P("3.12.3.1", "The Michelson-Morley experiment", "Describe the Michelson-Morley experiment and its significance."),
        P("3.12.3.2", "Einstein’s theory of special relativity", "Describe Einstein's postulates of special relativity and their consequences."),
        P("3.12.3.3", "Time dilation", "Describe time dilation and use the equation, including muon evidence."),
        P("3.12.3.4", "Length contraction", "Describe length contraction and use the equation."),
        P("3.12.3.5", "Mass and energy", "Describe the relationship between mass and energy and relativistic effects at high speed."),
      ] },
    ] },
    { id: "3.13", title: "Electronics", groups: [
      { id: "3.13.1", title: "Discrete semiconductor devices", points: [
        P("3.13.1.1", "MOSFET (metal-oxide semiconducting field-effect transistor)", "Describe how a MOSFET works and its use as a switch."),
        P("3.13.1.2", "Zener diode", "Describe the Zener diode and its use in voltage regulation."),
        P("3.13.1.3", "Photodiode", "Describe the photodiode and its uses."),
        P("3.13.1.4", "Hall effect sensor", "Describe the Hall effect sensor and its uses."),
      ] },
      { id: "3.13.2", title: "Analogue and digital signals", points: [
        P("3.13.2.1", "Difference between analogue and digital signals", "Explain the difference between analogue and digital signals, and why digital is less affected by noise."),
      ] },
      { id: "3.13.3", title: "Analogue signal processing", points: [
        P("3.13.3.1", "LC resonance filters", "Describe LC resonance filters and their use in tuning."),
        P("3.13.3.2", "The ideal operational amplifier", "Describe the properties of the ideal operational amplifier, including gain, input and output resistance."),
      ] },
      { id: "3.13.4", title: "Operational amplifier in:", points: [
        P("3.13.4.1", "inverting amplifier configuration", "Analyse an operational amplifier in the inverting configuration."),
        P("3.13.4.2", "non-inverting amplifier configuration", "Analyse an operational amplifier in the non-inverting configuration."),
        P("3.13.4.3", "summing amplifier configuration", "Analyse an operational amplifier in the summing configuration."),
        P("3.13.4.4", "Real operational amplifiers", "Describe the limitations of real operational amplifiers, such as finite bandwidth and slew rate."),
      ] },
      { id: "3.13.5", title: "Digital signal processing", points: [
        P("3.13.5.1", "Combinational logic", "Use combinational logic gates and truth tables to design simple circuits."),
        P("3.13.5.2", "Sequential logic", "Describe sequential logic, flip-flops, counters and registers."),
        P("3.13.5.3", "Astables", "Describe astable circuits and their timing."),
      ] },
      { id: "3.13.6", title: "Data communication systems", points: [
        P("3.13.6.1", "Principles of communication systems", "Describe the principles of communication systems, including signals, noise and bandwidth."),
        P("3.13.6.2", "Transmission media", "Compare transmission media such as wires, optical fibres and radio."),
        P("3.13.6.3", "Time-division multiplexing", "Describe time-division multiplexing and its use."),
        P("3.13.6.4", "Amplitude (AM) and frequency modulation (FM) techniques", "Describe amplitude and frequency modulation, and compare them."),
      ] },
    ] },
  ],
};
