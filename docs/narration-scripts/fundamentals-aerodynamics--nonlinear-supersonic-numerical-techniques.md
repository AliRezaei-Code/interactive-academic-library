# Nonlinear Supersonic Flow: Characteristics, Compatibility, and Shock-Expansion Marching

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `nonlinear-supersonic-numerical-techniques`  
**Chapter:** `nonlinear-supersonic-numerical-techniques`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2309 · **Estimated narration time:** 15 min at 150 wpm

> A lecture on Chapter 13 of Anderson's Fundamentals of Aerodynamics: why linearized supersonic theory fails, how the method of characteristics turns the nonlinear potential equation into compatibility relations along Mach lines, how characteristic nodes are solved, how shock-expansion integration handles corners, and how finite differences, time marching, and conical flow extend the reach to blunt bodies.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why nonlinear supersonic flow needs new tools  
`opening` · 146 words · est. 58 s
*Concepts:* nonlinear-supersonic-potential, method-of-characteristics

In linearized supersonic theory we replace the nonlinear potential equation with a linear wave equation and obtain a pressure coefficient proportional to the turning angle divided by the square root of Mach number squared minus one. That works when the body is thin and the angle is tiny. It fails when a body turns the flow through ten or twenty degrees, when a nozzle must deliver a chosen exit Mach profile, or when a blunt body stands behind a detached shock. This chapter develops the classical nonlinear tools: the method of characteristics, which marches along the physical Mach lines, the shock-expansion method, which treats every corner as a local shock or expansion fan, and finite-difference and time-dependent schemes that reach blunt bodies and conical flows. The aim is to understand why each algorithm has the shape it does, when it is exact, and where it breaks.

- **Why does this work?:** Supersonic disturbances travel along Mach lines. Once a body turns the stream through a finite angle, the equations are nonlinear, shocks form, and linearized theory can no longer predict pressures or wave patterns.
- **Prerequisites:** You need the linearized supersonic pressure coefficient, oblique shocks, Prandtl–Meyer expansions, and the nonlinear velocity potential equation from earlier chapters.

## [00:58] Mach lines as one-way streets for information  
`intuition` · 164 words · est. 66 s
*Concepts:* method-of-characteristics, characteristic-mesh

Think of a supersonic region as a network of one-way streets. Disturbances cannot travel upstream against the flow; they are swept downstream inside a wedge whose half angle is the Mach angle. The two edges of that wedge are the Mach lines, and they come in two families, right running and left running. At any new point in a smooth supersonic region, one characteristic of each family arrives from upstream. Each characteristic carries a single number, an invariant built from the flow angle and the Prandtl–Meyer function. Two messages arriving at an intersection determine two unknowns, namely the local flow direction and the local speed. At a solid wall the wall itself supplies the direction, because the flow must be tangent to the surface, and the single incoming message determines the remaining unknown. This picture explains both the power of the method and its restriction: you can only march downstream, and if the flow changes character across a shock, the message rules change too.

- **Why does this work?:** In a supersonic region the state at a point depends only on data inside its upstream Mach wedge. Two Mach lines enter each new point, one from each family, and each delivers one invariant.
- **Example:** A wall point is even simpler: the wall supplies the flow direction, one incoming characteristic supplies the invariant, and the speed follows algebraically.

## [02:04] From the potential equation to characteristic slopes  
`rigor` · 174 words · est. 70 s
*Concepts:* nonlinear-supersonic-potential, method-of-characteristics
*Visual equation:* `\left(a^2-u^2\right)\phi_{xx}-2uv\,\phi_{xy}+\left(a^2-v^2\right)\phi_{yy}=0,\qquad \frac{dy}{dx}=\tan(\theta\pm\mu),\qquad \sin\mu=\frac{1}{M}`

The exact steady two-dimensional potential equation has coefficients involving the local velocity components and the speed of sound. Because the coefficients depend on the solution, the equation is nonlinear. To find the curves along which second derivatives can be discontinuous, form the principal part as a quadratic in the second derivatives, replace the second x derivative by dy squared, the mixed derivative by dx times dy, and the second y derivative by dx squared, and set the result to zero. Solving that quadratic for the slope gives tan of theta plus or minus mu, where mu is the Mach angle with sine equal to one over M. The discriminant of the quadratic turns out to be proportional to Mach number squared minus one. Where Mach number exceeds one the discriminant is positive and two real characteristic families exist. Where Mach number is less than one the discriminant is negative, no real directions exist, the equation is elliptic, and disturbances spread in all directions. That sign change is the mathematical origin of everything that follows.

- **Proof:** The principal part of the potential equation is a quadratic form in the second derivatives. Replacing those derivatives by powers of dy and dx along a curve where they could jump gives a quadratic for the curve slope. Its discriminant is proportional to Mach number squared minus one, so real slopes exist only in supersonic flow.
- **Notation:** Theta is the local flow angle, M is the local Mach number, mu is the Mach angle, a is the local speed of sound, and phi is the velocity potential.

## [03:13] Compatibility relations and the Prandtl–Meyer function  
`rigor` · 209 words · est. 84 s
*Concepts:* compatibility-relations, prandtl-meyer-function
*Visual equation:* `d(\theta-\nu)=0\ \text{on } C^+,\qquad d(\theta+\nu)=0\ \text{on } C^-,\qquad d\nu=\frac{\sqrt{M^2-1}}{V}\,dV`

Now rewrite the governing equations in streamline coordinates, with s along the velocity and n normal to it. Continuity states that the streamwise divergence of mass flux balances the turning of streamlines. Irrotationality states that the normal derivative of speed equals speed times the streamwise derivative of angle. Along a streamline, isentropic flow gives pressure change equal to minus density times speed times speed change, and pressure change equals sound speed squared times density change. Substituting into continuity expresses the normal derivative of theta as Mach number squared minus one, divided by speed, times the streamwise derivative of speed. Next take directional derivatives along the two Mach directions, using cosine of mu equals the square root of Mach number squared minus one divided by M, and sine of mu equals one over M. The directional derivative of theta along the right-running characteristic equals the square root of Mach number squared minus one divided by speed, times the directional derivative of speed. Since the Prandtl–Meyer differential is defined as that same factor times the speed change, the directional derivatives of theta and nu are equal. Therefore theta minus nu is constant along a right-running characteristic, and theta plus nu is constant along a left-running characteristic. These are the compatibility relations.

- **Proof:** Write continuity and irrotationality in streamline coordinates s and n. Along a streamline the isentropic relation makes density a function of speed, which yields the normal derivative of theta in terms of the streamwise derivative of speed. Taking directional derivatives along the Mach directions and using the Mach-angle identities produces the two compatibility relations.
- **Notation:** C plus denotes the right-running characteristic family, C minus the left-running family, theta the flow angle, nu the Prandtl–Meyer function, V the speed, and M the Mach number.

## [04:37] Worked example: solving an interior characteristic node  
`example` · 213 words · est. 85 s
*Concepts:* compatibility-relations, characteristic-mesh, prandtl-meyer-function
*Visual equation:* `K_-=\theta_1+\nu_1,\qquad K_+=\theta_2-\nu_2,\qquad \theta_4=\frac{K_-+K_+}{2},\qquad \nu_4=\frac{K_--K_+}{2}`

Let us solve an interior node. A right-running characteristic arrives from state one with Mach number two point zero and flow angle two degrees, and a left-running characteristic arrives from state two with Mach number one point eight and flow angle minus one degree. For gamma equal to one point four, the Prandtl–Meyer function at Mach two is about twenty six point three eight degrees, and at Mach one point eight it is about twenty point seven three degrees. The first incoming characteristic, which is left running, carries theta one plus nu one, equal to twenty eight point three eight degrees. The second incoming characteristic, which is right running, carries theta two minus nu two, equal to minus twenty one point seven three degrees. Add and subtract these two invariants: theta four is half their sum, about three point three three degrees, and nu four is half their difference, about twenty five point zero five degrees. Inverting the Prandtl–Meyer function gives a downstream Mach number of about one point nine five two, and the Mach angle is about thirty point eight one degrees. Check the invariants at the node: theta four minus nu four returns minus twenty one point seven three, and theta four plus nu four returns twenty eight point three eight.

- **Example:** With M one equal to two and theta one equal to two degrees, nu one is about twenty six point three eight degrees. With M two equal to one point eight and theta two equal to minus one degree, nu two is about twenty point seven three degrees.
- **Why does this work?:** Adding and subtracting the two invariants isolates the node angle and node Prandtl–Meyer value; inverting the Prandtl–Meyer function then gives the downstream Mach number.

## [06:02] Inside the characteristic node equation  
`example` · 176 words · est. 70 s
*Concepts:* compatibility-relations, characteristic-mesh
*Visual equation:* `\theta_4=\tfrac12\left[(\theta_1+\nu_1)+(\theta_2-\nu_2)\right],\qquad \nu_4=\tfrac12\left[(\theta_1+\nu_1)-(\theta_2-\nu_2)\right]`
*Interactive visual:* `InteractiveEquation`

Now use the live characteristic node equation. Four sliders set Mach number and flow angle on each incoming characteristic. The readout first computes the two Prandtl–Meyer values, then the two invariants, then the node flow angle and Prandtl–Meyer value, and finally the downstream Mach number, the Mach angle, and the directions of the two outgoing characteristics. At the default settings the node values match our worked example. Raise the first incoming Mach number while holding its angle fixed: its Prandtl–Meyer value rises, the first invariant rises, and both the node flow angle and the node Mach number increase. Now try to force an impossible state by giving the second incoming characteristic a large Mach number and a large positive angle. The second invariant becomes very negative, the computed Prandtl–Meyer value drops below zero, and the widget displays a red warning instead of a number. That warning means the two characteristics cannot meet at a supersonic state: their intersection would demand a Mach number below one. The sliders teach the geometry of the domain of dependence directly.

- **Example:** Four sliders set the two incoming Mach numbers and flow angles. The readout shows both incoming Prandtl–Meyer values, the node angle, the node Prandtl–Meyer value, the downstream Mach number, the Mach angle, and the two outgoing characteristic directions.
- **Why does this work?:** The widget refuses impossible states. If the two invariants demand a Prandtl–Meyer value below zero or above the maximum of about one hundred thirty point four five degrees, it reports that no physical supersonic intersection exists instead of returning a fictitious Mach number.

## [07:12] Shock-expansion integration around corners  
`rigor` · 236 words · est. 94 s
*Concepts:* shock-expansion-method, compatibility-relations
*Visual equation:* `\nu(M_2)=\nu(M_1)+|\theta|,\qquad \tan\theta=\frac{2\cot\beta\,(M_1^2\sin^2\beta-1)}{M_1^2(\gamma+\cos 2\beta)+2},\qquad C_p=\frac{p_2/p_1-1}{\tfrac12\gamma M_1^2}`
*Interactive visual:* `InteractiveEquation`

The shock-expansion method replaces the smooth marching mesh by local algebraic jumps at corners. Suppose a compression corner turns the flow into itself through angle theta. A weak oblique shock forms at angle beta determined by the theta-beta-Mach relation. The normal Mach number equals the upstream Mach number times sine of beta. The pressure ratio across the shock uses the normal-shock formula with that normal Mach number. The downstream Mach number follows from the normal component behind the shock divided by sine of beta minus theta, and the total-pressure ratio records the entropy increase. For an expansion corner the flow turns away from itself, the wave is an isentropic Prandtl–Meyer fan, and the downstream Prandtl–Meyer value equals the upstream value plus the absolute turning angle. At Mach three and ten degrees of compression, the weak shock sits at twenty seven point three eight degrees, the pressure ratio is two point zero five four, the downstream Mach number is two point five zero five, the total-pressure ratio is zero point nine six three one, and the pressure coefficient is zero point one six seven four. Reverse the turn to minus ten degrees: the expansion raises Mach number to three point five seven eight, drops pressure to zero point four three one of freestream, and gives a negative pressure coefficient of minus zero point zero nine zero three. Set theta to zero and the flow returns to uniform.

- **Notation:** Positive theta is a compression turn that forms a weak oblique shock at angle beta. Negative theta is an expansion turn handled by a Prandtl–Meyer fan. The pressure coefficient uses freestream dynamic pressure.
- **Example:** At Mach three and a ten degree compression turn, the shock angle is about twenty seven point four degrees, the normal Mach number is one point three eight, the pressure ratio is two point zero five four, the downstream Mach number is two point five zero five, and the pressure coefficient is zero point one six seven four.

## [08:47] Using the shock lab as an anchor state  
`example` · 190 words · est. 76 s
*Concepts:* shock-expansion-method, nonlinear-supersonic-potential
*Visual equation:* `\frac{p_2}{p_1}=1+\frac{2\gamma}{\gamma+1}\left(M_1^2-1\right),\qquad \frac{\rho_2}{\rho_1}=\frac{(\gamma+1)M_1^2}{2+(\gamma-1)M_1^2}`
*Interactive visual:* `AerodynamicsExplorer`

The shock lab shows the normal-shock relations that sit underneath every compression corner in shock-expansion theory. Drag the Mach slider and watch the readouts. At the default Mach number of two, the static pressure jumps by a factor of four point five, density by two point six six seven, and temperature by one point six eight eight. The downstream Mach number drops to zero point five seven seven, and total pressure falls to zero point seven two one of its upstream value. Increase Mach number toward four: the pressure ratio reaches eighteen point five, the density ratio reaches four point five seven one and is visibly approaching its ceiling of six, the downstream Mach number falls to zero point four three five, and total pressure drops to zero point one three nine. This lab is limited to Mach four, but the trend already shows the hypersonic behavior: pressure jumps grow without bound, density jumps saturate, downstream Mach number settles near zero point three eight, and total-pressure losses become severe. In a compression corner the same formulas act on the normal Mach number, the upstream Mach number times sine of beta.

- **Example:** At Mach two the normal shock gives pressure ratio four point five, density ratio two point six six seven, temperature ratio one point six eight eight, downstream Mach number zero point five seven seven, and total-pressure ratio zero point seven two one.
- **Why does this work?:** Drag the Mach slider from one point zero two to four. The pressure ratio climbs steeply while the density ratio slows toward six for gamma equal to one point four, and the total-pressure ratio collapses as shock losses accumulate.

## [10:03] Where the invariants stop working  
`misconception` · 164 words · est. 66 s
*Concepts:* method-of-characteristics, shock-expansion-method

Two misconceptions appear repeatedly. The first is treating the method of characteristics as just another finite-difference scheme, as if any grid covering a supersonic region would give the same answer. Characteristics are the physical signal paths. They fix which upstream points can influence a new point, and they set the marching direction and the stability limit. A stencil that reaches downstream or outside the upstream Mach wedge imports information that cannot arrive in a steady supersonic flow. The second misconception is carrying compatibility invariants across a shock. Compatibility assumes smooth, isentropic, irrotational flow. Across a shock entropy rises, total pressure drops, and behind a curved shock the flow becomes rotational. Consider uniform Mach two flow through a normal shock: the downstream Mach number is zero point five seven seven, which is subsonic, so real characteristics of the steady potential equation do not even exist downstream. Shocks must be handled by jump conditions, and detached shocks need shock fitting, shock capturing, or a time-dependent formulation.

- **Why does this work?:** Compatibility relations assume smooth, isentropic, irrotational flow. A shock changes entropy and, if curved, generates vorticity. A generic grid that ignores characteristic directions can import information from outside the domain of dependence.
- **Example:** A Mach two stream crossing a normal shock exits at Mach zero point five seven seven with pressure ratio four point five. Downstream characteristics of the steady supersonic potential equation do not exist in that subsonic region.

## [11:08] From characteristic meshes to modern CFD  
`research` · 147 words · est. 59 s
*Concepts:* finite-difference-time-marching, method-of-characteristics

Modern compressible-flow computation is dominated by shock-capturing finite-volume solvers for the Euler and Navier–Stokes equations. Those solvers are organized around characteristic wave speeds. Upwind flux functions solve local Riemann problems built from acoustic and convective waves, approximate Riemann solvers diagonalize the equations along those same characteristic directions, and limiters suppress oscillations near shocks. The Courant–Friedrichs–Lewy condition is the direct descendant of the domain-of-dependence restriction along characteristics. Time-dependent techniques that march a guess to steady state remain essential for blunt bodies with detached shocks, because near the nose the flow is subsonic and a purely supersonic marching mesh cannot start. Conical-flow equations, specifically the Taylor–Maccoll equation, provide fast benchmarks for axisymmetric hypersonic codes and for waverider design. Method-of-characteristics solutions are still used to design minimum-length nozzle contours and to verify smooth supersonic regions of large simulations, while machine-learning surrogates are trained on these solvers for rapid design iteration.

- **applications:** Method-of-characteristics codes remain useful for supersonic nozzle contour design and for verifying smooth regions of CFD solutions. Time-dependent blunt-body solvers supported reentry capsule design, and conical-flow solutions benchmark axisymmetric codes.
- **Why does this work?:** Modern shock-capturing solvers use upwind flux functions built from characteristic wave speeds, limiters near shocks, and time steps constrained by the CFL condition. The underlying physics of characteristics still organizes the numerics.

## [12:07] Active recall: characteristic slopes and compatibility  
`recall` · 28 words · est. 11 s
*Concepts:* method-of-characteristics, compatibility-relations

**Question:** Active recall. What are the characteristic slopes in steady two-dimensional supersonic flow, what are the compatibility relations along the two families, and under what assumptions are they valid?

*Model answer (revealed after the thinking pause):* The characteristic slopes are tangent of theta plus or minus mu, where mu is the Mach angle with sine equal to one over M. Along the right-running C plus characteristic, theta minus nu is constant; along the left-running C minus characteristic, theta plus nu is constant. The relations require steady, two-dimensional, irrotational, isentropic flow with constant specific heat ratio and Mach number at least one.

## [12:18] Answer: Mach lines and invariants  
`recall` · 122 words · est. 49 s
*Concepts:* method-of-characteristics, compatibility-relations

Answer. The right-running characteristic has slope tangent of theta plus mu, and the left-running characteristic has slope tangent of theta minus mu, where mu is the Mach angle with sine equal to one over M. Compatibility says that theta minus nu is constant along a right-running characteristic, and theta plus nu is constant along a left-running characteristic. The Prandtl–Meyer function nu of Mach number has differential equal to the square root of Mach number squared minus one, divided by speed, times speed change. These relations hold for steady, two-dimensional, irrotational, isentropic flow with constant specific heat ratio, in regions where Mach number is at least one and the flow is smooth. They fail across shocks and in rotational regions behind curved shocks.

## [13:07] Active recall: shock-expansion and shock limits  
`recall` · 31 words · est. 12 s
*Concepts:* shock-expansion-method, finite-difference-time-marching

**Question:** Active recall. How does the shock-expansion method determine the state after a compression corner and after an expansion corner, and why can it fail at large turning angles or blunt bodies?

*Model answer (revealed after the thinking pause):* A compression corner uses the weak oblique shock solution of the theta-beta-Mach relation, followed by the normal-shock relations evaluated at the normal Mach number. An expansion corner uses the Prandtl–Meyer relation nu of M two equals nu of M one plus the absolute turning angle. The weak shock solution ceases to exist above the maximum deflection for the given Mach number, which means the shock detaches, and blunt bodies always have detached shocks.

## [13:19] Answer: local waves and detached shocks  
`recall` · 135 words · est. 54 s
*Concepts:* shock-expansion-method, finite-difference-time-marching

Answer. For a compression corner, solve the theta-beta-Mach relation for the weak shock angle, compute the normal Mach number as upstream Mach number times sine of beta, then apply the normal-shock equations for pressure, density, temperature, downstream Mach number, and total-pressure ratio. For an expansion corner, add the absolute turning angle to the upstream Prandtl–Meyer value, invert the Prandtl–Meyer function to find the downstream Mach number, and use the isentropic pressure relation. The method becomes invalid when the requested deflection exceeds the maximum deflection for an attached weak shock at that Mach number, because then a detached shock stands ahead of the body. Sharp corners also become questionable when waves from different corners intersect before the trailing edge. Blunt bodies require time-dependent or shock-capturing methods because the nose region behind the detached shock is subsonic.

## [14:13] Synthesis: algorithms that follow signal paths  
`synthesis` · 174 words · est. 70 s
*Concepts:* nonlinear-supersonic-potential, method-of-characteristics, compatibility-relations, prandtl-meyer-function, characteristic-mesh, shock-expansion-method, finite-difference-time-marching
*Visual equation:* `\theta_4=\frac{K_-+K_+}{2},\qquad \nu_4=\frac{K_--K_+}{2},\qquad C_p=\frac{p-p_\infty}{\tfrac12\rho_\infty V_\infty^2}`

This chapter turned the nonlinear supersonic potential equation into working algorithms. Characteristics are Mach lines at flow angle plus or minus the Mach angle. Along them compatibility makes theta minus nu constant on right-running lines and theta plus nu constant on left-running lines. Two incoming invariants determine every interior node; a wall supplies the flow angle; a shock supplies a jump. The shock-expansion method marches region by region, using weak oblique shocks at compression corners and isentropic Prandtl–Meyer fans at expansion corners, then integrates pressure for forces. It is exact for idealized piecewise-uniform patterns and approximate once waves interact or the shock detaches. Finite-difference and time-dependent methods add blunt bodies and mixed subsonic-supersonic zones, with the CFL limit encoding the domain of dependence. Conical flow reduces axisymmetric cone flow to the Taylor–Maccoll equation. Everywhere the unifying principle is the same: the algorithm must respect where information can travel. Next, chapter fourteen takes the nonlinearity to the hypersonic limit, where density ratios saturate, shock layers thin out, Mach number independence appears, and Newtonian theory returns.

- **Prerequisites:** Before moving on, check that you can derive the characteristic slopes, state both compatibility relations, solve an interior characteristic node, and apply shock and Prandtl–Meyer relations at a corner.
- **Why does this work?:** The structure of the numerical method mirrors the physics: hyperbolic supersonic regions march along Mach lines, shocks require jump conditions, and mixed subsonic-supersonic regions require time marching or shock capturing.
