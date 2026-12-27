# Strain and Stress Tensors: Geometry and Forces of Elastic Deformation

**Book:** `landau-elasticity`  
**Lecture:** `strain-and-stress-tensors`  
**Chapter:** `strain-and-stress-tensors`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2594 · **Estimated narration time:** 17 min at 150 wpm

> A lecture on the opening sections of Landau and Lifshitz's Theory of Elasticity: how the symmetric strain tensor measures deformation while discarding rigid rotation, how the stress tensor encodes traction across every plane, and how isotropy and energy conservation reduce Hooke's law to two elastic constants.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Two tensors describe an elastic solid  
`opening` · 132 words · est. 53 s
*Concepts:* strain-tensor, stress-tensor, hookes-law
*Visual equation:* `u_{ik} = \frac{1}{2}\left(\frac{\partial u_i}{\partial x_k} + \frac{\partial u_k}{\partial x_i}\right)`
*Interactive visual:* `InteractiveEquation`

Hello, and welcome to this lecture on the strain and stress tensors from the opening chapter of Landau and Lifshitz's Theory of Elasticity. Stretch a rubber band and two different things happen. Its material deforms, changing shape and volume, and internal forces build up that resist the deformation. A twist, by contrast, rotates the material without changing its shape. To describe this separation cleanly we need two symmetric second-rank tensors. The strain tensor measures local deformation while discarding rigid rotation. The stress tensor tells us the force per unit area transmitted across any imagined plane through the body. Connecting them is Hooke's law, which for an isotropic solid needs only two elastic constants. On the screen you can see the definition of the linear strain tensor in terms of the displacement field.

## [00:52] Stretching, shearing, and turning  
`intuition` · 162 words · est. 65 s
*Concepts:* strain-tensor, stress-tensor

Let us build intuition first. Imagine painting a tiny square grid on the side of a soft block before loading it. When the block is stretched, the grid cells elongate and perhaps shear into parallelograms; when the block is rotated as a whole, the grid turns but every cell keeps its shape and area. The strain tensor extracts the stretching and shearing from the general displacement of points, dropping the local turning. Now imagine cutting the loaded block along an imaginary plane. The material on one side pulls on the material on the other side with some force per unit area, called the traction. That traction depends on how the cut is tilted. If the cut is perpendicular to the pull, the traction is normal tension. If the cut is at forty five degrees, the traction has both a normal part and a sliding shear part. Stress is the tensor that stores the traction for every possible plane orientation at a point.

- **Notation:** The displacement field u of x gives the motion of each material point from its reference position. Its gradient tells us how neighbouring points move relative to one another.
- **Why does this work?:** Only the symmetric part of the displacement gradient changes distances between points. The antisymmetric part is a local rigid rotation, which changes no lengths and therefore stores no elastic energy.

## [01:57] Strain from the change of distance  
`rigor` · 228 words · est. 91 s
*Concepts:* strain-tensor
*Visual equation:* `ds'^2 - ds^2 = 2u_{ik}\,dx_i\,dx_k, \qquad u_{ik} = \frac{1}{2}\left(\partial_k u_i + \partial_i u_k\right)`

Let us derive the strain tensor carefully. Label each material point by its reference position x, and let its displacement be u of x. Two neighbouring points separated by dx go to separation dx prime equals dx plus the gradient of u acting on dx. The change in squared distance is dx prime squared minus dx squared. Expanding, the cross terms give the partial derivative of u i with respect to x k plus the partial derivative of u k with respect to x i, contracted with dx i dx k, and there is also a term quadratic in the derivatives. In the small-strain approximation all derivatives are much smaller than one, so products of two derivatives are negligible. The remaining coefficient is symmetric, and we define the strain tensor as one half of the sum of those two partial derivatives. For a small rectangular box the trace of the strain tensor, the sum of its diagonal entries, equals the divergence of the displacement and equals the fractional change in volume. Subtracting one third of the trace from the diagonal gives the traceless deviator, which measures shear at constant volume. Splitting the gradient into symmetric and antisymmetric parts shows that the antisymmetric part, the rotation tensor, contracts with the symmetric product dx i dx k to zero. It describes an infinitesimal rigid rotation and never contributes to deformation.

- **Proof:** Two neighbouring points separated by dx move to dx plus the displacement gradient acting on dx. Squaring the new separation and subtracting the old squared length gives a quadratic form in dx. Its coefficient is the sum of two cross terms plus a product of two derivatives. For small gradients the product is dropped, and the cross terms form twice the symmetric strain tensor.

## [03:28] Stress and traction on an arbitrary plane  
`rigor` · 219 words · est. 88 s
*Concepts:* stress-tensor, traction
*Visual equation:* `t_i = \sigma_{ik} n_k, \qquad \frac{\partial \sigma_{ik}}{\partial x_k} + \rho g_i = 0`

Now for stress. Cut the body through a point with an imaginary plane whose unit normal is n. The traction, the force per unit area that one side exerts on the other, is a vector t. Cauchy's argument using force balance on a small tetrahedron shows that t is linear in the normal: t i equals sigma i k times n k. The coefficients sigma i k form the stress tensor. We choose normal stresses positive in tension, so hydrostatic compression of pressure p has stress minus p times the identity. Why is the stress tensor symmetric? Consider a tiny cube of side h. If the stress tensor had an antisymmetric part, it would exert a net couple per unit volume on the cube. The total torque would scale like h cubed, while the moment of inertia scales like density times h to the fifth power. The resulting angular acceleration would diverge as h vanishes unless the antisymmetric part is zero. In the absence of distributed body couples, the stress tensor is symmetric, with six independent components. Force balance on a small volume element then gives the equilibrium equation: the divergence of stress plus the body force density equals zero. On the boundary of the body the stress projected along the outward normal must equal the applied external traction.

- **Why does this work?:** Apply angular momentum balance to a small cube. The antisymmetric part of the stress produces a torque proportional to the cube volume, while the cube rotational inertia shrinks faster, as the fifth power of its size. Without body couples, the antisymmetric part must vanish.

## [04:56] Isotropy leaves two elastic constants  
`rigor` · 260 words · est. 104 s
*Concepts:* hookes-law, lame-constants, elastic-energy-density
*Visual equation:* `\sigma_{ik} = \lambda\,u_{ll}\,\delta_{ik} + 2\mu\,u_{ik}`
*Interactive visual:* `InteractiveEquation`

Now we connect stress to strain. For a small deformation from an unstressed reference state, the stress must vanish when the strain vanishes and must be linear in the strain. In an isotropic solid there is no preferred direction, so the elastic energy density, a quadratic function of the symmetric strain tensor, must be invariant under rotations. A symmetric three-by-three tensor has exactly two independent quadratic invariants: the square of its trace and the contraction of the tensor with itself. So the free energy density is one half lambda times the square of the trace plus mu times the contraction, where lambda and mu are the Lame constants. Differentiating with respect to strain gives Hooke's law: sigma i k equals lambda times the trace times delta i k plus two mu times u i k. Differentiating the energy is justified because the work done per unit volume on a small strain increment is sigma i k du i k. Taking the trace of Hooke's law gives the trace of stress equals three lambda plus two mu times the trace of strain. Inverting yields strain as one plus nu over E times stress minus nu over E times the stress trace times delta. Matching to a uniaxial tension test identifies Young's modulus and Poisson's ratio. On the screen you can vary the applied stress, Young's modulus, and Poisson's ratio, and watch the axial strain, lateral contraction, volume change, shear modulus, bulk modulus, and stored energy update. Notice that the bulk modulus diverges as Poisson's ratio approaches one half, the incompressible limit.

- **Notation:** Lambda and mu are the Lame constants. Mu is the shear modulus. The bulk modulus is K equals lambda plus two thirds mu, and Poisson's ratio is lambda divided by two times the sum lambda plus mu.
- **Why does this work?:** A quadratic function of a symmetric three-dimensional tensor that is invariant under all rotations can depend on only two invariants: the square of the trace and the full contraction of the tensor with itself. Differentiating the energy with respect to strain produces Hooke's law.

## [06:40] Worked example: a plane-strain displacement field  
`example` · 437 words · est. 175 s
*Concepts:* strain-tensor, stress-tensor, hookes-law
*Visual equation:* `u_{xx}=3\times10^{-3},\quad u_{yy}=-1\times10^{-3},\quad u_{xy}=1.5\times10^{-3}`

Let us work through an example. Suppose the displacement field is u x equals ten to the minus three times three x plus one point five y, u y equals ten to the minus three times one point five x minus y, and u z equals zero, with coordinates in metres. Take lambda equals one hundred gigapascals and mu equals fifty gigapascals. First compute the strain components. The partial derivative of u x with respect to x is three times ten to the minus three, the derivative of u x with respect to y is one point five times ten to the minus three, and the derivative of u y with respect to x is also one point five times ten to the minus three. The derivative of u y with respect to y is minus one times ten to the minus three. All z derivatives vanish. Symmetrising gives u x x equals three, u y y equals minus one, u x y equals one point five, all in units of ten to the minus three. The rotation component is one half of one point five minus one point five, which is zero. The dilatation is the trace, three minus one plus zero, so two times ten to the minus three, a zero point two percent volume increase. Next find principal strains. The z eigenvalue is zero. For the two-by-two block, the characteristic equation is s squared minus two s minus five point two five equals zero in units of ten to the minus three, giving roots three point five and minus one point five. Now apply Hooke's law. Lambda times the trace is two hundred megapascals, and two mu is one hundred gigapascals. Therefore sigma x x is two hundred plus three hundred, five hundred megapascals. Sigma y y is two hundred minus one hundred, one hundred megapascals. Sigma z z is two hundred megapascals. Sigma x y is one hundred gigapascals times one point five times ten to the minus three, which is one hundred fifty megapascals. The principal stresses are five hundred fifty, fifty, and two hundred megapascals. Finally the energy density is one half sigma i k u i k. The contraction is one point five times ten to the sixth minus one times ten to the fifth plus two times one hundred fifty megapascals times one point five times ten to the minus three, all in joules per cubic metre. The bracket is one point eight five million, so half of it is nine hundred twenty five thousand joules per cubic metre, or zero point nine two five megajoules per cubic metre.

- **Example:** Take displacements u x equals ten to the minus three times three x plus one point five y, and u y equals ten to the minus three times one point five x minus y, with u z equal to zero. The material constants are lambda equals one hundred gigapascals and mu equals fifty gigapascals.
- **Why does this work?:** The displacement gradients are constants, so the strain and stress tensors are uniform throughout the body. The rotation vanishes because the two mixed partial derivatives are equal.

## [09:35] Stress is a tensor, not a pressure, and motion is not strain  
`misconception` · 185 words · est. 74 s
*Concepts:* stress-tensor, strain-tensor

Two misconceptions are worth confronting directly. The first is that stress is just pressure, a single number at each point. Pressure is only the isotropic part, minus one third of the stress trace. A solid under uniaxial tension has one large tensile stress and two zero stresses; on a plane tilted relative to the tension axis, the traction has both normal and shear components. A scalar cannot tell you those shear components, which is why ductile metals yield on planes of maximum shear. The second misconception is that any displacement or any nonzero velocity gradient means deformation. Take a small rigid rotation: u x equals minus theta y and u y equals theta x. The displacement gradient matrix is nonzero, yet its symmetric part vanishes identically. The strain tensor is zero, so linear elasticity predicts no stress at all. The rotation part is theta, and every distance between points is preserved to first order. For finite rotations the linear strain tensor is no longer exactly zero but becomes of order theta squared, which is why linear elasticity requires both strains and rotations to be small.

- **Why does this work?:** A rigid rotation has nonzero displacement gradients but zero strain and zero stress. Stress cannot be reduced to a scalar pressure because traction depends on the orientation of the cut, and shear tractions appear on tilted planes even under uniaxial tension.

## [10:49] From Hooke's law to finite elements and learned potentials  
`research` · 185 words · est. 74 s
*Concepts:* hookes-law, elastic-energy-density, lame-constants

These classical tensors are everywhere in modern research and engineering. Finite-element analysis discretises the equilibrium equations, the strain displacement relation, and Hooke's law by minimising elastic energy over piecewise polynomial displacement fields, producing stiffness matrices from the same quadratic energy density we derived. In geophysics, the two isotropic moduli determine seismic wave speeds: the longitudinal speed depends on bulk modulus plus four thirds of shear modulus, and the shear speed depends on shear modulus alone. Measuring both speeds in the Earth's mantle tells us about rock composition and partial melting. In materials science, first principles calculations and resonant ultrasound experiments measure the full elastic stiffness tensor of crystals, while the isotropic two-constant law remains the baseline. Machine learning has entered the field through machine-learning interatomic potentials and graph neural networks that predict stress tensors for atoms and molecules, using equivariance under rotations as an architectural constraint. Soft robotics and biomechanics go beyond linear elasticity with finite-strain and viscoelastic models, where the deformation gradient and the Cauchy-Green strain tensor replace the linear strain, and where objectivity under rigid rotation becomes a guiding principle for constitutive laws.

- **AI / research connection:** Equivariant graph neural networks predict full stress tensors from atomic or coarse-grained configurations, building in rotational symmetry and stress symmetry so that predictions respect the same invariance principles as the continuum energy.

## [12:03] Active recall: why strain is symmetric  
`recall` · 28 words · est. 11 s
*Concepts:* strain-tensor

**Question:** Active recall. Why is the linear strain tensor symmetric, what happens to the antisymmetric part of the displacement gradient, and what is the geometric meaning of its trace?

*Model answer (revealed after the thinking pause):* The strain tensor is the symmetric combination of displacement gradients because the change in squared distance between neighbouring points involves only the sum of the two mixed derivatives. The antisymmetric part is an infinitesimal rigid rotation; it contracts with the symmetric product of coordinate differentials to zero and changes no lengths. The trace equals the divergence of the displacement and gives the fractional volume change.

## [12:14] Answer: symmetric strain, rotation dropped, trace gives volume change  
`recall` · 174 words · est. 70 s
*Concepts:* strain-tensor

Answer: start with the deformed separation dx prime equals dx plus the displacement gradient acting on dx. Squaring and subtracting the original squared length gives a contraction with dx i dx k. Because dx i dx k is symmetric, the antisymmetric part of the gradient drops out. Defining the strain tensor as one half of the partial derivative of u i with respect to x k plus the partial derivative of u k with respect to x i keeps exactly the part that changes distances. The antisymmetric part is the rotation tensor, describing a rigid turn of the neighbourhood, as in the field u x equals minus theta y and u y equals theta x, which has zero strain. For a small box aligned with the axes, each edge stretches by one plus the corresponding diagonal strain, so the volume multiplies by one plus the sum of the diagonal strains to first order. That sum is the trace, equal to the divergence of the displacement, and it is invariant under rotations of the axes.

## [13:24] Active recall: Hooke's law and stability  
`recall` · 29 words · est. 12 s
*Concepts:* hookes-law, lame-constants, elastic-energy-density

**Question:** Active recall. How do isotropy and a quadratic elastic energy lead to Hooke's law with two constants, and what are the stability conditions on the bulk and shear moduli?

*Model answer (revealed after the thinking pause):* A quadratic rotational invariant of a symmetric three-by-three tensor has two independent terms: the square of the trace and the full contraction. Differentiating with respect to strain gives sigma i k equals lambda times the trace times delta i k plus two mu times u i k. Rewriting the energy in terms of the traceless deviator gives one half K times the trace squared plus mu times the deviator contraction. Stability requires K greater than zero and mu greater than zero, which is equivalent to minus one less than nu less than one half with E greater than zero.

## [13:35] Answer: two invariants, positive energy, and bounds on Poisson's ratio  
`recall` · 212 words · est. 85 s
*Concepts:* hookes-law, elastic-energy-density

Answer: isotropy means the elastic energy density must be unchanged when the strain tensor is rotated by any orthogonal matrix. A symmetric three-by-three tensor has two independent quadratic invariants: the square of its trace u l l, and the contraction u i k u i k. So the energy is one half lambda times u l l squared plus mu times u i k u i k. The stress is the derivative of energy with respect to strain, giving lambda u l l delta i k plus two mu u i k. Splitting the strain into one third of the trace times delta plus a traceless part e i k, the contraction becomes one third of the trace squared plus e i k e i k, so the energy is one half K times the trace squared plus mu times e i k e i k, with K equals lambda plus two thirds mu. A sum of squares with independent coefficients is positive definite exactly when K and mu are both positive. Using nu equals three K minus two mu divided by two times three K plus mu, as K runs from zero to infinity at fixed positive mu, nu runs from minus one to one half, and E is positive throughout.

## [15:00] Synthesis: geometry, forces, and energy  
`synthesis` · 205 words · est. 82 s
*Concepts:* strain-tensor, stress-tensor, traction, hookes-law, lame-constants, elastic-energy-density
*Visual equation:* `\sigma_{ik} = \lambda u_{ll}\delta_{ik} + 2\mu u_{ik}, \qquad F = \tfrac12\sigma_{ik}u_{ik}`

Let us bring the lecture together. Elasticity in the small-deformation regime is built from two symmetric tensors. Strain is the symmetric part of the displacement gradient. Its trace gives the fractional volume change, its traceless part gives shear, and the antisymmetric part of the gradient is rigid rotation, which is discarded. Stress is defined through the traction across any plane: traction equals stress times normal. Its symmetry follows from angular momentum balance when there are no distributed body couples, and its divergence balances body forces in equilibrium. Hooke's law connects the two tensors. Isotropy forces the elastic energy to be a quadratic function of the two invariants of the symmetric strain tensor, so only two Lame constants survive. Differentiating the energy gives stress equals lambda times the trace times delta plus two mu times strain. Material engineers often use Young's modulus and Poisson's ratio instead, which are equivalent combinations of the Lame constants. Stability requires the shear modulus and bulk modulus to be positive, which places Poisson's ratio strictly between minus one and one half. The worked example showed how a single displacement field produces strain, rotation, stress, principal values, and stored energy, and those same steps underpin finite-element analysis, seismology, and machine-learned material models.

- **Prerequisites:** Before moving on, make sure you can derive the strain tensor from the change of squared distance, explain why stress is symmetric from angular momentum balance, and reconstruct Hooke's law from the two quadratic invariants of strain.

## [16:22] One-minute revision  
`revision` · 138 words · est. 55 s

Quick revision. Strain tensor: one half of the sum of partial derivatives of u i with respect to x k and u k with respect to x i. It is symmetric, its trace is the volume change, and the antisymmetric gradient is rigid rotation. Stress tensor: traction equals sigma i k n k, symmetric from angular momentum balance, with equilibrium divergence of sigma plus body force equals zero. Hooke's law for an isotropic solid: sigma i k equals lambda u l l delta i k plus two mu u i k. Energy density F equals one half sigma i k u i k equals one half K u l l squared plus mu e i k e i k. Stability needs K and mu positive, so minus one is less than nu which is less than one half.
