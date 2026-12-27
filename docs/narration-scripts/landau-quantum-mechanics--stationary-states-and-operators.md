# Stationary States and the Dynamics of Operators

**Book:** `landau-quantum-mechanics`  
**Lecture:** `stationary-states-and-operators`  
**Chapter:** `stationary-states-and-operators`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 1998 · **Estimated narration time:** 13 min at 150 wpm

> A lecture on Chapter II of Landau and Lifshitz's Quantum Mechanics: the Hamiltonian operator as the generator of time evolution, the Heisenberg equation of motion and Ehrenfest's theorem, and why energy eigenstates evolve by a pure phase while superpositions oscillate at Bohr frequencies.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why do some quantum states stand still?  
`opening` · 126 words · est. 50 s
*Concepts:* hamiltonian-operator, stationary-state
*Visual equation:* `i\hbar\,\partial_t\Psi = \hat H\Psi`
*Interactive visual:* `InteractiveEquation`

The Schrödinger equation is first order in time, so every quantum state evolves. Yet a large and important class of states changes only by an overall phase that no measurement can see. These are the stationary states, and they carry the entire energy spectrum of a system. In this lecture we ask three connected questions. How does the Hamiltonian operator encode energy and generate time evolution? How do operators themselves evolve in time through the commutator with the Hamiltonian? And why does a state with a definite energy stand still in every observable while a superposition of two energies oscillates at a frequency fixed by their energy difference? The answers organize all of non-relativistic quantum mechanics, from conservation laws to the Bohr frequency of spectral lines.

## [00:50] The Hamiltonian as energy and as generator  
`intuition` · 174 words · est. 70 s
*Concepts:* hamiltonian-operator
*Visual equation:* `\hat H = -\frac{\hbar^2}{2m}\nabla^2 + V(\mathbf r)`
*Interactive visual:* `InteractiveEquation`

Start with the Hamiltonian. Classically it is the total energy written in terms of positions and momenta. Quantum mechanically we keep the same expression but replace coordinates by multiplication operators and momentum by minus i h-bar times the derivative with respect to position. For one particle of mass m in three dimensions this gives a kinetic term proportional to the Laplacian plus the potential energy function. The operator must be Hermitian, because its eigenvalues are measured energies and must be real. Hermiticity also guarantees that eigenfunctions for different energies are orthogonal and together form a complete basis. Notice that boundary conditions are part of the definition of the Hamiltonian. Infinite walls force the wave function to vanish and produce a discrete spectrum; the whole line allows plane waves and a continuous spectrum. The interactive equation shows how the box energies grow with the square of the mode number and fall with the square of the box width. Doubling the width divides every energy by four, and doubling the mode number multiplies it by four.

- **Notation:** In the coordinate representation, classical momentum p becomes minus i h-bar times the gradient. The kinetic term is minus h-bar squared over two m times the Laplacian, and the potential multiplies by V of r.
- **Example:** For a free particle the plane wave with wave vector k has energy h-bar squared k squared over two m. For a particle in an infinite well of width L, the standing-wave energies are n squared pi squared h-bar squared over two m L squared.

## [02:00] Separating time from space  
`intuition` · 177 words · est. 71 s
*Concepts:* stationary-state, bohr-frequency

Now suppose the Hamiltonian has no explicit time dependence. Try a separated solution, a spatial profile times a function of time. Substitute it into the Schrödinger equation and divide both sides by the product. The left side depends only on time and the right side only on the configuration. If two such expressions agree for every position and every time, each must equal the same constant. Call that constant E. The spatial equation says the profile is an eigenfunction of the Hamiltonian with eigenvalue E, and the time equation says its time derivative is minus i E over h-bar times itself. Integrating gives a complex exponential with unit modulus. Every point of the wave function rotates in the complex plane at the same rate, so the interference pattern behind the probability density never deforms. That is the entire meaning of the word stationary: not that the wave function is frozen, but that no observable distribution changes. This is why the time-dependent phase is invisible for a single energy, yet becomes physically important when two different energies interfere.

- **Why does this work?:** If the Hamiltonian does not depend on time, try a product of a spatial function and a time-dependent factor. Dividing by the product puts all time dependence on one side and all configuration dependence on the other, forcing both sides to equal a constant.
- **Notation:** A stationary state has the form psi of q times the exponential of minus i E t over h-bar, where H psi equals E psi. The probability density is the modulus squared of psi and has no time dependence.

## [03:10] How operators change with time  
`rigor` · 257 words · est. 103 s
*Concepts:* operator-time-evolution, commuting-conserved-observable
*Visual equation:* `\frac{d\hat A}{dt} = \frac{\partial\hat A}{\partial t} + \frac{i}{\hbar}[\hat H,\hat A]`
*Interactive visual:* `InteractiveEquation`

To follow an observable rather than a state, differentiate the expectation value of an operator A. There are three factors, so the product rule gives three terms. If A has no explicit time dependence only the bra and the ket move. Replace their time derivatives using the Schrödinger equation and its Hermitian conjugate. One term has H acting on A from the left, the other has A acting on H from the left, and together they form the commutator H A minus A H, multiplied by i over h-bar. Because this relation holds in every state, we may promote it to an operator equation in the Heisenberg picture. An operator with no explicit time dependence that commutes with the Hamiltonian is conserved: its expectation value never changes, and its full probability distribution is frozen. Position and momentum do not commute with the Hamiltonian in the presence of a non-constant potential, so they evolve into one another. For position the commutator with the kinetic energy produces momentum, and for momentum the commutator with the potential produces minus the gradient of the potential. Combining the two gives Ehrenfest's theorem: the second time derivative of the average position equals the average force divided by mass. When the force is linear, as in a harmonic oscillator, the average of the force equals the force at the average position, and the centre of the wave packet follows the classical trajectory exactly. For an anharmonic potential the average of the force is not the force at the average position, and quantum corrections remain.

- **Proof:** Differentiate the expectation value of A as the product of the bra, the operator, and the ket. Use the Schrödinger equation for the ket and its Hermitian conjugate for the bra. The two Hamiltonian terms combine into the commutator H A minus A H, multiplied by i over h-bar.
- **Notation:** The commutator of H and A is H A minus A H. In the Heisenberg picture the state is held fixed and operators obey this equation, so expectation values agree with the Schrödinger picture.

## [04:53] Bohr oscillations of a superposition  
`rigor` · 189 words · est. 76 s
*Concepts:* bohr-frequency, stationary-state
*Visual equation:* `\Psi(q,t) = \sum_n c_n\psi_n(q)e^{-iE_nt/\hbar}`

The general solution for a time-independent Hamiltonian is a superposition of stationary states with coefficients fixed by the initial wave function. Each coefficient is the overlap of the initial state with the corresponding energy eigenfunction. Because the eigenfunctions form a complete orthonormal basis, this expansion represents every normalizable state. The probability of measuring energy E sub n is the modulus squared of its coefficient, and that probability is constant in time. What can change is any quantity that couples two different energy levels. Take a superposition of two levels with weights one minus w and w. The cross term in the density oscillates as the cosine of the energy gap times time divided by h-bar, with amplitude two times the square root of w times one minus w. The oscillation period is Planck's constant divided by the energy gap. At equal weights the visibility is maximal, equal to one. If one weight vanishes the state is a single stationary eigenstate and the oscillation disappears. For a gap of two electron volts the period is about two femtoseconds, which is why electronic coherences are studied with attosecond and femtosecond spectroscopy.

- **Example:** Prepare an equal superposition of the ground state and first excited state. The density contains a cross term that oscillates at the energy difference divided by h-bar. For a box, that difference is three times the ground-state energy.
- **Notation:** The coefficients c sub n are the overlaps of the initial state with the energy eigenfunctions. The probability of measuring energy E sub n is the modulus squared of c sub n and does not change with time.

## [06:09] Worked example: an electron in a nanometre box  
`example` · 228 words · est. 91 s
*Concepts:* hamiltonian-operator, bohr-frequency
*Visual equation:* `E_n = \frac{n^2\pi^2\hbar^2}{2m_eL^2}`

Let us work the numbers for an electron confined between infinite walls one nanometre apart. Inside the well the potential is zero, so the Hamiltonian is pure kinetic energy. The wave function must vanish at both walls, and the solutions are sine waves with an integer number of half-wavelengths. The energy is n squared times pi squared times h-bar squared divided by two times the electron mass times the well width squared. Inserting h-bar equal to 1.0546 times ten to the minus 34 joule seconds, electron mass 9.109 times ten to the minus 31 kilograms, and width ten to the minus 9 metres gives 6.025 times ten to the minus 20 joules, which is 0.376 electron volts. The first excited level is four times this, 1.504 electron volts, and the gap is three times the ground-state energy, 1.128 electron volts. A photon emitted in the transition from level two to level one carries that gap. Dividing h c, about 1239.8 electron volt nanometres, by 1.128 electron volts gives roughly 1099 nanometres, in the near infrared. The transition from level three to level two has gap five times the ground-state energy and emits near 659 nanometres in the red. The wavelength of the two-to-one transition is five thirds of the three-to-two wavelength, because their gaps are in the ratio three to five while the levels grow as n squared.

- **Example:** For an electron in a well of width one nanometre, the ground-state energy is 0.376 electron volts, the first excited level is four times higher, and the emitted photon wavelength is about 1099 nanometres.
- **Why does this work?:** The n squared spacing is a universal feature of a particle in a box because standing-wave momentum is proportional to n and kinetic energy to momentum squared.

## [07:40] Stationary does not mean motionless  
`misconception` · 177 words · est. 71 s
*Concepts:* stationary-state, bohr-frequency

A common misconception says that a stationary state is a state where the particle is at rest and the wave function does not depend on time. Both halves are wrong. The wave function does depend on time through the phase factor, rotating once every h over E seconds. The probability density and the expectation values of time-independent operators are what stay constant. And a stationary state can carry substantial kinetic energy. The ground state of a harmonic oscillator is stationary, yet its total energy is one half h-bar omega, split on average equally between kinetic and potential energy; the variance of momentum is nonzero and the zero-point motion never stops. Another related error is assuming that a superposition of stationary states is stationary. Take an equal combination of the ground state and the first excited state of a box. The density has a cross term that sloshes back and forth with period h over three times the ground-state energy. Each ingredient is stationary; the sum is not, because the relative phase between the two energies keeps advancing.

- **Why does this work?:** A stationary wave function still carries the phase exp minus i E t over h-bar, and a stationary state can have nonzero kinetic energy. Stationarity is about probability distributions, not about absence of motion.
- **Proof:** For the ground state of a harmonic oscillator the total energy is half h-bar omega, split equally on average between kinetic and potential energy. Both are nonzero although the density is stationary.

## [08:51] From phases to quantum technologies  
`research` · 179 words · est. 72 s
*Concepts:* operator-time-evolution, stationary-state
*Visual equation:* `U(t) = e^{-i\hat Ht/\hbar}`

These ideas are not only foundational; they are working tools. The time-evolution operator is the exponential of minus i times the Hamiltonian times time divided by h-bar. In quantum computing, gates are engineered evolutions of this kind, and relative phases are the physical resource behind interference in quantum algorithms. Trapped-ion and superconducting simulators frequently use the Heisenberg picture, evolving a set of spin operators under the commutator equation and keeping the state fixed. Periodically driven systems, such as atoms in a laser field, have a Hamiltonian that repeats in time. They have no stationary states in general. Instead, Floquet theory shows that solutions can be written as a periodic function times a phase with a quasienergy, defined only modulo the drive frequency. Engineers use this freedom to design effective Hamiltonians that did not exist in the static system. Finally, the eigenstate thermalization hypothesis asks what stationary many-body states look like. Even though an energy eigenstate of an isolated interacting system never changes, its local observables can match a thermal average, which explains how isolated quantum systems appear to equilibrate.

- **AI / research connection:** Quantum simulators built from trapped ions or superconducting circuits often evolve observables in the Heisenberg picture, turning the commutator equation into a closed system of differential equations for spin correlations.
- **Why does this work?:** Periodically driven systems have no true stationary states. Floquet theory replaces them with quasienergy states, and Floquet engineering uses this structure to create synthetic gauge fields and topological phases.

## [10:02] Active recall: the stationary-state phase  
`recall` · 18 words · est. 7 s
*Concepts:* stationary-state

**Question:** What is the defining form of a stationary state for a time-independent Hamiltonian, and which quantities remain constant in time?

*Model answer (revealed after the thinking pause):* The state is an energy eigenfunction times the phase exp minus i E t over h-bar, where H psi equals E psi. The probability density, the probability current, and every expectation value of a time-independent operator remain constant in time; the wave function itself still rotates by a phase.

## [10:10] Answer: a pure phase and frozen probabilities  
`recall` · 94 words · est. 38 s
*Concepts:* stationary-state

A stationary state has the form psi of q times exp minus i E t over h-bar, where psi is an eigenfunction of the Hamiltonian with eigenvalue E. The phase has unit modulus, so the probability density is the modulus squared of psi and does not change. The probability current is also time-independent, and every expectation value of an operator without explicit time dependence is constant. The wave function itself is not constant: it rotates in the complex plane at rate E over h-bar. Energy is sharp, so the variance of the energy vanishes.

## [10:47] Active recall: Heisenberg equation and conservation  
`recall` · 19 words · est. 8 s
*Concepts:* operator-time-evolution, commuting-conserved-observable

**Question:** Write the Heisenberg equation of motion for a time-independent operator A, and state the criterion for A to be conserved.

*Model answer (revealed after the thinking pause):* The equation is d A over d t equals i over h-bar times the commutator of H and A, with the convention H A minus A H. If A commutes with the Hamiltonian, the commutator vanishes and A is conserved; its expectation value and probability distribution are constant in time.

## [10:55] Answer: commutator controls change  
`recall` · 93 words · est. 37 s
*Concepts:* operator-time-evolution, commuting-conserved-observable

For a time-independent operator A, the Heisenberg equation reads d A over d t equals i over h-bar times the commutator H A minus A H. If A has explicit time dependence, add the partial derivative of A with respect to time. If A commutes with the Hamiltonian, the commutator is zero and the operator is conserved. For position the commutator with the kinetic energy gives momentum, and for momentum the commutator with the potential gives minus the gradient of the potential. Combining them produces Ehrenfest's theorem for the average position and momentum.

## [11:32] Synthesis: one operator, two roles  
`synthesis` · 147 words · est. 59 s
*Concepts:* hamiltonian-operator, stationary-state, bohr-frequency, operator-time-evolution
*Visual equation:* `\Psi(t) = \sum_n c_n\psi_n e^{-iE_nt/\hbar}`

Let us bring the lecture together. The Hamiltonian operator plays two roles. As an observable it defines energy eigenstates and eigenvalues. As a generator it drives operator evolution through the commutator equation. When the Hamiltonian is time independent, each energy eigenstate evolves by a pure phase, producing a stationary state whose observable distributions never change. A general state is a superposition of these phases; the relative phases rotate at Bohr frequencies equal to energy differences divided by h-bar, and the interference produces the observable dynamics. Commuting operators are conserved, and the commutator of the Hamiltonian with position and momentum yields Ehrenfest's theorem and the classical limit. Keep three formulas close: the Hamiltonian for a particle in a potential, the operator equation of motion, and the stationary-state expansion. From here the matrix representation of operators and the density matrix extend the same logic to degeneracy and mixed ensembles.

- **Prerequisites:** Make sure you can state the eigenfunction equation H psi equals E psi, compute a commutator with position or momentum, and read a period from an energy gap using h over delta E.

## [12:31] Revision: the essentials in one minute  
`revision` · 120 words · est. 48 s
*Concepts:* stationary-state, operator-time-evolution

Here is the compact recap. Hamiltonian equals minus h-bar squared over two m times the Laplacian plus the potential. Operator equation of motion: time derivative of A equals partial time derivative of A plus i over h-bar times the commutator of H and A. A time-independent operator commuting with H is conserved. Stationary states are energy eigenfunctions multiplied by exp minus i E t over h-bar; densities and probability currents are constant. A superposition has constant energy probabilities equal to the modulus squared of the coefficients, while cross terms oscillate at energy gaps divided by h-bar. Finally, Ehrenfest's theorem relates the second derivative of average position to the average force, and it closes exactly for free particles and harmonic oscillators.

- **Notation:** Hamiltonian equals minus h-bar squared over two m times the Laplacian plus V of r. Heisenberg equation: d A over d t equals partial A over partial t plus i over h-bar times the commutator of H and A. Stationary state: psi of q times exp minus i E t over h-bar.
