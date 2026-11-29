const e=(group,number,prompt,answer,pages,courses=['bise2027','dit'])=>({group,number,prompt,answer,pages,courses});
const core=`## What makes a relation a function?

A function assigns exactly one output to every input in its domain. Different inputs may share an output, but one input cannot have two different outputs. The domain is the set of permitted inputs; the codomain is the declared destination set; the range is the set of outputs actually obtained.

**Easy idea:** domain input ki allowed values hain, range woh outputs hain jo waqai milte hain. Codomain aur range ko hamesha same na samjhein. Function hone ke liye har allowed input ka sirf ek output zaroori hai.

For f: ℝ → ℝ given by f(x) = x², the domain and codomain are ℝ, but the range is [0,∞). Negative outputs are in the codomain but are never produced. The same formula with codomain [0,∞) has a different onto classification, showing why the declared sets matter.

## Evaluate a function by substitution

The notation f(a) means the value obtained by replacing every occurrence of the input variable with a. It is not the product of f and a. For f(x) = x² − 1, f(−3) = 8, while f(x − 2) = (x − 2)² − 1 = x² − 4x + 3. Always use brackets when the replacement is an expression.

For a difference quotient [f(a + h) − f(a)]/h, h must be nonzero. If f(x) = 4x + 7, the numerator simplifies to 4h and the quotient equals 4. With a polynomial, expand all powers before cancelling. The quotient is a finite change ratio; it becomes a derivative only after an appropriate limit, which is a later topic.

## Find domain and range carefully

| Type of expression | Domain restriction over the real numbers | Example |
| --- | --- | --- |
| Polynomial | No formula-based restriction | x³ − 3x accepts every real x |
| Rational function | Denominator cannot be zero | (2x − 3)/(x + 1) requires x ≠ −1 |
| Square root | Radicand must be nonnegative | √(x + 2) requires x ≥ −2 |
| Absolute value | No restriction on a real input | ∣x − 5∣ has outputs at least 0 |
| Piecewise function | Use the input conditions for each rule | Evaluate the correct branch at an endpoint |

To find the range, consider all allowed inputs, not just a few convenient values. For y = (x + 2)/(3 − x), rearrange to x = (3y − 2)/(y + 1). Every real output except y = −1 is attainable, so the range is ℝ excluding −1. A denominator exclusion in x does not automatically produce the same excluded value in y.

For a piecewise rule, first find the output set of each branch and then take their union. If one branch gives (−∞,−5] and another gives (−∞,10), the total range is (−∞,10). The endpoint 10 is excluded unless some branch actually reaches it.

## One-to-one, onto and bijective

| Property | Test | What to include in a proof |
| --- | --- | --- |
| Injective, or one-to-one | Equal outputs imply equal inputs | Start with f(x₁) = f(x₂) and deduce x₁ = x₂ |
| Surjective, or onto | Every codomain element has a preimage | Solve f(x) = y for an arbitrary y in the codomain |
| Bijective | Both injective and onto | Check both properties and all domain restrictions |

For f(x) = 3x − 5 from ℝ to ℝ, equal outputs give 3x₁ − 5 = 3x₂ − 5, hence x₁ = x₂. For any real y, x = (y + 5)/3 is real and has output y. Thus the function is bijective.

The vertical line test checks whether a graph gives a function of x: no vertical line may meet it at more than one point. The horizontal line test checks injectivity of a function: no horizontal line may meet its graph more than once. These tests answer different questions.

## Intersections are simultaneous solutions

To find a line’s x-intercept, set y = 0. To find its y-intercept, set x = 0. Plot both points and draw the straight line through them. For y = 2x − 1, the intercepts are (1/2,0) and (0,−1).

When two graphs meet, they have the same x and y. Set their expressions equal to calculate a candidate x, then substitute into either function. Plotting supplies a visual check. The lines y = 2x + 5 and y = −x + 5 meet at (0,5), because 2x + 5 = −x + 5 gives x = 0.

A line and a parabola can have two intersections, one point of tangency or no real intersection. For example, −2x − 1 = x² − 4x gives (x − 1)² = 0. There is one distinct intersection, (1,−3). Do not count a repeated quadratic root as two different points.

## Model statements still need checking

Textbook wording and a displayed formula can occasionally disagree. In Exercise 2.1 Q6 the prose says 60 m while h(0) from the supplied formula is 40 m. State which model you use. In Q8 the formula excludes x = −1 despite the printed declaration ℝ → ℝ. In Q9 the printed positive-real codomain is too large for e^(−x) with positive x. The exercise solutions explain each issue rather than copying an invalid conclusion.

## Avoid these common errors

1. Substitute an entire expression in brackets before expanding.
2. Distinguish a stated codomain from the actual range.
3. Remove forbidden denominator values before claiming a map is defined.
4. A single repeated output disproves injectivity, but a few successful examples do not prove it.
5. Find both coordinates of an intersection and check them in both equations.
6. Follow the prescribed question list: a retained geometric exercise is not deleted just because a separate applications section is excluded.`;
const extra=`## Square-root and cube-root graphs

Start with the parent graph and apply shifts and scale factors. For y = √x + 5, the initial point moves to (0,5), while the domain remains x ≥ 0. For y = −√(x + 1) + 2, the graph starts at (−1,2), is reflected downward and has range y ≤ 2. A negative sign outside the root does not make the input domain negative.

A real cube root accepts negative as well as positive inputs. Thus y = ∛(2x + 1) has domain and range ℝ. In contrast, y = ∛(x² + x − 2) has domain ℝ but its range starts at −∛(9/4), because x² + x − 2 = (x + 1/2)² − 9/4 has a minimum. Applying a cube root does not remove a restriction already present in the inner expression’s range.

For graphs, record the domain, endpoints or turning points, intercepts and a few suitable values. The separately solved Exercise 2.2 Q3 includes exact points and original plots for all seven functions. It remains in the BISE ALP, while the PBTE DIT selection for this chapter stops at Exercise 2.2 Q2.

**BISE exclusion:** section 2.5 and examples 12-13, plus Exercise 2.2 Q4-5, are excluded by the supplied ALP. The retained Exercise 2.1 Q3 and Q6 are still represented because the cut list does not remove them.`;
export default {
 subject:'mathematics',number:2,title:'Functions and Graphs',bookPages:[22,33],reviewedFor:['bise2027','dit'],
 summary:'A function gives one output for each permitted input. Learn to distinguish domain, codomain and range, evaluate expressions, test one-to-one and onto mappings, and find graph intersections. Separate exercise solutions include exact working and original plots. BISE and DIT selections differ, and printed model or domain inconsistencies are explained.',
 scope:'Punjab BISE ALP 2027, PDF page 24: section 2.5, examples 12-13 and Exercise 2.2 Q4-5 are excluded. Exercise 2.1 Q1-10 and Exercise 2.2 Q1-3 remain. PBTE DIT Mathematics-I instead prescribes all of Exercise 2.1 and only Q1-2 of Exercise 2.2.',
 ditScope:'PBTE DIT Mathematics-I customized syllabus, PDF page 18: Unit II prescribes Exercise 2.1 complete and Exercise 2.2 questions 1 and 2. Square/cube-root graph question 3 belongs to the BISE selection, not this DIT exercise pack.',
 notes:core+'\n\n'+extra,ditNotes:core,
 excluded:{topics:['2.5 Real Life Applications, examples 12-13, printed pages 31-32'],exercises:['2.2 Q4 and Q5']},
 exercises:[
 e('Exercise 2.1','1','Evaluate both supplied functions at the four requested inputs.',`For **(a) f(x) = x² − 1**: (i) f(−3) = 8; (ii) f(0) = −1; (iii) f(x − 2) = x² − 4x + 3; (iv) f(x² + 3) = x⁴ + 6x² + 8.\n\nFor **(b) f(x) = √(2x + 3)**: (i) f(−3) is undefined as a real value, since the radicand is −3; (ii) f(0) = √3; (iii) f(x − 2) = √(2x − 1), requiring x ≥ 1/2; (iv) f(x² + 3) = √(2x² + 9), defined for every real x.`,[26]),
 e('Exercise 2.1','2','Simplify the four difference quotients.',`Use [f(a + h) − f(a)]/h with **h ≠ 0**.\n\n| Part | Function | Simplified quotient |\n| --- | --- | --- |\n| i | 4x + 7 | 4 |\n| ii | sin x | 2cos(a + h/2)sin(h/2)/h |\n| iii | x³ + x² − 1 | 3a² + 3ah + h² + 2a + h |\n| iv | tan x | sin h/[h cos(a + h)cos a] |\n\nFor (ii), use the sine-difference identity. For (iii), expand (a + h)³ and (a + h)², subtract f(a), then factor out h. For (iv), combine the tangents using their sine/cosine forms; both cos a and cos(a + h) must be nonzero. No limit has been taken.`,[26]),
 e('Exercise 2.1','3','Express the three geometric quantities as functions.',`**(a)** If the square’s perimeter is P, side = P/4, hence **A(P) = P²/16** for P > 0.\n\n**(b)** From A = πr², r = √(A/π), so **C(A) = 2√(πA)** for A > 0.\n\n**(c)** If a cube has volume V, side = ∛V and surface area **S(V) = 6V^(2/3)** for V > 0. A degenerate zero-size extension can include 0 if explicitly allowed.`,[27]),
 e('Exercise 2.1','4','Find the domain and range of all five functions.',`| Part | Function | Real domain | Range |\n| --- | --- | --- | --- |\n| i | 5 − x | ℝ | ℝ |\n| ii | √(x + 2) | [−2,∞) | [0,∞) |\n| iii | 6x + 7 for x ≤ −2; 4 − 3x for x > −2 | ℝ | (−∞,10) |\n| iv | ∣x − 5∣ | ℝ | [0,∞) |\n| v | (x + 2)/(3 − x) | ℝ excluding 3 | ℝ excluding −1 |\n\nIn (iii), the first branch gives (−∞,−5] and the second gives (−∞,10), so the union is (−∞,10). In (v), solve y(3 − x) = x + 2 for x = (3y − 2)/(y + 1); y = −1 is impossible, and every other y produces an allowed x.`,[27]),
 e('Exercise 2.1','5','Determine the polynomial coefficients from the two function values.',`For f(x) = x³ − ax² + bx + 1, f(2) = −3 gives 9 − 4a + 2b = −3, hence −2a + b = −6. The condition f(−1) = 0 gives −a − b = 0. Therefore b = −a, so −3a = −6. Thus **a = 2, b = −2**. Check: f(2) = 8 − 8 − 4 + 1 = −3 and f(−1) = −1 − 2 + 2 + 1 = 0.`,[27]),
 e('Exercise 2.1','6','Evaluate the stated falling-stone model and identify its inconsistent initial height.',`**Source issue:** the prose says 60 m, but the displayed model is h(x) = 40 − 10x², which gives h(0) = 40 m. They cannot both describe the same initial height.\n\nUsing the **displayed model**: (i-a) h(1) = **30 m**; (i-b) h(1.5) = 40 − 22.5 = **17.5 m**; (i-c) h(1.7) = 40 − 28.9 = **11.1 m**. (ii) Ground contact requires 40 − 10x² = 0; the physical root is **x = 2 s**. Its physical time interval before impact is 0 ≤ x ≤ 2.\n\nIf the intended starting height were 60 m while retaining the same quadratic coefficient, the corrected model would instead be 60 − 10x², giving 50, 37.5 and 31.1 m, and impact at √6 s. This is a possible correction, not a silent replacement of the printed formula.`,[27]),
 e('Exercise 2.1','7','Domain, range, injectivity and surjectivity of 3x − 5.',`**(i)** Domain = ℝ and range = ℝ. **(ii)** If 3x₁ − 5 = 3x₂ − 5, then x₁ = x₂, so f is one-to-one. **(iii)** For arbitrary y ∈ ℝ, choose x = (y + 5)/3. It is in the domain and f(x) = y, proving onto ℝ. The function is therefore bijective.`,[27]),
 e('Exercise 2.1','8','Analyse (2x − 3)/(x + 1), including the printed domain issue.',`The declaration f: ℝ → ℝ is **not valid as printed**, because x = −1 makes the denominator zero. Work with the natural domain **ℝ excluding −1**.\n\n**(i)** Solving y = (2x − 3)/(x + 1) gives x = (y + 3)/(2 − y), so the range is **ℝ excluding 2**. For y = 2 the original equation would say 2x + 2 = 2x − 3, impossible.\n\n**(ii)** With codomain ℝ, the corrected-domain map is not onto, because output 2 has no preimage. If the codomain is changed to ℝ excluding 2, it is onto that smaller codomain.\n\n**(iii)** For allowed inputs, equality of outputs gives (2x₁ − 3)(x₂ + 1) = (2x₂ − 3)(x₁ + 1). Cancelling terms gives 5x₁ = 5x₂, so the map is injective. State the corrected domain before making this claim.`,[27]),
 e('Exercise 2.1','9','Check the claim that e^(−x) maps positive reals bijectively onto positive reals.',`For strictly positive x, **0 < e^(−x) < 1**. The function is strictly decreasing, hence one-to-one, but its range is **(0,1)**, not all positive reals. For example, 2 has no positive preimage. Therefore the printed map **ℝ⁺ → ℝ⁺ is not bijective**.\n\nA valid corrected statement is f: (0,∞) → (0,1), f(x) = e^(−x). For any y in (0,1), the unique positive preimage is x = −ln y. If a convention includes 0 in ℝ⁺, the endpoint 1 is included in the range, but the map still is not onto all nonnegative reals.`,[27]),
 e('Exercise 2.1','10','Classify x³ − 3x from ℝ to ℝ.',`It is **not injective**: g(0) = g(√3) = g(−√3) = 0, although these inputs differ. It is **surjective onto ℝ**: the polynomial is continuous, tends to −∞ as x tends to −∞ and to +∞ as x tends to +∞. The intermediate value theorem therefore gives an input for every real output. It is onto but not bijective.`,[27]),
 e('Exercise 2.2','1','Plot each line and its intersections with both coordinate axes.',`Set y = 0 for the x-intercept and x = 0 for the y-intercept. Join the two plotted points with a straight line.\n\n| Part | Line | x-intercept | y-intercept |\n| --- | --- | --- | --- |\n| i | y = −5x + 10 | (2,0) | (0,10) |\n| ii | y = 2x − 1 | (1/2,0) | (0,−1) |\n| iii | y = x/2 − 3 | (6,0) | (0,−3) |\n| iv | y = 3x + 3/2 | (−1/2,0) | (0,3/2) |\n\nThe original plots below show the four lines with the intercept points marked.`,[32]),
 e('Exercise 2.2','2','Graph and solve all eight pairs of functions.',`Set f(x) = g(x), solve for x and substitute to find y. The plotted intersections below agree with these exact checks.\n\n| Part | Equation after equating outputs | Intersection point(s) |\n| --- | --- | --- |\n| i | 2x + 5 = −x + 5 | (0,5) |\n| ii | 3x − 2 = 10 − x | (3,7) |\n| iii | 2x − 4 = 3x − 1 | (−3,−10) |\n| iv | −3x − 4 = x/2 + 3 | (−2,2) |\n| v | x² − 5x + 4 = 0 | (1,0), (4,3) |\n| vi | x² − x − 12 = 0 | (−3,−5), (4,16) |\n| vii | (x − 1)² = 0 | (1,−3), one distinct tangent point |\n| viii | x² − 4x − 4 = 0 | (2 − 2√2, 8 − 2√2), (2 + 2√2, 8 + 2√2) |\n\nFor (viii), the approximate points are (−0.828,5.172) and (4.828,10.828). Approximate plotting coordinates do not replace the exact answers.`,[32,33]),
 e('Exercise 2.2','3','Graph all seven retained root functions.',`The plots use the following domain/range checks and selected exact points.\n\n| Part | Function | Domain | Range | Points or special features |\n| --- | --- | --- | --- | --- |\n| i | √(3x) | [0,∞) | [0,∞) | (0,0), (1/3,1), (4/3,2), (3,3) |\n| ii | √x + 5 | [0,∞) | [5,∞) | (0,5), (1,6), (4,7), (9,8) |\n| iii | −√x/2 | [0,∞) | (−∞,0] | (0,0), (1,−1/2), (4,−1), (9,−3/2) |\n| iv | −√(x + 1) + 2 | [−1,∞) | (−∞,2] | (−1,2), (0,1), (3,0), (8,−1) |\n| v | ∛(2x + 1) | ℝ | ℝ | (−9/2,−2), (−1,−1), (−1/2,0), (0,1), (7/2,2) |\n| vi | 2∛x − 3 | ℝ | ℝ | (−8,−7), (−1,−5), (0,−3), (1,−1), (8,1) |\n| vii | ∛(x² + x − 2) | ℝ | [−∛(9/4),∞) | zeros at −2 and 1; minimum at x = −1/2 |\n\nFor (vii), complete the square inside the cube root: x² + x − 2 = (x + 1/2)² − 9/4. The real cube-root function is increasing, so its minimum output is −∛(9/4), approximately −1.310. This graph is symmetric about x = −1/2.`,[33],['bise2027'])
 ],
 diagrams:{'Exercise 2.2:1':['functions-2-2-intercepts.svg'],'Exercise 2.2:2':['functions-2-2-intersections-a.svg','functions-2-2-intersections-b.svg'],'Exercise 2.2:3':['functions-2-2-roots-a.svg','functions-2-2-roots-b.svg']},
 exerciseMcqs:[],
 practice:[
 ['What is required for a relation to be a function?','Exactly one output for each domain input',['Every output must have two inputs','Every input must have two outputs','Domain and range must be identical'],'The uniqueness condition applies to the output of each permitted input.'],
 ['For x² from ℝ to ℝ, what is its range?','[0,∞)',['ℝ','(0,∞)','(−∞,0]'],'A square is nonnegative and every nonnegative value is attained.'],
 ['Which test distinguishes a graph of y as a function of x?','Vertical line test',['Horizontal line test alone','Testing only the origin','Counting turning points'],'A vertical line cannot meet a function graph twice.'],
 ['Which test checks whether a function is one-to-one?','Horizontal line test',['Vertical line test alone','Checking only x = 0','Testing only positive outputs'],'A horizontal line meeting two points reveals repeated outputs.'],
 ['If f(x) = x² − 1, what is f(x − 2)?','x² − 4x + 3',['x² − 3','x² − 4','x² + 4x + 3'],'Substitute x − 2 in brackets before expanding.'],
 ['For f(x) = 4x + 7, find [f(a+h) − f(a)]/h for h ≠ 0.','4',['4h','7','4a'],'The numerator is 4h.'],
 ['What is the real domain of (2x − 3)/(x + 1)?','ℝ excluding −1',['ℝ','ℝ excluding 2','[−1,∞)'],'The denominator cannot be zero.'],
 ['Which value is missing from the range of (2x − 3)/(x + 1)?','2',['−1','0','−3'],'Setting the output to 2 leads to the contradiction 2 = −3.'],
 ['For ∣x − 5∣, which range is correct?','[0,∞)',['ℝ','[5,∞)','(−∞,5]'],'Absolute value cannot be negative and reaches zero at x = 5.'],
 ['What makes a function onto its codomain?','Every codomain element has a preimage',['Every input has two outputs','The domain must be finite','Its graph must be a straight line'],'Surjectivity compares the actual range with the specified codomain.'],
 ['What does bijective mean?','Both injective and surjective',['Only injective','Only surjective','Neither property'],'Both unique preimages and full codomain coverage are required.'],
 ['For f(x) = 3x − 5 from ℝ to ℝ, which input gives output y?','(y + 5)/3',['3y − 5','(y − 5)/3','3(y + 5)'],'Solve y = 3x − 5.'],
 ['Why is x³ − 3x not injective on ℝ?','Distinct inputs 0 and √3 both give 0',['It has no real inputs','All its outputs are negative','It is constant'],'A single repeated output at distinct inputs disproves injectivity.'],
 ['For positive x, what is the range of e^(−x)?','(0,1)',['(0,∞)','[1,∞)','ℝ'],'The output is positive and strictly less than 1.'],
 ['The model h(t) = 40 − 10t² gives which initial height?','40 m',['60 m','10 m','0 m'],'Initial height is h(0), so conflicting prose cannot change the formula.'],
 ['Where does y = 2x − 1 meet the y-axis?','(0,−1)',['(1/2,0)','(0,1)','(−1,0)'],'Set x = 0.'],
 ['Where do y = 2x + 5 and y = −x + 5 meet?','(0,5)',['(5,0)','(1,7)','(−1,3)'],'Equating expressions gives 3x = 0.'],
 ['How many distinct real intersections arise from (x − 1)² = 0?','One',['Two distinct points','None','Infinitely many'],'A double root can describe one tangent point.'],
 ['The ranges of two piecewise branches are (−∞,−5] and (−∞,10). Find their union.','(−∞,10)',['(−∞,−5]','[−5,10]','ℝ'],'The first set is contained in the second.'],
 ['A square has perimeter P. Which expression gives its area?','P²/16',['P²/4','4P²','P/4'],'The side is P/4, and area is its square.'],
 ['What is the domain of √(x + 2)?','[−2,∞)',['[0,∞)','ℝ','(−∞,−2]'],'Require x + 2 ≥ 0.',true],
 ['What is the initial point of y = √x + 5?','(0,5)',['(5,0)','(−5,0)','(0,0)'],'The parent root graph shifts upward by 5.',true],
 ['What is the greatest output of y = −√(x + 1) + 2?','2',['−1','0','There is no greatest output'],'The subtracted root is nonnegative; its smallest value is 0.',true],
 ['Does a real cube root accept negative inputs?','Yes',['No','Only when they are integers','Only zero is allowed'],'Every real number has a real cube root.',true],
 ['What is the range of 2∛x − 3 on ℝ?','ℝ',['[−3,∞)','(−∞,−3]','[0,∞)'],'The cube-root function already has all real outputs.',true],
 ['For y = √(3x), which point lies on the graph?','(3,3)',['(3,9)','(−3,3)','(0,3)'],'√(3 × 3) = 3.',true],
 ['Where is the minimum of x² + x − 2 attained?','x = −1/2',['x = 1/2','x = 0','x = −2'],'Complete the square: (x + 1/2)² − 9/4.',true],
 ['What is the smallest output of ∛(x² + x − 2)?','−∛(9/4)',['0','−2','No lower bound'],'The cube root is increasing and the inner minimum is −9/4.',true],
 ['Which x-values give zero output for ∛(x² + x − 2)?','−2 and 1',['−1 and 2','0 and 1','Only −1/2'],'The radicand factors as (x + 2)(x − 1).',true],
 ['Which graph question is retained by BISE but not the reviewed DIT Chapter 2 selection?','Exercise 2.2 Q3',['Exercise 2.1 Q1','Exercise 2.2 Q1','Exercise 2.2 Q2'],'PBTE specifies only questions 1 and 2 of Exercise 2.2.',true]
 ]
};
