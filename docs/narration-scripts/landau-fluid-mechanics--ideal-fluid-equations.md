# Ideal Fluid Equations: Continuity, Euler, and Bernoulli

**Book:** `landau-fluid-mechanics`  
**Lecture:** `ideal-fluid-equations`  
**Chapter:** `ideal-fluid-equations`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2528 · **Estimated narration time:** 17 min at 150 wpm

> A lecture on the three opening equations of ideal fluid mechanics from Landau and Lifshitz: mass conservation and the continuity equation, Newton's second law in Eulerian form, and Bernoulli's streamline energy theorem, with a Venturi meter worked example and a careful look at when each equation fails.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Three equations that describe ideal flow  
`opening` · 151 words · est. 60 s
*Concepts:* ideal-fluid, continuity-equation, euler-equation, bernoulli-equation
*Visual equation:* `\frac{\partial \rho}{\partial t} + \nabla\cdot(\rho\mathbf v) = 0`
*Interactive visual:* `InteractiveEquation`

Hello, and welcome to this lecture on the ideal fluid equations from the opening chapter of Landau and Lifshitz's Fluid Mechanics. Our goal is to understand three equations that describe how an inviscid, non-conducting fluid moves. The first is the continuity equation, which is mass conservation written for a continuous medium. The second is Euler's equation, which is Newton's second law applied to a small parcel of fluid whose only surface force is pressure. The third is Bernoulli's equation, an energy statement along streamlines. By the end of the lecture you should be able to derive all three, explain exactly which physical assumptions each one uses, and compute the speed and pressure changes in a narrowing pipe or a Venturi meter. On the screen you can see the local form of the continuity equation, which says that the rate of change of density plus the divergence of mass flux equals zero.

## [01:00] What an ideal fluid leaves out  
`intuition` · 172 words · est. 69 s
*Concepts:* ideal-fluid

Let us start with the mental picture. A fluid is treated as a continuum: at every point in space we specify a velocity, a density, and a pressure, all averaged over a tiny volume that still contains many molecules. An ideal fluid adds two drastic simplifications. It has no viscosity, so it cannot support shear stress. Push one layer of fluid past another and the ideal model feels no tangential drag. The only force a surface can transmit is normal pressure, pushing inward. It also conducts no heat, and no mechanical energy is dissipated into internal energy, so each fluid particle keeps its entropy constant as it moves. Think of stirring honey, which resists with thick viscous wakes, and stirring water, where a whirlpool persists. The ideal fluid is a third extreme, sliding past walls with zero friction. That sounds unphysical at a pipe wall, yet the ideal model describes the bulk motion of air past a wing or water through a nozzle surprisingly well, once thin boundary layers are treated separately.

- **Notation:** An ideal fluid is a continuum in local thermodynamic equilibrium with zero viscosity and zero thermal conductivity. Its stress tensor is pure isotropic pressure, and its flow is adiabatic along particle paths.
- **Why does this work?:** The ideal model is not a claim that real fluids have no friction. It is the leading bulk description when viscous boundary layers and heat conduction are thin compared with the scales of the flow.

## [02:09] Continuity: mass cannot disappear  
`rigor` · 240 words · est. 96 s
*Concepts:* continuity-equation, material-derivative
*Visual equation:* `\frac{\partial \rho}{\partial t} + \nabla\cdot(\rho\mathbf v) = 0, \qquad \frac{D\rho}{Dt} + \rho\,\nabla\cdot\mathbf v = 0`

Now let us derive continuity carefully. Take a region fixed in the laboratory, with boundary surface S and outward normal n. The mass inside is the integral of density over the volume. Its rate of change equals the mass flowing in across the boundary, which is minus the surface integral of rho times v dot n. The divergence theorem converts that surface integral into a volume integral of the divergence of rho times v. Since the total integrand integrates to zero over every region, it must vanish at each point. That gives the continuity equation: the partial time derivative of rho plus the divergence of rho times v equals zero. Expanding the divergence with the product rule gives rho times the divergence of v plus v dot grad rho, and grouping the density derivatives gives the material derivative of rho plus rho times the divergence of v equals zero. The material derivative is the partial time derivative plus v dot grad. It is the rate of change seen by a particle moving with the fluid. For an incompressible fluid the density of each particle stays constant, so the material derivative of rho is zero and the divergence of v vanishes. Along a streamtube of constant density, continuity then says area times speed is the same at every cross section, so a duct that narrows by a factor of four in area speeds the fluid up by a factor of four.

- **Proof:** Fix a control volume V in space. The rate of change of mass inside equals minus the outward flux of rho times v through its boundary. The divergence theorem turns the flux into a volume integral of the divergence of rho times v. Because V is arbitrary, the local continuity equation follows.

## [03:45] Euler's equation: Newton's law for a fluid parcel  
`rigor` · 273 words · est. 109 s
*Concepts:* euler-equation, material-derivative
*Visual equation:* `\rho\left(\frac{\partial \mathbf v}{\partial t} + (\mathbf v\cdot\nabla)\mathbf v\right) = -\nabla p + \rho\mathbf g`

Next comes momentum. Follow a material volume, a blob of fluid that always contains the same particles. Its rate of change of momentum equals the net force on it. For an ideal fluid the stress is pure pressure, so the force on the boundary is minus the integral of p times the normal vector. By the divergence theorem this is minus the integral of the pressure gradient over the volume. If gravity or another body force acts, it contributes the integral of rho times g. On the left, the transport theorem for a material volume turns the time derivative of momentum into the integral of rho times the material derivative of velocity. Because the balance holds for every material volume, we can strip the integrals and obtain Euler's equation: rho times the quantity partial v partial t plus v dot grad acting on v equals minus grad p plus rho times g. Look at the acceleration term. The partial time derivative is the local acceleration at a fixed point. The convective term, v dot grad acting on v, is the acceleration a particle experiences because it moves into a place where the velocity is different. That term makes the equation nonlinear. Pressure gradients push fluid from high pressure toward low pressure, and a body force pulls it downhill. When the fluid is at rest, we recover hydrostatic balance. When the flow is steady, horizontal, and one-dimensional, the equation says rho times v times the derivative of v with respect to x equals minus the derivative of p with respect to x, so a falling pressure along the pipe is what accelerates the fluid.

- **Why does this work?:** The pressure force on a closed surface is minus the integral of p times n, and the divergence theorem turns it into minus the integral of grad p over the volume. The body force contributes rho times g per unit volume.
- **Example:** If the fluid is at rest, Euler's equation becomes grad p equals rho times g, which is hydrostatic balance: pressure increases with depth as rho times g times depth.

## [05:34] Bernoulli's theorem along a streamline  
`rigor` · 282 words · est. 113 s
*Concepts:* bernoulli-equation
*Visual equation:* `\tfrac12 v^2 + h + \Phi = \text{constant along a streamline}`
*Interactive visual:* `InteractiveEquation`

Now we turn Euler's equation into an energy statement. Assume the flow is steady, so the partial time derivative of velocity vanishes. Rewrite the convective acceleration using the vector identity that v dot grad acting on v equals grad of one half v squared minus v cross the curl of v. If the body force is conservative, write it as minus grad Phi. Divide by density and recall a thermodynamic identity: for adiabatic flow, the change in specific enthalpy h equals the change in pressure divided by density. Here h is internal energy plus pressure over density. Substituting this gives that the gradient of one half v squared plus h plus Phi equals v cross vorticity plus T times grad s, where T is temperature and s is specific entropy. Now dot the whole equation with the velocity vector. The velocity is tangent to the streamline, and it is perpendicular to v cross vorticity, so that term drops out. For steady flow of an ideal fluid, entropy is constant along each particle path, so v dot grad s is also zero. We are left with the statement that the directional derivative of one half v squared plus h plus Phi along the streamline is zero. Therefore the Bernoulli function is constant along each streamline. For an incompressible fluid h reduces to pressure over density plus a constant, giving pressure plus one half rho v squared plus rho g z constant. On the screen you can move the sliders and watch how raising the outlet speed or the outlet height lowers the outlet pressure. If the computed pressure turns negative, the tool warns you: a real liquid would cavitate before reaching that state.

- **Notation:** Specific enthalpy h is internal energy plus pressure divided by density. The potential Phi gives the body force per unit mass as minus grad Phi. For gravity, Phi is g times z.
- **Why does this work?:** Dotting the steady Euler equation with the velocity projects the balance onto the streamline direction, because the cross product of velocity with vorticity is perpendicular to velocity.

## [07:27] Worked example: a Venturi meter  
`example` · 320 words · est. 128 s
*Concepts:* continuity-equation, bernoulli-equation
*Visual equation:* `p_1 - p_2 = \tfrac12\rho\left(v_2^2 - v_1^2\right)`

Let us work through a concrete Venturi meter. Water of density one thousand kilograms per cubic metre flows steadily through a horizontal tube. The upstream diameter is six centimetres, the throat diameter is three centimetres, and the upstream speed is one point five metres per second. First compute the areas. The inlet radius is three centimetres, so the inlet area is pi times zero point zero three squared, about two point eight three times ten to the minus three square metres. The throat radius is one point five centimetres, so its area is pi times zero point zero one five squared, about seven point zero seven times ten to the minus four square metres. The area ratio is the square of the diameter ratio, which is sixty divided by thirty, squared, so four. By continuity, the throat speed is four times one point five, which is six metres per second. The volume flux is inlet area times inlet speed, about four point two four times ten to the minus three cubic metres per second, or four point two four litres per second. The mass flux is four point two four kilograms per second. Because the tube is horizontal and the flow is steady and ideal, Bernoulli gives pressure at section one plus one half rho v one squared equals pressure at section two plus one half rho v two squared. The pressure drop is one half rho times the difference of the squared speeds: five hundred times thirty six minus two point two five, which is five hundred times thirty three point seven five, or sixteen thousand eight hundred seventy five pascals. That is about sixteen point nine kilopascals. Notice the check: the mass flux computed as rho A two v two agrees with rho A one v one, and the pressure drop scales with the square of the speed, so doubling the flow rate would quadruple the pressure difference.

- **Example:** Water with density one thousand kilograms per cubic metre flows through a horizontal Venturi tube with inlet diameter six centimetres, throat diameter three centimetres, and inlet speed one point five metres per second.
- **Why does this work?:** The diameter ratio halves, so the area ratio is four. Continuity multiplies the speed by four, and Bernoulli converts the increase in kinetic energy into a pressure drop of about sixteen point nine kilopascals.

## [09:35] Faster flow does not always mean lower pressure everywhere  
`misconception` · 224 words · est. 90 s
*Concepts:* bernoulli-equation

Here is a common misconception. People remember that faster flow has lower pressure and apply it everywhere in a fluid. That is not what Bernoulli's theorem says. First, the comparison must be between points on the same streamline in steady flow. Consider a tank of water rotating like a rigid body. The velocity is omega times r in the tangential direction, and the pressure rises outward as one half rho omega squared r squared. Along each circular streamline the radius and speed are constant, so Bernoulli holds along that circle. But the Bernoulli constant is different on every circle, growing with radius. If you compare a point near the axis with a point near the wall using one constant, you get nonsense. The flow has vorticity equal to two omega along the axis. Second, in unsteady potential flow Bernoulli's equation gains a term involving the partial time derivative of the velocity potential, so the constant changes with time. Third, real fluids have viscosity. In a long straight pipe of constant cross section the speed stays the same, yet the pressure falls steadily along the flow because mechanical energy is dissipated into heat. Finally, elevation matters: in a pipe that rises, pressure can drop even when the speed does not change. Bernoulli's theorem is a conditional energy balance, not a universal slogan about fast fluids.

- **Why does this work?:** Bernoulli's constant is fixed along a single streamline in steady, inviscid, adiabatic flow. It need not be the same on different streamlines, and it does not survive viscous dissipation or unsteady terms unchanged.

## [11:04] Where the ideal equations meet modern research  
`research` · 177 words · est. 71 s
*Concepts:* euler-equation, continuity-equation, bernoulli-equation

Why do these classical equations still matter in research? In compressible aerodynamics and astrophysics, the Euler equations are solved numerically in conservation form, using finite-volume schemes and approximate Riemann solvers to capture shock waves. Across a shock the differential equations break down, and the entropy condition selects the physically correct jump in pressure, density, and speed. In weather and climate modelling, reduced versions with rotation and stratification describe large-scale atmospheric motion. There is also a famous open mathematical question: do smooth solutions of the three-dimensional incompressible Euler equations remain smooth for all time, or can they blow up in finite time? That problem is closely tied to the Millennium Prize problem for the viscous Navier-Stokes equations. On the computational side, modern machine learning methods such as physics-informed neural networks embed continuity and momentum balance as soft penalties in the loss function, allowing researchers to infer pressure fields from velocity measurements. And in laboratory physics, superfluids such as helium below the lambda point are the closest realisations of an ideal fluid, flowing without viscosity and supporting quantised vortices.

- **AI / research connection:** Physics-informed neural networks and differentiable fluid solvers use continuity and Bernoulli relations as soft constraints to reconstruct velocity and pressure fields from sparse experimental data such as particle-image velocimetry.

## [12:15] Active recall: deriving continuity  
`recall` · 26 words · est. 10 s
*Concepts:* continuity-equation

**Question:** Active recall. How do you derive the local continuity equation from mass balance on a fixed control volume, and what does it become for incompressible flow?

*Model answer (revealed after the thinking pause):* The rate of change of mass inside a fixed volume equals minus the outward mass flux through its boundary. Applying the divergence theorem turns the surface flux into the volume integral of the divergence of rho times v. Since the volume is arbitrary, the integrand vanishes: the partial derivative of rho with respect to time plus the divergence of rho times v equals zero. Expanding the divergence gives the material derivative of rho plus rho times the divergence of v equals zero. For an incompressible fluid the material derivative of rho is zero, so the divergence of v is zero, and along a streamtube area times speed is constant.

## [12:26] Answer: mass balance and the divergence theorem  
`recall` · 167 words · est. 67 s
*Concepts:* continuity-equation

Answer: fix a volume V with boundary S and outward normal n. The mass inside is the integral of rho over V. Its time derivative equals minus the flux of rho times v through S, which is minus the surface integral of rho times v dot n. By the divergence theorem that surface integral equals the volume integral of the divergence of rho times v. Both terms are integrals over the same arbitrary volume, so the integrand must vanish: partial rho partial t plus div of rho v equals zero. Using the product rule gives rho times div v plus v dot grad rho, and combining the density derivatives yields the material derivative of rho plus rho div v equals zero. For incompressible flow the material derivative of density is zero, hence div v is zero. For a streamtube of constant density, integrating div v equals zero across the tube gives A one v one equals A two v two, so narrowing the tube accelerates the fluid.

## [13:32] Active recall: conditions for Bernoulli's theorem  
`recall` · 30 words · est. 12 s
*Concepts:* bernoulli-equation

**Question:** Active recall. State the conditions under which one half v squared plus h plus Phi is constant along a streamline, and explain when the constant is shared by all streamlines.

*Model answer (revealed after the thinking pause):* The flow must be steady, inviscid, and adiabatic, with a conservative body force, and the fluid in local thermodynamic equilibrium so that dh equals dp over rho along the streamline. Then the quantity is constant along each streamline. If the flow is also irrotational, meaning the curl of velocity is zero everywhere, and entropy is uniform, the gradient of the Bernoulli function vanishes throughout and the same constant applies everywhere in the connected fluid.

## [13:44] Answer: steady, inviscid, adiabatic, and irrotational for a global constant  
`recall` · 162 words · est. 65 s
*Concepts:* bernoulli-equation

Answer: start with Euler's equation, assume the flow is steady so the partial time derivative vanishes, and assume the body force is conservative so it equals minus grad Phi. Rewrite the convective acceleration as grad of one half v squared minus v cross vorticity. For adiabatic flow, dh equals dp over rho. This yields grad of one half v squared plus h plus Phi equals v cross vorticity plus T grad s. Dotting with velocity removes the cross product, and steady adiabatic flow has velocity dot grad s equal zero, so the directional derivative along the streamline vanishes. The Bernoulli function is therefore constant along each streamline. If vorticity vanishes, the first extra term disappears; if entropy is uniform, the second does too. Then the gradient of the Bernoulli function is zero everywhere, so the constant is the same on every streamline. For incompressible constant-density flow the statement reduces to pressure plus one half rho v squared plus rho g z constant.

## [14:49] Synthesis: conservation laws and their price  
`synthesis` · 183 words · est. 73 s
*Concepts:* ideal-fluid, continuity-equation, material-derivative, euler-equation, bernoulli-equation
*Visual equation:* `\frac{D\rho}{Dt} + \rho\nabla\cdot\mathbf v = 0, \qquad \frac{D\mathbf v}{Dt} = -\frac{1}{\rho}\nabla p + \mathbf g, \qquad \frac{D}{Dt}\!\left(\tfrac12 v^2 + h + \Phi\right) = 0`

Let us bring the lecture together. The ideal fluid model rests on two conservation laws and one thermodynamic restriction. Mass conservation gives the continuity equation: in material form, the rate of change of density following a particle plus density times the divergence of velocity equals zero. Momentum conservation, with the ideal stress taken to be pure pressure, gives Euler's equation: density times the material acceleration equals minus the pressure gradient plus the body force. The material derivative combines the local time derivative with the convective term, and that convective term is what makes fluid motion nonlinear. Projecting steady Euler's equation along a streamline and using the adiabatic enthalpy relation produces Bernoulli's theorem: one half v squared plus specific enthalpy plus potential is constant along a streamline. The same constant holds across all streamlines only when the flow is irrotational and entropy is uniform. These equations explain Venturi meters, Pitot tubes, Torricelli's law, and the lifting pressure pattern around wings, while their failures point directly to the next chapters of the book: viscosity and boundary layers, vorticity and potential flow, compressible shocks, and turbulence.

- **Prerequisites:** Before moving on, make sure you can derive continuity from a fixed control volume, derive Euler from a material volume, and explain why Bernoulli's constant is fixed only along a streamline unless the flow is irrotational.

## [16:02] One-minute revision  
`revision` · 121 words · est. 48 s

Quick revision. Continuity: partial rho partial t plus div of rho v is zero, and for incompressible flow div v is zero, so area times speed is constant along a streamtube. Euler: rho times the material derivative of v equals minus grad p plus rho g, where the material derivative is partial time derivative plus v dot grad. Bernoulli: for steady, inviscid, adiabatic flow, one half v squared plus h plus Phi is constant along a streamline; for incompressible flow this is p plus one half rho v squared plus rho g z. The constant is global only for irrotational flow with uniform entropy. Viscosity, unsteady terms, shocks, and comparing different streamlines in rotational flow all require going beyond these equations.
