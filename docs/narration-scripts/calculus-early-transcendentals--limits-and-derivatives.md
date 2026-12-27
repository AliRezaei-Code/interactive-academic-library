# Limits and Derivatives: From Secant Lines to Instantaneous Change

**Book:** `calculus-early-transcendentals`  
**Lecture:** `limits-and-derivatives`  
**Chapter:** `limits-and-derivatives`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2459 · **Estimated narration time:** 16 min at 150 wpm

> A lecture covering Chapter 2 of Stewart, Clegg, and Watson's Calculus: the tangent and velocity problems, the limit concept, limit laws, epsilon–delta proofs, continuity and the Intermediate Value Theorem, and the derivative as the limit of a difference quotient.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Slope and speed at a single instant  
`opening` · 140 words · est. 56 s
*Concepts:* secant-and-tangent, limit-of-a-function, derivative
*Interactive visual:* `InteractiveEquation`

The two central questions of this chapter are deceptively simple. What is the slope of a curve at a single point, and what is the speed of an object at a single instant? Ordinary algebra gives slopes between two points and average speeds over time intervals. Neither can answer a question about one instant, because a single point does not determine a line and a single instant does not contain a duration. The tool that bridges the gap is the limit. In this lecture we build the limit concept, use it to define continuity and the Intermediate Value Theorem, and then apply it to the difference quotient to obtain the derivative. We will also see why the formal epsilon and delta definition matters, and why a function can be continuous at a point and still have no differentiable slope there.

- **Notation:** The limit of f of x as x approaches a equals L is written with an arrow from x to a. The derivative is the limit of the difference quotient as h approaches zero.
- **Why does this work?:** Average rates need two points or two times. The limit turns an interval calculation into a local one by letting the second point approach the first.

## [00:56] Secant lines pivoting toward the tangent  
`intuition` · 183 words · est. 73 s
*Concepts:* secant-and-tangent

Picture the graph of a function and pick a point P on it. Choose a second point Q nearby, and draw the line through both. That line is a secant, and its slope is rise over run: the change in the function divided by the change in the input. Now slide Q along the curve toward P. The secant pivots around P, and its slope changes. In the interactive equation, the function is x squared, the point is a, and the step to Q is h. The algebra is short. Expand a plus h squared, subtract a squared, and divide by h. The result is 2a plus h. As h gets smaller, the secant slope gets closer and closer to 2a, which is the slope of the tangent at P. The same picture describes motion: average velocity over a time interval is the slope of a secant on a position-versus-time graph, and instantaneous velocity is the slope of the tangent. Zooming in on a smooth graph makes it look straighter and straighter, which is the geometric reason a tangent slope exists at all.

- **Why does this work?:** A secant line joins two points on the curve. Sliding the second point toward the first makes the secant pivot around the first point. If its slope settles to a number, that number is the tangent slope.
- **Example:** For the parabola y equals x squared at a point a, the difference quotient simplifies exactly to 2a plus h. As h shrinks toward zero, the secant slope approaches 2a.

## [02:09] What a limit says and what it ignores  
`rigor` · 208 words · est. 83 s
*Concepts:* limit-of-a-function
*Visual equation:* `\lim_{x\to a} f(x) = L \iff \forall \varepsilon > 0\ \exists \delta > 0:\ 0 < |x-a| < \delta \implies |f(x)-L| < \varepsilon`

Write the limit of f of x as x approaches a equals L if, for every positive epsilon, there exists a positive delta such that whenever zero is less than the absolute value of x minus a and that absolute value is less than delta, the absolute value of f of x minus L is less than epsilon. Two features deserve attention. First, x is never allowed to equal a. The limit depends on values near a, not at a. A function may have a hole at a and still have a perfectly good limit there. Second, the one-sided limits from the left and from the right must agree for the two-sided limit to exist. If the graph jumps, the two sides settle at different heights and no single limit exists. Consider f of x equals x squared minus one divided by x minus one near x equals one. Substitution gives zero divided by zero, which is meaningless. For x different from one, the numerator factors as x minus one times x plus one, so f of x equals x plus one. As x approaches one from either side, x plus one approaches two, so the limit is two even though the function is not defined at one.

- **Notation:** The limit of f of x as x approaches a equals L means that f of x can be made arbitrarily close to L by taking x sufficiently close to a, but not equal to a.
- **Example:** For f of x equals x squared minus one over x minus one near x equals one, direct substitution gives zero divided by zero. Cancelling the common factor gives x plus one for x not equal to one, so the limit is two.

## [03:32] Limit laws, algebra, squeeze, and infinity  
`rigor` · 267 words · est. 107 s
*Concepts:* limit-laws
*Visual equation:* `\lim_{x\to\infty}\frac{3x^2+2}{x^2-5} = 3`

Once a few limits are known, others follow from laws. If f approaches L and g approaches M, then f plus g approaches L plus M, f times g approaches L times M, and f divided by g approaches L divided by M provided M is not zero. Powers and roots follow as well where defined. Consequently, every polynomial can be evaluated by direct substitution, and so can every rational function whose denominator is nonzero at the point. When substitution produces zero divided by zero, that is an indeterminate form, not an answer. Algebra often resolves it. Factor and cancel common factors, or multiply by a conjugate to rationalize a square root. For example, the square root of x plus four minus two divided by x becomes, after multiplying by the conjugate, one divided by the square root of x plus four plus two, which tends to one quarter. A second tool is the squeeze theorem. If a function is trapped between two others that approach the same limit, it approaches that limit too. Thus x squared times sine of one over x tends to zero, because its absolute value is at most x squared, and the sine factor, however wildly it oscillates, cannot escape the shrinking envelope. At infinity, divide numerator and denominator by the highest power of x in the denominator. In the example three x squared plus two over x squared minus five, dividing by x squared leaves three plus two over x squared over one minus five over x squared, which tends to three. The line y equals three is a horizontal asymptote.

- **Proof:** Sum, product, constant multiple, and quotient rules follow from the epsilon and delta definition by bounding each error. The quotient rule needs a nonzero denominator limit.
- **Example:** The square root of x plus four minus two, all divided by x, rationalizes to one over the square root of x plus four plus two, which tends to one quarter as x approaches zero.

## [05:19] The epsilon–delta game  
`rigor` · 223 words · est. 89 s
*Concepts:* limit-of-a-function
*Visual equation:* `|(3x-1)-5| = 3|x-2| < 3\delta = \varepsilon \quad\text{when}\quad \delta = \varepsilon/3`
*Interactive visual:* `InteractiveEquation`

The epsilon and delta definition is best read as a game. An adversary chooses any positive epsilon, the radius of a horizontal band around the claimed limit L. You must answer with a positive delta, the half-width of a window around a, such that every x in that window other than a itself has its function value inside the band. For a linear function the calculation is direct. To show that 3x minus one approaches five as x approaches two, compute the error: the absolute value of 3x minus one minus five equals the absolute value of 3x minus six, which is three times the absolute value of x minus two. If the distance from x to two is less than delta, the error is less than three delta. Choose delta equal to epsilon divided by three, and the error is less than epsilon. The interactive equation lets you set epsilon and test a candidate delta for the function 2x plus one at a point a. The error is exactly two times absolute x minus a, so delta equal to epsilon over two is always valid, independent of a. Push delta above epsilon over two and the verdict turns red, because points just inside the window escape the band. The graph of the error, not a picture of the curve, is the evidence.

- **Proof:** Given epsilon, simplify the error, bound it in terms of the distance from x to a, and choose delta so that the bound equals epsilon. For a linear function this is direct division.
- **Notation:** Epsilon is the radius of the horizontal band around the limit. Delta is the half-width of the punctured window around the approach point. Delta may depend on epsilon, but must work for every x in the window.

## [06:48] Continuity and the Intermediate Value Theorem  
`rigor` · 266 words · est. 106 s
*Concepts:* continuity
*Visual equation:* `f \text{ continuous at } a \iff \lim_{x\to a} f(x) = f(a)`

A function is continuous at a point a when three things hold: f of a is defined, the limit as x approaches a exists, and the limit equals f of a. In the epsilon and delta language, the punctured condition disappears because the value at a is now required to match. Discontinuities come in flavours. A removable discontinuity is a hole where the limit exists but the function is undefined or has a different value there. A jump discontinuity has different one-sided limits. An infinite discontinuity is a vertical asymptote where the function grows without bound. Polynomials are continuous everywhere, rational functions wherever their denominators are nonzero, and roots, trigonometric, exponential, and logarithmic functions on their domains. Arithmetic combinations and compositions inherit continuity where defined. Continuity is the engine behind the Intermediate Value Theorem. If f is continuous on a closed interval from a to b, and N lies between f of a and f of b, then some point c in the interval has f of c equal to N. In particular, a continuous function that is negative at one endpoint and positive at the other must have a zero between them. For x cubed plus x minus one, the value at zero is minus one and at one is plus one, so a root lies in between. Evaluating at 0.68 gives about minus 0.0056 and at 0.69 gives about 0.0185, trapping the root between them. The theorem guarantees existence; bisection is how you turn the guarantee into a decimal approximation. Continuity on the entire closed interval is essential, as a jump across zero shows.

- **Example:** For x cubed plus x minus one, f of zero is minus one and f of one is one, so a root lies between zero and one. Checking 0.68 and 0.69 narrows the bracket further.
- **Why does this work?:** The Intermediate Value Theorem needs continuity on the whole closed interval. A step function that jumps from minus one to plus one never takes the value zero.

## [08:34] The square root at four, step by step  
`example` · 231 words · est. 92 s
*Concepts:* derivative, secant-and-tangent
*Visual equation:* `f'(4) = \lim_{h\to 0}\frac{\sqrt{4+h}-2}{h} = \lim_{h\to 0}\frac{1}{\sqrt{4+h}+2} = \frac{1}{4}`
*Interactive visual:* `InteractiveEquation`

Let us compute a derivative from the definition. Take f of x equals the square root of x and ask for the slope of the tangent at x equals four, where the graph passes through the point four comma two. The difference quotient is the square root of four plus h minus two, all divided by h. Substituting h equals zero gives zero divided by zero, so we rationalize. Multiply numerator and denominator by the square root of four plus h plus two. The numerator becomes four plus h minus four, which is h. Cancel the h, which is legitimate because h is not zero in the limit. What remains is one divided by the square root of four plus h plus two. Now substitution is safe, and the limit is one divided by two plus two, which is one quarter. The tangent line is y equals two plus one quarter times x minus four, or y equals x divided by four plus one. As a check, at x equals 4.04 the tangent predicts 2.01, while the true square root of 4.04 is about 2.009975. The secant slope over that small interval is about 0.2494, close to one quarter. The same difference quotient applied to x squared gives 2a at the point a, so the derivative function of x squared is 2x. Differentiating position gives velocity, and differentiating velocity gives acceleration.

- **Example:** Rationalize the numerator by multiplying by the square root of four plus h plus two. The numerator becomes h, the h cancels, and substitution gives one quarter.
- **Notation:** The derivative at a is the limit as h approaches zero of f of a plus h minus f of a, all divided by h. It is the instantaneous rate of change and the slope of the tangent line.

## [10:07] Zero over zero and the continuity trap  
`misconception` · 225 words · est. 90 s
*Concepts:* differentiability, limit-of-a-function

Two misconceptions recur. The first is that zero divided by zero means a limit does not exist. In fact zero divided by zero is indeterminate. It tells you that both numerator and denominator vanish and that further algebra is required. In the example x squared minus one over x minus one, factoring and cancelling gives x plus one, and the limit at one is two. A limit can exist even when the function has a hole. Conversely, a function can be defined at a point with a value different from its limit, so the limit is not automatically the function value. The second misconception is that continuity implies differentiability. It does not. Take the absolute value of x at zero. The function is continuous there because its limit is zero and its value is zero. But the difference quotient is plus one when h is positive and minus one when h is negative. The two one-sided limits disagree, so no derivative exists. The graph has a corner. A vertical tangent, as in the cube root of x at zero, also defeats differentiability because the difference quotient grows without bound. Differentiability is the stronger condition: it always implies continuity, because the difference quotient times x minus a tends to f prime of a times zero, which forces f of x to tend to f of a.

- **Why does this work?:** Zero divided by zero is indeterminate: it means more algebra is needed, not that the limit fails. And continuity is necessary but not sufficient for differentiability.
- **Example:** The absolute value of x is continuous at zero, but the difference quotient is plus one for positive h and minus one for negative h, so the derivative does not exist there.

## [11:37] Derivatives in computation and optimization  
`research` · 197 words · est. 79 s
*Concepts:* derivative, differentiability

The limit definition of the derivative is not only a foundation; it shapes how derivatives are computed. A numerical forward difference replaces the limit with a small step h and has error proportional to h, while a central difference uses points on both sides and has error proportional to h squared. Making h too small runs into round-off error, so numerical differentiation faces a trade-off. Automatic differentiation takes a different route. It evaluates derivatives of a computer program exactly to working precision by applying the chain rule to each elementary operation, recording intermediate values as it goes. That is how neural networks obtain gradients for gradient descent, which steps opposite the gradient of a loss function to reduce it. In higher dimensions the derivative becomes a vector of partial derivatives, or a linear map, but the limit idea is unchanged. Non-smooth functions such as the rectified linear unit, which is zero for negative inputs and the input for positive inputs, are continuous but not differentiable at the kink, so optimization uses subgradients or smooth surrogates. The epsilon and delta viewpoint also generalises to continuity of operators in functional analysis and to tangent maps on manifolds in geometry.

- **AI / research connection:** Automatic differentiation computes exact derivatives of programs by applying the chain rule to elementary operations. It avoids the truncation error of finite differences and the symbolic explosion of closed-form algebra, and it powers gradient-based training of neural networks.
- **Example:** A forward difference has truncation error proportional to the step size h, while a central difference is second order, with error proportional to h squared. Round-off worsens as h becomes very small, so numerical differentiators must balance the two effects.

## [12:55] Active recall: the epsilon–delta definition  
`recall` · 38 words · est. 15 s
*Concepts:* limit-of-a-function

**Question:** Active recall. State the epsilon and delta definition of the limit of f of x as x approaches a equals L, and explain why the condition on the distance from x to a excludes x equals a itself.

*Model answer (revealed after the thinking pause):* For every positive epsilon there exists a positive delta such that zero is less than the absolute value of x minus a and the absolute value of x minus a is less than delta, implies that the absolute value of f of x minus L is less than epsilon. The exclusion of x equals a is essential because the limit describes behaviour near a, not the value or existence of the function at a.

## [13:11] Answer: a punctured window around a  
`recall` · 133 words · est. 53 s
*Concepts:* limit-of-a-function

The definition says that for every positive epsilon there exists a positive delta such that whenever zero is less than the absolute value of x minus a and the absolute value of x minus a is less than delta, the absolute value of f of x minus L is less than epsilon. The first inequality removes x equals a from the window, so the statement never mentions the value of the function at a and never requires the function to be defined there. A function with a hole at a can still have a limit, and a function whose value at a differs from its limit still satisfies the definition with the limit value. Delta may depend on epsilon and on a, but it must work for every x in the punctured window.

## [14:04] Active recall: differentiability versus continuity  
`recall` · 24 words · est. 10 s
*Concepts:* differentiability, continuity

**Question:** Active recall. Why does differentiability at a point imply continuity there, and what is a standard counterexample showing that continuity does not imply differentiability?

*Model answer (revealed after the thinking pause):* If f is differentiable at a, write f of x minus f of a as the difference quotient times x minus a. As x approaches a, the difference quotient tends to f prime of a and x minus a tends to zero, so the product tends to zero, which is continuity. The absolute value of x is continuous at zero but has one-sided difference quotients of plus one and minus one, so it is not differentiable there.

## [14:14] Answer: factor out the difference quotient  
`recall` · 135 words · est. 54 s
*Concepts:* differentiability

Differentiability at a gives a finite limit of the difference quotient. For x different from a, write f of x minus f of a as the difference quotient multiplied by x minus a. As x approaches a, the first factor tends to f prime of a, and the second factor tends to zero, so the product tends to zero. Adding f of a to both sides shows that f of x tends to f of a, which is continuity. The converse fails. The absolute value of x is continuous at zero, but the difference quotient is plus one for positive h and minus one for negative h, so the limit does not exist and the graph has a corner. A vertical tangent, such as the cube root of x at zero, is another failure mode.

## [15:08] Synthesis: one limit, two questions  
`synthesis` · 189 words · est. 76 s
*Concepts:* secant-and-tangent, limit-of-a-function, continuity, derivative
*Visual equation:* `f'(a) = \lim_{h\to 0}\frac{f(a+h)-f(a)}{h}`

Let us bring the chapter together. The tangent problem and the velocity problem both ask for a rate at a single point, and both are solved by the same device: the limit of a difference quotient. Geometrically, secant slopes pivot toward the tangent slope as the second point approaches the first. Numerically, average velocities approach instantaneous velocity as the time interval shrinks. The limit itself is precise: for every horizontal band around L, no matter how thin, there is a punctured window around a whose values all lie inside the band. Limit laws, factoring, conjugates, the squeeze theorem, and leading-term division at infinity compute limits in practice. Continuity is the agreement of the limit with the function value, and it gives the Intermediate Value Theorem for trapping roots. The derivative is the limit of the difference quotient as a function of the point. It equals the tangent slope and the instantaneous rate of change. Differentiability implies continuity, but continuous functions can have corners or vertical tangents, as the absolute value does at zero. In the next chapter, these definitions become efficient rules for differentiating polynomials, products, quotients, and compositions.

- **Prerequisites:** Before moving on, make sure you can state the epsilon and delta definition, evaluate limits by factoring or rationalizing, state the continuity criterion, and derive a derivative from the difference quotient.
- **Why does this work?:** The tangent problem and the velocity problem share one limit. Continuity is the agreement of limit and value. The derivative applies the limit to a quotient of changes.
