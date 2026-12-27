# Reversible Computation and the Thermodynamics of Computing

**Book:** `feynman-computation`  
**Lecture:** `reversible-computation`  
**Chapter:** `reversible-computation`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 13 · **Words:** 1462 · **Estimated narration time:** 10 min at 150 wpm

> A lecture on Feynman's fifth chapter: logical reversibility, Landauer's bound for erasing a bit, Maxwell's demon, reversible universal gates, and the physics behind the energy cost of computation.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Why physics sets limits on computation  
`opening` · 136 words · est. 54 s
*Concepts:* reversible-computation, landauer-principle
*Interactive visual:* `LandauerExplorer`

Welcome to reversible computation and the thermodynamics of computing, from Feynman's Lectures on Computation. Every algorithm runs on a physical device. Bits are stored as charges, currents or magnetic orientations, and logic gates are physical processes. So it is fair to ask: what fundamental laws limit what a computer can do? Energy is one such limit. When your laptop erases a file or resets a register, it heats the room a little. Is that merely because our engineering is inefficient, or is there a minimum price fixed by physics? The answer, discovered by Rolf Landauer and championed by Feynman and Charles Bennett, is that erasing information has an unavoidable thermodynamic cost. But computation itself need not be irreversible. If we design logic carefully, we can compute without ever erasing information, and the fundamental heat cost disappears.

## [00:54] Many-to-one maps throw information away  
`intuition` · 113 words · est. 45 s
*Concepts:* reversible-computation
*Visual equation:* `\mathrm{AND}: (0,0),(0,1),(1,0)\mapsto 0,\quad (1,1)\mapsto 1`
*Interactive visual:* `ReversibleGateLab`

Let us make the distinction precise. A logic gate is logically reversible if its input can be reconstructed uniquely from its output. That means the function is one-to-one. NOT is reversible: output zero means input one, output one means input zero. CNOT, controlled-NOT, is reversible: keep the control bit and XOR it into the target; applying CNOT twice returns the original bits. And an AND gate is irreversible: inputs zero-zero, zero-one and one-zero all produce the single output zero. The output has lost the information about which input occurred. Any time several distinct logical states merge into one, information is destroyed at the logical level. That is the source of the thermodynamic price.

- **Example:** Look at the AND truth table in the reversible gate lab: three different input pairs produce output 0. Given only the output 0, you cannot reconstruct the input.
- **Why does this work?:** A logical operation is reversible exactly when it is one-to-one, so the output uniquely determines the input.

## [01:39] Deriving the Landauer bound  
`rigor` · 173 words · est. 69 s
*Concepts:* landauer-principle, information-entropy
*Visual equation:* `Q_{\min} = k_B T \ln 2`
*Interactive visual:* `LandauerExplorer`

Here is the derivation, in four steps. Suppose a bit holds an unknown value, equally likely zero or one. The observer is missing one bit of information. In statistical mechanics, the entropy of a system with two equally likely states is k Boltzmann times the natural log of two. Now reset the bit to zero regardless of its previous value. Logically, two input states become one output state. The entropy of the logical bit has decreased by k Boltzmann log two. The second law of thermodynamics says the total entropy of bit plus environment cannot decrease. Therefore the environment must gain at least k Boltzmann log two of entropy. For a heat bath at temperature T, transferring heat Q into the bath changes its entropy by Q over T. So the heat dumped into the environment must be at least k Boltzmann T log two. At room temperature, three hundred kelvin, that is about two point eight seven times ten to the minus twenty-one joules per erased bit. Tiny, but nonzero and fundamental.

- **Proof:** Unknown bit: two states, entropy $k_B\ln2$. Reset: one state, entropy zero. Environment must gain at least $k_B\ln2$; heat $Q=T\Delta S\ge k_BT\ln2$.
- **Notation:** $k_B$ is Boltzmann's constant, $1.381\times10^{-23}$ joules per kelvin; $T$ is the absolute temperature of the environment; $\ln 2\approx0.693$.

## [02:48] How big is k T log two in practice?  
`example` · 159 words · est. 64 s
*Concepts:* landauer-principle
*Visual equation:* `1\ \mathrm{GB}:\quad 8\times10^9 \times k_BT\ln2 \approx 2.3\times10^{-11}\ \mathrm J`

Numbers help. Boltzmann's constant times three hundred kelvin is about four point one times ten to the minus twenty-one joules. Multiply by log two, zero point six nine three, and you get two point eight seven times ten to the minus twenty-one joules per bit. Suppose you erase one gigabyte, about eight billion bits, at room temperature. The minimum heat is eight billion times that, roughly two point three times ten to the minus eleven joules. That is tiny. Real flash memory uses far more energy per bit, thousands to hundreds of thousands of k Boltzmann T, because charging capacitors at finite speed is irreversible. So Landauer's bound is not why your laptop gets warm today. It is a fundamental floor. At lower temperatures the floor drops: at liquid helium temperature, four point two kelvin, it is about sixteen times smaller. But to reach it you would have to erase infinitely slowly, so practical devices always sit above it.

- **Example:** At 4.2 K the per-bit cost drops to about 4 × 10⁻²³ J; at 300 K it is 2.87 × 10⁻²¹ J; erasing a gigabyte at 300 K has a floor of roughly 2.3 × 10⁻¹¹ J.
- **AI / research connection:** Modern CMOS transistors switch using thousands to hundreds of thousands of k_B T per operation. The gap between engineering and the Landauer floor is enormous, which is why the bound matters conceptually more than as an immediate design target.

## [03:52] Why copying is not the problem  
`intuition` · 142 words · est. 57 s
*Concepts:* reversible-computation, information-entropy

People often ask: if erasing costs energy, why is copying free? Aren't they opposites? The resolution is logical. Copying a bit into a blank target bit is the map that sends zero-zero to zero-zero, and one-zero to one-one. That is reversible: two inputs, two distinct outputs. No distinctions are merged, so no entropy is destroyed and no Landauer cost is forced. Erasing is the opposite kind of map: it sends both zero and one to zero. Two distinctions collapse into one. The asymmetry is not between reading and writing; it is between one-to-one and many-to-one. In fact, a CNOT gate both copies when the target starts at zero, and remains reversible for arbitrary target values. That is why reversible gates can copy information, fan out, and perform universal logic without ever paying the erasure cost, so long as they preserve enough history.

- **Why does this work?:** Copying a known bit into a blank bit is the reversible map (a,0) → (a,a). No logical information is destroyed; the entropy of the pair does not drop.
- **Notation:** CNOT maps control $a$ and target $b$ to $a$ and $b\oplus a$. With $b=0$, the target becomes a copy of the control.

## [04:49] Maxwell's demon and the cost of memory  
`misconception` · 170 words · est. 68 s
*Concepts:* maxwell-demon, landauer-principle

The most famous challenge to the second law is Maxwell's demon. Imagine a tiny intelligent being at a door between two chambers of gas. When a fast molecule approaches from one side, it opens the door and lets it through to the other chamber; slow molecules are kept on the other side. Gradually one chamber heats up and the other cools, apparently producing a temperature difference from nothing and violating the second law. The resolution is information. To decide whether to open the door, the demon must measure each molecule and store the result in its memory. Memory is finite. To keep sorting, the demon must eventually erase bits from its memory. By Landauer's principle, each erased bit dumps at least k Boltzmann T log two of heat into the environment. That entropy cost is at least as large as the entropy the demon removed by sorting. If it never erases memory, its memory keeps growing and becomes an entropy sink; either way the second law survives. Information is physical.

- **Proof:** The demon must record one bit per molecule. When its memory is reset, erasing each bit releases at least $k_BT\ln2$, at least cancelling the entropy reduction achieved by sorting.
- **Why does this work?:** Without Landauer's erasure cost, repeating the demon's cycle would violate the second law. The accounting closes once writing and erasing memory are included.

## [05:57] Reversible universal gates: CNOT, Toffoli, Fredkin  
`rigor` · 153 words · est. 61 s
*Concepts:* reversible-computation
*Visual equation:* `\mathrm{Toffoli}(a,b,c) = (a,b,c\oplus ab)`
*Interactive visual:* `ReversibleGateLab`

If irreversible gates cost heat, can we compute using only reversible gates? Yes. The basic examples are CNOT, Toffoli and Fredkin. CNOT maps control a and target b to a and b XOR a. Toffoli, also called controlled-controlled-NOT, takes two control bits a and b and a target c, and flips the target only when both controls are one: c becomes c XOR a AND b. Fredkin is a controlled swap. Each of these is a bijection and each is its own inverse. Toffoli is universal: although it never erases information by itself, you can build any classical computation from it by supplying extra ancilla bits, keeping a record of intermediate steps, and then running the computation backwards to uncompute the garbage. Feynman even imagined a billiard-ball computer, where hard spheres collide elastically to implement reversible gates. With perfectly elastic collisions, no energy is dissipated; the entire computation is a conservative mechanical process.

- **Example:** In the Reversible Gate Lab, toggle inputs for Toffoli and Fredkin and verify that every input has a unique output. Each gate is its own inverse.
- **Proof:** Toffoli is universal for classical reversible computation: with ancilla bits fixed to 0 or 1 it can implement NOT, AND, XOR and NAND, and any computation can be embedded in a reversible permutation with history kept and uncomputed.

## [06:58] Reversible computation today: quantum circuits and invertible networks  
`research` · 123 words · est. 49 s
*Concepts:* reversible-computation, quantum-computation, landauer-principle

Reversible computing is now central to quantum computing. Quantum mechanics is unitary, hence every quantum gate is reversible, except measurement. You must uncompute ancilla qubits because copying or deleting an unknown quantum state is impossible. The Landauer cost reappears at measurement and reset. Beyond quantum computing, adiabatic CMOS and superconducting logic attempt to approach reversible limits. In machine learning, reversible residual networks and normalizing flows make neural layers invertible so that activations can be reconstructed from outputs, saving memory during training. There the motivation is memory efficiency rather than thermodynamics, but the same mathematical idea of injectivity appears. And in stochastic thermodynamics, experiments on single colloidal particles have measured the Landauer bound directly, confirming that the cost is real at the mesoscopic scale.

- **AI / research connection:** Reversible residual networks and normalizing flows design invertible layers so activations can be reconstructed during backpropagation, trading computation for memory. This uses invertibility as a computational resource.

## [07:47] Active recall: why does erasure cost energy?  
`recall` · 22 words · est. 9 s
*Concepts:* landauer-principle

**Question:** Active recall. Explain in three sentences why erasing one unknown bit must dissipate at least k B T log two of heat.

*Model answer (revealed after the thinking pause):* An unknown bit has two equally likely states and entropy k_B ln 2. Resetting it merges both into one state, lowering the bit's entropy by k_B ln 2. The second law requires the environment's entropy to rise by at least as much, which at temperature T means dumping at least k_B T ln 2 of heat.

## [07:56] Answer: entropy accounting  
`recall` · 95 words · est. 38 s
*Concepts:* landauer-principle

An unknown bit has two equally likely logical states, zero and one, so its information entropy is k Boltzmann times log two. Resetting it to zero merges those two states into one, so the bit's entropy falls by that amount. The second law says the total entropy cannot decrease, so the environment must gain at least the same entropy. Heat dumped into a bath at temperature T raises the bath's entropy by Q over T, so Q must be at least k Boltzmann T log two. Equality is approached only in the ideal quasistatic limit.

## [08:34] Active recall: What makes a logic gate logically reversible, and what i  
`recall` · 17 words · est. 7 s

**Question:** What makes a logic gate logically reversible, and what is an example of a universal reversible gate?

*Model answer (revealed after the thinking pause):* A gate is logically reversible when it is one-to-one, so its output uniquely determines its input. NOT and CNOT are reversible. The three-bit Toffoli gate, which flips a target only when two controls are both one, is universal for classical reversible computation when clean ancilla bits and uncomputation are allowed.

## [08:41] Answer: What makes a logic gate logically reversible, and what is   
`recall` · 31 words · est. 12 s

Reversibility is injectivity. Each output has exactly one input. The Toffoli gate is the workhorse universal reversible gate; extra ancilla bits keep history, and running the computation backward uncomputes the garbage.

## [08:53] Synthesis: information is physical  
`synthesis` · 128 words · est. 51 s
*Concepts:* reversible-computation, landauer-principle, information-entropy
*Visual equation:* `Q_{\min} = k_B T \ln 2,\qquad (a,b,c)\mapsto(a,b,c\oplus ab)`

Let us summarise. Logical reversibility means a gate's output uniquely determines its input. Irreversible gates like AND, XOR and reset merge distinct inputs; when a bit is reset, its entropy drops by k Boltzmann log two per bit and the environment must gain at least that much, costing heat k Boltzmann T log two. This Landauer bound resolves Maxwell's demon and explains why erasure, not computation as such, carries the fundamental price. Reversible universal gates such as Toffoli and Fredkin avoid logical erasure; by keeping ancillas and uncomputing garbage, any computation can be made reversible. Quantum computers are necessarily reversible between measurements, and modern invertible neural networks exploit the same idea. In the next chapter, we will see how Feynman turned reversible logic into a quantum mechanical computer.

- **Prerequisites:** Remember that reversible means one-to-one, and that Boltzmann entropy counts accessible microstates. Then Chapter 6 on quantum mechanical computers will follow naturally.
