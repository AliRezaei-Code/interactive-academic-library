# Vectors and the Geometry of Space: Dot Products, Cross Products, and Surfaces

**Book:** `calculus-early-transcendentals`  
**Lecture:** `vectors-and-geometry-of-space`  
**Chapter:** `vectors-and-geometry-of-space`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2596 · **Estimated narration time:** 17 min at 150 wpm

> A lecture covering Chapter 12 of Stewart, Clegg, and Watson's Calculus: three-dimensional coordinates and vectors, the dot product and projections, the cross product and scalar triple product, lines and planes in space, and cylinders and quadric surfaces.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why three dimensions needs vectors  
`opening` · 139 words · est. 56 s
*Concepts:* three-dimensional-coordinates, vectors, dot-product, cross-product
*Interactive visual:* `MultivariableExplorer`

In the plane, a curve could be described with two coordinates and calculus could be done with slopes. In space, points have three coordinates, displacements have three components, and the geometry becomes both richer and more algebraic. This chapter introduces vectors as directed quantities with magnitude and direction, develops the dot product to measure angles and projections, and develops the cross product to produce perpendicular directions, parallelogram areas, and volumes. With those tools we write equations of lines and planes, compute distances, and then classify the curved surfaces, called quadric surfaces, that arise from quadratic equations in three variables. Along the way we will use a smart interactive explorer that draws two vectors in three dimensions, shows their cross product as a perpendicular arrow, and updates the dot product, angle, and parallelogram area live as you drag the components.

- **Notation:** A point in space is an ordered triple x, y, z, and a vector is written in angle brackets with three components or as a combination of the basis vectors i, j, and k.
- **Why does this work?:** Geometry in space needs both magnitude and direction. Vectors encode both, and the dot and cross products measure alignment, area, and orientation.

## [00:55] Arrows, components, and decomposition  
`intuition` · 164 words · est. 66 s
*Concepts:* vectors, dot-product

Think of a vector as a travel instruction: go a units along the x axis, b units along the y axis, and c units along the z axis. The length of the arrow is the straight-line distance, found by the three-dimensional Pythagorean theorem as the square root of a squared plus b squared plus c squared. Two vectors add by following one instruction after the other, which traces the diagonal of a parallelogram. Multiplying by a scalar changes the length and possibly reverses the direction. The dot product of two vectors is a single number obtained by multiplying matching components and adding. Geometrically it equals the product of the two lengths times the cosine of the angle between them. That cosine is why the dot product detects acute, right, and obtuse angles, and why dropping a perpendicular from one vector to the other gives the projection formula. Work in physics is exactly this: force times displacement times the cosine of the angle between them.

- **Example:** The vector from the origin to one comma two comma two has length three. The vector from the origin to two comma negative one comma zero has length the square root of five, and their dot product is zero, so they are perpendicular.
- **Why does this work?:** The dot product asks how much of one arrow points along another. The cross product asks how much area the two arrows span and picks the perpendicular direction by the right-hand rule.

## [02:01] Dot product, angle formula, and projection  
`rigor` · 240 words · est. 96 s
*Concepts:* dot-product
*Visual equation:* `\mathbf u\cdot\mathbf v=u_1v_1+u_2v_2+u_3v_3=|\mathbf u||\mathbf v|\cos\theta,\qquad \operatorname{proj}_{\mathbf v}\mathbf u=\frac{\mathbf u\cdot\mathbf v}{|\mathbf v|^2}\mathbf v`

The dot product of u and v is the sum u one v one plus u two v two plus u three v three. To derive the angle formula, consider the triangle whose sides are the vectors u, v, and u minus v. The law of cosines says that the squared length of u minus v equals the squared length of u plus the squared length of v minus twice the product of their lengths times cosine theta. On the other hand, expanding the dot product of u minus v with itself gives the same squared lengths minus twice u dot v. Comparing the two identities yields u dot v equals the product of the lengths times cosine theta. Orthogonality is immediate: two nonzero vectors have dot product zero exactly when cosine theta is zero, so the angle is ninety degrees. The scalar projection of u onto v is u dot v divided by the length of v. It can be negative when the angle is obtuse. Multiplying that signed length by the unit vector in the direction of v gives the vector projection, u dot v divided by the squared length of v, all times v. Subtracting the projection from u leaves a vector orthogonal to v, giving an orthogonal decomposition. The Cauchy-Schwarz inequality, that the absolute dot product is at most the product of the lengths, is simply the statement that cosine lies between negative one and one.

- **Notation:** The dot product is a scalar. The angle between nonzero vectors satisfies cosine theta equals u dot v divided by the product of their lengths, and the vector projection lies along v with signed length u dot v over the length of v.
- **Proof:** Apply the law of cosines to the triangle with sides u, v, and u minus v. Expanding the squared length of u minus v with the dot product and comparing the two expressions gives the cosine formula.

## [03:37] Cross product, area, and the scalar triple product  
`rigor` · 264 words · est. 106 s
*Concepts:* cross-product
*Visual equation:* `|\mathbf u\times\mathbf v|=|\mathbf u||\mathbf v|\sin\theta,\qquad V=|\mathbf u\cdot(\mathbf v\times\mathbf w)|`

The cross product of u and v is computed from a determinant whose first row is i, j, k, second row is the components of u, and third row is the components of v. The result is a vector perpendicular to both u and v. Its direction is determined by the right-hand rule: point the fingers of the right hand along u and curl toward v, and the thumb points along the cross product. This is why the cross product is anticommutative: swapping u and v reverses the sign. The magnitude is the product of the lengths times the sine of the angle between them. To see this algebraically, expand the squared magnitude of the cross product in components. After collecting terms, the result equals the squared length of u times the squared length of v minus the square of the dot product. Substituting the cosine formula turns this into the product of squared lengths times one minus cosine squared, which is sine squared. Taking the positive square root gives the magnitude. Geometrically, the parallelogram spanned by u and v has base equal to the length of u and height equal to the length of v times sine theta, so its area is exactly the cross-product magnitude. Half of that is the area of the triangle with sides u and v. Adding a third vector w, the scalar triple product u dot v cross w is the determinant of the three vectors. Its absolute value is the volume of the parallelepiped, and it is zero precisely when the three vectors lie in one plane.

- **Notation:** The cross product is a vector defined by a three by three determinant with i, j, k in the first row, the components of u in the second, and the components of v in the third.
- **Why does this work?:** The cross product is orthogonal to both inputs, its direction is fixed by the right-hand rule, and its length is the area of the parallelogram they span. Dotting a cross product with a third vector gives the parallelepiped volume.

## [05:22] Inside the vector explorer  
`example` · 236 words · est. 94 s
*Concepts:* dot-product, cross-product, vectors
*Visual equation:* `\mathbf u\times\mathbf v=\langle 0.2,\,-1.84,\,2.88\rangle,\qquad \mathbf u\cdot\mathbf v=0.64`
*Interactive visual:* `MultivariableExplorer`

Let us inspect the vectors tab of the multivariable explorer. Six sliders set the components of u in blue and v in red. The shaded parallelogram spanned by the two vectors has area equal to the cross-product magnitude, and the green arrow shows the direction of the cross product, scaled down so that it fits the frame. At the default values, u is one point six, zero point eight, zero point four and v is negative zero point six, one point five, one. The dot product is zero point six four, the lengths are about one point eight three three and one point nine, and the angle is about seventy nine point four degrees, close to a right angle. The cross product is approximately zero point two, negative one point eight four, two point eight eight, with length about three point four two three, which matches the parallelogram area. Drag u sub y downward until the dot product hits zero: the angle becomes ninety degrees and the parallelogram becomes a rectangle. Now set the red vector to a multiple of the blue vector: the shaded area collapses to a line segment, the cross product vanishes, and the angle reads zero or one hundred eighty degrees depending on whether the vectors point the same way or opposite ways. The same explorer has tabs for a space curve, a gradient, and a double integral, previewing the next chapters.

- **Example:** With u equal to one point six, zero point eight, zero point four and v equal to negative zero point six, one point five, one, the dot product is zero point six four, the angle is about seventy nine point four degrees, and the cross product is about zero point two, negative one point eight four, two point eight eight with length three point four two three.
- **Why does this work?:** The shaded parallelogram has area equal to the cross-product magnitude. The green arrow is the cross product, scaled down for display but pointing in the exact perpendicular direction. Making the dot product zero makes the parallelogram a rectangle; making the cross product zero makes the vectors parallel.

## [06:57] Worked example: a plane through three points  
`example` · 223 words · est. 89 s
*Concepts:* lines-and-planes, cross-product
*Visual equation:* `\mathbf n=\overrightarrow{PQ}\times\overrightarrow{PR}=\langle -5,1,-4\rangle,\qquad 5x-y+4z=15`

Let us find the plane through three points. Take P equal to one, two, three, Q equal to two, negative one, one, and R equal to zero, one, four. First form two vectors lying in the plane: PQ equals one, negative three, negative two, and PR equals negative one, negative one, one. Their cross product is perpendicular to both, so it is a normal vector to the plane. Computing the determinant gives negative five, one, negative four, and multiplying by negative one gives the equally valid normal five, negative one, four. Using the point P, the point-normal equation is five times x minus one, minus y minus two, plus four times z minus three, all equal to zero. Expanding gives five x minus y plus four z equals fifteen. Check Q: ten plus one plus four is fifteen. Check R: zero minus one plus sixteen is fifteen. The distance from the origin to this plane is the absolute value of negative fifteen divided by the square root of twenty five plus one plus sixteen, which is fifteen over the square root of forty two, about two point three one five. The length of the cross product is the square root of forty two, about six point four eight one, so the area of triangle PQR is half that, about three point two four.

- **Example:** For P equal to one, two, three, Q equal to two, negative one, one, and R equal to zero, one, four, the direction vectors PQ and PR are one, negative three, negative two and negative one, negative one, one. Their cross product is negative five, one, negative four, and the plane is five x minus y plus four z equals fifteen.
- **Notation:** The distance from the origin is fifteen divided by the square root of forty two, about two point three one five. The triangle area is half the square root of forty two, about three point two four.

## [08:26] Lines, distances, and reading quadric surfaces from traces  
`rigor` · 278 words · est. 111 s
*Concepts:* lines-and-planes, quadric-surfaces
*Visual equation:* `\mathbf r=\mathbf r_0+t\mathbf v,\qquad \mathbf n\cdot(\mathbf r-\mathbf r_0)=0,\qquad D=\frac{|\mathbf n\cdot(\mathbf r_P-\mathbf r_0)|}{|\mathbf n|}`

A line in space is specified by a point and a direction vector. Its vector equation r equals r zero plus t v becomes three parametric equations, and eliminating t gives symmetric equations when all three direction components are nonzero. A plane is specified by a point and a nonzero normal vector, giving the point-normal equation n dot r minus r zero equals zero, or a x plus b y plus c z equals d. The distance from a point to the plane is the length of the projection of the displacement from a plane point to the external point onto the normal, namely the absolute dot product divided by the length of the normal. Curved surfaces come next. A quadric surface is defined by a degree two equation in x, y, and z. Completing the square and inspecting traces in coordinate planes identifies the standard types. An ellipsoid has all squared terms with the same sign on one side and a positive constant on the other, and all its traces are ellipses. An elliptic paraboloid has one variable to the first power and two squared terms with the same sign, so horizontal traces are ellipses and vertical traces are parabolas. A hyperbolic paraboloid flips one of those signs, creating a saddle whose horizontal traces are hyperbolas. A cone has one squared term equal to the sum of the other two, a hyperboloid of one sheet has one minus sign and a connected waist, and a hyperboloid of two sheets has two minus signs and two separate bowls. When one variable is missing entirely, the surface is a cylinder whose generating curve is translated along the missing axis.

- **Notation:** A line needs a point and a direction vector. A plane needs a point and a nonzero normal vector. Distance to the plane is the absolute projection of the displacement onto the unit normal.
- **Example:** An ellipsoid has only ellipses as coordinate traces. An elliptic paraboloid has one linear variable and opens along that axis. A hyperbolic paraboloid is a saddle, with hyperbolic horizontal traces and parabolic vertical traces.

## [10:17] Order matters and dot products are scalars  
`misconception` · 221 words · est. 88 s
*Concepts:* dot-product, cross-product

Several misconceptions cause trouble in vector geometry. The first is thinking the dot product produces a vector. It produces a scalar. A zero dot product therefore does not point anywhere; it states that the vectors are perpendicular or that one of them is zero. Nonzero perpendicular vectors such as i and j have zero dot product, and so do one, two, two and two, negative one, zero. The vector that points along another vector is the projection, which is built from the dot product but is not the dot product itself. The second misconception is that the cross product is associative or commutative. It is neither. Swapping the order reverses the sign, so j cross i is negative k when i cross j is k. Grouping matters as well: take the cross product of i with i to get zero, then cross with j to get zero; but cross i with j to get k, then take i cross k to get negative j. The vector triple product identity gives the correct expansion of a cross product of a cross product when you need to regroup. A third pitfall is forgetting that the cross product is zero for parallel vectors, not just when one vector is zero. Parallel vectors span no parallelogram area, which is exactly why their cross product vanishes.

- **Why does this work?:** The dot product is a scalar, and a zero dot product means orthogonality or a zero vector, not necessarily a zero factor. The cross product depends on order and is not associative.
- **Example:** The basis vectors i and j have dot product zero but neither is zero. Also i cross i cross j is the zero vector, while i cross the cross product of i and j equals negative j.

## [11:45] Vectors in graphics, robotics, and machine learning  
`research` · 221 words · est. 88 s
*Concepts:* dot-product, cross-product, lines-and-planes

Vector geometry is everywhere in modern computation. In computer graphics, every triangle mesh stores vertices, and a face normal is computed by crossing two edge vectors. Diffuse shading uses the dot product of that normal with a light direction, and back-face culling uses the sign of a dot product with the view direction. The signed volume of a tetrahedron is a scalar triple product, and summing those over a closed mesh computes total volume and orientation, which is used in CAD and mesh repair. In robotics and mechanics, torque is position cross force and angular momentum is position cross momentum. Rotations are usually stored as matrices or unit quaternions because composing rotations with cross products alone is awkward and prone to drift. Quaternions form a four-dimensional number system whose imaginary part multiplies with the same cyclic rules as the cross product. In machine learning, data points become vectors in high-dimensional feature spaces, and similarity between embeddings is measured by cosine similarity, the dot product divided by the two norms. Linear classifiers are hyperplanes defined by a normal vector and a threshold, and kernel methods use inner products in high-dimensional spaces through the kernel trick. The dot product generalizes to any dimension; the cross product is special to three dimensions, with a further exceptional analogue in seven dimensions related to the octonions.

- **applications:** Graphics engines compute face normals by cross products and shading by dot products. Robotics represents torque and angular momentum with cross products and composes rotations using matrices or quaternions. Machine learning measures similarity of embeddings by cosine, which is a normalized dot product.
- **Why does this work?:** The cross product exists only in three and seven dimensions. In higher dimensions the dot product still works and serves as the inner product for geometry, kernels, and hyperplane classifiers, while areas become bivectors or exterior products.

## [13:14] Active recall: dot product, angle, and projection  
`recall` · 31 words · est. 12 s
*Concepts:* dot-product

**Question:** Active recall. State the two formulas for the dot product of two vectors in space, explain how it tests orthogonality, and write the scalar and vector projections of u onto v.

*Model answer (revealed after the thinking pause):* In components, u dot v is the sum of the products of matching components. Geometrically, it equals the product of the lengths times the cosine of the angle between them. Two nonzero vectors are orthogonal exactly when u dot v equals zero. The scalar projection of u onto v is u dot v divided by the length of v, and the vector projection is u dot v divided by the squared length of v, times v.

## [13:26] Answer: alignment as a scalar  
`recall` · 164 words · est. 66 s
*Concepts:* dot-product

If u has components u one, u two, u three and v has components v one, v two, v three, then u dot v equals u one v one plus u two v two plus u three v three. Geometrically, u dot v equals the length of u times the length of v times the cosine of the angle between them, so it measures how much the two vectors point in the same direction. When neither vector is zero, the cosine is zero exactly at a right angle, so u dot v equals zero is the orthogonality test. To project u onto v, first find the signed length along v, which is u dot v divided by the length of v. Multiplying that signed length by the unit vector v divided by the length of v gives the vector projection, namely u dot v divided by the squared length of v, times v. Subtracting this projection from u leaves the component orthogonal to v.

## [14:32] Active recall: cross product direction, area, and volume  
`recall` · 30 words · est. 12 s
*Concepts:* cross-product

**Question:** Active recall. How do you compute the cross product of two vectors, what is its geometric length, how is its direction fixed, and what does the scalar triple product measure?

*Model answer (revealed after the thinking pause):* The cross product is the determinant with i, j, k in the first row and the two vectors in the next rows. Its length is the product of the two lengths times the sine of the angle between them, the area of the parallelogram they span. Its direction is perpendicular to both and chosen by the right-hand rule. The scalar triple product u dot v cross w gives the signed volume of the parallelepiped, and its absolute value is that volume.

## [14:44] Answer: perpendicular by construction, area by sine  
`recall` · 184 words · est. 74 s
*Concepts:* cross-product

The cross product of u and v is found by expanding the determinant with first row i, j, k, second row the components of u, and third row the components of v. The resulting vector is orthogonal to both u and v, with orientation set by the right-hand rule: fingers along u curling toward v, thumb along the cross product. Swapping the vectors reverses the sign, so the cross product is anticommutative. Its magnitude equals the product of the lengths of u and v times the sine of the angle between them, which is the area of the parallelogram spanned by the vectors; half of that is the area of the triangle with those two sides. For three vectors, the scalar triple product u dot v cross w is the determinant of the three-by-three matrix with those rows. Its absolute value is the volume of the parallelepiped spanned by the three vectors, and it is zero exactly when the vectors are coplanar. These facts combine to give the normal vector to a plane through three points as the cross product of two edge vectors.

## [15:57] Synthesis: algebra and geometry in three dimensions  
`synthesis` · 201 words · est. 80 s
*Concepts:* vectors, dot-product, cross-product, lines-and-planes, quadric-surfaces
*Visual equation:* `\mathbf u\cdot\mathbf v=|\mathbf u||\mathbf v|\cos\theta,\qquad |\mathbf u\times\mathbf v|=|\mathbf u||\mathbf v|\sin\theta,\qquad V=|\mathbf u\cdot(\mathbf v\times\mathbf w)|`

This chapter built three-dimensional geometry from vector algebra. Points are triples, distances come from the three-dimensional Pythagorean theorem, and spheres are written by completing the square. Vectors carry magnitude and direction, add tip to tail, and decompose into the basis vectors i, j, and k. The dot product turns two vectors into a scalar equal to the product of their lengths times cosine theta, measuring alignment, detecting orthogonality, and yielding scalar and vector projections. The cross product turns two vectors into a third vector perpendicular to both, with direction set by the right-hand rule and length equal to the product of the lengths times sine theta, which is the area of the spanned parallelogram. The scalar triple product gives the parallelepiped volume and tests coplanarity. Planes are point-normal equations with normal vector from a cross product, lines are point-direction equations, and the distance from a point to a plane is the absolute projection of a displacement onto the unit normal. Quadric surfaces are classified by completing the square and reading traces: ellipsoids, paraboloids, saddles, cones, hyperboloids, and cylinders. In the next chapter these vectors become functions of a parameter, and we differentiate and integrate them to describe motion along space curves.

- **Prerequisites:** Before moving on, make sure you can add vectors, compute lengths and unit vectors, use dot products for angles and projections, compute cross products and triple products, find planes and distances, and recognize quadric surfaces from traces.
- **Why does this work?:** The dot product encodes cosine and projection; the cross product encodes sine, perpendicularity, and area; the scalar triple product encodes volume. Together they turn three-dimensional geometry into compact vector algebra.
