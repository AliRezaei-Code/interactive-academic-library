# Elementary Excitations and Landau's Theory of Superfluidity

**Book:** `landau-stat-phys-2`  
**Lecture:** `superfluidity-landau`  
**Chapter:** `superfluidity-landau`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2651 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on Chapter III of Landau and Lifshitz's Statistical Physics, Part 2: Landau's phonon-roton spectrum of superfluid helium, the critical velocity derived from energy and momentum conservation, and the two-fluid model with its normal density from phonons and rotons.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] A liquid that refuses to feel friction  
`opening` · 129 words · est. 52 s
*Concepts:* elementary-excitation, two-fluid-model
*Visual equation:* `\rho = \rho_s + \rho_n`
*Interactive visual:* `InteractiveEquation`

Below 2.17 kelvin, liquid helium-four becomes a superfluid. It flows through fine capillaries without pressure drop, creeps up the walls in a thin film, and transmits heat as a wave. How can a strongly interacting liquid behave this way? Landau's answer is to stop tracking atoms and track the low-lying excitations of the liquid instead. These collective modes form a dilute gas of quasiparticles with a characteristic dispersion curve. In this lecture we meet the phonon-roton spectrum, derive the Landau critical velocity from energy and momentum conservation, and build the two-fluid model in which thermally excited quasiparticles make up the normal component. Along the way we will compute the roton gap, evaluate the critical speed near fifty-eight metres per second, and calculate how the normal density grows with temperature.

## [00:51] Why excitations are the right variables  
`intuition` · 177 words · est. 71 s
*Concepts:* elementary-excitation

Imagine a crowded dance floor where every dancer is locked into a collective pattern. You cannot move one dancer without pushing all the neighbours. The cheapest way to disturb the whole floor is to send organized waves across it. A long wavelength disturbance is a sound wave, a phonon. A short wavelength collective disturbance near the interparticle spacing is what Landau called a roton. At low temperature only a few of these waves are excited. Because they are dilute, they pass through one another mostly without interacting, and the liquid behaves as a gas of independent quasiparticles rather than a gas of atoms. The occupation of a bosonic mode at temperature T is the Bose-Einstein distribution with zero chemical potential, one over exp epsilon over k T minus one, because quasiparticles can be created and destroyed freely. The small ratio of quasiparticle density to atomic density is the reason this ideal-gas picture works so well at low temperature. Near the lambda transition the density of excitations becomes large, interactions matter, and the simple quasiparticle gas breaks down.

- **Notation:** An elementary excitation has momentum p and energy epsilon of p measured from the ground state. Excitations are bosons and their number is not conserved, so their thermal occupation has zero chemical potential.
- **Example:** At one kelvin the number density of rotons is about nine times ten to the twenty-fourth per cubic metre, while the atomic density of liquid helium is about two times ten to the twenty-eighth. There are roughly two thousand atoms for every roton.

## [02:02] The phonon-roton dispersion curve  
`rigor` · 219 words · est. 88 s
*Concepts:* phonon-roton-spectrum
*Visual equation:* `\varepsilon(p) = \Delta + \frac{(p-p_0)^2}{2\mu}`
*Interactive visual:* `InteractiveEquation`

The excitation spectrum of superfluid helium has two celebrated features. At long wavelength, translational invariance forces the energy to be linear in momentum, epsilon equals c p, where c is the speed of sound, about 238 metres per second. At finite momentum near 1.92 inverse angstroms, the curve dips to a local minimum called the roton minimum. Near that minimum the dispersion is parabolic, delta plus p minus p zero squared over two mu. The gap delta over Boltzmann's constant is 8.65 kelvin, or 0.745 millielectronvolts, and the effective mass mu is about 0.16 of a helium atomic mass. Rotons are not bound helium pairs; they are collective modes of the liquid whose wavelength is comparable to the spacing between atoms. The full curve measured by inelastic neutron scattering joins the phonon and roton pieces and has a small maximum between them called the maxon. Landau originally inferred the roton minimum from thermodynamic data, especially the exponential behaviour of the specific heat. Feynman gave a variational picture in terms of density fluctuations at the wave vector where the static structure factor peaks, and neutron scattering later confirmed the minimum directly. The interactive widget shows how the gap, the roton momentum, and the effective mass shift the slope at the minimum and the true minimum of epsilon divided by p.

- **Notation:** At small momentum the spectrum is linear, epsilon equals c times p, with c about 238 metres per second. Near the roton minimum at momentum p zero, the curve is parabolic, gap delta plus p minus p zero squared over two mu.
- **Example:** For helium-four the roton parameters are delta over k equals 8.65 kelvin, which is 0.745 millielectronvolts, p zero over h-bar equals 1.92 inverse angstroms, and mu equals 0.16 helium atomic masses.

## [03:30] Deriving the Landau critical velocity  
`rigor` · 236 words · est. 94 s
*Concepts:* landau-criterion
*Visual equation:* `v_c = \min_p \frac{\varepsilon(p)}{p}`
*Interactive visual:* `InteractiveEquation`

Now derive the criterion that makes a superfluid frictionless. Work in the rest frame of the liquid at zero temperature, and let a body of large mass M move through it with velocity v. If the motion is truly dissipationless the body keeps its velocity forever. The first possible dissipative event is the emission of one elementary excitation with momentum p and energy epsilon of p. Momentum conservation says the body recoils to v minus p over M. Substitute that into energy conservation. The energy difference between the initial and final states of the body is velocity dot p minus p squared over two M. For a macroscopic body the recoil term is negligible, so the excitation must be paid for entirely by the work velocity dot p. Since velocity dot p is at most v times p, an excitation can be created only if v is at least epsilon of p divided by p. If the body speed is below the minimum of that ratio over the whole spectrum, no momentum satisfies the condition and the liquid cannot absorb energy by creating a single excitation. The flow is then frictionless in the Landau sense. Draw a straight line from the origin of the dispersion plot with slope v; it meets the curve only when its slope reaches the smallest slope of a chord from the origin to the curve. That slope is the critical velocity.

- **Proof:** Suppose a heavy body moves through the liquid at zero temperature and emits one excitation of momentum p and energy epsilon. Momentum conservation fixes the recoil of the body. Energy conservation then requires velocity dot p minus p squared over two M to equal epsilon. For a heavy body the recoil is negligible, so velocity dot p must be at least epsilon.
- **Why does this work?:** The largest possible value of velocity dot p is v times p, achieved when the excitation momentum is parallel to the velocity. So an excitation can be created only if v is at least epsilon over p for some momentum. The smallest such ratio is the critical velocity.

## [05:04] Worked example: critical velocity of helium-II  
`example` · 247 words · est. 99 s
*Concepts:* landau-criterion, phonon-roton-spectrum
*Visual equation:* `p_* = \sqrt{p_0^2 + 2\mu\Delta}, \qquad v_c = \frac{\varepsilon(p_*)}{p_*}`

Let us compute the critical velocity for helium-two. First convert the roton gap. Boltzmann's constant times 8.65 kelvin is 1.19426 times ten to the minus 22 joules, or 0.7454 millielectronvolts. The roton momentum is h-bar times 1.92 times ten to the tenth inverse metres, which is 2.02478 times ten to the minus 24 kilogram metres per second. The effective mass is 0.16 times the helium mass, 1.06344 times ten to the minus 27 kilograms. At the roton minimum itself the ratio delta over p zero is 1.19426 times ten to the minus 22 divided by 2.02478 times ten to the minus 24, which is 58.98 metres per second. But this is not quite the minimum of epsilon over p. Differentiate the ratio, delta plus p minus p zero squared over two mu, all divided by p. Setting the derivative to zero gives p star squared equals p zero squared plus two mu delta. The correction factor two mu delta over p zero squared is 0.06196, so p star over p zero is 1.03051, or 1.03051 times the roton momentum, 2.08656 times ten to the minus 24 kilogram metres per second. The energy at p star is delta plus the small quadratic piece, 1.21221 times ten to the minus 22 joules, or 0.7566 millielectronvolts. Dividing energy by momentum gives 58.10 metres per second. Compare this with the phonon slope, 238 metres per second, which is about four times larger. The roton minimum therefore sets the Landau critical velocity.

- **Example:** Convert the gap 8.65 kelvin to 1.194 times ten to the minus 22 joules and the roton momentum to 2.025 times ten to the minus 24 kilogram metres per second. The ratio delta over p zero is 58.98 metres per second, and the true minimum is 58.10 metres per second.
- **Why does this work?:** The minimum of epsilon divided by p is not exactly at p zero. Differentiating the ratio of the parabolic dispersion to p gives p star squared equals p zero squared plus two mu delta, so p star is about three percent above p zero.

## [06:43] The normal component as a drifting quasiparticle gas  
`rigor` · 354 words · est. 142 s
*Concepts:* two-fluid-model, normal-density
*Visual equation:* `\rho_n = \frac{p_0^2}{3kT}n_r + \frac{2\pi^2(kT)^4}{45\hbar^3 c^5}`
*Interactive visual:* `InteractiveEquation`

At nonzero temperature some density of excitations is always present, and they form the normal component of the two-fluid model. Let the excitation gas drift slowly with velocity v sub n relative to the superfluid background. A Galilean boost shifts the energy of a quasiparticle by minus p dot v sub n, so the Bose distribution becomes n of epsilon minus p dot v sub n. Expand this to first order in the drift velocity. The zero-order term integrates to zero by isotropy. The first-order term gives a momentum density proportional to v sub n. By rotational symmetry, p i times p j averages to one third of p squared times the Kronecker delta, so the proportional factor is one third of the integral of p squared times minus the derivative of n with respect to epsilon, over the density of momentum states. That coefficient is the normal density. Evaluating it for phonons, with epsilon equal c p and the Planck-like integral of x to the fourth times e to the x over e to the x minus one squared, gives two pi squared times k T to the fourth, divided by forty-five h-bar cubed c to the fifth. For rotons, at temperatures small compared with the gap, the Bose factor is approximately a Boltzmann factor. Integrating the Gaussian well around p zero gives roton density n sub r equals four pi p zero squared over two pi h-bar cubed, times the square root of two pi mu k T, times exp minus delta over k T. The roton normal density is p zero squared times n sub r divided by three k T. The two contributions add. At one kelvin the roton normal density is 0.932 kilograms per cubic metre and the phonon piece is 0.0178, totaling about 0.66 percent of the 145 kilograms per cubic metre of liquid helium. Lower the temperature and the exponential kills the rotons, so phonons dominate below about 0.57 kelvin. Raise the temperature and rotons take over completely; by 1.5 kelvin the normal density is about 13.7 kilograms per cubic metre, roughly ten percent of the liquid.

- **Notation:** The normal density is the coefficient of the drift velocity in the momentum density of the quasiparticle gas. Phonons contribute as temperature to the fourth power. Rotons contribute exponentially, proportional to the roton density divided by temperature.
- **Example:** At one kelvin, with standard helium parameters, the roton density is 9.42 times ten to the twenty-fourth per cubic metre, the roton normal density is 0.932 kilograms per cubic metre, and the phonon normal density is 0.0178 kilograms per cubic metre. The total is 0.95 kilograms per cubic metre, about 0.66 percent of the total density.

## [09:04] Two fluids, one liquid  
`intuition` · 229 words · est. 92 s
*Concepts:* two-fluid-model, normal-density
*Visual equation:* `\mathbf j = \rho_s\mathbf v_s + \rho_n\mathbf v_n`

The two-fluid model says that a superfluid at nonzero temperature behaves hydrodynamically like a mixture of two components. The superfluid component has density rho sub s, carries no entropy, has no viscosity, and flows irrotationally. Its velocity is the gradient of the condensate phase, so its curl vanishes. Because the phase must be single-valued around a loop, the circulation of the superfluid velocity is quantized in integer multiples of Planck's constant divided by the helium mass. The normal component has density rho sub n, carries all the entropy, has finite viscosity, and behaves like an ordinary fluid made of thermally excited phonons and rotons. The total mass density is their sum, and the mass current is rho sub s times v sub s plus rho sub n times v sub n. If the superfluid is at rest and the normal fluid drifts, momentum flows with the excitations; if a container oscillates, the superfluid slips while the normal component is dragged. Andronikashvili exploited this with a stack of closely spaced disks on a torsional oscillator: the disks entrain only the normal component, so the measured period shift directly tracks the normal density as a function of temperature. The model also predicts second sound, a temperature wave in which the two components oscillate out of phase, because entropy is carried by the normal fluid while the superfluid provides the restoring force.

- **Notation:** Total density is the sum of superfluid and normal densities. The mass current is the sum of superfluid density times superfluid velocity and normal density times normal velocity.
- **Example:** The superfluid velocity is irrotational and its circulation around a loop is quantized in units of Planck's constant divided by the helium mass. A torsional oscillator with closely spaced disks drags only the normal component and measures its density.

## [10:36] Superfluidity is not invincibility  
`misconception` · 174 words · est. 70 s
*Concepts:* landau-criterion, two-fluid-model

A common misconception says that superfluidity means zero viscosity at every flow speed, so superfluid helium can never dissipate energy. That is not what Landau's theory says. Below the critical velocity a body cannot create even a single excitation by energy and momentum conservation, so its motion is frictionless. Above the critical velocity, rotons and phonons can be emitted, and the body experiences friction while the liquid heats up. At any positive temperature the normal component is present, carries entropy, and has finite viscosity; only the superfluid fraction is inviscid. There is also a geometric caveat. The Landau criterion is a stability condition for uniform superflow in an infinite homogeneous liquid. In a finite container, quantized vortices or phase slips can nucleate at much lower velocities than fifty-eight metres per second, and experiments through small pores or around vibrating wires often see critical velocities far below the Landau value. So Landau's criterion is a necessary condition for single-excitation instability, not a guarantee that every experimental geometry will sustain uniform flow up to that speed.

- **Why does this work?:** The Landau criterion protects only slow flow against creating a single elementary excitation at zero temperature. Above the critical velocity rotons and phonons are emitted, and at nonzero temperature the normal component has viscosity.
- **Example:** In finite channels and around vibrating wires, quantized vortices and phase slips can nucleate at speeds well below the Landau value of about 58 metres per second, so measured critical velocities depend strongly on geometry.

## [11:46] Why an ideal Bose gas is not protected  
`misconception` · 187 words · est. 75 s
*Concepts:* landau-criterion, elementary-excitation
*Visual equation:* `\varepsilon_{\text{Bog}}(p) = \sqrt{\frac{p^2}{2m}\left(\frac{p^2}{2m}+2gn\right)}`

Here is a sharp counterexample. Take a non-interacting Bose gas with dispersion epsilon equals p squared over two m. Then epsilon over p equals p over two m, whose minimum over positive momenta is zero at p equal zero. The Landau criterion gives a critical velocity of zero. Any moving body can create arbitrarily soft excitations with tiny momentum, so the ideal condensate gives no frictionless protection at all. Interactions change the long-wavelength spectrum qualitatively. In a weakly interacting Bose gas the Bogoliubov dispersion is the square root of p squared over two m times p squared over two m plus two g n, where g is the interaction strength and n the density. At small momentum this is linear, epsilon approximately equals c p, with sound speed c equal to the square root of g n over m. The linear branch makes epsilon over p tend to c as p tends to zero, so the critical velocity is the positive sound speed and slow superflow is protected. Superfluidity in the Landau sense is therefore an interaction effect: repulsion turns the quadratic free-particle dispersion into acoustic phonons.

- **Proof:** For a free Bose gas epsilon equals p squared over two m, so epsilon over p equals p over two m, whose minimum is zero at p equal zero. Any velocity exceeds the critical velocity, which is zero. Repulsive interactions produce the Bogoliubov spectrum, which is linear at small p with slope equal to the sound speed, giving a positive critical velocity.
- **Why does this work?:** Superfluidity in the Landau sense is an interaction effect. Repulsion turns the quadratic free-particle dispersion into acoustic phonons with finite slope at the origin.

## [13:00] Rotons in ultracold gases and neutron stars  
`research` · 190 words · est. 76 s
*Concepts:* phonon-roton-spectrum, landau-criterion

Landau's excitation picture reaches far beyond liquid helium. Ultracold atomic Bose-Einstein condensates realize the Bogoliubov phonon spectrum with tunable interactions, and moving obstacles or stirring lasers have been used to observe the onset of dissipation and to create vortices and solitons. Dipolar quantum gases add long-range anisotropic interactions that reshape the dispersion. By tuning the interaction strength, experiments have produced a roton-like minimum at a finite momentum and have watched the roton gap soften toward zero, the signal of a transition to a supersolid state with periodic density modulation. In astrophysics, the interior of a neutron star is expected to contain neutron and proton superfluids. Quantized vortices pinned to the solid crust and their sudden unpinning are a leading explanation for pulsar glitches, and the Landau criterion helps estimate how fast superflow can persist against vortex-mediated dissipation. On Earth, quantum turbulence in helium and in atomic condensates studies how a tangle of quantized vortices decays, combining the two-fluid equations with the quantization of circulation. In all these settings, the same logic applies: find the low-lying collective modes, compare their energy to momentum times velocity, and watch where dissipation turns on.

- **AI / research connection:** Dipolar Bose-Einstein condensates with long-range anisotropic interactions develop a roton-like minimum at tunable momentum; softening the roton gap drives a transition toward a supersolid with periodic density modulation.
- **Why does this work?:** Superfluid neutrons in neutron-star interiors form a quantum liquid whose quantized vortices pin to the crust; sudden unpinning events are a leading model for pulsar glitches.

## [14:16] Active recall: the Landau criterion  
`recall` · 24 words · est. 10 s
*Concepts:* landau-criterion

**Question:** How is the Landau critical velocity defined, and why does the roton branch of helium-II rather than the phonon branch determine it?

*Model answer (revealed after the thinking pause):* The critical velocity is the minimum over momentum of the excitation energy divided by momentum, epsilon of p over p. On the phonon branch epsilon over p equals the sound speed, about 238 metres per second. On the roton branch the ratio is much smaller, and minimizing it near the roton minimum gives about 58 metres per second, with the optimal momentum slightly above p zero.

## [14:26] Answer: minimum slope from the origin  
`recall` · 122 words · est. 49 s
*Concepts:* landau-criterion

The critical velocity is the minimum over all momenta of epsilon of p divided by p. Energy and momentum conservation show that a heavy body moving at speed v can create a single excitation only if v is at least epsilon over p for some p. On the phonon branch the ratio is the constant sound speed, about 238 metres per second. On the roton branch the ratio starts at delta over p zero, about 59 metres per second, and reaches its minimum slightly above p zero at p star equal to the square root of p zero squared plus two mu delta. That minimum is about 58.1 metres per second, smaller than the phonon value, so the rotons set the threshold.

## [15:15] Active recall: normal density from excitations  
`recall` · 20 words · est. 8 s
*Concepts:* normal-density, two-fluid-model

**Question:** How do phonons and rotons contribute to the normal fluid density, and which contribution dominates near one kelvin?

*Model answer (revealed after the thinking pause):* The normal density is the momentum density of the drifting quasiparticle gas per unit drift velocity. Phonons give a contribution proportional to temperature to the fourth power. Rotons give a contribution proportional to the roton density divided by temperature, which falls exponentially at low temperature because of the roton gap. Near one kelvin rotons dominate: the roton normal density is about 0.932 kilograms per cubic metre while the phonon piece is only about 0.018 kilograms per cubic metre.

## [15:23] Answer: T to the fourth against exponential rotons  
`recall` · 148 words · est. 59 s
*Concepts:* normal-density

Let the quasiparticle gas drift with velocity v sub n relative to the superfluid. The boosted occupation is n of epsilon minus p dot v sub n. Expanding to first order in v sub n and using isotropy gives the normal density as one third of the integral of p squared times minus the derivative of n with respect to epsilon over the momentum measure. For phonons this scales as temperature to the fourth power. For rotons, using the Boltzmann approximation around the roton minimum, the roton number density carries a factor exp minus delta over k T, and the normal density is p zero squared times that density divided by three k T. At one kelvin the roton piece is 0.932 kilograms per cubic metre and the phonon piece is 0.0178, so rotons dominate. Below about 0.57 kelvin phonons dominate because the roton gap suppresses rotons exponentially.

## [16:22] Synthesis: spectrum, threshold, and two fluids  
`synthesis` · 195 words · est. 78 s
*Concepts:* elementary-excitation, phonon-roton-spectrum, landau-criterion, two-fluid-model, normal-density
*Visual equation:* `v_c = \min_p \frac{\varepsilon(p)}{p}, \qquad \rho = \rho_s + \rho_n`

Let us bring the lecture together. The low-lying states of a quantum Bose liquid are collective excitations described by a dispersion curve. In helium-two that curve is linear at small momentum with slope equal to the sound speed, and it dips to a roton minimum at finite momentum with gap about 0.745 millielectronvolts and effective mass about 0.16 helium masses. A heavy body moving through the zero-temperature liquid can create an excitation only when its speed exceeds the minimum of epsilon of p over p, which for helium-two is about 58 metres per second, set by the roton branch. At nonzero temperature thermal excitations form the normal component. Its density comes from phonons scaling as temperature to the fourth power and rotons scaling exponentially with the roton gap; at one kelvin the normal fraction is below one percent, and it grows rapidly toward the lambda point. The two-fluid model combines an irrotational superfluid with a viscous, entropy-carrying normal fluid, explaining second sound, quantized circulation, and the torsional oscillator measurement of normal density. From here, the next sections develop phonons in a liquid, the weakly interacting Bose gas, the condensate wave function, and quantized vortex filaments.

- **Prerequisites:** Make sure you can state the phonon-roton dispersion, evaluate the minimum of epsilon over p, and explain why thermally excited quasiparticles carry the normal density.
