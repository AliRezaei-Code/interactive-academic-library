# Incompressible Flow over Finite Wings: Lifting-Line Theory, Downwash, and Induced Drag

**Book:** `fundamentals-aerodynamics`  
**Lecture:** `incompressible-flow-over-finite-wings`  
**Chapter:** `incompressible-flow-over-finite-wings`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 3276 · **Estimated narration time:** 22 min at 150 wpm

> A lecture on Chapter 5 of Anderson's Fundamentals of Aerodynamics: why finite wings shed trailing vortices, how Prandtl's lifting-line theory computes downwash and lift, and why elliptical loading minimizes induced drag.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Every real wing has two tips  
`opening` · 178 words · est. 71 s
*Concepts:* finite-wing-downwash, lifting-line-theory
*Interactive visual:* `AerodynamicsExplorer`

So far our wing has been an infinitely long extrusion, a section with no tips. Real wings end. When the high pressure under a wing meets the low pressure above it at the tip, air curls around the tip and leaves behind a pair of counter-rotating vortices. Between those vortices the air is pushed downward. That downwash changes the direction of the wind seen by each slice of the wing, reduces its effective angle of attack, and tilts its lift backward. The backward component is induced drag, and it exists even in an inviscid fluid. In this lecture we build Prandtl's lifting-line theory to compute the circulation distribution along a finite wing, the downwash it induces, and the drag that follows. We will discover that one loading stands out: the elliptical distribution produces uniform downwash and the smallest possible induced drag for a given span and lift. We will also see how aspect ratio, span efficiency, twist and taper enter the drag polar, and we will test the formulas with two live interactive equations and the airfoil lab.

- **Why does this work?:** A two-dimensional airfoil has no tips and no trailing vorticity. On a finite wing the pressure difference between lower and upper surfaces drives flow around the tips, shedding a trailing vortex sheet, creating downwash, and tilting lift backward into induced drag.
- **Prerequisites:** You need thin-airfoil results such as lift coefficient two pi alpha, the Kutta–Joukowski theorem, potential-flow basics, and Fourier sine series.

## [01:11] Lift is paid for with a tilted force and a wake  
`intuition` · 205 words · est. 82 s
*Concepts:* finite-wing-downwash, induced-drag-span-efficiency

Start with a physical picture. A wing supports itself by pushing air downward. With an infinite span, that push is the same in every spanwise slice and the air simply leaves the trailing edge as a two-dimensional sheet. With a finite span, the push is strongest near the middle and weakens to nothing at the tips. The difference in pressure between the two sides therefore drives air sideways around both tips, and the departing air rolls into two long vortices like the wake behind a boat. Between the vortices the downwash is downward. Now look at one small strip of wing. Its local lift is perpendicular to the local wind, not to the original freestream. Because the local wind is tilted down by the induced angle, the lift vector leans backward. Its component along the original direction of flight is drag. That is the whole physical origin of induced drag: the wing has to push air down, and the wake carries away kinetic energy that must be paid for by thrust. A longer span spreads the same downward push over more air, lowers the downwash, and reduces the energy left in the wake. That is why gliders and long-range sailplanes have such long, slender wings.

- **Why does this work?:** The local lift is perpendicular to the local relative wind. Downwash tilts that wind downward, so lift leans backward by the induced angle and its streamwise component is induced drag.
- **Example:** A horseshoe vortex of circulation Gamma and span b gives a midspan downwash of approximately Gamma divided by pi b: proportional to circulation and inversely proportional to span.

## [02:33] Vortex filaments, the Biot–Savart law, and Helmholtz's rules  
`rigor` · 275 words · est. 110 s
*Concepts:* vortex-filament-biot-savart
*Visual equation:* `d\mathbf V=\frac{\Gamma}{4\pi}\frac{d\mathbf l\times\mathbf r}{|\mathbf r|^3}`

To calculate downwash we need a rule for the velocity produced by a vortex line. The Biot–Savart law says that each directed element of a filament with circulation Gamma contributes a velocity proportional to the cross product of the element with the vector to the observation point, divided by the cube of the distance. Integrating along the filament sums all these contributions. For an infinite straight filament the result is circulation divided by two pi times the perpendicular distance. A semi-infinite filament that ends at the nearest point produces half that value, divided by four pi times distance. Direction follows the right-hand rule around the filament. Helmholtz's theorems tell us how such filaments behave. The circulation of a vortex tube is the same at every cross-section, so a vortex tube cannot carry different strengths along its length. A vortex tube cannot end in the middle of the fluid; it must close into a loop, reach infinity, or meet a boundary. In inviscid flow without baroclinic generation, vortex lines move with the fluid. This is why the bound circulation on a wing cannot simply stop at the wingtip: it continues into the trailing vortices, which connect back to the starting vortex or to the rest of the wake. A simple model, the horseshoe vortex, uses one bound vortex across the span plus two semi-infinite trailing legs. At midspan each leg sits a distance b over two away and induces downwash Gamma divided by two pi b, so together they give Gamma divided by pi b. That estimate shows why downwash is proportional to circulation and inversely proportional to span, even though the real loading is smoother.

- **Notation:** Gamma is the circulation carried by the filament, d l is a directed element along it, and r points from that element to the observation point.
- **Example:** An infinite straight vortex induces a speed Gamma divided by two pi h at distance h. A semi-infinite straight vortex ending at the closest point induces half of that, Gamma divided by four pi h.

## [04:23] Prandtl's lifting line and its Fourier solution  
`rigor` · 248 words · est. 99 s
*Concepts:* lifting-line-theory
*Visual equation:* `\Gamma(\theta)=2bV_\infty\sum A_n\sin n\theta,\qquad \alpha_i(\theta)=\sum\frac{nA_n\sin n\theta}{\sin\theta}`

Prandtl's model replaces the wing by a single bound vortex line along the span, located at the quarter chord of each section, with a circulation that varies from zero at the tips to a maximum near the middle. Because the circulation varies along the span, filaments of strength d Gamma peel away continuously and trail downstream as a vortex sheet. Each span station feels the downwash from the entire vortex system. Its local lift per unit span is density times freestream speed times circulation, by Kutta–Joukowski. Its local section lift coefficient is the thin-airfoil slope two pi times the local effective angle of attack, which is the geometric angle minus the induced angle. Equating these two expressions for every station produces the lifting-line equation. To solve it, write the span coordinate as b over two times cosine theta and expand the circulation in a Fourier sine series. The sine functions automatically vanish at both tips, and the odd terms describe a loading symmetric about midspan. Each sine mode produces its own downwash mode, n times sine n theta divided by sine theta. Integrating the loading along the span shows that only the first coefficient contributes to total lift. The lift coefficient is pi times aspect ratio times A one. Meanwhile the induced drag picks up a sum over all modes with positive weights n times A n squared. Higher modes add drag without adding lift, which is the mathematical reason elliptical loading with only A one is special.

- **Proof:** Equate the section lift coefficient two pi times effective angle of attack to the Kutta–Joukowski value two Gamma over V infinity c, write Gamma in a sine series, and project onto sine modes. The result is a linear system for the coefficients A n.
- **Notation:** Span coordinate y equals b over two times cosine theta. The lift coefficient is pi times aspect ratio times A one, and the induced drag is pi times aspect ratio times the sum of n times A n squared.

## [06:02] The two-dimensional section inside the finite wing  
`example` · 206 words · est. 82 s
*Concepts:* lifting-line-theory, aspect-ratio-lift-slope
*Interactive visual:* `AerodynamicsExplorer`

Before adding downwash, check the local section curve that feeds the lifting-line equation. In the airfoil tab of the aerodynamics explorer, the lift coefficient follows two pi alpha and the readout shows lift per unit span. Keep the default speed, chord and density, and set angle of attack to six degrees. The lift coefficient reads about zero point six five eight, dynamic pressure is two thousand two hundred five pascals, and lift per unit span is about two thousand one hundred seventy-six newtons per metre. That is what a strip of wing would produce if the flow met it at the geometric angle. On a real finite wing the strip sees the effective angle, reduced by the downwash from all the other strips and the trailing vortices. So the finite-wing lift coefficient at six degrees is lower than zero point six five eight. How much lower depends on aspect ratio and on how the lift is distributed along the span. Move the angle slider and notice that the section lift coefficient is independent of speed, chord and density; only the lift per unit span changes with those parameters. This separation is what lets lifting-line theory combine a universal two-dimensional section law with a three-dimensional geometry calculation.

- **Example:** At six degrees, speed sixty metres per second, chord one point five metres and sea-level density, the airfoil lab gives lift coefficient about zero point six five eight and lift per unit span about two thousand one hundred seventy-six newtons per metre.
- **Why does this work?:** That is what a wing slice would produce if it saw the geometric angle directly. On a finite wing each slice sees the effective angle, which is reduced by the induced angle from the other slices and the trailing wake.

## [07:24] Elliptical loading makes downwash uniform  
`rigor` · 236 words · est. 94 s
*Concepts:* elliptical-loading, induced-drag-span-efficiency
*Visual equation:* `\Gamma=\Gamma_0\sin\theta,\qquad \alpha_i=\frac{C_L}{\pi AR},\qquad C_{D,i}=\frac{C_L^2}{\pi AR}`

Now keep only the first Fourier mode. The circulation is a constant times sine theta, which in terms of span position is a constant times the square root of one minus two y over b squared. Plotted against span, it is a half ellipse, so we call it elliptical loading. Its first and useful property is that the downwash is the same at every span station. In the Fourier formula, the sum of n A n sine n theta over sine theta reduces to just A one. Because the local lift vector is tilted back by the same small angle everywhere, the induced drag is simply total lift times that angle. The second property follows from the lift relation. Total lift coefficient is pi times aspect ratio times A one, so A one equals lift coefficient divided by pi times aspect ratio. That is therefore the constant induced angle. Multiplying lift coefficient by induced angle gives induced drag coefficient equal to lift coefficient squared divided by pi times aspect ratio. This is the smallest induced drag any planar wing of that aspect ratio can achieve at that lift coefficient. Many people confuse the elliptical loading with an elliptical planform. An elliptical planform with thin-airfoil sections and no twist does produce elliptical loading, but the ideal is the circulation distribution, not the outline. A rectangular or tapered wing with carefully chosen twist can approximate elliptical loading closely.

- **Proof:** With only the first sine mode, the downwash sum collapses to a single constant. Total lift gives lift coefficient pi AR A one, so the induced angle A one equals lift coefficient divided by pi AR, and induced drag coefficient is lift coefficient times induced angle.
- **Example:** At lift coefficient zero point six and aspect ratio eight, induced drag coefficient is zero point zero one four three two and induced angle is one point three seven degrees.

## [08:59] Inside the lifting-line and induced-drag labs  
`example` · 240 words · est. 96 s
*Concepts:* lifting-line-theory, induced-drag-span-efficiency, aspect-ratio-lift-slope
*Interactive visual:* `InteractiveEquation`

Use the first interactive equation to watch lifting-line theory run. Two sliders set geometric angle of attack and aspect ratio; the readout solves the lifting-line equation for an untwisted rectangular wing and reports lift coefficient, first Fourier coefficient, the induced drag factor delta, span efficiency, induced drag coefficient, and the induced angle at midspan. At six degrees and aspect ratio eight, lift coefficient is zero point five zero seven, span efficiency is zero point nine three seven, and induced drag coefficient is zero point zero one zero nine. Notice that the lift coefficient is lower than the two-dimensional section value zero point six five eight. Raise angle of attack and lift grows linearly while induced drag grows with the square of lift, so drag rises faster. Raise aspect ratio at fixed angle and lift climbs toward the two-dimensional value while induced drag falls. Now open the second interactive equation, which takes lift coefficient, aspect ratio and span efficiency directly. At lift coefficient zero point six, aspect ratio eight and span efficiency zero point nine five, induced drag is zero point zero one five one and the drag-equivalent induced angle is one point four four degrees. With ideal span efficiency one it would be zero point zero one four three and one point three seven degrees. Double lift coefficient and watch induced drag quadruple. Double aspect ratio and watch it halve. Set span efficiency to one to recover the elliptical result.

- **Example:** The first live equation solves a rectangular untwisted wing by a twelve-term lifting-line approximation. At six degrees and aspect ratio eight it gives lift coefficient zero point five zero seven, span efficiency zero point nine three seven, and induced drag coefficient zero point zero one zero nine. The second live equation computes induced drag from lift coefficient, aspect ratio and span efficiency directly.
- **Why does this work?:** Compare the two: the rectangular wing at the same aspect ratio has span efficiency below one because its loading is fuller than elliptical. The second equation shows how quickly induced drag grows with lift coefficient and shrinks with aspect ratio.

## [10:35] Aspect ratio, lift slope, and the total drag polar  
`rigor` · 254 words · est. 102 s
*Concepts:* aspect-ratio-lift-slope, induced-drag-span-efficiency
*Visual equation:* `a=\frac{a_0}{1+a_0/(\pi AR)},\qquad C_D=C_{D,0}+\frac{C_L^2}{\pi e AR}`

Aspect ratio enters the lift curve as well as the drag. On an elliptical wing the section relation says lift coefficient equals section slope times the difference between geometric and induced angle, and the induced angle is lift coefficient divided by pi times aspect ratio. Solving for lift coefficient gives the finite-wing lift slope: section slope divided by one plus section slope divided by pi times aspect ratio. With the thin-airfoil value two pi per radian, this becomes two pi times aspect ratio divided by aspect ratio plus two. At aspect ratio eight the slope is five point zero three per radian, or zero point zero eight seven seven per degree, below the two-dimensional value six point two eight per radian. The slope increases with aspect ratio and approaches the section value from below. Now build the total drag. Parasite drag, from skin friction and form pressure, depends only weakly on lift; induced drag grows with lift coefficient squared. Adding them gives the drag polar. Dividing by lift coefficient reveals that the best lift-to-drag ratio occurs where parasite drag and induced drag are equal. That lift coefficient is the square root of pi times span efficiency times aspect ratio times parasite drag coefficient, and the maximum ratio is one half the square root of pi times span efficiency times aspect ratio divided by parasite drag coefficient. This is why long-range aircraft want high aspect ratio and low parasite drag, while short-field performance wants low wing loading and high lift devices, a different trade entirely.

- **Notation:** a zero is the two-dimensional section lift slope, about two pi per radian for a thin airfoil. C D zero is parasite drag coefficient, and e is span efficiency.
- **Example:** For an elliptical wing with aspect ratio eight and section slope two pi, the lift slope is two pi divided by one plus two over eight, which is five point zero three per radian. The maximum lift-to-drag ratio occurs when parasite and induced drag are equal.

## [12:16] Worked example: aspect ratio eight in cruise  
`example` · 289 words · est. 116 s
*Concepts:* elliptical-loading, aspect-ratio-lift-slope, induced-drag-span-efficiency
*Visual equation:* `C_{D,i}=0.01432,\quad \alpha_i=1.368^\circ,\quad \alpha=6.839^\circ,\quad L/D=17.48`

Let us work an elliptical wing with aspect ratio eight, section slope two pi per radian, and zero-lift angle zero. It cruises at lift coefficient zero point six with parasite drag coefficient zero point zero two. First compute induced drag: lift coefficient squared is zero point three six, divided by eight pi gives zero point zero one four three two. The induced angle is lift coefficient divided by eight pi, which is zero point zero two three eight seven radians, or one point three seven degrees. The section itself needs a lift coefficient of zero point six, which for slope two pi requires zero point zero nine five four nine radians, or five point four seven degrees. Adding the induced angle gives geometric angle six point eight four degrees. At that same geometric angle a two-dimensional section would produce lift coefficient about zero point seven five, so downwash has removed about twenty percent of the lift. Now add parasite drag: total drag coefficient is zero point zero two plus zero point zero one four three two, or zero point zero three four three two. Lift-to-drag ratio is zero point six divided by that, about seventeen point five. If span efficiency drops to zero point nine, induced drag rises to zero point zero one five nine two, total drag to zero point zero three five nine two, and the ratio falls to sixteen point seven, about four and a half percent lower. Finally check the optimum: the lift coefficient for maximum lift-to-drag ratio is the square root of pi times eight times zero point zero two, about zero point seven one, and the maximum ratio is about seventeen point seven. Cruising at zero point six is close to the optimum.

- **Example:** At lift coefficient zero point six, aspect ratio eight and section slope two pi, induced drag is zero point zero one four three two and induced angle is one point three seven degrees. Section angle is five point four seven degrees, so geometric angle is six point eight four degrees.

## [14:12] Induced drag is not friction  
`misconception` · 189 words · est. 76 s
*Concepts:* induced-drag-span-efficiency, finite-wing-downwash

A common misconception is that induced drag is a kind of friction, so it would vanish if viscosity vanished. It would not. The lifting-line calculation that gives lift coefficient squared divided by pi times aspect ratio uses no viscosity at all. The drag appears because the local lift is perpendicular to the local relative wind, and the wing's own trailing vortices tilt that wind downward. Viscosity is what enforces the Kutta condition, creates skin friction, and causes separation and stall, but it is not the source of induced drag. The word induced refers to the induced angle of attack, the angle by which downwash tilts the lift vector. In the total drag polar, skin-friction and form drags are collected into parasite drag, while induced drag is the lift-dependent term. Both matter: on a short, highly loaded wing at low speed, induced drag can dominate, while on a long slender wing at high speed, parasite drag dominates. Treating induced drag as friction leads to wrong design conclusions, such as expecting surface polishing or laminar flow to remove a drag component that actually depends on span, lift distribution, and aspect ratio.

- **Why does this work?:** Induced drag comes from the backward tilt of lift by the wing's own downwash. Viscosity is not needed in the lifting-line derivation, and an inviscid wing of finite span still has induced drag. Skin friction and form drag belong to parasite drag.
- **Example:** Even with zero viscosity, a wing of aspect ratio eight at lift coefficient zero point six has induced drag coefficient zero point zero one four three.

## [15:28] From horseshoe vortices to wing design and wake energy  
`research` · 222 words · est. 89 s
*Concepts:* lifting-line-theory, induced-drag-span-efficiency, aspect-ratio-lift-slope

Lifting-line theory is not just a historical stepping stone; it is the conceptual core of modern low-order wing analysis. Vortex-lattice methods discretize a wing into many horseshoe vortices, solve for their strengths by requiring flow tangency at control points, and recover span loading, lift and induced drag for swept, tapered and twisted planforms. Lifting-surface methods spread vorticity over both chord and span for short, swept or low-aspect-ratio wings where the lifting line is a poor approximation, and nonlinear lifting-line methods replace the linear section curve with measured or computed data to follow separation. Modern design adds high-fidelity simulation and optimization. Adjoint Reynolds-averaged Navier–Stokes gives gradients of drag with respect to hundreds of shape parameters, and the optimizer trades span, twist, camber and sweep against structural weight and stall margin. Aeroelastic tailoring uses the wing's bending and twisting under load so that the span loading approaches elliptical at cruise. Winglets and nonplanar tips spread the trailing wake to cut induced drag for a given projected span. Far-field analyses of the wake connect induced drag to kinetic energy left in the Trefftz plane, which also underlies formation-flight savings and wind-farm wake steering. Data-driven surrogates and reinforcement learning are increasingly used to search these design spaces, but reliable extrapolation still rests on the conservation laws, the Kutta condition, and the mode structure we derived here.

- **AI / research connection:** Machine-learning surrogates can explore wing planforms quickly, but they are trained on lifting-line, vortex-lattice, or CFD solvers; the quadratic induced-drag structure and the elliptical optimum remain physical constraints.
- **Prerequisites:** Vortex-lattice methods discretize a planform with many horseshoe vortices and impose flow tangency at control points. Adjoint CFD adds viscosity and compressibility when high-fidelity shape optimization is needed.

## [16:56] Active recall: lifting-line Fourier results  
`recall` · 27 words · est. 11 s
*Concepts:* lifting-line-theory, induced-drag-span-efficiency

**Question:** Active recall. Write the Fourier representation of spanwise circulation in lifting-line theory, and give the lift coefficient, induced angle, and induced drag in terms of the coefficients.

*Model answer (revealed after the thinking pause):* Circulation is two b V infinity times the sum of A n sine n theta, with y equal to b over two cosine theta. Lift coefficient is pi AR A one, induced angle is the sum of n A n sine n theta divided by sine theta, and induced drag is pi AR times the sum of n times A n squared.

## [17:07] Answer: only A one lifts, every mode drags  
`recall` · 204 words · est. 82 s
*Concepts:* lifting-line-theory, induced-drag-span-efficiency

Write the span coordinate as y equals b over two times cosine theta, with theta running from zero at one tip to pi at the other. The circulation is two b V infinity times the sum over n of A n sine n theta. For a symmetric loading only odd sine terms appear. The local lift per unit span is density times freestream speed times circulation, and integrating along the span picks out only the first sine mode because the sines are orthogonal against sine theta. That gives lift coefficient equal to pi times aspect ratio times A one. The induced angle of attack is the sum over n of n A n sine n theta divided by sine theta, which is the downwash angle at each station. The induced drag coefficient is pi times aspect ratio times the sum of n times A n squared. Every harmonic with n greater than one adds drag without adding lift, so the lowest drag at fixed span and lift occurs when only A one is present. That is the elliptical loading, with constant induced angle equal to lift coefficient divided by pi AR and induced drag coefficient equal to lift coefficient squared divided by pi AR.

## [18:29] Active recall: why elliptical loading is optimal  
`recall` · 28 words · est. 11 s
*Concepts:* elliptical-loading, aspect-ratio-lift-slope, induced-drag-span-efficiency

**Question:** Active recall. Why does elliptical loading minimize induced drag at fixed span and lift, and how do aspect ratio and span efficiency enter induced drag and lift slope?

*Model answer (revealed after the thinking pause):* In the Fourier series, lift depends only on A one while induced drag is proportional to the sum of n A n squared. At fixed lift A one is fixed and every higher coefficient adds positive drag, so higher modes vanish at the minimum, giving elliptical loading. Induced drag is lift coefficient squared divided by pi e AR, and the elliptical lift slope is a zero divided by one plus a zero over pi AR.

## [18:40] Answer: a positive sum of squares and the aspect-ratio trade  
`recall` · 209 words · est. 84 s
*Concepts:* elliptical-loading, aspect-ratio-lift-slope, induced-drag-span-efficiency

Because the sine functions are orthogonal, total lift picks out only the first Fourier coefficient A one, while induced drag is a weighted sum of squares of all the coefficients with weights n. At fixed span and fixed total lift, A one is fixed by the lift coefficient relation. Every additional coefficient A two, A three and so on contributes a positive term to drag and nothing to lift. The minimum therefore sets all of them to zero, leaving a single sine mode. In physical coordinates that is a half-elliptical circulation distribution, maximum at midspan and zero at the tips, and it produces uniform downwash across the span. General loadings use span efficiency e equal to one divided by one plus delta, where delta is the weighted sum of the higher coefficients squared divided by A one squared. Induced drag coefficient is lift coefficient squared divided by pi e times aspect ratio. At fixed lift, doubling aspect ratio halves induced drag. The elliptical wing lift slope is section slope divided by one plus section slope divided by pi AR, which rises toward the two-dimensional slope as aspect ratio grows. Real wings use taper, twist and winglets to bring span efficiency close to one while managing stall and structural weight.

## [20:03] Synthesis: a finite wing pays for lift with trailing vorticity  
`synthesis` · 266 words · est. 106 s
*Concepts:* finite-wing-downwash, vortex-filament-biot-savart, lifting-line-theory, elliptical-loading, induced-drag-span-efficiency, aspect-ratio-lift-slope
*Visual equation:* `C_{D,i}=\frac{C_L^2}{\pi e\,AR},\qquad a=\frac{a_0}{1+a_0/(\pi AR)}`

Let us assemble the chapter. A finite wing cannot keep the high pressure below and the low pressure above separate at its tips, so vorticity trails downstream and rolls into tip vortices. The downwash between them tilts the local relative wind and the local lift, reducing the effective angle of attack and creating induced drag. Vortex filaments obey the Biot–Savart law, and Helmholtz's theorems ensure that trailing vorticity forms continuous tubes that conserve circulation and cannot end in the fluid. Prandtl's lifting-line theory models the wing as a bound vortex line with varying circulation and a trailing sheet. Expanding circulation in a Fourier sine series turns the lifting-line equation into a linear algebraic system. Total lift depends only on the first coefficient, while induced drag is a positive sum over all modes. The unique minimum at fixed span and lift is elliptical loading, with uniform downwash, span efficiency one, induced angle equal to lift coefficient divided by pi times aspect ratio, and induced drag coefficient equal to lift coefficient squared divided by pi times aspect ratio. Aspect ratio controls the scale: induced drag falls as one over aspect ratio, and the lift slope rises toward the two-dimensional section value. Adding parasite drag produces the drag polar and the maximum lift-to-drag ratio at the lift coefficient where the two drags match. Taper, twist, winglets and aeroelastic tailoring are practical tools for approaching elliptical loading while protecting stall and limiting structural weight. Next we move fully into three dimensions, where point sources and doublets, flow over a sphere, and the vorticity theorems developed here describe three-dimensional lifting flows.

- **Prerequisites:** Before moving on, be able to explain trailing vortices and downwash, write the lifting-line Fourier results, derive the elliptical induced drag, and compute the effect of aspect ratio and span efficiency on drag and lift slope.
- **Why does this work?:** The spanwise loading is the central object. It sets lift through A one, downwash through all modes, and induced drag through a positive sum of squares minimized only by elliptical loading.
