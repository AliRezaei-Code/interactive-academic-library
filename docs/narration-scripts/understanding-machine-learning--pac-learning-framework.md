# PAC Learning and the Empirical-Error Framework

**Book:** `understanding-machine-learning`  
**Lecture:** `pac-learning-framework`  
**Chapter:** `pac-learning-framework`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2367 · **Estimated narration time:** 16 min at 150 wpm

> A lecture on the formal learning model of Shalev-Shwartz and Ben-David, Chapter 3: true error versus empirical error, empirical risk minimization, the PAC and agnostic PAC definitions, finite-class sample complexity via the union bound, and the bias-complexity trade-off.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] When does finite data justify confidence?  
`opening` · 126 words · est. 50 s
*Concepts:* pac-learning, empirical-risk-minimization
*Interactive visual:* `InteractiveEquation`

When should we trust a rule that was chosen from finitely many examples? A hypothesis that agrees with every observed label might have memorized the sample, while a hypothesis that ignores the sample might be confidently wrong on the next case. This lecture develops the formal learning model from Chapter 3 of Shalev-Shwartz and Ben-David. We will define the true error that we care about and the empirical error that we can compute. We will introduce empirical risk minimization and the realizability assumption. Then we will state probably approximately correct learning, often abbreviated PAC, and derive the sample size needed by a finite hypothesis class. Finally we will drop realizability, meet the agnostic model, and see how approximation error and estimation error create the bias-complexity trade-off.

## [00:50] True error versus empirical error  
`intuition` · 158 words · est. 63 s
*Concepts:* empirical-error, pac-learning

Let us set up the scenario carefully. There is a domain set of possible objects, a label set such as zero and one, and an unknown probability distribution that generates examples. The learner is allowed to choose from a hypothesis class, which is simply a set of candidate prediction rules. We care about one quantity above all: the true error of a hypothesis, which is the probability that it makes a mistake on a fresh example drawn from the distribution. The learner never sees this number directly. What the learner can compute is the empirical error, the fraction of observed training examples that the hypothesis gets wrong. For any fixed hypothesis, the empirical error is an unbiased estimate of its true error. The subtlety is that empirical risk minimization does not evaluate a fixed hypothesis. It evaluates many hypotheses and picks the one that looks best on this particular sample, and that selection introduces a systematic optimistic bias.

- **Notation:** The domain set is X, the label set is Y, and the unknown distribution is D. A hypothesis class H is a set of candidate functions. The true error is the probability of a mistake on a fresh example, and the empirical error is the fraction of mistakes on the training sample.
- **Example:** If a classifier mislabels one hundred of one thousand fresh examples, its true error is about one tenth. If it mislabels zero of the fifty training examples it saw, its empirical error is zero, but its true error could still be large.

## [01:53] Empirical risk minimization and realizability  
`intuition` · 148 words · est. 59 s
*Concepts:* empirical-risk-minimization, realizability

Empirical risk minimization, or ERM, is the most direct response to data. Given a sample, it outputs a hypothesis from the class that makes the fewest mistakes on that sample. Under the realizability assumption, there is some hypothesis in the class whose true error is exactly zero, meaning the labels come from a member of the class with no noise. Then the minimum possible empirical error is zero, and ERM returns a hypothesis with zero training error. That still does not mean the hypothesis is good. Many hypotheses in the class may agree with all the observed labels and disagree elsewhere. ERM could select one of the inconsistent ones that happens to match the sample, and its true error can be large. Realizability turns the problem into choosing among the hypotheses that remain consistent with the data, and the sample size determines how many such hypotheses can survive.

- **Why does this work?:** Minimizing the average loss over a finite sample is the natural computable proxy for minimizing the unknown true error. Realizability is an extra promise that makes the first analysis clean: some hypothesis in the class makes no true errors, so it also makes no empirical errors.
- **Example:** In a class of halfspaces, every training point can be fitted if the class is rich enough. In a finite class of three to the power n conjunctions over n Boolean variables, the target conjunction is assumed to be one of the candidates.

## [02:52] The PAC definition: accuracy and confidence  
`rigor` · 184 words · est. 74 s
*Concepts:* pac-learning
*Visual equation:* `\mathbb{P}_{S\sim D^m}\big[L_D(A(S)) \le \varepsilon\big] \ge 1-\delta`
*Interactive visual:* `InteractiveEquation`

Here is the formal definition. A hypothesis class H is PAC learnable if there exist a learner A and a sample complexity function, depending on epsilon and delta, such that for every accuracy epsilon between zero and one, every confidence parameter delta between zero and one, every distribution D on the domain, and every target function in the class, if the sample size is at least that sample complexity, then with probability at least one minus delta over the random sample, the true error of the learner's output is at most epsilon. Read the quantifiers in order. The learner is fixed first. Then come all accuracy and confidence parameters, and the sample size may depend on both. The guarantee must hold uniformly over every distribution and every target, not just for one convenient distribution. The parameter epsilon controls accuracy on a fresh example. The parameter delta controls how often an unlucky training sample causes the learner to miss that accuracy target. They are two separate dials and must not be confused. Chapter 3 studies sample complexity and sets computational efficiency aside for later chapters.

- **Notation:** A hypothesis class H is PAC learnable if there exist a learner A and a function m of epsilon and delta such that for every epsilon, delta, distribution D, and target in H, once the sample size m is at least that function, the output of A has true error at most epsilon with probability at least one minus delta.
- **Prerequisites:** Remember that the probability is taken only over the random draw of the training sample. The distribution and the target are fixed when that probability is computed, but the guarantee must hold for every distribution and every target.

## [04:06] The union-bound sample complexity  
`rigor` · 217 words · est. 87 s
*Concepts:* pac-learning, realizability
*Visual equation:* `m \ge \frac{\ln |H| + \ln(1/\delta)}{\varepsilon}`
*Interactive visual:* `InteractiveEquation`

Now let the hypothesis class be finite, with the number of hypotheses denoted by the size of H. Suppose the labels are realizable and the learner runs ERM. What does an unlucky sample look like? It must contain some hypothesis that makes no empirical mistakes and whose true error is larger than epsilon. Fix one such bad hypothesis. Each fresh example is labelled correctly by that hypothesis with probability one minus its true error, which is less than one minus epsilon. Since the examples are independent, the chance that all m examples are labelled correctly is at most one minus epsilon to the m, and that is at most e to the power minus epsilon times m. Now sum this chance over all hypotheses in the class using the union bound. The result is that the failure probability is at most the size of H times e to the power minus epsilon times m. Setting this at most delta, taking natural logarithms, and dividing by epsilon gives the sample complexity: m must be at least the natural logarithm of the size of H plus the natural logarithm of one over delta, all divided by epsilon. Class size enters only logarithmically. Accuracy enters linearly as one over epsilon. Confidence enters logarithmically as the logarithm of one over delta.

- **Proof:** Fix a hypothesis with true error above epsilon. The probability that it makes no mistakes on m independent examples is at most e to the power minus epsilon times m. Sum this bound over all hypotheses in H, and choose m so that the sum is at most delta.
- **Example:** For a class of one thousand hypotheses with epsilon equal to zero point zero five and delta equal to zero point zero five, the bound gives about one hundred ninety eight point zero seven, so one hundred ninety nine samples suffice.

## [05:33] Releasing realizability: the agnostic model  
`rigor` · 213 words · est. 85 s
*Concepts:* agnostic-pac-learning
*Visual equation:* `m \ge \frac{2\ln(2|H|/\delta)}{\varepsilon^2}`

Realizability is a strong promise. It says the true labelling rule is inside the class and the labels are noise-free. In practice we choose a tractable class, and the truth is rarely inside it. The agnostic model drops the promise. Instead of demanding true error at most epsilon, it demands that the learner's true error be at most the best true error achievable inside the class, plus epsilon. The probability of success is still at least one minus delta. For a finite class, the analysis uses Hoeffding's inequality for each fixed hypothesis. The empirical error of a fixed hypothesis is within epsilon over two of its true error with failure probability at most two times e to the power minus m times epsilon squared over two. A union bound over the class multiplies this by the size of the class. Choosing m at least two times the natural logarithm of two times the class size divided by delta, all divided by epsilon squared, makes the total failure probability at most delta. On that high-probability event, the ERM hypothesis beats the best hypothesis in the class by at most epsilon. The price of dropping realizability is a square in epsilon, because we must control sampling noise in both directions for every hypothesis at once.

- **Why does this work?:** Without realizability, even the best hypothesis in the class can make mistakes, and the empirical error of every hypothesis fluctuates around its true error. Union-bounding two-sided deviations requires Hoeffding's inequality and gives a sample size proportional to one over epsilon squared rather than one over epsilon.

## [06:58] Worked example: conjunctions of eight literals  
`example` · 287 words · est. 115 s
*Concepts:* pac-learning, agnostic-pac-learning
*Visual equation:* `|H| = 3^8 = 6561,\qquad m_{\mathrm{real}} = 236,\qquad m_{\mathrm{agn}} = 9983`
*Interactive visual:* `InteractiveEquation`

Let us compute a concrete case. Take eight Boolean input variables and let the hypothesis class consist of all conjunctions of literals, where each variable can appear positively, negatively, or not at all. Each variable gives three independent choices, so the class has three to the eighth power, which equals six thousand five hundred sixty one hypotheses. Suppose we want accuracy epsilon equal to zero point zero five and failure probability delta equal to zero point zero five. The realizable bound needs the natural logarithm of six thousand five hundred sixty one plus the natural logarithm of twenty, divided by zero point zero five. The numerator is about eight point seven nine plus two point nine nine, which is eleven point seven eight. Dividing by zero point zero five gives about two hundred thirty five point seven, so two hundred thirty six samples suffice. Check the rounding: with two hundred thirty six samples, the failure bound is six thousand five hundred sixty one times e to the power minus eleven point eight, which is about zero point zero four nine, just under zero point zero five. With two hundred thirty five samples it would be about zero point zero five two, just over. The difference becomes dramatic when we drop realizability. The agnostic bound requires two times the natural logarithm of two times six thousand five hundred sixty one divided by zero point zero five, divided by zero point zero five squared. That is roughly two times twelve point four eight divided by zero point zero zero two five, which is about nine thousand nine hundred eighty two point two, so nine thousand nine hundred eighty three samples suffice. That is roughly forty two times more data.

- **Example:** Each of eight Boolean variables can appear positively, negatively, or be omitted, so there are three to the eighth power, which is six thousand five hundred sixty one, conjunctions. With epsilon and delta both equal to zero point zero five, the realizable bound gives two hundred thirty six samples. The agnostic bound gives nine thousand nine hundred eighty three samples.

## [08:53] The bias-complexity trade-off  
`rigor` · 208 words · est. 83 s
*Concepts:* bias-complexity-tradeoff
*Visual equation:* `L_D(h_S) = \varepsilon_{\mathrm{app}}(H) + \varepsilon_{\mathrm{est}}(h_S)`

For any hypothesis output by a learner, we can split its true error into two nonnegative pieces. The first is the approximation error, the smallest true error achievable by any hypothesis in the class. It measures how well the class itself matches the unknown process, and no amount of data can reduce it. The second is the estimation error, the gap between the learner's true error and that best achievable true error. It measures the cost of choosing from finitely many noisy observations. For a finite class, our uniform convergence analysis bounds this estimation error with high probability by a term proportional to the square root of the logarithm of the class size divided by the number of samples. Now think of a nested family of classes of increasing size. As the class grows, the approximation error can only decrease, while the estimation error bound can only increase. The sum of the two is the bias-complexity trade-off. In general, the best expected test error occurs at an intermediate class size. This is the theoretical origin of model selection methods such as structural risk minimization and validation-based selection. The word bias here means approximation error, not the statistical bias of an estimator in the bias-variance decomposition of squared loss.

- **Example:** If the class contains only one hypothesis, its approximation error can be large but its estimation error is zero. If the class contains every function, the approximation error is zero, but a memorizer can have true error near one half.
- **Notation:** The approximation error is the smallest true error achieved by any hypothesis in the class. The estimation error is the gap between the learner's true error and that smallest true error.

## [10:16] Zero training error does not imply learning  
`misconception` · 168 words · est. 67 s
*Concepts:* empirical-risk-minimization, bias-complexity-tradeoff

A common misconception says that if empirical risk minimization finds a hypothesis with zero training error, then the learner has succeeded. The memorizer counterexample shows why this is false. Let the domain be infinite and let the hypothesis class contain every possible function to zero and one. Let the labels be independent fair coin flips, unrelated to the inputs. For any finite sample, define a hypothesis that matches every observed label and outputs zero everywhere else. Its empirical error is exactly zero on every sample. Yet on a fresh point, the true label is a fair coin flip while the hypothesis simply predicts zero, so its true error is about one half. The approximation error of this class is zero because it contains the target, but its estimation error is enormous. Zero empirical error is reassuring only when the class is small enough to be pinned down by the sample, or when the class is controlled by a capacity measure such as VC dimension later in the book.

- **Proof:** Take the class of all functions from an infinite domain to zero and one, and let labels be independent fair coin flips. For any sample, the memorizer matches every observed label and guesses zero elsewhere. Its empirical error is zero and its true error is at least one half.

## [11:23] From finite classes to modern generalization bounds  
`research` · 159 words · est. 64 s
*Concepts:* pac-learning, agnostic-pac-learning

The union-bound analysis in this chapter is the first rung of a ladder. For infinite hypothesis classes, counting individual hypotheses fails, but on any sample of m points there are at most two to the m distinct labelings, and the growth function counts how many of them the class can realize. When the VC dimension is finite, Sauer's lemma bounds the growth function by a polynomial in m, which leads to the fundamental theorem of PAC learning in Chapter 6. Rademacher complexity averages over random sign flips and gives sharper, data-dependent bounds that apply to neural networks, kernel machines, and boosting. Distribution-dependent analyses replace the worst-case rate with local complexity measures. Under low-noise or margin conditions, empirical risk minimization can achieve the fast one over epsilon learning rate even without exact realizability, a phenomenon studied by Tsybakov, Massart, Bartlett, and Mendelson. PAC-Bayes bounds and compression bounds provide further routes to generalization guarantees without counting hypotheses one at a time.

- **AI / research connection:** Modern generalization theory replaces the logarithm of the class size with growth functions, VC dimension, Rademacher complexity, or PAC-Bayes divergence terms. These tools bound the generalization gap of neural networks, kernel machines, and ensembles, and they help explain when low-noise conditions allow faster learning rates.

## [12:27] Active recall: realizable versus agnostic PAC  
`recall` · 19 words · est. 8 s
*Concepts:* pac-learning, agnostic-pac-learning

**Question:** Active recall: how do the realizable and agnostic PAC guarantees differ, and what benchmark error does each one use?

*Model answer (revealed after the thinking pause):* In the realizable case, some hypothesis in the class has zero true error, and the learner must output a hypothesis with true error at most epsilon with probability at least one minus delta. In the agnostic case, no zero-error hypothesis is assumed; the learner must come within epsilon of the best true error achievable inside the class, with the same confidence and uniformly over all distributions.

## [12:34] Answer: fixed zero versus the best in class  
`recall` · 136 words · est. 54 s
*Concepts:* pac-learning, agnostic-pac-learning

In the realizable case, the class is assumed to contain a hypothesis whose true error is zero. The PAC definition asks the learner's output to have true error at most epsilon, with probability at least one minus delta, once the sample size is large enough. The proof can use a one-sided union bound because only hypotheses with true error above epsilon matter. In the agnostic case, the class might contain no perfect hypothesis and the labels might be noisy. The definition asks the learner's output to have true error at most the minimum true error over the class, plus epsilon, again with probability at least one minus delta. The proof needs two-sided concentration for every hypothesis in the class, which is why the sample complexity scales as one over epsilon squared instead of one over epsilon.

## [13:29] Active recall: how sample complexity scales  
`recall` · 25 words · est. 10 s
*Concepts:* pac-learning, realizability

**Question:** Active recall: in the finite-class bounds, how does the required sample size depend on class size, epsilon, and delta in the realizable and agnostic cases?

*Model answer (revealed after the thinking pause):* In the realizable case, m is at least the natural logarithm of class size plus the natural logarithm of one over delta, all divided by epsilon. In the agnostic case, m is at least two times the natural logarithm of two times class size divided by delta, all divided by epsilon squared. Class size and delta enter logarithmically; epsilon enters as one over epsilon or one over epsilon squared.

## [13:39] Answer: logarithmic capacity, linear or quadratic accuracy  
`recall` · 145 words · est. 58 s
*Concepts:* pac-learning, realizability

In the realizable case, the union-bound sample complexity is the natural logarithm of the class size plus the natural logarithm of one over delta, divided by epsilon. In the agnostic case, the Hoeffding-plus-union-bound sample complexity is two times the natural logarithm of two times the class size divided by delta, divided by epsilon squared. Look at each dependence. The class size appears only under a logarithm, so multiplying the number of hypotheses by one thousand adds only about six point nine to the numerator. The failure probability delta also appears only under a logarithm, so increasing confidence is cheap. Accuracy epsilon is different: halving the allowed error doubles the sample size in the realizable case, and multiplies it by four in the agnostic case. These bounds are sufficient conditions, not exact characterizations, but they capture the qualitative scaling that drives capacity control and model selection.

## [14:37] Synthesis: the formal learning model in one view  
`synthesis` · 174 words · est. 70 s
*Concepts:* pac-learning, empirical-risk-minimization, realizability, agnostic-pac-learning, bias-complexity-tradeoff
*Visual equation:* `L_D(h_{\mathrm{ERM}}) \le \min_{h\in H} L_D(h) + \varepsilon`

Let us bring the lecture together. The formal learning model separates the unknown true error from the computable empirical error. Empirical risk minimization chooses the hypothesis with the smallest training error, and realizability says some hypothesis in the class has zero true error. PAC learning asks for true error at most epsilon with probability at least one minus delta, uniformly over all distributions and targets in the class. For a finite class, the union bound gives a sample complexity that grows with the logarithm of the class size and with one over epsilon in the realizable case. Releasing realizability gives the agnostic model, where the learner must approach the best true error in the class, and Hoeffding's inequality with a union bound gives a sample complexity proportional to one over epsilon squared. Finally, every learner's true error decomposes into approximation error from restricting the class and estimation error from fitting a finite sample. That decomposition is the bias-complexity trade-off, and it motivates the move to infinite classes and capacity measures in the next chapters.

- **Prerequisites:** Before moving on, make sure you can write the true error, the empirical error, the realizability assumption, the PAC definition, and the agnostic PAC definition from memory, and can outline the union-bound proof of the finite-class sample complexity bound.
