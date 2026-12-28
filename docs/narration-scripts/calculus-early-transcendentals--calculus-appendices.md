# Calculus Appendixes: A Verified Toolkit of Formulas and Identities

**Book:** `calculus-early-transcendentals`  
**Lecture:** `calculus-appendices`  
**Chapter:** `calculus-appendices`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 18 · **Words:** 3518 · **Estimated narration time:** 23 min at 150 wpm

> A lecture covering the appendixes of Stewart, Clegg, and Watson's Calculus: absolute values and inequalities, lines and conics, trigonometric identities, matrix and eigenvalue checks in the CalculatorWorkbench, sigma notation, integration tables derived by parts, and the logarithm defined as an integral.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] A toolbox, not a list of tricks  
`opening` · 153 words · est. 61 s
*Concepts:* absolute-value-inequalities, lines-and-conics, trigonometric-identities

Welcome to the calculus appendixes. Many students treat the back of the book as a list of formulas to memorize for an exam. That is a mistake. A formula sheet is a compressed library of theorems, each with a proof, a domain of validity, and a small set of hypotheses. In this lecture we work through the reference material that supports the whole course: numbers, inequalities, and absolute values; coordinate geometry and second-degree equations; trigonometry; sigma notation; integration tables; and the definition of the natural logarithm as an integral. Along the way we will check matrix and eigenvalue facts in the algebraic workbench, test trigonometric identities at arbitrary angles, derive a table integral by integration by parts, and compare it with a numerical quadrature. The goal is not to replace understanding with lookup. The goal is to know each formula well enough to verify it and to recognize when it does not apply.

- **Notation:** The appendixes collect reference facts: absolute values and intervals, lines and second-degree equations, trigonometry, sigma notation, proofs, the logarithm as an integral, and tables of integrals.
- **Why does this work?:** Each formula is a theorem with hypotheses and a domain. Knowing where it comes from lets you check signs, constants, and exceptional cases instead of trusting a memorized string.

## [01:01] Compressed arguments and hidden conditions  
`intuition` · 183 words · est. 73 s
*Concepts:* integration-tables, trigonometric-identities

Think of a formula sheet the way you think of a compressed file. The information is all there, but it has been packed tightly, and unpacking it requires knowing the format. An entry in an integration table is the answer to a problem someone already solved. The fastest way to unpack it is to differentiate the answer: if the derivative equals the integrand, the entry is correct on the interval where both sides are defined. The fastest way to misuse it is to forget the conditions hidden in the compression. The antiderivative of one over x is the natural logarithm of the absolute value of x plus a constant, because the logarithm is defined only for positive inputs and the absolute value handles negative intervals. The addition formula for sine is not the sum of the separate sines, because rotations do not add that way. An absolute value equation splits into two cases, because two different inputs can have the same distance from the origin. Unpacking every formula means asking what problem it solves, what operation proves it, and where its hypotheses hold.

- **Why does this work?:** A table entry is a solved problem. Checking it by differentiation recovers the proof in one line, while checking the domain catches sign and branch errors.
- **Example:** The antiderivative of one over x is the natural logarithm of the absolute value of x, not the natural logarithm of x, because the logarithm is only defined for positive inputs until the absolute value is added.

## [02:14] Absolute values, intervals, and conic classification  
`rigor` · 279 words · est. 112 s
*Concepts:* absolute-value-inequalities, lines-and-conics
*Visual equation:* `\lvert x-a\rvert<c \iff a-c<x<a+c`

Let us begin with numbers and inequalities. The absolute value of x minus a is the distance from x to a on the real number line. For a positive c, the inequality saying that this distance is less than c is equivalent to saying that x lies between a minus c and a plus c. That is the language of intervals, and it is the same condition that appears in the epsilon and delta definition of a limit after excluding the center. For an equation, the absolute value of u equals c means u equals c or u equals minus c. So the absolute value of two x minus five equals seven splits into two x minus five equals seven, giving x equals six, and two x minus five equals minus seven, giving x equals minus one. Dropping either case loses half the answer. The triangle inequality says the absolute value of a sum is at most the sum of the absolute values, and it is the basic estimate behind error bounds. Also remember that the square root of x squared equals the absolute value of x, never simply x for negative x. Second-degree equations in two variables are classified by completing the square. The equation x squared plus four y squared equals four becomes x squared over four plus y squared over one equals one, an ellipse centered at the origin with semi-axes two and one. The combination B squared minus four A C decides the shape in general: negative for an ellipse, zero for a parabola, positive for a hyperbola. A symmetric matrix built from the quadratic coefficients gives the same test through its determinant and eigenvalues.

- **Notation:** The absolute value of x minus a is the distance between x and a on the number line. The expression B squared minus four A C is the discriminant of the quadratic part of a second-degree equation.
- **Example:** The equation with absolute value of two x minus five equal to seven has two solutions, x equals six and x equals minus one. The conic x squared plus four y squared equals four is an ellipse with semi-axes two and one.

## [04:06] Worked example: completing the square for an ellipse  
`example` · 240 words · est. 96 s
*Concepts:* lines-and-conics, quadratic-forms-and-matrices
*Visual equation:* `4x^2+9y^2-8x+36y+4=0 \iff \frac{(x-1)^2}{9}+\frac{(y+2)^2}{4}=1`

Here is a worked example. Classify the conic given by four x squared plus nine y squared minus eight x plus thirty-six y plus four equals zero. Step one: group the x terms and the y terms, writing four times x squared minus two x plus nine times y squared plus four y plus four equals zero. Step two: complete each square. For x squared minus two x, add one inside the parentheses; for y squared plus four y, add four. Since these additions are multiplied by four and nine, the right side receives four times one plus nine times four minus four, which is thirty-six. We obtain four times x minus one squared plus nine times y plus two squared equals thirty-six. Divide by thirty-six to get x minus one squared over nine plus y plus two squared over four equals one. This is an ellipse centered at the point one comma minus two, with horizontal semi-axis three and vertical semi-axis two. Step three: confirm with the quadratic matrix, which is diagonal with entries four and nine. Its determinant is thirty-six, positive, and both eigenvalues are positive, so the conic is an ellipse aligned with the axes. Step four: check points. At y equals minus two, x equals four or minus two; at x equals one, y equals zero or minus four. Substituting four comma minus two and one comma zero into the original equation gives zero both times.

- **Example:** Group as four times x squared minus two x plus nine times y squared plus four y plus four equals zero. Completing both squares gives four times x minus one squared plus nine times y plus two squared equals thirty-six, so the semi-axes are three and two.
- **Proof:** The quadratic matrix is diagonal with eigenvalues four and nine. Both are positive and the determinant is thirty-six, so the conic is an ellipse with axes along the coordinate directions.

## [05:42] Touring the algebraic workbench  
`example` · 282 words · est. 113 s
*Concepts:* quadratic-forms-and-matrices, trigonometric-identities
*Interactive visual:* `CalculatorWorkbench`

The algebraic workbench makes these checks concrete. It opens on the determinant tab with the two by two matrix whose rows are four comma one and one comma three. The determinant is four times three minus one times one, which is eleven, and the panel prints the cofactor expansion. Switch the size to three by three. The default matrix keeps that block and adds a two in the lower corner, so its determinant is twenty-two. Change entries until the determinant is zero and the note tells you the matrix is singular: its columns are dependent and the map collapses area. On the dot product tab, the default two-dimensional vectors are two comma minus one and one comma four, with dot product minus two. Change the second vector to one comma two and the dot product becomes zero, so the vectors are orthogonal. Test the rotation matrix with columns cosine theta, minus sine theta and sine theta, cosine theta in the determinant tab: the answer is cosine squared theta plus sine squared theta, which equals one. That is the Pythagorean identity doing geometry as area preservation. On the eigenvalues tab, the default two by two symmetric matrix has characteristic polynomial lambda squared minus seven lambda plus eleven, so the eigenvalues are seven plus or minus the square root of five, all divided by two: about 4.618 and 2.382. Because the matrix is symmetric positive definite, the singular values tab reports the same two numbers and the condition number is about 1.939. For a conic, enter the quadratic matrix and read its determinant and eigenvalue signs: same sign means ellipse, opposite signs mean hyperbola, and a zero eigenvalue means a degenerate or parabolic case.

- **Example:** The default 2 by 2 determinant is eleven, and the 3 by 3 default determinant is twenty-two. The default 2 by 2 matrix has eigenvalues about 4.618 and 2.382 and condition number about 1.939.
- **Notation:** For a conic with quadratic coefficients A, B, C, form the matrix with rows A, B over two and B over two, C. Its determinant is A C minus B squared over four.

## [07:34] Trigonometric identities at arbitrary angles  
`rigor` · 229 words · est. 92 s
*Concepts:* trigonometric-identities
*Visual equation:* `\sin(A+B)=\sin A\cos B+\cos A\sin B, \qquad \cos(A+B)=\cos A\cos B-\sin A\sin B`
*Interactive visual:* `InteractiveEquation`

Angles in calculus are measured in radians, where a full turn is two pi radians. On the unit circle, the point at angle theta has coordinates cosine theta and sine theta, so the Pythagorean identity says sine squared theta plus cosine squared theta equals one. The addition formulas turn the sine and cosine of a sum into combinations at the separate angles: sine of A plus B equals sine A cosine B plus cosine A sine B, and cosine of A plus B equals cosine A cosine B minus sine A sine B. Setting B equal to A gives the double-angle formulas, and dividing gives the tangent addition formula whenever its denominator is nonzero. The interactive equation checks these identities numerically. At A equals thirty degrees and B equals forty-five degrees, sine of seventy-five degrees and the mixed expression both read 0.965926, and the Pythagorean sum reads 1.000000. The cosine residual is zero to rounding error. Now set B equal to sixty degrees so that A plus B is ninety degrees. The sine identity still holds with both sides equal to one, but the tangent of A plus B becomes undefined because cosine of ninety degrees is zero and the denominator one minus tangent A times tangent B vanishes. That is the domain caveat in action: an identity is only valid where every expression on both sides is defined.

- **Notation:** Angles are measured in radians in calculus, with a full turn equal to two pi. On the unit circle, a point at angle theta has coordinates cosine theta and sine theta.
- **Example:** At A equals thirty degrees and B equals forty-five degrees, both sides of the sine addition formula equal 0.965926. At A plus B equals ninety degrees, the tangent addition formula has a zero denominator and is undefined.

## [09:06] Sigma notation and telescoping sums  
`rigor` · 194 words · est. 78 s
*Concepts:* sigma-notation
*Visual equation:* `\sum_{k=1}^{n}(2k-1)=\sum_{k=1}^{n}\left(k^2-(k-1)^2\right)=n^2`

Sigma notation compresses long sums. The sum from k equals m to n of a sub k means a sub m plus a sub m plus one, and so on up to a sub n. The index is a dummy variable: replacing k by j changes nothing. Sums are linear, so the sum of a sum is the sum of the sums, and a constant factor pulls outside. The standard power sums are worth knowing: the sum of k from one to n is n times n plus one over two; the sum of k squared is n times n plus one times two n plus one over six; and the sum of k cubed is the square of the first sum. A telescoping sum is even simpler. Since two k minus one equals k squared minus k minus one squared, summing from k equals one to n cancels every intermediate square and leaves n squared minus zero, which is n squared. For n equals ten, the ten odd numbers from one to nineteen add to one hundred. The same telescoping idea, with derivative in place of difference, is the Fundamental Theorem of Calculus.

- **Notation:** The sigma symbol with index k from m to n means add the terms for k equals m through k equals n. The index is a dummy variable, so renaming it changes nothing.
- **Proof:** Write each odd number two k minus one as k squared minus k minus one squared. Summing telescopes: every intermediate square cancels, leaving n squared minus zero.

## [10:24] Deriving a table entry by parts  
`rigor` · 288 words · est. 115 s
*Concepts:* integration-tables
*Visual equation:* `\int e^{ax}\cos(bx)\,dx=\frac{e^{ax}\left(a\cos(bx)+b\sin(bx)\right)}{a^2+b^2}+C`

Every integration table entry can be derived, and the exponential-cosine entry is a perfect example. Let I be the integral of e to the a x cosine b x, and J the integral of e to the a x sine b x. Integrate I by parts with u equal to cosine b x and d v equal to e to the a x d x. Then v is e to the a x over a, and we get I equals e to the a x cosine b x over a plus b over a times J. Now integrate J by parts with u equal to sine b x. This gives J equals e to the a x sine b x over a minus b over a times I. Substitute this expression for J into the first relation. The right side becomes e to the a x cosine b x over a plus b over a squared times e to the a x sine b x minus b squared over a squared times I. Move the I term to the left. The coefficient becomes one plus b squared over a squared, which is a squared plus b squared over a squared. Combine the remaining terms over a squared and multiply both sides by a squared over a squared plus b squared. The result is I equals e to the a x times a cosine b x plus b sine b x, all divided by a squared plus b squared, plus a constant. Replacing a by minus a gives the decaying version used in the widget: e to the minus a x times minus a cosine b x plus b sine b x, all over a squared plus b squared.

- **Proof:** Integrate by parts once on the cosine integral and once on the sine integral, substitute the second relation into the first, and solve the resulting linear equation for the unknown integral.
- **Notation:** The symbols I and J stand for the indefinite integrals of e to the a x times cosine b x and e to the a x times sine b x. The parameter a must be nonzero during the parts steps.

## [12:19] Live check: the table integral and Simpson's rule  
`example` · 167 words · est. 67 s
*Concepts:* integration-tables
*Visual equation:* `\int_0^T e^{-ax}\cos(bx)\,dx=F(T)-F(0), \qquad F(x)=\frac{e^{-ax}\left(-a\cos(bx)+b\sin(bx)\right)}{a^2+b^2}`
*Interactive visual:* `InteractiveEquation`

Now watch the tabulated integral being checked live. The widget has sliders for the decay rate a, the frequency b, and the upper limit T. At the defaults a equals one, b equals one, and T equals two, the denominator a squared plus b squared is two. The boundary value at the upper limit is 0.08969, while the boundary value at the lower limit is minus one half. Subtracting gives 0.58969, and Simpson's rule with two thousand subintervals agrees to rounding error. That lower boundary term is essential: using only the upper value would give 0.08969, a classic mistake. Raise T to five. The upper boundary term becomes tiny and the integral reads 0.49581, approaching one half, which is a divided by a squared plus b squared. Change a to two and b to one: the denominator becomes five and both the table readout and the Simpson readout move together. The widget is not trusting the table blindly; it differentiates and integrates numerically to confirm the entry.

- **Example:** At a equals one, b equals one, T equals two, the formula gives 0.58969. At T equals five the value is 0.49581, approaching one half as the upper boundary term decays.
- **Notation:** The widget evaluates the same definite integral in two independent ways: the closed-form antiderivative from the table, and Simpson's rule with two thousand subintervals.

## [13:26] The logarithm defined as an integral  
`rigor` · 221 words · est. 88 s
*Concepts:* logarithm-as-integral
*Visual equation:* `\ln x=\int_1^x\frac{dt}{t}, \qquad \ln(xy)=\ln x+\ln y`

Appendix G defines the natural logarithm as an integral: natural log of x equals the integral from one to x of d t over t, for positive x. The Fundamental Theorem of Calculus immediately gives the derivative of natural log x as one over x, because the integrand is continuous on the interval from one to x. The product law follows from the same definition. For positive x and y, split the integral from one to x y at x: the integral equals the integral from one to x plus the integral from x to x y. The first piece is natural log x. In the second piece substitute t equals x u, holding x fixed. Then d t equals x d u; when t equals x, u equals one, and when t equals x y, u equals y. The integrand d t over t becomes x d u over x u, which is d u over u. So the second piece equals the integral from one to y of d u over u, which is natural log y. Therefore natural log of x y equals natural log x plus natural log y. This is why the logarithm is so useful: a multiplicative law becomes an additive one, and the whole theory of exponential and logarithmic functions rests on this integral.

- **Proof:** Split the integral from one to x y at x. In the piece from x to x y, substitute t equals x u. The limits become one and y, and d t over t becomes d u over u.
- **Example:** For positive x and y, the substitution t equals x u has x constant, so d t equals x d u and the orientation of the limits is preserved.

## [14:54] Missing cases, missing cross terms, and missing ellipses  
`misconception` · 224 words · est. 90 s
*Concepts:* absolute-value-inequalities, trigonometric-identities, lines-and-conics

Three misconceptions appear again and again. The first is that an absolute value equation has one solution. The equation absolute value of two x minus five equals seven has two: x equals six and x equals minus one. Keeping only the positive branch throws away one solution. The second is that functions distribute over addition. In algebra, a plus b squared equals a squared plus two a b plus b squared, not a squared plus b squared; for a equals two and b equals three, the square of the sum is twenty-five while the sum of squares is thirteen. In trigonometry, sine of A plus B is not sine A plus sine B. At thirty and forty-five degrees, sine of seventy-five degrees is about 0.9659, while sine thirty plus sine forty-five is about 1.2071. The correct formula mixes sines and cosines. The third is that an equation with only squared variables is a circle. The equation x squared plus four y squared equals four is an ellipse with intercepts at plus and minus two on the x axis and plus and minus one on the y axis, not a circle. Equal coefficients on x squared and y squared and no cross term are required for a circle. The workbench determinant and eigenvalues confirm the unequal stretch: the quadratic matrix has eigenvalues one and four.

- **Why does this work?:** Absolute value equations have two branches. Algebraic and trigonometric functions do not distribute over addition. Equal coefficients are needed for a circle.
- **Example:** The equation absolute value of two x minus five equals seven has solutions six and minus one. Sine of seventy-five degrees is about 0.9659, while sine thirty plus sine forty-five is about 1.2071.

## [16:24] From formula sheets to computer algebra and stable numerics  
`research` · 195 words · est. 78 s
*Concepts:* integration-tables, quadratic-forms-and-matrices

These appendix topics are alive in modern computation. Computer algebra systems such as symbolic integrators use table identities, integration by parts, substitution, and decision procedures like the Risch algorithm, which decides whether an elementary antiderivative exists and constructs it when it does. Such systems also track assumptions on parameters and branch cuts, because a formula that is valid for positive x may fail for negative x. Numerical software takes a different route. Adaptive quadrature evaluates definite integrals with controlled error, and range reduction plus compensated arithmetic keeps trigonometric values accurate for large arguments. Floating-point algebra has its own cautionary tales: the quadratic formula suffers catastrophic cancellation when b is large and positive, because subtracting nearly equal numbers loses significant digits. The stable alternative computes the root with the sign of b using two c over minus b minus or plus the square root of b squared minus four a c. The singular values in the workbench measure the condition number of a matrix, which quantifies how much a linear system amplifies small input errors. Condition numbers, stable formulas, and verified quadrature are the applied-mathematics descendants of the appendix checks we have been doing by hand.

- **AI / research connection:** Computer algebra systems decide elementary integrability with the Risch algorithm and track assumptions on parameters and branch cuts. Numerical libraries verify definite integrals with adaptive quadrature and control error.
- **Example:** The naive quadratic formula loses precision when b is large because of cancellation. Evaluating the root with the sign of b through the equivalent formula two c over minus b minus or plus the square root avoids the loss.

## [17:42] Active recall: absolute values, conics, and identities  
`recall` · 31 words · est. 12 s
*Concepts:* absolute-value-inequalities, lines-and-conics, trigonometric-identities

**Question:** Active recall. How do you solve an equation with an absolute value, how do you classify a conic from its second-degree equation, and what are the sine and cosine addition formulas?

*Model answer (revealed after the thinking pause):* For the absolute value of u equals a positive c, split into u equals c and u equals minus c, then check both answers. For a conic Ax squared plus B x y plus C y squared plus other terms equals zero, the sign of B squared minus four A C classifies it: negative ellipse, zero parabola, positive hyperbola, with the quadratic matrix determinant and eigenvalues detecting the same signs. The addition formulas are sine of A plus B equals sine A cosine B plus cosine A sine B, and cosine of A plus B equals cosine A cosine B minus sine A sine B.

## [17:54] Answer: split cases, complete the square, mix sines and cosines  
`recall` · 183 words · est. 73 s
*Concepts:* absolute-value-inequalities, lines-and-conics, trigonometric-identities

To solve the absolute value of u equals c for positive c, write two equations, u equals c and u equals minus c, solve each, and check both in the original expression. For a second-degree equation in two variables, complete the square to put it in standard form, or compute B squared minus four A C: negative means ellipse, zero means parabola, positive means hyperbola. In matrix form, the quadratic part is the symmetric matrix with entries A, B over two, B over two, and C; its determinant is minus the discriminant over four, and the signs of its eigenvalues classify the conic. For circles, the coefficients of x squared and y squared must be equal and the cross term must vanish. The addition formulas are sine of A plus B equals sine A cosine B plus cosine A sine B, and cosine of A plus B equals cosine A cosine B minus sine A sine B. The tangent version is the ratio of tangent A plus tangent B over one minus tangent A tangent B, valid only when the denominator is nonzero.

## [19:07] Active recall: table integrals and the integral logarithm  
`recall` · 38 words · est. 15 s
*Concepts:* integration-tables, logarithm-as-integral

**Question:** Active recall. How is the table entry for e to the a x times cosine b x derived, how should it be checked, and how do you prove the product law for the logarithm from its integral definition?

*Model answer (revealed after the thinking pause):* Integrate by parts twice, once on the cosine integral and once on the sine integral, substitute one relation into the other, and solve for the unknown integral; the result has denominator a squared plus b squared. Check the table entry by differentiating the antiderivative with the product rule, and check a definite integral independently with Simpson's rule. For the logarithm, split the integral from one to x y at x and substitute t equals x u in the second piece; d t over t becomes d u over u and the limits become one and y, giving natural log x plus natural log y.

## [19:22] Answer: integration by parts twice and a substitution  
`recall` · 231 words · est. 92 s
*Concepts:* integration-tables, logarithm-as-integral

Let I be the integral of e to the a x cosine b x and J the integral of e to the a x sine b x. Integrating I by parts gives I equals e to the a x cosine b x over a plus b over a times J. Integrating J by parts gives J equals e to the a x sine b x over a minus b over a times I. Substitute the second into the first, move the I term to the left, and divide by one plus b squared over a squared. The result is e to the a x times a cosine b x plus b sine b x, all over a squared plus b squared, plus a constant. Check it by differentiating the antiderivative, and for a definite integral compare with Simpson's rule or another quadrature. Replacing a by minus a gives the decaying exponential entry. For the logarithm defined as the integral from one to x of d t over t, split the integral from one to x y at x. In the second integral substitute t equals x u, so d t equals x d u and d t over t becomes d u over u, with limits one and y. The second piece is natural log y, the first is natural log x, and their sum is natural log of x y.

## [20:55] Synthesis: verify formulas, respect domains  
`synthesis` · 179 words · est. 72 s
*Concepts:* absolute-value-inequalities, lines-and-conics, trigonometric-identities, sigma-notation, integration-tables, logarithm-as-integral
*Visual equation:* `\lvert u\rvert=c\iff u=\pm c, \qquad \int e^{ax}\cos(bx)\,dx=\frac{e^{ax}\left(a\cos(bx)+b\sin(bx)\right)}{a^2+b^2}+C`

Let us bring the appendixes together. Numbers and inequalities give the language of distance and order; the absolute value equation is solved by splitting into two cases, and the inequality version produces an interval. Coordinate geometry turns second-degree equations into lines and conics; completing the square yields standard forms, while the determinant and eigenvalues of the quadratic matrix classify the conic and the workbench computes them from the entries you type. Trigonometry describes rotations through the unit circle and addition formulas that hold on stated domains, with the tangent formula failing where its denominator vanishes. Sigma notation compresses sums, and telescoping turns the sum of the first n odd numbers into n squared. Integration tables record antiderivatives whose proofs are differentiations; the exponential-cosine entry follows from two integrations by parts, and the widget confirms it against Simpson's rule across slider values. The logarithm defined as an integral gives the derivative one over x and the product law by substitution. In every case the habit is the same: verify the formula, track its domain, and check the numerical special case.

- **Prerequisites:** Before moving on, make sure you can split an absolute value equation into cases, complete the square for a conic, state the addition formulas for sine and cosine, telescope an odd-number sum, and evaluate the exponential-cosine table integral between limits.
- **Why does this work?:** Every formula is a theorem with a proof, a domain, and hypotheses. Differentiation checks antiderivatives, independent quadrature checks definite integrals, and the workbench checks determinants and eigenvalues.

## [22:06] Quick revision: the appendix formulas in words  
`revision` · 201 words · est. 80 s
*Concepts:* absolute-value-inequalities, lines-and-conics, trigonometric-identities, sigma-notation, integration-tables, logarithm-as-integral

A compact recap. The inequality with the absolute value of x minus a less than c gives an interval centered at a with half-width c; an absolute value equation splits into two cases. A second-degree equation is classified by completing the square or by the sign of B squared minus four A C, with the symmetric quadratic matrix giving the same answer through its determinant and eigenvalues. The sine addition formula mixes sine A cosine B plus cosine A sine B, and the cosine addition formula mixes cosine A cosine B minus sine A sine B; the tangent version needs a nonzero denominator. A telescoping sum of k squared minus k minus one squared gives n squared for the odd numbers. The integral of e to the a x cosine b x is e to the a x times a cosine b x plus b sine b x, all over a squared plus b squared, plus a constant, and the decaying version replaces a by minus a. Natural log x is the integral from one to x of d t over t, so its derivative is one over x and its product law follows from a substitution and a split integral.
