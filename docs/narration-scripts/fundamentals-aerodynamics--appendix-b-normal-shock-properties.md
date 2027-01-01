# Normal Shock Properties: Reading and Deriving the Appendix B Tables

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `appendix-b-normal-shock-properties`  
**Chapter:** `appendix-b-normal-shock-properties`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2373 · **Estimated narration time:** 16 min at 150 wpm

> A lecture on Appendix B of Anderson's Fundamentals of Aerodynamics: the conservation laws across a stationary normal shock, the static jump ratios, downstream Mach number, stagnation-pressure loss, and how to read the gamma equals 1.4 tables.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why normal shock tables matter  
`opening` · 122 words · est. 49 s
*Concepts:* normal-shock, shock-table-reading

When a supersonic stream is forced to slow down abruptly, the adjustment does not spread gradually through the fluid. It concentrates into a very thin region called a shock wave. Across that thin region the pressure, temperature, and density jump upward, the flow slows from supersonic to subsonic, and the total pressure drops. Appendix B of Anderson's aerodynamics text collects the numbers for this jump for a calorically perfect gas with gamma equal to one point four, which is the value for air at ordinary temperatures. In this lecture we will derive those table entries rather than memorize them. We will see where the formulas come from, why every ratio behaves the way it does, and how to read the table accurately.

- **Notation:** Subscript one denotes upstream conditions and subscript two denotes downstream conditions. The shock is stationary in the frame of reference, so the flow enters from the upstream side and leaves on the downstream side.
- **Why does this work?:** A normal shock is the simplest discontinuous flow in compressible aerodynamics. Appendix B lists its jump ratios for air, and those ratios set the total-pressure loss in inlets, probes, ejectors, and shock trains.

## [00:48] A crowd passing through a narrow gate  
`intuition` · 133 words · est. 53 s
*Concepts:* normal-shock, static-jump-ratios

Picture a fast, loosely spread crowd of particles approaching a doorway, with a dense wall of particles just beyond it. On the far side the crowd is packed, hot, and slow. Nothing disappears at the doorway. Every particle that enters on the upstream side leaves on the downstream side, the push of the upstream particles balances the pressure force on the downstream side, and the total energy carried through is conserved. What changes is the organization of that energy. Directed motion turns into random thermal motion. That is the physical picture behind a normal shock. The gas is compressed because the downstream particles cannot get out of the way fast enough, it is heated because kinetic energy is converted into internal energy, and it leaves slower because momentum and mass must still balance.

- **Why does this work?:** Mass, momentum, and energy fluxes are continuous across the shock, but the process is irreversible. The loss of ordered kinetic energy appears as heat and entropy, which is why total temperature is unchanged while total pressure falls.

## [01:42] The three jump conditions  
`rigor` · 143 words · est. 57 s
*Concepts:* normal-shock
*Visual equation:* `\rho_1 u_1=\rho_2 u_2,\qquad p_1+\rho_1 u_1^2=p_2+\rho_2 u_2^2,\qquad h_1+\tfrac12 u_1^2=h_2+\tfrac12 u_2^2`

We work in the rest frame of the shock, with state one upstream and state two downstream. Three conservation statements govern the jump. First, mass conservation says density times velocity is the same on both sides. Second, momentum conservation says static pressure plus the momentum flux, density times velocity squared, is the same on both sides. Third, the steady-flow energy equation for an adiabatic shock with no shaft work says enthalpy plus one half velocity squared is the same on both sides. For a calorically perfect gas, enthalpy is gamma over gamma minus one times pressure divided by density. Since total enthalpy is constant, total temperature is also constant across the shock. That is an exact consequence of the adiabatic assumption and it gives a powerful check on every calculation. Total pressure, by contrast, will not be constant, because the shock is irreversible.

- **Notation:** Mass flux is density times velocity. Momentum flux is pressure plus density times velocity squared. Energy is enthalpy plus kinetic energy per unit mass. The flow is steady, adiabatic, one-dimensional, and the gas is calorically perfect.
- **Proof:** For a calorically perfect gas, enthalpy is gamma over gamma minus one times pressure divided by density. Using the ideal gas law and the definition of Mach number converts these three equations into algebraic relations among the pressure ratio, density ratio, and upstream Mach number.

## [02:39] Deriving pressure, density, and temperature ratios  
`rigor` · 214 words · est. 86 s
*Concepts:* static-jump-ratios
*Visual equation:* `\frac{p_2}{p_1}=1+\frac{2\gamma}{\gamma+1}\left(M_1^2-1\right),\qquad \frac{\rho_2}{\rho_1}=\frac{(\gamma+1)M_1^2}{2+(\gamma-1)M_1^2}`

Let us derive the static ratios. Define the density ratio r as density two over density one, and the pressure ratio capital P as pressure two over pressure one. Continuity gives the velocity ratio as one over r. Dividing the momentum equation by density one times velocity one squared expresses the pressure jump as one minus one over r. For the energy equation, write enthalpy in terms of pressure and density, divide by the upstream pressure over density, and substitute the Mach number relation. After eliminating the pressure ratio, the energy equation becomes a quadratic in r. One root is r equals one, which describes no change at all. The other root is the density ratio. For gamma equal to one point four it reads twelve M one squared divided by two plus zero point four M one squared, or equivalently six M one squared divided by one plus M one squared over five. Substituting back into momentum gives the pressure ratio, one plus seven sixths times M one squared minus one. The temperature ratio is simply the pressure ratio divided by the density ratio. Notice that as M one becomes very large, the density ratio approaches six, which is gamma plus one over gamma minus one, while the pressure ratio grows without bound.

- **Notation:** The density ratio is abbreviated r and the pressure ratio capital P. Continuity gives the velocity ratio as one over r. The upstream dynamic pressure is gamma times the upstream static pressure times the upstream Mach number squared.
- **Proof:** Eliminating the pressure ratio between momentum and energy gives a quadratic in r. One root is r equals one, which is the no-shock case. The other root is the density ratio formula. Substituting it back into momentum gives the pressure ratio.

## [04:04] Downstream Mach number and lost stagnation pressure  
`rigor` · 231 words · est. 92 s
*Concepts:* downstream-mach, total-pressure-loss
*Visual equation:* `M_2^2=\frac{1+\frac{\gamma-1}{2}M_1^2}{\gamma M_1^2-\frac{\gamma-1}{2}},\qquad \frac{p_{02}}{p_{01}}=\left[\frac{(\gamma+1)M_1^2}{(\gamma-1)M_1^2+2}\right]^{\gamma/(\gamma-1)}\left[\frac{\gamma+1}{2\gamma M_1^2-(\gamma-1)}\right]^{1/(\gamma-1)}`

Now for the downstream Mach number. Continuity gives velocity two as velocity one divided by r. Since sound speed squared is gamma times the gas constant times temperature, M two squared equals M one squared divided by the product of r and the pressure ratio. Substituting the formulas for r and capital P gives a compact fraction. For gamma equal to one point four it is one plus zero point two M one squared, divided by one point four M one squared minus zero point two. At M one equal to two, the numerator is one point eight and the denominator is five point four, so M two squared is one third and M two is zero point five seven seven four. As M one grows, the downstream Mach number tends to the square root of one seventh, about zero point three seven eight. The downstream flow is always subsonic. Next consider stagnation pressure. Using the isentropic relation to express each stagnation pressure in terms of local static pressure and Mach number, and substituting the static ratios, gives the stagnation-pressure ratio formula. At M one equal to two it is zero point seven two zero nine. Since total temperature is constant, the entropy increase divided by the gas constant is minus the natural logarithm of the stagnation-pressure ratio, about zero point three two seven three at M one equal to two.

- **Notation:** M two is the Mach number behind the shock. p zero one and p zero two are the upstream and downstream stagnation pressures. The entropy rise divided by the gas constant equals minus the natural logarithm of the stagnation-pressure ratio.
- **Example:** At M one equal to two, M two equals zero point five seven seven four and the stagnation-pressure ratio is zero point seven two zero nine. At M one equal to three, the ratio falls to zero point three two eight three.

## [05:37] Worked example at Mach two point four  
`example` · 281 words · est. 112 s
*Concepts:* static-jump-ratios, downstream-mach, total-pressure-loss
*Visual equation:* `\frac{p_2}{p_1}=6.5533,\qquad \frac{T_2}{T_1}=2.0403,\qquad M_2=0.5231,\qquad \frac{p_{02}}{p_{01}}=0.5401`

Let us work an example at M one equal to two point four. The square of the Mach number is five point seven six. The pressure ratio is one plus seven sixths times four point seven six, which is six point five five three three. The density ratio is twelve times five point seven six divided by two plus zero point four times five point seven six, which is sixty nine point one two divided by four point three zero four, or three point two one one nine. The temperature ratio is six point five five three three divided by three point two one one nine, which is two point zero four zero three. The downstream Mach number squared is two point one five two divided by seven point eight six four, giving zero point five two three one. The stagnation-pressure ratio is zero point five four zero one. Suppose the upstream pressure is twenty kilopascals and the upstream temperature is two hundred fifty kelvin. Then downstream pressure is one hundred thirty one point zero seven kilopascals and downstream temperature is five hundred ten point zero eight kelvin. The upstream speed of sound is about three hundred sixteen point nine seven meters per second, so the upstream velocity is about seven hundred sixty point seven meters per second. Continuity gives downstream velocity about two hundred thirty six point eight meters per second. Check the downstream Mach number directly: sound speed behind the shock is about four hundred fifty two point eight meters per second, and two hundred thirty six point eight divided by four hundred fifty two point eight is zero point five two three one, exactly as the formula predicted.

- **Example:** Take upstream pressure twenty kilopascals, upstream temperature two hundred fifty kelvin, and Mach two point four. The pressure ratio is six point five five three three, the density ratio is three point two one one nine, and the temperature ratio is two point zero four zero three.

## [07:29] Inside the live normal-shock explorer  
`example` · 228 words · est. 91 s
*Concepts:* shock-table-reading, static-jump-ratios, downstream-mach, total-pressure-loss
*Visual equation:* `\frac{p_2}{p_1}=4.5000,\quad \frac{\rho_2}{\rho_1}=2.6667,\quad \frac{T_2}{T_1}=1.6875,\quad M_2=0.5774,\quad \frac{p_{02}}{p_{01}}=0.7209`
*Interactive visual:* `AerodynamicsExplorer`

The live normal-shock explorer is set to shock mode. Its single slider moves the upstream Mach number between one point zero two and four point zero. The readouts show the static pressure ratio, temperature ratio, density ratio, downstream Mach number, and stagnation-pressure ratio, along with the percentage static-pressure rise. The red curve plots pressure ratio against Mach number on a scale from one to sixteen, and the red dot marks the current point. Start at Mach two. The readouts should agree with Appendix B: pressure ratio four point five, density ratio two point six six six seven, temperature ratio one point six eight seven five, downstream Mach number zero point five seven seven four, and stagnation-pressure ratio zero point seven two zero nine. Now slide to Mach three. The pressure ratio rises to ten point three three three three, the static-pressure rise reads nine hundred thirty three percent, the downstream Mach number falls to zero point four seven five two, and the stagnation-pressure ratio falls to zero point three two eight three. Then move the slider just above one, to about one point zero five. Every ratio collapses toward one, the percentage rise becomes small, and the red dot approaches the lower left corner. The curve is steep at high Mach number because the pressure ratio is quadratic, while the density ratio is already flattening toward its ceiling.

- **Example:** The explorer starts at upstream Mach number two. Its slider runs from one point zero two to four. The red curve is the pressure ratio, and the red dot follows the current Mach number.
- **Why does this work?:** Compare the explorer with Appendix B row by row. Moving from Mach two to Mach three raises the pressure rise from three hundred fifty percent to nine hundred thirty three percent while the downstream Mach number changes only from zero point five eight to zero point four eight.

## [09:00] Total pressure is not conserved  
`misconception` · 183 words · est. 73 s
*Concepts:* total-pressure-loss, static-jump-ratios

A common misconception is that an adiabatic shock conserves total pressure because no heat is added, and that the density can become arbitrarily large at high Mach number. Both parts are wrong. An adiabatic shock conserves total enthalpy, and therefore total temperature, because there is no heat transfer and no shaft work. It does not conserve total pressure. The shock layer is irreversible: viscosity and heat conduction inside the thin layer produce entropy, and the second law requires the downstream stagnation pressure to be lower than the upstream value whenever the shock has nonzero strength. The density ratio is bounded by gamma plus one over gamma minus one, which is six for air, because energy and momentum conservation limit how much a strong shock can compress the gas. Even a weak shock at Mach one point zero five is genuinely irreversible, although its stagnation-pressure ratio is zero point nine nine nine eight five and the entropy rise is only about zero point zero zero zero one five times the gas constant. Nearly isentropic is an approximation with a measurable error, not an identity.

- **Why does this work?:** An adiabatic process conserves total enthalpy and total temperature, not total pressure. Entropy production inside the shock lowers the stagnation pressure. Density is bounded by gamma plus one over gamma minus one.
- **Example:** At Mach one point zero five the pressure ratio is one point one two, the downstream Mach number is zero point nine five three, and the stagnation-pressure ratio is zero point nine nine nine eight five, so the entropy rise is tiny but positive.

## [10:14] Shock tables in probes, engines, and solvers  
`research` · 190 words · est. 76 s
*Concepts:* total-pressure-loss, shock-table-reading, downstream-mach

Normal-shock relations appear throughout modern compressible-flow engineering. A supersonic pitot probe measures the stagnation pressure behind the bow shock standing in front of its tip. The normal-shock stagnation-pressure ratio together with the isentropic relations ahead of the shock gives the Rayleigh pitot formula, which converts that measured pressure into flight Mach number. In propulsion, a scramjet isolator contains a shock train whose job is to hold a pressure rise without unstarting the inlet. Every shock in the train costs stagnation pressure, and the accumulated loss directly reduces thrust margin. Engine cycle codes use these closed-form relations as a fast estimate before running full computational fluid dynamics. In numerical simulation, shocks are captured on grids rather than fitted as surfaces. Godunov-type finite-volume methods update cell averages using numerical fluxes, and approximate Riemann solvers such as Roe, HLL, and HLLC are designed so that a stationary discontinuity satisfies the Rankine-Hugoniot jump conditions. At high enthalpy the calorically perfect assumption breaks down as vibrational excitation and dissociation change the effective specific-heat ratio, and high-temperature tables replace the gamma equals one point four appendix. Even then, the normal-shock jump conditions remain the starting point.

- **Why does this work?:** A supersonic pitot probe measures the stagnation pressure behind its bow shock. The normal-shock relations connect that measurement to flight Mach number through the Rayleigh pitot formula.
- **Example:** Scramjet isolators contain shock trains whose total-pressure loss is estimated with the stagnation-pressure ratio. Computational fluid dynamics codes use approximate Riemann solvers built to reproduce these jump conditions.

## [11:30] Active recall: the conservation laws and static ratios  
`recall` · 30 words · est. 12 s
*Concepts:* normal-shock, static-jump-ratios

**Question:** Active recall. Write the three conservation laws across a stationary normal shock, and state the formulas for the pressure ratio and density ratio in terms of the upstream Mach number.

*Model answer (revealed after the thinking pause):* Mass conservation says density one times velocity one equals density two times velocity two. Momentum conservation says pressure one plus density one times velocity one squared equals pressure two plus density two times velocity two squared. Energy conservation for an adiabatic shock says enthalpy plus one half velocity squared is the same on both sides. The pressure ratio is one plus two gamma over gamma plus one times the quantity M one squared minus one. The density ratio is gamma plus one times M one squared divided by two plus gamma minus one times M one squared. The temperature ratio is the pressure ratio divided by the density ratio.

## [11:42] Answer: conservation becomes algebra  
`recall` · 186 words · est. 74 s
*Concepts:* normal-shock, static-jump-ratios

The three conservation laws are straightforward. Mass conservation gives rho one u one equals rho two u two. Momentum conservation gives p one plus rho one u one squared equals p two plus rho two u two squared. Energy conservation for an adiabatic shock gives h one plus one half u one squared equals h two plus one half u two squared, which also means stagnation temperature is unchanged. To get the ratios, define r as rho two over rho one. Continuity makes u two over u one equal to one over r. Eliminating the pressure ratio between momentum and energy produces a quadratic in r whose roots are one and the physical density ratio. That ratio is gamma plus one times M one squared divided by two plus gamma minus one times M one squared. For gamma equal to one point four it approaches six at high Mach number. Substituting back into momentum gives the pressure ratio, one plus two gamma over gamma plus one times the quantity M one squared minus one. The temperature ratio is the pressure ratio divided by the density ratio.

## [12:56] Active recall: downstream Mach and total pressure  
`recall` · 28 words · est. 11 s
*Concepts:* downstream-mach, total-pressure-loss

**Question:** Active recall. What happens to the downstream Mach number and the stagnation pressure across a normal shock, and how is the entropy rise related to the stagnation-pressure ratio?

*Model answer (revealed after the thinking pause):* The downstream Mach number is always less than one when the upstream Mach number is greater than one. It is given by the square root of one plus gamma minus one over two times M one squared, divided by gamma M one squared minus gamma minus one over two. It approaches the square root of gamma minus one over two gamma at high Mach number. Stagnation temperature is unchanged, but stagnation pressure decreases, with a ratio that falls below one for any nonzero shock strength. The entropy rise divided by the gas constant equals minus the natural logarithm of the stagnation-pressure ratio.

## [13:07] Answer: subsonic exit and lost pressure  
`recall` · 207 words · est. 83 s
*Concepts:* downstream-mach, total-pressure-loss

Across a normal shock the downstream Mach number is always below one whenever the upstream Mach number is above one. Start from continuity to get velocity two equal to velocity one divided by the density ratio. Then use sound speed squared equals gamma times gas constant times temperature. The factors combine so that M two squared equals M one squared divided by the product of the density ratio and the pressure ratio. Substituting the shock formulas gives one plus gamma minus one over two times M one squared, in the numerator, divided by gamma M one squared minus gamma minus one over two, in the denominator. For air this tends to about zero point three seven eight as M one grows. Stagnation temperature is unchanged because the shock is adiabatic, but stagnation pressure falls. At M one equal to two the stagnation-pressure ratio is zero point seven two zero nine, and at M one equal to three it is zero point three two eight three. Because the two stagnation temperatures are equal, the Gibbs relation gives the entropy rise divided by the gas constant as minus the natural logarithm of the stagnation-pressure ratio. At Mach two that entropy rise is about zero point three two seven three.

## [14:30] Synthesis: one shock, three laws, one table  
`synthesis` · 197 words · est. 79 s
*Concepts:* normal-shock, static-jump-ratios, downstream-mach, total-pressure-loss, shock-table-reading

A normal shock is a compact statement of three conservation laws and one irreversible process. Mass, momentum, and energy balance across the discontinuity. With a calorically perfect gas, those balances collapse into explicit functions of upstream Mach number and specific-heat ratio. Pressure, density, and temperature rise, the density ratio is bounded by gamma plus one over gamma minus one, the downstream Mach number is always below one, and total pressure falls while total temperature stays fixed. Entropy rises by the negative logarithm of the stagnation-pressure ratio. Appendix B simply tabulates these functions for gamma equal to one point four. Read it with the limits in mind: at upstream Mach number one every ratio is one, and at large Mach number the pressure ratio grows quadratically, the density ratio saturates, the downstream Mach number approaches zero point three seven eight, and the stagnation-pressure ratio decays toward zero. The live explorer and interactive equations reproduce every row, so you can check each table lookup as you go. In the next topics these jump conditions combine with geometry to describe oblique shocks and supersonic inlets, where only the Mach component normal to the shock enters the formulas you learned here.

- **Why does this work?:** The Appendix B table is the gamma equals one point four specialization of three conservation laws plus the ideal gas law. Every column is monotone in upstream Mach number, and the weak-shock and strong-shock limits provide checks.
- **Example:** At Mach two the table gives pressure ratio four point five, density ratio two point six six six seven, temperature ratio one point six eight seven five, downstream Mach number zero point five seven seven four, and stagnation-pressure ratio zero point seven two zero nine.
