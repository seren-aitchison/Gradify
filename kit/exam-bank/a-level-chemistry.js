// AQA A-level Chemistry 7405: original questions by Gradify (format: parse.js). Not from the board's papers.
export default `
## 1 Atomic structure and amount of substance
4 | Describe how ions are formed, accelerated and detected in a time of flight mass spectrometer using electrospray. | Dissolved sample sprayed through a charged needle gaining a proton; accelerated by electric field; drift; detected by current at detector. | each molecule gains a proton ; ions accelerated by an electric field to the same kinetic energy ; lighter ions travel faster through the drift region ; ions gain electrons at the detector producing a current | Follow one ion.
why: Ions of different mass get the same kinetic energy, so lighter ones arrive first.
3 | Calculate the volume in dm³ of 0.20 mol of gas at 298 K and 100 kPa. (R = 8.31) | 4.95 dm³ | V = nRT ÷ p ; p = 100 000 Pa ; 4.95 dm³ | Use SI units. | = 0.2*8.31*298/100000*1000 ~ 4.95
why: V = nRT ÷ p = 0.20 × 8.31 × 298 ÷ 100 000 m³, then × 1000 for dm³.
3 | 25.0 cm³ of NaOH needs 20.0 cm³ of 0.100 mol/dm³ HCl. Calculate the NaOH concentration. | 0.080 mol/dm³ | moles HCl = 0.00200 ; ratio 1:1 ; 0.0800 mol/dm³ | Moles of the known first. | = 0.1*20/25 ~ 0.08
why: Moles of HCl are 0.002, ratio 1 to 1, divided by 0.025 dm³.
2 | Explain why the first ionisation energy of aluminium is lower than that of magnesium. | The electron removed is in 3p, higher in energy than 3s. | outer electron of Al is in 3p ; 3p is higher in energy so easier to remove | Write the configurations.
why: The 3p electron is further out and shielded by 3s, so less energy removes it despite the extra proton.
fig: table | Isotope, Abundance (%) / 24, 78.99 / 25, 10.00 / 26, 11.01
2 | Calculate the relative atomic mass of magnesium from this mass spectrum data, to 2 decimal places. | 24.32 | multiply each mass by its abundance and add ; 24.32 | Divide by 100. | = (24*78.99+25*10+26*11.01)/100 ~ 24.32
why: Multiply each mass by its abundance, add and divide by the total abundance.
## 2 Bonding and energetics
3 | State and explain the shape and bond angle of ammonia. | Pyramidal, 107°: three bond pairs and one lone pair. | pyramidal (trigonal pyramidal) ; 107 degrees ; lone pair repels more than bond pairs | Count electron pairs.
why: Four electron pairs would give 109.5°, and lone pair repulsion closes it to 107°.
3 | Explain why water has a higher boiling point than hydrogen sulfide. | Hydrogen bonding between water molecules. | water has hydrogen bonds ; hydrogen sulfide has only weaker dipole and van der Waals forces ; more energy needed to overcome hydrogen bonds | Name the forces.
why: Hydrogen bonds need H bonded to N, O or F; hydrogen sulfide has only weaker forces.
3 | 100 g of water warms by 12.0 K when 0.010 mol of fuel burns. Calculate the enthalpy of combustion in kJ/mol. (c = 4.18) | −502 kJ/mol | q = 100 × 4.18 × 12.0 = 5016 J ; divide by 0.010 mol ; −502 kJ/mol | Sign matters. | = -100*4.18*12/0.01/1000 ~ -501.6
why: q = mcΔT = 100 × 4.18 × 12 = 5016 J, divided by 0.010 mol, negative as heat is given out.
2 | State Hess's law. | Enthalpy change is independent of route. | enthalpy change of a reaction ; is independent of the route taken | Start and end states.
why: It follows from conservation of energy and lets unmeasurable changes be calculated from cycles.
fig: table | Bond, Enthalpy (kJ/mol) / H–H, 436 / Cl–Cl, 242 / H–Cl, 431
3 | Calculate ΔH for H₂ + Cl₂ → 2HCl. | −184 kJ/mol | bonds broken 678 ; bonds made 862 ; −184 kJ/mol | Broken minus made. | = 436+242-2*431 ~ -184
why: Bonds broken minus bonds made gives the value: more energy is released than taken in.
## 3 Kinetics, equilibria and redox
3 | Explain the effect of increasing pressure on the yield of ammonia in N2 + 3H2 ⇌ 2NH3. | Yield rises: fewer gas moles on the right. | equilibrium shifts to the right ; to oppose the increase in pressure ; because there are fewer moles of gas on the product side | Count gas moles.
why: The system reduces the pressure by favouring the side with fewer moles.
3 | For H2 + I2 ⇌ 2HI at equilibrium [H2] = 0.20, [I2] = 0.20, [HI] = 1.4 mol/dm³. Calculate Kc. | 49 | Kc = [HI]² ÷ ([H2][I2]) ; 1.96 ÷ 0.040 ; 49 | Square the HI. | = 1.4*1.4/(0.2*0.2) ~ 49
why: Kc = [HI]² ÷ ([H₂][I₂]) = 1.96 ÷ 0.04 = 49, with no units.
2 | Give the oxidation state of manganese in MnO4⁻ and of sulfur in SO2. | +7 and +4 | manganese +7 ; sulfur +4 | Oxygen is −2.
why: Oxygen is −2 each, so the other atom balances the overall charge.
3 | A reaction is second order in A. State how the rate changes if [A] is tripled and why. | Nine times faster, rate ∝ [A]². | rate is proportional to the square of [A] ; 3² ; nine times | Use the order as a power. | = 3*3 ~ 9
why: Rate depends on the concentration squared, so 3² = 9.
fig: line | Time (s) | Concentration of A (mol/dm³) | A: 0,0.8 50,0.4 100,0.2 150,0.1
3 | Use the graph to find two half-lives and deduce the order with respect to A. | Half-life constant at 50 s so first order. | first half-life 50 s ; second half-life also 50 s ; constant half-life means first order | Halve 0.8, then 0.4.
why: Successive half-lives that stay equal show first order; if they lengthen it is second order.
## 4 Physical chemistry
3 | Calculate the pH of 0.050 mol/dm³ HCl. | 1.30 | HCl is fully dissociated so [H+] = 0.050 ; pH = −log10[H+] ; 1.30 | Use two decimal places. | = -log10(0.05) ~ 1.30
why: HCl is strong, so [H⁺] = 0.050 and pH = −log₁₀ of it.
4 | Calculate the pH of 0.10 mol/dm³ ethanoic acid, Ka = 1.74 × 10⁻⁵. | 2.88 | [H+]² = Ka × [HA] ; [H+] = 1.32 × 10⁻³ ; pH = −log10[H+] ; 2.88 | Assume little dissociation. | = -log10(sqrt(1.74e-5*0.1)) ~ 2.88
why: [H⁺] = √(Ka × c) for a weak acid, then take −log₁₀.
3 | ΔH = +178 kJ/mol and ΔS = +161 J/K/mol. Calculate the minimum temperature for feasibility. | 1106 K | feasible when ΔG = 0 so T = ΔH ÷ ΔS ; convert ΔH to J ; 1106 K | Match the units. | = 178000/161 ~ 1106
why: Feasible when ΔG = 0, so T = ΔH ÷ ΔS with both in J: 178 000 ÷ 161.
3 | A cell has half-cells Zn²⁺/Zn (−0.76 V) and Cu²⁺/Cu (+0.34 V). Calculate the EMF and name what is oxidised. | 1.10 V; zinc | EMF = 0.34 − (−0.76) ; 1.10 V ; zinc is oxidised | More negative is oxidised. | = 0.34-(-0.76) ~ 1.10
why: EMF is the positive value minus the negative: 0.34 − (−0.76). The more negative electrode is oxidised.
fig: line | Volume of NaOH (cm³) | pH | Titration: 0,3 10,4.5 20,5.5 24,6.5 25,9 26,11 35,12
3 | Identify the end point volume, the type of acid and a suitable indicator. | 25 cm³; weak; phenolphthalein. | 25 cm³ ; weak acid as the equivalence pH is above 7 ; phenolphthalein | Where is the jump?
why: The equivalence jump sits above pH 7, which points to a weak acid with a strong base and so phenolphthalein.
## 5 Inorganic chemistry
3 | Explain the trend in atomic radius across Period 3. | Decreases: more protons, same shielding, stronger attraction. | radius decreases ; nuclear charge increases ; similar shielding so outer electrons pulled closer | Charge and shielding.
why: Nuclear charge rises across the period while electrons join the same shell.
2 | Describe how to test for sulfate ions. | Add acidified barium chloride: white precipitate. | add hydrochloric acid and barium chloride ; white precipitate | Acid removes carbonate.
why: The acid removes carbonate so only sulfate gives the barium precipitate.
3 | Explain why transition metal complexes are coloured. | d orbitals split; electrons absorb visible light to jump; transmitted light seen. | d orbitals split in energy by ligands ; electrons absorb visible light and are excited ; the remaining wavelengths are seen | Which light is absorbed?
why: The colour seen is what is not absorbed; ligand, shape and oxidation state change the gap.
3 | State what happens when excess ammonia is added to aqueous copper(II) ions. | Blue precipitate then deep blue solution of [Cu(NH3)4(H2O)2]²⁺. | pale blue precipitate first ; dissolves in excess to a deep blue solution ; [Cu(NH3)4(H2O)2]²⁺ formed | Two stages.
why: First hydroxide ions form the precipitate, then ammonia ligands replace water and hydroxide.
fig: table | Half-equation, E (V) / Fe³⁺ + e⁻ → Fe²⁺, +0.77 / I₂ + 2e⁻ → 2I⁻, +0.54
3 | Predict whether Fe³⁺ oxidises iodide and give the EMF. | Yes, +0.23 V | Fe³⁺ is the stronger oxidising agent ; EMF +0.23 V ; so reaction is feasible | Positive minus less positive. | = 0.77-0.54 ~ 0.23
why: Compare electrode potentials: the more positive half-cell is reduced, and 0.77 − 0.54 is positive.
## 6 Organic chemistry and analysis
4 | Outline the mechanism of electrophilic addition of HBr to ethene. | Pi bond attacks Hδ+, H–Br breaks, carbocation, bromide attacks. | curly arrow from the double bond to hydrogen ; H–Br bond breaks to give Br⁻ ; carbocation intermediate ; lone pair on Br⁻ attacks the carbocation | Arrows start at electron pairs.
why: Draw curly arrows from the electron pair each time, then to form the product.
3 | Describe how to tell an aldehyde from a ketone. | Tollens' gives silver mirror with aldehyde only. | add Tollens' reagent and warm ; aldehyde gives a silver mirror ; ketone gives no change | Which can be oxidised?
why: Aldehydes can be oxidised further; ketones cannot easily.
3 | Explain why benzene is more stable than the hypothetical cyclohexatriene. | Delocalised pi electrons; hydrogenation enthalpy less exothermic than expected. | p orbitals overlap to form a delocalised ring ; hydrogenation is less exothermic than three C=C would give ; so benzene is lower in energy | Use the hydrogenation data.
why: Compare measured with predicted enthalpy of hydrogenation: the difference is the stabilisation.
3 | A compound's proton NMR shows a triplet and a quartet. Explain what this suggests. | An ethyl group: CH3 next to CH2 and vice versa. | triplet means two neighbouring protons ; quartet means three neighbouring protons ; an ethyl group | n + 1 rule.
why: A triplet means two neighbouring hydrogens and a quartet three, the classic ethyl pattern.
fig: table | Signal (ppm), Splitting, Integration / 1.2, triplet, 3 / 3.6, quartet, 2 / 2.5, singlet, 1
3 | Identify the compound with formula C₂H₆O and justify. | Ethanol | ethanol ; triplet and quartet show CH₃CH₂ ; singlet of 1H is the OH | Match each signal.
why: Use the evidence given to separate ethanol from its isomer methoxymethane, such as an O–H absorption or a reaction with sodium.
`;
