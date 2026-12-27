# Gaussian Process Regression: Weight-Space and Function-Space Views

**Book:** `gaussian-processes-machine-learning`  
**Lecture:** `gp-regression`  
**Chapter:** `gp-regression`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2731 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on Chapter 2 of Rasmussen and Williams: Bayesian linear regression in weight space, the kernel trick, Gaussian processes in function space, the posterior predictive distribution, and marginal-likelihood hyperparameter selection.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Regression with honest uncertainty  
`opening` · 141 words · est. 56 s
*Concepts:* gaussian-process-prior, posterior-predictive
*Interactive visual:* `InteractiveEquation`

Regression asks for a prediction at a new input and for an honest statement of how uncertain that prediction is. Ordinary least squares gives point predictions, but it does not say which predictions to trust when data are sparse, noisy, or far from the training inputs. Gaussian process regression answers these questions with probability. We place a Gaussian process prior over plausible functions, combine it with Gaussian observation noise, and condition on the observed targets. The posterior and the predictive distribution both have closed forms built from matrix inverses and determinants. This lecture follows Chapter 2 of Rasmussen and Williams. We begin in weight space with Bayesian linear regression, move to the kernel view, then to the function-space view and the posterior predictive distribution. We finish with hyperparameter selection by marginal likelihood and a worked example checked in two different ways.

## [00:56] Functions as long Gaussian vectors  
`intuition` · 160 words · est. 64 s
*Concepts:* gaussian-process-prior, covariance-function
*Visual equation:* `f(x) \sim \mathcal{GP}\big(m(x), k(x,x')\big)`

How can a probability distribution live over functions? Think of a function as an extremely long vector whose entries are the function values at every possible input. A Gaussian process says that every finite piece of this vector is jointly Gaussian. You do not need to write down the infinite vector. You only need two functions. The mean function tells you the prior expected value at each input, usually taken to be zero. The covariance function, also called the kernel, tells you how strongly the values at two inputs should resemble each other. A squared exponential kernel says that nearby inputs are highly correlated and distant inputs are nearly independent. The lengthscale controls what nearby means, and the signal variance controls the vertical spread of plausible functions. Drawing samples from the prior gives smooth wiggly curves whose roughness matches the kernel. The kernel is the heart of the model because it encodes all prior beliefs about smoothness, periodicity, and correlation.

- **Notation:** A Gaussian process is a collection of random variables indexed by inputs such that the values at any finite set of inputs are jointly Gaussian. The mean function m gives the prior expected value at each input, and the covariance function k gives the prior covariance between any two inputs.
- **Example:** With a squared exponential kernel, the values at two nearby inputs are strongly correlated, while values at distant inputs are nearly independent. The lengthscale sets what counts as nearby.

## [02:00] Weight-space view: Bayesian linear regression  
`rigor` · 197 words · est. 79 s
*Concepts:* weight-space-view
*Visual equation:* `\mathbf{w}\mid\mathbf{y}\sim\mathcal{N}\big(\sigma_n^{-2}A^{-1}\Phi\mathbf{y},\,A^{-1}\big),\qquad A=\sigma_n^{-2}\Phi\Phi^\top+\Sigma_p^{-1}`

The simplest route to a distribution over functions is a prior over weights. Pick a feature map phi that sends each input to a feature vector, and define the function as f of x equals phi of x dot w. Give the weight vector w a zero-mean Gaussian prior with covariance Sigma p. For training targets y equals Phi transpose w plus Gaussian noise with variance sigma n squared, the likelihood is Gaussian as well. Multiplying prior and likelihood and completing the square gives a Gaussian posterior over the weights. Its precision matrix A is the sum of two pieces: the prior precision Sigma p inverse, and the data precision sigma n inverse squared times Phi Phi transpose. Its mean is sigma n inverse squared times A inverse times Phi y. This additive precision is a clean statement of how prior beliefs and observations trade off. Predictions at a test input phi star dot w are Gaussian, with mean phi star transpose w bar and variance phi star transpose A inverse phi star. A noisy target adds the observation noise variance. The model is exact, but a finite feature map restricts the functions to a finite-dimensional subspace.

- **Notation:** The feature map phi sends an input to a feature vector. The function is f of x equals phi of x dot w, with w having a zero-mean Gaussian prior with covariance Sigma p. The matrix Phi collects the feature vectors of the training inputs as columns.
- **Proof:** Adding the exponent of the Gaussian prior to the exponent of the Gaussian likelihood gives a quadratic form in the weights plus a linear term. Completing the square yields a Gaussian posterior whose precision is prior precision plus data precision.

## [03:19] From weights to kernels  
`rigor` · 212 words · est. 85 s
*Concepts:* covariance-function, weight-space-view
*Visual equation:* `\mu(x_*)=\mathbf{k}_*^\top(K+\sigma_n^2 I)^{-1}\mathbf{y}`

Look closely at the weight-space formulas. The feature map appears only through inner products weighted by the prior covariance. So define the kernel k of x and x prime as phi of x transposed times Sigma p times phi of x prime. This function is symmetric and positive semidefinite, because any quadratic form in a kernel matrix is a squared norm of a linear combination of features. Now rewrite the predictive mean and variance using the kernel matrix K, whose entries are k of x i and x j, and the cross-covariance vector k star, whose entries are k of x star and x i. The push-through identity turns the posterior mean into k star transposed times K plus sigma n squared I inverse times y. The Woodbury identity turns the predictive variance into k of x star and x star minus k star transposed times K plus sigma n squared I inverse times k star. This is the kernel trick in Bayesian form. For a linear kernel we recover Bayesian linear regression. For a squared exponential kernel the implied feature space is infinite-dimensional, yet we only ever invert an n by n matrix. The cost of exact prediction is cubic in the number of training points, and the memory is quadratic.

- **Proof:** Apply the push-through identity to the posterior mean, and the Woodbury identity to the predictive variance. The feature map disappears and only kernel evaluations remain.
- **Example:** For the linear kernel, k of x and x prime equals x dot x prime. For the squared exponential kernel, the feature space is infinite-dimensional, yet the computation still uses only an n by n matrix.

## [04:44] Function-space view and posterior process  
`rigor` · 239 words · est. 96 s
*Concepts:* gaussian-process-prior, covariance-function
*Visual equation:* `\mathbf{y}\mid X,\theta\sim\mathcal{N}\big(m(X),\,K+\sigma_n^2 I\big)`

Now take the function-space view directly. Put a Gaussian process prior with mean m and kernel k on the latent function f. Collect the noise-free function values at the training inputs into a vector f. By the definition of a Gaussian process, f is jointly Gaussian with mean m of X and covariance matrix K. The observed targets y are f plus independent Gaussian noise, so integrating f out gives a marginal likelihood: y given X and the hyperparameters is Gaussian with mean m of X and covariance C equals K plus sigma n squared I. Conditioning on y produces a posterior that is again a Gaussian process. Its posterior mean function is the prior mean plus k of x transposed times C inverse times y minus m of X, where k of x is the vector of kernel values between x and each training input. Its posterior covariance function is k of x and x prime minus k of x transposed times C inverse times k of x prime. The posterior covariance depends on the inputs and the kernel, but not on the observed target values. Notice also that the weight-space model is a special case: every Bayesian linear model with a Gaussian weight prior is a Gaussian process whose kernel is a finite sum of feature outer products. The weight-space view is a Gaussian process of finite rank, and the function-space view generalizes it to infinite rank.

- **Notation:** If the prior mean is zero and the prior covariance of function values is K, then adding independent noise of variance sigma n squared gives the targets a Gaussian distribution with covariance C equals K plus sigma n squared I.
- **Why does this work?:** A linear model with a Gaussian weight prior is a Gaussian process with kernel phi of x transpose Sigma p phi of x prime. Letting the feature dimension grow removes the finite-rank restriction while keeping the same finite-dimensional formulas.

## [06:19] Deriving the posterior predictive distribution  
`rigor` · 261 words · est. 104 s
*Concepts:* posterior-predictive
*Visual equation:* `\mu_*(x_*)=\mathbf{k}_*^\top C^{-1}\mathbf{y},\qquad \sigma_*^2(x_*)=k(x_*,x_*)-\mathbf{k}_*^\top C^{-1}\mathbf{k}_*`
*Interactive visual:* `InteractiveEquation`

Let us derive the predictive distribution step by step. Take a test input x star and let f star be the noise-free function value there. First, the targets y are Gaussian with covariance C equals K plus sigma n squared I. Second, the cross-covariance between the targets y and f star is the vector k star, whose entries are k of x i and x star. The prior variance of f star is k of x star and x star. Therefore the vector formed by stacking y and f star is jointly Gaussian, with covariance matrix built from C, k star, and k of x star and x star. Now use the conditioning formula for jointly Gaussian variables. If a vector a and a scalar b are jointly Gaussian with covariance blocks A, B, and D, then b given a is Gaussian with mean B transposed A inverse a and variance D minus B transposed A inverse B. Substitute a equals y, b equals f star, A equals C, B equals k star, and D equals k of x star and x star. The predictive mean is k star transposed times C inverse times y. The predictive variance is k of x star and x star minus k star transposed times C inverse times k star. For a noisy future target, add sigma n squared to the variance. The predictive mean is a linear combination of kernel sections centered at the training inputs, and the predictive variance depends on the inputs and the kernel but not on the observed target values.

- **Proof:** Write the joint Gaussian of y and the single function value f star. Its covariance matrix has C in the top left, k star in the top right, k star transposed in the bottom left, and k of x star and x star in the bottom right. Apply the standard conditioning formula for a partitioned Gaussian vector.
- **Example:** In the linear kernel example with prior w from normal zero one, data points one comma one and two comma two, and noise variance one, the posterior mean at three is two point five and the latent variance is one point five.

## [08:04] Worked example: a linear-kernel Gaussian process  
`example` · 310 words · est. 124 s
*Concepts:* posterior-predictive, weight-space-view
*Visual equation:* `C=\begin{pmatrix}2&2\\2&5\end{pmatrix},\quad C^{-1}=\frac16\begin{pmatrix}5&-2\\-2&2\end{pmatrix},\quad \mu_*(3)=2.5,\quad \sigma_*^2(3)=1.5`
*Interactive visual:* `InteractiveEquation`

Let us work through a complete numeric example. The prior is f of x equals w times x with w standard normal, so the kernel is x times x prime. We observe y one equals one at x one equals one, and y two equals two at x two equals two, with noise variance one. First build the kernel matrix: K has rows one, two and two, four. Add the noise variance on the diagonal to get C equals the matrix with rows two, two and two, five. Its determinant is ten minus four, which is six. The inverse of a two by two matrix is one over the determinant times the matrix with swapped diagonal entries and negated off-diagonal entries, so C inverse is one sixth times the matrix with rows five, minus two, and minus two, two. Multiply C inverse by the target vector one, two to get alpha equal to one sixth and one third. The cross-covariance vector at x star equals three is three and six. The predictive mean is three times one sixth plus six times one third, which is one half plus two, or two point five. For the variance, first compute C inverse times k star: one sixth times vector fifteen minus twelve and minus six plus twelve, which is the vector one half and one. Then k star transposed times that vector is three times one half plus six times one, which is seven point five. The prior variance at three is nine, so the latent posterior variance is nine minus seven point five, or one point five. A noisy target prediction would have variance two point five. As a check, the weight-space posterior has precision one plus five, mean five sixths, and variance one sixth, so three w has mean two point five and variance one point five. Both views agree.

- **Example:** The kernel is x times x prime, so the kernel matrix is one, two, two, four. Adding noise variance one turns it into two, two, two, five with determinant six. The inverse is one sixth times the matrix five, minus two, minus two, two. Multiplying by the target vector gives weights one sixth and one third.

## [10:08] Hyperparameters and the marginal likelihood  
`rigor` · 221 words · est. 88 s
*Concepts:* marginal-likelihood
*Visual equation:* `\log p(\mathbf{y}\mid X,\theta) = -\tfrac12\mathbf{y}^\top C^{-1}\mathbf{y} - \tfrac12\log|C| - \tfrac{n}{2}\log(2\pi)`

So far we assumed that the kernel parameters and the noise variance are known. In practice they are chosen from the data. The Gaussian process model offers a principled criterion: maximize the marginal likelihood of the observed targets, also called the evidence. Because y is Gaussian with mean m of X and covariance C, its log density is minus one half times y minus m of X transposed times C inverse times y minus m of X, minus one half times the log determinant of C, minus n over two times the log of two pi. The first term is a data fit term. It rewards covariances under which the observed targets look probable. The second term is a complexity penalty. The log determinant of C measures the volume of target vectors that the prior considers plausible. Making the lengthscale longer or the signal variance larger improves the fit but spreads prior mass over more directions, so the log determinant penalty rises unless the data really support the extra flexibility. This automatic trade-off is the Bayesian Occam factor. Differentiating the log marginal likelihood with respect to a hyperparameter gives a tractable expression involving the already computed alpha vector and the derivative of C. Gradient-based optimization is therefore practical, and a single factorization of C supports both the gradient and the predictions.

- **Why does this work?:** The marginal likelihood integrates out the latent function values and evaluates the probability of the observed targets under the prior and noise model. Maximizing it chooses hyperparameters that explain the data without paying for unnecessary complexity, because the log determinant penalizes a prior that spreads probability too thinly.
- **Example:** If the lengthscale is too short, the prior covariance between nearby points is small and the fit term suffers. If the lengthscale is too long or the signal variance too large, the fit improves but the log determinant penalty grows.

## [11:36] Gaussian process does not mean Gaussian data  
`misconception` · 224 words · est. 90 s
*Concepts:* gaussian-process-prior, posterior-predictive

Two misconceptions are common. The first says that Gaussian process regression assumes the observed data are Gaussian random variables, so the histogram of the targets should look bell-shaped. That is not what the assumption means. The Gaussianity is in the prior over latent functions and in the observation noise for the regression model. The observed targets are arbitrary real numbers, and the model assigns them a probability according to the latent function plus independent Gaussian noise. It is true that under these assumptions the marginal distribution of the target vector, for fixed hyperparameters, is multivariate Gaussian, but that is a consequence of the linear Gaussian structure, not a requirement on the shape of the data distribution. When the observation model is non-Gaussian, such as Bernoulli labels in classification, a Gaussian process prior can still be placed over a latent function, and the posterior is then non-Gaussian and is approximated with Laplace methods, expectation propagation, or variational inference. The second misconception expects the model to extrapolate a trend beyond the data. With a stationary kernel such as the squared exponential, all correlations with the training inputs decay to zero far from the data. The posterior mean returns to the prior mean and the variance returns to the prior variance. That behavior is honest, and changing it requires a nonzero mean function or a nonstationary kernel.

- **Proof:** The Gaussian assumption applies to the prior over latent functions and to the observation noise. Observed targets are arbitrary real numbers; the Gaussian likelihood simply assigns them a probability according to the latent function plus noise. Non-Gaussian noise or Bernoulli classification labels keep the Gaussian process prior but require approximate posterior inference.
- **Why does this work?:** It is also wrong to expect a stationary Gaussian process to extrapolate a trend. Far from the data, every kernel correlation tends to zero, so the posterior mean reverts to the prior mean and the variance returns to the prior variance.

## [13:06] Research connections: optimization, kriging, and neural networks  
`research` · 208 words · est. 83 s
*Concepts:* marginal-likelihood, covariance-function

Gaussian process regression appears far beyond this chapter. In Bayesian optimization, it is the default surrogate model for expensive black-box functions. The posterior mean suggests where the objective is likely to be good, while the posterior variance drives exploration through acquisition functions such as expected improvement or upper confidence bounds. The same equations are known as kriging in geostatistics, where the kernel is derived from a spatial covariance model and the posterior mean interpolates measurements. In machine learning, Gaussian processes give calibrated predictive uncertainty and connect to neural networks through infinite-width limits. Neal showed that a single-hidden-layer Bayesian neural network with infinitely many hidden units converges to a Gaussian process, and the neural tangent kernel literature extends this idea to training dynamics. The main practical obstacle is computational cost. Exact inference requires inverting the n by n matrix C, which costs order n cubed time and order n squared memory, so it becomes expensive beyond a few thousand points. Sparse approximations with inducing points, variational objectives, random Fourier features, and structured covariance matrices for grid inputs all aim to preserve the Gaussian process uncertainty decomposition at lower cost. The central idea they approximate is always the same: a prior variance reduced by an information gain from the observations.

- **AI / research connection:** Gaussian processes serve as surrogate models in Bayesian optimization for expensive black-box functions such as hyperparameter tuning and materials design. Stochastic variational inference with inducing points reduces the cubic cost to scale to large datasets, and the correspondence with infinitely wide Bayesian neural networks connects classical kernel theory to modern deep learning.

## [14:29] Active recall: the posterior predictive formulas  
`recall` · 22 words · est. 9 s
*Concepts:* posterior-predictive

**Question:** Active recall: write the Gaussian process posterior predictive mean and latent variance after observing noisy targets, and explain what each symbol means.

*Model answer (revealed after the thinking pause):* With covariance C equal to K plus sigma n squared I, k star holding the kernel values between the test input and the training inputs, the predictive mean is k star transposed times C inverse times y, and the latent predictive variance is k of x star and x star minus k star transposed times C inverse times k star. For a noisy target, add sigma n squared to the variance.

## [14:38] Answer: kernel-weighted data minus an information gain  
`recall` · 165 words · est. 66 s
*Concepts:* posterior-predictive

Let K be the matrix of kernel values between training inputs, let sigma n squared be the observation noise variance, and define C equals K plus sigma n squared identity. Let k star be the vector whose entries are the kernel values between the test input x star and the training inputs, and let y be the vector of observed targets. Then the posterior predictive mean of the latent function value f star is k star transposed times C inverse times y. The posterior predictive variance of f star is k of x star and x star minus k star transposed times C inverse times k star. The first term is the prior variance at the test input, and the subtracted term is the reduction in variance from observing the data. For a new noisy target y star, the mean stays the same and the variance becomes the latent variance plus sigma n squared, because the new observation noise is independent of the latent function.

## [15:44] Active recall: weight-space and function-space views  
`recall` · 24 words · est. 10 s
*Concepts:* weight-space-view, function-space-view

**Question:** Active recall: how is a Bayesian linear regression model with a Gaussian weight prior related to a Gaussian process, and what is the kernel?

*Model answer (revealed after the thinking pause):* The function f of x equals phi of x dot w with a zero-mean Gaussian prior on w with covariance Sigma p is a Gaussian process with mean zero and covariance k of x and x prime equal to phi of x transposed times Sigma p times phi of x prime. Its finite-dimensional covariance matrix has rank at most the feature dimension, and letting the feature space grow gives a general Gaussian process.

## [15:53] Answer: the kernel is the prior covariance of function values  
`recall` · 169 words · est. 68 s
*Concepts:* weight-space-view, function-space-view

Take the linear model f of x equals phi of x dot w with w having a zero-mean Gaussian prior with covariance Sigma p. Any finite set of function values is a linear transformation of the Gaussian vector w, so it is jointly Gaussian. Its mean is zero, and the covariance between f of x and f of x prime is the expectation of phi of x dot w times w transposed phi of x prime, which equals phi of x transposed times Sigma p times phi of x prime. Define that quantity as the kernel k of x and x prime. The model is therefore a Gaussian process whose covariance function is built from finitely many features, so its kernel matrix has rank at most the feature dimension. Rewriting the weight-space predictions with the matrix inversion lemma produces exactly the function-space predictive formulas, while letting the feature dimension grow through a feature expansion can produce kernels such as the squared exponential that no finite feature map can represent.

## [17:01] Synthesis: one model, two views, closed-form uncertainty  
`synthesis` · 178 words · est. 71 s
*Concepts:* gaussian-process-prior, covariance-function, weight-space-view, function-space-view, posterior-predictive, marginal-likelihood
*Visual equation:* `\sigma_*^2(x_*)=k(x_*,x_*)-\mathbf{k}_*^\top(K+\sigma_n^2 I)^{-1}\mathbf{k}_*`

Let us bring the lecture together. Gaussian process regression is one model seen from two directions. In weight space, a Gaussian prior on coefficients combines with a Gaussian likelihood, and the posterior precision is the prior precision plus the data precision. Absorbing the prior covariance into the feature map reveals that predictions depend on the features only through the kernel k of x and x prime, which opens the door to infinite-dimensional feature spaces. In function space, a Gaussian process places a consistent Gaussian distribution on function values. Conditioning the joint Gaussian of the observed targets and a test value gives the predictive mean as a kernel-weighted sum of the targets and the predictive variance as the prior variance minus an information gain. Hyperparameters are chosen by maximizing the log marginal likelihood, which automatically balances data fit against a log determinant complexity penalty. Far from the data the posterior reverts to the prior, and exact computations cost order n cubed. These formulas are the foundation for Bayesian optimization, kriging, kernel methods, and the probabilistic analysis of neural networks.

- **Prerequisites:** Before moving on, make sure you can define a Gaussian process, write the joint Gaussian of targets and a test value, derive the predictive mean and variance by conditioning, and explain why kernels must be positive semidefinite.
