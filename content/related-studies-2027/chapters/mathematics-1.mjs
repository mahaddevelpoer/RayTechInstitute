const core=`## Complex numbers in simple language

A complex number has the form z = a + bi, where a and b are real and i² = -1. Its real part is a and its imaginary part is the real coefficient b, not bi. A real number is the special case b = 0. The ordered pair (a,b) is another way to identify the same number.

**Easy idea:** a + bi mein a real-axis ki position aur b imaginary-axis ki position batata hai. i ko unknown variable samajh kar solve nahi karna; uska square hamesha -1 hai.

### Powers of i

The cycle is i, -1, -i, 1 and then repeats. Write an integer exponent as 4k + r. Since i⁴ = 1, iⁿ = iʳ. For instance i²⁷ = i³ = -i. For any integer n, four consecutive powers beginning at iⁿ sum to zero after factoring out iⁿ.

## Operations, conjugate and modulus

Add or subtract real parts and imaginary coefficients separately. Thus (2 + 3i) + (4 - i) = 6 + 2i. Multiply by expansion and replace i² with -1: (2 + 3i)(1 - i) = 5 + i.

| Concept | Formula for z = a + bi | Example |
| --- | --- | --- |
| Conjugate | z̄ = a - bi | conjugate of 2 - 3i is 2 + 3i |
| Modulus | ∣z∣ = √(a² + b²) | ∣3 - 4i∣ = 5 |
| Product with conjugate | zz̄ = a² + b² | (3 - 4i)(3 + 4i) = 25 |
| Reciprocal, z ≠ 0 | 1/z = (a - bi)/(a² + b²) | 1/(3 + 4i) = (3 - 4i)/25 |

For division, multiply numerator and denominator by the denominator's conjugate. Do not change only the denominator. For example, (1 + i)/(2 - i) = (1 + i)(2 + i)/5 = (1 + 3i)/5. Division by zero is undefined.

The real and imaginary parts can be recovered from z and z̄: Re(z) = (z + z̄)/2 and Im(z) = (z - z̄)/(2i). The second expression gives the real number b. Also, |z|² = zz̄. These identities follow by substituting a + bi and cancelling terms.

## Argand diagram

An Argand diagram is a coordinate plane with a real horizontal axis and an imaginary vertical axis. Plot 3 - 2i at (3,-2). Its modulus is the distance from the origin, √13. Conjugation reflects a point in the real axis: 3 - 2i and 3 + 2i are mirror images.

When plotting, label both axes and use the same length scale on each. A point's distance cannot be negative. Negative polar radius, where a polar-coordinate exercise uses one, means reverse direction along the specified ray; it is not a negative modulus.

## Equality and square roots

Two complex numbers a + bi and c + di are equal exactly when a = c and b = d. Expand an equation first, then compare its real and imaginary parts. For example, (x + iy)(1 + i) = 4 + 2i gives x - y = 4 and x + y = 2, so x = 3 and y = -1.

To solve (p + qi)² = a + bi, compare p² - q² = a and 2pq = b. Also p² + q² = √(a² + b²). Adding and subtracting gives p² = (|z| + a)/2 and q² = (|z| - a)/2. Choose signs so 2pq = b. Unless z = 0, there are two opposite roots.

For example, the roots of 8 - 6i are ±(3 - i): squaring 3 - i gives 9 - 6i - 1 = 8 - 6i. A useful final check is to square each proposed root. Giving only the positive-looking root misses the second solution.

## Complex polynomials and linear factors

A polynomial of degree n has n complex roots when multiplicity is counted. If r is a root, z - r is a factor. A repeated root requires a repeated factor. For polynomials with real coefficients, non-real roots occur in conjugate pairs, but this need not hold when the coefficients are complex.

Start a quartic containing only z⁴ and z² by setting u = z². Solve the quadratic in u, then solve each z² = u over the complex numbers. For example, z⁴ + 3z² - 4 = 0 becomes (u - 1)(u + 4) = 0, giving z = ±1 and ±2i. Stopping at u = 1 or -4 is not the answer to the original equation.

### Completing the square

For az² + bz + c = 0, first divide by a. Add the square of half the z coefficient to both sides. In z² + 4z + 13 = 0, write (z + 2)² = -9 and obtain z = -2 ± 3i. To factor the original polynomial, use both roots: (z + 2 - 3i)(z + 2 + 3i).

### Finding a polynomial from its roots

Roots determine the factors, but not the leading coefficient. Write P(z) = k times the product of its root factors, then use the supplied value such as P(1) = 20 to find k. Check both the zeros and the specified value. A monic polynomial is justified only when the question asks for one or the condition makes k = 1.

## Common mistakes

1. Replace i² by -1 when multiplying; do not treat it as +1.
2. Conjugate every required factor, not just the nearest symbol.
3. Compare real/imaginary parts only after collecting like terms.
4. Include both square roots and every root of a higher-degree polynomial.
5. Check a denominator is nonzero before cancelling or forming a reciprocal.

**Source:** supplied PECTAA Mathematics 11, printed pages 1-11. The DIT selection includes Exercises 1.1-1.3. BISE additionally retains the separate roots-of-unity material and the surviving coordinate-plotting question described below.`;
const extra=`## BISE extension: cube and fourth roots of unity

The cube roots of unity solve z³ = 1. Factor z³ - 1 = (z - 1)(z² + z + 1). Write the two non-real roots as ω = (-1 + i√3)/2 and ω² = (-1 - i√3)/2. Then ω³ = 1 and 1 + ω + ω² = 0. Reduce powers modulo 3 when simplifying expressions involving ω.

The fourth roots of unity are 1, -1, i and -i. Their sum is zero and product is -1. The fourth roots of a positive real a⁴ are a, -a, ai and -ai. The cube roots of a nonzero real t³ can be written t, tω and tω², including when t is negative.

The book reuses section number 1.4.1: the roots-of-unity material is on printed pages 12-13, while the excluded polar-form material is on pages 15-18. **The ALP deletion of polar form does not delete roots of unity.** Follow title and page as well as section number.

## Surviving polar-coordinate plotting

The supplied ALP removes Exercise 1.5 questions 2-22, leaving question 1. Its task is to plot supplied polar coordinates, not to teach the deleted polar-form applications. Locate the angle ray and the signed radius. A negative radius plots on the opposite ray. The exercise solution gives Cartesian coordinates and a labelled diagram for checking the eight positions.

**BISE scope:** polar-form operations, examples 12-16, real-world complex-number applications and examples 17-18 are excluded as specified by the supplied ALP PDF page 24. The DIT Chapter 1 selection does not include this BISE extension.`;
const e=(group,number,prompt,answer,pages,courses=['bise2027','dit'])=>({group,number,prompt,answer,pages,courses});
export default {
 subject:'mathematics',number:1,title:'Complex Numbers',bookPages:[1,21],reviewedFor:['bise2027','dit'],
 summary:'Complex numbers extend real numbers using i² = -1. Learn to calculate with a + bi, use conjugates and modulus, compare real and imaginary parts, find square roots and factor polynomials. Separate exercise solutions preserve textbook numbers; the DIT and Punjab BISE selections are clearly distinguished.',
 scope:'BISE ALP 2027 and PBTE DIT Mathematics-I customized syllabus, separately selected. Original textbook question numbers are preserved. Polar-form deletions are matched by title and page because the book repeats section number 1.4.1.',
 notes:core+'\n\n'+extra,ditNotes:core,
 excluded:{topics:['Polar-form material and examples 12-16, printed pages 15-18','Real-world applications and examples 17-18, printed pages 19-20'],exercises:['1.5 Q2-22']},
 exercises:[
 e('Exercise 1.1','1','Find multiplicative inverses of (-4,7), (√2,-√5) and (1,0).',`Use 1/(a + bi) = (a - bi)/(a² + b²). (i) -4 + 7i has inverse **(-4 - 7i)/65**. (ii) √2 - i√5 has squared modulus 2 + 5 = 7, giving **(√2 + i√5)/7**. (iii) The inverse of 1 is **1**. Multiplying each number by its inverse gives 1.`,[5]),
 e('Exercise 1.1','2','Write the four supplied fractions in a + bi form: (2-7i)/(4+5i), (-2+3i)²/(1+i), i/(1+i), and (4+3i)²/(4-3i).',`(i) Multiply by (4 - 5i)/(4 - 5i): numerator = -27 - 38i and denominator = 41, so **-27/41 - (38/41)i**. (ii) (-2 + 3i)² = -5 - 12i; multiplication by 1 - i gives -17 - 7i over 2, so **-17/2 - (7/2)i**. (iii) i(1 - i)/2 = **1/2 + i/2**. (iv) (4 + 3i)² = 7 + 24i; multiplying by 4 + 3i gives -44 + 117i over 25, so **-44/25 + (117/25)i**.`,[5]),
 e('Exercise 1.1','3','Prove that z̄ = z if and only if z is real.',`Let z = a + bi. If z̄ = z, then a - bi = a + bi, so 2bi = 0 and b = 0. Hence z is real. Conversely, if z is real, b = 0 and conjugation leaves z unchanged. Both directions are needed for “if and only if”.`,[5]),
 e('Exercise 1.1','4','Prove the identities for Re(z), Im(z) and |z|².',`Write z = a + bi and z̄ = a - bi. (i) (z + z̄)/2 = 2a/2 = **a = Re(z)**. (ii) (z - z̄)/(2i) = 2bi/(2i) = **b = Im(z)**. (iii) zz̄ = (a + bi)(a - bi) = a² + b² = **|z|²**.`,[5]),
 e('Exercise 1.1','5','For z₁ = 2+i, z₂ = 3-2i, z₃ = 1+3i, find z̄₁z̄₃/z₂.',`Conjugate both numerator factors: (2 - i)(1 - 3i) = -1 - 7i. Divide by 3 - 2i using 3 + 2i: (-1 - 7i)(3 + 2i)/13 = **11/13 - (23/13)i**. Conjugating only z₁ would solve a different expression.`,[5]),
 e('Exercise 1.1','6','For z₁ = 2+7i and z₂ = -5+3i, evaluate the four given moduli.',`(i) 2z₁ - 4z₂ = 24 + 2i, so its modulus is √580 = **2√145**. (ii) 3z₁ + 2z̄₁ = 10 + 7i, giving **√149**. (iii) -7z₂ + 2z̄₂ = 25 - 27i, giving **√1354**. (iv) z₁ + z₂ = -3 + 10i, whose modulus is √109. Therefore |(z₁ + z₂)³| = (√109)³ = **109√109**.`,[5]),
 e('Exercise 1.1','7','Show that iⁿ⁺¹ + iⁿ⁺² + iⁿ⁺³ + iⁿ⁺⁴ = 0.',`Factor out iⁿ⁺¹. The remaining sum is 1 + i + i² + i³ = 1 + i - 1 - i = 0. Thus the product is zero for every natural n.`,[5]),
 e('Exercise 1.1','8','Find the least positive integer n for which ((1+i)/(1-i))²ⁿ = 1.',`The fraction equals (1 + i)²/2 = i. Its 2n-th power is i²ⁿ = (-1)ⁿ. This is 1 exactly when n is even. The least positive value is **n = 2**, not 4, because the printed exponent is 2n.`,[5]),
 e('Exercise 1.1','9','Show why iⁿ = iʳ when r is the remainder on dividing n by 4.',`Write n = 4k + r with 0 ≤ r < 4. Then iⁿ = (i⁴)ᵏiʳ = 1ᵏiʳ = iʳ. This also explains the cycle 1, i, -1, -i.`,[5]),
 e('Exercise 1.2','1','Find real x,y in the three printed complex equations.',`(i) i(5 - i)(3 + 4i) = -17 + 19i. Comparing with x + iy + 2 - 3i gives **x = -19, y = 22**. (ii) (2 - 3i)(-5 + 5i)(-3i/5) = 15 - 3i. The left side (x + iy)(1 - i) is (x + y) + i(y - x). Solve x + y = 15 and y - x = -3: **x = 9, y = 6**. (iii) x/(2 + i) + y/(3 - i) = 4 + 5i becomes 4x + 3y = 40 and -2x + y = 50 after comparing parts and clearing denominators. Hence **x = -11, y = 28**.`,[7]),
 e('Exercise 1.2','2','If z₁ = -13+24i and z₂ = x+yi, with z₁-z₂ = -27+15i, find x,y.',`Rearrange z₂ = z₁ - (-27 + 15i) = 14 + 9i. Thus **x = 14, y = 9**. Substitution gives -13 + 24i - (14 + 9i) = -27 + 15i.`,[8]),
 e('Exercise 1.2','3','Solve the three equations (x+iy)² = 25+60i, 64+48i, and (2i-3)/(3+i).',`Use x² - y² = a, 2xy = b and x² + y² = |a + bi|. (i) Modulus 65 gives x² = 45 and y² = 20; the roots are **±(3√5 + 2√5 i)**. (ii) Modulus 80 gives x² = 72 and y² = 8; roots are **±(6√2 + 2√2 i)**. (iii) Rationalising gives (-7 + 9i)/10 with modulus √130/10. The roots are **±(√((√130-7)/20) + i√((√130+7)/20))**. In each pair both signs change together.`,[8]),
 e('Exercise 1.2','4','For z₁ = 2+3i and z₂ = 1-α, find real α when Im(z₁z₂) = 7.',`Since z₂ is real, Im(z₁z₂) = 3(1 - α). Set 3 - 3α = 7 to obtain **α = -4/3**.`,[8]),
 e('Exercise 1.2','5','Find x,y,a,b when z₁=x+yi, z₂=a+bi, z₁+z₂=10+4i and z₁-z₂=6+2i.',`Add the equations: 2z₁ = 16 + 6i, so z₁ = 8 + 3i. Subtract them: 2z₂ = 4 + 2i, so z₂ = 2 + i. Therefore **x = 8, y = 3, a = 2, b = 1**.`,[8]),
 e('Exercise 1.2','6','Prove conjugate(z₁z₂) = z̄₁z̄₂.',`Let z₁ = a + bi and z₂ = c + di. Their product is (ac - bd) + i(ad + bc); its conjugate is (ac - bd) - i(ad + bc). Expanding (a - bi)(c - di) gives exactly the same expression.`,[8]),
 e('Exercise 1.2','7','Find both square roots of -7-24i, 8-6i, -15-36i and 119+120i.',`(i) **±(3 - 4i)**, because (3 - 4i)² = -7 - 24i. (ii) **±(3 - i)**, because 9 - 6i - 1 = 8 - 6i. (iii) **±(2√3 - 3√3 i)**, whose square is 12 - 27 - 36i. (iv) **±(12 + 5i)**, whose square is 144 - 25 + 120i.`,[8]),
 e('Exercise 1.2','8','Find the square roots of 13-20√3 i and represent them on an Argand diagram.',`The modulus of 13 - 20√3 i is √(169 + 1200) = 37. Hence x² = (37 + 13)/2 = 25 and y² = (37 - 13)/2 = 12, with xy negative. The roots are **5 - 2√3 i** and **-5 + 2√3 i**. Plot the points (5,-2√3) and (-5,2√3), opposite each other across the origin. Squaring either root returns the given number.`,[8]),
 e('Exercise 1.2','9','Solve (-7+i)(x+iy)+(-1-5i) = i(11-i) for real x,y.',`Expand and compare: -7x - y = 2 and x - 7y = 16. Multiplying the second equation by 7 and adding gives -50y = 114, so **y = -57/25** and **x = 1/25**.`,[8]),
 e('Exercise 1.2','10','Solve (5-2i)(x+iy)+3 = i(11-i)-4i.',`The right side is 1 + 7i. Compare parts: 5x + 2y = -2 and -2x + 5y = 7. Eliminate y to obtain 29x = -24, then **x = -24/29, y = 31/29**.`,[8]),
 e('Exercise 1.2','11','Solve (x-2)/(2+i) + (y-3)/(2-i) = 4i.',`Rationalise the two denominators. The real part gives 2(x + y - 5)/5 = 0, so x + y = 5. The imaginary part gives (-x + y - 1)/5 = 4, so y - x = 21. Therefore **x = -8, y = 13**.`,[8]),
 e('Exercise 1.2','12','For z₁=4+5i and z₂=α-2i, find real α when Re(z₁z₂)=20.',`Expand: (4 + 5i)(α - 2i) = (4α + 10) + i(5α - 8). Hence 4α + 10 = 20 and **α = 5/2**.`,[8]),
 e('Exercise 1.3','1','Factor the eight printed quadratic expressions over the complex numbers.',`Use A² + B² = (A + iB)(A - iB), and complete squares where needed.

| Part | Expression | Factors |
| --- | --- | --- |
| i | a² + 4b² | (a + 2bi)(a - 2bi) |
| ii | 9a² + 16b² | (3a + 4bi)(3a - 4bi) |
| iii | 3x² + 3y² | 3(x + iy)(x - iy) |
| iv | 144x² + 225y² | 9(4x + 5iy)(4x - 5iy) |
| v | z² - 2iz - 1 | (z - i)² |
| vi | z² + 6z + 13 | (z + 3 - 2i)(z + 3 + 2i) |
| vii | z² + 4z + 5 | (z + 2 - i)(z + 2 + i) |
| viii | 2z² - 22z + 65 | 2(z - (11+3i)/2)(z - (11-3i)/2) |`,[11]),
 e('Exercise 1.3','2','Factor all eight supplied polynomials into linear factors.',`For a polynomial in z², first solve the quadratic in u = z². Preserve any leading coefficient.

| Part | Expression | Linear factorisation |
| --- | --- | --- |
| i | z³ + 8 | (z + 2)(z - 1 - i√3)(z - 1 + i√3) |
| ii | z³ - 27 | (z - 3)(z + 3/2 - 3i√3/2)(z + 3/2 + 3i√3/2) |
| iii | z³ - 2z² + 16z - 32 | (z - 2)(z - 4i)(z + 4i) |
| iv | z⁴ + 21z² - 100 | (z - 2)(z + 2)(z - 5i)(z + 5i) |
| v | z⁴ - 16 | (z - 2)(z + 2)(z - 2i)(z + 2i) |
| vi | z⁴ + 3z² - 4 | (z - 1)(z + 1)(z - 2i)(z + 2i) |
| vii | z⁴ + 5z² + 6 | (z - i√2)(z + i√2)(z - i√3)(z + i√3) |
| viii | z⁴ - 32z² - 3969 | (z - 9)(z + 9)(z - 7i)(z + 7i) |`,[11]),
 e('Exercise 1.3','3','Solve z⁴ + 7z² - 144 = 0 and give its linear factors.',`Put u = z². Then u² + 7u - 144 = (u - 9)(u + 16) = 0. Thus z² = 9 or -16, giving **z = 3, -3, 4i, -4i**. The factorisation is **(z - 3)(z + 3)(z - 4i)(z + 4i)**.`,[11]),
 e('Exercise 1.3','4','Solve the six printed quadratic equations by completing the square.',`Divide by the coefficient of z², then complete the square:

| Part | Completed square | Both roots |
| --- | --- | --- |
| i: 2z²-3z+4=0 | (z - 3/4)² = -23/16 | (3 ± i√23)/4 |
| ii: z²-6z+30=0 | (z - 3)² = -21 | 3 ± i√21 |
| iii: 3z²-18z+50=0 | (z - 3)² = -23/3 | 3 ± i√69/3 |
| iv: z²+4z+13=0 | (z + 2)² = -9 | -2 ± 3i |
| v: 2z²+6z+9=0 | (z + 3/2)² = -9/4 | (-3 ± 3i)/2 |
| vi: 3z²-5z+7=0 | (z - 5/6)² = -59/36 | (5 ± i√59)/6 |`,[11]),
 e('Exercise 1.3','5','Solve the six supplied higher-degree equations.',`Factor before dividing so that a possible zero root is not lost.

| Part | Useful factorisation | All roots |
| --- | --- | --- |
| i: 2z⁴-32z=0 | 2z(z³ - 16) | 0 and t, tω, tω², where t = ∛16 and ω = (-1+i√3)/2 |
| ii: 3z⁵-243z=0 | 3z(z⁴ - 81) | 0, ±3, ±3i |
| iii: 5z⁵-5z=0 | 5z(z⁴ - 1) | 0, ±1, ±i |
| iv: z³-5z²+z-5=0 | (z - 5)(z² + 1) | 5, ±i |
| v: 4z⁴-25z²-21=0 | (z² - 7)(4z² + 3) | ±√7, ±i√3/2 |
| vi: z³+z²+z+1=0 | (z + 1)(z² + 1) | -1, ±i |

In part (i), tω and tω² explicitly mean -t/2 + it√3/2 and -t/2 - it√3/2. The notation does not omit either non-real root.`,[11]),
 e('Exercise 1.3','6','Find a cubic with zeros 3, -2i, 2i and P(1)=20.',`P(z) = k(z - 3)(z + 2i)(z - 2i) = k(z - 3)(z² + 4). At z = 1, -10k = 20, so k = -2. Therefore **P(z) = -2(z - 3)(z² + 4) = -2z³ + 6z² - 8z + 24**.`,[11]),
 e('Exercise 1.3','7','Find a quartic with zeros 2i, -2i, 1, -1 and P(2)=240.',`P(z) = k(z² + 4)(z² - 1). At z = 2, P(2) = 24k = 240, hence k = 10. Thus **P(z) = 10(z² + 4)(z² - 1) = 10z⁴ + 30z² - 40**.`,[11]),
 e('Exercise 1.3','8','Find a quartic with zeros 4, -4, 1+i, 1-i and P(2)=72.',`P(z) = k(z² - 16)((z - 1)² + 1). At z = 2 the factor product is -24, so k = -3. Therefore **P(z) = -3(z² - 16)(z² - 2z + 2)**. Substitution gives P(2) = 72, and each of the four stated zeros cancels one factor.`,[11]),
 e('Exercise 1.4','1','Find all three cube roots of 8, -8, -27, 64 and -125.',`Let ω = (-1 + i√3)/2. The sets of roots are (i) **{2,2ω,2ω²}**, (ii) **{-2,-2ω,-2ω²}**, (iii) **{-3,-3ω,-3ω²}**, (iv) **{4,4ω,4ω²}**, and (v) **{-5,-5ω,-5ω²}**. Each set contains three distinct roots; cubing any member gives the required real number because ω³ = 1.`,[13],['bise2027']),
 e('Exercise 1.4','2','Find the fourth roots of 16, 81 and 625 and show each set sums to zero.',`The respective sets are **{2,-2,2i,-2i}**, **{3,-3,3i,-3i}** and **{5,-5,5i,-5i}**. In each set the real pair cancels and the imaginary pair cancels, giving a sum of zero. Raising each member to the fourth power gives 16, 81 or 625.`,[13],['bise2027']),
 e('Exercise 1.4','3','Show that 1 + ωⁿ + ω²ⁿ = 3 when n is a multiple of 3.',`Write n = 3k. Then ωⁿ = (ω³)ᵏ = 1 and ω²ⁿ = 1, so the sum is 1 + 1 + 1 = **3**. The condition on n is essential: for a non-real ω and other remainder classes the sum is zero.`,[13],['bise2027']),
 e('Exercise 1.4','4','Evaluate the two seventh/fifth-power expressions built from -1 ± √(-3).',`Take √(-3) = i√3. (i) The two bases (-1 ± i√3)/2 are ω and ω². Their seventh powers sum to ω⁷ + ω¹⁴ = ω + ω² = **-1**. (ii) The unhalved bases are 2ω and 2ω². Their fifth powers sum to 32(ω⁵ + ω¹⁰) = 32(ω² + ω) = **-32**.`,[13],['bise2027']),
 e('Exercise 1.4','5','Prove the product of the first 2n factors (1-ω+ω²)(1-ω²+ω⁴)(1-ω⁴+ω⁸)… equals 2²ⁿ.',`The powers 2ᵏ alternate between remainders 1 and 2 modulo 3. Thus the factors alternate between -2ω and -2ω², using 1 + ω + ω² = 0. Each consecutive pair has product 4ω³ = 4. There are n pairs, so the full product is **4ⁿ = 2²ⁿ**.`,[13],['bise2027']),
 e('Exercise 1.4','6','Show ((i+√3)/2)⁸ + ((i-√3)/2)⁸ = -1.',`Set A = (√3 + i)/2 and B = (-√3 + i)/2. Direct squaring gives A² = (1 + i√3)/2 and B² = (1 - i√3)/2. Squaring again gives A⁴ = ω and B⁴ = ω². Hence A⁸ + B⁸ = ω² + ω⁴ = ω² + ω = **-1**. The printed exponent is 8; reading it as 3 changes the result.`,[13],['bise2027']),
 e('Exercise 1.4','7','Evaluate Σ from k=0 to 5 of ω²ᵏ for a non-real cube root of unity.',`Expand: 1 + ω² + ω⁴ + ω⁶ + ω⁸ + ω¹⁰. Reduce powers modulo 3 to obtain 1 + ω² + ω + 1 + ω² + ω = 2(1 + ω + ω²) = **0**.`,[13],['bise2027']),
 e('Exercise 1.4','8','Prove (a+bω²+cω)/(aω²+bω+c) = ω, where the denominator is nonzero.',`Multiply the denominator by ω: ω(aω² + bω + c) = aω³ + bω² + cω = a + bω² + cω, the numerator. Division is therefore **ω**, provided the denominator is not zero.`,[13],['bise2027']),
 e('Exercise 1.4','9','Prove (aω¹²+bω¹⁷+cω¹⁹)/(aω¹⁴+bω²²+cω³⁰) = ω where defined.',`Reduce all exponents modulo 3. The numerator becomes a + bω² + cω. The denominator becomes aω² + bω + c. By the identity in question 8, the ratio is **ω** when the denominator is nonzero.`,[13],['bise2027']),
 e('Exercise 1.5','1','Plot all eight supplied polar-coordinate points.',`Use the angle ray and the signed radius. The corresponding Cartesian points are:

| Part | Polar point | Cartesian point |
| --- | --- | --- |
| i | (2,75°) | ((√6-√2)/2, (√6+√2)/2) |
| ii | (-3,120°) | (3/2, -3√3/2) |
| iii | (2,π/6) | (√3,1) |
| iv | (5,5π/6) | (-5√3/2,5/2) |
| v | (-5/2,π/3) | (-5/4,-5√3/4) |
| vi | (-3,-2π/3) | (3/2,3√3/2) |
| vii | (-9/2,19π/12) | (-9(√6-√2)/8,9(√6+√2)/8) |
| viii | (-5/2,5π/12) | (-5(√6-√2)/8,-5(√6+√2)/8) |

A negative radius reverses the ray direction; do not draw a negative distance from the origin. The angle units differ between the first two parts and the remaining parts. The ALP retains this plotting question while deleting questions 2-22.`,[20],['bise2027']),
 ],
 exerciseMcqs:[],
 practice:[
 ['What is i²?','-1',['1','i','-i'],'The imaginary unit is defined by i² = -1.'],
 ['What is Im(4-7i)?','-7',['4','-7i','7'],'Im(z) is the real coefficient of i.'],
 ['What is the conjugate of 3-2i?','3+2i',['-3+2i','-3-2i','2+3i'],'Conjugation changes the sign of the imaginary part.'],
 ['What is |3-4i|?','5',['7','1','25'],'The modulus is √(3²+(-4)²) = 5.'],
 ['What is i²⁷?','-i',['1','-1','i'],'27 has remainder 3 when divided by 4.'],
 ['What is (2+3i)+(4-i)?','6+2i',['6+4i','-2+2i','6-2i'],'Add real parts and imaginary coefficients separately.'],
 ['What is (2+i)(1-i)?','3-i',['1-i','3+i','1+i'],'Expand: 2-2i+i-i² = 3-i.'],
 ['What is 1/(3+4i)?','(3-4i)/25',['(3+4i)/25','(3-4i)/7','1/3+i/4'],'Multiply by the conjugate and use 3²+4² = 25.'],
 ['What is z z̄ for z=a+bi?','a²+b²',['a²-b²','2a','2bi'],'The imaginary cross terms cancel and i² = -1.'],
 ['When does z̄ = z?','When z is real',['When z is always zero only','For every complex number','When Re(z)=0 only'],'Equality forces the imaginary coefficient to be zero.'],
 ['Which expression equals Im(z)?','(z-z̄)/(2i)',['(z+z̄)/2','(z-z̄)/2','z z̄'],'Substitute z = a+bi to get b.'],
 ['Which pair represents 2-5i on an Argand diagram?','(2,-5)',['(-5,2)','(2,5)','(-2,-5)'],'The real part is the horizontal coordinate.'],
 ['What are both square roots of 8-6i?','±(3-i)',['3-i only','±(3+i)','±(2-3i)'],'(3-i)² = 8-6i and the negative root has the same square.'],
 ['If (x+iy)(1+i)=4+2i, what are x and y?','x=3, y=-1',['x=1, y=3','x=4, y=2','x=-1, y=3'],'Compare x-y=4 and x+y=2.'],
 ['What are the roots of z²+4z+13=0?','-2±3i',['2±3i','-2±i','-4±3i'],'Completing the square gives (z+2)² = -9.'],
 ['How many roots does a complex polynomial of degree n have, counting multiplicity?','n',['n-1','2n','Always one'],'This is the fundamental theorem of algebra.'],
 ['What is a factor if r is a polynomial root?','z-r',['z+r always','r-z²','z/r'],'The factor theorem uses P(r)=0.'],
 ['Why keep a leading factor k when constructing a polynomial from its roots?','Roots alone do not determine its scale',['Every polynomial must be monic','k must always equal a root','It changes only the zeros'],'Use the supplied function value to determine k.'],
 ['What are all roots of z⁴+3z²-4=0?','±1 and ±2i',['±1 only','±2 only','1 and -4'],'Set u=z², then solve u=1 or -4.'],
 ['What is the least positive n with ((1+i)/(1-i))²ⁿ=1?','2',['1','3','4'],'The quotient is i, so the condition is (-1)ⁿ = 1.'],
 ['What is 1+ω+ω² for a non-real cube root of unity?','0',['1','3','-1'],'Factor z³-1 and use ω≠1.',true],
 ['Which set gives all fourth roots of unity?','1,-1,i,-i',['1,i,-1 only','1,-1 only','i,-i only'],'Each listed number has fourth power 1.',true],
 ['What is ω⁸ for ω³=1?','ω²',['ω','1','0'],'8 has remainder 2 modulo 3.',true],
 ['What is the sum of all fourth roots of unity?','0',['1','-1','4'],'The real and imaginary pairs cancel.',true],
 ['What is the product of all fourth roots of unity?','-1',['1','0','i'],'1×(-1)×i×(-i) = -1.',true],
 ['How is a negative polar radius plotted?','Reverse the direction along the angle ray',['Use a negative distance without reversing','Ignore the minus sign','Always reflect in the real axis'],'A negative scalar reverses the direction of the radius vector.',true],
 ['How many units are represented by (2,π/6) from the origin?','2',['π/6','1','√3'],'The positive polar radius is the distance.',true],
 ['For nonzero denominator, what is (a+bω²+cω)/(aω²+bω+c)?','ω',['1','ω²','0'],'Multiplying the denominator by ω produces the numerator.',true],
 ['What is ω⁷+ω¹⁴ when ω is a non-real cube root of unity?','-1',['0','1','3'],'Reduce the powers to ω+ω² = -1.',true],
 ['Which eight-point plotting question survives in Exercise 1.5 under the supplied BISE ALP?','Question 1',['Questions 2-22','No questions','Question 22 only'],'The supplied ALP explicitly deletes Q2-22.',true],
 ]
};
