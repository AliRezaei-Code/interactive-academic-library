# Elements of Hypersonic Flow: Newtonian Theory, Shock Relations, and Mach Number Independence

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `elements-of-hypersonic-flow`  
**Chapter:** `elements-of-hypersonic-flow`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2662 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on Chapter 14 of Anderson's Fundamentals of Aerodynamics: the qualitative signatures of hypersonic flow, the Newtonian sine-squared law and its modified form, hypersonic shock-wave limits, Mach number independence, hypersonic similarity, aerodynamic heating, and waveriders.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] What changes above Mach five  
`opening` · 133 words · est. 53 s
*Concepts:* hypersonic-regime, newtonian-theory

Above roughly Mach five, compressible flow enters a regime called hypersonic. The label does not mark a sharp boundary; it signals that several effects which were secondary in supersonic flow now dominate. The shock layer ahead of a blunt body becomes thin because the density ratio across a strong shock stops growing. Temperature behind the shock rises enormously, so air vibrates, dissociates, and eventually ionizes. Viscosity matters through a thin boundary layer and through shock interaction, and at high altitude the continuum picture can fail. This chapter develops the classical tools for this regime: Newtonian theory and its modified form, the Mach-to-infinity limits of shock relations, the idea of Mach number independence, hypersonic similarity, aerodynamic heating, and waverider design. Two live equations and a normal-shock lab keep the numbers connected to the formulas.

- **Why does this work?:** At high Mach number the density jump across a shock saturates, the shock layer becomes thin, temperature rises strongly, and normalized pressure coefficients approach values independent of Mach number.
- **Prerequisites:** You need normal and oblique shock relations, Prandtl–Meyer expansions, stagnation pressure, and the pressure coefficient defined with freestream dynamic pressure.

## [00:53] Rain on a sloping roof  
`intuition` · 163 words · est. 65 s
*Concepts:* newtonian-theory, hypersonic-regime

Picture rain striking a sloping roof. The amount of water intercepted each second grows with the sine of the roof angle, and the normal momentum each drop gives up also grows with that sine. The normal force per unit area therefore grows with sine squared. Water glancing along the roof carries its tangential momentum away without pushing the roof, so tangential motion contributes nothing. Newton applied a version of this particle picture to fluids. In hypersonic flow the picture becomes useful because a strong bow shock removes most of the normal velocity of the gas in a very short distance, creating a thin dense layer close to the body. The model gets the qualitative pressure distribution right on a blunt body: highest at the nose where the surface is perpendicular to the stream, zero at the shoulders and rear where the surface is parallel or hidden. It misses friction, leeward expansion pressures, and the finite density of the hot gas behind the shock.

- **Why does this work?:** A surface intercepts mass in proportion to the normal component of the oncoming velocity, and each particle loses its normal momentum. Those two sine factors multiply into a sine-squared pressure law.
- **Example:** On the windward face of a flat plate at angle of attack alpha, the surface makes angle alpha with the freestream, so the pressure coefficient is two times sine squared alpha. The leeward face sits in the shadow.

## [01:58] Deriving the sine-squared law  
`rigor` · 158 words · est. 63 s
*Concepts:* newtonian-theory
*Visual equation:* `C_p=\frac{p-p_\infty}{\tfrac12\rho_\infty V_\infty^2}=2\sin^2\theta`

Derive the Newtonian pressure coefficient carefully. Let theta be the angle between the freestream velocity and the local surface. The velocity component normal to the surface is speed times sine theta, and the tangential component is speed times cosine theta. The mass of fluid reaching unit surface area per unit time is density times speed times sine theta. In Newton's model each unit mass loses its normal velocity completely and keeps its tangential velocity. The rate of normal momentum transfer per unit area is therefore mass flux times normal velocity change, which equals density times speed squared times sine squared theta. This is the pressure difference across the surface. Divide by the freestream dynamic pressure, one half density speed squared, and the result is two sine squared theta. No Mach number, density, or temperature remains in the formula. Any surface in the shadow receives no particles and has pressure equal to freestream, so its pressure coefficient is zero.

- **Proof:** The normal velocity component is speed times sine theta. Mass flux onto unit area is density times that component. Each unit mass loses the same normal velocity, so pressure difference is density times speed squared times sine squared theta. Dividing by freestream dynamic pressure gives two sine squared theta.
- **Notation:** Theta is the angle between the freestream velocity vector and the local surface. Surfaces hidden from the freestream receive no particles and are assigned zero pressure coefficient.

## [03:01] Flat plate lift, drag, and the modified law  
`rigor` · 207 words · est. 83 s
*Concepts:* newtonian-theory, modified-newtonian-law
*Visual equation:* `C_n=2\sin^2\alpha,\qquad C_l=2\sin^2\alpha\cos\alpha,\qquad C_d=2\sin^3\alpha,\qquad \frac{L}{D}=\cot\alpha`

Apply the law to a flat plate at angle of attack alpha. The windward face makes angle alpha with the freestream, so its pressure coefficient is two sine squared alpha. The leeward face is shadowed and contributes nothing. The resultant force is normal to the plate, so the normal force coefficient is two sine squared alpha. Resolving that normal force into components perpendicular and parallel to the freestream gives lift coefficient two sine squared alpha cosine alpha and drag coefficient two sine cubed alpha. The ratio of lift to drag is the cotangent of alpha, independent of Mach number. Lift grows quadratically with small angle, unlike the linear behavior of linearized theory, and drag grows cubically. For a blunt body, the modified Newtonian law replaces the constant two by the stagnation pressure coefficient from a normal shock at flight Mach number. That coefficient is stagnation pressure behind the shock minus freestream pressure, divided by dynamic pressure. For gamma equal to one point four it rises from one point six five seven at Mach two to one point eight three two at Mach ten and approaches one point eight three nine. At the stagnation point of a blunt body the modified law returns exactly the normal-shock stagnation value.

- **Notation:** Alpha is angle of attack, Cn is normal force coefficient based on planform area, Cl is lift coefficient, Cd is drag coefficient, and L over D is lift-to-drag ratio.
- **Example:** At ten degrees, two sine squared ten degrees is about zero point zero six zero three, so the Newtonian lift coefficient is zero point zero five nine four and drag is zero point zero one zero five. The lift-to-drag ratio is the cotangent of ten degrees, about five point six seven.

## [04:24] Worked example: a flat plate at Mach ten  
`example` · 266 words · est. 106 s
*Concepts:* newtonian-theory, modified-newtonian-law
*Visual equation:* `C_p=2\sin^2 10^\circ=0.06031,\qquad C_{p,\max}=1.8317,\qquad C_l=0.05939,\qquad \frac{L}{D}=5.671`

Let us work a flat plate at Mach ten and angle of attack ten degrees in air with gamma equal to one point four. The Newtonian pressure coefficient on the windward face is two sine squared ten degrees, which is two times zero point zero three zero one five four, equal to zero point zero six zero three one. The leeward face is shadowed. Resolving the normal force gives lift coefficient zero point zero six zero three one times cosine ten degrees, equal to zero point zero five nine three nine, and drag coefficient zero point zero six zero three one times sine ten degrees, equal to zero point zero one zero four seven. The lift-to-drag ratio is the cotangent of ten degrees, five point six seven one. Now compute the modified Newtonian value. At Mach ten the isentropic stagnation pressure ratio is twenty one to the three point five power, about forty two thousand four hundred thirty nine. The normal-shock total-pressure ratio is zero point zero zero three zero four five, so stagnation pressure behind the shock is about one hundred twenty nine point two two times freestream pressure. The stagnation pressure coefficient is two times one hundred twenty eight point two two divided by one point four times one hundred, which is one point eight three one seven. Multiplying by sine squared ten degrees gives a modified pressure coefficient of zero point zero five five two three, lift zero point zero five four three nine, drag zero point zero zero nine five nine one. The lift-to-drag ratio is unchanged because both coefficients scale together.

- **Example:** At Mach ten and ten degrees, the Newtonian pressure coefficient is zero point zero six zero three one. The normal-shock stagnation pressure ratio behind the shock is one hundred twenty nine point two two times freestream, giving stagnation pressure coefficient one point eight three one seven.
- **Why does this work?:** Resolving the normal force gives lift zero point zero five nine three nine and drag zero point zero one zero four seven. With the modified law the pressure coefficient becomes zero point zero five five two three and lift zero point zero five four three nine, while the lift-to-drag ratio stays five point six seven one.

## [06:10] Inside the Newtonian plate equation  
`example` · 211 words · est. 84 s
*Concepts:* newtonian-theory, modified-newtonian-law, hypersonic-similarity
*Visual equation:* `C_{p,\max}=1.8317,\qquad C_p=2\sin^2\alpha,\qquad C_l=2\sin^2\alpha\cos\alpha,\qquad \frac{L}{D}=\cot\alpha`
*Interactive visual:* `InteractiveEquation`

Use the live flat-plate equation to build intuition for the numbers. Two sliders set angle of attack and freestream Mach number. The readout shows the similarity parameter, the stagnation pressure coefficient from a normal shock, the Newtonian and modified windward pressure coefficients, the Newtonian and modified lift coefficients, the Newtonian drag coefficient, and the lift-to-drag ratio. Start at ten degrees and Mach ten. Now raise the angle to twenty degrees: Newtonian lift rises to zero point two one nine eight, while lift-to-drag falls to two point seven four seven. The pressure coefficient rises because sine squared grow with angle, but the normal force tilts farther backward, so the drag grows faster. Lower the angle to five degrees: lift-to-drag rises to eleven point four three, but lift coefficient drops to about zero point zero one five one. This is the hypersonic glider trade-off: high lift-to-drag requires small angle of attack and therefore very low lift per unit area, which means large wings or high speed. Vary Mach number at fixed angle: the pure Newtonian lift and lift-to-drag do not move at all, while the modified Newtonian values shift slightly upward as the stagnation coefficient approaches one point eight three nine. That contrast shows exactly what the modified law adds to the original.

- **Example:** Move the angle of attack slider from two to thirty degrees and the Mach slider from five to thirty. The Newtonian lift and lift-to-drag ratio depend only on angle, while the modified values depend slightly on Mach number through the stagnation coefficient.
- **Why does this work?:** Watch the similarity parameter, Mach number times tangent of alpha, rise as either slider increases. At ten degrees and Mach ten it is one point seven six three.

## [07:35] Hypersonic shock relations and the normal-shock lab  
`rigor` · 238 words · est. 95 s
*Concepts:* hypersonic-shock-relations, mach-number-independence
*Visual equation:* `\frac{p_2}{p_1}\sim\frac{2\gamma}{\gamma+1}M_1^2,\qquad \frac{\rho_2}{\rho_1}\to\frac{\gamma+1}{\gamma-1}=6,\qquad M_2^2\to\frac{\gamma-1}{2\gamma}=\frac{1}{7}`

Take the Mach-to-infinity limit of the normal-shock relations. The pressure ratio is one plus two gamma divided by gamma plus one, times Mach number squared minus one, so it grows like Mach number squared. The density ratio is gamma plus one times Mach number squared, divided by two plus gamma minus one times Mach number squared. Both numerator and denominator are quadratic in Mach number for large Mach number, so the ratio tends to gamma plus one over gamma minus one, which is six for gamma equal to one point four. The downstream Mach number squared tends to gamma minus one over two gamma, which is one seventh, so the downstream Mach number tends to zero point three seven eight. The total-pressure ratio, by contrast, collapses toward zero because entropy increases across the shock. Now use the shock lab. Its Mach slider runs from one point zero two to four, so drag it slowly. At Mach two, pressure ratio is four point five, density ratio is two point six six seven, and total pressure ratio is zero point seven two one. At Mach four, pressure ratio is eighteen point five, density ratio is four point five seven one, and total pressure ratio is zero point one three nine. The density ratio is clearly slowing toward six, and the downstream Mach number is sinking toward zero point three eight. The pressure ratio still climbs quickly because temperature is rising.

- **Notation:** Subscript one denotes upstream of a normal shock, subscript two downstream. Gamma is the specific heat ratio, taken as one point four for air.
- **Example:** At Mach ten the pressure ratio is one hundred sixteen point five, the density ratio is five point seven one four, the temperature ratio is twenty point three nine, the downstream Mach number is zero point three eight eight, and the total-pressure ratio is zero point zero zero three zero four five.

## [09:10] Oblique shocks and Mach independence  
`example` · 220 words · est. 88 s
*Concepts:* hypersonic-shock-relations, mach-number-independence, hypersonic-similarity
*Visual equation:* `\tan\theta=\frac{\sin 2\beta_\infty}{\gamma+\cos 2\beta_\infty},\qquad C_p=\frac{p_2/p_1-1}{\tfrac12\gamma M_\infty^2}`
*Interactive visual:* `InteractiveEquation`

The oblique shock equation shows Mach independence in action. Two sliders set freestream Mach number and deflection angle. The readout gives the weak shock angle, its Mach-to-infinity limit, the normal Mach number, pressure ratio, pressure coefficient, the pressure coefficient at the limit, the Newtonian value, and the similarity parameter K equals Mach number times tangent of theta. At Mach ten and ten degrees the shock sits at fourteen point four three degrees and pressure coefficient is zero point zero eight six seven eight. The Mach-independent limit is twelve point zero four degrees with pressure coefficient zero point zero seven two four six. Newtonian theory gives zero point zero six zero three one. Raise Mach number to twenty: shock angle drops to twelve point seven one degrees and pressure coefficient to zero point zero seven six four eight. At Mach thirty the angle is twelve point three four degrees and pressure coefficient is zero point zero seven four three zero. The shock geometry is converging to a value fixed by deflection and gamma alone. Increase deflection to twenty degrees at Mach ten: shock angle jumps to twenty five point eight two degrees and pressure coefficient to zero point two nine nine four, and the gap to the limit is larger. Mach independence is an asymptotic trend whose speed depends on deflection.

- **Example:** At Mach ten and ten degrees, the weak shock angle is fourteen point four three degrees, pressure ratio is seven point zero seven five, and pressure coefficient is zero point zero eight six seven eight. The limit shock angle is twelve point zero four degrees and the limit pressure coefficient is zero point zero seven two four six.
- **Why does this work?:** As Mach rises to twenty and then thirty at ten degrees, the shock angle falls to twelve point seven one and then twelve point three four degrees, while pressure coefficient falls to zero point zero seven six five and zero point zero seven four three. Mach independence is approached gradually.

## [10:38] What Mach independence does not mean  
`misconception` · 206 words · est. 82 s
*Concepts:* mach-number-independence, newtonian-theory

Misconceptions cluster around the phrase Mach number independence. It does not mean that pressure coefficients stop depending on angle of attack or on gamma. Rotate the body and the shock angle and pressure change at once. Change the specific heat ratio and the limiting density ratio, shock angle, and pressure coefficient all change. It also does not mean that Newtonian theory becomes exact above Mach five. Newtonian theory is a separate particle-impact approximation whose pressure coefficient happens to be independent of Mach number. Use the oblique shock equation at Mach ten and ten degrees: Newtonian theory gives pressure coefficient zero point zero six zero three one, while the exact weak oblique shock gives zero point zero eight six seven eight. Even the Mach-to-infinity limit of the oblique shock gives zero point zero seven two four six, still above Newtonian for gamma equal to one point four. Newtonian theory is recovered from the shock limit only when gamma also tends to one. Treat hypersonic as a regime label and Newtonian theory as an engineering approximation, useful for blunt bodies and preliminary estimates but not an identity. It also neglects skin friction and leeward expansion pressures, which can be comparable to the small windward pressures on slender vehicles.

- **Why does this work?:** Mach number independence concerns changing freestream Mach number at fixed body attitude and fixed gas properties. It does not eliminate dependence on angle of attack or gamma, and it does not make Newtonian theory exact.
- **Example:** At Mach ten and ten degrees, Newtonian pressure coefficient is zero point zero six zero three one while the exact oblique shock gives zero point zero eight six seven eight. Even the Mach-to-infinity limit of the shock gives zero point zero seven two four six, still above Newtonian for gamma equal to one point four.

## [12:00] Hypersonic heating, waveriders, and modern computation  
`research` · 203 words · est. 81 s
*Concepts:* hypersonic-heating, waveriders

Hypersonic flight converts kinetic energy into heat. Stagnation temperature grows roughly with speed squared, so at orbital Mach numbers the air in the shock layer vibrates, dissociates, and ionizes. The surface does not reach full stagnation temperature because heat is conducted and radiated, and because the boundary layer recovers only a fraction of the external kinetic energy, but heating still scales very strongly with speed. Blunt noses are chosen for reentry because a strong detached shock stands off from the surface and spreads the heat over a larger area. Sharp shapes have lower wave drag but concentrate heating at a small radius and are more sensitive to viscous interaction. Waveriders take the opposite strategy for lift: they are shaped so that the bow shock stays attached all along the leading edge, creating a high-pressure region on the compression surface that produces lift with favorable lift-to-drag ratio. Modern analysis combines Euler or Navier–Stokes solvers with finite-rate chemistry and two-temperature models, turbulence closures for transition and boundary layers, and direct simulation Monte Carlo when the air is too thin for continuum equations. Machine-learning surrogates trained on such simulations are used for rapid design iteration, limited by how faithfully they capture shock position and heating sensitivity.

- **applications:** Blunt reentry capsules use a detached shock to spread heat over a larger area. Waveriders keep the shock attached to the leading edge so compression pressure becomes lift. Hypersonic CFD must model vibrational excitation, dissociation, turbulence, and sometimes rarefied gas dynamics.
- **Why does this work?:** Strong viscous dissipation in the boundary layer and across the shock drives heating, and shock-wave boundary-layer interaction alters pressure and heat transfer. Surrogate models trained on CFD are used for design space exploration.

## [13:22] Active recall: Newtonian theory and the flat plate  
`recall` · 31 words · est. 12 s
*Concepts:* newtonian-theory, modified-newtonian-law

**Question:** Active recall. State the Newtonian sine-squared law and the modified Newtonian law, and give the lift coefficient, drag coefficient, and lift-to-drag ratio of a flat plate at angle of attack alpha.

*Model answer (revealed after the thinking pause):* Newtonian theory gives Cp equals two sine squared theta, where theta is the angle between the freestream and the local surface, and zero on shadowed surfaces. The modified law replaces two by Cp max, the normal-shock stagnation pressure coefficient. For a flat plate at angle of attack alpha, Cn equals two sine squared alpha, Cl equals two sine squared alpha cosine alpha, Cd equals two sine cubed alpha, and L over D equals cotangent alpha.

## [13:34] Answer: pressure from normal momentum  
`recall` · 182 words · est. 73 s
*Concepts:* newtonian-theory, modified-newtonian-law

Answer. Newtonian theory treats the fluid as particles that lose their normal velocity at the surface and keep their tangential velocity. Mass flux onto unit area is density times speed times sine theta, and the normal momentum lost per unit mass is speed times sine theta, so the gauge pressure is density times speed squared times sine squared theta. Dividing by dynamic pressure gives Cp equals two sine squared theta. Shadowed surfaces have Cp equal to zero. The modified Newtonian law replaces the constant two by Cp max, equal to stagnation pressure behind a normal shock minus freestream pressure, divided by dynamic pressure. For gamma equal to one point four, Cp max rises toward one point eight three nine as Mach number grows. For a flat plate at angle of attack alpha, the windward face has theta equal to alpha and the leeward face is shadowed, so normal force coefficient is two sine squared alpha. Resolving that normal force gives lift coefficient two sine squared alpha cosine alpha and drag coefficient two sine cubed alpha, with lift-to-drag ratio equal to cotangent alpha.

## [14:47] Active recall: hypersonic limits and Mach independence  
`recall` · 30 words · est. 12 s
*Concepts:* hypersonic-shock-relations, mach-number-independence, hypersonic-similarity

**Question:** Active recall. What are the hypersonic limits of the normal-shock pressure ratio, density ratio, and downstream Mach number, and what do Mach number independence and the hypersonic similarity parameter mean?

*Model answer (revealed after the thinking pause):* Pressure ratio grows like two gamma over gamma plus one times Mach number squared. Density ratio tends to gamma plus one over gamma minus one, which is six for air. Downstream Mach number tends to the square root of gamma minus one over two gamma, about zero point three seven eight. Mach number independence means shock geometry and normalized pressures at fixed attitude approach limits independent of freestream Mach number. The similarity parameter K equals Mach number times a body slope or thickness ratio, and flows with the same K and gamma are similar in hypersonic small-disturbance theory.

## [14:59] Answer: saturation, limits, and similarity  
`recall` · 188 words · est. 75 s
*Concepts:* hypersonic-shock-relations, mach-number-independence, hypersonic-similarity

Answer. For a normal shock at large upstream Mach number, the pressure ratio grows like two gamma divided by gamma plus one times Mach number squared, so it has no finite limit. The density ratio tends to gamma plus one over gamma minus one, equal to six for gamma one point four, because numerator and denominator both scale with Mach number squared. The downstream Mach number squared tends to gamma minus one over two gamma, about zero point one four three, so the Mach number tends to zero point three seven eight. Total pressure tends to zero. Mach number independence means that at fixed body attitude and gas properties, increasing freestream Mach number leaves shock shape and pressure coefficients normalized by dynamic pressure nearly unchanged once the Mach number is large. It does not remove dependence on angle of attack or gamma. The hypersonic similarity parameter is K equals freestream Mach number times a characteristic thickness ratio or slope tau. Hypersonic small-disturbance theory says slender bodies with the same gamma and K have similar flows, with pressure coefficient divided by tau squared depending only on K and gamma.

## [16:14] Synthesis: the hypersonic regime in one picture  
`synthesis` · 226 words · est. 90 s
*Concepts:* hypersonic-regime, newtonian-theory, modified-newtonian-law, hypersonic-shock-relations, mach-number-independence, hypersonic-similarity, hypersonic-heating, waveriders
*Visual equation:* `C_p=2\sin^2\theta,\qquad \frac{\rho_2}{\rho_1}\to\frac{\gamma+1}{\gamma-1},\qquad K=M_\infty\tau`

Hypersonic flow is the large-Mach regime where shock compression saturates, the shock layer becomes thin, temperature rises dramatically, and viscous interaction becomes central. Newtonian theory balances the normal momentum of incoming particles and gives pressure coefficient two sine squared theta on exposed surfaces and zero in the shadow. For a flat plate at angle of attack alpha this gives normal force coefficient two sine squared alpha, lift two sine squared alpha cosine alpha, drag two sine cubed alpha, and lift-to-drag ratio cotangent alpha. The modified Newtonian law replaces two with the normal-shock stagnation pressure coefficient, which approaches one point eight three nine for gamma one point four. The normal-shock limits are pressure ratio growing like Mach number squared, density ratio tending to six for air, downstream Mach number tending to zero point three seven eight, and total pressure collapsing. The oblique shock angle satisfies a relation independent of Mach number in the limit, so normalized pressures tend toward Mach-independent values at fixed attitude. The similarity parameter K equals Mach number times thickness ratio organizes slender-body flows, with Newtonian theory recovered when gamma also approaches one. Aerodynamic heating scales strongly with speed, blunt bodies spread the heat, and waveriders shape the shock for lift. Chapter fifteen now turns to the viscous principles needed to predict boundary layers, shear stress, and heat transfer that complete the hypersonic picture.

- **Prerequisites:** Before moving on, make sure you can derive the Newtonian sine-squared law, compute flat-plate lift and drag, take the large-Mach limits of normal and oblique shocks, and explain Mach independence and hypersonic similarity.
- **Why does this work?:** Saturation of shock compression, high temperature, thin shock layers, and viscous interaction together define hypersonic flow. Newtonian theory and shock limits give fast estimates; full CFD with thermochemistry handles the real vehicle.
