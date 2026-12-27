# The Calculus of Variations

**Book:** `hamill-lagrangians`  
**Lecture:** `calculus-of-variations`  
**Chapter:** `calculus-of-variations`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1559 · **Estimated narration time:** 10 min at 150 wpm

> A lecture on Chapter 2 of Hamill's Student's Guide to Lagrangians and Hamiltonians: functionals, the first variation, the Euler–Lagrange equation, Beltrami's first integral, and the shortest-path and brachistochrone problems.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Optimizing over whole curves  
`opening` · 125 words · est. 50 s
*Concepts:* functional
*Visual equation:* `J[y] = \int_{x_1}^{x_2} F(x,y,y')\,dx`
*Interactive visual:* `VariationalExplorer`

Welcome to the calculus of variations, from Patrick Hamill's Student's Guide to Lagrangians and Hamiltonians. In ordinary calculus, you find the minimum of a function by setting its derivative to zero. But many of the most interesting problems in physics and geometry do not ask for a number; they ask for a curve. What is the shortest path between two points? What is the shape of a hanging chain? What path lets a bead slide from one point to another in the least time? Each of these assigns a single number to an entire curve. That rule is called a functional. The calculus of variations tells us how to find the curve that makes a functional stationary, and its central result is the Euler–Lagrange equation.

## [00:50] Functionals and variations  
`intuition` · 123 words · est. 49 s
*Concepts:* functional, variation

A functional takes a whole curve and returns a real number. For example, given a curve y of x between two x values, the integral of the square root of one plus y prime squared gives its arc length. Change the curve slightly by adding epsilon times a small wiggle function eta of x. If the endpoints are fixed, eta must vanish at both ends. The derivative of the functional with respect to epsilon at epsilon zero is called the first variation, delta J. A stationary curve is one for which this first variation is zero for every admissible wiggle. That is the direct analogue of setting a first derivative to zero, but now the perturbation is a function rather than a number.

- **Notation:** $J$ is a number; $J[y]$ is the value of the functional at the whole function $y$. The integrand $F$ depends on $x$, $y$, and the slope $y'=dy/dx$.
- **Example:** Arc length $J[y]=\int\sqrt{1+y'^2}\,dx$; brachistochrone time $T[y]=\int\sqrt{1+y'^2}/\sqrt{2gy}\,dx$; mechanical action $S=\int L\,dt$.

## [01:39] Deriving the Euler–Lagrange equation  
`rigor` · 175 words · est. 70 s
*Concepts:* euler-lagrange, variation
*Visual equation:* `\frac{\partial F}{\partial y} - \frac{d}{dx}\frac{\partial F}{\partial y'} = 0`
*Interactive visual:* `VariationalExplorer`

Here is the derivation. Replace y by y plus epsilon eta, and y prime by y prime plus epsilon eta prime. Expand the integral to first order in epsilon. Two terms appear: F sub y times eta, plus F sub y prime times eta prime, integrated over x. The second term contains eta prime, the derivative of the variation. Integrate it by parts: the boundary term vanishes because eta is zero at both endpoints, and the derivative moves onto F sub y prime with a minus sign. We are left with the integral of eta times the quantity F sub y minus d dx of F sub y prime. This must vanish for every smooth eta vanishing at the endpoints. By the fundamental lemma of the calculus of variations, the bracket must be zero everywhere. That gives the Euler–Lagrange equation: partial F partial y minus d dx of partial F partial y prime equals zero. It is a second-order differential equation; its two integration constants are fixed by the two endpoint values of the curve.

- **Proof:** Expand $F(x,y+\varepsilon\eta,y'+\varepsilon\eta')$ to first order, integrate the $F_{y'}\eta'$ term by parts, use $\eta=0$ at the endpoints, and apply the fundamental lemma of the calculus of variations.
- **Notation:** $F_y=\partial F/\partial y$, $F_{y'}=\partial F/\partial y'$. The Euler–Lagrange equation is second order in $y(x)$ when $F_{y'y'}\ne0$.

## [02:49] Shortest path and Beltrami's first integral  
`example` · 176 words · est. 70 s
*Concepts:* euler-lagrange, brachistochrone
*Visual equation:* `F=\sqrt{1+y'^2}\ \Rightarrow\ y'=\text{const}\ \Rightarrow\ y=cx+d`

Let us apply it to the shortest path. Here F is the square root of one plus y prime squared. It depends only on y prime, not on y or x. The derivative of F with respect to y is zero, so Euler–Lagrange says the derivative with respect to x of y prime over the square root of one plus y prime squared is zero. That quantity is constant, which forces y prime to be constant, so y is a linear function of x: a straight line. The constants are fixed by the endpoints. A useful shortcut for problems where F has no explicit x dependence is the Beltrami identity: F minus y prime times F sub y prime equals a constant along a stationary curve. It plays the same role as energy conservation for a time-independent Lagrangian: a first integral that lowers the order of the equation. For arc length, plugging in F gives one over the square root of one plus y prime squared equals a constant, which again says the slope is constant.

- **Example:** For $F=\sqrt{1+y'^2}$, $\partial F/\partial y=0$, so Euler–Lagrange says $d/dx(y'/\sqrt{1+y'^2})=0$. Hence $y'$ is constant and the stationary curve is a straight line.
- **Proof:** When $F$ has no explicit $x$ dependence, the Beltrami identity says $F-y'F_{y'}=C$ is constant along a stationary curve. It is a first integral, reducing the second-order equation to first order.

## [03:59] The brachistochrone: fastest descent is a cycloid  
`intuition` · 217 words · est. 87 s
*Concepts:* brachistochrone, functional
*Visual equation:* `T[y] = \int_0^{x_1} \frac{\sqrt{1+y'^2}}{\sqrt{2gy}}\,dx`
*Interactive visual:* `VariationalExplorer`

Now consider Bernoulli's brachistochrone problem: a bead slides without friction from rest from one point to another, under gravity. Which curve gives the least time? Energy conservation gives the speed at vertical drop y: one half m v squared equals m g y, so v equals the square root of two g y. Time is distance over speed, so the total time is the integral of the square root of one plus y prime squared divided by the square root of two g y, with dx. Notice the integrand does not depend explicitly on x. Use the Beltrami identity. After algebra, the first integral can be written as y times one plus y prime squared equals a constant. The solution is a cycloid, the curve traced by a point on a rolling circle: x equals a times theta minus sine theta, y equals a times one minus cosine theta. It starts vertically downward, gains speed quickly, then flattens toward the endpoint. In the interactive explorer, drag the shape parameter c in the trial family y equals x plus c x times one minus x. The straight ramp is c equals zero. Positive c makes the start steeper and lowers the descent time. The exact cycloid, shown in green, beats even the best curve in this simple family.

- **Example:** For endpoints (0,0) and (1,1) with g = 9.8, the straight ramp takes about 0.639 s, the cycloid about 0.583 s — roughly 9% faster.
- **Why does this work?:** Speed at depth y is √(2gy) from energy conservation. Dividing arc length ds by speed gives the time integral. The integrand has no explicit x dependence, so Beltrami's identity yields a first-order separable equation solved by a cycloid.

## [05:26] Several variables, constraints, and Lagrange multipliers  
`rigor` · 144 words · est. 58 s
*Concepts:* euler-lagrange, constraint

The derivation generalizes immediately to several dependent variables. If the functional depends on y one of x through y n of x and their derivatives, each coordinate gets its own Euler–Lagrange equation. In mechanics, the independent variable is time and the dependent variables are the generalized coordinates, so you get one equation per degree of freedom. Constraints are handled in two ways. A holonomic constraint is an algebraic relation among coordinates and time, so you can use it to eliminate a coordinate before varying. More generally, multiply each constraint by an unknown Lagrange multiplier function and add it to the integrand. Varying with respect to the coordinates and with respect to the multipliers gives the Euler–Lagrange equations plus the constraints. Classic isoperimetric problems, such as finding the curve of fixed length that encloses the most area, are solved this way and yield circular arcs.

- **Notation:** A holonomic constraint is an algebraic relation $g(q,t)=0$ that can eliminate coordinates. A non-holonomic constraint, like rolling without slipping, involves velocities non-integrably.
- **Example:** The isoperimetric problem — maximize area enclosed by a curve of fixed length — adds a Lagrange multiplier $\lambda$ and yields a circle.

## [06:24] Stationary is not automatically a minimum  
`misconception` · 139 words · est. 56 s
*Concepts:* euler-lagrange, brachistochrone

A warning: the Euler–Lagrange equation only says the first variation vanishes. That is a necessary condition for a minimum, not a guarantee. Just as a zero slope in ordinary calculus could mean a valley bottom, a hilltop, or a saddle, a stationary curve could be a minimum, maximum, or saddle of the functional. For arc length, the integrand square root of one plus slope squared is convex in the slope, and one can check that the straight line is a strict local minimum. For other functionals, the second variation can have negative directions. In mechanics this is exactly the conjugate-point phenomenon: a trajectory that extremizes the action over a short time may become a saddle when the time interval crosses a conjugate point. Checking the second variation or global arguments is an essential part of a complete variational solution.

- **Why does this work?:** The first variation vanishes at hills, valleys and saddles alike. The second variation, analogous to the Hessian, decides local minimality; conjugate points can make the stationary curve a saddle.
- **Example:** The straight line is a strict minimum for arc length because $\sqrt{1+p^2}$ is convex in the slope. For the brachistochrone, the cycloid is a minimum between sufficiently close endpoints, but over longer intervals second variations can change sign.

## [07:19] Variational calculus in modern AI and control  
`research` · 132 words · est. 53 s
*Concepts:* functional, euler-lagrange

Variational ideas are everywhere in modern computational science. Optimal control asks for a whole trajectory minimizing fuel or time subject to dynamics, and Pontryagin's maximum principle is the constrained Euler–Lagrange equation. In machine learning, training a model is often written as minimizing a functional of a parameterised function or probability distribution. A variational autoencoder maximizes an evidence lower bound over an approximate posterior; that bound is a functional, and the calculus of variations suggests its stationarity conditions. Normalizing flows do variational inference with flexible distributions, while physics-informed neural networks train networks to minimise PDE residuals that often come from variational principles. Geometric mechanics, optimal transport and active contours in computer vision all live in the same mathematical world. The Euler–Lagrange equation you derived here is the grammar of optimisation over infinite-dimensional objects.

- **AI / research connection:** In a variational autoencoder the evidence lower bound is a functional over a probability distribution. Optimizing it is variational inference; smoothness penalties, total variation and Sobolev norms are also functionals used as regularisers in neural networks.

## [08:12] Active recall: Beltrami's identity  
`recall` · 13 words · est. 5 s
*Concepts:* euler-lagrange, brachistochrone

**Question:** Active recall. When does the Beltrami identity apply, and what does it say?

*Model answer (revealed after the thinking pause):* When the integrand F has no explicit dependence on x, the quantity F − y′ F_{y′} is constant along a stationary curve. It is a first integral of the Euler–Lagrange equation, analogous to energy conservation.

## [08:17] Answer: a first integral when x is absent  
`recall` · 92 words · est. 37 s
*Concepts:* euler-lagrange

If the integrand F of x, y, y prime does not depend explicitly on x, then partial F partial x equals zero. Along any curve satisfying the Euler–Lagrange equation, the combination F minus y prime times partial F partial y prime is constant. Differentiating that combination and using Euler–Lagrange gives zero identically. It reduces the second-order differential equation to a first-order equation, just as conservation of energy does for a time-independent Lagrangian. For the brachistochrone, applying it yields y times one plus y prime squared equals constant, whose solution is the cycloid.

## [08:54] Active recall: Why is the shortest path a straight line while the faste  
`recall` · 17 words · est. 7 s

**Question:** Why is the shortest path a straight line while the fastest descent under gravity is a cycloid?

*Model answer (revealed after the thinking pause):* They extremise different functionals. Arc length has integrand square root of one plus y prime squared, which depends only on the slope and makes the Euler–Lagrange equation force a constant slope: a straight line. Descent time has integrand square root of one plus y prime squared divided by square root of two g y, which rewards dropping steeply early to gain speed; the Beltrami first integral gives a cycloid.

## [09:01] Answer: Why is the shortest path a straight line while the fastest  
`recall` · 58 words · est. 23 s

Different functionals, different stationary curves. Arc length depends only on the slope, so constant slope gives a straight line. The brachistochrone time integral also depends on depth through the speed square root of two g y, so it pays to dive steeply first. Its first integral yields a cycloid, which beats the straight ramp by about nine percent.

## [09:24] Synthesis: from curves to differential equations  
`synthesis` · 148 words · est. 59 s
*Concepts:* functional, variation, euler-lagrange, brachistochrone, constraint
*Visual equation:* `\frac{\partial F}{\partial y}-\frac{d}{dx}\frac{\partial F}{\partial y'}=0,\qquad F-y'\frac{\partial F}{\partial y'}=C\ \ (\partial_xF=0)`

Let us summarise. A functional assigns a number to a whole curve. Its first variation is computed by deforming the curve with a wiggle that vanishes at the endpoints and expanding to first order. Integrating the slope-variation term by parts and using the fundamental lemma yields the Euler–Lagrange equation: partial F partial y minus d dx of partial F partial y prime equals zero. For shortest arc length, this gives straight lines. For the brachistochrone, where speed grows as the square root of depth, it gives a cycloid. When the integrand has no explicit x dependence, Beltrami's identity supplies a first integral. Several dependent variables give one equation each, and constraints are imposed with Lagrange multipliers. Finally, remember that stationarity is not minimality; the second variation decides. In the next lecture, we put this machinery to work deriving Lagrange's equations of motion from the principle of stationary action.

- **Prerequisites:** Make sure you can integrate by parts and apply the chain rule to a function of $x,y,y'$. Then you are ready to derive Lagrange's equations in the next chapter.
