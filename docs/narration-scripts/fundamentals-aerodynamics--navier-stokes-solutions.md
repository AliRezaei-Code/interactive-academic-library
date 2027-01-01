# Navier-Stokes Solutions: Channel, Pipe, Stagnation Point, and Complex Flows

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `navier-stokes-solutions`  
**Chapter:** `navier-stokes-solutions`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2446 · **Estimated narration time:** 16 min at 150 wpm

> A lecture on Chapter 20 of Anderson's Fundamentals of Aerodynamics: exact laminar solutions for plane channel and circular pipe flow, the Hiemenz stagnation-point similarity solution and its saddle outer field, and the turbulence-modeling and accuracy issues raised by separated and interacting flows.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] When the Navier-Stokes equations can be solved by hand  
`opening` · 131 words · est. 52 s
*Concepts:* aerodynamics, incompressible-flow, boundary-layers

The Navier-Stokes equations are compact but stubborn. They are nonlinear, they couple velocity and pressure, and they contain motion across a huge range of scales once the Reynolds number is large. Exact solutions exist only in special geometries where symmetry annihilates the convective term or a similarity ansatz reduces the problem to ordinary differential equations. This chapter examines several of those exact solutions: pressure-driven flow between parallel plates, pressure-driven flow in a circular pipe, and stagnation-point flow against a wall. Each one teaches something about how viscosity and pressure cooperate. We then turn to the separated and interacting flows discussed in the chapter, including a rearward-facing step, a shock meeting a boundary layer, and a complete airplane, and ask why turbulence models remain necessary even though the governing equations are exact.

- **Why does this work?:** The Navier-Stokes equations are nonlinear partial differential equations. Exact solutions exist when symmetry removes the nonlinearity or a similarity ansatz reduces it to an ordinary differential equation. Real aircraft need numerical solutions and turbulence models.
- **Notation:** The incompressible equations are continuity, divergence of velocity equals zero, and momentum balance with pressure gradient and viscous diffusion terms.

## [00:52] Pressure pushes, viscosity drags  
`intuition` · 157 words · est. 63 s
*Concepts:* poiseuille-channel-flow, hagen-poiseuille-pipe-flow

Imagine pushing a wide sheet of fluid through a narrow slot between two fixed plates. Pressure pushes every layer forward. The walls hold the outer layers still, and viscosity transmits that drag inward. Once the flow is fully developed, the velocity at each point no longer changes as the fluid travels downstream, so each bit of fluid keeps the same speed and there is no convective acceleration. The exact balance is between the pressure gradient and viscous diffusion. The result is a parabola with zero velocity at both walls and a maximum on the centerline. Decrease the gap and the same pressure gradient produces a much smaller flow, because the viscous drag from the walls reaches the whole layer. In a circular pipe the story is the same, but the cylindrical geometry changes the constants: the mean velocity is half the maximum instead of two-thirds, and the flow rate depends on the fourth power of the radius.

- **Why does this work?:** In a fully developed channel or pipe the velocity profile never changes along the flow direction, so a fluid parcel keeps the same speed and the convective acceleration vanishes. The only balance left is pressure pushing and viscous stress dragging.
- **Example:** In a plane channel the mean velocity is two-thirds of the centerline maximum. In a circular pipe the mean is one-half of the centerline maximum because the geometry is axisymmetric.

## [01:55] Plane Poiseuille flow from the equations  
`rigor` · 208 words · est. 83 s
*Concepts:* poiseuille-channel-flow, navier-stokes-equations
*Visual equation:* `u(y)=\frac{G}{2\mu}(h^2-y^2),\qquad \bar u=\frac{Gh^2}{3\mu},\qquad \frac{Q}{b}=\frac{2Gh^3}{3\mu},\qquad \tau_w=Gh`

Let us derive the channel profile. For steady flow between plates at y equals plus h and minus h, fully developed means the axial velocity u depends only on y and the transverse velocity v vanishes. Continuity is then satisfied automatically. In the x-momentum equation every convective term vanishes because u does not change with x and v is zero. The axial viscous term also vanishes because u does not depend on x. What remains is zero equals minus dp over dx plus mu times the second derivative of u with respect to y. The left side depends only on x and the right side only on y, so both must equal a constant. With G defined as minus dp over dx, the equation is mu times u double prime equals minus G. Integrating twice gives a parabola, symmetry sets the linear term to zero, and no-slip at the walls gives u of y equals G over two mu times the quantity h squared minus y squared. The centerline maximum is G h squared over two mu. The mean velocity is two-thirds of the maximum, and the volume flow rate per unit width is two G h cubed over three mu. The wall shear stress is G h.

- **Proof:** For steady fully developed flow, the velocity u depends only on y and the transverse velocity v is zero. Continuity then gives du over dx equals zero. The x-momentum equation reduces to zero equals minus dp over dx plus mu times the second derivative of u with respect to y. Symmetry kills the linear term and no-slip at y equals plus or minus h fixes the constant.
- **Notation:** G equals minus dp over dx. The plates sit at y equals plus h and minus h. The flow rate per unit width is denoted Q over b.

## [03:18] Hagen-Poiseuille pipe flow and its fourth-power law  
`rigor` · 199 words · est. 80 s
*Concepts:* hagen-poiseuille-pipe-flow
*Visual equation:* `u(r)=\frac{G}{4\mu}(R^2-r^2),\qquad Q=\frac{\pi G R^4}{8\mu},\qquad \bar u=\frac{u_{\max}}{2},\qquad \tau_w=\frac{GR}{2}`

In a circular pipe the axial momentum balance is zero equals minus G plus mu over r times the derivative with respect to r of r times du over dr. Integrate once: r du over dr equals minus G r squared over two mu, with the integration constant set to zero because the velocity must be finite and smooth on the axis. Divide by r and integrate again. No-slip at the wall r equals R fixes the constant. The velocity is G over four mu times R squared minus r squared, a paraboloid. The maximum on the axis is G R squared over four mu, and the mean velocity is exactly half of that. The volume flow rate is pi G R to the fourth divided by eight mu, and the wall shear stress is G R over two. The fourth power of radius is the headline result. Doubling the radius of a pipe at fixed pressure gradient multiplies its capacity by sixteen. It also means that a small amount of fouling or a slight narrowing of a fuel line can matter a great deal. Both channel and pipe formulas assume laminar steady flow and a fully developed profile.

- **Notation:** R is the pipe radius and r is distance from the axis. The radial Laplacian produces the factor four in the velocity denominator and the factor eight in the flow rate.
- **Example:** With water in a ten millimetre radius pipe under a pressure gradient of two pascals per metre, the axis velocity is about 0.05 metres per second and the flow rate is about 0.0078 litres per second. Doubling the radius multiplies the flow rate by sixteen.

## [04:38] Exploring the channel calculator  
`example` · 190 words · est. 76 s
*Concepts:* poiseuille-channel-flow
*Interactive visual:* `InteractiveEquation`

Use the plane Poiseuille calculator on the page. Start with the default half-gap of one millimetre, pressure gradient of one hundred pascals per metre, and position y over h equal to one half. The centerline speed is 2.79 metres per second, the speed at the chosen height is 2.10 metres per second, and the mean velocity is 1.86 metres per second. The wall shear is 0.10 pascals and the flow rate per unit width is 0.003726 square metres per second. The Reynolds number is about 255, comfortably laminar. Set the position to zero and the local speed matches the centerline maximum; set it to one and the speed vanishes at the wall. Now double the half-gap to two millimetres. The centerline speed quadruples because it scales with h squared, the wall shear doubles, and the flow rate increases by a factor of eight because it scales with h cubed. Push the half-gap and pressure gradient to their upper limits and the Reynolds readout turns red. The parabola is still an exact solution of the laminar equations, but a real channel at that Reynolds number would likely be turbulent or unsteady.

- **Example:** At half-gap one millimetre, pressure gradient one hundred pascals per metre, and position y over h equal to one half, the centerline speed is 2.79 metres per second, the local speed is 2.10 metres per second, the mean is 1.86 metres per second, the wall shear is 0.10 pascals, and the Reynolds number is about 255.
- **Why does this work?:** The centerline speed depends on the square of the half-gap while the flow rate depends on the cube. The Reynolds readout turns red above about two thousand, warning that the laminar parabola may be unstable.

## [05:54] Worked example: a channel with air  
`example` · 211 words · est. 84 s
*Concepts:* poiseuille-channel-flow
*Visual equation:* `u_{\max}=\frac{Gh^2}{2\mu},\qquad \bar u=\frac{2}{3}u_{\max},\qquad \tau_w=Gh`

Here is a worked example using air with density 1.225 kilograms per cubic metre and viscosity 1.789 times ten to the minus five pascal seconds. The plates are three millimetres apart, so the half-gap h is 1.5 millimetres, and the pressure gradient is 120 pascals per metre. The centerline speed is G h squared over two mu. With h equal to 1.5 times ten to the minus three metres, h squared is 2.25 times ten to the minus six, so the maximum speed is 7.544 metres per second. The mean is two-thirds of that, 5.029 metres per second. The flow rate per unit width is the mean times the full gap of three millimetres, giving 0.01509 square metres per second. The wall shear is G times h, which is 0.180 pascals and does not involve viscosity at all; the force balance on the cross section fixes it. Finally, the Reynolds number based on the full gap and the mean velocity is 1.225 times 5.029 times 0.003 divided by 1.789 times ten to the minus five, about 1032. If the gap were ten times larger, the maximum and mean speeds would grow by a factor of a hundred and the flow rate by a thousand, so the laminar assumption would fail immediately.

- **Example:** For air with viscosity 1.789 times ten to the minus five pascal seconds, half-gap 1.5 millimetres, and pressure gradient 120 pascals per metre, the centerline speed is 7.54 metres per second, the mean is 5.03 metres per second, the flow rate per unit width is 0.0151 square metres per second, the wall shear is 0.180 pascals, and the Reynolds number is about 1032.
- **Why does this work?:** The wall shear depends only on pressure gradient and gap, not on viscosity, because it follows from a force balance on the cross section.

## [07:18] Stagnation-point flow and the vector-field explorer  
`rigor` · 318 words · est. 127 s
*Concepts:* stagnation-point-similarity
*Visual equation:* `f'''+f f''-(f')^2+1=0,\qquad \tau_w=\mu c x\sqrt{\frac{c}{\nu}}\,f''(0)`
*Interactive visual:* `VectorFieldExplorer`

Now open the vector-field explorer, which starts on the saddle preset. That preset plots a velocity field with x-component equal to x and y-component equal to minus y. Fluid moves outward along the horizontal direction and inward along the vertical direction, and the origin is a stagnation point. Drag the probe anywhere away from the origin. The divergence is zero, the curl is zero, and the flux and circulation around the shrinking test box both go to zero. This is the inviscid stagnation-point field, which is incompressible and irrotational. Now switch to the shear-flow preset, where the x-component equals y and the y-component is zero. The divergence is still zero, but the curl is minus one and the circulation around the box approaches minus one as the box shrinks. A boundary layer is rotational in this sense even when the outer flow is not. To put the saddle field above a solid wall, viscosity must enforce no-slip at the wall. The Hiemenz solution uses a similarity variable eta equal to y times the square root of strain rate over kinematic viscosity, and a stream function proportional to x times f of eta. The velocity becomes u equals c x f prime and v equals minus the square root of c nu times f. Substituting into the Navier-Stokes equations gives the ordinary differential equation f triple prime plus f f double prime minus f prime squared plus one equals zero, with f of zero and f prime of zero equal to zero at the wall and f prime approaching one far away. Numerically f double prime at the wall is about 1.2326, so the wall shear is about 1.2326 times mu times c x times the square root of c over nu. The layer thickness scale is the square root of nu over c, independent of x, and the wall shear grows linearly with distance from the stagnation point.

- **Example:** The saddle preset plots the field with x-component x and y-component minus y. The probe reads zero divergence and zero curl everywhere, and the flux and circulation around the test box both approach zero as the box shrinks.
- **Why does this work?:** The outer flow is an inviscid straining field with zero rotation. Viscosity forces the velocity to vanish at the wall, creating a rotational layer whose thickness is set by the square root of viscosity divided by strain rate.

## [09:25] Exact equations do not guarantee exact answers  
`misconception` · 179 words · est. 72 s
*Concepts:* navier-stokes-equations, turbulence-closures-cfd

A common misconception says that because the Navier-Stokes equations are exact statements of conservation, any converged numerical solution of them must be exact for the physical flow. The equations are exact under their constitutive assumptions, but a computed answer also depends on boundary conditions, mesh resolution, discretization error, the treatment of transition, and, for turbulent flows, the turbulence model. In a Reynolds-averaged calculation the Reynolds stresses are modeled, not resolved. In a large-eddy simulation the small-scale stresses are modeled. A converged solution can converge to the wrong answer when the model or boundary condition is wrong. A second misconception is that an exact solution is automatically physically relevant. Take the laminar pipe parabola with water at twenty degrees Celsius, a radius of twenty millimetres, and a pressure gradient of ten pascals per metre. The formula gives an axis velocity near one metre per second and a Reynolds number near twenty thousand. It satisfies the laminar equations exactly, but it is unstable and is not the flow a laboratory would measure. Mathematical exactness is not the same as physical relevance.

- **Why does this work?:** A computed answer depends on boundary conditions, mesh resolution, transition treatment, and turbulence closure. An exact governing equation can still be paired with a wrong model.
- **Example:** The laminar pipe parabola is an exact Navier-Stokes solution, but at a Reynolds number near twenty thousand the flow is turbulent and the observed mean profile is flatter.

## [10:37] Separated flows and the modeling of turbulence  
`research` · 199 words · est. 80 s
*Concepts:* separated-and-interacting-flows, turbulence-closures-cfd

The chapter's applied examples move beyond exact solutions. A rearward-facing step separates at a sharp corner, forms a free shear layer, and reattaches downstream of a recirculation bubble. A shock wave meeting a boundary layer imposes an adverse pressure gradient that thickens or separates the layer and can produce a lambda shock structure. A protuberance on an airfoil can trip transition or create a local separation bubble, and a complete airplane combines wings, fuselage, tail, and nacelles whose wakes interact. In all these cases separation, transition, and three-dimensionality defeat the simple formulas. Engineers solve the Reynolds-averaged Navier-Stokes equations on body-fitted meshes with a turbulence model such as Spalart-Allmaras or k-omega shear-stress transport. The mesh near the wall must resolve the viscous sublayer or use a wall function in the log layer, with the first cell height measured by y plus. Large-eddy simulation resolves the large eddies and improves separated-flow predictions at higher cost, while direct numerical simulation resolves all scales and supplies benchmark data. Recent research trains machine-learning closures on those data, but physical consistency, stability inside a solver, and generalization to new geometries remain open. Even the accuracy of skin-friction drag prediction is limited by these modeling choices.

- **Why does this work?:** Separated flows such as a rearward-facing step or a shock-wave boundary-layer interaction have no exact solutions and are sensitive to the turbulence model.
- **Prerequisites:** RANS solves averaged equations with modeled Reynolds stresses. Large-eddy simulation resolves large eddies and models small ones. Direct numerical simulation resolves all scales. Machine-learning closures learn stress relations from simulation data.

## [11:56] Active recall: channel and pipe solutions  
`recall` · 29 words · est. 12 s
*Concepts:* poiseuille-channel-flow, hagen-poiseuille-pipe-flow

**Question:** Active recall. Write the velocity profiles for plane Poiseuille flow and Hagen-Poiseuille pipe flow, and state how the mean velocity and flow rate scale with the gap or radius.

*Model answer (revealed after the thinking pause):* In a plane channel the velocity is G over two mu times the quantity h squared minus y squared, the mean is two-thirds of the maximum, the flow rate per unit width is two G h cubed over three mu, and the wall shear is G h. In a circular pipe the velocity is G over four mu times the quantity R squared minus r squared, the mean is one-half of the maximum, the flow rate is pi G R to the fourth over eight mu, and the wall shear is G R over two.

## [12:08] Answer: parabolas, cubes, and fourth powers  
`recall` · 188 words · est. 75 s
*Concepts:* poiseuille-channel-flow, hagen-poiseuille-pipe-flow

For steady fully developed flow between parallel plates at y equals plus or minus h, driven by a pressure gradient G, the velocity is G divided by two mu times h squared minus y squared. The centerline maximum is G h squared over two mu, the mean is two-thirds of that, the volume flow rate per unit width is two G h cubed over three mu, and the wall shear stress magnitude is G h. For flow in a circular pipe of radius R, the velocity is G divided by four mu times R squared minus r squared, the centerline maximum is G R squared over four mu, the mean is half of that, the volume flow rate is pi G R to the fourth divided by eight mu, and the wall shear stress is G R over two. Both wall-shear results follow from a force balance on the cross section and do not depend on viscosity. Viscosity sets the velocity for a given pressure gradient, while the flow rate scaling with h cubed or R to the fourth follows from integrating the profile over the cross-sectional area.

## [13:23] Active recall: stagnation-point flow  
`recall` · 31 words · est. 12 s
*Concepts:* stagnation-point-similarity

**Question:** Active recall. What is the inviscid velocity field of a two-dimensional stagnation-point flow, what are its divergence and curl, and what does the Hiemenz similarity solution add at a solid wall?

*Model answer (revealed after the thinking pause):* The inviscid field is u equals c x and v equals minus c y. Its divergence is zero and its curl is zero, so it is an incompressible irrotational saddle. At a solid wall viscosity imposes no-slip, and the Hiemenz similarity solution reduces the Navier-Stokes equations to the ordinary differential equation f triple prime plus f f double prime minus f prime squared plus one equals zero, with wall shear proportional to x and boundary-layer thickness proportional to the square root of nu over c.

## [13:36] Answer: a saddle smoothed by viscosity  
`recall` · 212 words · est. 85 s
*Concepts:* stagnation-point-similarity

The inviscid stagnation-point flow has x-velocity equal to c times x and y-velocity equal to minus c times y. Its divergence, the sum of the partial derivatives of velocity components with respect to their coordinates, is zero. Its curl, the difference of the cross derivatives, is also zero. So the flow is incompressible and irrotational, and its streamlines are hyperbolas forming a saddle at the origin. When the same outer flow meets a flat solid wall, viscosity forces both velocity components to zero at the wall. The Hiemenz solution introduces the similarity variable eta equal to y times the square root of c over nu and writes the stream function as x times the square root of c nu times a function f of eta. The Navier-Stokes equations reduce to f triple prime plus f times f double prime minus f prime squared plus one equals zero, with f of zero and f prime of zero equal to zero at the wall and f prime approaching one at large eta. Numerical integration gives f double prime at the wall about 1.2326. The wall shear stress is therefore proportional to x, growing linearly from the stagnation point, and the boundary-layer thickness scale is the square root of nu over c, independent of x.

## [15:00] Synthesis: exact solutions as calibration for real flows  
`synthesis` · 194 words · est. 78 s
*Concepts:* poiseuille-channel-flow, hagen-poiseuille-pipe-flow, stagnation-point-similarity, separated-and-interacting-flows
*Visual equation:* `u(y)=\frac{G}{2\mu}(h^2-y^2),\qquad u(r)=\frac{G}{4\mu}(R^2-r^2),\qquad f'''+ff''-(f')^2+1=0`

This chapter balanced exact solutions against the complexity of real aerodynamics. In a plane channel, fully developed flow gives a parabola with mean two-thirds of the maximum, flow rate proportional to the cube of the half-gap, and wall shear equal to G h. In a circular pipe, the corresponding parabola has mean half the maximum, flow rate proportional to the fourth power of the radius, and wall shear equal to G R over two. Stagnation-point flow introduces strain: the outer field is the irrotational saddle with x-velocity c x and y-velocity minus c y, and the Hiemenz similarity solution smooths it to zero at the wall through an ordinary differential equation whose wall derivative is about 1.2326. These exact results are calibration tools. Real aircraft encounter rearward-facing steps, shock-wave boundary-layer interactions, protuberances, and complete configurations where separation and transition break the symmetries. Those flows must be computed with the Reynolds-averaged equations and a turbulence model, and the accuracy of the predicted drag depends on the model and the mesh. In the next chapters we carry these ideas into viscous and compressible design problems, always asking which terms dominate and which model assumptions are trustworthy.

- **Prerequisites:** Before moving on, be able to derive the channel and pipe profiles, explain the cube and fourth-power flow-rate laws, distinguish the inviscid saddle from the viscous Hiemenz layer, and state why real geometries require turbulence models.
- **Why does this work?:** Exact solutions show how pressure, viscosity, and geometry set a flow. They also verify numerical codes and provide scales for wall shear, but they cannot replace CFD and turbulence modeling for separated, three-dimensional, or shock-interacting flows.
