# The Wave Function

**Book:** `griffiths-qm`  
**Lecture:** `wave-function`  
**Chapter:** `wave-function`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1610 · **Estimated narration time:** 11 min at 150 wpm

> A lecture on Chapter 1 of Griffiths and Schroeter's Introduction to Quantum Mechanics: the Schrödinger equation, the Born rule, normalization, momentum as an operator, expectation values, and the uncertainty principle.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] A new state description  
`opening` · 155 words · est. 62 s
*Concepts:* wavefunction, schrodinger-equation
*Visual equation:* `i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V\Psi`
*Interactive visual:* `WavefunctionExplorer`

Welcome to the wave function, the opening chapter of Griffiths and Schroeter's quantum mechanics. In classical mechanics, the state of a particle is given by its position and velocity. Quantum mechanics makes a radically different choice. The state is a complex-valued function of position and time called the wave function, written with a capital Psi. Why complex? Because amplitudes must carry phase for interference. Why a function? Because the particle does not have a definite position and momentum at the same time. The equation that tells Psi how to evolve is the Schrodinger equation, shown on the screen: i h-bar times the time derivative of Psi equals minus h-bar squared over two m times the second spatial derivative of Psi, plus the potential V times Psi. It is linear in Psi, first order in time, and second order in space. Those three features encode superposition, determinism of the amplitude, and wave-like behaviour all at once.

## [01:02] What Psi means: the Born rule  
`intuition` · 148 words · est. 59 s
*Concepts:* born-rule, wavefunction
*Visual equation:* `P(a\le x\le b) = \int_a^b |\Psi(x,t)|^2\,dx`
*Interactive visual:* `WavefunctionExplorer`

So what is the wave function? It is not a cloud of matter or a smeared-out particle. The Born rule gives its meaning: the squared modulus of Psi is a probability density. The probability of finding the particle between a and b is the integral of Psi star Psi from a to b. A single measurement always finds the particle at one definite place. The wave function predicts the statistics of many identically prepared experiments. Because probabilities must sum to one, a physical wave function must be normalizable: the integral of its modulus squared over all space equals one. Multiplying Psi by a constant lets us normalize any solution with finite norm. Multiplying by a pure phase, e to the i theta, changes nothing observable because the modulus squared is unchanged. That is why overall phase is unobservable, while relative phase between different locations or paths creates interference.

- **Example:** In the Gaussian wave packet of the explorer, the shaded area under |ψ|² gives the probability of finding the particle in that region. The height of the curve is probability density, not probability.
- **Notation:** $|\Psi|^2=\Psi^*\Psi$ is the probability per unit length. Integrating over an interval gives the probability for that interval.

## [02:01] Normalizing a Gaussian wave packet  
`example` · 184 words · est. 74 s
*Concepts:* normalization, wavefunction
*Visual equation:* `A = (\pi a^2)^{-1/4},\qquad P(-a<x<a) = \operatorname{erf}(1) \approx 0.8427`

Let us normalise a wave function by hand. At time zero, take Psi of x equal to A times e to the minus x squared over two a squared. Then the modulus squared is A squared times e to the minus x squared over a squared. The integral of a Gaussian over the whole line is the square root of pi times a. Setting A squared times a root pi equal to one gives A equals one over the fourth root of pi a squared. Now ask: what is the probability of finding the particle between minus a and a? Substitute u equals x over a. The integral becomes one over root pi times the integral from minus one to one of e to the minus u squared du, which is the error function at one, about zero point eight four two seven. So eighty-four point three percent of the probability lies within distance a of the origin. Notice that the probability density is a Gaussian whose standard deviation is a over root two; the interval is about one point four standard deviations wide.

- **Example:** Take $\Psi(x,0)=A e^{-x^2/(2a^2)}$. The Gaussian integral $\int e^{-x^2/a^2}dx=a\sqrt\pi$ fixes $A^2a\sqrt\pi=1$, so $A=(\pi a^2)^{-1/4}$.
- **Why does this work?:** The density $|\Psi|^2$ is a Gaussian with standard deviation $\sigma=a/\sqrt2$, so the interval $|x|<a$ is about $1.414$ standard deviations wide, giving $\operatorname{erf}(1)\approx84.27\%$.

## [03:14] Momentum is in the shape of Psi  
`rigor` · 167 words · est. 67 s
*Concepts:* momentum-operator, wavefunction
*Visual equation:* `\hat p = -i\hbar\frac{\partial}{\partial x},\qquad \hat p\,e^{ikx} = \hbar k\,e^{ikx}`

Where is momentum in the wave function? Consider a plane wave, A times e to the i k x. This has a definite wavelength two pi over k. De Broglie taught us that momentum is h over lambda, which equals h-bar times k. Can we construct an operator that extracts that value? Yes: take minus i h-bar times the derivative with respect to x. Differentiating e to the i k x brings down i k; multiplying by minus i h-bar gives h-bar k. So the momentum operator is minus i h-bar d dx, and a plane wave is its eigenfunction with eigenvalue h-bar k. For a general normalizable wave function, the expectation value of momentum is the integral of Psi star times this operator acting on Psi. We can also compute expectation values of any observable using its Hermitian operator. Hermitian operators have real expectation values. Momentum-space wave functions are just Fourier transforms of position-space wave functions, and their squared modulus gives the probability density for momentum.

- **Proof:** Differentiating $e^{ikx}$ brings down $ik$; multiplying by $-i\hbar$ gives $\hbar k$. Hence a plane wave is a momentum eigenstate with de Broglie momentum $\hbar k$.
- **Notation:** $k$ is wave number, $\lambda=2\pi/k$, and $\hbar=h/(2\pi)\approx1.055\times10^{-34}$ J·s.

## [04:21] Why position and momentum cannot both be sharp  
`rigor` · 222 words · est. 89 s
*Concepts:* uncertainty-principle
*Visual equation:* `\sigma_x\,\sigma_p \ge \frac{\hbar}{2}`
*Interactive visual:* `WavefunctionExplorer`

The uncertainty principle follows from the algebra of operators. Define the spread in position as the standard deviation of x, and the spread in momentum similarly. For a normalized wave function, consider the two functions f equal to x minus its average times Psi, and g equal to the momentum operator minus its average acting on Psi. The Cauchy-Schwarz inequality says the norm squared of f times the norm squared of g is at least the modulus squared of their inner product. The norms squared are exactly the variances in x and p. Now write the inner product in terms of real and imaginary parts. Its imaginary part equals one over two i times the expectation value of the commutator of x and p. That commutator is i h-bar, because p is minus i h-bar d dx and the derivative of x times Psi has an extra term. So the imaginary part is h-bar over two. Therefore the product of variances is at least h-bar squared over four, and taking square roots gives sigma x times sigma p at least h-bar over two. Equality holds for a Gaussian wave packet, which is why in the widget a narrow position Gaussian has broad momentum spread with the product exactly one half. Notice this is a property of wave shapes, not of noisy instruments.

- **Proof:** Cauchy–Schwarz on $f=(x-\langle x\rangle)\Psi$ and $g=(\hat p-\langle p\rangle)\Psi$ gives $\sigma_x^2\sigma_p^2\ge|\langle f|g\rangle|^2$. The imaginary part of $\langle f|g\rangle$ is $\frac{1}{2i}\langle[x,\hat p]\rangle=\hbar/2$.
- **Example:** In the explorer, choose the Gaussian and drag σ: Δx = σ, Δp = 1/(2σ) in units ħ = 1, so the product stays exactly 1/2. Switch to the infinite square well: higher n gives a larger product.

## [05:50] Why complex numbers, and why global phase is invisible  
`misconception` · 136 words · est. 54 s
*Concepts:* wavefunction, born-rule

A common question: why do we need complex numbers, and if the wave function is complex, is it real physics? The complex structure is what lets the wave function have both an amplitude and a phase at each point. Relative phases between different paths create interference. Multiplying the entire wave function by the same phase factor changes nothing: the probability density is unchanged, and every expectation value is unchanged. That is global phase freedom. But multiplying one component of a superposition by a phase changes interference completely. Quantum computing exploits exactly this: global phase is unobservable, relative phase is the resource. Whether the wave function itself should be regarded as a physical object or as a representation of information is still debated in foundations, but the complex amplitude formalism makes predictions that agree with every experiment.

- **Why does this work?:** The Schrödinger equation contains $i\hbar\partial_t$; complex amplitudes rotate in phase as time passes and allow interference with arbitrary phase shifts. A global phase cancels in $|\Psi|^2$ and in every relative phase.
- **Example:** Multiplying $\Psi$ by $e^{i\pi}=-1$ flips the whole wave function; $|\Psi|^2$ is unchanged and no measurement can detect it. Multiplying only one path in an interferometer by $-1$, however, flips constructive interference to destructive — relative phase is physical.

## [06:44] Plane waves are idealisations, not particles  
`misconception` · 141 words · est. 56 s
*Concepts:* normalization
*Visual equation:* `\int_{-\infty}^{\infty}|A e^{ikx}|^2dx = \infty`

Here is a counterexample that catches many students. The plane wave A e to the i k x is a perfect momentum eigenstate, but it is not a physical one-particle state. Its modulus squared is the constant A squared everywhere. Integrating over an infinite line gives infinity for any A. So it cannot be normalized to total probability one. Physically, a particle with completely sharp momentum is spread over all space with uniform probability density, which is not normalizable. Real free particles are wave packets: superpositions of plane waves over a range of k values. The narrower the packet in momentum, the broader in position it must be, which is the uncertainty principle again, now expressed through Fourier transforms. Plane waves are still extremely useful as idealised basis states in scattering theory, where they are normalized in a Dirac delta sense.

- **Why does this work?:** A plane wave has constant probability density everywhere, so it cannot be normalized. Physical free particles are wave packets, superpositions of plane waves with a spread of momenta.
- **Proof:** A wave packet $\Psi(x)=\int \phi(k)e^{ikx}dk$ can be square-integrable even though each $e^{ikx}$ is not; the narrower $\phi(k)$, the broader $\Psi(x)$.

## [07:41] Wave functions as computational objects  
`research` · 141 words · est. 56 s
*Concepts:* wavefunction, born-rule

The wave function is not only a foundational concept; it is a computational workhorse. In quantum chemistry, the many-electron wave function lives in a high-dimensional configuration space. The variational principle says the true ground-state energy is the lowest expectation value of the Hamiltonian over normalized antisymmetric wave functions. Classical methods like Hartree-Fock and coupled cluster approximate this function with structured expansions. Modern neural-network quantum states, such as FermiNet and PauliNet, represent the wave function directly with deep networks, enforcing antisymmetry by determinant-like constructions and optimizing by variational Monte Carlo. They have reached chemical accuracy for small molecules with far fewer parameters than traditional approaches. Meanwhile, normalizing flows in machine learning mirror the normalization condition of quantum mechanics: invertible transformations turn a simple probability density into a complex one. Quantum computers, at the hardware level, manipulate complex amplitudes and relative phases directly.

- **AI / research connection:** FermiNet, PauliNet and Psiformer represent many-electron wave functions with neural networks that build in antisymmetry. Optimizing parameters by variational Monte Carlo computes molecular energies close to chemical accuracy.

## [08:37] Active recall: the Born rule and normalization  
`recall` · 18 words · est. 7 s
*Concepts:* born-rule, normalization

**Question:** Active recall. State the Born rule and explain why a normalizable wave function must satisfy an integral condition.

*Model answer (revealed after the thinking pause):* The Born rule says |Ψ(x,t)|² is the probability density for position, so the probability of finding the particle in [a,b] is ∫|Ψ|² dx over that interval. Total probability must be one, so ∫|Ψ|² dx over all space must equal one — this is normalizability.

## [08:44] Answer: probability density and unit total probability  
`recall` · 96 words · est. 38 s
*Concepts:* born-rule

The Born rule says the modulus squared of Psi is the probability density for finding the particle at position x at time t. Therefore the probability it lies between a and b is the integral from a to b of Psi star Psi dx. Since the particle must be somewhere with certainty, the integral over all space must equal one. That is normalizability. If a solution has finite norm but not one, we multiply it by a constant to normalize. If its norm is infinite, like a plane wave, it is not a physical single-particle state.

## [09:23] Active recall: Why is a plane wave A e to the i k x not a physical one-  
`recall` · 23 words · est. 9 s

**Question:** Why is a plane wave A e to the i k x not a physical one-particle state even though it has definite momentum?

*Model answer (revealed after the thinking pause):* Its modulus squared is constant everywhere, so the integral over all space diverges and the state cannot be normalized to unit probability. It is an idealised momentum eigenstate normalised only in a Dirac delta sense. A physical free particle must be a normalizable wave packet, a superposition of plane waves with a spread of momenta.

## [09:32] Answer: Why is a plane wave A e to the i k x not a physical one-pa  
`recall` · 50 words · est. 20 s

The probability density of a plane wave is constant, so its integral over the infinite line is infinite. It cannot be normalized. Plane waves are useful idealisations in scattering theory, but a real particle is a wave packet with a spread of wave numbers, which also shows the uncertainty relation.

## [09:52] Synthesis: what the wave function says  
`synthesis` · 129 words · est. 52 s
*Concepts:* wavefunction, born-rule, momentum-operator, uncertainty-principle
*Visual equation:* `i\hbar\partial_t\Psi=\hat H\Psi,\qquad P=\int|\Psi|^2dx,\qquad \Delta x\Delta p\ge\frac{\hbar}{2}`

To summarise: the state of a quantum particle is a normalizable complex wave function Psi. Its time evolution is governed by the linear Schrodinger equation. The Born rule converts Psi into probabilities: probability density is modulus squared, and probability is the integral of density over a region. Global phase is unobservable, while relative phase produces interference. Position is represented by multiplication by x; momentum by minus i h-bar d dx; expectation values follow from integrating Psi star operator Psi. Because position and momentum do not commute, their spreads satisfy the uncertainty relation sigma x sigma p at least h-bar over two, saturated by Gaussian wave packets. In the next chapter we will solve the Schrodinger equation for stationary states, beginning with the infinite square well and the harmonic oscillator.

- **Prerequisites:** Make sure you can normalize a simple wave function, compute an expectation value, and explain why global phase does not matter. Then you are ready for stationary states and the infinite square well.
