# Electrostatics of Dielectrics: Polarization, Bound Charge, and Permittivity

**Book:** `landau-electrodynamics-continua`  
**Lecture:** `electrostatics-of-dielectrics`  
**Chapter:** `electrostatics-of-dielectrics`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 2914 · **Estimated narration time:** 19 min at 150 wpm

> A lecture on sections six and seven of Landau and Lifshitz's Electrodynamics of Continuous Media: how molecular dipoles average into a polarization field, how bound charge is screened by the electric displacement, and how permittivity encodes density, temperature, frequency, crystal anisotropy, and cavity geometry.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why a dielectric changes the field  
`opening` · 151 words · est. 60 s
*Concepts:* polarization, bound-charge, electric-displacement, permittivity
*Visual equation:* `\mathbf D = \varepsilon_0\mathbf E + \mathbf P`
*Interactive visual:* `InteractiveEquation`

Hello, and welcome to this lecture on the electrostatics of dielectrics from Landau and Lifshitz's Electrodynamics of Continuous Media. If you slide a slab of glass between the plates of a charged capacitor, the voltage across the plates drops and the capacitance rises. The free charge on the plates has not changed. What changed is the medium between them. The electric field polarizes the molecules of the glass, shifting positive and negative charge slightly in opposite directions. Those tiny displacements add up to a macroscopic dipole moment per unit volume, called the polarization. The polarization produces its own charge on the surfaces of the slab, and that bound charge partially cancels the free charge on the plates. To describe this cleanly we introduce the electric displacement, D equals epsilon zero E plus P, and the permittivity that relates D to E. On the screen you can see the definition of D.

## [01:00] A forest of tiny arrows  
`intuition` · 186 words · est. 74 s
*Concepts:* polarization, bound-charge

Let us build the picture first. Imagine the dielectric as a dense forest of tiny arrows, one per molecule. In an unpolarized state the arrows point in random directions, or cancel by symmetry, and their average is zero. Switch on an electric field. Electrons shift slightly against the field and nuclei shift with it, stretching each molecule into a dipole. Molecules that already have a permanent dipole, like water, also rotate to lean toward the field, although thermal collisions resist alignment. Now the forest has a net arrow density, the polarization P. If all arrows are parallel and equal, the positive head of one nearly touches the negative tail of the next, so the charges cancel in the interior. Only at the surfaces are there uncompensated ends, negative on one face and positive on the other. If the arrows are denser in one region than another, there is also a leftover charge in the interior where the arrow flow diverges. That is the meaning of bound charge. It is real charge, but it is tied to molecules and cannot be carried away as a free current.

- **Notation:** Each neutral molecule carries a small electric dipole moment. Averaging the dipole moments over a tiny volume that still contains many molecules gives the smooth vector field P, the polarization.
- **Why does this work?:** If the little dipole arrows are parallel everywhere, their heads and tails cancel inside the material and only the two faces show charge. If the arrow density varies from place to place, volume bound charge appears where the arrows bunch or spread out.

## [02:14] Bound charge from the divergence of polarization  
`rigor` · 215 words · est. 86 s
*Concepts:* polarization, bound-charge
*Visual equation:* `\rho_b = -\nabla\cdot\mathbf P, \qquad \sigma_b = \mathbf P\cdot\mathbf n`

Now let us derive the bound charge density. Inside a small volume, each molecule contributes a dipole moment p, equal to the sum of its charges times their positions relative to the molecule centre. Averaging p over a volume delta V that is tiny macroscopically but large enough to contain many molecules defines the polarization P as dipole moment per unit volume. Consider a small test volume inside the dielectric, with boundary surface S. If the dipoles are not uniform, some dipoles stick across the boundary. The amount of positive charge pushed out across the boundary equals the integral over S of P dot n, where n is the outward normal. Since total charge is conserved, the bound charge remaining inside is minus that flux. Applying the divergence theorem converts minus the surface integral of P dot n into minus the integral over the volume of the divergence of P. Therefore the bound charge density in the bulk is minus the divergence of P. On a boundary surface where the polarization drops to zero outside, the same bookkeeping gives a surface density sigma b equal to P dot n. For a uniformly polarized slab, the divergence vanishes inside, so all the bound charge sits on the two faces with opposite signs and zero net total.

- **Proof:** A dipole carries positive charge to one side and negative charge to the other. When dipoles straddle a surface, the net charge that crosses outward per unit area is P dot n. Integrating over a closed surface and applying the divergence theorem turns minus the outgoing flux into the volume integral of minus the divergence of P, which identifies the bound volume charge density.

## [03:40] Introducing the electric displacement  
`rigor` · 218 words · est. 87 s
*Concepts:* electric-displacement, bound-charge
*Visual equation:* `\nabla\cdot\mathbf D = \rho_{\text{free}}, \qquad \nabla\times\mathbf E = 0`

Here is the key step of the chapter. The macroscopic electric field E is generated by all charges, the free charge we place on conductors plus the bound charge induced in the dielectric. So Gauss's law for E reads: divergence of E equals free charge plus bound charge, all divided by epsilon zero. But the bound charge is minus the divergence of P. Move that term to the other side and we get that the divergence of the combination epsilon zero E plus P equals the free charge density alone. We name that combination the electric displacement D. In SI units, D equals epsilon zero E plus P. In Landau's Gaussian units the definition is D equals E plus four pi P, and Gauss's law for D has a factor of four pi on the right. The dimensional constant differs, but the physics is identical and the relative permittivity is dimensionless and equal to one in vacuum in both systems. Notice what is gained. The flux of D through any closed surface equals the free charge enclosed, which is what we control experimentally. The field E remains curl-free in electrostatics, so it still comes from a scalar potential. Inside a linear dielectric, D and E are proportional, so knowing the free charges and the permittivity determines the field.

- **Why does this work?:** The electric field is sourced by all charges, both free and bound. Because the bound charge is minus the divergence of P, moving that term to the left side of Gauss's law defines a new field D equals epsilon zero E plus P whose only source is free charge.

## [05:08] Permittivity and the Clausius-Mossotti relation  
`rigor` · 263 words · est. 105 s
*Concepts:* permittivity, dielectric-susceptibility
*Visual equation:* `\mathbf D = \varepsilon_0\varepsilon_r\mathbf E, \qquad \frac{\varepsilon_r - 1}{\varepsilon_r + 2} = \frac{n\alpha}{3\varepsilon_0}`
*Interactive visual:* `InteractiveEquation`

In a linear isotropic dielectric the polarization is proportional to the field: P equals epsilon zero chi times E, where chi is the electric susceptibility. Then D equals epsilon zero times one plus chi times E, and we call one plus chi the relative permittivity epsilon r. Where does epsilon r come from microscopically? For a dilute gas of nonpolar molecules of polarizability alpha and number density n, each molecule feels roughly the applied field, so the polarization is n alpha E and chi is n alpha divided by epsilon zero. In a dense liquid or solid the molecule feels a local field enhanced by its neighbours. For a spherical cavity in an isotropic medium the Lorentz local field is E plus P divided by three epsilon zero. Combining this with P equals n alpha times the local field gives the Clausius-Mossotti relation: epsilon r minus one divided by epsilon r plus two equals n alpha divided by three epsilon zero. This relation explains several real effects. Heating a nonpolar liquid lowers its density and therefore lowers epsilon r. Polar molecules add an orientational polarizability equal to the permanent dipole squared divided by three k T, so the susceptibility of a polar gas falls as one over temperature, the Curie-Debye law. And if n alpha divided by three epsilon zero approaches one, the local field reinforces itself without bound, signalling the instability that leads to a ferroelectric transition. On the screen you can vary the plate separation, permittivity, and voltage of a filled capacitor and watch capacitance, charge, field, displacement, and energy respond.

- **Notation:** The relative permittivity epsilon r is one plus the susceptibility chi. In an anisotropic crystal it becomes a symmetric tensor, with different principal values along different crystal axes.
- **Example:** Water has a static relative permittivity near eighty because its permanent dipoles reorient, but at optical frequencies only the electrons follow the field and the value falls to about one point seven seven, the square of the refractive index.

## [06:53] Boundary conditions and refraction of field lines  
`rigor` · 218 words · est. 87 s
*Concepts:* electric-displacement, permittivity
*Visual equation:* `E_{2t} = E_{1t}, \qquad D_{2n} - D_{1n} = \sigma_{\text{free}}, \qquad \frac{\tan\theta_1}{\tan\theta_2} = \frac{\varepsilon_1}{\varepsilon_2}`

At an interface between two dielectrics, two boundary conditions rule the field. First, because the electrostatic field is conservative, its line integral around any closed loop is zero. Take a rectangular loop with long sides parallel to the interface, one in each medium, separated by a negligibly small height. The short sides contribute nothing in the limit, so the tangential component of E is continuous: E one t equals E two t. Equivalently, the electrostatic potential is continuous across the interface. Second, apply Gauss's law for D to a thin pillbox that straddles the interface. Side flux vanishes as the thickness goes to zero, so the difference of the normal components of D equals the free surface charge density on the interface. If there is no free charge there, the normal component of D is continuous. For two isotropic linear dielectrics, write the tangential field as E sine theta and the normal displacement as epsilon E cosine theta, where theta is measured from the normal. Dividing the expressions for the tangent of theta in the two media gives tangent theta one over tangent theta two equals epsilon one over epsilon two. Field lines bend away from the normal when they enter a medium of higher permittivity, because the normal field is suppressed while the tangential field stays fixed.

- **Proof:** Integrate E around a thin rectangular loop crossing the boundary to show tangential E is continuous. Integrate D over a thin pillbox to show the normal jump in D equals the free surface charge. Divide the resulting tangent ratios to obtain the refraction law.

## [08:20] Worked example: a uniaxial crystal  
`example` · 411 words · est. 164 s
*Concepts:* permittivity, electric-displacement
*Visual equation:* `D_i = \varepsilon_{ij} E_j, \qquad u = \tfrac12\mathbf E\cdot\mathbf D`

Let us work through a crystal example. A uniaxial dielectric has principal relative permittivity nine along the optic axis, which we call z, and four in the perpendicular directions. A uniform electric field of magnitude one times ten to the fifth volts per metre points in the x z plane, thirty degrees from the optic axis. First resolve the field. The component along the optic axis is E cosine thirty, about eight point six six times ten to the fourth volts per metre. The perpendicular component is E sine thirty, which is five point zero times ten to the fourth volts per metre. Next apply the anisotropic constitutive law: multiply each component by the corresponding principal permittivity. For the parallel component, take epsilon zero times nine times eight point six six times ten to the fourth. Using epsilon zero equals eight point eight five four times ten to the minus twelve farads per metre, this gives six point nine zero one times ten to the minus six coulombs per square metre. For the perpendicular component, epsilon zero times four times five point zero times ten to the fourth gives one point seven seven one times ten to the minus six coulombs per square metre. The magnitude of D is the square root of the sum of squares, seven point one two five times ten to the minus six coulombs per square metre. Its angle from the optic axis is the arctangent of one point seven seven one over six point nine zero one, which is fourteen point thirty nine degrees. The field is at thirty degrees, so D lies about fifteen point six degrees closer to the optic axis than E: displacement and field are not parallel. The energy density is one half E dot D, which is one half of eight point six six times ten to the fourth times six point nine zero one times ten to the minus six plus five point zero times ten to the fourth times one point seven seven one times ten to the minus six. That is one half of zero point five nine seven seven plus zero point zero eight eight five four, which is zero point three four three joules per cubic metre. As a check, an isotropic medium with permittivity four would give zero point one seven seven joules per cubic metre, and one with permittivity nine would give zero point three nine eight; the anisotropic value lies between them.

- **Example:** Take a uniaxial crystal with relative permittivity nine along the optic axis and four perpendicular to it. Apply a field of one hundred kilovolts per metre at thirty degrees to the optic axis.
- **Why does this work?:** Each component of E is multiplied by a different principal permittivity. The parallel component dominates because both the permittivity and the cosine are larger, so D lies closer to the optic axis than E does.

## [11:04] Empty gaps and the myth of the constant permittivity  
`misconception` · 241 words · est. 96 s
*Concepts:* permittivity, bound-charge

Two misconceptions deserve attention. The first is that an empty region inside a dielectric always has a weaker field than the dielectric itself. Suppose a parallel plate capacitor with fixed free charge density sigma is filled with a dielectric of relative permittivity four, so the field inside is sigma divided by four epsilon zero. Now separate the dielectric slightly from one plate, creating a thin flat air gap. There is no free charge on the dielectric surface, so the normal component of D is continuous across the gap. In the air, D equals epsilon zero times the air field; in the dielectric, D equals four epsilon zero times the dielectric field. Therefore the air gap has four times the field of the dielectric. If instead you drill a needle-shaped cavity parallel to the field, the tangential component of E is continuous and the cavity field equals the bulk field. Shape matters. This is why flat voids in high-voltage insulation are dangerous: the local field is enhanced and can trigger partial discharge. The second misconception is that relative permittivity is a fixed material constant like atomic number. It depends on density through the Clausius-Mossotti relation, on temperature through orientational polarization, and on frequency because electronic, ionic, and orientational mechanisms respond on different time scales. Water is near eighty statically and about one point seven seven at optical frequencies. In a crystal it is a tensor with different principal values along different axes.

- **Why does this work?:** Permittivity is a response function, not an identity label. It depends on density, temperature, frequency, crystal direction, and microstructure, and the field in an empty cavity depends on the cavity shape through the boundary conditions.

## [12:41] From high-k gates to metamaterials  
`research` · 203 words · est. 81 s
*Concepts:* permittivity, polarization, electric-displacement

Why does this classical material still drive modern research? In semiconductor devices, shrinking transistors requires gate insulators with high permittivity so that a physically thicker layer can still control the channel while blocking leakage current. Hafnium dioxide, with relative permittivity around twenty to twenty five, replaced silicon dioxide in advanced logic technology, and ferroelectric hafnium zirconium oxide is studied for memory and neuromorphic computing. In optics and microwave engineering, metamaterials engineer the effective permittivity to be anisotropic, near zero, or even negative, and transformation optics treats permittivity and permeability as coordinate dependent tensors. Effective medium theories such as Maxwell-Garnett and Bruggeman extend the Clausius-Mossotti idea to composites and predict how inclusions change the effective response. Liquid crystal displays exploit both the anisotropy of the permittivity tensor and the reorientation of molecules in an applied field. In computational physics, density functional perturbation theory computes the dielectric tensor from electronic structure, and machine learning models predict dielectric properties across large materials databases. In geophysics and biology, dielectric spectroscopy measures permittivity as a function of frequency to identify relaxation processes in rocks, ice, cell membranes, and protein solutions. Everywhere the conceptual core is the same: separate free charge from polarization response, then specify the constitutive tensor.

- **AI / research connection:** Equivariant machine-learning models and density-functional perturbation theory now predict full dielectric tensors and refractive indices for thousands of candidate materials, using crystal symmetry as a hard constraint.

## [14:02] Active recall: bound charge and the displacement field  
`recall` · 29 words · est. 12 s
*Concepts:* bound-charge, electric-displacement

**Question:** Active recall. How are the bound volume and surface charge densities related to the polarization, and why does defining D equals epsilon zero E plus P simplify Gauss's law?

*Model answer (revealed after the thinking pause):* Bound volume charge density is minus the divergence of P, and bound surface charge density is P dot n on a surface with outward normal n. These come from averaging dipole charge over a small volume and applying the divergence theorem. Since the electric field is sourced by free plus bound charge and the bound part is minus the divergence of P, moving it to the other side of Gauss's law gives the divergence of epsilon zero E plus P equals the free charge density. Defining D as that combination leaves only free charge as the source of D.

## [14:14] Answer: bound charge is minus divergence of P, and D sees only free charge  
`recall` · 180 words · est. 72 s
*Concepts:* bound-charge, electric-displacement

Answer: inside a dielectric, each displaced molecule is a dipole. The net charge pushed out through the boundary of a small volume is the surface integral of P dot n. By charge conservation the bound charge left inside is minus that flux. The divergence theorem turns it into the volume integral of minus the divergence of P, so the bound volume density is minus div P. On a surface where P drops to zero outside, the surface bound charge is P dot n with the outward normal. Gauss's law for the electric field says div E equals free charge plus bound charge divided by epsilon zero. Substituting bound charge equals minus div P and moving that term to the left gives div of the quantity epsilon zero E plus P equals the free charge density. Naming that quantity D gives Gauss's law for D with only free charge on the right. In a linear isotropic medium, P equals epsilon zero chi E, so D equals epsilon zero times one plus chi E, and the relative permittivity is one plus chi.

## [15:26] Active recall: microscopic origin of permittivity and anisotropy  
`recall` · 24 words · est. 10 s
*Concepts:* permittivity, dielectric-susceptibility

**Question:** Active recall. What does the Clausius-Mossotti relation say about the dependence of permittivity on density, and how does permittivity behave in an anisotropic crystal?

*Model answer (revealed after the thinking pause):* The Clausius-Mossotti relation states that epsilon r minus one divided by epsilon r plus two equals n alpha divided by three epsilon zero, where n is the number density and alpha the molecular polarizability. For nonpolar materials with roughly constant alpha, the left side is proportional to density, so heating a liquid lowers its permittivity. For polar molecules, alpha gains an orientational term p zero squared over three k T, which falls with temperature. In an anisotropic crystal the permittivity is a symmetric tensor whose eigenvectors are the principal axes; D is not generally parallel to E, and a uniaxial crystal has two distinct principal values, epsilon parallel and epsilon perpendicular.

## [15:35] Answer: density, temperature, and a symmetric permittivity tensor  
`recall` · 212 words · est. 85 s
*Concepts:* permittivity, dielectric-susceptibility

Answer: in the Lorentz local-field picture, a molecule in a spherical cavity inside an isotropic dielectric feels the macroscopic field plus P over three epsilon zero. Setting the molecular dipole to alpha times that local field, multiplying by number density n, and relating P to epsilon r minus one gives epsilon r minus one over epsilon r plus two equals n alpha over three epsilon zero. For a nonpolar material alpha is nearly constant, so the left side tracks the number density; reducing density by heating lowers epsilon r. For polar molecules, thermal averaging gives an orientational contribution to alpha equal to p zero squared divided by three k T, so the susceptibility of a polar gas is proportional to density and inversely proportional to temperature. In a crystal, the polarization need not be parallel to the applied field. The constitutive relation becomes D i equals epsilon i j E j, where the permittivity tensor is symmetric and can be diagonalised by choosing principal axes. For a uniaxial crystal there are two principal values, epsilon parallel along the optic axis and epsilon perpendicular across it. Because different components are multiplied by different factors, D generally points in a different direction from E, and the energy density is one half E dot D.

## [17:00] Synthesis: polarization, screening, and response  
`synthesis` · 224 words · est. 90 s
*Concepts:* polarization, bound-charge, electric-displacement, permittivity, dielectric-susceptibility
*Visual equation:* `\mathbf D = \varepsilon_0\mathbf E + \mathbf P, \qquad \rho_b = -\nabla\cdot\mathbf P, \qquad D_i = \varepsilon_{ij}E_j`

Let us bring the lecture together. A dielectric is an insulator full of polarizable molecules. An applied field shifts or rotates their charge and creates a macroscopic polarization P, the dipole moment per unit volume. Nonuniform polarization produces bound charge: volume density minus the divergence of P, and surface density P dot n on the boundary. Because the electric field is generated by free and bound charge together, while the displacement D equals epsilon zero E plus P is sourced only by free charge, Gauss's law splits into a source equation for D and the curl-free condition for E. The constitutive relation closes the system. In a linear isotropic medium P equals epsilon zero chi E and D equals epsilon zero epsilon r E, with epsilon r equal to one plus chi. At interfaces, tangential E is continuous and the normal jump in D is the free surface charge, which bends field lines and makes the field in a thin flat void larger than in the surrounding dielectric. Microscopically, Clausius-Mossotti links epsilon r to density and molecular polarizability, and orientational polarization adds a temperature-dependent term. In crystals the permittivity is a symmetric tensor, so D and E can point in different directions. These ideas lead directly to the thermodynamics of dielectrics, electrostriction, ferroelectricity, and the engineered permittivity tensors of modern metamaterials and high-k devices.

- **Prerequisites:** Before moving on, make sure you can derive the bound charge density from the divergence of polarization, derive both interface conditions from the integral Maxwell equations, and compute the field and displacement in a filled capacitor and in a uniaxial crystal.

## [18:30] One-minute revision  
`revision` · 139 words · est. 56 s

Quick revision. Polarization P is dipole moment per unit volume. Bound charge density is minus div P in the bulk and P dot n on surfaces. Electric displacement D equals epsilon zero E plus P, and div D equals free charge density while curl E stays zero. Linear isotropic dielectric: P equals epsilon zero chi E, D equals epsilon zero epsilon r E, epsilon r equals one plus chi. Interfaces: tangential E continuous, normal D jumps by free surface charge, and tangent theta one over tangent theta two equals epsilon one over epsilon two. Clausius-Mossotti: epsilon r minus one over epsilon r plus two equals n alpha over three epsilon zero. Anisotropic crystal: D i equals epsilon i j E j with symmetric tensor; flat cavity field is enhanced by epsilon r while a needle cavity field is unchanged.
