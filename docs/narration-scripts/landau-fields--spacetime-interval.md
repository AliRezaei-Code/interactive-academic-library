# The Principle of Relativity and the Spacetime Interval

**Book:** `landau-fields`  
**Lecture:** `spacetime-interval`  
**Chapter:** `spacetime-interval`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 1743 · **Estimated narration time:** 12 min at 150 wpm

> A lecture on the opening of Landau and Lifshitz's Classical Theory of Fields: why absolute simultaneity fails, how to derive the Lorentz transformation from linearity and light invariance, and how the interval and proper time encode spacetime geometry.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why space and time cannot stay separate  
`opening` · 164 words · est. 66 s
*Concepts:* special-relativity, spacetime-interval
*Visual equation:* `s^2 = c^2\Delta t^2 - |\Delta \mathbf r|^2`
*Interactive visual:* `LorentzExplorer`

Welcome to the Classical Theory of Fields. We begin with the principle of relativity. Imagine you are on a train moving at constant speed past a platform. A lamp at the centre of your carriage flashes. In your frame, the light reaches the front and back walls at the same instant. But an observer on the platform sees the back wall rushing toward the light and the front wall fleeing from it. Since the speed of light is the same in both directions for that observer too, the light reaches the back wall first. Who is right about simultaneity? Both are. That is the central shock of relativity: simultaneity is not absolute. Space and time must be merged into a single geometry, and the object that plays the role of distance in that geometry is not the Pythagorean distance you learned in school. It is the spacetime interval, s squared equals c squared delta t squared minus the squared length of the spatial separation.

## [01:05] The interval and its three causal types  
`intuition` · 151 words · est. 60 s
*Concepts:* spacetime-interval, light-cone
*Visual equation:* `s^2 > 0\ \text{timelike},\qquad s^2 < 0\ \text{spacelike},\qquad s^2 = 0\ \text{lightlike}`

Why this combination? A light signal emitted at the origin travels on the cone where spatial distance equals c times time. In every inertial frame light moves at speed c, so that relation must hold in every frame. The minus sign is what makes the light cone invariant. The sign of the interval then tells us whether two events can possibly be connected causally. If the interval is positive, there is enough time for a slower-than-light particle to travel between them; we call this timelike. If it is negative, the events are too far apart for any signal, even light, to connect them; this is spacelike. If it is zero, only light can connect them, and we say lightlike or null. For timelike events, all observers agree on which came first. For spacelike events, the order is not even invariant, but causality is safe because the events cannot influence each other.

- **Notation:** $s^2$ is a Lorentz-invariant quadratic form, not a squared Euclidean distance. We use units of length for $c\Delta t$ so both terms can be subtracted.
- **Why does this work?:** The minus sign is forced by requiring the speed of light to be invariant: a light ray has $|\Delta\mathbf r|=c\Delta t$, so it must have $s^2=0$ in every inertial frame.

## [02:06] Deriving the Lorentz transformation  
`rigor` · 282 words · est. 113 s
*Concepts:* lorentz-transformation, spacetime-interval
*Visual equation:* `ct' = \gamma(ct - \beta x),\qquad x' = \gamma(x - \beta ct)`

Let us derive the transformation between two inertial frames. Frame S prime moves at speed v along the x-axis of frame S. Homogeneity of space and time plus the requirement that uniform motion stays uniform force the transformation to be linear. Write x prime equals a x plus b c t, and c t prime equals d x plus e c t. A light pulse moving to the right has x equals c t; it must also satisfy x prime equals c t prime, so a plus b equals d plus e. A pulse moving left gives minus a plus b equals minus d plus e. Adding and subtracting these tells us a equals e and b equals d. Now the origin of the primed frame, where x prime equals zero, moves at x equals v t. Substituting gives zero equals a v t plus b c t, so b equals minus a v over c. The transformation now reads x prime equals a times x minus v t, and c t prime equals a times c t minus beta x, where beta is v over c. One factor remains: a. Use the invariance of the interval. Substituting our expressions into c squared t prime squared minus x prime squared gives a squared times the quantity one minus beta squared, times c squared t squared minus x squared. Setting this equal to the original interval for every event forces a squared equals one over one minus beta squared, so a is the Lorentz factor gamma. That gives the Lorentz boost: c t prime equals gamma times c t minus beta x, and x prime equals gamma times x minus beta c t.

- **Proof:** Linearity comes from homogeneity plus mapping inertial worldlines to inertial worldlines. Light invariance gives $a=e$ and $b=d$; the primed origin moving at $v$ gives $b=-a\beta$; preserving $c^2t^2-x^2$ gives $a=\gamma$.
- **Why does this work?:** Without the minus sign in the interval, a linear transformation preserving $c^2t^2+x^2$ would be an ordinary rotation mixing space and time with imaginary angles — not a boost between inertial frames.

## [03:58] Reading a Minkowski diagram  
`intuition` · 150 words · est. 60 s
*Concepts:* lorentz-transformation, light-cone
*Interactive visual:* `LorentzExplorer`

How do we picture this? Draw c t vertically and x horizontally. Light rays travel at forty-five degrees; they form the light cone. The lab frame is a rectangular grid. Now draw the axes of the boosted frame. The t prime axis is the worldline of the primed origin, x equals beta c t, so it tilts toward the light cone. The x prime axis is the set of events that are simultaneous with the origin in the primed frame. It also tilts, upward in the direction of motion. This tilt is the relativity of simultaneity. Look at the event B in the widget. Change beta and watch how its coordinates change, while the invariant interval on the right stays fixed. As beta approaches one, gamma grows without bound and the boosted axes flatten toward the light cone. This is why no massive observer can reach the speed of light.

- **Notation:** The vertical axis is $ct$, not $t$, so both axes are measured in the same units. The dashed yellow lines at 45° are light rays.
- **Example:** Select $\beta=0.6$ and move event B inside and outside the light cone. Inside, $s^2>0$ and all frames agree B is in the future; outside, $s^2<0$ and the time order can flip.

## [04:58] Worked numbers: a muon reaches the ground  
`example` · 170 words · est. 68 s
*Concepts:* proper-time, lorentz-transformation
*Visual equation:* `\gamma\approx 10.01,\qquad \Delta t=\gamma\Delta\tau\approx 22\ \mu\mathrm s,\qquad d=v\Delta t\approx 6.6\ \mathrm{km}`

Let us work the classic muon example carefully. Cosmic rays create muons high in the atmosphere. A typical fast muon has speed zero point nine nine five times the speed of light, and its rest-frame lifetime is two point two microseconds. Compute the Lorentz factor: one minus beta squared is one minus zero point nine nine zero zero two five, which is zero point zero zero nine nine seven five. The square root is about zero point zero nine nine nine, so gamma is about ten point zero one. Creation and decay happen at the same place in the muon's own frame, so two point two microseconds is proper time. In the Earth frame the lifetime is gamma times proper time, about twenty-two microseconds. Travelling at zero point nine nine five c for twenty-two microseconds covers about six point six kilometres. Without time dilation it would travel only about six hundred sixty metres and never reach the ground from high altitude. Muon survival is direct experimental proof of time dilation.

- **Example:** A muon with $v=0.995c$ has $\gamma=1/\sqrt{1-0.995^2}\approx10.01$. With proper lifetime $2.20\ \mu$s, the lab lifetime is about $22.0\ \mu$s and the lab distance about $6.58$ km — far longer than the $0.66$ km it would travel without time dilation.
- **Why does this work?:** Creation and decay occur at the same place in the muon's rest frame, so $\Delta\tau$ is proper time. In the lab frame the muon moves between the two events, so $\Delta t=\gamma\Delta\tau$.

## [06:06] Proper time: the clock everyone agrees on  
`rigor` · 142 words · est. 57 s
*Concepts:* proper-time, spacetime-interval
*Visual equation:* `d\tau = \frac{ds}{c} = dt\sqrt{1 - v^2/c^2}`

The interval lets us define time in a frame-independent way. A clock carried along a worldline measures proper time, d tau equals d s over c, which equals d t times the square root of one minus v squared over c squared. Think of a muon created by a cosmic ray high in the atmosphere. In its own frame it lives two point two microseconds. At ninety-nine point five percent of the speed of light, gamma is about ten. In the Earth frame it therefore lives about twenty-two microseconds and travels roughly six point six kilometres, which is why muons reach the ground at all. The longest proper time between two timelike separated events is along the straight, unaccelerated worldline. That is the twin paradox: the twin who accelerates turns around, changes inertial frame, and ages less. The straight-line twin ages most.

- **Example:** A muon with $\gamma\approx 10$ and rest lifetime $2.2\ \mu s$ lives about $22\ \mu s$ in the lab and travels roughly $6.6$ km before decaying.
- **Why does this work?:** Proper time is the spacetime analogue of arc length: it is the integral of the invariant interval along a worldline, so every observer agrees on the number a carried clock records.

## [07:03] Why the transformation has to be linear  
`rigor` · 151 words · est. 60 s
*Concepts:* special-relativity, symmetry

You may wonder why we assumed x prime and t prime are linear in x and t. There are three good reasons. Physically, an inertial frame is defined by the fact that free particles move in straight lines at constant speed. If the coordinate change were nonlinear, uniform motion in one frame could look accelerated in another, which would invent forces out of nothing. Second, homogeneity of space and time says no location or instant is special, so the transformation of a small interval cannot depend on where it sits. Third, a transformation that preserves the light cone must map straight light rays to straight light rays, and a fundamental theorem of affine geometry says any bijection taking straight lines to straight lines is affine-linear, that is, linear plus a possible shift of origin. So linearity is not an approximation for small velocities; it is forced by the structure of spacetime.

- **Why does this work?:** Homogeneity means no point in spacetime is special, so differences of coordinates determine differences of transformed coordinates. Collinearity-preserving bijections of affine space are affine-linear.
- **AI / research connection:** Lorentz-equivariant neural networks enforce this group action directly on learned representations, so predictions transform consistently under boosts rather than learning the symmetry only approximately from data.

## [08:04] Simultaneity can flip, and that is not a paradox  
`misconception` · 107 words · est. 43 s
*Concepts:* spacetime-interval, special-relativity
*Visual equation:* `A=(0,0),\quad B=(0,1),\quad \beta=0.6 \;\Rightarrow\; ct'_B=-0.75`

Here is a paradox people often raise. Take two events simultaneous in the lab, separated by one light-second, so s squared is negative. Boost by beta equals zero point six. The event with positive x now has a negative time coordinate in the primed frame: it happens before the other event. Did relativity break causality? No. The events are spacelike: no signal, not even light, can travel from one to the other. Time ordering has no causal meaning for such pairs. For timelike separated events, where a cause could influence an effect, all Lorentz frames preserve the order. Causality lives inside the light cone, not outside it.

- **Why does this work?:** The events are spacelike separated ($s^2=-1$), so no causal signal connects them. Their time order is coordinate-dependent, not physical.
- **Proof:** Lorentz invariance preserves the sign of $s^2$, hence the causal classification. It does not preserve the sign of $\Delta t$ for spacelike separations.

## [08:46] From Minkowski geometry to gravity and machine learning  
`research` · 114 words · est. 46 s
*Concepts:* spacetime-interval, lorentz-transformation

In Landau and Lifshitz, this chapter is just the doorway. The interval becomes the metric of general relativity, where the metric tensor varies from point to point and gravity is its curvature. Local Lorentz invariance survives at every event, in the tangent space, even when no global inertial frame exists. In particle physics, the invariant interval and four-momentum are how detectors reconstruct decays and collisions. And in modern machine learning, geometric deep learning asks networks to respect symmetries exactly. A Lorentz-invariant network guarantees that if you boost the input four-vectors, the output scalar prediction does not change. That is the same logic we used to derive the boost, now used as an architectural prior.

- **AI / research connection:** Geometric deep learning uses group-equivariant architectures. Lorentz-invariant networks take four-vectors and produce scalar predictions unchanged by boosts, useful for collider physics and relativistic simulation.

## [09:32] Active recall: why a minus sign?  
`recall` · 22 words · est. 9 s
*Concepts:* spacetime-interval

**Question:** Active recall. Pause and explain: why does the spacetime interval have a minus sign between the time term and the spatial terms?

*Model answer (revealed after the thinking pause):* Because light must have zero interval in every frame. A light ray has spatial distance equal to c times the time difference, so c²Δt² − |Δr|² must vanish. Preserving this quadratic form under changes of frame is what produces the Lorentz group instead of ordinary rotations.

## [09:41] Answer: the light cone is invariant  
`recall` · 103 words · est. 41 s
*Concepts:* spacetime-interval

The minus sign is fixed by the invariance of the speed of light. In every inertial frame, light satisfies spatial distance equals c times elapsed time, so the combination c squared delta t squared minus delta r squared must be zero for every light ray. A quadratic form with a plus sign would treat time like a fourth space dimension and would not keep the light cone invariant; boosts would not exist, only rotations. The Minkowski signature, one minus sign and three plus signs, is what makes Lorentz boosts hyperbolic rotations that preserve the light cone and leave the speed of light universal.

## [10:22] Active recall: What is proper time, and why do all observers agree on i  
`recall` · 12 words · est. 5 s

**Question:** What is proper time, and why do all observers agree on it?

*Model answer (revealed after the thinking pause):* Proper time is the time measured by a clock carried along a worldline: d tau equals ds over c, which equals dt times the square root of one minus v squared over c squared. It is the integral of the invariant interval along the worldline, so every inertial observer computes the same number for the clock reading between two events on that worldline.

## [10:27] Answer: What is proper time, and why do all observers agree on it?  
`recall` · 48 words · est. 19 s

Proper time is carried clock time. It is the spacetime arc length divided by c, the integral of the invariant interval along the worldline. Because the interval is Lorentz invariant, all observers agree on the proper time elapsed along a given clock worldline. Straight timelike worldlines maximize it.

## [10:46] Synthesis: geometry of spacetime  
`synthesis` · 127 words · est. 51 s
*Concepts:* spacetime-interval, lorentz-transformation, proper-time
*Visual equation:* `s^2 = c^2\Delta t^2 - \Delta x^2 - \Delta y^2 - \Delta z^2`

Let us summarise. The constancy of the speed of interaction destroys absolute simultaneity and forces a four-dimensional geometry. The invariant quantity is the interval, s squared equals c squared delta t squared minus delta x squared minus delta y squared minus delta z squared. Its sign tells us whether two events are causally connectable: timelike, spacelike, or lightlike. Coordinate changes between inertial frames are Lorentz boosts, linear maps that preserve the interval and tilt the axes toward the light cone. Along a worldline, the invariant length divided by c is proper time, the time read by a carried clock. Straight timelike worldlines maximise proper time. In the next chapter we will use the interval and four-vectors to rewrite mechanics itself, starting with the principle of least action.

- **Prerequisites:** Check that you can compute a Lorentz factor and classify an interval before starting Chapter 2 on relativistic mechanics.
