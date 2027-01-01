# Aerodynamics: Some Fundamental Principles and Equations

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `fundamental-principles-and-equations`  
**Chapter:** `fundamental-principles-and-equations`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 2951 · **Estimated narration time:** 20 min at 150 wpm

> A lecture on the vector calculus, control-volume models, substantial derivative, conservation equations, vorticity, circulation, stream function, and velocity potential that organize aerodynamic theory.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Conservation laws in a moving fluid  
`opening` · 159 words · est. 64 s
*Concepts:* conservation-equations, vector-differential-operators

In mechanics we write Newton's law for a single mass or a rigid body. In a fluid there is no single mass to follow; every point moves with its own velocity, and the amount of mass or momentum inside a fixed region changes both because the quantity changes locally and because fluid carries it across the boundary. This chapter handles that bookkeeping with vector calculus. We define gradient, divergence, and curl, interpret them as production, flux, and rotation, and use the divergence theorem and Stokes' theorem to move between integrals over boundaries and integrals over interiors. We then distinguish a fixed control volume from an infinitesimal fluid element and introduce the substantial derivative, which measures the rate of change seen by an observer moving with the fluid. The reward is the continuity, momentum, and energy equations in both integral and differential form, together with vorticity, circulation, stream function, and velocity potential, which chapter three uses to construct lifting flows.

- **Why does this work?:** Aerodynamics is conservation of mass, momentum, and energy applied to a continuously moving fluid. Vector calculus converts the bookkeeping into equations at a point.
- **Prerequisites:** You need partial derivatives, gradient, divergence, curl, and the divergence and Stokes theorems, together with the variables from chapter one.

## [01:03] A dyed parcel: swelling, spinning, and stretching  
`intuition` · 146 words · est. 58 s
*Concepts:* vector-differential-operators, vorticity-circulation

Imagine a tiny parcel of dyed fluid carried along by a flow, with a small paddle wheel and a small square drawn on it. If the parcel swells, the velocity field has positive divergence there; if it shrinks, negative divergence. If the paddle wheel spins, the velocity field has nonzero curl, and the curl vector points along the spin axis. If the parcel merely translates, both divergence and curl are zero. A saddle flow stretches the parcel in one direction and squeezes it in the other, keeping its area constant and leaving the paddle wheel still, yet points on the parcel move apart along one axis and together along another. That distinction between translation, expansion, rotation, and strain is exactly what the differential operators separate. The arrows of a vector field alone can be misleading; the local derivatives tell you what a fluid element actually experiences.

- **Example:** A source field pushes fluid radially outward and makes a parcel swell, so its divergence is positive and its curl is zero. A vortex field circles the origin without changing the parcel's area, so its divergence is zero and its curl is positive.
- **Why does this work?:** Divergence measures volume change per unit volume; curl measures twice the average spin of a tiny paddle wheel; velocity itself measures translation.

## [02:02] Gradient, divergence, curl, and the integral theorems  
`rigor` · 177 words · est. 71 s
*Concepts:* vector-differential-operators, vorticity-circulation
*Visual equation:* `\nabla p=\left(\frac{\partial p}{\partial x},\frac{\partial p}{\partial y},\frac{\partial p}{\partial z}\right),\qquad \nabla\cdot\mathbf V=\frac{\partial u}{\partial x}+\frac{\partial v}{\partial y}+\frac{\partial w}{\partial z}`

The gradient of a scalar field points in the direction of steepest increase, with magnitude equal to the rate of increase per unit distance. It is perpendicular to surfaces of constant value, and its line integral along a curve equals the difference of the scalar at the endpoints. The divergence of a vector field is the sum of partial derivatives of matching components. It equals the outward flux per unit volume in the limit of a tiny closed surface. The curl of a vector field is the cross product of the gradient operator with the field, and its component along any axis equals the circulation per unit area around a tiny loop normal to that axis. The divergence theorem turns the flux through a closed surface into the volume integral of divergence. Stokes' theorem turns circulation around a closed curve into the flux of curl through any smooth surface spanning the curve. The line integral of a gradient depends only on endpoints, which is why a conservative force can be written as the gradient of a potential.

- **Notation:** For a scalar field p, the gradient is the vector of partial derivatives. For a vector field V with components u, v, w, divergence is the sum of matching partial derivatives and curl is the cross-product determinant of partial derivatives and components.
- **Proof:** Shrink a small closed surface around a point. The outward flux of V divided by the enclosed volume approaches the divergence. Shrink a small loop around a point. The circulation divided by the enclosed area approaches the component of curl normal to the loop. The divergence theorem and Stokes' theorem make these limits global identities.

## [03:12] Inside the vector-field lab  
`example` · 267 words · est. 107 s
*Concepts:* vector-differential-operators, vorticity-circulation
*Visual equation:* `\mathbf V=(-y,\,x),\qquad \nabla\cdot\mathbf V=0,\qquad (\nabla\times\mathbf V)_z=2`
*Interactive visual:* `VectorFieldExplorer`

Let us inspect the vector-field explorer. Its probe sits at one point one, zero point seven, inside a red square whose half-width you control. The default field is Rotation, written as velocity equal to negative y in x and x in y. At the probe the velocity is negative zero point seven zero, one point one zero. Exact and numerical divergence are both zero, and exact and numerical curl are both two. Flux through the square divided by its area is about zero, while circulation divided by area is about two. Drag the probe anywhere and the readings stay the same, because this vortex field has uniform curl. Now slide the half-width down from zero point nine to zero point fifteen and watch the flux-per-area and circulation-per-area readouts settle onto the exact zero and two. That convergence is the definition of divergence and curl in action. Change the preset to Source, where velocity is x in x and y in y. Divergence becomes two, curl becomes zero, flux per area becomes two, and circulation per area becomes zero. Switch to Shear flow, velocity y in x and zero in y: divergence is zero and curl is negative one. Switch to Saddle, velocity x in x and negative y in y: both are zero, yet the field stretches along x and compresses along y. Finally choose Curved shear, velocity y squared in x and x in y. Divergence stays zero everywhere, but curl equals one minus two y, which is negative zero point four at the default height and positive zero point six at height zero point two.

- **Example:** At the default probe one point one, zero point seven, the vortex field has velocity negative zero point seven zero, one point one zero, divergence zero, curl two, flux per area zero, and circulation per area about two.
- **Why does this work?:** Shrinking the test box makes flux divided by area approach divergence and circulation divided by area approach the normal component of curl. The exact column evaluates analytic derivatives and the numerical column differentiates the plotted field.

## [04:59] Reading a linear field from its coefficients  
`example` · 198 words · est. 79 s
*Concepts:* vector-differential-operators, conservation-equations
*Visual equation:* `\mathbf V=(ax+by)\,\mathbf i+(cx+dy)\,\mathbf j,\qquad \nabla\cdot\mathbf V=a+d,\qquad \zeta_z=c-b`

A linear velocity field is a useful laboratory because every derivative is constant. Write u equals a x plus b y and v equals c x plus d y. Divergence is simply a plus d: the sum of the two stretching rates. Vorticity is c minus b: the antisymmetric part of the off-diagonal coefficients. The symmetric part of those off-diagonal coefficients produces shear strain, which changes shape without spinning the element on average. At the defaults a equals two, b equals one, c equals negative one, and d equals three, divergence is five per second and vorticity is negative two per second. Half the vorticity is the angular velocity, negative one radian per second. For a two-metre square of area four square metres, the outward flux is four times divergence, or twenty square metres per second, and the circulation is four times vorticity, or negative eight square metres per second. Set d equal to negative two to remove divergence while keeping rotation. Set c equal to one to remove rotation while keeping expansion. Set a equals two, b equals one, c equals one, d equals negative two, and the field is both incompressible and irrotational, a pure strain.

- **Example:** With a equal to two, b equal to one, c equal to negative one, and d equal to three, divergence is five per second, vorticity is negative two per second, angular velocity is negative one radian per second, flux through a two-metre square is twenty square metres per second, and circulation is negative eight square metres per second.
- **Why does this work?:** Divergence depends only on the diagonal coefficients a and d, which stretch along the axes. Vorticity depends only on the off-diagonal difference c minus b, which measures the antisymmetric rotation part.

## [06:18] The substantial derivative and its convective term  
`rigor` · 208 words · est. 83 s
*Concepts:* substantial-derivative, stream-function-potential
*Visual equation:* `\frac{DT}{Dt}=\frac{\partial T}{\partial t}+u\frac{\partial T}{\partial x}+v\frac{\partial T}{\partial y}+w\frac{\partial T}{\partial z}=\frac{\partial T}{\partial t}+\mathbf V\cdot\nabla T`

The substantial derivative, also called the material derivative, is the time rate of change of a quantity as seen by an observer riding on a fluid element. For a scalar such as temperature it is the partial derivative with respect to time at a fixed point plus the dot product of velocity with the gradient of temperature. The first term is local: it measures how the whole field changes at a fixed location. The second term is convective: it measures how the moving element samples spatial variations. For the velocity vector itself, the acceleration following an element is the partial derivative of velocity with respect to time plus the convective term, velocity dot gradient acting on velocity. At the interactive equation defaults, velocity is four metres per second in x and negative two in y, the temperature gradient is zero point five kelvin per metre in x and negative zero point two five in y, and the local heating rate is one kelvin per second. Convection in x adds two kelvin per second and convection in y adds zero point five, so the moving element warms at three point five kelvin per second. If you set the velocity to zero, the material rate collapses to the local rate.

- **Notation:** The local derivative with respect to time holds position fixed. The convective derivative multiplies each velocity component by the corresponding spatial gradient. Their sum is the derivative following a moving fluid element.
- **Proof:** Apply the chain rule to T of x of t, y of t, z of t, and t, where the position of the element obeys dx/dt = u, dy/dt = v, and dz/dt = w. The total derivative is the partial derivative with respect to time plus each partial derivative with respect to position times the corresponding velocity component.

## [07:42] Continuity and the other conservation equations  
`rigor` · 204 words · est. 82 s
*Concepts:* conservation-equations, control-volumes
*Visual equation:* `\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\mathbf V)=0,\qquad \frac{D\rho}{Dt}+\rho\nabla\cdot\mathbf V=0`

The integral continuity equation for a fixed control volume says the time rate of change of mass inside plus the net outward mass flux across the surface equals zero. Applying the divergence theorem to the surface term converts it into a volume integral of the divergence of density times velocity. Because the resulting balance holds for every control volume, the integrand must vanish pointwise, which gives the differential continuity equation: partial density with respect to time plus divergence of density times velocity equals zero. Expanding the divergence gives partial density with respect to time plus velocity dot gradient of density plus density times divergence of velocity equals zero. The first two terms combine into the material derivative of density, so the material form is the substantial derivative of density plus density times divergence of velocity equals zero. For an incompressible flow the material derivative of density is zero, leaving divergence of velocity equal to zero. Momentum conservation adds pressure, viscous stress, and body forces to the material acceleration. For a constant-viscosity Newtonian fluid this gives the Navier–Stokes equation; dropping viscosity gives Euler's equation. Energy conservation adds heat conduction and the work of pressure and viscous stresses, and an equation of state closes the system.

- **Proof:** For a fixed control volume, the rate of mass accumulation plus the net outflow of mass is zero. Apply the divergence theorem to the surface flux and localize to a point. Expand the divergence of density times velocity to obtain the material form.
- **Why does this work?:** Mass conservation links density changes to the divergence of velocity. Incompressible flow means the density of each element stays constant, so velocity must be divergence-free.

## [09:03] Worked example: acceleration in a steady straining flow  
`example` · 252 words · est. 101 s
*Concepts:* substantial-derivative, vorticity-circulation, conservation-equations
*Visual equation:* `u=2x,\qquad v=-2y,\qquad \mathbf a=(4x,\,4y)`

Consider the steady two-dimensional field u equals two x and v equals negative two y. At the point x equals one metre and y equals zero point five metres, velocity is two metres per second to the right and negative one metre per second downward. Divergence is two plus negative two, which is zero, so the flow is incompressible. Vorticity is the x derivative of v minus the y derivative of u, which is zero minus zero, so the flow is irrotational. Fluid elements keep their area and do not spin. Now compute the acceleration of a material element. Because the field is steady, the local derivative with respect to time vanishes. The x acceleration is u times the x derivative of u plus v times the y derivative of u, which is two times two plus negative one times zero, giving four metres per second squared. The y acceleration is u times the x derivative of v plus v times the y derivative of v, which is two times zero plus negative one times negative two, giving two metres per second squared. The acceleration vector is four comma two, magnitude about four point four seven metres per second squared. It points radially outward from the origin like the position vector. A particle moving outward along the x axis speeds up, while a particle approaching the origin along the y axis slows down. The field is the saddle preset in the lab, where zero divergence and zero curl coexist with nonzero acceleration.

- **Example:** At the point one metre, zero point five metres, velocity is two metres per second in x and negative one in y. Divergence and vorticity are both zero. Acceleration is four metres per second squared in x and two in y, with magnitude about four point four seven.
- **Why does this work?:** The flow is steady and area-preserving and irrotational, yet the convective acceleration is nonzero because each velocity component varies with the coordinate along which the fluid moves.

## [10:44] Circulation, stream function, and velocity potential  
`rigor` · 245 words · est. 98 s
*Concepts:* vorticity-circulation, stream-function-potential
*Visual equation:* `\Gamma=\oint_C\mathbf V\cdot d\mathbf l,\qquad u=\frac{\partial\psi}{\partial y},\quad v=-\frac{\partial\psi}{\partial x},\qquad \mathbf V=\nabla\phi`

Circulation is the line integral of velocity around a closed loop. By Stokes' theorem it equals the flux of vorticity through any smooth surface spanning the loop. This identity fails when the loop encloses a singularity, such as the origin of a free vortex. The free vortex has zero vorticity everywhere except at the origin, yet its circulation around a circle centered at the origin is a nonzero constant. The resolution is that the vortex singularity carries concentrated vorticity, and the region is not simply connected. Kelvin's circulation theorem says that in inviscid flow with constant density and conservative body forces, circulation around a material loop stays constant. Viscosity at a solid boundary can generate vorticity, which then diffuses or is shed into the wake. This is the mechanism behind the starting vortex of a lifting wing. For two-dimensional incompressible flow, continuity is satisfied automatically by a stream function psi, with u equal to psi sub y and v equal to negative psi sub x. Differences in psi measure volume flux per unit depth, and constant psi curves are streamlines. For irrotational flow, velocity is the gradient of a velocity potential phi. Incompressibility then makes phi satisfy Laplace's equation, and in two dimensions phi and psi satisfy the Cauchy–Riemann equations, so their contours cross at right angles and form a flow net. Laplace's equation is linear, so these potential flows can be superposed, which is exactly how chapter three builds flow around cylinders and airfoils.

- **Notation:** Circulation is a line integral around a closed loop. The stream function exists in two-dimensional incompressible flow. The velocity potential exists in irrotational flow and its gradient is velocity.
- **Why does this work?:** Stokes' theorem links circulation to vorticity flux. Kelvin's theorem conserves circulation on material loops in inviscid barotropic flow, which is why vorticity must be generated at boundaries and why a starting vortex accompanies lift.

## [12:22] Steady, divergence-free, and curl-free do not mean boring  
`misconception` · 168 words · est. 67 s
*Concepts:* substantial-derivative, vorticity-circulation

Two misconceptions recur. The first says that if divergence and curl vanish everywhere, the fluid must be at rest or in uniform motion. The saddle field disproves this: its divergence is one plus negative one, zero, and its curl is zero minus zero, also zero, yet the velocity varies from point to point and fluid elements accelerate. Zero divergence forbids expansion, zero curl forbids local rotation, and neither forbids strain or translation. The second misconception says steady flow cannot accelerate. Steady only means the velocity at each fixed point is independent of time. A fluid element moving through a spatial gradient still accelerates through the convective term in the substantial derivative. Water speeds up in a narrowing pipe on a steady day. A related subtlety is that irrotational flow can have nonzero circulation around a loop that encloses a singularity, as the free vortex shows. Local zero vorticity does not imply global zero circulation when the domain has a hole or the field is singular inside the loop.

- **Example:** The saddle field u equals x, v equals negative y has zero divergence and zero curl everywhere, yet stretches fluid elements and accelerates them outward. The free vortex has zero curl away from the origin but nonzero circulation around the origin.
- **Why does this work?:** Divergence, curl, and steadiness constrain different aspects of a flow. None of them forces the velocity or acceleration to vanish.

## [13:29] From conservation laws to computational fluid dynamics  
`research` · 203 words · est. 81 s
*Concepts:* cfd-methods, conservation-equations

Exact solutions of the conservation equations exist only for simple geometries and symmetries, but they reveal the structure of the equations and serve as benchmarks for numerical methods. Practical engineering uses computational fluid dynamics. Finite-volume methods integrate the conservation laws over each cell and balance fluxes across cell faces, so conserved quantities are not lost by the discretization. This is especially important across shock waves, where the differential equations break down but the integral balances remain valid and produce the Rankine–Hugoniot jump relations. Finite-element and spectral methods offer alternatives with different accuracy and geometry advantages. Turbulence is the central modeling challenge. Direct numerical simulation resolves every scale but is restricted to modest Reynolds numbers. Large-eddy simulation resolves the large energy-bearing eddies and models the smaller ones. Reynolds-averaged equations solve for mean quantities and model the entire turbulent stress through a closure. Recent work uses machine learning to learn better closures from high-fidelity simulations and to build surrogate models for rapid design evaluation. Adjoint methods differentiate through the discretized equations to obtain shape sensitivities at the cost of one additional solve, enabling optimization over thousands of geometric parameters. Data assimilation blends sparse flight or wind-tunnel measurements with the model to reconstruct complete flow fields.

- **AI / research connection:** Machine-learned turbulence closures and physics-informed neural networks incorporate the conservation equations into learned models. They are trained on simulation or experiment and must preserve the same integral balances to remain trustworthy.
- **applications:** Finite-volume solvers conserve mass, momentum, and energy across mesh cells and handle shocks where the differential equations fail. Large-eddy simulation resolves large eddies and models small ones; Reynolds-averaged models close the mean turbulent stress.

## [14:50] Active recall: operators and the substantial derivative  
`recall` · 47 words · est. 19 s
*Concepts:* vector-differential-operators, substantial-derivative

**Question:** Active recall. State the definitions of divergence and curl in Cartesian coordinates, explain their physical meaning for a moving fluid element, and write the formula for the substantial derivative of a scalar field.

*Model answer (revealed after the thinking pause):* Divergence of velocity is the sum of partial derivatives of the velocity components with respect to matching coordinates, equal to the fractional volume expansion rate of a fluid element and to outward flux per unit volume. Curl is the cross product of the gradient operator with velocity, the vorticity, twice local angular velocity. The substantial derivative is the partial derivative with respect to time plus velocity dot gradient of the scalar.

## [15:09] Answer: expansion, rotation, and the material rate  
`recall` · 211 words · est. 84 s
*Concepts:* vector-differential-operators, substantial-derivative

Here is the answer. For velocity with components u, v, and w along x, y, and z, divergence is the partial derivative of u with respect to x plus the partial derivative of v with respect to y plus the partial derivative of w with respect to z. It is the outward flux per unit volume and the rate of volume expansion of a small fluid element divided by its volume. Curl is the cross product of the gradient operator with velocity. Its components are the partial derivative of w with respect to y minus the partial derivative of v with respect to z, the partial derivative of u with respect to z minus the partial derivative of w with respect to x, and the partial derivative of v with respect to x minus the partial derivative of u with respect to y. Curl is vorticity, twice the local angular velocity. For a scalar field T, the substantial derivative is the partial derivative of T with respect to time plus u times its x derivative plus v times its y derivative plus w times its z derivative. The first term is the local rate at a fixed point, and the remaining terms are convective transport of the element through spatial gradients.

## [16:34] Active recall: continuity, stream function, and potential  
`recall` · 54 words · est. 22 s
*Concepts:* conservation-equations, stream-function-potential

**Question:** Active recall. Write the continuity equation in integral and differential form for compressible flow, reduce it for incompressible flow, and define the stream function and velocity potential with their governing equations.

*Model answer (revealed after the thinking pause):* Integral continuity says the time derivative of the mass inside a fixed control volume plus the net outward mass flux equals zero. Differential form is partial density with respect to time plus divergence of density times velocity equals zero, or material derivative of density plus density times divergence of velocity equals zero. Incompressible flow gives divergence of velocity equals zero. The stream function has u equal to psi sub y and v equal to negative psi sub x, satisfying continuity automatically. The velocity potential has velocity equal to gradient of phi and satisfies Laplace's equation when the flow is incompressible and irrotational.

## [16:55] Answer: from mass balance to Laplace's equation  
`recall` · 208 words · est. 83 s
*Concepts:* conservation-equations, stream-function-potential

Here is the answer. For a fixed control volume, the rate of change of mass inside plus the net mass flux leaving through the boundary equals zero. The surface integral of density times velocity dotted with the outward normal is converted by the divergence theorem into a volume integral of the divergence of density times velocity. Localizing gives the differential equation: partial density with respect to time plus divergence of density times velocity equals zero. Expanding the divergence and combining the density derivatives gives the material form: material derivative of density plus density times divergence of velocity equals zero. Incompressible flow sets the material derivative of density to zero, so divergence of velocity equals zero. In two dimensions that condition is satisfied identically by u equal to the partial derivative of psi with respect to y and v equal to negative the partial derivative of psi with respect to x. For irrotational flow, velocity is the gradient of a velocity potential phi. Substituting into divergence of velocity equals zero gives Laplace's equation for phi. Substituting into zero vorticity gives Laplace's equation for psi. In two dimensions the pair satisfies the Cauchy–Riemann equations, so phi and psi are harmonic conjugates and their level curves form an orthogonal flow net.

## [18:18] Synthesis: vector calculus as the language of flow  
`synthesis` · 204 words · est. 82 s
*Concepts:* vector-differential-operators, control-volumes, substantial-derivative, conservation-equations, vorticity-circulation, stream-function-potential, cfd-methods
*Visual equation:* `\frac{D\rho}{Dt}+\rho\nabla\cdot\mathbf V=0,\qquad u=\frac{\partial\psi}{\partial y},\quad v=-\frac{\partial\psi}{\partial x},\qquad \mathbf V=\nabla\phi`

This chapter turned physical conservation principles into vector equations. Gradient points uphill and measures the steepest spatial change of a scalar. Divergence measures outward flux per volume and the fractional expansion rate of a fluid element. Curl of velocity is vorticity, twice the local angular velocity. The divergence theorem and Stokes' theorem connect boundary integrals to interior integrals, and shrinking the boundary gives the differential operators their physical definitions. The vector-field lab showed these operators at work on vortex, source, shear, saddle, and curved-shear fields, and the linear-field equation exposed the separate roles of diagonal stretching and off-diagonal rotation. The substantial derivative separates local time change from convective transport, explaining why steady flows accelerate and why a moving element can heat in a cooling field. Applying the same bookkeeping to mass produced continuity in integral and differential form, with the incompressible condition that velocity be divergence-free. Momentum and energy completed the system, with the Navier–Stokes equation adding viscosity to the inviscid Euler equation. Vorticity and circulation describe rotation and its conservation, while the stream function and velocity potential reduce two-dimensional incompressible irrotational flow to Laplace's equation. The linearity of that equation lets us add elementary solutions, which is precisely the program of chapter three.

- **Prerequisites:** Before moving on, be sure you can compute divergence, curl, and material acceleration, derive continuity, and write the velocity field from a stream function or velocity potential.
- **Why does this work?:** The conservation equations are the foundation of every later flow solution. The stream function and velocity potential turn them into solvable scalar equations in two dimensions.
