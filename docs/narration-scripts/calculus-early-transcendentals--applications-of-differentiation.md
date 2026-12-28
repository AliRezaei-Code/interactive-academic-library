# Applications of Differentiation: Extrema, Shape, Optimization, and Newton's Method

**Book:** `calculus-early-transcendentals`  
**Lecture:** `applications-of-differentiation`  
**Chapter:** `applications-of-differentiation`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 18 · **Words:** 2773 · **Estimated narration time:** 18 min at 150 wpm

> A lecture covering Chapter 4 of Stewart, Clegg, and Watson's Calculus: extrema and critical numbers, the Mean Value Theorem, curve sketching, l'Hôpital's rule, optimization with the pen and cylindrical can examples, gradient descent, Newton's method, and antiderivatives.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] What the derivative says about the function  
`opening` · 107 words · est. 43 s
*Concepts:* extrema-and-critical-points, optimization

Chapters two and three built the derivative as a limit and then supplied rules for computing it. This chapter asks what the derivative reveals about the function it came from. A positive derivative means the graph rises, a negative derivative means it falls, and a zero derivative marks a place where the graph levels off. From these local observations we build methods to find highest and lowest values, sketch curves accurately, evaluate tricky limits, solve optimization problems, approximate roots with Newton's method, and recover a function from its derivative. Every method follows the same rhythm: differentiate to propose candidates, then test those candidates against the original function.

- **Why does this work?:** The derivative is a local slope. This chapter turns local slope information into global conclusions about high points, low points, bending, and best possible designs.

## [00:42] Peaks, valleys, endpoints, and corners  
`intuition` · 146 words · est. 58 s
*Concepts:* extrema-and-critical-points

Picture a hiker crossing a mountain range. A summit reached in the middle of the walk has level ground in every direction, so the slope there is zero. A summit at the edge of the permitted region can be steep, because the hiker is simply not allowed to continue past the boundary. A sharp ridge can be a summit even though no tangent slope exists there. This picture explains the closed interval method. For a continuous function on a closed interval, evaluate the function at every interior critical number, where the derivative is zero or undefined, and at both endpoints. The largest of those values is the absolute maximum, and the smallest is the absolute minimum. A critical number is only a candidate, not a verdict. The function x cubed has derivative zero at the origin, yet the origin is neither a maximum nor a minimum.

- **Example:** For f of x equals x cubed minus three x on the closed interval from minus two to three, the critical numbers are minus one and one. Checking them and the endpoints gives a maximum of eighteen at three and a minimum of minus two at both minus two and one.
- **Why does this work?:** A smooth interior peak has a horizontal tangent. An endpoint can be an extremum with a steep slope, and a sharp corner can be an extremum with no derivative.

## [01:41] An average slope must occur instantaneously  
`intuition` · 145 words · est. 58 s
*Concepts:* mean-value-theorem

Suppose a car averages ninety kilometres per hour over a two hour trip. At some instant its speedometer must have read exactly ninety kilometres per hour, because the speed varied continuously and the average lies between the lowest and highest instantaneous speeds. That is the Mean Value Theorem in one sentence. If a function is continuous on a closed interval from a to b and differentiable on the open interval between them, then some interior point c has instantaneous slope equal to the average slope from a to b. Geometrically, the tangent line at c is parallel to the secant line joining the endpoints. If the tangent at the original function is matched, then applying the same theorem to the derivative turns the sign of the second derivative into concavity information, and leads onward to Taylor remainder estimates and the convergence proof for Newton's method.

- **Example:** For x cubed minus x on the interval from minus one to two, the average slope is six divided by three, which is two. The derivative three x squared minus one equals two at x equals one, the guaranteed interior point.
- **Why does this work?:** Total change equals an instantaneous rate multiplied by the length of the interval. This single identity controls monotonicity, concavity, and error bounds.

## [02:39] Fermat, Rolle, and the Mean Value Theorem  
`rigor` · 193 words · est. 77 s
*Concepts:* extrema-and-critical-points, mean-value-theorem
*Visual equation:* `f(b) - f(a) = f'(c)(b - a)`

Fermat's theorem says that if a function has a local extremum at an interior point and is differentiable there, then the derivative at that point is zero. Rolle's theorem adds equal endpoint values and concludes that some interior tangent is horizontal. The proof picks an interior point where the function attains its extreme value and applies Fermat's theorem there. To prove the Mean Value Theorem, define g of x as f of x minus f of a minus the secant slope times x minus a. Then g is continuous on the closed interval, differentiable inside, and zero at both endpoints. By Rolle's theorem there is a point c inside with g prime of c equal to zero. Since g prime of x is f prime of x minus the secant slope, this gives f prime of c equal to the secant slope, which is the theorem. If f prime is positive throughout an interval, the theorem shows that f is strictly increasing there, since every difference quotient equals a derivative at an interior point. If two functions have the same derivative on an interval, their difference has zero derivative and is therefore constant.

- **Proof:** Subtract the secant line from f to build an auxiliary function that vanishes at both endpoints. Rolle's theorem gives an interior point where its derivative is zero, which rearranges into the Mean Value Theorem.
- **Notation:** A critical number is an interior point of the domain where the derivative is zero or does not exist. The hypotheses of the theorem are continuity on the closed interval and differentiability on the open interval.

## [03:56] First and second derivative signs  
`rigor` · 184 words · est. 74 s
*Concepts:* shape-and-concavity
*Visual equation:* `f'(x) > 0 \implies f \text{ increasing}, \qquad f''(x) > 0 \implies f \text{ concave up}`

The first derivative test classifies a critical number by checking whether the derivative changes sign across it. A change from positive to negative produces a local maximum, and a change from negative to positive produces a local minimum. No sign change means no extremum there. The second derivative measures how the slope changes. Where the second derivative is positive, the slope increases and the graph bends upward like a cup; where it is negative, the slope decreases and the graph bends downward like a cap. A point where concavity changes is an inflection point, but only if the sign of the second derivative actually changes there. The second derivative test says that at a critical number, positive second derivative gives a local minimum, negative second derivative gives a local maximum, and zero second derivative is inconclusive. The functions x to the fourth and minus x to the sixth both have vanishing first and second derivatives at zero, yet one has a minimum and the other a maximum. A full curve sketch combines the sign chart for both derivatives with the domain, intercepts, and asymptotes.

- **Example:** For x cubed minus three x squared, the derivative is three x times x minus two. The sign changes give a local maximum at zero and a local minimum at two. The second derivative six x minus six changes sign at one, where the inflection point is.
- **Why does this work?:** The sign of the first derivative controls whether the graph rises or falls. The sign of the second derivative controls whether the slope itself is increasing or decreasing, which is the bending of the graph.

## [05:10] Indeterminate forms and l'Hôpital's rule  
`rigor` · 194 words · est. 78 s
*Concepts:* indeterminate-forms
*Visual equation:* `\lim_{x\to 0}\frac{e^x - 1 - x}{x^2} = \frac{1}{2}`

Limits of quotients that give zero over zero or infinity over infinity are indeterminate forms: the notation describes a competition between two vanishing or growing quantities, not a value. L'Hôpital's rule applies to such quotients when numerator and denominator are differentiable near the point, the derivative of the denominator is nonzero nearby, and the limit of the ratio of derivatives exists or is infinite. Then the original limit equals the limit of the derivative ratio. Consider e to the x minus one minus x divided by x squared as x approaches zero. Both numerator and denominator vanish at zero. Differentiating numerator and denominator gives e to the x minus one over two x, which is still zero over zero. Applying the rule again gives e to the x over two, which tends to one half. The rule has boundaries. It does not apply to a quotient that is not indeterminate; substituting into x plus one over x plus two gives one half, while differentiating top and bottom would wrongly give one. Using the rule on sine of x over x is circular, because the derivative of sine is usually derived using that very limit.

- **Example:** Substituting zero into e to the x minus one minus x over x squared gives zero over zero. One application of l'Hôpital's rule leaves zero over zero, and a second application gives e to the x over two, which tends to one half.
- **Why does this work?:** When numerator and denominator both tend to zero or both tend to infinity, their ratio depends on how fast each changes. The ratio of derivatives compares those rates.

## [06:27] The cylindrical can, step by step  
`example` · 199 words · est. 80 s
*Concepts:* optimization
*Visual equation:* `S(r) = 2\pi r^2 + \frac{1000}{r}, \qquad S'(r) = 4\pi r - \frac{1000}{r^2}`
*Interactive visual:* `InteractiveEquation`

Let us minimize the surface area of a closed cylindrical can that holds five hundred cubic centimetres. With radius r and height h, the volume constraint is pi r squared h equals five hundred, so h equals five hundred divided by pi r squared. The surface area is two pi r squared plus two pi r h. Substituting h gives S of r equals two pi r squared plus one thousand divided by r. Differentiating gives four pi r minus one thousand over r squared. Setting this equal to zero yields four pi r cubed equals one thousand, so r cubed equals two hundred fifty over pi and r is about four point three zero one centimetres. The second derivative is four pi plus two thousand over r cubed, which is positive for every positive radius, and the surface area tends to infinity at both ends of the domain, so this critical point is the global minimum. The height equals two r, about eight point six zero three centimetres, so the optimal can is as tall as it is wide. The minimum surface area is six pi r squared, about three hundred forty eight point seven three square centimetres.

- **Example:** Set the derivative of surface area equal to zero. Four pi r equals one thousand over r squared, so r cubed equals two hundred fifty over pi, giving r about four point three zero one centimetres and h equal to two r.
- **Notation:** The constraint pi r squared h equals five hundred eliminates h. The objective is the surface area of the closed cylinder, two circular ends plus the lateral wall.

## [07:47] The pen against a wall and the optimization widget  
`example` · 173 words · est. 69 s
*Concepts:* optimization
*Visual equation:* `A(x) = x(L - 2x), \qquad A'(x) = L - 4x, \qquad x^* = L/4`
*Interactive visual:* `InteractiveEquation`

A second optimization example places a rectangular pen against a wall, using total fencing L for two sides perpendicular to the wall and one side parallel to it. If each perpendicular side has length x, the parallel side has length L minus two x, and the area is x times L minus two x. Differentiating gives L minus four x, so the critical width is L divided by four. The second derivative is minus four, confirming a maximum, and the parallel side is twice the width, namely L divided by two. The interactive equation lets you choose the fence length and the width. The readout shows the parallel side, the area, the derivative, the optimal width, and the maximum area. With L equal to forty and x equal to ten you sit exactly at the optimum, with area two hundred square metres. Move the width away and the derivative changes sign; push the width past half of L and the widget reports that the pen is infeasible rather than displaying a negative area.

- **Example:** With forty metres of fence, the optimal width is ten metres and the parallel side is twenty metres, giving an area of two hundred square metres.
- **how:** Move the width slider while watching the derivative readout. The derivative is positive to the left of the optimal width and negative to the right, and the status line reports which side you are on.

## [08:56] Gradient descent and the optimization lab  
`example` · 171 words · est. 68 s
*Concepts:* optimization
*Interactive visual:* `GradientDescentLab`

Classical optimization assumes a single-variable objective with manageable algebra. Modern optimization often has thousands or millions of variables, and gradient descent is the simplest computational method for such problems. In one dimension, gradient descent updates x by subtracting the learning rate times f prime of x. In two dimensions, the gradient is a pair of partial derivatives, and each step moves opposite that vector. The optimization lab displays four landscapes: an anisotropic bowl, a saddle, a narrow curved valley, and a rippled bowl. The saddle is especially instructive. The origin has zero gradient, yet it is a minimum along one direction and a maximum along another, so the zero gradient does not guarantee a minimum. The valley shows how curvature slows first-order methods, and the rippled bowl shows that the final minimum depends on where you start. Try a very large learning rate on the bowl and watch the objective diverge. The final gradient norm reported by the lab is the numerical version of asking whether the derivative has reached zero.

- **how:** Choose a landscape, click a starting point, and vary the learning rate and number of steps. The path and the final gradient norm are computed from real gradient updates.
- **Why does this work?:** In one dimension gradient descent updates x by subtracting the learning rate times the derivative. In two dimensions the gradient is a vector of partial derivatives pointing uphill.

## [10:04] Newton's method on x cubed minus 2x minus 5  
`example` · 223 words · est. 89 s
*Concepts:* newton-method
*Visual equation:* `x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}`
*Interactive visual:* `InteractiveEquation`

Newton's method approximates a root of an equation f of x equals zero by repeatedly following tangent lines. Starting from a guess x zero, the tangent line at x zero crosses the x axis at x one equals x zero minus f of x zero divided by f prime of x zero. Repeating the construction produces a sequence of approximations. In the interactive equation, the function is x cubed minus two x minus five, with derivative three x squared minus two. Starting at x zero equals two, the function value is minus one and the slope is ten, so x one equals two minus minus one tenth, which is two point one. The next iterate is about two point zero nine four five six eight, and the next is about two point zero nine four five five one four eight. The true root is about two point zero nine four five five one four eight. Notice how the residual collapses from six hundredths to roughly ten to the power minus nine in one step. Near a simple root, Newton's method roughly squares the error at each iteration. But the method can fail. If the derivative is zero the formula divides by zero, and for x cubed minus two x plus two starting at zero, the iterates simply alternate between zero and one forever.

- **how:** Set the initial guess x zero and the number of iterations. The readout shows the iterate, the residual, the slope, the next correction, and the distance to a converged root.
- **Example:** Starting at two, the first iterate is two point one, the second is about two point zero nine four five six eight, and the third is about two point zero nine four five five one four eight.

## [11:34] Antiderivatives and initial conditions  
`rigor` · 185 words · est. 74 s
*Concepts:* antiderivatives
*Visual equation:* `\int f(x)\,dx = F(x) + C`

Antidifferentiation reverses differentiation. A function F is an antiderivative of f on an interval if F prime of x equals f of x at every point of that interval. Because the Mean Value Theorem implies that a function with zero derivative on an interval is constant, any two antiderivatives of f on the same interval differ by a constant. Therefore the indefinite integral of f of x is written F of x plus C, where F is one antiderivative and C is an arbitrary constant. For example, an antiderivative of three x squared minus four x plus two is x cubed minus two x squared plus two x, so the general antiderivative is that polynomial plus C. An initial condition fixes C. If y prime equals three x squared minus four x plus two and y of zero equals five, then C equals five. Antiderivatives also recover motion from acceleration. Integrating a constant acceleration of minus nine point eight metres per second squared twice gives velocity linear in time and position quadratic in time, with the initial velocity and initial position as the two constants.

- **Notation:** An antiderivative F of f on an interval satisfies F prime of x equals f of x there. The indefinite integral sign denotes the whole family F plus an arbitrary constant C.
- **Example:** An antiderivative of three x squared minus four x plus two is x cubed minus two x squared plus two x. If y of zero equals five, the constant is five.

## [12:48] Zero derivative does not mean extremum  
`misconception` · 186 words · est. 74 s
*Concepts:* extrema-and-critical-points, shape-and-concavity

Several misconceptions recur in this chapter. The first is that a zero derivative automatically signals a local maximum or minimum. The function x cubed has derivative zero at the origin, yet the graph passes straight through with a horizontal tangent, so the origin is neither a maximum nor a minimum. A critical number is only a candidate. The second misconception is that the second derivative test always decides the type of a critical point. When the second derivative is zero the test is inconclusive, as x to the fourth and minus x to the sixth show at the origin. The first derivative test, which checks for a sign change in the derivative, resolves such cases. The third misconception is that interior critical points are the only possible extrema. The maximum of x on the closed interval from zero to one occurs at the right endpoint, where the derivative is one, not zero. The closed interval method checks endpoints and critical numbers together. A related error is applying l'Hôpital's rule to a quotient that is not indeterminate, or applying it without verifying the form after each step.

- **Why does this work?:** A zero derivative means the tangent is horizontal. It does not say whether the graph crosses the horizontal tangent or bounces off it, and endpoints are not covered by Fermat's theorem at all.
- **Example:** The function x cubed has derivative zero at the origin but is negative to the left and positive to the right. The function x to the fourth has zero second derivative at the origin yet has a minimum there.

## [14:02] Derivative tests in scientific computing  
`research` · 155 words · est. 62 s
*Concepts:* newton-method, optimization, indeterminate-forms

The derivative tests of this chapter are the foundation of numerical optimization and scientific computing. Newton's method generalizes to systems of nonlinear equations through the Jacobian matrix, and quasi-Newton methods such as BFGS approximate curvature when second derivatives are expensive. In machine learning, loss functions over millions of parameters are differentiated by automatic differentiation and minimized by stochastic gradient variants with adaptive step sizes. High-dimensional non-convex landscapes contain many saddle points, and the inconclusive second derivative case in one dimension becomes a whole spectrum of positive and negative curvature directions in higher dimensions. Non-smooth activation functions such as the rectified linear unit require subgradients because the derivative does not exist at the kink. L'Hôpital's rule and Taylor expansions with remainder terms supply the asymptotic analysis behind these convergence rates, and they also explain cancellation errors in floating point arithmetic. The optimization lab in this chapter is a small, fully computed model of the same ideas.

- **AI / research connection:** Automatic differentiation computes gradients of loss functions exactly through the chain rule. Stochastic gradient descent and quasi-Newton methods then use those gradients to train models with millions of parameters.
- **Example:** Newton's method doubles correct digits near a simple root, while gradient descent with a fixed step reduces the error by a constant factor per step. Curvature and conditioning decide how fast each method runs.

## [15:04] Active recall: the Mean Value Theorem  
`recall` · 26 words · est. 10 s
*Concepts:* mean-value-theorem

**Question:** Active recall. State the hypotheses and conclusion of the Mean Value Theorem, and explain what it says geometrically about a secant line and a tangent line.

*Model answer (revealed after the thinking pause):* If f is continuous on the closed interval from a to b and differentiable on the open interval between a and b, then there exists a point c strictly between a and b such that f prime of c equals f of b minus f of a divided by b minus a. Geometrically, the tangent line at c is parallel to the secant line joining the endpoints.

## [15:14] Answer: matching slopes at an interior point  
`recall` · 134 words · est. 54 s
*Concepts:* mean-value-theorem

The hypotheses are continuity on the closed interval from a to b and differentiability on the open interval between a and b. Under those hypotheses there is a point c strictly between a and b with f prime of c equal to f of b minus f of a divided by b minus a. The right side is the slope of the secant line through the two endpoints, so the conclusion says that at some interior point the tangent line is parallel to that secant. A useful equivalent form is that total change equals an instantaneous rate multiplied by the length of the interval. Both hypotheses matter: the absolute value function on the interval from minus one to one is continuous but not differentiable at zero, and no interior tangent matches the horizontal secant.

## [16:08] Active recall: misuse of Newton's method  
`recall` · 28 words · est. 11 s
*Concepts:* newton-method

**Question:** Active recall. Write the Newton's method update formula and describe two distinct ways the iteration can fail to converge to a root of f of x equals zero.

*Model answer (revealed after the thinking pause):* The update is x sub n plus one equals x sub n minus f of x sub n divided by f prime of x sub n. It fails if the derivative is zero at an iterate, because the tangent is horizontal and the division is undefined, and it can cycle, as for x cubed minus two x plus two starting at zero where the iterates alternate between zero and one.

## [16:19] Answer: zero slope and cycling orbits  
`recall` · 128 words · est. 51 s
*Concepts:* newton-method

The update is x sub n plus one equals x sub n minus f of x sub n divided by f prime of x sub n. It comes from finding the x intercept of the tangent line at the current iterate. One failure mode is a zero derivative at an iterate, which makes the tangent horizontal and the division impossible. Another is a periodic orbit: for f of x equals x cubed minus two x plus two, starting at zero sends the first iterate to one and the second back to zero, so the sequence repeats forever without approaching a root. A poor initial guess can also send iterates to a different root or into chaotic behavior, and a multiple root slows the convergence from quadratic to linear.

## [17:10] Synthesis: one derivative, many consequences  
`synthesis` · 196 words · est. 78 s
*Concepts:* extrema-and-critical-points, mean-value-theorem, shape-and-concavity, optimization, newton-method, antiderivatives
*Visual equation:* `f(b) - f(a) = f'(c)(b - a)`

Let us bring the chapter together. A continuous function on a closed interval attains its extreme values, and the candidates are critical numbers and endpoints. A critical number is only a candidate, since x cubed has a horizontal tangent at zero without an extremum there. The Mean Value Theorem says total change equals an instantaneous rate times the length of the interval, and it converts the sign of the derivative into monotonicity and the sign of the second derivative into concavity. Inflection points mark changes of concavity, and the second derivative test classifies critical points unless the second derivative vanishes. L'Hôpital's rule evaluates indeterminate quotients by comparing rates, with hypotheses that must be checked at each step. Optimization translates a constraint into a one-variable objective, differentiates, solves, and verifies a global extremum. Gradient descent performs a similar search numerically on higher-dimensional landscapes. Newton's method uses tangent lines to approximate roots and converges quadratically near simple roots when it does not divide by zero or cycle. Finally, antiderivatives reverse differentiation and carry one arbitrary constant, fixed by an initial condition. The next chapter turns this reverse process into the definite integral and the Fundamental Theorem of Calculus.

- **Prerequisites:** Before moving on, make sure you can find extrema on a closed interval, prove monotonicity from the sign of the derivative, classify extrema with first and second derivative tests, set up an optimization problem, perform Newton iterations, and find an antiderivative with an initial condition.
- **Why does this work?:** All the applications in this chapter flow from two facts: the derivative is a local slope, and the Mean Value Theorem converts local slope information into global change.
