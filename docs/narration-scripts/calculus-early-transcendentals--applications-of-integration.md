# Applications of Integration: Slicing, Accumulating, and Measuring

**Book:** `calculus-early-transcendentals`  
**Lecture:** `applications-of-integration`  
**Chapter:** `applications-of-integration`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 17 · **Words:** 3521 · **Estimated narration time:** 23 min at 150 wpm

> A lecture covering Chapter 6 of Stewart, Clegg, and Watson's Calculus: areas between curves, volumes by disks, washers, and cylindrical shells, work and pumping problems, average value and the Mean Value Theorem for Integrals, and arc length.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] One method, many quantities  
`opening` · 160 words · est. 64 s
*Concepts:* area-between-curves, volumes-disks-washers, work

The definite integral was introduced to compute the area under a curve, but its reach is much wider. Whenever a quantity can be cut into small pieces whose sizes are approximately a function value multiplied by a small width, the total is an integral. This chapter applies that pattern to areas between curves, volumes of solids of revolution, work done by a variable force, the average value of a function, and the length of a curve. The pieces differ from problem to problem, but the rhythm never changes: slice, approximate, sum, and take the limit. The geometric applications emphasize choosing a good slice. For solids of revolution, slicing perpendicular to the axis produces disks or washers, while slicing parallel to the axis produces cylindrical shells. Work integrates force along a path, average value divides an integral by an interval length, and arc length sums tiny chord lengths. The interactive widgets compute disk sums and pumping work directly from their definitions.

- **Why does this work?:** The definite integral computes any total that can be sliced into small pieces whose sizes are approximately a local size times a small width.

## [01:04] Upper minus lower, split at crossings  
`intuition` · 214 words · est. 86 s
*Concepts:* area-between-curves

To find the area between two curves, slice the region into vertical strips. At position x, a strip runs from the lower curve to the upper curve, so its height is f of x minus g of x, and its area is that height times dx. Adding the strips gives the integral of upper minus lower from the left boundary to the right boundary. The first task is always to identify the boundaries and which curve is on top. For the line y equals x and the parabola y equals x squared, the curves intersect where x equals x squared, at zero and one. Between those points the line is above the parabola, so the area is the integral from zero to one of x minus x squared, which is one half minus one third, or one sixth. If the curves cross inside the interval, the identity of the upper curve changes. Then the integral must be split at the intersections, and on each piece the upper curve is subtracted from the lower. Alternatively, horizontal strips can lead to an integral in y with right minus left, which is often easier when the curves are naturally written as functions of y. The point is to choose the slicing direction that keeps the description simple.

- **Example:** The line y equals x lies above the parabola y equals x squared on the interval from zero to one, so the area between them is the integral of x minus x squared, which equals one sixth.
- **Why does this work?:** A thin vertical strip runs from the lower curve to the upper curve. Its height is upper minus lower, and its width is dx.

## [02:29] Why crossings require splitting  
`misconception` · 209 words · est. 84 s
*Concepts:* area-between-curves

A common error is to integrate f minus g over an interval without checking whether the curves cross. Consider the region between cosine of x and sine of x for x from zero to pi. The curves cross at x equals pi over four. On the first part, cosine is larger; on the second part, sine is larger. If you integrate cosine minus sine over the whole interval, the positive area from the first piece and the negative signed area from the second piece partially cancel, and the result is minus two. Its absolute value, two, is not the geometric area. The true area is obtained by splitting at pi over four and integrating the positive difference on each piece. The first piece gives the square root of two minus one. The second piece gives one plus the square root of two. Their sum is two times the square root of two, about two point eight two eight. In general, the area between two curves is the integral of the absolute value of their difference. You implement that by finding all intersection points, splitting the interval there, and integrating upper minus lower on each subinterval. Checking the sign of the integrand on each piece prevents a signed cancellation error.

- **Example:** The curves cosine and sine cross at pi over four on the interval from zero to pi. Naively integrating cosine minus sine gives minus two, while the true area is two times the square root of two, about two point eight two eight.
- **Why does this work?:** Integrating a signed difference counts area above the axis negatively. Geometric area needs the absolute value of the difference, which means splitting at each crossing.

## [03:53] Volumes by disks and washers  
`rigor` · 283 words · est. 113 s
*Concepts:* volumes-disks-washers
*Visual equation:* `V = \pi\int_a^b \left(R(x)^2 - r(x)^2\right) dx`

A solid can be sliced by parallel planes, and each cross section has an area that depends on position along an axis. If the cross-sectional area at position x is A of x, then slicing into thin slabs gives volume approximately A of x times dx, and integrating gives the volume as the integral of A of x from a to b. When the region under y equals f of x on an interval is rotated about the x axis, the slice at x is a disk of radius f of x, so its area is pi times f of x squared. The volume is pi times the integral of f of x squared. When the region is bounded between an outer curve R of x and an inner curve r of x, rotation about the x axis produces a washer with area pi times the quantity R squared minus r squared, and the volume formula uses that difference of squares. For example, rotating the upper semicircle y equals the square root of R squared minus x squared about the x axis sweeps out a sphere. The disk formula gives pi times the integral from minus R to R of R squared minus x squared, which evaluates to four thirds pi R cubed. For the region under y equals x squared on the interval from zero to one rotated about the x axis, the volume is pi times the integral of x to the fourth from zero to one, which is pi over five. Rotating a region about the y axis requires either solving for x as a function of y and using horizontal disks or washers, or switching to the shell method.

- **Proof:** Slice the solid into thin slabs perpendicular to the axis. Each slab has volume approximately cross-sectional area times thickness. The sum is a Riemann sum, and its limit is the integral of the cross-sectional area.
- **Example:** Rotating the semicircle y equals the square root of R squared minus x squared about the x axis gives a sphere, and the disk formula evaluates to four thirds pi R cubed.

## [05:46] The disk method widget  
`example` · 239 words · est. 96 s
*Concepts:* volumes-disks-washers
*Visual equation:* `V = \pi\int_0^b x\,dx = \frac{\pi b^2}{2}, \qquad V_n = \frac{\pi b^2(n+1)}{2n}`
*Interactive visual:* `InteractiveEquation`

The first interactive equation applies the disk method to the region under y equals the square root of x on the interval from zero to b, rotated about the x axis. Because the square of the square root of x is simply x, the exact volume is pi times the integral of x from zero to b, which equals pi b squared over two. The widget also computes a right-endpoint disk sum using n equal slices. The slice thickness is b over n, the radius at the right endpoint of slice i is the square root of i b over n, and the disk volume is pi times that radius squared times the thickness. Summing with the identity for the sum of the first n integers gives pi b squared times n plus one, divided by two n. This is the exact volume multiplied by one plus one over n, so the relative error is exactly one over n. At b equals four and n equals ten, the exact volume is eight pi, about twenty five point one three, and the disk sum is about twenty seven point six five, an overestimate of ten percent. Increase n to one hundred and the error falls to one percent. The overestimate occurs because each right-endpoint disk uses the largest radius in its slice, so the stack of disks bulges outside the true solid. As the slices get thinner, the bulge vanishes.

- **how:** Set the right endpoint b and the number of disks n. The readout shows the slice thickness, the disk sum, the exact volume, the gap, and the relative gap.
- **Example:** At b equals four and n equals ten, the exact volume is eight pi, about twenty five point one three, while the disk sum is about twenty seven point six five, a ten percent overestimate.

## [07:22] Cylindrical shells and the worked example  
`example` · 314 words · est. 126 s
*Concepts:* cylindrical-shells
*Visual equation:* `V = 2\pi\int_a^b x\,f(x)\,dx`

Disk and washer slices are perpendicular to the axis of revolution. Sometimes a region is much easier to describe with x as the independent variable while the rotation is about the y axis. Then slicing parallel to the axis gives cylindrical shells. Take the region under y equals f of x on the interval from a to b, with a at least zero and f nonnegative, and rotate it about the y axis. A vertical strip at position x with width dx and height f of x sweeps out a thin cylindrical shell of radius x, height f of x, and thickness dx. Cut the shell vertically and unroll it: it becomes approximately a flat rectangular slab of length two pi x, height f of x, and thickness dx. Its volume is therefore two pi x f of x dx, and integrating gives the volume two pi times the integral of x f of x from a to b. For a worked example, take the region bounded by the parabola y equals two x minus x squared and the x axis. The parabola factors as x times two minus x, so it meets the axis at zero and two and is positive in between. A vertical strip at position x has radius x and height two x minus x squared. The volume element is two pi x times two x minus x squared, which equals two pi times two x squared minus x cubed. Integrating from zero to two gives two pi times the quantity sixteen thirds minus four, which is two pi times four thirds, or eight pi thirds, about eight point three seven eight. The integrand is nonnegative on the interval, so the positive volume is consistent. As a check, the solid lies inside a cylinder of radius two and height one, whose volume is four pi, about twelve point five seven.

- **Example:** For the region under y equals two x minus x squared on the interval from zero to two, rotated about the y axis, the volume is two pi times the integral of two x squared minus x cubed, which equals eight pi over three.
- **Why does this work?:** A vertical strip at position x sweeps out a cylindrical shell of radius x, height f of x, and thickness dx. Unrolled, it is approximately a rectangular slab of volume two pi x f of x dx.

## [09:27] The axis decides the formula  
`misconception` · 249 words · est. 100 s
*Concepts:* volumes-disks-washers, cylindrical-shells

A persistent misconception is that rotating a region about the y axis still gives pi times the integral of f of x squared. The axis of revolution determines what plays the role of the radius. Rotating the region under y equals f of x about the x axis produces disks with radius f of x, so the volume is pi times the integral of f of x squared. Rotating the same region about the y axis produces shells of radius x and height f of x, so the volume is two pi times the integral of x times f of x. For the region under y equals x squared on the interval from zero to one, the first rotation about the x axis gives pi over five, while rotation about the y axis gives two pi times the integral of x cubed, which is pi over two. If you use washers perpendicular to the y axis instead, the outer radius is one and the inner radius is the square root of y, and the integral pi times one minus y from zero to one also gives pi over two. The two methods describe the same solid from different slice directions, and getting the same answer is a strong check. The other misconception from the area section applies here as well: always identify which curve is farther from the axis, and when the region is not bounded by the axis, subtract the inner radius squared from the outer radius squared.

- **Why does this work?:** The formula depends on which distance from the axis becomes the radius of a slice and on whether the slice is perpendicular or parallel to the axis.
- **Example:** The region under y equals x squared on the interval from zero to one gives pi over five when rotated about the x axis, but pi over two when rotated about the y axis. The shell calculation two pi times the integral of x cubed gives pi over two, matching the washer calculation in y.

## [11:07] Work from a variable force  
`rigor` · 250 words · est. 100 s
*Concepts:* work
*Visual equation:* `W = \int_a^b F(x)\,dx`

Work is force times distance when the force is constant. When the force varies along a straight path from a to b, slice the path into small displacements of width delta x. Over a short displacement the force is nearly constant, so the work done is approximately the force at a sample point times delta x. Summing and taking the limit gives the work as the integral of F of x from a to b. A spring obeying Hooke's law has force F of x equals k x, where x is the stretch beyond natural length and k is the spring constant. The work to stretch from x one to x two is the integral of k x, which is k over two times x two squared minus x one squared. With k equal to two hundred newtons per metre and stretching from zero point two metres to zero point three metres, the work is one hundred times zero point zero nine minus zero point zero four, which equals five joules. Notice that work depends on the starting stretch, because stretching from zero to zero point three requires more work than stretching from zero point two to zero point three. For pumping liquids, the force is the weight of a thin horizontal slice, density times gravity times area times thickness, and it must be multiplied by the distance that slice travels to reach the rim. That extra distance turns the work into a moment-like integral of volume times lift distance.

- **Example:** A spring with constant two hundred newtons per metre stretched from zero point two to zero point three metres requires the integral of two hundred x, which is one hundred times zero point zero nine minus zero point zero four, or five joules.
- **Why does this work?:** Slice the path into small displacements. Over each short displacement the force is nearly constant, so the work is approximately force times displacement. Summing gives a Riemann sum whose limit is the integral of force.

## [12:47] The pumping work widget  
`example` · 243 words · est. 97 s
*Concepts:* work
*Visual equation:* `W = \int_0^H \rho g \pi R^2 (H-y)\,dy = \frac{1}{2}\rho g \pi R^2 H^2`
*Interactive visual:* `InteractiveEquation`

The second interactive equation computes the work required to pump all the water out of a full cylindrical tank over its top rim. Measure height y upward from the bottom. A horizontal slice at height y has thickness dy, cross-sectional area pi R squared, and weight density rho g times pi R squared dy. Every bit of that slice must be lifted a distance H minus y to reach the rim. The work element is therefore rho g pi R squared times H minus y dy, and integrating from zero to H gives one half rho g pi R squared H squared. Using water density one thousand kilograms per cubic metre and gravity nine point eight metres per second squared, a tank of radius two metres and height three metres holds twelve pi, about thirty seven point seven cubic metres, and the exact work is about five hundred fifty four point one eight kilojoules. The widget also computes a slab estimate using n horizontal slabs, each lifted from its top face. That estimate equals the exact work multiplied by n minus one over n, so it always underestimates by one over n. With forty slabs the estimate is about five hundred forty point three two kilojoules, two point five percent below the exact value. Increase n and the estimate converges to the exact work. You can also vary the radius and height to see that work scales like radius squared times height squared.

- **how:** Set the tank radius R, height H, and number of slabs n. The readout shows cross-sectional area, water volume, exact work in kilojoules, the slab estimate, and the gap.
- **Example:** For a tank of radius two metres and height three metres filled with water, the exact work is about five hundred fifty four point one eight kilojoules. With forty slabs the estimate is about five hundred forty point three two kilojoules, under by two point five percent.

## [14:24] Average value and its mean value theorem  
`rigor` · 258 words · est. 103 s
*Concepts:* average-value
*Visual equation:* `f_{\text{ave}} = \frac{1}{b-a}\int_a^b f(x)\,dx`

The average value of a function summarizes an entire interval by one representative height. For a continuous function f on the interval from a to b, the average value is one over b minus a times the integral of f from a to b. Geometrically, it is the height of a rectangle of width b minus a whose area equals the signed area under the graph, which is the continuous analogue of averaging finitely many numbers. For x squared on the interval from zero to three, the integral is twenty seven thirds, which is nine, and dividing by the length three gives an average value of three. The Mean Value Theorem for Integrals guarantees that a continuous function actually attains its average value somewhere in the interval. The proof applies the ordinary Mean Value Theorem to the accumulation function A of x, which is the integral of f from a to x. There is a point c where the derivative of A equals the change in A divided by the length of the interval. By the Fundamental Theorem, the derivative of A at c is f of c, so f of c equals the average value. For x squared on the interval from zero to three, the equation c squared equals three gives c equal to the square root of three, about one point seven three two, which lies inside the interval. A zero average does not mean the function is zero everywhere; sine over a full period has average zero because its positive and negative lobes cancel.

- **Example:** The average value of x squared on the interval from zero to three is one third times the integral, which is one third times nine, or three. The function attains the value three at x equals the square root of three.
- **Why does this work?:** The average value is the height of a rectangle whose area equals the area under the graph. For a continuous function, the Mean Value Theorem applied to the accumulation function shows the function actually reaches that height somewhere.

## [16:07] Arc length from tiny chords  
`rigor` · 268 words · est. 107 s
*Concepts:* arc-length
*Visual equation:* `L = \int_a^b \sqrt{1 + (f'(x))^2}\,dx`

The length of a curved graph is approximated by straight chords. Partition the interval from a to b into small subintervals. Over a small subinterval of width delta x, the chord joining the two points on the graph has length equal to the square root of delta x squared plus delta y squared by the Pythagorean theorem. If f is differentiable, the Mean Value Theorem says delta y equals f prime at some sample point times delta x. Substituting this into the chord length gives the square root of one plus f prime squared times delta x. Summing these chord lengths and taking the limit as the mesh shrinks gives the arc length integral: the integral from a to b of the square root of one plus f prime of x squared, with respect to x. For the curve y equals two thirds x to the three halves on the interval from zero to three, the derivative is the square root of x. Then one plus the derivative squared is one plus x, and the length is the integral of the square root of one plus x from zero to three. An antiderivative is two thirds times one plus x to the three halves, evaluated between zero and three, which gives two thirds times eight minus one, or fourteen thirds, about four point six six seven. The straight-line distance between the endpoints is the square root of twenty one, about four point five eight three, slightly shorter than the curve as expected. Most arc length integrands have no elementary antiderivative, so numerical integration is standard in geometric software.

- **Notation:** The length element ds is the hypotenuse of a tiny right triangle with horizontal leg dx and vertical leg dy equals f prime of x dx, so ds equals the square root of one plus f prime squared times dx.
- **Example:** For y equals two thirds x to the three halves on the interval from zero to three, f prime equals the square root of x, so the length is the integral of the square root of one plus x, which equals fourteen thirds, about four point six six seven.

## [17:54] Slicing in computational geometry and physics  
`research` · 165 words · est. 66 s
*Concepts:* volumes-disks-washers, work, arc-length, average-value

The slice, approximate, sum, and integrate pattern is the common core of computational geometry and physical modeling. Computer-aided design systems compute volumes, surface areas, centers of mass, and moments of inertia of parts by decomposing them into slabs, shells, or tetrahedral elements and integrating local contributions. In physics and engineering, work integrals govern elastic energy storage, pumping, and lifting, while arc length integrals appear in motion planning, roadway design, cable layout, and curvature analysis in computer graphics. Probability theory uses the same average value construction: the expected value of a continuous random variable is an integral of x against a probability density, and the normalization condition says the density integrates to one. Because closed-form antiderivatives exist only for special integrands, production software combines symbolic integration where possible with adaptive numerical quadrature and error estimates. Comparing independent slicing directions, such as shells against washers, is a standard verification technique, and higher-dimensional versions of the same ideas lead to double and triple integrals and the coarea formula.

- **AI / research connection:** Scientific computing and machine learning rely on numerical quadrature and Monte Carlo estimation of integrals, and automatic differentiation computes derivatives through integrals and physical models.
- **Example:** Computer-aided design systems compute volumes, masses, and moments of inertia of parts by decomposing them into slabs or elements and integrating local contributions. Adaptive quadrature refines where the integrand varies fastest.

## [19:00] Active recall: disk versus shell  
`recall` · 41 words · est. 16 s
*Concepts:* volumes-disks-washers, cylindrical-shells

**Question:** Active recall. Compare the disk and washer method with the cylindrical shell method. Which slicing direction does each use, and which formula applies when the region under y equals f of x on an interval is rotated about the y axis?

*Model answer (revealed after the thinking pause):* The disk and washer method slices perpendicular to the axis of revolution, so rotation about the x axis gives disks or washers with cross sections perpendicular to x and volume pi times the integral of R squared minus r squared. The shell method slices parallel to the axis, so rotation of the region under y equals f of x about the y axis gives volume 2 pi times the integral of x times f of x when the region starts at x at least zero.

## [19:17] Answer: perpendicular slices versus parallel shells  
`recall` · 199 words · est. 80 s
*Concepts:* volumes-disks-washers, cylindrical-shells

Disks and washers come from slicing the solid perpendicular to the axis of revolution. For rotation about the x axis, a slice at position x is a disk of radius f of x when the region touches the axis, or a washer with outer radius R of x and inner radius r of x when there is a gap. The volume is pi times the integral of R squared minus r squared from a to b, with the inner radius set to zero for disks. Cylindrical shells come from slicing parallel to the axis of revolution. For the region under y equals f of x on the interval from a to b with a at least zero and f nonnegative, rotated about the y axis, a vertical strip at position x produces a shell of radius x and height f of x, giving volume two pi times the integral of x f of x. The two methods can compute the same volume when both apply; for the region under y equals x squared on the interval from zero to one rotated about the y axis, shells give pi over two and washers in y also give pi over two.

## [20:36] Active recall: average value and arc length  
`recall` · 37 words · est. 15 s
*Concepts:* average-value, arc-length

**Question:** Active recall. State the formula for the average value of a continuous function on an interval and the formula for the arc length of a graph. What theorem guarantees that a continuous function attains its average value?

*Model answer (revealed after the thinking pause):* The average value of f on the interval from a to b is one over b minus a times the integral of f from a to b. The arc length of y equals f of x from a to b, when f prime is continuous, is the integral of the square root of one plus f prime of x squared. The Mean Value Theorem for Integrals guarantees a point c where f of c equals the average value.

## [20:51] Answer: rectangle height and chord sum  
`recall` · 165 words · est. 66 s
*Concepts:* average-value, arc-length

The average value of a continuous function f on the interval from a to b is one over b minus a times the integral of f of x from a to b. It is the height of a rectangle of width b minus a whose area equals the signed area under the graph. The Mean Value Theorem for Integrals says there is a point c in the interval with f of c equal to that average value; it follows by applying the ordinary Mean Value Theorem to the accumulation function. The arc length of the graph y equals f of x from a to b, provided f prime is continuous, is the integral of the square root of one plus f prime of x squared from a to b. It comes from summing chord lengths over a partition; each chord has length approximately the square root of one plus f prime squared times the subinterval width, and the limit of the sums is the integral.

## [21:57] Synthesis: slice, approximate, sum, integrate  
`synthesis` · 227 words · est. 91 s
*Concepts:* area-between-curves, volumes-disks-washers, cylindrical-shells, work, average-value, arc-length
*Visual equation:* `V = \int_a^b A(x)\,dx`

Let us bring the chapter together. Every application in this chapter is a Riemann sum in disguise. For area between curves, the slice is a vertical strip of height upper minus lower; if the curves cross, split at the intersection points and integrate the positive difference. For volume, slice the solid and integrate cross-sectional area. Rotation about the x axis gives disks with area pi f of x squared or washers with area pi times outer radius squared minus inner radius squared. Rotation about the y axis can be handled with washers in y or with cylindrical shells of volume two pi x f of x dx, and agreement between the methods is a check. Work integrates force along a path, giving k over two times the difference of squared stretches for a spring, and weight times lift distance for pumping a tank, which for a full cylinder is one half rho g pi R squared H squared. Average value is the integral divided by the interval length, and the Mean Value Theorem for Integrals guarantees a continuous function attains it. Arc length sums tiny chords and becomes the integral of the square root of one plus f prime squared. In every case, identify the slice, write its approximate size, add, and take the limit. The next chapter develops systematic techniques for evaluating the integrals that arise.

- **Prerequisites:** Before moving on, make sure you can set up an area between curves with intersections, derive and apply disk, washer, and shell formulas, compute work for springs and pumping, compute average values, and apply the arc length integral.
- **Why does this work?:** All six applications are Riemann sums in disguise. The local slice determines the integrand, and the limits of integration are the boundaries of the accumulation.
