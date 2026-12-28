# Techniques of Integration: Reversing Derivatives with Strategy and Precision

**Book:** `calculus-early-transcendentals`  
**Lecture:** `techniques-of-integration`  
**Chapter:** `techniques-of-integration`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 3317 · **Estimated narration time:** 22 min at 150 wpm

> A lecture covering Chapter 7 of Stewart, Clegg, and Watson's Calculus: integration by parts, trigonometric integrals and substitution, partial fractions, numerical quadrature with error orders, and improper integrals with convergence tests.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Beyond substitution: a toolkit for hard integrals  
`opening` · 179 words · est. 72 s
*Concepts:* integration-by-parts, numerical-integration, improper-integrals
*Interactive visual:* `InteractiveEquation`

In the previous chapters we learned two ways to evaluate a definite integral: find an antiderivative and apply the Fundamental Theorem of Calculus, or approximate the area with rectangles and take a limit. Substitution handled integrands that are derivatives of compositions. But many natural functions resist substitution. Think of x times e to the x, or sine to the fourth power, or the square root of nine minus x squared, or one over x squared minus one. This chapter builds methods for those cases. We will reverse the product rule in integration by parts, use trigonometric identities and reference triangles, decompose rational functions into partial fractions, approximate definite integrals when no formula exists, and decide convergence for improper integrals. The goal is not memorising a list of tricks. The goal is a decision process: simplify, classify, transform, and when necessary approximate with a known error bound. Along the way we will meet an important boundary: some continuous functions, such as e to the minus x squared, have no elementary antiderivative, even though their definite integrals are perfectly meaningful numbers.

- **Notation:** The indefinite integral of u with respect to v equals u times v minus the integral of v with respect to u. A definite integral keeps the boundary term u times v evaluated between the endpoints.
- **Why does this work?:** Substitution reverses the chain rule. Integration by parts reverses the product rule. Partial fractions reverses algebraic addition of fractions. Numerical rules apply when no elementary antiderivative exists.

## [01:11] Integration by parts as a fair trade  
`intuition` · 248 words · est. 99 s
*Concepts:* integration-by-parts

Picture a rectangle whose width is u and whose height is v, both changing with x. When x moves a little, the area changes in two ways: the width grows by a small strip of height v, and the height grows by a small strip of width u. The product rule records both strips. Integrating that statement tells us that the total change in the product u times v equals the sum of the two accumulated strips. Move one of those accumulated strips to the other side, and we get integration by parts: the integral of u with respect to v equals u times v minus the integral of v with respect to u. The method is a trade. We differentiate one factor to make it simpler, and we integrate the other because it has an easy antiderivative. For x times e to the x, differentiating x gives one, which removes the polynomial entirely, and integrating e to the x keeps it the same. For a lone logarithm, there is no visible second factor, so we take the invisible factor to be one and set the differential part equal to dx. Then the boundary term is x times the logarithm, and the remaining integral simplifies because the derivative of the logarithm cancels the x. A good trade lowers the complexity of the remaining integral. A cyclic trade, such as e to the x times sine of x, returns the original integral, and then ordinary algebra finishes the job.

- **Why does this work?:** The product rule says the derivative of u times v is u prime times v plus u times v prime. Integrating turns that into a trade between two integrals and a boundary product.
- **Example:** For the integral of x times e to the x, differentiate x so it becomes one, and integrate e to the x so it stays e to the x. The new integral is just e to the x.

## [02:50] The identity, the boundary term, and LIATE  
`rigor` · 301 words · est. 120 s
*Concepts:* integration-by-parts
*Visual equation:* `\int u\,dv = uv - \int v\,du`

Let us state the rule precisely. If u and v are differentiable functions of x on an interval, then the integral of u with respect to v equals u times v minus the integral of v with respect to u. To derive it, begin with the product rule: the derivative of u times v is u prime times v plus u times v prime. Integrate both sides with respect to x. The left side becomes u times v by the Fundamental Theorem, and the right side is the sum of the integral of v with respect to u and the integral of u with respect to v. Subtract the first integral from both sides and the formula results. On a definite interval from a to b, the product is evaluated at the endpoints, so the formula is the integral from a to b of u with respect to v equals the quantity u times v at b minus u times v at a, minus the integral from a to b of v with respect to u. Do not forget that boundary term. A common error is to integrate the remaining piece and then forget to substitute the endpoints in the product. The mnemonic LIATE suggests choosing u in the order logarithmic, inverse trigonometric, algebraic, trigonometric, then exponential. It is only a guide. What matters is that the derivative of u is simpler or that the new integral is easier. Sometimes the algebraic factor is better chosen as the differential part, and sometimes a minor algebraic simplification exposes a better choice than the mnemonic would suggest. When the method returns the original integral with a nonzero coefficient, collect the integral on one side and divide. When it lowers a polynomial degree by one, repeat. Always differentiate the final antiderivative as a check.

- **Proof:** Start from the product rule, integrate both sides, and subtract the integral of v with respect to u. On a definite interval, evaluate the boundary product at both endpoints before continuing.
- **Notation:** In the definite form, the integral from a to b of u with respect to v equals u times v evaluated from a to b minus the integral from a to b of v with respect to u.

## [04:51] Trigonometric integrals and reference triangles  
`rigor` · 376 words · est. 150 s
*Concepts:* trigonometric-techniques
*Visual equation:* `x = a\sin\theta \quad\Longrightarrow\quad \sqrt{a^2-x^2} = a\cos\theta`

Trigonometric integrals split into two families. The first family contains products of powers of sine and cosine, or tangent and secant. For sine to the m times cosine to the n, inspect parity. If the cosine power is odd, save one cosine for the differential and rewrite the remaining even cosine powers as one minus sine squared. Then substitute u equals sine x. If the sine power is odd, do the symmetric thing with u equals cosine x. If both powers are even, use the half-angle identities to lower the degree, because integrating an even power directly is not possible with a simple substitution. For the integral of sine squared, for example, rewrite sine squared as one half times one minus cosine of two x, and integrate to get x over two minus sine of two x over four. The second family contains a quadratic radical. The three reference substitutions are chosen to collapse that radical using a Pythagorean identity. For the square root of a squared minus x squared, set x equal to a sine theta. For the square root of a squared plus x squared, set x equal to a tangent theta. For the square root of x squared minus a squared, set x equal to a secant theta. After substitution, integrate in theta and return to x through a right triangle whose sides are read from the substitution. A concrete example makes the bookkeeping clear. For the integral of dx over the square root of four minus x squared, set x equal to two sine theta. Then dx is two cosine theta d theta, and the radical is two cosine theta on the principal range. The cosines cancel, leaving the integral of d theta, which is theta plus C, and theta is arc sine of x over two. Restrict theta to the interval from minus pi over two to pi over two so the substitution is one-to-one and the cosine is nonnegative. For the tangent substitution, restrict theta to the open interval from minus pi over two to pi over two, where the secant is positive. For the secant substitution the range must be split into two pieces because the sign of the tangent changes. Ignoring these restrictions can flip a sign silently.

- **Example:** For the square root of four minus x squared, set x equal to two sine theta. Then dx is two cosine theta d theta, and the radical becomes two cosine theta.
- **Why does this work?:** The Pythagorean identities collapse quadratic radicals to a single trigonometric factor. Restricting theta to the principal range keeps the substitution invertible and fixes the sign.

## [07:21] Partial fractions and a strategy for rational functions  
`rigor` · 362 words · est. 145 s
*Concepts:* partial-fractions, integration-strategy
*Visual equation:* `\frac{1}{x^2-1} = \frac{1/2}{x-1} - \frac{1/2}{x+1}`

Rational functions have a complete integration algorithm. If the numerator has degree at least that of the denominator, perform polynomial long division first. The quotient is a polynomial and the remainder gives a proper rational function. Then factor the denominator over the reals. Each distinct linear factor gets a constant numerator. Each repeated linear factor gets a full chain of fractions with increasing powers in the denominator. Each distinct irreducible quadratic factor gets a linear numerator, and each repeated quadratic factor gets a chain of such terms. Determine the constants by clearing denominators, substituting convenient roots, and equating coefficients. The integral of each resulting term is elementary: a linear factor gives a natural logarithm, and an irreducible quadratic gives a logarithm from its derivative plus an arctangent after completing the square. For instance, one over x squared minus one equals one over x minus one times x plus one, which decomposes into one half over x minus one minus one half over x plus one. Clearing denominators gives one equals A times x plus one plus B times x minus one. Setting x equal to one gives A equal to one half. Setting x equal to minus one gives B equal to minus one half. Integrating term by term gives one half times the natural log of the absolute value of x minus one, minus one half times the natural log of the absolute value of x plus one. That combines into one half times the natural log of the absolute value of x minus one over x plus one. Notice that the absolute values matter because the original rational function has poles at one and minus one and the antiderivative must be defined on whichever interval avoids them. How should you choose among all these methods? Simplify the integrand first, algebraically or with an identity. Look for a substitution whose derivative is present. For a product of unlike families, try parts. For a quadratic radical, try a trigonometric substitution. For a rational function, use partial fractions. If none applies, consult a table or technology, and if the antiderivative is not elementary, switch to numerical quadrature. Differentiate at the end to verify.

- **Proof:** Divide first if the numerator degree is at least the denominator degree. Factor the denominator over the reals, set up one constant per linear factor and one linear numerator per irreducible quadratic factor, clear denominators, and solve.
- **Example:** One over x squared minus one decomposes into one half over x minus one minus one half over x plus one. Integrating gives one half times the logarithm of the absolute value of x minus one over x plus one.

## [09:46] Trapezoid and Simpson rules and their errors  
`rigor` · 333 words · est. 133 s
*Concepts:* numerical-integration
*Visual equation:* `S_n = \frac{h}{3}\left[y_0 + 4\sum_{i\text{ odd}} y_i + 2\sum_{i\text{ even}} y_i + y_n\right]`
*Interactive visual:* `InteractiveEquation`

Some continuous functions have no elementary antiderivative. The Gaussian e to the minus x squared is the most famous example, along with sine of x over x and the square root of one plus x to the fourth. For definite integrals of such functions, approximation is the primary tool. Divide the interval from a to b into n equal subintervals of width h. The composite trapezoid rule averages the sample values with the two endpoints counted once and every interior sample counted twice, then multiplies by h. The composite midpoint rule evaluates at the midpoint of each subinterval and multiplies the sum by h. Both rules have error proportional to h squared when the second derivative is bounded. Simpson rule does much better. Group the subintervals in pairs and fit a parabola through the three sample points of each pair. Integrating that quadratic over a symmetric panel gives the width over six times the first value plus four times the middle value plus the last value. Summing over all pairs counts the odd-indexed samples four times, the even interior samples twice, and the outer endpoints once. Simpson rule is exact for every polynomial of degree at most three, because the cubic term integrates to zero on the symmetric panel. When the fourth derivative is continuous, its error is proportional to h to the fourth, so doubling n divides the error by roughly sixteen. The interactive equation lets you check that claim on the integral of sine from zero to pi times s. At s equal to one and n equal to eight, the exact value is two, the trapezoid value is 1.974232 with error 0.025768, and Simpson gives 2.000269 with error 0.000269. Double n to sixteen: the trapezoid error drops to about 0.006430, a factor of four, while the Simpson error drops to about 0.000017, a factor of sixteen. The error formula also tells you when to stop: for a target tolerance, solve the bound for n before computing, rather than refining blindly.

- **Example:** For the integral of sine from zero to pi, the exact value is two. With four subintervals, the trapezoid rule gives 1.896119 while Simpson gives 2.004560. With eight subintervals, the errors fall from 0.103881 to 0.025768 for the trapezoid rule, and from 0.004560 to 0.000269 for Simpson.
- **Why does this work?:** The trapezoid rule replaces the integrand by a line on each subinterval and has error on the order of h squared. Simpson fits a parabola on each pair of subintervals and has error on the order of h to the fourth.

## [11:59] Worked example: x squared times e to the x  
`example` · 376 words · est. 150 s
*Concepts:* integration-by-parts
*Visual equation:* `\int x^2 e^x\,dx = e^x(x^2 - 2x + 2) + C`
*Interactive visual:* `InteractiveEquation`

Let us compute the integral of x squared times e to the x. The integrand is a degree-two polynomial times an exponential, so one application of integration by parts will lower the polynomial degree by one rather than eliminate it. Choose u equal to x squared and the differential part equal to e to the x dx. Then du is two x dx, and v is e to the x. The formula gives x squared times e to the x minus two times the integral of x times e to the x. Now apply parts to the remaining integral. Choose u equal to x and the differential part equal to e to the x dx. Then du is dx and v is e to the x, so the integral of x e to the x is x e to the x minus the integral of e to the x, which is x e to the x minus e to the x. Substitute this back into the first expression: x squared e to the x minus two times the quantity x e to the x minus e to the x. Distribute the minus two and collect: e to the x times x squared minus two x plus two, plus C. Differentiate to check. The derivative of e to the x times x squared minus two x plus two is e to the x times that polynomial plus e to the x times the derivative of the polynomial, which is two x minus two. The polynomial terms cancel and leave e to the x times x squared, exactly the original integrand. On the definite interval from zero to one, evaluate e to the x times x squared minus two x plus two at one, which gives e times one, and at zero, which gives one times two. The definite integral is e minus two, about 0.7183. That number is positive and smaller than one, which fits the integrand, since x squared e to the x is at most e on the unit interval and grows from zero. The interactive equation shows the quadrature view of the same definite integral: Simpson rule with very few subintervals already recovers e minus two to several places, because the integrand is smooth.

- **Example:** Take u equals x squared first. After one round the remaining integral is x times e to the x. A second round removes the polynomial completely. Assemble and check by differentiating.
- **Notation:** Each application of parts lowers the polynomial degree by one. The exponential is the natural choice for the differential part because integrating and differentiating it both leave it unchanged.

## [14:30] The singularity trap and the Simpson exactness myth  
`misconception` · 294 words · est. 118 s
*Concepts:* improper-integrals, numerical-integration

Two misconceptions cause most of the lost points in this chapter. The first is applying the Fundamental Theorem of Calculus straight across a singularity. Consider the integral from minus one to one of one over x squared. The integrand is positive everywhere except at zero, where it is undefined and blows up. An antiderivative on each side of zero is minus one over x. If you ignore the singularity and substitute the endpoints, you get minus one minus one, which is minus two. A positive function cannot integrate to a negative number. The error is that the Fundamental Theorem needs an antiderivative that is continuous on the entire closed interval. Here no such antiderivative exists. You must split the integral at zero and take two separate limits. On the interval from minus one to t with t approaching zero from the left, the integral is one minus one over t, which tends to positive infinity. The right piece diverges as well. So the improper integral diverges. A symmetric limiting procedure does not rescue it either, because the function is even and both sides grow without bound. The second misconception is that Simpson rule is exact for every polynomial, or exact for every continuous function at a fixed number of subintervals. Simpson rule is exact for polynomials of degree at most three, not degree four and not arbitrary smooth functions. For x to the fourth on the interval from minus one to one, the exact integral is two fifths, while Simpson rule on that single panel gives two thirds. The error formula involves the fourth derivative, and x to the fourth has a nonzero fourth derivative. Simpson rule converges rapidly as n grows, but it is not exact at a fixed n for general integrands.

- **Why does this work?:** The Fundamental Theorem requires a continuous antiderivative on the whole closed interval. It cannot be applied across a vertical asymptote.
- **Example:** The integral from minus one to one of one over x squared looks like the boundary difference of minus one over x, which suggests minus two. That is impossible because the integrand is positive wherever it is defined. In fact both one-sided pieces diverge to positive infinity.

## [16:27] Symbolic integration and adaptive quadrature  
`research` · 207 words · est. 83 s
*Concepts:* integration-strategy, numerical-integration, improper-integrals

Modern computational practice combines symbolic and numerical ideas. Computer algebra systems implement decision procedures such as the Risch algorithm, which decides whether a given elementary function has an elementary antiderivative and constructs one when it does. Hermite reduction handles the rational part of an integral, and tables of special functions cover cases such as the error function or elliptic integrals that lie outside elementary functions. When a definite integral has no convenient closed form, adaptive quadrature takes over. Rather than halving every subinterval uniformly, an adaptive method uses two nested rules on each panel, compares their estimates, and subdivides only where the discrepancy is large. This is why Gauss and Kronrod pairs are standard in scientific libraries. For integrals over infinite intervals, one can transform the range to a finite interval or estimate the tail analytically. Convergence theory from improper integrals tells us when those tails are finite. In probability and statistics, densities normalise by integrating to one, expectations are integrals against a density, and many of those integrals in several dimensions are estimated by Monte Carlo instead of deterministic quadrature. The one-dimensional theory in this chapter remains the language for integrability, tail decay, and error control, even when the actual computation uses sampling or automatic differentiation.

- **Example:** Adaptive Gauss and Kronrod quadrature pairs two rules of different order and uses their difference to estimate local error, refining only the panels where the estimate exceeds tolerance.
- **AI / research connection:** Computer algebra systems use decision procedures such as the Risch algorithm to test for elementary antiderivatives, and fall back on special functions or numerical evaluation. In machine learning and statistics, normalising constants and expectations are high-dimensional integrals evaluated by Monte Carlo methods rather than quadrature.

## [17:50] Active recall: integration by parts  
`recall` · 35 words · est. 14 s
*Concepts:* integration-by-parts

**Question:** Active recall. State the integration by parts formula in both indefinite and definite form, and explain how the choice of u and dv is made.

*Model answer (revealed after the thinking pause):* The indefinite formula is the integral of u with respect to v equals u times v minus the integral of v with respect to u. In definite form, the integral from a to b equals u times v evaluated from a to b minus the integral from a to b of v with respect to u. Choose u to be the factor that becomes simpler when differentiated, and dv to be the factor with an easy antiderivative; the LIATE order is a heuristic, not a rule.

## [18:04] Answer: the product rule in reverse  
`recall` · 145 words · est. 58 s
*Concepts:* integration-by-parts

The indefinite formula is the integral of u with respect to v equals u times v minus the integral of v with respect to u. In definite form, the integral from a to b equals u times v evaluated at b minus u times v evaluated at a, minus the integral from a to b of v with respect to u. The boundary term must be evaluated at the endpoints. The formula comes from integrating the product rule. Choose u to be the factor whose derivative is simpler, often a polynomial, a logarithm, or an inverse trigonometric function, and choose dv to be the factor whose antiderivative is immediate, such as an exponential, sine, or cosine. The mnemonic LIATE lists logarithmic, inverse trigonometric, algebraic, trigonometric, and exponential in priority order, but the real criterion is whether the new integral is easier than the old one.

## [19:02] Active recall: convergence and error orders  
`recall` · 54 words · est. 22 s
*Concepts:* improper-integrals, numerical-integration

**Question:** Active recall. When does the improper integral of x to the minus p from one to infinity converge, when does the integral of x to the minus p from zero to one converge, and what are the error orders of the trapezoid and Simpson rules?

*Model answer (revealed after the thinking pause):* The tail integral from one to infinity converges if and only if p is greater than one, with value one over p minus one. The singularity integral from zero to one converges if and only if p is less than one. The trapezoid rule has error on the order of h squared, while Simpson rule has error on the order of h to the fourth for smooth integrands.

## [19:24] Answer: two ends, two orders  
`recall` · 188 words · est. 75 s
*Concepts:* improper-integrals, numerical-integration

For the tail from one to infinity, the antiderivative of x to the minus p is x to the one minus p divided by one minus p when p is not one. As the upper limit goes to infinity, that power vanishes only when one minus p is negative, which means p is greater than one. In that case the limit is one over p minus one. When p equals one the antiderivative is the natural log of x, which diverges. For the interval from zero to one, the same antiderivative is evaluated at zero, and the power diverges there when one minus p is negative, so convergence requires one minus p to be positive, meaning p is less than one. The value is then one over one minus p. On the numerical side, the composite trapezoid rule and midpoint rule both have error proportional to h squared. Simpson rule is exact for cubics and has error proportional to h to the fourth when the fourth derivative is bounded. Doubling the number of subintervals divides the trapezoid error by about four and the Simpson error by about sixteen.

## [20:39] Synthesis: exact transformations and honest approximation  
`synthesis` · 219 words · est. 88 s
*Concepts:* integration-by-parts, trigonometric-techniques, partial-fractions, numerical-integration, improper-integrals, integration-strategy
*Visual equation:* `\int_a^b f(x)\,dx = \lim_{n\to\infty} S_n`

Let us bring the chapter together. Integration is inverse differentiation, so every exact technique is a differentiation rule read backward. Integration by parts reverses the product rule and trades one integral for a boundary term plus a simpler integral. Trigonometric integrals use identities and parity, while trigonometric substitution uses a reference triangle and a Pythagorean identity to remove a quadratic radical. Partial fractions decomposes every proper rational function into pieces whose antiderivatives are logarithms and arctangents. These methods cover the elementary cases, but not every integrand has an elementary antiderivative. For definite integrals of such functions, numerical rules approximate the value, with the trapezoid and midpoint rules accurate to order h squared and Simpson rule accurate to order h to the fourth. Improper integrals replace an infinite endpoint or a singularity by a limit. The p-test is the benchmark: the tail from one to infinity converges exactly when p is greater than one, and the singularity from zero to one converges exactly when p is less than one. Never apply the Fundamental Theorem across a blow-up. The decision process that unifies the chapter is to simplify, classify, transform, check for singularities, and when no elementary antiderivative exists, approximate with an error estimate. In the next chapter these tools measure arc length, surface area, work, hydrostatic force, and probability distributions.

- **Prerequisites:** Before moving on, make sure you can apply integration by parts without losing a sign, choose a trigonometric substitution and return to x with a triangle, decompose a proper rational function, state the error orders of the trapezoid and Simpson rules, and split an improper integral at its singularity.
- **Why does this work?:** Each exact method reverses a differentiation rule. Numerical rules approximate when no elementary antiderivative exists. Improper integrals bring limits back to handle infinite intervals and blow-ups.
