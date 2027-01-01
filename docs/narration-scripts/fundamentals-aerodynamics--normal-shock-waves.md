# Normal Shock Waves and Related Topics

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `normal-shock-waves`  
**Chapter:** `normal-shock-waves`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2672 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on normal shock waves: conservation jump conditions, downstream property ratios, total-pressure loss and entropy rise, moving shocks and shock tubes, supersonic pitot measurement, and the entropy condition.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] A discontinuity that slows supersonic flow  
`opening` · 208 words · est. 83 s
*Concepts:* normal-shock-structure, normal-shock-relations
*Interactive visual:* `NormalShockLab`

In chapter seven we learned that pressure disturbances travel at the speed of sound relative to the gas. In a supersonic stream the gas moves faster than that, so a compression created at an obstacle cannot run upstream to warn the oncoming flow. The gas piles up instead in a layer only a few molecular mean free paths thick, and across that layer pressure, temperature, and density jump almost discontinuously. We call this front a normal shock wave when it is perpendicular to the flow. In dense air the layer is far too thin to resolve for aircraft-scale problems, so we treat it as a surface and apply conservation of mass, momentum, and energy across it. The result is one of the cleanest calculations in aerodynamics. A Mach two stream leaves the shock at Mach zero point five seven seven, static pressure rises by a factor of four point five, and yet nearly twenty eight percent of the stagnation pressure is destroyed. This chapter explains where those numbers come from and why the shock is adiabatic but not isentropic. We will use the normal shock smart lab to watch the flow cross-section, the property bars, and all the exact ratios change together as the upstream Mach slider moves.

- **Notation:** Subscript one denotes upstream of the shock and subscript two downstream. M one is the upstream Mach number, and p zero one and p zero two are stagnation pressures.
- **Why does this work?:** A supersonic stream cannot send pressure warnings upstream. Compression collects in a very thin front, so the flow jumps from supersonic to subsonic across a mathematical surface.

## [01:23] A traffic jam on a highway  
`intuition` · 186 words · est. 74 s
*Concepts:* normal-shock-structure, total-pressure-loss

Picture a crowded highway where the cars ahead slow suddenly. Drivers behind cannot see the reason, so they bunch into a dense jam whose front moves backward relative to the traffic. Across the jam, the flow of cars drops, spacing shrinks, and the crowding pressure rises. The jam is thin compared with the highway, yet its effect on every car behind is huge. A normal shock is the gas dynamic version of that traffic jam. The upstream supersonic flow is fast traffic, and the downstream subsonic flow is dense slow traffic. The compressed gas heats up because ordered kinetic energy becomes random thermal motion. That part of the analogy is accurate for why the jump is abrupt and why downstream speed is lower. What the traffic picture misses is irreversibility. Inside the shock, viscosity and heat conduction act on the scale of molecular collisions, so the process generates entropy. The total energy is still conserved, which is why total temperature stays constant. But the amount of pressure that could be recovered by a gentle isentropic deceleration is reduced. That lost recovery is the stagnation pressure loss.

- **Example:** At Mach two across a normal shock, static pressure rises by a factor of four point five while total pressure falls to zero point seven two zero nine of its upstream value.
- **Why does this work?:** The shock converts ordered kinetic energy into thermal energy quickly and irreversibly. Total energy is conserved, so total temperature stays fixed, but recoverable stagnation pressure falls.

## [02:37] Conservation laws across a stationary shock  
`rigor` · 165 words · est. 66 s
*Concepts:* normal-shock-structure, normal-shock-relations
*Visual equation:* `\rho_1 u_1=\rho_2 u_2,\qquad p_1+\rho_1 u_1^2=p_2+\rho_2 u_2^2,\qquad h_1+\frac{u_1^2}{2}=h_2+\frac{u_2^2}{2}`

Choose coordinates fixed to the shock and draw a control volume around it. The faces lie in smooth flow on either side, with subscript one upstream and subscript two downstream. Steady conservation of mass says rho one u one equals rho two u two. Momentum conservation says p one plus rho one u one squared equals p two plus rho two u two squared. Energy conservation, with no heat transfer and no shaft work, says h one plus u one squared over two equals h two plus u two squared over two. For a calorically perfect gas, h equals c p T, so the energy equation is just conservation of total temperature. Notice that there is no entropy equation here. The shock generates entropy internally, and the conservation laws only tell us the total temperature, not the stagnation pressure. The shock is assumed steady, planar, adiabatic, inviscid outside the thin layer, and one dimensional, with constant gamma. Under those assumptions the three equations are exact.

- **Notation:** The shock is steady and planar in its own frame. Mass flux, momentum flux, and total enthalpy are equal on the two faces of a control volume enclosing the shock.
- **Proof:** Continuity gives u two over u one equals rho one over rho two. Momentum gives p two minus p one equals rho one u one squared times one minus rho one over rho two. Energy gives h plus u squared over two constant. Combining these with p equals rho R T and h equals c p T yields all the shock ratios.

## [03:43] The normal shock ratios and entropy rise  
`rigor` · 340 words · est. 136 s
*Concepts:* normal-shock-relations, total-pressure-loss, entropy-admissibility
*Visual equation:* `\frac{p_2}{p_1}=1+\frac{2\gamma}{\gamma+1}(M_1^2-1),\qquad \frac{\rho_2}{\rho_1}=\frac{(\gamma+1)M_1^2}{2+(\gamma-1)M_1^2},\qquad M_2^2=\frac{1+\frac{\gamma-1}{2}M_1^2}{\gamma M_1^2-\frac{\gamma-1}{2}}`

Eliminating the velocity between the conservation equations gives closed formulas in terms of the upstream Mach number alone. The pressure ratio is one plus two gamma over gamma plus one times M one squared minus one. For air the coefficient is seven sixths, so the pressure ratio is one plus one point one six six seven times M one squared minus one. The density ratio is gamma plus one times M one squared divided by two plus gamma minus one times M one squared. For air this is two point four M one squared divided by two plus zero point four M one squared. As the Mach number grows large, the density ratio approaches six for air, while the pressure ratio grows without bound because temperature keeps rising. The temperature ratio is simply the pressure ratio divided by the density ratio. The downstream Mach number squared equals one plus gamma minus one over two times M one squared, divided by gamma M one squared minus gamma minus one over two. For M one above one, the downstream Mach number is always below one and approaches zero point three seven eight zero in the infinite strength limit. For air at Mach two the numbers are pressure ratio four point five, density ratio two point six six seven, temperature ratio one point six eight eight, and downstream Mach zero point five seven seven four. Total pressure falls by the ratio p zero two over p zero one, which involves the density and pressure ratios raised to powers. At Mach two that ratio is zero point seven two zero nine, and the entropy rise divided by R is minus the natural logarithm of that ratio, about zero point three two seven three. At Mach three the total pressure ratio is zero point three two eight three and the entropy rise divided by R is one point one one four. The expansion shock branch with M one less than one would make total pressure rise and entropy fall, so the second law excludes it.

- **Notation:** Gamma is the ratio of specific heats, equal to one point four for air. M one must be greater than one for a physical normal shock, and M two is then less than one.
- **Why does this work?:** The density ratio approaches gamma plus one over gamma minus one, which is six for air, as the upstream Mach number becomes very large. The pressure ratio grows without limit.

## [05:59] Inside the normal shock lab  
`example` · 238 words · est. 95 s
*Concepts:* normal-shock-relations, total-pressure-loss
*Visual equation:* `\frac{p_2}{p_1}=4.5,\qquad M_2=0.5774,\qquad \frac{p_{02}}{p_{01}}=0.7209`
*Interactive visual:* `NormalShockLab`

Let us use the normal shock smart lab. The single slider sets the upstream Mach number from one point zero two to four. The cross-section shows fast supersonic flow on the left turning into dense, slow subsonic flow on the right, while the property bars show which quantities jump and which are lost. At the default Mach two, the readouts are pressure ratio four point five, temperature ratio one point six eight eight, density ratio two point six six seven, downstream Mach zero point five seven seven, total pressure ratio zero point seven two zero nine, and entropy rise divided by R zero point three two seven three. Drag the slider down toward one point zero two. The pressure ratio approaches one point zero four seven, the downstream Mach approaches zero point nine eight one, and the jump becomes weak. Now drag the slider up to Mach three. Pressure ratio reaches ten point three three three, temperature ratio is two point six seven nine, density ratio is three point eight five seven, downstream Mach is zero point four seven five, total pressure ratio drops to zero point three two eight three, and only about thirty three percent of the total pressure survives. Notice how pressure and temperature climb steeply while the density ratio heads toward its ceiling of six, and the downstream Mach number changes more and more slowly. Press the reset button to return to Mach two.

- **Example:** At Mach two the lab shows pressure ratio four point five, temperature ratio one point six eight eight, density ratio two point six six seven, downstream Mach zero point five seven seven, total pressure ratio zero point seven two zero nine, and static pressure rise three hundred fifty percent.
- **Why does this work?:** The cross-section shows fast, slender upstream arrows turning into dense, short downstream arrows; the property bars compare pressure, density, temperature, speed, and total pressure, and the readout grid gives exact values. Slide down toward one point zero two for a weak shock and up to three for a strong shock, then use reset.

## [07:34] Worked example: Mach two shock in sea-level air  
`example` · 228 words · est. 91 s
*Concepts:* normal-shock-relations, total-pressure-loss
*Visual equation:* `p_2=455.96\ \mathrm{kPa},\qquad T_2=486.25\ \mathrm{K},\qquad T_{01}=T_{02}=518.67\ \mathrm{K},\qquad p_{02}=571.5\ \mathrm{kPa}`

Here is a complete worked example. Upstream air has Mach number two, static temperature 288.15 kelvin, and static pressure 101.325 kilopascals. The downstream Mach number squared is one point eight divided by five point four, which is one third, so downstream Mach is zero point five seven seven four. Static pressure rises by four point five, giving 455.96 kilopascals. Density rises by two point six six seven, so static temperature rises by four point five divided by two point six six seven, which is one point six eight seven five, giving 486.25 kelvin. The upstream stagnation temperature is 288.15 times one plus zero point two times four, which is 518.67 kelvin. Check the downstream stagnation temperature: 486.25 times one plus zero point two times one third gives 518.67 kelvin again. Total temperature is conserved, exactly as an adiabatic shock requires. The upstream isentropic stagnation pressure is 101.325 times one point eight raised to the three point five power, which is 792.8 kilopascals. The total pressure ratio is zero point seven two zero nine, so downstream stagnation pressure is 571.5 kilopascals, compared with 792.8 kilopascals upstream. The entropy rise divided by R is minus the natural logarithm of zero point seven two zero nine, which is positive zero point three two seven three. The second law is satisfied even though nearly twenty eight percent of stagnation pressure is gone.

- **Example:** Upstream air at Mach two, 288.15 kelvin, and 101.325 kilopascals leaves the shock at Mach zero point five seven seven, 455.96 kilopascals, and 486.25 kelvin. Stagnation pressure drops from 792.8 kilopascals upstream to 571.5 kilopascals behind the shock.
- **Proof:** Stagnation temperature is 288.15 times one point eight, which is 518.67 kelvin. Downstream stagnation temperature is 486.25 times one plus zero point two over three, which is the same 518.67 kelvin.

## [09:06] Moving shocks and shock tubes  
`rigor` · 242 words · est. 97 s
*Concepts:* moving-shock
*Visual equation:* `M_s=\frac{U_s}{a_1},\qquad V_2=\frac{2}{\gamma+1}U_s\left(1-\frac{1}{M_s^2}\right)`
*Interactive visual:* `InteractiveEquation`

Many shocks are not stationary. In a shock tube a shock wave runs into gas that is initially at rest in the laboratory. Let the shock move at speed U s into still air at temperature T one. Move into a frame travelling with the shock. In that frame the upstream gas approaches at speed U s, so the upstream Mach number seen by the shock is the shock Mach number M s equals U s divided by a one, where a one is the square root of gamma R T one. The stationary shock formulas then apply with M one replaced by M s. To return to the laboratory frame, subtract the downstream velocity in the shock frame from the shock speed. Continuity in the shock frame gives the induced gas velocity V two equals U s times one minus rho one over rho two. Substituting the density ratio gives V two equals two over gamma plus one times U s times one minus one over M s squared. For shock Mach two and upstream temperature 288.15 kelvin, sound speed is 340.3 metres per second, shock speed is 680.6 metres per second, and induced velocity is 425.4 metres per second. At the same shock Mach number and 220 kelvin, both speeds scale down with the sound speed to 594.7 and 371.7 metres per second, while every pressure ratio stays exactly the same because those ratios depend only on shock Mach number.

- **Notation:** U s is the shock speed through still air, a one is the upstream speed of sound, and M s is their ratio. V two is the velocity imparted to the gas behind the moving shock.
- **Example:** For shock Mach two in air at 288.15 kelvin, the sound speed is 340.3 metres per second, the shock speed is 680.6 metres per second, and the induced velocity is 425.4 metres per second.

## [10:42] Adiabatic does not mean isentropic  
`misconception` · 207 words · est. 83 s
*Concepts:* total-pressure-loss, entropy-admissibility

The most common misconception about normal shocks is to assume that an adiabatic process must also be isentropic. It need not be. The shock exchanges no heat and does no shaft work, so total enthalpy and total temperature are conserved. But viscosity and heat conduction inside the shock layer generate entropy, so the process is irreversible. Total pressure is defined by a reversible deceleration to rest, which is why it falls. At Mach two the total pressure ratio is zero point seven two zero nine, a loss of nearly twenty eight percent, even though total temperature is unchanged. Total density falls in the same proportion as total pressure because total temperature is fixed. A related trap is forgetting the second law when solving the jump equations. If you put Mach zero point five into the normal shock formulas, you get pressure ratio zero point one two five, density ratio zero point two eight six, downstream Mach two point six four six, and a total pressure ratio of two point two five seven, which means entropy decreases. That mathematical root is an expansion shock and cannot occur as a steady discontinuity. The entropy condition selects the compressive branch with upstream Mach above one and downstream Mach below one.

- **Why does this work?:** A shock is adiabatic and does no shaft work, so total temperature is conserved. It is irreversible, so entropy rises and total pressure falls. An expansion shock at Mach zero point five would reduce entropy and is unphysical.
- **Example:** At Mach zero point five the jump formulas give pressure ratio zero point one two five and total pressure ratio two point two five seven, which would mean entropy decreases.

## [12:05] Shock waves in computation, experiments, and space  
`research` · 193 words · est. 77 s
*Concepts:* normal-shock-structure, moving-shock, shock-measurement

Normal shock theory is a bridge to modern computational and experimental work. Any density-based compressible flow solver must satisfy the jump conditions in the limit of grid refinement, so approximate Riemann solvers, slope limiters, and entropy fixes are designed to capture shocks sharply without oscillations. Numerical shock instabilities such as the carbuncle phenomenon remain an active research topic. In supersonic aircraft and missile design, shock losses set inlet pressure recovery and engine performance, and shock trains in scramjet isolators slow the flow before combustion. Supersonic pitot probes invert the Rayleigh relation in real time. Shock tubes use the moving shock relations to produce controlled high temperature gas for chemical kinetics and combustion studies. Astrophysical shocks in supernova remnants, stellar winds, and the termination shock of the heliosphere obey the same jump conditions, often generalized to magnetohydrodynamics and non-equilibrium radiation. At hypersonic speeds, shock heating excites vibration and causes dissociation, so effective gamma drops and researchers combine the conservation laws with thermochemical nonequilibrium models. Machine learning surrogates are also being explored for rapid shock prediction, but they are validated against these exact conservation relations because entropy production and pressure recovery must stay physically consistent.

- **applications:** Density-based solvers capture shocks with approximate Riemann solvers and limiters while enforcing entropy admissibility. Shock tubes use moving shock relations to heat gases for kinetics and combustion experiments.
- **Why does this work?:** The same Rankine-Hugoniot jump conditions describe supernova remnants, stellar winds, supersonic inlets, and reentry flows, extended with thermochemistry when temperatures become extreme.

## [13:22] Active recall: normal shock relations  
`recall` · 33 words · est. 13 s
*Concepts:* normal-shock-relations, total-pressure-loss

**Question:** Active recall. Write the pressure ratio, density ratio, and downstream Mach number across a normal shock in terms of the upstream Mach number, and state what happens to total temperature and total pressure.

*Model answer (revealed after the thinking pause):* Pressure ratio equals one plus two gamma over gamma plus one times M one squared minus one. Density ratio equals gamma plus one times M one squared divided by two plus gamma minus one times M one squared. Downstream Mach squared equals one plus gamma minus one over two times M one squared divided by gamma M one squared minus gamma minus one over two. Total temperature is constant and total pressure decreases.

## [13:36] Answer: jumps fixed by upstream Mach number  
`recall` · 164 words · est. 66 s
*Concepts:* normal-shock-relations, total-pressure-loss

Across a stationary normal shock in a calorically perfect gas, the static pressure ratio is one plus two gamma over gamma plus one times M one squared minus one. For air the coefficient is seven sixths. The density ratio is gamma plus one times M one squared divided by two plus gamma minus one times M one squared, which is two point four M one squared divided by two plus zero point four M one squared for air. The static temperature ratio is pressure ratio divided by density ratio. The downstream Mach number squared is one plus gamma minus one over two times M one squared divided by gamma M one squared minus gamma minus one over two. For upstream Mach above one, downstream Mach is always below one. Total temperature is conserved because the shock is adiabatic and does no work. Total pressure decreases because entropy rises, and the entropy rise is minus R times the natural logarithm of the total pressure ratio.

## [14:41] Active recall: moving shocks and pitot measurement  
`recall` · 32 words · est. 13 s
*Concepts:* moving-shock, shock-measurement

**Question:** Active recall. How do you apply stationary normal shock relations to a moving shock, what is the induced gas velocity, and how does a supersonic pitot tube differ from a subsonic one?

*Model answer (revealed after the thinking pause):* Transform to the shock-fixed frame, where the upstream Mach number is the shock Mach number U s over a one. The induced velocity is two over gamma plus one times U s times one minus one over M s squared. A supersonic pitot tube has a normal shock ahead of its opening, so it measures stagnation pressure behind the shock and requires the Rayleigh pitot relation.

## [14:54] Answer: transform to the shock frame  
`recall` · 196 words · est. 78 s
*Concepts:* moving-shock, shock-measurement

For a moving shock, change to a frame moving with the front. The undisturbed gas approaches that frame at the shock speed U s, so the upstream Mach number is the shock Mach number M s equals U s divided by the upstream sound speed a one. The stationary shock relations apply with M one replaced by M s. To find the gas velocity in the laboratory frame, note that continuity in the shock frame gives rho one U s equals rho two times U s minus V two. Solving gives V two equals U s times one minus rho one over rho two, which simplifies to two over gamma plus one times U s times one minus one over M s squared. For a pitot tube, subsonic flow decelerates smoothly and isentropically to rest, so the measured pressure is upstream stagnation pressure and the isentropic relation gives Mach number. In supersonic flow a normal shock stands ahead of the tube, so the measured pressure is stagnation pressure behind the shock. The Rayleigh pitot relation connects that pressure to upstream static pressure and upstream Mach number; using the subsonic formula would give the wrong Mach number.

## [16:12] Synthesis: from jump conditions to the oblique shock  
`synthesis` · 240 words · est. 96 s
*Concepts:* normal-shock-structure, normal-shock-relations, total-pressure-loss, moving-shock, shock-measurement, entropy-admissibility
*Visual equation:* `\frac{p_2}{p_1}=1+\frac{2\gamma}{\gamma+1}(M_1^2-1),\qquad \frac{p_{02}}{p_{01}}=0.7209\ \text{at}\ M_1=2,\qquad \Delta s=-R\ln\frac{p_{02}}{p_{01}}`

This chapter turned the thermodynamics and Mach number ideas of chapter seven into a quantitative theory of normal shocks. A steady planar shock conserves mass flux, momentum flux, and total enthalpy across a thin adiabatic front. For a calorically perfect gas the downstream ratios depend only on the upstream Mach number and gamma. Static pressure, density, and temperature increase, velocity and Mach number decrease, and the downstream flow is subsonic. Total temperature is conserved because the shock does no work and exchanges no heat. Entropy rises, so total pressure falls by the ratio p zero two over p zero one, which equals zero point seven two zero nine at Mach two and approaches zero for very strong shocks. The expansion shock branch at upstream Mach below one would decrease entropy and is excluded by the second law. Moving shocks are handled by transforming to the shock frame, where the upstream Mach number is the shock Mach number, and this gives the induced gas velocity behind a shock in a shock tube. Pitot measurement differs between subsonic and supersonic flow because a normal shock stands in front of a supersonic probe, leading to the Rayleigh pitot relation. In the next chapter the shock is tilted relative to the flow. Only the normal velocity component experiences the jump, while the tangential component is preserved. That single geometric observation produces oblique shock theory, which is paired with smooth isentropic Prandtl Meyer expansion fans.

- **Prerequisites:** Before moving on, make sure you can compute normal shock ratios and total pressure loss, convert a moving shock to the shock frame, and explain the entropy condition.
- **Why does this work?:** Conservation laws fix the jumps, the second law selects the compressive branch, and frame transformations extend the results to moving fronts and supersonic probes.
