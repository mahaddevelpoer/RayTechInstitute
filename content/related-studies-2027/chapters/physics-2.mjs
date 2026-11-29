const e=(group,number,prompt,answer,pages)=>({group,number,prompt,answer,pages});
export default {
 subject:'physics',number:2,title:'Force and Motion',bookPages:[19,47],reviewedFor:['bise2027'],
 summary:'Force and motion connect changes in velocity with forces, impulse and momentum. Study scalar and vector products, constant-acceleration formulas, projectile motion and retained one-dimensional collision methods. Use the separate numbered exercises to practise calculations and explain assumptions. Graphical derivations, rocket propulsion and excluded two-dimensional collision questions are omitted from this BISE selection.',
 scope:'Punjab BISE Grade 11, Annual Examination 2027, supplied ALP PDF page 33. Sections 2.1 and 2.2, graphical derivations of motion equations, two-dimensional collision material, rocket propulsion and the specifically listed examples/questions are excluded. The one-dimensional part of comprehensive question 2.8 remains. This selection has not been certified for PBTE DIT.',
 excluded:{topics:['2.1 Scalars','2.2 Vectors','Only graphical derivations of equations of motion','2.10 Elastic collision in two dimensions','2.11 Inelastic collision in two dimensions','2.12 Rocket propulsion','Examples 2.1 and 2.4'],mcqs:['2.8'],short:['2.7'],crq:['2.3','2.4'],long:['2.3','2.7','2.8: only the two-dimensional part'],numerical:['2.4','2.10','2.11','2.12']},
 notes:`## How do forces change motion?

Motion changes when velocity changes in magnitude or direction. Net external force controls the rate of momentum change: F_net = dp/dt. For a body of constant mass this becomes F_net = ma. A zero net force means constant velocity, which may be zero; it does not require an object already moving to stop.

**Easy idea:** force ko sirf movement se na jorein. Net force velocity ko change karta hai. Object seedhi line mein constant speed se chal raha ho toh us par net force zero ho sakti hai.

## Scalar and vector products

The scalar product A · B = ABcosθ gives a scalar. With component notation it is A_xB_x + A_yB_y + A_zB_z. For nonzero vectors, it is zero when they are perpendicular, positive for an acute angle and negative for an obtuse angle. At a fixed magnitude it is greatest when the vectors point in the same direction. Work done by a constant force is F · s, so only the displacement-parallel component contributes.

The vector product A × B has magnitude ABsinθ and a direction perpendicular to the plane of the two vectors. Curl the right-hand fingers from A toward B; the thumb gives A × B. Reversing the order reverses the result: B × A = −(A × B). The cross product is greatest at 90° and is zero for parallel or antiparallel vectors.

| Feature | Scalar product | Vector product |
| --- | --- | --- |
| Result | Scalar | Vector |
| Magnitude expression | ABcosθ, with its sign | ABsinθ for 0° ≤ θ ≤ 180° |
| Reverse the order | No change | Direction reverses |
| Perpendicular inputs | Zero | Maximum magnitude for fixed A,B |
| Parallel inputs | Maximum positive value in same direction | Zero |

**Worked check:** take A = 3i and B = 4j. Their dot product is 0, while A × B = 12k. A scalar cannot literally equal a vector. When a textbook asks for their equality, interpret it as comparing the scalar-product value with the cross-product magnitude under the stated angle conditions.

## Constant-acceleration equations

For motion along one axis with constant acceleration, use v = u + at, s = ut + ½at² and v² = u² + 2as. Choose the positive direction before assigning signs. These formulas do not generally apply unchanged to variable acceleration. Their graphical derivations are excluded by the supplied ALP, so this guide uses the equations without the deleted graphical proof.

For example, if a trolley begins at 2 m/s and accelerates at 3 m/s² for 4 s, its velocity is 14 m/s and its displacement is 2(4) + ½(3)(4²) = 32 m. State displacement with a direction when needed. Distance and displacement agree here only because the trolley does not reverse direction.

## Momentum and impulse

Linear momentum p = mv is a vector with unit kg m/s. Newton’s momentum form F_net = dp/dt gives the impulse relation J = ∫F_net dt = Δp. For a constant or average net force, J = F_avgΔt. Its unit N s is equivalent to kg m/s.

A 40 N average force acting for 0.20 s changes momentum by 8 N s. A longer stopping time gives a smaller average stopping force for the same momentum change. This is why deformable landing surfaces can reduce impact forces; they do not magically remove the need to stop the person’s momentum.

For a system, internal interaction forces cancel in pairs when considering total momentum. Total momentum is conserved when the net external impulse is zero or negligible during the interaction. Individual bodies can change momentum while the system total remains the same.

## Projectile motion step by step

Use the ideal model: uniform downward g, negligible air resistance and no powered thrust after launch. If launch speed is u at angle θ above the horizontal, horizontal velocity stays ucosθ and vertical velocity changes as u sinθ − gt. Positions relative to the launch point are x = ucosθ t and y = u sinθ t − ½gt².

At the highest point, vertical velocity is zero, but acceleration is still downward with magnitude g. Horizontal velocity remains nonzero unless the launch is vertical. A zero vertical velocity is therefore not evidence of zero acceleration.

For landing at the same height as launch:

| Quantity | Formula | Important condition |
| --- | --- | --- |
| Time to highest point | u sinθ/g | Upward component is brought to zero |
| Total flight time | 2u sinθ/g | Equal launch and landing heights |
| Maximum height above launch | u²sin²θ/(2g) | No drag |
| Horizontal range | u²sin2θ/g | Equal launch and landing heights |

Range is maximum at 45° for a fixed launch speed in this model, because sin2θ cannot exceed 1. Complementary angles θ and 90° − θ give equal ranges. The maximum-height expression uses sin²θ, so maximum height for a fixed speed instead occurs with vertical launch at 90°.

For horizontal release from a moving aircraft, the released object retains the aircraft’s initial horizontal velocity. Its initial vertical velocity is zero, so fall time from height h is √(2h/g). Multiply that time by horizontal speed to find the release distance in the ideal no-drag model. Do not insert an equal-height projectile range formula when the launch and landing heights differ.

## One-dimensional collisions

For an isolated two-body interaction, m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂, with signs measured along one common axis. In an elastic collision the total kinetic energy also remains constant. Combining these laws gives u₁ − u₂ = −(v₁ − v₂): the relative speed of approach equals the relative speed of separation.

In an inelastic collision kinetic energy is not conserved, although total energy still is. Some kinetic energy becomes deformation, heat or sound. If the objects stick together, their common velocity is V = (m₁u₁ + m₂u₂)/(m₁ + m₂). This is the retained one-dimensional part of comprehensive question 2.8. The deleted numerical questions 2.10-2.12 are not reinstated merely because they involve a related topic.

**Original worked example:** a 2 kg cart moving at 3 m/s sticks to a 1 kg cart initially at rest. Momentum before is 6 kg m/s. The common velocity is 6/3 = 2 m/s. Initial kinetic energy is 9 J and final kinetic energy is 6 J; the 3 J difference has become other forms of energy.

## Common mistakes to avoid

1. Do not set projectile acceleration to zero at its highest point.
2. Use the same sign convention for all momenta in a collision.
3. Distinguish total energy conservation from kinetic-energy conservation.
4. A dropped object inherits the velocity of its moving carrier at release.
5. Convert kilometres to metres before combining a height with g in SI units.
6. Treat excluded question numbers as excluded even when similar explanations remain elsewhere in the retained syllabus.`,
 exercises:[
 e('short','2.1','Right-hand direction rule for a vector product.','Curl the right-hand fingers from the first vector toward the second through the smaller angle. The extended thumb gives the perpendicular direction of their cross product. Reversing the input order reverses the direction.',[45]),
 e('short','2.2','Impulse and momentum change.','Impulse is the time integral of net force: J = ∫F_net dt. Integrating F_net = dp/dt gives J = p_f − p_i. For a constant net force J = F_netΔt. Unit: N s = kg m/s.',[45]),
 e('short','2.3','Elastic and inelastic collisions.','In both types, total momentum is conserved when external impulse is negligible. In an elastic collision total kinetic energy is also conserved. In an inelastic collision it is not; energy transfers to other forms such as deformation and heat. Sticking is a special, perfectly inelastic case.',[45]),
 e('short','2.4','Newton’s second law in momentum form.','For constant mass, Δp = mΔv; dividing by Δt and taking the limit gives dp/dt = m dv/dt = ma. Newton’s second law is F_net = dp/dt, reducing to F_net = ma for constant mass. Use the resultant force rather than one arbitrarily selected force.',[45]),
 e('short','2.5','Condition for conservation of linear momentum.','The total linear momentum of a system remains constant when net external force is zero over the interval, or more generally when the total external impulse over that interval is zero. Internal forces can change the individual momenta but not their vector sum.',[45]),
 e('short','2.6','Maximum range angle.','For equal launch and landing heights, R = u²sin2θ/g. With fixed u and g, the largest value of sin2θ is 1. Thus 2θ = 90° and θ = 45°, giving R_max = u²/g. This conclusion assumes no air resistance and level landing.',[46]),
 e('short','2.8','Height from a stated maximum possible range.','The given maximum possible range is R_max = u²/g = 800 m. For a launch at 60°, H = u²sin²60°/(2g) = (800/2)(3/4) = **300 m**. Here 800 m is the maximum range over all launch angles, not the actual range at 60°.',[46]),
 e('crq','2.1','Aiming directly at a stationary bird.','The projectile follows a downward-curving path because of gravity. A bullet aimed exactly along the straight line to a stationary bird falls below that line during flight and can miss below the target. This differs from the separate situation where the target begins falling at the instant of firing.',[46]),
 e('crq','2.2','Landing on sand rather than concrete.','For similar initial momentum and a complete stop, the magnitude of momentum change is similar. Sand deforms and generally increases stopping time and distance, reducing the average stopping force through F_avg = Δp/Δt. Concrete produces a much shorter stopping interval and a larger force. This comparison does not mean every sand landing is harmless.',[46]),
 e('crq','2.5','Air resistance and projectile height/range.','In still air, drag opposes the projectile’s velocity. On ascent it adds to the downward effect opposing upward motion, reducing the maximum height. It also reduces horizontal speed, generally shortening range relative to the same ideal launch without drag. The trajectory is no longer the simple symmetric parabola of the no-drag model.',[46]),
 e('long','2.1','Scalar product and its characteristics.','Define A · B = ABcosθ, a scalar. In Cartesian components it equals A_xB_x + A_yB_y + A_zB_z. It is commutative, A · B = B · A, and distributes over addition. A · A = A². For nonzero perpendicular vectors it is zero; for parallel vectors in the same direction it is AB, while opposite directions give −AB. Unit-vector identities are i · i = j · j = k · k = 1 and i · j = j · k = k · i = 0. A physical application is W = F · s for constant force. The sign distinguishes energy transfer into or out of the body by that force.',[46]),
 e('long','2.2','Vector product and its characteristics.','The vector A × B is perpendicular to the input plane, has magnitude ABsinθ and follows the right-hand rule. It is anticommutative: A × B = −B × A. It distributes over addition and is zero for parallel vectors, including A × A = 0. For fixed nonzero magnitudes its maximum occurs at θ = 90°. The cyclic identities are i × j = k, j × k = i and k × i = j; reversing any pair changes the sign. For components, expand the determinant whose rows are i,j,k; A_x,A_y,A_z; B_x,B_y,B_z. A physical example is torque r × F.',[46]),
 e('long','2.4','Explain ideal projectile motion.','A projectile moves after launch under gravity alone in the ideal model. Resolve the initial velocity into ucosθ horizontally and u sinθ vertically. Since a_x = 0, x = ucosθ t. Since a_y = −g, y = u sinθ t − ½gt² and v_y = u sinθ − gt. For a nonvertical launch, eliminate t to obtain y = x tanθ − gx²/(2u²cos²θ), which is a parabola. Horizontal and vertical motions share the same time but evolve independently. State the assumptions of uniform gravity and negligible drag.',[46]),
 e('long','2.5','Derive flight time, height and range.','For a projectile landing at its launch height, 0 = u sinθ T − ½gT². Discard the launch root T = 0 to obtain **T = 2u sinθ/g**. At the highest point v_y = 0; use 0 = u²sin²θ − 2gH to obtain **H = u²sin²θ/(2g)**. Horizontal velocity is ucosθ, so **R = (ucosθ)T = u²sin2θ/g**. These are algebraic derivations for projectile motion; the separately deleted graphical derivation of the three one-axis motion equations is not used.',[46]),
 e('long','2.6','One-dimensional elastic collision and relative speed.','Let u₁,u₂ be initial velocities and v₁,v₂ final velocities. Momentum conservation gives m₁(u₁ − v₁) = m₂(v₂ − u₂). Kinetic-energy conservation gives m₁(u₁² − v₁²) = m₂(v₂² − u₂²). Factor the difference of squares. For a nontrivial collision, divide the second equation by the first to obtain u₁ + v₁ = v₂ + u₂, hence **u₁ − u₂ = −(v₁ − v₂)**. Thus approach and separation relative speeds have equal magnitudes. Combining with momentum gives v₁ = [(m₁ − m₂)u₁ + 2m₂u₂]/(m₁ + m₂), and v₂ = [2m₁u₁ + (m₂ − m₁)u₂]/(m₁ + m₂). If the divided momentum-transfer term is zero, handle that unchanged-velocity case directly rather than dividing by zero.',[46]),
 e('long','2.8 (one dimension)','Retained one-dimensional inelastic collision.','In an inelastic collision the system can conserve total momentum while losing kinetic energy to deformation, heat and sound. For a one-dimensional perfectly inelastic collision, m₁u₁ + m₂u₂ = (m₁ + m₂)V, hence V = (m₁u₁ + m₂u₂)/(m₁ + m₂). Compare K_i = ½m₁u₁² + ½m₂u₂² with K_f = ½(m₁ + m₂)V² to find converted kinetic energy. For positive masses the loss is ½[m₁m₂/(m₁ + m₂)](u₁ − u₂)². Total energy is conserved when all forms are counted. The two-dimensional portion of the source question is excluded and is not solved here.',[46]),
 e('numerical','2.1','Angle from cross- and scalar-product values.','For nonzero vectors, ∣A × B∣ = ABsinθ = 4√3 and A · B = ABcosθ = 4. Divide: tanθ = √3. The positive dot product requires an acute angle, so **θ = 60°**.',[46]),
 e('numerical','2.2','Stone released from an ascending helicopter.','Take upward as positive. At release y₀ = 156.8 m, u = +19.6 m/s and a = −9.8 m/s². Ground arrival satisfies 0 = 156.8 + 19.6t − 4.9t². Dividing by 4.9 gives t² − 4t − 32 = 0 = (t − 8)(t + 4). Discard the negative-time root: **t = 8.0 s**. The stone is not initially at rest relative to the ground.',[46]),
 e('numerical','2.3','Equal magnitudes of vector sum and difference.','Square the equality: (A + B) · (A + B) = (A − B) · (A − B). Expanding gives A² + B² + 2A · B = A² + B² − 2A · B, so A · B = 0. Therefore nonzero A and B are perpendicular, **θ = 90°**. If either vector is zero, the equality still holds but its angle is undefined.',[47]),
 e('numerical','2.5','Ball launched at 20 m/s and 45°.','Use g = 9.8 m/s² and level landing. **(a)** T = 2(20)sin45°/9.8 = **2.89 s**. **(b)** H = 20²sin²45°/(2 × 9.8) = **10.2 m**. **(c)** R = 20²sin90°/9.8 = **40.8 m**, about 41 m. The source answer line puts the range and height values in the opposite order from parts (b) and (c); match each value to its physical quantity.',[47]),
 e('numerical','2.6','Impulse from 50 N over 0.50 s.','J = FΔt = 50 × 0.50 = **25 N s**. The 20 g mass is not needed for this impulse calculation. The direction is that of the net force.',[47]),
 e('numerical','2.7','Momentum change from a football kick.','**(a)** Δp = F_avgΔt = 240 × 0.25 = **60 N s**, equivalently 60 kg m/s. **(b)** The momentum change points in the direction of the average net force. The final momentum itself need not point in that direction if there was an initial momentum component elsewhere.',[47]),
 e('numerical','2.8','Horizontal release from 8 km height.','In the ideal no-drag model, u_y = 0, h = 8000 m and v_x = 200 m/s. Fall time t = √(2h/g) = √(16000/9.8) ≈ 40.41 s. Release distance x = v_xt = 200(40.41) ≈ **8.08 × 10³ m = 8.08 km** before the target. This is a textbook mechanics model; wind and drag are not included.',[47]),
 e('numerical','2.9','Equal range at complementary angles.','R(θ) = u²sin2θ/g. For θ′ = 90° − θ, sin2θ′ = sin(180° − 2θ) = sin2θ, hence R(θ′) = R(θ). Therefore **R/R′ = 1** whenever the common range is nonzero. At limiting angles with zero range, equality remains true but the quotient 0/0 is undefined.',[47])
 ],
 exerciseMcqs:[
 ['2.1','Compare scalar-product value and cross-product magnitude.','b: 45°','For nonzero vectors and an acute angle, ABcosθ = ABsinθ gives tanθ = 1. A scalar and a vector cannot literally be equated.',45],
 ['2.2','Launch angle giving greatest height for a fixed speed.','d: 90°','H is proportional to sin²θ, maximised at vertical launch.',45],
 ['2.3','Arrangement maximising scalar product.','b: parallel','Same-direction parallel vectors have cosθ = 1. Antiparallel vectors give the most negative value.',45],
 ['2.4','Angles giving equal level-ground ranges.','c: complementary','sin2θ is unchanged under θ → 90° − θ.',45],
 ['2.5','Projectile acceleration at the highest point.','d: g','It remains downward; only the vertical velocity is momentarily zero.',45],
 ['2.6','SI unit of impulse.','c: N s','It is equivalent to kg m/s, the unit of momentum change.',45],
 ['2.7','Rate of change of momentum.','a: force','More precisely the resultant external force equals dp/dt.',45],
 ['2.9','Energy property of an elastic collision.','c: no gain or loss of kinetic energy','The intended conserved quantity is the system’s total kinetic energy, not each body’s separate kinetic energy.',45]
 ],
 practice:[
 ['For nonzero A and B, A · B = 0 implies what?','The vectors are perpendicular',['Their cross product is zero','Their magnitudes are zero','They point in the same direction'],'ABcosθ = 0 gives θ = 90° for nonzero magnitudes.'],
 ['Which relation correctly reverses a cross product?','B × A = −(A × B)',['B × A = A × B always','B × A = 0 always','B × A = A · B'],'The cross product is anticommutative.'],
 ['For A = 3i and B = 4j, what is A × B?','12k',['12','0','−12i'],'i × j = k, with magnitude 3 × 4.'],
 ['When is a fixed-magnitude scalar product most negative?','At 180°',['At 0°','At 45°','At 90°'],'cos180° = −1.'],
 ['What is i × i?','The zero vector',['1','i','k'],'Parallel vectors have zero cross product.'],
 ['A constant-mass object has zero net force. Which statement follows?','Its velocity is constant',['Its speed must be zero','It must accelerate','Its momentum must be zero'],'F_net = ma = 0 gives zero acceleration.'],
 ['A 4 kg cart has net force 12 N. Its acceleration is what?','3 m/s²',['48 m/s²','0.33 m/s²','8 m/s²'],'a = F/m = 12/4.'],
 ['A trolley starts at 2 m/s and accelerates at 3 m/s² for 4 s. Find v.','14 m/s',['8 m/s','12 m/s','32 m/s'],'v = u + at = 2 + 12.'],
 ['For that same trolley, what is the displacement?','32 m',['14 m','24 m','8 m'],'s = 2(4) + ½(3)(4²).'],
 ['A 40 N average net force acts for 0.20 s. Find impulse.','8 N s',['200 N s','40 N s','0.005 N s'],'J = F_avgΔt.'],
 ['Which unit is equivalent to N s?','kg m/s',['kg m/s²','J/s','kg/m'],'Impulse has the same dimensions as momentum.'],
 ['For a fixed momentum change, increasing stopping time does what?','Reduces average force magnitude',['Increases average force magnitude','Makes momentum change zero','Removes all energy transfer'],'F_avg = Δp/Δt.'],
 ['When is system momentum conserved over a collision?','When net external impulse is zero',['Whenever either object is at rest','Only when the objects stick','Only when kinetic energy decreases'],'The external impulse equals the system momentum change.'],
 ['At the top of a nonvertical ideal projectile path, which quantity is zero?','Vertical velocity',['Total velocity','Gravitational acceleration','Horizontal velocity'],'The horizontal component remains nonzero; gravity still acts.'],
 ['What is the direction of ideal projectile acceleration?','Vertically downward',['Along the velocity at every point','Horizontally forward','Zero at the top'],'Gravity provides a constant downward acceleration.'],
 ['For fixed launch speed on level ground, maximum range occurs at what angle?','45°',['90°','0°','30°'],'Range is proportional to sin2θ.'],
 ['For fixed launch speed, greatest height occurs at what angle?','90°',['45°','30°','0°'],'Height is proportional to sin²θ.'],
 ['Which angle gives the same ideal range as 35°?','55°',['35° plus 90°','145°','70°'],'The complementary angle is 90° − 35°.'],
 ['Which condition is necessary for T = 2u sinθ/g as the full flight time?','Landing and launch heights are equal',['The projectile is horizontal at launch','The mass is 1 kg','Drag must be large'],'Unequal endpoint heights require solving the vertical position equation.'],
 ['A released object initially shares which velocity with its moving carrier?','The carrier’s velocity at release',['Zero velocity relative to the ground always','Only a downward velocity','An infinite velocity'],'Release does not instantaneously remove its pre-existing velocity.'],
 ['A horizontally released object falls from 19.6 m. With g = 9.8, find fall time.','2 s',['1 s','4 s','19.6 s'],'t = √(2h/g) = √4.'],
 ['An ideal projectile is launched at 20 m/s and 45°. Its maximum height is approximately what?','10.2 m',['40.8 m','2.89 m','20.0 m'],'H = u²sin²θ/(2g), with g = 9.8.'],
 ['For the same launch, its range is approximately what?','40.8 m',['10.2 m','2.89 m','80.0 m'],'R = 400/9.8.'],
 ['What additional quantity is conserved in an elastic collision?','System total kinetic energy',['Each separate velocity','Each body’s kinetic energy separately','Every object’s speed'],'Momentum is conserved under isolation in both elastic and inelastic cases.'],
 ['Two objects stick after an isolated collision. What determines their common velocity?','Total initial momentum divided by total mass',['The larger initial speed alone','Sum of speeds without masses','Total mass divided by momentum'],'Apply m₁u₁ + m₂u₂ = (m₁ + m₂)V.'],
 ['A 2 kg cart at 3 m/s sticks to a 1 kg cart at rest. Find common speed.','2 m/s',['3 m/s','1 m/s','6 m/s'],'Momentum is 6 kg m/s and combined mass is 3 kg.'],
 ['How much kinetic energy is converted in that cart example?','3 J',['0 J','6 J','9 J'],'K_i = 9 J and K_f = 6 J.'],
 ['Can kinetic energy decrease while total energy is conserved?','Yes, energy can become deformation, heat or sound',['No, the two quantities are identical','Only if momentum vanishes','Only in a vacuum'],'Conservation includes all energy forms.'],
 ['With cross-product magnitude 4√3 and positive dot product 4, what is the angle?','60°',['30°','120°','150°'],'The ratio gives tanθ = √3 and the positive dot product selects the acute angle.'],
 ['If ∣A + B∣ = ∣A − B∣ for nonzero vectors, what follows?','A · B = 0',['A × B = 0','A = B necessarily','Both vectors must be zero'],'Squaring and subtracting yields 4A · B = 0.']
 ]
};
