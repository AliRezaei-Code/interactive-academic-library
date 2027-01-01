# Nozzles, Diffusers, and Wind Tunnels: One-Dimensional Compressible Flow in Varying-Area Ducts

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `compressible-flow-nozzles-and-wind-tunnels`  
**Chapter:** `compressible-flow-nozzles-and-wind-tunnels`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2696 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on Chapter 10 of Anderson's Fundamentals of Aerodynamics: quasi-one-dimensional compressible flow, the area–Mach relation, choking and choked mass flow, nozzle operating regimes, diffuser pressure recovery, and supersonic wind-tunnel pressure ratios.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Reservoirs, throats, and back pressure  
`opening` · 170 words · est. 68 s
*Concepts:* quasi-one-dimensional-flow, area-mach-relation, choking
*Interactive visual:* `AerodynamicsExplorer`

A jet engine, a rocket motor, and a supersonic wind tunnel all turn a pressure difference into a controlled stream. The hardware that does the work is a duct whose cross-sectional area changes along its length. In a garden hose, squeezing the flow makes it faster. That intuition holds for slow flow, and it fails once the flow is supersonic. A supersonic nozzle must first narrow to a throat and then widen, and once the throat reaches Mach one, the mass flow through the whole duct is fixed by the reservoir pressure, the reservoir temperature, and the throat area alone. In this lecture we will derive the relation between area, Mach number, and velocity, compute choked mass flow, classify what happens as back pressure falls, understand diffusers, and work out the pressure budget of a supersonic wind tunnel. Along the way we will use an interactive isentropic flow explorer that lets you move the Mach number across the sonic point and watch pressure, temperature, density, and area ratio respond live.

- **Notation:** The local Mach number compares flow speed to sound speed. The throat area is called A star, and the reservoir pressure and temperature are called p zero and T zero. The pressure outside the nozzle exit is the back pressure.
- **Why does this work?:** A nozzle converts pressure in a reservoir into flow speed. A supersonic nozzle must narrow to a throat and then widen, and the throat fixes the mass flow once the flow there becomes sonic.

## [01:08] The crowded corridor and the compressible reversal  
`intuition` · 159 words · est. 64 s
*Concepts:* quasi-one-dimensional-flow, area-mach-relation

Picture a crowded corridor that narrows. People walking through the bottleneck must move faster, so velocity rises as area falls. That is the subsonic picture, where the air behaves almost like an incompressible crowd. Now picture a supersonic crowd. To make it move faster we must accelerate it, and accelerating a supersonic stream causes a large drop in pressure and therefore a large drop in density. Each kilogram of gas expands dramatically. To let that expanding gas pass, the corridor has to widen. The switch between the two behaviors occurs at Mach one, where the decrease of density with velocity exactly balances the increase of velocity. That balance is why a throat can pass only a limited mass flux per unit area, and why the same area ratio above one can correspond either to a slow subsonic flow or to a fast supersonic flow. The geometry alone cannot tell you which branch you are on; the pressure downstream decides.

- **Example:** At Mach one the area ratio reaches its minimum value of one. At Mach two the area must be about one point six nine times the throat area, and at Mach two point five it must be about two point six four times the throat area.
- **Why does this work?:** Below Mach one, density changes little and narrowing a duct speeds the flow. Above Mach one, speeding the flow requires a large pressure and density drop, so the duct must widen to make room for the expanding gas.

## [02:11] Deriving the area–Mach relation  
`rigor` · 201 words · est. 80 s
*Concepts:* area-mach-relation, quasi-one-dimensional-flow
*Visual equation:* `\frac{dA}{A}=(M^2-1)\frac{dV}{V},\qquad \frac{A}{A^*}=\frac{1}{M}\left[\frac{2}{\gamma+1}\left(1+\frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`

Let us derive the central relation. Steady mass flow says density times area times velocity is constant. Taking logarithmic differentials, the fractional changes in density, area, and velocity add to zero. For inviscid isentropic flow along a streamline, momentum says pressure change equals minus density times velocity times velocity change. The sound speed squared is pressure change over density change at constant entropy, so the fractional density change equals minus M squared times the fractional velocity change. Substituting this into the continuity differential gives area change over area equals M squared minus one, times velocity change over velocity. Below Mach one the coefficient is negative, so area and velocity change in opposite directions. Above Mach one the coefficient is positive, so they change together. At Mach one the coefficient vanishes, and a finite velocity change requires zero area change. Using the constant stagnation temperature to relate velocity to Mach number, the equation separates and integrates from the throat, where area equals A star and Mach equals one. The result is the area–Mach relation. It equals one at Mach one, grows without bound as Mach number tends to zero, and gives two positive Mach numbers for every area ratio greater than one.

- **Notation:** Here A is local area, A star is the throat area where Mach equals one, V is velocity, M is Mach number, and gamma is the ratio of specific heats. For air gamma is approximately one point four.
- **Proof:** Differentiate constant mass flow to get the fractional changes in density, area, and velocity summing to zero. Isentropic momentum and the definition of sound speed turn the density change into minus M squared times the fractional velocity change. Collecting terms gives the differential area relation, and integrating from Mach one at the throat gives the algebraic area–Mach relation.

## [03:32] Choked mass flow from the sonic throat  
`rigor` · 192 words · est. 77 s
*Concepts:* choking, quasi-one-dimensional-flow
*Visual equation:* `\dot m=\frac{p_0 A^*}{\sqrt{T_0}}\sqrt{\frac{\gamma}{R}}\left(\frac{2}{\gamma+1}\right)^{\frac{\gamma+1}{2(\gamma-1)}},\qquad \dot m\approx 0.0404\,\frac{p_0 A^*}{\sqrt{T_0}}`

Now evaluate the mass flow when the throat is sonic. At Mach one, the temperature ratio is two over gamma plus one, and the density ratio is two over gamma plus one raised to the power one over gamma minus one. The sonic velocity is the square root of gamma times R times the throat temperature. Multiplying density, velocity, and area gives the choked mass flow formula. For air with gamma one point four and gas constant two hundred eighty-seven, the coefficient works out to about zero point zero four zero four. A reservoir at one megapascal and five hundred kelvins with a throat of one thousandth of a square metre therefore passes about one point eight kilograms per second. Sea-level air with a throat of zero point zero one square metres passes about two point four kilograms per second. Notice what is absent from the formula: the back pressure, the length of the nozzle, and the shape of the diverging section. Once the throat is sonic, the duct is capacity limited. Lowering the back pressure further cannot increase the mass flow; it can only change where the pressure adjustment takes place.

- **Notation:** Mass flow is m dot, p zero and T zero are reservoir stagnation pressure and temperature, A star is throat area, R is the specific gas constant, and gamma is the ratio of specific heats. With pressure in pascals, area in square metres, and temperature in kelvins, the result is in kilograms per second.
- **Why does this work?:** At Mach one the mass flux per unit area reaches its maximum. Evaluating density times velocity times area using the sonic stagnation ratios gives a mass flow that depends only on reservoir conditions and throat area, not on back pressure.

## [04:48] Inside the isentropic flow explorer  
`example` · 221 words · est. 88 s
*Concepts:* area-mach-relation, choking
*Visual equation:* `M=2:\quad p/p_0=0.1278,\quad T/T_0=0.5556,\quad A/A^*=1.688`
*Interactive visual:* `AerodynamicsExplorer`

Let us inspect the isentropic mode of the aerodynamics explorer. The large plot shows static pressure, temperature, and density ratios as functions of Mach number, and the readout panel shows the current values plus the area ratio. Start the Mach slider at two. The readout gives static pressure at about twelve point eight percent of reservoir pressure, temperature at about fifty-five point six percent, density at about twenty-three percent, and area ratio one point six eight eight. That means the nozzle must expand to about one point seven times the throat area to reach Mach two. Now drag the slider down toward one. The area ratio falls to exactly one at the sonic point, while pressure ratio rises to zero point five two eight three. Continue below one to Mach zero point five: the area ratio climbs back to one point three four zero. The curve is U-shaped, so an area ratio of one point six eight eight corresponds both to Mach two and to a low subsonic Mach number near zero point three seven. The explorer keeps the reservoir ratios fixed and uses gamma one point four throughout. Use it to build intuition for which branch a nozzle must be on: if the flow is accelerating from a reservoir through a throat, the diverging section must carry the supersonic branch.

- **Example:** With the Mach slider at two, the explorer reads pressure ratio zero point one two seven eight, temperature ratio zero point five five five six, density ratio zero point two three zero zero, and area ratio one point six eight eight. At Mach zero point five the area ratio is one point three four zero.
- **Why does this work?:** The area ratio is U-shaped in Mach number, with its minimum of one at the sonic point. Moving the slider across Mach one shows the two branches of the area–Mach relation on a single curve.

## [06:17] Worked example: a shock-free converging–diverging nozzle  
`example` · 293 words · est. 117 s
*Concepts:* area-mach-relation, choking, nozzle-operating-regimes
*Visual equation:* `\dot m=1.807\ \mathrm{kg/s},\qquad M_e\approx2.20,\qquad p_e=93.96\ \mathrm{kPa},\qquad T_e=254.4\ \mathrm{K}`

Here is a worked example. A reservoir at one megapascal and five hundred kelvins supplies a converging–diverging nozzle with throat area zero point zero zero one square metres and exit area zero point zero zero two square metres. The area ratio is two. First compute the choked mass flow: zero point zero four zero four times one million times zero point zero zero one, divided by the square root of five hundred. That gives one point eight zero seven kilograms per second. Next invert the area–Mach relation at an area ratio of two on the supersonic branch. Trying Mach two point two gives an area ratio of about two point zero zero five, and Mach two point one nine seven gives two point zero zero zero, so the exit Mach number is about two point two zero. The subsonic root is about zero point three zero six, which belongs to a higher-back-pressure operating condition. Now compute the exit pressure. One plus zero point two times Mach squared is one point nine six five. Raising that to the power minus three point five gives zero point zero nine three nine six, so the exit pressure is ninety-three point nine six kilopascals. The exit temperature is five hundred divided by one point nine six five, or two hundred fifty-four point four kelvins. As a check, the exit density is one point two eight six kilograms per cubic metre, the sound speed is three hundred nineteen point eight metres per second, and the velocity is about seven hundred two point five metres per second. Multiplying density, velocity, and exit area returns one point eight zero seven kilograms per second, matching the throat. The continuity check confirms that the area ratio and isentropic ratios were used consistently.

- **Example:** A reservoir at one megapascal and five hundred kelvins feeds a nozzle with throat area zero point zero zero one square metres and exit area zero point zero zero two square metres. The choked mass flow is one point eight zero seven kilograms per second, the supersonic exit Mach number is about two point two zero, the exit pressure is ninety-three point nine six kilopascals, and the exit temperature is two hundred fifty-four point four kelvins.
- **Notation:** The area ratio at the exit is two. The area–Mach relation has two roots for this ratio: a supersonic root near two point two zero and a subsonic root near zero point three one. The shock-free design condition selects the supersonic root.

## [08:14] Diffusers and the cost of a normal shock  
`rigor` · 189 words · est. 76 s
*Concepts:* diffusers, nozzle-operating-regimes
*Visual equation:* `\left(\frac{p_{02}}{p_{01}}\right)_{M_1=2.5}=0.4990,\qquad \left(\frac{p_{02}}{p_{01}}\right)_{M_1=3}=0.3283`

A diffuser does the reverse of a nozzle: it slows the flow and raises static pressure. The area–Mach relation dictates its shape. A subsonic diffuser must widen. A supersonic diffuser must narrow to decelerate the flow toward Mach one, pass through a throat, and then, once the flow is subsonic, widen again to recover pressure. The unavoidable penalty is the shock or shock system that makes the transition from supersonic to subsonic flow. Across a normal shock at Mach two, the stagnation pressure drops to about seventy-two percent of its upstream value. At Mach two point five it drops to about fifty percent, and at Mach three to about thirty-three percent. That lost stagnation pressure cannot be recovered by any diffuser downstream. Real diffusers also fight boundary-layer growth and separation, especially when the area increases too quickly. A wide-angle diffuser is compact but inefficient. In supersonic inlets, a shock interacting with the boundary layer can separate the flow and cause the inlet to unstart, pushing the shock system upstream. The one-dimensional pressure recovery is therefore an optimistic limit that real hardware approaches only with careful contouring and flow control.

- **Notation:** A diffuser converts kinetic energy into static pressure. Subsonic diffusion needs increasing area, while supersonic diffusion needs decreasing area down to a throat before the flow can be made subsonic.
- **Why does this work?:** A normal shock loses stagnation pressure, and the loss grows rapidly with upstream Mach number. Supersonic diffusers therefore try to place the shock at the lowest possible Mach number.

## [09:30] Supersonic wind-tunnel pressure ratios  
`example` · 251 words · est. 100 s
*Concepts:* supersonic-wind-tunnels, diffusers, choking
*Visual equation:* `\frac{p_0}{p}=\left(1+0.2M^2\right)^{3.5},\qquad \frac{p_0}{p_b}=\frac{p_{01}}{p_{02}}`

A supersonic wind tunnel combines a nozzle, a test section, and a diffuser. The nozzle expands reservoir air to the test-section Mach number. For Mach two point five, one plus zero point two times six point two five is two point two five, and raising two point two five to the three point five power gives a reservoir-to-test pressure ratio of seventeen point one. With a reservoir at five hundred kilopascals and three hundred kelvins, the test section sits at about twenty-nine point three kilopascals and one hundred thirty-three kelvins. That is cold: moisture would condense, so real tunnels dry the air, heat the reservoir, or use nitrogen. The diffuser recovers pressure after the test section, but a normal shock standing at the test section keeps only about zero point four nine nine of the stagnation pressure at Mach two point five. If the downstream diffuser then brings the subsonic flow to rest, the back pressure equals the post-shock stagnation pressure, so the reservoir-to-back-pressure ratio needed to hold that shock at the test section is only about two point zero. The nozzle expansion ratio is much larger because the low test-section pressure is produced by high velocity, not by a vacuum pump. Starting the tunnel is the harder part. Initially a strong shock tends to sit near the test section, and the diffuser throat must swallow it before the tunnel can run. That starting pressure ratio exceeds the running ratio, which is why variable diffuser throats and ejector stages are used.

- **Example:** For a test-section Mach number of two point five with reservoir air at five hundred kilopascals and three hundred kelvins, the test section is at twenty-nine point three kilopascals and one hundred thirty-three kelvins. The reservoir-to-test pressure ratio is seventeen point one, and holding a normal shock at the test section requires a reservoir-to-back ratio of two point zero.
- **Why does this work?:** The reservoir-to-test ratio sets the nozzle expansion, while the much smaller reservoir-to-back ratio reflects pressure recovery in the diffuser after the shock. Starting the tunnel requires a larger ratio than running it because the initial shock must be swallowed through the diffuser throat.

## [11:10] Choking is a capacity limit, not a valve  
`misconception` · 167 words · est. 67 s
*Concepts:* choking, nozzle-operating-regimes

A common misconception is that once a nozzle throat chokes, lowering the back pressure further will increase the mass flow. It will not. The throat is sonic, and the mass flux at the throat is at its maximum for the given reservoir conditions. The choked mass flow depends on reservoir pressure, reservoir temperature, throat area, and gas properties, but not on back pressure. What back pressure controls is the pressure adjustment downstream. In a converging nozzle, lowering back pressure below the choking value produces expansion waves outside the exit. In a converging–diverging nozzle, it pulls a normal shock toward the exit, then removes the shock at the design condition, and finally produces an underexpanded jet with external expansion waves. A second misconception is that a diffuser must always widen. That is true only for subsonic flow. A supersonic diffuser must narrow to a throat, because the area–Mach relation changes sign at Mach one. Keeping these two facts straight prevents many sign errors in nozzle and inlet problems.

- **Example:** For a fixed throat area and reservoir state, the choked mass flow stays the same when back pressure is lowered. The shock in a diverging section moves downstream, and the exit jet eventually becomes underexpanded.
- **Why does this work?:** The throat is sonic and passes the maximum possible mass flux per unit area. Back pressure changes where compression or expansion occurs, not how much mass enters the duct.

## [12:17] From characteristics to modern nozzle design  
`research` · 157 words · est. 63 s
*Concepts:* supersonic-wind-tunnels, diffusers, nozzle-operating-regimes

Modern nozzle design builds on the one-dimensional relations but does not stop there. The method of characteristics computes the wall contour that produces a uniform, shock-free supersonic exit flow by tracking Mach waves and canceling reflections. That contour becomes a starting point for computational fluid dynamics, which resolves the boundary layer, entropy layers, and three-dimensional flow near the walls. In rocket nozzles, the designer must balance performance at the design altitude against separation and side loads when the nozzle is overexpanded at lower ambient pressure. Supersonic wind tunnels face a related challenge when starting: the shock must be swallowed into the diffuser throat, and the boundary layer must survive the shock interaction without separating. Variable geometry, auxiliary ejectors, and real-time shock-position monitoring are used to reach and hold test conditions. Increasingly, adjoint optimization and machine-learning surrogates explore nozzle and inlet shapes quickly, with the choked mass flow and area ratios derived here acting as hard physical constraints.

- **applications:** The method of characteristics designs shock-free supersonic nozzle contours. Computational fluid dynamics resolves boundary layers, shock interactions, and three-dimensional corner flow. Optimization and surrogate models search contour families for rockets and wind tunnels.
- **Why does this work?:** The one-dimensional relations fix throat area, mass flow, and exit area ratio. Detailed design must then manage boundary-layer blockage, shock-wave boundary-layer interaction, and off-design separation.

## [13:19] Active recall: area–Mach relation and choking  
`recall` · 44 words · est. 18 s
*Concepts:* area-mach-relation, choking

**Question:** Active recall. State the differential relation between area change and velocity change in quasi-one-dimensional compressible flow, explain the sign change at Mach one, and write the choked mass flow formula.

*Model answer (revealed after the thinking pause):* Area change over area equals M squared minus one times velocity change over velocity. Below Mach one the coefficient is negative, so a converging duct accelerates subsonic flow. Above Mach one it is positive, so a diverging duct accelerates supersonic flow. At Mach one the coefficient vanishes and the area must be stationary, which defines the throat. The choked mass flow equals p zero times A star divided by the square root of T zero, all multiplied by the square root of gamma over R and by two over gamma plus one raised to the power gamma plus one, divided by two times gamma minus one.

## [13:37] Answer: area, velocity, and the sonic throat  
`recall` · 186 words · est. 74 s
*Concepts:* area-mach-relation, choking

The differential relation is area change over area equals M squared minus one times velocity change over velocity. It comes from differentiating constant mass flow and using isentropic momentum with the sound-speed definition. When Mach number is below one, M squared minus one is negative, so reducing area increases velocity. When Mach number is above one, M squared minus one is positive, so increasing area increases velocity. At Mach one the coefficient is zero, so a smooth flow with finite velocity change must have zero area change there. That stationary point must be a minimum to let the flow pass continuously from subsonic to supersonic, and it is the throat. Evaluating the mass flow at the sonic throat gives the choked formula: p zero times A star over the square root of T zero, multiplied by the square root of gamma over R and by two over gamma plus one raised to the power gamma plus one over two times gamma minus one. For air the numerical coefficient is about zero point zero four zero four, and the mass flow does not depend on back pressure.

## [14:51] Active recall: nozzle regimes and wind-tunnel ratios  
`recall` · 47 words · est. 19 s
*Concepts:* nozzle-operating-regimes, supersonic-wind-tunnels, diffusers

**Question:** Active recall. Describe what happens in a converging–diverging nozzle as back pressure is lowered from reservoir pressure, and explain the difference between the reservoir-to-test-section pressure ratio and the shock-at-test-section pressure ratio in a supersonic wind tunnel.

*Model answer (revealed after the thinking pause):* At first the nozzle is subsonic everywhere. At the first critical back pressure the throat becomes sonic. Lowering back pressure further creates a normal shock in the diverging section, which moves toward the exit as back pressure falls. At the design back pressure the flow is shock-free and supersonic to the exit. Lower back pressure produces an underexpanded jet with external expansion waves, while higher back pressure produces external oblique shocks and then an internal shock. The reservoir-to-test-section ratio is the isentropic expansion ratio needed to reach test-section Mach number. The shock-at-test-section ratio is the much smaller reservoir-to-back-pressure ratio obtained from the post-shock stagnation pressure, because the diffuser converts surviving stagnation pressure into back pressure.

## [15:10] Answer: shocks, expansion, and pressure budgets  
`recall` · 209 words · est. 84 s
*Concepts:* nozzle-operating-regimes, supersonic-wind-tunnels, diffusers

Start with the back pressure equal to reservoir pressure: there is no flow. Lower it, and the nozzle is subsonic everywhere, with the throat approaching Mach one. At the first critical back pressure the throat becomes sonic and the mass flow is choked. Lower the back pressure a little more, and a normal shock forms in the diverging section. As back pressure falls, the shock moves downstream toward the exit, where the Mach number ahead of it is higher. At the design back pressure the shock disappears and the flow is isentropic and supersonic to the exit. Lowering back pressure below the design value gives an underexpanded jet with external expansion fans; raising it above the shock-at-exit value pushes a normal shock upstream into the nozzle, and just above the design value it gives external oblique shocks. The reservoir-to-test-section ratio is simply the isentropic pressure ratio one plus zero point two M squared raised to the three point five power. The shock-at-test-section ratio uses the stagnation pressure ratio across a normal shock: it is p one stagnation divided by p two stagnation, which is much smaller, about two at Mach two point five, because the downstream diffuser slows the flow and converts the remaining stagnation pressure into back pressure.

## [16:34] Synthesis: area controls, throat limits, pressure recovery  
`synthesis` · 210 words · est. 84 s
*Concepts:* area-mach-relation, choking, nozzle-operating-regimes, diffusers, supersonic-wind-tunnels
*Visual equation:* `\frac{A}{A^*}=\frac{1}{M}\left[\frac{2+(\gamma-1)M^2}{\gamma+1}\right]^{\frac{\gamma+1}{2(\gamma-1)}},\qquad \dot m=0.040415\,\frac{p_0A^*}{\sqrt{T_0}}`

Let us bring the chapter together. Continuity and isentropic momentum combine into the relation that area change over area equals M squared minus one times velocity change over velocity. Below Mach one, convergence accelerates the flow; above Mach one, divergence accelerates it; at Mach one the area is stationary and minimal. Integrating from the throat gives the area–Mach relation, which is one at the throat and has two branches for every larger area ratio. Choking turns that throat into a capacity limit: once it is sonic, the mass flow is fixed by reservoir pressure, reservoir temperature, and throat area. In a converging–diverging nozzle, back pressure chooses among subsonic diffusion, a shock in the diverging section, shock-free supersonic design flow, and external expansion or compression waves. A diffuser reverses the nozzle task, with the same Mach-dependent area rule and a severe penalty from normal-shock stagnation-pressure loss. The supersonic wind tunnel spends its pressure budget in two stages: the nozzle expansion ratio sets test-section conditions, while the diffuser and shock set the back-pressure requirement and the higher pressure ratio needed to start. In the next chapters these ideas extend to compressible flow over airfoils, where Mach number alters lift by the Prandtl–Glauert factor and, above the critical Mach number, produces wave drag.

- **Prerequisites:** Before moving on, make sure you can derive the area–Mach relation from continuity and isentropic momentum, compute choked mass flow, sketch the nozzle operating regimes as back pressure falls, and evaluate the pressure ratio and normal-shock recovery of a supersonic wind tunnel.
- **Why does this work?:** The same area–Mach relation explains nozzles, diffusers, and wind tunnels. Choking fixes the mass flow, while shocks fix the stagnation-pressure loss and therefore the pressure budget.
