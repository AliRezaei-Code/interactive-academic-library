# Quantization of the Free Electromagnetic Field: Photons and Gauge Invariance

**Book:** `landau-qed`  
**Lecture:** `quantization-of-the-electromagnetic-field`  
**Chapter:** `quantization-of-the-electromagnetic-field`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2089 · **Estimated narration time:** 14 min at 150 wpm

> A lecture following Landau and Lifshitz on quantizing the free electromagnetic field: transverse plane-wave oscillators, photons, zero-point energy, thermal occupation, and how gauge invariance removes the scalar and longitudinal modes.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From Maxwell's waves to photons  
`opening` · 140 words · est. 56 s
*Concepts:* photons, field-modes

Classical electromagnetism describes light as a continuous field, but the photoelectric effect, Compton scattering, and the blackbody spectrum force us to count light in discrete quanta. In this lecture we follow the opening chapter of Landau and Lifshitz on quantum electrodynamics. The strategy is disarmingly concrete. Put the free electromagnetic field in a large box, expand it into plane waves, and notice that each allowed wave behaves like an independent harmonic oscillator. Quantizing each oscillator produces photons with energy h-bar omega, momentum h-bar k, and zero rest mass. At the same time a subtlety appears. The vector potential has more components than the physical field, and gauge invariance removes the extras. Understanding how the scalar and longitudinal modes disappear will clarify why a photon has exactly two polarizations and why gauge invariance is the organizing principle of modern particle physics.

## [00:56] Many strings in a box  
`intuition` · 148 words · est. 59 s
*Concepts:* field-modes, coulomb-gauge

Think of a guitar string fixed at both ends. It supports a discrete set of standing waves, and each one oscillates harmonically at its own frequency. The electromagnetic field in a box behaves in a similar way. Periodic boundary conditions allow only certain wavevectors, spaced according to the size of the box. For every wavevector there are two independent directions in which the electric field can oscillate, both perpendicular to the direction of travel. Each of these transverse modes is an independent harmonic oscillator. Its frequency is the speed of light times the magnitude of the wavevector. This is why quantizing the electromagnetic field is not fundamentally harder than quantizing a collection of molecules or springs: we already know how to quantize a harmonic oscillator. The only new questions are how the modes are normalized and what happens to the components of the potential that are not transverse.

- **Notation:** A box of volume V with periodic boundary conditions allows only discrete wavevectors k. For each k there are two independent polarization directions perpendicular to k.
- **Why does this work?:** A guitar string supports discrete standing waves, each behaving as an oscillator. The electromagnetic field is the same idea in three dimensions, with two independent transverse oscillations for every wavevector.

## [01:55] The classical field in Coulomb gauge  
`rigor` · 168 words · est. 67 s
*Concepts:* coulomb-gauge, field-modes
*Visual equation:* `\mathbf A(\mathbf r,t)=\sum_{\mathbf k,\lambda}\sqrt{\frac{\hbar}{2\varepsilon_0 V\omega_k}}\,\mathbf e_{\mathbf k\lambda}\left[a_{\mathbf k\lambda}e^{i(\mathbf k\cdot\mathbf r-\omega_k t)}+a^\dagger_{\mathbf k\lambda}e^{-i(\mathbf k\cdot\mathbf r-\omega_k t)}\right]`

Let us set up the classical field carefully. In vacuum, the electric field is minus the gradient of the scalar potential minus the time derivative of the vector potential, and the magnetic field is the curl of the vector potential. A gauge transformation shifts the vector potential by a spatial gradient and the scalar potential by minus a time derivative, leaving both fields unchanged. We choose the Coulomb gauge, setting the scalar potential to zero and requiring the divergence of the vector potential to vanish. Then the vector potential satisfies the wave equation, and its plane-wave expansion runs over discrete wavevectors in the box and two transverse polarization vectors for each wavevector. The frequency is c times the magnitude of k. The normalization factor in front of each mode is chosen so that, once the mode amplitude is promoted to an operator, the canonical commutator is simply one. We will use creation and annihilation operators with commutator equal to one for matching wavevector and polarization, and zero otherwise.

- **Prerequisites:** You need the relation between potentials and fields, the gauge transformation that adds a gradient to the vector potential and subtracts a time derivative from the scalar potential, and the harmonic oscillator ladder algebra.
- **Notation:** The electric field is minus the time derivative of A, and the magnetic field is the curl of A. In Coulomb gauge the scalar potential vanishes and the divergence of A is zero.

## [03:02] Each mode becomes an oscillator  
`rigor` · 163 words · est. 65 s
*Concepts:* photons, zero-point-energy
*Visual equation:* `H=\sum_{\mathbf k,\lambda}\hbar\omega_k\left(a^\dagger_{\mathbf k\lambda}a_{\mathbf k\lambda}+\tfrac12\right)`
*Interactive visual:* `InteractiveEquation`

Now quantize. The mode amplitudes become operators, with the annihilation operator lowering the oscillator quantum number and the creation operator raising it. Substituting the operator mode expansion into the classical field energy gives a sum over independent oscillators. Each mode contributes h-bar omega times the product of creation and annihilation operators plus one half. Because the creation and annihilation operators do not commute, we can rewrite this as h-bar omega times the number operator plus one half. The number operator has eigenvalues zero, one, two, and so on. Increasing the occupation of a mode by one adds energy h-bar omega and momentum h-bar k. That quantum is a photon. The occupation number is not bounded, which is the statement that photons are bosons. The energy and momentum operators also let us read off the photon dispersion relation immediately: energy equals h-bar omega, which equals h-bar c times the magnitude of k, which equals the magnitude of momentum times c. The photon is massless.

- **Proof:** Integrate the classical energy density over the box. Different wavevectors and polarizations are orthogonal, so the integral splits into independent oscillator terms. Replacing the amplitudes by operators gives the quantum Hamiltonian.
- **Example:** A ten milliwatt beam at 532 nanometres emits about 2.68 times ten to the sixteenth photons per second, each with energy 2.331 electronvolts.

## [04:07] Zero-point energy and the vacuum  
`rigor` · 152 words · est. 61 s
*Concepts:* zero-point-energy, photons
*Visual equation:* `E_\gamma=\hbar\omega=\hbar c|\mathbf k|=pc,\qquad E_0=\sum_{\mathbf k,\lambda}\tfrac12\hbar\omega_k`

Every harmonic oscillator has a ground-state energy of one half h-bar omega, and the electromagnetic field is no exception. Even in the vacuum, every mode carries one half h-bar omega, and the electric and magnetic fields fluctuate. Summed over all modes in an infinite volume, this zero-point energy is infinite. That sounds like a disaster, but the constant is the same for every state of the field in a fixed box, so it cancels from every energy difference between states. The standard procedure, normal ordering, simply subtracts it. The zero-point energy becomes physically meaningful when the allowed modes depend on boundary conditions. Place two conducting plates close together and certain long-wavelength modes no longer fit between them, changing the zero-point energy as a function of plate separation. The resulting force is the Casimir effect, and it has been measured accurately. It is a direct signature of the half h-bar omega per mode.

- **Why does this work?:** Every oscillator keeps one half h-bar omega in its ground state. The sum over infinitely many modes diverges, but the constant is the same for all states and drops out of transition energies. Changes in the total zero-point energy due to boundaries are finite and produce the Casimir effect.
- **Notation:** Normal ordering moves all creation operators to the left of annihilation operators and discards the constant left over. Each photon then contributes exactly h-bar omega above the vacuum.

## [05:08] A carbon-dioxide laser mode at room temperature  
`example` · 197 words · est. 79 s
*Concepts:* photons, zero-point-energy
*Visual equation:* `\bar n=\frac{1}{e^{\hbar\omega/(k_BT)}-1},\qquad U=\hbar\omega\left(\bar n+\tfrac12\right)`

Let us put numbers to the formulas using a carbon-dioxide laser wavelength of 10.6 micrometres at room temperature, 300 kelvin. First compute the energy of one photon. Using h c equals 1239.84 electronvolt nanometres, dividing by 10600 nanometres gives 0.11697 electronvolts, or 1.874 times ten to the minus twenty joules. Next form the dimensionless ratio h-bar omega divided by Boltzmann's constant times temperature. It equals h c divided by Boltzmann's constant, which is 0.014388 metre kelvin, divided by wavelength times temperature. With wavelength 10.6 micrometres and temperature 300 kelvin, the ratio is 4.5245. The mean photon number is one over the exponential of 4.5245 minus one, which is one over 91.25, or 0.01096. The mode is empty almost all the time. The zero-point energy is half of 0.11697, namely 0.05848 electronvolts. The thermal part is the mean photon number times photon energy, about 0.001282 electronvolts, only 2.2 per cent of the zero-point energy. The total mean energy is 0.05977 electronvolts. At room temperature an infrared mode is overwhelmingly in its vacuum state. Thermal photons become plentiful only when temperature rises enough that k T is comparable to the photon energy, or when the wavelength is long enough.

- **Example:** For a 10.6 micrometre mode at 300 kelvin, one photon has energy 0.11697 electronvolts, the dimensionless ratio h-bar omega over k T is 4.5245, and the mean photon number is 0.01096.
- **Proof:** The thermal occupation of an oscillator at temperature T follows from summing n times Boltzmann's exponential of minus n h-bar omega over k T. The geometric series gives one over the exponential of h-bar omega over k T minus one.

## [06:27] Why gauge invariance removes two modes  
`misconception` · 197 words · est. 79 s
*Concepts:* gauge-invariance, coulomb-gauge, helicity
*Visual equation:* `A_\mu\to A_\mu+\partial_\mu\chi,\qquad F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu`

A common question is why the photon has only two polarizations when the vector potential has three spatial components, or four spacetime components. The answer is gauge invariance combined with Gauss's law. Start with the four-potential. A gauge transformation adds a spacetime gradient to it and changes no fields, so the potential contains redundant information. In the canonical formalism the scalar potential has zero conjugate momentum; it is not a dynamical variable at all. The equation obtained by varying it is Gauss's law, which says that in empty space the divergence of the electric field is zero. That constraint removes the longitudinal component. In Coulomb gauge we solve both constraints before quantizing: the scalar potential is zero and the vector potential is divergence-free, so for each wavevector only the two components perpendicular to it remain. In a covariant treatment one keeps all four components and imposes a physical-state condition, the Gupta-Bleuler condition, which pairs scalar and longitudinal quanta so that their negative-norm contributions cancel from every observable. The Ward identity guarantees this cancellation and is the quantum expression of current conservation. The two surviving modes are the transverse polarizations, corresponding to helicity plus one and minus one.

- **Proof:** The scalar potential has no canonical momentum, so it is not dynamical. Gauss's law constrains the longitudinal electric field to vanish in free space. In Coulomb gauge only the two components of the vector potential perpendicular to k remain independent.
- **Why does this work?:** Gauge invariance is a redundancy of description, not a symmetry relating different physical states. Physical states are equivalence classes under gauge transformations, and the two transverse polarizations label those classes.

## [07:46] The photon has no rest mass  
`misconception` · 194 words · est. 78 s
*Concepts:* photons, helicity

It is tempting to say that because a photon has energy h nu, it must have rest mass h nu over c squared by Einstein's most famous formula. That conflates rest energy with total energy. The relativistic dispersion relation says energy squared equals momentum squared times c squared plus rest mass squared times c to the fourth. A photon obeys energy equals momentum times c, which forces the rest mass to be zero. It has no rest frame; it moves at the speed of light in every inertial frame. The quantity h nu over c squared is the inertial equivalent of its energy, not a rest mass. This matters for polarization. A massive spin-one particle, such as a heavy vector meson or a hypothetical massive photon described by a Proca field, has three spin states: two transverse polarizations and one longitudinal polarization along the momentum. For a massless gauge boson the longitudinal state is removed by gauge invariance, leaving the two helicities plus and minus one. If the photon had a tiny mass, gauge invariance would be broken and a third polarization would appear. Experimental bounds show that any photon mass is fantastically small.

- **Why does this work?:** A massive spin-one particle has three spin states and a longitudinal polarization. Gauge invariance forbids a mass term for the electromagnetic field, and the absence of a third photon polarization is a direct consequence of masslessness.
- **Example:** A Proca field with a mass term breaks gauge invariance. Its constraint removes only one component of the four-potential, leaving two transverse and one longitudinal degree of freedom.

## [09:03] Cavity QED, Casimir forces, and the Standard Model  
`research` · 176 words · est. 70 s
*Concepts:* gauge-invariance, zero-point-energy, photons

The oscillator-mode picture is the working language of modern quantum optics. Place an atom or a superconducting qubit inside a resonator and only a few electromagnetic modes interact with it. The Jaynes-Cummings model, built from exactly the creation and annihilation operators we used, describes a two-level system exchanging excitations with a single mode. It predicts vacuum Rabi oscillations and photon blockade, both observed in cavity and circuit QED. The zero-point energy becomes measurable through the Casimir effect, where conducting plates alter the mode spectrum and produce a force from the change in vacuum energy. Gauge invariance shapes how photons couple to matter: the minimal coupling prescription replaces momentum by momentum minus charge times vector potential, and the resulting Ward identities tie scattering amplitudes to conservation of electric charge. In the Standard Model the photon is the massless gauge boson of the electromagnetic U one group. In photonic quantum information, the two transverse polarizations and two spatial rails are the physical encodings of qubits, and the absence of a longitudinal photon is a resource, not a nuisance.

- **AI / research connection:** The same oscillator algebra and entropy-free unitary evolution underpin photonic quantum computing, where the two transverse polarizations and spatial modes encode qubits, and cavity QED, where a single atom and a single mode exchange excitations coherently.

## [10:14] Active recall: why two photon polarizations?  
`recall` · 20 words · est. 8 s
*Concepts:* gauge-invariance, helicity

**Question:** Active recall. Why does the free electromagnetic field have exactly two photon polarizations per wavevector instead of three or four?

*Model answer (revealed after the thinking pause):* Gauge invariance and Gauss's law remove two of the four potential components: the scalar potential is non-dynamical with vanishing canonical momentum, and the Gauss constraint eliminates the longitudinal electric field. In Coulomb gauge only the two transverse components of the vector potential remain, giving two oscillators and helicities plus and minus one. In covariant quantization the extra scalar and longitudinal quanta cancel from observables via the Gupta-Bleuler condition and Ward identities. A massive spin-one field would keep a third longitudinal mode because its mass term breaks gauge invariance.

## [10:22] Answer: constraints and gauge redundancy  
`recall` · 148 words · est. 59 s
*Concepts:* gauge-invariance, coulomb-gauge

The potential has four spacetime components, but two are redundant. First, the scalar potential has no conjugate momentum because the free Maxwell Lagrangian contains no time derivative of it. Varying it gives Gauss's law, a constraint that forces the divergence of the electric field to vanish in empty space and removes the longitudinal polarization. Second, gauge transformations shift the potential by a spacetime gradient without changing the fields, so one canonical pair per mode is pure gauge. In Coulomb gauge we solve these constraints before quantizing: the scalar potential is zero and the vector potential is divergence-free, so only the two components in the plane perpendicular to the wavevector remain as independent oscillators. In a covariant treatment the four modes are kept with an indefinite metric, and the Gupta-Bleuler condition identifies the scalar and longitudinal quanta as unphysical; the Ward identity ensures they cancel in all physical amplitudes.

## [11:21] Active recall: quantized mode energy and photon number  
`recall` · 28 words · est. 11 s
*Concepts:* photons, zero-point-energy

**Question:** Active recall. What are the energy and momentum of a photon in mode k with polarization lambda, and how does the thermal mean photon number depend on temperature?

*Model answer (revealed after the thinking pause):* A photon in mode k, lambda has energy h-bar omega sub k, where omega sub k equals c times the magnitude of k, and momentum h-bar k. Its occupation number is an integer, so a mode with N photons has energy h-bar omega times N plus one half. At temperature T the mean occupation is one over the exponential of h-bar omega over k T minus one, the Bose-Einstein distribution; it approaches one over the exponential in the high-frequency limit and k T over h-bar omega in the low-frequency classical limit.

## [11:32] Answer: mode energy and Bose-Einstein occupation  
`recall` · 164 words · est. 66 s
*Concepts:* photons, zero-point-energy

For a given wavevector k and polarization lambda, the frequency is omega equals c times the magnitude of k. One photon carries energy h-bar omega and momentum h-bar k. The mode occupation N is a non-negative integer, so the mode energy is h-bar omega times N plus one half; the half is zero-point energy and cancels from transition energies, while adding one to N costs exactly h-bar omega. Because photons are bosons, a mode at thermal equilibrium with walls at temperature T has mean occupation one over the exponential of h-bar omega divided by k T, minus one. When the photon energy is much larger than k T, the occupation is exponentially small, as for the ten point six micrometre mode at room temperature, where it is only about one per cent. When the photon energy is much smaller than k T, the occupation is large and approximately k T divided by h-bar omega, recovering classical equipartition with mean energy close to k T.

## [12:38] Synthesis: oscillators, photons, and gauge invariance  
`synthesis` · 194 words · est. 78 s
*Concepts:* field-modes, photons, gauge-invariance, zero-point-energy, helicity
*Visual equation:* `\mathcal L=-\tfrac14 F_{\mu\nu}F^{\mu\nu},\qquad A_\mu\to A_\mu+\partial_\mu\chi`
*Interactive visual:* `InteractiveEquation`

Let us bring the lecture together. The free electromagnetic field becomes simple when we expand it in a box: for each wavevector and each of the two transverse polarizations there is an independent harmonic oscillator with frequency c times the magnitude of k. Quantizing these oscillators gives creation and annihilation operators, a Hamiltonian equal to a sum of h-bar omega times occupation number plus one half, and a momentum operator equal to a sum of h-bar k times occupation number. The quanta are photons: bosons with energy h-bar omega, momentum h-bar k, zero rest mass, and helicity plus or minus one. The ground state retains one half h-bar omega per mode; the infinite total is unobservable by itself but its boundary-dependent differences produce the Casimir effect. Gauge invariance is the principle that keeps the description consistent. The potential is a redundant encoding of the field, the scalar potential is constrained by Gauss's law, and the longitudinal and scalar quanta decouple from physical amplitudes through the Ward identity. From here, quantum electrodynamics couples this quantized free field to electrons and positrons, and the same gauge principle, generalized to non-Abelian groups, organizes the entire Standard Model.

- **Prerequisites:** Before moving on, make sure you can write the mode expansion, derive the harmonic oscillator Hamiltonian from it, and explain why only two polarizations survive.
