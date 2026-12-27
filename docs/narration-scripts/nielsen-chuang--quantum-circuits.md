# Quantum Circuits: Qubits, Gates, and Entanglement

**Book:** `nielsen-chuang`  
**Lecture:** `quantum-circuits`  
**Chapter:** `quantum-circuits`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 15 · **Words:** 1853 · **Estimated narration time:** 12 min at 150 wpm

> A lecture on Chapter 4 of Nielsen and Chuang: qubits and the Bloch sphere, single-qubit unitary gates, CNOT and Bell states, entanglement, and the universal circuit model of quantum computation.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From bits to qubits  
`opening` · 108 words · est. 43 s
*Concepts:* qubit, quantum-circuits
*Visual equation:* `|\psi\rangle = \alpha|0\rangle + \beta|1\rangle,\qquad |\alpha|^2+|\beta|^2=1`
*Interactive visual:* `BlochSphere3D`

Welcome to quantum circuits, from Nielsen and Chuang's Quantum Computation and Quantum Information. A classical bit is either zero or one. A qubit is a unit vector in a two-dimensional complex vector space: alpha times ket zero plus beta times ket one, with the squared magnitudes of alpha and beta summing to one. When you measure in the computational basis, you get zero with probability mod alpha squared, or one with probability mod beta squared. Alpha and beta are complex, so a qubit carries both magnitudes and a relative phase. Overall phase is unobservable, but relative phase will turn out to be the central resource of quantum computation.

## [00:43] The Bloch sphere  
`intuition` · 138 words · est. 55 s
*Concepts:* qubit, bloch-sphere
*Visual equation:* `|\psi\rangle = \cos\frac{\theta}{2}|0\rangle + e^{i\phi}\sin\frac{\theta}{2}|1\rangle`
*Interactive visual:* `BlochSphere3D`

Because global phase is unobservable, a pure single-qubit state has only two real parameters. We write it as cosine theta over two times ket zero plus e to the i phi sine theta over two times ket one. These are spherical coordinates on the Bloch sphere. Ket zero sits at the north pole, ket one at the south pole. Equal superposition, one over root two times ket zero plus ket one, lies on the positive x axis. The state with a factor of i on ket one lies on the positive y axis. In the interactive widget you can drag to orbit the sphere, move theta and phi sliders, and apply gates to rotate the state vector. Watch how every single-qubit gate simply rotates the sphere, while measurement probabilities depend only on the projection onto the z axis.

- **Notation:** Theta runs from zero to pi, phi from zero to two pi. The factor of one half in theta over two ensures the north pole is ket zero and the south pole is ket one.
- **Example:** Ket zero is the north pole; ket one is the south pole; the state plus, equal superposition of zero and one, lies on the positive x axis; plus i lies on the positive y axis.

## [01:38] Unitary gates are rotations  
`rigor` · 161 words · est. 64 s
*Concepts:* quantum-gates
*Visual equation:* `H=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\quad X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}`
*Interactive visual:* `BlochSphere3D`

Quantum gates are unitary matrices: matrices whose conjugate transpose times themselves is the identity. Unitarty means reversible, preserves inner products, and preserves total probability. The standard single-qubit gates are the Pauli matrices X, Y and Z, the Hadamard gate H, and the phase gates S and T. X flips zero and one; Z leaves zero fixed and flips the sign of one; Y does both with an i. H takes ket zero to the equal superposition plus, and H squared is identity. S multiplies ket one by i, and T multiplies ket one by e to the i pi over four. Geometrically, each gate is a rotation of the Bloch sphere about some axis. X, Y and Z are one-hundred-eighty-degree rotations about x, y and z. H is a half-turn about an axis halfway between x and z. S and T rotate about z by ninety and forty-five degrees. Try the buttons in the Bloch sphere widget and identify the rotations.

- **Proof:** Gates are unitary, so they preserve inner products and total probability. Up to global phase, every 2×2 unitary is a rotation of the Bloch sphere.
- **Example:** Apply H to ket zero: the north pole moves to the positive x axis. Apply S: it rotates to the positive y axis. Apply H again and the relative phase becomes a measurable bias between zero and one.

## [02:42] Turning phase into measurable probability  
`intuition` · 137 words · est. 55 s
*Concepts:* quantum-gates, qubit
*Visual equation:* `H\,T\,H\,|0\rangle \ \Rightarrow\ P(0)=\cos^2\!\left(\frac{\pi}{8}\right)`

Here is the key to why phase matters. Start with ket zero. Apply H: you get equal superposition of zero and one, both amplitudes positive. Now apply a phase gate that multiplies ket one by e to the i theta. Nothing changes in the measurement probabilities yet, because the modulus of each amplitude is unchanged. Now apply H again. H adds the amplitudes to produce zero, and subtracts them to produce one. The probability of zero becomes one plus cosine theta over two, and the probability of one becomes one minus cosine theta over two. For T, theta is forty-five degrees, so the probability of zero becomes about eighty-five percent. The invisible relative phase has been converted into an observable bias. This pattern, create superposition, apply phase, recombine with interference, is the basic move behind quantum algorithms.

- **Example:** The sequence H, then T, then H takes ket zero to a state where the probability of zero is cos²(π/8) ≈ 85.4% and of one is sin²(π/8) ≈ 14.6%. T's relative phase has become a population difference.
- **Why does this work?:** The first H creates a superposition. T adds a relative phase. The second H recombines the two amplitudes, converting their relative phase into constructive or destructive interference in the zero and one outputs.

## [03:37] CNOT and the Bell state  
`rigor` · 190 words · est. 76 s
*Concepts:* entanglement, controlled-gates, quantum-gates
*Visual equation:* `\mathrm{CNOT}\,|a,b\rangle=|a,\,a\oplus b\rangle,\qquad \mathrm{CNOT}\,(H\otimes I)|00\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}`
*Interactive visual:* `QuantumCircuitLab`

Single-qubit gates alone can never correlate two qubits. For that we need a two-qubit gate, the controlled-NOT or CNOT. It leaves the control qubit unchanged and flips the target qubit if and only if the control is one. In the four-dimensional basis ordered zero-zero, zero-one, one-zero, one-one, its matrix is the identity on the first three and swaps the last two. Now watch how entanglement is made. Start with both qubits in zero. Apply H to the first: it becomes equal superposition plus times zero, that is, one over root two times ket zero-zero plus ket one-zero. My convention has the first qubit on the left. Now apply CNOT with the first qubit as control and second as target. The ket zero-zero term is unchanged; the ket one-zero term has control equal to one, so the target flips and becomes ket one-one. The final state is one over root two times ket zero-zero plus ket one-one, the Bell state Phi plus. If you measure both qubits, you get zero-zero or one-one with half probability each, never zero-one or one-zero. Build it in the circuit composer and inspect the state table.

- **Proof:** After H on qubit 0 the state is $(|00\rangle+|10\rangle)/\sqrt2$. CNOT flips the target iff the control is 1, so $|00\rangle$ stays and $|10\rangle$ becomes $|11\rangle$.
- **Example:** Press the Bell state preset in the circuit composer. The state table shows amplitudes $1/\sqrt2$ on $|00\rangle$ and $|11\rangle$, probabilities 50% each, and the diagnostic reports entanglement.

## [04:53] Worked example: measuring a Bell state in two bases  
`example` · 198 words · est. 79 s
*Concepts:* entanglement, quantum-gates
*Visual equation:* `P(00)=P(11)=\tfrac12,\qquad |\Phi^+\rangle=\tfrac12(|++\rangle+|--\rangle)`

Let us do a calculation with the Bell state Phi plus, one over root two times ket zero-zero plus ket one-one. First, measure both qubits in the computational basis. The only nonzero amplitudes are on zero-zero and one-one, each with modulus squared one half. So the outcomes are zero-zero or one-one, each with probability fifty percent, and never zero-one or one-zero. Second, what does a single qubit look like on its own? Trace out the second qubit. The reduced density matrix of the first qubit is one half identity: the maximally mixed state. Measuring qubit zero alone gives zero or one with equal probability and tells you nothing about whether it has a definite pure state. Third, rotate the measurement basis to the X basis. Write ket zero as plus plus minus over root two, and ket one as plus minus minus over root two. Adding ket zero-zero and ket one-one cancels the cross terms, leaving one over root two times ket plus-plus plus ket minus-minus. So measuring both qubits in the X basis gives plus-plus or minus-minus, each with probability one half, and the two qubits always agree. Their correlations are basis-dependent but perfect in matched bases.

- **Example:** Tracing out qubit 1 gives $\rho_0=\tfrac12 I$: each qubit alone is maximally mixed. Yet measuring both in the computational basis always gives 00 or 11, and measuring both in the X basis gives ++ or --, each with probability $1/4$.
- **Proof:** Rewrite $|0\rangle=(|+\rangle+|-\rangle)/\sqrt2$ and $|1\rangle=(|+\rangle-|-\rangle)/\sqrt2$. Adding $|00\rangle$ and $|11\rangle$ cancels the $|+-\rangle$ and $|-+\rangle$ terms, leaving $|\Phi^+\rangle=(|++\rangle+|--\rangle)/\sqrt2$.

## [06:12] What entanglement means  
`intuition` · 153 words · est. 61 s
*Concepts:* entanglement, controlled-gates
*Visual equation:* `|\Phi^+\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}\ne|\psi_1\rangle\otimes|\psi_2\rangle`
*Interactive visual:* `QuantumCircuitLab`

What is entanglement? A two-qubit state is a product state if it can be written as a tensor product of a state for qubit one and a state for qubit two. The Bell state cannot. If it could equal a product of a zero plus b one with c zero plus d one, the amplitudes of zero-one and one-zero would be ad and bc, both of which must be zero, while the amplitudes of zero-zero and one-one would be ac and bd, both nonzero. Contradiction. Physically, neither qubit alone has a definite state. Its reduced density matrix is maximally mixed, so measuring qubit one alone gives zero or one with equal probability; yet the two measurement outcomes are perfectly correlated. Importantly, entanglement does not allow faster-than-light communication: each observer sees random noise until they compare results through a classical channel. Entanglement is correlation stronger than any classical shared randomness, revealed by Bell inequalities.

- **Proof:** Assuming a product form forces the coefficients of $|01\rangle$ and $|10\rangle$ to vanish while those of $|00\rangle$ and $|11\rangle$ are nonzero, an algebraic contradiction.
- **Example:** In the circuit composer, apply X on qubit 0 followed by CNOT from 0 to 1. The result is $|11\rangle$, a product state. Replace X with H and CNOT creates maximal entanglement.

## [07:14] Universal gate sets  
`rigor` · 172 words · est. 69 s
*Concepts:* universality, quantum-gates
*Visual equation:* `\mathcal G = \{H,\,T,\,\mathrm{CNOT}\}\quad\text{approximately universal}`

Can a small collection of gates perform any quantum computation? Yes. A set of gates is universal if any unitary on any number of qubits can be approximated arbitrarily well by circuits using those gates and ancilla qubits. The structure theorem proceeds in steps. First, any unitary can be decomposed into two-level unitaries, each acting nontrivially on at most two basis states. Second, any two-level unitary can be synthesised using CNOT gates and single-qubit unitaries. Third, arbitrary single-qubit unitaries can be approximated efficiently using just two gates: Hadamard and the T gate. The Solovay–Kitaev theorem gives an efficient algorithm for this approximation. So H, T and CNOT are approximately universal. Why is T essential? Because the Clifford gates H, S and CNOT alone generate a restricted group that can be simulated efficiently on a classical computer by the Gottesman–Knill theorem. T, a non-Clifford phase gate, unlocks universal quantum computation, at the cost that fault-tolerant implementations need magic-state distillation. Hardware uses different native gate sets, but universality lets compilers translate algorithms into them.

- **Proof:** Any two-level unitary is universal; single-qubit gates plus CNOT synthesise arbitrary two-level unitaries; Solovay–Kitaev gives efficient approximation of arbitrary single-qubit rotations by H and T to any accuracy.
- **Why does this work?:** Discrete finite gate sets suffice because $T$ is non-Clifford. The Clifford group generated by H, S and CNOT is not universal and is efficiently simulable classically by the Gottesman–Knill theorem.

## [08:22] Misconception: quantum computers do not just try everything at once  
`misconception` · 135 words · est. 54 s
*Concepts:* quantum-computation, entanglement

There is a popular misconception that a quantum computer runs every possible computation in parallel and then picks the right answer. That is wrong in two ways. First, measurement returns a single outcome, not a list of all branches. Second, amplitudes for wrong answers do not vanish automatically; they must be made to interfere destructively while the correct answer interferes constructively. Designing a quantum algorithm is essentially designing an interference pattern. This is why quantum algorithms require structure. For an unstructured search over N items, Grover's algorithm gives a quadratic speedup, roughly square root of N queries, not an exponential one. Shor's exponential speedup for factoring comes from number theory and the quantum Fourier transform, which efficiently extracts periodicity. The power of quantum computing is interference and entanglement used with mathematical structure, not blind parallelism.

- **Why does this work?:** Measurement returns one outcome and collapses the state. You cannot read all branches. Algorithms must use interference to cancel wrong-answer amplitudes and reinforce the desired one before measuring.
- **Example:** For unstructured search over $N$ items, Grover's algorithm uses about $\sqrt N$ iterations, giving a quadratic speedup, not an exponential one. Exponential speedups like Shor's arise from special algebraic structure and the quantum Fourier transform.

## [09:16] From the simulator to real hardware and quantum ML  
`research` · 127 words · est. 51 s
*Concepts:* quantum-computation, entanglement

The statevector simulator in this chapter is the same abstraction behind Qiskit, Cirq and PennyLane for small circuits. Real hardware uses superconducting circuits, trapped ions, neutral atoms and photons. Universal gate sets and fault-tolerant compilation with error-correcting codes are central research areas. In quantum machine learning, parameterized quantum circuits are trained like neural networks: parameters control gate angles, and an optimizer minimizes a cost computed from measurement statistics. Quantum kernel methods use overlap between quantum states as a similarity measure for classical data. These ideas are exciting, but claims of advantage must account for data loading costs, measurement shot noise and classical simulability of many structured circuits. Meanwhile, entanglement and tensor networks are also used to study quantum many-body systems and to compress classical machine learning models.

- **AI / research connection:** Parameterized quantum circuits are trained by gradient descent or gradient-free methods for variational tasks. Quantum kernel methods map data into Hilbert space; whether they offer practical advantage over classical models under realistic noise remains an open research question.

## [10:07] Active recall: how do H and CNOT make entanglement?  
`recall` · 23 words · est. 9 s
*Concepts:* entanglement, controlled-gates

**Question:** Active recall. Starting from ket zero-zero, which two gates create the Bell state, and in what order? Describe the state after each step.

*Model answer (revealed after the thinking pause):* First apply Hadamard to the first qubit: the state becomes (|00⟩ + |10⟩)/√2. Then apply CNOT with the first qubit as control and the second as target: |10⟩ flips to |11⟩, giving (|00⟩ + |11⟩)/√2, the Bell state.

## [10:16] Answer: superposition then controlled flip  
`recall` · 106 words · est. 42 s
*Concepts:* entanglement

Start with both qubits in zero. Apply Hadamard to the first qubit: it becomes equal superposition of zero and one, while the second stays zero, giving one over root two times ket zero-zero plus ket one-zero. Next apply CNOT with the first qubit as control and second as target. The zero-zero term is unchanged; the one-zero term has control one, so the target is flipped, giving ket one-one. The state is one over root two times ket zero-zero plus ket one-one. That is the Bell state Phi plus, which cannot be factored into a product of two single-qubit states, and its measurement outcomes are perfectly correlated.

## [10:59] Active recall: Why is a quantum superposition not merely a classical pr  
`recall` · 11 words · est. 4 s

**Question:** Why is a quantum superposition not merely a classical probabilistic mixture?

*Model answer (revealed after the thinking pause):* A classical mixture has definite probabilities but no coherence. A pure superposition has a relative phase between amplitudes, which can be converted into measurable population differences by another gate, as in H T H acting on ket zero. In density-matrix terms, a superposition has nonzero off-diagonal entries while a classical mixture has none, and entangled states produce correlations that violate Bell inequalities.

## [11:03] Answer: Why is a quantum superposition not merely a classical prob  
`recall` · 47 words · est. 19 s

A probabilistic mixture has no phase coherence. A superposition carries relative phase, and interference converts it into measurable probabilities; a mixed state has no off-diagonal density matrix entries. Entanglement produces Bell-inequality violations beyond any classical shared randomness, which is why quantum correlations are stronger than probabilistic mixtures.

## [11:22] Synthesis: the circuit model  
`synthesis` · 147 words · est. 59 s
*Concepts:* qubit, bloch-sphere, quantum-gates, entanglement, universality
*Visual equation:* `|\psi\rangle=\alpha|0\rangle+\beta|1\rangle,\qquad \mathrm{CNOT}\,(H\otimes I)|00\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}`

Let us summarise the circuit model. A pure qubit is a unit vector in two-dimensional complex space, represented up to global phase on the Bloch sphere. Single-qubit gates are unitary rotations: X, Y, Z, H, S and T are the basic examples. CNOT is a two-qubit gate that entangles qubits; H on one qubit followed by CNOT produces a Bell state. Entanglement means the joint state cannot be factored; individual qubits are maximally mixed while their outcomes are perfectly correlated. Any unitary can be built from two-level unitaries, and single-qubit gates plus CNOT are universal; H, T and CNOT form an approximately universal discrete set, with T supplying the non-Clifford resource. Quantum algorithms work by interference, amplifying the amplitudes of correct answers and cancelling wrong ones before measurement. In the next chapters these circuits will be applied to quantum algorithms such as phase estimation, factoring and search.

- **Prerequisites:** Make sure you can multiply 2×2 matrices, normalise a qubit state, and compute probabilities via squared amplitudes before continuing to quantum algorithms.
