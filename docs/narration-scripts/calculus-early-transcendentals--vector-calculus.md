# Vector Calculus: Fields, Circulation, Flux, and the Great Integral Theorems

**Book:** `calculus-early-transcendentals`  
**Lecture:** `vector-calculus`  
**Chapter:** `vector-calculus`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 17 · **Words:** 3457 · **Estimated narration time:** 23 min at 150 wpm

> A lecture covering Chapter 16 of Stewart, Clegg, and Watson's Calculus: vector fields, line integrals, conservative fields and potentials, Green's theorem, curl and divergence, parametric surfaces and surface integrals, Stokes' theorem, and the divergence theorem.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Two questions about a field of arrows  
`opening` · 242 words · est. 97 s
*Concepts:* vector-fields, line-integrals
*Interactive visual:* `VectorFieldExplorer`

Welcome to vector calculus. A vector field assigns an arrow to every point of a region. Wind velocity on a weather map is a vector field. The gravitational pull of the sun at every location in space is a vector field. The electric force around a charge is a vector field. Two questions organize the entire chapter. First, how much does the field push along a given curve? That measurement is a line integral, and when the curve is closed we call it circulation. Second, how much of the field escapes through a given surface? That measurement is a surface integral, and through a closed surface we call it flux. The surprising theme is that both boundary measurements are controlled by derivatives of the field inside the region. The fundamental theorem for line integrals replaces a path integral by endpoint values of a potential. Green's theorem turns circulation around a plane curve into a double integral of a local spin density. Stokes' theorem does the same for a curve in space and a surface it bounds. The divergence theorem turns outward flux through a closed surface into a triple integral of a source density. Each theorem says that the integral of a derivative over a region equals the integral of the original object over the boundary. In this lecture we build the local derivatives, divergence and curl, then the two kinds of integrals, and then the four boundary theorems that connect them.

- **Notation:** A vector field assigns a vector to each point of a region. In the plane it has two components, and in space three. Divergence is a scalar; curl is a vector.
- **Why does this work?:** The chapter asks how much a field pushes along a curve and how much escapes through a surface. The answers are line and surface integrals, and the great theorems compute them from derivatives inside the region.

## [01:36] Dye, paddle wheels, and the local derivatives  
`intuition` · 190 words · est. 76 s
*Concepts:* divergence-and-curl

Here is the physical picture. Imagine dropping a tiny cluster of dye into a fluid whose velocity is a vector field. If the cluster spreads outward at a point, the field has positive divergence there, like a spring. If the cluster shrinks, the divergence is negative, like a drain. Now imagine placing an extremely small paddle wheel at the same point. If the wheel spins, the field has curl along the axis of the spin, and a faster spin means a larger curl. A field that simply rotates around the origin has zero divergence everywhere, because nothing piles up, but its curl is nonzero and constant. A field that flows straight outward from the origin has positive divergence and zero curl, because nothing spins. The saddle flow pushes outward horizontally and inward vertically at the same rate, so its divergence is zero and its curl is zero, yet it stretches the fluid along one axis and compresses it along the other. Divergence and curl do not capture everything; they capture the first-order source and rotation of the field. The stretching lives in the remaining symmetric part of the derivative matrix.

- **Why does this work?:** Divergence measures spreading or piling up of a tiny cluster of dye. Curl measures the spin of a tiny paddle wheel placed in the flow.
- **Example:** The saddle flow that pushes outward along x and inward along y has zero divergence and zero curl, yet it stretches the fluid along one direction and compresses it along another.

## [02:52] Touring the vector field lab  
`intuition` · 225 words · est. 90 s
*Concepts:* vector-fields, divergence-and-curl
*Interactive visual:* `VectorFieldExplorer`

The interactive vector field explorer should be the center of your study of the local point of view. Start with the rotation field, written as the vector with components minus y and x. Move the probe anywhere and shrink the test box half-width from 0.45 toward 0.15. The exact divergence stays zero and the exact curl stays two, while the flux per area falls toward zero and the circulation per area climbs toward two. Now switch to the radial source field with components x and y. The roles exchange: divergence is two and curl is zero. Choose the shear flow with components y and zero. Divergence is zero, but curl is minus one, so the circulation per area approaches minus one while the flux per area vanishes. The saddle field has both derivatives equal to zero at every point. Finally choose the curved shear field with components y squared and x. Its divergence is zero everywhere, but its curl equals one minus two y, so rotation changes with height. Place the probe at x equals 1.10 and y equals 0.70. The exact curl is one minus 1.40, which is minus 0.40, and the circulation per area of a small box reads close to minus 0.40. Drag the probe upward through y equals 0.50 and watch the numerical readout change sign along with the exact formula.

- **Example:** In the curved shear field, divergence is zero everywhere and curl equals one minus two y. At the probe point with coordinates 1.10 and 0.70, the curl is exactly minus 0.40.
- **Why does this work?:** The lab computes flux per area and circulation per area around a small test box. Shrinking the box makes the numerical densities approach divergence and curl.

## [04:22] Component formulas for divergence and curl  
`rigor` · 201 words · est. 80 s
*Concepts:* divergence-and-curl
*Visual equation:* `\nabla\cdot\mathbf F=P_x+Q_y+R_z, \qquad (\nabla\times\mathbf F)\cdot\mathbf k=Q_x-P_y`

Formally, for a field F with components P, Q, and R, the divergence is the sum of P sub x, Q sub y, and R sub z. It is a scalar function. The curl is the vector obtained from the formal cross product of the operator del with F. Its first component is R sub y minus Q sub z, its second is P sub z minus R sub x, and its third is Q sub x minus P sub y. In the plane, only the third component survives, so the scalar curl is Q sub x minus P sub y. Why these combinations? Surround a point with a tiny closed surface. The net outward flux divided by the enclosed volume tends to the divergence as the surface shrinks. Place a tiny oriented loop through the point. The circulation around the loop divided by the enclosed area tends to the component of curl along the loop axis. Positive divergence means a source; negative divergence means a sink. A positive plane curl means counterclockwise spin; a negative one means clockwise spin. The lab's numerical estimates use finite boxes, and shrinking the box is what connects those estimates to the exact partial-derivative formulas.

- **Notation:** For F equal to P, Q, R, divergence is the sum of the partial derivatives of each component with respect to its own coordinate. The curl is a vector whose z component in the plane is Q sub x minus P sub y.
- **Why does this work?:** These combinations are exactly the limits of flux per volume and circulation per area for tiny boxes and loops. Both definitions are coordinate-free, and the component formulas follow from them.

## [05:43] Work and circulation along a curve  
`rigor` · 262 words · est. 105 s
*Concepts:* line-integrals
*Visual equation:* `\int_C \mathbf F\cdot d\mathbf r=\int_a^b \mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt`

Along a curve, only the component of the field tangent to the path contributes. Let the oriented curve C be given by r of t for t between a and b. The line integral of F along C is the integral from a to b of the dot product of F evaluated at r of t with the velocity vector r prime of t. In components, this is the integral of P dx plus Q dy plus R dz along C. The value does not depend on which smooth parameterization you choose, as long as the orientation is preserved. Reversing the direction of travel multiplies the integral by minus one. Physically, if F is a force and r of t is the trajectory of a particle, the dot product of force with displacement is the small amount of work done, and the integral adds these contributions along the journey. If F is a velocity field, the same integral measures how much fluid is pushed around the loop, which we call circulation. Consider the vortex field with components minus y and x, and join the point (1, 0) to the point (0, 1) in two ways. Along the straight segment, the work is exactly 1. Along the quarter of the unit circle, the field is tangent to the circle with length 1, so the work is the arc length, pi over two, about 1.571. The endpoints agree and the work does not. This field is not conservative, and the gap between 1 and 1.571 is precisely the curl enclosed between the two paths.

- **Notation:** A line integral of a vector field adds the tangential component along an oriented curve. In component form it is the integral of P dx plus Q dy plus R dz.
- **Example:** For the vortex field with components minus y and x, the work from the point (1, 0) to (0, 1) along the straight segment is 1, while along the quarter of the unit circle it is pi over two, about 1.571.

## [07:28] The fundamental theorem for line integrals  
`rigor` · 291 words · est. 116 s
*Concepts:* conservative-fields
*Visual equation:* `\int_C \nabla f\cdot d\mathbf r = f(\mathbf r(b))-f(\mathbf r(a))`

A vector field is conservative on an open region if it is the gradient of a scalar function f, called a potential. Gradient fields are the exact analogue of antiderivatives. The fundamental theorem for line integrals says that if F equals the gradient of f, then the integral of F along a curve from A to B equals f of B minus f of A. The proof is short. Parameterize the curve by r of t. By the multivariable chain rule, the dot product of the gradient of f at r of t with r prime of t is exactly the derivative with respect to t of the composite function f of r of t. The single-variable fundamental theorem of calculus then turns the integral into the difference of the composite at the two endpoints. Because only the endpoints appear, the line integral is path independent, and its value around every closed loop is zero. Three statements are equivalent on a connected open region: F is conservative, every line integral is path independent, and every closed loop integral is zero. How do you recognize a conservative field? If F has components P, Q, and R, and F is a gradient with continuous second partial derivatives, then P sub y equals Q sub x, P sub z equals R sub x, and Q sub z equals R sub y, which says the curl of F is zero. On a simply connected region, meaning every closed loop can be shrunk to a point inside the region, zero curl is also sufficient. For example, the field with components y squared and 2xy is the gradient of x times y squared, so the work from the origin to (2, 3) is 18 along every path.

- **Proof:** Parameterize the curve, apply the multivariable chain rule to recognize the integrand as the derivative of f composed with the curve, then apply the single-variable fundamental theorem of calculus.
- **Why does this work?:** Only gradient fields have this property. On a simply connected region, a field with zero curl is a gradient field; on a region with a hole, that conclusion can fail.

## [09:24] Green's theorem and the cancellation of interior edges  
`rigor` · 321 words · est. 128 s
*Concepts:* greens-theorem
*Visual equation:* `\oint_C P\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA`

Green's theorem is the two-dimensional bridge between a circulation integral around a closed curve and a double integral over the region it encloses. Let C be a counterclockwise simple closed curve bounding a region D, and let P and Q have continuous partial derivatives on an open region containing D. Then the integral around C of P dx plus Q dy equals the double integral over D of Q sub x minus P sub y. Here is why. Take a small rectangle with width h and height k. Write the counterclockwise circulation as four side integrals. Bottom and right run forward; top and left run backward, producing minus signs. Group the two horizontal sides and the two vertical sides. On the horizontal pair, the difference of P values is an integral of P sub y over the height, by the fundamental theorem of calculus. On the vertical pair, the difference of Q values is an integral of Q sub x over the width. Swapping the order of integration in one term puts both pieces over the same rectangle, giving the double integral of Q sub x minus P sub y. For a general region, tile it with small rectangles. Every interior edge appears twice with opposite orientation, so those contributions cancel, leaving only the outer boundary. The same cancellation works for regions with holes if the inner boundaries are oriented clockwise. As an example, take the field with components x squared minus y cubed and x cubed plus y squared around the unit circle. Here Q sub x is 3 x squared and P sub y is minus 3 y squared, so the integrand is 3 times x squared plus y squared. In polar coordinates its integral over the unit disk is the integral from 0 to 2 pi of the integral from 0 to 1 of 3 r cubed dr d theta, which equals 3 pi over 2, about 4.712.

- **Proof:** Prove the identity on a small rectangle by writing the circulation as four side integrals, use the fundamental theorem of calculus on each pair of opposite sides, and combine into a double integral. General regions follow by tiling with rectangles, since interior edges cancel.
- **Example:** For the field with components x squared minus y cubed and x cubed plus y squared around the unit circle, the integrand is 3 times x squared plus y squared, whose integral over the unit disk is 3 pi over 2, about 4.712.

## [11:32] Live check: a scaled vortex around a circle  
`example` · 220 words · est. 88 s
*Concepts:* greens-theorem
*Visual equation:* `\oint_C \mathbf F\cdot d\mathbf r = 2\pi a R^2 = \iint_D 2a\,dA`
*Interactive visual:* `InteractiveEquation`

Let us watch Green's theorem work in a live interactive equation. Take the scaled vortex field with components minus a y and a x, where a is a positive strength parameter, and take the curve C to be the circle of radius R centered at the origin, traversed counterclockwise. Directly parameterizing the circle gives a circulation of 2 pi times a times R squared. On the other side, the scalar curl is the constant 2a, and integrating it over the disk of area pi R squared gives the same 2 pi a R squared. In the widget, slide the radius R and the strength a. With radius 1 and strength 1, the circulation reads 6.283 and the double integral of the curl reads 6.283. Increase the radius to 2 at strength 1. The area quadruples to 12.566, the circulation quadruples to 25.133, and the circulation per unit area stays at 2. Now set the radius back to 1 and raise the strength to 2.5. Both sides become 15.708 and the curl reads 5.00. The flux is always zero for this field, because the vortex is tangent to every centered circle and never crosses it outward. The line integral and the area integral are computed by separate formulas in the widget, so their agreement is a genuine check of Green's theorem.

- **Example:** At radius 1 and strength 1, the circulation is 2 pi, about 6.283. At radius 2 and strength 1 it is 8 pi, about 25.133. At radius 1 and strength 2.5 it is 5 pi, about 15.708.
- **Notation:** The field is minus a y in the x direction and a x in the y direction. It is tangent to every circle centered at the origin, with constant scalar curl 2a and zero divergence.

## [13:00] Stokes' theorem and the divergence theorem  
`rigor` · 260 words · est. 104 s
*Concepts:* stokes-and-divergence, parametric-surfaces
*Visual equation:* `\oint_C \mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS, \qquad \oiint_S \mathbf F\cdot d\mathbf S=\iiint_E(\nabla\cdot\mathbf F)\,dV`

Stokes' theorem lifts Green's theorem from a flat region to a curved surface in space. Let S be an oriented surface with unit normal n, and let C be its boundary curve oriented consistently by the right-hand rule. Then the circulation of F around C equals the flux of the curl of F through S. If two surfaces share the same boundary curve, they give the same circulation, because the flux of a curl through any closed surface is zero. The divergence theorem goes from a closed surface to the solid it encloses. Let E be a solid region with boundary S oriented outward. Then the outward flux of F through S equals the triple integral over E of the divergence of F. This is the statement that total outward flow through a boundary counts all the sources inside. For the radial field F equal to k times (x, y, z), the divergence is the constant 3k. Through a sphere of radius R, the outward flux is the field magnitude kR times the sphere area 4 pi R squared, which is 4 pi k R cubed. The triple integral of 3k over the ball of volume four thirds pi R cubed is the same 4 pi k R cubed. In the interactive widget, set radius 2 and strength 1. The area is 16 pi, the volume is 32 pi over 3, and both the flux and the triple integral read 32 pi, about 100.531. Change the strength to 2 at radius 1.5 and both sides read 27 pi, about 84.823.

- **Notation:** For Stokes' theorem, the boundary curve is oriented by the right-hand rule relative to the unit normal of the surface. For the divergence theorem, the closed surface is oriented outward from the solid region.
- **Example:** For the radial field k times (x, y, z) through a sphere of radius R, the divergence is the constant 3k and the flux is 4 pi k R cubed. At radius 2 and strength 1, that is 32 pi, about 100.531.

## [14:44] Zero curl on a punctured plane  
`misconception` · 237 words · est. 95 s
*Concepts:* conservative-fields, greens-theorem

Two misconceptions deserve attention. The first is that zero divergence must mean the field is constant, or that zero divergence and zero curl mean the same thing. They measure different pieces of the derivative matrix. The vortex field has zero divergence and curl two. The radial field has divergence three and curl zero. The curved shear has divergence zero and curl one minus two y, which changes sign with height. The second misconception is that zero curl always implies a conservative field. Consider the field with components minus y divided by the sum of x squared and y squared, and x divided by the same sum. Wherever the field is defined, away from the origin, a direct differentiation shows that Q sub x minus P sub y is zero. So the curl vanishes identically. Yet around the unit circle, the field reduces to minus y and x, and the circulation is 2 pi, not zero. What went wrong? The domain is the plane with one point removed, which is not simply connected. The unit circle cannot be shrunk to a point without crossing the missing origin, where the field blows up. On an annulus, Green's theorem applies only when both boundary circles are included with opposite orientations, and the inner circle contributes minus 2 pi, cancelling the outer one. This field is the prototype of a vortex line and of the magnetic field around a current-carrying wire.

- **Example:** The field with components minus y divided by x squared plus y squared and x divided by x squared plus y squared has curl zero wherever it is defined, yet its circulation around the unit circle is 2 pi.
- **Why does this work?:** Zero curl implies conservative only on a simply connected region. A missing point prevents the loop from shrinking to a point inside the domain.

## [16:19] Vector calculus in computation and physics  
`research` · 197 words · est. 79 s
*Concepts:* stokes-and-divergence, divergence-and-curl

These theorems are not museum pieces. Finite volume methods for fluid flow and electromagnetism integrate a conservation law over each small cell and replace the volume divergence by fluxes through the cell faces. When two cells share a face, the flux leaving one enters the other, so interior face contributions cancel and the total conserved quantity changes only through the outer boundary. This is the discrete divergence theorem, and it is why such schemes conserve mass or charge to machine precision. Finite element methods for electromagnetism use curl-conforming basis functions so that tangential components cancel across shared element faces, which is the discrete version of Stokes' theorem. In computer graphics, the Helmholtz-Hodge decomposition splits a vector field into a gradient part, a divergence-free part, and a harmonic part. Fluid animations use it to project a velocity field onto the divergence-free fields, and the projection step solves a Poisson equation that comes directly from the divergence theorem. In machine learning, neural fields represent three-dimensional scenes or physical fields as continuous functions parameterized by networks. Automatic differentiation supplies gradients, divergences, and curls of these learned fields, and physics-informed training adds losses that penalize violations of the relevant differential equations.

- **AI / research connection:** Physics-informed neural networks represent fields with neural networks and add losses for divergence and curl residuals computed by automatic differentiation. Fluid simulation uses Helmholtz-Hodge projection to enforce zero divergence.
- **Example:** Finite volume codes integrate the conservation law over each cell and replace the volume divergence by fluxes through the faces. Cancellation of interior face fluxes gives exact discrete conservation.

## [17:38] Active recall: the four boundary theorems  
`recall` · 23 words · est. 9 s
*Concepts:* greens-theorem, stokes-and-divergence

**Question:** Active recall. State the fundamental theorem for line integrals, Green's theorem, Stokes' theorem, and the divergence theorem, and say what each one equates.

*Model answer (revealed after the thinking pause):* The fundamental theorem for line integrals says the integral of the gradient of f along a curve from A to B equals f of B minus f of A, so only endpoints matter. Green's theorem says the counterclockwise circulation of P dx plus Q dy around a plane curve equals the double integral of Q sub x minus P sub y over the enclosed region. Stokes' theorem says the circulation of F around a boundary curve equals the flux of curl F through an oriented spanning surface. The divergence theorem says the outward flux of F through a closed surface equals the triple integral of the divergence of F over the enclosed solid.

## [17:47] Answer: boundary integrals equal interior derivative integrals  
`recall` · 176 words · est. 70 s
*Concepts:* greens-theorem, stokes-and-divergence

The fundamental theorem for line integrals says that the integral of the gradient of f along a curve from A to B equals f of B minus f of A, so the work in a conservative field depends only on endpoints and vanishes around a closed loop. Green's theorem says the counterclockwise circulation of P dx plus Q dy around a plane curve equals the double integral of Q sub x minus P sub y over the enclosed region. Its flux companion replaces the circulation with outward flux and the integrand with P sub x plus Q sub y. Stokes' theorem says the circulation of F around a boundary curve equals the flux of curl F through an oriented spanning surface, with the curve oriented by the right-hand rule. The divergence theorem says the outward flux of F through a closed surface equals the triple integral of the divergence of F over the enclosed solid. In every case the integral of a derivative over a region equals the integral of the original object over its boundary.

## [18:58] Active recall: divergence and curl at a point  
`recall` · 30 words · est. 12 s
*Concepts:* divergence-and-curl

**Question:** Active recall. How are divergence and curl defined through flux and circulation, what are their component formulas, and why does the punctured plane break the curl test for conservative fields?

*Model answer (revealed after the thinking pause):* Divergence at a point is the limit of outward flux through a small closed surface divided by the enclosed volume, and equals P sub x plus Q sub y plus R sub z. Curl along an axis is the limit of circulation around a small loop perpendicular to that axis divided by the enclosed area; in the plane its single component is Q sub x minus P sub y. The punctured plane breaks the converse because it has a hole: the angular field has curl zero where defined but circulation 2 pi around the unit circle, since the loop cannot contract past the missing origin.

## [19:10] Answer: local densities and a topological obstruction  
`recall` · 166 words · est. 66 s
*Concepts:* divergence-and-curl, conservative-fields

Divergence at a point is the limit of outward flux through a small closed surface divided by the enclosed volume. For a field with components P, Q, and R, it equals P sub x plus Q sub y plus R sub z. Curl along a unit axis is the limit of circulation around a small loop perpendicular to that axis divided by the enclosed area, with orientation given by the right-hand rule. In the plane, the only component is Q sub x minus P sub y. The converse of the curl test fails on the punctured plane because the domain has a hole. The angular field with components minus y over r squared and x over r squared has curl zero wherever it is defined, yet its circulation around the unit circle is 2 pi. The loop cannot be shrunk to a point without crossing the missing origin, so the region is not simply connected and the local curl-free condition does not produce a single-valued potential.

## [20:16] Synthesis: one pattern, four theorems  
`synthesis` · 223 words · est. 89 s
*Concepts:* divergence-and-curl, line-integrals, conservative-fields, greens-theorem, stokes-and-divergence, parametric-surfaces
*Visual equation:* `\int_{\partial M}\omega=\int_M d\omega`

Let us bring the chapter together. A vector field assigns arrows to points. Its divergence is the outward flux density and its curl is the circulation density, both obtained from first partial derivatives and both visible in the vector field explorer as flux per area and circulation per area around a shrinking test box. A line integral adds the tangential component of the field along a curve and measures work or circulation. When the field is a gradient, the fundamental theorem for line integrals collapses every path to the potential difference between its endpoints, and on a simply connected region zero curl guarantees such a potential. Green's theorem converts circulation around a plane curve into the double integral of Q sub x minus P sub y, and the live vortex widget shows both sides tracking each other as the radius and strength change. Stokes' theorem and the divergence theorem extend the same boundary cancellation to surfaces and solids, with the sphere flux widget checking four pi k R cubed from two directions. Orientation is the common thread, and topology is the one obstacle: a curl-free field on a region with a hole can still carry nonzero circulation. In the next chapter, differential equations and the physics of fields use these identities constantly, especially in Maxwell's equations and the continuity equation of fluid flow.

- **Prerequisites:** Before moving on, make sure you can compute divergence and curl, evaluate a line integral from a parameterization, construct a potential for a conservative field, use Green's theorem on a disk or rectangle, and set up a surface integral with a cross-product normal.
- **Why does this work?:** The four theorems are instances of one boundary-and-derivative identity. Orientation and the topology of the region decide when a curl-free field is a gradient field.

## [21:45] Quick revision: the essential formulas in words  
`revision` · 193 words · est. 77 s
*Concepts:* divergence-and-curl, greens-theorem, stokes-and-divergence

A compact recap. Divergence is P sub x plus Q sub y plus R sub z and measures source density. In the plane, curl is Q sub x minus P sub y and measures counterclockwise circulation density. A line integral of F along a curve integrates the dot product of F with the tangent velocity. A conservative field is a gradient, its line integrals depend only on endpoints, its closed loop integrals vanish, and on a simply connected region it is recognized by zero curl. Green's theorem equates circulation around a plane boundary to the double integral of curl over the enclosed area; its flux form equates outward flux to the double integral of divergence. Stokes' theorem equates circulation around a spatial boundary curve to curl flux through a spanning surface. The divergence theorem equates outward flux through a closed surface to the triple integral of divergence inside. A parametric surface has area element equal to the length of the cross product of its tangent vectors, and its oriented flux element is that cross product itself. Orientation reverses signs, and a hole in the region can support a curl-free field with nonzero circulation.
