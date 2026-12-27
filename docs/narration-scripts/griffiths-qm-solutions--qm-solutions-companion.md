# Solving Quantum Mechanics: Methods and Models

**Book:** `griffiths-qm-solutions`  
**Lecture:** `qm-solutions-companion`  
**Chapter:** `qm-solutions-companion`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 20 · **Words:** 3109 · **Estimated narration time:** 21 min at 150 wpm

> A solutions-method companion to Griffiths' Introduction to Quantum Mechanics: wave functions and the Born rule, stationary states, formalism, hydrogen and angular momentum, identical particles, perturbation theory, variational methods, WKB, time-dependent transitions, Berry phase, scattering, and Bell's theorem.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] The method behind the quantum solutions  
`opening` · 135 words · est. 54 s
*Concepts:* schrodinger-equation
*Visual equation:* `i\hbar\frac{\partial\Psi}{\partial t}=-\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2}+V(x,t)\Psi`
*Interactive visual:* `WavefunctionExplorer`

Welcome to the solutions companion for Griffiths' Introduction to Quantum Mechanics. The manual spans twelve chapters, from the meaning of the wave function through exact solvable models, operator formalism, three dimensions, identical particles, perturbation theory, variational methods, WKB, time-dependent transitions, the adiabatic Berry phase, scattering, and finally entanglement and Bell's theorem. This lecture is not a list of answers. It teaches the working method behind the solutions, so that a problem from any chapter can be approached with a clear plan. The central object is the Schrödinger equation: the wave function evolves unitarily under the Hamiltonian, and for a time-independent potential it separates into stationary states. In the interactive wave function lab you can compare a Gaussian packet with the eigenstates of an infinite square well, and watch how the probability density and uncertainty behave.

## [00:54] A five-step routine for quantum problems  
`intuition` · 175 words · est. 70 s
*Concepts:* born-rule

Before opening the solutions manual, adopt a five-step routine. First, identify which toolkit the problem needs: an exact stationary state, an expectation value, a matrix element, a symmetry argument, or a controlled approximation. Second, fix the Hilbert space and the boundary conditions. A bound state must be normalizable. A particle in a box must vanish at the walls. A scattering state is normalized to a unit flux or a delta function. Boundary conditions quantize the spectrum and select allowed angular momenta. Third, choose a representation that respects the symmetry. Use position space for wells and tunnelling, momentum space for translations, spherical harmonics for central potentials, and the exact energy eigenbasis for time evolution. Fourth, non-dimensionalize and track scales. Energies are measured in units of h-bar omega, or h-bar squared over m L squared, or electron volts. Lengths are measured in Bohr radii or well widths. Fifth, check limits, dimensions, and sum rules. A correct formula reduces to a known result in a limiting case, carries the right units, and keeps probabilities between zero and one.

- **born:** The Born rule assigns probability density $|\Psi(x,t)|^2$; normalization requires $\int|\Psi|^2dx=1$.
- **strategy:** Identify the toolkit, fix boundary conditions, choose a representation that respects symmetry, non-dimensionalize, then check limits and sum rules.

## [02:04] Wave functions, probability, and the Gaussian packet  
`example` · 159 words · est. 64 s
*Concepts:* born-rule, uncertainty-principle
*Visual equation:* `\Psi(x,0)=\left(\pi a^2\right)^{-1/4}e^{-x^2/(2a^2)},\qquad \sigma_x\sigma_p=\frac{\hbar}{2}`

Chapter one establishes the Born rule. The squared modulus of the normalized wave function is a probability density. For a Gaussian packet with normalization constant pi a squared to the minus one quarter, the probability of finding the particle between minus a and plus a is the error function at one, about eighty-four point three percent. To find the momentum distribution, take the Fourier transform. A Gaussian in position transforms into a Gaussian in momentum. The position spread equals a over the square root of two, and the momentum spread equals h-bar over a times the square root of two. Their product is exactly h-bar over two, the minimum allowed by the Heisenberg uncertainty relation. When you solve a problem in this chapter, check first that the wave function is normalized, then compute expectation values by integration, and use symmetry whenever the density is even. Remember also that global phase is unobservable while relative phase between branches produces interference.

- **born:** Probability in an interval is $\int_a^b|\Psi|^2dx$. For the Gaussian packet, $P(|x|<a)=\operatorname{erf}(1)=0.8427$.
- **momentum:** The Fourier transform of a Gaussian is a Gaussian in momentum, with width $\sigma_p=\hbar/(\sqrt2 a)$.

## [03:07] Separation of variables and solvable potentials  
`example` · 172 words · est. 69 s
*Concepts:* schrodinger-equation, stationary-states
*Visual equation:* `-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\psi=E\psi,\qquad E_n=\frac{n^2\pi^2\hbar^2}{2mL^2}`
*Interactive visual:* `InteractiveEquation`

Chapter two is the engine room of exact solutions. When the potential does not depend on time, separate space and time. The time factor is a pure phase rotating at energy over h-bar, and the spatial factor solves the time-independent Schrödinger equation. For the infinite square well, the wave function vanishes at both walls, so only sine waves with an integer number of half wavelengths fit. The energies grow as n squared and the ground state has strictly positive energy. In the interactive panel you can vary the quantum number and the well width. Increasing n raises the energy as n squared and increases the number of nodes to n minus one. Increasing the width lowers every level. The uncertainty product starts near zero point five six eight for the ground state and grows toward n pi over the square root of twelve for large n. The harmonic oscillator, the free particle, and the delta well follow the same logic: solve in each region, match continuity, impose normalizability or flux, and quantize.

- **separation:** Write $\Psi(x,t)=\psi(x)e^{-iEt/\hbar}$; then $\hat H\psi=E\psi$ with normalizable eigenfunctions.
- **well:** Hard walls force $\psi(0)=\psi(L)=0$, so $k_n=n\pi/L$ and $E_n\propto n^2$.

## [04:16] Hilbert space, Hermitian operators, and commutators  
`rigor` · 155 words · est. 62 s
*Concepts:* uncertainty-principle
*Visual equation:* `[\hat x,\hat p]=i\hbar,\qquad \sigma_A^2\sigma_B^2\ge\left(\frac{1}{2i}\langle[\hat A,\hat B]\rangle\right)^2`

Chapter three translates wave mechanics into linear algebra. States are vectors in a Hilbert space. Observables are Hermitian operators with real eigenvalues and a complete orthonormal set of eigenvectors. A measurement outcome is an eigenvalue, and its probability is the squared modulus of the overlap between the state and the corresponding eigenvector. Two observables can be measured simultaneously only when their operators commute. Position and momentum do not commute. Acting with the commutator on a test function gives i h-bar, and the generalized uncertainty relation then produces the familiar bound h-bar over two. In the Schrödinger picture the state evolves unitarily and operators are fixed. In the Heisenberg picture the state is fixed and operators evolve according to the commutator with the Hamiltonian. When solving problems in this chapter, prove operator identities by acting on a test function, use completeness relations to insert resolutions of the identity, and check Hermiticity before trusting an expectation value.

- **hermitian:** An observable satisfies $\hat A^\dagger=\hat A$; its eigenvalues are real and its eigenvectors form a complete orthonormal basis.
- **pictures:** Schrödinger picture evolves states; Heisenberg picture evolves operators by $d\hat A_H/dt=(i/\hbar)[\hat H,\hat A_H]+\partial_t\hat A_H$.

## [05:18] Three dimensions, angular momentum, and the hydrogen atom  
`example` · 191 words · est. 76 s
*Concepts:* hydrogen-atom, angular-momentum
*Visual equation:* `E_n=-\frac{13.606\ \mathrm{eV}}{n^2},\qquad \psi_{n\ell m}=R_{n\ell}(r)Y_\ell^m(\theta,\phi)`
*Interactive visual:* `InteractiveEquation`

Chapter four extends quantum mechanics to three dimensions. For a central potential, spherical coordinates separate the wave function into a radial part and a spherical harmonic. The angular quantum numbers are the orbital quantum number ell and the magnetic quantum number m. The centrifugal barrier in the radial equation depends on ell times ell plus one. For the Coulomb potential, the energies depend only on the principal quantum number n, and the degeneracy of level n is n squared without spin or two n squared including spin. In the interactive hydrogen panel, you can step through the levels. Level two has energy minus three point four electron volts and sits about ten point two electron volts above the ground state, corresponding to a Lyman-alpha photon near one hundred twenty-two nanometres. The most probable radius scales as n squared times the Bohr radius. Chapter four also introduces spin one half and Pauli matrices. The spin operators satisfy the same angular momentum algebra, and adding orbital and spin angular momenta uses Clebsch-Gordan coefficients. Always check degeneracies and the virial theorem for the Coulomb potential: kinetic energy is minus one half the potential energy.

- **quantum-numbers:** For hydrogen $n=n_r+\ell+1$, with $\ell=0,\dots,n-1$ and $m=-\ell,\dots,\ell$, giving $n^2$ spatial states.
- **ground-state:** $\psi_{100}=(\pi a_0^3)^{-1/2}e^{-r/a_0}$, $\langle r\rangle=3a_0/2$, and $\langle V\rangle=2E_1=-27.2$ eV.

## [06:34] Identical particles and exchange symmetry  
`misconception` · 166 words · est. 66 s
*Concepts:* identical-particles, pauli-principle
*Visual equation:* `\Psi(\mathbf r_1,\mathbf r_2)=-\Psi(\mathbf r_2,\mathbf r_1)\quad\text{for fermions}`

Chapter five applies the tensor product structure of composite systems to identical particles. No measurement can label which electron is which, so the Hamiltonian commutes with exchange and the wave function must transform with a definite sign. Bosons have integer spin and symmetric states. Fermions have half-integer spin and antisymmetric states. For two electrons in distinct spatial orbitals, the antisymmetric spin singlet pairs with a symmetric spatial combination, while the three symmetric triplet spin states pair with an antisymmetric spatial combination. The triplet spatial wave function vanishes when the two electrons coincide, which lowers their Coulomb repulsion. This is an exchange correlation, not a new force. Here is a common misconception to discard: the Pauli exclusion principle is not caused by a special repulsive interaction between electrons. It follows from antisymmetry: a Slater determinant with two identical columns is identically zero. For more particles, build normalized Slater determinants, count spin states, and remember that the total wave function including spin must have the required exchange symmetry.

- **exchange:** Bosons have symmetric states and integer spin; fermions have antisymmetric states and half-integer spin.
- **slater:** A Slater determinant enforces antisymmetry and vanishes when two columns are identical, which is the Pauli exclusion principle.

## [07:41] Time-independent perturbation theory and degeneracy  
`example` · 161 words · est. 64 s
*Concepts:* perturbation-theory
*Visual equation:* `E_n^{(1)}=\langle n|\hat H'|n\rangle,\qquad E_n^{(2)}=\sum_{m\ne n}\frac{|\langle m|\hat H'|n\rangle|^2}{E_n^{(0)}-E_m^{(0)}}`
*Interactive visual:* `InteractiveEquation`

Chapter six introduces time-independent perturbation theory. Write the Hamiltonian as a solvable part plus a small perturbation, and expand energies and wave functions in powers of a coupling parameter. The first-order energy is the expectation value of the perturbation in the unperturbed state. The second-order energy is a sum over all other states, with matrix elements squared divided by the energy difference. For the ground state every denominator is negative, so the second-order shift is always negative. In the interactive two-level panel, compare the exact avoided crossing with the second-order formula. At small coupling over gap the agreement is excellent. Near a degenerate point the expansion fails because the denominator vanishes. For degenerate levels you must build the perturbation matrix inside the degenerate subspace and diagonalize it; its eigenvalues are the physical first-order splittings. When solving problems, exploit parity selection rules, keep track of signs in denominators, and remember that an exact two-level diagonalization is often cleaner than second-order perturbation theory.

- **nondegenerate:** First order is the diagonal matrix element; second order mixes other states and is negative for the ground state.
- **degenerate:** Diagonalize $\hat H'$ inside the degenerate subspace first; its eigenvalues are the first-order splittings.

## [08:45] The variational principle as a controlled upper bound  
`rigor` · 171 words · est. 68 s
*Concepts:* variational-principle
*Visual equation:* `E[\psi]=\frac{\langle\psi|\hat H|\psi\rangle}{\langle\psi|\psi\rangle}\ge E_0`

Chapter seven turns the ground-state energy into a minimization problem. For any normalizable trial state, the Rayleigh quotient is a weighted average of the exact energy eigenvalues, so it can never fall below the true ground-state energy. Equality holds only when the trial state is a ground state. For the harmonic oscillator, take a Gaussian trial state with adjustable width. The kinetic energy grows linearly with the width parameter, while the potential energy falls inversely with it. Minimizing their sum gives the exact ground-state energy one half h-bar omega and the exact Gaussian width. This success occurs because the trial family contains the exact eigenstate. For helium, a screened hydrogenic trial state already captures electron screening and reaches within about one percent of the experimental energy. To bound an excited state, remember the common misconception: you must impose orthogonality to the lower exact states or work in a symmetry sector that excludes them. Otherwise the variational minimum collapses to the ground state and the bound applies only to the ground energy.

- **Proof:** Expand $|\psi\rangle=\sum c_n|\psi_n\rangle$; the Rayleigh quotient is a weighted average of exact energies, bounded below by $E_0$.
- **oscillator:** For $\psi_\alpha\propto e^{-\alpha x^2/2}$, $E(\alpha)=\hbar^2\alpha/(2m)+m\omega^2/(4\alpha)$ is minimized at $\alpha=m\omega/(2\hbar)$ with $E=\hbar\omega/2$.

## [09:53] WKB: semiclassical quantization and tunnelling  
`rigor` · 206 words · est. 82 s
*Concepts:* wkb-approximation
*Visual equation:* `\int_{x_1}^{x_2}p(x)\,dx=\left(n+\tfrac12\right)\pi\hbar,\qquad T\approx e^{-\frac{2}{\hbar}\int\kappa\,dx}`

Chapter eight develops the WKB approximation for slowly varying potentials. Insert a complex exponential with phase S over h-bar into the time-independent Schrödinger equation and expand S in powers of h-bar. At leading order the phase derivative is the classical momentum. At the next order the amplitude is inversely proportional to the square root of momentum. In classically allowed regions the wave oscillates. In forbidden regions the momentum becomes imaginary, the solutions are exponentials, and the decay constant is the square root of two m times potential minus energy divided by h-bar. Matching across smooth turning points gives the quantization condition: the integral of momentum between turning points equals n plus one half times pi h-bar. Barrier transmission is the exponential of minus two times the integral of the decay constant. A nice example is the harmonic oscillator, where the WKB integral equals pi times energy over omega and reproduces the exact spectrum including zero-point energy. But do not apply the soft turning point phase shift blindly to hard walls. For an infinite square well, the naive WKB formula is off by a factor nine over four at the ground state because a hard wall forces the wave function to vanish and changes the reflection phase.

- **ansatz:** Write $\psi=\exp(iS/\hbar)$ and expand $S=S_0+\hbar S_1+\cdots$; the amplitude is proportional to $1/\sqrt{p}$.
- **turning-point:** Across a smooth turning point the phase shift is $\pi/2$; at an infinite hard wall the wave function vanishes and the phase shift is different.

## [11:16] Time-dependent perturbations and the golden rule  
`example` · 184 words · est. 74 s
*Concepts:* fermi-golden-rule
*Visual equation:* `c_f^{(1)}(t)=-\frac{i}{\hbar}\int_0^t\langle f|\hat H'(t')|i\rangle e^{i\omega_{fi}t'}\,dt',\qquad \Gamma=\frac{2\pi}{\hbar}|V_{fi}|^2\rho(E_f)`

Chapter nine lets the perturbation depend on time. In the interaction picture, the first-order amplitude for a transition from state i to state f is minus i over h-bar times the time integral of the matrix element, weighted by the phase factor e to the i omega fi t. Squaring gives the transition probability, valid while it stays much smaller than one. For a constant perturbation switched on abruptly for a duration T, the probability is proportional to sine squared of energy difference times T over two h-bar, divided by the energy difference squared. At short times it grows quadratically; at longer times it shows oscillations. When the final states form a dense continuum, averaging the rapidly oscillating sine squared produces the delta function in energy conservation and yields Fermi's golden rule: the rate is two pi over h-bar times the squared matrix element times the density of final states. For a resonant harmonic drive, the rotating wave approximation gives Rabi oscillations between two levels. Always check whether the first-order probability remains small; when it approaches one, a two-level or nonperturbative treatment is required.

- **sudden:** A constant perturbation switched on for time $T$ gives $P=(4|V_{fi}|^2/\Delta E^2)\sin^2(\Delta E\,T/2\hbar)$.
- **golden-rule:** For a dense continuum and weak long-lived drive, the squared sinc averages to a delta function in energy and yields the golden rule.

## [12:29] The adiabatic theorem and the Berry phase  
`rigor` · 224 words · est. 90 s
*Concepts:* adiabatic-berry
*Visual equation:* `\gamma_n=i\oint\langle n(\mathbf R)|\nabla_{\mathbf R}n(\mathbf R)\rangle\cdot d\mathbf R`

Chapter ten treats a Hamiltonian that changes slowly through a parameter space. If the gap to other levels never closes, the adiabatic theorem says the system remains in its instantaneous eigenstate. After a closed cycle it returns with a phase that has two parts. The dynamic phase is minus the time integral of the instantaneous energy divided by h-bar. The geometric Berry phase is the loop integral of i times the inner product of the instantaneous eigenstate with its parameter gradient. The Berry phase depends only on the path in parameter space, not on how fast it is traversed, and modulo two pi it is gauge invariant. For a spin one half in a magnetic field that slowly traces a cone, the ground state picks up minus one half of the enclosed solid angle; the sign depends on the sense of rotation. A common misconception is that the Berry phase is a mere gauge choice with no physical consequences. In fact gauge transformations shift it only by multiples of two pi for a closed loop, and its interference effects are measurable. It appears in molecular conical intersections, in spin interferometry, and in topological band theory through the Chern number. When solving problems, write the instantaneous eigenstates, compute the Berry connection, integrate around the loop, and check the degenerate points where the adiabatic theorem fails.

- **theorem:** If the gap stays open and the Hamiltonian changes slowly, the state tracks the instantaneous eigenstate up to dynamic and geometric phases.
- **spin:** For spin one half in a magnetic field tracing a cone of solid angle $\Omega$, the ground-state Berry phase is $-\Omega/2$.

## [13:59] Scattering, partial waves, and the Born approximation  
`example` · 231 words · est. 92 s
*Concepts:* scattering-amplitude
*Visual equation:* `f_B(\theta)=-\frac{m}{2\pi\hbar^2}\int e^{-i\mathbf q\cdot\mathbf r'}V(\mathbf r')\,d^3r',\qquad \frac{d\sigma}{d\Omega}=|f(\theta)|^2`

Chapter eleven connects quantum mechanics to scattering experiments. Far from the target, the wave function is an incident plane wave plus an outgoing spherical wave whose coefficient is the scattering amplitude. The differential cross section is the squared modulus of that amplitude, and the total cross section is its integral over solid angles. In the first Born approximation, the amplitude is the Fourier transform of the potential evaluated at the momentum transfer. For a Yukawa potential, the integral is elementary and gives a rational function of momentum transfer squared plus the screening mass squared. Taking the screening mass to zero reproduces Rutherford scattering, with its characteristic inverse fourth power of sine theta over two. The total Coulomb cross section diverges at small angles because the potential has infinite range; screening cuts it off. When the potential is strong or the energy is low, use a partial wave expansion instead. Each angular momentum channel is described by a phase shift delta ell, the amplitude is a sum over Legendre polynomials weighted by sine delta ell, and unitarity bounds each term. The optical theorem relates the total cross section to the imaginary part of the forward amplitude. The Born approximation is the leading term of a Born series; it fails for strong potentials and for the long-range Coulomb potential, where infinite-range distortion must be treated exactly even though the differential formula looks simple.

- **born:** Valid when the potential is weak compared with the kinetic energy or varies rapidly relative to the wavelength; it is the Fourier transform of $V$ at momentum transfer $\mathbf q$.
- **coulomb:** For $V=-k_C/r$, the Born amplitude gives the Rutherford cross section $k_C^2/(16E^2\sin^4(\theta/2))$.

## [15:31] Entanglement, Bell, and the density operator  
`misconception` · 184 words · est. 74 s
*Concepts:* bell-inequality
*Visual equation:* `|\Psi^-\rangle=\frac{1}{\sqrt2}(|\uparrow\downarrow\rangle-|\downarrow\uparrow\rangle),\qquad E(\hat{\mathbf a},\hat{\mathbf b})=-\hat{\mathbf a}\cdot\hat{\mathbf b},\qquad |S|\le 2\sqrt2`

Chapter twelve steps back to interpret the formalism. Two spin one half particles in the singlet state have perfectly anticorrelated spins along any common axis, and their correlation along two different directions is minus the dot product of the unit vectors. Bell's theorem shows that no local hidden variable theory can reproduce all such correlations. The CHSH combination of four correlators is bounded by two for any local hidden variable model, while quantum mechanics reaches two times the square root of two with suitable measurement angles. Loophole-free experiments confirm the violation. The density operator generalizes pure states to mixtures, with trace one and trace of rho squared less than one for mixed states, and tracing out one subsystem of an entangled pair produces a mixed reduced state. A crucial misconception is that entanglement allows faster-than-light communication. It does not. The outcome probabilities on either side are independent of the distant measurement setting; the correlations appear only when the two classical records are compared. Collapse is a conditional probability update, not a signal. Quantum key distribution, quantum computing, and decoherence all build on these facts.

- **chsh:** Quantum mechanics allows $|S|$ up to $2\sqrt2\approx2.828$; local hidden variables obey $|S|\le2$.
- **density:** A mixed state has $\operatorname{Tr}\rho^2<1$; tracing out one particle of an entangled pair leaves a mixed reduced density matrix.

## [16:45] Where the solutions toolkit is used in research  
`research` · 161 words · est. 64 s
*Concepts:* perturbation-theory, variational-principle, scattering-amplitude, bell-inequality

The methods in this companion are active research tools. Variational quantum eigensolvers and neural network wave functions, such as FermiNet and PauliNet, minimize the Rayleigh quotient over parameterized many-body states to approximate molecular ground energies. Coupled cluster theory is a sophisticated resummation of perturbation theory, and density functional theory uses variational principles for the electron density. The WKB connection formula reappears in semiclassical tunnelling, field emission, and the decay of metastable states. Time-dependent perturbation theory underlies atomic spectroscopy and the design of laser pulses, while the adiabatic Berry phase connects to topological insulators, cold atom interferometry, and holonomic quantum gates. In scattering, modern amplitude methods use unitarity and analyticity to compute particle interactions without computing every Feynman diagram, and neutron and X-ray scattering remain standard probes of condensed matter structure. Bell tests and entanglement distillation form the basis of quantum communication, and quantum error correction uses entangled codes to suppress decoherence. The same few mathematical structures keep returning in new settings.

- **methods:** Perturbation theory, variational Monte Carlo, and neural-network wave functions all optimize or expand the energy functional under a Hamiltonian.
- **technologies:** Bell tests, quantum error correction, topological phases, and scattering amplitude methods connect textbook calculations to current experiments.

## [17:50] Active recall: wave functions and normalization  
`recall` · 23 words · est. 9 s
*Concepts:* born-rule

**Question:** Active recall. What does the Born rule say about a wave function, and what two conditions must a physical bound-state wave function satisfy?

*Model answer (revealed after the thinking pause):* The Born rule says the probability density is the squared modulus of the normalized wave function, so the probability in an interval is the integral of psi squared over that interval. A bound state must be normalizable and satisfy the boundary conditions of its potential, including continuity and vanishing at infinite walls.

## [17:59] Answer: the Born rule and normalizability  
`recall` · 96 words · est. 38 s
*Concepts:* born-rule

Answer. The Born rule states that the probability density for finding the particle at position x is the squared modulus of the wave function, and the probability in an interval is the integral of that density over the interval. A physical bound-state wave function must be normalizable, so the integral of its squared modulus over all space equals one, and it must satisfy the boundary conditions imposed by the potential, such as vanishing at infinite walls and being continuous with a continuous derivative wherever the potential is finite. A global phase does not change any probability.

## [18:37] Active recall: perturbation theory  
`recall` · 23 words · est. 9 s
*Concepts:* perturbation-theory

**Question:** Active recall. Write the first-order and second-order energy shifts in non-degenerate perturbation theory, and explain why a degenerate level requires a different procedure.

*Model answer (revealed after the thinking pause):* The first-order shift is the expectation value of the perturbation in the unperturbed state. The second-order shift is a sum over other states of the squared matrix element divided by the unperturbed energy difference. A degenerate level requires diagonalizing the perturbation matrix inside the degenerate subspace because the energy denominators vanish and arbitrary basis states are not the correct zeroth-order states.

## [18:46] Answer: perturbation shifts and degeneracy  
`recall` · 121 words · est. 48 s
*Concepts:* perturbation-theory

Answer. The first-order energy shift is the diagonal matrix element of the perturbation in the unperturbed state. The second-order shift is the sum over all other unperturbed states of the squared modulus of the off-diagonal matrix element divided by the difference between the unperturbed energy of the state and that of the intermediate state. For the ground state this second-order shift is negative. When the unperturbed level is degenerate, the energy denominators vanish, so the simple formulas fail. Instead, build the matrix of the perturbation within the degenerate subspace using any orthonormal basis, diagonalize it, and use its eigenvalues as the first-order splittings and its eigenvectors as the correct zeroth-order states. Then apply non-degenerate perturbation theory to the remaining small splittings.

## [19:35] Synthesis: from the wave function to entanglement  
`synthesis` · 171 words · est. 68 s
*Concepts:* schrodinger-equation, perturbation-theory, variational-principle, wkb-approximation, scattering-amplitude, bell-inequality
*Visual equation:* `i\hbar\,\partial_t\Psi=\hat H\Psi,\qquad \frac{d\sigma}{d\Omega}=|f(\theta)|^2,\qquad |S|\le2\sqrt2`

Let us gather the whole route. The wave function carries probability amplitudes, and the Schrödinger equation determines their evolution. Separating variables yields stationary states for solvable potentials, and Hilbert space language turns those solutions into eigenstates, commutators, and uncertainty relations. Three dimensions adds angular momentum and the hydrogen spectrum. Identical particles impose exchange symmetry, producing bosons, fermions, and the Pauli principle. Approximation methods then extend the reach beyond exact solutions: perturbation theory for weak couplings, the variational principle for ground-state bounds, and WKB for slowly varying potentials and tunnelling. Time dependence adds transitions, Fermi's golden rule, and the adiabatic Berry phase. Scattering theory connects wave functions to measurable cross sections, with the Born approximation as the weak-potential limit. Finally, entanglement and Bell's theorem expose the nonclassical correlations at the heart of the formalism, while the density operator describes mixtures and reduced systems. When you face a new exercise in the manual, first ask which structure it tests. That habit, more than memorizing formulas, is what the solutions are designed to build.

- **arc:** Wave function → stationary states → Hilbert space → hydrogen → identical particles → perturbation → variational → WKB → time dependence → Berry phase → scattering → entanglement.
- **checks:** Normalize, impose boundary conditions, nondimensionalize, verify limiting cases, and track the small parameter controlling every approximation.
