# Turbulent Boundary Layers: Flat-Plate Laws, Velocity Profiles, and Models

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `turbulent-boundary-layers`  
**Chapter:** `turbulent-boundary-layers`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 1962 · **Estimated narration time:** 13 min at 150 wpm

> A lecture on Chapter 19 of Anderson's Fundamentals of Aerodynamics: turbulent flat-plate skin friction and thickness, power-law and log-law velocity profiles, reference-temperature corrections for compressible flow, turbulence modeling, and the prediction of airfoil drag.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why turbulence changes the flat-plate problem  
`opening` · 124 words · est. 50 s
*Concepts:* turbulent-boundary-layers, boundary-layers, aerodynamics
*Interactive visual:* `AerodynamicsExplorer`

Consider uniform air moving over a smooth flat plate aligned with the stream. Near the leading edge the boundary layer is laminar. Downstream of a transition region it becomes turbulent, and the character of the flow changes dramatically. In this chapter we learn how to estimate turbulent skin friction and boundary-layer thickness on a flat plate, how the turbulent velocity profile is described by a power law and by the logarithmic law of the wall, how compressibility is handled with a reference temperature, and how turbulence models are used when the geometry is too complex for a formula. Along the way we will use two live calculators and an interactive boundary-layer explorer so that each formula is tied to numbers you can change yourself.

- **Why does this work?:** A laminar boundary layer is smooth and orderly. A turbulent boundary layer mixes momentum across the layer, raising skin friction and thickening the layer, yet it resists separation better. Designers must predict both behaviours.
- **Notation:** Re sub x is the Reynolds number based on distance x from the leading edge. Delta is boundary-layer thickness. c sub f is the local skin-friction coefficient and C sub f is the average over a plate of length L.

## [00:49] A fuller profile means more wall drag  
`intuition` · 149 words · est. 60 s
*Concepts:* power-law-velocity-profile, turbulent-flat-plate-scaling

Picture a laminar boundary layer as a slow ramp of velocity rising from zero at the wall to the free-stream value over a long distance. Now picture a turbulent boundary layer as a steep climb followed by a long plateau. The plateau is the fuller profile: fluid only a short distance from the wall is already moving close to the free-stream speed. That is good for resisting an adverse pressure gradient, because the slow fluid near the wall is not as sluggish. But the steep climb at the wall means a large velocity gradient where viscosity acts, so the wall pulls harder on the fluid. Turbulence buys attachment with skin friction. At a Reynolds number of ten million the local turbulent skin-friction coefficient is more than eleven times the laminar value, and the layer is nearly ten times thicker. Those two facts set the agenda for the whole chapter.

- **Example:** At a Reynolds number of ten million, the turbulent local skin-friction coefficient is about 0.00236, while the laminar value is about 0.00021. The turbulent layer is also roughly nine times thicker than the laminar layer at the same station.
- **Why does this work?:** Turbulent eddies carry high-momentum fluid down toward the wall. That makes the velocity profile fuller near the wall, but it also creates a steeper velocity gradient right at the surface, so the wall shear stress rises.

## [01:49] Power-law profile and flat-plate laws  
`rigor` · 160 words · est. 64 s
*Concepts:* turbulent-flat-plate-scaling, power-law-velocity-profile
*Visual equation:* `c_f=\frac{0.0592}{Re_x^{1/5}},\qquad C_f=\frac{0.074}{Re^{1/5}},\qquad \delta=\frac{0.37\,x}{Re_x^{1/5}}`

The standard turbulent flat-plate results are local skin friction equals 0.0592 divided by the Reynolds number based on x to the one-fifth power; average skin friction over a plate of length L equals 0.074 divided by the Reynolds number based on L to the one-fifth power; and boundary-layer thickness equals 0.37 times x divided by the Reynolds number based on x to the one-fifth power. These fits describe smooth attached flow with modest pressure gradients. Where do the exponents come from? Take the one-seventh power-law profile, u over U equals y over delta to the one-seventh power. Integrating the momentum defect gives momentum thickness equal to seven seventy-seconds of delta. The momentum integral equation then balances the streamwise growth of momentum thickness against wall shear, and a standard turbulent wall-shear closure supplies the rest. The arithmetic produces exponents of one-fifth and four-fifths. The exact coefficients are calibrated against experiment, which is why the quoted numbers are 0.0592, 0.074, and 0.37.

- **Proof:** Assume a one-seventh power-law velocity profile and a wall-shear closure proportional to the one-quarter power of the inverse Reynolds number based on thickness. Insert both into the momentum integral equation, integrate delta from the leading edge, and solve for thickness and skin friction.
- **Notation:** The one-fifth power in these correlations is much weaker than the one-half power of laminar Blasius flow. That means turbulent skin friction decreases slowly as Reynolds number grows.

## [02:53] The law of the wall  
`rigor` · 172 words · est. 69 s
*Concepts:* law-of-the-wall, power-law-velocity-profile
*Visual equation:* `u^+=\frac{1}{\kappa}\ln y^+ + B,\qquad u_\tau=\sqrt{\frac{\tau_w}{\rho}},\qquad y^+=\frac{y u_\tau}{\nu}`

The one-seventh power law describes the outer part of the layer, but it has an infinite slope at the wall, so it cannot give the wall shear stress. A more physical inner description uses the law of the wall. Define friction velocity as the square root of wall shear stress divided by density, and wall distance in viscous units as y times friction velocity divided by kinematic viscosity. In the constant-stress layer near the wall, Prandtl mixing-length reasoning gives a velocity gradient proportional to friction velocity divided by kappa times y. Integrating gives velocity over friction velocity equals one over kappa times the natural logarithm of y plus, plus a constant B. For a smooth wall kappa is about 0.4 and B is about 5.0. This log law applies roughly between y plus of thirty and a few hundred, above the viscous sublayer and buffer layer and below the outer wake. Right at the wall the viscous sublayer has velocity proportional to y plus, and the log law does not apply there.

- **Notation:** Friction velocity u tau is the square root of wall shear stress divided by density. Wall distance in viscous units is y plus equals y times u tau divided by nu. The constants for a smooth wall are kappa about 0.4 and B about 5.
- **Proof:** Model turbulent shear stress with a mixing length proportional to distance from the wall. In the constant-stress inner layer the stress equals the wall stress, so the velocity gradient is u tau divided by kappa times y. Integrating produces the logarithm.

## [04:02] Inside the boundary-layer explorer  
`example` · 165 words · est. 66 s
*Concepts:* turbulent-flat-plate-scaling
*Interactive visual:* `AerodynamicsExplorer`

Let us inspect the boundary-layer tab of the aerodynamics explorer. Keep the speed at its default of forty metres per second and the distance along the plate at three metres. The readout reports a Reynolds number of 8.21 million, a laminar thickness of 5.23 millimetres, a turbulent thickness of 45.96 millimetres, and average skin-friction coefficients of about 0.00046 laminar and 0.00306 turbulent. The turbulent layer is nearly nine times thicker and its integrated friction coefficient is about 6.6 times larger. Now raise the speed to eighty metres per second at the same distance. The Reynolds number doubles, both layers become thinner, and the ratio of turbulent to laminar thickness grows because the laminar layer shrinks faster. Then move the distance slider to ten metres and watch the turbulent layer grow almost linearly while its coefficient falls slowly. Compare the 45.96 millimetres at forty metres per second and three metres with the second calculator on the page; the numbers agree because both use the same formulas.

- **Example:** With speed 40 metres per second and distance 3 metres, the Reynolds number is 8.21 million, the laminar thickness is 5.23 millimetres, the turbulent thickness is 45.96 millimetres, and the turbulent average skin-friction coefficient is about 0.00306.
- **Why does this work?:** The blue shaded layer is the laminar thickness and the dashed red layer is the turbulent thickness, both scaled to the frame. Changing speed or distance updates both.

## [05:08] Worked example: drag on a flat plate  
`example` · 162 words · est. 65 s
*Concepts:* turbulent-flat-plate-scaling, airfoil-drag-prediction
*Visual equation:* `C_f=\frac{0.074}{Re_L^{1/5}}-\frac{1700}{Re_L}`

Here is a worked example. A smooth flat plate two metres long and one metre wide sits in sea-level air moving at fifty metres per second. The kinematic viscosity is 1.4607 times ten to the minus five square metres per second, so the plate Reynolds number is 6.85 million. The dynamic pressure is fifteen hundred thirty-one pascals. If the whole plate were turbulent from the leading edge, the average coefficient would be 0.003178. But transition is assumed at a Reynolds number of five hundred thousand, so we subtract 1700 divided by the plate Reynolds number, obtaining 0.002930. The drag on one side is the coefficient times dynamic pressure times length times width, about 8.97 newtons. Both sides together give about 17.9 newtons. Without the transition correction we would have predicted 19.5 newtons, nearly eight percent too high. Note how small the boundary layer is at the trailing edge: the thickness formula gives 31.8 millimetres, only about 1.6 percent of the plate length.

- **Example:** A plate two metres long and one metre wide at fifty metres per second has a Reynolds number of 6.85 million. The fully turbulent average coefficient is 0.003178; the transition correction lowers it to 0.002930. Total drag on both sides is about seventeen point nine newtons.
- **Why does this work?:** The transition correction removes the excess drag that the fully turbulent formula would attribute to the laminar leading portion of the plate.

## [06:12] Reference temperature for compressible turbulent flow  
`rigor` · 169 words · est. 68 s
*Concepts:* reference-temperature-method
*Visual equation:* `T^*=T_e\left[1+0.032M_e^2+0.58\left(\frac{T_w}{T_e}-1\right)\right],\qquad c_f=\frac{0.0592}{(Re_x^*)^{1/5}}`

At high Mach numbers viscous dissipation heats the boundary layer. Density and viscosity then vary across the layer, and the incompressible formulas cannot be used directly. The reference-temperature method keeps the algebra simple. First build a representative temperature T star that blends the edge temperature and the wall temperature. The Eckert form is T star divided by edge temperature equals one, plus 0.032 times edge Mach number squared, plus 0.58 times the quantity wall temperature over edge temperature minus one. At Mach two with an adiabatic wall, the wall temperature is about 1.72 times the edge temperature, and the reference temperature comes out near 1.55 times the edge value. Next evaluate density and viscosity at T star, using the edge pressure, and form a reference Reynolds number. Finally apply the incompressible turbulent formulas with that reference Reynolds number. The Meador-Smart method recalibrates the reference temperature specifically for turbulent flow, improving accuracy at high Mach numbers and large temperature differences. Both methods are attached-flow estimates; neither predicts separation or transition.

- **Notation:** T star is a weighted reference temperature between the edge temperature T sub e and the wall temperature T sub w. Density and viscosity are evaluated at T star and assembled into a reference Reynolds number.
- **Example:** At Mach 2 with an adiabatic wall, the wall temperature is about 1.72 times the edge temperature. The reference temperature formula gives T star about 1.55 times the edge temperature.

## [07:20] Turbulence raises skin friction but delays separation  
`misconception` · 164 words · est. 66 s
*Concepts:* turbulent-flat-plate-scaling, turbulent-boundary-layers

A common misconception says that a turbulent boundary layer has lower skin friction because its fuller profile mixes momentum toward the wall and makes the flow more energetic. The first half of that sentence is right and the conclusion is wrong. A fuller profile means fluid near the wall moves faster for the same external speed, and because the velocity must still fall to zero at the wall over a thinner distance, the near-wall gradient is steeper. Since wall shear stress is viscosity times the velocity gradient at the wall, the shear stress increases. At a Reynolds number of ten million the smooth-wall turbulent local coefficient is 0.00236, more than eleven times the laminar 0.00021. Turbulence does help the layer resist an adverse pressure gradient, because momentum is mixed down toward the wall and separation is delayed. That is why turbulent layers are used on golf balls and why laminar-flow airfoils are so sensitive to surface roughness. But the skin friction itself is larger.

- **Why does this work?:** A full profile near the wall means a steep near-wall velocity gradient, not a gentle one. Wall shear stress is viscosity times that gradient, so it rises.
- **Example:** At a Reynolds number of ten million, turbulent local skin friction is 0.00236 while the laminar value is 0.00021. Higher momentum near the wall also helps the layer survive an adverse pressure gradient without separating.

## [08:26] Turbulence models and computational drag prediction  
`research` · 165 words · est. 66 s
*Concepts:* turbulence-modeling, airfoil-drag-prediction

The flat-plate formulas are correlations, not solutions of the Navier-Stokes equations. When the flow has pressure gradients or separation, engineers solve the Reynolds-averaged equations and need a turbulence model. The Baldwin-Lomax model is algebraic. It uses a damped mixing length in the inner layer and a wake-based eddy viscosity in the outer layer, switching where the two agree. It is cheap and works on attached zero-pressure-gradient layers, because that is where it was calibrated. Transport models such as Spalart-Allmaras or k-omega shear-stress transport solve additional equations and perform better on separated flows. Large-eddy simulation resolves the large eddies and models the small ones; direct numerical simulation resolves all scales at a cost that limits it to modest Reynolds numbers. For an airfoil, a flat-plate estimate gives a first guess at skin-friction drag using wetted area and dynamic pressure, but pressure drag, transition, and separation can dominate near stall. Modern research embeds machine-learning closures inside RANS or large-eddy solvers, with stability and generalization as open problems.

- **Why does this work?:** Reynolds averaging introduces unknown Reynolds stresses. Turbulence models approximate them, so a converged computation can still carry modeling error.
- **Prerequisites:** The Baldwin-Lomax model is algebraic and cheap. Spalart-Allmaras and two-equation models solve transport equations. Large-eddy and direct numerical simulation resolve progressively more turbulence at much higher cost.

## [09:32] Active recall: flat-plate laws  
`recall` · 27 words · est. 11 s
*Concepts:* turbulent-flat-plate-scaling

**Question:** Active recall. State the turbulent flat-plate formulas for local skin friction, average skin friction, and boundary-layer thickness. How do their Reynolds-number exponents compare with the laminar ones?

*Model answer (revealed after the thinking pause):* Local skin friction equals 0.0592 divided by Reynolds number based on x to the one-fifth power. Average skin friction equals 0.074 divided by Reynolds number based on plate length to the one-fifth power. Thickness equals 0.37 times x divided by Reynolds number based on x to the one-fifth power. Laminar formulas use the one-half power for skin friction and thickness, so turbulent coefficients fall more slowly with increasing Reynolds number.

## [09:42] Answer: one-fifth power laws  
`recall` · 135 words · est. 54 s
*Concepts:* turbulent-flat-plate-scaling

For smooth turbulent flat-plate flow with zero pressure gradient, the local skin-friction coefficient is 0.0592 divided by the Reynolds number based on x, raised to the one-fifth power. The average coefficient over a plate of length L is 0.074 divided by the plate Reynolds number raised to the one-fifth power. The boundary-layer thickness is 0.37 times x divided by the Reynolds number based on x raised to the one-fifth power. For comparison, the laminar Blasius results use the square root of the Reynolds number, which is the one-half power. Turbulent friction falls more slowly as Reynolds number increases, and the boundary layer is much thicker at the same Reynolds number. If transition is assumed at a Reynolds number of five hundred thousand, subtract 1700 divided by the plate Reynolds number from the average turbulent coefficient.

## [10:36] Active recall: law of the wall  
`recall` · 31 words · est. 12 s
*Concepts:* law-of-the-wall, power-law-velocity-profile

**Question:** Active recall. Define friction velocity and wall distance in viscous units, state the logarithmic law of the wall, and explain why the one-seventh power law cannot give the wall shear stress.

*Model answer (revealed after the thinking pause):* Friction velocity is the square root of wall shear stress divided by density. Wall distance in viscous units is y times friction velocity divided by kinematic viscosity. The log law says velocity divided by friction velocity equals one over kappa times the natural logarithm of that distance, plus B. The power law has infinite slope at the wall, so viscosity times its wall derivative is infinite and cannot give wall shear.

## [10:49] Answer: inner scaling and the wall slope  
`recall` · 169 words · est. 68 s
*Concepts:* law-of-the-wall, power-law-velocity-profile

Friction velocity is the square root of wall shear stress divided by density. It converts the wall stress into a velocity scale. Wall distance in viscous units is y times friction velocity divided by kinematic viscosity, and velocity in wall units is velocity divided by friction velocity. In the constant-stress inner layer the mean velocity satisfies velocity over friction velocity equals one over kappa times the natural logarithm of y plus, plus B, with kappa about 0.4 and B about 5.0 for a smooth wall. The law holds in the log layer, above the viscous sublayer and buffer layer and below the outer wake. The one-seventh power law has velocity proportional to y to the one-seventh, so its derivative is proportional to y to the minus six-sevenths, which diverges at the wall. Multiplying an infinite slope by viscosity gives infinite shear stress, so the power law cannot supply the wall boundary condition. A separate closure is needed, and the log law matches the wall layer to the outer flow.

## [11:56] Synthesis: from correlations to models  
`synthesis` · 170 words · est. 68 s
*Concepts:* turbulent-flat-plate-scaling, law-of-the-wall, reference-temperature-method, turbulence-modeling
*Visual equation:* `c_f=\frac{0.0592}{Re_x^{1/5}},\quad \delta=\frac{0.37x}{Re_x^{1/5}},\quad u^+=\frac{1}{\kappa}\ln y^+ + B`

Turbulent boundary layers are thicker and far more dissipative than laminar layers at the same Reynolds number, yet their fuller profiles make them more resistant to separation. On a smooth flat plate the local skin-friction coefficient is 0.0592 over Reynolds number to the one-fifth, the average is 0.074 over Reynolds number to the one-fifth, and the thickness is 0.37 x over Reynolds number to the one-fifth, with a transition correction when needed. The one-seventh power law gives momentum thickness equal to seven seventy-seconds of delta and a convenient route to those scaling laws, but its infinite wall slope means wall shear must come from a separate closure. The log law supplies inner scaling through friction velocity, y plus, kappa and B. Compressibility is handled approximately by evaluating properties at a reference temperature, and real airfoils are handled by solving averaged Navier-Stokes equations with a turbulence model. In the next chapter we look at those computational solutions for steps, airfoils, wings, and shock interactions, where the modeling choices meet real geometries.

- **Prerequisites:** Before moving on, be able to compare laminar and turbulent flat-plate formulas, derive thickness from the momentum integral, use friction velocity and wall units, and explain what a reference temperature or a turbulence model does.
- **Why does this work?:** The power laws package the momentum integral and data. The log law describes the inner layer. Reference-temperature methods extend the formulas to compressible attached flow, and turbulence models extend them to arbitrary geometries.
