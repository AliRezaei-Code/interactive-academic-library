# Conservation of Energy

**Book:** `feynman-lectures-vol1`  
**Lecture:** `conservation-of-energy`  
**Chapter:** `conservation-of-energy`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 12 · **Words:** 1178 · **Estimated narration time:** 8 min at 150 wpm

> A lecture following Feynman's fourth chapter: energy as quantitative bookkeeping, the work–energy theorem, potential energy, friction and heat, and why conservation is an empirical law rooted in time-translation symmetry.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Feynman's blocks: energy as bookkeeping  
`opening` · 116 words · est. 46 s
*Concepts:* energy, energy-conservation
*Visual equation:* `T + V = \text{constant}`
*Interactive visual:* `EnergyLab`

Welcome to Feynman's chapter on conservation of energy. Feynman begins with a story about a child and a pile of blocks. The child cannot see all the blocks at once, but watches some go into a box and some come out, and discovers a number that never changes. Energy is like that. We never hold energy in our hands. We observe that a scalar quantity appears in different guises, leaves one column and appears in another, and the total balance remains fixed. The law of conservation of energy is the statement that for an isolated system there is a bookkeeping quantity, energy, whose total is constant through every process, no matter how complicated the interactions look.

## [00:46] Where does one half m v squared come from?  
`rigor` · 129 words · est. 52 s
*Concepts:* kinetic-energy
*Visual equation:* `W_{\text{net}} = \Delta T = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`

Why is kinetic energy one half m v squared? It comes from integrating force along a path. Work is force times displacement, or for a varying force, the integral of force over displacement. Put in Newton's second law: force equals mass times acceleration, and acceleration is the derivative of velocity. Since displacement is velocity times time, the integral rearranges by the chain rule into the integral of m v with respect to v. That antiderivative is one half m v squared. Therefore the net work done on a particle equals the change in its kinetic energy. This is the work-energy theorem, and it is exact for a particle of constant mass. Notice how the result depends only on initial and final speeds, not on the details of the path.

- **Proof:** Substitute $F=m\,dv/dt$ and $dx=v\,dt$: $W=\int F\,dx=\int m v\,dv=\tfrac12 m v_2^2-\tfrac12 m v_1^2$.
- **Notation:** $W_{\text{net}}$ is the total work done by all forces on the particle; $T$ is kinetic energy; the result assumes constant mass.

## [01:38] Storing work as potential energy  
`intuition` · 131 words · est. 52 s
*Concepts:* potential-energy
*Visual equation:* `\mathbf F = -\nabla V, \qquad V = mgh \ \text{(near Earth)}`

If a force is conservative, the work it does moving an object between two points does not depend on the route. Gravity is the classic example: lifting a mass from height zero to height h costs m g h regardless of how you move it sideways. We can therefore store that work in a bookkeeping account called potential energy. The force points in the direction of decreasing potential energy, with a minus sign: the gradient of potential energy tells you the force. Near Earth's surface, potential energy is m g h. For a spring, it is one half k x squared. The zero of potential energy is completely arbitrary. Only differences matter, because adding a constant to potential energy changes no force and cancels from both sides of the conservation equation.

- **Example:** Near Earth, lifting mass $m$ by height $h$ costs work $mgh$, so $V=mgh$ above the reference level. For a spring with $F=-kx$, $V=\tfrac12 kx^2$.
- **Why does this work?:** For a conservative force, the work done between two points is independent of the path. That lets us package the work as a function of position, the potential energy.

## [02:30] Watching energy move in a pendulum  
`example` · 172 words · est. 69 s
*Concepts:* kinetic-energy, potential-energy, energy-conservation
*Visual equation:* `E = \tfrac12 m L^2 \dot\theta^2 + mgL(1-\cos\theta)`
*Interactive visual:* `EnergyLab`

Look at the pendulum in the interactive lab. Released from rest at an angle, it starts with pure potential energy. As it swings down, potential energy falls and kinetic energy rises. At the bottom, the bob moves fastest and the potential energy is at its minimum. On the way up, the exchange reverses. With damping set to zero, the total energy line stays flat. The small drift you may see is numerical error from finite time steps, not a violation of physics. Now increase damping. The mechanical energy, T plus V, decreases. But the amber line tracking energy lost to heat rises by exactly the same amount. Let us put numbers to this. A pendulum of length one point five metres released from sixty degrees falls vertically by zero point seventy-five metres. Gaining kinetic energy equal to m g h at the bottom, it reaches the square root of two g h, about three point eight four metres per second. The mass cancels; heavy and light bobs arrive with the same speed.

- **Example:** A pendulum of length 1.5 m released at 60° falls by L(1−cos60°) = 0.75 m, reaching v = √(2×9.81×0.75) ≈ 3.84 m/s at the bottom.
- **Notation:** $\theta$ is measured from the downward vertical; $T=\tfrac12 m v^2$ with $v=L\dot\theta$; $V=mgL(1-\cos\theta)$ with zero at the bottom.

## [03:39] Why energy conservation is not a tautology  
`misconception` · 135 words · est. 54 s
*Concepts:* energy-conservation

A sharp student should object: if you allow me to invent new forms of energy whenever the mechanical balance fails, isn't conservation of energy just a definition? Feynman insists it is not. A useful law must be quantitative and falsifiable. When a block slides to a stop under friction, the missing mechanical energy must appear as a definite amount of heat, measurable as a temperature rise with a known heat capacity. If the numbers disagreed, the law would be in trouble. In the nineteenth century, Joule's paddle-wheel experiments measured how much work raises water temperature by a fixed amount. That established the mechanical equivalent of heat. Later, Einstein showed that mass itself is a form of energy through E equals m c squared. Each new form earned its place by quantitative agreement, not by definition.

- **Why does this work?:** If every failed balance could be patched by inventing a new form of energy, the law would say nothing. Real conservation laws quantify the new forms: a fixed amount of work produces a predictable amount of heat.
- **Proof:** When mechanical energy disappears into friction, the missing amount equals the heat capacity times the measured temperature rise, plus radiated energy and deformation. Joule's paddle-wheel experiments established the mechanical equivalent of heat quantitatively.

## [04:33] The zero of energy and time-translation symmetry  
`rigor` · 129 words · est. 52 s
*Concepts:* energy-conservation, symmetry
*Visual equation:* `\frac{dE}{dt} = -\frac{\partial L}{\partial t}`

Why does potential energy have an arbitrary zero? Because only differences matter. The force is minus the gradient of potential energy, and taking a gradient kills any added constant. In the energy equation, the same constant appears on both sides and cancels. In modern theoretical physics, energy conservation is understood as a consequence of a symmetry: time-translation invariance. In the Lagrangian formulation, if the Lagrangian has no explicit time dependence, the energy function is conserved. The deep reason is that the laws of physics do not change from one day to the next. In general relativity the notion of total global energy becomes delicate because spacetime can be curved and non-static, and the zero of energy becomes tied to the cosmological constant, but the local conservation law remains exact.

- **AI / research connection:** Energy-based models assign a scalar energy to data and learn a Boltzmann distribution over configurations. Hamiltonian Monte Carlo exploits near-conservation of energy in a simulated mechanical system to sample complex distributions efficiently.
- **Prerequisites:** Recall from analytical mechanics that $E=\dot q_i\partial L/\partial\dot q_i-L$ is conserved when $L$ has no explicit time dependence.

## [05:24] Energy in probabilistic AI and simulation  
`research` · 115 words · est. 46 s
*Concepts:* energy

The word energy is now used throughout machine learning for a good reason. An energy-based model defines a scalar energy function over configurations and assigns high probability to low-energy states through a Boltzmann distribution. Training lowers the energy of observed data relative to contrastive examples. Hamiltonian Monte Carlo, used in probabilistic programming and Bayesian deep learning, simulates a particle with potential energy equal to the negative log posterior and a fictitious kinetic energy. The integrator nearly conserves the total energy, which makes distant proposals accurate. Differentiable physics simulators likewise encode energy budgets as inductive biases so learned dynamics do not hallucinate free energy. The same accounting Feynman teaches for pendulums now stabilises algorithms for inference.

- **AI / research connection:** Hamiltonian Monte Carlo augments parameters with fictitious momenta, simulates a conservative Hamiltonian system using leapfrog integration, and accepts proposals with a Metropolis correction for the tiny energy drift. Modern diffusion models and energy-based generative models inherit the Boltzmann language.

## [06:10] Active recall: mechanical versus total energy  
`recall` · 18 words · est. 7 s
*Concepts:* energy-conservation

**Question:** Active recall. A ball rolling on a rough floor slows down and stops. Is energy conserved? Explain carefully.

*Model answer (revealed after the thinking pause):* The ball's mechanical energy decreases, but total energy is conserved. Friction converts ordered kinetic energy into internal thermal energy in the ball and floor, plus a little sound. If you include those, the total is unchanged in an isolated system.

## [06:18] Answer: accounting for friction  
`recall` · 74 words · est. 30 s
*Concepts:* energy-conservation

The ball's mechanical energy, kinetic plus potential, decreases to zero. Mechanical energy is not conserved because friction is non-conservative. Total energy is conserved: the missing mechanical energy becomes internal thermal energy of the ball and the floor, raising their temperature slightly, plus a small amount of sound energy radiated away. If the ball and floor are thermally insulated and we add up mechanical, thermal and acoustic energies, the total returns to the initial value.

## [06:47] Active recall: Where does the formula one half m v squared for kinetic   
`recall` · 14 words · est. 6 s

**Question:** Where does the formula one half m v squared for kinetic energy come from?

*Model answer (revealed after the thinking pause):* Integrate Newton’s second law along the path. The net work is the integral of force with respect to distance. Substitute force equals mass times dv over dt and distance element dx equals v dt; the integrand becomes m v dv, whose antiderivative is one half m v squared. The net work equals the change in kinetic energy.

## [06:53] Answer: Where does the formula one half m v squared for kinetic en  
`recall` · 47 words · est. 19 s

The work energy theorem. Force integrated over distance, with force equal to m dv over dt and dx equal to v dt, rearranges to the integral of m v dv. That antiderivative is one half m v squared, so net work equals the change in kinetic energy.

## [07:12] Synthesis: the energy ledger  
`synthesis` · 98 words · est. 39 s
*Concepts:* energy, kinetic-energy, potential-energy, energy-conservation
*Visual equation:* `W_{\text{net}} = \Delta T, \qquad E = \tfrac12 m v^2 + V`

Let us close the ledger. Kinetic energy is one half m v squared, connected to force by the work-energy theorem. Conservative forces let us store work in potential energy. Mechanical energy is conserved when no non-conservative forces do net work. Friction and damping do not destroy energy; they transfer it to internal and radiated forms. Conservation of total energy is an empirical, quantitative law, and in modern physics it follows from the symmetry of time translation. In the next lecture we will meet probability and learn how energy and information join forces in quantum mechanics and statistical physics.

- **Prerequisites:** Be sure you can compute kinetic and gravitational potential energy and apply conservation in one-dimensional problems.
