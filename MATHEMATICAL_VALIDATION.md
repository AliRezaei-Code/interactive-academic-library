# Mathematical Validation

This document records **how the mathematics in Theoria is checked**, what was verified on 2026-12-27, and what is explicitly *not* claimed. Every number shown in a widget, interactive equation, worked example or exercise is computed at runtime by the pure TypeScript engine in `src/engine/`; nothing is pre-baked into the UI.

Validation has four independent layers:

1. **Engine unit tests (Vitest, 39 tests)** — exact values, edge cases, invalid inputs and convergence behaviour for linear algebra, calculus, probability, complex numbers, quantum states/gates and answer validation.
2. **Content-integrity tests (Vitest, 5 tests)** — every implemented module has real TOC coverage, required conceptual layers, exercises, definitions, equations, a complete narration script and a valid concept-graph footprint.
3. **Browser verification (Playwright, 32 tests, real headless Chrome)** — every widget is driven through real inputs and its live readouts are compared to independently known values (listed below), including `MultivariableExplorer` (vectors, space curve, gradient, double integral), `AerodynamicsExplorer` (isentropic flow, normal shock, thin airfoil, boundary layer, standard atmosphere), and `NormalShockLab` (shock jump, moving shock, pitot reading and entropy admissibility). Each test also fails on any console or page error.
4. **Narration cross-check** — lecture scripts must state the same formulas and numbers as the written chapters and may not contain raw LaTeX in spoken text (`scripts/generate_narration.py` validates all 120 scripts, 0 errors).

Run everything locally:

```bash
npm test                              # 45 Vitest tests
npm run build && npm run preview &    # production build on :4173
npm run test:e2e                      # 33 Playwright tests
npm run narration:validate            # narration schema + spoken-language checks
npm run audio:validate                # 14/74 generated MP3s + 60 narration-ready, 0 errors
# npm run audio:validate -- --require-all-audio   # strict gate: currently fails until the 60 newer lectures get MP3s
```

**Result (last run, 2027-01-01):** 45/45 unit & content tests pass (including WCAG AA contrast checks for light and dark themes) · 33/33 browser tests pass (all 120 chapters render with 0 KaTeX/console errors; `MultivariableExplorer`, `AerodynamicsExplorer` and `NormalShockLab` driven through all their modes, concept-graph zoom controls exercised, and the audiobook player close/reopen flow verified) · 120/120 narration scripts valid (1,765 segments, 289,451 words) · 14/14 generated MP3s decode cleanly with 0 errors and 0 warnings · 106 further lectures are narration-ready for browser voice. The 14 modules marked `complete` were advanced only after review, browser checks and audio validation; the 106 newer modules stay `implemented`. **Stewart Calculus is fully linked (179/179 TOC nodes, 18 modules), Anderson's *Fundamentals of Aerodynamics* has all 20 chapters + Appendices A–E linked (25 modules; 326/330 nodes — the four Part headings are non-linkable group rows), and the English FPV Drone Tactics Handbook has all 24 nodes linked across 5 modules.**

NormalShockLab checks now assert p₂/p₁ = 4.5000 → 10.3333 and M₂ = 0.5774 at M₁ = 2 → 3, shock-tube speed scaling with T₁ at fixed pressure ratio, pitot reading 5.6404 at M₁ = 2 with the subsonic-formula Mach error −10.6%, and the entropy verdict flipping from +0.3273 (physical) to −0.8139 (unphysical) at M₁ = 0.5. The normal-shock worked example was corrected during this pass: upstream stagnation pressure at M₁ = 2 is 792.8 kPa, so p₀₂ = 0.7209 × 792.8 = 571.5 kPa (not 73.04 kPa), and a naive subsonic pitot inversion underestimates Mach (1.788 instead of 2.000).

---

## 1. Engine inventory and unit-test coverage

| Engine module | What it computes | Representative checks (all in `tests/engine/`) |
|---|---|---|
| `mathematics/linalg.ts` | Vectors, dot/cross products, norms, matrix multiply, determinant, RREF, rank, null space, linear (in)dependence, inverse & linear solve, Gram–Schmidt, symmetric eigen-decomposition (2×2 analytic, Jacobi for larger), singular values, 2×2 / symmetric-3×3 eigenvalues | Cross product & norm identities; rejection of mismatched dimensions and zero-vector normalization; singular matrix has det 0 and is rejected by `solve`; RREF/rank/null-space consistency; 90° rotation has eigenvalues ±i; Jacobi diagonalisation reconstructs A; zero matrix handled; unsupported non-symmetric 3×3 eigenvalues rejected explicitly rather than faked (`linalg.test.ts`, 14 tests) |
| `mathematics/calculus.ts` | Numerical differentiation, Simpson integration, gradient/Hessian, Newton step, gradient descent with divergence detection | Derivative vs analytic; Simpson quadrature exact for cubics/quadratics; Hessian of quadratic; gradient descent converges on a convex bowl and flags divergence when the step is too large (`calculus-quantum.test.ts`) |
| `mathematics/probability.ts` | Error function, normal pdf/cdf/inverse quantiles, binomial, Poisson, exponential, Bayes posterior, expectation/variance, sample statistics, seeded normal sampler | erf accuracy; pdf integrates/normalises; canonical normal probabilities (68–95–99.7); binomial & Poisson normalise; exponential cdf edge cases; classic rare-disease posterior; rejection of p(D)=0 and invalid parameters; deterministic seeded samples (`probability.test.ts`, 13 tests) |
| `mathematics/complex.ts` | Complex arithmetic, modulus, argument, polar form | Multiplication and modulus (`calculus-quantum.test.ts`) |
| `mathematics/quantum.ts` | Single-qubit states, Bloch vector, Pauli/H/phase/T gates, multi-qubit tensor products, CNOT with arbitrary control/target, measurement probabilities, entanglement check | Bloch parametrisation round-trip; gate action on |0⟩/|1⟩; H+CNOT → Bell state with 50/50 marginals; CNOT on all basis inputs; unnormalised/invalid input rejection (`calculus-quantum.test.ts`, 5 tests) |
| `assessment/validate.ts` | Numeric answers with tolerance and units, multiple choice, matrix parsing (several bracket formats) & comparison, proof self-assessment | Tolerance boundaries; matrix parsing formats; wrong-dimension rejection (`calculus-quantum.test.ts`) |

Additional content-integrity tests (`tests/engine/content.test.ts`) verify: 75 works catalogued with non-empty TOCs (7,342 nodes, 41,928 pages); 120 implemented modules map to real TOC nodes with honest book status (a book is `complete` only when every node is covered and every module is `complete`);
- every one of the 120 chapters has the required metadata, narration and deep sections, including 466 uniquely identified exercises and at least four depth levels in its `<Why>` ladder;
- every one of the 120 narration scripts is complete, spoken-language (no raw LaTeX), with active recall and contextual controls, and at least 1,000 words;
- the 57-concept prerequisite graph is connected and every edge points to a real concept.

---

## 2. Per-module review

Each row below records the line-by-line reviewed reference modules (sections 1–14, all `complete`). In addition, **106 newer modules** were added as `implemented`: 60 covering the other works (Hegel, Heidegger, Deleuze & Guattari, CCRU, Lévi, Girard, Afnan, Caminada, Avicenna's Theology/Physics/Canon, 35 computation/engineering/history/life-science/professional works, and the remaining Landau and Canadian doctrine volumes), **17 calculus chapters** completing Stewart Calculus (Preview, missing chapters 1 and 3–11, multivariable chapters 12–16 and Appendixes), **25 aerodynamics chapters/appendices** completing Anderson's *Fundamentals of Aerodynamics* (Chapters 1–20 and Appendices A–E), and **4 FPV handbook modules** completing the English edition (all 24 TOC nodes; the original tactics module now covers all 19 patterns). Each passed `scripts/check_module.mjs` (coverage mapping, required conceptual layers, live computed widgets, ≥3 exercises, ≥1,000-word narration schema) and rendered in real Chrome with zero KaTeX/console errors. The calculus chapters use `MultivariableExplorer` (checked against exact values: u·v = 0.640 → 1.600, helix curvature 0.8909, f(1.1, 0.7) = 0.36, directional derivative 1.1, exact double integral 6.2500 with shrinking Riemann error); the aerodynamics chapters use the new `AerodynamicsExplorer` smart lab (checked in `widgets.spec.ts`: normal shock p₂/p₁ = 4.5000 at M₁ = 2 → 10.3333 at M₁ = 3, M₂ = 0.5774, isentropic p/p₀ = 0.2353 at M = 1.6, thin-airfoil Cl = 0.439 at α = 4°, boundary-layer Re ~ 8.2×10⁶, ISA T = 255.65 K at 5 km) and the dedicated `NormalShockLab` (jump ratios, moving-shock tube, pitot-error comparison, entropy-admissibility branches), alongside `VectorFieldExplorer` and live `InteractiveEquation` labs. Their numeric examples were hand-checked by their authors, but they have **not** received the same line-by-line external review as the reference modules and are not claimed as `mathematically-reviewed` or `complete`.

### 1. Landau & Lifshitz, *Mechanics* — The Principle of Least Action (`landau-mechanics/least-action`)
- **Claims:** action functional $S=\int L\,dt$; Euler–Lagrange equation derived from stationarity for fixed endpoints; free-particle $L=\tfrac12 m v^2$; energy $E=v\partial L/\partial v-L$; cyclic coordinate ⇒ conserved momentum; pendulum small-angle period $2\pi\sqrt{\ell/g}$.
- **Computation & verification:** `ActionExplorer` integrates the action numerically for $x(t)=t+\varepsilon\sin(\pi t)$ on $[0,1]$, $m=1$. At $\varepsilon=0$ the straight-line excess is exactly $0$; at $\varepsilon=1.2$ the test asserts excess $\approx 3.55 = \tfrac14\pi^2\varepsilon^2$ from the analytic evaluation of the functional. Pendulum energy bars are driven by a symplectic integrator; setting damping $b$ produces positive dissipated energy while total energy decreases.
- **E2E:** `widgets.spec.ts` › ActionExplorer; reading specs render and solve its numeric exercise ($4.9348\ \mathrm{J\,s}$).

### 2. Landau & Lifshitz, *Classical Theory of Fields* — Spacetime Interval (`landau-fields/spacetime-interval`)
- **Claims:** $ds^2=c^2dt^2-dx^2$ invariant under boosts; $\gamma=1/\sqrt{1-\beta^2}$; time dilation; proper time; interval sign classifies timelike/spacelike/lightlike separation.
- **Computation & verification:** `LorentzExplorer` boosts event A and B by $\beta$ and recomputes primed coordinates. Browser test sets $\beta=0.8$ and asserts $\gamma=1.6667$ (exact $5/3$), that $s^2$ is unchanged, and that the independent `s′² check` agrees. Moving event B to $x=3.5$, $ct=0.5$ yields spacelike separation, as asserted.
- **E2E:** `widgets.spec.ts` › LorentzExplorer.

### 3. Feynman Lectures Vol. I — Conservation of Energy (`feynman-lectures-vol1/conservation-of-energy`)
- **Claims:** $T=\tfrac12 mv^2$; work–energy theorem; mechanical energy conserved without damping, dissipated with friction; relativistic energy $E=\gamma mc^2$ reduces to $mc^2+\tfrac12mv^2$.
- **Computation & verification:** `EnergyLab` integrates the pendulum equations of motion; the browser test toggles play/pause, asserts the total-energy readout is positive (in joules), and after raising damping to $0.4$ and letting it run, the dissipated-energy bar becomes strictly positive.
- **E2E:** `widgets.spec.ts` › EnergyLab.

### 4. Feynman Lectures Vol. II — Differential Calculus of Vector Fields (`feynman-lectures-vol2/vector-fields`)
- **Claims:** gradient and directional derivative $D_{\hat n}\phi=\nabla\phi\cdot\hat n$; divergence as flux per unit area; curl as circulation per unit area; $\nabla\times(\nabla\phi)=0$, $\nabla\cdot(\nabla\times\mathbf F)=0$.
- **Computation & verification:** `VectorFieldExplorer` computes flux and circulation by numerical quadrature around a square test box and compares them to the analytic field's exact divergence/curl. Test: radial field $\mathbf F=(x,y)$ at a $0.15$ box gives exact $\nabla\cdot\mathbf F=2.00$ and flux/area $\approx 2$; vortex field $(-y,x)$ gives $\nabla\cdot\mathbf F=0.00$ and $\nabla\times\mathbf F=2.00$. `InteractiveEquation` directional derivative at $\theta=90°$ to the gradient is $0.000$. The JavaScript `CodePlayground` runs a live numerical divergence computation and reports agreement with the exact value.
- **E2E:** `widgets.spec.ts` › VectorFieldExplorer; CodePlayground & interactive-equation test.

### 5. Feynman Lectures Vol. III — Quantum Behavior (`feynman-lectures-vol3/quantum-behavior`)
- **Claims:** two-path amplitude $A=A_1+A_2$, intensity $P=|A_1+A_2|^2$; which-path distinguishability $D$ gives visibility $V=\sqrt{1-D^2}$; de Broglie $p=h/\lambda$.
- **Computation & verification:** `DoubleSlitExplorer` accumulates individual electron detections (real sampled arrivals, not just a drawn curve), switches to classical bullets/wave modes. Test asserts detections increase by ≥ 200 after firing 220 electrons, $V=0.00$ at distinguishability 1, $V=1.00$ at 0, and that the bullets/wave descriptions swap correctly.
- **E2E:** `widgets.spec.ts` › DoubleSlitExplorer.

### 6. Feynman Lectures on Computation — Reversible Computation (`feynman-computation/reversible-computation`)
- **Claims:** Landauer cost $k_BT\ln 2$ per erased bit; $N$-bit erasure cost $Nk_BT\ln 2$; reversible gates (CNOT, Toffoli) are bijections on bit strings; RESET is not.
- **Computation & verification:** `LandauerExplorer` computes $k_BT\ln2$: the test at 300 K asserts the one-bit cost display begins `2.87` (exact $2.870\times10^{-21}$ J), and the total for $10^3$ bits also begins `2.87` with the appropriate power of ten. Threshold semantics are exercised via the toggle between erasing a known vs. unknown bit. `ReversibleGateLab` enumerates the truth table to decide bijectivity and duplicate outputs. The test asserts Toffoli on `010` → `010`, on `110` → `111`, bijective = Yes; switching the table to RESET shows both inputs mapping to 0 and bijective = No.
- **E2E:** `widgets.spec.ts` › LandauerExplorer & ReversibleGateLab.

### 7. Feynman Lectures on Gravitation — The Principle of Equivalence (`feynman-gravitation/equivalence-principle`)
- **Claims:** local inertial frames; weak-field redshift $z\approx gh/c^2$; equivalence between uniform acceleration and uniform gravity; tidal curvature; Einstein field equation as the research frontier (stated, not derived as a widget result).
- **Computation & verification:** `EquivalencePrincipleLab` computes $z$ for clock separation $h$ in gravity $g$. Test at $h=22.5$ m, $g=9.81$ m/s² asserts $z=2.456\times10^{-15}$, matching $gh/c^2=9.81\times22.5/8.98755\times10^{16}=2.4558\times10^{-15}$. Raising $h$ to 1000 m increases $z$ beyond $10^{-13}$. Rocket/planet scenes swap the explanatory model. The embedded `InteractiveEquation` recomputes a live redshift readout (asserted present).
- **E2E:** `widgets.spec.ts` › EquivalencePrincipleLab.

### 8. Griffiths, *Introduction to Electrodynamics* — Vector Analysis (`griffiths-electrodynamics/vector-analysis`)
- **Claims:** dot/cross/triple products; gradient, divergence, curl, Laplacian; gradient/divergence/Stokes' theorems; product rules; $\nabla\times\nabla\phi=0$.
- **Computation & verification:** Shared `VectorFieldExplorer` (see module 4) plus `CalculatorWorkbench` / `InteractiveEquation` and the worked sketch of the divergence theorem. The assessment engine validates vector/matrix answers used in the chapter's exercises.
- **E2E:** covered by VectorFieldExplorer and Lab tests; chapter renders and its 3 exercises validate.

### 9. Griffiths, *Introduction to Quantum Mechanics* — The Wave Function (`griffiths-qm/wave-function`)
- **Claims:** Born rule; normalisation; momentum operator; expectation values; Schrödinger equation; $\Delta x\,\Delta p\ge\hbar/2$; infinite square well $E_n=n^2\pi^2\hbar^2/(2ma^2)$ with $n-1$ interior nodes.
- **Computation & verification:** `WavefunctionExplorer` samples wavefunctions on a grid and integrates positions, momenta and probabilities numerically. Test: Gaussian saturates the bound with $\Delta x\,\Delta p=0.500$ (units $\hbar$), shaded probability is shown as a percentage; infinite well at $n=1$ has 0 interior nodes, at $n=2$ has 1 node and $E_2=4E_1$ (asserted to 2 decimals); $\Delta x\,\Delta p$ for the well is strictly greater than $0.5$.
- **E2E:** `widgets.spec.ts` › WavefunctionExplorer.

### 10. Nielsen & Chuang — Quantum Circuits (`nielsen-chuang/quantum-circuits`)
- **Claims:** Bloch parametrisation $|\psi\rangle=\cos\tfrac\theta2|0\rangle+e^{i\varphi}\sin\tfrac\theta2|1\rangle$; Pauli/H/phase gates; CNOT; Bell state $(|00\rangle+|11\rangle)/\sqrt2$ from H then CNOT; Born-rule measurement probabilities; entanglement (non-product state).
- **Computation & verification:** `BlochSphere3D` (raw Three.js) updates the state vector and $P(0)$ when H is applied; the readouts remain correct even if WebGL degrades to the fallback message. `QuantumCircuitLab` runs the circuit through the engine: test asserts Bell state gives 50.00% on `00` and `11`, 0.00% on `01`, status "Entangled"; GHZ gives 8 amplitudes with 50.00% on `000` and `111`; clearing the circuit returns 100.00% on `000`. Engine unit tests independently cover H+CNOT → Bell and CNOT on arbitrary control/target pairs.
- **E2E:** `widgets.spec.ts` › BlochSphere3D & QuantumCircuitLab.

### 11. Avicenna, *On Mathematical Infinity* — The Mapping Argument (`avicenna-infinity/mapping-argument`)
- **Claims:** one-to-one correspondence (bijection) as the criterion of equal cardinality; a proper part can be put in bijection with the whole for infinite collections (e.g. $n\mapsto 2n$ for evens); whole–part principle; potential vs actual infinity; Avicenna's distinction is reconstructed as an original commentary, not quoted.
- **Computation & verification:** `CorrespondenceExplorer` draws a finite window of a pairing and counts unmatched right-hand elements. Test: $n\mapsto 2n$ leaves 0 unmatched in the window (bijective on the displayed pairing); $n\mapsto n+1$ leaves 1 unmatched and is reported as an injection, not onto; $n\mapsto n^2$ leaves unmatched gaps and is reported accordingly. The finite display is explicitly labelled as a window onto an infinite pattern; the widget does not claim to prove infinity by enumeration.
- **E2E:** `widgets.spec.ts` › CorrespondenceExplorer. Every catalogued TOC node of this work is covered (10/10), so it is one of three `complete` books.

### 12. Hamill, *Student's Guide to Lagrangians and Hamiltonians* — Calculus of Variations (`hamill-lagrangians/calculus-of-variations`)
- **Claims:** first variation; Euler–Lagrange equation; shortest path is a straight line; brachistochrone functional $T=\int\sqrt{(1+y'^2)/(2gy)}\,dx$ minimised by a cycloid; Beltrami identity for no explicit $x$-dependence; several dependent variables.
- **Computation & verification:** `VariationalExplorer` integrates the descent time for the straight ramp and the cycloid by quadrature, and for a trial family. Test: for descent from $(0,0)$ to $(1,1)$ m under $g=9.8$ m/s², the cycloid beats the straight ramp and equals $0.583$ s (straight ramp: $2/\sqrt{g}=0.639$ s), matching $\sqrt{a/g}\,\theta$ with $a=1/(\theta-\sin\theta)$ and $y_1/x_1=1$ giving $\theta\approx2.412$; deforming the trial shape parameter changes the trial time. Unit tests cover the Simpson quadrature the functional uses.
- **E2E:** `widgets.spec.ts` › VariationalExplorer.

### 13. Calkin, *Lagrangian and Hamiltonian Mechanics: Solutions to the Exercises* — Applications companion (`calkin-solutions/lagrangian-hamiltonian-solutions`)
- **Claims:** Euler–Lagrange equations from Hamilton's principle and D'Alembert's principle; total time derivatives change momenta and Hamiltonian by $\partial F/\partial q_j$ and $-\partial F/\partial t$ without changing trajectories; rotating-hoop equilibrium $\cos\theta^*=g/(\Omega^2R)$ for $\Omega^2R>g$, with the Jacobi integral $h$ distinguished from inertial mechanical energy; Legendre transform and Hamilton's equations; canonical transformations, generating functions and Poisson brackets; Hamilton–Jacobi separation for the oscillator and Kepler problem; action–angle variables, pendulum elliptic-integral period and action, and the shared frequency $\omega_r=\omega_\theta$ for the Coulomb problem; Hénon–Heiles escape threshold $E=1/6$ and KAM tori.
- **Computation & verification:** The chapter's interactive equations recompute the rotating-hoop critical speed, equilibrium angle, Jacobi integral $h$, inertial mechanical energy $T+V$, and their difference $-mR^2\Omega^2\sin^2\theta$ on every slider move; the pendulum panel evaluates $K(k)$, $E(k)$, period $T=4K/\omega_0$, and action $J=\frac{8}{\pi}mL^2\omega_0[E(k)-(1-k^2)K(k)]$ by the arithmetic–geometric mean whenever amplitude, mass or length changes. Numeric exercises were independently checked: hoop angle $\arccos(9.81/18)=56.98^\circ$, pendulum period $T=2.1529$ s at $L=1$ m, $\theta_0=60^\circ$, and rolling-cylinder acceleration $\frac23(9.8)\sin30^\circ=3.2667$ m/s². The mathematical audit corrected the inertial-energy readout to include the frame-rotation kinetic energy, fixed a double-backslash artifact in the Hamiltonian line, tightened the rotating-frame assumption to constant $\Omega$, and corrected the Galilean-boost wording and a multiple-choice explanation.
- **E2E:** `reading.spec.ts` renders the chapter, its seven exercises and interactive components in real Chrome with 0 KaTeX/console errors; the shared `ActionExplorer` is driven by `widgets.spec.ts`.

### 14. Griffiths, *Introduction to Quantum Mechanics* solutions manual — Solutions companion (`griffiths-qm-solutions/qm-solutions-companion`)
- **Claims:** Born rule and Gaussian minimum-uncertainty packet; stationary states of the square well, harmonic oscillator and delta well; Dirac formalism, commutators and the generalized uncertainty relation; three-dimensional central potentials and hydrogen; identical-particle exchange and singlet/triplet pairing; non-degenerate and degenerate perturbation theory; variational bounds, including the screened-helium energy $E(Z_{\text{eff}})=Z_{\text{eff}}^2-2ZZ_{\text{eff}}+\frac58 Z_{\text{eff}}$ minimized at $Z_{\text{eff}}=27/16$ with $-729/256\approx-2.848$ Hartree; WKB quantization and tunnelling; time-dependent perturbation theory, the golden rule and Rabi oscillations; Berry phase $-\Omega/2$ for a spin-$\tfrac12$ aligned with a slowly looped field; Born scattering for Yukawa and Coulomb potentials and the Rutherford cross section; singlet CHSH violation $|S|=2\sqrt2$ and density operators/no-signalling.
- **Computation & verification:** Worked formulas were checked analytically and against standard values during a line-by-line audit. The Gaussian momentum transform has prefactor $(a^2/(\pi\hbar^2))^{1/4}$ and exponent $-a^2p^2/(2\hbar^2)$, giving $\sigma_x\sigma_p=\hbar/2$; the Gaussian oscillator trial uses $\langle p^2\rangle=\hbar^2\alpha/2$ and minimizes at $\alpha_*=m\omega/\hbar$ to $\hbar\omega/2$; the square-well delta perturbation annihilates even-$n$ states exactly; the helium minimizer satisfies $2Z_{\text{eff}}=27/8$; the WKB exercise gives $\kappa a=2.5615$ and $T=e^{-5.1231}=0.00596$; the CHSH angle set gives $|S|=2\sqrt2$. The audit corrected these derivations plus the delta-well selection rule, the angular integral, the Rutherford small-angle divergence, the Balmer wrong-answer label and several cache/explanation artifacts.
- **E2E:** `reading.spec.ts` renders all chapter sections, seven exercises and interactive components in real Chrome with 0 KaTeX/console errors; the shared `WavefunctionExplorer` is driven by `widgets.spec.ts`.

---

## 3. Cross-cutting widgets verified in the Lab and chapters

| Widget | Checks exercised in `widgets.spec.ts` |
|---|---|
| `VectorExplorer` | coefficient slider moves the resultant to $2.5u$; "Dependent" preset reports rank 1; "Standard basis" spans the plane |
| `MatrixTransformer` | rank-collapse preset: rank 1, det 0.00; 30° rotation: det 1.00; reflection: orientation reversed |
| `CalculatorWorkbench` | tabs for det, rank & RREF, eigenvalues, singular values, 2×2 matrix product, dot product each render the computed formula with substituted numbers (e.g. `x⋅y = 2·1 + (-1)·4 = -2`) |
| `DistributionExplorer` | normal CDF > 95% at $x=2$; binomial, Poisson (mean 4.000) and exponential (mean 0.250) switch correctly |
| `BayesExplorer` | posterior changes when prevalence changes; 500-cell icon array renders |
| `GradientDescentLab` | saddle point does not falsely report convergence; anisotropic bowl converges within 200 steps |
| `InteractiveEquation` | symbol chips reveal definitions; directional derivative at 90° is 0.000; equivalence-principle equation shows a live readout |
| `CodePlayground` | JavaScript notebook executes a real divergence calculation (`div ≈ … exact`), shows no error, resets output cleanly |
| `ConceptGraph` | 57 concepts, selection, prerequisite list, domain filter, and related-chapter navigation (`navigation.spec.ts`) |

---

## 4. Explicit limits and honest caveats

- **Numerical, not symbolic.** The engine evaluates formulas numerically at the user's inputs. It is not a computer-algebra system and does not prove identities symbolically. Analytic identities are stated in prose/derivations and spot-checked numerically.
- **Finite-difference error is visible and bounded.** Flux/divergence and curl/circulation use a finite square box; the UI shows approximate flux/area alongside the exact analytic value so the convergence is observable. Displayed precision is fixed; tests use tolerances appropriate to it.
- **Idealised models.** EnergyLab is a damped pendulum (small-angle visual, full nonlinear equations), the equivalence-principle redshift is the weak-field limit $gh/c^2$, and Landauer's bound is the ideal quasi-static limit. Each widget states its assumptions next to the controls.
- **CorrespondenceExplorer shows a finite window.** It displays the first several naturals for each pairing and reports unmatched elements inside that window. Whether a pattern extends to a true bijection is argued in the chapter text, not concluded by the widget.
- **Infinite-well energies** are shown in natural units ($\hbar=m=a=1$), with the scaling to SI stated in the chapter.
- **Unsupported cases are rejected explicitly.** E.g. non-symmetric 3×3 eigenvalue requests throw a descriptive error shown to the user; invalid normal σ, zero-probability conditioning events, singular matrix solves and unnormalised states all produce explanations rather than silent NaN/garbage.
- **Exercise "proof" items** are self-assessed against a revealed model solution; they are not machine-graded proofs. Numeric and multiple-choice items are graded by `assessment/validate.ts`; matrix grading is covered by engine tests and the workbench, though no current chapter uses a matrix-kind exercise.
- **Coverage ≠ completeness.** 120 modules cover 913 of 7,342 catalogued TOC nodes (12.4%) across 75 works. Only three works are fully covered and `complete`: Avicenna's short article (10/10 nodes), Calkin's exercise manual (20/20 nodes) and Griffiths' QM solutions manual (12/12 nodes). Stewart Calculus (179/179 nodes), Anderson's *Fundamentals of Aerodynamics* (326/330 nodes — all 20 chapters and Appendices A–E; four Part headings are group rows), the English FPV Drone Tactics Handbook (24/24 nodes, 5 modules), Jeffrey's review essay (1/1) and Vernadsky's 1945 essay (2/2) are fully covered in chapters but remain `in-progress` because their modules are `implemented` without generated audio. The remaining 6,429 TOC nodes (including 4,920 in Computation/Mathematics/Physics) surface an explicit "catalogued, not yet written" panel; no chapter text is claimed for them.
- **No medical/engineering/financial advice claims** are made from the models; the probability examples are pedagogical.
- **Accessibility & responsiveness** were checked by Playwright (mobile drawer navigation, no horizontal overflow at 390 px, keyboard reachable controls, light/dark themes) rather than a formal WCAG audit.

---

## 5. Review log

| Date | Scope | Result |
|---|---|---|
| 2026-12-27 | Engine unit tests (`npx vitest run`) | 39/39 passed |
| 2026-12-27 | Content integrity tests (`tests/engine/content.test.ts`) | 5/5 passed |
| 2026-12-27 | Production build (`npm run build`) | TypeScript clean, Vite build OK (74 chapter bundles) |
| 2026-12-27 | Browser suite in Chrome (`npx playwright test`) | 29/29 passed; all 74 chapters render with 0 KaTeX errors and 0 console/page errors |
| 2026-12-27 | Narration scripts (`npm run narration:validate`) | 74/74 valid, 1,068 segments, 159,278 words, 0 errors |
| 2026-12-27 | Audio validation (`npm run audio:validate`) | 14/74 generated MP3s (185.05 min, 63.54 MB), 60 narration-ready, timestamps and loudness OK, 0 errors, 0 warnings |
| 2026-12-27 | 60-module expansion (`check_module.mjs` + tests + browser) | 74 works / 74 modules / 272 exercises; all 60 new modules pass the static checker and render in Chrome; status set to `implemented` (no MP3s, no line-by-line mathematical review) |
| 2026-12-28 | Stewart Calculus full-book smart-UI expansion | New `MultivariableExplorer` lab (vectors, space curve, gradient, double integral) + 17 chapters (Preview, 1, 3–16, Appendixes); Calculus 179/179 nodes linked; 91 modules / 352 exercises; 44/44 Vitest, 30/30 Playwright, 91/91 narration valid, build clean |
| 2027-01-01 | Anderson *Fundamentals of Aerodynamics* added | Catalogued 75th work (330 nodes, 1,131 pages) and implemented all 20 chapters + Appendices A–E (25 modules) with new `AerodynamicsExplorer` lab; 116 modules / 452 exercises; 893/7,342 nodes covered (12.2%); 44/44 Vitest, 31/31 Playwright, 116/116 narration valid, build clean |
| 2027-01-01 | Normal shock chapter polish + `NormalShockLab` | Fixed KaTeX rendering of definition symbols and notation panels, mobile overflow/typography, corrected worked-example p₀₂ and pitot-inversion direction, added 4-mode dedicated `NormalShockLab`; 44/44 Vitest, 32/32 Playwright, narration valid, build clean |
| 2026-12-27 | Calkin and Griffiths solutions companions audit | Line-by-line mathematical audit fixed the listed derivations and artifacts; 14 new exercises verified; both chapters build and render in Chrome with 0 errors |
| 2026-12-27 | Visual inspection of real screenshots (`docs/screenshots/`) | Light/dark reader, widgets, lecture page, concept graph, mobile verified; sidebar overlay bug found and fixed (`.overlay` class collision renamed to `.modal-overlay`), glass opacity/overflow adjusted |

| 2027-01-01 | Accessibility contrast + readability pass | Reworked light/dark tokens for WCAG AA text contrast on all page surfaces and visualizations, added on-accent contrast tokens, strengthened borders/focus, enlarged reading and widget typography, raised dim-state opacity; added `tests/engine/contrast.test.ts` and rendered-page audit; 45/45 Vitest, 33/33 Playwright, build clean |
| 2027-01-01 | FPV handbook English translation + player/graph UX | Translated title/TOC and implemented all 24 nodes across 5 modules (19 tactical patterns in Chapter III, basics, countermeasures, introduction, conclusion) with 4 new narration scripts; added dismissible audiobook player and concept-graph zoom/pan; 120 modules / 466 exercises / 913 of 7,342 nodes; 44/44 Vitest, 33/33 Playwright, 120/120 narration valid, build clean |
