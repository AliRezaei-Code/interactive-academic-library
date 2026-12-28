# Multiple Integrals: From Riemann Sums to Coordinate Changes

**Book:** `calculus-early-transcendentals`  
**Lecture:** `multiple-integrals`  
**Chapter:** `multiple-integrals`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 18 · **Words:** 4054 · **Estimated narration time:** 27 min at 150 wpm

> A lecture on Chapter 15 of Stewart, Clegg, and Watson's Calculus: double integrals over rectangles and general regions, iterated integrals and Fubini's theorem, polar coordinates, applications, triple integrals, cylindrical and spherical coordinates, and change of variables with the Jacobian.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From strips to regions and solids  
`opening` · 212 words · est. 85 s
*Concepts:* double-integrals-and-riemann-sums, triple-integrals-and-cylindrical-coordinates, change-of-variables-jacobian
*Interactive visual:* `MultivariableExplorer`

In one-variable calculus, integrating accumulates infinitely many thin strips into an area under a curve. Multiple integrals extend that idea to functions of two or three variables. A double integral sums small boxes whose heights are function values over a planar region and takes the limit as the partition refines. For a positive integrand the limit is the volume under a surface, and for a density it is total mass. A triple integral accumulates integrand values over a solid in space. The device that makes these limits computable is the iterated integral. Fubini's theorem turns a double integral over a rectangle into two one-variable integrations, and its three-dimensional version reduces a triple integral to three successive single integrals. The real geometric challenge is that regions are rarely rectangles. Disks, ellipses, cylinders, cones, and spherical caps become simple only after a change of coordinates, and every coordinate change distorts area or volume. The compensation is the Jacobian factor. Polar area is r dr d theta, cylindrical volume is r dz dr d theta, and spherical volume is rho squared sine phi d rho d phi d theta. In this lecture we develop each coordinate system, see where the factors come from, and use them for volumes, averages, mass, moments, surface area, and probability.

- **Notation:** A double integral over a region D is written with two integral signs and a differential d A. A triple integral uses three integral signs and d V.
- **Why does this work?:** A single integral adds strips along an interval. A double integral adds columns over a planar region, and a triple integral adds cells throughout a solid.

## [01:24] Building volumes out of thin columns  
`intuition` · 187 words · est. 75 s
*Concepts:* double-integrals-and-riemann-sums

Think of a double integral as a volume-building machine. Stand a thin column over each small square of the base, with height equal to the function value there, and add the column volumes. A coarse grid gives a blocky approximation to the solid. A finer grid adds more and narrower columns that follow the surface more closely. When the function is positive, the limit is the exact volume under the surface. When the function is a density, the same sum adds up mass instead of volume, because density times area is mass just as height times area is volume. A particularly good practical choice is the midpoint rule, which samples each cell at its centre. For smooth functions its error is second order, so halving the mesh width reduces the error by about a factor of four. Changing coordinates redraws the floor grid. A polar grid uses circular arcs and radial lines rather than squares, and each polar cell gets wider as the radius grows. That widening is exactly why the polar area element contains the factor r, and it is the geometric origin of the Jacobian.

- **Why does this work?:** A coarse grid gives a blocky approximation. Refining the grid adds narrower columns that follow the surface more closely, and the sums converge for continuous integrands.
- **Example:** Over a rectangle, a midpoint rule evaluates the integrand at the centre of each cell. For the smooth integrand x squared plus y squared, the error shrinks like one over n squared.

## [02:39] Double integrals and midpoint sums  
`rigor` · 205 words · est. 82 s
*Concepts:* double-integrals-and-riemann-sums, iterated-integrals-and-fubini
*Visual equation:* `\iint_R f(x,y)\,dA=\lim_{m,n\to\infty}\sum_{i=1}^m\sum_{j=1}^n f(x_{ij}^*,y_{ij}^*)\,\Delta A`

Let R be the rectangle from a to b in x and from c to d in y. Partition the x-interval into m subintervals and the y-interval into n subintervals, producing m times n small rectangles each of area delta A equal to delta x times delta y. Choose a sample point in each subrectangle, evaluate f there, and multiply by delta A. The double integral of f over R is the limit of these double Riemann sums as both mesh counts go to infinity. For a continuous function on a closed rectangle, the limit exists and does not depend on where the sample points are chosen. When f is non-negative, each term is the volume of a thin box and the limit is the volume of the solid above R and below the surface. When f is identically one, the integral is the area of R. The midpoint rule chooses the centre of each subrectangle. It is exact for linear functions over symmetric cells, and for smooth functions its error is proportional to the square of the cell width. That means doubling the number of subdivisions in each direction divides the error by four, a pattern you will see directly in the interactive lab.

- **Notation:** Delta A equals delta x times delta y for a rectangular grid. The sample point can be any point in each subrectangle, for instance the midpoint.
- **Why does this work?:** The limit exists and is independent of sample choices for continuous functions on closed rectangles. For non-negative functions it is the volume under the graph.

## [04:01] Watching midpoint sums converge live  
`example` · 271 words · est. 108 s
*Concepts:* double-integrals-and-riemann-sums, iterated-integrals-and-fubini
*Visual equation:* `\iint_{[0,a]\times[0,b]}(x^2+y^2)\,dA=\frac{a^3b+ab^3}{3}`
*Interactive visual:* `MultivariableExplorer`

Open the multivariable explorer on the double integral tab. It approximates the integral of x squared plus y squared over the rectangle from zero to a in x and zero to b in y by an n by n grid of midpoint cells. Start with a equals 2, b equals 1.5, and n equals 4. The readout shows a midpoint sum of 6.1523, an exact integral of 6.25, an error of negative 0.0977, and sixteen cells of area 0.1875 each. Drag n to 8. There are now sixty-four cells, the sum rises to 6.2256, and the error falls to negative 0.0244. Drag n to 12. There are 144 cells, the sum reaches 6.2391, and the error is negative 0.0109. Each time n doubles, the error is divided by four, confirming second-order convergence. In fact for this integrand the midpoint error is exactly negative the quantity a cubed times b plus a times b cubed, divided by twelve n squared. Now vary the rectangle. Double a from two to four while keeping b equal to 1.5. The exact integral jumps from 6.25 to 36.5, because the x squared term scales like a cubed times b while the y squared term scales like a times b cubed. Check the arithmetic: four cubed times 1.5 is 96, four times 1.5 cubed is 13.5, and their sum divided by three is 36.5. Watch the cells near the far corner darken, showing where the integrand is largest. The exact formula a cubed b plus a b cubed over three is not handed down from nowhere; it follows by evaluating the iterated integral, which we do next.

- **Why does this work?:** The double integral tab shows the midpoint sum, the exact integral, and the error as you change the rectangle size and the subdivision count n.
- **Example:** At a equals 2, b equals 1.5, and n equals 4, the midpoint sum is 6.1523, the exact value is 6.25, and the error is negative 0.0977. At n equals 8 the sum is 6.2256 and the error is negative 0.0244.

## [05:50] Iterated integrals and Fubini's theorem  
`rigor` · 203 words · est. 81 s
*Concepts:* iterated-integrals-and-fubini
*Visual equation:* `\iint_{[a,b]\times[c,d]}f(x,y)\,dA=\int_a^b\int_c^d f(x,y)\,dy\,dx=\int_c^d\int_a^b f(x,y)\,dx\,dy`

Fubini's theorem says that a double integral over a rectangle can be computed as an iterated integral in either order. For the lab integrand over zero to two in x and zero to 1.5 in y, integrating y first gives x squared times 1.5 plus y cubed over three from zero to 1.5, which is 1.5 x squared plus 1.125. Integrating that in x from zero to two gives 1.5 times eight thirds plus 1.125 times two, which is four plus 2.25, or 6.25. Integrating x first gives eight thirds plus two y squared, and integrating that in y from zero to 1.5 again gives four plus 2.25, or 6.25. The two orders agree. The practical lesson is to choose whichever order makes the inner integral easier. The theorem rests on continuity on a closed rectangle, or more generally on absolute integrability. Tonelli's theorem handles non-negative measurable functions even when the value is infinite, and boundary curves of area zero do not affect integrals over regions. These hypotheses are not technical decoration. Later we will meet a function whose two iterated integrals over the unit square are pi over four and negative pi over four because its absolute integral diverges near the origin.

- **Notation:** In the inner integral, the other variable is treated as a constant. The result is a function of the outer variable, which is then integrated.
- **Proof:** For continuous functions on closed rectangles, upper and lower Riemann sums can be grouped by columns or by rows and squeezed to the same limit. Absolute integrability extends the equality to signed functions.

## [07:11] Regions bounded by curves and reversing order  
`rigor` · 325 words · est. 130 s
*Concepts:* double-integrals-general-regions
*Visual equation:* `\iint_D f(x,y)\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\,dx`

For a region bounded by curves, the limits of integration become functions rather than constants. A Type I region has y bounded between two functions of x over an x-interval. A Type II region has x bounded between two functions of y. Setting up the integral requires drawing the region, finding intersections, and deciding which variable is bounded by functions and which ranges between constants. Two skills matter. First, choose the order that keeps the inner integral manageable. The classic reverse-order example is the integral from zero to one of the integral from x to one of e to the y squared dy dx. The inner antiderivative in y is not elementary. The region is the triangle zero less than or equal to x less than or equal to y less than or equal to one. Reversing the order gives the integral from zero to one of the integral from zero to y of e to the y squared dx dy. The inner integral in x simply multiplies by y, leaving the integral from zero to one of y e to the y squared dy, which equals one half times e minus one, about 0.8591. As a full worked example, consider the region bounded below by y equals x squared and above by y equals two x between x equals zero and x equals two. We integrate x plus y over this region. The inner integral in y gives four x squared minus x cubed minus x to the fourth over two. Integrating in x from zero to two gives 32 thirds minus four minus 16 fifths, which is 52 fifteenths, about 3.4667. As a check, the region has area four thirds, so the average value of x plus y is 52 fifteenths divided by four thirds, which is 2.6. When reversing order, redraw the region and rewrite the boundary curves in terms of the new outer variable rather than trying to manipulate limits algebraically.

- **Notation:** A Type I region has y between two functions of x. A Type II region has x between two functions of y. Some regions must be split into pieces.
- **Example:** The integral from zero to one of the integral from x to one of e to the y squared dy dx has no elementary inner antiderivative. Reversing the order gives the integral from zero to one of y e to the y squared dy, which equals one half e minus one, about 0.8591.

## [09:21] Why polar area carries the factor r  
`rigor` · 244 words · est. 98 s
*Concepts:* polar-coordinates, change-of-variables-jacobian
*Visual equation:* `\iint_D f(x,y)\,dA=\int_{\theta_1}^{\theta_2}\int_{r_1(\theta)}^{r_2(\theta)} f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta`

Polar coordinates replace x and y by x equals r cosine theta and y equals r sine theta. Differentiating with respect to r and theta gives the Jacobian matrix with rows cosine theta, negative r sine theta, and sine theta, r cosine theta. Its determinant is cosine theta times r cosine theta minus negative r sine theta times sine theta, which simplifies to r times cosine squared plus sine squared, or just r. Therefore the Cartesian area element dx dy becomes r dr d theta. Geometrically, a small polar cell has radial thickness dr and arc length r d theta along its outer edge, so its area is approximately r dr d theta. The check is immediate. The unit disk should have area pi. Integrating r from zero to one gives one half, and integrating that over a full turn gives pi. If you forgot the factor r, you would integrate one over zero to one and zero to two pi, getting two pi, twice the true area. Because of the factor r, outer rings are weighted more heavily than inner rings. For the disk of radius capital R, the integral of x squared plus y squared equals the integral of r cubed dr d theta, which is two pi times capital R to the fourth over four, or pi capital R to the fourth over two. Dividing by the disk area pi capital R squared gives average value capital R squared over two.

- **Proof:** Compute the Jacobian matrix of x equals r cosine theta, y equals r sine theta. Its determinant is r times cosine squared plus sine squared, which is r. Since r is non-negative, the area element is r dr d theta.
- **Notation:** The factor r is the absolute Jacobian determinant of the polar map. It accounts for the widening of circular arcs as the radius increases.

## [10:58] Exploring the annulus integral live  
`example` · 253 words · est. 101 s
*Concepts:* polar-coordinates
*Visual equation:* `\iint_D(x^2+y^2)\,dA=\frac{\pi}{2}\left(R^4-a^4\right)`
*Interactive visual:* `InteractiveEquation`

The annulus interactive equation evaluates the integral of x squared plus y squared over the ring a less than or equal to r less than or equal to capital R. In polar coordinates the integrand is r squared, the area element is r dr d theta, and the radial integral becomes the integral of r cubed. The result is pi over two times capital R to the fourth minus a to the fourth. Start with inner radius zero and outer radius two. The area is four pi, about 12.566. The integral is eight pi, about 25.133. The average value is two. Now raise the inner radius to one while keeping the outer radius at two. The annulus has area three pi, about 9.425. The integral is 7.5 pi, about 23.562. The average rises to 2.5. The inner disk of radius one contained 25 percent of the area but only 6.25 percent of the integral, because its integrand values are small. Removing it raises the average. Now drag the outer radius to three with inner radius zero. The area is nine pi, the integral is 40.5 pi, and the average is 4.5. The integral grows like the fourth power of radius while the area grows like the square, so the average grows like radius squared over two. If you drag the inner radius above the outer radius, the widget displays an error explaining that the outer radius must be larger. That is the input-validity check doing its job rather than returning a negative area.

- **Why does this work?:** The annulus widget computes the area, the polar integral of x squared plus y squared, and the average value as you move the inner and outer radii.
- **Example:** With inner radius zero and outer radius two, the area is four pi, the integral is eight pi, and the average is two. With inner radius one and outer radius two, the area is three pi, the integral is 7.5 pi, and the average is 2.5.

## [12:40] Triple integrals and cylindrical coordinates  
`rigor` · 278 words · est. 111 s
*Concepts:* triple-integrals-and-cylindrical-coordinates
*Visual equation:* `\iiint_E f(x,y,z)\,dV=\int_{\theta_1}^{\theta_2}\int_{r_1}^{r_2}\int_{z_1}^{z_2} f(r\cos\theta,r\sin\theta,z)\,r\,dz\,dr\,d\theta`

A triple integral sums integrand values over small boxes in space. On a rectangular box, Fubini's theorem reduces it to three iterated single integrals, and integrating one gives volume. Many solids are easier in cylindrical coordinates, where x equals r cosine theta, y equals r sine theta, and z is unchanged. The volume element is r dz dr d theta, which is just the polar area element r dr d theta multiplied by the height differential dz. A cylinder of radius capital R and height h becomes a rectangular box in r, theta, and z. Consider the solid cylinder where x squared plus y squared is at most four and z runs from zero to three. We integrate x squared plus y squared over it. In cylindrical coordinates the integrand is r squared, the volume element is r dz dr d theta, and the limits are r from zero to two, theta from zero to two pi, and z from zero to three. The z integral gives three. The r integral is the integral of r cubed from zero to two, which is four. The theta integral gives two pi. The product is 24 pi, about 75.398. The volume of the same cylinder is the integral of r dz dr d theta, which is 12 pi, about 37.699. Dividing the integral by the volume gives average value two, which is capital R squared over two, matching the disk average because the integrand does not depend on z. Cylindrical coordinates are the natural choice for cylinders, paraboloids, and cones whose axis is the z-axis, or solids bounded by surfaces such as z equals r squared and z equals four.

- **Notation:** In cylindrical coordinates, x equals r cosine theta, y equals r sine theta, and z stays z. The volume element is r dz dr d theta.
- **Example:** Over the cylinder with radius at most two and height from zero to three, the integral of x squared plus y squared is two pi times four times three, which is 24 pi, about 75.398. The cylinder volume is 12 pi.

## [14:31] Spherical coordinates and the cap widget  
`example` · 352 words · est. 141 s
*Concepts:* spherical-coordinates, change-of-variables-jacobian
*Visual equation:* `dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta,\qquad \iiint_E\rho^2\,dV=\frac{2\pi R^5}{5}\left(1-\cos\varphi_0\right)`
*Interactive visual:* `InteractiveEquation`

Spherical coordinates locate a point by its distance rho from the origin, its polar angle phi measured from the positive z-axis, and its azimuth theta measured in the xy-plane. The conversion is x equals rho sine phi cosine theta, y equals rho sine phi sine theta, and z equals rho cosine phi. The volume element is rho squared sine phi d rho d phi d theta. Two effects produce the factor: the area of a spherical shell of radius rho grows like rho squared, and latitude circles shrink toward the poles by a factor sine phi. A sphere of radius capital R is simply rho equals capital R, a cone around the z-axis is a constant phi, and a half-plane through the z-axis is a constant theta. The full ball has volume four thirds pi capital R cubed. The spherical cap interactive equation integrates rho squared, which is x squared plus y squared plus z squared, over a cap with radius at most capital R and polar angle from zero to phi zero. Since the integrand is rho squared and the volume element contributes rho squared sine phi, the radial integrand is rho to the fourth. The result is two pi capital R to the fifth over five times one minus cosine phi zero. At capital R equals two and phi zero equals 180 degrees, the readout gives cap volume 32 pi over three, about 33.510, integral 128 pi over five, about 80.425, and average value 2.4, which is three times capital R squared over five. Lower phi zero to 60 degrees. The volume and the integral both shrink by the same factor, one minus cosine 60 degrees divided by one minus cosine 180 degrees, which is 0.5 divided by two, or 0.25. The volume becomes eight pi thirds, about 8.378, the integral becomes 32 pi fifths, about 20.106, and the average stays exactly 2.4. That invariance is special to integrands that depend only on radius. The angular factor can change the cap volume without changing the radial distribution, and computing integral divided by volume gives an independent check on the setup.

- **Why does this work?:** Spherical coordinates describe a point by distance rho from the origin, polar angle phi from the positive z-axis, and azimuth theta. The volume element is rho squared sine phi d rho d phi d theta.
- **Example:** For radius two and cap angle 180 degrees, the volume is 32 pi over three, about 33.510, the integral of rho squared is 128 pi over five, about 80.425, and the average is 2.4. At cap angle 60 degrees both volume and integral drop by a factor of 0.25 while the average stays 2.4.

## [16:52] General changes of variables and the Jacobian  
`rigor` · 345 words · est. 138 s
*Concepts:* change-of-variables-jacobian
*Visual equation:* `\iint_D f(x,y)\,dA=\iint_S f(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv`

The Jacobian formula handles stretched and sheared regions. If x equals x of u and v and y equals y of u and v map a region S one-to-one onto D, with nonzero Jacobian determinant on the interior, then the integral over D of f of x and y equals the integral over S of f of x of u and v and y of u and v times the absolute value of the Jacobian determinant, du dv. The Jacobian determinant is the determinant of the two by two matrix with rows x sub u, x sub v and y sub u, y sub v. In three dimensions, the analogous determinant of the three by three matrix is multiplied into du dv dw. A concrete example is the ellipse x squared over four plus y squared at most one. Set x equals two u and y equals v. The ellipse becomes the unit disk u squared plus v squared at most one. The Jacobian matrix is diagonal with entries two and one, so its determinant is two and the area element is two du dv. The integrand x squared plus y squared becomes four u squared plus v squared. Over the unit disk, symmetry gives the integral of u squared as pi over four and the integral of v squared as pi over four. Therefore the integral over the ellipse is two times four times pi over four plus pi over four, which is two times five pi over four, or five pi over two, about 7.854. You can check this with modified polar coordinates x equals two r cosine theta and y equals r sine theta, whose Jacobian determinant is two r. The radial integral is the integral of two r cubed from zero to one, which is one half, and the angular integral is the integral of four cosine squared plus sine squared over a full turn, which is five pi. Their product is again five pi over two. Getting the same answer by two routes is a good habit when choosing coordinates.

- **Notation:** The Jacobian is the determinant of the matrix of partial derivatives of the old coordinates with respect to the new ones. Its absolute value multiplies the new area element.
- **Proof:** A smooth map is locally approximated by its linear derivative. A linear map with matrix A scales area by the absolute determinant of A. Summing over small cells and passing to the limit gives the change-of-variables formula.
- **Example:** For the ellipse x squared over four plus y squared at most one, set x equals two u and y equals v. The Jacobian determinant is two, the region becomes the unit disk, and the integral of x squared plus y squared is two times four times pi quarters plus pi quarter, which is five pi over two.

## [19:10] Forgetting the Jacobian and misreading limits  
`misconception` · 226 words · est. 90 s
*Concepts:* polar-coordinates, change-of-variables-jacobian

A common mistake in polar coordinates is to replace dx dy by dr d theta and keep going. That ignores the Jacobian factor r. A polar cell is a wedge, and its outer arc is longer than its inner arc, so its area is approximately r dr d theta. Without the factor r, the unit disk would have area two pi instead of pi, and the integral of r squared over a disk of radius two would come out as sixteen pi thirds instead of eight pi. A second mistake is to relabel Cartesian intervals as polar limits. Polar limits describe radial and angular bounds of the region; the disk from zero to capital R is r from zero to capital R and theta from zero to two pi, while the rectangle from zero to one in x and y is not a rectangle in polar coordinates. A general change of variables also requires checking that the map is one-to-one on the interior of the region, that the Jacobian does not vanish there, and that the image of the boundary has zero area. The general replacement is dx dy equals the absolute Jacobian determinant du dv, and in space dV equals the absolute three-dimensional Jacobian determinant du dv dw. The factor is the local area or volume scale of the coordinate map, not an optional correction.

- **Why does this work?:** In polar coordinates the area element is r dr d theta, not dr d theta. A change of variables also requires checking one-to-one mapping, nonzero Jacobian, and limits that describe the new region.
- **Example:** Without the factor r, the unit disk would have area two pi instead of pi, and the integral of r squared over a disk of radius two would be four pi instead of eight pi.

## [20:40] Quadrature, probability, and rendering  
`research` · 252 words · est. 101 s
*Concepts:* applications-surface-area-moments, change-of-variables-jacobian, triple-integrals-and-cylindrical-coordinates

Multiple integrals are the language in which continuous models in science and engineering are written. Numerical quadrature in two and three dimensions constructs cubature rules on triangles, tetrahedra, and curved elements, and adaptive mesh refinement places more cells where the integrand varies rapidly. The error estimates mirror the midpoint rule convergence you can watch in the explorer. In probability and statistics, joint densities are integrated over regions to obtain marginal distributions and event probabilities. Fubini's theorem justifies exchanging expectation and integration, and change-of-variables formulas produce the densities of transformed random variables and the normalizing constants of Bayesian posteriors. Because posterior integrals in high dimensions are usually intractable by iterated quadrature, Markov chain Monte Carlo and importance sampling estimate them from weighted samples, with Jacobian-weighted proposals for transformed parameter spaces. One classic trick samples uniformly in a disk by taking radius equal to the square root of a uniform variable and angle equal to two pi times another uniform variable, which compensates for the area factor r. In physics and graphics, masses, moments of inertia, gravitational potentials, and radiant energy are multiple integrals. Volume rendering accumulates emission along rays through participating media, and environment lighting integrates incident radiance over the sphere using spherical coordinates and cosine-weighted sampling. Finite element analysis assembles global integrals from local reference integrals, where the Jacobian determinant tracks how each element is stretched or sheared. High-dimensional integration also faces the curse of dimensionality: tensor-product grids grow exponentially with dimension, so modern practice turns to Monte Carlo and sparse quadrature.

- **AI / research connection:** In finite element methods, every element is mapped from a reference triangle or cube. The Jacobian determinant enters stiffness and mass matrices and measures mesh distortion.
- **Example:** Bayesian inference computes high-dimensional integrals of posterior densities. Change-of-variables formulas produce transformed densities, and Monte Carlo methods estimate integrals that iterated quadrature cannot handle.

## [22:21] Active recall: polar area element  
`recall` · 25 words · est. 10 s
*Concepts:* polar-coordinates, change-of-variables-jacobian

**Question:** Active recall. What is the area element in polar coordinates, and how do you derive it from the Jacobian determinant of the polar coordinate map?

*Model answer (revealed after the thinking pause):* The area element is r dr d theta. The polar map is x equals r cosine theta and y equals r sine theta. Its Jacobian matrix has first row cosine theta, negative r sine theta and second row sine theta, r cosine theta. The determinant is r times cosine squared plus sine squared, which equals r, and r is non-negative, so the absolute Jacobian is r.

## [22:31] Answer: wedge area is r dr d theta  
`recall` · 170 words · est. 68 s
*Concepts:* polar-coordinates, change-of-variables-jacobian

In polar coordinates x equals r cosine theta and y equals r sine theta. Differentiating gives the partial of x with respect to r as cosine theta, the partial of x with respect to theta as negative r sine theta, the partial of y with respect to r as sine theta, and the partial of y with respect to theta as r cosine theta. The Jacobian determinant is cosine theta times r cosine theta minus negative r sine theta times sine theta, which simplifies to r times cosine squared plus sine squared, or r. Since r is non-negative, the absolute Jacobian is r and the area element is r dr d theta. Geometrically, a narrow wedge from radius r to r plus dr and angle theta to theta plus d theta has area approximately the radial thickness dr times the arc length r d theta. This is why the unit disk has area pi, obtained by integrating r dr d theta, while forgetting the factor r would give two pi.

## [23:39] Active recall: spherical volume element  
`recall` · 27 words · est. 11 s
*Concepts:* spherical-coordinates, change-of-variables-jacobian

**Question:** Active recall. What are spherical coordinates, and what is the volume element dV in terms of rho, phi, and theta? Explain the origin of the angular factor.

*Model answer (revealed after the thinking pause):* Spherical coordinates use rho, the distance from the origin, phi, the angle from the positive z-axis, and theta, the azimuthal angle. The volume element is rho squared sine phi d rho d phi d theta. The rho squared factor comes from the area of a spherical shell of radius rho, and sine phi accounts for the shrinking circumference of latitude circles near the poles.

## [23:50] Answer: shell area times latitude factor  
`recall` · 212 words · est. 85 s
*Concepts:* spherical-coordinates

Spherical coordinates are x equals rho sine phi cosine theta, y equals rho sine phi sine theta, and z equals rho cosine phi. Rho is the distance from the origin, phi is the polar angle from the positive z-axis, and theta is the azimuthal angle in the xy-plane. A small change d rho in radius gives a thin spherical shell whose surface area is four pi rho squared, and an angular patch of width d phi and d theta occupies a fraction sine phi d phi d theta over four pi of that sphere, giving area rho squared sine phi d phi d theta. Multiplying by the radial thickness d rho gives volume element rho squared sine phi d rho d phi d theta. At the poles phi equals zero or pi, the latitude circles shrink to points, so sine phi vanishes and the coordinate grid degenerates. Integrating this volume element over a full ball of radius capital R gives the integral of rho squared from zero to capital R, times the integral of sine phi from zero to pi, times the integral of one over theta from zero to two pi. That is capital R cubed over three times two times two pi, which is four thirds pi capital R cubed.

## [25:14] Synthesis: sum, iterate, and change coordinates  
`synthesis` · 267 words · est. 107 s
*Concepts:* double-integrals-and-riemann-sums, iterated-integrals-and-fubini, double-integrals-general-regions, polar-coordinates, triple-integrals-and-cylindrical-coordinates, spherical-coordinates, change-of-variables-jacobian
*Visual equation:* `dA=r\,dr\,d\theta,\qquad dV=r\,dz\,dr\,d\theta,\qquad dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta`

Let us bring the chapter together. A double integral is the limit of double Riemann sums over small rectangles, and for a positive integrand it measures volume under a surface. The midpoint rule gives a second-order approximation on smooth integrands, which you can see in the double integral lab as the error falls by a factor of four whenever the number of subdivisions doubles. Fubini's theorem evaluates double integrals as iterated single integrals in either order, provided the integrand is continuous on a rectangle or more generally absolutely integrable. Over general regions, limits become boundary functions, and reversing the order often turns an impossible inner antiderivative into an elementary one. Coordinate changes adapt integrals to curved geometry. Polar coordinates supply area element r dr d theta and suit disks and annuli. Cylindrical coordinates supply volume element r dz dr d theta and suit solids symmetric about an axis. Spherical coordinates supply volume element rho squared sine phi d rho d phi d theta and suit balls, cones, and spherical caps. The general change-of-variables formula multiplies area or volume by the absolute Jacobian determinant, which measures local stretching and shearing. With these tools we compute masses, centers of mass, moments, averages, and surface areas, and we prepare for the vector calculus of the next chapter, where Green's theorem, Stokes' theorem, and the divergence theorem relate multiple integrals to integrals along curves and surfaces. Before moving on, check that you can set up a Type I or Type II region, derive the polar area element, evaluate a cylindrical or spherical integral, and decide when a Jacobian factor is needed.

- **Prerequisites:** Before moving on, make sure you can set up iterated integrals over rectangles and general regions, reverse the order of integration, use the polar, cylindrical, and spherical volume elements, and compute a Jacobian determinant for a change of variables.
- **Why does this work?:** Riemann sums define the integral, Fubini turns it into iterated single integrals, and coordinate changes adapt the integral to the geometry of the region at the cost of a Jacobian factor.
