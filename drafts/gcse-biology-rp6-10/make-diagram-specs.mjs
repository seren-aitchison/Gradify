import fs from "fs";
const DIR = "/home/user/Gradify/kit/diagrams/specs/";
const base = (id, lesson, title, caption, alt, description) => ({ id: `bio-gcse-${id}`, renderer: "flow", course: "biology", unit: "u15", lesson, title, caption, alt, description });
const T = ["a4", "a1", "a2", "a5", "a3", "a1"];
const chain = (n) => [...Array(n - 1)].map((_, i) => ({ from: "abcdef"[i], to: "abcdef"[i + 1] }));
function steps(id, lesson, title, caption, alt, rows) { // rows: [label, sub, description]
  const s = base(id, lesson, title, caption, alt, rows.map((r) => r[2]));
  s.layout = "grid"; s.nodes = rows.map(([label, sub], i) => ({ id: "abcdef"[i], label, sub, tone: T[i], col: i % 3, row: Math.floor(i / 3) }));
  s.edges = chain(rows.length); return s;
}
function line(id, lesson, title, caption, alt, rows) {
  const s = base(id, lesson, title, caption, alt, rows.map((r) => r[2]));
  s.layout = "line"; s.nodes = rows.map(([label, sub], i) => ({ id: "abcdef"[i], label, sub, tone: ["a1", "a2", "a4", "a3", "a5"][i] }));
  s.edges = chain(rows.length); return s;
}
function fair(id, lesson, title, caption, alt, iv, dv, cv, extra) {
  const s = base(id, lesson, title, caption, alt, [`Independent variable, the one you change: ${iv}.`, `Dependent variable, the one you measure: ${dv}.`, `Control variables, kept the same: ${cv}.`, ...(extra ? [extra] : [])]);
  s.layout = "grid"; s.nodes = [{ id: "m", label: "a fair test", sub: "", tone: "a4", col: 1, row: 0 }, { id: "a", label: "independent variable", sub: iv, tone: "a1", col: 0, row: 1 }, { id: "b", label: "dependent variable", sub: dv, tone: "a2", col: 1, row: 1 }, { id: "c", label: "control variables", sub: cv, tone: "a5", col: 2, row: 1 }];
  s.edges = [{ from: "m", to: "a" }, { from: "m", to: "b" }, { from: "m", to: "c" }]; return s;
}
const L5 = "Investigating amylase and pH", L6 = "Light intensity and photosynthesis", L7 = "Measuring reaction time", L8 = "Seedlings, light and gravity", L9 = "Sampling with quadrats and transects", L10 = "Temperature and the decay of milk";
const out = [
  steps("amylase-method", L5, "Timing amylase at one pH", "Warm the starch, buffer and amylase to the same temperature in a water bath. Mix the buffer and starch, add the amylase and start the timer. Every 10 seconds, test a drop of the mixture with iodine on a spotting tile, until the iodine no longer turns blue-black.", "Six boxes in order: iodine drops on a spotting tile; warm starch, buffer and amylase in a water bath; mix buffer and starch, add amylase and start the timer; every 10 seconds add a drop to iodine; stop when the iodine stays orange-brown; repeat at other pH values.", [
    ["iodine on a spotting tile", "one drop in each dip", "Put a drop of iodine solution in each dip of a spotting tile."],
    ["warm the solutions", "water bath, e.g. 35 °C", "Warm the starch, the pH buffer and the amylase in a water bath until all are at the same temperature."],
    ["mix and start", "buffer + starch, then amylase; start the timer", "Mix the buffer with the starch, then add the amylase and start the timer at once."],
    ["sample every 10 s", "a drop onto fresh iodine", "Every 10 seconds, put a drop of the mixture onto a fresh drop of iodine, rinsing the glass rod each time."],
    ["iodine stays orange-brown", "no starch left: record the time", "When a drop no longer turns the iodine blue-black, all the starch has been broken down: record the time."],
    ["next pH", "fresh solutions each time", "Repeat with a buffer of a different pH, using fresh solutions."]]),
  fair("amylase-variables", L5, "Variables in the amylase investigation", "The independent variable is the pH; the dependent variable is the time taken for the starch to be broken down, used to work out the rate. Temperature, the volumes and concentrations of starch and amylase, and the sampling interval are kept the same.", "Three boxes: independent variable (pH of the buffer); dependent variable (time until no starch is left, then rate); control variables (temperature, volumes and concentrations of starch and amylase, sampling interval).", "the pH of the buffer", "time until no starch is left, then the rate", "temperature, volume and concentration of starch and amylase, sampling interval"),
  steps("pondweed-method", L6, "Measuring photosynthesis in pondweed", "Put pondweed in water under an upturned funnel with a measuring cylinder over it. Place a lamp at a measured distance, let the pondweed adjust, then collect or count the oxygen bubbles for a fixed time. Repeat at other distances.", "Six boxes in order: pondweed under a funnel in water; measuring cylinder full of water over the funnel; lamp at a measured distance; leave the pondweed to adjust; collect or count bubbles for a fixed time; move the lamp and repeat.", [
    ["pondweed in water", "freshly cut, under an upturned funnel", "Put a freshly cut piece of pondweed in a beaker of water, under an upturned funnel."],
    ["collect the gas", "a cylinder full of water over the funnel", "Fill a measuring cylinder with water and turn it upside down over the funnel to collect the gas."],
    ["set the distance", "lamp a measured distance away", "Use a metre rule to put the lamp a measured distance from the pondweed."],
    ["let it adjust", "a few minutes at each distance", "Leave the pondweed for a few minutes at the new light intensity before measuring."],
    ["measure for a fixed time", "volume of gas, or count bubbles", "Measure the volume of gas collected, or count the bubbles, in a fixed time."],
    ["move the lamp", "repeat at other distances", "Move the lamp to a new distance and repeat."]]),
  fair("photo-variables", L6, "Variables in the photosynthesis investigation", "The independent variable is light intensity, changed by moving the lamp; the dependent variable is the rate of oxygen production. Temperature, carbon dioxide, the pondweed and the time for each reading are kept the same.", "Three boxes: independent variable (light intensity, set by lamp distance); dependent variable (volume of oxygen or number of bubbles in a fixed time); control variables (temperature, carbon dioxide, same pondweed, same time).", "light intensity, set by the lamp's distance", "volume of oxygen, or bubbles, in a fixed time", "temperature, carbon dioxide, the same pondweed, the same time"),
  line("ruler-drop-method", L7, "The ruler drop test", "One person holds a ruler with its zero mark between the other's thumb and finger. They drop it without warning; the catcher grabs it as fast as possible, and the distance it fell is converted to a reaction time.", "Five boxes in order: sit with arm on the table; ruler's zero mark between thumb and finger; partner drops it without warning; catch and read the distance; convert to a reaction time.", [
    ["sit, arm on table", "hand over the edge", "The catcher sits with the forearm of their dominant arm on the table and their hand over the edge."],
    ["ruler at zero", "zero mark between thumb and finger", "The partner holds the ruler upright with its zero mark level with the catcher's thumb and finger."],
    ["drop", "no warning of when", "The partner lets go without saying when."],
    ["catch and read", "distance at the top of the thumb", "The catcher grabs the ruler as fast as possible; read the distance level with the top of the thumb."],
    ["convert", "distance → time, from a table", "Use a conversion table to turn the distance into a reaction time."]]),
  line("reaction-pathway", L7, "From seeing the ruler fall to catching it", "Light from the falling ruler is detected by receptors in the eyes. Impulses travel along sensory neurones to the brain, which sends impulses along motor neurones to the muscles of the hand.", "Five boxes in a line: stimulus (ruler falls); receptors (in the eyes); coordinator (the brain); effectors (hand muscles); response (fingers close on the ruler).", [
    ["stimulus", "the ruler starts to fall", "Stimulus: the ruler starts to fall."],
    ["receptors", "light-sensitive cells in the eyes", "Receptors in the eyes detect it, and impulses travel along sensory neurones."],
    ["coordinator", "the brain (CNS)", "The brain processes the information and sends impulses along motor neurones."],
    ["effectors", "muscles in the hand", "The muscles of the hand contract."],
    ["response", "fingers close on the ruler", "The fingers close and catch the ruler."]]),
  fair("reaction-variables", L7, "Variables in a reaction time investigation", "Choose one factor to change, such as practice, a distraction, or which hand is used. Measure reaction time with the ruler drop, and keep the ruler, the starting position, the person and the conditions the same.", "Three boxes: independent variable (the factor you choose, e.g. practice or distraction); dependent variable (reaction time from the ruler drop); control variables (same ruler and starting position, same person, same hand, rest between drops).", "the factor you choose, e.g. practice or a distraction", "reaction time, from the distance the ruler falls", "same ruler and start position, same person and hand, rest between drops"),
  steps("seedling-method", L8, "Growing seedlings in different light", "Germinate the same number of seeds on equally damp cotton wool in three dishes. Measure the seedlings, then put one dish in full light, one in light from one side, and one in the dark. Measure every day and draw them.", "Six boxes in order: damp cotton wool in three dishes; same number of seeds in each; let them germinate; measure each seedling; put dishes in different light; measure daily and draw.", [
    ["three dishes", "cotton wool, same amount of water", "Line three dishes with cotton wool soaked in the same amount of water."],
    ["same number of seeds", "e.g. ten in each dish", "Put the same number of seeds, for example ten, in each dish."],
    ["germinate", "warm place, watered daily", "Leave them in a warm place to germinate, adding the same amount of water to each dish every day."],
    ["measure", "height of each seedling, in mm", "Measure the height of each seedling in millimetres."],
    ["different light", "full light, one side, darkness", "Put one dish in full light, one where light comes from one side, and one in the dark."],
    ["measure daily, draw", "mean height; labelled drawings", "Measure every day for several days, work out the mean height, and make labelled drawings."]]),
  fair("seedling-variables", L8, "Variables in the seedling investigation", "The independent variable is the light the seedlings receive; the dependent variables are their height and direction of growth. The type of seed, the number in each dish, the water, the temperature and the time are kept the same.", "Three boxes: independent variable (light: full, one-sided or dark); dependent variable (height in mm and direction of growth); control variables (type and number of seeds, water, temperature, time).", "the light: full, from one side, or dark", "height in mm, and the direction of growth", "type and number of seeds, water, temperature, time"),
  line("phototropism", L8, "Why a shoot bends towards light", "When light comes from one side, auxin builds up on the shaded side of the shoot. Cells there grow longer than on the lit side, so the shoot bends towards the light.", "Four boxes in a line: light from one side; auxin collects on the shaded side; cells on the shaded side elongate more; the shoot bends towards the light.", [
    ["light from one side", "the shoot tip detects it", "Light shines on the shoot from one side."],
    ["auxin on the shaded side", "more auxin there", "Auxin builds up on the shaded side of the shoot."],
    ["cells elongate more", "on the shaded side", "In a shoot, auxin makes cells grow longer, so the shaded side grows faster."],
    ["shoot bends to the light", "positive phototropism", "The shoot bends towards the light."]]),
  line("gravitropism", L8, "Why a root grows downwards", "In a root lying on its side, auxin collects on the lower side. In roots, auxin slows cell elongation, so the upper side grows faster and the root bends downwards.", "Four boxes in a line: root lying on its side; auxin collects on the lower side; cells on the lower side elongate less; the root bends downwards.", [
    ["root on its side", "gravity acts downwards", "A root is lying on its side."],
    ["auxin on the lower side", "pulled down by gravity", "Auxin collects on the lower side of the root."],
    ["lower side grows less", "in roots auxin slows elongation", "In roots, auxin slows cell elongation, so the upper side grows faster."],
    ["root bends down", "positive gravitropism", "The root bends downwards."]]),
  steps("random-quadrats", L9, "Random sampling with quadrats", "Lay out two tape measures at right angles. Use random numbers as coordinates to place each quadrat, count the plants inside, and repeat for many quadrats. Scale the mean up to the whole area.", "Six boxes in order: two tapes at right angles; random numbers as coordinates; place the quadrat; count the plants; repeat for many quadrats; estimate the population.", [
    ["two tapes at right angles", "marking out the area", "Lay two tape measures at right angles along two sides of the area."],
    ["random coordinates", "e.g. numbers from a bag or calculator", "Pick two random numbers to use as coordinates along the tapes."],
    ["place the quadrat", "at the coordinates", "Put the quadrat down at those coordinates."],
    ["count", "plants of the species inside", "Count the plants of the chosen species inside the quadrat."],
    ["repeat", "many quadrats, e.g. 10 or more", "Repeat at many random positions."],
    ["estimate", "scale up to the whole area", "Use the results to estimate the population of the whole area."]]),
  line("transect-method", L9, "Sampling along a transect", "Run a tape from one habitat to another, such as from under a tree into open ground. Place a quadrat at regular intervals, counting the plants and measuring a factor such as light intensity at each one.", "Five boxes in a line: lay a tape across the habitat; quadrat at 0 m; count the plants and measure light; move along a fixed distance; repeat to the end.", [
    ["lay a tape", "e.g. from a tree into the open", "Lay a long tape measure in a straight line across the change in habitat."],
    ["quadrat at the start", "against the tape at 0 m", "Put a quadrat against the tape at the start."],
    ["count and measure", "plants; light with a light meter", "Count the plants in the quadrat and measure the factor, such as light intensity."],
    ["move along", "a regular interval, e.g. 2 m", "Move the quadrat along the tape by a regular interval."],
    ["repeat to the end", "then plot the results", "Repeat to the end of the tape, then plot the number of plants against the factor."]]),
  line("population-estimate", L9, "From quadrat counts to a population", "Find the mean number of plants per quadrat, divide by the area of one quadrat to get the number per square metre, then multiply by the total area.", "Four boxes in a line: count in each quadrat; mean per quadrat; divide by quadrat area for the number per square metre; multiply by the total area.", [
    ["count in each quadrat", "e.g. 10 random quadrats", "Count the plants in each random quadrat."],
    ["mean per quadrat", "total ÷ number of quadrats", "Find the mean number per quadrat."],
    ["per m²", "mean ÷ area of one quadrat", "Divide by the area of one quadrat to get the number per square metre."],
    ["× total area", "estimated population", "Multiply by the total area to estimate the population."]]),
  steps("milk-method", L10, "Timing the decay of milk", "Mix milk, sodium carbonate solution and cresol red indicator, which turns purple. Warm it and the lipase to the chosen temperature, add the lipase, and time how long the mixture takes to turn yellow. Repeat at other temperatures.", "Six boxes in order: milk with indicator and sodium carbonate, purple; lipase in another tube; both into a water bath; add lipase and start timing; time until yellow; repeat at other temperatures.", [
    ["milk + indicator", "cresol red and sodium carbonate: purple", "Put milk in a tube with cresol red indicator and sodium carbonate solution: it turns purple."],
    ["lipase", "in a separate tube", "Put lipase solution in a separate tube."],
    ["water bath", "both tubes to the chosen temperature", "Stand both tubes in a water bath until they reach the chosen temperature."],
    ["add lipase", "start the timer at once", "Add the lipase to the milk and start the timer straight away."],
    ["time to yellow", "stir until the colour changes", "Stir, and record the time taken for the mixture to turn yellow."],
    ["other temperatures", "at least five", "Repeat at other temperatures."]]),
  fair("milk-variables", L10, "Variables in the milk investigation", "The independent variable is temperature; the dependent variable is the time for the indicator to turn yellow, used to work out the rate. The volumes of milk, lipase, sodium carbonate and indicator are kept the same.", "Three boxes: independent variable (temperature); dependent variable (time to turn yellow, then rate); control variables (volumes of milk, lipase, sodium carbonate and indicator; type of milk).", "temperature of the water bath", "time to turn yellow, then the rate", "volumes of milk, lipase, sodium carbonate and indicator; type of milk"),
  line("milk-chemistry", L10, "Why the indicator changes colour", "Lipase breaks down the fat in milk into fatty acids and glycerol. The fatty acids lower the pH, and cresol red changes from purple to yellow when the pH falls far enough.", "Four boxes in a line: fat in milk; lipase breaks it into fatty acids and glycerol; the pH falls; cresol red turns from purple to yellow.", [
    ["fat in milk", "with alkaline sodium carbonate", "The milk contains fat, and the sodium carbonate makes the mixture alkaline."],
    ["lipase", "fat → fatty acids + glycerol", "Lipase breaks the fat down into fatty acids and glycerol."],
    ["pH falls", "the fatty acids are acidic", "The fatty acids make the pH fall."],
    ["purple → yellow", "cresol red changes colour", "When the pH falls far enough, cresol red changes from purple to yellow."]]),
];
// graphs
const G = (id, lesson, title, caption, alt, description, rest) => ({ id: `bio-gcse-${id}`, renderer: "graph", course: "biology", unit: "u15", lesson, title, caption, alt, description, ...rest });
const ampExpr = "36/(1+exp(2.2*(x-6.25)))";
out.push(G("amylase-ph-graph", L5, "Rate of amylase activity at different pH", "AQA's trial at 35 °C: the starch was broken down in 29 s at pH 5, 46 s at pH 6 and 160 s at pH 7, and not within 300 s at pH 8. As rates (1000 ÷ time) these are 34.5, 21.7 and 6.3, and under 3.3 at pH 8.", "A graph of rate, 1000 divided by time in seconds, against pH from 5 to 8. Points: 34.5 at pH 5, 21.7 at pH 6, 6.3 at pH 7, and below 3.3 at pH 8. A curve of best fit falls as the pH rises.", ["pH 5: 29 s, so the rate is 1000 ÷ 29 = 34.5.", "pH 6: 46 s, rate 21.7.", "pH 7: 160 s, rate 6.3.", "pH 8: not finished in 300 s, so the rate was below 3.3.", "Of the pH values tested, the amylase worked fastest at pH 5."], {
  range: { x: [4.6, 8.4], y: [0, 40] }, ticks: [[5, 6, 7, 8], [0, 10, 20, 30, 40]], height: [320, 300], xLabelBelow: true, axisLabels: ["pH", "rate (1000 ÷ time in s)"],
  curves: [{ expr: ampExpr, colour: "a1", domain: [5, 8] }],
  points: [{ x: 5, y: 34.5, label: "34.5", colour: "a2" }, { x: 6, y: 21.7, label: "21.7", colour: "a2" }, { x: 7, y: 6.3, label: "6.3", colour: "a2" }, { x: 8, y: 3.3, label: "under 3.3", colour: "a2", dx: -20, dy: -14 }],
  checks: [{ type: "value", expr: ampExpr, x: 5, between: [31, 37], name: "the fit is close to the measured rate at pH 5 (34.5)" }, { type: "value", expr: ampExpr, x: 6, between: [19, 25], name: "the fit is close to the measured rate at pH 6 (21.7)" }, { type: "value", expr: ampExpr, x: 8, between: [0, 3.3], name: "at pH 8 the fit is below 3.3, as the starch was not broken down in 300 s" }] }));
const lr = "20*(1-exp(-x/25))";
out.push(G("light-rate-graph", L6, "Light intensity and the rate of photosynthesis", "As light intensity increases, the rate of photosynthesis rises, so light is the limiting factor. At higher light intensities the curve levels off: another factor, such as carbon dioxide or temperature, is now limiting.", "A graph of rate of photosynthesis against light intensity. The curve rises steeply at first, then levels off. The rising part is labelled light limits the rate; the flat part is labelled another factor limits the rate.", ["At low light intensity, the rate rises steeply as light increases: light is the limiting factor.", "At high light intensity, the curve levels off: more light makes no difference, because another factor, such as carbon dioxide concentration or temperature, is limiting."], {
  range: { x: [0, 105], y: [0, 25] }, ticks: [[], []], height: [300, 280], xLabelBelow: true, axisLabels: ["light intensity", "rate of photosynthesis"],
  curves: [{ expr: lr, colour: "a1", domain: [0, 100] }],
  points: [{ x: 12, y: 7.7, label: "light limits", colour: "a2", dx: 12, dy: 4 }, { x: 70, y: 18.8, label: "another factor limits", colour: "a3", dx: -40, dy: -16 }],
  checks: [{ type: "slope", expr: lr, x: 5, value: 0.655, name: "at low light the rate rises steeply" }, { type: "slope", expr: lr, x: 95, value: 0.018, name: "at high light the curve has levelled off" }] }));
const isq = "10000/(x*x)";
out.push(G("inverse-square", L6, "Light intensity and distance from the lamp", "Light intensity is inversely proportional to the square of the distance from the lamp. Doubling the distance from 10 cm to 20 cm cuts the light intensity to a quarter; doubling it again to 40 cm cuts it to a sixteenth.", "A graph of relative light intensity against distance from the lamp, from 10 to 50 centimetres. The curve falls steeply: 100 at 10 cm, 25 at 20 cm and 6.25 at 40 cm.", ["At 10 cm the relative light intensity is 100.", "At 20 cm, twice as far, it is 100 ÷ 2² = 25, a quarter.", "At 40 cm, four times as far, it is 100 ÷ 4² = 6.25, a sixteenth.", "Light intensity ∝ 1 ÷ distance²."], {
  range: { x: [0, 52], y: [0, 110] }, ticks: [[10, 20, 30, 40, 50], [0, 25, 50, 75, 100]], height: [320, 300], xLabelBelow: true, axisLabels: ["distance from lamp / cm", "relative light intensity"],
  curves: [{ expr: isq, colour: "a1", domain: [10, 50] }],
  points: [{ x: 10, y: 100, label: "100", colour: "a2" }, { x: 20, y: 25, label: "25", colour: "a2" }, { x: 40, y: 6.25, label: "6.25", colour: "a2", dy: -14 }],
  checks: [{ type: "point", expr: isq, x: 10, y: 100, name: "100 at 10 cm" }, { type: "point", expr: isq, x: 20, y: 25, name: "a quarter at twice the distance" }, { type: "point", expr: isq, x: 40, y: 6.25, name: "a sixteenth at four times the distance" }] }));
const rt = [0.31, 0.30, 0.28, 0.24, 0.23, 0.26, 0.26, 0.21, 0.26, 0.20];
const n = rt.length, xs = rt.map((_, i) => i + 1), mx = xs.reduce((a, b) => a + b) / n, my = rt.reduce((a, b) => a + b) / n;
const b = xs.reduce((s, x, i) => s + (x - mx) * (rt[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0), a = my - b * mx;
const fit = `${a.toFixed(4)}+(${b.toFixed(4)})*x`;
out.push(G("reaction-practice-graph", L7, "Reaction times with practice", "One student's ten ruler drop tests in AQA's trial. The reaction times vary from drop to drop, but the line of best fit shows they tended to get shorter with practice.", "A graph of reaction time in seconds against attempt number from 1 to 10. Points: 0.31, 0.30, 0.28, 0.24, 0.23, 0.26, 0.26, 0.21, 0.26, 0.20. A straight line of best fit slopes downwards.", ["Attempts 1 to 5: 0.31, 0.30, 0.28, 0.24 and 0.23 seconds.", "Attempts 6 to 10: 0.26, 0.26, 0.21, 0.26 and 0.20 seconds.", "The times vary, but the line of best fit slopes down: with practice, the reaction time tended to fall."], {
  range: { x: [0, 10.8], y: [0.15, 0.35] }, ticks: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [0.15, 0.2, 0.25, 0.3, 0.35]], height: [320, 300], xLabelBelow: true, axisLabels: ["attempt", "reaction time / s"],
  curves: [{ expr: fit, colour: "a1", domain: [1, 10] }],
  points: rt.map((y, i) => ({ x: i + 1, y, colour: "a2" })),
  checks: [{ type: "slope", expr: fit, x: 5, value: +b.toFixed(4), name: "the line of best fit slopes downwards: times fell with practice" }, { type: "value", expr: fit, x: 1, between: [0.27, 0.31], name: "the fit starts near the first attempts (0.31, 0.30)" }] }));
const dk = "53/(1+exp(-0.33*(x-29)))";
out.push(G("decay-graph", L10, "Temperature and the rate of milk decay", "AQA's trial, using lipase: mean times to turn yellow were 357 s at 20 °C, 23 s at 35 °C and 19 s at 45 °C. As rates (1000 ÷ time) that is 2.8, 43.5 and 52.6: the reaction was far faster at the warmer temperatures.", "A graph of rate, 1000 divided by time in seconds, against temperature from 15 to 50 degrees Celsius. Points: 2.8 at 20, 43.5 at 35 and 52.6 at 45. A curve of best fit rises steeply between 20 and 35, then more slowly.", ["20 °C: mean time 357 s, rate 1000 ÷ 357 = 2.8.", "35 °C: mean time 23 s, rate 43.5.", "45 °C: mean time 19 s, rate 52.6.", "The rate rose with temperature over this range."], {
  range: { x: [15, 50], y: [0, 60] }, ticks: [[20, 25, 30, 35, 40, 45], [0, 10, 20, 30, 40, 50, 60]], height: [320, 300], xLabelBelow: true, axisLabels: ["temperature / °C", "rate (1000 ÷ time in s)"],
  curves: [{ expr: dk, colour: "a1", domain: [18, 47] }],
  points: [{ x: 20, y: 2.8, label: "2.8", colour: "a2" }, { x: 35, y: 43.5, label: "43.5", colour: "a2", dx: 8, dy: 18 }, { x: 45, y: 52.6, label: "52.6", colour: "a2", dy: -14 }],
  checks: [{ type: "value", expr: dk, x: 20, between: [1, 5], name: "the fit is close to the measured rate at 20 °C (2.8)" }, { type: "value", expr: dk, x: 35, between: [40, 49], name: "the fit is close to the measured rate at 35 °C (43.5)" }, { type: "value", expr: dk, x: 45, between: [50, 55], name: "the fit is close to the measured rate at 45 °C (52.6)" }] }));
for (const s of out) fs.writeFileSync(DIR + s.id + ".json", JSON.stringify(s, null, 1) + "\n");
console.log(out.length, "specs; reaction fit", fit);
