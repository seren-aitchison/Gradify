// EcoGradify Communities and Species Interactions (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Intraspecific and interspecific competition
LV: Introductory · Foundation
S: Competition occurs when organisms use the same limited resource and harm each other in the process. This lesson distinguishes competition within and between species, exploitation and interference competition, and shows how competition shapes distributions, using Connell's barnacle experiments.
O: Distinguish intraspecific from interspecific competition
O: Distinguish exploitation from interference competition
O: Explain how field experiments demonstrate competition
PRE: Density-dependent and density-independent factors
H: Types of competition
- **Intraspecific competition**: between individuals of the same species. It is usually intense because they need exactly the same resources, and it is a major source of density dependence.
- **Interspecific competition**: between individuals of different species that share a resource.
- **Exploitation competition**: indirect, through using up a shared resource, such as plants taking up the same soil nitrogen.
- **Interference competition**: direct, such as fighting, territorial defence or chemical inhibition (allelopathy).
P: Competition is **asymmetric** when one competitor suffers much more than the other, which is common in nature.
H: Evidence from the field
P: Joseph Connell (1961) studied two barnacles on the Scottish coast. *Chthamalus* lived higher on the shore and *Semibalanus* (then *Balanus*) lower down. When Connell removed *Semibalanus*, *Chthamalus* survived further down the shore. *Semibalanus* outcompeted it by smothering and crushing it, but couldn't survive the drying conditions higher up.
X: Interpreting Connell's results.
> *Chthamalus*'s fundamental niche extends lower on the shore than where it is normally found.
> Competition with *Semibalanus* restricts it to a narrower realised niche higher up.
> The upper limit of *Semibalanus* is set by physical stress (desiccation).
> Competition and abiotic factors together set the zonation pattern.
K: Competition can be within or between species and can act through resource use (exploitation) or direct contact (interference); removal experiments show how it limits where species live.
!: Assuming species that overlap in resources must be competing now. Competition only occurs if the resource is limiting; overlap alone isn't evidence.
EV: established | Connell's barnacle experiment is a classic demonstration of interspecific competition limiting distribution.
EV: contested | How important interspecific competition is in structuring communities, compared with predation and disturbance, has been debated since the 1970s.
T: Interspecific competition | Competition between individuals of different species for a limiting resource
T: Exploitation competition | Indirect competition through depleting a shared resource
T: Interference competition | Direct competition through aggression, territoriality or chemical inhibition
SUM: Intraspecific and interspecific competition both reduce fitness.
SUM: Exploitation is indirect; interference is direct.
SUM: Removal experiments, such as Connell's, show competition limiting distribution.
SRC: Connell J. H., "The influence of interspecific competition and other factors on the distribution of the barnacle Chthamalus stellatus", Ecology 42(4), 710–723 | primary | 1961
SRC: Begon M., Townsend C. R. and Harper J. L., Ecology: From Individuals to Ecosystems, 4th edition, Blackwell | secondary | 2006
Q: What is interference competition? | Direct competition through fighting, territorial defence or chemical inhibition.
Q: What did Connell remove in his barnacle experiment? | The lower-shore barnacle Semibalanus (Balanus), allowing Chthamalus to survive lower down.
M1#ecology-u03-01-q1@1: Which is an example of exploitation competition? | Two plant species taking up the same limited soil nitrogen | Two deer fighting over a mate | A bird defending its territory from a rival | A plant releasing chemicals that stop seeds germinating nearby | Exploitation is indirect, through using a shared resource; the others involve direct interference.
M2#ecology-u03-01-q2@2: Why is intraspecific competition often more intense than interspecific competition? | Individuals of the same species need exactly the same resources | Individuals of different species never share resources | Intraspecific competition only affects animals, not plants | It occurs only at very low population densities | Members of the same species have identical requirements, so overlap is complete.
M3#ecology-u03-01-q3@3: Two species of beetle feed on the same leaves, but the leaves are always abundant. Are they competing? | Not necessarily: competition needs the resource to be limiting | Yes: any overlap in diet proves competition | Yes, because beetles always compete for food | No, because insects never compete with each other | Overlap without a limiting resource doesn't reduce either species' fitness.
SEQ1#ecology-u03-01-q4@2: Order the steps of a removal experiment to test for competition. | Record the distribution of both species ; Remove one species from experimental plots ; Leave control plots untouched ; Compare the remaining species in removal and control plots | Comparing removal plots with controls shows whether one species limits the other.
SA2#ecology-u03-01-q5@2,3: Explain what Connell's barnacle experiment shows about the factors controlling species distribution. | It shows that the lower limit of Chthamalus is set by competition with Semibalanus, which smothers and crushes it, while the upper limit of Semibalanus is set by physical stress from drying out. So a species' realised distribution is narrower than its fundamental niche because of competition, and abiotic and biotic factors act together to set zonation. | Competition sets lower limit ; Abiotic stress sets upper limit ; Fundamental versus realised niche ; Combined factors
Q: What is intraspecific competition? | Competition between individuals of the same species for a shared limited resource.
Q: What is exploitation competition? | Indirect competition in which organisms use up a shared resource, such as plants taking up the same soil nitrogen.
Q: What does it mean to say competition is asymmetric? | One competitor suffers much more than the other, which is common in nature.
Q: Why is intraspecific competition a major source of density dependence? | Its intensity rises as more individuals of the same species need exactly the same resources.
Q: What is allelopathy? | Chemical inhibition of competitors, a form of interference competition.
Q: Where did Chthamalus and Semibalanus live on the Scottish shore before Connell's experiment? | Chthamalus lived higher on the shore and Semibalanus lower down.
Q: How did Semibalanus outcompete Chthamalus on the lower shore? | By smothering and crushing it.
Q: What sets the upper limit of Semibalanus on the shore? | Physical stress from drying out (desiccation), not competition.
Q: What does Connell's barnacle work show about fundamental and realised niches? | Chthamalus's fundamental niche extends lower than its realised niche, which competition with Semibalanus restricts to higher up the shore.
Q: Why is resource overlap alone not evidence that two species are competing? | Competition only occurs if the shared resource is limiting.

## The competitive exclusion principle
LV: Introductory · Application
S: The competitive exclusion principle states that two species competing for exactly the same limiting resources can't coexist indefinitely. This lesson covers Gause's experiments, the Lotka–Volterra competition model, and the conditions that allow competitors to coexist.
O: State the competitive exclusion principle and Gause's evidence
O: Describe the possible outcomes of the Lotka–Volterra competition model
O: Explain the conditions that allow competing species to coexist
PRE: Intraspecific and interspecific competition
H: Gause's experiments
P: Georgii Gause (1934) grew two species of *Paramecium* on the same food. Alone, each grew logistically. Together, *P. aurelia* drove *P. caudatum* to extinction. But *P. caudatum* and *P. bursaria* coexisted: *P. bursaria* fed lower in the tubes, using a different part of the resource.
P: Garrett Hardin (1960) summarised this as the **competitive exclusion principle**: "complete competitors cannot coexist".
H: The Lotka–Volterra competition model
- Extends the logistic model with **competition coefficients** that measure how much one species reduces the other's growth.
- **Outcomes**: species 1 wins; species 2 wins; either wins depending on starting numbers; or **stable coexistence**.
- Coexistence occurs when each species limits **itself** more than it limits the other (intraspecific competition stronger than interspecific).
H: How competitors coexist
- **Niche differentiation**: using different resources, places or times.
- **Environmental variation and disturbance**: conditions change before exclusion is complete.
- **Predators or parasites** that keep the dominant competitor in check.
X: Two grasses in a meadow.
> In a greenhouse with the same soil, species A always outcompetes species B.
> In the field, A dominates wet hollows and B dominates dry ridges.
> Patchy conditions mean each species is the better competitor somewhere.
> Environmental heterogeneity allows coexistence.
K: Species competing for exactly the same limiting resources can't coexist; coexistence depends on niche differences that make intraspecific competition stronger than interspecific competition.
!: Using the principle to claim no two similar species ever share a habitat. Many similar species coexist because they differ in resource use, respond to variation or are held below competitive levels by predators.
EV: established | Laboratory experiments such as Gause's and Tilman's on algae support competitive exclusion under constant conditions.
EV: contested | How often exclusion happens in variable natural environments, and what maintains high diversity (for example in tropical forests), remains an active question.
T: Competitive exclusion principle | Two species competing for the same limiting resources can't coexist indefinitely
T: Competition coefficient | A measure of the effect of one species on the growth of another in the Lotka–Volterra model
T: Niche differentiation | Differences in resource use that reduce competition between species
SUM: Complete competitors can't coexist (Gause, Hardin).
SUM: Coexistence needs stronger intraspecific than interspecific competition.
SUM: Niche differences, variation and predators allow coexistence.
SRC: Gause G. F., The Struggle for Existence, Williams and Wilkins | primary | 1934
SRC: Hardin G., "The competitive exclusion principle", Science 131(3409), 1292–1297 | primary | 1960
Q: What did Gause find when he grew P. aurelia and P. caudatum together? | P. aurelia drove P. caudatum to extinction.
Q: Under what condition does the Lotka–Volterra model predict stable coexistence? | When each species limits itself more than it limits the other.
M1#ecology-u03-02-q1@1: Who formulated the phrase "complete competitors cannot coexist"? | Garrett Hardin | Charles Darwin | Robert MacArthur | Joseph Connell | Hardin's 1960 paper named and summarised the competitive exclusion principle.
M2#ecology-u03-02-q2@2: Why could P. caudatum and P. bursaria coexist in Gause's tubes? | P. bursaria fed in a different part of the tube, reducing overlap | P. bursaria had no need for any food in the culture tubes | They were really the same species, recorded under two names | Coexistence was an error caused by contamination of the tubes | Using different parts of the habitat is a form of niche differentiation.
M3#ecology-u03-02-q3@3: A dominant competitor is kept rare by a specialist predator, allowing a weaker competitor to persist. What does this show? | Predation can prevent competitive exclusion and maintain diversity | Competition never occurs when predators are present | The weaker species must be the better competitor | Predators always reduce diversity in communities | Predators that target the dominant species can stop it excluding others.
TF1#ecology-u03-02-q4@1: The competitive exclusion principle means no two species can ever eat the same food. | false | Species can share some foods if they differ in other resources or are limited by other factors.
SA2#ecology-u03-02-q5@3: Evaluate the competitive exclusion principle as an explanation of community structure. | It is supported by laboratory experiments and explains why similar species often differ in their niches. But in nature, environmental variation, disturbance, predators and parasites often prevent exclusion, and many species coexist despite overlap. It is a useful starting point that highlights the role of niche differences, but alone it can't explain the diversity of real communities. | Experimental support ; Explains niche differences ; Factors preventing exclusion ; Balanced conclusion
Q: What is the competitive exclusion principle? | Two species competing for exactly the same limiting resources can't coexist indefinitely.
Q: How did each Paramecium species grow when Gause grew it alone? | Each grew logistically.
Q: What is a competition coefficient in the Lotka–Volterra model? | A measure of how much one species reduces the other's growth.
Q: What are the four possible outcomes of the Lotka–Volterra competition model? | Species 1 wins, species 2 wins, either wins depending on starting numbers, or stable coexistence.
Q: How does the Lotka–Volterra competition model relate to the logistic model? | It extends the logistic model by adding competition coefficients for the effect of each species on the other.
Q: What is niche differentiation? | Differences in resource use, place or time that reduce competition between species.
Q: How can environmental variation and disturbance allow competitors to coexist? | Conditions change before competitive exclusion is complete.
Q: In the meadow example, why can two grasses coexist when one always wins in a greenhouse? | Patchy field conditions mean each is the better competitor somewhere: one in wet hollows, the other on dry ridges.
Q: What is the mistake in claiming no two similar species ever share a habitat? | Many similar species coexist by differing in resource use, responding to variation or being held below competitive levels by predators.
Q: How can predators or parasites allow competitors to coexist? | By keeping the dominant competitor in check so it can't exclude others.

## Resource partitioning and niche differentiation
LV: Introductory · Application
S: Species that coexist often divide up resources between them. This lesson covers the fundamental and realised niche, resource partitioning in MacArthur's warblers, and character displacement in Darwin's finches.
O: Distinguish the fundamental and realised niche
O: Explain resource partitioning with examples
O: Describe character displacement and the evidence for it
PRE: The competitive exclusion principle
H: Niches
P: G. Evelyn Hutchinson (1957) defined the **niche** as an n-dimensional hypervolume of conditions and resources in which a species can survive and reproduce.
- **Fundamental niche**: the full range of conditions and resources a species could use in the absence of competitors.
- **Realised niche**: the narrower range it actually uses when competitors are present.
H: Resource partitioning
P: Robert MacArthur (1958) studied five species of warbler feeding in the same spruce trees in North America. They fed in different parts of the tree (top, middle, inner branches), used different feeding behaviours and nested at slightly different times, reducing competition.
- Partitioning can be by **space** (zones on a shore or tree), **food type or size**, or **time** (daily or seasonal activity).
H: Character displacement
P: **Character displacement** occurs when competing species evolve to become more different where they live together. On the Galápagos, beak sizes of two ground finch species differ more on islands where both occur than on islands where each lives alone. Peter and Rosemary Grant documented a shift in beak size in *Geospiza fortis* after a larger competitor arrived on Daphne Major.
X: Applying niche ideas to two bats.
> Two bat species hunt insects over the same river.
> One hunts close to the water surface; the other higher, around tree canopies.
> They also emerge at slightly different times of the evening.
> Spatial and temporal partitioning reduce competition and allow coexistence.
K: Competitors coexist by partitioning resources in space, food or time; their realised niches are narrower than their fundamental niches, and competition can drive evolutionary character displacement.
!: Assuming all differences between species are caused by present-day competition. Differences may reflect past competition ("the ghost of competition past") or unrelated adaptations.
EV: established | MacArthur's warbler study and the Grants' finch studies are classic evidence for partitioning and character displacement.
EV: contested | Distinguishing character displacement from other causes of differences needs careful evidence; many proposed cases are weak (Schluter, 2000).
T: Fundamental niche | The full range of conditions and resources a species could use without competitors
T: Realised niche | The range a species actually uses in the presence of competitors
T: Character displacement | Evolutionary divergence of traits in competing species where they live together
SUM: Niches are fundamental or realised.
SUM: Partitioning by space, food or time allows coexistence.
SUM: Competition can drive character displacement.
SRC: MacArthur R. H., "Population ecology of some warblers of northeastern coniferous forests", Ecology 39(4), 599–619 | primary | 1958
SRC: Grant P. R. and Grant B. R., "Evolution of character displacement in Darwin's finches", Science 313(5784), 224–226 | primary | 2006
SRC: Hutchinson G. E., "Concluding remarks", Cold Spring Harbor Symposia on Quantitative Biology 22, 415–427 | primary | 1957
Q: What is the difference between the fundamental and realised niche? | The fundamental niche is what a species could use without competitors; the realised niche is what it actually uses with competitors.
Q: What is character displacement? | The evolution of greater differences between competing species where they occur together.
M1#ecology-u03-03-q1@1: How did MacArthur's warblers reduce competition? | By feeding in different parts of the same trees | By eating completely different kinds of food in different forests | By migrating to separate continents each summer | By fighting until only one species remained | They partitioned the tree spatially and behaviourally.
M2#ecology-u03-03-q2@2: Two finch species have more different beak sizes where they live together than where each lives alone. What does this suggest? | Character displacement caused by competition | Random genetic drift on every island | That the species never interact | That beak size has no link to diet | Greater difference in sympatry is the signature of character displacement.
M3#ecology-u03-03-q3@3: Two closely related species live in different habitats and never meet. A student says this proves competition has no role. What is the best response? | Their separation may reflect past competition or other adaptations, so absence of current competition doesn't rule out a role | The student is right: competition can only shape species that meet and compete for resources today | The separation proves that the two species have identical niches and so cannot share a habitat | Competition acts only between members of the same species, never between different species | The "ghost of competition past" may have shaped current distributions; evidence is needed either way.
TF1#ecology-u03-03-q4@1: A species' realised niche is usually narrower than its fundamental niche. | true | Competitors and other interactions restrict where a species actually lives.
SA2#ecology-u03-03-q5@2,3: Explain how resource partitioning allows similar species to coexist, using an example. | If species divide resources by space, food or time, the overlap in their use of limiting resources falls, so intraspecific competition becomes stronger than interspecific competition and neither excludes the other. For example, MacArthur's warblers fed in different zones of spruce trees and nested at different times; bats may hunt at different heights or times. | Reduces overlap ; Intraspecific stronger than interspecific ; Example ; Coexistence
Q: How did Hutchinson define the niche in 1957? | As an n-dimensional hypervolume of conditions and resources in which a species can survive and reproduce.
Q: What is resource partitioning? | The division of resources between coexisting species, by space, food type or size, or time.
Q: How many warbler species did MacArthur study in spruce trees? | Five species feeding in the same spruce trees in North America.
Q: Apart from feeding position, how else did MacArthur's warblers differ? | They used different feeding behaviours and nested at slightly different times.
Q: What did the Grants document in Geospiza fortis on Daphne Major? | A shift in beak size after a larger competitor arrived.
Q: What is meant by the "ghost of competition past"? | Differences between species may reflect competition in the past rather than present-day competition.
Q: Two bats hunt over the same river, one near the water and one around the canopy. What kind of partitioning is this? | Spatial partitioning, which reduces competition and allows coexistence.
Q: Two bat species emerge at slightly different times of the evening. What does this illustrate? | Temporal partitioning of resources, which reduces competition.
Q: Why should differences between species not always be blamed on present-day competition? | They may reflect past competition or adaptations unrelated to competition.
Q: Where are beak sizes of two Galápagos ground finches most different? | On islands where both species occur, compared with islands where each lives alone.

## Predation
LV: Introductory · Foundation
S: Predation is the consumption of one organism by another. This lesson covers types of predator, adaptations of predators and prey, including camouflage, warning colours and mimicry, and how predators respond to prey density.
O: Describe the types of predation and examples of each
O: Explain prey defences, including crypsis, aposematism and mimicry
O: Describe Holling's functional responses
PRE: Intraspecific and interspecific competition
H: Types of predator
- **True predators** kill and eat many prey during their lives (foxes, owls, ladybirds).
- **Grazers** feed on parts of many prey, usually without killing them (sheep, slugs).
- **Parasitoids** lay eggs in or on a host, which the larvae kill (many wasps).
- **Parasites** feed on one or a few hosts without usually killing them (see the parasitism lesson).
H: Prey defences
- **Crypsis**: camouflage, such as the peppered moth on tree bark.
- **Aposematism**: warning colours advertising toxicity, such as cinnabar moth caterpillars.
- **Batesian mimicry**: a harmless species resembles a harmful one (hoverflies resembling wasps).
- **Müllerian mimicry**: two or more harmful species share a warning pattern (many bees and wasps), so predators learn faster.
- Behavioural (vigilance, group living) and physical (spines, shells) defences.
H: Functional responses
P: C. S. Holling (1959) described how a predator's consumption rate changes with prey density:
- **Type I**: rises linearly to a maximum (some filter feeders).
- **Type II**: rises then levels off because of **handling time**; the most common.
- **Type III**: sigmoid, low at low prey density (predators switch to other prey or prey find refuges), then rising.
X: A hoverfly and a wasp.
> A hoverfly has yellow and black stripes but no sting.
> Birds that have been stung by wasps avoid both.
> The hoverfly benefits from Batesian mimicry.
> If hoverflies became far more common than wasps, birds would learn the pattern is harmless and the protection would weaken.
K: Predators range from true predators to parasitoids; prey use crypsis, warning colours, mimicry and other defences; functional responses describe how consumption changes with prey density.
!: Thinking Batesian mimics are protected regardless of their numbers. Protection depends on predators meeting the harmful model often enough to learn avoidance.
EV: established | Aposematism and mimicry are well supported by field and laboratory experiments with predators.
EV: established | Type II functional responses are the most commonly observed in predator–prey studies.
T: Aposematism | Warning coloration signalling that prey is toxic or dangerous
T: Batesian mimicry | A harmless species imitating the warning signals of a harmful one
T: Functional response | The relationship between prey density and a predator's consumption rate
SUM: Predators include true predators, grazers, parasitoids and parasites.
SUM: Prey defend themselves by crypsis, warning colours, mimicry and other means.
SUM: Functional responses are type I, II or III.
SRC: Holling C. S., "Some characteristics of simple types of predation and parasitism", Canadian Entomologist 91(7), 385–398 | primary | 1959
SRC: Ruxton G. D., Sherratt T. N. and Speed M. P., Avoiding Attack: The Evolutionary Ecology of Crypsis, Warning Signals and Mimicry, Oxford University Press | secondary | 2004
Q: What is Müllerian mimicry? | Two or more harmful species sharing a similar warning pattern.
Q: Why does a type II functional response level off? | Because each prey item takes handling time, limiting how many a predator can eat.
M1#ecology-u03-04-q1@1: Which is an example of a parasitoid? | A wasp that lays eggs in a caterpillar, whose larvae then kill it | A fox that hunts, kills and eats rabbits in a field | A sheep that grazes grass without killing the plants | A tick that feeds on a deer's blood without killing it | Parasitoid larvae develop in and kill their host.
M2#ecology-u03-04-q2@2: A harmless fly has the same colours as a stinging bee. What is this? | Batesian mimicry | Müllerian mimicry | Crypsis | Aposematism of the fly itself | A harmless species copying a harmful one's signal is Batesian mimicry.
M3#ecology-u03-04-q3@3: At low prey densities, a predator eats almost none of a species, then its consumption rises steeply as prey become common. Which response and explanation fit? | Type III, as the predator switches to this prey only when it becomes common | Type I, because consumption is linear | Type II, because of a constant handling time | No functional response, because predators don't respond to density | A sigmoid response is type III, often caused by prey switching or refuges.
MATCH1#ecology-u03-04-q4@1: Match each defence to its description. | Crypsis = Camouflage against the background ; Aposematism = Warning colours advertising toxicity ; Batesian mimicry = Harmless species copies harmful one ; Müllerian mimicry = Harmful species share a signal | Each is a distinct anti-predator strategy.
SA2#ecology-u03-04-q5@2,3: Explain how warning coloration and mimicry protect prey from predators. | Aposematic prey advertise toxicity with conspicuous colours; predators that try them learn to avoid the pattern. In Müllerian mimicry, several harmful species share one pattern, so predators learn faster and each suffers fewer losses. In Batesian mimicry, harmless species copy the pattern of harmful ones and gain protection, as long as the harmful model is common enough for predators to keep avoiding it. | Aposematism and learning ; Müllerian mimicry ; Batesian mimicry ; Dependence on model frequency
Q: What is predation? | The consumption of one organism by another.
Q: How do true predators differ from grazers? | True predators kill and eat many prey; grazers feed on parts of many prey, usually without killing them.
Q: What is a parasitoid? | An organism that lays eggs in or on a host, which the larvae then kill, such as many wasps.
Q: What is crypsis? | Camouflage, such as the peppered moth on tree bark.
Q: What is aposematism? | Warning coloration that advertises the prey is toxic or dangerous, such as cinnabar moth caterpillars.
Q: Why does Müllerian mimicry benefit the harmful species that share a pattern? | Predators learn to avoid the shared warning pattern faster.
Q: What is a functional response? | The relationship between prey density and a predator's consumption rate.
Q: Describe a type I functional response. | Consumption rises linearly to a maximum, as in some filter feeders.
Q: Why is a type III functional response low at low prey density? | Predators switch to other prey or the prey find refuges.
Q: What would happen to a hoverfly's protection if hoverflies became far more common than wasps? | Birds would learn the pattern is harmless, so the protection would weaken.

## Predator–prey dynamics
LV: Introductory · Application
S: Predator and prey populations affect each other and can cycle together. This lesson covers the Lotka–Volterra predator–prey model, Huffaker's mite experiments, and the roles of refuges, functional and numerical responses in stability.
O: Describe the Lotka–Volterra predator–prey model and its predicted cycles
O: Explain how refuges and habitat complexity stabilise predator–prey interactions
O: Distinguish functional and numerical responses of predators
PRE: Predation
H: The Lotka–Volterra model
P: Alfred Lotka (1925) and Vito Volterra (1926) independently modelled predator and prey:
- Prey grow exponentially without predators and are killed in proportion to encounters with predators.
- Predators die without prey and increase in proportion to prey eaten.
- The model predicts **coupled oscillations**: prey peaks are followed by predator peaks.
P: The basic model's cycles are neutrally stable and sensitive to starting conditions; adding prey density dependence or type II responses changes the behaviour.
H: Huffaker's mites
P: Carl Huffaker (1958) studied a herbivorous mite and a predatory mite on oranges. In a simple arrangement, predators wiped out prey and then starved. In a complex arrangement, with oranges spread out and barriers that slowed predators but let prey disperse, the two persisted with oscillations.
- **Refuges** and **spatial complexity** allow prey to escape locally, preventing extinction of both.
H: Responses of predators
- **Functional response**: change in consumption per predator as prey density changes.
- **Numerical response**: change in predator numbers as prey density changes, through breeding or immigration.
X: Reading a predator–prey graph.
> Hare numbers rise for several years; lynx numbers rise a year or two later.
> Lynx numbers peak after hares peak; hares then fall steeply.
> Lynx then decline as food runs short.
> The lag between peaks is the signature of coupled predator–prey dynamics.
K: Predator and prey populations can oscillate, with predator peaks lagging prey peaks; refuges, habitat complexity and density dependence help both persist.
!: Assuming real predator–prey cycles prove the Lotka–Volterra model correct. Real cycles also involve food supply, disease and other factors; the model is a simplified starting point.
EV: established | Huffaker's experiment showed that spatial structure allows predator and prey to persist together.
EV: contested | Which mechanisms drive cycles in particular natural systems is often debated, as in the snowshoe hare cycle.
T: Numerical response | The change in predator population size in response to changing prey density
T: Refuge | A place or condition where prey are protected from predators
T: Coupled oscillations | Linked cycles of predator and prey populations, with predator peaks following prey peaks
SUM: Lotka–Volterra models predict linked cycles.
SUM: Refuges and spatial complexity stabilise interactions.
SUM: Predators respond functionally (eating more) and numerically (increasing).
SRC: Huffaker C. B., "Experimental studies on predation: dispersion factors and predator–prey oscillations", Hilgardia 27(14), 343–383 | primary | 1958
SRC: Gotelli N. J., A Primer of Ecology, 4th edition, Sinauer | secondary | 2008
Q: What does the Lotka–Volterra predator–prey model predict? | Linked oscillations of predator and prey populations, with predator peaks lagging prey peaks.
Q: What did Huffaker's experiment show? | Spatial complexity and refuges allowed predator and prey mites to persist together.
M1#ecology-u03-05-q1@1: In predator–prey cycles, which usually peaks first? | The prey | The predator | Both peak at exactly the same time | Neither: they never cycle | Predators increase in response to abundant prey, so their peak lags behind.
M2#ecology-u03-05-q2@2: In Huffaker's simple arrangement, what happened? | Predators wiped out prey and then starved | Prey and predators coexisted indefinitely | Prey wiped out the predators | Neither population changed | Without refuges, predators found all prey, leading to extinction of both.
M3#ecology-u03-05-q3@3: A biological control agent eradicates a pest, then disappears, and the pest returns. What change might give more stable control? | Habitat complexity or refuges so that a low pest population persists to sustain the control agent | Releasing far more of the control agent at once, so that the pest is wiped out faster | Removing all of the remaining habitat for the pest, so that it cannot return | Stopping all monitoring of pest numbers, because the agent will act on its own | A low, persistent prey population maintains the predator and prevents boom-and-bust outbreaks.
TF1#ecology-u03-05-q4@1: A numerical response is a change in the number of prey each predator eats. | false | That is a functional response; a numerical response is a change in predator numbers.
SA2#ecology-u03-05-q5@2,3: Explain why predator and prey populations can cycle, and why the predator peak lags behind the prey peak. | When prey are abundant, predators have plenty of food, so they survive and reproduce more, increasing in number after a delay for breeding. Rising predators kill more prey, so prey decline. With fewer prey, predators starve or breed less and decline, allowing prey to recover. The delay in predator reproduction causes the lag. | Prey abundance boosts predators ; Predators reduce prey ; Predators decline ; Time lag from breeding
Q: Who independently modelled predator–prey dynamics in the 1920s? | Alfred Lotka (1925) and Vito Volterra (1926).
Q: In the Lotka–Volterra model, what happens to prey without predators? | Prey grow exponentially.
Q: In the Lotka–Volterra model, what happens to predators without prey? | Predators die out.
Q: What is a weakness of the cycles in the basic Lotka–Volterra predator–prey model? | They are neutrally stable and sensitive to starting conditions.
Q: What happened in Huffaker's complex arrangement of oranges and mites? | Barriers slowed predators but let prey disperse, so predator and prey persisted with oscillations.
Q: What is a numerical response? | A change in predator numbers as prey density changes, through breeding or immigration.
Q: What is a refuge in predator–prey ecology? | A place or condition where prey are protected from predators.
Q: Why do lynx numbers decline after hares fall steeply? | Food runs short for the lynx.
Q: How can refuges prevent both predator and prey going extinct? | Prey can escape locally, so they are not wiped out and predators keep a food supply.
Q: Why don't real predator–prey cycles prove the Lotka–Volterra model correct? | Real cycles also involve food supply, disease and other factors; the model is a simplified starting point.

## Herbivory and plant defences
LV: Introductory · Application
S: Herbivores eat plants, and plants have evolved many defences in response. This lesson covers the effects of herbivory, physical and chemical defences, induced responses, tolerance and timing, with UK examples.
O: Describe the effects of herbivory on plants and plant communities
O: Distinguish constitutive and induced defences, and physical and chemical defences
O: Explain tolerance and phenological escape as responses to herbivory
PRE: Predation
H: Effects of herbivory
P: Herbivores rarely kill whole plants but reduce growth, seed production and competitive ability. Herbivory can shape communities: **rabbit grazing** maintains short chalk grassland rich in wild flowers, and its collapse after myxomatosis in the 1950s led to scrub invasion on many sites.
H: Plant defences
- **Physical**: spines (holly, hawthorn), hairs (trichomes), tough leaves, silica in grasses.
- **Chemical (secondary metabolites)**: alkaloids (nicotine), tannins (oak), cyanogenic glycosides (white clover), glucosinolates (cabbages).
- **Constitutive** defences are always present; **induced** defences increase after attack, such as more spines or toxins on browsed shoots.
- **Indirect** defences attract the herbivores' enemies, such as volatile chemicals that draw parasitoid wasps to caterpillars.
H: Tolerance and timing
- **Tolerance**: regrowing after damage, such as grasses with growing points at the base.
- **Phenological escape**: timing growth to avoid herbivores. In UK oak woods, winter moth caterpillars must hatch as oak buds burst; leaves become tougher and higher in tannins within weeks.
X: Holly leaves on one tree.
> Low branches within reach of deer often have spiny leaves.
> Higher branches often have smoother leaves.
> Studies suggest browsing can induce spinier leaves on lower branches.
> The plant invests in costly defence only where risk is high.
K: Herbivory reduces plant performance and shapes communities; plants respond with physical and chemical defences, constitutive or induced, indirect defences, tolerance and timing.
!: Assuming plant defences are free. Defences cost energy and nutrients that could be used for growth or reproduction, which is why induced defences are common.
EV: established | Grazing by rabbits and livestock maintains species-rich chalk grassland in Britain.
EV: established | Induced defences, including chemical signals that attract parasitoids, are well documented (Karban and Baldwin, 1997).
T: Secondary metabolite | A plant chemical not needed for basic metabolism, often used in defence
T: Induced defence | A defence that increases after herbivore attack
T: Tolerance | The ability of a plant to regrow or reproduce despite damage
SUM: Herbivory reduces plant fitness and shapes communities.
SUM: Defences are physical or chemical, constitutive or induced, direct or indirect.
SUM: Tolerance and timing also reduce the impact of herbivores.
SRC: Karban R. and Baldwin I. T., Induced Responses to Herbivory, University of Chicago Press | secondary | 1997
SRC: Obeso J. R., "The induction of spinescence in European holly leaves by browsing ungulates", Plant Ecology 129(2), 149–156 | primary | 1997
Q: What is an induced defence? | A plant defence that increases in response to herbivore attack.
Q: How did myxomatosis affect chalk grassland? | The collapse in rabbit numbers reduced grazing, allowing scrub to invade species-rich grassland.
M1#ecology-u03-06-q1@1: Which is a chemical plant defence? | Tannins in oak leaves | Spines on hawthorn | Hairs on nettle leaves | Silica in grass leaves | Tannins are secondary metabolites; spines, hairs and silica are physical defences.
M2#ecology-u03-06-q2@2: Why do grasses tolerate grazing well? | Their growing points are close to the ground, so they regrow after grazing | They have no leaves that herbivores are able to reach or eat | They are highly toxic to all grazing animals at every stage | They grow only in winter, when most herbivores are inactive | Basal meristems let grasses regrow rapidly after grazing.
M3#ecology-u03-06-q3@3: A plant produces more toxins only after it is attacked by caterpillars. Why might this be advantageous? | Defences are costly, so producing them only when needed saves resources for growth | Toxins cost nothing to make, so their timing makes no difference | Caterpillars actively prefer to feed on the most toxic plants | Induced defences always kill every herbivore that feeds on the plant | Induced defences balance the cost of defence against the risk of attack.
MATCH1#ecology-u03-06-q4@1: Match each defence to its type. | Holly spines = Physical ; Nicotine in tobacco = Chemical ; Volatiles attracting parasitoid wasps = Indirect ; Grass regrowing after grazing = Tolerance | Plants use several kinds of response to herbivores.
SA2#ecology-u03-06-q5@2,3: Explain how herbivores can influence the composition of a plant community, with an example. | Herbivores eat some species more than others and suppress fast-growing competitors, allowing less competitive species to persist. Rabbit and sheep grazing on chalk grassland keeps grasses short and prevents scrub, maintaining many small flowering plants; when grazing stops, coarse grasses and scrub take over and diversity falls. | Selective feeding ; Suppressing dominant competitors ; Example ; Effect when grazing stops
Q: How does herbivory usually affect plants? | It rarely kills them but reduces growth, seed production and competitive ability.
Q: How does rabbit grazing shape chalk grassland? | It keeps the grassland short and rich in wild flowers.
Q: Give three physical plant defences. | Spines, as in holly and hawthorn; hairs (trichomes); tough leaves; silica in grasses.
Q: What is a secondary metabolite? | A plant chemical not needed for basic metabolism, often used in defence.
Q: Which plant defence chemical is found in white clover? | Cyanogenic glycosides.
Q: What is a constitutive defence? | A plant defence that is always present.
Q: What is an indirect plant defence? | A defence that attracts the herbivores' enemies, such as volatile chemicals that draw parasitoid wasps to caterpillars.
Q: What is phenological escape? | Timing growth to avoid herbivores.
Q: Why must winter moth caterpillars hatch as oak buds burst? | Within weeks oak leaves become tougher and higher in tannins.
Q: Why are induced defences common in plants? | Defences cost energy and nutrients that could go to growth or reproduction, so investing only after attack saves resources.

## Parasitism and disease
LV: Introductory · Application
S: Parasites live on or in a host, taking resources and usually harming it without killing it quickly. This lesson covers types of parasite, transmission and the basic reproduction number, host manipulation, and the ecological impact of wildlife diseases such as amphibian chytrid and ash dieback.
O: Distinguish micro- and macroparasites, and endo- and ectoparasites
O: Explain transmission and the basic reproduction number R_{0}
O: Describe the ecological effects of parasites and wildlife diseases
PRE: Predation
H: Types of parasite
- **Microparasites**: small, multiply within the host (viruses, bacteria, protists).
- **Macroparasites**: larger, usually grow in but don't multiply within the host (worms, lice, ticks).
- **Endoparasites** live inside the host; **ectoparasites** live on its surface.
- Some have complex life cycles with intermediate hosts, such as liver flukes using snails.
H: Transmission and R_{0}
P: The **basic reproduction number (R_{0})** is the average number of new infections caused by one infected individual in a wholly susceptible population. If R_{0} is above 1, a disease can spread; below 1, it dies out. **Density-dependent transmission** increases with host density, so disease can regulate host populations.
H: Ecological effects
- Parasites can **regulate** host populations, as in the red grouse and its nematode.
- Some **manipulate** host behaviour: *Toxoplasma* makes infected rats less afraid of cats, helping the parasite reach its cat host.
- **Emerging diseases** can devastate wildlife: amphibian chytrid fungus (*Batrachochytrium dendrobatidis*) has contributed to declines of hundreds of amphibian species worldwide (Scheele et al., 2019); **ash dieback** (*Hymenoscyphus fraxineus*), first confirmed in Britain in 2012, is expected to kill most UK ash trees.
X: Ash dieback in a UK woodland.
> The fungus spreads by wind-borne spores from fallen leaves.
> Most ash trees show crown dieback within a few years; a small proportion appear tolerant.
> Loss of ash affects species that depend on it, such as lichens and invertebrates.
> Management includes protecting tolerant trees and planting other native species.
K: Parasites take resources from hosts and can regulate populations, change behaviour and, as emerging diseases, cause severe declines; R_{0} above 1 lets infection spread.
!: Assuming parasites always reduce biodiversity. Parasites are a large part of biodiversity themselves and can maintain diversity by suppressing dominant host species.
EV: established | Chytrid fungus has caused declines in hundreds of amphibian species and extinctions in some (Scheele et al., 2019).
EV: contested | Estimates of exactly how many species chytrid has affected are debated, as are the relative roles of other stressors.
T: Macroparasite | A large parasite that grows but usually doesn't multiply within its host
T: R_{0} | The average number of new infections from one case in a fully susceptible population
T: Host manipulation | Changes in host behaviour caused by a parasite to aid its transmission
SUM: Parasites are micro or macro, endo or ecto.
SUM: R_{0} above 1 allows spread; density-dependent transmission can regulate hosts.
SUM: Emerging diseases such as chytrid and ash dieback have large ecological effects.
SRC: Scheele B. C. et al., "Amphibian fungal panzootic causes catastrophic and ongoing loss of biodiversity", Science 363(6434), 1459–1463 | primary | 2019
SRC: Anderson R. M. and May R. M., Infectious Diseases of Humans: Dynamics and Control, Oxford University Press | secondary | 1991
SRC: Forestry Commission, Managing ash dieback in England | guidance | 2023 | https://www.gov.uk/guidance/managing-ash-dieback-in-england
Q: What does R0 above 1 mean? | Each infection causes more than one new infection on average, so the disease can spread.
Q: When was ash dieback first confirmed in Britain? | 2012.
M1#ecology-u03-07-q1@1: Which is an ectoparasite? | A tick feeding on a deer | A tapeworm in a fox's gut | A malaria parasite in red blood cells | A liver fluke in a sheep's liver | Ectoparasites live on the surface of the host.
M2#ecology-u03-07-q2@2: A disease has R_{0} of 0.8 in a population. What is likely to happen? | The disease will die out without further introduction | It will spread rapidly through the whole population | It will become permanently established | It will double every generation | Each case produces fewer than one new case, so infections decline.
M3#ecology-u03-07-q3@3: Infected rats lose their fear of cat odour. What best explains this? | The parasite manipulates host behaviour to reach its definitive host, the cat | Healthy rats naturally prefer the smell of cats, so infection changes nothing | It is a random side-effect of illness that brings no benefit to the parasite | Cats avoid infected rats completely, so the change protects the rats | Behavioural manipulation increases the chance the parasite completes its life cycle.
MATCH1#ecology-u03-07-q4@1: Match each parasite to its type. | Influenza virus = Microparasite ; Tapeworm = Macroparasite, endoparasite ; Head louse = Macroparasite, ectoparasite ; Chytrid fungus = Microparasite of amphibians | Size and location classify parasites.
SA2#ecology-u03-07-q5@2,3: Explain how parasites can regulate host populations. | When transmission is density dependent, infection spreads faster as hosts become more crowded, increasing deaths or reducing breeding at high density. This acts as a density-dependent factor, pulling the population back down. Red grouse studies showed that removing a parasitic nematode reduced population cycles, showing parasites can drive host dynamics. | Density-dependent transmission ; Reduced survival or breeding ; Negative feedback ; Example
Q: What is a parasite? | An organism living on or in a host, taking resources and usually harming it without killing it quickly.
Q: What are microparasites? | Small parasites that multiply within the host, such as viruses, bacteria and protists.
Q: How do endoparasites differ from ectoparasites? | Endoparasites live inside the host; ectoparasites live on its surface.
Q: What is an intermediate host? Give an example. | A host used in a complex parasite life cycle, such as the snails used by liver flukes.
Q: What is R_{0}? | The average number of new infections caused by one infected individual in a wholly susceptible population.
Q: Why can density-dependent transmission let disease regulate host populations? | Transmission increases with host density, so disease hits harder as hosts become more numerous.
Q: Which UK bird is an example of a host population regulated by a parasite? | The red grouse, regulated by its nematode.
Q: How does ash dieback spread? | By wind-borne spores from fallen leaves.
Q: How is ash dieback managed in UK woodland? | By protecting tolerant trees and planting other native species.
Q: Why is it wrong to assume parasites always reduce biodiversity? | Parasites are a large part of biodiversity and can maintain diversity by suppressing dominant host species.

## Mutualism
LV: Introductory · Application
S: Mutualism is an interaction in which both species benefit. This lesson covers obligate and facultative mutualisms, with examples including mycorrhizal fungi, pollination, cleaner fish, ant–acacia partnerships and coral symbiosis.
O: Define mutualism and distinguish obligate from facultative mutualism
O: Describe major examples of mutualism and their ecological importance
O: Explain how mutualisms can break down
PRE: Predation
H: What mutualism is
P: In **mutualism**, both partners gain a net benefit in survival or reproduction. In **obligate** mutualism, at least one partner can't survive without the other; in **facultative** mutualism, both can survive alone but do better together. Benefits often involve **nutrition**, **protection** or **dispersal**.
H: Examples
- **Mycorrhizal fungi**: most land plants form associations in which fungi supply water and nutrients (especially phosphorus) and receive sugars.
- **Pollination**: animals get nectar or pollen; plants get pollen transferred. About three-quarters of leading food crops benefit at least partly from animal pollination.
- **Cleaner fish**: cleaner wrasse remove parasites from larger fish.
- **Ants and acacias**: Janzen (1966) showed that bullhorn acacias provide shelter and food to ants, which defend them; removing ants increased damage to the trees.
- **Corals and zooxanthellae**: algae in coral tissues photosynthesise and supply sugars; the coral provides shelter and nutrients.
H: Breakdown
P: Mutualisms can fail under stress. Corals expel their algae when water is too warm, causing **coral bleaching**; repeated bleaching events have damaged the Great Barrier Reef. Cheaters, such as nectar robbers, take benefits without giving any.
X: Removing ants from acacias.
> Janzen removed ants from some bullhorn acacias in Mexico.
> Trees without ants suffered much more insect damage and grew more slowly.
> Many trees without ants died.
> The experiment shows the acacia depends on the ants for defence.
K: Mutualisms benefit both partners through nutrition, protection or dispersal; many, such as mycorrhizae and pollination, underpin ecosystems, and they can break down under environmental stress.
!: Assuming mutualism means altruism. Each partner acts in its own interest; the relationship persists because the benefits outweigh the costs for both.
EV: established | Most land plant species form mycorrhizal associations.
EV: established | Animal pollination contributes to the production of about 75% of leading global food crops (Klein et al., 2007).
T: Mutualism | An interaction in which both species gain a net benefit
T: Obligate mutualism | A mutualism that at least one partner can't survive without
T: Mycorrhiza | A mutualistic association between fungi and plant roots
SUM: Mutualism benefits both partners.
SUM: Examples include mycorrhizae, pollination, cleaner fish, ant–acacias and corals.
SUM: Stress and cheaters can break mutualisms.
SRC: Janzen D. H., "Coevolution of mutualism between ants and acacias in Central America", Evolution 20(3), 249–275 | primary | 1966
SRC: Klein A.-M. et al., "Importance of pollinators in changing landscapes for world crops", Proceedings of the Royal Society B 274(1608), 303–313 | primary | 2007
Q: What do plants gain from mycorrhizal fungi? | Water and nutrients, especially phosphorus.
Q: What causes coral bleaching? | Corals expelling their symbiotic algae under stress, usually high water temperatures.
M1#ecology-u03-08-q1@1: Which interaction is a mutualism? | Bees collecting nectar while pollinating flowers | A tapeworm living in a dog's gut | A fox catching and eating a rabbit | Two plants competing for the same light | Both partners gain: the bee gets food and the flower gets its pollen moved to another flower.
M2#ecology-u03-08-q2@2: What did Janzen's removal of ants from acacias show? | The acacias depend on the ants for protection from herbivores | The ants harm the acacias by eating their leaves and shoots | The acacias grow faster once all the ants have been removed | The ants and acacias do not interact in any measurable way | Without ants, trees suffered more damage and many died.
M3#ecology-u03-08-q3@3: Rising sea temperatures cause corals to expel their algae and turn white. What is the ecological significance? | Loss of the algae removes the coral's main energy source, which can kill reefs and the species they support | Bleaching has no lasting effect on corals or on the species that live on the reef | Corals grow faster once the algae have gone, because they no longer share their food | Bleaching increases reef biodiversity by opening up space for new species to settle | Corals depend on zooxanthellae for sugars; prolonged bleaching can kill them and collapse reef ecosystems.
TF1#ecology-u03-08-q4@1: In mutualism, both partners must be completely dependent on each other. | false | Facultative mutualisms benefit partners that can also survive alone.
SA2#ecology-u03-08-q5@2,3: Explain the ecological importance of mycorrhizal fungi. | Mycorrhizal fungi form associations with most land plants, extending root systems and supplying water and nutrients, especially phosphorus, in return for sugars. They help plants establish, tolerate drought and resist some pathogens, and can link plants through fungal networks. Many ecosystems, from forests to grasslands, depend on them for productivity. | Nutrient exchange ; Benefits to plants ; Fungal networks ; Ecosystem importance
Q: What is mutualism? | An interaction in which both species gain a net benefit in survival or reproduction.
Q: What is facultative mutualism? | A mutualism where both partners can survive alone but do better together.
Q: What do mycorrhizal fungi receive from plants? | Sugars.
Q: Roughly what proportion of leading food crops benefit from animal pollination? | About three-quarters benefit at least partly.
Q: What do cleaner wrasse do in their mutualism? | They remove parasites from larger fish.
Q: What do bullhorn acacias provide for their ants? | Shelter and food.
Q: What do zooxanthellae provide for corals? | Sugars from photosynthesis, while the coral provides shelter and nutrients.
Q: What is a cheater in a mutualism? | A species that takes benefits without giving any, such as a nectar robber.
Q: Why is mutualism not altruism? | Each partner acts in its own interest; the relationship persists because benefits outweigh costs for both.
Q: What three kinds of benefit do mutualisms often involve? | Nutrition, protection or dispersal.

## Commensalism and facilitation
LV: Introductory · Application
S: Not all interactions involve both costs and benefits. This lesson covers commensalism, where one species benefits and the other is unaffected, and facilitation, where one species makes conditions better for others, including nurse plants and the stress gradient hypothesis.
O: Define commensalism and amensalism with examples
O: Explain facilitation, including nurse plants and ecosystem engineers
O: Describe the stress gradient hypothesis
PRE: Mutualism
H: Commensalism and amensalism
- **Commensalism** (+/0): one benefits, the other is unaffected. Examples: barnacles attached to whales; epiphytic mosses and ferns on trees; cattle egrets feeding on insects disturbed by grazing cattle.
- **Amensalism** (−/0): one is harmed, the other unaffected, such as an elephant trampling grass.
P: In practice, effects are often hard to measure, and some "commensal" relationships turn out to have small costs or benefits.
H: Facilitation
P: **Facilitation** occurs when one species improves conditions for another, for example by providing shade, shelter, moisture or nutrients.
- **Nurse plants**: in deserts, young saguaro cacti survive best under nurse trees such as palo verde, which shade them.
- **Nitrogen-fixing plants** such as alder and gorse enrich soils for later species in succession.
- **Ecosystem engineers** physically change habitats: beavers build dams that create wetlands used by many species.
H: The stress gradient hypothesis
P: Bertness and Callaway (1994) proposed that facilitation becomes more important as environmental stress increases (high altitude, drought, salt marsh edges), while competition dominates in benign conditions.
X: Plants on a mountainside.
> At low altitude, neighbouring plants reduce each other's growth by competing for light.
> At high altitude, cushion plants shelter seedlings from wind and cold.
> Seedlings near cushion plants survive better than those in the open.
> The balance between competition and facilitation shifts with stress.
K: Commensalism benefits one species without affecting the other; facilitation improves conditions for others, through nurse plants, nitrogen fixers and engineers, and becomes more important under stress.
!: Treating facilitation as rare. Facilitation is common, especially in harsh environments and during succession, and can be as important as competition.
EV: established | Nurse plant effects are well documented in deserts and alpine environments.
EV: contested | Tests of the stress gradient hypothesis give mixed results; facilitation may decline again at extreme stress.
T: Commensalism | An interaction where one species benefits and the other is unaffected
T: Facilitation | An interaction in which one species improves conditions for another
T: Ecosystem engineer | An organism that creates, modifies or maintains habitats
SUM: Commensalism is +/0; amensalism is −/0.
SUM: Facilitation includes nurse plants, nitrogen fixers and engineers.
SUM: Facilitation is more important in stressful environments.
SRC: Bertness M. D. and Callaway R., "Positive interactions in communities", Trends in Ecology and Evolution 9(5), 191–193 | primary | 1994
SRC: Jones C. G., Lawton J. H. and Shachak M., "Organisms as ecosystem engineers", Oikos 69(3), 373–386 | primary | 1994
Q: What is commensalism? | An interaction in which one species benefits and the other is unaffected.
Q: What does the stress gradient hypothesis predict? | Facilitation becomes more important relative to competition as environmental stress increases.
M1#ecology-u03-09-q1@1: Which is an example of commensalism? | Barnacles attached to a whale's skin | Bees pollinating flowers | A tapeworm in a human gut | Two trees competing for light | The barnacles gain transport; the whale is largely unaffected.
M2#ecology-u03-09-q2@2: Beavers build dams that create ponds used by many other species. What are beavers acting as? | Ecosystem engineers | Parasites | Keystone predators | Commensals | Beavers physically modify the habitat, creating conditions for many other species.
M3#ecology-u03-09-q3@3: In a salt marsh, a plant species survives in the harshest zones only next to another plant that shades and oxygenates the soil. Which concept best explains this? | Facilitation increasing in importance under high stress, as predicted by the stress gradient hypothesis | Competitive exclusion of the first species by the second, which shades it out of the zone | Predation by the second plant on the first, which feeds on it through the soil | Amensalism, because the second plant harms the first while being unaffected itself | Under harsh conditions, neighbours can improve conditions more than they compete.
TF1#ecology-u03-09-q4@1: Nitrogen-fixing plants can facilitate later species in succession by enriching the soil. | true | Nitrogen fixers such as alder and lupins increase soil nitrogen for other plants.
SA2#ecology-u03-09-q5@2,3: Explain how nurse plants facilitate the establishment of other species. | In harsh environments such as deserts or mountains, nurse plants provide shade, lower temperatures, retain moisture, shelter from wind and sometimes protect seedlings from herbivores. These improved microhabitats raise seedling survival compared with open ground. As seedlings grow, competition may increase, so the interaction can change over time. | Harsh environments ; Improved microclimate ; Protection ; Change over time
Q: What is amensalism? | An interaction in which one species is harmed and the other is unaffected, such as an elephant trampling grass.
Q: Give an example of commensalism involving cattle. | Cattle egrets feeding on insects disturbed by grazing cattle.
Q: Why are commensal relationships hard to confirm? | Effects are hard to measure, and some turn out to have small costs or benefits.
Q: What is facilitation? | An interaction in which one species improves conditions for another, for example through shade, shelter, moisture or nutrients.
Q: What is a nurse plant? Give an example. | A plant that shelters young plants, such as palo verde trees shading young saguaro cacti in deserts.
Q: How do alder and gorse facilitate later species? | As nitrogen-fixing plants, they enrich soils for later species in succession.
Q: What is an ecosystem engineer? | An organism that creates, modifies or maintains habitats, such as beavers building dams.
Q: Who proposed the stress gradient hypothesis? | Bertness and Callaway, in 1994.
Q: How do plant interactions change from low to high altitude on a mountainside? | Competition for light dominates at low altitude; at high altitude cushion plants shelter seedlings, so facilitation becomes more important.
Q: Why is it a mistake to treat facilitation as rare? | It is common, especially in harsh environments and during succession, and can matter as much as competition.

## What is an ecological community?
LV: Introductory · Foundation
S: An ecological community is all the populations of different species living and interacting in an area. This lesson covers how communities are described, the historical debate between Clements and Gleason, food webs, guilds and trophic levels.
O: Define an ecological community and describe how it is characterised
O: Compare the Clementsian and Gleasonian views of communities
O: Describe food webs, trophic levels and guilds
PRE: Levels of ecological organisation
H: Describing communities
- **Species composition**: which species are present.
- **Species richness**: how many species there are; **evenness**: how equally individuals are spread among them.
- **Dominant species**: those with the most biomass or cover, such as oak in an oak wood.
- **Physical structure**: layers in a woodland (canopy, shrub, field and ground layers).
H: Two views
- **Frederic Clements** (1916) saw communities as integrated "superorganisms" that develop to a predictable climax, with species tightly bound together.
- **Henry Gleason** (1926) argued communities are loose, chance assemblages of species responding individually to conditions; boundaries are gradual.
P: Studies of species along environmental gradients, such as Whittaker's (1956) work in the Great Smoky Mountains, found species replacing each other gradually, largely supporting Gleason's view, though some species do form consistent associations.
H: Food webs and guilds
- **Trophic levels**: producers, primary consumers, secondary consumers, tertiary consumers, decomposers.
- **Food webs** show feeding links; most real webs are complex, with omnivory and many links.
- **Guilds**: groups of species that use the same resource in a similar way, such as seed-eating birds or nectar-feeding insects.
X: Describing a pond community.
> Producers: algae, pondweed, duckweed.
> Primary consumers: water snails, mayfly nymphs, water fleas.
> Secondary consumers: dragonfly nymphs, water beetles, sticklebacks; top predators include herons.
> A guild of filter feeders includes water fleas and some mussels.
K: A community is all interacting populations in an area, described by composition, richness, evenness, dominance and structure; Gleason's individualistic view is generally better supported than Clements's superorganism.
!: Treating community boundaries as sharp lines. Along gradients, species usually change gradually, and boundaries are often drawn for convenience.
EV: established | Gradient studies support an individualistic, continuum view of community composition.
EV: contested | How far communities have emergent properties that can't be predicted from species alone is still debated.
T: Ecological community | All the populations of different species in an area that interact with each other
T: Guild | A group of species that exploit the same resource in a similar way
T: Trophic level | A position in a food chain, defined by how an organism obtains energy
SUM: Communities are described by composition, richness, evenness, dominance and structure.
SUM: Clements saw superorganisms; Gleason saw individualistic assemblages.
SUM: Food webs, trophic levels and guilds describe interactions.
SRC: Gleason H. A., "The individualistic concept of the plant association", Bulletin of the Torrey Botanical Club 53(1), 7–26 | primary | 1926
SRC: Whittaker R. H., "Vegetation of the Great Smoky Mountains", Ecological Monographs 26(1), 1–80 | primary | 1956
Q: What is a guild? | A group of species that use the same resource in a similar way.
Q: What was Gleason's view of communities? | That they are loose assemblages of species responding individually to environmental conditions.
M1#ecology-u03-10-q1@1: Which term describes all the interacting populations of species in an area? | A community | A population | A biome | A species | A community includes all species; a population is a single species.
M2#ecology-u03-10-q2@2: Along a mountainside, tree species replace each other gradually with no clear boundaries. Which view does this support? | Gleason's individualistic view | Clements's superorganism view | The competitive exclusion principle | The intermediate disturbance hypothesis | Gradual turnover supports species responding individually to conditions.
M3#ecology-u03-10-q3@3: An ecologist groups woodpeckers, nuthatches and treecreepers as bark-foraging insectivores. What concept is she using? | A guild of species exploiting the same resource in similar ways | A single trophic level that includes all of the consumers | A food chain linking a series of predators and their prey | A population of individuals belonging to one species | A guild groups species by how they use a shared resource, regardless of relatedness.
SEQ1#ecology-u03-10-q4@1: Order these trophic levels from the base of a food chain upwards. | Producers ; Primary consumers ; Secondary consumers ; Tertiary consumers | Energy passes from producers to herbivores and then to successive levels of carnivores.
SA2#ecology-u03-10-q5@3: Compare Clements's and Gleason's views of the ecological community. | Clements saw communities as integrated units, like organisms, developing towards a stable climax with tightly linked species and clear boundaries. Gleason saw them as chance assemblages of species, each responding individually to environmental conditions, with gradual boundaries. Gradient studies such as Whittaker's mostly support Gleason, though some species do form consistent associations. | Clements's view ; Gleason's view ; Evidence ; Conclusion
Q: What is species richness? | The number of species present in a community.
Q: What is a dominant species in a community? | A species with the most biomass or cover, such as oak in an oak wood.
Q: What layers make up the physical structure of a woodland? | Canopy, shrub, field and ground layers.
Q: How did Clements see ecological communities? | As integrated superorganisms developing to a predictable climax, with species tightly bound together.
Q: What did Whittaker's work in the Great Smoky Mountains find? | Species replaced each other gradually along environmental gradients, largely supporting Gleason's view.
Q: Name the trophic levels from the base of a food chain. | Producers, primary consumers, secondary consumers, tertiary consumers, plus decomposers.
Q: Why are most real food webs complex? | They include omnivory and many feeding links.
Q: In a pond community, give two primary consumers. | Water snails, mayfly nymphs or water fleas.
Q: Give an example of a guild in a pond community. | Filter feeders, including water fleas and some mussels.
Q: Why should community boundaries not be treated as sharp lines? | Along gradients species usually change gradually, and boundaries are often drawn for convenience.

## Keystone species and trophic cascades
LV: Introductory · Application
S: Some species have effects on their communities far greater than their abundance would suggest. This lesson covers keystone species, Paine's starfish experiments, sea otters and kelp forests, trophic cascades, and the debate over wolves in Yellowstone.
O: Define keystone species and trophic cascades
O: Describe the evidence from Paine's starfish and the sea otter–kelp system
O: Evaluate claims about trophic cascades in terrestrial ecosystems
PRE: What is an ecological community?
H: Keystone species
P: Robert Paine (1966) removed the starfish *Pisaster ochraceus* from rocky shore plots in Washington State. Without the starfish, mussels spread and crowded out other species; diversity fell from 15 species to 8. *Pisaster* was a **keystone species**: one whose impact on the community is disproportionately large relative to its abundance.
H: Trophic cascades
P: A **trophic cascade** occurs when a predator's effect on its prey spreads down to lower trophic levels.
- **Sea otters, urchins and kelp**: where sea otters were hunted out in the North Pacific, sea urchins increased and grazed kelp forests into "urchin barrens"; where otters returned, urchins fell and kelp recovered (Estes and Palmisano, 1974).
- **Wolves in Yellowstone**: after wolves were reintroduced in 1995–96, elk numbers fell and some streamside willows and aspens recovered.
H: Debate
P: The Yellowstone story is often told as a clear cascade, but researchers dispute how much was caused by wolves rather than by bears, cougars, human hunting, drought and changing elk behaviour. Cascades are easier to demonstrate in simple aquatic systems than in complex terrestrial ones.
X: Interpreting the kelp forest system.
> Otters eat sea urchins.
> Urchins graze kelp.
> Fewer otters → more urchins → less kelp.
> Kelp forests shelter many fish and invertebrates, so otters indirectly support high biodiversity.
K: Keystone species have large effects relative to their abundance; predators can trigger trophic cascades that change plant communities, though evidence is strongest in simpler systems.
!: Assuming every top predator is a keystone species. Keystone status must be shown by evidence; many predators have modest effects, and cascades can be weakened by other factors.
EV: established | Paine's starfish experiments and the sea otter–kelp system are classic, well-replicated examples of keystone effects and trophic cascades.
EV: contested | The strength of the wolf-driven trophic cascade in Yellowstone is debated (Hobbs et al., 2024, versus earlier studies).
T: Keystone species | A species with a disproportionately large effect on its community relative to its abundance
T: Trophic cascade | Effects of predators spreading down through lower trophic levels
T: Urchin barren | An area of seabed where sea urchins have grazed away kelp
SUM: Paine's starfish showed keystone predation maintains diversity.
SUM: Sea otters protect kelp forests by eating urchins.
SUM: Terrestrial cascades, such as Yellowstone, are more debated.
SRC: Paine R. T., "Food web complexity and species diversity", American Naturalist 100(910), 65–75 | primary | 1966
SRC: Estes J. A. and Palmisano J. F., "Sea otters: their role in structuring nearshore communities", Science 185(4156), 1058–1060 | primary | 1974
Q: What happened when Paine removed Pisaster starfish? | Mussels took over and the number of species in the plots fell.
Q: What is a trophic cascade? | Effects of a predator spreading down the food chain through its prey to lower trophic levels.
M1#ecology-u03-11-q1@1: Which species did Paine identify as a keystone predator? | The starfish Pisaster ochraceus | The mussel Mytilus californianus | The barnacle Chthamalus dalli | The sea urchin Strongylocentrotus | Removing the starfish caused a large loss of diversity.
M2#ecology-u03-11-q2@2: Sea otters are removed from a coastline. What is the most likely result? | Sea urchins increase and kelp forests decline | Kelp forests grow much denser and taller | Sea urchins disappear from the coastline | Fish diversity increases in the kelp forests | Without otters, urchins graze kelp heavily, creating barrens.
M3#ecology-u03-11-q3@3: A documentary claims wolves alone "changed the course of rivers" in Yellowstone. What is the most balanced evaluation? | Wolves likely contributed to changes, but other predators, hunting and climate also played roles, and the strength of the cascade is debated | The claim is proven beyond doubt by every study, because elk numbers fell and willows recovered in every valley after the wolves returned | Wolves had no effect at all on elk or vegetation, so the changes in the park must have been caused entirely by other factors | Rivers only change because of rainfall and geology, so any claim about wolves and rivers is irrelevant to ecology | Evidence supports some wolf effects, but researchers dispute how strong and direct they were.
TF1#ecology-u03-11-q4@1: A keystone species is always the most abundant species in a community. | false | Keystone species have large effects relative to their abundance; they are often not abundant.
SA2#ecology-u03-11-q5@3: Evaluate the evidence for trophic cascades in marine and terrestrial ecosystems. | In marine systems, experiments and natural comparisons, such as Paine's starfish and sea otters with urchins and kelp, give strong evidence of cascades. In terrestrial systems such as Yellowstone, wolves' return coincided with fewer elk and some plant recovery, but other predators, hunting, drought and behaviour changes make the cause harder to isolate, and studies disagree. Cascades appear strongest in simpler food webs. | Marine evidence ; Terrestrial evidence ; Confounding factors ; Conclusion on strength
Q: What is a keystone species? | A species whose impact on its community is disproportionately large relative to its abundance.
Q: By how much did diversity fall in Paine's plots after starfish removal? | From 15 species to 8.
Q: Why did mussels spread when Paine removed Pisaster? | Without the starfish eating them, mussels crowded out other species.
Q: What is an urchin barren? | An area of seabed where sea urchins have grazed away kelp.
Q: What happened where sea otters returned in the North Pacific? | Urchin numbers fell and kelp forests recovered.
Q: How do sea otters indirectly support high biodiversity? | By eating urchins, they protect kelp forests, which shelter many fish and invertebrates.
Q: What changes followed wolf reintroduction to Yellowstone in 1995–96? | Elk numbers fell and some streamside willows and aspens recovered.
Q: Besides wolves, what factors may explain changes in Yellowstone? | Bears, cougars, human hunting, drought and changing elk behaviour.
Q: In which systems are trophic cascades easiest to demonstrate? | Simple aquatic systems, compared with complex terrestrial ones.
Q: Why shouldn't every top predator be assumed to be a keystone species? | Keystone status must be shown by evidence; many predators have modest effects and cascades can be weakened by other factors.

## Species richness and evenness
LV: Introductory · Application
S: Biodiversity within a community has two parts: how many species there are and how evenly individuals are spread among them. This lesson covers richness and evenness, Simpson's diversity index with a worked example, and alpha, beta and gamma diversity.
O: Distinguish species richness from species evenness
O: Calculate Simpson's diversity index from field data
O: Describe alpha, beta and gamma diversity
PRE: What is an ecological community?
H: Richness and evenness
- **Species richness**: the number of species present.
- **Evenness**: how equal the abundances are. A community where one species makes up 95% of individuals is less even than one where species are equally common.
P: Two communities with the same richness can differ in diversity if one is dominated by a single species.
H: Simpson's index
E: D = 1 − [Σ n(n − 1) ÷ N(N − 1)] :: n = individuals of each species, N = total individuals; D ranges from 0 (no diversity) to near 1 (high diversity)
X: Two meadows, each with 20 plants of 3 species.
> Meadow A: 10, 5 and 5 plants. Σ n(n − 1) = 90 + 20 + 20 = 130; N(N − 1) = 20 × 19 = 380.
> D = 1 − 130 ÷ 380 = 0.66.
> Meadow B: 15, 3 and 2 plants. Σ n(n − 1) = 210 + 6 + 2 = 218; D = 1 − 218 ÷ 380 = 0.43.
> Same richness, but Meadow A is more diverse because it is more even.
H: Alpha, beta and gamma diversity
- **Alpha diversity**: diversity within a single site or habitat.
- **Beta diversity**: the change in species composition between sites.
- **Gamma diversity**: total diversity across a landscape or region.
K: Diversity combines richness and evenness; Simpson's index summarises both, and alpha, beta and gamma diversity describe diversity at different scales.
!: Comparing richness from samples of different sizes. Larger samples find more species, so comparisons need equal effort or methods such as rarefaction.
EV: established | Simpson's and Shannon indices are standard measures of community diversity.
EV: contested | Different diversity indices can rank communities differently, so the choice of index affects conclusions.
T: Species richness | The number of different species in a community
T: Evenness | How equally individuals are distributed among species
T: Beta diversity | The difference in species composition between sites
SUM: Diversity includes richness and evenness.
SUM: Simpson's index D = 1 − Σn(n − 1)/N(N − 1).
SUM: Alpha, beta and gamma diversity describe different scales.
SRC: Simpson E. H., "Measurement of diversity", Nature 163(4148), 688 | primary | 1949
SRC: Magurran A. E., Measuring Biological Diversity, Blackwell | secondary | 2004
Q: What is species evenness? | How equally individuals are spread among the species in a community.
Q: What is gamma diversity? | The total diversity of a landscape or region.
M1#ecology-u03-12-q1@1: What does a Simpson's index (1 − D form) close to 1 indicate? | High diversity | No diversity | Only one species present | A sampling error | Values near 1 mean many species with even abundances.
M2#ecology-u03-12-q2@2: A sample has 4, 4 and 2 individuals of three species. What is Simpson's index (1 − D form)? | 0.71 | 0.29 | 0.53 | 0.90 | Σ n(n − 1) = 12 + 12 + 2 = 26; N(N − 1) = 10 × 9 = 90; D = 1 − 26/90 = 0.71.
M3#ecology-u03-12-q3@3: Two woods each contain 12 tree species, but in one wood 90% of trees are beech. What can be concluded? | The beech-dominated wood has lower diversity because evenness is lower | Both woods have identical diversity, because richness is the same | The beech wood is more diverse because it has a dominant species | Diversity can't be compared without counting insects | Same richness but low evenness gives lower diversity.
NUM2#ecology-u03-12-q4@2: A sample has 10, 5 and 5 individuals of three species. What is Simpson's diversity index (1 − D form), to two decimal places? | 0.66 | 0.01 | index | D = 1 − (90 + 20 + 20)/(20 × 19) = 1 − 130/380 = 0.66.
SA2#ecology-u03-12-q5@2,3: Explain why species richness alone can give a misleading picture of biodiversity. | Richness counts species but ignores how many individuals of each there are. A community dominated by one species can have the same richness as one where all species are common, but it is less diverse and may be less resilient. Measures such as Simpson's index combine richness and evenness. Sample size also affects richness. | Ignores abundance ; Dominance example ; Indices combining both ; Sampling effects
Q: What is species evenness? Give an uneven example. | How equal species' abundances are; a community where one species makes up 95% of individuals is uneven.
Q: How can two communities with the same richness differ in diversity? | One may be dominated by a single species, making it less even and less diverse.
Q: What is the formula for Simpson's diversity index? | D = 1 − [Σ n(n − 1) ÷ N(N − 1)], where n is individuals of each species and N is total individuals.
Q: What is the range of Simpson's index D? | From 0 (no diversity) to near 1 (high diversity).
Q: In the meadow example, what is Simpson's index for 15, 3 and 2 plants? | 0.43, because Σ n(n − 1) = 218 and N(N − 1) = 380.
Q: Why is meadow A (10, 5, 5) more diverse than meadow B (15, 3, 2)? | Both have the same richness, but meadow A is more even.
Q: What is alpha diversity? | Diversity within a single site or habitat.
Q: What is beta diversity? | The change in species composition between sites.
Q: Why can't species richness from samples of different sizes be compared directly? | Larger samples find more species, so comparisons need equal effort or methods such as rarefaction.
Q: What two parts of biodiversity does Simpson's index summarise? | Species richness and evenness.

## Island biogeography
LV: Introductory · Application
S: The theory of island biogeography explains why larger, closer islands hold more species. This lesson covers the species–area relationship, MacArthur and Wilson's equilibrium model, the mangrove defaunation experiments, and applications to habitat fragments and reserves.
O: Describe the species–area relationship and its equation
O: Explain MacArthur and Wilson's equilibrium model of island biogeography
O: Apply island biogeography to habitat fragmentation and reserve design
PRE: Metapopulations
H: The species–area relationship
E: S = cA^{z} :: S species, A area, c and z constants; z is often about 0.2–0.35 for islands
P: Larger islands hold more species. On a log–log graph the relationship is a straight line with slope z. With z = 0.25, a ten-fold increase in area increases species by a factor of about 1.8.
H: The equilibrium model
P: MacArthur and Wilson (1967) proposed that the number of species on an island reflects a balance between **immigration** of new species and **extinction** of existing ones:
- **Immigration** falls as the island fills with species, and is lower on islands **far from the mainland**.
- **Extinction** rises with the number of species, and is higher on **small islands** (smaller populations).
- The **equilibrium** number of species is where the curves cross: highest on **large, near** islands.
H: Testing the model
P: Simberloff and Wilson (1969) fumigated small mangrove islands in Florida to remove all arthropods. Within about a year, species numbers returned to roughly their original levels, though the species themselves differed, supporting an equilibrium with turnover.
X: Applying the species–area relationship.
> A forest of 1,000 km^{2} holds 200 species of beetle; z = 0.25.
> If the forest is reduced to 100 km^{2}, area falls ten-fold.
> Species are predicted to fall by a factor of 10^{0.25} ≈ 1.78.
> Expected eventually: 200 ÷ 1.78 ≈ 112 species, though losses may take years to appear (extinction debt).
H: Habitat islands and reserves
P: Woodlands in farmland, lakes and mountain tops act as **habitat islands**. The theory informed the **SLOSS debate** (single large or several small reserves) and the use of corridors to improve connectivity.
K: Species number on islands rises with area and falls with isolation, reflecting a balance of immigration and extinction; the same logic applies to habitat fragments and reserve design.
!: Using the species–area equation as an exact prediction. It gives an approximate expectation; species differ in sensitivity, and losses may be delayed.
EV: established | The species–area relationship is one of the most consistent patterns in ecology.
EV: contested | The SLOSS debate has no single answer; several small reserves can hold more species in total in some cases (Fahrig, 2020).
T: Species–area relationship | The increase in number of species with the area sampled, often S = cA^z
T: Equilibrium theory of island biogeography | The idea that island species richness reflects a balance of immigration and extinction
T: Extinction debt | Future extinctions expected as a result of past habitat loss
SUM: S = cA^z: bigger areas hold more species.
SUM: Equilibrium richness is set by immigration (distance) and extinction (size).
SUM: Applies to habitat islands and reserve design.
SRC: MacArthur R. H. and Wilson E. O., The Theory of Island Biogeography, Princeton University Press | primary | 1967
SRC: Simberloff D. S. and Wilson E. O., "Experimental zoogeography of islands: the colonization of empty islands", Ecology 50(2), 278–296 | primary | 1969
SRC: Fahrig L., "Why do several small patches hold more species than few large patches?", Global Ecology and Biogeography 29(4), 615–628 | primary | 2020
Q: Which islands are predicted to have the most species? | Large islands close to the mainland.
Q: What did Simberloff and Wilson do? | Removed arthropods from small mangrove islands and recorded recolonisation.
M1#ecology-u03-13-q1@1: Why do small islands have higher extinction rates? | Their populations are smaller and more vulnerable to chance events | They receive more immigrants than large islands | Their climate is always harsher than on large islands | Small islands are always closer to the mainland | Small populations are more likely to go extinct through chance and limited resources.
M2#ecology-u03-13-q2@2: With z = 0.25, how does species number change if area increases 16-fold? | It doubles | It increases 16-fold | It increases 4-fold | It stays the same | S scales with A^{0.25}; 16^{0.25} = 2, so species double.
M3#ecology-u03-13-q3@3: A woodland is reduced to a tenth of its area, but a survey a year later finds almost no species have been lost. What best explains this? | An extinction debt: losses expected from reduced area may take years to occur | The species–area relationship does not apply to woodland habitats at all | Small woodlands always hold more species than large ones of the same type | The survey must have counted species over the wrong area of woodland | Populations in reduced habitat can persist for a time before declining to extinction.
NUM2#ecology-u03-13-q4@2: A reserve of 500 km^{2} holds 160 species. Using S = cA^z with z = 0.25, how many species would a reserve of 8,000 km^{2} be expected to hold? | 320 | 2% | species | 8,000 ÷ 500 = 16; 16^{0.25} = 2; so 160 × 2 = 320 species.
SA2#ecology-u03-13-q5@2,3: Explain how island biogeography theory can inform the design of nature reserves. | Larger reserves support more species, because extinction rates are lower in bigger populations. Reserves closer together or linked by corridors allow recolonisation, raising immigration. So reserves should be as large as possible and connected. However, several small reserves may sometimes hold more species in total, so design must also consider habitat variety and the needs of particular species. | Larger reserves ; Connectivity ; Link to immigration and extinction ; SLOSS nuance
Q: What is the species–area equation? | S = cA^{z}, where S is species number, A is area, and c and z are constants.
Q: What value does z often take for islands? | About 0.2–0.35.
Q: What shape is the species–area relationship on a log–log graph? | A straight line with slope z.
Q: With z = 0.25, how much does a ten-fold increase in area raise species number? | By a factor of about 1.8.
Q: How does distance from the mainland affect immigration in the equilibrium model? | Immigration is lower on islands far from the mainland.
Q: How is the equilibrium number of species found in MacArthur and Wilson's model? | It is where the immigration and extinction curves cross.
Q: What did recolonisation of Simberloff and Wilson's mangrove islands show? | Species numbers returned to roughly original levels within a year, but with different species, supporting equilibrium with turnover.
Q: What is extinction debt? | Future extinctions expected as a result of past habitat loss.
Q: What is the SLOSS debate? | The debate over whether to create a single large or several small reserves.
Q: Why shouldn't the species–area equation be used as an exact prediction? | It gives an approximate expectation; species differ in sensitivity and losses may be delayed.

## Ecological succession
LV: Introductory · Foundation
S: Succession is the change in the species composition of a community over time. This lesson explains the general pattern of succession, the changes in conditions and diversity along the way, and the three mechanisms proposed by Connell and Slatyer.
O: Describe the general pattern of ecological succession
O: Explain how conditions, biomass and diversity change during succession
O: Compare the facilitation, tolerance and inhibition models
PRE: What is an ecological community?
H: The pattern
- **Pioneer species** colonise first: fast-growing, good dispersers, tolerant of harsh conditions (lichens, mosses, annual weeds).
- They change conditions: adding organic matter, building soil, providing shelter.
- **Intermediate** species, such as grasses and shrubs, replace them.
- Later, slow-growing, shade-tolerant, competitive species such as trees dominate.
P: The sequence of communities is a **sere**; each stage is a **seral stage**.
H: Changes during succession
- **Soil** becomes deeper and richer in organic matter and nutrients.
- **Biomass** and structural complexity increase.
- **Species diversity** usually rises, then may fall slightly in late stages as dominant trees shade out others.
- **Microclimate** becomes less extreme: more shade, humidity and shelter.
H: Mechanisms (Connell and Slatyer, 1977)
- **Facilitation**: early species make conditions suitable for later ones.
- **Tolerance**: later species tolerate lower resource levels and outcompete earlier species, which neither help nor hinder them.
- **Inhibition**: early species resist invasion; later species replace them only when they die or are damaged.
X: Succession on bare chalk spoil.
> Year 1–2: annual weeds and mosses colonise.
> Years 3–10: perennial grasses and herbs, then hawthorn scrub.
> Decades later: ash and oak woodland, unless grazing or cutting prevents it.
> Each stage changes soil and shade, allowing the next.
K: Succession replaces pioneer species with longer-lived, more competitive species as soil, biomass and shelter develop; facilitation, tolerance and inhibition can all drive it.
!: Assuming succession always follows one fixed path to the same end point. The sequence depends on chance arrivals, disturbance and local conditions, and different mechanisms operate at different stages.
EV: established | Changes in soil, biomass and species composition during succession are well documented.
EV: contested | Which of Connell and Slatyer's mechanisms dominates varies between systems; most successions involve a mix.
T: Succession | Directional change in community composition over time
T: Pioneer species | The first species to colonise a new or disturbed area
T: Sere | The sequence of communities in a succession
SUM: Pioneers are replaced by longer-lived, competitive species.
SUM: Soil, biomass and diversity increase during succession.
SUM: Facilitation, tolerance and inhibition are proposed mechanisms.
SRC: Connell J. H. and Slatyer R. O., "Mechanisms of succession in natural communities and their role in community stability and organization", American Naturalist 111(982), 1119–1144 | primary | 1977
SRC: Begon M., Townsend C. R. and Harper J. L., Ecology: From Individuals to Ecosystems, 4th edition, Blackwell | secondary | 2006
Q: What is a pioneer species? | One of the first species to colonise a new or disturbed area, tolerant of harsh conditions and good at dispersing.
Q: What is the facilitation model of succession? | Early species change conditions in ways that make the site suitable for later species.
M1#ecology-u03-14-q1@1: Which is a typical pioneer species on bare rock? | Lichen | Oak tree | Beech tree | Holly | Lichens tolerate harsh conditions and begin weathering rock and building soil.
M2#ecology-u03-14-q2@2: How does soil usually change during succession? | It becomes deeper and richer in organic matter | It becomes thinner and poorer in nutrients | It doesn't change at all | It becomes saltier at every stage | Decaying organisms add organic matter, deepening and enriching soil.
M3#ecology-u03-14-q3@3: Established grass on an abandoned field prevents tree seedlings from establishing until the grass is disturbed. Which mechanism does this illustrate? | Inhibition | Facilitation | Tolerance | Competitive exclusion of the grass | Early colonists resist invasion until they are removed or damaged.
SEQ1#ecology-u03-14-q4@1: Order the stages of succession on bare ground. | Pioneer species such as mosses and lichens ; Grasses and herbs ; Shrubs ; Woodland | Each stage alters conditions, allowing later stages to establish.
SA2#ecology-u03-14-q5@2,3: Explain how pioneer species change conditions to allow other species to colonise. | Pioneers such as lichens and mosses weather rock and trap particles; when they die, they add organic matter, forming thin soil that holds water and nutrients. Nitrogen-fixing plants add nitrogen. They provide shelter and moisture. These changes allow species that couldn't survive the harsh early conditions to establish, and these then outcompete the pioneers. | Soil formation ; Nutrient addition ; Shelter and microclimate ; Replacement of pioneers
Q: What is ecological succession? | Directional change in the species composition of a community over time.
Q: What traits do pioneer species usually have? | Fast growth, good dispersal and tolerance of harsh conditions.
Q: How do pioneer species change conditions? | By adding organic matter, building soil and providing shelter.
Q: What is a sere? | The sequence of communities in a succession; each stage is a seral stage.
Q: What happens to biomass and structural complexity during succession? | Both increase.
Q: How does species diversity usually change during succession? | It usually rises, then may fall slightly in late stages as dominant trees shade out others.
Q: How does microclimate change during succession? | It becomes less extreme, with more shade, humidity and shelter.
Q: What is the tolerance model of succession? | Later species tolerate lower resource levels and outcompete earlier species, which neither help nor hinder them.
Q: What is the inhibition model of succession? | Early species resist invasion; later species replace them only when they die or are damaged.
Q: Why doesn't succession always follow one fixed path to the same end point? | The sequence depends on chance arrivals, disturbance and local conditions, and different mechanisms operate at different stages.

## Primary and secondary succession
LV: Introductory · Application
S: Succession can begin on bare ground with no soil or on land where soil remains after disturbance. This lesson compares primary and secondary succession, with examples from sand dunes, glacial retreat, Surtsey and abandoned farmland.
O: Distinguish primary from secondary succession
O: Describe a psammosere on sand dunes
O: Explain why secondary succession is usually faster
PRE: Ecological succession
H: Primary succession
P: **Primary succession** occurs on newly exposed surfaces with **no soil**: bare rock after glacial retreat, lava flows, new volcanic islands, sand dunes.
- **Glacier Bay**, Alaska: as glaciers retreated over two centuries, land progressed from bare rock to mosses, then nitrogen-fixing alder, then spruce forest.
- **Surtsey**, a volcanic island that formed off Iceland in 1963, has been monitored as plants and animals arrived.
H: Sand dune succession (psammosere)
- **Embryo dunes**: sea rocket and sand couch grass tolerate salt and shifting sand.
- **Yellow dunes**: **marram grass** traps sand and grows up through it, stabilising dunes.
- **Grey dunes**: humus darkens the sand; more species, mosses and lichens.
- **Dune slacks** and **heath or woodland** further inland on older, more acidic soils.
P: Sefton Coast dunes in north-west England show this sequence across a few hundred metres.
H: Secondary succession
P: **Secondary succession** occurs where a community has been removed but **soil remains**: after fire, felling, flooding or abandonment of farmland. It is usually **faster** than primary succession because soil, seeds and roots remain.
X: An abandoned arable field in southern England.
> Year 1: annual weeds such as poppy and groundsel germinate from the seed bank.
> Years 2–5: perennial grasses and herbs take over.
> Years 5–20: bramble and hawthorn scrub establish.
> After several decades: young woodland of oak and ash, as in the Broadbalk Wilderness at Rothamsted.
K: Primary succession starts without soil and is slow; secondary succession starts with soil, seeds and roots and is faster; sand dunes show a clear primary sequence from marram to heath.
!: Assuming secondary succession always returns to the original community. The result depends on seed sources, soil changes and grazing; abandoned farmland may develop differently from ancient woodland.
EV: established | The Broadbalk and Geescroft wildernesses at Rothamsted, abandoned in the 1880s, became woodland, providing long-term evidence of secondary succession.
EV: established | Glacier Bay and Surtsey are classic long-term studies of primary succession.
T: Primary succession | Succession on newly formed or exposed surfaces with no soil
T: Secondary succession | Succession where soil remains after a community has been disturbed or removed
T: Psammosere | The sequence of communities in sand dune succession
SUM: Primary succession starts without soil; secondary with soil.
SUM: Sand dunes progress from embryo to yellow to grey dunes and beyond.
SUM: Secondary succession is faster because seeds and soil remain.
SRC: Chapin F. S. et al., "Mechanisms of primary succession following deglaciation at Glacier Bay, Alaska", Ecological Monographs 64(2), 149–175 | primary | 1994
SRC: Harmer R., Peterken G., Kerr G. and Poulton P., "Vegetation changes during 100 years of development of two secondary woodlands on abandoned arable land", Biological Conservation 101(3), 291–304 | primary | 2001
Q: What is the role of marram grass in sand dune succession? | It traps and stabilises sand by growing up through it, building yellow dunes.
Q: Why is secondary succession usually faster than primary succession? | Soil, seeds and roots remain after disturbance.
M1#ecology-u03-15-q1@1: Which is an example of primary succession? | Colonisation of a new volcanic island | Regrowth after a woodland fire | Recovery of an abandoned field | Regrowth after logging | A new island has no soil, so succession begins from bare rock.
M2#ecology-u03-15-q2@2: Why do grey dunes support more species than yellow dunes? | Humus has built up, improving water and nutrient retention | They are closer to the sea, so they are wetter and milder | They have more shifting sand, which creates new open ground | They receive more salt spray, which only some plants tolerate | Organic matter accumulates over time, improving conditions for more plants.
M3#ecology-u03-15-q3@3: An abandoned field near ancient woodland becomes oak woodland in 50 years, but a similar field far from any woodland remains scrub. What best explains the difference? | Seed sources: the first field received tree seeds from nearby woodland | The second field must have undergone primary rather than secondary succession | Soil cannot form on abandoned fields that are far from existing woodland | Scrub is always the final, stable stage of succession on abandoned fields | Colonisation depends on dispersal from nearby seed sources.
MATCH1#ecology-u03-15-q4@1: Match each dune zone to its typical species. | Embryo dune = Sea rocket and sand couch ; Yellow dune = Marram grass ; Grey dune = Mosses, lichens and more herbs ; Dune heath = Heather | Each zone reflects increasing age and soil development inland.
SA2#ecology-u03-15-q5@3: Compare primary and secondary succession. | Primary succession starts on bare surfaces with no soil, such as rock or sand, so pioneers must build soil first and the process is slow, often centuries. Secondary succession follows disturbance where soil, seeds and roots remain, so it starts further along and is faster, often decades. Both show increasing biomass and soil development, but the route depends on local conditions, seed sources and disturbance. | Primary starting conditions ; Secondary starting conditions ; Speed difference ; Similarities and variation
Q: What is primary succession? | Succession on newly formed or exposed surfaces with no soil.
Q: Give four surfaces where primary succession occurs. | Bare rock after glacial retreat, lava flows, new volcanic islands and sand dunes.
Q: What sequence followed glacial retreat at Glacier Bay, Alaska? | Bare rock, then mosses, then nitrogen-fixing alder, then spruce forest.
Q: What is Surtsey and why is it studied? | A volcanic island formed off Iceland in 1963, monitored as plants and animals arrived.
Q: Which species colonise embryo dunes? | Sea rocket and sand couch grass, which tolerate salt and shifting sand.
Q: What is a psammosere? | The sequence of communities in sand dune succession.
Q: What darkens the sand of grey dunes? | Humus.
Q: Where in England can the full dune sequence be seen over a few hundred metres? | The Sefton Coast dunes in north-west England.
Q: What is secondary succession? Give two triggers. | Succession where soil remains after a community is removed, for example after fire, felling, flooding or farmland abandonment.
Q: Why may abandoned farmland not return to its original community? | The result depends on seed sources, soil changes and grazing.

## Climax communities and plagioclimax
LV: Introductory · Application
S: Succession tends towards a relatively stable climax community, but human activity often holds communities at earlier stages. This lesson covers the climatic climax, plagioclimax and deflected succession, with British examples such as heather moorland and chalk grassland.
O: Define a climax community and the climatic climax in Britain
O: Explain plagioclimax and deflected succession with examples
O: Evaluate the management of plagioclimax habitats for conservation
PRE: Primary and secondary succession
H: Climax communities
P: A **climax community** is a relatively stable community at the end of succession, in balance with the climate and soil. In much of lowland Britain, the **climatic climax** would be **deciduous woodland**, dominated by oak, with beech, ash and others on suitable soils.
P: Modern ecologists see climaxes as **dynamic**, with gaps from fallen trees and ongoing change, rather than fixed end points.
H: Plagioclimax and deflected succession
P: A **plagioclimax** is a community held at an earlier stage by human activity, a process called **deflected** or **arrested succession**.
- **Heather moorland**: maintained by grazing and rotational burning ("muirburn") for grouse.
- **Chalk grassland**: maintained by sheep and rabbit grazing.
- **Lowland heath**: maintained by grazing, cutting and burning.
- **Hay meadows**: maintained by mowing and grazing.
X: Managing chalk grassland.
> Without grazing, chalk grassland develops coarse grasses, then hawthorn scrub, then woodland.
> Species such as orchids and chalkhill blue butterflies decline.
> Conservation managers reintroduce sheep or cattle grazing and clear scrub.
> The habitat is maintained as a plagioclimax.
H: Should we maintain plagioclimaxes?
- **For**: many are species-rich and support rare species; some are cultural landscapes valued for centuries.
- **Against or debated**: burning moorland may damage peat, increase carbon emissions and affect water quality; some argue for "rewilding" to let succession continue.
K: Succession tends towards a climax, in lowland Britain usually oak-dominated woodland; human management holds many valued habitats as plagioclimaxes through grazing, cutting and burning.
!: Assuming the climax community is always the most valuable for conservation. Many species-rich habitats, such as chalk grassland, are plagioclimaxes that disappear if succession is allowed to continue.
EV: established | Chalk grassland and lowland heath depend on grazing or other management to prevent succession to scrub and woodland.
EV: contested | The environmental costs and benefits of moorland burning are disputed; England restricted burning on deep peat in protected sites from 2021, and the rules have since been reviewed; check the current position.
T: Climax community | A relatively stable community at the end of succession, in balance with climate and soil
T: Plagioclimax | A community held at an earlier successional stage by human activity
T: Deflected succession | Succession prevented from reaching the climax by human or other interference
SUM: The climatic climax in lowland Britain is mainly deciduous woodland.
SUM: Grazing, burning and cutting maintain plagioclimaxes.
SUM: Managing plagioclimaxes involves trade-offs.
SRC: Rodwell J. S. (ed.), British Plant Communities, Cambridge University Press | secondary | 1991
SRC: Department for Environment, Food and Rural Affairs, Heather and grass burning: rules and applying for a licence | guidance | 2025 | https://www.gov.uk/guidance/heather-and-grass-burning-apply-for-a-licence
Q: What is a plagioclimax? | A community held at an earlier stage of succession by human activity.
Q: What would be the climatic climax community in most of lowland Britain? | Deciduous woodland, mainly dominated by oak.
M1#ecology-u03-16-q1@1: Which habitat is a plagioclimax in Britain? | Heather moorland maintained by burning and grazing | Ancient oak woodland left to develop naturally | A newly formed volcanic island being colonised | A sand dune at the embryo stage near the shore | Moorland is held below woodland by management.
M2#ecology-u03-16-q2@2: Grazing stops on a chalk grassland reserve. What is the most likely result over decades? | Scrub and then woodland replace the grassland | The grassland becomes more species-rich indefinitely | The site returns to bare chalk | Nothing changes because grassland is the climax | Without grazing, succession resumes towards scrub and woodland.
M3#ecology-u03-16-q3@3: Conservationists debate whether to keep burning a heather moor or let it develop into woodland. Which is the best summary of the trade-off? | Burning maintains heather and species of open moor but may damage peat and release carbon; letting succession proceed benefits woodland species but loses moorland habitat | Burning has only benefits and no costs of any kind, because heather recovers quickly and peat is unaffected by fire, so it should always continue | Woodland is always worthless for conservation in the uplands, so the moor should be burned indefinitely whatever the effects on peat or carbon | The choice has no effect on biodiversity, because the same species live on heather moorland and in upland woodland | Management choices favour different species and ecosystem services.
TF1#ecology-u03-16-q4@1: Modern ecologists see climax communities as completely fixed and unchanging. | false | Climaxes are now seen as dynamic, with gaps, disturbance and ongoing change.
SA2#ecology-u03-16-q5@3: Evaluate whether conservation should maintain plagioclimax habitats or allow succession to continue. | Plagioclimaxes such as chalk grassland and heath are often species-rich, support rare species and are culturally valued, so management is justified. But management can be costly and, in the case of moorland burning, may harm peat, carbon storage and water. Allowing succession or rewilding can benefit woodland species and reduce management costs. The best choice depends on the site, the species present and wider goals such as carbon storage. | Value of plagioclimaxes ; Costs or harms of management ; Benefits of succession or rewilding ; Site-specific judgement
Q: What is a climax community? | A relatively stable community at the end of succession, in balance with climate and soil.
Q: How do modern ecologists view climax communities? | As dynamic, with gaps from fallen trees and ongoing change, not fixed end points.
Q: What is deflected succession? | Succession prevented from reaching the climax by human or other interference.
Q: How is heather moorland maintained as a plagioclimax? | By grazing and rotational burning (muirburn) for grouse.
Q: How are hay meadows maintained? | By mowing and grazing.
Q: What happens to chalk grassland without grazing? | Coarse grasses, then hawthorn scrub, then woodland develop, and orchids and chalkhill blue butterflies decline.
Q: How do conservation managers maintain chalk grassland? | By reintroducing sheep or cattle grazing and clearing scrub.
Q: Give two arguments for maintaining plagioclimaxes. | Many are species-rich and support rare species, and some are cultural landscapes valued for centuries.
Q: What are the concerns about burning moorland? | It may damage peat, increase carbon emissions and affect water quality.
Q: Why isn't the climax community always the most valuable for conservation? | Many species-rich habitats, such as chalk grassland, are plagioclimaxes that disappear if succession continues.

## Disturbance and the intermediate disturbance hypothesis
LV: Introductory · Evaluation
S: Disturbances such as storms, fire and grazing disrupt communities and reset succession. This lesson defines disturbance, explains Connell's intermediate disturbance hypothesis, and evaluates the evidence for and against it.
O: Define disturbance and describe its frequency, intensity and scale
O: Explain the intermediate disturbance hypothesis
O: Evaluate the evidence for the intermediate disturbance hypothesis
PRE: Ecological succession
H: Disturbance
P: A **disturbance** is a relatively discrete event that removes organisms or biomass and opens up space or resources, such as storms, floods, fire, landslides, tree falls, grazing or trampling. Disturbances vary in **frequency**, **intensity** and **spatial scale**. Many communities are a **mosaic** of patches at different stages of recovery.
H: The intermediate disturbance hypothesis
P: Joseph Connell (1978) proposed that species diversity is highest at **intermediate** levels of disturbance:
- **Low disturbance**: competitive dominants exclude other species.
- **High disturbance**: only a few hardy, fast-colonising species survive.
- **Intermediate disturbance**: both colonisers and competitors coexist.
X: Boulders on a rocky shore (Sousa, 1979).
> Small boulders are overturned often by waves: few species survive.
> Large boulders are rarely moved: a dominant red alga takes over.
> Medium-sized boulders are moved occasionally and have the most species.
> The pattern fits the intermediate disturbance hypothesis.
H: Evidence and criticism
- Some studies, such as Sousa's boulders and some coral reef and grassland studies, support the hypothesis.
- Reviews find the predicted hump-shaped pattern in only a minority of studies (Mackey and Currie, 2001).
- Fox (2013) argued that the theoretical basis is flawed and the hypothesis should be abandoned; others argue it remains useful when combined with productivity and other factors.
K: Disturbance removes organisms and resets succession; the intermediate disturbance hypothesis predicts peak diversity at moderate disturbance, but evidence is mixed.
!: Treating the hypothesis as an established law. Many studies find no hump-shaped pattern, and diversity–disturbance relationships depend on productivity, scale and the species involved.
EV: contested | Reviews find the intermediate disturbance pattern in only a minority of studies (Mackey and Currie, 2001).
EV: established | Disturbance creates patchy mosaics that can increase diversity at the landscape scale.
T: Disturbance | A discrete event that removes organisms or biomass and frees space or resources
T: Intermediate disturbance hypothesis | The idea that diversity is highest at moderate levels of disturbance
T: Patch dynamics | The view of communities as mosaics of patches at different stages after disturbance
SUM: Disturbances vary in frequency, intensity and scale.
SUM: The IDH predicts diversity peaks at intermediate disturbance.
SUM: Evidence is mixed and the hypothesis is debated.
SRC: Connell J. H., "Diversity in tropical rain forests and coral reefs", Science 199(4335), 1302–1310 | primary | 1978
SRC: Sousa W. P., "Disturbance in marine intertidal boulder fields: the nonequilibrium maintenance of species diversity", Ecology 60(6), 1225–1239 | primary | 1979
SRC: Fox J. W., "The intermediate disturbance hypothesis should be abandoned", Trends in Ecology and Evolution 28(2), 86–92 | primary | 2013
Q: What does the intermediate disturbance hypothesis predict? | That species diversity is highest at intermediate levels of disturbance.
Q: What did Sousa find on rocky shore boulders? | Medium-sized boulders, disturbed occasionally, supported the most species.
M1#ecology-u03-17-q1@1: Which is an example of a disturbance? | A storm that fells trees in a forest | A gradual change in average rainfall over centuries | Slow soil formation under a woodland | The growth of a tree from a seedling | A storm is a discrete event that removes biomass and frees space.
M2#ecology-u03-17-q2@2: According to the IDH, why is diversity low where disturbance is rare? | Competitive dominants exclude other species | Only fast colonisers can survive | All species are killed regularly | Disturbance adds new species constantly | Without disturbance, the best competitors take over.
M3#ecology-u03-17-q3@3: A review of 100 studies finds the predicted hump-shaped pattern in only 20. What is the most reasonable conclusion? | The IDH isn't a general rule; other factors often shape diversity–disturbance relationships | The IDH has been proven correct in all ecosystems, as most studies support it | Disturbance has no effect on diversity anywhere, so the hypothesis should be dropped | The other 80 studies must all have been carried out incorrectly | A pattern found in a minority of studies can't be treated as universal.
TF1#ecology-u03-17-q4@1: Disturbance can increase diversity at the landscape scale by creating a mosaic of patches. | true | Patches at different stages support different species, increasing overall diversity.
SA2#ecology-u03-17-q5@3: Evaluate the intermediate disturbance hypothesis. | It offers a simple explanation: at low disturbance, competitors exclude others; at high disturbance, few species survive; at intermediate levels, both coexist. Some field studies, such as Sousa's boulders, support it. But reviews find the hump-shaped pattern in only a minority of cases, its theoretical basis has been challenged, and diversity depends on productivity, scale and history. It is best seen as one possible pattern, not a general law. | Explanation ; Supporting evidence ; Contradictory evidence and criticism ; Conclusion
Q: What is a disturbance in ecology? | A relatively discrete event that removes organisms or biomass and opens up space or resources.
Q: In what three ways do disturbances vary? | In frequency, intensity and spatial scale.
Q: What is patch dynamics? | The view of communities as mosaics of patches at different stages of recovery after disturbance.
Q: Who proposed the intermediate disturbance hypothesis, and when? | Joseph Connell, in 1978.
Q: According to the IDH, why is diversity low where disturbance is very high? | Only a few hardy, fast-colonising species survive.
Q: Why does intermediate disturbance allow high diversity according to the IDH? | Both colonisers and competitors can coexist.
Q: Why did large boulders have few species in Sousa's study? | They were rarely moved, so a dominant red alga took over.
Q: What did Mackey and Currie's 2001 review find about the IDH? | The predicted hump-shaped pattern appeared in only a minority of studies.
Q: What did Fox argue about the IDH in 2013? | That its theoretical basis is flawed and the hypothesis should be abandoned.
Q: What do diversity–disturbance relationships depend on besides disturbance? | Productivity, scale and the species involved.

## Invasive non-native species
LV: Introductory · Application
S: Invasive non-native species are introduced outside their natural range and cause harm to ecosystems, the economy or health. This lesson covers how species are introduced, why some become invasive, UK examples and costs, and how invasions are managed.
O: Define non-native and invasive non-native species
O: Explain why some introduced species become invasive
O: Describe the impacts and management of invasive species in the UK
PRE: Intraspecific and interspecific competition
H: Definitions and pathways
- **Non-native** (alien) species are introduced by people outside their natural range.
- **Invasive non-native species** (INNS) spread and cause environmental, economic or health harm.
- **Pathways**: deliberate introduction (garden plants, game animals), escapes (pets, fish farms), and accidental transport (ballast water, timber, hitchhiking on equipment).
P: Williamson's **"tens rule"** suggests that roughly 1 in 10 introduced species establishes in the wild and about 1 in 10 of those becomes a pest, though the rule is a rough guide.
H: Why some become invasive
- **Enemy release**: no natural predators, parasites or diseases in the new range.
- **Fast growth and reproduction**, broad tolerance, vegetative spread.
- **Disturbed habitats** that are easy to colonise.
- **Novel weapons**, such as chemicals native species haven't encountered.
H: UK examples
- **Grey squirrel**: outcompetes red squirrels and carries squirrelpox.
- **Japanese knotweed**: spreads from root fragments, damages structures and riverbanks.
- **Himalayan balsam**: forms dense stands on riverbanks; dies back in winter, increasing erosion.
- **Signal crayfish**: carries crayfish plague, devastating native white-clawed crayfish.
P: Invasive species cost the British economy billions of pounds a year through control, damage and lost production.
H: Management
- **Prevention** (biosecurity, "Check, Clean, Dry" for water users) is cheapest.
- **Early detection and rapid eradication** of new arrivals.
- **Control** of established species: removal, herbicides, trapping, biological control (such as a psyllid insect released against Japanese knotweed).
- Legislation: the Wildlife and Countryside Act 1981 and the Invasive Alien Species (Enforcement and Permitting) Order 2019.
X: Himalayan balsam on a river.
> It was introduced as a garden plant in 1839 and now lines many rivers.
> Its explosive seed pods spread seeds several metres, and water carries them downstream.
> Volunteers pull plants before seeding, working from upstream to downstream.
> Repeated over several years, this depletes the seed bank.
K: Invasive non-native species spread and cause harm, helped by enemy release and disturbed habitats; prevention and early action are far cheaper than long-term control.
!: Assuming all non-native species are harmful. Most introduced species don't become invasive, and some, such as many crops and garden plants, cause no harm.
EV: established | Invasive species are one of the main direct drivers of global biodiversity loss (IPBES, 2023).
EV: contested | The tens rule is an approximate generalisation; establishment and spread rates vary widely between groups.
T: Invasive non-native species | A species introduced outside its range that spreads and causes harm
T: Enemy release hypothesis | The idea that introduced species thrive because they escape their natural enemies
T: Biosecurity | Measures to prevent the introduction and spread of harmful organisms
SUM: INNS are introduced by people and cause harm.
SUM: Enemy release and disturbance help invasions.
SUM: Prevention and early detection are the most effective management.
SRC: IPBES, Thematic Assessment Report on Invasive Alien Species and their Control | data | 2023 | https://www.ipbes.net/ias
SRC: Williamson M., Biological Invasions, Chapman and Hall | secondary | 1996
SRC: GB Non-Native Species Secretariat, Check, Clean, Dry | guidance | 2024 | https://www.nonnativespecies.org/what-can-i-do/check-clean-dry/
Q: What is the enemy release hypothesis? | Introduced species thrive because they lack their natural predators, parasites and diseases.
Q: What is the "Check, Clean, Dry" campaign? | A biosecurity campaign asking water users to check, clean and dry equipment to stop spreading invasive species.
M1#ecology-u03-18-q1@1: Which is an invasive non-native species in the UK? | Japanese knotweed | Common oak | Red squirrel | English bluebell | Japanese knotweed was introduced and spreads aggressively; the others are native.
M2#ecology-u03-18-q2@2: Why has the grey squirrel caused red squirrels to decline? | It outcompetes them and carries squirrelpox virus, which kills reds | Red squirrels prey on young grey squirrels, which draws them into conflict | Grey squirrels have no effect on reds; the decline is due to climate only | Red squirrels prefer to live alongside greys, which crowds them out of woods | Competition for food and disease transmission both harm reds.
M3#ecology-u03-18-q3@3: A council must choose how to spend limited money on invasive species. Which strategy is usually most cost-effective? | Prevention and rapid eradication of new arrivals before they spread | Waiting until a species is widespread before acting | Spending everything on control of the most widespread species | Ignoring invasive species altogether | Costs rise steeply once a species is established; early action is far cheaper.
TF1#ecology-u03-18-q4@1: All non-native species become invasive. | false | Most introduced species don't establish or cause harm; only a small proportion become invasive.
SA2#ecology-u03-18-q5@2,3: Explain why some introduced species become invasive. | In their new range they may lack natural predators, parasites and diseases (enemy release). Many grow and reproduce quickly, tolerate a wide range of conditions or spread vegetatively. Disturbed habitats offer easy colonisation. Some have novel chemical or other traits native species can't cope with. Human activity can repeatedly introduce and spread them. | Enemy release ; Life-history traits ; Disturbed habitats ; Novel traits or repeated introduction
Q: What is a non-native species? | A species introduced by people outside its natural range.
Q: What are the three main pathways for introducing non-native species? | Deliberate introduction, escapes, and accidental transport such as ballast water, timber or hitchhiking on equipment.
Q: What does Williamson's tens rule suggest? | About 1 in 10 introduced species establishes in the wild and about 1 in 10 of those becomes a pest.
Q: What are novel weapons in invasion ecology? | Chemicals of an introduced species that native species haven't encountered.
Q: How does Japanese knotweed spread and cause damage? | It spreads from root fragments and damages structures and riverbanks.
Q: Why does Himalayan balsam increase riverbank erosion? | It forms dense stands that die back in winter.
Q: How have signal crayfish harmed native crayfish? | They carry crayfish plague, devastating native white-clawed crayfish.
Q: What biological control agent has been released against Japanese knotweed? | A psyllid insect.
Q: Why do volunteers pull Himalayan balsam from upstream to downstream? | Water carries seeds downstream, so working downstream stops cleared areas being reseeded.
Q: Name two pieces of UK legislation on invasive species. | The Wildlife and Countryside Act 1981 and the Invasive Alien Species (Enforcement and Permitting) Order 2019.
`;
