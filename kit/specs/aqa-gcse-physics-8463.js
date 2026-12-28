// AQA GCSE Physics (8463), mapped onto SciGradify Physics's lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the topic, group and point numbers and titles are the specification's own headings (facts), taken from
// the statement index kit/curriculum/maps/ is built on (version 1.1). The one-line description of each point is Gradify's own
// short summary written from the heading (wording: "paraphrased"), not AQA's wording, and has not been checked against AQA's
// published specification: set `verified` only once someone has checked every point against the current version.
// Not marked here: Higher tier only points. The headings do not say which points are Higher tier, so no tier option is offered
// and no point is hidden. Add the flags when someone has checked the specification. The only classification marked is
// "Physics only" (not in Combined Science), which the heading of 4.7.3 states.
// Which lessons teach a point comes only from the mapping store (kit/curriculum/maps/aqa-gcse-physics.json), through the generated
// LINKS (scripts/curriculum/spec-view.mjs). A point with no lessons is reported as "not yet covered by Gradify".
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-physics-8463.links.js";
const P = (id, title, text, { sep = false } = {}) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [sep && "sep"].filter(Boolean) };
};

export default {
  id: "aqa-gcse-physics-8463",
  framework: "aqa-gcse-physics",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Physics", code: "8463",
  title: "AQA GCSE Physics (8463)",
  course: "physics",
  url: "https://www.aqa.org.uk/subjects/physics/gcse/physics-8463/specification",
  version: "Headings as known to Gradify (first teaching 2016)",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Headings as known to Gradify (first teaching 2016)" },
  flags: {
    sep: { short: "Physics only", name: "In GCSE Physics, not Combined Science" },
  },
  options: [],
  topics: [
    { id: "4.1", title: "Energy", groups: [
      { id: "4.1.1", title: "Energy changes in a system, and the ways energy is stored before and after such changes", points: [
        P("4.1.1.1", "Energy stores and systems", "Describe the ways energy is stored in a system, and give examples of closed systems and changes in how energy is stored."),
        P("4.1.1.2", "Changes in energy", "Calculate changes in kinetic energy, gravitational potential energy and elastic potential energy."),
        P("4.1.1.3", "Energy changes in systems", "Calculate the energy needed to change the temperature of a substance using specific heat capacity, and describe how to measure it."),
        P("4.1.1.4", "Power", "Define power as the rate of energy transfer and calculate it from energy and time, or work done and time."),
      ] },
      { id: "4.1.2", title: "Conservation and dissipation of energy", points: [
        P("4.1.2.1", "Energy transfers in a system", "Explain that energy is conserved, and that useful energy is transferred while some is dissipated to the surroundings."),
        P("4.1.2.2", "Efficiency", "Calculate efficiency, and describe ways to reduce unwanted energy transfers such as lubrication and insulation."),
      ] },
      { id: "4.1.3", title: "National and global energy resources", points: [
        P("4.1.3", "National and global energy resources", "Compare the main energy resources, renewable and non-renewable, and describe how they are used for transport, electricity and heating."),
      ] },
    ] },
    { id: "4.2", title: "Electricity", groups: [
      { id: "4.2.1", title: "Current, potential difference and resistance", points: [
        P("4.2.1.1", "Standard circuit diagram symbols", "Recognise and draw the standard circuit symbols and circuits."),
        P("4.2.1.2", "Electrical charge and current", "Describe electric current as the flow of charge, and calculate charge from current and time."),
        P("4.2.1.3", "Current, resistance and potential difference", "Use the relationship between potential difference, current and resistance, and describe how to investigate it."),
        P("4.2.1.4", "Resistors", "Describe how resistance changes in a resistor, filament lamp, diode, thermistor and LDR, using their characteristics."),
      ] },
      { id: "4.2.2", title: "Series and parallel circuits", points: [
        P("4.2.2", "Series and parallel circuits", "Compare series and parallel circuits, and calculate current, potential difference and resistance in each."),
      ] },
      { id: "4.2.3", title: "Domestic uses and safety", points: [
        P("4.2.3.1", "Direct and alternating potential difference", "Describe the difference between direct and alternating potential difference, and the mains supply in the UK."),
        P("4.2.3.2", "Mains electricity", "Describe the live, neutral and earth wires of a mains plug, and why the live wire is dangerous."),
      ] },
      { id: "4.2.4", title: "Energy transfers", points: [
        P("4.2.4.1", "Power", "Calculate power from potential difference and current, and from current and resistance."),
        P("4.2.4.2", "Energy transfers in everyday appliances", "Calculate energy transferred by appliances from power and time, and from charge and potential difference."),
        P("4.2.4.3", "The National Grid", "Describe how the National Grid uses step-up and step-down transformers to transmit electricity efficiently."),
      ] },
      { id: "4.2.5", title: "Static electricity", points: [
        P("4.2.5.1", "Static charge", "Describe how insulating objects become charged by transferring electrons, and the forces between charged objects."),
        P("4.2.5.2", "Electric fields", "Describe the electric field around a charged object and how it explains forces and sparks."),
      ] },
    ] },
    { id: "4.3", title: "Particle model of matter", groups: [
      { id: "4.3.1", title: "Changes of state and the particle model", points: [
        P("4.3.1.1", "Density of materials", "Calculate density from mass and volume, and describe how to measure it for regular and irregular objects."),
        P("4.3.1.2", "Changes of state", "Explain changes of state as physical changes where mass is conserved, using the particle model."),
      ] },
      { id: "4.3.2", title: "Internal energy and energy transfers", points: [
        P("4.3.2.1", "Internal energy", "Describe internal energy as the total kinetic and potential energy of the particles in a system, and how heating changes it."),
        P("4.3.2.2", "Temperature changes in a system and specific heat capacity", "Use specific heat capacity to calculate the energy needed for a temperature change."),
        P("4.3.2.3", "Changes of state and specific latent heat", "Use specific latent heat to calculate the energy needed to change the state of a substance, and interpret heating and cooling graphs."),
      ] },
      { id: "4.3.3", title: "Particle model and pressure", points: [
        P("4.3.3.1", "Particle motion in gases", "Explain how the motion of gas particles relates to temperature."),
        P("4.3.3.2", "Pressure in gases", "Explain how gas particles produce pressure on the walls of a container."),
        P("4.3.3.3", "Increasing the pressure of a gas", "Explain how changing the volume or temperature of a gas changes its pressure, and how work done compresses a gas."),
      ] },
    ] },
    { id: "4.4", title: "Atomic structure", groups: [
      { id: "4.4.1", title: "Atoms and isotopes", points: [
        P("4.4.1.1", "The structure of an atom", "Describe the structure of an atom in terms of protons, neutrons and electrons, and its size compared with the nucleus."),
        P("4.4.1.2", "Mass number, atomic number and isotopes", "Use mass number and atomic number to describe isotopes and ions, and how atoms change when they gain or lose electrons."),
        P("4.4.1.3", "The development of the model of the atom (common content with chemistry)", "Describe how the model of the atom changed over time, and the experimental evidence behind each change."),
      ] },
      { id: "4.4.2", title: "Atoms and nuclear radiation", points: [
        P("4.4.2.1", "Radioactive decay and nuclear radiation", "Describe alpha, beta and gamma radiation, their ionising power, penetration and the way each is stopped."),
        P("4.4.2.2", "Nuclear equations", "Write nuclear equations for alpha and beta decay and describe what happens to the nucleus."),
        P("4.4.2.3", "Half-lives and the random nature of radioactive decay", "Describe radioactive decay as random, define half-life and use it in calculations and graphs."),
        P("4.4.2.4", "Radioactive contamination", "Compare irradiation and contamination by radioactive material, and the hazards of each."),
      ] },
      { id: "4.4.3", title: "Hazards and uses of radioactive emissions and of background radiation", points: [
        P("4.4.3.1", "Background radiation", "Describe sources of background radiation and how it is measured."),
        P("4.4.3.2", "Different half-lives of radioactive isotopes", "Explain how the half-life of an isotope affects the risk it poses and the uses it suits."),
        P("4.4.3.3", "Uses of nuclear radiation", "Describe uses of nuclear radiation in medicine and industry and how to weigh benefits against risks."),
      ] },
      { id: "4.4.4", title: "Nuclear fission and fusion", points: [
        P("4.4.4.1", "Nuclear fission", "Describe nuclear fission, chain reactions and how a nuclear reactor uses them."),
        P("4.4.4.2", "Nuclear fusion", "Describe nuclear fusion and why it is hard to achieve on Earth."),
      ] },
    ] },
    { id: "4.5", title: "Forces", groups: [
      { id: "4.5.1", title: "Forces and their interactions", points: [
        P("4.5.1.1", "Scalar and vector quantities", "Distinguish scalar quantities from vector quantities and represent vectors by arrows."),
        P("4.5.1.2", "Contact and non-contact forces", "Describe contact and non-contact forces and how forces arise from interactions between objects."),
        P("4.5.1.3", "Gravity", "Describe weight and gravitational field strength, and calculate weight from mass."),
        P("4.5.1.4", "Resultant forces", "Find the resultant of forces acting along a line, and resolve or combine forces using scale diagrams."),
      ] },
      { id: "4.5.2", title: "Work done and energy transfer", points: [
        P("4.5.2", "Work done and energy transfer", "Describe work done as energy transferred by a force, and calculate it from force and distance, including against friction."),
      ] },
      { id: "4.5.3", title: "Forces and elasticity", points: [
        P("4.5.3", "Forces and elasticity", "Describe how forces stretch, compress or bend objects, and use the relationship between force and extension for a spring."),
      ] },
      { id: "4.5.4", title: "Moments, levers and gears", points: [
        P("4.5.4", "Moments, levers and gears", "Describe moments, calculate them, and explain how levers and gears transmit rotational forces."),
      ] },
      { id: "4.5.5", title: "Pressure and pressure differences in fluids", points: [
        P("4.5.5.1", "Pressure in a fluid", "Describe how pressure acts in a fluid, and calculate pressure from force and area and in a liquid from density and depth."),
        P("4.5.5.2", "Atmospheric pressure", "Explain how atmospheric pressure changes with height and why objects float or sink."),
      ] },
      { id: "4.5.6", title: "Forces and motion", points: [
        P("4.5.6.1", "Describing motion along a line", "Describe motion using distance, displacement, speed, velocity and acceleration, and interpret distance-time and velocity-time graphs."),
        P("4.5.6.2", "Forces, accelerations and Newton's Laws of motion", "Apply Newton's three laws of motion, including resultant force, acceleration and inertia, and describe terminal velocity."),
        P("4.5.6.3", "Forces and braking", "Describe stopping distance, its parts, the factors that change it, and the energy transfers in braking."),
      ] },
      { id: "4.5.7", title: "Momentum", points: [
        P("4.5.7.1", "Momentum is a property of moving objects", "Describe momentum as mass multiplied by velocity."),
        P("4.5.7.2", "Conservation of momentum", "Use conservation of momentum to explain collisions and explosions."),
        P("4.5.7.3", "Changes in momentum", "Relate force to change in momentum and explain how safety features such as crumple zones reduce forces."),
      ] },
    ] },
    { id: "4.6", title: "Waves", groups: [
      { id: "4.6.1", title: "Waves in air, fluids and solids", points: [
        P("4.6.1.1", "Transverse and longitudinal waves", "Compare transverse and longitudinal waves and describe how each travels through a medium."),
        P("4.6.1.2", "Properties of waves", "Describe wave properties: amplitude, wavelength, frequency, period and wave speed, and use the wave equation."),
        P("4.6.1.3", "Reflection of waves", "Describe reflection, refraction and absorption of waves at boundaries, including ray diagrams."),
        P("4.6.1.4", "Sound waves", "Describe how sound waves travel, how they are heard, and how ultrasound is used."),
        P("4.6.1.5", "Waves for detection and exploration", "Describe how seismic waves and ultrasound are used to detect and explore structures that cannot be seen directly."),
      ] },
      { id: "4.6.2", title: "Electromagnetic waves", points: [
        P("4.6.2.1", "Types of electromagnetic waves", "Describe the electromagnetic spectrum, the order of its waves, and that they travel at the same speed in a vacuum."),
        P("4.6.2.2", "Properties of electromagnetic waves 1", "Describe how electromagnetic waves are reflected, refracted, absorbed and transmitted, and how this explains how they are used."),
        P("4.6.2.3", "Properties of electromagnetic waves 2", "Describe how radio waves are produced and detected, and how changes in atoms and nuclei produce other waves."),
        P("4.6.2.4", "Uses and applications of electromagnetic waves", "Describe uses of each type of electromagnetic wave and the hazards of ionising ones."),
        P("4.6.2.5", "Lenses", "Describe how convex and concave lenses form images, using ray diagrams and magnification."),
        P("4.6.2.6", "Visible light", "Explain colour, reflection, transmission and filters in terms of visible light."),
      ] },
      { id: "4.6.3", title: "Black body radiation", points: [
        P("4.6.3.1", "Emission and absorption of infrared radiation", "Describe how all objects emit and absorb infrared radiation, and how this changes with temperature."),
        P("4.6.3.2", "Perfect black bodies and radiation", "Describe perfect black bodies, and how the temperature of a body relates to the radiation it emits and absorbs, including the Earth."),
      ] },
    ] },
    { id: "4.7", title: "Magnetism and electromagnetism", groups: [
      { id: "4.7.1", title: "Permanent and induced magnetism, magnetic forces and fields", points: [
        P("4.7.1.1", "Poles of a magnet", "Describe the poles of a magnet and the forces between magnets, and the difference between permanent and induced magnets."),
        P("4.7.1.2", "Magnetic fields", "Describe magnetic fields around magnets and the Earth, and how to plot them."),
      ] },
      { id: "4.7.2", title: "The motor effect", points: [
        P("4.7.2.1", "Electromagnetism", "Describe the magnetic field around a current-carrying wire, a coil and a solenoid, and how to strengthen it."),
        P("4.7.2.2", "Fleming's left-hand rule", "Use Fleming's left-hand rule and calculate the force on a conductor in a magnetic field."),
        P("4.7.2.3", "Electric motors", "Explain how a simple electric motor works."),
        P("4.7.2.4", "Loudspeakers", "Explain how a loudspeaker and headphones use the motor effect."),
      ] },
      { id: "4.7.3", title: "Induced potential, transformers and the National Grid", points: [
        P("4.7.3.1", "Induced potential", "Describe how a potential difference is induced when a conductor moves in a magnetic field or the field changes.", { sep: true }),
        P("4.7.3.2", "Uses of the generator effect", "Describe how the generator effect is used in dynamos and alternators and interpret the potential difference they produce.", { sep: true }),
        P("4.7.3.3", "Microphones", "Explain how a microphone works.", { sep: true }),
        P("4.7.3.4", "Transformers", "Describe how transformers change potential difference, and use the transformer equation.", { sep: true }),
      ] },
    ] },
    { id: "4.8", title: "Space physics", groups: [
      { id: "4.8.1", title: "Solar system; stability of orbital motions; satellites", points: [
        P("4.8.1.1", "Our solar system", "Describe the Solar System, the Sun, planets, moons and other bodies, and how our understanding of it has changed."),
        P("4.8.1.2", "The life cycle of a star", "Describe the life cycle of a star from nebula to its end, and how elements are made."),
        P("4.8.1.3", "Orbital motion, natural and artificial satellites", "Explain orbital motion, why orbits are stable, and how natural and artificial satellites move."),
      ] },
      { id: "4.8.2", title: "Red-shift", points: [
        P("4.8.2", "Red-shift", "Describe red-shift, the Big Bang theory and evidence for it, including dark matter and dark energy as open questions."),
      ] },
    ] },
  ],
};
