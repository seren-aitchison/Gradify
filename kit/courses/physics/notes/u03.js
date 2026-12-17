// Unit 3: Measurement, Experimental Physics and Uncertainty. Format: kit/course/notes.js
export default `
## Measurement instruments and calibration
S: An instrument converts a physical quantity into a reading. Calibration compares its readings with a trusted standard so that the readings mean what they claim, and it links every measurement back to the SI through an unbroken chain (traceability).
LV: Year 1 · Foundation
O: Describe the range, resolution, sensitivity, linearity and drift of an instrument
O: Apply a two-point calibration to correct for zero error and gain error
O: Explain how traceability links a measurement back to the SI
PRE: Uncertainty and measurement limitations
H: Choosing an instrument
- **Range**: the span it can measure. **Resolution**: the smallest change it can show.
- **Sensitivity**: output change per input change. **Linearity**: whether output ∝ input across the range.
- **Response time**, **loading** (does it disturb what it measures?) and **drift** (slow change over time).
- Typical resolutions: metre rule 1 mm; vernier caliper 0.02 mm; micrometer 0.01 mm; stopwatch 0.01 s (but human reaction ~0.2 s).
H: Calibration
- Measure known standards across the range; record readings against true values.
- Correct for **zero error** (offset) and **gain error** (wrong slope).
- Recalibrate at intervals and after damage; record the date and standard used.
- Traceability: your thermometer → lab reference → national lab (NPL, NIST) → SI definition.
X: A thermometer reads 1.5 °C in melting ice and 98.0 °C in boiling water at 1 atm. What is the true temperature when it reads 50.0 °C?
> Scale factor = 100/(98.0 − 1.5) = 1.0363
> T = (50.0 − 1.5) × 1.0363 = 50.26 ≈ 50.3 °C
D: phys-u03-two-point-calibration
!: A high-resolution digital display doesn't make an instrument accurate; an uncalibrated 6-digit meter can be wrong in the second digit.
T: Calibration | Comparing an instrument's readings with a trusted standard so that the readings mean what they claim.
T: Traceability | An unbroken chain linking a measurement to the SI, via lab references and national labs.
T: Zero error | An offset in an instrument's readings, corrected by calibration.
SUM: An instrument converts a physical quantity into a reading.
SUM: Calibration corrects zero error and gain error using known standards across the range.
SUM: A high-resolution digital display doesn't make an instrument accurate.
EV: established | An instrument converts a physical quantity into a reading.
SRC: JCGM 100:2008, Evaluation of measurement data: Guide to the expression of uncertainty in measurement (GUM) | standard | 2008 | https://www.bipm.org/en/committees/jc/jcgm/publications
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
Q: What is traceability? | An unbroken chain of calibrations linking a measurement back to national standards and the SI.
Q: What is a zero error? | A non-zero reading when the true value is zero; it offsets every reading.
M1#physics-u03-01-q1: Which instrument has the best resolution for a 5 mm wire diameter? | Micrometer screw gauge | Metre rule with mm scale | Vernier caliper (0.1 mm) | Steel tape measure | A micrometer resolves 0.01 mm.
M2#physics-u03-01-q2: A voltmeter with low internal resistance connected across a high-resistance component will: | Read low, because it draws current and changes the circuit | Read high, because it adds its own resistance in series | Read correctly, because voltmeters never affect circuits | Be damaged, because too much current flows through the meter | Loading: the meter in parallel lowers the effective resistance.
Q: What is the range of an instrument? | The span of values it can measure.
Q: What is the resolution of an instrument? | The smallest change in the quantity it can show.
Q: What is the sensitivity of an instrument? | The change in output per unit change in input.
Q: What does linearity mean for an instrument? | Whether its output is proportional to its input across the whole range.
Q: What is loading in measurement? | When the instrument disturbs the quantity it is measuring, such as a voltmeter drawing current.
Q: What is drift in an instrument? | A slow change in its readings over time.
Q: What is a gain error? | A calibration error where the instrument's readings have the wrong slope compared with true values.
Q: What is the typical resolution of a vernier caliper and of a micrometer? | Vernier caliper 0.02 mm; micrometer 0.01 mm.
Q: Why is a stopwatch's 0.01 s resolution misleading for hand timing? | Human reaction time is about 0.2 s, far larger than the display's resolution.
Q: Does a high-resolution digital display guarantee an accurate instrument? | No. An uncalibrated many-digit meter can still be wrong in its second digit.

## Accuracy, precision and resolution
S: Accuracy is how close a result is to the true value; precision is how closely repeated results agree; resolution is the smallest change an instrument can register. They are different things, and a good experiment needs all three.
LV: Year 1 · Foundation
O: Distinguish accuracy, precision and resolution using the dartboard picture
O: Describe how to improve precision, accuracy and resolution
O: Estimate resolution uncertainty for analogue and digital instruments
PRE: Measurement instruments and calibration
H: The dartboard picture
- Precise and accurate: tight cluster on the bullseye.
- Precise but inaccurate: tight cluster off-centre (a systematic error).
- Accurate but imprecise: wide scatter centred on the bullseye (random error).
- Neither: wide scatter off-centre.
H: How they're improved
- **Precision**: repeat and average; reduce noise; use better instruments.
- **Accuracy**: calibrate; remove systematic errors; compare methods.
- **Resolution**: better instrument, or measure a larger quantity (time 20 swings, measure the thickness of 100 sheets).
E: resolution uncertainty ≈ ± half the smallest division (analogue) or ± 1 in the last digit (digital)
X: How can you find the thickness of one sheet of paper with a ruler?
> Measure a stack of 500 sheets: 50 ± 1 mm
> One sheet: 0.100 ± 0.002 mm, much better than the ruler's 1 mm resolution
D: phys-u03-accuracy-precision
!: Precision isn't accuracy. Averaging a thousand readings from a miscalibrated instrument gives a very precise wrong answer.
T: Accuracy | How close a result is to the true value.
T: Precision | How closely repeated results agree.
T: Resolution | The smallest change an instrument can register.
SUM: Accuracy, precision and resolution are different things, and a good experiment needs all three.
SUM: Measuring a larger quantity, such as a stack of sheets, beats an instrument's resolution.
SUM: Averaging readings from a miscalibrated instrument gives a very precise wrong answer.
EV: established | Accuracy, precision and resolution are different things, and a good experiment needs all three.
SRC: OpenStax, College Physics 2e, section 1.3 "Accuracy, Precision, and Significant Figures" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/1-3-accuracy-precision-and-significant-figures
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
Q: Define accuracy and precision. | Accuracy: closeness to the true value. Precision: closeness of repeated measurements to each other.
Q: How can you beat an instrument's resolution? | Measure many identical units together (e.g. 20 oscillations, 100 sheets) and divide.
M1#physics-u03-02-q1: Readings 4.31, 4.32, 4.31, 4.30 V when the true value is 5.00 V are: | Precise but inaccurate | Accurate but imprecise | Accurate and precise | Neither | Small spread, wrong centre.
M2#physics-u03-02-q2: Which improves accuracy but not precision? | Correcting a calibration error | Taking more readings | Using a finer scale | Reducing electrical noise | Calibration removes systematic offset; it doesn't reduce scatter.
Q: In the dartboard picture, what does a tight cluster off-centre represent? | Precise but inaccurate results, caused by a systematic error.
Q: In the dartboard picture, what does a wide scatter centred on the bullseye represent? | Accurate but imprecise results, caused by random error.
Q: How is precision improved? | Repeat and average, reduce noise, and use better instruments.
Q: How is accuracy improved? | Calibrate, remove systematic errors and compare different methods.
Q: What is the resolution uncertainty of an analogue scale? | About plus or minus half the smallest division.
Q: What is the resolution uncertainty of a digital display? | About plus or minus 1 in the last digit.
Q: What is resolution? | The smallest change an instrument can register.
Q: A stack of 500 sheets measures 50 ± 1 mm. What is the thickness of one sheet? | 0.100 ± 0.002 mm.
Q: What do you get if you average a thousand readings from a miscalibrated instrument? | A very precise but wrong answer: averaging doesn't fix inaccuracy.
Q: Does a good experiment need accuracy, precision or resolution? | All three: they are different things and each matters.

## Random and systematic errors
S: Random errors scatter readings unpredictably either side of the true value; systematic errors shift all readings the same way. They need different remedies, and identifying which you have is half of good experimental practice.
LV: Year 1 · Foundation
O: Distinguish random errors from systematic errors and give causes of each
O: Explain why averaging reduces random error but not systematic error
O: Identify a zero error from a graph that misses the origin
PRE: Accuracy, precision and resolution
H: Random errors
- Causes: reading judgement, reaction time, electrical noise, fluctuating conditions.
- Show up as scatter; reduced by repeating and averaging (∝ 1/√n).
- Estimated statistically from the spread of repeats.
H: Systematic errors
- Causes: zero error, calibration error, parallax at a fixed angle, heat loss in calorimetry, a meter loading the circuit, a wrong assumption in the method.
- Don't show up as scatter; averaging doesn't help.
- Found by calibration, changing the method or apparatus, or by a graph that misses the origin when theory says it shouldn't.
X: A plot of extension against load for a spring gives a straight line that crosses the extension axis at 3 mm. What does this suggest?
> Hooke's law predicts a line through the origin
> A constant 3 mm offset is a systematic (zero) error, perhaps from measuring length from the wrong point
> The gradient (stiffness) is unaffected
D: phys-u03-zero-error
!: Taking more repeats only reduces random error. If your result disagrees with an accepted value by many standard errors, look for a systematic error.
T: Random errors | Errors that scatter readings unpredictably either side of the true value.
T: Systematic errors | Errors that shift all readings the same way, such as zero error or parallax.
SUM: Random errors scatter readings; systematic errors shift all readings the same way.
SUM: Repeating and averaging reduces random error, roughly as 1/√n.
SUM: If a result disagrees with an accepted value by many standard errors, look for a systematic error.
EV: established | Random errors scatter readings; systematic errors shift all readings the same way.
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
SRC: JCGM 100:2008, Evaluation of measurement data: Guide to the expression of uncertainty in measurement (GUM) | standard | 2008 | https://www.bipm.org/en/committees/jc/jcgm/publications
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: How can a graph reveal a systematic error? | A straight line that should pass through the origin has a non-zero intercept.
Q: Why doesn't averaging remove systematic error? | Every reading is shifted the same way, so the mean is shifted too.
M1#physics-u03-03-q1: Parallax from always reading a scale from above is: | Systematic | Random | A resolution limit | Not an error | A consistent viewing angle shifts all readings the same way.
M2#physics-u03-03-q2: Reaction time when hand-timing a pendulum causes mostly: | Random error (plus some systematic delay) | Only systematic error, of fixed size each time | No error at all, if timed over many swings | A zero error that shifts every reading equally | Reaction times vary, scattering readings; timing many swings reduces their effect.
Q: What is a random error? | An error that scatters readings unpredictably either side of the true value.
Q: What is a systematic error? | An error that shifts all readings the same way.
Q: Give three causes of random error. | Reading judgement, reaction time, electrical noise or fluctuating conditions.
Q: Give three causes of systematic error. | Zero error, calibration error, parallax at a fixed angle, heat loss in calorimetry or meter loading.
Q: How does random error in the mean depend on the number of repeats n? | It falls in proportion to 1/√n.
Q: How is random error estimated? | Statistically, from the spread of repeated readings.
Q: How can systematic errors be found? | By calibration, changing the method or apparatus, or a graph missing the origin when theory says it shouldn't.
Q: A spring's extension-load line crosses the extension axis at 3 mm. Is the stiffness affected? | No. The constant offset is a zero error; the gradient is unaffected.
Q: Your result disagrees with an accepted value by many standard errors. What should you look for? | A systematic error, since more repeats only reduce random error.
Q: Do systematic errors show up as scatter in repeated readings? | No. They shift every reading equally, so they don't appear as scatter.

## Measurement uncertainty
S: Uncertainty is the range within which the true value is expected to lie, at a stated confidence. The international Guide to the Expression of Uncertainty in Measurement (GUM) gives a standard way to estimate and combine it.
LV: Year 1 · Application
O: Distinguish Type A and Type B evaluations of uncertainty
O: Calculate a combined standard uncertainty and an expanded uncertainty
O: Distinguish error from uncertainty
PRE: Random and systematic errors
H: Type A and Type B
- **Type A**: evaluated statistically from repeated readings (standard error of the mean).
- **Type B**: evaluated by other means: resolution, calibration certificates, manufacturer specs, judgement.
- Both are expressed as standard uncertainties u and combined in quadrature.
E: u_{c} = √(u_{A}^{2} + u_{B1}^{2} + u_{B2}^{2} + …) :: combined standard uncertainty
E: U = k u_{c}, k = 2 for ~95% confidence :: expanded uncertainty
E: u = a/√3 :: rectangular distribution of half-width a (e.g. a digital display's ±a)
H: Reporting
P: Give the value, its uncertainty, the unit and the coverage: "L = 25.43 ± 0.06 mm (k = 2)". Uncertainty to 1 or 2 significant figures; the value to the same decimal place.
X: A digital caliper reads 25.43 mm (resolution 0.01 mm). Five repeats have standard error 0.02 mm. Find u_{c}.
> Resolution: a = 0.005 mm, u_{B} = 0.005/√3 = 0.003 mm
> u_{c} = √(0.02^{2} + 0.003^{2}) ≈ 0.020 mm; U (k = 2) = 0.04 mm
!: "Error" is the (unknown) difference from the true value; "uncertainty" is your estimate of how big it could be. They aren't the same thing.
T: Type A | Uncertainty evaluated statistically from repeated readings.
T: Type B | Uncertainty evaluated by other means: resolution, calibration certificates, specs or judgement.
T: Expanded uncertainty | U = k u_{c}, with k = 2 for about 95% confidence.
SUM: Uncertainty is the range within which the true value is expected to lie, at a stated confidence.
SUM: Standard uncertainties of Type A and Type B are combined in quadrature.
SUM: Report the value, its uncertainty, the unit and the coverage.
EV: established | Uncertainty is the range within which the true value is expected to lie, at a stated confidence.
SRC: OpenStax, College Physics 2e, section 1.3 "Accuracy, Precision, and Significant Figures" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/1-3-accuracy-precision-and-significant-figures
SRC: JCGM 100:2008, Evaluation of measurement data: Guide to the expression of uncertainty in measurement (GUM) | standard | 2008 | https://www.bipm.org/en/committees/jc/jcgm/publications
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
Q: What is the difference between Type A and Type B uncertainty? | Type A comes from statistics of repeated readings; Type B from other information like resolution or calibration certificates.
Q: What does k = 2 mean in an expanded uncertainty? | About 95% coverage for a normal distribution.
M1#physics-u03-04-q1: How should a result be reported? | Value ± uncertainty with units | Value only | Uncertainty only | Value to as many digits as the calculator gives | Both value and uncertainty are needed.
M2#physics-u03-04-q2: A scale has ±0.5 mm reading limits treated as rectangular. What is the standard uncertainty? | 0.29 mm | 0.5 mm | 0.25 mm | 1.0 mm | 0.5/√3 ≈ 0.29 mm.
Q: What is measurement uncertainty? | The range within which the true value is expected to lie, at a stated confidence.
Q: What does GUM stand for? | The Guide to the Expression of Uncertainty in Measurement.
Q: Give two sources of Type B uncertainty. | Instrument resolution, calibration certificates, manufacturer specifications or judgement.
Q: How are standard uncertainties of different sources combined? | In quadrature: u_{c} = √(u_{A}^{2} + u_{B1}^{2} + ...).
Q: What is the expanded uncertainty U? | The combined standard uncertainty multiplied by a coverage factor: U = k u_{c}.
Q: What standard uncertainty does a rectangular distribution of half-width a give? | u = a/√3.
Q: How is a Type A uncertainty usually calculated? | As the standard error of the mean of repeated readings.
Q: A caliper with 0.01 mm resolution has what Type B standard uncertainty? | Half-width 0.005 mm, so u = 0.005/√3 ≈ 0.003 mm.
Q: What is the difference between error and uncertainty? | Error is the unknown difference from the true value; uncertainty is your estimate of how big it could be.
Q: What four things should a reported result include? | The value, its uncertainty, the unit and the coverage (such as k = 2).

## Absolute and relative uncertainty
S: Absolute uncertainty has the units of the quantity (± 0.2 cm); relative (fractional or percentage) uncertainty is the absolute uncertainty divided by the value. Absolute uncertainties add for sums; relative ones for products.
LV: Year 1 · Application
O: Calculate relative and percentage uncertainty from an absolute uncertainty
O: Choose absolute uncertainties for sums and relative uncertainties for products
O: Explain why subtracting nearly equal numbers inflates the relative uncertainty
PRE: Measurement uncertainty
H: Definitions
E: relative uncertainty = Δx/x; percentage = 100 Δx/x
- 5.0 ± 0.1 cm: absolute 0.1 cm, relative 0.02, percentage 2%.
- Relative uncertainty is dimensionless, so it compares precision across different quantities.
H: Which to use
- Adding or subtracting: combine absolute uncertainties.
- Multiplying, dividing or powers: combine relative uncertainties.
- Subtracting nearly equal numbers inflates the relative uncertainty enormously.
X: Two lengths, 50.0 ± 0.2 cm and 48.0 ± 0.2 cm, are subtracted.
> Difference = 2.0 cm; absolute uncertainty √(0.2^{2} + 0.2^{2}) = 0.3 cm
> Relative uncertainty jumps from 0.4% to 14%
!: Never quote a percentage uncertainty on a quantity that can be near zero (like a temperature in °C): the percentage is meaningless.
T: Absolute uncertainty | Uncertainty with the units of the quantity, such as ± 0.2 cm.
T: Relative uncertainty | The absolute uncertainty divided by the value; dimensionless.
SUM: Absolute uncertainties combine for sums and differences; relative ones for products and quotients.
SUM: Relative uncertainty compares precision across different quantities.
SUM: Never quote a percentage uncertainty on a quantity that can be near zero.
EV: established | Absolute uncertainties combine for sums and differences; relative ones for products and quotients.
SRC: OpenStax, College Physics 2e, section 1.3 "Accuracy, Precision, and Significant Figures" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/1-3-accuracy-precision-and-significant-figures
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
Q: Which uncertainties combine for a quotient? | Relative (fractional) uncertainties.
Q: Why is subtracting nearly equal quantities risky? | The absolute uncertainty stays similar while the result becomes small, so the relative uncertainty becomes large.
M1#physics-u03-05-q1: What is the percentage uncertainty of 8.0 ± 0.4 s? | 5% | 0.4% | 2% | 50% | 0.4/8.0 = 0.05.
M2#physics-u03-05-q2: A cube's side is 2.00 ± 0.02 cm. What is the percentage uncertainty in its volume? | 3% | 1% | 6% | 0.3% | Power 3 multiplies the 1% relative uncertainty by 3.
Q: What is absolute uncertainty? | The uncertainty in the same units as the quantity, such as ± 0.2 cm.
Q: How is relative uncertainty calculated? | Absolute uncertainty divided by the value: Δx/x.
Q: How is percentage uncertainty calculated? | 100 × Δx/x.
Q: What are the absolute, relative and percentage uncertainties of 5.0 ± 0.1 cm? | 0.1 cm, 0.02 and 2%.
Q: Why is relative uncertainty useful for comparing quantities? | It is dimensionless, so it compares precision across quantities with different units.
Q: Which uncertainties combine when adding or subtracting? | Absolute uncertainties.
Q: Which uncertainties combine for products, quotients and powers? | Relative uncertainties.
Q: Subtracting 48.0 ± 0.2 cm from 50.0 ± 0.2 cm gives what uncertainty? | 2.0 ± 0.3 cm, a relative uncertainty of about 14%.
Q: Why is a percentage uncertainty on a temperature in °C meaningless? | The value can be near zero, so the percentage becomes huge or undefined.
Q: Does a relative uncertainty have units? | No, it is dimensionless.

## Significant figures in experimental results
S: In experimental work significant figures follow the uncertainty, not the calculator. The uncertainty is quoted to one or two significant figures, and the result is rounded to the same decimal place.
LV: Year 1 · Foundation
O: Apply the rules for rounding the uncertainty and the value to match
O: Use scientific notation with the same power for value and uncertainty
O: Explain why guard digits are kept until the end
PRE: Absolute and relative uncertainty
H: The rules
- Round the uncertainty to 1 s.f. (or 2 if its first digit is 1 or 2).
- Round the value to match: 9.8165 ± 0.0234 → 9.82 ± 0.02.
- Use scientific notation with the same power for both: (6.67 ± 0.05) × 10^{-11}.
- In tables, record raw data to the instrument's resolution and keep it consistent down a column.
H: When there's no stated uncertainty
- Treat the last quoted digit as uncertain.
- In multi-step calculations keep at least one or two extra digits (guard digits) until the end.
X: A calculation gives a = 2.34567 m s^{-2} with uncertainty 0.1543 m s^{-2}.
> Uncertainty starts with 1, so keep two figures: 0.15
> a = 2.35 ± 0.15 m s^{-2}
!: Writing 2.34567 ± 0.2 claims precision you don't have: the trailing digits are noise.
T: Guard digits | One or two extra digits kept in multi-step calculations until the end.
T: Significant figures | The digits quoted in a result, which follow the uncertainty rather than the calculator.
SUM: In experimental work significant figures follow the uncertainty, not the calculator.
SUM: Round the uncertainty to 1 s.f., or 2 if its first digit is 1 or 2, and the value to the same decimal place.
SUM: Writing extra digits beyond the uncertainty claims precision you don't have.
EV: established | In experimental work significant figures follow the uncertainty, not the calculator.
SRC: OpenStax, University Physics Volume 1, section 1.6 "Significant Figures" | secondary | 2016 | https://openstax.org/books/university-physics-volume-1/pages/1-6-significant-figures
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
Q: How many significant figures should an uncertainty usually have? | One (or two if its first digit is 1 or 2).
Q: How do you choose the decimal places of the value? | Match the last decimal place of the rounded uncertainty.
M1#physics-u03-06-q1: A result is 127.452 ± 3.8. How should it be written? | 127 ± 4 | 127.45 ± 3.8 | 130 ± 3.8 | 127.452 ± 4 | Round uncertainty to 4 and value to the units digit.
M2#physics-u03-06-q2: In a results table, length readings should be recorded: | To the instrument's resolution, consistently | To 2 decimal places, whatever the instrument | To as many digits as the calculator shows | Rounded to whole numbers for clarity | Consistency and honesty about resolution matter.
Q: In experimental work, what sets the number of significant figures in a result? | The uncertainty, not the calculator.
Q: How should 9.8165 ± 0.0234 be rounded? | 9.82 ± 0.02.
Q: How should a value and its uncertainty be written in scientific notation? | With the same power of ten for both, such as (6.67 ± 0.05) × 10^{-11}.
Q: If no uncertainty is stated, which digit is treated as uncertain? | The last quoted digit.
Q: What are guard digits? | One or two extra digits kept through a multi-step calculation until the end.
Q: Why keep guard digits in calculations? | To avoid rounding errors building up before the final answer.
Q: An acceleration of 2.34567 has uncertainty 0.1543. How is it written? | 2.35 ± 0.15, keeping two figures because the uncertainty starts with 1.
Q: What is wrong with writing 2.34567 ± 0.2? | It claims precision you don't have: the trailing digits are noise.
Q: How should raw data be recorded in a table column? | To the instrument's resolution, consistently down the column.
Q: When should an uncertainty be kept to two significant figures? | When its first digit is 1 or 2.

## Propagation of uncertainty
S: When a result is calculated from measured quantities, their uncertainties propagate into the result. For independent errors you add contributions in quadrature using partial derivatives; simpler worst-case rules give upper bounds.
LV: Year 1 · Application
O: Use the general rule with partial derivatives to propagate independent uncertainties
O: Apply the common cases f = a ± b, f = ab or a/b, f = a^{n}, f = ln a and f = e^{a}
O: Identify the dominant source of uncertainty in a result
PRE: Absolute and relative uncertainty
H: The general rule
E: σ_{f}^{2} = Σ (∂f/∂x_{i})^{2} σ_{i}^{2} :: independent variables
H: Common cases
E: f = a ± b: σ_{f} = √(σ_{a}^{2} + σ_{b}^{2})
E: f = ab or a/b: σ_{f}/f = √[(σ_{a}/a)^{2} + (σ_{b}/b)^{2}]
E: f = a^{n}: σ_{f}/f = |n|σ_{a}/a
E: f = ln a: σ_{f} = σ_{a}/a; f = e^{a}: σ_{f} = f σ_{a}
- At A level, the worst-case (linear) sum is often used: add absolute or percentage uncertainties directly.
- Find the dominant source: the largest term in the sum. Improving anything else is wasted effort.
X: Density from m = 125.0 ± 0.5 g and a sphere's diameter d = 3.10 ± 0.02 cm.
> ρ = m/(πd^{3}/6) = 8.01 g cm^{-3}
> Relative: m 0.4%, d^{3}: 3 × 0.65% = 1.9%
> σ_{ρ}/ρ = √(0.4^{2} + 1.9^{2}) = 2.0%: ρ = 8.0 ± 0.2 g cm^{-3}. The diameter dominates.
!: Quadrature addition assumes independent errors. If two inputs share a systematic error (same instrument), they're correlated and need a covariance term.
T: Quadrature | Adding independent contributions as the square root of the sum of squares.
T: Dominant source | The largest term in the uncertainty sum; improving anything else is wasted effort.
SUM: Uncertainties in measured quantities propagate into a calculated result.
SUM: For independent errors add contributions in quadrature; worst-case rules give upper bounds.
SUM: Correlated inputs that share a systematic error need a covariance term.
EV: established | Uncertainties in measured quantities propagate into a calculated result.
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What is the uncertainty rule for f = a^{n}? | The relative uncertainty is multiplied by |n|.
Q: Why identify the dominant uncertainty? | Improving the largest contribution is the only effective way to reduce the total.
M1#physics-u03-07-q1: Which variable dominates the uncertainty in g = 4π^{2}l/T^{2} if l has 0.2% and T has 0.5%? | T, contributing 1.0% | l, contributing 0.2% | Both equally, 0.5% each | T, contributing 0.25% | T is squared, so its 0.5% doubles.
M2#physics-u03-07-q2: What is the uncertainty in ln(x) for x = 20 ± 1? | 0.05 | 1.00 | 0.50 | 3.00 | σ = σ_{x}/x = 1/20.
Q: What is propagation of uncertainty? | How uncertainties in measured quantities carry through into a result calculated from them.
Q: What is the general rule for propagating independent uncertainties? | σ_{f}^{2} = Σ (∂f/∂x_{i})^{2} σ_{i}^{2}.
Q: What is the uncertainty in f = a + b for independent errors? | σ_{f} = √(σ_{a}^{2} + σ_{b}^{2}).
Q: How do relative uncertainties combine for f = ab? | In quadrature: σ_{f}/f = √[(σ_{a}/a)^{2} + (σ_{b}/b)^{2}].
Q: What is the uncertainty in f = e^{a}? | σ_{f} = f σ_{a}.
Q: What is the worst-case rule often used at A level? | Add absolute or percentage uncertainties directly instead of in quadrature.
Q: In the sphere density example, which measurement dominates the uncertainty? | The diameter, because it is cubed, giving about 1.9% against 0.4% for the mass.
Q: What does quadrature addition assume about errors? | That they are independent.
Q: When do inputs need a covariance term in propagation? | When they share a systematic error, such as using the same instrument, so they are correlated.
Q: Do worst-case rules give larger or smaller uncertainties than quadrature? | Larger: they give upper bounds.

## Error bars and confidence intervals
S: Error bars show the uncertainty of each data point on a graph; confidence intervals state the range within which a parameter lies with a given probability. Both let readers judge whether results agree.
LV: Year 1 · Application
O: Draw error bars and use lines of best and worst fit to find a gradient's uncertainty
O: Calculate a 95% confidence interval using Student's t
O: Interpret what a 95% confidence interval means
PRE: Propagation of uncertainty
H: Error bars
- Usually ±1 standard uncertainty (68%); say so in the caption, since some fields use 2σ or 95%.
- Draw them vertically (y) and horizontally (x) where significant.
- Use them to draw lines of best and worst fit: the steepest and shallowest lines through all bars give the gradient's uncertainty.
E: Δm ≈ (m_{max} − m_{min})/2 :: gradient uncertainty from worst lines
H: Confidence intervals
E: x̄ ± t σ_{x̄} :: t ≈ 1.96 for 95% with many readings; larger t for small samples (Student's t)
- A 95% confidence interval means: if the experiment were repeated many times, 95% of intervals would contain the true value.
- Two results agree if the difference is within about 2 combined σ; overlapping 1σ bars are a rough sign.
X: Five readings have mean 12.40 and standard error 0.05. Give a 95% CI.
> With n = 5, t (4 degrees of freedom) = 2.78
> 12.40 ± 0.14
!: A 95% CI does not mean a 95% probability that this particular interval contains the true value in the frequentist sense; it's a statement about the procedure.
T: Error bars | Bars on each data point showing its uncertainty, usually ±1 standard uncertainty.
T: Confidence interval | A range within which a parameter lies with a given probability, such as x̄ ± t σ.
SUM: Error bars show the uncertainty of each data point on a graph.
SUM: The steepest and shallowest lines through all bars give the gradient's uncertainty.
SUM: Two results agree if the difference is within about 2 combined σ.
EV: established | Error bars show the uncertainty of each data point on a graph.
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: How do worst-fit lines give a gradient uncertainty? | Draw the steepest and shallowest lines consistent with the error bars; half their difference estimates Δm.
Q: Why use Student's t for small samples? | The standard deviation is itself uncertain when n is small, widening the interval.
M1#physics-u03-08-q1: Error bars on a graph usually represent: | The uncertainty in each data point | The range of values on each axis | The spread of the best-fit lines | The number of repeat readings taken | They show each point's uncertainty (state the convention).
M2#physics-u03-08-q2: Two results are 9.78 ± 0.02 and 9.84 ± 0.02. Are they consistent? | Only marginally: they differ by about 2.1 combined standard uncertainties | Yes, comfortably: they agree within one combined standard uncertainty | Yes, exactly: once rounded to one decimal place they are identical | No: any difference larger than either uncertainty shows they disagree | The difference is 0.06 and the combined σ is √(0.02^{2} + 0.02^{2}) = 0.028, so 0.06/0.028 ≈ 2.1σ.
Q: What do error bars usually represent? | Plus or minus one standard uncertainty (about 68%), unless the caption says otherwise.
Q: Why should a graph caption state what the error bars mean? | Some fields use 2σ or 95% instead of 1σ.
Q: What is the formula for gradient uncertainty from worst-fit lines? | Δm ≈ (m_{max} − m_{min})/2.
Q: What is a confidence interval? | A range within which a parameter lies with a given probability.
Q: What value of t gives a 95% confidence interval with many readings? | About 1.96.
Q: What does a 95% confidence interval mean in the frequentist sense? | If the experiment were repeated many times, 95% of such intervals would contain the true value.
Q: When do two results agree? | When their difference is within about 2 combined standard uncertainties.
Q: Five readings have mean 12.40 and standard error 0.05. What is the 95% confidence interval? | 12.40 ± 0.14, using t = 2.78 for 4 degrees of freedom.
Q: When should horizontal error bars be drawn? | When the uncertainty in the x values is significant.
Q: What is a rough visual sign that two results agree? | Their 1σ error bars overlap.

## Repeatability and reproducibility
S: Repeatability is agreement between results under the same conditions (same person, apparatus, lab, short time); reproducibility is agreement under changed conditions (different people, methods, labs). Reproducibility is the stronger test of a result.
LV: Year 1 · Evaluation
O: Distinguish repeatability from reproducibility
O: Explain why inter-laboratory comparisons find hidden systematic errors
O: Evaluate why measurements of G disagree between labs
PRE: Random and systematic errors
H: Repeatability
- Measured by repeated trials in one session.
- Spread estimates random error.
- Good repeatability doesn't guarantee correctness: the same systematic error repeats.
H: Reproducibility
- Requires a full, clear method so others can repeat it.
- Inter-laboratory comparisons find hidden systematic errors.
- The "reproducibility crisis" in some sciences comes from small samples, flexible analysis and publication bias.
X: Measurements of G in different labs disagree by more than their stated uncertainties.
> Each lab is repeatable to ~10 ppm
> Labs disagree by ~500 ppm: unidentified systematic errors
> This is why G remains the least well-known constant
!: Don't report repeatability as if it were the total uncertainty of your result.
T: Repeatability | Agreement between results under the same conditions: same person, apparatus, lab and short time.
T: Reproducibility | Agreement under changed conditions: different people, methods or labs.
SUM: Reproducibility is the stronger test of a result.
SUM: Good repeatability doesn't guarantee correctness, because the same systematic error repeats.
SUM: Don't report repeatability as if it were the total uncertainty of your result.
EV: established | Reproducibility is the stronger test of a result.
SRC: JCGM 100:2008, Evaluation of measurement data: Guide to the expression of uncertainty in measurement (GUM) | standard | 2008 | https://www.bipm.org/en/committees/jc/jcgm/publications
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
Q: What is reproducibility? | Agreement of results obtained under changed conditions: different people, equipment, methods or labs.
Q: Why is reproducibility a stronger test than repeatability? | Changing conditions exposes systematic errors that repeat identically in one setup.
M1#physics-u03-09-q1: Repeating a measurement 10 times in one session tests: | Repeatability | Reproducibility | Accuracy | Calibration | Same conditions, same session.
M2#physics-u03-09-q2: Independent labs getting different G values beyond their errors indicates: | Unrecognised systematic errors | G varies with location on Earth | Random errors in the readings only | The SI units are inconsistent | Reproducibility failures point to systematics.
Q: What is repeatability? | Agreement between results under the same conditions: same person, apparatus, lab and short time.
Q: What does the spread of repeated trials in one session estimate? | The random error.
Q: Why doesn't good repeatability guarantee a correct result? | The same systematic error repeats every time.
Q: What does reproducibility require from the original experimenters? | A full, clear method so others can repeat it.
Q: What do inter-laboratory comparisons reveal? | Hidden systematic errors.
Q: What causes the reproducibility crisis in some sciences? | Small samples, flexible analysis and publication bias.
Q: Why is G the least well-known fundamental constant? | Labs disagree by about 500 ppm, far beyond their 10 ppm repeatability, due to unidentified systematic errors.
Q: What mistake involves repeatability and total uncertainty? | Reporting repeatability as if it were the total uncertainty of the result.
Q: How well does each lab repeat its own G measurement? | To about 10 ppm.
Q: Which is the stronger test of a result, repeatability or reproducibility? | Reproducibility.

## Experimental controls
S: A control removes alternative explanations for a result. Controlled variables are held fixed, control experiments run without the factor being tested, and blank measurements remove backgrounds.
LV: Year 1 · Foundation
O: Describe controlled variables, control runs, blind analysis and randomisation
O: Calculate a corrected count rate by subtracting background
O: Explain how blind analysis stops analysts tuning towards an expected answer
PRE: Random and systematic errors
H: Kinds of control
- **Controlled variables**: everything except the independent variable kept constant (temperature, wire length).
- **Control run / null measurement**: same setup without the cause (no sample, source removed) to measure background.
- **Blind and double-blind**: analysts don't know which data are which, to stop bias (used in particle physics: "blind analysis").
- **Randomisation**: vary order of measurements so slow drifts don't line up with the variable.
X: Measuring the count rate from a radioactive source.
> Measure background with the source removed: 24 counts per minute
> With source: 350 counts per minute
> Corrected rate = 326 counts per minute
H: Blind analysis
P: Many large experiments hide the final result (add a secret offset, or mask the signal region) until all cuts and corrections are fixed. This stops analysts unconsciously tuning the analysis towards an expected answer.
!: Measuring in increasing order of the variable can confound it with drift (warming up, battery running down); randomise or go up and back down.
T: Control run | The same setup without the cause, such as the source removed, to measure background.
T: Blind analysis | Hiding the final result until all cuts and corrections are fixed.
T: Randomisation | Varying the order of measurements so slow drifts don't line up with the variable.
SUM: A control removes alternative explanations for a result.
SUM: Blank or background measurements are subtracted from the signal.
SUM: Measuring in increasing order of the variable can confound it with drift.
EV: established | A control removes alternative explanations for a result.
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What is a blind analysis? | An analysis where the result is hidden until the method is fixed, so expectations can't bias it.
Q: Why measure background count before using a radioactive source? | To subtract it from the source count rate.
M1#physics-u03-10-q1: In measuring how wire resistance varies with length, a controlled variable is: | Temperature of the wire | Length | Resistance | The current reading | Temperature affects resistance, so it must be fixed.
M2#physics-u03-10-q2: Why randomise the order of measurements? | So slow drifts don't correlate with the independent variable | To make the data look more random and less systematic | To reduce the resolution error of each instrument used | Because it is required by the SI for valid measurements | Randomising breaks the link between drift and the variable.
Q: What is the purpose of an experimental control? | To remove alternative explanations for a result.
Q: What is a controlled variable? | A variable kept constant so that only the independent variable changes.
Q: What is a control run or null measurement? | The same setup run without the cause being tested, to measure the background.
Q: What is a double-blind procedure? | One where analysts don't know which data are which, to stop bias.
Q: What is randomisation in an experiment? | Varying the order of measurements so slow drifts don't line up with the variable.
Q: Background is 24 counts per minute and the source gives 350. What is the corrected rate? | 326 counts per minute.
Q: How do large experiments carry out a blind analysis? | They add a secret offset or mask the signal region until all cuts and corrections are fixed.
Q: Why is a blind analysis used? | To stop analysts unconsciously tuning the analysis towards an expected answer.
Q: Why is measuring in increasing order of the variable risky? | Drift, such as warming up or a battery running down, can be confounded with the variable.
Q: Besides randomising, how can you stop drift lining up with the variable? | Take readings going up through the values and then back down.

## Independent, dependent and controlled variables
S: In an experiment you change the independent variable, measure the dependent variable, and keep the controlled variables constant. Clear variables make a fair test whose result can be attributed to one cause.
LV: Year 1 · Foundation
O: Identify the independent, dependent and controlled variables in an experiment
O: Describe how to choose ranges and repeats for the independent variable
O: Explain why correlation isn't causation without controlling confounders
PRE: Experimental controls
H: Definitions
- **Independent**: chosen and changed by the experimenter (plotted on the x-axis).
- **Dependent**: measured as a response (y-axis).
- **Controlled**: held constant because they could affect the dependent variable.
- **Confounding variable**: an uncontrolled factor that varies with the independent variable and could explain the result.
H: Choosing ranges
- At least 5–6 values across as wide a range as practical; more points where the graph curves.
- Repeat each value to estimate scatter.
- Include values close to zero if theory predicts the origin.
X: Investigating how the period of a mass–spring system depends on mass.
> Independent: mass (100–600 g in 100 g steps)
> Dependent: period (time 10 oscillations, three repeats)
> Controlled: the same spring, amplitude, and vertical alignment
!: Correlation isn't causation. Without controlling confounders, a link between two variables doesn't show one causes the other.
T: Independent | The variable chosen and changed by the experimenter, plotted on the x-axis.
T: Dependent | The variable measured as a response, plotted on the y-axis.
T: Confounding variable | An uncontrolled factor that varies with the independent variable and could explain the result.
SUM: Change the independent variable, measure the dependent variable and keep controlled variables constant.
SUM: Use at least 5–6 values across as wide a range as practical, with repeats.
SUM: Correlation isn't causation.
EV: established | Change the independent variable, measure the dependent variable and keep controlled variables constant.
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
Q: Which variable goes on the x-axis? | The independent variable.
Q: What is a confounding variable? | An uncontrolled factor that changes along with the independent variable and could cause the observed effect.
M1#physics-u03-11-q1: In a light-intensity vs distance experiment, distance is: | Independent | Dependent | Controlled | Confounding | It's set by the experimenter.
M2#physics-u03-11-q2: Why take more readings where a graph curves? | To define the shape accurately where it changes most | To make the plotted graph look smoother overall | To reduce the systematic error in every reading | To follow a convention that has no real purpose | Curvature needs more points to be resolved.
Q: What is the independent variable? | The variable chosen and changed by the experimenter.
Q: What is the dependent variable? | The variable measured as the response.
Q: Which axis is the dependent variable plotted on? | The y-axis.
Q: Why must controlled variables be held constant? | Because they could affect the dependent variable.
Q: How many values of the independent variable should you usually use? | At least 5 to 6 across as wide a range as practical.
Q: Why repeat readings at each value of the independent variable? | To estimate the scatter.
Q: When should you include values close to zero? | When theory predicts the graph passes through the origin.
Q: In a mass-spring period experiment, what are the controlled variables? | The same spring, the amplitude and vertical alignment.
Q: What is a fair test? | One with clear variables, so the result can be attributed to one cause.
Q: Does a correlation between two variables show that one causes the other? | No. Without controlling confounders, correlation isn't causation.

## Experimental design
S: Experimental design plans what to measure, how, and how many times so that the result answers the question with the smallest uncertainty for the effort. Good design is decided before taking data.
LV: Year 1 · Application
O: Outline the design process from the question to a pilot run
O: Estimate uncertainties in advance to find the dominant one
O: Plan a pendulum measurement of g to a target precision
PRE: Independent, dependent and controlled variables
PRE: Propagation of uncertainty
H: The design process
- State the question and the model being tested (e.g. T ∝ √l).
- Identify variables, ranges and the measurement method for each.
- Estimate uncertainties in advance and find the dominant one.
- Choose a linearised plot to test the model (T^{2} against l).
- Plan controls, repeats, calibration and safety.
- Pilot run: check the method works, then refine.
H: Efficient design
- Spend effort on the dominant uncertainty.
- Use differential or null methods (balance bridges, comparison) to cancel systematics.
- Measure many cycles or large quantities to beat resolution.
- In multi-factor problems, factorial designs vary several factors systematically instead of one at a time.
X: Design an experiment to measure g with a pendulum to 0.5%.
> T = 2π√(l/g): σ_{g}/g = √[(σ_{l}/l)^{2} + (2σ_{T}/T)^{2}]
> With l = 1.000 ± 0.002 m (0.2%), need σ_{T}/T ≲ 0.2%
> Hand timing (0.2 s): time 50 swings (~100 s) to get 0.2%
!: Don't decide what to measure after looking at the data (p-hacking, "garden of forking paths"): plan the analysis in advance.
T: Pilot run | A trial to check the method works before refining it.
T: Null methods | Differential or comparison methods, such as balance bridges, that cancel systematics.
T: Factorial designs | Designs that vary several factors systematically instead of one at a time.
SUM: Good design is decided before taking data.
SUM: Spend effort on the dominant uncertainty.
SUM: Plan the analysis in advance rather than after looking at the data.
EV: established | Good design is decided before taking data.
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
Q: Why estimate uncertainties before doing an experiment? | To find the dominant source and plan where effort will reduce the final uncertainty.
Q: What is a null method? | A method that adjusts a known quantity until a detector reads zero, cancelling many systematic errors (like a Wheatstone bridge).
M1#physics-u03-12-q1: To test T = 2π√(l/g) with a straight-line graph, plot: | T^{2} against l | T against l | T against l^{2} | ln T against l | T^{2} = (4π^{2}/g)l is linear through the origin.
M2#physics-u03-12-q2: What is the main purpose of a pilot run? | To test and refine the method before collecting final data | To obtain the final result quickly, before repeating it | To calibrate the instruments against SI standards | To replace the need for repeat readings later on | It catches practical problems early.
Q: What is experimental design? | Planning what to measure, how, and how many times to answer the question with the smallest uncertainty for the effort.
Q: When should the experimental design be decided? | Before taking any data.
Q: Why choose a linearised plot when designing an experiment? | To test the model with a straight-line graph, such as T^{2} against l.
Q: What is a pilot run? | A trial run to check the method works before refining it and collecting final data.
Q: What is a differential or null method used for? | To cancel systematic errors, for example with balance bridges or comparison.
Q: What is a factorial design? | A design that varies several factors systematically instead of one at a time.
Q: To measure g to 0.5% with l known to 0.2%, how precise must T be? | About 0.2%, because T's uncertainty is doubled in g.
Q: How does timing 50 swings help a pendulum experiment? | The 0.2 s reaction time becomes about 0.2% of a 100 s total.
Q: What is p-hacking? | Deciding what to measure or analyse after looking at the data.
Q: Where should effort be spent to reduce the final uncertainty? | On the dominant source of uncertainty.

## Calibration curves
S: A calibration curve maps an instrument's raw output to the true quantity using measurements of known standards. You then read unknowns off the curve, ideally by interpolation inside the calibrated range.
LV: Year 1 · Application
O: Describe how to build a calibration curve from known standards
O: Use a calibration curve to find an unknown by interpolation
O: Explain why extrapolating beyond the measured standards is risky
PRE: Measurement instruments and calibration
H: Building one
- Measure several standards spanning the range of interest (at least 5, more if non-linear).
- Plot output (y) against known value (x); fit a line or smooth curve.
- Invert to find the unknown: x = (y − c)/m for a line.
- Report the calibration's uncertainty, which adds to the measurement uncertainty.
H: Examples
- Thermistor resistance → temperature.
- Spectrometer absorbance → concentration (Beer–Lambert).
- Photodiode current → light power; strain gauge voltage → force.
X: A thermistor's calibration gives 2.50 kΩ at 20.0 °C and 2.00 kΩ at 25.0 °C. It now reads 2.20 kΩ. Estimate the temperature.
> Over this small range, interpolate linearly: the slope is −0.10 kΩ per °C
> T = 20.0 + (2.50 − 2.20)/0.10 = 23.0 °C
> Over wider ranges, fit the proper curve (ln R against 1/T is close to linear for a thermistor)
D: phys-u03-thermistor-calibration
!: Extrapolating a calibration curve beyond the measured standards is risky: many sensors become non-linear outside their calibrated range.
T: Calibration curve | A map from an instrument's raw output to the true quantity, built from known standards.
T: Interpolation | Reading an unknown off the curve inside the calibrated range.
SUM: A calibration curve maps raw output to the true quantity using known standards.
SUM: Read unknowns off the curve, ideally inside the calibrated range.
SUM: The calibration's uncertainty adds to the measurement uncertainty.
EV: established | A calibration curve maps raw output to the true quantity using known standards.
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
SRC: JCGM 100:2008, Evaluation of measurement data: Guide to the expression of uncertainty in measurement (GUM) | standard | 2008 | https://www.bipm.org/en/committees/jc/jcgm/publications
Q: What is a calibration curve? | A graph of instrument response against known standard values, used to convert readings to true values.
Q: Why avoid extrapolating calibration curves? | The response may be non-linear outside the calibrated range.
M1#physics-u03-13-q1: A sensor gives y = 2.0x + 0.5 from calibration. A reading y = 6.5 corresponds to: | x = 3.0 | x = 13.5 | x = 3.5 | x = 2.5 | x = (6.5 − 0.5)/2.0.
M2#physics-u03-13-q2: The uncertainty of a value read from a calibration curve includes: | Both the measurement and the calibration fit uncertainties | Only the uncertainty in the new measurement itself | Only the uncertainties in the calibration standards | Neither, since the curve is assumed to be exact | Both contribute.
Q: How many standards should a calibration curve use? | At least 5, and more if the response is non-linear.
Q: How do you find an unknown from a linear calibration y = mx + c? | Invert it: x = (y − c)/m.
Q: Is interpolation or extrapolation preferred with a calibration curve? | Interpolation, inside the calibrated range.
Q: Give two examples of calibration curves. | Thermistor resistance to temperature, absorbance to concentration, photodiode current to light power, or strain gauge voltage to force.
Q: What law links spectrometer absorbance to concentration? | The Beer-Lambert law.
Q: A thermistor reads 2.50 kΩ at 20.0 °C and 2.00 kΩ at 25.0 °C. What temperature gives 2.20 kΩ? | About 23.0 °C, by linear interpolation.
Q: What plot is close to linear for a thermistor over a wide range? | ln R against 1/T.
Q: What should you do when the calibration covers a wide, non-linear range? | Fit the proper curve rather than a straight line.
Q: On a calibration curve, which quantity goes on each axis? | Instrument output on y, known standard value on x.
Q: Why must the calibration's uncertainty be reported? | It adds to the uncertainty of every measurement read from the curve.

## Linearisation of experimental relationships
S: Straight lines are easy to test and fit. Linearisation transforms a suspected relationship into the form y = mx + c, so a straight-line graph confirms the model and the gradient and intercept give its constants.
LV: Year 1 · Application
O: Choose which variables to plot so that y = kx^{n}, y = Ae^{kx} or T = 2π√(l/g) gives a straight line
O: Determine constants from the gradient and intercept of a linearised graph
O: Explain how transforming data also transforms its uncertainties
PRE: Error bars and confidence intervals
H: Standard transforms
E: y = kx^{n}: plot log y against log x; gradient n, intercept log k
E: y = Ae^{kx}: plot ln y against x; gradient k, intercept ln A
E: T = 2π√(l/g): plot T^{2} against l; gradient 4π^{2}/g
E: 1/f = 1/u + 1/v: plot 1/v against 1/u; intercept 1/f
E: I = I_{0}e^{−μx}: plot ln I against x; gradient −μ
H: Why linearise
- The eye spots deviations from a line easily (curvature reveals a wrong model).
- Least-squares line fitting is simple and gives uncertainties in m and c.
- The intercept tests for systematic errors (should a line pass through the origin?).
X: Data for the energy E stored vs voltage V on a capacitor are thought to follow E = ½CV^{2}.
> Plot E against V^{2}: a straight line through the origin
> Gradient = C/2, so C = 2 × gradient
D: phys-u03-linearise-capacitor
!: Transforming data also transforms its uncertainties: error bars on ln y are σ_{y}/y, not σ_{y}.
T: Linearisation | Transforming a suspected relationship into the form y = mx + c.
T: Intercept | Where the line crosses the axis; tests for systematic errors and gives constants such as ln A.
SUM: A straight-line graph confirms the model and its gradient and intercept give the constants.
SUM: Curvature on a linearised plot reveals a wrong model.
SUM: Error bars on ln y are σ_{y}/y, not σ_{y}.
EV: established | A straight-line graph confirms the model and its gradient and intercept give the constants.
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What graph tests y = kx^{n} and finds n? | log y against log x; the gradient is n.
Q: What are the error bars on ln y? | σ_{y}/y (the fractional uncertainty of y).
M1#physics-u03-14-q1: To find the decay constant from A = A_{0}e^{−λt}, plot: | ln A against t | A against t | A against ln t | 1/A against t | Gradient = −λ.
M2#physics-u03-14-q2: A log-log plot of power against frequency has gradient 3. The relationship is: | P ∝ f^{3} | P ∝ e^{3f} | P ∝ 3f | P ∝ ln f^{3} | The gradient of a log-log plot is the exponent.
Q: What is linearisation? | Transforming a relationship into the form y = mx + c so a straight-line graph tests it.
Q: What graph tests y = Ae^{kx}? | ln y against x; the gradient is k and the intercept is ln A.
Q: What is the gradient of a T^{2} against l graph for a pendulum? | 4π^{2}/g.
Q: For a lens, what graph gives the focal length from 1/f = 1/u + 1/v? | 1/v against 1/u; the intercept is 1/f.
Q: What graph gives the absorption coefficient from I = I_{0}e^{−μx}? | ln I against x; the gradient is −μ.
Q: What is the intercept of a log y against log x graph for y = kx^{n}? | log k.
Q: Why does the eye prefer straight-line graphs? | Deviations from a line, such as curvature showing a wrong model, are easy to spot.
Q: How can the intercept of a linearised graph reveal problems? | It tests for systematic errors, for example if the line should pass through the origin.
Q: To test E = ½CV^{2}, what do you plot and how do you get C? | E against V^{2}; C is twice the gradient.
Q: What common mistake happens with error bars after transforming data? | Not transforming the uncertainties too, such as using σ_{y} instead of σ_{y}/y on ln y.

## Least-squares fitting
S: Least squares finds the line (or curve) that minimises the sum of squared vertical distances between data and model. It's the standard, statistically justified way to fit data, and it gives uncertainties in the fitted parameters.
LV: Year 1 · Application
O: Explain what least squares minimises and why squares are used
O: Calculate the gradient of a straight line through the origin by least squares
O: Describe the assumptions behind least squares and its sensitivity to outliers
PRE: Linearisation of experimental relationships
H: Straight line y = mx + c
E: minimise S = Σ (y_{i} − mx_{i} − c)^{2}
E: m = [nΣxy − ΣxΣy]/[nΣx^{2} − (Σx)^{2}]; c = ȳ − m x̄
- The best-fit line passes through the centroid (x̄, ȳ).
- With different uncertainties σ_{i}, weight each point by 1/σ_{i}^{2} (minimise χ^{2}).
H: Assumptions
- Uncertainty is mainly in y, and errors are independent and normally distributed.
- If x also has uncertainty, use orthogonal or "effective variance" methods.
- Least squares is sensitive to outliers; robust methods down-weight them.
X: Fit y = mx to points (1, 2.1), (2, 3.9), (3, 6.2) through the origin.
> For a line through the origin, m = Σxy/Σx^{2}
> Σxy = 2.1 + 7.8 + 18.6 = 28.5; Σx^{2} = 14; m = 2.04
D: phys-u03-least-squares-origin
P: Why squares? If errors are Gaussian, minimising χ^{2} gives the maximum-likelihood parameters.
!: A fit always gives numbers, even for the wrong model. Check residuals and χ^{2} before trusting the parameters.
T: Least squares | Fitting by minimising the sum of squared vertical distances between data and model.
T: Centroid | The point (x̄, ȳ) through which the best-fit line passes.
SUM: Least squares minimises the sum of squared vertical distances between data and model.
SUM: With different uncertainties, weight each point by 1/σ_{i}^{2}.
SUM: A fit always gives numbers, even for the wrong model, so check residuals and χ^{2}.
EV: established | Least squares minimises the sum of squared vertical distances between data and model.
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
SRC: Press W.H., Teukolsky S.A., Vetterling W.T. and Flannery B.P., Numerical Recipes: The Art of Scientific Computing, 3rd edition, Cambridge University Press | secondary | 2007
Q: What point does a least-squares line always pass through? | The centroid (x̄, ȳ).
Q: Why weight points by 1/σ^{2}? | More precise points should have more influence on the fit.
M1#physics-u03-15-q1: Least squares minimises: | The sum of squared vertical residuals | The sum of residuals | The largest residual | The sum of horizontal distances | Squares avoid cancellation and match Gaussian likelihood.
M2#physics-u03-15-q2: Least squares with Gaussian errors gives parameters that are: | Maximum-likelihood estimates | Always exact parameter values | Estimates biased by design | Estimates valid for lines only | Minimising χ^{2} maximises the Gaussian likelihood.
Q: What quantity does a straight-line least-squares fit minimise? | S = Σ (y_{i} − mx_{i} − c)^{2}.
Q: How is the intercept found once the least-squares gradient is known? | c = ȳ − m x̄.
Q: What is the least-squares gradient of a line forced through the origin? | m = Σxy/Σx^{2}.
Q: What is minimised when points have different uncertainties? | χ^{2}, with each point weighted by 1/σ_{i}^{2}.
Q: What does standard least squares assume about the uncertainties? | They are mainly in y, independent and normally distributed.
Q: What should you do if x also has significant uncertainty? | Use orthogonal or effective variance methods.
Q: Why is least squares vulnerable to outliers? | Squaring gives large residuals big influence; robust methods down-weight them.
Q: Why use squares in least-squares fitting? | For Gaussian errors, minimising χ^{2} gives the maximum-likelihood parameters.
Q: Fit y = mx to (1, 2.1), (2, 3.9), (3, 6.2). What is m? | m = 28.5/14 ≈ 2.04.
Q: What should you check before trusting fitted parameters? | The residuals and χ^{2}, because a fit gives numbers even for the wrong model.

## Regression analysis
S: Regression models how a dependent variable depends on one or more predictors, estimates the model's parameters, and quantifies how well it fits. In physics it's how theory meets data quantitatively.
LV: Year 1 · Evaluation
O: Interpret R^{2} and reduced chi-squared as measures of fit
O: Distinguish linear, non-linear and multiple regression
O: Evaluate whether an extra parameter is justified using Δχ^{2}
PRE: Least-squares fitting
H: Measures of fit
E: R^{2} = 1 − SS_{res}/SS_{tot} :: fraction of variance explained
E: χ^{2}_{ν} = χ^{2}/(N − p) :: reduced chi-squared, ≈ 1 for a good fit with correct errors
- Parameter uncertainties come from the covariance matrix of the fit.
- Correlated parameters (like slope and intercept) need their covariance when propagating.
H: Types
- Linear regression (linear in parameters, even if the function of x isn't, e.g. y = a + bx + cx^{2}).
- Non-linear regression: iterative fitting (Levenberg–Marquardt) for y = A e^{−kt} + B.
- Multiple regression: several predictors.
- Model selection: compare models with Δχ^{2}, F-tests, or information criteria (AIC, BIC) that penalise extra parameters.
X: A quadratic fit improves χ^{2} from 25 to 22 with one extra parameter and 20 data points. Is the extra term justified?
> Δχ^{2} = 3 for one extra parameter
> Rough rule: Δχ^{2} > ~4 (2σ) needed; here it isn't clearly justified
!: R^{2} close to 1 doesn't prove a model right; a straight line can have R^{2} = 0.99 through data that are clearly curved.
T: Reduced chi-squared | χ^{2}/(N − p), about 1 for a good fit with correct errors.
T: Model selection | Comparing models with Δχ^{2}, F-tests or information criteria that penalise extra parameters.
SUM: Regression estimates a model's parameters and quantifies how well it fits.
SUM: Parameter uncertainties come from the covariance matrix of the fit.
SUM: R^{2} close to 1 doesn't prove a model right.
EV: established | Regression estimates a model's parameters and quantifies how well it fits.
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
SRC: Press W.H., Teukolsky S.A., Vetterling W.T. and Flannery B.P., Numerical Recipes: The Art of Scientific Computing, 3rd edition, Cambridge University Press | secondary | 2007
Q: What is reduced χ^{2}, and what value indicates a good fit? | χ^{2} divided by degrees of freedom; about 1.
Q: Why do information criteria penalise extra parameters? | To avoid overfitting: more parameters always reduce χ^{2}.
M1#physics-u03-16-q1: A fit has χ^{2}_{ν} = 0.1. This suggests: | Uncertainties are overestimated | An excellent model with correct errors | The model is wrong | Too few parameters | Residuals are much smaller than the claimed errors.
M2#physics-u03-16-q2: y = a + bx + cx^{2} is a ___ regression problem. | Linear (linear in a, b, c) | Non-linear (quadratic in x) | Logistic (bounded in y) | Non-linear (linear in x only) | Linear refers to the parameters.
Q: What is regression analysis? | Modelling how a dependent variable depends on predictors, estimating parameters and quantifying the fit.
Q: What does R^{2} measure? | The fraction of variance explained: R^{2} = 1 − SS_{res}/SS_{tot}.
Q: Where do fitted parameter uncertainties come from? | The covariance matrix of the fit.
Q: Why do correlated parameters like slope and intercept need care? | Their covariance must be included when propagating uncertainties.
Q: How is a non-linear model like y = A e^{−kt} + B fitted? | By iterative non-linear regression, such as Levenberg-Marquardt.
Q: What is multiple regression? | Regression with several predictors.
Q: Name two information criteria used in model selection. | AIC and BIC.
Q: Adding a quadratic term lowers χ^{2} by 3. Is the term clearly justified? | No. A rough rule needs Δχ^{2} above about 4 for one extra parameter.
Q: Does R^{2} close to 1 prove a model is right? | No. A straight line can have R^{2} = 0.99 through clearly curved data.
Q: How is reduced χ^{2} calculated? | χ^{2} divided by (N − p), the number of data points minus parameters.

## Residual analysis
S: Residuals are the differences between data and the fitted model. Plotting them reveals what summary statistics hide: the wrong model, outliers, changing uncertainties or drifts.
LV: Year 1 · Evaluation
O: Interpret a trend, a funnel shape, isolated large residuals or runs in time order
O: Use normalised residuals r_{i}/σ_{i} to judge whether the model and errors are right
O: Justify how outliers should be handled
PRE: Least-squares fitting
H: What to look for
- **Random scatter about zero** with constant spread: a good fit.
- **A curve or trend**: the model has the wrong shape (e.g. fitting a line to quadratic data).
- **Funnel shape**: uncertainty changes with x (needs weighting).
- **Isolated large residuals**: outliers; investigate before removing.
- **Runs or patterns in time order**: drift or correlated errors.
E: r_{i} = y_{i} − f(x_{i}); normalised residual r_{i}/σ_{i}
P: About 68% of normalised residuals should lie within ±1 and 95% within ±2 if the model and errors are right.
X: Residuals from a linear fit to a cooling curve are positive at both ends and negative in the middle.
> A systematic U shape means the data curve (exponential cooling)
> Fit the right model: T = T_{room} + ΔT e^{−kt}
D: phys-u03-residual-pattern
!: Don't delete outliers just because they're inconvenient. Have a physical reason (a recorded mistake) or use a pre-agreed rule, and report it.
T: Residuals | The differences between data and the fitted model.
T: Normalised residual | r_{i}/σ_{i}; about 68% should lie within ±1 if the model and errors are right.
SUM: Plotting residuals reveals what summary statistics hide.
SUM: Random scatter about zero with constant spread indicates a good fit; a curve means the wrong model.
SUM: Don't delete outliers just because they're inconvenient.
EV: established | Plotting residuals reveals what summary statistics hide.
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
SRC: Press W.H., Teukolsky S.A., Vetterling W.T. and Flannery B.P., Numerical Recipes: The Art of Scientific Computing, 3rd edition, Cambridge University Press | secondary | 2007
Q: What does a curved residual pattern mean? | The fitted model has the wrong functional form.
Q: What fraction of normalised residuals should lie within ±2? | About 95%.
M1#physics-u03-17-q1: Residuals that widen as x increases indicate: | Uncertainty growing with x | A perfect fit to the data | A constant zero error | Too many points plotted | Heteroscedastic errors: weight the fit.
M2#physics-u03-17-q2: A single residual of 6σ appears. The best response is: | Check the record for a mistake before deciding | Delete it immediately | Ignore it | Refit with a higher-order polynomial | Investigate; remove only with justification.
Q: What is a residual? | The difference between a data point and the fitted model: r_{i} = y_{i} − f(x_{i}).
Q: What is a normalised residual? | The residual divided by the point's uncertainty: r_{i}/σ_{i}.
Q: What residual pattern shows a good fit? | Random scatter about zero with constant spread.
Q: What does a funnel-shaped residual plot indicate? | The uncertainty changes with x, so the fit needs weighting.
Q: What do runs or patterns in time-ordered residuals suggest? | Drift or correlated errors.
Q: What fraction of normalised residuals should lie within ±1? | About 68%.
Q: Residuals from a line through cooling data are positive at the ends and negative in the middle. What does this mean? | The data curve, so fit an exponential cooling model instead.
Q: What model suits a cooling curve? | T = T_{room} + ΔT e^{−kt}.
Q: When is it acceptable to remove an outlier? | With a physical reason, such as a recorded mistake, or a pre-agreed rule, and it must be reported.
Q: What do residuals show that summary statistics hide? | The wrong model, outliers, changing uncertainties or drifts.

## Hypothesis testing
S: Hypothesis testing asks whether data are consistent with a null hypothesis (no effect, or the standard model). If data this extreme would be very unlikely under the null, you reject it in favour of the alternative.
LV: Year 1 · Application
O: Outline the procedure of a hypothesis test with a null hypothesis and significance level
O: Calculate a z-score and decide whether to reject the null hypothesis
O: Distinguish Type I and Type II errors
PRE: Error bars and confidence intervals
H: The procedure
- State the null hypothesis H_{0} (e.g. no new particle) and alternative H_{1}.
- Choose a test statistic (χ^{2}, a z-score, a likelihood ratio) and a significance level α (e.g. 0.05 or 5σ).
- Compute the p-value: the probability, if H_{0} is true, of data at least as extreme.
- Reject H_{0} if p < α.
E: z = (x̄ − μ_{0})/σ_{x̄} :: how many standard errors from the null value
H: Errors
- **Type I**: rejecting a true H_{0} (false positive), probability α.
- **Type II**: failing to reject a false H_{0} (false negative), probability β; power = 1 − β.
- Larger samples increase power.
X: A measured g = 9.70 ± 0.04 m s^{-2}. Is it consistent with 9.81?
> z = (9.81 − 9.70)/0.04 = 2.75
> p ≈ 0.006 (two-sided): inconsistent at 5%; look for a systematic error
D: phys-u03-hypothesis-test
!: The p-value is not the probability that H_{0} is true. It's the probability of the data (or more extreme) given H_{0}.
T: Null hypothesis | H_{0}, the hypothesis of no effect or the standard model.
T: p-value | The probability, if H_{0} is true, of data at least as extreme as observed.
T: Power | 1 − β, the probability of rejecting a false H_{0}.
SUM: If data this extreme would be very unlikely under the null, reject it in favour of the alternative.
SUM: Type I errors are false positives; Type II errors are false negatives.
SUM: The p-value is not the probability that H_{0} is true.
EV: established | If data this extreme would be very unlikely under the null, reject it in favour of the alternative.
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
Q: What is a p-value? | The probability, if the null hypothesis is true, of getting data at least as extreme as observed.
Q: What is a Type I error? | Rejecting a null hypothesis that is actually true (a false positive).
M1#physics-u03-18-q1: Increasing the sample size mainly increases: | The power of the test | α | The p-value always | Systematic error | More data reduce the standard error, making real effects easier to detect.
M2#physics-u03-18-q2: p = 0.03 means: | Data this extreme would occur 3% of the time if H_{0} were true | The null hypothesis H_{0} has a 3% probability of being true | The alternative hypothesis H_{1} has a 97% chance of being true | The effect being measured is 3% of the size of the mean value | It's a statement about data given H_{0}.
Q: What is a null hypothesis? | The default claim, such as no effect or the standard model, that the data are tested against.
Q: When is the null hypothesis rejected? | When the p-value is smaller than the chosen significance level α.
Q: Give two examples of test statistics. | χ^{2}, a z-score or a likelihood ratio.
Q: What is the z-score in a hypothesis test? | z = (x̄ − μ_{0})/σ_{x̄}, the number of standard errors from the null value.
Q: What is a Type II error? | Failing to reject a false null hypothesis: a false negative.
Q: What is the power of a test? | 1 − β, the probability of correctly rejecting a false null hypothesis.
Q: What is the probability of a Type I error? | The significance level α.
Q: A measured g is 9.70 ± 0.04. How many standard errors is it from 9.81? | z = 2.75, so p ≈ 0.006 and it is inconsistent at 5%.
Q: Is the p-value the probability that the null hypothesis is true? | No. It is the probability of data at least as extreme, given the null hypothesis.
Q: What is the alternative hypothesis? | The hypothesis, H_{1}, favoured if the null hypothesis is rejected.

## Statistical significance
S: A result is statistically significant when chance alone is an unlikely explanation. Physics quantifies this in standard deviations ("sigma"), with 5σ the conventional threshold for claiming a discovery.
LV: Year 1 · Evaluation
O: Relate sigma levels to p-values
O: Explain the look-elsewhere effect and why particle physics uses 5σ
O: Distinguish statistical significance from importance
PRE: Hypothesis testing
H: Sigma levels
- 1σ: p ≈ 0.32 (two-sided); 2σ: 0.046; 3σ: 0.0027 ("evidence"); 5σ: 5.7 × 10^{-7} (one-sided 2.9 × 10^{-7}, "discovery").
- Particle physics uses 5σ because of the look-elsewhere effect and past false alarms at 3–4σ.
H: Look-elsewhere effect
P: If you search for a bump at many masses, a 3σ fluctuation somewhere is likely. The local significance must be corrected to a global one that accounts for all the places you looked.
H: Significance vs importance
- A tiny, unimportant effect can be highly significant with enough data.
- A large effect can be non-significant with too little data.
- Always report the effect size and its uncertainty, not just p.
X: The Higgs boson announcement (2012).
> ATLAS and CMS each saw an excess near 125 GeV at about 5σ
> Two independent experiments, the same mass: a discovery, later confirmed with much more data
!: The 2016 "750 GeV diphoton" excess reached ~3–4σ locally and vanished with more data, a reminder of why 5σ is required.
T: Look-elsewhere effect | Searching at many places makes a fluctuation somewhere likely, so local significance must be corrected to global.
T: Effect size | The size of an effect, reported with its uncertainty, not just p.
SUM: Physics quantifies significance in standard deviations, with 5σ the conventional threshold for discovery.
SUM: A tiny, unimportant effect can be highly significant with enough data.
SUM: The 750 GeV diphoton excess vanished with more data, a reminder of why 5σ is required.
EV: established | Physics quantifies significance in standard deviations, with 5σ the conventional threshold for discovery.
SRC: Particle Data Group, Review of Particle Physics, Progress of Theoretical and Experimental Physics 2022:083C01 | primary | 2022 | https://pdg.lbl.gov/
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What significance is required for a discovery in particle physics? | 5σ.
Q: What is the look-elsewhere effect? | Searching many places raises the chance of a large fluctuation somewhere, so local significance must be corrected.
M1#physics-u03-19-q1: Roughly what is the two-sided p-value for 2σ? | 0.05 | 0.32 | 0.003 | 0.5 | About 4.6%.
M2#physics-u03-19-q2: A very large dataset finds a statistically significant but tiny effect. This means: | It's probably real but may not matter practically | It must be important, since it is significant | It must be an error, since it is so small | p-values don't apply to very large datasets | Significance and importance differ.
Q: When is a result statistically significant? | When chance alone is an unlikely explanation for it.
Q: What two-sided p-value corresponds to 3σ, and what is it called? | About 0.0027, called evidence.
Q: What is the two-sided p-value for 5σ? | About 5.7 × 10^{-7}.
Q: Why does particle physics use the 5σ threshold? | Because of the look-elsewhere effect and past false alarms at 3 to 4σ.
Q: How is the look-elsewhere effect handled? | The local significance is corrected to a global one that accounts for all the places searched.
Q: Can a tiny, unimportant effect be highly significant? | Yes, with enough data.
Q: Why report effect size as well as p? | Significance doesn't show importance; a large effect may be non-significant with too little data.
Q: How was the Higgs boson discovery established in 2012? | ATLAS and CMS independently saw an excess near 125 GeV at about 5σ.
Q: What happened to the 750 GeV diphoton excess? | It reached about 3 to 4σ locally in 2016 and vanished with more data.
Q: What is the two-sided p-value for 1σ? | About 0.32.

## Instrument response and sensitivity
S: An instrument's response describes how its output follows its input: how much (sensitivity), how linearly, how fast (time response) and over which frequencies (bandwidth). Knowing it lets you correct readings and pick the right instrument.
LV: Year 1 · Application
O: Describe the static characteristics of an instrument, including sensitivity and hysteresis
O: Calculate the time for a first-order sensor to settle after a step change
O: Relate a first-order system's time constant to its bandwidth
PRE: Measurement instruments and calibration
H: Static characteristics
- **Sensitivity** S = Δoutput/Δinput (e.g. 10 mV per °C).
- **Linearity**, **hysteresis** (different readings going up and down), **offset** and **drift**.
- **Dynamic range**: ratio of largest to smallest measurable signal.
H: Dynamic response
E: y(t) = y_{∞}(1 − e^{−t/τ}) :: first-order sensor (thermometer) after a step change
E: f_{−3dB} = 1/(2πτ) :: bandwidth of a first-order system
- Second-order instruments (galvanometers, accelerometers) can ring; damping is chosen near critical.
- A sensor slower than the signal smooths it out and lags behind it.
X: A thermocouple has τ = 0.5 s. How long until it reads within 1% of a sudden new temperature?
> e^{−t/τ} = 0.01 ⇒ t = τ ln 100 = 4.6τ
> t ≈ 2.3 s
D: phys-u03-first-order-response
!: High sensitivity often comes with a smaller range and more noise; the most sensitive instrument isn't always the best choice.
T: Sensitivity | S = Δoutput/Δinput, such as 10 mV per °C.
T: Hysteresis | Different readings going up and down.
T: Dynamic range | The ratio of the largest to the smallest measurable signal.
SUM: An instrument's response describes how much, how linearly, how fast and over which frequencies its output follows its input.
SUM: A first-order sensor reaches within 1% after about 4.6τ.
SUM: The most sensitive instrument isn't always the best choice.
EV: established | An instrument's response describes how much, how linearly, how fast and over which frequencies its output follows its input.
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: Knoll G.F., Radiation Detection and Measurement, 4th edition, Wiley | secondary | 2010
Q: What is the time constant of a first-order sensor? | The time to reach 63% of a step change.
Q: What is hysteresis in an instrument? | Different outputs for the same input depending on whether the input is rising or falling.
M1#physics-u03-20-q1: A sensor gives 2.0 V at 0 °C and 3.0 V at 100 °C. Its sensitivity is: | 10 mV per °C | 1 V per °C | 100 mV per °C | 30 mV per °C | 1.0 V / 100 °C.
M2#physics-u03-20-q2: A first-order sensor's bandwidth is set by: | Its time constant, f = 1/(2πτ) | Its resolution, f = 1/(2π × step) | Its range, from minimum to maximum | Its calibration factor and offset | Faster response means higher bandwidth.
Q: What four aspects describe an instrument's response? | Sensitivity, linearity, time response and bandwidth.
Q: What is dynamic range? | The ratio of the largest to the smallest measurable signal.
Q: How does a first-order sensor respond to a step change? | y(t) = y_{∞}(1 − e^{−t/τ}).
Q: What is the bandwidth of a first-order system? | f_{−3dB} = 1/(2πτ).
Q: How is damping chosen for second-order instruments like galvanometers? | Near critical, so they don't ring.
Q: What happens when a sensor is slower than the signal? | It smooths the signal out and lags behind it.
Q: How long does a first-order sensor take to read within 1% of a step change? | About 4.6 time constants (τ ln 100).
Q: A thermocouple with τ = 0.5 s reaches within 1% of a new temperature after how long? | About 2.3 s.
Q: Why isn't the most sensitive instrument always best? | High sensitivity often comes with a smaller range and more noise.
Q: What is offset in an instrument's static characteristics? | A constant shift in output when the input is zero.

## Detection limits
S: The detection limit is the smallest signal an instrument or method can reliably distinguish from noise and background. Below it, a measured "signal" could just be a fluctuation.
LV: Year 1 · Application
O: Define the detection limit and limit of quantification in terms of σ of the blank
O: Calculate the minimum detectable source count for a counting experiment
O: Describe ways to improve a detection limit
PRE: Instrument response and sensitivity
H: Defining it
E: L_{D} ≈ 3σ_{blank} :: a common definition: three times the standard deviation of blank measurements
E: L_{Q} ≈ 10σ_{blank} :: limit of quantification: where a value can be stated with useful precision
- For counting experiments with background B, a source is detected if counts exceed B by about 3√B (more carefully, with the Currie formulas).
H: Improving it
- Reduce noise (cooling, shielding, filtering, averaging).
- Reduce or measure background accurately.
- Increase signal (longer counting, larger detector, stronger excitation).
- Use modulation and lock-in detection to escape 1/f noise.
X: A detector's background is 400 counts in 10 min. What is the minimum detectable source count?
> σ_{B} = √400 = 20
> Detection needs ~3σ = 60 extra counts in 10 min
!: Report results below the detection limit as upper limits ("< 60 counts at 95% confidence"), not as zero or as a measured value.
T: Detection limit | The smallest signal that can be reliably distinguished from noise and background, often 3σ of the blank.
T: Limit of quantification | About 10σ of the blank, where a value can be stated with useful precision.
SUM: Below the detection limit a measured signal could just be a fluctuation.
SUM: Reduce noise and background, or increase signal, to improve it.
SUM: Report results below the detection limit as upper limits.
EV: established | Below the detection limit a measured signal could just be a fluctuation.
SRC: Knoll G.F., Radiation Detection and Measurement, 4th edition, Wiley | secondary | 2010
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
Q: What is a common definition of detection limit? | About three times the standard deviation of the blank or background.
Q: How should you report a non-detection? | As an upper limit at a stated confidence level.
M1#physics-u03-21-q1: Doubling the counting time with a steady background improves the detection limit on rate by about: | √2 | 2 | 4 | Not at all | Counts ∝ t, noise ∝ √t: rate limit ∝ 1/√t.
M2#physics-u03-21-q2: The limit of quantification is higher than the limit of detection because: | Quantifying needs a signal measurable with reasonable relative precision | Detection is impossible below the limit of quantification for any signal | They're equal by definition, but quoted with different safety margins | It includes systematic errors only, which add to the detection limit | You can tell something is there before you can say how much.
Q: What is a detection limit? | The smallest signal an instrument or method can reliably distinguish from noise and background.
Q: What is the limit of quantification? | About 10σ_{blank}, where a value can be stated with useful precision.
Q: In a counting experiment with background B, when is a source detected? | When counts exceed B by about 3√B.
Q: Name two ways to reduce noise and improve a detection limit. | Cooling, shielding, filtering or averaging.
Q: How can the signal be increased to improve detection? | Longer counting, a larger detector or stronger excitation.
Q: How does lock-in detection help detection limits? | Modulation lets the measurement escape 1/f noise.
Q: A background is 400 counts in 10 min. What is its standard deviation? | √400 = 20 counts.
Q: With 400 background counts, how many extra counts are needed for detection? | About 3σ = 60 counts.
Q: Why should a non-detection not be reported as zero? | A signal below the limit could still exist; report an upper limit at a stated confidence.
Q: What could a measured signal below the detection limit be? | Just a random fluctuation of noise or background.

## Signal-to-noise ratio
S: The signal-to-noise ratio (SNR) compares the strength of a wanted signal with the random fluctuations hiding it. Most experimental technique comes down to raising the SNR.
LV: Year 1 · Application
O: Define SNR in power and in decibels
O: Describe thermal, shot, flicker noise and interference
O: Calculate the thermal noise of a resistor
PRE: Detection limits
H: Definitions
E: SNR = P_{signal}/P_{noise} = (A_{signal}/A_{noise})^{2}; in decibels 10 log_{10}(P_{s}/P_{n})
H: Sources of noise
- **Thermal (Johnson) noise**: V_{rms} = √(4k_{B}TRΔf) in any resistor.
- **Shot noise**: from discrete charges or photons; relative noise 1/√N.
- **1/f (flicker) noise**: grows at low frequency; drifts.
- **Interference**: mains hum at 50/60 Hz, radio pickup, vibrations.
H: Improving SNR
- Average N repeats: SNR improves by √N (for random noise).
- Reduce bandwidth Δf to just what the signal needs (filtering).
- Cool detectors; shield and ground properly; use twisted pairs and differential inputs.
- Modulate the signal to a quiet frequency and use lock-in detection.
X: Find the thermal noise of a 1 MΩ resistor at 300 K over 10 kHz.
> V_{rms} = √(4 × 1.38 × 10^{-23} × 300 × 10^{6} × 10^{4})
> ≈ 13 μV
!: Averaging doesn't help with interference or drift that's correlated between repeats; those must be removed at source.
T: Signal-to-noise ratio | The ratio of a wanted signal's power to the noise power.
T: Shot noise | Noise from discrete charges or photons, with relative size 1/√N.
T: Thermal noise | Johnson noise in any resistor, V_{rms} = √(4k_{B}TRΔf).
SUM: Most experimental technique comes down to raising the SNR.
SUM: Averaging N repeats improves SNR by √N for random noise.
SUM: Averaging doesn't help with interference or correlated drift.
EV: established | Most experimental technique comes down to raising the SNR.
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: Knoll G.F., Radiation Detection and Measurement, 4th edition, Wiley | secondary | 2010
Q: By what factor does averaging N repeats improve SNR (amplitude)? | √N.
Q: What is Johnson noise? | Thermal voltage noise in any resistor, V_{rms} = √(4k_{B}TRΔf).
M1#physics-u03-22-q1: An SNR of 100 in power is how many decibels? | 20 dB | 100 dB | 10 dB | 40 dB | 10 log_{10} 100.
M2#physics-u03-22-q2: Narrowing the measurement bandwidth reduces: | White noise power, ∝ Δf | The signal power, ∝ Δf | Systematic errors, ∝ Δf | 1/f noise only, ∝ 1/Δf | White noise power is proportional to bandwidth.
Q: What is the signal-to-noise ratio? | The strength of a wanted signal compared with the random fluctuations hiding it.
Q: How is SNR expressed in decibels? | 10 log_{10}(P_{s}/P_{n}).
Q: How is power SNR related to amplitude ratio? | P_{signal}/P_{noise} = (A_{signal}/A_{noise})^{2}.
Q: What is shot noise? | Noise from discrete charges or photons, with relative noise 1/√N.
Q: What is 1/f noise? | Flicker noise that grows at low frequency and causes drifts.
Q: Give two sources of interference in measurements. | Mains hum at 50 or 60 Hz, radio pickup or vibrations.
Q: How does reducing bandwidth improve SNR? | Filtering to just what the signal needs removes noise at other frequencies.
Q: Give two wiring practices that improve SNR. | Proper shielding and grounding, twisted pairs and differential inputs.
Q: What is the thermal noise of a 1 MΩ resistor at 300 K over 10 kHz? | About 13 μV.
Q: Why doesn't averaging remove interference or drift? | They are correlated between repeats, so they must be removed at source.

## Data acquisition systems
S: A data acquisition (DAQ) system converts physical signals into digital numbers a computer can store: sensor, signal conditioning, sampling and analogue-to-digital conversion, then software for logging and analysis.
LV: Year 1 · Application
O: Describe the chain from sensor through conditioning and ADC to computer
O: Apply the Nyquist criterion to choose a sampling rate
O: Calculate the voltage step of an n-bit ADC
PRE: Signal-to-noise ratio
H: The chain
- **Sensor/transducer** → **conditioning** (amplify, filter, isolate) → **ADC** → **computer**.
- Anti-aliasing filter removes frequencies above half the sampling rate before sampling.
- Timestamps and synchronisation matter for multiple channels.
H: Sampling and resolution
E: f_{s} > 2f_{max} :: Nyquist criterion: sample at least twice the highest frequency
E: LSB = V_{range}/2^{n} :: voltage step of an n-bit ADC
- A 12-bit ADC on a 10 V range has 2.4 mV steps; 16 bits give 0.15 mV.
- Quantisation noise ≈ LSB/√12.
- Use the ADC's full range: amplify small signals first.
X: A 0–5 V, 10-bit ADC measures a 1.2 V sensor output. What is the resolution?
> LSB = 5/1024 = 4.9 mV
> Relative resolution at 1.2 V: 0.4%. Amplifying ×4 to fill the range gives 0.1%.
!: Sampling a signal below the Nyquist rate produces aliases: false low frequencies that no software can remove afterwards.
T: ADC | Analogue-to-digital converter, turning conditioned signals into digital numbers.
T: Nyquist criterion | Sample at more than twice the highest frequency, f_{s} > 2f_{max}.
T: Aliases | False low frequencies produced by sampling below the Nyquist rate.
SUM: A DAQ system converts physical signals into digital numbers a computer can store.
SUM: An anti-aliasing filter removes frequencies above half the sampling rate.
SUM: Amplify small signals first to use the ADC's full range.
EV: established | A DAQ system converts physical signals into digital numbers a computer can store.
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: Leo W.R., Techniques for Nuclear and Particle Physics Experiments, 2nd edition, Springer | secondary | 1994
Q: What is the Nyquist criterion? | Sample at more than twice the highest frequency present.
Q: Why use an anti-aliasing filter? | To remove frequencies above half the sampling rate before they alias.
M1#physics-u03-23-q1: How many levels does a 12-bit ADC have? | 4096 | 1024 | 12 | 65 536 | 2^{12}.
M2#physics-u03-23-q2: A 3 kHz tone sampled at 4 kHz appears at: | 1 kHz | 3 kHz | 7 kHz | 2 kHz | It aliases to |4 − 3| = 1 kHz.
Q: What is a data acquisition system? | A system that converts physical signals into digital numbers a computer can store.
Q: What is the order of the DAQ chain? | Sensor, signal conditioning, ADC, computer.
Q: What does signal conditioning do? | Amplifies, filters and isolates the sensor signal before conversion.
Q: What is the voltage step of an n-bit ADC? | LSB = V_{range}/2^{n}.
Q: What is the step size of a 12-bit ADC on a 10 V range? | About 2.4 mV.
Q: What is the quantisation noise of an ADC? | About LSB/√12.
Q: Why amplify small signals before an ADC? | To use the ADC's full range and improve relative resolution.
Q: What is the LSB of a 0 to 5 V, 10-bit ADC? | 5/1024 ≈ 4.9 mV.
Q: Why do multiple channels need timestamps? | Timing and synchronisation matter when comparing channels.
Q: What is an alias? | A false low frequency produced by sampling below the Nyquist rate, which software cannot remove afterwards.

## Sensors and transducers
S: A transducer converts energy from one form into another; a sensor is a transducer that produces a measurable signal (usually electrical) from a physical quantity. Choosing the sensing principle sets the range, sensitivity and speed of a measurement.
LV: Year 1 · Foundation
O: Distinguish a transducer from a sensor
O: Describe common sensors for temperature, light, strain, position and pressure
O: Calculate the resistance change of a strain gauge and explain the Wheatstone bridge
PRE: Data acquisition systems
H: Common sensors
- **Temperature**: thermocouple (Seebeck voltage), thermistor (resistance falls with T for NTC), platinum RTD, infrared pyrometer.
- **Light**: photodiode (current ∝ power), phototransistor, LDR (slow), photomultiplier (single photons), CCD/CMOS.
- **Strain and force**: strain gauge (ΔR/R = G × strain, G ≈ 2), load cell, piezoelectric.
- **Position and motion**: potentiometer, LVDT, optical encoder, accelerometer (MEMS), Hall sensor (magnetic field).
- **Pressure**: piezoresistive diaphragm, capacitive gauge.
H: Bridges and conditioning
P: Small resistance changes are measured in a Wheatstone bridge: balanced, the output is zero, and a change ΔR gives an output ∝ ΔR, while temperature effects on matching gauges cancel.
X: A strain gauge (G = 2.0, R = 120 Ω) sees strain 5 × 10^{-4}. Find ΔR.
> ΔR/R = G × strain = 1.0 × 10^{-3}
> ΔR = 0.12 Ω: tiny, hence the bridge and amplifier
!: Every sensor responds to more than one quantity (a strain gauge also to temperature); design so unwanted sensitivities cancel or are measured.
T: Transducer | A device that converts energy from one form into another.
T: Strain gauge | A sensor whose resistance changes with strain, ΔR/R = G × strain.
T: Wheatstone bridge | A circuit that is balanced at zero output and gives an output ∝ ΔR for small changes.
SUM: A sensor is a transducer that produces a measurable signal from a physical quantity.
SUM: Choosing the sensing principle sets the range, sensitivity and speed of a measurement.
SUM: Every sensor responds to more than one quantity.
EV: established | A sensor is a transducer that produces a measurable signal from a physical quantity.
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: OpenStax, University Physics Volume 2, section 1.2 "Thermometers and Temperature Scales" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/1-2-thermometers-and-temperature-scales
Q: What does a thermocouple measure, physically? | A voltage generated by a temperature difference between junctions of two different metals (the Seebeck effect).
Q: Why are strain gauges used in Wheatstone bridges? | To measure tiny resistance changes sensitively and cancel temperature effects.
M1#physics-u03-24-q1: Which sensor measures magnetic field? | Hall probe | Thermistor | LDR | Strain gauge | The Hall voltage is proportional to B.
M2#physics-u03-24-q2: An NTC thermistor's resistance: | Falls as temperature rises | Rises as temperature rises | Is independent of temperature | Depends only on light | More charge carriers are freed at higher T.
Q: What is a transducer? | A device that converts energy from one form into another.
Q: What is a sensor? | A transducer that produces a measurable signal, usually electrical, from a physical quantity.
Q: Name three temperature sensors. | Thermocouple, thermistor, platinum RTD or infrared pyrometer.
Q: Which light sensor can detect single photons? | The photomultiplier.
Q: What is the strain gauge equation? | ΔR/R = G × strain, with G about 2.
Q: Name two position or motion sensors. | Potentiometer, LVDT, optical encoder, MEMS accelerometer or Hall sensor.
Q: How do pressure sensors usually work? | With a piezoresistive diaphragm or a capacitive gauge.
Q: What is the output of a balanced Wheatstone bridge? | Zero; a change ΔR then gives an output proportional to ΔR.
Q: A strain gauge with G = 2.0 and R = 120 Ω sees strain 5 × 10^{-4}. What is ΔR? | 0.12 Ω.
Q: Why must sensor design account for unwanted sensitivities? | Every sensor responds to more than one quantity, such as a strain gauge to temperature.

## Oscilloscopes and signal generators
S: An oscilloscope displays voltage against time, so you can see waveforms, measure amplitudes, periods and phase, and catch glitches. A signal generator supplies known test waveforms. Together they are the basic tools of electronic measurement.
LV: Year 1 · Application
O: Use the vertical scale and timebase to read amplitude and period
O: Calculate frequency, rms voltage and phase difference from a trace
O: Explain triggering, coupling and ×10 probes
PRE: Data acquisition systems
H: Using an oscilloscope
- Vertical scale (V/div) and timebase (s/div): read amplitude and period from divisions.
- **Triggering** fixes the waveform on screen by starting each sweep at the same point (level and slope).
- **Coupling**: DC shows everything; AC blocks the DC level; ground shows the zero line.
- **Probes**: ×10 probes reduce loading (10 MΩ, low capacitance) but divide the signal by 10; compensate them with the calibrator square wave.
- Digital scopes: sample rate and bandwidth limit what you see; use cursors and automatic measurements.
H: Measurements
E: f = 1/T; V_{rms} = V_{0}/√2 for a sine
- Phase difference: Δφ = 360° × Δt/T, or from a Lissajous figure in XY mode.
H: Signal generators
- Sine, square, triangle, pulse, sweeps and arbitrary waveforms; set frequency, amplitude, offset.
- Output impedance (often 50 Ω) affects the voltage delivered to low-impedance loads.
X: A sine wave spans 6 divisions peak to peak at 0.5 V/div, and one cycle spans 4 divisions at 2 ms/div.
> V_{pp} = 3.0 V ⇒ V_{0} = 1.5 V, V_{rms} = 1.06 V
> T = 8 ms ⇒ f = 125 Hz
D: phys-u03-oscilloscope-trace
!: A scope's bandwidth must be well above the signal frequency (rule of thumb 5×), or fast edges look rounded and amplitudes read low.
T: Timebase | The horizontal scale of an oscilloscope in s/div.
T: Triggering | Starting each sweep at the same point so the waveform stays fixed on screen.
SUM: An oscilloscope displays voltage against time.
SUM: A signal generator supplies known test waveforms.
SUM: A scope's bandwidth must be well above the signal frequency, about 5×.
EV: established | An oscilloscope displays voltage against time.
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: Leo W.R., Techniques for Nuclear and Particle Physics Experiments, 2nd edition, Springer | secondary | 1994
Q: What does triggering do on an oscilloscope? | Starts each sweep at the same point on the waveform so the display is stable.
Q: How do you measure phase difference on a scope? | Δφ = 360° × (time shift)/(period).
M1#physics-u03-25-q1: A trace has period 5 divisions at 0.1 ms/div. The frequency is: | 2 kHz | 500 Hz | 20 kHz | 200 Hz | T = 0.5 ms.
M2#physics-u03-25-q2: Why use a ×10 probe? | It loads the circuit less | It amplifies the signal | It removes noise | It increases the timebase | Higher input impedance and lower capacitance disturb the circuit less.
Q: What does an oscilloscope display? | Voltage against time.
Q: What do the vertical scale and timebase settings of a scope control? | Volts per division and seconds per division.
Q: What does AC coupling do on an oscilloscope? | Blocks the DC level so only the varying part is shown.
Q: What is the ground coupling setting used for? | To show the zero line.
Q: How are ×10 probes compensated? | Using the scope's calibrator square wave.
Q: What is the rms voltage of a sine wave? | V_{rms} = V_{0}/√2.
Q: How else can phase difference be measured on a scope? | From a Lissajous figure in XY mode.
Q: Why does a signal generator's output impedance matter? | Often 50 Ω, it affects the voltage delivered to low-impedance loads.
Q: A sine spans 6 divisions peak to peak at 0.5 V/div. What is its rms voltage? | V_{0} = 1.5 V, so V_{rms} ≈ 1.06 V.
Q: How much higher than the signal frequency should a scope's bandwidth be? | About 5 times, or edges look rounded and amplitudes read low.

## Lock-in amplifiers
S: A lock-in amplifier extracts a tiny signal buried in noise by modulating it at a known frequency and detecting only what varies at exactly that frequency and phase. It can recover signals thousands of times smaller than the noise.
LV: Year 1 · Application
O: Explain how phase-sensitive detection extracts a modulated signal
O: Describe why a lock-in escapes 1/f noise and drift
O: Estimate how noise scales with √bandwidth when the bandwidth is reduced
PRE: Signal-to-noise ratio
H: How it works
- Modulate the signal (chop a light beam, modulate a current) at reference frequency f_{r}.
- Multiply the detector output by a reference sine at f_{r} (phase-sensitive detection).
- The product contains a DC term ∝ signal amplitude × cos(phase difference), plus terms at other frequencies.
- A low-pass filter with time constant τ keeps the DC term and rejects everything else; the effective bandwidth is ~1/(4τ).
E: V_{out} ∝ V_{s} cos φ (X); with two references 90° apart, R = √(X^{2} + Y^{2}), φ = arctan(Y/X)
H: Why it helps
- Shifts the measurement away from DC, escaping 1/f noise and drift.
- The tiny bandwidth rejects nearly all white noise.
- Gives amplitude and phase, useful for impedance and time-delay measurements.
X: A 1 nV signal sits in 1 μV of broadband noise (over 100 kHz). Using a 1 Hz bandwidth:
> Noise scales with √bandwidth: 1 μV × √(1/10^{5}) ≈ 3 nV
> Longer τ (0.01 Hz) gives ~0.3 nV: the signal emerges
!: A longer time constant means a slower response; wait about 5τ after any change before reading.
T: Phase-sensitive detection | Multiplying the detector output by a reference sine at f_{r} to pick out the signal at that frequency.
T: Reference frequency | The frequency f_{r} at which the signal is modulated.
SUM: A lock-in detects only what varies at exactly the reference frequency and phase.
SUM: Noise scales with √bandwidth, so a tiny bandwidth rejects nearly all white noise.
SUM: A longer time constant means a slower response; wait about 5τ.
EV: established | A lock-in detects only what varies at exactly the reference frequency and phase.
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: Leo W.R., Techniques for Nuclear and Particle Physics Experiments, 2nd edition, Springer | secondary | 1994
Q: What does a lock-in amplifier detect? | Only the component of a signal at the reference frequency and phase.
Q: Why modulate a signal before lock-in detection? | To move it away from DC where 1/f noise and drift are worst.
M1#physics-u03-26-q1: Increasing the lock-in time constant: | Reduces noise but slows the response | Increases noise | Speeds up the response | Changes the reference frequency | Narrower bandwidth, slower settling.
M2#physics-u03-26-q2: X = 3 μV and Y = 4 μV. The signal amplitude is: | 5 μV | 7 μV | 1 μV | 12 μV | R = √(X^{2} + Y^{2}).
Q: What is a lock-in amplifier? | A device that extracts a tiny signal from noise by detecting only what varies at a known frequency and phase.
Q: How can a signal be modulated for lock-in detection? | By chopping a light beam or modulating a current at the reference frequency.
Q: What is phase-sensitive detection? | Multiplying the detector output by a reference sine at the reference frequency.
Q: What does the low-pass filter do in a lock-in amplifier? | Keeps the DC term proportional to the signal and rejects everything else.
Q: What is the effective bandwidth of a lock-in with time constant τ? | About 1/(4τ).
Q: How are amplitude and phase found using two references 90° apart? | R = √(X^{2} + Y^{2}) and φ = arctan(Y/X).
Q: Why does a narrow bandwidth help a lock-in? | It rejects nearly all white noise.
Q: How does noise scale with bandwidth? | With the square root of the bandwidth.
Q: How long should you wait after a change before reading a lock-in? | About 5 time constants.
Q: What extra information does a lock-in give that helps impedance measurements? | The phase as well as the amplitude.

## Vacuum systems
S: Many experiments need low pressure: to let particles travel without collisions, to keep surfaces clean, or to insulate thermally. Vacuum technology combines pumps, gauges and clean materials to reach pressures from 10^{2} down to 10^{-11} Pa.
LV: Year 1 · Foundation
O: Describe the pressure ranges, pumps and gauges of vacuum systems
O: Calculate the mean free path at a given pressure
O: Explain why outgassing limits pressure and UHV systems are baked
PRE: Experimental design
H: Ranges and the mean free path
- Rough (10^{5}–10^{2} Pa), medium (10^{2}–10^{-1} Pa), high (10^{-1}–10^{-5} Pa), ultra-high (< 10^{-5} Pa).
E: λ = k_{B}T/(√2 πd^{2}p) :: mean free path; for air at room temperature λ ≈ 7 mm/(p in Pa)
H: Pumps and gauges
- Pumps: rotary vane or scroll (rough), turbomolecular and diffusion (high vacuum, need a backing pump), ion and cryopumps, getters (UHV).
- Gauges: Pirani (thermal conductivity, rough), capacitance manometer (accurate, rough to medium), ionisation gauges (high vacuum).
H: Practice
- Outgassing from surfaces limits pressure; UHV systems are baked at 150–250 °C.
- Use metal seals (Conflat) for UHV; avoid fingerprints and plastics.
- Leaks are found with helium leak detectors.
X: What is the mean free path at 10^{-4} Pa?
> λ ≈ 7 mm/10^{-4} = 70 m
> Molecules cross a chamber without colliding: "molecular flow"
!: Venting a turbopump at full speed or exposing it to atmosphere can wreck it; follow the venting procedure.
T: Mean free path | The average distance between collisions; for air at room temperature λ ≈ 7 mm/(p in Pa).
T: Outgassing | Release of gas from surfaces, which limits the pressure reached.
T: Molecular flow | When molecules cross a chamber without colliding.
SUM: Vacuum lets particles travel without collisions, keeps surfaces clean or insulates thermally.
SUM: Turbomolecular and diffusion pumps need a backing pump.
SUM: Follow the venting procedure to avoid wrecking a turbopump.
EV: established | Vacuum lets particles travel without collisions, keeps surfaces clean or insulates thermally.
SRC: OpenStax, University Physics Volume 2, section 2.2 "Pressure, Temperature, and RMS Speed" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: Why is UHV needed for surface science? | At 10^{-4} Pa a surface is covered by a monolayer of gas in about a second; UHV keeps it clean for hours.
Q: What limits the ultimate pressure in a sealed vacuum chamber? | Outgassing from surfaces (and leaks and permeation).
M1#physics-u03-27-q1: Which pump needs a backing pump? | Turbomolecular | Rotary vane | Scroll | None of these | Turbopumps can't exhaust to atmosphere.
M2#physics-u03-27-q2: The mean free path is inversely proportional to: | Pressure | Temperature | Chamber size | Pump speed | λ ∝ T/p.
Q: Give three reasons experiments need a vacuum. | To let particles travel without collisions, keep surfaces clean, or insulate thermally.
Q: What pressure counts as ultra-high vacuum? | Below 10^{-5} Pa.
Q: What is the mean free path of air at room temperature? | About 7 mm divided by the pressure in pascals.
Q: Name two pumps for rough vacuum. | Rotary vane and scroll pumps.
Q: Name two pumps used for ultra-high vacuum. | Ion pumps, cryopumps or getters.
Q: How does a Pirani gauge work? | It measures pressure through the gas's thermal conductivity, for rough vacuum.
Q: Which gauge measures high vacuum? | An ionisation gauge.
Q: Why are UHV systems baked at 150 to 250 °C? | To drive off gas from surfaces, since outgassing limits the pressure.
Q: How are vacuum leaks found? | With helium leak detectors.
Q: What is molecular flow? | When the mean free path exceeds the chamber size, so molecules cross without colliding.

## Cryogenic measurement
S: Cryogenics studies matter at very low temperatures, where superconductivity, superfluidity and quantum effects appear and thermal noise falls. Measuring there demands special coolants, refrigerators and thermometers.
LV: Year 1 · Foundation
O: Describe how liquid nitrogen, helium and dilution refrigerators reach low temperatures
O: Identify heat leaks and practical problems in cryogenic measurement
O: Explain why superconducting qubits need about 10 mK
PRE: Vacuum systems
H: Reaching low temperatures
- Liquid nitrogen: 77 K. Liquid helium-4: 4.2 K, pumped to ~1.5 K.
- Helium-3 systems: ~0.3 K. Dilution refrigerators (³He–⁴He mixtures): ~10 mK, used for superconducting qubits.
- Adiabatic demagnetisation: below 1 mK.
- Pulse-tube cryocoolers reach ~3 K without liquid helium.
H: Thermometry
- Silicon diodes and platinum resistors down to tens of K; ruthenium oxide and germanium resistors below 1 K.
- Primary thermometers rely on physics (noise thermometry, Coulomb blockade, ³He melting curve).
H: Practical problems
- Heat leaks: radiation (use shields), conduction along wires (thin, low-conductivity leads, thermal anchoring), and vibration.
- Measurement currents must be tiny to avoid self-heating.
- Materials change: metals contract, insulators become brittle, specific heats fall towards zero.
X: Why do superconducting quantum computers run at ~10 mK?
> Qubit transitions are ~5 GHz: hf ≈ 3.3 × 10^{-24} J
> k_{B}T at 10 mK ≈ 1.4 × 10^{-25} J ≪ hf, so thermal excitation is negligible
!: Liquid nitrogen and helium boil to large gas volumes; in a closed room they can displace oxygen. Use oxygen monitors and ventilation.
T: Dilution refrigerator | A refrigerator using ³He–⁴He mixtures to reach about 10 mK.
T: Self-heating | Warming of a sample or thermometer by the measurement current.
SUM: At very low temperatures superconductivity, superfluidity and quantum effects appear and thermal noise falls.
SUM: Heat leaks come from radiation, conduction along wires and vibration.
SUM: Liquid nitrogen and helium can displace oxygen in a closed room.
EV: established | At very low temperatures superconductivity, superfluidity and quantum effects appear and thermal noise falls.
SRC: OpenStax, University Physics Volume 3, section 9.8 "Superconductivity" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/9-8-superconductivity
SRC: Kittel C., Introduction to Solid State Physics, 8th edition, Wiley | secondary | 2005
Q: What temperature does a dilution refrigerator reach? | About 10 mK.
Q: Why must thermometer currents be small at millikelvin temperatures? | Self-heating would raise the sensor's temperature above that of the sample.
M1#physics-u03-28-q1: The boiling point of liquid nitrogen is: | 77 K | 4.2 K | 273 K | 20 K | At 1 atm.
M2#physics-u03-28-q2: Why are heat capacities tiny at very low T? | Few vibrational and electronic modes are excited | Matter effectively becomes massless near 0 K | Atoms stop moving entirely, even quantum mechanically | Heat flows faster, so less of it is stored | Debye T^{3} law and electronic ∝ T contributions vanish as T → 0.
Q: What is cryogenics? | The study of matter at very low temperatures, where superconductivity, superfluidity and quantum effects appear.
Q: What is the boiling point of liquid helium-4? | 4.2 K, which can be pumped to about 1.5 K.
Q: What temperature do helium-3 systems reach? | About 0.3 K.
Q: Which technique reaches below 1 mK? | Adiabatic demagnetisation.
Q: What is a pulse-tube cryocooler? | A cooler that reaches about 3 K without liquid helium.
Q: What is a primary thermometer? | One that relies on physics, such as noise thermometry, Coulomb blockade or the ³He melting curve.
Q: Name three sources of heat leak in cryogenic experiments. | Radiation, conduction along wires, and vibration.
Q: How are heat leaks along wires reduced? | Using thin, low-conductivity leads with thermal anchoring.
Q: Why do superconducting qubits need about 10 mK? | k_{B}T must be much less than the qubit energy hf, so thermal excitation is negligible.
Q: What safety hazard do liquid nitrogen and helium pose in a closed room? | They boil into large gas volumes that can displace oxygen.

## High-voltage and high-current safety
S: Electricity becomes dangerous through current passing through the body, burns, arcs, fire and stored energy. Laboratory safety relies on assessing the risks, designing them out, and following procedures every time.
LV: Year 1 · Foundation
O: Describe the hazards of current through the body, stored energy, arcs and inductive circuits
O: Calculate the energy stored in a charged capacitor
O: Outline controls such as isolation, earthing, RCDs and lock-out
PRE: Experimental design
H: Hazards
- Current through the chest: ~10 mA can prevent letting go; ~50–100 mA AC can cause ventricular fibrillation.
- Body resistance drops from ~100 kΩ (dry skin) to ~1 kΩ (wet or broken skin); I = V/R.
- Capacitors store energy E = ½CV^{2} long after switch-off.
- High currents cause heating and arcing; arcs produce intense UV, molten metal and blast.
- Inductive circuits produce large voltages when interrupted (V = L dI/dt).
H: Controls
- Eliminate or reduce: use the lowest voltage that works; enclose and interlock.
- Isolation, earthing and residual current devices (RCDs trip at ~30 mA imbalance).
- Fuses and breakers sized to protect wiring.
- Discharge and earth capacitors with a shorting stick before touching; lock-out/tag-out of power.
- One hand rule; never work alone on live high-voltage equipment; trained people only.
X: A 100 μF capacitor is charged to 400 V. How much energy does it store?
> E = ½ × 100 × 10^{-6} × 400^{2} = 8 J
> Enough to deliver a dangerous shock and to weld a screwdriver tip
!: "Switched off" isn't "safe": capacitors, batteries and induced voltages can remain. Test before touching.
T: RCD | Residual current device, which trips at about 30 mA imbalance.
T: Lock-out/tag-out | Isolating and labelling power so it cannot be switched on during work.
SUM: Electricity is dangerous through current through the body, burns, arcs, fire and stored energy.
SUM: Capacitors store energy E = ½CV^{2} long after switch-off.
SUM: Switched off isn't safe: test before touching.
EV: established | Electricity is dangerous through current through the body, burns, arcs, fire and stored energy.
SRC: OpenStax, College Physics 2e, section 20.6 "Electric Hazards and the Human Body" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/20-6-electric-hazards-and-the-human-body
SRC: OpenStax, University Physics Volume 2, section 10.6 "Household Wiring and Electrical Safety" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-6-household-wiring-and-electrical-safety
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
Q: Why is wet skin more dangerous? | It lowers body resistance, so the same voltage drives a larger current.
Q: What does an RCD detect? | An imbalance between live and neutral currents, indicating leakage (e.g. through a person).
M1#physics-u03-29-q1: Which hazard remains after unplugging equipment? | Charged capacitors | Live mains current | Earth-fault currents | Blown fuse links | Capacitors can hold charge.
M2#physics-u03-29-q2: Approximately what AC current through the chest can cause fibrillation? | 50–100 mA | 1 μA | 1 mA | 10 A only | Tens of milliamps are lethal.
Q: Roughly what current through the chest can prevent you letting go? | About 10 mA.
Q: How does body resistance change from dry to wet skin? | From about 100 kΩ to about 1 kΩ.
Q: Why can a capacitor be dangerous after switch-off? | It stores energy E = ½CV^{2} long after the supply is removed.
Q: Why are inductive circuits dangerous when interrupted? | They produce large voltages, V = L dI/dt.
Q: What hazards do arcs produce? | Intense UV, molten metal and blast.
Q: At what current imbalance do RCDs typically trip? | About 30 mA.
Q: How should a capacitor be made safe before touching? | Discharge and earth it with a shorting stick.
Q: What is lock-out/tag-out? | Locking and labelling power off so it can't be switched on while someone works on equipment.
Q: How much energy does a 100 μF capacitor at 400 V store? | 8 J.
Q: What is the first control for electrical hazards? | Eliminate or reduce them, using the lowest voltage that works.

## Laboratory notebooks and reproducibility
S: A lab notebook is the permanent, dated record of what you did, saw and thought. It makes your work reproducible, defends priority and integrity, and saves you when results need rechecking months later.
LV: Year 1 · Foundation
O: Describe what to record in a lab notebook
O: Explain why raw data and the original record must never be discarded
PRE: Repeatability and reproducibility
H: What to record
- Date, aims, apparatus (with serial numbers and settings), diagrams.
- Raw data as taken, with units and uncertainties; never only processed data.
- Calibrations, environmental conditions, problems and changes of plan.
- Analysis steps, file names and software versions for electronic data.
- Thoughts, ideas and conclusions, clearly marked.
H: Good practice
- Bound book or a managed electronic notebook; ink; no erasing: cross out with a single line so the original stays legible.
- Write it at the time, not from memory.
- Someone else should be able to repeat your experiment from it.
- Link to stored data with stable names; back them up.
X: You notice the room temperature rose 3 °C during a resistance measurement.
> Record it, with times
> Later this explains a drift in the data, and you can correct it with the temperature coefficient
!: Rewriting a "neat copy" of results and discarding the original record destroys evidence and can hide mistakes or invite suspicion.
T: Lab notebook | The permanent, dated record of what you did, saw and thought.
T: Raw data | Data as taken, with units and uncertainties, recorded before any processing.
SUM: A lab notebook makes your work reproducible and defends priority and integrity.
SUM: Write it at the time, not from memory, and cross out with a single line rather than erasing.
SUM: Someone else should be able to repeat your experiment from it.
EV: established | A lab notebook makes your work reproducible and defends priority and integrity.
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: Why should raw data, not just processed results, be recorded? | So the analysis can be checked and redone if a mistake or better method is found.
Q: How should mistakes in a lab notebook be corrected? | Strike through with a single line so the original remains readable, and write the correction.
M1#physics-u03-30-q1: Which is good notebook practice? | Recording conditions and problems as they happen | Writing up only successful runs | Using pencil for easy corrections | Copying data neatly at the end of the week | Contemporaneous, complete records.
M2#physics-u03-30-q2: For electronic data, the notebook should record: | File names, locations and software versions | Nothing more, since the files themselves are enough | Only the final graph and its fitted parameters | The computer's brand and the date of purchase | Links make the analysis reproducible.
Q: What is a lab notebook? | The permanent, dated record of what you did, saw and thought.
Q: Give three reasons to keep a good lab notebook. | It makes work reproducible, defends priority and integrity, and helps recheck results later.
Q: What should be recorded about the apparatus? | Its details, with serial numbers and settings, plus diagrams.
Q: Should a notebook be written at the time or from memory later? | At the time.
Q: What should electronic data entries in a notebook include? | File names, analysis steps and software versions.
Q: What should a notebook be written in? | Ink, in a bound book or a managed electronic notebook.
Q: What test shows a notebook is complete enough? | Someone else should be able to repeat your experiment from it.
Q: Why record that the room warmed by 3 °C? | It can later explain drift and allow correction with the temperature coefficient.
Q: Why is rewriting a neat copy and discarding the original bad practice? | It destroys evidence, can hide mistakes and invites suspicion.
Q: How should thoughts and conclusions appear in a notebook? | Clearly marked, separate from the raw observations.

## Experimental validation of physical models
S: A model is validated when its predictions agree with independent measurements within uncertainties across its claimed range. Validation includes testing assumptions, limiting cases, and predictions the model wasn't tuned to fit.
LV: Year 1 · Evaluation
O: Outline the steps to validate a model against independent measurements
O: Evaluate a disagreement between model and experiment
O: Explain why a model must predict data it wasn't tuned on
PRE: Residual analysis
H: Steps
- State the model, its assumptions and its domain of validity.
- Derive testable predictions with uncertainties (including parameter uncertainties).
- Measure with independently calibrated apparatus; quantify experimental uncertainties.
- Compare quantitatively: residuals, χ^{2}, normalised differences.
- Test outside the fitting data (cross-validation), and at extremes where assumptions may fail.
H: Interpreting disagreement
- Check the experiment for systematic errors first.
- Check the model's assumptions (is friction really negligible?).
- A persistent, reproducible disagreement may be new physics: Mercury's perihelion, the black-body spectrum, the muon g − 2 anomaly.
X: Validating the damped pendulum model x = A e^{−γt} cos ωt.
> Fit γ and ω from one run
> Predict the amplitude after 100 s for a different starting amplitude; measure it
> Agreement within uncertainty supports the model; amplitude-dependent γ would show air drag ∝ v^{2} matters
D: phys-u03-damped-model
!: A model that fits the data it was tuned on hasn't been validated; it has to predict data it hasn't seen.
T: Validated | A model is validated when its predictions agree with independent measurements within uncertainties across its range.
T: Cross-validation | Testing a model outside the data used to fit it.
SUM: Validation tests assumptions, limiting cases and predictions the model wasn't tuned to fit.
SUM: Check the experiment for systematic errors first, then the model's assumptions.
SUM: A persistent, reproducible disagreement may be new physics.
EV: established | Validation tests assumptions, limiting cases and predictions the model wasn't tuned to fit.
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What is cross-validation? | Testing a model on data that weren't used to fit its parameters.
Q: What should you check first when model and experiment disagree? | Systematic errors in the experiment, then the model's assumptions.
M1#physics-u03-31-q1: Which result best validates a model? | It correctly predicts a new, independent measurement | It fits the data that it was tuned on very closely | It has many adjustable parameters for flexibility | It's mathematically elegant and simple to state | Predictive success on unseen data.
M2#physics-u03-31-q2: A model works at low speeds but fails at high speeds. This shows: | Its domain of validity is limited | It's useless and must be discarded | The experiment must have been wrong | Physics itself is inconsistent | Models are valid within a range of conditions.
Q: When is a model validated? | When its predictions agree with independent measurements within uncertainties across its claimed range.
Q: What should be stated first when validating a model? | The model, its assumptions and its domain of validity.
Q: Why must predictions include parameter uncertainties? | So the comparison with data is quantitative and fair.
Q: Name two quantitative ways to compare model and data. | Residuals, χ^{2} or normalised differences.
Q: Why test a model at extremes? | Its assumptions may fail there.
Q: Give an example where a persistent disagreement revealed new physics. | Mercury's perihelion, the black-body spectrum or the muon g − 2 anomaly.
Q: How is the damped pendulum model tested beyond its fitting run? | Predict the amplitude after 100 s for a different starting amplitude, then measure it.
Q: What would an amplitude-dependent damping constant in a pendulum suggest? | Air drag proportional to v^{2} matters.
Q: What might a persistent, reproducible disagreement between model and experiment mean? | Possibly new physics, once systematic errors and assumptions are ruled out.
Q: Why isn't fitting the tuning data enough to validate a model? | A model must predict data it hasn't seen.
`;
