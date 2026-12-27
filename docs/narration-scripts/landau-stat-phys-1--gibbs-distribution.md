# The Gibbs Distribution, Free Energy, and Thermodynamic Perturbation Theory

**Book:** `landau-stat-phys-1`  
**Lecture:** `gibbs-distribution`  
**Chapter:** `gibbs-distribution`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2454 · **Estimated narration time:** 16 min at 150 wpm

> A lecture on Chapter III of Landau and Lifshitz's Statistical Physics, Part 1: deriving the Gibbs weight from bath entropy, normalizing with the partition function, extracting thermodynamics from the free energy, and expanding the free energy for a small perturbation.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] What is the probability of a microstate?  
`opening` · 127 words · est. 51 s
*Concepts:* gibbs-distribution
*Visual equation:* `w_n = \frac{1}{Z}e^{-E_n/kT}`
*Interactive visual:* `InteractiveEquation`

Suppose a small quantum system sits in thermal contact with a large heat bath at temperature T. What is the probability that the system occupies any particular microstate with energy E? The answer is the Gibbs distribution: probability proportional to the exponential of minus E divided by k T. One exponential, one temperature, one normalization constant. In this lecture we derive that weight by counting the microstates of the bath, we show why the logarithm of the normalization constant is the Helmholtz free energy, and we learn how the free energy shifts when a small perturbation is added to the Hamiltonian. Along the way we will compute a two-level defect at room temperature, check the high- and low-temperature limits, and see where the canonical approximation breaks down.

## [00:50] The bath as a thermodynamic tax collector  
`intuition` · 138 words · est. 55 s
*Concepts:* heat-bath, gibbs-distribution
*Visual equation:* `P(E) \propto e^{S_{\text{bath}}(E_0 - E)/k}`

Think of the bath as a thermodynamic tax collector. The combined system of subsystem plus bath is isolated, so every accessible microstate of the whole is equally likely. If the subsystem occupies one specific microstate of energy E, the bath must make do with the remaining energy. Giving up energy E reduces the entropy of the bath by E divided by T, and the number of ways the bath can arrange itself falls exponentially with that entropy loss. So the probability of the subsystem state is proportional to exp minus E over k T. The bath does not care whether the subsystem is an atom, a defect, or a quantum dot. All microscopic details of the bath collapse into its temperature, provided the bath is large enough that its entropy is linear over the small energy changes involved.

- **Notation:** The subsystem is small and the bath is macroscopic. Together they are isolated with total energy E zero. If the subsystem takes energy E, the bath is left with E zero minus E.
- **Example:** The bath entropy decreases by E over T when it gives up energy E. Its number of microstates therefore falls by the factor exp minus E over k T.

## [01:46] Expanding the bath entropy  
`rigor` · 215 words · est. 86 s
*Concepts:* gibbs-distribution, partition-function
*Visual equation:* `w_n = \frac{e^{-E_n/kT}}{Z}, \qquad Z = \sum_n e^{-E_n/kT}`
*Interactive visual:* `InteractiveEquation`

Let us make the counting precise. The number of bath microstates compatible with remaining energy E zero minus E is exponential of the bath entropy at that energy divided by k. Expand the bath entropy in a Taylor series about E zero. The constant term does not depend on the subsystem state and cancels when we normalize. The linear term is minus E times the derivative of entropy with respect to energy, which is one over T by the definition of temperature. The quadratic term is of order E squared divided by k T squared times the bath heat capacity, with a negative sign. Since the heat capacity of a macroscopic bath is proportional to its number of particles, this correction vanishes as the bath grows. What remains is a weight proportional to exp minus E over k T. Normalizing over all microstates gives the Gibbs probability w sub n equals exp minus E sub n over k T divided by Z, where Z is the partition function. For a continuous classical system the sum becomes an integral over phase space, divided by two pi h-bar to the three N power and by N factorial for identical particles. Those factors are what make the classical entropy count states correctly and connect smoothly to quantum mechanics.

- **Proof:** Write the number of bath states at energy E zero minus E as exp of bath entropy over k. Taylor expand the entropy around E zero. The zeroth term is independent of the subsystem state; the first derivative is one over T; the second derivative is minus one over T squared C, where C is the bath heat capacity.
- **Why does this work?:** Because the bath heat capacity grows with its size, the quadratic and higher terms vanish in the thermodynamic limit, leaving only the linear term and the exponential weight.

## [03:12] The partition function and the free energy  
`rigor` · 213 words · est. 85 s
*Concepts:* partition-function, helmholtz-free-energy
*Visual equation:* `F = -kT\ln Z, \qquad S = -\frac{\partial F}{\partial T}, \qquad E = -\frac{\partial\ln Z}{\partial\beta}`
*Interactive visual:* `InteractiveEquation`

The partition function is the central computational object of equilibrium statistical mechanics. It is a sum over microstates, each weighted by exp minus E over k T. At low temperature the ground state dominates; at high temperature many states contribute. Now define the Helmholtz free energy F equals minus k T times the logarithm of Z. With this definition, the probability of a single microstate can be written as exp of F minus E divided by k T. Taking the logarithm and multiplying by minus k w and summing gives the entropy: S equals E minus F divided by T, which rearranges to F equals E minus T S. Every thermodynamic function now comes from derivatives of F. The entropy is minus the derivative of F with respect to temperature at fixed volume and particle number. The mean energy is minus the derivative of the logarithm of Z with respect to beta, or equivalently F minus T times the derivative of F with respect to T. The pressure is minus the derivative of F with respect to volume. And the heat capacity at constant volume equals the energy variance divided by k T squared. These identities hold for any system, quantum or classical, once the spectrum and the density of states are known.

- **Notation:** Z is the sum of Boltzmann weights over all microstates. The Helmholtz free energy is minus k T times the natural logarithm of Z. Beta is one over k T.
- **Why does this work?:** Taking the logarithm turns products into sums, which is why free energies add for independent subsystems. Differentiating with respect to temperature pulls down the energy and recovers entropy and mean energy.

## [04:37] Worked example: a two-level defect at room temperature  
`example` · 234 words · est. 94 s
*Concepts:* gibbs-distribution, partition-function, helmholtz-free-energy
*Visual equation:* `Z = 1 + e^{-\beta\Delta}, \qquad w_2 = \frac{e^{-\beta\Delta}}{1+e^{-\beta\Delta}}`

Let us compute a concrete example. A defect has two non-degenerate states separated by 0.010 electron volts and sits in a bath at 300 kelvin. First compute k T: Boltzmann's constant in electron volts per kelvin is 8.6173 times ten to the minus 5, times 300 gives 0.025852 electron volts. The ratio beta delta, the gap divided by k T, is 0.38682. The Boltzmann factor of the excited state is exp minus 0.38682, which is 0.67922. Adding one gives the partition function Z equals 1.67922. The excited probability is 0.67922 divided by 1.67922, which is 0.40448, and the ground-state probability is 0.59552. The mean energy is the gap times the excited probability, 0.010 times 0.40448 electron volts, or 4.0448 millielectron volts. The free energy is minus k T times the natural logarithm of 1.67922. The logarithm is 0.5184, so F is minus 0.013400 electron volts, or minus 13.40 millielectron volts. Notice that the free energy is negative even though both energy levels are positive, because the entropy term dominates. The entropy follows from F equals E minus T S: S equals E minus F divided by T, which in units of k is 0.6748. The heat capacity over k is beta delta squared times w two times one minus w two, which equals 0.03604. At this temperature the defect is well past the low-temperature freeze-out and has not yet reached the high-temperature saturation regime.

- **Example:** With a gap of 0.01 electron volts at 300 kelvin, k T equals 0.025852 electron volts, so beta delta equals 0.3868. Z is 1.6792, the excited probability is 0.4045, the mean energy is 4.045 millielectron volts, and the free energy is minus 13.40 millielectron volts.
- **Notation:** For two non-degenerate levels at zero and delta, the partition function is one plus exp minus beta delta. The excited probability is exp minus beta delta over Z.

## [06:10] Thermodynamic perturbation theory  
`rigor` · 234 words · est. 94 s
*Concepts:* thermodynamic-perturbation
*Visual equation:* `F = F_0 + \lambda\langle V\rangle_0 - \frac{\lambda^2}{2kT}\left(\langle V^2\rangle_0 - \langle V\rangle_0^2\right) + O(\lambda^3)`
*Interactive visual:* `InteractiveEquation`

Now add a small perturbation to a Hamiltonian we can solve: H equals H zero plus lambda V. The partition function is the trace of exp minus beta times H zero plus lambda V. Factor out Z zero and combine the exponentials into an unperturbed thermal average of exp minus beta lambda V. Expand the exponential to second order in lambda. Its average is one minus beta lambda times the unperturbed mean of V plus beta squared lambda squared over two times the unperturbed mean of V squared. Next take the logarithm. The logarithm of one plus u is u minus u squared over two. The u squared piece contributes minus beta squared lambda squared over two times the mean of V squared, which turns the second moment into the variance. Finally multiply by minus k T. The result is F equals F zero plus lambda times the thermal average of V in the unperturbed ensemble, minus lambda squared over two k T times the variance of V, plus terms of order lambda cubed. Two features are essential. The first-order shift is a thermal average, not a ground-state expectation, unless the temperature is zero. The second-order shift is negative and proportional to the connected fluctuation of the perturbation. If V were a constant, the variance would vanish and the free energy would simply shift by that constant with no second-order term, as it must.

- **Proof:** Write Z of lambda as Z zero times the unperturbed thermal average of exp minus beta lambda V. Expand the exponential to second order and then expand its logarithm. The logarithm converts the second moment into the variance.
- **Notation:** The subscript zero denotes averages in the unperturbed Gibbs ensemble. The perturbation is lambda times V. In Landau's units with k equal to one, the factor one over two k T becomes one over two T.

## [07:44] Checking the expansion on a shifted level  
`example` · 227 words · est. 91 s
*Concepts:* thermodynamic-perturbation
*Visual equation:* `F_2 = -\frac{\delta^2 p_2(1-p_2)}{2kT}`

Let us test the formula on the two-level system. Set the unperturbed gap to 0.050 electron volts at 300 kelvin, so beta delta is 1.9341. Then the excited-state probability is one divided by one plus exp 1.9341, which is 0.12630. The perturbation raises only the excited level by delta equal to 0.010 electron volts. Its unperturbed mean is delta times p two, which is 0.001263 electron volts, or 1.263 millielectron volts. Its variance is delta squared times p two times one minus p two. The product p two times one minus p two is 0.11035, and delta squared is ten to the minus 4 electron volts squared, giving a variance of 1.1035 times ten to the minus 5 electron volts squared. Divide by twice k T, which is 0.051704 electron volts, and the second-order coefficient is minus 2.134 times ten to the minus 4 electron volts, or minus 0.2134 millielectron volts. The exact free energy of the shifted system is minus 2.4213 millielectron volts, while the unperturbed free energy is minus 3.4905. The exact shift is 1.0692 millielectron volts. The second-order series gives 1.2630 minus 0.2134, which is 1.0496 millielectron volts, missing the exact shift by about 0.020 millielectron volts. The remaining error is small here because beta times delta is 0.387, comfortably below one. Increase the perturbation to 0.04 electron volts and the error grows quickly.

- **Example:** Take a gap of 0.05 electron volts at 300 kelvin and raise the excited level by 0.01 electron volts. The unperturbed excited probability is 0.1263. The first-order shift is plus 1.263 millielectron volts and the second-order shift is minus 0.2134 millielectron volts.
- **Why does this work?:** The perturbation takes value delta on the excited level and zero on the ground level, so its variance is delta squared times the excited probability times one minus that probability.

## [09:15] Weights, probabilities, and degeneracy  
`misconception` · 189 words · est. 76 s
*Concepts:* gibbs-distribution, partition-function

A common misconception says that the Boltzmann weight exp minus E over k T is itself the probability of a microstate, so the ground state is always the most probable macrostate. Two corrections are needed. First, the weight is not normalized. Probabilities need the partition function Z in the denominator. With the ground-state energy set to zero, Z is at least one and can be astronomically large, which is why the free energy minus k T log Z can be negative even though every energy is non-negative. Second, the probability of a macroscopic level includes its degeneracy, the number of microstates with that energy. A higher-energy level with a large degeneracy can outweigh a lower-energy level by far. Suppose an excited level has degeneracy one hundred and the ground level degeneracy one, with a gap of 0.01 electron volts at 300 kelvin. The ratio of macrostate weights is one hundred times exp minus 0.3868, about 67.9. The excited macrostate therefore has probability 67.9 over 68.9, roughly 98.5 percent, despite lying higher in energy. Entropy and energy compete, and the free energy is the bookkeeping device that decides the winner.

- **Why does this work?:** The Boltzmann factor is an unnormalized weight, and a macrostate probability includes its degeneracy. A higher-energy macrostate with many microstates can dominate a lower-energy one with few.
- **Example:** If the excited level has degeneracy 100 and the ground level degeneracy one, with a 0.01 electron volt gap at 300 kelvin, the ratio of their weights is 100 times exp minus 0.3868, which is about 67.9. The excited macrostate has probability 67.9 over 68.9, about 0.985.

## [10:30] From bath counting to simulation and inference  
`research` · 207 words · est. 83 s
*Concepts:* helmholtz-free-energy, thermodynamic-perturbation
*Visual equation:* `\langle e^{-\beta W}\rangle = e^{-\beta\Delta F}`

The Gibbs distribution is not only a chapter of theory; it is the engine of computational statistical mechanics and machine learning. In molecular simulation, free-energy differences between two molecules are computed by slowly turning on a perturbation that morphs one into the other. The exponential average of the perturbation energy, known as Zwanzig free-energy perturbation, is exactly the identity Z of lambda equals Z zero times the unperturbed average of exp minus beta lambda V. Across a finite-time switch, the Jarzynski equality states that the average of exp minus beta times the work equals exp minus beta times the free-energy difference. The second-order cumulant expansion we derived is the small-fluctuation approximation to both formulas. In machine learning, variational inference approximates an intractable probability distribution by minimizing a variational free energy: the average energy under an approximate distribution minus temperature times its entropy. That objective is the negative of the evidence lower bound, and Boltzmann machines define learning models whose equilibrium probabilities are Gibbs distributions. In quantum information, researchers ask how to prepare Gibbs states using shallow quantum circuits and how finite thermal baths constrain which operations are possible. The exponential weight derived from a macroscopic bath reappears as a variational principle, an algorithm, and a resource theory.

- **AI / research connection:** Variational inference in machine learning minimizes a free energy, average energy minus temperature times entropy, which is the negative of the evidence lower bound. Boltzmann machines use the same Gibbs weights as their equilibrium distribution.
- **Why does this work?:** Zwanzig free-energy perturbation and the Jarzynski equality relate equilibrium free-energy differences to exponential averages of work or perturbation energy, turning the cumulant expansion into a practical simulation algorithm.

## [11:53] Active recall: deriving the Gibbs weight  
`recall` · 27 words · est. 11 s
*Concepts:* gibbs-distribution, heat-bath

**Question:** How does expanding the entropy of a macroscopic bath produce the Gibbs factor exp minus E over k T, and why do higher-order terms vanish?

*Model answer (revealed after the thinking pause):* The probability of a subsystem state is proportional to the number of bath states at energy E zero minus E, which is exp of the bath entropy over k. Expanding the bath entropy gives a constant plus minus E times one over T plus a quadratic term proportional to minus E squared over k T squared C bath, where C bath is the heat capacity of the bath. Because C bath grows with the size of the bath, the quadratic and higher terms vanish in the thermodynamic limit, leaving exp minus E over k T.

## [12:04] Answer: bath entropy is linear in exchanged energy  
`recall` · 130 words · est. 52 s
*Concepts:* gibbs-distribution, heat-bath

When the subsystem occupies a specific microstate of energy E, the bath has remaining energy E zero minus E. The number of compatible bath microstates is exponential of the bath entropy divided by k. Expand that entropy about E zero. The constant term is the same for every subsystem state and drops out on normalization. The linear term is minus E times the derivative of entropy with respect to energy, which is one over T. The quadratic term is of order E squared divided by k T squared times the heat capacity of the bath. Since the bath is macroscopic, its heat capacity is huge, so the quadratic term vanishes and the exponential weight is exp minus E over k T, up to a constant that normalization absorbs into Z.

## [12:56] Active recall: free energy and perturbation theory  
`recall` · 28 words · est. 11 s
*Concepts:* helmholtz-free-energy, thermodynamic-perturbation

**Question:** State the definition of the free energy F in terms of the partition function and the first two terms of the free-energy expansion for H equals H zero plus lambda V.

*Model answer (revealed after the thinking pause):* The free energy is F equals minus k T times the natural logarithm of Z. To second order, F equals F zero plus lambda times the thermal average of V in the unperturbed ensemble minus lambda squared over two k T times the variance of V in that ensemble. The first-order term is a thermal expectation, not a ground-state expectation, and the second-order term is negative and proportional to the connected fluctuation.

## [13:07] Answer: logarithm of Z and the variance term  
`recall` · 147 words · est. 59 s
*Concepts:* helmholtz-free-energy, thermodynamic-perturbation

The Helmholtz free energy is F equals minus k T ln Z, where Z is the sum over microstates of exp minus E sub n over k T. It satisfies F equals E minus T S, and its temperature derivative gives minus S. For H equals H zero plus lambda V, write Z equals Z zero times the unperturbed average of exp minus beta lambda V. Expanding the exponential and then its logarithm gives ln Z over Z zero equals minus beta lambda mean V plus beta squared lambda squared over two times the variance of V, with both averages taken in the unperturbed Gibbs state. Multiplying by minus k T gives F equals F zero plus lambda mean V minus lambda squared over two k T times the variance of V, plus order lambda cubed. The variance makes the second-order term vanish for a constant perturbation.

## [14:06] Synthesis: from microstates to thermodynamics  
`synthesis` · 190 words · est. 76 s
*Concepts:* gibbs-distribution, partition-function, helmholtz-free-energy, thermodynamic-perturbation
*Visual equation:* `F = -kT\ln Z, \qquad w_n = e^{(F-E_n)/kT}`

Let us bring the lecture together. A small system in a macroscopic bath obeys the Gibbs distribution, with microstate probability proportional to exp minus E over k T. The normalization sum is the partition function Z, and the Helmholtz free energy is minus k T ln Z. Writing the probability as exp of F minus E over k T makes the entropy calculation a one-line identity: F equals E minus T S. Derivatives of F yield entropy, mean energy, pressure, and heat capacity, while the two-level system shows the Schottky heat-capacity peak and the approach to equal populations at high temperature. When a small perturbation lambda V is added, the free energy expands with first-order term lambda times the unperturbed thermal average of V and second-order term minus lambda squared times the variance of V divided by two k T. Keep the chain in mind: count bath states, normalize with Z, take minus k T ln Z, differentiate for thermodynamics, and expand in fluctuations when a perturbation is weak. Next, the Gibbs distribution is specialized to the Maxwell velocity distribution and to variable particle number in the grand canonical ensemble.

- **Prerequisites:** Make sure you can state the Gibbs weight, compute k T in electron volts at room temperature, and explain why the free energy is minus k T ln Z.

## [15:22] Revision: formulas to keep  
`revision` · 148 words · est. 59 s
*Concepts:* gibbs-distribution, helmholtz-free-energy, thermodynamic-perturbation

Here is a compact recap. The Gibbs weight of a microstate is exp minus E over k T divided by the partition function Z, the sum of all such weights. The free energy is minus k T ln Z and satisfies F equals E minus T S. Entropy is minus the derivative of F with respect to temperature, mean energy is minus the derivative of ln Z with respect to beta, and heat capacity is the energy variance divided by k T squared. For a perturbed Hamiltonian H zero plus lambda V, the free energy is F zero plus lambda times the unperturbed thermal mean of V minus lambda squared times the unperturbed variance of V divided by two k T plus higher order. Degeneracy weights macrostates, finite isolated systems are microcanonical rather than canonical, and the expansion fails when the perturbation energy is comparable to k T.

- **Notation:** Gibbs weight exp minus E over k T divided by Z. Free energy minus k T ln Z. Entropy minus partial F partial T. Mean energy minus partial ln Z partial beta. Perturbation expansion F zero plus lambda mean V minus lambda squared variance over two k T.
