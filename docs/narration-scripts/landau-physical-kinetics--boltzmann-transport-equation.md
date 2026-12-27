# The Distribution Function, the Boltzmann Equation, and the H-Theorem

**Book:** `landau-physical-kinetics`  
**Lecture:** `boltzmann-transport-equation`  
**Chapter:** `boltzmann-transport-equation`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 1926 · **Estimated narration time:** 13 min at 150 wpm

> A lecture on the kinetic theory of gases following Landau and Lifshitz: the phase-space distribution function, the Boltzmann transport equation for binary collisions, molecular chaos, the H-theorem, and the emergence of macroscopic conservation laws.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why a gas relaxes  
`opening` · 127 words · est. 51 s
*Concepts:* distribution-function, h-theorem

A gas left to itself relaxes. A temperature difference flattens out, a puff of perfume spreads across a room, and fast and slow molecules share energy until one temperature describes the whole sample. Yet the microscopic laws of mechanics are reversible: every molecular collision run backward is also a legal collision. In this lecture we follow the kinetic theory of Landau and Lifshitz to see how a gas acquires an arrow of time. We will meet the distribution function, which counts molecules in phase space, derive the Boltzmann transport equation, and prove the H-theorem. By the end you should be able to explain where irreversibility enters, how collisions drive a gas to the Maxwell-Boltzmann distribution, and why the same equation reproduces the conservation laws of fluid mechanics.

## [00:50] A cloud in six-dimensional phase space  
`intuition` · 145 words · est. 58 s
*Concepts:* distribution-function

Picture a six-dimensional space whose three axes are position and whose three axes are momentum. Each molecule is a moving point in this space. The distribution function is the density of a cloud of such points. It is not the probability that one particular molecule is somewhere; it is a number density in phase space. Multiply it by a small spatial volume and a small momentum volume, and you get the mean number of molecules in that cell. Integrate it over all momenta and you get the ordinary number density. Weight it by velocity and divide by density, and you get the bulk flow velocity. Weight it by energy, and you get the energy density. The coarse-graining cell must be large enough to contain many molecules but small compared with the scale over which the gas changes, so the distribution is a smooth macroscopic field.

- **Notation:** The distribution function f of time, position, and momentum is defined so that f times the position volume and momentum volume counts the mean number of molecules in that phase-space cell.
- **Why does this work?:** We cannot follow every molecule, and we do not need to. Macroscopic fields such as density, velocity, and temperature are integrals of f over momentum.

## [01:48] Free flight and Liouville's theorem  
`rigor` · 125 words · est. 50 s
*Concepts:* distribution-function
*Visual equation:* `\frac{\partial f}{\partial t}+\mathbf v\cdot\nabla_{\mathbf r}f+\mathbf F\cdot\nabla_{\mathbf p}f=0`

If collisions are switched off, each molecule streams freely under any external force. Liouville's theorem tells us that this flow is incompressible in phase space: a small blob of nearby molecules may stretch and shear, but it preserves its volume, so the density of the cloud stays constant along every trajectory. Written as a partial differential equation, this says that the time derivative of f plus velocity dot the spatial gradient of f plus force dot the momentum gradient of f equals zero. The two gradient terms simply carry the existing distribution along free trajectories. Notice what this equation fails to do. It never smooths a non-equilibrium distribution. It only stirs it, stretching it into ever finer filaments. Without collisions, a gas would never thermalize.

- **Prerequisites:** You need the divergence theorem and the fact that a free particle moves with velocity p over m while an external force changes its momentum at rate F.
- **Proof:** Liouville's theorem says Hamiltonian flow is incompressible in phase space. Therefore the phase-space divergence of velocity and force vanishes, and conservation of molecules reduces to advection of f.

## [02:38] Binary collisions and molecular chaos  
`rigor` · 167 words · est. 67 s
*Concepts:* collision-integral, molecular-chaos
*Visual equation:* `C[f]=\int w'\bigl[f'f_1'-ff_1\bigr]\,d^3p_1\,d^3p'\,d^3p_1'`

Now restore collisions. In a dilute gas, molecules spend almost all their time in free flight and occasionally undergo brief binary encounters. An elastic collision takes two incoming momenta to two outgoing momenta while conserving total momentum and total kinetic energy. The collision integral is a gain term minus a loss term. The loss rate is proportional to the product of the densities of the two incoming molecules; the gain rate is proportional to the product of the densities of the two outgoing molecules. The rate coefficients are related by time-reversal symmetry and detailed balance. Here is the crucial approximation. The true collision rate depends on the joint density of two molecules that are about to meet. Boltzmann assumes that these two molecules are statistically independent, so their joint density factorizes into a product of one-particle densities. This is molecular chaos, the Stosszahlansatz. It is not a consequence of mechanics; it is a statistical hypothesis, and it is the sole source of irreversibility in the kinetic equation.

- **Notation:** In a binary collision, momenta p and p one go to p prime and p one prime, conserving total momentum and kinetic energy. The transition rate w prime is related to the reverse rate by detailed balance.
- **Why does this work?:** The gain term creates molecules with momentum p from inverse collisions, and the loss term removes them through direct collisions. Replacing the joint density of the two incoming molecules by the product of one-particle densities is the molecular chaos assumption.

## [03:45] The Boltzmann transport equation  
`rigor` · 131 words · est. 52 s
*Concepts:* boltzmann-equation, collision-integral
*Visual equation:* `\frac{\partial f}{\partial t}+\mathbf v\cdot\nabla_{\mathbf r}f+\mathbf F\cdot\nabla_{\mathbf p}f=C[f]`
*Interactive visual:* `InteractiveEquation`

Putting streaming and collisions together gives the Boltzmann transport equation. The left side moves probability density through phase space without changing its value along a trajectory. The right side redistributes it among momenta through binary collisions while conserving particle number, momentum, and energy. The equation is local in space and time, but it is nonlinear and nonlocal in momentum. Its two dimensionless control parameters are the Knudsen number, the mean free path divided by the macroscopic length scale, and the ratio of collision time to observation time. When collisions dominate, meaning a Knudsen number much smaller than one, the distribution is driven close to a local Maxwellian fixed by local density, temperature, and bulk velocity. When collisions are rare, the Knudsen number is large and streaming dominates, giving free molecular flow.

- **Example:** For a nitrogen-like gas at 300 kelvin, the most probable speed is about 422 metres per second, the mean speed is about 476, and the root-mean-square speed is about 517.
- **Notation:** Free streaming sits on the left-hand side and the collision integral sits on the right-hand side. The equation is nonlinear in f because the collision term is quadratic.

## [04:38] Mean free path from sea level to the stratosphere  
`example` · 178 words · est. 71 s
*Concepts:* distribution-function
*Visual equation:* `\lambda=\frac{k_B T}{\sqrt{2}\,\pi d^2 p},\qquad \nu=\bar v/\lambda`

Let us compute a mean free path with a hard-sphere model. Take dry air with molecular diameter 3.7 angstroms, molar mass about 29 grams per mole, sea-level temperature 288 kelvin, and pressure 101.3 kilopascals. The ideal gas law gives about 2.55 times ten to the twenty-fifth molecules per cubic metre. The hard-sphere cross-section is pi times diameter squared, about 4.3 times ten to the minus nineteenth square metres. The mean free path is Boltzmann's constant times temperature divided by square root of two, times cross-section, times pressure. That gives 64.5 nanometres. The mean molecular speed is about 459 metres per second, so each molecule suffers roughly 7.1 billion collisions per second. Now climb to thirty kilometres, where the temperature is 227 kelvin and the pressure is only 1.2 kilopascals. The mean free path grows to 4.29 micrometres, about sixty-six and a half times longer, and the collision frequency falls to about 95 million per second. Even there, the Knudsen number for a one-metre object is about four times ten to the minus six, deep in the fluid regime.

- **Example:** With a molecular diameter of 3.7 angstroms, sea-level air at 288 kelvin and 101.3 kilopascals has a mean free path of about 64.5 nanometres and about 7.1 billion collisions per molecule per second.
- **Proof:** The factor square root of two comes from averaging the relative speed of colliding pairs. If the other molecules were at rest, the mean free path would be one divided by density times cross-section.

## [05:49] The H functional and entropy  
`rigor` · 174 words · est. 70 s
*Concepts:* h-theorem
*Visual equation:* `H=\int f\ln f\,d^3x\,d^3p,\qquad \frac{dH}{dt}\le 0`

Define the H functional as the integral over all positions and momenta of f times the natural logarithm of f. The entropy of the gas is minus Boltzmann's constant times H plus a constant depending on normalization, so showing that H never increases is the same as showing that entropy never decreases. Why this functional? Differentiate it with respect to time and substitute the Boltzmann equation. The streaming terms integrate to zero, because they are divergences in phase space and the distribution vanishes at infinity. The collision term conserves particle number, so the constant term from differentiating f log f drops out. What remains is the integral of log f times the collision integral. Now use detailed balance and relabel the dummy integration variables to symmetrize. Each collision appears four times: once for each incoming and outgoing particle. The result is one quarter times the integral of w prime, times f prime f one prime minus f f one, times the logarithm of the ratio f f one over f prime f one prime.

- **Why does this work?:** H is the negative of entropy up to constants. Its decrease means entropy increases. Equality holds only when the distribution satisfies detailed balance for every allowed collision.
- **Notation:** The integral runs over all positions and momenta. For a local Maxwellian, the collision integral vanishes point by point while density, velocity, and temperature vary slowly.

## [06:58] Why every collision term is non-positive  
`rigor` · 169 words · est. 68 s
*Concepts:* h-theorem, collision-invariant
*Visual equation:* `\frac{dH}{dt}=-\frac{1}{4}\int w'\bigl(A-B\bigr)\ln\frac{A}{B}\,d\Gamma\le 0,\quad A=f'f_1',\ B=ff_1`

Let A be the product of outgoing densities and B the product of incoming densities. The integrand is proportional to A minus B times the logarithm of B over A. Multiply by minus one and it becomes minus the quantity A minus B times the logarithm of A over B. For positive numbers, A minus B and the logarithm of A over B always have the same sign. If A is larger than B, both are positive. If A is smaller than B, both are negative. Therefore their product is non-negative, and with the minus sign the integrand is never positive. Since the transition rate is non-negative, the whole integral is non-positive. Equality requires the integrand to vanish wherever collisions are allowed, which means A equals B, or detailed balance. Taking logarithms makes log f additive over colliding pairs. The only smooth functions with that property are linear combinations of the collision invariants one, momentum, and energy. Positivity and normalizability select the Gaussian Maxwell-Boltzmann distribution. That is the H-theorem.

- **Proof:** For positive A and B, the product A minus B times the logarithm of A over B is always non-negative, because the two factors have the same sign. Therefore its negative is non-positive, and the integral of non-positive terms cannot be positive.

## [08:06] Loschmidt's objection and the role of coarse-graining  
`misconception` · 144 words · est. 58 s
*Concepts:* molecular-chaos, h-theorem

A natural objection, raised by Loschmidt, says that if every molecular collision can be reversed, then for every evolution that increases entropy there must be a reversed evolution that decreases it. How can the H-theorem hold universally? The resolution is that the H-theorem is not a theorem about the exact microscopic equations. The Boltzmann equation is already a coarse-grained statistical description, and its collision term contains the molecular chaos assumption. That assumption treats incoming molecules as uncorrelated and throws away the fine correlations that a time-reversed evolution would need. For the exact reversible dynamics, the fine-grained entropy is conserved. The second law is statistical: entropy-decreasing fluctuations are possible but fantastically improbable for macroscopic numbers of particles. A collisionless gas illustrates the point sharply: it conserves H for every initial distribution, even two narrow beams moving in opposite directions, because without collisions no smoothing occurs.

- **Why does this work?:** The H-theorem is a theorem about the Boltzmann equation, not about the exact reversible many-body dynamics. The molecular chaos assumption discards the correlations needed to reverse the gas.
- **Example:** A collisionless gas obeys the Vlasov or free-streaming equation and keeps H exactly constant for every initial distribution, even a highly non-Maxwellian one such as two counter-streaming beams.

## [09:04] Kinetic equations in modern computation  
`research` · 125 words · est. 50 s
*Concepts:* boltzmann-equation, h-theorem

The Boltzmann equation is not only a historical foundation. It is a working computational model. In rarefied gas dynamics, direct simulation Monte Carlo represents the gas by simulator particles that stream freely and collide stochastically with rates derived from the collision kernel, recovering the Boltzmann collision integral without discretizing six-dimensional phase space. Lattice Boltzmann methods solve simplified kinetic equations on velocity lattices and are widely used for multiphase and microscale flows. In plasma physics, the Vlasov equation supplies collisionless streaming while Coulomb encounters enter through the Landau collision integral. Neutron transport and radiative transfer use linearized Boltzmann equations. And the H-functional, viewed as relative entropy against equilibrium, is the prototype of entropy-dissipation arguments that now appear in kinetic numerical schemes, gradient flows, and fluctuation theorems.

- **AI / research connection:** Relative entropy against a reference density is also the core objective in many machine-learning methods, and diffusion models evolve probability densities by Fokker-Planck equations with a closely related entropy-production structure.

## [09:54] Active recall: what closes the collision integral?  
`recall` · 25 words · est. 10 s
*Concepts:* molecular-chaos, collision-integral

**Question:** Active recall. Which statistical assumption closes the Boltzmann collision integral in terms of the one-particle distribution, and why is it not a consequence of mechanics?

*Model answer (revealed after the thinking pause):* Molecular chaos, or the Stosszahlansatz: the two incoming molecules about to collide are assumed statistically independent, so their joint density factorizes as the product of two one-particle distributions. It is an extra statistical hypothesis because exact Hamiltonian dynamics retains correlations between particles; discarding those correlations is what introduces the arrow of time.

## [10:04] Answer: molecular chaos  
`recall` · 104 words · est. 42 s
*Concepts:* molecular-chaos

The assumption is molecular chaos, also called the Stosszahlansatz. The exact rate of binary collisions depends on the joint density of the two molecules just before they meet. Boltzmann replaces that joint density by the product of the two one-particle densities, reasoning that in a dilute gas each molecule has had many other encounters since it last met its present partner, so memory of that partner is lost. This is not forced by Hamilton's equations. The exact many-body Liouville equation is reversible and preserves fine-grained entropy. Molecular chaos discards particle correlations, and that discarding is precisely where the irreversibility of the kinetic description enters.

## [10:45] Active recall: the H-theorem equality condition  
`recall` · 20 words · est. 8 s
*Concepts:* h-theorem, collision-invariant

**Question:** Active recall. Under what condition does the H functional stop decreasing, and why does that condition force the Maxwell-Boltzmann distribution?

*Model answer (revealed after the thinking pause):* H stops decreasing when every allowed collision satisfies detailed balance, f prime f one prime equals f f one. Taking logarithms makes log f additive over colliding pairs, so log f must be a linear combination of the collision invariants one, momentum, and energy; positivity and normalization then give a Gaussian in momentum, the Maxwell-Boltzmann distribution.

## [10:53] Answer: detailed balance and the Maxwellian  
`recall` · 141 words · est. 56 s
*Concepts:* h-theorem, collision-invariant

The H-theorem gives the time derivative of H as one quarter of an integral of w prime times A minus B times the log of B over A, where A is the outgoing product and B is the incoming product. The integrand is never positive. It vanishes only when A equals B for every allowed collision, which is detailed balance. Taking logarithms turns this into log f prime plus log f one prime equals log f plus log f one. Thus log f is additive over colliding pairs, so it must be a linear combination of the conserved quantities: a constant, a term linear in momentum, and a term proportional to momentum squared. Normalizability and positivity make the quadratic coefficient negative, and completing the square produces a shifted Gaussian, the Maxwell-Boltzmann distribution with the bulk velocity and temperature of the gas.

## [11:50] Synthesis: three moves of kinetic theory  
`synthesis` · 151 words · est. 60 s
*Concepts:* distribution-function, boltzmann-equation, h-theorem, collision-invariant
*Visual equation:* `\partial_t f+\mathbf v\cdot\nabla_{\mathbf r}f+\mathbf F\cdot\nabla_{\mathbf p}f=C[f],\qquad \frac{dH}{dt}\le 0`
*Interactive visual:* `InteractiveEquation`

Let us bring the lecture together. Kinetic theory rests on three moves. First, the many-body problem is compressed into a one-particle distribution function in phase space, whose moments give density, velocity, and energy density. Second, free molecular motion preserves the distribution along Hamiltonian trajectories, while binary collisions change it according to the collision integral; closing that integral requires molecular chaos. The resulting Boltzmann equation balances streaming against collisions and reduces to the conservation laws of fluid mechanics whenever collisions are fast compared with macroscopic gradients. Third, the H functional decreases monotonically until detailed balance holds and the Maxwellian is reached, because every collision term in its symmetrized derivative is non-positive. The H-theorem is the bridge from reversible molecular dynamics to irreversible thermodynamics, valid for the coarse-grained kinetic description. From here the next step is to linearize around local equilibrium and compute the transport coefficients that govern viscosity, thermal conduction, and diffusion.

- **Prerequisites:** If you can state what f counts, write the collision integral, and explain why the symmetrized collision integral makes H decrease, you have the core of the chapter.
