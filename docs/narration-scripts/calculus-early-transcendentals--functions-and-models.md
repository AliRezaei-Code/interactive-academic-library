# Functions and Models: Representations, Transformations, and Exponential Inverses

**Book:** `calculus-early-transcendentals`  
**Lecture:** `functions-and-models`  
**Chapter:** `functions-and-models`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 12 · **Words:** 2013 · **Estimated narration time:** 13 min at 150 wpm

> A lecture on Chapter 1 of Calculus: Early Transcendentals, covering the four representations of a function, transformations and composition, the essential function families, exponential growth with base e, inverse functions, and logarithms.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] The vocabulary calculus assumes  
`opening` · 120 words · est. 48 s
*Concepts:* function-representations, essential-functions

Calculus studies functions, their rates of change, and their accumulated totals. This chapter prepares the language every later chapter will use. We begin with four ways to represent a function: words, a table of numbers, a graph, and a formula. We then see how to build new functions by shifting, stretching, reflecting, and composing old ones, and we survey the essential families that appear again and again in models. The second half concentrates on exponential functions, the special base e, growth and decay, inverse functions, and logarithms. By the end you should be able to read a domain from a formula, explain what a composition does, compute a doubling time, and solve an equation with the unknown in an exponent.

- **Why does this work?:** Derivatives and integrals act on functions. Before measuring how a function changes or accumulates, we need to know what its domain is, how its graph encodes its rule, and how new functions are built from old ones.
- **Prerequisites:** You should be comfortable with algebra, exponents, and reading points on a coordinate plane. This chapter builds function vocabulary and the exponential and logarithmic functions from the ground up.

## [00:48] A function as a machine and its four portraits  
`intuition` · 180 words · est. 72 s
*Concepts:* function-representations, function-transformations

Think of a function as a deterministic machine. You feed it an input from its domain, and it produces exactly one output, which belongs to its range. The formula tells you what the machine does, a table lists a few input-output pairs, and the graph draws all of them at once. The vertical line test checks the machine property visually: if a vertical line hits a curve twice, then one input has produced two outputs, so the curve is not the graph of a function. Transformations describe how the graph moves when the formula changes. Adding a number at the end shifts the graph up; subtracting inside the input shifts it right; multiplying the output stretches or flips it vertically. Composition is a different idea: wire the output of one machine into the input of another. The order matters, because the first machine can change the units and the domain that the second machine receives. For example, composing a square root after a linear function requires the linear output to be nonnegative, which restricts the inputs of the whole composition.

- **Notation:** The graph of a function f is the set of all points x comma f of x. The vertical line test says a curve is a function graph when no vertical line meets it twice.
- **Example:** The area of a circle illustrates all four views: the area is pi times the radius squared in words and formula, a table lists areas for chosen radii, and the graph rises ever more steeply as the radius grows.

## [02:00] Domain, composition, symmetry, and inverses  
`rigor` · 207 words · est. 83 s
*Concepts:* function-representations, function-transformations, inverse-functions
*Visual equation:* `(f\circ g)(x)=f(g(x)), \qquad \operatorname{dom}(f\circ g)=\{x\in\operatorname{dom}(g): g(x)\in\operatorname{dom}(f)\}`

Let us make the definitions precise. A function assigns to each input in its domain exactly one output. The natural domain of a formula is the set of real inputs for which the expression is defined, so a denominator restricts the domain where it would vanish and an even root requires a nonnegative radicand. Composition f after g evaluates g first. Its domain is the set of inputs in the domain of g whose output g of x lands in the domain of f. For the general transformation y equals a times f of b times x minus h, plus k, the inner and outer operations act in a predictable order; a negative value of a reflects across the horizontal axis, and a negative b reflects across the vertical axis. A function is even when f of negative x equals f of x, giving symmetry about the vertical axis, and odd when f of negative x equals negative f of x, giving symmetry about the origin. Finally, a function can be inverted only when it is one-to-one. The horizontal line test checks this geometrically. Once a function is one-to-one, its inverse undoes it, and the two graphs mirror each other across the diagonal line y equals x.

- **Notation:** A function is one-to-one when f of a equals f of b always forces a equals b. Its inverse reverses the pairing and has the reflection of the original graph across the line y equals x.
- **Proof:** The graph of the inverse is the reflection across y equals x because the point a comma b lies on the graph of f exactly when the point b comma a lies on the graph of the inverse.

## [03:22] Exponential growth and the inverse logarithm  
`rigor` · 252 words · est. 101 s
*Concepts:* exponential-models, logarithms, inverse-functions
*Visual equation:* `P(t)=P_0 e^{kt}, \qquad t_d=\frac{\ln 2}{k}, \qquad y=b^x \iff x=\log_b y`
*Interactive visual:* `InteractiveEquation`

An exponential function has a constant base and a variable exponent. Its defining feature is that increasing the input by one multiplies the output by the base. In applications we write the exponential model as P of t equals P zero times e raised to k t, where P zero is the starting value and k is the continuous relative growth rate. Compounding interest more and more often drives the familiar formula toward this same expression with base e, approximately 2.71828. The interactive equation illustrates the model. At initial value 500, rate 0.1, and time 10, the value is about 1359.14, a ratio of e, or 2.718, over the starting amount, and the doubling time is about 6.931. Notice that changing the initial value rescales the output but does not change the doubling time. Exponential functions with base greater than one are one-to-one, so each has an inverse. That inverse is the logarithm base b: the statement that y equals b to the x is equivalent to saying x equals log base b of y. For instance, log base two of eight equals three because two cubed is eight. The logarithm law for products follows directly from the exponent law: if x is b to the u and y is b to the v, then x y is b to the u plus v, so the logarithm of the product is u plus v, the sum of the logarithms. Logarithms are defined only for positive inputs, because exponential outputs are always positive.

- **Proof:** To find the doubling time, set P of t equal to two P zero, cancel P zero, take natural logarithms to get k t equals ln two, and divide by k. The initial amount cancels, so doubling time depends only on the rate constant.
- **Notation:** The number e is approximately 2.71828. The natural logarithm, written ln, is the logarithm with base e. Exponents add when values multiply, so logarithms turn products into sums.

## [05:03] A culture that triples every six hours  
`example` · 227 words · est. 91 s
*Concepts:* exponential-models, logarithms
*Visual equation:* `e^{6k}=3 \implies k=\frac{\ln 3}{6}\approx 0.183102, \qquad t_{4\times}=\frac{\ln 4}{k}\approx 7.571\ \text{hours}`

Let us work through a concrete exponential model. A bacterial culture triples every six hours. Write its size as P zero times e raised to k t, with t measured in hours. At t equals six, the model gives P zero times e to the 6 k equals three P zero. Cancel the positive starting value to obtain e to the 6 k equals three. Taking natural logarithms of both sides brings the exponent down: 6 k equals natural log of three, which is about 1.0986. Dividing by six gives k approximately 0.1831 per hour. Now ask when the culture becomes four times its initial size. Solve e to the k t equals four, so k t equals natural log of four and t equals natural log of four divided by 0.1831, about 7.571 hours. There is a neat check: quadrupling means doubling twice, and the doubling time is natural log of two divided by 0.1831, about 3.7856 hours, whose double is indeed about 7.571 hours. One subtlety deserves attention. The rate constant 0.1831 per hour is not the same as the percentage increase over one ordinary hour. Over one hour the multiplicative factor is e to the 0.1831, about 1.2009, so the one-hour increase is about 20.09 percent. Continuous compounding applies growth at every instant, which is why the rate constant and the one-hour percentage differ.

- **Example:** With P zero times e to the 6 k equal to three P zero, dividing leaves e to the 6 k equals three. Taking natural logs gives 6 k equals ln three, so k is about 0.1831 per hour.
- **Why does this work?:** Quadrupling is two doublings. The doubling time is ln two divided by k, about 3.7856 hours, so quadrupling takes about 7.571 hours.

## [06:34] Domains and inverses are not automatic  
`misconception` · 180 words · est. 72 s
*Concepts:* function-representations, inverse-functions, logarithms

Two misconceptions appear often. The first is that the domain of a formula is always all real numbers. It is not. The expression one over x minus one excludes x equals one, the square root of x plus two requires x at least negative two, and a logarithm requires a strictly positive input. The second misconception is that every function has an inverse obtained by swapping x and y. Swapping produces a genuine function only when the original function is one-to-one. The squaring function fails this test on the whole real line, because two squared and negative two squared are both four, so knowing the output four does not recover a unique input. The horizontal line y equals four crosses the parabola twice. If we restrict the domain to nonnegative numbers, the function becomes increasing, hence one-to-one, and its inverse is the square root function. If we restrict to nonpositive numbers, the inverse is negative square root instead. An inverse depends on the chosen domain, and a formula written down casually without checking domain and one-to-one behavior can be misleading.

- **Why does this work?:** A formula is a function only on its natural domain, and swapping x and y yields an inverse only when the original function is one-to-one.
- **Example:** The square function is not one-to-one on the whole real line because both two and negative two map to four. Restricting the domain to nonnegative numbers makes the square root the inverse.

## [07:46] Exponentials, logarithms, and composed models  
`research` · 187 words · est. 75 s
*Concepts:* exponential-models, logarithms, function-transformations

Exponential and logarithmic functions shape quantitative work across the sciences. Populations grow exponentially while resources are plentiful, radioactive samples decay with fixed half-lives, and investments compound exponentially under a constant rate. Many systems begin exponentially and then bend toward a carrying capacity; the logistic model adds a saturation factor to the exponential right-hand side. Logarithmic scales tame enormous ranges: moment magnitude for earthquakes, decibels for sound intensity, pH for acidity, and bits for information all measure multiplicative ratios through logarithms. In statistics, a likelihood is a product of probabilities, so we take its logarithm to turn the product into a sum that is easier to differentiate and less likely to underflow in a computer. In machine learning, neural networks are compositions of simple functions: each layer applies an affine map and then a fixed nonlinearity, and deep networks stack many such layers. The softmax function uses exponentials to turn real scores into positive probabilities, while cross-entropy uses logarithms to measure prediction quality. Invertible networks and normalizing flows take the idea further by composing one-to-one transformations whose inverses are explicit, allowing exact likelihood evaluation for complex probability distributions.

- **AI / research connection:** A neural network is a composition of affine transformations and simple nonlinear functions. Its training loss, often cross-entropy, is built from logarithms of predicted probabilities, and log-sum-exp trickery prevents numerical overflow.
- **Example:** Earthquake magnitude, sound level in decibels, acidity in pH, and information in bits are all logarithmic scales. Equal steps on the scale represent equal multiplicative factors in the underlying quantity.

## [09:01] Active recall: defining a function and its composition  
`recall` · 40 words · est. 16 s
*Concepts:* function-representations, function-transformations

**Question:** Active recall. What conditions must an input satisfy to lie in the domain of the composition f after g, and how do transformations of the form a times f of b times x minus h plus k affect a graph?

*Model answer (revealed after the thinking pause):* An input x must lie in the domain of g, and the output g of x must lie in the domain of f. In the transformation, the value h shifts the graph right by h, the factor b compresses horizontally by one over b with a reflection when b is negative, the factor a stretches vertically by a with a reflection across the horizontal axis when a is negative, and k shifts the graph up by k.

## [09:17] Answer: two domains and a sequence of transformations  
`recall` · 205 words · est. 82 s
*Concepts:* function-transformations

The domain of f after g has two requirements. First, x must be an allowed input for the inner function g. Second, the resulting value g of x must be an allowed input for the outer function f. For example, if f of x is the square root of x minus two and g of x is x plus three, then the composite is the square root of x plus three minus two, which is the square root of x plus one. The inner linear function accepts every real number, while the outer square root requires its input to be at least zero, so x plus one is at least zero, meaning x is at least negative one. For the transformation, read from the inside outward. Replacing x by x minus h shifts the graph to the right by h, not left. Replacing x by b x changes horizontal distances by the factor one over b, and a negative b reflects across the vertical axis. Multiplying the output by a stretches distances vertically by a, and a negative a reflects across the horizontal axis. Finally, adding k to the output shifts the graph upward by k. Order matters because these operations are applied in sequence.

- **Example:** For f of x equal to the square root of x minus two and g of x equal to x plus three, the composition is the square root of x plus one, so its domain is x at least negative one.

## [10:39] Active recall: doubling time and the logarithm laws  
`recall` · 34 words · est. 14 s
*Concepts:* exponential-models, logarithms

**Question:** Active recall. How is the doubling time of an exponential model found from its rate constant, and why does it not depend on the initial value? What is the logarithm base b of y?

*Model answer (revealed after the thinking pause):* Set P zero times e to the k t equal to two P zero. The positive initial value cancels, leaving e to the k t equals two. Taking natural logarithms gives k t equals natural log of two, so the doubling time is natural log of two divided by k, which does not involve P zero. The logarithm base b of y is the exponent x such that b to the x equals y, defined for positive y.

## [10:52] Answer: the initial value cancels, and logs undo exponents  
`recall` · 203 words · est. 81 s
*Concepts:* exponential-models, logarithms

To find the doubling time, solve P zero times e to the k t equals two P zero. Since P zero is positive for a nondegenerate exponential model, dividing both sides by P zero cancels it and leaves e to the k t equals two. Apply the natural logarithm, which is the inverse of the exponential, to get k t equals natural log of two. Dividing by the positive rate constant k gives doubling time equal to natural log of two divided by k. The initial amount never appears in the result, because doubling is a multiplicative condition and both sides scale together when P zero changes. The logarithm base b of a positive number y is defined as the exponent x such that b to the x equals y. It is the inverse of the exponential function with base b, so log base b of b to the x equals x and b raised to log base b of y equals y. From the exponent law that multiplying powers adds exponents, we get the product law of logarithms, and from repeated multiplication we get the power law that the logarithm of x to the r equals r times the logarithm of x.

- **Proof:** The logarithm of a product equals the sum of the logarithms because multiplying powers of the same base adds their exponents. The power law brings an exponent out as a multiplier.

## [12:14] Synthesis: functions as the language of calculus  
`synthesis` · 178 words · est. 71 s
*Concepts:* function-representations, function-transformations, essential-functions, exponential-models, inverse-functions, logarithms
*Visual equation:* `y=a f(b(x-h))+k, \qquad P(t)=P_0e^{kt}, \qquad \log_b(xy)=\log_b x+\log_b y`

Let us bring Chapter 1 together. A function can be represented verbally, numerically, graphically, or algebraically, and the vertical line test reminds us that each input has exactly one output. The natural domain of a formula is determined by denominators, even roots, and logarithms. Transformations summarized by y equals a times f of b times x minus h plus k shift, stretch, and reflect graphs, while composition feeds one function output into another and restricts the domain accordingly. A short catalog of essential functions, from linear and polynomial through rational, trigonometric, exponential, and logarithmic, covers most modeling needs. Exponential behavior is characterized by a constant ratio: P of t equals P zero e to the k t grows or decays at continuous rate k, with doubling time natural log of two over k. The inverse of an exponential is a logarithm, and logarithm laws turn products into sums and powers into multiples. In the next chapter, these functions become the objects of limits and derivatives, and the special base e will reveal why it deserves its central place.

- **Prerequisites:** Before moving on, be able to determine a natural domain, evaluate and compose functions, identify the essential function families, compute a doubling time, and state the definition and product law of logarithms.
- **Why does this work?:** Functions encode rules, transformations build new ones, and exponential and logarithm functions are inverse descriptions of one multiplicative process. Every derivative and integral in later chapters acts on this vocabulary.
