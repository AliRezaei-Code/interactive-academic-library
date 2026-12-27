# Differential Calculus of Vector Fields

**Book:** `feynman-lectures-vol2`  
**Lecture:** `vector-fields`  
**Chapter:** `vector-fields`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1569 · **Estimated narration time:** 10 min at 150 wpm

> A lecture on Feynman's chapter 2 of Volume II: scalar and vector fields, and the three spatial derivatives — gradient, divergence and curl — as answers to geometric questions about how fields change.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From particles to fields  
`opening` · 137 words · est. 55 s
*Concepts:* vector-field
*Visual equation:* `\mathbf F = \mathbf F(x,y,z,t)`
*Interactive visual:* `VectorFieldExplorer`

Welcome to Feynman's differential calculus of vector fields. In earlier physics you tracked particles, each with a position and velocity. In electromagnetism and fluid dynamics we make a different choice. We attach a number or an arrow to every point of space. A scalar field assigns one number to each point, like temperature at every location in a room. A vector field assigns a vector to each point, like the velocity of water in a river, or the electric field around a charge. Once fields become the main objects, we need a calculus that tells us how they vary from point to point. There are three basic derivatives: gradient, divergence and curl. Each answers a distinct geometric question, and together they let us write Maxwell's equations and the equations of fluid flow in a few compact lines.

## [00:54] The gradient points uphill  
`intuition` · 154 words · est. 62 s
*Concepts:* gradient
*Visual equation:* `\nabla\phi = \left(\frac{\partial\phi}{\partial x},\frac{\partial\phi}{\partial y},\frac{\partial\phi}{\partial z}\right)`

Start with a scalar field: imagine the height of a hill as a function of two coordinates. At any point, ask which direction makes the height increase fastest. The answer is the gradient. In Cartesian coordinates it is the vector whose components are the partial derivatives with respect to x, y and z. Why? If you take a tiny step delta r, the change in height is the dot product of the gradient with that step. This is just the multivariable chain rule. The dot product is largest when the step points along the gradient, so the gradient points in the direction of steepest ascent, and its length is the slope in that direction. Walk perpendicular to the gradient and the height does not change to first order: you are following a contour line. That is why the gradient is always normal to level surfaces, a fact we will use constantly for electric potential.

- **Notation:** $\nabla$, called del or nabla, is a vector of derivative operators: $(\partial_x,\partial_y,\partial_z)$.
- **Example:** If $\phi(x,y)=x^2+y^2$, then $\nabla\phi=(2x,2y)$: at $(1,2)$ the steepest ascent is in direction $(2,4)$, and the slope is $\sqrt{20}$ per metre.

## [01:56] Directional derivatives in every direction  
`rigor` · 141 words · est. 56 s
*Concepts:* gradient
*Visual equation:* `D_{\hat u}\phi = \nabla\phi\cdot\hat u = |\nabla\phi|\cos\theta`

Let us make this precise. Choose a unit vector u, a direction in space. The directional derivative of phi along u is the rate at which phi changes when you move in that direction: take a tiny step epsilon times u, subtract the starting value, divide by epsilon, and let epsilon shrink to zero. Expanding to first order, the change is epsilon times the sum of each partial derivative multiplied by the corresponding component of u. That sum is the dot product of the gradient with u. Writing it as the gradient magnitude times cosine of the angle between them explains everything. Straight uphill, derivative equals the gradient magnitude. Downhill, it is the negative of that. Along a contour, at ninety degrees, it is zero. The gradient is a compact machine that answers the directional-derivative question for every direction at once.

- **Proof:** Expand $\phi(\mathbf r+\varepsilon\hat u)$ to first order in $\varepsilon$ using the chain rule, divide by $\varepsilon$, and let $\varepsilon\to 0$.
- **Why does this work?:** The dot product formula $|\nabla\phi|\cos\theta$ shows why the gradient simultaneously encodes the direction and magnitude of steepest ascent for every possible walking direction.

## [02:52] Divergence: sources, sinks and flux per volume  
`intuition` · 161 words · est. 64 s
*Concepts:* divergence
*Visual equation:* `\nabla\cdot\mathbf F = \frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z}`
*Interactive visual:* `VectorFieldExplorer`

Now take a vector field, arrows at every point. The divergence asks: is there a net source or sink at this point? Surround a point with a tiny closed box. Measure how much field flows out through the faces minus how much flows in. Divide by the volume of the box. That limit is the divergence. In Cartesian coordinates it is the sum of the partial derivatives of each component with respect to its own coordinate. Let us check two examples from the interactive field explorer. The radial field F equals x, y pushes outward from every point; its divergence is one plus one, two. It has sources everywhere. The vortex field F equals minus y, x circles around the origin; divergence is zero plus zero. Nothing accumulates anywhere. In electromagnetism, Gauss's law in differential form says the divergence of the electric field is charge density divided by epsilon naught. Charge density is precisely the source strength of the electric field.

- **Notation:** $\nabla\cdot\mathbf F$ is a scalar, not a vector. It can be positive, negative or zero at each point.
- **Example:** For radial outflow $\mathbf F=(x,y)$, divergence is $1+1=2$ everywhere. For solid-body rotation $\mathbf F=(-y,x)$, divergence is $0+0=0$: pure swirl has no net outflow.

## [03:57] Curl: the paddle-wheel test  
`intuition` · 176 words · est. 70 s
*Concepts:* curl
*Visual equation:* `(\nabla\times\mathbf F)_z = \frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}`
*Interactive visual:* `VectorFieldExplorer`

The second way a vector field can vary is through local rotation. Put an imaginary paddle wheel at a point in the field and ask whether the flow spins it. The curl is a vector along the axis about which it spins fastest. Its magnitude is the circulation of the field around a tiny loop, divided by the loop's area. For a loop in the xy plane, the z-component is the x-derivative of the y-component minus the y-derivative of the x-component. Let us test examples. In the vortex field minus y, x, the curl is two, constant, pointing out of the page. A paddle wheel spins counterclockwise everywhere. In the radial field x, y, there is no tendency to rotate: the curl is zero. In the shear flow y, zero, arrows point right above the axis and left below it; a paddle wheel spins clockwise, so the curl is minus one. And notice something subtle: a field can have zero curl globally in some region and still circulate around a hole, which is our counterexample later.

- **Example:** In the field explorer, compare the vortex $(-y,x)$ with curl $2$, the shear flow $(y,0)$ with curl $-1$, and the radial source $(x,y)$ with curl $0$.
- **Why does this work?:** Curl measures circulation per unit area of an infinitesimally small loop. It is nonzero only when the field has a local rotational tendency, not every field that points in circles globally.

## [05:07] Why these three derivatives are enough  
`rigor` · 156 words · est. 62 s
*Concepts:* gradient, divergence, curl
*Visual equation:* `\mathbf F(\mathbf r+\delta\mathbf r) \approx \mathbf F(\mathbf r) + J\,\delta\mathbf r`

A thoughtful listener might ask: why are gradient, divergence and curl enough? Consider how a vector field changes when you move a tiny step away from a point. To first order, the field changes by a three-by-three matrix, the Jacobian, acting on your step. That matrix has nine numbers. Its trace, the sum of its diagonal entries, is the divergence. Its antisymmetric part has three independent numbers, and those are precisely the components of the curl. What remains is the symmetric traceless part, five numbers describing stretching and squeezing along directions without changing volume or rotating. So divergence and curl are not arbitrary operations: they are the trace and antisymmetric parts of the local change matrix, the pieces responsible for sources and rotation. In the language of differential forms, both identities, divergence of a curl equals zero and curl of a gradient equals zero, are the single statement that applying the exterior derivative twice gives zero.

- **Proof:** The Jacobian matrix $J_{ij}=\partial F_i/\partial x_j$ has nine entries. Its trace is divergence; its antisymmetric three-component part is curl; its symmetric traceless part is shear.
- **Why does this work?:** This explains why Helmholtz's theorem says divergence and curl plus boundary conditions determine a vector field: they capture the source and rotation parts of its first-order change, while the shear part is constrained by integrability.

## [06:10] Product rules, identities and a worked example  
`example` · 190 words · est. 76 s
*Concepts:* divergence, curl
*Visual equation:* `\nabla\cdot(\nabla\times\mathbf F)=0,\qquad \nabla\times(\nabla\phi)=\mathbf 0`

Because del is a differential operator, it obeys product rules, just as ordinary derivatives do. For example, the divergence of a scalar field times a vector field splits into the scalar times the divergence of the field plus the field dotted into the gradient of the scalar. Two identities are especially important. The divergence of a curl is always zero, and the curl of a gradient is always zero. They follow because mixed partial derivatives commute. Physically, the first says that a field that circulates in closed loops has no net source: there are no magnetic monopoles because the magnetic field is the curl of a vector potential. The second says that a gradient field cannot circulate: electrostatic fields can be written as minus the gradient of a potential, so their curl is zero and energy is conserved around loops. Let us compute one example. Take F equals x y, y z, z x. The divergence is y plus z plus x. The curl is minus y, minus z, minus x. Dot the gradient operator with that curl and you get zero, a small consistency check that catches algebra slips.

- **Example:** For $\mathbf F=(xy, yz, zx)$: divergence is $x+y+z$; curl is $(-y,-z,-x)$. Dotting $\nabla$ with that curl gives zero, as it must.
- **Proof:** Apply the ordinary product rule coordinate by coordinate. For $\nabla\cdot(f\mathbf F)$ you get $f\nabla\cdot\mathbf F+\mathbf F\cdot\nabla f$.

## [07:26] From Maxwell and fluids to neural fields  
`research` · 138 words · est. 55 s
*Concepts:* divergence, curl, vector-field

These operators are everywhere in modern science and engineering. Maxwell's four equations are two divergence statements and two curl statements about electric and magnetic fields. In fluid mechanics, an incompressible fluid satisfies divergence of velocity equals zero, and an irrotational flow has curl of velocity equals zero; vorticity is the curl of velocity and governs how turbulence forms. In geometry they become the exterior derivative and Hodge Laplacian on manifolds. And in machine learning, neural fields represent continuous three-dimensional scenes or physical fields with neural networks. Automatic differentiation gives exact gradients, divergences and Laplacians of the learned field, which appear as regularisers: a network that predicts fluid velocity can be penalised when its divergence is nonzero, encoding incompressibility directly into the loss. Physics-informed neural networks similarly penalise residuals of partial differential equations written with div, grad and curl.

- **AI / research connection:** Implicit neural fields and physics-informed networks evaluate gradients and divergences by automatic differentiation. Regularising a learned velocity field to be divergence-free enforces incompressibility; penalising curl enforces irrotationality.

## [08:21] Active recall: zero divergence does not mean constant  
`recall` · 19 words · est. 8 s
*Concepts:* divergence

**Question:** Active recall. A vector field has zero divergence everywhere. Does that mean the field is constant? Give a counterexample.

*Model answer (revealed after the thinking pause):* No. Zero divergence only forbids local sources and sinks; it means the field is incompressible. The vortex field (−y, x) or the shear flow (y, 0) has zero divergence but is far from constant.

## [08:28] Answer: incompressible, not uniform  
`recall` · 99 words · est. 40 s
*Concepts:* divergence

No. Zero divergence is the statement that the outward flux through an infinitesimal box is zero, so the field is locally incompressible. It says nothing about the field being uniform. The vortex field with components minus y and x has divergence zero, because the partial derivative of minus y with respect to x is zero and the partial derivative of x with respect to y is zero. Yet the arrows rotate around the origin with curl equal to two. More generally, any divergence-free flow can vary in space as long as what flows into a region also flows out.

## [09:08] Active recall: What geometric question does curl answer, and how is it   
`recall` · 12 words · est. 5 s

**Question:** What geometric question does curl answer, and how is it measured operationally?

*Model answer (revealed after the thinking pause):* Curl measures local circulation per unit area: how much a tiny paddle wheel placed in the field would spin, with the curl vector along the axis of fastest spin. Operationally you take the circulation of the field around a tiny closed loop and divide by the loop area, then shrink the loop around the point.

## [09:13] Answer: What geometric question does curl answer, and how is it me  
`recall` · 54 words · est. 22 s

Curl is local rotation. Put an imaginary paddle wheel at the point; the vector along its fastest spin axis is the curl, with magnitude equal to circulation around a small loop divided by the loop area. In Cartesian coordinates its z component is partial x of F y minus partial y of F x.

## [09:34] Synthesis: the three questions  
`synthesis` · 132 words · est. 53 s
*Concepts:* gradient, divergence, curl, vector-field
*Visual equation:* `\nabla\phi,\qquad \nabla\cdot\mathbf F,\qquad \nabla\times\mathbf F`

To summarise: a field assigns a scalar or a vector to every point. The gradient of a scalar points in the direction of steepest increase, with magnitude equal to that slope. The divergence of a vector is a scalar measuring outward flux per unit volume, the local source density. The curl of a vector is a vector measuring circulation per unit area, the local rotation. The identities divergence of curl equals zero and curl of gradient equals zero follow from symmetry of mixed partials and are the backbone of Maxwell's equations. In the next chapter, we integrate these derivatives over lines, surfaces and volumes, and discover that gradients integrate to endpoint differences, divergences to boundary flux, and curls to boundary circulation. That is where the fundamental theorems of vector calculus come from.

- **Prerequisites:** Make sure you are fluent with partial derivatives and the dot and cross products before going on to integral calculus.
