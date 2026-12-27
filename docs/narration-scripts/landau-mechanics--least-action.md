# The Principle of Least Action

**Book:** `landau-mechanics`  
**Lecture:** `least-action`  
**Chapter:** `least-action`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2337 · **Estimated narration time:** 16 min at 150 wpm

> A private lecture on Chapter I of Landau and Lifshitz's Mechanics: why analytical mechanics replaces forces with a single action functional, how the Euler–Lagrange equation follows from stationarity, and how symmetry fixes the Lagrangian of a free particle.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] A different starting point for mechanics  
`opening` · 229 words · est. 92 s
*Concepts:* least-action, lagrangian
*Visual equation:* `S[q] = \int_{t_1}^{t_2} L(q,\dot q,t)\,dt`
*Interactive visual:* `ActionExplorer`

Hello, and welcome to this lecture on the principle of least action, the opening chapter of Landau and Lifshitz's Mechanics. Let me start with a question. When you learned Newtonian mechanics, you were taught that forces cause acceleration. To predict a pendulum, you drew a free-body diagram, resolved tension into components, and solved for the motion. That works. But as systems become more complicated, tracking constraint forces becomes a nightmare. There is another way to think about mechanics, and it is one of the most beautiful ideas in all of physics. Instead of asking what force pushes the system at each instant, we ask a global question about the entire journey. Among all the possible paths the system could take from its starting configuration at time t one to its ending configuration at time t two, which one is actually taken? The answer is: the path that makes a certain number, called the action, stationary. The action is an integral over time of a single function called the Lagrangian. On the screen you can see the formula: S equals the integral from t one to t two of L of q, q dot, and t, dt. In this lecture we will unpack every symbol, derive the equations of motion from this statement, and discover why the Lagrangian for a free particle has to be one half m v squared.

## [01:31] Configuration space and generalized coordinates  
`intuition` · 185 words · est. 74 s
*Concepts:* generalized-coordinates

Before we talk about paths, we need to say what a configuration is. Suppose you have a bead sliding on a circular wire. You do not need the three Cartesian coordinates of the bead, because the wire constraint leaves only one degree of freedom. One angle is enough. That angle is a generalized coordinate. In general, generalized coordinates are a minimal set of numbers, q one through q s, that completely specify where all parts of the system are. If you know the s coordinates and the s velocities at one instant, classical mechanics tells you the whole future. Each allowed choice of the coordinates corresponds to one point in an s-dimensional space called configuration space. A motion of the system is then a curve in that space. A pendulum is a point on a circle. A double pendulum is a point on a two-dimensional torus. This is the first huge simplification: constraints that do no work are absorbed into the geometry of the coordinates, so the constraint forces never appear. We are not ignoring them; we have chosen coordinates in which they are irrelevant.

## [02:45] The action is a score for a whole path  
`intuition` · 239 words · est. 96 s
*Concepts:* least-action
*Visual equation:* `x_\varepsilon(t) = t + \varepsilon\sin(\pi t)`
*Interactive visual:* `ActionExplorer`

Now here is the central idea. Take a simple example: a particle moving freely along a line, starting at position zero at time zero and ending at position one at time one. There are infinitely many curves connecting those endpoints. The straight path, x of t equals t, has constant velocity one. But we could also wiggle: x of t equals t plus epsilon times sine of pi t. At t equals zero and t equals one, the sine term vanishes, so every epsilon describes a valid path with the same endpoints. The action is the integral of the Lagrangian along the path. For a free particle, the Lagrangian is one half m times velocity squared, so the action measures the time-integrated kinetic energy, the total amount of wiggle. Let us compute it. The velocity is one plus epsilon pi cosine of pi t. If we square and integrate, the cross term integrates to zero over a full half-period of the cosine. What remains is S of epsilon equals one half m times the quantity one plus one half pi squared epsilon squared. Look at that expression. It is a quadratic in epsilon, with a strict minimum at epsilon equals zero. The straight path is special. Not just one path among many, but the stationary point of the action. Drag the slider and watch the action grow symmetrically as you push the path away from straightness in either direction.

## [04:21] From stationarity to the Euler–Lagrange equation  
`rigor` · 272 words · est. 109 s
*Concepts:* euler-lagrange, least-action
*Visual equation:* `\frac{d}{dt}\frac{\partial L}{\partial \dot q_i} - \frac{\partial L}{\partial q_i} = 0`
*Interactive visual:* `ActionExplorer`

Let us now derive the equation of motion. We do not assume epsilon sine of pi t is the only possible variation. Allow an arbitrary small deformation, delta q of t, which vanishes at both endpoints. Expand the action to first order in delta q. There are two contributions. Changing q itself multiplies the partial derivative of L with respect to q. Changing the velocity multiplies the partial derivative of L with respect to q dot. Now comes the key step: the velocity variation is the time derivative of delta q. Integrate that term by parts. A boundary term appears, but it vanishes because delta q is zero at both endpoints. We are left with an integral of delta q times the quantity partial L partial q minus d dt of partial L partial q dot. The variation delta q is otherwise completely arbitrary. If the integral is to vanish for every possible choice of delta q, the quantity in brackets must be zero at every instant. Why? Because if it were positive somewhere, you could choose delta q supported in a small interval where it is positive, and make the integral positive; if negative somewhere, choose the opposite. Therefore the actual path must satisfy d dt of partial L partial q dot equals partial L partial q. That is the Euler–Lagrange equation. For a particle with L equals one half m v squared minus V of x, the derivative with respect to velocity is m v, its time derivative is m a, and the derivative with respect to position is minus the gradient of V, so we recover Newton's second law.

## [06:10] Worked example: the pendulum without tension  
`example` · 223 words · est. 89 s
*Concepts:* lagrangian, generalized-coordinates
*Visual equation:* `L = \tfrac12 m\ell^2\dot\theta^2 + mg\ell\cos\theta \quad\Rightarrow\quad \ddot\theta = -\frac{g}{\ell}\sin\theta`

Let us do the pendulum carefully. A bob of mass m hangs from a massless rod of length ell. Choose theta, the angle from the downward vertical, as the single coordinate. The bob's speed is ell times theta dot, so kinetic energy is one half m ell squared theta dot squared. Potential energy is minus m g ell cosine theta, taking zero at the pivot. The Lagrangian is T minus V, which is one half m ell squared theta dot squared plus m g ell cosine theta. Notice the plus sign in front of the cosine: it came from minus V. The derivative of L with respect to theta dot is m ell squared theta dot; its time derivative is m ell squared theta double dot. The derivative of L with respect to theta is minus m g ell sine theta. Setting the Euler–Lagrange combination to zero gives m ell squared theta double dot plus m g ell sine theta equals zero, or theta double dot equals minus g over ell sine theta. No tension force was ever mentioned. For small angles, sine theta is approximately theta, and we get simple harmonic motion with angular frequency square root of g over ell and period two pi square root of ell over g. Notice the mass cancelled out. Everything follows from one scalar function.

- **Example:** Compare with the Newtonian route: tension T appears, must be eliminated using radial acceleration. In the Lagrangian route tension never enters because the rod-length constraint is built into the coordinate.
- **Why does this work?:** The sign of the potential term is the opposite of what appears in the energy: $L=T-V$, while $E=T+V$. In Euler–Lagrange, $-\partial V/\partial\theta$ produces the restoring torque.

## [07:39] Why the free Lagrangian must be one half m v squared  
`rigor` · 239 words · est. 96 s
*Concepts:* galilean-relativity, lagrangian, symmetry
*Visual equation:* `L_{\text{free}} = \tfrac12 m v^2`

Where does the formula one half m v squared come from? In Landau and Lifshitz it is not borrowed from Newtonian mechanics; it is forced by symmetry. Consider an isolated free particle. Homogeneity of space says the Lagrangian cannot depend on position. Homogeneity of time says it cannot depend explicitly on time. Isotropy says it cannot depend on the direction of velocity, only on its magnitude, or equivalently on v squared. So L is some function of v squared. Now use Galilean relativity. A second observer moves at constant velocity V relative to the first. Physics must look the same: only velocities shift, v becomes v plus V. If L is a generic function like v to the fourth, the boosted Lagrangian differs in a way that changes the equations of motion, which would pick out a preferred frame. But there is one kind of change that does not affect the equations: adding a total time derivative, because its integral depends only on the fixed endpoints. If L is linear in v squared, the boost produces one half m v squared, plus m V dot v, plus one half m V squared. The middle term is the total derivative of m V dot r, and the last is a constant. So the equations of motion are unchanged only if L is proportional to v squared. That fixes the free Lagrangian up to the constant we call one half m.

- **Why does this work?:** Adding a total time derivative to $L$ changes $S$ only by an endpoint constant. This is why the cross term $m\mathbf V\cdot\mathbf v$ produced by a Galilean boost is allowed: it is $d(m\mathbf V\cdot\mathbf r)/dt$. A $v^4$ term would produce a term that cannot be written this way.
- **Proof:** Under $\mathbf v\mapsto\mathbf v+\mathbf V$: $\tfrac12 m|\mathbf v+\mathbf V|^2 = \tfrac12 mv^2 + \tfrac{d}{dt}(m\mathbf V\cdot\mathbf r) + \tfrac12 mV^2$. The last term is constant, so the variation of $S$ is unchanged. For a general function $f(v^2)$, the boosted difference contains a term linear in $\mathbf V$ with coefficient depending on $v$; matching it to a total derivative forces $f$ to be linear in $v^2$.

## [09:14] Misconception: least action does not mean minimum  
`misconception` · 162 words · est. 65 s
*Concepts:* least-action
*Visual equation:* `E = \dot q_i\frac{\partial L}{\partial \dot q_i} - L`

Let me clear up a trap that catches almost everyone. The principle of least action does not say the action is a minimum. It says the first variation vanishes: the action is stationary. In our free-particle example, the straight path did minimize the action, because the action was a convex quadratic in the deformation. But that is a special feature. For a harmonic oscillator observed over a full period, nearby paths can have both larger and smaller action, so the true path is a saddle point of the action. The name comes from history, from optics and Maupertuis's idea that nature is economical. Even more striking: the Lagrangian is only defined up to a total time derivative. If I add a total derivative to L, the endpoints still fix the boundary values, so the first variation is unchanged. For example, L equals q dot has Euler–Lagrange equation zero equals zero for every path. So always remember: stationary action, not necessarily least action.

- **Why does this work?:** The condition is $\delta S=0$, the first variation vanishes. The second variation decides whether the path is a minimum, saddle or maximum. For a harmonic oscillator observed over a long enough time it becomes a saddle.
- **Proof:** For $L=\dot q$, the Euler–Lagrange equation is $0-0=0$ for every path, because $S=q(t_2)-q(t_1)$ is fixed. So stationarity does not even select a unique path when $L$ is a total derivative.

## [10:19] Energy, momentum, and Noether's theorem  
`rigor` · 192 words · est. 77 s
*Concepts:* conservation-of-energy, noether-theorem, hamiltonian
*Visual equation:* `\frac{dE}{dt} = -\frac{\partial L}{\partial t}`

The Lagrangian formulation turns symmetries into conservation laws almost mechanically. First, suppose L does not depend on some coordinate, say q sub c. Then the Euler–Lagrange equation says the time derivative of partial L partial q dot sub c is zero, so the conjugate momentum is constant. If L is independent of a spatial coordinate, momentum is conserved. Second, define energy as E equals q dot times partial L partial q dot minus L. Let us differentiate it along a solution. The acceleration terms cancel by symmetry of mixed partials. What remains is q dot times the Euler–Lagrange bracket, which is zero, minus the explicit partial derivative of L with respect to time. So if L does not depend explicitly on time, energy is conserved. For a standard system L equals T minus V and T is quadratic in velocities, Euler's theorem on homogeneous functions gives q dot partial L partial q dot equals two T, so E equals two T minus T minus V, which is T plus V. This is the prototype of Noether's theorem: continuous time translation symmetry yields energy conservation, spatial translation yields momentum, rotation yields angular momentum.

- **Proof:** Differentiate $E=\dot q_i\partial L/\partial\dot q_i-L$ and use the chain rule. The acceleration terms cancel. The remainder is $-\partial L/\partial t$ plus $\dot q_i$ times the Euler–Lagrange bracket, which vanishes on shell.
- **AI / research connection:** Hamiltonian Monte Carlo in probabilistic machine learning simulates Hamilton's equations to propose distant samples with high acceptance probability. Both $E$ and the symplectic structure come directly from the Legendre transform of the Lagrangian.

## [11:36] From path integrals to modern machine learning  
`research` · 154 words · est. 62 s
*Concepts:* least-action, noether-theorem

You might think this is beautiful but old-fashioned. The opposite is true. In quantum mechanics, Feynman's path integral replaces the single stationary path by a sum over every path, weighted by the exponential of i times the action divided by h-bar. In the classical limit, destructive interference kills all non-stationary paths and the least-action principle emerges. Every fundamental interaction in the Standard Model and general relativity is written as an action principle. And the same mathematics now powers artificial intelligence. A variational autoencoder optimizes a functional over probability distributions. Optimal control seeks a trajectory extremizing an integral. Hamiltonian Monte Carlo uses Hamilton's equations, obtained from the Legendre transform of the Lagrangian, to sample from complex posteriors. When you train a physics-informed neural network, the loss contains residuals of differential equations that came from a variational principle. The action viewpoint is not a historical detour; it is a core language of modern science and engineering.

- **AI / research connection:** Neural ODEs and differentiable simulators integrate learned dynamics; an action or Hamiltonian formulation supplies conservation-law inductive biases. Variational autoencoders maximize an evidence lower bound, a functional over distributions, and optimal control is a constrained variational problem.

## [12:37] Active recall: why only q and q-dot?  
`recall` · 20 words · est. 8 s
*Concepts:* lagrangian

**Question:** Active recall. Pause the lecture and answer: why does the Lagrangian depend on positions and velocities, but not on accelerations?

*Model answer (revealed after the thinking pause):* A Lagrangian L of q and q-dot gives second-order Euler–Lagrange equations, so positions and velocities at one instant determine the future. If accelerations appeared in L, the equations would be fourth order and need four pieces of initial data; Ostrogradsky's instability makes such theories problematic.

## [12:45] Answer: initial data and second-order equations  
`recall` · 84 words · est. 34 s
*Concepts:* lagrangian

Here is the answer. A Lagrangian built from q and q dot produces Euler–Lagrange equations that are second order in time. The solution needs s initial positions and s initial velocities, which is exactly what classical mechanics says determines the future. If L depended on acceleration, varying the path would give fourth-order equations needing position, velocity, acceleration and jerk. Ostrogradsky's theorem shows that such higher-derivative Lagrangians generically lead to Hamiltonians unbounded below, so they appear only as effective approximations, not as fundamental classical descriptions.

## [13:19] Active recall: cyclic coordinates  
`recall` · 24 words · est. 10 s
*Concepts:* noether-theorem

**Question:** Active recall. A Lagrangian is independent of a coordinate q sub c. What is conserved, and what is the physical name for this fact?

*Model answer (revealed after the thinking pause):* The conjugate momentum p sub c equals partial L partial q dot sub c is conserved. This is the simplest case of Noether's theorem: a continuous symmetry of the action gives a conserved charge.

## [13:29] Answer: conjugate momentum and Noether's theorem  
`recall` · 93 words · est. 37 s
*Concepts:* noether-theorem

Because L does not depend on q sub c, the partial derivative of L with respect to q sub c is zero. The Euler–Lagrange equation then says that the time derivative of the conjugate momentum, p sub c equals partial L partial q dot sub c, is zero. So p sub c is constant. If q sub c is a spatial coordinate, this is ordinary momentum conservation; if it is an angle, it is angular momentum. The general principle is Noether's theorem: every continuous symmetry of the action corresponds to a conserved quantity.

## [14:06] Revision: the argument in five sentences  
`revision` · 79 words · est. 32 s
*Concepts:* least-action, euler-lagrange, lagrangian

Revision. One: generalized coordinates absorb holonomic constraints and define configuration space. Two: the action is the time integral of the Lagrangian along a whole path. Three: demanding stationarity of the action against all endpoint-fixed variations gives the Euler–Lagrange equation. Four: Galilean invariance and homogeneity and isotropy force the free-particle Lagrangian to be one half m v squared. Five: cyclic coordinates conserve conjugate momenta, and time-translation symmetry conserves energy. Stationary, not necessarily least; Lagrangian defined up to a total derivative.

## [14:38] Synthesis: one function replaces every force diagram  
`synthesis` · 142 words · est. 57 s
*Concepts:* least-action, lagrangian, euler-lagrange, conservation-of-energy
*Visual equation:* `\frac{d}{dt}\frac{\partial L}{\partial \dot q_i} - \frac{\partial L}{\partial q_i} = 0,\qquad E = \dot q_i\frac{\partial L}{\partial\dot q_i} - L`

Let us bring it together. Analytical mechanics begins by choosing generalized coordinates, numbers that specify a configuration without redundant constraints. Motion is a curve in configuration space. We assign to each curve the action, the integral of the Lagrangian. The physical curve is the stationary point of this functional, and varying the action yields the Euler–Lagrange equation. For a free particle, symmetry fixes the Lagrangian to be one half m v squared. For a system of particles with conservative interactions, the Lagrangian is kinetic minus potential energy. From the same equations come momentum conservation for cyclic coordinates and energy conservation when L has no explicit time dependence. In the next chapter, Chapter II, we will turn these observations into a systematic study of conservation laws. For now, close your eyes and repeat the central sentence: the actual path makes the action stationary.

- **Prerequisites:** Make sure you are comfortable with partial derivatives, integration by parts, and the idea of a generalized coordinate before moving to Chapter II on conservation laws.
- **Why does this work?:** The Euler–Lagrange equation is the stationarity condition $\delta S=0$. Every conservation law in the chapter follows from a symmetry of $S$.
