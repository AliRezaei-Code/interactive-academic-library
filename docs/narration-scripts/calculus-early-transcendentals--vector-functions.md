# Vector Functions: Space Curves, Curvature and Torsion

**Book:** `calculus-early-transcendentals`  
**Lecture:** `vector-functions`  
**Chapter:** `vector-functions`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 2755 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on Chapter 13 of Stewart, Clegg, and Watson's Calculus: vector functions and space curves, componentwise derivatives and integrals, arc length, curvature, torsion, the Frenet–Serret frame, and the decomposition of acceleration in space.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Curves, bending, and twisting in space  
`opening` · 153 words · est. 61 s
*Concepts:* vector-functions-and-space-curves, curvature, torsion-and-frenet-frame
*Interactive visual:* `InteractiveEquation`

A planet, a roller-coaster car, and a charged particle spiralling in a magnetic field all trace curves in three-dimensional space. The mathematical object that describes such a path is a vector function, which takes one real parameter, usually time, and returns a position vector with three coordinate functions. In this chapter we study two intertwined stories. The first is calculus of motion: differentiating position gives velocity, differentiating velocity gives acceleration, and integrating speed gives distance travelled. The second is geometry: arc length measures distance along the path, curvature measures how sharply the path bends, and torsion measures how the path twists out of a plane. Separating these stories is essential because speed and acceleration depend on the clock, while curvature and torsion belong to the shape of the curve itself. Our running example will be the circular helix, simple enough for exact formulas yet rich enough to display bending and twisting at once.

- **Notation:** A vector function r of t is written with angle brackets around three component functions. Its derivative is r prime of t, and its magnitude is the speed v of t.
- **Why does this work?:** Position, velocity, and acceleration in space are vector quantities, while arc length, curvature, and torsion describe the shape of the path independently of how fast it is traced.

## [01:01] Walking along a path with a stopwatch  
`intuition` · 156 words · est. 62 s
*Concepts:* vector-functions-and-space-curves

Picture yourself walking along a path in space with a stopwatch in hand. The vector function r of t records your position at time t. Its derivative r prime of t is your velocity. The direction of velocity is tangent to the path, and its length is your speed. If you walk faster, the velocity arrow gets longer but keeps pointing along the track. To study the track itself, we strip away the speed and keep only the direction, which gives the unit tangent T. Curvature asks how fast that direction swings around as you cover ground, so it is measured per unit of distance, not per second. Torsion asks how the plane containing your forward and sideways directions tilts as you move. A flat railway track has zero torsion, while a corkscrew climb has non-zero torsion. Walking faster changes your speed and acceleration but does not change the track's shape, its curvature, or its torsion.

- **Why does this work?:** Think of r of t as your position at stopwatch time t. Walking faster lengthens the velocity vector but does not change the path.
- **Example:** The helix with coordinates R cosine t, R sine t, and c t circles a cylinder of radius R while rising by 2 pi c each full turn.

## [02:03] Componentwise derivatives and integrals  
`rigor` · 213 words · est. 85 s
*Concepts:* derivatives-and-integrals
*Visual equation:* `\mathbf r'(t)=\langle f'(t),g'(t),h'(t)\rangle,\qquad \int_a^b\mathbf r(t)\,dt=\left\langle\int_a^b f(t)\,dt,\int_a^b g(t)\,dt,\int_a^b h(t)\,dt\right\rangle`

The derivative of a vector function is defined as the limit of the difference quotient, and it is computed componentwise. If r of t equals the vector with components f of t, g of t, and h of t, then r prime of t is the vector of derivatives f prime, g prime, and h prime. Definite integrals are likewise computed coordinate by coordinate. The usual differentiation rules carry over, with one caution: for a cross product of two vector functions, the derivative is u prime cross v plus u cross v prime, preserving the order of the factors because the cross product is not commutative. The derivative r prime of t is tangent to the curve wherever it is non-zero, and its length is the speed. A useful check on intuition comes from curves on a sphere. If the length of r is constant, differentiating r dot r equals a constant gives two r dot r prime equals zero, so velocity is perpendicular to position. For instance, if r is the vector with components t squared, sine t, and e to the two t, then velocity is two t, cosine t, and two e to the two t, and acceleration is two, negative sine t, and four e to the two t.

- **Notation:** The derivative of a vector function is the limit of the difference quotient, and it exists exactly when all three component derivatives exist.
- **Proof:** The differentiation rules for sums, scalar multiples, dot products, and cross products follow from the scalar rules applied componentwise. The cross-product rule keeps the order of factors because cross products do not commute.

## [03:28] Arc length is accumulated speed  
`rigor` · 226 words · est. 90 s
*Concepts:* arc-length
*Visual equation:* `L=\int_a^b |\mathbf r'(t)|\,dt,\qquad \frac{ds}{dt}=|\mathbf r'(t)|`
*Interactive visual:* `InteractiveEquation`

Arc length is what you get when you integrate speed with respect to the parameter. Partition the parameter interval into small pieces. Over each piece the curve is nearly a straight chord whose length is approximately the speed times the length of the parameter subinterval. Adding the chord lengths and letting the partition shrink produces the integral of the speed from a to b. The arc length function s of t is the integral of speed from a to t, so its derivative with respect to t is the speed. Reparametrizing a curve by arc length makes the speed identically one, which is why arc length is the natural clock for geometry. For the circular helix with radius R, vertical rise c, the speed simplifies to the square root of R squared plus c squared, using the identity sine squared plus cosine squared equals one. One full turn therefore has length two pi times that square root. When c is zero the helix becomes a circle and the formula gives two pi R. When the radius is one and the rise is two, the speed is square root of five, about 2.236, and one turn has length about 14.05. Arc length does not depend on how the path is parametrized, as long as the path is traced once; the substitution rule in the integral proves it.

- **Why does this work?:** Over a small parameter interval, the curve is almost a straight chord whose length is speed times the parameter step. Adding the chords and taking a limit gives the integral of speed.
- **Example:** For the helix with radius R and vertical rise c, the speed is the square root of R squared plus c squared, so one full turn has length two pi times that square root.

## [04:59] Curvature from the turning unit tangent  
`rigor` · 227 words · est. 91 s
*Concepts:* curvature, torsion-and-frenet-frame
*Visual equation:* `\kappa=\frac{|\mathbf T'(t)|}{|\mathbf r'(t)|}=\frac{|\mathbf r'\times\mathbf r''|}{|\mathbf r'(t)|^3},\qquad \tau=\frac{(\mathbf r'\times\mathbf r'')\cdot\mathbf r'''}{|\mathbf r'\times\mathbf r''|^2}`

Curvature is defined as the magnitude of the derivative of the unit tangent with respect to arc length. To compute it from a parametrization, normalize r prime of t to get the unit tangent T, equal to r prime divided by the speed v. Differentiate T using the quotient rule. The result is the acceleration minus its component parallel to the tangent, all divided by the speed, because only the perpendicular part of acceleration changes the direction of the tangent. The magnitude of the perpendicular part of acceleration equals the magnitude of r prime cross r double prime divided by the speed. Dividing once more by speed when converting the parameter derivative to the arc-length derivative yields curvature equals the magnitude of r prime cross r double prime divided by the cube of the speed. A straight line has zero curvature, and a circle of radius R has curvature one over R. Torsion measures how the binormal B, defined as T cross N, twists per unit arc length. Its formula is r prime cross r double prime dotted with r triple prime, divided by the square of the magnitude of r prime cross r double prime. A planar curve has torsion zero everywhere. For the circular helix, curvature is R over R squared plus c squared, and torsion is c over the same denominator. Both are constant.

- **Proof:** Write T as r prime divided by speed v. Differentiate with the quotient rule, subtract the part of acceleration parallel to the tangent, and use the cross product to measure the remaining perpendicular part. Dividing by speed once more converts the parameter derivative into an arc-length derivative.
- **Notation:** Curvature kappa is the turning rate of the unit tangent per unit arc length. Torsion tau is the twisting rate of the binormal per unit arc length and is signed.

## [06:30] Exploring the helix in the space-curve lab  
`example` · 185 words · est. 74 s
*Concepts:* curvature, torsion-and-frenet-frame, arc-length
*Interactive visual:* `MultivariableExplorer`

Open the multivariable explorer on the space curve tab. It displays the circular helix with radius R, vertical rise c, and a moving tangent vector at parameter t zero. Start with radius one, rise 0.35, and parameter 1.2. The readouts show position about 0.36, 0.93, 0.42, speed about 1.059, curvature about 0.8909, torsion about 0.3118, and arc length about 6.781 over the displayed parameter interval. Now drag the rise down to zero. The helix flattens into a circle, torsion drops to zero, and curvature rises to one over the radius. Drag the radius to two while the rise is zero. Curvature falls to 0.5 because a bigger circle bends more gently, while torsion stays zero. Return the radius to one and raise the rise to two. The speed becomes square root of five, about 2.236, curvature falls to 0.2, and torsion rises to 0.4. The curve climbs steeply, so per unit parameter it turns less and twists more. Slide the parameter t zero and notice that the tangent arrow rotates while curvature and torsion stay fixed. That is what constant invariants mean for a helix.

- **Why does this work?:** The space curve tab draws the helix and reports speed, curvature, torsion, arc length, and the tangent vector at the selected parameter. Each slider isolates one geometric effect.
- **Example:** At radius one, rise 0.35, and parameter 1.2, the readouts are speed about 1.059, curvature about 0.8909, torsion about 0.3118, and arc length about 6.781 over the displayed interval.

## [07:44] A curve whose curvature actually changes  
`example` · 214 words · est. 86 s
*Concepts:* curvature, torsion-and-frenet-frame
*Visual equation:* `\mathbf r(t)=\langle t,t^2,t^3\rangle,\qquad \mathbf r'\times\mathbf r''=\langle 6t^2,-6t,2\rangle`
*Interactive visual:* `InteractiveEquation`

The helix has constant curvature and torsion, so it cannot show how those quantities vary along a general curve. For that, use the twisted cubic, whose position vector has components t, t squared, and t cubed. Its velocity is one, two t, three t squared, and its acceleration is zero, two, six t. The cross product of velocity and acceleration is the vector six t squared, negative six t, two, which is never zero, so the curve is regular and the Frenet frame exists everywhere. At t equals zero, velocity is one, zero, zero and acceleration is zero, two, zero, so they are perpendicular and the curvature is two. The torsion at zero is three. At t equals one, velocity is one, two, three with speed square root of fourteen, about 3.742, and the cross product is six, negative six, two with magnitude square root of seventy-six, about 8.718. Dividing by the cube of the speed gives curvature about 0.1664. The triple product of velocity, acceleration, and jerk is twelve, and the square of the cross-product magnitude is seventy-six, giving torsion three divided by nineteen, about 0.1579. Slide the parameter toward plus or minus 1.5 and watch the curvature drop as the cubic straightens vertically, while moving toward zero makes the curve bend sharply.

- **Example:** At t zero the curvature is two and the torsion is three. At t one the curvature is about 0.1664 and the torsion is three divided by nineteen, about 0.1579.
- **Why does this work?:** Unlike the helix, the twisted cubic bends and twists by different amounts at different points, so the sliders show the invariants genuinely depending on position.

## [09:09] Worked example: helix at parameter pi over two  
`example` · 219 words · est. 88 s
*Concepts:* curvature, torsion-and-frenet-frame
*Visual equation:* `\kappa=\frac{2}{5}=0.4,\qquad \tau=\frac{1}{5}=0.2,\qquad x+2z=\pi`

Let us work through a helix with radius two, vertical rise one, and parameter t equal to pi over two. Velocity is negative two sine t, two cosine t, one, which becomes negative two, zero, one. Acceleration is negative two cosine t, negative two sine t, zero, which becomes zero, negative two, zero. The speed is square root of five. At this instant velocity and acceleration are perpendicular, so the unit normal is simply zero, negative one, zero. The unit tangent is negative two over square root of five, zero, one over square root of five. Taking the cross product of T and N gives the binormal, one over square root of five, zero, two over square root of five. The osculating plane passes through the point zero, two, pi over two with that normal, so its equation simplifies to x plus two z equals pi. The cross product of velocity and acceleration is two, zero, four with magnitude two square root of five, so curvature is two over five, equal to 0.4. The jerk vector at pi over two is two, zero, zero, so the triple product is four and torsion is four over twenty, equal to 0.2. Both values match the helix formulas. The osculating circle has radius 2.5 and center zero, negative 0.5, pi over two.

- **Example:** For the helix with radius two and rise one at t equals pi over two, velocity is negative two, zero, one and acceleration is zero, negative two, zero. They are perpendicular, so the unit normal is the negative y direction.
- **Why does this work?:** The binormal is the unit normal of the osculating plane, so computing T cross N immediately gives the plane's equation.

## [10:37] Tangential and normal acceleration  
`rigor` · 221 words · est. 88 s
*Concepts:* motion-in-space
*Visual equation:* `\mathbf a=v'\mathbf T+\kappa v^2\mathbf N,\qquad a_T=\frac{\mathbf v\cdot\mathbf a}{v},\qquad a_N=\frac{|\mathbf v\times\mathbf a|}{v}`
*Interactive visual:* `InteractiveEquation`

For a particle moving through space, velocity is tangent to the path and acceleration splits into two perpendicular pieces. Write velocity as speed times the unit tangent. Differentiating with the product rule gives acceleration equals the derivative of speed times the unit tangent, plus speed times the derivative of the unit tangent. Converting to an arc-length derivative turns the second term into speed squared times curvature times the unit normal. This is the decomposition acceleration equals a sub T T plus kappa v squared N. The tangential part changes speed; the normal part changes direction and points toward the center of curvature with magnitude speed squared divided by the radius of curvature. A car speeding up on a straight road has only tangential acceleration, while a car rounding a curve at constant speed has only normal acceleration. The projectile interactive equation lets you vary launch speed, launch angle, and time. At twenty metres per second, forty-five degrees, and one second, position is about 14.14 metres horizontally and 9.24 metres vertically, speed is about 14.79 metres per second, tangential acceleration is about negative 2.876, normal acceleration is about 9.368, and the radius of curvature is about 23.36 metres. At the apex, vertical velocity vanishes, tangential acceleration is zero, normal acceleration equals gravity, and the speed is still the horizontal component, not zero.

- **Notation:** Tangential acceleration a sub T is the rate of change of speed. Normal acceleration a sub N is the component of acceleration perpendicular to velocity, equal to speed squared divided by radius of curvature.
- **Example:** For a projectile launched at twenty metres per second at forty-five degrees, at time one second the speed is about 14.79 metres per second, tangential acceleration is about negative 2.876, and normal acceleration is about 9.368 metres per second squared.

## [12:05] Acceleration is not always along the path  
`misconception` · 175 words · est. 70 s
*Concepts:* motion-in-space, curvature

A common misconception says that acceleration always points in the direction of motion and that its magnitude is simply the rate of change of speed. That is true only for motion along a straight line. In general acceleration has a tangential component that changes speed and a normal component that changes direction. In uniform circular motion the speed is constant, so tangential acceleration is zero, yet acceleration points toward the center and has magnitude speed squared divided by radius. In projectile motion the acceleration is always straight down, while the velocity tilts along the parabola, so the two are parallel only when the projectile moves vertically. A related confusion is to think curvature measures the length of the acceleration vector. Curvature measures only the component of acceleration perpendicular to velocity, rescaled by speed squared. A particle can have enormous acceleration along a straight track because it is speeding up rapidly, with zero curvature. Conversely, a gently curving path traversed at high speed can have large normal acceleration because the normal term grows with speed squared.

- **Why does this work?:** Acceleration points along velocity only on a straight path. On a curve, the perpendicular component is what turns the velocity vector.
- **Example:** In uniform circular motion the speed is constant, so tangential acceleration is zero, yet acceleration points toward the center with magnitude speed squared over radius.

## [13:15] From Frenet frames to DNA and graphics  
`research` · 219 words · est. 88 s
*Concepts:* torsion-and-frenet-frame, curvature

Curvature and torsion are not only textbook quantities; they are the intrinsic degrees of freedom of a space curve and appear across science and engineering. In computer animation and computer-aided design, a cross-section or camera is swept along a spline using a moving frame. Using the raw Frenet frame can cause the cross-section to flip suddenly when curvature passes through zero, so production systems use rotation-minimising frames that transport the normal with minimal twist. In structural biology, elastic rod models of DNA assign bending energy proportional to curvature squared and twist energy proportional to torsion squared. Those two invariants help separate writhe, the coiling of the double helix axis, from twist, the winding of the strands around that axis, which is central to understanding supercoiling and gene regulation. In accelerator and plasma physics, a charged particle in a uniform magnetic field traces a helix whose curvature and torsion are determined by the field strength and velocity components, so the geometry of the trajectory encodes the field. In geometric analysis, curve-shortening flow moves each point along its normal at speed equal to curvature, smoothing a closed curve toward a circle while preserving its topology. All of these applications rest on the same computational chain: differentiate position, cross velocity with acceleration, and divide by powers of speed to extract geometric invariants.

- **AI / research connection:** In computer animation and robotics, rotation-minimising frames replace the raw Frenet frame when a curve passes near an inflection point, because the principal normal can flip discontinuously where curvature vanishes.
- **Example:** Elastic rod models of DNA treat bending energy as proportional to curvature squared and twist energy as proportional to torsion squared, separating writhe from twist in supercoiled molecules.

## [14:43] Active recall: curvature and torsion formulas  
`recall` · 29 words · est. 12 s
*Concepts:* curvature, torsion-and-frenet-frame

**Question:** Active recall. State the curvature and torsion formulas for a regular space curve r of t in terms of its first three derivatives, and explain what each formula requires.

*Model answer (revealed after the thinking pause):* Curvature is the magnitude of r prime cross r double prime divided by the cube of the magnitude of r prime. Torsion is the triple product of r prime, r double prime, and r triple prime divided by the square of the magnitude of r prime cross r double prime. Both require r prime to be non-zero, and torsion also requires r prime cross r double prime to be non-zero so the Frenet frame exists.

## [14:54] Answer: cross products divided by speed powers  
`recall` · 128 words · est. 51 s
*Concepts:* curvature, torsion-and-frenet-frame

Curvature equals the magnitude of the cross product of velocity and acceleration, divided by the cube of the speed. Torsion equals the scalar triple product of velocity, acceleration, and jerk, divided by the square of the magnitude of velocity cross acceleration. The curvature formula needs the velocity to be non-zero so that the curve is regular and the unit tangent is defined. The torsion formula additionally needs velocity cross acceleration to be non-zero, because the principal normal and binormal are undefined at a point where acceleration is parallel to velocity, as at an inflection point of a planar curve. A useful check is the circular helix, where curvature is the radius divided by radius squared plus rise squared, and torsion is the rise divided by the same denominator.

## [15:46] Active recall: acceleration components  
`recall` · 25 words · est. 10 s
*Concepts:* motion-in-space

**Question:** Active recall. How does acceleration split into tangential and normal components for motion along a space curve, and which component is responsible for changing speed?

*Model answer (revealed after the thinking pause):* Acceleration equals the derivative of speed times the unit tangent plus curvature times speed squared times the principal unit normal. The tangential component, the derivative of speed, changes the speed. The normal component, curvature times speed squared, changes the direction of motion and points toward the center of curvature.

## [15:56] Answer: speed change versus direction change  
`recall` · 127 words · est. 51 s
*Concepts:* motion-in-space

Write velocity as speed times unit tangent. Differentiating gives acceleration equals derivative of speed times unit tangent plus speed times derivative of unit tangent. The derivative of the unit tangent with respect to time is curvature times speed times the unit normal, so the second term is curvature times speed squared times the normal. The tangential component is the rate of change of speed. The normal component points toward the center of curvature, is perpendicular to velocity, and changes only the direction of motion. In uniform circular motion the tangential component is zero while the normal component has magnitude speed squared over radius. In projectile motion the acceleration is constantly downward, and the tangential component is negative while rising, zero at the apex, and positive while falling.

## [16:46] Synthesis: one vector function, two geometries  
`synthesis` · 238 words · est. 95 s
*Concepts:* vector-functions-and-space-curves, derivatives-and-integrals, arc-length, curvature, torsion-and-frenet-frame, motion-in-space
*Visual equation:* `\kappa=\frac{|\mathbf r'\times\mathbf r''|}{|\mathbf r'|^3},\qquad \tau=\frac{(\mathbf r'\times\mathbf r'')\cdot\mathbf r'''}{|\mathbf r'\times\mathbf r''|^2},\qquad \mathbf a=v'\mathbf T+\kappa v^2\mathbf N`

Let us bring the chapter together. A vector function packages three coordinate functions into one moving point in space. Limits, derivatives, and integrals act componentwise. The derivative is velocity, its direction normalized is the unit tangent, and its length is speed. Arc length is the integral of speed and supplies the intrinsic parameter s, so that differentiating the unit tangent with respect to s measures bending per unit distance. Curvature equals the magnitude of r prime cross r double prime divided by speed cubed; it is zero for a line and one over radius for a circle. Torsion equals the triple product of the first three derivatives divided by the squared magnitude of r prime cross r double prime; it measures how the osculating plane twists and vanishes for planar curves. For a circular helix, curvature is R over R squared plus c squared and torsion is c over the same denominator, both constant. In motion, acceleration splits into a tangential part that changes speed and a normal part of magnitude curvature times speed squared that turns the velocity toward the center of curvature. The interactive lab makes these formulas visible by varying helix radius and pitch, sweeping along a twisted cubic, and tracking a projectile's velocity decomposition. In the next chapter we move from one-parameter curves to surfaces defined by functions of two variables, where partial derivatives and gradients take over the role of the single derivative.

- **Prerequisites:** Before moving on, make sure you can differentiate and integrate vector functions componentwise, compute arc length by integrating speed, derive curvature from the unit tangent, and split acceleration into tangential and normal parts.
- **Why does this work?:** Speed and acceleration depend on the parametrization, while curvature and torsion describe the curve itself. The Frenet frame records how the curve's bending and twisting directions rotate along arc length.
