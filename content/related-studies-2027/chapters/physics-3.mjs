const e=(group,number,prompt,answer,pages)=>({group,number,prompt,answer,pages});
export default {
 practiceTopics:[
  {title:'Angular quantities and unit conversion',questions:[1,2,3,4,5,6]},
  {title:'Linear speed and centripetal acceleration',questions:[7,8,9,10,11,12,13,14,15,30]},
  {title:'Moment of inertia, torque and angular momentum',questions:[16,17,18,19,20,21,22]},
  {title:'Satellites, weightlessness and artificial gravity',questions:[23,24,25,26,27,28,29]},
 ],
 subject:'physics',number:3,title:'Circular and Rotational Motion',bookPages:[48,68],reviewedFor:['bise2027'],reviewedOn:'2026-12-04',
 summary:'Circular motion changes velocity direction even when speed stays constant. Connect angular and linear quantities using radians, distinguish tangential from centripetal acceleration, and use torque, moment of inertia and angular momentum for rotation. Retained exercises also cover satellites, weightlessness and rotating-spacecraft artificial gravity.',
 scope:'Punjab BISE Grade 11, Annual Examination 2027. The supplied ALP PDF page 33 removes the applications-of-centripetal-force section, flywheel, gyroscope and Example 3.2, plus the listed exercise questions. Retained exercise questions that refer to forces are answered individually; this does not restore the deleted applications section. This selection is not certified for PBTE DIT.',
 excluded:{topics:['Applications of centripetal force, printed pages 55-56','Flywheel, printed page 64','The Gyroscope, printed pages 64-65','Example 3.2, printed page 54'],mcqs:['3.6','3.8','3.9'],short:['3.3','3.6','3.8'],crq:['3.2','3.5','3.6','3.8'],long:[],numerical:['3.3','3.5','3.10']},
 notes:`## Quick summary

Circular motion changes velocity direction even when speed stays constant. Connect angular and linear quantities using radians, distinguish tangential from centripetal acceleration, and use torque, moment of inertia and angular momentum for rotation. Retained exercises also cover satellites, weightlessness and rotating-spacecraft artificial gravity.

## Angular displacement and the radian

For a point on a circle of radius r, angular displacement in radians is θ = s/r, where s is the arc length. One complete revolution is 2π radians or 360°. Therefore 180° = π rad and 90° = π/2 rad. Radians are needed when using s = rθ without an extra conversion factor.

Angular velocity is the rate of angular displacement: ω = dθ/dt. Angular acceleration is α = dω/dt. Their units are rad/s and rad/s². Choose an axis and a positive rotation direction before assigning signs. A negative angular acceleration means that ω is decreasing algebraically; whether speed decreases depends on its direction relative to ω.

For constant α, the rotational equations are ω = ω₀ + αt, θ = ω₀t + ½αt² and ω² = ω₀² + 2αθ. Do not use them for arbitrary variable angular acceleration. Frequency f counts revolutions per second; period T is time per revolution. Use f = 1/T and ω = 2πf.

**Worked example:** a wheel makes 12 revolutions in 3 s. Its frequency is 4 Hz, period is 0.25 s and angular speed is 8π rad/s. A speed in rev/min must first be divided by 60 to obtain rev/s.

## Linear speed and two kinds of acceleration

At fixed radius, s = rθ gives v = rω after differentiation. Use magnitudes for speeds; for signed angular motion, interpret v as the signed tangential component. The tangential acceleration is a_t = rα. Different points of a rigid rotating body share the same ω and α, but their linear speeds and tangential accelerations depend on their distances from the axis.

Even when α = 0, a point moving in a circle changes velocity direction. Its inward, centripetal acceleration is a_c = v²/r = rω². Tangential and centripetal accelerations are perpendicular. When both exist, the acceleration magnitude is √(a_t² + a_c²).

| Quantity | Formula | Direction or meaning |
| --- | --- | --- |
| Linear speed | v = rω | Tangent to the path |
| Tangential acceleration | a_t = rα | Along or against the tangent |
| Centripetal acceleration | a_c = v²/r = rω² | Towards the centre |
| Period | T = 2π/ω | One complete revolution |
| Frequency | f = ω/(2π) | Revolutions per second |

**Easy idea:** speed same ho sakti hai lekin direction badal rahi hoti hai. Is liye circular motion mein acceleration zero samajhna ghalat hai. α speed ki tabdeeli se related hai; inward acceleration direction ki tabdeeli se related hai.

**Worked check:** at r = 0.50 m and ω = 4 rad/s, v = 2 m/s and a_c = 8 m/s². If α = 3 rad/s², a_t = 1.5 m/s² and total acceleration is approximately 8.14 m/s².

## Torque and moment of inertia

Torque about an axis measures the turning effect of a force. Its magnitude is τ = rFsinφ, where φ is the angle between the radius vector and force. The perpendicular lever arm can also be used: τ = Fd. A force whose line of action passes through the axis has zero torque about that axis.

For point masses about a specified axis, I = Σmᵢrᵢ². Moment of inertia depends on both mass and its distribution relative to the axis; moving the same mass farther from the axis increases I. Its SI unit is kg m². For a uniform solid sphere about a diameter, I = ⅖MR². This formula is not the formula for every hollow or nonuniform sphere.

For a rigid body rotating about a fixed axis with constant I, τ_net = Iα. Only the torque component about that axis is used in this scalar equation. The general angular-momentum relation is τ_ext = dL/dt; changing I requires additional care.

## Angular momentum and its conservation

For a particle, angular momentum about a chosen origin is L = r × p. For circular motion perpendicular to the radius, its magnitude is mvr. Since v = rω, this is mr²ω = Iω. For a rigid body, the angular-momentum component about its fixed rotation axis is Iω. A general vector statement needs the relevant axis and symmetry assumptions.

If the net external torque about the axis is zero, its angular momentum is conserved: I₁ω₁ = I₂ω₂. A diver who tucks in has a smaller I and therefore a larger ω, approximately neglecting external torque during flight. A skater bringing the arms inward illustrates the same principle. Rotational kinetic energy need not stay constant when muscles do work during this change.

## Satellites and orbital period

For an ideal circular orbit of radius r from Earth's centre, gravitational attraction supplies the inward force: GMm/r² = mv²/r. Thus v = √(GM/r). The spacecraft's mass cancels. At altitude h, r = R + h; do not use altitude alone in the denominator.

The orbital period is T = 2πr/v = 2π√(r³/GM). For an ideal circular orbit very near the surface, T ≈ 2π√(R/g). Using R = 6.4 × 10⁶ m and g = 9.8 m/s² gives about 5.08 × 10³ s, or 84.6 min. This is an ideal orbital-period estimate, not the time required to launch or insert a spacecraft. Atmospheric drag and terrain prevent a real surface-skimming orbit.

Astronauts in an unpowered orbit and their spacecraft are falling together. The support force on the astronaut can be approximately zero even though Earth's gravitational field is not zero. Apparent weightlessness is not proof that gravity has disappeared. Powered acceleration can produce a support force, so not every part of a spaceflight is weightless.

## Artificial gravity in a rotating spacecraft

A person against the outer floor needs inward acceleration ω²r to follow the circular motion. The floor's inward normal force supplies it. In the rotating frame the person experiences an effective weight. To obtain effective acceleration g_eff, set g_eff = rω². Therefore ω = √(g_eff/r) and f = (1/2π)√(g_eff/r).

For r = 20 m and ω = 0.50 rad/s, g_eff = 5 m/s². Rotation produces this effective-gravity experience; it does not create Earth's gravitational field. The simple model neglects variations across the person's height and effects of moving relative to the rotating station.

## Exam method and common mistakes

1. Convert units before substituting: km/h to m/s, diameter to radius, rev/min to rad/s, km to m.
2. State whether acceleration is tangential, centripetal or total. In the retained proof a = rα refers to a_t.
3. Name the rotation axis when writing I or L.
4. Use conservation only after considering external torque.
5. In orbit questions use distance from Earth's centre and state the circular-orbit assumption.
6. In retained vertical-circle questions draw forces first. At the lowest point, tension minus weight supplies the inward resultant: T − mg = mv²/r.

The deleted flywheel, gyroscope and full applications section are not taught here. The last force relation is retained only to solve the explicitly retained vertical-circle exercise questions.`,
 exercises:[
 e('short','3.1','State the rotational form of Newton’s second law.','For rotation about a fixed axis with constant moment of inertia, the resultant torque about the axis is τ_net = Iα. More generally, external torque equals the rate of change of angular momentum, τ_ext = dL/dt.',[66]),
 e('short','3.2','Explain the effect of changing a diver’s body position.','With negligible external torque in flight, Iω stays approximately constant. Tucking arms and legs decreases I and increases angular speed. Extending the body increases I and decreases angular speed. Body shape changes the rate of rotation, not the already established centre-of-mass trajectory in the ideal model.',[66]),
 e('short','3.4','What is the rotational analogue of mass as a measure of inertia?','Moment of inertia I measures resistance to angular acceleration about a specified axis. It depends on mass and its distribution: I = Σmᵢrᵢ². A larger I requires a larger net torque for the same angular acceleration.',[66]),
 e('short','3.5','Why is taking the same turn more difficult at higher speed?','For fixed radius, required inward acceleration is v²/r. The inward force required therefore grows as the square of speed. If the available tyre-road static friction is insufficient, the vehicle cannot follow that same circular path and can skid. Higher speed reduces the margin for a safe turn.',[66]),
 e('short','3.7','A moving car turns left. Why do passengers tend towards its right side?','Passengers tend to retain their previous straight-line velocity by inertia while the vehicle turns left. Relative to the turning car they move towards its right side until the seat, belt or another contact provides the required inward force. An actual outward interaction force is not required in an inertial-frame explanation.',[66]),
 e('short','3.9','Explain apparent weightlessness during unpowered orbital flight.','The spacecraft and astronaut are in nearly the same gravitational free fall, so the floor need not exert the usual support force. Apparent weight can be nearly zero although gravitational attraction remains. This explanation assumes coasting/free-fall conditions; a powered accelerating spacecraft need not be weightless.',[66]),
 e('crq','3.1','Do all points of a rigid body with the same angular velocity have the same linear velocity?','No. Their speed magnitudes are v = rω and differ at different distances from the axis. Even equal-speed points at different positions generally have different velocity directions because each velocity is tangential to its own circular path. Points at equal radii share a speed, not necessarily the same velocity vector.',[66]),
 e('crq','3.3','Why can a fast, sharp turn make a person tumble?','A sharp turn requires a large inward acceleration v²/r. The body tends by inertia to continue along its previous direction. If friction and contact forces cannot supply the required inward force and appropriate balance, the person can slip or topple. Reducing speed or increasing turn radius reduces the required acceleration.',[67]),
 e('crq','3.4','What happens to the ordinary pendulum period inside a freely orbiting satellite?','In ideal free fall, the effective gravitational restoring acceleration relative to the satellite is approximately zero. The ordinary small-angle formula T = 2π√(l/g_eff) has no finite value as g_eff tends to zero: the pendulum does not perform the usual gravity-driven oscillation. Earth’s actual gravitational field at the satellite is not zero.',[67]),
 e('crq','3.7','Find average velocity and average acceleration over a complete uniform circular revolution.','Both are zero over one full revolution. Net displacement is zero, so average velocity Δr/T = 0. Final and initial velocity vectors are identical, so average acceleration Δv/T = 0. Instantaneous speed and inward acceleration are nonzero throughout the motion.',[67]),
 e('crq','3.9','A string barely supports a stationary ball. Why can it break in a vertical circle?','For the stationary ball the tension is mg. At the bottom of a vertical circle, T − mg = mv²/r, so T = mg + mv²/r exceeds the static supporting tension for any nonzero speed. A string whose breaking strength is only just sufficient for mg can therefore break.',[67]),
 e('crq','3.10','Identify the inward-force source for (a) an Earth satellite and (b) a car turning on a level road.','(a) Earth’s gravitational attraction provides the centripetal force for the satellite. (b) On a level road, horizontal static friction between tyres and the road normally provides the inward force for a rolling car without sideways slipping. Centripetal force is the name of the required inward resultant, not an extra force added to these interactions.',[67]),
 e('long','3.1','Define angular momentum and explain its conservation with examples.','For a particle about an origin, L = r × p. For rotation about the chosen fixed axis, L_axis = Iω. The external torque about that axis is dL_axis/dt. If it is zero, L_axis remains constant and I₁ω₁ = I₂ω₂. A diver tucking inward reduces I and increases ω; a skater extending the arms does the reverse. State that external torque is negligible and that changes in rotational energy can arise from muscular work even while angular momentum is conserved.',[67]),
 e('long','3.2','Derive the fixed-axis relation between angular momentum and angular velocity.','For a particle at perpendicular distance r from the axis, tangential speed is v = rω and angular momentum about the axis is L = mvr = mr²ω. For a rigid body, sum over particles: L_axis = Σmᵢrᵢ²ω = (Σmᵢrᵢ²)ω = Iω. Here I is about that same axis. For a general three-dimensional rotation, the full angular-momentum vector need not be parallel to angular velocity; the scalar derivation concerns the axis component.',[67]),
 e('long','3.3','Define moment of inertia and derive the fixed-axis torque equation.','Moment of inertia about a specified axis is I = Σmᵢrᵢ², with SI unit kg m². For each particle of a rigid body, tangential acceleration is rᵢα. Its tangential resultant force is mᵢrᵢα, giving axial torque mᵢrᵢ²α. Summing gives τ_net = Σmᵢrᵢ²α = Iα. Internal pair torques cancel for the complete rigid system. This derivation assumes a fixed axis and constant I; in the general case use τ_ext = dL/dt.',[67]),
 e('long','3.4','Define an artificial satellite and estimate the minimum ideal near-surface circular orbital period.','An artificial satellite is a human-made object placed in orbit around a celestial body. In an ideal circular Earth orbit, GMm/r² = mv²/r, so v = √(GM/r). Then T = 2πr/v = 2π√(r³/GM). The limiting near-surface estimate sets r ≈ R and GM = gR²: T_min ≈ 2π√(R/g). With R = 6.4 × 10⁶ m and g = 9.8 m/s², T ≈ 5078 s ≈ 84.6 min. This is an ideal orbital period, not launch time; a real orbit needs clearance above the atmosphere and terrain.',[67]),
 e('long','3.5','Derive circular orbital speed at altitude h.','Let orbital radius from Earth’s centre be r = R + h. Equate gravitational attraction GMm/r² to required centripetal force mv²/r. Cancelling m and one factor of r gives v² = GM/r, so v = √(GM/(R + h)). Since g = GM/R² at the reference surface, v = √(gR²/(R + h)). Near the surface, v ≈ √(gR), about 7.9 km/s with common school approximations. The derivation assumes a circular orbit and negligible drag.',[67]),
 e('long','3.6','Explain rotating-spacecraft artificial gravity and derive its rotation frequency.','A person stationary relative to the outer floor of a rotating spacecraft follows a circular path. The floor supplies inward normal force N = mω²r. The corresponding effective weight per unit mass is g_eff = N/m = ω²r. Thus ω = √(g_eff/r), and because ω = 2πf, f = (1/2π)√(g_eff/r). To imitate surface gravity g, replace g_eff by g. This is an effective-gravity experience in the rotating frame, not the creation of a new gravitational field.',[67]),
 e('long','3.7','Derive v = rω and explain the acceleration relation a = rα.','For a fixed radius, arc length is s = rθ with θ in radians. Differentiate: v_t = ds/dt = r dθ/dt = rω. Differentiate the tangential speed again to obtain a_t = dv_t/dt = r dω/dt = rα. The printed a = rα refers to tangential acceleration. Circular motion also has inward acceleration a_c = v²/r = rω². Uniform circular motion has α = 0 but still has nonzero a_c.',[67]),
 e('numerical','3.1','A beam has a 2.50 m diameter at a distance of 3.8 × 10⁸ m. Find its full angular spread.','Using the small-angle approximation for the full angular diameter, θ ≈ D/d = 2.50/(3.8 × 10⁸) = 6.58 × 10⁻⁹ rad ≈ 6.6 × 10⁻⁹ rad. A half-angle convention would give half this value; the displayed book answer corresponds to the full spread.',[67]),
 e('numerical','3.2','A car travels at 108 km/h; its wheel diameter is 60 cm. Find angular speed and revolutions per second.','Convert v = 108/3.6 = 30 m/s and radius r = 0.60/2 = 0.30 m. Assuming rolling without slipping, ω = v/r = 30/0.30 = 100 rad/s. Revolution frequency is f = ω/(2π) = 15.9 rev/s, approximately 16 rev/s.',[67]),
 e('numerical','3.4','A 0.50 m string supports a 0.50 kg stone and has a tension limit of 35.6 N. Find the maximum permitted bottom speed in a vertical circle.','At the lowest point, inward is upward: T_max − mg = mv²/r. Therefore v = √[(T_max − mg)r/m]. With g = 9.8 m/s², v = √[(35.6 − 0.50 × 9.8) × 0.50/0.50] = √30.7 = 5.54 m/s ≈ 5.5 m/s. The weight must be subtracted from the available tension before finding the inward resultant.',[68]),
 e('numerical','3.6','Find the moment of inertia of a 200 kg sphere of diameter 60 cm.','The supplied answer assumes a uniform solid sphere about a diameter. Radius R = 0.60/2 = 0.30 m. Thus I = ⅖MR² = (2/5)(200)(0.30)² = 7.2 kg m². A hollow sphere would require a different formula; do not use the diameter as R.',[68]),
 e('numerical','3.7','Estimate the orbital speed 200 km above Earth when its radius is 6400 km.','Orbital radius r = (6400 + 200) × 1000 = 6.60 × 10⁶ m. Using Earth’s approximate gravitational parameter GM = 3.986 × 10¹⁴ m³/s², v = √(GM/r) = √(3.986 × 10¹⁴/6.60 × 10⁶) ≈ 7.77 × 10³ m/s = 7.77 km/s. Results vary slightly if a different rounded set of Earth constants is used. Altitude alone is not the orbital radius.',[68]),
 e('numerical','3.8','A space station of radius 20 m rotates at 0.50 rad/s. Find effective gravity.','For a person fixed to its rotating outer floor, g_eff = rω² = 20 × (0.50)² = 5.0 m/s². This is acceleration or weight per unit mass, not the normal force itself. A person of mass m has normal force N = 5.0m newtons in this simple model.',[68]),
 e('numerical','3.9','A wheel has angular momentum 10 kg m²/s and angular speed 2 rad/s. Find I.','About the specified rotation axis, L = Iω. Therefore I = L/ω = 10/2 = 5 kg m². Use angular velocity in rad/s, not revolutions per second, in this relation.',[68]),
 ],
 exerciseMcqs:[
 ['3.1','Compare the angular speeds of a clock’s minute and hour hands.','d: 12 : 1','The minute hand completes one turn per hour and the hour hand one turn per twelve hours. Their angular-speed ratio is twelve to one.',65],
 ['3.2','Identify the acceleration in constant-speed circular motion.','b: inward radial acceleration','Velocity changes direction even when its magnitude is constant; the acceleration is towards the centre.',65],
 ['3.3','Where is string tension least for a stone moving at constant speed in a vertical circle?','a: the highest point','At the top, T_top + mg = mv²/r. At the bottom, T_bottom − mg = mv²/r. For the same speed, top tension is smaller by 2mg; the string must remain taut for this model.',65],
 ['3.4','What angular quantity do all points of a rotating rigid body share?','a: angular velocity','Points rotate through the same angle in the same time about the common fixed axis. Their linear speeds can differ with radius.',65],
 ['3.5','Name the minimum circular-orbit speed in the terminology of this exercise.','b: critical velocity','The intended term is critical or orbital velocity. It is distinct from escape speed, which is larger at the same radius in the ideal gravitational model.',65],
 ['3.7','An object completes ten revolutions in two seconds. Identify its frequency.','c: 5 Hz','Frequency equals revolutions divided by time: 10/2 = 5 Hz. Its period is 0.20 s.',65],
 ['3.10','Which properties determine a body’s moment of inertia about an axis?','a: mass and its distribution about the rotation axis','The defining sum I = Σmᵢrᵢ² depends on mass and perpendicular distance from the specified axis.',66],
 ],
 practice:[
 ['How many radians are in one complete revolution?','2π rad',['π rad','π/2 rad','360π rad'],'A full revolution is 360°, equivalent to 2π radians.'],
 ['An arc of length 0.80 m lies on a circle of radius 0.40 m. Find its angle.','2 rad',['0.32 rad','0.50 rad','3.2 rad'],'Use θ = s/r = 0.80/0.40.'],
 ['Convert 90° to radians.','π/2 rad',['π rad','2π rad','π/4 rad'],'Multiply degrees by π/180.'],
 ['A wheel turns 12 times in 3 s. What is its frequency?','4 Hz',['0.25 Hz','36 Hz','12 Hz'],'Frequency is 12/3 = 4 revolutions per second.'],
 ['A wheel rotates at 5 Hz. What is its period?','0.20 s',['5 s','10π s','2 s'],'T = 1/f = 1/5 second.'],
 ['Convert 60 rev/min to angular speed.','2π rad/s',['60π rad/s','π/30 rad/s','1 rad/s'],'60 rev/min is 1 rev/s, which is 2π rad/s.'],
 ['At radius 0.50 m and angular speed 4 rad/s, what is linear speed?','2 m/s',['8 m/s','4.5 m/s','0.125 m/s'],'Use v = rω = 0.50 × 4.'],
 ['Two points on a rigid rotating wheel have radii r and 2r. Compare their speed magnitudes.','The outer point is twice as fast',['They must have identical speeds','The inner point is twice as fast','The outer point has zero speed'],'Both share ω; v = rω is proportional to radius.'],
 ['Which acceleration remains nonzero in uniform circular motion?','Inward centripetal acceleration',['Tangential acceleration due to changing speed','Zero acceleration everywhere','Outward radial acceleration'],'The velocity direction keeps changing even though α = 0.'],
 ['A point at r = 0.50 m rotates at 4 rad/s. Find centripetal acceleration.','8 m/s²',['2 m/s²','4 m/s²','32 m/s²'],'Use a_c = rω² = 0.50 × 16.'],
 ['If α = 3 rad/s² at r = 0.50 m, find tangential acceleration.','1.5 m/s²',['6 m/s²','9 m/s²','0.167 m/s²'],'Tangential acceleration is a_t = rα.'],
 ['In the relation a = rα, which acceleration is intended?','Tangential acceleration',['Total acceleration for every circular motion','Only gravitational acceleration','Centripetal acceleration in all cases'],'The radial acceleration is rω², a separate perpendicular component.'],
 ['How does centripetal acceleration change when speed doubles at fixed radius?','It becomes four times as large',['It doubles','It halves','It stays unchanged'],'a_c = v²/r depends on the square of speed.'],
 ['What is average velocity over one complete circular revolution?','Zero',['Equal to the nonzero speed','Always equal to ω','Always directed towards the centre'],'The displacement after a full revolution is zero.'],
 ['What is average acceleration over one complete uniform circular revolution?','Zero',['Always equal to v²/r','Always equal to rα plus rω²','Infinite'],'The final velocity vector equals the initial velocity vector, so Δv = 0 over that interval.'],
 ['What is the SI unit of moment of inertia?','kg m²',['kg m/s','N m/s','kg/m²'],'Each term mᵢrᵢ² has units kg m².'],
 ['What happens to a point mass’s moment of inertia if its distance from the axis doubles?','It becomes four times as large',['It doubles','It halves','It becomes zero'],'For a point mass I = mr².'],
 ['A force acts through the rotation axis. What is its torque about that axis?','Zero',['Equal to the full force magnitude','Always infinite','Equal to the object’s mass'],'The perpendicular lever arm is zero.'],
 ['A fixed-axis body has I = 2 kg m² and net torque 6 N m. Find angular acceleration.','3 rad/s²',['12 rad/s²','0.333 rad/s²','8 rad/s²'],'For constant I, α = τ_net/I = 6/2.'],
 ['Which condition permits conservation of angular momentum about a chosen axis?','Zero net external torque about that axis',['Zero angular speed at all times','Zero moment of inertia','Zero mass of the system'],'External torque equals the rate of change of angular momentum about the chosen axis.'],
 ['With negligible external torque, I decreases to half its initial value. What happens to ω?','It doubles',['It halves','It remains unchanged','It becomes zero'],'I₁ω₁ = I₂ω₂, so halving I doubles ω.'],
 ['A body has I = 5 kg m² and ω = 2 rad/s. Find its axial angular momentum.','10 kg m²/s',['2.5 kg m²/s','7 kg m²/s','20 kg m²/s'],'L_axis = Iω = 5 × 2.'],
 ['What provides the inward force for an ideal Earth satellite orbit?','Earth’s gravitational attraction',['A separate extra centripetal interaction','No force is needed','Only the satellite’s engine thrust at all times'],'Centripetal describes the role of the gravitational resultant in this orbit.'],
 ['What radius is used for an orbit at altitude h above a spherical Earth of radius R?','R + h',['h alone','R − h','R/h'],'Orbital distance is measured from Earth’s centre.'],
 ['In the ideal circular-orbit formula, how does orbital speed depend on spacecraft mass?','The spacecraft mass cancels',['It is directly proportional to spacecraft mass','It is inversely proportional to spacecraft mass','It is proportional to its mass squared'],'Equating GMm/r² to mv²/r cancels m.'],
 ['Why can an astronaut in an unpowered orbit feel weightless?','Astronaut and spacecraft fall together with little support force',['Earth’s gravity has vanished','The astronaut has no mass','The orbital speed must be zero'],'Apparent weight depends on support force; gravitational attraction remains.'],
 ['A rotating station has r = 20 m and ω = 0.50 rad/s. Find effective gravity.','5 m/s²',['10 m/s²','0.25 m/s²','40 m/s²'],'g_eff = rω² = 20 × 0.25.'],
 ['To produce effective acceleration g_eff at radius r, what frequency is required?','f = √(g_eff/r)/(2π)',['f = 2π√(g_eff/r)','f = √(r/g_eff)/(2π)','f = g_eff r'],'Combine g_eff = rω² with ω = 2πf.'],
 ['For the same target effective gravity, what happens to ω when station radius increases fourfold?','It halves',['It doubles','It becomes four times as large','It is unchanged'],'ω = √(g_eff/r), so increasing r by four divides ω by two.'],
 ['A wheel of diameter 0.60 m rolls at 30 m/s without slipping. Find ω.','100 rad/s',['50 rad/s','18 rad/s','0.01 rad/s'],'Use radius 0.30 m, then ω = v/r = 30/0.30.'],
 ]
};
