# Solving Lagrangian and Hamiltonian Mechanics

**Book:** `calkin-solutions`  
**Lecture:** `lagrangian-hamiltonian-solutions`  
**Chapter:** `lagrangian-hamiltonian-solutions`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 16 · **Words:** 2730 · **Estimated narration time:** 18 min at 150 wpm

> A solutions-method companion to Calkin's Lagrangian and Hamiltonian Mechanics: Newton's laws and rotating frames, virtual work and Lagrange's equations, Hamilton's principle, Noether's theorem, Hamilton's equations, canonical transformations, Hamilton–Jacobi theory, action–angle variables, and non-integrable systems.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] The method behind the solutions  
`opening` · 143 words · est. 57 s
*Concepts:* hamilton-principle
*Visual equation:* `S[q]=\int_{t_1}^{t_2}L(q,\dot q,t)\,dt`
*Interactive visual:* `ActionExplorer`

Welcome to the solutions companion for Calkin's Lagrangian and Hamiltonian Mechanics. The manual contains ten chapters of exercises, from Newton's laws through action-angle variables to non-integrable systems. Rather than reading someone else's algebra, this lecture teaches the working method behind those solutions. Every exercise yields to a small number of habits: count the degrees of freedom, choose coordinates that respect the constraints, write kinetic and potential energies carefully, apply the right principle, and check the result against limits and conservation laws. At the centre of the whole subject sits a single idea: the action is an integral of the Lagrangian over time, and the physical path makes that integral stationary with respect to small changes of the path that keep the endpoints fixed. In the interactive lab, you can distort a free particle path and watch the action rise away from its minimum.

## [00:57] Model system: the rotating hoop  
`example` · 173 words · est. 69 s
*Concepts:* lagrange-equations
*Visual equation:* `\cos\theta^*=\frac{g}{\Omega^2R}\quad(\Omega^2R>g)`

Let us begin with the first chapter through one model system that returns in every later chapter: a bead sliding on a frictionless hoop that rotates about its vertical diameter at constant angular speed omega. In the frame rotating with the hoop, the bead feels gravity, the normal force from the wire, and a centrifugal force pointing horizontally away from the rotation axis. Resolve forces along the tangent. Gravity pulls back with minus m g sine theta, while the horizontal centrifugal force contributes plus m omega squared R sine theta cosine theta. Setting the sum to zero gives either the bottom of the hoop or a new equilibrium angle whose cosine is g divided by omega squared R. That angle exists only above the critical speed omega equals the square root of g over R. Below it the bead rests at the bottom. Above it the bottom becomes unstable and two symmetric tilted positions take over, a pitchfork bifurcation. A second derivative of the effective potential confirms that the tilted positions are stable.

- **Example:** In the rotating frame, tangential balance gives $m\Omega^2R\sin\theta\cos\theta=mg\sin\theta$, so $\cos\theta^*=g/(\Omega^2R)$ above the critical speed.
- **stability:** The effective potential $U_{\text{eff}}=-mgR\cos\theta-\tfrac12m\Omega^2R^2\sin^2\theta$ is minimized at $\theta^*$; the bottom becomes unstable when $\Omega^2R>g$.

## [02:06] Virtual work and Lagrange's equations  
`rigor` · 186 words · est. 74 s
*Concepts:* virtual-work, lagrange-equations
*Visual equation:* `\frac{d}{dt}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j}=0`

Chapter two introduces virtual work and D'Alembert's principle. A virtual displacement is an infinitesimal shift allowed by the constraints at a frozen instant of time. For an ideal constraint, the constraint forces do zero net virtual work on every such shift. That single fact removes tension, normal forces, and rigid rods from the equations. D'Alembert adds the inertial term minus m times acceleration to the list of forces, so dynamics becomes an equilibrium statement in virtual work. Projecting onto independent coordinate displacements gives the generalized force Q sub j equals the sum over particles of F dot d r by d q sub j. The kinetic energy produces an identity: the sum of m times acceleration dot d r by d q sub j equals the time derivative of partial T by partial q dot sub j minus partial T by partial q sub j. Equating the two produces the general Lagrange equation with Q sub j on the right. For conservative forces Q sub j is minus the partial derivative of the potential, and setting L equals T minus V gives the textbook Euler-Lagrange equation.

- **Notation:** Virtual displacements $\delta\mathbf r_i$ respect the constraints at fixed time. Ideal constraint forces do zero net virtual work.
- **derivation:** D'Alembert projected onto independent $\delta q_j$ gives $d(\partial T/\partial\dot q_j)/dt-\partial T/\partial q_j=Q_j$. For conservative forces $Q_j=-\partial V/\partial q_j$ and $L=T-V$.

## [03:20] Stationarity of the action  
`intuition` · 204 words · est. 82 s
*Concepts:* hamilton-principle
*Visual equation:* `\delta S=0,\qquad \delta S=\int_{t_1}^{t_2}\sum_j\left(\frac{\partial L}{\partial q_j}-\frac{d}{dt}\frac{\partial L}{\partial\dot q_j}\right)\delta q_j\,dt`

Chapter four replaces the differential equations by a single global principle. Hamilton's principle says the physical trajectory makes the action stationary under all variations that vanish at the two endpoints. The derivation is integration by parts in time: vary each coordinate, integrate the velocity variation by parts, and the boundary term disappears because the endpoints are fixed. What remains must vanish for every variation, so the Euler-Lagrange expression must vanish at every instant. Two subtleties matter in the exercises. First, adding a total time derivative d F by d t to the Lagrangian changes the action only by an endpoint term, so it leaves the equations of motion unchanged. It does shift the canonical momenta by partial F by partial q, and it shifts the Hamiltonian by minus partial F by partial t. Second, stationary does not mean minimal. In ordinary calculus the same word covers a minimum, a maximum, and a saddle. In the harmonic oscillator, if the time interval between two returns to the origin exceeds pi over omega, the path that stays at rest is stationary but a deformed path lowers the action. The classical path remains stationary; it simply ceases to be a local minimum beyond the first conjugate point.

- **Example:** Adding $dF(q,t)/dt$ to $L$ shifts $p_j$ by $\partial F/\partial q_j$ and $H$ by $-\partial F/\partial t$, but leaves the Euler–Lagrange equations unchanged.
- **counterexample:** For the harmonic oscillator between $x(0)=x(T)=0$ with $T>\pi/\omega$, the stationary zero path is a saddle of the action, not a minimum.

## [04:42] Symmetry and the Noether charge  
`rigor` · 231 words · est. 92 s
*Concepts:* noether-charge
*Visual equation:* `Q=\sum_i\frac{\partial L}{\partial\dot q_i}\eta_i-F,\qquad \delta L=\varepsilon\,\frac{dF}{dt}`

Chapter five extracts conservation laws from symmetry. Suppose an infinitesimal transformation shifts each coordinate by epsilon times eta, and changes the Lagrangian only by epsilon times a total time derivative d F by d t. Evaluate the change in L using the equations of motion. Replace partial L by partial q with the time derivative of the momentum, and replace partial L by partial q dot with p. The two terms combine into a total time derivative of the sum of p times eta. Equating this with epsilon times d F by d t shows that Q equals the sum of p times eta minus F is constant. Feed in time translation. Then eta is q dot and F is L, so Q becomes the sum of p q dot minus L, the Jacobi integral. When the kinetic energy is quadratic in velocities and the potential does not depend on velocities, that quantity is the mechanical energy. Feed in a constant shift of position. Then eta is a constant, F is zero, and Q is the total momentum. Feed in a rotation. Then eta is the cross product of the rotation axis with position, and Q is the component of angular momentum along that axis. Feed in a Galilean boost for a system of particles, and the conserved combination grows linearly in time; its conservation is the centre of mass theorem.

- **time:** Time translation: $\eta_i=\dot q_i$ and $F=L$ give the Jacobi integral $h=\sum p_i\dot q_i-L$.
- **rotation:** Rotation about axis $\hat n$: $\eta_i=\hat n\times\mathbf r_i$ and $F=0$ give $Q=\hat n\cdot\sum\mathbf r_i\times\mathbf p_i$.

## [06:14] From the Legendre transform to Hamilton's equations  
`example` · 238 words · est. 95 s
*Concepts:* hamilton-equations
*Visual equation:* `H(q,p,t)=\sum_j p_j\dot q_j-L,\qquad \dot q_j=\frac{\partial H}{\partial p_j},\quad \dot p_j=-\frac{\partial H}{\partial q_j}`

Chapter six passes from velocities to momenta. Define the canonical momentum p sub j as the partial derivative of L with respect to q dot sub j, and define the Hamiltonian as the sum of p q dot minus L. To find Hamilton's equations, differentiate the definition of H and substitute the differential of L. On a trajectory solving Lagrange's equations, partial L by partial q is p dot, and partial L by partial q dot is p. The p d q dot terms cancel, leaving d H equal to q dot d p minus p dot d q minus partial L by partial t d t. Comparing with the chain rule expression for d H gives q dot equals partial H by partial p, p dot equals minus partial H by partial q, and partial H by partial t equals minus partial L by partial t. For the bead on the rotating hoop, the conjugate momentum is m R squared theta dot, and the Hamiltonian is that momentum squared over two m R squared minus one half m R squared omega squared sine squared theta minus m g R cosine theta. Hamilton's equations reproduce the tilted equilibria of chapter one. Note the trap: the mechanical momentum of a charged particle in a magnetic field is not the canonical momentum. The canonical momentum is m v plus q A, and the Hamiltonian contains p minus q A squared.

- **Example:** For the rotating-hoop bead $L=\tfrac12mR^2\dot\theta^2+\tfrac12mR^2\Omega^2\sin^2\theta+mgR\cos\theta$, so $H=p_\theta^2/(2mR^2)-\tfrac12mR^2\Omega^2\sin^2\theta-mgR\cos\theta$.
- **gauge:** For a charge in an electromagnetic field $p=m\dot{\mathbf r}+q\mathbf A$, so $H=(\mathbf p-q\mathbf A)^2/(2m)+q\phi$.

## [07:50] Generating functions and the oscillator  
`example` · 236 words · est. 94 s
*Concepts:* canonical-transformation
*Visual equation:* `F_1(q,Q)=\tfrac12 m\omega q^2\cot Q,\qquad K=\omega P`

Chapter seven changes variables without changing the form of Hamilton's equations. A change from old coordinates and momenta q and p to new ones Q and P is canonical when it preserves the Poisson brackets. Generating functions make canonical transformations automatic. For a type-one generator depending on the old coordinate q and the new coordinate Q, the old momentum is the partial derivative of F one with respect to q, the new momentum is minus the partial derivative of F one with respect to Q, and the new Hamiltonian is the old Hamiltonian plus the partial derivative of F one with respect to time. A beautiful example solves the harmonic oscillator in one stroke. Take F one equal to one half m omega q squared cotangent Q. Then p equals m omega q cotangent Q and P equals one half m omega q squared times cosecant squared Q. Inverting gives q proportional to sine Q and p proportional to cosine Q. Substituting into the oscillator Hamiltonian collapses the trigonometric functions to one: H equals omega times P. Since F one has no explicit time dependence, the new Hamiltonian K is omega P. The new coordinate Q advances at the constant rate omega, P is conserved and equals energy over omega, and transforming back gives simple harmonic motion with amplitude set by P. This is the first appearance of an action variable, and it anticipates chapter nine.

- **Example:** With $F_1(q,Q)=\tfrac12m\omega q^2\cot Q$: $p=m\omega q\cot Q$ and $P=\tfrac12m\omega q^2\csc^2Q$, giving $H=\omega P$.
- **bracket:** A transformation is canonical when $\{Q_i,P_j\}=\delta_{ij}$ and $\{Q_i,Q_j\}=\{P_i,P_j\}=0$.

## [09:24] Solving systems with Hamilton and Jacobi  
`example` · 230 words · est. 92 s
*Concepts:* hamilton-jacobi
*Visual equation:* `H\!\left(q,\frac{\partial S}{\partial q},t\right)+\frac{\partial S}{\partial t}=0`

Chapter eight takes the generating function idea to its logical endpoint. Look for a generating function S of old coordinates q, new constant momenta alpha, and time, chosen so that the new Hamiltonian vanishes identically. The old momenta are the partial derivatives of S with respect to q, and the new Hamiltonian is H plus the partial derivative of S with respect to t. Setting both to zero gives the Hamilton-Jacobi equation. When H does not depend on time, separate time by writing S equals W of q minus E times t. The characteristic function W then solves H of q and partial W by partial q equals E. For the harmonic oscillator the equation is algebraic in W prime. Integrating gives W equal to one half m omega times q times the square root of A squared minus q squared plus A squared arcsine of q over A, where A squared is two E over m omega squared. The new coordinate is beta equals the partial derivative of S with respect to E. Differentiating W with respect to E gives arcsine of q over A divided by omega, so setting this equal to t plus t zero yields q equals A sine of omega times the quantity t plus t zero. Each integration constant becomes a label of the trajectory, and the method works whenever the Hamilton-Jacobi equation separates.

- **method:** Take $S=W(q)-Et$ for a time-independent $H$; then $H(q,\partial W/\partial q)=E$ and $\beta=\partial W/\partial E=t+t_0$.
- **oscillator:** For the oscillator $W=\tfrac12m\omega[q\sqrt{A^2-q^2}+A^2\arcsin(q/A)]$ with $A^2=2E/(m\omega^2)$, giving $q=A\sin[\omega(t+t_0)]$.

## [10:56] Action-angle variables and elliptic integrals  
`rigor` · 297 words · est. 119 s
*Concepts:* action-angle
*Visual equation:* `J=\frac{1}{2\pi}\oint p\,dq,\qquad \omega=\frac{\partial H}{\partial J},\qquad T=\frac{4K(k)}{\omega_0}`
*Interactive visual:* `InteractiveEquation`

Chapter nine develops action-angle variables. For a bounded integrable motion, define the action J as one over two pi times the closed integral of p with respect to q over one cycle. The conjugate angle w is the partial derivative of the action-generating function with respect to J. The Hamiltonian depends only on the actions, so each action is constant and each angle advances at the frequency omega equal to the partial derivative of H with respect to J. For the harmonic oscillator the contour is an ellipse with area two pi E over omega, so J is E over omega and H equals omega J. The frequency is independent of J, which is why the oscillator period does not depend on amplitude. For the pendulum the algebra is richer and leads to complete elliptic integrals. With amplitude theta zero, define the elliptic modulus k as sine of theta zero over two. The exact period is four times K of k divided by the small-amplitude frequency omega zero, and the action is proportional to E of k minus one minus k squared times K of k. The interactive panel computes all of these from the arithmetic-geometric mean. As the amplitude approaches one hundred eighty degrees, K diverges, the period grows without bound, and the action approaches a finite limit. The polar angle pair separates into angular and radial actions. For the Coulomb problem the radial action equals minus L plus k times the square root of m over two times the energy magnitude, so the energy depends on the sum of the radial and angular actions. Radial and angular frequencies come out identical. That degeneracy is why Kepler orbits close into fixed ellipses and why the hydrogen atom has its extra degeneracy in the old quantum theory.

- **oscillator:** For the oscillator $J=E/\omega$, $H=\omega J$, and $\omega=\partial H/\partial J$ is independent of amplitude.
- **pendulum:** For amplitude $\theta_0$, $k=\sin(\theta_0/2)$ and $J=\frac{8mL^2\omega_0}{\pi}[E(k)-(1-k^2)K(k)]$.

## [12:55] When tori break: non-integrable systems  
`misconception` · 199 words · est. 80 s
*Concepts:* integrability
*Visual equation:* `H=\tfrac12(p_x^2+p_y^2)+\tfrac12(x^2+y^2)+x^2y-\frac{y^3}{3}`

Chapter ten turns to systems where action-angle variables do not exist. A Hamiltonian system with n degrees of freedom is integrable when it has n independent conserved quantities that commute in the Poisson bracket sense. Then bounded motion lives on a family of n-dimensional tori. Generic systems with two or more degrees of freedom have only the energy, and the tori break down. The standard testbed is the Henon-Heiles Hamiltonian: two unit-frequency oscillators coupled by a cubic term x squared y minus y cubed over three. It looks innocent and comes from a galactic-potential model, yet its Poincare sections at intermediate energies show a mixture of regular islands and a chaotic sea. Here is the misconception to discard: conserved energy does not imply integrability. The Henon-Heiles system is autonomous, so energy is conserved exactly, and it is still chaotic below the escape threshold. Chaos needs stretching and folding on a constant-energy surface, not dissipation. The Kolmogorov-Arnold-Moser theorem tells us what survives under a small perturbation: most tori with sufficiently irrational frequency ratios persist, while resonant tori break into islands and thin chaotic layers. In three or more degrees of freedom the chaotic layers connect and allow slow Arnold diffusion.

- **henon-heiles:** The potential has three saddle points at $V=1/6$, marking the escape threshold; below it bounded motion mixes regular islands and chaos.
- **kam:** KAM theory keeps most non-resonant tori under small perturbations; resonant tori break into islands and chaotic layers.

## [14:14] Where these methods are used today  
`research` · 124 words · est. 50 s
*Concepts:* integrability, canonical-transformation

The ideas in this companion remain working tools in current research. Symplectic integrators, such as the leapfrog or velocity Verlet scheme and higher-order Yoshida splittings, discretize Hamilton's equations while preserving phase-space volume and energy to long-time bounded accuracy; they are standard in molecular dynamics, accelerator physics, and planetary orbit calculations. Adiabatic invariants from action-angle theory describe charged particles trapped in magnetic fields, from fusion devices to the radiation belts. Frequency-map analysis and Lyapunov exponents quantify stability in exoplanet systems. In quantum mechanics, integrability and chaos leave fingerprints in energy-level statistics, and semiclassical expansions of the action underlie the Bohr-Sommerfeld and Einstein-Brillouin-Keller quantization conditions. Even modern machine learning uses Hamiltonian neural networks and symplectic networks that build the structure of Hamilton's equations into the architecture.

- **numerics:** Symplectic integrators such as velocity Verlet and Yoshida splitting preserve phase-space volume and keep energy error bounded over long integrations.
- **quantum:** Einstein–Brillouin–Keller quantization uses action integrals $\oint p\,dq=2\pi\hbar(n+\tfrac12)$; level statistics distinguish integrable from chaotic systems.

## [15:04] Active recall: the rotating-hoop Jacobi integral  
`recall` · 27 words · est. 11 s
*Concepts:* noether-charge, hamilton-equations

**Question:** Active recall. For the bead on a hoop rotating at fixed speed, write the conserved Jacobi integral and explain why it is not the bead's mechanical energy.

*Model answer (revealed after the thinking pause):* The reduced Lagrangian is 1/2 m R^2 theta-dot^2 + 1/2 m R^2 Omega^2 sin^2(theta) + m g R cos(theta). Its Jacobi integral is h = 1/2 m R^2 theta-dot^2 - 1/2 m R^2 Omega^2 sin^2(theta) - m g R cos(theta). It is not the inertial-frame mechanical energy because the driven hoop does work on the bead through a time-dependent constraint.

## [15:15] Answer: Jacobi integral for the driven hoop  
`recall` · 113 words · est. 45 s
*Concepts:* noether-charge, hamilton-equations

Answer. The reduced Lagrangian is one half m R squared theta dot squared plus one half m R squared omega squared sine squared theta plus m g R cosine theta. Since it has no explicit time dependence, the Jacobi integral h equals theta dot times partial L by partial theta dot minus L, which gives one half m R squared theta dot squared minus one half m R squared omega squared sine squared theta minus m g R cosine theta. It differs from the bead mechanical energy because the driven hoop exerts a moving constraint: the motor does work on the bead, while the reduced Lagrangian hides that exchange inside the centrifugal term.

## [16:00] Active recall: Hamilton and Jacobi  
`recall` · 22 words · est. 9 s
*Concepts:* hamilton-jacobi

**Question:** Active recall. What equation defines Hamilton's principal function S, and how do you obtain the trajectory once a complete integral is known?

*Model answer (revealed after the thinking pause):* S solves H(q, dS/dq, t) + dS/dt = 0. With a complete integral S(q, alpha, t), the old momenta are p = dS/dq and the constant new coordinates are beta = dS/dalpha; solving these relations gives q(t).

## [16:09] Answer: from the Hamilton-Jacobi equation to motion  
`recall` · 112 words · est. 45 s
*Concepts:* hamilton-jacobi

Answer. Hamilton's principal function is a type-two generating function that makes the new Hamiltonian vanish, so it solves the Hamilton-Jacobi equation: H of q and partial S by partial q and t, plus partial S by partial t, equals zero. A complete integral depends on n independent constants alpha. The old momenta are partial S by partial q, and the new constant coordinates are beta equals partial S by partial alpha. Setting beta equal to a constant for each alpha and solving for q gives the trajectory as a function of time and the constants. For the harmonic oscillator this immediately returns q equals amplitude times sine of omega t plus phase.

## [16:54] Synthesis: one toolkit from Newton to chaos  
`synthesis` · 195 words · est. 78 s
*Concepts:* lagrange-equations, hamilton-equations, action-angle, integrability
*Visual equation:* `\{f,H\}+\frac{\partial f}{\partial t}=\frac{df}{dt},\qquad H_{\text{osc}}=\omega J`

Let us gather the whole route. Newton's laws track individual forces. Virtual work and D'Alembert's principle eliminate ideal constraint forces and produce Lagrange's equations. Hamilton's principle repackages them as stationarity of the action, with Lagrangians defined up to total time derivatives. Symmetries of that action yield conserved charges through Noether's theorem, including energy, momentum, angular momentum, and the Jacobi integral of driven constraints. The Legendre transform replaces velocities by canonical momenta and gives Hamilton's equations on phase space, where Liouville's theorem and Poisson brackets organize the flow. Canonical transformations, especially the action-angle variety, separate integrable systems into conserved actions and uniformly advancing angles. Hamilton-Jacobi theory arrives at the same place by solving a single partial differential equation for the generating function S. For the harmonic oscillator all these roads meet at H equals omega J. For the pendulum they produce elliptic integrals and amplitude-dependent periods. For the Henon-Heiles system they fail, and Poincare sections, Lyapunov exponents, and KAM theory take over. When you sit down with any exercise in the manual, ask first which of these structures the problem is testing. That question, more than any formula, is what the solutions are trying to teach.

- **toolkit:** Newton → virtual work → Lagrange → Hamilton's principle → Noether → Hamilton → canonical transformations → Hamilton–Jacobi → action–angle → non-integrable dynamics.
- **check:** For every exercise: count degrees of freedom, pick minimal coordinates, verify dimensions and limits, and check energy or Jacobi-integral consistency.
