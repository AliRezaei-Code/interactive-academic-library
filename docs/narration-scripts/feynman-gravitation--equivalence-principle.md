# The Principle of Equivalence

**Book:** `feynman-gravitation`  
**Lecture:** `equivalence-principle`  
**Chapter:** `equivalence-principle`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 12 · **Words:** 1430 · **Estimated narration time:** 10 min at 150 wpm

> A lecture on Lecture 7 of Feynman's Lectures on Gravitation: why inertial and gravitational mass coincide, how an accelerating rocket predicts gravitational redshift, and why local flatness plus tidal curvature replaces Newtonian gravity with geometry.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] The mysterious equality of two masses  
`opening` · 138 words · est. 55 s
*Concepts:* equivalence-principle
*Visual equation:* `m_i\mathbf a = m_g\mathbf g \quad\Longrightarrow\quad \mathbf a = \frac{m_g}{m_i}\mathbf g`
*Interactive visual:* `EquivalencePrincipleLab`

Welcome to Lecture 7 of Feynman's Lectures on Gravitation, the principle of equivalence. In Newtonian gravity there are two notions of mass. Inertial mass measures resistance to acceleration: force equals inertial mass times acceleration. Gravitational mass measures how strongly a body is pulled by gravity. Nothing in Newton's laws requires them to be equal. Yet experiment shows they are equal to extraordinary precision: feathers and hammers in vacuum fall at the same rate, different elements fall alike, and satellite experiments confirm the equality to better than one part in ten to the fifteenth. Why should that be? Einstein made this coincidence the foundation of general relativity. If inertial and gravitational mass are equal, then in a freely falling elevator everything floats beside you, just as it would in deep space far from any mass. Locally, gravity has disappeared.

## [00:55] The freely falling elevator and the accelerating rocket  
`intuition` · 158 words · est. 63 s
*Concepts:* equivalence-principle

Imagine a windowless room. In one scenario it sits on the surface of the Earth. You drop a ball and it falls to the floor with acceleration about nine point eight metres per second squared. In a second scenario the room floats in deep space, far from any planet, but a rocket engine accelerates it upward at exactly nine point eight metres per second squared. In that room, if you drop a ball, the floor accelerates up to meet it and you measure the same acceleration. No experiment performed entirely inside the room can distinguish the two situations. This is Einstein's equivalence principle, sharpened by the observation that inertial and gravitational mass are equal. It applies to all local physics, not just mechanics. Light, atoms, clocks, electromagnetic waves: inside a small freely falling laboratory they should behave as in special relativity in empty space. The word small is essential, and we will see why in a few minutes.

- **Example:** Stand in a windowless room. It rests on Earth's surface: you feel pressed to the floor. Now put the same room far in space accelerating upward at 9.81 m/s². Every local experiment feels identical.
- **Why does this work?:** Because inertial mass equals gravitational mass, every object in the room falls at the same rate relative to the floor, so the room appears at rest in a uniform gravitational field.

## [01:58] Light climbing in a rocket: gravitational redshift  
`rigor` · 189 words · est. 76 s
*Concepts:* gravitational-redshift
*Visual equation:* `\frac{\Delta f}{f} \approx -\frac{a h}{c^2} = -\frac{g h}{c^2}`
*Interactive visual:* `EquivalencePrincipleLab`

The equivalence principle makes a striking prediction about time. Imagine a rocket in deep space accelerating upward at acceleration a. A lamp at the floor emits light upward to a detector at the ceiling, a height h above. How long does the light take to reach the ceiling? About h over c. During that time, the ceiling is accelerating upward, so when the light arrives it is moving away from where the light was emitted at speed a times h over c. A receiver moving away sees a Doppler redshift: the frequency drops by the received speed divided by c, which is a h over c squared. Now invoke the equivalence principle. An accelerating rocket is locally indistinguishable from a room at rest in a uniform gravitational field of strength g equal to a. Therefore light climbing height h in gravity must lose the same fraction of frequency, g h over c squared. Equivalently, a clock at the ceiling runs faster than a clock at the floor by the fraction g h over c squared. Light climbing out of a gravitational well is redshifted; light falling in is blueshifted.

- **Proof:** Light takes time $h/c$ to cross the rocket. During that time the ceiling recedes at speed $ah/c$, giving Doppler shift $-ah/c^2$. The equivalence principle replaces $a$ by $g$.
- **Notation:** $h$ is the height between emitter and receiver, $a$ the rocket acceleration, $g$ the gravitational field strength, $c$ the speed of light.

## [03:14] Pound–Rebka and the scale of the effect  
`example` · 154 words · est. 62 s
*Concepts:* gravitational-redshift
*Visual equation:* `z = \frac{gh}{c^2} \approx 2.46\times10^{-15}\ \ (h=22.5\ \mathrm m)`

Let us put in numbers. On Earth, g is nine point eight one, c squared is about nine times ten to the sixteen. For a height of twenty-two point five metres, the fractional redshift is about two point four six times ten to the minus fifteen. That is equivalent to a Doppler velocity of only zero point seventy-four micrometres per second, slower than a crawling insect. In 1960 Robert Pound and Glen Rebka sent fourteen point four kiloelectronvolt gamma rays from iron-57 up a twenty-two point five metre tower at Harvard and measured the shift using the Mössbauer effect, whose gamma-ray lines are exceptionally sharp. Moving the source at the equivalent velocity cancelled the gravitational shift. Modern optical clocks are now so accurate that they detect a height difference of a few centimetres. This is not an exotic effect; it is a practical systematic in satellite navigation and in comparing clocks across a laboratory.

- **Example:** For $h=22.5$ m on Earth, $z\approx2.46\times10^{-15}$, equivalent to a Doppler velocity of only $0.74\,\mu$m/s. Pound and Rebka measured this shift in 1960 with iron-57 gamma rays.
- **AI / research connection:** Modern optical clocks are so precise they can detect gravitational redshift from a height difference of a few centimetres; this is a systematic effect that must be corrected in geodetic clock networks and satellite timing.

## [04:15] Local flatness, the metric and geodesics  
`rigor` · 172 words · est. 69 s
*Concepts:* metric-tensor, curved-spacetime, proper-time
*Visual equation:* `ds^2 = g_{\mu\nu}(x)\,dx^\mu dx^\nu,\qquad d\tau=\frac{ds}{c}`

How do we turn this into a theory of gravity? The equivalence principle says that at any event we can choose a freely falling frame in which physics looks locally special-relativistic. In that frame the spacetime interval is c squared dt squared minus dx squared minus dy squared minus dz squared. In arbitrary coordinates, the same invariant interval is written with a metric tensor g sub mu nu of x: ds squared equals g sub mu nu dx mu dx nu. The metric encodes gravitational redshift through its time-time component and spatial geometry through its spatial components. At each event we can choose coordinates where the metric equals the Minkowski metric and its first derivatives vanish. But the second derivatives cannot all be removed if spacetime is curved. Free particles follow geodesics, worldlines of extremal proper time. In a freely falling frame a geodesic is a straight line. In curved coordinates it may look accelerated, but no force is pushing it. The Earth orbits the Sun along a geodesic in curved spacetime.

- **Proof:** At any event choose freely falling coordinates: $g_{\mu\nu}=\eta_{\mu\nu}$ and first derivatives vanish. The Christoffel symbols vanish there, so free particles have zero coordinate acceleration at that event.
- **Notation:** $g_{\mu\nu}$ is a symmetric 4×4 tensor field; repeated indices are summed; timelike intervals have $ds^2>0$ with signature $+---$.

## [05:24] Why gravity cannot be transformed away globally  
`misconception` · 186 words · est. 74 s
*Concepts:* curved-spacetime, equivalence-principle
*Visual equation:* `\frac{D^2\xi^i}{d\tau^2} = -R^i{}_{0j0}\,\xi^j`

Here is the subtle point that prevents gravity from being merely a fictitious force like centrifugal force. The equivalence principle is local. Drop two apples side by side inside a freely falling elevator near Earth. If Earth's field were perfectly uniform, they would stay side by side at rest relative to the elevator. But Earth's field points toward the centre of the Earth. Both apples are pulled slightly inward, so their horizontal separation slowly shrinks. Drop two apples one above the other, and the lower one feels slightly stronger gravity than the upper one, so their vertical separation grows. These relative accelerations are tidal forces. In differential geometry they are described by the geodesic deviation equation, where the Riemann curvature tensor gives the relative acceleration of nearby freely falling particles. A uniform acceleration produces no tidal tensor; a real gravitational field does. The Riemann tensor is a tensor, so if it is nonzero in one coordinate system it is nonzero in every coordinate system. That is why gravity as a field is real, even though its uniform part is locally removable: curvature is the invariant residue.

- **Why does this work?:** Only the uniform part of gravity is removable by going to a freely falling frame. Tidal relative accelerations are encoded in the Riemann curvature tensor, which cannot be zeroed by any coordinate choice if spacetime is curved.
- **Proof:** In Fermi normal coordinates along a geodesic, nearby geodesics obey the geodesic deviation equation. In the Newtonian limit, $R^i{}_{0j0}$ is the tidal tensor $\partial_i\partial_j\Phi$, whose trace is proportional to density.

## [06:38] Feynman's spin-two gravity and modern tests  
`research` · 131 words · est. 52 s
*Concepts:* equivalence-principle, graviton

Feynman's lectures take a route different from standard general relativity. He begins with a massless spin-two field in flat spacetime and asks what a consistent quantum field theory of such a particle would look like. The answer forces universal coupling to energy and momentum, nonlinear self-interactions, and ultimately the geometric equations of Einstein. The equivalence principle is not an extra assumption in that approach; it is a consistency condition. Today the equivalence principle is tested with torsion balances, lunar laser ranging, atom interferometers and the MICROSCOPE satellite. Gravitational-wave detectors like LIGO measure tidal strain, directly sensing the Riemann curvature in action as a passing wave stretches space in one direction and squeezes it in another. And the spin-two picture of the graviton remains the organising principle for attempts to quantise gravity.

- **AI / research connection:** The same geometry-first thinking appears in machine learning as metric learning and equivariant networks: distances are not fixed Euclidean quantities but learned structures constrained by symmetry.
- **Proof:** In Feynman's field-theory approach, a massless spin-2 field must couple universally to the energy-momentum tensor for consistency. Self-interactions forced by the coupling reconstruct the nonlinear Einstein equations; the geometric equivalence principle emerges from quantum field consistency.

## [07:31] Active recall: local versus global equivalence  
`recall` · 17 words · est. 7 s
*Concepts:* equivalence-principle, curved-spacetime

**Question:** Active recall. Why can gravity be removed by a freely falling frame only locally and not globally?

*Model answer (revealed after the thinking pause):* The freely falling frame removes the uniform first-derivative part of the field. But tidal relative accelerations of nearby particles are described by the Riemann curvature tensor, built from second derivatives of the metric. If curvature is nonzero, no coordinate choice can make it vanish; only at a single point or along a small region can the field be made to look uniform.

## [07:37] Answer: tidal curvature is invariant  
`recall` · 94 words · est. 38 s
*Concepts:* curved-spacetime

At any single event you can choose freely falling coordinates where the metric equals the Minkowski metric and its first derivatives vanish, so the Christoffel symbols vanish and gravity disappears to first order. But the Riemann curvature tensor involves second derivatives of the metric and cannot be made zero by a coordinate transformation if spacetime is curved. Physically it shows up as tidal forces: two nearby freely falling apples converge toward Earth's centre if separated horizontally and separate vertically. That relative acceleration cannot be transformed away. Gravity is locally like acceleration, globally like geometry.

## [08:15] Active recall: How does the accelerating rocket thought experiment pred  
`recall` · 10 words · est. 4 s

**Question:** How does the accelerating rocket thought experiment predict gravitational redshift?

*Model answer (revealed after the thinking pause):* Light emitted at the floor takes about h over c to reach the ceiling. During that time the ceiling accelerates away and gains speed a h over c, producing a first-order Doppler redshift a h over c squared. By the equivalence principle the same shift occurs in a uniform gravitational field g equals a, so light climbing height h is redshifted by g h over c squared.

## [08:19] Answer: How does the accelerating rocket thought experiment predic  
`recall` · 47 words · est. 19 s

In the rocket the ceiling runs away from the light while the light is in flight, producing a Doppler redshift a h over c squared. The equivalence principle replaces a by g. That gives gravitational redshift g h over c squared and means upper clocks run faster.

## [08:38] Synthesis: gravity is geometry  
`synthesis` · 134 words · est. 54 s
*Concepts:* equivalence-principle, gravitational-redshift, metric-tensor, curved-spacetime
*Visual equation:* `d\tau^2 = \frac{1}{c^2}g_{\mu\nu}\,dx^\mu dx^\nu,\qquad \frac{\Delta f}{f}\approx\frac{\Delta\Phi}{c^2}`

Let us bring the lecture together. Inertial and gravitational mass are equal, so a small freely falling frame is indistinguishable from an inertial frame in empty space. An accelerating rocket therefore predicts gravitational redshift: light climbing a height h loses a fraction g h over c squared of its frequency, and higher clocks run faster. This effect is tiny on Earth but measurable with Mössbauer gamma rays and optical clocks. Globally, gravity cannot be transformed away because tidal accelerations of nearby free particles are invariant curvature, described by the Riemann tensor. The metric tensor g sub mu nu encodes local distances and time intervals; freely falling particles follow geodesics; and Einstein's field equations relate curvature to energy and momentum. In the following lectures Feynman turns this geometric insight into the field equations of gravity.

- **Prerequisites:** Make sure you understand why primed frames tilt toward the light cone and why proper time is invariant before tackling the field equations.
