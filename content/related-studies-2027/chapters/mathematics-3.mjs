const e=(group,number,prompt,answer,pages)=>({group,number,prompt,answer,pages});
export default {
 practiceTopics:[
  {title:'Quadratic forms, vertices and graphs',questions:[1,2,3,4,5,6,7,8]},
  {title:'Inverse functions and restricted domains',questions:[9,10,11,12,13,14,30]},
  {title:'Absolute-value equations and inequalities',questions:[15,16,17,18,19,20,21]},
  {title:'Rational, radical and parameter equations',questions:[22,23,24,25,26,27,28,29]},
 ],
 subject:'mathematics',number:3,title:'Theory of Quadratic Functions',bookPages:[34,43],reviewedFor:['bise2027'],reviewedOn:'2026-12-04',
 summary:'A quadratic function has a parabolic graph whose vertex determines its maximum or minimum value. Complete the square, restrict the domain before finding an inverse, solve absolute-value equations by cases, and check rational and radical equations for excluded or extraneous roots. This guide follows the Punjab ALP 2027 selection.',
 scope:'Punjab BISE Grade 11, Annual Examination 2027, supplied ALP PDF page 24. Section 3.5 on real-world problems and Examples 9-10 are excluded. Exercise 3.2 questions 2-7 are excluded, while question 1 and all its ten subparts remain. Exercise 3.1 remains. No PBTE DIT selection is implied by this BISE resource.',
 excluded:{topics:['3.5 Real World Problems of Quadratic Equations and Inequalities','Examples 9 and 10, printed pages 41-42'],exercises:['Exercise 3.2: questions 2-7, printed page 43']},
 diagrams:{'Exercise 3.1:2':['quadratic-exercise-3-1-q2.svg']},
 notes:`## Quick summary

A quadratic function has a parabolic graph whose vertex determines its maximum or minimum value. Complete the square, restrict the domain before finding an inverse, solve absolute-value equations by cases, and check rational and radical equations for excluded or extraneous roots. This guide follows the Punjab ALP 2027 selection.

## Standard form and vertex form

A real quadratic function is f(x) = ax² + bx + c with a ≠ 0. Its natural real domain is all real numbers. Completing the square gives f(x) = a(x − h)² + k, where h = −b/(2a) and k = c − b²/(4a). The vertex is (h,k), and its vertical axis of symmetry is x = h.

If a > 0, the parabola opens upward. Its minimum value is k at x = h, its range is [k,∞), and it has no finite maximum over the full real domain. If a < 0, it opens downward. Its maximum is k, its range is (−∞,k], and it has no finite minimum over the full real domain. A restricted domain can change these conclusions, so state the domain first.

**Worked example:** x² + 6x + 13 = (x + 3)² + 4. Since a square is nonnegative, the minimum is 4 when x = −3. It is not correct to report −3 as the minimum value: −3 is the input where the value 4 occurs.

**Easy idea:** vertex ke do coordinates ka kaam alag hai. h batata hai maximum/minimum kis x par aata hai; k function ki maximum/minimum value hoti hai.

## How to sketch a parabola

1. Identify the sign of a to choose its opening direction.
2. Complete the square or use h = −b/(2a) to find the vertex.
3. Solve ax² + bx + c = 0 for any real x-intercepts. Negative discriminant means no real x-intercepts.
4. Set x = 0 to obtain the y-intercept c.
5. Plot symmetric points on either side of x = h, then draw a smooth parabola.
6. State domain, range and the appropriate maximum/minimum point.

For f(x) = x² − 4x, the vertex form is (x − 2)² − 4. The vertex is (2,−4), axis x = 2, intercepts x = 0 and 4, and range [−4,∞). Points (1,−3) and (3,−3) are symmetric. The exercise page includes six original coordinate plots for the six supplied functions.

## Inverses require a one-to-one branch

A full parabola usually gives the same output for two inputs, so it does not have a single-valued inverse on all of R. Restrict the original domain to one side of the vertex, or use the smaller domain specified in the question. Then solve y = f(x) for x and choose the sign that satisfies that original domain.

For f(x) = (x − h)² + k on x ≥ h, the inverse is h + √(y − k), with input domain y ≥ k and output range x ≥ h. On x ≤ h the negative square-root branch is used. The ± symbol describes an inverse relation, not a single inverse function, unless the branch has been selected.

**Worked example:** f(x) = 3x² − 2x + 6 with x ≥ 5 has minimum permitted output f(5) = 71, although the unrestricted vertex lies at x = 1/3. Solving y = f(x) gives x = [1 + √(3y − 17)]/3. Its inverse domain is [71,∞) and range is [5,∞). Using the full-parabola minimum 17/3 here would ignore the stated restriction.

Strict inequalities matter: if the original domain stops just before its vertex, the corresponding extremal output is not attained and the endpoint of the inverse domain is open.

## Absolute-value equations

For a nonnegative constant d, |F(x)| = d means F(x) = d or F(x) = −d. If d = 0 the two cases coincide; if d < 0 no real solution is possible. When the right side is an expression G(x), first require G(x) ≥ 0, then solve F = G or F = −G and check the results.

For |x² − 4| = 5, the positive case gives x² = 9 and x = ±3. The negative case gives x² = −1 and no real roots. For |x² + 1| = 5, the inside is already positive, giving x = ±2. Keep these two different examples distinct.

## Absolute-value inequalities and interval notation

For d > 0, write abs(F) for |F| in this table:

| Statement | Equivalent condition |
| --- | --- |
| abs(F) < d | −d < F < d |
| abs(F) ≤ d | −d ≤ F ≤ d |
| abs(F) > d | F < −d or F > d |
| abs(F) ≥ d | F ≤ −d or F ≥ d |

When the bound depends on x, also examine where that bound is nonnegative. Solve the component quadratic inequalities and intersect conditions that must both hold. Use a union for alternative outside cases. Square brackets include an endpoint; round brackets exclude it.

**Worked example:** |x² − 4| < 5 gives −5 < x² − 4 < 5, or −1 < x² < 9. Since x² ≥ 0, only x² < 9 restricts the real inputs. The solution is (−3,3); the endpoints are excluded because the inequality is strict.

## Rational equations: note the forbidden values first

A denominator cannot be zero. Record every excluded value before multiplying by a common denominator. For 1/x + 2/(x+1) = 1, exclude x = 0 and −1. Clearing denominators gives x² − 2x − 1 = 0, with roots 1 ± √2. Both pass the original restrictions.

Clearing denominators can produce a false candidate or even a contradiction. In retained Exercise 3.2 question 1(v), the original equation reduces to 2 = −2, so it has no real solution. A quadratic-looking question need not have a root. Parameter equations also need special cases when a coefficient vanishes; do not divide by a + b without checking whether a + b = 0.

## Radical equations: isolate, square and check

The radicand of a real square root must be nonnegative, and √A is its nonnegative root. Isolate a radical and note the sign required on its other side before squaring. Squaring can introduce roots that do not satisfy the original equation.

For √(x+5) − √(x−3) = 2, the domain is x ≥ 3. Move the second radical to the right and square to obtain 4 = 4√(x−3). Therefore x = 4, and the original check is √9 − √1 = 2.

In Exercise 3.2 question 1(ix), squaring produces candidates 2 and −5/3, but an intermediate nonnegative radical must equal 2x + 2. The negative candidate violates x ≥ −1 and is discarded. The actual solution is x = 2.

## Checking your answer

- Distinguish an extreme value k from the point (h,k) where it occurs.
- Keep the domain supplied with each inverse; do not attach both radical branches.
- Mark strict and inclusive interval endpoints correctly.
- Exclude zero denominators before clearing fractions.
- Substitute radical candidates into the original equation.
- Keep the ALP-excluded real-world problems and Exercise 3.2 Q2-7 out of this revision selection.`,
 exercises:[
 e('Exercise 3.1','1','Complete the square for all six supplied functions and state each extreme value.',`For f(x) = a(x − h)² + k, the squared term gives the extremum without differentiation. All six functions here have full real domain.

| Part | Supplied function | Completed-square form | Extreme value and input |
| --- | --- | --- | --- |
| (i) | x² + 6x + 13 | (x+3)² + 4 | Minimum 4 at x = −3 |
| (ii) | x² + 4x | (x+2)² − 4 | Minimum −4 at x = −2 |
| (iii) | −x² + 8x + 13 | −(x−4)² + 29 | Maximum 29 at x = 4 |
| (iv) | −x² − 3x − 5 | −(x+3/2)² − 11/4 | Maximum −11/4 at x = −3/2 |
| (v) | 3x² + 6x − 13 | 3(x+1)² − 16 | Minimum −16 at x = −1 |
| (vi) | −2x² − x + 21 | −2(x+1/4)² + 169/8 | Maximum 169/8 at x = −1/4 |

For example, part (iv) is −[x² + 3x + 9/4] + 9/4 − 5 = −(x+3/2)² − 11/4. The other parts use the same add-and-subtract-a-square method.`,[39]),
 e('Exercise 3.1','2','Sketch all six supplied parabolas and state their extrema, domains and ranges.',`Use the vertex, axis and intercepts in this table to construct the six coordinate plots shown below. Every original function in this question has domain R.

| Part | Vertex form | Vertex and extremum | Real x-intercepts | y-intercept | Range |
| --- | --- | --- | --- | --- | --- |
| (i) | (x−2)² − 4 | (2,−4), minimum | 0, 4 | 0 | [−4,∞) |
| (ii) | (x−5/2)² − 1/4 | (5/2,−1/4), minimum | 2, 3 | 6 | [−1/4,∞) |
| (iii) | −(x−1)² − 7 | (1,−7), maximum | None | −8 | (−∞,−7] |
| (iv) | (x−2)² | (2,0), minimum | 2, a repeated root | 4 | [0,∞) |
| (v) | (x+1)² − 9.3 | (−1,−9.3), minimum | −1 ± √9.3 | −8.3 | [−9.3,∞) |
| (vi) | −(x+1/2)² + 25/4 | (−1/2,25/4), maximum | −3, 2 | 6 | (−∞,25/4] |

The symmetry axis in each plot is the x-coordinate of its vertex. An upward parabola has its lowest point at the vertex; a downward parabola has its highest point there. In (iii) the whole graph lies below the x-axis, so a sketch with real roots would be incorrect. In (v) the printed constant is decimal −8.3.`,[39]),
 e('Exercise 3.1','3','Find each inverse with its domain and range, preserving all six supplied original-domain restrictions.',`In the table, D_f and R_f refer to the original function. The inverse domain is R_f and its range is D_f. The variable x in the inverse formula is its new input.

| Part | Original function and domain | Inverse function | Inverse domain | Inverse range |
| --- | --- | --- | --- | --- |
| (i) | x²−3; x ≤ 0 | −√(x+3) | [−3,∞) | (−∞,0] |
| (ii) | x²+6x+4; x < −3 | −3−√(x+5) | (−5,∞) | (−∞,−3) |
| (iii) | 2x²−8x+11; x ≥ 2 | 2+√((x−3)/2) | [3,∞) | [2,∞) |
| (iv) | 3x²−2x+6; x ≥ 5 | [1+√(3x−17)]/3 | [71,∞) | [5,∞) |
| (v) | 2(x−3)²+1; x ≥ 3 | 3+√((x−1)/2) | [1,∞) | [3,∞) |
| (vi) | −3(x+4)²−5; x < −4 | −4−√(−(x+5)/3) | (−∞,−5) | (−∞,−4) |

For (ii), y = (x+3)²−5 and x+3 < 0 require x = −3−√(y+5), not the positive branch. Since x = −3 is excluded, output −5 is excluded too. For (iv), the original lower bound is 5, not the vertex 1/3, so its smallest output is 71. For (vi), select x+4 < 0 and keep both endpoints open.`,[39]),
 e('Exercise 3.1','4(i)','Solve |x²+1| = 5 over the reals.','The inside is positive for every real x, so x²+1 = 5. Thus x² = 4 and the solution set is {−2,2}. The alternative case x²+1 = −5 has no real roots.',[40]),
 e('Exercise 3.1','4(ii)','Solve |x²+5x+4| = 0.','An absolute value is zero only when its inside is zero. Factor x²+5x+4 = (x+1)(x+4), giving the solution set {−4,−1}.',[40]),
 e('Exercise 3.1','4(iii)','Solve |x²−6x+8| = 4.','The positive case gives x²−6x+4 = 0, so x = 3 ± √5. The negative case gives x²−6x+12 = 0, with negative discriminant −12. Hence the real solution set is {3−√5,3+√5}.',[40]),
 e('Exercise 3.1','4(iv)','Solve |3x²−7x+2| = x²−x+1.','The right side is (x−1/2)²+3/4, which is positive for all real x. Equating the inside to the positive right side gives 2x²−6x+1 = 0, so x = (3 ± √7)/2. Equating it to the negative right side gives 4x²−8x+3 = 0, so x = 1/2 or 3/2. All four satisfy the original equation: {(3−√7)/2,1/2,3/2,(3+√7)/2}.',[40]),
 e('Exercise 3.1','4(v)','Solve |x²−4| < 5.','Write −5 < x²−4 < 5, giving −1 < x² < 9. The lower condition is automatic for real x. Thus −3 < x < 3 and the solution is (−3,3).',[40]),
 e('Exercise 3.1','4(vi)','Solve |x²−3x+2| > 4.','The case x²−3x+2 > 4 gives x²−3x−2 > 0, so x is outside the roots (3 ± √17)/2. The other case x²−3x+2 < −4 would require x²−3x+6 < 0, impossible since its discriminant is −15 and its leading coefficient is positive. Solution: (−∞,(3−√17)/2) ∪ ((3+√17)/2,∞).',[40]),
 e('Exercise 3.1','4(vii)','Solve |x²−5x+6| ≤ x+2.','Require x+2 ≥ 0. The two-sided inequality is −(x+2) ≤ x²−5x+6 ≤ x+2. The upper condition becomes x²−6x+4 ≤ 0, giving [3−√5,3+√5]. The lower condition is x²−4x+8 ≥ 0, always true because it is (x−2)²+4. The obtained interval also satisfies x ≥ −2. Hence the final solution is [3−√5,3+√5].',[40]),
 e('Exercise 3.1','4(viii)','Solve |2x²−3x−5| < 4.','Require −4 < 2x²−3x−5 < 4. The upper inequality gives 2x²−3x−9 < 0, so −3/2 < x < 3. The lower inequality gives 2x²−3x−1 > 0, so x < (3−√17)/4 or x > (3+√17)/4. Intersecting gives (−3/2,(3−√17)/4) ∪ ((3+√17)/4,3). All endpoints are excluded.',[40]),
 e('Exercise 3.2','1(i)','Solve 1/(3x) + 4x/6 = 1, with x ≠ 0.','Multiply by 3x: 1+2x² = 3x. Thus 2x²−3x+1 = (2x−1)(x−1) = 0. The roots 1/2 and 1 both satisfy x ≠ 0. Solution set: {1/2,1}.',[42]),
 e('Exercise 3.2','1(ii)','Solve x/(x+1) + (x+1)/x = 5/2, with x ≠ −1,0.','Multiply by 2x(x+1): 2x²+2(x+1)² = 5x(x+1). Simplifying gives x²+x−2 = (x+2)(x−1) = 0. Both roots pass the denominator restrictions, giving {−2,1}.',[42]),
 e('Exercise 3.2','1(iii)','Solve 1/(x+1) + 2/(x+2) = 7/(x+5).','Exclude x = −1,−2,−5. Clear denominators to get (3x+4)(x+5) = 7(x+1)(x+2). Simplification gives 2x²+x−3 = (2x+3)(x−1) = 0. Neither −3/2 nor 1 is forbidden. Solution set: {−3/2,1}.',[42]),
 e('Exercise 3.2','1(iv)','Solve a/(ax−1) + b/(bx−1) = a+b, preserving the printed parameter-dependent exclusions.','Assume real a,b ≠ 0, as required to write the printed exclusions x ≠ 1/a,1/b. Let s = a+b and p = ab. Clearing denominators gives spx² − (s²+2p)x + 2s = 0. If s ≠ 0, its candidate roots are s/p and 2/s. The root s/p = 1/a+1/b is admissible. The root 2/s is admissible only if a ≠ b; when a = b it is a forbidden pole, leaving x = 2/a. If s = 0, handle the equation before dividing by s: it gives x = 0, which is admissible. Thus for a+b ≠ 0 and a ≠ b the two roots are {(a+b)/(ab),2/(a+b)}; the equal and opposite parameter cases are handled separately as stated.',[43]),
 e('Exercise 3.2','1(v)','Solve (x+1)/(x−1) + (x−1)/(x+1) = 2.','Exclude x = ±1. Multiplying by x²−1 gives (x+1)²+(x−1)² = 2(x²−1), or 2x²+2 = 2x²−2. This is the contradiction 2 = −2, so there is no solution. The solution set is empty; do not introduce a root by cancelling a nonzero constant.',[43]),
 e('Exercise 3.2','1(vi)','Solve 3x²+15x−2√(x²+5x+1) = 2.','Let t = √(x²+5x+1), so t ≥ 0 and x²+5x = t²−1. The equation becomes 3t²−2t−5 = (3t−5)(t+1) = 0. Discard t = −1, leaving t = 5/3. Then 9x²+45x−16 = 0, giving x = 1/3 or −16/3. Both give the required nonnegative radical 5/3 and satisfy the original equation.',[43]),
 e('Exercise 3.2','1(vii)','Solve √(2x+8) + √(x+5) = 7.','The real domain is x ≥ −4. Set t = √(x+5), so t ≥ 1. Then √(2t²−2) = 7−t also requires t ≤ 7. Squaring gives t²+14t−51 = (t−3)(t+17) = 0. Only t = 3 is allowed, giving x = 4. Check: √16+√9 = 4+3 = 7.',[43]),
 e('Exercise 3.2','1(viii)','Solve √(3x+4) = 2 + √(2x−4).','The domain is x ≥ 2. Squaring once gives x+4 = 4√(2x−4). Squaring again gives x²−24x+80 = (x−4)(x−20) = 0. Check both candidates: x = 4 gives 4 = 2+2; x = 20 gives 8 = 2+6. Solution set: {4,20}.',[43]),
 e('Exercise 3.2','1(ix)','Solve √(x+7) + √(x+2) = √(6x+13).','The real domain requires x ≥ −2. Squaring gives √((x+7)(x+2)) = 2x+2, so also require x ≥ −1. Squaring again gives 3x²−x−10 = (3x+5)(x−2) = 0. The candidate −5/3 violates the sign restriction and is extraneous. Check x = 2: 3+2 = 5. Thus the solution set is {2}.',[43]),
 e('Exercise 3.2','1(x)','Solve √(x+5) − √(x−3) = 2.','The domain is x ≥ 3. Isolate the first radical: √(x+5) = 2+√(x−3). Squaring gives x+5 = x+1+4√(x−3), so √(x−3) = 1 and x = 4. The original equation gives 3−1 = 2. Solution set: {4}.',[43]),
 ],exerciseMcqs:[],
 practice:[
 ['Which condition makes ax²+bx+c a quadratic function?','a ≠ 0',['a = 0 always','b must be 0','c must be 0'],'The coefficient of x² must be nonzero for degree two.'],
 ['What is the vertex of a(x−h)²+k?','(h,k)',['(−h,k)','(k,h)','(h,−k)'],'The completed-square form displays the horizontal and vertical vertex coordinates directly.'],
 ['For a > 0 on all real inputs, what occurs at the vertex?','A minimum value',['A maximum value','No extreme value','An infinite function value'],'The squared term is nonnegative and its positive multiple is smallest at zero.'],
 ['For a < 0 on all real inputs, what occurs at the vertex?','A maximum value',['A minimum value','A forbidden input always','No defined output'],'A negative multiple of a square is largest when the square is zero.'],
 ['What is the symmetry axis of ax²+bx+c?','x = −b/(2a)',['x = b/(2a)','y = −b/(2a)','x = −c/a'],'Completing the square locates the vertex input at −b/(2a).'],
 ['Find the minimum of x²+6x+13.','4',['−3','13','−4'],'It equals (x+3)²+4; −3 is the input, not the minimum output.'],
 ['Find the range of (x−2)²−4 over R.','[−4,∞)',['(−∞,−4]','R','(−4,∞)'],'The squared term can be zero, so −4 is included.'],
 ['How many real x-intercepts does −(x−1)²−7 have?','None',['One','Two','Infinitely many'],'The largest output is −7, below the x-axis.'],
 ['Why does a full quadratic parabola generally lack an inverse function?','It is not one-to-one',['Its domain is always empty','Its range contains no real values','It has degree zero'],'Two inputs symmetric about the vertex can share the same output.'],
 ['For f(x)=x² with x ≥ 0, choose the inverse.','√x',['−√x','±√x as one function','x²'],'The nonnegative branch matches the restricted original domain.'],
 ['For f(x)=x² with x ≤ 0, choose the inverse.','−√x',['√x','x²','1/x'],'The inverse must output nonpositive values.'],
 ['What is the inverse domain of f(x)=(x+3)²−5 on x < −3?','(−5,∞)',['[−5,∞)','(−∞,−3)','R'],'The original function approaches but does not attain its vertex output −5.'],
 ['For f(x)=3x²−2x+6 on x ≥ 5, what is its smallest output?','71',['17/3','5','6'],'The allowed branch begins at x = 5, where f(5) = 75−10+6.'],
 ['Which is the inverse of 2(x−3)²+1 on x ≥ 3?','3+√((x−1)/2)',['3−√((x−1)/2)','−3+√((x−1)/2)','√(2x+1)'],'Solve for the nonnegative quantity x−3 before swapping input names.'],
 ['If |F(x)| = d and d > 0, which cases must be considered?','F(x)=d or F(x)=−d',['Only F(x)=d','Only F(x)=0','F(x)>d always'],'The inside may be positive or negative with the same absolute value.'],
 ['How many real solutions can |F(x)| = −2 have?','Zero',['Exactly one','Exactly two','Every real number'],'An absolute value cannot be negative.'],
 ['Which condition is equivalent to |F| < 5?','−5 < F < 5',['F < −5 or F > 5','F = ±5','F ≥ 0 only'],'A strict bound confines the inside between the negative and positive bounds.'],
 ['Which condition is equivalent to |F| > 4?','F < −4 or F > 4',['−4 < F < 4','F = 4 only','F must equal zero'],'A greater absolute value puts the inside outside the central interval.'],
 ['Solve |x²+1| = 5 over R.','x = ±2',['x = ±√6','No solution','x = 4 only'],'The inside is positive, giving x² = 4.'],
 ['Solve |x²−4| < 5.','(−3,3)',['[−3,3]','(−∞,−3) ∪ (3,∞)','R'],'The strict bound gives x² < 9, excluding both endpoints.'],
 ['Before solving |F(x)| ≤ x+2, what condition is necessary?','x+2 ≥ 0',['x+2 < 0','F(x) must be zero','x must equal 2'],'The right side must be nonnegative to bound a nonnegative absolute value.'],
 ['What must be recorded before clearing denominators?','Values making any original denominator zero',['Only positive roots','Only the leading coefficient','An assumption that every candidate is valid'],'Forbidden values remain excluded after algebraic multiplication.'],
 ['What are the excluded inputs in 1/(x+1)+2/(x+2)=7/(x+5)?','−1, −2, −5',['1, 2, 5','0 only','No values'],'Set each original denominator equal to zero.'],
 ['What does the reduction 2 = −2 tell you about an equation?','It has no solution',['Every real input is a solution','x must equal zero','x must equal two'],'A contradiction cannot be satisfied by any permitted input.'],
 ['Why must radical-equation candidates be checked after squaring?','Squaring can introduce extraneous roots',['Squaring always preserves signs','All square roots are negative','Every quadratic root must be rejected'],'The squared equation can hold when the original signs do not match.'],
 ['What is the real domain condition for √(x−3)?','x ≥ 3',['x ≤ 3','x > 0 only','All real x'],'A real square root needs a nonnegative radicand.'],
 ['Solve √(x+5)−√(x−3)=2.','x = 4',['x = 3','x = −4','No solution'],'At 4, the difference is √9−√1 = 2.'],
 ['In √A = 2x+2 with A ≥ 0, what extra sign condition is required?','x ≥ −1',['x ≤ −1','x = 0 only','No sign condition'],'The nonnegative square root requires 2x+2 ≥ 0.'],
 ['When a parameter equation requires division by a+b, what should be checked first?','Whether a+b = 0',['Whether a and b have the same spelling','Whether x is positive only','Whether the coefficient c is 1'],'A zero denominator can remove a valid special case or invalidate a formula.'],
 ['What is the range of −3(x+4)²−5 restricted to x < −4?','(−∞,−5)',['(−∞,−5]','[−5,∞)','R'],'The square is strictly positive on this open branch, so output −5 is not attained.'],
 ]
};
