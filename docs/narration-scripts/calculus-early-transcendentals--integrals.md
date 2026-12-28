# Integrals: Riemann Sums, the Fundamental Theorem, and Substitution

**Book:** `calculus-early-transcendentals`  
**Lecture:** `integrals`  
**Chapter:** `integrals`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 2608 · **Estimated narration time:** 17 min at 150 wpm

> A lecture covering Chapter 5 of Stewart, Clegg, and Watson's Calculus: Riemann sums for area and distance, the definite integral and its properties, both parts of the Fundamental Theorem of Calculus, indefinite integrals and net change, and the substitution rule.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] The area problem and its limit  
`opening` · 119 words · est. 48 s
*Concepts:* riemann-sums, definite-integral

Calculus began with two geometric questions: the tangent problem and the area problem. The derivative answered the tangent question. This chapter answers the area question and discovers that the two answers are inverse operations. We approximate the area under a curve by slicing the region into thin vertical strips, replacing each strip with a rectangle, and adding the rectangle areas. The same bookkeeping computes distance from a velocity graph, total mass from density, and total charge from current. The limit of these rectangle sums is called the definite integral. Its evaluation becomes practical through the Fundamental Theorem of Calculus, which links the integral to the antiderivatives of the previous chapter, and the substitution rule then reverses the chain rule.

- **Why does this work?:** The derivative solved the tangent problem. This chapter solves the area problem by approximating curved regions with thin rectangles, then takes a limit as the rectangles get thinner.

## [00:47] Slicing an area into rectangles  
`intuition` · 174 words · est. 70 s
*Concepts:* riemann-sums

Picture the region under a positive curve from x equals a to x equals b. Cut the horizontal axis into many subintervals. Over each subinterval, draw a rectangle whose height is the function evaluated at some sample point inside that subinterval. The area of that rectangle is height times width, and the sum of all the rectangle areas is a Riemann sum. For x squared on the interval from zero to two with four equal subintervals, the width is one half and the right endpoints are one half, one, one point five, and two. The rectangle heights are one quarter, one, two point two five, and four, and the right sum is three point seven five. The exact area is eight thirds, about two point six six seven. The right sum overestimates because the right endpoint heights sit above an increasing function, but thinning the strips makes the overestimate shrink. The same picture describes distance: velocity is the height and elapsed time is the width, so the sum of rectangle areas approximates total distance.

- **Example:** For x squared on the interval from zero to two with four rectangles, the width is one half, the heights are one quarter, one, two and one quarter, and four, and the right sum is three point seven five.
- **Why does this work?:** Across a thin strip the function barely changes, so the strip is nearly a rectangle of area height times width. Making all strips thinner makes the rectangles hug the curve.

## [01:57] The Riemann sum widget  
`example` · 196 words · est. 78 s
*Concepts:* riemann-sums, definite-integral
*Visual equation:* `R_n = \sum_{i=1}^{n} \left(\frac{ib}{n}\right)^2 \frac{b}{n} = \frac{b^3(n+1)(2n+1)}{6n^2}`
*Interactive visual:* `InteractiveEquation`

The interactive equation computes right-endpoint Riemann sums for x squared on the interval from zero to b. The sum has a closed form. The width is b divided by n, the sample points are i b divided by n, and summing their squares uses the identity for the sum of the first n squares. This simplifies to b cubed times n plus one times two n plus one, divided by six n squared. As n grows, this expression approaches b cubed divided by three, which is the exact value of the integral. The error is exactly b cubed times one over two n plus one over six n squared. With b equal to two and n equal to four, the right sum is three point seven five, the exact value is two point six six six seven, and the gap is one point zero eight three three. Raise n to one hundred and the gap falls to about zero point zero four, matching the leading error term b cubed over two n. The right sum always overestimates because x squared is increasing, and the gap tends to zero as the number of rectangles grows without bound.

- **how:** Set the upper limit b and the number of rectangles n. The readout shows the width, the right sum, the exact integral, the gap, and the relative gap.
- **Example:** With b equal to two and n equal to four, the right sum is three point seven five while the exact integral is two point six six six seven. Increasing n to one hundred reduces the gap to about zero point zero four.

## [03:15] The definite integral and signed area  
`rigor` · 177 words · est. 71 s
*Concepts:* definite-integral, signed-area
*Visual equation:* `\int_a^b f(x)\,dx = \lim_{\text{mesh}\to 0}\sum_{i=1}^{n} f(x_i^*)\,\Delta x_i`

A definite integral is defined as the limit of Riemann sums as the largest subinterval width, called the mesh, tends to zero. If the sums approach the same number regardless of how the sample points are chosen, the function is integrable and that number is the integral from a to b of f of x with respect to x. Every continuous function on a closed interval is integrable, as is every bounded function with finitely many jump discontinuities. The integral inherits linearity, additivity over adjacent intervals, and orientation from finite sums. Reversing the limits negates the integral, and an integral with equal limits is zero. When the function is nonnegative, the integral equals geometric area. When the function takes both signs, the integral is signed area. The integral of x from minus one to one equals zero because the negative triangular region below the axis cancels the positive triangular region above it, even though the geometric area is one. To compute geometric area, integrate the absolute value of the function or split the interval at its zeros.

- **Notation:** The mesh of a partition is the largest subinterval width. The definite integral is the common limit of Riemann sums as the mesh shrinks to zero, provided that limit exists.
- **Example:** The integral of x from minus one to one is zero because the negative triangle below the axis cancels the positive triangle above it. The geometric area is one.

## [04:26] FTC Part 1: differentiating an accumulation  
`rigor` · 201 words · est. 80 s
*Concepts:* fundamental-theorem
*Visual equation:* `\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`

The first part of the Fundamental Theorem of Calculus says that if f is continuous on a closed interval, then the accumulation function A of x, defined as the integral from a to x of f of t with respect to t, is differentiable and its derivative is f of x. The proof is the strip argument made rigorous. The difference A of x plus h minus A of x is the integral from x to x plus h by additivity. Dividing by h gives the average height of f over that strip. Continuity of f on the closed strip gives a minimum and a maximum, and the Intermediate Value Theorem guarantees a point inside the strip where f equals the average height. As h approaches zero, that point is squeezed toward x, so the average height approaches f of x. Hence the difference quotient approaches f of x. Notice what can go wrong without continuity: a bounded function with a jump still has an integral, but its accumulation function fails to be differentiable at the jump. If the upper limit is a function g of x, the chain rule gives f of g of x times g prime of x.

- **Proof:** The change in accumulated area over a small step h is the integral from x to x plus h. Dividing by h gives an average height, which equals f at some point in the strip by continuity. As h goes to zero that point approaches x.
- **Example:** The derivative of the integral from two to x of t cubed plus one with respect to t is x cubed plus one. If the upper limit is x squared, the chain rule multiplies by two x.

## [05:46] The accumulation widget  
`example` · 168 words · est. 67 s
*Concepts:* fundamental-theorem
*Visual equation:* `A(x) = \int_a^x t^2\,dt = \frac{x^3 - a^3}{3}, \qquad A'(x) = x^2`
*Interactive visual:* `InteractiveEquation`

The second interactive equation displays the Fundamental Theorem in action. For f of t equals t squared, the accumulated area from a to x is x cubed minus a cubed, all divided by three. The derivative of this accumulation is x squared, the height of the curve at x. The widget computes a numerical difference quotient using a small step h equal to one thousandth. At x equals two with a equal to zero, the accumulated area is eight thirds, about two point six six seven. The difference quotient is about four point zero zero two, while x squared is exactly four, so the gap is about zero point zero zero two. This gap equals x times h plus h squared over three, which disappears as h tends to zero. Move x below a and the accumulation turns negative, because the integral runs backward and the limits reverse. Set x equal to a and the accumulation is zero, matching the fact that an integral with equal limits vanishes.

- **how:** Move the lower limit a and the upper limit x. The readout shows the accumulated area, the height x squared, a numerical difference quotient, and the gap between them.
- **Example:** With a equal to zero and x equal to two, the accumulated area is eight thirds, about two point six six seven, and the difference quotient with step one thousandth is about four point zero zero two, close to x squared equals four.

## [06:53] FTC Part 2 and evaluating integrals  
`example` · 194 words · est. 78 s
*Concepts:* fundamental-theorem, indefinite-integrals-net-change
*Visual equation:* `\int_a^b f(x)\,dx = F(b) - F(a)`

The second part of the Fundamental Theorem of Calculus evaluates definite integrals with antiderivatives. If f is continuous on the interval from a to b and F is any antiderivative of f there, then the integral of f from a to b equals F of b minus F of a. The proof uses Part 1. Both the accumulation function A and the antiderivative F have derivative f, so their difference has zero derivative and is therefore constant on the interval. Since A of a is zero, that constant is minus F of a, giving A of x equals F of x minus F of a; setting x equal to b gives the formula. For example, the antiderivative of the square root of x is two thirds x to the three halves, so the integral from one to four of the square root of x is two thirds times eight minus one, which is fourteen thirds. The notation with a vertical bar is shorthand for this endpoint subtraction. The theorem converts a limit of infinitely many rectangles into two evaluations of an antiderivative, which is why antiderivative formulas from the previous chapter become so powerful.

- **Example:** To integrate the square root of x from one to four, use the antiderivative two thirds x to the three halves and subtract its value at one from its value at four, getting fourteen thirds.
- **Why does this work?:** Since the accumulation function and any antiderivative have the same derivative, they differ by a constant. Evaluating at the lower limit identifies that constant.

## [08:11] Net change: displacement versus distance  
`example` · 202 words · est. 81 s
*Concepts:* indefinite-integrals-net-change, signed-area
*Visual equation:* `\int_a^b F'(x)\,dx = F(b) - F(a)`

The net change theorem says that the integral of a rate of change over an interval equals the net change in the underlying quantity. If F prime is continuous on the interval from a to b, then the integral from a to b of F prime is F of b minus F of a. This is just the Fundamental Theorem read as a statement about rates. Consider a particle whose velocity is three t squared minus two t metres per second on the interval from zero to two seconds. An antiderivative is t cubed minus t squared. At time two this is eight minus four, which is four, and at time zero it is zero, so the displacement is four metres. However, the velocity is negative between zero and two thirds of a second, so the particle first moves backward and then forward. Total distance travelled is the integral of the absolute value of velocity, obtained by splitting the integral at two thirds. That total is one hundred sixteen twenty sevenths, about four point two nine six metres, which is larger than the displacement. Confusing the two is a common error, and the sign of the velocity tells you when they differ.

- **Example:** For velocity three t squared minus two t on the interval from zero to two, the displacement is four metres. The particle moves backward until time two thirds, so total distance is one hundred sixteen twenty sevenths, about four point two nine six metres.
- **Notation:** The net change theorem says the integral of a rate of change is the net change in the quantity. Displacement uses signed velocity; total distance integrates the absolute value of velocity.

## [09:32] The substitution rule  
`rigor` · 250 words · est. 100 s
*Concepts:* substitution-rule
*Visual equation:* `\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du`

Substitution is the chain rule read backward. The chain rule says the derivative of F of g of x is F prime of g of x times g prime of x. Integrating both sides motivates the substitution rule: an integrand of the form f of g of x times g prime of x can be integrated by naming u equals g of x. Then du equals g prime of x dx, and the integral becomes the integral of f of u du. The art is choosing g so that its derivative appears, up to a constant factor, in the integrand. For definite integrals, the limits must be transformed as well. If x runs from a to b, then u runs from g of a to g of b. Consider the integral from zero to one of x squared times x cubed plus one to the fifth power. Let u equal x cubed plus one, so du equals three x squared dx and x squared dx equals du over three. At x equals zero, u equals one; at x equals one, u equals two. The integral becomes one third of the integral from one to two of u to the fifth, which is one third times u to the sixth over six evaluated from one to two. That is sixty three over eighteen, or seven halves, three point five. Differentiating the antiderivative one eighteenth times x cubed plus one to the sixth returns the original integrand, confirming the choice of u.

- **Notation:** Set u equals g of x, so du equals g prime of x dx. For a definite integral the limits x equals a and x equals b become u equals g of a and u equals g of b.
- **Example:** For the integral from zero to one of x squared times x cubed plus one to the fifth power, u equals x cubed plus one, du equals three x squared dx, and the limits become one and two, giving one third of the integral from one to two of u to the fifth, which equals seven halves.

## [11:12] Signed area and the continuity hypothesis  
`misconception` · 190 words · est. 76 s
*Concepts:* signed-area, definite-integral, fundamental-theorem

Two misconceptions are worth confronting directly. The first is that a definite integral always equals the geometric area under a curve. The integral is signed area. The integral of x from minus one to one is zero because the region below the axis cancels the region above, while the geometric area is one. When a problem asks for geometric area, split the interval where the function changes sign, or integrate the absolute value. The second misconception is that the endpoint formula using an antiderivative works for every function regardless of discontinuities. Consider the integral of one over x squared from minus one to one. The antiderivative is minus one over x, and plugging in the endpoints would suggest minus two, which cannot be right because the integrand is positive. The function is unbounded at zero, so the continuity hypothesis fails and the antiderivative is not even defined there. Splitting at zero shows that each one-sided integral diverges to infinity. Across a bounded jump discontinuity, split the interval into pieces where the Fundamental Theorem applies. Across a vertical asymptote inside the interval, the integral is improper and requires a limit analysis.

- **Why does this work?:** The integral computes signed area, so positive and negative regions can cancel. The endpoint evaluation formula needs the integrand continuous on the whole interval.
- **Example:** Integrating x from minus one to one gives zero while the geometric area is one. Applying the endpoint formula to one over x squared from minus one to one gives minus two, which is impossible because the integrand is positive; the integral actually diverges at zero.

## [12:28] Quadrature, solvers, and stochastic integrals  
`research` · 186 words · est. 74 s
*Concepts:* riemann-sums, fundamental-theorem

The Riemann sum is the conceptual seed of numerical integration. Practical software uses quadrature rules such as the trapezoid and Simpson rules, which combine function values at selected points with carefully chosen weights that cancel low-order error terms. For smooth functions, composite Simpson's rule has error proportional to the fourth power of the step size, far more accurate than the first-order error of right Riemann sums. Adaptive algorithms compare coarse and fine estimates on subintervals and refine only where the integrand varies rapidly. The same accumulation idea drives differential equation solvers. An initial value problem says that the rate of change equals a function of time and state, and Euler or Runge Kutta methods approximate the accumulated change over small time steps. In probability, integrals of densities give probabilities and expectations, and Monte Carlo methods estimate integrals over many dimensions where grid-based quadrature becomes infeasible. Adjoint methods differentiate through an integration or a differential equation at the cost of a forward solve. Higher-dimensional analogues of the Fundamental Theorem, including Green's theorem, Stokes' theorem, and the divergence theorem, evaluate integrals over regions from data on their boundaries.

- **AI / research connection:** Machine learning estimates high-dimensional integrals by Monte Carlo sampling and differentiates through integrals and differential equations with adjoint or automatic differentiation methods.
- **Example:** Composite Simpson's rule has error proportional to the fourth power of the step size for smooth functions, much better than the first-order error of a right Riemann sum.

## [13:42] Active recall: the Fundamental Theorem  
`recall` · 22 words · est. 9 s
*Concepts:* fundamental-theorem

**Question:** Active recall. State both parts of the Fundamental Theorem of Calculus and explain how the second part follows from the first part.

*Model answer (revealed after the thinking pause):* Part 1 says the derivative with respect to x of the integral from a to x of f of t dt equals f of x when f is continuous. Part 2 says the integral from a to b of f equals F of b minus F of a for any antiderivative F. It follows because the accumulation function and F have the same derivative, so they differ by a constant, which is fixed by evaluating at a where the accumulation is zero.

## [13:51] Answer: accumulation and endpoint change  
`recall` · 167 words · est. 67 s
*Concepts:* fundamental-theorem

Part 1 states that if f is continuous on a closed interval containing a and x, then the accumulation function A of x, defined as the integral from a to x of f of t dt, has derivative f of x. Part 2 states that if f is continuous on the interval from a to b and F is any antiderivative of f there, then the integral from a to b of f of x dx equals F of b minus F of a. To derive Part 2 from Part 1, observe that A prime equals F prime equals f, so the difference A minus F has zero derivative and is constant on the interval. Evaluating at x equals a gives A of a equals zero, so the constant is minus F of a. Therefore A of x equals F of x minus F of a, and setting x equal to b gives the evaluation formula. The continuity of f is what makes the accumulation function differentiable.

## [14:58] Active recall: substitution with limits  
`recall` · 25 words · est. 10 s
*Concepts:* substitution-rule

**Question:** Active recall. Describe the substitution rule for a definite integral and explain why the limits of integration must be changed when the variable is changed.

*Model answer (revealed after the thinking pause):* Set u equals g of x and du equals g prime of x dx. The integral from a to b of f of g of x times g prime of x dx becomes the integral from g of a to g of b of f of u du. The limits must change because the new variable u takes the values g of a and g of b at the old endpoints, so the new integral is written entirely in terms of u.

## [15:08] Answer: change variables, change limits  
`recall` · 157 words · est. 63 s
*Concepts:* substitution-rule

For a definite integral, choose u equals g of x with g differentiable and g prime continuous, and suppose f is continuous on the range of g. Then du equals g prime of x dx, and the integral from a to b of f of g of x times g prime of x dx equals the integral from g of a to g of b of f of u du. The limits change because x equals a corresponds to u equals g of a and x equals b corresponds to u equals g of b. If you change the variable without changing the limits, the resulting number is generally wrong, since the u integral runs over a different interval. The alternative is to find an antiderivative in terms of u, substitute back to x, and only then evaluate at the original x limits. Both routes are valid, but mixing u limits with an x antiderivative is not.

## [16:11] Synthesis: from rectangles to antiderivatives  
`synthesis` · 180 words · est. 72 s
*Concepts:* riemann-sums, definite-integral, fundamental-theorem, indefinite-integrals-net-change, substitution-rule
*Visual equation:* `\int_a^b f(x)\,dx = F(b) - F(a)`

Let us bring the chapter together. A Riemann sum approximates accumulated area or distance by adding rectangle areas of height times width. Taking the limit as the mesh shrinks gives the definite integral, a signed accumulation that is linear, additive over adjacent intervals, and changes sign when its limits are reversed. Signed area can cancel, so geometric area requires integrating an absolute value or splitting at zeros. The Fundamental Theorem of Calculus has two parts. Differentiating the accumulation from a to x gives back the integrand, because a thin strip has area approximately height times width. Evaluating a definite integral with an antiderivative gives the change in that antiderivative from a to b. Read as rates, this becomes the net change theorem: displacement integrates signed velocity, while total distance integrates the absolute value of velocity. Substitution reverses the chain rule, renaming the inner function as u and transforming the limits to the corresponding u values. In the next chapter, this same slice, multiply, sum, and limit pattern computes areas between curves, volumes of solids of revolution, work, and average values.

- **Prerequisites:** Before moving on, make sure you can set up a Riemann sum, define the definite integral and state its properties, state and apply both parts of the Fundamental Theorem, interpret an integral as net change, and evaluate an integral by substitution with transformed limits.
- **Why does this work?:** One construction, slicing and summing, unifies area, distance, and net change. One theorem, the Fundamental Theorem, makes the limit computable through antiderivatives.
