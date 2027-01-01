# Audio Quality Report

Generated: 2027-01-01T16:33:48.826390+00:00 by `scripts/validate_audiobooks.py`

## Summary

- Implemented chapters: **120**
- Lectures with narration scripts: **120**
- Lectures with generated audio: **14** (185.05 min, 3.084 h, 63.54 MB at 48 kbps mono MP3)
- Narration-ready (browser voice fallback): **106**
- Narration words: **289,451** (estimated 1929.7 min at 150 wpm)
- Validation errors: **0** · warnings: **0**

## Automated checks

Every generated lecture is checked for: MP3 decode errors (`ffmpeg -f null`), segment timestamp count/IDs matching the narration, monotonic times, timestamps within the file duration, silence gaps between segments, and peak/mean volume. Every narration script is separately validated by `scripts/generate_narration.py` for schema, recall coverage, and absence of raw LaTeX in spoken text.

| Lecture | Segments | Words | Est. min | Status | Audio duration | Provider / voice | Mean / peak dB | Decode | Timestamps |
|---|---:|---:|---:|---|---:|---|---|---|---|
| afnan-avicenna · Avicenna: His Life and Works in Afnan's Portrait | 15 | 2203 | 14.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| art-of-memory-forensics · Systems Overview: How Memory Forensics Reads a Running Machine | 16 | 2762 | 18.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| avicenna-canon-medicine · The Canon of Medicine, Book I: Structure and Medical Theory | 15 | 2411 | 16.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| avicenna-infinity · Avicenna's Mapping Argument and the Logic of Infinite Collections | 13 | 1679 | 11.2 | audio-generated | 742.71 s | piper / en_US-ryan-medium | -18.4 / -2.0 | OK | OK |
| avicenna-physics-healing · Avicenna on Motion and the Categories | 16 | 2582 | 17.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| avicenna-theology · Avicenna on the Nature of God: Necessity, Unity, and Knowledge | 16 | 3292 | 21.9 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Applications of Differentiation: Extrema, Shape, Optimization, and Newton's Method | 18 | 2773 | 18.5 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Applications of Integration: Slicing, Accumulating, and Measuring | 17 | 3521 | 23.5 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Calculus Appendixes: A Verified Toolkit of Formulas and Identities | 18 | 3518 | 23.5 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Differential Equations: Modeling Change with Direction Fields and Exact Solutions | 14 | 3631 | 24.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Differentiation Rules: Shortcuts, Chains, and Rates of Change | 13 | 2655 | 17.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Functions and Models: Representations, Transformations, and Exponential Inverses | 12 | 2013 | 13.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Further Applications of Integration: Length, Surface, Work, and Probability | 14 | 3310 | 22.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Integrals: Riemann Sums, the Fundamental Theorem, and Substitution | 16 | 2608 | 17.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Limits and Derivatives: From Secant Lines to Instantaneous Change | 14 | 2459 | 16.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Multiple Integrals: From Riemann Sums to Coordinate Changes | 18 | 4054 | 27.0 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Parametric Equations and Polar Coordinates: Curves with a Hidden Parameter | 13 | 2195 | 14.6 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Partial Derivatives: Gradients, Optimization and the Geometry of Surfaces | 17 | 3913 | 26.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · A Preview of Calculus: Areas, Tangents, and the Two Great Problems | 13 | 2021 | 13.5 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Sequences, Series, and Power Series: From Partial Sums to Functions | 13 | 2214 | 14.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Techniques of Integration: Reversing Derivatives with Strategy and Precision | 14 | 3317 | 22.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Vector Calculus: Fields, Circulation, Flux, and the Great Integral Theorems | 17 | 3457 | 23.0 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Vector Functions: Space Curves, Curvature and Torsion | 16 | 2755 | 18.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calculus-early-transcendentals · Vectors and the Geometry of Space: Dot Products, Cross Products, and Surfaces | 14 | 2596 | 17.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| calkin-solutions · Lagrangian and Hamiltonian Mechanics: A Solutions Companion | 16 | 2730 | 18.2 | audio-generated | 1205.34 s | piper / en_US-ryan-medium | -18.2 / -1.8 | OK | OK |
| cambridge-history-iran-vol1 · The Land of Iran: Physical Geography and Environment | 15 | 2284 | 15.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| cambridge-history-iran-vol2 · The Rise of the Achaemenids and the Establishment of Their Empire | 16 | 2715 | 18.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| cambridge-history-iran-vol3 · Arsacid Iran: Kings, Nobles and the Long Struggle with Rome | 15 | 1864 | 12.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| cambridge-history-iran-vol4 · The Arab Conquest of Iran and Its Aftermath | 14 | 1846 | 12.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| cambridge-history-iran-vol6 · The Safavid Period: State, Religion and Empire | 17 | 2459 | 16.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| cambridge-history-iran-vol7 · Agha Muhammad Khan and the Founding of the Qajar Dynasty | 12 | 1662 | 11.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| caminada-avicenna-categories · Avicenna on the Categories: Homonymy, Predication, and Substance | 14 | 2444 | 16.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| canada-coin · COIN Principles: Political Primacy, Population, and the Logic of Counter-Insurgency | 14 | 1994 | 13.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| canada-land-ops · Generating Fighting Power and the Organizational Frameworks | 15 | 2087 | 13.9 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| canadian-arctic-operations · Arctic Operations: Lessons Learned, Lost, and Relearned | 13 | 2264 | 15.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| ccru-writings · Pandemonium and the Numogram: Hyperstition, Decimal Demonology, and Time Sorcery | 15 | 2594 | 17.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| computer-architecture-quantitative · Quantitative Principles of Computer Design | 13 | 1526 | 10.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| deep-reinforcement-learning-action · Modeling Reinforcement-Learning Problems with Markov Decision Processes | 17 | 2673 | 17.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| deleuze-guattari-atp · Introduction: Rhizome — The Principles of Rhizomatic Thought | 15 | 2563 | 17.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| feynman-computation · Reversible Computation and the Thermodynamics of Computing | 13 | 1462 | 9.7 | audio-generated | 655.93 s | piper / en_US-ryan-medium | -18.4 / -1.8 | OK | OK |
| feynman-gravitation · The Principle of Equivalence | 12 | 1430 | 9.5 | audio-generated | 615.78 s | piper / en_US-ryan-medium | -18.4 / -2.0 | OK | OK |
| feynman-lectures-vol1 · Conservation of Energy | 12 | 1178 | 7.9 | audio-generated | 510.56 s | piper / en_US-ryan-medium | -18.3 / -1.5 | OK | OK |
| feynman-lectures-vol2 · Differential Calculus of Vector Fields | 13 | 1569 | 10.5 | audio-generated | 662.05 s | piper / en_US-ryan-medium | -18.2 / -1.4 | OK | OK |
| feynman-lectures-vol3 · Quantum Behavior | 13 | 1516 | 10.1 | audio-generated | 673.36 s | piper / en_US-ryan-medium | -18.4 / -1.6 | OK | OK |
| fm-3-36-electronic-warfare · Electronic Warfare in the Army: Three Divisions and the Logic of Spectrum Control | 14 | 1787 | 11.9 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fourier-transform-signal-processing · Jacket Matrices and Recursive Fast Fourier Analysis | 13 | 2251 | 15.0 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fpv-drone-tactics-handbook · Conclusion: The Drone–Counter-Drone Competition | 15 | 2129 | 14.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fpv-drone-tactics-handbook · Countermeasures Against FPV Drones: Active, Passive, and Individual Protection | 17 | 2934 | 19.6 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fpv-drone-tactics-handbook · FPV Drone Basics: Airframe, Links, Performance, and Crew | 16 | 2084 | 13.9 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fpv-drone-tactics-handbook · FPV Tactical Techniques: All Nineteen Employment Patterns | 19 | 2838 | 18.9 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fpv-drone-tactics-handbook · Introduction: Why FPV Drones Reshaped the Tactical Fight | 14 | 1899 | 12.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Appendix A Isentropic Flow Properties: Reading and Deriving the Tables | 14 | 2134 | 14.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Normal Shock Properties: Reading and Deriving the Appendix B Tables | 14 | 2373 | 15.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Prandtl–Meyer Function and Mach Angle: Turning Supersonic Flow | 14 | 2583 | 17.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · The Standard Atmosphere in SI Units: Altitude, Temperature, Pressure, and Speed of Sound | 14 | 2449 | 16.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · The Standard Atmosphere in English Engineering Units: Altitude, Rankine Temperature, Pressure, and Density | 16 | 2086 | 13.9 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Nozzles, Diffusers, and Wind Tunnels: One-Dimensional Compressible Flow in Varying-Area Ducts | 15 | 2696 | 18.0 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Compressible Flow: Some Preliminary Aspects | 13 | 1979 | 13.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Couette Flow: Viscous Shear, Dissipation, and the Reynolds Analogy | 15 | 2736 | 18.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Elements of Hypersonic Flow: Newtonian Theory, Shock Relations, and Mach Number Independence | 15 | 2662 | 17.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Aerodynamics: Some Fundamental Principles and Equations | 16 | 2951 | 19.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Incompressible Flow over Airfoils: Thin-Airfoil Theory, Circulation, and the Center of Pressure | 15 | 3152 | 21.0 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Incompressible Flow over Finite Wings: Lifting-Line Theory, Downwash, and Induced Drag | 16 | 3276 | 21.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Introduction to Boundary Layers: Thin Viscous Regions That Govern Drag and Heat Transfer | 16 | 3186 | 21.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Aerodynamics: Some Introductory Thoughts | 14 | 2516 | 16.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Fundamentals of Inviscid, Incompressible Flow | 17 | 3550 | 23.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Laminar Boundary Layers: Blasius Similarity, von Kármán Momentum Integral, and Compressible Corrections | 17 | 4194 | 28.0 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Linearized Supersonic Flow: Mach Waves, Ackeret Theory, and Wave Drag | 15 | 3174 | 21.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Navier-Stokes Solutions: Channel, Pipe, Stagnation Point, and Complex Flows | 14 | 2446 | 16.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Nonlinear Supersonic Flow: Characteristics, Compatibility, and Shock-Expansion Marching | 15 | 2309 | 15.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Normal Shock Waves and Related Topics | 14 | 2672 | 17.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Oblique Shock and Expansion Waves | 15 | 2977 | 19.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Subsonic Compressible Flow over Airfoils: Linear Theory and Compressibility Corrections | 15 | 3278 | 21.9 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Three-Dimensional Incompressible Flow: Sources, Spheres, Vorticity, and Biot–Savart | 17 | 3783 | 25.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Turbulent Boundary Layers: Flat-Plate Laws, Velocity Profiles, and Models | 14 | 1962 | 13.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| fundamentals-aerodynamics · Viscous Flow: Viscosity, the Navier–Stokes Equations, Similarity, and Boundary Layers | 15 | 2874 | 19.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| gaussian-processes-machine-learning · Gaussian Process Regression: Weight-Space and Function-Space Views | 15 | 2731 | 18.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| generic-hypersonic-vehicles · Sizing a Hypersonic Cruise Vehicle: Mission, Thrust, Range, and Engine Scaling | 16 | 2696 | 18.0 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| girard-evolution · The Mimetic Mechanism: Desire, Rivalry, Crisis, and the Scapegoat | 15 | 1898 | 12.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| griffiths-electrodynamics · Vector Analysis | 12 | 1475 | 9.8 | audio-generated | 627.02 s | piper / en_US-ryan-medium | -18.2 / -1.6 | OK | OK |
| griffiths-qm · The Wave Function | 13 | 1610 | 10.7 | audio-generated | 707.74 s | piper / en_US-ryan-medium | -18.2 / -1.7 | OK | OK |
| griffiths-qm-solutions · Introduction to Quantum Mechanics: A Solutions Companion | 20 | 3109 | 20.7 | audio-generated | 1434.44 s | piper / en_US-ryan-medium | -18.3 / -2.0 | OK | OK |
| hamill-lagrangians · The Calculus of Variations | 13 | 1559 | 10.4 | audio-generated | 676.31 s | piper / en_US-ryan-medium | -18.3 / -1.6 | OK | OK |
| hegel-collected-works · Hegel's Phenomenology of Spirit and the Dialectic | 15 | 2328 | 15.5 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| heidegger-collection · The Loyola Heidegger Collection: Reading an Archival Finding Aid | 16 | 2035 | 13.6 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| heidegger-nietzsche · The Will to Power as Art: Heidegger's Reading of Nietzsche's Aesthetics | 15 | 2207 | 14.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| heidegger-technology · The Question Concerning Technology: Enframing, Standing-Reserve, and the Saving Power | 16 | 2203 | 14.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| heidegger-thinking · What Is Called Thinking? Lecture I and the Claim of the Thought-Provoking | 14 | 1888 | 12.6 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| how-to-think-about-algorithms · Iterative Algorithms, Measures of Progress, and Loop Invariants | 13 | 1920 | 12.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| inside-the-machine · Basic Computing Concepts: From Calculator to File Clerk | 14 | 1886 | 12.6 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| introduction-to-algorithms · The Role of Algorithms in Computing | 13 | 1710 | 11.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| introduction-to-deep-learning · Feedforward Neural Networks: Perceptron, Delta Rule, and Backpropagation | 15 | 3556 | 23.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| introduction-to-memeticism · Memeticism, Memæsis, and Soul Fragments: Identity in the Information Age | 13 | 1528 | 10.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| jeffrey-girard-review · Jeffrey Reviews Girard: Mimetic Violence, the Gospels, and the Modern Victim | 16 | 2151 | 14.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| landau-elasticity · Strain and Stress Tensors: Geometry and Forces of Elastic Deformation | 14 | 2594 | 17.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| landau-electrodynamics-continua · Electrostatics of Dielectrics: Polarization, Bound Charge, and Permittivity | 15 | 2914 | 19.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| landau-fields · The Principle of Relativity and the Spacetime Interval | 14 | 1743 | 11.6 | audio-generated | 729.63 s | piper / en_US-ryan-medium | -18.2 / -1.4 | OK | OK |
| landau-fluid-mechanics · Ideal Fluid Equations: Continuity, Euler, and Bernoulli | 14 | 2528 | 16.9 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| landau-mechanics · The Principle of Least Action | 15 | 2337 | 15.6 | audio-generated | 1006.55 s | piper / en_US-ryan-medium | -18.2 / -1.5 | OK | OK |
| landau-physical-kinetics · The Distribution Function, the Boltzmann Equation, and the H-Theorem | 15 | 1926 | 12.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| landau-qed · Quantization of the Free Electromagnetic Field: Photons and Gauge Invariance | 14 | 2089 | 13.9 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| landau-quantum-mechanics · Stationary States and the Dynamics of Operators | 14 | 1998 | 13.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| landau-stat-phys-1 · The Gibbs Distribution, Free Energy, and Thermodynamic Perturbation Theory | 15 | 2454 | 16.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| landau-stat-phys-2 · Elementary Excitations and Landau's Theory of Superfluidity | 15 | 2651 | 17.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| levi-transcendental-magic · Lévi's Doctrine of Transcendent Magic: Symbolic Method and the Two Pillars | 15 | 2013 | 13.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| mathematical-logic-tourlakis · Boolean Logic from the Ground Up: Formulae, Structural Induction, and the First Proofs | 13 | 1414 | 9.4 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| mcwp-3-40-5-electronic-warfare · Electronic Warfare in the Marine Corps: Support, Attack, Protection, and Spectrum Management | 15 | 1806 | 12.0 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| mrbeast-production-handbook · What Makes a YouTube Video Viral: CTR, Average View Duration, and Packaging | 13 | 1825 | 12.2 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| nielsen-chuang · Quantum Circuits: Qubits, Gates, and Entanglement | 15 | 1853 | 12.4 | audio-generated | 855.77 s | piper / en_US-ryan-medium | -18.5 / -1.8 | OK | OK |
| pattern-recognition-machine-learning · Polynomial Curve Fitting and the Probabilistic View of Regression | 14 | 2269 | 15.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| python-for-signal-processing · The Sampling Theorem: Reconstruction, Aliasing, and Bandlimited Signals | 16 | 2857 | 19.0 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| rf-stealth · Stealth Systems: Survivability, the Fourth-Root Law, and LPI Radar | 14 | 1970 | 13.1 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| secure-coding-c-cpp · Character Strings, Overflow Errors, and String Mitigations in C and C++ | 12 | 1467 | 9.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| series-i-milling-machines-manual · Installing, Levelling, and Commissioning a Series I Milling Machine | 13 | 2031 | 13.5 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| social-economic-networks · Representing and Measuring Networks: Graphs, Paths, and Centrality | 14 | 2445 | 16.3 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| social-engineering-hadnagy · Social Engineering: The Human Attack Surface, Information Gathering, and Elicitation | 15 | 2824 | 18.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| tcp-ip-illustrated-vol1 · TCP/IP Layering and the Architecture of the Protocol Suite | 14 | 1745 | 11.6 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| understanding-machine-learning · PAC Learning and the Empirical-Error Framework | 15 | 2367 | 15.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| vernadsky-biosphere-noosphere · The Biosphere and the Noösphere: Thought as a Planetary Geological Force | 14 | 2066 | 13.8 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |
| vernadsky-the-biosphere · The Biosphere in the Cosmos and the Transformation of Cosmic Energy | 15 | 2056 | 13.7 | narration-ready | — | browser SpeechSynthesis | n/a | n/a | n/a |

## Errors

- None.

## Warnings

- None.

## Known limitations and honest status

- Audio is synthesised with the local **Piper** neural TTS model `en_US-ryan-medium` (single consistent voice across the library). `en_US-ryan-high` is supported by the same provider for higher fidelity at roughly 4× the CPU time.
- Loudness is normalised once per lecture with FFmpeg `loudnorm` (target −18 LUFS, true peak −1.5 dBTP). Per-segment loudness matching is delegated to the identical voice/model settings; a two-pass per-segment loudness study was not performed.
- Segment timestamps come from the exact WAV concatenation timeline. MP3 encoder delay/padding introduces sub-50 ms offsets relative to the encoded file; the player tolerates this by syncing with a 300 ms poll and conservative segment gaps.
- Narration-ready lectures (if any) play via the browser SpeechSynthesis API. Browser voices vary by OS and cannot be exported as files; playback and offline export require running `scripts/generate_audio.py`.
- Automated QA cannot judge prose quality or pronunciation nuance. The narration scripts are written to be intelligible without the screen and were reviewed structurally; a human listening pass is still recommended before public release.
- M4B audiobook export with chapter markers is not implemented. MP3 downloads, transcripts and JSON timestamps are provided instead.
- The optional OpenAI-compatible/Kokoro providers are implemented behind the provider interface but require external binaries/credentials; they were not exercised in this offline build.
