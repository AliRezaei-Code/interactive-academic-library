# Oblique Shock and Expansion Waves

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `oblique-shock-and-expansion-waves`  
**Chapter:** `oblique-shock-and-expansion-waves`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2977 · **Estimated narration time:** 20 min at 150 wpm

> A lecture on turning supersonic flow: oblique shock geometry and the theta-beta-M relation, weak and strong branches, shock detachment, Prandtl-Meyer expansion fans, and shock-expansion theory for supersonic airfoils.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Turning a supersonic stream  
`opening` · 170 words · est. 68 s
*Concepts:* oblique-shock-geometry, prandtl-meyer-fan
*Interactive visual:* `InteractiveEquation`

In the previous two chapters we built the thermodynamics of compressible flow and the normal shock. Now we tilt the shock. A supersonic stream approaching a wedge cannot pass smoothly around the corner, so a straight oblique shock attaches at the apex and turns the flow parallel to the wedge face. If the wall instead turns away from the stream, the gas expands around the corner through a smooth fan of Mach waves and accelerates without a shock. These two structures dominate supersonic flow. A supersonic wing has compression surfaces where oblique shocks form and expansion surfaces where Prandtl Meyer fans form, and the pressure difference between them produces lift while the asymmetry produces wave drag. In this chapter we relate shock angle, deflection angle, and Mach number through the theta beta M relation, integrate the Prandtl Meyer function for expansion fans, and use the results to estimate supersonic airfoil loads. We will lean heavily on two interactive equations whose sliders solve the nonlinear angle relations numerically in real time.

- **Notation:** Beta is the shock angle measured from the upstream velocity, theta is the deflection angle, and mu is the Mach angle whose sine is one over M.
- **Why does this work?:** Compression turns flow into a thin shock with entropy rise, while expansion turns flow smoothly through a fan with no entropy rise. Supersonic wings use both.

## [01:08] Narrowing road versus widening road  
`intuition` · 165 words · est. 66 s
*Concepts:* oblique-shock-geometry, prandtl-meyer-fan

Picture a stream of cars on a road that narrows suddenly versus a road that widens smoothly. On the narrowing side, drivers slow and bunch up almost instantly, and the lost momentum is not recovered. On the widening side, cars accelerate and spread apart gradually as open space appears ahead. Supersonic flow behaves the same way. Turning into the flow is the narrowing road. The Mach waves generated at the wall catch up with earlier waves and pile into a thin oblique shock, raising pressure and temperature, slowing the flow, and destroying some stagnation pressure. Turning away from the flow is the widening road. Each new Mach wave finds the flow already a little faster and cooler, so the waves spread into a continuous fan around the corner. Pressure and temperature fall, the flow accelerates, and stagnation pressure stays constant. The same turning angle of fifteen degrees therefore has dramatically different effects depending on its sign, and that asymmetry is the origin of wave drag.

- **Example:** At Mach two, turning into the flow by fifteen degrees raises static pressure by a factor of two point one nine five, while turning away by fifteen degrees lowers it to zero point three nine three of the upstream value.
- **Why does this work?:** Compression waves catch up and coalesce into a shock. Expansion waves spread apart into a smooth fan that preserves total pressure.

## [02:14] Oblique shock geometry and the normal component  
`rigor` · 231 words · est. 92 s
*Concepts:* oblique-shock-geometry
*Visual equation:* `V_{t1}=V_{t2},\qquad V_{t1}=V_1\cos\beta,\qquad V_{n1}=V_1\sin\beta,\qquad \frac{p_2}{p_1}=1+\frac{2\gamma}{\gamma+1}\left(M_1^2\sin^2\beta-1\right)`

Consider a planar shock inclined at angle beta to the upstream velocity V one. Resolve the velocity into components perpendicular and parallel to the shock: the normal component is V one sine beta and the tangential component is V one cosine beta. Along the shock there is no pressure gradient in a steady inviscid flow, so tangential momentum says the tangential velocity does not change across the shock. Only the normal component jumps, and it obeys exactly the normal shock relations from chapter eight with the upstream Mach number replaced by the normal Mach number M one n equals M one sine beta. Therefore the pressure ratio is one plus two gamma over gamma plus one times M one squared sine squared beta minus one, and the density ratio is gamma plus one times M one squared sine squared beta divided by two plus gamma minus one times M one squared sine squared beta. The downstream velocity makes angle beta minus theta with the shock because the flow turns toward the shock by theta. Its normal Mach number obeys the normal shock relation at M one n, and the full downstream Mach number is that normal value divided by sine of beta minus theta. Total pressure loss also depends only on M one sine beta, so a shock can be strong even at modest upstream Mach number if beta is large.

- **Notation:** The shock line is the tangential direction. Upstream velocity has normal component V one sine beta and tangential component V one cosine beta.
- **Proof:** There is no pressure gradient along the shock, so tangential momentum makes tangential velocity continuous. Continuity and the normal-shock density ratio give the normal velocity jump. The normal component sees a normal shock with Mach number M one sine beta.

## [03:46] Deriving the theta-beta-M relation and its branches  
`rigor` · 230 words · est. 92 s
*Concepts:* theta-beta-m, shock-polar-and-detachment
*Visual equation:* `\tan\theta=2\cot\beta\,\frac{M_1^2\sin^2\beta-1}{M_1^2(\gamma+\cos 2\beta)+2}`

To relate shock angle to deflection we use geometry and the density ratio. Downstream of the shock the tangent of the angle between velocity and shock is V n two over V t two, which equals tangent of beta minus theta. Upstream the same ratio is tangent of beta. Since tangential velocity is continuous and continuity gives V n two over V n one equals rho one over rho two, dividing the two tangents yields tangent of beta minus theta divided by tangent of beta equals rho one over rho two. Inserting the normal shock density ratio at M one sine beta and using the tangent difference identity gives tangent theta equals two cotangent beta times M one squared sine squared beta minus one, divided by M one squared times gamma plus cosine two beta plus two. This is the theta beta M relation. At fixed Mach number above one, theta is zero at the Mach angle and again at beta equals ninety degrees. Between those limits it reaches a single maximum theta max. For deflections below theta max there are two roots: the weak shock at the smaller beta and the strong shock at the larger beta. At theta max the roots merge, and above it no attached straight shock exists. For Mach two, theta max is about twenty three degrees at beta about sixty four point seven degrees.

- **Notation:** Beta is the shock angle, theta the deflection, and M one the upstream Mach number. Gamma is one point four for air.
- **Why does this work?:** Set theta to zero: the numerator vanishes at the Mach angle beta equals inverse sine of one over M one, and also at beta equals ninety degrees, which is the normal shock limit. Between them theta rises to a maximum.

## [05:18] Inside the theta-beta-M explorer  
`example` · 267 words · est. 107 s
*Concepts:* theta-beta-m, shock-polar-and-detachment
*Visual equation:* `M_1=2,\ \theta=15^\circ:\quad \beta_w=45.34^\circ,\quad M_{1n}=1.423,\quad p_2/p_1=2.195,\quad M_2=1.446`
*Interactive visual:* `InteractiveEquation`

Let us explore the theta beta M interactive equation. The first slider sets upstream Mach number from one point zero five to five, and the second sets deflection angle from zero to forty degrees. At the defaults Mach two and fifteen degrees, the readout reports a weak shock angle of forty five point three four degrees, a strong shock angle of seventy nine point eight three degrees, a normal Mach number on the weak branch of one point four two three, a weak downstream Mach of one point four four six, a weak pressure ratio of two point one nine five, a total pressure ratio of zero point nine five two four, and a maximum turning angle of twenty two point nine seven degrees. The strong branch at the same conditions gives pressure ratio four point three five five and downstream Mach zero point six four four, which is subsonic. Slide the deflection down to zero. The weak shock angle becomes the Mach angle, thirty degrees at Mach two, the pressure ratio becomes one, and the downstream Mach returns to two. Meanwhile the strong shock sits at ninety degrees and reproduces the normal shock values, pressure ratio four point five and downstream Mach zero point five seven seven. Now raise the deflection to twenty five degrees. The readout switches to a detached message because twenty five exceeds the maximum turning angle of twenty two point nine seven degrees. Try Mach one point five at fifteen degrees: that is also detached, because the maximum turning angle at Mach one point five is only twelve point one one degrees.

- **Example:** At Mach two and fifteen degrees, the weak shock angle is forty five point three four degrees, the strong shock angle is seventy nine point eight three degrees, weak pressure ratio is two point one nine five, and weak downstream Mach is one point four four six.
- **Why does this work?:** Slide theta to zero to see the Mach wave at thirty degrees and the normal shock at ninety degrees. Raise theta past twenty three degrees to trigger the detached shock message.

## [07:05] The Prandtl-Meyer expansion function  
`rigor` · 287 words · est. 115 s
*Concepts:* prandtl-meyer-fan, prandtl-meyer-function
*Visual equation:* `\nu(M)=\sqrt{\frac{\gamma+1}{\gamma-1}}\tan^{-1}\sqrt{\frac{\gamma-1}{\gamma+1}(M^2-1)}-\tan^{-1}\sqrt{M^2-1},\qquad \nu(M_2)=\nu(M_1)+\theta`

Now turn the wall away from the flow. A convex corner emits a continuous fan of Mach waves. Each wave is an infinitesimal isentropic disturbance that turns the velocity slightly and raises the Mach number slightly. For a Mach wave, the normal velocity component relative to the wave equals the sound speed, because sine of mu equals one over M. Resolving the small velocity change parallel and perpendicular to the wave, and using the isentropic relation between velocity and Mach number, gives d theta equals square root of M squared minus one, divided by M times one plus gamma minus one over two M squared, all times dM. Integrating from Mach one, where the turning angle is defined as zero, gives the Prandtl Meyer function: square root of gamma plus one over gamma minus one, times inverse tangent of square root of gamma minus one over gamma plus one times M squared minus one, minus inverse tangent of square root of M squared minus one. For air with gamma one point four this is square root of six times inverse tangent of square root of M squared minus one over six, minus inverse tangent of square root of M squared minus one, in radians. At Mach two the function is twenty six point three eight degrees; at Mach three it is forty nine point seven six degrees; and as Mach goes to infinity it approaches one hundred thirty point four five degrees. Across an expansion fan turning the flow by theta, nu of M two equals nu of M one plus theta. Once M two is found, stagnation temperature and pressure are unchanged, and static ratios follow from the isentropic formulas evaluated at the two Mach numbers.

- **Notation:** Nu of M is the accumulated isentropic turning angle from Mach one to Mach M. Across an expansion fan, the turning angle theta equals nu of M two minus nu of M one.
- **Why does this work?:** The differential relation d theta equals square root of M squared minus one over M times one plus gamma minus one over two M squared, times dM, integrates to the Prandtl-Meyer function with nu of one equal to zero.

## [09:00] Inside the expansion fan explorer  
`example` · 223 words · est. 89 s
*Concepts:* prandtl-meyer-fan, prandtl-meyer-function
*Visual equation:* `M_1=2,\ \theta=15^\circ:\quad M_2=2.5984,\quad p_2/p_1=0.3931,\quad T_2/T_1=0.7658`
*Interactive visual:* `InteractiveEquation`

Now use the Prandtl Meyer interactive equation. The first slider sets upstream Mach number and the second sets expansion turning angle from zero to fifty degrees. At Mach two and fifteen degrees, the upstream function is twenty six point three eight degrees, the downstream function is forty one point three eight degrees, and the downstream Mach number is two point five nine eight four. The static temperature ratio is zero point seven six five eight, the pressure ratio is zero point three nine three one, the density ratio is zero point five one three three, and the downstream Mach angle is twenty two point six three degrees. Set the turning angle to zero and everything returns to one, with downstream Mach equal to two. Raise the turn to thirty degrees and downstream Mach rises to three point three six eight three while pressure ratio falls to zero point one two three nine. Compare this with the oblique shock at Mach two and fifteen degrees, which raised pressure by a factor of two point one nine five and dropped total pressure to zero point nine five two four. The expansion raises Mach number and preserves total pressure. In the same lab frame, the normal shock tab can also be selected to compare the strong shock limit where the oblique shock angle approaches ninety degrees.

- **Example:** At Mach two and fifteen degrees expansion, the function goes from twenty six point three eight to forty one point three eight degrees, downstream Mach is two point five nine eight, pressure ratio is zero point three nine three one, and temperature ratio is zero point seven six five eight.
- **Why does this work?:** Unlike the oblique shock at the same turning angle, an expansion preserves total pressure. Increasing the turning angle accelerates the flow further and lowers the pressure more.

## [10:29] Worked example: compression corner then expansion back  
`example` · 303 words · est. 121 s
*Concepts:* oblique-shock-geometry, prandtl-meyer-fan, shock-expansion-theory
*Visual equation:* `M_1=2\to M_2=1.4457\to M_3=1.9615,\qquad \frac{p_3}{p_1}=2.1947\times0.4607=1.0111`

Here is a complete worked example. A Mach two stream passes over a fifteen degree compression corner and then a fifteen degree convex corner that turns it back to its original direction. For the compression corner we solve theta beta M and take the weak root: shock angle forty five point three four degrees. The normal Mach number is two times sine of that angle, one point four two three. The normal shock formulas give pressure ratio two point one nine five and normal downstream Mach zero point seven three zero, so dividing by sine of beta minus theta gives downstream Mach one point four four six. The total pressure ratio of this shock is zero point nine five two four. Now the expansion corner starts from Mach one point four four six and turns fifteen degrees back. The Prandtl Meyer function there is ten point three one degrees, so the downstream function must be twenty five point three one degrees. Solving numerically gives Mach one point nine six two. Because the fan is isentropic, temperature ratio across it is one plus zero point two times one point four four six squared, divided by one plus zero point two times one point nine six two squared, which is zero point eight zero one four. Pressure ratio is that raised to the three point five power, zero point four six zero seven. The overall static pressure ratio is two point one nine five times zero point four six zero seven, one point zero one one. The final pressure is almost back to the initial value, but the Mach number is one point nine six two rather than two, and stagnation pressure is still zero point nine five two four of its initial value because the expansion cannot recover the entropy generated by the shock.

- **Example:** A fifteen degree compression corner turns Mach two into Mach one point four four six with pressure ratio two point one nine five and total pressure ratio zero point nine five two four. Expanding back fifteen degrees gives Mach one point nine six two and pressure ratio zero point four six zero seven relative to the corner, so net pressure ratio is one point zero one one.
- **Proof:** The Prandtl Meyer function at Mach one point four four six is ten point three one degrees. Adding fifteen gives twenty five point three one degrees, whose inverse is Mach one point nine six two.

## [12:30] Detachment and the expansion misunderstanding  
`misconception` · 187 words · est. 75 s
*Concepts:* shock-polar-and-detachment, prandtl-meyer-fan

Two misconceptions appear repeatedly. The first is thinking of an expansion fan as an oblique shock with a negative deflection angle, so that it must also lose total pressure. It does not. An oblique shock is a finite compression discontinuity that raises entropy and lowers total pressure. A Prandtl Meyer fan is a continuous succession of infinitesimal Mach waves, so entropy and total pressure stay constant. Turning away accelerates the flow and lowers static pressure; turning into the flow decelerates it and raises static pressure. The second misconception is assuming the theta beta M equation always has a solution. At Mach two the maximum turning angle is twenty two point nine seven degrees. A thirty degree wedge exceeds that limit, so the weak and strong branches have merged and disappeared. In the actual flow the shock detaches and stands upstream as a curved bow shock. The same thing happens at Mach one point five for a fifteen degree wedge, because the maximum turning angle there is only twelve point one one degrees. When no solution exists, a numerical solver should report detachment rather than forcing a value.

- **Why does this work?:** An oblique shock raises entropy and lowers total pressure; a Prandtl-Meyer fan is isentropic and keeps total pressure constant. Above theta max the shock detaches and no attached-shock solution exists.
- **Example:** At Mach two, theta max is twenty two point nine seven degrees. A thirty-degree wedge has no attached straight shock, and neither does a fifteen-degree wedge at Mach one point five, where theta max is twelve point one one degrees.

## [13:45] Supersonic design with shocks and fans  
`research` · 209 words · est. 84 s
*Concepts:* shock-expansion-theory, theta-beta-m, prandtl-meyer-fan

Shocks and expansion fans are the design vocabulary of supersonic engineering. Supersonic inlets compress air through several oblique shock ramps because a single normal shock at high Mach number would destroy too much stagnation pressure. Designers choose ramp angles and shock positions to balance pressure recovery against starting and bleed requirements. Waveriders take their name from the oblique shock attached to a sharp leading edge, which confines high pressure beneath the vehicle, while Busemann type geometries use centred expansions and compressions to cancel wave drag. Low boom supersonic aircraft shape their fuselages and nacelles to control how shocks and expansions coalesce into the pressure signature that reaches the ground. Prandtl Meyer theory explains the repeating shock diamonds in underexpanded rocket and jet exhausts, where expansion fans alternate with oblique shocks and affect mixing and thrust. Shock shock and shock boundary layer interactions remain active research topics because they control separation, unsteady loads, and heating on control surfaces. Modern computational fluid dynamics uses shock expansion theory and method of characteristics solutions as verification baselines, and adjoint optimization explores inlet, nozzle, and waverider shapes across Mach numbers. At hypersonic speed, thermochemical nonequilibrium and radiation modify the wave structure, but the geometric distinction between converging compression and diverging expansion still guides design.

- **applications:** Supersonic inlets use oblique shock ramps to compress air with less total pressure loss than a normal shock. Waveriders and Busemann geometries arrange shocks and expansions to cancel wave drag or shape sonic booms.
- **Why does this work?:** Prandtl-Meyer expansions explain Mach diamonds in underexpanded jets, and shock-boundary-layer interactions determine separation and heating on supersonic vehicles.

## [15:08] Active recall: oblique shock relations and branches  
`recall` · 28 words · est. 11 s
*Concepts:* oblique-shock-geometry, theta-beta-m

**Question:** Active recall. How do oblique shock properties follow from the normal shock relations, what is the theta-beta-M relation used for, and what are the weak and strong branches?

*Model answer (revealed after the thinking pause):* Replace M one by the normal component M one sine beta in the normal shock formulas, keep tangential velocity unchanged, and use M two equals M two n divided by sine of beta minus theta. The theta-beta-M relation links M one, beta, and theta. Below theta max it yields a weak shock at smaller beta and a strong shock at larger beta; above theta max the shock detaches.

## [15:20] Answer: only the normal component jumps  
`recall` · 200 words · est. 80 s
*Concepts:* oblique-shock-geometry, theta-beta-m

Across an oblique shock inclined at angle beta, the tangential velocity component V one cosine beta is unchanged because there is no pressure gradient along the shock. The normal component V one sine beta sees a normal shock, so every normal shock formula applies with M one replaced by M one n equals M one sine beta. The pressure ratio is one plus two gamma over gamma plus one times M one squared sine squared beta minus one, and the density ratio follows the normal shock expression at M one n. Downstream, the velocity makes angle beta minus theta with the shock, so M two equals M two n divided by sine of beta minus theta. The theta beta M relation connects upstream Mach number, shock angle, and deflection angle. At fixed Mach number and a deflection below the maximum angle there are two solutions. The weak shock has the smaller shock angle and usually leaves the flow supersonic; the strong shock has the larger shock angle, stronger compression, and subsonic downstream flow. At the maximum turning angle the two roots merge. Above it no attached straight oblique shock exists, and a curved bow shock stands upstream of the body.

## [16:40] Active recall: Prandtl-Meyer expansion and shock-expansion theory  
`recall` · 25 words · est. 10 s
*Concepts:* prandtl-meyer-fan, prandtl-meyer-function, shock-expansion-theory

**Question:** Active recall. How is the Prandtl-Meyer function defined, how is it used for an expansion fan, and how does shock-expansion theory compute supersonic airfoil loads?

*Model answer (revealed after the thinking pause):* Nu of M is the integral of the differential turning relation from Mach one to M, and across an expansion fan nu of M two equals nu of M one plus theta. Total pressure and temperature stay constant while Mach number rises and static pressure, temperature, and density fall. Shock-expansion theory applies oblique shocks at compression corners and expansion fans at convex corners, then integrates panel pressures for lift and drag.

## [16:50] Answer: turn capacity grows with Mach number  
`recall` · 215 words · est. 86 s
*Concepts:* prandtl-meyer-fan, prandtl-meyer-function, shock-expansion-theory

The Prandtl Meyer function nu of M equals square root of gamma plus one over gamma minus one, times inverse tangent of square root of gamma minus one over gamma plus one times M squared minus one, minus inverse tangent of square root of M squared minus one. It is zero at Mach one and increases monotonically to a finite maximum as M goes to infinity. For air that maximum is one hundred thirty point four five degrees, and at Mach two the function is twenty six point three eight degrees. Across a centred expansion fan around a convex corner, the turning angle theta satisfies nu of M two equals nu of M one plus theta. Since the fan is isentropic, total temperature and pressure are unchanged; static temperature ratio equals one plus zero point two M one squared divided by one plus zero point two M two squared, and pressure ratio is that raised to three point five. Shock expansion theory pieces the flow together panel by panel. At compression corners an oblique shock raises pressure and loses total pressure. At convex corners an expansion fan lowers pressure and preserves total pressure. Integrating the resulting pressures over flat panels gives lift and drag, including wave drag on symmetric airfoils at zero angle of attack.

## [18:16] Synthesis: two ways to turn supersonic flow  
`synthesis` · 237 words · est. 95 s
*Concepts:* oblique-shock-geometry, theta-beta-m, shock-polar-and-detachment, prandtl-meyer-fan, prandtl-meyer-function, shock-expansion-theory
*Visual equation:* `\frac{p_2}{p_1}=1+\frac{2\gamma}{\gamma+1}(M_1^2\sin^2\beta-1),\qquad \nu(M_2)=\nu(M_1)+\theta,\qquad \frac{p_{02}}{p_{01}}=1\ \text{for an expansion fan}`

This chapter extended normal shock theory to arbitrary turning. An oblique shock is described by its angle beta to the upstream velocity. The tangential velocity is continuous and the normal component obeys the normal shock relations at M one sine beta, so pressure, density, and temperature rise, entropy increases, and total pressure falls. The theta beta M relation fixes beta for a given upstream Mach number and deflection angle. Below the maximum turning angle there are weak and strong branches; at the maximum they merge, and above it the shock detaches. A Prandtl Meyer expansion fan is the continuous isentropic counterpart. Around a convex corner, Mach waves spread into a centred fan, the Prandtl Meyer function increases by the turning angle, Mach number rises, static pressure and temperature fall, and total pressure stays constant. At Mach two, turning fifteen degrees into the flow raises pressure by a factor of two point one nine five and loses nearly five percent of total pressure, while turning fifteen degrees away lowers pressure to zero point three nine three of its original value and loses nothing. Shock expansion theory combines these two building blocks to compute panel pressures, lift, and drag for wedges, flat plates, and supersonic airfoils, and it identifies wave drag as the inevitable price of shock compression. The next chapter uses these wave relations with quasi one dimensional mass conservation to analyze nozzles, diffusers, and supersonic wind tunnels.

- **Prerequisites:** Before moving on, make sure you can compute oblique shock angles on the weak branch, recognise detachment above theta max, evaluate Prandtl-Meyer expansions, and contrast shock loss with isentropic expansion.
- **Why does this work?:** Compression converges into a shock with entropy rise; expansion spreads into an isentropic fan. Together they generate supersonic lift and wave drag.
