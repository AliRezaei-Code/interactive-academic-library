# Prandtl–Meyer Function and Mach Angle: Turning Supersonic Flow

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `appendix-c-prandtl-meyer-function`  
**Chapter:** `appendix-c-prandtl-meyer-function`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2583 · **Estimated narration time:** 17 min at 150 wpm

> A lecture on Appendix C of Anderson's Fundamentals of Aerodynamics: Mach waves and the Mach angle, centered expansion fans, the derivation of the Prandtl–Meyer function, and the turning-angle relation with its finite maximum.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Turning supersonic flow without a shock  
`opening` · 134 words · est. 54 s
*Concepts:* mach-wave, expansion-fan, prandtl-meyer-function

When a supersonic stream turns away from itself around a convex corner, the adjustment spreads through a smooth fan of Mach waves. The flow accelerates, pressure and temperature fall, and the process remains isentropic. Appendix C of Anderson's aerodynamics text tabulates two things that make this expansion calculable: the Mach angle, which gives the inclination of each wave, and the Prandtl–Meyer function, which measures the accumulated turning angle between Mach one and the local Mach number. In this lecture we will see why the turning angle is the difference between two values of that function, derive the function from wave geometry and the energy equation, and use it to solve both the forward problem of finding a downstream Mach number and the inverse problem of finding the wall angle needed for a desired state.

- **Notation:** Mach number is the flow speed divided by the local speed of sound. The Mach angle is denoted mu, the flow turning angle is theta, and the Prandtl–Meyer function is nu of M.
- **Why does this work?:** A convex corner in supersonic flow produces a smooth isentropic expansion fan rather than a shock. The Prandtl–Meyer function converts the turning angle of the wall into the change in Mach number across the fan.

## [00:53] The bow wave of a speedboat  
`intuition` · 156 words · est. 62 s
*Concepts:* mach-wave, expansion-fan

Picture a speedboat moving faster than the waves it creates. The bow wave trails behind at a fixed half-angle that depends only on how fast the boat moves compared with the wave speed. A supersonic aircraft leaves a similar cone of disturbed air. Inside the cone you can hear the aircraft, and outside it the air has no warning that it is coming. That cone half-angle is the Mach angle. Now suppose the aircraft surface curves away from the flow at a convex corner. Each point along the turn launches a Mach wave, and because the flow accelerates as it turns, each successive wave leans at a slightly smaller angle. The stack of waves fills a wedge-shaped region called an expansion fan. Across that fan the flow turns gradually, without the sudden jump of a shock. It is as if the speedboat's bow wave spread into a smooth rippled wake instead of a single sharp crest.

- **Why does this work?:** A supersonic disturbance cannot send sound upstream, so its influence is confined to a cone trailing behind it. The half-angle of that cone is the Mach angle, and a family of such cones from a convex corner forms the expansion fan.

## [01:56] The Mach angle and Mach waves  
`rigor` · 164 words · est. 66 s
*Concepts:* mach-wave
*Visual equation:* `\mu=\arcsin\frac{1}{M}=\arctan\frac{1}{\sqrt{M^2-1}}`

Consider a point disturbance in a steady uniform stream of speed V and sound speed a. In a short time t the disturbance moves downstream a distance V times t, while the sound it emits spreads outward a distance a times t. When V is greater than a, the sound forms a cone behind the disturbance. The half-angle of that cone, measured from the direction of motion, has sine equal to a times t divided by V times t, which is a over V, or one over M. That is the Mach angle. At Mach two it is thirty degrees. At Mach three it is about nineteen point four seven degrees. As the Mach number grows, the angle shrinks toward zero. A Mach wave is an infinitesimally weak disturbance traveling along such a cone. It is not a shock: changes across a single Mach wave are infinitesimal. A finite turn is built from infinitely many Mach waves, each rotated slightly from the previous one.

- **Notation:** The Mach angle mu is measured between a Mach wave and the local flow direction. The Mach number is the flow speed divided by the sound speed. The angle is ninety degrees at Mach one and tends to zero at high Mach number.
- **Proof:** In time t a disturbance moves downstream a distance V times t while sound moves outward a distance a times t. The wave front joining these events makes angle mu with the flow, so sine mu equals a divided by V, which is one over M.

## [03:01] Why a small turn produces a small velocity change  
`rigor` · 215 words · est. 86 s
*Concepts:* expansion-fan, prandtl-meyer-function
*Visual equation:* `d\theta=\sqrt{M^2-1}\,\frac{dV}{V},\qquad \frac{dV}{V}=\frac{dM}{M\left(1+\frac{\gamma-1}{2}M^2\right)}`

Now consider an infinitesimal turn across one Mach wave. The velocity component tangential to the wave is continuous, because the pressure jump across a Mach wave is infinitesimal and exerts no finite tangential force. The upstream velocity makes angle mu with the wave. For an expansion turn, the downstream velocity makes angle mu plus d theta with the wave. Writing tangential velocity continuity gives V cosine mu equals V plus dV times cosine of mu plus d theta. Expanding the cosine to first order gives zero equals dV cosine mu minus V sine mu d theta, so d theta equals cotangent mu times dV over V. Since sine mu is one over M and cosine mu is the square root of M squared minus one divided by M, cotangent mu equals the square root of M squared minus one. That gives the first relation. Next use V equals M a and the energy relation for sound speed, which says a squared equals stagnation sound speed squared divided by one plus gamma minus one over two times M squared. Taking logarithmic derivatives gives dV over V equals dM divided by M times one plus gamma minus one over two M squared. Multiplying the two results gives a differential equation for theta that depends only on M.

- **Notation:** Across a Mach wave, the velocity component tangential to the wave is continuous. The downstream flow turns through a small angle d theta while its speed changes by dV.
- **Proof:** Write V cosine mu equals V plus dV times cosine of mu plus d theta, expand the cosine to first order, and use cotangent mu equals the square root of M squared minus one. Then differentiate V equals M a using the energy relation for sound speed.

## [04:27] Integrating to the Prandtl–Meyer function  
`rigor` · 232 words · est. 93 s
*Concepts:* prandtl-meyer-function, maximum-turning
*Visual equation:* `\nu(M)=\sqrt{\frac{\gamma+1}{\gamma-1}}\arctan\sqrt{\frac{\gamma-1}{\gamma+1}(M^2-1)}-\arctan\sqrt{M^2-1}`

Because the right-hand side of the differential equation depends only on M, the turning between any two Mach numbers is the difference of a single primitive evaluated at those two states. We choose the reference state to be Mach one, where the turning angle is zero, and call the primitive the Prandtl–Meyer function. To integrate it, substitute t equals the square root of M squared minus one. The integrand becomes t squared divided by one plus t squared times a plus b t squared, with a equal to gamma plus one over two and b equal to gamma minus one over two. Partial fractions split this into minus one over one plus t squared plus one over one plus b over a times t squared. Integrating gives minus arctangent of t plus the square root of a over b times arctangent of t times the square root of b over a. Substituting back gives the closed form displayed. As M tends to infinity, both arctangent arguments tend to infinity and each arctangent tends to pi over two. The result is a finite maximum angle, pi over two times the square root of gamma plus one over gamma minus one, minus one. For gamma equal to one point four this is one hundred thirty point four five four one degrees. The finite maximum is the total isentropic turning budget from the sonic state.

- **Notation:** The Prandtl–Meyer function nu of M is an angle in radians defined to be zero at Mach one. Its maximum value as Mach number tends to infinity is pi over two times the square root of gamma plus one over gamma minus one, minus one.
- **Example:** For gamma equal to one point four, nu at Mach two is twenty six point three seven nine eight degrees, and the maximum is one hundred thirty point four five four one degrees.

## [06:00] Worked example: a ten-degree expansion from Mach two  
`example` · 288 words · est. 115 s
*Concepts:* turning-angle-relation, prandtl-meyer-function, expansion-fan
*Visual equation:* `\theta=10^{\circ},\quad \nu(M_2)=36.3798^{\circ},\quad M_2=2.3849,\quad \frac{p_2}{p_1}=0.5480,\quad \frac{T_2}{T_1}=0.8421`

Let us work an example. A supersonic stream at Mach two in air with gamma one point four turns through an expansion fan of ten degrees. From the table, the upstream Prandtl–Meyer angle is twenty six point three seven nine eight degrees. Adding the turning angle gives twenty six point three seven nine eight plus ten, which is thirty six point three seven nine eight degrees. Inverting the function, by table or by numerical root finding, gives a downstream Mach number of two point three eight four nine. The upstream Mach angle is thirty degrees and the downstream Mach angle is twenty four point seven nine zero eight degrees. The temperature ratio is one plus zero point two times four, divided by one plus zero point two times the square of two point three eight four nine. That is one point eight divided by two point one three seven five, or zero point eight four two one. The pressure ratio is zero point eight four two one raised to the power three point five, which is zero point five four eight zero. The density ratio is zero point six five zero seven. The velocity ratio is the Mach-number ratio two point three eight four nine over two, times the square root of the temperature ratio, giving one point zero nine four three. Stagnation pressure and stagnation temperature do not change. The fan occupies an angular sector between its first and last Mach waves of thirty plus ten minus twenty four point seven nine zero eight, which is fifteen point two zero nine two degrees. The leading edge makes angle mu one with the upstream flow, while the trailing edge makes angle mu two with the turned downstream flow.

- **Example:** Start at Mach two with gamma one point four. The Prandtl–Meyer angle is twenty six point three seven nine eight degrees. Add ten degrees and invert the table to find Mach two point three eight four nine.
- **Why does this work?:** The expansion lowers static pressure to fifty four point eight percent of its upstream value while raising velocity by about nine point four percent. Stagnation pressure and temperature are unchanged.

## [07:55] Inside the two live equations  
`example` · 294 words · est. 118 s
*Concepts:* prandtl-meyer-function, mach-wave, turning-angle-relation, maximum-turning
*Visual equation:* `\nu_{\max}=130.4541^{\circ},\qquad \nu(2)=26.3798^{\circ},\qquad \mu(2)=30.0000^{\circ}`
*Interactive visual:* `InteractiveEquation`

The two interactive equations let you explore the appendix continuously. In the first one, set Mach two and gamma one point four. The readout confirms nu equals twenty six point three seven nine eight degrees, or zero point four six zero four radians, the Mach angle equals thirty degrees, the maximum angle equals one hundred thirty point four five four one degrees, and the remaining turning budget is one hundred four point zero seven four three degrees. Now raise Mach to three: nu rises to forty nine point seven five seven three degrees and the Mach angle falls to nineteen point four seven one two degrees. Raise Mach to five: nu is seventy six point nine two zero two degrees and only fifty three point five three three nine degrees of turning budget remain. Move the gamma slider. At gamma one point one the maximum angle rises to three hundred twenty two point four three one eight degrees; at gamma one point six seven it falls to eighty nine point six six three nine degrees. The second interactive equation solves the inverse problem. With Mach two and ten degrees of turn it returns Mach two point three eight four nine, pressure ratio zero point five four eight zero, temperature ratio zero point eight four two one, and velocity ratio one point zero nine four three. Increase the turn to twenty degrees from Mach two: the downstream Mach number rises to two point eight three zero six, pressure ratio falls to zero point two seven five two, and velocity ratio rises to one point one seven seven zero. If you request more turning than the remaining budget allows, the readout turns red and reports that no isentropic solution exists, rather than returning a meaningless number.

- **Example:** The first interactive equation has sliders for Mach number and gamma and reports nu in degrees and radians, the Mach angle, the maximum angle, and the remaining turning budget. The second has sliders for upstream Mach number, turning angle, and gamma, and solves for the downstream Mach number.
- **Why does this work?:** In the first equation, raising Mach from two to four raises nu to sixty five point seven eight four eight degrees. Lowering gamma to one point one raises the maximum angle to three hundred twenty two point four degrees.

## [09:53] Expansion is not compression  
`misconception` · 218 words · est. 87 s
*Concepts:* expansion-fan, maximum-turning, turning-angle-relation

Two misconceptions are common. The first is that the Prandtl–Meyer relation describes any supersonic turn, including a concave compression corner. It does not. The centered fan is an isentropic expansion, and the relation theta equals nu of M two minus nu of M one only applies when the wall turns away from the flow and the Mach number increases. A concave corner compresses the flow through an oblique shock. The flow slows, pressure rises, and entropy is produced. Compare the same ten-degree turn at Mach two in both directions. Expansion gives downstream Mach two point three eight four nine and pressure ratio zero point five four eight. Compression gives an oblique shock with downstream Mach one point six four zero five, pressure ratio one point seven zero seven, and stagnation-pressure ratio zero point nine eight four six. The direction of the turn changes the entire physics. The second misconception is that a supersonic stream can be turned through any angle by expanding it. The Prandtl–Meyer function has a finite maximum of about one hundred thirty point four five degrees for air. From Mach two the available turn is only about one hundred four point zero seven degrees. Beyond that, the isentropic model reaches zero temperature and pressure and the maximum possible speed, and no further isentropic expansion exists.

- **Why does this work?:** The Prandtl–Meyer relation is valid only for isentropic expansion, where the Mach number increases. A concave compression corner produces an oblique shock with entropy rise.
- **Example:** Ten degrees of expansion from Mach two gives downstream Mach two point three eight four nine and pressure ratio zero point five four eight. Ten degrees of compression gives an oblique shock with downstream Mach one point six four zero five and pressure ratio one point seven zero seven.

## [11:20] Expansion fans in nozzle design and computation  
`research` · 206 words · est. 82 s
*Concepts:* expansion-fan, prandtl-meyer-function, maximum-turning

The Prandtl–Meyer function is used directly in design. Supersonic nozzles are contoured by the method of characteristics so that expansion waves generated at the throat and walls cancel at the exit, producing uniform flow in the test section. At each wall point the local turning angle is chosen from the Prandtl–Meyer angle needed to reach the design Mach number, and wall coordinates are found by intersecting characteristics. Hypersonic waveriders and supersonic inlets use similar expansion calculations over shoulders and ramps. Expansion fans are also visible. The exhaust of an underexpanded rocket nozzle forms a fan at the lip that turns the exhaust outward and lowers its pressure, and schlieren images show the fan as a smooth wedge followed by shock diamonds. In computational fluid dynamics, the steady expansion fan is the two-dimensional relative of the centered rarefaction wave in a shock tube. Approximate Riemann solvers use the same wave-curve structure, and the analytic Prandtl–Meyer fan is a benchmark for verifying that a code computes rarefactions accurately without adding spurious entropy. At high temperatures, vibrational excitation and dissociation change the effective specific-heat ratio, so hypersonic design integrates the turning relation numerically with a temperature-dependent equation of state, but the finite angle budget and the physical picture remain.

- **Why does this work?:** Supersonic nozzles and waveriders are contoured by the method of characteristics, which uses the Prandtl–Meyer relation to turn the flow and cancel waves at the design condition.
- **Example:** An underexpanded rocket nozzle forms an expansion fan at its lip, turning the exhaust outward until its pressure matches the surroundings. Shock-capturing codes compare computed fans against the analytic Prandtl–Meyer profile.

## [12:42] Active recall: Mach angle and wave relation  
`recall` · 32 words · est. 13 s
*Concepts:* mach-wave, expansion-fan

**Question:** Active recall. How is the Mach angle defined, what is its value at Mach two, and how is an infinitesimal turning angle related to the change in velocity across a Mach wave?

*Model answer (revealed after the thinking pause):* The Mach angle mu is arcsin of one over M, the angle between a Mach wave and the local flow direction. At Mach two it is arcsin of one half, which is thirty degrees. For an infinitesimal expansion turn across a Mach wave, tangential velocity continuity gives d theta equals cotangent mu times dV over V. Since cotangent mu equals the square root of M squared minus one, this becomes d theta equals the square root of M squared minus one times dV over V. A finite expansion fan is the integral of these infinitesimal turns.

## [12:55] Answer: geometry of a Mach cone  
`recall` · 204 words · est. 82 s
*Concepts:* mach-wave, expansion-fan

In time t a disturbance moves downstream a distance V times t and sound moves outward a distance a times t. The Mach cone half-angle mu satisfies sine mu equals a t divided by V t, which is a over V, or one over M. At Mach two, sine mu is one half, so mu is thirty degrees. At Mach one the angle is ninety degrees, and at large Mach number it tends to zero. Across an infinitesimal Mach wave the tangential velocity component is continuous. Upstream the velocity makes angle mu with the wave and downstream it makes angle mu plus d theta for an expansion. So V cosine mu equals V plus dV times cosine of mu plus d theta. Expanding the cosine to first order gives d theta equals cotangent mu times dV over V. Since sine mu is one over M and cosine mu is the square root of M squared minus one divided by M, cotangent mu equals the square root of M squared minus one. That gives d theta equals the square root of M squared minus one times dV over V. Combining this with the isentropic relation between V and M lets us integrate the total turning.

## [14:17] Active recall: Prandtl–Meyer function and turning  
`recall` · 26 words · est. 10 s
*Concepts:* prandtl-meyer-function, turning-angle-relation, maximum-turning

**Question:** Active recall. State the Prandtl–Meyer turning relation, explain how to find the downstream Mach number for a given corner angle, and describe the finite maximum angle.

*Model answer (revealed after the thinking pause):* For an isentropic expansion from Mach M one to Mach M two, the turning angle theta equals nu of M two minus nu of M one. To find the downstream Mach number, compute nu of M one, add theta, and invert the monotone function nu. The function has a finite maximum as Mach number tends to infinity, equal to pi over two times the square root of gamma plus one over gamma minus one, minus one. For air this is about one hundred thirty point four five degrees, so from a finite upstream Mach number only nu max minus nu of M one is available.

## [14:27] Answer: a difference of function values  
`recall` · 203 words · est. 81 s
*Concepts:* prandtl-meyer-function, turning-angle-relation, maximum-turning

The Prandtl–Meyer function nu of M is defined by integrating the differential turning relation from Mach one to M. It vanishes at Mach one, increases monotonically, and reaches a finite maximum as Mach number tends to infinity. For gamma one point four the closed form uses the square root of six times arctangent of the square root of M squared minus one over the square root of six, minus arctangent of the square root of M squared minus one. At Mach two it is twenty six point three seven nine eight degrees. For a centered expansion fan, the flow turns through theta equals nu of M two minus nu of M one. To find the downstream Mach number from a wall angle, add theta to nu of M one, then find the Mach number whose nu equals that sum. Because nu is strictly increasing, the inverse exists whenever the target is below the maximum. The maximum is pi over two times the square root of gamma plus one over gamma minus one, minus one, which for air is one hundred thirty point four five four one degrees. From Mach two the maximum turn is one hundred four point zero seven four three degrees.

## [15:48] Synthesis: geometry, energy, and a finite angle budget  
`synthesis` · 211 words · est. 84 s
*Concepts:* mach-wave, expansion-fan, prandtl-meyer-function, turning-angle-relation, maximum-turning

A supersonic stream communicates only along Mach waves, inclined at the Mach angle whose sine is one over M. When the flow turns around a convex corner, those waves spread into a centered expansion fan. The flow accelerates isentropically, static pressure and temperature fall, and stagnation properties stay constant. Tangential velocity continuity across each wave turns into a differential relation between turning angle and velocity, and the isentropic energy relation turns that into a differential relation between turning angle and Mach number. Integrating from Mach one gives the Prandtl–Meyer function. For any expansion between two Mach numbers the turning angle is the difference of the function values. Because the function approaches a finite maximum, the total isentropic turning available from any upstream Mach number is finite; for air the maximum from Mach one is about one hundred thirty point four five degrees. The two interactive equations let you compute the function, the Mach angle, the remaining budget, and the downstream state for any turning angle, and they refuse requests that exceed the budget. Remember the contrast with compression: concave corners make oblique shocks with entropy rise, while convex corners make smooth isentropic fans. In the next topics these expansion relations combine with shock relations to analyze supersonic airfoils and wave interactions.

- **Why does this work?:** The Mach angle fixes the geometry of a Mach wave. Tangential velocity continuity gives the incremental turning relation, the isentropic energy equation converts velocity to Mach number, and integration produces the Prandtl–Meyer function. Its difference gives the turn angle for an expansion fan.
- **Example:** From Mach two, a ten-degree expansion gives downstream Mach two point three eight four nine and pressure ratio zero point five four eight. The maximum isentropic turn from Mach two is about one hundred four point one degrees.
