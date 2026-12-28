# Sequences, Series, and Power Series: From Partial Sums to Functions

**Book:** `calculus-early-transcendentals`  
**Lecture:** `sequences-series-and-power-series`  
**Chapter:** `sequences-series-and-power-series`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 2214 · **Estimated narration time:** 15 min at 150 wpm

> A lecture covering Chapter 11 of Stewart, Clegg, and Watson's Calculus: sequences, convergence tests for series, alternating series and absolute convergence, power series and their intervals of convergence, and Taylor series with Lagrange remainder estimates.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] When does an infinite sum have a value?  
`opening` · 141 words · est. 56 s
*Concepts:* series-and-partial-sums, power-series, taylor-series
*Interactive visual:* `InteractiveEquation`

A finite sum always gives a number, but an infinite sum asks a subtler question. Does the running total settle toward a finite value, or does it drift away or oscillate forever? The geometric series one plus one half plus one quarter and so on settles at two, while the harmonic series one plus one half plus one third and so on grows without bound even though its terms become tiny. This chapter builds the language and the tests needed to tell these cases apart. We begin with sequences, then define series through partial sums, develop comparison, integral, ratio, root, and alternating series tests with their error estimates, and finish by representing functions as power series and Taylor polynomials. The Lagrange remainder turns a truncated Taylor expansion into a certified approximation, which is how numerical libraries evaluate exponential and trigonometric functions.

- **Notation:** An infinite series is written with a large sigma and is defined as the limit of its partial sums. A power series is an infinite polynomial in powers of x minus a.
- **Why does this work?:** Adding infinitely many terms can produce a finite number or blow up. Convergence tests decide which happens, and Taylor series turn this into a way of computing functions.

## [00:56] Tails, tolerances, and geometric benchmarks  
`intuition` · 182 words · est. 73 s
*Concepts:* sequences, series-and-partial-sums, convergence-tests

Think of a sequence as a list of improving measurements of one number. Convergence means that no matter how narrow a tolerance band you choose around the claimed limit, eventually every entry of the list stays inside that band. The first finitely many entries are irrelevant, which is why convergence is a statement about the tail. For series, the running total is the sequence of partial sums, so a series converges precisely when those running totals settle. The geometric series is the benchmark for everything else because its partial sums have a closed form. If the ratio has magnitude below one, each new term shrinks by the same factor, the partial sums approach a divided by one minus r, and the exact remainder after N terms is a times r to the N plus one divided by one minus r. The interactive equation lets you change the ratio x and the number of terms N and watch both the partial sum and the exact tail. Move x close to one and the convergence becomes painfully slow even though the terms are shrinking.

- **Why does this work?:** Convergence depends only on the tail, not on finitely many early terms. A geometric series is the simplest case where the entire tail can be computed and compared.
- **Example:** For a geometric series with ratio one half, the partial sums are one, one and a half, one and three quarters, and so on, approaching two with an exact error of one over two to the N plus one.

## [02:09] The nth-term test and positive-term criteria  
`rigor` · 210 words · est. 84 s
*Concepts:* sequences, convergence-tests
*Visual equation:* `\sum_{n=0}^\infty a r^n = \frac{a}{1-r}\quad (|r|<1),\qquad \int_{N+1}^\infty f(x)\,dx \le R_N \le \int_N^\infty f(x)\,dx`

The first necessary condition for convergence comes from subtracting consecutive partial sums. If the partial sums converge to a limit S, then the nth term equals S sub n minus S sub n minus one, which tends to S minus S, namely zero. This is the nth-term test, and it settles any series whose terms do not approach zero. When terms are positive, several stronger tools are available. The integral test says that if f is continuous, positive, and decreasing and f of n equals a sub n, then the series and the improper integral of f from one to infinity either both converge or both diverge. The same rectangle comparison traps the remainder after N terms between the integral from N plus one to infinity and the integral from N to infinity. For f of x equals one over x to the p, this gives the p-series, which converges exactly when p is greater than one. Comparison tests compare terms directly or through the limit of their ratio. The ratio test computes the limit of the absolute value of a sub n plus one over a sub n. A limit below one gives absolute convergence, a limit above one gives divergence, and a limit equal to one is inconclusive.

- **Notation:** The nth-term test says that if a series converges, its terms must tend to zero. The converse is false, as the harmonic series demonstrates.
- **Proof:** The integral test compares rectangles of width one under and over the graph of a positive decreasing function. Its tail bounds trap the exact remainder between two improper integrals.

## [03:33] Alternating series, absolute convergence, and rearrangement  
`rigor` · 210 words · est. 84 s
*Concepts:* alternating-series
*Visual equation:* `|R_N|\le b_{N+1},\qquad \sum |a_n| < \infty \implies \sum a_n \text{ converges}`

An alternating series has terms whose signs flip from one term to the next. The alternating series test says that if the magnitudes decrease monotonically to zero, the series converges. The proof pairs consecutive partial sums: even partial sums increase, odd partial sums decrease, and both are squeezed toward the same limit because consecutive partial sums differ by a quantity tending to zero. The same pairing shows that the remainder after N terms has the sign of the first omitted term and magnitude at most that term. This is the most practical error bound in the chapter. Next, distinguish absolute convergence from conditional convergence. If the series of absolute values converges, the original series converges absolutely, and its sum is unaffected by rearranging the order of terms. If the series converges but the absolute-value series diverges, the convergence is conditional. In that case the positive terms and negative terms each sum to infinity, and a rearrangement theorem says the terms can be reordered to produce any desired real sum, or even to diverge. The alternating harmonic series is the standard example of conditional convergence; rearranging it to take two positive terms for each negative term changes its sum from the natural logarithm of two to three halves of that value.

- **Notation:** In an alternating series the signs alternate, and the error after N terms is at most the magnitude of the first omitted term when the magnitudes decrease to zero.
- **Example:** The alternating harmonic series converges to the natural logarithm of two, but the harmonic series of absolute values diverges, so the convergence is conditional.

## [04:57] Worked example: interval of convergence of a shifted power series  
`example` · 240 words · est. 96 s
*Concepts:* power-series, convergence-tests
*Visual equation:* `\sum_{n=1}^\infty \frac{(x-3)^n}{n\,2^n}:\quad R=2,\quad \text{interval } [1,5)`
*Interactive visual:* `InteractiveEquation`

Let us find the interval of convergence of the series where the nth term is x minus three to the n divided by n times two to the n. Apply the ratio test to the absolute values. The ratio of the term with index n plus one to the term with index n simplifies to the absolute value of x minus three divided by two, multiplied by n over n plus one. As n tends to infinity the last factor tends to one, so the ratio limit is the absolute value of x minus three divided by two. The series converges absolutely when this is less than one, which means x lies strictly between one and five, and it diverges when the distance from three exceeds two. Thus the center is three and the radius is two. The ratio test says nothing at the endpoints, so test them separately. At x equals five, the numerator becomes two to the n and cancels the denominator two to the n, leaving the harmonic series, which diverges. At x equals one, the numerator is negative two to the n, so the series becomes the alternating harmonic series, which converges by the alternating series test. Therefore the interval of convergence is from one inclusive to five exclusive. The interactive Taylor equation illustrates the same certification idea for the exponential function: increasing the degree shrinks the error dramatically while the Lagrange bound bounds it rigorously.

- **Example:** The ratio of consecutive terms tends to the absolute value of x minus three divided by two. This is below one when x lies between one and five. At x equals five the series is harmonic and diverges; at x equals one it is the alternating harmonic series and converges conditionally.
- **Notation:** The center is a equals three and the radius is R equals two. The interval of convergence records which endpoints are included after separate substitution.

## [06:33] Taylor coefficients and the Lagrange remainder  
`rigor` · 254 words · est. 102 s
*Concepts:* taylor-series
*Visual equation:* `f(x)=\sum_{n=0}^{N}\frac{f^{(n)}(a)}{n!}(x-a)^n + \frac{f^{(N+1)}(c)}{(N+1)!}(x-a)^{N+1}`

A power series centered at a can be differentiated term by term inside its radius of convergence. If a function equals such a series, differentiating k times kills every term of degree below k, and evaluating at x equals a kills every term of degree above k. Only the coefficient of x minus a to the k survives, multiplied by k factorial. Therefore the kth coefficient must equal the kth derivative of f at a divided by k factorial. This forces the Taylor series. Truncating after degree N gives the Taylor polynomial, and the difference between the function and the polynomial is the remainder. The Lagrange form of the remainder says that if the derivative of order N plus one is continuous on the interval between a and x, then the remainder equals that derivative evaluated at some point c between a and x, times x minus a to the N plus one, divided by N plus one factorial. Although c is unknown, bounding the derivative on the interval gives a guaranteed numerical error. For the exponential function centered at zero, every derivative is the exponential itself, so on the interval up to x the derivative is at most e to the absolute value of x. Hence the error of the degree N polynomial is at most e to the absolute value of x times absolute x to the N plus one divided by N plus one factorial. Increasing N shrinks the factorial denominator faster than any power, so the approximation becomes arbitrarily accurate.

- **Notation:** The Taylor polynomial of degree N matches the value and the first N derivatives of f at the center a. The Lagrange remainder depends on an unknown point c between a and x.
- **Proof:** Differentiating a power series k times and evaluating at the center isolates the kth coefficient as f superscript k of a divided by k factorial.

## [08:14] Why a ratio of one decides nothing  
`misconception` · 191 words · est. 76 s
*Concepts:* convergence-tests, power-series

Two misconceptions recur in this chapter. The first is that a ratio test limit of one proves divergence. In fact, a limit of exactly one is the boundary case where the test is silent. The harmonic series has ratio n over n plus one, which tends to one, and it diverges. The series of one over n squared has ratio n over n plus one squared, which also tends to one, and it converges. Deciding the borderline requires the integral test, a comparison argument, or the alternating series test. The second misconception is that once you know the radius of convergence, both endpoints behave the same way. For a power series, the ratio test compares the distance from the center divided by the radius with one. At either endpoint that quantity equals exactly one, so the ratio test gives no information. Substituting the endpoint into the series produces an ordinary numerical series that may converge absolutely, converge conditionally, or diverge. In our worked example the right endpoint gave the divergent harmonic series while the left endpoint gave the convergent alternating harmonic series. Each endpoint must be tested in its own right.

- **Why does this work?:** The ratio test is inconclusive when the ratio limit equals one, and power series endpoints always sit at that inconclusive value.
- **Example:** The harmonic series has ratio limit one and diverges. The series of one over n squared has ratio limit one and converges. Both are endpoints of power series that need direct testing.

## [09:31] Series in computation, physics, and combinatorics  
`research` · 192 words · est. 77 s
*Concepts:* taylor-series, power-series

Series are central to both pure and applied mathematics. Numerical libraries evaluate the exponential, sine, cosine, and logarithm by first reducing the input to a small interval, then evaluating a polynomial or rational approximation, and finally undoing the reduction. The polynomial is often a minimax or Chebyshev approximation that spreads the error evenly, but Taylor bounds and alternating series bounds provide the certified error analysis. In physics, perturbation theory produces expansions in a small parameter, and many of these expansions are asymptotic rather than convergent: the terms initially decrease in size, then eventually grow factorially. Truncating at the smallest term still gives strikingly accurate predictions, and resummation techniques such as Borel summation and Pade approximants extract finite values from divergent expansions. In combinatorics, generating functions package a sequence of counts as the coefficients of a power series. Singularities of the generating function control the radius of convergence, and the nature of the nearest singularity determines how the coefficients grow, which is the core idea of analytic combinatorics. Convergence acceleration algorithms such as Richardson extrapolation and the Wynn epsilon algorithm exploit the structure of partial sums to extract limits faster than direct summation.

- **applications:** Scientific libraries combine range reduction with polynomial or table approximations to evaluate elementary functions to near machine precision. The error bounds come from Taylor series and minimax approximation theory.
- **Why does this work?:** In physics, perturbation expansions often diverge asymptotically yet remain useful when truncated at the smallest term. Resummation methods such as Borel summation and Pade approximants assign values to divergent series.
- **Example:** For the exponential function, the Lagrange bound e to the absolute value of x times absolute x to the N plus one divided by N plus one factorial guarantees accuracy before any floating-point evaluation is trusted.

## [10:47] Active recall: geometric series and its remainder  
`recall` · 37 words · est. 15 s
*Concepts:* series-and-partial-sums

**Question:** Active recall. For what ratios does the geometric series sum from n equals zero to infinity of a times r to the n converge, what is its sum, and what is the exact remainder after N terms?

*Model answer (revealed after the thinking pause):* It converges exactly when the absolute value of r is less than one, and then its sum is a divided by one minus r. The partial sum through n equals N is a times one minus r to the N plus one divided by one minus r, so the remainder is a times r to the N plus one divided by one minus r.

## [11:02] Answer: a geometric bench mark with an exact tail  
`recall` · 167 words · est. 67 s
*Concepts:* series-and-partial-sums

The geometric series converges precisely when the absolute value of the common ratio r is less than one. Its partial sum through the term with index N is a times one minus r to the N plus one, all divided by one minus r. When the absolute value of r is less than one, r to the N plus one tends to zero, so the partial sums converge to a divided by one minus r. Subtracting the partial sum from the total gives the exact remainder a times r to the N plus one divided by one minus r. If the absolute value of r is at least one, the terms either fail to shrink to zero, as with r equals one or negative one, or grow in magnitude, so the series diverges. This exact remainder formula is the model for error control throughout the chapter: the truncation error is a decaying power multiplied by a fixed factor that becomes large when r is close to one.

## [12:09] Active recall: Taylor remainder and error control  
`recall` · 34 words · est. 14 s
*Concepts:* taylor-series

**Question:** Active recall. State the Lagrange remainder formula for the degree N Taylor polynomial of f centered at a, and explain how it is used to bound the error of an approximation on an interval.

*Model answer (revealed after the thinking pause):* The remainder is the derivative of order N plus one evaluated at some point c between a and x, times x minus a to the N plus one, divided by N plus one factorial. To bound the error, bound the size of that derivative on the interval between a and x and multiply by the distance to the N plus one divided by the factorial.

## [12:23] Answer: one unknown point inside a known bound  
`recall` · 188 words · est. 75 s
*Concepts:* taylor-series

The Lagrange remainder formula says that the difference between f of x and its degree N Taylor polynomial centered at a equals the derivative of order N plus one at some point c between a and x, multiplied by x minus a raised to the power N plus one, divided by N plus one factorial. The point c is not known explicitly, so the formula itself is not a numerical recipe for the error. Instead, one finds an upper bound M for the absolute value of that derivative on the interval between a and x, and obtains the guaranteed bound M times the absolute value of x minus a to the N plus one divided by N plus one factorial. For the exponential function centered at zero, the derivative of every order is the exponential, which is at most e to the absolute value of x on that interval. This gives the explicit bound e to the absolute value of x times absolute x to the N plus one divided by N plus one factorial, a quantity that shrinks faster than any power of x as N grows.

## [13:38] Synthesis: tests, series, and functions  
`synthesis` · 168 words · est. 67 s
*Concepts:* sequences, series-and-partial-sums, convergence-tests, alternating-series, power-series, taylor-series
*Visual equation:* `\sum_{n=0}^{\infty} c_n(x-a)^n,\qquad f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n`

This chapter connected infinite processes to exact analysis. Sequences converge when their tails eventually remain inside every tolerance band, and the monotone convergence theorem guarantees limits for bounded monotone sequences. A series converges when its partial sums converge; convergence forces the terms to vanish, but the harmonic series shows that this necessary condition is far from sufficient. Positive-term series are tested by comparing with integrals, known convergent or divergent series, ratios, or roots. Alternating series whose magnitudes decrease to zero converge, with the first omitted term bounding the error. Absolute convergence is stronger than conditional convergence and protects sums from rearrangement. Power series package coefficients into functions; the ratio or root test produces a radius of convergence, term-by-term calculus works inside that radius, and endpoints require individual tests. Taylor's formula forces the coefficients from derivatives at the center, while the Lagrange remainder converts truncation into an explicit error certificate. In the next chapter, infinite series recede and vectors step forward as we build the geometry of three-dimensional space.

- **Prerequisites:** Before moving on, make sure you can apply the geometric series formula, integral test, comparison tests, ratio and root tests, alternating series bound, power series interval procedure, and Lagrange remainder.
- **Why does this work?:** Convergence tests decide whether an infinite sum has a finite value and how fast it is approached. Power series upgrade these tests into a representation of functions by coefficients, with Taylor's formula choosing the coefficients and the remainder bounding the error.
