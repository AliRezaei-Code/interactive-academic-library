# Further Applications of Integration: Length, Surface, Work, and Probability

**Book:** `calculus-early-transcendentals`  
**Lecture:** `further-applications-of-integration`  
**Chapter:** `further-applications-of-integration`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 3310 · **Estimated narration time:** 22 min at 150 wpm

> A lecture covering Chapter 8 of Stewart, Clegg, and Watson's Calculus: arc length and surfaces of revolution, work and hydrostatic force, economic surplus and cardiac output, and probability density functions with expectation and the exponential model.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] One integral, many measurements  
`opening` · 175 words · est. 70 s
*Concepts:* arc-length, surface-area, probability-density

The definite integral began as an area under a curve, but area is only the first of many quantities that add up from small pieces. In this chapter we measure the length of a curved graph, the area of the surface it sweeps out when rotated, the work required to lift or pump an object, the hydrostatic force on a submerged plate, the economic surplus between supply and demand curves, the flow of blood inferred from dye concentration, and the probabilities and averages of continuous random variables. At first these look like unrelated problems from geometry, physics, economics, biology, and statistics. They share one method: choose a slice so thin that the contribution of the slice is given by a simple geometric or physical formula, write that contribution as a function of one variable times an infinitesimal increment, and integrate. The hard part is almost never the integration itself. The hard part is setting up the slice correctly, keeping track of units, and recognising when an integral is improper or an expectation does not exist.

- **Notation:** Arc length is the integral of the arc element ds. Surface area of revolution is the integral of two pi times radius times ds. Probability of an interval is the integral of the density over that interval.
- **Why does this work?:** Each application slices a quantity into small contributions that are simple to write down, then adds the contributions by integrating over one variable.

## [01:10] Arc length as the hypotenuse of a tiny triangle  
`intuition` · 246 words · est. 98 s
*Concepts:* arc-length

Picture a curve on a graph. Take a very short piece of it, so short that the bending is negligible. The horizontal run is dx, the vertical rise is dy, and the piece of curve is almost the hypotenuse of a right triangle with those legs. By the Pythagorean theorem, its length is the square root of dx squared plus dy squared. Since dy is the slope f prime of x times dx, factor dx out of the root: the arc element ds equals the square root of one plus f prime squared, all times dx. Summing these tiny hypotenuses from a to b gives the arc length formula, the integral from a to b of the square root of one plus f prime of x squared, with respect to x. Two checks help. When the curve is horizontal, f prime is zero and the arc element is just dx, so the length equals the width. When the slope is large, the arc element is much larger than dx, which makes sense because the curve is climbing steeply while advancing only a little horizontally. A straight chord between two points on the curve always has length at most the arc length, with equality only when the curve itself is the straight segment. At the other extreme, a continuous curve can oscillate so wildly that its length is infinite; smoothness with a continuous derivative on the interval is what guarantees the arc-length integral is a finite number.

- **Why does this work?:** A smooth curve is locally straight. Over a tiny horizontal run dx, the curve rises by dy, and the small piece of curve is the hypotenuse of that right triangle.
- **Example:** For a horizontal line the height does not change, so the hypotenuse equals dx and the length equals the width. For a line of slope one, the hypotenuse is the square root of two times dx.

## [02:48] Surface area from rotating frustums  
`rigor` · 321 words · est. 128 s
*Concepts:* surface-area, arc-length
*Visual equation:* `S = \int_a^b 2\pi f(x)\sqrt{1+[f'(x)]^2}\,dx`

To find the area of a surface of revolution, rotate a graph about the horizontal axis. Slice the arc into short pieces. When one short piece rotates about the axis, it sweeps out a band shaped like the side of a lampshade, which is a conical frustum. The area of the frustum is the average of the two circular circumferences at its ends multiplied by the slant length of its side. In symbols, two pi times the average radius times the slant. As the slice becomes very short, the average radius approaches the height of the curve f of x, and the slant length becomes the arc element ds. Therefore each slice contributes two pi f of x ds, and the total surface area is the integral from a to b of two pi f of x times the square root of one plus f prime squared, with respect to x. The essential point is that the width of the band is ds, not dx. Using dx would ignore the slant of the curve and undercount the area whenever the curve is steep. The sphere makes the distinction dramatic. The graph of the upper semicircle of radius R is y equals the square root of R squared minus x squared. Its derivative is minus x over y. Then one plus y prime squared simplifies to R squared over y squared, so the square root is R over y. Multiplying by the radius y, the y cancels and the integrand becomes the constant two pi R. Integrating from minus R to R gives two pi R times two R, which is four pi R squared. If you had mistakenly used dx, the same semicircle would give pi squared times R squared, about 9.87 R squared instead of about 12.57 R squared. The cancellation is the geometric reason a spherical band has the same area as the corresponding band on its circumscribing cylinder.

- **Proof:** Partition the curve and rotate each short arc. The band is approximated by a conical frustum whose lateral area is average circumference times slant length. Take the limit of the sum as the mesh shrinks.
- **Notation:** The radius of rotation is f of x, the height of the curve above the axis. The slant width is ds, not dx. For rotation about the vertical axis the radius is x.

## [04:56] Work, force, and slicing a tank  
`rigor` · 351 words · est. 140 s
*Concepts:* physics-applications
*Visual equation:* `W = \int_a^b F(x)\,dx, \qquad F_{\text{fluid}} = \int \rho g\,h(y)\,w(y)\,dy`

Physics gives the most concrete test of the slicing method. If a constant force F pushes an object through a distance d, the work is F times d. If the force varies along a straight path, slice the path into tiny displacements dx. Over each slice the force is approximately constant, so the work is F of x dx, and the total work is the integral of F from a to b. A spring obeying Hooke law has force k times x, so stretching it requires the integral of k x dx, which is one half k times the difference of the squared endpoints. Pumping a liquid out of a tank adds geometry and gravity. Consider a full cylindrical tank of radius two metres and height five metres with its rim at the top. A horizontal slice at height y has volume pi times radius squared times dy, which is four pi dy. Its weight is density times gravity times that volume. To reach the rim the slice must be lifted five minus y metres. So the work is the integral from zero to five of rho g times four pi times five minus y dy. The integral of five minus y is twenty-five halves, giving fifty pi rho g. With water density one thousand kilograms per cubic metre and gravity about 9.8 metres per second squared, that is about 1.54 million joules. Hydrostatic force follows the same pattern. Pressure in a fluid increases linearly with depth. The force on a horizontal strip is pressure times area. For a vertical rectangular plate two metres wide with its top edge one metre below the surface and its bottom edge four metres deep, a strip at depth y has area two dy and pressure rho g y, so the force is the integral from one to four of two rho g y dy, which equals fifteen rho g, about 147,000 newtons. Centre of mass is another slicing integral: the first moment about the vertical axis is the integral of x times density times area, and dividing by total mass locates the balance point.

- **Notation:** Work is force times displacement, integrated when the force or displacement varies. Hydrostatic pressure is density times gravity times depth, integrated over horizontal strips of the plate.
- **Example:** A cylindrical tank of radius two metres and height five metres full of water, pumped to the top, requires four pi rho g times the integral from zero to five of five minus y dy, which is fifty pi rho g, about 1.54 million joules.

## [07:17] Surplus, cardiac output, and blood flow  
`rigor` · 339 words · est. 136 s
*Concepts:* economics-biology
*Visual equation:* `CS = \int_0^{x^*} [D(x)-p^*]\,dx, \qquad F = \frac{A}{\int_0^\infty c(t)\,dt}`

Economics and biology use the same area-between-curves and conservation-of-total ideas. In a market, the demand curve gives the price consumers are willing to pay for each unit, and the supply curve gives the price producers are willing to accept. At the equilibrium quantity and price, consumers who would have paid more than the market price receive a surplus equal to the area between the demand curve and the price line from zero to the equilibrium quantity. Producers who would have accepted less than the market price receive a surplus equal to the area between the price line and the supply curve. For linear curves, these are triangle areas, but the integral formula handles nonlinear curves without change. As an example, demand price 100 minus two x and supply price 20 plus two x meet when 100 minus two x equals 20 plus two x, so x is 20 and the price is 60. The consumer surplus is the integral from zero to 20 of the demand price minus 60, which is 40 minus two x. Integrating gives 40x minus x squared from zero to 20, which is 800 minus 400, or 400. Producer surplus is the same number here by symmetry. In physiology, indicator dilution estimates cardiac output without surgery. A known amount A of dye is injected upstream, and its concentration c of t is sampled downstream. If blood flows at rate F, the dye passing the sampler in a short time is F times c of t dt. Conservation of dye says all of it eventually passes, so A equals F times the improper integral of c of t from zero to infinity. Solving gives F equals A divided by that integral. Blood flow in a vessel is analogous: speed varies with distance from the centreline, so flow through a thin ring at radius r is v of r times two pi r dr, and total flow integrates over the vessel cross section. In both cases the textbook integral is a continuous version of a bookkeeping sum.

- **Example:** With demand D of x equals 100 minus 2x and supply S of x equals 20 plus 2x, equilibrium is at quantity 20 and price 60. Consumer surplus is the integral from zero to 20 of 40 minus 2x dx, which equals 400.
- **Why does this work?:** Consumer surplus sums the gap between willingness to pay and actual price over units. Cardiac output divides the injected dye amount by the total area under the concentration-time curve.

## [09:32] Densities, probabilities, and the exponential mean  
`rigor` · 368 words · est. 147 s
*Concepts:* probability-density, expectation
*Visual equation:* `P(a\le X\le b)=\int_a^b f(x)\,dx, \qquad \mu=\int_{-\infty}^{\infty} x f(x)\,dx`
*Interactive visual:* `InteractiveEquation`

For a continuous random variable, probability is measured by area under a density curve. A probability density function is a nonnegative function whose integral over the entire real line is exactly one. The probability that the variable lies between a and b is the integral of the density from a to b. A single exact value has probability zero, because integrating over an interval of width zero gives zero. That is why continuous probability speaks of intervals and not points. The expected value or mean is the balance point of the density, defined as the integral of x times f of x over the whole line, provided this improper integral converges absolutely. The variance is the integral of x minus the mean squared times f of x, and it measures spread. The exponential distribution is the standard model for a waiting time with constant hazard rate. Its density is lambda times e to the minus lambda x for x greater than or equal to zero, and zero for negative x. The total integral is one because the antiderivative of the density is minus e to the minus lambda x, which approaches zero at infinity and equals minus one at zero. The cumulative probability up to time t is one minus e to the minus lambda t, and the survival probability is e to the minus lambda t. To find the mean, integrate x times lambda e to the minus lambda x by parts. The boundary term vanishes at both ends, and the remaining integral of e to the minus lambda x gives one over lambda. The median solves one minus e to the minus lambda t equals one half, giving natural log of two divided by lambda, about 0.693 divided by lambda. The mean is larger than the median because the right tail is long. In the interactive equation, you can set the rate and the time. For rate one half and time two, the mean is two, the median is about 1.3863, and the probability of waiting at most two is one minus e to the minus one, about 0.6321. The probability at the mean exceeds one half, which is a concrete symptom of the right skew.

- **Notation:** A probability density f is nonnegative and integrates to one over the whole real line. The probability of an interval is the integral of f over that interval, and the mean is the integral of x times f of x.
- **Example:** For the exponential density lambda e to the minus lambda x on the nonnegative line, the mean is one over lambda, the median is natural log of two over lambda, and the probability of waiting at most t is one minus e to the minus lambda t.

## [12:00] Worked example: arc length of y equals two thirds x to the three halves  
`example` · 339 words · est. 136 s
*Concepts:* arc-length
*Visual equation:* `L = \int_0^1 \sqrt{1+x}\,dx = \frac{4\sqrt{2}-2}{3} \approx 1.218951`
*Interactive visual:* `InteractiveEquation`

Let us compute an arc length from beginning to end. Find the length of y equals two thirds times x to the three halves from x equals zero to x equals one. First differentiate. The derivative of x to the three halves is three halves x to the one half, and multiplying by two thirds cancels the two thirds, leaving x to the one half. Squaring the derivative gives x. Therefore the arc-length integrand is the square root of one plus x, and the length is the integral from zero to one of the square root of one plus x dx. Substitute u equals one plus x, so du equals dx. When x is zero u is one, and when x is one u is two. The integral becomes the integral from one to two of u to the one half du. Its antiderivative is two thirds u to the three halves, so evaluating gives two thirds times two to the three halves minus one. Since two to the three halves is two times the square root of two, this is four times the square root of two minus two, all divided by three. Numerically, the square root of two is about 1.414214, so four times that is 5.656854, minus two is 3.656854, and dividing by three gives about 1.218951. Now check against the straight chord. The endpoints are zero comma zero and one comma two thirds. The chord length is the square root of one plus four ninths, which is the square root of thirteen over three, about 1.201850. The arc is slightly longer than the chord, by about 0.0171, which is exactly what a gently rising curve should do. In the interactive equation you can vary the right endpoint b for the curve y equals x to the three halves. At b equals two, the arc length is about 3.5255 and the chord is about 3.4641. As b grows the slope at the endpoint grows, the curve bends away from the chord, and the excess length increases.

- **Example:** Differentiate y equals two thirds x to the three halves to get x to the one half. Square it to get x, so the integrand is the square root of one plus x. Substitute u equals one plus x and integrate.
- **Notation:** The arc element is ds equals the square root of one plus y prime squared dx. Substitution changes the limits along with the variable.

## [14:15] Ignoring the slant, and the Cauchy trap  
`misconception` · 287 words · est. 115 s
*Concepts:* surface-area, expectation

Two misconceptions are worth isolating. The first is ignoring the slant when computing surface area. A band swept by a curve has width ds, the arc element, not dx, the horizontal projection. For a horizontal line the two coincide, which hides the error in easy examples. For the sphere, replacing ds by dx gives pi squared R squared, missing about twenty-one percent of the true area four pi R squared. The same confusion appears in arc length if someone integrates one plus f prime instead of the square root of one plus f prime squared. For y equals x on the unit interval, the true length is the square root of two, about 1.414, while integrating one plus one gives two. The square root is the Pythagorean geometry of the curve, and it cannot be dropped. The second misconception concerns probability. A function can be a perfectly valid probability density and still have no expected value. The Cauchy density is one over pi times one plus x squared. Its total integral is one, because the antiderivative is the arctangent and the arctangent runs from minus pi halves to pi halves. It is symmetric about zero, so its median is zero. Yet the expected value does not exist. The integral of the absolute value of x times the density behaves like the integral of one over x far out, which diverges logarithmically. If you compute the symmetric integral from minus R to R, the odd integrand cancels and gives zero for every R. That is the Cauchy principal value, not an expectation. Expectation requires the positive and negative parts to be separately finite, which fails here. Normalising a density and having a finite mean are two different conditions.

- **Why does this work?:** Surface area integrates circumference times slant length ds, not horizontal width dx. A probability density can normalise to one and still have an infinite first moment.
- **Example:** Using dx instead of ds for the sphere gives pi squared R squared instead of four pi R squared. The Cauchy density one over pi times one plus x squared integrates to one but has no finite mean because the integral of absolute x times the density diverges logarithmically.

## [16:10] From rendering to survival analysis  
`research` · 205 words · est. 82 s
*Concepts:* arc-length, probability-density, expectation

These integration ideas appear throughout modern computational research. In computer graphics, curves and surfaces are stored as splines and meshes, and arc length and surface area are evaluated by quadrature or discrete differential geometry. Differentiable rendering goes a step further and differentiates through the rendering integral, including sampling and visibility, so that gradients of an image loss with respect to vertices, materials, and camera parameters can be computed. In machine learning and statistics, expectations are integrals over probability densities. Normalising constants of posterior distributions are high-dimensional integrals, and expected losses are integrals against data distributions. When closed forms are unavailable, Monte Carlo and variational inference replace deterministic quadrature, and convergence guarantees often require finite variance. Heavy-tailed densities such as the Cauchy distribution remain a warning: the sample mean of draws from a Cauchy distribution does not settle down, precisely because the expected value integral diverges. In medicine and reliability engineering, indicator-dilution curves and velocity profiles are integrated numerically to estimate cardiac output and blood flow, and survival analysis integrates hazard and density functions over infinite time horizons. The convergence tests for improper integrals are therefore not merely theoretical housekeeping; they decide whether a model has a finite mean and whether a numerical estimate will stabilise.

- **Example:** Differentiable rendering computes gradients of image loss with respect to geometry by differentiating through sampling and visibility integrals. Monte Carlo estimation replaces high-dimensional expectations when quadrature is infeasible.
- **AI / research connection:** In statistical machine learning, expected losses and normalising constants are integrals. Heavy-tailed densities such as Cauchy warn that sample averages can fail to converge because the population mean does not exist.

## [17:32] Active recall: arc length and surface area  
`recall` · 47 words · est. 19 s
*Concepts:* arc-length, surface-area

**Question:** Active recall. Write the arc length formula for a graph y equals f of x and the surface area formula when that graph is rotated about the horizontal axis, and explain why both contain the same square root.

*Model answer (revealed after the thinking pause):* Arc length is the integral from a to b of the square root of one plus f prime of x squared dx. Surface area about the horizontal axis is the integral from a to b of two pi f of x times that same square root dx. The square root is the arc element ds, the hypotenuse of the infinitesimal triangle with legs dx and dy; both length and the slanted band width are measured along the curve, not horizontally.

## [17:51] Answer: circumference times slant  
`recall` · 163 words · est. 65 s
*Concepts:* arc-length, surface-area

The arc element is ds equals the square root of one plus f prime of x squared times dx. Summing ds from a to b gives arc length L equals the integral from a to b of that square root dx. When the graph is rotated about the horizontal axis, each small arc element at height f of x sweeps a band of circumference two pi f of x and width ds, so the surface area is the integral from a to b of two pi f of x times the square root of one plus f prime of x squared dx. The same square root appears because length and slant width are both measured along the curve. If you use dx in place of ds, you get the horizontal shadow of the band instead of its true area. For rotation about the vertical axis, the radius is x rather than f of x, so the integrand becomes two pi x times ds.

## [18:56] Active recall: exponential distribution  
`recall` · 37 words · est. 15 s
*Concepts:* probability-density, expectation

**Question:** Active recall. For the exponential probability density with rate lambda on the nonnegative real line, state the density, the cumulative probability up to time t, the mean, and the median.

*Model answer (revealed after the thinking pause):* The density is lambda times e to the minus lambda x for x greater than or equal to zero. The cumulative probability is one minus e to the minus lambda t. The mean is one over lambda, obtained by integration by parts. The median is the natural log of two divided by lambda, which is less than the mean because the distribution is skewed to the right.

## [19:11] Answer: rate, mean, and median  
`recall` · 190 words · est. 76 s
*Concepts:* probability-density, expectation

The density is f of x equals lambda times e to the minus lambda x for x at least zero, and zero for negative x. Its integral over the whole line is one because the antiderivative is minus e to the minus lambda x. The cumulative distribution is the integral from zero to t, which is one minus e to the minus lambda t. The mean is the integral of x times the density from zero to infinity. Integration by parts sends it to the integral of e to the minus lambda x, which gives one over lambda, since the boundary term x times e to the minus lambda x tends to zero at infinity for positive lambda. The median is the time at which the cumulative probability equals one half, so one minus e to the minus lambda t equals one half, which gives e to the minus lambda t equals one half and t equals the natural log of two over lambda. Since the natural log of two is about 0.693, the median is smaller than the mean, which is one over lambda, reflecting the long right tail.

## [20:27] Synthesis: slice, multiply, integrate  
`synthesis` · 242 words · est. 97 s
*Concepts:* arc-length, surface-area, physics-applications, economics-biology, probability-density, expectation
*Visual equation:* `L = \int_a^b ds, \qquad S = \int_a^b 2\pi f(x)\,ds, \qquad P(a\le X\le b)=\int_a^b f(x)\,dx`

Let us bring the chapter together. Every problem in it follows the same pattern: slice, multiply, integrate. Arc length slices a curve into tiny hypotenuses ds, giving the integral of the square root of one plus f prime squared. Surface area rotates each arc element through a circle, giving circumference two pi f of x times the slant ds; the sphere cancels the radius against the slant and yields four pi R squared. Work slices displacement and multiplies force by distance, giving the integral of F dx; pumping a tank adds density, gravity, cross-sectional area, and lift distance; hydrostatic force integrates pressure times strip area. Economics measures consumer and producer surplus as areas between curves and price, while physiology estimates cardiac output as injected dye divided by the area under a concentration-time curve. Probability slices the real line into intervals and integrates a density; total area is one, interval integrals are probabilities, and the first moment is the mean when it converges. The exponential distribution packages these ideas with rate lambda, cumulative probability one minus e to the minus lambda t, mean one over lambda, and median natural log of two over lambda. Two warnings close the chapter. Surface area needs ds rather than dx, and a normalised density may lack a finite mean, as the Cauchy distribution shows. In the next chapter, integration becomes the tool for solving differential equations, where these same integrals describe growth, decay, and change over time.

- **Prerequisites:** Before moving on, make sure you can derive the arc-length formula from chords, write the surface area formula without confusing ds and dx, set up a work or hydrostatic-force integral by slicing, evaluate consumer surplus, and compute exponential probabilities and mean.
- **Why does this work?:** Every application in the chapter is the same construction: write the contribution of an infinitesimal slice, then sum over slices with a definite integral.
