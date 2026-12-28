# Partial Derivatives: Gradients, Optimization and the Geometry of Surfaces

**Book:** `calculus-early-transcendentals`  
**Lecture:** `partial-derivatives`  
**Chapter:** `partial-derivatives`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 17 · **Words:** 3913 · **Estimated narration time:** 26 min at 150 wpm

> A lecture on Chapter 14 of Stewart, Clegg, and Watson's Calculus: functions of two variables, limits and continuity, partial derivatives, tangent planes, the chain rule, directional derivatives, the gradient, the second derivative test, gradient descent, and Lagrange multipliers.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From curves to surfaces and many directions  
`opening` · 151 words · est. 60 s
*Concepts:* functions-of-several-variables, directional-derivatives-and-gradient, maxima-minima
*Interactive visual:* `InteractiveEquation`

A function of two variables assigns a height to every point of a region in the plane, so its graph is a surface in space. Temperature on a metal plate, elevation on a topographic map, and the loss of a machine-learning model as a function of two parameters are all examples. Unlike a function of one variable, a surface offers infinitely many directions to move from each point. This chapter organizes those directions into a few computable objects. Partial derivatives measure change along the coordinate axes, and the gradient packages them into a vector pointing uphill. The chain rule tracks change through compositions and along paths. The tangent plane linearizes the surface, and the Hessian classifies its stationary points. Optimization then divides into two problems: unconstrained extrema where the gradient vanishes, and constrained extrema where the gradients of objective and constraint are parallel. Interactive labs let you test each idea live.

- **Notation:** A function of two variables is written z equals f of x and y. Its partial derivatives are f sub x and f sub y, and its gradient is the vector with those two components.
- **Why does this work?:** At each point of a surface there are infinitely many directions to move, while the gradient collects all first-order change into one vector.

## [01:00] Reading a surface through its contour map  
`intuition` · 217 words · est. 87 s
*Concepts:* functions-of-several-variables
*Visual equation:* `z=f(x,y),\qquad f(x,y)=c\ \text{is a level curve}`

Read a contour map the way a hiker reads a topographic map. Each contour line joins points of equal elevation. Where contours are packed closely together, the surface rises or falls steeply over a short horizontal distance. Where contours are far apart, the surface is nearly flat. Walking exactly along a contour keeps elevation constant, so the initial rate of change of height in that direction is zero. Walking straight across the contours toward higher labels takes you uphill fastest. For f equals x squared plus y squared, the graph is a bowl and the level curves are circles of radius square root of c. For evenly spaced heights, the circles bunch closer together as c grows, which matches the steepening sides of the bowl. For the saddle f equals one half of x squared minus y squared, the zero level consists of the two diagonal lines y equals x and y equals negative x. The other level curves are hyperbolas, opening left and right where f is positive and up and down where f is negative. Along the x axis the function increases away from the origin, while along the y axis it decreases. That mixed behavior makes the origin a saddle, and it is the surface used in the gradient lab later in this lecture.

- **Why does this work?:** A contour map flattens the surface by drawing curves of constant height. Closely spaced contours mean steep slope, and walking along a contour keeps height constant to first order.
- **Example:** For f equals x squared plus y squared, the level curves are circles of radius square root of c. For the saddle f equals one half of x squared minus y squared, the zero level is the pair of lines y equals plus or minus x.

## [02:27] Limits in the plane need every path  
`rigor` · 216 words · est. 86 s
*Concepts:* limits-and-continuity
*Visual equation:* `\lim_{(x,y)\to(a,b)}f(x,y)=L\iff \forall\varepsilon>0\ \exists\delta>0:\ 0<\sqrt{(x-a)^2+(y-b)^2}<\delta\implies |f(x,y)-L|<\varepsilon`

In one variable, x approaches a only from the left or from the right. In the plane, a point can approach another along infinitely many paths: straight lines, parabolas, spirals, oscillating curves. For the limit to exist, every path must give the same limiting value. To disprove existence it is enough to exhibit two paths with different values. For the function x squared minus y squared divided by x squared plus y squared at the origin, approaching along the x axis gives one and approaching along the y axis gives negative one. Along a line y equals m x the ratio becomes one minus m squared over one plus m squared, which depends on the slope. So the limit does not exist. To prove a limit exists, path checks are not enough. One must estimate the error in terms of the distance from the point and squeeze it to zero. Polynomials are continuous everywhere, and rational, trigonometric, exponential, root, and composite functions are continuous on their domains. A subtle example shows why straight lines are insufficient. For x squared y over x to the fourth plus y squared, every straight line through the origin gives limit zero. Along the parabola y equals x squared, however, the value becomes one half, so the limit fails to exist.

- **Why does this work?:** In the plane a point can be approached along infinitely many paths. The limit exists only when every path gives the same value.
- **Example:** For f equals x squared minus y squared over x squared plus y squared at the origin, the x axis gives one and the y axis gives negative one, so the limit does not exist.

## [03:53] Partial derivatives are slice derivatives  
`rigor` · 264 words · est. 106 s
*Concepts:* partial-derivatives
*Visual equation:* `f_x(a,b)=\lim_{h\to 0}\frac{f(a+h,b)-f(a,b)}{h},\qquad f_y(a,b)=\lim_{k\to 0}\frac{f(a,b+k)-f(a,b)}{k}`

A partial derivative is an ordinary derivative along a coordinate slice. To compute the partial derivative with respect to x at a point, hold y fixed and differentiate the resulting one-variable function; to compute the partial with respect to y, hold x fixed. Geometrically, f sub x is the slope of the trace of the surface in the vertical plane y equals b, and f sub y is the slope of the trace in the plane x equals a. Because one variable is frozen, all the single-variable differentiation rules apply directly. For f equals x squared y plus y squared, we get f sub x equals two x y and f sub y equals x squared plus two y. Differentiating again gives f sub x x equals two y, f sub x y equals two x, f sub y x equals two x, and f sub y y equals two. Clairaut's theorem explains why the mixed partials agree: on any open set where both are continuous, the order of differentiation does not matter. A warning is essential. The existence of both partial derivatives at a point does not imply continuity there. For f equal to x y over x squared plus y squared at the origin, both partial derivatives exist because the function vanishes along both axes, yet along the diagonal y equals x the function equals one half. The limit at the origin does not exist, so the function is discontinuous even though both partial derivatives exist. Partial derivatives inspect only two coordinate slices; differentiability is a statement about all directions at once.

- **Notation:** Partial f with respect to x differentiates with respect to x while holding y constant. Partial f with respect to y holds x constant.
- **Example:** For f equals x squared y plus y squared, f sub x is two x y and f sub y is x squared plus two y. The second partials are f sub x x equals two y, f sub x y equals f sub y x equals two x, and f sub y y equals two.

## [05:39] The tangent plane and linear approximation  
`rigor` · 333 words · est. 133 s
*Concepts:* partial-derivatives
*Visual equation:* `z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)`
*Interactive visual:* `InteractiveEquation`

If a function has continuous partial derivatives near a point, its graph has a tangent plane there. The plane passes through the point a comma b comma f of a b and has slopes f sub x and f sub y in the x and y directions, so its equation is z equals f of a b plus f sub x times x minus a plus f sub y times y minus b. This plane is the graph of the linear approximation to f near the point. The precise condition is differentiability. The change in f when moving by h in x and k in y must equal f sub x h plus f sub y k plus a remainder that is small order of the square root of h squared plus k squared. In words, after subtracting the linear part, the error divided by the step length tends to zero. Differentiability implies continuity, and continuous partial derivatives guarantee differentiability. To see the criterion in action, take f equals x squared y plus y squared at the point one comma one. There f is two, f sub x is two, and f sub y is three, so the tangent plane is z equals two plus two times x minus one plus three times y minus one, which simplifies to two x plus three y minus three. At x equals 1.1 and y equals 1.2 the plane predicts 2.8, while the exact value is 2.892. The error is 0.092 and the step length is about 0.2236, so the error ratio is about 0.411. In the interactive equation, shrink h to 0.02 and k to 0.03. The exact value exceeds the linear approximation by about 0.0025, the step length is about 0.0361, and the error ratio drops to about 0.070. Shrink further and the ratio approaches zero, even though the error itself is not zero. That vanishing ratio is the definition of differentiability, and it is why the tangent plane is the best first-order approximation.

- **Notation:** The tangent plane at the point a comma b comma f of a comma b has slopes f sub x and f sub y in the two coordinate directions.
- **Proof:** Differentiability means the increment equals f sub x h plus f sub y k plus a remainder that is small order of the step length. Dividing the remainder by the step length and letting the step shrink to zero gives zero.

## [07:52] The multivariable chain rule  
`rigor` · 331 words · est. 132 s
*Concepts:* chain-rule
*Visual equation:* `\frac{d}{dt}f(x(t),y(t))=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}=\nabla f\cdot\mathbf r'(t)`

The multivariable chain rule follows change as it propagates along a path. If x and y depend on t, then the derivative of f of x of t and y of t is f sub x times x prime plus f sub y times y prime, which is the gradient dotted with the velocity vector. The geometric reading is direct: the rate of change along a path is the component of the gradient along the velocity. If a path lies on a level curve, the function is constant along it, so the derivative is zero and the gradient is perpendicular to the path. That observation is the engine behind Lagrange multipliers. When x and y depend on two parameters u and v, there are two equations: f sub u equals f sub x x sub u plus f sub y y sub u, and f sub v equals f sub x x sub v plus f sub y y sub v. The tree diagram records the same dependency structure. For example, with f equals x squared y plus y squared, x equals cosine t, and y equals sine t, the derivative is two x y times negative sine t plus x squared plus two y times cosine t. At t equal pi over four, x and y are both square root of two over two, and the derivative simplifies to one minus square root of two over four, about 0.6464. The chain rule also produces implicit differentiation. If F of x y z equals zero defines z implicitly and the partial of F with respect to z is not zero, then the partial of z with respect to x is negative F sub x over F sub z, and similarly for y. For the sphere x squared plus y squared plus z squared equals nine, this gives z sub x equals negative x over z and z sub y equals negative y over z, matching direct differentiation of the upper hemisphere.

- **Why does this work?:** The rate of change along a path is the dot product of the gradient with the velocity vector. If the path stays on a level curve, that dot product is zero.
- **Example:** For f equals x squared y plus y squared with x equal cosine t and y equal sine t, the derivative at t equal pi over four is one minus square root of two over four, about 0.6464.

## [10:04] Exploring gradient and directional derivative live  
`example` · 278 words · est. 111 s
*Concepts:* directional-derivatives-and-gradient
*Visual equation:* `D_{\mathbf u}f=\nabla f\cdot\mathbf u=|\nabla f|\cos\theta`
*Interactive visual:* `MultivariableExplorer`

Open the multivariable explorer on the gradient tab. It displays f of x y equals one half of x squared minus y squared as a heat map, with red where f is positive, blue where f is negative, and pale along the lines y equals plus or minus x. The green arrow is the gradient, and the purple arrow is the chosen direction. Set x equals 1.1, y equals 0.7, and the direction angle theta equals 35 degrees. The readouts give f equals 0.36, the gradient equals 1.10 comma negative 0.70, the gradient length is about 1.304, and the directional derivative is about 0.500. Notice that the gradient arrow crosses the hyperbolic level curve at a right angle. Now rotate theta. Near 328 degrees the direction aligns with the gradient, and the directional derivative climbs to positive 1.304, the maximum possible rate, equal to the gradient length. Near 58 degrees the direction is perpendicular to the gradient, the directional derivative drops to zero, and the purple arrow is tangent to the level curve. Near 148 degrees the direction points opposite the gradient, and the directional derivative reaches negative 1.304, the steepest decrease. The readout turns green for ascent and red for descent. Now drag the point around. Along the x axis the gradient points horizontally away from the origin. Along the y axis it points toward the origin. At the origin the readout gives gradient zero and directional derivative zero for every angle. That is the saddle critical point where the first-order test is silent. Remember that the formula uses the cosine of the angle between the direction and the gradient, not the angle from the x axis.

- **Why does this work?:** The gradient tab shows the heat map of one half x squared minus y squared, with a green gradient arrow and a purple direction arrow. The readout gives the signed directional derivative.
- **Example:** At x equals 1.1, y equals 0.7, and angle 35 degrees, the gradient is 1.10 comma negative 0.70, its length is about 1.304, and the directional derivative is about 0.500.

## [11:56] Critical points and the second derivative test  
`rigor` · 428 words · est. 171 s
*Concepts:* maxima-minima
*Visual equation:* `D=f_{xx}f_{yy}-f_{xy}^2`
*Interactive visual:* `InteractiveEquation`

An interior point where both first partial derivatives vanish is a critical point. A differentiable function can have a local maximum or minimum there, but it can also have a saddle, so the first derivative test is only a filter. The second derivative test uses the Hessian matrix of second partial derivatives. Its determinant D equals f sub x x times f sub y y minus f sub x y squared. If D is positive and f sub x x is positive, both eigenvalues of the Hessian are positive, the surface curves upward in every direction, and the point is a local minimum. If D is positive and f sub x x is negative, both eigenvalues are negative and the point is a local maximum. If D is negative, the eigenvalues have opposite signs, the surface rises in one direction and falls in another, and the point is a saddle. If D equals zero, one eigenvalue vanishes and the test is inconclusive because higher-order terms decide. For example, for f equals x cubed minus three x plus y squared, the critical points are one comma zero and negative one comma zero. Here f sub x x equals six x, f sub y y equals two, and f sub x y equals zero, so D equals twelve x. At one comma zero, D is twelve and f sub x x is six, so it is a local minimum of value negative two. At negative one comma zero, D is negative twelve, so it is a saddle of value two. The interactive equation explores the quadratic family f equals x squared plus b x y plus c y squared. Its Hessian is two, b, b, two c, so D equals four c minus b squared, and the eigenvalues are one plus c plus or minus the square root of one minus c squared plus b squared. Start at b equals one and c equals one: D is three, the eigenvalues are one and three, and the origin is a strict minimum. Raise b to two while c stays one: D falls to zero and the eigenvalues are zero and four. The function factors as x plus y squared, which is non-negative and vanishes along a whole line, so the test is inconclusive. Lower c to zero at b equals two: D becomes negative four, the eigenvalues are about negative 1.236 and positive 3.236, and the origin is a saddle. The parabola c equals b squared over four is the boundary where D is zero, separating minima above from saddles below.

- **Notation:** D is the determinant of the Hessian matrix of second partial derivatives at a critical point where both first partials vanish.
- **Example:** For f equals x squared plus b x y plus c y squared, the Hessian is two b b two c, so D equals four c minus b squared. At b equals one and c equals one, D equals three and the origin is a minimum.

## [14:47] Gradient descent on four landscapes  
`example` · 305 words · est. 122 s
*Concepts:* maxima-minima, directional-derivatives-and-gradient
*Interactive visual:* `GradientDescentLab`

The gradient descent lab turns the local theory into an experiment. Start on the anisotropic bowl, f equals 0.6 x squared plus 1.8 y squared, with start 2.2 comma 1.9, learning rate 0.2, and sixty steps. The starting value is about 9.402. One gradient step multiplies x by one minus 1.2 times the learning rate, which is 0.76, and multiplies y by one minus 3.6 times the learning rate, which is 0.28. Both coordinates shrink geometrically and the status turns green. The bowl is much steeper in y than in x, so raise the learning rate toward 0.5 and the y coordinate begins to oscillate while x still decays. The stability threshold comes from the larger Hessian eigenvalue 3.6: convergence requires the learning rate to lie between zero and two divided by 3.6, about 0.556. At learning rate 0.6 the y multiplier is negative 1.16, so oscillations grow and the run diverges. Now switch to the saddle landscape, f equals 0.4 x squared minus 0.4 y squared, with start 2.0 comma 0.25 and learning rate 0.15. The x multiplier is 0.88, so x decays, while the y multiplier is 1.12, so y grows, f becomes negative, and the run diverges. The landscape is unbounded below along the y direction, and only a start exactly on the y equals zero axis stays at the saddle; negative curvature repels gradient descent. Next try the Rosenbrock valley, f equals one minus x squared plus eight times y minus x squared squared, whose minimum is at one comma one. The narrow curved valley makes a small learning rate crawl and a large one jump the walls. Finally, the rippled bowl adds a sinusoidal perturbation and has several local minima. Click different starting points to land in different basins, which shows that local descent does not guarantee a global minimum.

- **Why does this work?:** The lab runs real gradient steps on four functions. Click the landscape to change the starting point, and tune the learning rate and step count.
- **Example:** On the anisotropic bowl with learning rate 0.2, the x multiplier is 0.76 and the y multiplier is 0.28, so the run converges. Above learning rate 0.556 the y coordinate oscillates with growing amplitude and the run diverges.

## [16:49] Two gradient misconceptions  
`misconception` · 175 words · est. 70 s
*Concepts:* directional-derivatives-and-gradient, maxima-minima

Two misconceptions about gradients recur. The first is that the gradient points toward the nearest minimum. The gradient points toward steepest increase. Gradient descent steps in the opposite direction, which is the locally steepest decrease, but that is not a direct line to a global minimum. On a curved valley, stepping along the negative gradient zig-zags across the walls, and on a non-convex landscape with ripples it can settle in a local minimum or pass near a saddle. The second misconception is that any point where both partial derivatives vanish is automatically a local maximum or minimum. The saddle f equals x squared minus y squared at the origin is the standard counterexample: along the x axis the function increases, while along the y axis it decreases. The second derivative test distinguishes minima, maxima, and saddles using the Hessian determinant, and when that determinant is zero even the test cannot decide. In optimization, saddle points can slow progress because the gradient is small there in some directions, and escaping them requires moving along negative-curvature directions.

- **Why does this work?:** The gradient points toward steepest increase, not toward the nearest minimum. A stationary point can be a saddle, so vanishing gradient is necessary but not sufficient for an extremum.
- **Example:** For f equals x squared minus y squared, the gradient vanishes at the origin, but the x axis rises while the y axis falls, so the origin is a saddle.

## [17:59] Lagrange multipliers and parallel gradients  
`rigor` · 380 words · est. 152 s
*Concepts:* lagrange-multipliers
*Visual equation:* `\nabla f=\lambda\nabla g,\qquad g(x,y)=k`

Constrained optimization asks for extrema of f of x and y on a curve g of x and y equals k. Suppose the constraint is smooth near the optimum and the gradient of g is not zero there. Parametrize the constraint locally by a curve r of t. Differentiating the constraint gives the gradient of g dotted with r prime equals zero, so the gradient of g is normal to the constraint. At an optimum, the derivative of f along the constraint is also zero, so the gradient of f dotted with r prime equals zero. In the plane, both gradients are perpendicular to the same nonzero tangent vector, so they are parallel. That is the Lagrange condition: the gradient of f equals lambda times the gradient of g, together with the constraint g equals k. To solve a problem, write the two gradient equations and the constraint, eliminate lambda, find all candidates, and compare the values of f; also check singular points where the gradient of g vanishes and boundary points where the constraint is not smooth. As an example, maximize x y subject to x squared plus four y squared equals eight. The gradient of f is y comma x, and the gradient of g is two x comma eight y. The equations are y equals two lambda x and x equals eight lambda y. Multiplying the first by x and the second by y gives x y equals two lambda x squared equals eight lambda y squared. If lambda were zero, then x and y would both be zero, violating the constraint, so x squared equals four y squared. Substituting x equals two y into the ellipse gives eight y squared equals eight, so y is plus or minus one and x is plus or minus two with the same sign. The product x y reaches its maximum value two at two comma one and negative two comma negative one, and its minimum negative two at two comma negative one and negative two comma one. At two comma one, lambda equals one fourth. Geometrically the hyperbola x y equals two is tangent to the ellipse there. The multiplier says that if the constraint level increases slightly from eight, the optimal product grows at rate about one fourth.

- **Notation:** The multiplier lambda is the scalar relating the gradient of the objective to the gradient of the constraint at an optimum.
- **Example:** To maximize x y subject to x squared plus four y squared equals eight, the gradients give y equals two lambda x and x equals eight lambda y. Eliminating lambda gives x squared equals four y squared, and the constraint yields maximum value two at two comma one.
- **Why does this work?:** At an optimum the level curve of the objective is tangent to the constraint curve, so their normals are parallel.

## [20:31] Gradients in machine learning and physics  
`research` · 219 words · est. 88 s
*Concepts:* chain-rule, directional-derivatives-and-gradient, maxima-minima, lagrange-multipliers

Partial derivatives and gradients are among the most heavily used mathematical objects in contemporary research. In machine learning, training a neural network means minimizing a high-dimensional loss over parameters by stochastic gradient descent. Each step estimates the gradient from a minibatch of data and moves opposite it. The chain rule is implemented by reverse-mode automatic differentiation, which propagates derivatives backward through the layers of a computation, so every parameter receives an exact gradient at roughly the cost of a forward evaluation. Saddle points, flat plateaus, and ill-conditioned valleys are analyzed with the Hessian and its eigenvalues. Methods such as momentum and adaptive learning rates modify the update direction to cope with anisotropic curvature like the elongated bowl in the descent lab. In physics and engineering, the gradient of a potential gives a force or flux, the Laplacian governs diffusion and electrostatics, and Lagrange multipliers encode conservation constraints in mechanics and optimal control. In economics, the multiplier is a shadow price measuring the marginal value of relaxing a budget constraint. In computer graphics, level sets and signed distance functions describe evolving interfaces, and the gradient supplies the normal direction for moving the surface. Across these areas the same move recurs: approximate a function near a point by its tangent plane, read the gradient, and either follow it or constrain it.

- **AI / research connection:** Backpropagation is the chain rule applied to a computation graph. Reverse-mode automatic differentiation computes exact gradients of a loss with respect to every parameter at roughly the cost of a forward pass.
- **Example:** Stochastic gradient descent estimates the gradient from a minibatch and moves opposite it. Momentum and adaptive methods modify the update to handle ill-conditioned valleys and saddle regions.

## [21:58] Active recall: directional derivative and gradient  
`recall` · 34 words · est. 14 s
*Concepts:* directional-derivatives-and-gradient

**Question:** Active recall. How is the directional derivative of a differentiable function f at a point in the direction of a unit vector u computed from the gradient, and in which direction is it largest?

*Model answer (revealed after the thinking pause):* The directional derivative equals the gradient dotted with the unit vector u, which also equals the length of the gradient times the cosine of the angle between u and the gradient. It is largest when u points along the gradient, with maximum value equal to the length of the gradient, and it is zero when u is perpendicular to the gradient.

## [22:12] Answer: dot product with a unit direction  
`recall` · 139 words · est. 56 s
*Concepts:* directional-derivatives-and-gradient

The directional derivative at a point in the direction of a unit vector u equals the gradient at that point dotted with u. Writing the dot product as the length of the gradient times the length of u times the cosine of the angle between them, and using that u has length one, gives the length of the gradient times cosine theta. Since cosine is at most one, the directional derivative is largest when the angle is zero, meaning u points along the gradient, and the maximum value is the length of the gradient. When u is perpendicular to the gradient the cosine is zero, so the directional derivative vanishes and u is tangent to the level curve through the point. The steepest decrease occurs in the direction opposite the gradient, with value negative the length of the gradient.

## [23:08] Active recall: second derivative test  
`recall` · 32 words · est. 13 s
*Concepts:* maxima-minima

**Question:** Active recall. State the second derivative test for a critical point of a function of two variables, including the role of the discriminant D and the sign of f sub x x.

*Model answer (revealed after the thinking pause):* Let D equal f sub x x times f sub y y minus f sub x y squared at the critical point. If D is positive and f sub x x is positive, the point is a local minimum. If D is positive and f sub x x is negative, it is a local maximum. If D is negative, it is a saddle point. If D equals zero, the test is inconclusive.

## [23:20] Answer: eigenvalues of the Hessian decide  
`recall` · 150 words · est. 60 s
*Concepts:* maxima-minima

The discriminant D is the determinant of the Hessian matrix of second partial derivatives evaluated at the critical point. When D is positive, the two eigenvalues of the Hessian have the same sign, so the quadratic part of the Taylor expansion is definite. If f sub x x is positive, both eigenvalues are positive and the surface curves upward in every direction, giving a local minimum. If f sub x x is negative, both eigenvalues are negative and the point is a local maximum. When D is negative, the eigenvalues have opposite signs, so the surface rises along one eigendirection and falls along another, giving a saddle point. When D equals zero, one eigenvalue vanishes and higher-order terms determine the behavior, so the test tells us nothing. For example, f equals x squared minus y squared has Hessian determinant negative four at the origin, so the origin is a saddle.

## [24:20] Synthesis: linearize, differentiate, optimize  
`synthesis` · 261 words · est. 104 s
*Concepts:* functions-of-several-variables, partial-derivatives, chain-rule, directional-derivatives-and-gradient, maxima-minima, lagrange-multipliers
*Visual equation:* `z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b),\qquad \nabla f=\lambda\nabla g,\qquad D=f_{xx}f_{yy}-f_{xy}^2`

Let us bring the chapter together. Functions of two variables describe surfaces, and their level curves encode the surface in a planar contour map. Limits in the plane require every path to agree, and differentiability is a stronger condition than the existence of partial derivatives because it controls all directions through one tangent plane. Partial derivatives differentiate along coordinate slices, and the tangent plane z equals f of a b plus f sub x times x minus a plus f sub y times y minus b is the best linear approximation when the remainder is small order of the step length. The chain rule propagates derivatives along paths and through compositions, giving the directional derivative as the gradient dotted with a unit direction. Because that dot product equals the gradient length times cosine theta, the gradient points uphill, the negative gradient points downhill, and the gradient is perpendicular to level curves. Critical points are classified by the Hessian discriminant into minima, maxima, saddles, and inconclusive cases. Gradient descent follows the negative gradient with a learning rate limited by the largest eigenvalue of the Hessian; it converges on bowls, escapes saddles along negative-curvature directions, crawls in narrow valleys, and can settle in local minima on rippled landscapes. Constrained extrema satisfy the Lagrange condition that the gradient of the objective is parallel to the gradient of the constraint, with the multiplier measuring sensitivity to the constraint level. In the next chapter we integrate functions of several variables over regions and solids, turning tangent-plane geometry and coordinate changes into areas, volumes, masses, and averages.

- **Prerequisites:** Before moving on, make sure you can compute partial derivatives and tangent planes, apply the chain rule, compute directional derivatives from the gradient, classify critical points with the Hessian, and set up Lagrange multiplier equations.
- **Why does this work?:** A surface is locally linear, the gradient encodes its steepest increase, the Hessian encodes its curvature, and constraints turn optimization into a condition that two gradients are parallel.
