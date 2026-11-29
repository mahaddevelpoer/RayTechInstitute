const item=(group,number,prompt,answer,pages)=>({group,number,prompt,answer,pages});
export default {
 subject:'physics',number:1,title:'Measurements',bookPages:[1,18],reviewedFor:['bise2027'],
 summary:'Measurements become useful when their precision, uncertainty and significant figures are stated clearly. This chapter explains reliable reporting, rounding, uncertainty calculations and dimensional checks. Follow the separate solved textbook exercises for the retained ALP questions, then use the independent MCQs to check your understanding.',
 scope:'Punjab BISE Grade 11, Annual Examination 2027, supplied ALP PDF page 33. Sections 1.1 and 1.2 are excluded. This BISE selection must not be used as the DIT selection.',
 excluded:{topics:['1.1 Physical quantities and their units','1.2 International system of units'],mcqs:['1.2','1.3','1.4','1.14','1.16'],short:['1.1','1.3','1.4','1.5'],crq:['1.1','1.3','1.5','1.6','1.7','1.8','1.9','1.11'],long:['1.3(b)'],numerical:['1.1','1.2','1.8']},
 notes:`## What makes a measurement trustworthy?

A measurement is an estimate obtained by comparing a quantity with a standard. Its last reported digit carries uncertainty. Writing extra digits that the instrument cannot resolve makes a result look more informative than it is. For example, a scale with 1 mm divisions supports a reading such as 0.424 m in the chapter's reporting convention; it does not support an extra digit such as 0.4235 m without a more sensitive measurement method.

**Easy idea:** measurement ka result sirf number nahi hota. Uski unit aur uncertainty batati hain ke us par kitna bharosa kiya ja sakta hai.

### Precision and accuracy

Precision describes the closeness of repeated results and the resolution with which a result is reported. Accuracy describes closeness to the accepted value. Readings of 5.42, 5.42 and 5.43 cm are precise, but can still be inaccurate if the instrument has an uncorrected zero error. Repeating a biased measurement does not remove its systematic error.

| Feature | Meaning | How it can improve |
| --- | --- | --- |
| Precision | Small spread between repeated readings | Better resolution and consistent technique |
| Accuracy | Closeness to an accepted/reference value | Calibration and correction of known bias |
| Resolution | Smallest readable change | A more sensitive instrument |

Do not use the number of decimal places as proof that an answer is accurate. A digital display can show a very repeatable but wrongly calibrated value.

## Significant figures and rounding

Significant figures are the digits justified by a measurement, including its final estimated digit. Nonzero digits count. Zeros between nonzero digits count; leading zeros only position the decimal point. Trailing zeros after a decimal point count. Thus 0.002953 has four significant figures, 7.5034 has five, and 200.0 has four. A whole number such as 100 needs context or scientific notation to show whether its zeros are significant.

| Operation | Reporting rule | Worked example |
| --- | --- | --- |
| Addition/subtraction | Use the least precise decimal place | 12 + 2.02 + 5.1 = 19 kg |
| Multiplication/division | Use the fewest significant figures among measured inputs | 45.2 / 6.0 = 7.5 |
| Final rounding | Round once, after keeping guard digits | 1.126 - 0.97268 = 0.15332, reported as 0.153 |

In the first row, 12 kg is reported to the nearest kilogram. Keeping 19.12 kg would invent hundredth-kilogram precision for a sum containing that input. In the last row, 1.126 fixes the thousandths place, so the answer is 0.153, not 0.15.

For the chapter's rounding examples, a discarded 5 followed by further nonzero digits requires rounding upward. Therefore 0.02055 to three significant figures is 0.0206, and 4656.5 becomes 4660, written unambiguously as 4.66 × 10³.

## Absolute, fractional and percentage uncertainty

Write a reading as x ± Δx, where Δx is the absolute uncertainty in the same unit as x. Fractional uncertainty is Δx / |x|; percentage uncertainty is 100Δx / |x|. For 12.0 ± 0.1 cm, fractional uncertainty is about 0.0083 and percentage uncertainty is about 0.83%.

A digital instrument's last displayed place indicates its resolution. A simple classroom estimate often uses one least count, but the instrument's stated specification controls when provided. For an analogue scale, read the chapter's stated convention; do not silently alternate between half a division and one division in the same calculation.

### Combining uncertainties

For the maximum-uncertainty method used in this chapter, add absolute uncertainties when adding/subtracting measurements. Add fractional uncertainties when multiplying/dividing. If a measured quantity is raised to a power, multiply its fractional uncertainty by the magnitude of that power.

If V = πd²L/4, then ΔV/V ≈ 2Δd/d + ΔL/L. The factor 2 belongs to the squared diameter. π and the exact factor 4 do not introduce measurement uncertainty. This is a first-order, worst-case estimate; it is not the quadrature method for independent statistical uncertainties.

### Timing a pendulum

Measure the elapsed time t for N complete oscillations and use T = t/N. Count from a clearly chosen reference crossing and end after a whole number of oscillations. Repeating the timing helps estimate scatter. If N is counted exactly, ΔT = Δt/N; the relative timing uncertainty is reduced by timing a longer interval. Timing 20 oscillations is more reliable than attempting one short oscillation with the same start/stop reaction uncertainty.

## Dimensions and homogeneity

Dimensions express a physical quantity in powers of base quantities. Use M for mass, L for length and T for time. Speed has dimensions LT⁻¹, acceleration LT⁻², force MLT⁻² and energy ML²T⁻². A dimensionless quantity has dimension 1, for example a ratio of two lengths.

| Quantity | Dimensional formula |
| --- | --- |
| Momentum | MLT⁻¹ |
| Work/energy | ML²T⁻² |
| Planck constant | ML²T⁻¹ |
| Angular velocity | T⁻¹ |
| Moment of inertia | ML² |
| Torque | ML²T⁻² |

Only quantities with the same dimensions can be added. Every term in a physically valid equation must have compatible dimensions. For E = mc², the right side is M(LT⁻¹)² = ML²T⁻², matching energy. A mismatch proves an equation is unsuitable as written. A match alone does not prove its numerical coefficient, sign or physical assumptions.

### Finding a possible dependence

If a force depends on mass m, speed v and radius r, try F = k mᵃvᵇrᶜ. Match M, L and T powers: a = 1, b = 2 and c = -1, giving F = k mv²/r. Dimensional analysis cannot determine the dimensionless constant k. An experiment or a separate physical derivation is needed.

## Common mistakes to avoid

1. Keep guard digits during intermediate calculations and round the final answer once.
2. Keep units visible during substitution; convert incompatible units before calculating.
3. Include the exponent when propagating uncertainty through d² or r².
4. Distinguish repeatability from agreement with a reference value.
5. Say an equation is dimensionally consistent, rather than claiming that dimensions alone prove it correct.

**Source:** supplied PECTAA Physics 11, printed pages 5-14 for retained teaching; exercise pages 14-18. The separate exercise page preserves question identifiers and flags ambiguous source options.`,
 exercises:[
 item('short','1.2','What rules apply to significant figures in multiplication/division and addition/subtraction?',`For multiplication or division, report as many significant figures as the least precise measured factor. For addition or subtraction, report to the least precise decimal place. For example, 2.4 × 3.12 = 7.488 becomes 7.5, while 12.0 + 0.34 = 12.34 becomes 12.3. These are two different rules.`,[16]),
 item('short','1.6','Find the dimensions of kinetic energy K = ½mv².',`The factor ½ is dimensionless. [K] = [m][v]² = M(LT⁻¹)² = ML²T⁻². Its SI unit is kg m² s⁻², the joule.`,[16]),
 item('short','1.7','Count significant figures in 37 km, 0.002953 m, 7.5034 cm and 200.0 m.',`(i) 37: two. (ii) 0.002953: four; leading zeros do not count. (iii) 7.5034: five; the internal zero counts. (iv) 200.0: four; the decimal point makes the trailing zeros significant.`,[16]),
 item('short','1.8','State the dimensions of Planck constant and angular velocity.',`From E = hf, [h] = [E]/[f] = ML²T⁻²/T⁻¹ = ML²T⁻¹. Angular displacement is dimensionless, so angular velocity has dimensions T⁻¹. The SI units are J s and rad s⁻¹ respectively.`,[16]),
 item('crq','1.2','A 1 mm scale gives records 0.4235 m, 0.42 m and 0.424 m. Which record is appropriate?',`0.424 m is reported to the millimetre, matching the stated scale. 0.4235 m claims a half-millimetre digit beyond that convention; 0.42 m discards the millimetre information. This checks justified reporting, not whether the chosen number is independently accurate.`,[16]),
 item('crq','1.4','If P = Q + R and both Q and R have dimensions MLT, find [P] and its SI unit. What if their dimensions differ?',`[P] = MLT and its SI unit is kg m s. If Q and R have different dimensions, their direct sum is physically inconsistent. One cannot assign valid dimensions to P from that invalid addition without correcting the equation.`,[16,17]),
 item('crq','1.10','What is a dimensionless quantity? Give an example.',`It has no net powers of base dimensions. Strain is ΔL/L, so its dimensions are L/L = 1. Dimensionless does not mean zero: strain may be 0.002. Angles may be labelled in radians while remaining dimensionless in dimensional analysis.`,[17]),
 item('crq','1.12','Round 0.02055 and 4656.5 to three significant figures in scientific notation.',`(a) The first three significant digits are 2, 0 and 5. The next digit is 5, so round upward: 0.0206 = 2.06 × 10⁻². (b) Retain 4, 6 and 5; the next digit is 6, so obtain 4660 = 4.66 × 10³. Scientific notation removes ambiguity about the final zero.`,[17]),
 item('long','1.1','Explain measurement uncertainty and uncertainty in a digital instrument.',`Uncertainty expresses the limited information supplied by a measurement. State a value with an interval x ± Δx and identify how Δx was estimated. Instrument resolution, repeatability and calibration can contribute. A digital display changes in steps; a display that changes by 0.01 g has 0.01 g resolution. A classroom estimate may use ±0.01 g, but a manufacturer may specify additional error. More display digits do not remove calibration bias. Explain the convention used before doing a numerical calculation.`,[17]),
 item('long','1.2','Distinguish precision and accuracy using measurement examples.',`Suppose a reference length is 10.00 cm. Results 10.49, 10.50 and 10.51 cm are closely grouped, so they are precise, but their mean is far from the reference and they are inaccurate. Results 9.8, 10.2 and 10.0 cm have a mean close to the reference but greater spread. Improve accuracy by investigating calibration and systematic error; improve precision by using suitable resolution and consistent technique. Repetition can estimate random scatter but cannot, by itself, correct a common offset.`,[17]),
 item('long','1.3(a)','Define significant figures, explain their purpose and describe pendulum timing uncertainty.',`Significant figures are the justified digits of a measurement, including its final estimated digit. They communicate the precision of the result and prevent unsupported digits from appearing in a calculated answer. For a pendulum, time N whole oscillations, calculate T = t/N and repeat the measurement. Estimate the elapsed-time uncertainty from the instrument and observed timing scatter. If the count N is exact, ΔT = Δt/N. For instance, t = 32.0 ± 0.2 s for 20 oscillations gives T = 1.60 ± 0.01 s. The ALP excludes part (b), so its density calculation is not part of this BISE exercise page.`,[17,18]),
 item('long','1.4','Explain dimensional formulas and give two uses.',`A dimensional formula expresses a quantity using powers of base quantities. Speed is distance/time, giving LT⁻¹. Force is mass × acceleration, giving MLT⁻². First, dimensional analysis checks homogeneity: quantities added or equated must have matching dimensions. Second, it can suggest a dependence such as F = k mv²/r by matching exponents. It cannot determine a dimensionless numerical constant or prove that all physical assumptions are valid.`,[18]),
 item('long','1.5','Check v = √(Tℓ/m) for a wave on a string, where T denotes tension.',`Use different labels mentally for tension and the time dimension. Tension has force dimensions MLT⁻². Therefore [Tℓ/m] = (MLT⁻²)L/M = L²T⁻². Taking the square root gives LT⁻¹, matching speed. The relation is dimensionally homogeneous; this check does not by itself establish the model's physical assumptions.`,[18]),
 item('numerical','1.3','A rectangle measures 18.3 cm by 14.60 cm. Calculate its area with appropriate significant figures.',`A = length × width = 18.3 × 14.60 = 267.18 cm². The inputs have three and four significant figures, so report three: **267 cm²**, or 2.67 × 10² cm². Keep 267.18 during working, not as the final measured result.`,[18]),
 item('numerical','1.4','Add masses 3.197, 0.068, 13.9 and 3.28 kg to appropriate precision.',`Sum = 3.197 + 0.068 + 13.9 + 3.28 = 20.445 kg. The least precise input, 13.9 kg, is given to one decimal place. Round the final sum to that place: **20.4 kg**. Do not round every input before adding.`,[18]),
 item('numerical','1.5','For d = 1.22 cm and L = 5.35 cm measured with 0.01 cm least count, calculate cylinder volume and uncertainty.',`V = πd²L/4 = π(1.22)²(5.35)/4 ≈ 6.254 cm³. Following the chapter's maximum-uncertainty convention, Δd = ΔL = 0.01 cm. Then ΔV/V ≈ 2(0.01/1.22) + 0.01/5.35 ≈ 0.01826. Hence ΔV ≈ 0.114 cm³, rounded to 0.1 cm³, and **V ≈ (6.3 ± 0.1) cm³**. The printed key states 6.2 ± 0.1 cm³; using the displayed inputs and rounding once gives 6.3. Do not silently alter d or L to reproduce a printed key.`,[18]),
 item('numerical','1.6','Check vf² - vi² = 2aS dimensionally.',`Both velocity-square terms have dimensions (LT⁻¹)² = L²T⁻². Their difference has the same dimensions. On the right, 2 is dimensionless and [aS] = (LT⁻²)L = L²T⁻². The equation is dimensionally consistent. This does not independently derive the constant-acceleration equation.`,[18]),
 item('numerical','1.7','Check E = mc² dimensionally.',`Energy has dimensions ML²T⁻². The right side has [m][c]² = M(LT⁻¹)² = ML²T⁻². Thus the equation is dimensionally consistent. Dimensional analysis alone does not derive Einstein's mass-energy relation.`,[18]),
 ],
 exerciseMcqs:[
 ['1.1','What beneficial purpose is emphasised for discoveries in physics?','The betterment of mankind','Physics is applied to improve human understanding and useful technology.',14],
 ['1.5','What is the robust definition of significant figures?','Accurately known digits plus the first estimated digit','The definition describes justified measurement digits. The printed “all of the above” alternative also associates digit count with accuracy; digit count alone cannot establish accuracy. Treat that alternative as a source ambiguity, not a reason to equate precision and accuracy.',15],
 ['1.6','How many significant figures are in 2500.0 kg?','Five','The decimal notation explicitly retains the trailing zeros.',15],
 ['1.7','Report 12 kg + 2.02 kg + 5.1 kg to appropriate precision.','19 kg','The 12 kg input limits the sum to the nearest kilogram.',15],
 ['1.8','Report 1.126 - 0.97268 to appropriate precision.','0.153','Round the difference 0.15332 to three decimal places.',15],
 ['1.9','Report 2.8723 × 1.6 to appropriate significant figures.','4.6','The unrounded product is 4.59568; 1.6 limits the result to two significant figures.',15],
 ['1.10','Report 45.2 / 6.0 to appropriate significant figures.','7.5','The divisor has two significant figures.',15],
 ['1.11','How is 24.4 m × 100 m / 5.0 m reported in the intended two-significant-figure option?','4.9 × 10² m','The arithmetic gives 488 m. The intended option rounds to two figures, assuming 100 m is exact or has at least two significant figures. The source does not explicitly mark the significance of its trailing zeros, so the assumption must be stated.',15],
 ['1.12','What is the dimensional ratio force/energy?','L⁻¹','(MLT⁻²)/(ML²T⁻²) = L⁻¹.',15],
 ['1.13','Which listed pair has different dimensions?','Moment of inertia and torque','Moment of inertia is ML²; torque is ML²T⁻². The other listed pairs share dimensional formulas.',15],
 ['1.15','What measurement feature is directly limited by least count?','Precision','Least count limits resolution. Accuracy additionally depends on calibration and other errors.',16],
 ],
 practice:[
 ['A measured length is 0.004070 m. How many significant figures does it have?','4',['2','3','6'],'Ignore the leading zeros; 4, 0, 7 and the final decimal zero count.'],
 ['Which statement can describe a miscalibrated instrument?','Precise but inaccurate',['Accurate because it repeats','Always free of bias','Unable to repeat a reading'],'Repeatability does not remove a calibration offset.'],
 ['How should 6.20 + 0.3 be reported?','6.5',['6.50','6.500','7'],'The tenths place of 0.3 sets the precision of the sum.'],
 ['How should 3.0 × 2.15 be reported?','6.5',['6.45','6.450','6'],'The product 6.45 is rounded to two significant figures.'],
 ['What is 0.006842 to three significant figures?','0.00684',['0.0068','0.006842','0.007'],'The fourth significant digit is 2, so the third is unchanged.'],
 ['What is the fractional uncertainty in 20.0 ± 0.2 cm?','0.01',['0.1','1','10'],'Divide absolute uncertainty 0.2 by the measured value 20.0.'],
 ['What is the percentage uncertainty in 20.0 ± 0.2 cm?','1%',['0.01%','10%','20%'],'Multiply fractional uncertainty 0.01 by 100.'],
 ['If x and y have uncertainties 0.2 cm and 0.3 cm, what is the maximum uncertainty in x + y?','0.5 cm',['0.1 cm','0.06 cm','0.36 cm'],'The chapter adds absolute uncertainties for sums and differences.'],
 ['If A = xy, with fractional uncertainties 2% and 3%, what maximum percentage uncertainty is used?','5%',['1%','6%','2.5%'],'For a product, add the percentage uncertainties in this convention.'],
 ['If A = r² and the percentage uncertainty in r is 2%, what is it in A?','4%',['1%','2%','8%'],'The magnitude of the exponent multiplies the percentage uncertainty.'],
 ['For V = πd²L/4, which expression estimates fractional uncertainty?','2Δd/d + ΔL/L',['Δd/d + 2ΔL/L','Δd + ΔL','πΔd/d'],'The squared diameter contributes twice its fractional uncertainty.'],
 ['A time of 40.0 ± 0.2 s is measured for 20 oscillations. What is the period uncertainty?','0.01 s',['0.2 s','4 s','0.1 s'],'Divide elapsed-time uncertainty by the exact oscillation count.'],
 ['What distinguishes dimensional consistency from physical proof?','Consistency cannot determine dimensionless constants',['Consistency determines all constants','Every consistent equation is correct','Units remove all assumptions'],'Matching dimensions is necessary, but insufficient, for a physical equation.'],
 ['What are the dimensions of acceleration?','LT⁻²',['LT⁻¹','MLT⁻²','L²T⁻²'],'Acceleration is change in velocity per unit time.'],
 ['What are the dimensions of work?','ML²T⁻²',['MLT⁻²','ML²T⁻¹','M⁻¹L²T⁻²'],'Work is force times displacement.'],
 ['What are the dimensions of Planck constant?','ML²T⁻¹',['ML²T⁻²','T⁻¹','MLT⁻¹'],'Divide energy dimensions by frequency dimensions.'],
 ['What are the dimensions of angular velocity?','T⁻¹',['LT⁻¹','LT⁻²','ML²'],'Angular displacement is dimensionless and is divided by time.'],
 ['Which pair has identical dimensions?','Impulse and momentum',['Torque and moment of inertia','Speed and acceleration','Energy and power'],'Impulse is force times time, giving MLT⁻¹, the same as momentum.'],
 ['What are the dimensions of force divided by energy?','L⁻¹',['L','T','T⁻¹'],'One power of length cancels from MLT⁻² divided by ML²T⁻².'],
 ['What are the dimensions of strain ΔL/L?','1',['L','L²','L⁻¹'],'The length dimensions cancel.'],
 ['Which operation requires equal dimensions for its physical terms?','Addition',['Multiplication','Division','Raising to an integer power'],'A physical sum cannot combine incompatible dimensions directly.'],
 ['For F = k mᵃvᵇrᶜ, what exponents match force dimensions?','a = 1, b = 2, c = -1',['a = 1, b = 1, c = 1','a = 2, b = 1, c = -1','a = 1, b = -2, c = 1'],'Match the M, T and L exponents in turn.'],
 ['A digital balance changes by 0.01 g. What is its display resolution?','0.01 g',['1 g','0.1 g','0.001 g'],'Resolution is the smallest change displayed.'],
 ['What should be done before claiming an instrument is accurate?','Compare with an appropriate reference',['Count its decimal places only','Repeat one biased reading','Round every value upward'],'Accuracy concerns agreement with an accepted reference.'],
 ['Why keep guard digits during calculation?','To avoid accumulated rounding error',['To make the final answer look longer','To remove calibration error','To change the unit'],'Round the final result to justified precision.'],
 ['What is 4656.5 to three significant figures in scientific notation?','4.66 × 10³',['4.65 × 10³','4.657 × 10³','4.66 × 10²'],'The next digit after 465 is 6, so round upward.'],
 ['What is the unrounded area of a 18.3 cm × 14.60 cm rectangle?','267.18 cm²',['2671.8 cm²','26.718 cm²','267.18 cm'],'Multiplication gives 267.18, with square centimetres as the area unit.'],
 ['What is the correctly reported area of that rectangle?','267 cm²',['267.18 cm²','267.2 cm²','300 cm²'],'The three-significant-figure input sets the final precision.'],
 ['Which statement about systematic error is correct?','Repeating measurements alone may leave it unchanged',['It always cancels in the mean','It is identical to resolution','It requires random sign changes'],'A consistent zero offset biases all readings in the same way.'],
 ['How many significant figures does 200.0 m contain?','4',['1','2','3'],'The explicit decimal notation retains all four displayed digits.'],
 ]
};
