# Polynomial Curve Fitting and the Probabilistic View of Regression

**Book:** `pattern-recognition-machine-learning`  
**Lecture:** `polynomial-curve-fitting-probability`  
**Chapter:** `polynomial-curve-fitting-probability`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2269 · **Estimated narration time:** 15 min at 150 wpm

> A lecture on Bishop's opening chapter: fitting polynomials by least squares, diagnosing overfitting and regularisation, interpreting squared error as a Gaussian likelihood, and obtaining Bayesian predictive distributions with their two sources of uncertainty.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From a scatter plot to calibrated predictions  
`opening` · 137 words · est. 55 s
*Concepts:* polynomial-regression, bayesian-regression

Pattern recognition begins with a simple question. Given a set of input and target pairs, can we learn a rule that predicts the target for a new input? In this lecture we follow the opening chapter of Bishop's Pattern Recognition and Machine Learning and use polynomial curve fitting as the running example. That example looks modest, but it contains the whole story: a sum-of-squares objective whose solution comes from linear algebra, the tension between fitting the training data and generalising to new data, a probabilistic interpretation in which squared error is a Gaussian likelihood, and a Bayesian treatment that produces predictions with honest uncertainty. By the end you should be able to derive the normal equations, explain why a very flexible model can fail despite perfect training fit, and read the Bayesian predictive variance term by term.

## [00:54] Balancing bias and noise  
`intuition` · 151 words · est. 60 s
*Concepts:* polynomial-regression, overfitting

Think of the data as dots on a scatter plot and the polynomial as a flexible strip of metal laid through them. Squared error builds a square on each vertical gap between dot and strip and adds the areas. Shifting any coefficient moves the strip to balance the pulls from all the points. Now increase the polynomial order. A constant misses the trend, a straight line captures only a linear trend, and a cubic can bend enough to follow a gentle curve. But a polynomial of order nine has ten coefficients and can pass through ten points exactly, noise included. Between the data points the strip must wiggle violently to hit every dot, so its predictions are unstable. The training error keeps falling as the order rises, while error on fresh data traces a U-shape: it falls through useful flexibility, reaches a minimum, then climbs as the model starts fitting noise.

- **Example:** Imagine ten noisy observations of a smooth curve. A straight line misses real curvature. A cubic captures the trend and ignores small wiggles. A ninth-order polynomial can pass through all ten points, but between the points it bends sharply to honor every noise fluctuation, and its predictions on new data are poor.

## [01:55] Normal equations from least squares  
`rigor` · 200 words · est. 80 s
*Concepts:* polynomial-regression
*Visual equation:* `\mathbf{w}_{\mathrm{ML}} = \left(\Phi^{\mathsf{T}}\Phi\right)^{-1}\Phi^{\mathsf{T}}\mathbf{t}`

Let us derive the least-squares solution carefully. The model is a weighted sum of powers of x, from x to the zero up to x to the M, and it is linear in the weights even though it is nonlinear in x. Write the prediction at input x as the inner product of a basis vector phi of x with the weight vector w. The error is one half the sum over observations of the squared difference between prediction and target. Differentiate with respect to one weight: the derivative of one half times a square is the residual times the corresponding basis value. Setting all partial derivatives to zero gives one equation per weight. Collecting the sums into matrices gives Phi transpose Phi times w equals Phi transpose t, where Phi is the design matrix with one row per observation. If Phi has full column rank, required for distinct inputs and enough observations, then Phi transpose Phi is symmetric positive definite and the solution is its inverse times Phi transpose t. Geometrically, the fitted vector is the orthogonal projection of the targets onto the space spanned by the basis functions, so the residual is orthogonal to every column of Phi.

- **Proof:** Write the polynomial as a basis vector phi of x transposed times the weight vector w. Differentiate the sum-of-squares error with respect to each weight, set the gradient to zero, and stack the scalar equations into a matrix system. The design matrix has one row per observation and one column per basis function.
- **Notation:** Phi is the design matrix whose rows are basis vectors evaluated at the inputs. Its transpose times itself is a symmetric matrix of sums of basis products, and its transpose times t is a vector of target-weighted sums.

## [03:15] Taming complexity with a penalty  
`intuition` · 170 words · est. 68 s
*Concepts:* overfitting, regularisation
*Visual equation:* `E_{\lambda}(\mathbf{w}) = E(\mathbf{w}) + \frac{\lambda}{2}\lVert\mathbf{w}\rVert^{2}`
*Interactive visual:* `InteractiveEquation`

Regularisation controls complexity without changing the basis. Add a quadratic penalty on the weight vector, scaled by a coefficient lambda, to the sum-of-squares error. Differentiating the penalty adds lambda times w to the gradient, so the normal equations become Phi transpose Phi plus lambda times the identity, all times w, equals Phi transpose t. When lambda is zero we recover ordinary least squares. When lambda is large, the weights are pulled toward zero and the curve flattens. In statistics this is ridge regression; in neural networks the same penalty is called weight decay. The intercept is often left unpenalised so that the overall level of the data is not dragged toward zero. Regularisation also rescues cases where Phi transpose Phi is singular or nearly singular, because adding a positive lambda on the diagonal makes the matrix positive definite. The penalty is not the only way to control complexity: you can choose the polynomial order, or choose lambda itself, by holding out validation data or by rotating held-out folds in cross-validation.

- **Example:** For the five points in the interactive equation, with lambda equal to zero the ridge fit has slope zero point eight, intercept one point four, and training root-mean-square error about zero point eight five. Raising lambda to ten roughly halves the slope to zero point four and raises the training error to about one point zero two, because the line is being pulled toward the sample mean.

## [04:23] Why squared error is a Gaussian likelihood  
`rigor` · 213 words · est. 85 s
*Concepts:* maximum-likelihood
*Visual equation:* `\ln p(\mathbf{t}\mid\mathbf{w},\sigma^{2}) = -\frac{N}{2}\ln(2\pi\sigma^{2}) - \frac{1}{2\sigma^{2}}\sum_{i=1}^{N}\left(y(x_i,\mathbf{w}) - t_i\right)^{2}`

So far the squared error looked like a convenient choice. Probability theory explains where it comes from. Suppose each observed target equals the true curve at its input plus independent random noise drawn from a Gaussian with mean zero and variance sigma squared. Then the conditional density of a target given its input is a bell curve centred on the model prediction. Independence lets us write the likelihood of the whole dataset as a product of these Gaussian densities. Taking logarithms turns the product into a sum: minus N over two times the log of two pi sigma squared, minus one over two sigma squared times the sum of squared residuals. Only the final term involves the weights. So for any fixed noise variance, maximising the likelihood over the weights is identical to minimising the sum-of-squares error. Differentiating with respect to sigma squared gives the maximum-likelihood variance as the average squared residual, dividing by N rather than N minus two. The plug-in predictive distribution for a new input is then a Gaussian centred on the fitted curve with that constant variance. The probabilistic view also reveals the assumptions: independent errors, constant variance, and Gaussian tails, which make the quadratic loss sensitive to outliers and break down if the model interpolates the data exactly.

- **Notation:** Each target is the curve value plus independent Gaussian noise with mean zero and variance sigma squared. The precision beta is the reciprocal of the variance, one over sigma squared.
- **Why does this work?:** Only the final sum depends on the weight vector. Maximising the log-likelihood over w therefore minimises the sum of squared residuals divided by two sigma squared, which is exactly least squares.

## [05:48] Prior, posterior, and predictive uncertainty  
`rigor` · 221 words · est. 88 s
*Concepts:* bayesian-regression, model-evidence
*Visual equation:* `p(t\mid x,\mathbf{t}) = \mathcal{N}\!\left(t \mid \mathbf{m}_N^{\mathsf{T}}\boldsymbol{\phi}(x),\; \beta^{-1} + \boldsymbol{\phi}(x)^{\mathsf{T}}\mathbf{S}_N\boldsymbol{\phi}(x)\right)`
*Interactive visual:* `InteractiveEquation`

The Bayesian view treats the weights as uncertain quantities. Start with a Gaussian prior centred at zero with precision alpha, which expresses a preference for moderate weights. Multiply by the Gaussian likelihood and normalise to get the posterior, which is again Gaussian because the prior and likelihood are conjugate. Its precision matrix is alpha times the identity plus beta times Phi transpose Phi, where beta is the noise precision, one over sigma squared. Its mean is beta times the posterior covariance times Phi transpose t. Maximising this posterior over the weights gives exactly the ridge solution with lambda equal to alpha divided by beta, so regularisation is a maximum a posteriori estimate under a Gaussian prior. Full Bayesian prediction goes further and integrates over the weights rather than plugging in one estimate. The integral is Gaussian and has a closed form: the predictive mean is the posterior mean curve, and the predictive variance is the observation noise, one over beta, plus a term involving the basis vector and the posterior covariance. That second term is uncertainty about the curve itself. It shrinks as data accumulate and grows when you extrapolate away from the observed inputs. The hyperparameters alpha and beta can be chosen by maximising the marginal likelihood, also called the evidence, which integrates out the weights and penalises needless complexity.

- **Notation:** The prior is a zero-mean Gaussian over weights with precision alpha. The noise precision is beta, the reciprocal of the variance. The posterior precision matrix is alpha times the identity plus beta times Phi transpose Phi, and the posterior mean is beta times the posterior covariance times Phi transpose t.

## [07:16] A line through three points  
`example` · 299 words · est. 120 s
*Concepts:* polynomial-regression, maximum-likelihood, bayesian-regression
*Visual equation:* `\sigma^{2}_{\mathrm{ML}} = \frac{1}{N}\sum_{i=1}^{N}\left(y(x_i,\mathbf{w}_{\mathrm{ML}}) - t_i\right)^{2}`

Let us work a small example by hand. Take three observations: at x equals zero the target is one, at x equals one the target is two, and at x equals two the target is four. Fit a straight line with intercept w zero and slope w one. The sums we need are: N equals three, sum of x equals three, sum of x squared equals five, sum of targets equals seven, and sum of x times target equals zero plus two plus eight, which is ten. The normal equations are three w zero plus three w one equals seven and three w zero plus five w one equals ten. Subtracting the first from the second gives two w one equals three, so w one is one point five. Substituting back gives three w zero equals two point five, so w zero is five sixths, about zero point eight three three. Predictions are five sixths, seven thirds, and twenty-three sixths. The residuals, prediction minus target, are minus one sixth, plus one third, and minus one sixth. They sum to zero, and x-weighted residuals also sum to zero, confirming the normal equations. The sum of squared residuals is one thirty-sixth plus one ninth plus one thirty-sixth, which equals one sixth. Under Gaussian noise, the maximum-likelihood variance is that sum divided by three, one eighteenth, about zero point zero five five six, giving a noise standard deviation of about zero point two three six. At x equals three the fitted mean is sixteen thirds, about five point three three three, and a plug-in ninety-five percent interval runs from roughly four point eight seven to five point eight. But that interval ignores uncertainty in the slope and intercept and extrapolates beyond the observed range, where a full Bayesian predictive distribution would widen.

- **Example:** The points zero one, one two, and two four give sums of inputs three, squared inputs five, targets seven, and cross products ten. The normal equations are three w zero plus three w one equals seven, and three w zero plus five w one equals ten. Subtracting gives two w one equals three.

## [09:16] Zero training error is not success  
`misconception` · 204 words · est. 82 s
*Concepts:* overfitting, regularisation

Here is a common misconception. If a polynomial achieves zero training error, it has discovered the true pattern, and adding parameters always improves the model. Not so. Zero training error means the curve passes through every observed point, including the noise in those points. A ninth-order polynomial fitted to ten points has ten coefficients and can interpolate all ten exactly, yet it oscillates between them and predicts poorly on fresh data. There is an even sharper warning hidden in the likelihood. When residuals are all zero, the Gaussian likelihood is a product of bell curves with full height at the data, and as the noise variance shrinks toward zero those densities grow without bound. Unregularised maximum likelihood therefore has no finite optimum for the noise variance in the interpolating regime. The remedies are the ones we derived: evaluate on data the model has not seen, control effective complexity with regularisation or a prior, and report predictive uncertainty instead of trusting one zero-residual curve. Another edge case is a singular design matrix, for example two observations at the same input with a two-parameter line model. Then the slope is undetermined by the data, and a positive ridge penalty selects the unique solution with slope zero.

- **Why does this work?:** A degree-nine polynomial has ten coefficients and can pass through ten noisy points, making residuals zero. The Gaussian likelihood then grows without bound as the noise variance shrinks to zero, so unregularised maximum likelihood has no finite variance estimate.

## [10:38] From polynomial regression to Gaussian processes  
`research` · 179 words · est. 72 s
*Concepts:* bayesian-regression, model-evidence

The polynomial example scales into modern probabilistic machine learning. Replace the finite basis of powers by a kernel, and the Bayesian linear model becomes a Gaussian process: predictions are still Gaussian, the mean is a weighted combination of observed targets, and the predictive variance grows away from the data. The two variance terms we derived remain conceptually present: irreducible observation noise and epistemic uncertainty about the function. Modern applications rely on both. Bayesian optimization uses predictive uncertainty to decide where to sample next. Active learning queries labels where uncertainty is highest. Scientific emulators attach error bars to surrogate predictions so engineers know when to run the expensive simulation. Calibration studies test whether a claimed ninety-five percent interval really covers the truth about ninety-five percent of the time. When the posterior is not available in closed form, methods such as Laplace approximation, variational inference, Markov chain Monte Carlo, deep ensembles, and conformal prediction approximate or calibrate the same predictive quantity. And the marginal likelihood still serves as a principled objective for setting hyperparameters and comparing models, complementing cross-validation in practice.

- **AI / research connection:** Modern regression systems report predictive uncertainty for scientific emulators, active learning, and Bayesian optimization. Ridge regression, weight decay, and Gaussian priors are three views of the same control on complexity, while calibration checks whether predicted intervals cover the truth at the stated rate.

## [11:49] Active recall: least squares and Gaussian noise  
`recall` · 28 words · est. 11 s
*Concepts:* polynomial-regression, maximum-likelihood

**Question:** Why does maximising a Gaussian likelihood with constant variance give the same weights as minimising a sum-of-squares error, and what does it add to the fit?

*Model answer (revealed after the thinking pause):* The log-likelihood separates into a constant depending on the noise variance and a single term minus one over two sigma squared times the sum of squared residuals. Only that residual term depends on the weights, so maximising the likelihood minimises squared error. The Gaussian model additionally yields a maximum-likelihood noise variance equal to the average squared residual and a predictive distribution around the fitted curve.

## [12:00] Answer: same optimum, plus a noise model  
`recall` · 125 words · est. 50 s
*Concepts:* maximum-likelihood

Write each target as the curve value plus independent Gaussian noise with variance sigma squared. The likelihood is a product of Gaussian densities and its logarithm equals minus N over two times the log of two pi sigma squared, minus one over two sigma squared times the sum of squared residuals. For fixed sigma squared, only the residual sum involves the weights, so maximising the likelihood is least squares. Maximising over sigma squared gives the average squared residual, dividing by N. With the straight-line example on the three points zero one, one two, and two four, the fitted weights are five sixths and three halves, the residual sum is one sixth, and the maximum-likelihood variance is one eighteenth, about zero point zero five five six.

## [12:50] Active recall: Bayesian predictive variance  
`recall` · 39 words · est. 16 s
*Concepts:* bayesian-regression

**Question:** In Bayesian linear regression, what are the two terms in the predictive variance for a new input, and how does each behave as the number of observations grows or as the input moves away from the data?

*Model answer (revealed after the thinking pause):* The predictive variance is the noise variance, one over beta, plus the basis vector transposed times the posterior covariance times the basis vector. The noise term is irreducible and constant. The parameter-uncertainty term shrinks as more observations reduce the posterior covariance, and it grows when the new input moves away from the observed region because the basis vector becomes larger.

## [13:06] Answer: noise plus parameter uncertainty  
`recall` · 129 words · est. 52 s
*Concepts:* bayesian-regression

The Bayesian predictive distribution is Gaussian. Its variance is one over beta, the observation noise variance, plus the basis vector at the new input transposed, times the posterior covariance matrix, times the basis vector. The first term never goes away: new observations do not reduce the randomness of an individual target. The second term reflects uncertainty about where the curve itself lies. Every observation sharpens the posterior covariance, so this term shrinks as data accumulate. Far from the observed inputs the basis vector grows, so the second term grows and the predictive interval widens. In the scalar intercept-only illustration from the interactive equation, the posterior variance is simply one over alpha plus N beta, which clearly shrinks toward zero as N increases, leaving the noise floor one over beta.

## [13:58] Synthesis: one model, three viewpoints  
`synthesis` · 174 words · est. 70 s
*Concepts:* polynomial-regression, overfitting, regularisation, maximum-likelihood, bayesian-regression, model-evidence
*Visual equation:* `E(\mathbf{w}) = \frac{1}{2}\sum_{i=1}^{N}\left(y(x_i,\mathbf{w})-t_i\right)^{2}, \qquad \left(\Phi^{\mathsf{T}}\Phi + \lambda I\right)\mathbf{w} = \Phi^{\mathsf{T}}\mathbf{t}`

Let us bring the lecture together. Polynomial curve fitting starts with a sum-of-squares error whose stationary points satisfy the normal equations, Phi transpose Phi w equals Phi transpose t. Under independent Gaussian noise, maximizing the likelihood gives the same weights and adds a noise variance estimate equal to the average squared residual. Complexity is the central danger: high-order polynomials can interpolate noise, and unregularised maximum likelihood even becomes degenerate when residuals vanish. Adding a quadratic penalty produces ridge regression and restores uniqueness when the design matrix is singular. A Gaussian prior over weights turns that penalty into a maximum a posteriori estimate, and full Bayesian prediction integrates over the posterior to give a Gaussian predictive distribution with noise variance plus parameter uncertainty. The marginal likelihood sets hyperparameters and penalises unnecessary complexity. These ideas extend to Gaussian processes, modern uncertainty quantification, and the rest of the book's treatment of linear models, kernels, and graphical models. Try the interactive equations once more with different sliders and watch how the fit and the two variance terms respond.

- **Prerequisites:** Before moving on, make sure you can derive the normal equations, explain the equivalence of Gaussian maximum likelihood and least squares, and write the Bayesian predictive variance with its noise and parameter terms. Chapter 3 revisits linear models with basis functions and Bayesian regression in greater depth.
