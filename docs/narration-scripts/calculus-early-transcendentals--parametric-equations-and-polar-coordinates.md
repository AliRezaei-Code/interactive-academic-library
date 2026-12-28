# Parametric Equations and Polar Coordinates: Curves with a Hidden Parameter

**Book:** `calculus-early-transcendentals`  
**Lecture:** `parametric-equations-and-polar-coordinates`  
**Chapter:** `parametric-equations-and-polar-coordinates`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 2195 · **Estimated narration time:** 15 min at 150 wpm

> A lecture covering Chapter 10 of Stewart, Clegg, and Watson's Calculus: parametric curves and their calculus, polar coordinates, area and arc length in polar form, and conic sections classified by eccentricity.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Two new ways to describe a plane curve  
`opening` · 139 words · est. 56 s
*Concepts:* parametric-curves, polar-coordinates, conic-sections
*Interactive visual:* `InteractiveEquation`

Most curves you met earlier were graphs of functions, with y determined by x. That description rules out circles, loops, and trajectories that revisit the same horizontal position. This chapter introduces two richer languages. The first is parametric equations, where both x and y depend on a shared parameter t, so the curve carries a direction and a speed as well as a shape. The second is polar coordinates, where a point is located by its distance from an origin and its angle from a reference ray. Parametric equations are ideal for motion and for curves like the cycloid. Polar coordinates are ideal for rotational symmetry, such as circles, petals, and orbits. The chapter closes by showing that all conic sections can be written with one compact polar equation whose shape is governed by a single number, the eccentricity.

- **Why does this work?:** A graph y equals f of x gives at most one y for each x. Parametric equations let both coordinates depend on a common parameter, so circles, loops, and arches become easy to describe.
- **Notation:** A parametric curve is written x equals f of t and y equals g of t. Polar coordinates describe a point by a radius r and an angle theta instead of horizontal and vertical displacements.

## [00:55] A curve as the path of a moving point  
`intuition` · 176 words · est. 70 s
*Concepts:* parametric-curves

Picture a point moving in the plane, with its horizontal coordinate x and vertical coordinate y both recorded as functions of time t. The moving point leaves a trail, and that trail is the parametric curve. The same geometric circle can be traced quickly, slowly, clockwise, or multiple times, depending on the formulas for x and y. This extra information is not a nuisance; it is exactly what makes parametric curves suitable for describing motion. When you differentiate x and y with respect to the parameter, you get the velocity components. Their ratio gives the direction of the tangent, and the Pythagorean combination of the two components gives the speed. To find the distance travelled, you integrate speed over the parameter interval. The classic example is the cycloid, the path traced by a point on the rim of a rolling wheel. Its equations involve t minus sine t and one minus cosine t, and one of its arches has length exactly eight times the rolling radius, a result that is awkward to obtain in rectangular coordinates.

- **Example:** The circle x equals cosine t and y equals sine t starts at one comma zero, moves counterclockwise, and returns after one full turn. Doubling the angle interval traces the same circle twice.
- **Why does this work?:** The parameter acts like time. Differentiating each coordinate gives the velocity components, and the length of that velocity vector is the speed along the path.

## [02:06] Slopes, lengths, and areas from a parameter  
`rigor` · 214 words · est. 86 s
*Concepts:* parametric-calculus
*Visual equation:* `\frac{dy}{dx}=\frac{dy/dt}{dx/dt},\qquad L=\int_\alpha^\beta\sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}\,dt`

The calculus of parametric curves follows from the chain rule and the Pythagorean theorem. If x equals f of t and y equals g of t are differentiable, then the slope of the tangent line is dy dx equals g prime of t divided by f prime of t, as long as f prime of t is not zero. When f prime vanishes and g prime does not, the tangent is vertical. When both derivatives vanish, the curve is not regular at that parameter, and a cusp or corner may occur. The second derivative requires dividing the derivative of the slope with respect to t by f prime of t once more. Arc length is the integral from alpha to beta of the square root of f prime squared plus g prime squared, which is simply the integral of speed. The length of a small displacement is the hypotenuse of a right triangle whose legs are the small changes in x and y, and adding those lengths in the limit gives the integral. Area under a parametric curve follows by substitution: y dx becomes g of t times f prime of t dt. The integration limits must follow the parameter, and if the curve doubles back you split the motion before adding unsigned areas.

- **Notation:** The slope of a parametric curve is the derivative of y with respect to t divided by the derivative of x with respect to t, provided the denominator is not zero.
- **Why does this work?:** The chain rule turns the ratio of small changes into a ratio of derivatives. The arc length integrand is the speed, obtained from the Pythagorean theorem applied to a small displacement.

## [03:31] Polar coordinates and nonunique addresses  
`rigor` · 224 words · est. 90 s
*Concepts:* polar-coordinates
*Visual equation:* `x=r\cos\theta,\qquad y=r\sin\theta,\qquad r^2=x^2+y^2`

Polar coordinates describe a point by a radius r and an angle theta. The conversion to rectangular coordinates is x equals r cosine theta and y equals r sine theta, while going backward uses r squared equals x squared plus y squared and tangent theta equals y over x, with the quadrant read from the signs of x and y. Unlike rectangular coordinates, polar coordinates are not unique. Adding a full turn to theta gives the same point, and replacing r by negative r while adding pi to theta also gives the same point. The pole itself has radius zero and any angle. This nonuniqueness matters when integrating, because a curve can be traced several times if the angular interval is too long. Many familiar shapes have simple polar equations. A constant radius gives a circle centered at the pole. The equation r equals two a cosine theta is a circle centered on the x axis and passing through the pole. The equation r equals a times one plus cosine theta is a cardioid with a cusp at the pole. Roses of the form r equals a cosine of n theta have n petals when n is odd and two n petals when n is even. Symmetry tests with negative theta, pi minus theta, and negative r reduce the work of sketching these curves.

- **Notation:** The pole is the origin and the polar axis is the positive x axis. A positive radius lies in the direction theta, while a negative radius lies in the opposite direction theta plus pi.
- **Example:** The equation r equals two sine theta becomes x squared plus y minus one squared equals one, a circle centered at zero comma one with radius one, traced once as theta runs from zero to pi.

## [05:01] Why polar area has a factor of one-half  
`rigor` · 209 words · est. 84 s
*Concepts:* polar-calculus
*Visual equation:* `A=\frac{1}{2}\int_\alpha^\beta r(\theta)^2\,d\theta,\qquad L=\int_\alpha^\beta\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}\,d\theta`

The polar area formula comes from adding the areas of thin sectors. Take an angular interval from alpha to beta and divide it into many small subintervals of width delta theta. On one subinterval, choose a sample angle. The region swept by the radius over that tiny angle is nearly a circular sector of radius r at the sample angle. A sector is the fraction delta theta over two pi of a disk of area pi r squared, which simplifies to one-half r squared delta theta. Summing these sector areas gives a Riemann sum for the function one-half r squared over the interval from alpha to beta. As the mesh shrinks, the sum converges to the integral of one-half r squared d theta. This derivation explains both the square on r and the factor of one-half, and it also requires that the interval traces the boundary exactly once. For arc length in polar coordinates, treat theta as the parameter in x equals r cosine theta and y equals r sine theta. Differentiating with the product rule and adding the squares of the two derivatives makes the cross terms cancel, leaving r prime squared plus r squared. The square root of that sum integrated over theta is the arc length.

- **Proof:** Slice the angle into small subintervals. On each subinterval approximate the wedge by a circular sector of area one-half r squared times delta theta. The sum is a Riemann sum, and its limit is the integral of one-half r squared.
- **Example:** For the cardioid r equals a times one plus cosine theta, expanding the square and integrating over a full period gives three pi a squared divided by two.

## [06:24] Worked walkthrough: cardioid area and rose petal  
`example` · 242 words · est. 97 s
*Concepts:* polar-calculus, parametric-calculus
*Visual equation:* `A=\frac{1}{2}\int_0^{\pi/3}(2\sin 3\theta)^2\,d\theta=\frac{\pi}{3}`
*Interactive visual:* `InteractiveEquation`

Let us compute the area inside one petal of the rose r equals two sine of three theta. The radius is nonnegative when three theta runs from zero to pi, so one petal corresponds to theta between zero and pi thirds. The area formula gives one-half the integral from zero to pi thirds of four sine squared three theta d theta, which simplifies to two times the integral of sine squared three theta. Use the identity sine squared u equals one minus cosine two u all over two with u equal to three theta. The factor of two cancels the denominator two, leaving the integral from zero to pi thirds of one minus cosine six theta. The antiderivative is theta minus one sixth sine six theta. At pi thirds the sine of two pi is zero, and at zero everything vanishes, so the area is pi thirds, about one point zero five. For comparison, the interactive cycloid widget shows that at rolling angle t the speed is two a sine of t over two and the arc length from the cusp is four a times one minus cosine of t over two. At t equals pi, the top of the arch, the slope is zero and the speed is two a. As t approaches either end of the arch, the slope grows without bound because the arch ends in a cusp, and the total length of the full arch is eight a.

- **Example:** Expand one-half times four sine squared three theta. A half-angle identity turns sine squared into one minus cosine six theta over two, and integrating from zero to pi thirds gives pi thirds.
- **Notation:** In the interactive equation for the cycloid, the slope simplifies to cotangent of t over two, the speed to two a sine of t over two, and the accumulated arc length to four a times one minus cosine of t over two.

## [08:01] Cusps, singular parametrizations, and repeated tracing  
`misconception` · 203 words · est. 81 s
*Concepts:* parametric-calculus, polar-coordinates

Two misconceptions are worth correcting before they become habits. The first is that the slope formula dy dx equals g prime over f prime always works for a parametric curve. At a cusp both derivatives can vanish simultaneously, so the formula produces zero over zero. For the cycloid at t equals zero, both coordinate derivatives vanish, and taking a limit shows that the slope tends to positive infinity, which matches the vertical cusp. The parametrization is still a valid description of the curve; it simply fails to be regular at that point, and you must analyze the tangent with a limit or a local expansion. The second misconception concerns polar area. Because the polar representation of a point is not unique, integrating over an interval longer than one full tracing repeats the same region. For the cardioid, integrating from zero to four pi gives twice the true area, because the curve completes its heart shape during the first two pi and retraces it during the second. Likewise, a negative radius does not mean the point is missing or that the area must be subtracted; it places the point in the opposite direction, and the integrand remains one-half r squared, which is never negative.

- **Why does this work?:** When both coordinate derivatives vanish, dividing them gives zero over zero, which does not determine a slope. A polar interval that is too long counts the same region more than once.
- **Example:** For the cycloid at t equals zero, both coordinate derivatives vanish and the slope tends to positive infinity from the right. For the cardioid, the interval from zero to four pi traces the curve twice and doubles the computed area.

## [09:22] From rolling wheels to orbits and CAD  
`research` · 212 words · est. 85 s
*Concepts:* parametric-curves, conic-sections, polar-conics

Parametric curves are the backbone of computer-aided design and computer graphics. A Bezier curve is defined by control points and is evaluated as a polynomial in a parameter on the unit interval, so it is a parametric curve in the sense of this chapter. Several Bezier pieces join into splines, and nonuniform rational B-splines, called NURBS, can represent circles and conics exactly. In physics, polar coordinates and the focus-directrix definition describe orbital motion. Placing the gravitating body at one focus, an orbit satisfies r equals e d divided by one plus e cosine theta. The eccentricity e determines the shape: zero is a circle, values between zero and one give ellipses, one gives a parabola, and values greater than one give hyperbolas. Earth's orbit has eccentricity about zero point zero one six seven, nearly circular, while a comet such as Halley's has eccentricity about zero point nine six seven. Kepler's second law, that equal areas are swept in equal times, is a direct consequence of the polar area rate one-half r squared d theta dt being constant. Radar and antenna engineers also live in polar coordinates, plotting signal strength as a radius against angle, and numerical grids around a point source require the radial Jacobian factor to get areas and integrals right.

- **applications:** Bezier curves and NURBS are parametric polynomial and rational curves used for fonts, car bodies, and animation paths. Orbit equations use the polar conic formula with the central body at a focus, and antenna patterns are plotted in polar coordinates.
- **Why does this work?:** The focus-directrix definition and the eccentricity unify circles, ellipses, parabolas, and hyperbolas. The same eccentricity that classifies a conic also determines whether an orbit is bound, at escape speed, or hyperbolic.

## [10:47] Active recall: polar area and tracing intervals  
`recall` · 29 words · est. 12 s
*Concepts:* polar-calculus

**Question:** Active recall. State the polar area formula for a curve r equals f of theta between angles alpha and beta, and explain why the interval must be chosen carefully.

*Model answer (revealed after the thinking pause):* The area is one-half the integral from alpha to beta of r squared d theta. Each small piece is approximately a circular sector of area one-half r squared delta theta. The interval must trace the boundary exactly once, because repeating angles repeats the same sectors and multiplies the computed area by the number of repeated tracings.

## [10:59] Answer: one-half r squared integrated once around  
`recall` · 152 words · est. 61 s
*Concepts:* polar-calculus

The area is one-half times the integral from alpha to beta of r squared with respect to theta. The factor one-half appears because a thin wedge is nearly a circular sector, and a sector of radius r and angle delta theta has area one-half r squared delta theta. The interval must trace the boundary exactly once. For a cardioid the natural period is two pi, so integrating from zero to two pi gives the full area, while integrating from zero to four pi traces the same cardioid twice and doubles the answer. For a rose, one petal comes from the angular interval between two consecutive zeros of the radius, and the full curve may require a period dictated by whether the petal count is odd or even. For a curve with negative radii, the formula still uses r squared, but the tracing must be understood in the opposite direction rather than discarded.

## [12:00] Active recall: identifying a conic from eccentricity  
`recall` · 38 words · est. 15 s
*Concepts:* conic-sections, polar-conics

**Question:** Active recall. What does the eccentricity e measure in the focus-directrix definition of a conic, and how does the polar equation r equals e d divided by one plus e cosine theta classify the conic as e varies?

*Model answer (revealed after the thinking pause):* The eccentricity is the constant ratio of the distance to the focus to the distance to the directrix. When e is between zero and one the conic is an ellipse, when e equals one it is a parabola, and when e is greater than one it is a hyperbola. A circle is the limiting case e equals zero.

## [12:15] Answer: distance ratio and conic type  
`recall` · 168 words · est. 67 s
*Concepts:* conic-sections

Eccentricity is the constant ratio of the distance from a point on the conic to the focus divided by its distance to the directrix. Equivalently, for an ellipse or hyperbola with semimajor axis a and focal distance c, it is c over a. In the polar equation with the focus at the pole and the directrix the vertical line x equals d, the radius is e d divided by one plus e cosine theta. If e is greater than zero and less than one, the denominator never vanishes and the curve closes into an ellipse, with nearest point at theta equals zero. If e equals one, the denominator vanishes at theta equals pi, so the radius grows without bound and the curve is a parabola. If e is greater than one, the denominator has two zeros that give the asymptote directions of a hyperbola. When e is zero the formula degenerates to r equals zero, but the limiting geometry with the directrix receding to infinity is a circle.

## [13:22] Synthesis: one geometry, two coordinate languages  
`synthesis` · 189 words · est. 76 s
*Concepts:* parametric-curves, polar-coordinates, polar-calculus, conic-sections
*Visual equation:* `\frac{dy}{dx}=\frac{dy/dt}{dx/dt},\qquad A=\frac{1}{2}\int r^2\,d\theta,\qquad r=\frac{ed}{1+e\cos\theta}`

This chapter has given you two coordinate languages for curves in the plane. Parametric equations describe a curve as the path of a point whose coordinates depend on a parameter, so the calculus of slopes, arc length, and area comes from the chain rule and the Pythagorean theorem. Polar coordinates describe a point by radius and angle, which turns rotational symmetry into simple equations and turns area into the integral of one-half r squared over the proper angular interval. The same polar parametrization gives arc length through the square root of r squared plus r prime squared, and the tangent slope through the ratio of coordinate derivatives. Conic sections tie the chapter together: a focus, a directrix, and a single eccentricity classify circles, ellipses, parabolas, and hyperbolas, and yield the polar equation r equals e d over one plus e cosine theta. Keep the geometric pictures close: a moving point for parametric curves, a sweeping sector for polar area, and a fixed ratio of distances for conics. In the next chapter, these ideas move into three dimensions, where vectors and dot and cross products organize lines, planes, and surfaces.

- **Prerequisites:** Before moving on, make sure you can compute parametric slopes and arc lengths, convert between polar and Cartesian coordinates, evaluate polar area integrals, and classify a conic from its eccentricity.
- **Why does this work?:** Parametric equations encode motion and allow curves that are not graphs. Polar coordinates encode rotation and make the sector-area Jacobian explicit. The conic equation unifies circles, ellipses, parabolas, and hyperbolas through one focus-directrix ratio.
