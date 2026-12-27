# Quantum Behavior

**Book:** `feynman-lectures-vol3`  
**Lecture:** `quantum-behavior`  
**Chapter:** `quantum-behavior`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1516 · **Estimated narration time:** 10 min at 150 wpm

> A lecture on the opening chapter of Feynman's Volume III: bullets, waves and electrons through two slits, the rules of probability amplitudes, which-path information, interference, and the uncertainty principle.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] An experiment, not an equation  
`opening` · 113 words · est. 45 s
*Concepts:* double-slit, probability-amplitude
*Interactive visual:* `DoubleSlitExplorer`

Welcome to quantum behavior, the opening chapter of Feynman's third volume. Feynman does something unusual for a physics text: he begins with an experiment and refuses to give a formula for what an electron is. Imagine a wall with two narrow slits. On one side, a source fires tiny things toward the slits. On the other side, a detector screen records where they land. We will try this three times: first with bullets, then with water waves, then with electrons. Bullets and waves do what classical intuition expects. Electrons do something impossible for either, and the entire framework of quantum mechanics is the minimal set of rules needed to make sense of it.

## [00:45] Bullets add probabilities, waves add amplitudes  
`intuition` · 170 words · est. 68 s
*Concepts:* double-slit, superposition
*Visual equation:* `P_{12}=P_1+P_2 \quad\text{vs}\quad I_{12}=|h_1+h_2|^2`
*Interactive visual:* `DoubleSlitExplorer`

Start with bullets. Each bullet goes through one slit or the other, and those are the only possibilities. If only slit one is open, we get some distribution P one of hits. If only slit two is open, we get P two. With both open, the bullets do not care about each other: the arrival rate is simply P one plus P two. No fringes, no matter how narrow the slits. Now replace bullets by water waves. A wave passes through both slits and arrives at the screen with amplitude h one from slit one and h two from slit two. What we measure is intensity, the squared magnitude of the total amplitude. Squaring the sum gives the individual intensities plus a cross term, two times the product of magnitudes times cosine of the phase difference. That cross term is interference: bright where waves arrive in phase, dark where they cancel. Bullets add probabilities. Waves add amplitudes. Keep that distinction in mind; quantum mechanics will side with amplitudes for particles.

- **Example:** Switch the explorer to Bullets, then Waves. Bullets produce two broad overlapping beams; waves produce bright and dark fringes from the cross term $2|h_1||h_2|\cos\delta$.
- **Notation:** $P_1$ is the arrival distribution with only slit 1 open, $P_2$ with slit 2 open. $h_1,h_2$ are wave amplitudes at the screen.

## [01:53] Electrons arrive one dot at a time  
`intuition` · 155 words · est. 62 s
*Concepts:* double-slit, probability-amplitude, superposition
*Visual equation:* `P(x)=|\psi_1(x)+\psi_2(x)|^2`
*Interactive visual:* `DoubleSlitExplorer`

Now turn on the electron source, very dim so electrons pass one at a time. Each electron arrives at a single localized point on the screen, like a particle. Nobody sees half an electron. Yet wait: collect thousands of dots and a pattern of bright and dark fringes appears, exactly like waves. Close one slit and the fringes disappear; the dots form a smooth blob through the remaining slit. This is already strange: each electron lands as a particle, but the distribution of many electrons is governed by interference. Here is how quantum mechanics describes it. There is a complex number, a probability amplitude, for the electron to arrive at each point through slit one, and another for slit two. When both paths are possible and unobserved, we add the amplitudes first, then take the squared magnitude to get the probability. The cross term between the two amplitudes makes fringes. The electron interferes with itself.

- **Why does this work?:** With both slits open and no path detector, the alternatives are indistinguishable. Their amplitudes add before squaring, producing the cross term.
- **Example:** Set mode to Electrons, D = 0. Click Detect electrons repeatedly. Individual dots look random, but after a few hundred the fringe pattern emerges.

## [02:55] Where the cosine-squared pattern comes from  
`rigor` · 207 words · est. 83 s
*Concepts:* probability-amplitude, double-slit
*Visual equation:* `|\psi|^2 = 4|A|^2\cos^2\!\left(\frac{\Delta\phi}{2}\right),\qquad \Delta\phi = \frac{2\pi d\sin\theta}{\lambda}`

Let us derive the pattern. Suppose two slit amplitudes arrive at a screen point with equal magnitude A and phases phi one and phi two. The total amplitude is A times e to the i phi one plus e to the i phi two. Factor out the average phase; what remains is two times cosine of half the phase difference. The probability is the squared modulus, which gives four A squared times cosine squared of half the phase difference. Now relate phase difference to geometry. The extra path length from the second slit is d sine theta, where d is the slit separation and theta is the angle on the screen. One wavelength of path difference corresponds to a phase of two pi. So the phase difference is two pi d sine theta divided by lambda. Maxima occur when the path difference is an integer number of wavelengths, d sine theta equals m lambda, where the cosine squared is one. In the far-field small-angle approximation, sine theta is x over L, so adjacent fringes are spaced by lambda L over d. For partial which-path distinguishability D, the interference term is reduced by visibility V equals one minus D, giving intensity proportional to one plus V cosine delta.

- **Proof:** Add two equal-magnitude amplitudes, factor out the average phase, use $e^{i\Delta\phi/2}+e^{-i\Delta\phi/2}=2\cos(\Delta\phi/2)$, and square.
- **Notation:** $d$ is slit separation, $\theta$ the angle from the axis, $\lambda=h/p$ the de Broglie wavelength.

## [04:18] Watching the electrons destroys the fringes  
`misconception` · 147 words · est. 59 s
*Concepts:* which-path, double-slit

Now place a detector near the slits that can tell which slit each electron went through. Something dramatic happens: the fringes disappear. The pattern becomes the simple sum of two overlapping beams, as if electrons were classical bullets. Many popular accounts say that observing an electron changes it, or that a conscious observer collapses the wave function. That is misleading. What matters is not consciousness but distinguishability: whether any record in the universe, even one never read by a human, contains which-path information. When the alternatives are distinguishable, the rule says we add probabilities, not amplitudes, and the cross term vanishes. Partial information gives partial loss of contrast. The smooth tradeoff between how much path information you can obtain and how visible the interference remains is called complementarity. A detector entangles its own state with the electron's path; tracing out the unobserved detector removes the interference term.

- **Why does this work?:** A detector that records the path makes the alternatives distinguishable. For distinguishable alternatives, the rule says add probabilities, not amplitudes.
- **Example:** In the explorer, drag D from 0 to 1 in Electrons mode. The pattern fades smoothly from sharp fringes to two overlapping beams. Partial knowledge gives partial loss of contrast.

## [05:16] Worked numbers: 100 eV electrons through two slits  
`example` · 178 words · est. 71 s
*Concepts:* double-slit, probability-amplitude
*Visual equation:* `\lambda=\frac{h}{p}=\frac{h}{\sqrt{2mK}}\approx 0.123\ \mathrm{nm},\qquad \Delta x=\frac{\lambda L}{d}\approx 0.12\ \mathrm{mm}`

Let us put in real numbers to make the electron double slit concrete. Accelerate an electron from rest through one hundred volts. Its kinetic energy is one hundred electron volts, about one point six times ten to the minus seventeen joules. Since this is far below the electron rest energy of five hundred eleven kiloelectron volts, non-relativistic mechanics is excellent. Momentum equals the square root of two m K, which gives about five point four times ten to the minus twenty-four kilogram metres per second. The de Broglie wavelength is Planck's constant divided by momentum, about zero point one two three nanometres — comparable to an atomic spacing. Now send these electrons through two slits separated by one micrometre onto a screen one metre away. Adjacent fringe maxima are separated by wavelength times screen distance divided by slit separation, which is zero point one two three millimetres. That is easily resolved on a laboratory screen. This calculation shows why electron interference is not a philosophical fantasy; it is a measurable tabletop phenomenon used in electron holography and microscopy.

- **Example:** For $K=100$ eV, $p=\sqrt{2mK}\approx5.40\times10^{-24}$ kg·m/s, $\lambda=h/p\approx1.23\times10^{-10}$ m. With $L=1$ m and $d=1\ \mu$m, fringe spacing is $\lambda L/d\approx0.12$ mm — easily visible.
- **Why does this work?:** The non-relativistic relation $K=p^2/2m$ is excellent here because 100 eV is far below the electron rest energy 511 keV. Adjacent maxima satisfy $d\sin\theta=m\lambda$, and for small angles $x\approx m\lambda L/d$.

## [06:28] The uncertainty principle  
`rigor` · 150 words · est. 60 s
*Concepts:* uncertainty-principle, double-slit
*Visual equation:* `\Delta x\,\Delta p \gtrsim \frac{\hbar}{2}`

Interference also tells us about the uncertainty principle. To know which slit the electron used, we must localize it to a region smaller than the slit separation. That means preparing a wave packet narrow in position. But a wave narrow in position is a superposition of many wavelengths, and by de Broglie each wavelength corresponds to a different momentum. Narrowing position broadens the momentum distribution. The quantitative statement is that the uncertainty in position times the uncertainty in momentum is at least h-bar over two. This is not a statement about clumsy instruments. It is a mathematical property of waves. Position and momentum are Fourier-conjugate variables: making a wave sharply peaked in one representation forces it to be spread out in the other. In the double slit, this is why attempting to sharply localize the electron at the slits also randomizes its momentum enough to wash out the fringe pattern.

- **Why does this work?:** A localized wave packet must be built from a broad range of wavelengths. Since momentum is $h/\lambda$, a narrow position distribution forces a broad momentum distribution.
- **AI / research connection:** Quantum interference underlies quantum algorithms, but it also appears conceptually in classical wave models and in signal processing as the time-frequency uncertainty tradeoff.

## [07:28] From electron fringes to quantum technologies  
`research` · 111 words · est. 44 s
*Concepts:* double-slit, probability-amplitude

Feynman's amplitude rules became the foundation of quantum information science. A qubit is a two-dimensional complex amplitude vector; a quantum gate is a unitary transformation that rotates amplitudes; entanglement is a superposition that cannot be factored across qubits. Quantum algorithms work by choreography of interference: paths leading to wrong answers cancel, while paths leading to the right answer reinforce. Electron interference itself is used every day in electron holography and cryo-electron microscopy to image structures at atomic resolution. Decoherence theory explains why large objects do not show fringes: their environment continuously records which-path information. And matter-wave interferometry with molecules, neutrons and superconducting circuits keeps testing the limits of the superposition principle.

- **AI / research connection:** Quantum machine learning studies whether interference in amplitude space gives computational advantages; quantum algorithms are explicitly engineered interference that amplifies correct answers and cancels wrong ones.

## [08:12] Active recall: what is the amplitude rule?  
`recall` · 21 words · est. 8 s
*Concepts:* probability-amplitude

**Question:** Active recall. State the two rules for combining alternatives in quantum mechanics: one for indistinguishable alternatives and one for distinguishable alternatives.

*Model answer (revealed after the thinking pause):* For indistinguishable alternatives, add complex probability amplitudes and square the modulus at the end. For distinguishable alternatives — in principle, whether or not anyone looks — add the probabilities directly. There is no cross term.

## [08:20] Answer: amplitudes versus probabilities  
`recall` · 86 words · est. 34 s
*Concepts:* probability-amplitude

Here is the answer. When alternatives are indistinguishable, their complex amplitudes add first, and the probability is the squared modulus of the sum. Because the sum is complex, the square contains interference cross terms that depend on relative phase. When alternatives are distinguishable in principle, the probability is the sum of individual probabilities. There is no cross term. A detector that records which slit the electron used makes the alternatives distinguishable even if nobody reads the record, which is why observing the path destroys the fringes.

## [08:55] Active recall: What happens to the double-slit interference pattern if   
`recall` · 18 words · est. 7 s

**Question:** What happens to the double-slit interference pattern if a detector reveals which slit each electron used, and why?

*Model answer (revealed after the thinking pause):* The interference fringes disappear, or lose contrast according to how much path information is available. Once the alternatives are distinguishable in principle, the rule says we add probabilities rather than amplitudes, so the interference cross term vanishes. A perfect which-path detector gives visibility zero.

## [09:02] Answer: What happens to the double-slit interference pattern if a   
`recall` · 44 words · est. 18 s

A reliable which-path detector makes the two alternatives distinguishable. We then add probabilities instead of amplitudes, so there is no cross term and no fringes. Partial distinguishability D reduces visibility to one minus D. No conscious observer is required; the physical record is enough.

## [09:20] Synthesis: particles interfere with themselves  
`synthesis` · 116 words · est. 46 s
*Concepts:* probability-amplitude, double-slit, which-path, uncertainty-principle
*Visual equation:* `P(x) = |\psi_1(x)+\psi_2(x)|^2,\qquad \Delta x\Delta p \ge \frac{\hbar}{2}`

Let us summarise the quantum behavior chapter. Bullets add probabilities; waves add amplitudes before squaring. Electrons behave like waves in their probability amplitudes and like particles in individual detections. Each electron interferes with itself when both slit paths are indistinguishable. The probability density is the square of the sum of path amplitudes, giving a cosine-squared fringe pattern in the idealized case. Which-path information destroys interference, smoothly reducing visibility as distinguishability grows. Because momentum is tied to wavelength by de Broglie's relation, localizing position necessarily broadens momentum: the uncertainty principle. These rules are the foundation of the rest of quantum mechanics. In the next chapter we will introduce the wave function as the carrier of these amplitudes.

- **Prerequisites:** Make sure you can explain why $|a+b|^2$ has a cross term whereas $|a|^2+|b|^2$ does not. Then you are ready for wave functions and the Schrödinger equation.
