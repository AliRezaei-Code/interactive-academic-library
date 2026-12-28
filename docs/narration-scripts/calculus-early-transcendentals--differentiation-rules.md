# Differentiation Rules: Shortcuts, Chains, and Rates of Change

**Book:** `calculus-early-transcendentals`  
**Lecture:** `differentiation-rules`  
**Chapter:** `differentiation-rules`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 2655 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on Chapter 3 of Calculus: Early Transcendentals, covering the power, product, quotient, trigonometric, and chain rules, implicit and logarithmic differentiation, related rates, exponential growth, linear approximation, and hyperbolic functions.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From limit definitions to working rules  
`opening` · 144 words · est. 58 s
*Concepts:* polynomial-exponential-derivatives, chain-rule

In the previous chapter the derivative was defined as a limit of difference quotients. That definition gives the slope of a tangent and the instantaneous rate of change, but computing every derivative from scratch would be slow. This chapter builds a toolkit of differentiation rules and proves each one from the limit definition. We begin with the power rule and the exponential functions, including the special property that the derivative of e to the x is itself. We then prove the product and quotient rules and differentiate the trigonometric functions. The chain rule for compositions follows, and it becomes the central tool for implicit differentiation, logarithmic differentiation, inverse trigonometric functions, rates of change, related rates, and exponential growth. The chapter closes with linear approximation, differentials, and hyperbolic functions. Each rule comes with hypotheses, and checking those hypotheses is part of using the rule correctly.

- **Why does this work?:** The difference quotient can differentiate any single function, but doing a new limit for every problem is slow. This chapter proves a compact set of rules that differentiate all elementary functions and their combinations.
- **Prerequisites:** You need the definition of the derivative as a limit, the fact that differentiability implies continuity, and solid algebra with polynomials, exponentials, logarithms, and trigonometric functions.

## [00:57] Rules as compressed limit computations  
`intuition` · 170 words · est. 68 s
*Concepts:* polynomial-exponential-derivatives, product-quotient-rules, chain-rule

Each rule is a compressed limit computation. When x changes by a small step h, the function changes by a leading term proportional to h plus smaller corrections. The derivative is that leading coefficient. For a power x to the n, expanding the binomial gives n times x to the n minus one times h as the first-order term, so the power rule drops the exponent by one and multiplies by the old exponent. For a product of two factors, each factor contributes its own change while the other is held fixed, which gives two terms in the product rule. The product of the two small changes is second order and vanishes in the limit. For a composition, a small change in x causes a change in the inner function, and that change causes a change in the outer function. Each stage multiplies the change by its own sensitivity, so the overall derivative is the product of the two derivatives. This gear-like multiplication is the intuition behind the chain rule.

- **Why does this work?:** Expanding a power produces one first-order term in h and higher-order terms that vanish. That first-order term is what the derivative records.
- **Example:** For a rectangle with sides f and g, changing f adds a strip of area g times the change in f, and changing g adds a strip f times the change in g. The tiny corner product is second order, which is why the product rule has two terms.

## [02:05] Power, product, quotient, trigonometric, and exponential rules  
`rigor` · 273 words · est. 109 s
*Concepts:* polynomial-exponential-derivatives, product-quotient-rules, trigonometric-derivatives
*Visual equation:* `(x^n)'=nx^{n-1}, \quad (fg)'=f'g+fg', \quad \left(\frac{f}{g}\right)'=\frac{f'g-fg'}{g^2}, \quad (e^x)'=e^x`

Here are the foundational rules in precise form. A constant has derivative zero. The power rule says the derivative of x to the n is n times x to the n minus one for any constant exponent n where the powers are defined; it covers radicals and reciprocals as well. Differentiation is linear, so polynomials differentiate term by term. The derivative of e to the x is e to the x, and for another positive base b, the derivative of b to the x is b to the x times the natural logarithm of b. The product rule says the derivative of f times g is f prime g plus f g prime. It is proved by adding and subtracting the cross term f of x plus h times g of x in the difference quotient and using the continuity of f. The quotient rule says the derivative of f over g is f prime g minus f g prime, all over g squared, valid where g is nonzero; it follows from the product rule by writing f as g times the quotient. Trigonometric derivatives require radian measure: sine goes to cosine, cosine goes to negative sine, and the quotient rule then gives secant squared for tangent, along with the derivatives of secant, cosecant, and cotangent. A word of caution: the derivative of a product is not the product of the derivatives. For x squared times x cubed, the true derivative is five x to the fourth, while the naive product of derivatives is six x cubed. Only at zero and at x equal to six fifths do the two formulas accidentally agree.

- **Notation:** The product rule adds the derivative of the first factor times the second to the first factor times the derivative of the second. The quotient rule subtracts in the order f prime g minus f g prime and divides by g squared.
- **Proof:** The product rule follows by adding and subtracting f of x plus h times g of x in the difference quotient, splitting into two difference quotients, and using continuity of f. The quotient rule follows from the product rule by writing f equals g times h.
- **Example:** The derivative of three x to the fourth minus five x squared plus seven is twelve x cubed minus ten x. The derivative of sine is cosine, the derivative of cosine is negative sine, and the derivative of tangent is secant squared.

## [03:54] The chain rule in action  
`rigor` · 282 words · est. 113 s
*Concepts:* chain-rule, trigonometric-derivatives
*Visual equation:* `\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x), \qquad \frac{d}{dx}(x^2+1)^3 = 3(x^2+1)^2\cdot 2x = 6x(x^2+1)^2`
*Interactive visual:* `InteractiveEquation`

The chain rule differentiates compositions. In symbols, the derivative of f of g of x is f prime evaluated at g of x, multiplied by g prime of x. Read it as three steps: differentiate the outside function, leave the inside untouched, and multiply by the derivative of the inside. For the fifth power of x squared plus one, the outside is a fifth power and the inside has derivative two x, so the answer is five times x squared plus one to the fourth, times two x. For e to the three x, the derivative is three e to the three x. For sine of x squared, the derivative is cosine of x squared times two x. The interactive widget follows h of x equal to the cube of x squared plus one. It displays the inner value, the outer slope three times the inner value squared, the inner slope two x, and their product. At x equal to one the inner value is two, the outer slope is twelve, the inner slope is two, and the chain rule gives twenty-four. A numerical central difference with step one ten-thousandth also returns twenty-four point zero zero zero zero, which is a useful check that the exact rule is correct. The most common error is to forget the inner derivative, leaving an answer that is off by the factor two x. The chain rule also has an increment proof: write the change in g as g prime times h plus a small error times h, substitute that change into the linear approximation of f at g of x, and divide by h. In the limit both error terms vanish and the product remains.

- **Proof:** Write the increment of g as g prime times h plus a small remainder times h, and the increment of f as f prime times k plus a small remainder times k. Substituting k equal to the increment of g and dividing by h gives the product of the two derivatives in the limit.
- **Example:** For h of x equal to the cube of x squared plus one, the outer slope is three times the inner value squared and the inner slope is two x. At x equal to one, the inner value is two, the outer slope is twelve, the inner slope is two, and their product is twenty-four.

## [05:47] Implicit differentiation on an ellipse  
`example` · 297 words · est. 119 s
*Concepts:* implicit-logarithmic-differentiation, chain-rule
*Visual equation:* `x^2+xy+y^2=7 \implies 2x+y+xy'+2yy'=0 \implies y'=-\frac{2x+y}{x+2y}`

Let us work through implicit differentiation on the curve x squared plus x y plus y squared equals seven, which passes through the point two comma one. The variable y is not given as a formula in x, but near this point the curve still has a tangent slope. Differentiate every term with respect to x. The derivative of x squared is two x. The product x y gives y plus x times y prime, by the product rule. The term y squared gives two y times y prime, by the chain rule applied to y as a function of x. The derivative of the constant seven is zero. So we have two x plus y plus x y prime plus two y y prime equals zero. Collect the terms with y prime on one side: y prime times the quantity x plus two y equals negative the quantity two x plus y. Divide to get y prime equals negative two x plus y, over x plus two y. At the point x equals two and y equals one, the numerator is five and the denominator is four, so the slope is negative five fourths. The tangent line is y minus one equals negative five fourths times x minus two. Multiplying by four gives five x plus four y equals fourteen. Check that the point lies on the curve, since four plus two plus one is seven, and on the line, since ten plus four is fourteen. One must check the denominator as well: if x plus two y is zero, the implicit formula cannot be evaluated and the curve may have a vertical tangent there, much as the circle x squared plus y squared equals twenty-five has a vertical tangent at the point five comma zero.

- **Example:** The curve x squared plus x y plus y squared equals seven passes through the point two comma one. Differentiating term by term gives two x plus y plus x y prime plus two y y prime equals zero, which solves to the slope formula.
- **Why does this work?:** At the point two comma one, the slope is minus five over four. The tangent line is five x plus four y equals fourteen, which passes through the point and has the required slope.

## [07:46] Related rates, exponential growth, and linear approximation  
`rigor` · 334 words · est. 134 s
*Concepts:* rates-growth-related-rates, linear-approximation-hyperbolic, implicit-logarithmic-differentiation
*Visual equation:* `V=\frac{4}{3}\pi r^3 \implies \frac{dV}{dt}=4\pi r^2\frac{dr}{dt}=200\pi \approx 628.319 \ \text{cm}^3/\text{s}`

These rules answer applied rate questions. For a moving object, velocity is the derivative of position and acceleration is the derivative of velocity. For exponential growth or decay, the differential equation y prime equals k y has solutions y zero times e to the k t. The half-life or doubling time is natural log of two divided by the absolute value of k. Related rates problems link several quantities that change with time. Differentiate the linking equation with respect to time, applying the chain rule to each time-dependent quantity, and substitute the instantaneous data. For example, a spherical balloon with volume four thirds pi r cubed has volume rate four pi r squared times the radius rate. If the radius grows at two centimeters per second and the radius is five centimeters, the volume grows at four pi times twenty-five times two, which is two hundred pi, about 628.319 cubic centimeters per second. Linear approximation uses the tangent line to estimate values. At a equals four, the square root function has value two and derivative one quarter, so the linearization is two plus one quarter times x minus four. At x equal to 4.2 it predicts 2.05, while the true square root of 4.2 is about 2.049390, an error of about 0.000610. On the interval from four to 4.2 the second derivative has magnitude at most one thirty-second, so Taylor's theorem bounds the error by one half times one thirty-second times 0.2 squared, which is 0.000625. The observed error sits just inside this bound. The differential d y equals f prime of x times d x gives the same first-order estimate of the change in y. Finally, hyperbolic functions are defined from exponentials: sinh is e to the x minus e to the negative x over two, and cosh is e to the x plus e to the negative x over two. Their derivatives are sinh prime equals cosh and cosh prime equals sinh, and they satisfy cosh squared minus sinh squared equals one.

- **Proof:** When two time-dependent quantities satisfy an equation, differentiate the whole equation with respect to time and apply the chain rule to each quantity. Then substitute the known values at the instant in question.
- **Example:** For a balloon whose radius grows at two centimeters per second, the volume rate at radius five is four pi times twenty-five times two, which is two hundred pi, about 628.319 cubic centimeters per second.
- **Notation:** For square root of x at four, the linear approximation is two plus one quarter times x minus four. At 4.2 it gives 2.05, while the true square root is about 2.049390, an error of roughly 0.000610.

## [10:00] Three rule errors to catch  
`misconception` · 232 words · est. 93 s
*Concepts:* product-quotient-rules, chain-rule, implicit-logarithmic-differentiation

Three errors appear again and again. The first is the naive product rule, differentiating each factor and multiplying the results. For x squared times x cubed, that gives two x times three x squared, which is six x cubed, while the product is x to the fifth and its derivative is five x to the fourth. The product rule requires adding the two partial contributions. The second error is forgetting the inner derivative in the chain rule. The derivative of the fifth power of x squared plus one is ten x times x squared plus one to the fourth, not five times x squared plus one to the fourth. The third error is applying the power rule to a variable exponent. The power rule requires the exponent to be a constant, so it does not differentiate x to the x or two to the x. For x to the x with x positive, take natural logarithms to get natural log of y equals x times natural log of x, differentiate implicitly to get y prime over y equals natural log of x plus one, and multiply by y to obtain x to the x times the quantity natural log of x plus one. A numerical check is a quick defense against all three errors: evaluate the proposed derivative at a point and compare it with a central difference of the original function.

- **Why does this work?:** Each standard rule has a hypothesis and a structure. The product rule has two terms, the chain rule carries the inner derivative, and the power rule needs a constant exponent.
- **Example:** The derivative of x squared times x cubed is five x to the fourth by the product rule, not six x cubed. The derivative of x to the x is x to the x times the quantity natural log of x plus one, not x times x to the x minus one.

## [11:32] Automatic differentiation and sensitivity analysis  
`research` · 194 words · est. 78 s
*Concepts:* chain-rule, implicit-logarithmic-differentiation, rates-growth-related-rates

The chain rule is the operational engine of modern computation. Automatic differentiation treats a computer program as a composition of elementary operations and applies the chain rule at each step, storing intermediate values on a graph. Forward mode carries tangent slopes alongside values and is efficient when there are few inputs. Reverse mode propagates adjoints backward from a scalar output and computes the gradient with respect to every input in time comparable to one forward evaluation. That is the algorithm behind backpropagation in neural networks, including large language models and image generators. Implicit differentiation is also central: implicit layers in machine learning define an output by solving an equation rather than writing an explicit formula, and their gradients require the implicit function theorem. In scientific computing, adjoint methods differentiate through the numerical solution of differential equations by integrating a related linear system backward in time, making optimization over thousands of parameters feasible. Related-rates thinking becomes sensitivity analysis, where an engineer asks how much an output changes when one input changes slightly. Linear approximation with derivative bounds underlies numerical solvers, which replace a nonlinear model by a linear one near the current estimate and iterate.

- **AI / research connection:** Automatic differentiation records a computation graph and applies the chain rule at every node. Reverse mode computes the gradient of a scalar loss with respect to all parameters in time comparable to one forward evaluation, which is why training large neural networks is practical.
- **Example:** Implicit differentiation lets a model define an output through an equation and still compute exact gradients. Adjoint methods differentiate through the numerical solution of differential equations by solving a related equation backward.

## [12:50] Active recall: product rule and chain rule  
`recall` · 39 words · est. 16 s
*Concepts:* product-quotient-rules, chain-rule

**Question:** Active recall. State the product rule, the quotient rule, and the chain rule. Then explain why the derivative of the fifth power of x squared plus one is not simply five times x squared plus one to the fourth.

*Model answer (revealed after the thinking pause):* The product rule says f g prime equals f prime g plus f g prime. The quotient rule says the derivative of f over g equals f prime g minus f g prime, divided by g squared. The chain rule says the derivative of f of g of x equals f prime of g of x times g prime of x. The fifth power is a composition with inner function x squared plus one, whose derivative is two x, so the missing factor two x must multiply the outer derivative, giving ten x times x squared plus one to the fourth.

## [13:06] Answer: two terms, a subtraction, and an inner factor  
`recall` · 220 words · est. 88 s
*Concepts:* product-quotient-rules, chain-rule

The product rule says the derivative of f times g is f prime times g plus f times g prime. Each factor gets a turn at differentiating while the other is held fixed. The quotient rule says the derivative of f over g is f prime g minus f g prime, all over g squared, valid where g is not zero. The order in the numerator matters: the term with the derivative of the denominator carries the minus sign. The chain rule says the derivative of f of g of x is f prime evaluated at g of x, multiplied by g prime of x. For the fifth power of x squared plus one, the outer function is the fifth power, whose derivative is five times its input to the fourth, and the inner function is x squared plus one, whose derivative is two x. Multiplying gives ten x times the quantity x squared plus one to the fourth. The bare outer derivative five times x squared plus one to the fourth omits the rate at which the inner quantity changes, so it is wrong whenever two x is nonzero. For example, at x equal to one the correct derivative is ten times sixteen, which is one hundred sixty, while the incomplete answer gives five times sixteen, which is eighty.

- **Example:** For x squared times sine of x, the product rule gives two x sine of x plus x squared cosine of x.

## [14:34] Active recall: implicit differentiation and exponential growth  
`recall` · 34 words · est. 14 s
*Concepts:* implicit-logarithmic-differentiation, rates-growth-related-rates

**Question:** Active recall. How do you find the slope of a curve defined implicitly by an equation in x and y, and what differential equation describes exponential growth or decay and what is its solution?

*Model answer (revealed after the thinking pause):* Differentiate both sides of the equation with respect to x, treating y as a differentiable function of x and applying the chain rule to every y term, then solve the resulting equation for dy over dx. Exponential growth or decay satisfies y prime equals k y, whose solution is y zero times e to the k t, with doubling time or half-life equal to natural log of two divided by the absolute value of k.

## [14:47] Answer: differentiate through y, and rate proportional to size  
`recall` · 227 words · est. 91 s
*Concepts:* implicit-logarithmic-differentiation, rates-growth-related-rates

For an implicit curve, differentiate both sides of the equation with respect to x. Treat y as a function of x, so every expression involving y is differentiated by the chain rule. For example, the derivative of y squared is two y times y prime, and the derivative of x y is y plus x y prime by the product rule. Then collect all terms containing y prime and solve for it. On the circle x squared plus y squared equals twenty-five, this gives y prime equals negative x over y, provided y is nonzero. For exponential growth or decay, the rate of change is proportional to the current amount: y prime equals k y. The solution is y of t equals y zero times e to the k t, where y zero is the initial amount. For positive k the quantity grows; for negative k it decays. The doubling time or half-life is natural log of two divided by the absolute value of k. To see this, set y of t equal to two y zero for growth, cancel y zero, take natural logarithms, and solve for t. Related rates problems combine implicit differentiation with the chain rule by differentiating a geometric relation with respect to time. For a sphere, volume four thirds pi r cubed gives volume rate four pi r squared times radius rate.

- **Proof:** For y equals y zero times e to the k t, differentiating gives k times y zero times e to the k t, which is k times y. Setting y equal to two y zero and cancelling gives the doubling time.

## [16:18] Synthesis: from rules to rates and approximations  
`synthesis` · 209 words · est. 84 s
*Concepts:* polynomial-exponential-derivatives, product-quotient-rules, trigonometric-derivatives, chain-rule, implicit-logarithmic-differentiation, rates-growth-related-rates, linear-approximation-hyperbolic
*Visual equation:* `\frac{d}{dx}f(g(x))=f'(g(x))g'(x), \qquad y'=ky \implies y=y_0e^{kt}, \qquad L(x)=f(a)+f'(a)(x-a)`

Let us review the architecture of Chapter 3. The derivative begins as a limit, and the power, constant multiple, sum, product, quotient, and trigonometric rules are proved from that limit. The natural exponential is its own derivative, while any other base contributes a factor of the natural logarithm of the base. The chain rule extends all these rules to compositions and is the most widely applicable rule in the chapter. It gives implicit differentiation by treating y as a function of x, enables logarithmic differentiation for variable powers like x to the x, and produces the derivatives of logarithms and inverse trigonometric functions. Those tools solve rate problems: exponential growth and decay satisfy y prime equals k y with solution y zero e to the k t; related rates differentiate geometric relations with respect to time; and linear approximation replaces a curve with its tangent line, with error controlled by the second derivative. Hyperbolic functions, built from exponentials, complete the elementary catalog with derivatives that mirror trigonometric ones without the sign changes. In every problem, check the hypotheses: where denominators are nonzero, where logarithms are defined, and where variables are differentiable. Chapter 4 will use these rules to find extreme values, analyse shapes of graphs, and optimize real systems.

- **Prerequisites:** Before moving on, make sure you can apply the power, product, quotient, trigonometric, and chain rules, differentiate implicitly, solve a related rates problem, and write a linear approximation with an error bound.
- **Why does this work?:** The chain rule unifies compositions and powers every application from implicit curves and exponential growth to automatic differentiation. Each rule rests on the limit definition and carries explicit differentiability hypotheses.
