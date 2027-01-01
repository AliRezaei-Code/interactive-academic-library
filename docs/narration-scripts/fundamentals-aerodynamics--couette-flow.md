# Couette Flow: Viscous Shear, Dissipation, and the Reynolds Analogy

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `couette-flow`  
**Chapter:** `couette-flow`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2736 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on Chapter 16 of Anderson's Fundamentals of Aerodynamics: the linear velocity profile between parallel plates, constant shear stress and skin friction, viscous dissipation and the parabolic temperature profile, the adiabatic wall temperature and recovery factor, the Reynolds analogy, and the compressible Crocco–Busemann extension.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why Couette flow is the cleanest viscous flow  
`opening` · 131 words · est. 52 s
*Concepts:* couette-flow-model, linear-velocity-profile

Most aerodynamic theory pretends viscosity does not exist, then repairs the omission in a thin layer near the wall. The cleanest place to watch that repair is between two infinite parallel plates. Hold the bottom plate at rest and slide the top plate sideways at constant speed. The fluid fills the gap, there is no pressure gradient along the plates, and nothing changes in the flow direction. This is Couette flow, named after Maurice Couette, who measured viscosity with rotating cylinders in the nineteenth century. In this lecture we solve for velocity, shear stress, temperature, and heat transfer. We will see why an insulated wall becomes hotter than the moving plate, why the gap width cancels out of the peak temperature rise, and how the result extends to high-speed compressible flow.

- **Notation:** Two infinite parallel plates separated by D. The lower plate is at rest, the upper plate moves in its own plane at speed U, and there is no pressure gradient along the gap. Velocity has only an x component depending only on y.
- **Why does this work?:** Couette flow is the simplest exact solution of the Navier–Stokes and energy equations with shear and heat transfer. It explains boundary-layer drag, why insulated walls heat up, and how heat transfer is tied to skin friction.

## [00:52] Sliding sheets, honey, and irreversible work  
`intuition` · 134 words · est. 54 s
*Concepts:* couette-flow-model, viscous-dissipation

Picture two sheets of paper with a thin layer of honey between them. The bottom sheet stays still, and the top sheet slides sideways at a steady speed. Honey touching the bottom stays at rest; honey touching the top moves with it; layers between slide past each other, faster as you go upward. Because honey is viscous, the top sheet feels a steady drag, and you must keep doing mechanical work. That work does not vanish. It stirs the molecules and warms the honey. In Couette flow the same three ingredients appear in their purest form: no slip at each plate, a constant velocity gradient across the gap, and a balance between mechanical work input and heat conducted to the walls. Once you accept those ideas, the formulas follow by integrating simple polynomials twice.

## [01:46] Momentum gives a linear profile and constant shear  
`rigor` · 184 words · est. 74 s
*Concepts:* linear-velocity-profile, couette-flow-model
*Visual equation:* `\frac{d^2u}{dy^2}=0,\qquad u(0)=0,\qquad u(D)=U,\qquad \frac{u}{U}=\frac{y}{D},\qquad \tau_w=\mu\frac{U}{D}`
*Interactive visual:* `InteractiveEquation`

Let us derive the velocity profile. The flow is steady and fully developed, so velocity depends only on the vertical coordinate y. The vertical and spanwise components are zero, and no quantity varies in the flow direction. With no pressure gradient, the x-momentum equation reduces to viscosity times the second derivative of u with respect to y equals zero. Since viscosity is nonzero, the second derivative is zero. Integrate once and the slope is constant. Integrate again and velocity is linear in y. At the lower plate, no-slip says u equals zero, so the constant term vanishes. At the upper plate the fluid moves with the plate, so u equals U and the slope is U divided by D. Hence u equals U times y over D. The shear rate is U over D everywhere, so by Newton's law of viscosity the shear stress is viscosity times U over D, the same on every plane parallel to the plates. Dividing by dynamic pressure one half rho U squared gives the skin-friction coefficient, two divided by the gap Reynolds number, rho U D over mu.

- **Proof:** The flow is steady, fully developed, and parallel, so streamwise derivatives vanish. With no pressure gradient the x-momentum equation reduces to viscosity times the second derivative of u equal to zero. Two integrations give a linear function, and the no-slip conditions fix both constants.
- **Notation:** u is streamwise velocity, y is height above the stationary plate, D is the gap, U is the speed of the moving plate, and mu is dynamic viscosity.

## [02:59] Exploring the velocity equation sliders  
`example` · 194 words · est. 78 s
*Concepts:* linear-velocity-profile, viscous-dissipation
*Interactive visual:* `InteractiveEquation`

Open the first interactive equation. Three sliders set the plate speed, the gap width in millimetres, and the viscosity in units of ten to the negative fifth pascal seconds, with density fixed to sea-level air. At the starting values, speed two metres per second, gap five millimetres, and viscosity one point seven eight nine times ten to the negative fifth, the readout gives a Reynolds number of six hundred eighty five, a velocity gradient of four hundred per second, a wall shear of seven point one five six millipascals, a skin-friction coefficient of two point nine two one times ten to the negative third, and a mechanical power per unit area of zero point zero one four three watts per square metre. Double the speed to four metres per second. Shear and wall shear double, power quadruples, the Reynolds number doubles, and skin friction halves. Reset, then halve the gap to two point five millimetres. Shear, wall shear, power, and skin friction all double, while the Reynolds number halves. The dimensional stress and the dimensionless coefficient move in opposite directions because one measures force per area and the other compares it with dynamic pressure.

- **Example:** At two metres per second, a five millimetre gap, and air viscosity one point seven eight nine times ten to the negative fifth pascal seconds, the Reynolds number is six hundred eighty five, the shear rate is four hundred per second, the wall shear is seven point one five six millipascals, skin friction is two point nine two one times ten to the negative third, and power per square metre is zero point zero one four three watts.
- **Why does this work?:** Doubling speed doubles shear and quadruples power per area, while the dimensionless coefficient halves because dynamic pressure grows with speed squared. Halving the gap doubles shear, power, and the coefficient while halving the Reynolds number.

## [04:17] Energy equation with viscous dissipation  
`rigor` · 200 words · est. 80 s
*Concepts:* viscous-dissipation, equal-wall-temperature-solution
*Visual equation:* `k\frac{d^2T}{dy^2}+\mu\left(\frac{U}{D}\right)^2=0,\qquad T(y)=T_0+(T_e-T_0)\frac{y}{D}+\frac{\mu U^2}{2k}\frac{y}{D}\left(1-\frac{y}{D}\right)`

Next comes temperature. Mechanical work per unit area supplied by the moving plate is shear stress times speed, viscosity times U squared over D. That energy is converted into internal energy by viscous dissipation. For parallel flow the dissipation per unit volume is viscosity times the square of the velocity gradient, and because the gradient is constant, dissipation is the same everywhere in the gap. The energy equation then says that conduction balances this uniform source. With constant conductivity, the second derivative of temperature with respect to y is negative and constant. Integrating twice gives a downward-opening parabola plus a linear term. The lower wall fixes the constant and the upper wall fixes the linear coefficient. The result is a straight line joining the wall temperatures plus a parabolic bulge that vanishes at both walls. The bulge is viscosity U squared over two k times y over D times one minus y over D. When the walls are at the same temperature, the peak occurs at the midplane and equals viscosity U squared over eight k, or Prandtl number times U squared over eight c p. The gap width D is absent from the normalized profile and from the peak.

- **Proof:** The velocity gradient is constant, so viscous friction generates internal energy at the constant rate mu U squared over D squared per unit volume. Conduction balances this source, so the second derivative of temperature is a negative constant. Two integrations give a downward-opening parabola plus a linear term fixed by the wall temperatures.
- **Notation:** k is thermal conductivity, T is temperature, T zero is the lower-wall temperature, T e is the upper-wall temperature, and c p is specific heat at constant pressure.

## [05:37] Inside the temperature interactive equation  
`example` · 266 words · est. 106 s
*Concepts:* equal-wall-temperature-solution, adiabatic-wall-temperature
*Visual equation:* `T_{\max}-T_w=\frac{\mu U^2}{8k}=\frac{\mathrm{Pr}\,U^2}{8c_p},\qquad T_{aw}=T_e+\mathrm{Pr}\frac{U^2}{2c_p}`
*Interactive visual:* `InteractiveEquation`

The second interactive equation displays the temperature profile. Sliders set speed, gap width, Prandtl number, wall temperature difference, and the chosen height ratio y over D. At the starting values, speed one hundred metres per second, gap five millimetres, Prandtl number zero point seven two, equal wall temperatures, and height ratio one half, the readout gives a mid-gap temperature and maximum of three hundred point eight nine six kelvin, three tenths of a kelvin above the wall. The adiabatic wall temperature is three hundred three point five eight three kelvin. Each wall receives eighteen point eight watts per square metre, and the total viscous power is thirty-seven point six watts per square metre, exactly the sum of the two wall fluxes. Now set the wall difference to twenty kelvin, making the upper plate hotter. The hottest point moves to the upper wall at three hundred twenty kelvin. The lower wall receives about one hundred twenty-four watts per square metre, and the upper-wall flux becomes negative, about minus eighty-six watts per square metre, meaning heat enters the fluid from the hotter plate. Their sum is still thirty-seven point six watts per square metre. Raise the Prandtl number to two: the temperature amplitude rises to about nine point nine five kelvin and each wall receives about fifty-two watts per square metre, because at fixed conductivity and specific heat a larger Prandtl number means larger viscosity. Raise speed to one hundred fifty metres per second and the amplitude grows from three point six to eight point one kelvin, with each wall flux rising to forty-two watts per square metre.

- **Example:** At one hundred metres per second, five millimetres, Prandtl number zero point seven two, equal wall temperatures, and height ratio one half, the mid-gap temperature is three hundred point eight nine six kelvin, the adiabatic wall temperature is three hundred three point five eight three kelvin, each wall receives eighteen point eight watts per square metre, and the viscous power is thirty-seven point six watts per square metre.
- **Why does this work?:** The two wall heat fluxes always sum to the mechanical power per unit area. Making one wall hotter tilts the parabola, moves the maximum toward or onto the hotter wall, and can make heat enter the fluid through that wall, while the sum of wall fluxes remains the viscous power.

## [07:23] A worked example at one hundred metres per second  
`example` · 298 words · est. 119 s
*Concepts:* linear-velocity-profile, equal-wall-temperature-solution, adiabatic-wall-temperature
*Visual equation:* `\mathrm{Re}_D\approx3.19\times10^4,\quad \tau_w=0.369\ \mathrm{Pa},\quad \Delta T_{\max}\approx0.879\ \mathrm{K},\quad T_{aw}-T_e\approx3.52\ \mathrm{K}`

Let us work a complete example. Air at three hundred kelvin fills a five millimetre gap. The lower plate is stationary and the upper plate moves at one hundred metres per second. Take density one point one seven seven, viscosity one point eight four six times ten to the negative fifth, conductivity zero point zero two six two four, and specific heat one thousand seven in SI units. The Prandtl number is viscosity times specific heat divided by conductivity, zero point seven zero eight. The Reynolds number based on gap width is density times speed times gap divided by viscosity, about thirty-two thousand. The velocity gradient is one hundred divided by zero point zero zero five, twenty thousand per second. Wall shear is viscosity times that gradient, zero point three six nine pascals, and skin friction is two over the Reynolds number, six point two seven times ten to the negative fifth. Mechanical power per unit area is wall shear times speed, thirty-six point nine watts per square metre. With both walls at three hundred kelvin, the maximum rise at mid-gap is viscosity U squared divided by eight conductivity, zero point eight seven nine kelvin, and each wall carries away half the power, eighteen point five watts per square metre. Insulate the lower wall and keep the upper wall at three hundred kelvin. The lower wall reaches the adiabatic temperature, three hundred plus Prandtl number times U squared over two specific heat, three hundred three point five two kelvin. The stagnation rise is U squared over two specific heat, four point nine seven kelvin, and the ratio three point five two over four point nine seven is zero point seven zero eight, the Prandtl number. That confirms the recovery factor for incompressible Couette flow equals the Prandtl number.

- **Example:** Air at three hundred kelvin with density one point one seven seven, viscosity one point eight four six times ten to the negative fifth, conductivity zero point zero two six two four, and specific heat one thousand seven. For a five millimetre gap and one hundred metres per second, Prandtl number is zero point seven zero eight, Reynolds number is about thirty-two thousand, wall shear is zero point three six nine pascals, and mechanical power per area is thirty-six point nine watts per square metre.
- **Notation:** The skin-friction coefficient is six point two seven times ten to the negative fifth. With equal wall temperatures the mid-gap rise is zero point eight seven nine kelvin. With an insulated lower wall the rise above the upper wall is three point five two kelvin, and the ratio of that rise to the stagnation temperature rise is the Prandtl number.

## [09:22] An insulated wall is not at the moving plate temperature  
`misconception` · 189 words · est. 76 s
*Concepts:* adiabatic-wall-temperature, recovery-factor

A common mistake is thinking that an insulated wall must be at the temperature of the moving plate. The reasoning sounds plausible: no heat crosses the insulated wall, so surely nothing can make it hotter. That confuses zero heat flux with zero temperature difference. An adiabatic boundary condition sets the normal derivative of temperature to zero. In Couette flow, dissipation generates heat everywhere in the gap. If the lower wall is insulated, none of that heat leaves through it, so all of it must conduct to the upper wall. To drive that flux upward, the lower wall must be hotter than the upper wall. The profile is a parabola with its vertex on the insulated wall, and the excess there is the Prandtl number times U squared over two c p. At one hundred metres per second in air that is about three point five kelvin. The rise scales with speed squared, so at six hundred metres per second it is thirty-six times larger, about one hundred twenty-seven kelvin, if constant properties are extrapolated. Insulation does not remove viscous heating; it concentrates the temperature rise on the insulated surface.

- **Why does this work?:** An adiabatic condition says the normal temperature gradient is zero, not that the wall matches a neighbouring temperature. Dissipation generates heat throughout the gap, so with one wall insulated all of it must flow out through the other wall, forcing the insulated wall to be hotter.
- **Example:** For air near room temperature at one hundred metres per second, the insulated wall sits about three point five kelvin above the moving wall. At six hundred metres per second, constant-property theory gives about one hundred twenty-seven kelvin above.

## [10:38] Recovery factor and the Reynolds analogy  
`rigor` · 221 words · est. 88 s
*Concepts:* adiabatic-wall-temperature, reynolds-analogy-couette, recovery-factor
*Visual equation:* `r=\frac{T_{aw}-T_e}{U^2/(2c_p)}=\mathrm{Pr},\qquad q_w=\frac{\tau_w U}{2},\qquad \mathrm{St}=\frac{C_f}{2\,\mathrm{Pr}}`

The recovery factor is the adiabatic wall temperature rise divided by the kinetic temperature U squared over two c p. For incompressible constant-property Couette flow it equals the Prandtl number, so air recovers roughly seventy percent of the stagnation temperature rise. Laminar flat-plate layers have a recovery factor near the square root of Prandtl number, about zero point eight four, turbulent layers near the cube root, about zero point eight nine, and Couette flow gives the Prandtl number itself. Now connect heat to friction. With equal wall temperatures the heat flux into each wall is viscosity U squared over two D, exactly wall shear times U divided by two. Half the mechanical power goes into each wall, independent of conductivity. Define a heat-transfer coefficient using the adiabatic wall temperature as the driving temperature, and a Stanton number as that coefficient divided by density times specific heat times speed. Substituting gives Stanton number equals conductivity over D, divided by density c p U, which simplifies to skin-friction coefficient divided by two times Prandtl number. When Prandtl number is one, Stanton number equals half the skin-friction coefficient. That is the Reynolds analogy: the same molecular motion transports momentum and heat, so drag and heat transfer are proportional. In Couette flow the analogy is exact, and we can see every factor that produces it.

- **Proof:** With equal wall temperatures the wall heat flux is conductivity times the temperature-gradient magnitude at the wall, which equals viscosity U squared over two D. The mechanical power per area is viscosity U squared over D, so each wall receives half. Dividing this flux by the recovery temperature difference gives a heat-transfer coefficient equal to conductivity over gap width.
- **Notation:** The recovery factor r compares the adiabatic wall temperature rise with the stagnation temperature rise U squared over two c p. The Stanton number St is the heat-transfer coefficient divided by density times specific heat times speed.

## [12:06] Compressible Couette flow and modern uses  
`research` · 267 words · est. 107 s
*Concepts:* compressible-couette-flow, reynolds-analogy-couette
*Visual equation:* `\frac{T}{T_e}=\frac{T_w}{T_e}+\left(1-\frac{T_w}{T_e}+\frac{\gamma-1}{2}M_e^2\right)\frac{u}{U}-\frac{\gamma-1}{2}M_e^2\left(\frac{u}{U}\right)^2`

At high plate speeds the constant-property picture breaks down. Kinetic heating makes the temperature change a large fraction of the absolute temperature, so density, viscosity, and conductivity vary across the gap. Continuity forces the product of density and velocity to be constant, while constant shear stress forces viscosity times velocity gradient to be constant. If viscosity rises with temperature, the gradient must fall where the fluid is hot, so the velocity profile curves even though the plates are parallel and there is no pressure gradient. When the Prandtl number is one and specific heat is constant, momentum and energy combine to eliminate the vertical coordinate, giving the Crocco–Busemann relation: temperature is a quadratic function of velocity with coefficients set by the wall temperatures and Mach number. For an insulated wall at Prandtl number one the wall reaches the stagnation temperature and total temperature is constant across the layer, so the gas is hottest at the stationary wall. For other Prandtl numbers the momentum and energy equations are solved numerically. The shooting method guesses the unknown wall temperature or gradient, integrates the coupled equations across the gap, and adjusts until the boundary condition is met. A time-dependent finite-difference method starts from a guess and marches forward until steady state. Couette flow also describes the oil film in a journal bearing, where shear sets torque and dissipation heats the oil; the narrow-gap limit of a concentric-cylinder rheometer; and plane Couette flow as a famous test case in transition research, where the laminar solution is linearly stable at every Reynolds number yet finite disturbances trigger turbulence at large Reynolds numbers.

- **Why does this work?:** At high speed, temperature changes alter density and viscosity. Continuity and constant shear stress then force the velocity gradient to vary with height, bending the velocity profile even without a pressure gradient. For Prandtl number one, the Crocco–Busemann relation gives temperature as a quadratic function of velocity.
- **applications:** Couette shear sets friction torque and viscous heating in journal bearings and seals. Concentric-cylinder Couette rheometers measure viscosity from torque. Compressible Couette flow verifies compressible Navier–Stokes codes and serves as a test case for transition studies.

## [13:53] Active recall: velocity, shear, and skin friction  
`recall` · 43 words · est. 17 s
*Concepts:* linear-velocity-profile, couette-flow-model

**Question:** Active recall. State the Couette velocity profile, the wall shear stress, the skin-friction coefficient in terms of the gap Reynolds number, and the mechanical power per unit area. Then explain how wall shear changes if the gap is halved at fixed plate speed.

*Model answer (revealed after the thinking pause):* The velocity profile is u over U equals y over D, from zero at the stationary plate to U at the moving plate. The shear rate is U over D, so wall shear is viscosity times U over D, constant across the gap. The skin-friction coefficient is two divided by the gap Reynolds number rho U D over mu, and mechanical power per unit area is shear times U, or viscosity times U squared over D. Halving the gap doubles the velocity gradient, wall shear, power per unit area, and skin-friction coefficient, while the gap Reynolds number halves.

## [14:10] Answer: a constant gradient fixes everything mechanical  
`recall` · 134 words · est. 54 s
*Concepts:* linear-velocity-profile, couette-flow-model

The velocity profile is linear, u over U equals y over D, because the momentum equation makes the second derivative of velocity zero and no-slip fixes the endpoints. The shear rate is therefore U over D everywhere, and Newton's law gives wall shear stress equal to viscosity times U over D. Dividing by one half rho U squared gives skin-friction coefficient two divided by the gap Reynolds number, rho U D over mu. Mechanical power per unit area is shear stress times speed, viscosity times U squared over D. Halving the gap doubles the gradient and the shear stress, doubles the power per area and the skin-friction coefficient, and halves the gap Reynolds number. The coefficient rises even though speed is unchanged because the gap appears in both the shear and the Reynolds number.

## [15:04] Active recall: temperature, adiabatic wall, and analogy  
`recall` · 36 words · est. 14 s
*Concepts:* equal-wall-temperature-solution, adiabatic-wall-temperature, reynolds-analogy-couette

**Question:** Active recall. Compare the temperature profile for equal wall temperatures with the profile when the lower wall is insulated. Give the peak rise, adiabatic wall temperature, recovery factor, and Reynolds analogy result for equal wall temperatures.

*Model answer (revealed after the thinking pause):* With equal wall temperatures the profile is a linear wall-temperature line plus a parabolic bulge proportional to y over D times one minus y over D. The maximum midplane rise is viscosity U squared over eight conductivity, which equals Prandtl number times U squared over eight c p and is independent of gap width. With the lower wall insulated and the upper wall at T e, the parabola has its vertex at the lower wall and the adiabatic wall temperature is T e plus Prandtl number times U squared over two c p. The recovery factor is the Prandtl number. With equal wall temperatures each wall receives half the mechanical power, so wall heat flux is wall shear times U over two, and the Stanton number based on recovery temperature is skin-friction coefficient divided by two times Prandtl number, becoming one half of skin friction when Prandtl number is one.

## [15:18] Answer: generation balanced by conduction  
`recall` · 189 words · est. 76 s
*Concepts:* equal-wall-temperature-solution, adiabatic-wall-temperature, reynolds-analogy-couette

The energy equation balances a uniform heat source against conduction, so the second derivative of temperature is a negative constant and the profile is a parabola plus a linear term. With equal wall temperatures the parabola is symmetric and peaks at the midplane by viscosity U squared over eight conductivity, or Prandtl number times U squared over eight c p. The gap width cancels because thinner gaps generate more heat per unit volume but conduct it over a shorter distance. With the lower wall insulated, the gradient vanishes there, so the vertex sits on the lower wall and its temperature is the upper-wall temperature plus Prandtl number times U squared over two c p. The recovery factor, that rise divided by U squared over two c p, is the Prandtl number. With equal walls, symmetry sends half the generated heat through each wall, so each flux is wall shear times U over two. Converting to a Stanton number using the adiabatic wall temperature difference gives skin friction divided by two times Prandtl number. At Prandtl number one this is the Reynolds analogy, Stanton number equals half the skin-friction coefficient.

## [16:34] Synthesis: from linear velocity to heat transfer  
`synthesis` · 250 words · est. 100 s
*Concepts:* couette-flow-model, linear-velocity-profile, viscous-dissipation, equal-wall-temperature-solution, adiabatic-wall-temperature, reynolds-analogy-couette, compressible-couette-flow
*Visual equation:* `\frac{u}{U}=\frac{y}{D},\quad \tau_w=\mu\frac{U}{D},\quad C_f=\frac{2}{\mathrm{Re}_D},\quad T(y)=T_0+(T_e-T_0)\frac{y}{D}+\frac{\mathrm{Pr}\,U^2}{2c_p}\frac{y}{D}\left(1-\frac{y}{D}\right)`

Let us gather the chapter. Couette flow is steady laminar flow between infinite parallel plates with one plate moving and no pressure gradient. The momentum equation gives a zero second derivative, no-slip gives the linear profile u over U equals y over D, and shear stress viscosity times U over D is constant. Skin friction is two divided by the gap Reynolds number, and mechanical power per area is shear times speed. That power becomes uniform viscous dissipation. The energy equation balances this source against conduction and gives a parabolic bulge on the line between wall temperatures, with peak viscosity U squared over eight conductivity, independent of gap width. Insulating one wall moves the parabola vertex to that wall and yields an adiabatic wall temperature exceeding the moving wall by Prandtl number times U squared over two c p. The recovery factor is the Prandtl number, and the Reynolds analogy links wall heat flux to wall shear: with equal wall temperatures each wall receives half the generated heat, and Stanton number based on recovery temperature is skin friction divided by two times Prandtl number, becoming half the skin friction when Prandtl number is one. At high speed, variable properties bend the velocity profile and couple the equations, with Crocco–Busemann as the Prandtl-number-one benchmark. Everything here used constant properties and infinite plates. The next chapters let the viscous layer grow along a surface and respond to a pressure gradient, turning these local balances into drag and heating predictions for real bodies.

- **Prerequisites:** Make sure you can derive the linear profile, compute shear and power per area, solve the energy equation for fixed wall temperatures, derive the adiabatic wall temperature and recovery factor, and state the Reynolds analogy with its Prandtl number condition.
- **Why does this work?:** Couette flow shows how no-slip, constant shear, and uniform dissipation produce closed-form results that carry into boundary layers: drag scales with viscosity and velocity gradient, and heat transfer is tied to the same transport that creates skin friction.
