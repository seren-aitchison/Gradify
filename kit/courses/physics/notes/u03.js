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
Q: What is traceability? | An unbroken chain of calibrations linking a measurement back to national standards and the SI.
Q: What is a zero error? | A non-zero reading when the true value is zero; it offsets every reading.
M1#physics-u03-01-q1: Which instrument has the best resolution for a 5 mm wire diameter? | Micrometer screw gauge | Metre rule | Vernier caliper | Tape measure | A micrometer resolves 0.01 mm.
M2#physics-u03-01-q2: A voltmeter with low internal resistance connected across a high-resistance component will: | Read low, because it draws current and changes the circuit | Read high | Read correctly | Be damaged | Loading: the meter in parallel lowers the effective resistance.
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
EXAM2#physics-u03-01-e1@1: Define the range, resolution and sensitivity of an instrument. | 3 | The range is the span the instrument can measure. The resolution is the smallest change it can show. The sensitivity is the output change per input change. | Range is the span it can measure ; Resolution is the smallest change it can show ; Sensitivity is the output change per input change | Confusing resolution with sensitivity ; Describing range as the largest reading only, rather than the span it can measure
EXAM2#physics-u03-01-e2@2: Calculate the true temperature when a thermometer reads 60.0 °C, if it reads 2.0 °C in melting ice and 97.0 °C in boiling water at 1 atm. | 3 | The scale factor is 100/(97.0 − 2.0) = 1.0526. Correct for the zero error by subtracting 2.0 from the reading, then multiply by the scale factor: T = (60.0 − 2.0) × 1.0526 = 61.05, so the true temperature is 61.1 °C. | Calculates the scale factor (100/95 = 1.0526) ; Subtracts the zero error from the reading before multiplying by the scale factor ; True temperature (61.1 °C) | Forgetting to subtract the zero error before scaling ; Dividing by 100 instead of the measured span of 95.0
EXAM3#physics-u03-01-e3@3: Explain how traceability links the reading of a laboratory thermometer back to the SI. | 3 | Calibration compares the thermometer's readings with a trusted standard, the lab reference. The lab reference is itself calibrated against a national lab such as NPL or NIST, whose standards realise the SI definition. So there is an unbroken chain from your thermometer to the SI, which means its readings mean what they claim. | Calibration compares readings with a trusted standard (the lab reference) ; The lab reference is calibrated against a national lab (NPL, NIST) which realises the SI definition ; → So there is an unbroken chain to the SI, so readings mean what they claim | Naming the national lab without describing the chain of calibrations ; Not linking the unbroken chain to why the readings can be trusted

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
EXAM2#physics-u03-02-e1@1: Describe the dartboard picture of a set of readings that are precise but inaccurate, and name the type of error that causes it. | 2 | The readings form a tight cluster off-centre. This is caused by a systematic error. | Tight cluster off-centre ; Caused by a systematic error | Describing a wide scatter, which shows imprecision ; Naming random error, which gives scatter, not an offset
EXAM2#physics-u03-02-e2@3: State the resolution uncertainty of a reading from an analogue instrument and from a digital instrument. | 2 | For an analogue instrument it is plus or minus half the smallest division. For a digital instrument it is plus or minus 1 in the last digit. | Analogue: ± half the smallest division ; Digital: ± 1 in the last digit | Giving a whole division for an analogue scale ; Mixing up the two rules
EXAM3#physics-u03-02-e3@1,2: Explain why averaging a thousand readings from a miscalibrated instrument gives a result that is precise but not accurate, and describe how its accuracy could be improved. | 4 | Repeating and averaging improves precision, so the mean is very precise. But the miscalibrated instrument shifts every reading, so the result is far from the true value, a very precise wrong answer. Accuracy is improved by calibrating the instrument and removing systematic errors, or by comparing methods. | Repeating and averaging improves precision ; → The miscalibrated instrument gives a very precise wrong answer, far from the true value ; Calibrate the instrument to improve accuracy ; Remove systematic errors or compare methods | Saying more repeats will make the answer accurate ; Not linking the miscalibration to the result being far from the true value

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
Q: How can a graph reveal a systematic error? | A straight line that should pass through the origin has a non-zero intercept.
Q: Why doesn't averaging remove systematic error? | Every reading is shifted the same way, so the mean is shifted too.
M1#physics-u03-03-q1: Parallax from always reading a scale from above is: | Systematic | Random | A resolution limit | Not an error | A consistent viewing angle shifts all readings the same way.
M2#physics-u03-03-q2: Reaction time when hand-timing a pendulum causes mostly: | Random error (plus some systematic delay) | Only systematic error | No error over many swings | A zero error | Reaction times vary, scattering readings; timing many swings reduces their effect.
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
EXAM2#physics-u03-03-e1@1: Give two causes of random errors and two causes of systematic errors. | 4 | Random errors are caused by reaction time and by electrical noise. Systematic errors are caused by a zero error and by parallax at a fixed angle. | Random: reaction time ; Random: electrical noise (or reading judgement, fluctuating conditions) ; Systematic: zero error (or calibration error) ; Systematic: parallax at a fixed angle (or heat loss in calorimetry) | Giving parallax without saying the angle is fixed ; Giving "human error" instead of a specific cause
EXAM2#physics-u03-03-e2@2: Explain why taking more repeats reduces random error but not systematic error. | 3 | Random errors scatter readings unpredictably either side of the true value, so averaging repeats reduces them, in proportion to 1/√n. Systematic errors shift all readings the same way, so they don't show up as scatter and averaging doesn't help. | Random errors scatter readings either side of the true value ; → So averaging repeats reduces random error ; Systematic errors shift all readings the same way, so averaging doesn't help | Saying repeats remove all errors ; Not linking the scatter either side of the true value to why averaging works
EXAM3#physics-u03-03-e3@3: Explain what it suggests when a graph of extension against load for a spring is a straight line that crosses the extension axis at 4 mm. | 3 | Hooke's law predicts a line through the origin. A constant 4 mm offset is a systematic zero error, perhaps from measuring length from the wrong point. The gradient (stiffness) is unaffected. | Hooke's law predicts a line through the origin ; → So the constant offset is a systematic zero error ; The gradient (stiffness) is unaffected | Calling the offset a random error ; Saying the stiffness found from the gradient is wrong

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
EXAM2#physics-u03-04-e1@1: Compare Type A and Type B evaluations of uncertainty. | 3 | A Type A uncertainty is evaluated statistically from repeated readings, as the standard error of the mean. A Type B uncertainty is evaluated by other means, such as resolution, calibration certificates or manufacturer specs. Both are expressed as standard uncertainties and combined in quadrature. | Type A is evaluated statistically from repeated readings (standard error of the mean) ; Type B is evaluated by other means such as resolution, calibration certificates or manufacturer specs ; Both are expressed as standard uncertainties and combined in quadrature | Saying Type B is less important than Type A ; Describing Type A as random and Type B as systematic without saying how each is evaluated
EXAM3#physics-u03-04-e2@2: Calculate the combined standard uncertainty and the expanded uncertainty (k = 2) for a digital caliper of resolution 0.01 mm that reads 18.62 mm, when repeats give a standard error of 0.03 mm. | 4 | The half-width of the digital display is a = 0.005 mm, so the resolution gives uB = a/√3 = 0.005/√3 = 0.003 mm. Combine the standard uncertainties in quadrature: uc = √(0.03² + 0.003²) = 0.030 mm, the combined standard uncertainty. The expanded uncertainty is U = k uc = 2 × 0.030 = 0.06 mm. | Resolution uncertainty from the half-width of the digital display (0.005/√3 = 0.003 mm) ; Combines the standard uncertainties in quadrature ; Combined standard uncertainty (0.030 mm) ; Expanded uncertainty U = k uc (0.06 mm) | Adding the uncertainties directly instead of in quadrature ; Using the full resolution 0.01 mm instead of the half-width
EXAM2#physics-u03-04-e3@3: Explain the difference between error and uncertainty. | 2 | Error is the unknown difference from the true value. Uncertainty is your estimate of how big the error could be, so they aren't the same thing. | Error is the (unknown) difference from the true value ; Uncertainty is your estimate of how big it could be | Using the two words as if they mean the same thing ; Saying the error can be known exactly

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
EXAM2#physics-u03-05-e1@1: Calculate the relative uncertainty and the percentage uncertainty of a length of 4.0 ± 0.2 cm. | 2 | The relative uncertainty is the absolute uncertainty divided by the value, Δx/x = 0.2/4.0 = 0.02 × 2.5 = 0.05. The percentage uncertainty is 100 Δx/x = 5%. | Relative uncertainty is the absolute uncertainty divided by the value (0.05) ; Percentage uncertainty (5%) | Dividing the value by the uncertainty ; Giving the relative uncertainty with a unit, when it is dimensionless
EXAM2#physics-u03-05-e2@2: State which kind of uncertainty is combined when quantities are added and when they are multiplied. | 2 | When adding or subtracting, combine absolute uncertainties. When multiplying, dividing or using powers, combine relative uncertainties. | Adding or subtracting: combine absolute uncertainties ; Multiplying or dividing: combine relative uncertainties | Combining percentage uncertainties for a sum ; Reversing the two rules
EXAM3#physics-u03-05-e3@3: Explain why subtracting two lengths, 50.0 ± 0.2 cm and 48.0 ± 0.2 cm, gives a difference with a much larger relative uncertainty than either length. | 3 | The difference of the lengths is only 2.0 cm. Subtracting combines the absolute uncertainties, √(0.2² + 0.2²) = 0.3 cm, which is bigger than either uncertainty, not smaller. So subtracting nearly equal numbers inflates the relative uncertainty enormously, from 0.4% to 14%. | Difference of the lengths (2.0 cm) ; Subtracting combines absolute uncertainties (0.3 cm) ; → So subtracting nearly equal numbers inflates the relative uncertainty (from 0.4% to 14%) | Subtracting the uncertainties to give zero ; Not linking the small difference to the large relative uncertainty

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
Q: How many significant figures should an uncertainty usually have? | One (or two if its first digit is 1 or 2).
Q: How do you choose the decimal places of the value? | Match the last decimal place of the rounded uncertainty.
M1#physics-u03-06-q1: A result is 127.452 ± 3.8. How should it be written? | 127 ± 4 | 127.45 ± 3.8 | 130 ± 3.8 | 127.452 ± 4 | Round uncertainty to 4 and value to the units digit.
M2#physics-u03-06-q2: In a results table, length readings should be recorded: | To the instrument's resolution, consistently | To 2 decimal places always | To as many digits as possible | Rounded to whole numbers | Consistency and honesty about resolution matter.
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
EXAM2#physics-u03-06-e1@1: Give the result 3.4721 with uncertainty 0.0386, correctly rounded. | 2 | The uncertainty does not start with 1 or 2, so round the uncertainty to 1 s.f.: 0.04. Round the value to match, to the same decimal place: 3.47 ± 0.04. | Round the uncertainty to 1 s.f. (0.04) ; Round the value to match, to the same decimal place (3.47) | Quoting the value to more decimal places than the uncertainty ; Rounding the uncertainty to 0.039
EXAM2#physics-u03-06-e2@2: Suggest how the result G = 6.67 × 10⁻¹¹ ± 5 × 10⁻¹³ should be written, and why. | 2 | Use scientific notation with the same power for both: (6.67 ± 0.05) × 10⁻¹¹. This makes it clear the value and uncertainty are rounded to the same decimal place. | Use scientific notation with the same power for both ((6.67 ± 0.05) × 10⁻¹¹) ; Value and uncertainty rounded to the same decimal place | Changing the power of the value as well as the uncertainty ; Dropping the power of ten altogether
EXAM3#physics-u03-06-e3@3: Explain why guard digits are kept in a multi-step calculation, and why the final answer is not quoted to all of them. | 3 | In multi-step calculations keep at least one or two extra digits, guard digits, until the end, so that rounding at each step doesn't add error. At the end the significant figures follow the uncertainty, not the calculator. Writing 2.34567 ± 0.2 claims precision you don't have: the trailing digits are noise. | Keep one or two extra digits (guard digits) until the end ; Significant figures follow the uncertainty, not the calculator ; → Quoting all the digits claims precision you don't have, because trailing digits are noise | Rounding at every step ; Not linking extra digits in the answer to claiming precision you don't have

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
Q: What is the uncertainty rule for f = a^{n}? | The relative uncertainty is multiplied by |n|.
Q: Why identify the dominant uncertainty? | Improving the largest contribution is the only effective way to reduce the total.
M1#physics-u03-07-q1: Which variable dominates the uncertainty in g = 4π^{2}l/T^{2} if l has 0.2% and T has 0.5%? | T, contributing 1.0% | l | Both equally | π | T is squared, so its 0.5% doubles.
M2#physics-u03-07-q2: What is the uncertainty in ln(x) for x = 20 ± 1? | 0.05 | 1 | 0.5 | 3.0 | σ = σ_{x}/x = 1/20.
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
EXAM2#physics-u03-07-e1@2: Calculate the percentage uncertainty in the cross-sectional area A = πr² of a wire whose radius is r = 0.50 ± 0.01 mm. | 2 | The relative uncertainty in r is 0.01/0.50 = 2%. For f = aⁿ, σf/f = |n|σa/a, so the relative uncertainty in the area is 2 × 2% = 4%. | Relative uncertainty in r (2%) ; For f = aⁿ the relative uncertainty is multiplied by n (4%) | Giving 2%, forgetting to multiply by the power ; Adding an uncertainty for π
EXAM2#physics-u03-07-e2@1,2: State the rule for combining uncertainties when f = ab, and the assumption it makes about the errors. | 2 | For f = ab, the relative uncertainties add in quadrature: σf/f = √[(σa/a)² + (σb/b)²]. Quadrature addition assumes independent errors. | Relative uncertainties add in quadrature (σf/f = √[(σa/a)² + (σb/b)²]) ; Quadrature addition assumes independent errors | Adding absolute uncertainties for a product ; Not mentioning that the errors must be independent
EXAM3#physics-u03-07-e3@3: Explain which measurement should be improved to reduce the uncertainty in the density ρ = m/(πd³/6) of a sphere with m = 125.0 ± 0.5 g (0.4%) and d = 3.10 ± 0.02 cm (0.65%). | 3 | The relative uncertainty from d³ is 3 × 0.65% = 1.9%, while m contributes 0.4%. The diameter is the dominant source, the largest term in the sum. So the diameter should be measured better, because improving anything else is wasted effort. | The d³ term gives 3 × 0.65% (1.9%) ; The diameter is the dominant source (the largest term) ; → So improve the diameter, improving anything else is wasted effort | Comparing 0.65% with 0.4% without multiplying by the power 3 ; Choosing the mass because its absolute uncertainty is larger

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
Q: How do worst-fit lines give a gradient uncertainty? | Draw the steepest and shallowest lines consistent with the error bars; half their difference estimates Δm.
Q: Why use Student's t for small samples? | The standard deviation is itself uncertain when n is small, widening the interval.
M1#physics-u03-08-q1: Error bars on a graph usually represent: | The uncertainty in each data point | The range of the axes | The best-fit line | The number of repeats | They show each point's uncertainty (state the convention).
M2#physics-u03-08-q2: Two results are 9.78 ± 0.02 and 9.84 ± 0.02. Are they consistent? | Only marginally: they differ by about 2.1 combined standard uncertainties | Yes, comfortably within 1σ | They are identical | Agreement can't be judged without more data | The difference is 0.06 and the combined σ is √(0.02^{2} + 0.02^{2}) = 0.028, so 0.06/0.028 ≈ 2.1σ.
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
EXAM2#physics-u03-08-e1@1: Describe how error bars are used to find the uncertainty in the gradient of a graph. | 3 | Draw error bars on each point. Draw lines of best and worst fit: the steepest and shallowest lines through all bars. The gradient uncertainty from worst lines is about half the difference between the steepest and shallowest gradients. | Draw error bars on each point ; Draw the steepest and shallowest lines through all bars (worst fit) ; Gradient uncertainty from worst lines (Δm ≈ (mmax − mmin)/2) | Drawing worst lines that miss some error bars ; Using the full difference between the gradients rather than half
EXAM2#physics-u03-08-e2@2: Calculate the 95% confidence interval for five readings with mean 8.60 and standard error 0.10, given t = 2.78 for 4 degrees of freedom. | 2 | The confidence interval is the mean ± t × standard error, x̄ ± t σx̄ = 8.60 ± 2.78 × 0.10, so the 95% confidence interval is 8.60 ± 0.28. | Mean ± t × standard error (x̄ ± t σx̄) ; 95% confidence interval (8.60 ± 0.28) | Using t = 1.96 for only five readings ; Multiplying the mean instead of the standard error by t
EXAM3#physics-u03-08-e3@3: Explain what a 95% confidence interval means, and why it is not a 95% probability that this particular interval contains the true value. | 3 | If the experiment were repeated many times, 95% of intervals would contain the true value. So the 95% is a statement about the procedure, not about this particular interval, which means it isn't a 95% probability that this particular interval contains the true value. | If the experiment were repeated many times ; 95% of intervals would contain the true value ; → So it is a statement about the procedure, not this particular interval | Saying there is a 95% chance this interval contains the true value ; Not linking repeated experiments to the meaning of the 95%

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
Q: What is reproducibility? | Agreement of results obtained under changed conditions: different people, equipment, methods or labs.
Q: Why is reproducibility a stronger test than repeatability? | Changing conditions exposes systematic errors that repeat identically in one setup.
M1#physics-u03-09-q1: Repeating a measurement 10 times in one session tests: | Repeatability | Reproducibility | Accuracy | Calibration | Same conditions, same session.
M2#physics-u03-09-q2: Independent labs getting different G values beyond their errors indicates: | Unrecognised systematic errors | G varies with location | Random errors only | The SI is inconsistent | Reproducibility failures point to systematics.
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
EXAM2#physics-u03-09-e1@1: Compare repeatability and reproducibility. | 2 | Repeatability is agreement between results under the same conditions: same person, apparatus, lab and a short time. Reproducibility is agreement under changed conditions: different people, methods or labs. | Repeatability is agreement under the same conditions (same person, apparatus, lab) ; Reproducibility is agreement under changed conditions (different people, methods, labs) | Swapping the two definitions ; Defining both as getting the same result again without saying how conditions differ
EXAM2#physics-u03-09-e2@2: Explain why inter-laboratory comparisons can find systematic errors that repeat trials in one lab cannot. | 3 | Good repeatability doesn't guarantee correctness, because the same systematic error repeats in every trial in one lab. Different labs use different people, methods and apparatus. So comparing labs finds hidden systematic errors, which show up as disagreement between them. | The same systematic error repeats in one lab ; Different labs use different people, methods and apparatus ; → So inter-laboratory comparisons find hidden systematic errors | Saying repeat trials remove systematic errors ; Not linking the change of conditions to revealing hidden errors
EXAM3#physics-u03-09-e3@3: Evaluate what it shows about measurements of G that each lab is repeatable to about 10 ppm, but different labs disagree by about 500 ppm. | 3 | Each lab is repeatable to about 10 ppm, so random error is small. But the labs disagree by about 500 ppm, more than their stated uncertainties, which means there are unidentified systematic errors. This is why G remains the least well-known constant, and why repeatability shouldn't be reported as the total uncertainty. | Each lab is repeatable to about 10 ppm (small random error) ; → Labs disagree by about 500 ppm, so there are unidentified systematic errors ; G remains the least well-known constant ; Repeatability isn't the total uncertainty | Saying the labs are careless or that random errors explain the difference ; Not linking the disagreement to systematic errors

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
Q: What is a blind analysis? | An analysis where the result is hidden until the method is fixed, so expectations can't bias it.
Q: Why measure background count before using a radioactive source? | To subtract it from the source count rate.
M1#physics-u03-10-q1: In measuring how wire resistance varies with length, a controlled variable is: | Temperature of the wire | Length | Resistance | The current reading | Temperature affects resistance, so it must be fixed.
M2#physics-u03-10-q2: Why randomise the order of measurements? | So slow drifts don't correlate with the independent variable | To make data look random | To reduce resolution error | It is required by SI | Randomising breaks the link between drift and the variable.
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
EXAM2#physics-u03-10-e1@2: Calculate the corrected count rate when the background is 30 counts per minute and the count rate with the source is 412 counts per minute. | 2 | Measure the background with the source removed and subtract it from the rate with the source: corrected rate = 412 − 30 = 382 counts per minute. | Subtracts the background from the rate with the source ; Corrected rate (382 counts per minute) | Adding the background ; Leaving the units off
EXAM2#physics-u03-10-e2@1: Describe what is meant by a control run and by randomisation in an experiment. | 2 | A control run is the same setup without the cause, such as no sample or the source removed, to measure the background. Randomisation means varying the order of measurements so slow drifts don't line up with the variable. | Control run: same setup without the cause, to measure background ; Randomisation: vary order of measurements so slow drifts don't line up with the variable | Describing a controlled variable instead of a control run ; Saying randomisation means taking random readings
EXAM3#physics-u03-10-e3@3: Explain how blind analysis stops analysts biasing the result of a large experiment. | 3 | The experiment hides the final result, by adding a secret offset or masking the signal region, until all cuts and corrections are fixed. So the analysts can't see the answer while choosing the analysis, which stops them unconsciously tuning the analysis towards an expected answer. | Hide the final result (add a secret offset, or mask the signal region) ; Until all cuts and corrections are fixed ; → This stops analysts unconsciously tuning the analysis towards an expected answer | Saying the analysts never see the result ; Not linking hiding the result to stopping bias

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
Q: Which variable goes on the x-axis? | The independent variable.
Q: What is a confounding variable? | An uncontrolled factor that changes along with the independent variable and could cause the observed effect.
M1#physics-u03-11-q1: In a light-intensity vs distance experiment, distance is: | Independent | Dependent | Controlled | Confounding | It's set by the experimenter.
M2#physics-u03-11-q2: Why take more readings where a graph curves? | To define the shape accurately where it changes most | To make the graph look smoother | To reduce systematic error | It's a convention without purpose | Curvature needs more points to be resolved.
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
EXAM2#physics-u03-11-e1@1: Identify the independent, dependent and controlled variables when a student investigates how the period of a mass–spring system depends on the mass. | 3 | The independent variable is the mass. The dependent variable is the period. The controlled variables are the same spring, the amplitude and the vertical alignment. | Independent: mass ; Dependent: period ; Controlled: same spring, amplitude (or vertical alignment) | Swapping the independent and dependent variables ; Giving vague controls such as "keep it fair"
EXAM2#physics-u03-11-e2@2: Describe how a student should choose the values of the independent variable in an experiment. | 3 | Use at least 5–6 values across as wide a range as practical, with more points where the graph curves. Repeat each value to estimate scatter. Include values close to zero if theory predicts the origin. | At least 5–6 values across as wide a range as practical ; Repeat each value to estimate scatter ; Include values close to zero if theory predicts the origin (or more points where the graph curves) | Choosing a narrow range ; Not repeating values
EXAM3#physics-u03-11-e3@3: Explain why a correlation between two variables does not show that one causes the other. | 3 | A confounding variable is an uncontrolled factor that varies with the independent variable and could explain the result. Without controlling confounders, a link between two variables doesn't show one causes the other. So correlation isn't causation, and the result can't be attributed to one cause. | A confounding variable is an uncontrolled factor that varies with the independent variable ; It could explain the result ; → So without controlling confounders, correlation isn't causation | Saying correlation is never useful ; Not linking the confounding variable to why the cause is unclear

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
Q: Why estimate uncertainties before doing an experiment? | To find the dominant source and plan where effort will reduce the final uncertainty.
Q: What is a null method? | A method that adjusts a known quantity until a detector reads zero, cancelling many systematic errors (like a Wheatstone bridge).
M1#physics-u03-12-q1: To test T = 2π√(l/g) with a straight-line graph, plot: | T^{2} against l | T against l | T against l^{2} | ln T against l | T^{2} = (4π^{2}/g)l is linear through the origin.
M2#physics-u03-12-q2: What is the main purpose of a pilot run? | To test and refine the method before collecting final data | To obtain the final result quickly | To calibrate the SI | To replace repeats | It catches practical problems early.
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
EXAM2#physics-u03-12-e1@1: Outline the design process for an experiment, from the question to a pilot run. | 4 | State the question and the model being tested. Identify variables, ranges and the measurement method for each. Estimate uncertainties in advance and find the dominant one. Plan controls, repeats, calibration and safety, then do a pilot run to check the method works and refine it. | State the question and the model being tested ; Identify variables, ranges and the measurement method ; Estimate uncertainties in advance and find the dominant one ; Pilot run to check the method works, then refine (plan controls, repeats, calibration, safety) | Leaving out the pilot run ; Deciding what to measure after looking at the data
EXAM3#physics-u03-12-e2@2,3: Calculate how many swings of a pendulum of period about 2.0 s must be timed to make the uncertainty in T 0.4%, if hand timing has an uncertainty of 0.2 s. | 3 | The hand timing uncertainty of 0.2 s must be 0.4% of the total time, so time about 0.2/0.004 = 50 s. Each swing takes about 2.0 s, so time 50/2.0 = 25 swings. Timing many swings, measuring many cycles, beats the hand timing. | Hand timing uncertainty is 0.4% of the total time (50 s) ; Time 25 swings ; Measure many cycles to beat the hand timing | Dividing 0.2 s by the period instead of by the target fraction ; Forgetting to convert 0.4% into 0.004
EXAM2#physics-u03-12-e3@2: Explain why a researcher should estimate uncertainties in advance when designing an experiment. | 2 | Estimating uncertainties in advance finds the dominant one. So effort can be spent on the dominant uncertainty, giving the smallest uncertainty for the effort. | Estimating uncertainties in advance finds the dominant one ; → So effort is spent on the dominant uncertainty (smallest uncertainty for the effort) | Saying all uncertainties should be reduced equally ; Not linking the dominant uncertainty to where effort should go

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
Q: What is a calibration curve? | A graph of instrument response against known standard values, used to convert readings to true values.
Q: Why avoid extrapolating calibration curves? | The response may be non-linear outside the calibrated range.
M1#physics-u03-13-q1: A sensor gives y = 2.0x + 0.5 from calibration. A reading y = 6.5 corresponds to: | x = 3.0 | x = 13.5 | x = 3.5 | x = 2.5 | x = (6.5 − 0.5)/2.0.
M2#physics-u03-13-q2: The uncertainty of a value read from a calibration curve includes: | Both the measurement and the calibration fit uncertainties | Only the measurement | Only the standards | Neither | Both contribute.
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
EXAM2#physics-u03-13-e1@1: Describe how to build a calibration curve for an instrument. | 3 | Measure several standards spanning the range of interest, at least 5. Plot output (y) against known value (x) and fit a line or smooth curve. Report the calibration's uncertainty, which adds to the measurement uncertainty. | Measure several standards spanning the range (at least 5) ; Plot output against known value and fit a line or smooth curve ; Report the calibration's uncertainty | Plotting known value on the y-axis ; Using only one or two standards
EXAM2#physics-u03-13-e2@2: Calculate the temperature when a thermistor reads 2.70 kΩ, if its calibration gives 3.00 kΩ at 10.0 °C and 2.40 kΩ at 16.0 °C. | 3 | Over this small range, interpolate linearly. The slope of the calibration is (2.40 − 3.00)/6.0 = −0.10 kΩ per °C. So the temperature is T = 10.0 + (3.00 − 2.70)/0.10 = 13.0 °C. | Slope of the calibration (−0.10 kΩ per °C) ; Interpolate linearly over this small range ; Temperature (13.0 °C) | Getting the sign of the slope wrong and giving 7.0 °C ; Dividing resistances instead of using the slope
EXAM3#physics-u03-13-e3@3: Explain why reading a value from a calibration curve beyond the measured standards is risky. | 2 | Extrapolating beyond the measured standards is risky because many sensors become non-linear outside their calibrated range. So the curve may not describe the sensor there, and unknowns should be found by interpolation inside the calibrated range. | Many sensors become non-linear outside their calibrated range ; → So find unknowns by interpolation inside the calibrated range | Saying extrapolation is always wrong without a reason ; Not linking non-linear behaviour to the risk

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
EXAM2#physics-u03-14-e1@1: State what should be plotted to give a straight line for y = Ae^{kx}, and what the gradient and intercept give. | 3 | Plot ln y against x. The gradient is k and the intercept is ln A. | Plot ln y against x ; Gradient k ; Intercept ln A | Plotting log y against log x, which is for a power law ; Saying the intercept is A
EXAM3#physics-u03-14-e2@1,2: Calculate g for a pendulum, T = 2π√(l/g), when a graph of T² against l has gradient 4.00 s² m⁻¹. | 3 | Plot T² against l, so the gradient is 4π²/g. The constant g is found from the gradient: g = 4π²/gradient = 39.48/4.00 = 9.87 m s⁻². | Plot T² against l ; Gradient 4π²/g ; Constant g from the gradient (9.87 m s⁻²) | Using a graph of T against l ; Writing g = gradient/4π²
EXAM2#physics-u03-14-e3@3: Explain why the error bars on a graph of ln y must be recalculated rather than copied from y. | 2 | Transforming data also transforms its uncertainties. So error bars on ln y are σy/y, not σy. | Transforming data also transforms its uncertainties ; → Error bars on ln y are σy/y, not σy | Using σy for the error bars on ln y ; Taking ln of the uncertainty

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
Q: What point does a least-squares line always pass through? | The centroid (x̄, ȳ).
Q: Why weight points by 1/σ^{2}? | More precise points should have more influence on the fit.
M1#physics-u03-15-q1: Least squares minimises: | The sum of squared vertical residuals | The sum of residuals | The largest residual | The sum of horizontal distances | Squares avoid cancellation and match Gaussian likelihood.
M2#physics-u03-15-q2: Least squares with Gaussian errors gives parameters that are: | Maximum-likelihood estimates | Always exact | Biased by design | Only valid for lines | Minimising χ^{2} maximises the Gaussian likelihood.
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
EXAM2#physics-u03-15-e1@1: Explain what the method of least squares minimises, and why squares are used. | 3 | Least squares minimises the sum of squared vertical distances between data and model. If errors are Gaussian, minimising χ² gives the maximum-likelihood parameters. | Minimises the sum of squared vertical distances ; Between data and model ; If errors are Gaussian, it gives the maximum-likelihood parameters | Saying it minimises the perpendicular distances ; Saying squares are used only to make the distances positive
EXAM2#physics-u03-15-e2@2: Calculate the least-squares value of m for the line y = mx through the origin, for the points (1, 3.1), (2, 5.8) and (3, 9.2). | 3 | For a line through the origin, m = Σxy/Σx². The sums are Σxy = 3.1 + 11.6 + 27.6 = 42.3 and the sum of x squared is Σx² = 1 + 4 + 9 = 14. So the least-squares fitted m = 42.3/14 = 3.02. | Line through the origin: m = Σxy/Σx² ; Sums of xy and x squared (42.3 and 14) ; Least-squares fitted m (3.02) | Using Σy/Σx ; Arithmetic slips when forming Σxy
EXAM3#physics-u03-15-e3@3: Describe the assumptions behind least-squares fitting and its sensitivity to outliers. | 3 | Least squares assumes the uncertainty is mainly in y. It assumes errors are independent and normally distributed. Least squares is sensitive to outliers, so robust methods down-weight them. | Uncertainty is mainly in y ; Errors are independent and normally distributed ; Sensitive to outliers (robust methods down-weight them) | Saying least squares ignores outliers ; Saying uncertainty is mainly in x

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
Q: What is reduced χ^{2}, and what value indicates a good fit? | χ^{2} divided by degrees of freedom; about 1.
Q: Why do information criteria penalise extra parameters? | To avoid overfitting: more parameters always reduce χ^{2}.
M1#physics-u03-16-q1: A fit has χ^{2}_{ν} = 0.1. This suggests: | Uncertainties are overestimated | An excellent model with correct errors | The model is wrong | Too few parameters | Residuals are much smaller than the claimed errors.
M2#physics-u03-16-q2: y = a + bx + cx^{2} is a ___ regression problem. | Linear (linear in a, b, c) | Non-linear | Logistic | Impossible | Linear refers to the parameters.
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
EXAM2#physics-u03-16-e1@1: Calculate the reduced chi-squared for a fit of 20 data points with 2 parameters that gives χ² = 36, and state what it suggests. | 3 | The reduced chi-squared is χ² divided by (N − p) = 36/(20 − 2) = 2.0. For a good fit with correct errors it is about 1, so this is not a good fit with correct errors. | Reduced chi-squared is χ² divided by (N − p) ; Reduced chi-squared (2.0) ; About 1 for a good fit with correct errors, so not a good fit | Dividing by N instead of N − p ; Saying a value of 2 means a perfect fit
EXAM2#physics-u03-16-e2@2: Compare linear, non-linear and multiple regression. | 3 | Linear regression is linear in parameters, even if the function of x isn't, such as y = a + bx + cx². Non-linear regression uses iterative fitting, such as Levenberg–Marquardt for y = A e^{−kt} + B. Multiple regression uses several predictors. | Linear: linear in parameters, even if the function of x isn't ; Non-linear: iterative fitting (Levenberg–Marquardt) ; Multiple: several predictors | Saying a quadratic fit needs non-linear regression ; Confusing multiple regression with fitting many data points
EXAM3#physics-u03-16-e3@3: Evaluate whether an extra term is justified when a quadratic fit improves χ² from 30 to 22 with one extra parameter. | 3 | Δχ² = 30 − 22 = 8 for one extra parameter. The rough rule is that Δχ² > ~4 (2σ) is needed. Since 8 is more than 4, the extra term is justified. | Δχ² (8) for one extra parameter ; Rough rule: Δχ² > ~4 needed ; → So the extra term is justified | Judging only that χ² went down, since extra parameters always lower it ; Stating the rule without linking it to the value here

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
Q: What does a curved residual pattern mean? | The fitted model has the wrong functional form.
Q: What fraction of normalised residuals should lie within ±2? | About 95%.
M1#physics-u03-17-q1: Residuals that widen as x increases indicate: | Uncertainty growing with x | A perfect fit | A zero error | Too many points | Heteroscedastic errors: weight the fit.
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
EXAM2#physics-u03-17-e1@1: Describe what each of these residual plots shows about a fit: random scatter about zero, a funnel shape, and runs in time order. | 3 | Random scatter about zero with constant spread shows a good fit. A funnel shape shows the uncertainty changes with x, so it needs weighting. Runs in time order show drift or correlated errors. | Random scatter about zero: a good fit ; Funnel shape: uncertainty changes with x (needs weighting) ; Runs in time order: drift or correlated errors | Calling a funnel shape the wrong model ; Calling runs outliers
EXAM3#physics-u03-17-e2@1: Explain what it shows, and what should be done, when residuals from a linear fit to a cooling curve are positive at both ends and negative in the middle. | 3 | A systematic U shape means the model has the wrong shape: the data curve, as in exponential cooling. So a straight line is the wrong model, and the right model should be fitted: T = Troom + ΔT e^{−kt}. | A systematic U shape means the data curve (exponential cooling) ; → So the model has the wrong shape ; Fit the right model (T = Troom + ΔT e^{−kt}) | Saying the points at the ends are outliers ; Not linking the U shape to the wrong model
EXAM2#physics-u03-17-e3@2,3: Justify how a student should decide whether to remove an isolated large residual from a data set. | 3 | Isolated large residuals are outliers that should be investigated before removing. Don't delete outliers just because they're inconvenient. Have a physical reason, such as a recorded mistake, or use a pre-agreed rule, and report it. | Investigate outliers before removing ; Have a physical reason (a recorded mistake) or use a pre-agreed rule ; Report it | Deleting a point just because it doesn't fit ; Removing outliers without reporting it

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
Q: What is a p-value? | The probability, if the null hypothesis is true, of getting data at least as extreme as observed.
Q: What is a Type I error? | Rejecting a null hypothesis that is actually true (a false positive).
M1#physics-u03-18-q1: Increasing the sample size mainly increases: | The power of the test | α | The p-value always | Systematic error | More data reduce the standard error, making real effects easier to detect.
M2#physics-u03-18-q2: p = 0.03 means: | Data this extreme would occur 3% of the time if H_{0} were true | H_{0} is 3% likely | H_{1} is 97% likely | The effect is 3% in size | It's a statement about data given H_{0}.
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
EXAM2#physics-u03-18-e1@1: Outline the procedure of a hypothesis test. | 4 | State the null hypothesis H0 and the alternative H1. Choose a test statistic and a significance level α, such as 0.05. Compute the p-value, the probability, if H0 is true, of data at least as extreme. Reject H0 if p < α. | State the null hypothesis H0 and alternative H1 ; Choose a test statistic and a significance level α ; Compute the p-value (probability, if H0 is true, of data at least as extreme) ; Reject H0 if p < α | Saying the p-value is the probability that H0 is true ; Leaving out the significance level
EXAM3#physics-u03-18-e2@2: Calculate the z-score for a measured g = 9.66 ± 0.05 m s⁻² against 9.81 m s⁻², and decide at a 5% significance level whether to reject the null hypothesis, given that the two-sided p-value is 0.003. | 3 | z = (x̄ − μ0)/σx̄ is how many standard errors the result is from the null value. The z-score is (9.81 − 9.66)/0.05 = 3.0. The p-value 0.003 is less than α = 0.05, so reject H0: the result is inconsistent at 5%, so look for a systematic error. | z is how many standard errors from the null value (z = (x̄ − μ0)/σx̄) ; z-score (3.0) ; → p < α so reject H0 (inconsistent at 5%) | Comparing z directly with 0.05 ; Concluding the null hypothesis is proved false rather than rejected at a stated level
EXAM2#physics-u03-18-e3@3: Compare a Type I error and a Type II error. | 2 | A Type I error is rejecting a true H0, a false positive, with probability α. A Type II error is failing to reject a false H0, a false negative, with probability β. | Type I: rejecting a true H0 (false positive) ; Type II: failing to reject a false H0 (false negative) | Swapping the two types ; Describing them as experimental mistakes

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
Q: What significance is required for a discovery in particle physics? | 5σ.
Q: What is the look-elsewhere effect? | Searching many places raises the chance of a large fluctuation somewhere, so local significance must be corrected.
M1#physics-u03-19-q1: Roughly what is the two-sided p-value for 2σ? | 0.05 | 0.32 | 0.003 | 0.5 | About 4.6%.
M2#physics-u03-19-q2: A very large dataset finds a statistically significant but tiny effect. This means: | It's probably real but may not matter practically | It must be important | It must be an error | p-values don't apply | Significance and importance differ.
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
EXAM2#physics-u03-19-e1@1: State the two-sided p-values that correspond to 2σ and 3σ, and the name given to a 3σ result. | 3 | 2σ corresponds to p ≈ 0.046. 3σ corresponds to p ≈ 0.0027, which is called "evidence". | 2σ: p ≈ 0.046 ; 3σ: p ≈ 0.0027 ; 3σ is "evidence" | Calling 3σ a discovery ; Giving one-sided values
EXAM3#physics-u03-19-e2@2: Explain the look-elsewhere effect and why particle physics requires 5σ to claim a discovery. | 4 | If you search for a bump at many masses, a 3σ fluctuation somewhere is likely. So the local significance must be corrected to a global one that accounts for all the places you looked. Particle physics uses 5σ because of the look-elsewhere effect and past false alarms at 3–4σ, such as the 2016 750 GeV diphoton excess, which vanished with more data. | Search for a bump at many masses ; → So a 3σ fluctuation somewhere is likely ; Local significance must be corrected to a global one ; Past false alarms at 3–4σ (the 750 GeV diphoton excess vanished with more data) | Saying 5σ is used because detectors are imprecise ; Not linking searching many masses to fluctuations being likely
EXAM2#physics-u03-19-e3@3: Explain why a result can be statistically significant but unimportant. | 3 | A tiny, unimportant effect can be highly significant with enough data. Significance only says chance alone is an unlikely explanation. So always report the effect size and its uncertainty, not just p. | A tiny, unimportant effect can be highly significant with enough data ; Significance means chance alone is an unlikely explanation ; → So report the effect size and its uncertainty, not just p | Saying a significant result must be large ; Giving only the p-value without the effect size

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
Q: What is the time constant of a first-order sensor? | The time to reach 63% of a step change.
Q: What is hysteresis in an instrument? | Different outputs for the same input depending on whether the input is rising or falling.
M1#physics-u03-20-q1: A sensor gives 2.0 V at 0 °C and 3.0 V at 100 °C. Its sensitivity is: | 10 mV per °C | 1 V per °C | 100 mV per °C | 30 mV per °C | 1.0 V / 100 °C.
M2#physics-u03-20-q2: A first-order sensor's bandwidth is set by: | Its time constant, f = 1/(2πτ) | Its resolution | Its range | Its calibration | Faster response means higher bandwidth.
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
EXAM2#physics-u03-20-e1@1: Define the sensitivity and the hysteresis of an instrument. | 2 | Sensitivity is S = Δoutput/Δinput, for example 10 mV per °C. Hysteresis is when the instrument gives different readings going up and down. | Sensitivity S = Δoutput/Δinput ; Hysteresis: different readings going up and down | Defining sensitivity as the smallest change it can show ; Describing hysteresis as drift over time
EXAM3#physics-u03-20-e2@2: Calculate how long a thermocouple with time constant τ = 2.0 s takes to read within 1% of a sudden new temperature. | 3 | This uses the first-order sensor response after a step change, y(t) = y∞(1 − e^{−t/τ}). Within 1% means e^{−t/τ} = 0.01, so the time is t = τ ln 100 = 4.6τ. So the time to read within 1% is 4.6 × 2.0 = 9.2 s. | Uses the first-order sensor response after a step change ; Time τ ln 100 (4.6τ) ; Time to read within 1% (9.2 s) | Setting e^{−t/τ} = 0.99 ; Using one time constant as the settling time
EXAM2#physics-u03-20-e3@3: Calculate the bandwidth of a first-order sensor with a time constant of 2.0 s. | 2 | The bandwidth of a first-order system is f−3dB = 1/(2πτ) = 1/(2π × 2.0), so the bandwidth is 0.08 Hz. | Bandwidth of a first-order system is 1/(2πτ) ; Bandwidth (0.08 Hz) | Using 1/τ without the 2π ; Leaving out the unit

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
Q: What is a common definition of detection limit? | About three times the standard deviation of the blank or background.
Q: How should you report a non-detection? | As an upper limit at a stated confidence level.
M1#physics-u03-21-q1: Doubling the counting time with a steady background improves the detection limit on rate by about: | √2 | 2 | 4 | Not at all | Counts ∝ t, noise ∝ √t: rate limit ∝ 1/√t.
M2#physics-u03-21-q2: The limit of quantification is higher than the limit of detection because: | Quantifying needs a signal measurable with reasonable relative precision | Detection is impossible | They're equal by definition | It includes systematic errors only | You can tell something is there before you can say how much.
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
EXAM2#physics-u03-21-e1@1: Define the detection limit and the limit of quantification. | 2 | The detection limit is LD ≈ 3σblank, three times the standard deviation of blank measurements. The limit of quantification is LQ ≈ 10σblank, where a value can be stated with useful precision. | Detection limit: three times the standard deviation of blank measurements ; Limit of quantification: 10σblank, where a value can be stated with useful precision | Using the mean of the blank rather than its standard deviation ; Swapping the factors 3 and 10
EXAM2#physics-u03-21-e2@2: Calculate the minimum detectable source count in 10 min for a detector whose background is 900 counts in 10 min. | 2 | The standard deviation of the background is √B = √900 = 30. Detection needs about 3σ = 90 extra counts in 10 min. | Standard deviation of the background is √B (30) ; Detection needs about 3σ extra counts (90) | Using 3 × 900 ; Forgetting the square root
EXAM3#physics-u03-21-e3@3: Describe three ways to improve a detection limit. | 3 | Reduce noise by cooling, shielding, filtering or averaging. Reduce background or measure it accurately. Increase signal by longer counting, a larger detector or stronger excitation. | Reduce noise (cooling, shielding, filtering, averaging) ; Reduce or measure background accurately ; Increase signal (longer counting, larger detector, stronger excitation) | Giving three examples of the same method ; Reporting a result below the limit as zero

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
Q: By what factor does averaging N repeats improve SNR (amplitude)? | √N.
Q: What is Johnson noise? | Thermal voltage noise in any resistor, V_{rms} = √(4k_{B}TRΔf).
M1#physics-u03-22-q1: An SNR of 100 in power is how many decibels? | 20 dB | 100 dB | 10 dB | 40 dB | 10 log_{10} 100.
M2#physics-u03-22-q2: Narrowing the measurement bandwidth reduces: | White noise power, ∝ Δf | The signal | Systematic errors | 1/f noise only | White noise power is proportional to bandwidth.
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
EXAM2#physics-u03-22-e1@1: Calculate the SNR in decibels of a signal with 1000 times the power of the noise. | 2 | The SNR in decibels is 10 log10(Ps/Pn) = 10 log10(1000) = 30 dB. | SNR in decibels is 10 log10(Ps/Pn) ; SNR in decibels (30 dB) | Using 20 log10 for a power ratio ; Leaving out the unit
EXAM2#physics-u03-22-e2@2: Describe thermal noise, shot noise and 1/f (flicker) noise. | 3 | Thermal (Johnson) noise occurs in any resistor, Vrms = √(4kBTRΔf). Shot noise comes from discrete charges or photons, with relative noise 1/√N. 1/f (flicker) noise grows at low frequency and drifts. | Thermal (Johnson) noise occurs in any resistor ; Shot noise from discrete charges or photons ; 1/f noise grows at low frequency | Confusing interference with random noise ; Saying 1/f noise grows at high frequency
EXAM3#physics-u03-22-e3@3: Calculate the thermal noise of a 100 kΩ resistor at 300 K over a bandwidth of 10 kHz. (kB = 1.38 × 10⁻²³ J K⁻¹) | 3 | The thermal noise is Vrms = √(4kBTRΔf). Convert the resistor and bandwidth to SI: R = 10⁵ Ω and Δf = 10⁴ Hz. Vrms = √(4 × 1.38 × 10⁻²³ × 300 × 10⁵ × 10⁴) = √(1.66 × 10⁻¹¹), so the thermal noise is about 4.1 μV. | Thermal noise Vrms = √(4kBTRΔf) ; Converts the resistor and bandwidth to SI (10⁵ Ω, 10⁴ Hz) ; Thermal noise (4.1 μV) | Leaving out the factor of 4 ; Forgetting the square root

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
EXAM2#physics-u03-23-e1@1: Describe the chain from a sensor to a computer in a data acquisition system. | 3 | The sensor or transducer produces a signal. Conditioning amplifies, filters and isolates it. The ADC converts it to digital numbers for the computer. | Sensor or transducer produces the signal ; Conditioning: amplify, filter, isolate ; ADC converts to digital numbers for the computer | Leaving out signal conditioning ; Putting the ADC before conditioning
EXAM2#physics-u03-23-e2@2: Explain the sampling rate needed for a signal containing frequencies up to 2 kHz, and why an anti-aliasing filter is used. | 3 | The Nyquist criterion says sample at least twice the highest frequency, so fs > 4 kHz. Sampling below the Nyquist rate produces aliases, false low frequencies that no software can remove afterwards. So an anti-aliasing filter removes frequencies above half the sampling rate before sampling. | Sample at least twice the highest frequency (fs > 4 kHz) ; Sampling below the Nyquist rate produces aliases (false low frequencies) ; → So an anti-aliasing filter removes frequencies above half the sampling rate before sampling | Giving 2 kHz as the sampling rate ; Saying aliases can be removed by software later
EXAM3#physics-u03-23-e3@3: Calculate the voltage step of an 8-bit ADC on a 0–10 V range, and suggest why a small signal should be amplified before conversion. | 3 | The voltage step is LSB = Vrange/2ⁿ = 10/256 = 39 mV. A small signal uses only a few steps, so its relative resolution is poor. Amplify small signals first to use the ADC's full range. | Uses LSB = Vrange/2ⁿ ; Voltage step (39 mV) ; Amplify small signals first to use the ADC's full range | Dividing by 8 instead of 2⁸ ; Saying amplifying adds resolution without mentioning the full range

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
EXAM2#physics-u03-24-e1@1: Compare a transducer and a sensor. | 2 | A transducer converts energy from one form into another. A sensor is a transducer that produces a measurable signal, usually electrical, from a physical quantity. | Transducer converts energy from one form into another ; Sensor produces a measurable signal (usually electrical) from a physical quantity | Saying they are the same thing ; Describing a sensor only by example
EXAM2#physics-u03-24-e2@2: Name a sensor for each of temperature, light and position. | 3 | Temperature: thermocouple. Light: photodiode. Position: potentiometer. | Temperature: thermocouple (thermistor, platinum RTD) ; Light: photodiode (LDR, photomultiplier) ; Position: potentiometer (LVDT, optical encoder) | Naming a quantity instead of a sensor ; Naming the same sensor for two quantities
EXAM3#physics-u03-24-e3@3: Calculate ΔR for a strain gauge with G = 2.0 and R = 350 Ω at a strain of 1.0 × 10⁻³, and explain why it is measured in a Wheatstone bridge. | 4 | ΔR/R = G × strain = 2.0 × 1.0 × 10⁻³ = 2.0 × 10⁻³, so ΔR = 0.70 Ω, a small resistance change. In a Wheatstone bridge, balanced, the output is zero and a change ΔR gives an output ∝ ΔR. Temperature effects on matching gauges cancel. | ΔR/R = G × strain ; Small resistance change (ΔR = 0.70 Ω) ; Balanced bridge output is zero, a change ΔR gives an output ∝ ΔR ; Temperature effects on matching gauges cancel | Forgetting to multiply by R ; Saying the bridge amplifies the signal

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
EXAM2#physics-u03-25-e1@1,2: Calculate the rms voltage of a sine wave that spans 4 divisions peak to peak at 2 V/div. | 3 | The peak to peak voltage is Vpp = 4 × 2 = 8.0 V, so the peak is V_{0} = 4.0 V. For a sine, Vrms = V_{0}/√2 = 2.8 V. | Peak to peak (8.0 V) ; Peak V_{0} (4.0 V) ; Vrms = V_{0}/√2 (2.8 V) | Using the peak-to-peak value in Vrms = V_{0}/√2 ; Reading 4 divisions as the peak
EXAM2#physics-u03-25-e2@1,2: Calculate the frequency and the phase difference when one cycle of a trace spans 5 divisions at 0.1 ms/div and a second trace is shifted by 1 division. | 3 | The period from the timebase is T = 5 × 0.1 = 0.5 ms. The frequency is 1/period, f = 1/T = 2000 Hz. The phase difference is Δφ = 360° × Δt/T = 360° × 1/5 = 72°. | Period from the timebase (0.5 ms) ; Frequency is 1/period (2000 Hz) ; Phase difference = 360° × Δt/T (72°) | Leaving the period in divisions ; Using Δt/T without multiplying by 360°
EXAM3#physics-u03-25-e3@3: Explain how triggering keeps a waveform still on an oscilloscope screen, and why ×10 probes are used. | 3 | Triggering starts each sweep at the same point, set by the level and slope. So each sweep draws the waveform in the same place, which fixes it on screen. ×10 probes reduce loading (10 MΩ, low capacitance) but divide the signal by 10. | Triggering starts each sweep at the same point (level and slope) ; → So the waveform is fixed on screen ; ×10 probes reduce loading but divide the signal by 10 | Saying a ×10 probe multiplies the signal by 10 ; Not linking the same starting point to a still trace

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
EXAM3#physics-u03-26-e1@1: Explain how a lock-in amplifier uses phase-sensitive detection to extract a signal buried in noise. | 4 | The signal is modulated at a reference frequency fr. The detector output is multiplied by a reference sine at fr. The product contains a DC term ∝ signal amplitude × cos(phase difference), plus terms at other frequencies. A low-pass filter keeps the DC term and rejects everything else. | Modulate the signal at a reference frequency ; Multiply the detector output by a reference sine at fr ; Product contains a DC term ∝ signal amplitude ; Low-pass filter keeps the DC term and rejects everything else | Leaving out the low-pass filter ; Saying the lock-in amplifies the noise less without explaining the multiplication
EXAM2#physics-u03-26-e2@2: Explain why modulating a signal lets a lock-in amplifier escape 1/f noise and drift. | 2 | 1/f noise grows at low frequency and drift is slow. Modulating shifts the measurement away from DC, so it escapes 1/f noise and drift. | 1/f noise grows at low frequency (drift is slow) ; → Modulating shifts the measurement away from DC, escaping 1/f noise and drift | Saying modulation removes all noise ; Not linking the shift away from DC to escaping 1/f noise
EXAM2#physics-u03-26-e3@3: Calculate the noise remaining when the bandwidth is reduced to 1 Hz, for a signal in 2 μV of broadband noise over 100 kHz. | 2 | Noise scales with √bandwidth, so the noise is 2 μV × √(1/10⁵) = 6.3 nV. | Noise scales with √bandwidth ; Noise (6.3 nV) | Scaling with the bandwidth instead of its square root ; Unit errors between μV and nV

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
EXAM2#physics-u03-27-e1@2: Calculate the mean free path of air at room temperature at a pressure of 10⁻³ Pa, using λ ≈ 7 mm/(p in Pa). | 2 | For air at room temperature the mean free path is λ ≈ 7 mm/(p in Pa), so λ ≈ 7 mm/10⁻³ = 7000 mm, a mean free path of 7 m. | Mean free path at room temperature is 7 mm/(p in Pa) ; Mean free path (7 m) | Multiplying by the pressure ; Leaving the answer in mm with the wrong power of ten
EXAM2#physics-u03-27-e2@1: Name a pump and a gauge suitable for high vacuum. | 2 | A turbomolecular pump, which needs a backing pump, and an ionisation gauge. | Pump: turbomolecular (diffusion), with a backing pump ; Gauge: ionisation gauge | Naming a rotary vane pump, which is for rough vacuum ; Naming a Pirani gauge, which is for rough vacuum
EXAM3#physics-u03-27-e3@3: Explain why ultra-high vacuum systems are baked at 150–250 °C. | 3 | Outgassing from surfaces limits the pressure a system can reach. Baking the system at 150–250 °C drives gas off the surfaces. So outgassing is lower afterwards, which means the system can reach UHV. | Outgassing from surfaces limits pressure ; Baked at 150–250 °C ; → So outgassing is lower and the system can reach UHV | Saying baking kills bacteria or melts seals ; Not linking baking to reduced outgassing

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
Q: What temperature does a dilution refrigerator reach? | About 10 mK.
Q: Why must thermometer currents be small at millikelvin temperatures? | Self-heating would raise the sensor's temperature above that of the sample.
M1#physics-u03-28-q1: The boiling point of liquid nitrogen is: | 77 K | 4.2 K | 273 K | 20 K | At 1 atm.
M2#physics-u03-28-q2: Why are heat capacities tiny at very low T? | Few vibrational and electronic modes are excited | Matter becomes massless | Atoms stop moving entirely | Heat flows faster | Debye T^{3} law and electronic ∝ T contributions vanish as T → 0.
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
EXAM2#physics-u03-28-e1@1: State the temperatures reached by liquid nitrogen, liquid helium-4 and a dilution refrigerator. | 3 | Liquid nitrogen reaches 77 K. Liquid helium-4 reaches 4.2 K. A dilution refrigerator reaches about 10 mK. | Liquid nitrogen: 77 K ; Liquid helium-4: 4.2 K ; Dilution refrigerator: about 10 mK | Mixing up K and mK ; Giving 0 K for a dilution refrigerator
EXAM2#physics-u03-28-e2@2: Identify three heat leaks in a cryogenic experiment and how each is reduced. | 3 | Radiation is reduced with shields. Conduction along wires is reduced with thin, low-conductivity leads and thermal anchoring. Vibration also leaks heat, and measurement currents must be tiny to avoid self-heating. | Radiation (use shields) ; Conduction along wires (thin, low-conductivity leads, thermal anchoring) ; Vibration (or self-heating from measurement currents) | Naming convection: the cold parts sit in a vacuum, so there is no gas to carry heat by convection ; Naming leaks without saying how they are reduced
EXAM3#physics-u03-28-e3@3: Explain why superconducting qubits are run at about 10 mK, given that qubit transitions are about 5 GHz (hf ≈ 3.3 × 10⁻²⁴ J). | 3 | Superconducting qubits run at about 10 mK in dilution refrigerators. At 10 mK, kBT ≈ 1.4 × 10⁻²⁵ J, far below the qubit transition energy hf. So thermal excitation is negligible and the qubits stay in their state. | Superconducting qubits run at about 10 mK in dilution refrigerators ; kBT is far below the qubit transition energy (kBT ≪ hf) ; → So thermal excitation is negligible | Comparing temperatures without comparing kBT with hf ; Not linking kBT ≪ hf to negligible thermal excitation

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
Q: Why is wet skin more dangerous? | It lowers body resistance, so the same voltage drives a larger current.
Q: What does an RCD detect? | An imbalance between live and neutral currents, indicating leakage (e.g. through a person).
M1#physics-u03-29-q1: Which hazard remains after unplugging equipment? | Charged capacitors | Mains current | Earth faults | Fuse failure | Capacitors can hold charge.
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
EXAM2#physics-u03-29-e1@2: Calculate the energy stored in a 470 μF capacitor charged to 200 V. | 2 | Using E = ½CV², the energy stored is ½ × 470 × 10⁻⁶ × 200² = 9.4 J. | Uses E = ½CV² ; Energy (9.4 J) | Forgetting to square the voltage ; Not converting μF to F
EXAM3#physics-u03-29-e2@1: Explain why touching 230 V with wet skin, body resistance about 1 kΩ, is dangerous. | 3 | Using I = V/R, the current is 230/1000 = 0.23 A, 230 mA. About 50–100 mA AC can cause ventricular fibrillation. So 230 mA through the chest is easily enough to cause ventricular fibrillation. | Uses I = V/R (230 mA) ; 50–100 mA AC can cause ventricular fibrillation ; → So the current is enough to cause ventricular fibrillation | Using the dry-skin resistance of 100 kΩ ; Not linking the current to the level that causes fibrillation
EXAM2#physics-u03-29-e3@3: Outline three controls used to make high-voltage work in a laboratory safe. | 3 | Use isolation, earthing and residual current devices (RCDs), which trip at about 30 mA imbalance. Discharge and earth capacitors with a shorting stick before touching. Use lock-out/tag-out of power, and never work alone on live high-voltage equipment. | Isolation, earthing and RCDs ; Discharge and earth capacitors with a shorting stick before touching ; Lock-out/tag-out of power (or never work alone on live equipment) | Saying "switched off" equipment is safe ; Giving vague controls such as "be careful"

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
Q: Why should raw data, not just processed results, be recorded? | So the analysis can be checked and redone if a mistake or better method is found.
Q: How should mistakes in a lab notebook be corrected? | Strike through with a single line so the original remains readable, and write the correction.
M1#physics-u03-30-q1: Which is good notebook practice? | Recording conditions and problems as they happen | Writing up only successful runs | Using pencil for easy corrections | Copying data neatly at the end of the week | Contemporaneous, complete records.
M2#physics-u03-30-q2: For electronic data, the notebook should record: | File names, locations and software versions | Nothing; files are enough | Only the final graph | The computer's brand | Links make the analysis reproducible.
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
EXAM2#physics-u03-30-e1@1: Describe what should be recorded in a laboratory notebook. | 4 | Record the date, aims and apparatus, with serial numbers and settings. Record raw data as taken, with units and uncertainties. Record calibrations, environmental conditions, problems and changes of plan. Record analysis steps, file names and software versions for electronic data. | Date, aims, apparatus (with serial numbers and settings) ; Raw data as taken, with units and uncertainties ; Calibrations, environmental conditions, problems and changes of plan ; Analysis steps, file names and software versions | Recording only processed data ; Leaving out units and uncertainties
EXAM3#physics-u03-30-e2@2: Explain why raw data and the original record must never be discarded, even after a neat copy is made. | 3 | The original record is the evidence of what you did, saw and measured. Rewriting a neat copy and discarding the original destroys evidence. So it can hide mistakes or invite suspicion, and results can't be rechecked months later. | Discarding the original destroys evidence ; → So it can hide mistakes or invite suspicion ; Results need rechecking months later | Saying a neat copy is better because it is easier to read ; Not linking discarding the original to hiding mistakes
EXAM2#physics-u03-30-e3@1,2: Give two rules of good practice for writing in a laboratory notebook. | 2 | Write in ink with no erasing: cross out with a single line so the original stays legible. Write it at the time, not from memory. | No erasing: cross out with a single line so the original stays legible ; Write it at the time, not from memory | Saying mistakes should be rubbed out ; Writing up from memory later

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
Q: What is cross-validation? | Testing a model on data that weren't used to fit its parameters.
Q: What should you check first when model and experiment disagree? | Systematic errors in the experiment, then the model's assumptions.
M1#physics-u03-31-q1: Which result best validates a model? | It correctly predicts a new, independent measurement | It fits the data it was tuned on | It has many parameters | It's mathematically elegant | Predictive success on unseen data.
M2#physics-u03-31-q2: A model works at low speeds but fails at high speeds. This shows: | Its domain of validity is limited | It's useless | The experiment is wrong | Physics is inconsistent | Models are valid within a range of conditions.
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
EXAM2#physics-u03-31-e1@1: Outline the steps used to validate a physical model. | 4 | State the model, its assumptions and its domain of validity. Derive testable predictions with uncertainties. Measure with independently calibrated apparatus. Compare quantitatively using residuals, χ² and normalised differences. | State the model, its assumptions and its domain of validity ; Derive testable predictions with uncertainties ; Measure with independently calibrated apparatus ; Compare quantitatively (residuals, χ², normalised differences) | Comparing by eye rather than quantitatively ; Leaving out uncertainties in the predictions
EXAM3#physics-u03-31-e2@2: Evaluate how a disagreement between a model's prediction and a measurement, larger than the uncertainties, should be investigated. | 3 | First check the experiment for systematic errors. Then check the model's assumptions, for example whether friction is really negligible. If the disagreement is persistent and reproducible it may be new physics, as with Mercury's perihelion or the muon g − 2 anomaly. | Check the experiment for systematic errors first ; Check the model's assumptions (is friction really negligible?) ; A persistent, reproducible disagreement may be new physics | Claiming new physics before checking for systematic errors ; Assuming the model must be wrong
EXAM2#physics-u03-31-e3@3: Explain why a model that fits the data it was tuned on has not been validated. | 2 | A model's parameters are tuned to fit those data, so a good fit to them is expected. It has to predict data it hasn't seen, tested outside the fitting data by cross-validation. | Parameters are tuned to fit those data, so a good fit is expected ; → It has to predict data it hasn't seen (test outside the fitting data) | Saying a good fit proves the model right ; Not linking tuning to why the fit is not a test
`;
