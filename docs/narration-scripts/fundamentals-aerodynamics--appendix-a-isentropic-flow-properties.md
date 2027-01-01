# Appendix A Isentropic Flow Properties: Reading and Deriving the Tables

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `appendix-a-isentropic-flow-properties`  
**Chapter:** `appendix-a-isentropic-flow-properties`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2134 · **Estimated narration time:** 14 min at 150 wpm

> A lecture on Appendix A of Anderson's Fundamentals of Aerodynamics: where the isentropic flow tables come from, how to use the stagnation ratios and the area-Mach relation, why the area ratio has two Mach branches, and when the isentropic assumptions break down.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why a table deserves a chapter  
`opening` · 125 words · est. 50 s
*Concepts:* isentropic-flow-tables, stagnation-conditions

Appendix A is a set of tables listing isentropic flow properties for a calorically perfect gas with gamma equal to 1.4. For each Mach number the table gives the static-to-stagnation ratios of temperature, pressure, and density, plus the area ratio relative to a sonic throat. Used carefully, the table answers compressible-flow questions in seconds. Used carelessly, it produces confident nonsense: a pressure ratio read from the temperature column, a stagnation pressure carried across a shock as if it never changed, or a supersonic Mach number chosen when the duct is actually subsonic. In this lecture we derive every column from two conservation laws and an equation of state, then learn how to read and invert the table, including the two-branch ambiguity of the area ratio.

- **Why does this work?:** The appendix table condenses energy conservation, isentropic relations, and continuity into rows indexed by Mach number. Understanding where each column comes from prevents reading the wrong ratio or choosing the wrong branch.
- **Notation:** Stagnation conditions carry a subscript zero. A star denotes the sonic throat condition where Mach number equals one. The area ratio is local area divided by throat area.

## [00:50] Static state versus reservoir state  
`intuition` · 152 words · est. 61 s
*Concepts:* stagnation-conditions, isentropic-ratios

Think of the table as a conversion chart between two descriptions of the same gas. Static properties are what an instrument moving with the fluid would measure. Stagnation properties are what an instrument at rest in a reservoir would measure after the fluid has been brought to rest gently, reversibly, and adiabatically. At zero speed the two descriptions agree. As speed rises, the gas converts thermal energy into kinetic energy, so static temperature falls. Static pressure falls even faster because pressure depends on density as well as temperature, and density falls somewhere in between. At Mach one the static temperature is 83.3 percent of stagnation temperature, static pressure is 52.8 percent of stagnation pressure, and static density is 63.4 percent of stagnation density. Notice that the stagnation state is a reference, not necessarily a state that exists anywhere in the flow. That distinction becomes crucial when shocks or friction reduce stagnation pressure.

- **Example:** At Mach one the static temperature is 0.8333 of stagnation temperature, static pressure is 0.5283 of stagnation pressure, and static density is 0.6339 of stagnation density.
- **Why does this work?:** A stagnation state is what the fluid would reach if brought to rest gently and reversibly. As speed rises, thermal energy becomes kinetic energy, so static temperature falls. Pressure falls even faster because it depends on density as well as temperature.

## [01:50] Deriving the stagnation ratios  
`rigor` · 215 words · est. 86 s
*Concepts:* isentropic-ratios, stagnation-conditions
*Visual equation:* `\frac{T_0}{T}=1+\frac{\gamma-1}{2}M^2,\qquad \frac{p_0}{p}=\left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)},\qquad \frac{\rho_0}{\rho}=\left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`

Let us derive the temperature ratio. Steady adiabatic flow with no shaft work conserves stagnation enthalpy, which is enthalpy plus speed squared over two. For a calorically perfect gas enthalpy is specific heat at constant pressure times temperature, so stagnation temperature equals temperature plus speed squared over two c sub p. Write speed as Mach number times the speed of sound, and use speed of sound squared equals gamma R T. Also use c sub p equals gamma R divided by gamma minus one. Substituting and dividing by temperature leaves stagnation temperature over temperature equals one plus gamma minus one over two times Mach number squared. For air with gamma equal to 1.4, the multiplier is 0.2. Now use isentropy. For a calorically perfect gas, pressure divided by density to the gamma is constant. That makes the pressure ratio the density ratio raised to gamma, and combining with the ideal gas law converts temperature ratios into pressure and density ratios. Stagnation pressure over static pressure equals stagnation temperature over static temperature raised to gamma over gamma minus one, which is 3.5 for air. Stagnation density over static density uses the exponent one over gamma minus one, which is 2.5. These are the three ratios in the table, usually printed upside down as static over stagnation.

- **Proof:** Start with steady adiabatic energy: stagnation enthalpy equals enthalpy plus speed squared over two. For a perfect gas enthalpy is c sub p times T. Use speed equals Mach number times the speed of sound, and speed of sound squared equals gamma R T. Replace c sub p by gamma R divided by gamma minus one. The result is the temperature ratio. Isentropic pressure-density relations give the other two ratios.
- **Notation:** For gamma equal to 1.4, the temperature ratio becomes one plus 0.2 M squared, the pressure ratio is raised to the 3.5 power, and the density ratio is raised to the 2.5 power. The table lists the reciprocals.

## [03:16] Continuity and the area-Mach relation  
`rigor` · 188 words · est. 75 s
*Concepts:* area-mach-relation, choking
*Visual equation:* `\frac{A}{A^*}=\frac{1}{M}\left[\frac{2}{\gamma+1}\left(1+\frac{\gamma-1}{2}M^2\right)\right]^{(\gamma+1)/[2(\gamma-1)]}`

Continuity supplies the area relation. Along a steady quasi-one-dimensional streamtube, density times velocity times area is constant. Compare a local section with the sonic throat, where Mach number is one and area is A star. Rearranging gives area over A star equals throat density times throat velocity divided by local density times local velocity. Write both velocities as Mach number times the local sound speed, and note that the throat velocity is the throat sound speed. Sound speed ratio becomes the square root of a temperature ratio. Density ratios come from the isentropic relations already derived. At the throat, stagnation temperature over throat temperature equals gamma plus one over two. Substituting that and the local temperature ratio, and combining exponents, gives area over A star equals one over M times the quantity two over gamma plus one times one plus gamma minus one over two M squared, all raised to gamma plus one over two times gamma minus one. For gamma equal to 1.4 this simplifies beautifully to one over M times the quantity five plus M squared over six cubed. The minimum is one at Mach one.

- **Proof:** Continuity between a local section and the sonic throat says density times velocity times area is constant. Rearrange for area ratio, write velocity as Mach number times sound speed, write throat velocity as throat sound speed, and replace sound-speed ratios by square roots of temperature ratios. Insert the isentropic density ratios and the sonic temperature ratio two over gamma plus one. The exponents combine to gamma plus one over two times gamma minus one.
- **Example:** For gamma equal to 1.4 the formula simplifies to one over M times the quantity five plus M squared over six, all cubed. At Mach two the area ratio is 1.6875. At Mach one it equals one.

## [04:32] Reading the live isentropic explorer  
`example` · 180 words · est. 72 s
*Concepts:* isentropic-ratios, area-mach-relation
*Visual equation:* `\frac{p}{p_0}=\left(1+0.2M^2\right)^{-3.5},\qquad \frac{T}{T_0}=\left(1+0.2M^2\right)^{-1},\qquad \frac{A}{A^*}=\frac{1}{M}\left(\frac{5+M^2}{6}\right)^3`
*Interactive visual:* `AerodynamicsExplorer`

Open the aerodynamics explorer on the isentropic tab, which is its default. The Mach number slider starts at 1.6. The readout shows static pressure over stagnation pressure equal to 0.2353, static temperature over stagnation temperature equal to 0.6614, density ratio equal to 0.3557, and area ratio equal to 1.2502. Those are exactly the appendix table values for Mach 1.6. The plotted curves show all three ratios falling as Mach number increases, with pressure falling fastest. The area ratio is different: it comes down from a large value near Mach zero to a minimum of one at Mach one, then rises again. Move the slider slowly toward Mach one and watch the area ratio approach one while the static ratios reach 0.5283 for pressure and 0.8333 for temperature. Move above Mach one and watch the area ratio climb while pressure continues to fall toward very small values. The explorer uses the same equations as the printed table, so it is a quick way to check an interpolation or to see how a quantity varies before you commit to a table lookup.

- **Example:** At the default Mach number of 1.6, the explorer reports pressure ratio 0.2353, temperature ratio 0.6614, density ratio 0.3557, and area ratio 1.2502. The curves show pressure dropping fastest and area ratio turning upward below Mach one.
- **Why does this work?:** Moving the Mach slider from below one to above one crosses the sonic throat where area ratio is minimum. The area ratio rises again on the supersonic side.

## [05:44] Worked example: reservoir to Mach 1.6  
`example` · 177 words · est. 71 s
*Concepts:* isentropic-ratios, stagnation-conditions
*Visual equation:* `T=0.66138\,T_0,\qquad p=0.23527\,p_0,\qquad \rho=0.35573\,\rho_0`

Suppose a reservoir supplies air at stagnation pressure 500 kilopascals and stagnation temperature 500 kelvin. At a section where Mach number is 1.6, find the static temperature and pressure. From the table, temperature over stagnation temperature is 0.66138, so static temperature is 330.7 kelvin. Pressure over stagnation pressure is 0.23527, so static pressure is 117.6 kilopascals. For density, first compute stagnation density from the ideal gas law: 500,000 divided by 287.05 times 500 gives 3.484 kilograms per cubic metre. The density ratio at Mach 1.6 is 0.35573, giving 1.239 kilograms per cubic metre. Check it with the ideal gas law at the static state: 117,640 divided by 287.05 times 330.7 also gives 1.239. The speed of sound is the square root of 1.4 times 287.05 times 330.7, about 364.6 metres per second, so the flow speed is 1.6 times that, about 583 metres per second. As a check, the kinetic energy term speed squared over two c sub p is about 169 kelvin, and adding that to the static temperature recovers the stagnation temperature of 500 kelvin.

- **Example:** With stagnation pressure 500 kilopascals and stagnation temperature 500 kelvin, Mach 1.6 gives static temperature 330.7 kelvin, static pressure 117.6 kilopascals, density 1.239 kilograms per cubic metre, sound speed 364.6 metres per second, and speed 583.3 metres per second.
- **Why does this work?:** Always read the direction of the ratio. The table lists static divided by stagnation, so multiply the table entry by the stagnation value to get the static value.

## [06:54] The two Mach branches of an area ratio  
`example` · 197 words · est. 79 s
*Concepts:* area-mach-relation, table-interpolation-inversion
*Interactive visual:* `InteractiveEquation`

The second calculator on the page solves the twin-branch problem live. It starts at Mach two, where the area ratio is 1.6875. The readout reports a twin Mach number of 0.3722, the subsonic speed that produces the same area ratio. Move the slider to Mach 0.5 and the area ratio rises to 1.3398 while the twin moves to the supersonic value 1.7024. Move to Mach one and both branches meet at an area ratio of one. These numbers show why area ratio alone cannot determine Mach number. A converging-diverging nozzle that is choked has sonic flow at the throat and then follows either the subsonic diffuser branch or the supersonic expander branch, depending on back pressure. The two states at the same area ratio have very different pressures and temperatures. At an area ratio of two, the subsonic branch near Mach 0.306 has a static pressure about 0.937 of stagnation pressure, while the supersonic branch near Mach 2.197 has a static pressure only about 0.094 of stagnation pressure. Choosing the wrong branch can change a pressure estimate by a factor of ten. Always decide the branch from the hardware and the throat condition before using the table.

- **Example:** At Mach two the area ratio is 1.6875 and the twin Mach number on the subsonic branch is 0.3722. At Mach 0.5 the area ratio is 1.3398 and the twin is 1.7024. The area ratio equals one only at Mach one.
- **Why does this work?:** Continuity and isentropic ratios make mass flux per unit area reach a maximum at Mach one. Since area is inversely proportional to mass flux at fixed mass flow, area must reach a minimum at sonic conditions.

## [08:13] Stagnation pressure is not a universal constant  
`misconception` · 181 words · est. 72 s
*Concepts:* stagnation-conditions, validity-limits-isentropic-tables

A common misconception treats stagnation pressure as the pressure at any stagnation point, or as a quantity that stays constant everywhere in a flow. Stagnation pressure is defined by an imaginary reversible and adiabatic deceleration from the local state. Along a single isentropic region with no shocks, it stays constant along a streamline, which is why the table can use it as a fixed normalizer. Across a normal shock the flow is adiabatic, so stagnation temperature is unchanged, but the shock is irreversible, so stagnation pressure drops. At an upstream Mach number of two, downstream stagnation pressure is only about 72 percent of upstream stagnation pressure. A viscous boundary layer also reduces stagnation pressure through friction. At a real stagnation point the fluid is brought to rest through a curved shock and a viscous layer, so the pressure measured there is not simply the upstream isentropic stagnation pressure. Using the upstream stagnation pressure with downstream isentropic ratios overpredicts the downstream static pressure. The isentropic table applies within an isentropic region; across a shock you must carry the correct local stagnation pressure.

- **Why does this work?:** Stagnation pressure is defined by a reversible adiabatic deceleration. Any irreversibility, such as a shock or friction, reduces it. Stagnation temperature is unchanged by an adiabatic shock because the energy equation conserves enthalpy plus kinetic energy.
- **Example:** Across a normal shock at upstream Mach two, stagnation pressure falls to about 72.1 percent of its upstream value, while stagnation temperature is unchanged.

## [09:26] From printed tables to modern compressible design  
`research` · 179 words · est. 72 s
*Concepts:* isentropic-flow-tables, validity-limits-isentropic-tables

The printed appendix table is old technology in the best sense. It compresses the isentropic relations into a form that can be read quickly during design or an examination, but the same relations live inside modern tools. Supersonic wind tunnels use the area-Mach relation to size the throat and test section, then correct the ideal area ratio for boundary-layer blockage and throat curvature. Rocket nozzles use it to relate chamber pressure and throat area to exit Mach number, with corrections for combustion products and variable specific heats. Engine inlets compare measured pressures with isentropic predictions to diagnose shock trains and total-pressure losses. In computational fluid dynamics the relations supply reservoir boundary conditions and act as sanity checks: if a computed Mach number and static pressure do not satisfy the isentropic ratios, the local flow has probably passed through a shock or a loss region. At high enthalpy, gamma depends on temperature and composition, so equilibrium-chemistry codes solve the isentropic relations numerically for the actual gas. The constant-gamma table remains the reference for defining isentropic efficiency and choked mass-flow limits.

- **Why does this work?:** Supersonic wind tunnels, rocket nozzles, and engine inlets use the area-Mach relation for preliminary sizing and as a check on computations. Real hardware requires corrections for boundary layers, nonuniform flow, and variable specific heats.
- **Prerequisites:** The printed table assumes constant gamma equal to 1.4. High-temperature air and combustion products have temperature-dependent specific heats, so modern codes integrate the equation of state along an isentropic path instead.

## [10:37] Active recall: stagnation ratios  
`recall` · 33 words · est. 13 s
*Concepts:* isentropic-ratios, stagnation-conditions

**Question:** Active recall. Write the three isentropic stagnation ratios as functions of Mach number for a perfect gas with ratio of specific heats gamma, and give their simplified forms for gamma equal to 1.4.

*Model answer (revealed after the thinking pause):* Stagnation temperature over static temperature equals one plus gamma minus one over two times Mach number squared. Stagnation pressure over static pressure is that quantity raised to gamma over gamma minus one. Stagnation density over static density is that quantity raised to one over gamma minus one. For gamma equal to 1.4, the temperature ratio is one plus 0.2 M squared, the pressure ratio uses the 3.5 power, and the density ratio uses the 2.5 power.

## [10:50] Answer: energy sets temperature, isentropy sets pressure  
`recall` · 145 words · est. 58 s
*Concepts:* isentropic-ratios

The stagnation temperature ratio is stagnation temperature over static temperature equals one plus gamma minus one over two times Mach number squared. Energy conservation produces it, with the speed of sound squared equal to gamma R T and the specific heat at constant pressure equal to gamma R divided by gamma minus one. The stagnation pressure ratio is the same quantity raised to gamma over gamma minus one, and the stagnation density ratio is raised to one over gamma minus one. For gamma equal to 1.4, the base is one plus 0.2 times Mach number squared. The temperature ratio uses exponent one, the pressure ratio exponent 3.5, and the density ratio exponent 2.5. The printed table lists the reciprocals: static temperature over stagnation temperature, static pressure over stagnation pressure, and static density over stagnation density. At Mach one those reciprocals are 0.8333, 0.5283, and 0.6339.

## [11:48] Active recall: area ratio and choking  
`recall` · 28 words · est. 11 s
*Concepts:* area-mach-relation, choking

**Question:** Active recall. What is the area-Mach relation for gamma equal to 1.4, where is its minimum, and why does the same area ratio correspond to two Mach numbers?

*Model answer (revealed after the thinking pause):* For gamma equal to 1.4, area over A star equals one over Mach number times the quantity five plus Mach number squared over six, all cubed. Its minimum is one at Mach one. Because mass flux per unit area reaches a maximum at Mach one, area must be minimum there, and the area ratio rises on both sides so every value above one has one subsonic and one supersonic solution.

## [12:00] Answer: a minimum at the sonic throat  
`recall` · 163 words · est. 65 s
*Concepts:* area-mach-relation, choking

For gamma equal to 1.4, the area ratio A over A star equals one over Mach number times the quantity five plus Mach number squared over six, all cubed. At Mach one it equals one. It falls from a large value near Mach zero to that minimum and then rises without bound as Mach number grows. The minimum occurs because steady continuity says mass flow is density times velocity times area. At fixed mass flow, density times velocity is mass flux per unit area. As Mach number rises from zero, density falls while velocity rises, and their product reaches a maximum exactly at Mach one. Therefore area must reach its minimum there, and it must grow again on the supersonic side. Every area ratio above one cuts the curve twice, once with Mach number below one and once above one. That is why choking occurs at the throat and why an area ratio alone does not identify which branch the flow is on.

## [13:05] Synthesis: two conservation laws in a table  
`synthesis` · 171 words · est. 68 s
*Concepts:* isentropic-flow-tables, isentropic-ratios, area-mach-relation, validity-limits-isentropic-tables
*Visual equation:* `\frac{T}{T_0}=\frac{1}{1+0.2M^2},\quad \frac{p}{p_0}=\frac{1}{(1+0.2M^2)^{3.5}},\quad \frac{A}{A^*}=\frac{1}{M}\left(\frac{5+M^2}{6}\right)^3`

Appendix A contains no new physics beyond energy conservation, isentropy, and continuity, but it packages those principles into a tool that is fast and easy to misread. For gamma equal to 1.4, static temperature over stagnation temperature is one over one plus 0.2 Mach number squared, static pressure over stagnation pressure is one over that quantity raised to 3.5, and static density over stagnation density is one over that quantity raised to 2.5. The area ratio is one over Mach number times five plus Mach squared over six cubed, with a minimum of one at the sonic throat and two Mach branches for every value above one. Stagnation temperature and pressure are reference states reached by adiabatic reversible deceleration; a shock leaves stagnation temperature unchanged but lowers stagnation pressure. The table therefore applies inside isentropic regions, not across shocks, and its constant-gamma form is only an approximation for high-temperature real gases. With these cautions, the table becomes a reliable companion to the nozzle, diffuser, and wind-tunnel calculations of the compressible-flow chapters.

- **Prerequisites:** Before moving on, be able to derive the temperature ratio from energy, derive pressure and density ratios from isentropy, explain why the area ratio is minimum at Mach one, invert the table on the correct branch, and list the assumptions that fail across shocks or at high temperature.
- **Why does this work?:** The table is a compact numerical consequence of energy conservation, isentropy, and continuity. Once those are understood, the rows are no longer arbitrary numbers but a map of how a perfect gas trades thermal energy for speed.
